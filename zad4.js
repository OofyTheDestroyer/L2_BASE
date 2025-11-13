function findMissing(list) {  
  let first=list[1]-list[0];
  let last=list[list.length-1]-list[list.length-2];
  let iter=last,equal=list[0];
  
  if(first<last) iter=first;
  for(let i=0;i<list.length;i++)
  {
      if(list[i]!=equal) return equal;
      equal+=iter;
  }
  return list[0];
}