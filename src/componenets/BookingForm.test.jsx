import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import BookingForm from "./BookingForm";

const availableTimes = ["17:00", "18:00", "19:00"];

const dispatch = jest.fn();
const submitForm = jest.fn();

const today = new Date().toLocaleDateString("sv-SE");

const renderBookingForm = () => {
  return render(
    <MemoryRouter>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </MemoryRouter>
  );
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("BookingForm HTML5 validation", () => {
  test("date input has correct HTML5 attributes", () => {
    renderBookingForm();

    const dateInput = screen.getByLabelText("Choose date");

    expect(dateInput).toHaveAttribute("type", "date");
    expect(dateInput).toHaveAttribute("min", today);
    expect(dateInput).toHaveValue(today);
  });

  test("guests input has correct HTML5 attributes", () => {
    renderBookingForm();

    const guestsInput = screen.getByLabelText("Number of guests");

    expect(guestsInput).toHaveAttribute("type", "number");
    expect(guestsInput).toHaveAttribute("min", "1");
    expect(guestsInput).toHaveAttribute("max", "10");
    expect(guestsInput).toHaveValue(1);
  });

  test("time select contains available booking times", () => {
    renderBookingForm();

    const timeSelect = screen.getByLabelText("Choose time");

    expect(timeSelect).toHaveValue("17:00");

    availableTimes.forEach((time) => {
      expect(
        screen.getByRole("option", { name: time })
      ).toBeInTheDocument();
    });
  });

  test("occasion select contains correct options", () => {
    renderBookingForm();

    expect(
      screen.getByRole("option", { name: "No special occasion" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("option", { name: "Birthday" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("option", { name: "Anniversary" })
    ).toBeInTheDocument();
  });

  test("submit input has correct type", () => {
    renderBookingForm();

    const submitButton = screen.getByRole("button", {
      name: /submit your reservation/i
    });

    expect(submitButton).toHaveAttribute("type", "submit");
  });
});

describe("BookingForm guests validation", () => {
  test.each([1, 5, 10])(
    "accepts valid number of guests: %s",
    (number) => {
      renderBookingForm();

      const guestsInput = screen.getByLabelText("Number of guests");

      fireEvent.change(guestsInput, {
        target: { value: String(number) }
      });

      fireEvent.blur(guestsInput);

      expect(
        screen.queryByText("Number of guests can be 1 - 10")
      ).not.toBeInTheDocument();

      expect(guestsInput).toBeValid();
    }
  );

  test.each([0, -1, 11, 100])(
    "rejects invalid number of guests: %s",
    (number) => {
      renderBookingForm();

      const guestsInput = screen.getByLabelText("Number of guests");

      fireEvent.change(guestsInput, {
        target: { value: String(number) }
      });

      fireEvent.blur(guestsInput);

      expect(
        screen.getByText("Number of guests can be 1 - 10")
      ).toBeInTheDocument();

      expect(guestsInput).toBeInvalid();
    }
  );

  test("rejects an empty number of guests", () => {
    renderBookingForm();

    const guestsInput = screen.getByLabelText("Number of guests");

    fireEvent.change(guestsInput, {
      target: { value: "" }
    });

    fireEvent.blur(guestsInput);

    expect(
      screen.getByText("Number of guests can be 1 - 10")
    ).toBeInTheDocument();
  });
});

describe("BookingForm date validation", () => {
  test("accepts today's date", () => {
    renderBookingForm();

    const dateInput = screen.getByLabelText("Choose date");

    fireEvent.change(dateInput, {
      target: { value: today }
    });

    fireEvent.blur(dateInput);

    expect(
      screen.queryByText("Date cannot be in the past")
    ).not.toBeInTheDocument();

    expect(dateInput).toBeValid();
  });

  test("accepts a future date", () => {
    renderBookingForm();

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const dateInput = screen.getByLabelText("Choose date");

    fireEvent.change(dateInput, {
      target: {
        value: tomorrow.toLocaleDateString("sv-SE")
      }
    });

    fireEvent.blur(dateInput);

    expect(
      screen.queryByText("Date cannot be in the past")
    ).not.toBeInTheDocument();

    expect(dateInput).toBeValid();
  });

  test("rejects a past date", () => {
    renderBookingForm();

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const dateInput = screen.getByLabelText("Choose date");

    fireEvent.change(dateInput, {
      target: {
        value: yesterday.toLocaleDateString("sv-SE")
      }
    });

    fireEvent.blur(dateInput);

    expect(
      screen.getByText("Date cannot be in the past")
    ).toBeInTheDocument();

    expect(dateInput).toBeInvalid();
  });

  test("rejects an empty date", () => {
    renderBookingForm();

    const dateInput = screen.getByLabelText("Choose date");

    fireEvent.change(dateInput, {
      target: { value: "" }
    });

    fireEvent.blur(dateInput);

    expect(
      screen.getByText("Date cannot be in the past")
    ).toBeInTheDocument();
  });
});

describe("BookingForm submit button validation", () => {
  test("submit button is enabled when form is valid", () => {
    renderBookingForm();

    const submitButton = screen.getByRole("button", {
      name: /submit your reservation/i
    });

    expect(submitButton).toBeEnabled();
  });

  test("submit button is disabled when guests are invalid", () => {
    renderBookingForm();

    const guestsInput = screen.getByLabelText("Number of guests");

    fireEvent.change(guestsInput, {
      target: { value: "11" }
    });

    fireEvent.blur(guestsInput);

    const submitButton = screen.getByRole("button", {
      name: /submit your reservation/i
    });

    expect(submitButton).toBeDisabled();
  });

  test("submit button is disabled when date is invalid", () => {
    renderBookingForm();

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const dateInput = screen.getByLabelText("Choose date");

    fireEvent.change(dateInput, {
      target: {
        value: yesterday.toLocaleDateString("sv-SE")
      }
    });

    fireEvent.blur(dateInput);

    const submitButton = screen.getByRole("button", {
      name: /submit your reservation/i
    });

    expect(submitButton).toBeDisabled();
  });

  test("submit button is enabled after correcting invalid input", () => {
    renderBookingForm();

    const guestsInput = screen.getByLabelText("Number of guests");

    const submitButton = screen.getByRole("button", {
      name: /submit your reservation/i
    });

    fireEvent.change(guestsInput, {
      target: { value: "11" }
    });

    fireEvent.blur(guestsInput);

    expect(submitButton).toBeDisabled();

    fireEvent.change(guestsInput, {
      target: { value: "5" }
    });

    fireEvent.blur(guestsInput);

    expect(submitButton).toBeEnabled();
  });
});

describe("BookingForm submission", () => {
  test("calls submitForm with correct reservation data", () => {
    renderBookingForm();

    fireEvent.change(screen.getByLabelText("Choose time"), {
      target: { value: "18:00" }
    });

    fireEvent.change(screen.getByLabelText("Number of guests"), {
      target: { value: "4" }
    });

    fireEvent.blur(screen.getByLabelText("Number of guests"));

    fireEvent.change(screen.getByLabelText("Occasion"), {
      target: { value: "Birthday" }
    });

    const submitButton = screen.getByRole("button", {
      name: /submit your reservation/i
    });

    fireEvent.click(submitButton);

    expect(submitForm).toHaveBeenCalledTimes(1);

    expect(submitForm).toHaveBeenCalledWith({
      time: "18:00",
      numOfGuests: "4",
      occasion: "Birthday",
      date: today
    });
  });

  test("does not submit an invalid form", () => {
    renderBookingForm();

    const guestsInput = screen.getByLabelText("Number of guests");

    fireEvent.change(guestsInput, {
      target: { value: "15" }
    });

    fireEvent.blur(guestsInput);

    const submitButton = screen.getByRole("button", {
      name: /submit your reservation/i
    });

    fireEvent.click(submitButton);

    expect(submitForm).not.toHaveBeenCalled();
  });
});

describe("BookingForm date change", () => {
  test("dispatches selected date when date changes", () => {
    renderBookingForm();

    const dateInput = screen.getByLabelText("Choose date");

    const selectedDate = "2027-12-15";

    fireEvent.change(dateInput, {
      target: { value: selectedDate }
    });

    expect(dispatch).toHaveBeenLastCalledWith(
      new Date(selectedDate)
    );
  });
});