let getExpensiveItemsTotal=(cart,minPrice)=>{
    let total =cart.filter((product)=>product.price>=minPrice).map((product)=>product.price*product.qty).reduce((accumulator,currentValue)=>accumulator+currentValue,0)

    return total;
};

let cart=[
    {name:"Pen",price:20,qty:3},
    {name:"Headphone",price:500,qty:2},
    {name:"Laptop",price:30000,qty:1},
    {name:"processor",price:1000,qty:2}
];

console.log(getExpensiveItemsTotal(cart,1000));