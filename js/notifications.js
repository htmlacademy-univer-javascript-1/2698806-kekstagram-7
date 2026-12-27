import { isEscapeKey } from './util.js';

const DATA_ERROR_TIMEOUT = 5000;
const DATA_ERROR_TEXT = 'Не удалось загрузить данные. Попробуйте обновить страницу';

const NotificationSelector = {
  SUCCESS_INNER: '.success__inner',
  SUCCESS_BUTTON: '.success__button',
  ERROR_INNER: '.error__inner',
  ERROR_BUTTON: '.error__button',
};

const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

let activeNotificationElement = null;
let activeCloseButtonElement = null;
let activeInnerSelector = '';

const isNotificationOpen = () => Boolean(activeNotificationElement);

const closeNotification = () => {
  activeCloseButtonElement.removeEventListener('click', onCloseButtonClick);
  document.removeEventListener('keydown', onDocumentKeydown);
  document.removeEventListener('click', onDocumentClick);
  activeNotificationElement.remove();
  activeNotificationElement = null;
  activeCloseButtonElement = null;
  activeInnerSelector = '';
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeNotification();
  }
}

function onDocumentClick(evt) {
  if (!evt.target.closest(activeInnerSelector)) {
    closeNotification();
  }
}

function onCloseButtonClick() {
  closeNotification();
}

const showNotification = (templateElement, innerSelector, buttonSelector) => {
  const notificationElement = templateElement.cloneNode(true);
  const closeButtonElement = notificationElement.querySelector(buttonSelector);

  activeNotificationElement = notificationElement;
  activeCloseButtonElement = closeButtonElement;
  activeInnerSelector = innerSelector;

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('click', onDocumentClick);
  document.body.append(notificationElement);
};

const showSuccessNotification = () => {
  showNotification(
    successTemplateElement,
    NotificationSelector.SUCCESS_INNER,
    NotificationSelector.SUCCESS_BUTTON
  );
};

const showErrorNotification = () => {
  showNotification(
    errorTemplateElement,
    NotificationSelector.ERROR_INNER,
    NotificationSelector.ERROR_BUTTON
  );
};

const showDataError = () => {
  const errorBannerElement = document.createElement('div');
  errorBannerElement.classList.add('data-error');
  errorBannerElement.textContent = DATA_ERROR_TEXT;

  document.body.append(errorBannerElement);

  setTimeout(() => {
    errorBannerElement.remove();
  }, DATA_ERROR_TIMEOUT);
};

export {
  showDataError,
  showSuccessNotification,
  showErrorNotification,
  isNotificationOpen,
};
