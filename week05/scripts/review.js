const params = new URLSearchParams(window.location.search);

let count = Number(localStorage.getItem("reviewCount"));
if (params.has("productName")) {
  count = count + 1;
  localStorage.setItem("reviewCount", count);
}
document.querySelector("#reviewCount").textContent = count;


let productName = "";
for (let i = 0; i < products.length; i++) {
  if (products[i].id === params.get("productName")) {
    productName = products[i].name;
  }
}

document.querySelector("#showProduct").textContent = productName;
document.querySelector("#showRating").textContent = params.get("rating");
document.querySelector("#showDate").textContent = params.get("installDate");
document.querySelector("#showFeatures").textContent = params.getAll("features").join(", ");
document.querySelector("#showReview").textContent = params.get("writtenReview");
document.querySelector("#showName").textContent = params.get("userName");

document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;