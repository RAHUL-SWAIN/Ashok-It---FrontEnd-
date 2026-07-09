//Syntax

/* function <functionName> () {
        Statements of the function 
} */


// function  first(){
//     // console.log("first function");  //100 line of functionality 

//     return "xyz";
// }
// console.log(first());

// let a = first();
// console.log(a) ;




const amount = 1000;
const upipin = 1234;

function SendMoney(){
if(amount > enteramount && upipin == enterupipin){
    alert(`Payment Successful and upi pin Correct `)
}else if(amount < enteramount && upipin==enterupipin ){
    alert(`Insufficent Balance`)
}else if(amount > enteramount && upipin !==enterupipin){
    alert(`Incorrect Pin`)
}else{
    alert (`something Error`)
}
};

let enteramount = parseInt(prompt("Enter Amount ")) ;
let enterupipin = parseInt(prompt("Enter UPI Pin"));

SendMoney(enteramount , enterupipin)













// let book = ["eng", 'physics' , 'bio', 'hindi'];

// console.log(book);
// console.log(book[1])

// let asst = [1,3,'math',100.22];

// let position = asst.indexOf(100.22);
// console.log(position)
// console.log(Array.isArray(asst))


// let asst2 = ['science, "bio']
// let newarray = asst.concat(asst2);
// console.log(newarray);


// let book = ['english' , "bio", 'Hindi' ];
// let bookwithpage = [['english', '300'],['bio','400'],['hindi','250']];
// book.forEach(my);
// function my(value){
//     console.log(value)
// }



//                          DAY - 7  =====>



// let props = {
//     key1:"value1",
//     key2:"value2",
//     key3:"value3",
// }

// console.log(props.key2);
// console.log(props["key2"])



// let complexObject = {
//         a: "abc" ,
//         b: true,
//         c: [1,2,{k1:'a',k2:'b'}],
//         d: {
//             k1:'v1',
//             k2:'v2',
//         },
//         e : () =>{
//             return 'xyz';
//         },

//         f: function (){
//             return 'abc';
//         }
// };

// console.log(complexObject.c[0]);
// console.log(complexObject.d);
// console.log(complexObject.d.k2);
// console.log(complexObject.f());
// console.log(complexObject.c[2].k2);


// const xyz = {
//     key1 : 'value1',
//     key2 : 'value2',
//     c : 'value10',

// }
//Destructuring method ==>

// const {key1 , key2 , c } = xyz;

// console.log(key1);
// console.log(key2);
// console.log(c);;;




