const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainerElement = document.querySelector('.pictures');

let renderedThumbnailElements = [];

const createThumbnailElement = ({ id, url, description, likes, comments }) => {
  const thumbnailElement = pictureTemplateElement.cloneNode(true);
  const imageElement = thumbnailElement.querySelector('.picture__img');
  const likesElement = thumbnailElement.querySelector('.picture__likes');
  const commentsElement = thumbnailElement.querySelector('.picture__comments');

  thumbnailElement.dataset.photoId = id;
  imageElement.src = url;
  imageElement.alt = description;
  likesElement.textContent = likes;
  commentsElement.textContent = comments.length;

  return thumbnailElement;
};

const clearThumbnails = () => {
  renderedThumbnailElements.forEach((thumbnailElement) => {
    thumbnailElement.remove();
  });
  renderedThumbnailElements = [];
};

const renderThumbnails = (photos) => {
  clearThumbnails();

  const thumbnailsFragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const thumbnailElement = createThumbnailElement(photo);
    renderedThumbnailElements.push(thumbnailElement);
    thumbnailsFragment.append(thumbnailElement);
  });

  picturesContainerElement.append(thumbnailsFragment);
};

export { renderThumbnails };
