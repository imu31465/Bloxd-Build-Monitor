export const id = 657;
export const ids = [657];
export const modules = {
  56624: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(56612),
      os = ts(56626);

    function Es(ss) {
      (0, os.c)(ss), (0, ks.r)(ss);
      const Cs = ss._surfaces;
      for (const ts of Cs) ts._renderingContexts.length = 0, ts._ro?.disconnect(), ts._context.unconfigure();
      Cs.length = 0;
      try {
        ss._disposeManagedResources?.(), ss._disposeStorageBuffers?.()
      } finally {
        ss._device.destroy()
      }
    }
  },
  56612: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      f: () => Ms,
      g: () => qs,
      k: () => fs,
      o: () => As,
      p: () => ws,
      r: () => Xs
    });
    var ks = ts(56558);
    var os = "Babylon Lite v1.32.0",
      Es = ts(56617);

    function Ps(ss) {
      return "clientWidth" in ss
    }
    var Os = 1;

    function zs(ss, Cs, ts) {
      const zs = Cs.getContext("webgpu");
      zs || (0, ks.e)(54), Ps(Cs) && Cs.setAttribute("data-engine", os);
      const hs = ts?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        ps = ts?.srgb ? (xs = hs).endsWith("-srgb") ? xs : `${xs}-srgb` : hs;
      var xs;
      const Ds = ts?.alphaMode ?? "opaque";
      zs.configure({
        device: ss._device,
        format: hs,
        alphaMode: Ds,
        viewFormats: [ps]
      });
      const qs = 1 === ts?.msaaSamples ? 1 : 4,
        fs = (0, Es.d)({
          lbl: "swapchain",
          format: ps,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return fs._eager = !0, {
        engine: ss,
        canvas: Cs,
        format: ps,
        msaaSamples: qs,
        scRT: fs,
        maxDevicePixelRatio: ts?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: Os++,
        _context: zs,
        _configureFormat: hs,
        _alphaMode: Ds,
        _renderingContexts: []
      }
    }

    function hs(ss) {
      const Cs = ss._context.getCurrentTexture(),
        ts = ss.scRT;
      ts._colorTexture = Cs, ts._colorView = Cs.createView({
        format: ss.format
      }), ts._width = Cs.width, ts._height = Cs.height
    }

    function ps(ss) {
      const Cs = ss.canvas;
      if (!Ps(Cs)) return;
      const ts = ss._w ?? Cs.clientWidth,
        ks = ss._h ?? Cs.clientHeight;
      if (!(ts > 0 && ks > 0)) return;
      const os = Math.min(globalThis.devicePixelRatio || 1, ss.maxDevicePixelRatio);
      xs(ss, ts * os | 0, ks * os | 0)
    }

    function xs(ss, Cs, ts) {
      const ks = ss.canvas,
        os = 0 | Cs,
        Es = 0 | ts;
      if (os > 0 && Es > 0 && (os !== ks.width || Es !== ks.height)) {
        ks.width = os, ks.height = Es, ss.scRT._width = os, ss.scRT._height = Es;
        for (const Cs of ss._renderingContexts) Cs._resize?.()
      }
    }
    var Ds = 0;

    function qs(ss, Cs) {
      return -1 !== ss._renderingContexts.indexOf(Cs)
    }

    function fs(ss, Cs) {
      return -1 === ss._renderingContexts.indexOf(Cs) && (ss._renderingContexts.push(Cs), !0)
    }
    var Hs = null;
    var Ts = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function Ms(ss, Cs) {
      const Es = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...Hs ? Hs() : {}
      });
      Es || (0, ks.e)(47);
      const Ps = Hs?.deviceFeatures?.(Es, Cs) ?? function(ss) {
          return Ts.filter((Cs => ss.features.has(Cs)))
        }(Es),
        Os = await Es.requestDevice({
          requiredFeatures: Ps,
          requiredLimits: Cs?.requiredLimits
        });
      console.log(`${os} - WebGPU engine`);
      const xs = !!Cs?.useHighPrecisionMatrix,
        Ds = !!Cs?.useFloatingOrigin;
      if (Ds && !xs && (0, ks.e)(48), xs) {
        const {
          allocateF64Mat4: ss
        } = await ts.e(709).then((() => ts(67250)));
        0
      }
      let qs, fs, Ms, ws;
      if (Ds) {
        const [{
          wrapRenderableForFO: ss,
          lightFoVersion: Cs,
          applyLightFoOffset: ks
        }, {
          makePackMeshWorld: os
        }] = await Promise.all([ts.e(710).then((() => ts(67259))), ts.e(711).then((() => ts(67266)))]);
        qs = ss, fs = os, Ms = Cs, ws = ks
      }
      const Xs = {
          _device: Os
        },
        As = [Xs];
      return Object.assign(Xs, {
        engine: Xs,
        surfaces: As,
        _surfaces: As,
        _device: Os,
        _options: Cs,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: xs,
        useFloatingOrigin: Ds,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: qs,
        _makePackMeshWorld: fs,
        _lightFoVersion: Ms,
        _applyLightFoOffset: ws
      }, zs(Xs, ss, Cs)), ps(Xs), hs(Xs), Xs
    }

    function ws(ss, Cs, ts) {
      xs(ss, Cs, ts)
    }

    function Xs(ss) {
      ss._animFrameId && cancelAnimationFrame(ss._animFrameId), ss._animFrameId = 0, ss._renderFn = null, ss._flushGpuRetirements?.(ss)
    }

    function As(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.surfaces;
      if (ts !== ss.surfaces)
        for (let os = ts.length; os--;) ts[os].engine !== ss && (0, ks.e)(49);
      Ss(ss, Cs, ts)
    }

    function Ss(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss._surfaces,
        ks = 0;
      for (let Es = ts.length; Es--;) ks += ts[Es]._renderingContexts.length;
      if (!ks) return ss.drawCallCount = 0, ss._flushGpuRetirements?.(ss);
      const os = ss._device.createCommandEncoder({
        label: "frame"
      });
      ss._currentEncoder = os, ss._currentDelta = Cs;
      try {
        ss._gpuTimerBegin?.(os), ks = 0;
        for (let ss = 0; ss < ts.length; ss++) {
          const Cs = ts[ss];
          Cs._capturePreFrame?.(Cs), hs(Cs);
          const os = Cs._renderingContexts;
          for (let ss = 0; ss < os.length; ss++) {
            const Cs = os[ss];
            Cs._update(), ks += Cs._drawCallsPre + Cs._record()
          }
        }
        const Cs = ss._currentEncoder;
        for (let ss = 0; ss < ts.length; ss++) {
          const ks = ts[ss];
          ks._captureService?.(ks, Cs)
        }
        ss._gpuTimerEnd?.(Cs), ss._cbs[0] = Cs.finish(), ss._device.queue.submit(ss._cbs), ss._flushGpuRetirements?.(ss), ss.drawCallCount = ks, ss._gpuTimerResolve?.()
      } finally {
        ss._currentEncoder = void 0
      }
    }
  },
  56566: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      g: () => Es,
      j: () => ks
    });
    var ks = globalThis.GPUTextureUsage,
      os = globalThis.GPUBufferUsage,
      Es = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  56626: (ss, Cs, ts) => {
    function ks(ss) {
      os(ss.splice(0))
    }

    function os(ss) {
      for (const ts of ss) try {
        ts()
      } catch (Cs) {
        console.error("GPU resource retirement failed.", Cs)
      }
    }

    function Es(ss, Cs) {
      ss._flushGpuRetirements ??= Ps, (ss._retirements ??= []).push(Cs)
    }

    function Ps(ss) {
      const Cs = ss._retirements;
      if (!Cs) return;
      ss._retirements = null;
      const ts = ss._retiring ??= new Set;
      ts.add(Cs), queueMicrotask((() => {
        ss._device.queue.onSubmittedWorkDone().then((() => {
          ts.delete(Cs), ks(Cs)
        })).catch((() => {}))
      }))
    }

    function Os(ss) {
      const Cs = ss._retirements,
        ts = ss._retiring;
      ss._retirements = null, ss._retiring = null, Cs && ks(Cs), ts?.forEach(ks)
    }
    ts.d(Cs, {
      c: () => Os,
      f: () => Es
    })
  },
  56617: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      f: () => Ps,
      i: () => Os
    });
    var ks = ts(56566);

    function os(ss) {
      const Cs = ss.size;
      return "canvas" in Cs ? Cs.canvas : Cs
    }

    function Es(ss) {
      return {
        _descriptor: ss,
        _resolveSize: os,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Ps(ss, Cs) {
      if (ss._eager) return void ss._syncEager?.(Cs);
      Os(ss);
      const ts = ss._descriptor,
        {
          width: Es,
          height: Ps
        } = (ss._resolveSize ?? os)(ts);
      ss._width = Es, ss._height = Ps;
      const zs = Cs._device;
      ts.format && (ss._colorTexture = zs.createTexture({
        label: ts.lbl,
        size: {
          width: Es,
          height: Ps
        },
        format: ts.format,
        sampleCount: ts.samples,
        usage: ks.j.RENDER_ATTACHMENT | ks.j.TEXTURE_BINDING | ks.j.COPY_SRC | ks.j.COPY_DST
      }), ss._colorView = ss._colorTexture.createView()), ts.dFormat && (ss._depthTexture = zs.createTexture({
        label: ts.lbl,
        size: {
          width: Es,
          height: Ps
        },
        format: ts.dFormat,
        sampleCount: ts.samples,
        usage: ks.j.RENDER_ATTACHMENT | ks.j.TEXTURE_BINDING
      }), ss._depthView = ss._depthTexture.createView())
    }

    function Os(ss) {
      if (!ss || ss._eager && !ss._disposeAttachments) return;
      const Cs = ss._colorTexture,
        ts = ss._depthTexture;
      if (ss._colorTexture = ss._depthTexture = null, ss._colorView = ss._depthView = null, ss._width = ss._height = 0, ss._disposeAttachments) ss._disposeAttachments(Cs, ts);
      else try {
        Cs?.destroy()
      } finally {
        !1 !== ss._ownsDepthTexture && ts?.destroy()
      }
    }
  },
  56635: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      g: () => os,
      i: () => Es
    });
    var ks = Float32Array,
      os = Float64Array,
      Es = Uint32Array
  },
  56637: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    var ks = 16
  },
  56558: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = null;

    function os(ss) {
      for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), os = 1; os < Cs; os++) ts[os - 1] = arguments[os];
      const Es = new Error(ks?.(ss, ts) ?? `#${ss}`);
      throw Es.lite = ts, Es
    }
  },
  56597: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(56578);

    function os(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ts = Cs.compare,
        os = Cs.lodMinClamp ?? 0,
        Es = Cs.lodMaxClamp ?? 32,
        Ps = void 0 !== ts || 0 !== os || 32 !== Es ? `${ts??""}:${os}:${Es}` : "";
      return (0, ks.e)(ss, Cs, Ps)
    }
  },
  56569: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = null;

    function os(ss) {
      const Cs = ks ??= new WeakMap;
      Cs.set(ss, (Cs.get(ss) ?? 0) + 1)
    }

    function Es(ss) {
      os(ss.texture)
    }
  },
  56578: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = null,
      os = "nearest",
      Es = "clamp-to-edge",
      Ps = {
        minFilter: os,
        magFilter: os,
        mipmapFilter: os,
        addressModeU: Es,
        addressModeV: Es,
        addressModeW: Es,
        maxAnisotropy: 1
      };

    function Os(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const os = ss._device,
        Es = ks ??= new WeakMap;
      let Os = Es.get(os);
      Os || Es.set(os, Os = new Map);
      let zs = ts;
      for (const ks in Ps) {
        const ss = ks;
        zs += `:${Cs[ss]??Ps[ss]}`
      }
      let hs = Os.get(zs);
      return hs || Os.set(zs, hs = os.createSampler(Cs)), hs
    }
  },
  56632: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => gs,
      h: () => Ws
    });
    var ks = ts(56617),
      os = ts(56612);

    function Es(ss, Cs) {
      Cs._passes.length = 0, ss._currentProcessedTask = Cs;
      try {
        Cs.record()
      } finally {
        ss._currentProcessedTask = null
      }
    }
    var Ps = ts(56635);

    function Os(ss) {
      const Cs = ss.worldMatrixVersion;
      if (ss._viewVer === Cs) return ss._viewCache;
      const ts = ss._viewCache,
        ks = ss.worldMatrix,
        os = ss._useFloatingOrigin,
        Es = os ? 0 : ks[12],
        Ps = os ? 0 : ks[13],
        Os = os ? 0 : ks[14];
      return ts[0] = ks[0], ts[1] = ks[4], ts[2] = ks[8], ts[3] = 0, ts[4] = ks[1], ts[5] = ks[5], ts[6] = ks[9], ts[7] = 0, ts[8] = ks[2], ts[9] = ks[6], ts[10] = ks[10], ts[11] = 0, ts[12] = -(ks[0] * Es + ks[1] * Ps + ks[2] * Os), ts[13] = -(ks[4] * Es + ks[5] * Ps + ks[6] * Os), ts[14] = -(ks[8] * Es + ks[9] * Ps + ks[10] * Os), ts[15] = 1, ss._viewVer = Cs, ts
    }
    var zs = null;

    function hs(ss) {
      return ss._projFov === ss.fov && ss._projNear === ss.nearPlane && ss._projFar === ss.farPlane || (ss._projFov = ss.fov, ss._projNear = ss.nearPlane, ss._projFar = ss.farPlane, ss._projRev = (ss._projRev ?? 0) + 1), ss.worldMatrixVersion + (ss._projRev ?? 0)
    }

    function ps(ss, Cs) {
      const ts = hs(ss);
      if (ss._projVer === ts && ss._projAspect === Cs) return ss._projCache;
      const ks = ss._projCache;
      return null !== zs && ss.ortho ? zs(ss, Cs, ks) : function(ss, Cs, ts, ks, os) {
        const Es = 1 / Math.tan(.5 * Cs),
          Ps = os - ks;
        ss[0] = Es / ts, ss[5] = Es, ss[10] = -ks / Ps, ss[11] = 1, ss[14] = os * ks / Ps
      }(ks, ss.fov, Cs, ss.nearPlane, ss.farPlane), ss._projVer = ts, ss._projAspect = Cs, ks
    }
    var xs = ts(56566);

    function Ds(ss, Cs, ts) {
      return ss._device.createBuffer({
        label: ts,
        size: (ks = Cs, os = 16, Math.ceil(ks / os) * os),
        usage: xs.e.UNIFORM | xs.e.COPY_DST
      });
      var ks, os
    }
    var qs = ts(56626),
      fs = null;

    function Hs(ss) {
      const Cs = ss._device,
        ts = fs ??= new WeakMap;
      let ks = ts.get(Cs);
      return ks || (ks = Cs.createBindGroupLayout({
        label: "fT",
        entries: [{
          binding: 0,
          visibility: xs.g.VERTEX | xs.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: xs.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), ts.set(Cs, ks)), ks
    }

    function Ts(ss, Cs, ts) {
      const ks = ss._device,
        os = Ds(ss, Cs.byteLength, ts);
      try {
        ks.queue.writeBuffer(os, 0, Cs.buffer, Cs.byteOffset, Cs.byteLength)
      } catch (Es) {
        throw os.destroy(), Es
      }
      return os
    }
    var Ms = ts(56637),
      ws = new Ps.i(1),
      Xs = new Ps.e(ws.buffer);

    function As(ss) {
      let Cs = 0;
      for (const ts of ss) Cs += ts._lightVersion ?? 0;
      return Cs
    }

    function Ss(ss, Cs) {
      ss.fill(0);
      let ts = 0;
      for (const ks of Cs) {
        if (ts >= Ms.b) break;
        ks._writeLightUbo && (ks._writeLightUbo(ss, 4 + 16 * ts), ts++)
      }
      ws[0] = ts, ss[0] = Xs[0]
    }

    function us(ss, Cs) {
      let ts = Cs._lightGpuState;
      const ks = 16 + 16 * Ms.b * 4;
      if (ts && ts._byteSize === ks) return ts;
      const os = !ts;
      ts?._buffer.destroy();
      const Es = new Ps.e(ks / 4);
      return Ss(Es, Cs.lights), ss._applyLightFoOffset?.(Es, Cs), ts = {
        _buffer: Ts(ss, Es),
        _scratch: Es,
        Y1: As(Cs.lights) + (ss._lightFoVersion?.(Cs) ?? 0),
        _listVersion: Cs._lightListVersion ?? 0,
        _lightCount: Cs.lights.length,
        _byteSize: ks
      }, Cs._lightGpuState = ts, os && Cs._disposables.push((() => {
        Cs._lightGpuState?._buffer.destroy(), Cs._lightGpuState = void 0
      })), ts
    }

    function ns(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const os = Cs;
      if (0 === ks && 16 === os.length) return void ss.set(os, ts);
      const Es = ks,
        Ps = ts;
      ss[Ps + 0] = os[Es + 0], ss[Ps + 1] = os[Es + 1], ss[Ps + 2] = os[Es + 2], ss[Ps + 3] = os[Es + 3], ss[Ps + 4] = os[Es + 4], ss[Ps + 5] = os[Es + 5], ss[Ps + 6] = os[Es + 6], ss[Ps + 7] = os[Es + 7], ss[Ps + 8] = os[Es + 8], ss[Ps + 9] = os[Es + 9], ss[Ps + 10] = os[Es + 10], ss[Ps + 11] = os[Es + 11], ss[Ps + 12] = os[Es + 12], ss[Ps + 13] = os[Es + 13], ss[Ps + 14] = os[Es + 14], ss[Ps + 15] = os[Es + 15]
    }

    function vs(ss, Cs, ts, ks, os) {
      ss.fill(0);
      const Es = function(ss, Cs) {
          const ts = hs(ss);
          if (ss._vpVer === ts && ss._vpAspect === Cs) return ss._vpCache;
          const ks = ss._vpCache;
          return function(ss, Cs, ts, ks, os, Es) {
            const Ps = ts[ks],
              Os = ts[ks + 1],
              zs = ts[ks + 2],
              hs = ts[ks + 3],
              ps = ts[ks + 4],
              xs = ts[ks + 5],
              Ds = ts[ks + 6],
              qs = ts[ks + 7],
              fs = ts[ks + 8],
              Hs = ts[ks + 9],
              Ts = ts[ks + 10],
              Ms = ts[ks + 11],
              ws = ts[ks + 12],
              Xs = ts[ks + 13],
              As = ts[ks + 14],
              Ss = ts[ks + 15];
            let us = os[Es],
              ns = os[Es + 1],
              vs = os[Es + 2],
              ls = os[Es + 3];
            ss[Cs] = Ps * us + ps * ns + fs * vs + ws * ls, ss[Cs + 1] = Os * us + xs * ns + Hs * vs + Xs * ls, ss[Cs + 2] = zs * us + Ds * ns + Ts * vs + As * ls, ss[Cs + 3] = hs * us + qs * ns + Ms * vs + Ss * ls, us = os[Es + 4], ns = os[Es + 5], vs = os[Es + 6], ls = os[Es + 7], ss[Cs + 4] = Ps * us + ps * ns + fs * vs + ws * ls, ss[Cs + 5] = Os * us + xs * ns + Hs * vs + Xs * ls, ss[Cs + 6] = zs * us + Ds * ns + Ts * vs + As * ls, ss[Cs + 7] = hs * us + qs * ns + Ms * vs + Ss * ls, us = os[Es + 8], ns = os[Es + 9], vs = os[Es + 10], ls = os[Es + 11], ss[Cs + 8] = Ps * us + ps * ns + fs * vs + ws * ls, ss[Cs + 9] = Os * us + xs * ns + Hs * vs + Xs * ls, ss[Cs + 10] = zs * us + Ds * ns + Ts * vs + As * ls, ss[Cs + 11] = hs * us + qs * ns + Ms * vs + Ss * ls, us = os[Es + 12], ns = os[Es + 13], vs = os[Es + 14], ls = os[Es + 15], ss[Cs + 12] = Ps * us + ps * ns + fs * vs + ws * ls, ss[Cs + 13] = Os * us + xs * ns + Hs * vs + Xs * ls, ss[Cs + 14] = zs * us + Ds * ns + Ts * vs + As * ls, ss[Cs + 15] = hs * us + qs * ns + Ms * vs + Ss * ls
          }(ks, 0, ps(ss, Cs), 0, Os(ss), 0), ss._vpVer = ts, ss._vpAspect = Cs, ks
        }(ks, os),
        Ps = Os(ks),
        zs = ks.worldMatrix;
      ns(ss, Es, 0), ns(ss, Ps, 16), Cs.useFloatingOrigin ? (ss[32] = 0, ss[33] = 0, ss[34] = 0) : (ss[32] = zs[12], ss[33] = zs[13], ss[34] = zs[14]), ss[87] = Cs.canvas.width;
      const xs = ts.imageProcessing;
      ss[76] = xs.exposure, ss[77] = xs.contrast, ss[78] = ts._envTextures?.lodGenerationScale ?? .8, ss[79] = +xs.toneMappingEnabled, ss[37] = Cs.canvas.height
    }

    function ls(ss, Cs) {
      return {
        _renderables: ss,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: Cs
      }
    }

    function Vs(ss, Cs, ts) {
      ss.clr ??= !0;
      const os = ss.rt._descriptor,
        Es = ss.depth?._descriptor,
        zs = {
          _colorFormat: os.format,
          _depthStencilFormat: Es?.dFormat ?? os.dFormat,
          _depthCompare: os.depthCompare ?? Es?.depthCompare,
          _sampleCount: os.samples
        },
        ps = {
          loadOp: "clear",
          storeOp: "store"
        },
        xs = {
          ...ls([], -1),
          name: ss.name,
          _config: ss,
          _ownsTargets: !ss.sharedRt,
          engine: Cs,
          fT: ts,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [ps]
          },
          _colorAttachment: ps,
          _sceneUBO: Ds(Cs, 368),
          _suData: new Ps.e(92),
          _sceneUboCacheKey: [],
          _targetSignature: zs,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (xs._disposed) throw new Error("RenderTask has been disposed.");
            xs._recordExplicit ? xs._recordExplicit(xs, !0) : Fs(xs, !1 !== ss.autoMirror ? ts._renderables.slice() : xs._renderables, !0)
          },
          execute: () => function(ss, Cs, ts) {
            if (!1 === ss.enabled) return 0;
            const ks = ss.fT;
            ! function(ss, Cs, ts) {
              const ks = ss.fT;
              !1 !== ss._config.autoMirror && ss._lastVersion !== ks._renderableVersion && Fs(ss, ks._renderables.slice());
              bs(ss, Cs);
              const os = ss._updateContext,
                Es = ss._config.cam ?? ks.camera;
              ts._colorFormat && (ss._config._skipClusteredLights || ks._clusteredLightUpdater?.(Es, os.targetWidth, os.targetHeight), function(ss, Cs) {
                const ts = us(ss, Cs),
                  ks = As(Cs.lights) + (ss._lightFoVersion?.(Cs) ?? 0),
                  os = Cs._lightListVersion ?? 0;
                ks === ts.Y1 && os === ts._listVersion && Cs.lights.length === ts._lightCount || (ts.Y1 = ks, ts._listVersion = os, ts._lightCount = Cs.lights.length, Ss(ts._scratch, Cs.lights), ss._applyLightFoOffset?.(ts._scratch, Cs), ss._device.queue.writeBuffer(ts._buffer, 0, ts._scratch)), ts._buffer
              }(Cs, ks));
              (function(ss, Cs, ts, ks) {
                if (!ks) return;
                const os = ks.viewport,
                  Es = ss._config.rt,
                  Ps = (ss._config.cs ? Cs.canvas.width / Cs.canvas.height : Es._width / Es._height) * (os ? os.width / os.height : 1),
                  Os = ts.fog,
                  zs = ts.imageProcessing,
                  ps = hs(ks),
                  xs = ts._envTextures,
                  Ds = ss._sceneUboCacheKey;
                if (Ds[0] === ks && Ds[1] === Os && Ds[2] === ps && Ds[3] === Ps && Ds[4] === zs.exposure && Ds[5] === zs.contrast && Ds[6] === xs) return;
                Ds[0] = ks, Ds[1] = Os, Ds[2] = ps, Ds[3] = Ps, Ds[4] = zs.exposure, Ds[5] = zs.contrast, Ds[6] = xs;
                const qs = ss._suData;
                vs(qs, Cs, ts, ks, Ps);
                const fs = ts._sceneUboContributors;
                if (fs)
                  for (const hs of fs) hs(qs, ts);
                Cs._device.queue.writeBuffer(ss._sceneUBO, 0, qs)
              })(ss, Cs, ks, Es), os.cCs = Es, ss._batchState?._reset(), cs(ss._opaqueBindings, os), cs(ss._directBindings, os), cs(ss._transparentBindings, os), ss._batchState?._flush(Cs),
                function(ss, Cs) {
                  const ts = ss._transparentBindings;
                  if (ts.length <= 1 || !Cs) return;
                  const ks = Os(Cs);
                  for (const os of ts) {
                    const ss = os.renderable._worldCenter;
                    os._sortDistance = ss ? ss[0] * ks[2] + ss[1] * ks[6] + ss[2] * ks[10] + ks[14] : 0
                  }
                  ts.sort(Gs)
                }(ss, Es)
            }(ss, Cs, ts);
            const os = ss._colorAttachment,
              Es = ss._config;
            Es.rt._colorView && (Es.rt === ks.surface.scRT && (os.view = Es.rt._colorView), os.resolveTarget = Es.rst?._colorView ?? void 0, os.clearValue = Es.clrColor ?? ks.clearColor, os.loadOp = Es.clr ? "clear" : "load");
            if (ss._executeWithTransmission) return ss._executeWithTransmission(ts._sampleCount);
            const Ps = Cs._currentEncoder.beginRenderPass(ss._renderPassDescriptor),
              zs = Bs(ss, Ps);
            return Ps.end(), zs
          }(xs, Cs, zs),
          dispose() {
            if (xs._disposed) return;
            xs._disposed = !0;
            const Cs = xs._pendingMeshes;
            Cs && (Cs.length = 0);
            for (const ss of xs._renderables) xs._retireRenderable?.(xs.engine, ss);
            xs._passes.length = xs._opaqueBindings.length = xs._directBindings.length = 0, xs._transparentBindings.length = xs._renderables.length = xs._ob.length = 0, xs._ownsTargets && ((0, ks.i)(ss.rt), (0, ks.i)(ss.rst)), ss.depth?._eager || (0, ks.i)(ss.depth);
            const ts = xs._sceneUBO;
            (0, qs.f)(xs.engine, (() => ts.destroy())), xs._batchState?._release(xs.engine), xs._batchState = void 0
          }
        };
      return xs
    }

    function Gs(ss, Cs) {
      return Cs._sortDistance - ss._sortDistance || ss.renderable.order - Cs.renderable.order
    }

    function as(ss, Cs) {
      return ss.renderable.order - Cs.renderable.order
    }

    function Fs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss._renderables,
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        os = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Es = arguments.length > 4 ? arguments[4] : void 0;
      const Ps = ss._config,
        Os = Ps.rt,
        zs = ss._batchState,
        hs = ls(Cs, ss.fT._renderableVersion);
      if (ts) {
        const Cs = (Cs, ts) => {
          Cs && (ts || ss._ownsTargets || Cs._eager) && (0, ks.f)(Cs, ss.engine)
        };
        Cs(Os), Os._descriptor.samples > 1 && Cs(Ps.rst), Cs(Ps.depth, !0)
      }
      const {
        _opaqueBindings: ps,
        _directBindings: xs,
        _transparentBindings: Ds
      } = hs;
      try {
        for (const ts of Cs) {
          const Cs = ts.bind(ss.engine, ss._targetSignature);
          hs._batchState = ss._targetSignature._collectBatches?.(hs._batchState, Cs), ts.isTransparent || ts._transmissive ? Ds.push(Cs) : ts._direct ? xs.push(Cs) : ps.push(Cs)
        }
        ps.sort(as), xs.sort(as), ts && bs(ss, ss.engine, !1)
      } catch (qs) {
        throw hs._batchState?._release(void 0, Es ?? [zs]), qs
      }
      return ts && (! function(ss, Cs) {
        const ts = ss._config,
          ks = ss._colorAttachment;
        ks.view = Cs._colorView, ss._renderPassDescriptor.colorAttachments = Cs._colorView ? [ks] : [];
        const os = ts.depth ?? Cs,
          Es = os._depthView;
        let Ps;
        if (Es) {
          const ss = os._descriptor,
            Cs = (ts.depth ? os._eager : !1 === ts.depthClear) ? "load" : "clear";
          Ps = {
            view: Es,
            depthClearValue: ss.depthClearValue ?? 0,
            depthLoadOp: Cs,
            depthStoreOp: "store"
          }, ss.dFormat?.includes("stencil") && (Ps.stencilClearValue = 0, Ps.stencilLoadOp = Cs, Ps.stencilStoreOp = "store")
        }
        ss._renderPassDescriptor.depthStencilAttachment = Ps
      }(ss, Os), ss._updateContext.targetWidth = Os._width, ss._updateContext.targetHeight = Os._height), os && (Object.assign(ss, hs), zs?._release(ss.engine, [hs._batchState])), hs
    }

    function Bs(ss, Cs) {
      const ts = ss.engine,
        ks = ss._config,
        Es = ks.rt,
        Ps = ss.fT,
        Os = ss._opaqueBindings,
        zs = ss._ob,
        hs = ss._sceneBG;
      if (function(ss, Cs, ts, ks) {
          const os = Cs?.viewport;
          if (!os) return;
          const Es = Math.floor(os.x * ts),
            Ps = Math.floor((1 - os.y - os.height) * ks),
            Os = Math.ceil((os.x + os.width) * ts) - Es,
            zs = Math.ceil((1 - os.y) * ks) - Ps;
          ss.setViewport(Es, Ps, Os, zs, 0, 1), ss.setScissorRect(Es, Ps, Os, zs)
        }(Cs, ks.cam ?? Ps.camera, Es._width, Es._height), Cs.setBindGroup(0, hs), ss._lastVis !== os.b || !zs.length) {
        const Cs = Es._descriptor,
          ks = ts._device.createRenderBundleEncoder({
            colorFormats: Cs.format ? [Cs.format] : [],
            depthStencilFormat: ss._targetSignature._depthStencilFormat,
            sampleCount: Cs.samples
          });
        ks.setBindGroup(0, hs), Ks(ks, Os, ts), zs[0] = ks.finish(), ss._lastVis = os.b
      }
      let ps = Os.length;
      return Cs.executeBundles(zs), Cs.setBindGroup(0, hs), ps += Ks(Cs, ss._directBindings, ts), ps += Ks(Cs, ss._transparentBindings, ts), ps
    }

    function bs(ss, Cs) {
      let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const ks = us(Cs, ss.fT)._buffer;
      if (ks === ss._lightsUBO) return;
      const os = Cs._device.createBindGroup({
        layout: Hs(Cs),
        entries: [{
          binding: 0,
          resource: {
            buffer: ss._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: ks
          }
        }]
      });
      ss._lightsUBO = ks, ss._sceneBG = os, ts && (ss._ob = [])
    }

    function cs(ss, Cs) {
      for (const ts of ss) ts.update?.(Cs)
    }

    function Ks(ss, Cs, ts) {
      let ks = null,
        os = 0;
      for (const Es of Cs) {
        const Cs = Es.renderable.mesh;
        Cs && !1 === Cs.visible || (Es.pipeline !== ks && (ss.setPipeline(Es.pipeline), ks = Es.pipeline), os += Es.draw(ss, ts))
      }
      return os
    }

    function Rs(ss) {
      const Cs = ss._materialSwapQueue;
      if (!Cs[0] || ss._runtimeBuilds?.w) return;
      let ks, os, Es;
      const Ps = ss._renderables;
      for (const ts of Cs) {
        const Cs = ts.material;
        if (!Cs) continue;
        const Os = ts._runtimeThinBuild;
        if (Os) {
          os = Os(ss, ts, os);
          continue
        }
        const zs = ss._groups.get(Cs._buildGroup),
          hs = zs?.r;
        if (!hs) {
          (Es ??= []).push(ts);
          continue
        }
        if (zs._w?.(ts)) {
          (Es ??= []).push([ts, Cs]);
          continue
        }
        const ps = ss._meshDisposables.get(ts);
        ps && (ss._meshDisposables.delete(ts), (0, qs.f)(ss.surface.engine, (() => ps.forEach((ss => ss())))));
        const xs = zs.o;
        let Ds;
        for (let ss = Ps.length; ss--;) Ps[ss].mesh === ts && (Ds = Ps.splice(ss, 1)[0]);
        Cs._csmGen = -~Cs._csmGen;
        const fs = hs(ss, ts);
        if (xs) {
          const ss = xs.indexOf(Ds);
          ss < 0 ? xs.push(fs) : xs[ss] = fs
        }
        ks = Ps.push(fs)
      }
      if (ks && (Ps.sort(((ss, Cs) => ss.order - Cs.order)), ss._renderableVersion++, ss._materialEpoch++), Cs.length = 0, !Es) return os;
      const Os = Es;
      return ts.e(715).then((() => ts(67290))).then((Cs => {
        let {
          C: ts
        } = Cs;
        return ts(ss, Os, os)
      }), (Cs => {
        const ts = ss._runtimeBuilds;
        ts ? ts._x(Cs) : console.error(Cs)
      }))
    }
    var Ls = null;

    function gs(ss, Cs) {
      const ts = ss.engine,
        os = {
          _kind: "fT",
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
            ts.useFloatingOrigin && os.camera && !os.camera._useFloatingOrigin && (os.camera._useFloatingOrigin = !0, os.camera._viewVer = -1, os.camera._vpVer = -1);
            const ss = os.fixedDeltaMs > 0 ? os.fixedDeltaMs : ts._currentDelta,
              Cs = ts._currentEncoder;
            let ks = 0;
            for (const ts of os._beforeRender) ts(ss);
            os._materialSwapQueue.length && Rs(os);
            for (const Es of os._prePasses) ks += Es.execute(Cs, ts);
            for (const Es of os._uniformUpdaters) Es.update(ts);
            os._drawCallsPre = ks
          },
          _record: () => os._frameGraph.execute(),
          _resize() {
            os._frameGraph.build()
          }
        },
        Ps = function() {
          const ss = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let Cs = 0; Cs < ss._tasks.length; Cs++) Es(ss, ss._tasks[Cs]);
              for (const Cs of ss._tasks)
                for (const ss of Cs._passes) ss._initialize()
            },
            execute() {
              let Cs = 0;
              for (const ts of ss._tasks)
                if (!1 !== ts.executionEnabled)
                  if (ts.execute) Cs += ts.execute();
                  else
                    for (const ss of ts._passes) Cs += ss._execute();
              return Cs
            },
            dispose() {
              for (const Cs of ss._tasks) Cs.dispose();
              ss._tasks.length = 0, ss._currentProcessedTask = null
            }
          };
          return ss
        }();
      if (os._frameGraph = Ps, !1 !== Cs?.defaultRenderTask) {
        const Cs = ss.msaaSamples > 1,
          Es = Cs ? (0, ks.d)({
            lbl: "scene-color",
            format: ss.format,
            dFormat: "depth24plus-stencil8",
            samples: ss.msaaSamples,
            size: ss
          }) : ss.scRT,
          Os = Cs ? void 0 : (0, ks.d)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: ss
          });
        ! function(ss, Cs) {
          ss._tasks.push(Cs)
        }(Ps, Vs({
          name: "fT",
          rt: Es,
          rst: Cs ? ss.scRT : void 0,
          depth: Os
        }, ts, os))
      }
      return os._disposables.push((() => Ps.dispose())), os
    }
    async function Us(ss) {
      const Cs = ss;
      for (Cs._built || (Cs._materialSwapQueue.length = 0); Cs._deferredBuilders.length;) {
        const ss = Cs._deferredBuilders.splice(0);
        await Promise.all(ss.map((ss => ss())))
      }
      await Rs(Cs), Ls?.get(Cs)?.() || (Cs._runtimeBuilds?._e(), Cs._renderableVersion++, Cs._built = !0), await (Cs._rebuildHook?.(Cs))
    }
    var ys = null;
    async function Ws(ss) {
      const Cs = ss,
        ks = Cs.surface;
      (0, os.g)(ks, Cs) || (await Us(ss), Cs._renderables.sort(is), await Promise.all(Cs._frameGraph._tasks.map((ss => ss._preload?.()))), ys && await ys(Cs), Cs._frameGraph.build(), ks._renderingContexts[0] && (await ts.e(713).then((() => ts(67282)))).configureSwapchainOverlayScene(ks, Cs), Ls?.get(Cs)?.() || (0, os.k)(ks, Cs))
    }
    var is = (ss, Cs) => ss.order - Cs.order
  },
  56610: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      f: () => ps
    });
    var ks = ts(56558),
      os = ts(56566),
      Es = ts(56569),
      Ps = ts(56578),
      Os = ts(56585),
      zs = ts(56593);

    function hs(ss, Cs, ts) {
      let Os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (Cs < 1 || ts < 1) && (0, ks.e)(676, Cs, ts);
      const hs = ss._device,
        ps = Os.mipMaps ?? !1,
        xs = Os.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Ds = ps ? (0, zs.c)(Cs, ts) : 1,
        qs = hs.createTexture({
          size: {
            width: Cs,
            height: ts
          },
          format: xs,
          mipLevelCount: Ds,
          usage: os.j.TEXTURE_BINDING | os.j.COPY_DST | os.j.RENDER_ATTACHMENT
        }),
        fs = {
          addressModeU: Os.addressModeU ?? "clamp-to-edge",
          addressModeV: Os.addressModeV ?? "clamp-to-edge",
          minFilter: Os.minFilter ?? "linear",
          magFilter: Os.magFilter ?? "linear",
          mipmapFilter: ps ? "linear" : "nearest"
        },
        Hs = (0, Ps.e)(ss, fs),
        Ts = {
          texture: qs,
          view: qs.createView(),
          sampler: Hs,
          width: Cs,
          height: ts
        };
      return (0, Es.c)(Ts), ss._dlr && ss._dlr.t(Ts, {
        kind: "dynamic",
        width: Cs,
        height: ts,
        format: xs,
        levels: Ds,
        samplerDesc: fs,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Ts
    }

    function ps(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const os = ks.invertY ?? !0,
        Es = ks.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: ts,
        flipY: os
      }, {
        texture: Cs.texture,
        premultipliedAlpha: Es
      }, [Cs.width, Cs.height]);
      const Ps = Cs._recoverySource;
      Ps && "dynamic" === Ps.kind && (Ps.source = ts, Ps.flipY = os, Ps.premultipliedAlpha = Es), Cs.texture.mipLevelCount > 1 && (0, Os.generateMipmaps)(ss, Cs.texture)
    }
  },
  56602: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => zs
    });
    var ks = ts(56558),
      os = ts(56566),
      Es = ts(56569),
      Ps = ts(56578),
      Os = ts(56593);
    async function zs(ss, Cs) {
      let zs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [hs, ps] = function(ss) {
        const Cs = ss,
          ts = [
            [Cs.displayWidth, Cs.displayHeight],
            [Cs.videoWidth, Cs.videoHeight],
            [Cs.naturalWidth, Cs.naturalHeight],
            [Cs.width, Cs.height]
          ];
        for (const [ks, os] of ts)
          if (void 0 !== ks && void 0 !== os && Number.isInteger(ks) && Number.isInteger(os) && ks > 0 && os > 0) return [ks, os];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(Cs), [xs, Ds] = function(ss, Cs, ts) {
        if (void 0 === ts) return [ss, Cs];
        if (!Number.isInteger(ts) || ts < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${ts})`);
        if (Math.max(ss, Cs) <= ts) return [ss, Cs];
        const ks = ts / Math.max(ss, Cs);
        return ss >= Cs ? [ts, Math.max(1, Math.round(Cs * ks))] : [Math.max(1, Math.round(ss * ks)), ts]
      }(hs, ps, zs.maxDimension), qs = zs.mipMaps ?? !0, fs = zs.premultiplyAlpha ?? !1;
      let Hs = Cs,
        Ts = null;
      const Ms = {
        texture: null
      };
      try {
        xs === hs && Ds === ps || (Ts = await createImageBitmap(Cs, {
          resizeWidth: xs,
          resizeHeight: Ds,
          resizeQuality: "high",
          premultiplyAlpha: fs ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), Hs = Ts);
        const ws = ss._device,
          Xs = zs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          As = qs ? (0, Os.c)(xs, Ds) : 1,
          Ss = As > 1 ? (await Promise.resolve().then((() => ts(56585)))).generateMipmaps : null,
          us = {
            addressModeU: zs.addressModeU ?? "repeat",
            addressModeV: zs.addressModeV ?? "repeat",
            minFilter: zs.minFilter ?? "linear",
            magFilter: zs.magFilter ?? "linear",
            mipmapFilter: qs ? "linear" : "nearest"
          };
        us.maxAnisotropy = "linear" === us.minFilter && "linear" === us.magFilter && "linear" === us.mipmapFilter ? 4 : 1;
        const ns = zs.invertY ?? !0,
          vs = async Cs => {
            let ts;
            ws.pushErrorScope("validation"), ws.pushErrorScope("out-of-memory");
            let Es = null;
            try {
              const ts = Ms.texture = ws.createTexture({
                size: {
                  width: xs,
                  height: Ds
                },
                format: Xs,
                mipLevelCount: As,
                usage: os.j.TEXTURE_BINDING | os.j.COPY_DST | os.j.RENDER_ATTACHMENT
              });
              ws.queue.copyExternalImageToTexture({
                source: Cs,
                flipY: ns
              }, {
                texture: ts,
                premultipliedAlpha: fs
              }, {
                width: xs,
                height: Ds
              }), Ss && Ss(ss, ts), Es = (0, Ps.e)(ss, us)
            } catch (qs) {
              ts = qs
            }
            const [Os, zs] = await Promise.all([ws.popErrorScope(), ws.popErrorScope()]);
            if (ts) throw ts;
            const hs = zs ?? Os;
            if (hs) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${hs.message}`, {
              cause: hs
            });
            const ps = Ms.texture;
            return ps && Es || (0, ks.e)(677), {
              texture: ps,
              view: ps.createView(),
              sampler: Es,
              width: xs,
              height: Ds
            }
          }, ls = await (ss._dlr?.x(Hs, xs, Ds, Xs, As, us, ns, fs, vs)) ?? await vs(Hs);
        return (0, Es.c)(ls), ls
      } catch (ws) {
        throw Ms.texture?.destroy(), ws
      } finally {
        Ts?.close()
      }
    }
  },
  56585: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      generateMipmaps: () => qs,
      recordMipmaps: () => fs
    });
    var ks = ts(56566),
      os = ts(56578),
      Es = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Ps = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      Os = null,
      zs = null,
      hs = null,
      ps = null,
      xs = null;

    function Ds(ss) {
      const Cs = ss._device;
      Cs !== xs && (Os?.clear(), Os = null, zs = null, hs = null, ps = null, xs = null, xs = Cs), zs ??= Cs.createShaderModule({
        code: Ps
      }), hs ??= function(ss) {
        return (0, os.e)(ss, Es)
      }(ss), ps ??= Cs.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: ks.g.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: ks.g.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function qs(ss, Cs, ts) {
      const ks = ss._device,
        os = ks.createCommandEncoder();
      fs(ss, Cs, os, ts), ks.queue.submit([os.finish()])
    }

    function fs(ss, Cs, ts, ks) {
      if (Cs.mipLevelCount <= 1) return;
      const os = ss._device,
        Es = function(ss, Cs) {
          const ts = ss._device;
          Ds(ss), Os ??= new Map;
          let ks = Os.get(Cs);
          return ks || (ks = ts.createRenderPipeline({
            layout: ts.createPipelineLayout({
              bindGroupLayouts: [ps]
            }),
            vertex: {
              module: zs,
              entryPoint: "vs"
            },
            fragment: {
              module: zs,
              entryPoint: "fs",
              targets: [{
                format: Cs
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), Os.set(Cs, ks)), ks
        }(ss, Cs.format),
        Ps = null != ks ? {
          dimension: "2d",
          baseArrayLayer: ks,
          arrayLayerCount: 1
        } : {};
      for (let Os = 1; Os < Cs.mipLevelCount; Os++) {
        const ss = Cs.createView({
            baseMipLevel: Os - 1,
            mipLevelCount: 1,
            ...Ps
          }),
          ks = Cs.createView({
            baseMipLevel: Os,
            mipLevelCount: 1,
            ...Ps
          }),
          zs = os.createBindGroup({
            layout: ps,
            entries: [{
              binding: 0,
              resource: ss
            }, {
              binding: 1,
              resource: hs
            }]
          }),
          xs = ts.beginRenderPass({
            colorAttachments: [{
              view: ks,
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
        xs.setPipeline(Es), xs.setBindGroup(0, zs), xs.draw(3), xs.end()
      }
    }
  },
  56593: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return Math.floor(Math.log2(Math.max(ss, Cs))) + 1
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  56555: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs,
      g: () => ps
    });
    var ks = ts(56558),
      os = ts(56566),
      Es = ts(56569),
      Ps = ts(56578),
      Os = ts(56585),
      zs = ts(56593);

    function hs(ss, Cs, ts, Os) {
      let hs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Cs < 1 || ts < 1 || Os < 1) && (0, ks.e)(722, Cs, ts, Os);
      const ps = ss._device,
        xs = hs.mipMaps ?? !0,
        Ds = hs.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        qs = ps.createTexture({
          size: {
            width: Cs,
            height: ts,
            depthOrArrayLayers: Os
          },
          dimension: "2d",
          format: Ds,
          mipLevelCount: xs ? (0, zs.c)(Cs, ts) : 1,
          usage: os.j.TEXTURE_BINDING | os.j.COPY_DST | os.j.RENDER_ATTACHMENT
        }),
        fs = (0, Ps.e)(ss, {
          addressModeU: hs.addressModeU ?? "repeat",
          addressModeV: hs.addressModeV ?? "repeat",
          minFilter: hs.minFilter ?? "linear",
          magFilter: hs.magFilter ?? "linear",
          mipmapFilter: xs ? "linear" : "nearest"
        }),
        Hs = {
          texture: qs,
          view: qs.createView({
            dimension: "2d-array"
          }),
          sampler: fs,
          width: Cs,
          height: ts,
          layers: Os
        };
      return (0, Es.c)(Hs), Hs
    }

    function ps(ss, Cs, ts, os) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (ts < 0 || ts >= Cs.layers || (0 | ts) !== ts) && (0, ks.e)(723, Cs.layers, ts);
      const Ps = Es.invertY ?? !0,
        zs = Es.premultiplyAlpha ?? !1;
      ss._device.queue.copyExternalImageToTexture({
        source: os,
        flipY: Ps
      }, {
        texture: Cs.texture,
        origin: [0, 0, ts],
        premultipliedAlpha: zs
      }, [Cs.width, Cs.height, 1]), Cs.texture.mipLevelCount > 1 && (0, Os.generateMipmaps)(ss, Cs.texture, ts)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);