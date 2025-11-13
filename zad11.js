function domainName(url){
  let check=url.search(/(\/\/|\.).*\./),answer="",wrong=false;
  if(url[check]=='/')check+=2;
  else check++;
  if(url[check]=='w'&&url[check+1]=='w'&&url[check+2]=='w')check+=4;
  console.log(check);
  while(url[check]!='.')
    {
    answer+=url[check];
      if(url[check]=='/')
        {
        wrong=true;
          break;
        }
      check++;
    }
  if(wrong==true)
    
    {
      answer="";
    check=0;
      while(url[check]!='.')
    {
    answer+=url[check];
      check++;
    }
    }
  console.log(url);
  console.log(answer);
  return answer;
}