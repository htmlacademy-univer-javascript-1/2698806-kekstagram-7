const ScaleSetting = {
  STEP: 25,
  MINIMUM: 25,
  MAXIMUM: 100,
  DEFAULT: 100,
};

const PERCENT_DIVISOR = 100;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleValueElement = document.querySelector('.scale__control--value');
const previewImageElement = document.querySelector('.img-upload__preview img');

let currentScale = ScaleSetting.DEFAULT;

const applyScale = (scaleValue) => {
  currentScale = scaleValue;
  scaleValueElement.value = `${scaleValue}%`;
  previewImageElement.style.transform = `scale(${scaleValue / PERCENT_DIVISOR})`;
};

const onSmallerButtonClick = () => {
  const nextScale = Math.max(ScaleSetting.MINIMUM, currentScale - ScaleSetting.STEP);
  applyScale(nextScale);
};

const onBiggerButtonClick = () => {
  const nextScale = Math.min(ScaleSetting.MAXIMUM, currentScale + ScaleSetting.STEP);
  applyScale(nextScale);
};

const resetScale = () => {
  applyScale(ScaleSetting.DEFAULT);
};

const setupScale = () => {
  smallerButtonElement.addEventListener('click', onSmallerButtonClick);
  biggerButtonElement.addEventListener('click', onBiggerButtonClick);
  resetScale();
};

export { setupScale, resetScale };
