export const id = 693;
export const ids = [693];
export const modules = {
  65820: (FF, jF, pF) => {
    function HF(FF) {
      return FF.features.has("timestamp-query")
    }

    function oF(FF) {
      return HF(FF) ? {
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

    function vF(FF, jF) {
      const pF = jF.beginComputePass({
        timestampWrites: {
          querySet: FF.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      pF.setPipeline(FF.markerPipeline), pF.dispatchWorkgroups(1), pF.end()
    }

    function WF(FF, jF) {
      const pF = jF.beginComputePass({
        timestampWrites: {
          querySet: FF.querySet,
          endOfPassWriteIndex: 1
        }
      });
      pF.setPipeline(FF.markerPipeline), pF.dispatchWorkgroups(1), pF.end()
    }

    function tF(FF) {
      if (FF.inFlight > 3) return;
      const jF = FF.device,
        pF = FF.pool.pop() ?? jF.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        HF = jF.createCommandEncoder();
      HF.resolveQuerySet(FF.querySet, 0, 2, FF.resolveBuf, 0), HF.copyBufferToBuffer(FF.resolveBuf, 0, pF, 0, 16), jF.queue.submit([HF.finish()]), FF.inFlight++, pF.mapAsync(GPUMapMode.READ).then((() => {
        const jF = new BigInt64Array(pF.getMappedRange()),
          HF = Number(jF[1] - jF[0]) / 1e6;
        HF >= 0 && HF < 5e3 && (FF.lastMs = FF.lastMs > 0 ? .8 * FF.lastMs + .2 * HF : HF), pF.unmap(), FF.pool.push(pF), FF.inFlight--
      }), (() => {
        FF.inFlight--
      }))
    }

    function KF(FF) {
      FF.querySet.destroy(), FF.resolveBuf.destroy();
      for (const jF of FF.pool) jF.destroy();
      FF.pool.length = 0
    }
    pF.r(jF), pF.d(jF, {
      createGpuFrameTimer: () => oF,
      destroyGpuFrameTimer: () => KF,
      gpuFrameTimerBegin: () => vF,
      gpuFrameTimerEnd: () => WF,
      gpuFrameTimerResolve: () => tF,
      gpuTimingSupportedFor: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);