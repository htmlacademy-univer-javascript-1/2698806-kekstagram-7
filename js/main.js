import { loadPhotos } from './api.js';
import { renderGallery } from './gallery.js';
import { showDataError } from './notifications.js';
import { setupUploadForm } from './upload-form.js';

setupUploadForm();

loadPhotos()
  .then((photos) => {
    renderGallery(photos);
  })
  .catch(() => {
    showDataError();
  });
