const gameApp = {
    // Verileri Gruplandırılmış Olarak Tut: { "Oyun Adı": [Yorumlar] }
    db: JSON.parse(localStorage.getItem('gamePointsDB')) || {},

    init: function() {
        this.showHome();
    },

    // Yeni Yorum Ekleme
    addReview: function() {
        const name = document.getElementById('gameName').value.trim();
        const user = document.getElementById('userName').value.trim();
        const rating = parseInt(document.getElementById('gameRating').value);
        const comment = document.getElementById('gameComment').value.trim();

        if(!name || !user || !comment) return alert("Lütfen tüm alanları doldurun!");

        // Eğer oyun yoksa yeni dizi oluştur
        if(!this.db[name]) this.db[name] = [];

        this.db[name].push({ user, rating, comment, date: new Date().toLocaleDateString() });
        
        localStorage.setItem('gamePointsDB', JSON.stringify(this.db));
        alert("Puanlama kaydedildi!");
        this.showHome();
        
        // Formu temizle
        document.getElementById('gameName').value = "";
        document.getElementById('gameComment').value = "";
    },

    // Ana Sayfa: Oyun Listesi
    showHome: function(filterTerm = "") {
        const display = document.getElementById('mainDisplay');
        const title = document.getElementById('contentTitle');
        document.getElementById('formSection').style.display = "block";
        display.innerHTML = "";
        title.innerText = "🔥 Kayıtlı Oyunlar";

        const gameNames = Object.keys(this.db);
        const filteredNames = gameNames.filter(n => n.toLowerCase().includes(filterTerm.toLowerCase()));

        if(filteredNames.length === 0) {
            display.innerHTML = "<p>Henüz oyun bulunamadı veya arama sonucu yok.</p>";
            return;
        }

        filteredNames.forEach(name => {
            const reviews = this.db[name];
            const avg = (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1);
            
            display.innerHTML += `
                <div class="game-card" onclick="gameApp.showDetail('${name}')">
                    <h3>${name}</h3>
                    <div class="avg-badge">Ort: ⭐ ${avg}</div>
                    <p style="font-size: 0.8rem; color: #888;">${reviews.length} Yorum</p>
                </div>
            `;
        });
    },

    // Detay Sayfası: Bir Oyuna Ait Tüm Yorumlar
    showDetail: function(gameName) {
        const display = document.getElementById('mainDisplay');
        const title = document.getElementById('contentTitle');
        document.getElementById('formSection').style.display = "none"; // Detayda formu gizle
        
        const reviews = this.db[gameName];
        const avg = (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1);

        title.innerText = `${gameName} - İncelemeler`;
        display.classList.remove('grid-system'); // Detayda liste görünümü
        
        let html = `<button class="back-btn" onclick="gameApp.showHome()">⬅ Geri Dön</button>`;
        html += `<div class="detail-view">
                    <div style="margin-bottom: 20px; font-size: 1.2rem;">Genel Puan: <strong style="color:var(--accent)">${avg} / 10</strong></div>`;
        
        reviews.forEach(r => {
            html += `
                <div class="comment-item">
                    <div style="display:flex; justify-content:space-between">
                        <strong>@${r.user}</strong>
                        <span style="color:var(--accent)">⭐ ${r.rating}/10</span>
                    </div>
                    <p style="margin: 10px 0;">${r.comment}</p>
                    <small style="color:#666">${r.date}</small>
                </div>
            `;
        });
        
        html += `</div>`;
        display.innerHTML = html;
    },

    search: function() {
        const term = document.getElementById('searchInput').value;
        this.showHome(term);
    }
};

// Uygulamayı Başlat
gameApp.init();