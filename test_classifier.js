const { classifyByKeywords } = require('./ai/classifier');

const testCases = [
    { input: "Co", expected: ["Food Delivery", "Technical Support"] }, // Co -> Cooking, Coding, Computer
    { input: "Nurs", expected: ["Medical"] }, // Nurs -> Nursing
    { input: "Swim", expected: ["Ghat Protection"] },
    { input: "Comp", expected: ["Technical Support"] },
    { input: "Cooking", expected: ["Food Delivery"] },
    { input: "Nothing", expected: ["Unassigned"] }
];

console.log("Running Classifier Tests...\n");

testCases.forEach(({ input, expected }) => {
    const result = classifyByKeywords(input);
    console.log(`Input: "${input}"`);
    console.log(`Result: "${result}"`);
    console.log("------------------------------------------------");
});
