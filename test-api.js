const baseUrl = 'http://localhost:3000/api/v1';

async function testInventory() {
    try {
        console.log("--- 1. Creating a new product ---");
        const productResponse = await fetch(`${baseUrl}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: "Test Product " + Date.now(),
                description: "Test description",
                price: 100,
                category: "60b8d266e76e5d1a4c8e7654"
            })
        });
        const productData = await productResponse.json();
        const productId = productData._id;
        console.log("Product created:", productId);

        console.log("\n--- 2. Checking inventory for the new product ---");
        const inventoriesResponse = await fetch(`${baseUrl}/inventories`);
        const inventoriesData = await inventoriesResponse.json();
        const myInventory = inventoriesData.find(inv => inv.product && inv.product._id === productId);
        console.log("Inventory found:", myInventory);

        if (!myInventory) {
            console.error("Inventory not found with product!");
            return;
        }

        console.log("\n--- 3. Adding 50 stock ---");
        const addStockResponse = await fetch(`${baseUrl}/inventories/add-stock`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ product: productId, quantity: 50 })
        });
        const addStockData = await addStockResponse.json();
        console.log("Response after add-stock:", JSON.stringify(addStockData, null, 2));

        console.log("\n--- 4. Reserving 10 items ---");
        const reserveResponse = await fetch(`${baseUrl}/inventories/reservation`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ product: productId, quantity: 10 })
        });
        const reserveData = await reserveResponse.json();
        console.log("Response after reservation:", JSON.stringify(reserveData, null, 2));

        console.log("\n--- 5. Selling 5 items (from reserved) ---");
        const sellResponse = await fetch(`${baseUrl}/inventories/sold`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ product: productId, quantity: 5 })
        });
        const sellData = await sellResponse.json();
        console.log("Response after sold:", JSON.stringify(sellData, null, 2));

        console.log("\n--- 6. Removing 5 stock ---");
        const removeStockResponse = await fetch(`${baseUrl}/inventories/remove-stock`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ product: productId, quantity: 5 })
        });
        const removeStockData = await removeStockResponse.json();
        console.log("Response after remove-stock:", JSON.stringify(removeStockData, null, 2));

        console.log("\n--- API Tests Completed Successfully ---");

    } catch (error) {
        console.error("Error during API tests:");
        console.error(error.message);
    }
}

testInventory();
