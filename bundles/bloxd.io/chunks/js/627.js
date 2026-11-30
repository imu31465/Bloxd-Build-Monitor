export const id = 627;
export const ids = [627];
export const modules = {
  54549: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(54543),
      ws = fs(54558);

    function Ds(ss) {
      (0, ws.b)(ss), (0, Ts.p)(ss);
      const Qs = ss._surfaces;
      for (const fs of Qs) fs._renderingContexts.length = 0, fs._ro?.disconnect(), fs._context.unconfigure();
      Qs.length = 0;
      try {
        ss._disposeManagedResources?.(), ss._disposeStorageBuffers?.()
      } finally {
        ss._device.destroy()
      }
    }
  },
  54543: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      h: () => ys,
      k: () => Bs,
      l: () => Os,
      m: () => Ns,
      o: () => es,
      p: () => ns
    });
    var Ts = fs(54500);
    var ws = "Babylon Lite v1.32.0",
      Ds = fs(54545);

    function Ks(ss) {
      return "clientWidth" in ss
    }
    var ls = 1;

    function Fs(ss, Qs, fs) {
      const Fs = Qs.getContext("webgpu");
      Fs || (0, Ts.c)(54), Ks(Qs) && Qs.setAttribute("data-engine", ws);
      const vs = fs?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        Us = fs?.srgb ? (Hs = vs).endsWith("-srgb") ? Hs : `${Hs}-srgb` : vs;
      var Hs;
      const as = fs?.alphaMode ?? "opaque";
      Fs.configure({
        device: ss._device,
        format: vs,
        alphaMode: as,
        viewFormats: [Us]
      });
      const Bs = 1 === fs?.msaaSamples ? 1 : 4,
        Os = (0, Ds.d)({
          lbl: "swapchain",
          format: Us,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return Os._eager = !0, {
        engine: ss,
        canvas: Qs,
        format: Us,
        msaaSamples: Bs,
        scRT: Os,
        maxDevicePixelRatio: fs?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: ls++,
        _context: Fs,
        _configureFormat: vs,
        _alphaMode: as,
        _renderingContexts: []
      }
    }

    function vs(ss) {
      const Qs = ss._context.getCurrentTexture(),
        fs = ss.scRT;
      fs._colorTexture = Qs, fs._colorView = Qs.createView({
        format: ss.format
      }), fs._width = Qs.width, fs._height = Qs.height
    }

    function Us(ss) {
      const Qs = ss.canvas;
      if (!Ks(Qs)) return;
      const fs = ss._w ?? Qs.clientWidth,
        Ts = ss._h ?? Qs.clientHeight;
      if (!(fs > 0 && Ts > 0)) return;
      const ws = Math.min(globalThis.devicePixelRatio || 1, ss.maxDevicePixelRatio);
      Hs(ss, fs * ws | 0, Ts * ws | 0)
    }

    function Hs(ss, Qs, fs) {
      const Ts = ss.canvas,
        ws = 0 | Qs,
        Ds = 0 | fs;
      if (ws > 0 && Ds > 0 && (ws !== Ts.width || Ds !== Ts.height)) {
        Ts.width = ws, Ts.height = Ds, ss.scRT._width = ws, ss.scRT._height = Ds;
        for (const Qs of ss._renderingContexts) Qs._resize?.()
      }
    }
    var as = 0;

    function Bs(ss, Qs) {
      return -1 !== ss._renderingContexts.indexOf(Qs)
    }

    function Os(ss, Qs) {
      return -1 === ss._renderingContexts.indexOf(Qs) && (ss._renderingContexts.push(Qs), !0)
    }
    var As = null;
    var Ms = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function ys(ss, Qs) {
      const Ds = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...As ? As() : {}
      });
      Ds || (0, Ts.c)(47);
      const Ks = As?.deviceFeatures?.(Ds, Qs) ?? function(ss) {
          return Ms.filter((Qs => ss.features.has(Qs)))
        }(Ds),
        ls = await Ds.requestDevice({
          requiredFeatures: Ks,
          requiredLimits: Qs?.requiredLimits
        });
      console.log(`${ws} - WebGPU engine`);
      const Hs = !!Qs?.useHighPrecisionMatrix,
        as = !!Qs?.useFloatingOrigin;
      if (as && !Hs && (0, Ts.c)(48), Hs) {
        const {
          allocateF64Mat4: ss
        } = await fs.e(680).then((() => fs(65232)));
        0
      }
      let Bs, Os, ys, es;
      if (as) {
        const [{
          wrapRenderableForFO: ss,
          lightFoVersion: Qs,
          applyLightFoOffset: Ts
        }, {
          makePackMeshWorld: ws
        }] = await Promise.all([fs.e(681).then((() => fs(65239))), fs.e(682).then((() => fs(65245)))]);
        Bs = ss, Os = ws, ys = Qs, es = Ts
      }
      const ns = {
          _device: ls
        },
        Ns = [ns];
      return Object.assign(ns, {
        engine: ns,
        surfaces: Ns,
        _surfaces: Ns,
        _device: ls,
        _options: Qs,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Hs,
        useFloatingOrigin: as,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: Bs,
        _makePackMeshWorld: Os,
        _lightFoVersion: ys,
        _applyLightFoOffset: es
      }, Fs(ns, ss, Qs)), Us(ns), vs(ns), ns
    }

    function es(ss, Qs, fs) {
      Hs(ss, Qs, fs)
    }

    function ns(ss) {
      ss._animFrameId && cancelAnimationFrame(ss._animFrameId), ss._animFrameId = 0, ss._renderFn = null, ss._flushGpuRetirements?.(ss)
    }

    function Ns(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.surfaces;
      if (fs !== ss.surfaces)
        for (let ws = fs.length; ws--;) fs[ws].engine !== ss && (0, Ts.c)(49);
      cs(ss, Qs, fs)
    }

    function cs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss._surfaces,
        Ts = 0;
      for (let Ds = fs.length; Ds--;) Ts += fs[Ds]._renderingContexts.length;
      if (!Ts) return ss.drawCallCount = 0, ss._flushGpuRetirements?.(ss);
      const ws = ss._device.createCommandEncoder({
        label: "frame"
      });
      ss._currentEncoder = ws, ss._currentDelta = Qs;
      try {
        ss._gpuTimerBegin?.(ws), Ts = 0;
        for (let ss = 0; ss < fs.length; ss++) {
          const Qs = fs[ss];
          Qs._capturePreFrame?.(Qs), vs(Qs);
          const ws = Qs._renderingContexts;
          for (let ss = 0; ss < ws.length; ss++) {
            const Qs = ws[ss];
            Qs._update(), Ts += Qs._drawCallsPre + Qs._record()
          }
        }
        const Qs = ss._currentEncoder;
        for (let ss = 0; ss < fs.length; ss++) {
          const Ts = fs[ss];
          Ts._captureService?.(Ts, Qs)
        }
        ss._gpuTimerEnd?.(Qs), ss._cbs[0] = Qs.finish(), ss._device.queue.submit(ss._cbs), ss._flushGpuRetirements?.(ss), ss.drawCallCount = Ts, ss._gpuTimerResolve?.()
      } finally {
        ss._currentEncoder = void 0
      }
    }
  },
  54504: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      f: () => Ds,
      i: () => Ts
    });
    var Ts = globalThis.GPUTextureUsage,
      ws = globalThis.GPUBufferUsage,
      Ds = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  54558: (ss, Qs, fs) => {
    function Ts(ss) {
      ws(ss.splice(0))
    }

    function ws(ss) {
      for (const fs of ss) try {
        fs()
      } catch (Qs) {
        console.error("GPU resource retirement failed.", Qs)
      }
    }

    function Ds(ss, Qs) {
      ss._flushGpuRetirements ??= Ks, (ss._retirements ??= []).push(Qs)
    }

    function Ks(ss) {
      const Qs = ss._retirements;
      if (!Qs) return;
      ss._retirements = null;
      const fs = ss._retiring ??= new Set;
      fs.add(Qs), queueMicrotask((() => {
        ss._device.queue.onSubmittedWorkDone().then((() => {
          fs.delete(Qs), Ts(Qs)
        })).catch((() => {}))
      }))
    }

    function ls(ss) {
      const Qs = ss._retirements,
        fs = ss._retiring;
      ss._retirements = null, ss._retiring = null, Qs && Ts(Qs), fs?.forEach(Ts)
    }
    fs.d(Qs, {
      b: () => ls,
      e: () => Ds
    })
  },
  54545: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      f: () => Ks,
      j: () => ls
    });
    var Ts = fs(54504);

    function ws(ss) {
      const Qs = ss.size;
      return "canvas" in Qs ? Qs.canvas : Qs
    }

    function Ds(ss) {
      return {
        _descriptor: ss,
        _resolveSize: ws,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Ks(ss, Qs) {
      if (ss._eager) return void ss._syncEager?.(Qs);
      ls(ss);
      const fs = ss._descriptor,
        {
          width: Ds,
          height: Ks
        } = (ss._resolveSize ?? ws)(fs);
      ss._width = Ds, ss._height = Ks;
      const Fs = Qs._device;
      fs.format && (ss._colorTexture = Fs.createTexture({
        label: fs.lbl,
        size: {
          width: Ds,
          height: Ks
        },
        format: fs.format,
        sampleCount: fs.samples,
        usage: Ts.i.RENDER_ATTACHMENT | Ts.i.TEXTURE_BINDING | Ts.i.COPY_SRC | Ts.i.COPY_DST
      }), ss._colorView = ss._colorTexture.createView()), fs.dFormat && (ss._depthTexture = Fs.createTexture({
        label: fs.lbl,
        size: {
          width: Ds,
          height: Ks
        },
        format: fs.dFormat,
        sampleCount: fs.samples,
        usage: Ts.i.RENDER_ATTACHMENT | Ts.i.TEXTURE_BINDING
      }), ss._depthView = ss._depthTexture.createView())
    }

    function ls(ss) {
      if (!ss || ss._eager && !ss._disposeAttachments) return;
      const Qs = ss._colorTexture,
        fs = ss._depthTexture;
      if (ss._colorTexture = ss._depthTexture = null, ss._colorView = ss._depthView = null, ss._width = ss._height = 0, ss._disposeAttachments) ss._disposeAttachments(Qs, fs);
      else try {
        Qs?.destroy()
      } finally {
        !1 !== ss._ownsDepthTexture && fs?.destroy()
      }
    }
  },
  54566: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      h: () => ws,
      k: () => Ds
    });
    var Ts = Float32Array,
      ws = Float64Array,
      Ds = Uint32Array
  },
  54572: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    var Ts = 16
  },
  54500: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = null;

    function ws(ss) {
      for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), ws = 1; ws < Qs; ws++) fs[ws - 1] = arguments[ws];
      const Ds = new Error(Ts?.(ss, fs) ?? `#${ss}`);
      throw Ds.lite = fs, Ds
    }
  },
  54526: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(54513);

    function ws(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const fs = Qs.compare,
        ws = Qs.lodMinClamp ?? 0,
        Ds = Qs.lodMaxClamp ?? 32,
        Ks = void 0 !== fs || 0 !== ws || 32 !== Ds ? `${fs??""}:${ws}:${Ds}` : "";
      return (0, Ts.e)(ss, Qs, Ks)
    }
  },
  54510: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = null;

    function ws(ss) {
      const Qs = Ts ??= new WeakMap;
      Qs.set(ss, (Qs.get(ss) ?? 0) + 1)
    }

    function Ds(ss) {
      ws(ss.texture)
    }
  },
  54513: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls
    });
    var Ts = null,
      ws = "nearest",
      Ds = "clamp-to-edge",
      Ks = {
        minFilter: ws,
        magFilter: ws,
        mipmapFilter: ws,
        addressModeU: Ds,
        addressModeV: Ds,
        addressModeW: Ds,
        maxAnisotropy: 1
      };

    function ls(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const ws = ss._device,
        Ds = Ts ??= new WeakMap;
      let ls = Ds.get(ws);
      ls || Ds.set(ws, ls = new Map);
      let Fs = fs;
      for (const Ts in Ks) {
        const ss = Ts;
        Fs += `:${Qs[ss]??Ks[ss]}`
      }
      let vs = ls.get(Fs);
      return vs || ls.set(Fs, vs = ws.createSampler(Qs)), vs
    }
  },
  54564: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ms,
      d: () => Es
    });
    var Ts = fs(54545),
      ws = fs(54543);

    function Ds(ss, Qs) {
      Qs._passes.length = 0, ss._currentProcessedTask = Qs;
      try {
        Qs.record()
      } finally {
        ss._currentProcessedTask = null
      }
    }
    var Ks = fs(54566);

    function ls(ss) {
      const Qs = ss.worldMatrixVersion;
      if (ss._viewVer === Qs) return ss._viewCache;
      const fs = ss._viewCache,
        Ts = ss.worldMatrix,
        ws = ss._useFloatingOrigin,
        Ds = ws ? 0 : Ts[12],
        Ks = ws ? 0 : Ts[13],
        ls = ws ? 0 : Ts[14];
      return fs[0] = Ts[0], fs[1] = Ts[4], fs[2] = Ts[8], fs[3] = 0, fs[4] = Ts[1], fs[5] = Ts[5], fs[6] = Ts[9], fs[7] = 0, fs[8] = Ts[2], fs[9] = Ts[6], fs[10] = Ts[10], fs[11] = 0, fs[12] = -(Ts[0] * Ds + Ts[1] * Ks + Ts[2] * ls), fs[13] = -(Ts[4] * Ds + Ts[5] * Ks + Ts[6] * ls), fs[14] = -(Ts[8] * Ds + Ts[9] * Ks + Ts[10] * ls), fs[15] = 1, ss._viewVer = Qs, fs
    }
    var Fs = null;

    function vs(ss) {
      return ss._projFov === ss.fov && ss._projNear === ss.nearPlane && ss._projFar === ss.farPlane || (ss._projFov = ss.fov, ss._projNear = ss.nearPlane, ss._projFar = ss.farPlane, ss._projRev = (ss._projRev ?? 0) + 1), ss.worldMatrixVersion + (ss._projRev ?? 0)
    }

    function Us(ss, Qs) {
      const fs = vs(ss);
      if (ss._projVer === fs && ss._projAspect === Qs) return ss._projCache;
      const Ts = ss._projCache;
      return null !== Fs && ss.ortho ? Fs(ss, Qs, Ts) : function(ss, Qs, fs, Ts, ws) {
        const Ds = 1 / Math.tan(.5 * Qs),
          Ks = ws - Ts;
        ss[0] = Ds / fs, ss[5] = Ds, ss[10] = -Ts / Ks, ss[11] = 1, ss[14] = ws * Ts / Ks
      }(Ts, ss.fov, Qs, ss.nearPlane, ss.farPlane), ss._projVer = fs, ss._projAspect = Qs, Ts
    }
    var Hs = fs(54504);

    function as(ss, Qs, fs) {
      return ss._device.createBuffer({
        label: fs,
        size: (Ts = Qs, ws = 16, Math.ceil(Ts / ws) * ws),
        usage: Hs.c.UNIFORM | Hs.c.COPY_DST
      });
      var Ts, ws
    }
    var Bs = fs(54558),
      Os = null;

    function As(ss) {
      const Qs = ss._device,
        fs = Os ??= new WeakMap;
      let Ts = fs.get(Qs);
      return Ts || (Ts = Qs.createBindGroupLayout({
        label: "qA",
        entries: [{
          binding: 0,
          visibility: Hs.f.VERTEX | Hs.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Hs.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), fs.set(Qs, Ts)), Ts
    }

    function Ms(ss, Qs, fs) {
      const Ts = ss._device,
        ws = as(ss, Qs.byteLength, fs);
      try {
        Ts.queue.writeBuffer(ws, 0, Qs.buffer, Qs.byteOffset, Qs.byteLength)
      } catch (Ds) {
        throw ws.destroy(), Ds
      }
      return ws
    }
    var ys = fs(54572),
      es = new Ks.k(1),
      ns = new Ks.d(es.buffer);

    function Ns(ss) {
      let Qs = 0;
      for (const fs of ss) Qs += fs._lightVersion ?? 0;
      return Qs
    }

    function cs(ss, Qs) {
      ss.fill(0);
      let fs = 0;
      for (const Ts of Qs) {
        if (fs >= ys.c) break;
        Ts._writeLightUbo && (Ts._writeLightUbo(ss, 4 + 16 * fs), fs++)
      }
      es[0] = fs, ss[0] = ns[0]
    }

    function Gs(ss, Qs) {
      let fs = Qs._lightGpuState;
      const Ts = 16 + 16 * ys.c * 4;
      if (fs && fs._byteSize === Ts) return fs;
      const ws = !fs;
      fs?._buffer.destroy();
      const Ds = new Ks.d(Ts / 4);
      return cs(Ds, Qs.lights), ss._applyLightFoOffset?.(Ds, Qs), fs = {
        _buffer: Ms(ss, Ds),
        _scratch: Ds,
        rW: Ns(Qs.lights) + (ss._lightFoVersion?.(Qs) ?? 0),
        _listVersion: Qs._lightListVersion ?? 0,
        _lightCount: Qs.lights.length,
        _byteSize: Ts
      }, Qs._lightGpuState = fs, ws && Qs._disposables.push((() => {
        Qs._lightGpuState?._buffer.destroy(), Qs._lightGpuState = void 0
      })), fs
    }

    function Cs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const ws = Qs;
      if (0 === Ts && 16 === ws.length) return void ss.set(ws, fs);
      const Ds = Ts,
        Ks = fs;
      ss[Ks + 0] = ws[Ds + 0], ss[Ks + 1] = ws[Ds + 1], ss[Ks + 2] = ws[Ds + 2], ss[Ks + 3] = ws[Ds + 3], ss[Ks + 4] = ws[Ds + 4], ss[Ks + 5] = ws[Ds + 5], ss[Ks + 6] = ws[Ds + 6], ss[Ks + 7] = ws[Ds + 7], ss[Ks + 8] = ws[Ds + 8], ss[Ks + 9] = ws[Ds + 9], ss[Ks + 10] = ws[Ds + 10], ss[Ks + 11] = ws[Ds + 11], ss[Ks + 12] = ws[Ds + 12], ss[Ks + 13] = ws[Ds + 13], ss[Ks + 14] = ws[Ds + 14], ss[Ks + 15] = ws[Ds + 15]
    }

    function ks(ss, Qs, fs, Ts, ws) {
      ss.fill(0);
      const Ds = function(ss, Qs) {
          const fs = vs(ss);
          if (ss._vpVer === fs && ss._vpAspect === Qs) return ss._vpCache;
          const Ts = ss._vpCache;
          return function(ss, Qs, fs, Ts, ws, Ds) {
            const Ks = fs[Ts],
              ls = fs[Ts + 1],
              Fs = fs[Ts + 2],
              vs = fs[Ts + 3],
              Us = fs[Ts + 4],
              Hs = fs[Ts + 5],
              as = fs[Ts + 6],
              Bs = fs[Ts + 7],
              Os = fs[Ts + 8],
              As = fs[Ts + 9],
              Ms = fs[Ts + 10],
              ys = fs[Ts + 11],
              es = fs[Ts + 12],
              ns = fs[Ts + 13],
              Ns = fs[Ts + 14],
              cs = fs[Ts + 15];
            let Gs = ws[Ds],
              Cs = ws[Ds + 1],
              ks = ws[Ds + 2],
              hs = ws[Ds + 3];
            ss[Qs] = Ks * Gs + Us * Cs + Os * ks + es * hs, ss[Qs + 1] = ls * Gs + Hs * Cs + As * ks + ns * hs, ss[Qs + 2] = Fs * Gs + as * Cs + Ms * ks + Ns * hs, ss[Qs + 3] = vs * Gs + Bs * Cs + ys * ks + cs * hs, Gs = ws[Ds + 4], Cs = ws[Ds + 5], ks = ws[Ds + 6], hs = ws[Ds + 7], ss[Qs + 4] = Ks * Gs + Us * Cs + Os * ks + es * hs, ss[Qs + 5] = ls * Gs + Hs * Cs + As * ks + ns * hs, ss[Qs + 6] = Fs * Gs + as * Cs + Ms * ks + Ns * hs, ss[Qs + 7] = vs * Gs + Bs * Cs + ys * ks + cs * hs, Gs = ws[Ds + 8], Cs = ws[Ds + 9], ks = ws[Ds + 10], hs = ws[Ds + 11], ss[Qs + 8] = Ks * Gs + Us * Cs + Os * ks + es * hs, ss[Qs + 9] = ls * Gs + Hs * Cs + As * ks + ns * hs, ss[Qs + 10] = Fs * Gs + as * Cs + Ms * ks + Ns * hs, ss[Qs + 11] = vs * Gs + Bs * Cs + ys * ks + cs * hs, Gs = ws[Ds + 12], Cs = ws[Ds + 13], ks = ws[Ds + 14], hs = ws[Ds + 15], ss[Qs + 12] = Ks * Gs + Us * Cs + Os * ks + es * hs, ss[Qs + 13] = ls * Gs + Hs * Cs + As * ks + ns * hs, ss[Qs + 14] = Fs * Gs + as * Cs + Ms * ks + Ns * hs, ss[Qs + 15] = vs * Gs + Bs * Cs + ys * ks + cs * hs
          }(Ts, 0, Us(ss, Qs), 0, ls(ss), 0), ss._vpVer = fs, ss._vpAspect = Qs, Ts
        }(Ts, ws),
        Ks = ls(Ts),
        Fs = Ts.worldMatrix;
      Cs(ss, Ds, 0), Cs(ss, Ks, 16), Qs.useFloatingOrigin ? (ss[32] = 0, ss[33] = 0, ss[34] = 0) : (ss[32] = Fs[12], ss[33] = Fs[13], ss[34] = Fs[14]), ss[87] = Qs.canvas.width;
      const Hs = fs.imageProcessing;
      ss[76] = Hs.exposure, ss[77] = Hs.contrast, ss[78] = fs._envTextures?.lodGenerationScale ?? .8, ss[79] = +Hs.toneMappingEnabled, ss[37] = Qs.canvas.height
    }

    function hs(ss, Qs) {
      return {
        _renderables: ss,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: Qs
      }
    }

    function Zs(ss, Qs, fs) {
      ss.clr ??= !0;
      const ws = ss.rt._descriptor,
        Ds = ss.depth?._descriptor,
        Fs = {
          _colorFormat: ws.format,
          _depthStencilFormat: Ds?.dFormat ?? ws.dFormat,
          _depthCompare: ws.depthCompare ?? Ds?.depthCompare,
          _sampleCount: ws.samples
        },
        Us = {
          loadOp: "clear",
          storeOp: "store"
        },
        Hs = {
          ...hs([], -1),
          name: ss.name,
          _config: ss,
          _ownsTargets: !ss.sharedRt,
          engine: Qs,
          qA: fs,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [Us]
          },
          _colorAttachment: Us,
          _sceneUBO: as(Qs, 368),
          _suData: new Ks.d(92),
          _sceneUboCacheKey: [],
          _targetSignature: Fs,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Hs._disposed) throw new Error("RenderTask has been disposed.");
            Hs._recordExplicit ? Hs._recordExplicit(Hs, !0) : ts(Hs, !1 !== ss.autoMirror ? fs._renderables.slice() : Hs._renderables, !0)
          },
          execute: () => function(ss, Qs, fs) {
            if (!1 === ss.enabled) return 0;
            const Ts = ss.qA;
            ! function(ss, Qs, fs) {
              const Ts = ss.qA;
              !1 !== ss._config.autoMirror && ss._lastVersion !== Ts._renderableVersion && ts(ss, Ts._renderables.slice());
              us(ss, Qs);
              const ws = ss._updateContext,
                Ds = ss._config.cam ?? Ts.camera;
              fs._colorFormat && (ss._config._skipClusteredLights || Ts._clusteredLightUpdater?.(Ds, ws.targetWidth, ws.targetHeight), function(ss, Qs) {
                const fs = Gs(ss, Qs),
                  Ts = Ns(Qs.lights) + (ss._lightFoVersion?.(Qs) ?? 0),
                  ws = Qs._lightListVersion ?? 0;
                Ts === fs.rW && ws === fs._listVersion && Qs.lights.length === fs._lightCount || (fs.rW = Ts, fs._listVersion = ws, fs._lightCount = Qs.lights.length, cs(fs._scratch, Qs.lights), ss._applyLightFoOffset?.(fs._scratch, Qs), ss._device.queue.writeBuffer(fs._buffer, 0, fs._scratch)), fs._buffer
              }(Qs, Ts));
              (function(ss, Qs, fs, Ts) {
                if (!Ts) return;
                const ws = Ts.viewport,
                  Ds = ss._config.rt,
                  Ks = (ss._config.cs ? Qs.canvas.width / Qs.canvas.height : Ds._width / Ds._height) * (ws ? ws.width / ws.height : 1),
                  ls = fs.fog,
                  Fs = fs.imageProcessing,
                  Us = vs(Ts),
                  Hs = fs._envTextures,
                  as = ss._sceneUboCacheKey;
                if (as[0] === Ts && as[1] === ls && as[2] === Us && as[3] === Ks && as[4] === Fs.exposure && as[5] === Fs.contrast && as[6] === Hs) return;
                as[0] = Ts, as[1] = ls, as[2] = Us, as[3] = Ks, as[4] = Fs.exposure, as[5] = Fs.contrast, as[6] = Hs;
                const Bs = ss._suData;
                ks(Bs, Qs, fs, Ts, Ks);
                const Os = fs._sceneUboContributors;
                if (Os)
                  for (const vs of Os) vs(Bs, fs);
                Qs._device.queue.writeBuffer(ss._sceneUBO, 0, Bs)
              })(ss, Qs, Ts, Ds), ws.Tss = Ds, ss._batchState?._reset(), Is(ss._opaqueBindings, ws), Is(ss._directBindings, ws), Is(ss._transparentBindings, ws), ss._batchState?._flush(Qs),
                function(ss, Qs) {
                  const fs = ss._transparentBindings;
                  if (fs.length <= 1 || !Qs) return;
                  const Ts = ls(Qs);
                  for (const ws of fs) {
                    const ss = ws.renderable._worldCenter;
                    ws._sortDistance = ss ? ss[0] * Ts[2] + ss[1] * Ts[6] + ss[2] * Ts[10] + Ts[14] : 0
                  }
                  fs.sort(Ls)
                }(ss, Ds)
            }(ss, Qs, fs);
            const ws = ss._colorAttachment,
              Ds = ss._config;
            Ds.rt._colorView && (Ds.rt === Ts.surface.scRT && (ws.view = Ds.rt._colorView), ws.resolveTarget = Ds.rst?._colorView ?? void 0, ws.clearValue = Ds.clrColor ?? Ts.clearColor, ws.loadOp = Ds.clr ? "clear" : "load");
            if (ss._executeWithTransmission) return ss._executeWithTransmission(fs._sampleCount);
            const Ks = Qs._currentEncoder.beginRenderPass(ss._renderPassDescriptor),
              Fs = rs(ss, Ks);
            return Ks.end(), Fs
          }(Hs, Qs, Fs),
          dispose() {
            if (Hs._disposed) return;
            Hs._disposed = !0;
            const Qs = Hs._pendingMeshes;
            Qs && (Qs.length = 0);
            for (const ss of Hs._renderables) Hs._retireRenderable?.(Hs.engine, ss);
            Hs._passes.length = Hs._opaqueBindings.length = Hs._directBindings.length = 0, Hs._transparentBindings.length = Hs._renderables.length = Hs._ob.length = 0, Hs._ownsTargets && ((0, Ts.j)(ss.rt), (0, Ts.j)(ss.rst)), ss.depth?._eager || (0, Ts.j)(ss.depth);
            const fs = Hs._sceneUBO;
            (0, Bs.e)(Hs.engine, (() => fs.destroy())), Hs._batchState?._release(Hs.engine), Hs._batchState = void 0
          }
        };
      return Hs
    }

    function Ls(ss, Qs) {
      return Qs._sortDistance - ss._sortDistance || ss.renderable.order - Qs.renderable.order
    }

    function ds(ss, Qs) {
      return ss.renderable.order - Qs.renderable.order
    }

    function ts(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss._renderables,
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ws = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Ds = arguments.length > 4 ? arguments[4] : void 0;
      const Ks = ss._config,
        ls = Ks.rt,
        Fs = ss._batchState,
        vs = hs(Qs, ss.qA._renderableVersion);
      if (fs) {
        const Qs = (Qs, fs) => {
          Qs && (fs || ss._ownsTargets || Qs._eager) && (0, Ts.f)(Qs, ss.engine)
        };
        Qs(ls), ls._descriptor.samples > 1 && Qs(Ks.rst), Qs(Ks.depth, !0)
      }
      const {
        _opaqueBindings: Us,
        _directBindings: Hs,
        _transparentBindings: as
      } = vs;
      try {
        for (const fs of Qs) {
          const Qs = fs.bind(ss.engine, ss._targetSignature);
          vs._batchState = ss._targetSignature._collectBatches?.(vs._batchState, Qs), fs.isTransparent || fs._transmissive ? as.push(Qs) : fs._direct ? Hs.push(Qs) : Us.push(Qs)
        }
        Us.sort(ds), Hs.sort(ds), fs && us(ss, ss.engine, !1)
      } catch (Bs) {
        throw vs._batchState?._release(void 0, Ds ?? [Fs]), Bs
      }
      return fs && (! function(ss, Qs) {
        const fs = ss._config,
          Ts = ss._colorAttachment;
        Ts.view = Qs._colorView, ss._renderPassDescriptor.colorAttachments = Qs._colorView ? [Ts] : [];
        const ws = fs.depth ?? Qs,
          Ds = ws._depthView;
        let Ks;
        if (Ds) {
          const ss = ws._descriptor,
            Qs = (fs.depth ? ws._eager : !1 === fs.depthClear) ? "load" : "clear";
          Ks = {
            view: Ds,
            depthClearValue: ss.depthClearValue ?? 0,
            depthLoadOp: Qs,
            depthStoreOp: "store"
          }, ss.dFormat?.includes("stencil") && (Ks.stencilClearValue = 0, Ks.stencilLoadOp = Qs, Ks.stencilStoreOp = "store")
        }
        ss._renderPassDescriptor.depthStencilAttachment = Ks
      }(ss, ls), ss._updateContext.targetWidth = ls._width, ss._updateContext.targetHeight = ls._height), ws && (Object.assign(ss, vs), Fs?._release(ss.engine, [vs._batchState])), vs
    }

    function rs(ss, Qs) {
      const fs = ss.engine,
        Ts = ss._config,
        Ds = Ts.rt,
        Ks = ss.qA,
        ls = ss._opaqueBindings,
        Fs = ss._ob,
        vs = ss._sceneBG;
      if (function(ss, Qs, fs, Ts) {
          const ws = Qs?.viewport;
          if (!ws) return;
          const Ds = Math.floor(ws.x * fs),
            Ks = Math.floor((1 - ws.y - ws.height) * Ts),
            ls = Math.ceil((ws.x + ws.width) * fs) - Ds,
            Fs = Math.ceil((1 - ws.y) * Ts) - Ks;
          ss.setViewport(Ds, Ks, ls, Fs, 0, 1), ss.setScissorRect(Ds, Ks, ls, Fs)
        }(Qs, Ts.cam ?? Ks.camera, Ds._width, Ds._height), Qs.setBindGroup(0, vs), ss._lastVis !== ws.d || !Fs.length) {
        const Qs = Ds._descriptor,
          Ts = fs._device.createRenderBundleEncoder({
            colorFormats: Qs.format ? [Qs.format] : [],
            depthStencilFormat: ss._targetSignature._depthStencilFormat,
            sampleCount: Qs.samples
          });
        Ts.setBindGroup(0, vs), ps(Ts, ls, fs), Fs[0] = Ts.finish(), ss._lastVis = ws.d
      }
      let Us = ls.length;
      return Qs.executeBundles(Fs), Qs.setBindGroup(0, vs), Us += ps(Qs, ss._directBindings, fs), Us += ps(Qs, ss._transparentBindings, fs), Us
    }

    function us(ss, Qs) {
      let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Ts = Gs(Qs, ss.qA)._buffer;
      if (Ts === ss._lightsUBO) return;
      const ws = Qs._device.createBindGroup({
        layout: As(Qs),
        entries: [{
          binding: 0,
          resource: {
            buffer: ss._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: Ts
          }
        }]
      });
      ss._lightsUBO = Ts, ss._sceneBG = ws, fs && (ss._ob = [])
    }

    function Is(ss, Qs) {
      for (const fs of ss) fs.update?.(Qs)
    }

    function ps(ss, Qs, fs) {
      let Ts = null,
        ws = 0;
      for (const Ds of Qs) {
        const Qs = Ds.renderable.mesh;
        Qs && !1 === Qs.visible || (Ds.pipeline !== Ts && (ss.setPipeline(Ds.pipeline), Ts = Ds.pipeline), ws += Ds.draw(ss, fs))
      }
      return ws
    }

    function xs(ss) {
      const Qs = ss._materialSwapQueue;
      if (!Qs[0] || ss._runtimeBuilds?.w) return;
      let Ts, ws, Ds;
      const Ks = ss._renderables;
      for (const fs of Qs) {
        const Qs = fs.material;
        if (!Qs) continue;
        const ls = fs._runtimeThinBuild;
        if (ls) {
          ws = ls(ss, fs, ws);
          continue
        }
        const Fs = ss._groups.get(Qs._buildGroup),
          vs = Fs?.r;
        if (!vs) {
          (Ds ??= []).push(fs);
          continue
        }
        if (Fs._w?.(fs)) {
          (Ds ??= []).push([fs, Qs]);
          continue
        }
        const Us = ss._meshDisposables.get(fs);
        Us && (ss._meshDisposables.delete(fs), (0, Bs.e)(ss.surface.engine, (() => Us.forEach((ss => ss())))));
        const Hs = Fs.o;
        let as;
        for (let ss = Ks.length; ss--;) Ks[ss].mesh === fs && (as = Ks.splice(ss, 1)[0]);
        Qs._csmGen = -~Qs._csmGen;
        const Os = vs(ss, fs);
        if (Hs) {
          const ss = Hs.indexOf(as);
          ss < 0 ? Hs.push(Os) : Hs[ss] = Os
        }
        Ts = Ks.push(Os)
      }
      if (Ts && (Ks.sort(((ss, Qs) => ss.order - Qs.order)), ss._renderableVersion++, ss._materialEpoch++), Qs.length = 0, !Ds) return ws;
      const ls = Ds;
      return fs.e(686).then((() => fs(65265))).then((Qs => {
        let {
          C: fs
        } = Qs;
        return fs(ss, ls, ws)
      }), (Qs => {
        const fs = ss._runtimeBuilds;
        fs ? fs._x(Qs) : console.error(Qs)
      }))
    }
    var qs = null;

    function ms(ss, Qs) {
      const fs = ss.engine,
        ws = {
          _kind: "qA",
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
            fs.useFloatingOrigin && ws.camera && !ws.camera._useFloatingOrigin && (ws.camera._useFloatingOrigin = !0, ws.camera._viewVer = -1, ws.camera._vpVer = -1);
            const ss = ws.fixedDeltaMs > 0 ? ws.fixedDeltaMs : fs._currentDelta,
              Qs = fs._currentEncoder;
            let Ts = 0;
            for (const fs of ws._beforeRender) fs(ss);
            ws._materialSwapQueue.length && xs(ws);
            for (const Ds of ws._prePasses) Ts += Ds.execute(Qs, fs);
            for (const Ds of ws._uniformUpdaters) Ds.update(fs);
            ws._drawCallsPre = Ts
          },
          _record: () => ws._frameGraph.execute(),
          _resize() {
            ws._frameGraph.build()
          }
        },
        Ks = function() {
          const ss = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let Qs = 0; Qs < ss._tasks.length; Qs++) Ds(ss, ss._tasks[Qs]);
              for (const Qs of ss._tasks)
                for (const ss of Qs._passes) ss._initialize()
            },
            execute() {
              let Qs = 0;
              for (const fs of ss._tasks)
                if (!1 !== fs.executionEnabled)
                  if (fs.execute) Qs += fs.execute();
                  else
                    for (const ss of fs._passes) Qs += ss._execute();
              return Qs
            },
            dispose() {
              for (const Qs of ss._tasks) Qs.dispose();
              ss._tasks.length = 0, ss._currentProcessedTask = null
            }
          };
          return ss
        }();
      if (ws._frameGraph = Ks, !1 !== Qs?.defaultRenderTask) {
        const Qs = ss.msaaSamples > 1,
          Ds = Qs ? (0, Ts.d)({
            lbl: "scene-color",
            format: ss.format,
            dFormat: "depth24plus-stencil8",
            samples: ss.msaaSamples,
            size: ss
          }) : ss.scRT,
          ls = Qs ? void 0 : (0, Ts.d)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: ss
          });
        ! function(ss, Qs) {
          ss._tasks.push(Qs)
        }(Ks, Zs({
          name: "qA",
          rt: Ds,
          rst: Qs ? ss.scRT : void 0,
          depth: ls
        }, fs, ws))
      }
      return ws._disposables.push((() => Ks.dispose())), ws
    }
    async function is(ss) {
      const Qs = ss;
      for (Qs._built || (Qs._materialSwapQueue.length = 0); Qs._deferredBuilders.length;) {
        const ss = Qs._deferredBuilders.splice(0);
        await Promise.all(ss.map((ss => ss())))
      }
      await xs(Qs), qs?.get(Qs)?.() || (Qs._runtimeBuilds?._e(), Qs._renderableVersion++, Qs._built = !0), await (Qs._rebuildHook?.(Qs))
    }
    var Vs = null;
    async function Es(ss) {
      const Qs = ss,
        Ts = Qs.surface;
      (0, ws.k)(Ts, Qs) || (await is(ss), Qs._renderables.sort(zs), await Promise.all(Qs._frameGraph._tasks.map((ss => ss._preload?.()))), Vs && await Vs(Qs), Qs._frameGraph.build(), Ts._renderingContexts[0] && (await fs.e(684).then((() => fs(65257)))).configureSwapchainOverlayScene(Ts, Qs), qs?.get(Qs)?.() || (0, ws.l)(Ts, Qs))
    }
    var zs = (ss, Qs) => ss.order - Qs.order
  },
  54535: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vs,
      e: () => Us
    });
    var Ts = fs(54500),
      ws = fs(54504),
      Ds = fs(54510),
      Ks = fs(54513),
      ls = fs(54517),
      Fs = fs(54520);

    function vs(ss, Qs, fs) {
      let ls = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (Qs < 1 || fs < 1) && (0, Ts.c)(676, Qs, fs);
      const vs = ss._device,
        Us = ls.mipMaps ?? !1,
        Hs = ls.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        as = Us ? (0, Fs.b)(Qs, fs) : 1,
        Bs = vs.createTexture({
          size: {
            width: Qs,
            height: fs
          },
          format: Hs,
          mipLevelCount: as,
          usage: ws.i.TEXTURE_BINDING | ws.i.COPY_DST | ws.i.RENDER_ATTACHMENT
        }),
        Os = {
          addressModeU: ls.addressModeU ?? "clamp-to-edge",
          addressModeV: ls.addressModeV ?? "clamp-to-edge",
          minFilter: ls.minFilter ?? "linear",
          magFilter: ls.magFilter ?? "linear",
          mipmapFilter: Us ? "linear" : "nearest"
        },
        As = (0, Ks.e)(ss, Os),
        Ms = {
          texture: Bs,
          view: Bs.createView(),
          sampler: As,
          width: Qs,
          height: fs
        };
      return (0, Ds.b)(Ms), ss._dlr && ss._dlr.t(Ms, {
        kind: "dynamic",
        width: Qs,
        height: fs,
        format: Hs,
        levels: as,
        samplerDesc: Os,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Ms
    }

    function Us(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ws = Ts.invertY ?? !0,
        Ds = Ts.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: fs,
        flipY: ws
      }, {
        texture: Qs.texture,
        premultipliedAlpha: Ds
      }, [Qs.width, Qs.height]);
      const Ks = Qs._recoverySource;
      Ks && "dynamic" === Ks.kind && (Ks.source = fs, Ks.flipY = ws, Ks.premultipliedAlpha = Ds), Qs.texture.mipLevelCount > 1 && (0, ls.generateMipmaps)(ss, Qs.texture)
    }
  },
  54532: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs
    });
    var Ts = fs(54500),
      ws = fs(54504),
      Ds = fs(54510),
      Ks = fs(54513),
      ls = fs(54520);
    async function Fs(ss, Qs) {
      let Fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [vs, Us] = function(ss) {
        const Qs = ss,
          fs = [
            [Qs.displayWidth, Qs.displayHeight],
            [Qs.videoWidth, Qs.videoHeight],
            [Qs.naturalWidth, Qs.naturalHeight],
            [Qs.width, Qs.height]
          ];
        for (const [Ts, ws] of fs)
          if (void 0 !== Ts && void 0 !== ws && Number.isInteger(Ts) && Number.isInteger(ws) && Ts > 0 && ws > 0) return [Ts, ws];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(Qs), [Hs, as] = function(ss, Qs, fs) {
        if (void 0 === fs) return [ss, Qs];
        if (!Number.isInteger(fs) || fs < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${fs})`);
        if (Math.max(ss, Qs) <= fs) return [ss, Qs];
        const Ts = fs / Math.max(ss, Qs);
        return ss >= Qs ? [fs, Math.max(1, Math.round(Qs * Ts))] : [Math.max(1, Math.round(ss * Ts)), fs]
      }(vs, Us, Fs.maxDimension), Bs = Fs.mipMaps ?? !0, Os = Fs.premultiplyAlpha ?? !1;
      let As = Qs,
        Ms = null;
      const ys = {
        texture: null
      };
      try {
        Hs === vs && as === Us || (Ms = await createImageBitmap(Qs, {
          resizeWidth: Hs,
          resizeHeight: as,
          resizeQuality: "high",
          premultiplyAlpha: Os ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), As = Ms);
        const es = ss._device,
          ns = Fs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          Ns = Bs ? (0, ls.b)(Hs, as) : 1,
          cs = Ns > 1 ? (await Promise.resolve().then((() => fs(54517)))).generateMipmaps : null,
          Gs = {
            addressModeU: Fs.addressModeU ?? "repeat",
            addressModeV: Fs.addressModeV ?? "repeat",
            minFilter: Fs.minFilter ?? "linear",
            magFilter: Fs.magFilter ?? "linear",
            mipmapFilter: Bs ? "linear" : "nearest"
          };
        Gs.maxAnisotropy = "linear" === Gs.minFilter && "linear" === Gs.magFilter && "linear" === Gs.mipmapFilter ? 4 : 1;
        const Cs = Fs.invertY ?? !0,
          ks = async Qs => {
            let fs;
            es.pushErrorScope("validation"), es.pushErrorScope("out-of-memory");
            let Ds = null;
            try {
              const fs = ys.texture = es.createTexture({
                size: {
                  width: Hs,
                  height: as
                },
                format: ns,
                mipLevelCount: Ns,
                usage: ws.i.TEXTURE_BINDING | ws.i.COPY_DST | ws.i.RENDER_ATTACHMENT
              });
              es.queue.copyExternalImageToTexture({
                source: Qs,
                flipY: Cs
              }, {
                texture: fs,
                premultipliedAlpha: Os
              }, {
                width: Hs,
                height: as
              }), cs && cs(ss, fs), Ds = (0, Ks.e)(ss, Gs)
            } catch (Bs) {
              fs = Bs
            }
            const [ls, Fs] = await Promise.all([es.popErrorScope(), es.popErrorScope()]);
            if (fs) throw fs;
            const vs = Fs ?? ls;
            if (vs) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${vs.message}`, {
              cause: vs
            });
            const Us = ys.texture;
            return Us && Ds || (0, Ts.c)(677), {
              texture: Us,
              view: Us.createView(),
              sampler: Ds,
              width: Hs,
              height: as
            }
          }, hs = await (ss._dlr?.x(As, Hs, as, ns, Ns, Gs, Cs, Os, ks)) ?? await ks(As);
        return (0, Ds.b)(hs), hs
      } catch (es) {
        throw ys.texture?.destroy(), es
      } finally {
        Ms?.close()
      }
    }
  },
  54517: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      generateMipmaps: () => Bs,
      recordMipmaps: () => Os
    });
    var Ts = fs(54504),
      ws = fs(54513),
      Ds = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Ks = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      ls = null,
      Fs = null,
      vs = null,
      Us = null,
      Hs = null;

    function as(ss) {
      const Qs = ss._device;
      Qs !== Hs && (ls?.clear(), ls = null, Fs = null, vs = null, Us = null, Hs = null, Hs = Qs), Fs ??= Qs.createShaderModule({
        code: Ks
      }), vs ??= function(ss) {
        return (0, ws.e)(ss, Ds)
      }(ss), Us ??= Qs.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: Ts.f.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: Ts.f.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function Bs(ss, Qs, fs) {
      const Ts = ss._device,
        ws = Ts.createCommandEncoder();
      Os(ss, Qs, ws, fs), Ts.queue.submit([ws.finish()])
    }

    function Os(ss, Qs, fs, Ts) {
      if (Qs.mipLevelCount <= 1) return;
      const ws = ss._device,
        Ds = function(ss, Qs) {
          const fs = ss._device;
          as(ss), ls ??= new Map;
          let Ts = ls.get(Qs);
          return Ts || (Ts = fs.createRenderPipeline({
            layout: fs.createPipelineLayout({
              bindGroupLayouts: [Us]
            }),
            vertex: {
              module: Fs,
              entryPoint: "vs"
            },
            fragment: {
              module: Fs,
              entryPoint: "fs",
              targets: [{
                format: Qs
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), ls.set(Qs, Ts)), Ts
        }(ss, Qs.format),
        Ks = null != Ts ? {
          dimension: "2d",
          baseArrayLayer: Ts,
          arrayLayerCount: 1
        } : {};
      for (let ls = 1; ls < Qs.mipLevelCount; ls++) {
        const ss = Qs.createView({
            baseMipLevel: ls - 1,
            mipLevelCount: 1,
            ...Ks
          }),
          Ts = Qs.createView({
            baseMipLevel: ls,
            mipLevelCount: 1,
            ...Ks
          }),
          Fs = ws.createBindGroup({
            layout: Us,
            entries: [{
              binding: 0,
              resource: ss
            }, {
              binding: 1,
              resource: vs
            }]
          }),
          Hs = fs.beginRenderPass({
            colorAttachments: [{
              view: Ts,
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
        Hs.setPipeline(Ds), Hs.setBindGroup(0, Fs), Hs.draw(3), Hs.end()
      }
    }
  },
  54520: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return Math.floor(Math.log2(Math.max(ss, Qs))) + 1
    }
    fs.d(Qs, {
      b: () => Ts
    })
  },
  54495: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs,
      g: () => Us
    });
    var Ts = fs(54500),
      ws = fs(54504),
      Ds = fs(54510),
      Ks = fs(54513),
      ls = fs(54517),
      Fs = fs(54520);

    function vs(ss, Qs, fs, ls) {
      let vs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Qs < 1 || fs < 1 || ls < 1) && (0, Ts.c)(722, Qs, fs, ls);
      const Us = ss._device,
        Hs = vs.mipMaps ?? !0,
        as = vs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Bs = Us.createTexture({
          size: {
            width: Qs,
            height: fs,
            depthOrArrayLayers: ls
          },
          dimension: "2d",
          format: as,
          mipLevelCount: Hs ? (0, Fs.b)(Qs, fs) : 1,
          usage: ws.i.TEXTURE_BINDING | ws.i.COPY_DST | ws.i.RENDER_ATTACHMENT
        }),
        Os = (0, Ks.e)(ss, {
          addressModeU: vs.addressModeU ?? "repeat",
          addressModeV: vs.addressModeV ?? "repeat",
          minFilter: vs.minFilter ?? "linear",
          magFilter: vs.magFilter ?? "linear",
          mipmapFilter: Hs ? "linear" : "nearest"
        }),
        As = {
          texture: Bs,
          view: Bs.createView({
            dimension: "2d-array"
          }),
          sampler: Os,
          width: Qs,
          height: fs,
          layers: ls
        };
      return (0, Ds.b)(As), As
    }

    function Us(ss, Qs, fs, ws) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (fs < 0 || fs >= Qs.layers || (0 | fs) !== fs) && (0, Ts.c)(723, Qs.layers, fs);
      const Ks = Ds.invertY ?? !0,
        Fs = Ds.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: ws,
        flipY: Ks
      }, {
        texture: Qs.texture,
        origin: [0, 0, fs],
        premultipliedAlpha: Fs
      }, [Qs.width, Qs.height, 1]), Qs.texture.mipLevelCount > 1 && (0, ls.generateMipmaps)(ss, Qs.texture, fs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);