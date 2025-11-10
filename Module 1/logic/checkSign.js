function checkSign(arr){
    let str = "";
    for(let i of arr){
        if(i>=0){
            str+="+";
        }
        else{
            str+="-";
        }
    }
    return str;
}

console.log(checkSign([2,-1,3,4]))