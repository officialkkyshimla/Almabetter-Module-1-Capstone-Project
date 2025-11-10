function titleCase(str){
    let new_str = str.split(" ");
    return new_str.map((word)=>word[0].toUpperCase()+""+word.slice(1,)).join(" ");
}

console.log(titleCase("krishan kumar"));