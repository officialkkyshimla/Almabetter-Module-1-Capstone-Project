function Intersection(arr1, arr2) {
    const set2 = new Set(arr2);
    const result = new Set();
    for (const v of arr1) {
        if (set2.has(v)) result.add(v);
    }
    return Array.from(result);
}
console.log(Intersection([1,2,2,3,4,5],[1,2,3]));
