const ESCAPE_KEY = 'Escape';

const getRandomInteger = (lowerBound, upperBound) => {
  const start = Math.ceil(Math.min(lowerBound, upperBound));
  const finish = Math.floor(Math.max(lowerBound, upperBound));
  const value = Math.random() * (finish - start + 1) + start;

  return Math.floor(value);
};

const getRandomArrayItem = (items) => items[getRandomInteger(0, items.length - 1)];

const createCounter = () => {
  let currentValue = 0;

  return () => {
    currentValue += 1;
    return currentValue;
  };
};

const isEscapeKey = (evt) => evt.key === ESCAPE_KEY;

export { getRandomInteger, getRandomArrayItem, createCounter, isEscapeKey };
