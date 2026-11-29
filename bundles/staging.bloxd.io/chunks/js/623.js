export const id = 623;
export const ids = [623];
export const modules = {
  54102: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX
    });
    var fX = CX(54090),
      aX = CX(54105);

    function nX(XX) {
      (0, aX.b)(XX), (0, fX.n)(XX);
      const RX = XX._surfaces;
      for (const CX of RX) CX._renderingContexts.length = 0, CX._ro?.disconnect(), CX._context.unconfigure();
      RX.length = 0;
      try {
        XX._disposeManagedResources?.(), XX._disposeStorageBuffers?.()
      } finally {
        XX._device.destroy()
      }
    }
  },
  54090: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX,
      f: () => bX,
      h: () => PX,
      i: () => GX,
      j: () => uX,
      k: () => QX,
      n: () => TX
    });
    var fX = CX(54039);
    var aX = "Babylon Lite v1.32.0",
      nX = CX(54093);

    function AX(XX) {
      return "clientWidth" in XX
    }
    var oX = 1;

    function iX(XX, RX, CX) {
      const iX = RX.getContext("webgpu");
      iX || (0, fX.b)(54), AX(RX) && RX.setAttribute("data-engine", aX);
      const LX = CX?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        cX = CX?.srgb ? (dX = LX).endsWith("-srgb") ? dX : `${dX}-srgb` : LX;
      var dX;
      const hX = CX?.alphaMode ?? "opaque";
      iX.configure({
        device: XX._device,
        format: LX,
        alphaMode: hX,
        viewFormats: [cX]
      });
      const PX = 1 === CX?.msaaSamples ? 1 : 4,
        GX = (0, nX.d)({
          lbl: "swapchain",
          format: cX,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return GX._eager = !0, {
        engine: XX,
        canvas: RX,
        format: cX,
        msaaSamples: PX,
        scRT: GX,
        maxDevicePixelRatio: CX?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: oX++,
        _context: iX,
        _configureFormat: LX,
        _alphaMode: hX,
        _renderingContexts: []
      }
    }

    function LX(XX) {
      const RX = XX._context.getCurrentTexture(),
        CX = XX.scRT;
      CX._colorTexture = RX, CX._colorView = RX.createView({
        format: XX.format
      }), CX._width = RX.width, CX._height = RX.height
    }

    function cX(XX) {
      const RX = XX.canvas;
      if (!AX(RX)) return;
      const CX = XX._w ?? RX.clientWidth,
        fX = XX._h ?? RX.clientHeight;
      if (!(CX > 0 && fX > 0)) return;
      const aX = Math.min(globalThis.devicePixelRatio || 1, XX.maxDevicePixelRatio);
      dX(XX, CX * aX | 0, fX * aX | 0)
    }

    function dX(XX, RX, CX) {
      const fX = XX.canvas,
        aX = 0 | RX,
        nX = 0 | CX;
      if (aX > 0 && nX > 0 && (aX !== fX.width || nX !== fX.height)) {
        fX.width = aX, fX.height = nX, XX.scRT._width = aX, XX.scRT._height = nX;
        for (const RX of XX._renderingContexts) RX._resize?.()
      }
    }
    var hX = 0;

    function PX(XX, RX) {
      return -1 !== XX._renderingContexts.indexOf(RX)
    }

    function GX(XX, RX) {
      return -1 === XX._renderingContexts.indexOf(RX) && (XX._renderingContexts.push(RX), !0)
    }
    var NX = null;
    var eX = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function bX(XX, RX) {
      const nX = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...NX ? NX() : {}
      });
      nX || (0, fX.b)(47);
      const AX = NX?.deviceFeatures?.(nX, RX) ?? function(XX) {
          return eX.filter((RX => XX.features.has(RX)))
        }(nX),
        oX = await nX.requestDevice({
          requiredFeatures: AX,
          requiredLimits: RX?.requiredLimits
        });
      console.log(`${aX} - WebGPU engine`);
      const dX = !!RX?.useHighPrecisionMatrix,
        hX = !!RX?.useFloatingOrigin;
      if (hX && !dX && (0, fX.b)(48), dX) {
        const {
          allocateF64Mat4: XX
        } = await CX.e(675).then((() => CX(64855)));
        0
      }
      let PX, GX, bX, QX;
      if (hX) {
        const [{
          wrapRenderableForFO: XX,
          lightFoVersion: RX,
          applyLightFoOffset: fX
        }, {
          makePackMeshWorld: aX
        }] = await Promise.all([CX.e(676).then((() => CX(64864))), CX.e(677).then((() => CX(64871)))]);
        PX = XX, GX = aX, bX = RX, QX = fX
      }
      const TX = {
          _device: oX
        },
        uX = [TX];
      return Object.assign(TX, {
        engine: TX,
        surfaces: uX,
        _surfaces: uX,
        _device: oX,
        _options: RX,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: dX,
        useFloatingOrigin: hX,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: PX,
        _makePackMeshWorld: GX,
        _lightFoVersion: bX,
        _applyLightFoOffset: QX
      }, iX(TX, XX, RX)), cX(TX), LX(TX), TX
    }

    function QX(XX, RX, CX) {
      dX(XX, RX, CX)
    }

    function TX(XX) {
      XX._animFrameId && cancelAnimationFrame(XX._animFrameId), XX._animFrameId = 0, XX._renderFn = null, XX._flushGpuRetirements?.(XX)
    }

    function uX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XX.surfaces;
      if (CX !== XX.surfaces)
        for (let aX = CX.length; aX--;) CX[aX].engine !== XX && (0, fX.b)(49);
      jX(XX, RX, CX)
    }

    function jX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XX._surfaces,
        fX = 0;
      for (let nX = CX.length; nX--;) fX += CX[nX]._renderingContexts.length;
      if (!fX) return XX.drawCallCount = 0, XX._flushGpuRetirements?.(XX);
      const aX = XX._device.createCommandEncoder({
        label: "frame"
      });
      XX._currentEncoder = aX, XX._currentDelta = RX;
      try {
        XX._gpuTimerBegin?.(aX), fX = 0;
        for (let XX = 0; XX < CX.length; XX++) {
          const RX = CX[XX];
          RX._capturePreFrame?.(RX), LX(RX);
          const aX = RX._renderingContexts;
          for (let XX = 0; XX < aX.length; XX++) {
            const RX = aX[XX];
            RX._update(), fX += RX._drawCallsPre + RX._record()
          }
        }
        const RX = XX._currentEncoder;
        for (let XX = 0; XX < CX.length; XX++) {
          const fX = CX[XX];
          fX._captureService?.(fX, RX)
        }
        XX._gpuTimerEnd?.(RX), XX._cbs[0] = RX.finish(), XX._device.queue.submit(XX._cbs), XX._flushGpuRetirements?.(XX), XX.drawCallCount = fX, XX._gpuTimerResolve?.()
      } finally {
        XX._currentEncoder = void 0
      }
    }
  },
  54046: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      h: () => nX,
      k: () => fX
    });
    var fX = globalThis.GPUTextureUsage,
      aX = globalThis.GPUBufferUsage,
      nX = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  54105: (XX, RX, CX) => {
    function fX(XX) {
      aX(XX.splice(0))
    }

    function aX(XX) {
      for (const CX of XX) try {
        CX()
      } catch (RX) {
        console.error("GPU resource retirement failed.", RX)
      }
    }

    function nX(XX, RX) {
      XX._flushGpuRetirements ??= AX, (XX._retirements ??= []).push(RX)
    }

    function AX(XX) {
      const RX = XX._retirements;
      if (!RX) return;
      XX._retirements = null;
      const CX = XX._retiring ??= new Set;
      CX.add(RX), queueMicrotask((() => {
        XX._device.queue.onSubmittedWorkDone().then((() => {
          CX.delete(RX), fX(RX)
        })).catch((() => {}))
      }))
    }

    function oX(XX) {
      const RX = XX._retirements,
        CX = XX._retiring;
      XX._retirements = null, XX._retiring = null, RX && fX(RX), CX?.forEach(fX)
    }
    CX.d(RX, {
      b: () => oX,
      d: () => nX
    })
  },
  54093: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      h: () => AX,
      k: () => oX
    });
    var fX = CX(54046);

    function aX(XX) {
      const RX = XX.size;
      return "canvas" in RX ? RX.canvas : RX
    }

    function nX(XX) {
      return {
        _descriptor: XX,
        _resolveSize: aX,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function AX(XX, RX) {
      if (XX._eager) return void XX._syncEager?.(RX);
      oX(XX);
      const CX = XX._descriptor,
        {
          width: nX,
          height: AX
        } = (XX._resolveSize ?? aX)(CX);
      XX._width = nX, XX._height = AX;
      const iX = RX._device;
      CX.format && (XX._colorTexture = iX.createTexture({
        label: CX.lbl,
        size: {
          width: nX,
          height: AX
        },
        format: CX.format,
        sampleCount: CX.samples,
        usage: fX.k.RENDER_ATTACHMENT | fX.k.TEXTURE_BINDING | fX.k.COPY_SRC | fX.k.COPY_DST
      }), XX._colorView = XX._colorTexture.createView()), CX.dFormat && (XX._depthTexture = iX.createTexture({
        label: CX.lbl,
        size: {
          width: nX,
          height: AX
        },
        format: CX.dFormat,
        sampleCount: CX.samples,
        usage: fX.k.RENDER_ATTACHMENT | fX.k.TEXTURE_BINDING
      }), XX._depthView = XX._depthTexture.createView())
    }

    function oX(XX) {
      if (!XX || XX._eager && !XX._disposeAttachments) return;
      const RX = XX._colorTexture,
        CX = XX._depthTexture;
      if (XX._colorTexture = XX._depthTexture = null, XX._colorView = XX._depthView = null, XX._width = XX._height = 0, XX._disposeAttachments) XX._disposeAttachments(RX, CX);
      else try {
        RX?.destroy()
      } finally {
        !1 !== XX._ownsDepthTexture && CX?.destroy()
      }
    }
  },
  54118: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      g: () => aX,
      h: () => nX
    });
    var fX = Float32Array,
      aX = Float64Array,
      nX = Uint32Array
  },
  54120: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    var fX = 16
  },
  54039: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = null;

    function aX(XX) {
      for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), aX = 1; aX < RX; aX++) CX[aX - 1] = arguments[aX];
      const nX = new Error(fX?.(XX, CX) ?? `#${XX}`);
      throw nX.lite = CX, nX
    }
  },
  54072: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(54053);

    function aX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const CX = RX.compare,
        aX = RX.lodMinClamp ?? 0,
        nX = RX.lodMaxClamp ?? 32,
        AX = void 0 !== CX || 0 !== aX || 32 !== nX ? `${CX??""}:${aX}:${nX}` : "";
      return (0, fX.d)(XX, RX, AX)
    }
  },
  54051: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = null;

    function aX(XX) {
      const RX = fX ??= new WeakMap;
      RX.set(XX, (RX.get(XX) ?? 0) + 1)
    }

    function nX(XX) {
      aX(XX.texture)
    }
  },
  54053: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX
    });
    var fX = null,
      aX = "nearest",
      nX = "clamp-to-edge",
      AX = {
        minFilter: aX,
        magFilter: aX,
        mipmapFilter: aX,
        addressModeU: nX,
        addressModeV: nX,
        addressModeW: nX,
        maxAnisotropy: 1
      };

    function oX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const aX = XX._device,
        nX = fX ??= new WeakMap;
      let oX = nX.get(aX);
      oX || nX.set(aX, oX = new Map);
      let iX = CX;
      for (const fX in AX) {
        const XX = fX;
        iX += `:${RX[XX]??AX[XX]}`
      }
      let LX = oX.get(iX);
      return LX || oX.set(iX, LX = aX.createSampler(RX)), LX
    }
  },
  54110: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => mX,
      i: () => qX
    });
    var fX = CX(54093),
      aX = CX(54090);

    function nX(XX, RX) {
      RX._passes.length = 0, XX._currentProcessedTask = RX;
      try {
        RX.record()
      } finally {
        XX._currentProcessedTask = null
      }
    }
    var AX = CX(54118);

    function oX(XX) {
      const RX = XX.worldMatrixVersion;
      if (XX._viewVer === RX) return XX._viewCache;
      const CX = XX._viewCache,
        fX = XX.worldMatrix,
        aX = XX._useFloatingOrigin,
        nX = aX ? 0 : fX[12],
        AX = aX ? 0 : fX[13],
        oX = aX ? 0 : fX[14];
      return CX[0] = fX[0], CX[1] = fX[4], CX[2] = fX[8], CX[3] = 0, CX[4] = fX[1], CX[5] = fX[5], CX[6] = fX[9], CX[7] = 0, CX[8] = fX[2], CX[9] = fX[6], CX[10] = fX[10], CX[11] = 0, CX[12] = -(fX[0] * nX + fX[1] * AX + fX[2] * oX), CX[13] = -(fX[4] * nX + fX[5] * AX + fX[6] * oX), CX[14] = -(fX[8] * nX + fX[9] * AX + fX[10] * oX), CX[15] = 1, XX._viewVer = RX, CX
    }
    var iX = null;

    function LX(XX) {
      return XX._projFov === XX.fov && XX._projNear === XX.nearPlane && XX._projFar === XX.farPlane || (XX._projFov = XX.fov, XX._projNear = XX.nearPlane, XX._projFar = XX.farPlane, XX._projRev = (XX._projRev ?? 0) + 1), XX.worldMatrixVersion + (XX._projRev ?? 0)
    }

    function cX(XX, RX) {
      const CX = LX(XX);
      if (XX._projVer === CX && XX._projAspect === RX) return XX._projCache;
      const fX = XX._projCache;
      return null !== iX && XX.ortho ? iX(XX, RX, fX) : function(XX, RX, CX, fX, aX) {
        const nX = 1 / Math.tan(.5 * RX),
          AX = aX - fX;
        XX[0] = nX / CX, XX[5] = nX, XX[10] = -fX / AX, XX[11] = 1, XX[14] = aX * fX / AX
      }(fX, XX.fov, RX, XX.nearPlane, XX.farPlane), XX._projVer = CX, XX._projAspect = RX, fX
    }
    var dX = CX(54046);

    function hX(XX, RX, CX) {
      return XX._device.createBuffer({
        label: CX,
        size: (fX = RX, aX = 16, Math.ceil(fX / aX) * aX),
        usage: dX.d.UNIFORM | dX.d.COPY_DST
      });
      var fX, aX
    }
    var PX = CX(54105),
      GX = null;

    function NX(XX) {
      const RX = XX._device,
        CX = GX ??= new WeakMap;
      let fX = CX.get(RX);
      return fX || (fX = RX.createBindGroupLayout({
        label: "fe",
        entries: [{
          binding: 0,
          visibility: dX.h.VERTEX | dX.h.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: dX.h.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), CX.set(RX, fX)), fX
    }

    function eX(XX, RX, CX) {
      const fX = XX._device,
        aX = hX(XX, RX.byteLength, CX);
      try {
        fX.queue.writeBuffer(aX, 0, RX.buffer, RX.byteOffset, RX.byteLength)
      } catch (nX) {
        throw aX.destroy(), nX
      }
      return aX
    }
    var bX = CX(54120),
      QX = new AX.h(1),
      TX = new AX.d(QX.buffer);

    function uX(XX) {
      let RX = 0;
      for (const CX of XX) RX += CX._lightVersion ?? 0;
      return RX
    }

    function jX(XX, RX) {
      XX.fill(0);
      let CX = 0;
      for (const fX of RX) {
        if (CX >= bX.c) break;
        fX._writeLightUbo && (fX._writeLightUbo(XX, 4 + 16 * CX), CX++)
      }
      QX[0] = CX, XX[0] = TX[0]
    }

    function SX(XX, RX) {
      let CX = RX._lightGpuState;
      const fX = 16 + 16 * bX.c * 4;
      if (CX && CX._byteSize === fX) return CX;
      const aX = !CX;
      CX?._buffer.destroy();
      const nX = new AX.d(fX / 4);
      return jX(nX, RX.lights), XX._applyLightFoOffset?.(nX, RX), CX = {
        _buffer: eX(XX, nX),
        _scratch: nX,
        bq: uX(RX.lights) + (XX._lightFoVersion?.(RX) ?? 0),
        _listVersion: RX._lightListVersion ?? 0,
        _lightCount: RX.lights.length,
        _byteSize: fX
      }, RX._lightGpuState = CX, aX && RX._disposables.push((() => {
        RX._lightGpuState?._buffer.destroy(), RX._lightGpuState = void 0
      })), CX
    }

    function zX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const aX = RX;
      if (0 === fX && 16 === aX.length) return void XX.set(aX, CX);
      const nX = fX,
        AX = CX;
      XX[AX + 0] = aX[nX + 0], XX[AX + 1] = aX[nX + 1], XX[AX + 2] = aX[nX + 2], XX[AX + 3] = aX[nX + 3], XX[AX + 4] = aX[nX + 4], XX[AX + 5] = aX[nX + 5], XX[AX + 6] = aX[nX + 6], XX[AX + 7] = aX[nX + 7], XX[AX + 8] = aX[nX + 8], XX[AX + 9] = aX[nX + 9], XX[AX + 10] = aX[nX + 10], XX[AX + 11] = aX[nX + 11], XX[AX + 12] = aX[nX + 12], XX[AX + 13] = aX[nX + 13], XX[AX + 14] = aX[nX + 14], XX[AX + 15] = aX[nX + 15]
    }

    function WX(XX, RX, CX, fX, aX) {
      XX.fill(0);
      const nX = function(XX, RX) {
          const CX = LX(XX);
          if (XX._vpVer === CX && XX._vpAspect === RX) return XX._vpCache;
          const fX = XX._vpCache;
          return function(XX, RX, CX, fX, aX, nX) {
            const AX = CX[fX],
              oX = CX[fX + 1],
              iX = CX[fX + 2],
              LX = CX[fX + 3],
              cX = CX[fX + 4],
              dX = CX[fX + 5],
              hX = CX[fX + 6],
              PX = CX[fX + 7],
              GX = CX[fX + 8],
              NX = CX[fX + 9],
              eX = CX[fX + 10],
              bX = CX[fX + 11],
              QX = CX[fX + 12],
              TX = CX[fX + 13],
              uX = CX[fX + 14],
              jX = CX[fX + 15];
            let SX = aX[nX],
              zX = aX[nX + 1],
              WX = aX[nX + 2],
              ZX = aX[nX + 3];
            XX[RX] = AX * SX + cX * zX + GX * WX + QX * ZX, XX[RX + 1] = oX * SX + dX * zX + NX * WX + TX * ZX, XX[RX + 2] = iX * SX + hX * zX + eX * WX + uX * ZX, XX[RX + 3] = LX * SX + PX * zX + bX * WX + jX * ZX, SX = aX[nX + 4], zX = aX[nX + 5], WX = aX[nX + 6], ZX = aX[nX + 7], XX[RX + 4] = AX * SX + cX * zX + GX * WX + QX * ZX, XX[RX + 5] = oX * SX + dX * zX + NX * WX + TX * ZX, XX[RX + 6] = iX * SX + hX * zX + eX * WX + uX * ZX, XX[RX + 7] = LX * SX + PX * zX + bX * WX + jX * ZX, SX = aX[nX + 8], zX = aX[nX + 9], WX = aX[nX + 10], ZX = aX[nX + 11], XX[RX + 8] = AX * SX + cX * zX + GX * WX + QX * ZX, XX[RX + 9] = oX * SX + dX * zX + NX * WX + TX * ZX, XX[RX + 10] = iX * SX + hX * zX + eX * WX + uX * ZX, XX[RX + 11] = LX * SX + PX * zX + bX * WX + jX * ZX, SX = aX[nX + 12], zX = aX[nX + 13], WX = aX[nX + 14], ZX = aX[nX + 15], XX[RX + 12] = AX * SX + cX * zX + GX * WX + QX * ZX, XX[RX + 13] = oX * SX + dX * zX + NX * WX + TX * ZX, XX[RX + 14] = iX * SX + hX * zX + eX * WX + uX * ZX, XX[RX + 15] = LX * SX + PX * zX + bX * WX + jX * ZX
          }(fX, 0, cX(XX, RX), 0, oX(XX), 0), XX._vpVer = CX, XX._vpAspect = RX, fX
        }(fX, aX),
        AX = oX(fX),
        iX = fX.worldMatrix;
      zX(XX, nX, 0), zX(XX, AX, 16), RX.useFloatingOrigin ? (XX[32] = 0, XX[33] = 0, XX[34] = 0) : (XX[32] = iX[12], XX[33] = iX[13], XX[34] = iX[14]), XX[87] = RX.canvas.width;
      const dX = CX.imageProcessing;
      XX[76] = dX.exposure, XX[77] = dX.contrast, XX[78] = CX._envTextures?.lodGenerationScale ?? .8, XX[79] = +dX.toneMappingEnabled, XX[37] = RX.canvas.height
    }

    function ZX(XX, RX) {
      return {
        _renderables: XX,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: RX
      }
    }

    function JX(XX, RX, CX) {
      XX.clr ??= !0;
      const aX = XX.rt._descriptor,
        nX = XX.depth?._descriptor,
        iX = {
          _colorFormat: aX.format,
          _depthStencilFormat: nX?.dFormat ?? aX.dFormat,
          _depthCompare: aX.depthCompare ?? nX?.depthCompare,
          _sampleCount: aX.samples
        },
        cX = {
          loadOp: "clear",
          storeOp: "store"
        },
        dX = {
          ...ZX([], -1),
          name: XX.name,
          _config: XX,
          _ownsTargets: !XX.sharedRt,
          engine: RX,
          fe: CX,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [cX]
          },
          _colorAttachment: cX,
          _sceneUBO: hX(RX, 368),
          _suData: new AX.d(92),
          _sceneUboCacheKey: [],
          _targetSignature: iX,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (dX._disposed) throw new Error("RenderTask has been disposed.");
            dX._recordExplicit ? dX._recordExplicit(dX, !0) : VX(dX, !1 !== XX.autoMirror ? CX._renderables.slice() : dX._renderables, !0)
          },
          execute: () => function(XX, RX, CX) {
            if (!1 === XX.enabled) return 0;
            const fX = XX.fe;
            ! function(XX, RX, CX) {
              const fX = XX.fe;
              !1 !== XX._config.autoMirror && XX._lastVersion !== fX._renderableVersion && VX(XX, fX._renderables.slice());
              UX(XX, RX);
              const aX = XX._updateContext,
                nX = XX._config.cam ?? fX.camera;
              CX._colorFormat && (XX._config._skipClusteredLights || fX._clusteredLightUpdater?.(nX, aX.targetWidth, aX.targetHeight), function(XX, RX) {
                const CX = SX(XX, RX),
                  fX = uX(RX.lights) + (XX._lightFoVersion?.(RX) ?? 0),
                  aX = RX._lightListVersion ?? 0;
                fX === CX.bq && aX === CX._listVersion && RX.lights.length === CX._lightCount || (CX.bq = fX, CX._listVersion = aX, CX._lightCount = RX.lights.length, jX(CX._scratch, RX.lights), XX._applyLightFoOffset?.(CX._scratch, RX), XX._device.queue.writeBuffer(CX._buffer, 0, CX._scratch)), CX._buffer
              }(RX, fX));
              (function(XX, RX, CX, fX) {
                if (!fX) return;
                const aX = fX.viewport,
                  nX = XX._config.rt,
                  AX = (XX._config.cs ? RX.canvas.width / RX.canvas.height : nX._width / nX._height) * (aX ? aX.width / aX.height : 1),
                  oX = CX.fog,
                  iX = CX.imageProcessing,
                  cX = LX(fX),
                  dX = CX._envTextures,
                  hX = XX._sceneUboCacheKey;
                if (hX[0] === fX && hX[1] === oX && hX[2] === cX && hX[3] === AX && hX[4] === iX.exposure && hX[5] === iX.contrast && hX[6] === dX) return;
                hX[0] = fX, hX[1] = oX, hX[2] = cX, hX[3] = AX, hX[4] = iX.exposure, hX[5] = iX.contrast, hX[6] = dX;
                const PX = XX._suData;
                WX(PX, RX, CX, fX, AX);
                const GX = CX._sceneUboContributors;
                if (GX)
                  for (const LX of GX) LX(PX, CX);
                RX._device.queue.writeBuffer(XX._sceneUBO, 0, PX)
              })(XX, RX, fX, nX), aX.yE = nX, XX._batchState?._reset(), FX(XX._opaqueBindings, aX), FX(XX._directBindings, aX), FX(XX._transparentBindings, aX), XX._batchState?._flush(RX),
                function(XX, RX) {
                  const CX = XX._transparentBindings;
                  if (CX.length <= 1 || !RX) return;
                  const fX = oX(RX);
                  for (const aX of CX) {
                    const XX = aX.renderable._worldCenter;
                    aX._sortDistance = XX ? XX[0] * fX[2] + XX[1] * fX[6] + XX[2] * fX[10] + fX[14] : 0
                  }
                  CX.sort(pX)
                }(XX, nX)
            }(XX, RX, CX);
            const aX = XX._colorAttachment,
              nX = XX._config;
            nX.rt._colorView && (nX.rt === fX.surface.scRT && (aX.view = nX.rt._colorView), aX.resolveTarget = nX.rst?._colorView ?? void 0, aX.clearValue = nX.clrColor ?? fX.clearColor, aX.loadOp = nX.clr ? "clear" : "load");
            if (XX._executeWithTransmission) return XX._executeWithTransmission(CX._sampleCount);
            const AX = RX._currentEncoder.beginRenderPass(XX._renderPassDescriptor),
              iX = MX(XX, AX);
            return AX.end(), iX
          }(dX, RX, iX),
          dispose() {
            if (dX._disposed) return;
            dX._disposed = !0;
            const RX = dX._pendingMeshes;
            RX && (RX.length = 0);
            for (const XX of dX._renderables) dX._retireRenderable?.(dX.engine, XX);
            dX._passes.length = dX._opaqueBindings.length = dX._directBindings.length = 0, dX._transparentBindings.length = dX._renderables.length = dX._ob.length = 0, dX._ownsTargets && ((0, fX.k)(XX.rt), (0, fX.k)(XX.rst)), XX.depth?._eager || (0, fX.k)(XX.depth);
            const CX = dX._sceneUBO;
            (0, PX.d)(dX.engine, (() => CX.destroy())), dX._batchState?._release(dX.engine), dX._batchState = void 0
          }
        };
      return dX
    }

    function pX(XX, RX) {
      return RX._sortDistance - XX._sortDistance || XX.renderable.order - RX.renderable.order
    }

    function BX(XX, RX) {
      return XX.renderable.order - RX.renderable.order
    }

    function VX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX._renderables,
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        aX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        nX = arguments.length > 4 ? arguments[4] : void 0;
      const AX = XX._config,
        oX = AX.rt,
        iX = XX._batchState,
        LX = ZX(RX, XX.fe._renderableVersion);
      if (CX) {
        const RX = (RX, CX) => {
          RX && (CX || XX._ownsTargets || RX._eager) && (0, fX.h)(RX, XX.engine)
        };
        RX(oX), oX._descriptor.samples > 1 && RX(AX.rst), RX(AX.depth, !0)
      }
      const {
        _opaqueBindings: cX,
        _directBindings: dX,
        _transparentBindings: hX
      } = LX;
      try {
        for (const CX of RX) {
          const RX = CX.bind(XX.engine, XX._targetSignature);
          LX._batchState = XX._targetSignature._collectBatches?.(LX._batchState, RX), CX.isTransparent || CX._transmissive ? hX.push(RX) : CX._direct ? dX.push(RX) : cX.push(RX)
        }
        cX.sort(BX), dX.sort(BX), CX && UX(XX, XX.engine, !1)
      } catch (PX) {
        throw LX._batchState?._release(void 0, nX ?? [iX]), PX
      }
      return CX && (! function(XX, RX) {
        const CX = XX._config,
          fX = XX._colorAttachment;
        fX.view = RX._colorView, XX._renderPassDescriptor.colorAttachments = RX._colorView ? [fX] : [];
        const aX = CX.depth ?? RX,
          nX = aX._depthView;
        let AX;
        if (nX) {
          const XX = aX._descriptor,
            RX = (CX.depth ? aX._eager : !1 === CX.depthClear) ? "load" : "clear";
          AX = {
            view: nX,
            depthClearValue: XX.depthClearValue ?? 0,
            depthLoadOp: RX,
            depthStoreOp: "store"
          }, XX.dFormat?.includes("stencil") && (AX.stencilClearValue = 0, AX.stencilLoadOp = RX, AX.stencilStoreOp = "store")
        }
        XX._renderPassDescriptor.depthStencilAttachment = AX
      }(XX, oX), XX._updateContext.targetWidth = oX._width, XX._updateContext.targetHeight = oX._height), aX && (Object.assign(XX, LX), iX?._release(XX.engine, [LX._batchState])), LX
    }

    function MX(XX, RX) {
      const CX = XX.engine,
        fX = XX._config,
        nX = fX.rt,
        AX = XX.fe,
        oX = XX._opaqueBindings,
        iX = XX._ob,
        LX = XX._sceneBG;
      if (function(XX, RX, CX, fX) {
          const aX = RX?.viewport;
          if (!aX) return;
          const nX = Math.floor(aX.x * CX),
            AX = Math.floor((1 - aX.y - aX.height) * fX),
            oX = Math.ceil((aX.x + aX.width) * CX) - nX,
            iX = Math.ceil((1 - aX.y) * fX) - AX;
          XX.setViewport(nX, AX, oX, iX, 0, 1), XX.setScissorRect(nX, AX, oX, iX)
        }(RX, fX.cam ?? AX.camera, nX._width, nX._height), RX.setBindGroup(0, LX), XX._lastVis !== aX.b || !iX.length) {
        const RX = nX._descriptor,
          fX = CX._device.createRenderBundleEncoder({
            colorFormats: RX.format ? [RX.format] : [],
            depthStencilFormat: XX._targetSignature._depthStencilFormat,
            sampleCount: RX.samples
          });
        fX.setBindGroup(0, LX), xX(fX, oX, CX), iX[0] = fX.finish(), XX._lastVis = aX.b
      }
      let cX = oX.length;
      return RX.executeBundles(iX), RX.setBindGroup(0, LX), cX += xX(RX, XX._directBindings, CX), cX += xX(RX, XX._transparentBindings, CX), cX
    }

    function UX(XX, RX) {
      let CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const fX = SX(RX, XX.fe)._buffer;
      if (fX === XX._lightsUBO) return;
      const aX = RX._device.createBindGroup({
        layout: NX(RX),
        entries: [{
          binding: 0,
          resource: {
            buffer: XX._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: fX
          }
        }]
      });
      XX._lightsUBO = fX, XX._sceneBG = aX, CX && (XX._ob = [])
    }

    function FX(XX, RX) {
      for (const CX of XX) CX.update?.(RX)
    }

    function xX(XX, RX, CX) {
      let fX = null,
        aX = 0;
      for (const nX of RX) {
        const RX = nX.renderable.mesh;
        RX && !1 === RX.visible || (nX.pipeline !== fX && (XX.setPipeline(nX.pipeline), fX = nX.pipeline), aX += nX.draw(XX, CX))
      }
      return aX
    }

    function yX(XX) {
      const RX = XX._materialSwapQueue;
      if (!RX[0] || XX._runtimeBuilds?.w) return;
      let fX, aX, nX;
      const AX = XX._renderables;
      for (const CX of RX) {
        const RX = CX.material;
        if (!RX) continue;
        const oX = CX._runtimeThinBuild;
        if (oX) {
          aX = oX(XX, CX, aX);
          continue
        }
        const iX = XX._groups.get(RX._buildGroup),
          LX = iX?.r;
        if (!LX) {
          (nX ??= []).push(CX);
          continue
        }
        if (iX._w?.(CX)) {
          (nX ??= []).push([CX, RX]);
          continue
        }
        const cX = XX._meshDisposables.get(CX);
        cX && (XX._meshDisposables.delete(CX), (0, PX.d)(XX.surface.engine, (() => cX.forEach((XX => XX())))));
        const dX = iX.o;
        let hX;
        for (let XX = AX.length; XX--;) AX[XX].mesh === CX && (hX = AX.splice(XX, 1)[0]);
        RX._csmGen = -~RX._csmGen;
        const GX = LX(XX, CX);
        if (dX) {
          const XX = dX.indexOf(hX);
          XX < 0 ? dX.push(GX) : dX[XX] = GX
        }
        fX = AX.push(GX)
      }
      if (fX && (AX.sort(((XX, RX) => XX.order - RX.order)), XX._renderableVersion++, XX._materialEpoch++), RX.length = 0, !nX) return aX;
      const oX = nX;
      return CX.e(681).then((() => CX(64895))).then((RX => {
        let {
          C: CX
        } = RX;
        return CX(XX, oX, aX)
      }), (RX => {
        const CX = XX._runtimeBuilds;
        CX ? CX._x(RX) : console.error(RX)
      }))
    }
    var kX = null;

    function mX(XX, RX) {
      const CX = XX.engine,
        aX = {
          _kind: "fe",
          surface: XX,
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
            CX.useFloatingOrigin && aX.camera && !aX.camera._useFloatingOrigin && (aX.camera._useFloatingOrigin = !0, aX.camera._viewVer = -1, aX.camera._vpVer = -1);
            const XX = aX.fixedDeltaMs > 0 ? aX.fixedDeltaMs : CX._currentDelta,
              RX = CX._currentEncoder;
            let fX = 0;
            for (const CX of aX._beforeRender) CX(XX);
            aX._materialSwapQueue.length && yX(aX);
            for (const nX of aX._prePasses) fX += nX.execute(RX, CX);
            for (const nX of aX._uniformUpdaters) nX.update(CX);
            aX._drawCallsPre = fX
          },
          _record: () => aX._frameGraph.execute(),
          _resize() {
            aX._frameGraph.build()
          }
        },
        AX = function() {
          const XX = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let RX = 0; RX < XX._tasks.length; RX++) nX(XX, XX._tasks[RX]);
              for (const RX of XX._tasks)
                for (const XX of RX._passes) XX._initialize()
            },
            execute() {
              let RX = 0;
              for (const CX of XX._tasks)
                if (!1 !== CX.executionEnabled)
                  if (CX.execute) RX += CX.execute();
                  else
                    for (const XX of CX._passes) RX += XX._execute();
              return RX
            },
            dispose() {
              for (const RX of XX._tasks) RX.dispose();
              XX._tasks.length = 0, XX._currentProcessedTask = null
            }
          };
          return XX
        }();
      if (aX._frameGraph = AX, !1 !== RX?.defaultRenderTask) {
        const RX = XX.msaaSamples > 1,
          nX = RX ? (0, fX.d)({
            lbl: "scene-color",
            format: XX.format,
            dFormat: "depth24plus-stencil8",
            samples: XX.msaaSamples,
            size: XX
          }) : XX.scRT,
          oX = RX ? void 0 : (0, fX.d)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: XX
          });
        ! function(XX, RX) {
          XX._tasks.push(RX)
        }(AX, JX({
          name: "fe",
          rt: nX,
          rst: RX ? XX.scRT : void 0,
          depth: oX
        }, CX, aX))
      }
      return aX._disposables.push((() => AX.dispose())), aX
    }
    async function vX(XX) {
      const RX = XX;
      for (RX._built || (RX._materialSwapQueue.length = 0); RX._deferredBuilders.length;) {
        const XX = RX._deferredBuilders.splice(0);
        await Promise.all(XX.map((XX => XX())))
      }
      await yX(RX), kX?.get(RX)?.() || (RX._runtimeBuilds?._e(), RX._renderableVersion++, RX._built = !0), await (RX._rebuildHook?.(RX))
    }
    var KX = null;
    async function qX(XX) {
      const RX = XX,
        fX = RX.surface;
      (0, aX.h)(fX, RX) || (await vX(XX), RX._renderables.sort(lX), await Promise.all(RX._frameGraph._tasks.map((XX => XX._preload?.()))), KX && await KX(RX), RX._frameGraph.build(), fX._renderingContexts[0] && (await CX.e(679).then((() => CX(64883)))).configureSwapchainOverlayScene(fX, RX), kX?.get(RX)?.() || (0, aX.i)(fX, RX))
    }
    var lX = (XX, RX) => XX.order - RX.order
  },
  54085: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      g: () => cX
    });
    var fX = CX(54039),
      aX = CX(54046),
      nX = CX(54051),
      AX = CX(54053),
      oX = CX(54058),
      iX = CX(54063);

    function LX(XX, RX, CX) {
      let oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (RX < 1 || CX < 1) && (0, fX.b)(676, RX, CX);
      const LX = XX._device,
        cX = oX.mipMaps ?? !1,
        dX = oX.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        hX = cX ? (0, iX.e)(RX, CX) : 1,
        PX = LX.createTexture({
          size: {
            width: RX,
            height: CX
          },
          format: dX,
          mipLevelCount: hX,
          usage: aX.k.TEXTURE_BINDING | aX.k.COPY_DST | aX.k.RENDER_ATTACHMENT
        }),
        GX = {
          addressModeU: oX.addressModeU ?? "clamp-to-edge",
          addressModeV: oX.addressModeV ?? "clamp-to-edge",
          minFilter: oX.minFilter ?? "linear",
          magFilter: oX.magFilter ?? "linear",
          mipmapFilter: cX ? "linear" : "nearest"
        },
        NX = (0, AX.d)(XX, GX),
        eX = {
          texture: PX,
          view: PX.createView(),
          sampler: NX,
          width: RX,
          height: CX
        };
      return (0, nX.d)(eX), XX._dlr && XX._dlr.t(eX, {
        kind: "dynamic",
        width: RX,
        height: CX,
        format: dX,
        levels: hX,
        samplerDesc: GX,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), eX
    }

    function cX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const aX = fX.invertY ?? !0,
        nX = fX.premultiplyAlpha ?? !1;
      XX._device.queue.copyExternalImageToTexture({
        source: CX,
        flipY: aX
      }, {
        texture: RX.texture,
        premultipliedAlpha: nX
      }, [RX.width, RX.height]);
      const AX = RX._recoverySource;
      AX && "dynamic" === AX.kind && (AX.source = CX, AX.flipY = aX, AX.premultipliedAlpha = nX), RX.texture.mipLevelCount > 1 && (0, oX.generateMipmaps)(XX, RX.texture)
    }
  },
  54078: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX
    });
    var fX = CX(54039),
      aX = CX(54046),
      nX = CX(54051),
      AX = CX(54053),
      oX = CX(54063);
    async function iX(XX, RX) {
      let iX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [LX, cX] = function(XX) {
        const RX = XX,
          CX = [
            [RX.displayWidth, RX.displayHeight],
            [RX.videoWidth, RX.videoHeight],
            [RX.naturalWidth, RX.naturalHeight],
            [RX.width, RX.height]
          ];
        for (const [fX, aX] of CX)
          if (void 0 !== fX && void 0 !== aX && Number.isInteger(fX) && Number.isInteger(aX) && fX > 0 && aX > 0) return [fX, aX];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(RX), [dX, hX] = function(XX, RX, CX) {
        if (void 0 === CX) return [XX, RX];
        if (!Number.isInteger(CX) || CX < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${CX})`);
        if (Math.max(XX, RX) <= CX) return [XX, RX];
        const fX = CX / Math.max(XX, RX);
        return XX >= RX ? [CX, Math.max(1, Math.round(RX * fX))] : [Math.max(1, Math.round(XX * fX)), CX]
      }(LX, cX, iX.maxDimension), PX = iX.mipMaps ?? !0, GX = iX.premultiplyAlpha ?? !1;
      let NX = RX,
        eX = null;
      const bX = {
        texture: null
      };
      try {
        dX === LX && hX === cX || (eX = await createImageBitmap(RX, {
          resizeWidth: dX,
          resizeHeight: hX,
          resizeQuality: "high",
          premultiplyAlpha: GX ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), NX = eX);
        const QX = XX._device,
          TX = iX.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          uX = PX ? (0, oX.e)(dX, hX) : 1,
          jX = uX > 1 ? (await Promise.resolve().then((() => CX(54058)))).generateMipmaps : null,
          SX = {
            addressModeU: iX.addressModeU ?? "repeat",
            addressModeV: iX.addressModeV ?? "repeat",
            minFilter: iX.minFilter ?? "linear",
            magFilter: iX.magFilter ?? "linear",
            mipmapFilter: PX ? "linear" : "nearest"
          };
        SX.maxAnisotropy = "linear" === SX.minFilter && "linear" === SX.magFilter && "linear" === SX.mipmapFilter ? 4 : 1;
        const zX = iX.invertY ?? !0,
          WX = async RX => {
            let CX;
            QX.pushErrorScope("validation"), QX.pushErrorScope("out-of-memory");
            let nX = null;
            try {
              const CX = bX.texture = QX.createTexture({
                size: {
                  width: dX,
                  height: hX
                },
                format: TX,
                mipLevelCount: uX,
                usage: aX.k.TEXTURE_BINDING | aX.k.COPY_DST | aX.k.RENDER_ATTACHMENT
              });
              QX.queue.copyExternalImageToTexture({
                source: RX,
                flipY: zX
              }, {
                texture: CX,
                premultipliedAlpha: GX
              }, {
                width: dX,
                height: hX
              }), jX && jX(XX, CX), nX = (0, AX.d)(XX, SX)
            } catch (PX) {
              CX = PX
            }
            const [oX, iX] = await Promise.all([QX.popErrorScope(), QX.popErrorScope()]);
            if (CX) throw CX;
            const LX = iX ?? oX;
            if (LX) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${LX.message}`, {
              cause: LX
            });
            const cX = bX.texture;
            return cX && nX || (0, fX.b)(677), {
              texture: cX,
              view: cX.createView(),
              sampler: nX,
              width: dX,
              height: hX
            }
          }, ZX = await (XX._dlr?.x(NX, dX, hX, TX, uX, SX, zX, GX, WX)) ?? await WX(NX);
        return (0, nX.d)(ZX), ZX
      } catch (QX) {
        throw bX.texture?.destroy(), QX
      } finally {
        eX?.close()
      }
    }
  },
  54058: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      generateMipmaps: () => PX,
      recordMipmaps: () => GX
    });
    var fX = CX(54046),
      aX = CX(54053),
      nX = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var AX = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      oX = null,
      iX = null,
      LX = null,
      cX = null,
      dX = null;

    function hX(XX) {
      const RX = XX._device;
      RX !== dX && (oX?.clear(), oX = null, iX = null, LX = null, cX = null, dX = null, dX = RX), iX ??= RX.createShaderModule({
        code: AX
      }), LX ??= function(XX) {
        return (0, aX.d)(XX, nX)
      }(XX), cX ??= RX.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: fX.h.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: fX.h.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function PX(XX, RX, CX) {
      const fX = XX._device,
        aX = fX.createCommandEncoder();
      GX(XX, RX, aX, CX), fX.queue.submit([aX.finish()])
    }

    function GX(XX, RX, CX, fX) {
      if (RX.mipLevelCount <= 1) return;
      const aX = XX._device,
        nX = function(XX, RX) {
          const CX = XX._device;
          hX(XX), oX ??= new Map;
          let fX = oX.get(RX);
          return fX || (fX = CX.createRenderPipeline({
            layout: CX.createPipelineLayout({
              bindGroupLayouts: [cX]
            }),
            vertex: {
              module: iX,
              entryPoint: "vs"
            },
            fragment: {
              module: iX,
              entryPoint: "fs",
              targets: [{
                format: RX
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), oX.set(RX, fX)), fX
        }(XX, RX.format),
        AX = null != fX ? {
          dimension: "2d",
          baseArrayLayer: fX,
          arrayLayerCount: 1
        } : {};
      for (let oX = 1; oX < RX.mipLevelCount; oX++) {
        const XX = RX.createView({
            baseMipLevel: oX - 1,
            mipLevelCount: 1,
            ...AX
          }),
          fX = RX.createView({
            baseMipLevel: oX,
            mipLevelCount: 1,
            ...AX
          }),
          iX = aX.createBindGroup({
            layout: cX,
            entries: [{
              binding: 0,
              resource: XX
            }, {
              binding: 1,
              resource: LX
            }]
          }),
          dX = CX.beginRenderPass({
            colorAttachments: [{
              view: fX,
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
        dX.setPipeline(nX), dX.setBindGroup(0, iX), dX.draw(3), dX.end()
      }
    }
  },
  54063: (XX, RX, CX) => {
    function fX(XX, RX) {
      return Math.floor(Math.log2(Math.max(XX, RX))) + 1
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  54036: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      e: () => cX
    });
    var fX = CX(54039),
      aX = CX(54046),
      nX = CX(54051),
      AX = CX(54053),
      oX = CX(54058),
      iX = CX(54063);

    function LX(XX, RX, CX, oX) {
      let LX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (RX < 1 || CX < 1 || oX < 1) && (0, fX.b)(722, RX, CX, oX);
      const cX = XX._device,
        dX = LX.mipMaps ?? !0,
        hX = LX.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        PX = cX.createTexture({
          size: {
            width: RX,
            height: CX,
            depthOrArrayLayers: oX
          },
          dimension: "2d",
          format: hX,
          mipLevelCount: dX ? (0, iX.e)(RX, CX) : 1,
          usage: aX.k.TEXTURE_BINDING | aX.k.COPY_DST | aX.k.RENDER_ATTACHMENT
        }),
        GX = (0, AX.d)(XX, {
          addressModeU: LX.addressModeU ?? "repeat",
          addressModeV: LX.addressModeV ?? "repeat",
          minFilter: LX.minFilter ?? "linear",
          magFilter: LX.magFilter ?? "linear",
          mipmapFilter: dX ? "linear" : "nearest"
        }),
        NX = {
          texture: PX,
          view: PX.createView({
            dimension: "2d-array"
          }),
          sampler: GX,
          width: RX,
          height: CX,
          layers: oX
        };
      return (0, nX.d)(NX), NX
    }

    function cX(XX, RX, CX, aX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (CX < 0 || CX >= RX.layers || (0 | CX) !== CX) && (0, fX.b)(723, RX.layers, CX);
      const AX = nX.invertY ?? !0,
        iX = nX.premultiplyAlpha ?? !1;
      XX._device.queue.copyExternalImageToTexture({
        source: aX,
        flipY: AX
      }, {
        texture: RX.texture,
        origin: [0, 0, CX],
        premultipliedAlpha: iX
      }, [RX.width, RX.height, 1]), RX.texture.mipLevelCount > 1 && (0, oX.generateMipmaps)(XX, RX.texture, CX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);