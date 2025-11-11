import { stat, writeFile } from "node:fs/promises";

/** @type {import('next').NextAdapter} */
const adapter = {
  name: "debug",
  async onBuildComplete(ctx) {
    await writeFile("on-build-complete.json", JSON.stringify(ctx, null, 2));

    for (const prerender of ctx.outputs.prerenders) {
      if (prerender.fallback?.filePath) {
        try {
          await stat(prerender.fallback.filePath);
        } catch (error) {
          console.error(
            `Error stating prerender fallback file`,
            prerender,
            error
          );
        }
      }
    }
  },
};

export default adapter;
