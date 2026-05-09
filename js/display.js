/**
 * display.js - Shows all registered users from localStorage
 * 
 * What it does:
 * 1. Reads user data from localStorage
 * 2. Displays it in a table on the page
 * 3. Shows count of total users
 * 4. Allows clearing all data
 */

// Wait for HTML to load before running
document.addEventListener('DOMContentLoaded', function () {

    // Get references to HTML elements we need to update
    var tableBody = document.getElementById('usersTableBody');
    var noDataMessage = document.getElementById('noDataMessage');
    var userCountSpan = document.getElementById('userCount');
    var clearAllBtn = document.getElementById('clearAllBtn');

    // ----- Load and display users when page opens -----
    loadAndDisplayUsers();

    /**
     * loadAndDisplayUsers - Main function to read data and show it
     */
    function loadAndDisplayUsers() {

        try {

            // Get users from localStorage
            var usersData = localStorage.getItem('registeredUsers');

            // Check if there's any data
            if (usersData === null || usersData === '[]') {
                // No users found - show message, hide table
                noDataMessage.classList.remove('d-none');
                document.getElementById('usersTable').classList.add('d-none');
                userCountSpan.textContent = 'Total Users: 0';
                return;
            }

            // Parse the JSON string back to an array of user objects
            var users = JSON.parse(usersData);

            // Hide the "no data" message, show the table
            noDataMessage.classList.add('d-none');
            document.getElementById('usersTable').classList.remove('d-none');

            // Update user count
            userCountSpan.textContent = 'Total Users: ' + users.length;

            // Clear the table body before adding rows (prevents duplicate rows on reload)
            tableBody.innerHTML = '';

            // Loop through each user and create a table row
            for (var i = 0; i < users.length; i++) {
                var user = users[i];

                // Create a new table row element
                var row = document.createElement('tr');

                // Fill the row with data (index + 1 for serial number)
                row.innerHTML = 
                    '<td>' + (i + 1) + '</td>' +
                    '<td>' + user.name + '</td>' +
                    '<td>' + user.email + '</td>' +
                    '<td>' + user.phone + '</td>' +
                    '<td>' + user.dob + '</td>' +
                    '<td>' + user.gender + '</td>' +
                    '<td>' + user.registeredOn + '</td>';

                // Add the row to the table body
                tableBody.appendChild(row);
            }

            console.log('Displayed ' + users.length + ' users from localStorage');

        } catch (error) {
            // localStorage might be disabled, or data might be corrupted
            console.error('Error loading data:', error);
            noDataMessage.innerHTML = '<div class="alert alert-danger">Error loading data: ' + error.message + '. Try registering again.</div>';
            noDataMessage.classList.remove('d-none');
            document.getElementById('usersTable').classList.add('d-none');
            userCountSpan.textContent = 'Total Users: 0';
        }
    }

    // ----- Clear All Data Button -----
    // When user clicks the "Clear All Data" button
    clearAllBtn.addEventListener('click', function () {

        // Ask for confirmation before deleting
        var confirmDelete = confirm('Are you sure you want to delete ALL registered users?');

        if (confirmDelete === true) {
            try {
                // Remove the data from localStorage
                localStorage.removeItem('registeredUsers');

                // Show the "no data" message and hide table
                noDataMessage.classList.remove('d-none');
                document.getElementById('usersTable').classList.add('d-none');
                userCountSpan.textContent = 'Total Users: 0';

                console.log('All user data cleared from localStorage');
            } catch (error) {
                console.error('Error clearing data:', error);
                alert('Could not clear data. localStorage might be disabled.');
            }
        } else {
            // User cancelled - do nothing
            console.log('Clear action cancelled by user');
        }
    });

});
