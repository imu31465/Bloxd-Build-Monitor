export const id = 693;
export const ids = [693];
export const modules = {
  66099: (ee, Me, Pe) => {
    function Be(ee) {
      return ee.features.has("timestamp-query")
    }

    function fe(ee) {
      return Be(ee) ? {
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

    function Ee(ee, Me) {
      const Pe = Me.beginComputePass({
        timestampWrites: {
          querySet: ee.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      Pe.setPipeline(ee.markerPipeline), Pe.dispatchWorkgroups(1), Pe.end()
    }

    function Ne(ee, Me) {
      const Pe = Me.beginComputePass({
        timestampWrites: {
          querySet: ee.querySet,
          endOfPassWriteIndex: 1
        }
      });
      Pe.setPipeline(ee.markerPipeline), Pe.dispatchWorkgroups(1), Pe.end()
    }

    function Qe(ee) {
      if (ee.inFlight > 3) return;
      const Me = ee.device,
        Pe = ee.pool.pop() ?? Me.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Be = Me.createCommandEncoder();
      Be.resolveQuerySet(ee.querySet, 0, 2, ee.resolveBuf, 0), Be.copyBufferToBuffer(ee.resolveBuf, 0, Pe, 0, 16), Me.queue.submit([Be.finish()]), ee.inFlight++, Pe.mapAsync(GPUMapMode.READ).then((() => {
        const Me = new BigInt64Array(Pe.getMappedRange()),
          Be = Number(Me[1] - Me[0]) / 1e6;
        Be >= 0 && Be < 5e3 && (ee.lastMs = ee.lastMs > 0 ? .8 * ee.lastMs + .2 * Be : Be), Pe.unmap(), ee.pool.push(Pe), ee.inFlight--
      }), (() => {
        ee.inFlight--
      }))
    }

    function Fe(ee) {
      ee.querySet.destroy(), ee.resolveBuf.destroy();
      for (const Me of ee.pool) Me.destroy();
      ee.pool.length = 0
    }
    Pe.r(Me), Pe.d(Me, {
      createGpuFrameTimer: () => fe,
      destroyGpuFrameTimer: () => Fe,
      gpuFrameTimerBegin: () => Ee,
      gpuFrameTimerEnd: () => Ne,
      gpuFrameTimerResolve: () => Qe,
      gpuTimingSupportedFor: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);