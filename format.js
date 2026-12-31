function formatHandoff(values = {}) {
  const sections = [
    ['Objective', 'objective'],
    ['Context', 'context'],
    ['Boundaries', 'boundaries'],
    ['Acceptance checks', 'checks', '- [ ] '],
    ['Evidence to return', 'evidence', '- ']
  ];
  const blocks = sections.map(([title, key, prefix]) => {
    let body = (values[key] || '').replace(/\r\n?/g, '\n').trim();
    if (prefix) {
      body = body.split('\n').map(line => line.trim()).filter(Boolean)
        .map(line => prefix + line).join('\n');
    }
    return '## ' + title + '\n\n' + (body || '_Not specified_');
  });
  return ['# Task handoff', ...blocks].join('\n\n') + '\n';
}

if (typeof module !== 'undefined') module.exports = formatHandoff;
