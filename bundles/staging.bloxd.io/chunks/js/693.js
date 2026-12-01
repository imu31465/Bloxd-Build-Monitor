export const id = 693;
export const ids = [693];
export const modules = {
  65597: (rr, Lr, tr) => {
    function pr(rr) {
      return rr.features.has("timestamp-query")
    }

    function sr(rr) {
      return pr(rr) ? {
        device: rr,
        markerPipeline: rr.createComputePipeline({
          layout: "auto",
          compute: {
            module: rr.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: rr.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: rr.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function Kr(rr, Lr) {
      const tr = Lr.beginComputePass({
        timestampWrites: {
          querySet: rr.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      tr.setPipeline(rr.markerPipeline), tr.dispatchWorkgroups(1), tr.end()
    }

    function Cr(rr, Lr) {
      const tr = Lr.beginComputePass({
        timestampWrites: {
          querySet: rr.querySet,
          endOfPassWriteIndex: 1
        }
      });
      tr.setPipeline(rr.markerPipeline), tr.dispatchWorkgroups(1), tr.end()
    }

    function br(rr) {
      if (rr.inFlight > 3) return;
      const Lr = rr.device,
        tr = rr.pool.pop() ?? Lr.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        pr = Lr.createCommandEncoder();
      pr.resolveQuerySet(rr.querySet, 0, 2, rr.resolveBuf, 0), pr.copyBufferToBuffer(rr.resolveBuf, 0, tr, 0, 16), Lr.queue.submit([pr.finish()]), rr.inFlight++, tr.mapAsync(GPUMapMode.READ).then((() => {
        const Lr = new BigInt64Array(tr.getMappedRange()),
          pr = Number(Lr[1] - Lr[0]) / 1e6;
        pr >= 0 && pr < 5e3 && (rr.lastMs = rr.lastMs > 0 ? .8 * rr.lastMs + .2 * pr : pr), tr.unmap(), rr.pool.push(tr), rr.inFlight--
      }), (() => {
        rr.inFlight--
      }))
    }

    function kr(rr) {
      rr.querySet.destroy(), rr.resolveBuf.destroy();
      for (const Lr of rr.pool) Lr.destroy();
      rr.pool.length = 0
    }
    tr.r(Lr), tr.d(Lr, {
      createGpuFrameTimer: () => sr,
      destroyGpuFrameTimer: () => kr,
      gpuFrameTimerBegin: () => Kr,
      gpuFrameTimerEnd: () => Cr,
      gpuFrameTimerResolve: () => br,
      gpuTimingSupportedFor: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);