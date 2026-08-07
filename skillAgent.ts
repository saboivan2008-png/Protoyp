export const skillAgent = {
  execute(task) {
    return {
      status: "executed",
      skill: task.skill,
      output: `Skill ${task.skill} executed with input: ${task.input}`
    };
  }
};