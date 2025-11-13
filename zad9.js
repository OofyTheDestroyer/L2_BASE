function solution(str){
   let answer=[],lim,iter=0,check=false;
  if(str.length%2==0)
    {
      lim=str.length/2;
}
  else
    {
      check=true;
      lim=Math.ceil((str.length/2));
      console.log(lim);
    }
  for(let i=0;i<lim;i++)
    {
      if(i==lim-1&&check==true) answer[i]=`${str[iter]}_`;
      else answer[i]=`${str[iter]}${str[iter+1]}`;
      iter+=2;
    }
  return answer;
}