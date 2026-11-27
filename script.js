
// =========================================
// PAWFECT GROOMING - JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // GET HTML ELEMENTS
    // =====================================

    const bookingForm = document.getElementById("bookingForm");

    const dateInput = document.getElementById("appointmentDate");

    const confirmation = document.getElementById("confirmation");

    const confirmationDetails =
        document.getElementById("confirmationDetails");

    const newBookingButton =
        document.getElementById("newBookingButton");


    // =====================================
    // GET TODAY'S DATE
    // =====================================

    function getTodayDate() {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(today.getMonth() + 1).padStart(2, "0");

        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    // =====================================
    // PREVENT PAST DATE SELECTION
    // =====================================

    if (dateInput) {

        dateInput.min = getTodayDate();

    }


    // =====================================
    // APPOINTMENT FORM SUBMISSION
    // =====================================

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Browser form validation
            if (!bookingForm.checkValidity()) {

                bookingForm.reportValidity();

                return;

            }


            // Get customer details
            const customerName = document
                .getElementById("customerName")
                .value.trim();

            const phone = document
                .getElementById("phone")
                .value.trim();

            const service = document
                .getElementById("service")
                .value;

            const date = dateInput.value;

            const time = document
                .getElementById("timeSlot")
                .value;


            // Validate customer name
            if (customerName.length < 2) {

                alert("Please enter a valid customer name.");

                return;

            }


            // Validate mobile number
            if (!/^[0-9]{10}$/.test(phone)) {

                alert("Please enter a valid 10-digit mobile number.");

                return;

            }


            // Validate appointment date
            if (!date || date < getTodayDate()) {

                alert("Please choose today or a future date.");

                return;

            }


            // Format date
            const formattedDate = new Date(date + "T00:00:00")
                .toLocaleDateString("en-IN", {

                    day: "2-digit",

                    month: "long",

                    year: "numeric"

                });


            // Display appointment details
            confirmationDetails.textContent =

                `Customer: ${customerName}\n` +

                `Mobile: ${phone}\n` +

                `Service: ${service}\n` +

                `Date: ${formattedDate}\n` +

                `Preferred time: ${time}`;


            // Hide form and display confirmation
            bookingForm.hidden = true;

            confirmation.hidden = false;


            // Scroll to confirmation
            confirmation.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

        });

    }


    // =====================================
    // BOOK ANOTHER APPOINTMENT
    // =====================================

    if (newBookingButton) {

        newBookingButton.addEventListener("click", function () {

            bookingForm.reset();

            dateInput.min = getTodayDate();

            confirmation.hidden = true;

            bookingForm.hidden = false;

            bookingForm.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

        });

    }


    // =====================================
    // MOBILE NAVIGATION AUTO CLOSE
    // =====================================

    const navMenu = document.getElementById("mainNav");

    const navLinks = document.querySelectorAll(
        "#mainNav .nav-link, #mainNav .nav-btn"
    );

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                window.innerWidth < 992 &&
                navMenu &&
                navMenu.classList.contains("show")
            ) {

                const collapse =
                    bootstrap.Collapse.getOrCreateInstance(navMenu);

                collapse.hide();

            }

        });

    });


});



