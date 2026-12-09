// utils/errors.js

const BAD_REQUEST_ERROR_CODE = 400; // the request data is wrong
const UNAUTHORIZED_ERROR_CODE = 401; // not logged in, or bad email/password
const FORBIDDEN_ERROR_CODE = 403; // logged in, but not allowed (someone else's article)
const NOT_FOUND_ERROR_CODE = 404; // the thing doesn't exist
const CONFLICT_ERROR_CODE = 409; // the email is already used
const INTERNAL_SERVER_ERROR_CODE = 500; // our bug or a crash

module.exports = {
  BAD_REQUEST_ERROR_CODE,
  UNAUTHORIZED_ERROR_CODE,
  FORBIDDEN_ERROR_CODE,
  NOT_FOUND_ERROR_CODE,
  CONFLICT_ERROR_CODE,
  INTERNAL_SERVER_ERROR_CODE,
};
