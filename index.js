// problem 1 
const result = 50;
if (result < 0  || result > 100) {
  console.log("Invalid result");
}else if (result >= 0 && result < 33) {
    console.log("You are failed")
}else if (result >= 33 && result < 50) {
    console.log("You got D grade")
}else if (result >= 50 && result < 60) {
    console.log("You got C grade")
}else if (result >= 60 && result < 70) {
    console.log("You got B grade")
}else if (result >= 70 && result < 80) {
    console.log("You got A- grade")
}else if (result >= 80 && result < 90) {
    console.log("You got A grade")
}else if (result >= 90 && result <= 100) {
    console.log("You got A+ grade")
}

// problem 2
const number = 8;
if (number % 2 === 0) 
    console.log("Its an even number")
else
    console.log("Its a odd number")


// problem 3 
const arr  = [745,67,234,790,2,65,8,32,7,34,8964,345,685646,3647,345368,45,75,2589,234,674,3,678];
arr.sort((a,b)=> a-b)
console.log(arr)

// problem 4
const year = 1900;
if((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0))
    console.log("Leap Year")
else console.log("Not Leap Year")

// problem 5
for(let i = 1 ; i <= 50; i++){
         if(i % 3 === 0 && i % 5 === 0)
            console.log(i)
}




// problem 6
const friends = ["rahim", "karim", "abdul", "sadsd", "heroAlom"];
let longestName = friends[0];
for(let i = 1; i < friends.length; i++){
    if(longestName.length < friends[i].length)
        longestName = friends[i];
}
console.log(longestName)


// problem 7

const  duplucateNum = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
const uniqueNumbers =  [...new Set(duplucateNum)]
console.log(uniqueNumbers)

// problem 8 
duplucateNum.sort((a,b)=> b-a)
console.log(duplucateNum[0])


// problem 9
const monthlySavings = (income,livingCost) => {
   if (!Array.isArray(income) || typeof livingCost !== "number") {
        return "invalid input";
    }
        let total = 0;
        for(let i = 0 ; i< income.length ; i++){
            if(income[i] >= 3000){
                const tax  = income[i]* 0.20;
                const  result = income[i] - tax
                  total += result
            }else{
                total += income[i]
            }
        }
        const savings = total - livingCost
        if(savings < 0) return "earn more"

        return savings
      
      
}

console.log(monthlySavings(100,[900,2700,3400])) 
















 