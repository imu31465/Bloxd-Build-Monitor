export const id = 658;
export const ids = [658];
export const modules = {
  56795: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(56789),
      aU = FU(56798);

    function gU(UU) {
      (0, aU.b)(UU), (0, tU.r)(UU);
      const uU = UU._surfaces;
      for (const FU of uU) FU._renderingContexts.length = 0, FU._ro?.disconnect(), FU._context.unconfigure();
      uU.length = 0;
      try {
        UU._disposeManagedResources?.(), UU._disposeStorageBuffers?.()
      } finally {
        UU._device.destroy()
      }
    }
  },
  56789: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      d: () => bU,
      e: () => KU,
      i: () => xU,
      m: () => vU,
      p: () => qU,
      r: () => CU
    });
    var tU = FU(56749);
    var aU = "Babylon Lite v1.32.0",
      gU = FU(56793);

    function pU(UU) {
      return "clientWidth" in UU
    }
    var nU = 1;

    function NU(UU, uU, FU) {
      const NU = uU.getContext("webgpu");
      NU || (0, tU.c)(54), pU(uU) && uU.setAttribute("data-engine", aU);
      const dU = FU?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        AU = FU?.srgb ? (oU = dU).endsWith("-srgb") ? oU : `${oU}-srgb` : dU;
      var oU;
      const WU = FU?.alphaMode ?? "opaque";
      NU.configure({
        device: UU._device,
        format: dU,
        alphaMode: WU,
        viewFormats: [AU]
      });
      const KU = 1 === FU?.msaaSamples ? 1 : 4,
        xU = (0, gU.c)({
          lbl: "swapchain",
          format: AU,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return xU._eager = !0, {
        engine: UU,
        canvas: uU,
        format: AU,
        msaaSamples: KU,
        scRT: xU,
        maxDevicePixelRatio: FU?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: nU++,
        _context: NU,
        _configureFormat: dU,
        _alphaMode: WU,
        _renderingContexts: []
      }
    }

    function dU(UU) {
      const uU = UU._context.getCurrentTexture(),
        FU = UU.scRT;
      FU._colorTexture = uU, FU._colorView = uU.createView({
        format: UU.format
      }), FU._width = uU.width, FU._height = uU.height
    }

    function AU(UU) {
      const uU = UU.canvas;
      if (!pU(uU)) return;
      const FU = UU._w ?? uU.clientWidth,
        tU = UU._h ?? uU.clientHeight;
      if (!(FU > 0 && tU > 0)) return;
      const aU = Math.min(globalThis.devicePixelRatio || 1, UU.maxDevicePixelRatio);
      oU(UU, FU * aU | 0, tU * aU | 0)
    }

    function oU(UU, uU, FU) {
      const tU = UU.canvas,
        aU = 0 | uU,
        gU = 0 | FU;
      if (aU > 0 && gU > 0 && (aU !== tU.width || gU !== tU.height)) {
        tU.width = aU, tU.height = gU, UU.scRT._width = aU, UU.scRT._height = gU;
        for (const uU of UU._renderingContexts) uU._resize?.()
      }
    }
    var WU = 0;

    function KU(UU, uU) {
      return -1 !== UU._renderingContexts.indexOf(uU)
    }

    function xU(UU, uU) {
      return -1 === UU._renderingContexts.indexOf(uU) && (UU._renderingContexts.push(uU), !0)
    }
    var LU = null;
    var eU = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function bU(UU, uU) {
      const gU = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...LU ? LU() : {}
      });
      gU || (0, tU.c)(47);
      const pU = LU?.deviceFeatures?.(gU, uU) ?? function(UU) {
          return eU.filter((uU => UU.features.has(uU)))
        }(gU),
        nU = await gU.requestDevice({
          requiredFeatures: pU,
          requiredLimits: uU?.requiredLimits
        });
      console.log(`${aU} - WebGPU engine`);
      const oU = !!uU?.useHighPrecisionMatrix,
        WU = !!uU?.useFloatingOrigin;
      if (WU && !oU && (0, tU.c)(48), oU) {
        const {
          allocateF64Mat4: UU
        } = await FU.e(710).then((() => FU(67410)));
        0
      }
      let KU, xU, bU, qU;
      if (WU) {
        const [{
          wrapRenderableForFO: UU,
          lightFoVersion: uU,
          applyLightFoOffset: tU
        }, {
          makePackMeshWorld: aU
        }] = await Promise.all([FU.e(711).then((() => FU(67417))), FU.e(712).then((() => FU(67424)))]);
        KU = UU, xU = aU, bU = uU, qU = tU
      }
      const CU = {
          _device: nU
        },
        vU = [CU];
      return Object.assign(CU, {
        engine: CU,
        surfaces: vU,
        _surfaces: vU,
        _device: nU,
        _options: uU,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: oU,
        useFloatingOrigin: WU,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: KU,
        _makePackMeshWorld: xU,
        _lightFoVersion: bU,
        _applyLightFoOffset: qU
      }, NU(CU, UU, uU)), AU(CU), dU(CU), CU
    }

    function qU(UU, uU, FU) {
      oU(UU, uU, FU)
    }

    function CU(UU) {
      UU._animFrameId && cancelAnimationFrame(UU._animFrameId), UU._animFrameId = 0, UU._renderFn = null, UU._flushGpuRetirements?.(UU)
    }

    function vU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.surfaces;
      if (FU !== UU.surfaces)
        for (let aU = FU.length; aU--;) FU[aU].engine !== UU && (0, tU.c)(49);
      iU(UU, uU, FU)
    }

    function iU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU._surfaces,
        tU = 0;
      for (let gU = FU.length; gU--;) tU += FU[gU]._renderingContexts.length;
      if (!tU) return UU.drawCallCount = 0, UU._flushGpuRetirements?.(UU);
      const aU = UU._device.createCommandEncoder({
        label: "frame"
      });
      UU._currentEncoder = aU, UU._currentDelta = uU;
      try {
        UU._gpuTimerBegin?.(aU), tU = 0;
        for (let UU = 0; UU < FU.length; UU++) {
          const uU = FU[UU];
          uU._capturePreFrame?.(uU), dU(uU);
          const aU = uU._renderingContexts;
          for (let UU = 0; UU < aU.length; UU++) {
            const uU = aU[UU];
            uU._update(), tU += uU._drawCallsPre + uU._record()
          }
        }
        const uU = UU._currentEncoder;
        for (let UU = 0; UU < FU.length; UU++) {
          const tU = FU[UU];
          tU._captureService?.(tU, uU)
        }
        UU._gpuTimerEnd?.(uU), UU._cbs[0] = uU.finish(), UU._device.queue.submit(UU._cbs), UU._flushGpuRetirements?.(UU), UU.drawCallCount = tU, UU._gpuTimerResolve?.()
      } finally {
        UU._currentEncoder = void 0
      }
    }
  },
  56758: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU,
      k: () => tU
    });
    var tU = globalThis.GPUTextureUsage,
      aU = globalThis.GPUBufferUsage,
      gU = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  56798: (UU, uU, FU) => {
    function tU(UU) {
      aU(UU.splice(0))
    }

    function aU(UU) {
      for (const FU of UU) try {
        FU()
      } catch (uU) {
        console.error("GPU resource retirement failed.", uU)
      }
    }

    function gU(UU, uU) {
      UU._flushGpuRetirements ??= pU, (UU._retirements ??= []).push(uU)
    }

    function pU(UU) {
      const uU = UU._retirements;
      if (!uU) return;
      UU._retirements = null;
      const FU = UU._retiring ??= new Set;
      FU.add(uU), queueMicrotask((() => {
        UU._device.queue.onSubmittedWorkDone().then((() => {
          FU.delete(uU), tU(uU)
        })).catch((() => {}))
      }))
    }

    function nU(UU) {
      const uU = UU._retirements,
        FU = UU._retiring;
      UU._retirements = null, UU._retiring = null, uU && tU(uU), FU?.forEach(tU)
    }
    FU.d(uU, {
      b: () => nU,
      e: () => gU
    })
  },
  56793: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      g: () => pU,
      i: () => nU
    });
    var tU = FU(56758);

    function aU(UU) {
      const uU = UU.size;
      return "canvas" in uU ? uU.canvas : uU
    }

    function gU(UU) {
      return {
        _descriptor: UU,
        _resolveSize: aU,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function pU(UU, uU) {
      if (UU._eager) return void UU._syncEager?.(uU);
      nU(UU);
      const FU = UU._descriptor,
        {
          width: gU,
          height: pU
        } = (UU._resolveSize ?? aU)(FU);
      UU._width = gU, UU._height = pU;
      const NU = uU._device;
      FU.format && (UU._colorTexture = NU.createTexture({
        label: FU.lbl,
        size: {
          width: gU,
          height: pU
        },
        format: FU.format,
        sampleCount: FU.samples,
        usage: tU.k.RENDER_ATTACHMENT | tU.k.TEXTURE_BINDING | tU.k.COPY_SRC | tU.k.COPY_DST
      }), UU._colorView = UU._colorTexture.createView()), FU.dFormat && (UU._depthTexture = NU.createTexture({
        label: FU.lbl,
        size: {
          width: gU,
          height: pU
        },
        format: FU.dFormat,
        sampleCount: FU.samples,
        usage: tU.k.RENDER_ATTACHMENT | tU.k.TEXTURE_BINDING
      }), UU._depthView = UU._depthTexture.createView())
    }

    function nU(UU) {
      if (!UU || UU._eager && !UU._disposeAttachments) return;
      const uU = UU._colorTexture,
        FU = UU._depthTexture;
      if (UU._colorTexture = UU._depthTexture = null, UU._colorView = UU._depthView = null, UU._width = UU._height = 0, UU._disposeAttachments) UU._disposeAttachments(uU, FU);
      else try {
        uU?.destroy()
      } finally {
        !1 !== UU._ownsDepthTexture && FU?.destroy()
      }
    }
  },
  56809: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      e: () => aU,
      h: () => gU
    });
    var tU = Float32Array,
      aU = Float64Array,
      gU = Uint32Array
  },
  56811: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    var tU = 16
  },
  56749: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU
    });
    var tU = null;

    function aU(UU) {
      for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), aU = 1; aU < uU; aU++) FU[aU - 1] = arguments[aU];
      const gU = new Error(tU?.(UU, FU) ?? `#${UU}`);
      throw gU.lite = FU, gU
    }
  },
  56776: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU
    });
    var tU = FU(56769);

    function aU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FU = uU.compare,
        aU = uU.lodMinClamp ?? 0,
        gU = uU.lodMaxClamp ?? 32,
        pU = void 0 !== FU || 0 !== aU || 32 !== gU ? `${FU??""}:${aU}:${gU}` : "";
      return (0, tU.e)(UU, uU, pU)
    }
  },
  56760: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = null;

    function aU(UU) {
      const uU = tU ??= new WeakMap;
      uU.set(UU, (uU.get(UU) ?? 0) + 1)
    }

    function gU(UU) {
      aU(UU.texture)
    }
  },
  56769: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = null,
      aU = "nearest",
      gU = "clamp-to-edge",
      pU = {
        minFilter: aU,
        magFilter: aU,
        mipmapFilter: aU,
        addressModeU: gU,
        addressModeV: gU,
        addressModeW: gU,
        maxAnisotropy: 1
      };

    function nU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const aU = UU._device,
        gU = tU ??= new WeakMap;
      let nU = gU.get(aU);
      nU || gU.set(aU, nU = new Map);
      let NU = FU;
      for (const tU in pU) {
        const UU = tU;
        NU += `:${uU[UU]??pU[UU]}`
      }
      let dU = nU.get(NU);
      return dU || nU.set(NU, dU = aU.createSampler(uU)), dU
    }
  },
  56807: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => IU,
      h: () => MU
    });
    var tU = FU(56793),
      aU = FU(56789);

    function gU(UU, uU) {
      uU._passes.length = 0, UU._currentProcessedTask = uU;
      try {
        uU.record()
      } finally {
        UU._currentProcessedTask = null
      }
    }
    var pU = FU(56809);

    function nU(UU) {
      const uU = UU.worldMatrixVersion;
      if (UU._viewVer === uU) return UU._viewCache;
      const FU = UU._viewCache,
        tU = UU.worldMatrix,
        aU = UU._useFloatingOrigin,
        gU = aU ? 0 : tU[12],
        pU = aU ? 0 : tU[13],
        nU = aU ? 0 : tU[14];
      return FU[0] = tU[0], FU[1] = tU[4], FU[2] = tU[8], FU[3] = 0, FU[4] = tU[1], FU[5] = tU[5], FU[6] = tU[9], FU[7] = 0, FU[8] = tU[2], FU[9] = tU[6], FU[10] = tU[10], FU[11] = 0, FU[12] = -(tU[0] * gU + tU[1] * pU + tU[2] * nU), FU[13] = -(tU[4] * gU + tU[5] * pU + tU[6] * nU), FU[14] = -(tU[8] * gU + tU[9] * pU + tU[10] * nU), FU[15] = 1, UU._viewVer = uU, FU
    }
    var NU = null;

    function dU(UU) {
      return UU._projFov === UU.fov && UU._projNear === UU.nearPlane && UU._projFar === UU.farPlane || (UU._projFov = UU.fov, UU._projNear = UU.nearPlane, UU._projFar = UU.farPlane, UU._projRev = (UU._projRev ?? 0) + 1), UU.worldMatrixVersion + (UU._projRev ?? 0)
    }

    function AU(UU, uU) {
      const FU = dU(UU);
      if (UU._projVer === FU && UU._projAspect === uU) return UU._projCache;
      const tU = UU._projCache;
      return null !== NU && UU.ortho ? NU(UU, uU, tU) : function(UU, uU, FU, tU, aU) {
        const gU = 1 / Math.tan(.5 * uU),
          pU = aU - tU;
        UU[0] = gU / FU, UU[5] = gU, UU[10] = -tU / pU, UU[11] = 1, UU[14] = aU * tU / pU
      }(tU, UU.fov, uU, UU.nearPlane, UU.farPlane), UU._projVer = FU, UU._projAspect = uU, tU
    }
    var oU = FU(56758);

    function WU(UU, uU, FU) {
      return UU._device.createBuffer({
        label: FU,
        size: (tU = uU, aU = 16, Math.ceil(tU / aU) * aU),
        usage: oU.c.UNIFORM | oU.c.COPY_DST
      });
      var tU, aU
    }
    var KU = FU(56798),
      xU = null;

    function LU(UU) {
      const uU = UU._device,
        FU = xU ??= new WeakMap;
      let tU = FU.get(uU);
      return tU || (tU = uU.createBindGroupLayout({
        label: "de",
        entries: [{
          binding: 0,
          visibility: oU.g.VERTEX | oU.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: oU.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), FU.set(uU, tU)), tU
    }

    function eU(UU, uU, FU) {
      const tU = UU._device,
        aU = WU(UU, uU.byteLength, FU);
      try {
        tU.queue.writeBuffer(aU, 0, uU.buffer, uU.byteOffset, uU.byteLength)
      } catch (gU) {
        throw aU.destroy(), gU
      }
      return aU
    }
    var bU = FU(56811),
      qU = new pU.h(1),
      CU = new pU.c(qU.buffer);

    function vU(UU) {
      let uU = 0;
      for (const FU of UU) uU += FU._lightVersion ?? 0;
      return uU
    }

    function iU(UU, uU) {
      UU.fill(0);
      let FU = 0;
      for (const tU of uU) {
        if (FU >= bU.b) break;
        tU._writeLightUbo && (tU._writeLightUbo(UU, 4 + 16 * FU), FU++)
      }
      qU[0] = FU, UU[0] = CU[0]
    }

    function sU(UU, uU) {
      let FU = uU._lightGpuState;
      const tU = 16 + 16 * bU.b * 4;
      if (FU && FU._byteSize === tU) return FU;
      const aU = !FU;
      FU?._buffer.destroy();
      const gU = new pU.c(tU / 4);
      return iU(gU, uU.lights), UU._applyLightFoOffset?.(gU, uU), FU = {
        _buffer: eU(UU, gU),
        _scratch: gU,
        I5: vU(uU.lights) + (UU._lightFoVersion?.(uU) ?? 0),
        _listVersion: uU._lightListVersion ?? 0,
        _lightCount: uU.lights.length,
        _byteSize: tU
      }, uU._lightGpuState = FU, aU && uU._disposables.push((() => {
        uU._lightGpuState?._buffer.destroy(), uU._lightGpuState = void 0
      })), FU
    }

    function GU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const aU = uU;
      if (0 === tU && 16 === aU.length) return void UU.set(aU, FU);
      const gU = tU,
        pU = FU;
      UU[pU + 0] = aU[gU + 0], UU[pU + 1] = aU[gU + 1], UU[pU + 2] = aU[gU + 2], UU[pU + 3] = aU[gU + 3], UU[pU + 4] = aU[gU + 4], UU[pU + 5] = aU[gU + 5], UU[pU + 6] = aU[gU + 6], UU[pU + 7] = aU[gU + 7], UU[pU + 8] = aU[gU + 8], UU[pU + 9] = aU[gU + 9], UU[pU + 10] = aU[gU + 10], UU[pU + 11] = aU[gU + 11], UU[pU + 12] = aU[gU + 12], UU[pU + 13] = aU[gU + 13], UU[pU + 14] = aU[gU + 14], UU[pU + 15] = aU[gU + 15]
    }

    function PU(UU, uU, FU, tU, aU) {
      UU.fill(0);
      const gU = function(UU, uU) {
          const FU = dU(UU);
          if (UU._vpVer === FU && UU._vpAspect === uU) return UU._vpCache;
          const tU = UU._vpCache;
          return function(UU, uU, FU, tU, aU, gU) {
            const pU = FU[tU],
              nU = FU[tU + 1],
              NU = FU[tU + 2],
              dU = FU[tU + 3],
              AU = FU[tU + 4],
              oU = FU[tU + 5],
              WU = FU[tU + 6],
              KU = FU[tU + 7],
              xU = FU[tU + 8],
              LU = FU[tU + 9],
              eU = FU[tU + 10],
              bU = FU[tU + 11],
              qU = FU[tU + 12],
              CU = FU[tU + 13],
              vU = FU[tU + 14],
              iU = FU[tU + 15];
            let sU = aU[gU],
              GU = aU[gU + 1],
              PU = aU[gU + 2],
              hU = aU[gU + 3];
            UU[uU] = pU * sU + AU * GU + xU * PU + qU * hU, UU[uU + 1] = nU * sU + oU * GU + LU * PU + CU * hU, UU[uU + 2] = NU * sU + WU * GU + eU * PU + vU * hU, UU[uU + 3] = dU * sU + KU * GU + bU * PU + iU * hU, sU = aU[gU + 4], GU = aU[gU + 5], PU = aU[gU + 6], hU = aU[gU + 7], UU[uU + 4] = pU * sU + AU * GU + xU * PU + qU * hU, UU[uU + 5] = nU * sU + oU * GU + LU * PU + CU * hU, UU[uU + 6] = NU * sU + WU * GU + eU * PU + vU * hU, UU[uU + 7] = dU * sU + KU * GU + bU * PU + iU * hU, sU = aU[gU + 8], GU = aU[gU + 9], PU = aU[gU + 10], hU = aU[gU + 11], UU[uU + 8] = pU * sU + AU * GU + xU * PU + qU * hU, UU[uU + 9] = nU * sU + oU * GU + LU * PU + CU * hU, UU[uU + 10] = NU * sU + WU * GU + eU * PU + vU * hU, UU[uU + 11] = dU * sU + KU * GU + bU * PU + iU * hU, sU = aU[gU + 12], GU = aU[gU + 13], PU = aU[gU + 14], hU = aU[gU + 15], UU[uU + 12] = pU * sU + AU * GU + xU * PU + qU * hU, UU[uU + 13] = nU * sU + oU * GU + LU * PU + CU * hU, UU[uU + 14] = NU * sU + WU * GU + eU * PU + vU * hU, UU[uU + 15] = dU * sU + KU * GU + bU * PU + iU * hU
          }(tU, 0, AU(UU, uU), 0, nU(UU), 0), UU._vpVer = FU, UU._vpAspect = uU, tU
        }(tU, aU),
        pU = nU(tU),
        NU = tU.worldMatrix;
      GU(UU, gU, 0), GU(UU, pU, 16), uU.useFloatingOrigin ? (UU[32] = 0, UU[33] = 0, UU[34] = 0) : (UU[32] = NU[12], UU[33] = NU[13], UU[34] = NU[14]), UU[87] = uU.canvas.width;
      const oU = FU.imageProcessing;
      UU[76] = oU.exposure, UU[77] = oU.contrast, UU[78] = FU._envTextures?.lodGenerationScale ?? .8, UU[79] = +oU.toneMappingEnabled, UU[37] = uU.canvas.height
    }

    function hU(UU, uU) {
      return {
        _renderables: UU,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: uU
      }
    }

    function EU(UU, uU, FU) {
      UU.clr ??= !0;
      const aU = UU.rt._descriptor,
        gU = UU.depth?._descriptor,
        NU = {
          _colorFormat: aU.format,
          _depthStencilFormat: gU?.dFormat ?? aU.dFormat,
          _depthCompare: aU.depthCompare ?? gU?.depthCompare,
          _sampleCount: aU.samples
        },
        AU = {
          loadOp: "clear",
          storeOp: "store"
        },
        oU = {
          ...hU([], -1),
          name: UU.name,
          _config: UU,
          _ownsTargets: !UU.sharedRt,
          engine: uU,
          de: FU,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [AU]
          },
          _colorAttachment: AU,
          _sceneUBO: WU(uU, 368),
          _suData: new pU.c(92),
          _sceneUboCacheKey: [],
          _targetSignature: NU,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (oU._disposed) throw new Error("RenderTask has been disposed.");
            oU._recordExplicit ? oU._recordExplicit(oU, !0) : zU(oU, !1 !== UU.autoMirror ? FU._renderables.slice() : oU._renderables, !0)
          },
          execute: () => function(UU, uU, FU) {
            if (!1 === UU.enabled) return 0;
            const tU = UU.de;
            ! function(UU, uU, FU) {
              const tU = UU.de;
              !1 !== UU._config.autoMirror && UU._lastVersion !== tU._renderableVersion && zU(UU, tU._renderables.slice());
              SU(UU, uU);
              const aU = UU._updateContext,
                gU = UU._config.cam ?? tU.camera;
              FU._colorFormat && (UU._config._skipClusteredLights || tU._clusteredLightUpdater?.(gU, aU.targetWidth, aU.targetHeight), function(UU, uU) {
                const FU = sU(UU, uU),
                  tU = vU(uU.lights) + (UU._lightFoVersion?.(uU) ?? 0),
                  aU = uU._lightListVersion ?? 0;
                tU === FU.I5 && aU === FU._listVersion && uU.lights.length === FU._lightCount || (FU.I5 = tU, FU._listVersion = aU, FU._lightCount = uU.lights.length, iU(FU._scratch, uU.lights), UU._applyLightFoOffset?.(FU._scratch, uU), UU._device.queue.writeBuffer(FU._buffer, 0, FU._scratch)), FU._buffer
              }(uU, tU));
              (function(UU, uU, FU, tU) {
                if (!tU) return;
                const aU = tU.viewport,
                  gU = UU._config.rt,
                  pU = (UU._config.cs ? uU.canvas.width / uU.canvas.height : gU._width / gU._height) * (aU ? aU.width / aU.height : 1),
                  nU = FU.fog,
                  NU = FU.imageProcessing,
                  AU = dU(tU),
                  oU = FU._envTextures,
                  WU = UU._sceneUboCacheKey;
                if (WU[0] === tU && WU[1] === nU && WU[2] === AU && WU[3] === pU && WU[4] === NU.exposure && WU[5] === NU.contrast && WU[6] === oU) return;
                WU[0] = tU, WU[1] = nU, WU[2] = AU, WU[3] = pU, WU[4] = NU.exposure, WU[5] = NU.contrast, WU[6] = oU;
                const KU = UU._suData;
                PU(KU, uU, FU, tU, pU);
                const xU = FU._sceneUboContributors;
                if (xU)
                  for (const dU of xU) dU(KU, FU);
                uU._device.queue.writeBuffer(UU._sceneUBO, 0, KU)
              })(UU, uU, tU, gU), aU.NuU = gU, UU._batchState?._reset(), ZU(UU._opaqueBindings, aU), ZU(UU._directBindings, aU), ZU(UU._transparentBindings, aU), UU._batchState?._flush(uU),
                function(UU, uU) {
                  const FU = UU._transparentBindings;
                  if (FU.length <= 1 || !uU) return;
                  const tU = nU(uU);
                  for (const aU of FU) {
                    const UU = aU.renderable._worldCenter;
                    aU._sortDistance = UU ? UU[0] * tU[2] + UU[1] * tU[6] + UU[2] * tU[10] + tU[14] : 0
                  }
                  FU.sort(yU)
                }(UU, gU)
            }(UU, uU, FU);
            const aU = UU._colorAttachment,
              gU = UU._config;
            gU.rt._colorView && (gU.rt === tU.surface.scRT && (aU.view = gU.rt._colorView), aU.resolveTarget = gU.rst?._colorView ?? void 0, aU.clearValue = gU.clrColor ?? tU.clearColor, aU.loadOp = gU.clr ? "clear" : "load");
            if (UU._executeWithTransmission) return UU._executeWithTransmission(FU._sampleCount);
            const pU = uU._currentEncoder.beginRenderPass(UU._renderPassDescriptor),
              NU = JU(UU, pU);
            return pU.end(), NU
          }(oU, uU, NU),
          dispose() {
            if (oU._disposed) return;
            oU._disposed = !0;
            const uU = oU._pendingMeshes;
            uU && (uU.length = 0);
            for (const UU of oU._renderables) oU._retireRenderable?.(oU.engine, UU);
            oU._passes.length = oU._opaqueBindings.length = oU._directBindings.length = 0, oU._transparentBindings.length = oU._renderables.length = oU._ob.length = 0, oU._ownsTargets && ((0, tU.i)(UU.rt), (0, tU.i)(UU.rst)), UU.depth?._eager || (0, tU.i)(UU.depth);
            const FU = oU._sceneUBO;
            (0, KU.e)(oU.engine, (() => FU.destroy())), oU._batchState?._release(oU.engine), oU._batchState = void 0
          }
        };
      return oU
    }

    function yU(UU, uU) {
      return uU._sortDistance - UU._sortDistance || UU.renderable.order - uU.renderable.order
    }

    function cU(UU, uU) {
      return UU.renderable.order - uU.renderable.order
    }

    function zU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU._renderables,
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        aU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        gU = arguments.length > 4 ? arguments[4] : void 0;
      const pU = UU._config,
        nU = pU.rt,
        NU = UU._batchState,
        dU = hU(uU, UU.de._renderableVersion);
      if (FU) {
        const uU = (uU, FU) => {
          uU && (FU || UU._ownsTargets || uU._eager) && (0, tU.g)(uU, UU.engine)
        };
        uU(nU), nU._descriptor.samples > 1 && uU(pU.rst), uU(pU.depth, !0)
      }
      const {
        _opaqueBindings: AU,
        _directBindings: oU,
        _transparentBindings: WU
      } = dU;
      try {
        for (const FU of uU) {
          const uU = FU.bind(UU.engine, UU._targetSignature);
          dU._batchState = UU._targetSignature._collectBatches?.(dU._batchState, uU), FU.isTransparent || FU._transmissive ? WU.push(uU) : FU._direct ? oU.push(uU) : AU.push(uU)
        }
        AU.sort(cU), oU.sort(cU), FU && SU(UU, UU.engine, !1)
      } catch (KU) {
        throw dU._batchState?._release(void 0, gU ?? [NU]), KU
      }
      return FU && (! function(UU, uU) {
        const FU = UU._config,
          tU = UU._colorAttachment;
        tU.view = uU._colorView, UU._renderPassDescriptor.colorAttachments = uU._colorView ? [tU] : [];
        const aU = FU.depth ?? uU,
          gU = aU._depthView;
        let pU;
        if (gU) {
          const UU = aU._descriptor,
            uU = (FU.depth ? aU._eager : !1 === FU.depthClear) ? "load" : "clear";
          pU = {
            view: gU,
            depthClearValue: UU.depthClearValue ?? 0,
            depthLoadOp: uU,
            depthStoreOp: "store"
          }, UU.dFormat?.includes("stencil") && (pU.stencilClearValue = 0, pU.stencilLoadOp = uU, pU.stencilStoreOp = "store")
        }
        UU._renderPassDescriptor.depthStencilAttachment = pU
      }(UU, nU), UU._updateContext.targetWidth = nU._width, UU._updateContext.targetHeight = nU._height), aU && (Object.assign(UU, dU), NU?._release(UU.engine, [dU._batchState])), dU
    }

    function JU(UU, uU) {
      const FU = UU.engine,
        tU = UU._config,
        gU = tU.rt,
        pU = UU.de,
        nU = UU._opaqueBindings,
        NU = UU._ob,
        dU = UU._sceneBG;
      if (function(UU, uU, FU, tU) {
          const aU = uU?.viewport;
          if (!aU) return;
          const gU = Math.floor(aU.x * FU),
            pU = Math.floor((1 - aU.y - aU.height) * tU),
            nU = Math.ceil((aU.x + aU.width) * FU) - gU,
            NU = Math.ceil((1 - aU.y) * tU) - pU;
          UU.setViewport(gU, pU, nU, NU, 0, 1), UU.setScissorRect(gU, pU, nU, NU)
        }(uU, tU.cam ?? pU.camera, gU._width, gU._height), uU.setBindGroup(0, dU), UU._lastVis !== aU.b || !NU.length) {
        const uU = gU._descriptor,
          tU = FU._device.createRenderBundleEncoder({
            colorFormats: uU.format ? [uU.format] : [],
            depthStencilFormat: UU._targetSignature._depthStencilFormat,
            sampleCount: uU.samples
          });
        tU.setBindGroup(0, dU), jU(tU, nU, FU), NU[0] = tU.finish(), UU._lastVis = aU.b
      }
      let AU = nU.length;
      return uU.executeBundles(NU), uU.setBindGroup(0, dU), AU += jU(uU, UU._directBindings, FU), AU += jU(uU, UU._transparentBindings, FU), AU
    }

    function SU(UU, uU) {
      let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tU = sU(uU, UU.de)._buffer;
      if (tU === UU._lightsUBO) return;
      const aU = uU._device.createBindGroup({
        layout: LU(uU),
        entries: [{
          binding: 0,
          resource: {
            buffer: UU._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: tU
          }
        }]
      });
      UU._lightsUBO = tU, UU._sceneBG = aU, FU && (UU._ob = [])
    }

    function ZU(UU, uU) {
      for (const FU of UU) FU.update?.(uU)
    }

    function jU(UU, uU, FU) {
      let tU = null,
        aU = 0;
      for (const gU of uU) {
        const uU = gU.renderable.mesh;
        uU && !1 === uU.visible || (gU.pipeline !== tU && (UU.setPipeline(gU.pipeline), tU = gU.pipeline), aU += gU.draw(UU, FU))
      }
      return aU
    }

    function QU(UU) {
      const uU = UU._materialSwapQueue;
      if (!uU[0] || UU._runtimeBuilds?.w) return;
      let tU, aU, gU;
      const pU = UU._renderables;
      for (const FU of uU) {
        const uU = FU.material;
        if (!uU) continue;
        const nU = FU._runtimeThinBuild;
        if (nU) {
          aU = nU(UU, FU, aU);
          continue
        }
        const NU = UU._groups.get(uU._buildGroup),
          dU = NU?.r;
        if (!dU) {
          (gU ??= []).push(FU);
          continue
        }
        if (NU._w?.(FU)) {
          (gU ??= []).push([FU, uU]);
          continue
        }
        const AU = UU._meshDisposables.get(FU);
        AU && (UU._meshDisposables.delete(FU), (0, KU.e)(UU.surface.engine, (() => AU.forEach((UU => UU())))));
        const oU = NU.o;
        let WU;
        for (let UU = pU.length; UU--;) pU[UU].mesh === FU && (WU = pU.splice(UU, 1)[0]);
        uU._csmGen = -~uU._csmGen;
        const xU = dU(UU, FU);
        if (oU) {
          const UU = oU.indexOf(WU);
          UU < 0 ? oU.push(xU) : oU[UU] = xU
        }
        tU = pU.push(xU)
      }
      if (tU && (pU.sort(((UU, uU) => UU.order - uU.order)), UU._renderableVersion++, UU._materialEpoch++), uU.length = 0, !gU) return aU;
      const nU = gU;
      return FU.e(716).then((() => FU(67449))).then((uU => {
        let {
          C: FU
        } = uU;
        return FU(UU, nU, aU)
      }), (uU => {
        const FU = UU._runtimeBuilds;
        FU ? FU._x(uU) : console.error(uU)
      }))
    }
    var rU = null;

    function IU(UU, uU) {
      const FU = UU.engine,
        aU = {
          _kind: "de",
          surface: UU,
          clearColor: {
            r: .2,
            g: .2,
            b: .3,
            a: 1
          },
          camera: null,
          lights: [],
          meshes: [],
          animationGroups: [],
          fog: null,
          clipPlane: null,
          shadowGenerators: [],
          imageProcessing: {
            exposure: 1,
            contrast: 1,
            toneMappingEnabled: !1
          },
          _renderables: [],
          _prePasses: [],
          _pickSources: [],
          _uniformUpdaters: [],
          fixedDeltaMs: 0,
          _beforeRender: [],
          _deferredBuilders: [],
          _groups: new Map,
          _disposables: [],
          _meshDisposables: new Map,
          _materialSwapQueue: [],
          _renderableVersion: 0,
          _materialEpoch: 0,
          _built: !1,
          _drawCallsPre: 0,
          _update() {
            FU.useFloatingOrigin && aU.camera && !aU.camera._useFloatingOrigin && (aU.camera._useFloatingOrigin = !0, aU.camera._viewVer = -1, aU.camera._vpVer = -1);
            const UU = aU.fixedDeltaMs > 0 ? aU.fixedDeltaMs : FU._currentDelta,
              uU = FU._currentEncoder;
            let tU = 0;
            for (const FU of aU._beforeRender) FU(UU);
            aU._materialSwapQueue.length && QU(aU);
            for (const gU of aU._prePasses) tU += gU.execute(uU, FU);
            for (const gU of aU._uniformUpdaters) gU.update(FU);
            aU._drawCallsPre = tU
          },
          _record: () => aU._frameGraph.execute(),
          _resize() {
            aU._frameGraph.build()
          }
        },
        pU = function() {
          const UU = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let uU = 0; uU < UU._tasks.length; uU++) gU(UU, UU._tasks[uU]);
              for (const uU of UU._tasks)
                for (const UU of uU._passes) UU._initialize()
            },
            execute() {
              let uU = 0;
              for (const FU of UU._tasks)
                if (!1 !== FU.executionEnabled)
                  if (FU.execute) uU += FU.execute();
                  else
                    for (const UU of FU._passes) uU += UU._execute();
              return uU
            },
            dispose() {
              for (const uU of UU._tasks) uU.dispose();
              UU._tasks.length = 0, UU._currentProcessedTask = null
            }
          };
          return UU
        }();
      if (aU._frameGraph = pU, !1 !== uU?.defaultRenderTask) {
        const uU = UU.msaaSamples > 1,
          gU = uU ? (0, tU.c)({
            lbl: "scene-color",
            format: UU.format,
            dFormat: "depth24plus-stencil8",
            samples: UU.msaaSamples,
            size: UU
          }) : UU.scRT,
          nU = uU ? void 0 : (0, tU.c)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: UU
          });
        ! function(UU, uU) {
          UU._tasks.push(uU)
        }(pU, EU({
          name: "de",
          rt: gU,
          rst: uU ? UU.scRT : void 0,
          depth: nU
        }, FU, aU))
      }
      return aU._disposables.push((() => pU.dispose())), aU
    }
    async function kU(UU) {
      const uU = UU;
      for (uU._built || (uU._materialSwapQueue.length = 0); uU._deferredBuilders.length;) {
        const UU = uU._deferredBuilders.splice(0);
        await Promise.all(UU.map((UU => UU())))
      }
      await QU(uU), rU?.get(uU)?.() || (uU._runtimeBuilds?._e(), uU._renderableVersion++, uU._built = !0), await (uU._rebuildHook?.(uU))
    }
    var BU = null;
    async function MU(UU) {
      const uU = UU,
        tU = uU.surface;
      (0, aU.e)(tU, uU) || (await kU(UU), uU._renderables.sort(XU), await Promise.all(uU._frameGraph._tasks.map((UU => UU._preload?.()))), BU && await BU(uU), uU._frameGraph.build(), tU._renderingContexts[0] && (await FU.e(714).then((() => FU(67437)))).configureSwapchainOverlayScene(tU, uU), rU?.get(uU)?.() || (0, aU.i)(tU, uU))
    }
    var XU = (UU, uU) => UU.order - uU.order
  },
  56785: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      f: () => AU
    });
    var tU = FU(56749),
      aU = FU(56758),
      gU = FU(56760),
      pU = FU(56769),
      nU = FU(56771),
      NU = FU(56774);

    function dU(UU, uU, FU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (uU < 1 || FU < 1) && (0, tU.c)(676, uU, FU);
      const dU = UU._device,
        AU = nU.mipMaps ?? !1,
        oU = nU.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        WU = AU ? (0, NU.e)(uU, FU) : 1,
        KU = dU.createTexture({
          size: {
            width: uU,
            height: FU
          },
          format: oU,
          mipLevelCount: WU,
          usage: aU.k.TEXTURE_BINDING | aU.k.COPY_DST | aU.k.RENDER_ATTACHMENT
        }),
        xU = {
          addressModeU: nU.addressModeU ?? "clamp-to-edge",
          addressModeV: nU.addressModeV ?? "clamp-to-edge",
          minFilter: nU.minFilter ?? "linear",
          magFilter: nU.magFilter ?? "linear",
          mipmapFilter: AU ? "linear" : "nearest"
        },
        LU = (0, pU.e)(UU, xU),
        eU = {
          texture: KU,
          view: KU.createView(),
          sampler: LU,
          width: uU,
          height: FU
        };
      return (0, gU.d)(eU), UU._dlr && UU._dlr.t(eU, {
        kind: "dynamic",
        width: uU,
        height: FU,
        format: oU,
        levels: WU,
        samplerDesc: xU,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), eU
    }

    function AU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const aU = tU.invertY ?? !0,
        gU = tU.premultiplyAlpha ?? !1;
      UU._device.queue.copyExternalImageToTexture({
        source: FU,
        flipY: aU
      }, {
        texture: uU.texture,
        premultipliedAlpha: gU
      }, [uU.width, uU.height]);
      const pU = uU._recoverySource;
      pU && "dynamic" === pU.kind && (pU.source = FU, pU.flipY = aU, pU.premultipliedAlpha = gU), uU.texture.mipLevelCount > 1 && (0, nU.generateMipmaps)(UU, uU.texture)
    }
  },
  56778: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU
    });
    var tU = FU(56749),
      aU = FU(56758),
      gU = FU(56760),
      pU = FU(56769),
      nU = FU(56774);
    async function NU(UU, uU) {
      let NU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [dU, AU] = function(UU) {
        const uU = UU,
          FU = [
            [uU.displayWidth, uU.displayHeight],
            [uU.videoWidth, uU.videoHeight],
            [uU.naturalWidth, uU.naturalHeight],
            [uU.width, uU.height]
          ];
        for (const [tU, aU] of FU)
          if (void 0 !== tU && void 0 !== aU && Number.isInteger(tU) && Number.isInteger(aU) && tU > 0 && aU > 0) return [tU, aU];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(uU), [oU, WU] = function(UU, uU, FU) {
        if (void 0 === FU) return [UU, uU];
        if (!Number.isInteger(FU) || FU < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${FU})`);
        if (Math.max(UU, uU) <= FU) return [UU, uU];
        const tU = FU / Math.max(UU, uU);
        return UU >= uU ? [FU, Math.max(1, Math.round(uU * tU))] : [Math.max(1, Math.round(UU * tU)), FU]
      }(dU, AU, NU.maxDimension), KU = NU.mipMaps ?? !0, xU = NU.premultiplyAlpha ?? !1;
      let LU = uU,
        eU = null;
      const bU = {
        texture: null
      };
      try {
        oU === dU && WU === AU || (eU = await createImageBitmap(uU, {
          resizeWidth: oU,
          resizeHeight: WU,
          resizeQuality: "high",
          premultiplyAlpha: xU ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), LU = eU);
        const qU = UU._device,
          CU = NU.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          vU = KU ? (0, nU.e)(oU, WU) : 1,
          iU = vU > 1 ? (await Promise.resolve().then((() => FU(56771)))).generateMipmaps : null,
          sU = {
            addressModeU: NU.addressModeU ?? "repeat",
            addressModeV: NU.addressModeV ?? "repeat",
            minFilter: NU.minFilter ?? "linear",
            magFilter: NU.magFilter ?? "linear",
            mipmapFilter: KU ? "linear" : "nearest"
          };
        sU.maxAnisotropy = "linear" === sU.minFilter && "linear" === sU.magFilter && "linear" === sU.mipmapFilter ? 4 : 1;
        const GU = NU.invertY ?? !0,
          PU = async uU => {
            let FU;
            qU.pushErrorScope("validation"), qU.pushErrorScope("out-of-memory");
            let gU = null;
            try {
              const FU = bU.texture = qU.createTexture({
                size: {
                  width: oU,
                  height: WU
                },
                format: CU,
                mipLevelCount: vU,
                usage: aU.k.TEXTURE_BINDING | aU.k.COPY_DST | aU.k.RENDER_ATTACHMENT
              });
              qU.queue.copyExternalImageToTexture({
                source: uU,
                flipY: GU
              }, {
                texture: FU,
                premultipliedAlpha: xU
              }, {
                width: oU,
                height: WU
              }), iU && iU(UU, FU), gU = (0, pU.e)(UU, sU)
            } catch (KU) {
              FU = KU
            }
            const [nU, NU] = await Promise.all([qU.popErrorScope(), qU.popErrorScope()]);
            if (FU) throw FU;
            const dU = NU ?? nU;
            if (dU) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${dU.message}`, {
              cause: dU
            });
            const AU = bU.texture;
            return AU && gU || (0, tU.c)(677), {
              texture: AU,
              view: AU.createView(),
              sampler: gU,
              width: oU,
              height: WU
            }
          }, hU = await (UU._dlr?.x(LU, oU, WU, CU, vU, sU, GU, xU, PU)) ?? await PU(LU);
        return (0, gU.d)(hU), hU
      } catch (qU) {
        throw bU.texture?.destroy(), qU
      } finally {
        eU?.close()
      }
    }
  },
  56771: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      generateMipmaps: () => KU,
      recordMipmaps: () => xU
    });
    var tU = FU(56758),
      aU = FU(56769),
      gU = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var pU = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      nU = null,
      NU = null,
      dU = null,
      AU = null,
      oU = null;

    function WU(UU) {
      const uU = UU._device;
      uU !== oU && (nU?.clear(), nU = null, NU = null, dU = null, AU = null, oU = null, oU = uU), NU ??= uU.createShaderModule({
        code: pU
      }), dU ??= function(UU) {
        return (0, aU.e)(UU, gU)
      }(UU), AU ??= uU.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: tU.g.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: tU.g.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function KU(UU, uU, FU) {
      const tU = UU._device,
        aU = tU.createCommandEncoder();
      xU(UU, uU, aU, FU), tU.queue.submit([aU.finish()])
    }

    function xU(UU, uU, FU, tU) {
      if (uU.mipLevelCount <= 1) return;
      const aU = UU._device,
        gU = function(UU, uU) {
          const FU = UU._device;
          WU(UU), nU ??= new Map;
          let tU = nU.get(uU);
          return tU || (tU = FU.createRenderPipeline({
            layout: FU.createPipelineLayout({
              bindGroupLayouts: [AU]
            }),
            vertex: {
              module: NU,
              entryPoint: "vs"
            },
            fragment: {
              module: NU,
              entryPoint: "fs",
              targets: [{
                format: uU
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), nU.set(uU, tU)), tU
        }(UU, uU.format),
        pU = null != tU ? {
          dimension: "2d",
          baseArrayLayer: tU,
          arrayLayerCount: 1
        } : {};
      for (let nU = 1; nU < uU.mipLevelCount; nU++) {
        const UU = uU.createView({
            baseMipLevel: nU - 1,
            mipLevelCount: 1,
            ...pU
          }),
          tU = uU.createView({
            baseMipLevel: nU,
            mipLevelCount: 1,
            ...pU
          }),
          NU = aU.createBindGroup({
            layout: AU,
            entries: [{
              binding: 0,
              resource: UU
            }, {
              binding: 1,
              resource: dU
            }]
          }),
          oU = FU.beginRenderPass({
            colorAttachments: [{
              view: tU,
              loadOp: "clear",
              storeOp: "store",
              clearValue: {
                r: 0,
                g: 0,
                b: 0,
                a: 0
              }
            }]
          });
        oU.setPipeline(gU), oU.setBindGroup(0, NU), oU.draw(3), oU.end()
      }
    }
  },
  56774: (UU, uU, FU) => {
    function tU(UU, uU) {
      return Math.floor(Math.log2(Math.max(UU, uU))) + 1
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  56746: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => dU,
      f: () => AU
    });
    var tU = FU(56749),
      aU = FU(56758),
      gU = FU(56760),
      pU = FU(56769),
      nU = FU(56771),
      NU = FU(56774);

    function dU(UU, uU, FU, nU) {
      let dU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (uU < 1 || FU < 1 || nU < 1) && (0, tU.c)(722, uU, FU, nU);
      const AU = UU._device,
        oU = dU.mipMaps ?? !0,
        WU = dU.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        KU = AU.createTexture({
          size: {
            width: uU,
            height: FU,
            depthOrArrayLayers: nU
          },
          dimension: "2d",
          format: WU,
          mipLevelCount: oU ? (0, NU.e)(uU, FU) : 1,
          usage: aU.k.TEXTURE_BINDING | aU.k.COPY_DST | aU.k.RENDER_ATTACHMENT
        }),
        xU = (0, pU.e)(UU, {
          addressModeU: dU.addressModeU ?? "repeat",
          addressModeV: dU.addressModeV ?? "repeat",
          minFilter: dU.minFilter ?? "linear",
          magFilter: dU.magFilter ?? "linear",
          mipmapFilter: oU ? "linear" : "nearest"
        }),
        LU = {
          texture: KU,
          view: KU.createView({
            dimension: "2d-array"
          }),
          sampler: xU,
          width: uU,
          height: FU,
          layers: nU
        };
      return (0, gU.d)(LU), LU
    }

    function AU(UU, uU, FU, aU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (FU < 0 || FU >= uU.layers || (0 | FU) !== FU) && (0, tU.c)(723, uU.layers, FU);
      const pU = gU.invertY ?? !0,
        NU = gU.premultiplyAlpha ?? !1;
      UU._device.queue.copyExternalImageToTexture({
        source: aU,
        flipY: pU
      }, {
        texture: uU.texture,
        origin: [0, 0, FU],
        premultipliedAlpha: NU
      }, [uU.width, uU.height, 1]), uU.texture.mipLevelCount > 1 && (0, nU.generateMipmaps)(UU, uU.texture, FU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);