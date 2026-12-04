export const id = 657;
export const ids = [657];
export const modules = {
  56635: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(56625),
      as = qs(56642);

    function Ys(ss) {
      (0, as.d)(ss), (0, Ps.u)(ss);
      const Ms = ss._surfaces;
      for (const qs of Ms) qs._renderingContexts.length = 0, qs._ro?.disconnect(), qs._context.unconfigure();
      Ms.length = 0;
      try {
        ss._disposeManagedResources?.(), ss._disposeStorageBuffers?.()
      } finally {
        ss._device.destroy()
      }
    }
  },
  56625: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      g: () => Ds,
      j: () => os,
      k: () => Bs,
      m: () => Zs,
      q: () => ts,
      u: () => Gs
    });
    var Ps = qs(56580);
    var as = "Babylon Lite v1.32.0",
      Ys = qs(56628);

    function bs(ss) {
      return "clientWidth" in ss
    }
    var gs = 1;

    function vs(ss, Ms, qs) {
      const vs = Ms.getContext("webgpu");
      vs || (0, Ps.c)(54), bs(Ms) && Ms.setAttribute("data-engine", as);
      const Fs = qs?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        zs = qs?.srgb ? (Xs = Fs).endsWith("-srgb") ? Xs : `${Xs}-srgb` : Fs;
      var Xs;
      const ds = qs?.alphaMode ?? "opaque";
      vs.configure({
        device: ss._device,
        format: Fs,
        alphaMode: ds,
        viewFormats: [zs]
      });
      const os = 1 === qs?.msaaSamples ? 1 : 4,
        Bs = (0, Ys.d)({
          lbl: "swapchain",
          format: zs,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return Bs._eager = !0, {
        engine: ss,
        canvas: Ms,
        format: zs,
        msaaSamples: os,
        scRT: Bs,
        maxDevicePixelRatio: qs?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: gs++,
        _context: vs,
        _configureFormat: Fs,
        _alphaMode: ds,
        _renderingContexts: []
      }
    }

    function Fs(ss) {
      const Ms = ss._context.getCurrentTexture(),
        qs = ss.scRT;
      qs._colorTexture = Ms, qs._colorView = Ms.createView({
        format: ss.format
      }), qs._width = Ms.width, qs._height = Ms.height
    }

    function zs(ss) {
      const Ms = ss.canvas;
      if (!bs(Ms)) return;
      const qs = ss._w ?? Ms.clientWidth,
        Ps = ss._h ?? Ms.clientHeight;
      if (!(qs > 0 && Ps > 0)) return;
      const as = Math.min(globalThis.devicePixelRatio || 1, ss.maxDevicePixelRatio);
      Xs(ss, qs * as | 0, Ps * as | 0)
    }

    function Xs(ss, Ms, qs) {
      const Ps = ss.canvas,
        as = 0 | Ms,
        Ys = 0 | qs;
      if (as > 0 && Ys > 0 && (as !== Ps.width || Ys !== Ps.height)) {
        Ps.width = as, Ps.height = Ys, ss.scRT._width = as, ss.scRT._height = Ys;
        for (const Ms of ss._renderingContexts) Ms._resize?.()
      }
    }
    var ds = 0;

    function os(ss, Ms) {
      return -1 !== ss._renderingContexts.indexOf(Ms)
    }

    function Bs(ss, Ms) {
      return -1 === ss._renderingContexts.indexOf(Ms) && (ss._renderingContexts.push(Ms), !0)
    }
    var Os = null;
    var is = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function Ds(ss, Ms) {
      const Ys = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...Os ? Os() : {}
      });
      Ys || (0, Ps.c)(47);
      const bs = Os?.deviceFeatures?.(Ys, Ms) ?? function(ss) {
          return is.filter((Ms => ss.features.has(Ms)))
        }(Ys),
        gs = await Ys.requestDevice({
          requiredFeatures: bs,
          requiredLimits: Ms?.requiredLimits
        });
      console.log(`${as} - WebGPU engine`);
      const Xs = !!Ms?.useHighPrecisionMatrix,
        ds = !!Ms?.useFloatingOrigin;
      if (ds && !Xs && (0, Ps.c)(48), Xs) {
        const {
          allocateF64Mat4: ss
        } = await qs.e(709).then((() => qs(67381)));
        0
      }
      let os, Bs, Ds, ts;
      if (ds) {
        const [{
          wrapRenderableForFO: ss,
          lightFoVersion: Ms,
          applyLightFoOffset: Ps
        }, {
          makePackMeshWorld: as
        }] = await Promise.all([qs.e(710).then((() => qs(67390))), qs.e(711).then((() => qs(67392)))]);
        os = ss, Bs = as, Ds = Ms, ts = Ps
      }
      const Gs = {
          _device: gs
        },
        Zs = [Gs];
      return Object.assign(Gs, {
        engine: Gs,
        surfaces: Zs,
        _surfaces: Zs,
        _device: gs,
        _options: Ms,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Xs,
        useFloatingOrigin: ds,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: os,
        _makePackMeshWorld: Bs,
        _lightFoVersion: Ds,
        _applyLightFoOffset: ts
      }, vs(Gs, ss, Ms)), zs(Gs), Fs(Gs), Gs
    }

    function ts(ss, Ms, qs) {
      Xs(ss, Ms, qs)
    }

    function Gs(ss) {
      ss._animFrameId && cancelAnimationFrame(ss._animFrameId), ss._animFrameId = 0, ss._renderFn = null, ss._flushGpuRetirements?.(ss)
    }

    function Zs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.surfaces;
      if (qs !== ss.surfaces)
        for (let as = qs.length; as--;) qs[as].engine !== ss && (0, Ps.c)(49);
      Us(ss, Ms, qs)
    }

    function Us(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss._surfaces,
        Ps = 0;
      for (let Ys = qs.length; Ys--;) Ps += qs[Ys]._renderingContexts.length;
      if (!Ps) return ss.drawCallCount = 0, ss._flushGpuRetirements?.(ss);
      const as = ss._device.createCommandEncoder({
        label: "frame"
      });
      ss._currentEncoder = as, ss._currentDelta = Ms;
      try {
        ss._gpuTimerBegin?.(as), Ps = 0;
        for (let ss = 0; ss < qs.length; ss++) {
          const Ms = qs[ss];
          Ms._capturePreFrame?.(Ms), Fs(Ms);
          const as = Ms._renderingContexts;
          for (let ss = 0; ss < as.length; ss++) {
            const Ms = as[ss];
            Ms._update(), Ps += Ms._drawCallsPre + Ms._record()
          }
        }
        const Ms = ss._currentEncoder;
        for (let ss = 0; ss < qs.length; ss++) {
          const Ps = qs[ss];
          Ps._captureService?.(Ps, Ms)
        }
        ss._gpuTimerEnd?.(Ms), ss._cbs[0] = Ms.finish(), ss._device.queue.submit(ss._cbs), ss._flushGpuRetirements?.(ss), ss.drawCallCount = Ps, ss._gpuTimerResolve?.()
      } finally {
        ss._currentEncoder = void 0
      }
    }
  },
  56584: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      f: () => Ys,
      i: () => Ps
    });
    var Ps = globalThis.GPUTextureUsage,
      as = globalThis.GPUBufferUsage,
      Ys = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  56642: (ss, Ms, qs) => {
    function Ps(ss) {
      as(ss.splice(0))
    }

    function as(ss) {
      for (const qs of ss) try {
        qs()
      } catch (Ms) {
        console.error("GPU resource retirement failed.", Ms)
      }
    }

    function Ys(ss, Ms) {
      ss._flushGpuRetirements ??= bs, (ss._retirements ??= []).push(Ms)
    }

    function bs(ss) {
      const Ms = ss._retirements;
      if (!Ms) return;
      ss._retirements = null;
      const qs = ss._retiring ??= new Set;
      qs.add(Ms), queueMicrotask((() => {
        ss._device.queue.onSubmittedWorkDone().then((() => {
          qs.delete(Ms), Ps(Ms)
        })).catch((() => {}))
      }))
    }

    function gs(ss) {
      const Ms = ss._retirements,
        qs = ss._retiring;
      ss._retirements = null, ss._retiring = null, Ms && Ps(Ms), qs?.forEach(Ps)
    }
    qs.d(Ms, {
      d: () => gs,
      g: () => Ys
    })
  },
  56628: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      f: () => bs,
      i: () => gs
    });
    var Ps = qs(56584);

    function as(ss) {
      const Ms = ss.size;
      return "canvas" in Ms ? Ms.canvas : Ms
    }

    function Ys(ss) {
      return {
        _descriptor: ss,
        _resolveSize: as,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function bs(ss, Ms) {
      if (ss._eager) return void ss._syncEager?.(Ms);
      gs(ss);
      const qs = ss._descriptor,
        {
          width: Ys,
          height: bs
        } = (ss._resolveSize ?? as)(qs);
      ss._width = Ys, ss._height = bs;
      const vs = Ms._device;
      qs.format && (ss._colorTexture = vs.createTexture({
        label: qs.lbl,
        size: {
          width: Ys,
          height: bs
        },
        format: qs.format,
        sampleCount: qs.samples,
        usage: Ps.i.RENDER_ATTACHMENT | Ps.i.TEXTURE_BINDING | Ps.i.COPY_SRC | Ps.i.COPY_DST
      }), ss._colorView = ss._colorTexture.createView()), qs.dFormat && (ss._depthTexture = vs.createTexture({
        label: qs.lbl,
        size: {
          width: Ys,
          height: bs
        },
        format: qs.dFormat,
        sampleCount: qs.samples,
        usage: Ps.i.RENDER_ATTACHMENT | Ps.i.TEXTURE_BINDING
      }), ss._depthView = ss._depthTexture.createView())
    }

    function gs(ss) {
      if (!ss || ss._eager && !ss._disposeAttachments) return;
      const Ms = ss._colorTexture,
        qs = ss._depthTexture;
      if (ss._colorTexture = ss._depthTexture = null, ss._colorView = ss._depthView = null, ss._width = ss._height = 0, ss._disposeAttachments) ss._disposeAttachments(Ms, qs);
      else try {
        Ms?.destroy()
      } finally {
        !1 !== ss._ownsDepthTexture && qs?.destroy()
      }
    }
  },
  56656: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps,
      e: () => as,
      f: () => Ys
    });
    var Ps = Float32Array,
      as = Float64Array,
      Ys = Uint32Array
  },
  56659: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    var Ps = 16
  },
  56580: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    var Ps = null;

    function as(ss) {
      for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), as = 1; as < Ms; as++) qs[as - 1] = arguments[as];
      const Ys = new Error(Ps?.(ss, qs) ?? `#${ss}`);
      throw Ys.lite = qs, Ys
    }
  },
  56606: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    var Ps = qs(56597);

    function as(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const qs = Ms.compare,
        as = Ms.lodMinClamp ?? 0,
        Ys = Ms.lodMaxClamp ?? 32,
        bs = void 0 !== qs || 0 !== as || 32 !== Ys ? `${qs??""}:${as}:${Ys}` : "";
      return (0, Ps.d)(ss, Ms, bs)
    }
  },
  56590: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    var Ps = null;

    function as(ss) {
      const Ms = Ps ??= new WeakMap;
      Ms.set(ss, (Ms.get(ss) ?? 0) + 1)
    }

    function Ys(ss) {
      as(ss.texture)
    }
  },
  56597: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs
    });
    var Ps = null,
      as = "nearest",
      Ys = "clamp-to-edge",
      bs = {
        minFilter: as,
        magFilter: as,
        mipmapFilter: as,
        addressModeU: Ys,
        addressModeV: Ys,
        addressModeW: Ys,
        maxAnisotropy: 1
      };

    function gs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const as = ss._device,
        Ys = Ps ??= new WeakMap;
      let gs = Ys.get(as);
      gs || Ys.set(as, gs = new Map);
      let vs = qs;
      for (const Ps in bs) {
        const ss = Ps;
        vs += `:${Ms[ss]??bs[ss]}`
      }
      let Fs = gs.get(vs);
      return Fs || gs.set(vs, Fs = as.createSampler(Ms)), Fs
    }
  },
  56650: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ls,
      g: () => Rs
    });
    var Ps = qs(56628),
      as = qs(56625);

    function Ys(ss, Ms) {
      Ms._passes.length = 0, ss._currentProcessedTask = Ms;
      try {
        Ms.record()
      } finally {
        ss._currentProcessedTask = null
      }
    }
    var bs = qs(56656);

    function gs(ss) {
      const Ms = ss.worldMatrixVersion;
      if (ss._viewVer === Ms) return ss._viewCache;
      const qs = ss._viewCache,
        Ps = ss.worldMatrix,
        as = ss._useFloatingOrigin,
        Ys = as ? 0 : Ps[12],
        bs = as ? 0 : Ps[13],
        gs = as ? 0 : Ps[14];
      return qs[0] = Ps[0], qs[1] = Ps[4], qs[2] = Ps[8], qs[3] = 0, qs[4] = Ps[1], qs[5] = Ps[5], qs[6] = Ps[9], qs[7] = 0, qs[8] = Ps[2], qs[9] = Ps[6], qs[10] = Ps[10], qs[11] = 0, qs[12] = -(Ps[0] * Ys + Ps[1] * bs + Ps[2] * gs), qs[13] = -(Ps[4] * Ys + Ps[5] * bs + Ps[6] * gs), qs[14] = -(Ps[8] * Ys + Ps[9] * bs + Ps[10] * gs), qs[15] = 1, ss._viewVer = Ms, qs
    }
    var vs = null;

    function Fs(ss) {
      return ss._projFov === ss.fov && ss._projNear === ss.nearPlane && ss._projFar === ss.farPlane || (ss._projFov = ss.fov, ss._projNear = ss.nearPlane, ss._projFar = ss.farPlane, ss._projRev = (ss._projRev ?? 0) + 1), ss.worldMatrixVersion + (ss._projRev ?? 0)
    }

    function zs(ss, Ms) {
      const qs = Fs(ss);
      if (ss._projVer === qs && ss._projAspect === Ms) return ss._projCache;
      const Ps = ss._projCache;
      return null !== vs && ss.ortho ? vs(ss, Ms, Ps) : function(ss, Ms, qs, Ps, as) {
        const Ys = 1 / Math.tan(.5 * Ms),
          bs = as - Ps;
        ss[0] = Ys / qs, ss[5] = Ys, ss[10] = -Ps / bs, ss[11] = 1, ss[14] = as * Ps / bs
      }(Ps, ss.fov, Ms, ss.nearPlane, ss.farPlane), ss._projVer = qs, ss._projAspect = Ms, Ps
    }
    var Xs = qs(56584);

    function ds(ss, Ms, qs) {
      return ss._device.createBuffer({
        label: qs,
        size: (Ps = Ms, as = 16, Math.ceil(Ps / as) * as),
        usage: Xs.b.UNIFORM | Xs.b.COPY_DST
      });
      var Ps, as
    }
    var os = qs(56642),
      Bs = null;

    function Os(ss) {
      const Ms = ss._device,
        qs = Bs ??= new WeakMap;
      let Ps = qs.get(Ms);
      return Ps || (Ps = Ms.createBindGroupLayout({
        label: "mO",
        entries: [{
          binding: 0,
          visibility: Xs.f.VERTEX | Xs.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Xs.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), qs.set(Ms, Ps)), Ps
    }

    function is(ss, Ms, qs) {
      const Ps = ss._device,
        as = ds(ss, Ms.byteLength, qs);
      try {
        Ps.queue.writeBuffer(as, 0, Ms.buffer, Ms.byteOffset, Ms.byteLength)
      } catch (Ys) {
        throw as.destroy(), Ys
      }
      return as
    }
    var Ds = qs(56659),
      ts = new bs.f(1),
      Gs = new bs.d(ts.buffer);

    function Zs(ss) {
      let Ms = 0;
      for (const qs of ss) Ms += qs._lightVersion ?? 0;
      return Ms
    }

    function Us(ss, Ms) {
      ss.fill(0);
      let qs = 0;
      for (const Ps of Ms) {
        if (qs >= Ds.b) break;
        Ps._writeLightUbo && (Ps._writeLightUbo(ss, 4 + 16 * qs), qs++)
      }
      ts[0] = qs, ss[0] = Gs[0]
    }

    function Qs(ss, Ms) {
      let qs = Ms._lightGpuState;
      const Ps = 16 + 16 * Ds.b * 4;
      if (qs && qs._byteSize === Ps) return qs;
      const as = !qs;
      qs?._buffer.destroy();
      const Ys = new bs.d(Ps / 4);
      return Us(Ys, Ms.lights), ss._applyLightFoOffset?.(Ys, Ms), qs = {
        _buffer: is(ss, Ys),
        _scratch: Ys,
        l_: Zs(Ms.lights) + (ss._lightFoVersion?.(Ms) ?? 0),
        _listVersion: Ms._lightListVersion ?? 0,
        _lightCount: Ms.lights.length,
        _byteSize: Ps
      }, Ms._lightGpuState = qs, as && Ms._disposables.push((() => {
        Ms._lightGpuState?._buffer.destroy(), Ms._lightGpuState = void 0
      })), qs
    }

    function Ws(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const as = Ms;
      if (0 === Ps && 16 === as.length) return void ss.set(as, qs);
      const Ys = Ps,
        bs = qs;
      ss[bs + 0] = as[Ys + 0], ss[bs + 1] = as[Ys + 1], ss[bs + 2] = as[Ys + 2], ss[bs + 3] = as[Ys + 3], ss[bs + 4] = as[Ys + 4], ss[bs + 5] = as[Ys + 5], ss[bs + 6] = as[Ys + 6], ss[bs + 7] = as[Ys + 7], ss[bs + 8] = as[Ys + 8], ss[bs + 9] = as[Ys + 9], ss[bs + 10] = as[Ys + 10], ss[bs + 11] = as[Ys + 11], ss[bs + 12] = as[Ys + 12], ss[bs + 13] = as[Ys + 13], ss[bs + 14] = as[Ys + 14], ss[bs + 15] = as[Ys + 15]
    }

    function Es(ss, Ms, qs, Ps, as) {
      ss.fill(0);
      const Ys = function(ss, Ms) {
          const qs = Fs(ss);
          if (ss._vpVer === qs && ss._vpAspect === Ms) return ss._vpCache;
          const Ps = ss._vpCache;
          return function(ss, Ms, qs, Ps, as, Ys) {
            const bs = qs[Ps],
              gs = qs[Ps + 1],
              vs = qs[Ps + 2],
              Fs = qs[Ps + 3],
              zs = qs[Ps + 4],
              Xs = qs[Ps + 5],
              ds = qs[Ps + 6],
              os = qs[Ps + 7],
              Bs = qs[Ps + 8],
              Os = qs[Ps + 9],
              is = qs[Ps + 10],
              Ds = qs[Ps + 11],
              ts = qs[Ps + 12],
              Gs = qs[Ps + 13],
              Zs = qs[Ps + 14],
              Us = qs[Ps + 15];
            let Qs = as[Ys],
              Ws = as[Ys + 1],
              Es = as[Ys + 2],
              cs = as[Ys + 3];
            ss[Ms] = bs * Qs + zs * Ws + Bs * Es + ts * cs, ss[Ms + 1] = gs * Qs + Xs * Ws + Os * Es + Gs * cs, ss[Ms + 2] = vs * Qs + ds * Ws + is * Es + Zs * cs, ss[Ms + 3] = Fs * Qs + os * Ws + Ds * Es + Us * cs, Qs = as[Ys + 4], Ws = as[Ys + 5], Es = as[Ys + 6], cs = as[Ys + 7], ss[Ms + 4] = bs * Qs + zs * Ws + Bs * Es + ts * cs, ss[Ms + 5] = gs * Qs + Xs * Ws + Os * Es + Gs * cs, ss[Ms + 6] = vs * Qs + ds * Ws + is * Es + Zs * cs, ss[Ms + 7] = Fs * Qs + os * Ws + Ds * Es + Us * cs, Qs = as[Ys + 8], Ws = as[Ys + 9], Es = as[Ys + 10], cs = as[Ys + 11], ss[Ms + 8] = bs * Qs + zs * Ws + Bs * Es + ts * cs, ss[Ms + 9] = gs * Qs + Xs * Ws + Os * Es + Gs * cs, ss[Ms + 10] = vs * Qs + ds * Ws + is * Es + Zs * cs, ss[Ms + 11] = Fs * Qs + os * Ws + Ds * Es + Us * cs, Qs = as[Ys + 12], Ws = as[Ys + 13], Es = as[Ys + 14], cs = as[Ys + 15], ss[Ms + 12] = bs * Qs + zs * Ws + Bs * Es + ts * cs, ss[Ms + 13] = gs * Qs + Xs * Ws + Os * Es + Gs * cs, ss[Ms + 14] = vs * Qs + ds * Ws + is * Es + Zs * cs, ss[Ms + 15] = Fs * Qs + os * Ws + Ds * Es + Us * cs
          }(Ps, 0, zs(ss, Ms), 0, gs(ss), 0), ss._vpVer = qs, ss._vpAspect = Ms, Ps
        }(Ps, as),
        bs = gs(Ps),
        vs = Ps.worldMatrix;
      Ws(ss, Ys, 0), Ws(ss, bs, 16), Ms.useFloatingOrigin ? (ss[32] = 0, ss[33] = 0, ss[34] = 0) : (ss[32] = vs[12], ss[33] = vs[13], ss[34] = vs[14]), ss[87] = Ms.canvas.width;
      const Xs = qs.imageProcessing;
      ss[76] = Xs.exposure, ss[77] = Xs.contrast, ss[78] = qs._envTextures?.lodGenerationScale ?? .8, ss[79] = +Xs.toneMappingEnabled, ss[37] = Ms.canvas.height
    }

    function cs(ss, Ms) {
      return {
        _renderables: ss,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: Ms
      }
    }

    function Ss(ss, Ms, qs) {
      ss.clr ??= !0;
      const as = ss.rt._descriptor,
        Ys = ss.depth?._descriptor,
        vs = {
          _colorFormat: as.format,
          _depthStencilFormat: Ys?.dFormat ?? as.dFormat,
          _depthCompare: as.depthCompare ?? Ys?.depthCompare,
          _sampleCount: as.samples
        },
        zs = {
          loadOp: "clear",
          storeOp: "store"
        },
        Xs = {
          ...cs([], -1),
          name: ss.name,
          _config: ss,
          _ownsTargets: !ss.sharedRt,
          engine: Ms,
          mO: qs,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [zs]
          },
          _colorAttachment: zs,
          _sceneUBO: ds(Ms, 368),
          _suData: new bs.d(92),
          _sceneUboCacheKey: [],
          _targetSignature: vs,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Xs._disposed) throw new Error("RenderTask has been disposed.");
            Xs._recordExplicit ? Xs._recordExplicit(Xs, !0) : Ks(Xs, !1 !== ss.autoMirror ? qs._renderables.slice() : Xs._renderables, !0)
          },
          execute: () => function(ss, Ms, qs) {
            if (!1 === ss.enabled) return 0;
            const Ps = ss.mO;
            ! function(ss, Ms, qs) {
              const Ps = ss.mO;
              !1 !== ss._config.autoMirror && ss._lastVersion !== Ps._renderableVersion && Ks(ss, Ps._renderables.slice());
              Is(ss, Ms);
              const as = ss._updateContext,
                Ys = ss._config.cam ?? Ps.camera;
              qs._colorFormat && (ss._config._skipClusteredLights || Ps._clusteredLightUpdater?.(Ys, as.targetWidth, as.targetHeight), function(ss, Ms) {
                const qs = Qs(ss, Ms),
                  Ps = Zs(Ms.lights) + (ss._lightFoVersion?.(Ms) ?? 0),
                  as = Ms._lightListVersion ?? 0;
                Ps === qs.l_ && as === qs._listVersion && Ms.lights.length === qs._lightCount || (qs.l_ = Ps, qs._listVersion = as, qs._lightCount = Ms.lights.length, Us(qs._scratch, Ms.lights), ss._applyLightFoOffset?.(qs._scratch, Ms), ss._device.queue.writeBuffer(qs._buffer, 0, qs._scratch)), qs._buffer
              }(Ms, Ps));
              (function(ss, Ms, qs, Ps) {
                if (!Ps) return;
                const as = Ps.viewport,
                  Ys = ss._config.rt,
                  bs = (ss._config.cs ? Ms.canvas.width / Ms.canvas.height : Ys._width / Ys._height) * (as ? as.width / as.height : 1),
                  gs = qs.fog,
                  vs = qs.imageProcessing,
                  zs = Fs(Ps),
                  Xs = qs._envTextures,
                  ds = ss._sceneUboCacheKey;
                if (ds[0] === Ps && ds[1] === gs && ds[2] === zs && ds[3] === bs && ds[4] === vs.exposure && ds[5] === vs.contrast && ds[6] === Xs) return;
                ds[0] = Ps, ds[1] = gs, ds[2] = zs, ds[3] = bs, ds[4] = vs.exposure, ds[5] = vs.contrast, ds[6] = Xs;
                const os = ss._suData;
                Es(os, Ms, qs, Ps, bs);
                const Bs = qs._sceneUboContributors;
                if (Bs)
                  for (const Fs of Bs) Fs(os, qs);
                Ms._device.queue.writeBuffer(ss._sceneUBO, 0, os)
              })(ss, Ms, Ps, Ys), as.SMs = Ys, ss._batchState?._reset(), ks(ss._opaqueBindings, as), ks(ss._directBindings, as), ks(ss._transparentBindings, as), ss._batchState?._flush(Ms),
                function(ss, Ms) {
                  const qs = ss._transparentBindings;
                  if (qs.length <= 1 || !Ms) return;
                  const Ps = gs(Ms);
                  for (const as of qs) {
                    const ss = as.renderable._worldCenter;
                    as._sortDistance = ss ? ss[0] * Ps[2] + ss[1] * Ps[6] + ss[2] * Ps[10] + Ps[14] : 0
                  }
                  qs.sort(ps)
                }(ss, Ys)
            }(ss, Ms, qs);
            const as = ss._colorAttachment,
              Ys = ss._config;
            Ys.rt._colorView && (Ys.rt === Ps.surface.scRT && (as.view = Ys.rt._colorView), as.resolveTarget = Ys.rst?._colorView ?? void 0, as.clearValue = Ys.clrColor ?? Ps.clearColor, as.loadOp = Ys.clr ? "clear" : "load");
            if (ss._executeWithTransmission) return ss._executeWithTransmission(qs._sampleCount);
            const bs = Ms._currentEncoder.beginRenderPass(ss._renderPassDescriptor),
              vs = ns(ss, bs);
            return bs.end(), vs
          }(Xs, Ms, vs),
          dispose() {
            if (Xs._disposed) return;
            Xs._disposed = !0;
            const Ms = Xs._pendingMeshes;
            Ms && (Ms.length = 0);
            for (const ss of Xs._renderables) Xs._retireRenderable?.(Xs.engine, ss);
            Xs._passes.length = Xs._opaqueBindings.length = Xs._directBindings.length = 0, Xs._transparentBindings.length = Xs._renderables.length = Xs._ob.length = 0, Xs._ownsTargets && ((0, Ps.i)(ss.rt), (0, Ps.i)(ss.rst)), ss.depth?._eager || (0, Ps.i)(ss.depth);
            const qs = Xs._sceneUBO;
            (0, os.g)(Xs.engine, (() => qs.destroy())), Xs._batchState?._release(Xs.engine), Xs._batchState = void 0
          }
        };
      return Xs
    }

    function ps(ss, Ms) {
      return Ms._sortDistance - ss._sortDistance || ss.renderable.order - Ms.renderable.order
    }

    function Hs(ss, Ms) {
      return ss.renderable.order - Ms.renderable.order
    }

    function Ks(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss._renderables,
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        as = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Ys = arguments.length > 4 ? arguments[4] : void 0;
      const bs = ss._config,
        gs = bs.rt,
        vs = ss._batchState,
        Fs = cs(Ms, ss.mO._renderableVersion);
      if (qs) {
        const Ms = (Ms, qs) => {
          Ms && (qs || ss._ownsTargets || Ms._eager) && (0, Ps.f)(Ms, ss.engine)
        };
        Ms(gs), gs._descriptor.samples > 1 && Ms(bs.rst), Ms(bs.depth, !0)
      }
      const {
        _opaqueBindings: zs,
        _directBindings: Xs,
        _transparentBindings: ds
      } = Fs;
      try {
        for (const qs of Ms) {
          const Ms = qs.bind(ss.engine, ss._targetSignature);
          Fs._batchState = ss._targetSignature._collectBatches?.(Fs._batchState, Ms), qs.isTransparent || qs._transmissive ? ds.push(Ms) : qs._direct ? Xs.push(Ms) : zs.push(Ms)
        }
        zs.sort(Hs), Xs.sort(Hs), qs && Is(ss, ss.engine, !1)
      } catch (os) {
        throw Fs._batchState?._release(void 0, Ys ?? [vs]), os
      }
      return qs && (! function(ss, Ms) {
        const qs = ss._config,
          Ps = ss._colorAttachment;
        Ps.view = Ms._colorView, ss._renderPassDescriptor.colorAttachments = Ms._colorView ? [Ps] : [];
        const as = qs.depth ?? Ms,
          Ys = as._depthView;
        let bs;
        if (Ys) {
          const ss = as._descriptor,
            Ms = (qs.depth ? as._eager : !1 === qs.depthClear) ? "load" : "clear";
          bs = {
            view: Ys,
            depthClearValue: ss.depthClearValue ?? 0,
            depthLoadOp: Ms,
            depthStoreOp: "store"
          }, ss.dFormat?.includes("stencil") && (bs.stencilClearValue = 0, bs.stencilLoadOp = Ms, bs.stencilStoreOp = "store")
        }
        ss._renderPassDescriptor.depthStencilAttachment = bs
      }(ss, gs), ss._updateContext.targetWidth = gs._width, ss._updateContext.targetHeight = gs._height), as && (Object.assign(ss, Fs), vs?._release(ss.engine, [Fs._batchState])), Fs
    }

    function ns(ss, Ms) {
      const qs = ss.engine,
        Ps = ss._config,
        Ys = Ps.rt,
        bs = ss.mO,
        gs = ss._opaqueBindings,
        vs = ss._ob,
        Fs = ss._sceneBG;
      if (function(ss, Ms, qs, Ps) {
          const as = Ms?.viewport;
          if (!as) return;
          const Ys = Math.floor(as.x * qs),
            bs = Math.floor((1 - as.y - as.height) * Ps),
            gs = Math.ceil((as.x + as.width) * qs) - Ys,
            vs = Math.ceil((1 - as.y) * Ps) - bs;
          ss.setViewport(Ys, bs, gs, vs, 0, 1), ss.setScissorRect(Ys, bs, gs, vs)
        }(Ms, Ps.cam ?? bs.camera, Ys._width, Ys._height), Ms.setBindGroup(0, Fs), ss._lastVis !== as.e || !vs.length) {
        const Ms = Ys._descriptor,
          Ps = qs._device.createRenderBundleEncoder({
            colorFormats: Ms.format ? [Ms.format] : [],
            depthStencilFormat: ss._targetSignature._depthStencilFormat,
            sampleCount: Ms.samples
          });
        Ps.setBindGroup(0, Fs), xs(Ps, gs, qs), vs[0] = Ps.finish(), ss._lastVis = as.e
      }
      let zs = gs.length;
      return Ms.executeBundles(vs), Ms.setBindGroup(0, Fs), zs += xs(Ms, ss._directBindings, qs), zs += xs(Ms, ss._transparentBindings, qs), zs
    }

    function Is(ss, Ms) {
      let qs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Ps = Qs(Ms, ss.mO)._buffer;
      if (Ps === ss._lightsUBO) return;
      const as = Ms._device.createBindGroup({
        layout: Os(Ms),
        entries: [{
          binding: 0,
          resource: {
            buffer: ss._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: Ps
          }
        }]
      });
      ss._lightsUBO = Ps, ss._sceneBG = as, qs && (ss._ob = [])
    }

    function ks(ss, Ms) {
      for (const qs of ss) qs.update?.(Ms)
    }

    function xs(ss, Ms, qs) {
      let Ps = null,
        as = 0;
      for (const Ys of Ms) {
        const Ms = Ys.renderable.mesh;
        Ms && !1 === Ms.visible || (Ys.pipeline !== Ps && (ss.setPipeline(Ys.pipeline), Ps = Ys.pipeline), as += Ys.draw(ss, qs))
      }
      return as
    }

    function Ls(ss) {
      const Ms = ss._materialSwapQueue;
      if (!Ms[0] || ss._runtimeBuilds?.w) return;
      let Ps, as, Ys;
      const bs = ss._renderables;
      for (const qs of Ms) {
        const Ms = qs.material;
        if (!Ms) continue;
        const gs = qs._runtimeThinBuild;
        if (gs) {
          as = gs(ss, qs, as);
          continue
        }
        const vs = ss._groups.get(Ms._buildGroup),
          Fs = vs?.r;
        if (!Fs) {
          (Ys ??= []).push(qs);
          continue
        }
        if (vs._w?.(qs)) {
          (Ys ??= []).push([qs, Ms]);
          continue
        }
        const zs = ss._meshDisposables.get(qs);
        zs && (ss._meshDisposables.delete(qs), (0, os.g)(ss.surface.engine, (() => zs.forEach((ss => ss())))));
        const Xs = vs.o;
        let ds;
        for (let ss = bs.length; ss--;) bs[ss].mesh === qs && (ds = bs.splice(ss, 1)[0]);
        Ms._csmGen = -~Ms._csmGen;
        const Bs = Fs(ss, qs);
        if (Xs) {
          const ss = Xs.indexOf(ds);
          ss < 0 ? Xs.push(Bs) : Xs[ss] = Bs
        }
        Ps = bs.push(Bs)
      }
      if (Ps && (bs.sort(((ss, Ms) => ss.order - Ms.order)), ss._renderableVersion++, ss._materialEpoch++), Ms.length = 0, !Ys) return as;
      const gs = Ys;
      return qs.e(715).then((() => qs(67414))).then((Ms => {
        let {
          C: qs
        } = Ms;
        return qs(ss, gs, as)
      }), (Ms => {
        const qs = ss._runtimeBuilds;
        qs ? qs._x(Ms) : console.error(Ms)
      }))
    }
    var Ts = null;

    function ls(ss, Ms) {
      const qs = ss.engine,
        as = {
          _kind: "mO",
          surface: ss,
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
            qs.useFloatingOrigin && as.camera && !as.camera._useFloatingOrigin && (as.camera._useFloatingOrigin = !0, as.camera._viewVer = -1, as.camera._vpVer = -1);
            const ss = as.fixedDeltaMs > 0 ? as.fixedDeltaMs : qs._currentDelta,
              Ms = qs._currentEncoder;
            let Ps = 0;
            for (const qs of as._beforeRender) qs(ss);
            as._materialSwapQueue.length && Ls(as);
            for (const Ys of as._prePasses) Ps += Ys.execute(Ms, qs);
            for (const Ys of as._uniformUpdaters) Ys.update(qs);
            as._drawCallsPre = Ps
          },
          _record: () => as._frameGraph.execute(),
          _resize() {
            as._frameGraph.build()
          }
        },
        bs = function() {
          const ss = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let Ms = 0; Ms < ss._tasks.length; Ms++) Ys(ss, ss._tasks[Ms]);
              for (const Ms of ss._tasks)
                for (const ss of Ms._passes) ss._initialize()
            },
            execute() {
              let Ms = 0;
              for (const qs of ss._tasks)
                if (!1 !== qs.executionEnabled)
                  if (qs.execute) Ms += qs.execute();
                  else
                    for (const ss of qs._passes) Ms += ss._execute();
              return Ms
            },
            dispose() {
              for (const Ms of ss._tasks) Ms.dispose();
              ss._tasks.length = 0, ss._currentProcessedTask = null
            }
          };
          return ss
        }();
      if (as._frameGraph = bs, !1 !== Ms?.defaultRenderTask) {
        const Ms = ss.msaaSamples > 1,
          Ys = Ms ? (0, Ps.d)({
            lbl: "scene-color",
            format: ss.format,
            dFormat: "depth24plus-stencil8",
            samples: ss.msaaSamples,
            size: ss
          }) : ss.scRT,
          gs = Ms ? void 0 : (0, Ps.d)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: ss
          });
        ! function(ss, Ms) {
          ss._tasks.push(Ms)
        }(bs, Ss({
          name: "mO",
          rt: Ys,
          rst: Ms ? ss.scRT : void 0,
          depth: gs
        }, qs, as))
      }
      return as._disposables.push((() => bs.dispose())), as
    }
    async function As(ss) {
      const Ms = ss;
      for (Ms._built || (Ms._materialSwapQueue.length = 0); Ms._deferredBuilders.length;) {
        const ss = Ms._deferredBuilders.splice(0);
        await Promise.all(ss.map((ss => ss())))
      }
      await Ls(Ms), Ts?.get(Ms)?.() || (Ms._runtimeBuilds?._e(), Ms._renderableVersion++, Ms._built = !0), await (Ms._rebuildHook?.(Ms))
    }
    var fs = null;
    async function Rs(ss) {
      const Ms = ss,
        Ps = Ms.surface;
      (0, as.j)(Ps, Ms) || (await As(ss), Ms._renderables.sort(ys), await Promise.all(Ms._frameGraph._tasks.map((ss => ss._preload?.()))), fs && await fs(Ms), Ms._frameGraph.build(), Ps._renderingContexts[0] && (await qs.e(713).then((() => qs(67405)))).configureSwapchainOverlayScene(Ps, Ms), Ts?.get(Ms)?.() || (0, as.k)(Ps, Ms))
    }
    var ys = (ss, Ms) => ss.order - Ms.order
  },
  56622: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs,
      d: () => zs
    });
    var Ps = qs(56580),
      as = qs(56584),
      Ys = qs(56590),
      bs = qs(56597),
      gs = qs(56599),
      vs = qs(56601);

    function Fs(ss, Ms, qs) {
      let gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (Ms < 1 || qs < 1) && (0, Ps.c)(676, Ms, qs);
      const Fs = ss._device,
        zs = gs.mipMaps ?? !1,
        Xs = gs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        ds = zs ? (0, vs.e)(Ms, qs) : 1,
        os = Fs.createTexture({
          size: {
            width: Ms,
            height: qs
          },
          format: Xs,
          mipLevelCount: ds,
          usage: as.i.TEXTURE_BINDING | as.i.COPY_DST | as.i.RENDER_ATTACHMENT
        }),
        Bs = {
          addressModeU: gs.addressModeU ?? "clamp-to-edge",
          addressModeV: gs.addressModeV ?? "clamp-to-edge",
          minFilter: gs.minFilter ?? "linear",
          magFilter: gs.magFilter ?? "linear",
          mipmapFilter: zs ? "linear" : "nearest"
        },
        Os = (0, bs.d)(ss, Bs),
        is = {
          texture: os,
          view: os.createView(),
          sampler: Os,
          width: Ms,
          height: qs
        };
      return (0, Ys.c)(is), ss._dlr && ss._dlr.t(is, {
        kind: "dynamic",
        width: Ms,
        height: qs,
        format: Xs,
        levels: ds,
        samplerDesc: Bs,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), is
    }

    function zs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const as = Ps.invertY ?? !0,
        Ys = Ps.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: qs,
        flipY: as
      }, {
        texture: Ms.texture,
        premultipliedAlpha: Ys
      }, [Ms.width, Ms.height]);
      const bs = Ms._recoverySource;
      bs && "dynamic" === bs.kind && (bs.source = qs, bs.flipY = as, bs.premultipliedAlpha = Ys), Ms.texture.mipLevelCount > 1 && (0, gs.generateMipmaps)(ss, Ms.texture)
    }
  },
  56613: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs
    });
    var Ps = qs(56580),
      as = qs(56584),
      Ys = qs(56590),
      bs = qs(56597),
      gs = qs(56601);
    async function vs(ss, Ms) {
      let vs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [Fs, zs] = function(ss) {
        const Ms = ss,
          qs = [
            [Ms.displayWidth, Ms.displayHeight],
            [Ms.videoWidth, Ms.videoHeight],
            [Ms.naturalWidth, Ms.naturalHeight],
            [Ms.width, Ms.height]
          ];
        for (const [Ps, as] of qs)
          if (void 0 !== Ps && void 0 !== as && Number.isInteger(Ps) && Number.isInteger(as) && Ps > 0 && as > 0) return [Ps, as];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(Ms), [Xs, ds] = function(ss, Ms, qs) {
        if (void 0 === qs) return [ss, Ms];
        if (!Number.isInteger(qs) || qs < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${qs})`);
        if (Math.max(ss, Ms) <= qs) return [ss, Ms];
        const Ps = qs / Math.max(ss, Ms);
        return ss >= Ms ? [qs, Math.max(1, Math.round(Ms * Ps))] : [Math.max(1, Math.round(ss * Ps)), qs]
      }(Fs, zs, vs.maxDimension), os = vs.mipMaps ?? !0, Bs = vs.premultiplyAlpha ?? !1;
      let Os = Ms,
        is = null;
      const Ds = {
        texture: null
      };
      try {
        Xs === Fs && ds === zs || (is = await createImageBitmap(Ms, {
          resizeWidth: Xs,
          resizeHeight: ds,
          resizeQuality: "high",
          premultiplyAlpha: Bs ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), Os = is);
        const ts = ss._device,
          Gs = vs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          Zs = os ? (0, gs.e)(Xs, ds) : 1,
          Us = Zs > 1 ? (await Promise.resolve().then((() => qs(56599)))).generateMipmaps : null,
          Qs = {
            addressModeU: vs.addressModeU ?? "repeat",
            addressModeV: vs.addressModeV ?? "repeat",
            minFilter: vs.minFilter ?? "linear",
            magFilter: vs.magFilter ?? "linear",
            mipmapFilter: os ? "linear" : "nearest"
          };
        Qs.maxAnisotropy = "linear" === Qs.minFilter && "linear" === Qs.magFilter && "linear" === Qs.mipmapFilter ? 4 : 1;
        const Ws = vs.invertY ?? !0,
          Es = async Ms => {
            let qs;
            ts.pushErrorScope("validation"), ts.pushErrorScope("out-of-memory");
            let Ys = null;
            try {
              const qs = Ds.texture = ts.createTexture({
                size: {
                  width: Xs,
                  height: ds
                },
                format: Gs,
                mipLevelCount: Zs,
                usage: as.i.TEXTURE_BINDING | as.i.COPY_DST | as.i.RENDER_ATTACHMENT
              });
              ts.queue.copyExternalImageToTexture({
                source: Ms,
                flipY: Ws
              }, {
                texture: qs,
                premultipliedAlpha: Bs
              }, {
                width: Xs,
                height: ds
              }), Us && Us(ss, qs), Ys = (0, bs.d)(ss, Qs)
            } catch (os) {
              qs = os
            }
            const [gs, vs] = await Promise.all([ts.popErrorScope(), ts.popErrorScope()]);
            if (qs) throw qs;
            const Fs = vs ?? gs;
            if (Fs) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${Fs.message}`, {
              cause: Fs
            });
            const zs = Ds.texture;
            return zs && Ys || (0, Ps.c)(677), {
              texture: zs,
              view: zs.createView(),
              sampler: Ys,
              width: Xs,
              height: ds
            }
          }, cs = await (ss._dlr?.x(Os, Xs, ds, Gs, Zs, Qs, Ws, Bs, Es)) ?? await Es(Os);
        return (0, Ys.c)(cs), cs
      } catch (ts) {
        throw Ds.texture?.destroy(), ts
      } finally {
        is?.close()
      }
    }
  },
  56599: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      generateMipmaps: () => os,
      recordMipmaps: () => Bs
    });
    var Ps = qs(56584),
      as = qs(56597),
      Ys = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var bs = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      gs = null,
      vs = null,
      Fs = null,
      zs = null,
      Xs = null;

    function ds(ss) {
      const Ms = ss._device;
      Ms !== Xs && (gs?.clear(), gs = null, vs = null, Fs = null, zs = null, Xs = null, Xs = Ms), vs ??= Ms.createShaderModule({
        code: bs
      }), Fs ??= function(ss) {
        return (0, as.d)(ss, Ys)
      }(ss), zs ??= Ms.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: Ps.f.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: Ps.f.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function os(ss, Ms, qs) {
      const Ps = ss._device,
        as = Ps.createCommandEncoder();
      Bs(ss, Ms, as, qs), Ps.queue.submit([as.finish()])
    }

    function Bs(ss, Ms, qs, Ps) {
      if (Ms.mipLevelCount <= 1) return;
      const as = ss._device,
        Ys = function(ss, Ms) {
          const qs = ss._device;
          ds(ss), gs ??= new Map;
          let Ps = gs.get(Ms);
          return Ps || (Ps = qs.createRenderPipeline({
            layout: qs.createPipelineLayout({
              bindGroupLayouts: [zs]
            }),
            vertex: {
              module: vs,
              entryPoint: "vs"
            },
            fragment: {
              module: vs,
              entryPoint: "fs",
              targets: [{
                format: Ms
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), gs.set(Ms, Ps)), Ps
        }(ss, Ms.format),
        bs = null != Ps ? {
          dimension: "2d",
          baseArrayLayer: Ps,
          arrayLayerCount: 1
        } : {};
      for (let gs = 1; gs < Ms.mipLevelCount; gs++) {
        const ss = Ms.createView({
            baseMipLevel: gs - 1,
            mipLevelCount: 1,
            ...bs
          }),
          Ps = Ms.createView({
            baseMipLevel: gs,
            mipLevelCount: 1,
            ...bs
          }),
          vs = as.createBindGroup({
            layout: zs,
            entries: [{
              binding: 0,
              resource: ss
            }, {
              binding: 1,
              resource: Fs
            }]
          }),
          Xs = qs.beginRenderPass({
            colorAttachments: [{
              view: Ps,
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
        Xs.setPipeline(Ys), Xs.setBindGroup(0, vs), Xs.draw(3), Xs.end()
      }
    }
  },
  56601: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return Math.floor(Math.log2(Math.max(ss, Ms))) + 1
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  56575: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs,
      h: () => zs
    });
    var Ps = qs(56580),
      as = qs(56584),
      Ys = qs(56590),
      bs = qs(56597),
      gs = qs(56599),
      vs = qs(56601);

    function Fs(ss, Ms, qs, gs) {
      let Fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Ms < 1 || qs < 1 || gs < 1) && (0, Ps.c)(722, Ms, qs, gs);
      const zs = ss._device,
        Xs = Fs.mipMaps ?? !0,
        ds = Fs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        os = zs.createTexture({
          size: {
            width: Ms,
            height: qs,
            depthOrArrayLayers: gs
          },
          dimension: "2d",
          format: ds,
          mipLevelCount: Xs ? (0, vs.e)(Ms, qs) : 1,
          usage: as.i.TEXTURE_BINDING | as.i.COPY_DST | as.i.RENDER_ATTACHMENT
        }),
        Bs = (0, bs.d)(ss, {
          addressModeU: Fs.addressModeU ?? "repeat",
          addressModeV: Fs.addressModeV ?? "repeat",
          minFilter: Fs.minFilter ?? "linear",
          magFilter: Fs.magFilter ?? "linear",
          mipmapFilter: Xs ? "linear" : "nearest"
        }),
        Os = {
          texture: os,
          view: os.createView({
            dimension: "2d-array"
          }),
          sampler: Bs,
          width: Ms,
          height: qs,
          layers: gs
        };
      return (0, Ys.c)(Os), Os
    }

    function zs(ss, Ms, qs, as) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (qs < 0 || qs >= Ms.layers || (0 | qs) !== qs) && (0, Ps.c)(723, Ms.layers, qs);
      const bs = Ys.invertY ?? !0,
        vs = Ys.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: as,
        flipY: bs
      }, {
        texture: Ms.texture,
        origin: [0, 0, qs],
        premultipliedAlpha: vs
      }, [Ms.width, Ms.height, 1]), Ms.texture.mipLevelCount > 1 && (0, gs.generateMipmaps)(ss, Ms.texture, qs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);