function wave(str){
  
  if(str.length==0) return mass2=[];
  else
    {
  let mass=[str.length],iter,str2=[];
  
  for(let i=0;i<str.length;i++)
    {
      iter=0;
      if(str[i]==' '){
        mass[i]=null;
      }
      else{
      
      
      while(iter<str.length)
        {
          if(iter==i)
            {
              str2[i]=str[i].toUpperCase();
            }
          else str2[iter]=str[iter];
          iter++;
        }
      mass[i]=str2.toString().replace(/,/g,'');
    }}
  console.log(mass);
  return answer=mass.filter(Boolean);
      
      }
}