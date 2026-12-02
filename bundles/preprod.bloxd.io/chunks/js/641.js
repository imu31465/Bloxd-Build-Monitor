export const id = 641;
export const ids = [641];
export const modules = {
  55489: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(55480),
      pV = PV(55492);

    function fV(VV) {
      (0, pV.c)(VV), (0, tV.w)(VV);
      const XV = VV._surfaces;
      for (const PV of XV) PV._renderingContexts.length = 0, PV._ro?.disconnect(), PV._context.unconfigure();
      XV.length = 0;
      try {
        VV._disposeManagedResources?.(), VV._disposeStorageBuffers?.()
      } finally {
        VV._device.destroy()
      }
    }
  },
  55480: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV,
      e: () => nV,
      i: () => kV,
      m: () => LV,
      q: () => YV,
      t: () => eV,
      w: () => sV
    });
    var tV = PV(55437);
    var pV = "Babylon Lite v1.32.0",
      fV = PV(55485);

    function IV(VV) {
      return "clientWidth" in VV
    }
    var SV = 1;

    function gV(VV, XV, PV) {
      const gV = XV.getContext("webgpu");
      gV || (0, tV.c)(54), IV(XV) && XV.setAttribute("data-engine", pV);
      const jV = PV?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        ZV = PV?.srgb ? (cV = jV).endsWith("-srgb") ? cV : `${cV}-srgb` : jV;
      var cV;
      const bV = PV?.alphaMode ?? "opaque";
      gV.configure({
        device: VV._device,
        format: jV,
        alphaMode: bV,
        viewFormats: [ZV]
      });
      const kV = 1 === PV?.msaaSamples ? 1 : 4,
        LV = (0, fV.c)({
          lbl: "swapchain",
          format: ZV,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return LV._eager = !0, {
        engine: VV,
        canvas: XV,
        format: ZV,
        msaaSamples: kV,
        scRT: LV,
        maxDevicePixelRatio: PV?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: SV++,
        _context: gV,
        _configureFormat: jV,
        _alphaMode: bV,
        _renderingContexts: []
      }
    }

    function jV(VV) {
      const XV = VV._context.getCurrentTexture(),
        PV = VV.scRT;
      PV._colorTexture = XV, PV._colorView = XV.createView({
        format: VV.format
      }), PV._width = XV.width, PV._height = XV.height
    }

    function ZV(VV) {
      const XV = VV.canvas;
      if (!IV(XV)) return;
      const PV = VV._w ?? XV.clientWidth,
        tV = VV._h ?? XV.clientHeight;
      if (!(PV > 0 && tV > 0)) return;
      const pV = Math.min(globalThis.devicePixelRatio || 1, VV.maxDevicePixelRatio);
      cV(VV, PV * pV | 0, tV * pV | 0)
    }

    function cV(VV, XV, PV) {
      const tV = VV.canvas,
        pV = 0 | XV,
        fV = 0 | PV;
      if (pV > 0 && fV > 0 && (pV !== tV.width || fV !== tV.height)) {
        tV.width = pV, tV.height = fV, VV.scRT._width = pV, VV.scRT._height = fV;
        for (const XV of VV._renderingContexts) XV._resize?.()
      }
    }
    var bV = 0;

    function kV(VV, XV) {
      return -1 !== VV._renderingContexts.indexOf(XV)
    }

    function LV(VV, XV) {
      return -1 === VV._renderingContexts.indexOf(XV) && (VV._renderingContexts.push(XV), !0)
    }
    var TV = null;
    var wV = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function nV(VV, XV) {
      const fV = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...TV ? TV() : {}
      });
      fV || (0, tV.c)(47);
      const IV = TV?.deviceFeatures?.(fV, XV) ?? function(VV) {
          return wV.filter((XV => VV.features.has(XV)))
        }(fV),
        SV = await fV.requestDevice({
          requiredFeatures: IV,
          requiredLimits: XV?.requiredLimits
        });
      console.log(`${pV} - WebGPU engine`);
      const cV = !!XV?.useHighPrecisionMatrix,
        bV = !!XV?.useFloatingOrigin;
      if (bV && !cV && (0, tV.c)(48), cV) {
        const {
          allocateF64Mat4: VV
        } = await PV.e(692).then((() => PV(65957)));
        0
      }
      let kV, LV, nV, eV;
      if (bV) {
        const [{
          wrapRenderableForFO: VV,
          lightFoVersion: XV,
          applyLightFoOffset: tV
        }, {
          makePackMeshWorld: pV
        }] = await Promise.all([PV.e(693).then((() => PV(65962))), PV.e(694).then((() => PV(65970)))]);
        kV = VV, LV = pV, nV = XV, eV = tV
      }
      const sV = {
          _device: SV
        },
        YV = [sV];
      return Object.assign(sV, {
        engine: sV,
        surfaces: YV,
        _surfaces: YV,
        _device: SV,
        _options: XV,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: cV,
        useFloatingOrigin: bV,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: kV,
        _makePackMeshWorld: LV,
        _lightFoVersion: nV,
        _applyLightFoOffset: eV
      }, gV(sV, VV, XV)), ZV(sV), jV(sV), sV
    }

    function eV(VV, XV, PV) {
      cV(VV, XV, PV)
    }

    function sV(VV) {
      VV._animFrameId && cancelAnimationFrame(VV._animFrameId), VV._animFrameId = 0, VV._renderFn = null, VV._flushGpuRetirements?.(VV)
    }

    function YV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV.surfaces;
      if (PV !== VV.surfaces)
        for (let pV = PV.length; pV--;) PV[pV].engine !== VV && (0, tV.c)(49);
      UV(VV, XV, PV)
    }

    function UV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV._surfaces,
        tV = 0;
      for (let fV = PV.length; fV--;) tV += PV[fV]._renderingContexts.length;
      if (!tV) return VV.drawCallCount = 0, VV._flushGpuRetirements?.(VV);
      const pV = VV._device.createCommandEncoder({
        label: "frame"
      });
      VV._currentEncoder = pV, VV._currentDelta = XV;
      try {
        VV._gpuTimerBegin?.(pV), tV = 0;
        for (let VV = 0; VV < PV.length; VV++) {
          const XV = PV[VV];
          XV._capturePreFrame?.(XV), jV(XV);
          const pV = XV._renderingContexts;
          for (let VV = 0; VV < pV.length; VV++) {
            const XV = pV[VV];
            XV._update(), tV += XV._drawCallsPre + XV._record()
          }
        }
        const XV = VV._currentEncoder;
        for (let VV = 0; VV < PV.length; VV++) {
          const tV = PV[VV];
          tV._captureService?.(tV, XV)
        }
        VV._gpuTimerEnd?.(XV), VV._cbs[0] = XV.finish(), VV._device.queue.submit(VV._cbs), VV._flushGpuRetirements?.(VV), VV.drawCallCount = tV, VV._gpuTimerResolve?.()
      } finally {
        VV._currentEncoder = void 0
      }
    }
  },
  55439: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      e: () => fV,
      i: () => tV
    });
    var tV = globalThis.GPUTextureUsage,
      pV = globalThis.GPUBufferUsage,
      fV = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  55492: (VV, XV, PV) => {
    function tV(VV) {
      pV(VV.splice(0))
    }

    function pV(VV) {
      for (const PV of VV) try {
        PV()
      } catch (XV) {
        console.error("GPU resource retirement failed.", XV)
      }
    }

    function fV(VV, XV) {
      VV._flushGpuRetirements ??= IV, (VV._retirements ??= []).push(XV)
    }

    function IV(VV) {
      const XV = VV._retirements;
      if (!XV) return;
      VV._retirements = null;
      const PV = VV._retiring ??= new Set;
      PV.add(XV), queueMicrotask((() => {
        VV._device.queue.onSubmittedWorkDone().then((() => {
          PV.delete(XV), tV(XV)
        })).catch((() => {}))
      }))
    }

    function SV(VV) {
      const XV = VV._retirements,
        PV = VV._retiring;
      VV._retirements = null, VV._retiring = null, XV && tV(XV), PV?.forEach(tV)
    }
    PV.d(XV, {
      c: () => SV,
      f: () => fV
    })
  },
  55485: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      g: () => IV,
      i: () => SV
    });
    var tV = PV(55439);

    function pV(VV) {
      const XV = VV.size;
      return "canvas" in XV ? XV.canvas : XV
    }

    function fV(VV) {
      return {
        _descriptor: VV,
        _resolveSize: pV,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function IV(VV, XV) {
      if (VV._eager) return void VV._syncEager?.(XV);
      SV(VV);
      const PV = VV._descriptor,
        {
          width: fV,
          height: IV
        } = (VV._resolveSize ?? pV)(PV);
      VV._width = fV, VV._height = IV;
      const gV = XV._device;
      PV.format && (VV._colorTexture = gV.createTexture({
        label: PV.lbl,
        size: {
          width: fV,
          height: IV
        },
        format: PV.format,
        sampleCount: PV.samples,
        usage: tV.i.RENDER_ATTACHMENT | tV.i.TEXTURE_BINDING | tV.i.COPY_SRC | tV.i.COPY_DST
      }), VV._colorView = VV._colorTexture.createView()), PV.dFormat && (VV._depthTexture = gV.createTexture({
        label: PV.lbl,
        size: {
          width: fV,
          height: IV
        },
        format: PV.dFormat,
        sampleCount: PV.samples,
        usage: tV.i.RENDER_ATTACHMENT | tV.i.TEXTURE_BINDING
      }), VV._depthView = VV._depthTexture.createView())
    }

    function SV(VV) {
      if (!VV || VV._eager && !VV._disposeAttachments) return;
      const XV = VV._colorTexture,
        PV = VV._depthTexture;
      if (VV._colorTexture = VV._depthTexture = null, VV._colorView = VV._depthView = null, VV._width = VV._height = 0, VV._disposeAttachments) VV._disposeAttachments(XV, PV);
      else try {
        XV?.destroy()
      } finally {
        !1 !== VV._ownsDepthTexture && PV?.destroy()
      }
    }
  },
  55499: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV,
      d: () => pV,
      e: () => fV
    });
    var tV = Float32Array,
      pV = Float64Array,
      fV = Uint32Array
  },
  55501: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    var tV = 16
  },
  55437: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    var tV = null;

    function pV(VV) {
      for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), pV = 1; pV < XV; pV++) PV[pV - 1] = arguments[pV];
      const fV = new Error(tV?.(VV, PV) ?? `#${VV}`);
      throw fV.lite = PV, fV
    }
  },
  55466: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    var tV = PV(55447);

    function pV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const PV = XV.compare,
        pV = XV.lodMinClamp ?? 0,
        fV = XV.lodMaxClamp ?? 32,
        IV = void 0 !== PV || 0 !== pV || 32 !== fV ? `${PV??""}:${pV}:${fV}` : "";
      return (0, tV.d)(VV, XV, IV)
    }
  },
  55441: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = null;

    function pV(VV) {
      const XV = tV ??= new WeakMap;
      XV.set(VV, (XV.get(VV) ?? 0) + 1)
    }

    function fV(VV) {
      pV(VV.texture)
    }
  },
  55447: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = null,
      pV = "nearest",
      fV = "clamp-to-edge",
      IV = {
        minFilter: pV,
        magFilter: pV,
        mipmapFilter: pV,
        addressModeU: fV,
        addressModeV: fV,
        addressModeW: fV,
        maxAnisotropy: 1
      };

    function SV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const pV = VV._device,
        fV = tV ??= new WeakMap;
      let SV = fV.get(pV);
      SV || fV.set(pV, SV = new Map);
      let gV = PV;
      for (const tV in IV) {
        const VV = tV;
        gV += `:${XV[VV]??IV[VV]}`
      }
      let jV = SV.get(gV);
      return jV || SV.set(gV, jV = pV.createSampler(XV)), jV
    }
  },
  55495: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => DV,
      f: () => oV
    });
    var tV = PV(55485),
      pV = PV(55480);

    function fV(VV, XV) {
      XV._passes.length = 0, VV._currentProcessedTask = XV;
      try {
        XV.record()
      } finally {
        VV._currentProcessedTask = null
      }
    }
    var IV = PV(55499);

    function SV(VV) {
      const XV = VV.worldMatrixVersion;
      if (VV._viewVer === XV) return VV._viewCache;
      const PV = VV._viewCache,
        tV = VV.worldMatrix,
        pV = VV._useFloatingOrigin,
        fV = pV ? 0 : tV[12],
        IV = pV ? 0 : tV[13],
        SV = pV ? 0 : tV[14];
      return PV[0] = tV[0], PV[1] = tV[4], PV[2] = tV[8], PV[3] = 0, PV[4] = tV[1], PV[5] = tV[5], PV[6] = tV[9], PV[7] = 0, PV[8] = tV[2], PV[9] = tV[6], PV[10] = tV[10], PV[11] = 0, PV[12] = -(tV[0] * fV + tV[1] * IV + tV[2] * SV), PV[13] = -(tV[4] * fV + tV[5] * IV + tV[6] * SV), PV[14] = -(tV[8] * fV + tV[9] * IV + tV[10] * SV), PV[15] = 1, VV._viewVer = XV, PV
    }
    var gV = null;

    function jV(VV) {
      return VV._projFov === VV.fov && VV._projNear === VV.nearPlane && VV._projFar === VV.farPlane || (VV._projFov = VV.fov, VV._projNear = VV.nearPlane, VV._projFar = VV.farPlane, VV._projRev = (VV._projRev ?? 0) + 1), VV.worldMatrixVersion + (VV._projRev ?? 0)
    }

    function ZV(VV, XV) {
      const PV = jV(VV);
      if (VV._projVer === PV && VV._projAspect === XV) return VV._projCache;
      const tV = VV._projCache;
      return null !== gV && VV.ortho ? gV(VV, XV, tV) : function(VV, XV, PV, tV, pV) {
        const fV = 1 / Math.tan(.5 * XV),
          IV = pV - tV;
        VV[0] = fV / PV, VV[5] = fV, VV[10] = -tV / IV, VV[11] = 1, VV[14] = pV * tV / IV
      }(tV, VV.fov, XV, VV.nearPlane, VV.farPlane), VV._projVer = PV, VV._projAspect = XV, tV
    }
    var cV = PV(55439);

    function bV(VV, XV, PV) {
      return VV._device.createBuffer({
        label: PV,
        size: (tV = XV, pV = 16, Math.ceil(tV / pV) * pV),
        usage: cV.c.UNIFORM | cV.c.COPY_DST
      });
      var tV, pV
    }
    var kV = PV(55492),
      LV = null;

    function TV(VV) {
      const XV = VV._device,
        PV = LV ??= new WeakMap;
      let tV = PV.get(XV);
      return tV || (tV = XV.createBindGroupLayout({
        label: "RT",
        entries: [{
          binding: 0,
          visibility: cV.e.VERTEX | cV.e.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: cV.e.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), PV.set(XV, tV)), tV
    }

    function wV(VV, XV, PV) {
      const tV = VV._device,
        pV = bV(VV, XV.byteLength, PV);
      try {
        tV.queue.writeBuffer(pV, 0, XV.buffer, XV.byteOffset, XV.byteLength)
      } catch (fV) {
        throw pV.destroy(), fV
      }
      return pV
    }
    var nV = PV(55501),
      eV = new IV.e(1),
      sV = new IV.b(eV.buffer);

    function YV(VV) {
      let XV = 0;
      for (const PV of VV) XV += PV._lightVersion ?? 0;
      return XV
    }

    function UV(VV, XV) {
      VV.fill(0);
      let PV = 0;
      for (const tV of XV) {
        if (PV >= nV.b) break;
        tV._writeLightUbo && (tV._writeLightUbo(VV, 4 + 16 * PV), PV++)
      }
      eV[0] = PV, VV[0] = sV[0]
    }

    function CV(VV, XV) {
      let PV = XV._lightGpuState;
      const tV = 16 + 16 * nV.b * 4;
      if (PV && PV._byteSize === tV) return PV;
      const pV = !PV;
      PV?._buffer.destroy();
      const fV = new IV.b(tV / 4);
      return UV(fV, XV.lights), VV._applyLightFoOffset?.(fV, XV), PV = {
        _buffer: wV(VV, fV),
        _scratch: fV,
        Qm: YV(XV.lights) + (VV._lightFoVersion?.(XV) ?? 0),
        _listVersion: XV._lightListVersion ?? 0,
        _lightCount: XV.lights.length,
        _byteSize: tV
      }, XV._lightGpuState = PV, pV && XV._disposables.push((() => {
        XV._lightGpuState?._buffer.destroy(), XV._lightGpuState = void 0
      })), PV
    }

    function lV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const pV = XV;
      if (0 === tV && 16 === pV.length) return void VV.set(pV, PV);
      const fV = tV,
        IV = PV;
      VV[IV + 0] = pV[fV + 0], VV[IV + 1] = pV[fV + 1], VV[IV + 2] = pV[fV + 2], VV[IV + 3] = pV[fV + 3], VV[IV + 4] = pV[fV + 4], VV[IV + 5] = pV[fV + 5], VV[IV + 6] = pV[fV + 6], VV[IV + 7] = pV[fV + 7], VV[IV + 8] = pV[fV + 8], VV[IV + 9] = pV[fV + 9], VV[IV + 10] = pV[fV + 10], VV[IV + 11] = pV[fV + 11], VV[IV + 12] = pV[fV + 12], VV[IV + 13] = pV[fV + 13], VV[IV + 14] = pV[fV + 14], VV[IV + 15] = pV[fV + 15]
    }

    function EV(VV, XV, PV, tV, pV) {
      VV.fill(0);
      const fV = function(VV, XV) {
          const PV = jV(VV);
          if (VV._vpVer === PV && VV._vpAspect === XV) return VV._vpCache;
          const tV = VV._vpCache;
          return function(VV, XV, PV, tV, pV, fV) {
            const IV = PV[tV],
              SV = PV[tV + 1],
              gV = PV[tV + 2],
              jV = PV[tV + 3],
              ZV = PV[tV + 4],
              cV = PV[tV + 5],
              bV = PV[tV + 6],
              kV = PV[tV + 7],
              LV = PV[tV + 8],
              TV = PV[tV + 9],
              wV = PV[tV + 10],
              nV = PV[tV + 11],
              eV = PV[tV + 12],
              sV = PV[tV + 13],
              YV = PV[tV + 14],
              UV = PV[tV + 15];
            let CV = pV[fV],
              lV = pV[fV + 1],
              EV = pV[fV + 2],
              OV = pV[fV + 3];
            VV[XV] = IV * CV + ZV * lV + LV * EV + eV * OV, VV[XV + 1] = SV * CV + cV * lV + TV * EV + sV * OV, VV[XV + 2] = gV * CV + bV * lV + wV * EV + YV * OV, VV[XV + 3] = jV * CV + kV * lV + nV * EV + UV * OV, CV = pV[fV + 4], lV = pV[fV + 5], EV = pV[fV + 6], OV = pV[fV + 7], VV[XV + 4] = IV * CV + ZV * lV + LV * EV + eV * OV, VV[XV + 5] = SV * CV + cV * lV + TV * EV + sV * OV, VV[XV + 6] = gV * CV + bV * lV + wV * EV + YV * OV, VV[XV + 7] = jV * CV + kV * lV + nV * EV + UV * OV, CV = pV[fV + 8], lV = pV[fV + 9], EV = pV[fV + 10], OV = pV[fV + 11], VV[XV + 8] = IV * CV + ZV * lV + LV * EV + eV * OV, VV[XV + 9] = SV * CV + cV * lV + TV * EV + sV * OV, VV[XV + 10] = gV * CV + bV * lV + wV * EV + YV * OV, VV[XV + 11] = jV * CV + kV * lV + nV * EV + UV * OV, CV = pV[fV + 12], lV = pV[fV + 13], EV = pV[fV + 14], OV = pV[fV + 15], VV[XV + 12] = IV * CV + ZV * lV + LV * EV + eV * OV, VV[XV + 13] = SV * CV + cV * lV + TV * EV + sV * OV, VV[XV + 14] = gV * CV + bV * lV + wV * EV + YV * OV, VV[XV + 15] = jV * CV + kV * lV + nV * EV + UV * OV
          }(tV, 0, ZV(VV, XV), 0, SV(VV), 0), VV._vpVer = PV, VV._vpAspect = XV, tV
        }(tV, pV),
        IV = SV(tV),
        gV = tV.worldMatrix;
      lV(VV, fV, 0), lV(VV, IV, 16), XV.useFloatingOrigin ? (VV[32] = 0, VV[33] = 0, VV[34] = 0) : (VV[32] = gV[12], VV[33] = gV[13], VV[34] = gV[14]), VV[87] = XV.canvas.width;
      const cV = PV.imageProcessing;
      VV[76] = cV.exposure, VV[77] = cV.contrast, VV[78] = PV._envTextures?.lodGenerationScale ?? .8, VV[79] = +cV.toneMappingEnabled, VV[37] = XV.canvas.height
    }

    function OV(VV, XV) {
      return {
        _renderables: VV,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: XV
      }
    }

    function FV(VV, XV, PV) {
      VV.clr ??= !0;
      const pV = VV.rt._descriptor,
        fV = VV.depth?._descriptor,
        gV = {
          _colorFormat: pV.format,
          _depthStencilFormat: fV?.dFormat ?? pV.dFormat,
          _depthCompare: pV.depthCompare ?? fV?.depthCompare,
          _sampleCount: pV.samples
        },
        ZV = {
          loadOp: "clear",
          storeOp: "store"
        },
        cV = {
          ...OV([], -1),
          name: VV.name,
          _config: VV,
          _ownsTargets: !VV.sharedRt,
          engine: XV,
          RT: PV,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [ZV]
          },
          _colorAttachment: ZV,
          _sceneUBO: bV(XV, 368),
          _suData: new IV.b(92),
          _sceneUboCacheKey: [],
          _targetSignature: gV,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (cV._disposed) throw new Error("RenderTask has been disposed.");
            cV._recordExplicit ? cV._recordExplicit(cV, !0) : WV(cV, !1 !== VV.autoMirror ? PV._renderables.slice() : cV._renderables, !0)
          },
          execute: () => function(VV, XV, PV) {
            if (!1 === VV.enabled) return 0;
            const tV = VV.RT;
            ! function(VV, XV, PV) {
              const tV = VV.RT;
              !1 !== VV._config.autoMirror && VV._lastVersion !== tV._renderableVersion && WV(VV, tV._renderables.slice());
              aV(VV, XV);
              const pV = VV._updateContext,
                fV = VV._config.cam ?? tV.camera;
              PV._colorFormat && (VV._config._skipClusteredLights || tV._clusteredLightUpdater?.(fV, pV.targetWidth, pV.targetHeight), function(VV, XV) {
                const PV = CV(VV, XV),
                  tV = YV(XV.lights) + (VV._lightFoVersion?.(XV) ?? 0),
                  pV = XV._lightListVersion ?? 0;
                tV === PV.Qm && pV === PV._listVersion && XV.lights.length === PV._lightCount || (PV.Qm = tV, PV._listVersion = pV, PV._lightCount = XV.lights.length, UV(PV._scratch, XV.lights), VV._applyLightFoOffset?.(PV._scratch, XV), VV._device.queue.writeBuffer(PV._buffer, 0, PV._scratch)), PV._buffer
              }(XV, tV));
              (function(VV, XV, PV, tV) {
                if (!tV) return;
                const pV = tV.viewport,
                  fV = VV._config.rt,
                  IV = (VV._config.cs ? XV.canvas.width / XV.canvas.height : fV._width / fV._height) * (pV ? pV.width / pV.height : 1),
                  SV = PV.fog,
                  gV = PV.imageProcessing,
                  ZV = jV(tV),
                  cV = PV._envTextures,
                  bV = VV._sceneUboCacheKey;
                if (bV[0] === tV && bV[1] === SV && bV[2] === ZV && bV[3] === IV && bV[4] === gV.exposure && bV[5] === gV.contrast && bV[6] === cV) return;
                bV[0] = tV, bV[1] = SV, bV[2] = ZV, bV[3] = IV, bV[4] = gV.exposure, bV[5] = gV.contrast, bV[6] = cV;
                const kV = VV._suData;
                EV(kV, XV, PV, tV, IV);
                const LV = PV._sceneUboContributors;
                if (LV)
                  for (const jV of LV) jV(kV, PV);
                XV._device.queue.writeBuffer(VV._sceneUBO, 0, kV)
              })(VV, XV, tV, fV), pV.YVV = fV, VV._batchState?._reset(), iV(VV._opaqueBindings, pV), iV(VV._directBindings, pV), iV(VV._transparentBindings, pV), VV._batchState?._flush(XV),
                function(VV, XV) {
                  const PV = VV._transparentBindings;
                  if (PV.length <= 1 || !XV) return;
                  const tV = SV(XV);
                  for (const pV of PV) {
                    const VV = pV.renderable._worldCenter;
                    pV._sortDistance = VV ? VV[0] * tV[2] + VV[1] * tV[6] + VV[2] * tV[10] + tV[14] : 0
                  }
                  PV.sort(KV)
                }(VV, fV)
            }(VV, XV, PV);
            const pV = VV._colorAttachment,
              fV = VV._config;
            fV.rt._colorView && (fV.rt === tV.surface.scRT && (pV.view = fV.rt._colorView), pV.resolveTarget = fV.rst?._colorView ?? void 0, pV.clearValue = fV.clrColor ?? tV.clearColor, pV.loadOp = fV.clr ? "clear" : "load");
            if (VV._executeWithTransmission) return VV._executeWithTransmission(PV._sampleCount);
            const IV = XV._currentEncoder.beginRenderPass(VV._renderPassDescriptor),
              gV = dV(VV, IV);
            return IV.end(), gV
          }(cV, XV, gV),
          dispose() {
            if (cV._disposed) return;
            cV._disposed = !0;
            const XV = cV._pendingMeshes;
            XV && (XV.length = 0);
            for (const VV of cV._renderables) cV._retireRenderable?.(cV.engine, VV);
            cV._passes.length = cV._opaqueBindings.length = cV._directBindings.length = 0, cV._transparentBindings.length = cV._renderables.length = cV._ob.length = 0, cV._ownsTargets && ((0, tV.i)(VV.rt), (0, tV.i)(VV.rst)), VV.depth?._eager || (0, tV.i)(VV.depth);
            const PV = cV._sceneUBO;
            (0, kV.f)(cV.engine, (() => PV.destroy())), cV._batchState?._release(cV.engine), cV._batchState = void 0
          }
        };
      return cV
    }

    function KV(VV, XV) {
      return XV._sortDistance - VV._sortDistance || VV.renderable.order - XV.renderable.order
    }

    function rV(VV, XV) {
      return VV.renderable.order - XV.renderable.order
    }

    function WV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV._renderables,
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        fV = arguments.length > 4 ? arguments[4] : void 0;
      const IV = VV._config,
        SV = IV.rt,
        gV = VV._batchState,
        jV = OV(XV, VV.RT._renderableVersion);
      if (PV) {
        const XV = (XV, PV) => {
          XV && (PV || VV._ownsTargets || XV._eager) && (0, tV.g)(XV, VV.engine)
        };
        XV(SV), SV._descriptor.samples > 1 && XV(IV.rst), XV(IV.depth, !0)
      }
      const {
        _opaqueBindings: ZV,
        _directBindings: cV,
        _transparentBindings: bV
      } = jV;
      try {
        for (const PV of XV) {
          const XV = PV.bind(VV.engine, VV._targetSignature);
          jV._batchState = VV._targetSignature._collectBatches?.(jV._batchState, XV), PV.isTransparent || PV._transmissive ? bV.push(XV) : PV._direct ? cV.push(XV) : ZV.push(XV)
        }
        ZV.sort(rV), cV.sort(rV), PV && aV(VV, VV.engine, !1)
      } catch (kV) {
        throw jV._batchState?._release(void 0, fV ?? [gV]), kV
      }
      return PV && (! function(VV, XV) {
        const PV = VV._config,
          tV = VV._colorAttachment;
        tV.view = XV._colorView, VV._renderPassDescriptor.colorAttachments = XV._colorView ? [tV] : [];
        const pV = PV.depth ?? XV,
          fV = pV._depthView;
        let IV;
        if (fV) {
          const VV = pV._descriptor,
            XV = (PV.depth ? pV._eager : !1 === PV.depthClear) ? "load" : "clear";
          IV = {
            view: fV,
            depthClearValue: VV.depthClearValue ?? 0,
            depthLoadOp: XV,
            depthStoreOp: "store"
          }, VV.dFormat?.includes("stencil") && (IV.stencilClearValue = 0, IV.stencilLoadOp = XV, IV.stencilStoreOp = "store")
        }
        VV._renderPassDescriptor.depthStencilAttachment = IV
      }(VV, SV), VV._updateContext.targetWidth = SV._width, VV._updateContext.targetHeight = SV._height), pV && (Object.assign(VV, jV), gV?._release(VV.engine, [jV._batchState])), jV
    }

    function dV(VV, XV) {
      const PV = VV.engine,
        tV = VV._config,
        fV = tV.rt,
        IV = VV.RT,
        SV = VV._opaqueBindings,
        gV = VV._ob,
        jV = VV._sceneBG;
      if (function(VV, XV, PV, tV) {
          const pV = XV?.viewport;
          if (!pV) return;
          const fV = Math.floor(pV.x * PV),
            IV = Math.floor((1 - pV.y - pV.height) * tV),
            SV = Math.ceil((pV.x + pV.width) * PV) - fV,
            gV = Math.ceil((1 - pV.y) * tV) - IV;
          VV.setViewport(fV, IV, SV, gV, 0, 1), VV.setScissorRect(fV, IV, SV, gV)
        }(XV, tV.cam ?? IV.camera, fV._width, fV._height), XV.setBindGroup(0, jV), VV._lastVis !== pV.d || !gV.length) {
        const XV = fV._descriptor,
          tV = PV._device.createRenderBundleEncoder({
            colorFormats: XV.format ? [XV.format] : [],
            depthStencilFormat: VV._targetSignature._depthStencilFormat,
            sampleCount: XV.samples
          });
        tV.setBindGroup(0, jV), zV(tV, SV, PV), gV[0] = tV.finish(), VV._lastVis = pV.d
      }
      let ZV = SV.length;
      return XV.executeBundles(gV), XV.setBindGroup(0, jV), ZV += zV(XV, VV._directBindings, PV), ZV += zV(XV, VV._transparentBindings, PV), ZV
    }

    function aV(VV, XV) {
      let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tV = CV(XV, VV.RT)._buffer;
      if (tV === VV._lightsUBO) return;
      const pV = XV._device.createBindGroup({
        layout: TV(XV),
        entries: [{
          binding: 0,
          resource: {
            buffer: VV._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: tV
          }
        }]
      });
      VV._lightsUBO = tV, VV._sceneBG = pV, PV && (VV._ob = [])
    }

    function iV(VV, XV) {
      for (const PV of VV) PV.update?.(XV)
    }

    function zV(VV, XV, PV) {
      let tV = null,
        pV = 0;
      for (const fV of XV) {
        const XV = fV.renderable.mesh;
        XV && !1 === XV.visible || (fV.pipeline !== tV && (VV.setPipeline(fV.pipeline), tV = fV.pipeline), pV += fV.draw(VV, PV))
      }
      return pV
    }

    function uV(VV) {
      const XV = VV._materialSwapQueue;
      if (!XV[0] || VV._runtimeBuilds?.w) return;
      let tV, pV, fV;
      const IV = VV._renderables;
      for (const PV of XV) {
        const XV = PV.material;
        if (!XV) continue;
        const SV = PV._runtimeThinBuild;
        if (SV) {
          pV = SV(VV, PV, pV);
          continue
        }
        const gV = VV._groups.get(XV._buildGroup),
          jV = gV?.r;
        if (!jV) {
          (fV ??= []).push(PV);
          continue
        }
        if (gV._w?.(PV)) {
          (fV ??= []).push([PV, XV]);
          continue
        }
        const ZV = VV._meshDisposables.get(PV);
        ZV && (VV._meshDisposables.delete(PV), (0, kV.f)(VV.surface.engine, (() => ZV.forEach((VV => VV())))));
        const cV = gV.o;
        let bV;
        for (let VV = IV.length; VV--;) IV[VV].mesh === PV && (bV = IV.splice(VV, 1)[0]);
        XV._csmGen = -~XV._csmGen;
        const LV = jV(VV, PV);
        if (cV) {
          const VV = cV.indexOf(bV);
          VV < 0 ? cV.push(LV) : cV[VV] = LV
        }
        tV = IV.push(LV)
      }
      if (tV && (IV.sort(((VV, XV) => VV.order - XV.order)), VV._renderableVersion++, VV._materialEpoch++), XV.length = 0, !fV) return pV;
      const SV = fV;
      return PV.e(698).then((() => PV(65991))).then((XV => {
        let {
          C: PV
        } = XV;
        return PV(VV, SV, pV)
      }), (XV => {
        const PV = VV._runtimeBuilds;
        PV ? PV._x(XV) : console.error(XV)
      }))
    }
    var vV = null;

    function DV(VV, XV) {
      const PV = VV.engine,
        pV = {
          _kind: "RT",
          surface: VV,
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
            PV.useFloatingOrigin && pV.camera && !pV.camera._useFloatingOrigin && (pV.camera._useFloatingOrigin = !0, pV.camera._viewVer = -1, pV.camera._vpVer = -1);
            const VV = pV.fixedDeltaMs > 0 ? pV.fixedDeltaMs : PV._currentDelta,
              XV = PV._currentEncoder;
            let tV = 0;
            for (const PV of pV._beforeRender) PV(VV);
            pV._materialSwapQueue.length && uV(pV);
            for (const fV of pV._prePasses) tV += fV.execute(XV, PV);
            for (const fV of pV._uniformUpdaters) fV.update(PV);
            pV._drawCallsPre = tV
          },
          _record: () => pV._frameGraph.execute(),
          _resize() {
            pV._frameGraph.build()
          }
        },
        IV = function() {
          const VV = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let XV = 0; XV < VV._tasks.length; XV++) fV(VV, VV._tasks[XV]);
              for (const XV of VV._tasks)
                for (const VV of XV._passes) VV._initialize()
            },
            execute() {
              let XV = 0;
              for (const PV of VV._tasks)
                if (!1 !== PV.executionEnabled)
                  if (PV.execute) XV += PV.execute();
                  else
                    for (const VV of PV._passes) XV += VV._execute();
              return XV
            },
            dispose() {
              for (const XV of VV._tasks) XV.dispose();
              VV._tasks.length = 0, VV._currentProcessedTask = null
            }
          };
          return VV
        }();
      if (pV._frameGraph = IV, !1 !== XV?.defaultRenderTask) {
        const XV = VV.msaaSamples > 1,
          fV = XV ? (0, tV.c)({
            lbl: "scene-color",
            format: VV.format,
            dFormat: "depth24plus-stencil8",
            samples: VV.msaaSamples,
            size: VV
          }) : VV.scRT,
          SV = XV ? void 0 : (0, tV.c)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: VV
          });
        ! function(VV, XV) {
          VV._tasks.push(XV)
        }(IV, FV({
          name: "RT",
          rt: fV,
          rst: XV ? VV.scRT : void 0,
          depth: SV
        }, PV, pV))
      }
      return pV._disposables.push((() => IV.dispose())), pV
    }
    async function BV(VV) {
      const XV = VV;
      for (XV._built || (XV._materialSwapQueue.length = 0); XV._deferredBuilders.length;) {
        const VV = XV._deferredBuilders.splice(0);
        await Promise.all(VV.map((VV => VV())))
      }
      await uV(XV), vV?.get(XV)?.() || (XV._runtimeBuilds?._e(), XV._renderableVersion++, XV._built = !0), await (XV._rebuildHook?.(XV))
    }
    var QV = null;
    async function oV(VV) {
      const XV = VV,
        tV = XV.surface;
      (0, pV.i)(tV, XV) || (await BV(VV), XV._renderables.sort(hV), await Promise.all(XV._frameGraph._tasks.map((VV => VV._preload?.()))), QV && await QV(XV), XV._frameGraph.build(), tV._renderingContexts[0] && (await PV.e(696).then((() => PV(65982)))).configureSwapchainOverlayScene(tV, XV), vV?.get(XV)?.() || (0, pV.m)(tV, XV))
    }
    var hV = (VV, XV) => VV.order - XV.order
  },
  55477: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      f: () => ZV
    });
    var tV = PV(55437),
      pV = PV(55439),
      fV = PV(55441),
      IV = PV(55447),
      SV = PV(55454),
      gV = PV(55458);

    function jV(VV, XV, PV) {
      let SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (XV < 1 || PV < 1) && (0, tV.c)(676, XV, PV);
      const jV = VV._device,
        ZV = SV.mipMaps ?? !1,
        cV = SV.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        bV = ZV ? (0, gV.e)(XV, PV) : 1,
        kV = jV.createTexture({
          size: {
            width: XV,
            height: PV
          },
          format: cV,
          mipLevelCount: bV,
          usage: pV.i.TEXTURE_BINDING | pV.i.COPY_DST | pV.i.RENDER_ATTACHMENT
        }),
        LV = {
          addressModeU: SV.addressModeU ?? "clamp-to-edge",
          addressModeV: SV.addressModeV ?? "clamp-to-edge",
          minFilter: SV.minFilter ?? "linear",
          magFilter: SV.magFilter ?? "linear",
          mipmapFilter: ZV ? "linear" : "nearest"
        },
        TV = (0, IV.d)(VV, LV),
        wV = {
          texture: kV,
          view: kV.createView(),
          sampler: TV,
          width: XV,
          height: PV
        };
      return (0, fV.b)(wV), VV._dlr && VV._dlr.t(wV, {
        kind: "dynamic",
        width: XV,
        height: PV,
        format: cV,
        levels: bV,
        samplerDesc: LV,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), wV
    }

    function ZV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const pV = tV.invertY ?? !0,
        fV = tV.premultiplyAlpha ?? !1;
      VV._device.queue.copyExternalImageToTexture({
        source: PV,
        flipY: pV
      }, {
        texture: XV.texture,
        premultipliedAlpha: fV
      }, [XV.width, XV.height]);
      const IV = XV._recoverySource;
      IV && "dynamic" === IV.kind && (IV.source = PV, IV.flipY = pV, IV.premultipliedAlpha = fV), XV.texture.mipLevelCount > 1 && (0, SV.generateMipmaps)(VV, XV.texture)
    }
  },
  55471: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV
    });
    var tV = PV(55437),
      pV = PV(55439),
      fV = PV(55441),
      IV = PV(55447),
      SV = PV(55458);
    async function gV(VV, XV) {
      let gV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [jV, ZV] = function(VV) {
        const XV = VV,
          PV = [
            [XV.displayWidth, XV.displayHeight],
            [XV.videoWidth, XV.videoHeight],
            [XV.naturalWidth, XV.naturalHeight],
            [XV.width, XV.height]
          ];
        for (const [tV, pV] of PV)
          if (void 0 !== tV && void 0 !== pV && Number.isInteger(tV) && Number.isInteger(pV) && tV > 0 && pV > 0) return [tV, pV];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(XV), [cV, bV] = function(VV, XV, PV) {
        if (void 0 === PV) return [VV, XV];
        if (!Number.isInteger(PV) || PV < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${PV})`);
        if (Math.max(VV, XV) <= PV) return [VV, XV];
        const tV = PV / Math.max(VV, XV);
        return VV >= XV ? [PV, Math.max(1, Math.round(XV * tV))] : [Math.max(1, Math.round(VV * tV)), PV]
      }(jV, ZV, gV.maxDimension), kV = gV.mipMaps ?? !0, LV = gV.premultiplyAlpha ?? !1;
      let TV = XV,
        wV = null;
      const nV = {
        texture: null
      };
      try {
        cV === jV && bV === ZV || (wV = await createImageBitmap(XV, {
          resizeWidth: cV,
          resizeHeight: bV,
          resizeQuality: "high",
          premultiplyAlpha: LV ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), TV = wV);
        const eV = VV._device,
          sV = gV.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          YV = kV ? (0, SV.e)(cV, bV) : 1,
          UV = YV > 1 ? (await Promise.resolve().then((() => PV(55454)))).generateMipmaps : null,
          CV = {
            addressModeU: gV.addressModeU ?? "repeat",
            addressModeV: gV.addressModeV ?? "repeat",
            minFilter: gV.minFilter ?? "linear",
            magFilter: gV.magFilter ?? "linear",
            mipmapFilter: kV ? "linear" : "nearest"
          };
        CV.maxAnisotropy = "linear" === CV.minFilter && "linear" === CV.magFilter && "linear" === CV.mipmapFilter ? 4 : 1;
        const lV = gV.invertY ?? !0,
          EV = async XV => {
            let PV;
            eV.pushErrorScope("validation"), eV.pushErrorScope("out-of-memory");
            let fV = null;
            try {
              const PV = nV.texture = eV.createTexture({
                size: {
                  width: cV,
                  height: bV
                },
                format: sV,
                mipLevelCount: YV,
                usage: pV.i.TEXTURE_BINDING | pV.i.COPY_DST | pV.i.RENDER_ATTACHMENT
              });
              eV.queue.copyExternalImageToTexture({
                source: XV,
                flipY: lV
              }, {
                texture: PV,
                premultipliedAlpha: LV
              }, {
                width: cV,
                height: bV
              }), UV && UV(VV, PV), fV = (0, IV.d)(VV, CV)
            } catch (kV) {
              PV = kV
            }
            const [SV, gV] = await Promise.all([eV.popErrorScope(), eV.popErrorScope()]);
            if (PV) throw PV;
            const jV = gV ?? SV;
            if (jV) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${jV.message}`, {
              cause: jV
            });
            const ZV = nV.texture;
            return ZV && fV || (0, tV.c)(677), {
              texture: ZV,
              view: ZV.createView(),
              sampler: fV,
              width: cV,
              height: bV
            }
          }, OV = await (VV._dlr?.x(TV, cV, bV, sV, YV, CV, lV, LV, EV)) ?? await EV(TV);
        return (0, fV.b)(OV), OV
      } catch (eV) {
        throw nV.texture?.destroy(), eV
      } finally {
        wV?.close()
      }
    }
  },
  55454: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      generateMipmaps: () => kV,
      recordMipmaps: () => LV
    });
    var tV = PV(55439),
      pV = PV(55447),
      fV = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var IV = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      SV = null,
      gV = null,
      jV = null,
      ZV = null,
      cV = null;

    function bV(VV) {
      const XV = VV._device;
      XV !== cV && (SV?.clear(), SV = null, gV = null, jV = null, ZV = null, cV = null, cV = XV), gV ??= XV.createShaderModule({
        code: IV
      }), jV ??= function(VV) {
        return (0, pV.d)(VV, fV)
      }(VV), ZV ??= XV.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: tV.e.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: tV.e.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function kV(VV, XV, PV) {
      const tV = VV._device,
        pV = tV.createCommandEncoder();
      LV(VV, XV, pV, PV), tV.queue.submit([pV.finish()])
    }

    function LV(VV, XV, PV, tV) {
      if (XV.mipLevelCount <= 1) return;
      const pV = VV._device,
        fV = function(VV, XV) {
          const PV = VV._device;
          bV(VV), SV ??= new Map;
          let tV = SV.get(XV);
          return tV || (tV = PV.createRenderPipeline({
            layout: PV.createPipelineLayout({
              bindGroupLayouts: [ZV]
            }),
            vertex: {
              module: gV,
              entryPoint: "vs"
            },
            fragment: {
              module: gV,
              entryPoint: "fs",
              targets: [{
                format: XV
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), SV.set(XV, tV)), tV
        }(VV, XV.format),
        IV = null != tV ? {
          dimension: "2d",
          baseArrayLayer: tV,
          arrayLayerCount: 1
        } : {};
      for (let SV = 1; SV < XV.mipLevelCount; SV++) {
        const VV = XV.createView({
            baseMipLevel: SV - 1,
            mipLevelCount: 1,
            ...IV
          }),
          tV = XV.createView({
            baseMipLevel: SV,
            mipLevelCount: 1,
            ...IV
          }),
          gV = pV.createBindGroup({
            layout: ZV,
            entries: [{
              binding: 0,
              resource: VV
            }, {
              binding: 1,
              resource: jV
            }]
          }),
          cV = PV.beginRenderPass({
            colorAttachments: [{
              view: tV,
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
        cV.setPipeline(fV), cV.setBindGroup(0, gV), cV.draw(3), cV.end()
      }
    }
  },
  55458: (VV, XV, PV) => {
    function tV(VV, XV) {
      return Math.floor(Math.log2(Math.max(VV, XV))) + 1
    }
    PV.d(XV, {
      e: () => tV
    })
  },
  55434: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV,
      f: () => ZV
    });
    var tV = PV(55437),
      pV = PV(55439),
      fV = PV(55441),
      IV = PV(55447),
      SV = PV(55454),
      gV = PV(55458);

    function jV(VV, XV, PV, SV) {
      let jV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (XV < 1 || PV < 1 || SV < 1) && (0, tV.c)(722, XV, PV, SV);
      const ZV = VV._device,
        cV = jV.mipMaps ?? !0,
        bV = jV.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        kV = ZV.createTexture({
          size: {
            width: XV,
            height: PV,
            depthOrArrayLayers: SV
          },
          dimension: "2d",
          format: bV,
          mipLevelCount: cV ? (0, gV.e)(XV, PV) : 1,
          usage: pV.i.TEXTURE_BINDING | pV.i.COPY_DST | pV.i.RENDER_ATTACHMENT
        }),
        LV = (0, IV.d)(VV, {
          addressModeU: jV.addressModeU ?? "repeat",
          addressModeV: jV.addressModeV ?? "repeat",
          minFilter: jV.minFilter ?? "linear",
          magFilter: jV.magFilter ?? "linear",
          mipmapFilter: cV ? "linear" : "nearest"
        }),
        TV = {
          texture: kV,
          view: kV.createView({
            dimension: "2d-array"
          }),
          sampler: LV,
          width: XV,
          height: PV,
          layers: SV
        };
      return (0, fV.b)(TV), TV
    }

    function ZV(VV, XV, PV, pV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (PV < 0 || PV >= XV.layers || (0 | PV) !== PV) && (0, tV.c)(723, XV.layers, PV);
      const IV = fV.invertY ?? !0,
        gV = fV.premultiplyAlpha ?? !1;
      VV._device.queue.copyExternalImageToTexture({
        source: pV,
        flipY: IV
      }, {
        texture: XV.texture,
        origin: [0, 0, PV],
        premultipliedAlpha: gV
      }, [XV.width, XV.height, 1]), XV.texture.mipLevelCount > 1 && (0, SV.generateMipmaps)(VV, XV.texture, PV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);