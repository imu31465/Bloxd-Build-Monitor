export const id = 726;
export const ids = [726];
export const modules = {
  68539: (tt, pt, ht) => {
    function Lt(tt) {
      return tt.features.has("timestamp-query")
    }

    function Rt(tt) {
      return Lt(tt) ? {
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

    function At(tt, pt) {
      const ht = pt.beginComputePass({
        timestampWrites: {
          querySet: tt.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      ht.setPipeline(tt.markerPipeline), ht.dispatchWorkgroups(1), ht.end()
    }

    function bt(tt, pt) {
      const ht = pt.beginComputePass({
        timestampWrites: {
          querySet: tt.querySet,
          endOfPassWriteIndex: 1
        }
      });
      ht.setPipeline(tt.markerPipeline), ht.dispatchWorkgroups(1), ht.end()
    }

    function Ut(tt) {
      if (tt.inFlight > 3) return;
      const pt = tt.device,
        ht = tt.pool.pop() ?? pt.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Lt = pt.createCommandEncoder();
      Lt.resolveQuerySet(tt.querySet, 0, 2, tt.resolveBuf, 0), Lt.copyBufferToBuffer(tt.resolveBuf, 0, ht, 0, 16), pt.queue.submit([Lt.finish()]), tt.inFlight++, ht.mapAsync(GPUMapMode.READ).then((() => {
        const pt = new BigInt64Array(ht.getMappedRange()),
          Lt = Number(pt[1] - pt[0]) / 1e6;
        Lt >= 0 && Lt < 5e3 && (tt.lastMs = tt.lastMs > 0 ? .8 * tt.lastMs + .2 * Lt : Lt), ht.unmap(), tt.pool.push(ht), tt.inFlight--
      }), (() => {
        tt.inFlight--
      }))
    }

    function Gt(tt) {
      tt.querySet.destroy(), tt.resolveBuf.destroy();
      for (const pt of tt.pool) pt.destroy();
      tt.pool.length = 0
    }
    ht.r(pt), ht.d(pt, {
      createGpuFrameTimer: () => Rt,
      destroyGpuFrameTimer: () => Gt,
      gpuFrameTimerBegin: () => At,
      gpuFrameTimerEnd: () => bt,
      gpuFrameTimerResolve: () => Ut,
      gpuTimingSupportedFor: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);