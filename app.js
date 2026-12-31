const fields = [...document.querySelectorAll('textarea')];
const preview = document.querySelector('#preview');
const message = document.querySelector('#status');
const example = {
  objective: 'Let dispatchers filter the Lantern Courier queue to show only delayed deliveries.',
  context: 'QueueView.js renders the rows from a local array. Each delivery has a delayed boolean. The search box already filters by street.',
  boundaries: 'Keep the change in the queue UI and its tests. Leave the API and stored data untouched.',
  checks: 'All deliveries appear on first load.\n“Delayed only” works alongside street search.\nPressing Space on the focused checkbox toggles the filter.',
  evidence: 'List changed files and explain the filter logic.\nReturn the test command, results, and any unverified behavior.'
};

function render() {
  message.textContent = '';
  const values = Object.fromEntries(fields.map(f => [f.id, f.value]));
  const markdown = formatHandoff(values);
  const fragment = document.createDocumentFragment();
  for (const line of markdown.split('\n').slice(0, -1)) {
    const node = document.createElement(line.startsWith('#') ? 'b' : 'span');
    node.textContent = line + '\n';
    fragment.append(node);
  }
  preview.replaceChildren(fragment);
  const filled = fields.filter(f => f.value.trim()).length;
  document.querySelector('#count').textContent = filled + ' / 5 sections filled';
}
function replaceFields(values, prompt) {
  if (fields.some(f => f.value) && !window.confirm(prompt)) return;
  fields.forEach(f => { f.value = values[f.id] || ''; });
  render();
  preview.scrollTop = 0;
  fields[0].focus();
}
document.querySelector('#fields').addEventListener('input', render);
document.querySelector('#example').onclick = () => replaceFields(example, 'Replace your current text with the example?');
document.querySelector('#clear').onclick = () => replaceFields({}, 'Clear all five fields?');
document.querySelector('#copy').onclick = async () => {
  const text = preview.textContent;
  try {
    await navigator.clipboard.writeText(text);
    if (text === preview.textContent) message.textContent = 'Copied';
  } catch {
    preview.focus();
    const selection = window.getSelection();
    selection.selectAllChildren(preview);
    message.textContent = 'Selected · Press Ctrl+C or ⌘C';
  }
};
render();
