const API_URL = "https://jsonplaceholder.typicode.com/posts";
const postsContainer = document.getElementById("posts-container");

async function fetchPosts() {
    try {
        const response = await fetch(API_URL);
        const posts = await response.json();

        posts.forEach(post => {
            createPostCard(post);
        });
    } catch (error) {
        console.error("ডেটা আনতে সমস্যা হয়েছে:", error);
    }
}

function createPostCard(post) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-id", post.id);

    card.innerHTML = `
        <div>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-body">${post.body}</p>
        </div>
        <div class="card-actions">
            <button class="edit-btn" onclick="editPost(${post.id})">Edit</button>
            <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
        </div>
    `;

    postsContainer.appendChild(card);
}

async function editPost(id) {

    const card = document.querySelector(`.card[data-id="${id}"]`);
    const titleElement = card.querySelector(".post-title");
    const currentTitle = titleElement.innerText;

    const newTitle = prompt("নতুন টাইটেল লিখুন:", currentTitle);

    if (newTitle !== null && newTitle.trim() !== "") {
        try {
        
            const response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: id,
                    title: newTitle.trim()
                })
            });

            if (response.ok) {
                titleElement.innerText = newTitle.trim();
            } else {
                alert("আপডেট করতে সমস্যা হয়েছে!");
            }
        } catch (error) {
            console.error("Error updating post:", error);
        }
    }
}

async function deletePost(id) {
    try {
    
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            const card = document.querySelector(`.card[data-id="${id}"]`);
            card.remove();
        } else {
            alert("ডিলিট করতে সমস্যা হয়েছে!");
        }
    } catch (error) {
        console.error("Error deleting post:", error);
    }
}

fetchPosts();