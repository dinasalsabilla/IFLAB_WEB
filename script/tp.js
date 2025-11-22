let cardCounter = 4;
let editMode = false;
let editCardId = null;
let deleteCardId = null;

document.getElementById('tambahBtn').addEventListener('click', function() {
    editMode = false;
    editCardId = null;
    document.getElementById('modalTitle').textContent = 'Tambah TP';
    document.getElementById('modalTambah').classList.add('active');
});

function tutupModal() {
    document.getElementById('modalTambah').classList.remove('active');
    document.getElementById('formTambah').reset();
    editMode = false;
    editCardId = null;
}

  function tutupKonfirmasi() {
    document.getElementById('modalKonfirmasi').classList.remove('active');
    deleteCardId = null;
}

document.getElementById('modalTambah').addEventListener('click', function(e) {
    if (e.target === this) {
        tutupModal();
    }
});

document.getElementById('modalKonfirmasi').addEventListener('click', function(e) {
    if (e.target === this) {
        tutupKonfirmasi();
    }
});

document.getElementById('formTambah').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const namaTP = document.getElementById('namaTP').value;
    const materiTP = document.getElementById('materiTP').value;
    const deadline = document.getElementById('deadline').value;
    const tools = document.getElementById('tools').value;
    const fileInput = document.getElementById('uploadGambar');
    
    if (editMode) {
        const card = document.getElementById('card' + editCardId);
        let imageSrc = card.querySelector('img').src;
        
        if (fileInput.files && fileInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imageSrc = e.target.result;
                updateCard(card, imageSrc);
            };
            reader.readAsDataURL(fileInput.files[0]);
        } else {
            updateCard(card, imageSrc);
        }
        
        function updateCard(cardElement, imgSrc) {
            cardElement.querySelector('img').src = imgSrc;
            cardElement.querySelector('img').alt = namaTP;
            cardElement.querySelector('h3').textContent = namaTP;
            cardElement.querySelector('.materi').textContent = materiTP;
            
            const infoItems = cardElement.querySelectorAll('.info div span');
            infoItems[0].textContent = deadline;
            infoItems[1].textContent = tools;
            
            tutupModal();
            alert('TP berhasil diperbarui');
        }
    } else {
        let imageSrc = 'assets/lab.jpeg';
        
        if (fileInput.files && fileInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imageSrc = e.target.result;
                buatCardBaru(imageSrc);
            };
            reader.readAsDataURL(fileInput.files[0]);
        } else {
            buatCardBaru(imageSrc);
        }
        
        function buatCardBaru(imgSrc) {
            const cardHTML = `
                <div class="card" id="card${cardCounter}">
                    <img src="${imgSrc}" alt="${namaTP}">
                    <div class="card-body">
                        <h3>${namaTP}</h3>
                        <p class="materi">${materiTP}</p>
                        
                        <div class="info">
                            <div>
                                <img src="assets/deadline.png" alt="Deadline">
                                <span>${deadline}</span>
                            </div>
                            <div>
                                <img src="assets/tools.png" alt="Tools">
                                <span>${tools}</span>
                            </div>
                        </div>

                        <div class="actions">
                            <button class="edit" onclick="editCard(${cardCounter})">
                                <img src="assets/edit.png" alt="Edit">
                                <span>Edit</span>
                            </button>
                            <button class="hapus" onclick="hapusCard(${cardCounter})">
                                <img src="assets/hapus.png" alt="Hapus">
                                <span>Hapus</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            document.querySelector('.cards .container').insertAdjacentHTML('beforeend', cardHTML);
            cardCounter++;
            tutupModal();
            alert('TP berhasil ditambahkan');
        }
    }
});

function editCard(cardNumber) {
    editMode = true;
    editCardId = cardNumber;
    
    const card = document.getElementById('card' + cardNumber);
    const namaTP = card.querySelector('h3').textContent;
    const materiTP = card.querySelector('.materi').textContent;
    const infoItems = card.querySelectorAll('.info div span');
    
    document.getElementById('namaTP').value = namaTP;
    document.getElementById('materiTP').value = materiTP;
    document.getElementById('deadline').value = infoItems[0].textContent;
    document.getElementById('tools').value = infoItems[1].textContent;
    
    document.getElementById('modalTitle').textContent = 'Edit TP';
    document.getElementById('modalTambah').classList.add('active');
}

function hapusCard(cardNumber) {
    deleteCardId = cardNumber;
    document.getElementById('modalKonfirmasi').classList.add('active');
}

function konfirmasiHapus() {
    if (deleteCardId) {
        const card = document.getElementById('card' + deleteCardId);
        tutupKonfirmasi();
        setTimeout(function() {
            card.remove();
            alert('TP berhasil dihapus');
            deleteCardId = null;
        }, 300);
    }
}