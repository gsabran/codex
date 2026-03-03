export type ApprovalMode = "never" | "on-request" | "on-failure" | "untrusted";

export type SandboxMode = "read-only" | "workspace-write" | "danger-full-access";

export type ModelReasoningEffort = "minimal" | "low" | "medium" | "high" | "xhigh";

export type WebSearchMode = "disabled" | "cached" | "live";

export type CollaborationModeKind = "plan" | "default";

export type CollaborationModeSettings = {
  /** Override the model for this collaboration mode. */
  model?: string;
  /** Reasoning effort level for this collaboration mode. */
  reasoningEffort?: ModelReasoningEffort;
  /** Developer instructions injected for this collaboration mode. */
  developerInstructions?: string;
};

export type CollaborationMode = {
  /** The collaboration mode kind: "plan" starts in plan mode, "default" is the standard mode. */
  mode: CollaborationModeKind;
  /** Optional settings overrides for this mode. */
  settings?: CollaborationModeSettings;
};

export type ThreadOptions = {
  model?: string;
  sandboxMode?: SandboxMode;
  workingDirectory?: string;
  skipGitRepoCheck?: boolean;
  modelReasoningEffort?: ModelReasoningEffort;
  networkAccessEnabled?: boolean;
  webSearchMode?: WebSearchMode;
  webSearchEnabled?: boolean;
  approvalPolicy?: ApprovalMode;
  additionalDirectories?: string[];
  /** Initial collaboration mode for the session. Use "plan" to start in plan mode. */
  collaborationMode?: CollaborationMode;
};
