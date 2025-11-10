function countOccurrences(str,letter){
    let new_str = str.split("");
    let count =0;
    for(let i=0;i<new_str.length;i++)
    {
        if(new_str[i]==letter){
            count+=1;
        }

    }
    return count;
}

console.log(countOccurrences("kkyshimla","k"));