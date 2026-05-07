import { SUPABASE_URL, SUPABASE_KEY } from "./config.js";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const appContainer = document.getElementById('app');
const createform = document.getElementById('new-destination-form');

createform.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('new-name').value;
    const country = document.getElementById('new-country').value;
    const description = document.getElementById('new-description').value;
    
    if (!name || !country) return alert('Name and Country are required');

    try {
        const { error } = await supabase.from('destinations').insert({
            name, country, description
        });

        if (error) alert(error.message);

        alert('Destination added successfully!');
        createform.reset();
        loadDestinations();

    } catch (error) {
        alert('Failed to add: ' + error.message);
    }
});

async function loadDestinations() {
    appContainer.innerHTML = '<div class="Loader">Loading...</div>';

    try {
        const { data, error } = await supabase
            .from('destinations')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        appContainer.innerHTML = '';

        if (data && data.length === 0) {
            appContainer.innerHTML = '<p>No destinations found.</p>';
            return;
        }

        data.forEach(dest => {
            const card = createDestinationCard(dest);
            appContainer.appendChild(card);
        });
    } catch (error) {
        appContainer.innerHTML = '<p style="color: red;">Error Loading Destination... ' + error.message + '</p>';
    }
}

function createDestinationCard(destination) {
    const card = document.createElement('div');
    card.id = `card-${destination.id}`;

    const imgURL = destination.image_url || 'https://qiibnoinklhqiownslfk.supabase.co/storage/v1/object/public/destinations/gunung%20kinabalu.jpg';

    card.innerHTML = `
        <img src="${imgURL}" alt="${destination.name}" id="img-${destination.id}">
        <div class="info-container" id="info-${destination.id}">
            <h3>${destination.name}, ${destination.country}</h3>
            <p>${destination.description || 'No description available'}</p>
        </div>
    `;

    return card;
}

loadDestinations();
