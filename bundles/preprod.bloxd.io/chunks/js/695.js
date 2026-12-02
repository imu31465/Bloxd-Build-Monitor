export const id = 695;
export const ids = [695];
export const modules = {
  65975: (VV, XV, PV) => {
    function tV(VV) {
      return VV.features.has("timestamp-query")
    }

    function pV(VV) {
      return tV(VV) ? {
        device: VV,
        markerPipeline: VV.createComputePipeline({
          layout: "auto",
          compute: {
            module: VV.createShaderModule({
              code: "@compute @workgroup_size(1) fn main() {}"
            }),
            entryPoint: "main"
          }
        }),
        querySet: VV.createQuerySet({
          type: "timestamp",
          count: 2
        }),
        resolveBuf: VV.createBuffer({
          size: 16,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        }),
        pool: [],
        lastMs: 0,
        inFlight: 0
      } : null
    }

    function fV(VV, XV) {
      const PV = XV.beginComputePass({
        timestampWrites: {
          querySet: VV.querySet,
          beginningOfPassWriteIndex: 0
        }
      });
      PV.setPipeline(VV.markerPipeline), PV.dispatchWorkgroups(1), PV.end()
    }

    function IV(VV, XV) {
      const PV = XV.beginComputePass({
        timestampWrites: {
          querySet: VV.querySet,
          endOfPassWriteIndex: 1
        }
      });
      PV.setPipeline(VV.markerPipeline), PV.dispatchWorkgroups(1), PV.end()
    }

    function SV(VV) {
      if (VV.inFlight > 3) return;
      const XV = VV.device,
        PV = VV.pool.pop() ?? XV.createBuffer({
          size: 16,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        tV = XV.createCommandEncoder();
      tV.resolveQuerySet(VV.querySet, 0, 2, VV.resolveBuf, 0), tV.copyBufferToBuffer(VV.resolveBuf, 0, PV, 0, 16), XV.queue.submit([tV.finish()]), VV.inFlight++, PV.mapAsync(GPUMapMode.READ).then((() => {
        const XV = new BigInt64Array(PV.getMappedRange()),
          tV = Number(XV[1] - XV[0]) / 1e6;
        tV >= 0 && tV < 5e3 && (VV.lastMs = VV.lastMs > 0 ? .8 * VV.lastMs + .2 * tV : tV), PV.unmap(), VV.pool.push(PV), VV.inFlight--
      }), (() => {
        VV.inFlight--
      }))
    }

    function gV(VV) {
      VV.querySet.destroy(), VV.resolveBuf.destroy();
      for (const XV of VV.pool) XV.destroy();
      VV.pool.length = 0
    }
    PV.r(XV), PV.d(XV, {
      createGpuFrameTimer: () => pV,
      destroyGpuFrameTimer: () => gV,
      gpuFrameTimerBegin: () => fV,
      gpuFrameTimerEnd: () => IV,
      gpuFrameTimerResolve: () => SV,
      gpuTimingSupportedFor: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);