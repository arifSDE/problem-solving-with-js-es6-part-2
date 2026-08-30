// Discounted value
let applyDiscount=(prices,discountRate=0)=>{
    let pricesAfterDiscount=prices.map((elem,ind,arr)=>{
        const discountedPrice=elem-(elem*discountRate)/100;
        return discountedPrice
    });
    return pricesAfterDiscount
};

let productPrices=[500,1000,450,400,700];
console.log(productPrices);

// filter_marks

let getPassingStudents=(students,threshold)=>{
    let filteredStudent=students.filter((student)=>{
        return student.marks>=threshold;
    });

    return filteredStudent;
};

let students = [
  { name: "Rafi", marks: 75 },
  { name: "Karim", marks: 40 },
  { name: "Utsho", marks: 60 },
  { name: "Akash", marks: 59 },
];
console.log(getPassingStudents(students, 60));