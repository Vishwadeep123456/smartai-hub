
 // NOT FOUND MIDDLEWARE
export const notFound = (req, res, next) => {
  const error = new Error(
    `Route Not Found - ${req.originalUrl}`
  );

  res.status(404);
  next(error);
};

// GLOBAL ERROR HANDLER
export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  let message = err.message || "Internal Server Error";

  // MongoDB Invalid Object ID
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID";
  }

  // MongoDB Duplicate Email Error
  if (err.code === 11000) {
    statusCode = 409;
    message = "This data already exists";
  }

  // MongoDB Validation Error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
  }

  // JWT Errors
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid authentication token";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Authentication token has expired";
  }

  console.error("Backend Error:", err);

  return res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });
};

export default errorHandler;
