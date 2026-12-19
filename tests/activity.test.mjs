import { afterEach, expect, setSystemTime, test } from "bun:test";
import { fetchWithTimeout, getActivityCharts } from "../src/lib/activity.ts";

afterEach(() => {
  delete globalThis.__activityCharts;
  setSystemTime();
});

test("overlapping renders share a load and freshness starts at completion", async () => {
  setSystemTime(new Date(0));
  const batch = Promise.withResolvers();
  let calls = 0;
  const load = () => {
    calls++;
    return batch.promise;
  };
  const first = getActivityCharts(load);
  const second = getActivityCharts(load);
  setSystemTime(new Date(1000));
  batch.resolve(["github", "gitea"]);
  expect(await first).toMatchObject({ githubSvg: "github", giteaSvg: "gitea" });
  expect(await second).toEqual(await first);
  expect(calls).toBe(1);

  setSystemTime(new Date(1000 + 30 * 60 * 1000));
  await getActivityCharts(load);
  expect(calls).toBe(1);
  setSystemTime(new Date(1001 + 30 * 60 * 1000));
  await Promise.all([getActivityCharts(load), getActivityCharts(load)]);
  expect(calls).toBe(2);
});

test("a rejected load can be retried", async () => {
  await expect(getActivityCharts(() => Promise.reject(new Error("offline")))).rejects.toThrow(
    "offline",
  );
  expect(await getActivityCharts(async () => ["", "gitea"])).toMatchObject({ giteaSvg: "gitea" });
});

test("a chart that sends headers but stalls mid-body still times out", async () => {
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch() {
      return new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(new TextEncoder().encode("["));
          },
        }),
      );
    },
  });
  try {
    const response = await fetchWithTimeout(server.url.href);
    expect(response.ok).toBe(true);
    await expect(Promise.race([response.text(), Bun.sleep(5000)])).rejects.toMatchObject({
      name: "TimeoutError",
    });
  } finally {
    await server.stop(true);
  }
}, 6000);
