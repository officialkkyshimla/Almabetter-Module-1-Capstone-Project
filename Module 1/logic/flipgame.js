function findMove(str){
    let len = str.length;
    let result = [];
    for(let i=0;i<len-1;i++){
        if (str[i] === '+' && str[i+1] === '+') {
            result.push(str.slice(0, i) + '--' + str.slice(i + 2));
        }
    }  
    return result;
}
console.log(findMove("+-++"));