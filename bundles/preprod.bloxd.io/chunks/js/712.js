export const id = 712;
export const ids = [712];
export const modules = {
  67147: (FF, cF, IF) => {
    function KF(FF) {
      return FF.features.has("timestamp-query")
    }

    function sF(FF) {
      return KF(FF) ? {
        device: FF,
        markerPipeline: FF.createComputePipeline({
          layout: "auto",
          compute: {
            module: FF.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: FF.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: FF.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function AF(FF, cF) {
      const IF = cF.beginComputePass({
        timestampWrites: {
          querySet: FF.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      IF.setPipeline(FF.markerPipeline), IF.dispatchWorkgroups(1), IF.end()
    }

    function uF(FF, cF) {
      const IF = cF.beginComputePass({
        timestampWrites: {
          querySet: FF.querySet,
          endOfPassWriteIndex: 1
        }
      });
      IF.setPipeline(FF.markerPipeline), IF.dispatchWorkgroups(1), IF.end()
    }

    function iF(FF) {
      if (FF.inFlight > 3) return;
      const cF = FF.device,
        IF = FF.pool.pop() ?? cF.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        KF = cF.createCommandEncoder();
      KF.resolveQuerySet(FF.querySet, 0, 2, FF.resolveBuf, 0), KF.copyBufferToBuffer(FF.resolveBuf, 0, IF, 0, 16), cF.queue.submit([KF.finish()]), FF.inFlight++, IF.mapAsync(GPUMapMode.READ).then((() => {
        const cF = new BigInt64Array(IF.getMappedRange()),
          KF = Number(cF[1] - cF[0]) / 1e6;
        KF >= 0 && KF < 5e3 && (FF.lastMs = FF.lastMs > 0 ? .8 * FF.lastMs + .2 * KF : KF), IF.unmap(), FF.pool.push(IF), FF.inFlight--
      }), (() => {
        FF.inFlight--
      }))
    }

    function bF(FF) {
      FF.querySet.destroy(), FF.resolveBuf.destroy();
      for (const cF of FF.pool) cF.destroy();
      FF.pool.length = 0
    }
    IF.r(cF), IF.d(cF, {
      createGpuFrameTimer: () => sF,
      destroyGpuFrameTimer: () => bF,
      gpuFrameTimerBegin: () => AF,
      gpuFrameTimerEnd: () => uF,
      gpuFrameTimerResolve: () => iF,
      gpuTimingSupportedFor: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);