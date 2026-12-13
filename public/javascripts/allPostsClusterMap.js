var map = L.map('map', { scrollWheelZoom: false }).setView([39.809734, -98.55562], 3);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

var clusters = L.markerClusterGroup();
posts.features.forEach(function(post) {
    var marker = L.marker([post.geometry.coordinates[1], post.geometry.coordinates[0]]);
    marker.bindPopup(function() {
        var wrapper = document.createElement('div');
        var link = document.createElement('a');
        link.href = '/posts/' + post._id;
        link.textContent = post.title;
        var location = document.createElement('p');
        location.textContent = post.location;
        var excerpt = document.createElement('p');
        excerpt.textContent = (post.description || '').substring(0, 20) + '...';
        wrapper.append(link, location, excerpt);
        return wrapper;
    });
    clusters.addLayer(marker);
});
map.addLayer(clusters);
