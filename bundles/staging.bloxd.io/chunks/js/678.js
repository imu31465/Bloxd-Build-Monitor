export const id = 678;
export const ids = [678];
export const modules = {
  64748: (tt, jt, bt) => {
    function dt(tt) {
      return tt.features.has("timestamp-query")
    }

    function qt(tt) {
      return dt(tt) ? {
        device: tt,
        markerPipeline: tt.createComputePipeline({
          layout: "auto",
          compute: {
            module: tt.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: tt.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: tt.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function Kt(tt, jt) {
      const bt = jt.beginComputePass({
        timestampWrites: {
          querySet: tt.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      bt.setPipeline(tt.markerPipeline), bt.dispatchWorkgroups(1), bt.end()
    }

    function Wt(tt, jt) {
      const bt = jt.beginComputePass({
        timestampWrites: {
          querySet: tt.querySet,
          endOfPassWriteIndex: 1
        }
      });
      bt.setPipeline(tt.markerPipeline), bt.dispatchWorkgroups(1), bt.end()
    }

    function Dt(tt) {
      if (tt.inFlight > 3) return;
      const jt = tt.device,
        bt = tt.pool.pop() ?? jt.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        dt = jt.createCommandEncoder();
      dt.resolveQuerySet(tt.querySet, 0, 2, tt.resolveBuf, 0), dt.copyBufferToBuffer(tt.resolveBuf, 0, bt, 0, 16), jt.queue.submit([dt.finish()]), tt.inFlight++, bt.mapAsync(GPUMapMode.READ).then((() => {
        const jt = new BigInt64Array(bt.getMappedRange()),
          dt = Number(jt[1] - jt[0]) / 1e6;
        dt >= 0 && dt < 5e3 && (tt.lastMs = tt.lastMs > 0 ? .8 * tt.lastMs + .2 * dt : dt), bt.unmap(), tt.pool.push(bt), tt.inFlight--
      }), (() => {
        tt.inFlight--
      }))
    }

    function Qt(tt) {
      tt.querySet.destroy(), tt.resolveBuf.destroy();
      for (const jt of tt.pool) jt.destroy();
      tt.pool.length = 0
    }
    bt.r(jt), bt.d(jt, {
      createGpuFrameTimer: () => qt,
      destroyGpuFrameTimer: () => Qt,
      gpuFrameTimerBegin: () => Kt,
      gpuFrameTimerEnd: () => Wt,
      gpuFrameTimerResolve: () => Dt,
      gpuTimingSupportedFor: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);