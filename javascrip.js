let activeTab = "all";

let jobs = [
  { id: 1, company: "Mobile First Corp", role: "React Native Developer", location: "Remote", type: "Full-time", salary: "$130k – $175k", status: "all" },
  { id: 2, company: "WebFlow Agency", role: "Web Designer & Developer", location: "Los Angeles, CA", type: "Part-time", salary: "$80k – $120k", status: "all" },
  { id: 3, company: "DataViz Solutions", role: "Data Visualization Specialist", location: "Boston, MA", type: "Full-time", salary: "$125k – $165k", status: "all" },
  { id: 4, company: "CloudFirst Inc", role: "Backend Developer", location: "Seattle, WA", type: "Full-time", salary: "$140k – $190k", status: "all" },
  { id: 5, company: "Innovation Labs", role: "UI/UX Engineer", location: "Austin, TX", type: "Full-time", salary: "$110k – $160k", status: "all" },
  { id: 6, company: "MegaCorp Solutions", role: "JavaScript Developer", location: "New York, NY", type: "Full-time", salary: "$130k – $170k", status: "all" },
  { id: 7, company: "StartupXYZ", role: "Full Stack Engineer", location: "Remote", type: "Full-time", salary: "$120k – $160k", status: "all" },
  { id: 8, company: "TechCorp Industries", role: "Senior Frontend Developer", location: "San Francisco, CA", type: "Full-time", salary: "$130k – $175k", status: "all" }
];

const tabs = document.querySelectorAll(".tab");
const jobsContainer = document.getElementById("jobsContainer");
const emptyState = document.getElementById("emptyState");
const interviewstatus = document.getElementById("interviewStatus");

tabs.forEach(tab => {
  tab.onclick = () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    activeTab = tab.dataset.tab;
    render();
  };
});
function getStatusColor(status) {
  if (status === "Applied") return "text-blue-600";
  if (status === "Interview") return "text-yellow-600";
  if (status === "Offer") return "text-green-600";
  return "text-red-600";
  
}

function updateStatus(id, status) {
  jobs = jobs.map(job =>
    job.id === id ? { ...job, status } : job
  );
  activeTab = status;
  render();
}

function deleteJob(id) {
  jobs = jobs.filter(job => job.id !== id);
  render();
}

function render() {
  const filtered = activeTab === "all"
    ? jobs
    : jobs.filter(j => j.status === activeTab);

  document.getElementById("totalCount").innerText = jobs.length;
  document.getElementById("interviewCount").innerText =
    jobs.filter(j => j.status === "interview").length;
  document.getElementById("rejectedCount").innerText =
    jobs.filter(j => j.status === "rejected").length;

  document.getElementById("sectionCount").innerText =
    `${filtered.length} jobs`;

  jobsContainer.innerHTML = "";

  if (!filtered.length) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach(job => {
    jobsContainer.innerHTML += `
      <div class="bg-white border rounded-lg p-4">
        <h3 class="font-semibold">${job.company}</h3>
        <p class="text-sm text-slate-600">${job.role}</p>
        <p class="text-xs text-slate-500 mt-1">
          ${job.location} • ${job.type} • ${job.salary}
        </p>
        <p class="text-sm ${getStatusColor(job.status)}">
            ${job.company} • ${job.status}
       </p>
        <div class="flex gap-2 mt-4">
          <button onclick="updateStatus(${job.id}, 'interview')" class="px-3 py-1 text-xs border rounded text-green-600">
            Interview
          </button>
          <button onclick="updateStatus(${job.id}, 'rejected')" class="px-3 py-1 text-xs border rounded text-red-600">
            Rejected
          </button>
          <button onclick="deleteJob(${job.id})" class="ml-auto text-xs text-slate-500">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    `;
  });
}

render();