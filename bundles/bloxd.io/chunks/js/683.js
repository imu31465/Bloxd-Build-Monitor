export const id = 683;
export const ids = [683];
export const modules = {
  65248: (ss, Qs, fs) => {
    function Ts(ss) {
      return ss.features.has("timestamp-query")
    }

    function ws(ss) {
      return Ts(ss) ? {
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

    function Ds(ss, Qs) {
      const fs = Qs.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      fs.setPipeline(ss.markerPipeline), fs.dispatchWorkgroups(1), fs.end()
    }

    function Ks(ss, Qs) {
      const fs = Qs.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          endOfPassWriteIndex: 1
        }
      });
      fs.setPipeline(ss.markerPipeline), fs.dispatchWorkgroups(1), fs.end()
    }

    function ls(ss) {
      if (ss.inFlight > 3) return;
      const Qs = ss.device,
        fs = ss.pool.pop() ?? Qs.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Ts = Qs.createCommandEncoder();
      Ts.resolveQuerySet(ss.querySet, 0, 2, ss.resolveBuf, 0), Ts.copyBufferToBuffer(ss.resolveBuf, 0, fs, 0, 16), Qs.queue.submit([Ts.finish()]), ss.inFlight++, fs.mapAsync(GPUMapMode.READ).then((() => {
        const Qs = new BigInt64Array(fs.getMappedRange()),
          Ts = Number(Qs[1] - Qs[0]) / 1e6;
        Ts >= 0 && Ts < 5e3 && (ss.lastMs = ss.lastMs > 0 ? .8 * ss.lastMs + .2 * Ts : Ts), fs.unmap(), ss.pool.push(fs), ss.inFlight--
      }), (() => {
        ss.inFlight--
      }))
    }

    function Fs(ss) {
      ss.querySet.destroy(), ss.resolveBuf.destroy();
      for (const Qs of ss.pool) Qs.destroy();
      ss.pool.length = 0
    }
    fs.r(Qs), fs.d(Qs, {
      createGpuFrameTimer: () => ws,
      destroyGpuFrameTimer: () => Fs,
      gpuFrameTimerBegin: () => Ds,
      gpuFrameTimerEnd: () => Ks,
      gpuFrameTimerResolve: () => ls,
      gpuTimingSupportedFor: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);