"use strict";

//  Light / dark mode 
// When the user clicks the sun/moon button we just flip the dark-mode class on the body.
const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

//  Training programs (product display) 
// We use this array to fill in the program section when the user clicks a program button.
const programs = [
    {
        title: "Puppy Foundations",
        image: "images/puppytrain.jpg",
        description: "This program is designed for puppies and young dogs. We cover core obedience—sit, stay, come, and loose-leash walking—along with early socialization so your dog is comfortable with people, other dogs, and new environments. Sessions include at-home structure and homework so skills carry over between visits.",
        highlights: [
            "Sit, stay, come, and loose-leash walking",
            "Socialization with people, dogs, and everyday environments",
            "House manners and basic boundaries",
            "Owner coaching to reinforce skills at home"
        ]
    },
    {
        title: "Intermediate Obedience",
        image: "images/pexels-edd1egalaxy-3628100.jpg",
        description: "For dogs who have mastered the basics and are ready for the next step. We focus on impulse control, reliable recall with distractions, and polite behavior in real-world settings. You will work on duration and distance for known cues and practice in situations such as the park, on walks, and around guests.",
        highlights: [
            "Impulse control and focus around distractions",
            "Reliable recall in distracting environments",
            "Polite leash and greeting behavior",
            "Calm, controlled behavior in new places"
        ]
    },
    {
        title: "Advanced Confidence",
        image: "images/pexels-fotios-photos-1453478.jpg",
        description: "For dogs and owners seeking off-leash reliability and advanced skills. We build on a strong obedience foundation with distance work, multi-step commands, and confidence-building challenges. This program is suited to dogs ready for greater mental and physical engagement and to owners interested in sports, therapy work, or a highly reliable companion at home.",
        highlights: [
            "Off-leash obedience and distance commands",
            "Advanced cues and multi-step sequences",
            "Confidence building with new tasks and environments",
            "Preparation for sports, therapy work / ESA / Service animal training, or high-reliability home life"
        ]
    }
];

const buttons = document.querySelectorAll("[data-program]");
const programImage = document.getElementById("programImage");
const programTitle = document.getElementById("programTitle");
const programDescription = document.getElementById("programDescription");
const programHighlights = document.getElementById("programHighlights");

// Updating the program section to show whicever program the user picked.
function setProgramDisplay(index) {
    const program = programs[index];
    programImage.src = program.image;
    programImage.alt = program.title + " program";
    programTitle.textContent = program.title;
    programDescription.textContent = program.description;
    programHighlights.innerHTML = "";
    program.highlights.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        programHighlights.appendChild(li);
    });
    const indexNum = Number(index);
    buttons.forEach(function (btn) {
        if (Number(btn.getAttribute("data-program")) === indexNum) {
            btn.classList.add("program-btn-selected");
        } else {
            btn.classList.remove("program-btn-selected");
        }
    });
}

// Show the first program as soon as the page loads.
setProgramDisplay(0);

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const index = button.getAttribute("data-program");
        setProgramDisplay(index);
    });
});

//  Best Boy guessing game 
// Each breed is tied to a number 1–10. We pick a random one as the "winner" and compare it to the user's guess.
const dogBreeds = [
    { name: "Labrador Retriever", image: "images/lab.jpg" },
    { name: "Golden Retriever", image: "images/golden.jpg" },
    { name: "German Shepherd", image: "images/germanshepherd.jpg" },
    { name: "French Bulldog", image: "images/frenchie.jpg" },
    { name: "Poodle", image: "images/poodle.jpg" },
    { name: "Rottweiler", image: "images/rottweiler.jpg" },
    { name: "Dachshund", image: "images/dachshund.jpg" },
    { name: "Siberian Husky", image: "images/husky.jpg" },
    { name: "Border Collie", image: "images/bordercollie.jpg" },
    { name: "Shiba Inu", image: "images/shiba.jpg" }
];

// Grab the input, button, result text, and the area where we show the winning dog's photo and name.
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const gameResult = document.getElementById("gameResult");
const bestBoyImage = document.getElementById("bestBoyImage");
const bestBoyName = document.getElementById("bestBoyName");

guessButton.addEventListener("click", function () {

    // Turn their input into a number (it comes from the form as a string).
    const userGuess = Number(guessInput.value);

    // Catch bad input before we do anything else — too small, too big, or not a number.
    if (userGuess < 1 || userGuess > 10 || isNaN(userGuess)) {
        gameResult.textContent = "Please enter a valid number between 1 and 10.";
        return;
    }

    // Pick a random index 0–9 
    const randomIndex = Math.floor(Math.random() * 10);
    const winningDog = dogBreeds[randomIndex];

    // The dog they guessed is at index (userGuess - 1) because the list is 1–10 but the array is 0–9.
    const userDog = dogBreeds[userGuess - 1];

    // Compare indices: if they match, they won. Either way we tell them what they picked vs. who won.
    if (userGuess - 1 === randomIndex) {
        gameResult.textContent =
            "You chose " + userDog.name +
            " and the Best Boy was " + winningDog.name +
            "! You won!";
    } else {
        gameResult.textContent =
            "You chose " + userDog.name +
            " but the Best Boy was " + winningDog.name +
            ". Try again!";
    }

    // Show the winning dog's photo and name every time (win or lose) so they can see who the best boy was.
    bestBoyImage.src = winningDog.image;
    bestBoyImage.alt = winningDog.name;
    bestBoyImage.classList.remove("best-boy-image-hidden");

    bestBoyName.textContent = "Best Boy: " + winningDog.name;
});

//  Contact form 
// We validate on submit, show errors next to the fields that need fixing, and only build the customer object and show the thank-you message when everything passes.
const contactForm = document.getElementById("contactForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const commentsInput = document.getElementById("comments");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const methodError = document.getElementById("methodError");
const commentsError = document.getElementById("commentsError");
const formSuccess = document.getElementById("formSuccess");

// check that email and phone look right before we accept the form.
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phoneRegex = /^[\d\s\-\.\(\)]{10,}$/;

// remove everything that isnt a digit so we can count and make sure we have 10.
function getPhoneDigits(str) {
    return str.replace(/\D/g, "");
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear any old errors and the success message so we start fresh.
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    methodError.textContent = "";
    commentsError.textContent = "";
    formSuccess.textContent = "";
    formSuccess.className = "";

    let isValid = true;
    const selectedMethod = document.querySelector("input[name='contactMethod']:checked");

    const nameTrimmed = fullNameInput.value.trim();
    if (nameTrimmed.length < 2) {
        nameError.textContent = "Enter your full name.";
        isValid = false;
    }

    // If they chose email we require a valid email; if they chose phone we require 10 digits.
    if (!selectedMethod) {
        methodError.textContent = "Choose how you would like to be contacted (email or phone).";
        isValid = false;
    } else {
        if (selectedMethod.value === "email") {
            const emailTrimmed = emailInput.value.trim();
            if (emailTrimmed.length === 0) {
                emailError.textContent = "You chose to be contacted by email. Enter your email address.";
                isValid = false;
            } else if (!emailRegex.test(emailTrimmed)) {
                emailError.textContent = "Enter a valid email address.";
                isValid = false;
            }
        } else {
            const phoneTrimmed = phoneInput.value.trim();
            const digits = getPhoneDigits(phoneTrimmed);
            if (digits.length === 0) {
                phoneError.textContent = "You chose to be contacted by phone. Please enter your phone number.";
                isValid = false;
            } else if (!phoneRegex.test(phoneTrimmed) || digits.length !== 10) {
                phoneError.textContent = "Please enter a valid 10-digit phone number.";
                isValid = false;
            }
        }
    }

    const commentsTrimmed = commentsInput.value.trim();
    if (commentsTrimmed.length < 1) {
        commentsError.textContent = "Please enter your comments or message.";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

   
    const customer = {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        contactMethod: selectedMethod.value,
        comments: commentsInput.value.trim()
    };

    contactForm.reset();

    formSuccess.className = "form-success-message";
    formSuccess.textContent =
        "Thank you for your submission, " + customer.fullName + ". We will contact you by " +
        (customer.contactMethod === "email" ? "email at " + customer.email : "phone at " + customer.phone) +
        ". Your message: \"" + customer.comments + "\"";
});

