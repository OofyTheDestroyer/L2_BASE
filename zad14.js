function isCircleSorted( arr ){
  let countDrops = 0;
    let n = arr.length;

    for (let i = 0; i < n; i++) {
        let nextIndex = (i + 1) % n; 
        if (arr[i] > arr[nextIndex]) {
            countDrops++;
            if (countDrops > 1) {
                return false; 
            }
        }
    }
    return true;
 
}