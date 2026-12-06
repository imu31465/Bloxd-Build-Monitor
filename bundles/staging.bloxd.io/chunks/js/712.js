export const id = 712;
export const ids = [712];
export const modules = {
  67273: (ss, Cs, ts) => {
    function ks(ss) {
      return ss.features.has("timestamp-query")
    }

    function os(ss) {
      return ks(ss) ? {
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

    function Es(ss, Cs) {
      const ts = Cs.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      ts.setPipeline(ss.markerPipeline), ts.dispatchWorkgroups(1), ts.end()
    }

    function Ps(ss, Cs) {
      const ts = Cs.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          endOfPassWriteIndex: 1
        }
      });
      ts.setPipeline(ss.markerPipeline), ts.dispatchWorkgroups(1), ts.end()
    }

    function Os(ss) {
      if (ss.inFlight > 3) return;
      const Cs = ss.device,
        ts = ss.pool.pop() ?? Cs.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        ks = Cs.createCommandEncoder();
      ks.resolveQuerySet(ss.querySet, 0, 2, ss.resolveBuf, 0), ks.copyBufferToBuffer(ss.resolveBuf, 0, ts, 0, 16), Cs.queue.submit([ks.finish()]), ss.inFlight++, ts.mapAsync(GPUMapMode.READ).then((() => {
        const Cs = new BigInt64Array(ts.getMappedRange()),
          ks = Number(Cs[1] - Cs[0]) / 1e6;
        ks >= 0 && ks < 5e3 && (ss.lastMs = ss.lastMs > 0 ? .8 * ss.lastMs + .2 * ks : ks), ts.unmap(), ss.pool.push(ts), ss.inFlight--
      }), (() => {
        ss.inFlight--
      }))
    }

    function zs(ss) {
      ss.querySet.destroy(), ss.resolveBuf.destroy();
      for (const Cs of ss.pool) Cs.destroy();
      ss.pool.length = 0
    }
    ts.r(Cs), ts.d(Cs, {
      createGpuFrameTimer: () => os,
      destroyGpuFrameTimer: () => zs,
      gpuFrameTimerBegin: () => Es,
      gpuFrameTimerEnd: () => Ps,
      gpuFrameTimerResolve: () => Os,
      gpuTimingSupportedFor: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);