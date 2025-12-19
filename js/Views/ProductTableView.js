function ProductTableView() {
    const products = [
        { id: 101, name: "Dirty Slipper", price: "₱250.00", stock: 15 },
        { id: 102, name: "Broken Pencil", price: "₱25.00", stock: 8 },
        { id: 103, name: "Dirty Tissue", price: "₱5.00", stock: 25 },
        { id: 104, name: "Dead Mouse", price: "₱85.00", stock: 10 }
    ];

    let tableRows = products.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.price}</td>
            <td>${p.stock}</td>
        </tr>
    `).join('');

    return `
        ${Navbar()}
        <div class="main-content">
            <h2>Product Inventory</h2>
            <table border="1" style="width:100%; text-align:left; border-collapse: collapse;">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Stock Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
        </div>
    `;
}