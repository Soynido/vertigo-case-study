const menu = document.getElementById('scenario-nav');
const messages = document.getElementById('messages');

function element(tag, value = '', className = '') {
  const item = document.createElement(tag);
  item.textContent = value;
  item.className = className;
  return item;
}

for (const [id, label] of scenarios) {
  const link = element('a', label);
  link.href = '#' + id;
  menu.append(link);
}

function showConversation() {
  const [id, label, scope, turns] = scenarios.find(([key]) => location.hash === '#' + key) ?? scenarios[0];
  const content = document.createDocumentFragment();
  for (const [prompt, answer, items = [], sources = []] of turns) {
    const you = element('li', '', 'message you');
    const yourText = element('p', '', 'bubble');
    yourText.append(element('strong', 'Vertigo', 'mention'), document.createTextNode(' ' + prompt));
    you.append(element('p', 'Vous', 'speaker'), yourText);

    const dot = element('li', '', 'message');
    const reply = element('div', '', 'bubble');
    reply.append(element('p', answer));
    if (items.length) {
      const results = element('dl');
      for (const [title, detail] of items) {
        const row = element('div', '', 'result');
        row.append(element('dt', title), element('dd', detail));
        results.append(row);
      }
      reply.append(results);
    }
    if (sources.length) {
      const chips = element('ul', '', 'sources');
      chips.setAttribute('aria-label', 'Contexte dans cet exemple');
      chips.append(...sources.map(source => element('li', source)));
      reply.append(chips);
    }
    dot.append(element('p', 'Dot', 'speaker'), reply);
    content.append(you, dot);
  }
  messages.replaceChildren(content);
  document.getElementById('conversation-title').textContent = scope + ' · ' + label;
  document.getElementById('capture').href = '../illustrations/dot-' + id + '.png';
  for (const link of menu.children) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  document.documentElement.dataset.scenario = id;
}
addEventListener('hashchange', showConversation);
showConversation();
