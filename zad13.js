function hexStringToRGB(hexString) {
  
  let rHex = hexString.slice(1, 3);
  let gHex = hexString.slice(3, 5);
  let bHex = hexString.slice(5, 7);
  let r = parseInt(rHex, 16);
  let g = parseInt(gHex, 16);
  let b = parseInt(bHex, 16);
  
  return { r, g, b };
  
}