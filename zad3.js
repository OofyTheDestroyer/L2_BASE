function whatCentury(year)
{
  
  let answer=0,secp="th",oof;  
      answer=year.slice(0,2);
  if(year[2]=='0'&&year[3]=='0')
    {
          oof=parseInt(answer);
    }
    else  oof=parseInt(answer)+1;
      if(Math.floor(oof/10)==1)
        {
          
        }
        else
          {
            if(oof%10==1) secp="st";
            else if(oof%10==2) secp="nd";
            else if(oof%10==3) secp="rd";
          }
      console.log(year);
      console.log(`${oof}${secp}`);
      return (`${oof}${secp}`);
    
}