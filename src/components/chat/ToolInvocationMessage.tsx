"use client";

import { ToolInvocation } from "ai";
import { Loader2 } from "lucide-react";

interface ToolInvocationMessageProps {
  toolInvocation: ToolInvocation;
}

function describeToolInvocation(toolInvocation: ToolInvocation): string {
  const { toolName, args } = toolInvocation;
  const path = typeof args?.path === "string" ? args.path : undefined;

  if (toolName === "str_replace_editor") {
    switch (args?.command) {
      case "create":
        return path ? `Creating ${path}` : "Creating file";
      case "str_replace":
      case "insert":
        return path ? `Editing ${path}` : "Editing file";
      case "view":
        return path ? `Viewing ${path}` : "Viewing file";
      case "undo_edit":
        return path ? `Reverting changes to ${path}` : "Reverting changes";
      default:
        return path ? `Modifying ${path}` : "Modifying file";
    }
  }

  if (toolName === "file_manager") {
    const newPath = typeof args?.new_path === "string" ? args.new_path : undefined;
    switch (args?.command) {
      case "rename":
        return path && newPath
          ? `Renaming ${path} to ${newPath}`
          : "Renaming file";
      case "delete":
        return path ? `Deleting ${path}` : "Deleting file";
      default:
        return path ? `Updating ${path}` : "Updating file";
    }
  }

  return toolName;
}

export function ToolInvocationMessage({
  toolInvocation,
}: ToolInvocationMessageProps) {
  const label = describeToolInvocation(toolInvocation);
  const isComplete = toolInvocation.state === "result" && "result" in toolInvocation && !!toolInvocation.result;

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isComplete ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
