const select = document.querySelector("#productName");

for (let i = 0; i < products.length; i++) {
  const option = document.createElement("option");
  option.value = products[i].id;       
  option.textContent = products[i].name; 
  select.appendChild(option);
}

document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;