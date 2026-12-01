export const id = 639;
export const ids = [639];
export const modules = {
  55125: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(55116),
      oF = pF(55133);

    function vF(FF) {
      (0, oF.c)(FF), (0, HF.o)(FF);
      const jF = FF._surfaces;
      for (const pF of jF) pF._renderingContexts.length = 0, pF._ro?.disconnect(), pF._context.unconfigure();
      jF.length = 0;
      try {
        FF._disposeManagedResources?.(), FF._disposeStorageBuffers?.()
      } finally {
        FF._device.destroy()
      }
    }
  },
  55116: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF,
      c: () => yF,
      e: () => iF,
      f: () => lF,
      h: () => DF,
      l: () => JF,
      o: () => RF
    });
    var HF = pF(55057);
    var oF = "Babylon Lite v1.32.0",
      vF = pF(55119);

    function WF(FF) {
      return "clientWidth" in FF
    }
    var tF = 1;

    function KF(FF, jF, pF) {
      const KF = jF.getContext("webgpu");
      KF || (0, HF.b)(54), WF(jF) && jF.setAttribute("data-engine", oF);
      const zF = pF?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        CF = pF?.srgb ? (qF = zF).endsWith("-srgb") ? qF : `${qF}-srgb` : zF;
      var qF;
      const gF = pF?.alphaMode ?? "opaque";
      KF.configure({
        device: FF._device,
        format: zF,
        alphaMode: gF,
        viewFormats: [CF]
      });
      const iF = 1 === pF?.msaaSamples ? 1 : 4,
        lF = (0, vF.b)({
          lbl: "swapchain",
          format: CF,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return lF._eager = !0, {
        engine: FF,
        canvas: jF,
        format: CF,
        msaaSamples: iF,
        scRT: lF,
        maxDevicePixelRatio: pF?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: tF++,
        _context: KF,
        _configureFormat: zF,
        _alphaMode: gF,
        _renderingContexts: []
      }
    }

    function zF(FF) {
      const jF = FF._context.getCurrentTexture(),
        pF = FF.scRT;
      pF._colorTexture = jF, pF._colorView = jF.createView({
        format: FF.format
      }), pF._width = jF.width, pF._height = jF.height
    }

    function CF(FF) {
      const jF = FF.canvas;
      if (!WF(jF)) return;
      const pF = FF._w ?? jF.clientWidth,
        HF = FF._h ?? jF.clientHeight;
      if (!(pF > 0 && HF > 0)) return;
      const oF = Math.min(globalThis.devicePixelRatio || 1, FF.maxDevicePixelRatio);
      qF(FF, pF * oF | 0, HF * oF | 0)
    }

    function qF(FF, jF, pF) {
      const HF = FF.canvas,
        oF = 0 | jF,
        vF = 0 | pF;
      if (oF > 0 && vF > 0 && (oF !== HF.width || vF !== HF.height)) {
        HF.width = oF, HF.height = vF, FF.scRT._width = oF, FF.scRT._height = vF;
        for (const jF of FF._renderingContexts) jF._resize?.()
      }
    }
    var gF = 0;

    function iF(FF, jF) {
      return -1 !== FF._renderingContexts.indexOf(jF)
    }

    function lF(FF, jF) {
      return -1 === FF._renderingContexts.indexOf(jF) && (FF._renderingContexts.push(jF), !0)
    }
    var sF = null;
    var ZF = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function yF(FF, jF) {
      const vF = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...sF ? sF() : {}
      });
      vF || (0, HF.b)(47);
      const WF = sF?.deviceFeatures?.(vF, jF) ?? function(FF) {
          return ZF.filter((jF => FF.features.has(jF)))
        }(vF),
        tF = await vF.requestDevice({
          requiredFeatures: WF,
          requiredLimits: jF?.requiredLimits
        });
      console.log(`${oF} - WebGPU engine`);
      const qF = !!jF?.useHighPrecisionMatrix,
        gF = !!jF?.useFloatingOrigin;
      if (gF && !qF && (0, HF.b)(48), qF) {
        const {
          allocateF64Mat4: FF
        } = await pF.e(690).then((() => pF(65804)));
        0
      }
      let iF, lF, yF, JF;
      if (gF) {
        const [{
          wrapRenderableForFO: FF,
          lightFoVersion: jF,
          applyLightFoOffset: HF
        }, {
          makePackMeshWorld: oF
        }] = await Promise.all([pF.e(691).then((() => pF(65808))), pF.e(692).then((() => pF(65812)))]);
        iF = FF, lF = oF, yF = jF, JF = HF
      }
      const RF = {
          _device: tF
        },
        DF = [RF];
      return Object.assign(RF, {
        engine: RF,
        surfaces: DF,
        _surfaces: DF,
        _device: tF,
        _options: jF,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: qF,
        useFloatingOrigin: gF,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: iF,
        _makePackMeshWorld: lF,
        _lightFoVersion: yF,
        _applyLightFoOffset: JF
      }, KF(RF, FF, jF)), CF(RF), zF(RF), RF
    }

    function JF(FF, jF, pF) {
      qF(FF, jF, pF)
    }

    function RF(FF) {
      FF._animFrameId && cancelAnimationFrame(FF._animFrameId), FF._animFrameId = 0, FF._renderFn = null, FF._flushGpuRetirements?.(FF)
    }

    function DF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.surfaces;
      if (pF !== FF.surfaces)
        for (let oF = pF.length; oF--;) pF[oF].engine !== FF && (0, HF.b)(49);
      hF(FF, jF, pF)
    }

    function hF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF._surfaces,
        HF = 0;
      for (let vF = pF.length; vF--;) HF += pF[vF]._renderingContexts.length;
      if (!HF) return FF.drawCallCount = 0, FF._flushGpuRetirements?.(FF);
      const oF = FF._device.createCommandEncoder({
        label: "frame"
      });
      FF._currentEncoder = oF, FF._currentDelta = jF;
      try {
        FF._gpuTimerBegin?.(oF), HF = 0;
        for (let FF = 0; FF < pF.length; FF++) {
          const jF = pF[FF];
          jF._capturePreFrame?.(jF), zF(jF);
          const oF = jF._renderingContexts;
          for (let FF = 0; FF < oF.length; FF++) {
            const jF = oF[FF];
            jF._update(), HF += jF._drawCallsPre + jF._record()
          }
        }
        const jF = FF._currentEncoder;
        for (let FF = 0; FF < pF.length; FF++) {
          const HF = pF[FF];
          HF._captureService?.(HF, jF)
        }
        FF._gpuTimerEnd?.(jF), FF._cbs[0] = jF.finish(), FF._device.queue.submit(FF._cbs), FF._flushGpuRetirements?.(FF), FF.drawCallCount = HF, FF._gpuTimerResolve?.()
      } finally {
        FF._currentEncoder = void 0
      }
    }
  },
  55066: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      f: () => vF,
      g: () => HF
    });
    var HF = globalThis.GPUTextureUsage,
      oF = globalThis.GPUBufferUsage,
      vF = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  55133: (FF, jF, pF) => {
    function HF(FF) {
      oF(FF.splice(0))
    }

    function oF(FF) {
      for (const pF of FF) try {
        pF()
      } catch (jF) {
        console.error("GPU resource retirement failed.", jF)
      }
    }

    function vF(FF, jF) {
      FF._flushGpuRetirements ??= WF, (FF._retirements ??= []).push(jF)
    }

    function WF(FF) {
      const jF = FF._retirements;
      if (!jF) return;
      FF._retirements = null;
      const pF = FF._retiring ??= new Set;
      pF.add(jF), queueMicrotask((() => {
        FF._device.queue.onSubmittedWorkDone().then((() => {
          pF.delete(jF), HF(jF)
        })).catch((() => {}))
      }))
    }

    function tF(FF) {
      const jF = FF._retirements,
        pF = FF._retiring;
      FF._retirements = null, FF._retiring = null, jF && HF(jF), pF?.forEach(HF)
    }
    pF.d(jF, {
      c: () => tF,
      g: () => vF
    })
  },
  55119: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      c: () => WF,
      g: () => tF
    });
    var HF = pF(55066);

    function oF(FF) {
      const jF = FF.size;
      return "canvas" in jF ? jF.canvas : jF
    }

    function vF(FF) {
      return {
        _descriptor: FF,
        _resolveSize: oF,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function WF(FF, jF) {
      if (FF._eager) return void FF._syncEager?.(jF);
      tF(FF);
      const pF = FF._descriptor,
        {
          width: vF,
          height: WF
        } = (FF._resolveSize ?? oF)(pF);
      FF._width = vF, FF._height = WF;
      const KF = jF._device;
      pF.format && (FF._colorTexture = KF.createTexture({
        label: pF.lbl,
        size: {
          width: vF,
          height: WF
        },
        format: pF.format,
        sampleCount: pF.samples,
        usage: HF.g.RENDER_ATTACHMENT | HF.g.TEXTURE_BINDING | HF.g.COPY_SRC | HF.g.COPY_DST
      }), FF._colorView = FF._colorTexture.createView()), pF.dFormat && (FF._depthTexture = KF.createTexture({
        label: pF.lbl,
        size: {
          width: vF,
          height: WF
        },
        format: pF.dFormat,
        sampleCount: pF.samples,
        usage: HF.g.RENDER_ATTACHMENT | HF.g.TEXTURE_BINDING
      }), FF._depthView = FF._depthTexture.createView())
    }

    function tF(FF) {
      if (!FF || FF._eager && !FF._disposeAttachments) return;
      const jF = FF._colorTexture,
        pF = FF._depthTexture;
      if (FF._colorTexture = FF._depthTexture = null, FF._colorView = FF._depthView = null, FF._width = FF._height = 0, FF._disposeAttachments) FF._disposeAttachments(jF, pF);
      else try {
        jF?.destroy()
      } finally {
        !1 !== FF._ownsDepthTexture && pF?.destroy()
      }
    }
  },
  55144: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      e: () => oF,
      h: () => vF
    });
    var HF = Float32Array,
      oF = Float64Array,
      vF = Uint32Array
  },
  55150: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    var HF = 16
  },
  55057: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF
    });
    var HF = null;

    function oF(FF) {
      for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), oF = 1; oF < jF; oF++) pF[oF - 1] = arguments[oF];
      const vF = new Error(HF?.(FF, pF) ?? `#${FF}`);
      throw vF.lite = pF, vF
    }
  },
  55095: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    var HF = pF(55080);

    function oF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const pF = jF.compare,
        oF = jF.lodMinClamp ?? 0,
        vF = jF.lodMaxClamp ?? 32,
        WF = void 0 !== pF || 0 !== oF || 32 !== vF ? `${pF??""}:${oF}:${vF}` : "";
      return (0, HF.b)(FF, jF, WF)
    }
  },
  55074: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = null;

    function oF(FF) {
      const jF = HF ??= new WeakMap;
      jF.set(FF, (jF.get(FF) ?? 0) + 1)
    }

    function vF(FF) {
      oF(FF.texture)
    }
  },
  55080: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF
    });
    var HF = null,
      oF = "nearest",
      vF = "clamp-to-edge",
      WF = {
        minFilter: oF,
        magFilter: oF,
        mipmapFilter: oF,
        addressModeU: vF,
        addressModeV: vF,
        addressModeW: vF,
        maxAnisotropy: 1
      };

    function tF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const oF = FF._device,
        vF = HF ??= new WeakMap;
      let tF = vF.get(oF);
      tF || vF.set(oF, tF = new Map);
      let KF = pF;
      for (const HF in WF) {
        const FF = HF;
        KF += `:${jF[FF]??WF[FF]}`
      }
      let zF = tF.get(KF);
      return zF || tF.set(KF, zF = oF.createSampler(jF)), zF
    }
  },
  55141: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => EF,
      e: () => BF
    });
    var HF = pF(55119),
      oF = pF(55116);

    function vF(FF, jF) {
      jF._passes.length = 0, FF._currentProcessedTask = jF;
      try {
        jF.record()
      } finally {
        FF._currentProcessedTask = null
      }
    }
    var WF = pF(55144);

    function tF(FF) {
      const jF = FF.worldMatrixVersion;
      if (FF._viewVer === jF) return FF._viewCache;
      const pF = FF._viewCache,
        HF = FF.worldMatrix,
        oF = FF._useFloatingOrigin,
        vF = oF ? 0 : HF[12],
        WF = oF ? 0 : HF[13],
        tF = oF ? 0 : HF[14];
      return pF[0] = HF[0], pF[1] = HF[4], pF[2] = HF[8], pF[3] = 0, pF[4] = HF[1], pF[5] = HF[5], pF[6] = HF[9], pF[7] = 0, pF[8] = HF[2], pF[9] = HF[6], pF[10] = HF[10], pF[11] = 0, pF[12] = -(HF[0] * vF + HF[1] * WF + HF[2] * tF), pF[13] = -(HF[4] * vF + HF[5] * WF + HF[6] * tF), pF[14] = -(HF[8] * vF + HF[9] * WF + HF[10] * tF), pF[15] = 1, FF._viewVer = jF, pF
    }
    var KF = null;

    function zF(FF) {
      return FF._projFov === FF.fov && FF._projNear === FF.nearPlane && FF._projFar === FF.farPlane || (FF._projFov = FF.fov, FF._projNear = FF.nearPlane, FF._projFar = FF.farPlane, FF._projRev = (FF._projRev ?? 0) + 1), FF.worldMatrixVersion + (FF._projRev ?? 0)
    }

    function CF(FF, jF) {
      const pF = zF(FF);
      if (FF._projVer === pF && FF._projAspect === jF) return FF._projCache;
      const HF = FF._projCache;
      return null !== KF && FF.ortho ? KF(FF, jF, HF) : function(FF, jF, pF, HF, oF) {
        const vF = 1 / Math.tan(.5 * jF),
          WF = oF - HF;
        FF[0] = vF / pF, FF[5] = vF, FF[10] = -HF / WF, FF[11] = 1, FF[14] = oF * HF / WF
      }(HF, FF.fov, jF, FF.nearPlane, FF.farPlane), FF._projVer = pF, FF._projAspect = jF, HF
    }
    var qF = pF(55066);

    function gF(FF, jF, pF) {
      return FF._device.createBuffer({
        label: pF,
        size: (HF = jF, oF = 16, Math.ceil(HF / oF) * oF),
        usage: qF.e.UNIFORM | qF.e.COPY_DST
      });
      var HF, oF
    }
    var iF = pF(55133),
      lF = null;

    function sF(FF) {
      const jF = FF._device,
        pF = lF ??= new WeakMap;
      let HF = pF.get(jF);
      return HF || (HF = jF.createBindGroupLayout({
        label: "CZ",
        entries: [{
          binding: 0,
          visibility: qF.f.VERTEX | qF.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: qF.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), pF.set(jF, HF)), HF
    }

    function ZF(FF, jF, pF) {
      const HF = FF._device,
        oF = gF(FF, jF.byteLength, pF);
      try {
        HF.queue.writeBuffer(oF, 0, jF.buffer, jF.byteOffset, jF.byteLength)
      } catch (vF) {
        throw oF.destroy(), vF
      }
      return oF
    }
    var yF = pF(55150),
      JF = new WF.h(1),
      RF = new WF.b(JF.buffer);

    function DF(FF) {
      let jF = 0;
      for (const pF of FF) jF += pF._lightVersion ?? 0;
      return jF
    }

    function hF(FF, jF) {
      FF.fill(0);
      let pF = 0;
      for (const HF of jF) {
        if (pF >= yF.c) break;
        HF._writeLightUbo && (HF._writeLightUbo(FF, 4 + 16 * pF), pF++)
      }
      JF[0] = pF, FF[0] = RF[0]
    }

    function bF(FF, jF) {
      let pF = jF._lightGpuState;
      const HF = 16 + 16 * yF.c * 4;
      if (pF && pF._byteSize === HF) return pF;
      const oF = !pF;
      pF?._buffer.destroy();
      const vF = new WF.b(HF / 4);
      return hF(vF, jF.lights), FF._applyLightFoOffset?.(vF, jF), pF = {
        _buffer: ZF(FF, vF),
        _scratch: vF,
        Yk: DF(jF.lights) + (FF._lightFoVersion?.(jF) ?? 0),
        _listVersion: jF._lightListVersion ?? 0,
        _lightCount: jF.lights.length,
        _byteSize: HF
      }, jF._lightGpuState = pF, oF && jF._disposables.push((() => {
        jF._lightGpuState?._buffer.destroy(), jF._lightGpuState = void 0
      })), pF
    }

    function OF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const oF = jF;
      if (0 === HF && 16 === oF.length) return void FF.set(oF, pF);
      const vF = HF,
        WF = pF;
      FF[WF + 0] = oF[vF + 0], FF[WF + 1] = oF[vF + 1], FF[WF + 2] = oF[vF + 2], FF[WF + 3] = oF[vF + 3], FF[WF + 4] = oF[vF + 4], FF[WF + 5] = oF[vF + 5], FF[WF + 6] = oF[vF + 6], FF[WF + 7] = oF[vF + 7], FF[WF + 8] = oF[vF + 8], FF[WF + 9] = oF[vF + 9], FF[WF + 10] = oF[vF + 10], FF[WF + 11] = oF[vF + 11], FF[WF + 12] = oF[vF + 12], FF[WF + 13] = oF[vF + 13], FF[WF + 14] = oF[vF + 14], FF[WF + 15] = oF[vF + 15]
    }

    function YF(FF, jF, pF, HF, oF) {
      FF.fill(0);
      const vF = function(FF, jF) {
          const pF = zF(FF);
          if (FF._vpVer === pF && FF._vpAspect === jF) return FF._vpCache;
          const HF = FF._vpCache;
          return function(FF, jF, pF, HF, oF, vF) {
            const WF = pF[HF],
              tF = pF[HF + 1],
              KF = pF[HF + 2],
              zF = pF[HF + 3],
              CF = pF[HF + 4],
              qF = pF[HF + 5],
              gF = pF[HF + 6],
              iF = pF[HF + 7],
              lF = pF[HF + 8],
              sF = pF[HF + 9],
              ZF = pF[HF + 10],
              yF = pF[HF + 11],
              JF = pF[HF + 12],
              RF = pF[HF + 13],
              DF = pF[HF + 14],
              hF = pF[HF + 15];
            let bF = oF[vF],
              OF = oF[vF + 1],
              YF = oF[vF + 2],
              XF = oF[vF + 3];
            FF[jF] = WF * bF + CF * OF + lF * YF + JF * XF, FF[jF + 1] = tF * bF + qF * OF + sF * YF + RF * XF, FF[jF + 2] = KF * bF + gF * OF + ZF * YF + DF * XF, FF[jF + 3] = zF * bF + iF * OF + yF * YF + hF * XF, bF = oF[vF + 4], OF = oF[vF + 5], YF = oF[vF + 6], XF = oF[vF + 7], FF[jF + 4] = WF * bF + CF * OF + lF * YF + JF * XF, FF[jF + 5] = tF * bF + qF * OF + sF * YF + RF * XF, FF[jF + 6] = KF * bF + gF * OF + ZF * YF + DF * XF, FF[jF + 7] = zF * bF + iF * OF + yF * YF + hF * XF, bF = oF[vF + 8], OF = oF[vF + 9], YF = oF[vF + 10], XF = oF[vF + 11], FF[jF + 8] = WF * bF + CF * OF + lF * YF + JF * XF, FF[jF + 9] = tF * bF + qF * OF + sF * YF + RF * XF, FF[jF + 10] = KF * bF + gF * OF + ZF * YF + DF * XF, FF[jF + 11] = zF * bF + iF * OF + yF * YF + hF * XF, bF = oF[vF + 12], OF = oF[vF + 13], YF = oF[vF + 14], XF = oF[vF + 15], FF[jF + 12] = WF * bF + CF * OF + lF * YF + JF * XF, FF[jF + 13] = tF * bF + qF * OF + sF * YF + RF * XF, FF[jF + 14] = KF * bF + gF * OF + ZF * YF + DF * XF, FF[jF + 15] = zF * bF + iF * OF + yF * YF + hF * XF
          }(HF, 0, CF(FF, jF), 0, tF(FF), 0), FF._vpVer = pF, FF._vpAspect = jF, HF
        }(HF, oF),
        WF = tF(HF),
        KF = HF.worldMatrix;
      OF(FF, vF, 0), OF(FF, WF, 16), jF.useFloatingOrigin ? (FF[32] = 0, FF[33] = 0, FF[34] = 0) : (FF[32] = KF[12], FF[33] = KF[13], FF[34] = KF[14]), FF[87] = jF.canvas.width;
      const qF = pF.imageProcessing;
      FF[76] = qF.exposure, FF[77] = qF.contrast, FF[78] = pF._envTextures?.lodGenerationScale ?? .8, FF[79] = +qF.toneMappingEnabled, FF[37] = jF.canvas.height
    }

    function XF(FF, jF) {
      return {
        _renderables: FF,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: jF
      }
    }

    function QF(FF, jF, pF) {
      FF.clr ??= !0;
      const oF = FF.rt._descriptor,
        vF = FF.depth?._descriptor,
        KF = {
          _colorFormat: oF.format,
          _depthStencilFormat: vF?.dFormat ?? oF.dFormat,
          _depthCompare: oF.depthCompare ?? vF?.depthCompare,
          _sampleCount: oF.samples
        },
        CF = {
          loadOp: "clear",
          storeOp: "store"
        },
        qF = {
          ...XF([], -1),
          name: FF.name,
          _config: FF,
          _ownsTargets: !FF.sharedRt,
          engine: jF,
          CZ: pF,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [CF]
          },
          _colorAttachment: CF,
          _sceneUBO: gF(jF, 368),
          _suData: new WF.b(92),
          _sceneUboCacheKey: [],
          _targetSignature: KF,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (qF._disposed) throw new Error("RenderTask has been disposed.");
            qF._recordExplicit ? qF._recordExplicit(qF, !0) : MF(qF, !1 !== FF.autoMirror ? pF._renderables.slice() : qF._renderables, !0)
          },
          execute: () => function(FF, jF, pF) {
            if (!1 === FF.enabled) return 0;
            const HF = FF.CZ;
            ! function(FF, jF, pF) {
              const HF = FF.CZ;
              !1 !== FF._config.autoMirror && FF._lastVersion !== HF._renderableVersion && MF(FF, HF._renderables.slice());
              LF(FF, jF);
              const oF = FF._updateContext,
                vF = FF._config.cam ?? HF.camera;
              pF._colorFormat && (FF._config._skipClusteredLights || HF._clusteredLightUpdater?.(vF, oF.targetWidth, oF.targetHeight), function(FF, jF) {
                const pF = bF(FF, jF),
                  HF = DF(jF.lights) + (FF._lightFoVersion?.(jF) ?? 0),
                  oF = jF._lightListVersion ?? 0;
                HF === pF.Yk && oF === pF._listVersion && jF.lights.length === pF._lightCount || (pF.Yk = HF, pF._listVersion = oF, pF._lightCount = jF.lights.length, hF(pF._scratch, jF.lights), FF._applyLightFoOffset?.(pF._scratch, jF), FF._device.queue.writeBuffer(pF._buffer, 0, pF._scratch)), pF._buffer
              }(jF, HF));
              (function(FF, jF, pF, HF) {
                if (!HF) return;
                const oF = HF.viewport,
                  vF = FF._config.rt,
                  WF = (FF._config.cs ? jF.canvas.width / jF.canvas.height : vF._width / vF._height) * (oF ? oF.width / oF.height : 1),
                  tF = pF.fog,
                  KF = pF.imageProcessing,
                  CF = zF(HF),
                  qF = pF._envTextures,
                  gF = FF._sceneUboCacheKey;
                if (gF[0] === HF && gF[1] === tF && gF[2] === CF && gF[3] === WF && gF[4] === KF.exposure && gF[5] === KF.contrast && gF[6] === qF) return;
                gF[0] = HF, gF[1] = tF, gF[2] = CF, gF[3] = WF, gF[4] = KF.exposure, gF[5] = KF.contrast, gF[6] = qF;
                const iF = FF._suData;
                YF(iF, jF, pF, HF, WF);
                const lF = pF._sceneUboContributors;
                if (lF)
                  for (const zF of lF) zF(iF, pF);
                jF._device.queue.writeBuffer(FF._sceneUBO, 0, iF)
              })(FF, jF, HF, vF), oF.iFF = vF, FF._batchState?._reset(), xF(FF._opaqueBindings, oF), xF(FF._directBindings, oF), xF(FF._transparentBindings, oF), FF._batchState?._flush(jF),
                function(FF, jF) {
                  const pF = FF._transparentBindings;
                  if (pF.length <= 1 || !jF) return;
                  const HF = tF(jF);
                  for (const oF of pF) {
                    const FF = oF.renderable._worldCenter;
                    oF._sortDistance = FF ? FF[0] * HF[2] + FF[1] * HF[6] + FF[2] * HF[10] + HF[14] : 0
                  }
                  pF.sort(mF)
                }(FF, vF)
            }(FF, jF, pF);
            const oF = FF._colorAttachment,
              vF = FF._config;
            vF.rt._colorView && (vF.rt === HF.surface.scRT && (oF.view = vF.rt._colorView), oF.resolveTarget = vF.rst?._colorView ?? void 0, oF.clearValue = vF.clrColor ?? HF.clearColor, oF.loadOp = vF.clr ? "clear" : "load");
            if (FF._executeWithTransmission) return FF._executeWithTransmission(pF._sampleCount);
            const WF = jF._currentEncoder.beginRenderPass(FF._renderPassDescriptor),
              KF = TF(FF, WF);
            return WF.end(), KF
          }(qF, jF, KF),
          dispose() {
            if (qF._disposed) return;
            qF._disposed = !0;
            const jF = qF._pendingMeshes;
            jF && (jF.length = 0);
            for (const FF of qF._renderables) qF._retireRenderable?.(qF.engine, FF);
            qF._passes.length = qF._opaqueBindings.length = qF._directBindings.length = 0, qF._transparentBindings.length = qF._renderables.length = qF._ob.length = 0, qF._ownsTargets && ((0, HF.g)(FF.rt), (0, HF.g)(FF.rst)), FF.depth?._eager || (0, HF.g)(FF.depth);
            const pF = qF._sceneUBO;
            (0, iF.g)(qF.engine, (() => pF.destroy())), qF._batchState?._release(qF.engine), qF._batchState = void 0
          }
        };
      return qF
    }

    function mF(FF, jF) {
      return jF._sortDistance - FF._sortDistance || FF.renderable.order - jF.renderable.order
    }

    function IF(FF, jF) {
      return FF.renderable.order - jF.renderable.order
    }

    function MF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF._renderables,
        pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        oF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        vF = arguments.length > 4 ? arguments[4] : void 0;
      const WF = FF._config,
        tF = WF.rt,
        KF = FF._batchState,
        zF = XF(jF, FF.CZ._renderableVersion);
      if (pF) {
        const jF = (jF, pF) => {
          jF && (pF || FF._ownsTargets || jF._eager) && (0, HF.c)(jF, FF.engine)
        };
        jF(tF), tF._descriptor.samples > 1 && jF(WF.rst), jF(WF.depth, !0)
      }
      const {
        _opaqueBindings: CF,
        _directBindings: qF,
        _transparentBindings: gF
      } = zF;
      try {
        for (const pF of jF) {
          const jF = pF.bind(FF.engine, FF._targetSignature);
          zF._batchState = FF._targetSignature._collectBatches?.(zF._batchState, jF), pF.isTransparent || pF._transmissive ? gF.push(jF) : pF._direct ? qF.push(jF) : CF.push(jF)
        }
        CF.sort(IF), qF.sort(IF), pF && LF(FF, FF.engine, !1)
      } catch (iF) {
        throw zF._batchState?._release(void 0, vF ?? [KF]), iF
      }
      return pF && (! function(FF, jF) {
        const pF = FF._config,
          HF = FF._colorAttachment;
        HF.view = jF._colorView, FF._renderPassDescriptor.colorAttachments = jF._colorView ? [HF] : [];
        const oF = pF.depth ?? jF,
          vF = oF._depthView;
        let WF;
        if (vF) {
          const FF = oF._descriptor,
            jF = (pF.depth ? oF._eager : !1 === pF.depthClear) ? "load" : "clear";
          WF = {
            view: vF,
            depthClearValue: FF.depthClearValue ?? 0,
            depthLoadOp: jF,
            depthStoreOp: "store"
          }, FF.dFormat?.includes("stencil") && (WF.stencilClearValue = 0, WF.stencilLoadOp = jF, WF.stencilStoreOp = "store")
        }
        FF._renderPassDescriptor.depthStencilAttachment = WF
      }(FF, tF), FF._updateContext.targetWidth = tF._width, FF._updateContext.targetHeight = tF._height), oF && (Object.assign(FF, zF), KF?._release(FF.engine, [zF._batchState])), zF
    }

    function TF(FF, jF) {
      const pF = FF.engine,
        HF = FF._config,
        vF = HF.rt,
        WF = FF.CZ,
        tF = FF._opaqueBindings,
        KF = FF._ob,
        zF = FF._sceneBG;
      if (function(FF, jF, pF, HF) {
          const oF = jF?.viewport;
          if (!oF) return;
          const vF = Math.floor(oF.x * pF),
            WF = Math.floor((1 - oF.y - oF.height) * HF),
            tF = Math.ceil((oF.x + oF.width) * pF) - vF,
            KF = Math.ceil((1 - oF.y) * HF) - WF;
          FF.setViewport(vF, WF, tF, KF, 0, 1), FF.setScissorRect(vF, WF, tF, KF)
        }(jF, HF.cam ?? WF.camera, vF._width, vF._height), jF.setBindGroup(0, zF), FF._lastVis !== oF.b || !KF.length) {
        const jF = vF._descriptor,
          HF = pF._device.createRenderBundleEncoder({
            colorFormats: jF.format ? [jF.format] : [],
            depthStencilFormat: FF._targetSignature._depthStencilFormat,
            sampleCount: jF.samples
          });
        HF.setBindGroup(0, zF), fF(HF, tF, pF), KF[0] = HF.finish(), FF._lastVis = oF.b
      }
      let CF = tF.length;
      return jF.executeBundles(KF), jF.setBindGroup(0, zF), CF += fF(jF, FF._directBindings, pF), CF += fF(jF, FF._transparentBindings, pF), CF
    }

    function LF(FF, jF) {
      let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const HF = bF(jF, FF.CZ)._buffer;
      if (HF === FF._lightsUBO) return;
      const oF = jF._device.createBindGroup({
        layout: sF(jF),
        entries: [{
          binding: 0,
          resource: {
            buffer: FF._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: HF
          }
        }]
      });
      FF._lightsUBO = HF, FF._sceneBG = oF, pF && (FF._ob = [])
    }

    function xF(FF, jF) {
      for (const pF of FF) pF.update?.(jF)
    }

    function fF(FF, jF, pF) {
      let HF = null,
        oF = 0;
      for (const vF of jF) {
        const jF = vF.renderable.mesh;
        jF && !1 === jF.visible || (vF.pipeline !== HF && (FF.setPipeline(vF.pipeline), HF = vF.pipeline), oF += vF.draw(FF, pF))
      }
      return oF
    }

    function aF(FF) {
      const jF = FF._materialSwapQueue;
      if (!jF[0] || FF._runtimeBuilds?.w) return;
      let HF, oF, vF;
      const WF = FF._renderables;
      for (const pF of jF) {
        const jF = pF.material;
        if (!jF) continue;
        const tF = pF._runtimeThinBuild;
        if (tF) {
          oF = tF(FF, pF, oF);
          continue
        }
        const KF = FF._groups.get(jF._buildGroup),
          zF = KF?.r;
        if (!zF) {
          (vF ??= []).push(pF);
          continue
        }
        if (KF._w?.(pF)) {
          (vF ??= []).push([pF, jF]);
          continue
        }
        const CF = FF._meshDisposables.get(pF);
        CF && (FF._meshDisposables.delete(pF), (0, iF.g)(FF.surface.engine, (() => CF.forEach((FF => FF())))));
        const qF = KF.o;
        let gF;
        for (let FF = WF.length; FF--;) WF[FF].mesh === pF && (gF = WF.splice(FF, 1)[0]);
        jF._csmGen = -~jF._csmGen;
        const lF = zF(FF, pF);
        if (qF) {
          const FF = qF.indexOf(gF);
          FF < 0 ? qF.push(lF) : qF[FF] = lF
        }
        HF = WF.push(lF)
      }
      if (HF && (WF.sort(((FF, jF) => FF.order - jF.order)), FF._renderableVersion++, FF._materialEpoch++), jF.length = 0, !vF) return oF;
      const tF = vF;
      return pF.e(696).then((() => pF(65836))).then((jF => {
        let {
          C: pF
        } = jF;
        return pF(FF, tF, oF)
      }), (jF => {
        const pF = FF._runtimeBuilds;
        pF ? pF._x(jF) : console.error(jF)
      }))
    }
    var VF = null;

    function EF(FF, jF) {
      const pF = FF.engine,
        oF = {
          _kind: "CZ",
          surface: FF,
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
            pF.useFloatingOrigin && oF.camera && !oF.camera._useFloatingOrigin && (oF.camera._useFloatingOrigin = !0, oF.camera._viewVer = -1, oF.camera._vpVer = -1);
            const FF = oF.fixedDeltaMs > 0 ? oF.fixedDeltaMs : pF._currentDelta,
              jF = pF._currentEncoder;
            let HF = 0;
            for (const pF of oF._beforeRender) pF(FF);
            oF._materialSwapQueue.length && aF(oF);
            for (const vF of oF._prePasses) HF += vF.execute(jF, pF);
            for (const vF of oF._uniformUpdaters) vF.update(pF);
            oF._drawCallsPre = HF
          },
          _record: () => oF._frameGraph.execute(),
          _resize() {
            oF._frameGraph.build()
          }
        },
        WF = function() {
          const FF = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let jF = 0; jF < FF._tasks.length; jF++) vF(FF, FF._tasks[jF]);
              for (const jF of FF._tasks)
                for (const FF of jF._passes) FF._initialize()
            },
            execute() {
              let jF = 0;
              for (const pF of FF._tasks)
                if (!1 !== pF.executionEnabled)
                  if (pF.execute) jF += pF.execute();
                  else
                    for (const FF of pF._passes) jF += FF._execute();
              return jF
            },
            dispose() {
              for (const jF of FF._tasks) jF.dispose();
              FF._tasks.length = 0, FF._currentProcessedTask = null
            }
          };
          return FF
        }();
      if (oF._frameGraph = WF, !1 !== jF?.defaultRenderTask) {
        const jF = FF.msaaSamples > 1,
          vF = jF ? (0, HF.b)({
            lbl: "scene-color",
            format: FF.format,
            dFormat: "depth24plus-stencil8",
            samples: FF.msaaSamples,
            size: FF
          }) : FF.scRT,
          tF = jF ? void 0 : (0, HF.b)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: FF
          });
        ! function(FF, jF) {
          FF._tasks.push(jF)
        }(WF, QF({
          name: "CZ",
          rt: vF,
          rst: jF ? FF.scRT : void 0,
          depth: tF
        }, pF, oF))
      }
      return oF._disposables.push((() => WF.dispose())), oF
    }
    async function dF(FF) {
      const jF = FF;
      for (jF._built || (jF._materialSwapQueue.length = 0); jF._deferredBuilders.length;) {
        const FF = jF._deferredBuilders.splice(0);
        await Promise.all(FF.map((FF => FF())))
      }
      await aF(jF), VF?.get(jF)?.() || (jF._runtimeBuilds?._e(), jF._renderableVersion++, jF._built = !0), await (jF._rebuildHook?.(jF))
    }
    var nF = null;
    async function BF(FF) {
      const jF = FF,
        HF = jF.surface;
      (0, oF.e)(HF, jF) || (await dF(FF), jF._renderables.sort(AF), await Promise.all(jF._frameGraph._tasks.map((FF => FF._preload?.()))), nF && await nF(jF), jF._frameGraph.build(), HF._renderingContexts[0] && (await pF.e(694).then((() => pF(65828)))).configureSwapchainOverlayScene(HF, jF), VF?.get(jF)?.() || (0, oF.f)(HF, jF))
    }
    var AF = (FF, jF) => FF.order - jF.order
  },
  55109: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF,
      g: () => CF
    });
    var HF = pF(55057),
      oF = pF(55066),
      vF = pF(55074),
      WF = pF(55080),
      tF = pF(55088),
      KF = pF(55090);

    function zF(FF, jF, pF) {
      let tF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (jF < 1 || pF < 1) && (0, HF.b)(676, jF, pF);
      const zF = FF._device,
        CF = tF.mipMaps ?? !1,
        qF = tF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        gF = CF ? (0, KF.e)(jF, pF) : 1,
        iF = zF.createTexture({
          size: {
            width: jF,
            height: pF
          },
          format: qF,
          mipLevelCount: gF,
          usage: oF.g.TEXTURE_BINDING | oF.g.COPY_DST | oF.g.RENDER_ATTACHMENT
        }),
        lF = {
          addressModeU: tF.addressModeU ?? "clamp-to-edge",
          addressModeV: tF.addressModeV ?? "clamp-to-edge",
          minFilter: tF.minFilter ?? "linear",
          magFilter: tF.magFilter ?? "linear",
          mipmapFilter: CF ? "linear" : "nearest"
        },
        sF = (0, WF.b)(FF, lF),
        ZF = {
          texture: iF,
          view: iF.createView(),
          sampler: sF,
          width: jF,
          height: pF
        };
      return (0, vF.c)(ZF), FF._dlr && FF._dlr.t(ZF, {
        kind: "dynamic",
        width: jF,
        height: pF,
        format: qF,
        levels: gF,
        samplerDesc: lF,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), ZF
    }

    function CF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const oF = HF.invertY ?? !0,
        vF = HF.premultiplyAlpha ?? !1;
      FF._device.queue.copyExternalImageToTexture({
        source: pF,
        flipY: oF
      }, {
        texture: jF.texture,
        premultipliedAlpha: vF
      }, [jF.width, jF.height]);
      const WF = jF._recoverySource;
      WF && "dynamic" === WF.kind && (WF.source = pF, WF.flipY = oF, WF.premultipliedAlpha = vF), jF.texture.mipLevelCount > 1 && (0, tF.generateMipmaps)(FF, jF.texture)
    }
  },
  55100: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => KF
    });
    var HF = pF(55057),
      oF = pF(55066),
      vF = pF(55074),
      WF = pF(55080),
      tF = pF(55090);
    async function KF(FF, jF) {
      let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [zF, CF] = function(FF) {
        const jF = FF,
          pF = [
            [jF.displayWidth, jF.displayHeight],
            [jF.videoWidth, jF.videoHeight],
            [jF.naturalWidth, jF.naturalHeight],
            [jF.width, jF.height]
          ];
        for (const [HF, oF] of pF)
          if (void 0 !== HF && void 0 !== oF && Number.isInteger(HF) && Number.isInteger(oF) && HF > 0 && oF > 0) return [HF, oF];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(jF), [qF, gF] = function(FF, jF, pF) {
        if (void 0 === pF) return [FF, jF];
        if (!Number.isInteger(pF) || pF < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${pF})`);
        if (Math.max(FF, jF) <= pF) return [FF, jF];
        const HF = pF / Math.max(FF, jF);
        return FF >= jF ? [pF, Math.max(1, Math.round(jF * HF))] : [Math.max(1, Math.round(FF * HF)), pF]
      }(zF, CF, KF.maxDimension), iF = KF.mipMaps ?? !0, lF = KF.premultiplyAlpha ?? !1;
      let sF = jF,
        ZF = null;
      const yF = {
        texture: null
      };
      try {
        qF === zF && gF === CF || (ZF = await createImageBitmap(jF, {
          resizeWidth: qF,
          resizeHeight: gF,
          resizeQuality: "high",
          premultiplyAlpha: lF ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), sF = ZF);
        const JF = FF._device,
          RF = KF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          DF = iF ? (0, tF.e)(qF, gF) : 1,
          hF = DF > 1 ? (await Promise.resolve().then((() => pF(55088)))).generateMipmaps : null,
          bF = {
            addressModeU: KF.addressModeU ?? "repeat",
            addressModeV: KF.addressModeV ?? "repeat",
            minFilter: KF.minFilter ?? "linear",
            magFilter: KF.magFilter ?? "linear",
            mipmapFilter: iF ? "linear" : "nearest"
          };
        bF.maxAnisotropy = "linear" === bF.minFilter && "linear" === bF.magFilter && "linear" === bF.mipmapFilter ? 4 : 1;
        const OF = KF.invertY ?? !0,
          YF = async jF => {
            let pF;
            JF.pushErrorScope("validation"), JF.pushErrorScope("out-of-memory");
            let vF = null;
            try {
              const pF = yF.texture = JF.createTexture({
                size: {
                  width: qF,
                  height: gF
                },
                format: RF,
                mipLevelCount: DF,
                usage: oF.g.TEXTURE_BINDING | oF.g.COPY_DST | oF.g.RENDER_ATTACHMENT
              });
              JF.queue.copyExternalImageToTexture({
                source: jF,
                flipY: OF
              }, {
                texture: pF,
                premultipliedAlpha: lF
              }, {
                width: qF,
                height: gF
              }), hF && hF(FF, pF), vF = (0, WF.b)(FF, bF)
            } catch (iF) {
              pF = iF
            }
            const [tF, KF] = await Promise.all([JF.popErrorScope(), JF.popErrorScope()]);
            if (pF) throw pF;
            const zF = KF ?? tF;
            if (zF) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${zF.message}`, {
              cause: zF
            });
            const CF = yF.texture;
            return CF && vF || (0, HF.b)(677), {
              texture: CF,
              view: CF.createView(),
              sampler: vF,
              width: qF,
              height: gF
            }
          }, XF = await (FF._dlr?.x(sF, qF, gF, RF, DF, bF, OF, lF, YF)) ?? await YF(sF);
        return (0, vF.c)(XF), XF
      } catch (JF) {
        throw yF.texture?.destroy(), JF
      } finally {
        ZF?.close()
      }
    }
  },
  55088: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      generateMipmaps: () => iF,
      recordMipmaps: () => lF
    });
    var HF = pF(55066),
      oF = pF(55080),
      vF = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var WF = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      tF = null,
      KF = null,
      zF = null,
      CF = null,
      qF = null;

    function gF(FF) {
      const jF = FF._device;
      jF !== qF && (tF?.clear(), tF = null, KF = null, zF = null, CF = null, qF = null, qF = jF), KF ??= jF.createShaderModule({
        code: WF
      }), zF ??= function(FF) {
        return (0, oF.b)(FF, vF)
      }(FF), CF ??= jF.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: HF.f.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: HF.f.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function iF(FF, jF, pF) {
      const HF = FF._device,
        oF = HF.createCommandEncoder();
      lF(FF, jF, oF, pF), HF.queue.submit([oF.finish()])
    }

    function lF(FF, jF, pF, HF) {
      if (jF.mipLevelCount <= 1) return;
      const oF = FF._device,
        vF = function(FF, jF) {
          const pF = FF._device;
          gF(FF), tF ??= new Map;
          let HF = tF.get(jF);
          return HF || (HF = pF.createRenderPipeline({
            layout: pF.createPipelineLayout({
              bindGroupLayouts: [CF]
            }),
            vertex: {
              module: KF,
              entryPoint: "vs"
            },
            fragment: {
              module: KF,
              entryPoint: "fs",
              targets: [{
                format: jF
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), tF.set(jF, HF)), HF
        }(FF, jF.format),
        WF = null != HF ? {
          dimension: "2d",
          baseArrayLayer: HF,
          arrayLayerCount: 1
        } : {};
      for (let tF = 1; tF < jF.mipLevelCount; tF++) {
        const FF = jF.createView({
            baseMipLevel: tF - 1,
            mipLevelCount: 1,
            ...WF
          }),
          HF = jF.createView({
            baseMipLevel: tF,
            mipLevelCount: 1,
            ...WF
          }),
          KF = oF.createBindGroup({
            layout: CF,
            entries: [{
              binding: 0,
              resource: FF
            }, {
              binding: 1,
              resource: zF
            }]
          }),
          qF = pF.beginRenderPass({
            colorAttachments: [{
              view: HF,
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
        qF.setPipeline(vF), qF.setBindGroup(0, KF), qF.draw(3), qF.end()
      }
    }
  },
  55090: (FF, jF, pF) => {
    function HF(FF, jF) {
      return Math.floor(Math.log2(Math.max(FF, jF))) + 1
    }
    pF.d(jF, {
      e: () => HF
    })
  },
  55048: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF,
      f: () => CF
    });
    var HF = pF(55057),
      oF = pF(55066),
      vF = pF(55074),
      WF = pF(55080),
      tF = pF(55088),
      KF = pF(55090);

    function zF(FF, jF, pF, tF) {
      let zF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (jF < 1 || pF < 1 || tF < 1) && (0, HF.b)(722, jF, pF, tF);
      const CF = FF._device,
        qF = zF.mipMaps ?? !0,
        gF = zF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        iF = CF.createTexture({
          size: {
            width: jF,
            height: pF,
            depthOrArrayLayers: tF
          },
          dimension: "2d",
          format: gF,
          mipLevelCount: qF ? (0, KF.e)(jF, pF) : 1,
          usage: oF.g.TEXTURE_BINDING | oF.g.COPY_DST | oF.g.RENDER_ATTACHMENT
        }),
        lF = (0, WF.b)(FF, {
          addressModeU: zF.addressModeU ?? "repeat",
          addressModeV: zF.addressModeV ?? "repeat",
          minFilter: zF.minFilter ?? "linear",
          magFilter: zF.magFilter ?? "linear",
          mipmapFilter: qF ? "linear" : "nearest"
        }),
        sF = {
          texture: iF,
          view: iF.createView({
            dimension: "2d-array"
          }),
          sampler: lF,
          width: jF,
          height: pF,
          layers: tF
        };
      return (0, vF.c)(sF), sF
    }

    function CF(FF, jF, pF, oF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (pF < 0 || pF >= jF.layers || (0 | pF) !== pF) && (0, HF.b)(723, jF.layers, pF);
      const WF = vF.invertY ?? !0,
        KF = vF.premultiplyAlpha ?? !1;
      FF._device.queue.copyExternalImageToTexture({
        source: oF,
        flipY: WF
      }, {
        texture: jF.texture,
        origin: [0, 0, pF],
        premultipliedAlpha: KF
      }, [jF.width, jF.height, 1]), jF.texture.mipLevelCount > 1 && (0, tF.generateMipmaps)(FF, jF.texture, pF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);