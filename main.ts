console.log("Hello, World!")// string 
let myname : string = "Aaysuh Tamraker"
console.log(myname.length);

// blooen 
const myname1 :boolean = true
// console.log(myname1.length)

//any all tye data add


//array
let num = [1,1,2,234,65,7]
// num.push("1") output error

// set data 
// let paymentMethod : "Esewa" | "Khalti"="Khalti"


// enum 
enum PaymentMethod {
  Esewa,
  Khalti,
  Ime_pay
}
let paymentMethod:PaymentMethod =PaymentMethod.Esewa
console.log(paymentMethod)

//object 

// use interface
interface IUser {
name :String,
age :Number,
role:"developer"|"manager"
}

// IUser rule follow
// let info:IUser ={
//   name :"Aaysuh",
//   age :12,
//   r
// }

let em:IUser ={
  name :"Aaysuh",
  age :12,
  role :"developer"
}
// console.log(em)

//entends 
// interface em extends IUser {
// role:"developer"|"manager"
// }


type Tip = {
  role :"developer"
}
// let i : ip = {
//   name :"hgvgdyg",
//   age :18
// }

type TPC = {
  name :"Aayush"
  age :22, 
  role :'developer'
}
// only type // add union muntiple type add
type Tac = TPC & Tip

let p:Tac = {
  name :"Aayush",
  
  
  age :22,
  role :"developer"
}
console.log(p)
















