function hasTwoCubeSums(n) {
	var num1=0,num2=0,check1=false,check2=false,lim=Math.cbrt(n);
  for(var i=0;i<lim;i++)
    {
      for(var j=0;j<lim;j++)
        {
          if(Math.pow(i,3)+Math.pow(j,3)==n&&i!=j)
            {
              num1=i;
              num2=j;
              check1=true;
              break;
            }
        }
    }
  for(var i=0;i<lim;i++)
    {
      for(var j=0;j<lim;j++)
        {
          if(Math.pow(i,3)+Math.pow(j,3)==n&&i!=j&&i!=num1&&j!=num1&&i!=num2&&j!=num2)
            {
              
              check2=true;
              break;
            }
        }
    }
  if(check1==true&&check2==true)
    {
      return(true);
    }
  else return(false);
}