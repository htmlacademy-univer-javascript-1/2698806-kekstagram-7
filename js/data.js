import { getRandomInteger, getRandomArrayItem, createCounter } from './util.js';

const PHOTO_COUNT = 25;

const LikeCount = {
  MINIMUM: 15,
  MAXIMUM: 200,
};

const CommentCount = {
  MINIMUM: 0,
  MAXIMUM: 30,
};

const AvatarNumber = {
  MINIMUM: 1,
  MAXIMUM: 6,
};

const SentenceCount = {
  MINIMUM: 1,
  MAXIMUM: 2,
};

const COMMENT_SENTENCES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!',
];

const COMMENT_AUTHORS = [
  'Артём',
  'Мария',
  'Кекс',
  'Борис',
  'Анна',
  'Виктор',
  'Елена',
  'Иван',
];

const PHOTO_DESCRIPTIONS = [
  'Отличный день для прогулки!',
  'Мой любимый ракурс.',
  'Утренний кофе вдохновляет.',
  'Магия момента.',
  'Просто оставлю это здесь.',
  'Выходные удались!',
];

const generateCommentId = createCounter();

const createCommentMessage = () => {
  const sentenceCount = getRandomInteger(SentenceCount.MINIMUM, SentenceCount.MAXIMUM);
  const chosenSentences = [];

  while (chosenSentences.length < sentenceCount) {
    const candidate = getRandomArrayItem(COMMENT_SENTENCES);

    if (!chosenSentences.includes(candidate)) {
      chosenSentences.push(candidate);
    }
  }

  return chosenSentences.join(' ');
};

const createComment = () => ({
  id: generateCommentId(),
  avatar: `img/avatar-${getRandomInteger(AvatarNumber.MINIMUM, AvatarNumber.MAXIMUM)}.svg`,
  message: createCommentMessage(),
  name: getRandomArrayItem(COMMENT_AUTHORS),
});

const createPhotoDescription = (photoNumber) => {
  const commentCount = getRandomInteger(CommentCount.MINIMUM, CommentCount.MAXIMUM);

  return {
    id: photoNumber,
    url: `photos/${photoNumber}.jpg`,
    description: getRandomArrayItem(PHOTO_DESCRIPTIONS),
    likes: getRandomInteger(LikeCount.MINIMUM, LikeCount.MAXIMUM),
    comments: Array.from({ length: commentCount }, createComment),
  };
};

const createPhotoDescriptions = () => Array.from(
  { length: PHOTO_COUNT },
  (_, index) => createPhotoDescription(index + 1)
);

export { createPhotoDescriptions };
