// User lookup by id 
 let findUserById=(users,id)=>{
    let expectedUser=users.find((user)=>{
        return user.id==id;
    });
    if (expectedUser){
        return expectedUser;
    }
    else{
        return "User Not Found";
    }
 };

 let users=[
    {id:1,name:"Rafi"},
    {id:2,name:"Karim"},
    {id:3,name:"Rakib"},
    {id:4,name:"Rahim"},
 ];
//  console.log(findUserById(users,3))


let getCartTotal=(cart)=>{
    let total=cart.reduce((accumulator,elem)=>{
        console.log(accumulator,elem);
        return accumulator+(elem.price*elem.qty)
    },0)
    return total;
}

let cart =[
    {name: "Pen",price:20,qty:3},
    {name: "Speaker",price:500,qty:2},
    {name: "Clock",price:260,qty:3},
    {name: "Perfume",price:300,qty:3}
];

console.log(getCartTotal(cart));