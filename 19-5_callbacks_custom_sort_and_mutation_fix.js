// customSort Decending Number 

const sortDescending=(nums)=>{
    const nums2=[...nums]

    const sortedNums=nums2.sort((a,b)=>{
        return b-a;
    })
    return sortedNums;
}


const previewDiscount=(cart)=>{
    const updatedCart=cart.map((item)=>{
        return{
            ...item,
            price: item.price - (item.price * 0.1)
        }
        return updatedCart;
    })
};
let cart=[
    {name:"Pen",color:"Red",sku:"123",price:100},
    {name:"Bag",color:"White",sku:"123343",price:700}
];

console.log("Before:",cart);
console.log("Preview:",previewDiscount(cart));
console.log("After:",cart);