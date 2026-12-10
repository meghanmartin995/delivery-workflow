// Suite de partida (TASK-01) a la vez que la spec de concept-developer en la ronda 0.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SKILL = join(root, ".apm/skills/delivery-workflow/SKILL.md");
const CODE_TESTER = join(root, ".apm/agents/code-tester.agent.md");

// Paso 1 de «Ciclo completo», hasta el paso 2.
const specStep = () => {
  const full = readFileSync(SKILL, "utf8").split("#### Ciclo completo")[1] ?? "";
  return full.split("1. **Spec:**")[1]?.split("\n2. **")[0] ?? "";
};

test("suite_de_partida_a_la_vez_que_la_spec", () => {
  const step = specStep();
  assert.ok(step, "SKILL.md debe tener el paso 1 de «Ciclo completo»");
  assert.match(step, /en el mismo mensaje/);
  assert.match(step, /`code-tester` nuevo/);
  assert.match(step, /`Task: TASK-01`/);
  assert.match(step, /`Spec: pendiente`/);
  assert.match(step, /después del bloque fijo/, "Spec: pendiente no entra en el bloque fijo");
  assert.match(step, /sin spec/);
  assert.match(step, /sin `--revision`/, "cambios pedidos y revisiones siguen como hoy");
  assert.match(step, /`<!-- Ronda 1 -->`/);
});

test("suite_de_partida_vuelve_a_ir_despues", () => {
  const step = specStep();
  assert.match(step, /no lanza dos subagentes a la vez/);
  assert.match(step, /después de la spec, como hasta ahora/);
});

test("code_tester_sin_issue_con_spec_pendiente", () => {
  const tester = readFileSync(CODE_TESTER, "utf8");
  const entry = tester.split("`Spec: pendiente`")[1]?.split("\n- **")[0] ?? "";
  assert.ok(entry, "code-tester debe tener una entrada para `Spec: pendiente`");
  assert.match(entry, /no leas la issue/i);
  assert.match(entry, /sin escribir tests/);
  assert.match(entry, /estado de partida/);
  assert.match(entry, /no cambies ficheros/i);
});
