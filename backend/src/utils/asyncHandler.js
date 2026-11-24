/**
 * Wraps an async Express route/controller handler so rejected promises
 * are forwarded to next(err) instead of crashing the process.
 * Usage: router.get('/', asyncHandler(controller.list))
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
