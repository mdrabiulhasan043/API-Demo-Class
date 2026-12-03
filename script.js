const API_URL = "https://jsonplaceholder.typicode.com/posts";
const postsContainer = document.getElementById("posts-container");

// ১. API থেকে সব পোস্ট আনা এবং দেখানো (Read)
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

// ২. ডায়নামিকভাবে কার্ড তৈরি করা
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

// ৩. পোস্ট এডিট করার ফাংশন (Update - PUT Request)
async function editPost(id) {
    // নির্দিষ্ট কার্ডটি খুঁজে বের করা
    const card = document.querySelector(`.card[data-id="${id}"]`);
    const titleElement = card.querySelector(".post-title");
    const currentTitle = titleElement.innerText;

    // ব্রাউজারে prompt() ওপেন করে নতুন টাইটেল চাওয়া
    const newTitle = prompt("নতুন টাইটেল লিখুন:", currentTitle);

    // ইউজার যদি বাতিল (Cancel) না করে এবং খালি না রাখে
    if (newTitle !== null && newTitle.trim() !== "") {
        try {
            // API-তে PUT রিকোয়েস্ট পাঠানো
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

            // API থেকে সফল রেসপন্স আসলে পেজ রিলোড ছাড়াই স্ক্রিনে টাইটেল আপডেট করা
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

// ৪. পোস্ট ডিলিট করার ফাংশন (Delete - DELETE Request)
async function deletePost(id) {
    try {
        // API-তে DELETE রিকোয়েস্ট পাঠানো
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        // API থেকে সফল রেসপন্স আসলে পেজ রিলোড ছাড়াই কার্ডটি DOM থেকে মুছে ফেলা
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

// পেজ লোড হলে পোস্টগুলো দেখাবে
fetchPosts();