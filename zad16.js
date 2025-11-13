Array.prototype.square = function() {
 console.log("square");
  return this.map(element => element * element);
};
Array.prototype.cube = function() {
 console.log("cube");
  return this.map(element => element * element*element);
};
Array.prototype.average = function() {
  console.log("average");
 if(this.length==0) return NaN;
  let sum=0,count=0;
  while(count<this.length)
    {
      sum+=this[count];
      count++;
    }
  return sum/(count);
};
Array.prototype.sum = function() {
  console.log("sum");
  let sum=0;
    for(let i=0;i<this.length;i++)
      {
        sum+=this[i];
      }
  return sum;
};
Array.prototype.even = function() {
  console.log("even");
   console.log(this);
  if(this.length==0) return [];
  else{
  let count=0;
    for(let i=0;i<this.length;i++)
      {
        if(this[i]%2==0)
          {
            count++;
          }
      }
    if(count==0) return [];
    else
      {
    let answer=[count],iter=0;
  for(let i=0;i<this.length;i++)
      {
        if(this[i]%2==0)
          {
            answer[iter]=this[i];
            iter++
          }
      }
  return answer;}}
 
};
Array.prototype.odd = function() {
  console.log("odd");
  console.log(this);
  if(this.length==0) return [];
  else{
  let count=0;
    for(let i=0;i<this.length;i++)
      {
        if(this[i]%2!=0)
          {
            count++;
          }
      }
    if(count==0) return [];
    else
      {
    let answer=[count],iter=0;
  for(let i=0;i<this.length;i++)
      {
        if(this[i]%2!=0)
          {
            answer[iter]=this[i];
            iter++
          }
      }
  return answer;}}
};