import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api'
});

api.post('/api/auth/register', { name: "test", email: "zxc@gmail.com", password: "123" })
  .then(res => console.log('SUCCESS:', res.status))
  .catch(err => console.log('ERROR:', err.response?.status, err.response?.data));
