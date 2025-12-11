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

// Chạy hàm khi tải trang
renderProducts();