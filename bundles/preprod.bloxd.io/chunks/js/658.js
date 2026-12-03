export const id = 658;
export const ids = [658];
export const modules = {
  56610: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(56600),
      QI = sI(56615);

    function TI(II) {
      (0, QI.d)(II), (0, WI.u)(II);
      const RI = II._surfaces;
      for (const sI of RI) sI._renderingContexts.length = 0, sI._ro?.disconnect(), sI._context.unconfigure();
      RI.length = 0;
      try {
        II._disposeManagedResources?.(), II._disposeStorageBuffers?.()
      } finally {
        II._device.destroy()
      }
    }
  },
  56600: (II, RI, sI) => {
    sI.d(RI, {
      d: () => cI,
      g: () => wI,
      i: () => zI,
      m: () => JI,
      n: () => bI,
      r: () => EI,
      u: () => kI
    });
    var WI = sI(56562);
    var QI = "Babylon Lite v1.32.0",
      TI = sI(56608);

    function eI(II) {
      return "clientWidth" in II
    }
    var gI = 1;

    function MI(II, RI, sI) {
      const MI = RI.getContext("webgpu");
      MI || (0, WI.b)(54), eI(RI) && RI.setAttribute("data-engine", QI);
      const OI = sI?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        lI = sI?.srgb ? (AI = OI).endsWith("-srgb") ? AI : `${AI}-srgb` : OI;
      var AI;
      const cI = sI?.alphaMode ?? "opaque";
      MI.configure({
        device: II._device,
        format: OI,
        alphaMode: cI,
        viewFormats: [lI]
      });
      const zI = 1 === sI?.msaaSamples ? 1 : 4,
        JI = (0, TI.c)({
          lbl: "swapchain",
          format: lI,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return JI._eager = !0, {
        engine: II,
        canvas: RI,
        format: lI,
        msaaSamples: zI,
        scRT: JI,
        maxDevicePixelRatio: sI?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: gI++,
        _context: MI,
        _configureFormat: OI,
        _alphaMode: cI,
        _renderingContexts: []
      }
    }

    function OI(II) {
      const RI = II._context.getCurrentTexture(),
        sI = II.scRT;
      sI._colorTexture = RI, sI._colorView = RI.createView({
        format: II.format
      }), sI._width = RI.width, sI._height = RI.height
    }

    function lI(II) {
      const RI = II.canvas;
      if (!eI(RI)) return;
      const sI = II._w ?? RI.clientWidth,
        WI = II._h ?? RI.clientHeight;
      if (!(sI > 0 && WI > 0)) return;
      const QI = Math.min(globalThis.devicePixelRatio || 1, II.maxDevicePixelRatio);
      AI(II, sI * QI | 0, WI * QI | 0)
    }

    function AI(II, RI, sI) {
      const WI = II.canvas,
        QI = 0 | RI,
        TI = 0 | sI;
      if (QI > 0 && TI > 0 && (QI !== WI.width || TI !== WI.height)) {
        WI.width = QI, WI.height = TI, II.scRT._width = QI, II.scRT._height = TI;
        for (const RI of II._renderingContexts) RI._resize?.()
      }
    }
    var cI = 0;

    function zI(II, RI) {
      return -1 !== II._renderingContexts.indexOf(RI)
    }

    function JI(II, RI) {
      return -1 === II._renderingContexts.indexOf(RI) && (II._renderingContexts.push(RI), !0)
    }
    var qI = null;
    var XI = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function wI(II, RI) {
      const TI = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...qI ? qI() : {}
      });
      TI || (0, WI.b)(47);
      const eI = qI?.deviceFeatures?.(TI, RI) ?? function(II) {
          return XI.filter((RI => II.features.has(RI)))
        }(TI),
        gI = await TI.requestDevice({
          requiredFeatures: eI,
          requiredLimits: RI?.requiredLimits
        });
      console.log(`${QI} - WebGPU engine`);
      const AI = !!RI?.useHighPrecisionMatrix,
        cI = !!RI?.useFloatingOrigin;
      if (cI && !AI && (0, WI.b)(48), AI) {
        const {
          allocateF64Mat4: II
        } = await sI.e(710).then((() => sI(67169)));
        0
      }
      let zI, JI, wI, EI;
      if (cI) {
        const [{
          wrapRenderableForFO: II,
          lightFoVersion: RI,
          applyLightFoOffset: WI
        }, {
          makePackMeshWorld: QI
        }] = await Promise.all([sI.e(711).then((() => sI(67174))), sI.e(712).then((() => sI(67182)))]);
        zI = II, JI = QI, wI = RI, EI = WI
      }
      const kI = {
          _device: gI
        },
        bI = [kI];
      return Object.assign(kI, {
        engine: kI,
        surfaces: bI,
        _surfaces: bI,
        _device: gI,
        _options: RI,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: AI,
        useFloatingOrigin: cI,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: zI,
        _makePackMeshWorld: JI,
        _lightFoVersion: wI,
        _applyLightFoOffset: EI
      }, MI(kI, II, RI)), lI(kI), OI(kI), kI
    }

    function EI(II, RI, sI) {
      AI(II, RI, sI)
    }

    function kI(II) {
      II._animFrameId && cancelAnimationFrame(II._animFrameId), II._animFrameId = 0, II._renderFn = null, II._flushGpuRetirements?.(II)
    }

    function bI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II.surfaces;
      if (sI !== II.surfaces)
        for (let QI = sI.length; QI--;) sI[QI].engine !== II && (0, WI.b)(49);
      xI(II, RI, sI)
    }

    function xI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II._surfaces,
        WI = 0;
      for (let TI = sI.length; TI--;) WI += sI[TI]._renderingContexts.length;
      if (!WI) return II.drawCallCount = 0, II._flushGpuRetirements?.(II);
      const QI = II._device.createCommandEncoder({
        label: "frame"
      });
      II._currentEncoder = QI, II._currentDelta = RI;
      try {
        II._gpuTimerBegin?.(QI), WI = 0;
        for (let II = 0; II < sI.length; II++) {
          const RI = sI[II];
          RI._capturePreFrame?.(RI), OI(RI);
          const QI = RI._renderingContexts;
          for (let II = 0; II < QI.length; II++) {
            const RI = QI[II];
            RI._update(), WI += RI._drawCallsPre + RI._record()
          }
        }
        const RI = II._currentEncoder;
        for (let II = 0; II < sI.length; II++) {
          const WI = sI[II];
          WI._captureService?.(WI, RI)
        }
        II._gpuTimerEnd?.(RI), II._cbs[0] = RI.finish(), II._device.queue.submit(II._cbs), II._flushGpuRetirements?.(II), II.drawCallCount = WI, II._gpuTimerResolve?.()
      } finally {
        II._currentEncoder = void 0
      }
    }
  },
  56566: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => TI,
      e: () => WI
    });
    var WI = globalThis.GPUTextureUsage,
      QI = globalThis.GPUBufferUsage,
      TI = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  56615: (II, RI, sI) => {
    function WI(II) {
      QI(II.splice(0))
    }

    function QI(II) {
      for (const sI of II) try {
        sI()
      } catch (RI) {
        console.error("GPU resource retirement failed.", RI)
      }
    }

    function TI(II, RI) {
      II._flushGpuRetirements ??= eI, (II._retirements ??= []).push(RI)
    }

    function eI(II) {
      const RI = II._retirements;
      if (!RI) return;
      II._retirements = null;
      const sI = II._retiring ??= new Set;
      sI.add(RI), queueMicrotask((() => {
        II._device.queue.onSubmittedWorkDone().then((() => {
          sI.delete(RI), WI(RI)
        })).catch((() => {}))
      }))
    }

    function gI(II) {
      const RI = II._retirements,
        sI = II._retiring;
      II._retirements = null, II._retiring = null, RI && WI(RI), sI?.forEach(WI)
    }
    sI.d(RI, {
      d: () => gI,
      h: () => TI
    })
  },
  56608: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => eI,
      f: () => gI
    });
    var WI = sI(56566);

    function QI(II) {
      const RI = II.size;
      return "canvas" in RI ? RI.canvas : RI
    }

    function TI(II) {
      return {
        _descriptor: II,
        _resolveSize: QI,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function eI(II, RI) {
      if (II._eager) return void II._syncEager?.(RI);
      gI(II);
      const sI = II._descriptor,
        {
          width: TI,
          height: eI
        } = (II._resolveSize ?? QI)(sI);
      II._width = TI, II._height = eI;
      const MI = RI._device;
      sI.format && (II._colorTexture = MI.createTexture({
        label: sI.lbl,
        size: {
          width: TI,
          height: eI
        },
        format: sI.format,
        sampleCount: sI.samples,
        usage: WI.e.RENDER_ATTACHMENT | WI.e.TEXTURE_BINDING | WI.e.COPY_SRC | WI.e.COPY_DST
      }), II._colorView = II._colorTexture.createView()), sI.dFormat && (II._depthTexture = MI.createTexture({
        label: sI.lbl,
        size: {
          width: TI,
          height: eI
        },
        format: sI.dFormat,
        sampleCount: sI.samples,
        usage: WI.e.RENDER_ATTACHMENT | WI.e.TEXTURE_BINDING
      }), II._depthView = II._depthTexture.createView())
    }

    function gI(II) {
      if (!II || II._eager && !II._disposeAttachments) return;
      const RI = II._colorTexture,
        sI = II._depthTexture;
      if (II._colorTexture = II._depthTexture = null, II._colorView = II._depthView = null, II._width = II._height = 0, II._disposeAttachments) II._disposeAttachments(RI, sI);
      else try {
        RI?.destroy()
      } finally {
        !1 !== II._ownsDepthTexture && sI?.destroy()
      }
    }
  },
  56629: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      c: () => QI,
      g: () => TI
    });
    var WI = Float32Array,
      QI = Float64Array,
      TI = Uint32Array
  },
  56635: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    var WI = 16
  },
  56562: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    var WI = null;

    function QI(II) {
      for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), QI = 1; QI < RI; QI++) sI[QI - 1] = arguments[QI];
      const TI = new Error(WI?.(II, sI) ?? `#${II}`);
      throw TI.lite = sI, TI
    }
  },
  56589: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    var WI = sI(56577);

    function QI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sI = RI.compare,
        QI = RI.lodMinClamp ?? 0,
        TI = RI.lodMaxClamp ?? 32,
        eI = void 0 !== sI || 0 !== QI || 32 !== TI ? `${sI??""}:${QI}:${TI}` : "";
      return (0, WI.b)(II, RI, eI)
    }
  },
  56572: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = null;

    function QI(II) {
      const RI = WI ??= new WeakMap;
      RI.set(II, (RI.get(II) ?? 0) + 1)
    }

    function TI(II) {
      QI(II.texture)
    }
  },
  56577: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = null,
      QI = "nearest",
      TI = "clamp-to-edge",
      eI = {
        minFilter: QI,
        magFilter: QI,
        mipmapFilter: QI,
        addressModeU: TI,
        addressModeV: TI,
        addressModeW: TI,
        maxAnisotropy: 1
      };

    function gI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const QI = II._device,
        TI = WI ??= new WeakMap;
      let gI = TI.get(QI);
      gI || TI.set(QI, gI = new Map);
      let MI = sI;
      for (const WI in eI) {
        const II = WI;
        MI += `:${RI[II]??eI[II]}`
      }
      let OI = gI.get(MI);
      return OI || gI.set(MI, OI = QI.createSampler(RI)), OI
    }
  },
  56620: (II, RI, sI) => {
    sI.d(RI, {
      d: () => mI,
      e: () => BI
    });
    var WI = sI(56608),
      QI = sI(56600);

    function TI(II, RI) {
      RI._passes.length = 0, II._currentProcessedTask = RI;
      try {
        RI.record()
      } finally {
        II._currentProcessedTask = null
      }
    }
    var eI = sI(56629);

    function gI(II) {
      const RI = II.worldMatrixVersion;
      if (II._viewVer === RI) return II._viewCache;
      const sI = II._viewCache,
        WI = II.worldMatrix,
        QI = II._useFloatingOrigin,
        TI = QI ? 0 : WI[12],
        eI = QI ? 0 : WI[13],
        gI = QI ? 0 : WI[14];
      return sI[0] = WI[0], sI[1] = WI[4], sI[2] = WI[8], sI[3] = 0, sI[4] = WI[1], sI[5] = WI[5], sI[6] = WI[9], sI[7] = 0, sI[8] = WI[2], sI[9] = WI[6], sI[10] = WI[10], sI[11] = 0, sI[12] = -(WI[0] * TI + WI[1] * eI + WI[2] * gI), sI[13] = -(WI[4] * TI + WI[5] * eI + WI[6] * gI), sI[14] = -(WI[8] * TI + WI[9] * eI + WI[10] * gI), sI[15] = 1, II._viewVer = RI, sI
    }
    var MI = null;

    function OI(II) {
      return II._projFov === II.fov && II._projNear === II.nearPlane && II._projFar === II.farPlane || (II._projFov = II.fov, II._projNear = II.nearPlane, II._projFar = II.farPlane, II._projRev = (II._projRev ?? 0) + 1), II.worldMatrixVersion + (II._projRev ?? 0)
    }

    function lI(II, RI) {
      const sI = OI(II);
      if (II._projVer === sI && II._projAspect === RI) return II._projCache;
      const WI = II._projCache;
      return null !== MI && II.ortho ? MI(II, RI, WI) : function(II, RI, sI, WI, QI) {
        const TI = 1 / Math.tan(.5 * RI),
          eI = QI - WI;
        II[0] = TI / sI, II[5] = TI, II[10] = -WI / eI, II[11] = 1, II[14] = QI * WI / eI
      }(WI, II.fov, RI, II.nearPlane, II.farPlane), II._projVer = sI, II._projAspect = RI, WI
    }
    var AI = sI(56566);

    function cI(II, RI, sI) {
      return II._device.createBuffer({
        label: sI,
        size: (WI = RI, QI = 16, Math.ceil(WI / QI) * QI),
        usage: AI.b.UNIFORM | AI.b.COPY_DST
      });
      var WI, QI
    }
    var zI = sI(56615),
      JI = null;

    function qI(II) {
      const RI = II._device,
        sI = JI ??= new WeakMap;
      let WI = sI.get(RI);
      return WI || (WI = RI.createBindGroupLayout({
        label: "Uq",
        entries: [{
          binding: 0,
          visibility: AI.c.VERTEX | AI.c.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: AI.c.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), sI.set(RI, WI)), WI
    }

    function XI(II, RI, sI) {
      const WI = II._device,
        QI = cI(II, RI.byteLength, sI);
      try {
        WI.queue.writeBuffer(QI, 0, RI.buffer, RI.byteOffset, RI.byteLength)
      } catch (TI) {
        throw QI.destroy(), TI
      }
      return QI
    }
    var wI = sI(56635),
      EI = new eI.g(1),
      kI = new eI.b(EI.buffer);

    function bI(II) {
      let RI = 0;
      for (const sI of II) RI += sI._lightVersion ?? 0;
      return RI
    }

    function xI(II, RI) {
      II.fill(0);
      let sI = 0;
      for (const WI of RI) {
        if (sI >= wI.b) break;
        WI._writeLightUbo && (WI._writeLightUbo(II, 4 + 16 * sI), sI++)
      }
      EI[0] = sI, II[0] = kI[0]
    }

    function SI(II, RI) {
      let sI = RI._lightGpuState;
      const WI = 16 + 16 * wI.b * 4;
      if (sI && sI._byteSize === WI) return sI;
      const QI = !sI;
      sI?._buffer.destroy();
      const TI = new eI.b(WI / 4);
      return xI(TI, RI.lights), II._applyLightFoOffset?.(TI, RI), sI = {
        _buffer: XI(II, TI),
        _scratch: TI,
        o_: bI(RI.lights) + (II._lightFoVersion?.(RI) ?? 0),
        _listVersion: RI._lightListVersion ?? 0,
        _lightCount: RI.lights.length,
        _byteSize: WI
      }, RI._lightGpuState = sI, QI && RI._disposables.push((() => {
        RI._lightGpuState?._buffer.destroy(), RI._lightGpuState = void 0
      })), sI
    }

    function HI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const QI = RI;
      if (0 === WI && 16 === QI.length) return void II.set(QI, sI);
      const TI = WI,
        eI = sI;
      II[eI + 0] = QI[TI + 0], II[eI + 1] = QI[TI + 1], II[eI + 2] = QI[TI + 2], II[eI + 3] = QI[TI + 3], II[eI + 4] = QI[TI + 4], II[eI + 5] = QI[TI + 5], II[eI + 6] = QI[TI + 6], II[eI + 7] = QI[TI + 7], II[eI + 8] = QI[TI + 8], II[eI + 9] = QI[TI + 9], II[eI + 10] = QI[TI + 10], II[eI + 11] = QI[TI + 11], II[eI + 12] = QI[TI + 12], II[eI + 13] = QI[TI + 13], II[eI + 14] = QI[TI + 14], II[eI + 15] = QI[TI + 15]
    }

    function pI(II, RI, sI, WI, QI) {
      II.fill(0);
      const TI = function(II, RI) {
          const sI = OI(II);
          if (II._vpVer === sI && II._vpAspect === RI) return II._vpCache;
          const WI = II._vpCache;
          return function(II, RI, sI, WI, QI, TI) {
            const eI = sI[WI],
              gI = sI[WI + 1],
              MI = sI[WI + 2],
              OI = sI[WI + 3],
              lI = sI[WI + 4],
              AI = sI[WI + 5],
              cI = sI[WI + 6],
              zI = sI[WI + 7],
              JI = sI[WI + 8],
              qI = sI[WI + 9],
              XI = sI[WI + 10],
              wI = sI[WI + 11],
              EI = sI[WI + 12],
              kI = sI[WI + 13],
              bI = sI[WI + 14],
              xI = sI[WI + 15];
            let SI = QI[TI],
              HI = QI[TI + 1],
              pI = QI[TI + 2],
              vI = QI[TI + 3];
            II[RI] = eI * SI + lI * HI + JI * pI + EI * vI, II[RI + 1] = gI * SI + AI * HI + qI * pI + kI * vI, II[RI + 2] = MI * SI + cI * HI + XI * pI + bI * vI, II[RI + 3] = OI * SI + zI * HI + wI * pI + xI * vI, SI = QI[TI + 4], HI = QI[TI + 5], pI = QI[TI + 6], vI = QI[TI + 7], II[RI + 4] = eI * SI + lI * HI + JI * pI + EI * vI, II[RI + 5] = gI * SI + AI * HI + qI * pI + kI * vI, II[RI + 6] = MI * SI + cI * HI + XI * pI + bI * vI, II[RI + 7] = OI * SI + zI * HI + wI * pI + xI * vI, SI = QI[TI + 8], HI = QI[TI + 9], pI = QI[TI + 10], vI = QI[TI + 11], II[RI + 8] = eI * SI + lI * HI + JI * pI + EI * vI, II[RI + 9] = gI * SI + AI * HI + qI * pI + kI * vI, II[RI + 10] = MI * SI + cI * HI + XI * pI + bI * vI, II[RI + 11] = OI * SI + zI * HI + wI * pI + xI * vI, SI = QI[TI + 12], HI = QI[TI + 13], pI = QI[TI + 14], vI = QI[TI + 15], II[RI + 12] = eI * SI + lI * HI + JI * pI + EI * vI, II[RI + 13] = gI * SI + AI * HI + qI * pI + kI * vI, II[RI + 14] = MI * SI + cI * HI + XI * pI + bI * vI, II[RI + 15] = OI * SI + zI * HI + wI * pI + xI * vI
          }(WI, 0, lI(II, RI), 0, gI(II), 0), II._vpVer = sI, II._vpAspect = RI, WI
        }(WI, QI),
        eI = gI(WI),
        MI = WI.worldMatrix;
      HI(II, TI, 0), HI(II, eI, 16), RI.useFloatingOrigin ? (II[32] = 0, II[33] = 0, II[34] = 0) : (II[32] = MI[12], II[33] = MI[13], II[34] = MI[14]), II[87] = RI.canvas.width;
      const AI = sI.imageProcessing;
      II[76] = AI.exposure, II[77] = AI.contrast, II[78] = sI._envTextures?.lodGenerationScale ?? .8, II[79] = +AI.toneMappingEnabled, II[37] = RI.canvas.height
    }

    function vI(II, RI) {
      return {
        _renderables: II,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: RI
      }
    }

    function KI(II, RI, sI) {
      II.clr ??= !0;
      const QI = II.rt._descriptor,
        TI = II.depth?._descriptor,
        MI = {
          _colorFormat: QI.format,
          _depthStencilFormat: TI?.dFormat ?? QI.dFormat,
          _depthCompare: QI.depthCompare ?? TI?.depthCompare,
          _sampleCount: QI.samples
        },
        lI = {
          loadOp: "clear",
          storeOp: "store"
        },
        AI = {
          ...vI([], -1),
          name: II.name,
          _config: II,
          _ownsTargets: !II.sharedRt,
          engine: RI,
          Uq: sI,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [lI]
          },
          _colorAttachment: lI,
          _sceneUBO: cI(RI, 368),
          _suData: new eI.b(92),
          _sceneUboCacheKey: [],
          _targetSignature: MI,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (AI._disposed) throw new Error("RenderTask has been disposed.");
            AI._recordExplicit ? AI._recordExplicit(AI, !0) : jI(AI, !1 !== II.autoMirror ? sI._renderables.slice() : AI._renderables, !0)
          },
          execute: () => function(II, RI, sI) {
            if (!1 === II.enabled) return 0;
            const WI = II.Uq;
            ! function(II, RI, sI) {
              const WI = II.Uq;
              !1 !== II._config.autoMirror && II._lastVersion !== WI._renderableVersion && jI(II, WI._renderables.slice());
              ZI(II, RI);
              const QI = II._updateContext,
                TI = II._config.cam ?? WI.camera;
              sI._colorFormat && (II._config._skipClusteredLights || WI._clusteredLightUpdater?.(TI, QI.targetWidth, QI.targetHeight), function(II, RI) {
                const sI = SI(II, RI),
                  WI = bI(RI.lights) + (II._lightFoVersion?.(RI) ?? 0),
                  QI = RI._lightListVersion ?? 0;
                WI === sI.o_ && QI === sI._listVersion && RI.lights.length === sI._lightCount || (sI.o_ = WI, sI._listVersion = QI, sI._lightCount = RI.lights.length, xI(sI._scratch, RI.lights), II._applyLightFoOffset?.(sI._scratch, RI), II._device.queue.writeBuffer(sI._buffer, 0, sI._scratch)), sI._buffer
              }(RI, WI));
              (function(II, RI, sI, WI) {
                if (!WI) return;
                const QI = WI.viewport,
                  TI = II._config.rt,
                  eI = (II._config.cs ? RI.canvas.width / RI.canvas.height : TI._width / TI._height) * (QI ? QI.width / QI.height : 1),
                  gI = sI.fog,
                  MI = sI.imageProcessing,
                  lI = OI(WI),
                  AI = sI._envTextures,
                  cI = II._sceneUboCacheKey;
                if (cI[0] === WI && cI[1] === gI && cI[2] === lI && cI[3] === eI && cI[4] === MI.exposure && cI[5] === MI.contrast && cI[6] === AI) return;
                cI[0] = WI, cI[1] = gI, cI[2] = lI, cI[3] = eI, cI[4] = MI.exposure, cI[5] = MI.contrast, cI[6] = AI;
                const zI = II._suData;
                pI(zI, RI, sI, WI, eI);
                const JI = sI._sceneUboContributors;
                if (JI)
                  for (const OI of JI) OI(zI, sI);
                RI._device.queue.writeBuffer(II._sceneUBO, 0, zI)
              })(II, RI, WI, TI), QI.gRI = TI, II._batchState?._reset(), LI(II._opaqueBindings, QI), LI(II._directBindings, QI), LI(II._transparentBindings, QI), II._batchState?._flush(RI),
                function(II, RI) {
                  const sI = II._transparentBindings;
                  if (sI.length <= 1 || !RI) return;
                  const WI = gI(RI);
                  for (const QI of sI) {
                    const II = QI.renderable._worldCenter;
                    QI._sortDistance = II ? II[0] * WI[2] + II[1] * WI[6] + II[2] * WI[10] + WI[14] : 0
                  }
                  sI.sort(rI)
                }(II, TI)
            }(II, RI, sI);
            const QI = II._colorAttachment,
              TI = II._config;
            TI.rt._colorView && (TI.rt === WI.surface.scRT && (QI.view = TI.rt._colorView), QI.resolveTarget = TI.rst?._colorView ?? void 0, QI.clearValue = TI.clrColor ?? WI.clearColor, QI.loadOp = TI.clr ? "clear" : "load");
            if (II._executeWithTransmission) return II._executeWithTransmission(sI._sampleCount);
            const eI = RI._currentEncoder.beginRenderPass(II._renderPassDescriptor),
              MI = nI(II, eI);
            return eI.end(), MI
          }(AI, RI, MI),
          dispose() {
            if (AI._disposed) return;
            AI._disposed = !0;
            const RI = AI._pendingMeshes;
            RI && (RI.length = 0);
            for (const II of AI._renderables) AI._retireRenderable?.(AI.engine, II);
            AI._passes.length = AI._opaqueBindings.length = AI._directBindings.length = 0, AI._transparentBindings.length = AI._renderables.length = AI._ob.length = 0, AI._ownsTargets && ((0, WI.f)(II.rt), (0, WI.f)(II.rst)), II.depth?._eager || (0, WI.f)(II.depth);
            const sI = AI._sceneUBO;
            (0, zI.h)(AI.engine, (() => sI.destroy())), AI._batchState?._release(AI.engine), AI._batchState = void 0
          }
        };
      return AI
    }

    function rI(II, RI) {
      return RI._sortDistance - II._sortDistance || II.renderable.order - RI.renderable.order
    }

    function dI(II, RI) {
      return II.renderable.order - RI.renderable.order
    }

    function jI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II._renderables,
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        QI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        TI = arguments.length > 4 ? arguments[4] : void 0;
      const eI = II._config,
        gI = eI.rt,
        MI = II._batchState,
        OI = vI(RI, II.Uq._renderableVersion);
      if (sI) {
        const RI = (RI, sI) => {
          RI && (sI || II._ownsTargets || RI._eager) && (0, WI.e)(RI, II.engine)
        };
        RI(gI), gI._descriptor.samples > 1 && RI(eI.rst), RI(eI.depth, !0)
      }
      const {
        _opaqueBindings: lI,
        _directBindings: AI,
        _transparentBindings: cI
      } = OI;
      try {
        for (const sI of RI) {
          const RI = sI.bind(II.engine, II._targetSignature);
          OI._batchState = II._targetSignature._collectBatches?.(OI._batchState, RI), sI.isTransparent || sI._transmissive ? cI.push(RI) : sI._direct ? AI.push(RI) : lI.push(RI)
        }
        lI.sort(dI), AI.sort(dI), sI && ZI(II, II.engine, !1)
      } catch (zI) {
        throw OI._batchState?._release(void 0, TI ?? [MI]), zI
      }
      return sI && (! function(II, RI) {
        const sI = II._config,
          WI = II._colorAttachment;
        WI.view = RI._colorView, II._renderPassDescriptor.colorAttachments = RI._colorView ? [WI] : [];
        const QI = sI.depth ?? RI,
          TI = QI._depthView;
        let eI;
        if (TI) {
          const II = QI._descriptor,
            RI = (sI.depth ? QI._eager : !1 === sI.depthClear) ? "load" : "clear";
          eI = {
            view: TI,
            depthClearValue: II.depthClearValue ?? 0,
            depthLoadOp: RI,
            depthStoreOp: "store"
          }, II.dFormat?.includes("stencil") && (eI.stencilClearValue = 0, eI.stencilLoadOp = RI, eI.stencilStoreOp = "store")
        }
        II._renderPassDescriptor.depthStencilAttachment = eI
      }(II, gI), II._updateContext.targetWidth = gI._width, II._updateContext.targetHeight = gI._height), QI && (Object.assign(II, OI), MI?._release(II.engine, [OI._batchState])), OI
    }

    function nI(II, RI) {
      const sI = II.engine,
        WI = II._config,
        TI = WI.rt,
        eI = II.Uq,
        gI = II._opaqueBindings,
        MI = II._ob,
        OI = II._sceneBG;
      if (function(II, RI, sI, WI) {
          const QI = RI?.viewport;
          if (!QI) return;
          const TI = Math.floor(QI.x * sI),
            eI = Math.floor((1 - QI.y - QI.height) * WI),
            gI = Math.ceil((QI.x + QI.width) * sI) - TI,
            MI = Math.ceil((1 - QI.y) * WI) - eI;
          II.setViewport(TI, eI, gI, MI, 0, 1), II.setScissorRect(TI, eI, gI, MI)
        }(RI, WI.cam ?? eI.camera, TI._width, TI._height), RI.setBindGroup(0, OI), II._lastVis !== QI.d || !MI.length) {
        const RI = TI._descriptor,
          WI = sI._device.createRenderBundleEncoder({
            colorFormats: RI.format ? [RI.format] : [],
            depthStencilFormat: II._targetSignature._depthStencilFormat,
            sampleCount: RI.samples
          });
        WI.setBindGroup(0, OI), CI(WI, gI, sI), MI[0] = WI.finish(), II._lastVis = QI.d
      }
      let lI = gI.length;
      return RI.executeBundles(MI), RI.setBindGroup(0, OI), lI += CI(RI, II._directBindings, sI), lI += CI(RI, II._transparentBindings, sI), lI
    }

    function ZI(II, RI) {
      let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const WI = SI(RI, II.Uq)._buffer;
      if (WI === II._lightsUBO) return;
      const QI = RI._device.createBindGroup({
        layout: qI(RI),
        entries: [{
          binding: 0,
          resource: {
            buffer: II._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: WI
          }
        }]
      });
      II._lightsUBO = WI, II._sceneBG = QI, sI && (II._ob = [])
    }

    function LI(II, RI) {
      for (const sI of II) sI.update?.(RI)
    }

    function CI(II, RI, sI) {
      let WI = null,
        QI = 0;
      for (const TI of RI) {
        const RI = TI.renderable.mesh;
        RI && !1 === RI.visible || (TI.pipeline !== WI && (II.setPipeline(TI.pipeline), WI = TI.pipeline), QI += TI.draw(II, sI))
      }
      return QI
    }

    function FI(II) {
      const RI = II._materialSwapQueue;
      if (!RI[0] || II._runtimeBuilds?.w) return;
      let WI, QI, TI;
      const eI = II._renderables;
      for (const sI of RI) {
        const RI = sI.material;
        if (!RI) continue;
        const gI = sI._runtimeThinBuild;
        if (gI) {
          QI = gI(II, sI, QI);
          continue
        }
        const MI = II._groups.get(RI._buildGroup),
          OI = MI?.r;
        if (!OI) {
          (TI ??= []).push(sI);
          continue
        }
        if (MI._w?.(sI)) {
          (TI ??= []).push([sI, RI]);
          continue
        }
        const lI = II._meshDisposables.get(sI);
        lI && (II._meshDisposables.delete(sI), (0, zI.h)(II.surface.engine, (() => lI.forEach((II => II())))));
        const AI = MI.o;
        let cI;
        for (let II = eI.length; II--;) eI[II].mesh === sI && (cI = eI.splice(II, 1)[0]);
        RI._csmGen = -~RI._csmGen;
        const JI = OI(II, sI);
        if (AI) {
          const II = AI.indexOf(cI);
          II < 0 ? AI.push(JI) : AI[II] = JI
        }
        WI = eI.push(JI)
      }
      if (WI && (eI.sort(((II, RI) => II.order - RI.order)), II._renderableVersion++, II._materialEpoch++), RI.length = 0, !TI) return QI;
      const gI = TI;
      return sI.e(716).then((() => sI(67209))).then((RI => {
        let {
          C: sI
        } = RI;
        return sI(II, gI, QI)
      }), (RI => {
        const sI = II._runtimeBuilds;
        sI ? sI._x(RI) : console.error(RI)
      }))
    }
    var iI = null;

    function mI(II, RI) {
      const sI = II.engine,
        QI = {
          _kind: "Uq",
          surface: II,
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
            sI.useFloatingOrigin && QI.camera && !QI.camera._useFloatingOrigin && (QI.camera._useFloatingOrigin = !0, QI.camera._viewVer = -1, QI.camera._vpVer = -1);
            const II = QI.fixedDeltaMs > 0 ? QI.fixedDeltaMs : sI._currentDelta,
              RI = sI._currentEncoder;
            let WI = 0;
            for (const sI of QI._beforeRender) sI(II);
            QI._materialSwapQueue.length && FI(QI);
            for (const TI of QI._prePasses) WI += TI.execute(RI, sI);
            for (const TI of QI._uniformUpdaters) TI.update(sI);
            QI._drawCallsPre = WI
          },
          _record: () => QI._frameGraph.execute(),
          _resize() {
            QI._frameGraph.build()
          }
        },
        eI = function() {
          const II = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let RI = 0; RI < II._tasks.length; RI++) TI(II, II._tasks[RI]);
              for (const RI of II._tasks)
                for (const II of RI._passes) II._initialize()
            },
            execute() {
              let RI = 0;
              for (const sI of II._tasks)
                if (!1 !== sI.executionEnabled)
                  if (sI.execute) RI += sI.execute();
                  else
                    for (const II of sI._passes) RI += II._execute();
              return RI
            },
            dispose() {
              for (const RI of II._tasks) RI.dispose();
              II._tasks.length = 0, II._currentProcessedTask = null
            }
          };
          return II
        }();
      if (QI._frameGraph = eI, !1 !== RI?.defaultRenderTask) {
        const RI = II.msaaSamples > 1,
          TI = RI ? (0, WI.c)({
            lbl: "scene-color",
            format: II.format,
            dFormat: "depth24plus-stencil8",
            samples: II.msaaSamples,
            size: II
          }) : II.scRT,
          gI = RI ? void 0 : (0, WI.c)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: II
          });
        ! function(II, RI) {
          II._tasks.push(RI)
        }(eI, KI({
          name: "Uq",
          rt: TI,
          rst: RI ? II.scRT : void 0,
          depth: gI
        }, sI, QI))
      }
      return QI._disposables.push((() => eI.dispose())), QI
    }
    async function VI(II) {
      const RI = II;
      for (RI._built || (RI._materialSwapQueue.length = 0); RI._deferredBuilders.length;) {
        const II = RI._deferredBuilders.splice(0);
        await Promise.all(II.map((II => II())))
      }
      await FI(RI), iI?.get(RI)?.() || (RI._runtimeBuilds?._e(), RI._renderableVersion++, RI._built = !0), await (RI._rebuildHook?.(RI))
    }
    var DI = null;
    async function BI(II) {
      const RI = II,
        WI = RI.surface;
      (0, QI.i)(WI, RI) || (await VI(II), RI._renderables.sort(tI), await Promise.all(RI._frameGraph._tasks.map((II => II._preload?.()))), DI && await DI(RI), RI._frameGraph.build(), WI._renderingContexts[0] && (await sI.e(714).then((() => sI(67194)))).configureSwapchainOverlayScene(WI, RI), iI?.get(RI)?.() || (0, QI.m)(WI, RI))
    }
    var tI = (II, RI) => II.order - RI.order
  },
  56598: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI,
      h: () => lI
    });
    var WI = sI(56562),
      QI = sI(56566),
      TI = sI(56572),
      eI = sI(56577),
      gI = sI(56584),
      MI = sI(56586);

    function OI(II, RI, sI) {
      let gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (RI < 1 || sI < 1) && (0, WI.b)(676, RI, sI);
      const OI = II._device,
        lI = gI.mipMaps ?? !1,
        AI = gI.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        cI = lI ? (0, MI.c)(RI, sI) : 1,
        zI = OI.createTexture({
          size: {
            width: RI,
            height: sI
          },
          format: AI,
          mipLevelCount: cI,
          usage: QI.e.TEXTURE_BINDING | QI.e.COPY_DST | QI.e.RENDER_ATTACHMENT
        }),
        JI = {
          addressModeU: gI.addressModeU ?? "clamp-to-edge",
          addressModeV: gI.addressModeV ?? "clamp-to-edge",
          minFilter: gI.minFilter ?? "linear",
          magFilter: gI.magFilter ?? "linear",
          mipmapFilter: lI ? "linear" : "nearest"
        },
        qI = (0, eI.b)(II, JI),
        XI = {
          texture: zI,
          view: zI.createView(),
          sampler: qI,
          width: RI,
          height: sI
        };
      return (0, TI.d)(XI), II._dlr && II._dlr.t(XI, {
        kind: "dynamic",
        width: RI,
        height: sI,
        format: AI,
        levels: cI,
        samplerDesc: JI,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), XI
    }

    function lI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const QI = WI.invertY ?? !0,
        TI = WI.premultiplyAlpha ?? !1;
      II._device.queue.copyExternalImageToTexture({
        source: sI,
        flipY: QI
      }, {
        texture: RI.texture,
        premultipliedAlpha: TI
      }, [RI.width, RI.height]);
      const eI = RI._recoverySource;
      eI && "dynamic" === eI.kind && (eI.source = sI, eI.flipY = QI, eI.premultipliedAlpha = TI), RI.texture.mipLevelCount > 1 && (0, gI.generateMipmaps)(II, RI.texture)
    }
  },
  56591: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI
    });
    var WI = sI(56562),
      QI = sI(56566),
      TI = sI(56572),
      eI = sI(56577),
      gI = sI(56586);
    async function MI(II, RI) {
      let MI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [OI, lI] = function(II) {
        const RI = II,
          sI = [
            [RI.displayWidth, RI.displayHeight],
            [RI.videoWidth, RI.videoHeight],
            [RI.naturalWidth, RI.naturalHeight],
            [RI.width, RI.height]
          ];
        for (const [WI, QI] of sI)
          if (void 0 !== WI && void 0 !== QI && Number.isInteger(WI) && Number.isInteger(QI) && WI > 0 && QI > 0) return [WI, QI];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(RI), [AI, cI] = function(II, RI, sI) {
        if (void 0 === sI) return [II, RI];
        if (!Number.isInteger(sI) || sI < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${sI})`);
        if (Math.max(II, RI) <= sI) return [II, RI];
        const WI = sI / Math.max(II, RI);
        return II >= RI ? [sI, Math.max(1, Math.round(RI * WI))] : [Math.max(1, Math.round(II * WI)), sI]
      }(OI, lI, MI.maxDimension), zI = MI.mipMaps ?? !0, JI = MI.premultiplyAlpha ?? !1;
      let qI = RI,
        XI = null;
      const wI = {
        texture: null
      };
      try {
        AI === OI && cI === lI || (XI = await createImageBitmap(RI, {
          resizeWidth: AI,
          resizeHeight: cI,
          resizeQuality: "high",
          premultiplyAlpha: JI ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), qI = XI);
        const EI = II._device,
          kI = MI.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          bI = zI ? (0, gI.c)(AI, cI) : 1,
          xI = bI > 1 ? (await Promise.resolve().then((() => sI(56584)))).generateMipmaps : null,
          SI = {
            addressModeU: MI.addressModeU ?? "repeat",
            addressModeV: MI.addressModeV ?? "repeat",
            minFilter: MI.minFilter ?? "linear",
            magFilter: MI.magFilter ?? "linear",
            mipmapFilter: zI ? "linear" : "nearest"
          };
        SI.maxAnisotropy = "linear" === SI.minFilter && "linear" === SI.magFilter && "linear" === SI.mipmapFilter ? 4 : 1;
        const HI = MI.invertY ?? !0,
          pI = async RI => {
            let sI;
            EI.pushErrorScope("validation"), EI.pushErrorScope("out-of-memory");
            let TI = null;
            try {
              const sI = wI.texture = EI.createTexture({
                size: {
                  width: AI,
                  height: cI
                },
                format: kI,
                mipLevelCount: bI,
                usage: QI.e.TEXTURE_BINDING | QI.e.COPY_DST | QI.e.RENDER_ATTACHMENT
              });
              EI.queue.copyExternalImageToTexture({
                source: RI,
                flipY: HI
              }, {
                texture: sI,
                premultipliedAlpha: JI
              }, {
                width: AI,
                height: cI
              }), xI && xI(II, sI), TI = (0, eI.b)(II, SI)
            } catch (zI) {
              sI = zI
            }
            const [gI, MI] = await Promise.all([EI.popErrorScope(), EI.popErrorScope()]);
            if (sI) throw sI;
            const OI = MI ?? gI;
            if (OI) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${OI.message}`, {
              cause: OI
            });
            const lI = wI.texture;
            return lI && TI || (0, WI.b)(677), {
              texture: lI,
              view: lI.createView(),
              sampler: TI,
              width: AI,
              height: cI
            }
          }, vI = await (II._dlr?.x(qI, AI, cI, kI, bI, SI, HI, JI, pI)) ?? await pI(qI);
        return (0, TI.d)(vI), vI
      } catch (EI) {
        throw wI.texture?.destroy(), EI
      } finally {
        XI?.close()
      }
    }
  },
  56584: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      generateMipmaps: () => zI,
      recordMipmaps: () => JI
    });
    var WI = sI(56566),
      QI = sI(56577),
      TI = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var eI = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      gI = null,
      MI = null,
      OI = null,
      lI = null,
      AI = null;

    function cI(II) {
      const RI = II._device;
      RI !== AI && (gI?.clear(), gI = null, MI = null, OI = null, lI = null, AI = null, AI = RI), MI ??= RI.createShaderModule({
        code: eI
      }), OI ??= function(II) {
        return (0, QI.b)(II, TI)
      }(II), lI ??= RI.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: WI.c.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: WI.c.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function zI(II, RI, sI) {
      const WI = II._device,
        QI = WI.createCommandEncoder();
      JI(II, RI, QI, sI), WI.queue.submit([QI.finish()])
    }

    function JI(II, RI, sI, WI) {
      if (RI.mipLevelCount <= 1) return;
      const QI = II._device,
        TI = function(II, RI) {
          const sI = II._device;
          cI(II), gI ??= new Map;
          let WI = gI.get(RI);
          return WI || (WI = sI.createRenderPipeline({
            layout: sI.createPipelineLayout({
              bindGroupLayouts: [lI]
            }),
            vertex: {
              module: MI,
              entryPoint: "vs"
            },
            fragment: {
              module: MI,
              entryPoint: "fs",
              targets: [{
                format: RI
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), gI.set(RI, WI)), WI
        }(II, RI.format),
        eI = null != WI ? {
          dimension: "2d",
          baseArrayLayer: WI,
          arrayLayerCount: 1
        } : {};
      for (let gI = 1; gI < RI.mipLevelCount; gI++) {
        const II = RI.createView({
            baseMipLevel: gI - 1,
            mipLevelCount: 1,
            ...eI
          }),
          WI = RI.createView({
            baseMipLevel: gI,
            mipLevelCount: 1,
            ...eI
          }),
          MI = QI.createBindGroup({
            layout: lI,
            entries: [{
              binding: 0,
              resource: II
            }, {
              binding: 1,
              resource: OI
            }]
          }),
          AI = sI.beginRenderPass({
            colorAttachments: [{
              view: WI,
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
        AI.setPipeline(TI), AI.setBindGroup(0, MI), AI.draw(3), AI.end()
      }
    }
  },
  56586: (II, RI, sI) => {
    function WI(II, RI) {
      return Math.floor(Math.log2(Math.max(II, RI))) + 1
    }
    sI.d(RI, {
      c: () => WI
    })
  },
  56556: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI,
      g: () => lI
    });
    var WI = sI(56562),
      QI = sI(56566),
      TI = sI(56572),
      eI = sI(56577),
      gI = sI(56584),
      MI = sI(56586);

    function OI(II, RI, sI, gI) {
      let OI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (RI < 1 || sI < 1 || gI < 1) && (0, WI.b)(722, RI, sI, gI);
      const lI = II._device,
        AI = OI.mipMaps ?? !0,
        cI = OI.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        zI = lI.createTexture({
          size: {
            width: RI,
            height: sI,
            depthOrArrayLayers: gI
          },
          dimension: "2d",
          format: cI,
          mipLevelCount: AI ? (0, MI.c)(RI, sI) : 1,
          usage: QI.e.TEXTURE_BINDING | QI.e.COPY_DST | QI.e.RENDER_ATTACHMENT
        }),
        JI = (0, eI.b)(II, {
          addressModeU: OI.addressModeU ?? "repeat",
          addressModeV: OI.addressModeV ?? "repeat",
          minFilter: OI.minFilter ?? "linear",
          magFilter: OI.magFilter ?? "linear",
          mipmapFilter: AI ? "linear" : "nearest"
        }),
        qI = {
          texture: zI,
          view: zI.createView({
            dimension: "2d-array"
          }),
          sampler: JI,
          width: RI,
          height: sI,
          layers: gI
        };
      return (0, TI.d)(qI), qI
    }

    function lI(II, RI, sI, QI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (sI < 0 || sI >= RI.layers || (0 | sI) !== sI) && (0, WI.b)(723, RI.layers, sI);
      const eI = TI.invertY ?? !0,
        MI = TI.premultiplyAlpha ?? !1;
      II._device.queue.copyExternalImageToTexture({
        source: QI,
        flipY: eI
      }, {
        texture: RI.texture,
        origin: [0, 0, sI],
        premultipliedAlpha: MI
      }, [RI.width, RI.height, 1]), RI.texture.mipLevelCount > 1 && (0, gI.generateMipmaps)(II, RI.texture, sI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);