export const id = 722;
export const ids = [722];
export const modules = {
  68345: (PP, JP, RP) => {
    function AP(PP) {
      return PP.features.has("timestamp-query")
    }

    function fP(PP) {
      return AP(PP) ? {
        device: PP,
        markerPipeline: PP.createComputePipeline({
          layout: "auto",
          compute: {
            module: PP.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: PP.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: PP.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function sP(PP, JP) {
      const RP = JP.beginComputePass({
        timestampWrites: {
          querySet: PP.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      RP.setPipeline(PP.markerPipeline), RP.dispatchWorkgroups(1), RP.end()
    }

    function SP(PP, JP) {
      const RP = JP.beginComputePass({
        timestampWrites: {
          querySet: PP.querySet,
          endOfPassWriteIndex: 1
        }
      });
      RP.setPipeline(PP.markerPipeline), RP.dispatchWorkgroups(1), RP.end()
    }

    function GP(PP) {
      if (PP.inFlight > 3) return;
      const JP = PP.device,
        RP = PP.pool.pop() ?? JP.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        AP = JP.createCommandEncoder();
      AP.resolveQuerySet(PP.querySet, 0, 2, PP.resolveBuf, 0), AP.copyBufferToBuffer(PP.resolveBuf, 0, RP, 0, 16), JP.queue.submit([AP.finish()]), PP.inFlight++, RP.mapAsync(GPUMapMode.READ).then((() => {
        const JP = new BigInt64Array(RP.getMappedRange()),
          AP = Number(JP[1] - JP[0]) / 1e6;
        AP >= 0 && AP < 5e3 && (PP.lastMs = PP.lastMs > 0 ? .8 * PP.lastMs + .2 * AP : AP), RP.unmap(), PP.pool.push(RP), PP.inFlight--
      }), (() => {
        PP.inFlight--
      }))
    }

    function lP(PP) {
      PP.querySet.destroy(), PP.resolveBuf.destroy();
      for (const JP of PP.pool) JP.destroy();
      PP.pool.length = 0
    }
    RP.r(JP), RP.d(JP, {
      createGpuFrameTimer: () => fP,
      destroyGpuFrameTimer: () => lP,
      gpuFrameTimerBegin: () => sP,
      gpuFrameTimerEnd: () => SP,
      gpuFrameTimerResolve: () => GP,
      gpuTimingSupportedFor: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);