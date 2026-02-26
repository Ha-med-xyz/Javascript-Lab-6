function simplePromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('Promise completed!');
        }, 1000);
    });
}

function fetchUserProfile(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = {
                id: userId,
                email: "johndoe.public@freemail.com",
                name: "John Doe",
                username: "UserDoe"
            };
            resolve(user);
        }, 1000);
    });
}

function fetchUserPosts(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const posts = [
                {
                    postId: 1, userId: userId,
                    title: 'Good morning!',
                    content: 'How is every one doing today?'
                },
                {
                    postId: 2,
                    userId: userId,
                    title: 'I made a promise',
                    content: 'I wont break it!'
                },
                {
                    postId: 3,
                    userId: userId,
                    title: 'Potato',
                    content: 'Tomato'
                }
            ];
            resolve(posts);
        }, 1500);
    });
}

function fetchPostComments(postId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            // 30% chance of failure
            if (Math.random() < 0.3) {
                reject(new Error("Failed to fetch comments"));
                return;
            }

            const comments = [{
                    commentId: 1,
                    postId: 1,
                    username: `Mister_Happy`,
                    comment: `I'm doing great!`
                },
                {
                    commentId: 2,
                    postId: 2,
                    username: `moral_ist`,
                    comment: 'You better not — or else.'
                },
                {
                    commentId: 3,
                    postId: 3,
                    username: `snail`,
                    comment: 'I ate those food'
                }];

            resolve(comments);

        }, 2000);
    });
}

async function fetchDataSequentially(userId) {
    console.log("Starting sequential fetch...");
    const startTime = Date.now();

    try {
        const user = await fetchUserProfile(userId);
        console.log("User profile retrieved");

        const posts = await fetchUserPosts(userId);
        console.log("Posts retrieved");

        for (let post of posts) {
            try {
                const comments = await fetchPostComments(post.postId);
                post.comments = comments;
                console.log(`Comments retrieved for post ${post.postId}`);
            } catch (err) {
                console.error(`Error fetching comments for post ${post.postId}`);
                post.comments = [];
            }
        }

        const endTime = Date.now();
        console.log(`Sequential fetch took ${endTime - startTime}ms`);

        return { user, posts };

    } catch (error) {
        console.error("Error in sequential fetch:", error.message);
    }
}

// Part 3, Task E
async function fetchDataSequentially(userId) {
    console.log("Starting sequential fetch...");
    const startTime = Date.now();

    try {
        const user = await fetchUserProfile(userId);
        console.log("User profile retrieved");

        const posts = await fetchUserPosts(userId);
        console.log("Posts retrieved");

        for (let post of posts) {
            try {
                const comments = await fetchPostComments(post.postId);
                post.comments = comments;
                console.log(`Comments retrieved for post ${post.postId}`);
            } catch (err) {
                console.error(`Error fetching comments for post ${post.postId}`);
                post.comments = [];
            }
        }

        const endTime = Date.now();
        console.log(`Sequential fetch took ${endTime - startTime}ms`);

        return { user, posts };

    } catch (error) {
        console.error("Error in sequential fetch:", error.message);
    }
}

// Part 4, Task G
async function fetchDataSequentially(userId) {
    console.log("Starting sequential fetch...");
    const startTime = Date.now();

    try {
        const user = await fetchUserProfile(userId);
        console.log("User profile retrieved");

        const posts = await fetchUserPosts(userId);
        console.log("Posts retrieved");

        for (let post of posts) {
            try {
                const comments = await fetchPostComments(post.postId);
                post.comments = comments;
                console.log(`Comments retrieved for post ${post.postId}`);
            } catch (err) {
                console.error(`Error fetching comments for post ${post.postId}`);
                post.comments = [];
            }
        }

        const endTime = Date.now();
        console.log(`Sequential fetch took ${endTime - startTime}ms`);

        return { user, posts };

    } catch (error) {
        console.error("Error in sequential fetch:", error.message);
    }
}

const outputDiv = document.getElementById("output");

document.getElementById("sequentialBtn").addEventListener("click", async () => {
    outputDiv.innerHTML = "Loading...";
    const data = await fetchDataSequentially(1);
    displayResults(data, outputDiv);
});

document.getElementById("parallelBtn").addEventListener("click", async () => {
    outputDiv.innerHTML = "Loading...";
    const data = await fetchDataInParallel(1);
    displayResults(data, outputDiv);
});

function displayResults(data, container) {

    container.innerHTML = "";

    if (!data) {
        container.innerHTML = "Error loading data.";
        return;
    }

    const userSection = document.createElement("div");
    userSection.innerHTML = `
        <h2>User Info</h2>
        <p><strong>Name:</strong> ${data.user.name}</p>
        <p><strong>Email:</strong> ${data.user.email}</p>
        <p><strong>Username:</strong> ${data.user.username}</p>
        <hr>
    `;

    container.appendChild(userSection);

    data.posts.forEach(post => {

        const postDiv = document.createElement("div");
        postDiv.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
        `;

        const commentsList = document.createElement("ul");

        if (post.comments.length === 0) {
            const li = document.createElement("li");
            li.textContent = "No comments available.";
            commentsList.appendChild(li);
        } else {
            post.comments.forEach(comment => {
                const li = document.createElement("li");
                li.textContent = `${comment.username}: ${comment.comment}`;
                commentsList.appendChild(li);
            });
        }

        postDiv.appendChild(commentsList);
        container.appendChild(postDiv);
    });
}
