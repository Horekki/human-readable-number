module.exports = function toReadable(number) {
  if (number === 0) return 'zero';
  const digits = [
    '',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
  ];
  const tenToTwenty = [
    'ten',
    'eleven',
    'twelve',
    'thirteen',
    'fourteen',
    'fifteen',
    'sixteen',
    'seventeen',
    'eighteen',
    'nineteen',
  ];
  const dozens = [
    '',
    'ten',
    'twenty',
    'thirty',
    'forty',
    'fifty',
    'sixty',
    'seventy',
    'eighty',
    'ninety',
  ];
  let num = number;
  const result = [];
  if (num >= 100) {
    const hundreds = Math.floor(num / 100);
    result.push(`${digits[hundreds]} hundred`);
    num -= hundreds * 100;
  }
  if (num >= 20) {
    const tens = Math.floor(num / 10);
    result.push(dozens[tens]);
    num -= tens * 10;
  } else if (num >= 10) {
    result.push(tenToTwenty[num - 10]);
  }
  if (num > 0) {
    result.push(digits[num]);
  }
  return result.join(' ').trim();
};
