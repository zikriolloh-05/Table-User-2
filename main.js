let box = document.querySelector(".box");
let btnLight = document.querySelector(".btnLight");
let btnDark = document.querySelector(".btnDark");
let body = document.querySelector("body");
let navbar = document.querySelector(".navbar");
let navbarTop = document.querySelector(".navbarTop");

btnLight.onclick = () => {
    body.classList.remove("bodyDark");
    body.classList.add("bodyLight");
    navbar.style.backgroundColor = "white"
}
btnDark.onclick = () => {
    body.classList.remove("bodyLight");
    body.classList.add("bodyDark");
    navbar.style.backgroundColor = "rgba(0, 0, 0, 0.354)"
}
let api = "https://6852622e0594059b23cd4299.mockapi.io/data/users";

// ? add Modal
let addModal = document.querySelector(".addModal");
let addForm = document.querySelector(".addForm");
let divBtnx = document.querySelector(".divBtnx");
let addSelectStatus = document.querySelector(".addSelectStatus");
let AddSelectCity = document.querySelector(".AddSelectCity");
let btnAddSave = document.querySelector(".btnAddSave");
let btnAddCancel = document.querySelector(".btnAddCancel");
let btnAddUser = document.querySelector(".btnAddUser");
let search = document.querySelector(".search");
let selectStatus = document.querySelector(".selectStatus");
let selectCity = document.querySelector(".selectCity");
let btnx = document.querySelector(".btnx");
// ? 3 dot
let dotModal = document.querySelector(".dotModal");
let btnInfo = document.querySelector(".btnInfo");
let btnEdit = document.querySelector(".btnEdit");
let btnDelete = document.querySelector(".btnDelete");
// ? edit Modal
let editModal = document.querySelector(".editModal");
let editForm = document.querySelector(".editForm");
let editSelectStatus = document.querySelector(".editSelectStatus");
let editSelectCity = document.querySelector(".editSelectCity");
let btnEditSave = document.querySelector(".btnEditSave");
let btnEditCancel = document.querySelector(".btnEditCancel");
let idx = null;
let taskValue = null;
let idDelete = null;
// ? info Modal
let infoModal = document.querySelector(".infoModal");
let infoimage = document.querySelector(".infoimage");
let infoName = document.querySelector(".infoName");
let infoPhone = document.querySelector(".infoPhone");
let infoAdres = document.querySelector(".infoAdres");
let infoStatus = document.querySelector(".infoStatus");
let infoCity = document.querySelector(".infoCity");
let btnxInfo = document.querySelector(".btnxInfo");

btnEditCancel.onclick = () => {
    editModal.close();
    editForm.reset();
}

btnAddCancel.onclick = () => {
    addModal.close();
    addForm.reset();
}

btnxInfo.onclick = () => {
    infoModal.close();
}

btnx.onclick = () => {
    addModal.close();
    addForm.reset();
}

selectCity.onclick = () => {
    getData();
}

btnAddCancel.onclick = () => {
    addModal.close();
    addForm.reset();
}

selectStatus.onclick = () => {
    getData();
}

search.oninput = () => {
    getData();
}

btnAddUser.onclick = () => {
    addModal.showModal();
    addForm.onsubmit = (e) => {
        e.preventDefault();
        let obj = {
            city: addForm["AddSelectCity"].value,
            adres: addForm["imail"].value,
            name: addForm["name"].value,
            phone: addForm["phone"].value,
            image: addForm["image"].value,
            status: addForm["addSelectStatus"].value,
        }
        addData(obj);
        getData();
        addModal.close();
        addForm.reset();
    }
}

editForm.onsubmit = (e) => {
    e.preventDefault();
    let obj = {
        city: editForm["editSelectCity"].value,
        status: editForm["editSelectStatus"].value === "true",
        adres: editForm["imail"].value,
        image: editForm["image"].value,
        phone: editForm["phone"].value,
        name: editForm["name"].value,
    }
    editData(idx, obj);
    editModal.close();
    editForm.reset();
}


// ? get Data
async function getData() {
    try {
        let data = await fetch(api);
        let orders = await data.json();
        let searchValue = search.value.trim().toLowerCase();
        let selectStatusValue = selectStatus.value;
        let selectCityValue = selectCity.value;

        orders = orders.filter((item) => {
            if (selectStatusValue === "all") return true;
            if (selectStatusValue === "true") return item.status;
            if (selectStatusValue === "false") return !item.status;
            return true;
        })
        orders = orders.filter((item) => {
            if (selectCityValue === "all") return true;
            return item.city.toLowerCase() === selectCityValue.toLowerCase();
        })

        if (searchValue) {
            orders = orders.filter(e => e.name.toLowerCase().includes(searchValue));
        }
        showData(orders);

    } catch (error) {
        console.log(error);
    }
}

// ? add Data
async function addData(obj) {
    await fetch(api, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
    })
    getData();
}

// ? edit Data
async function editData(id, obj) {
    await fetch(`${api}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
    })
    getData();
}

function updateForm(task) {
    idx = task.id;
    editForm["editSelectCity"].value = task.city;
    editForm["editSelectStatus"].value = task.status;
    editForm["imail"].value = task.adres;
    editForm["image"].value = task.image;
    editForm["name"].value = task.name;
    editForm["phone"].value = task.phone;
}
btnEdit.onclick = () => {
    if (taskValue) {
        updateForm(taskValue)
        editModal.showModal();
        dotModal.close();
    }
}

async function deleteData(id) {
    await fetch(`${api}/${id}`, { method: "DELETE" });
    getData();
}

btnDelete.onclick = () => {
    if (taskValue) {
        deleteData(taskValue.id);
        dotModal.close();
    }
}

async function showUserInfo(task) {
    infoimage.src = task.image;
    infoimage.style.borderRadius = "50%"
    infoimage.style.width = "100px"
    infoimage.style.height = "100px"
    infoAdres.innerHTML = task.adres;
    infoName.innerHTML = task.name;
    infoCity.innerHTML = `<b>city:</b>` + task.city;
    infoStatus.innerHTML = `<b>Status</b>` + task.status;
    infoPhone.innerHTML = `<b>Phone:</b>` + task.phone;
    infoModal.showModal();
}

btnInfo.onclick = () => {
    if (taskValue) {
        showUserInfo(taskValue);
        dotModal.close();
    }
}



function showData(orders) {
    box.innerHTML = "";
    orders.forEach((task) => {
        let tr = document.createElement("tr");
        let name = document.createElement("h3");
        name.innerHTML = task.name;
        let adres = document.createElement("span");
        adres.innerHTML = task.adres;
        adres.classList.add("adres");
        let divAdres = document.createElement("div");
        divAdres.classList.add("divAdres");
        let image = document.createElement("img");
        image.classList.add("image");
        image.src = task.image;
        let city = document.createElement("td");
        city.innerHTML = task.city;
        let divStatus = document.createElement("div");
        divStatus.classList.add("divStatus");
        let status = document.createElement("td");
        // status.innerHTML = task.status;
        if (task.status) {
            divStatus.style.backgroundColor = "green";
            divStatus.style.color = "white";
            divStatus.style.height = "30px";
            divStatus.style.width = "100px";
            divStatus.style.textAlign = "center";
            task.status.innerHTML = "Active";
            status.style.color = "white";
            divStatus.innerHTML = "Active";
            divStatus.style.fontSize = "18px"

        } else {
            divStatus.style.backgroundColor = "red";
            divStatus.style.color = "white";
            divStatus.style.height = "30px";
            divStatus.style.width = "100px";
            divStatus.style.placeItems = "center";
            divStatus.style.textAlign = "center";
            task.status.innerHTML = "inActive";
            status.style.color = "white";
            status.style.fontSize = "18px";
            divStatus.style.fontSize = "20px";
            divStatus.innerHTML = "inActive";
        }

        let phone = document.createElement("td");
        phone.innerHTML = task.phone;
        let NameDiv = document.createElement("div");
        NameDiv.classList.add("nameDiv");
        let dot = document.createElement("span");
        dot.innerHTML = "...";
        dot.classList.add("dot");
        dot.onclick = () => {
            idDelete = task.id;
            taskValue = task;
            dotModal.showModal();
        }


        divAdres.append(name, adres);
        divStatus.append(status);
        NameDiv.append(image, divAdres);
        tr.append(NameDiv, city, divStatus, phone, dot);
        box.append(tr);
    })
}

getData();