export type Skill = { name: string; note: string; tierLabel: string };

export const skills: Skill[] = [
  {
    name: "TYPESCRIPT",
    note: "TYPES END ARGUMENTS",
    tierLabel: "DAILY DRIVER",
  },
  { name: "REACT", note: "UI, STATE, PERFORMANCE", tierLabel: "DAILY DRIVER" },
  { name: "NODE", note: "APIS, QUEUES, GLUE", tierLabel: "DAILY DRIVER" },
  { name: "POSTGRES", note: "THE SOURCE OF TRUTH", tierLabel: "DAILY DRIVER" },
  {
    name: "NEXT.JS",
    note: "SSR WITHOUT THE DRAMA",
    tierLabel: "REGULAR ROTATION",
  },
  {
    name: "DOCKER",
    note: "SAME BOX EVERYWHERE",
    tierLabel: "REGULAR ROTATION",
  },
  { name: "REDIS", note: "CACHE & SESSIONS", tierLabel: "REGULAR ROTATION" },
  {
    name: "WEBSOCKETS",
    note: "LIVE DATA, NO POLLING",
    tierLabel: "REGULAR ROTATION",
  },
  {
    name: "TAILWIND",
    note: "FAST, CONSISTENT UI",
    tierLabel: "REGULAR ROTATION",
  },
  {
    name: "STRIPE",
    note: "BILLING THAT CLEARS",
    tierLabel: "WHEN THE JOB ASKS",
  },
  { name: "AWS", note: "DEPLOY & SLEEP", tierLabel: "WHEN THE JOB ASKS" },
  {
    name: "CLICKHOUSE",
    note: "ANALYTICS AT SPEED",
    tierLabel: "WHEN THE JOB ASKS",
  },
  { name: "CI/CD", note: "SHIP ON GREEN", tierLabel: "WHEN THE JOB ASKS" },
  {
    name: "GO",
    note: "WHEN NODE ISN'T ENOUGH",
    tierLabel: "WHEN THE JOB ASKS",
  },
];
