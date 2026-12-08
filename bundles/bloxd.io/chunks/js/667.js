export const id = 667;
export const ids = [667];
export const modules = {
  57770: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(57761),
      fP = RP(57775);

    function sP(PP) {
      (0, fP.e)(PP), (0, AP.x)(PP);
      const JP = PP._surfaces;
      for (const RP of JP) RP._renderingContexts.length = 0, RP._ro?.disconnect(), RP._context.unconfigure();
      JP.length = 0;
      try {
        PP._disposeManagedResources?.(), PP._disposeStorageBuffers?.()
      } finally {
        PP._device.destroy()
      }
    }
  },
  57761: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      f: () => xP,
      j: () => vP,
      l: () => yP,
      p: () => ZP,
      t: () => LP,
      x: () => HP
    });
    var AP = RP(57712);
    var fP = "Babylon Lite v1.32.0",
      sP = RP(57767);

    function SP(PP) {
      return "clientWidth" in PP
    }
    var GP = 1;

    function lP(PP, JP, RP) {
      const lP = JP.getContext("webgpu");
      lP || (0, AP.d)(54), SP(JP) && JP.setAttribute("data-engine", fP);
      const wP = RP?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        IP = RP?.srgb ? (gP = wP).endsWith("-srgb") ? gP : `${gP}-srgb` : wP;
      var gP;
      const jP = RP?.alphaMode ?? "opaque";
      lP.configure({
        device: PP._device,
        format: wP,
        alphaMode: jP,
        viewFormats: [IP]
      });
      const vP = 1 === RP?.msaaSamples ? 1 : 4,
        yP = (0, sP.d)({
          lbl: "swapchain",
          format: IP,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return yP._eager = !0, {
        engine: PP,
        canvas: JP,
        format: IP,
        msaaSamples: vP,
        scRT: yP,
        maxDevicePixelRatio: RP?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: GP++,
        _context: lP,
        _configureFormat: wP,
        _alphaMode: jP,
        _renderingContexts: []
      }
    }

    function wP(PP) {
      const JP = PP._context.getCurrentTexture(),
        RP = PP.scRT;
      RP._colorTexture = JP, RP._colorView = JP.createView({
        format: PP.format
      }), RP._width = JP.width, RP._height = JP.height
    }

    function IP(PP) {
      const JP = PP.canvas;
      if (!SP(JP)) return;
      const RP = PP._w ?? JP.clientWidth,
        AP = PP._h ?? JP.clientHeight;
      if (!(RP > 0 && AP > 0)) return;
      const fP = Math.min(globalThis.devicePixelRatio || 1, PP.maxDevicePixelRatio);
      gP(PP, RP * fP | 0, AP * fP | 0)
    }

    function gP(PP, JP, RP) {
      const AP = PP.canvas,
        fP = 0 | JP,
        sP = 0 | RP;
      if (fP > 0 && sP > 0 && (fP !== AP.width || sP !== AP.height)) {
        AP.width = fP, AP.height = sP, PP.scRT._width = fP, PP.scRT._height = sP;
        for (const JP of PP._renderingContexts) JP._resize?.()
      }
    }
    var jP = 0;

    function vP(PP, JP) {
      return -1 !== PP._renderingContexts.indexOf(JP)
    }

    function yP(PP, JP) {
      return -1 === PP._renderingContexts.indexOf(JP) && (PP._renderingContexts.push(JP), !0)
    }
    var zP = null;
    var pP = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function xP(PP, JP) {
      const sP = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...zP ? zP() : {}
      });
      sP || (0, AP.d)(47);
      const SP = zP?.deviceFeatures?.(sP, JP) ?? function(PP) {
          return pP.filter((JP => PP.features.has(JP)))
        }(sP),
        GP = await sP.requestDevice({
          requiredFeatures: SP,
          requiredLimits: JP?.requiredLimits
        });
      console.log(`${fP} - WebGPU engine`);
      const gP = !!JP?.useHighPrecisionMatrix,
        jP = !!JP?.useFloatingOrigin;
      if (jP && !gP && (0, AP.d)(48), gP) {
        const {
          allocateF64Mat4: PP
        } = await RP.e(719).then((() => RP(68333)));
        0
      }
      let vP, yP, xP, LP;
      if (jP) {
        const [{
          wrapRenderableForFO: PP,
          lightFoVersion: JP,
          applyLightFoOffset: AP
        }, {
          makePackMeshWorld: fP
        }] = await Promise.all([RP.e(720).then((() => RP(68335))), RP.e(721).then((() => RP(68339)))]);
        vP = PP, yP = fP, xP = JP, LP = AP
      }
      const HP = {
          _device: GP
        },
        ZP = [HP];
      return Object.assign(HP, {
        engine: HP,
        surfaces: ZP,
        _surfaces: ZP,
        _device: GP,
        _options: JP,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: gP,
        useFloatingOrigin: jP,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: vP,
        _makePackMeshWorld: yP,
        _lightFoVersion: xP,
        _applyLightFoOffset: LP
      }, lP(HP, PP, JP)), IP(HP), wP(HP), HP
    }

    function LP(PP, JP, RP) {
      gP(PP, JP, RP)
    }

    function HP(PP) {
      PP._animFrameId && cancelAnimationFrame(PP._animFrameId), PP._animFrameId = 0, PP._renderFn = null, PP._flushGpuRetirements?.(PP)
    }

    function ZP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP.surfaces;
      if (RP !== PP.surfaces)
        for (let fP = RP.length; fP--;) RP[fP].engine !== PP && (0, AP.d)(49);
      nP(PP, JP, RP)
    }

    function nP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP._surfaces,
        AP = 0;
      for (let sP = RP.length; sP--;) AP += RP[sP]._renderingContexts.length;
      if (!AP) return PP.drawCallCount = 0, PP._flushGpuRetirements?.(PP);
      const fP = PP._device.createCommandEncoder({
        label: "frame"
      });
      PP._currentEncoder = fP, PP._currentDelta = JP;
      try {
        PP._gpuTimerBegin?.(fP), AP = 0;
        for (let PP = 0; PP < RP.length; PP++) {
          const JP = RP[PP];
          JP._capturePreFrame?.(JP), wP(JP);
          const fP = JP._renderingContexts;
          for (let PP = 0; PP < fP.length; PP++) {
            const JP = fP[PP];
            JP._update(), AP += JP._drawCallsPre + JP._record()
          }
        }
        const JP = PP._currentEncoder;
        for (let PP = 0; PP < RP.length; PP++) {
          const AP = RP[PP];
          AP._captureService?.(AP, JP)
        }
        PP._gpuTimerEnd?.(JP), PP._cbs[0] = JP.finish(), PP._device.queue.submit(PP._cbs), PP._flushGpuRetirements?.(PP), PP.drawCallCount = AP, PP._gpuTimerResolve?.()
      } finally {
        PP._currentEncoder = void 0
      }
    }
  },
  57716: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      e: () => sP,
      i: () => AP
    });
    var AP = globalThis.GPUTextureUsage,
      fP = globalThis.GPUBufferUsage,
      sP = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  57775: (PP, JP, RP) => {
    function AP(PP) {
      fP(PP.splice(0))
    }

    function fP(PP) {
      for (const RP of PP) try {
        RP()
      } catch (JP) {
        console.error("GPU resource retirement failed.", JP)
      }
    }

    function sP(PP, JP) {
      PP._flushGpuRetirements ??= SP, (PP._retirements ??= []).push(JP)
    }

    function SP(PP) {
      const JP = PP._retirements;
      if (!JP) return;
      PP._retirements = null;
      const RP = PP._retiring ??= new Set;
      RP.add(JP), queueMicrotask((() => {
        PP._device.queue.onSubmittedWorkDone().then((() => {
          RP.delete(JP), AP(JP)
        })).catch((() => {}))
      }))
    }

    function GP(PP) {
      const JP = PP._retirements,
        RP = PP._retiring;
      PP._retirements = null, PP._retiring = null, JP && AP(JP), RP?.forEach(AP)
    }
    RP.d(JP, {
      e: () => GP,
      i: () => sP
    })
  },
  57767: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      h: () => SP,
      i: () => GP
    });
    var AP = RP(57716);

    function fP(PP) {
      const JP = PP.size;
      return "canvas" in JP ? JP.canvas : JP
    }

    function sP(PP) {
      return {
        _descriptor: PP,
        _resolveSize: fP,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function SP(PP, JP) {
      if (PP._eager) return void PP._syncEager?.(JP);
      GP(PP);
      const RP = PP._descriptor,
        {
          width: sP,
          height: SP
        } = (PP._resolveSize ?? fP)(RP);
      PP._width = sP, PP._height = SP;
      const lP = JP._device;
      RP.format && (PP._colorTexture = lP.createTexture({
        label: RP.lbl,
        size: {
          width: sP,
          height: SP
        },
        format: RP.format,
        sampleCount: RP.samples,
        usage: AP.i.RENDER_ATTACHMENT | AP.i.TEXTURE_BINDING | AP.i.COPY_SRC | AP.i.COPY_DST
      }), PP._colorView = PP._colorTexture.createView()), RP.dFormat && (PP._depthTexture = lP.createTexture({
        label: RP.lbl,
        size: {
          width: sP,
          height: SP
        },
        format: RP.dFormat,
        sampleCount: RP.samples,
        usage: AP.i.RENDER_ATTACHMENT | AP.i.TEXTURE_BINDING
      }), PP._depthView = PP._depthTexture.createView())
    }

    function GP(PP) {
      if (!PP || PP._eager && !PP._disposeAttachments) return;
      const JP = PP._colorTexture,
        RP = PP._depthTexture;
      if (PP._colorTexture = PP._depthTexture = null, PP._colorView = PP._depthView = null, PP._width = PP._height = 0, PP._disposeAttachments) PP._disposeAttachments(JP, RP);
      else try {
        JP?.destroy()
      } finally {
        !1 !== PP._ownsDepthTexture && RP?.destroy()
      }
    }
  },
  57783: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      e: () => fP,
      i: () => sP
    });
    var AP = Float32Array,
      fP = Float64Array,
      sP = Uint32Array
  },
  57790: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    var AP = 16
  },
  57712: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = null;

    function fP(PP) {
      for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), fP = 1; fP < JP; fP++) RP[fP - 1] = arguments[fP];
      const sP = new Error(AP?.(PP, RP) ?? `#${PP}`);
      throw sP.lite = RP, sP
    }
  },
  57742: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(57729);

    function fP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const RP = JP.compare,
        fP = JP.lodMinClamp ?? 0,
        sP = JP.lodMaxClamp ?? 32,
        SP = void 0 !== RP || 0 !== fP || 32 !== sP ? `${RP??""}:${fP}:${sP}` : "";
      return (0, AP.e)(PP, JP, SP)
    }
  },
  57722: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = null;

    function fP(PP) {
      const JP = AP ??= new WeakMap;
      JP.set(PP, (JP.get(PP) ?? 0) + 1)
    }

    function sP(PP) {
      fP(PP.texture)
    }
  },
  57729: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP
    });
    var AP = null,
      fP = "nearest",
      sP = "clamp-to-edge",
      SP = {
        minFilter: fP,
        magFilter: fP,
        mipmapFilter: fP,
        addressModeU: sP,
        addressModeV: sP,
        addressModeW: sP,
        maxAnisotropy: 1
      };

    function GP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const fP = PP._device,
        sP = AP ??= new WeakMap;
      let GP = sP.get(fP);
      GP || sP.set(fP, GP = new Map);
      let lP = RP;
      for (const AP in SP) {
        const PP = AP;
        lP += `:${JP[PP]??SP[PP]}`
      }
      let wP = GP.get(lP);
      return wP || GP.set(lP, wP = fP.createSampler(JP)), wP
    }
  },
  57777: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => FP,
      i: () => eP
    });
    var AP = RP(57767),
      fP = RP(57761);

    function sP(PP, JP) {
      JP._passes.length = 0, PP._currentProcessedTask = JP;
      try {
        JP.record()
      } finally {
        PP._currentProcessedTask = null
      }
    }
    var SP = RP(57783);

    function GP(PP) {
      const JP = PP.worldMatrixVersion;
      if (PP._viewVer === JP) return PP._viewCache;
      const RP = PP._viewCache,
        AP = PP.worldMatrix,
        fP = PP._useFloatingOrigin,
        sP = fP ? 0 : AP[12],
        SP = fP ? 0 : AP[13],
        GP = fP ? 0 : AP[14];
      return RP[0] = AP[0], RP[1] = AP[4], RP[2] = AP[8], RP[3] = 0, RP[4] = AP[1], RP[5] = AP[5], RP[6] = AP[9], RP[7] = 0, RP[8] = AP[2], RP[9] = AP[6], RP[10] = AP[10], RP[11] = 0, RP[12] = -(AP[0] * sP + AP[1] * SP + AP[2] * GP), RP[13] = -(AP[4] * sP + AP[5] * SP + AP[6] * GP), RP[14] = -(AP[8] * sP + AP[9] * SP + AP[10] * GP), RP[15] = 1, PP._viewVer = JP, RP
    }
    var lP = null;

    function wP(PP) {
      return PP._projFov === PP.fov && PP._projNear === PP.nearPlane && PP._projFar === PP.farPlane || (PP._projFov = PP.fov, PP._projNear = PP.nearPlane, PP._projFar = PP.farPlane, PP._projRev = (PP._projRev ?? 0) + 1), PP.worldMatrixVersion + (PP._projRev ?? 0)
    }

    function IP(PP, JP) {
      const RP = wP(PP);
      if (PP._projVer === RP && PP._projAspect === JP) return PP._projCache;
      const AP = PP._projCache;
      return null !== lP && PP.ortho ? lP(PP, JP, AP) : function(PP, JP, RP, AP, fP) {
        const sP = 1 / Math.tan(.5 * JP),
          SP = fP - AP;
        PP[0] = sP / RP, PP[5] = sP, PP[10] = -AP / SP, PP[11] = 1, PP[14] = fP * AP / SP
      }(AP, PP.fov, JP, PP.nearPlane, PP.farPlane), PP._projVer = RP, PP._projAspect = JP, AP
    }
    var gP = RP(57716);

    function jP(PP, JP, RP) {
      return PP._device.createBuffer({
        label: RP,
        size: (AP = JP, fP = 16, Math.ceil(AP / fP) * fP),
        usage: gP.b.UNIFORM | gP.b.COPY_DST
      });
      var AP, fP
    }
    var vP = RP(57775),
      yP = null;

    function zP(PP) {
      const JP = PP._device,
        RP = yP ??= new WeakMap;
      let AP = RP.get(JP);
      return AP || (AP = JP.createBindGroupLayout({
        label: "Rp",
        entries: [{
          binding: 0,
          visibility: gP.e.VERTEX | gP.e.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: gP.e.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), RP.set(JP, AP)), AP
    }

    function pP(PP, JP, RP) {
      const AP = PP._device,
        fP = jP(PP, JP.byteLength, RP);
      try {
        AP.queue.writeBuffer(fP, 0, JP.buffer, JP.byteOffset, JP.byteLength)
      } catch (sP) {
        throw fP.destroy(), sP
      }
      return fP
    }
    var xP = RP(57790),
      LP = new SP.i(1),
      HP = new SP.b(LP.buffer);

    function ZP(PP) {
      let JP = 0;
      for (const RP of PP) JP += RP._lightVersion ?? 0;
      return JP
    }

    function nP(PP, JP) {
      PP.fill(0);
      let RP = 0;
      for (const AP of JP) {
        if (RP >= xP.d) break;
        AP._writeLightUbo && (AP._writeLightUbo(PP, 4 + 16 * RP), RP++)
      }
      LP[0] = RP, PP[0] = HP[0]
    }

    function DP(PP, JP) {
      let RP = JP._lightGpuState;
      const AP = 16 + 16 * xP.d * 4;
      if (RP && RP._byteSize === AP) return RP;
      const fP = !RP;
      RP?._buffer.destroy();
      const sP = new SP.b(AP / 4);
      return nP(sP, JP.lights), PP._applyLightFoOffset?.(sP, JP), RP = {
        _buffer: pP(PP, sP),
        _scratch: sP,
        U_: ZP(JP.lights) + (PP._lightFoVersion?.(JP) ?? 0),
        _listVersion: JP._lightListVersion ?? 0,
        _lightCount: JP.lights.length,
        _byteSize: AP
      }, JP._lightGpuState = RP, fP && JP._disposables.push((() => {
        JP._lightGpuState?._buffer.destroy(), JP._lightGpuState = void 0
      })), RP
    }

    function TP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const fP = JP;
      if (0 === AP && 16 === fP.length) return void PP.set(fP, RP);
      const sP = AP,
        SP = RP;
      PP[SP + 0] = fP[sP + 0], PP[SP + 1] = fP[sP + 1], PP[SP + 2] = fP[sP + 2], PP[SP + 3] = fP[sP + 3], PP[SP + 4] = fP[sP + 4], PP[SP + 5] = fP[sP + 5], PP[SP + 6] = fP[sP + 6], PP[SP + 7] = fP[sP + 7], PP[SP + 8] = fP[sP + 8], PP[SP + 9] = fP[sP + 9], PP[SP + 10] = fP[sP + 10], PP[SP + 11] = fP[sP + 11], PP[SP + 12] = fP[sP + 12], PP[SP + 13] = fP[sP + 13], PP[SP + 14] = fP[sP + 14], PP[SP + 15] = fP[sP + 15]
    }

    function hP(PP, JP, RP, AP, fP) {
      PP.fill(0);
      const sP = function(PP, JP) {
          const RP = wP(PP);
          if (PP._vpVer === RP && PP._vpAspect === JP) return PP._vpCache;
          const AP = PP._vpCache;
          return function(PP, JP, RP, AP, fP, sP) {
            const SP = RP[AP],
              GP = RP[AP + 1],
              lP = RP[AP + 2],
              wP = RP[AP + 3],
              IP = RP[AP + 4],
              gP = RP[AP + 5],
              jP = RP[AP + 6],
              vP = RP[AP + 7],
              yP = RP[AP + 8],
              zP = RP[AP + 9],
              pP = RP[AP + 10],
              xP = RP[AP + 11],
              LP = RP[AP + 12],
              HP = RP[AP + 13],
              ZP = RP[AP + 14],
              nP = RP[AP + 15];
            let DP = fP[sP],
              TP = fP[sP + 1],
              hP = fP[sP + 2],
              aP = fP[sP + 3];
            PP[JP] = SP * DP + IP * TP + yP * hP + LP * aP, PP[JP + 1] = GP * DP + gP * TP + zP * hP + HP * aP, PP[JP + 2] = lP * DP + jP * TP + pP * hP + ZP * aP, PP[JP + 3] = wP * DP + vP * TP + xP * hP + nP * aP, DP = fP[sP + 4], TP = fP[sP + 5], hP = fP[sP + 6], aP = fP[sP + 7], PP[JP + 4] = SP * DP + IP * TP + yP * hP + LP * aP, PP[JP + 5] = GP * DP + gP * TP + zP * hP + HP * aP, PP[JP + 6] = lP * DP + jP * TP + pP * hP + ZP * aP, PP[JP + 7] = wP * DP + vP * TP + xP * hP + nP * aP, DP = fP[sP + 8], TP = fP[sP + 9], hP = fP[sP + 10], aP = fP[sP + 11], PP[JP + 8] = SP * DP + IP * TP + yP * hP + LP * aP, PP[JP + 9] = GP * DP + gP * TP + zP * hP + HP * aP, PP[JP + 10] = lP * DP + jP * TP + pP * hP + ZP * aP, PP[JP + 11] = wP * DP + vP * TP + xP * hP + nP * aP, DP = fP[sP + 12], TP = fP[sP + 13], hP = fP[sP + 14], aP = fP[sP + 15], PP[JP + 12] = SP * DP + IP * TP + yP * hP + LP * aP, PP[JP + 13] = GP * DP + gP * TP + zP * hP + HP * aP, PP[JP + 14] = lP * DP + jP * TP + pP * hP + ZP * aP, PP[JP + 15] = wP * DP + vP * TP + xP * hP + nP * aP
          }(AP, 0, IP(PP, JP), 0, GP(PP), 0), PP._vpVer = RP, PP._vpAspect = JP, AP
        }(AP, fP),
        SP = GP(AP),
        lP = AP.worldMatrix;
      TP(PP, sP, 0), TP(PP, SP, 16), JP.useFloatingOrigin ? (PP[32] = 0, PP[33] = 0, PP[34] = 0) : (PP[32] = lP[12], PP[33] = lP[13], PP[34] = lP[14]), PP[87] = JP.canvas.width;
      const gP = RP.imageProcessing;
      PP[76] = gP.exposure, PP[77] = gP.contrast, PP[78] = RP._envTextures?.lodGenerationScale ?? .8, PP[79] = +gP.toneMappingEnabled, PP[37] = JP.canvas.height
    }

    function aP(PP, JP) {
      return {
        _renderables: PP,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: JP
      }
    }

    function YP(PP, JP, RP) {
      PP.clr ??= !0;
      const fP = PP.rt._descriptor,
        sP = PP.depth?._descriptor,
        lP = {
          _colorFormat: fP.format,
          _depthStencilFormat: sP?.dFormat ?? fP.dFormat,
          _depthCompare: fP.depthCompare ?? sP?.depthCompare,
          _sampleCount: fP.samples
        },
        IP = {
          loadOp: "clear",
          storeOp: "store"
        },
        gP = {
          ...aP([], -1),
          name: PP.name,
          _config: PP,
          _ownsTargets: !PP.sharedRt,
          engine: JP,
          Rp: RP,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [IP]
          },
          _colorAttachment: IP,
          _sceneUBO: jP(JP, 368),
          _suData: new SP.b(92),
          _sceneUboCacheKey: [],
          _targetSignature: lP,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (gP._disposed) throw new Error("RenderTask has been disposed.");
            gP._recordExplicit ? gP._recordExplicit(gP, !0) : mP(gP, !1 !== PP.autoMirror ? RP._renderables.slice() : gP._renderables, !0)
          },
          execute: () => function(PP, JP, RP) {
            if (!1 === PP.enabled) return 0;
            const AP = PP.Rp;
            ! function(PP, JP, RP) {
              const AP = PP.Rp;
              !1 !== PP._config.autoMirror && PP._lastVersion !== AP._renderableVersion && mP(PP, AP._renderables.slice());
              rP(PP, JP);
              const fP = PP._updateContext,
                sP = PP._config.cam ?? AP.camera;
              RP._colorFormat && (PP._config._skipClusteredLights || AP._clusteredLightUpdater?.(sP, fP.targetWidth, fP.targetHeight), function(PP, JP) {
                const RP = DP(PP, JP),
                  AP = ZP(JP.lights) + (PP._lightFoVersion?.(JP) ?? 0),
                  fP = JP._lightListVersion ?? 0;
                AP === RP.U_ && fP === RP._listVersion && JP.lights.length === RP._lightCount || (RP.U_ = AP, RP._listVersion = fP, RP._lightCount = JP.lights.length, nP(RP._scratch, JP.lights), PP._applyLightFoOffset?.(RP._scratch, JP), PP._device.queue.writeBuffer(RP._buffer, 0, RP._scratch)), RP._buffer
              }(JP, AP));
              (function(PP, JP, RP, AP) {
                if (!AP) return;
                const fP = AP.viewport,
                  sP = PP._config.rt,
                  SP = (PP._config.cs ? JP.canvas.width / JP.canvas.height : sP._width / sP._height) * (fP ? fP.width / fP.height : 1),
                  GP = RP.fog,
                  lP = RP.imageProcessing,
                  IP = wP(AP),
                  gP = RP._envTextures,
                  jP = PP._sceneUboCacheKey;
                if (jP[0] === AP && jP[1] === GP && jP[2] === IP && jP[3] === SP && jP[4] === lP.exposure && jP[5] === lP.contrast && jP[6] === gP) return;
                jP[0] = AP, jP[1] = GP, jP[2] = IP, jP[3] = SP, jP[4] = lP.exposure, jP[5] = lP.contrast, jP[6] = gP;
                const vP = PP._suData;
                hP(vP, JP, RP, AP, SP);
                const yP = RP._sceneUboContributors;
                if (yP)
                  for (const wP of yP) wP(vP, RP);
                JP._device.queue.writeBuffer(PP._sceneUBO, 0, vP)
              })(PP, JP, AP, sP), fP.mJP = sP, PP._batchState?._reset(), XP(PP._opaqueBindings, fP), XP(PP._directBindings, fP), XP(PP._transparentBindings, fP), PP._batchState?._flush(JP),
                function(PP, JP) {
                  const RP = PP._transparentBindings;
                  if (RP.length <= 1 || !JP) return;
                  const AP = GP(JP);
                  for (const fP of RP) {
                    const PP = fP.renderable._worldCenter;
                    fP._sortDistance = PP ? PP[0] * AP[2] + PP[1] * AP[6] + PP[2] * AP[10] + AP[14] : 0
                  }
                  RP.sort(iP)
                }(PP, sP)
            }(PP, JP, RP);
            const fP = PP._colorAttachment,
              sP = PP._config;
            sP.rt._colorView && (sP.rt === AP.surface.scRT && (fP.view = sP.rt._colorView), fP.resolveTarget = sP.rst?._colorView ?? void 0, fP.clearValue = sP.clrColor ?? AP.clearColor, fP.loadOp = sP.clr ? "clear" : "load");
            if (PP._executeWithTransmission) return PP._executeWithTransmission(RP._sampleCount);
            const SP = JP._currentEncoder.beginRenderPass(PP._renderPassDescriptor),
              lP = OP(PP, SP);
            return SP.end(), lP
          }(gP, JP, lP),
          dispose() {
            if (gP._disposed) return;
            gP._disposed = !0;
            const JP = gP._pendingMeshes;
            JP && (JP.length = 0);
            for (const PP of gP._renderables) gP._retireRenderable?.(gP.engine, PP);
            gP._passes.length = gP._opaqueBindings.length = gP._directBindings.length = 0, gP._transparentBindings.length = gP._renderables.length = gP._ob.length = 0, gP._ownsTargets && ((0, AP.i)(PP.rt), (0, AP.i)(PP.rst)), PP.depth?._eager || (0, AP.i)(PP.depth);
            const RP = gP._sceneUBO;
            (0, vP.i)(gP.engine, (() => RP.destroy())), gP._batchState?._release(gP.engine), gP._batchState = void 0
          }
        };
      return gP
    }

    function iP(PP, JP) {
      return JP._sortDistance - PP._sortDistance || PP.renderable.order - JP.renderable.order
    }

    function WP(PP, JP) {
      return PP.renderable.order - JP.renderable.order
    }

    function mP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP._renderables,
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        sP = arguments.length > 4 ? arguments[4] : void 0;
      const SP = PP._config,
        GP = SP.rt,
        lP = PP._batchState,
        wP = aP(JP, PP.Rp._renderableVersion);
      if (RP) {
        const JP = (JP, RP) => {
          JP && (RP || PP._ownsTargets || JP._eager) && (0, AP.h)(JP, PP.engine)
        };
        JP(GP), GP._descriptor.samples > 1 && JP(SP.rst), JP(SP.depth, !0)
      }
      const {
        _opaqueBindings: IP,
        _directBindings: gP,
        _transparentBindings: jP
      } = wP;
      try {
        for (const RP of JP) {
          const JP = RP.bind(PP.engine, PP._targetSignature);
          wP._batchState = PP._targetSignature._collectBatches?.(wP._batchState, JP), RP.isTransparent || RP._transmissive ? jP.push(JP) : RP._direct ? gP.push(JP) : IP.push(JP)
        }
        IP.sort(WP), gP.sort(WP), RP && rP(PP, PP.engine, !1)
      } catch (vP) {
        throw wP._batchState?._release(void 0, sP ?? [lP]), vP
      }
      return RP && (! function(PP, JP) {
        const RP = PP._config,
          AP = PP._colorAttachment;
        AP.view = JP._colorView, PP._renderPassDescriptor.colorAttachments = JP._colorView ? [AP] : [];
        const fP = RP.depth ?? JP,
          sP = fP._depthView;
        let SP;
        if (sP) {
          const PP = fP._descriptor,
            JP = (RP.depth ? fP._eager : !1 === RP.depthClear) ? "load" : "clear";
          SP = {
            view: sP,
            depthClearValue: PP.depthClearValue ?? 0,
            depthLoadOp: JP,
            depthStoreOp: "store"
          }, PP.dFormat?.includes("stencil") && (SP.stencilClearValue = 0, SP.stencilLoadOp = JP, SP.stencilStoreOp = "store")
        }
        PP._renderPassDescriptor.depthStencilAttachment = SP
      }(PP, GP), PP._updateContext.targetWidth = GP._width, PP._updateContext.targetHeight = GP._height), fP && (Object.assign(PP, wP), lP?._release(PP.engine, [wP._batchState])), wP
    }

    function OP(PP, JP) {
      const RP = PP.engine,
        AP = PP._config,
        sP = AP.rt,
        SP = PP.Rp,
        GP = PP._opaqueBindings,
        lP = PP._ob,
        wP = PP._sceneBG;
      if (function(PP, JP, RP, AP) {
          const fP = JP?.viewport;
          if (!fP) return;
          const sP = Math.floor(fP.x * RP),
            SP = Math.floor((1 - fP.y - fP.height) * AP),
            GP = Math.ceil((fP.x + fP.width) * RP) - sP,
            lP = Math.ceil((1 - fP.y) * AP) - SP;
          PP.setViewport(sP, SP, GP, lP, 0, 1), PP.setScissorRect(sP, SP, GP, lP)
        }(JP, AP.cam ?? SP.camera, sP._width, sP._height), JP.setBindGroup(0, wP), PP._lastVis !== fP.b || !lP.length) {
        const JP = sP._descriptor,
          AP = RP._device.createRenderBundleEncoder({
            colorFormats: JP.format ? [JP.format] : [],
            depthStencilFormat: PP._targetSignature._depthStencilFormat,
            sampleCount: JP.samples
          });
        AP.setBindGroup(0, wP), oP(AP, GP, RP), lP[0] = AP.finish(), PP._lastVis = fP.b
      }
      let IP = GP.length;
      return JP.executeBundles(lP), JP.setBindGroup(0, wP), IP += oP(JP, PP._directBindings, RP), IP += oP(JP, PP._transparentBindings, RP), IP
    }

    function rP(PP, JP) {
      let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const AP = DP(JP, PP.Rp)._buffer;
      if (AP === PP._lightsUBO) return;
      const fP = JP._device.createBindGroup({
        layout: zP(JP),
        entries: [{
          binding: 0,
          resource: {
            buffer: PP._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: AP
          }
        }]
      });
      PP._lightsUBO = AP, PP._sceneBG = fP, RP && (PP._ob = [])
    }

    function XP(PP, JP) {
      for (const RP of PP) RP.update?.(JP)
    }

    function oP(PP, JP, RP) {
      let AP = null,
        fP = 0;
      for (const sP of JP) {
        const JP = sP.renderable.mesh;
        JP && !1 === JP.visible || (sP.pipeline !== AP && (PP.setPipeline(sP.pipeline), AP = sP.pipeline), fP += sP.draw(PP, RP))
      }
      return fP
    }

    function NP(PP) {
      const JP = PP._materialSwapQueue;
      if (!JP[0] || PP._runtimeBuilds?.w) return;
      let AP, fP, sP;
      const SP = PP._renderables;
      for (const RP of JP) {
        const JP = RP.material;
        if (!JP) continue;
        const GP = RP._runtimeThinBuild;
        if (GP) {
          fP = GP(PP, RP, fP);
          continue
        }
        const lP = PP._groups.get(JP._buildGroup),
          wP = lP?.r;
        if (!wP) {
          (sP ??= []).push(RP);
          continue
        }
        if (lP._w?.(RP)) {
          (sP ??= []).push([RP, JP]);
          continue
        }
        const IP = PP._meshDisposables.get(RP);
        IP && (PP._meshDisposables.delete(RP), (0, vP.i)(PP.surface.engine, (() => IP.forEach((PP => PP())))));
        const gP = lP.o;
        let jP;
        for (let PP = SP.length; PP--;) SP[PP].mesh === RP && (jP = SP.splice(PP, 1)[0]);
        JP._csmGen = -~JP._csmGen;
        const yP = wP(PP, RP);
        if (gP) {
          const PP = gP.indexOf(jP);
          PP < 0 ? gP.push(yP) : gP[PP] = yP
        }
        AP = SP.push(yP)
      }
      if (AP && (SP.sort(((PP, JP) => PP.order - JP.order)), PP._renderableVersion++, PP._materialEpoch++), JP.length = 0, !sP) return fP;
      const GP = sP;
      return RP.e(725).then((() => RP(68360))).then((JP => {
        let {
          C: RP
        } = JP;
        return RP(PP, GP, fP)
      }), (JP => {
        const RP = PP._runtimeBuilds;
        RP ? RP._x(JP) : console.error(JP)
      }))
    }
    var cP = null;

    function FP(PP, JP) {
      const RP = PP.engine,
        fP = {
          _kind: "Rp",
          surface: PP,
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
            RP.useFloatingOrigin && fP.camera && !fP.camera._useFloatingOrigin && (fP.camera._useFloatingOrigin = !0, fP.camera._viewVer = -1, fP.camera._vpVer = -1);
            const PP = fP.fixedDeltaMs > 0 ? fP.fixedDeltaMs : RP._currentDelta,
              JP = RP._currentEncoder;
            let AP = 0;
            for (const RP of fP._beforeRender) RP(PP);
            fP._materialSwapQueue.length && NP(fP);
            for (const sP of fP._prePasses) AP += sP.execute(JP, RP);
            for (const sP of fP._uniformUpdaters) sP.update(RP);
            fP._drawCallsPre = AP
          },
          _record: () => fP._frameGraph.execute(),
          _resize() {
            fP._frameGraph.build()
          }
        },
        SP = function() {
          const PP = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let JP = 0; JP < PP._tasks.length; JP++) sP(PP, PP._tasks[JP]);
              for (const JP of PP._tasks)
                for (const PP of JP._passes) PP._initialize()
            },
            execute() {
              let JP = 0;
              for (const RP of PP._tasks)
                if (!1 !== RP.executionEnabled)
                  if (RP.execute) JP += RP.execute();
                  else
                    for (const PP of RP._passes) JP += PP._execute();
              return JP
            },
            dispose() {
              for (const JP of PP._tasks) JP.dispose();
              PP._tasks.length = 0, PP._currentProcessedTask = null
            }
          };
          return PP
        }();
      if (fP._frameGraph = SP, !1 !== JP?.defaultRenderTask) {
        const JP = PP.msaaSamples > 1,
          sP = JP ? (0, AP.d)({
            lbl: "scene-color",
            format: PP.format,
            dFormat: "depth24plus-stencil8",
            samples: PP.msaaSamples,
            size: PP
          }) : PP.scRT,
          GP = JP ? void 0 : (0, AP.d)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: PP
          });
        ! function(PP, JP) {
          PP._tasks.push(JP)
        }(SP, YP({
          name: "Rp",
          rt: sP,
          rst: JP ? PP.scRT : void 0,
          depth: GP
        }, RP, fP))
      }
      return fP._disposables.push((() => SP.dispose())), fP
    }
    async function kP(PP) {
      const JP = PP;
      for (JP._built || (JP._materialSwapQueue.length = 0); JP._deferredBuilders.length;) {
        const PP = JP._deferredBuilders.splice(0);
        await Promise.all(PP.map((PP => PP())))
      }
      await NP(JP), cP?.get(JP)?.() || (JP._runtimeBuilds?._e(), JP._renderableVersion++, JP._built = !0), await (JP._rebuildHook?.(JP))
    }
    var qP = null;
    async function eP(PP) {
      const JP = PP,
        AP = JP.surface;
      (0, fP.j)(AP, JP) || (await kP(PP), JP._renderables.sort(dP), await Promise.all(JP._frameGraph._tasks.map((PP => PP._preload?.()))), qP && await qP(JP), JP._frameGraph.build(), AP._renderingContexts[0] && (await RP.e(723).then((() => RP(68349)))).configureSwapchainOverlayScene(AP, JP), cP?.get(JP)?.() || (0, fP.l)(AP, JP))
    }
    var dP = (PP, JP) => PP.order - JP.order
  },
  57752: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP,
      h: () => IP
    });
    var AP = RP(57712),
      fP = RP(57716),
      sP = RP(57722),
      SP = RP(57729),
      GP = RP(57737),
      lP = RP(57740);

    function wP(PP, JP, RP) {
      let GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (JP < 1 || RP < 1) && (0, AP.d)(676, JP, RP);
      const wP = PP._device,
        IP = GP.mipMaps ?? !1,
        gP = GP.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        jP = IP ? (0, lP.b)(JP, RP) : 1,
        vP = wP.createTexture({
          size: {
            width: JP,
            height: RP
          },
          format: gP,
          mipLevelCount: jP,
          usage: fP.i.TEXTURE_BINDING | fP.i.COPY_DST | fP.i.RENDER_ATTACHMENT
        }),
        yP = {
          addressModeU: GP.addressModeU ?? "clamp-to-edge",
          addressModeV: GP.addressModeV ?? "clamp-to-edge",
          minFilter: GP.minFilter ?? "linear",
          magFilter: GP.magFilter ?? "linear",
          mipmapFilter: IP ? "linear" : "nearest"
        },
        zP = (0, SP.e)(PP, yP),
        pP = {
          texture: vP,
          view: vP.createView(),
          sampler: zP,
          width: JP,
          height: RP
        };
      return (0, sP.c)(pP), PP._dlr && PP._dlr.t(pP, {
        kind: "dynamic",
        width: JP,
        height: RP,
        format: gP,
        levels: jP,
        samplerDesc: yP,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), pP
    }

    function IP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const fP = AP.invertY ?? !0,
        sP = AP.premultiplyAlpha ?? !1;
      PP._device.queue.copyExternalImageToTexture({
        source: RP,
        flipY: fP
      }, {
        texture: JP.texture,
        premultipliedAlpha: sP
      }, [JP.width, JP.height]);
      const SP = JP._recoverySource;
      SP && "dynamic" === SP.kind && (SP.source = RP, SP.flipY = fP, SP.premultipliedAlpha = sP), JP.texture.mipLevelCount > 1 && (0, GP.generateMipmaps)(PP, JP.texture)
    }
  },
  57744: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP
    });
    var AP = RP(57712),
      fP = RP(57716),
      sP = RP(57722),
      SP = RP(57729),
      GP = RP(57740);
    async function lP(PP, JP) {
      let lP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [wP, IP] = function(PP) {
        const JP = PP,
          RP = [
            [JP.displayWidth, JP.displayHeight],
            [JP.videoWidth, JP.videoHeight],
            [JP.naturalWidth, JP.naturalHeight],
            [JP.width, JP.height]
          ];
        for (const [AP, fP] of RP)
          if (void 0 !== AP && void 0 !== fP && Number.isInteger(AP) && Number.isInteger(fP) && AP > 0 && fP > 0) return [AP, fP];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(JP), [gP, jP] = function(PP, JP, RP) {
        if (void 0 === RP) return [PP, JP];
        if (!Number.isInteger(RP) || RP < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${RP})`);
        if (Math.max(PP, JP) <= RP) return [PP, JP];
        const AP = RP / Math.max(PP, JP);
        return PP >= JP ? [RP, Math.max(1, Math.round(JP * AP))] : [Math.max(1, Math.round(PP * AP)), RP]
      }(wP, IP, lP.maxDimension), vP = lP.mipMaps ?? !0, yP = lP.premultiplyAlpha ?? !1;
      let zP = JP,
        pP = null;
      const xP = {
        texture: null
      };
      try {
        gP === wP && jP === IP || (pP = await createImageBitmap(JP, {
          resizeWidth: gP,
          resizeHeight: jP,
          resizeQuality: "high",
          premultiplyAlpha: yP ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), zP = pP);
        const LP = PP._device,
          HP = lP.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          ZP = vP ? (0, GP.b)(gP, jP) : 1,
          nP = ZP > 1 ? (await Promise.resolve().then((() => RP(57737)))).generateMipmaps : null,
          DP = {
            addressModeU: lP.addressModeU ?? "repeat",
            addressModeV: lP.addressModeV ?? "repeat",
            minFilter: lP.minFilter ?? "linear",
            magFilter: lP.magFilter ?? "linear",
            mipmapFilter: vP ? "linear" : "nearest"
          };
        DP.maxAnisotropy = "linear" === DP.minFilter && "linear" === DP.magFilter && "linear" === DP.mipmapFilter ? 4 : 1;
        const TP = lP.invertY ?? !0,
          hP = async JP => {
            let RP;
            LP.pushErrorScope("validation"), LP.pushErrorScope("out-of-memory");
            let sP = null;
            try {
              const RP = xP.texture = LP.createTexture({
                size: {
                  width: gP,
                  height: jP
                },
                format: HP,
                mipLevelCount: ZP,
                usage: fP.i.TEXTURE_BINDING | fP.i.COPY_DST | fP.i.RENDER_ATTACHMENT
              });
              LP.queue.copyExternalImageToTexture({
                source: JP,
                flipY: TP
              }, {
                texture: RP,
                premultipliedAlpha: yP
              }, {
                width: gP,
                height: jP
              }), nP && nP(PP, RP), sP = (0, SP.e)(PP, DP)
            } catch (vP) {
              RP = vP
            }
            const [GP, lP] = await Promise.all([LP.popErrorScope(), LP.popErrorScope()]);
            if (RP) throw RP;
            const wP = lP ?? GP;
            if (wP) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${wP.message}`, {
              cause: wP
            });
            const IP = xP.texture;
            return IP && sP || (0, AP.d)(677), {
              texture: IP,
              view: IP.createView(),
              sampler: sP,
              width: gP,
              height: jP
            }
          }, aP = await (PP._dlr?.x(zP, gP, jP, HP, ZP, DP, TP, yP, hP)) ?? await hP(zP);
        return (0, sP.c)(aP), aP
      } catch (LP) {
        throw xP.texture?.destroy(), LP
      } finally {
        pP?.close()
      }
    }
  },
  57737: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      generateMipmaps: () => vP,
      recordMipmaps: () => yP
    });
    var AP = RP(57716),
      fP = RP(57729),
      sP = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var SP = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      GP = null,
      lP = null,
      wP = null,
      IP = null,
      gP = null;

    function jP(PP) {
      const JP = PP._device;
      JP !== gP && (GP?.clear(), GP = null, lP = null, wP = null, IP = null, gP = null, gP = JP), lP ??= JP.createShaderModule({
        code: SP
      }), wP ??= function(PP) {
        return (0, fP.e)(PP, sP)
      }(PP), IP ??= JP.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: AP.e.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: AP.e.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function vP(PP, JP, RP) {
      const AP = PP._device,
        fP = AP.createCommandEncoder();
      yP(PP, JP, fP, RP), AP.queue.submit([fP.finish()])
    }

    function yP(PP, JP, RP, AP) {
      if (JP.mipLevelCount <= 1) return;
      const fP = PP._device,
        sP = function(PP, JP) {
          const RP = PP._device;
          jP(PP), GP ??= new Map;
          let AP = GP.get(JP);
          return AP || (AP = RP.createRenderPipeline({
            layout: RP.createPipelineLayout({
              bindGroupLayouts: [IP]
            }),
            vertex: {
              module: lP,
              entryPoint: "vs"
            },
            fragment: {
              module: lP,
              entryPoint: "fs",
              targets: [{
                format: JP
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), GP.set(JP, AP)), AP
        }(PP, JP.format),
        SP = null != AP ? {
          dimension: "2d",
          baseArrayLayer: AP,
          arrayLayerCount: 1
        } : {};
      for (let GP = 1; GP < JP.mipLevelCount; GP++) {
        const PP = JP.createView({
            baseMipLevel: GP - 1,
            mipLevelCount: 1,
            ...SP
          }),
          AP = JP.createView({
            baseMipLevel: GP,
            mipLevelCount: 1,
            ...SP
          }),
          lP = fP.createBindGroup({
            layout: IP,
            entries: [{
              binding: 0,
              resource: PP
            }, {
              binding: 1,
              resource: wP
            }]
          }),
          gP = RP.beginRenderPass({
            colorAttachments: [{
              view: AP,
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
        gP.setPipeline(sP), gP.setBindGroup(0, lP), gP.draw(3), gP.end()
      }
    }
  },
  57740: (PP, JP, RP) => {
    function AP(PP, JP) {
      return Math.floor(Math.log2(Math.max(PP, JP))) + 1
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  57707: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP,
      i: () => IP
    });
    var AP = RP(57712),
      fP = RP(57716),
      sP = RP(57722),
      SP = RP(57729),
      GP = RP(57737),
      lP = RP(57740);

    function wP(PP, JP, RP, GP) {
      let wP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (JP < 1 || RP < 1 || GP < 1) && (0, AP.d)(722, JP, RP, GP);
      const IP = PP._device,
        gP = wP.mipMaps ?? !0,
        jP = wP.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        vP = IP.createTexture({
          size: {
            width: JP,
            height: RP,
            depthOrArrayLayers: GP
          },
          dimension: "2d",
          format: jP,
          mipLevelCount: gP ? (0, lP.b)(JP, RP) : 1,
          usage: fP.i.TEXTURE_BINDING | fP.i.COPY_DST | fP.i.RENDER_ATTACHMENT
        }),
        yP = (0, SP.e)(PP, {
          addressModeU: wP.addressModeU ?? "repeat",
          addressModeV: wP.addressModeV ?? "repeat",
          minFilter: wP.minFilter ?? "linear",
          magFilter: wP.magFilter ?? "linear",
          mipmapFilter: gP ? "linear" : "nearest"
        }),
        zP = {
          texture: vP,
          view: vP.createView({
            dimension: "2d-array"
          }),
          sampler: yP,
          width: JP,
          height: RP,
          layers: GP
        };
      return (0, sP.c)(zP), zP
    }

    function IP(PP, JP, RP, fP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (RP < 0 || RP >= JP.layers || (0 | RP) !== RP) && (0, AP.d)(723, JP.layers, RP);
      const SP = sP.invertY ?? !0,
        lP = sP.premultiplyAlpha ?? !1;
      PP._device.queue.copyExternalImageToTexture({
        source: fP,
        flipY: SP
      }, {
        texture: JP.texture,
        origin: [0, 0, RP],
        premultipliedAlpha: lP
      }, [JP.width, JP.height, 1]), JP.texture.mipLevelCount > 1 && (0, GP.generateMipmaps)(PP, JP.texture, RP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);