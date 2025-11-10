function LongestWordLength(str) {
    // Write your code here
    const words = str.split(" ");
    let maxLength = 0;      
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > maxLength) {
            maxLength = words[i].length;
        }   
    }
    return maxLength;
}