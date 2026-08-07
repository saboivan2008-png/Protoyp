import { policyCheck } from "./policyEngine";
import { memoryAgent } from "./memoryAgent";
import { skillAgent } from "./skillAgent";
import { evalAgent } from "./evalAgent";

export async function orchestrator(task) {
  const policy = policyCheck(task);

  if (policy === "block") {
    return { status: "blocked", reason: "Policy violation" };
  }

  if (task.type === "memory_write") {
    return memoryAgent.write(task.data);
  }

  if (task.type === "skill_run") {
    const evalResult = await evalAgent.run(task);
    if (!evalResult.safe) return { status: "blocked", reason: "Eval failed" };
    return skillAgent.execute(task);
  }

  return { status: "ok", message: "Task processed" };
}