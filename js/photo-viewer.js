import { isEscapeKey } from './util.js';

const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const previewImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsTotalElement = bigPictureElement.querySelector('.comments-count');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentCountElement = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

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

const renderComments = (comments) => {
  const commentsFragment = document.createDocumentFragment();

  comments.forEach((comment) => {
    commentsFragment.append(createCommentElement(comment));
  });

  commentsListElement.replaceChildren(commentsFragment);
};

const closePhotoViewer = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closePhotoViewer();
  }
}

const onCloseButtonClick = () => {
  closePhotoViewer();
};

const openPhotoViewer = ({ url, description, likes, comments }) => {
  previewImageElement.src = url;
  previewImageElement.alt = description;
  likesCountElement.textContent = likes;
  commentsTotalElement.textContent = comments.length;
  captionElement.textContent = description;

  renderComments(comments);

  commentCountElement.classList.add('hidden');
  commentsLoaderElement.classList.add('hidden');
  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

closeButtonElement.addEventListener('click', onCloseButtonClick);

export { openPhotoViewer };
