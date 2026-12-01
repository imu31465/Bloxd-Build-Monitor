export const id = 683;
export const ids = [683];
export const modules = {
  65593: (xx, Hx, Ox) => {
    function rx(xx) {
      return xx.features.has("timestamp-query")
    }

    function Kx(xx) {
      return rx(xx) ? {
        device: xx,
        markerPipeline: xx.createComputePipeline({
          layout: "auto",
          compute: {
            module: xx.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: xx.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: xx.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function hx(xx, Hx) {
      const Ox = Hx.beginComputePass({
        timestampWrites: {
          querySet: xx.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      Ox.setPipeline(xx.markerPipeline), Ox.dispatchWorkgroups(1), Ox.end()
    }

    function cx(xx, Hx) {
      const Ox = Hx.beginComputePass({
        timestampWrites: {
          querySet: xx.querySet,
          endOfPassWriteIndex: 1
        }
      });
      Ox.setPipeline(xx.markerPipeline), Ox.dispatchWorkgroups(1), Ox.end()
    }

    function Jx(xx) {
      if (xx.inFlight > 3) return;
      const Hx = xx.device,
        Ox = xx.pool.pop() ?? Hx.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        rx = Hx.createCommandEncoder();
      rx.resolveQuerySet(xx.querySet, 0, 2, xx.resolveBuf, 0), rx.copyBufferToBuffer(xx.resolveBuf, 0, Ox, 0, 16), Hx.queue.submit([rx.finish()]), xx.inFlight++, Ox.mapAsync(GPUMapMode.READ).then((() => {
        const Hx = new BigInt64Array(Ox.getMappedRange()),
          rx = Number(Hx[1] - Hx[0]) / 1e6;
        rx >= 0 && rx < 5e3 && (xx.lastMs = xx.lastMs > 0 ? .8 * xx.lastMs + .2 * rx : rx), Ox.unmap(), xx.pool.push(Ox), xx.inFlight--
      }), (() => {
        xx.inFlight--
      }))
    }

    function tx(xx) {
      xx.querySet.destroy(), xx.resolveBuf.destroy();
      for (const Hx of xx.pool) Hx.destroy();
      xx.pool.length = 0
    }
    Ox.r(Hx), Ox.d(Hx, {
      createGpuFrameTimer: () => Kx,
      destroyGpuFrameTimer: () => tx,
      gpuFrameTimerBegin: () => hx,
      gpuFrameTimerEnd: () => cx,
      gpuFrameTimerResolve: () => Jx,
      gpuTimingSupportedFor: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);