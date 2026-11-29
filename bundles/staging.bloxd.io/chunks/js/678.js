export const id = 678;
export const ids = [678];
export const modules = {
  64875: (XX, RX, CX) => {
    function fX(XX) {
      return XX.features.has("timestamp-query")
    }

    function aX(XX) {
      return fX(XX) ? {
        device: XX,
        markerPipeline: XX.createComputePipeline({
          layout: "auto",
          compute: {
            module: XX.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: XX.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: XX.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function nX(XX, RX) {
      const CX = RX.beginComputePass({
        timestampWrites: {
          querySet: XX.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      CX.setPipeline(XX.markerPipeline), CX.dispatchWorkgroups(1), CX.end()
    }

    function AX(XX, RX) {
      const CX = RX.beginComputePass({
        timestampWrites: {
          querySet: XX.querySet,
          endOfPassWriteIndex: 1
        }
      });
      CX.setPipeline(XX.markerPipeline), CX.dispatchWorkgroups(1), CX.end()
    }

    function oX(XX) {
      if (XX.inFlight > 3) return;
      const RX = XX.device,
        CX = XX.pool.pop() ?? RX.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        fX = RX.createCommandEncoder();
      fX.resolveQuerySet(XX.querySet, 0, 2, XX.resolveBuf, 0), fX.copyBufferToBuffer(XX.resolveBuf, 0, CX, 0, 16), RX.queue.submit([fX.finish()]), XX.inFlight++, CX.mapAsync(GPUMapMode.READ).then((() => {
        const RX = new BigInt64Array(CX.getMappedRange()),
          fX = Number(RX[1] - RX[0]) / 1e6;
        fX >= 0 && fX < 5e3 && (XX.lastMs = XX.lastMs > 0 ? .8 * XX.lastMs + .2 * fX : fX), CX.unmap(), XX.pool.push(CX), XX.inFlight--
      }), (() => {
        XX.inFlight--
      }))
    }

    function iX(XX) {
      XX.querySet.destroy(), XX.resolveBuf.destroy();
      for (const RX of XX.pool) RX.destroy();
      XX.pool.length = 0
    }
    CX.r(RX), CX.d(RX, {
      createGpuFrameTimer: () => aX,
      destroyGpuFrameTimer: () => iX,
      gpuFrameTimerBegin: () => nX,
      gpuFrameTimerEnd: () => AX,
      gpuFrameTimerResolve: () => oX,
      gpuTimingSupportedFor: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);