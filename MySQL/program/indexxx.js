let arr = [1,3,6,8,9,4,2,6,7,9,4,2,1,3,5,100]
// let max = Math.max(...arr);
// let min = Math.min(...arr);
// console.log('The length of max value',min);
// console.log('The length of max value',max);


let min_Value = arr[0]
let max_Value = arr[0]

for(let i =0;i<arr.length;i++){
    if(arr[i]<min_Value){
        min_Value = arr[i]
    }
    if(arr[i]>min_Value){
        max_Value=arr[i]
    }
}

console.log('min value is:',min_Value);
console.log('max value is:',max_Value);





// let num = 20;
// let a = 0; 
// let b = 1;

// for(let i = 2;i<num;i++){
//     c=a+b;
//     console.log(c);
//     a=b;
//     b=c
    
// }
let o = 0;
for(let i =0;i<arr.length;i++){
   o +=arr[i]
}
console.log(o);




