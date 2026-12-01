/* =========================================================
   HELPER FUNCTIONS
========================================================= */

const $ = (selector, container = document) =>
    container.querySelector(selector);

const $$ = (selector, container = document) =>
    [...container.querySelectorAll(selector)];



/* =========================================================
   GLOBAL ELEMENTS
========================================================= */

const body = document.body;

const navbar = $("#navbar");

const sidebar = $("#sidebar");

const overlay = $("#overlay");

const menuToggle = $("#menuToggle");

const menuClose = $("#menuClose");



/* =========================================================
   MOBILE MENU
========================================================= */

function setMenu(open) {

    if (!sidebar || !overlay || !menuToggle) {
        return;
    }


    sidebar.classList.toggle(
        "open",
        open
    );


    overlay.classList.toggle(
        "open",
        open
    );


    body.classList.toggle(
        "no-scroll",
        open
    );


    menuToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

}



if (menuToggle) {

    menuToggle.addEventListener(
        "click",
        () => {

            setMenu(
                !sidebar.classList.contains("open")
            );

        }
    );

}



if (menuClose) {

    menuClose.addEventListener(
        "click",
        () => setMenu(false)
    );

}



if (overlay) {

    overlay.addEventListener(
        "click",
        () => setMenu(false)
    );

}



$$('#sidebar a').forEach(link => {

    link.addEventListener(
        "click",
        () => setMenu(false)
    );

});



/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    $$(".reveal, .reveal-left, .reveal-right");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.10
            }

        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}

else {

    /*
     * Fallback for old browsers.
     * Prevents blank page if
     * IntersectionObserver isn't supported.
     */

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}



/* =========================================================
   STATISTIC COUNTERS
========================================================= */

const counterElements =
    $$("[data-count]");


if ("IntersectionObserver" in window) {

    const counterObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    const element =
                        entry.target;


                    const target =
                        Number(
                            element.dataset.count
                        );


                    const suffix =
                        element.dataset.suffix || "";


                    /*
                     * Year such as 2025 should
                     * not count from zero.
                     */

                    if (target > 100) {

                        element.textContent =
                            target + suffix;

                    }

                    else {

                        let current = 0;


                        const timer =
                            setInterval(() => {

                                current++;


                                element.textContent =
                                    current + suffix;


                                if (current >= target) {

                                    clearInterval(timer);

                                }

                            }, 70);

                    }


                    counterObserver.unobserve(
                        element
                    );

                });

            },

            {
                threshold: 0.40
            }

        );


    counterElements.forEach(element => {

        counterObserver.observe(element);

    });

}

else {

    counterElements.forEach(element => {

        element.textContent =
            element.dataset.count +
            (element.dataset.suffix || "");

    });

}



/* =========================================================
   HERO TYPING ANIMATION
========================================================= */

const roles = [

    "business applications.",

    "enterprise systems.",

    "database solutions.",

    "workflow automation."

];


let roleIndex = 0;

let charIndex = 0;

let deleting = false;


const typeText =
    $("#typeText");



function typeRole() {

    if (!typeText) {
        return;
    }


    const word =
        roles[roleIndex];


    if (deleting) {

        charIndex--;

    }

    else {

        charIndex++;

    }


    typeText.textContent =
        word.substring(
            0,
            charIndex
        );


    let delay =
        deleting
            ? 35
            : 65;



    if (
        !deleting &&
        charIndex === word.length
    ) {

        deleting = true;

        delay = 1500;

    }

    else if (
        deleting &&
        charIndex === 0
    ) {

        deleting = false;


        roleIndex =
            (roleIndex + 1) %
            roles.length;


        delay = 300;

    }


    setTimeout(
        typeRole,
        delay
    );

}


setTimeout(
    typeRole,
    900
);



/* =========================================================
   PROJECT DATA
========================================================= */

const projects = [


    /* =====================================================
       ETDS
    ===================================================== */

    {

        id: "etds",

        short: "ETDS",

        num: "01",

        type: "ENTERPRISE SYSTEM",

        title:
            "Employee Ticket Distribution System",

        desc:
            "A business application focused on employee ticket distribution and structured operational processing.",

        tags: [

            "Laravel",

            "SQL Server"

        ],


        /*
         * No screenshot yet.
         */

        image: ""

    },



    /* =====================================================
       EDPS
    ===================================================== */

    {

        id: "edps",

        short: "EDPS",

        num: "02",

        type: "DATA PROCESSING",

        title:
            "Employee Data Processing System",

        desc:
            "An employee data processing solution integrating desktop development, SQL Server and IBM AS400 data.",

        tags: [

            "VB.NET",

            "SQL Server",

            "IBM AS400"

        ],


        /*
         * EDPS SCREENSHOT
         *
         * Actual PC location:
         *
         * C:\\Users\\EMIMISLPL\\source\\repos\\Portfolio\\
         * lp-loyola.github.io\\projects\\EDPS\\EDPS_Preview.png
         *
         * Website location:
         */

        image:
            "projects/EDPS/EDPS_Preview.png"

    },



    /* =====================================================
       MIS-WIA
    ===================================================== */

    {

        id: "miswia",

        short: "MIS-WIA",

        num: "03",

        type: "DOCUMENT MANAGEMENT",

        title:
            "MIS Work Instruction Archives",

        desc:
            "A document management solution designed to organize and provide access to MIS work instruction archives.",

        tags: [

            "Document Management",

            "Archive",

            "Workflow"

        ],

        image: ""

    },



    /* =====================================================
       LBMS
    ===================================================== */

    {

        id: "lbms",

        short: "LBMS",

        num: "04",

        type: "MONITORING SYSTEM",

        title:
            "Line Barcode Monitoring System",

        desc:
            "A monitoring application supporting barcode-related line operations using web development and IBM AS400 integration.",

        tags: [

            "CodeIgniter 4",

            "IBM AS400"

        ],

        image: ""

    },



    /* =====================================================
       OARS
    ===================================================== */

    {

        id: "oars",

        short: "OARS",

        num: "05",

        type: "REPORTING SYSTEM",

        title:
            "Overtime Analysis Report System",

        desc:
            "A reporting system focused on overtime information, analysis and easier review of operational data.",

        tags: [

            "Reporting",

            "Analysis"

        ],

        image: ""

    },



    /* =====================================================
       EAMS
    ===================================================== */

    {

        id: "eams",

        short: "EAMS",

        num: "06",

        type: "ATTENDANCE SYSTEM",

        title:
            "Employee Attendance Monitoring System",

        desc:
            "An application for monitoring employee attendance information and supporting attendance-related reporting.",

        tags: [

            "Attendance",

            "Monitoring"

        ],

        image: ""

    }

];



/* =========================================================
   PROJECT MODAL
========================================================= */

let activeProject = 0;


const modal =
    $("#projectModal");



/* =========================================================
   RENDER PROJECT
========================================================= */

function renderModal(index) {


    activeProject =
        (
            index +
            projects.length
        ) %
        projects.length;



    const project =
        projects[activeProject];



    /* =====================================================
       BASIC INFORMATION
    ===================================================== */


    $("#modalNumber").textContent =
        project.num;


    $("#modalShort").textContent =
        project.short;


    $("#modalType").textContent =
        project.type;


    $("#modalTitle").textContent =
        project.title;


    $("#modalDescription").textContent =
        project.desc;



    /* =====================================================
       TECHNOLOGIES
    ===================================================== */


    const tagsContainer =
        $("#modalTags");


    tagsContainer.innerHTML =
        project.tags
            .map(
                tag =>
                    `<span>${tag}</span>`
            )
            .join("");



    /* =====================================================
       SCREENSHOT
    ===================================================== */


    const screenshot =
        $("#modalScreenshot");


    const screenshotContainer =
        $("#modalScreenshotContainer");


    const screenshotPlaceholder =
        $("#modalScreenshotPlaceholder");



    if (
        project.image &&
        screenshot &&
        screenshotContainer &&
        screenshotPlaceholder
    ) {


        /*
         * Project HAS screenshot.
         */

        screenshot.src =
            project.image;


        screenshot.alt =
            `${project.title} Screenshot`;


        screenshotContainer.style.display =
            "block";


        screenshotPlaceholder.style.display =
            "none";

    }

    else {

        /*
         * Project does NOT have screenshot.
         */

        if (screenshot) {

            screenshot.removeAttribute("src");

        }


        if (screenshotContainer) {

            screenshotContainer.style.display =
                "none";

        }


        if (screenshotPlaceholder) {

            screenshotPlaceholder.style.display =
                "block";

        }

    }

}



/* =========================================================
   OPEN MODAL
========================================================= */

function openProjectModal(projectId) {


    const projectIndex =
        projects.findIndex(
            project =>
                project.id === projectId
        );


    if (projectIndex === -1) {

        console.warn(
            "Project not found:",
            projectId
        );

        return;

    }


    renderModal(
        projectIndex
    );


    modal.classList.add(
        "open"
    );


    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    body.classList.add(
        "no-scroll"
    );


    setTimeout(
        () => {

            const closeButton =
                $("#modalClose");


            if (closeButton) {

                closeButton.focus();

            }

        },

        50
    );

}



/* =========================================================
   CLOSE MODAL
========================================================= */

function closeProjectModal() {


    if (!modal) {
        return;
    }


    modal.classList.remove(
        "open"
    );


    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    body.classList.remove(
        "no-scroll"
    );

}



/* =========================================================
   PROJECT BUTTONS
========================================================= */

$$(".project-open")
    .forEach(button => {


        button.addEventListener(
            "click",
            () => {


                openProjectModal(
                    button.dataset.modal
                );


            }
        );


    });



/* =========================================================
   CLOSE BUTTON
========================================================= */

const modalClose =
    $("#modalClose");


if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeProjectModal
    );

}



/* =========================================================
   PREVIOUS PROJECT
========================================================= */

const modalPrev =
    $("#modalPrev");


if (modalPrev) {

    modalPrev.addEventListener(
        "click",
        () => {

            renderModal(
                activeProject - 1
            );

        }
    );

}



/* =========================================================
   NEXT PROJECT
========================================================= */

const modalNext =
    $("#modalNext");


if (modalNext) {

    modalNext.addEventListener(
        "click",
        () => {

            renderModal(
                activeProject + 1
            );

        }
    );

}



/* =========================================================
   CLICK OUTSIDE TO CLOSE
========================================================= */

if (modal) {

    modal.addEventListener(
        "click",
        event => {


            if (event.target === modal) {

                closeProjectModal();

            }


        }
    );

}



/* =========================================================
   KEYBOARD CONTROLS
========================================================= */

document.addEventListener(
    "keydown",
    event => {


        /*
         * Escape
         */

        if (event.key === "Escape") {


            closeProjectModal();

            setMenu(false);


        }



        /*
         * Only activate arrows when
         * modal is open.
         */

        if (
            !modal ||
            !modal.classList.contains("open")
        ) {

            return;

        }



        /*
         * Previous project
         */

        if (event.key === "ArrowLeft") {

            renderModal(
                activeProject - 1
            );

        }



        /*
         * Next project
         */

        if (event.key === "ArrowRight") {

            renderModal(
                activeProject + 1
            );

        }


    }
);



/* =========================================================
   NAVIGATION / SCROLL PROGRESS
========================================================= */

const sections =
    $$("main section[id]");


const navigationLinks =
    $$('#sidebar a[href^="#"]');



function handleScroll() {


    const currentScroll =
        window.scrollY;


    /*
     * Navbar style
     */

    if (navbar) {

        navbar.classList.toggle(
            "scrolled",
            currentScroll > 20
        );

    }



    /*
     * Scroll progress
     */

    const progress =
        $("#progress");


    if (progress) {


        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;


        const percentage =
            documentHeight > 0

                ? (
                    currentScroll /
                    documentHeight
                ) * 100

                : 0;


        progress.style.width =
            `${percentage}%`;

    }



    /*
     * Detect active section
     */

    let currentSection =
        "home";


    sections.forEach(section => {


        if (
            currentScroll >=
            section.offsetTop - 170
        ) {

            currentSection =
                section.id;

        }


    });



    navigationLinks
        .forEach(link => {


            link.classList.toggle(

                "active",

                link.getAttribute("href") ===
                    `#${currentSection}`

            );


        });

}



window.addEventListener(
    "scroll",
    handleScroll,
    {
        passive: true
    }
);


handleScroll();