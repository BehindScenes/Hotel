const ctx = document.getElementById('weeklyRevenueChart').getContext('2d');
const weeklyRevenueChart = new Chart(ctx, {
    type: 'bar',
    data: {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
        label: 'Revenue (DA)',
        data: [70000, 80000, 75000, 90000, 85000, 95000, 109000],
        backgroundColor: 'rgba(25, 135, 84, 0.6)',
        borderRadius: 5
    }]
    },
    options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
        y: {
        beginAtZero: true,
        ticks: {
            callback: function(value) {
            return value.toLocaleString() + ' DA';
            }
        }
        }
    },
    plugins: {
        legend: {
        display: false
        }
    }
    }
});

const ctx2 = document.getElementById('reviewChart').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
        labels: ['Positive', 'Negative'],
        datasets: [{
            data: [15, 2],
            backgroundColor: [
            'rgba(25, 135, 84, 0.7)',
            'rgba(220, 53, 69, 0.7)'
            ],
            borderColor: ['white', 'white'],
            borderWidth: 2
        }]
        },
        options: {
        cutout: '70%',
        plugins: {
            legend: {
            position: 'bottom'
            }
        }
    }
});