function insertLetter(str){
    let new_str = str.split("");
    let result =[];
    for(let i=0;i<new_str.length;i++){
        if(i%6==0){
            result.push(new_str.slice(i,i+6).join("")+"7");
        }
    }
    return result.join("").slice(0,-1);
}
console.log(insertLetter("Full Stack Web Development"));