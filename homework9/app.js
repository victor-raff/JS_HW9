// send message Hello World! in console
console.log("Hello World!");

// variable to store owner name
let ownerName = "Victor";

// bool to tell if resume was downloaded
let resumeDownloadCount = 0;

// create array for skills
let skills = ["C", "Python", "Assembly", "Linux", "Git", "Debugging", "Problem Solving", "Logical Analysis"];



// project data arrays
let projects = [
    {
        title: "Factorial Calculator",
        description: "A simple tool to calculate the factorial of a number.",
        deadline: new Date("2025-01-15"),
        imageURL: "factorial_calc.png"
    },
    {
        title: "Memory Game",
        description: "A fun interactive game to test your memory skills.",
        deadline: new Date("2024-12-01"),
        imageURL: "memory_game.png"
    },
    {
        title: "Creating a Game",
        description: "A project where I create a simple game using Python.",
        deadline: new Date("2026-04-15"),
        imageURL: "game_project.png"
    }
];





// experiece and education data arrrays
let experienceData = [
    ["Volunteer", "Feed My Starving Children", "2012", "Present"]
];

let educationData = [
    ["Northern Arizona University", "Computer Science", "2024", "2028"]
];


// use jQuery to add interactivity and dynamic content
$(document).ready(function ()
{
    // grab greeting
    const greetingElement = document.getElementById("greeting");
    // call function
    const message = showGreeting(ownerName);
    // send message
    greetingElement.textContent = message;


    // store project deadline
    const projectDeadline = "2026-04-15";
    // call function to get days left
    const daysLeft = daysUntilDeadline(projectDeadline);
    // create message saying days until deadline
    console.log("Days until project deadline:", daysLeft);
    // grab remaining days element
    const daysElement = document.getElementById("days-remaining");
    // create text
    daysElement.textContent = daysLeft + " days";



    // create const for resume button and grab button with getElementById
    const resumeButton = document.getElementById("resumeBtn");

    // send alert to user when button is clicked using event listener click
    $(resumeButton).click(function ()
    {
        incrementDownloadCount();
    });




   
        // intial rendering of skills
        renderSkills();

        //render projects
        renderProjects();

        // add click for adding a skill button
        $("#addSkillBtn").click(function ()
        {
            // get input value amd trim whitespace
            const input = $("#skillInput").val().trim();

            // check if input is emtpy or ecisting
            const exists = skills.some(s => s.toLowerCase() === input.toLowerCase());

            // if it is, alert and return
            if(input === "" || exists)
            {
                alert("Invalid or duplicate skill.");
                return;
            }

            // add skill to array and emtpy out the input
            skills.push(input);
            $("#skillInput").val("");

            // re-render the skills
            renderSkills();
        })



        // add click for sorting projects by deadline
        $("#sortBtn").click(function ()
        {
            // sort projects by deadline using array sort methods
            projects.sort((a, b) => a.deadline - b.deadline);
            renderProjects();
        });




        // add click for nav links for smooth scroll
        $(document).on("click", ".nav-link", function (e)
        {
            // prevent default link things
            e.preventDefault();

            // get target from href
            const target = $(this).attr("href");

            // animate scroll to where user clicks
            $("html, body").animate(
                {
                    scrollTop: $(target).offset().top
                }, 500);
        });



        // add keydown events for skill input to make enter and escape keys work
        $("#skillInput").keydown(function (e)
        {
            // if user presses enter, trigger the add button
            if (e.key === "Enter")
            {
                $("#addSkillBtn").click();
            }

            // if user presses escape, clear the input
            if (e.key === "Escape")
            {
                $("#skillInput").val("");
            }
        });



        // dynamically generate nav links
        const navItems = [
            { name: "Introduction", id: "introduction" },
            { name: "Skills", id: "skills" },
            { name: "Projects", id: "projects" },
            { name: "Education & Experience", id: "education-experience" },
            { name: "Contact", id: "contact-information" }
        ];

        // loop through nav items to make links
        navItems.forEach(item =>
        {
            // create nav link
            const navLink = $(`
                <li class="nav-item">
                    <a class="nav-link" href="#${item.id}">${item.name}</a>
                </li>
             `);

             // add link to navbar
             $("#navList").append(navLink);
        });

    });







    
    function renderProjects()
    {
        $("#projectsContainer").empty();

        projects.forEach(p =>
        {
            const card = $(`
                <div class="col">
                    <div class="card h-100">
                        <img src="${p.imageURL}" class="card-img-top">
                        <div class="card-body">
                            <h5>${p.title}</h5>
                            <p>${p.description}</p>
                            <p>Deadline: ${p.deadline.toDateString()}</p>
                        </div>
                    </div>
                </div>
             `);

             $("#projectsContainer").append(card.hide().fadeIn());
        });
    }


    // create tables for experience and education
    createTable(
        "Experience",
        ["Role", "Organization", "Start Year", "End Year"],
        experienceData
    );

    createTable(
        "Education",
        ["School", "Major", "Start Year", "End Year"],
        educationData
    );












// function to render skills
function renderSkills()
{
    // clear skills
    $("#skillsContainer").empty();

    // loop through skills and make cards
    skills.forEach((skill, index) =>
    {
        const col = $(`
            <div class="col">
                <div class="card text-center h-100">
                    <div class="card-body">
                        <span class="skill-text">${skill}</span>
                        <br>
                        <button class="btn btn-sm btn-warning editBtn mt-2">Edit</button>
                        <button class="btn btn-sm btn-danger deleteBtn mt-2">Delete</button>
                    </div>
                </div>
            </div>
        `);

        // add click for editing
        col.find(".editBtn").click(() =>
        {
            // prompt for new skill
            const newSkill = prompt("Edit skill:", skill);
            // if new skill isn't empty, update
            if (newSkill && newSkill.trim() !== "")
            {
                skills[index] = newSkill.trim();
                // re-render skills
                renderSkills();
            }
        });

        // add click for deleting
        col.find(".deleteBtn").click(() =>
        {
            skills.splice(index, 1);
            renderSkills();
        });

        // add card to container with a fading effect
        $("#skillsContainer").append(col.hide().fadeIn());



    });
}








// created function to return greeting message
function showGreeting(name)
{
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

// function to calculate deadline
function daysUntilDeadline(deadline)
{
    // variable to store current date
    let currentDate = new Date();
    // variable to store deadline
    let end = new Date(deadline);
    // calculate time difference
    let timeDifference = end - currentDate;
    // calculate days difference
    let daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

    // return difference
    return daysDifference;
}



//function to increment download count
function incrementDownloadCount()
{
    resumeDownloadCount++;

    const downloadDisplay = document.getElementById("downloadCount");

    // update display
    downloadDisplay.textContent = "Resume Downloads: " + resumeDownloadCount;
}




// function for tables
function createTable(titles, headers, data)
{
    // grab container
    const container = document.getElementById("tablesContainer");

    // create table title
    const tableTitle = document.createElement("h4");
    tableTitle.textContent = titles;
    tableTitle.className = "mt-4";

    // create table element
    const table = document.createElement("table");
    table.className = "table table-striped table-bordered";

    // create table header
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    // loop through headers and create th elements
    for(let i = 0; i < headers.length; i++)
    {
        const th = document.createElement("th");
        th.textContent = headers[i];
        headerRow.appendChild(th);
    }

    // add header row to thead and thead to table
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // create table body
    const tbody = document.createElement("tbody");
    
    // loop through data and create rows and cells
    for(let i = 0; i < data.length; i++)
    {
        const row = document.createElement("tr");
        // loop through each item in the row and create td elements
        for(let j = 0; j < data[i].length; j++)
        {
            const cell = document.createElement("td");
            cell.textContent = data[i][j];
            row.appendChild(cell);
        }
        // add row to tbody
        tbody.appendChild(row);
    }
    
    // add tbody to table and table to container
    table.appendChild(tbody);
    container.appendChild(tableTitle);
    container.appendChild(table);
}