const TEMPLATES = {
  node: "node_modules/\n.env\n*.log\n.DS_Store\ncoverage/\ndist/\n",
  python: "__pycache__/\n*.pyc\n.venv/\nvenv/\n.env\n*.log\n.DS_Store\n",
  go: "bin/\n*.exe\n*.test\nvendor/\n.env\n",
  rust: "target/\nCargo.lock\n.env\n",
  java: "target/\n*.class\n*.jar\n.env\n",
  general: ".DS_Store\n*.log\n.env\n",
};

export function generate(stacks) {
  const set = new Set(stacks.map((s) => s.toLowerCase()));
  let out = "";
  for (const s of set) {
    if (TEMPLATES[s]) { out += `# ${s}\n` + TEMPLATES[s] + "\n"; }
  }
  if (!out) out = TEMPLATES.general;
  return out;
}

async function main(argv) {
  const stacks = argv.filter((a) => !a.startsWith("--"));
  const out = generate(stacks.length ? stacks : ["general"]);
  if (argv.includes("--write")) {
    const fs = (await import("node:fs")).default;
    fs.writeFileSync(".gitignore", out);
    console.log("Wrote .gitignore");
  } else {
    process.stdout.write(out);
  }
  return { out };
}

export { main };
export default main;
