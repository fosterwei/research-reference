// Keep the site's semantic HTML in the browser DOM, including table captions,
// header scopes and citation markers that a rich-text import/export can lose.
(() => {
  const { createElement: h, useLayoutEffect, useMemo, useRef, useState } = CMS.React;
  const tags = new Set(('p div span br b strong i em u s strike sub sup code pre blockquote ' +
    'h2 h3 h4 h5 h6 ul ol li dl dt dd a abbr q time table caption thead tbody tfoot tr th td ' +
    'figure img figcaption aside hr').split(' '));
  const attributes = new Set(('class id title aria-labelledby scope colspan rowspan datetime ' +
    'width height alt loading decoding rel target cite').split(' '));
  const safeLink = url => /^(?:https?:\/\/|mailto:|#|\/(?![\\/]))/i.test(url);
  // Browsers move bare text outside a table. Keep the build-time row marker
  // inside its tbody while the CJC-1295 guide is being edited.
  const rows = '{{teichman-single-dose-rows}}';
  const placeholder = '<!--' + rows + '-->';

  // Parse in an inert template. Move only checked nodes into the admin document.
  // Keep unsupported source intact instead of silently discarding markup on save.
  function parse(value) {
    const template = document.createElement('template');
    template.innerHTML = value.replaceAll(rows, placeholder);
    for (const node of template.content.querySelectorAll('*')) {
      if (!tags.has(node.localName) || node.namespaceURI !== 'http://www.w3.org/1999/xhtml') return null;
      for (const { name, value } of node.attributes) {
        if (attributes.has(name)) continue;
        if (name === 'href' && node.localName === 'a' && safeLink(value)) continue;
        if (name === 'src' && node.localName === 'img' && /^\/images\/[\w./-]+$/.test(value)) continue;
        if (name === 'style' && value.split(';').every(rule =>
          /^\s*(?:(?:max-width|width|height|margin)\s*:\s*[\d.% a-z]+|display\s*:\s*block)?\s*$/i.test(rule)
        )) continue;
        return null;
      }
    }
    return template;
  }

  const commands = [
    ['Bold', 'bold'], ['Italic', 'italic'], ['Paragraph', 'formatBlock', 'p'],
    ['Heading', 'formatBlock', 'h3'], ['Bullets', 'insertUnorderedList'],
    ['Numbered list', 'insertOrderedList'], ['Link', 'createLink'], ['Unlink', 'unlink'],
  ];

  function ArticleHTML({ field, forID, value: current, onChange }) {
    const value = current ?? '';
    const editor = useRef(null);
    const [source, setSource] = useState(false);
    const template = useMemo(() => parse(value), [value]);
    const visual = !source && !!template;
    const label = field.get('label');

    // Only apply external changes. Replacing nodes after each keypress would reset
    // the selection, browser undo history and IME composition.
    useLayoutEffect(() => {
      if (visual && editor.current.innerHTML !== template.innerHTML) {
        editor.current.replaceChildren(template.content.cloneNode(true));
      }
    }, [visual, template]);

    const sync = () => {
      const html = editor.current.innerHTML.replaceAll(placeholder, rows);
      onChange(html === '<br>' ? '' : html);
    };

    function format(command, arg) {
      const root = editor.current;
      root.focus();
      const selection = window.getSelection();
      if (!root.contains(selection.anchorNode) || !root.contains(selection.focusNode)) return;
      if (command === 'createLink') {
        const link = selection.anchorNode.parentElement.closest('a');
        arg = window.prompt('Enter a web address, site path or #anchor', link?.getAttribute('href') || '')?.trim();
        if (!arg) return;
        if (!safeLink(arg)) {
          window.alert('Use an https:// address, /site-path, #anchor or mailto: address.');
          return;
        }
        if (selection.isCollapsed && link) selection.selectAllChildren(link);
        if (selection.isCollapsed) {
          document.execCommand('insertText', false, arg);
          selection.extend(selection.focusNode, selection.focusOffset - arg.length);
        }
      }
      // Native commands keep formatting in the same undo stack as typing.
      document.execCommand(command, false, arg);
      if (command === 'createLink') {
        for (const link of root.querySelectorAll('a[href]')) {
          if (link.getAttribute('href') === arg && link.origin !== location.origin) {
            link.relList.add('nofollow', 'noopener');
          }
        }
        sync();
      }
    }

    const prevent = event => event.preventDefault();
    const canvas = h('div', {
      className: 'article-copy', id: forID, ref: editor,
      contentEditable: !!onChange, role: onChange ? 'textbox' : undefined,
      'aria-label': label, 'aria-multiline': onChange ? true : undefined,
      onInput: onChange && sync,
      // Sveltia's global mousedown handler rewrites link targets and rel values.
      // Selecting text in the editor must preserve the site's nofollow policy.
      onMouseDown: event => { if (event.target.closest('a')) event.stopPropagation(); },
      onClick: event => { if (event.target.closest('a')) prevent(event); },
      onDrop: prevent,
      onPaste: event => {
        prevent(event);
        document.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
      },
    });

    if (!onChange) return visual ? canvas : h('pre', null, value);
    return h('div', { className: 'article-editor' },
      h('div', { className: 'article-tools', role: 'group', 'aria-label': 'Text formatting' },
        visual && commands.map(([text, cmd, arg]) => h('button', {
          key: text, type: 'button', onMouseDown: prevent, onClick: () => format(cmd, arg),
        }, text)),
        h('button', {
          type: 'button', disabled: !template,
          onClick: () => setSource(!source),
        }, visual ? 'HTML' : 'Rich text')),
      !template && h('p', { role: 'status' }, 'This section contains unsupported markup. The original HTML is preserved.'),
      visual ? canvas : h('textarea', {
        id: forID, 'aria-label': label + ' HTML', value, rows: 12, spellCheck: false,
        onChange: event => onChange(event.target.value),
      }));
  }

  CMS.registerFieldType('article-html', ArticleHTML, ArticleHTML);
})();
