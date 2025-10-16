function settingsContent() {
    const settingsView = document.getElementById('dashboardContent');
    settingsView.innerHTML = '';
    settingsView.innerHTML = `
        <p class="card-text text-center fs-4 fw-bold">Dashboard Settings</p>
        <hr>
        <div class="row">
            <div class="col-12 col-lg-6">
                <div class="card p-3 h-100 border-0">
                    <div class="card-head">
                        <p class="card-text text-body text-center"><strong>Login info</strong></p>
                        <hr>
                    </div>
                    <div class="card-body">
                        <div class="row">
                            <label for="username" class="card-text text-body text-start">Username</label>
                            <div class="col-12 mt-1">
                                <input type="text" class="form-control" placeholder="username" aria-label="username" value="Admin" name="username" aria-describedby="basic-addon1">
                            </div>
                        </div>
                        <div class="row">
                            <label for="email" class="card-text text-body text-start mt-3">Email</label>
                            <div class="col-12 mt-1">
                                <input type="email" class="form-control" placeholder="email" aria-label="email" value="admin@sheraton.dz" name="email" aria-describedby="basic-addon1">
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <button class="btn btn-outline-secondary w-100 mt-3">Change</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-12 col-lg-6">
                <div class="card p-3 h-100 border-0">
                    <div class="card-head">
                        <p class="card-text text-body text-center"><strong>Security</strong></p>
                        <hr>
                    </div>
                    <div class="card-body">
                        <div class="row">
                            <label for="password" class="card-text text-body text-start">Change Password</label>
                            <div class="col-12 mt-1">
                                <input type="password" class="form-control" placeholder="Old Password" aria-label="password" name="password" aria-describedby="basic-addon1">
                            </div>
                        </div>
                        <div class="row">
                            <label for="newPassword" class="card-text text-body text-start mt-3">New Password</label>
                            <div class="col-12 col-lg-6 mt-1">
                                <input type="password" class="form-control" placeholder="New Password" aria-label="password" name="newPassword" aria-describedby="basic-addon1">
                            </div>
                            <div class="col-12 col-lg-6 mt-1">
                                <input type="password" class="form-control" placeholder="Confirm New Password" aria-label="password" aria-describedby="basic-addon1">
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <button class="btn btn-outline-secondary w-100 mt-3">Change</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <hr>
        <div class="row mt-3">
            <div class="col-12">
                <div class="table-responsive effect-2">
                    <table class="table table-striped table-hover table-body border-secondary">
                        <thead>
                            <tr>
                                <th scope="col" class="text-start">Time</th>
                                <th scope="col" class="text-start">Location</th>
                                <th scope="col" class="text-start">Device</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row" class="text-secondary text-start">22/05/2025 - 22:05</th>
                                <td class="text-secondary text-start">Algeria</td>
                                <td class="text-secondary text-start">Windows (DESKTOP-T2CNEC6) </td>
                            </tr>
                            <tr>
                                <th scope="row" class="text-secondary text-start">19/05/2025 - 15:46</th>
                                <td class="text-secondary text-start">France</td>
                                <td class="text-secondary text-start">Oppo A77 5G</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function seoContent() {
    const settingsView = document.getElementById('dashboardContent');
    settingsView.innerHTML = '';
    settingsView.innerHTML = `
    <p class="card-text text-center fs-4 fw-bold">Hotel SEO</p>
    <hr>
    <div class="col-12">
        <div class="card p-3 h-100 border-0">
            <div class="card-body">
                <div class="row">
                    <label for="webname" class="card-text text-body text-start">Website Name</label>
                    <div class="col-12 mt-1">
                        <input type="text" class="form-control" placeholder="Your Website Name" aria-label="webname" value="Sheraton Algeria" name="webname" aria-describedby="basic-addon1">
                    </div>
                </div>
                <div class="row">
                    <label for="kw" class="card-text text-body text-start mt-3">Keywords</label>
                    <div class="col-12 mt-1">
                        <input type="text" class="form-control" placeholder="Keywords..." aria-label="ky" value="sheraton, hotel, sheraton algeria, luxury hotel" name="ky" aria-describedby="basic-addon1">
                        <p class="card-text text-danger mt-2 mb-0">Note:</p>
                        <span class="card-text text-secondary">• Choose keywords carefully to accurately reflect your website’s content, services, or products. Use clear and concise keywords relevant to your topics. Avoid keyword stuffing or unrelated terms to help improve your site’s search engine ranking <strong>(SEO)</strong> and visibility.</span>
                    </div>
                </div>
                <div class="row">
                    <label for="description" class="card-text text-body text-start mt-3">Description</label>
                    <div class="col-12 mt-1">
                        <textarea class="form-control" name="description" aria-label="With textarea" style="height: 150px;">Sheraton Hotel offers a luxurious and comfortable stay with elegant rooms, modern amenities, and exceptional service. Located in prime city locations, Sheraton provides guests with easy access to business centers, shopping districts, and cultural attractions. Enjoy fine dining, relaxing spa treatments, and versatile event spaces perfect for both leisure and business travelers.</textarea>
                    </div>
                </div>
                <div class="row">
                    <div class="col-12">
                        <button class="btn btn-outline-secondary w-100 mt-3">Change</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
}

function analyseContent() {
    const settingsView = document.getElementById('dashboardContent');
    settingsView.innerHTML = '';
    settingsView.innerHTML = `
    <p class="card-text text-center fs-4 fw-bold">Hotel Weekly Analyse</p>
    <hr>
    <div class="row">
        <div class="col-12 col-lg-3 mt-3 mt-lg-0">
            <div class="card shadow h-100 p-3">
                <div class="card-head d-flex justify-content-between align-items-center">
                    <div class="box-1">
                        <p class="card-text text-body text-start mb-0">
                        Weekly Sales
                        </p>
                        <p class="card-text text-secondary text-start fw-bold fs-4 mb-0">
                            569000 DA
                        </p>
                        <p class="card-text text-success text-start mb-0">
                            +8.9%
                        </p>
                    </div>
                    <div class="box-2">
                        <i class="bi bi-arrow-up-short text-success profit-icon fw-bold" style="font-size: 4rem;"></i>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-12 col-lg-3 mt-3 mt-lg-0">
            <div class="card shadow h-100 p-3">
                <div class="card-head d-flex justify-content-between align-items-center">
                    <div class="box-1">
                        <p class="card-text text-body text-start mb-0">
                        Total Rooms Booked
                        </p>
                        <p class="card-text text-secondary text-start fw-bold fs-4 mb-0">
                            23
                        </p>
                        <p class="card-text text-success text-start mb-0">
                            +3.5%
                        </p>
                    </div>
                    <div class="box-2">
                        <i class="bi bi-arrow-up-short text-success profit-icon fw-bold" style="font-size: 4rem;"></i>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-12 col-lg-3 mt-3 mt-lg-0">
            <div class="card shadow h-100 p-3">
                <div class="card-head d-flex justify-content-between align-items-center">
                    <div class="box-1">
                        <p class="card-text text-body text-start mb-0">
                        Rooms Not Available
                        </p>
                        <p class="card-text text-secondary text-start fw-bold fs-4 mb-0">
                            3
                        </p>
                        <p class="card-text text-warning text-start mb-0">
                            still under maintenance
                        </p>
                    </div>
                    <div class="box-2">
                        <i class="bi bi-exclamation-triangle text-warning fw-bold" style="font-size: 3rem;"></i>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-12 col-lg-3 mt-3 mt-lg-0">
            <div class="card shadow h-100 p-3">
                <div class="card-head d-flex justify-content-between align-items-center">
                    <div class="box-1">
                        <p class="card-text text-body text-start mb-0">
                        Positive Reviews/Negative reviews
                        </p>
                        <p class="card-text text-secondary text-start fw-bold fs-4 mb-0">
                            <span class="text-success">15</span>/<span class="text-danger">2</span>
                        </p>
                        <p class="card-text text-secondary text-start mb-0">
                            <span class="text-success">+1.5%</span>/<span class="text-danger">-0.3%</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="row">
        <div class="col-12 col-lg-8 mt-3 mt-lg-3">
            <div class="card shadow h-100 p-3">
                <div class="card-head">
                    <h5 class="card-title text-center">Weekly Revenue</h5>
                    <p class="text-success fw-bold text-center">569,000 DA <span class="text-success">(+8.9%)</span></p>
                </div>
                <div class="card-body">
                    <canvas id="weeklyRevenueChart" height="100"></canvas>
                </div>
            </div>
        </div>
        <div class="col-12 col-lg-4 mt-3 mt-lg-3">
            <div class="card shadow h-100 p-3">
                <div class="card-head">
                    <h5 class="card-title text-center">Review Summary</h5>
                </div>
                <div class="card-body">
                    <canvas id="reviewChart" height="150"></canvas>
                </div>
                <div class="mt-3 text-center">
                    <span class="text-success">+1.5%</span> <small class="text-muted">Positive</small> |
                    <span class="text-danger">-0.3%</span> <small class="text-muted">Negative</small>
                </div>
            </div>
        </div>
    </div>
    `;
    const revenueCtx = document.getElementById('weeklyRevenueChart').getContext('2d');
    new Chart(revenueCtx, {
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

    const reviewCtx = document.getElementById('reviewChart').getContext('2d');
    new Chart(reviewCtx, {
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
}

function mainPage() {
    window.addEventListener("load", () => {
        analyseContent();
    });
}
mainPage();

function ordersContent() {
    const settingsView = document.getElementById('dashboardContent');
    settingsView.innerHTML = '';
    settingsView.innerHTML = `
    <p class="card-text text-center fs-4 fw-bold">Hotel Orders Status</p>
    <hr>
    <div class="row">
        <div class="col-12 col-lg-4 mt-3 mt-lg-0">
            <div class="card shadow h-100 p-3">
                <div class="card-head d-flex justify-content-between align-items-center">
                    <div class="box-1">
                        <p class="card-text text-body text-start mb-0">
                        Accepted Orders
                        </p>
                        <p class="card-text text-success text-start fw-bold fs-4 mb-0">
                            2
                        </p>
                    </div>
                    <div class="box-2">
                        <i class="bi bi-check text-success profit-icon fw-bold" style="font-size: 4rem;"></i>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-12 col-lg-4 mt-3 mt-lg-0">
            <div class="card shadow h-100 p-3">
                <div class="card-head d-flex justify-content-between align-items-center">
                    <div class="box-1">
                        <p class="card-text text-body text-start mb-0">
                        Pending Orders
                        </p>
                        <p class="card-text text-warning text-start fw-bold fs-4 mb-0">
                            1
                        </p>
                    </div>
                    <div class="box-2">
                        <i class="bi bi-pin-angle text-warning profit-icon fw-bold" style="font-size: 4rem;"></i>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-12 col-lg-4 mt-3 mt-lg-0">
            <div class="card shadow h-100 p-3">
                <div class="card-head d-flex justify-content-between align-items-center">
                    <div class="box-1">
                        <p class="card-text text-body text-start mb-0">
                        Canceled
                        </p>
                        <p class="card-text text-danger text-start fw-bold fs-4 mb-0">
                            0
                        </p>
                    </div>
                    <div class="box-2">
                        <i class="bi bi-x text-danger fw-bold" style="font-size: 4rem;"></i>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <hr>
    <div class="row mt-3">
        <div class="col-12">
            <div class="table-responsive effect-2">
                <table class="table table-striped table-hover table-body border-secondary">
                    <thead>
                        <tr>
                            <th scope="col" class="text-start">Full Name</th>
                            <th scope="col" class="text-start">Phone</th>
                            <th scope="col" class="text-start">Room Type</th>
                            <th scope="col" class="text-start">From</th>
                            <th scope="col" class="text-start">To</th>
                            <th scope="col" class="text-start">Order Status</th>
                            <th scope="col" class="text-start">Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="text-secondary text-start">Fake Name</td>
                            <td class="text-secondary text-start">0600000000</td>
                            <td class="text-secondary text-start">Deluxe Room</td>
                            <td class="text-secondary text-start">01/06/2025</td>
                            <td class="text-secondary text-start">23/06/2025</td>
                            <td class="text-success fw-bold text-start">Accepted</td>
                            <td class="text-success fw-bold text-start">7360000DA</td>
                        </tr>
                        <tr>
                            <td class="text-secondary text-start">Fake Name</td>
                            <td class="text-secondary text-start">0700000000</td>
                            <td class="text-secondary text-start">Superior Room</td>
                            <td class="text-secondary text-start">07/06/2025</td>
                            <td class="text-secondary text-start">18/06/2025</td>
                            <td class="text-warning fw-bold text-start">Pending</td>
                            <td class="text-warning fw-bold text-start">147000DA</td>
                        </tr>
                        <tr>
                            <td class="text-secondary text-start">Fake Name</td>
                            <td class="text-secondary text-start">0500000000</td>
                            <td class="text-secondary text-start">Superior Room</td>
                            <td class="text-secondary text-start">01/06/2025</td>
                            <td class="text-secondary text-start">20/06/2025</td>
                            <td class="text-success fw-bold text-start">Accepted</td>
                            <td class="text-success fw-bold text-start">420000DA</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    `;
}

function addOfferContent() {
    const settingsView = document.getElementById('dashboardContent');
    settingsView.innerHTML = '';
    settingsView.innerHTML = `
    <p class="card-text text-center fs-4 fw-bold">Hotel Offers</p>
    <hr>
    <div class="row">
        <div class="col-12 col-lg-8 mt-3 mt-lg-3">
            <div class="card shadow h-100 p-3">
                <div class="card-head">
                    <h5 class="card-title text-center">Offers</h5>
                    <hr>
                </div>
                <div class="card-body">
                    <div class="table-responsive effect-2" style="max-height: 400px; overflow-y: auto;">
                        <table class="table table-striped table-hover table-body border-secondary">
                            <thead>
                                <tr>
                                    <th scope="col" class="text-start">Type Room</th>
                                    <th scope="col" class="text-start">Persons</th>
                                    <th scope="col" class="text-start">Access</th>
                                    <th scope="col" class="text-start">DA/Night</th>
                                    <th scope="col" class="text-start">Delete</th>
                                </tr>
                            </thead>
                            <tbody id="tableBody">
                                <!-- table data -->
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-12 col-lg-4 mt-3 mt-lg-3">
            <div class="card shadow h-100 p-3">
                <div class="card-head">
                    <h5 class="card-title text-center">Add New Offer</h5>
                    <hr>
                </div>
                <div class="card-body">
                    <div class="row">
                        <label for="typeRoom" class="card-text text-body text-start mt-2">Type Room</label>
                        <div class="col-12 mt-1">
                            <input type="text" class="form-control" placeholder="Type Room" aria-label="typeRoom"  name="typeRoom" aria-describedby="basic-addon1" id="typeRoom">
                        </div>
                    </div>
                    <div class="row">
                        <label for="persons" class="card-text text-body text-start mt-2">Persons</label>
                        <div class="col-12 mt-1">
                            <input type="text" class="form-control" min="1" max="4" placeholder="Persons (Max: 4 - Min: 1)" aria-label="persons"  name="persons" aria-describedby="basic-addon1" id="persons">
                        </div>
                    </div>
                    <div class="row">
                        <label for="access" class="card-text text-body text-start mt-2">Access To</label>
                        <div class="col-12 mt-1">
                            <input type="text" class="form-control" min="1" max="4" placeholder="Access To..." aria-label="access"  name="access" aria-describedby="basic-addon1" id="accessTo">
                        </div>
                    </div>
                    <div class="row">
                        <label for="price" class="card-text text-body text-start mt-2">Persons</label>
                        <div class="col-12 mt-1">
                            <input type="number" class="form-control" min="5000" placeholder="Price (DA/Night)" aria-label="price"  name="price" aria-describedby="basic-addon1" id="price">
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-12">
                            <button class="btn btn-outline-secondary w-100 mt-3" onclick="addOffer()">Add</button>
                            <button class="btn btn-outline-secondary w-100 mt-3" onclick="refresh()">Refresh</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
}