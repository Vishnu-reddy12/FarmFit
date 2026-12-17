let csrfToken = "";

function getErrorMessage(data, statusCode) {
  if (typeof data.detail === "string") return data.detail;
  for (const value of Object.values(data)) {
    if (Array.isArray(value) && typeof value[0] === "string") return value[0];
    if (typeof value === "string") return value;
  }
  return `Authentication request failed (${statusCode}). Please try again.`;
}

async function request(path, { method = "GET", body } = {}) {
  if (method !== "GET" && !csrfToken) {
    await refreshCsrfToken();
  }

  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (method !== "GET") headers["X-CSRFToken"] = csrfToken;

  const response = await fetch(path, {
    method,
    headers,
    credentials: "same-origin",
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(getErrorMessage(data, response.status));
  }
  return data;
}

export async function refreshCsrfToken() {
  const response = await fetch("/api/auth/csrf/", {
    credentials: "same-origin",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || typeof data.csrfToken !== "string") {
    throw new Error(getErrorMessage(data, response.status));
  }
  csrfToken = data.csrfToken;
  return csrfToken;
}

export async function getCurrentUser() {
  await refreshCsrfToken();
  const data = await request("/api/auth/me/");
  return data.user;
}

export async function registerUser({ name, phone, email, password }) {
  return request("/api/auth/register/", {
    method: "POST",
    body: { name, phone, email, password },
  });
}

export async function loginUser({ email, password }) {
  const data = await request("/api/auth/login/", {
    method: "POST",
    body: { email, password },
  });
  csrfToken = "";
  await refreshCsrfToken();
  return data.user;
}

export async function logoutUser() {
  await request("/api/auth/logout/", { method: "POST" });
  csrfToken = "";
  await refreshCsrfToken();
}
