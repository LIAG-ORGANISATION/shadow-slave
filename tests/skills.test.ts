import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { join, resolve, dirname, sep } from "node:path";

const directory = ".agents/skills";
const read = (path: string) => readFileSync(path, "utf8");
type Skill = {
  kind: "local" | "adapted" | "upstream" | "reference";
  source?: string;
  files: Record<string, string>;
};
function registry() {
  return JSON.parse(read(".agents/skills.lock.json")) as Record<string, Skill>;
}

test("repository skills have discoverable names, descriptions and documentation", () => {
  const guide = read("SKILLS.md");
  const skills = registry();
  assert.deepEqual(readdirSync(directory).sort(), Object.keys(skills).sort());
  for (const name of Object.keys(skills)) {
    const path = join(directory, name, "SKILL.md");
    const text = read(path).replaceAll("\r\n", "\n");
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(name.length <= 64);
    const header = text.match(/^---\n([\s\S]+?)\n---\n/)?.[1];
    assert.ok(header, path);
    assert.equal(header.match(/^name: (.+)$/m)?.[1], name, path);
    const description = header.match(/^description: (.+)$/m)?.[1];
    assert.ok(description && description.length <= 1024, path);
    assert.ok(guide.includes("](" + path.split(sep).join("/") + ")"), path);
  }
});

test("skill references stay inside their package and upstream material matches its revision", () => {
  for (const [name, skill] of Object.entries(registry())) {
    const folder = resolve(directory, name);
    assert.ok(
      ["local", "adapted", "reference", "upstream"].includes(skill.kind),
    );
    if (skill.kind !== "local") {
      assert.match(
        skill.source ?? "",
        /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/tree\/[a-f0-9]{40}\//,
      );
      assert.ok(skill.files.LICENSE, name);
    }
    if (skill.kind === "upstream") assert.ok(skill.files["SKILL.md"], name);
    for (const file of readdirSync(folder, {
      recursive: true,
      encoding: "utf8",
    })) {
      const full = join(folder, file);
      const stat = lstatSync(full);
      assert.ok(!stat.isSymbolicLink(), file);
      if (stat.isDirectory()) continue;
      const rel = file.split(sep).join("/");
      assert.ok(rel === "LICENSE" || rel.endsWith(".md"), rel);
      const text = read(full);
      for (const [, link] of text.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
        if (!link || link.startsWith("https://")) continue;
        const target = resolve(dirname(full), link);
        assert.ok(
          target.startsWith(folder + sep) && lstatSync(target).isFile(),
          name + " " + link,
        );
      }
      if (rel !== "SKILL.md") assert.ok(skill.files[rel], name + " " + rel);
    }
    for (const [file, digest] of Object.entries(skill.files)) {
      const path = resolve(folder, file);
      assert.ok(path.startsWith(folder + sep));
      assert.equal(
        createHash("sha256").update(readFileSync(path)).digest("hex"),
        digest,
        name + "/" + file,
      );
    }
  }
});
