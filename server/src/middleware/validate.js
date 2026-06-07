import { ApiError } from '../utils/ApiError.js';

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query
  });

  if (!result.success) {
    const message = result.error.errors.map((error) => error.message).join(', ');
    next(new ApiError(400, message));
    return;
  }

  req.validated = result.data;
  next();
};
