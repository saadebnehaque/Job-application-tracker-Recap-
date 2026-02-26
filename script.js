const tabs = document.querySelectorAll('.tabBtn');
const totalCountElm = document.getElementById('totalCount');
const interviewCountElm = document.getElementById('interviewCount');
const rejectCountElm = document.getElementById('rejectedCount');
const cardContainer = document.getElementById('cardContainer');
const availableJobsText = document.getElementById('availableJobs');
const noJob = document.getElementById('noJob');

const openModalBtn = document.getElementById('openModal');
const closeModalBtn = document.getElementById('closeModal');
const modalOverlay = document.getElementById('modalOverlay');
const jobForm = document.getElementById('jobForm');

window.addEventListener('DOMContentLoaded', () => {
    const savedJobs = JSON.parse(localStorage.getItem('myJobs')) || [];
    savedJobs.forEach(job => renderJobCard(job));
    updateDashbord();
});

function renderJobCard(jobData) {
    const newCard = document.createElement('div');
    newCard.className = "card p-6 border rounded-lg flex justify-between border-[#F1F2F4] bg-white transition-all hover:shadow-sm";
    
    let statusHTML = `<button class="text-[#002C5C] bg-[#EEF4FF] py-2 px-3 rounded font-medium text-[14px] border border-[#EEF4FF]">Not Applied</button>`;
    
    if (jobData.status === 'interview') {
        statusHTML = `<button class="text-[#10B981] border bg-[#aef5b7] py-2 px-3 rounded font-medium text-[14px]">Interview</button>`;
    } else if (jobData.status === 'rejected') {
        statusHTML = `<button class="text-[#EF4444] border bg-[#f7c1c1] py-2 px-3 rounded font-medium text-[14px]">Rejected</button>`;
    }

    newCard.innerHTML = `
        <div class="space-y-5">
            <div class="space-y-1">
                <h3 class="font-semibold text-xl text-[#002C5C]">${jobData.company}</h3>
                <p class="text-[#64748B]">${jobData.title}</p>
            </div>
            <p class="text-[#64748B] text-[14px]">${jobData.location} • ${jobData.type} • ${jobData.salary}</p>
            <div class="space-y-2">
                <div class="status">${statusHTML}</div>
                <p class="text-[14px] text-[#323B49]">${jobData.desc}</p>
            </div>
            <div class="space-x-2">
                <button class="py-2 px-3 text-[#10B981] border rounded font-semibold text-[14px] hover:bg-[#10B981] hover:text-white transition-all">INTERVIEW</button>
                <button class="py-2 px-3 text-[#EF4444] border rounded font-semibold text-[14px] hover:bg-[#EF4444] hover:text-white transition-all">REJECTED</button>
            </div>
        </div>
        <div class="dltBtn p-2 border h-fit rounded-full bg-[#F8FAFC] border-[#F1F2F4] cursor-pointer hover:bg-red-50 transition-all">
            <img src="./Resources/delete.png" alt="Delete">
        </div>
    `;
    cardContainer.prepend(newCard);
}

tabs.forEach(tab => {
    tab.addEventListener('click', function () {
        tabs.forEach(btn => {
            btn.classList.remove('bg-[#3B82F6]', 'text-white');
            btn.classList.add('bg-white', 'text-[#64748B]', 'border', 'border-[#F1F2F4]');
        });
        this.classList.remove('bg-white', 'text-[#64748B]', 'border', 'border-[#F1F2F4]');
        this.classList.add('bg-[#3B82F6]', 'text-white');
        filtaring(this.innerText.toLowerCase());
    });
});

cardContainer.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    
    const companyName = card.querySelector('h3').innerText;
    const statusDiv = card.querySelector('.status');

    if (e.target.innerText.trim().toUpperCase() === 'INTERVIEW') {
        statusDiv.innerHTML = `<button class="text-[#10B981] border bg-[#aef5b7] py-2 px-3 rounded font-medium text-[14px]">Interview</button>`;
        updateStorageStatus(companyName, 'interview');
    }
    
    if (e.target.innerText.trim().toUpperCase() === 'REJECTED') {
        statusDiv.innerHTML = `<button class="text-[#EF4444] border bg-[#f7c1c1] py-2 px-3 rounded font-medium text-[14px]">Rejected</button>`;
        updateStorageStatus(companyName, 'rejected');
    }

    if (e.target.closest('.dltBtn')) {
        card.remove();
        let jobs = JSON.parse(localStorage.getItem('myJobs')) || [];
        jobs = jobs.filter(j => j.company !== companyName);
        localStorage.setItem('myJobs', JSON.stringify(jobs));
        updateDashbord();
    }
});

jobForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const job = {
        company: document.getElementById('companyName').value,
        title: document.getElementById('jobTitle').value,
        location: document.getElementById('jobLocation').value,
        type: document.getElementById('jobType').value,
        salary: document.getElementById('salary').value,
        desc: document.getElementById('jobDesc').value,
        status: 'not applied'
    };
    renderJobCard(job);
    const jobs = JSON.parse(localStorage.getItem('myJobs')) || [];
    jobs.push(job);
    localStorage.setItem('myJobs', JSON.stringify(jobs));
    updateDashbord();
    modalOverlay.classList.add('hidden');
    jobForm.reset();
});

function updateDashbord() {
    const cards = document.querySelectorAll('.card');
    let interviewCount = 0;
    let rejectCount = 0;
    cards.forEach(card => {
        const status = card.querySelector('.status').innerText.trim().toLowerCase();
        if (status === 'interview') interviewCount++;
        if (status === 'rejected') rejectCount++;
    });
    totalCountElm.innerText = cards.length;
    interviewCountElm.innerText = interviewCount;
    rejectCountElm.innerText = rejectCount;
    const activeTab = document.querySelector('.tabBtn.text-white');
    if (activeTab) filtaring(activeTab.innerText.trim().toLowerCase());
}

function filtaring(filtar) {
    const cards = document.querySelectorAll('.card');
    let count = 0;
    cards.forEach(card => {
        const status = card.querySelector('.status').innerText.toLowerCase();
        const isMatch = (filtar === 'all' || filtar === status);
        if (isMatch) {
            card.classList.remove('hidden');
            count++;
        } else {
            card.classList.add('hidden');
        }
    });
    noJob.classList.toggle('hidden', count !== 0);
    if (filtar === 'all') {
        availableJobsText.innerText = `${cards.length} jobs`;
    } else {
        availableJobsText.innerText = `${count} of ${cards.length} jobs`;
    }
}

function updateStorageStatus(company, newStatus) {
    let jobs = JSON.parse(localStorage.getItem('myJobs')) || [];
    jobs = jobs.map(j => {
        if (j.company === company) {
            return { ...j, status: newStatus };
        }
        return j;
    });
    localStorage.setItem('myJobs', JSON.stringify(jobs));
    updateDashbord();
}

openModalBtn.addEventListener('click', () => modalOverlay.classList.remove('hidden'));
closeModalBtn.addEventListener('click', () => modalOverlay.classList.add('hidden'));
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
});