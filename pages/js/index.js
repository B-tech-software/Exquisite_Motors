document.addEventListener("DOMContentLoaded", function() {
    // Initialize Animate On Scroll (AOS)
    AOS.init();
});


// The functns for the Inventory page--------------------------------------------------------------------//
document.addEventListener("DOMContentLoaded", function() {

    const cars = [
        {
            make: "Porsche",
            model: "911 GT3",
            year: "2023",
            price: "$185,000",
            image: "https://files.porsche.com/filestore/image/multimedia/none/992-gt3-rs-modelimage-sideshot/model/cfbb8ed3-1a15-11ed-810a-005056bdadd3/porsche-model.png",
            description: "A track-focused beast with a high-revving naturally aspirated engine. Pure driving exhilaration."
        },
        {
            make: "Ferrari",
            model: "Roma",
            year: "2023",
            price: "$222,620",
            image: "https://cdn.motor1.com/images/mgl/GZ79j/s3/ferrari-488-pista-spider.jpg",
            description: "Italian elegance meets blistering performance. The Roma is a timeless grand tourer for the modern age."
        },
        {
            make: "Lamborghini",
            model: "Huracán EVO",
            year: "2022",
            price: "$261,274",
            image: "https://www.topgear.com/sites/default/files/images/news-article/2019/01/1d133215281a7a241901dd1497262077/181219_a_042_c_web.jpg",
            description: "Unleash the roar of the V10 engine. The Huracán EVO is designed to amplify your driving senses."
        },
        {
            make: "Aston Martin",
            model: "DBS Superleggera",
            year: "2023",
            price: "$335,000",
            image: "https://www.topgear.com/sites/default/files/2022/08/DSC06834.jpg",
            description: "A brute in a suit. The DBS Superleggera combines savage performance with timeless British style."
        },
        {
            make: "Mercedes-Benz",
            model: "AMG GT R",
            year: "2022",
            price: "$165,000",
            image: "https://images.dealer.com/ddc/vehicles/2023/Mercedes-Benz/G-Class/SUV/color/Polar%20White-040-64,64,64-640-en_US.jpg",
            description: "Born on the track, built for the road. The 'Beast of the Green Hell' offers unrivaled track performance."
        },
        {
            make: "Lamborghini",
            model: "Urus",
            year: "2023",
            price: "$233,995",
            image: "https://www.topgear.com/sites/default/files/cars-car/image/2021/11/26333_urus.jpg",
            description: "The world's first Super Sport Utility Vehicle, where luxury, sportiness, and performance meet."
        },
        {
            make: "Porsche",
            model: "Taycan Turbo S",
            year: "2024",
            price: "$194,900",
            image: "https://files.porsche.com/filestore/image/multimedia/none/e3-2nd-gts-st-taycan-gts-st-modelimage-sideshot/model/1d139e71-871d-11ec-810a-005056bbdc38/porsche-model.png",
            description: "The soul of Porsche, electrified. Unprecedented performance in a breathtakingly beautiful package."
        },
        {
            make: "Ferrari",
            model: "SF90 Stradale",
            year: "2023",
            price: "$625,000",
            image: "https://www.topgear.com/sites/default/files/2022/08/1_FERRARI_SF90_SPIDER.jpg",
            description: "A paradigm shift in hypercar performance, combining a V8 with three electric motors for 1000hp."
        }
    ];

    const carGrid = document.getElementById('car-grid');
    const makeFilter = document.getElementById('makeFilter');
    const modelFilter = document.getElementById('modelFilter');
    const yearFilter = document.getElementById('yearFilter');
    const searchInput = document.getElementById('search-input');
    const noResults = document.getElementById('no-results');

    // Populate the dropdowns with unique values from the car data
    function populateFilters() {
        const makes = [...new Set(cars.map(car => car.make))].sort();
        const models = [...new Set(cars.map(car => car.model))].sort();
        const years = [...new Set(cars.map(car => car.year))].sort((a, b) => b - a);
        
        // This was the error: Populating the options without clearing them first.
        // The corrected code below clears existing options before adding new ones.
        makeFilter.innerHTML = '<option value="all" selected>All Makes</option>';
        modelFilter.innerHTML = '<option value="all" selected>All Models</option>';
        yearFilter.innerHTML = '<option value="all" selected>All Years</option>';
        
        makes.forEach(make => {
            const option = document.createElement('option');
            option.value = make;
            option.textContent = make;
            makeFilter.appendChild(option);
        });

        models.forEach(model => {
            const option = document.createElement('option');
            option.value = model;
            option.textContent = model;
            modelFilter.appendChild(option);
        });
        
        years.forEach(year => {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            yearFilter.appendChild(option);
        });
    }

    // Function to display cars in the grid
    function displayCars(carList) {
        carGrid.innerHTML = '';
        if (carList.length === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }

        carList.forEach(car => {
            const carCardHTML = `
                <div class="col" data-aos="fade-up">
                    <div class="card h-100 shadow-sm car-card">
                        <img src="${car.image}" class="card-img-top" alt="${car.make} ${car.model}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${car.make} ${car.model}</h5>
                            <p class="card-text text-muted">${car.description}</p>
                            <div class="mt-auto d-flex justify-content-between align-items-center">
                                <span class="badge bg-secondary">Year: ${car.year}</span>
                                <span class="price">${car.price}</span>
                            </div>
                        </div>
                        <div class="card-footer bg-white border-top-0 pt-0">
                           <a href="#" class="btn btn-primary w-100">View Details</a>
                        </div>
                    </div>
                </div>`;
            carGrid.innerHTML += carCardHTML;
        });
        AOS.refresh(); // Refresh AOS to apply animations to new elements
    }

    // Function to filter and display cars
    function filterCars() {
        const selectedMake = makeFilter.value;
        const modelQuery = modelFilter.value.toLowerCase().trim();
        const yearQuery = yearFilter.value;
        const searchQuery = searchInput.value.toLowerCase().trim();
    
        let filteredCars = cars.filter(car => {
            const makeMatch = selectedMake === 'all' || car.make === selectedMake;
            const modelMatch = selectedModel === 'all' || car.model === selectedModel;
            const yearMatch = selectedYear === 'all' || car.year.toString() === selectedYear;

            // Combine all text content for a general search
            const fullText = `${car.make} ${car.model} ${car.year} ${car.description}`.toLowerCase();
            const searchMatch = fullText.includes(searchQuery);

            return makeMatch && modelMatch && yearMatch && searchMatch;
        });
        
        displayCars(filteredCars);
    }
    
    // Initial Load - This ensures all cars are shown when the page first opens
    populateFilters();
    displayCars(cars);

    // Add event listeners to all filter controls
    makeFilter.addEventListener('change', filterCars);
    modelFilter.addEventListener('change', filterCars);
    yearFilter.addEventListener('change', filterCars);
    searchInput.addEventListener('input', filterCars); // Use 'input' for real-time searching as user types
});