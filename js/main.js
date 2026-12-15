import { createPhotoDescriptions } from './data.js';
import { renderGallery } from './gallery.js';
import { setupUploadForm } from './upload-form.js';

renderGallery(createPhotoDescriptions());
setupUploadForm();
