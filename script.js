let inventory = [];
let orders = [];
let productId = 1;
let orderId = 1;

function updateInventoryTable() {
    const table = document.getElementById("inventoryTable");
    table.innerHTML = "";
    inventory.forEach(item => {
        const row = `<tr class="${item.stock < item.reorder ? 'low-stock' : ''}">
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.stock}</td>
            <td>${item.reorder}</td>
        </tr>`;
        table.innerHTML += row;
    });
    updateReports();
    updateOrderProductList();
}

function updateOrderTable() {
    const table = document.getElementById("ordersTable");
    table.innerHTML = "";
    orders.forEach(order => {
        const row = `<tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>${order.quantity}</td>
            <td>${order.status}</td>
            <td><button class="btn btn-warning btn-sm" onclick="updateOrderStatus(${order.id})">Mark Shipped</button></td>
        </tr>`;
        table.innerHTML += row;
    });
    updateReports();
}

function updateReports() {
    document.getElementById("totalProducts").textContent = inventory.length;
    document.getElementById("lowStock").textContent = inventory.filter(i => i.stock < i.reorder).length;
    document.getElementById("pendingOrders").textContent = orders.filter(o => o.status === "Pending").length;
}

function updateOrderProductList() {
    const select = document.getElementById("orderProduct");
    select.innerHTML = "";
    inventory.forEach(item => {
        if (item.stock > 0) {
            select.innerHTML += `<option value="${item.id}">${item.name}</option>`;
        }
    });
}

function addProduct() {
    const name = document.getElementById("productName").value;
    const stock = parseInt(document.getElementById("productStock").value);
    const reorder = parseInt(document.getElementById("reorderLevel").value);

    if (name && stock >= 0 && reorder >= 0) {
        inventory.push({ id: productId++, name, stock, reorder });
        updateInventoryTable();
        document.getElementById("productName").value = "";
        document.getElementById("productStock").value = "";
        document.getElementById("reorderLevel").value = "";
    }
}

function placeOrder() {
    const customer = document.getElementById("customerName").value;
    const productIdSelected = parseInt(document.getElementById("orderProduct").value);
    const quantity = parseInt(document.getElementById("orderQuantity").value);

    const product = inventory.find(p => p.id === productIdSelected);

    if (customer && product && quantity > 0 && product.stock >= quantity) {
        orders.push({ id: orderId++, customer, product: product.name, quantity, status: "Pending" });
        product.stock -= quantity;
        updateInventoryTable();
        updateOrderTable();
        document.getElementById("customerName").value = "";
        document.getElementById("orderQuantity").value = "";
    }
}

function updateOrderStatus(id) {
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = "Shipped";
        updateOrderTable();
    }
}
