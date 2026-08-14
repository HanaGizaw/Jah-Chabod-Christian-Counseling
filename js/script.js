document.addEventListener("DOMContentLoaded", () => {

    console.log("Jah Chabod website loaded successfully.");


    // ==========================================
    // EMAILJS INITIALIZATION
    // ==========================================

    if (typeof emailjs !== "undefined") {

        emailjs.init({
            publicKey: "YxTzmI1iCq4zwGSnu"
        });

        console.log("EmailJS initialized successfully.");

    } else {

        console.error("EmailJS library was not loaded.");

    }


    // ==========================================
    // FAQ ACCORDION
    // ==========================================

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((faqItem) => {

        const question =
            faqItem.querySelector(".faq-question");

        const answer =
            faqItem.querySelector(".faq-answer");

        if (!question || !answer) return;

        question.addEventListener("click", () => {

            const isOpen =
                faqItem.classList.contains("active");


            // Close all FAQ items

            faqItems.forEach((item) => {

                item.classList.remove("active");

                const itemAnswer =
                    item.querySelector(".faq-answer");

                if (itemAnswer) {

                    itemAnswer.style.maxHeight = null;

                }

            });


            // Open selected FAQ

            if (!isOpen) {

                faqItem.classList.add("active");

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

            }

        });

    });


    // ==========================================
    // FAQ PLUS ICON MICRO-INTERACTION
    // ==========================================

    const faqIcons =
        document.querySelectorAll(".faq-icon");

    faqIcons.forEach((icon) => {

        icon.addEventListener("mouseenter", () => {

            icon.classList.remove("icon-bounce");

            void icon.offsetWidth;

            icon.classList.add("icon-bounce");

        });


        icon.addEventListener("animationend", () => {

            icon.classList.remove("icon-bounce");

        });

    });


    // ==========================================
    // APPOINTMENT FORM
    // ==========================================

    const appointmentForm =
        document.getElementById("appointmentForm");

    const requestModal =
        document.getElementById("requestModal");

    const requestStatusIcon =
        document.getElementById("requestStatusIcon");

    const requestModalTitle =
        document.getElementById("requestModalTitle");

    const requestModalMessage =
        document.getElementById("requestModalMessage");

    const requestModalClose =
        document.getElementById("requestModalClose");


    // ==========================================
    // ONLY RUN ON APPOINTMENT PAGE
    // ==========================================

    if (
        appointmentForm &&
        requestModal
    ) {


        // ======================================
        // FORM SUBMISSION
        // ======================================

        appointmentForm.addEventListener(
            "submit",
            async (event) => {

                event.preventDefault();


                // Make sure EmailJS exists

                if (typeof emailjs === "undefined") {

                    console.error(
                        "EmailJS is not available."
                    );

                    showRequestError();

                    return;

                }


                // ==================================
                // SUBMIT BUTTON
                // ==================================

                const submitButton =
                    appointmentForm.querySelector(
                        'button[type="submit"]'
                    );


                const originalButtonText =
                    submitButton.innerHTML;


                submitButton.disabled = true;


                submitButton.innerHTML =
                    '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';


                try {


                    // ==================================
                    // SEND FORM THROUGH EMAILJS
                    // ==================================

                    const response =
                        await emailjs.sendForm(
                            "service_6iuzb5c",
                            "template_hrre2ut",
                            appointmentForm
                        );


                    console.log(
                        "EmailJS SUCCESS:",
                        response
                    );


                    // ==================================
                    // SUCCESS MODAL
                    // ==================================

                    requestStatusIcon.className =
                        "request-status-icon success";

                    requestStatusIcon.innerHTML =
                        '<i class="fa-solid fa-check"></i>';


                    requestModalTitle.textContent =
                        "Request Sent Successfully";


                    requestModalMessage.textContent =
                        "Thank you for reaching out to Jah Chabod Christian Counseling. Our team will review your request and contact you shortly.";


                    requestModal.classList.add("show");


                    // Clear form

                    appointmentForm.reset();


                } catch (error) {


                    // ==================================
                    // EMAILJS ERROR
                    // ==================================

                    console.error(
                        "EmailJS FAILED:",
                        error
                    );


                    // ==================================
                    // ERROR MODAL
                    // ==================================

                    showRequestError();

                }


                // ==================================
                // RESTORE BUTTON
                // ==================================

                submitButton.disabled = false;

                submitButton.innerHTML =
                    originalButtonText;

            }
        );

    }


    // ==========================================
    // SHOW ERROR MODAL
    // ==========================================

    function showRequestError() {

        if (!requestModal) return;


        requestStatusIcon.className =
            "request-status-icon error";


        requestStatusIcon.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';


        requestModalTitle.textContent =
            "Request Not Sent";


        requestModalMessage.textContent =
            "We couldn't send your request right now. Please check your internet connection and try again. If the problem continues, please contact us directly.";


        requestModal.classList.add("show");

    }


    // ==========================================
    // CLOSE REQUEST MODAL
    // ==========================================

    if (requestModalClose) {

        requestModalClose.addEventListener(
            "click",
            () => {

                requestModal.classList.remove("show");

            }
        );

    }


    // ==========================================
    // CLOSE MODAL BY CLICKING OUTSIDE
    // ==========================================

    if (requestModal) {

        requestModal.addEventListener(
            "click",
            (event) => {

                if (
                    event.target === requestModal
                ) {

                    requestModal.classList.remove(
                        "show"
                    );

                }

            }
        );

    }

});