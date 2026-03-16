document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("mainNavbar");
    const serviceCards = document.querySelectorAll(".service-card");
    const continueBtn = document.getElementById("continueBtn");

    // Scroll effect for navbar
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Handle service card selection
    serviceCards.forEach(card => {
        card.addEventListener("click", () => {
            // Remove selection from all cards
            serviceCards.forEach(c => c.classList.remove("selected"));

            // Add selection to current card
            card.classList.add("selected");

            // Enable continue button
            continueBtn.disabled = false;
            continueBtn.classList.add("enabled");

            // Log selection
            console.log("Selected service:", card.getAttribute("data-service"));
        });
    });

    // Step 2 Elements
    const bookingStep1 = document.getElementById("bookingStep1");
    const bookingStep2 = document.getElementById("bookingStep2");
    const backToStep1 = document.getElementById("backToStep1");
    const vehicleChips = document.querySelectorAll(".vehicle-chip");
    const stepperSteps = document.querySelectorAll(".step");

    // Transition Step 1 -> Step 2
    continueBtn.addEventListener("click", () => {
        if (!continueBtn.disabled) {
            bookingStep1.style.display = "none";
            bookingStep2.style.display = "block";

            // Update Stepper
            stepperSteps[0].classList.remove("active");
            stepperSteps[1].classList.add("active");

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    // Transition Step 2 -> Step 1
    if (backToStep1) {
        backToStep1.addEventListener("click", () => {
            bookingStep2.style.display = "none";
            bookingStep1.style.display = "block";

            // Update Stepper
            stepperSteps[1].classList.remove("active");
            stepperSteps[0].classList.add("active");

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Vehicle Selection
    vehicleChips.forEach(chip => {
        chip.addEventListener("click", () => {
            vehicleChips.forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            console.log("Selected vehicle:", chip.getAttribute("data-type"));
        });
    });

    // Detect Location (Simulated)
    const detectBtn = document.getElementById("detectBtn");
    const locationInput = document.getElementById("locationInput");
    if (detectBtn) {
        detectBtn.addEventListener("click", () => {
            detectBtn.innerText = "Detecting...";
            setTimeout(() => {
                locationInput.value = "Kollam, Kerala, India";
                detectBtn.innerText = "Detected";
                setTimeout(() => detectBtn.innerText = "Detect", 2000);
            }, 1000);
        });
    }

    // Step 3 Elements
    const bookingStep3 = document.getElementById("bookingStep3");
    const backToStep2 = document.getElementById("backToStep2");
    const summaryService = document.getElementById("summaryService");
    const summaryVehicle = document.getElementById("summaryVehicle");
    const summaryLocation = document.getElementById("summaryLocation");
    const summaryCost = document.getElementById("summaryCost");
    const confirmStep2 = document.getElementById("confirmStep2");

    // Transition Step 2 -> Step 3
    if (confirmStep2) {
        confirmStep2.addEventListener("click", () => {
            const selectedServiceCard = document.querySelector(".service-card.selected");
            const selectedVehicleChip = document.querySelector(".vehicle-chip.active");

            if (!selectedServiceCard || !selectedVehicleChip) {
                alert("Please select both a service and a vehicle.");
                return;
            }

            const serviceName = selectedServiceCard.getAttribute("data-service");
            const category = selectedServiceCard.getAttribute("data-category");
            const vehicleType = selectedVehicleChip.getAttribute("data-type");
            const location = document.getElementById("locationInput").value || "Current Location";

            // Price mapping
            let price = "399";
            if (category === "Fitment") price = "699";
            if (category === "General") price = "499";

            // Populate summary
            summaryService.innerText = serviceName;
            summaryVehicle.innerText = vehicleType;
            summaryLocation.innerText = location;
            summaryCost.innerText = `From ₹${price}`;

            // Show Step 3
            bookingStep2.style.display = "none";
            bookingStep3.style.display = "block";

            // Update Stepper
            stepperSteps[1].classList.remove("active");
            stepperSteps[2].classList.add("active");

            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Transition Step 3 -> Step 2
    if (backToStep2) {
        backToStep2.addEventListener("click", () => {
            bookingStep3.style.display = "none";
            bookingStep2.style.display = "block";

            // Update Stepper
            stepperSteps[2].classList.remove("active");
            stepperSteps[1].classList.add("active");

            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Book Now Action
    const bookNowBtn = document.getElementById("bookNowBtn");
    if (bookNowBtn) {
        bookNowBtn.addEventListener("click", () => {
            alert("Booking Confirmed! A mechanic will be assigned shortly.");
            window.location.href = "dashboard.html";
        });
    }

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
