const autocannon = require("autocannon");
const os = require("os");

const TARGET = "http://localhost:3000/"; 
const MAX_CPU = 85; // stop if CPU exceeds this
const INTERVAL = 500; // check CPU every 0.5s

let running = true;

// Get current CPU usage
function getCpuUsage() {
  const cpus = os.cpus();
  let idle = 0, total = 0;

  cpus.forEach(cpu => {
    for (let type in cpu.times) total += cpu.times[type];
    idle += cpu.times.idle;
  });

  return 100 - Math.round((idle / total) * 100);
}

// Run autocannon with CPU monitoring
async function runTest(connections = 10, duration = 30) {
  console.log(`Starting test: ${connections} users for ${duration}s at ${TARGET}`);

  const instance = autocannon({
    url: TARGET,
    connections,
    duration,
    pipelining: 1, // optional, can increase throughput
  });

  const interval = setInterval(() => {
    const cpu = getCpuUsage();
    console.log(`CPU usage: ${cpu}%`);
    if (cpu > MAX_CPU) {
      console.log("CPU too high! Stopping test...");
      running = false;
      autocannon.stop(instance);
      clearInterval(interval);
    }
  }, INTERVAL);

  autocannon.track(instance, { renderProgressBar: true });

  instance.on("done", () => {
    clearInterval(interval);
    console.log(`Test finished for ${connections} users.`);
  });

  // Wait until test completes
  await new Promise((resolve) => instance.on("done", resolve));
}

// Ramp up users gradually to simulate load spike
(async () => {
  const loads = [50]; // higher concurrent users
  for (let c of loads) {
    if (!running) break;
    await runTest(c, 30); // 30s each load
    await new Promise(r => setTimeout(r, 3000)); // 3s pause between tests
  }
  console.log("All tests completed or stopped due to CPU limits.");
})();
