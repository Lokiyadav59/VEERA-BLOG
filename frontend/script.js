
// API CONFIGURATION
const API =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
        ? "http://localhost:5000"
        : "https://veera-blog.onrender.com";

// AUTH DETAILS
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
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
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

    document.getElementById("authTitle").textContent =
        mode === "register" ? "Create Account" : "Welcome Back!";

    document.getElementById("authSubtitle").textContent =
        mode === "register"
            ? "Join VEERA BLOG today"
            : "Login to your account";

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

// AUTHENTICATION FORM
const authForm = document.getElementById("authForm");

if (authForm) {
    authForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("authName").value.trim();
        const email = document.getElementById("authEmail").value.trim();
        const password = document.getElementById("authPassword").value;

        if (authMode === "register" && !name) {
            alert("Please enter your name.");
            return;
        }

        const endpoint =
            authMode === "register" ? "register" : "login";

        const button = document.getElementById("authSubmit");

        button.disabled = true;
        button.textContent = "Please wait...";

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
                alert(data.message || "Authentication failed.");
                return;
            }

            if (!data.token || !data.user) {
                alert("Invalid server response.");
                return;
            }

            localStorage.setItem("veeraToken", data.token);
            localStorage.setItem(
                "veeraUser",
                JSON.stringify(data.user)
            );

            closeAuth();
            authForm.reset();
            updateNavbar();

            alert(data.message || "Welcome to VEERA BLOG!");

        } catch (error) {
            console.error("Authentication Error:", error);
            alert("Server connection failed. Please try again.");
        } finally {
            button.disabled = false;
            button.textContent =
                authMode === "register" ? "Create Account" : "Login";
        }
    });
}

// NAVBAR
function updateNavbar() {
    const user = getUser();
    const nav = document.querySelector(".nav-actions");

    if (!nav) return;

    if (getToken() && user) {
        nav.innerHTML = `
            <span>Welcome, ${escapeHTML(user.name)}</span>
            <button class="login-btn" onclick="logout()">Logout</button>
        `;
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("veeraToken");
    localStorage.removeItem("veeraUser");

    alert("Logged out successfully!");
    location.reload();
}

// CREATE BLOG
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
    const counter = document.getElementById("wordCount");

    if (editor) editor.style.display = "none";
    if (form) form.reset();

    if (counter) {
        counter.textContent = "0 / 10000 characters";
    }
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

        if (!getToken()) {
            alert("Please login first.");
            showAuth("login");
            return;
        }

        const title =
            document.getElementById("blogTitle").value.trim();

        const category =
            document.getElementById("blogCategory").value;

        const content =
            document.getElementById("blogContent").value.trim();

        if (!title || !category || !content) {
            alert("Please fill all blog fields.");
            return;
        }

        const button = document.getElementById("publishBtn");

        button.disabled = true;
        button.textContent = "Publishing...";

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
            console.error("Publish Error:", error);
            alert("Unable to publish. Please try again.");
        } finally {
            button.disabled = false;
            button.textContent = "Publish Your Story →";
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
            throw new Error(posts.message || "Unable to load blogs");
        }

        if (!Array.isArray(posts) || posts.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div>📝</div>
                    <h3>Stories are waiting!</h3>
                    <p>Be the first to share something amazing.</p>
                </div>
            `;
            return;
        }

        const currentUser = getUser();
        const currentUserId = currentUser?._id || currentUser?.id;

        container.innerHTML = posts.map(post => {
            const authorId =
                post.author?._id || post.author?.id;

            const isOwner =
                currentUserId && authorId &&
                String(currentUserId) === String(authorId);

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
                        <span>
                            By ${escapeHTML(post.author?.name || "Unknown")}
                        </span>

                        <span>${escapeHTML(date)}</span>
                    </div>

                    <div class="blog-actions">

                        <button onclick="showComments('${escapeHTML(post._id)}')">
                            Comments (${post.comments?.length || 0})
                        </button>

                        ${isOwner ? `
                            <button onclick="deletePost('${escapeHTML(post._id)}')">
                                Delete
                            </button>
                        ` : ""}

                    </div>
                </article>
            `;
        }).join("");

    } catch (error) {
        console.error("Load Blogs Error:", error);

        container.innerHTML = `
            <p>Unable to load blogs. Please try again later.</p>
        `;
    }
}

// ADD COMMENTS
async function showComments(postId) {
    if (!getToken()) {
        alert("Please login to comment.");
        showAuth("login");
        return;
    }

    const comment = prompt("Enter your comment:");

    if (comment === null) return;

    if (!comment.trim()) {
        alert("Comment cannot be empty.");
        return;
    }

    try {
        const response = await fetch(
            `${API}/api/posts/${postId}/comments`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: JSON.stringify({
                    text: comment.trim()
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Comment failed.");
            return;
        }

        alert("Comment added successfully!");
        await loadBlogs();

    } catch (error) {
        console.error("Comment Error:", error);
        alert("Unable to add comment.");
    }
}

// DELETE BLOG
async function deletePost(postId) {
    if (!confirm("Are you sure you want to delete this blog?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API}/api/posts/${postId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Delete failed.");
            return;
        }

        alert("Blog deleted successfully!");
        await loadBlogs();

    } catch (error) {
        console.error("Delete Error:", error);
        alert("Unable to delete blog.");
    }
}

// START APPLICATION
document.addEventListener("DOMContentLoaded", function () {
    updateNavbar();
    loadBlogs();
});
