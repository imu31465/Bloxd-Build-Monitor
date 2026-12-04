export const id = 712;
export const ids = [712];
export const modules = {
  67401: (ss, Ms, qs) => {
    function Ps(ss) {
      return ss.features.has("timestamp-query")
    }

    function as(ss) {
      return Ps(ss) ? {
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

    function Ys(ss, Ms) {
      const qs = Ms.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      qs.setPipeline(ss.markerPipeline), qs.dispatchWorkgroups(1), qs.end()
    }

    function bs(ss, Ms) {
      const qs = Ms.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          endOfPassWriteIndex: 1
        }
      });
      qs.setPipeline(ss.markerPipeline), qs.dispatchWorkgroups(1), qs.end()
    }

    function gs(ss) {
      if (ss.inFlight > 3) return;
      const Ms = ss.device,
        qs = ss.pool.pop() ?? Ms.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Ps = Ms.createCommandEncoder();
      Ps.resolveQuerySet(ss.querySet, 0, 2, ss.resolveBuf, 0), Ps.copyBufferToBuffer(ss.resolveBuf, 0, qs, 0, 16), Ms.queue.submit([Ps.finish()]), ss.inFlight++, qs.mapAsync(GPUMapMode.READ).then((() => {
        const Ms = new BigInt64Array(qs.getMappedRange()),
          Ps = Number(Ms[1] - Ms[0]) / 1e6;
        Ps >= 0 && Ps < 5e3 && (ss.lastMs = ss.lastMs > 0 ? .8 * ss.lastMs + .2 * Ps : Ps), qs.unmap(), ss.pool.push(qs), ss.inFlight--
      }), (() => {
        ss.inFlight--
      }))
    }

    function vs(ss) {
      ss.querySet.destroy(), ss.resolveBuf.destroy();
      for (const Ms of ss.pool) Ms.destroy();
      ss.pool.length = 0
    }
    qs.r(Ms), qs.d(Ms, {
      createGpuFrameTimer: () => as,
      destroyGpuFrameTimer: () => vs,
      gpuFrameTimerBegin: () => Ys,
      gpuFrameTimerEnd: () => bs,
      gpuFrameTimerResolve: () => gs,
      gpuTimingSupportedFor: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);