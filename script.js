const tabs = document.querySelectorAll('.tabBtn');
const totalCountElm = document.getElementById('totalCount');
const interviewCountElm = document.getElementById('interviewCount');
const rejectCountElm = document.getElementById('rejectedCount');
const cardContainer = document.getElementById('cardContainer');
const availableJobsText = document.getElementById('availableJobs');
const noJob = document.getElementById('noJob');

tabs.forEach(tab => {
    tab.addEventListener('click', function () {
        tabs.forEach(btn => {
            btn.classList.remove('bg-[#3B82F6]', 'text-white')
            btn.classList.add('bg-white', 'text-[#64748B]', 'border', 'border-[#F1F2F4]')
        })
        this.classList.remove('bg-white', 'text-[#64748B]', 'border', 'border-[#F1F2F4]')
        this.classList.add('bg-[#3B82F6]', 'text-white')
        filtaring(this.innerText.toLowerCase())
    })

})

cardContainer.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    const status = card.querySelector('.status');

    if (e.target.innerText.trim().toLowerCase() === 'interview') {
        status.innerHTML = `<button class="statusGreen text-[#10B981] border bg-[#aef5b7] py-2 px-3 rounded font-medium text-[14px]">Interview</button>`;
        updateDashbord()
    }
    if (e.target.innerText.trim().toLowerCase() === 'rejected') {
        status.innerHTML = ` <button class="statusRed text-[#EF4444] border bg-[#f7c1c1] py-2 px-3 rounded font-medium text-[14px]">Rejected</button>`;
        updateDashbord()
    }
    if (e.target.closest('.dltBtn')) {
        card.remove();
        updateDashbord()
    }
})


function updateDashbord() {
    const cards = document.querySelectorAll('.card');
    let interviewCount = 0;
    let rejectCount = 0;
    cards.forEach(card => {
        const status = card.querySelector('.status').innerText.trim().toLowerCase();
        if (status === 'interview') interviewCount++;
        if (status === 'rejected') rejectCount++;

    })
    totalCountElm.innerText = cards.length;
    interviewCountElm.innerText = interviewCount;
    rejectCountElm.innerText = rejectCount;

    const activeTab = document.querySelector('.tabBtn.text-white');
    let activeTabName = 'all';
    if (activeTab) {
        activeTabName = activeTab.innerText.trim().toLowerCase();
    }
    filtaring(activeTabName);
}


function filtaring(filtar) {
    const cards = document.querySelectorAll('.card');
    let count = 0;

    cards.forEach(card => {
        const status = card.querySelector('.status').innerText.toLowerCase();
        const show = (filtar === 'all' || filtar === status);
        if (show) {
            card.classList.remove('hidden');
            count++;
        } else { card.classList.add('hidden'); }
    })


    if (count === 0) {
        noJob.classList.remove('hidden');
    } else {
        noJob.classList.add('hidden');
    }



   if(filtar==='interview'){
    availableJobsText.innerText=`${count} of ${cards.length} jobs`;
   } else if ( filtar==='rejected'){
   availableJobsText.innerText=`${count} of ${cards.length} jobs`;
   }else{
   availableJobsText.innerText=`${cards.length} jobs`
   }
}



updateDashbord()