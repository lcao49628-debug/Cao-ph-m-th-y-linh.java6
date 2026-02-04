let number =["100","200","300","400"];

console.log("Duyệt vòng lặp ");
for(let value of number){
    console.log(value);
    
}
console.log("Duyệt qua mảng và in ra vị trí index");
for(let index of number){
    console.log(index);
    
}
let sum=0;
console.log("Duyệt qua mảng tính tổng các phần tử");
for(let i=0; i< number.length; i++){
    if(number.length% 2==0){
        sum+=number[i];
    }
}
console.log(`Tổng các phần tử là:${sum}`);


