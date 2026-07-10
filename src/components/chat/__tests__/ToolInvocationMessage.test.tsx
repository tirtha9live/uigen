import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationMessage } from "../ToolInvocationMessage";
import type { ToolInvocation } from "ai";

afterEach(() => {
  cleanup();
});

function buildInvocation(overrides: Partial<ToolInvocation>): ToolInvocation {
  return {
    toolCallId: "call-1",
    toolName: "str_replace_editor",
    args: {},
    state: "result",
    result: "Success",
    ...overrides,
  } as ToolInvocation;
}

test("shows a friendly message for creating a file", () => {
  render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        args: { command: "create", path: "src/App.jsx" },
      })}
    />
  );

  expect(screen.getByText("Creating src/App.jsx")).toBeDefined();
});

test("shows a friendly message for editing a file via str_replace", () => {
  render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        args: { command: "str_replace", path: "src/Card.jsx" },
      })}
    />
  );

  expect(screen.getByText("Editing src/Card.jsx")).toBeDefined();
});

test("shows a friendly message for editing a file via insert", () => {
  render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        args: { command: "insert", path: "src/Card.jsx" },
      })}
    />
  );

  expect(screen.getByText("Editing src/Card.jsx")).toBeDefined();
});

test("shows a friendly message for viewing a file", () => {
  render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        args: { command: "view", path: "src/Card.jsx" },
      })}
    />
  );

  expect(screen.getByText("Viewing src/Card.jsx")).toBeDefined();
});

test("shows a friendly message for reverting a file", () => {
  render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        args: { command: "undo_edit", path: "src/Card.jsx" },
      })}
    />
  );

  expect(screen.getByText("Reverting changes to src/Card.jsx")).toBeDefined();
});

test("shows a friendly message for renaming a file", () => {
  render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        toolName: "file_manager",
        args: { command: "rename", path: "Old.jsx", new_path: "New.jsx" },
      })}
    />
  );

  expect(screen.getByText("Renaming Old.jsx to New.jsx")).toBeDefined();
});

test("shows a friendly message for deleting a file", () => {
  render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        toolName: "file_manager",
        args: { command: "delete", path: "Old.jsx" },
      })}
    />
  );

  expect(screen.getByText("Deleting Old.jsx")).toBeDefined();
});

test("falls back to the tool name for unknown tools", () => {
  render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        toolName: "some_other_tool",
        args: {},
      })}
    />
  );

  expect(screen.getByText("some_other_tool")).toBeDefined();
});

test("shows a loading spinner while the tool call is in progress", () => {
  const { container } = render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        args: { command: "create", path: "src/App.jsx" },
        state: "call",
        result: undefined,
      })}
    />
  );

  expect(container.querySelector(".animate-spin")).not.toBeNull();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows a completed indicator once the tool call has a result", () => {
  const { container } = render(
    <ToolInvocationMessage
      toolInvocation={buildInvocation({
        args: { command: "create", path: "src/App.jsx" },
        state: "result",
        result: "Success",
      })}
    />
  );

  expect(container.querySelector(".bg-emerald-500")).not.toBeNull();
  expect(container.querySelector(".animate-spin")).toBeNull();
});
