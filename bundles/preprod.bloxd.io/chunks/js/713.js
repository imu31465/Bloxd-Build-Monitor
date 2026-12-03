export const id = 713;
export const ids = [713];
export const modules = {
  67190: (II, RI, sI) => {
    function WI(II) {
      return II.features.has("timestamp-query")
    }

    function QI(II) {
      return WI(II) ? {
        device: II,
        markerPipeline: II.createComputePipeline({
          layout: "auto",
          compute: {
            module: II.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: II.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: II.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function TI(II, RI) {
      const sI = RI.beginComputePass({
        timestampWrites: {
          querySet: II.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      sI.setPipeline(II.markerPipeline), sI.dispatchWorkgroups(1), sI.end()
    }

    function eI(II, RI) {
      const sI = RI.beginComputePass({
        timestampWrites: {
          querySet: II.querySet,
          endOfPassWriteIndex: 1
        }
      });
      sI.setPipeline(II.markerPipeline), sI.dispatchWorkgroups(1), sI.end()
    }

    function gI(II) {
      if (II.inFlight > 3) return;
      const RI = II.device,
        sI = II.pool.pop() ?? RI.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        WI = RI.createCommandEncoder();
      WI.resolveQuerySet(II.querySet, 0, 2, II.resolveBuf, 0), WI.copyBufferToBuffer(II.resolveBuf, 0, sI, 0, 16), RI.queue.submit([WI.finish()]), II.inFlight++, sI.mapAsync(GPUMapMode.READ).then((() => {
        const RI = new BigInt64Array(sI.getMappedRange()),
          WI = Number(RI[1] - RI[0]) / 1e6;
        WI >= 0 && WI < 5e3 && (II.lastMs = II.lastMs > 0 ? .8 * II.lastMs + .2 * WI : WI), sI.unmap(), II.pool.push(sI), II.inFlight--
      }), (() => {
        II.inFlight--
      }))
    }

    function MI(II) {
      II.querySet.destroy(), II.resolveBuf.destroy();
      for (const RI of II.pool) RI.destroy();
      II.pool.length = 0
    }
    sI.r(RI), sI.d(RI, {
      createGpuFrameTimer: () => QI,
      destroyGpuFrameTimer: () => MI,
      gpuFrameTimerBegin: () => TI,
      gpuFrameTimerEnd: () => eI,
      gpuFrameTimerResolve: () => gI,
      gpuTimingSupportedFor: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);