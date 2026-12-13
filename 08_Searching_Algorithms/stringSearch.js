export const searchString = (str, pattern) => {
  if (str.length < pattern.length) {
    return -1;
  }
  let next = pattern.length;
  let counter = 0;

  for (let i = 0; next <= str.length; i += 1) {
    if (str.slice(i, next) === pattern) {
      counter += 1;
    }
    next += 1;
  }
  return counter;
};
