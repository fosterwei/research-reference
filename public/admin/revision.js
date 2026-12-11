// A new draft must go through the existing revision-specific reviewer sign-off.
CMS.registerEventListener({
  name: 'preSave',
  handler: ({ entry }) => {
    if (entry.get('collection') === 'compounds') {
      return entry.get('data').set('guide_revision', crypto.randomUUID());
    }
  },
});
