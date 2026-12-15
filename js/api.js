const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};

const Method = {
  GET: 'GET',
  POST: 'POST',
};

const ErrorMessage = {
  GET_DATA: 'Не удалось загрузить фотографии. Попробуйте обновить страницу',
  SEND_DATA: 'Не удалось отправить форму. Попробуйте ещё раз',
};

const sendRequest = (route, errorMessage, method = Method.GET, body = null) =>
  fetch(`${BASE_URL}${route}`, { method, body })
    .then((response) => {
      if (!response.ok) {
        throw new Error(errorMessage);
      }

      return response;
    })
    .catch(() => {
      throw new Error(errorMessage);
    });

const loadPhotos = () =>
  sendRequest(Route.GET_DATA, ErrorMessage.GET_DATA)
    .then((response) => response.json())
    .catch(() => {
      throw new Error(ErrorMessage.GET_DATA);
    });

const sendPhoto = (body) => sendRequest(Route.SEND_DATA, ErrorMessage.SEND_DATA, Method.POST, body);

export { loadPhotos, sendPhoto };
