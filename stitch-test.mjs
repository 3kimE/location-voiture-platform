import { StitchClient } from "@google/stitch-sdk";

async function main() {
  const stitch = new StitchClient({ apiKey: process.env.STITCH_API_KEY });
  try {
    const projects = await stitch.projects();
    console.log("AUTH OK — existing projects:", projects.length);
    for (const p of projects.slice(0, 10)) {
      console.log(" -", p.id ?? p.projectId ?? JSON.stringify(p).slice(0, 120));
    }
  } catch (e) {
    console.error("ERROR:", e.code ?? "", e.message);
    process.exitCode = 1;
  } finally {
    await stitch.close?.();
  }
}
main();
