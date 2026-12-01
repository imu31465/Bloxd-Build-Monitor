export const id = 639;
export const ids = [639];
export const modules = {
  55391: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(55381),
      fe = Pe(55394);

    function Ee(ee) {
      (0, fe.c)(ee), (0, Be.m)(ee);
      const Me = ee._surfaces;
      for (const Pe of Me) Pe._renderingContexts.length = 0, Pe._ro?.disconnect(), Pe._context.unconfigure();
      Me.length = 0;
      try {
        ee._disposeManagedResources?.(), ee._disposeStorageBuffers?.()
      } finally {
        ee._device.destroy()
      }
    }
  },
  55381: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke,
      f: () => Re,
      h: () => ie,
      i: () => de,
      k: () => Se,
      l: () => ue,
      m: () => Ze
    });
    var Be = Pe(55336);
    var fe = "Babylon Lite v1.32.0",
      Ee = Pe(55387);

    function Ne(ee) {
      return "clientWidth" in ee
    }
    var Qe = 1;

    function Fe(ee, Me, Pe) {
      const Fe = Me.getContext("webgpu");
      Fe || (0, Be.d)(54), Ne(Me) && Me.setAttribute("data-engine", fe);
      const ge = Pe?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        Ue = Pe?.srgb ? (Ke = ge).endsWith("-srgb") ? Ke : `${Ke}-srgb` : ge;
      var Ke;
      const ke = Pe?.alphaMode ?? "opaque";
      Fe.configure({
        device: ee._device,
        format: ge,
        alphaMode: ke,
        viewFormats: [Ue]
      });
      const ie = 1 === Pe?.msaaSamples ? 1 : 4,
        de = (0, Ee.b)({
          lbl: "swapchain",
          format: Ue,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return de._eager = !0, {
        engine: ee,
        canvas: Me,
        format: Ue,
        msaaSamples: ie,
        scRT: de,
        maxDevicePixelRatio: Pe?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: Qe++,
        _context: Fe,
        _configureFormat: ge,
        _alphaMode: ke,
        _renderingContexts: []
      }
    }

    function ge(ee) {
      const Me = ee._context.getCurrentTexture(),
        Pe = ee.scRT;
      Pe._colorTexture = Me, Pe._colorView = Me.createView({
        format: ee.format
      }), Pe._width = Me.width, Pe._height = Me.height
    }

    function Ue(ee) {
      const Me = ee.canvas;
      if (!Ne(Me)) return;
      const Pe = ee._w ?? Me.clientWidth,
        Be = ee._h ?? Me.clientHeight;
      if (!(Pe > 0 && Be > 0)) return;
      const fe = Math.min(globalThis.devicePixelRatio || 1, ee.maxDevicePixelRatio);
      Ke(ee, Pe * fe | 0, Be * fe | 0)
    }

    function Ke(ee, Me, Pe) {
      const Be = ee.canvas,
        fe = 0 | Me,
        Ee = 0 | Pe;
      if (fe > 0 && Ee > 0 && (fe !== Be.width || Ee !== Be.height)) {
        Be.width = fe, Be.height = Ee, ee.scRT._width = fe, ee.scRT._height = Ee;
        for (const Me of ee._renderingContexts) Me._resize?.()
      }
    }
    var ke = 0;

    function ie(ee, Me) {
      return -1 !== ee._renderingContexts.indexOf(Me)
    }

    function de(ee, Me) {
      return -1 === ee._renderingContexts.indexOf(Me) && (ee._renderingContexts.push(Me), !0)
    }
    var me = null;
    var Oe = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function Re(ee, Me) {
      const Ee = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...me ? me() : {}
      });
      Ee || (0, Be.d)(47);
      const Ne = me?.deviceFeatures?.(Ee, Me) ?? function(ee) {
          return Oe.filter((Me => ee.features.has(Me)))
        }(Ee),
        Qe = await Ee.requestDevice({
          requiredFeatures: Ne,
          requiredLimits: Me?.requiredLimits
        });
      console.log(`${fe} - WebGPU engine`);
      const Ke = !!Me?.useHighPrecisionMatrix,
        ke = !!Me?.useFloatingOrigin;
      if (ke && !Ke && (0, Be.d)(48), Ke) {
        const {
          allocateF64Mat4: ee
        } = await Pe.e(690).then((() => Pe(66088)));
        0
      }
      let ie, de, Re, ue;
      if (ke) {
        const [{
          wrapRenderableForFO: ee,
          lightFoVersion: Me,
          applyLightFoOffset: Be
        }, {
          makePackMeshWorld: fe
        }] = await Promise.all([Pe.e(691).then((() => Pe(66093))), Pe.e(692).then((() => Pe(66095)))]);
        ie = ee, de = fe, Re = Me, ue = Be
      }
      const Ze = {
          _device: Qe
        },
        Se = [Ze];
      return Object.assign(Ze, {
        engine: Ze,
        surfaces: Se,
        _surfaces: Se,
        _device: Qe,
        _options: Me,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Ke,
        useFloatingOrigin: ke,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: ie,
        _makePackMeshWorld: de,
        _lightFoVersion: Re,
        _applyLightFoOffset: ue
      }, Fe(Ze, ee, Me)), Ue(Ze), ge(Ze), Ze
    }

    function ue(ee, Me, Pe) {
      Ke(ee, Me, Pe)
    }

    function Ze(ee) {
      ee._animFrameId && cancelAnimationFrame(ee._animFrameId), ee._animFrameId = 0, ee._renderFn = null, ee._flushGpuRetirements?.(ee)
    }

    function Se(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.surfaces;
      if (Pe !== ee.surfaces)
        for (let fe = Pe.length; fe--;) Pe[fe].engine !== ee && (0, Be.d)(49);
      re(ee, Me, Pe)
    }

    function re(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee._surfaces,
        Be = 0;
      for (let Ee = Pe.length; Ee--;) Be += Pe[Ee]._renderingContexts.length;
      if (!Be) return ee.drawCallCount = 0, ee._flushGpuRetirements?.(ee);
      const fe = ee._device.createCommandEncoder({
        label: "frame"
      });
      ee._currentEncoder = fe, ee._currentDelta = Me;
      try {
        ee._gpuTimerBegin?.(fe), Be = 0;
        for (let ee = 0; ee < Pe.length; ee++) {
          const Me = Pe[ee];
          Me._capturePreFrame?.(Me), ge(Me);
          const fe = Me._renderingContexts;
          for (let ee = 0; ee < fe.length; ee++) {
            const Me = fe[ee];
            Me._update(), Be += Me._drawCallsPre + Me._record()
          }
        }
        const Me = ee._currentEncoder;
        for (let ee = 0; ee < Pe.length; ee++) {
          const Be = Pe[ee];
          Be._captureService?.(Be, Me)
        }
        ee._gpuTimerEnd?.(Me), ee._cbs[0] = Me.finish(), ee._device.queue.submit(ee._cbs), ee._flushGpuRetirements?.(ee), ee.drawCallCount = Be, ee._gpuTimerResolve?.()
      } finally {
        ee._currentEncoder = void 0
      }
    }
  },
  55338: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      h: () => Ee,
      k: () => Be
    });
    var Be = globalThis.GPUTextureUsage,
      fe = globalThis.GPUBufferUsage,
      Ee = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  55394: (ee, Me, Pe) => {
    function Be(ee) {
      fe(ee.splice(0))
    }

    function fe(ee) {
      for (const Pe of ee) try {
        Pe()
      } catch (Me) {
        console.error("GPU resource retirement failed.", Me)
      }
    }

    function Ee(ee, Me) {
      ee._flushGpuRetirements ??= Ne, (ee._retirements ??= []).push(Me)
    }

    function Ne(ee) {
      const Me = ee._retirements;
      if (!Me) return;
      ee._retirements = null;
      const Pe = ee._retiring ??= new Set;
      Pe.add(Me), queueMicrotask((() => {
        ee._device.queue.onSubmittedWorkDone().then((() => {
          Pe.delete(Me), Be(Me)
        })).catch((() => {}))
      }))
    }

    function Qe(ee) {
      const Me = ee._retirements,
        Pe = ee._retiring;
      ee._retirements = null, ee._retiring = null, Me && Be(Me), Pe?.forEach(Be)
    }
    Pe.d(Me, {
      c: () => Qe,
      f: () => Ee
    })
  },
  55387: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      f: () => Ne,
      i: () => Qe
    });
    var Be = Pe(55338);

    function fe(ee) {
      const Me = ee.size;
      return "canvas" in Me ? Me.canvas : Me
    }

    function Ee(ee) {
      return {
        _descriptor: ee,
        _resolveSize: fe,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Ne(ee, Me) {
      if (ee._eager) return void ee._syncEager?.(Me);
      Qe(ee);
      const Pe = ee._descriptor,
        {
          width: Ee,
          height: Ne
        } = (ee._resolveSize ?? fe)(Pe);
      ee._width = Ee, ee._height = Ne;
      const Fe = Me._device;
      Pe.format && (ee._colorTexture = Fe.createTexture({
        label: Pe.lbl,
        size: {
          width: Ee,
          height: Ne
        },
        format: Pe.format,
        sampleCount: Pe.samples,
        usage: Be.k.RENDER_ATTACHMENT | Be.k.TEXTURE_BINDING | Be.k.COPY_SRC | Be.k.COPY_DST
      }), ee._colorView = ee._colorTexture.createView()), Pe.dFormat && (ee._depthTexture = Fe.createTexture({
        label: Pe.lbl,
        size: {
          width: Ee,
          height: Ne
        },
        format: Pe.dFormat,
        sampleCount: Pe.samples,
        usage: Be.k.RENDER_ATTACHMENT | Be.k.TEXTURE_BINDING
      }), ee._depthView = ee._depthTexture.createView())
    }

    function Qe(ee) {
      if (!ee || ee._eager && !ee._disposeAttachments) return;
      const Me = ee._colorTexture,
        Pe = ee._depthTexture;
      if (ee._colorTexture = ee._depthTexture = null, ee._colorView = ee._depthView = null, ee._width = ee._height = 0, ee._disposeAttachments) ee._disposeAttachments(Me, Pe);
      else try {
        Me?.destroy()
      } finally {
        !1 !== ee._ownsDepthTexture && Pe?.destroy()
      }
    }
  },
  55403: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      f: () => fe,
      h: () => Ee
    });
    var Be = Float32Array,
      fe = Float64Array,
      Ee = Uint32Array
  },
  55412: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    var Be = 16
  },
  55336: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = null;

    function fe(ee) {
      for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), fe = 1; fe < Me; fe++) Pe[fe - 1] = arguments[fe];
      const Ee = new Error(Be?.(ee, Pe) ?? `#${ee}`);
      throw Ee.lite = Pe, Ee
    }
  },
  55365: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(55350);

    function fe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Pe = Me.compare,
        fe = Me.lodMinClamp ?? 0,
        Ee = Me.lodMaxClamp ?? 32,
        Ne = void 0 !== Pe || 0 !== fe || 32 !== Ee ? `${Pe??""}:${fe}:${Ee}` : "";
      return (0, Be.d)(ee, Me, Ne)
    }
  },
  55347: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = null;

    function fe(ee) {
      const Me = Be ??= new WeakMap;
      Me.set(ee, (Me.get(ee) ?? 0) + 1)
    }

    function Ee(ee) {
      fe(ee.texture)
    }
  },
  55350: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe
    });
    var Be = null,
      fe = "nearest",
      Ee = "clamp-to-edge",
      Ne = {
        minFilter: fe,
        magFilter: fe,
        mipmapFilter: fe,
        addressModeU: Ee,
        addressModeV: Ee,
        addressModeW: Ee,
        maxAnisotropy: 1
      };

    function Qe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const fe = ee._device,
        Ee = Be ??= new WeakMap;
      let Qe = Ee.get(fe);
      Qe || Ee.set(fe, Qe = new Map);
      let Fe = Pe;
      for (const Be in Ne) {
        const ee = Be;
        Fe += `:${Me[ee]??Ne[ee]}`
      }
      let ge = Qe.get(Fe);
      return ge || Qe.set(Fe, ge = fe.createSampler(Me)), ge
    }
  },
  55401: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ye,
      h: () => We
    });
    var Be = Pe(55387),
      fe = Pe(55381);

    function Ee(ee, Me) {
      Me._passes.length = 0, ee._currentProcessedTask = Me;
      try {
        Me.record()
      } finally {
        ee._currentProcessedTask = null
      }
    }
    var Ne = Pe(55403);

    function Qe(ee) {
      const Me = ee.worldMatrixVersion;
      if (ee._viewVer === Me) return ee._viewCache;
      const Pe = ee._viewCache,
        Be = ee.worldMatrix,
        fe = ee._useFloatingOrigin,
        Ee = fe ? 0 : Be[12],
        Ne = fe ? 0 : Be[13],
        Qe = fe ? 0 : Be[14];
      return Pe[0] = Be[0], Pe[1] = Be[4], Pe[2] = Be[8], Pe[3] = 0, Pe[4] = Be[1], Pe[5] = Be[5], Pe[6] = Be[9], Pe[7] = 0, Pe[8] = Be[2], Pe[9] = Be[6], Pe[10] = Be[10], Pe[11] = 0, Pe[12] = -(Be[0] * Ee + Be[1] * Ne + Be[2] * Qe), Pe[13] = -(Be[4] * Ee + Be[5] * Ne + Be[6] * Qe), Pe[14] = -(Be[8] * Ee + Be[9] * Ne + Be[10] * Qe), Pe[15] = 1, ee._viewVer = Me, Pe
    }
    var Fe = null;

    function ge(ee) {
      return ee._projFov === ee.fov && ee._projNear === ee.nearPlane && ee._projFar === ee.farPlane || (ee._projFov = ee.fov, ee._projNear = ee.nearPlane, ee._projFar = ee.farPlane, ee._projRev = (ee._projRev ?? 0) + 1), ee.worldMatrixVersion + (ee._projRev ?? 0)
    }

    function Ue(ee, Me) {
      const Pe = ge(ee);
      if (ee._projVer === Pe && ee._projAspect === Me) return ee._projCache;
      const Be = ee._projCache;
      return null !== Fe && ee.ortho ? Fe(ee, Me, Be) : function(ee, Me, Pe, Be, fe) {
        const Ee = 1 / Math.tan(.5 * Me),
          Ne = fe - Be;
        ee[0] = Ee / Pe, ee[5] = Ee, ee[10] = -Be / Ne, ee[11] = 1, ee[14] = fe * Be / Ne
      }(Be, ee.fov, Me, ee.nearPlane, ee.farPlane), ee._projVer = Pe, ee._projAspect = Me, Be
    }
    var Ke = Pe(55338);

    function ke(ee, Me, Pe) {
      return ee._device.createBuffer({
        label: Pe,
        size: (Be = Me, fe = 16, Math.ceil(Be / fe) * fe),
        usage: Ke.d.UNIFORM | Ke.d.COPY_DST
      });
      var Be, fe
    }
    var ie = Pe(55394),
      de = null;

    function me(ee) {
      const Me = ee._device,
        Pe = de ??= new WeakMap;
      let Be = Pe.get(Me);
      return Be || (Be = Me.createBindGroupLayout({
        label: "PO",
        entries: [{
          binding: 0,
          visibility: Ke.h.VERTEX | Ke.h.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Ke.h.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), Pe.set(Me, Be)), Be
    }

    function Oe(ee, Me, Pe) {
      const Be = ee._device,
        fe = ke(ee, Me.byteLength, Pe);
      try {
        Be.queue.writeBuffer(fe, 0, Me.buffer, Me.byteOffset, Me.byteLength)
      } catch (Ee) {
        throw fe.destroy(), Ee
      }
      return fe
    }
    var Re = Pe(55412),
      ue = new Ne.h(1),
      Ze = new Ne.e(ue.buffer);

    function Se(ee) {
      let Me = 0;
      for (const Pe of ee) Me += Pe._lightVersion ?? 0;
      return Me
    }

    function re(ee, Me) {
      ee.fill(0);
      let Pe = 0;
      for (const Be of Me) {
        if (Pe >= Re.b) break;
        Be._writeLightUbo && (Be._writeLightUbo(ee, 4 + 16 * Pe), Pe++)
      }
      ue[0] = Pe, ee[0] = Ze[0]
    }

    function Ie(ee, Me) {
      let Pe = Me._lightGpuState;
      const Be = 16 + 16 * Re.b * 4;
      if (Pe && Pe._byteSize === Be) return Pe;
      const fe = !Pe;
      Pe?._buffer.destroy();
      const Ee = new Ne.e(Be / 4);
      return re(Ee, Me.lights), ee._applyLightFoOffset?.(Ee, Me), Pe = {
        _buffer: Oe(ee, Ee),
        _scratch: Ee,
        lq: Se(Me.lights) + (ee._lightFoVersion?.(Me) ?? 0),
        _listVersion: Me._lightListVersion ?? 0,
        _lightCount: Me.lights.length,
        _byteSize: Be
      }, Me._lightGpuState = Pe, fe && Me._disposables.push((() => {
        Me._lightGpuState?._buffer.destroy(), Me._lightGpuState = void 0
      })), Pe
    }

    function De(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const fe = Me;
      if (0 === Be && 16 === fe.length) return void ee.set(fe, Pe);
      const Ee = Be,
        Ne = Pe;
      ee[Ne + 0] = fe[Ee + 0], ee[Ne + 1] = fe[Ee + 1], ee[Ne + 2] = fe[Ee + 2], ee[Ne + 3] = fe[Ee + 3], ee[Ne + 4] = fe[Ee + 4], ee[Ne + 5] = fe[Ee + 5], ee[Ne + 6] = fe[Ee + 6], ee[Ne + 7] = fe[Ee + 7], ee[Ne + 8] = fe[Ee + 8], ee[Ne + 9] = fe[Ee + 9], ee[Ne + 10] = fe[Ee + 10], ee[Ne + 11] = fe[Ee + 11], ee[Ne + 12] = fe[Ee + 12], ee[Ne + 13] = fe[Ee + 13], ee[Ne + 14] = fe[Ee + 14], ee[Ne + 15] = fe[Ee + 15]
    }

    function be(ee, Me, Pe, Be, fe) {
      ee.fill(0);
      const Ee = function(ee, Me) {
          const Pe = ge(ee);
          if (ee._vpVer === Pe && ee._vpAspect === Me) return ee._vpCache;
          const Be = ee._vpCache;
          return function(ee, Me, Pe, Be, fe, Ee) {
            const Ne = Pe[Be],
              Qe = Pe[Be + 1],
              Fe = Pe[Be + 2],
              ge = Pe[Be + 3],
              Ue = Pe[Be + 4],
              Ke = Pe[Be + 5],
              ke = Pe[Be + 6],
              ie = Pe[Be + 7],
              de = Pe[Be + 8],
              me = Pe[Be + 9],
              Oe = Pe[Be + 10],
              Re = Pe[Be + 11],
              ue = Pe[Be + 12],
              Ze = Pe[Be + 13],
              Se = Pe[Be + 14],
              re = Pe[Be + 15];
            let Ie = fe[Ee],
              De = fe[Ee + 1],
              be = fe[Ee + 2],
              ve = fe[Ee + 3];
            ee[Me] = Ne * Ie + Ue * De + de * be + ue * ve, ee[Me + 1] = Qe * Ie + Ke * De + me * be + Ze * ve, ee[Me + 2] = Fe * Ie + ke * De + Oe * be + Se * ve, ee[Me + 3] = ge * Ie + ie * De + Re * be + re * ve, Ie = fe[Ee + 4], De = fe[Ee + 5], be = fe[Ee + 6], ve = fe[Ee + 7], ee[Me + 4] = Ne * Ie + Ue * De + de * be + ue * ve, ee[Me + 5] = Qe * Ie + Ke * De + me * be + Ze * ve, ee[Me + 6] = Fe * Ie + ke * De + Oe * be + Se * ve, ee[Me + 7] = ge * Ie + ie * De + Re * be + re * ve, Ie = fe[Ee + 8], De = fe[Ee + 9], be = fe[Ee + 10], ve = fe[Ee + 11], ee[Me + 8] = Ne * Ie + Ue * De + de * be + ue * ve, ee[Me + 9] = Qe * Ie + Ke * De + me * be + Ze * ve, ee[Me + 10] = Fe * Ie + ke * De + Oe * be + Se * ve, ee[Me + 11] = ge * Ie + ie * De + Re * be + re * ve, Ie = fe[Ee + 12], De = fe[Ee + 13], be = fe[Ee + 14], ve = fe[Ee + 15], ee[Me + 12] = Ne * Ie + Ue * De + de * be + ue * ve, ee[Me + 13] = Qe * Ie + Ke * De + me * be + Ze * ve, ee[Me + 14] = Fe * Ie + ke * De + Oe * be + Se * ve, ee[Me + 15] = ge * Ie + ie * De + Re * be + re * ve
          }(Be, 0, Ue(ee, Me), 0, Qe(ee), 0), ee._vpVer = Pe, ee._vpAspect = Me, Be
        }(Be, fe),
        Ne = Qe(Be),
        Fe = Be.worldMatrix;
      De(ee, Ee, 0), De(ee, Ne, 16), Me.useFloatingOrigin ? (ee[32] = 0, ee[33] = 0, ee[34] = 0) : (ee[32] = Fe[12], ee[33] = Fe[13], ee[34] = Fe[14]), ee[87] = Me.canvas.width;
      const Ke = Pe.imageProcessing;
      ee[76] = Ke.exposure, ee[77] = Ke.contrast, ee[78] = Pe._envTextures?.lodGenerationScale ?? .8, ee[79] = +Ke.toneMappingEnabled, ee[37] = Me.canvas.height
    }

    function ve(ee, Me) {
      return {
        _renderables: ee,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: Me
      }
    }

    function ne(ee, Me, Pe) {
      ee.clr ??= !0;
      const fe = ee.rt._descriptor,
        Ee = ee.depth?._descriptor,
        Fe = {
          _colorFormat: fe.format,
          _depthStencilFormat: Ee?.dFormat ?? fe.dFormat,
          _depthCompare: fe.depthCompare ?? Ee?.depthCompare,
          _sampleCount: fe.samples
        },
        Ue = {
          loadOp: "clear",
          storeOp: "store"
        },
        Ke = {
          ...ve([], -1),
          name: ee.name,
          _config: ee,
          _ownsTargets: !ee.sharedRt,
          engine: Me,
          PO: Pe,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [Ue]
          },
          _colorAttachment: Ue,
          _sceneUBO: ke(Me, 368),
          _suData: new Ne.e(92),
          _sceneUboCacheKey: [],
          _targetSignature: Fe,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Ke._disposed) throw new Error("RenderTask has been disposed.");
            Ke._recordExplicit ? Ke._recordExplicit(Ke, !0) : oe(Ke, !1 !== ee.autoMirror ? Pe._renderables.slice() : Ke._renderables, !0)
          },
          execute: () => function(ee, Me, Pe) {
            if (!1 === ee.enabled) return 0;
            const Be = ee.PO;
            ! function(ee, Me, Pe) {
              const Be = ee.PO;
              !1 !== ee._config.autoMirror && ee._lastVersion !== Be._renderableVersion && oe(ee, Be._renderables.slice());
              Je(ee, Me);
              const fe = ee._updateContext,
                Ee = ee._config.cam ?? Be.camera;
              Pe._colorFormat && (ee._config._skipClusteredLights || Be._clusteredLightUpdater?.(Ee, fe.targetWidth, fe.targetHeight), function(ee, Me) {
                const Pe = Ie(ee, Me),
                  Be = Se(Me.lights) + (ee._lightFoVersion?.(Me) ?? 0),
                  fe = Me._lightListVersion ?? 0;
                Be === Pe.lq && fe === Pe._listVersion && Me.lights.length === Pe._lightCount || (Pe.lq = Be, Pe._listVersion = fe, Pe._lightCount = Me.lights.length, re(Pe._scratch, Me.lights), ee._applyLightFoOffset?.(Pe._scratch, Me), ee._device.queue.writeBuffer(Pe._buffer, 0, Pe._scratch)), Pe._buffer
              }(Me, Be));
              (function(ee, Me, Pe, Be) {
                if (!Be) return;
                const fe = Be.viewport,
                  Ee = ee._config.rt,
                  Ne = (ee._config.cs ? Me.canvas.width / Me.canvas.height : Ee._width / Ee._height) * (fe ? fe.width / fe.height : 1),
                  Qe = Pe.fog,
                  Fe = Pe.imageProcessing,
                  Ue = ge(Be),
                  Ke = Pe._envTextures,
                  ke = ee._sceneUboCacheKey;
                if (ke[0] === Be && ke[1] === Qe && ke[2] === Ue && ke[3] === Ne && ke[4] === Fe.exposure && ke[5] === Fe.contrast && ke[6] === Ke) return;
                ke[0] = Be, ke[1] = Qe, ke[2] = Ue, ke[3] = Ne, ke[4] = Fe.exposure, ke[5] = Fe.contrast, ke[6] = Ke;
                const ie = ee._suData;
                be(ie, Me, Pe, Be, Ne);
                const de = Pe._sceneUboContributors;
                if (de)
                  for (const ge of de) ge(ie, Pe);
                Me._device.queue.writeBuffer(ee._sceneUBO, 0, ie)
              })(ee, Me, Be, Ee), fe.Ree = Ee, ee._batchState?._reset(), Xe(ee._opaqueBindings, fe), Xe(ee._directBindings, fe), Xe(ee._transparentBindings, fe), ee._batchState?._flush(Me),
                function(ee, Me) {
                  const Pe = ee._transparentBindings;
                  if (Pe.length <= 1 || !Me) return;
                  const Be = Qe(Me);
                  for (const fe of Pe) {
                    const ee = fe.renderable._worldCenter;
                    fe._sortDistance = ee ? ee[0] * Be[2] + ee[1] * Be[6] + ee[2] * Be[10] + Be[14] : 0
                  }
                  Pe.sort(Ae)
                }(ee, Ee)
            }(ee, Me, Pe);
            const fe = ee._colorAttachment,
              Ee = ee._config;
            Ee.rt._colorView && (Ee.rt === Be.surface.scRT && (fe.view = Ee.rt._colorView), fe.resolveTarget = Ee.rst?._colorView ?? void 0, fe.clearValue = Ee.clrColor ?? Be.clearColor, fe.loadOp = Ee.clr ? "clear" : "load");
            if (ee._executeWithTransmission) return ee._executeWithTransmission(Pe._sampleCount);
            const Ne = Me._currentEncoder.beginRenderPass(ee._renderPassDescriptor),
              Fe = we(ee, Ne);
            return Ne.end(), Fe
          }(Ke, Me, Fe),
          dispose() {
            if (Ke._disposed) return;
            Ke._disposed = !0;
            const Me = Ke._pendingMeshes;
            Me && (Me.length = 0);
            for (const ee of Ke._renderables) Ke._retireRenderable?.(Ke.engine, ee);
            Ke._passes.length = Ke._opaqueBindings.length = Ke._directBindings.length = 0, Ke._transparentBindings.length = Ke._renderables.length = Ke._ob.length = 0, Ke._ownsTargets && ((0, Be.i)(ee.rt), (0, Be.i)(ee.rst)), ee.depth?._eager || (0, Be.i)(ee.depth);
            const Pe = Ke._sceneUBO;
            (0, ie.f)(Ke.engine, (() => Pe.destroy())), Ke._batchState?._release(Ke.engine), Ke._batchState = void 0
          }
        };
      return Ke
    }

    function Ae(ee, Me) {
      return Me._sortDistance - ee._sortDistance || ee.renderable.order - Me.renderable.order
    }

    function ae(ee, Me) {
      return ee.renderable.order - Me.renderable.order
    }

    function oe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee._renderables,
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fe = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Ee = arguments.length > 4 ? arguments[4] : void 0;
      const Ne = ee._config,
        Qe = Ne.rt,
        Fe = ee._batchState,
        ge = ve(Me, ee.PO._renderableVersion);
      if (Pe) {
        const Me = (Me, Pe) => {
          Me && (Pe || ee._ownsTargets || Me._eager) && (0, Be.f)(Me, ee.engine)
        };
        Me(Qe), Qe._descriptor.samples > 1 && Me(Ne.rst), Me(Ne.depth, !0)
      }
      const {
        _opaqueBindings: Ue,
        _directBindings: Ke,
        _transparentBindings: ke
      } = ge;
      try {
        for (const Pe of Me) {
          const Me = Pe.bind(ee.engine, ee._targetSignature);
          ge._batchState = ee._targetSignature._collectBatches?.(ge._batchState, Me), Pe.isTransparent || Pe._transmissive ? ke.push(Me) : Pe._direct ? Ke.push(Me) : Ue.push(Me)
        }
        Ue.sort(ae), Ke.sort(ae), Pe && Je(ee, ee.engine, !1)
      } catch (ie) {
        throw ge._batchState?._release(void 0, Ee ?? [Fe]), ie
      }
      return Pe && (! function(ee, Me) {
        const Pe = ee._config,
          Be = ee._colorAttachment;
        Be.view = Me._colorView, ee._renderPassDescriptor.colorAttachments = Me._colorView ? [Be] : [];
        const fe = Pe.depth ?? Me,
          Ee = fe._depthView;
        let Ne;
        if (Ee) {
          const ee = fe._descriptor,
            Me = (Pe.depth ? fe._eager : !1 === Pe.depthClear) ? "load" : "clear";
          Ne = {
            view: Ee,
            depthClearValue: ee.depthClearValue ?? 0,
            depthLoadOp: Me,
            depthStoreOp: "store"
          }, ee.dFormat?.includes("stencil") && (Ne.stencilClearValue = 0, Ne.stencilLoadOp = Me, Ne.stencilStoreOp = "store")
        }
        ee._renderPassDescriptor.depthStencilAttachment = Ne
      }(ee, Qe), ee._updateContext.targetWidth = Qe._width, ee._updateContext.targetHeight = Qe._height), fe && (Object.assign(ee, ge), Fe?._release(ee.engine, [ge._batchState])), ge
    }

    function we(ee, Me) {
      const Pe = ee.engine,
        Be = ee._config,
        Ee = Be.rt,
        Ne = ee.PO,
        Qe = ee._opaqueBindings,
        Fe = ee._ob,
        ge = ee._sceneBG;
      if (function(ee, Me, Pe, Be) {
          const fe = Me?.viewport;
          if (!fe) return;
          const Ee = Math.floor(fe.x * Pe),
            Ne = Math.floor((1 - fe.y - fe.height) * Be),
            Qe = Math.ceil((fe.x + fe.width) * Pe) - Ee,
            Fe = Math.ceil((1 - fe.y) * Be) - Ne;
          ee.setViewport(Ee, Ne, Qe, Fe, 0, 1), ee.setScissorRect(Ee, Ne, Qe, Fe)
        }(Me, Be.cam ?? Ne.camera, Ee._width, Ee._height), Me.setBindGroup(0, ge), ee._lastVis !== fe.c || !Fe.length) {
        const Me = Ee._descriptor,
          Be = Pe._device.createRenderBundleEncoder({
            colorFormats: Me.format ? [Me.format] : [],
            depthStencilFormat: ee._targetSignature._depthStencilFormat,
            sampleCount: Me.samples
          });
        Be.setBindGroup(0, ge), le(Be, Qe, Pe), Fe[0] = Be.finish(), ee._lastVis = fe.c
      }
      let Ue = Qe.length;
      return Me.executeBundles(Fe), Me.setBindGroup(0, ge), Ue += le(Me, ee._directBindings, Pe), Ue += le(Me, ee._transparentBindings, Pe), Ue
    }

    function Je(ee, Me) {
      let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Be = Ie(Me, ee.PO)._buffer;
      if (Be === ee._lightsUBO) return;
      const fe = Me._device.createBindGroup({
        layout: me(Me),
        entries: [{
          binding: 0,
          resource: {
            buffer: ee._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: Be
          }
        }]
      });
      ee._lightsUBO = Be, ee._sceneBG = fe, Pe && (ee._ob = [])
    }

    function Xe(ee, Me) {
      for (const Pe of ee) Pe.update?.(Me)
    }

    function le(ee, Me, Pe) {
      let Be = null,
        fe = 0;
      for (const Ee of Me) {
        const Me = Ee.renderable.mesh;
        Me && !1 === Me.visible || (Ee.pipeline !== Be && (ee.setPipeline(Ee.pipeline), Be = Ee.pipeline), fe += Ee.draw(ee, Pe))
      }
      return fe
    }

    function Ge(ee) {
      const Me = ee._materialSwapQueue;
      if (!Me[0] || ee._runtimeBuilds?.w) return;
      let Be, fe, Ee;
      const Ne = ee._renderables;
      for (const Pe of Me) {
        const Me = Pe.material;
        if (!Me) continue;
        const Qe = Pe._runtimeThinBuild;
        if (Qe) {
          fe = Qe(ee, Pe, fe);
          continue
        }
        const Fe = ee._groups.get(Me._buildGroup),
          ge = Fe?.r;
        if (!ge) {
          (Ee ??= []).push(Pe);
          continue
        }
        if (Fe._w?.(Pe)) {
          (Ee ??= []).push([Pe, Me]);
          continue
        }
        const Ue = ee._meshDisposables.get(Pe);
        Ue && (ee._meshDisposables.delete(Pe), (0, ie.f)(ee.surface.engine, (() => Ue.forEach((ee => ee())))));
        const Ke = Fe.o;
        let ke;
        for (let ee = Ne.length; ee--;) Ne[ee].mesh === Pe && (ke = Ne.splice(ee, 1)[0]);
        Me._csmGen = -~Me._csmGen;
        const de = ge(ee, Pe);
        if (Ke) {
          const ee = Ke.indexOf(ke);
          ee < 0 ? Ke.push(de) : Ke[ee] = de
        }
        Be = Ne.push(de)
      }
      if (Be && (Ne.sort(((ee, Me) => ee.order - Me.order)), ee._renderableVersion++, ee._materialEpoch++), Me.length = 0, !Ee) return fe;
      const Qe = Ee;
      return Pe.e(696).then((() => Pe(66117))).then((Me => {
        let {
          C: Pe
        } = Me;
        return Pe(ee, Qe, fe)
      }), (Me => {
        const Pe = ee._runtimeBuilds;
        Pe ? Pe._x(Me) : console.error(Me)
      }))
    }
    var Ve = null;

    function ye(ee, Me) {
      const Pe = ee.engine,
        fe = {
          _kind: "PO",
          surface: ee,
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
            Pe.useFloatingOrigin && fe.camera && !fe.camera._useFloatingOrigin && (fe.camera._useFloatingOrigin = !0, fe.camera._viewVer = -1, fe.camera._vpVer = -1);
            const ee = fe.fixedDeltaMs > 0 ? fe.fixedDeltaMs : Pe._currentDelta,
              Me = Pe._currentEncoder;
            let Be = 0;
            for (const Pe of fe._beforeRender) Pe(ee);
            fe._materialSwapQueue.length && Ge(fe);
            for (const Ee of fe._prePasses) Be += Ee.execute(Me, Pe);
            for (const Ee of fe._uniformUpdaters) Ee.update(Pe);
            fe._drawCallsPre = Be
          },
          _record: () => fe._frameGraph.execute(),
          _resize() {
            fe._frameGraph.build()
          }
        },
        Ne = function() {
          const ee = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let Me = 0; Me < ee._tasks.length; Me++) Ee(ee, ee._tasks[Me]);
              for (const Me of ee._tasks)
                for (const ee of Me._passes) ee._initialize()
            },
            execute() {
              let Me = 0;
              for (const Pe of ee._tasks)
                if (!1 !== Pe.executionEnabled)
                  if (Pe.execute) Me += Pe.execute();
                  else
                    for (const ee of Pe._passes) Me += ee._execute();
              return Me
            },
            dispose() {
              for (const Me of ee._tasks) Me.dispose();
              ee._tasks.length = 0, ee._currentProcessedTask = null
            }
          };
          return ee
        }();
      if (fe._frameGraph = Ne, !1 !== Me?.defaultRenderTask) {
        const Me = ee.msaaSamples > 1,
          Ee = Me ? (0, Be.b)({
            lbl: "scene-color",
            format: ee.format,
            dFormat: "depth24plus-stencil8",
            samples: ee.msaaSamples,
            size: ee
          }) : ee.scRT,
          Qe = Me ? void 0 : (0, Be.b)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: ee
          });
        ! function(ee, Me) {
          ee._tasks.push(Me)
        }(Ne, ne({
          name: "PO",
          rt: Ee,
          rst: Me ? ee.scRT : void 0,
          depth: Qe
        }, Pe, fe))
      }
      return fe._disposables.push((() => Ne.dispose())), fe
    }
    async function Le(ee) {
      const Me = ee;
      for (Me._built || (Me._materialSwapQueue.length = 0); Me._deferredBuilders.length;) {
        const ee = Me._deferredBuilders.splice(0);
        await Promise.all(ee.map((ee => ee())))
      }
      await Ge(Me), Ve?.get(Me)?.() || (Me._runtimeBuilds?._e(), Me._renderableVersion++, Me._built = !0), await (Me._rebuildHook?.(Me))
    }
    var Ce = null;
    async function We(ee) {
      const Me = ee,
        Be = Me.surface;
      (0, fe.h)(Be, Me) || (await Le(ee), Me._renderables.sort(Ye), await Promise.all(Me._frameGraph._tasks.map((ee => ee._preload?.()))), Ce && await Ce(Me), Me._frameGraph.build(), Be._renderingContexts[0] && (await Pe.e(694).then((() => Pe(66101)))).configureSwapchainOverlayScene(Be, Me), Ve?.get(Me)?.() || (0, fe.i)(Be, Me))
    }
    var Ye = (ee, Me) => ee.order - Me.order
  },
  55377: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      h: () => Ue
    });
    var Be = Pe(55336),
      fe = Pe(55338),
      Ee = Pe(55347),
      Ne = Pe(55350),
      Qe = Pe(55355),
      Fe = Pe(55363);

    function ge(ee, Me, Pe) {
      let Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (Me < 1 || Pe < 1) && (0, Be.d)(676, Me, Pe);
      const ge = ee._device,
        Ue = Qe.mipMaps ?? !1,
        Ke = Qe.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        ke = Ue ? (0, Fe.b)(Me, Pe) : 1,
        ie = ge.createTexture({
          size: {
            width: Me,
            height: Pe
          },
          format: Ke,
          mipLevelCount: ke,
          usage: fe.k.TEXTURE_BINDING | fe.k.COPY_DST | fe.k.RENDER_ATTACHMENT
        }),
        de = {
          addressModeU: Qe.addressModeU ?? "clamp-to-edge",
          addressModeV: Qe.addressModeV ?? "clamp-to-edge",
          minFilter: Qe.minFilter ?? "linear",
          magFilter: Qe.magFilter ?? "linear",
          mipmapFilter: Ue ? "linear" : "nearest"
        },
        me = (0, Ne.d)(ee, de),
        Oe = {
          texture: ie,
          view: ie.createView(),
          sampler: me,
          width: Me,
          height: Pe
        };
      return (0, Ee.b)(Oe), ee._dlr && ee._dlr.t(Oe, {
        kind: "dynamic",
        width: Me,
        height: Pe,
        format: Ke,
        levels: ke,
        samplerDesc: de,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Oe
    }

    function Ue(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const fe = Be.invertY ?? !0,
        Ee = Be.premultiplyAlpha ?? !1;
      ee._device.queue.copyExternalImageToTexture({
        source: Pe,
        flipY: fe
      }, {
        texture: Me.texture,
        premultipliedAlpha: Ee
      }, [Me.width, Me.height]);
      const Ne = Me._recoverySource;
      Ne && "dynamic" === Ne.kind && (Ne.source = Pe, Ne.flipY = fe, Ne.premultipliedAlpha = Ee), Me.texture.mipLevelCount > 1 && (0, Qe.generateMipmaps)(ee, Me.texture)
    }
  },
  55370: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe
    });
    var Be = Pe(55336),
      fe = Pe(55338),
      Ee = Pe(55347),
      Ne = Pe(55350),
      Qe = Pe(55363);
    async function Fe(ee, Me) {
      let Fe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [ge, Ue] = function(ee) {
        const Me = ee,
          Pe = [
            [Me.displayWidth, Me.displayHeight],
            [Me.videoWidth, Me.videoHeight],
            [Me.naturalWidth, Me.naturalHeight],
            [Me.width, Me.height]
          ];
        for (const [Be, fe] of Pe)
          if (void 0 !== Be && void 0 !== fe && Number.isInteger(Be) && Number.isInteger(fe) && Be > 0 && fe > 0) return [Be, fe];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(Me), [Ke, ke] = function(ee, Me, Pe) {
        if (void 0 === Pe) return [ee, Me];
        if (!Number.isInteger(Pe) || Pe < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${Pe})`);
        if (Math.max(ee, Me) <= Pe) return [ee, Me];
        const Be = Pe / Math.max(ee, Me);
        return ee >= Me ? [Pe, Math.max(1, Math.round(Me * Be))] : [Math.max(1, Math.round(ee * Be)), Pe]
      }(ge, Ue, Fe.maxDimension), ie = Fe.mipMaps ?? !0, de = Fe.premultiplyAlpha ?? !1;
      let me = Me,
        Oe = null;
      const Re = {
        texture: null
      };
      try {
        Ke === ge && ke === Ue || (Oe = await createImageBitmap(Me, {
          resizeWidth: Ke,
          resizeHeight: ke,
          resizeQuality: "high",
          premultiplyAlpha: de ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), me = Oe);
        const ue = ee._device,
          Ze = Fe.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          Se = ie ? (0, Qe.b)(Ke, ke) : 1,
          re = Se > 1 ? (await Promise.resolve().then((() => Pe(55355)))).generateMipmaps : null,
          Ie = {
            addressModeU: Fe.addressModeU ?? "repeat",
            addressModeV: Fe.addressModeV ?? "repeat",
            minFilter: Fe.minFilter ?? "linear",
            magFilter: Fe.magFilter ?? "linear",
            mipmapFilter: ie ? "linear" : "nearest"
          };
        Ie.maxAnisotropy = "linear" === Ie.minFilter && "linear" === Ie.magFilter && "linear" === Ie.mipmapFilter ? 4 : 1;
        const De = Fe.invertY ?? !0,
          be = async Me => {
            let Pe;
            ue.pushErrorScope("validation"), ue.pushErrorScope("out-of-memory");
            let Ee = null;
            try {
              const Pe = Re.texture = ue.createTexture({
                size: {
                  width: Ke,
                  height: ke
                },
                format: Ze,
                mipLevelCount: Se,
                usage: fe.k.TEXTURE_BINDING | fe.k.COPY_DST | fe.k.RENDER_ATTACHMENT
              });
              ue.queue.copyExternalImageToTexture({
                source: Me,
                flipY: De
              }, {
                texture: Pe,
                premultipliedAlpha: de
              }, {
                width: Ke,
                height: ke
              }), re && re(ee, Pe), Ee = (0, Ne.d)(ee, Ie)
            } catch (ie) {
              Pe = ie
            }
            const [Qe, Fe] = await Promise.all([ue.popErrorScope(), ue.popErrorScope()]);
            if (Pe) throw Pe;
            const ge = Fe ?? Qe;
            if (ge) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${ge.message}`, {
              cause: ge
            });
            const Ue = Re.texture;
            return Ue && Ee || (0, Be.d)(677), {
              texture: Ue,
              view: Ue.createView(),
              sampler: Ee,
              width: Ke,
              height: ke
            }
          }, ve = await (ee._dlr?.x(me, Ke, ke, Ze, Se, Ie, De, de, be)) ?? await be(me);
        return (0, Ee.b)(ve), ve
      } catch (ue) {
        throw Re.texture?.destroy(), ue
      } finally {
        Oe?.close()
      }
    }
  },
  55355: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      generateMipmaps: () => ie,
      recordMipmaps: () => de
    });
    var Be = Pe(55338),
      fe = Pe(55350),
      Ee = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Ne = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      Qe = null,
      Fe = null,
      ge = null,
      Ue = null,
      Ke = null;

    function ke(ee) {
      const Me = ee._device;
      Me !== Ke && (Qe?.clear(), Qe = null, Fe = null, ge = null, Ue = null, Ke = null, Ke = Me), Fe ??= Me.createShaderModule({
        code: Ne
      }), ge ??= function(ee) {
        return (0, fe.d)(ee, Ee)
      }(ee), Ue ??= Me.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: Be.h.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: Be.h.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function ie(ee, Me, Pe) {
      const Be = ee._device,
        fe = Be.createCommandEncoder();
      de(ee, Me, fe, Pe), Be.queue.submit([fe.finish()])
    }

    function de(ee, Me, Pe, Be) {
      if (Me.mipLevelCount <= 1) return;
      const fe = ee._device,
        Ee = function(ee, Me) {
          const Pe = ee._device;
          ke(ee), Qe ??= new Map;
          let Be = Qe.get(Me);
          return Be || (Be = Pe.createRenderPipeline({
            layout: Pe.createPipelineLayout({
              bindGroupLayouts: [Ue]
            }),
            vertex: {
              module: Fe,
              entryPoint: "vs"
            },
            fragment: {
              module: Fe,
              entryPoint: "fs",
              targets: [{
                format: Me
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), Qe.set(Me, Be)), Be
        }(ee, Me.format),
        Ne = null != Be ? {
          dimension: "2d",
          baseArrayLayer: Be,
          arrayLayerCount: 1
        } : {};
      for (let Qe = 1; Qe < Me.mipLevelCount; Qe++) {
        const ee = Me.createView({
            baseMipLevel: Qe - 1,
            mipLevelCount: 1,
            ...Ne
          }),
          Be = Me.createView({
            baseMipLevel: Qe,
            mipLevelCount: 1,
            ...Ne
          }),
          Fe = fe.createBindGroup({
            layout: Ue,
            entries: [{
              binding: 0,
              resource: ee
            }, {
              binding: 1,
              resource: ge
            }]
          }),
          Ke = Pe.beginRenderPass({
            colorAttachments: [{
              view: Be,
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
        Ke.setPipeline(Ee), Ke.setBindGroup(0, Fe), Ke.draw(3), Ke.end()
      }
    }
  },
  55363: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return Math.floor(Math.log2(Math.max(ee, Me))) + 1
    }
    Pe.d(Me, {
      b: () => Be
    })
  },
  55329: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      g: () => Ue
    });
    var Be = Pe(55336),
      fe = Pe(55338),
      Ee = Pe(55347),
      Ne = Pe(55350),
      Qe = Pe(55355),
      Fe = Pe(55363);

    function ge(ee, Me, Pe, Qe) {
      let ge = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Me < 1 || Pe < 1 || Qe < 1) && (0, Be.d)(722, Me, Pe, Qe);
      const Ue = ee._device,
        Ke = ge.mipMaps ?? !0,
        ke = ge.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        ie = Ue.createTexture({
          size: {
            width: Me,
            height: Pe,
            depthOrArrayLayers: Qe
          },
          dimension: "2d",
          format: ke,
          mipLevelCount: Ke ? (0, Fe.b)(Me, Pe) : 1,
          usage: fe.k.TEXTURE_BINDING | fe.k.COPY_DST | fe.k.RENDER_ATTACHMENT
        }),
        de = (0, Ne.d)(ee, {
          addressModeU: ge.addressModeU ?? "repeat",
          addressModeV: ge.addressModeV ?? "repeat",
          minFilter: ge.minFilter ?? "linear",
          magFilter: ge.magFilter ?? "linear",
          mipmapFilter: Ke ? "linear" : "nearest"
        }),
        me = {
          texture: ie,
          view: ie.createView({
            dimension: "2d-array"
          }),
          sampler: de,
          width: Me,
          height: Pe,
          layers: Qe
        };
      return (0, Ee.b)(me), me
    }

    function Ue(ee, Me, Pe, fe) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Pe < 0 || Pe >= Me.layers || (0 | Pe) !== Pe) && (0, Be.d)(723, Me.layers, Pe);
      const Ne = Ee.invertY ?? !0,
        Fe = Ee.premultiplyAlpha ?? !1;
      ee._device.queue.copyExternalImageToTexture({
        source: fe,
        flipY: Ne
      }, {
        texture: Me.texture,
        origin: [0, 0, Pe],
        premultipliedAlpha: Fe
      }, [Me.width, Me.height, 1]), Me.texture.mipLevelCount > 1 && (0, Qe.generateMipmaps)(ee, Me.texture, Pe)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);