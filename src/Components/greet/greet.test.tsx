// Greet Should render the text hello and if a name is passed into the Component
// It should render hello followed by the name passed

import { render, screen } from "@testing-library/react";
import Greet from "./greet";

test("Greet renders correctly", () => {
    render(<Greet />);
    const textElement = screen.getByText("Hello");
    expect(textElement).toBeInTheDocument();
});

test("Greet renders With a name", () => {
    render(<Greet name="Tarun" />);
    const textElement = screen.getByText("Hello Tarun");
    expect(textElement).toBeInTheDocument();
});