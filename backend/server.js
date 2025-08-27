// Express.js ലൈബ്രറി import ചെയ്യുന്നു
const express = require('express');

// Express ആപ്ലിക്കേഷൻ ഉണ്ടാക്കുന്നു
const app = express();

// സെർവർ പ്രവർത്തിക്കേണ്ട പോർട്ട് നമ്പർ. സാധാരണയായി 5000 അല്ലെങ്കിൽ 3001 പോലുള്ള ഒരു പോർട്ട് ഉപയോഗിക്കാം.
const PORT = process.env.PORT || 5000;

// പ്രധാന റൂട്ട് (http://localhost:5000/) ടെസ്റ്റ് ചെയ്യാനുള്ള കോഡ്
// ഈ URL ബ്രൗസറിൽ തുറക്കുമ്പോൾ ഒരു സന്ദേശം കാണിക്കും
app.get('/', (req, res) => {
  res.send('Backend Server is running successfully!');
});

// നമ്മുടെ സെർവർ സ്റ്റാർട്ട് ചെയ്യുന്നു
// സെർവർ പ്രവർത്തിച്ചു തുടങ്ങിയാൽ കൺസോളിൽ ഒരു സന്ദേശം കാണിക്കും
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});