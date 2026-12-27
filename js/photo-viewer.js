import { isEscapeKey } from './util.js';

const AVATAR_SIZE = 35;
const COMMENTS_BATCH_SIZE = 5;

const bigPictureElement = document.querySelector('.big-picture');
const previewImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsShownElement = bigPictureElement.querySelector('.social__comment-shown-count');
const commentsTotalElement = bigPictureElement.querySelector('.comments-count');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCommentsCount = 0;

const createCommentElement = ({ avatar, name, message }) => {
  const commentItemElement = document.createElement('li');
  commentItemElement.classList.add('social__comment');

  const avatarImageElement = document.createElement('img');
  avatarImageElement.classList.add('social__picture');
  avatarImageElement.src = avatar;
  avatarImageElement.alt = name;
  avatarImageElement.width = AVATAR_SIZE;
  avatarImageElement.height = AVATAR_SIZE;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = message;

  commentItemElement.append(avatarImageElement, textElement);

  return commentItemElement;
};

const renderNextCommentsBatch = () => {
  const nextComments = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_BATCH_SIZE);
  const commentsFragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    commentsFragment.append(createCommentElement(comment));
  });

  commentsListElement.append(commentsFragment);
  shownCommentsCount += nextComments.length;
  commentsShownElement.textContent = shownCommentsCount;
  commentsLoaderElement.classList.toggle('hidden', shownCommentsCount >= currentComments.length);
};

const onCommentsLoaderClick = () => {
  renderNextCommentsBatch();
};

const closePhotoViewer = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  closeButtonElement.removeEventListener('click', onCloseButtonClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
  currentComments = [];
  shownCommentsCount = 0;
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closePhotoViewer();
  }
}

function onCloseButtonClick() {
  closePhotoViewer();
}

const openPhotoViewer = ({ url, description, likes, comments }) => {
  previewImageElement.src = url;
  previewImageElement.alt = description;
  likesCountElement.textContent = likes;
  commentsTotalElement.textContent = comments.length;
  captionElement.textContent = description;

  currentComments = comments;
  shownCommentsCount = 0;
  commentsListElement.replaceChildren();
  renderNextCommentsBatch();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  closeButtonElement.addEventListener('click', onCloseButtonClick);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
};

export { openPhotoViewer };
