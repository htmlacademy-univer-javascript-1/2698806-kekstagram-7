/* eslint-disable no-unused-vars */

const MINUTES_PER_HOUR = 60;
const DECIMAL_RADIX = 10;

// 1. Функция для проверки длины строки
function checkStringLength(string, maxLength) {
  return string.length <= maxLength;
}

// 2. Функция для проверки на палиндром
function isPalindrome(string) {
  const cleanString = string.toLowerCase().replaceAll(' ', '');
  const reversedString = cleanString.split('').reverse().join('');
  return cleanString === reversedString;
}

// 3. Функция для извлечения цифр
function extractDigits(input) {
  const stringInput = String(input);
  let result = '';

  for (let i = 0; i < stringInput.length; i++) {
    const char = stringInput[i];
    if (char >= '0' && char <= '9') {
      result += char;
    }
  }

  if (result === '') {
    return NaN;
  }

  return parseInt(result, DECIMAL_RADIX);
}

function convertTimeToMinutes(timeText) {
  const [hours, minutes] = timeText.split(':').map((value) => parseInt(value, DECIMAL_RADIX));

  return hours * MINUTES_PER_HOUR + minutes;
}

function isMeetingWithinWorkday(workdayStart, workdayEnd, meetingStart, meetingDuration) {
  const workdayStartMinutes = convertTimeToMinutes(workdayStart);
  const workdayEndMinutes = convertTimeToMinutes(workdayEnd);
  const meetingStartMinutes = convertTimeToMinutes(meetingStart);
  const meetingEndMinutes = meetingStartMinutes + meetingDuration;

  return meetingStartMinutes >= workdayStartMinutes && meetingEndMinutes <= workdayEndMinutes;
}
