const btn = document.querySelector("#submit");
const tbody = document.querySelector("#book-list");


btn.addEventListener("click",(event)=>{
	event.preventDefault();
	
  const title = document.querySelector("#title").value;
  const author = document.querySelector("#author").value;
  const isbn = document.querySelector("#isbn").value;
	
	const row=document.createElement("tr");

	const t=document.createElement("td");
	t.textContent=title;
	const a=document.createElement("td");
	a.textContent=author;	
	const i=document.createElement("td");
	i.textContent=isbn;
const deleteCell = document.createElement("td");
deleteCell.innerHTML = '<button type="button" class="delbtn" style="background-color: red" aria-label="Delete book">x</button>';

const deleteBtn = deleteCell.querySelector(".delbtn");

deleteBtn.addEventListener("click", () => {
  row.remove();
});


	row.append(t,a,i,deleteBtn);
	tbody.appendChild(row);

})


