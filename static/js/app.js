document.addEventListener("DOMContentLoaded", () => {
    fetchSummary();
    fetchMonthlySales();
    fetchTopProducts();
    fetchRegionSales();
    fetchCategorySales();
    fetchProductsList();
});

function formatCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(value);
}

function formatUSD(valueInINR) {
    const valueInUSD = valueInINR / 83; // Approx exchange rate 1 USD = 83 INR
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 2
    }).format(valueInUSD);
}

async function fetchSummary() {
    try {
        const response = await fetch('/api/summary');
        const data = await response.json();
        
        document.getElementById('total-revenue').innerText = formatCurrency(data.total_revenue);
        document.getElementById('avg-sales').innerText = formatUSD(data.average_sales);
        document.getElementById('top-product').innerText = data.top_product;

        // Construct executive overview
        const overviewText = `The company has generated a total revenue of ${formatCurrency(data.total_revenue)} across all regions. Our top-performing product is the ${data.top_product}, which continues to drive significant sales volume. On average, each transaction yields approximately ${formatUSD(data.average_sales)}. The overall business trend remains highly positive with consistent growth.`;
        document.getElementById('executive-overview-text').innerText = overviewText;
    } catch (error) {
        console.error("Error fetching summary:", error);
    }
}

async function fetchMonthlySales() {
    try {
        const response = await fetch('/api/monthly_sales');
        const data = await response.json();

        const ctx = document.getElementById('monthlySalesChart').getContext('2d');
        
        let gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)');

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Revenue (INR)',
                    data: data.data,
                    backgroundColor: gradient,
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                    pointBorderColor: '#fff',
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    } catch (error) {
        console.error("Error fetching monthly sales:", error);
    }
}

async function fetchTopProducts() {
    try {
        const response = await fetch('/api/top_products');
        const data = await response.json();

        const ctx = document.getElementById('topProductsChart').getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.data,
                    backgroundColor: [
                        'rgba(96, 165, 250, 0.8)',
                        'rgba(167, 139, 250, 0.8)',
                        'rgba(244, 114, 182, 0.8)',
                        'rgba(52, 211, 153, 0.8)',
                        'rgba(251, 146, 60, 0.8)',
                        'rgba(248, 113, 113, 0.8)'
                    ],
                    borderColor: 'rgba(30, 41, 59, 1)',
                    borderWidth: 2,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#94a3b8', padding: 20 }
                    }
                },
                cutout: '70%'
            }
        });
    } catch (error) {
        console.error("Error fetching top products:", error);
    }
}

async function fetchRegionSales() {
    try {
        const response = await fetch('/api/region_sales');
        const data = await response.json();

        const ctx = document.getElementById('regionSalesChart').getContext('2d');
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Revenue (INR)',
                    data: data.data,
                    backgroundColor: [
                        'rgba(244, 63, 94, 0.8)',
                        'rgba(14, 165, 233, 0.8)',
                        'rgba(139, 92, 246, 0.8)',
                        'rgba(234, 179, 8, 0.8)'
                    ],
                    borderColor: 'rgba(30, 41, 59, 1)',
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    } catch (error) {
        console.error("Error fetching region sales:", error);
    }
}

async function fetchCategorySales() {
    try {
        const response = await fetch('/api/category_sales');
        const data = await response.json();

        const ctx = document.getElementById('categorySalesChart').getContext('2d');
        
        new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.data,
                    backgroundColor: [
                        'rgba(16, 185, 129, 0.6)',
                        'rgba(245, 158, 11, 0.6)',
                        'rgba(99, 102, 241, 0.6)'
                    ],
                    borderColor: 'rgba(30, 41, 59, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#94a3b8', padding: 20 }
                    }
                },
                scales: {
                    r: {
                        ticks: { display: false },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                }
            }
        });
    } catch (error) {
        console.error("Error fetching category sales:", error);
    }
}

async function fetchProductsList() {
    try {
        const response = await fetch('/api/products_list');
        const data = await response.json();
        
        const tbody = document.querySelector('#productsTable tbody');
        tbody.innerHTML = '';
        
        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.product_name}</td>
                <td>${item.category}</td>
                <td>${item.quantity}</td>
                <td style="font-weight: 600; color: #f8fafc;">${formatCurrency(item.total_amount)}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error("Error fetching products list:", error);
    }
}
