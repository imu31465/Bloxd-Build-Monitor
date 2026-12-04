export const id = 713;
export const ids = [713];
export const modules = {
  67285: (ss, ds, xs) => {
    function fs(ss) {
      return ss.features.has("timestamp-query")
    }

    function Bs(ss) {
      return fs(ss) ? {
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

    function Gs(ss, ds) {
      const xs = ds.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      xs.setPipeline(ss.markerPipeline), xs.dispatchWorkgroups(1), xs.end()
    }

    function Ys(ss, ds) {
      const xs = ds.beginComputePass({
        timestampWrites: {
          querySet: ss.querySet,
          endOfPassWriteIndex: 1
        }
      });
      xs.setPipeline(ss.markerPipeline), xs.dispatchWorkgroups(1), xs.end()
    }

    function Xs(ss) {
      if (ss.inFlight > 3) return;
      const ds = ss.device,
        xs = ss.pool.pop() ?? ds.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        fs = ds.createCommandEncoder();
      fs.resolveQuerySet(ss.querySet, 0, 2, ss.resolveBuf, 0), fs.copyBufferToBuffer(ss.resolveBuf, 0, xs, 0, 16), ds.queue.submit([fs.finish()]), ss.inFlight++, xs.mapAsync(GPUMapMode.READ).then((() => {
        const ds = new BigInt64Array(xs.getMappedRange()),
          fs = Number(ds[1] - ds[0]) / 1e6;
        fs >= 0 && fs < 5e3 && (ss.lastMs = ss.lastMs > 0 ? .8 * ss.lastMs + .2 * fs : fs), xs.unmap(), ss.pool.push(xs), ss.inFlight--
      }), (() => {
        ss.inFlight--
      }))
    }

    function rs(ss) {
      ss.querySet.destroy(), ss.resolveBuf.destroy();
      for (const ds of ss.pool) ds.destroy();
      ss.pool.length = 0
    }
    xs.r(ds), xs.d(ds, {
      createGpuFrameTimer: () => Bs,
      destroyGpuFrameTimer: () => rs,
      gpuFrameTimerBegin: () => Gs,
      gpuFrameTimerEnd: () => Ys,
      gpuFrameTimerResolve: () => Xs,
      gpuTimingSupportedFor: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);