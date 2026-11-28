export const id = 678;
export const ids = [678];
export const modules = {
  64975: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return JJ.features.has("timestamp-query")
    }

    function sJ(JJ) {
      return eJ(JJ) ? {
        device: JJ,
        markerPipeline: JJ.createComputePipeline({
          layout: "auto",
          compute: {
            module: JJ.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: JJ.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: JJ.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function nJ(JJ, ZJ) {
      const cJ = ZJ.beginComputePass({
        timestampWrites: {
          querySet: JJ.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      cJ.setPipeline(JJ.markerPipeline), cJ.dispatchWorkgroups(1), cJ.end()
    }

    function WJ(JJ, ZJ) {
      const cJ = ZJ.beginComputePass({
        timestampWrites: {
          querySet: JJ.querySet,
          endOfPassWriteIndex: 1
        }
      });
      cJ.setPipeline(JJ.markerPipeline), cJ.dispatchWorkgroups(1), cJ.end()
    }

    function PJ(JJ) {
      if (JJ.inFlight > 3) return;
      const ZJ = JJ.device,
        cJ = JJ.pool.pop() ?? ZJ.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        eJ = ZJ.createCommandEncoder();
      eJ.resolveQuerySet(JJ.querySet, 0, 2, JJ.resolveBuf, 0), eJ.copyBufferToBuffer(JJ.resolveBuf, 0, cJ, 0, 16), ZJ.queue.submit([eJ.finish()]), JJ.inFlight++, cJ.mapAsync(GPUMapMode.READ).then((() => {
        const ZJ = new BigInt64Array(cJ.getMappedRange()),
          eJ = Number(ZJ[1] - ZJ[0]) / 1e6;
        eJ >= 0 && eJ < 5e3 && (JJ.lastMs = JJ.lastMs > 0 ? .8 * JJ.lastMs + .2 * eJ : eJ), cJ.unmap(), JJ.pool.push(cJ), JJ.inFlight--
      }), (() => {
        JJ.inFlight--
      }))
    }

    function xJ(JJ) {
      JJ.querySet.destroy(), JJ.resolveBuf.destroy();
      for (const ZJ of JJ.pool) ZJ.destroy();
      JJ.pool.length = 0
    }
    cJ.r(ZJ), cJ.d(ZJ, {
      createGpuFrameTimer: () => sJ,
      destroyGpuFrameTimer: () => xJ,
      gpuFrameTimerBegin: () => nJ,
      gpuFrameTimerEnd: () => WJ,
      gpuFrameTimerResolve: () => PJ,
      gpuTimingSupportedFor: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);