function fizzBuzz(number){
    let result = [];
    for(let i=1;i<=number;i++){
        switch (true) {
            case i%3===0 && i%4===0:
                result.push("fizzbuzz");
                break;
            case i%3===0:
                result.push("fizz");
                break;
            case i%4===0:
                result.push("buzz");
                break;
            default:
                result.push(i);
            
        }
    }
    return result;
}
console.log(fizzBuzz(12));