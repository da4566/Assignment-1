var monthnum = prompt("Enter month number (1-12)")
if(monthnum ==12 || monthnum==1 ||monthnum==2){
    alert("Winter Season")
}
else if(monthnum >=3 && monthnum <=5){
    alert("spring Season")
}
else if(monthnum >=6 && monthnum<=9){
    alert("Summer Season")
}
else if(monthnum == 10 || monthnum == 11){
    alert("Autumn Season")
}
else{
    alert("Wrong Month Number")
}
