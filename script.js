function addLoan(){

let name=document.getElementById("name").value
let loan=document.getElementById("loan").value
let used=document.getElementById("used").value

let remaining=loan-used

let data={
name:name,
loan:loan,
used:used,
remaining:remaining
}

let loans=JSON.parse(localStorage.getItem("loans")) || []

loans.push(data)

localStorage.setItem("loans",JSON.stringify(loans))

alert("Loan Saved Successfully")

}

function displayLoans(){

let loans=JSON.parse(localStorage.getItem("loans")) || []

let table=""

loans.forEach(function(d){

table+=`<tr>
<td>${d.name}</td>
<td>${d.loan}</td>
<td>${d.used}</td>
<td>${d.remaining}</td>
</tr>`

})

let loanTable=document.getElementById("loanTable")

if(loanTable){
loanTable.innerHTML=table
}

}

displayLoans()