const API = "https://localhost:7222/api";

export async function apiSyncCart(userId, items) {
    await fetch(`${API}/cart/sync/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(items)
    });
}

export async function apiGetCart(userId) {
    const res = await fetch(`${API}/cart/${userId}`);
    return res.ok ? await res.json() : [];
}

export async function apiCheckout(orderData) {
    const res = await fetch(`${API}/orders/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Ошибка заказа");
    }
    return await res.json();
}

export async function apiGetMyOrders(userId) {
    const res = await fetch(`${API}/orders/user/${userId}`);
    return res.ok ? await res.json() : [];
}

export async function apiGetReviews(productId) {
    const res = await fetch(`${API}/reviews/product/${productId}`);
    return res.ok ? await res.json() : [];
}

export async function apiAddReview(reviewData) {
    const res = await fetch(`${API}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewData)
    });
    if (!res.ok) throw new Error("Ошибка отправки отзыва");
    return await res.json();
}

export async function apiUpdateProfile(userId, userData) {
    const res = await fetch(`${API}/users/profile/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
    });
    if (!res.ok) throw new Error("Ошибка обновления профиля");
    return await res.json();
}