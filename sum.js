// 6. Find the sum of all odd numbers between 1 and 100.
let sum=0;
for(let i=1;i<=100;i++)
{
    if(i%2!==0)
    {
        sum+=i;
    }
}
console.log(`sum of odd numbers betweeen 1 and 100 is ${sum}`);