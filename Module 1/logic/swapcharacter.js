function swapCase(str){
    let result = [];
    let new_str = str.split("");
    for(let i=0;i<new_str.length-1;i++){
        if(i%2==0){
            result.push(new_str[i+1]);
            result.push(new_str[i]);
        }
    }
    return result.join("");
}
console.log(swapCase("abcdef"));