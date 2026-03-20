// The talk data will be injected here by the build script.
const talks = [];

document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('scheduleContainer');
    const searchInput = document.getElementById('searchInput');

    const renderSchedule = (filter = '') => {
        scheduleContainer.innerHTML = '';
        let currentTime = new Date();
        currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

        const formatTime = (date) => {
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        };
        
        let talkCounter = 0;

        talks.forEach((talk, index) => {
            if (talkCounter === 3) {
                // Add lunch break after the 3rd talk
                const lunchStartTime = new Date(currentTime.getTime());
                currentTime.setHours(currentTime.getHours() + 1);
                const lunchEndTime = new Date(currentTime.getTime());

                const breakItem = document.createElement('div');
                breakItem.className = 'schedule-item break';
                breakItem.innerHTML = `
                    <div class="item-time">${formatTime(lunchStartTime)} - ${formatTime(lunchEndTime)}</div>
                    <div>Lunch Break</div>
                `;
                scheduleContainer.appendChild(breakItem);
                
                // 10 minute transition after lunch
                currentTime.setMinutes(currentTime.getMinutes() + 10);
            }

            const talkStartTime = new Date(currentTime.getTime());
            currentTime.setMinutes(currentTime.getMinutes() + talk.duration);
            const talkEndTime = new Date(currentTime.getTime());

            const talkItem = document.createElement('div');
            talkItem.className = 'schedule-item';
            talkItem.dataset.categories = talk.categories.join(',').toLowerCase();

            const categoriesHTML = talk.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('');
            
            talkItem.innerHTML = `
                <div class="item-time">${formatTime(talkStartTime)} - ${formatTime(talkEndTime)}</div>
                <div class="item-title">${talk.title}</div>
                <div class="item-speakers">By: ${talk.speakers.join(', ')}</div>
                <div class="item-description">${talk.description}</div>
                <div class="item-categories">${categoriesHTML}</div>
            `;

            const lowerCaseFilter = filter.toLowerCase();
            const matchesFilter = lowerCaseFilter === '' || talk.categories.some(cat => cat.toLowerCase().includes(lowerCaseFilter));

            if (!matchesFilter) {
                talkItem.classList.add('hidden');
            }

            scheduleContainer.appendChild(talkItem);
            
            // Add 10 minute transition after the talk, but not for the last one
            if (index < talks.length - 1) {
                currentTime.setMinutes(currentTime.getMinutes() + 10);
            }
            talkCounter++;
        });
    };

    searchInput.addEventListener('input', (e) => {
        renderSchedule(e.target.value);
    });

    // Initial render
    renderSchedule();
});
