function showImage() {
    let url = document.getElementById("urlBox").value;

    if (url === "") {
        alert("Please enter a URL");
        return;
    }


    let Image = "" + url;

    let img = document.getElementById("imagePreview");
    img.src = Image;
    img.style.display = "block";
}
