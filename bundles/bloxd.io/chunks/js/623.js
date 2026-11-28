export const id = 623;
export const ids = [623];
export const modules = {
  54293: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(54286),
      sJ = cJ(54298);

    function nJ(JJ) {
      (0, sJ.b)(JJ), (0, eJ.t)(JJ);
      const ZJ = JJ._surfaces;
      for (const cJ of ZJ) cJ._renderingContexts.length = 0, cJ._ro?.disconnect(), cJ._context.unconfigure();
      ZJ.length = 0;
      try {
        JJ._disposeManagedResources?.(), JJ._disposeStorageBuffers?.()
      } finally {
        JJ._device.destroy()
      }
    }
  },
  54286: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      g: () => pJ,
      k: () => RJ,
      n: () => CJ,
      o: () => IJ,
      s: () => qJ,
      t: () => jJ
    });
    var eJ = cJ(54233);
    var sJ = "Babylon Lite v1.32.0",
      nJ = cJ(54290);

    function WJ(JJ) {
      return "clientWidth" in JJ
    }
    var PJ = 1;

    function xJ(JJ, ZJ, cJ) {
      const xJ = ZJ.getContext("webgpu");
      xJ || (0, eJ.e)(54), WJ(ZJ) && ZJ.setAttribute("data-engine", sJ);
      const FJ = cJ?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        iJ = cJ?.srgb ? (hJ = FJ).endsWith("-srgb") ? hJ : `${hJ}-srgb` : FJ;
      var hJ;
      const SJ = cJ?.alphaMode ?? "opaque";
      xJ.configure({
        device: JJ._device,
        format: FJ,
        alphaMode: SJ,
        viewFormats: [iJ]
      });
      const RJ = 1 === cJ?.msaaSamples ? 1 : 4,
        CJ = (0, nJ.e)({
          lbl: "swapchain",
          format: iJ,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return CJ._eager = !0, {
        engine: JJ,
        canvas: ZJ,
        format: iJ,
        msaaSamples: RJ,
        scRT: CJ,
        maxDevicePixelRatio: cJ?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: PJ++,
        _context: xJ,
        _configureFormat: FJ,
        _alphaMode: SJ,
        _renderingContexts: []
      }
    }

    function FJ(JJ) {
      const ZJ = JJ._context.getCurrentTexture(),
        cJ = JJ.scRT;
      cJ._colorTexture = ZJ, cJ._colorView = ZJ.createView({
        format: JJ.format
      }), cJ._width = ZJ.width, cJ._height = ZJ.height
    }

    function iJ(JJ) {
      const ZJ = JJ.canvas;
      if (!WJ(ZJ)) return;
      const cJ = JJ._w ?? ZJ.clientWidth,
        eJ = JJ._h ?? ZJ.clientHeight;
      if (!(cJ > 0 && eJ > 0)) return;
      const sJ = Math.min(globalThis.devicePixelRatio || 1, JJ.maxDevicePixelRatio);
      hJ(JJ, cJ * sJ | 0, eJ * sJ | 0)
    }

    function hJ(JJ, ZJ, cJ) {
      const eJ = JJ.canvas,
        sJ = 0 | ZJ,
        nJ = 0 | cJ;
      if (sJ > 0 && nJ > 0 && (sJ !== eJ.width || nJ !== eJ.height)) {
        eJ.width = sJ, eJ.height = nJ, JJ.scRT._width = sJ, JJ.scRT._height = nJ;
        for (const ZJ of JJ._renderingContexts) ZJ._resize?.()
      }
    }
    var SJ = 0;

    function RJ(JJ, ZJ) {
      return -1 !== JJ._renderingContexts.indexOf(ZJ)
    }

    function CJ(JJ, ZJ) {
      return -1 === JJ._renderingContexts.indexOf(ZJ) && (JJ._renderingContexts.push(ZJ), !0)
    }
    var tJ = null;
    var gJ = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function pJ(JJ, ZJ) {
      const nJ = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...tJ ? tJ() : {}
      });
      nJ || (0, eJ.e)(47);
      const WJ = tJ?.deviceFeatures?.(nJ, ZJ) ?? function(JJ) {
          return gJ.filter((ZJ => JJ.features.has(ZJ)))
        }(nJ),
        PJ = await nJ.requestDevice({
          requiredFeatures: WJ,
          requiredLimits: ZJ?.requiredLimits
        });
      console.log(`${sJ} - WebGPU engine`);
      const hJ = !!ZJ?.useHighPrecisionMatrix,
        SJ = !!ZJ?.useFloatingOrigin;
      if (SJ && !hJ && (0, eJ.e)(48), hJ) {
        const {
          allocateF64Mat4: JJ
        } = await cJ.e(675).then((() => cJ(64956)));
        0
      }
      let RJ, CJ, pJ, qJ;
      if (SJ) {
        const [{
          wrapRenderableForFO: JJ,
          lightFoVersion: ZJ,
          applyLightFoOffset: eJ
        }, {
          makePackMeshWorld: sJ
        }] = await Promise.all([cJ.e(676).then((() => cJ(64960))), cJ.e(677).then((() => cJ(64968)))]);
        RJ = JJ, CJ = sJ, pJ = ZJ, qJ = eJ
      }
      const jJ = {
          _device: PJ
        },
        IJ = [jJ];
      return Object.assign(jJ, {
        engine: jJ,
        surfaces: IJ,
        _surfaces: IJ,
        _device: PJ,
        _options: ZJ,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: hJ,
        useFloatingOrigin: SJ,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: RJ,
        _makePackMeshWorld: CJ,
        _lightFoVersion: pJ,
        _applyLightFoOffset: qJ
      }, xJ(jJ, JJ, ZJ)), iJ(jJ), FJ(jJ), jJ
    }

    function qJ(JJ, ZJ, cJ) {
      hJ(JJ, ZJ, cJ)
    }

    function jJ(JJ) {
      JJ._animFrameId && cancelAnimationFrame(JJ._animFrameId), JJ._animFrameId = 0, JJ._renderFn = null, JJ._flushGpuRetirements?.(JJ)
    }

    function IJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JJ.surfaces;
      if (cJ !== JJ.surfaces)
        for (let sJ = cJ.length; sJ--;) cJ[sJ].engine !== JJ && (0, eJ.e)(49);
      wJ(JJ, ZJ, cJ)
    }

    function wJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JJ._surfaces,
        eJ = 0;
      for (let nJ = cJ.length; nJ--;) eJ += cJ[nJ]._renderingContexts.length;
      if (!eJ) return JJ.drawCallCount = 0, JJ._flushGpuRetirements?.(JJ);
      const sJ = JJ._device.createCommandEncoder({
        label: "frame"
      });
      JJ._currentEncoder = sJ, JJ._currentDelta = ZJ;
      try {
        JJ._gpuTimerBegin?.(sJ), eJ = 0;
        for (let JJ = 0; JJ < cJ.length; JJ++) {
          const ZJ = cJ[JJ];
          ZJ._capturePreFrame?.(ZJ), FJ(ZJ);
          const sJ = ZJ._renderingContexts;
          for (let JJ = 0; JJ < sJ.length; JJ++) {
            const ZJ = sJ[JJ];
            ZJ._update(), eJ += ZJ._drawCallsPre + ZJ._record()
          }
        }
        const ZJ = JJ._currentEncoder;
        for (let JJ = 0; JJ < cJ.length; JJ++) {
          const eJ = cJ[JJ];
          eJ._captureService?.(eJ, ZJ)
        }
        JJ._gpuTimerEnd?.(ZJ), JJ._cbs[0] = ZJ.finish(), JJ._device.queue.submit(JJ._cbs), JJ._flushGpuRetirements?.(JJ), JJ.drawCallCount = eJ, JJ._gpuTimerResolve?.()
      } finally {
        JJ._currentEncoder = void 0
      }
    }
  },
  54237: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      d: () => nJ,
      h: () => eJ
    });
    var eJ = globalThis.GPUTextureUsage,
      sJ = globalThis.GPUBufferUsage,
      nJ = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  54298: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      sJ(JJ.splice(0))
    }

    function sJ(JJ) {
      for (const cJ of JJ) try {
        cJ()
      } catch (ZJ) {
        console.error("GPU resource retirement failed.", ZJ)
      }
    }

    function nJ(JJ, ZJ) {
      JJ._flushGpuRetirements ??= WJ, (JJ._retirements ??= []).push(ZJ)
    }

    function WJ(JJ) {
      const ZJ = JJ._retirements;
      if (!ZJ) return;
      JJ._retirements = null;
      const cJ = JJ._retiring ??= new Set;
      cJ.add(ZJ), queueMicrotask((() => {
        JJ._device.queue.onSubmittedWorkDone().then((() => {
          cJ.delete(ZJ), eJ(ZJ)
        })).catch((() => {}))
      }))
    }

    function PJ(JJ) {
      const ZJ = JJ._retirements,
        cJ = JJ._retiring;
      JJ._retirements = null, JJ._retiring = null, ZJ && eJ(ZJ), cJ?.forEach(eJ)
    }
    cJ.d(ZJ, {
      b: () => PJ,
      c: () => nJ
    })
  },
  54290: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => WJ,
      j: () => PJ
    });
    var eJ = cJ(54237);

    function sJ(JJ) {
      const ZJ = JJ.size;
      return "canvas" in ZJ ? ZJ.canvas : ZJ
    }

    function nJ(JJ) {
      return {
        _descriptor: JJ,
        _resolveSize: sJ,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function WJ(JJ, ZJ) {
      if (JJ._eager) return void JJ._syncEager?.(ZJ);
      PJ(JJ);
      const cJ = JJ._descriptor,
        {
          width: nJ,
          height: WJ
        } = (JJ._resolveSize ?? sJ)(cJ);
      JJ._width = nJ, JJ._height = WJ;
      const xJ = ZJ._device;
      cJ.format && (JJ._colorTexture = xJ.createTexture({
        label: cJ.lbl,
        size: {
          width: nJ,
          height: WJ
        },
        format: cJ.format,
        sampleCount: cJ.samples,
        usage: eJ.h.RENDER_ATTACHMENT | eJ.h.TEXTURE_BINDING | eJ.h.COPY_SRC | eJ.h.COPY_DST
      }), JJ._colorView = JJ._colorTexture.createView()), cJ.dFormat && (JJ._depthTexture = xJ.createTexture({
        label: cJ.lbl,
        size: {
          width: nJ,
          height: WJ
        },
        format: cJ.dFormat,
        sampleCount: cJ.samples,
        usage: eJ.h.RENDER_ATTACHMENT | eJ.h.TEXTURE_BINDING
      }), JJ._depthView = JJ._depthTexture.createView())
    }

    function PJ(JJ) {
      if (!JJ || JJ._eager && !JJ._disposeAttachments) return;
      const ZJ = JJ._colorTexture,
        cJ = JJ._depthTexture;
      if (JJ._colorTexture = JJ._depthTexture = null, JJ._colorView = JJ._depthView = null, JJ._width = JJ._height = 0, JJ._disposeAttachments) JJ._disposeAttachments(ZJ, cJ);
      else try {
        ZJ?.destroy()
      } finally {
        !1 !== JJ._ownsDepthTexture && cJ?.destroy()
      }
    }
  },
  54307: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      g: () => sJ,
      k: () => nJ
    });
    var eJ = Float32Array,
      sJ = Float64Array,
      nJ = Uint32Array
  },
  54314: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    var eJ = 16
  },
  54233: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = null;

    function sJ(JJ) {
      for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), sJ = 1; sJ < ZJ; sJ++) cJ[sJ - 1] = arguments[sJ];
      const nJ = new Error(eJ?.(JJ, cJ) ?? `#${JJ}`);
      throw nJ.lite = cJ, nJ
    }
  },
  54267: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(54248);

    function sJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const cJ = ZJ.compare,
        sJ = ZJ.lodMinClamp ?? 0,
        nJ = ZJ.lodMaxClamp ?? 32,
        WJ = void 0 !== cJ || 0 !== sJ || 32 !== nJ ? `${cJ??""}:${sJ}:${nJ}` : "";
      return (0, eJ.e)(JJ, ZJ, WJ)
    }
  },
  54244: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ
    });
    var eJ = null;

    function sJ(JJ) {
      const ZJ = eJ ??= new WeakMap;
      ZJ.set(JJ, (ZJ.get(JJ) ?? 0) + 1)
    }

    function nJ(JJ) {
      sJ(JJ.texture)
    }
  },
  54248: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ
    });
    var eJ = null,
      sJ = "nearest",
      nJ = "clamp-to-edge",
      WJ = {
        minFilter: sJ,
        magFilter: sJ,
        mipmapFilter: sJ,
        addressModeU: nJ,
        addressModeV: nJ,
        addressModeW: nJ,
        maxAnisotropy: 1
      };

    function PJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const sJ = JJ._device,
        nJ = eJ ??= new WeakMap;
      let PJ = nJ.get(sJ);
      PJ || nJ.set(sJ, PJ = new Map);
      let xJ = cJ;
      for (const eJ in WJ) {
        const JJ = eJ;
        xJ += `:${ZJ[JJ]??WJ[JJ]}`
      }
      let FJ = PJ.get(xJ);
      return FJ || PJ.set(xJ, FJ = sJ.createSampler(ZJ)), FJ
    }
  },
  54303: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => YJ,
      f: () => KJ
    });
    var eJ = cJ(54290),
      sJ = cJ(54286);

    function nJ(JJ, ZJ) {
      ZJ._passes.length = 0, JJ._currentProcessedTask = ZJ;
      try {
        ZJ.record()
      } finally {
        JJ._currentProcessedTask = null
      }
    }
    var WJ = cJ(54307);

    function PJ(JJ) {
      const ZJ = JJ.worldMatrixVersion;
      if (JJ._viewVer === ZJ) return JJ._viewCache;
      const cJ = JJ._viewCache,
        eJ = JJ.worldMatrix,
        sJ = JJ._useFloatingOrigin,
        nJ = sJ ? 0 : eJ[12],
        WJ = sJ ? 0 : eJ[13],
        PJ = sJ ? 0 : eJ[14];
      return cJ[0] = eJ[0], cJ[1] = eJ[4], cJ[2] = eJ[8], cJ[3] = 0, cJ[4] = eJ[1], cJ[5] = eJ[5], cJ[6] = eJ[9], cJ[7] = 0, cJ[8] = eJ[2], cJ[9] = eJ[6], cJ[10] = eJ[10], cJ[11] = 0, cJ[12] = -(eJ[0] * nJ + eJ[1] * WJ + eJ[2] * PJ), cJ[13] = -(eJ[4] * nJ + eJ[5] * WJ + eJ[6] * PJ), cJ[14] = -(eJ[8] * nJ + eJ[9] * WJ + eJ[10] * PJ), cJ[15] = 1, JJ._viewVer = ZJ, cJ
    }
    var xJ = null;

    function FJ(JJ) {
      return JJ._projFov === JJ.fov && JJ._projNear === JJ.nearPlane && JJ._projFar === JJ.farPlane || (JJ._projFov = JJ.fov, JJ._projNear = JJ.nearPlane, JJ._projFar = JJ.farPlane, JJ._projRev = (JJ._projRev ?? 0) + 1), JJ.worldMatrixVersion + (JJ._projRev ?? 0)
    }

    function iJ(JJ, ZJ) {
      const cJ = FJ(JJ);
      if (JJ._projVer === cJ && JJ._projAspect === ZJ) return JJ._projCache;
      const eJ = JJ._projCache;
      return null !== xJ && JJ.ortho ? xJ(JJ, ZJ, eJ) : function(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = 1 / Math.tan(.5 * ZJ),
          WJ = sJ - eJ;
        JJ[0] = nJ / cJ, JJ[5] = nJ, JJ[10] = -eJ / WJ, JJ[11] = 1, JJ[14] = sJ * eJ / WJ
      }(eJ, JJ.fov, ZJ, JJ.nearPlane, JJ.farPlane), JJ._projVer = cJ, JJ._projAspect = ZJ, eJ
    }
    var hJ = cJ(54237);

    function SJ(JJ, ZJ, cJ) {
      return JJ._device.createBuffer({
        label: cJ,
        size: (eJ = ZJ, sJ = 16, Math.ceil(eJ / sJ) * sJ),
        usage: hJ.c.UNIFORM | hJ.c.COPY_DST
      });
      var eJ, sJ
    }
    var RJ = cJ(54298),
      CJ = null;

    function tJ(JJ) {
      const ZJ = JJ._device,
        cJ = CJ ??= new WeakMap;
      let eJ = cJ.get(ZJ);
      return eJ || (eJ = ZJ.createBindGroupLayout({
        label: "hg",
        entries: [{
          binding: 0,
          visibility: hJ.d.VERTEX | hJ.d.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: hJ.d.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), cJ.set(ZJ, eJ)), eJ
    }

    function gJ(JJ, ZJ, cJ) {
      const eJ = JJ._device,
        sJ = SJ(JJ, ZJ.byteLength, cJ);
      try {
        eJ.queue.writeBuffer(sJ, 0, ZJ.buffer, ZJ.byteOffset, ZJ.byteLength)
      } catch (nJ) {
        throw sJ.destroy(), nJ
      }
      return sJ
    }
    var pJ = cJ(54314),
      qJ = new WJ.k(1),
      jJ = new WJ.c(qJ.buffer);

    function IJ(JJ) {
      let ZJ = 0;
      for (const cJ of JJ) ZJ += cJ._lightVersion ?? 0;
      return ZJ
    }

    function wJ(JJ, ZJ) {
      JJ.fill(0);
      let cJ = 0;
      for (const eJ of ZJ) {
        if (cJ >= pJ.e) break;
        eJ._writeLightUbo && (eJ._writeLightUbo(JJ, 4 + 16 * cJ), cJ++)
      }
      qJ[0] = cJ, JJ[0] = jJ[0]
    }

    function LJ(JJ, ZJ) {
      let cJ = ZJ._lightGpuState;
      const eJ = 16 + 16 * pJ.e * 4;
      if (cJ && cJ._byteSize === eJ) return cJ;
      const sJ = !cJ;
      cJ?._buffer.destroy();
      const nJ = new WJ.c(eJ / 4);
      return wJ(nJ, ZJ.lights), JJ._applyLightFoOffset?.(nJ, ZJ), cJ = {
        _buffer: gJ(JJ, nJ),
        _scratch: nJ,
        Qy: IJ(ZJ.lights) + (JJ._lightFoVersion?.(ZJ) ?? 0),
        _listVersion: ZJ._lightListVersion ?? 0,
        _lightCount: ZJ.lights.length,
        _byteSize: eJ
      }, ZJ._lightGpuState = cJ, sJ && ZJ._disposables.push((() => {
        ZJ._lightGpuState?._buffer.destroy(), ZJ._lightGpuState = void 0
      })), cJ
    }

    function AJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const sJ = ZJ;
      if (0 === eJ && 16 === sJ.length) return void JJ.set(sJ, cJ);
      const nJ = eJ,
        WJ = cJ;
      JJ[WJ + 0] = sJ[nJ + 0], JJ[WJ + 1] = sJ[nJ + 1], JJ[WJ + 2] = sJ[nJ + 2], JJ[WJ + 3] = sJ[nJ + 3], JJ[WJ + 4] = sJ[nJ + 4], JJ[WJ + 5] = sJ[nJ + 5], JJ[WJ + 6] = sJ[nJ + 6], JJ[WJ + 7] = sJ[nJ + 7], JJ[WJ + 8] = sJ[nJ + 8], JJ[WJ + 9] = sJ[nJ + 9], JJ[WJ + 10] = sJ[nJ + 10], JJ[WJ + 11] = sJ[nJ + 11], JJ[WJ + 12] = sJ[nJ + 12], JJ[WJ + 13] = sJ[nJ + 13], JJ[WJ + 14] = sJ[nJ + 14], JJ[WJ + 15] = sJ[nJ + 15]
    }

    function bJ(JJ, ZJ, cJ, eJ, sJ) {
      JJ.fill(0);
      const nJ = function(JJ, ZJ) {
          const cJ = FJ(JJ);
          if (JJ._vpVer === cJ && JJ._vpAspect === ZJ) return JJ._vpCache;
          const eJ = JJ._vpCache;
          return function(JJ, ZJ, cJ, eJ, sJ, nJ) {
            const WJ = cJ[eJ],
              PJ = cJ[eJ + 1],
              xJ = cJ[eJ + 2],
              FJ = cJ[eJ + 3],
              iJ = cJ[eJ + 4],
              hJ = cJ[eJ + 5],
              SJ = cJ[eJ + 6],
              RJ = cJ[eJ + 7],
              CJ = cJ[eJ + 8],
              tJ = cJ[eJ + 9],
              gJ = cJ[eJ + 10],
              pJ = cJ[eJ + 11],
              qJ = cJ[eJ + 12],
              jJ = cJ[eJ + 13],
              IJ = cJ[eJ + 14],
              wJ = cJ[eJ + 15];
            let LJ = sJ[nJ],
              AJ = sJ[nJ + 1],
              bJ = sJ[nJ + 2],
              EJ = sJ[nJ + 3];
            JJ[ZJ] = WJ * LJ + iJ * AJ + CJ * bJ + qJ * EJ, JJ[ZJ + 1] = PJ * LJ + hJ * AJ + tJ * bJ + jJ * EJ, JJ[ZJ + 2] = xJ * LJ + SJ * AJ + gJ * bJ + IJ * EJ, JJ[ZJ + 3] = FJ * LJ + RJ * AJ + pJ * bJ + wJ * EJ, LJ = sJ[nJ + 4], AJ = sJ[nJ + 5], bJ = sJ[nJ + 6], EJ = sJ[nJ + 7], JJ[ZJ + 4] = WJ * LJ + iJ * AJ + CJ * bJ + qJ * EJ, JJ[ZJ + 5] = PJ * LJ + hJ * AJ + tJ * bJ + jJ * EJ, JJ[ZJ + 6] = xJ * LJ + SJ * AJ + gJ * bJ + IJ * EJ, JJ[ZJ + 7] = FJ * LJ + RJ * AJ + pJ * bJ + wJ * EJ, LJ = sJ[nJ + 8], AJ = sJ[nJ + 9], bJ = sJ[nJ + 10], EJ = sJ[nJ + 11], JJ[ZJ + 8] = WJ * LJ + iJ * AJ + CJ * bJ + qJ * EJ, JJ[ZJ + 9] = PJ * LJ + hJ * AJ + tJ * bJ + jJ * EJ, JJ[ZJ + 10] = xJ * LJ + SJ * AJ + gJ * bJ + IJ * EJ, JJ[ZJ + 11] = FJ * LJ + RJ * AJ + pJ * bJ + wJ * EJ, LJ = sJ[nJ + 12], AJ = sJ[nJ + 13], bJ = sJ[nJ + 14], EJ = sJ[nJ + 15], JJ[ZJ + 12] = WJ * LJ + iJ * AJ + CJ * bJ + qJ * EJ, JJ[ZJ + 13] = PJ * LJ + hJ * AJ + tJ * bJ + jJ * EJ, JJ[ZJ + 14] = xJ * LJ + SJ * AJ + gJ * bJ + IJ * EJ, JJ[ZJ + 15] = FJ * LJ + RJ * AJ + pJ * bJ + wJ * EJ
          }(eJ, 0, iJ(JJ, ZJ), 0, PJ(JJ), 0), JJ._vpVer = cJ, JJ._vpAspect = ZJ, eJ
        }(eJ, sJ),
        WJ = PJ(eJ),
        xJ = eJ.worldMatrix;
      AJ(JJ, nJ, 0), AJ(JJ, WJ, 16), ZJ.useFloatingOrigin ? (JJ[32] = 0, JJ[33] = 0, JJ[34] = 0) : (JJ[32] = xJ[12], JJ[33] = xJ[13], JJ[34] = xJ[14]), JJ[87] = ZJ.canvas.width;
      const hJ = cJ.imageProcessing;
      JJ[76] = hJ.exposure, JJ[77] = hJ.contrast, JJ[78] = cJ._envTextures?.lodGenerationScale ?? .8, JJ[79] = +hJ.toneMappingEnabled, JJ[37] = ZJ.canvas.height
    }

    function EJ(JJ, ZJ) {
      return {
        _renderables: JJ,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: ZJ
      }
    }

    function HJ(JJ, ZJ, cJ) {
      JJ.clr ??= !0;
      const sJ = JJ.rt._descriptor,
        nJ = JJ.depth?._descriptor,
        xJ = {
          _colorFormat: sJ.format,
          _depthStencilFormat: nJ?.dFormat ?? sJ.dFormat,
          _depthCompare: sJ.depthCompare ?? nJ?.depthCompare,
          _sampleCount: sJ.samples
        },
        iJ = {
          loadOp: "clear",
          storeOp: "store"
        },
        hJ = {
          ...EJ([], -1),
          name: JJ.name,
          _config: JJ,
          _ownsTargets: !JJ.sharedRt,
          engine: ZJ,
          hg: cJ,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [iJ]
          },
          _colorAttachment: iJ,
          _sceneUBO: SJ(ZJ, 368),
          _suData: new WJ.c(92),
          _sceneUboCacheKey: [],
          _targetSignature: xJ,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (hJ._disposed) throw new Error("RenderTask has been disposed.");
            hJ._recordExplicit ? hJ._recordExplicit(hJ, !0) : zJ(hJ, !1 !== JJ.autoMirror ? cJ._renderables.slice() : hJ._renderables, !0)
          },
          execute: () => function(JJ, ZJ, cJ) {
            if (!1 === JJ.enabled) return 0;
            const eJ = JJ.hg;
            ! function(JJ, ZJ, cJ) {
              const eJ = JJ.hg;
              !1 !== JJ._config.autoMirror && JJ._lastVersion !== eJ._renderableVersion && zJ(JJ, eJ._renderables.slice());
              VJ(JJ, ZJ);
              const sJ = JJ._updateContext,
                nJ = JJ._config.cam ?? eJ.camera;
              cJ._colorFormat && (JJ._config._skipClusteredLights || eJ._clusteredLightUpdater?.(nJ, sJ.targetWidth, sJ.targetHeight), function(JJ, ZJ) {
                const cJ = LJ(JJ, ZJ),
                  eJ = IJ(ZJ.lights) + (JJ._lightFoVersion?.(ZJ) ?? 0),
                  sJ = ZJ._lightListVersion ?? 0;
                eJ === cJ.Qy && sJ === cJ._listVersion && ZJ.lights.length === cJ._lightCount || (cJ.Qy = eJ, cJ._listVersion = sJ, cJ._lightCount = ZJ.lights.length, wJ(cJ._scratch, ZJ.lights), JJ._applyLightFoOffset?.(cJ._scratch, ZJ), JJ._device.queue.writeBuffer(cJ._buffer, 0, cJ._scratch)), cJ._buffer
              }(ZJ, eJ));
              (function(JJ, ZJ, cJ, eJ) {
                if (!eJ) return;
                const sJ = eJ.viewport,
                  nJ = JJ._config.rt,
                  WJ = (JJ._config.cs ? ZJ.canvas.width / ZJ.canvas.height : nJ._width / nJ._height) * (sJ ? sJ.width / sJ.height : 1),
                  PJ = cJ.fog,
                  xJ = cJ.imageProcessing,
                  iJ = FJ(eJ),
                  hJ = cJ._envTextures,
                  SJ = JJ._sceneUboCacheKey;
                if (SJ[0] === eJ && SJ[1] === PJ && SJ[2] === iJ && SJ[3] === WJ && SJ[4] === xJ.exposure && SJ[5] === xJ.contrast && SJ[6] === hJ) return;
                SJ[0] = eJ, SJ[1] = PJ, SJ[2] = iJ, SJ[3] = WJ, SJ[4] = xJ.exposure, SJ[5] = xJ.contrast, SJ[6] = hJ;
                const RJ = JJ._suData;
                bJ(RJ, ZJ, cJ, eJ, WJ);
                const CJ = cJ._sceneUboContributors;
                if (CJ)
                  for (const FJ of CJ) FJ(RJ, cJ);
                ZJ._device.queue.writeBuffer(JJ._sceneUBO, 0, RJ)
              })(JJ, ZJ, eJ, nJ), sJ.B3 = nJ, JJ._batchState?._reset(), GJ(JJ._opaqueBindings, sJ), GJ(JJ._directBindings, sJ), GJ(JJ._transparentBindings, sJ), JJ._batchState?._flush(ZJ),
                function(JJ, ZJ) {
                  const cJ = JJ._transparentBindings;
                  if (cJ.length <= 1 || !ZJ) return;
                  const eJ = PJ(ZJ);
                  for (const sJ of cJ) {
                    const JJ = sJ.renderable._worldCenter;
                    sJ._sortDistance = JJ ? JJ[0] * eJ[2] + JJ[1] * eJ[6] + JJ[2] * eJ[10] + eJ[14] : 0
                  }
                  cJ.sort(aJ)
                }(JJ, nJ)
            }(JJ, ZJ, cJ);
            const sJ = JJ._colorAttachment,
              nJ = JJ._config;
            nJ.rt._colorView && (nJ.rt === eJ.surface.scRT && (sJ.view = nJ.rt._colorView), sJ.resolveTarget = nJ.rst?._colorView ?? void 0, sJ.clearValue = nJ.clrColor ?? eJ.clearColor, sJ.loadOp = nJ.clr ? "clear" : "load");
            if (JJ._executeWithTransmission) return JJ._executeWithTransmission(cJ._sampleCount);
            const WJ = ZJ._currentEncoder.beginRenderPass(JJ._renderPassDescriptor),
              xJ = QJ(JJ, WJ);
            return WJ.end(), xJ
          }(hJ, ZJ, xJ),
          dispose() {
            if (hJ._disposed) return;
            hJ._disposed = !0;
            const ZJ = hJ._pendingMeshes;
            ZJ && (ZJ.length = 0);
            for (const JJ of hJ._renderables) hJ._retireRenderable?.(hJ.engine, JJ);
            hJ._passes.length = hJ._opaqueBindings.length = hJ._directBindings.length = 0, hJ._transparentBindings.length = hJ._renderables.length = hJ._ob.length = 0, hJ._ownsTargets && ((0, eJ.j)(JJ.rt), (0, eJ.j)(JJ.rst)), JJ.depth?._eager || (0, eJ.j)(JJ.depth);
            const cJ = hJ._sceneUBO;
            (0, RJ.c)(hJ.engine, (() => cJ.destroy())), hJ._batchState?._release(hJ.engine), hJ._batchState = void 0
          }
        };
      return hJ
    }

    function aJ(JJ, ZJ) {
      return ZJ._sortDistance - JJ._sortDistance || JJ.renderable.order - ZJ.renderable.order
    }

    function vJ(JJ, ZJ) {
      return JJ.renderable.order - ZJ.renderable.order
    }

    function zJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ._renderables,
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        nJ = arguments.length > 4 ? arguments[4] : void 0;
      const WJ = JJ._config,
        PJ = WJ.rt,
        xJ = JJ._batchState,
        FJ = EJ(ZJ, JJ.hg._renderableVersion);
      if (cJ) {
        const ZJ = (ZJ, cJ) => {
          ZJ && (cJ || JJ._ownsTargets || ZJ._eager) && (0, eJ.f)(ZJ, JJ.engine)
        };
        ZJ(PJ), PJ._descriptor.samples > 1 && ZJ(WJ.rst), ZJ(WJ.depth, !0)
      }
      const {
        _opaqueBindings: iJ,
        _directBindings: hJ,
        _transparentBindings: SJ
      } = FJ;
      try {
        for (const cJ of ZJ) {
          const ZJ = cJ.bind(JJ.engine, JJ._targetSignature);
          FJ._batchState = JJ._targetSignature._collectBatches?.(FJ._batchState, ZJ), cJ.isTransparent || cJ._transmissive ? SJ.push(ZJ) : cJ._direct ? hJ.push(ZJ) : iJ.push(ZJ)
        }
        iJ.sort(vJ), hJ.sort(vJ), cJ && VJ(JJ, JJ.engine, !1)
      } catch (RJ) {
        throw FJ._batchState?._release(void 0, nJ ?? [xJ]), RJ
      }
      return cJ && (! function(JJ, ZJ) {
        const cJ = JJ._config,
          eJ = JJ._colorAttachment;
        eJ.view = ZJ._colorView, JJ._renderPassDescriptor.colorAttachments = ZJ._colorView ? [eJ] : [];
        const sJ = cJ.depth ?? ZJ,
          nJ = sJ._depthView;
        let WJ;
        if (nJ) {
          const JJ = sJ._descriptor,
            ZJ = (cJ.depth ? sJ._eager : !1 === cJ.depthClear) ? "load" : "clear";
          WJ = {
            view: nJ,
            depthClearValue: JJ.depthClearValue ?? 0,
            depthLoadOp: ZJ,
            depthStoreOp: "store"
          }, JJ.dFormat?.includes("stencil") && (WJ.stencilClearValue = 0, WJ.stencilLoadOp = ZJ, WJ.stencilStoreOp = "store")
        }
        JJ._renderPassDescriptor.depthStencilAttachment = WJ
      }(JJ, PJ), JJ._updateContext.targetWidth = PJ._width, JJ._updateContext.targetHeight = PJ._height), sJ && (Object.assign(JJ, FJ), xJ?._release(JJ.engine, [FJ._batchState])), FJ
    }

    function QJ(JJ, ZJ) {
      const cJ = JJ.engine,
        eJ = JJ._config,
        nJ = eJ.rt,
        WJ = JJ.hg,
        PJ = JJ._opaqueBindings,
        xJ = JJ._ob,
        FJ = JJ._sceneBG;
      if (function(JJ, ZJ, cJ, eJ) {
          const sJ = ZJ?.viewport;
          if (!sJ) return;
          const nJ = Math.floor(sJ.x * cJ),
            WJ = Math.floor((1 - sJ.y - sJ.height) * eJ),
            PJ = Math.ceil((sJ.x + sJ.width) * cJ) - nJ,
            xJ = Math.ceil((1 - sJ.y) * eJ) - WJ;
          JJ.setViewport(nJ, WJ, PJ, xJ, 0, 1), JJ.setScissorRect(nJ, WJ, PJ, xJ)
        }(ZJ, eJ.cam ?? WJ.camera, nJ._width, nJ._height), ZJ.setBindGroup(0, FJ), JJ._lastVis !== sJ.e || !xJ.length) {
        const ZJ = nJ._descriptor,
          eJ = cJ._device.createRenderBundleEncoder({
            colorFormats: ZJ.format ? [ZJ.format] : [],
            depthStencilFormat: JJ._targetSignature._depthStencilFormat,
            sampleCount: ZJ.samples
          });
        eJ.setBindGroup(0, FJ), kJ(eJ, PJ, cJ), xJ[0] = eJ.finish(), JJ._lastVis = sJ.e
      }
      let iJ = PJ.length;
      return ZJ.executeBundles(xJ), ZJ.setBindGroup(0, FJ), iJ += kJ(ZJ, JJ._directBindings, cJ), iJ += kJ(ZJ, JJ._transparentBindings, cJ), iJ
    }

    function VJ(JJ, ZJ) {
      let cJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const eJ = LJ(ZJ, JJ.hg)._buffer;
      if (eJ === JJ._lightsUBO) return;
      const sJ = ZJ._device.createBindGroup({
        layout: tJ(ZJ),
        entries: [{
          binding: 0,
          resource: {
            buffer: JJ._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: eJ
          }
        }]
      });
      JJ._lightsUBO = eJ, JJ._sceneBG = sJ, cJ && (JJ._ob = [])
    }

    function GJ(JJ, ZJ) {
      for (const cJ of JJ) cJ.update?.(ZJ)
    }

    function kJ(JJ, ZJ, cJ) {
      let eJ = null,
        sJ = 0;
      for (const nJ of ZJ) {
        const ZJ = nJ.renderable.mesh;
        ZJ && !1 === ZJ.visible || (nJ.pipeline !== eJ && (JJ.setPipeline(nJ.pipeline), eJ = nJ.pipeline), sJ += nJ.draw(JJ, cJ))
      }
      return sJ
    }

    function dJ(JJ) {
      const ZJ = JJ._materialSwapQueue;
      if (!ZJ[0] || JJ._runtimeBuilds?.w) return;
      let eJ, sJ, nJ;
      const WJ = JJ._renderables;
      for (const cJ of ZJ) {
        const ZJ = cJ.material;
        if (!ZJ) continue;
        const PJ = cJ._runtimeThinBuild;
        if (PJ) {
          sJ = PJ(JJ, cJ, sJ);
          continue
        }
        const xJ = JJ._groups.get(ZJ._buildGroup),
          FJ = xJ?.r;
        if (!FJ) {
          (nJ ??= []).push(cJ);
          continue
        }
        if (xJ._w?.(cJ)) {
          (nJ ??= []).push([cJ, ZJ]);
          continue
        }
        const iJ = JJ._meshDisposables.get(cJ);
        iJ && (JJ._meshDisposables.delete(cJ), (0, RJ.c)(JJ.surface.engine, (() => iJ.forEach((JJ => JJ())))));
        const hJ = xJ.o;
        let SJ;
        for (let JJ = WJ.length; JJ--;) WJ[JJ].mesh === cJ && (SJ = WJ.splice(JJ, 1)[0]);
        ZJ._csmGen = -~ZJ._csmGen;
        const CJ = FJ(JJ, cJ);
        if (hJ) {
          const JJ = hJ.indexOf(SJ);
          JJ < 0 ? hJ.push(CJ) : hJ[JJ] = CJ
        }
        eJ = WJ.push(CJ)
      }
      if (eJ && (WJ.sort(((JJ, ZJ) => JJ.order - ZJ.order)), JJ._renderableVersion++, JJ._materialEpoch++), ZJ.length = 0, !nJ) return sJ;
      const PJ = nJ;
      return cJ.e(681).then((() => cJ(64995))).then((ZJ => {
        let {
          C: cJ
        } = ZJ;
        return cJ(JJ, PJ, sJ)
      }), (ZJ => {
        const cJ = JJ._runtimeBuilds;
        cJ ? cJ._x(ZJ) : console.error(ZJ)
      }))
    }
    var MJ = null;

    function YJ(JJ, ZJ) {
      const cJ = JJ.engine,
        sJ = {
          _kind: "hg",
          surface: JJ,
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
            cJ.useFloatingOrigin && sJ.camera && !sJ.camera._useFloatingOrigin && (sJ.camera._useFloatingOrigin = !0, sJ.camera._viewVer = -1, sJ.camera._vpVer = -1);
            const JJ = sJ.fixedDeltaMs > 0 ? sJ.fixedDeltaMs : cJ._currentDelta,
              ZJ = cJ._currentEncoder;
            let eJ = 0;
            for (const cJ of sJ._beforeRender) cJ(JJ);
            sJ._materialSwapQueue.length && dJ(sJ);
            for (const nJ of sJ._prePasses) eJ += nJ.execute(ZJ, cJ);
            for (const nJ of sJ._uniformUpdaters) nJ.update(cJ);
            sJ._drawCallsPre = eJ
          },
          _record: () => sJ._frameGraph.execute(),
          _resize() {
            sJ._frameGraph.build()
          }
        },
        WJ = function() {
          const JJ = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let ZJ = 0; ZJ < JJ._tasks.length; ZJ++) nJ(JJ, JJ._tasks[ZJ]);
              for (const ZJ of JJ._tasks)
                for (const JJ of ZJ._passes) JJ._initialize()
            },
            execute() {
              let ZJ = 0;
              for (const cJ of JJ._tasks)
                if (!1 !== cJ.executionEnabled)
                  if (cJ.execute) ZJ += cJ.execute();
                  else
                    for (const JJ of cJ._passes) ZJ += JJ._execute();
              return ZJ
            },
            dispose() {
              for (const ZJ of JJ._tasks) ZJ.dispose();
              JJ._tasks.length = 0, JJ._currentProcessedTask = null
            }
          };
          return JJ
        }();
      if (sJ._frameGraph = WJ, !1 !== ZJ?.defaultRenderTask) {
        const ZJ = JJ.msaaSamples > 1,
          nJ = ZJ ? (0, eJ.e)({
            lbl: "scene-color",
            format: JJ.format,
            dFormat: "depth24plus-stencil8",
            samples: JJ.msaaSamples,
            size: JJ
          }) : JJ.scRT,
          PJ = ZJ ? void 0 : (0, eJ.e)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: JJ
          });
        ! function(JJ, ZJ) {
          JJ._tasks.push(ZJ)
        }(WJ, HJ({
          name: "hg",
          rt: nJ,
          rst: ZJ ? JJ.scRT : void 0,
          depth: PJ
        }, cJ, sJ))
      }
      return sJ._disposables.push((() => WJ.dispose())), sJ
    }
    async function uJ(JJ) {
      const ZJ = JJ;
      for (ZJ._built || (ZJ._materialSwapQueue.length = 0); ZJ._deferredBuilders.length;) {
        const JJ = ZJ._deferredBuilders.splice(0);
        await Promise.all(JJ.map((JJ => JJ())))
      }
      await dJ(ZJ), MJ?.get(ZJ)?.() || (ZJ._runtimeBuilds?._e(), ZJ._renderableVersion++, ZJ._built = !0), await (ZJ._rebuildHook?.(ZJ))
    }
    var OJ = null;
    async function KJ(JJ) {
      const ZJ = JJ,
        eJ = ZJ.surface;
      (0, sJ.k)(eJ, ZJ) || (await uJ(JJ), ZJ._renderables.sort(lJ), await Promise.all(ZJ._frameGraph._tasks.map((JJ => JJ._preload?.()))), OJ && await OJ(ZJ), ZJ._frameGraph.build(), eJ._renderingContexts[0] && (await cJ.e(679).then((() => cJ(64984)))).configureSwapchainOverlayScene(eJ, ZJ), MJ?.get(ZJ)?.() || (0, sJ.n)(eJ, ZJ))
    }
    var lJ = (JJ, ZJ) => JJ.order - ZJ.order
  },
  54284: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      g: () => iJ
    });
    var eJ = cJ(54233),
      sJ = cJ(54237),
      nJ = cJ(54244),
      WJ = cJ(54248),
      PJ = cJ(54255),
      xJ = cJ(54261);

    function FJ(JJ, ZJ, cJ) {
      let PJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (ZJ < 1 || cJ < 1) && (0, eJ.e)(676, ZJ, cJ);
      const FJ = JJ._device,
        iJ = PJ.mipMaps ?? !1,
        hJ = PJ.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        SJ = iJ ? (0, xJ.e)(ZJ, cJ) : 1,
        RJ = FJ.createTexture({
          size: {
            width: ZJ,
            height: cJ
          },
          format: hJ,
          mipLevelCount: SJ,
          usage: sJ.h.TEXTURE_BINDING | sJ.h.COPY_DST | sJ.h.RENDER_ATTACHMENT
        }),
        CJ = {
          addressModeU: PJ.addressModeU ?? "clamp-to-edge",
          addressModeV: PJ.addressModeV ?? "clamp-to-edge",
          minFilter: PJ.minFilter ?? "linear",
          magFilter: PJ.magFilter ?? "linear",
          mipmapFilter: iJ ? "linear" : "nearest"
        },
        tJ = (0, WJ.e)(JJ, CJ),
        gJ = {
          texture: RJ,
          view: RJ.createView(),
          sampler: tJ,
          width: ZJ,
          height: cJ
        };
      return (0, nJ.c)(gJ), JJ._dlr && JJ._dlr.t(gJ, {
        kind: "dynamic",
        width: ZJ,
        height: cJ,
        format: hJ,
        levels: SJ,
        samplerDesc: CJ,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), gJ
    }

    function iJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const sJ = eJ.invertY ?? !0,
        nJ = eJ.premultiplyAlpha ?? !1;
      JJ._device.queue.copyExternalImageToTexture({
        source: cJ,
        flipY: sJ
      }, {
        texture: ZJ.texture,
        premultipliedAlpha: nJ
      }, [ZJ.width, ZJ.height]);
      const WJ = ZJ._recoverySource;
      WJ && "dynamic" === WJ.kind && (WJ.source = cJ, WJ.flipY = sJ, WJ.premultipliedAlpha = nJ), ZJ.texture.mipLevelCount > 1 && (0, PJ.generateMipmaps)(JJ, ZJ.texture)
    }
  },
  54275: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ
    });
    var eJ = cJ(54233),
      sJ = cJ(54237),
      nJ = cJ(54244),
      WJ = cJ(54248),
      PJ = cJ(54261);
    async function xJ(JJ, ZJ) {
      let xJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [FJ, iJ] = function(JJ) {
        const ZJ = JJ,
          cJ = [
            [ZJ.displayWidth, ZJ.displayHeight],
            [ZJ.videoWidth, ZJ.videoHeight],
            [ZJ.naturalWidth, ZJ.naturalHeight],
            [ZJ.width, ZJ.height]
          ];
        for (const [eJ, sJ] of cJ)
          if (void 0 !== eJ && void 0 !== sJ && Number.isInteger(eJ) && Number.isInteger(sJ) && eJ > 0 && sJ > 0) return [eJ, sJ];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(ZJ), [hJ, SJ] = function(JJ, ZJ, cJ) {
        if (void 0 === cJ) return [JJ, ZJ];
        if (!Number.isInteger(cJ) || cJ < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${cJ})`);
        if (Math.max(JJ, ZJ) <= cJ) return [JJ, ZJ];
        const eJ = cJ / Math.max(JJ, ZJ);
        return JJ >= ZJ ? [cJ, Math.max(1, Math.round(ZJ * eJ))] : [Math.max(1, Math.round(JJ * eJ)), cJ]
      }(FJ, iJ, xJ.maxDimension), RJ = xJ.mipMaps ?? !0, CJ = xJ.premultiplyAlpha ?? !1;
      let tJ = ZJ,
        gJ = null;
      const pJ = {
        texture: null
      };
      try {
        hJ === FJ && SJ === iJ || (gJ = await createImageBitmap(ZJ, {
          resizeWidth: hJ,
          resizeHeight: SJ,
          resizeQuality: "high",
          premultiplyAlpha: CJ ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), tJ = gJ);
        const qJ = JJ._device,
          jJ = xJ.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          IJ = RJ ? (0, PJ.e)(hJ, SJ) : 1,
          wJ = IJ > 1 ? (await Promise.resolve().then((() => cJ(54255)))).generateMipmaps : null,
          LJ = {
            addressModeU: xJ.addressModeU ?? "repeat",
            addressModeV: xJ.addressModeV ?? "repeat",
            minFilter: xJ.minFilter ?? "linear",
            magFilter: xJ.magFilter ?? "linear",
            mipmapFilter: RJ ? "linear" : "nearest"
          };
        LJ.maxAnisotropy = "linear" === LJ.minFilter && "linear" === LJ.magFilter && "linear" === LJ.mipmapFilter ? 4 : 1;
        const AJ = xJ.invertY ?? !0,
          bJ = async ZJ => {
            let cJ;
            qJ.pushErrorScope("validation"), qJ.pushErrorScope("out-of-memory");
            let nJ = null;
            try {
              const cJ = pJ.texture = qJ.createTexture({
                size: {
                  width: hJ,
                  height: SJ
                },
                format: jJ,
                mipLevelCount: IJ,
                usage: sJ.h.TEXTURE_BINDING | sJ.h.COPY_DST | sJ.h.RENDER_ATTACHMENT
              });
              qJ.queue.copyExternalImageToTexture({
                source: ZJ,
                flipY: AJ
              }, {
                texture: cJ,
                premultipliedAlpha: CJ
              }, {
                width: hJ,
                height: SJ
              }), wJ && wJ(JJ, cJ), nJ = (0, WJ.e)(JJ, LJ)
            } catch (RJ) {
              cJ = RJ
            }
            const [PJ, xJ] = await Promise.all([qJ.popErrorScope(), qJ.popErrorScope()]);
            if (cJ) throw cJ;
            const FJ = xJ ?? PJ;
            if (FJ) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${FJ.message}`, {
              cause: FJ
            });
            const iJ = pJ.texture;
            return iJ && nJ || (0, eJ.e)(677), {
              texture: iJ,
              view: iJ.createView(),
              sampler: nJ,
              width: hJ,
              height: SJ
            }
          }, EJ = await (JJ._dlr?.x(tJ, hJ, SJ, jJ, IJ, LJ, AJ, CJ, bJ)) ?? await bJ(tJ);
        return (0, nJ.c)(EJ), EJ
      } catch (qJ) {
        throw pJ.texture?.destroy(), qJ
      } finally {
        gJ?.close()
      }
    }
  },
  54255: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      generateMipmaps: () => RJ,
      recordMipmaps: () => CJ
    });
    var eJ = cJ(54237),
      sJ = cJ(54248),
      nJ = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var WJ = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      PJ = null,
      xJ = null,
      FJ = null,
      iJ = null,
      hJ = null;

    function SJ(JJ) {
      const ZJ = JJ._device;
      ZJ !== hJ && (PJ?.clear(), PJ = null, xJ = null, FJ = null, iJ = null, hJ = null, hJ = ZJ), xJ ??= ZJ.createShaderModule({
        code: WJ
      }), FJ ??= function(JJ) {
        return (0, sJ.e)(JJ, nJ)
      }(JJ), iJ ??= ZJ.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: eJ.d.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: eJ.d.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function RJ(JJ, ZJ, cJ) {
      const eJ = JJ._device,
        sJ = eJ.createCommandEncoder();
      CJ(JJ, ZJ, sJ, cJ), eJ.queue.submit([sJ.finish()])
    }

    function CJ(JJ, ZJ, cJ, eJ) {
      if (ZJ.mipLevelCount <= 1) return;
      const sJ = JJ._device,
        nJ = function(JJ, ZJ) {
          const cJ = JJ._device;
          SJ(JJ), PJ ??= new Map;
          let eJ = PJ.get(ZJ);
          return eJ || (eJ = cJ.createRenderPipeline({
            layout: cJ.createPipelineLayout({
              bindGroupLayouts: [iJ]
            }),
            vertex: {
              module: xJ,
              entryPoint: "vs"
            },
            fragment: {
              module: xJ,
              entryPoint: "fs",
              targets: [{
                format: ZJ
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), PJ.set(ZJ, eJ)), eJ
        }(JJ, ZJ.format),
        WJ = null != eJ ? {
          dimension: "2d",
          baseArrayLayer: eJ,
          arrayLayerCount: 1
        } : {};
      for (let PJ = 1; PJ < ZJ.mipLevelCount; PJ++) {
        const JJ = ZJ.createView({
            baseMipLevel: PJ - 1,
            mipLevelCount: 1,
            ...WJ
          }),
          eJ = ZJ.createView({
            baseMipLevel: PJ,
            mipLevelCount: 1,
            ...WJ
          }),
          xJ = sJ.createBindGroup({
            layout: iJ,
            entries: [{
              binding: 0,
              resource: JJ
            }, {
              binding: 1,
              resource: FJ
            }]
          }),
          hJ = cJ.beginRenderPass({
            colorAttachments: [{
              view: eJ,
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
        hJ.setPipeline(nJ), hJ.setBindGroup(0, xJ), hJ.draw(3), hJ.end()
      }
    }
  },
  54261: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return Math.floor(Math.log2(Math.max(JJ, ZJ))) + 1
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  54230: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ,
      h: () => iJ
    });
    var eJ = cJ(54233),
      sJ = cJ(54237),
      nJ = cJ(54244),
      WJ = cJ(54248),
      PJ = cJ(54255),
      xJ = cJ(54261);

    function FJ(JJ, ZJ, cJ, PJ) {
      let FJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (ZJ < 1 || cJ < 1 || PJ < 1) && (0, eJ.e)(722, ZJ, cJ, PJ);
      const iJ = JJ._device,
        hJ = FJ.mipMaps ?? !0,
        SJ = FJ.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        RJ = iJ.createTexture({
          size: {
            width: ZJ,
            height: cJ,
            depthOrArrayLayers: PJ
          },
          dimension: "2d",
          format: SJ,
          mipLevelCount: hJ ? (0, xJ.e)(ZJ, cJ) : 1,
          usage: sJ.h.TEXTURE_BINDING | sJ.h.COPY_DST | sJ.h.RENDER_ATTACHMENT
        }),
        CJ = (0, WJ.e)(JJ, {
          addressModeU: FJ.addressModeU ?? "repeat",
          addressModeV: FJ.addressModeV ?? "repeat",
          minFilter: FJ.minFilter ?? "linear",
          magFilter: FJ.magFilter ?? "linear",
          mipmapFilter: hJ ? "linear" : "nearest"
        }),
        tJ = {
          texture: RJ,
          view: RJ.createView({
            dimension: "2d-array"
          }),
          sampler: CJ,
          width: ZJ,
          height: cJ,
          layers: PJ
        };
      return (0, nJ.c)(tJ), tJ
    }

    function iJ(JJ, ZJ, cJ, sJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (cJ < 0 || cJ >= ZJ.layers || (0 | cJ) !== cJ) && (0, eJ.e)(723, ZJ.layers, cJ);
      const WJ = nJ.invertY ?? !0,
        xJ = nJ.premultiplyAlpha ?? !1;
      JJ._device.queue.copyExternalImageToTexture({
        source: sJ,
        flipY: WJ
      }, {
        texture: ZJ.texture,
        origin: [0, 0, cJ],
        premultipliedAlpha: xJ
      }, [ZJ.width, ZJ.height, 1]), ZJ.texture.mipLevelCount > 1 && (0, PJ.generateMipmaps)(JJ, ZJ.texture, cJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);