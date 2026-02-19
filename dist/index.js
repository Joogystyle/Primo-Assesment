"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testCases_1 = require("./testCases");
function merge_collection(c1, c2) {
    let p1 = 0;
    let p2 = 0;
    let tmp = [];
    while (true) {
        if (p1 == c1.length) {
            // the rest of c2
            const c2_rest = c2.slice(p2, c2.length);
            tmp.push(...c2_rest);
            break;
        }
        else if (p2 == c2.length) {
            // the rest of c1
            const c1_rest = c1.slice(p1, c1.length);
            tmp.push(...c1_rest);
            break;
        }
        else if (c1[p1] <= c2[p2]) {
            tmp.push(c1[p1]);
            p1++;
        }
        else if (c2[p2] < c1[p1]) {
            tmp.push(c2[p2]);
            p2++;
        }
    }
    return tmp;
}
function merge_three_collection(c1, c2, c3) {
    // Reverse collection_3
    let new_c3 = [];
    for (let i = c3.length - 1; i > -1; i--) {
        new_c3.push(c3[i]);
    }
    const m1 = merge_collection(c1, c2);
    console.log(`m1: ${m1}`);
    const m2 = merge_collection(m1, new_c3);
    return m2;
}
function main() {
    testCases_1.testCases.forEach((testcase) => {
        const output = merge_three_collection(testcase.collection_1, testcase.collection_2, testcase.collection_3);
        console.log(`name: ${testcase.name}`);
        console.log(`Collection_1: ${testcase.collection_1}`);
        console.log(`Collection_2: ${testcase.collection_2}`);
        console.log(`Collection_3: ${testcase.collection_3}`);
        console.log(`Output: ${output}`);
        console.log(`Expected output: ${testcase.expected}`);
        console.log('----------------------');
    });
}
main();
