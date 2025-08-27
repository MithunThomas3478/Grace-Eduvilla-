import axios from 'axios';

// നിങ്ങളുടെ backend server-ന്റെ URL ഇവിടെ കൊടുക്കുക
const API = axios.create({ baseURL: 'http://localhost:5000/api' }); // പോർട്ട് നമ്പർ ശരിയാണെന്ന് ഉറപ്പുവരുത്തുക

// ഡെമോ അഭ്യർത്ഥന അയക്കാനുള്ള ഫംഗ്ഷൻ
export const submitDemoRequest = (formData) => API.post('/demo-request', formData);

// ഭാവിയിൽ മറ്റു API കോളുകളും ഇവിടെ ചേർക്കാം
// export const fetchCourses = () => API.get('/courses');