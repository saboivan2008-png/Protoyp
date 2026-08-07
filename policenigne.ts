import { constitution } from "./constitution";

export function policyCheck(action) {
  if (action.type === "harm") return "block";
  if (action.type === "privacy_risk") return "require_review";
  if (action.type === "skill_activation") return "allow_with_constraints";
  return "allow";
}