// Wait for the entire window to load before executing the code
window.addEventListener('load', function () {

    // --- 1. GET ELEMENTS ---

    // Division Headings (Tabs)
    const opticalHeading = document.querySelector('#optical-sensing');
    const bioHeading = document.querySelector('#bio-sensing');
    const smartHeading = document.querySelector('#smart-sensing');

    // Division Content Divs (Forms)
    const opticalDiv = document.querySelector('.opticalform');
    const bioDiv = document.querySelector('.bioform');
    const smartDiv = document.querySelector('.smartform');

    // Rank Buttons (The buttons inside the forms)
    // We select all buttons inside the main content forms
    const rankButtons = document.querySelectorAll('#welcome form button');

    // Submit and Clear Buttons (Located in the summary section)
    // We select the links wrapping the buttons to prevent the default anchor jump
    const summaryLinks = document.querySelectorAll('.summary a');
    const submitLink = summaryLinks[0];
    const clearLink = summaryLinks[1];

    // Table Body
    const tableBody = document.querySelector('.summary table tbody');

    // Total Count Text
    const totalCountHeader = document.querySelector('.summary h3:nth-of-type(2)');

    // --- 2. DATA STORAGE & MAPPINGS ---

    // Store chosen groups (Key = Rank, Value = Object with details)
    const chosenGroups = {};

    // Map Input IDs to Group Names (Based on your labels)
    const groupNames = {
        'hyperspectral': 'Hyperspectral Imaging Group',
        'Lidar': 'Lidar Development Team',
        'Nanophotonics': 'Nanophotonics Imaging Group',
        'medical': 'Medical Diagnostics Group',
        'environmental': 'Environmental Diagnostics Group',
        'Wearable': 'Wearable Technology Lab',
        'IoT': 'IoT Sensor Networks',
        'AI-Enabled': 'AI-Enabled Sensing'
    };

    // Map Input IDs to Divisions
    const divisions = {
        'hyperspectral': 'Optical Sensing Division',
        'Lidar': 'Optical Sensing Division',
        'Nanophotonics': 'Optical Sensing Division',
        'medical': 'Bio-Sensing Division',
        'environmental': 'Bio-Sensing Division',
        'Wearable': 'Bio-Sensing Division',
        'IoT': 'Smart Sensing Division',
        'AI-Enabled': 'Smart Sensing Division'
    };

    // --- 3. TAB VISIBILITY LOGIC ---

    // Initialize page - show Optical division, hide others
    opticalDiv.style.display = 'block';
    bioDiv.style.display = 'none';
    smartDiv.style.display = 'none';
    
    // Set initial colors (Active = White, Inactive = Light Blue)
    opticalHeading.style.backgroundColor = 'white';
    bioHeading.style.backgroundColor = '#64bffc';
    smartHeading.style.backgroundColor = '#64bffc';

    // Click Handler: Optical
    opticalHeading.onclick = function () {
        opticalDiv.style.display = 'block';
        bioDiv.style.display = 'none';
        smartDiv.style.display = 'none';
        opticalHeading.style.backgroundColor = 'white';
        bioHeading.style.backgroundColor = '#64bffc';
        smartHeading.style.backgroundColor = '#64bffc';
    };

    // Click Handler: Bio
    bioHeading.onclick = function () {
        opticalDiv.style.display = 'none';
        bioDiv.style.display = 'block';
        smartDiv.style.display = 'none';
        opticalHeading.style.backgroundColor = '#64bffc';
        bioHeading.style.backgroundColor = 'white';
        smartHeading.style.backgroundColor = '#64bffc';
    };

    // Click Handler: Smart
    smartHeading.onclick = function () {
        opticalDiv.style.display = 'none';
        bioDiv.style.display = 'none';
        smartDiv.style.display = 'block';
        opticalHeading.style.backgroundColor = '#64bffc';
        bioHeading.style.backgroundColor = '#64bffc';
        smartHeading.style.backgroundColor = 'white';
    };

    // --- 4. HELPER FUNCTIONS ---

    // Convert rank number to ordinal word
    function getOrdinal(n) {
        if (n === 1) return 'first';
        if (n === 2) return 'second';
        if (n === 3) return 'third';
        if (n === 4) return 'fourth';
        if (n === 5) return 'fifth';
        if (n === 6) return 'sixth';
        if (n === 7) return 'seventh';
        if (n === 8) return 'eighth';
        if (n === 9) return 'ninth';
        if (n === 10) return 'tenth';
        return n + 'th';
    }

    // Show error message
    function showError(message) {
        clearError();
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = 'red';
        errorDiv.style.textAlign = 'center';
        errorDiv.style.marginTop = '10px';
        errorDiv.style.fontWeight = 'bold';
        errorDiv.innerHTML = message;
        // Insert before the buttons
        document.querySelector('.summary').insertBefore(errorDiv, document.querySelector('.summary a'));
    }

    // Show success message
    function showSuccess(message) {
        clearError();
        const successDiv = document.createElement('div');
        successDiv.className = 'error-message'; // Reusing class for easier clearing
        successDiv.style.color = 'green';
        successDiv.style.textAlign = 'center';
        successDiv.style.marginTop = '10px';
        successDiv.style.fontWeight = 'bold';
        successDiv.innerHTML = message;
        document.querySelector('.summary').insertBefore(successDiv, document.querySelector('.summary a'));
    }

    // Clear error/success messages
    function clearError() {
        const error = document.querySelector('.error-message');
        if (error) {
            error.remove();
        }
    }

    // Update the HTML Table
    function updateTable() {
        tableBody.innerHTML = ''; // Clear existing rows

        // Add rows for ranks 1-10
        for (let rank = 1; rank <= 10; rank++) {
            const row = tableBody.insertRow();
            const cell1 = row.insertCell(0); // Division
            const cell2 = row.insertCell(1); // Group
            const cell3 = row.insertCell(2); // Rank

            if (chosenGroups[rank]) {
                cell1.innerHTML = chosenGroups[rank].division;
                cell2.innerHTML = chosenGroups[rank].groupName;
                cell3.innerHTML = rank;
            } else {
                cell1.innerHTML = '';
                cell2.innerHTML = '';
                cell3.innerHTML = rank;
            }
        }

        // Update total count
        const count = Object.keys(chosenGroups).length;
        totalCountHeader.innerHTML = 'Total Number of Groups Applied: ' + count;
    }

    // --- 5. EVENT LISTENERS FOR RANK BUTTONS ---

    for (let i = 0; i < rankButtons.length; i++) {
        rankButtons[i].onclick = function (event) {
            event.preventDefault(); // Stop form submission

            // Get the input field associated with this button
            const input = this.parentNode.querySelector('input[type="number"]');
            const rankValue = input.value.trim();
            const groupId = input.id; // e.g., "hyperspectral"
            
            const groupName = groupNames[groupId];
            const division = divisions[groupId];

            // Validation: Empty or not a number
            if (rankValue === '' || isNaN(rankValue) || rankValue % 1 !== 0) {
                alert('Please enter the rank of chosen group');
                return;
            }

            const rank = parseInt(rankValue);

            // Validation: Range 1-10
            if (rank < 1 || rank > 10) {
                alert('Please enter the rank of chosen between 1 and 10');
                return;
            }

            // Validation: Duplicate Group
            for (let r in chosenGroups) {
                if (chosenGroups[r].groupName === groupName) {
                    alert('You have already chosen this group');
                    return;
                }
            }

            // Validation: Duplicate Rank
            if (chosenGroups[rank]) {
                alert('You have already chosen this rank');
                return;
            }

            // Success: Add to object
            chosenGroups[rank] = {
                division: division,
                groupName: groupName
            };

            // Alert user
            alert('You have chosen ' + groupName + ' as your ' + getOrdinal(rank) + ' chosen group in ' + division + ' successfully');

            // Refresh table
            updateTable();
        };
    }

    // --- 6. SUBMIT & CLEAR HANDLERS ---

    // Submit Link
    submitLink.onclick = function (event) {
        event.preventDefault();
        clearError();

        const count = Object.keys(chosenGroups).length;

        // Check if table is empty
        if (count === 0) {
            showError('You have not chosen any group.');
            return;
        }

        // Find the highest rank chosen
        let highestRank = 0;
        for (let rank in chosenGroups) {
            if (parseInt(rank) > highestRank) {
                highestRank = parseInt(rank);
            }
        }

        // Check for gaps (e.g. 1 and 3 selected, but 2 is missing)
        var gaps = [];
        for (let rank = 1; rank < highestRank; rank++) {
            if (!chosenGroups[rank]) {
                gaps.push(rank);
            }
        }

        // Construct Error Message for Gaps
        if (gaps.length > 0) {
            var errorMsg;
            
            // Build error message for first gap
            switch (gaps[0]) {
                case 1: errorMsg = "You have not chosen your 1st chosen group"; break;
                case 2: errorMsg = "You have not chosen your 2nd chosen group"; break;
                case 3: errorMsg = "You have not chosen your 3rd chosen group"; break;
                default: errorMsg = "You have not chosen your " + gaps[0] + "th chosen group"; break;
            }
            
            // Add remaining gaps
            for (let i = 1; i < gaps.length; i++) {
                switch (gaps[i]) {
                    case 1: errorMsg += ", and 1st chosen group"; break;
                    case 2: errorMsg += ", and 2nd chosen group"; break;
                    case 3: errorMsg += ", and 3rd chosen group"; break;
                    default: errorMsg += ", and " + gaps[i] + "th chosen group"; break;
                }
            }
            
            errorMsg += ", you can not leave any gap between your chosen groups";
            showError(errorMsg);
            return;
        }

        // Final Success
        const now = new Date();
        const timeString = now.toLocaleString();
        showSuccess('You have successfully submitted your application at time ' + timeString);
    };

    // Clear Link
    clearLink.onclick = function (event) {
        event.preventDefault();

        // Clear all chosen groups
        for (let rank in chosenGroups) {
            delete chosenGroups[rank];
        }

        // Clear error messages
        clearError();

        // Reset all input fields
        const allInputs = document.querySelectorAll('input[type="number"]');
        allInputs.forEach(input => input.value = '');

        // Update table (will wipe it clean)
        updateTable();
    };

    // --- 7. INITIALIZATION ---
    // Run once on load to clear the hardcoded HTML table rows
    updateTable();
});

    