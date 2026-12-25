const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const workflow = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../obsidian-daily-digest-free.json'), 'utf8'));
const node = name => workflow.nodes.find(n => n.name === name);
function code(name, globals) {
  return vm.runInNewContext('(() => {\n' + node(name).parameters.jsCode + '\n})()', {Buffer, ...globals});
}
const input = json => ({first: () => ({json})});
const meta = {today: '2026-12-25', itemCount: 1};
function format(json, source = meta) { return code('Format Obsidian Note', {$input:input(json), $:() => ({first: () => ({json:source})})})[0]; }
function extract(data) { return code('Extract Top Headlines', {$input:input({data}), $now:{toISODate:()=>'2026-11-03'}})[0].json; }
test('Ollama request has a local model and non-streaming JSON contract', () => {
  const p = node('Summarize with Free AI').parameters;
  assert.equal(p.url, 'http://host.docker.internal:11434/api/generate');
  const expression = p.jsonBody.replace(/^=\{\{\s*/, '').replace(/\s*\}\}$/, '');
  const payload = JSON.parse(vm.runInNewContext(expression, {$json:{prompt:'sample prompt'}}));
  assert.equal(typeof payload.model, 'string');
  assert.ok(payload.model.trim().length > 0);
  assert.equal(payload.prompt, 'sample prompt');
  assert.equal(payload.stream, false);
});
test('Ollama response is written as Markdown', () => {
  const out = format({response:'## Real digest\n- item', done:true});
  assert.equal(out.json.filePath, '/vault/01-Daily-Digests/2026-12-25-digest.md');
  assert.match(Buffer.from(out.binary.data.data,'base64').toString(), /## Real digest/);
});
test('legacy router reply remains accepted', () => {
  assert.match(Buffer.from(format({reply:'## Legacy summary'}).binary.data.data,'base64').toString(), /## Legacy summary/);
});
test('empty, incomplete or error responses cannot overwrite a digest', () => {
  for (const item of [{},{response:'  '},{response:'partial',done:false},{error:'model not found'}]) {
    assert.throws(() => format(item));
  }
});
test('invalid date cannot write outside the destination', () => {
  assert.throws(() => format({response:'ok',done:true},{today:'../../bad',itemCount:1}));
});
test('RSS uses the configured workflow timezone date', () => {
  const result = extract('<rss><channel><item><title>Example headline</title><link>https://example.com/a</link></item></channel></rss>');
  assert.equal(result.today,'2026-11-03');
  assert.equal(result.itemCount,1);
  assert.match(result.prompt,/Example headline/);
});
test('empty RSS fails before calling the model', () => {
  assert.throws(() => extract('<rss><channel></channel></rss>'));
});
test('manual trigger exists, connected and workflow remains inactive', () => {
  const manual = workflow.nodes.find(n => n.type === 'n8n-nodes-base.manualTrigger');
  assert.ok(manual);
  assert.equal(workflow.connections[manual.name].main[0][0].node, 'Fetch RSS Feed');
  assert.equal(workflow.active,false);
});

test('multi-line RSS CDATA and invalid links are handled without crossing item boundaries', () => {
  const xml = '<rss><channel><item><title><![CDATA[first\\nheadline]]></title><link>https://example.com/1</link></item><item><title>Invalid</title></item><item><title>second</title><link>https://example.com/2</link></item><item><title>bad scheme</title><link>file:///tmp/x</link></item></channel></rss>';
  const result = extract(xml);
  assert.equal(result.itemCount,2);
  assert.match(result.prompt,/second/);
  assert.doesNotMatch(result.prompt,/bad scheme|Invalid/);
});
test('workflow has no environment-variable expressions or embedded credentials', () => {
  const serialized = JSON.stringify(workflow);
  assert.doesNotMatch(serialized, /\$env\./);
  assert.ok(workflow.nodes.every(n => !n.credentials));
  assert.equal(workflow.active,false);
});
