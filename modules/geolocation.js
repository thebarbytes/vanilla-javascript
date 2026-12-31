import consoleTitle from "./../helpers/consoleTitle.js";

export const getGeolocationPermissionState = async () => {
    // if there is no permission key where we can assign
    // geolocation permission query, then the software does not
    // support it (not a browser).
    if (!("permissions" in navigator)) {
        return "unsupported";
    }

    try {
        const status = await navigator.permissions.query({
            name: "geolocation",
        });
        return status.state; // "granted" | "denied" | "prompt"
    } catch (error) {
        return "unknown";
    }
};

export const getGeolocationPosition = async (options = {}) => {
    // why do this?

    /*
     
    navigator.geolocation.getCurrentPosition((position) => {
        console.log(`Position: ${position.coords}`);
    }, (error) => {
        console.error(`Error: ${error.message}`);
    });

    */

    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 10000,
            ...options,
        });
    });
};

export async function LearningGeolocationAPI() {
    consoleTitle(
        "Learning JavaScript Browser Geolocation API ✅️",
        "regular",
        14,
        1,
        2,
        5,
        0,
    );

    // navigator
    // -> read-only description of the software running the script.
    // -> we can access "permissions" here.

    console.log(navigator);
    console.log(navigator.permissions);

    // check state of geolocation permission
    // "granted" -> good.
    // "prompt" -> still good, not rejected nor granted.
    // "denied" -> bad.
    // const state = await getGeolocationPermissionState();
    // console.log(`Geolocation Permission State: ${state}`);
    // try {
    //     console.log("Location loading...");
    //     const geolocationRes = await getGeolocationPosition();
    // } catch (error) {
    //     console.log(error.message);
    // }
}

// ================= ACTUAL TESTING =================
