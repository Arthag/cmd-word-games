const ALPHABET_LENGTH = 26;

function shiftLetter(letter, shift) {
  const base = letter === letter.toLowerCase() ? 'a'.charCodeAt(0) : 'A'.charCodeAt(0);
  const position = letter.charCodeAt(0) - base;
  // Double modulo keeps negative shifts (left) inside 0-25
  const shifted = (((position + shift) % ALPHABET_LENGTH) + ALPHABET_LENGTH) % ALPHABET_LENGTH;
  return String.fromCharCode(base + shifted);
}

function encrypt(phrase, shift) {
  // Only letters are shifted; spaces, digits and punctuation stay as they are
  return phrase.replace(/[a-z]/gi, (letter) => shiftLetter(letter, shift));
}

// Last argument is the shift, everything before it is the phrase
const args = process.argv.slice(2);
const shift = Number(args[args.length - 1]);
const phrase = args.slice(0, -1).join(' ');

if (args.length < 2 || !Number.isInteger(shift) || !phrase.trim()) {
  console.error('Usage: node caesarCipher.js <phrase> <shift>');
  process.exit(1);
}

console.log(encrypt(phrase, shift));
