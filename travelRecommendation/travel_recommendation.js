const searchbtn = document.getElementById('searchbtn')
const clearbtn = document.getElementById('clearbtn')

const container = document.getElementById('searchDisplay')
const api = 'travel_recommendation_api.json'

searchbtn.addEventListener('click', async () => {
    container.innerHTML = ''
    const query = document.getElementById('placeSearch').value.toLowerCase()

    const response = await fetch(api)
    const data = await response.json()

    let results = []

    if (query.includes('beach')) {
        results = data.beaches
    } 
    else if (query.includes('temple')) {
        results = data.temples
    } 
    else {
        const country = data.countries.find(c => c.name.toLowerCase().includes(query))
        if (country) {
            results = country.cities
        }
    }

    
    if (results.length > 0) {
        results.forEach(place => {
            container.innerHTML += `
                <div class="place">
                    <img src="${place.imageUrl}" alt="${place.name}">
                    <h3>${place.name}</h3>
                    <p>${place.description}</p>
                    <button class="navbtn">Visit</button>
                </div>`
        })
    } else {
        container.innerHTML = `<p style="color:white;">No results found for "${query}".</p>`
    }
})

clearbtn.addEventListener('click', () => {
    container.innerHTML = '';
    document.getElementById('placeSearch').value = '';
});
