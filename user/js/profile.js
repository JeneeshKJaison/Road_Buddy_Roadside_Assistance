/* profile.js */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Load Data from LocalStorage
    let storedProfile = localStorage.getItem('user_profile');
    const userData = storedProfile ? JSON.parse(storedProfile) : {
        fullName: 'Arun S',
        email: 'arun.s@example.com',
        phone: '+91 98765 43210',
        address: 'Kollam, Kerala'
    };

    // If no profile was stored, save the default one to ensure sync with dashboard
    if (!storedProfile) {
        localStorage.setItem('user_profile', JSON.stringify(userData));
    }

    // Update UI with stored data
    const updateUI = (data) => {
        // View Mode Spans
        document.getElementById('displayUserName').innerText = data.fullName;
        document.getElementById('displayUserEmail').innerText = data.email;
        document.getElementById('fullNameVal').innerText = data.fullName;
        document.getElementById('emailVal').innerText = data.email;
        document.getElementById('phoneVal').innerText = data.phone;
        document.getElementById('addressVal').innerText = data.address;

        // Edit Mode Inputs
        document.getElementById('fullNameInput').value = data.fullName;
        document.getElementById('emailInput').value = data.email;
        document.getElementById('phoneInput').value = data.phone;
        document.getElementById('addressInput').value = data.address;
    };

    updateUI(userData);

    // 2. Toggle Edit Mode Logic
    const toggleEditBtn = document.getElementById('toggleEditBtn');
    const saveChangesBtn = document.getElementById('saveChangesBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    const viewModes = document.querySelectorAll('.view-mode');
    const editModes = document.querySelectorAll('.edit-mode');

    const setEditMode = (isEditing) => {
        if (isEditing) {
            // Hide View, Show Edit
            viewModes.forEach(el => el.style.display = 'none');
            editModes.forEach(el => el.style.display = 'block');

            toggleEditBtn.style.display = 'none';
            saveChangesBtn.style.display = 'flex';
            cancelEditBtn.style.display = 'block';
        } else {
            // Show View, Hide Edit
            viewModes.forEach(el => el.style.display = 'block');
            editModes.forEach(el => el.style.display = 'none');

            toggleEditBtn.style.display = 'flex';
            saveChangesBtn.style.display = 'none';
            cancelEditBtn.style.display = 'none';
        }
    };

    toggleEditBtn.addEventListener('click', () => setEditMode(true));
    cancelEditBtn.addEventListener('click', () => {
        // Revert inputs to current data and exit edit mode
        updateUI(userData);
        setEditMode(false);
    });

    // 3. Save Changes Logic
    saveChangesBtn.addEventListener('click', () => {
        const newData = {
            fullName: document.getElementById('fullNameInput').value,
            email: document.getElementById('emailInput').value,
            phone: document.getElementById('phoneInput').value,
            address: document.getElementById('addressInput').value
        };

        // Simulate save to storage
        localStorage.setItem('user_profile', JSON.stringify(newData));
        localStorage.setItem('username', newData.fullName); // Sync for other pages

        // Update local memory
        Object.assign(userData, newData);

        // Update UI and exit edit mode
        updateUI(userData);
        setEditMode(false);

        // Feedback
        alert('Profile updated successfully!');
    });

    // 4. Avatar Upload Simulation
    const avatarOverlay = document.querySelector('.avatar-overlay');
    if (avatarOverlay) {
        avatarOverlay.addEventListener('click', () => {
            alert('Avatar upload functionality will be integrated with the backend.');
        });
    }

    // 5. Add Vehicle Simulation
    const addVehicleBtn = document.querySelector('.btn-add-vehicle');
    if (addVehicleBtn) {
        addVehicleBtn.addEventListener('click', () => {
            const vehicleName = prompt("Enter Vehicle Name (e.g., Kia Seltos):");
            if (vehicleName) {
                alert(`Vehicle "${vehicleName}" added successfully!`);
            }
        });
    }

    // 6. Sidebar active state handling (if needed dinamically)
    const currentPath = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Theme Toggle
    const themeToggleBtn = document.getElementById("themeToggle");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark");
            if (document.body.classList.contains("dark")) {
                this.textContent = "☀️";
            } else {
                this.textContent = "🌙";
            }
        });
    }
});
