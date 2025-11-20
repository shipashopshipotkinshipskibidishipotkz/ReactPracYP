const API_URL = "https://localhost:7222/api/Products"; 

export async function getProducts() {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error("Ошибка при получении товаров");
    }
    return await response.json();
}
