import { debounce } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const FILTER_RENDER_DELAY = 500;

const FilterType = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersContainerElement = document.querySelector('.img-filters');
const filtersFormElement = filtersContainerElement.querySelector('.img-filters__form');

let sourcePhotos = [];
let activeFilter = FilterType.DEFAULT;
let renderCallback = null;
let isFilterRenderScheduled = false;

const shufflePhotos = (photos) => {
  const shuffledPhotos = photos.slice();

  for (let i = shuffledPhotos.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[i]];
  }

  return shuffledPhotos;
};

const comparePhotosByComments = (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length;

const getFilteredPhotos = () => {
  switch (activeFilter) {
    case FilterType.RANDOM:
      return shufflePhotos(sourcePhotos).slice(0, RANDOM_PHOTOS_COUNT);
    case FilterType.DISCUSSED:
      return sourcePhotos.slice().sort(comparePhotosByComments);
    default:
      return sourcePhotos.slice();
  }
};

const debouncedRenderPhotos = debounce(() => {
  isFilterRenderScheduled = false;

  if (sourcePhotos.length > 0 && renderCallback) {
    renderCallback(getFilteredPhotos());
  }
}, FILTER_RENDER_DELAY);

const setActiveFilterButton = (targetButtonElement) => {
  const currentActiveButtonElement = filtersFormElement.querySelector('.img-filters__button--active');

  if (currentActiveButtonElement) {
    currentActiveButtonElement.classList.remove('img-filters__button--active');
  }

  targetButtonElement.classList.add('img-filters__button--active');
};

const onFiltersFormClick = (evt) => {
  const clickedButtonElement = evt.target.closest('.img-filters__button');

  if (!clickedButtonElement || clickedButtonElement.id === activeFilter) {
    return;
  }

  activeFilter = clickedButtonElement.id;
  setActiveFilterButton(clickedButtonElement);
  isFilterRenderScheduled = true;
  debouncedRenderPhotos();
};

const setupFilters = (onFilterChange) => {
  renderCallback = onFilterChange;
  filtersFormElement.addEventListener('click', onFiltersFormClick);
};

const activateFilters = (photos) => {
  sourcePhotos = photos.slice();
  filtersContainerElement.classList.remove('img-filters--inactive');

  if (!renderCallback) {
    return;
  }

  if (activeFilter !== FilterType.DEFAULT && !isFilterRenderScheduled) {
    renderCallback(getFilteredPhotos());
    return;
  }

  renderCallback(sourcePhotos);
};

export { setupFilters, activateFilters };
