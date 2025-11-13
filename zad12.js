function longest(arr, n) {
  const sorted = arr
    .map((str, index) => ({ str, index })) 
    .sort((a, b) => {
     
      if (b.str.length !== a.str.length) {
        return b.str.length - a.str.length;
      }
      
      return a.index - b.index;
    });
  return sorted[n - 1].str;
}