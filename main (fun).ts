// function 
// void not return any 
function addnum(a:number ,b:number){
  console.log(a+b)
}

// addnum(1+"2") js 
addnum(1 ,3)

function addstring(a:string ,b:string){
  console.log(a+b)
}

// addnum(1+"2") js 
addstring("Aayush","tamrakar")


// generic
function addjanpi <T ,U>(a :T, b:U){
  console.log('JJJ')

}
addjanpi<number ,string>(1 ,"dhhd")


interface Idata <T ,U>{
  frist :T,
  second :U
}

let data :Idata <number ,string>={
  frist:0,
  second:"djhfg"
}

let data2 :Idata <string ,string>={
  frist:"ghgdgvgg",
  second:"djhfg"
}

// class 
// class Dev {
//   name :string,
//   age :number,

//   constructor(name:string,age:number){
    
//   }
// }





