// Filters the blog list as you type, matching titles, tags and post text
const searchInput = document.getElementById('blog-search');
const posts = [...document.querySelectorAll('.blog-list-item')];
const noResults = document.getElementById('no-results');

searchInput.addEventListener('input', () => {
    const term = searchInput.value.trim().toLowerCase();
    posts.forEach(post => { post.hidden = !post.dataset.search.includes(term); });
    noResults.hidden = posts.some(post => !post.hidden);
});
