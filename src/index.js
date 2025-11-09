const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

async function fetchData(url){
    return await fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error occurred: ${response.status}, ${response.statusText}`)
            }
            return response.json();
        })
        .catch(error => {
            return `Error while processing occurred: ${error.message}`;
        });
}

(async () => {
    let data = await fetchData(POSTS_URL);
    console.log(data);
})();

module.exports = {POSTS_URL, fetchData};