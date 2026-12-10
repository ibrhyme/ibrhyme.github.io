

document.addEventListener("DOMContentLoaded", function () {

    initializeContactForm();
    initializeSkillProgress();

});


/* =====================================================
   LABORATORY WORK 11
   JAVASCRIPT CONTACT FORM
   ===================================================== */

function initializeContactForm() {

    const form = document.getElementById("lab11ContactForm");

    if (!form) {
        console.warn("Lab 11 contact form was not found.");
        return;
    }

    const submitButton = document.getElementById("submitForm");
    const clearButton = document.getElementById("clearForm");

    const output = document.getElementById("formOutput");
    const submittedData = document.getElementById("submittedData");
    const averageRating = document.getElementById("averageRating");

    const fields = Array.from(
        form.querySelectorAll("[data-field]")
    );

    const touchedFields = new Set();

    const phoneField = document.getElementById("phone");


    /* PHONE NUMBER FORMATTING */

    function getPhoneDigits(value) {

        let digits = value.replace(/\D/g, "");

        if (digits.startsWith("00370")) {
            digits = digits.substring(5);
        } else if (digits.startsWith("370")) {
            digits = digits.substring(3);
        }

        return digits.substring(0, 8);
    }


    function formatPhone(value) {

        const digits = getPhoneDigits(value);

        if (digits.length === 0) {
            return "";
        }

        if (digits.length <= 3) {
            return "+370 " + digits;
        }

        return (
            "+370 " +
            digits.substring(0, 3) +
            " " +
            digits.substring(3)
        );
    }


    if (phoneField) {

        phoneField.addEventListener("input", function () {

            this.value = formatPhone(this.value);

            touchedFields.add(this);

            validateField(this);

            updateSubmitButton();

        });

    }


    /* FIELD VALIDATION */

    function getFieldError(field) {

        const value = field.value.trim();
        const fieldName = field.dataset.field;

        if (value === "") {
            return "This field is required.";
        }

        switch (fieldName) {

            case "firstName":
            case "lastName":

                if (!/^\p{L}+$/u.test(value)) {
                    return "Only letters are allowed.";
                }

                break;


            case "email":

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

                if (!emailPattern.test(value)) {
                    return "Please enter a valid email address.";
                }

                break;


            case "phone":

                const digits = getPhoneDigits(value);

                if (!/^6\d{7}$/.test(digits)) {
                    return "Enter 8 digits starting with 6.";
                }

                break;


            case "address":

                if (value.length < 2) {
                    return "Please enter a valid address.";
                }

                break;


            case "rating1":
            case "rating2":
            case "rating3":

                const rating = Number(value);

                if (
                    !Number.isInteger(rating) ||
                    rating < 1 ||
                    rating > 10
                ) {
                    return "Rating must be a whole number from 1 to 10.";
                }

                break;

        }

        return "";
    }


    /* VALIDATION DISPLAY */

    function validateField(field) {

        const errorMessage = getFieldError(field);

        const errorElement = document.getElementById(
            field.dataset.error
        );

        field.classList.remove("is-valid", "is-invalid");

        if (errorMessage !== "") {

            field.classList.add("is-invalid");

            if (touchedFields.has(field) && errorElement) {
                errorElement.textContent = errorMessage;
            }

            return false;
        }

        if (errorElement) {
            errorElement.textContent = "";
        }

        if (field.value.trim() !== "") {
            field.classList.add("is-valid");
        }

        return true;
    }


    /* SUBMIT BUTTON CONTROL */

    function updateSubmitButton() {

        const allValid = fields.every(function (field) {
            return getFieldError(field) === "";
        });

        if (submitButton) {
            submitButton.disabled = !allValid;
        }
    }


    /* REAL-TIME VALIDATION */

    fields.forEach(function (field) {

        if (field === phoneField) {
            return;
        }

        field.addEventListener("input", function () {

            touchedFields.add(field);

            validateField(field);

            updateSubmitButton();

        });

        field.addEventListener("blur", function () {

            touchedFields.add(field);

            validateField(field);

            updateSubmitButton();

        });

    });


    /* SUBMIT FORM */

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let allValid = true;

        fields.forEach(function (field) {

            touchedFields.add(field);

            if (!validateField(field)) {
                allValid = false;
            }

        });

        updateSubmitButton();

        if (!allValid) {
            return;
        }


        /* CREATE JAVASCRIPT OBJECT */

        const formData = {

            firstName:
                document.getElementById("firstName").value.trim(),

            lastName:
                document.getElementById("lastName").value.trim(),

            email:
                document.getElementById("email").value.trim(),

            phoneNumber:
                phoneField.value,

            address:
                document.getElementById("address").value.trim(),

            websiteDesignRating:
                Number(document.getElementById("rating1").value),

            websiteContentRating:
                Number(document.getElementById("rating2").value),

            overallExperienceRating:
                Number(document.getElementById("rating3").value)

        };


        /* CONSOLE LOG */

        console.log("Contact Form Data:", formData);


        /* CALCULATE AVERAGE */

        const average = (
            formData.websiteDesignRating +
            formData.websiteContentRating +
            formData.overallExperienceRating
        ) / 3;


        /* DISPLAY FORM DATA */

        submittedData.replaceChildren();

        const displayItems = [

            ["First name", formData.firstName],

            ["Last name", formData.lastName],

            ["Email", formData.email],

            ["Phone number", formData.phoneNumber],

            ["Address", formData.address],

            ["Website design rating", formData.websiteDesignRating],

            ["Website content rating", formData.websiteContentRating],

            ["Overall experience rating", formData.overallExperienceRating]

        ];

        displayItems.forEach(function (item) {

            const paragraph = document.createElement("p");

            const label = document.createElement("strong");

            label.textContent = item[0] + ":";

            paragraph.appendChild(label);

            paragraph.appendChild(
                document.createTextNode(" " + item[1])
            );

            submittedData.appendChild(paragraph);

        });


        /* DISPLAY AVERAGE */

        averageRating.textContent =
            formData.firstName +
            " " +
            formData.lastName +
            ": " +
            average.toFixed(1) +
            " / 10";


        output.hidden = false;

        output.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });


    /* CLEAR FORM */

    if (clearButton) {

        clearButton.addEventListener("click", function () {

            form.reset();

            touchedFields.clear();

            fields.forEach(function (field) {

                field.classList.remove("is-valid", "is-invalid");

                const errorElement = document.getElementById(
                    field.dataset.error
                );

                if (errorElement) {
                    errorElement.textContent = "";
                }

            });

            submittedData.replaceChildren();

            averageRating.textContent = "";

            output.hidden = true;

            updateSubmitButton();

        });

    }


    updateSubmitButton();

    console.log("Laboratory Work 11 initialized successfully.");

}


/* =====================================================
   LABORATORY WORK 12
   INTERACTIVE SKILL PROGRESS MODULE
   ===================================================== */


/* INITIAL SKILL DATA */

const defaultSkills = [

    {
        id: "embedded-systems",
        name: "Embedded Systems",
        status: "Planned",
        xp: 35
    },

    {
        id: "kicad",
        name: "KiCad PCB Design",
        status: "Planned",
        xp: 40
    },

    {
        id: "javascript",
        name: "JavaScript",
        status: "In Progress",
        xp: 45
    },

    {
        id: "python",
        name: "Python Programming",
        status: "In Progress",
        xp: 45
    },

    {
        id: "cpp",
        name: "C / C++ Programming",
        status: "In Progress",
        xp: 50
    },

    {
        id: "html-css",
        name: "HTML & CSS",
        status: "Completed",
        xp: 60
    },

    {
        id: "git",
        name: "Git & GitHub",
        status: "Completed",
        xp: 40
    },

    {
        id: "matlab",
        name: "MATLAB",
        status: "Completed",
        xp: 20
    }

];


const VALID_STATUSES = [
    "Planned",
    "In Progress",
    "Completed"
];

const STORAGE_KEY = "lab12SkillStatuses_v1";

let skills = [];


/* =====================================================
   INITIALIZE SKILL PROGRESS
   ===================================================== */

function initializeSkillProgress() {

    const section = document.getElementById("skill-progress");

    if (!section) {
        console.warn("Lab 12 Skill Progress section was not found.");
        return;
    }

    const plannedContainer =
        document.getElementById("plannedSkills");

    const progressContainer =
        document.getElementById("progressSkills");

    const completedContainer =
        document.getElementById("completedSkillsList");

    const board = section.querySelector(".skill-kanban-board");

    if (
        !plannedContainer ||
        !progressContainer ||
        !completedContainer ||
        !board
    ) {
        console.error("Skill board HTML elements are missing.");
        return;
    }


    /* LOAD SAVED DATA */

    skills = loadSkillsFromStorage();


    /* INITIAL RENDER */

    renderSkillCards();

    updateProgressInformation();

    updateSkillStatistics();


    /* STATUS CHANGE EVENT */

    board.addEventListener("change", function (event) {

        if (!event.target.classList.contains("skill-status-select")) {
            return;
        }

        const skillId = event.target.dataset.skillId;

        const newStatus = event.target.value;

        changeSkillStatus(skillId, newStatus);

    });


    console.log("Laboratory Work 12 initialized successfully.");

}


/* =====================================================
   LOAD SKILLS FROM LOCAL STORAGE
   ===================================================== */

function loadSkillsFromStorage() {

    const initialSkills = defaultSkills.map(function (skill) {
        return { ...skill };
    });

    try {

        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return initialSkills;
        }

        const savedStatuses = JSON.parse(savedData);

        if (!Array.isArray(savedStatuses)) {
            return initialSkills;
        }

        return initialSkills.map(function (skill) {

            const savedSkill = savedStatuses.find(function (item) {
                return item && item.id === skill.id;
            });

            if (
                savedSkill &&
                VALID_STATUSES.includes(savedSkill.status)
            ) {
                skill.status = savedSkill.status;
            }

            return skill;

        });

    } catch (error) {

        console.warn("Could not load saved skills:", error);

        return initialSkills;

    }

}


/* =====================================================
   SAVE SKILLS TO LOCAL STORAGE
   ===================================================== */

function saveSkillsToStorage() {

    try {

        const dataToSave = skills.map(function (skill) {

            return {
                id: skill.id,
                status: skill.status
            };

        });

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(dataToSave)
        );

    } catch (error) {

        console.error("Could not save skills:", error);

    }

}


/* =====================================================
   CREATE INDIVIDUAL SKILL CARD
   ===================================================== */

function createSkillCard(skill) {

    const card = document.createElement("div");

    card.className = "skill-card";


    /* SKILL NAME */

    const title = document.createElement("h5");

    title.textContent = skill.name;


    /* CARD FOOTER */

    const footer = document.createElement("div");

    footer.className = "skill-card-footer";


    /* STATUS BADGE */

    const statusBadge = document.createElement("span");

    statusBadge.className =
        "skill-status " +
        getStatusClass(skill.status);

    statusBadge.textContent = skill.status;


    /* XP VALUE */

    const xpValue = document.createElement("span");

    xpValue.className = "skill-xp";

    xpValue.textContent = skill.xp + " XP";


    footer.appendChild(statusBadge);

    footer.appendChild(xpValue);


    /* STATUS LABEL */

    const statusLabel = document.createElement("label");

    statusLabel.className = "skill-status-label";

    statusLabel.textContent = "Change Status";

    statusLabel.htmlFor = "status-" + skill.id;


    /* STATUS SELECT */

    const statusSelect = document.createElement("select");

    statusSelect.className = "skill-status-select";

    statusSelect.id = "status-" + skill.id;

    statusSelect.dataset.skillId = skill.id;

    statusSelect.setAttribute("aria-label", "Change status for " + skill.name);


    VALID_STATUSES.forEach(function (status) {

        const option = document.createElement("option");

        option.value = status;

        option.textContent = status;

        if (status === skill.status) {
            option.selected = true;
        }

        statusSelect.appendChild(option);

    });


    /* BUILD CARD */

    card.appendChild(title);

    card.appendChild(footer);

    card.appendChild(statusLabel);

    card.appendChild(statusSelect);


    return card;

}


/* =====================================================
   GET STATUS CSS CLASS
   ===================================================== */

function getStatusClass(status) {

    switch (status) {

        case "Planned":
            return "planned-status";

        case "In Progress":
            return "progress-status";

        case "Completed":
            return "completed-status";

        default:
            return "";

    }

}


/* =====================================================
   RENDER ALL SKILL CARDS
   ===================================================== */

function renderSkillCards() {

    const plannedContainer =
        document.getElementById("plannedSkills");

    const progressContainer =
        document.getElementById("progressSkills");

    const completedContainer =
        document.getElementById("completedSkillsList");


    if (
        !plannedContainer ||
        !progressContainer ||
        !completedContainer
    ) {
        return;
    }


    /* CLEAR OLD CARDS */

    plannedContainer.replaceChildren();

    progressContainer.replaceChildren();

    completedContainer.replaceChildren();


    /* RENDER CARDS INTO THEIR CATEGORIES */

    skills.forEach(function (skill) {

        const card = createSkillCard(skill);

        if (skill.status === "Planned") {

            plannedContainer.appendChild(card);

        } else if (skill.status === "In Progress") {

            progressContainer.appendChild(card);

        } else if (skill.status === "Completed") {

            completedContainer.appendChild(card);

        }

    });


    /* UPDATE CATEGORY COUNTS */

    const plannedCount = skills.filter(function (skill) {
        return skill.status === "Planned";
    }).length;

    const progressCount = skills.filter(function (skill) {
        return skill.status === "In Progress";
    }).length;

    const completedCount = skills.filter(function (skill) {
        return skill.status === "Completed";
    }).length;


    document.getElementById("plannedCount").textContent =
        plannedCount + " Skills";

    document.getElementById("progressCount").textContent =
        progressCount + " Skills";

    document.getElementById("completedCount").textContent =
        completedCount + " Skills";

}


/* =====================================================
   CHANGE SKILL STATUS
   ===================================================== */

function changeSkillStatus(skillId, newStatus) {

    if (!VALID_STATUSES.includes(newStatus)) {
        return;
    }

    const skill = skills.find(function (item) {
        return item.id === skillId;
    });

    if (!skill) {
        return;
    }


    /* UPDATE STATUS */

    skill.status = newStatus;


    /* SAVE NEW STATUS */

    saveSkillsToStorage();


    /* RENDER NEW BOARD */

    renderSkillCards();


    /* UPDATE ALL INFORMATION */

    updateProgressInformation();

    updateSkillStatistics();


    console.log(
        "Skill status changed:",
        skill.name,
        "->",
        newStatus
    );

}


/* =====================================================
   CALCULATE TOTAL COMPLETED XP
   ===================================================== */

function calculateTotalXP() {

    return skills
        .filter(function (skill) {
            return skill.status === "Completed";
        })
        .reduce(function (total, skill) {
            return total + skill.xp;
        }, 0);

}


/* =====================================================
   GET CURRENT LEVEL AND RANK
   ===================================================== */

function getLevelInformation(totalXP) {

    if (totalXP >= 300) {

        return {
            level: 4,
            rank: "Professional",
            startXP: 300,
            nextXP: 300,
            progress: 100
        };

    }

    if (totalXP >= 150) {

        return {
            level: 3,
            rank: "Specialist",
            startXP: 150,
            nextXP: 300,
            progress: ((totalXP - 150) / 150) * 100
        };

    }

    if (totalXP >= 50) {

        return {
            level: 2,
            rank: "Trainee",
            startXP: 50,
            nextXP: 150,
            progress: ((totalXP - 50) / 100) * 100
        };

    }

    return {
        level: 1,
        rank: "Beginner",
        startXP: 0,
        nextXP: 50,
        progress: (totalXP / 50) * 100
    };

}


/* =====================================================
   UPDATE XP, LEVEL, RANK AND PROGRESS BAR
   ===================================================== */

function updateProgressInformation() {

    const totalXP = calculateTotalXP();

    const levelInfo = getLevelInformation(totalXP);


    /* TOTAL XP */

    document.getElementById("totalXPValue").textContent =
        totalXP;


    /* CURRENT LEVEL */

    document.getElementById("currentLevel").textContent =
        "Level " + levelInfo.level;


    /* CURRENT RANK */

    document.getElementById("currentRank").textContent =
        levelInfo.rank;


    /* PROGRESS BAR */

    const progressFill =
        document.getElementById("xpProgressFill");

    const progressTrack =
        document.getElementById("xpProgressTrack");

    const progressText =
        document.getElementById("levelProgressText");

    const progressLabel =
        document.getElementById("levelProgressLabel");

    const progressMessage =
        document.getElementById("xpProgressMessage");


    const percentage = Math.max(
        0,
        Math.min(100, levelInfo.progress)
    );


    progressFill.style.width = percentage + "%";

    progressTrack.setAttribute(
        "aria-valuenow",
        Math.round(percentage)
    );


    if (levelInfo.level === 4) {

        progressLabel.textContent = "Maximum Level Reached";

        progressText.textContent = totalXP + " XP";

        progressMessage.textContent =
            "Congratulations! You have reached Professional rank.";

    } else {

        const nextLevel = levelInfo.level + 1;

        const remainingXP = levelInfo.nextXP - totalXP;

        progressLabel.textContent =
            "Progress to Level " + nextLevel;

        progressText.textContent =
            totalXP + " XP / " + levelInfo.nextXP + " XP";

        progressMessage.textContent =
            remainingXP +
            " XP remaining to reach " +
            getLevelInformation(levelInfo.nextXP).rank +
            " rank.";

    }

}


/* =====================================================
   UPDATE SKILL STATISTICS
   ===================================================== */

function updateSkillStatistics() {

    const totalSkills = skills.length;

    const completedSkills = skills.filter(function (skill) {
        return skill.status === "Completed";
    }).length;


    /* COMPLETION PERCENTAGE */

    const completionPercentage = totalSkills > 0
        ? Math.round((completedSkills / totalSkills) * 100)
        : 0;


    /* UPDATE HTML */

    document.getElementById("totalSkills").textContent =
        totalSkills;

    document.getElementById("completedSkills").textContent =
        completedSkills;

    document.getElementById("completionRate").textContent =
        completionPercentage + "%";


    /* TOTAL ASSIGNED XP */

    const assignedXP = skills.reduce(function (total, skill) {
        return total + skill.xp;
    }, 0);

    document.getElementById("assignedTotalXP").textContent =
        totalSkills +
        " technical skills with " +
        assignedXP +
        " XP in total.";

}