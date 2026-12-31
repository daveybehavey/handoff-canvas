const assert = require('node:assert/strict');
const format = require('./format.js');
function test(name, run) {
  run();
  console.log('PASS', name);
}
test('complete Markdown layout', () => {
  assert.equal(format({objective:'Fix', context:'Why', boundaries:'UI only', checks:'Loads', evidence:'Log'}),
    '# Task handoff\n\n## Objective\n\nFix\n\n## Context\n\nWhy\n\n## Boundaries\n\nUI only\n\n## Acceptance checks\n\n- [ ] Loads\n\n## Evidence to return\n\n- Log\n');
});
test('empty and whitespace inputs', () => {
  assert.equal(format({context:' \t', checks:'\n', evidence:'   '}), format());
  assert.equal(format().split('_Not specified_').length, 6);
});
test('multiline paragraphs and lists', () => {
  const result = format({objective:' A\r\n\r\n  B ', checks:' One\r\n \nTwo ', evidence:' x\ry '});
  assert.ok(result.includes('A\n\n  B\n\n## Context'));
  assert.ok(result.endsWith('- [ ] One\n- [ ] Two\n\n## Evidence to return\n\n- x\n- y\n'));
});
test('literal special characters and Unicode', () => {
  const raw = '<img src=x onerror="alert(1)"> & **bold** `code` $1 🧭';
  const result = format({context:raw, checks:raw});
  assert.ok(result.includes('## Context\n\n' + raw));
  assert.ok(result.includes('- [ ] ' + raw));
});
