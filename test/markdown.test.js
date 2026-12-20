const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');

const sent = [];
const originalLoad = Module._load;
let translateNote;
try {
  Module._load = function (name, ...args) {
    if (name !== 'obsidian') return originalLoad.call(this, name, ...args);
    return {
      Plugin: class {}, PluginSettingTab: class {}, addIcon() {},
      requestUrl: async ({ url }) => {
        const text = new URL(url).searchParams.get('q');
        sent.push(text);
        return { json: [[['譯' + text.replace(/[\x21-\x7e]/g, c => String.fromCharCode(c.charCodeAt(0) + 0xfee0))]]] };
      },
    };
  };
  ({ translateNote } = require('../main.js')._test);
} finally {
  Module._load = originalLoad;
}

const translate = (body, fm = '') => {
  sent.length = 0;
  return translateNote(fm, body, '', { provider: 'google', targetLang: 'zh-CN' });
};

test('wiki links retain exact destinations, including fragments, embeds and table escapes', async () => {
  const refs = ['[[Field Notes]]', '[[Folder/Note#Reading list]]', '[[Note#^entry-1]]',
    '![[Field Notes#Reading list]]', '![[Media/photo.png|300x200]]', '[[#Local]]'];
  const body = refs.join('\n') + '\n[[Field Notes|Label]]\n| [[Notes\\|Alias]] |';
  const result = await translate(body);
  assert.deepEqual(sent, ['Label', 'Alias']);
  assert.equal(result.body, refs.join('\n') + '\n[[Field Notes|譯Ｌａｂｅｌ]]\n| [[Notes\\|譯Ａｌｉａｓ]] |');
  assert.deepEqual(result.pairs, [{ source: body, translation: result.body }]);
});

test('Markdown links translate labels only, including local paths, quoted titles and nested parentheses', async () => {
  const body = '[File](Field%20Notes.md#Heading "Read (it)")\n![Alt](<File name (2).png>)\n' +
    '[More](https://example.org/wiki/Item_(test))\nhttps://example.org/wiki/Item_(other)\n[link][id]\n[id]: Notes.md';
  const result = await translate(body);
  assert.deepEqual(sent, ['File', 'Alt', 'More']);
  assert.equal(result.body, body.replace('[File]', '[譯Ｆｉｌｅ]').replace('[Alt]', '[譯Ａｌｔ]').replace('[More]', '[譯Ｍｏｒｅ]'));
});

test('marks, indentation, code, math and block boundaries survive full-width punctuation conversion', async () => {
  const lines = [
    '## Title ##', '> [!tip]+ Tip', '> - [ ] Todo ^block', '  1. Item #notes/reading',
    '- [x] **Done** `const x`', '', '| One | Two |', '| --- | --- |', '| $x$ | $y$ |',
    '', '~~~js', 'const x = "[[Secret]]";', '', '~~~', '', '````markdown', '```', 'Code', '```', '````',
    '', 'After',
  ];
  const body = lines.join('\n');
  const expected = body.replace('Title','譯Ｔｉｔｌｅ').replace('Tip','譯Ｔｉｐ').replace('Todo','譯Ｔｏｄｏ')
    .replace('Item','譯Ｉｔｅｍ').replace('Done','譯Ｄｏｎｅ').replace('One','譯Ｏｎｅ').replace('Two','譯Ｔｗｏ').replace('After','譯Ａｆｔｅｒ');
  const result = await translate(body);
  assert.deepEqual(sent, ['Title','Tip','Todo','Item','Done','One','Two','After']);
  assert.equal(result.body, expected);
  assert.equal(result.pairs.length, 3);
  assert.deepEqual(result.pairs[0], { source: lines.slice(0, 5).join('\n'), translation: expected.split('\n\n')[0] });
  assert.deepEqual(result.pairs[2], { source: 'After', translation: '譯Ａｆｔｅｒ' });
});

test('frontmatter link targets are protected and excluded from comparison pairs', async () => {
  const fm = '---\ntitle: "Book [[Field Notes]]"\ndescription: >-\n  Keep this scalar\nsource: link\n---';
  const result = await translate('Content', fm);
  assert.deepEqual(sent, ['Book', 'Content']);
  assert.equal(result.fm, fm.replace('Book', '譯Ｂｏｏｋ'));
  assert.equal(result.title, '譯Ｂｏｏｋ [[Field Notes]]');
  assert.deepEqual(result.pairs, [{ source: 'Content', translation: '譯Ｃｏｎｔｅｎｔ' }]);
});

test('long request splits preserve offset mapping, emoji and repeated whitespace without new paragraph breaks', async () => {
  const input = 'a'.repeat(1199) + '🌊' + 'b'.repeat(750) + '   ' + 'c'.repeat(850);
  const result = await translate(input);
  assert.equal(result.pairs[0].source, input);
  assert.equal(result.pairs[0].translation, result.body);
  assert.doesNotMatch(result.body, /\n|�/);
  assert.ok(sent.every(text => text.length <= 1200));
});
