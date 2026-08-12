document.addEventListener('DOMContentLoaded', function() {
    const carDetailContainer = document.getElementById('carDetail');
    
    // Pegar ID da URL
    const urlParams = new URLSearchParams(window.location.search);
    const carId = parseInt(urlParams.get('id'));

    if (typeof carData !== 'undefined' && carId) {
        const car = carData.find(c => c.id === carId);

        if (car) {
            carDetailContainer.innerHTML = `
                <div class="col-md-10">
                    <div class="card shadow-lg overflow-hidden">
                        <div class="row g-0">
                            <div class="col-md-6">
                                <img src="${car.imagem}" class="img-fluid h-100" style="object-fit: cover; min-height: 300px;" alt="${car.nome}" onerror="this.src='https://via.placeholder.com/600x400?text=Imagem+do+Carro'">
                            </div>
                            <div class="col-md-6">
                                <div class="card-body p-4">
                                    <div class="d-flex justify-content-between align-items-center mb-3">
                                        <h2 class="card-title mb-0">${car.nome}</h2>
                                        <span class="badge bg-warning text-dark fs-5">${car.nota}</span>
                                    </div>
                                    <h6 class="text-primary mb-4">${car.categoria}</h6>
                                    <p class="card-text fs-5">${car.descricaoLonga}</p>
                                    
                                    <div class="mt-5">
                                        <a href="catalogo.html" class="btn btn-outline-secondary">Voltar</a>
                                        <button class="btn btn-success ms-2">Tenho Interesse</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            carDetailContainer.innerHTML = '<div class="alert alert-danger">Carro não encontrado!</div>';
        }
    }
});
