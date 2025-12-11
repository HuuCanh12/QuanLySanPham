let products = [
    { id: 101, name: "Laptop Gaming Dell", price: 25000000, image: "https://via.placeholder.com/60" },
    { id: 102, name: "Chuột Logitech G502", price: 1200000, image: "https://via.placeholder.com/60" }
];

function renderProducts() {
    const tableBody = document.getElementById("table-body");
    let htmlContent = "";

    products.forEach((product, index) => {
        htmlContent += `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td><img src="${product.image}" alt="Img"></td>
                <td>
                    <button onclick="editProduct(${index})">Sửa</button>
                    <button onclick="deleteProduct(${index})">Xóa</button>
                </td>
            </tr>
        `;
    });

    tableBody.innerHTML = htmlContent;
}

function handleSave() {
    // 1. Lấy dữ liệu
    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let image = document.getElementById("image").value;

    if(!id || !name) { alert("Vui lòng nhập ID và Tên!"); return; }

    // 2. Kiểm tra tồn tại
    let index = products.findIndex(p => p.id == id);

    if (index >= 0) {
        // Update
        products[index] = { id, name, price, image };
    } else {
        // Create
        products.push({ id, name, price, image });
    }

    // 3. Render lại & Reset form
    renderProducts();
    resetForm();
}

function resetForm() {
    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("image").value = "";
    document.getElementById("id").disabled = false;
}

function deleteProduct(index) {
    if(confirm("Bạn chắc chắn muốn xóa sản phẩm này?")) {
        products.splice(index, 1);
        renderProducts();
    }
}

function editProduct(index) {
    let p = products[index];
    document.getElementById("id").value = p.id;
    document.getElementById("name").value = p.name;
    document.getElementById("price").value = p.price;
    document.getElementById("image").value = p.image;

    // Khóa ID lại khi sửa
    document.getElementById("id").disabled = true;
}

// Chạy hàm khi tải trang
renderProducts();