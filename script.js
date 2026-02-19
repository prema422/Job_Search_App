const jobsData = [
    {title:"Frontend Developer", company:"TechSoft", location:"Hyderabad", type:"Full-Time", salary:"₹8-12 LPA"},
    {title:"Backend Developer", company:"CodeWorks", location:"Bangalore", type:"Full-Time", salary:"₹10-15 LPA"},
    {title:"UI/UX Designer", company:"DesignPro", location:"Chennai", type:"Remote", salary:"₹6-10 LPA"},
    {title:"React Developer", company:"InnovateX", location:"Hyderabad", type:"Contract", salary:"₹7-11 LPA"},
    {title:"Full Stack Developer", company:"NextGen IT", location:"Pune", type:"Full-Time", salary:"₹12-18 LPA"},
    {title:"DevOps Engineer", company:"CloudTech", location:"Mumbai", type:"Full-Time", salary:"₹14-20 LPA"},
    {title:"Data Scientist", company:"DataMinds", location:"Bangalore", type:"Remote", salary:"₹15-22 LPA"},
    {title:"Product Manager", company:"StartupHub", location:"Delhi", type:"Full-Time", salary:"₹18-25 LPA"}
];

const jobsContainer = document.getElementById("jobsContainer");
let currentFilter = 'all';

function updateStats(){
    document.getElementById('jobCount').textContent = jobsData.length;
    document.getElementById('companyCount').textContent = new Set(jobsData.map(j => j.company)).size;
}

function renderJobs(filteredJobs){
    jobsContainer.innerHTML = "";
    if(filteredJobs.length === 0){
        jobsContainer.innerHTML = '<div style="text-align:center;color:#fff;font-size:1.2rem;padding:40px;">No jobs found. Try different filters.</div>';
        return;
    }

    filteredJobs.forEach((job, index) => {
        const card = document.createElement("div");
        card.className = "job-card";
        card.style.animationDelay = `${index * 0.1}s`;
        const typeClass = `type-${job.type.toLowerCase().replace(/[^a-z]/g, '-')}`;
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> 📍 ${job.location}</p>
            <p><strong>Salary:</strong> 💰 ${job.salary}</p>
            <span class="job-type ${typeClass}">${job.type}</span>
            <button class="apply-btn" onclick="applyJob('${job.title}', '${job.company}')">Apply Now →</button>
        `;
        jobsContainer.appendChild(card);
    });
}

function searchJobs(){
    const keyword = document.getElementById("keyword").value.toLowerCase();
    const location = document.getElementById("location").value.toLowerCase();

    let filtered = jobsData.filter(job =>
        job.title.toLowerCase().includes(keyword) &&
        job.location.toLowerCase().includes(location)
    );

    if(currentFilter !== 'all'){
        filtered = filtered.filter(job => job.type === currentFilter);
    }

    renderJobs(filtered);
}

function filterByType(type){
    currentFilter = type;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const keyword = document.getElementById("keyword").value.toLowerCase();
    const location = document.getElementById("location").value.toLowerCase();
    
    let filtered = jobsData.filter(job =>
        job.title.toLowerCase().includes(keyword) &&
        job.location.toLowerCase().includes(location)
    );
    
    if(type !== 'all'){
        filtered = filtered.filter(job => job.type === type);
    }
    
    renderJobs(filtered);
}

function applyJob(title, company){
    alert(`🎉 Application submitted for ${title} at ${company}!\n\nWe'll contact you soon.`);
}

document.getElementById('keyword').addEventListener('keypress', (e) => {
    if(e.key === 'Enter') searchJobs();
});

document.getElementById('location').addEventListener('keypress', (e) => {
    if(e.key === 'Enter') searchJobs();
});

updateStats();
renderJobs(jobsData);
