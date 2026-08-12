document.addEventListener('DOMContentLoaded', function() {
    const carList = document.getElementById('carList');
    
    if (typeof carData !== 'undefined') {
        carData.forEach(car => {
            const cardCol = document.createElement('div');
            cardCol.className = 'col-md-4 col-sm-6';
            
            cardCol.innerHTML = `
                <div class="card h-100 shadow-sm car-card" onclick="verDetalhes(${car.id})">
                    <img src="${car.imagem}" class="card-img-top" alt="${car.nome}" onerror="this.src='https://via.placeholder.com/400x200?text=Imagem+do+Carro'">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <h5 class="card-title mb-0">${car.nome}</h5>
                            <span class="badge bg-warning text-dark badge-nota">${car.nota}</span>
                        </div>
                        <p class="card-text text-muted small">${car.categoria}</p>
                        <p class="card-text">${car.descricaoCurta}</p>
                    </div>
                    <div class="card-footer bg-transparent border-top-0 pb-3">
                        <button class="btn btn-outline-primary w-100">Ver Detalhes</button>
                    </div>
                </div>
            `;
            carList.appendChild(cardCol);
        });
    }
});

function verDetalhes(id) {
    window.location.href = `detalhes.html?id=${id}`;
}
