const API = "https://localhost:7222/api";

export async function apiGetRoles() {
  const res = await fetch(`${API}/roles`);
  const data = await safeJson(res);
  if (!res.ok) throw new Error("Не удалось загрузить роли");
  return data;
}

export async function apiRegister({ userName, email, password, roleId, phone }) {
  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userName, email, password, roleId, phone })
  });

  const data = await safeJson(res);
  if (!res.ok) throw new Error(data?.message || "Ошибка регистрации");
  return data;
}

export async function apiLogin({ email, password }) {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await safeJson(res);
  if (!res.ok) throw new Error(data?.message || "Ошибка входа");
  return data;
}
export async function apiChangePassword({ userId, oldPassword, newPassword }) {
  const res = await fetch(`${API}/auth/change-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, oldPassword, newPassword })
  });

  const data = await safeJson(res);
  if (!res.ok) throw new Error(data?.message || "Ошибка смены пароля");
  return data;
}


async function safeJson(res) {
  try { return await res.json(); }
  catch { return null; }
}