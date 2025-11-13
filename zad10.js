function bingo(ticket, win){
  let count=0;
  for(let i=0;i<ticket.length;i++)
    {
      for(let j=0;j<1;j++)
        {
          for(let s=0;s<ticket[i][j].length;s++)
            {
              let symbol=ticket[i][j][s].charCodeAt(0);
              console.log(symbol);
              if(symbol==ticket[i][j+1])
                {
                  console.log("SUCCESS!!")
                  count++;
                  break;
                }
            }
          
        }
    }
  console.log(count);
  if(count>=win) return "Winner!";
  else return "Loser!";
}