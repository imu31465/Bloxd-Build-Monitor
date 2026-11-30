export const id = 683;
export const ids = [683];
export const modules = {
  65154: (CC, DC, lC) => {
    function oC(CC) {
      return CC.features.has("timestamp-query")
    }

    function aC(CC) {
      return oC(CC) ? {
        device: CC,
        markerPipeline: CC.createComputePipeline({
          layout: "auto",
          compute: {
            module: CC.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: CC.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: CC.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function PC(CC, DC) {
      const lC = DC.beginComputePass({
        timestampWrites: {
          querySet: CC.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      lC.setPipeline(CC.markerPipeline), lC.dispatchWorkgroups(1), lC.end()
    }

    function AC(CC, DC) {
      const lC = DC.beginComputePass({
        timestampWrites: {
          querySet: CC.querySet,
          endOfPassWriteIndex: 1
        }
      });
      lC.setPipeline(CC.markerPipeline), lC.dispatchWorkgroups(1), lC.end()
    }

    function KC(CC) {
      if (CC.inFlight > 3) return;
      const DC = CC.device,
        lC = CC.pool.pop() ?? DC.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        oC = DC.createCommandEncoder();
      oC.resolveQuerySet(CC.querySet, 0, 2, CC.resolveBuf, 0), oC.copyBufferToBuffer(CC.resolveBuf, 0, lC, 0, 16), DC.queue.submit([oC.finish()]), CC.inFlight++, lC.mapAsync(GPUMapMode.READ).then((() => {
        const DC = new BigInt64Array(lC.getMappedRange()),
          oC = Number(DC[1] - DC[0]) / 1e6;
        oC >= 0 && oC < 5e3 && (CC.lastMs = CC.lastMs > 0 ? .8 * CC.lastMs + .2 * oC : oC), lC.unmap(), CC.pool.push(lC), CC.inFlight--
      }), (() => {
        CC.inFlight--
      }))
    }

    function LC(CC) {
      CC.querySet.destroy(), CC.resolveBuf.destroy();
      for (const DC of CC.pool) DC.destroy();
      CC.pool.length = 0
    }
    lC.r(DC), lC.d(DC, {
      createGpuFrameTimer: () => aC,
      destroyGpuFrameTimer: () => LC,
      gpuFrameTimerBegin: () => PC,
      gpuFrameTimerEnd: () => AC,
      gpuFrameTimerResolve: () => KC,
      gpuTimingSupportedFor: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);