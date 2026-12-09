export const id = 671;
export const ids = [671];
export const modules = {
  57882: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(57872),
      Rt = ht(57889);

    function At(tt) {
      (0, Rt.b)(tt), (0, Lt.s)(tt);
      const pt = tt._surfaces;
      for (const ht of pt) ht._renderingContexts.length = 0, ht._ro?.disconnect(), ht._context.unconfigure();
      pt.length = 0;
      try {
        tt._disposeManagedResources?.(), tt._disposeStorageBuffers?.()
      } finally {
        tt._device.destroy()
      }
    }
  },
  57872: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt,
      h: () => it,
      k: () => Ot,
      n: () => rt,
      p: () => It,
      q: () => qt,
      s: () => ot
    });
    var Lt = ht(57832);
    var Rt = "Babylon Lite v1.32.0",
      At = ht(57878);

    function bt(tt) {
      return "clientWidth" in tt
    }
    var Ut = 1;

    function Gt(tt, pt, ht) {
      const Gt = pt.getContext("webgpu");
      Gt || (0, Lt.b)(54), bt(pt) && pt.setAttribute("data-engine", Rt);
      const et = ht?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        kt = ht?.srgb ? (mt = et).endsWith("-srgb") ? mt : `${mt}-srgb` : et;
      var mt;
      const Tt = ht?.alphaMode ?? "opaque";
      Gt.configure({
        device: tt._device,
        format: et,
        alphaMode: Tt,
        viewFormats: [kt]
      });
      const Ot = 1 === ht?.msaaSamples ? 1 : 4,
        rt = (0, At.c)({
          lbl: "swapchain",
          format: kt,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return rt._eager = !0, {
        engine: tt,
        canvas: pt,
        format: kt,
        msaaSamples: Ot,
        scRT: rt,
        maxDevicePixelRatio: ht?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: Ut++,
        _context: Gt,
        _configureFormat: et,
        _alphaMode: Tt,
        _renderingContexts: []
      }
    }

    function et(tt) {
      const pt = tt._context.getCurrentTexture(),
        ht = tt.scRT;
      ht._colorTexture = pt, ht._colorView = pt.createView({
        format: tt.format
      }), ht._width = pt.width, ht._height = pt.height
    }

    function kt(tt) {
      const pt = tt.canvas;
      if (!bt(pt)) return;
      const ht = tt._w ?? pt.clientWidth,
        Lt = tt._h ?? pt.clientHeight;
      if (!(ht > 0 && Lt > 0)) return;
      const Rt = Math.min(globalThis.devicePixelRatio || 1, tt.maxDevicePixelRatio);
      mt(tt, ht * Rt | 0, Lt * Rt | 0)
    }

    function mt(tt, pt, ht) {
      const Lt = tt.canvas,
        Rt = 0 | pt,
        At = 0 | ht;
      if (Rt > 0 && At > 0 && (Rt !== Lt.width || At !== Lt.height)) {
        Lt.width = Rt, Lt.height = At, tt.scRT._width = Rt, tt.scRT._height = At;
        for (const pt of tt._renderingContexts) pt._resize?.()
      }
    }
    var Tt = 0;

    function Ot(tt, pt) {
      return -1 !== tt._renderingContexts.indexOf(pt)
    }

    function rt(tt, pt) {
      return -1 === tt._renderingContexts.indexOf(pt) && (tt._renderingContexts.push(pt), !0)
    }
    var ft = null;
    var Kt = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function it(tt, pt) {
      const At = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...ft ? ft() : {}
      });
      At || (0, Lt.b)(47);
      const bt = ft?.deviceFeatures?.(At, pt) ?? function(tt) {
          return Kt.filter((pt => tt.features.has(pt)))
        }(At),
        Ut = await At.requestDevice({
          requiredFeatures: bt,
          requiredLimits: pt?.requiredLimits
        });
      console.log(`${Rt} - WebGPU engine`);
      const mt = !!pt?.useHighPrecisionMatrix,
        Tt = !!pt?.useFloatingOrigin;
      if (Tt && !mt && (0, Lt.b)(48), mt) {
        const {
          allocateF64Mat4: tt
        } = await ht.e(723).then((() => ht(68519)));
        0
      }
      let Ot, rt, it, qt;
      if (Tt) {
        const [{
          wrapRenderableForFO: tt,
          lightFoVersion: pt,
          applyLightFoOffset: Lt
        }, {
          makePackMeshWorld: Rt
        }] = await Promise.all([ht.e(724).then((() => ht(68526))), ht.e(725).then((() => ht(68535)))]);
        Ot = tt, rt = Rt, it = pt, qt = Lt
      }
      const ot = {
          _device: Ut
        },
        It = [ot];
      return Object.assign(ot, {
        engine: ot,
        surfaces: It,
        _surfaces: It,
        _device: Ut,
        _options: pt,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: mt,
        useFloatingOrigin: Tt,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: Ot,
        _makePackMeshWorld: rt,
        _lightFoVersion: it,
        _applyLightFoOffset: qt
      }, Gt(ot, tt, pt)), kt(ot), et(ot), ot
    }

    function qt(tt, pt, ht) {
      mt(tt, pt, ht)
    }

    function ot(tt) {
      tt._animFrameId && cancelAnimationFrame(tt._animFrameId), tt._animFrameId = 0, tt._renderFn = null, tt._flushGpuRetirements?.(tt)
    }

    function It(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.surfaces;
      if (ht !== tt.surfaces)
        for (let Rt = ht.length; Rt--;) ht[Rt].engine !== tt && (0, Lt.b)(49);
      Qt(tt, pt, ht)
    }

    function Qt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt._surfaces,
        Lt = 0;
      for (let At = ht.length; At--;) Lt += ht[At]._renderingContexts.length;
      if (!Lt) return tt.drawCallCount = 0, tt._flushGpuRetirements?.(tt);
      const Rt = tt._device.createCommandEncoder({
        label: "frame"
      });
      tt._currentEncoder = Rt, tt._currentDelta = pt;
      try {
        tt._gpuTimerBegin?.(Rt), Lt = 0;
        for (let tt = 0; tt < ht.length; tt++) {
          const pt = ht[tt];
          pt._capturePreFrame?.(pt), et(pt);
          const Rt = pt._renderingContexts;
          for (let tt = 0; tt < Rt.length; tt++) {
            const pt = Rt[tt];
            pt._update(), Lt += pt._drawCallsPre + pt._record()
          }
        }
        const pt = tt._currentEncoder;
        for (let tt = 0; tt < ht.length; tt++) {
          const Lt = ht[tt];
          Lt._captureService?.(Lt, pt)
        }
        tt._gpuTimerEnd?.(pt), tt._cbs[0] = pt.finish(), tt._device.queue.submit(tt._cbs), tt._flushGpuRetirements?.(tt), tt.drawCallCount = Lt, tt._gpuTimerResolve?.()
      } finally {
        tt._currentEncoder = void 0
      }
    }
  },
  57836: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      f: () => At,
      i: () => Lt
    });
    var Lt = globalThis.GPUTextureUsage,
      Rt = globalThis.GPUBufferUsage,
      At = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  57889: (tt, pt, ht) => {
    function Lt(tt) {
      Rt(tt.splice(0))
    }

    function Rt(tt) {
      for (const ht of tt) try {
        ht()
      } catch (pt) {
        console.error("GPU resource retirement failed.", pt)
      }
    }

    function At(tt, pt) {
      tt._flushGpuRetirements ??= bt, (tt._retirements ??= []).push(pt)
    }

    function bt(tt) {
      const pt = tt._retirements;
      if (!pt) return;
      tt._retirements = null;
      const ht = tt._retiring ??= new Set;
      ht.add(pt), queueMicrotask((() => {
        tt._device.queue.onSubmittedWorkDone().then((() => {
          ht.delete(pt), Lt(pt)
        })).catch((() => {}))
      }))
    }

    function Ut(tt) {
      const pt = tt._retirements,
        ht = tt._retiring;
      tt._retirements = null, tt._retiring = null, pt && Lt(pt), ht?.forEach(Lt)
    }
    ht.d(pt, {
      b: () => Ut,
      f: () => At
    })
  },
  57878: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => bt,
      i: () => Ut
    });
    var Lt = ht(57836);

    function Rt(tt) {
      const pt = tt.size;
      return "canvas" in pt ? pt.canvas : pt
    }

    function At(tt) {
      return {
        _descriptor: tt,
        _resolveSize: Rt,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function bt(tt, pt) {
      if (tt._eager) return void tt._syncEager?.(pt);
      Ut(tt);
      const ht = tt._descriptor,
        {
          width: At,
          height: bt
        } = (tt._resolveSize ?? Rt)(ht);
      tt._width = At, tt._height = bt;
      const Gt = pt._device;
      ht.format && (tt._colorTexture = Gt.createTexture({
        label: ht.lbl,
        size: {
          width: At,
          height: bt
        },
        format: ht.format,
        sampleCount: ht.samples,
        usage: Lt.i.RENDER_ATTACHMENT | Lt.i.TEXTURE_BINDING | Lt.i.COPY_SRC | Lt.i.COPY_DST
      }), tt._colorView = tt._colorTexture.createView()), ht.dFormat && (tt._depthTexture = Gt.createTexture({
        label: ht.lbl,
        size: {
          width: At,
          height: bt
        },
        format: ht.dFormat,
        sampleCount: ht.samples,
        usage: Lt.i.RENDER_ATTACHMENT | Lt.i.TEXTURE_BINDING
      }), tt._depthView = tt._depthTexture.createView())
    }

    function Ut(tt) {
      if (!tt || tt._eager && !tt._disposeAttachments) return;
      const pt = tt._colorTexture,
        ht = tt._depthTexture;
      if (tt._colorTexture = tt._depthTexture = null, tt._colorView = tt._depthView = null, tt._width = tt._height = 0, tt._disposeAttachments) tt._disposeAttachments(pt, ht);
      else try {
        pt?.destroy()
      } finally {
        !1 !== tt._ownsDepthTexture && ht?.destroy()
      }
    }
  },
  57905: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt,
      f: () => Rt,
      i: () => At
    });
    var Lt = Float32Array,
      Rt = Float64Array,
      At = Uint32Array
  },
  57909: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    var Lt = 16
  },
  57832: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = null;

    function Rt(tt) {
      for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Rt = 1; Rt < pt; Rt++) ht[Rt - 1] = arguments[Rt];
      const At = new Error(Lt?.(tt, ht) ?? `#${tt}`);
      throw At.lite = ht, At
    }
  },
  57858: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(57840);

    function Rt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ht = pt.compare,
        Rt = pt.lodMinClamp ?? 0,
        At = pt.lodMaxClamp ?? 32,
        bt = void 0 !== ht || 0 !== Rt || 32 !== At ? `${ht??""}:${Rt}:${At}` : "";
      return (0, Lt.b)(tt, pt, bt)
    }
  },
  57838: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = null;

    function Rt(tt) {
      const pt = Lt ??= new WeakMap;
      pt.set(tt, (pt.get(tt) ?? 0) + 1)
    }

    function At(tt) {
      Rt(tt.texture)
    }
  },
  57840: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut
    });
    var Lt = null,
      Rt = "nearest",
      At = "clamp-to-edge",
      bt = {
        minFilter: Rt,
        magFilter: Rt,
        mipmapFilter: Rt,
        addressModeU: At,
        addressModeV: At,
        addressModeW: At,
        maxAnisotropy: 1
      };

    function Ut(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Rt = tt._device,
        At = Lt ??= new WeakMap;
      let Ut = At.get(Rt);
      Ut || At.set(Rt, Ut = new Map);
      let Gt = ht;
      for (const Lt in bt) {
        const tt = Lt;
        Gt += `:${pt[tt]??bt[tt]}`
      }
      let et = Ut.get(Gt);
      return et || Ut.set(Gt, et = Rt.createSampler(pt)), et
    }
  },
  57898: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ft,
      f: () => Zt
    });
    var Lt = ht(57878),
      Rt = ht(57872);

    function At(tt, pt) {
      pt._passes.length = 0, tt._currentProcessedTask = pt;
      try {
        pt.record()
      } finally {
        tt._currentProcessedTask = null
      }
    }
    var bt = ht(57905);

    function Ut(tt) {
      const pt = tt.worldMatrixVersion;
      if (tt._viewVer === pt) return tt._viewCache;
      const ht = tt._viewCache,
        Lt = tt.worldMatrix,
        Rt = tt._useFloatingOrigin,
        At = Rt ? 0 : Lt[12],
        bt = Rt ? 0 : Lt[13],
        Ut = Rt ? 0 : Lt[14];
      return ht[0] = Lt[0], ht[1] = Lt[4], ht[2] = Lt[8], ht[3] = 0, ht[4] = Lt[1], ht[5] = Lt[5], ht[6] = Lt[9], ht[7] = 0, ht[8] = Lt[2], ht[9] = Lt[6], ht[10] = Lt[10], ht[11] = 0, ht[12] = -(Lt[0] * At + Lt[1] * bt + Lt[2] * Ut), ht[13] = -(Lt[4] * At + Lt[5] * bt + Lt[6] * Ut), ht[14] = -(Lt[8] * At + Lt[9] * bt + Lt[10] * Ut), ht[15] = 1, tt._viewVer = pt, ht
    }
    var Gt = null;

    function et(tt) {
      return tt._projFov === tt.fov && tt._projNear === tt.nearPlane && tt._projFar === tt.farPlane || (tt._projFov = tt.fov, tt._projNear = tt.nearPlane, tt._projFar = tt.farPlane, tt._projRev = (tt._projRev ?? 0) + 1), tt.worldMatrixVersion + (tt._projRev ?? 0)
    }

    function kt(tt, pt) {
      const ht = et(tt);
      if (tt._projVer === ht && tt._projAspect === pt) return tt._projCache;
      const Lt = tt._projCache;
      return null !== Gt && tt.ortho ? Gt(tt, pt, Lt) : function(tt, pt, ht, Lt, Rt) {
        const At = 1 / Math.tan(.5 * pt),
          bt = Rt - Lt;
        tt[0] = At / ht, tt[5] = At, tt[10] = -Lt / bt, tt[11] = 1, tt[14] = Rt * Lt / bt
      }(Lt, tt.fov, pt, tt.nearPlane, tt.farPlane), tt._projVer = ht, tt._projAspect = pt, Lt
    }
    var mt = ht(57836);

    function Tt(tt, pt, ht) {
      return tt._device.createBuffer({
        label: ht,
        size: (Lt = pt, Rt = 16, Math.ceil(Lt / Rt) * Rt),
        usage: mt.d.UNIFORM | mt.d.COPY_DST
      });
      var Lt, Rt
    }
    var Ot = ht(57889),
      rt = null;

    function ft(tt) {
      const pt = tt._device,
        ht = rt ??= new WeakMap;
      let Lt = ht.get(pt);
      return Lt || (Lt = pt.createBindGroupLayout({
        label: "bK",
        entries: [{
          binding: 0,
          visibility: mt.f.VERTEX | mt.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: mt.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), ht.set(pt, Lt)), Lt
    }

    function Kt(tt, pt, ht) {
      const Lt = tt._device,
        Rt = Tt(tt, pt.byteLength, ht);
      try {
        Lt.queue.writeBuffer(Rt, 0, pt.buffer, pt.byteOffset, pt.byteLength)
      } catch (At) {
        throw Rt.destroy(), At
      }
      return Rt
    }
    var it = ht(57909),
      qt = new bt.i(1),
      ot = new bt.b(qt.buffer);

    function It(tt) {
      let pt = 0;
      for (const ht of tt) pt += ht._lightVersion ?? 0;
      return pt
    }

    function Qt(tt, pt) {
      tt.fill(0);
      let ht = 0;
      for (const Lt of pt) {
        if (ht >= it.c) break;
        Lt._writeLightUbo && (Lt._writeLightUbo(tt, 4 + 16 * ht), ht++)
      }
      qt[0] = ht, tt[0] = ot[0]
    }

    function Yt(tt, pt) {
      let ht = pt._lightGpuState;
      const Lt = 16 + 16 * it.c * 4;
      if (ht && ht._byteSize === Lt) return ht;
      const Rt = !ht;
      ht?._buffer.destroy();
      const At = new bt.b(Lt / 4);
      return Qt(At, pt.lights), tt._applyLightFoOffset?.(At, pt), ht = {
        _buffer: Kt(tt, At),
        _scratch: At,
        K8: It(pt.lights) + (tt._lightFoVersion?.(pt) ?? 0),
        _listVersion: pt._lightListVersion ?? 0,
        _lightCount: pt.lights.length,
        _byteSize: Lt
      }, pt._lightGpuState = ht, Rt && pt._disposables.push((() => {
        pt._lightGpuState?._buffer.destroy(), pt._lightGpuState = void 0
      })), ht
    }

    function Bt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Rt = pt;
      if (0 === Lt && 16 === Rt.length) return void tt.set(Rt, ht);
      const At = Lt,
        bt = ht;
      tt[bt + 0] = Rt[At + 0], tt[bt + 1] = Rt[At + 1], tt[bt + 2] = Rt[At + 2], tt[bt + 3] = Rt[At + 3], tt[bt + 4] = Rt[At + 4], tt[bt + 5] = Rt[At + 5], tt[bt + 6] = Rt[At + 6], tt[bt + 7] = Rt[At + 7], tt[bt + 8] = Rt[At + 8], tt[bt + 9] = Rt[At + 9], tt[bt + 10] = Rt[At + 10], tt[bt + 11] = Rt[At + 11], tt[bt + 12] = Rt[At + 12], tt[bt + 13] = Rt[At + 13], tt[bt + 14] = Rt[At + 14], tt[bt + 15] = Rt[At + 15]
    }

    function Dt(tt, pt, ht, Lt, Rt) {
      tt.fill(0);
      const At = function(tt, pt) {
          const ht = et(tt);
          if (tt._vpVer === ht && tt._vpAspect === pt) return tt._vpCache;
          const Lt = tt._vpCache;
          return function(tt, pt, ht, Lt, Rt, At) {
            const bt = ht[Lt],
              Ut = ht[Lt + 1],
              Gt = ht[Lt + 2],
              et = ht[Lt + 3],
              kt = ht[Lt + 4],
              mt = ht[Lt + 5],
              Tt = ht[Lt + 6],
              Ot = ht[Lt + 7],
              rt = ht[Lt + 8],
              ft = ht[Lt + 9],
              Kt = ht[Lt + 10],
              it = ht[Lt + 11],
              qt = ht[Lt + 12],
              ot = ht[Lt + 13],
              It = ht[Lt + 14],
              Qt = ht[Lt + 15];
            let Yt = Rt[At],
              Bt = Rt[At + 1],
              Dt = Rt[At + 2],
              Mt = Rt[At + 3];
            tt[pt] = bt * Yt + kt * Bt + rt * Dt + qt * Mt, tt[pt + 1] = Ut * Yt + mt * Bt + ft * Dt + ot * Mt, tt[pt + 2] = Gt * Yt + Tt * Bt + Kt * Dt + It * Mt, tt[pt + 3] = et * Yt + Ot * Bt + it * Dt + Qt * Mt, Yt = Rt[At + 4], Bt = Rt[At + 5], Dt = Rt[At + 6], Mt = Rt[At + 7], tt[pt + 4] = bt * Yt + kt * Bt + rt * Dt + qt * Mt, tt[pt + 5] = Ut * Yt + mt * Bt + ft * Dt + ot * Mt, tt[pt + 6] = Gt * Yt + Tt * Bt + Kt * Dt + It * Mt, tt[pt + 7] = et * Yt + Ot * Bt + it * Dt + Qt * Mt, Yt = Rt[At + 8], Bt = Rt[At + 9], Dt = Rt[At + 10], Mt = Rt[At + 11], tt[pt + 8] = bt * Yt + kt * Bt + rt * Dt + qt * Mt, tt[pt + 9] = Ut * Yt + mt * Bt + ft * Dt + ot * Mt, tt[pt + 10] = Gt * Yt + Tt * Bt + Kt * Dt + It * Mt, tt[pt + 11] = et * Yt + Ot * Bt + it * Dt + Qt * Mt, Yt = Rt[At + 12], Bt = Rt[At + 13], Dt = Rt[At + 14], Mt = Rt[At + 15], tt[pt + 12] = bt * Yt + kt * Bt + rt * Dt + qt * Mt, tt[pt + 13] = Ut * Yt + mt * Bt + ft * Dt + ot * Mt, tt[pt + 14] = Gt * Yt + Tt * Bt + Kt * Dt + It * Mt, tt[pt + 15] = et * Yt + Ot * Bt + it * Dt + Qt * Mt
          }(Lt, 0, kt(tt, pt), 0, Ut(tt), 0), tt._vpVer = ht, tt._vpAspect = pt, Lt
        }(Lt, Rt),
        bt = Ut(Lt),
        Gt = Lt.worldMatrix;
      Bt(tt, At, 0), Bt(tt, bt, 16), pt.useFloatingOrigin ? (tt[32] = 0, tt[33] = 0, tt[34] = 0) : (tt[32] = Gt[12], tt[33] = Gt[13], tt[34] = Gt[14]), tt[87] = pt.canvas.width;
      const mt = ht.imageProcessing;
      tt[76] = mt.exposure, tt[77] = mt.contrast, tt[78] = ht._envTextures?.lodGenerationScale ?? .8, tt[79] = +mt.toneMappingEnabled, tt[37] = pt.canvas.height
    }

    function Mt(tt, pt) {
      return {
        _renderables: tt,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: pt
      }
    }

    function Ct(tt, pt, ht) {
      tt.clr ??= !0;
      const Rt = tt.rt._descriptor,
        At = tt.depth?._descriptor,
        Gt = {
          _colorFormat: Rt.format,
          _depthStencilFormat: At?.dFormat ?? Rt.dFormat,
          _depthCompare: Rt.depthCompare ?? At?.depthCompare,
          _sampleCount: Rt.samples
        },
        kt = {
          loadOp: "clear",
          storeOp: "store"
        },
        mt = {
          ...Mt([], -1),
          name: tt.name,
          _config: tt,
          _ownsTargets: !tt.sharedRt,
          engine: pt,
          bK: ht,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [kt]
          },
          _colorAttachment: kt,
          _sceneUBO: Tt(pt, 368),
          _suData: new bt.b(92),
          _sceneUboCacheKey: [],
          _targetSignature: Gt,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (mt._disposed) throw new Error("RenderTask has been disposed.");
            mt._recordExplicit ? mt._recordExplicit(mt, !0) : Xt(mt, !1 !== tt.autoMirror ? ht._renderables.slice() : mt._renderables, !0)
          },
          execute: () => function(tt, pt, ht) {
            if (!1 === tt.enabled) return 0;
            const Lt = tt.bK;
            ! function(tt, pt, ht) {
              const Lt = tt.bK;
              !1 !== tt._config.autoMirror && tt._lastVersion !== Lt._renderableVersion && Xt(tt, Lt._renderables.slice());
              dt(tt, pt);
              const Rt = tt._updateContext,
                At = tt._config.cam ?? Lt.camera;
              ht._colorFormat && (tt._config._skipClusteredLights || Lt._clusteredLightUpdater?.(At, Rt.targetWidth, Rt.targetHeight), function(tt, pt) {
                const ht = Yt(tt, pt),
                  Lt = It(pt.lights) + (tt._lightFoVersion?.(pt) ?? 0),
                  Rt = pt._lightListVersion ?? 0;
                Lt === ht.K8 && Rt === ht._listVersion && pt.lights.length === ht._lightCount || (ht.K8 = Lt, ht._listVersion = Rt, ht._lightCount = pt.lights.length, Qt(ht._scratch, pt.lights), tt._applyLightFoOffset?.(ht._scratch, pt), tt._device.queue.writeBuffer(ht._buffer, 0, ht._scratch)), ht._buffer
              }(pt, Lt));
              (function(tt, pt, ht, Lt) {
                if (!Lt) return;
                const Rt = Lt.viewport,
                  At = tt._config.rt,
                  bt = (tt._config.cs ? pt.canvas.width / pt.canvas.height : At._width / At._height) * (Rt ? Rt.width / Rt.height : 1),
                  Ut = ht.fog,
                  Gt = ht.imageProcessing,
                  kt = et(Lt),
                  mt = ht._envTextures,
                  Tt = tt._sceneUboCacheKey;
                if (Tt[0] === Lt && Tt[1] === Ut && Tt[2] === kt && Tt[3] === bt && Tt[4] === Gt.exposure && Tt[5] === Gt.contrast && Tt[6] === mt) return;
                Tt[0] = Lt, Tt[1] = Ut, Tt[2] = kt, Tt[3] = bt, Tt[4] = Gt.exposure, Tt[5] = Gt.contrast, Tt[6] = mt;
                const Ot = tt._suData;
                Dt(Ot, pt, ht, Lt, bt);
                const rt = ht._sceneUboContributors;
                if (rt)
                  for (const et of rt) et(Ot, ht);
                pt._device.queue.writeBuffer(tt._sceneUBO, 0, Ot)
              })(tt, pt, Lt, At), Rt.ypt = At, tt._batchState?._reset(), Wt(tt._opaqueBindings, Rt), Wt(tt._directBindings, Rt), Wt(tt._transparentBindings, Rt), tt._batchState?._flush(pt),
                function(tt, pt) {
                  const ht = tt._transparentBindings;
                  if (ht.length <= 1 || !pt) return;
                  const Lt = Ut(pt);
                  for (const Rt of ht) {
                    const tt = Rt.renderable._worldCenter;
                    Rt._sortDistance = tt ? tt[0] * Lt[2] + tt[1] * Lt[6] + tt[2] * Lt[10] + Lt[14] : 0
                  }
                  ht.sort(jt)
                }(tt, At)
            }(tt, pt, ht);
            const Rt = tt._colorAttachment,
              At = tt._config;
            At.rt._colorView && (At.rt === Lt.surface.scRT && (Rt.view = At.rt._colorView), Rt.resolveTarget = At.rst?._colorView ?? void 0, Rt.clearValue = At.clrColor ?? Lt.clearColor, Rt.loadOp = At.clr ? "clear" : "load");
            if (tt._executeWithTransmission) return tt._executeWithTransmission(ht._sampleCount);
            const bt = pt._currentEncoder.beginRenderPass(tt._renderPassDescriptor),
              Gt = st(tt, bt);
            return bt.end(), Gt
          }(mt, pt, Gt),
          dispose() {
            if (mt._disposed) return;
            mt._disposed = !0;
            const pt = mt._pendingMeshes;
            pt && (pt.length = 0);
            for (const tt of mt._renderables) mt._retireRenderable?.(mt.engine, tt);
            mt._passes.length = mt._opaqueBindings.length = mt._directBindings.length = 0, mt._transparentBindings.length = mt._renderables.length = mt._ob.length = 0, mt._ownsTargets && ((0, Lt.i)(tt.rt), (0, Lt.i)(tt.rst)), tt.depth?._eager || (0, Lt.i)(tt.depth);
            const ht = mt._sceneUBO;
            (0, Ot.f)(mt.engine, (() => ht.destroy())), mt._batchState?._release(mt.engine), mt._batchState = void 0
          }
        };
      return mt
    }

    function jt(tt, pt) {
      return pt._sortDistance - tt._sortDistance || tt.renderable.order - pt.renderable.order
    }

    function lt(tt, pt) {
      return tt.renderable.order - pt.renderable.order
    }

    function Xt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt._renderables,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        At = arguments.length > 4 ? arguments[4] : void 0;
      const bt = tt._config,
        Ut = bt.rt,
        Gt = tt._batchState,
        et = Mt(pt, tt.bK._renderableVersion);
      if (ht) {
        const pt = (pt, ht) => {
          pt && (ht || tt._ownsTargets || pt._eager) && (0, Lt.g)(pt, tt.engine)
        };
        pt(Ut), Ut._descriptor.samples > 1 && pt(bt.rst), pt(bt.depth, !0)
      }
      const {
        _opaqueBindings: kt,
        _directBindings: mt,
        _transparentBindings: Tt
      } = et;
      try {
        for (const ht of pt) {
          const pt = ht.bind(tt.engine, tt._targetSignature);
          et._batchState = tt._targetSignature._collectBatches?.(et._batchState, pt), ht.isTransparent || ht._transmissive ? Tt.push(pt) : ht._direct ? mt.push(pt) : kt.push(pt)
        }
        kt.sort(lt), mt.sort(lt), ht && dt(tt, tt.engine, !1)
      } catch (Ot) {
        throw et._batchState?._release(void 0, At ?? [Gt]), Ot
      }
      return ht && (! function(tt, pt) {
        const ht = tt._config,
          Lt = tt._colorAttachment;
        Lt.view = pt._colorView, tt._renderPassDescriptor.colorAttachments = pt._colorView ? [Lt] : [];
        const Rt = ht.depth ?? pt,
          At = Rt._depthView;
        let bt;
        if (At) {
          const tt = Rt._descriptor,
            pt = (ht.depth ? Rt._eager : !1 === ht.depthClear) ? "load" : "clear";
          bt = {
            view: At,
            depthClearValue: tt.depthClearValue ?? 0,
            depthLoadOp: pt,
            depthStoreOp: "store"
          }, tt.dFormat?.includes("stencil") && (bt.stencilClearValue = 0, bt.stencilLoadOp = pt, bt.stencilStoreOp = "store")
        }
        tt._renderPassDescriptor.depthStencilAttachment = bt
      }(tt, Ut), tt._updateContext.targetWidth = Ut._width, tt._updateContext.targetHeight = Ut._height), Rt && (Object.assign(tt, et), Gt?._release(tt.engine, [et._batchState])), et
    }

    function st(tt, pt) {
      const ht = tt.engine,
        Lt = tt._config,
        At = Lt.rt,
        bt = tt.bK,
        Ut = tt._opaqueBindings,
        Gt = tt._ob,
        et = tt._sceneBG;
      if (function(tt, pt, ht, Lt) {
          const Rt = pt?.viewport;
          if (!Rt) return;
          const At = Math.floor(Rt.x * ht),
            bt = Math.floor((1 - Rt.y - Rt.height) * Lt),
            Ut = Math.ceil((Rt.x + Rt.width) * ht) - At,
            Gt = Math.ceil((1 - Rt.y) * Lt) - bt;
          tt.setViewport(At, bt, Ut, Gt, 0, 1), tt.setScissorRect(At, bt, Ut, Gt)
        }(pt, Lt.cam ?? bt.camera, At._width, At._height), pt.setBindGroup(0, et), tt._lastVis !== Rt.e || !Gt.length) {
        const pt = At._descriptor,
          Lt = ht._device.createRenderBundleEncoder({
            colorFormats: pt.format ? [pt.format] : [],
            depthStencilFormat: tt._targetSignature._depthStencilFormat,
            sampleCount: pt.samples
          });
        Lt.setBindGroup(0, et), ut(Lt, Ut, ht), Gt[0] = Lt.finish(), tt._lastVis = Rt.e
      }
      let kt = Ut.length;
      return pt.executeBundles(Gt), pt.setBindGroup(0, et), kt += ut(pt, tt._directBindings, ht), kt += ut(pt, tt._transparentBindings, ht), kt
    }

    function dt(tt, pt) {
      let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Lt = Yt(pt, tt.bK)._buffer;
      if (Lt === tt._lightsUBO) return;
      const Rt = pt._device.createBindGroup({
        layout: ft(pt),
        entries: [{
          binding: 0,
          resource: {
            buffer: tt._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: Lt
          }
        }]
      });
      tt._lightsUBO = Lt, tt._sceneBG = Rt, ht && (tt._ob = [])
    }

    function Wt(tt, pt) {
      for (const ht of tt) ht.update?.(pt)
    }

    function ut(tt, pt, ht) {
      let Lt = null,
        Rt = 0;
      for (const At of pt) {
        const pt = At.renderable.mesh;
        pt && !1 === pt.visible || (At.pipeline !== Lt && (tt.setPipeline(At.pipeline), Lt = At.pipeline), Rt += At.draw(tt, ht))
      }
      return Rt
    }

    function Pt(tt) {
      const pt = tt._materialSwapQueue;
      if (!pt[0] || tt._runtimeBuilds?.w) return;
      let Lt, Rt, At;
      const bt = tt._renderables;
      for (const ht of pt) {
        const pt = ht.material;
        if (!pt) continue;
        const Ut = ht._runtimeThinBuild;
        if (Ut) {
          Rt = Ut(tt, ht, Rt);
          continue
        }
        const Gt = tt._groups.get(pt._buildGroup),
          et = Gt?.r;
        if (!et) {
          (At ??= []).push(ht);
          continue
        }
        if (Gt._w?.(ht)) {
          (At ??= []).push([ht, pt]);
          continue
        }
        const kt = tt._meshDisposables.get(ht);
        kt && (tt._meshDisposables.delete(ht), (0, Ot.f)(tt.surface.engine, (() => kt.forEach((tt => tt())))));
        const mt = Gt.o;
        let Tt;
        for (let tt = bt.length; tt--;) bt[tt].mesh === ht && (Tt = bt.splice(tt, 1)[0]);
        pt._csmGen = -~pt._csmGen;
        const rt = et(tt, ht);
        if (mt) {
          const tt = mt.indexOf(Tt);
          tt < 0 ? mt.push(rt) : mt[tt] = rt
        }
        Lt = bt.push(rt)
      }
      if (Lt && (bt.sort(((tt, pt) => tt.order - pt.order)), tt._renderableVersion++, tt._materialEpoch++), pt.length = 0, !At) return Rt;
      const Ut = At;
      return ht.e(729).then((() => ht(68550))).then((pt => {
        let {
          C: ht
        } = pt;
        return ht(tt, Ut, Rt)
      }), (pt => {
        const ht = tt._runtimeBuilds;
        ht ? ht._x(pt) : console.error(pt)
      }))
    }
    var gt = null;

    function Ft(tt, pt) {
      const ht = tt.engine,
        Rt = {
          _kind: "bK",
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
            ht.useFloatingOrigin && Rt.camera && !Rt.camera._useFloatingOrigin && (Rt.camera._useFloatingOrigin = !0, Rt.camera._viewVer = -1, Rt.camera._vpVer = -1);
            const tt = Rt.fixedDeltaMs > 0 ? Rt.fixedDeltaMs : ht._currentDelta,
              pt = ht._currentEncoder;
            let Lt = 0;
            for (const ht of Rt._beforeRender) ht(tt);
            Rt._materialSwapQueue.length && Pt(Rt);
            for (const At of Rt._prePasses) Lt += At.execute(pt, ht);
            for (const At of Rt._uniformUpdaters) At.update(ht);
            Rt._drawCallsPre = Lt
          },
          _record: () => Rt._frameGraph.execute(),
          _resize() {
            Rt._frameGraph.build()
          }
        },
        bt = function() {
          const tt = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let pt = 0; pt < tt._tasks.length; pt++) At(tt, tt._tasks[pt]);
              for (const pt of tt._tasks)
                for (const tt of pt._passes) tt._initialize()
            },
            execute() {
              let pt = 0;
              for (const ht of tt._tasks)
                if (!1 !== ht.executionEnabled)
                  if (ht.execute) pt += ht.execute();
                  else
                    for (const tt of ht._passes) pt += tt._execute();
              return pt
            },
            dispose() {
              for (const pt of tt._tasks) pt.dispose();
              tt._tasks.length = 0, tt._currentProcessedTask = null
            }
          };
          return tt
        }();
      if (Rt._frameGraph = bt, !1 !== pt?.defaultRenderTask) {
        const pt = tt.msaaSamples > 1,
          At = pt ? (0, Lt.c)({
            lbl: "scene-color",
            format: tt.format,
            dFormat: "depth24plus-stencil8",
            samples: tt.msaaSamples,
            size: tt
          }) : tt.scRT,
          Ut = pt ? void 0 : (0, Lt.c)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: tt
          });
        ! function(tt, pt) {
          tt._tasks.push(pt)
        }(bt, Ct({
          name: "bK",
          rt: At,
          rst: pt ? tt.scRT : void 0,
          depth: Ut
        }, ht, Rt))
      }
      return Rt._disposables.push((() => bt.dispose())), Rt
    }
    async function nt(tt) {
      const pt = tt;
      for (pt._built || (pt._materialSwapQueue.length = 0); pt._deferredBuilders.length;) {
        const tt = pt._deferredBuilders.splice(0);
        await Promise.all(tt.map((tt => tt())))
      }
      await Pt(pt), gt?.get(pt)?.() || (pt._runtimeBuilds?._e(), pt._renderableVersion++, pt._built = !0), await (pt._rebuildHook?.(pt))
    }
    var vt = null;
    async function Zt(tt) {
      const pt = tt,
        Lt = pt.surface;
      (0, Rt.k)(Lt, pt) || (await nt(tt), pt._renderables.sort(yt), await Promise.all(pt._frameGraph._tasks.map((tt => tt._preload?.()))), vt && await vt(pt), pt._frameGraph.build(), Lt._renderingContexts[0] && (await ht.e(727).then((() => ht(68543)))).configureSwapchainOverlayScene(Lt, pt), gt?.get(pt)?.() || (0, Rt.n)(Lt, pt))
    }
    var yt = (tt, pt) => tt.order - pt.order
  },
  57867: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      d: () => kt
    });
    var Lt = ht(57832),
      Rt = ht(57836),
      At = ht(57838),
      bt = ht(57840),
      Ut = ht(57848),
      Gt = ht(57852);

    function et(tt, pt, ht) {
      let Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (pt < 1 || ht < 1) && (0, Lt.b)(676, pt, ht);
      const et = tt._device,
        kt = Ut.mipMaps ?? !1,
        mt = Ut.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Tt = kt ? (0, Gt.b)(pt, ht) : 1,
        Ot = et.createTexture({
          size: {
            width: pt,
            height: ht
          },
          format: mt,
          mipLevelCount: Tt,
          usage: Rt.i.TEXTURE_BINDING | Rt.i.COPY_DST | Rt.i.RENDER_ATTACHMENT
        }),
        rt = {
          addressModeU: Ut.addressModeU ?? "clamp-to-edge",
          addressModeV: Ut.addressModeV ?? "clamp-to-edge",
          minFilter: Ut.minFilter ?? "linear",
          magFilter: Ut.magFilter ?? "linear",
          mipmapFilter: kt ? "linear" : "nearest"
        },
        ft = (0, bt.b)(tt, rt),
        Kt = {
          texture: Ot,
          view: Ot.createView(),
          sampler: ft,
          width: pt,
          height: ht
        };
      return (0, At.b)(Kt), tt._dlr && tt._dlr.t(Kt, {
        kind: "dynamic",
        width: pt,
        height: ht,
        format: mt,
        levels: Tt,
        samplerDesc: rt,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Kt
    }

    function kt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Rt = Lt.invertY ?? !0,
        At = Lt.premultiplyAlpha ?? !1;
      tt._device.queue.copyExternalImageToTexture({
        source: ht,
        flipY: Rt
      }, {
        texture: pt.texture,
        premultipliedAlpha: At
      }, [pt.width, pt.height]);
      const bt = pt._recoverySource;
      bt && "dynamic" === bt.kind && (bt.source = ht, bt.flipY = Rt, bt.premultipliedAlpha = At), pt.texture.mipLevelCount > 1 && (0, Ut.generateMipmaps)(tt, pt.texture)
    }
  },
  57862: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt
    });
    var Lt = ht(57832),
      Rt = ht(57836),
      At = ht(57838),
      bt = ht(57840),
      Ut = ht(57852);
    async function Gt(tt, pt) {
      let Gt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [et, kt] = function(tt) {
        const pt = tt,
          ht = [
            [pt.displayWidth, pt.displayHeight],
            [pt.videoWidth, pt.videoHeight],
            [pt.naturalWidth, pt.naturalHeight],
            [pt.width, pt.height]
          ];
        for (const [Lt, Rt] of ht)
          if (void 0 !== Lt && void 0 !== Rt && Number.isInteger(Lt) && Number.isInteger(Rt) && Lt > 0 && Rt > 0) return [Lt, Rt];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(pt), [mt, Tt] = function(tt, pt, ht) {
        if (void 0 === ht) return [tt, pt];
        if (!Number.isInteger(ht) || ht < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${ht})`);
        if (Math.max(tt, pt) <= ht) return [tt, pt];
        const Lt = ht / Math.max(tt, pt);
        return tt >= pt ? [ht, Math.max(1, Math.round(pt * Lt))] : [Math.max(1, Math.round(tt * Lt)), ht]
      }(et, kt, Gt.maxDimension), Ot = Gt.mipMaps ?? !0, rt = Gt.premultiplyAlpha ?? !1;
      let ft = pt,
        Kt = null;
      const it = {
        texture: null
      };
      try {
        mt === et && Tt === kt || (Kt = await createImageBitmap(pt, {
          resizeWidth: mt,
          resizeHeight: Tt,
          resizeQuality: "high",
          premultiplyAlpha: rt ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), ft = Kt);
        const qt = tt._device,
          ot = Gt.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          It = Ot ? (0, Ut.b)(mt, Tt) : 1,
          Qt = It > 1 ? (await Promise.resolve().then((() => ht(57848)))).generateMipmaps : null,
          Yt = {
            addressModeU: Gt.addressModeU ?? "repeat",
            addressModeV: Gt.addressModeV ?? "repeat",
            minFilter: Gt.minFilter ?? "linear",
            magFilter: Gt.magFilter ?? "linear",
            mipmapFilter: Ot ? "linear" : "nearest"
          };
        Yt.maxAnisotropy = "linear" === Yt.minFilter && "linear" === Yt.magFilter && "linear" === Yt.mipmapFilter ? 4 : 1;
        const Bt = Gt.invertY ?? !0,
          Dt = async pt => {
            let ht;
            qt.pushErrorScope("validation"), qt.pushErrorScope("out-of-memory");
            let At = null;
            try {
              const ht = it.texture = qt.createTexture({
                size: {
                  width: mt,
                  height: Tt
                },
                format: ot,
                mipLevelCount: It,
                usage: Rt.i.TEXTURE_BINDING | Rt.i.COPY_DST | Rt.i.RENDER_ATTACHMENT
              });
              qt.queue.copyExternalImageToTexture({
                source: pt,
                flipY: Bt
              }, {
                texture: ht,
                premultipliedAlpha: rt
              }, {
                width: mt,
                height: Tt
              }), Qt && Qt(tt, ht), At = (0, bt.b)(tt, Yt)
            } catch (Ot) {
              ht = Ot
            }
            const [Ut, Gt] = await Promise.all([qt.popErrorScope(), qt.popErrorScope()]);
            if (ht) throw ht;
            const et = Gt ?? Ut;
            if (et) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${et.message}`, {
              cause: et
            });
            const kt = it.texture;
            return kt && At || (0, Lt.b)(677), {
              texture: kt,
              view: kt.createView(),
              sampler: At,
              width: mt,
              height: Tt
            }
          }, Mt = await (tt._dlr?.x(ft, mt, Tt, ot, It, Yt, Bt, rt, Dt)) ?? await Dt(ft);
        return (0, At.b)(Mt), Mt
      } catch (qt) {
        throw it.texture?.destroy(), qt
      } finally {
        Kt?.close()
      }
    }
  },
  57848: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      generateMipmaps: () => Ot,
      recordMipmaps: () => rt
    });
    var Lt = ht(57836),
      Rt = ht(57840),
      At = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var bt = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      Ut = null,
      Gt = null,
      et = null,
      kt = null,
      mt = null;

    function Tt(tt) {
      const pt = tt._device;
      pt !== mt && (Ut?.clear(), Ut = null, Gt = null, et = null, kt = null, mt = null, mt = pt), Gt ??= pt.createShaderModule({
        code: bt
      }), et ??= function(tt) {
        return (0, Rt.b)(tt, At)
      }(tt), kt ??= pt.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: Lt.f.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: Lt.f.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function Ot(tt, pt, ht) {
      const Lt = tt._device,
        Rt = Lt.createCommandEncoder();
      rt(tt, pt, Rt, ht), Lt.queue.submit([Rt.finish()])
    }

    function rt(tt, pt, ht, Lt) {
      if (pt.mipLevelCount <= 1) return;
      const Rt = tt._device,
        At = function(tt, pt) {
          const ht = tt._device;
          Tt(tt), Ut ??= new Map;
          let Lt = Ut.get(pt);
          return Lt || (Lt = ht.createRenderPipeline({
            layout: ht.createPipelineLayout({
              bindGroupLayouts: [kt]
            }),
            vertex: {
              module: Gt,
              entryPoint: "vs"
            },
            fragment: {
              module: Gt,
              entryPoint: "fs",
              targets: [{
                format: pt
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), Ut.set(pt, Lt)), Lt
        }(tt, pt.format),
        bt = null != Lt ? {
          dimension: "2d",
          baseArrayLayer: Lt,
          arrayLayerCount: 1
        } : {};
      for (let Ut = 1; Ut < pt.mipLevelCount; Ut++) {
        const tt = pt.createView({
            baseMipLevel: Ut - 1,
            mipLevelCount: 1,
            ...bt
          }),
          Lt = pt.createView({
            baseMipLevel: Ut,
            mipLevelCount: 1,
            ...bt
          }),
          Gt = Rt.createBindGroup({
            layout: kt,
            entries: [{
              binding: 0,
              resource: tt
            }, {
              binding: 1,
              resource: et
            }]
          }),
          mt = ht.beginRenderPass({
            colorAttachments: [{
              view: Lt,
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
        mt.setPipeline(At), mt.setBindGroup(0, Gt), mt.draw(3), mt.end()
      }
    }
  },
  57852: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return Math.floor(Math.log2(Math.max(tt, pt))) + 1
    }
    ht.d(pt, {
      b: () => Lt
    })
  },
  57830: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et,
      f: () => kt
    });
    var Lt = ht(57832),
      Rt = ht(57836),
      At = ht(57838),
      bt = ht(57840),
      Ut = ht(57848),
      Gt = ht(57852);

    function et(tt, pt, ht, Ut) {
      let et = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (pt < 1 || ht < 1 || Ut < 1) && (0, Lt.b)(722, pt, ht, Ut);
      const kt = tt._device,
        mt = et.mipMaps ?? !0,
        Tt = et.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Ot = kt.createTexture({
          size: {
            width: pt,
            height: ht,
            depthOrArrayLayers: Ut
          },
          dimension: "2d",
          format: Tt,
          mipLevelCount: mt ? (0, Gt.b)(pt, ht) : 1,
          usage: Rt.i.TEXTURE_BINDING | Rt.i.COPY_DST | Rt.i.RENDER_ATTACHMENT
        }),
        rt = (0, bt.b)(tt, {
          addressModeU: et.addressModeU ?? "repeat",
          addressModeV: et.addressModeV ?? "repeat",
          minFilter: et.minFilter ?? "linear",
          magFilter: et.magFilter ?? "linear",
          mipmapFilter: mt ? "linear" : "nearest"
        }),
        ft = {
          texture: Ot,
          view: Ot.createView({
            dimension: "2d-array"
          }),
          sampler: rt,
          width: pt,
          height: ht,
          layers: Ut
        };
      return (0, At.b)(ft), ft
    }

    function kt(tt, pt, ht, Rt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (ht < 0 || ht >= pt.layers || (0 | ht) !== ht) && (0, Lt.b)(723, pt.layers, ht);
      const bt = At.invertY ?? !0,
        Gt = At.premultiplyAlpha ?? !1;
      tt._device.queue.copyExternalImageToTexture({
        source: Rt,
        flipY: bt
      }, {
        texture: pt.texture,
        origin: [0, 0, ht],
        premultipliedAlpha: Gt
      }, [pt.width, pt.height, 1]), pt.texture.mipLevelCount > 1 && (0, Ut.generateMipmaps)(tt, pt.texture, ht)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);