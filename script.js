let loanAmount = document.getElementById("loanAmount");
let interest = document.getElementById("interest"); 
let years = document.getElementById("years");

let monthEmi = document.getElementById("monthEmi"); 
let principalAmount = document.getElementById("principalAmount"); 
let totalInterest = document.getElementById("totalInterest"); 
let totalAmount = document.getElementById("totalAmount"); 

const month = 12; 
function EmiCalculator(){
    let amountValue = Number(loanAmount.value); 
    let interestValue = Number(interest.value);
    let yearsValue = Number(years.value); 
    if(isNaN(amountValue)){
        loanAmount.style.backgroundColor = "white";
        loanAmount.value = ""; 
    }else{
        loanAmount.style.backgroundColor = "white";
    }

    if(isNaN(interestValue)){
        interest.style.backgroundColor = "white"; 
        interest.value = ""; 
    }else{
        interest.style.backgroundColor = "white"; 
    }

    if(isNaN(yearsValue)){
        years.style.backgroundColor = "white"; 
        years.value = ""; 
    }else{
        years.style.backgroundColor = "white"; 
    }
    if (loanAmount.value === "" || amountValue <= 0 || interest.value === "" || interestValue < 0 || years.value === "" || yearsValue <= 0){
        monthEmi.textContent = Number("0"); 
        principalAmount.textContent = Number("0");  
        totalInterest.textContent = Number("0"); 
        totalAmount.textContent = Number("0"); 
    }else{
        principalAmount.textContent = Number(loanAmount.value).toLocaleString("en-In");
        let amount = Number(loanAmount.value); 

        let Tinterest = Number(interest.value / 100) / month; 
        let monthYear = Number(years.value * month); 

        let emi = amount * Tinterest * (1 + Tinterest) ** monthYear / ((1 + Tinterest) ** monthYear - 1); 
        monthEmi.textContent = Number(emi.toFixed(0)).toLocaleString("en-IN");

        let totalInterest1 = Number(emi * monthYear); 
        let totalInterest2 = Number(totalInterest1 - amount); 
        totalInterest.textContent = Number(totalInterest2.toFixed(0)).toLocaleString("en-IN");

        totalAmount.textContent = Number((totalInterest2 + amount).toFixed(0)).toLocaleString("en-IN")

    }
}; 

loanAmount.addEventListener("input", EmiCalculator); 
interest.addEventListener("input", EmiCalculator);
years.addEventListener("input", EmiCalculator);
monthEmi.addEventListener("input", EmiCalculator);

let lightMode = document.getElementById("lightMode"); 
let DarkMode = document.getElementById("DarkMode"); 
let container = document.getElementById("container"); 
let headerDiv = document.getElementById("headerDiv"); 

function light(){
    document.body.style.background = "whitesmoke"; 
    document.body.style.color = "black"; 
    let headerDiv = document.getElementById("headerDiv"); 
    headerDiv.style.backgroundColor = "white"; 
    headerDiv.style.color = "black"; 
    headerDiv.style.boxShadow = "0 0 16px 6px black";
    container.style.boxShadow = "0 0 16px 6px black";
}


function Dark(){
    document.body.style.backgroundColor = "black"
    document.body.style.color = "white"
    headerDiv.style.backgroundColor = "black"; 
    headerDiv.style.color = "white"; 
    headerDiv.style.boxShadow = "0 0 16px 6px white"; 
    container.style.boxShadow = "0 0 16px 6px white";


}

lightMode.addEventListener("click", light);
DarkMode.addEventListener("click", Dark);