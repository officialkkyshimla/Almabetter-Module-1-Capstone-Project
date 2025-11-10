function shortDistance(arr,first,second){
    let firstIndex = arr.indexOf(first);
    let secondIndex = arr.indexOf(second);
    return secondIndex-firstIndex;
}

console.log(shortDistance([2,4,6,8],2,8));