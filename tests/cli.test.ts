import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ runGenerateCommand: vi.fn(async () => {}) }));

vi.mock("../src/commands/generate.ts", () => ({ runGenerateCommand: mocks.runGenerateCommand }));

/** Runs src/cli.ts as `node src/cli.ts <args>`; it executes on import. */
async function cli(...args: string[]): Promise<void> {
  vi.resetModules();
  process.argv = ["node", "src/cli.ts", ...args];
  await import("../src/cli.ts");
}

const originalArgv = process.argv;

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(process, "exit").mockImplementation(((code?: number) => {
    throw new Error(`exit ${code}`);
  }) as never);
});

afterEach(() => {
  process.argv = originalArgv;
  vi.restoreAllMocks();
});

describe("generate", () => {
  // Without the flag reaching the command, CI and every curation commit would
  // re-measure the whole catalog and write an off-cycle snapshot.
  it("passes --no-fetch through", async () => {
    await cli("generate", "--no-fetch");
    expect(mocks.runGenerateCommand).toHaveBeenCalledWith(expect.objectContaining({ noFetch: true }));
  });

  it("fetches without the flag", async () => {
    await cli("generate");
    expect(mocks.runGenerateCommand).toHaveBeenCalledWith(expect.objectContaining({ noFetch: false }));
  });
});

describe("usage", () => {
  it.each([[], ["nonsense"]])("exits 1 on an unknown or missing command", async (...args: string[]) => {
    await expect(cli(...args)).rejects.toThrow("exit 1");
  });
});
