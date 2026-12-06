import { AgentProfilesError } from "../src/index.js";

/** Runs an action that must fail with an `AgentProfilesError` and returns it. */
export function thrownError(action: () => unknown): AgentProfilesError {
  try {
    action();
  } catch (error: unknown) {
    if (error instanceof AgentProfilesError) return error;
    throw error;
  }
  throw new Error("expected the action to throw");
}
