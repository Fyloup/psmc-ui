import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  expectNoAxeViolations,
  keyboard,
  renderInTheme,
  renderInThemes,
  resetTheme,
  THEMES,
} from "../../test/helpers.tsx";
import { Button } from "../Button/Button.tsx";
import { Form } from "../Form/Form.tsx";
import { Select, SelectItem, SelectSection } from "./index.ts";

function countryOptions(disabledOther = false) {
  return [
    <SelectItem key="belgium" id="belgium">
      Belgium
    </SelectItem>,
    <SelectItem key="france" id="france">
      France
    </SelectItem>,
    <SelectItem key="germany" id="germany">
      Germany
    </SelectItem>,
    <SelectItem key="switzerland" id="switzerland">
      Switzerland
    </SelectItem>,
    <SelectItem key="other" id="other" isDisabled={disabledOther}>
      Other (unavailable)
    </SelectItem>,
  ];
}

function sections(): ReactNode {
  return [
    <SelectSection key="europe" title="Europe">
      <SelectItem id="belgium">Belgium</SelectItem>
      <SelectItem id="france">France</SelectItem>
    </SelectSection>,
    <SelectSection key="asia" title="Asia">
      <SelectItem id="japan">Japan</SelectItem>
      <SelectItem id="korea">South Korea</SelectItem>
    </SelectSection>,
  ];
}

describe("Select", () => {
  it("shows the placeholder in ink-subtle until a value is chosen", () => {
    render(
      <Select label="Country" placeholder="Select a country">
        {countryOptions()}
      </Select>,
    );
    const trigger = screen.getByRole("button", { name: /Select a country/ });
    expect(trigger.querySelector(".psmc-ui-select__value")).toHaveAttribute(
      "data-placeholder",
    );
    expect(screen.getByText("Country")).toHaveClass("psmc-ui-field__label");
  });

  it("opens with Enter, moves two options down from the current one and selects it, then returns focus to the trigger", async () => {
    render(
      <Select
        label="Country"
        placeholder="Select a country"
        defaultSelectedKey="belgium"
      >
        {countryOptions()}
      </Select>,
    );
    await keyboard.tab();
    const trigger = screen.getByRole("button", { name: /Belgium/ });
    expect(trigger).toHaveFocus();
    await keyboard.press("{Enter}");
    const list = await screen.findByRole("listbox");
    expect(list).toBeInTheDocument();
    await keyboard.press("{ArrowDown}");
    await keyboard.press("{ArrowDown}");
    await keyboard.press("{Enter}");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(trigger).toHaveTextContent("Germany");
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("closes on Escape and returns focus to the trigger without changing the value", async () => {
    render(
      <Select label="Country" defaultSelectedKey="france">
        {countryOptions()}
      </Select>,
    );
    const trigger = screen.getByRole("button", { name: /France/ });
    await keyboard.tab();
    await keyboard.press("{Enter}");
    await screen.findByRole("listbox");
    await keyboard.press("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
    expect(trigger).toHaveTextContent("France");
  });

  it("marks the selected option with the selected state and the check icon", async () => {
    render(
      <Select label="Country" defaultSelectedKey="france">
        {countryOptions()}
      </Select>,
    );
    await userEvent.click(screen.getByRole("button", { name: /France/ }));
    const france = await screen.findByRole("option", { name: "France" });
    expect(france).toHaveAttribute("data-selected", "true");
    expect(france.querySelector(".psmc-ui-select__check")).not.toBeNull();
    expect(screen.getByRole("option", { name: "Belgium" })).not.toHaveAttribute(
      "data-selected",
    );
  });

  it("names each section after its header", async () => {
    render(
      <Select label="Country" placeholder="Select a country">
        {sections()}
      </Select>,
    );
    await userEvent.click(
      screen.getByRole("button", { name: /Select a country/ }),
    );
    const europe = await screen.findByRole("group", { name: "Europe" });
    const asia = screen.getByRole("group", { name: "Asia" });
    expect(europe).toHaveClass("psmc-ui-select__section");
    expect(
      within(europe).getByRole("option", { name: "France" }),
    ).toBeInTheDocument();
    expect(
      within(asia).getByRole("option", { name: "Japan" }),
    ).toBeInTheDocument();
    expect(
      europe.querySelector(".psmc-ui-select__section-title"),
    ).toHaveTextContent("Europe");
  });

  it("is blocked by a Form submit when required with no value, and shows the PSMC error", async () => {
    const onSubmit = vi.fn();
    render(
      <Form onSubmit={onSubmit}>
        <Select
          label="Country"
          name="country"
          placeholder="Select a country"
          isRequired
          errorMessage="Choose a country."
        >
          {countryOptions()}
        </Select>
        <Button type="submit">Send</Button>
      </Form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(await screen.findByText("Choose a country.")).toHaveClass(
      "psmc-ui-field__error",
    );
    expect(document.querySelector(".psmc-ui-select")).toHaveAttribute(
      "data-invalid",
    );
  });

  it("does not open when disabled", async () => {
    render(
      <Select label="Country" placeholder="Select a country" isDisabled>
        {countryOptions()}
      </Select>,
    );
    const trigger = screen.getByRole("button", { name: /Select a country/ });
    expect(trigger).toBeDisabled();
    await userEvent.click(trigger);
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("does not select a disabled option", async () => {
    const onSelectionChange = vi.fn();
    render(
      <Select
        label="Country"
        defaultSelectedKey="france"
        onSelectionChange={onSelectionChange}
      >
        {countryOptions(true)}
      </Select>,
    );
    await userEvent.click(screen.getByRole("button", { name: /France/ }));
    const other = await screen.findByRole("option", {
      name: "Other (unavailable)",
    });
    expect(other).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(other);
    expect(onSelectionChange).not.toHaveBeenCalled();
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await keyboard.press("{Escape}");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(screen.getByRole("button", { name: /France/ })).toBeInTheDocument();
  });

  it("forwards the ref and keeps the PSMC classes with a consumer className", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Select ref={ref} label="Country" className="hero-select">
        {countryOptions()}
      </Select>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass("psmc-ui-select", "hero-select");
  });

  it.each(THEMES)("renders under data-theme=%s", async (theme) => {
    renderInTheme(
      theme,
      <Select label="Country" placeholder="Select a country">
        {countryOptions()}
      </Select>,
    );
    expect(
      screen.getByRole("button", { name: /Select a country/ }),
    ).toBeInTheDocument();
    resetTheme();
  });

  it("renders the trigger under both themes", () => {
    renderInThemes(
      <Select label="Country" placeholder="Select a country">
        {countryOptions()}
      </Select>,
      (theme) => {
        expect(document.documentElement.getAttribute("data-theme")).toBe(theme);
        expect(
          document.querySelector(".psmc-ui-select__trigger"),
        ).not.toBeNull();
      },
    );
  });

  it("has no axe violations when closed, invalid and open", async () => {
    const { container } = render(
      <Select
        label="Country"
        placeholder="Select a country"
        errorMessage="Choose a country."
        isInvalid
      >
        {countryOptions()}
      </Select>,
    );
    await expectNoAxeViolations(container);
    await userEvent.click(
      screen.getByRole("button", { name: /Select a country/ }),
    );
    await screen.findByRole("listbox");
    await expectNoAxeViolations(document.body);
  });

  it("has no axe violations with sections open", async () => {
    render(
      <Select label="Country" placeholder="Select a country">
        {sections()}
      </Select>,
    );
    await userEvent.click(
      screen.getByRole("button", { name: /Select a country/ }),
    );
    await screen.findByRole("group", { name: "Europe" });
    await expectNoAxeViolations(document.body);
  });
});
