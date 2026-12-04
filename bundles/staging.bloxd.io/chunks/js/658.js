export const id = 658;
export const ids = [658];
export const modules = {
  56629: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(56613),
      Bs = xs(56637);

    function Gs(ss) {
      (0, Bs.c)(ss), (0, fs.q)(ss);
      const ds = ss._surfaces;
      for (const xs of ds) xs._renderingContexts.length = 0, xs._ro?.disconnect(), xs._context.unconfigure();
      ds.length = 0;
      try {
        ss._disposeManagedResources?.(), ss._disposeStorageBuffers?.()
      } finally {
        ss._device.destroy()
      }
    }
  },
  56613: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      f: () => is,
      j: () => ws,
      l: () => Ls,
      m: () => us,
      p: () => Os,
      q: () => ps
    });
    var fs = xs(56575);
    var Bs = "Babylon Lite v1.32.0",
      Gs = xs(56620);

    function Ys(ss) {
      return "clientWidth" in ss
    }
    var Xs = 1;

    function rs(ss, ds, xs) {
      const rs = ds.getContext("webgpu");
      rs || (0, fs.b)(54), Ys(ds) && ds.setAttribute("data-engine", Bs);
      const Es = xs?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        qs = xs?.srgb ? (Ns = Es).endsWith("-srgb") ? Ns : `${Ns}-srgb` : Es;
      var Ns;
      const Ks = xs?.alphaMode ?? "opaque";
      rs.configure({
        device: ss._device,
        format: Es,
        alphaMode: Ks,
        viewFormats: [qs]
      });
      const ws = 1 === xs?.msaaSamples ? 1 : 4,
        Ls = (0, Gs.b)({
          lbl: "swapchain",
          format: qs,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return Ls._eager = !0, {
        engine: ss,
        canvas: ds,
        format: qs,
        msaaSamples: ws,
        scRT: Ls,
        maxDevicePixelRatio: xs?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: Xs++,
        _context: rs,
        _configureFormat: Es,
        _alphaMode: Ks,
        _renderingContexts: []
      }
    }

    function Es(ss) {
      const ds = ss._context.getCurrentTexture(),
        xs = ss.scRT;
      xs._colorTexture = ds, xs._colorView = ds.createView({
        format: ss.format
      }), xs._width = ds.width, xs._height = ds.height
    }

    function qs(ss) {
      const ds = ss.canvas;
      if (!Ys(ds)) return;
      const xs = ss._w ?? ds.clientWidth,
        fs = ss._h ?? ds.clientHeight;
      if (!(xs > 0 && fs > 0)) return;
      const Bs = Math.min(globalThis.devicePixelRatio || 1, ss.maxDevicePixelRatio);
      Ns(ss, xs * Bs | 0, fs * Bs | 0)
    }

    function Ns(ss, ds, xs) {
      const fs = ss.canvas,
        Bs = 0 | ds,
        Gs = 0 | xs;
      if (Bs > 0 && Gs > 0 && (Bs !== fs.width || Gs !== fs.height)) {
        fs.width = Bs, fs.height = Gs, ss.scRT._width = Bs, ss.scRT._height = Gs;
        for (const ds of ss._renderingContexts) ds._resize?.()
      }
    }
    var Ks = 0;

    function ws(ss, ds) {
      return -1 !== ss._renderingContexts.indexOf(ds)
    }

    function Ls(ss, ds) {
      return -1 === ss._renderingContexts.indexOf(ds) && (ss._renderingContexts.push(ds), !0)
    }
    var Vs = null;
    var Fs = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function is(ss, ds) {
      const Gs = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...Vs ? Vs() : {}
      });
      Gs || (0, fs.b)(47);
      const Ys = Vs?.deviceFeatures?.(Gs, ds) ?? function(ss) {
          return Fs.filter((ds => ss.features.has(ds)))
        }(Gs),
        Xs = await Gs.requestDevice({
          requiredFeatures: Ys,
          requiredLimits: ds?.requiredLimits
        });
      console.log(`${Bs} - WebGPU engine`);
      const Ns = !!ds?.useHighPrecisionMatrix,
        Ks = !!ds?.useFloatingOrigin;
      if (Ks && !Ns && (0, fs.b)(48), Ns) {
        const {
          allocateF64Mat4: ss
        } = await xs.e(710).then((() => xs(67265)));
        0
      }
      let ws, Ls, is, Os;
      if (Ks) {
        const [{
          wrapRenderableForFO: ss,
          lightFoVersion: ds,
          applyLightFoOffset: fs
        }, {
          makePackMeshWorld: Bs
        }] = await Promise.all([xs.e(711).then((() => xs(67273))), xs.e(712).then((() => xs(67278)))]);
        ws = ss, Ls = Bs, is = ds, Os = fs
      }
      const ps = {
          _device: Xs
        },
        us = [ps];
      return Object.assign(ps, {
        engine: ps,
        surfaces: us,
        _surfaces: us,
        _device: Xs,
        _options: ds,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Ns,
        useFloatingOrigin: Ks,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: ws,
        _makePackMeshWorld: Ls,
        _lightFoVersion: is,
        _applyLightFoOffset: Os
      }, rs(ps, ss, ds)), qs(ps), Es(ps), ps
    }

    function Os(ss, ds, xs) {
      Ns(ss, ds, xs)
    }

    function ps(ss) {
      ss._animFrameId && cancelAnimationFrame(ss._animFrameId), ss._animFrameId = 0, ss._renderFn = null, ss._flushGpuRetirements?.(ss)
    }

    function us(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.surfaces;
      if (xs !== ss.surfaces)
        for (let Bs = xs.length; Bs--;) xs[Bs].engine !== ss && (0, fs.b)(49);
      gs(ss, ds, xs)
    }

    function gs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss._surfaces,
        fs = 0;
      for (let Gs = xs.length; Gs--;) fs += xs[Gs]._renderingContexts.length;
      if (!fs) return ss.drawCallCount = 0, ss._flushGpuRetirements?.(ss);
      const Bs = ss._device.createCommandEncoder({
        label: "frame"
      });
      ss._currentEncoder = Bs, ss._currentDelta = ds;
      try {
        ss._gpuTimerBegin?.(Bs), fs = 0;
        for (let ss = 0; ss < xs.length; ss++) {
          const ds = xs[ss];
          ds._capturePreFrame?.(ds), Es(ds);
          const Bs = ds._renderingContexts;
          for (let ss = 0; ss < Bs.length; ss++) {
            const ds = Bs[ss];
            ds._update(), fs += ds._drawCallsPre + ds._record()
          }
        }
        const ds = ss._currentEncoder;
        for (let ss = 0; ss < xs.length; ss++) {
          const fs = xs[ss];
          fs._captureService?.(fs, ds)
        }
        ss._gpuTimerEnd?.(ds), ss._cbs[0] = ds.finish(), ss._device.queue.submit(ss._cbs), ss._flushGpuRetirements?.(ss), ss.drawCallCount = fs, ss._gpuTimerResolve?.()
      } finally {
        ss._currentEncoder = void 0
      }
    }
  },
  56581: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      d: () => Gs,
      e: () => fs
    });
    var fs = globalThis.GPUTextureUsage,
      Bs = globalThis.GPUBufferUsage,
      Gs = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  56637: (ss, ds, xs) => {
    function fs(ss) {
      Bs(ss.splice(0))
    }

    function Bs(ss) {
      for (const xs of ss) try {
        xs()
      } catch (ds) {
        console.error("GPU resource retirement failed.", ds)
      }
    }

    function Gs(ss, ds) {
      ss._flushGpuRetirements ??= Ys, (ss._retirements ??= []).push(ds)
    }

    function Ys(ss) {
      const ds = ss._retirements;
      if (!ds) return;
      ss._retirements = null;
      const xs = ss._retiring ??= new Set;
      xs.add(ds), queueMicrotask((() => {
        ss._device.queue.onSubmittedWorkDone().then((() => {
          xs.delete(ds), fs(ds)
        })).catch((() => {}))
      }))
    }

    function Xs(ss) {
      const ds = ss._retirements,
        xs = ss._retiring;
      ss._retirements = null, ss._retiring = null, ds && fs(ds), xs?.forEach(fs)
    }
    xs.d(ds, {
      c: () => Xs,
      f: () => Gs
    })
  },
  56620: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      c: () => Ys,
      g: () => Xs
    });
    var fs = xs(56581);

    function Bs(ss) {
      const ds = ss.size;
      return "canvas" in ds ? ds.canvas : ds
    }

    function Gs(ss) {
      return {
        _descriptor: ss,
        _resolveSize: Bs,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Ys(ss, ds) {
      if (ss._eager) return void ss._syncEager?.(ds);
      Xs(ss);
      const xs = ss._descriptor,
        {
          width: Gs,
          height: Ys
        } = (ss._resolveSize ?? Bs)(xs);
      ss._width = Gs, ss._height = Ys;
      const rs = ds._device;
      xs.format && (ss._colorTexture = rs.createTexture({
        label: xs.lbl,
        size: {
          width: Gs,
          height: Ys
        },
        format: xs.format,
        sampleCount: xs.samples,
        usage: fs.e.RENDER_ATTACHMENT | fs.e.TEXTURE_BINDING | fs.e.COPY_SRC | fs.e.COPY_DST
      }), ss._colorView = ss._colorTexture.createView()), xs.dFormat && (ss._depthTexture = rs.createTexture({
        label: xs.lbl,
        size: {
          width: Gs,
          height: Ys
        },
        format: xs.dFormat,
        sampleCount: xs.samples,
        usage: fs.e.RENDER_ATTACHMENT | fs.e.TEXTURE_BINDING
      }), ss._depthView = ss._depthTexture.createView())
    }

    function Xs(ss) {
      if (!ss || ss._eager && !ss._disposeAttachments) return;
      const ds = ss._colorTexture,
        xs = ss._depthTexture;
      if (ss._colorTexture = ss._depthTexture = null, ss._colorView = ss._depthView = null, ss._width = ss._height = 0, ss._disposeAttachments) ss._disposeAttachments(ds, xs);
      else try {
        ds?.destroy()
      } finally {
        !1 !== ss._ownsDepthTexture && xs?.destroy()
      }
    }
  },
  56648: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      e: () => Bs,
      f: () => Gs
    });
    var fs = Float32Array,
      Bs = Float64Array,
      Gs = Uint32Array
  },
  56655: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    var fs = 16
  },
  56575: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = null;

    function Bs(ss) {
      for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), Bs = 1; Bs < ds; Bs++) xs[Bs - 1] = arguments[Bs];
      const Gs = new Error(fs?.(ss, xs) ?? `#${ss}`);
      throw Gs.lite = xs, Gs
    }
  },
  56603: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(56591);

    function Bs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xs = ds.compare,
        Bs = ds.lodMinClamp ?? 0,
        Gs = ds.lodMaxClamp ?? 32,
        Ys = void 0 !== xs || 0 !== Bs || 32 !== Gs ? `${xs??""}:${Bs}:${Gs}` : "";
      return (0, fs.d)(ss, ds, Ys)
    }
  },
  56583: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = null;

    function Bs(ss) {
      const ds = fs ??= new WeakMap;
      ds.set(ss, (ds.get(ss) ?? 0) + 1)
    }

    function Gs(ss) {
      Bs(ss.texture)
    }
  },
  56591: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    var fs = null,
      Bs = "nearest",
      Gs = "clamp-to-edge",
      Ys = {
        minFilter: Bs,
        magFilter: Bs,
        mipmapFilter: Bs,
        addressModeU: Gs,
        addressModeV: Gs,
        addressModeW: Gs,
        maxAnisotropy: 1
      };

    function Xs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Bs = ss._device,
        Gs = fs ??= new WeakMap;
      let Xs = Gs.get(Bs);
      Xs || Gs.set(Bs, Xs = new Map);
      let rs = xs;
      for (const fs in Ys) {
        const ss = fs;
        rs += `:${ds[ss]??Ys[ss]}`
      }
      let Es = Xs.get(rs);
      return Es || Xs.set(rs, Es = Bs.createSampler(ds)), Es
    }
  },
  56645: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => zs,
      e: () => os
    });
    var fs = xs(56620),
      Bs = xs(56613);

    function Gs(ss, ds) {
      ds._passes.length = 0, ss._currentProcessedTask = ds;
      try {
        ds.record()
      } finally {
        ss._currentProcessedTask = null
      }
    }
    var Ys = xs(56648);

    function Xs(ss) {
      const ds = ss.worldMatrixVersion;
      if (ss._viewVer === ds) return ss._viewCache;
      const xs = ss._viewCache,
        fs = ss.worldMatrix,
        Bs = ss._useFloatingOrigin,
        Gs = Bs ? 0 : fs[12],
        Ys = Bs ? 0 : fs[13],
        Xs = Bs ? 0 : fs[14];
      return xs[0] = fs[0], xs[1] = fs[4], xs[2] = fs[8], xs[3] = 0, xs[4] = fs[1], xs[5] = fs[5], xs[6] = fs[9], xs[7] = 0, xs[8] = fs[2], xs[9] = fs[6], xs[10] = fs[10], xs[11] = 0, xs[12] = -(fs[0] * Gs + fs[1] * Ys + fs[2] * Xs), xs[13] = -(fs[4] * Gs + fs[5] * Ys + fs[6] * Xs), xs[14] = -(fs[8] * Gs + fs[9] * Ys + fs[10] * Xs), xs[15] = 1, ss._viewVer = ds, xs
    }
    var rs = null;

    function Es(ss) {
      return ss._projFov === ss.fov && ss._projNear === ss.nearPlane && ss._projFar === ss.farPlane || (ss._projFov = ss.fov, ss._projNear = ss.nearPlane, ss._projFar = ss.farPlane, ss._projRev = (ss._projRev ?? 0) + 1), ss.worldMatrixVersion + (ss._projRev ?? 0)
    }

    function qs(ss, ds) {
      const xs = Es(ss);
      if (ss._projVer === xs && ss._projAspect === ds) return ss._projCache;
      const fs = ss._projCache;
      return null !== rs && ss.ortho ? rs(ss, ds, fs) : function(ss, ds, xs, fs, Bs) {
        const Gs = 1 / Math.tan(.5 * ds),
          Ys = Bs - fs;
        ss[0] = Gs / xs, ss[5] = Gs, ss[10] = -fs / Ys, ss[11] = 1, ss[14] = Bs * fs / Ys
      }(fs, ss.fov, ds, ss.nearPlane, ss.farPlane), ss._projVer = xs, ss._projAspect = ds, fs
    }
    var Ns = xs(56581);

    function Ks(ss, ds, xs) {
      return ss._device.createBuffer({
        label: xs,
        size: (fs = ds, Bs = 16, Math.ceil(fs / Bs) * Bs),
        usage: Ns.c.UNIFORM | Ns.c.COPY_DST
      });
      var fs, Bs
    }
    var ws = xs(56637),
      Ls = null;

    function Vs(ss) {
      const ds = ss._device,
        xs = Ls ??= new WeakMap;
      let fs = xs.get(ds);
      return fs || (fs = ds.createBindGroupLayout({
        label: "Dw",
        entries: [{
          binding: 0,
          visibility: Ns.d.VERTEX | Ns.d.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Ns.d.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), xs.set(ds, fs)), fs
    }

    function Fs(ss, ds, xs) {
      const fs = ss._device,
        Bs = Ks(ss, ds.byteLength, xs);
      try {
        fs.queue.writeBuffer(Bs, 0, ds.buffer, ds.byteOffset, ds.byteLength)
      } catch (Gs) {
        throw Bs.destroy(), Gs
      }
      return Bs
    }
    var is = xs(56655),
      Os = new Ys.f(1),
      ps = new Ys.c(Os.buffer);

    function us(ss) {
      let ds = 0;
      for (const xs of ss) ds += xs._lightVersion ?? 0;
      return ds
    }

    function gs(ss, ds) {
      ss.fill(0);
      let xs = 0;
      for (const fs of ds) {
        if (xs >= is.b) break;
        fs._writeLightUbo && (fs._writeLightUbo(ss, 4 + 16 * xs), xs++)
      }
      Os[0] = xs, ss[0] = ps[0]
    }

    function es(ss, ds) {
      let xs = ds._lightGpuState;
      const fs = 16 + 16 * is.b * 4;
      if (xs && xs._byteSize === fs) return xs;
      const Bs = !xs;
      xs?._buffer.destroy();
      const Gs = new Ys.c(fs / 4);
      return gs(Gs, ds.lights), ss._applyLightFoOffset?.(Gs, ds), xs = {
        _buffer: Fs(ss, Gs),
        _scratch: Gs,
        Rss: us(ds.lights) + (ss._lightFoVersion?.(ds) ?? 0),
        _listVersion: ds._lightListVersion ?? 0,
        _lightCount: ds.lights.length,
        _byteSize: fs
      }, ds._lightGpuState = xs, Bs && ds._disposables.push((() => {
        ds._lightGpuState?._buffer.destroy(), ds._lightGpuState = void 0
      })), xs
    }

    function Rs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Bs = ds;
      if (0 === fs && 16 === Bs.length) return void ss.set(Bs, xs);
      const Gs = fs,
        Ys = xs;
      ss[Ys + 0] = Bs[Gs + 0], ss[Ys + 1] = Bs[Gs + 1], ss[Ys + 2] = Bs[Gs + 2], ss[Ys + 3] = Bs[Gs + 3], ss[Ys + 4] = Bs[Gs + 4], ss[Ys + 5] = Bs[Gs + 5], ss[Ys + 6] = Bs[Gs + 6], ss[Ys + 7] = Bs[Gs + 7], ss[Ys + 8] = Bs[Gs + 8], ss[Ys + 9] = Bs[Gs + 9], ss[Ys + 10] = Bs[Gs + 10], ss[Ys + 11] = Bs[Gs + 11], ss[Ys + 12] = Bs[Gs + 12], ss[Ys + 13] = Bs[Gs + 13], ss[Ys + 14] = Bs[Gs + 14], ss[Ys + 15] = Bs[Gs + 15]
    }

    function Ss(ss, ds, xs, fs, Bs) {
      ss.fill(0);
      const Gs = function(ss, ds) {
          const xs = Es(ss);
          if (ss._vpVer === xs && ss._vpAspect === ds) return ss._vpCache;
          const fs = ss._vpCache;
          return function(ss, ds, xs, fs, Bs, Gs) {
            const Ys = xs[fs],
              Xs = xs[fs + 1],
              rs = xs[fs + 2],
              Es = xs[fs + 3],
              qs = xs[fs + 4],
              Ns = xs[fs + 5],
              Ks = xs[fs + 6],
              ws = xs[fs + 7],
              Ls = xs[fs + 8],
              Vs = xs[fs + 9],
              Fs = xs[fs + 10],
              is = xs[fs + 11],
              Os = xs[fs + 12],
              ps = xs[fs + 13],
              us = xs[fs + 14],
              gs = xs[fs + 15];
            let es = Bs[Gs],
              Rs = Bs[Gs + 1],
              Ss = Bs[Gs + 2],
              bs = Bs[Gs + 3];
            ss[ds] = Ys * es + qs * Rs + Ls * Ss + Os * bs, ss[ds + 1] = Xs * es + Ns * Rs + Vs * Ss + ps * bs, ss[ds + 2] = rs * es + Ks * Rs + Fs * Ss + us * bs, ss[ds + 3] = Es * es + ws * Rs + is * Ss + gs * bs, es = Bs[Gs + 4], Rs = Bs[Gs + 5], Ss = Bs[Gs + 6], bs = Bs[Gs + 7], ss[ds + 4] = Ys * es + qs * Rs + Ls * Ss + Os * bs, ss[ds + 5] = Xs * es + Ns * Rs + Vs * Ss + ps * bs, ss[ds + 6] = rs * es + Ks * Rs + Fs * Ss + us * bs, ss[ds + 7] = Es * es + ws * Rs + is * Ss + gs * bs, es = Bs[Gs + 8], Rs = Bs[Gs + 9], Ss = Bs[Gs + 10], bs = Bs[Gs + 11], ss[ds + 8] = Ys * es + qs * Rs + Ls * Ss + Os * bs, ss[ds + 9] = Xs * es + Ns * Rs + Vs * Ss + ps * bs, ss[ds + 10] = rs * es + Ks * Rs + Fs * Ss + us * bs, ss[ds + 11] = Es * es + ws * Rs + is * Ss + gs * bs, es = Bs[Gs + 12], Rs = Bs[Gs + 13], Ss = Bs[Gs + 14], bs = Bs[Gs + 15], ss[ds + 12] = Ys * es + qs * Rs + Ls * Ss + Os * bs, ss[ds + 13] = Xs * es + Ns * Rs + Vs * Ss + ps * bs, ss[ds + 14] = rs * es + Ks * Rs + Fs * Ss + us * bs, ss[ds + 15] = Es * es + ws * Rs + is * Ss + gs * bs
          }(fs, 0, qs(ss, ds), 0, Xs(ss), 0), ss._vpVer = xs, ss._vpAspect = ds, fs
        }(fs, Bs),
        Ys = Xs(fs),
        rs = fs.worldMatrix;
      Rs(ss, Gs, 0), Rs(ss, Ys, 16), ds.useFloatingOrigin ? (ss[32] = 0, ss[33] = 0, ss[34] = 0) : (ss[32] = rs[12], ss[33] = rs[13], ss[34] = rs[14]), ss[87] = ds.canvas.width;
      const Ns = xs.imageProcessing;
      ss[76] = Ns.exposure, ss[77] = Ns.contrast, ss[78] = xs._envTextures?.lodGenerationScale ?? .8, ss[79] = +Ns.toneMappingEnabled, ss[37] = ds.canvas.height
    }

    function bs(ss, ds) {
      return {
        _renderables: ss,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: ds
      }
    }

    function Ws(ss, ds, xs) {
      ss.clr ??= !0;
      const Bs = ss.rt._descriptor,
        Gs = ss.depth?._descriptor,
        rs = {
          _colorFormat: Bs.format,
          _depthStencilFormat: Gs?.dFormat ?? Bs.dFormat,
          _depthCompare: Bs.depthCompare ?? Gs?.depthCompare,
          _sampleCount: Bs.samples
        },
        qs = {
          loadOp: "clear",
          storeOp: "store"
        },
        Ns = {
          ...bs([], -1),
          name: ss.name,
          _config: ss,
          _ownsTargets: !ss.sharedRt,
          engine: ds,
          Dw: xs,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [qs]
          },
          _colorAttachment: qs,
          _sceneUBO: Ks(ds, 368),
          _suData: new Ys.c(92),
          _sceneUboCacheKey: [],
          _targetSignature: rs,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Ns._disposed) throw new Error("RenderTask has been disposed.");
            Ns._recordExplicit ? Ns._recordExplicit(Ns, !0) : vs(Ns, !1 !== ss.autoMirror ? xs._renderables.slice() : Ns._renderables, !0)
          },
          execute: () => function(ss, ds, xs) {
            if (!1 === ss.enabled) return 0;
            const fs = ss.Dw;
            ! function(ss, ds, xs) {
              const fs = ss.Dw;
              !1 !== ss._config.autoMirror && ss._lastVersion !== fs._renderableVersion && vs(ss, fs._renderables.slice());
              Ts(ss, ds);
              const Bs = ss._updateContext,
                Gs = ss._config.cam ?? fs.camera;
              xs._colorFormat && (ss._config._skipClusteredLights || fs._clusteredLightUpdater?.(Gs, Bs.targetWidth, Bs.targetHeight), function(ss, ds) {
                const xs = es(ss, ds),
                  fs = us(ds.lights) + (ss._lightFoVersion?.(ds) ?? 0),
                  Bs = ds._lightListVersion ?? 0;
                fs === xs.Rss && Bs === xs._listVersion && ds.lights.length === xs._lightCount || (xs.Rss = fs, xs._listVersion = Bs, xs._lightCount = ds.lights.length, gs(xs._scratch, ds.lights), ss._applyLightFoOffset?.(xs._scratch, ds), ss._device.queue.writeBuffer(xs._buffer, 0, xs._scratch)), xs._buffer
              }(ds, fs));
              (function(ss, ds, xs, fs) {
                if (!fs) return;
                const Bs = fs.viewport,
                  Gs = ss._config.rt,
                  Ys = (ss._config.cs ? ds.canvas.width / ds.canvas.height : Gs._width / Gs._height) * (Bs ? Bs.width / Bs.height : 1),
                  Xs = xs.fog,
                  rs = xs.imageProcessing,
                  qs = Es(fs),
                  Ns = xs._envTextures,
                  Ks = ss._sceneUboCacheKey;
                if (Ks[0] === fs && Ks[1] === Xs && Ks[2] === qs && Ks[3] === Ys && Ks[4] === rs.exposure && Ks[5] === rs.contrast && Ks[6] === Ns) return;
                Ks[0] = fs, Ks[1] = Xs, Ks[2] = qs, Ks[3] = Ys, Ks[4] = rs.exposure, Ks[5] = rs.contrast, Ks[6] = Ns;
                const ws = ss._suData;
                Ss(ws, ds, xs, fs, Ys);
                const Ls = xs._sceneUboContributors;
                if (Ls)
                  for (const Es of Ls) Es(ws, xs);
                ds._device.queue.writeBuffer(ss._sceneUBO, 0, ws)
              })(ss, ds, fs, Gs), Bs.Fds = Gs, ss._batchState?._reset(), ys(ss._opaqueBindings, Bs), ys(ss._directBindings, Bs), ys(ss._transparentBindings, Bs), ss._batchState?._flush(ds),
                function(ss, ds) {
                  const xs = ss._transparentBindings;
                  if (xs.length <= 1 || !ds) return;
                  const fs = Xs(ds);
                  for (const Bs of xs) {
                    const ss = Bs.renderable._worldCenter;
                    Bs._sortDistance = ss ? ss[0] * fs[2] + ss[1] * fs[6] + ss[2] * fs[10] + fs[14] : 0
                  }
                  xs.sort(cs)
                }(ss, Gs)
            }(ss, ds, xs);
            const Bs = ss._colorAttachment,
              Gs = ss._config;
            Gs.rt._colorView && (Gs.rt === fs.surface.scRT && (Bs.view = Gs.rt._colorView), Bs.resolveTarget = Gs.rst?._colorView ?? void 0, Bs.clearValue = Gs.clrColor ?? fs.clearColor, Bs.loadOp = Gs.clr ? "clear" : "load");
            if (ss._executeWithTransmission) return ss._executeWithTransmission(xs._sampleCount);
            const Ys = ds._currentEncoder.beginRenderPass(ss._renderPassDescriptor),
              rs = Us(ss, Ys);
            return Ys.end(), rs
          }(Ns, ds, rs),
          dispose() {
            if (Ns._disposed) return;
            Ns._disposed = !0;
            const ds = Ns._pendingMeshes;
            ds && (ds.length = 0);
            for (const ss of Ns._renderables) Ns._retireRenderable?.(Ns.engine, ss);
            Ns._passes.length = Ns._opaqueBindings.length = Ns._directBindings.length = 0, Ns._transparentBindings.length = Ns._renderables.length = Ns._ob.length = 0, Ns._ownsTargets && ((0, fs.g)(ss.rt), (0, fs.g)(ss.rst)), ss.depth?._eager || (0, fs.g)(ss.depth);
            const xs = Ns._sceneUBO;
            (0, ws.f)(Ns.engine, (() => xs.destroy())), Ns._batchState?._release(Ns.engine), Ns._batchState = void 0
          }
        };
      return Ns
    }

    function cs(ss, ds) {
      return ds._sortDistance - ss._sortDistance || ss.renderable.order - ds.renderable.order
    }

    function Hs(ss, ds) {
      return ss.renderable.order - ds.renderable.order
    }

    function vs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss._renderables,
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Bs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Gs = arguments.length > 4 ? arguments[4] : void 0;
      const Ys = ss._config,
        Xs = Ys.rt,
        rs = ss._batchState,
        Es = bs(ds, ss.Dw._renderableVersion);
      if (xs) {
        const ds = (ds, xs) => {
          ds && (xs || ss._ownsTargets || ds._eager) && (0, fs.c)(ds, ss.engine)
        };
        ds(Xs), Xs._descriptor.samples > 1 && ds(Ys.rst), ds(Ys.depth, !0)
      }
      const {
        _opaqueBindings: qs,
        _directBindings: Ns,
        _transparentBindings: Ks
      } = Es;
      try {
        for (const xs of ds) {
          const ds = xs.bind(ss.engine, ss._targetSignature);
          Es._batchState = ss._targetSignature._collectBatches?.(Es._batchState, ds), xs.isTransparent || xs._transmissive ? Ks.push(ds) : xs._direct ? Ns.push(ds) : qs.push(ds)
        }
        qs.sort(Hs), Ns.sort(Hs), xs && Ts(ss, ss.engine, !1)
      } catch (ws) {
        throw Es._batchState?._release(void 0, Gs ?? [rs]), ws
      }
      return xs && (! function(ss, ds) {
        const xs = ss._config,
          fs = ss._colorAttachment;
        fs.view = ds._colorView, ss._renderPassDescriptor.colorAttachments = ds._colorView ? [fs] : [];
        const Bs = xs.depth ?? ds,
          Gs = Bs._depthView;
        let Ys;
        if (Gs) {
          const ss = Bs._descriptor,
            ds = (xs.depth ? Bs._eager : !1 === xs.depthClear) ? "load" : "clear";
          Ys = {
            view: Gs,
            depthClearValue: ss.depthClearValue ?? 0,
            depthLoadOp: ds,
            depthStoreOp: "store"
          }, ss.dFormat?.includes("stencil") && (Ys.stencilClearValue = 0, Ys.stencilLoadOp = ds, Ys.stencilStoreOp = "store")
        }
        ss._renderPassDescriptor.depthStencilAttachment = Ys
      }(ss, Xs), ss._updateContext.targetWidth = Xs._width, ss._updateContext.targetHeight = Xs._height), Bs && (Object.assign(ss, Es), rs?._release(ss.engine, [Es._batchState])), Es
    }

    function Us(ss, ds) {
      const xs = ss.engine,
        fs = ss._config,
        Gs = fs.rt,
        Ys = ss.Dw,
        Xs = ss._opaqueBindings,
        rs = ss._ob,
        Es = ss._sceneBG;
      if (function(ss, ds, xs, fs) {
          const Bs = ds?.viewport;
          if (!Bs) return;
          const Gs = Math.floor(Bs.x * xs),
            Ys = Math.floor((1 - Bs.y - Bs.height) * fs),
            Xs = Math.ceil((Bs.x + Bs.width) * xs) - Gs,
            rs = Math.ceil((1 - Bs.y) * fs) - Ys;
          ss.setViewport(Gs, Ys, Xs, rs, 0, 1), ss.setScissorRect(Gs, Ys, Xs, rs)
        }(ds, fs.cam ?? Ys.camera, Gs._width, Gs._height), ds.setBindGroup(0, Es), ss._lastVis !== Bs.c || !rs.length) {
        const ds = Gs._descriptor,
          fs = xs._device.createRenderBundleEncoder({
            colorFormats: ds.format ? [ds.format] : [],
            depthStencilFormat: ss._targetSignature._depthStencilFormat,
            sampleCount: ds.samples
          });
        fs.setBindGroup(0, Es), Zs(fs, Xs, xs), rs[0] = fs.finish(), ss._lastVis = Bs.c
      }
      let qs = Xs.length;
      return ds.executeBundles(rs), ds.setBindGroup(0, Es), qs += Zs(ds, ss._directBindings, xs), qs += Zs(ds, ss._transparentBindings, xs), qs
    }

    function Ts(ss, ds) {
      let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const fs = es(ds, ss.Dw)._buffer;
      if (fs === ss._lightsUBO) return;
      const Bs = ds._device.createBindGroup({
        layout: Vs(ds),
        entries: [{
          binding: 0,
          resource: {
            buffer: ss._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: fs
          }
        }]
      });
      ss._lightsUBO = fs, ss._sceneBG = Bs, xs && (ss._ob = [])
    }

    function ys(ss, ds) {
      for (const xs of ss) xs.update?.(ds)
    }

    function Zs(ss, ds, xs) {
      let fs = null,
        Bs = 0;
      for (const Gs of ds) {
        const ds = Gs.renderable.mesh;
        ds && !1 === ds.visible || (Gs.pipeline !== fs && (ss.setPipeline(Gs.pipeline), fs = Gs.pipeline), Bs += Gs.draw(ss, xs))
      }
      return Bs
    }

    function Cs(ss) {
      const ds = ss._materialSwapQueue;
      if (!ds[0] || ss._runtimeBuilds?.w) return;
      let fs, Bs, Gs;
      const Ys = ss._renderables;
      for (const xs of ds) {
        const ds = xs.material;
        if (!ds) continue;
        const Xs = xs._runtimeThinBuild;
        if (Xs) {
          Bs = Xs(ss, xs, Bs);
          continue
        }
        const rs = ss._groups.get(ds._buildGroup),
          Es = rs?.r;
        if (!Es) {
          (Gs ??= []).push(xs);
          continue
        }
        if (rs._w?.(xs)) {
          (Gs ??= []).push([xs, ds]);
          continue
        }
        const qs = ss._meshDisposables.get(xs);
        qs && (ss._meshDisposables.delete(xs), (0, ws.f)(ss.surface.engine, (() => qs.forEach((ss => ss())))));
        const Ns = rs.o;
        let Ks;
        for (let ss = Ys.length; ss--;) Ys[ss].mesh === xs && (Ks = Ys.splice(ss, 1)[0]);
        ds._csmGen = -~ds._csmGen;
        const Ls = Es(ss, xs);
        if (Ns) {
          const ss = Ns.indexOf(Ks);
          ss < 0 ? Ns.push(Ls) : Ns[ss] = Ls
        }
        fs = Ys.push(Ls)
      }
      if (fs && (Ys.sort(((ss, ds) => ss.order - ds.order)), ss._renderableVersion++, ss._materialEpoch++), ds.length = 0, !Gs) return Bs;
      const Xs = Gs;
      return xs.e(716).then((() => xs(67296))).then((ds => {
        let {
          C: xs
        } = ds;
        return xs(ss, Xs, Bs)
      }), (ds => {
        const xs = ss._runtimeBuilds;
        xs ? xs._x(ds) : console.error(ds)
      }))
    }
    var As = null;

    function zs(ss, ds) {
      const xs = ss.engine,
        Bs = {
          _kind: "Dw",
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
            xs.useFloatingOrigin && Bs.camera && !Bs.camera._useFloatingOrigin && (Bs.camera._useFloatingOrigin = !0, Bs.camera._viewVer = -1, Bs.camera._vpVer = -1);
            const ss = Bs.fixedDeltaMs > 0 ? Bs.fixedDeltaMs : xs._currentDelta,
              ds = xs._currentEncoder;
            let fs = 0;
            for (const xs of Bs._beforeRender) xs(ss);
            Bs._materialSwapQueue.length && Cs(Bs);
            for (const Gs of Bs._prePasses) fs += Gs.execute(ds, xs);
            for (const Gs of Bs._uniformUpdaters) Gs.update(xs);
            Bs._drawCallsPre = fs
          },
          _record: () => Bs._frameGraph.execute(),
          _resize() {
            Bs._frameGraph.build()
          }
        },
        Ys = function() {
          const ss = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let ds = 0; ds < ss._tasks.length; ds++) Gs(ss, ss._tasks[ds]);
              for (const ds of ss._tasks)
                for (const ss of ds._passes) ss._initialize()
            },
            execute() {
              let ds = 0;
              for (const xs of ss._tasks)
                if (!1 !== xs.executionEnabled)
                  if (xs.execute) ds += xs.execute();
                  else
                    for (const ss of xs._passes) ds += ss._execute();
              return ds
            },
            dispose() {
              for (const ds of ss._tasks) ds.dispose();
              ss._tasks.length = 0, ss._currentProcessedTask = null
            }
          };
          return ss
        }();
      if (Bs._frameGraph = Ys, !1 !== ds?.defaultRenderTask) {
        const ds = ss.msaaSamples > 1,
          Gs = ds ? (0, fs.b)({
            lbl: "scene-color",
            format: ss.format,
            dFormat: "depth24plus-stencil8",
            samples: ss.msaaSamples,
            size: ss
          }) : ss.scRT,
          Xs = ds ? void 0 : (0, fs.b)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: ss
          });
        ! function(ss, ds) {
          ss._tasks.push(ds)
        }(Ys, Ws({
          name: "Dw",
          rt: Gs,
          rst: ds ? ss.scRT : void 0,
          depth: Xs
        }, xs, Bs))
      }
      return Bs._disposables.push((() => Ys.dispose())), Bs
    }
    async function as(ss) {
      const ds = ss;
      for (ds._built || (ds._materialSwapQueue.length = 0); ds._deferredBuilders.length;) {
        const ss = ds._deferredBuilders.splice(0);
        await Promise.all(ss.map((ss => ss())))
      }
      await Cs(ds), As?.get(ds)?.() || (ds._runtimeBuilds?._e(), ds._renderableVersion++, ds._built = !0), await (ds._rebuildHook?.(ds))
    }
    var ls = null;
    async function os(ss) {
      const ds = ss,
        fs = ds.surface;
      (0, Bs.j)(fs, ds) || (await as(ss), ds._renderables.sort(ms), await Promise.all(ds._frameGraph._tasks.map((ss => ss._preload?.()))), ls && await ls(ds), ds._frameGraph.build(), fs._renderingContexts[0] && (await xs.e(714).then((() => xs(67289)))).configureSwapchainOverlayScene(fs, ds), As?.get(ds)?.() || (0, Bs.l)(fs, ds))
    }
    var ms = (ss, ds) => ss.order - ds.order
  },
  56611: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es,
      f: () => qs
    });
    var fs = xs(56575),
      Bs = xs(56581),
      Gs = xs(56583),
      Ys = xs(56591),
      Xs = xs(56594),
      rs = xs(56596);

    function Es(ss, ds, xs) {
      let Xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (ds < 1 || xs < 1) && (0, fs.b)(676, ds, xs);
      const Es = ss._device,
        qs = Xs.mipMaps ?? !1,
        Ns = Xs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Ks = qs ? (0, rs.d)(ds, xs) : 1,
        ws = Es.createTexture({
          size: {
            width: ds,
            height: xs
          },
          format: Ns,
          mipLevelCount: Ks,
          usage: Bs.e.TEXTURE_BINDING | Bs.e.COPY_DST | Bs.e.RENDER_ATTACHMENT
        }),
        Ls = {
          addressModeU: Xs.addressModeU ?? "clamp-to-edge",
          addressModeV: Xs.addressModeV ?? "clamp-to-edge",
          minFilter: Xs.minFilter ?? "linear",
          magFilter: Xs.magFilter ?? "linear",
          mipmapFilter: qs ? "linear" : "nearest"
        },
        Vs = (0, Ys.d)(ss, Ls),
        Fs = {
          texture: ws,
          view: ws.createView(),
          sampler: Vs,
          width: ds,
          height: xs
        };
      return (0, Gs.e)(Fs), ss._dlr && ss._dlr.t(Fs, {
        kind: "dynamic",
        width: ds,
        height: xs,
        format: Ns,
        levels: Ks,
        samplerDesc: Ls,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Fs
    }

    function qs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Bs = fs.invertY ?? !0,
        Gs = fs.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: xs,
        flipY: Bs
      }, {
        texture: ds.texture,
        premultipliedAlpha: Gs
      }, [ds.width, ds.height]);
      const Ys = ds._recoverySource;
      Ys && "dynamic" === Ys.kind && (Ys.source = xs, Ys.flipY = Bs, Ys.premultipliedAlpha = Gs), ds.texture.mipLevelCount > 1 && (0, Xs.generateMipmaps)(ss, ds.texture)
    }
  },
  56605: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs
    });
    var fs = xs(56575),
      Bs = xs(56581),
      Gs = xs(56583),
      Ys = xs(56591),
      Xs = xs(56596);
    async function rs(ss, ds) {
      let rs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [Es, qs] = function(ss) {
        const ds = ss,
          xs = [
            [ds.displayWidth, ds.displayHeight],
            [ds.videoWidth, ds.videoHeight],
            [ds.naturalWidth, ds.naturalHeight],
            [ds.width, ds.height]
          ];
        for (const [fs, Bs] of xs)
          if (void 0 !== fs && void 0 !== Bs && Number.isInteger(fs) && Number.isInteger(Bs) && fs > 0 && Bs > 0) return [fs, Bs];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(ds), [Ns, Ks] = function(ss, ds, xs) {
        if (void 0 === xs) return [ss, ds];
        if (!Number.isInteger(xs) || xs < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${xs})`);
        if (Math.max(ss, ds) <= xs) return [ss, ds];
        const fs = xs / Math.max(ss, ds);
        return ss >= ds ? [xs, Math.max(1, Math.round(ds * fs))] : [Math.max(1, Math.round(ss * fs)), xs]
      }(Es, qs, rs.maxDimension), ws = rs.mipMaps ?? !0, Ls = rs.premultiplyAlpha ?? !1;
      let Vs = ds,
        Fs = null;
      const is = {
        texture: null
      };
      try {
        Ns === Es && Ks === qs || (Fs = await createImageBitmap(ds, {
          resizeWidth: Ns,
          resizeHeight: Ks,
          resizeQuality: "high",
          premultiplyAlpha: Ls ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), Vs = Fs);
        const Os = ss._device,
          ps = rs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          us = ws ? (0, Xs.d)(Ns, Ks) : 1,
          gs = us > 1 ? (await Promise.resolve().then((() => xs(56594)))).generateMipmaps : null,
          es = {
            addressModeU: rs.addressModeU ?? "repeat",
            addressModeV: rs.addressModeV ?? "repeat",
            minFilter: rs.minFilter ?? "linear",
            magFilter: rs.magFilter ?? "linear",
            mipmapFilter: ws ? "linear" : "nearest"
          };
        es.maxAnisotropy = "linear" === es.minFilter && "linear" === es.magFilter && "linear" === es.mipmapFilter ? 4 : 1;
        const Rs = rs.invertY ?? !0,
          Ss = async ds => {
            let xs;
            Os.pushErrorScope("validation"), Os.pushErrorScope("out-of-memory");
            let Gs = null;
            try {
              const xs = is.texture = Os.createTexture({
                size: {
                  width: Ns,
                  height: Ks
                },
                format: ps,
                mipLevelCount: us,
                usage: Bs.e.TEXTURE_BINDING | Bs.e.COPY_DST | Bs.e.RENDER_ATTACHMENT
              });
              Os.queue.copyExternalImageToTexture({
                source: ds,
                flipY: Rs
              }, {
                texture: xs,
                premultipliedAlpha: Ls
              }, {
                width: Ns,
                height: Ks
              }), gs && gs(ss, xs), Gs = (0, Ys.d)(ss, es)
            } catch (ws) {
              xs = ws
            }
            const [Xs, rs] = await Promise.all([Os.popErrorScope(), Os.popErrorScope()]);
            if (xs) throw xs;
            const Es = rs ?? Xs;
            if (Es) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${Es.message}`, {
              cause: Es
            });
            const qs = is.texture;
            return qs && Gs || (0, fs.b)(677), {
              texture: qs,
              view: qs.createView(),
              sampler: Gs,
              width: Ns,
              height: Ks
            }
          }, bs = await (ss._dlr?.x(Vs, Ns, Ks, ps, us, es, Rs, Ls, Ss)) ?? await Ss(Vs);
        return (0, Gs.e)(bs), bs
      } catch (Os) {
        throw is.texture?.destroy(), Os
      } finally {
        Fs?.close()
      }
    }
  },
  56594: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      generateMipmaps: () => ws,
      recordMipmaps: () => Ls
    });
    var fs = xs(56581),
      Bs = xs(56591),
      Gs = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Ys = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      Xs = null,
      rs = null,
      Es = null,
      qs = null,
      Ns = null;

    function Ks(ss) {
      const ds = ss._device;
      ds !== Ns && (Xs?.clear(), Xs = null, rs = null, Es = null, qs = null, Ns = null, Ns = ds), rs ??= ds.createShaderModule({
        code: Ys
      }), Es ??= function(ss) {
        return (0, Bs.d)(ss, Gs)
      }(ss), qs ??= ds.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: fs.d.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: fs.d.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function ws(ss, ds, xs) {
      const fs = ss._device,
        Bs = fs.createCommandEncoder();
      Ls(ss, ds, Bs, xs), fs.queue.submit([Bs.finish()])
    }

    function Ls(ss, ds, xs, fs) {
      if (ds.mipLevelCount <= 1) return;
      const Bs = ss._device,
        Gs = function(ss, ds) {
          const xs = ss._device;
          Ks(ss), Xs ??= new Map;
          let fs = Xs.get(ds);
          return fs || (fs = xs.createRenderPipeline({
            layout: xs.createPipelineLayout({
              bindGroupLayouts: [qs]
            }),
            vertex: {
              module: rs,
              entryPoint: "vs"
            },
            fragment: {
              module: rs,
              entryPoint: "fs",
              targets: [{
                format: ds
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), Xs.set(ds, fs)), fs
        }(ss, ds.format),
        Ys = null != fs ? {
          dimension: "2d",
          baseArrayLayer: fs,
          arrayLayerCount: 1
        } : {};
      for (let Xs = 1; Xs < ds.mipLevelCount; Xs++) {
        const ss = ds.createView({
            baseMipLevel: Xs - 1,
            mipLevelCount: 1,
            ...Ys
          }),
          fs = ds.createView({
            baseMipLevel: Xs,
            mipLevelCount: 1,
            ...Ys
          }),
          rs = Bs.createBindGroup({
            layout: qs,
            entries: [{
              binding: 0,
              resource: ss
            }, {
              binding: 1,
              resource: Es
            }]
          }),
          Ns = xs.beginRenderPass({
            colorAttachments: [{
              view: fs,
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
        Ns.setPipeline(Gs), Ns.setBindGroup(0, rs), Ns.draw(3), Ns.end()
      }
    }
  },
  56596: (ss, ds, xs) => {
    function fs(ss, ds) {
      return Math.floor(Math.log2(Math.max(ss, ds))) + 1
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  56566: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es,
      d: () => qs
    });
    var fs = xs(56575),
      Bs = xs(56581),
      Gs = xs(56583),
      Ys = xs(56591),
      Xs = xs(56594),
      rs = xs(56596);

    function Es(ss, ds, xs, Xs) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (ds < 1 || xs < 1 || Xs < 1) && (0, fs.b)(722, ds, xs, Xs);
      const qs = ss._device,
        Ns = Es.mipMaps ?? !0,
        Ks = Es.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        ws = qs.createTexture({
          size: {
            width: ds,
            height: xs,
            depthOrArrayLayers: Xs
          },
          dimension: "2d",
          format: Ks,
          mipLevelCount: Ns ? (0, rs.d)(ds, xs) : 1,
          usage: Bs.e.TEXTURE_BINDING | Bs.e.COPY_DST | Bs.e.RENDER_ATTACHMENT
        }),
        Ls = (0, Ys.d)(ss, {
          addressModeU: Es.addressModeU ?? "repeat",
          addressModeV: Es.addressModeV ?? "repeat",
          minFilter: Es.minFilter ?? "linear",
          magFilter: Es.magFilter ?? "linear",
          mipmapFilter: Ns ? "linear" : "nearest"
        }),
        Vs = {
          texture: ws,
          view: ws.createView({
            dimension: "2d-array"
          }),
          sampler: Ls,
          width: ds,
          height: xs,
          layers: Xs
        };
      return (0, Gs.e)(Vs), Vs
    }

    function qs(ss, ds, xs, Bs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (xs < 0 || xs >= ds.layers || (0 | xs) !== xs) && (0, fs.b)(723, ds.layers, xs);
      const Ys = Gs.invertY ?? !0,
        rs = Gs.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: Bs,
        flipY: Ys
      }, {
        texture: ds.texture,
        origin: [0, 0, xs],
        premultipliedAlpha: rs
      }, [ds.width, ds.height, 1]), ds.texture.mipLevelCount > 1 && (0, Xs.generateMipmaps)(ss, ds.texture, xs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);