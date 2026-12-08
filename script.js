const btn = document.querySelector("#btn");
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

	row.append(t,a,i);
	tbody.appendChild(row);

})


