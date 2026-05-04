function caesarCipher(str, shift) {
  return str.split('').map(char => {
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      const base = code >= 97 ? 97 : 65;

      return String.fromCharCode(
        ((code - base + shift) % 26) + base
      );
    }
    return char;
  }).join('');
}

module.exports = caesarCipher;