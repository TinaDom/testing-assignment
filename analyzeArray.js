function analyzeArray(arr) {
  const average = arr.reduce((a, b) => a + b, 0) / arr.length;

  return {
    average: average,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length
  };
}

module.exports = analyzeArray;
