import { renderThumbnails } from './thumbnails.js';
import { openPhotoViewer } from './photo-viewer.js';

const picturesContainerElement = document.querySelector('.pictures');

let currentPhotos = [];

const onPicturesContainerClick = (evt) => {
  const thumbnailElement = evt.target.closest('.picture');

  if (!thumbnailElement) {
    return;
  }

  evt.preventDefault();

  const photoId = Number(thumbnailElement.dataset.photoId);
  const selectedPhoto = currentPhotos.find((photo) => photo.id === photoId);

  if (selectedPhoto) {
    openPhotoViewer(selectedPhoto);
  }
};

const renderGallery = (photos) => {
  currentPhotos = photos;
  renderThumbnails(photos);
};

picturesContainerElement.addEventListener('click', onPicturesContainerClick);

export { renderGallery };
