const API_URL = "http://localhost:5000/api/users";

export async function getUsers() {
  const res = await fetch(API_URL);
  return await res.json();
}

export async function addUser(user) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return await res.json();
}

export async function updateUser(id, user) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return await res.json();
}

export async function deleteUser(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
}
