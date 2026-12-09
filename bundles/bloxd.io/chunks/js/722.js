export const id = 722;
export const ids = [722];
export const modules = {
  68282: (ee, Qe, je) => {
    function le(ee) {
      return ee.features.has("timestamp-query")
    }

    function Me(ee) {
      return le(ee) ? {
        device: ee,
        markerPipeline: ee.createComputePipeline({
          layout: "auto",
          compute: {
            module: ee.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: ee.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: ee.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function ae(ee, Qe) {
      const je = Qe.beginComputePass({
        timestampWrites: {
          querySet: ee.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      je.setPipeline(ee.markerPipeline), je.dispatchWorkgroups(1), je.end()
    }

    function Re(ee, Qe) {
      const je = Qe.beginComputePass({
        timestampWrites: {
          querySet: ee.querySet,
          endOfPassWriteIndex: 1
        }
      });
      je.setPipeline(ee.markerPipeline), je.dispatchWorkgroups(1), je.end()
    }

    function ne(ee) {
      if (ee.inFlight > 3) return;
      const Qe = ee.device,
        je = ee.pool.pop() ?? Qe.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        le = Qe.createCommandEncoder();
      le.resolveQuerySet(ee.querySet, 0, 2, ee.resolveBuf, 0), le.copyBufferToBuffer(ee.resolveBuf, 0, je, 0, 16), Qe.queue.submit([le.finish()]), ee.inFlight++, je.mapAsync(GPUMapMode.READ).then((() => {
        const Qe = new BigInt64Array(je.getMappedRange()),
          le = Number(Qe[1] - Qe[0]) / 1e6;
        le >= 0 && le < 5e3 && (ee.lastMs = ee.lastMs > 0 ? .8 * ee.lastMs + .2 * le : le), je.unmap(), ee.pool.push(je), ee.inFlight--
      }), (() => {
        ee.inFlight--
      }))
    }

    function Ye(ee) {
      ee.querySet.destroy(), ee.resolveBuf.destroy();
      for (const Qe of ee.pool) Qe.destroy();
      ee.pool.length = 0
    }
    je.r(Qe), je.d(Qe, {
      createGpuFrameTimer: () => Me,
      destroyGpuFrameTimer: () => Ye,
      gpuFrameTimerBegin: () => ae,
      gpuFrameTimerEnd: () => Re,
      gpuFrameTimerResolve: () => ne,
      gpuTimingSupportedFor: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);