function upDate(previewPic) {
  console.log("Mouse over or focus on image");

  console.log("Alt:", previewPic.alt);
  console.log("Source:", previewPic.src);

  document.getElementById("image").innerHTML = previewPic.alt;

  document.getElementById("image").style.backgroundImage =
    "url('" + previewPic.src + "')";
}

function unDo() {
  console.log("Mouse leaves or image loses focus");

  document.getElementById("image").style.backgroundImage = "none";

  document.getElementById("image").innerHTML =
    "Hover over an image or use the Tab key to display it here.";
}

function addTabIndex() {
  console.log("Page loaded");

  let images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }

  console.log("Tabindex added to all images");
}

window.addEventListener("load", addTabIndex);

// Make functions available to HTML event attributes
window.upDate = upDate;
window.unDo = unDo;
