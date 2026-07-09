// cancat()---> method
//lenght -----> properties

//Array method & Properties

// let a =["a", "b" , "c" , "x" , "y", "z"];

// console.log(a.length);
// console.log(a.pop());
// console.log(a);

// console.log(a.shift());
// console.log(a)
// a.unshift("a");
// console.log(a)

// console.log(a.reverse());

// console.log(a.slice(1, 4))
// console.log(a.slice(-4, -2));
// console.log(a.slice(-2, -4));


// const arr1 = [1,4,9,16];
// const map1 = arr1.map((x)=> x + 2);
// console.log(map1)

// const arr1 = [1,4,9,16];
// const map1 = arr1.map((x)=> x * 2);
// console.log(map1)


// const arr1 = [1,4,9,16];
// const map1 = arr1.map((x) => {
//     if(x % 2 ==  0){
//         return "even"
//     }else{
//         return "odd"
//     }
// });
// console.log(map1)



// const words = [1,2,3,4,5,6];
// const result = words.filter((word)=>{
//      if(word%2 == 0){
//         return words
//      }
// })
// console.log(result);



// const words = [1,2,3,4,5,6];
// const result = words.filter((word)=>{
//      if(word > 2){
//         return word
//      }
// })
// console.log(result);

// const words = [1,2,3,4,5,6];
// console.log(words.includes(2));

// const a = [1,2,3,4,5,6];
// console.log(a.indexOf(6));

// const words = ["Fire","Air","Water"];
// console.log(words.join());
// console.log(words.join(''));
// console.log(words.join('-'));
// console.log(words.join('@'));


// const a = [1,2,3,4,5,6];
// a.forEach((element)=> console.log(element));




// <=========================== REDUCE METHOD (REDUX WORKING)=================>

// const array1 = [1,2,3,4];
// const initialValue = 0 ; 
// const sumWithInitial = array1.reduce( ( accumulator , currentValue )=> accumulator + currentValue , initialValue

// );
// console.log(sumWithInitial);
// Output : 10



const initialValue = 500 ; 
const sumWithInitial = [5 , 10 , 15].reduce((accumulator , currentValue) => accumulator - currentValue , initialValue

    //accum = 500 -----  495 ------ 485 
    //curr  = 5   ------  10 ------ 15

);
    //previous accumulator = 495------485------ 470

console.log(sumWithInitial);