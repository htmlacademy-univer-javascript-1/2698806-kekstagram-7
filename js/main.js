import { loadPhotos } from './api.js';
import { renderGallery } from './gallery.js';
import { setupFilters, activateFilters } from './filters.js';
import { showDataError } from './notifications.js';
import { setupUploadForm } from './upload-form.js';

setupUploadForm();
setupFilters(renderGallery);

loadPhotos()
  .then((photos) => {
    activateFilters(photos);
  })
  .catch(() => {
    showDataError();
  });
