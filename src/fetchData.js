const fetchData = () => fetch('https://jsonplaceholder.typicode.com/users/1').then(r => r.json());

module.exports = { fetchData };