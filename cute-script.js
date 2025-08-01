// Cute Apology Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
    }

    // Calendar Functionality
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    function generateCalendar(month, year) {
        const calendarDates = document.getElementById('calendarDates');
        const currentMonthElement = document.getElementById('currentMonth');
        
        if (!calendarDates || !currentMonthElement) return;

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startingDay = firstDay.getDay();
        const monthLength = lastDay.getDate();

        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        currentMonthElement.textContent = `${monthNames[month]} ${year}`;
        calendarDates.innerHTML = '';

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDay; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-date empty';
            calendarDates.appendChild(emptyCell);
        }

        // Add cells for each day of the month
        for (let day = 1; day <= monthLength; day++) {
            const dateCell = document.createElement('div');
            dateCell.className = 'calendar-date';
            dateCell.textContent = day;
            
            // Check if this date has memories
            const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const hasMemories = checkForMemories(dateString);
            
            if (hasMemories) {
                dateCell.classList.add('has-memory');
            }

            // Add click event for date selection
            dateCell.addEventListener('click', () => {
                selectDate(dateString);
            });

            calendarDates.appendChild(dateCell);
        }
    }

    function checkForMemories(dateString) {
        const memories = JSON.parse(localStorage.getItem('memories') || '[]');
        return memories.some(memory => memory.date === dateString);
    }

    function selectDate(dateString) {
        const memories = JSON.parse(localStorage.getItem('memories') || '[]');
        const dateMemories = memories.filter(memory => memory.date === dateString);
        
        if (dateMemories.length > 0) {
            displayMemories(dateString, dateMemories);
        } else {
            // Show add memory form for this date
            showAddMemoryForm(dateString);
        }
    }

    function displayMemories(dateString, memories) {
        const selectedMemories = document.getElementById('selectedMemories');
        const selectedDate = document.getElementById('selectedDate');
        const memoriesGrid = document.getElementById('memoriesGrid');
        
        if (!selectedMemories || !selectedDate || !memoriesGrid) return;

        const date = new Date(dateString);
        selectedDate.textContent = date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });

        memoriesGrid.innerHTML = '';
        
        memories.forEach(memory => {
            const memoryCard = createMemoryCard(memory);
            memoriesGrid.appendChild(memoryCard);
        });

        selectedMemories.style.display = 'block';
        
        // Scroll to memories section
        selectedMemories.scrollIntoView({ behavior: 'smooth' });
    }

    function createMemoryCard(memory) {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.innerHTML = `
            <div class="memory-photos">
                ${memory.photos.map(photo => `
                    <div class="memory-photo">
                        <img src="${photo}" alt="Memory photo">
                    </div>
                `).join('')}
            </div>
            <div class="memory-info">
                <div class="memory-title">${memory.title}</div>
                <div class="memory-description">${memory.description}</div>
                <div class="memory-date">${new Date(memory.date).toLocaleDateString()}</div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            showMemoryModal(memory);
        });
        
        return card;
    }

    function showAddMemoryForm(dateString) {
        const memoryDate = document.getElementById('memoryDate');
        if (memoryDate) {
            memoryDate.value = dateString;
            // Scroll to add memory section
            document.querySelector('.add-memory-section').scrollIntoView({ behavior: 'smooth' });
        }
    }

    function showMemoryModal(memory) {
        const modal = document.getElementById('memoryModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalPhotos = document.getElementById('modalPhotos');
        const modalDescription = document.getElementById('modalDescription');
        const modalDate = document.getElementById('modalDate');
        
        if (!modal || !modalTitle || !modalPhotos || !modalDescription || !modalDate) return;

        modalTitle.textContent = memory.title;
        modalDescription.textContent = memory.description;
        modalDate.textContent = new Date(memory.date).toLocaleDateString();
        
        modalPhotos.innerHTML = memory.photos.map(photo => `
            <img src="${photo}" alt="Memory photo" style="width: 100%; border-radius: 10px; margin-bottom: 1rem;">
        `).join('');
        
        modal.style.display = 'flex';
    }

    // Initialize calendar
    generateCalendar(currentMonth, currentYear);

    // Calendar navigation
    const prevMonth = document.getElementById('prevMonth');
    const nextMonth = document.getElementById('nextMonth');

    if (prevMonth) {
        prevMonth.addEventListener('click', () => {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            generateCalendar(currentMonth, currentYear);
        });
    }

    if (nextMonth) {
        nextMonth.addEventListener('click', () => {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            generateCalendar(currentMonth, currentYear);
        });
    }

    // Back to calendar button
    const backToCalendar = document.getElementById('backToCalendar');
    if (backToCalendar) {
        backToCalendar.addEventListener('click', () => {
            const selectedMemories = document.getElementById('selectedMemories');
            if (selectedMemories) {
                selectedMemories.style.display = 'none';
            }
        });
    }

    // Close memory modal
    const closeMemoryModal = document.getElementById('closeMemoryModal');
    if (closeMemoryModal) {
        closeMemoryModal.addEventListener('click', () => {
            const modal = document.getElementById('memoryModal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Add memory functionality
    const addMemoryBtn = document.getElementById('addMemoryBtn');
    if (addMemoryBtn) {
        addMemoryBtn.addEventListener('click', addMemory);
    }

    function addMemory() {
        const memoryDate = document.getElementById('memoryDate').value;
        const memoryTitle = document.getElementById('memoryTitle').value;
        const memoryDescription = document.getElementById('memoryDescription').value;
        const photoInput = document.getElementById('photoInput');

        if (!memoryDate || !memoryTitle || !memoryDescription) {
            showNotification('Please fill in all fields! 💝', 'error');
            return;
        }

        const photos = [];
        if (photoInput.files.length > 0) {
            for (let file of photoInput.files) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    photos.push(e.target.result);
                };
                reader.readAsDataURL(file);
            }
        }

        const memory = {
            id: Date.now(),
            date: memoryDate,
            title: memoryTitle,
            description: memoryDescription,
            photos: photos,
            timestamp: new Date().toISOString()
        };

        const memories = JSON.parse(localStorage.getItem('memories') || '[]');
        memories.push(memory);
        localStorage.setItem('memories', JSON.stringify(memories));

        showNotification('Memory added successfully! 💝', 'success');
        
        // Clear form
        document.getElementById('memoryDate').value = '';
        document.getElementById('memoryTitle').value = '';
        document.getElementById('memoryDescription').value = '';
        document.getElementById('photoInput').value = '';
        
        // Refresh calendar
        generateCalendar(currentMonth, currentYear);
        
        // Update stats
        updateStats();
    }

    // Photo upload functionality
    const photoUploadArea = document.getElementById('photoUploadArea');
    const photoInput = document.getElementById('photoInput');
    const photoPreviewGrid = document.getElementById('photoPreviewGrid');

    if (photoUploadArea && photoInput) {
        photoUploadArea.addEventListener('click', () => {
            photoInput.click();
        });

        photoUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            photoUploadArea.style.borderColor = '#ff69b4';
            photoUploadArea.style.background = 'rgba(255, 105, 180, 0.1)';
        });

        photoUploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            photoUploadArea.style.borderColor = '#ffb6c1';
            photoUploadArea.style.background = 'rgba(255, 182, 193, 0.1)';
        });

        photoUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            photoUploadArea.style.borderColor = '#ffb6c1';
            photoUploadArea.style.background = 'rgba(255, 182, 193, 0.1)';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                photoInput.files = files;
                handlePhotoUpload(files);
            }
        });

        photoInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handlePhotoUpload(e.target.files);
            }
        });
    }

    function handlePhotoUpload(files) {
        if (!photoPreviewGrid) return;

        photoPreviewGrid.style.display = 'grid';
        photoPreviewGrid.innerHTML = '';

        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const preview = document.createElement('div');
                    preview.className = 'photo-preview';
                    preview.innerHTML = `<img src="${e.target.result}" alt="Photo preview">`;
                    photoPreviewGrid.appendChild(preview);
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Update memory stats
    function updateStats() {
        const memories = JSON.parse(localStorage.getItem('memories') || '[]');
        
        const totalPhotos = memories.reduce((total, memory) => total + memory.photos.length, 0);
        const totalMemories = memories.length;
        const memoryDays = new Set(memories.map(m => m.date)).size;
        const favoriteMemories = memories.filter(m => m.favorite).length;

        const totalPhotosElement = document.getElementById('totalPhotos');
        const totalMemoriesElement = document.getElementById('totalMemories');
        const memoryDaysElement = document.getElementById('memoryDays');
        const favoriteMemoriesElement = document.getElementById('favoriteMemories');

        if (totalPhotosElement) totalPhotosElement.textContent = totalPhotos;
        if (totalMemoriesElement) totalMemoriesElement.textContent = totalMemories;
        if (memoryDaysElement) memoryDaysElement.textContent = memoryDays;
        if (favoriteMemoriesElement) favoriteMemoriesElement.textContent = favoriteMemories;
    }

    // Load recent memories
    function loadRecentMemories() {
        const memories = JSON.parse(localStorage.getItem('memories') || '[]');
        const recentMemories = memories.slice(-6).reverse(); // Last 6 memories
        
        const galleryGrid = document.getElementById('galleryGrid');
        if (!galleryGrid) return;

        galleryGrid.innerHTML = '';
        
        recentMemories.forEach(memory => {
            const memoryCard = createMemoryCard(memory);
            galleryGrid.appendChild(memoryCard);
        });
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 15px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 3000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-weight: 600;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Add scroll effects
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.cute-navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(255, 182, 193, 0.3)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(255, 182, 193, 0.2)';
        }
    });

    // Add hover effects to buttons
    document.querySelectorAll('.cute-btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add ripple effect to buttons
    function createRipple(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    document.querySelectorAll('.cute-btn').forEach(button => {
        button.addEventListener('click', createRipple);
    });

    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .cute-btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Initialize everything
    updateStats();
    loadRecentMemories();

    // Add some sample memories for demonstration
    if (localStorage.getItem('memories') === null) {
        const sampleMemories = [
            {
                id: 1,
                date: '2024-12-15',
                title: 'Our First Coffee Date',
                description: 'The day we had our first coffee together. You looked so beautiful in the morning light! ☕💕',
                photos: [],
                timestamp: new Date('2024-12-15').toISOString()
            },
            {
                id: 2,
                date: '2024-12-10',
                title: 'Movie Night Together',
                description: 'We watched that amazing movie and shared popcorn. Your laugh is the best sound in the world! 🎬🍿',
                photos: [],
                timestamp: new Date('2024-12-10').toISOString()
            },
            {
                id: 3,
                date: '2024-12-05',
                title: 'Surprise Birthday Party',
                description: 'The look on your face when you saw the surprise party was priceless! You deserve all the happiness! 🎉🎂',
                photos: [],
                timestamp: new Date('2024-12-05').toISOString()
            }
        ];
        localStorage.setItem('memories', JSON.stringify(sampleMemories));
        updateStats();
        loadRecentMemories();
        generateCalendar(currentMonth, currentYear);
    }

               // Forgiveness buttons functionality
           const yesBtn = document.querySelector('.yes-btn');
           const noBtn = document.querySelector('.no-btn');

           if (yesBtn) {
               yesBtn.addEventListener('click', () => {
                   showNotification('💝 Thank you for forgiving me! You mean the world to me!', 'success');
                   // Add some celebration animation
                   yesBtn.style.transform = 'scale(1.1)';
                   setTimeout(() => {
                       yesBtn.style.transform = 'scale(1)';
                   }, 200);
               });
           }

           if (noBtn) {
               noBtn.addEventListener('click', () => {
                   showNotification('😔 I understand. I\'ll keep trying to make things right. I love you!', 'info');
                   // Add some sad animation
                   noBtn.style.transform = 'scale(1.1)';
                   setTimeout(() => {
                       noBtn.style.transform = 'scale(1)';
                   }, 200);
               });
           }

           console.log('Cute Apology website loaded successfully! 💝');
       }); 