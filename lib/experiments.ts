export type Experiment = "control" | "variant";

export const EXPERIMENT_COOKIE = "pokemon_experiment";
export const EXPERIMENT_HEADER = "x-experiment";

const isExperiment = (
  value: string | null | undefined,
): value is Experiment => {
  return value === "control" || value === "variant";
};

const pickExperiment = (): Experiment => {
  return Math.random() < 0.5 ? "control" : "variant";
};

export { isExperiment, pickExperiment };
