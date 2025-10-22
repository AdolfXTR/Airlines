// Flight database
const flightSchedules = {
    roundtrip: [
        {
            flightNo: '5J 560',
            origin: 'MNL',
            destination: 'CEB',
            departTime: '08:00',
            returnTime: '10:30',
            price: 2500,
            seats: 45,
            duration: '1h 30m',
            fareType: 'Promo Fare',
            terminal: 'Terminal 3'
        },
        {
            flightNo: '5J 561',
            origin: 'MNL',
            destination: 'DVO',
            departTime: '14:00',
            returnTime: '16:30',
            price: 3200,
            seats: 32,
            duration: '2h',
            fareType: 'Regular Fare',
            terminal: 'Terminal 3'
        },
        {
            flightNo: '5J 562',
            origin: 'CEB',
            destination: 'MNL',
            departTime: '06:00',
            returnTime: '08:30',
            price: 2800,
            seats: 50,
            duration: '1h 30m',
            fareType: 'Promo Fare',
            terminal: 'Terminal 2'
        },
        {
            flightNo: '5J 563',
            origin: 'MNL',
            destination: 'ILO',
            departTime: '12:00',
            returnTime: '14:30',
            price: 2600,
            seats: 42,
            duration: '1h 20m',
            fareType: 'Promo Fare',
            terminal: 'Terminal 3'
        }
    ],
    oneway: [
        {
            flightNo: '5J 570',
            origin: 'MNL',
            destination: 'CEB',
            departTime: '09:00',
            price: 1500,
            seats: 60,
            duration: '1h 30m',
            fareType: 'Promo Fare',
            terminal: 'Terminal 3'
        },
        {
            flightNo: '5J 571',
            origin: 'MNL',
            destination: 'DVO',
            departTime: '15:00',
            price: 2000,
            seats: 40,
            duration: '2h',
            fareType: 'Regular Fare',
            terminal: 'Terminal 3'
        },
        {
            flightNo: '5J 572',
            origin: 'CEB',
            destination: 'DVO',
            departTime: '11:00',
            price: 1800,
            seats: 38,
            duration: '1h 15m',
            fareType: 'Promo Fare',
            terminal: 'Terminal 2'
        },
        {
            flightNo: '5J 573',
            origin: 'CEB',
            destination: 'MNL',
            departTime: '16:00',
            price: 1600,
            seats: 55,
            duration: '1h 30m',
            fareType: 'Regular Fare',
            terminal: 'Terminal 2'
        },
        {
            flightNo: '5J 574',
            origin: 'MNL',
            destination: 'ILO',
            departTime: '13:00',
            price: 1400,
            seats: 48,
            duration: '1h 20m',
            fareType: 'Promo Fare',
            terminal: 'Terminal 3'
        }
    ]
};

// Booking data
let bookingData = {
    tripType: 'roundtrip',
    origin: '',
    destination: '',
    departDate: '',
    returnDate: '',
    passengers: 1,
    selectedFlight: null,
    passengerDetails: []
};

let currentStep = 1;
let selectedFlightIndex = null;

// Select trip type
function selectTripType(type) {
    bookingData.tripType = type;
    
    const options = document.querySelectorAll('.trip-option');
    options.forEach(opt => opt.classList.remove('active'));
    event.target.classList.add('active');
    
    const returnGroup = document.getElementById('return-date-group');
    const returnInput = document.getElementById('return-date');
    
    if (type === 'oneway') {
        returnGroup.style.display = 'none';
        returnInput.required = false;
        returnInput.value = '';
    } else {
        returnGroup.style.display = 'block';
        returnInput.required = true;
    }
}

// Navigation between steps
function goToStep(step) {
    currentStep = step;
    
    const sections = document.querySelectorAll('.content-card');
    sections.forEach(section => section.classList.remove('active'));
    
    const sectionIds = ['home-section', 'booking-section', 'flights-section', 'passengers-section', 'summary-section', 'success-section'];
    const targetSection = document.getElementById(sectionIds[step]);
    
    if (targetSection) {
        targetSection.classList.add('active');
    } else {
        console.error('Section not found:', sectionIds[step]);
    }
    
    updateProgress(step);
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Update progress bar
function updateProgress(step) {
    const circles = document.querySelectorAll('.step-number');
    const labels = document.querySelectorAll('.step-label');
    
    circles.forEach((circle, index) => {
        circle.classList.remove('active', 'completed');
        labels[index].classList.remove('active');
        
        if (index < step) {
            circle.classList.add('completed');
            circle.textContent = '✓';
        } else if (index === step) {
            circle.classList.add('active');
            circle.textContent = index + 1;
            labels[index].classList.add('active');
        } else {
            circle.textContent = index + 1;
        }
    });
}

// Display available flights
function showFlights() {
    const container = document.getElementById('flights-list');
    const flights = flightSchedules[bookingData.tripType].filter(f => 
        f.origin === bookingData.origin && f.destination === bookingData.destination
    );
    
    if (flights.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#64748b; padding:40px;">No flights available for this route. Please try a different route.</p>';
        return;
    }
    
    container.innerHTML = flights.map((flight, index) => `
        <div class="flight-card" onclick="selectFlight(${index})">
            <div class="flight-header">
                <div class="flight-number">${flight.flightNo} - ${flight.fareType}</div>
                <div class="flight-price">₱${flight.price.toLocaleString()}</div>
            </div>
            <div class="flight-details">
                <div class="detail-item">
                    <div class="detail-label">Departure</div>
                    <div class="detail-value">${flight.departTime}</div>
                </div>
                ${bookingData.tripType === 'roundtrip' ? `
                <div class="detail-item">
                    <div class="detail-label">Return</div>
                    <div class="detail-value">${flight.returnTime}</div>
                </div>` : ''}
                <div class="detail-item">
                    <div class="detail-label">Duration</div>
                    <div class="detail-value">${flight.duration}</div>
                </div>
            </div>
            <div class="flight-info">
                <span>Seats: ${flight.seats}</span>
                <span>${flight.terminal}</span>
            </div>
        </div>
    `).join('');
    
    // Reset selection
    selectedFlightIndex = null;
    bookingData.selectedFlight = null;
}

// Select a flight
function selectFlight(index) {
    selectedFlightIndex = index;
    
    const flights = flightSchedules[bookingData.tripType].filter(f => 
        f.origin === bookingData.origin && f.destination === bookingData.destination
    );
    
    bookingData.selectedFlight = flights[index];
    
    const cards = document.querySelectorAll('.flight-card');
    cards.forEach((card, i) => {
        if (i === index) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    });
}

// Proceed to passengers section
function proceedToPassengers() {
    if (!bookingData.selectedFlight) {
        alert('Please select a flight first!');
        return;
    }
    
    showPassengerForms();
    goToStep(3);
}

// Generate passenger forms
function showPassengerForms() {
    const container = document.getElementById('passengers-container');
    container.innerHTML = '';
    
    for (let i = 0; i < bookingData.passengers; i++) {
        const passengerCard = document.createElement('div');
        passengerCard.className = 'passenger-card';
        passengerCard.innerHTML = `
            <h3>Passenger ${i + 1}</h3>
            <div class="form-row">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" id="fname-${i}" required>
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" id="lname-${i}" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="email-${i}" required>
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="phone-${i}" pattern="[0-9]{11}" placeholder="09123456789" required>
                </div>
            </div>
            <div class="form-group">
                <label>Date of Birth</label>
                <input type="date" id="dob-${i}" max="${new Date().toISOString().split('T')[0]}" required>
            </div>
        `;
        container.appendChild(passengerCard);
    }
}

// Display booking summary
function showSummary() {
    const container = document.getElementById('summary-content');
    const flight = bookingData.selectedFlight;
    const totalPrice = flight.price * bookingData.passengers;
    
    let passengerHTML = '';
    bookingData.passengerDetails.forEach((p, i) => {
        passengerHTML += `
            <div class="summary-item">
                <strong>Passenger ${i + 1}:</strong>
                <span>${p.firstName} ${p.lastName}</span>
            </div>
            <div class="summary-item">
                <span>Email:</span>
                <span>${p.email}</span>
            </div>
            <div class="summary-item">
                <span>Phone:</span>
                <span>${p.phone}</span>
            </div>
        `;
    });
    
    container.innerHTML = `
        <div class="summary-box">
            <h3>Flight Information</h3>
            <div class="summary-item">
                <strong>Flight Number:</strong>
                <span>${flight.flightNo}</span>
            </div>
            <div class="summary-item">
                <strong>Route:</strong>
                <span>${bookingData.origin} → ${bookingData.destination}</span>
            </div>
            <div class="summary-item">
                <strong>Departure Date:</strong>
                <span>${bookingData.departDate} at ${flight.departTime}</span>
            </div>
            ${bookingData.tripType === 'roundtrip' ? `
            <div class="summary-item">
                <strong>Return Date:</strong>
                <span>${bookingData.returnDate} at ${flight.returnTime}</span>
            </div>` : ''}
            <div class="summary-item">
                <strong>Terminal:</strong>
                <span>${flight.terminal}</span>
            </div>
            <div class="summary-item">
                <strong>Fare Type:</strong>
                <span>${flight.fareType}</span>
            </div>
        </div>
        
        <div class="summary-box">
            <h3>Passenger Details</h3>
            ${passengerHTML}
        </div>
        
        <div class="summary-box">
            <h3>Payment Summary</h3>
            <div class="summary-item">
                <span>Price per ticket:</span>
                <span>₱${flight.price.toLocaleString()}</span>
            </div>
            <div class="summary-item">
                <span>Number of passengers:</span>
                <span>${bookingData.passengers}</span>
            </div>
            <div class="total-price">Total: ₱${totalPrice.toLocaleString()}</div>
        </div>
    `;
}

// Confirm booking
function confirmBooking() {
    const refNumber = 'SW' + Date.now().toString().slice(-8);
    document.getElementById('ref-number').textContent = refNumber;
    
    // Log booking data to console
    console.log('=== BOOKING CONFIRMED ===');
    console.log('Reference Number:', refNumber);
    console.log('Booking Data:', bookingData);
    console.log('========================');
    
    goToStep(5);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    const departDate = document.getElementById('depart-date');
    const returnDate = document.getElementById('return-date');
    
    if (departDate) departDate.min = today;
    if (returnDate) returnDate.min = today;

    // Update return date minimum when departure changes
    if (departDate) {
        departDate.addEventListener('change', function() {
            if (returnDate) returnDate.min = this.value;
        });
    }

    // Handle booking form submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Form submitted!');
            
            bookingData.origin = document.getElementById('origin').value;
            bookingData.destination = document.getElementById('destination').value;
            bookingData.departDate = document.getElementById('depart-date').value;
            bookingData.returnDate = document.getElementById('return-date').value;
            bookingData.passengers = parseInt(document.getElementById('passengers').value);
            
            console.log('Booking Data:', bookingData);
            
            // Validation
            if (bookingData.origin === bookingData.destination) {
                alert('Origin and destination cannot be the same!');
                return;
            }
            
            if (bookingData.tripType === 'roundtrip' && bookingData.returnDate <= bookingData.departDate) {
                alert('Return date must be after departure date!');
                return;
            }
            
            console.log('Validation passed, showing flights...');
            showFlights();
            goToStep(2);
        });
    } else {
        console.error('Booking form not found!');
    }

    // Handle passenger form submission
    const passengersForm = document.getElementById('passengers-form');
    if (passengersForm) {
        passengersForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            bookingData.passengerDetails = [];
            
            for (let i = 0; i < bookingData.passengers; i++) {
                bookingData.passengerDetails.push({
                    firstName: document.getElementById(`fname-${i}`).value,
                    lastName: document.getElementById(`lname-${i}`).value,
                    email: document.getElementById(`email-${i}`).value,
                    phone: document.getElementById(`phone-${i}`).value,
                    dob: document.getElementById(`dob-${i}`).value
                });
            }
            
            showSummary();
            goToStep(4);
        });
    }
});