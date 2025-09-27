document.getElementById('btnGetLocation').addEventListener('click', getLocation);

function getLocation() {
  const statusEl = document.getElementById('status');
  statusEl.textContent = 'Requesting geolocation...';

  if (!navigator.geolocation) {
    statusEl.textContent = 'Geolocation is not supported by this browser.';
    return;
  }

  navigator.geolocation.getCurrentPosition(showPosition, showError, {
    enableHighAccuracy: true,
    timeout: 15000,
    maximumAge: 0
  });
}

function showPosition(position) {
  var statusEl = document.getElementById('status');
  var serverRespEl = document.getElementById('serverResponse');

  var lat = position.coords.latitude;
  var lon = position.coords.longitude;

  statusEl.textContent = 'Got location: ' + lat + ', ' + lon + '. Sending to server...';

  var body = 'lat=' + encodeURIComponent(lat) + '&lon=' + encodeURIComponent(lon);

  fetch('saveLocation.jsp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body
  })
    .then(function(resp) {
      if (!resp.ok) throw new Error('Server returned ' + resp.status);
      return resp.json();
    })
    .then(function(data) {
      statusEl.textContent = 'Saved successfully!';
      serverRespEl.textContent = JSON.stringify(data, null, 2);
    })
    .catch(function(err) {
      statusEl.textContent = 'Failed to send to server.';
      serverRespEl.textContent = String(err);
    });
}

function showError(error) {
  const statusEl = document.getElementById('status');
  switch (error.code) {
    case error.PERMISSION_DENIED:
      statusEl.textContent = 'User denied the request for Geolocation.';
      break;
    case error.POSITION_UNAVAILABLE:
      statusEl.textContent = 'Location information is unavailable.';
      break;
    case error.TIMEOUT:
      statusEl.textContent = 'The request to get user location timed out.';
      break;
    default:
      statusEl.textContent = 'An unknown error occurred.';
      break;
  }
}
