/**
 * Stable identifier for the kind of failure. Messages interpolate ids and may be
 * reworded; codes may not. The shape of `issues` is fixed per code, see
 * docs/resolution-v2.md.
 */
export type AgentProfilesErrorCode =
  | "yaml-invalid"
  | "yaml-document-count"
  | "yaml-anchors-unsupported"
  | "schema-invalid"
  | "registry-not-plain-json"
  | "profile-duplicate"
  | "profile-parent-missing"
  | "profile-inheritance-cycle"
  | "profile-ancestry-too-deep"
  | "owner-version-conflict"
  | "owner-section-missing"
  | "binding-target-missing"
  | "profile-unknown"
  | "explicit-profile-not-applicable"
  | "baseline-not-applicable"
  | "binding-ambiguous"
  | "context-window-default-absent"
  | "resolved-profile-invalid"
  | "internal-invariant";

export class AgentProfilesError extends Error {
  readonly code: AgentProfilesErrorCode;
  readonly issues: readonly string[];

  /**
   * Errors constructed without a code report `internal-invariant`. The library
   * always passes a code.
   */
  constructor(
    message: string,
    issues: readonly string[] = [],
    code: AgentProfilesErrorCode = "internal-invariant",
  ) {
    super(message);
    this.name = "AgentProfilesError";
    this.code = code;
    this.issues = issues;
  }
}

/** Raises a failure that no caller input can cause, so it reports a library bug. */
export function invariantFailure(message: string): never {
  throw new AgentProfilesError(message, [], "internal-invariant");
}
