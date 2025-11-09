const { test, expect } = require("@jest/globals");

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

test("GET /users returns data in correct format", async () => {
    const res = await fetch(BASE_URL);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
    expect(data[0]).toHaveProperty("id");
    expect(data[0]).toHaveProperty("name");
    expect(data[0]).toHaveProperty("email");
});

test("GET /users/1 returns correct user", async () => {
    const res = await fetch(`${BASE_URL}/1`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(Object.keys(data).length).toBeGreaterThan(0);
    expect(data).toHaveProperty("id");
    expect(data.id).toBe(1);
    expect(data).toHaveProperty("username");
    expect(data).toHaveProperty("email");
    expect(data).toHaveProperty("phone");
});

test("POST /users posts correct user", async () => {
    const body = {"name": "Cassius Thundercock", "username": "Lt.Roger", "email": "whatisbodycam21@gmail.com"};

    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    });
    expect(res.status).toBe(201);
    const data = await res.json();
    expect(Object.keys(data).length).toBe(Object.keys(body).length + 1);
    expect(data).toHaveProperty("id");
    expect(data).toHaveProperty("name");
    expect(data).toHaveProperty("username");
    expect(data).toHaveProperty("email");
});

test("PUT /users/1 updates correct user", async () => {
    const body = {"id": 1, "name": "Cassius Thundercock", "username": "Lt.Roger", "email": "whatisbodycam21@gmail.com"};

    const res = await fetch(`${BASE_URL}/1`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    });
    expect(res.status).toBe(200);
    const data = await res.json();

    expect(Object.keys(data).length).toBeGreaterThan(0);
    expect(data).toEqual(body);
});

test("DELETE /users/1 delets correct user", async () => {
    const res = await fetch(`${BASE_URL}/1`, { method: "DELETE" });
    expect([200, 204]).toContain(res.status);
    const data = await res.json();
    expect(data).toEqual({});
})