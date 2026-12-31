import consoleTitle from "./../helpers/consoleTitle.js";

const myPromise = async () => {
    return new Promise((resolve, reject) => {
        if (true) reject(new Error("Something went wrong with the promise."));

        resolve("Done.");
    });
};

const trueOrFalse = Math.floor(Math.random() * 2 - 1) + 1;

async function performPromises() {
    // const response = await myPromise();

    console.log(trueOrFalse);

    const aPromise = await new Promise((resolve, reject) => {
        if (trueOrFalse) {
            resolve("Resolved");
        } else {
            reject("Rejected");
        }
    });

    console.log(aPromise);
}

export default function LearningPromises() {
    consoleTitle("Learning JavaScript Promises ✅️", "regular", 14, 1, 2, 5, 0);
    performPromises();
}
