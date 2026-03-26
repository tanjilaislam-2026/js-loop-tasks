/* 
Write a loop to print even numbers from 1 to 40. Use continue to skip odd numbers.
*/

for(i=1; i<=40; i++){
    if(i%2!==0){
        continue
    } console.log(i);
}

let i =1;
while(i<=40){
    if(i%2==1){
         i++
        continue
    } console.log(i);
   i++
}