import { isEscapeKey } from './util.js';
import { setupScale, resetScale } from './upload-scale.js';
import { setupEffects, resetEffects } from './upload-effects.js';
import { sendPhoto } from './api.js';
import { showSuccessNotification, showErrorNotification, isNotificationOpen } from './notifications.js';

const MAXIMUM_HASHTAGS_COUNT = 5;
const MAXIMUM_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;
const ALLOWED_FILE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';

const ValidatorPriority = {
  HASHTAG_SYNTAX: 3,
  HASHTAG_COUNT: 2,
  HASHTAG_DUPLICATES: 1,
};

const ValidationError = {
  INVALID_HASHTAG: 'Хэш-тег должен начинаться с # и содержать от 1 до 19 букв или цифр',
  TOO_MANY_HASHTAGS: `Нельзя указать больше ${MAXIMUM_HASHTAGS_COUNT} хэш-тегов`,
  DUPLICATE_HASHTAGS: 'Хэш-теги не должны повторяться',
  DESCRIPTION_TOO_LONG: `Длина комментария не может превышать ${MAXIMUM_DESCRIPTION_LENGTH} символов`,
};

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const uploadFormElement = document.querySelector('.img-upload__form');
const uploadInputElement = uploadFormElement.querySelector('.img-upload__input');
const uploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const previewImageElement = uploadFormElement.querySelector('.img-upload__preview img');
const effectPreviewElements = uploadFormElement.querySelectorAll('.effects__preview');
const closeButtonElement = uploadFormElement.querySelector('.img-upload__cancel');
const hashtagsInputElement = uploadFormElement.querySelector('.text__hashtags');
const descriptionInputElement = uploadFormElement.querySelector('.text__description');
const submitButtonElement = uploadFormElement.querySelector('.img-upload__submit');

let currentPreviewUrl = null;

const pristine = new Pristine(uploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const parseHashtags = (rawText) => rawText.trim().split(/\s+/).filter(Boolean);

const hasValidHashtagsSyntax = (value) => parseHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag));

const hasValidHashtagsCount = (value) => parseHashtags(value).length <= MAXIMUM_HASHTAGS_COUNT;

const hasUniqueHashtags = (value) => {
  const normalizedTags = parseHashtags(value).map((tag) => tag.toLowerCase());

  return new Set(normalizedTags).size === normalizedTags.length;
};

const hasValidDescriptionLength = (value) => value.length <= MAXIMUM_DESCRIPTION_LENGTH;

pristine.addValidator(
  hashtagsInputElement,
  hasValidHashtagsSyntax,
  ValidationError.INVALID_HASHTAG,
  ValidatorPriority.HASHTAG_SYNTAX,
  true
);

pristine.addValidator(
  hashtagsInputElement,
  hasValidHashtagsCount,
  ValidationError.TOO_MANY_HASHTAGS,
  ValidatorPriority.HASHTAG_COUNT,
  true
);

pristine.addValidator(
  hashtagsInputElement,
  hasUniqueHashtags,
  ValidationError.DUPLICATE_HASHTAGS,
  ValidatorPriority.HASHTAG_DUPLICATES,
  true
);

pristine.addValidator(
  descriptionInputElement,
  hasValidDescriptionLength,
  ValidationError.DESCRIPTION_TOO_LONG
);

const isValidImageFile = (file) => {
  const fileName = file.name.toLowerCase();

  return ALLOWED_FILE_EXTENSIONS.some((extension) => fileName.endsWith(extension));
};

const updatePreviewImage = (file) => {
  if (currentPreviewUrl) {
    URL.revokeObjectURL(currentPreviewUrl);
  }

  currentPreviewUrl = URL.createObjectURL(file);
  previewImageElement.src = currentPreviewUrl;

  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = `url(${currentPreviewUrl})`;
  });
};

const resetPreviewImage = () => {
  previewImageElement.src = DEFAULT_PREVIEW_SRC;
  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.removeProperty('background-image');
  });

  if (currentPreviewUrl) {
    URL.revokeObjectURL(currentPreviewUrl);
    currentPreviewUrl = null;
  }
};

const isTextFieldFocused = () => document.activeElement === hashtagsInputElement || document.activeElement === descriptionInputElement;

const toggleSubmitButton = (isDisabled) => {
  submitButtonElement.disabled = isDisabled;
  submitButtonElement.textContent = isDisabled ? SubmitButtonText.SENDING : SubmitButtonText.IDLE;
};

const closeUploadModal = () => {
  uploadFormElement.reset();
  resetScale();
  resetEffects();
  resetPreviewImage();
  pristine.reset();
  uploadOverlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !isTextFieldFocused() && !isNotificationOpen()) {
    evt.preventDefault();
    closeUploadModal();
  }
}

const openUploadModal = () => {
  uploadOverlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onUploadInputChange = () => {
  const selectedFile = uploadInputElement.files[0];

  if (!selectedFile || !isValidImageFile(selectedFile)) {
    return;
  }

  updatePreviewImage(selectedFile);
  openUploadModal();
};

const onCloseButtonClick = (evt) => {
  evt.preventDefault();
  closeUploadModal();
};

const onUploadFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  pristine.reset();
  toggleSubmitButton(true);

  sendPhoto(new FormData(evt.target))
    .then(() => {
      closeUploadModal();
      showSuccessNotification();
    })
    .catch(() => {
      showErrorNotification();
    })
    .finally(() => {
      toggleSubmitButton(false);
    });
};

const setupUploadForm = () => {
  setupScale();
  setupEffects();
  uploadInputElement.addEventListener('change', onUploadInputChange);
  closeButtonElement.addEventListener('click', onCloseButtonClick);
  uploadFormElement.addEventListener('submit', onUploadFormSubmit);
};

export { setupUploadForm };
