const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	let sum = 0;
	let allPrice = document.querySelectorAll(".price");
	allPrice.forEach((price) => {
		sum+=Number(price.textContent);
	})

    //delete if already exist
    let existingRow = document.querySelector(".table-row")
    if(existingRow) existingRow.remove();

	let newRow = document.createElement("tr");
    newRow.classList.add("table-row")

	let cell1 = document.createElement("td");
	cell1.textContent = "Total Price";
	
	let cell2 = document.createElement("td");
	cell2.textContent = sum;
	newRow.appendChild(cell1);
	newRow.appendChild(cell2);
    
    document.querySelector("table").appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);