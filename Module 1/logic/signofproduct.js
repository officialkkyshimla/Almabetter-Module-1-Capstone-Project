function signOfProduct(arr){
    let product = 1;
    for(let i of arr){
        product*=i;
    }
    if (product<0){
        return -1;
    }
    else if(product===0){
        return 0;
    }
    else{
        return 1;
    }
}