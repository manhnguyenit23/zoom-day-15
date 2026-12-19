
const scores = [7, 8.5, 4, 9, 6, 3.5, 10, 5, 8, 2];

const getAverage = arr => {
    if (arr.length === 0) return 0;

    let total = 0;

    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }

    return Number((total / arr.length).toFixed(2));
};

const getMax = arr => {
    if (arr.length === 0) return null;

    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
};

const getMin = arr => {
    if (arr.length === 0) return null;

    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
};

const countPassed = arr => {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= 5) {
            count++;
        }
    }

    return count;
};

const getFailedScores = arr => {
    const failedScores = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 5) {
            failedScores.push(arr[i]);
        }
    }

    return failedScores;
};

console.log("Trung bình:", getAverage(scores));
console.log("Cao nhất:", getMax(scores));
console.log("Thấp nhất:", getMin(scores));
console.log("Số học sinh đạt:", countPassed(scores));
console.log("Điểm chưa đạt:", getFailedScores(scores));
