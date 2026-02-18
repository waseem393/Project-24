const jobs = [
  { id: 1, title: "Frontend Developer", company: "TechCorp", location: "Remote", type: "Full-Time" },
  { id: 2, title: "Backend Developer", company: "CodeBase", location: "New York", type: "Full-Time" },
  { id: 3, title: "UI/UX Designer", company: "Designify", location: "London", type: "Part-Time" },
  { id: 4, title: "Software Intern", company: "InnovateX", location: "Remote", type: "Internship" }
];

let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

function renderJobs(jobList) {
  const container = document.getElementById("jobContainer");
  container.innerHTML = "";

  jobList.forEach(job => {
    container.innerHTML += `
      <div class="job-card">
        <div class="job-title">${job.title}</div>
        <div class="job-info">${job.company}</div>
        <div class="job-info">${job.location} • ${job.type}</div>
        <button onclick="saveJob(${job.id})">Save</button>
        <button onclick="applyJob('${job.title}')">Apply</button>
      </div>
    `;
  });
}

function filterJobs() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const location = document.getElementById("locationFilter").value;
  const type = document.getElementById("typeFilter").value;

  const filtered = jobs.filter(job => {
    return (
      job.title.toLowerCase().includes(search) &&
      (location === "" || job.location === location) &&
      (type === "" || job.type === type)
    );
  });

  renderJobs(filtered);
}

function saveJob(id) {
  const job = jobs.find(j => j.id === id);
  if (!savedJobs.some(j => j.id === id)) {
    savedJobs.push(job);
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
    renderSavedJobs();
  }
}

function renderSavedJobs() {
  const container = document.getElementById("savedJobs");
  container.innerHTML = "";

  savedJobs.forEach(job => {
    container.innerHTML += `
      <div class="job-card">
        <div class="job-title">${job.title}</div>
        <div class="job-info">${job.company}</div>
        <div class="job-info">${job.location} • ${job.type}</div>
      </div>
    `;
  });
}

function applyJob(title) {
  alert("Application submitted for " + title + " 🚀");
}

renderJobs(jobs);
renderSavedJobs();
