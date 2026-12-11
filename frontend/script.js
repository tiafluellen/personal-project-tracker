
const projectForm = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");

let projects = [];

projectForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const project = {
        name: document.getElementById("projectName").value,
        description: document.getElementById("projectDescription").value,
        category: document.getElementById("projectCategory").value,
        status: document.getElementById("projectStatus").value
    };

    projects.push(project);
    displayProjects();
    projectForm.reset();
});

searchInput.addEventListener("input", displayProjects);
categoryFilter.addEventListener("change", displayProjects);
statusFilter.addEventListener("change", displayProjects);

function displayProjects() {
    projectList.innerHTML = "";

    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedStatus = statusFilter.value;

    const filteredProjects = projects
        .map((project, index) => ({ project, index }))
        .filter(function (item) {
            const matchesSearch =
                item.project.name.toLowerCase().includes(searchTerm);

            const matchesCategory =
                selectedCategory === "All" ||
                item.project.category === selectedCategory;

            const matchesStatus =
                selectedStatus === "All" ||
                item.project.status === selectedStatus;

            return matchesSearch && matchesCategory && matchesStatus;
        });

    if (filteredProjects.length === 0) {
        projectList.textContent = "No matching projects found.";
        return;
    }

    filteredProjects.forEach(function (item) {
        const project = item.project;
        const index = item.index;

        const projectDiv = document.createElement("div");
        projectDiv.className = "project";

        const heading = document.createElement("h3");
        heading.textContent = project.name;

        const description = document.createElement("p");
        description.textContent = project.description;

        const category = document.createElement("p");
        category.textContent = "Category: " + project.category;

        const status = document.createElement("p");
        status.textContent = "Status: " + project.status;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", function () {
            editProject(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function () {
            deleteProject(index);
        });

        projectDiv.append(
            heading,
            description,
            category,
            status,
            editButton,
            deleteButton
        );

        projectList.appendChild(projectDiv);
    });
}

function editProject(index) {
    const project = projects[index];

    document.getElementById("projectName").value = project.name;
    document.getElementById("projectDescription").value = project.description;
    document.getElementById("projectCategory").value = project.category;
    document.getElementById("projectStatus").value = project.status;

    projects.splice(index, 1);
    displayProjects();
}

function deleteProject(index) {
    projects.splice(index, 1);
    displayProjects();
}
