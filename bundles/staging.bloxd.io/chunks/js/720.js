export const id = 720;
export const ids = [720];
export const modules = {
  68154: (bb, Lb, Qb) => {
    function Yb(bb) {
      return bb.features.has("timestamp-query")
    }

    function Vb(bb) {
      return Yb(bb) ? {
        device: bb,
        markerPipeline: bb.createComputePipeline({
          layout: "auto",
          compute: {
            module: bb.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: bb.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: bb.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function Hb(bb, Lb) {
      const Qb = Lb.beginComputePass({
        timestampWrites: {
          querySet: bb.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      Qb.setPipeline(bb.markerPipeline), Qb.dispatchWorkgroups(1), Qb.end()
    }

    function Sb(bb, Lb) {
      const Qb = Lb.beginComputePass({
        timestampWrites: {
          querySet: bb.querySet,
          endOfPassWriteIndex: 1
        }
      });
      Qb.setPipeline(bb.markerPipeline), Qb.dispatchWorkgroups(1), Qb.end()
    }

    function rb(bb) {
      if (bb.inFlight > 3) return;
      const Lb = bb.device,
        Qb = bb.pool.pop() ?? Lb.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Yb = Lb.createCommandEncoder();
      Yb.resolveQuerySet(bb.querySet, 0, 2, bb.resolveBuf, 0), Yb.copyBufferToBuffer(bb.resolveBuf, 0, Qb, 0, 16), Lb.queue.submit([Yb.finish()]), bb.inFlight++, Qb.mapAsync(GPUMapMode.READ).then((() => {
        const Lb = new BigInt64Array(Qb.getMappedRange()),
          Yb = Number(Lb[1] - Lb[0]) / 1e6;
        Yb >= 0 && Yb < 5e3 && (bb.lastMs = bb.lastMs > 0 ? .8 * bb.lastMs + .2 * Yb : Yb), Qb.unmap(), bb.pool.push(Qb), bb.inFlight--
      }), (() => {
        bb.inFlight--
      }))
    }

    function fb(bb) {
      bb.querySet.destroy(), bb.resolveBuf.destroy();
      for (const Lb of bb.pool) Lb.destroy();
      bb.pool.length = 0
    }
    Qb.r(Lb), Qb.d(Lb, {
      createGpuFrameTimer: () => Vb,
      destroyGpuFrameTimer: () => fb,
      gpuFrameTimerBegin: () => Hb,
      gpuFrameTimerEnd: () => Sb,
      gpuFrameTimerResolve: () => rb,
      gpuTimingSupportedFor: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);