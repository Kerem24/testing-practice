function analyzeArray(array) {
  const average = Math.round(
    array.reduce((acc, cur) => {
      return acc + cur;
    }, 0) / array.length,
  );

  const min = Math.min(...array);
  const max = Math.max(...array);
  const length = array.length;

  return {
    average: average,
    min: min,
    max: max,
    length: length,
  };
}

export default analyzeArray;
