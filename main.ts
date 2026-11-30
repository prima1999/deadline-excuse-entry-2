import * as nodeFs from "node:fs";

// One line, the funniest excuse for a missed deadline: the work was done,
// then the cat took over the keyboard at the worst possible moment.
const entry = "I finished it at 3am, then my cat stomped on the send key and my boss received a 4,000-word email that just says 'no'.";

nodeFs.mkdirSync("/output", { recursive: true });
nodeFs.writeFileSync("/output/entry.txt", entry, "utf8");
