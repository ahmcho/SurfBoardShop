var map = L.map('map').setView([post.geometry.coordinates[1], post.geometry.coordinates[0]], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

L.marker([post.geometry.coordinates[1], post.geometry.coordinates[0]])
.bindPopup(function() {
  var wrapper = document.createElement('div');
  var title = document.createElement('h3');
  title.textContent = post.title;
  var location = document.createElement('p');
  location.textContent = post.location;
  wrapper.append(title, location);
  return wrapper;
})
.addTo(map);

// Toggle edit review form
$('.toggle-edit-form').on('click', function() {
	// toggle the edit button text on click
	$(this).text() === 'Edit' ? $(this).text('Cancel') : $(this).text('Edit');
	// toggle visibility of the edit review form
	$(this).siblings('.edit-review-form').toggle();
});

// Add click listener for clearing of rating from edit/new form
$('.clear-rating').click(function() {
	$(this).siblings('.input-no-rate').click();
});











