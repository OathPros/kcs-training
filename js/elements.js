export function element(tag, text, attributes = {}) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

export function list(items) {
  const ul = element('ul');
  ul.append(...items.map(item => element('li', item)));
  return ul;
}
