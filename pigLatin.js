const VOWELS = 'aeiou';

const isVowel = (char) => VOWELS.includes(char.toLowerCase());

function translateWord(word) {
  // Vowel start: add "way"
  if (isVowel(word[0])) return `${word}way`;

  // Two consonants: move both to the end; otherwise (consonant + vowel) move one
  const cluster = word.length > 1 && !isVowel(word[1]) ? 2 : 1;
  const translated = `${word.slice(cluster)}${word.slice(0, cluster)}ay`.toLowerCase();

  // Keep a leading capital letter
  const wasCapitalized = word[0] !== word[0].toLowerCase();
  return wasCapitalized ? translated[0].toUpperCase() + translated.slice(1) : translated;
}

function translatePhrase(phrase) {
  // Only letters are translated; spaces and punctuation stay where they are
  return phrase.replace(/[a-z]+/gi, translateWord);
}

const phrase = process.argv.slice(2).join(' ').trim();

if (!phrase) {
  console.error('Usage: node pigLatin.js <english phrase>');
  process.exit(1);
}

console.log(translatePhrase(phrase));
