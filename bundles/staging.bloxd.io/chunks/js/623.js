export const id = 623;
export const ids = [623];
export const modules = {
  54078: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(54065),
      qt = bt(54083);

    function Kt(tt) {
      (0, qt.e)(tt), (0, dt.l)(tt);
      const jt = tt._surfaces;
      for (const bt of jt) bt._renderingContexts.length = 0, bt._ro?.disconnect(), bt._context.unconfigure();
      jt.length = 0;
      try {
        tt._disposeManagedResources?.(), tt._disposeStorageBuffers?.()
      } finally {
        tt._device.destroy()
      }
    }
  },
  54065: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      d: () => rt,
      e: () => It,
      f: () => Tt,
      g: () => zt,
      k: () => it,
      l: () => Rt
    });
    var dt = bt(54015);
    var qt = "Babylon Lite v1.32.0",
      Kt = bt(54074);

    function Wt(tt) {
      return "clientWidth" in tt
    }
    var Dt = 1;

    function Qt(tt, jt, bt) {
      const Qt = jt.getContext("webgpu");
      Qt || (0, dt.b)(54), Wt(jt) && jt.setAttribute("data-engine", qt);
      const Ct = bt?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        Jt = bt?.srgb ? (Vt = Ct).endsWith("-srgb") ? Vt : `${Vt}-srgb` : Ct;
      var Vt;
      const pt = bt?.alphaMode ?? "opaque";
      Qt.configure({
        device: tt._device,
        format: Ct,
        alphaMode: pt,
        viewFormats: [Jt]
      });
      const It = 1 === bt?.msaaSamples ? 1 : 4,
        Tt = (0, Kt.b)({
          lbl: "swapchain",
          format: Jt,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return Tt._eager = !0, {
        engine: tt,
        canvas: jt,
        format: Jt,
        msaaSamples: It,
        scRT: Tt,
        maxDevicePixelRatio: bt?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: Dt++,
        _context: Qt,
        _configureFormat: Ct,
        _alphaMode: pt,
        _renderingContexts: []
      }
    }

    function Ct(tt) {
      const jt = tt._context.getCurrentTexture(),
        bt = tt.scRT;
      bt._colorTexture = jt, bt._colorView = jt.createView({
        format: tt.format
      }), bt._width = jt.width, bt._height = jt.height
    }

    function Jt(tt) {
      const jt = tt.canvas;
      if (!Wt(jt)) return;
      const bt = tt._w ?? jt.clientWidth,
        dt = tt._h ?? jt.clientHeight;
      if (!(bt > 0 && dt > 0)) return;
      const qt = Math.min(globalThis.devicePixelRatio || 1, tt.maxDevicePixelRatio);
      Vt(tt, bt * qt | 0, dt * qt | 0)
    }

    function Vt(tt, jt, bt) {
      const dt = tt.canvas,
        qt = 0 | jt,
        Kt = 0 | bt;
      if (qt > 0 && Kt > 0 && (qt !== dt.width || Kt !== dt.height)) {
        dt.width = qt, dt.height = Kt, tt.scRT._width = qt, tt.scRT._height = Kt;
        for (const jt of tt._renderingContexts) jt._resize?.()
      }
    }
    var pt = 0;

    function It(tt, jt) {
      return -1 !== tt._renderingContexts.indexOf(jt)
    }

    function Tt(tt, jt) {
      return -1 === tt._renderingContexts.indexOf(jt) && (tt._renderingContexts.push(jt), !0)
    }
    var nt = null;
    var ot = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function rt(tt, jt) {
      const Kt = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...nt ? nt() : {}
      });
      Kt || (0, dt.b)(47);
      const Wt = nt?.deviceFeatures?.(Kt, jt) ?? function(tt) {
          return ot.filter((jt => tt.features.has(jt)))
        }(Kt),
        Dt = await Kt.requestDevice({
          requiredFeatures: Wt,
          requiredLimits: jt?.requiredLimits
        });
      console.log(`${qt} - WebGPU engine`);
      const Vt = !!jt?.useHighPrecisionMatrix,
        pt = !!jt?.useFloatingOrigin;
      if (pt && !Vt && (0, dt.b)(48), Vt) {
        const {
          allocateF64Mat4: tt
        } = await bt.e(675).then((() => bt(64730)));
        0
      }
      let It, Tt, rt, it;
      if (pt) {
        const [{
          wrapRenderableForFO: tt,
          lightFoVersion: jt,
          applyLightFoOffset: dt
        }, {
          makePackMeshWorld: qt
        }] = await Promise.all([bt.e(676).then((() => bt(64739))), bt.e(677).then((() => bt(64743)))]);
        It = tt, Tt = qt, rt = jt, it = dt
      }
      const Rt = {
          _device: Dt
        },
        zt = [Rt];
      return Object.assign(Rt, {
        engine: Rt,
        surfaces: zt,
        _surfaces: zt,
        _device: Dt,
        _options: jt,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Vt,
        useFloatingOrigin: pt,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: It,
        _makePackMeshWorld: Tt,
        _lightFoVersion: rt,
        _applyLightFoOffset: it
      }, Qt(Rt, tt, jt)), Jt(Rt), Ct(Rt), Rt
    }

    function it(tt, jt, bt) {
      Vt(tt, jt, bt)
    }

    function Rt(tt) {
      tt._animFrameId && cancelAnimationFrame(tt._animFrameId), tt._animFrameId = 0, tt._renderFn = null, tt._flushGpuRetirements?.(tt)
    }

    function zt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.surfaces;
      if (bt !== tt.surfaces)
        for (let qt = bt.length; qt--;) bt[qt].engine !== tt && (0, dt.b)(49);
      lt(tt, jt, bt)
    }

    function lt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt._surfaces,
        dt = 0;
      for (let Kt = bt.length; Kt--;) dt += bt[Kt]._renderingContexts.length;
      if (!dt) return tt.drawCallCount = 0, tt._flushGpuRetirements?.(tt);
      const qt = tt._device.createCommandEncoder({
        label: "frame"
      });
      tt._currentEncoder = qt, tt._currentDelta = jt;
      try {
        tt._gpuTimerBegin?.(qt), dt = 0;
        for (let tt = 0; tt < bt.length; tt++) {
          const jt = bt[tt];
          jt._capturePreFrame?.(jt), Ct(jt);
          const qt = jt._renderingContexts;
          for (let tt = 0; tt < qt.length; tt++) {
            const jt = qt[tt];
            jt._update(), dt += jt._drawCallsPre + jt._record()
          }
        }
        const jt = tt._currentEncoder;
        for (let tt = 0; tt < bt.length; tt++) {
          const dt = bt[tt];
          dt._captureService?.(dt, jt)
        }
        tt._gpuTimerEnd?.(jt), tt._cbs[0] = jt.finish(), tt._device.queue.submit(tt._cbs), tt._flushGpuRetirements?.(tt), tt.drawCallCount = dt, tt._gpuTimerResolve?.()
      } finally {
        tt._currentEncoder = void 0
      }
    }
  },
  54024: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      f: () => Kt,
      g: () => dt
    });
    var dt = globalThis.GPUTextureUsage,
      qt = globalThis.GPUBufferUsage,
      Kt = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  54083: (tt, jt, bt) => {
    function dt(tt) {
      qt(tt.splice(0))
    }

    function qt(tt) {
      for (const bt of tt) try {
        bt()
      } catch (jt) {
        console.error("GPU resource retirement failed.", jt)
      }
    }

    function Kt(tt, jt) {
      tt._flushGpuRetirements ??= Wt, (tt._retirements ??= []).push(jt)
    }

    function Wt(tt) {
      const jt = tt._retirements;
      if (!jt) return;
      tt._retirements = null;
      const bt = tt._retiring ??= new Set;
      bt.add(jt), queueMicrotask((() => {
        tt._device.queue.onSubmittedWorkDone().then((() => {
          bt.delete(jt), dt(jt)
        })).catch((() => {}))
      }))
    }

    function Dt(tt) {
      const jt = tt._retirements,
        bt = tt._retiring;
      tt._retirements = null, tt._retiring = null, jt && dt(jt), bt?.forEach(dt)
    }
    bt.d(jt, {
      e: () => Dt,
      i: () => Kt
    })
  },
  54074: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      c: () => Wt,
      d: () => Dt
    });
    var dt = bt(54024);

    function qt(tt) {
      const jt = tt.size;
      return "canvas" in jt ? jt.canvas : jt
    }

    function Kt(tt) {
      return {
        _descriptor: tt,
        _resolveSize: qt,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Wt(tt, jt) {
      if (tt._eager) return void tt._syncEager?.(jt);
      Dt(tt);
      const bt = tt._descriptor,
        {
          width: Kt,
          height: Wt
        } = (tt._resolveSize ?? qt)(bt);
      tt._width = Kt, tt._height = Wt;
      const Qt = jt._device;
      bt.format && (tt._colorTexture = Qt.createTexture({
        label: bt.lbl,
        size: {
          width: Kt,
          height: Wt
        },
        format: bt.format,
        sampleCount: bt.samples,
        usage: dt.g.RENDER_ATTACHMENT | dt.g.TEXTURE_BINDING | dt.g.COPY_SRC | dt.g.COPY_DST
      }), tt._colorView = tt._colorTexture.createView()), bt.dFormat && (tt._depthTexture = Qt.createTexture({
        label: bt.lbl,
        size: {
          width: Kt,
          height: Wt
        },
        format: bt.dFormat,
        sampleCount: bt.samples,
        usage: dt.g.RENDER_ATTACHMENT | dt.g.TEXTURE_BINDING
      }), tt._depthView = tt._depthTexture.createView())
    }

    function Dt(tt) {
      if (!tt || tt._eager && !tt._disposeAttachments) return;
      const jt = tt._colorTexture,
        bt = tt._depthTexture;
      if (tt._colorTexture = tt._depthTexture = null, tt._colorView = tt._depthView = null, tt._width = tt._height = 0, tt._disposeAttachments) tt._disposeAttachments(jt, bt);
      else try {
        jt?.destroy()
      } finally {
        !1 !== tt._ownsDepthTexture && bt?.destroy()
      }
    }
  },
  54099: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      e: () => qt,
      h: () => Kt
    });
    var dt = Float32Array,
      qt = Float64Array,
      Kt = Uint32Array
  },
  54104: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    var dt = 16
  },
  54015: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt
    });
    var dt = null;

    function qt(tt) {
      for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), qt = 1; qt < jt; qt++) bt[qt - 1] = arguments[qt];
      const Kt = new Error(dt?.(tt, bt) ?? `#${tt}`);
      throw Kt.lite = bt, Kt
    }
  },
  54052: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = bt(54035);

    function qt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const bt = jt.compare,
        qt = jt.lodMinClamp ?? 0,
        Kt = jt.lodMaxClamp ?? 32,
        Wt = void 0 !== bt || 0 !== qt || 32 !== Kt ? `${bt??""}:${qt}:${Kt}` : "";
      return (0, dt.c)(tt, jt, Wt)
    }
  },
  54027: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = null;

    function qt(tt) {
      const jt = dt ??= new WeakMap;
      jt.set(tt, (jt.get(tt) ?? 0) + 1)
    }

    function Kt(tt) {
      qt(tt.texture)
    }
  },
  54035: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt
    });
    var dt = null,
      qt = "nearest",
      Kt = "clamp-to-edge",
      Wt = {
        minFilter: qt,
        magFilter: qt,
        mipmapFilter: qt,
        addressModeU: Kt,
        addressModeV: Kt,
        addressModeW: Kt,
        maxAnisotropy: 1
      };

    function Dt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const qt = tt._device,
        Kt = dt ??= new WeakMap;
      let Dt = Kt.get(qt);
      Dt || Kt.set(qt, Dt = new Map);
      let Qt = bt;
      for (const dt in Wt) {
        const tt = dt;
        Qt += `:${jt[tt]??Wt[tt]}`
      }
      let Ct = Dt.get(Qt);
      return Ct || Dt.set(Qt, Ct = qt.createSampler(jt)), Ct
    }
  },
  54091: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => xt,
      f: () => Pt
    });
    var dt = bt(54074),
      qt = bt(54065);

    function Kt(tt, jt) {
      jt._passes.length = 0, tt._currentProcessedTask = jt;
      try {
        jt.record()
      } finally {
        tt._currentProcessedTask = null
      }
    }
    var Wt = bt(54099);

    function Dt(tt) {
      const jt = tt.worldMatrixVersion;
      if (tt._viewVer === jt) return tt._viewCache;
      const bt = tt._viewCache,
        dt = tt.worldMatrix,
        qt = tt._useFloatingOrigin,
        Kt = qt ? 0 : dt[12],
        Wt = qt ? 0 : dt[13],
        Dt = qt ? 0 : dt[14];
      return bt[0] = dt[0], bt[1] = dt[4], bt[2] = dt[8], bt[3] = 0, bt[4] = dt[1], bt[5] = dt[5], bt[6] = dt[9], bt[7] = 0, bt[8] = dt[2], bt[9] = dt[6], bt[10] = dt[10], bt[11] = 0, bt[12] = -(dt[0] * Kt + dt[1] * Wt + dt[2] * Dt), bt[13] = -(dt[4] * Kt + dt[5] * Wt + dt[6] * Dt), bt[14] = -(dt[8] * Kt + dt[9] * Wt + dt[10] * Dt), bt[15] = 1, tt._viewVer = jt, bt
    }
    var Qt = null;

    function Ct(tt) {
      return tt._projFov === tt.fov && tt._projNear === tt.nearPlane && tt._projFar === tt.farPlane || (tt._projFov = tt.fov, tt._projNear = tt.nearPlane, tt._projFar = tt.farPlane, tt._projRev = (tt._projRev ?? 0) + 1), tt.worldMatrixVersion + (tt._projRev ?? 0)
    }

    function Jt(tt, jt) {
      const bt = Ct(tt);
      if (tt._projVer === bt && tt._projAspect === jt) return tt._projCache;
      const dt = tt._projCache;
      return null !== Qt && tt.ortho ? Qt(tt, jt, dt) : function(tt, jt, bt, dt, qt) {
        const Kt = 1 / Math.tan(.5 * jt),
          Wt = qt - dt;
        tt[0] = Kt / bt, tt[5] = Kt, tt[10] = -dt / Wt, tt[11] = 1, tt[14] = qt * dt / Wt
      }(dt, tt.fov, jt, tt.nearPlane, tt.farPlane), tt._projVer = bt, tt._projAspect = jt, dt
    }
    var Vt = bt(54024);

    function pt(tt, jt, bt) {
      return tt._device.createBuffer({
        label: bt,
        size: (dt = jt, qt = 16, Math.ceil(dt / qt) * qt),
        usage: Vt.e.UNIFORM | Vt.e.COPY_DST
      });
      var dt, qt
    }
    var It = bt(54083),
      Tt = null;

    function nt(tt) {
      const jt = tt._device,
        bt = Tt ??= new WeakMap;
      let dt = bt.get(jt);
      return dt || (dt = jt.createBindGroupLayout({
        label: "xT",
        entries: [{
          binding: 0,
          visibility: Vt.f.VERTEX | Vt.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Vt.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), bt.set(jt, dt)), dt
    }

    function ot(tt, jt, bt) {
      const dt = tt._device,
        qt = pt(tt, jt.byteLength, bt);
      try {
        dt.queue.writeBuffer(qt, 0, jt.buffer, jt.byteOffset, jt.byteLength)
      } catch (Kt) {
        throw qt.destroy(), Kt
      }
      return qt
    }
    var rt = bt(54104),
      it = new Wt.h(1),
      Rt = new Wt.c(it.buffer);

    function zt(tt) {
      let jt = 0;
      for (const bt of tt) jt += bt._lightVersion ?? 0;
      return jt
    }

    function lt(tt, jt) {
      tt.fill(0);
      let bt = 0;
      for (const dt of jt) {
        if (bt >= rt.d) break;
        dt._writeLightUbo && (dt._writeLightUbo(tt, 4 + 16 * bt), bt++)
      }
      it[0] = bt, tt[0] = Rt[0]
    }

    function Bt(tt, jt) {
      let bt = jt._lightGpuState;
      const dt = 16 + 16 * rt.d * 4;
      if (bt && bt._byteSize === dt) return bt;
      const qt = !bt;
      bt?._buffer.destroy();
      const Kt = new Wt.c(dt / 4);
      return lt(Kt, jt.lights), tt._applyLightFoOffset?.(Kt, jt), bt = {
        _buffer: ot(tt, Kt),
        _scratch: Kt,
        lL: zt(jt.lights) + (tt._lightFoVersion?.(jt) ?? 0),
        _listVersion: jt._lightListVersion ?? 0,
        _lightCount: jt.lights.length,
        _byteSize: dt
      }, jt._lightGpuState = bt, qt && jt._disposables.push((() => {
        jt._lightGpuState?._buffer.destroy(), jt._lightGpuState = void 0
      })), bt
    }

    function Yt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const qt = jt;
      if (0 === dt && 16 === qt.length) return void tt.set(qt, bt);
      const Kt = dt,
        Wt = bt;
      tt[Wt + 0] = qt[Kt + 0], tt[Wt + 1] = qt[Kt + 1], tt[Wt + 2] = qt[Kt + 2], tt[Wt + 3] = qt[Kt + 3], tt[Wt + 4] = qt[Kt + 4], tt[Wt + 5] = qt[Kt + 5], tt[Wt + 6] = qt[Kt + 6], tt[Wt + 7] = qt[Kt + 7], tt[Wt + 8] = qt[Kt + 8], tt[Wt + 9] = qt[Kt + 9], tt[Wt + 10] = qt[Kt + 10], tt[Wt + 11] = qt[Kt + 11], tt[Wt + 12] = qt[Kt + 12], tt[Wt + 13] = qt[Kt + 13], tt[Wt + 14] = qt[Kt + 14], tt[Wt + 15] = qt[Kt + 15]
    }

    function Nt(tt, jt, bt, dt, qt) {
      tt.fill(0);
      const Kt = function(tt, jt) {
          const bt = Ct(tt);
          if (tt._vpVer === bt && tt._vpAspect === jt) return tt._vpCache;
          const dt = tt._vpCache;
          return function(tt, jt, bt, dt, qt, Kt) {
            const Wt = bt[dt],
              Dt = bt[dt + 1],
              Qt = bt[dt + 2],
              Ct = bt[dt + 3],
              Jt = bt[dt + 4],
              Vt = bt[dt + 5],
              pt = bt[dt + 6],
              It = bt[dt + 7],
              Tt = bt[dt + 8],
              nt = bt[dt + 9],
              ot = bt[dt + 10],
              rt = bt[dt + 11],
              it = bt[dt + 12],
              Rt = bt[dt + 13],
              zt = bt[dt + 14],
              lt = bt[dt + 15];
            let Bt = qt[Kt],
              Yt = qt[Kt + 1],
              Nt = qt[Kt + 2],
              vt = qt[Kt + 3];
            tt[jt] = Wt * Bt + Jt * Yt + Tt * Nt + it * vt, tt[jt + 1] = Dt * Bt + Vt * Yt + nt * Nt + Rt * vt, tt[jt + 2] = Qt * Bt + pt * Yt + ot * Nt + zt * vt, tt[jt + 3] = Ct * Bt + It * Yt + rt * Nt + lt * vt, Bt = qt[Kt + 4], Yt = qt[Kt + 5], Nt = qt[Kt + 6], vt = qt[Kt + 7], tt[jt + 4] = Wt * Bt + Jt * Yt + Tt * Nt + it * vt, tt[jt + 5] = Dt * Bt + Vt * Yt + nt * Nt + Rt * vt, tt[jt + 6] = Qt * Bt + pt * Yt + ot * Nt + zt * vt, tt[jt + 7] = Ct * Bt + It * Yt + rt * Nt + lt * vt, Bt = qt[Kt + 8], Yt = qt[Kt + 9], Nt = qt[Kt + 10], vt = qt[Kt + 11], tt[jt + 8] = Wt * Bt + Jt * Yt + Tt * Nt + it * vt, tt[jt + 9] = Dt * Bt + Vt * Yt + nt * Nt + Rt * vt, tt[jt + 10] = Qt * Bt + pt * Yt + ot * Nt + zt * vt, tt[jt + 11] = Ct * Bt + It * Yt + rt * Nt + lt * vt, Bt = qt[Kt + 12], Yt = qt[Kt + 13], Nt = qt[Kt + 14], vt = qt[Kt + 15], tt[jt + 12] = Wt * Bt + Jt * Yt + Tt * Nt + it * vt, tt[jt + 13] = Dt * Bt + Vt * Yt + nt * Nt + Rt * vt, tt[jt + 14] = Qt * Bt + pt * Yt + ot * Nt + zt * vt, tt[jt + 15] = Ct * Bt + It * Yt + rt * Nt + lt * vt
          }(dt, 0, Jt(tt, jt), 0, Dt(tt), 0), tt._vpVer = bt, tt._vpAspect = jt, dt
        }(dt, qt),
        Wt = Dt(dt),
        Qt = dt.worldMatrix;
      Yt(tt, Kt, 0), Yt(tt, Wt, 16), jt.useFloatingOrigin ? (tt[32] = 0, tt[33] = 0, tt[34] = 0) : (tt[32] = Qt[12], tt[33] = Qt[13], tt[34] = Qt[14]), tt[87] = jt.canvas.width;
      const Vt = bt.imageProcessing;
      tt[76] = Vt.exposure, tt[77] = Vt.contrast, tt[78] = bt._envTextures?.lodGenerationScale ?? .8, tt[79] = +Vt.toneMappingEnabled, tt[37] = jt.canvas.height
    }

    function vt(tt, jt) {
      return {
        _renderables: tt,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: jt
      }
    }

    function Ot(tt, jt, bt) {
      tt.clr ??= !0;
      const qt = tt.rt._descriptor,
        Kt = tt.depth?._descriptor,
        Qt = {
          _colorFormat: qt.format,
          _depthStencilFormat: Kt?.dFormat ?? qt.dFormat,
          _depthCompare: qt.depthCompare ?? Kt?.depthCompare,
          _sampleCount: qt.samples
        },
        Jt = {
          loadOp: "clear",
          storeOp: "store"
        },
        Vt = {
          ...vt([], -1),
          name: tt.name,
          _config: tt,
          _ownsTargets: !tt.sharedRt,
          engine: jt,
          xT: bt,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [Jt]
          },
          _colorAttachment: Jt,
          _sceneUBO: pt(jt, 368),
          _suData: new Wt.c(92),
          _sceneUboCacheKey: [],
          _targetSignature: Qt,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Vt._disposed) throw new Error("RenderTask has been disposed.");
            Vt._recordExplicit ? Vt._recordExplicit(Vt, !0) : Ht(Vt, !1 !== tt.autoMirror ? bt._renderables.slice() : Vt._renderables, !0)
          },
          execute: () => function(tt, jt, bt) {
            if (!1 === tt.enabled) return 0;
            const dt = tt.xT;
            ! function(tt, jt, bt) {
              const dt = tt.xT;
              !1 !== tt._config.autoMirror && tt._lastVersion !== dt._renderableVersion && Ht(tt, dt._renderables.slice());
              st(tt, jt);
              const qt = tt._updateContext,
                Kt = tt._config.cam ?? dt.camera;
              bt._colorFormat && (tt._config._skipClusteredLights || dt._clusteredLightUpdater?.(Kt, qt.targetWidth, qt.targetHeight), function(tt, jt) {
                const bt = Bt(tt, jt),
                  dt = zt(jt.lights) + (tt._lightFoVersion?.(jt) ?? 0),
                  qt = jt._lightListVersion ?? 0;
                dt === bt.lL && qt === bt._listVersion && jt.lights.length === bt._lightCount || (bt.lL = dt, bt._listVersion = qt, bt._lightCount = jt.lights.length, lt(bt._scratch, jt.lights), tt._applyLightFoOffset?.(bt._scratch, jt), tt._device.queue.writeBuffer(bt._buffer, 0, bt._scratch)), bt._buffer
              }(jt, dt));
              (function(tt, jt, bt, dt) {
                if (!dt) return;
                const qt = dt.viewport,
                  Kt = tt._config.rt,
                  Wt = (tt._config.cs ? jt.canvas.width / jt.canvas.height : Kt._width / Kt._height) * (qt ? qt.width / qt.height : 1),
                  Dt = bt.fog,
                  Qt = bt.imageProcessing,
                  Jt = Ct(dt),
                  Vt = bt._envTextures,
                  pt = tt._sceneUboCacheKey;
                if (pt[0] === dt && pt[1] === Dt && pt[2] === Jt && pt[3] === Wt && pt[4] === Qt.exposure && pt[5] === Qt.contrast && pt[6] === Vt) return;
                pt[0] = dt, pt[1] = Dt, pt[2] = Jt, pt[3] = Wt, pt[4] = Qt.exposure, pt[5] = Qt.contrast, pt[6] = Vt;
                const It = tt._suData;
                Nt(It, jt, bt, dt, Wt);
                const Tt = bt._sceneUboContributors;
                if (Tt)
                  for (const Ct of Tt) Ct(It, bt);
                jt._device.queue.writeBuffer(tt._sceneUBO, 0, It)
              })(tt, jt, dt, Kt), qt.I9 = Kt, tt._batchState?._reset(), mt(tt._opaqueBindings, qt), mt(tt._directBindings, qt), mt(tt._transparentBindings, qt), tt._batchState?._flush(jt),
                function(tt, jt) {
                  const bt = tt._transparentBindings;
                  if (bt.length <= 1 || !jt) return;
                  const dt = Dt(jt);
                  for (const qt of bt) {
                    const tt = qt.renderable._worldCenter;
                    qt._sortDistance = tt ? tt[0] * dt[2] + tt[1] * dt[6] + tt[2] * dt[10] + dt[14] : 0
                  }
                  bt.sort(St)
                }(tt, Kt)
            }(tt, jt, bt);
            const qt = tt._colorAttachment,
              Kt = tt._config;
            Kt.rt._colorView && (Kt.rt === dt.surface.scRT && (qt.view = Kt.rt._colorView), qt.resolveTarget = Kt.rst?._colorView ?? void 0, qt.clearValue = Kt.clrColor ?? dt.clearColor, qt.loadOp = Kt.clr ? "clear" : "load");
            if (tt._executeWithTransmission) return tt._executeWithTransmission(bt._sampleCount);
            const Wt = jt._currentEncoder.beginRenderPass(tt._renderPassDescriptor),
              Qt = ct(tt, Wt);
            return Wt.end(), Qt
          }(Vt, jt, Qt),
          dispose() {
            if (Vt._disposed) return;
            Vt._disposed = !0;
            const jt = Vt._pendingMeshes;
            jt && (jt.length = 0);
            for (const tt of Vt._renderables) Vt._retireRenderable?.(Vt.engine, tt);
            Vt._passes.length = Vt._opaqueBindings.length = Vt._directBindings.length = 0, Vt._transparentBindings.length = Vt._renderables.length = Vt._ob.length = 0, Vt._ownsTargets && ((0, dt.d)(tt.rt), (0, dt.d)(tt.rst)), tt.depth?._eager || (0, dt.d)(tt.depth);
            const bt = Vt._sceneUBO;
            (0, It.i)(Vt.engine, (() => bt.destroy())), Vt._batchState?._release(Vt.engine), Vt._batchState = void 0
          }
        };
      return Vt
    }

    function St(tt, jt) {
      return jt._sortDistance - tt._sortDistance || tt.renderable.order - jt.renderable.order
    }

    function Mt(tt, jt) {
      return tt.renderable.order - jt.renderable.order
    }

    function Ht(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt._renderables,
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        qt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Kt = arguments.length > 4 ? arguments[4] : void 0;
      const Wt = tt._config,
        Dt = Wt.rt,
        Qt = tt._batchState,
        Ct = vt(jt, tt.xT._renderableVersion);
      if (bt) {
        const jt = (jt, bt) => {
          jt && (bt || tt._ownsTargets || jt._eager) && (0, dt.c)(jt, tt.engine)
        };
        jt(Dt), Dt._descriptor.samples > 1 && jt(Wt.rst), jt(Wt.depth, !0)
      }
      const {
        _opaqueBindings: Jt,
        _directBindings: Vt,
        _transparentBindings: pt
      } = Ct;
      try {
        for (const bt of jt) {
          const jt = bt.bind(tt.engine, tt._targetSignature);
          Ct._batchState = tt._targetSignature._collectBatches?.(Ct._batchState, jt), bt.isTransparent || bt._transmissive ? pt.push(jt) : bt._direct ? Vt.push(jt) : Jt.push(jt)
        }
        Jt.sort(Mt), Vt.sort(Mt), bt && st(tt, tt.engine, !1)
      } catch (It) {
        throw Ct._batchState?._release(void 0, Kt ?? [Qt]), It
      }
      return bt && (! function(tt, jt) {
        const bt = tt._config,
          dt = tt._colorAttachment;
        dt.view = jt._colorView, tt._renderPassDescriptor.colorAttachments = jt._colorView ? [dt] : [];
        const qt = bt.depth ?? jt,
          Kt = qt._depthView;
        let Wt;
        if (Kt) {
          const tt = qt._descriptor,
            jt = (bt.depth ? qt._eager : !1 === bt.depthClear) ? "load" : "clear";
          Wt = {
            view: Kt,
            depthClearValue: tt.depthClearValue ?? 0,
            depthLoadOp: jt,
            depthStoreOp: "store"
          }, tt.dFormat?.includes("stencil") && (Wt.stencilClearValue = 0, Wt.stencilLoadOp = jt, Wt.stencilStoreOp = "store")
        }
        tt._renderPassDescriptor.depthStencilAttachment = Wt
      }(tt, Dt), tt._updateContext.targetWidth = Dt._width, tt._updateContext.targetHeight = Dt._height), qt && (Object.assign(tt, Ct), Qt?._release(tt.engine, [Ct._batchState])), Ct
    }

    function ct(tt, jt) {
      const bt = tt.engine,
        dt = tt._config,
        Kt = dt.rt,
        Wt = tt.xT,
        Dt = tt._opaqueBindings,
        Qt = tt._ob,
        Ct = tt._sceneBG;
      if (function(tt, jt, bt, dt) {
          const qt = jt?.viewport;
          if (!qt) return;
          const Kt = Math.floor(qt.x * bt),
            Wt = Math.floor((1 - qt.y - qt.height) * dt),
            Dt = Math.ceil((qt.x + qt.width) * bt) - Kt,
            Qt = Math.ceil((1 - qt.y) * dt) - Wt;
          tt.setViewport(Kt, Wt, Dt, Qt, 0, 1), tt.setScissorRect(Kt, Wt, Dt, Qt)
        }(jt, dt.cam ?? Wt.camera, Kt._width, Kt._height), jt.setBindGroup(0, Ct), tt._lastVis !== qt.b || !Qt.length) {
        const jt = Kt._descriptor,
          dt = bt._device.createRenderBundleEncoder({
            colorFormats: jt.format ? [jt.format] : [],
            depthStencilFormat: tt._targetSignature._depthStencilFormat,
            sampleCount: jt.samples
          });
        dt.setBindGroup(0, Ct), et(dt, Dt, bt), Qt[0] = dt.finish(), tt._lastVis = qt.b
      }
      let Jt = Dt.length;
      return jt.executeBundles(Qt), jt.setBindGroup(0, Ct), Jt += et(jt, tt._directBindings, bt), Jt += et(jt, tt._transparentBindings, bt), Jt
    }

    function st(tt, jt) {
      let bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const dt = Bt(jt, tt.xT)._buffer;
      if (dt === tt._lightsUBO) return;
      const qt = jt._device.createBindGroup({
        layout: nt(jt),
        entries: [{
          binding: 0,
          resource: {
            buffer: tt._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: dt
          }
        }]
      });
      tt._lightsUBO = dt, tt._sceneBG = qt, bt && (tt._ob = [])
    }

    function mt(tt, jt) {
      for (const bt of tt) bt.update?.(jt)
    }

    function et(tt, jt, bt) {
      let dt = null,
        qt = 0;
      for (const Kt of jt) {
        const jt = Kt.renderable.mesh;
        jt && !1 === jt.visible || (Kt.pipeline !== dt && (tt.setPipeline(Kt.pipeline), dt = Kt.pipeline), qt += Kt.draw(tt, bt))
      }
      return qt
    }

    function Ut(tt) {
      const jt = tt._materialSwapQueue;
      if (!jt[0] || tt._runtimeBuilds?.w) return;
      let dt, qt, Kt;
      const Wt = tt._renderables;
      for (const bt of jt) {
        const jt = bt.material;
        if (!jt) continue;
        const Dt = bt._runtimeThinBuild;
        if (Dt) {
          qt = Dt(tt, bt, qt);
          continue
        }
        const Qt = tt._groups.get(jt._buildGroup),
          Ct = Qt?.r;
        if (!Ct) {
          (Kt ??= []).push(bt);
          continue
        }
        if (Qt._w?.(bt)) {
          (Kt ??= []).push([bt, jt]);
          continue
        }
        const Jt = tt._meshDisposables.get(bt);
        Jt && (tt._meshDisposables.delete(bt), (0, It.i)(tt.surface.engine, (() => Jt.forEach((tt => tt())))));
        const Vt = Qt.o;
        let pt;
        for (let tt = Wt.length; tt--;) Wt[tt].mesh === bt && (pt = Wt.splice(tt, 1)[0]);
        jt._csmGen = -~jt._csmGen;
        const Tt = Ct(tt, bt);
        if (Vt) {
          const tt = Vt.indexOf(pt);
          tt < 0 ? Vt.push(Tt) : Vt[tt] = Tt
        }
        dt = Wt.push(Tt)
      }
      if (dt && (Wt.sort(((tt, jt) => tt.order - jt.order)), tt._renderableVersion++, tt._materialEpoch++), jt.length = 0, !Kt) return qt;
      const Dt = Kt;
      return bt.e(681).then((() => bt(64768))).then((jt => {
        let {
          C: bt
        } = jt;
        return bt(tt, Dt, qt)
      }), (jt => {
        const bt = tt._runtimeBuilds;
        bt ? bt._x(jt) : console.error(jt)
      }))
    }
    var Gt = null;

    function xt(tt, jt) {
      const bt = tt.engine,
        qt = {
          _kind: "xT",
          surface: tt,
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
            bt.useFloatingOrigin && qt.camera && !qt.camera._useFloatingOrigin && (qt.camera._useFloatingOrigin = !0, qt.camera._viewVer = -1, qt.camera._vpVer = -1);
            const tt = qt.fixedDeltaMs > 0 ? qt.fixedDeltaMs : bt._currentDelta,
              jt = bt._currentEncoder;
            let dt = 0;
            for (const bt of qt._beforeRender) bt(tt);
            qt._materialSwapQueue.length && Ut(qt);
            for (const Kt of qt._prePasses) dt += Kt.execute(jt, bt);
            for (const Kt of qt._uniformUpdaters) Kt.update(bt);
            qt._drawCallsPre = dt
          },
          _record: () => qt._frameGraph.execute(),
          _resize() {
            qt._frameGraph.build()
          }
        },
        Wt = function() {
          const tt = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let jt = 0; jt < tt._tasks.length; jt++) Kt(tt, tt._tasks[jt]);
              for (const jt of tt._tasks)
                for (const tt of jt._passes) tt._initialize()
            },
            execute() {
              let jt = 0;
              for (const bt of tt._tasks)
                if (!1 !== bt.executionEnabled)
                  if (bt.execute) jt += bt.execute();
                  else
                    for (const tt of bt._passes) jt += tt._execute();
              return jt
            },
            dispose() {
              for (const jt of tt._tasks) jt.dispose();
              tt._tasks.length = 0, tt._currentProcessedTask = null
            }
          };
          return tt
        }();
      if (qt._frameGraph = Wt, !1 !== jt?.defaultRenderTask) {
        const jt = tt.msaaSamples > 1,
          Kt = jt ? (0, dt.b)({
            lbl: "scene-color",
            format: tt.format,
            dFormat: "depth24plus-stencil8",
            samples: tt.msaaSamples,
            size: tt
          }) : tt.scRT,
          Dt = jt ? void 0 : (0, dt.b)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: tt
          });
        ! function(tt, jt) {
          tt._tasks.push(jt)
        }(Wt, Ot({
          name: "xT",
          rt: Kt,
          rst: jt ? tt.scRT : void 0,
          depth: Dt
        }, bt, qt))
      }
      return qt._disposables.push((() => Wt.dispose())), qt
    }
    async function ht(tt) {
      const jt = tt;
      for (jt._built || (jt._materialSwapQueue.length = 0); jt._deferredBuilders.length;) {
        const tt = jt._deferredBuilders.splice(0);
        await Promise.all(tt.map((tt => tt())))
      }
      await Ut(jt), Gt?.get(jt)?.() || (jt._runtimeBuilds?._e(), jt._renderableVersion++, jt._built = !0), await (jt._rebuildHook?.(jt))
    }
    var Zt = null;
    async function Pt(tt) {
      const jt = tt,
        dt = jt.surface;
      (0, qt.e)(dt, jt) || (await ht(tt), jt._renderables.sort(ut), await Promise.all(jt._frameGraph._tasks.map((tt => tt._preload?.()))), Zt && await Zt(jt), jt._frameGraph.build(), dt._renderingContexts[0] && (await bt.e(679).then((() => bt(64756)))).configureSwapchainOverlayScene(dt, jt), Gt?.get(jt)?.() || (0, qt.f)(dt, jt))
    }
    var ut = (tt, jt) => tt.order - jt.order
  },
  54056: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      g: () => Jt
    });
    var dt = bt(54015),
      qt = bt(54024),
      Kt = bt(54027),
      Wt = bt(54035),
      Dt = bt(54042),
      Qt = bt(54046);

    function Ct(tt, jt, bt) {
      let Dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (jt < 1 || bt < 1) && (0, dt.b)(676, jt, bt);
      const Ct = tt._device,
        Jt = Dt.mipMaps ?? !1,
        Vt = Dt.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        pt = Jt ? (0, Qt.d)(jt, bt) : 1,
        It = Ct.createTexture({
          size: {
            width: jt,
            height: bt
          },
          format: Vt,
          mipLevelCount: pt,
          usage: qt.g.TEXTURE_BINDING | qt.g.COPY_DST | qt.g.RENDER_ATTACHMENT
        }),
        Tt = {
          addressModeU: Dt.addressModeU ?? "clamp-to-edge",
          addressModeV: Dt.addressModeV ?? "clamp-to-edge",
          minFilter: Dt.minFilter ?? "linear",
          magFilter: Dt.magFilter ?? "linear",
          mipmapFilter: Jt ? "linear" : "nearest"
        },
        nt = (0, Wt.c)(tt, Tt),
        ot = {
          texture: It,
          view: It.createView(),
          sampler: nt,
          width: jt,
          height: bt
        };
      return (0, Kt.d)(ot), tt._dlr && tt._dlr.t(ot, {
        kind: "dynamic",
        width: jt,
        height: bt,
        format: Vt,
        levels: pt,
        samplerDesc: Tt,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), ot
    }

    function Jt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const qt = dt.invertY ?? !0,
        Kt = dt.premultiplyAlpha ?? !1;
      tt._device.queue.copyExternalImageToTexture({
        source: bt,
        flipY: qt
      }, {
        texture: jt.texture,
        premultipliedAlpha: Kt
      }, [jt.width, jt.height]);
      const Wt = jt._recoverySource;
      Wt && "dynamic" === Wt.kind && (Wt.source = bt, Wt.flipY = qt, Wt.premultipliedAlpha = Kt), jt.texture.mipLevelCount > 1 && (0, Dt.generateMipmaps)(tt, jt.texture)
    }
  },
  54054: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt
    });
    var dt = bt(54015),
      qt = bt(54024),
      Kt = bt(54027),
      Wt = bt(54035),
      Dt = bt(54046);
    async function Qt(tt, jt) {
      let Qt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [Ct, Jt] = function(tt) {
        const jt = tt,
          bt = [
            [jt.displayWidth, jt.displayHeight],
            [jt.videoWidth, jt.videoHeight],
            [jt.naturalWidth, jt.naturalHeight],
            [jt.width, jt.height]
          ];
        for (const [dt, qt] of bt)
          if (void 0 !== dt && void 0 !== qt && Number.isInteger(dt) && Number.isInteger(qt) && dt > 0 && qt > 0) return [dt, qt];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(jt), [Vt, pt] = function(tt, jt, bt) {
        if (void 0 === bt) return [tt, jt];
        if (!Number.isInteger(bt) || bt < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${bt})`);
        if (Math.max(tt, jt) <= bt) return [tt, jt];
        const dt = bt / Math.max(tt, jt);
        return tt >= jt ? [bt, Math.max(1, Math.round(jt * dt))] : [Math.max(1, Math.round(tt * dt)), bt]
      }(Ct, Jt, Qt.maxDimension), It = Qt.mipMaps ?? !0, Tt = Qt.premultiplyAlpha ?? !1;
      let nt = jt,
        ot = null;
      const rt = {
        texture: null
      };
      try {
        Vt === Ct && pt === Jt || (ot = await createImageBitmap(jt, {
          resizeWidth: Vt,
          resizeHeight: pt,
          resizeQuality: "high",
          premultiplyAlpha: Tt ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), nt = ot);
        const it = tt._device,
          Rt = Qt.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          zt = It ? (0, Dt.d)(Vt, pt) : 1,
          lt = zt > 1 ? (await Promise.resolve().then((() => bt(54042)))).generateMipmaps : null,
          Bt = {
            addressModeU: Qt.addressModeU ?? "repeat",
            addressModeV: Qt.addressModeV ?? "repeat",
            minFilter: Qt.minFilter ?? "linear",
            magFilter: Qt.magFilter ?? "linear",
            mipmapFilter: It ? "linear" : "nearest"
          };
        Bt.maxAnisotropy = "linear" === Bt.minFilter && "linear" === Bt.magFilter && "linear" === Bt.mipmapFilter ? 4 : 1;
        const Yt = Qt.invertY ?? !0,
          Nt = async jt => {
            let bt;
            it.pushErrorScope("validation"), it.pushErrorScope("out-of-memory");
            let Kt = null;
            try {
              const bt = rt.texture = it.createTexture({
                size: {
                  width: Vt,
                  height: pt
                },
                format: Rt,
                mipLevelCount: zt,
                usage: qt.g.TEXTURE_BINDING | qt.g.COPY_DST | qt.g.RENDER_ATTACHMENT
              });
              it.queue.copyExternalImageToTexture({
                source: jt,
                flipY: Yt
              }, {
                texture: bt,
                premultipliedAlpha: Tt
              }, {
                width: Vt,
                height: pt
              }), lt && lt(tt, bt), Kt = (0, Wt.c)(tt, Bt)
            } catch (It) {
              bt = It
            }
            const [Dt, Qt] = await Promise.all([it.popErrorScope(), it.popErrorScope()]);
            if (bt) throw bt;
            const Ct = Qt ?? Dt;
            if (Ct) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${Ct.message}`, {
              cause: Ct
            });
            const Jt = rt.texture;
            return Jt && Kt || (0, dt.b)(677), {
              texture: Jt,
              view: Jt.createView(),
              sampler: Kt,
              width: Vt,
              height: pt
            }
          }, vt = await (tt._dlr?.x(nt, Vt, pt, Rt, zt, Bt, Yt, Tt, Nt)) ?? await Nt(nt);
        return (0, Kt.d)(vt), vt
      } catch (it) {
        throw rt.texture?.destroy(), it
      } finally {
        ot?.close()
      }
    }
  },
  54042: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      generateMipmaps: () => It,
      recordMipmaps: () => Tt
    });
    var dt = bt(54024),
      qt = bt(54035),
      Kt = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Wt = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      Dt = null,
      Qt = null,
      Ct = null,
      Jt = null,
      Vt = null;

    function pt(tt) {
      const jt = tt._device;
      jt !== Vt && (Dt?.clear(), Dt = null, Qt = null, Ct = null, Jt = null, Vt = null, Vt = jt), Qt ??= jt.createShaderModule({
        code: Wt
      }), Ct ??= function(tt) {
        return (0, qt.c)(tt, Kt)
      }(tt), Jt ??= jt.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: dt.f.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: dt.f.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function It(tt, jt, bt) {
      const dt = tt._device,
        qt = dt.createCommandEncoder();
      Tt(tt, jt, qt, bt), dt.queue.submit([qt.finish()])
    }

    function Tt(tt, jt, bt, dt) {
      if (jt.mipLevelCount <= 1) return;
      const qt = tt._device,
        Kt = function(tt, jt) {
          const bt = tt._device;
          pt(tt), Dt ??= new Map;
          let dt = Dt.get(jt);
          return dt || (dt = bt.createRenderPipeline({
            layout: bt.createPipelineLayout({
              bindGroupLayouts: [Jt]
            }),
            vertex: {
              module: Qt,
              entryPoint: "vs"
            },
            fragment: {
              module: Qt,
              entryPoint: "fs",
              targets: [{
                format: jt
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), Dt.set(jt, dt)), dt
        }(tt, jt.format),
        Wt = null != dt ? {
          dimension: "2d",
          baseArrayLayer: dt,
          arrayLayerCount: 1
        } : {};
      for (let Dt = 1; Dt < jt.mipLevelCount; Dt++) {
        const tt = jt.createView({
            baseMipLevel: Dt - 1,
            mipLevelCount: 1,
            ...Wt
          }),
          dt = jt.createView({
            baseMipLevel: Dt,
            mipLevelCount: 1,
            ...Wt
          }),
          Qt = qt.createBindGroup({
            layout: Jt,
            entries: [{
              binding: 0,
              resource: tt
            }, {
              binding: 1,
              resource: Ct
            }]
          }),
          Vt = bt.beginRenderPass({
            colorAttachments: [{
              view: dt,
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
        Vt.setPipeline(Kt), Vt.setBindGroup(0, Qt), Vt.draw(3), Vt.end()
      }
    }
  },
  54046: (tt, jt, bt) => {
    function dt(tt, jt) {
      return Math.floor(Math.log2(Math.max(tt, jt))) + 1
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  54007: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      f: () => Jt
    });
    var dt = bt(54015),
      qt = bt(54024),
      Kt = bt(54027),
      Wt = bt(54035),
      Dt = bt(54042),
      Qt = bt(54046);

    function Ct(tt, jt, bt, Dt) {
      let Ct = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (jt < 1 || bt < 1 || Dt < 1) && (0, dt.b)(722, jt, bt, Dt);
      const Jt = tt._device,
        Vt = Ct.mipMaps ?? !0,
        pt = Ct.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        It = Jt.createTexture({
          size: {
            width: jt,
            height: bt,
            depthOrArrayLayers: Dt
          },
          dimension: "2d",
          format: pt,
          mipLevelCount: Vt ? (0, Qt.d)(jt, bt) : 1,
          usage: qt.g.TEXTURE_BINDING | qt.g.COPY_DST | qt.g.RENDER_ATTACHMENT
        }),
        Tt = (0, Wt.c)(tt, {
          addressModeU: Ct.addressModeU ?? "repeat",
          addressModeV: Ct.addressModeV ?? "repeat",
          minFilter: Ct.minFilter ?? "linear",
          magFilter: Ct.magFilter ?? "linear",
          mipmapFilter: Vt ? "linear" : "nearest"
        }),
        nt = {
          texture: It,
          view: It.createView({
            dimension: "2d-array"
          }),
          sampler: Tt,
          width: jt,
          height: bt,
          layers: Dt
        };
      return (0, Kt.d)(nt), nt
    }

    function Jt(tt, jt, bt, qt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (bt < 0 || bt >= jt.layers || (0 | bt) !== bt) && (0, dt.b)(723, jt.layers, bt);
      const Wt = Kt.invertY ?? !0,
        Qt = Kt.premultiplyAlpha ?? !1;
      tt._device.queue.copyExternalImageToTexture({
        source: qt,
        flipY: Wt
      }, {
        texture: jt.texture,
        origin: [0, 0, bt],
        premultipliedAlpha: Qt
      }, [jt.width, jt.height, 1]), jt.texture.mipLevelCount > 1 && (0, Dt.generateMipmaps)(tt, jt.texture, bt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);