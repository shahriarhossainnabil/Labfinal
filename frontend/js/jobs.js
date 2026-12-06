
const demoJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "ABC Company",
    description: "HTML, CSS, JavaScript required.",
    salary: 25000,
    deadline: "2027-01-30",
    status: "OPEN"
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "XYZ Company",
    description: "Node.js and Express knowledge required.",
    salary: 30000,
    deadline: "2027-02-15",
    status: "OPEN"
  }
];

let editingId = null;

const form = document.getElementById("jobForm");
const myJobs = document.getElementById("myJobs");
const publicJobs = document.getElementById("publicJobs");

function renderJobs() {
  if (myJobs) {
    myJobs.innerHTML = demoJobs.map(job => `
      <div class="job-card">
        <h3>${job.title}</h3>
        <p>${job.company}</p>
        <p>${job.description}</p>
        <p>Salary: ${job.salary}</p>
        <p>Deadline: ${job.deadline}</p>
        <p>Status: ${job.status}</p>
        ${job.status === "OPEN" ? `
          <button onclick="editJob(${job.id})">Edit</button>
          <button class="danger" onclick="closeJob(${job.id})">Close Job</button>
        ` : ""}
      </div>
    `).join("");
  }

  if (publicJobs) {
    const openJobs = demoJobs.filter(job =>
      job.status === "OPEN" && new Date(job.deadline) > new Date()
    );

    publicJobs.innerHTML = openJobs.length
      ? openJobs.map(job => `
        <div class="job-card">
          <h3>${job.title}</h3>
          <p>${job.company}</p>
          <p>${job.description}</p>
          <p>Salary: ${job.salary}</p>
          <p>Deadline: ${job.deadline}</p>
        </div>
      `).join("")
      : "<p>No available jobs.</p>";
  }
}

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const job = {
      title: document.getElementById("title").value,
      company: document.getElementById("company").value,
      description: document.getElementById("description").value,
      salary: Number(document.getElementById("salary").value),
      deadline: document.getElementById("deadline").value,
      status: "OPEN"
    };

    if (editingId !== null) {
      const oldJob = demoJobs.find(j => j.id === editingId);
      Object.assign(oldJob, job);
      editingId = null;
    } else {
      job.id = Date.now();
      demoJobs.push(job);
    }

    form.reset();
    document.getElementById("formHeading").textContent = "Post a New Job";
    document.getElementById("submitBtn").textContent = "Post Job";
    document.getElementById("cancelEdit").hidden = true;

    renderJobs();
    alert("Job saved successfully!");
  });
}

function editJob(id) {
  const job = demoJobs.find(j => j.id === id);
  if (!job) return;

  editingId = id;
  document.getElementById("title").value = job.title;
  document.getElementById("company").value = job.company;
  document.getElementById("description").value = job.description;
  document.getElementById("salary").value = job.salary;
  document.getElementById("deadline").value = job.deadline;

  document.getElementById("formHeading").textContent = "Edit Job";
  document.getElementById("submitBtn").textContent = "Update Job";
  document.getElementById("cancelEdit").hidden = false;
}

function closeJob(id) {
  const job = demoJobs.find(j => j.id === id);
  if (job && confirm("Close this job?")) {
    job.status = "CLOSED";
    renderJobs();
  }
}

const cancelEdit = document.getElementById("cancelEdit");

if (cancelEdit) {
  cancelEdit.addEventListener("click", () => {
    form.reset();
    editingId = null;
    document.getElementById("formHeading").textContent = "Post a New Job";
    document.getElementById("submitBtn").textContent = "Post Job";
    cancelEdit.hidden = true;
  });
}

renderJobs();
