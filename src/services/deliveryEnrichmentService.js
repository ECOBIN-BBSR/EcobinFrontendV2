
import { getUsersByIds } from "./userServices";
import { getProductsByIds } from "./productService";

export const enrichDeliveries = async (deliveries) => {
    if (!Array.isArray(deliveries) || deliveries.length === 0) {
        return [];
    }

    const getValue = (item, camelCase, pascalCase) =>
        item[camelCase] ?? item[pascalCase];

    // Collect unique user IDs
    const userIds = [
        ...new Set(
            deliveries.flatMap((delivery) => [
                getValue(delivery, "sellerId", "SellerId"),
                getValue(delivery, "collectorId", "CollectorId")
            ]).filter((id) => id != null)
        )
    ];

    // Collect unique product IDs
    const productIds = [
        ...new Set(
            deliveries
                .map((delivery) =>
                    getValue(delivery, "productId", "ProductId")
                )
                .filter((id) => id != null)
        )
    ];

    // Fetch users and products independently
    const [usersResult, productsResult] = await Promise.allSettled([
        userIds.length ? getUsersByIds(userIds) : Promise.resolve([]),
        productIds.length ? getProductsByIds(productIds) : Promise.resolve([])
    ]);

    const users =
        usersResult.status === "fulfilled" &&
        Array.isArray(usersResult.value)
            ? usersResult.value
            : [];

    const products =
        productsResult.status === "fulfilled" &&
        Array.isArray(productsResult.value)
            ? productsResult.value
            : [];

    // Create lookup maps
    const userMap = new Map(
        users.map((user) => [
            String(user.id ?? user.Id),
            user
        ])
    );

    const productMap = new Map(
        products.map((product) => [
            String(product.id ?? product.Id),
            product
        ])
    );

    // Attach actual records to each delivery
    return deliveries.map((delivery) => {
        const sellerId = getValue(
            delivery, "sellerId", "SellerId"
        );

        const collectorId = getValue(
            delivery, "collectorId", "CollectorId"
        );

        const productId = getValue(
            delivery, "productId", "ProductId"
        );

        return {
            ...delivery,

            seller: sellerId != null
                ? userMap.get(String(sellerId)) ?? null
                : null,

            collector: collectorId != null
                ? userMap.get(String(collectorId)) ?? null
                : null,

            product: productId != null
                ? productMap.get(String(productId)) ?? null
                : null
        };
    });
};
