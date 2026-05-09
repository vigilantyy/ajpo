/**
 * script.js - Handles user registration
 * 
 * What it does:
 * 1. Takes form data when user submits
 * 2. Saves data to localStorage (so it persists)
 * 3. Sends data via AJAX POST to a dummy API (for demonstration)
 * 4. Redirects to display page to show all users
 */

// Wait for the HTML to fully load before running our code
document.addEventListener('DOMContentLoaded', function () {

    // Get the form element from our HTML page
    var form = document.getElementById('registrationForm');

    // Get the message div where we show status updates
    var messageDiv = document.getElementById('formMessage');

    // ----- FORM SUBMIT EVENT -----
    // When user clicks the "Register" button, this runs
    form.addEventListener('submit', function (event) {

        // Stop the form from refreshing the page (default browser behavior)
        event.preventDefault();

        // ----- STEP 1: Collect all form data -----
        var fullName = document.getElementById('fullName').value.trim();
        var email = document.getElementById('email').value.trim();
        var phone = document.getElementById('phone').value.trim();
        var password = document.getElementById('password').value.trim();
        var dob = document.getElementById('dob').value;

        // Get selected gender from radio buttons
        var gender = document.querySelector('input[name="gender"]:checked').value;

        // Simple validation - check if any field is empty
        if (fullName === '' || email === '' || phone === '' || password === '' || dob === '') {
            messageDiv.innerHTML = '<div class="alert alert-danger">Please fill in all fields!</div>';
            return; // Stop here if validation fails
        }

        // ----- STEP 2: Create a user object -----
        var userData = {
            name: fullName,
            email: email,
            phone: phone,
            password: password,
            dob: dob,
            gender: gender,
            registeredOn: new Date().toLocaleString() // Add timestamp
        };

        // Show loading message
        messageDiv.innerHTML = '<div class="alert alert-info">Saving data... Please wait.</div>';

        // ----- STEP 3: Save to localStorage -----
        var saveSuccess = saveToLocalStorage(userData);

        // ----- STEP 4: Send data via AJAX POST (fire and forget) -----
        // Using XMLHttpRequest (traditional AJAX method taught in CSE)
        sendViaAjax(userData);

        // ----- STEP 5: Redirect to display page -----
        // Navigate immediately after saving to localStorage.
        // We DON'T wait for AJAX because localStorage is our primary storage.
        if (saveSuccess === true) {
            setTimeout(function () {
                window.location.href = 'display.html';
            }, 500); // Short delay so user sees the success message
        } else {
            messageDiv.innerHTML = '<div class="alert alert-danger">Could not save data. localStorage might be disabled in your browser.</div>';
        }

    });

    /**
     * saveToLocalStorage - Saves user data to browser's localStorage
     * 
     * localStorage keeps data even after browser is closed.
     * We store an array of users as a JSON string.
     * Uses try-catch for safety (some browsers block localStorage on file://).
     */
    function saveToLocalStorage(userData) {

        try {

            // Get existing users from localStorage, or start with empty array
            var existingUsers = localStorage.getItem('registeredUsers');

            var usersArray;

            if (existingUsers === null) {
                // No users yet, create a new array
                usersArray = [];
            } else {
                // We have existing users, parse the JSON string back to array
                usersArray = JSON.parse(existingUsers);
            }

            // Add the new user to our array
            usersArray.push(userData);

            // Convert array back to JSON string and save to localStorage
            localStorage.setItem('registeredUsers', JSON.stringify(usersArray));

            console.log('User saved to localStorage successfully!');
            return true; // Indicate success

        } catch (error) {
            // localStorage might be disabled or full
            console.error('localStorage error:', error);
            return false; // Indicate failure
        }
    }

    /**
     * sendViaAjax - Sends user data to a server using AJAX POST
     * 
     * We use JSONPlaceholder (a free fake API) for demonstration.
     * In a real project, this would be your own backend server URL.
     * This runs in the background - doesn't block the redirect.
     */
    function sendViaAjax(userData) {

        try {

            // Create a new XMLHttpRequest object (the AJAX way)
            var xhr = new XMLHttpRequest();

            // Configure it: POST request to JSONPlaceholder API
            // JSONPlaceholder is a free fake API for testing
            xhr.open('POST', 'https://jsonplaceholder.typicode.com/posts', true);

            // Set the request header to tell the server we're sending JSON
            xhr.setRequestHeader('Content-Type', 'application/json');

            // ----- Handle the response when it comes back -----
            xhr.onload = function () {

                // Check if request was successful (status 200-299 means success)
                if (xhr.status >= 200 && xhr.status < 300) {

                    // Parse the JSON response from server
                    var response = JSON.parse(xhr.responseText);
                    console.log('AJAX POST successful! Server response:', response);

                } else {
                    // Something went wrong with the request
                    console.error('AJAX POST failed with status:', xhr.status);
                }
            };

            // ----- Handle network errors -----
            xhr.onerror = function () {
                console.error('Network error occurred during AJAX POST');
            };

            // ----- Send the request with our data as JSON -----
            var payload = JSON.stringify({
                title: userData.name,
                body: JSON.stringify(userData),
                userId: 1
            });

            xhr.send(payload);

            console.log('AJAX POST request sent to server');

        } catch (error) {
            // AJAX failed silently - not critical since we use localStorage
            console.error('AJAX error:', error);
        }
    }

});
