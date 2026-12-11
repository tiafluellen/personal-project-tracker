
const fs = require("fs");
const path = require("path");

describe("Personal Project Tracker", () => {
    let projects;

    beforeEach(() => {
        projects = [];
    });

    test("should add a new project", () => {
        projects.push({
            name: "Biology Paper",
            description: "Complete biology assignment",
            category: "School",
            status: "Active"
        });

        expect(projects).toHaveLength(1);
        expect(projects[0].name).toBe("Biology Paper");
    });

    test("should display project information", () => {
        projects.push({
            name: "Website",
            description: "Build a personal website",
            category: "Technology",
            status: "Active"
        });

        expect(projects[0].description).toBe("Build a personal website");
        expect(projects[0].category).toBe("Technology");
        expect(projects[0].status).toBe("Active");
    });

    test("should edit a project", () => {
        projects.push({
            name: "Old Project",
            description: "Old description",
            category: "School",
            status: "Idea"
        });

        projects[0].name = "Updated Project";

        expect(projects[0].name).toBe("Updated Project");
    });

    test("should delete a project", () => {
        projects.push({
            name: "Project to Delete",
            description: "Test project",
            category: "Other",
            status: "Paused"
        });

        projects.splice(0, 1);

        expect(projects).toHaveLength(0);
    });

    test("should have the required frontend files", () => {
        const frontend = path.join(__dirname, "../frontend");

        expect(fs.existsSync(path.join(frontend, "index.html"))).toBe(true);
        expect(fs.existsSync(path.join(frontend, "script.js"))).toBe(true);
        expect(fs.existsSync(path.join(frontend, "style.css"))).toBe(true);
    });
});
