const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const bookmarkForm = document.getElementById("bookmark-form");
const bookmarkList = document.getElementById("bookmark-list");

bookmarkForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const websiteUrl = new URL(urlInput.value);

    if (websiteUrl.protocol !== "https:" && websiteUrl.protocol !== "http:") {
        alert("Please enter an HTTP or HTTPS website URL.");
        return;
    }

    const listItem = document.createElement("li");
    const link = document.createElement("a");

    link.textContent = titleInput.value;
    link.href = websiteUrl.href;

    listItem.appendChild(link);
    bookmarkList.appendChild(listItem);

    bookmarkForm.reset();
});