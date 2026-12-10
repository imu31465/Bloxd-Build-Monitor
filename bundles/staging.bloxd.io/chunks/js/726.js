export const id = 726;
export const ids = [726];
export const modules = {
  68342: (ss, ws, Gs) => {
    function us(ss) {
      return ss.features.has("timestamp-query")
    }

    function ns(ss) {
      return us(ss) ? {
        device: ss,
        markerPipeline: ss.createComputePipeline({
          layout: "auto",
          compute: {
            module: ss.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: ss.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: ss.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function cs(ss, ws) {
      const Gs = ws.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      Gs.setPipeline(ss.markerPipeline), Gs.dispatchWorkgroups(1), Gs.end()
    }

    function Es(ss, ws) {
      const Gs = ws.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          endOfPassWriteIndex: 1
        }
      });
      Gs.setPipeline(ss.markerPipeline), Gs.dispatchWorkgroups(1), Gs.end()
    }

    function Ks(ss) {
      if (ss.inFlight > 3) return;
      const ws = ss.device,
        Gs = ss.pool.pop() ?? ws.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        us = ws.createCommandEncoder();
      us.resolveQuerySet(ss.querySet, 0, 2, ss.resolveBuf, 0), us.copyBufferToBuffer(ss.resolveBuf, 0, Gs, 0, 16), ws.queue.submit([us.finish()]), ss.inFlight++, Gs.mapAsync(GPUMapMode.READ).then((() => {
        const ws = new BigInt64Array(Gs.getMappedRange()),
          us = Number(ws[1] - ws[0]) / 1e6;
        us >= 0 && us < 5e3 && (ss.lastMs = ss.lastMs > 0 ? .8 * ss.lastMs + .2 * us : us), Gs.unmap(), ss.pool.push(Gs), ss.inFlight--
      }), (() => {
        ss.inFlight--
      }))
    }

    function bs(ss) {
      ss.querySet.destroy(), ss.resolveBuf.destroy();
      for (const ws of ss.pool) ws.destroy();
      ss.pool.length = 0
    }
    Gs.r(ws), Gs.d(ws, {
      createGpuFrameTimer: () => ns,
      destroyGpuFrameTimer: () => bs,
      gpuFrameTimerBegin: () => cs,
      gpuFrameTimerEnd: () => Es,
      gpuFrameTimerResolve: () => Ks,
      gpuTimingSupportedFor: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);