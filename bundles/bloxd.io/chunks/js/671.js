export const id = 671;
export const ids = [671];
export const modules = {
  57606: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(57596),
      ns = Gs(57612);

    function cs(ss) {
      (0, ns.c)(ss), (0, us.p)(ss);
      const ws = ss._surfaces;
      for (const Gs of ws) Gs._renderingContexts.length = 0, Gs._ro?.disconnect(), Gs._context.unconfigure();
      ws.length = 0;
      try {
        ss._disposeManagedResources?.(), ss._disposeStorageBuffers?.()
      } finally {
        ss._device.destroy()
      }
    }
  },
  57596: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps,
      f: () => Ms,
      h: () => xs,
      l: () => qs,
      m: () => ms,
      n: () => ls,
      p: () => Cs
    });
    var us = Gs(57547);
    var ns = "Babylon Lite v1.32.0",
      cs = Gs(57599);

    function Es(ss) {
      return "clientWidth" in ss
    }
    var Ks = 1;

    function bs(ss, ws, Gs) {
      const bs = ws.getContext("webgpu");
      bs || (0, us.b)(54), Es(ws) && ws.setAttribute("data-engine", ns);
      const os = Gs?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        Zs = Gs?.srgb ? (Us = os).endsWith("-srgb") ? Us : `${Us}-srgb` : os;
      var Us;
      const Ps = Gs?.alphaMode ?? "opaque";
      bs.configure({
        device: ss._device,
        format: os,
        alphaMode: Ps,
        viewFormats: [Zs]
      });
      const xs = 1 === Gs?.msaaSamples ? 1 : 4,
        qs = (0, cs.c)({
          lbl: "swapchain",
          format: Zs,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return qs._eager = !0, {
        engine: ss,
        canvas: ws,
        format: Zs,
        msaaSamples: xs,
        scRT: qs,
        maxDevicePixelRatio: Gs?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: Ks++,
        _context: bs,
        _configureFormat: os,
        _alphaMode: Ps,
        _renderingContexts: []
      }
    }

    function os(ss) {
      const ws = ss._context.getCurrentTexture(),
        Gs = ss.scRT;
      Gs._colorTexture = ws, Gs._colorView = ws.createView({
        format: ss.format
      }), Gs._width = ws.width, Gs._height = ws.height
    }

    function Zs(ss) {
      const ws = ss.canvas;
      if (!Es(ws)) return;
      const Gs = ss._w ?? ws.clientWidth,
        us = ss._h ?? ws.clientHeight;
      if (!(Gs > 0 && us > 0)) return;
      const ns = Math.min(globalThis.devicePixelRatio || 1, ss.maxDevicePixelRatio);
      Us(ss, Gs * ns | 0, us * ns | 0)
    }

    function Us(ss, ws, Gs) {
      const us = ss.canvas,
        ns = 0 | ws,
        cs = 0 | Gs;
      if (ns > 0 && cs > 0 && (ns !== us.width || cs !== us.height)) {
        us.width = ns, us.height = cs, ss.scRT._width = ns, ss.scRT._height = cs;
        for (const ws of ss._renderingContexts) ws._resize?.()
      }
    }
    var Ps = 0;

    function xs(ss, ws) {
      return -1 !== ss._renderingContexts.indexOf(ws)
    }

    function qs(ss, ws) {
      return -1 === ss._renderingContexts.indexOf(ws) && (ss._renderingContexts.push(ws), !0)
    }
    var ks = null;
    var Qs = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function Ms(ss, ws) {
      const cs = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...ks ? ks() : {}
      });
      cs || (0, us.b)(47);
      const Es = ks?.deviceFeatures?.(cs, ws) ?? function(ss) {
          return Qs.filter((ws => ss.features.has(ws)))
        }(cs),
        Ks = await cs.requestDevice({
          requiredFeatures: Es,
          requiredLimits: ws?.requiredLimits
        });
      console.log(`${ns} - WebGPU engine`);
      const Us = !!ws?.useHighPrecisionMatrix,
        Ps = !!ws?.useFloatingOrigin;
      if (Ps && !Us && (0, us.b)(48), Us) {
        const {
          allocateF64Mat4: ss
        } = await Gs.e(723).then((() => Gs(68323)));
        0
      }
      let xs, qs, Ms, ls;
      if (Ps) {
        const [{
          wrapRenderableForFO: ss,
          lightFoVersion: ws,
          applyLightFoOffset: us
        }, {
          makePackMeshWorld: ns
        }] = await Promise.all([Gs.e(724).then((() => Gs(68330))), Gs.e(725).then((() => Gs(68333)))]);
        xs = ss, qs = ns, Ms = ws, ls = us
      }
      const Cs = {
          _device: Ks
        },
        ms = [Cs];
      return Object.assign(Cs, {
        engine: Cs,
        surfaces: ms,
        _surfaces: ms,
        _device: Ks,
        _options: ws,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Us,
        useFloatingOrigin: Ps,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: xs,
        _makePackMeshWorld: qs,
        _lightFoVersion: Ms,
        _applyLightFoOffset: ls
      }, bs(Cs, ss, ws)), Zs(Cs), os(Cs), Cs
    }

    function ls(ss, ws, Gs) {
      Us(ss, ws, Gs)
    }

    function Cs(ss) {
      ss._animFrameId && cancelAnimationFrame(ss._animFrameId), ss._animFrameId = 0, ss._renderFn = null, ss._flushGpuRetirements?.(ss)
    }

    function ms(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.surfaces;
      if (Gs !== ss.surfaces)
        for (let ns = Gs.length; ns--;) Gs[ns].engine !== ss && (0, us.b)(49);
      gs(ss, ws, Gs)
    }

    function gs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss._surfaces,
        us = 0;
      for (let cs = Gs.length; cs--;) us += Gs[cs]._renderingContexts.length;
      if (!us) return ss.drawCallCount = 0, ss._flushGpuRetirements?.(ss);
      const ns = ss._device.createCommandEncoder({
        label: "frame"
      });
      ss._currentEncoder = ns, ss._currentDelta = ws;
      try {
        ss._gpuTimerBegin?.(ns), us = 0;
        for (let ss = 0; ss < Gs.length; ss++) {
          const ws = Gs[ss];
          ws._capturePreFrame?.(ws), os(ws);
          const ns = ws._renderingContexts;
          for (let ss = 0; ss < ns.length; ss++) {
            const ws = ns[ss];
            ws._update(), us += ws._drawCallsPre + ws._record()
          }
        }
        const ws = ss._currentEncoder;
        for (let ss = 0; ss < Gs.length; ss++) {
          const us = Gs[ss];
          us._captureService?.(us, ws)
        }
        ss._gpuTimerEnd?.(ws), ss._cbs[0] = ws.finish(), ss._device.queue.submit(ss._cbs), ss._flushGpuRetirements?.(ss), ss.drawCallCount = us, ss._gpuTimerResolve?.()
      } finally {
        ss._currentEncoder = void 0
      }
    }
  },
  57555: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => cs,
      f: () => us
    });
    var us = globalThis.GPUTextureUsage,
      ns = globalThis.GPUBufferUsage,
      cs = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  57612: (ss, ws, Gs) => {
    function us(ss) {
      ns(ss.splice(0))
    }

    function ns(ss) {
      for (const Gs of ss) try {
        Gs()
      } catch (ws) {
        console.error("GPU resource retirement failed.", ws)
      }
    }

    function cs(ss, ws) {
      ss._flushGpuRetirements ??= Es, (ss._retirements ??= []).push(ws)
    }

    function Es(ss) {
      const ws = ss._retirements;
      if (!ws) return;
      ss._retirements = null;
      const Gs = ss._retiring ??= new Set;
      Gs.add(ws), queueMicrotask((() => {
        ss._device.queue.onSubmittedWorkDone().then((() => {
          Gs.delete(ws), us(ws)
        })).catch((() => {}))
      }))
    }

    function Ks(ss) {
      const ws = ss._retirements,
        Gs = ss._retiring;
      ss._retirements = null, ss._retiring = null, ws && us(ws), Gs?.forEach(us)
    }
    Gs.d(ws, {
      c: () => Ks,
      e: () => cs
    })
  },
  57599: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      e: () => Es,
      g: () => Ks
    });
    var us = Gs(57555);

    function ns(ss) {
      const ws = ss.size;
      return "canvas" in ws ? ws.canvas : ws
    }

    function cs(ss) {
      return {
        _descriptor: ss,
        _resolveSize: ns,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Es(ss, ws) {
      if (ss._eager) return void ss._syncEager?.(ws);
      Ks(ss);
      const Gs = ss._descriptor,
        {
          width: cs,
          height: Es
        } = (ss._resolveSize ?? ns)(Gs);
      ss._width = cs, ss._height = Es;
      const bs = ws._device;
      Gs.format && (ss._colorTexture = bs.createTexture({
        label: Gs.lbl,
        size: {
          width: cs,
          height: Es
        },
        format: Gs.format,
        sampleCount: Gs.samples,
        usage: us.f.RENDER_ATTACHMENT | us.f.TEXTURE_BINDING | us.f.COPY_SRC | us.f.COPY_DST
      }), ss._colorView = ss._colorTexture.createView()), Gs.dFormat && (ss._depthTexture = bs.createTexture({
        label: Gs.lbl,
        size: {
          width: cs,
          height: Es
        },
        format: Gs.dFormat,
        sampleCount: Gs.samples,
        usage: us.f.RENDER_ATTACHMENT | us.f.TEXTURE_BINDING
      }), ss._depthView = ss._depthTexture.createView())
    }

    function Ks(ss) {
      if (!ss || ss._eager && !ss._disposeAttachments) return;
      const ws = ss._colorTexture,
        Gs = ss._depthTexture;
      if (ss._colorTexture = ss._depthTexture = null, ss._colorView = ss._depthView = null, ss._width = ss._height = 0, ss._disposeAttachments) ss._disposeAttachments(ws, Gs);
      else try {
        ws?.destroy()
      } finally {
        !1 !== ss._ownsDepthTexture && Gs?.destroy()
      }
    }
  },
  57625: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      e: () => ns,
      f: () => cs
    });
    var us = Float32Array,
      ns = Float64Array,
      cs = Uint32Array
  },
  57628: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    var us = 16
  },
  57547: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns
    });
    var us = null;

    function ns(ss) {
      for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), ns = 1; ns < ws; ns++) Gs[ns - 1] = arguments[ns];
      const cs = new Error(us?.(ss, Gs) ?? `#${ss}`);
      throw cs.lite = Gs, cs
    }
  },
  57588: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(57569);

    function ns(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gs = ws.compare,
        ns = ws.lodMinClamp ?? 0,
        cs = ws.lodMaxClamp ?? 32,
        Es = void 0 !== Gs || 0 !== ns || 32 !== cs ? `${Gs??""}:${ns}:${cs}` : "";
      return (0, us.c)(ss, ws, Es)
    }
  },
  57562: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = null;

    function ns(ss) {
      const ws = us ??= new WeakMap;
      ws.set(ss, (ws.get(ss) ?? 0) + 1)
    }

    function cs(ss) {
      ns(ss.texture)
    }
  },
  57569: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = null,
      ns = "nearest",
      cs = "clamp-to-edge",
      Es = {
        minFilter: ns,
        magFilter: ns,
        mipmapFilter: ns,
        addressModeU: cs,
        addressModeV: cs,
        addressModeW: cs,
        maxAnisotropy: 1
      };

    function Ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const ns = ss._device,
        cs = us ??= new WeakMap;
      let Ks = cs.get(ns);
      Ks || cs.set(ns, Ks = new Map);
      let bs = Gs;
      for (const us in Es) {
        const ss = us;
        bs += `:${ws[ss]??Es[ss]}`
      }
      let os = Ks.get(bs);
      return os || Ks.set(bs, os = ns.createSampler(ws)), os
    }
  },
  57619: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Rs,
      g: () => Ls
    });
    var us = Gs(57599),
      ns = Gs(57596);

    function cs(ss, ws) {
      ws._passes.length = 0, ss._currentProcessedTask = ws;
      try {
        ws.record()
      } finally {
        ss._currentProcessedTask = null
      }
    }
    var Es = Gs(57625);

    function Ks(ss) {
      const ws = ss.worldMatrixVersion;
      if (ss._viewVer === ws) return ss._viewCache;
      const Gs = ss._viewCache,
        us = ss.worldMatrix,
        ns = ss._useFloatingOrigin,
        cs = ns ? 0 : us[12],
        Es = ns ? 0 : us[13],
        Ks = ns ? 0 : us[14];
      return Gs[0] = us[0], Gs[1] = us[4], Gs[2] = us[8], Gs[3] = 0, Gs[4] = us[1], Gs[5] = us[5], Gs[6] = us[9], Gs[7] = 0, Gs[8] = us[2], Gs[9] = us[6], Gs[10] = us[10], Gs[11] = 0, Gs[12] = -(us[0] * cs + us[1] * Es + us[2] * Ks), Gs[13] = -(us[4] * cs + us[5] * Es + us[6] * Ks), Gs[14] = -(us[8] * cs + us[9] * Es + us[10] * Ks), Gs[15] = 1, ss._viewVer = ws, Gs
    }
    var bs = null;

    function os(ss) {
      return ss._projFov === ss.fov && ss._projNear === ss.nearPlane && ss._projFar === ss.farPlane || (ss._projFov = ss.fov, ss._projNear = ss.nearPlane, ss._projFar = ss.farPlane, ss._projRev = (ss._projRev ?? 0) + 1), ss.worldMatrixVersion + (ss._projRev ?? 0)
    }

    function Zs(ss, ws) {
      const Gs = os(ss);
      if (ss._projVer === Gs && ss._projAspect === ws) return ss._projCache;
      const us = ss._projCache;
      return null !== bs && ss.ortho ? bs(ss, ws, us) : function(ss, ws, Gs, us, ns) {
        const cs = 1 / Math.tan(.5 * ws),
          Es = ns - us;
        ss[0] = cs / Gs, ss[5] = cs, ss[10] = -us / Es, ss[11] = 1, ss[14] = ns * us / Es
      }(us, ss.fov, ws, ss.nearPlane, ss.farPlane), ss._projVer = Gs, ss._projAspect = ws, us
    }
    var Us = Gs(57555);

    function Ps(ss, ws, Gs) {
      return ss._device.createBuffer({
        label: Gs,
        size: (us = ws, ns = 16, Math.ceil(us / ns) * ns),
        usage: Us.c.UNIFORM | Us.c.COPY_DST
      });
      var us, ns
    }
    var xs = Gs(57612),
      qs = null;

    function ks(ss) {
      const ws = ss._device,
        Gs = qs ??= new WeakMap;
      let us = Gs.get(ws);
      return us || (us = ws.createBindGroupLayout({
        label: "Zq",
        entries: [{
          binding: 0,
          visibility: Us.e.VERTEX | Us.e.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Us.e.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), Gs.set(ws, us)), us
    }

    function Qs(ss, ws, Gs) {
      const us = ss._device,
        ns = Ps(ss, ws.byteLength, Gs);
      try {
        us.queue.writeBuffer(ns, 0, ws.buffer, ws.byteOffset, ws.byteLength)
      } catch (cs) {
        throw ns.destroy(), cs
      }
      return ns
    }
    var Ms = Gs(57628),
      ls = new Es.f(1),
      Cs = new Es.c(ls.buffer);

    function ms(ss) {
      let ws = 0;
      for (const Gs of ss) ws += Gs._lightVersion ?? 0;
      return ws
    }

    function gs(ss, ws) {
      ss.fill(0);
      let Gs = 0;
      for (const us of ws) {
        if (Gs >= Ms.e) break;
        us._writeLightUbo && (us._writeLightUbo(ss, 4 + 16 * Gs), Gs++)
      }
      ls[0] = Gs, ss[0] = Cs[0]
    }

    function rs(ss, ws) {
      let Gs = ws._lightGpuState;
      const us = 16 + 16 * Ms.e * 4;
      if (Gs && Gs._byteSize === us) return Gs;
      const ns = !Gs;
      Gs?._buffer.destroy();
      const cs = new Es.c(us / 4);
      return gs(cs, ws.lights), ss._applyLightFoOffset?.(cs, ws), Gs = {
        _buffer: Qs(ss, cs),
        _scratch: cs,
        R6: ms(ws.lights) + (ss._lightFoVersion?.(ws) ?? 0),
        _listVersion: ws._lightListVersion ?? 0,
        _lightCount: ws.lights.length,
        _byteSize: us
      }, ws._lightGpuState = Gs, ns && ws._disposables.push((() => {
        ws._lightGpuState?._buffer.destroy(), ws._lightGpuState = void 0
      })), Gs
    }

    function Ds(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const ns = ws;
      if (0 === us && 16 === ns.length) return void ss.set(ns, Gs);
      const cs = us,
        Es = Gs;
      ss[Es + 0] = ns[cs + 0], ss[Es + 1] = ns[cs + 1], ss[Es + 2] = ns[cs + 2], ss[Es + 3] = ns[cs + 3], ss[Es + 4] = ns[cs + 4], ss[Es + 5] = ns[cs + 5], ss[Es + 6] = ns[cs + 6], ss[Es + 7] = ns[cs + 7], ss[Es + 8] = ns[cs + 8], ss[Es + 9] = ns[cs + 9], ss[Es + 10] = ns[cs + 10], ss[Es + 11] = ns[cs + 11], ss[Es + 12] = ns[cs + 12], ss[Es + 13] = ns[cs + 13], ss[Es + 14] = ns[cs + 14], ss[Es + 15] = ns[cs + 15]
    }

    function ys(ss, ws, Gs, us, ns) {
      ss.fill(0);
      const cs = function(ss, ws) {
          const Gs = os(ss);
          if (ss._vpVer === Gs && ss._vpAspect === ws) return ss._vpCache;
          const us = ss._vpCache;
          return function(ss, ws, Gs, us, ns, cs) {
            const Es = Gs[us],
              Ks = Gs[us + 1],
              bs = Gs[us + 2],
              os = Gs[us + 3],
              Zs = Gs[us + 4],
              Us = Gs[us + 5],
              Ps = Gs[us + 6],
              xs = Gs[us + 7],
              qs = Gs[us + 8],
              ks = Gs[us + 9],
              Qs = Gs[us + 10],
              Ms = Gs[us + 11],
              ls = Gs[us + 12],
              Cs = Gs[us + 13],
              ms = Gs[us + 14],
              gs = Gs[us + 15];
            let rs = ns[cs],
              Ds = ns[cs + 1],
              ys = ns[cs + 2],
              Fs = ns[cs + 3];
            ss[ws] = Es * rs + Zs * Ds + qs * ys + ls * Fs, ss[ws + 1] = Ks * rs + Us * Ds + ks * ys + Cs * Fs, ss[ws + 2] = bs * rs + Ps * Ds + Qs * ys + ms * Fs, ss[ws + 3] = os * rs + xs * Ds + Ms * ys + gs * Fs, rs = ns[cs + 4], Ds = ns[cs + 5], ys = ns[cs + 6], Fs = ns[cs + 7], ss[ws + 4] = Es * rs + Zs * Ds + qs * ys + ls * Fs, ss[ws + 5] = Ks * rs + Us * Ds + ks * ys + Cs * Fs, ss[ws + 6] = bs * rs + Ps * Ds + Qs * ys + ms * Fs, ss[ws + 7] = os * rs + xs * Ds + Ms * ys + gs * Fs, rs = ns[cs + 8], Ds = ns[cs + 9], ys = ns[cs + 10], Fs = ns[cs + 11], ss[ws + 8] = Es * rs + Zs * Ds + qs * ys + ls * Fs, ss[ws + 9] = Ks * rs + Us * Ds + ks * ys + Cs * Fs, ss[ws + 10] = bs * rs + Ps * Ds + Qs * ys + ms * Fs, ss[ws + 11] = os * rs + xs * Ds + Ms * ys + gs * Fs, rs = ns[cs + 12], Ds = ns[cs + 13], ys = ns[cs + 14], Fs = ns[cs + 15], ss[ws + 12] = Es * rs + Zs * Ds + qs * ys + ls * Fs, ss[ws + 13] = Ks * rs + Us * Ds + ks * ys + Cs * Fs, ss[ws + 14] = bs * rs + Ps * Ds + Qs * ys + ms * Fs, ss[ws + 15] = os * rs + xs * Ds + Ms * ys + gs * Fs
          }(us, 0, Zs(ss, ws), 0, Ks(ss), 0), ss._vpVer = Gs, ss._vpAspect = ws, us
        }(us, ns),
        Es = Ks(us),
        bs = us.worldMatrix;
      Ds(ss, cs, 0), Ds(ss, Es, 16), ws.useFloatingOrigin ? (ss[32] = 0, ss[33] = 0, ss[34] = 0) : (ss[32] = bs[12], ss[33] = bs[13], ss[34] = bs[14]), ss[87] = ws.canvas.width;
      const Us = Gs.imageProcessing;
      ss[76] = Us.exposure, ss[77] = Us.contrast, ss[78] = Gs._envTextures?.lodGenerationScale ?? .8, ss[79] = +Us.toneMappingEnabled, ss[37] = ws.canvas.height
    }

    function Fs(ss, ws) {
      return {
        _renderables: ss,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: ws
      }
    }

    function zs(ss, ws, Gs) {
      ss.clr ??= !0;
      const ns = ss.rt._descriptor,
        cs = ss.depth?._descriptor,
        bs = {
          _colorFormat: ns.format,
          _depthStencilFormat: cs?.dFormat ?? ns.dFormat,
          _depthCompare: ns.depthCompare ?? cs?.depthCompare,
          _sampleCount: ns.samples
        },
        Zs = {
          loadOp: "clear",
          storeOp: "store"
        },
        Us = {
          ...Fs([], -1),
          name: ss.name,
          _config: ss,
          _ownsTargets: !ss.sharedRt,
          engine: ws,
          Zq: Gs,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [Zs]
          },
          _colorAttachment: Zs,
          _sceneUBO: Ps(ws, 368),
          _suData: new Es.c(92),
          _sceneUboCacheKey: [],
          _targetSignature: bs,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Us._disposed) throw new Error("RenderTask has been disposed.");
            Us._recordExplicit ? Us._recordExplicit(Us, !0) : es(Us, !1 !== ss.autoMirror ? Gs._renderables.slice() : Us._renderables, !0)
          },
          execute: () => function(ss, ws, Gs) {
            if (!1 === ss.enabled) return 0;
            const us = ss.Zq;
            ! function(ss, ws, Gs) {
              const us = ss.Zq;
              !1 !== ss._config.autoMirror && ss._lastVersion !== us._renderableVersion && es(ss, us._renderables.slice());
              Hs(ss, ws);
              const ns = ss._updateContext,
                cs = ss._config.cam ?? us.camera;
              Gs._colorFormat && (ss._config._skipClusteredLights || us._clusteredLightUpdater?.(cs, ns.targetWidth, ns.targetHeight), function(ss, ws) {
                const Gs = rs(ss, ws),
                  us = ms(ws.lights) + (ss._lightFoVersion?.(ws) ?? 0),
                  ns = ws._lightListVersion ?? 0;
                us === Gs.R6 && ns === Gs._listVersion && ws.lights.length === Gs._lightCount || (Gs.R6 = us, Gs._listVersion = ns, Gs._lightCount = ws.lights.length, gs(Gs._scratch, ws.lights), ss._applyLightFoOffset?.(Gs._scratch, ws), ss._device.queue.writeBuffer(Gs._buffer, 0, Gs._scratch)), Gs._buffer
              }(ws, us));
              (function(ss, ws, Gs, us) {
                if (!us) return;
                const ns = us.viewport,
                  cs = ss._config.rt,
                  Es = (ss._config.cs ? ws.canvas.width / ws.canvas.height : cs._width / cs._height) * (ns ? ns.width / ns.height : 1),
                  Ks = Gs.fog,
                  bs = Gs.imageProcessing,
                  Zs = os(us),
                  Us = Gs._envTextures,
                  Ps = ss._sceneUboCacheKey;
                if (Ps[0] === us && Ps[1] === Ks && Ps[2] === Zs && Ps[3] === Es && Ps[4] === bs.exposure && Ps[5] === bs.contrast && Ps[6] === Us) return;
                Ps[0] = us, Ps[1] = Ks, Ps[2] = Zs, Ps[3] = Es, Ps[4] = bs.exposure, Ps[5] = bs.contrast, Ps[6] = Us;
                const xs = ss._suData;
                ys(xs, ws, Gs, us, Es);
                const qs = Gs._sceneUboContributors;
                if (qs)
                  for (const os of qs) os(xs, Gs);
                ws._device.queue.writeBuffer(ss._sceneUBO, 0, xs)
              })(ss, ws, us, cs), ns.pws = cs, ss._batchState?._reset(), Ts(ss._opaqueBindings, ns), Ts(ss._directBindings, ns), Ts(ss._transparentBindings, ns), ss._batchState?._flush(ws),
                function(ss, ws) {
                  const Gs = ss._transparentBindings;
                  if (Gs.length <= 1 || !ws) return;
                  const us = Ks(ws);
                  for (const ns of Gs) {
                    const ss = ns.renderable._worldCenter;
                    ns._sortDistance = ss ? ss[0] * us[2] + ss[1] * us[6] + ss[2] * us[10] + us[14] : 0
                  }
                  Gs.sort(Os)
                }(ss, cs)
            }(ss, ws, Gs);
            const ns = ss._colorAttachment,
              cs = ss._config;
            cs.rt._colorView && (cs.rt === us.surface.scRT && (ns.view = cs.rt._colorView), ns.resolveTarget = cs.rst?._colorView ?? void 0, ns.clearValue = cs.clrColor ?? us.clearColor, ns.loadOp = cs.clr ? "clear" : "load");
            if (ss._executeWithTransmission) return ss._executeWithTransmission(Gs._sampleCount);
            const Es = ws._currentEncoder.beginRenderPass(ss._renderPassDescriptor),
              bs = Bs(ss, Es);
            return Es.end(), bs
          }(Us, ws, bs),
          dispose() {
            if (Us._disposed) return;
            Us._disposed = !0;
            const ws = Us._pendingMeshes;
            ws && (ws.length = 0);
            for (const ss of Us._renderables) Us._retireRenderable?.(Us.engine, ss);
            Us._passes.length = Us._opaqueBindings.length = Us._directBindings.length = 0, Us._transparentBindings.length = Us._renderables.length = Us._ob.length = 0, Us._ownsTargets && ((0, us.g)(ss.rt), (0, us.g)(ss.rst)), ss.depth?._eager || (0, us.g)(ss.depth);
            const Gs = Us._sceneUBO;
            (0, xs.e)(Us.engine, (() => Gs.destroy())), Us._batchState?._release(Us.engine), Us._batchState = void 0
          }
        };
      return Us
    }

    function Os(ss, ws) {
      return ws._sortDistance - ss._sortDistance || ss.renderable.order - ws.renderable.order
    }

    function Is(ss, ws) {
      return ss.renderable.order - ws.renderable.order
    }

    function es(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss._renderables,
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ns = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        cs = arguments.length > 4 ? arguments[4] : void 0;
      const Es = ss._config,
        Ks = Es.rt,
        bs = ss._batchState,
        os = Fs(ws, ss.Zq._renderableVersion);
      if (Gs) {
        const ws = (ws, Gs) => {
          ws && (Gs || ss._ownsTargets || ws._eager) && (0, us.e)(ws, ss.engine)
        };
        ws(Ks), Ks._descriptor.samples > 1 && ws(Es.rst), ws(Es.depth, !0)
      }
      const {
        _opaqueBindings: Zs,
        _directBindings: Us,
        _transparentBindings: Ps
      } = os;
      try {
        for (const Gs of ws) {
          const ws = Gs.bind(ss.engine, ss._targetSignature);
          os._batchState = ss._targetSignature._collectBatches?.(os._batchState, ws), Gs.isTransparent || Gs._transmissive ? Ps.push(ws) : Gs._direct ? Us.push(ws) : Zs.push(ws)
        }
        Zs.sort(Is), Us.sort(Is), Gs && Hs(ss, ss.engine, !1)
      } catch (xs) {
        throw os._batchState?._release(void 0, cs ?? [bs]), xs
      }
      return Gs && (! function(ss, ws) {
        const Gs = ss._config,
          us = ss._colorAttachment;
        us.view = ws._colorView, ss._renderPassDescriptor.colorAttachments = ws._colorView ? [us] : [];
        const ns = Gs.depth ?? ws,
          cs = ns._depthView;
        let Es;
        if (cs) {
          const ss = ns._descriptor,
            ws = (Gs.depth ? ns._eager : !1 === Gs.depthClear) ? "load" : "clear";
          Es = {
            view: cs,
            depthClearValue: ss.depthClearValue ?? 0,
            depthLoadOp: ws,
            depthStoreOp: "store"
          }, ss.dFormat?.includes("stencil") && (Es.stencilClearValue = 0, Es.stencilLoadOp = ws, Es.stencilStoreOp = "store")
        }
        ss._renderPassDescriptor.depthStencilAttachment = Es
      }(ss, Ks), ss._updateContext.targetWidth = Ks._width, ss._updateContext.targetHeight = Ks._height), ns && (Object.assign(ss, os), bs?._release(ss.engine, [os._batchState])), os
    }

    function Bs(ss, ws) {
      const Gs = ss.engine,
        us = ss._config,
        cs = us.rt,
        Es = ss.Zq,
        Ks = ss._opaqueBindings,
        bs = ss._ob,
        os = ss._sceneBG;
      if (function(ss, ws, Gs, us) {
          const ns = ws?.viewport;
          if (!ns) return;
          const cs = Math.floor(ns.x * Gs),
            Es = Math.floor((1 - ns.y - ns.height) * us),
            Ks = Math.ceil((ns.x + ns.width) * Gs) - cs,
            bs = Math.ceil((1 - ns.y) * us) - Es;
          ss.setViewport(cs, Es, Ks, bs, 0, 1), ss.setScissorRect(cs, Es, Ks, bs)
        }(ws, us.cam ?? Es.camera, cs._width, cs._height), ws.setBindGroup(0, os), ss._lastVis !== ns.e || !bs.length) {
        const ws = cs._descriptor,
          us = Gs._device.createRenderBundleEncoder({
            colorFormats: ws.format ? [ws.format] : [],
            depthStencilFormat: ss._targetSignature._depthStencilFormat,
            sampleCount: ws.samples
          });
        us.setBindGroup(0, os), hs(us, Ks, Gs), bs[0] = us.finish(), ss._lastVis = ns.e
      }
      let Zs = Ks.length;
      return ws.executeBundles(bs), ws.setBindGroup(0, os), Zs += hs(ws, ss._directBindings, Gs), Zs += hs(ws, ss._transparentBindings, Gs), Zs
    }

    function Hs(ss, ws) {
      let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const us = rs(ws, ss.Zq)._buffer;
      if (us === ss._lightsUBO) return;
      const ns = ws._device.createBindGroup({
        layout: ks(ws),
        entries: [{
          binding: 0,
          resource: {
            buffer: ss._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: us
          }
        }]
      });
      ss._lightsUBO = us, ss._sceneBG = ns, Gs && (ss._ob = [])
    }

    function Ts(ss, ws) {
      for (const Gs of ss) Gs.update?.(ws)
    }

    function hs(ss, ws, Gs) {
      let us = null,
        ns = 0;
      for (const cs of ws) {
        const ws = cs.renderable.mesh;
        ws && !1 === ws.visible || (cs.pipeline !== us && (ss.setPipeline(cs.pipeline), us = cs.pipeline), ns += cs.draw(ss, Gs))
      }
      return ns
    }

    function Ss(ss) {
      const ws = ss._materialSwapQueue;
      if (!ws[0] || ss._runtimeBuilds?.w) return;
      let us, ns, cs;
      const Es = ss._renderables;
      for (const Gs of ws) {
        const ws = Gs.material;
        if (!ws) continue;
        const Ks = Gs._runtimeThinBuild;
        if (Ks) {
          ns = Ks(ss, Gs, ns);
          continue
        }
        const bs = ss._groups.get(ws._buildGroup),
          os = bs?.r;
        if (!os) {
          (cs ??= []).push(Gs);
          continue
        }
        if (bs._w?.(Gs)) {
          (cs ??= []).push([Gs, ws]);
          continue
        }
        const Zs = ss._meshDisposables.get(Gs);
        Zs && (ss._meshDisposables.delete(Gs), (0, xs.e)(ss.surface.engine, (() => Zs.forEach((ss => ss())))));
        const Us = bs.o;
        let Ps;
        for (let ss = Es.length; ss--;) Es[ss].mesh === Gs && (Ps = Es.splice(ss, 1)[0]);
        ws._csmGen = -~ws._csmGen;
        const qs = os(ss, Gs);
        if (Us) {
          const ss = Us.indexOf(Ps);
          ss < 0 ? Us.push(qs) : Us[ss] = qs
        }
        us = Es.push(qs)
      }
      if (us && (Es.sort(((ss, ws) => ss.order - ws.order)), ss._renderableVersion++, ss._materialEpoch++), ws.length = 0, !cs) return ns;
      const Ks = cs;
      return Gs.e(729).then((() => Gs(68356))).then((ws => {
        let {
          C: Gs
        } = ws;
        return Gs(ss, Ks, ns)
      }), (ws => {
        const Gs = ss._runtimeBuilds;
        Gs ? Gs._x(ws) : console.error(ws)
      }))
    }
    var ts = null;

    function Rs(ss, ws) {
      const Gs = ss.engine,
        ns = {
          _kind: "Zq",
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
            Gs.useFloatingOrigin && ns.camera && !ns.camera._useFloatingOrigin && (ns.camera._useFloatingOrigin = !0, ns.camera._viewVer = -1, ns.camera._vpVer = -1);
            const ss = ns.fixedDeltaMs > 0 ? ns.fixedDeltaMs : Gs._currentDelta,
              ws = Gs._currentEncoder;
            let us = 0;
            for (const Gs of ns._beforeRender) Gs(ss);
            ns._materialSwapQueue.length && Ss(ns);
            for (const cs of ns._prePasses) us += cs.execute(ws, Gs);
            for (const cs of ns._uniformUpdaters) cs.update(Gs);
            ns._drawCallsPre = us
          },
          _record: () => ns._frameGraph.execute(),
          _resize() {
            ns._frameGraph.build()
          }
        },
        Es = function() {
          const ss = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let ws = 0; ws < ss._tasks.length; ws++) cs(ss, ss._tasks[ws]);
              for (const ws of ss._tasks)
                for (const ss of ws._passes) ss._initialize()
            },
            execute() {
              let ws = 0;
              for (const Gs of ss._tasks)
                if (!1 !== Gs.executionEnabled)
                  if (Gs.execute) ws += Gs.execute();
                  else
                    for (const ss of Gs._passes) ws += ss._execute();
              return ws
            },
            dispose() {
              for (const ws of ss._tasks) ws.dispose();
              ss._tasks.length = 0, ss._currentProcessedTask = null
            }
          };
          return ss
        }();
      if (ns._frameGraph = Es, !1 !== ws?.defaultRenderTask) {
        const ws = ss.msaaSamples > 1,
          cs = ws ? (0, us.c)({
            lbl: "scene-color",
            format: ss.format,
            dFormat: "depth24plus-stencil8",
            samples: ss.msaaSamples,
            size: ss
          }) : ss.scRT,
          Ks = ws ? void 0 : (0, us.c)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: ss
          });
        ! function(ss, ws) {
          ss._tasks.push(ws)
        }(Es, zs({
          name: "Zq",
          rt: cs,
          rst: ws ? ss.scRT : void 0,
          depth: Ks
        }, Gs, ns))
      }
      return ns._disposables.push((() => Es.dispose())), ns
    }
    async function Ws(ss) {
      const ws = ss;
      for (ws._built || (ws._materialSwapQueue.length = 0); ws._deferredBuilders.length;) {
        const ss = ws._deferredBuilders.splice(0);
        await Promise.all(ss.map((ss => ss())))
      }
      await Ss(ws), ts?.get(ws)?.() || (ws._runtimeBuilds?._e(), ws._renderableVersion++, ws._built = !0), await (ws._rebuildHook?.(ws))
    }
    var Vs = null;
    async function Ls(ss) {
      const ws = ss,
        us = ws.surface;
      (0, ns.h)(us, ws) || (await Ws(ss), ws._renderables.sort(ps), await Promise.all(ws._frameGraph._tasks.map((ss => ss._preload?.()))), Vs && await Vs(ws), ws._frameGraph.build(), us._renderingContexts[0] && (await Gs.e(727).then((() => Gs(68349)))).configureSwapchainOverlayScene(us, ws), ts?.get(ws)?.() || (0, ns.l)(us, ws))
    }
    var ps = (ss, ws) => ss.order - ws.order
  },
  57593: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => os,
      d: () => Zs
    });
    var us = Gs(57547),
      ns = Gs(57555),
      cs = Gs(57562),
      Es = Gs(57569),
      Ks = Gs(57578),
      bs = Gs(57586);

    function os(ss, ws, Gs) {
      let Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (ws < 1 || Gs < 1) && (0, us.b)(676, ws, Gs);
      const os = ss._device,
        Zs = Ks.mipMaps ?? !1,
        Us = Ks.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Ps = Zs ? (0, bs.d)(ws, Gs) : 1,
        xs = os.createTexture({
          size: {
            width: ws,
            height: Gs
          },
          format: Us,
          mipLevelCount: Ps,
          usage: ns.f.TEXTURE_BINDING | ns.f.COPY_DST | ns.f.RENDER_ATTACHMENT
        }),
        qs = {
          addressModeU: Ks.addressModeU ?? "clamp-to-edge",
          addressModeV: Ks.addressModeV ?? "clamp-to-edge",
          minFilter: Ks.minFilter ?? "linear",
          magFilter: Ks.magFilter ?? "linear",
          mipmapFilter: Zs ? "linear" : "nearest"
        },
        ks = (0, Es.c)(ss, qs),
        Qs = {
          texture: xs,
          view: xs.createView(),
          sampler: ks,
          width: ws,
          height: Gs
        };
      return (0, cs.b)(Qs), ss._dlr && ss._dlr.t(Qs, {
        kind: "dynamic",
        width: ws,
        height: Gs,
        format: Us,
        levels: Ps,
        samplerDesc: qs,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Qs
    }

    function Zs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ns = us.invertY ?? !0,
        cs = us.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: Gs,
        flipY: ns
      }, {
        texture: ws.texture,
        premultipliedAlpha: cs
      }, [ws.width, ws.height]);
      const Es = ws._recoverySource;
      Es && "dynamic" === Es.kind && (Es.source = Gs, Es.flipY = ns, Es.premultipliedAlpha = cs), ws.texture.mipLevelCount > 1 && (0, Ks.generateMipmaps)(ss, ws.texture)
    }
  },
  57591: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    var us = Gs(57547),
      ns = Gs(57555),
      cs = Gs(57562),
      Es = Gs(57569),
      Ks = Gs(57586);
    async function bs(ss, ws) {
      let bs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [os, Zs] = function(ss) {
        const ws = ss,
          Gs = [
            [ws.displayWidth, ws.displayHeight],
            [ws.videoWidth, ws.videoHeight],
            [ws.naturalWidth, ws.naturalHeight],
            [ws.width, ws.height]
          ];
        for (const [us, ns] of Gs)
          if (void 0 !== us && void 0 !== ns && Number.isInteger(us) && Number.isInteger(ns) && us > 0 && ns > 0) return [us, ns];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(ws), [Us, Ps] = function(ss, ws, Gs) {
        if (void 0 === Gs) return [ss, ws];
        if (!Number.isInteger(Gs) || Gs < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${Gs})`);
        if (Math.max(ss, ws) <= Gs) return [ss, ws];
        const us = Gs / Math.max(ss, ws);
        return ss >= ws ? [Gs, Math.max(1, Math.round(ws * us))] : [Math.max(1, Math.round(ss * us)), Gs]
      }(os, Zs, bs.maxDimension), xs = bs.mipMaps ?? !0, qs = bs.premultiplyAlpha ?? !1;
      let ks = ws,
        Qs = null;
      const Ms = {
        texture: null
      };
      try {
        Us === os && Ps === Zs || (Qs = await createImageBitmap(ws, {
          resizeWidth: Us,
          resizeHeight: Ps,
          resizeQuality: "high",
          premultiplyAlpha: qs ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), ks = Qs);
        const ls = ss._device,
          Cs = bs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          ms = xs ? (0, Ks.d)(Us, Ps) : 1,
          gs = ms > 1 ? (await Promise.resolve().then((() => Gs(57578)))).generateMipmaps : null,
          rs = {
            addressModeU: bs.addressModeU ?? "repeat",
            addressModeV: bs.addressModeV ?? "repeat",
            minFilter: bs.minFilter ?? "linear",
            magFilter: bs.magFilter ?? "linear",
            mipmapFilter: xs ? "linear" : "nearest"
          };
        rs.maxAnisotropy = "linear" === rs.minFilter && "linear" === rs.magFilter && "linear" === rs.mipmapFilter ? 4 : 1;
        const Ds = bs.invertY ?? !0,
          ys = async ws => {
            let Gs;
            ls.pushErrorScope("validation"), ls.pushErrorScope("out-of-memory");
            let cs = null;
            try {
              const Gs = Ms.texture = ls.createTexture({
                size: {
                  width: Us,
                  height: Ps
                },
                format: Cs,
                mipLevelCount: ms,
                usage: ns.f.TEXTURE_BINDING | ns.f.COPY_DST | ns.f.RENDER_ATTACHMENT
              });
              ls.queue.copyExternalImageToTexture({
                source: ws,
                flipY: Ds
              }, {
                texture: Gs,
                premultipliedAlpha: qs
              }, {
                width: Us,
                height: Ps
              }), gs && gs(ss, Gs), cs = (0, Es.c)(ss, rs)
            } catch (xs) {
              Gs = xs
            }
            const [Ks, bs] = await Promise.all([ls.popErrorScope(), ls.popErrorScope()]);
            if (Gs) throw Gs;
            const os = bs ?? Ks;
            if (os) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${os.message}`, {
              cause: os
            });
            const Zs = Ms.texture;
            return Zs && cs || (0, us.b)(677), {
              texture: Zs,
              view: Zs.createView(),
              sampler: cs,
              width: Us,
              height: Ps
            }
          }, Fs = await (ss._dlr?.x(ks, Us, Ps, Cs, ms, rs, Ds, qs, ys)) ?? await ys(ks);
        return (0, cs.b)(Fs), Fs
      } catch (ls) {
        throw Ms.texture?.destroy(), ls
      } finally {
        Qs?.close()
      }
    }
  },
  57578: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      generateMipmaps: () => xs,
      recordMipmaps: () => qs
    });
    var us = Gs(57555),
      ns = Gs(57569),
      cs = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Es = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      Ks = null,
      bs = null,
      os = null,
      Zs = null,
      Us = null;

    function Ps(ss) {
      const ws = ss._device;
      ws !== Us && (Ks?.clear(), Ks = null, bs = null, os = null, Zs = null, Us = null, Us = ws), bs ??= ws.createShaderModule({
        code: Es
      }), os ??= function(ss) {
        return (0, ns.c)(ss, cs)
      }(ss), Zs ??= ws.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: us.e.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: us.e.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function xs(ss, ws, Gs) {
      const us = ss._device,
        ns = us.createCommandEncoder();
      qs(ss, ws, ns, Gs), us.queue.submit([ns.finish()])
    }

    function qs(ss, ws, Gs, us) {
      if (ws.mipLevelCount <= 1) return;
      const ns = ss._device,
        cs = function(ss, ws) {
          const Gs = ss._device;
          Ps(ss), Ks ??= new Map;
          let us = Ks.get(ws);
          return us || (us = Gs.createRenderPipeline({
            layout: Gs.createPipelineLayout({
              bindGroupLayouts: [Zs]
            }),
            vertex: {
              module: bs,
              entryPoint: "vs"
            },
            fragment: {
              module: bs,
              entryPoint: "fs",
              targets: [{
                format: ws
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), Ks.set(ws, us)), us
        }(ss, ws.format),
        Es = null != us ? {
          dimension: "2d",
          baseArrayLayer: us,
          arrayLayerCount: 1
        } : {};
      for (let Ks = 1; Ks < ws.mipLevelCount; Ks++) {
        const ss = ws.createView({
            baseMipLevel: Ks - 1,
            mipLevelCount: 1,
            ...Es
          }),
          us = ws.createView({
            baseMipLevel: Ks,
            mipLevelCount: 1,
            ...Es
          }),
          bs = ns.createBindGroup({
            layout: Zs,
            entries: [{
              binding: 0,
              resource: ss
            }, {
              binding: 1,
              resource: os
            }]
          }),
          Us = Gs.beginRenderPass({
            colorAttachments: [{
              view: us,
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
        Us.setPipeline(cs), Us.setBindGroup(0, bs), Us.draw(3), Us.end()
      }
    }
  },
  57586: (ss, ws, Gs) => {
    function us(ss, ws) {
      return Math.floor(Math.log2(Math.max(ss, ws))) + 1
    }
    Gs.d(ws, {
      d: () => us
    })
  },
  57542: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => os,
      e: () => Zs
    });
    var us = Gs(57547),
      ns = Gs(57555),
      cs = Gs(57562),
      Es = Gs(57569),
      Ks = Gs(57578),
      bs = Gs(57586);

    function os(ss, ws, Gs, Ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (ws < 1 || Gs < 1 || Ks < 1) && (0, us.b)(722, ws, Gs, Ks);
      const Zs = ss._device,
        Us = os.mipMaps ?? !0,
        Ps = os.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        xs = Zs.createTexture({
          size: {
            width: ws,
            height: Gs,
            depthOrArrayLayers: Ks
          },
          dimension: "2d",
          format: Ps,
          mipLevelCount: Us ? (0, bs.d)(ws, Gs) : 1,
          usage: ns.f.TEXTURE_BINDING | ns.f.COPY_DST | ns.f.RENDER_ATTACHMENT
        }),
        qs = (0, Es.c)(ss, {
          addressModeU: os.addressModeU ?? "repeat",
          addressModeV: os.addressModeV ?? "repeat",
          minFilter: os.minFilter ?? "linear",
          magFilter: os.magFilter ?? "linear",
          mipmapFilter: Us ? "linear" : "nearest"
        }),
        ks = {
          texture: xs,
          view: xs.createView({
            dimension: "2d-array"
          }),
          sampler: qs,
          width: ws,
          height: Gs,
          layers: Ks
        };
      return (0, cs.b)(ks), ks
    }

    function Zs(ss, ws, Gs, ns) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Gs < 0 || Gs >= ws.layers || (0 | Gs) !== Gs) && (0, us.b)(723, ws.layers, Gs);
      const Es = cs.invertY ?? !0,
        bs = cs.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: ns,
        flipY: Es
      }, {
        texture: ws.texture,
        origin: [0, 0, Gs],
        premultipliedAlpha: bs
      }, [ws.width, ws.height, 1]), ws.texture.mipLevelCount > 1 && (0, Ks.generateMipmaps)(ss, ws.texture, Gs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);