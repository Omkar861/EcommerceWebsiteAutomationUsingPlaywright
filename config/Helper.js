function getPriceNumber(priceString) {
  // \d+ finds the first group of digits
  const match = priceString.match(/\d+/); 
  
  // If a match is found, convert to Number, else return 0
  return match ? Number(match[0]) : 0;
}

export default getPriceNumber;