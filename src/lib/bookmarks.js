const slugPattern = /^mona-[0-9A-Za-z]{4}$/;

export function normalizeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) throw new TypeError('A URL is required.');

  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const url = new URL(candidate);
  if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) {
    throw new TypeError('Enter a valid HTTP or HTTPS URL.');
  }

  return url.href;
}

export function loadBookmarks(serialized) {
  if (typeof serialized !== 'string' || serialized.length === 0) return [];

  try {
    const parsed = JSON.parse(serialized);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((bookmark) => {
      if (
        bookmark === null ||
        typeof bookmark !== 'object' ||
        Array.isArray(bookmark) ||
        typeof bookmark.url !== 'string' ||
        typeof bookmark.slug !== 'string' ||
        !slugPattern.test(bookmark.slug)
      ) {
        return false;
      }

      try {
        return normalizeUrl(bookmark.url) === bookmark.url;
      } catch {
        return false;
      }
    }).map(({ url, slug }) => ({ url, slug }));
  } catch {
    return [];
  }
}

export function formatBookmark({ url, slug }) {
  return `${url} :: ${slug}`;
}
