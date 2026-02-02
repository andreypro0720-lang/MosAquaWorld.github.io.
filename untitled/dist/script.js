// Fish data with Avito links
const fishData = [
    {
        id: 1,
        name: "Голубой неон",
        image: "https://cdn1.youla.io/files/images/780_780/65/99/659933b9bf1748d9950b8bb5-2.jpg",
        description: "Мелкая стайная рыбка с яркой синей полосой, которая светится в отраженном свете. Одна из самых популярных аквариумных рыб.",
        tags: ["Стайные", "Мирные", "Тропические", "Маленькие"],
        care: "Содержать группами от 6-10 особей. Аквариум от 30 литров. Температура: 23-26°C. Чувствительны к качеству воды, нуждаются в регулярных подменах. pH: 5.5-7.5.",
        avitoLink: "https://www.avito.ru/rossiya/rybki/goluboy_neon-ASgBAgICAkS4A5T~Gg?q=%D0%B3%D0%BE%D0%BB%D1%83%D0%B1%D0%BE%D0%B9+%D0%BD%D0%B5%D0%BE%D0%BD",
        price: "от 30 ₽"
    },
    {
        id: 2,
        name: "Анциструс",
        image: "https://avatars.mds.yandex.net/i?id=3a858727050b8e92cd86f2f080f66e24_l-5650102-images-thumbs&n=13",
        description: "Сомик-присоска, который помогает очищать аквариум от водорослей. Мирный и полезный обитатель дна аквариума.",
        tags: ["Сомы", "Мирные", "Чистильщики", "Ночные"],
        care: "Нуждаются в укрытиях и корягах, которые они соскабливают. Аквариум от 50 литров. Температура: 22-26°C. Дополнительно подкармливать таблетками для донных рыб. pH: 6.0-7.5.",
        avitoLink: "https://www.avito.ru/balashiha/akvarium/neon_goluboy_ternetsiya_glo_888889000",
        price: "от 100 ₽"
    },
    {
        id: 3,
        name: "Тернеция Гло",
        image: "https://miraquariuma.by/wp-content/uploads/2021/11/gymnocorymbus-ternetzi-var-glo-04-300x225.jpg",
        description: "Генетически модифицированная рыбка, которая светится под специальным светом. Очень популярна благодаря своей необычной внешности.",
        tags: ["Стайные", "Мирные", "ГМО", "Яркие"],
        care: "Содержать группами от 6 особей. Аквариум от 40 литров. Температура: 22-26°C. Всеядны, принимают большинство видов кормов. Особенно эффектно смотрятся под синей подсветкой. pH: 6.0-7.5.",
        avitoLink: "https://www.avito.ru/balashiha/akvarium/neon_goluboy_ternetsiya_glo_888889000",
        price: "от 70 ₽"
    },
    {
        id: 4,
        name: "Крапчатый сомик",
        image: "https://panda-zoo.com/upload/iblock/98d/6tsp6y6b1c12glhxpzbxuc40wgezivgc.jpg",
        description: "Мирный и активный сомик с красивым крапчатым окрасом. Отличный чистильщик дна и один из самых популярных сомов.",
        tags: ["Сомы", "Мирные", "Донные", "Для начинающих"],
        care: "Содержать группами от 3-4 особей. Аквариум от 40 литров. Температура: 20-25°C. Всеядны, питаются остатками корма со дна. Нуждаются в чистой воде с хорошей аэрацией. pH: 6.0-7.5.",
        avitoLink: "https://www.avito.ru/balashiha/akvarium/neon_goluboy_ternetsiya_glo_888889000",
        price: "от 70 ₽"
    }
];

// DOM elements
const fishContainer = document.getElementById('fish-container');
const fishModal = document.getElementById('fishModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalTags = document.getElementById('modalTags');
const modalCare = document.getElementById('modalCare');
const closeModal = document.getElementById('closeModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const avitoLink = document.getElementById('avitoLink');

// Generate fish cards
function renderFishCards() {
    fishData.forEach(fish => {
        const card = document.createElement('div');
        card.className = 'fish-card';
        card.innerHTML = `
            <img src="${fish.image}" alt="${fish.name}" class="fish-img">
            <div class="fish-info">
                <h3>${fish.name}</h3>
                <p>${fish.description.substring(0, 100)}...</p>
                <div class="fish-tags">
                    ${fish.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div style="margin-top: 10px; color: #1a2980; font-weight: 600;">
                    <i class="fas fa-tag"></i> ${fish.price}
                </div>
                <div class="modal-buttons" style="margin-top: 15px;">
                    <button class="btn" data-id="${fish.id}" style="width: 100%;">Подробнее</button>
                </div>
            </div>
        `;
        fishContainer.appendChild(card);
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.fish-card .btn').forEach(button => {
        button.addEventListener('click', function() {
            const fishId = parseInt(this.getAttribute('data-id'));
            openFishModal(fishId);
        });
    });
}

// Open fish modal
function openFishModal(id) {
    const fish = fishData.find(f => f.id === id);
    
    if (fish) {
        modalImg.src = fish.image;
        modalImg.alt = fish.name;
        modalTitle.textContent = fish.name;
        modalDescription.textContent = fish.description;
        modalCare.textContent = fish.care;
        
        // Set Avito link
        avitoLink.href = fish.avitoLink;
        
        // Clear and add tags
        modalTags.innerHTML = '';
        fish.tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = 'tag';
            tagElement.textContent = tag;
            modalTags.appendChild(tagElement);
        });
        
        fishModal.style.display = 'flex';
    }
}

// Close fish modal
function closeFishModal() {
    fishModal.style.display = 'none';
}

// Event listeners for modal
closeModal.addEventListener('click', closeFishModal);
closeModalBtn.addEventListener('click', closeFishModal);

// Close modal when clicking outside
fishModal.addEventListener('click', function(e) {
    if (e.target === fishModal) {
        closeFishModal();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});

// Function to update Avito links
function updateAvitoLink(fishName, customLink) {
    const fish = fishData.find(f => f.name === fishName);
    if (fish) {
        fish.avitoLink = customLink;
    }
}

// Function to update contact info
function updateContactInfo(phone, telegram) {
    document.querySelector('.contact-item:nth-child(1) span').textContent = phone;
    document.querySelector('.contact-item:nth-child(2) span').textContent = telegram;
    document.querySelector('.telegram-link').href = `https://t.me/${telegram.replace('@', '')}`;
}

// Example: Как обновить контактную информацию
// updateContactInfo("+7 (916) 922-48-98", "https://t.me/MosAquaWorld");

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderFishCards();
    
    // Add animation to fish cards on scroll
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe fish cards
    document.querySelectorAll('.fish-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(card);
    });
    
    // Add click to copy phone number
    const phoneElement = document.querySelector('.contact-item:nth-child(1)');
    phoneElement.style.cursor = 'pointer';
    phoneElement.title = 'Нажмите, чтобы скопировать номер';
    
    phoneElement.addEventListener('click', function() {
        const phoneNumber = this.querySelector('span').textContent;
        navigator.clipboard.writeText(phoneNumber).then(() => {
            const originalText = this.querySelector('span').textContent;
            this.querySelector('span').textContent = 'Скопировано!';
            setTimeout(() => {
                this.querySelector('span').textContent = originalText;
            }, 2000);
        });
    });
});