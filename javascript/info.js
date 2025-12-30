// Array containing the promotional messages (Task: Random Text Cycling)
var msgarray = [
    "Optical Sensing Division has 8 openings for PhD researchers! Develop next-gen imaging systems.",
    "Bio-Sensing Group offers 5 internship positions in medical sensor development for researchers!",
    "Smart Sensing Division is hiring 6 IoT Network Specialists for collaborative research."
];

// Array containing the two video sources (Task: Video Cycling)
const videoSources = [
    "https://personal.cs.cityu.edu.hk/~cs2204/2025/video/video1.mp4",
    "https://personal.cs.cityu.edu.hk/~cs2204/2025/video/video2.mp4"
];
// Start index at 1, matching the default video in HTML (video2.mp4)
let currentVideoIndex = 1; 



const promotiontextElement = document.getElementById("promotionTextContainer");
const promoVideoElement = document.getElementById("promoVideo");


function changeinfo() {
    // Generate a random index based on array length
    var randIndex = Math.floor(Math.random() * msgarray.length);
    
        promotiontextElement.textContent = msgarray[randIndex];
}

// Start text cycling
changeinfo(); // Initial call to display the first message immediately
setInterval(changeinfo, 3000); // Repeat every 3 seconds


// --- 2. Video Cycling Logic (On 'ended' event) ---


promoVideoElement.addEventListener('ended', function() {
    // Calculate the next index, looping back to 0 using the modulus operator (%)
    currentVideoIndex = (currentVideoIndex + 1) % videoSources.length;
    
    // Update the video source
    promoVideoElement.src = videoSources[currentVideoIndex];
    
    // Load the new source and start playing
    promoVideoElement.load();
    promoVideoElement.play().catch(error => {
        console.warn("Could not autoplay video after source change. Error:", error);
    });
});

