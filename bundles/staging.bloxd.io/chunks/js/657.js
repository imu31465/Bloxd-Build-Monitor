export const id = 657;
export const ids = [657];
export const modules = {
  56545: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(56535),
      sF = IF(56551);

    function AF(FF) {
      (0, sF.d)(FF), (0, KF.p)(FF);
      const cF = FF._surfaces;
      for (const IF of cF) IF._renderingContexts.length = 0, IF._ro?.disconnect(), IF._context.unconfigure();
      cF.length = 0;
      try {
        FF._disposeManagedResources?.(), FF._disposeStorageBuffers?.()
      } finally {
        FF._device.destroy()
      }
    }
  },
  56535: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => kF,
      f: () => JF,
      h: () => QF,
      k: () => YF,
      l: () => tF,
      o: () => SF,
      p: () => VF
    });
    var KF = IF(56485);
    var sF = "Babylon Lite v1.32.0",
      AF = IF(56537);

    function uF(FF) {
      return "clientWidth" in FF
    }
    var iF = 1;

    function bF(FF, cF, IF) {
      const bF = cF.getContext("webgpu");
      bF || (0, KF.b)(54), uF(cF) && cF.setAttribute("data-engine", sF);
      const oF = IF?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        rF = IF?.srgb ? (GF = oF).endsWith("-srgb") ? GF : `${GF}-srgb` : oF;
      var GF;
      const kF = IF?.alphaMode ?? "opaque";
      bF.configure({
        device: FF._device,
        format: oF,
        alphaMode: kF,
        viewFormats: [rF]
      });
      const QF = 1 === IF?.msaaSamples ? 1 : 4,
        YF = (0, AF.c)({
          lbl: "swapchain",
          format: rF,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return YF._eager = !0, {
        engine: FF,
        canvas: cF,
        format: rF,
        msaaSamples: QF,
        scRT: YF,
        maxDevicePixelRatio: IF?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: iF++,
        _context: bF,
        _configureFormat: oF,
        _alphaMode: kF,
        _renderingContexts: []
      }
    }

    function oF(FF) {
      const cF = FF._context.getCurrentTexture(),
        IF = FF.scRT;
      IF._colorTexture = cF, IF._colorView = cF.createView({
        format: FF.format
      }), IF._width = cF.width, IF._height = cF.height
    }

    function rF(FF) {
      const cF = FF.canvas;
      if (!uF(cF)) return;
      const IF = FF._w ?? cF.clientWidth,
        KF = FF._h ?? cF.clientHeight;
      if (!(IF > 0 && KF > 0)) return;
      const sF = Math.min(globalThis.devicePixelRatio || 1, FF.maxDevicePixelRatio);
      GF(FF, IF * sF | 0, KF * sF | 0)
    }

    function GF(FF, cF, IF) {
      const KF = FF.canvas,
        sF = 0 | cF,
        AF = 0 | IF;
      if (sF > 0 && AF > 0 && (sF !== KF.width || AF !== KF.height)) {
        KF.width = sF, KF.height = AF, FF.scRT._width = sF, FF.scRT._height = AF;
        for (const cF of FF._renderingContexts) cF._resize?.()
      }
    }
    var kF = 0;

    function QF(FF, cF) {
      return -1 !== FF._renderingContexts.indexOf(cF)
    }

    function YF(FF, cF) {
      return -1 === FF._renderingContexts.indexOf(cF) && (FF._renderingContexts.push(cF), !0)
    }
    var zF = null;
    var BF = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function JF(FF, cF) {
      const AF = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...zF ? zF() : {}
      });
      AF || (0, KF.b)(47);
      const uF = zF?.deviceFeatures?.(AF, cF) ?? function(FF) {
          return BF.filter((cF => FF.features.has(cF)))
        }(AF),
        iF = await AF.requestDevice({
          requiredFeatures: uF,
          requiredLimits: cF?.requiredLimits
        });
      console.log(`${sF} - WebGPU engine`);
      const GF = !!cF?.useHighPrecisionMatrix,
        kF = !!cF?.useFloatingOrigin;
      if (kF && !GF && (0, KF.b)(48), GF) {
        const {
          allocateF64Mat4: FF
        } = await IF.e(709).then((() => IF(67132)));
        0
      }
      let QF, YF, JF, SF;
      if (kF) {
        const [{
          wrapRenderableForFO: FF,
          lightFoVersion: cF,
          applyLightFoOffset: KF
        }, {
          makePackMeshWorld: sF
        }] = await Promise.all([IF.e(710).then((() => IF(67140))), IF.e(711).then((() => IF(67145)))]);
        QF = FF, YF = sF, JF = cF, SF = KF
      }
      const VF = {
          _device: iF
        },
        tF = [VF];
      return Object.assign(VF, {
        engine: VF,
        surfaces: tF,
        _surfaces: tF,
        _device: iF,
        _options: cF,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: GF,
        useFloatingOrigin: kF,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: QF,
        _makePackMeshWorld: YF,
        _lightFoVersion: JF,
        _applyLightFoOffset: SF
      }, bF(VF, FF, cF)), rF(VF), oF(VF), VF
    }

    function SF(FF, cF, IF) {
      GF(FF, cF, IF)
    }

    function VF(FF) {
      FF._animFrameId && cancelAnimationFrame(FF._animFrameId), FF._animFrameId = 0, FF._renderFn = null, FF._flushGpuRetirements?.(FF)
    }

    function tF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.surfaces;
      if (IF !== FF.surfaces)
        for (let sF = IF.length; sF--;) IF[sF].engine !== FF && (0, KF.b)(49);
      RF(FF, cF, IF)
    }

    function RF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF._surfaces,
        KF = 0;
      for (let AF = IF.length; AF--;) KF += IF[AF]._renderingContexts.length;
      if (!KF) return FF.drawCallCount = 0, FF._flushGpuRetirements?.(FF);
      const sF = FF._device.createCommandEncoder({
        label: "frame"
      });
      FF._currentEncoder = sF, FF._currentDelta = cF;
      try {
        FF._gpuTimerBegin?.(sF), KF = 0;
        for (let FF = 0; FF < IF.length; FF++) {
          const cF = IF[FF];
          cF._capturePreFrame?.(cF), oF(cF);
          const sF = cF._renderingContexts;
          for (let FF = 0; FF < sF.length; FF++) {
            const cF = sF[FF];
            cF._update(), KF += cF._drawCallsPre + cF._record()
          }
        }
        const cF = FF._currentEncoder;
        for (let FF = 0; FF < IF.length; FF++) {
          const KF = IF[FF];
          KF._captureService?.(KF, cF)
        }
        FF._gpuTimerEnd?.(cF), FF._cbs[0] = cF.finish(), FF._device.queue.submit(FF._cbs), FF._flushGpuRetirements?.(FF), FF.drawCallCount = KF, FF._gpuTimerResolve?.()
      } finally {
        FF._currentEncoder = void 0
      }
    }
  },
  56489: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      g: () => AF,
      j: () => KF
    });
    var KF = globalThis.GPUTextureUsage,
      sF = globalThis.GPUBufferUsage,
      AF = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  56551: (FF, cF, IF) => {
    function KF(FF) {
      sF(FF.splice(0))
    }

    function sF(FF) {
      for (const IF of FF) try {
        IF()
      } catch (cF) {
        console.error("GPU resource retirement failed.", cF)
      }
    }

    function AF(FF, cF) {
      FF._flushGpuRetirements ??= uF, (FF._retirements ??= []).push(cF)
    }

    function uF(FF) {
      const cF = FF._retirements;
      if (!cF) return;
      FF._retirements = null;
      const IF = FF._retiring ??= new Set;
      IF.add(cF), queueMicrotask((() => {
        FF._device.queue.onSubmittedWorkDone().then((() => {
          IF.delete(cF), KF(cF)
        })).catch((() => {}))
      }))
    }

    function iF(FF) {
      const cF = FF._retirements,
        IF = FF._retiring;
      FF._retirements = null, FF._retiring = null, cF && KF(cF), IF?.forEach(KF)
    }
    IF.d(cF, {
      d: () => iF,
      h: () => AF
    })
  },
  56537: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      f: () => uF,
      g: () => iF
    });
    var KF = IF(56489);

    function sF(FF) {
      const cF = FF.size;
      return "canvas" in cF ? cF.canvas : cF
    }

    function AF(FF) {
      return {
        _descriptor: FF,
        _resolveSize: sF,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function uF(FF, cF) {
      if (FF._eager) return void FF._syncEager?.(cF);
      iF(FF);
      const IF = FF._descriptor,
        {
          width: AF,
          height: uF
        } = (FF._resolveSize ?? sF)(IF);
      FF._width = AF, FF._height = uF;
      const bF = cF._device;
      IF.format && (FF._colorTexture = bF.createTexture({
        label: IF.lbl,
        size: {
          width: AF,
          height: uF
        },
        format: IF.format,
        sampleCount: IF.samples,
        usage: KF.j.RENDER_ATTACHMENT | KF.j.TEXTURE_BINDING | KF.j.COPY_SRC | KF.j.COPY_DST
      }), FF._colorView = FF._colorTexture.createView()), IF.dFormat && (FF._depthTexture = bF.createTexture({
        label: IF.lbl,
        size: {
          width: AF,
          height: uF
        },
        format: IF.dFormat,
        sampleCount: IF.samples,
        usage: KF.j.RENDER_ATTACHMENT | KF.j.TEXTURE_BINDING
      }), FF._depthView = FF._depthTexture.createView())
    }

    function iF(FF) {
      if (!FF || FF._eager && !FF._disposeAttachments) return;
      const cF = FF._colorTexture,
        IF = FF._depthTexture;
      if (FF._colorTexture = FF._depthTexture = null, FF._colorView = FF._depthView = null, FF._width = FF._height = 0, FF._disposeAttachments) FF._disposeAttachments(cF, IF);
      else try {
        cF?.destroy()
      } finally {
        !1 !== FF._ownsDepthTexture && IF?.destroy()
      }
    }
  },
  56562: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      h: () => sF,
      j: () => AF
    });
    var KF = Float32Array,
      sF = Float64Array,
      AF = Uint32Array
  },
  56570: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    var KF = 16
  },
  56485: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = null;

    function sF(FF) {
      for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), sF = 1; sF < cF; sF++) IF[sF - 1] = arguments[sF];
      const AF = new Error(KF?.(FF, IF) ?? `#${FF}`);
      throw AF.lite = IF, AF
    }
  },
  56512: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(56498);

    function sF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const IF = cF.compare,
        sF = cF.lodMinClamp ?? 0,
        AF = cF.lodMaxClamp ?? 32,
        uF = void 0 !== IF || 0 !== sF || 32 !== AF ? `${IF??""}:${sF}:${AF}` : "";
      return (0, KF.e)(FF, cF, uF)
    }
  },
  56494: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = null;

    function sF(FF) {
      const cF = KF ??= new WeakMap;
      cF.set(FF, (cF.get(FF) ?? 0) + 1)
    }

    function AF(FF) {
      sF(FF.texture)
    }
  },
  56498: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF
    });
    var KF = null,
      sF = "nearest",
      AF = "clamp-to-edge",
      uF = {
        minFilter: sF,
        magFilter: sF,
        mipmapFilter: sF,
        addressModeU: AF,
        addressModeV: AF,
        addressModeW: AF,
        maxAnisotropy: 1
      };

    function iF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const sF = FF._device,
        AF = KF ??= new WeakMap;
      let iF = AF.get(sF);
      iF || AF.set(sF, iF = new Map);
      let bF = IF;
      for (const KF in uF) {
        const FF = KF;
        bF += `:${cF[FF]??uF[FF]}`
      }
      let oF = iF.get(bF);
      return oF || iF.set(bF, oF = sF.createSampler(cF)), oF
    }
  },
  56555: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => yF,
      g: () => OF
    });
    var KF = IF(56537),
      sF = IF(56535);

    function AF(FF, cF) {
      cF._passes.length = 0, FF._currentProcessedTask = cF;
      try {
        cF.record()
      } finally {
        FF._currentProcessedTask = null
      }
    }
    var uF = IF(56562);

    function iF(FF) {
      const cF = FF.worldMatrixVersion;
      if (FF._viewVer === cF) return FF._viewCache;
      const IF = FF._viewCache,
        KF = FF.worldMatrix,
        sF = FF._useFloatingOrigin,
        AF = sF ? 0 : KF[12],
        uF = sF ? 0 : KF[13],
        iF = sF ? 0 : KF[14];
      return IF[0] = KF[0], IF[1] = KF[4], IF[2] = KF[8], IF[3] = 0, IF[4] = KF[1], IF[5] = KF[5], IF[6] = KF[9], IF[7] = 0, IF[8] = KF[2], IF[9] = KF[6], IF[10] = KF[10], IF[11] = 0, IF[12] = -(KF[0] * AF + KF[1] * uF + KF[2] * iF), IF[13] = -(KF[4] * AF + KF[5] * uF + KF[6] * iF), IF[14] = -(KF[8] * AF + KF[9] * uF + KF[10] * iF), IF[15] = 1, FF._viewVer = cF, IF
    }
    var bF = null;

    function oF(FF) {
      return FF._projFov === FF.fov && FF._projNear === FF.nearPlane && FF._projFar === FF.farPlane || (FF._projFov = FF.fov, FF._projNear = FF.nearPlane, FF._projFar = FF.farPlane, FF._projRev = (FF._projRev ?? 0) + 1), FF.worldMatrixVersion + (FF._projRev ?? 0)
    }

    function rF(FF, cF) {
      const IF = oF(FF);
      if (FF._projVer === IF && FF._projAspect === cF) return FF._projCache;
      const KF = FF._projCache;
      return null !== bF && FF.ortho ? bF(FF, cF, KF) : function(FF, cF, IF, KF, sF) {
        const AF = 1 / Math.tan(.5 * cF),
          uF = sF - KF;
        FF[0] = AF / IF, FF[5] = AF, FF[10] = -KF / uF, FF[11] = 1, FF[14] = sF * KF / uF
      }(KF, FF.fov, cF, FF.nearPlane, FF.farPlane), FF._projVer = IF, FF._projAspect = cF, KF
    }
    var GF = IF(56489);

    function kF(FF, cF, IF) {
      return FF._device.createBuffer({
        label: IF,
        size: (KF = cF, sF = 16, Math.ceil(KF / sF) * sF),
        usage: GF.e.UNIFORM | GF.e.COPY_DST
      });
      var KF, sF
    }
    var QF = IF(56551),
      YF = null;

    function zF(FF) {
      const cF = FF._device,
        IF = YF ??= new WeakMap;
      let KF = IF.get(cF);
      return KF || (KF = cF.createBindGroupLayout({
        label: "bB",
        entries: [{
          binding: 0,
          visibility: GF.g.VERTEX | GF.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: GF.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), IF.set(cF, KF)), KF
    }

    function BF(FF, cF, IF) {
      const KF = FF._device,
        sF = kF(FF, cF.byteLength, IF);
      try {
        KF.queue.writeBuffer(sF, 0, cF.buffer, cF.byteOffset, cF.byteLength)
      } catch (AF) {
        throw sF.destroy(), AF
      }
      return sF
    }
    var JF = IF(56570),
      SF = new uF.j(1),
      VF = new uF.d(SF.buffer);

    function tF(FF) {
      let cF = 0;
      for (const IF of FF) cF += IF._lightVersion ?? 0;
      return cF
    }

    function RF(FF, cF) {
      FF.fill(0);
      let IF = 0;
      for (const KF of cF) {
        if (IF >= JF.c) break;
        KF._writeLightUbo && (KF._writeLightUbo(FF, 4 + 16 * IF), IF++)
      }
      SF[0] = IF, FF[0] = VF[0]
    }

    function pF(FF, cF) {
      let IF = cF._lightGpuState;
      const KF = 16 + 16 * JF.c * 4;
      if (IF && IF._byteSize === KF) return IF;
      const sF = !IF;
      IF?._buffer.destroy();
      const AF = new uF.d(KF / 4);
      return RF(AF, cF.lights), FF._applyLightFoOffset?.(AF, cF), IF = {
        _buffer: BF(FF, AF),
        _scratch: AF,
        p_: tF(cF.lights) + (FF._lightFoVersion?.(cF) ?? 0),
        _listVersion: cF._lightListVersion ?? 0,
        _lightCount: cF.lights.length,
        _byteSize: KF
      }, cF._lightGpuState = IF, sF && cF._disposables.push((() => {
        cF._lightGpuState?._buffer.destroy(), cF._lightGpuState = void 0
      })), IF
    }

    function fF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const sF = cF;
      if (0 === KF && 16 === sF.length) return void FF.set(sF, IF);
      const AF = KF,
        uF = IF;
      FF[uF + 0] = sF[AF + 0], FF[uF + 1] = sF[AF + 1], FF[uF + 2] = sF[AF + 2], FF[uF + 3] = sF[AF + 3], FF[uF + 4] = sF[AF + 4], FF[uF + 5] = sF[AF + 5], FF[uF + 6] = sF[AF + 6], FF[uF + 7] = sF[AF + 7], FF[uF + 8] = sF[AF + 8], FF[uF + 9] = sF[AF + 9], FF[uF + 10] = sF[AF + 10], FF[uF + 11] = sF[AF + 11], FF[uF + 12] = sF[AF + 12], FF[uF + 13] = sF[AF + 13], FF[uF + 14] = sF[AF + 14], FF[uF + 15] = sF[AF + 15]
    }

    function MF(FF, cF, IF, KF, sF) {
      FF.fill(0);
      const AF = function(FF, cF) {
          const IF = oF(FF);
          if (FF._vpVer === IF && FF._vpAspect === cF) return FF._vpCache;
          const KF = FF._vpCache;
          return function(FF, cF, IF, KF, sF, AF) {
            const uF = IF[KF],
              iF = IF[KF + 1],
              bF = IF[KF + 2],
              oF = IF[KF + 3],
              rF = IF[KF + 4],
              GF = IF[KF + 5],
              kF = IF[KF + 6],
              QF = IF[KF + 7],
              YF = IF[KF + 8],
              zF = IF[KF + 9],
              BF = IF[KF + 10],
              JF = IF[KF + 11],
              SF = IF[KF + 12],
              VF = IF[KF + 13],
              tF = IF[KF + 14],
              RF = IF[KF + 15];
            let pF = sF[AF],
              fF = sF[AF + 1],
              MF = sF[AF + 2],
              eF = sF[AF + 3];
            FF[cF] = uF * pF + rF * fF + YF * MF + SF * eF, FF[cF + 1] = iF * pF + GF * fF + zF * MF + VF * eF, FF[cF + 2] = bF * pF + kF * fF + BF * MF + tF * eF, FF[cF + 3] = oF * pF + QF * fF + JF * MF + RF * eF, pF = sF[AF + 4], fF = sF[AF + 5], MF = sF[AF + 6], eF = sF[AF + 7], FF[cF + 4] = uF * pF + rF * fF + YF * MF + SF * eF, FF[cF + 5] = iF * pF + GF * fF + zF * MF + VF * eF, FF[cF + 6] = bF * pF + kF * fF + BF * MF + tF * eF, FF[cF + 7] = oF * pF + QF * fF + JF * MF + RF * eF, pF = sF[AF + 8], fF = sF[AF + 9], MF = sF[AF + 10], eF = sF[AF + 11], FF[cF + 8] = uF * pF + rF * fF + YF * MF + SF * eF, FF[cF + 9] = iF * pF + GF * fF + zF * MF + VF * eF, FF[cF + 10] = bF * pF + kF * fF + BF * MF + tF * eF, FF[cF + 11] = oF * pF + QF * fF + JF * MF + RF * eF, pF = sF[AF + 12], fF = sF[AF + 13], MF = sF[AF + 14], eF = sF[AF + 15], FF[cF + 12] = uF * pF + rF * fF + YF * MF + SF * eF, FF[cF + 13] = iF * pF + GF * fF + zF * MF + VF * eF, FF[cF + 14] = bF * pF + kF * fF + BF * MF + tF * eF, FF[cF + 15] = oF * pF + QF * fF + JF * MF + RF * eF
          }(KF, 0, rF(FF, cF), 0, iF(FF), 0), FF._vpVer = IF, FF._vpAspect = cF, KF
        }(KF, sF),
        uF = iF(KF),
        bF = KF.worldMatrix;
      fF(FF, AF, 0), fF(FF, uF, 16), cF.useFloatingOrigin ? (FF[32] = 0, FF[33] = 0, FF[34] = 0) : (FF[32] = bF[12], FF[33] = bF[13], FF[34] = bF[14]), FF[87] = cF.canvas.width;
      const GF = IF.imageProcessing;
      FF[76] = GF.exposure, FF[77] = GF.contrast, FF[78] = IF._envTextures?.lodGenerationScale ?? .8, FF[79] = +GF.toneMappingEnabled, FF[37] = cF.canvas.height
    }

    function eF(FF, cF) {
      return {
        _renderables: FF,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: cF
      }
    }

    function DF(FF, cF, IF) {
      FF.clr ??= !0;
      const sF = FF.rt._descriptor,
        AF = FF.depth?._descriptor,
        bF = {
          _colorFormat: sF.format,
          _depthStencilFormat: AF?.dFormat ?? sF.dFormat,
          _depthCompare: sF.depthCompare ?? AF?.depthCompare,
          _sampleCount: sF.samples
        },
        rF = {
          loadOp: "clear",
          storeOp: "store"
        },
        GF = {
          ...eF([], -1),
          name: FF.name,
          _config: FF,
          _ownsTargets: !FF.sharedRt,
          engine: cF,
          bB: IF,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [rF]
          },
          _colorAttachment: rF,
          _sceneUBO: kF(cF, 368),
          _suData: new uF.d(92),
          _sceneUboCacheKey: [],
          _targetSignature: bF,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (GF._disposed) throw new Error("RenderTask has been disposed.");
            GF._recordExplicit ? GF._recordExplicit(GF, !0) : xF(GF, !1 !== FF.autoMirror ? IF._renderables.slice() : GF._renderables, !0)
          },
          execute: () => function(FF, cF, IF) {
            if (!1 === FF.enabled) return 0;
            const KF = FF.bB;
            ! function(FF, cF, IF) {
              const KF = FF.bB;
              !1 !== FF._config.autoMirror && FF._lastVersion !== KF._renderableVersion && xF(FF, KF._renderables.slice());
              qF(FF, cF);
              const sF = FF._updateContext,
                AF = FF._config.cam ?? KF.camera;
              IF._colorFormat && (FF._config._skipClusteredLights || KF._clusteredLightUpdater?.(AF, sF.targetWidth, sF.targetHeight), function(FF, cF) {
                const IF = pF(FF, cF),
                  KF = tF(cF.lights) + (FF._lightFoVersion?.(cF) ?? 0),
                  sF = cF._lightListVersion ?? 0;
                KF === IF.p_ && sF === IF._listVersion && cF.lights.length === IF._lightCount || (IF.p_ = KF, IF._listVersion = sF, IF._lightCount = cF.lights.length, RF(IF._scratch, cF.lights), FF._applyLightFoOffset?.(IF._scratch, cF), FF._device.queue.writeBuffer(IF._buffer, 0, IF._scratch)), IF._buffer
              }(cF, KF));
              (function(FF, cF, IF, KF) {
                if (!KF) return;
                const sF = KF.viewport,
                  AF = FF._config.rt,
                  uF = (FF._config.cs ? cF.canvas.width / cF.canvas.height : AF._width / AF._height) * (sF ? sF.width / sF.height : 1),
                  iF = IF.fog,
                  bF = IF.imageProcessing,
                  rF = oF(KF),
                  GF = IF._envTextures,
                  kF = FF._sceneUboCacheKey;
                if (kF[0] === KF && kF[1] === iF && kF[2] === rF && kF[3] === uF && kF[4] === bF.exposure && kF[5] === bF.contrast && kF[6] === GF) return;
                kF[0] = KF, kF[1] = iF, kF[2] = rF, kF[3] = uF, kF[4] = bF.exposure, kF[5] = bF.contrast, kF[6] = GF;
                const QF = FF._suData;
                MF(QF, cF, IF, KF, uF);
                const YF = IF._sceneUboContributors;
                if (YF)
                  for (const oF of YF) oF(QF, IF);
                cF._device.queue.writeBuffer(FF._sceneUBO, 0, QF)
              })(FF, cF, KF, AF), sF.kcF = AF, FF._batchState?._reset(), PF(FF._opaqueBindings, sF), PF(FF._directBindings, sF), PF(FF._transparentBindings, sF), FF._batchState?._flush(cF),
                function(FF, cF) {
                  const IF = FF._transparentBindings;
                  if (IF.length <= 1 || !cF) return;
                  const KF = iF(cF);
                  for (const sF of IF) {
                    const FF = sF.renderable._worldCenter;
                    sF._sortDistance = FF ? FF[0] * KF[2] + FF[1] * KF[6] + FF[2] * KF[10] + KF[14] : 0
                  }
                  IF.sort(LF)
                }(FF, AF)
            }(FF, cF, IF);
            const sF = FF._colorAttachment,
              AF = FF._config;
            AF.rt._colorView && (AF.rt === KF.surface.scRT && (sF.view = AF.rt._colorView), sF.resolveTarget = AF.rst?._colorView ?? void 0, sF.clearValue = AF.clrColor ?? KF.clearColor, sF.loadOp = AF.clr ? "clear" : "load");
            if (FF._executeWithTransmission) return FF._executeWithTransmission(IF._sampleCount);
            const uF = cF._currentEncoder.beginRenderPass(FF._renderPassDescriptor),
              bF = aF(FF, uF);
            return uF.end(), bF
          }(GF, cF, bF),
          dispose() {
            if (GF._disposed) return;
            GF._disposed = !0;
            const cF = GF._pendingMeshes;
            cF && (cF.length = 0);
            for (const FF of GF._renderables) GF._retireRenderable?.(GF.engine, FF);
            GF._passes.length = GF._opaqueBindings.length = GF._directBindings.length = 0, GF._transparentBindings.length = GF._renderables.length = GF._ob.length = 0, GF._ownsTargets && ((0, KF.g)(FF.rt), (0, KF.g)(FF.rst)), FF.depth?._eager || (0, KF.g)(FF.depth);
            const IF = GF._sceneUBO;
            (0, QF.h)(GF.engine, (() => IF.destroy())), GF._batchState?._release(GF.engine), GF._batchState = void 0
          }
        };
      return GF
    }

    function LF(FF, cF) {
      return cF._sortDistance - FF._sortDistance || FF.renderable.order - cF.renderable.order
    }

    function CF(FF, cF) {
      return FF.renderable.order - cF.renderable.order
    }

    function xF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF._renderables,
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        AF = arguments.length > 4 ? arguments[4] : void 0;
      const uF = FF._config,
        iF = uF.rt,
        bF = FF._batchState,
        oF = eF(cF, FF.bB._renderableVersion);
      if (IF) {
        const cF = (cF, IF) => {
          cF && (IF || FF._ownsTargets || cF._eager) && (0, KF.f)(cF, FF.engine)
        };
        cF(iF), iF._descriptor.samples > 1 && cF(uF.rst), cF(uF.depth, !0)
      }
      const {
        _opaqueBindings: rF,
        _directBindings: GF,
        _transparentBindings: kF
      } = oF;
      try {
        for (const IF of cF) {
          const cF = IF.bind(FF.engine, FF._targetSignature);
          oF._batchState = FF._targetSignature._collectBatches?.(oF._batchState, cF), IF.isTransparent || IF._transmissive ? kF.push(cF) : IF._direct ? GF.push(cF) : rF.push(cF)
        }
        rF.sort(CF), GF.sort(CF), IF && qF(FF, FF.engine, !1)
      } catch (QF) {
        throw oF._batchState?._release(void 0, AF ?? [bF]), QF
      }
      return IF && (! function(FF, cF) {
        const IF = FF._config,
          KF = FF._colorAttachment;
        KF.view = cF._colorView, FF._renderPassDescriptor.colorAttachments = cF._colorView ? [KF] : [];
        const sF = IF.depth ?? cF,
          AF = sF._depthView;
        let uF;
        if (AF) {
          const FF = sF._descriptor,
            cF = (IF.depth ? sF._eager : !1 === IF.depthClear) ? "load" : "clear";
          uF = {
            view: AF,
            depthClearValue: FF.depthClearValue ?? 0,
            depthLoadOp: cF,
            depthStoreOp: "store"
          }, FF.dFormat?.includes("stencil") && (uF.stencilClearValue = 0, uF.stencilLoadOp = cF, uF.stencilStoreOp = "store")
        }
        FF._renderPassDescriptor.depthStencilAttachment = uF
      }(FF, iF), FF._updateContext.targetWidth = iF._width, FF._updateContext.targetHeight = iF._height), sF && (Object.assign(FF, oF), bF?._release(FF.engine, [oF._batchState])), oF
    }

    function aF(FF, cF) {
      const IF = FF.engine,
        KF = FF._config,
        AF = KF.rt,
        uF = FF.bB,
        iF = FF._opaqueBindings,
        bF = FF._ob,
        oF = FF._sceneBG;
      if (function(FF, cF, IF, KF) {
          const sF = cF?.viewport;
          if (!sF) return;
          const AF = Math.floor(sF.x * IF),
            uF = Math.floor((1 - sF.y - sF.height) * KF),
            iF = Math.ceil((sF.x + sF.width) * IF) - AF,
            bF = Math.ceil((1 - sF.y) * KF) - uF;
          FF.setViewport(AF, uF, iF, bF, 0, 1), FF.setScissorRect(AF, uF, iF, bF)
        }(cF, KF.cam ?? uF.camera, AF._width, AF._height), cF.setBindGroup(0, oF), FF._lastVis !== sF.d || !bF.length) {
        const cF = AF._descriptor,
          KF = IF._device.createRenderBundleEncoder({
            colorFormats: cF.format ? [cF.format] : [],
            depthStencilFormat: FF._targetSignature._depthStencilFormat,
            sampleCount: cF.samples
          });
        KF.setBindGroup(0, oF), TF(KF, iF, IF), bF[0] = KF.finish(), FF._lastVis = sF.d
      }
      let rF = iF.length;
      return cF.executeBundles(bF), cF.setBindGroup(0, oF), rF += TF(cF, FF._directBindings, IF), rF += TF(cF, FF._transparentBindings, IF), rF
    }

    function qF(FF, cF) {
      let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const KF = pF(cF, FF.bB)._buffer;
      if (KF === FF._lightsUBO) return;
      const sF = cF._device.createBindGroup({
        layout: zF(cF),
        entries: [{
          binding: 0,
          resource: {
            buffer: FF._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: KF
          }
        }]
      });
      FF._lightsUBO = KF, FF._sceneBG = sF, IF && (FF._ob = [])
    }

    function PF(FF, cF) {
      for (const IF of FF) IF.update?.(cF)
    }

    function TF(FF, cF, IF) {
      let KF = null,
        sF = 0;
      for (const AF of cF) {
        const cF = AF.renderable.mesh;
        cF && !1 === cF.visible || (AF.pipeline !== KF && (FF.setPipeline(AF.pipeline), KF = AF.pipeline), sF += AF.draw(FF, IF))
      }
      return sF
    }

    function dF(FF) {
      const cF = FF._materialSwapQueue;
      if (!cF[0] || FF._runtimeBuilds?.w) return;
      let KF, sF, AF;
      const uF = FF._renderables;
      for (const IF of cF) {
        const cF = IF.material;
        if (!cF) continue;
        const iF = IF._runtimeThinBuild;
        if (iF) {
          sF = iF(FF, IF, sF);
          continue
        }
        const bF = FF._groups.get(cF._buildGroup),
          oF = bF?.r;
        if (!oF) {
          (AF ??= []).push(IF);
          continue
        }
        if (bF._w?.(IF)) {
          (AF ??= []).push([IF, cF]);
          continue
        }
        const rF = FF._meshDisposables.get(IF);
        rF && (FF._meshDisposables.delete(IF), (0, QF.h)(FF.surface.engine, (() => rF.forEach((FF => FF())))));
        const GF = bF.o;
        let kF;
        for (let FF = uF.length; FF--;) uF[FF].mesh === IF && (kF = uF.splice(FF, 1)[0]);
        cF._csmGen = -~cF._csmGen;
        const YF = oF(FF, IF);
        if (GF) {
          const FF = GF.indexOf(kF);
          FF < 0 ? GF.push(YF) : GF[FF] = YF
        }
        KF = uF.push(YF)
      }
      if (KF && (uF.sort(((FF, cF) => FF.order - cF.order)), FF._renderableVersion++, FF._materialEpoch++), cF.length = 0, !AF) return sF;
      const iF = AF;
      return IF.e(715).then((() => IF(67167))).then((cF => {
        let {
          C: IF
        } = cF;
        return IF(FF, iF, sF)
      }), (cF => {
        const IF = FF._runtimeBuilds;
        IF ? IF._x(cF) : console.error(cF)
      }))
    }
    var XF = null;

    function yF(FF, cF) {
      const IF = FF.engine,
        sF = {
          _kind: "bB",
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
            IF.useFloatingOrigin && sF.camera && !sF.camera._useFloatingOrigin && (sF.camera._useFloatingOrigin = !0, sF.camera._viewVer = -1, sF.camera._vpVer = -1);
            const FF = sF.fixedDeltaMs > 0 ? sF.fixedDeltaMs : IF._currentDelta,
              cF = IF._currentEncoder;
            let KF = 0;
            for (const IF of sF._beforeRender) IF(FF);
            sF._materialSwapQueue.length && dF(sF);
            for (const AF of sF._prePasses) KF += AF.execute(cF, IF);
            for (const AF of sF._uniformUpdaters) AF.update(IF);
            sF._drawCallsPre = KF
          },
          _record: () => sF._frameGraph.execute(),
          _resize() {
            sF._frameGraph.build()
          }
        },
        uF = function() {
          const FF = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let cF = 0; cF < FF._tasks.length; cF++) AF(FF, FF._tasks[cF]);
              for (const cF of FF._tasks)
                for (const FF of cF._passes) FF._initialize()
            },
            execute() {
              let cF = 0;
              for (const IF of FF._tasks)
                if (!1 !== IF.executionEnabled)
                  if (IF.execute) cF += IF.execute();
                  else
                    for (const FF of IF._passes) cF += FF._execute();
              return cF
            },
            dispose() {
              for (const cF of FF._tasks) cF.dispose();
              FF._tasks.length = 0, FF._currentProcessedTask = null
            }
          };
          return FF
        }();
      if (sF._frameGraph = uF, !1 !== cF?.defaultRenderTask) {
        const cF = FF.msaaSamples > 1,
          AF = cF ? (0, KF.c)({
            lbl: "scene-color",
            format: FF.format,
            dFormat: "depth24plus-stencil8",
            samples: FF.msaaSamples,
            size: FF
          }) : FF.scRT,
          iF = cF ? void 0 : (0, KF.c)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: FF
          });
        ! function(FF, cF) {
          FF._tasks.push(cF)
        }(uF, DF({
          name: "bB",
          rt: AF,
          rst: cF ? FF.scRT : void 0,
          depth: iF
        }, IF, sF))
      }
      return sF._disposables.push((() => uF.dispose())), sF
    }
    async function lF(FF) {
      const cF = FF;
      for (cF._built || (cF._materialSwapQueue.length = 0); cF._deferredBuilders.length;) {
        const FF = cF._deferredBuilders.splice(0);
        await Promise.all(FF.map((FF => FF())))
      }
      await dF(cF), XF?.get(cF)?.() || (cF._runtimeBuilds?._e(), cF._renderableVersion++, cF._built = !0), await (cF._rebuildHook?.(cF))
    }
    var HF = null;
    async function OF(FF) {
      const cF = FF,
        KF = cF.surface;
      (0, sF.h)(KF, cF) || (await lF(FF), cF._renderables.sort(UF), await Promise.all(cF._frameGraph._tasks.map((FF => FF._preload?.()))), HF && await HF(cF), cF._frameGraph.build(), KF._renderingContexts[0] && (await IF.e(713).then((() => IF(67156)))).configureSwapchainOverlayScene(KF, cF), XF?.get(cF)?.() || (0, sF.k)(KF, cF))
    }
    var UF = (FF, cF) => FF.order - cF.order
  },
  56528: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      g: () => rF
    });
    var KF = IF(56485),
      sF = IF(56489),
      AF = IF(56494),
      uF = IF(56498),
      iF = IF(56507),
      bF = IF(56509);

    function oF(FF, cF, IF) {
      let iF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (cF < 1 || IF < 1) && (0, KF.b)(676, cF, IF);
      const oF = FF._device,
        rF = iF.mipMaps ?? !1,
        GF = iF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        kF = rF ? (0, bF.c)(cF, IF) : 1,
        QF = oF.createTexture({
          size: {
            width: cF,
            height: IF
          },
          format: GF,
          mipLevelCount: kF,
          usage: sF.j.TEXTURE_BINDING | sF.j.COPY_DST | sF.j.RENDER_ATTACHMENT
        }),
        YF = {
          addressModeU: iF.addressModeU ?? "clamp-to-edge",
          addressModeV: iF.addressModeV ?? "clamp-to-edge",
          minFilter: iF.minFilter ?? "linear",
          magFilter: iF.magFilter ?? "linear",
          mipmapFilter: rF ? "linear" : "nearest"
        },
        zF = (0, uF.e)(FF, YF),
        BF = {
          texture: QF,
          view: QF.createView(),
          sampler: zF,
          width: cF,
          height: IF
        };
      return (0, AF.b)(BF), FF._dlr && FF._dlr.t(BF, {
        kind: "dynamic",
        width: cF,
        height: IF,
        format: GF,
        levels: kF,
        samplerDesc: YF,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), BF
    }

    function rF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const sF = KF.invertY ?? !0,
        AF = KF.premultiplyAlpha ?? !1;
      FF._device.queue.copyExternalImageToTexture({
        source: IF,
        flipY: sF
      }, {
        texture: cF.texture,
        premultipliedAlpha: AF
      }, [cF.width, cF.height]);
      const uF = cF._recoverySource;
      uF && "dynamic" === uF.kind && (uF.source = IF, uF.flipY = sF, uF.premultipliedAlpha = AF), cF.texture.mipLevelCount > 1 && (0, iF.generateMipmaps)(FF, cF.texture)
    }
  },
  56519: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF
    });
    var KF = IF(56485),
      sF = IF(56489),
      AF = IF(56494),
      uF = IF(56498),
      iF = IF(56509);
    async function bF(FF, cF) {
      let bF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [oF, rF] = function(FF) {
        const cF = FF,
          IF = [
            [cF.displayWidth, cF.displayHeight],
            [cF.videoWidth, cF.videoHeight],
            [cF.naturalWidth, cF.naturalHeight],
            [cF.width, cF.height]
          ];
        for (const [KF, sF] of IF)
          if (void 0 !== KF && void 0 !== sF && Number.isInteger(KF) && Number.isInteger(sF) && KF > 0 && sF > 0) return [KF, sF];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(cF), [GF, kF] = function(FF, cF, IF) {
        if (void 0 === IF) return [FF, cF];
        if (!Number.isInteger(IF) || IF < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${IF})`);
        if (Math.max(FF, cF) <= IF) return [FF, cF];
        const KF = IF / Math.max(FF, cF);
        return FF >= cF ? [IF, Math.max(1, Math.round(cF * KF))] : [Math.max(1, Math.round(FF * KF)), IF]
      }(oF, rF, bF.maxDimension), QF = bF.mipMaps ?? !0, YF = bF.premultiplyAlpha ?? !1;
      let zF = cF,
        BF = null;
      const JF = {
        texture: null
      };
      try {
        GF === oF && kF === rF || (BF = await createImageBitmap(cF, {
          resizeWidth: GF,
          resizeHeight: kF,
          resizeQuality: "high",
          premultiplyAlpha: YF ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), zF = BF);
        const SF = FF._device,
          VF = bF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          tF = QF ? (0, iF.c)(GF, kF) : 1,
          RF = tF > 1 ? (await Promise.resolve().then((() => IF(56507)))).generateMipmaps : null,
          pF = {
            addressModeU: bF.addressModeU ?? "repeat",
            addressModeV: bF.addressModeV ?? "repeat",
            minFilter: bF.minFilter ?? "linear",
            magFilter: bF.magFilter ?? "linear",
            mipmapFilter: QF ? "linear" : "nearest"
          };
        pF.maxAnisotropy = "linear" === pF.minFilter && "linear" === pF.magFilter && "linear" === pF.mipmapFilter ? 4 : 1;
        const fF = bF.invertY ?? !0,
          MF = async cF => {
            let IF;
            SF.pushErrorScope("validation"), SF.pushErrorScope("out-of-memory");
            let AF = null;
            try {
              const IF = JF.texture = SF.createTexture({
                size: {
                  width: GF,
                  height: kF
                },
                format: VF,
                mipLevelCount: tF,
                usage: sF.j.TEXTURE_BINDING | sF.j.COPY_DST | sF.j.RENDER_ATTACHMENT
              });
              SF.queue.copyExternalImageToTexture({
                source: cF,
                flipY: fF
              }, {
                texture: IF,
                premultipliedAlpha: YF
              }, {
                width: GF,
                height: kF
              }), RF && RF(FF, IF), AF = (0, uF.e)(FF, pF)
            } catch (QF) {
              IF = QF
            }
            const [iF, bF] = await Promise.all([SF.popErrorScope(), SF.popErrorScope()]);
            if (IF) throw IF;
            const oF = bF ?? iF;
            if (oF) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${oF.message}`, {
              cause: oF
            });
            const rF = JF.texture;
            return rF && AF || (0, KF.b)(677), {
              texture: rF,
              view: rF.createView(),
              sampler: AF,
              width: GF,
              height: kF
            }
          }, eF = await (FF._dlr?.x(zF, GF, kF, VF, tF, pF, fF, YF, MF)) ?? await MF(zF);
        return (0, AF.b)(eF), eF
      } catch (SF) {
        throw JF.texture?.destroy(), SF
      } finally {
        BF?.close()
      }
    }
  },
  56507: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      generateMipmaps: () => QF,
      recordMipmaps: () => YF
    });
    var KF = IF(56489),
      sF = IF(56498),
      AF = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var uF = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      iF = null,
      bF = null,
      oF = null,
      rF = null,
      GF = null;

    function kF(FF) {
      const cF = FF._device;
      cF !== GF && (iF?.clear(), iF = null, bF = null, oF = null, rF = null, GF = null, GF = cF), bF ??= cF.createShaderModule({
        code: uF
      }), oF ??= function(FF) {
        return (0, sF.e)(FF, AF)
      }(FF), rF ??= cF.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: KF.g.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: KF.g.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function QF(FF, cF, IF) {
      const KF = FF._device,
        sF = KF.createCommandEncoder();
      YF(FF, cF, sF, IF), KF.queue.submit([sF.finish()])
    }

    function YF(FF, cF, IF, KF) {
      if (cF.mipLevelCount <= 1) return;
      const sF = FF._device,
        AF = function(FF, cF) {
          const IF = FF._device;
          kF(FF), iF ??= new Map;
          let KF = iF.get(cF);
          return KF || (KF = IF.createRenderPipeline({
            layout: IF.createPipelineLayout({
              bindGroupLayouts: [rF]
            }),
            vertex: {
              module: bF,
              entryPoint: "vs"
            },
            fragment: {
              module: bF,
              entryPoint: "fs",
              targets: [{
                format: cF
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), iF.set(cF, KF)), KF
        }(FF, cF.format),
        uF = null != KF ? {
          dimension: "2d",
          baseArrayLayer: KF,
          arrayLayerCount: 1
        } : {};
      for (let iF = 1; iF < cF.mipLevelCount; iF++) {
        const FF = cF.createView({
            baseMipLevel: iF - 1,
            mipLevelCount: 1,
            ...uF
          }),
          KF = cF.createView({
            baseMipLevel: iF,
            mipLevelCount: 1,
            ...uF
          }),
          bF = sF.createBindGroup({
            layout: rF,
            entries: [{
              binding: 0,
              resource: FF
            }, {
              binding: 1,
              resource: oF
            }]
          }),
          GF = IF.beginRenderPass({
            colorAttachments: [{
              view: KF,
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
        GF.setPipeline(AF), GF.setBindGroup(0, bF), GF.draw(3), GF.end()
      }
    }
  },
  56509: (FF, cF, IF) => {
    function KF(FF, cF) {
      return Math.floor(Math.log2(Math.max(FF, cF))) + 1
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  56477: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      g: () => rF
    });
    var KF = IF(56485),
      sF = IF(56489),
      AF = IF(56494),
      uF = IF(56498),
      iF = IF(56507),
      bF = IF(56509);

    function oF(FF, cF, IF, iF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (cF < 1 || IF < 1 || iF < 1) && (0, KF.b)(722, cF, IF, iF);
      const rF = FF._device,
        GF = oF.mipMaps ?? !0,
        kF = oF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        QF = rF.createTexture({
          size: {
            width: cF,
            height: IF,
            depthOrArrayLayers: iF
          },
          dimension: "2d",
          format: kF,
          mipLevelCount: GF ? (0, bF.c)(cF, IF) : 1,
          usage: sF.j.TEXTURE_BINDING | sF.j.COPY_DST | sF.j.RENDER_ATTACHMENT
        }),
        YF = (0, uF.e)(FF, {
          addressModeU: oF.addressModeU ?? "repeat",
          addressModeV: oF.addressModeV ?? "repeat",
          minFilter: oF.minFilter ?? "linear",
          magFilter: oF.magFilter ?? "linear",
          mipmapFilter: GF ? "linear" : "nearest"
        }),
        zF = {
          texture: QF,
          view: QF.createView({
            dimension: "2d-array"
          }),
          sampler: YF,
          width: cF,
          height: IF,
          layers: iF
        };
      return (0, AF.b)(zF), zF
    }

    function rF(FF, cF, IF, sF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (IF < 0 || IF >= cF.layers || (0 | IF) !== IF) && (0, KF.b)(723, cF.layers, IF);
      const uF = AF.invertY ?? !0,
        bF = AF.premultiplyAlpha ?? !1;
      FF._device.queue.copyExternalImageToTexture({
        source: sF,
        flipY: uF
      }, {
        texture: cF.texture,
        origin: [0, 0, IF],
        premultipliedAlpha: bF
      }, [cF.width, cF.height, 1]), cF.texture.mipLevelCount > 1 && (0, iF.generateMipmaps)(FF, cF.texture, IF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);