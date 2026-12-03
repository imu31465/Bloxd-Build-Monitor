export const id = 713;
export const ids = [713];
export const modules = {
  67430: (UU, uU, FU) => {
    function tU(UU) {
      return UU.features.has("timestamp-query")
    }

    function aU(UU) {
      return tU(UU) ? {
        device: UU,
        markerPipeline: UU.createComputePipeline({
          layout: "auto",
          compute: {
            module: UU.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: UU.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: UU.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function gU(UU, uU) {
      const FU = uU.beginComputePass({
        timestampWrites: {
          querySet: UU.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      FU.setPipeline(UU.markerPipeline), FU.dispatchWorkgroups(1), FU.end()
    }

    function pU(UU, uU) {
      const FU = uU.beginComputePass({
        timestampWrites: {
          querySet: UU.querySet,
          endOfPassWriteIndex: 1
        }
      });
      FU.setPipeline(UU.markerPipeline), FU.dispatchWorkgroups(1), FU.end()
    }

    function nU(UU) {
      if (UU.inFlight > 3) return;
      const uU = UU.device,
        FU = UU.pool.pop() ?? uU.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        tU = uU.createCommandEncoder();
      tU.resolveQuerySet(UU.querySet, 0, 2, UU.resolveBuf, 0), tU.copyBufferToBuffer(UU.resolveBuf, 0, FU, 0, 16), uU.queue.submit([tU.finish()]), UU.inFlight++, FU.mapAsync(GPUMapMode.READ).then((() => {
        const uU = new BigInt64Array(FU.getMappedRange()),
          tU = Number(uU[1] - uU[0]) / 1e6;
        tU >= 0 && tU < 5e3 && (UU.lastMs = UU.lastMs > 0 ? .8 * UU.lastMs + .2 * tU : tU), FU.unmap(), UU.pool.push(FU), UU.inFlight--
      }), (() => {
        UU.inFlight--
      }))
    }

    function NU(UU) {
      UU.querySet.destroy(), UU.resolveBuf.destroy();
      for (const uU of UU.pool) uU.destroy();
      UU.pool.length = 0
    }
    FU.r(uU), FU.d(uU, {
      createGpuFrameTimer: () => aU,
      destroyGpuFrameTimer: () => NU,
      gpuFrameTimerBegin: () => gU,
      gpuFrameTimerEnd: () => pU,
      gpuFrameTimerResolve: () => nU,
      gpuTimingSupportedFor: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);