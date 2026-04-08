let courses=[];

function addCourse(){

let name=document.getElementById("courseName").value;
let hours=document.getElementById("hours").value;

if(name==""||hours==""){
alert("Enter all data");
return;
}

courses.push({name,hours});

render();

}

function render(){

let table=document.getElementById("table");

table.innerHTML=`
<tr>
<th>Course</th>
<th>Hours</th>
<th>Actions</th>
</tr>
`;

courses.forEach((c,i)=>{

table.innerHTML+=`
<tr>
<td>${c.name}</td>
<td>${c.hours}</td>

<td>

<button class="edit" onclick="editCourse(${i})">Edit</button>

<button class="delete" onclick="deleteCourse(${i})">Delete</button>

</td>

</tr>
`;

});

}

function deleteCourse(i){

courses.splice(i,1);

render();

}

function editCourse(i){

let name=prompt("Edit name",courses[i].name);
let hours=prompt("Edit hours",courses[i].hours);

courses[i].name=name;
courses[i].hours=hours;

render();

}
function generateWeeklyPlan() {
    const courses = JSON.parse(localStorage.getItem("courses")) || [];
    const deadlines = JSON.parse(localStorage.getItem("deadlines")) || [];
    const availability = JSON.parse(localStorage.getItem("availability")) || {};

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

    let plan = {};

    // ترتيب المواد حسب أقرب deadline
    deadlines.sort((a, b) => new Date(a.date) - new Date(b.date));

    // ربط كل deadline بالمادة
    let tasks = deadlines.map(d => {
        return {
            course: d.course,
            date: d.date
        };
    });

    let taskIndex = 0;

    // توزيع المهام على الأيام المتاحة
    days.forEach(day => {
        plan[day] = [];

        if (availability[day]) {
            let slots = availability[day]; // عدد الساعات المتاحة

            for (let i = 0; i < slots; i++) {
                if (tasks[taskIndex]) {
                    plan[day].push(tasks[taskIndex].course + " (1h)");
                    taskIndex++;
                }
            }
        }
    });

    displayPlan(plan);
}








function displayPlan(plan) {
    const container = document.getElementById("weeklyPlan");
    container.innerHTML = "";

    for (let day in plan) {
        let dayDiv = document.createElement("div");
        dayDiv.style.marginBottom = "10px";

        let title = document.createElement("h4");
        title.innerText = day;

        dayDiv.appendChild(title);

        if (plan[day].length === 0) {
            dayDiv.innerHTML += "<p>Free</p>";
        } else {
            let ul = document.createElement("ul");

            plan[day].forEach(task => {
                let li = document.createElement("li");
                li.innerText = task;
                ul.appendChild(li);
            });

            dayDiv.appendChild(ul);
        }

        container.appendChild(dayDiv);
    }
}