import { render, screen } from "@testing-library/react";
import { initializeTimes, updateTimes } from "./App";
import { fetchAPI } from "./api";
import BookingForm from "./componenets/BookingForm";


test('Renders the BookingForm heading', () => {
    render(<BookingForm />);
    const headingElement = screen.getByText("Book Now");
    expect(headingElement).toBeInTheDocument();
})

describe("initializeTimes", () => {
  test("returns an array of available booking times", () => {
    const result = initializeTimes();

    expect(Array.isArray(result)).toBe(true);
  });

  test("returns a non-empty array", () => {
    const result = initializeTimes();

    expect(result.length).toBeGreaterThan(0);
  });

  test("returns available times for today's date", () => {
    const today = new Date();
    const expectedTimes = fetchAPI(today);

    expect(initializeTimes()).toEqual(expectedTimes);
  });
});

describe("updateTimes", () => {
  test("returns available times for the selected date", () => {
    const state = ["17:00", "18:00", "19:00"];
    const selectedDate = new Date(2026, 11, 15);

    const result = updateTimes(state, selectedDate);
    const expectedTimes = fetchAPI(selectedDate);

    expect(result).toEqual(expectedTimes);
  });

  test("replaces the previous state with new available times", () => {
    const state = ["10:00", "11:00"];
    const selectedDate = new Date(2026, 11, 20);

    const result = updateTimes(state, selectedDate);

    expect(result).not.toEqual(state);
    expect(result).toEqual(fetchAPI(selectedDate));
  });

  test("does not mutate the previous state", () => {
    const state = ["17:00", "18:00"];
    const selectedDate = new Date(2026, 11, 20);

    updateTimes(state, selectedDate);

    expect(state).toEqual(["17:00", "18:00"]);
  });
});