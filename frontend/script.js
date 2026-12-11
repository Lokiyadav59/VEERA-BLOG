const API = "http://localhost:5000";

// GET SAVED LOGIN DETAILS
function getToken() {
    return localStorage.getItem("veeraToken");
}

function getUser() {
    try {
        return JSON.parse(localStorage.getItem("veeraUser"));
    } catch {
        return null;
    }
}

// HTML SECURITY
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

// AUTH MODAL
let authMode = "login";

function showAuth(mode) {
    authMode = mode;

    const modal = document.getElementById("authModal");
    const nameField = document.getElementById("authName");
    const submitButton = document.getElementById("authSubmit");

    if (!modal) return;

    modal.style.display = "flex";

    if (nameField) {
        nameField.style.display = mode === "register" ? "block" : "none";
        nameField.required = mode === "register";
    }

    if (submitButton) {
        submitButton.textContent =
            mode === "register" ? "Create Account" : "Login";
    }
}

function closeAuth() {
    const modal = document.getElementById("authModal");
    if (modal) modal.style.display = "none";
}

function switchAuth() {
    showAuth(authMode === "login" ? "register" : "login");
}

// AUTH FORM SUBMIT
const authForm = document.getElementById("authForm");

if (authForm) {
    authForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("authName").value.trim();
        const email = document.getElementById("authEmail").value.trim();
        const password = document.getElementById("authPassword").value;

        const endpoint = authMode === "register" ? "register" : "login";

        try {
            const response = await fetch(`${API}/api/auth/${endpoint}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Authentication failed");
                return;
            }

            localStorage.setItem("veeraToken", data.token);
            localStorage.setItem("veeraUser", JSON.stringify(data.user));

            closeAuth();
            authForm.reset();

            updateNavbar();
            alert("Welcome to VEERA BLOG!");

        } catch (error) {
            alert("Server connection failed. Please check backend.");
        }
    });
}

// NAVBAR UPDATE
function updateNavbar() {
    const user = getUser();
    const nav = document.querySelector(".nav-buttons");

    if (!nav) return;

    if (getToken() && user) {
        nav.innerHTML = `
            <span>Welcome, ${escapeHTML(user.name)}</span>
            <button onclick="logout()">Logout</button>
        `;
    }
}

function logout() {
    localStorage.removeItem("veeraToken");
    localStorage.removeItem("veeraUser");

    updateNavbar();
    alert("Logged out successfully!");
    location.reload();
}

// OPEN BLOG EDITOR
function createPost() {
    if (!getToken()) {
        alert("Please login first to write a blog.");
        showAuth("login");
        return;
    }

    const editor = document.getElementById("blogEditor");

    if (editor) {
        editor.style.display = "flex";
    }
}

// CLOSE BLOG EDITOR
function closeEditor() {
    const editor = document.getElementById("blogEditor");
    const form = document.getElementById("blogForm");

    if (editor) editor.style.display = "none";
    if (form) form.reset();

    const counter = document.getElementById("wordCount");
    if (counter) counter.textContent = "0 / 10000 characters";
}

// CHARACTER COUNTER
const blogContent = document.getElementById("blogContent");

if (blogContent) {
    blogContent.addEventListener("input", function () {
        const counter = document.getElementById("wordCount");

        if (counter) {
            counter.textContent =
                `${blogContent.value.length} / 10000 characters`;
        }
    });
}

// PUBLISH BLOG
const blogForm = document.getElementById("blogForm");

if (blogForm) {
    blogForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const title = document.getElementById("blogTitle").value.trim();
        const category = document.getElementById("blogCategory").value;
        const content = document.getElementById("blogContent").value.trim();

        if (!title || !category || !content) {
            alert("Please fill all blog fields.");
            return;
        }

        const publishButton = document.getElementById("publishBtn");

        if (publishButton) {
            publishButton.disabled = true;
            publishButton.textContent = "Publishing...";
        }

        try {
            const response = await fetch(`${API}/api/posts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: JSON.stringify({
                    title,
                    category,
                    content
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Blog publishing failed.");
                return;
            }

            alert("Your blog has been published successfully!");

            closeEditor();
            await loadBlogs();

        } catch (error) {
            alert("Unable to publish. Please check your server.");
        } finally {
            if (publishButton) {
                publishButton.disabled = false;
                publishButton.textContent = "Publish Blog";
            }
        }
    });
}

// LOAD ALL BLOGS
async function loadBlogs() {
    const container = document.getElementById("blogContainer");

    if (!container) return;

    try {
        const response = await fetch(`${API}/api/posts`);
        const posts = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load blogs");
        }

        if (!posts.length) {
            container.innerHTML = `
                <p class="empty-message">
                    No blogs published yet. Be the first to write!
                </p>
            `;
            return;
        }

        const currentUser = getUser();

        container.innerHTML = posts.map(post => {
            const authorId = post.author?._id;
            const isOwner = currentUser && authorId === currentUser._id;

            const date = post.createdAt
                ? new Date(post.createdAt).toLocaleDateString()
                : "";

            return `
                <article class="blog-card">
                    <span class="blog-category">
                        ${escapeHTML(post.category || "Uncategorized")}
                    </span>

                    <h3>${escapeHTML(post.title)}</h3>

                    <p class="blog-content">
                        ${escapeHTML(post.content)}
                    </p>

                    <div class="blog-meta">
                        <span>By ${escapeHTML(post.author?.name || "Unknown")}</span>
                        <span>${escapeHTML(date)}</span>
                    </div>

                    <div class="blog-actions">
                        <button onclick="showComments('${post._id}')">
                            Comments (${post.comments?.length || 0})
                        </button>

                        ${isOwner ? `
                            <button onclick="deletePost('${post._id}')">
                                Delete
                            </button>
                        ` : ""}
                    </div>
                </article>
            `;
        }).join("");

    } catch (error) {
        container.innerHTML = `
            <p>Unable to load blogs. Please check your backend server.</p>
        `;
    }
}

// SHOW AND ADD COMMENTS
async function showComments(postId) {
    const comment = prompt("Enter your comment:");

    if (comment === null) return;

    if (!comment.trim()) {
        alert("Comment cannot be empty.");
        return;
    }

    if (!getToken()) {
        alert("Please login to comment.");
        showAuth("login");
        return;
    }

    try {
        const response = await fetch(`${API}/api/posts/${postId}/comments`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify({
                text: comment
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Comment failed.");
            return;
        }

        alert("Comment added successfully!");
        loadBlogs();

    } catch (error) {
        alert("Unable to add comment.");
    }
}

// DELETE BLOG
async function deletePost(postId) {
    if (!confirm("Are you sure you want to delete this blog?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/api/posts/${postId}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Delete failed.");
            return;
        }

        alert("Blog deleted successfully!");
        loadBlogs();

    } catch (error) {
        alert("Unable to delete blog.");
    }
}

// START APPLICATION
document.addEventListener("DOMContentLoaded", function () {
    updateNavbar();
    loadBlogs();
});