export const id = 720;
export const ids = [720];
export const modules = {
  67719: (xx, px, gx) => {
    function Zx(xx) {
      return xx.features.has("timestamp-query")
    }

    function Px(xx) {
      return Zx(xx) ? {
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

    function Ux(xx, px) {
      const gx = px.beginComputePass({
        timestampWrites: {
          querySet: xx.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      gx.setPipeline(xx.markerPipeline), gx.dispatchWorkgroups(1), gx.end()
    }

    function bx(xx, px) {
      const gx = px.beginComputePass({
        timestampWrites: {
          querySet: xx.querySet,
          endOfPassWriteIndex: 1
        }
      });
      gx.setPipeline(xx.markerPipeline), gx.dispatchWorkgroups(1), gx.end()
    }

    function Fx(xx) {
      if (xx.inFlight > 3) return;
      const px = xx.device,
        gx = xx.pool.pop() ?? px.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Zx = px.createCommandEncoder();
      Zx.resolveQuerySet(xx.querySet, 0, 2, xx.resolveBuf, 0), Zx.copyBufferToBuffer(xx.resolveBuf, 0, gx, 0, 16), px.queue.submit([Zx.finish()]), xx.inFlight++, gx.mapAsync(GPUMapMode.READ).then((() => {
        const px = new BigInt64Array(gx.getMappedRange()),
          Zx = Number(px[1] - px[0]) / 1e6;
        Zx >= 0 && Zx < 5e3 && (xx.lastMs = xx.lastMs > 0 ? .8 * xx.lastMs + .2 * Zx : Zx), gx.unmap(), xx.pool.push(gx), xx.inFlight--
      }), (() => {
        xx.inFlight--
      }))
    }

    function fx(xx) {
      xx.querySet.destroy(), xx.resolveBuf.destroy();
      for (const px of xx.pool) px.destroy();
      xx.pool.length = 0
    }
    gx.r(px), gx.d(px, {
      createGpuFrameTimer: () => Px,
      destroyGpuFrameTimer: () => fx,
      gpuFrameTimerBegin: () => Ux,
      gpuFrameTimerEnd: () => bx,
      gpuFrameTimerResolve: () => Fx,
      gpuTimingSupportedFor: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);