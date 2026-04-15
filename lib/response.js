res.set =
res.header = function header(field, val) {
  if (arguments.length === 2) {
    var value = Array.isArray(val)
      ? val.map(String)
      : String(val);

    // Content-Type validation only - no automatic mime resolution
    // Use res.type() for proper content-type with charset handling
    if (field.toLowerCase() === 'content-type' && Array.isArray(value)) {
      throw new TypeError('Content-Type cannot be set to an Array');
    }

    this.setHeader(field, value);
  } else {
    for (var key in field) {
      this.set(key, field[key]);
    }
  }
  return this;
};
