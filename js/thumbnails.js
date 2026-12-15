const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainerElement = document.querySelector('.pictures');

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

const renderThumbnails = (photos) => {
  const thumbnailsFragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    thumbnailsFragment.append(createThumbnailElement(photo));
  });

  picturesContainerElement.querySelectorAll('.picture').forEach((itemElement) => {
    itemElement.remove();
  });

  picturesContainerElement.append(thumbnailsFragment);
};

export { renderThumbnails };
