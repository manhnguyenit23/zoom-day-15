
const numbers = [3, 7, 3, 12, 7, 8, 15, 12, 20, 3];

const removeDuplicates = arr => {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (result.indexOf(arr[i]) === -1) {
            result.push(arr[i]);
        }
    }

    return result;
};

const countOccurrences = (arr, x) => {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === x) {
            count++;
        }
    }

    return count;
};

const reverseArray = arr => {
    const result = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        result.push(arr[i]);
    }

    return result;
};

const sortAscending = arr => {
    const result = [...arr];

    for (let i = 0; i < result.length - 1; i++) {
        for (let j = 0; j < result.length - 1 - i; j++) {
            if (result[j] > result[j + 1]) {
                let temp = result[j];

                result[j] = result[j + 1];
                result[j + 1] = temp;
            }
        }
    }

    return result;
};

console.log("Loại trùng:", removeDuplicates(numbers));
console.log("Số 3 xuất hiện:", countOccurrences(numbers, 3), "lần");
console.log("Đảo ngược:", reverseArray(numbers));
console.log("Tăng dần:", sortAscending(numbers));
