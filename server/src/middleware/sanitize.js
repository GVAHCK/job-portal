import sanitizeHtml from 'sanitize-html';

const sanitizeValue = (value) => {
  if (Array.isArray(value)) return value.map(sanitizeValue);
  if (value && typeof value === 'object') {
    return Object.entries(value).reduce((clean, [key, nestedValue]) => {
      if (key.startsWith('$') || key.includes('.')) return clean;
      clean[key] = sanitizeValue(nestedValue);
      return clean;
    }, {});
  }
  if (typeof value === 'string') {
    return sanitizeHtml(value.trim(), { allowedTags: [], allowedAttributes: {} });
  }
  return value;
};

export const sanitizeRequest = (req, res, next) => {
  req.body = sanitizeValue(req.body);
  req.query = sanitizeValue(req.query);
  req.params = sanitizeValue(req.params);
  next();
};
