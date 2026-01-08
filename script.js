// Jobs array with multiple categories
const jobs = [
  { title: "Frontend Developer", type: "Remote", company: "TechCorp", category: "Web Development" },
  { title: "Backend Developer", type: "Onsite", company: "CodeBase", category: "Web Development" },
  { title: "Fullstack Developer", type: "Hybrid", company: "DevSolutions", category: "Web Development" },
  { title: "React Developer", type: "Remote", company: "Reactify", category: "Web Development" },
  { title: "Angular Developer", type: "Onsite", company: "NgTech", category: "Web Development" },
  { title: "Cyber Security Analyst", type: "Remote", company: "SecureIT", category: "Cyber Security" },
  { title: "Penetration Tester", type: "Onsite", company: "HackSafe", category: "Cyber Security" },
  { title: "Network Security Engineer", type: "Hybrid", company: "NetSecure", category: "Cyber Security" },
  { title: "Security Consultant", type: "Remote", company: "InfoSecPro", category: "Cyber Security" },
  { title: "Project Manager", type: "Onsite", company: "ManageIt", category: "Project Management" },
  { title: "Scrum Master", type: "Hybrid", company: "AgileWorks", category: "Project Management" },
  { title: "Program Manager", type: "Remote", company: "GlobalProjects", category: "Project Management" },
  { title: "Data Analyst", type: "Remote", company: "DataX", category: "Data Science" },
  { title: "Data Scientist", type: "Hybrid", company: "AI Labs", category: "Data Science" },
  { title: "ML Engineer", type: "Remote", company: "MLTech", category: "Data Science" },
  { title: "Marketing Specialist", type: "Hybrid", company: "BrandBoost", category: "Marketing" },
  { title: "SEO Expert", type: "Remote", company: "SearchMax", category: "Marketing" },
  { title: "Content Strategist", type: "Onsite", company: "ContentPro", category: "Marketing" },
  { title: "HR Manager", type: "Onsite", company: "PeopleOps", category: "HR & Admin" },
  { title: "Recruitment Specialist", type: "Hybrid", company: "TalentHub", category: "HR & Admin" },
  { title: "Office Manager", type: "Onsite", company: "OfficeWorks", category: "HR & Admin" },
  { title: "QA Engineer", type: "Remote", company: "QualityWorks", category: "QA & Testing" },
  { title: "Automation Tester", type: "Hybrid", company: "TestAutomation", category: "QA & Testing" },
  { title: "Manual Tester", type: "Onsite", company: "Testers Inc", category: "QA & Testing" }
];

// DOM Elements
const jobsContainer = document.getElementById("jobsContainer");
const searchInput = document.getElementById("jobSearchInput");
const filterInput = document.getElementById("jobFilterInput");

// Render jobs dynamically
function renderJobs(list) {
  if(!jobsContainer) return;
  jobsContainer.innerHTML = "";
  if(list.length === 0){
    jobsContainer.innerHTML = `<p class="text-muted">No jobs found.</p>`;
    return;
  }
  list.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.classList.add("col-md-4", "mb-3");
    jobCard.innerHTML = `
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h5 class="card-title">${job.title}</h5>
          <p class="card-text"><strong>Company:</strong> ${job.company}</p>
          <p class="card-text"><strong>Type:</strong> ${job.type}</p>
          <p class="card-text"><strong>Category:</strong> ${job.category}</p>
          <a href="#" class="btn btn-primary">Apply Now</a>
        </div>
      </div>
    `;
    jobsContainer.appendChild(jobCard);
  });
}

// Initial render
renderJobs(jobs);

// Search & Filter functionality
if(searchInput && filterInput){
  function filterJobs() {
    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterInput.value;

    const filtered = jobs.filter(job => {
      const matchesTitle = job.title.toLowerCase().includes(searchValue);
      const matchesType = filterValue === "" || job.type === filterValue;
      return matchesTitle && matchesType;
    });

    renderJobs(filtered);
  }

  searchInput.addEventListener("input", filterJobs);
  filterInput.addEventListener("change", filterJobs);
}


// const jobsContainer = document.getElementById("jobsContainer");
// const searchInput = document.getElementById("jobSearchInput");
// const filterInput = document.getElementById("jobFilterInput");

// function renderJobs(list) {
//   if(!jobsContainer) return;
//   jobsContainer.innerHTML = "";
//   if(list.length === 0){
//     jobsContainer.innerHTML = `<p class="text-muted">No jobs found.</p>`;
//     return;
//   }

function filterJobs() {
  const searchValue = searchInput.value.toLowerCase();
  const filterValue = filterInput.value;

  const filtered = jobs.filter(job => {
    const matchesTitle = job.title.toLowerCase().includes(searchValue);
    const matchesType = filterValue === "" || job.type === filterValue;
    return matchesTitle && matchesType;
  });

  renderJobs(filtered);
}


function renderJobs(list) {
  if(!jobsContainer) return;
  jobsContainer.innerHTML = "";
  if(list.length === 0){
    jobsContainer.innerHTML = `<p class="text-muted">No jobs found.</p>`;
    return;
  }
  list.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.classList.add("col-md-4", "mb-3");
    jobCard.innerHTML = `
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${job.title}</h5>
          <p class="card-text"><strong>Company:</strong> ${job.company}</p>
          <p class="card-text"><strong>Type:</strong> ${job.type}</p>
          <p class="card-text"><strong>Category:</strong> ${job.category}</p>
          <a href="#" class="btn btn-primary">Apply Now</a>
        </div>
      </div>
    `;
    jobsContainer.appendChild(jobCard);
  });
}

  
//   list.forEach(job => {
//     const jobCard = document.createElement("div");
//     jobCard.classList.add("col-md-4", "mb-3");
//     jobCard.innerHTML = `
//       <div class="card h-100">
//         <div class="card-body">
//           <h5 class="card-title">${job.title}</h5>
//           <p class="card-text"><strong>Company:</strong> ${job.company}</p>
//           <p class="card-text"><strong>Type:</strong> ${job.type}</p>
//           <a href="#" class="btn btn-primary">Apply Now</a>
//         </div>
//       </div>
//     `;
//     jobsContainer.appendChild(jobCard);
//   });
// }

renderJobs(jobs);

if(searchInput && filterInput){
  function filterJobs() {
    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterInput.value;

    const filtered = jobs.filter(job => {
      const matchesTitle = job.title.toLowerCase().includes(searchValue);
      const matchesType = filterValue === "" || job.type === filterValue;
      return matchesTitle && matchesType;
    });

    renderJobs(filtered);
  }

  searchInput.addEventListener("input", filterJobs);
  filterInput.addEventListener("change", filterJobs);
}

// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if(contactForm){
  contactForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || subject === "" || !email.includes("@")){
      formFeedback.innerHTML = `<div class="alert alert-danger">Please fill all fields correctly.</div>`;
      return;
    }

    formFeedback.innerHTML = `<div class="alert alert-success">Message Sent Successfully!</div>`;
    contactForm.reset();
  });
}
document.addEventListener("DOMContentLoaded", function() {
  // 1️⃣ Jobs array
  const jobs = [
    { title: "Frontend Developer", type: "Remote", company: "TechCorp", category: "Web Development" },
    { title: "Backend Developer", type: "Onsite", company: "CodeBase", category: "Web Development" },
    { title: "Fullstack Developer", type: "Hybrid", company: "DevSolutions", category: "Web Development" },
    { title: "React Developer", type: "Remote", company: "Reactify", category: "Web Development" },
    { title: "Angular Developer", type: "Onsite", company: "NgTech", category: "Web Development" },
    
    { title: "Data Analyst", type: "Remote", company: "DataX", category: "Data Science" },
    { title: "Data Scientist", type: "Hybrid", company: "AI Labs", category: "Data Science" },
    { title: "ML Engineer", type: "Remote", company: "MLTech", category: "Data Science" },

    { title: "Cyber Security Analyst", type: "Remote", company: "SecureIT", category: "Cyber Security" },
    { title: "Penetration Tester", type: "Onsite", company: "HackSafe", category: "Cyber Security" },
    { title: "Network Security Engineer", type: "Hybrid", company: "NetSecure", category: "Cyber Security" },
    
    { title: "Marketing Specialist", type: "Hybrid", company: "BrandBoost", category: "Marketing" },
    { title: "SEO Expert", type: "Remote", company: "SearchMax", category: "Marketing" },
    { title: "Content Strategist", type: "Onsite", company: "ContentPro", category: "Marketing" }
  ];

  const jobsContainer = document.getElementById("jobsContainer");
  const searchInput = document.getElementById("jobSearchInput");
  const filterInput = document.getElementById("jobFilterInput");

  // 2️⃣ Get category from URL
  const categoryFromURL = new URLSearchParams(window.location.search).get("category");

  // 3️⃣ Render jobs dynamically
  function renderJobs(list) {
    jobsContainer.innerHTML = "";
    if(list.length === 0){
      jobsContainer.innerHTML = `<p class="text-muted">No jobs found in this category.</p>`;
      return;
    }
    list.forEach(job => {
      const jobCard = document.createElement("div");
      jobCard.classList.add("col-md-4", "mb-3");
      jobCard.innerHTML = `
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${job.title}</h5>
            <p class="card-text"><strong>Company:</strong> ${job.company}</p>
            <p class="card-text"><strong>Type:</strong> ${job.type}</p>
            <p class="card-text"><strong>Category:</strong> ${job.category}</p>
            <a href="#" class="btn btn-primary">Apply Now</a>
          </div>
        </div>
      `;
      jobsContainer.appendChild(jobCard);
    });
  }

  // 4️⃣ Filter by URL category + search + type
  function filterJobs() {
    const searchValue = searchInput.value.toLowerCase();
    const filterValue = filterInput.value;

    const filtered = jobs.filter(job => {
      const matchesCategory = categoryFromURL ? job.category === categoryFromURL : true;
      const matchesTitle = job.title.toLowerCase().includes(searchValue);
      const matchesType = filterValue === "" || job.type === filterValue;
      return matchesCategory && matchesTitle && matchesType;
    });

    renderJobs(filtered);
  }

  // Initial render
  filterJobs();

  // Add search & filter listeners
  searchInput.addEventListener("input", filterJobs);
  filterInput.addEventListener("change", filterJobs);
});


