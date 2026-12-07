function createCounter (){
 let count = 0;
  return function (){
    count++;
    return count;
  }
}
const counting = createCounter();
console.log(counting());
console.log(counting());

/// 

function countdown (number){
  if(number <=0){
    console.log("Done!");
    return;
  
  }
  console.log(number);
  countdown(number - 1);
}

countdown(4)