/* Sample Data Initialization */

const DataInitializer = {
    hospitals: [
        { id: 1, name: "AIIMS", city: "New Delhi", address: "Ansari Nagar", rating: 4.8, type: "Government/specialized" },
        { id: 2, name: "Apollo Hospital", city: "Chennai", address: "Greams Road", rating: 4.7, type: "Multi-specialty" },
        { id: 3, name: "Fortis Hospital", city: "Mumbai", address: "Mulund Goregaon Link Rd", rating: 4.6, type: "Multi-specialty" },
        { id: 4, name: "Manipal Hospital", city: "Bangalore", address: "HAL Airport Road", rating: 4.5, type: "Multi-specialty" },
        { id: 5, name: "Medanta - The Medicity", city: "Gurgaon", address: "Sector 38", rating: 4.7, type: "Multi-specialty" },
        { id: 6, name: "CMC Vellore", city: "Vellore", address: "Ida Scudder Rd", rating: 4.9, type: "College Hospital" },
        { id: 7, name: "Narayana Health City", city: "Bangalore", address: "Bommasandra Industrial Area", rating: 4.6, type: "Heart Center" },
        { id: 8, name: "Aster CMI Hospital", city: "Bangalore", address: "Hebbal", rating: 4.7, type: "Multi-specialty" },
        { id: 9, name: "Sakra World Hospital", city: "Bangalore", address: "Outer Ring Road, Marathahalli", rating: 4.4, type: "Multi-specialty" },
        { id: 10, name: "Columbia Asia (Manipal)", city: "Bangalore", address: "Yeshwanthpur", rating: 4.3, type: "General" }
    ],

    policies: [
        { id: 1, name: "Jan Arogya Basic", coverage: 500000, premium: 5000, type: "Individual" },
        { id: 2, name: "Family Health Shield", coverage: 1500000, premium: 12000, type: "Family" },
        { id: 3, name: "Senior Citizen Care", coverage: 1000000, premium: 15000, type: "Senior" },
        { id: 4, name: "Premium Global Health", coverage: 5000000, premium: 25000, type: "Premium" }
    ],

    init: () => {
        if (!Storage.isInitialized()) {
            console.log('Initializing sample data...');
            Storage.set(Storage.KEYS.HOSPITALS, DataInitializer.hospitals);
            Storage.set(Storage.KEYS.POLICIES, DataInitializer.policies);

            // Initialize empty arrays for other entities if not exist
            if (!Storage.get(Storage.KEYS.USERS)) Storage.set(Storage.KEYS.USERS, []);
            if (!Storage.get(Storage.KEYS.CLAIMS)) Storage.set(Storage.KEYS.CLAIMS, []);

            console.log('Data initialization complete.');
        }
    }
};

// Auto-run initialization
document.addEventListener('DOMContentLoaded', DataInitializer.init);
