let  expense=document.getElementById('expense');
let amount=document.getElementById('amount');
let addExpense=document.getElementById('addExpense');
let expenseList=document.getElementById('expenseList');
let total=document.getElementById('total');


// let arr=[];
   

// data=localStorage.getItem('data');
// if(data){
//     arr=JSON.parse(data);
// }




function createExpenseList(expenseName, expenseAmount){

    let li=document.createElement('li');
    // li.textContent=`${expense.value}: $${amount.value}`;

    li.textContent=`${expenseName}: $${parseFloat(expenseAmount).toFixed(2)}`;

     li.dataset.amount = parseFloat(expenseAmount);
    expenseList.appendChild(li);

    
   
    li.style.color='red';
    li.style.fontSize='20px';

    let currentTotal=parseFloat(total.textContent);
    let newTotal=currentTotal+parseFloat(expenseAmount);
    total.textContent=newTotal.toFixed(2);
    li.style.textAlign='center';

li.style.whiteSpace = "nowrap";
li.style.width = "fit-content";
expenseList.style.overflowX = "auto";
    
let deleteBtn=document.createElement('button');
deleteBtn.textContent='Delete';
deleteBtn.style.marginLeft='10px';
deleteBtn.style.backgroundColor='red';
deleteBtn.style.color='white';
deleteBtn.style.border='none';
deleteBtn.style.padding='5px 10px';
deleteBtn.style.cursor='pointer';

li.appendChild(deleteBtn);



deleteBtn.addEventListener('click',()=>{





    expenseList.removeChild(li);

     
        let currentTotal = parseFloat(total.textContent);
        let newTotal = currentTotal - parseFloat(li.dataset.amount);

        total.textContent = newTotal.toFixed(2);






        arr = arr.filter((item) => {
   return !(
      item.expense === expenseName &&
      item.amount === parseFloat(expenseAmount)
   );
});


        let savedTotal = arr.reduce((sum, item) => {
   return sum + item.amount;
}, 0);

total.textContent = savedTotal.toFixed(2);



localStorage.setItem('data', JSON.stringify(arr));

})

}




let arr = JSON.parse(localStorage.getItem('data')) || [];


arr.forEach((item) => {
createExpenseList(item.expense, item.amount);

});


addExpense.addEventListener('click',()=>{

if(expense.value.trim()!=='' && amount.value.trim()!=='' && !isNaN(amount.value) && parseFloat(amount.value)>0){

createExpenseList( expense.value, amount.value);


       let obj={
        expense:expense.value,
        amount:parseFloat(amount.value)
    }

    arr.push(obj);
//save data to local storage
     localStorage.setItem('data',JSON.stringify(arr));

       

    expense.value='';
    amount.value='';




}

})