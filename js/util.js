const ESCAPE_KEY = 'Escape';
const DEFAULT_DEBOUNCE_DELAY = 500;

const isEscapeKey = (evt) => evt.key === ESCAPE_KEY;

const debounce = (callback, timeoutDelay = DEFAULT_DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...rest), timeoutDelay);
  };
};

export { isEscapeKey, debounce };
