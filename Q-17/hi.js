var num=Number(prompt("Enter A Number"))
if(num >0){
    if(num%2==0){
        console.log("Number is Positive and Even both")
    }
    else{
        console.log("Number is positive and Odd")
    }
}   
else if(num < 0){
    console.log("Number is Negative")
}
else{
    console.log("Number is zero")
}
