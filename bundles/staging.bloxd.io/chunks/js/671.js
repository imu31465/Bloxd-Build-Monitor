export const id = 671;
export const ids = [671];
export const modules = {
  57967: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(57957),
      ON = eN(57972);

    function VN(NN) {
      (0, ON.b)(NN), (0, tN.p)(NN);
      const nN = NN._surfaces;
      for (const eN of nN) eN._renderingContexts.length = 0, eN._ro?.disconnect(), eN._context.unconfigure();
      nN.length = 0;
      try {
        NN._disposeManagedResources?.(), NN._disposeStorageBuffers?.()
      } finally {
        NN._device.destroy()
      }
    }
  },
  57957: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      f: () => hN,
      j: () => LN,
      k: () => BN,
      l: () => YN,
      m: () => RN,
      p: () => XN
    });
    var tN = eN(57906);
    var ON = "Babylon Lite v1.32.0",
      VN = eN(57963);

    function uN(NN) {
      return "clientWidth" in NN
    }
    var KN = 1;

    function HN(NN, nN, eN) {
      const HN = nN.getContext("webgpu");
      HN || (0, tN.b)(54), uN(nN) && nN.setAttribute("data-engine", ON);
      const FN = eN?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        fN = eN?.srgb ? (rN = FN).endsWith("-srgb") ? rN : `${rN}-srgb` : FN;
      var rN;
      const dN = eN?.alphaMode ?? "opaque";
      HN.configure({
        device: NN._device,
        format: FN,
        alphaMode: dN,
        viewFormats: [fN]
      });
      const LN = 1 === eN?.msaaSamples ? 1 : 4,
        BN = (0, VN.e)({
          lbl: "swapchain",
          format: fN,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return BN._eager = !0, {
        engine: NN,
        canvas: nN,
        format: fN,
        msaaSamples: LN,
        scRT: BN,
        maxDevicePixelRatio: eN?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: KN++,
        _context: HN,
        _configureFormat: FN,
        _alphaMode: dN,
        _renderingContexts: []
      }
    }

    function FN(NN) {
      const nN = NN._context.getCurrentTexture(),
        eN = NN.scRT;
      eN._colorTexture = nN, eN._colorView = nN.createView({
        format: NN.format
      }), eN._width = nN.width, eN._height = nN.height
    }

    function fN(NN) {
      const nN = NN.canvas;
      if (!uN(nN)) return;
      const eN = NN._w ?? nN.clientWidth,
        tN = NN._h ?? nN.clientHeight;
      if (!(eN > 0 && tN > 0)) return;
      const ON = Math.min(globalThis.devicePixelRatio || 1, NN.maxDevicePixelRatio);
      rN(NN, eN * ON | 0, tN * ON | 0)
    }

    function rN(NN, nN, eN) {
      const tN = NN.canvas,
        ON = 0 | nN,
        VN = 0 | eN;
      if (ON > 0 && VN > 0 && (ON !== tN.width || VN !== tN.height)) {
        tN.width = ON, tN.height = VN, NN.scRT._width = ON, NN.scRT._height = VN;
        for (const nN of NN._renderingContexts) nN._resize?.()
      }
    }
    var dN = 0;

    function LN(NN, nN) {
      return -1 !== NN._renderingContexts.indexOf(nN)
    }

    function BN(NN, nN) {
      return -1 === NN._renderingContexts.indexOf(nN) && (NN._renderingContexts.push(nN), !0)
    }
    var jN = null;
    var TN = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function hN(NN, nN) {
      const VN = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...jN ? jN() : {}
      });
      VN || (0, tN.b)(47);
      const uN = jN?.deviceFeatures?.(VN, nN) ?? function(NN) {
          return TN.filter((nN => NN.features.has(nN)))
        }(VN),
        KN = await VN.requestDevice({
          requiredFeatures: uN,
          requiredLimits: nN?.requiredLimits
        });
      console.log(`${ON} - WebGPU engine`);
      const rN = !!nN?.useHighPrecisionMatrix,
        dN = !!nN?.useFloatingOrigin;
      if (dN && !rN && (0, tN.b)(48), rN) {
        const {
          allocateF64Mat4: NN
        } = await eN.e(723).then((() => eN(68635)));
        0
      }
      let LN, BN, hN, RN;
      if (dN) {
        const [{
          wrapRenderableForFO: NN,
          lightFoVersion: nN,
          applyLightFoOffset: tN
        }, {
          makePackMeshWorld: ON
        }] = await Promise.all([eN.e(724).then((() => eN(68643))), eN.e(725).then((() => eN(68652)))]);
        LN = NN, BN = ON, hN = nN, RN = tN
      }
      const XN = {
          _device: KN
        },
        YN = [XN];
      return Object.assign(XN, {
        engine: XN,
        surfaces: YN,
        _surfaces: YN,
        _device: KN,
        _options: nN,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: rN,
        useFloatingOrigin: dN,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: LN,
        _makePackMeshWorld: BN,
        _lightFoVersion: hN,
        _applyLightFoOffset: RN
      }, HN(XN, NN, nN)), fN(XN), FN(XN), XN
    }

    function RN(NN, nN, eN) {
      rN(NN, nN, eN)
    }

    function XN(NN) {
      NN._animFrameId && cancelAnimationFrame(NN._animFrameId), NN._animFrameId = 0, NN._renderFn = null, NN._flushGpuRetirements?.(NN)
    }

    function YN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NN.surfaces;
      if (eN !== NN.surfaces)
        for (let ON = eN.length; ON--;) eN[ON].engine !== NN && (0, tN.b)(49);
      gN(NN, nN, eN)
    }

    function gN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NN._surfaces,
        tN = 0;
      for (let VN = eN.length; VN--;) tN += eN[VN]._renderingContexts.length;
      if (!tN) return NN.drawCallCount = 0, NN._flushGpuRetirements?.(NN);
      const ON = NN._device.createCommandEncoder({
        label: "frame"
      });
      NN._currentEncoder = ON, NN._currentDelta = nN;
      try {
        NN._gpuTimerBegin?.(ON), tN = 0;
        for (let NN = 0; NN < eN.length; NN++) {
          const nN = eN[NN];
          nN._capturePreFrame?.(nN), FN(nN);
          const ON = nN._renderingContexts;
          for (let NN = 0; NN < ON.length; NN++) {
            const nN = ON[NN];
            nN._update(), tN += nN._drawCallsPre + nN._record()
          }
        }
        const nN = NN._currentEncoder;
        for (let NN = 0; NN < eN.length; NN++) {
          const tN = eN[NN];
          tN._captureService?.(tN, nN)
        }
        NN._gpuTimerEnd?.(nN), NN._cbs[0] = nN.finish(), NN._device.queue.submit(NN._cbs), NN._flushGpuRetirements?.(NN), NN.drawCallCount = tN, NN._gpuTimerResolve?.()
      } finally {
        NN._currentEncoder = void 0
      }
    }
  },
  57914: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      d: () => VN,
      f: () => tN
    });
    var tN = globalThis.GPUTextureUsage,
      ON = globalThis.GPUBufferUsage,
      VN = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  57972: (NN, nN, eN) => {
    function tN(NN) {
      ON(NN.splice(0))
    }

    function ON(NN) {
      for (const eN of NN) try {
        eN()
      } catch (nN) {
        console.error("GPU resource retirement failed.", nN)
      }
    }

    function VN(NN, nN) {
      NN._flushGpuRetirements ??= uN, (NN._retirements ??= []).push(nN)
    }

    function uN(NN) {
      const nN = NN._retirements;
      if (!nN) return;
      NN._retirements = null;
      const eN = NN._retiring ??= new Set;
      eN.add(nN), queueMicrotask((() => {
        NN._device.queue.onSubmittedWorkDone().then((() => {
          eN.delete(nN), tN(nN)
        })).catch((() => {}))
      }))
    }

    function KN(NN) {
      const nN = NN._retirements,
        eN = NN._retiring;
      NN._retirements = null, NN._retiring = null, nN && tN(nN), eN?.forEach(tN)
    }
    eN.d(nN, {
      b: () => KN,
      c: () => VN
    })
  },
  57963: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      h: () => uN,
      k: () => KN
    });
    var tN = eN(57914);

    function ON(NN) {
      const nN = NN.size;
      return "canvas" in nN ? nN.canvas : nN
    }

    function VN(NN) {
      return {
        _descriptor: NN,
        _resolveSize: ON,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function uN(NN, nN) {
      if (NN._eager) return void NN._syncEager?.(nN);
      KN(NN);
      const eN = NN._descriptor,
        {
          width: VN,
          height: uN
        } = (NN._resolveSize ?? ON)(eN);
      NN._width = VN, NN._height = uN;
      const HN = nN._device;
      eN.format && (NN._colorTexture = HN.createTexture({
        label: eN.lbl,
        size: {
          width: VN,
          height: uN
        },
        format: eN.format,
        sampleCount: eN.samples,
        usage: tN.f.RENDER_ATTACHMENT | tN.f.TEXTURE_BINDING | tN.f.COPY_SRC | tN.f.COPY_DST
      }), NN._colorView = NN._colorTexture.createView()), eN.dFormat && (NN._depthTexture = HN.createTexture({
        label: eN.lbl,
        size: {
          width: VN,
          height: uN
        },
        format: eN.dFormat,
        sampleCount: eN.samples,
        usage: tN.f.RENDER_ATTACHMENT | tN.f.TEXTURE_BINDING
      }), NN._depthView = NN._depthTexture.createView())
    }

    function KN(NN) {
      if (!NN || NN._eager && !NN._disposeAttachments) return;
      const nN = NN._colorTexture,
        eN = NN._depthTexture;
      if (NN._colorTexture = NN._depthTexture = null, NN._colorView = NN._depthView = null, NN._width = NN._height = 0, NN._disposeAttachments) NN._disposeAttachments(nN, eN);
      else try {
        nN?.destroy()
      } finally {
        !1 !== NN._ownsDepthTexture && eN?.destroy()
      }
    }
  },
  57983: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      f: () => ON,
      g: () => VN
    });
    var tN = Float32Array,
      ON = Float64Array,
      VN = Uint32Array
  },
  57985: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    var tN = 16
  },
  57906: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = null;

    function ON(NN) {
      for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), ON = 1; ON < nN; ON++) eN[ON - 1] = arguments[ON];
      const VN = new Error(tN?.(NN, eN) ?? `#${NN}`);
      throw VN.lite = eN, VN
    }
  },
  57940: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(57924);

    function ON(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eN = nN.compare,
        ON = nN.lodMinClamp ?? 0,
        VN = nN.lodMaxClamp ?? 32,
        uN = void 0 !== eN || 0 !== ON || 32 !== VN ? `${eN??""}:${ON}:${VN}` : "";
      return (0, tN.c)(NN, nN, uN)
    }
  },
  57920: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = null;

    function ON(NN) {
      const nN = tN ??= new WeakMap;
      nN.set(NN, (nN.get(NN) ?? 0) + 1)
    }

    function VN(NN) {
      ON(NN.texture)
    }
  },
  57924: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN
    });
    var tN = null,
      ON = "nearest",
      VN = "clamp-to-edge",
      uN = {
        minFilter: ON,
        magFilter: ON,
        mipmapFilter: ON,
        addressModeU: VN,
        addressModeV: VN,
        addressModeW: VN,
        maxAnisotropy: 1
      };

    function KN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const ON = NN._device,
        VN = tN ??= new WeakMap;
      let KN = VN.get(ON);
      KN || VN.set(ON, KN = new Map);
      let HN = eN;
      for (const tN in uN) {
        const NN = tN;
        HN += `:${nN[NN]??uN[NN]}`
      }
      let FN = KN.get(HN);
      return FN || KN.set(HN, FN = ON.createSampler(nN)), FN
    }
  },
  57980: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => vN,
      g: () => kN
    });
    var tN = eN(57963),
      ON = eN(57957);

    function VN(NN, nN) {
      nN._passes.length = 0, NN._currentProcessedTask = nN;
      try {
        nN.record()
      } finally {
        NN._currentProcessedTask = null
      }
    }
    var uN = eN(57983);

    function KN(NN) {
      const nN = NN.worldMatrixVersion;
      if (NN._viewVer === nN) return NN._viewCache;
      const eN = NN._viewCache,
        tN = NN.worldMatrix,
        ON = NN._useFloatingOrigin,
        VN = ON ? 0 : tN[12],
        uN = ON ? 0 : tN[13],
        KN = ON ? 0 : tN[14];
      return eN[0] = tN[0], eN[1] = tN[4], eN[2] = tN[8], eN[3] = 0, eN[4] = tN[1], eN[5] = tN[5], eN[6] = tN[9], eN[7] = 0, eN[8] = tN[2], eN[9] = tN[6], eN[10] = tN[10], eN[11] = 0, eN[12] = -(tN[0] * VN + tN[1] * uN + tN[2] * KN), eN[13] = -(tN[4] * VN + tN[5] * uN + tN[6] * KN), eN[14] = -(tN[8] * VN + tN[9] * uN + tN[10] * KN), eN[15] = 1, NN._viewVer = nN, eN
    }
    var HN = null;

    function FN(NN) {
      return NN._projFov === NN.fov && NN._projNear === NN.nearPlane && NN._projFar === NN.farPlane || (NN._projFov = NN.fov, NN._projNear = NN.nearPlane, NN._projFar = NN.farPlane, NN._projRev = (NN._projRev ?? 0) + 1), NN.worldMatrixVersion + (NN._projRev ?? 0)
    }

    function fN(NN, nN) {
      const eN = FN(NN);
      if (NN._projVer === eN && NN._projAspect === nN) return NN._projCache;
      const tN = NN._projCache;
      return null !== HN && NN.ortho ? HN(NN, nN, tN) : function(NN, nN, eN, tN, ON) {
        const VN = 1 / Math.tan(.5 * nN),
          uN = ON - tN;
        NN[0] = VN / eN, NN[5] = VN, NN[10] = -tN / uN, NN[11] = 1, NN[14] = ON * tN / uN
      }(tN, NN.fov, nN, NN.nearPlane, NN.farPlane), NN._projVer = eN, NN._projAspect = nN, tN
    }
    var rN = eN(57914);

    function dN(NN, nN, eN) {
      return NN._device.createBuffer({
        label: eN,
        size: (tN = nN, ON = 16, Math.ceil(tN / ON) * ON),
        usage: rN.b.UNIFORM | rN.b.COPY_DST
      });
      var tN, ON
    }
    var LN = eN(57972),
      BN = null;

    function jN(NN) {
      const nN = NN._device,
        eN = BN ??= new WeakMap;
      let tN = eN.get(nN);
      return tN || (tN = nN.createBindGroupLayout({
        label: "VT",
        entries: [{
          binding: 0,
          visibility: rN.d.VERTEX | rN.d.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: rN.d.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), eN.set(nN, tN)), tN
    }

    function TN(NN, nN, eN) {
      const tN = NN._device,
        ON = dN(NN, nN.byteLength, eN);
      try {
        tN.queue.writeBuffer(ON, 0, nN.buffer, nN.byteOffset, nN.byteLength)
      } catch (VN) {
        throw ON.destroy(), VN
      }
      return ON
    }
    var hN = eN(57985),
      RN = new uN.g(1),
      XN = new uN.c(RN.buffer);

    function YN(NN) {
      let nN = 0;
      for (const eN of NN) nN += eN._lightVersion ?? 0;
      return nN
    }

    function gN(NN, nN) {
      NN.fill(0);
      let eN = 0;
      for (const tN of nN) {
        if (eN >= hN.e) break;
        tN._writeLightUbo && (tN._writeLightUbo(NN, 4 + 16 * eN), eN++)
      }
      RN[0] = eN, NN[0] = XN[0]
    }

    function JN(NN, nN) {
      let eN = nN._lightGpuState;
      const tN = 16 + 16 * hN.e * 4;
      if (eN && eN._byteSize === tN) return eN;
      const ON = !eN;
      eN?._buffer.destroy();
      const VN = new uN.c(tN / 4);
      return gN(VN, nN.lights), NN._applyLightFoOffset?.(VN, nN), eN = {
        _buffer: TN(NN, VN),
        _scratch: VN,
        E1: YN(nN.lights) + (NN._lightFoVersion?.(nN) ?? 0),
        _listVersion: nN._lightListVersion ?? 0,
        _lightCount: nN.lights.length,
        _byteSize: tN
      }, nN._lightGpuState = eN, ON && nN._disposables.push((() => {
        nN._lightGpuState?._buffer.destroy(), nN._lightGpuState = void 0
      })), eN
    }

    function iN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const ON = nN;
      if (0 === tN && 16 === ON.length) return void NN.set(ON, eN);
      const VN = tN,
        uN = eN;
      NN[uN + 0] = ON[VN + 0], NN[uN + 1] = ON[VN + 1], NN[uN + 2] = ON[VN + 2], NN[uN + 3] = ON[VN + 3], NN[uN + 4] = ON[VN + 4], NN[uN + 5] = ON[VN + 5], NN[uN + 6] = ON[VN + 6], NN[uN + 7] = ON[VN + 7], NN[uN + 8] = ON[VN + 8], NN[uN + 9] = ON[VN + 9], NN[uN + 10] = ON[VN + 10], NN[uN + 11] = ON[VN + 11], NN[uN + 12] = ON[VN + 12], NN[uN + 13] = ON[VN + 13], NN[uN + 14] = ON[VN + 14], NN[uN + 15] = ON[VN + 15]
    }

    function wN(NN, nN, eN, tN, ON) {
      NN.fill(0);
      const VN = function(NN, nN) {
          const eN = FN(NN);
          if (NN._vpVer === eN && NN._vpAspect === nN) return NN._vpCache;
          const tN = NN._vpCache;
          return function(NN, nN, eN, tN, ON, VN) {
            const uN = eN[tN],
              KN = eN[tN + 1],
              HN = eN[tN + 2],
              FN = eN[tN + 3],
              fN = eN[tN + 4],
              rN = eN[tN + 5],
              dN = eN[tN + 6],
              LN = eN[tN + 7],
              BN = eN[tN + 8],
              jN = eN[tN + 9],
              TN = eN[tN + 10],
              hN = eN[tN + 11],
              RN = eN[tN + 12],
              XN = eN[tN + 13],
              YN = eN[tN + 14],
              gN = eN[tN + 15];
            let JN = ON[VN],
              iN = ON[VN + 1],
              wN = ON[VN + 2],
              ZN = ON[VN + 3];
            NN[nN] = uN * JN + fN * iN + BN * wN + RN * ZN, NN[nN + 1] = KN * JN + rN * iN + jN * wN + XN * ZN, NN[nN + 2] = HN * JN + dN * iN + TN * wN + YN * ZN, NN[nN + 3] = FN * JN + LN * iN + hN * wN + gN * ZN, JN = ON[VN + 4], iN = ON[VN + 5], wN = ON[VN + 6], ZN = ON[VN + 7], NN[nN + 4] = uN * JN + fN * iN + BN * wN + RN * ZN, NN[nN + 5] = KN * JN + rN * iN + jN * wN + XN * ZN, NN[nN + 6] = HN * JN + dN * iN + TN * wN + YN * ZN, NN[nN + 7] = FN * JN + LN * iN + hN * wN + gN * ZN, JN = ON[VN + 8], iN = ON[VN + 9], wN = ON[VN + 10], ZN = ON[VN + 11], NN[nN + 8] = uN * JN + fN * iN + BN * wN + RN * ZN, NN[nN + 9] = KN * JN + rN * iN + jN * wN + XN * ZN, NN[nN + 10] = HN * JN + dN * iN + TN * wN + YN * ZN, NN[nN + 11] = FN * JN + LN * iN + hN * wN + gN * ZN, JN = ON[VN + 12], iN = ON[VN + 13], wN = ON[VN + 14], ZN = ON[VN + 15], NN[nN + 12] = uN * JN + fN * iN + BN * wN + RN * ZN, NN[nN + 13] = KN * JN + rN * iN + jN * wN + XN * ZN, NN[nN + 14] = HN * JN + dN * iN + TN * wN + YN * ZN, NN[nN + 15] = FN * JN + LN * iN + hN * wN + gN * ZN
          }(tN, 0, fN(NN, nN), 0, KN(NN), 0), NN._vpVer = eN, NN._vpAspect = nN, tN
        }(tN, ON),
        uN = KN(tN),
        HN = tN.worldMatrix;
      iN(NN, VN, 0), iN(NN, uN, 16), nN.useFloatingOrigin ? (NN[32] = 0, NN[33] = 0, NN[34] = 0) : (NN[32] = HN[12], NN[33] = HN[13], NN[34] = HN[14]), NN[87] = nN.canvas.width;
      const rN = eN.imageProcessing;
      NN[76] = rN.exposure, NN[77] = rN.contrast, NN[78] = eN._envTextures?.lodGenerationScale ?? .8, NN[79] = +rN.toneMappingEnabled, NN[37] = nN.canvas.height
    }

    function ZN(NN, nN) {
      return {
        _renderables: NN,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: nN
      }
    }

    function bN(NN, nN, eN) {
      NN.clr ??= !0;
      const ON = NN.rt._descriptor,
        VN = NN.depth?._descriptor,
        HN = {
          _colorFormat: ON.format,
          _depthStencilFormat: VN?.dFormat ?? ON.dFormat,
          _depthCompare: ON.depthCompare ?? VN?.depthCompare,
          _sampleCount: ON.samples
        },
        fN = {
          loadOp: "clear",
          storeOp: "store"
        },
        rN = {
          ...ZN([], -1),
          name: NN.name,
          _config: NN,
          _ownsTargets: !NN.sharedRt,
          engine: nN,
          VT: eN,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [fN]
          },
          _colorAttachment: fN,
          _sceneUBO: dN(nN, 368),
          _suData: new uN.c(92),
          _sceneUboCacheKey: [],
          _targetSignature: HN,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (rN._disposed) throw new Error("RenderTask has been disposed.");
            rN._recordExplicit ? rN._recordExplicit(rN, !0) : cN(rN, !1 !== NN.autoMirror ? eN._renderables.slice() : rN._renderables, !0)
          },
          execute: () => function(NN, nN, eN) {
            if (!1 === NN.enabled) return 0;
            const tN = NN.VT;
            ! function(NN, nN, eN) {
              const tN = NN.VT;
              !1 !== NN._config.autoMirror && NN._lastVersion !== tN._renderableVersion && cN(NN, tN._renderables.slice());
              yN(NN, nN);
              const ON = NN._updateContext,
                VN = NN._config.cam ?? tN.camera;
              eN._colorFormat && (NN._config._skipClusteredLights || tN._clusteredLightUpdater?.(VN, ON.targetWidth, ON.targetHeight), function(NN, nN) {
                const eN = JN(NN, nN),
                  tN = YN(nN.lights) + (NN._lightFoVersion?.(nN) ?? 0),
                  ON = nN._lightListVersion ?? 0;
                tN === eN.E1 && ON === eN._listVersion && nN.lights.length === eN._lightCount || (eN.E1 = tN, eN._listVersion = ON, eN._lightCount = nN.lights.length, gN(eN._scratch, nN.lights), NN._applyLightFoOffset?.(eN._scratch, nN), NN._device.queue.writeBuffer(eN._buffer, 0, eN._scratch)), eN._buffer
              }(nN, tN));
              (function(NN, nN, eN, tN) {
                if (!tN) return;
                const ON = tN.viewport,
                  VN = NN._config.rt,
                  uN = (NN._config.cs ? nN.canvas.width / nN.canvas.height : VN._width / VN._height) * (ON ? ON.width / ON.height : 1),
                  KN = eN.fog,
                  HN = eN.imageProcessing,
                  fN = FN(tN),
                  rN = eN._envTextures,
                  dN = NN._sceneUboCacheKey;
                if (dN[0] === tN && dN[1] === KN && dN[2] === fN && dN[3] === uN && dN[4] === HN.exposure && dN[5] === HN.contrast && dN[6] === rN) return;
                dN[0] = tN, dN[1] = KN, dN[2] = fN, dN[3] = uN, dN[4] = HN.exposure, dN[5] = HN.contrast, dN[6] = rN;
                const LN = NN._suData;
                wN(LN, nN, eN, tN, uN);
                const BN = eN._sceneUboContributors;
                if (BN)
                  for (const FN of BN) FN(LN, eN);
                nN._device.queue.writeBuffer(NN._sceneUBO, 0, LN)
              })(NN, nN, tN, VN), ON.DnN = VN, NN._batchState?._reset(), CN(NN._opaqueBindings, ON), CN(NN._directBindings, ON), CN(NN._transparentBindings, ON), NN._batchState?._flush(nN),
                function(NN, nN) {
                  const eN = NN._transparentBindings;
                  if (eN.length <= 1 || !nN) return;
                  const tN = KN(nN);
                  for (const ON of eN) {
                    const NN = ON.renderable._worldCenter;
                    ON._sortDistance = NN ? NN[0] * tN[2] + NN[1] * tN[6] + NN[2] * tN[10] + tN[14] : 0
                  }
                  eN.sort(GN)
                }(NN, VN)
            }(NN, nN, eN);
            const ON = NN._colorAttachment,
              VN = NN._config;
            VN.rt._colorView && (VN.rt === tN.surface.scRT && (ON.view = VN.rt._colorView), ON.resolveTarget = VN.rst?._colorView ?? void 0, ON.clearValue = VN.clrColor ?? tN.clearColor, ON.loadOp = VN.clr ? "clear" : "load");
            if (NN._executeWithTransmission) return NN._executeWithTransmission(eN._sampleCount);
            const uN = nN._currentEncoder.beginRenderPass(NN._renderPassDescriptor),
              HN = oN(NN, uN);
            return uN.end(), HN
          }(rN, nN, HN),
          dispose() {
            if (rN._disposed) return;
            rN._disposed = !0;
            const nN = rN._pendingMeshes;
            nN && (nN.length = 0);
            for (const NN of rN._renderables) rN._retireRenderable?.(rN.engine, NN);
            rN._passes.length = rN._opaqueBindings.length = rN._directBindings.length = 0, rN._transparentBindings.length = rN._renderables.length = rN._ob.length = 0, rN._ownsTargets && ((0, tN.k)(NN.rt), (0, tN.k)(NN.rst)), NN.depth?._eager || (0, tN.k)(NN.depth);
            const eN = rN._sceneUBO;
            (0, LN.c)(rN.engine, (() => eN.destroy())), rN._batchState?._release(rN.engine), rN._batchState = void 0
          }
        };
      return rN
    }

    function GN(NN, nN) {
      return nN._sortDistance - NN._sortDistance || NN.renderable.order - nN.renderable.order
    }

    function sN(NN, nN) {
      return NN.renderable.order - nN.renderable.order
    }

    function cN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN._renderables,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        VN = arguments.length > 4 ? arguments[4] : void 0;
      const uN = NN._config,
        KN = uN.rt,
        HN = NN._batchState,
        FN = ZN(nN, NN.VT._renderableVersion);
      if (eN) {
        const nN = (nN, eN) => {
          nN && (eN || NN._ownsTargets || nN._eager) && (0, tN.h)(nN, NN.engine)
        };
        nN(KN), KN._descriptor.samples > 1 && nN(uN.rst), nN(uN.depth, !0)
      }
      const {
        _opaqueBindings: fN,
        _directBindings: rN,
        _transparentBindings: dN
      } = FN;
      try {
        for (const eN of nN) {
          const nN = eN.bind(NN.engine, NN._targetSignature);
          FN._batchState = NN._targetSignature._collectBatches?.(FN._batchState, nN), eN.isTransparent || eN._transmissive ? dN.push(nN) : eN._direct ? rN.push(nN) : fN.push(nN)
        }
        fN.sort(sN), rN.sort(sN), eN && yN(NN, NN.engine, !1)
      } catch (LN) {
        throw FN._batchState?._release(void 0, VN ?? [HN]), LN
      }
      return eN && (! function(NN, nN) {
        const eN = NN._config,
          tN = NN._colorAttachment;
        tN.view = nN._colorView, NN._renderPassDescriptor.colorAttachments = nN._colorView ? [tN] : [];
        const ON = eN.depth ?? nN,
          VN = ON._depthView;
        let uN;
        if (VN) {
          const NN = ON._descriptor,
            nN = (eN.depth ? ON._eager : !1 === eN.depthClear) ? "load" : "clear";
          uN = {
            view: VN,
            depthClearValue: NN.depthClearValue ?? 0,
            depthLoadOp: nN,
            depthStoreOp: "store"
          }, NN.dFormat?.includes("stencil") && (uN.stencilClearValue = 0, uN.stencilLoadOp = nN, uN.stencilStoreOp = "store")
        }
        NN._renderPassDescriptor.depthStencilAttachment = uN
      }(NN, KN), NN._updateContext.targetWidth = KN._width, NN._updateContext.targetHeight = KN._height), ON && (Object.assign(NN, FN), HN?._release(NN.engine, [FN._batchState])), FN
    }

    function oN(NN, nN) {
      const eN = NN.engine,
        tN = NN._config,
        VN = tN.rt,
        uN = NN.VT,
        KN = NN._opaqueBindings,
        HN = NN._ob,
        FN = NN._sceneBG;
      if (function(NN, nN, eN, tN) {
          const ON = nN?.viewport;
          if (!ON) return;
          const VN = Math.floor(ON.x * eN),
            uN = Math.floor((1 - ON.y - ON.height) * tN),
            KN = Math.ceil((ON.x + ON.width) * eN) - VN,
            HN = Math.ceil((1 - ON.y) * tN) - uN;
          NN.setViewport(VN, uN, KN, HN, 0, 1), NN.setScissorRect(VN, uN, KN, HN)
        }(nN, tN.cam ?? uN.camera, VN._width, VN._height), nN.setBindGroup(0, FN), NN._lastVis !== ON.c || !HN.length) {
        const nN = VN._descriptor,
          tN = eN._device.createRenderBundleEncoder({
            colorFormats: nN.format ? [nN.format] : [],
            depthStencilFormat: NN._targetSignature._depthStencilFormat,
            sampleCount: nN.samples
          });
        tN.setBindGroup(0, FN), MN(tN, KN, eN), HN[0] = tN.finish(), NN._lastVis = ON.c
      }
      let fN = KN.length;
      return nN.executeBundles(HN), nN.setBindGroup(0, FN), fN += MN(nN, NN._directBindings, eN), fN += MN(nN, NN._transparentBindings, eN), fN
    }

    function yN(NN, nN) {
      let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tN = JN(nN, NN.VT)._buffer;
      if (tN === NN._lightsUBO) return;
      const ON = nN._device.createBindGroup({
        layout: jN(nN),
        entries: [{
          binding: 0,
          resource: {
            buffer: NN._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: tN
          }
        }]
      });
      NN._lightsUBO = tN, NN._sceneBG = ON, eN && (NN._ob = [])
    }

    function CN(NN, nN) {
      for (const eN of NN) eN.update?.(nN)
    }

    function MN(NN, nN, eN) {
      let tN = null,
        ON = 0;
      for (const VN of nN) {
        const nN = VN.renderable.mesh;
        nN && !1 === nN.visible || (VN.pipeline !== tN && (NN.setPipeline(VN.pipeline), tN = VN.pipeline), ON += VN.draw(NN, eN))
      }
      return ON
    }

    function DN(NN) {
      const nN = NN._materialSwapQueue;
      if (!nN[0] || NN._runtimeBuilds?.w) return;
      let tN, ON, VN;
      const uN = NN._renderables;
      for (const eN of nN) {
        const nN = eN.material;
        if (!nN) continue;
        const KN = eN._runtimeThinBuild;
        if (KN) {
          ON = KN(NN, eN, ON);
          continue
        }
        const HN = NN._groups.get(nN._buildGroup),
          FN = HN?.r;
        if (!FN) {
          (VN ??= []).push(eN);
          continue
        }
        if (HN._w?.(eN)) {
          (VN ??= []).push([eN, nN]);
          continue
        }
        const fN = NN._meshDisposables.get(eN);
        fN && (NN._meshDisposables.delete(eN), (0, LN.c)(NN.surface.engine, (() => fN.forEach((NN => NN())))));
        const rN = HN.o;
        let dN;
        for (let NN = uN.length; NN--;) uN[NN].mesh === eN && (dN = uN.splice(NN, 1)[0]);
        nN._csmGen = -~nN._csmGen;
        const BN = FN(NN, eN);
        if (rN) {
          const NN = rN.indexOf(dN);
          NN < 0 ? rN.push(BN) : rN[NN] = BN
        }
        tN = uN.push(BN)
      }
      if (tN && (uN.sort(((NN, nN) => NN.order - nN.order)), NN._renderableVersion++, NN._materialEpoch++), nN.length = 0, !VN) return ON;
      const KN = VN;
      return eN.e(729).then((() => eN(68676))).then((nN => {
        let {
          C: eN
        } = nN;
        return eN(NN, KN, ON)
      }), (nN => {
        const eN = NN._runtimeBuilds;
        eN ? eN._x(nN) : console.error(nN)
      }))
    }
    var pN = null;

    function vN(NN, nN) {
      const eN = NN.engine,
        ON = {
          _kind: "VT",
          surface: NN,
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
            eN.useFloatingOrigin && ON.camera && !ON.camera._useFloatingOrigin && (ON.camera._useFloatingOrigin = !0, ON.camera._viewVer = -1, ON.camera._vpVer = -1);
            const NN = ON.fixedDeltaMs > 0 ? ON.fixedDeltaMs : eN._currentDelta,
              nN = eN._currentEncoder;
            let tN = 0;
            for (const eN of ON._beforeRender) eN(NN);
            ON._materialSwapQueue.length && DN(ON);
            for (const VN of ON._prePasses) tN += VN.execute(nN, eN);
            for (const VN of ON._uniformUpdaters) VN.update(eN);
            ON._drawCallsPre = tN
          },
          _record: () => ON._frameGraph.execute(),
          _resize() {
            ON._frameGraph.build()
          }
        },
        uN = function() {
          const NN = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let nN = 0; nN < NN._tasks.length; nN++) VN(NN, NN._tasks[nN]);
              for (const nN of NN._tasks)
                for (const NN of nN._passes) NN._initialize()
            },
            execute() {
              let nN = 0;
              for (const eN of NN._tasks)
                if (!1 !== eN.executionEnabled)
                  if (eN.execute) nN += eN.execute();
                  else
                    for (const NN of eN._passes) nN += NN._execute();
              return nN
            },
            dispose() {
              for (const nN of NN._tasks) nN.dispose();
              NN._tasks.length = 0, NN._currentProcessedTask = null
            }
          };
          return NN
        }();
      if (ON._frameGraph = uN, !1 !== nN?.defaultRenderTask) {
        const nN = NN.msaaSamples > 1,
          VN = nN ? (0, tN.e)({
            lbl: "scene-color",
            format: NN.format,
            dFormat: "depth24plus-stencil8",
            samples: NN.msaaSamples,
            size: NN
          }) : NN.scRT,
          KN = nN ? void 0 : (0, tN.e)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: NN
          });
        ! function(NN, nN) {
          NN._tasks.push(nN)
        }(uN, bN({
          name: "VT",
          rt: VN,
          rst: nN ? NN.scRT : void 0,
          depth: KN
        }, eN, ON))
      }
      return ON._disposables.push((() => uN.dispose())), ON
    }
    async function IN(NN) {
      const nN = NN;
      for (nN._built || (nN._materialSwapQueue.length = 0); nN._deferredBuilders.length;) {
        const NN = nN._deferredBuilders.splice(0);
        await Promise.all(NN.map((NN => NN())))
      }
      await DN(nN), pN?.get(nN)?.() || (nN._runtimeBuilds?._e(), nN._renderableVersion++, nN._built = !0), await (nN._rebuildHook?.(nN))
    }
    var SN = null;
    async function kN(NN) {
      const nN = NN,
        tN = nN.surface;
      (0, ON.j)(tN, nN) || (await IN(NN), nN._renderables.sort(UN), await Promise.all(nN._frameGraph._tasks.map((NN => NN._preload?.()))), SN && await SN(nN), nN._frameGraph.build(), tN._renderingContexts[0] && (await eN.e(727).then((() => eN(68664)))).configureSwapchainOverlayScene(tN, nN), pN?.get(nN)?.() || (0, ON.k)(tN, nN))
    }
    var UN = (NN, nN) => NN.order - nN.order
  },
  57953: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN,
      g: () => fN
    });
    var tN = eN(57906),
      ON = eN(57914),
      VN = eN(57920),
      uN = eN(57924),
      KN = eN(57927),
      HN = eN(57931);

    function FN(NN, nN, eN) {
      let KN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (nN < 1 || eN < 1) && (0, tN.b)(676, nN, eN);
      const FN = NN._device,
        fN = KN.mipMaps ?? !1,
        rN = KN.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        dN = fN ? (0, HN.c)(nN, eN) : 1,
        LN = FN.createTexture({
          size: {
            width: nN,
            height: eN
          },
          format: rN,
          mipLevelCount: dN,
          usage: ON.f.TEXTURE_BINDING | ON.f.COPY_DST | ON.f.RENDER_ATTACHMENT
        }),
        BN = {
          addressModeU: KN.addressModeU ?? "clamp-to-edge",
          addressModeV: KN.addressModeV ?? "clamp-to-edge",
          minFilter: KN.minFilter ?? "linear",
          magFilter: KN.magFilter ?? "linear",
          mipmapFilter: fN ? "linear" : "nearest"
        },
        jN = (0, uN.c)(NN, BN),
        TN = {
          texture: LN,
          view: LN.createView(),
          sampler: jN,
          width: nN,
          height: eN
        };
      return (0, VN.d)(TN), NN._dlr && NN._dlr.t(TN, {
        kind: "dynamic",
        width: nN,
        height: eN,
        format: rN,
        levels: dN,
        samplerDesc: BN,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), TN
    }

    function fN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ON = tN.invertY ?? !0,
        VN = tN.premultiplyAlpha ?? !1;
      NN._device.queue.copyExternalImageToTexture({
        source: eN,
        flipY: ON
      }, {
        texture: nN.texture,
        premultipliedAlpha: VN
      }, [nN.width, nN.height]);
      const uN = nN._recoverySource;
      uN && "dynamic" === uN.kind && (uN.source = eN, uN.flipY = ON, uN.premultipliedAlpha = VN), nN.texture.mipLevelCount > 1 && (0, KN.generateMipmaps)(NN, nN.texture)
    }
  },
  57945: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN
    });
    var tN = eN(57906),
      ON = eN(57914),
      VN = eN(57920),
      uN = eN(57924),
      KN = eN(57931);
    async function HN(NN, nN) {
      let HN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [FN, fN] = function(NN) {
        const nN = NN,
          eN = [
            [nN.displayWidth, nN.displayHeight],
            [nN.videoWidth, nN.videoHeight],
            [nN.naturalWidth, nN.naturalHeight],
            [nN.width, nN.height]
          ];
        for (const [tN, ON] of eN)
          if (void 0 !== tN && void 0 !== ON && Number.isInteger(tN) && Number.isInteger(ON) && tN > 0 && ON > 0) return [tN, ON];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(nN), [rN, dN] = function(NN, nN, eN) {
        if (void 0 === eN) return [NN, nN];
        if (!Number.isInteger(eN) || eN < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${eN})`);
        if (Math.max(NN, nN) <= eN) return [NN, nN];
        const tN = eN / Math.max(NN, nN);
        return NN >= nN ? [eN, Math.max(1, Math.round(nN * tN))] : [Math.max(1, Math.round(NN * tN)), eN]
      }(FN, fN, HN.maxDimension), LN = HN.mipMaps ?? !0, BN = HN.premultiplyAlpha ?? !1;
      let jN = nN,
        TN = null;
      const hN = {
        texture: null
      };
      try {
        rN === FN && dN === fN || (TN = await createImageBitmap(nN, {
          resizeWidth: rN,
          resizeHeight: dN,
          resizeQuality: "high",
          premultiplyAlpha: BN ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), jN = TN);
        const RN = NN._device,
          XN = HN.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          YN = LN ? (0, KN.c)(rN, dN) : 1,
          gN = YN > 1 ? (await Promise.resolve().then((() => eN(57927)))).generateMipmaps : null,
          JN = {
            addressModeU: HN.addressModeU ?? "repeat",
            addressModeV: HN.addressModeV ?? "repeat",
            minFilter: HN.minFilter ?? "linear",
            magFilter: HN.magFilter ?? "linear",
            mipmapFilter: LN ? "linear" : "nearest"
          };
        JN.maxAnisotropy = "linear" === JN.minFilter && "linear" === JN.magFilter && "linear" === JN.mipmapFilter ? 4 : 1;
        const iN = HN.invertY ?? !0,
          wN = async nN => {
            let eN;
            RN.pushErrorScope("validation"), RN.pushErrorScope("out-of-memory");
            let VN = null;
            try {
              const eN = hN.texture = RN.createTexture({
                size: {
                  width: rN,
                  height: dN
                },
                format: XN,
                mipLevelCount: YN,
                usage: ON.f.TEXTURE_BINDING | ON.f.COPY_DST | ON.f.RENDER_ATTACHMENT
              });
              RN.queue.copyExternalImageToTexture({
                source: nN,
                flipY: iN
              }, {
                texture: eN,
                premultipliedAlpha: BN
              }, {
                width: rN,
                height: dN
              }), gN && gN(NN, eN), VN = (0, uN.c)(NN, JN)
            } catch (LN) {
              eN = LN
            }
            const [KN, HN] = await Promise.all([RN.popErrorScope(), RN.popErrorScope()]);
            if (eN) throw eN;
            const FN = HN ?? KN;
            if (FN) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${FN.message}`, {
              cause: FN
            });
            const fN = hN.texture;
            return fN && VN || (0, tN.b)(677), {
              texture: fN,
              view: fN.createView(),
              sampler: VN,
              width: rN,
              height: dN
            }
          }, ZN = await (NN._dlr?.x(jN, rN, dN, XN, YN, JN, iN, BN, wN)) ?? await wN(jN);
        return (0, VN.d)(ZN), ZN
      } catch (RN) {
        throw hN.texture?.destroy(), RN
      } finally {
        TN?.close()
      }
    }
  },
  57927: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      generateMipmaps: () => LN,
      recordMipmaps: () => BN
    });
    var tN = eN(57914),
      ON = eN(57924),
      VN = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var uN = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      KN = null,
      HN = null,
      FN = null,
      fN = null,
      rN = null;

    function dN(NN) {
      const nN = NN._device;
      nN !== rN && (KN?.clear(), KN = null, HN = null, FN = null, fN = null, rN = null, rN = nN), HN ??= nN.createShaderModule({
        code: uN
      }), FN ??= function(NN) {
        return (0, ON.c)(NN, VN)
      }(NN), fN ??= nN.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: tN.d.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: tN.d.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function LN(NN, nN, eN) {
      const tN = NN._device,
        ON = tN.createCommandEncoder();
      BN(NN, nN, ON, eN), tN.queue.submit([ON.finish()])
    }

    function BN(NN, nN, eN, tN) {
      if (nN.mipLevelCount <= 1) return;
      const ON = NN._device,
        VN = function(NN, nN) {
          const eN = NN._device;
          dN(NN), KN ??= new Map;
          let tN = KN.get(nN);
          return tN || (tN = eN.createRenderPipeline({
            layout: eN.createPipelineLayout({
              bindGroupLayouts: [fN]
            }),
            vertex: {
              module: HN,
              entryPoint: "vs"
            },
            fragment: {
              module: HN,
              entryPoint: "fs",
              targets: [{
                format: nN
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), KN.set(nN, tN)), tN
        }(NN, nN.format),
        uN = null != tN ? {
          dimension: "2d",
          baseArrayLayer: tN,
          arrayLayerCount: 1
        } : {};
      for (let KN = 1; KN < nN.mipLevelCount; KN++) {
        const NN = nN.createView({
            baseMipLevel: KN - 1,
            mipLevelCount: 1,
            ...uN
          }),
          tN = nN.createView({
            baseMipLevel: KN,
            mipLevelCount: 1,
            ...uN
          }),
          HN = ON.createBindGroup({
            layout: fN,
            entries: [{
              binding: 0,
              resource: NN
            }, {
              binding: 1,
              resource: FN
            }]
          }),
          rN = eN.beginRenderPass({
            colorAttachments: [{
              view: tN,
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
        rN.setPipeline(VN), rN.setBindGroup(0, HN), rN.draw(3), rN.end()
      }
    }
  },
  57931: (NN, nN, eN) => {
    function tN(NN, nN) {
      return Math.floor(Math.log2(Math.max(NN, nN))) + 1
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  57899: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      f: () => fN
    });
    var tN = eN(57906),
      ON = eN(57914),
      VN = eN(57920),
      uN = eN(57924),
      KN = eN(57927),
      HN = eN(57931);

    function FN(NN, nN, eN, KN) {
      let FN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (nN < 1 || eN < 1 || KN < 1) && (0, tN.b)(722, nN, eN, KN);
      const fN = NN._device,
        rN = FN.mipMaps ?? !0,
        dN = FN.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        LN = fN.createTexture({
          size: {
            width: nN,
            height: eN,
            depthOrArrayLayers: KN
          },
          dimension: "2d",
          format: dN,
          mipLevelCount: rN ? (0, HN.c)(nN, eN) : 1,
          usage: ON.f.TEXTURE_BINDING | ON.f.COPY_DST | ON.f.RENDER_ATTACHMENT
        }),
        BN = (0, uN.c)(NN, {
          addressModeU: FN.addressModeU ?? "repeat",
          addressModeV: FN.addressModeV ?? "repeat",
          minFilter: FN.minFilter ?? "linear",
          magFilter: FN.magFilter ?? "linear",
          mipmapFilter: rN ? "linear" : "nearest"
        }),
        jN = {
          texture: LN,
          view: LN.createView({
            dimension: "2d-array"
          }),
          sampler: BN,
          width: nN,
          height: eN,
          layers: KN
        };
      return (0, VN.d)(jN), jN
    }

    function fN(NN, nN, eN, ON) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (eN < 0 || eN >= nN.layers || (0 | eN) !== eN) && (0, tN.b)(723, nN.layers, eN);
      const uN = VN.invertY ?? !0,
        HN = VN.premultiplyAlpha ?? !1;
      NN._device.queue.copyExternalImageToTexture({
        source: ON,
        flipY: uN
      }, {
        texture: nN.texture,
        origin: [0, 0, eN],
        premultipliedAlpha: HN
      }, [nN.width, nN.height, 1]), nN.texture.mipLevelCount > 1 && (0, KN.generateMipmaps)(NN, nN.texture, eN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);