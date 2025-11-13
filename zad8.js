function expandedForm(num) {
  console.log(num);
  let string="",newnum=num.toString(),string2=`${newnum[0]}`,iter=0;
  while(iter<newnum.length-1)
        {
          string2+='0';
          iter++;
        }
  
  string+=string2;
  for(let i=1;i<newnum.length;i++)
    {
      iter=i;
      
      if(newnum[i]=='0')
        {
          
        }
      else{
      string2=` + ${newnum[i]}`;
      while(iter<newnum.length-1)
        {
          string2+='0';
          iter++;
        }
       
        string+=string2;
      }
      
    }
  console.log(string);
  return string;
}