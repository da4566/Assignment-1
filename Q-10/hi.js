var submarks=[]
for(var i=0;i < 3;i++){
    submarks[i]=Number(prompt("Enter "+ (i+1) +"subject marks"))
}
console.log(submarks)

var total=0
for(var i=0;i<submarks.length;i++){
    total=total+submarks[i]
}
console.log("total marks = ", total)

var average =total/submarks.length
console.log("average = ", average)
