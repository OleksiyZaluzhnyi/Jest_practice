const { test, expect } = require("@jest/globals");

// --- jest.fn() ---
test("jest.fn basic mock", () => {
    const myFn = jest.fn();
    myFn(1, 2);

    expect(myFn).toHaveBeenCalled();
    expect(myFn).toHaveBeenCalledWith(1, 2);
});

test("jest.fn with return value", () => {
    const mockFetchData = jest.fn(() => ({ id: 1 }));
    expect(mockFetchData()).toEqual({ id: 1 });
});

// --- jest.spyOn() ---
test("jest.spyOn example", () => {
    const obj = {
        add: (a, b) => a + b,
    };

    const spy = jest.spyOn(obj, "add");
    obj.add(3, 5);

    expect(spy).toHaveBeenCalled();
    expect(spy).toHaveBeenCalledWith(3, 5);

    spy.mockImplementation(() => 42);
    expect(obj.add(3, 2)).toBe(42);

    spy.mockRestore();
});

// --- jest.mock() ---
jest.mock("../src/fetchData", () => ({
    fetchData: jest.fn(),
}));

test("jest.mock() example", async () => {
    const { fetchData } = require("../src/fetchData");
    fetchData.mockResolvedValue({ id: 1, name: "Alex", age: 41 });

    const user = await fetchData();

    expect(user).toEqual({ id: 1, name: "Alex", age: 41 });
    expect(fetchData).toHaveBeenCalledTimes(1);
});
