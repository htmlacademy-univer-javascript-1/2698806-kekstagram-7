const DEFAULT_EFFECT = 'none';
const DECIMAL_PLACES = 1;

const effects = {
  none: {
    style: 'none',
    minimum: 0,
    maximum: 100,
    step: 1,
    unit: '',
  },
  chrome: {
    style: 'grayscale',
    minimum: 0,
    maximum: 1,
    step: 0.1,
    unit: '',
  },
  sepia: {
    style: 'sepia',
    minimum: 0,
    maximum: 1,
    step: 0.1,
    unit: '',
  },
  marvin: {
    style: 'invert',
    minimum: 0,
    maximum: 100,
    step: 1,
    unit: '%',
  },
  phobos: {
    style: 'blur',
    minimum: 0,
    maximum: 3,
    step: 0.1,
    unit: 'px',
  },
  heat: {
    style: 'brightness',
    minimum: 1,
    maximum: 3,
    step: 0.1,
    unit: '',
  },
};

const previewImageElement = document.querySelector('.img-upload__preview img');
const effectLevelContainerElement = document.querySelector('.img-upload__effect-level');
const effectLevelValueElement = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const effectsListElement = document.querySelector('.effects__list');

let currentEffect = effects[DEFAULT_EFFECT];

const onSliderUpdate = () => {
  const sliderValue = sliderElement.noUiSlider.get();

  if (currentEffect === effects[DEFAULT_EFFECT]) {
    effectLevelValueElement.value = '';
    previewImageElement.style.removeProperty('filter');
    return;
  }

  effectLevelValueElement.value = sliderValue;
  previewImageElement.style.filter = `${currentEffect.style}(${sliderValue}${currentEffect.unit})`;
};

const applyEffect = (effectName) => {
  currentEffect = effects[effectName];

  if (currentEffect === effects[DEFAULT_EFFECT]) {
    effectLevelContainerElement.classList.add('hidden');
    previewImageElement.style.removeProperty('filter');
    effectLevelValueElement.value = '';
    return;
  }

  effectLevelContainerElement.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: {
      min: currentEffect.minimum,
      max: currentEffect.maximum,
    },
    start: currentEffect.maximum,
    step: currentEffect.step,
  });
};

const onEffectsListChange = (evt) => {
  if (!evt.target.classList.contains('effects__radio')) {
    return;
  }

  applyEffect(evt.target.value);
};

const resetEffects = () => {
  applyEffect(DEFAULT_EFFECT);
};

const setupEffects = () => {
  noUiSlider.create(sliderElement, {
    range: {
      min: effects[DEFAULT_EFFECT].minimum,
      max: effects[DEFAULT_EFFECT].maximum,
    },
    start: effects[DEFAULT_EFFECT].maximum,
    step: effects[DEFAULT_EFFECT].step,
    connect: 'lower',
    format: {
      to(value) {
        const roundedValue = Number(value.toFixed(DECIMAL_PLACES));

        return String(roundedValue);
      },
      from(value) {
        return parseFloat(value);
      },
    },
  });

  resetEffects();
};

const activateEffects = () => {
  resetEffects();
  sliderElement.noUiSlider.on('update', onSliderUpdate);
  effectsListElement.addEventListener('change', onEffectsListChange);
};

const deactivateEffects = () => {
  sliderElement.noUiSlider.off('update');
  effectsListElement.removeEventListener('change', onEffectsListChange);
  resetEffects();
};

export { setupEffects, activateEffects, deactivateEffects };
