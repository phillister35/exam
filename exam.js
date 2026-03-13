/*bài 1*/
function checkBorrowRequest(deviceName, quantity, availableStock) {
  if (quantity > availableStock)
    console.log(` Access denied: not enough device ${deviceName}`);
  else if (quantity <= 0) console.log("Access denied: invalid request!");
  else {
    console.log(`Access granted: borrowed ${quantity} ${deviceName}.`);
  }
}
checkBorrowRequest("Arduino", 5, 2);
checkBorrowRequest("Sensor", -1, 10);
checkBorrowRequest("Raspberry Pi", 2, 5);

/*bài 2*/
const workHours = [2, 4, 0, 5, 3, 6, 2];
let total = 0;
for (let i = 0; i < workHours.length; i++) {
  total += workHours[i];
  if (workHours[i] >= 5) {
    console.log(`Day ${i + 1} was very productive!`);
  }
    }
    console.log("Total working hours:", total);

/*bài 3*/
const projects = [
    { id: 1, name: "smart home", status: "completed" },
    { id: 2, name: "auto watering", status: "in-progress"},
    { id: 3, name: "weather station", status: "planned" },
    { id: 4, name: "leetcode clone platform", status: "in-progress"},
    { id: 5, name: "excode landing page", status: "completed"},
    { id: 6, name: "custom mechanical keyboard", status: "planned"},
    { id: 7, name: "ai face recognition", status: "in-progress" },
    { id: 8, name: "smart traffic light", status: "completed"},
];
const upperProjects = projects.map((project) => {
    return {
        ...project,
        name: project.name.toUpperCase(),
        status: project.status.toUpperCase()
    }
});
    console.log(upperProjects)

const filterProjects = projects.filter((project) => {
    return project.status === "in-progress"
})
    console.log(filterProjects)

/*bài 4*/
const examResults = [
    { skill: "Git/GitHub", score: 8.0 },
    { skill: "HTML/CSS", score: 9.0 },
    { skill: "JavaScript", score: 7.5 },
    { skill: "ReactJS", score: 8.5 },
    { skill: "NodeJS", score: 7.0 },
    { skill: "Docker", score: 6.5 },
    { skill: "Python", score: 8.0 },
    { skill: "Machine Learning", score: 7.5 }
];
const targetSkills = ["Git/GitHub", "HTML/CSS", "JavaScript"]
    const selectedSkills = examResults.filter(project => 
    targetSkills.includes(project.skill)
)
const avgScore = ( selectedSkills.reduce((sum, project) =>
    sum + project.score,0) / selectedSkills.length).toFixed(1)
    console.log(avgScore)

/*bài 5*/
const candidates = [
 { name: "An", skills: ["C++", "Python"], role: "AI" },
 { name: "Bình", skills: ["HTML", "CSS", "JavaScript"], role: "Frontend" },
 { name: "Châu", skills: ["NodeJS", "MongoDB"], role: "Backend" },
 { name: "Dung", skills: ["Python", "TensorFlow"], role: "AI" },
 { name: "Trung", skills: ["HTML", "CSS", "ReactJS"], role: "Frontend" },
 { name: "Thơ", skills: ["NodeJS", "Express", "Docker"], role: "Backend" },
 { name: "Hi", skills: ["Figma", "UI/UX"], role: "Design" },
 { name: "Linh", skills: ["Python", "Pandas", "Scikit-Learn"], role: "Data Science" }
];
const greetings = candidates
    .filter(candidate => candidate.role === "Frontend" || candidate.role === "Backend")
    .map(candidate => `What's up ${candidate.name}, welcome to the web team!`)
    console.log(greetings)