function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
}
function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ success: false, message: 'Student code or email already exists.' });
  }
  res.status(err.status || 500).json({ success: false, message: err.message || 'Internal server error' });
}
module.exports = { notFound, errorHandler };
