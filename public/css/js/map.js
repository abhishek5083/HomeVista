
    // let mapToken=mapToken;

    // const map = new mapboxgl.Map({
    //     accessToken: mapToken,
    //     container: 'map', // container ID
    //     center: [77.2089,28.6139], // starting position [lng, lat]. Note that lat must be set between -90 and 90
    //     zoom: 9 // starting zoom
    // });


// 

mapboxgl.accessToken = mapToken;
console.log("Listing object:", listing);
console.log("Geometry:", listing.geometry);
console.log("Coordinates:", listing.geometry?.coordinates);

const map = new mapboxgl.Map({
    container: 'map',
    style:"mapbox://styles/mapbox/streets-v12",
    center: listing.geometry.coordinates,
    zoom: 9
});

const marker = new mapboxgl.Marker({
    color: "red"
})
    .setLngLat(listing.geometry.coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<h4>${listing.title}</h4>
             <p>Exact Location provided after booking</p>`
        )
    )
    .addTo(map);

    