const API_URL = '/api/points';

document.addEventListener('DOMContentLoaded', () => {
    fetchPoints();
    lucide.createIcons();
});

async function fetchPoints() {
    const pointsList = document.getElementById('pointsList');
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        renderPoints(data);
    } catch (error) {
        console.error('Error fetching points:', error);
        pointsList.innerHTML = '<p class="error">Failed to load data.</p>';
    }
}

function renderPoints(points) {
    const pointsList = document.getElementById('pointsList');
    if (points.length === 0) {
        pointsList.innerHTML = '<p class="empty">No distribution points found.</p>';
        return;
    }

    pointsList.innerHTML = points.map(point => `
        <div class="point-item">
            <div class="point-item-header">
                <h3>${point.name}</h3>
                <span class="status-badge status-${point.status}">${point.status}</span>
            </div>
            <div class="point-details">
                <div><i data-lucide="package"></i> <span>Type: ${point.type}</span></div>
                <div><i data-lucide="map-pin"></i> <span>${point.area}</span></div>
                <div><i data-lucide="building"></i> <span>${point.organization}</span></div>
                <div><i data-lucide="home"></i> <span>${point.address}</span></div>
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

document.getElementById('distributionForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const btn = this.querySelector('.btn-submit');
    const originalText = btn.innerHTML;
    
    const formData = {
        name: document.getElementById('pointName').value,
        type: document.getElementById('type').value,
        area: document.getElementById('area').value,
        organization: document.getElementById('organization').value,
        address: document.getElementById('address').value,
        status: document.getElementById('status').value
    };

    btn.disabled = true;
    btn.innerHTML = '<span class="loader"></span> Adding Point...';
    btn.style.opacity = '0.7';

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            btn.style.backgroundColor = '#10b981';
            btn.innerHTML = '<i data-lucide="check"></i> <span>Added Successfully!</span>';
            lucide.createIcons();
            
            fetchPoints();

            setTimeout(() => {
                btn.disabled = false;
                btn.style.backgroundColor = '';
                btn.style.opacity = '';
                btn.innerHTML = originalText;
                lucide.createIcons();
                this.reset();
            }, 2000);
        } else {
            throw new Error('Failed to add point');
        }
    } catch (error) {
        console.error('Error:', error);
        
        const errorMsg = await response?.json().catch(() => ({}));
        alert(`Error: ${errorMsg?.error || 'Unknown error'}`);
        
        btn.style.backgroundColor = '#ef4444';
        btn.innerHTML = '<span>Error! Try Again</span>';
        setTimeout(() => {
            btn.disabled = false;
            btn.style.backgroundColor = '';
            btn.style.opacity = '';
            btn.innerHTML = originalText;
            lucide.createIcons();
        }, 2000);
    }
});

const inputs = document.querySelectorAll('input, select');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.parentElement.style.transform = 'translateX(5px)';
        input.parentElement.parentElement.style.transition = 'transform 0.2s ease';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.parentElement.style.transform = 'translateX(0)';
    });
});
