function toWeirdCase(string){
  let oof=[],iter=0;
  for(let i=0;i<string.length;i++)
  {
    if(iter%2==0&&string[i]!=' ')
      {
      oof[i]=string[i].toUpperCase();
        iter++;
      }
    else if(iter%2!=0&&string[i]!=' ')
      {
      oof[i]=string[i].toLowerCase();
        iter++;
      }
    else
      {
        oof[i]=' ';
        iter=0;
      }
  }   
  console.log(oof);
  return oof.toString().replace(/,/g,'');
}