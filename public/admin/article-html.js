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
  // Sveltia assigns a temporary URL until the image is committed with its entry.
  const draftImage = url => url.startsWith('blob:' + location.origin + '/') && /\/[\da-f-]{36}$/i.test(url);
  const imagePath = url => draftImage(url) || (/^\/images\/[\p{L}\p{N}_. /()-]+$/u.test(url) && !url.includes('..'));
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
        if (name === 'href' && node.localName === 'a' && (safeLink(value) || draftImage(value))) continue;
        if (name === 'src' && node.localName === 'img' && imagePath(value)) continue;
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

  // Existing files may live only on the draft branch. Preview the CMS copy via
  // srcset and never serialize that browser-only URL into the article.
  function markup(root) {
    if (!root.querySelector('img[srcset]')) return root.innerHTML;
    const copy = document.createElement('template');
    copy.innerHTML = root.innerHTML;
    for (const image of copy.content.querySelectorAll('img[srcset]')) image.removeAttribute('srcset');
    return copy.innerHTML;
  }

  const imageTypes = 'image/jpeg,image/png,image/webp,image/avif,image/gif';

  function previewImage(image, src, getAsset) {
    const url = src.startsWith('/images/editorial/') && getAsset(src)?.url;
    if (url && draftImage(url)) {
      if (image.srcset !== url) image.srcset = url;
    } else if (url && (!image.srcset || image.getAttribute('src') !== src)) {
      // The CMS returns the public path first, then re-renders with the
      // draft blob. Avoid fetching an unpublished file during that gap.
      const pending = 'data:image/svg+xml,%3Csvg%20xmlns="http://www.w3.org/2000/svg"/%3E';
      image.srcset = pending;
      setTimeout(() => {
        if (image.srcset === pending) image.removeAttribute('srcset');
      }, 5000);
    } else if (!url && image.srcset) {
      image.removeAttribute('srcset');
    }
  }

  function ImageDetails({ root, image, block, addFile, pickFile, getAsset, close, sync }) {
    const figure = image?.closest('figure');
    const caption = figure?.querySelector('figcaption');
    // Edit the leading text of an existing caption without flattening the
    // study citations and full-size links that follow it.
    const first = caption?.firstChild;
    const text = first?.nodeType === Node.TEXT_NODE ? first.data : '';
    const original = text.split(/\{\{cite:|\[\[\d/)[0].trimEnd();
    const [description, setDescription] = useState(image?.alt ?? '');
    const [label, setLabel] = useState(original);
    const pixels = [image?.style.width, image?.style.maxWidth].find(size => size?.endsWith('px'));
    const [width, setWidth] = useState(pixels?.slice(0, -2) ?? '');
    const [file, setFile] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const input = useRef(null);
    const panel = useRef(null);
    useLayoutEffect(() => { panel.current.scrollIntoView({ block: 'center' }); }, [file]);

    async function choose(upload) {
      setBusy(true);
      setError('');
      try {
        const picked = upload ? { file: upload } :
          await pickFile({ kind: 'image', accept: imageTypes, allowURL: false });
        if (!picked) return;
        // Local repository files can have an empty MIME type. Check the
        // extension too, and always decode the bytes before inserting.
        const name = picked.file?.name || picked.value;
        const type = picked.file?.type;
        if (!picked.file || !/\.(jpe?g|png|webp|avif|gif)$/i.test(name) ||
          (type && type !== 'application/octet-stream' && !imageTypes.split(',').includes(type))) {
          throw new Error('Choose a JPEG, PNG, WebP, AVIF or GIF image.');
        }
        const src = picked.value ?? await addFile(upload);
        if (!imagePath(src)) throw new Error('Choose a file in the site image library.');
        const preview = new Image();
        const url = URL.createObjectURL(picked.file);
        try {
          preview.src = url;
          await preview.decode();
          setFile({ src, width: preview.naturalWidth, height: preview.naturalHeight, url });
        } catch {
          URL.revokeObjectURL(url);
          throw new Error('This image could not be read. Choose another file.');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setBusy(false);
      }
    }

    useLayoutEffect(() => () => {
      if (file) URL.revokeObjectURL(file.url);
    }, [file]);

    function apply() {
      const alt = description.trim();
      if (!alt || /\{\{cite:|\[\[\d/.test(alt)) {
        setError('Describe the image in plain text. Put citations in the caption.');
        return;
      }
      if (width && (!Number.isSafeInteger(Number(width)) || Number(width) < 1)) {
        setError('Enter a positive whole number for the display width.');
        return;
      }
      const img = image ?? document.createElement('img');
      const wrapper = figure ?? document.createElement('figure');
      if (file) {
        const previous = img.getAttribute('src');
        for (const link of wrapper.querySelectorAll('a[href]')) {
          if (link.getAttribute('href') === previous) link.setAttribute('href', file.src);
        }
        previewImage(img, file.src, getAsset);
        img.setAttribute('src', file.src);
        img.width = file.width;
        img.height = file.height;
      }
      if (file || width !== (pixels?.slice(0, -2) ?? '')) {
        const size = width ? 'width:' + Number(width) + 'px;' : '';
        img.setAttribute('style', 'display:block;' + size + 'max-width:100%;height:auto');
      }
      img.alt = alt;
      if (!image) {
        img.loading = 'lazy';
        img.decoding = 'async';
        wrapper.className = 'article-image';
        wrapper.append(img);
        root.insertBefore(wrapper, block?.nextSibling ?? null);
      }
      if (label !== original) {
        if (caption) {
          if (text) first.data = label + text.slice(original.length);
          else caption.prepend(label);
          if (!caption.textContent.trim() && !caption.children.length) caption.remove();
        } else if (label.trim() && wrapper.isConnected) {
          const added = document.createElement('figcaption');
          added.textContent = label.trim();
          wrapper.append(added);
        }
      }
      sync();
      close();
      img.scrollIntoView({ block: 'nearest' });
    }

    function remove() {
      if (!window.confirm('Remove this image and its caption from the article? The file will stay in the library.')) return;
      (figure && figure.querySelectorAll('img').length === 1 ? figure : image).remove();
      sync();
      close();
    }

    const button = (title, action, disabled = false) => h('button', {
      type: 'button', disabled: busy || disabled, onClick: action,
    }, title);
    return h('div', { className: 'image-details', ref: panel, role: 'group', 'aria-label': 'Image details' },
      h('strong', null, image ? 'Edit image' : 'Add image'),
      (image || file) && h('img', { src: file?.url || image.currentSrc || image.src, alt: description }),
      h('input', {
        type: 'file', hidden: true, accept: imageTypes, ref: input,
        onChange: event => {
          const upload = event.target.files[0];
          event.target.value = '';
          if (upload) choose(upload);
        },
      }),
      h('div', null, button(image ? 'Replace image' : 'Upload image', () => input.current.click()),
        button('Choose from library', () => choose())),
      h('label', null, 'Alt text', h('input', {
        value: description, 'aria-required': true, placeholder: 'Describe what the image shows',
        onChange: event => setDescription(event.target.value),
      })),
      (!image || figure) && h('label', null, 'Caption (optional)', h('input', {
        value: label, onChange: event => setLabel(event.target.value),
      })),
      (caption?.children.length || text !== original) ? h('small', null,
        'Existing links and citations stay in the caption. Edit them in the article.') : null,
      h('label', null, 'Display width in pixels (optional)', h('input', {
        type: 'number', min: 1, value: width, placeholder: 'Fit available space',
        onChange: event => setWidth(event.target.value),
      })),
      busy && h('small', { role: 'status' }, 'Loading image…'),
      error && h('small', { role: 'alert' }, error),
      h('div', null, button(image ? 'Apply changes' : 'Insert image', apply, !image && !file),
        button('Cancel', close), image && button('Remove image', remove)));
  }

  function ArticleHTML({ field, forID, value: current, onChange, getAsset, addFile, pickFile }) {
    const value = current ?? '';
    const editor = useRef(null);
    const [source, setSource] = useState(false);
    const [editing, setEditing] = useState(null);
    const template = useMemo(() => parse(value), [value]);
    const visual = !source && !!template;
    const label = field.get('label');

    // Only apply external changes. Replacing nodes after each keypress would reset
    // the selection, browser undo history and IME composition.
    useLayoutEffect(() => {
      if (!visual) return;
      const root = editor.current;
      const content = markup(root) === template.innerHTML ? root : template.content.cloneNode(true);
      for (const image of content.querySelectorAll('img[src^="/images/editorial/"]')) {
        previewImage(image, image.getAttribute('src'), getAsset);
      }
      if (content !== root) root.replaceChildren(content);
    });

    const sync = () => {
      const html = markup(editor.current).replaceAll(placeholder, rows);
      onChange(html === '<br>' ? '' : html);
    };

    function addImage() {
      // Place a figure after the selected paragraph, list or table. Never
      // split a table row or remove text selected before opening the picker.
      const root = editor.current;
      let block = window.getSelection()?.anchorNode;
      if (!block || !root.contains(block) || block === root) block = root.lastChild;
      while (block && block.parentNode !== root) block = block.parentNode;
      setEditing({ block });
    }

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
      contentEditable: !!onChange && !editing, role: onChange ? 'textbox' : undefined,
      'aria-label': label, 'aria-multiline': onChange ? true : undefined,
      onInput: onChange && sync,
      // Sveltia's global mousedown handler rewrites link targets and rel values.
      // Selecting text in the editor must preserve the site's nofollow policy.
      onMouseDown: event => { if (event.target.closest('a')) event.stopPropagation(); },
      onClick: event => {
        if (event.target.closest('a')) prevent(event);
        if (onChange && !editing && event.target.matches('img')) setEditing({ image: event.target });
      },
      onDrop: prevent,
      onPaste: event => {
        prevent(event);
        document.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
      },
    });

    if (!onChange) return visual ? canvas : h('pre', null, value);
    const images = visual && template.content.querySelectorAll('img');
    return h('div', { className: 'article-editor' },
      editing ? h(ImageDetails, {
        ...editing, root: editor.current, addFile, pickFile, getAsset, sync, close: () => setEditing(null),
      }) : h('div', { className: 'article-tools', role: 'group', 'aria-label': 'Text formatting' },
        visual && commands.map(([text, cmd, arg]) => h('button', {
          key: text, type: 'button', onMouseDown: prevent, onClick: () => format(cmd, arg),
        }, text)),
        visual && h('button', { type: 'button', onMouseDown: prevent, onClick: addImage }, 'Add image'),
        visual && Array.from(images, (image, index) =>
          h('button', {
            type: 'button', key: index, title: image.alt,
            onClick: () => setEditing({ image: editor.current.querySelectorAll('img')[index] }),
          }, images.length === 1 ? 'Edit image' : 'Edit image ' + (index + 1))),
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
