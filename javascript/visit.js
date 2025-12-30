function reserve(date, time, no) {
    if (arguments.length != 3) {
        alert("incorrect arguments detected");
        return;
    }
    // A random int as the valid quota
    let valid_quota = Math.floor(Math.random() * 2.0 * no);
    if (no > valid_quota) return false; // The quota is full
    else return true; // The quota is not full
}

/**
 * Clears the error message from the UI.
 * Called via inline HTML: <button ... onclick="clearMessage()">
 */
function clearMessage() {
    const messageBox = document.getElementById("message");
    if (messageBox) {
        messageBox.innerHTML = "";
        messageBox.style.color = "black";
    }
}

/**
 * Main function to validate inputs and process the reservation.
 * Called via inline HTML: <form ... onsubmit="return processReservation()">
 */
function processReservation() {
    // --- 1. Element Selection (Scoped inside function to ensure DOM is ready) ---
    const dateInput = document.getElementById("Date");
    const timeInput = document.getElementById("Time");
    const visitorsInput = document.getElementById("Visitors");
    
    // Check/Create message box dynamically if missing
    let messageBox = document.getElementById("message");
    if (!messageBox) {
        // Fallback: If the HTML <p id="message"> is deleted, create it on the fly
        const form = document.getElementById("reserveForm") || document.querySelector("form");
        if(form) {
            messageBox = document.createElement("p");
            messageBox.id = "message";
            messageBox.style.textAlign = "center";
            messageBox.style.fontWeight = "bold";
            messageBox.style.margin = "10px 0";
            const submitBtn = form.querySelector("button[type='submit']");
            if (submitBtn) submitBtn.parentNode.insertBefore(messageBox, submitBtn);
            else form.appendChild(messageBox);
        }
    }

    // --- 2. Clear previous messages ---
    if (messageBox) {
        messageBox.innerHTML = "";
        messageBox.style.color = "black";
    }

    // --- 3. Get values and trim ---
    const dateValue = dateInput ? dateInput.value.trim() : "";
    const timeValue = timeInput ? timeInput.value.trim() : "";
    const visitorsValue = visitorsInput ? visitorsInput.value.trim() : "";

    // --- 4. Validation 1: Blank fields ---
    if (dateValue === "" || timeValue === "" || visitorsValue === "") {
        if (messageBox) {
            messageBox.innerHTML = "Data not completed; please re-enter";
            messageBox.style.color = "red";
        }
        return false; // Prevent form submission
    }

    // --- 5. Validation 2: Visitor number (Integer >= 1) ---
    const visitorsNum = Number(visitorsValue);
    if (!Number.isInteger(visitorsNum) || visitorsNum < 1) {
        if (messageBox) {
            messageBox.innerHTML = "Please enter a valid number of people!";
            messageBox.style.color = "red";
        }
        return false; // Prevent form submission
    }

    // --- 6. Call logic ---
    const isSuccessful = reserve(dateValue, timeValue, visitorsNum);

    if (isSuccessful) {
        alert("Your reservation is successful!");
    } else {
        alert("Sorry, the reservation is full!");
    }

    // Always return false to mimic event.preventDefault() 
    // and stop the page from actually submitting/refreshing.
    return false; 
}