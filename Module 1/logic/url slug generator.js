function urlSlugGenerator(str){
    let slugarr = str.toLowerCase().split("");
    let result = [];
    for(let i of slugarr){
        if (i==' '){
            result.push("-");
            continue;
        }
        result.push(i);
    }
    return result.join("")+".com";
}

console.log(urlSlugGenerator("AlmaBetter Web Dev world"));