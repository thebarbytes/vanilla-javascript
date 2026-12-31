// import {
//     getGeolocationPermissionState,
//     getGeolocationPosition,
// } from "./geolocation.js";

const getMyLocationButton = document.getElementById("get-my-location-btn");
const locationDisplay = document.getElementById("my-location");

const geolocationPermissionState = async () => {
    if (!("permissions" in navigator)) {
        return "unsupported";
    }

    try {
        const status = await navigator.permissions.query({
            name: "geolocation",
        });

        return status.state;
    } catch (error) {
        return error.message;
    }
};

const geolocationPosition = async () => {
    const state = await geolocationPermissionState();

    if (state == "denied") {
        throw new Error("Geolocation Permission Denied");
    }

    if (!("geolocation" in navigator)) {
        throw new Error("Geolcoation Not Supported");
    }

    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
            ({ coords: { longitude, latitude } }) => {
                resolve({ long: longitude, lat: latitude });
            },
            (error) => {
                reject(new Error(error.message));
            },
            {
                enableHighAccuracy: true,
                timeout: 30000,
                maximumAge: 20000,
            },
        );
    });
};

getMyLocationButton.addEventListener("click", async () => {
    try {
        locationDisplay.classList.add("loading");
        locationDisplay.innerText = "Loading";
        const { long, lat } = await geolocationPosition();

        locationDisplay.innerText = `Location Found: Longitude: ${long}, Latitude: ${lat}`;
        locationDisplay.style.color = "green";
    } catch (error) {
        locationDisplay.innerText = error.message;
        locationDisplay.style.color = "red";
    } finally {
        locationDisplay.classList.remove("loading");
        await new Promise((res) => setTimeout(res, 3000));
        locationDisplay.style.color = "";
    }
});

//
// getMyLocationButton.addEventListener("click", async () => {
//     try {
//         const state = await getGeolocationPermissionState();
//         if (state == "denied") throw new Error("Geolocation Permission Denied");
//         locationDisplay.classList.add("loading");
//         locationDisplay.innerText = "Loading";
//         const geolocationRes = await getGeolocationPosition();
//         const { latitude, longitude } = geolocationRes.coords;
//         console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
//         locationDisplay.innerText = "Location found.";
//         locationDisplay.style.color = "green";
//     } catch (error) {
//         console.log(error.message);
//         locationDisplay.innerText = error.message;
//         locationDisplay.style.color = "red";
//     } finally {
//         locationDisplay.classList.remove("loading");
//         // locationDisplay.innerText = JSON.stringify({
//         //     secure: window.isSecureContext,
//         //     origin: location.origin,
//         //     perm: await getGeolocationPermissionState(),
//         // });
//     }
// });
