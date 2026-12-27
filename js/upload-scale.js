const ScaleSetting = {
  STEP: 25,
  MINIMUM: 25,
  MAXIMUM: 100,
  DEFAULT: 100,
};

const PERCENT_DIVISOR = 100;
const DECIMAL_RADIX = 10;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleValueElement = document.querySelector('.scale__control--value');
const previewImageElement = document.querySelector('.img-upload__preview img');

const applyScale = (scaleValue) => {
  scaleValueElement.value = `${scaleValue}%`;
  previewImageElement.style.transform = `scale(${scaleValue / PERCENT_DIVISOR})`;
};

const getCurrentScale = () => parseInt(scaleValueElement.value, DECIMAL_RADIX);

const onSmallerButtonClick = () => {
  const nextScale = Math.max(ScaleSetting.MINIMUM, getCurrentScale() - ScaleSetting.STEP);
  applyScale(nextScale);
};

const onBiggerButtonClick = () => {
  const nextScale = Math.min(ScaleSetting.MAXIMUM, getCurrentScale() + ScaleSetting.STEP);
  applyScale(nextScale);
};

const activateScale = () => {
  applyScale(ScaleSetting.DEFAULT);
  smallerButtonElement.addEventListener('click', onSmallerButtonClick);
  biggerButtonElement.addEventListener('click', onBiggerButtonClick);
};

const deactivateScale = () => {
  smallerButtonElement.removeEventListener('click', onSmallerButtonClick);
  biggerButtonElement.removeEventListener('click', onBiggerButtonClick);
  applyScale(ScaleSetting.DEFAULT);
};

export { activateScale, deactivateScale };
