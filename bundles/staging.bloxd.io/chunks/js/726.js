export const id = 726;
export const ids = [726];
export const modules = {
  68661: (NN, nN, eN) => {
    function tN(NN) {
      return NN.features.has("timestamp-query")
    }

    function ON(NN) {
      return tN(NN) ? {
        device: NN,
        markerPipeline: NN.createComputePipeline({
          layout: "auto",
          compute: {
            module: NN.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: NN.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: NN.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function VN(NN, nN) {
      const eN = nN.beginComputePass({
        timestampWrites: {
          querySet: NN.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      eN.setPipeline(NN.markerPipeline), eN.dispatchWorkgroups(1), eN.end()
    }

    function uN(NN, nN) {
      const eN = nN.beginComputePass({
        timestampWrites: {
          querySet: NN.querySet,
          endOfPassWriteIndex: 1
        }
      });
      eN.setPipeline(NN.markerPipeline), eN.dispatchWorkgroups(1), eN.end()
    }

    function KN(NN) {
      if (NN.inFlight > 3) return;
      const nN = NN.device,
        eN = NN.pool.pop() ?? nN.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        tN = nN.createCommandEncoder();
      tN.resolveQuerySet(NN.querySet, 0, 2, NN.resolveBuf, 0), tN.copyBufferToBuffer(NN.resolveBuf, 0, eN, 0, 16), nN.queue.submit([tN.finish()]), NN.inFlight++, eN.mapAsync(GPUMapMode.READ).then((() => {
        const nN = new BigInt64Array(eN.getMappedRange()),
          tN = Number(nN[1] - nN[0]) / 1e6;
        tN >= 0 && tN < 5e3 && (NN.lastMs = NN.lastMs > 0 ? .8 * NN.lastMs + .2 * tN : tN), eN.unmap(), NN.pool.push(eN), NN.inFlight--
      }), (() => {
        NN.inFlight--
      }))
    }

    function HN(NN) {
      NN.querySet.destroy(), NN.resolveBuf.destroy();
      for (const nN of NN.pool) nN.destroy();
      NN.pool.length = 0
    }
    eN.r(nN), eN.d(nN, {
      createGpuFrameTimer: () => ON,
      destroyGpuFrameTimer: () => HN,
      gpuFrameTimerBegin: () => VN,
      gpuFrameTimerEnd: () => uN,
      gpuFrameTimerResolve: () => KN,
      gpuTimingSupportedFor: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);