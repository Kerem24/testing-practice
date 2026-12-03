function capitalize(string) {
  string = string.trim();
  let firstLetter = string.slice(0, 1);
  firstLetter = firstLetter.toUpperCase();

  return firstLetter + string.slice(1);
}

export default capitalize;
