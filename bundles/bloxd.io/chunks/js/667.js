export const id = 667;
export const ids = [667];
export const modules = {
  57541: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(57536),
      Me = je(57545);

    function ae(ee) {
      (0, Me.e)(ee), (0, le.o)(ee);
      const Qe = ee._surfaces;
      for (const je of Qe) je._renderingContexts.length = 0, je._ro?.disconnect(), je._context.unconfigure();
      Qe.length = 0;
      try {
        ee._disposeManagedResources?.(), ee._disposeStorageBuffers?.()
      } finally {
        ee._device.destroy()
      }
    }
  },
  57536: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      d: () => Pe,
      f: () => Ae,
      j: () => we,
      k: () => ce,
      m: () => me,
      o: () => pe
    });
    var le = je(57491);
    var Me = "Babylon Lite v1.32.0",
      ae = je(57539);

    function Re(ee) {
      return "clientWidth" in ee
    }
    var ne = 1;

    function Ye(ee, Qe, je) {
      const Ye = Qe.getContext("webgpu");
      Ye || (0, le.d)(54), Re(Qe) && Qe.setAttribute("data-engine", Me);
      const re = je?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        oe = je?.srgb ? (Ke = re).endsWith("-srgb") ? Ke : `${Ke}-srgb` : re;
      var Ke;
      const ie = je?.alphaMode ?? "opaque";
      Ye.configure({
        device: ee._device,
        format: re,
        alphaMode: ie,
        viewFormats: [oe]
      });
      const Ae = 1 === je?.msaaSamples ? 1 : 4,
        we = (0, ae.d)({
          lbl: "swapchain",
          format: oe,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return we._eager = !0, {
        engine: ee,
        canvas: Qe,
        format: oe,
        msaaSamples: Ae,
        scRT: we,
        maxDevicePixelRatio: je?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: ne++,
        _context: Ye,
        _configureFormat: re,
        _alphaMode: ie,
        _renderingContexts: []
      }
    }

    function re(ee) {
      const Qe = ee._context.getCurrentTexture(),
        je = ee.scRT;
      je._colorTexture = Qe, je._colorView = Qe.createView({
        format: ee.format
      }), je._width = Qe.width, je._height = Qe.height
    }

    function oe(ee) {
      const Qe = ee.canvas;
      if (!Re(Qe)) return;
      const je = ee._w ?? Qe.clientWidth,
        le = ee._h ?? Qe.clientHeight;
      if (!(je > 0 && le > 0)) return;
      const Me = Math.min(globalThis.devicePixelRatio || 1, ee.maxDevicePixelRatio);
      Ke(ee, je * Me | 0, le * Me | 0)
    }

    function Ke(ee, Qe, je) {
      const le = ee.canvas,
        Me = 0 | Qe,
        ae = 0 | je;
      if (Me > 0 && ae > 0 && (Me !== le.width || ae !== le.height)) {
        le.width = Me, le.height = ae, ee.scRT._width = Me, ee.scRT._height = ae;
        for (const Qe of ee._renderingContexts) Qe._resize?.()
      }
    }
    var ie = 0;

    function Ae(ee, Qe) {
      return -1 !== ee._renderingContexts.indexOf(Qe)
    }

    function we(ee, Qe) {
      return -1 === ee._renderingContexts.indexOf(Qe) && (ee._renderingContexts.push(Qe), !0)
    }
    var fe = null;
    var Ne = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function Pe(ee, Qe) {
      const ae = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...fe ? fe() : {}
      });
      ae || (0, le.d)(47);
      const Re = fe?.deviceFeatures?.(ae, Qe) ?? function(ee) {
          return Ne.filter((Qe => ee.features.has(Qe)))
        }(ae),
        ne = await ae.requestDevice({
          requiredFeatures: Re,
          requiredLimits: Qe?.requiredLimits
        });
      console.log(`${Me} - WebGPU engine`);
      const Ke = !!Qe?.useHighPrecisionMatrix,
        ie = !!Qe?.useFloatingOrigin;
      if (ie && !Ke && (0, le.d)(48), Ke) {
        const {
          allocateF64Mat4: ee
        } = await je.e(719).then((() => je(68266)));
        0
      }
      let Ae, we, Pe, me;
      if (ie) {
        const [{
          wrapRenderableForFO: ee,
          lightFoVersion: Qe,
          applyLightFoOffset: le
        }, {
          makePackMeshWorld: Me
        }] = await Promise.all([je.e(720).then((() => je(68272))), je.e(721).then((() => je(68275)))]);
        Ae = ee, we = Me, Pe = Qe, me = le
      }
      const pe = {
          _device: ne
        },
        ce = [pe];
      return Object.assign(pe, {
        engine: pe,
        surfaces: ce,
        _surfaces: ce,
        _device: ne,
        _options: Qe,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Ke,
        useFloatingOrigin: ie,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: Ae,
        _makePackMeshWorld: we,
        _lightFoVersion: Pe,
        _applyLightFoOffset: me
      }, Ye(pe, ee, Qe)), oe(pe), re(pe), pe
    }

    function me(ee, Qe, je) {
      Ke(ee, Qe, je)
    }

    function pe(ee) {
      ee._animFrameId && cancelAnimationFrame(ee._animFrameId), ee._animFrameId = 0, ee._renderFn = null, ee._flushGpuRetirements?.(ee)
    }

    function ce(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.surfaces;
      if (je !== ee.surfaces)
        for (let Me = je.length; Me--;) je[Me].engine !== ee && (0, le.d)(49);
      ve(ee, Qe, je)
    }

    function ve(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee._surfaces,
        le = 0;
      for (let ae = je.length; ae--;) le += je[ae]._renderingContexts.length;
      if (!le) return ee.drawCallCount = 0, ee._flushGpuRetirements?.(ee);
      const Me = ee._device.createCommandEncoder({
        label: "frame"
      });
      ee._currentEncoder = Me, ee._currentDelta = Qe;
      try {
        ee._gpuTimerBegin?.(Me), le = 0;
        for (let ee = 0; ee < je.length; ee++) {
          const Qe = je[ee];
          Qe._capturePreFrame?.(Qe), re(Qe);
          const Me = Qe._renderingContexts;
          for (let ee = 0; ee < Me.length; ee++) {
            const Qe = Me[ee];
            Qe._update(), le += Qe._drawCallsPre + Qe._record()
          }
        }
        const Qe = ee._currentEncoder;
        for (let ee = 0; ee < je.length; ee++) {
          const le = je[ee];
          le._captureService?.(le, Qe)
        }
        ee._gpuTimerEnd?.(Qe), ee._cbs[0] = Qe.finish(), ee._device.queue.submit(ee._cbs), ee._flushGpuRetirements?.(ee), ee.drawCallCount = le, ee._gpuTimerResolve?.()
      } finally {
        ee._currentEncoder = void 0
      }
    }
  },
  57495: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => ae,
      i: () => le
    });
    var le = globalThis.GPUTextureUsage,
      Me = globalThis.GPUBufferUsage,
      ae = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  57545: (ee, Qe, je) => {
    function le(ee) {
      Me(ee.splice(0))
    }

    function Me(ee) {
      for (const je of ee) try {
        je()
      } catch (Qe) {
        console.error("GPU resource retirement failed.", Qe)
      }
    }

    function ae(ee, Qe) {
      ee._flushGpuRetirements ??= Re, (ee._retirements ??= []).push(Qe)
    }

    function Re(ee) {
      const Qe = ee._retirements;
      if (!Qe) return;
      ee._retirements = null;
      const je = ee._retiring ??= new Set;
      je.add(Qe), queueMicrotask((() => {
        ee._device.queue.onSubmittedWorkDone().then((() => {
          je.delete(Qe), le(Qe)
        })).catch((() => {}))
      }))
    }

    function ne(ee) {
      const Qe = ee._retirements,
        je = ee._retiring;
      ee._retirements = null, ee._retiring = null, Qe && le(Qe), je?.forEach(le)
    }
    je.d(Qe, {
      e: () => ne,
      i: () => ae
    })
  },
  57539: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      h: () => Re,
      i: () => ne
    });
    var le = je(57495);

    function Me(ee) {
      const Qe = ee.size;
      return "canvas" in Qe ? Qe.canvas : Qe
    }

    function ae(ee) {
      return {
        _descriptor: ee,
        _resolveSize: Me,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Re(ee, Qe) {
      if (ee._eager) return void ee._syncEager?.(Qe);
      ne(ee);
      const je = ee._descriptor,
        {
          width: ae,
          height: Re
        } = (ee._resolveSize ?? Me)(je);
      ee._width = ae, ee._height = Re;
      const Ye = Qe._device;
      je.format && (ee._colorTexture = Ye.createTexture({
        label: je.lbl,
        size: {
          width: ae,
          height: Re
        },
        format: je.format,
        sampleCount: je.samples,
        usage: le.i.RENDER_ATTACHMENT | le.i.TEXTURE_BINDING | le.i.COPY_SRC | le.i.COPY_DST
      }), ee._colorView = ee._colorTexture.createView()), je.dFormat && (ee._depthTexture = Ye.createTexture({
        label: je.lbl,
        size: {
          width: ae,
          height: Re
        },
        format: je.dFormat,
        sampleCount: je.samples,
        usage: le.i.RENDER_ATTACHMENT | le.i.TEXTURE_BINDING
      }), ee._depthView = ee._depthTexture.createView())
    }

    function ne(ee) {
      if (!ee || ee._eager && !ee._disposeAttachments) return;
      const Qe = ee._colorTexture,
        je = ee._depthTexture;
      if (ee._colorTexture = ee._depthTexture = null, ee._colorView = ee._depthView = null, ee._width = ee._height = 0, ee._disposeAttachments) ee._disposeAttachments(Qe, je);
      else try {
        Qe?.destroy()
      } finally {
        !1 !== ee._ownsDepthTexture && je?.destroy()
      }
    }
  },
  57552: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      h: () => Me,
      i: () => ae
    });
    var le = Float32Array,
      Me = Float64Array,
      ae = Uint32Array
  },
  57554: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    var le = 16
  },
  57491: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = null;

    function Me(ee) {
      for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), Me = 1; Me < Qe; Me++) je[Me - 1] = arguments[Me];
      const ae = new Error(le?.(ee, je) ?? `#${ee}`);
      throw ae.lite = je, ae
    }
  },
  57523: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(57505);

    function Me(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const je = Qe.compare,
        Me = Qe.lodMinClamp ?? 0,
        ae = Qe.lodMaxClamp ?? 32,
        Re = void 0 !== je || 0 !== Me || 32 !== ae ? `${je??""}:${Me}:${ae}` : "";
      return (0, le.e)(ee, Qe, Re)
    }
  },
  57503: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    var le = null;

    function Me(ee) {
      const Qe = le ??= new WeakMap;
      Qe.set(ee, (Qe.get(ee) ?? 0) + 1)
    }

    function ae(ee) {
      Me(ee.texture)
    }
  },
  57505: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne
    });
    var le = null,
      Me = "nearest",
      ae = "clamp-to-edge",
      Re = {
        minFilter: Me,
        magFilter: Me,
        mipmapFilter: Me,
        addressModeU: ae,
        addressModeV: ae,
        addressModeW: ae,
        maxAnisotropy: 1
      };

    function ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Me = ee._device,
        ae = le ??= new WeakMap;
      let ne = ae.get(Me);
      ne || ae.set(Me, ne = new Map);
      let Ye = je;
      for (const le in Re) {
        const ee = le;
        Ye += `:${Qe[ee]??Re[ee]}`
      }
      let re = ne.get(Ye);
      return re || ne.set(Ye, re = Me.createSampler(Qe)), re
    }
  },
  57549: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ce,
      g: () => He
    });
    var le = je(57539),
      Me = je(57536);

    function ae(ee, Qe) {
      Qe._passes.length = 0, ee._currentProcessedTask = Qe;
      try {
        Qe.record()
      } finally {
        ee._currentProcessedTask = null
      }
    }
    var Re = je(57552);

    function ne(ee) {
      const Qe = ee.worldMatrixVersion;
      if (ee._viewVer === Qe) return ee._viewCache;
      const je = ee._viewCache,
        le = ee.worldMatrix,
        Me = ee._useFloatingOrigin,
        ae = Me ? 0 : le[12],
        Re = Me ? 0 : le[13],
        ne = Me ? 0 : le[14];
      return je[0] = le[0], je[1] = le[4], je[2] = le[8], je[3] = 0, je[4] = le[1], je[5] = le[5], je[6] = le[9], je[7] = 0, je[8] = le[2], je[9] = le[6], je[10] = le[10], je[11] = 0, je[12] = -(le[0] * ae + le[1] * Re + le[2] * ne), je[13] = -(le[4] * ae + le[5] * Re + le[6] * ne), je[14] = -(le[8] * ae + le[9] * Re + le[10] * ne), je[15] = 1, ee._viewVer = Qe, je
    }
    var Ye = null;

    function re(ee) {
      return ee._projFov === ee.fov && ee._projNear === ee.nearPlane && ee._projFar === ee.farPlane || (ee._projFov = ee.fov, ee._projNear = ee.nearPlane, ee._projFar = ee.farPlane, ee._projRev = (ee._projRev ?? 0) + 1), ee.worldMatrixVersion + (ee._projRev ?? 0)
    }

    function oe(ee, Qe) {
      const je = re(ee);
      if (ee._projVer === je && ee._projAspect === Qe) return ee._projCache;
      const le = ee._projCache;
      return null !== Ye && ee.ortho ? Ye(ee, Qe, le) : function(ee, Qe, je, le, Me) {
        const ae = 1 / Math.tan(.5 * Qe),
          Re = Me - le;
        ee[0] = ae / je, ee[5] = ae, ee[10] = -le / Re, ee[11] = 1, ee[14] = Me * le / Re
      }(le, ee.fov, Qe, ee.nearPlane, ee.farPlane), ee._projVer = je, ee._projAspect = Qe, le
    }
    var Ke = je(57495);

    function ie(ee, Qe, je) {
      return ee._device.createBuffer({
        label: je,
        size: (le = Qe, Me = 16, Math.ceil(le / Me) * Me),
        usage: Ke.c.UNIFORM | Ke.c.COPY_DST
      });
      var le, Me
    }
    var Ae = je(57545),
      we = null;

    function fe(ee) {
      const Qe = ee._device,
        je = we ??= new WeakMap;
      let le = je.get(Qe);
      return le || (le = Qe.createBindGroupLayout({
        label: "KN",
        entries: [{
          binding: 0,
          visibility: Ke.f.VERTEX | Ke.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Ke.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), je.set(Qe, le)), le
    }

    function Ne(ee, Qe, je) {
      const le = ee._device,
        Me = ie(ee, Qe.byteLength, je);
      try {
        le.queue.writeBuffer(Me, 0, Qe.buffer, Qe.byteOffset, Qe.byteLength)
      } catch (ae) {
        throw Me.destroy(), ae
      }
      return Me
    }
    var Pe = je(57554),
      me = new Re.i(1),
      pe = new Re.d(me.buffer);

    function ce(ee) {
      let Qe = 0;
      for (const je of ee) Qe += je._lightVersion ?? 0;
      return Qe
    }

    function ve(ee, Qe) {
      ee.fill(0);
      let je = 0;
      for (const le of Qe) {
        if (je >= Pe.e) break;
        le._writeLightUbo && (le._writeLightUbo(ee, 4 + 16 * je), je++)
      }
      me[0] = je, ee[0] = pe[0]
    }

    function Se(ee, Qe) {
      let je = Qe._lightGpuState;
      const le = 16 + 16 * Pe.e * 4;
      if (je && je._byteSize === le) return je;
      const Me = !je;
      je?._buffer.destroy();
      const ae = new Re.d(le / 4);
      return ve(ae, Qe.lights), ee._applyLightFoOffset?.(ae, Qe), je = {
        _buffer: Ne(ee, ae),
        _scratch: ae,
        L_: ce(Qe.lights) + (ee._lightFoVersion?.(Qe) ?? 0),
        _listVersion: Qe._lightListVersion ?? 0,
        _lightCount: Qe.lights.length,
        _byteSize: le
      }, Qe._lightGpuState = je, Me && Qe._disposables.push((() => {
        Qe._lightGpuState?._buffer.destroy(), Qe._lightGpuState = void 0
      })), je
    }

    function he(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Me = Qe;
      if (0 === le && 16 === Me.length) return void ee.set(Me, je);
      const ae = le,
        Re = je;
      ee[Re + 0] = Me[ae + 0], ee[Re + 1] = Me[ae + 1], ee[Re + 2] = Me[ae + 2], ee[Re + 3] = Me[ae + 3], ee[Re + 4] = Me[ae + 4], ee[Re + 5] = Me[ae + 5], ee[Re + 6] = Me[ae + 6], ee[Re + 7] = Me[ae + 7], ee[Re + 8] = Me[ae + 8], ee[Re + 9] = Me[ae + 9], ee[Re + 10] = Me[ae + 10], ee[Re + 11] = Me[ae + 11], ee[Re + 12] = Me[ae + 12], ee[Re + 13] = Me[ae + 13], ee[Re + 14] = Me[ae + 14], ee[Re + 15] = Me[ae + 15]
    }

    function Ge(ee, Qe, je, le, Me) {
      ee.fill(0);
      const ae = function(ee, Qe) {
          const je = re(ee);
          if (ee._vpVer === je && ee._vpAspect === Qe) return ee._vpCache;
          const le = ee._vpCache;
          return function(ee, Qe, je, le, Me, ae) {
            const Re = je[le],
              ne = je[le + 1],
              Ye = je[le + 2],
              re = je[le + 3],
              oe = je[le + 4],
              Ke = je[le + 5],
              ie = je[le + 6],
              Ae = je[le + 7],
              we = je[le + 8],
              fe = je[le + 9],
              Ne = je[le + 10],
              Pe = je[le + 11],
              me = je[le + 12],
              pe = je[le + 13],
              ce = je[le + 14],
              ve = je[le + 15];
            let Se = Me[ae],
              he = Me[ae + 1],
              Ge = Me[ae + 2],
              Fe = Me[ae + 3];
            ee[Qe] = Re * Se + oe * he + we * Ge + me * Fe, ee[Qe + 1] = ne * Se + Ke * he + fe * Ge + pe * Fe, ee[Qe + 2] = Ye * Se + ie * he + Ne * Ge + ce * Fe, ee[Qe + 3] = re * Se + Ae * he + Pe * Ge + ve * Fe, Se = Me[ae + 4], he = Me[ae + 5], Ge = Me[ae + 6], Fe = Me[ae + 7], ee[Qe + 4] = Re * Se + oe * he + we * Ge + me * Fe, ee[Qe + 5] = ne * Se + Ke * he + fe * Ge + pe * Fe, ee[Qe + 6] = Ye * Se + ie * he + Ne * Ge + ce * Fe, ee[Qe + 7] = re * Se + Ae * he + Pe * Ge + ve * Fe, Se = Me[ae + 8], he = Me[ae + 9], Ge = Me[ae + 10], Fe = Me[ae + 11], ee[Qe + 8] = Re * Se + oe * he + we * Ge + me * Fe, ee[Qe + 9] = ne * Se + Ke * he + fe * Ge + pe * Fe, ee[Qe + 10] = Ye * Se + ie * he + Ne * Ge + ce * Fe, ee[Qe + 11] = re * Se + Ae * he + Pe * Ge + ve * Fe, Se = Me[ae + 12], he = Me[ae + 13], Ge = Me[ae + 14], Fe = Me[ae + 15], ee[Qe + 12] = Re * Se + oe * he + we * Ge + me * Fe, ee[Qe + 13] = ne * Se + Ke * he + fe * Ge + pe * Fe, ee[Qe + 14] = Ye * Se + ie * he + Ne * Ge + ce * Fe, ee[Qe + 15] = re * Se + Ae * he + Pe * Ge + ve * Fe
          }(le, 0, oe(ee, Qe), 0, ne(ee), 0), ee._vpVer = je, ee._vpAspect = Qe, le
        }(le, Me),
        Re = ne(le),
        Ye = le.worldMatrix;
      he(ee, ae, 0), he(ee, Re, 16), Qe.useFloatingOrigin ? (ee[32] = 0, ee[33] = 0, ee[34] = 0) : (ee[32] = Ye[12], ee[33] = Ye[13], ee[34] = Ye[14]), ee[87] = Qe.canvas.width;
      const Ke = je.imageProcessing;
      ee[76] = Ke.exposure, ee[77] = Ke.contrast, ee[78] = je._envTextures?.lodGenerationScale ?? .8, ee[79] = +Ke.toneMappingEnabled, ee[37] = Qe.canvas.height
    }

    function Fe(ee, Qe) {
      return {
        _renderables: ee,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: Qe
      }
    }

    function ge(ee, Qe, je) {
      ee.clr ??= !0;
      const Me = ee.rt._descriptor,
        ae = ee.depth?._descriptor,
        Ye = {
          _colorFormat: Me.format,
          _depthStencilFormat: ae?.dFormat ?? Me.dFormat,
          _depthCompare: Me.depthCompare ?? ae?.depthCompare,
          _sampleCount: Me.samples
        },
        oe = {
          loadOp: "clear",
          storeOp: "store"
        },
        Ke = {
          ...Fe([], -1),
          name: ee.name,
          _config: ee,
          _ownsTargets: !ee.sharedRt,
          engine: Qe,
          KN: je,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [oe]
          },
          _colorAttachment: oe,
          _sceneUBO: ie(Qe, 368),
          _suData: new Re.d(92),
          _sceneUboCacheKey: [],
          _targetSignature: Ye,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Ke._disposed) throw new Error("RenderTask has been disposed.");
            Ke._recordExplicit ? Ke._recordExplicit(Ke, !0) : ze(Ke, !1 !== ee.autoMirror ? je._renderables.slice() : Ke._renderables, !0)
          },
          execute: () => function(ee, Qe, je) {
            if (!1 === ee.enabled) return 0;
            const le = ee.KN;
            ! function(ee, Qe, je) {
              const le = ee.KN;
              !1 !== ee._config.autoMirror && ee._lastVersion !== le._renderableVersion && ze(ee, le._renderables.slice());
              Te(ee, Qe);
              const Me = ee._updateContext,
                ae = ee._config.cam ?? le.camera;
              je._colorFormat && (ee._config._skipClusteredLights || le._clusteredLightUpdater?.(ae, Me.targetWidth, Me.targetHeight), function(ee, Qe) {
                const je = Se(ee, Qe),
                  le = ce(Qe.lights) + (ee._lightFoVersion?.(Qe) ?? 0),
                  Me = Qe._lightListVersion ?? 0;
                le === je.L_ && Me === je._listVersion && Qe.lights.length === je._lightCount || (je.L_ = le, je._listVersion = Me, je._lightCount = Qe.lights.length, ve(je._scratch, Qe.lights), ee._applyLightFoOffset?.(je._scratch, Qe), ee._device.queue.writeBuffer(je._buffer, 0, je._scratch)), je._buffer
              }(Qe, le));
              (function(ee, Qe, je, le) {
                if (!le) return;
                const Me = le.viewport,
                  ae = ee._config.rt,
                  Re = (ee._config.cs ? Qe.canvas.width / Qe.canvas.height : ae._width / ae._height) * (Me ? Me.width / Me.height : 1),
                  ne = je.fog,
                  Ye = je.imageProcessing,
                  oe = re(le),
                  Ke = je._envTextures,
                  ie = ee._sceneUboCacheKey;
                if (ie[0] === le && ie[1] === ne && ie[2] === oe && ie[3] === Re && ie[4] === Ye.exposure && ie[5] === Ye.contrast && ie[6] === Ke) return;
                ie[0] = le, ie[1] = ne, ie[2] = oe, ie[3] = Re, ie[4] = Ye.exposure, ie[5] = Ye.contrast, ie[6] = Ke;
                const Ae = ee._suData;
                Ge(Ae, Qe, je, le, Re);
                const we = je._sceneUboContributors;
                if (we)
                  for (const re of we) re(Ae, je);
                Qe._device.queue.writeBuffer(ee._sceneUBO, 0, Ae)
              })(ee, Qe, le, ae), Me.TQe = ae, ee._batchState?._reset(), Ue(ee._opaqueBindings, Me), Ue(ee._directBindings, Me), Ue(ee._transparentBindings, Me), ee._batchState?._flush(Qe),
                function(ee, Qe) {
                  const je = ee._transparentBindings;
                  if (je.length <= 1 || !Qe) return;
                  const le = ne(Qe);
                  for (const Me of je) {
                    const ee = Me.renderable._worldCenter;
                    Me._sortDistance = ee ? ee[0] * le[2] + ee[1] * le[6] + ee[2] * le[10] + le[14] : 0
                  }
                  je.sort(te)
                }(ee, ae)
            }(ee, Qe, je);
            const Me = ee._colorAttachment,
              ae = ee._config;
            ae.rt._colorView && (ae.rt === le.surface.scRT && (Me.view = ae.rt._colorView), Me.resolveTarget = ae.rst?._colorView ?? void 0, Me.clearValue = ae.clrColor ?? le.clearColor, Me.loadOp = ae.clr ? "clear" : "load");
            if (ee._executeWithTransmission) return ee._executeWithTransmission(je._sampleCount);
            const Re = Qe._currentEncoder.beginRenderPass(ee._renderPassDescriptor),
              Ye = Le(ee, Re);
            return Re.end(), Ye
          }(Ke, Qe, Ye),
          dispose() {
            if (Ke._disposed) return;
            Ke._disposed = !0;
            const Qe = Ke._pendingMeshes;
            Qe && (Qe.length = 0);
            for (const ee of Ke._renderables) Ke._retireRenderable?.(Ke.engine, ee);
            Ke._passes.length = Ke._opaqueBindings.length = Ke._directBindings.length = 0, Ke._transparentBindings.length = Ke._renderables.length = Ke._ob.length = 0, Ke._ownsTargets && ((0, le.i)(ee.rt), (0, le.i)(ee.rst)), ee.depth?._eager || (0, le.i)(ee.depth);
            const je = Ke._sceneUBO;
            (0, Ae.i)(Ke.engine, (() => je.destroy())), Ke._batchState?._release(Ke.engine), Ke._batchState = void 0
          }
        };
      return Ke
    }

    function te(ee, Qe) {
      return Qe._sortDistance - ee._sortDistance || ee.renderable.order - Qe.renderable.order
    }

    function Be(ee, Qe) {
      return ee.renderable.order - Qe.renderable.order
    }

    function ze(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee._renderables,
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        ae = arguments.length > 4 ? arguments[4] : void 0;
      const Re = ee._config,
        ne = Re.rt,
        Ye = ee._batchState,
        re = Fe(Qe, ee.KN._renderableVersion);
      if (je) {
        const Qe = (Qe, je) => {
          Qe && (je || ee._ownsTargets || Qe._eager) && (0, le.h)(Qe, ee.engine)
        };
        Qe(ne), ne._descriptor.samples > 1 && Qe(Re.rst), Qe(Re.depth, !0)
      }
      const {
        _opaqueBindings: oe,
        _directBindings: Ke,
        _transparentBindings: ie
      } = re;
      try {
        for (const je of Qe) {
          const Qe = je.bind(ee.engine, ee._targetSignature);
          re._batchState = ee._targetSignature._collectBatches?.(re._batchState, Qe), je.isTransparent || je._transmissive ? ie.push(Qe) : je._direct ? Ke.push(Qe) : oe.push(Qe)
        }
        oe.sort(Be), Ke.sort(Be), je && Te(ee, ee.engine, !1)
      } catch (Ae) {
        throw re._batchState?._release(void 0, ae ?? [Ye]), Ae
      }
      return je && (! function(ee, Qe) {
        const je = ee._config,
          le = ee._colorAttachment;
        le.view = Qe._colorView, ee._renderPassDescriptor.colorAttachments = Qe._colorView ? [le] : [];
        const Me = je.depth ?? Qe,
          ae = Me._depthView;
        let Re;
        if (ae) {
          const ee = Me._descriptor,
            Qe = (je.depth ? Me._eager : !1 === je.depthClear) ? "load" : "clear";
          Re = {
            view: ae,
            depthClearValue: ee.depthClearValue ?? 0,
            depthLoadOp: Qe,
            depthStoreOp: "store"
          }, ee.dFormat?.includes("stencil") && (Re.stencilClearValue = 0, Re.stencilLoadOp = Qe, Re.stencilStoreOp = "store")
        }
        ee._renderPassDescriptor.depthStencilAttachment = Re
      }(ee, ne), ee._updateContext.targetWidth = ne._width, ee._updateContext.targetHeight = ne._height), Me && (Object.assign(ee, re), Ye?._release(ee.engine, [re._batchState])), re
    }

    function Le(ee, Qe) {
      const je = ee.engine,
        le = ee._config,
        ae = le.rt,
        Re = ee.KN,
        ne = ee._opaqueBindings,
        Ye = ee._ob,
        re = ee._sceneBG;
      if (function(ee, Qe, je, le) {
          const Me = Qe?.viewport;
          if (!Me) return;
          const ae = Math.floor(Me.x * je),
            Re = Math.floor((1 - Me.y - Me.height) * le),
            ne = Math.ceil((Me.x + Me.width) * je) - ae,
            Ye = Math.ceil((1 - Me.y) * le) - Re;
          ee.setViewport(ae, Re, ne, Ye, 0, 1), ee.setScissorRect(ae, Re, ne, Ye)
        }(Qe, le.cam ?? Re.camera, ae._width, ae._height), Qe.setBindGroup(0, re), ee._lastVis !== Me.c || !Ye.length) {
        const Qe = ae._descriptor,
          le = je._device.createRenderBundleEncoder({
            colorFormats: Qe.format ? [Qe.format] : [],
            depthStencilFormat: ee._targetSignature._depthStencilFormat,
            sampleCount: Qe.samples
          });
        le.setBindGroup(0, re), qe(le, ne, je), Ye[0] = le.finish(), ee._lastVis = Me.c
      }
      let oe = ne.length;
      return Qe.executeBundles(Ye), Qe.setBindGroup(0, re), oe += qe(Qe, ee._directBindings, je), oe += qe(Qe, ee._transparentBindings, je), oe
    }

    function Te(ee, Qe) {
      let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const le = Se(Qe, ee.KN)._buffer;
      if (le === ee._lightsUBO) return;
      const Me = Qe._device.createBindGroup({
        layout: fe(Qe),
        entries: [{
          binding: 0,
          resource: {
            buffer: ee._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: le
          }
        }]
      });
      ee._lightsUBO = le, ee._sceneBG = Me, je && (ee._ob = [])
    }

    function Ue(ee, Qe) {
      for (const je of ee) je.update?.(Qe)
    }

    function qe(ee, Qe, je) {
      let le = null,
        Me = 0;
      for (const ae of Qe) {
        const Qe = ae.renderable.mesh;
        Qe && !1 === Qe.visible || (ae.pipeline !== le && (ee.setPipeline(ae.pipeline), le = ae.pipeline), Me += ae.draw(ee, je))
      }
      return Me
    }

    function Je(ee) {
      const Qe = ee._materialSwapQueue;
      if (!Qe[0] || ee._runtimeBuilds?.w) return;
      let le, Me, ae;
      const Re = ee._renderables;
      for (const je of Qe) {
        const Qe = je.material;
        if (!Qe) continue;
        const ne = je._runtimeThinBuild;
        if (ne) {
          Me = ne(ee, je, Me);
          continue
        }
        const Ye = ee._groups.get(Qe._buildGroup),
          re = Ye?.r;
        if (!re) {
          (ae ??= []).push(je);
          continue
        }
        if (Ye._w?.(je)) {
          (ae ??= []).push([je, Qe]);
          continue
        }
        const oe = ee._meshDisposables.get(je);
        oe && (ee._meshDisposables.delete(je), (0, Ae.i)(ee.surface.engine, (() => oe.forEach((ee => ee())))));
        const Ke = Ye.o;
        let ie;
        for (let ee = Re.length; ee--;) Re[ee].mesh === je && (ie = Re.splice(ee, 1)[0]);
        Qe._csmGen = -~Qe._csmGen;
        const we = re(ee, je);
        if (Ke) {
          const ee = Ke.indexOf(ie);
          ee < 0 ? Ke.push(we) : Ke[ee] = we
        }
        le = Re.push(we)
      }
      if (le && (Re.sort(((ee, Qe) => ee.order - Qe.order)), ee._renderableVersion++, ee._materialEpoch++), Qe.length = 0, !ae) return Me;
      const ne = ae;
      return je.e(725).then((() => je(68298))).then((Qe => {
        let {
          C: je
        } = Qe;
        return je(ee, ne, Me)
      }), (Qe => {
        const je = ee._runtimeBuilds;
        je ? je._x(Qe) : console.error(Qe)
      }))
    }
    var We = null;

    function Ce(ee, Qe) {
      const je = ee.engine,
        Me = {
          _kind: "KN",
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
            je.useFloatingOrigin && Me.camera && !Me.camera._useFloatingOrigin && (Me.camera._useFloatingOrigin = !0, Me.camera._viewVer = -1, Me.camera._vpVer = -1);
            const ee = Me.fixedDeltaMs > 0 ? Me.fixedDeltaMs : je._currentDelta,
              Qe = je._currentEncoder;
            let le = 0;
            for (const je of Me._beforeRender) je(ee);
            Me._materialSwapQueue.length && Je(Me);
            for (const ae of Me._prePasses) le += ae.execute(Qe, je);
            for (const ae of Me._uniformUpdaters) ae.update(je);
            Me._drawCallsPre = le
          },
          _record: () => Me._frameGraph.execute(),
          _resize() {
            Me._frameGraph.build()
          }
        },
        Re = function() {
          const ee = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let Qe = 0; Qe < ee._tasks.length; Qe++) ae(ee, ee._tasks[Qe]);
              for (const Qe of ee._tasks)
                for (const ee of Qe._passes) ee._initialize()
            },
            execute() {
              let Qe = 0;
              for (const je of ee._tasks)
                if (!1 !== je.executionEnabled)
                  if (je.execute) Qe += je.execute();
                  else
                    for (const ee of je._passes) Qe += ee._execute();
              return Qe
            },
            dispose() {
              for (const Qe of ee._tasks) Qe.dispose();
              ee._tasks.length = 0, ee._currentProcessedTask = null
            }
          };
          return ee
        }();
      if (Me._frameGraph = Re, !1 !== Qe?.defaultRenderTask) {
        const Qe = ee.msaaSamples > 1,
          ae = Qe ? (0, le.d)({
            lbl: "scene-color",
            format: ee.format,
            dFormat: "depth24plus-stencil8",
            samples: ee.msaaSamples,
            size: ee
          }) : ee.scRT,
          ne = Qe ? void 0 : (0, le.d)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: ee
          });
        ! function(ee, Qe) {
          ee._tasks.push(Qe)
        }(Re, ge({
          name: "KN",
          rt: ae,
          rst: Qe ? ee.scRT : void 0,
          depth: ne
        }, je, Me))
      }
      return Me._disposables.push((() => Re.dispose())), Me
    }
    async function ye(ee) {
      const Qe = ee;
      for (Qe._built || (Qe._materialSwapQueue.length = 0); Qe._deferredBuilders.length;) {
        const ee = Qe._deferredBuilders.splice(0);
        await Promise.all(ee.map((ee => ee())))
      }
      await Je(Qe), We?.get(Qe)?.() || (Qe._runtimeBuilds?._e(), Qe._renderableVersion++, Qe._built = !0), await (Qe._rebuildHook?.(Qe))
    }
    var Ie = null;
    async function He(ee) {
      const Qe = ee,
        le = Qe.surface;
      (0, Me.f)(le, Qe) || (await ye(ee), Qe._renderables.sort(se), await Promise.all(Qe._frameGraph._tasks.map((ee => ee._preload?.()))), Ie && await Ie(Qe), Qe._frameGraph.build(), le._renderingContexts[0] && (await je.e(723).then((() => je(68284)))).configureSwapchainOverlayScene(le, Qe), We?.get(Qe)?.() || (0, Me.j)(le, Qe))
    }
    var se = (ee, Qe) => ee.order - Qe.order
  },
  57531: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      g: () => oe
    });
    var le = je(57491),
      Me = je(57495),
      ae = je(57503),
      Re = je(57505),
      ne = je(57510),
      Ye = je(57514);

    function re(ee, Qe, je) {
      let ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (Qe < 1 || je < 1) && (0, le.d)(676, Qe, je);
      const re = ee._device,
        oe = ne.mipMaps ?? !1,
        Ke = ne.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        ie = oe ? (0, Ye.b)(Qe, je) : 1,
        Ae = re.createTexture({
          size: {
            width: Qe,
            height: je
          },
          format: Ke,
          mipLevelCount: ie,
          usage: Me.i.TEXTURE_BINDING | Me.i.COPY_DST | Me.i.RENDER_ATTACHMENT
        }),
        we = {
          addressModeU: ne.addressModeU ?? "clamp-to-edge",
          addressModeV: ne.addressModeV ?? "clamp-to-edge",
          minFilter: ne.minFilter ?? "linear",
          magFilter: ne.magFilter ?? "linear",
          mipmapFilter: oe ? "linear" : "nearest"
        },
        fe = (0, Re.e)(ee, we),
        Ne = {
          texture: Ae,
          view: Ae.createView(),
          sampler: fe,
          width: Qe,
          height: je
        };
      return (0, ae.d)(Ne), ee._dlr && ee._dlr.t(Ne, {
        kind: "dynamic",
        width: Qe,
        height: je,
        format: Ke,
        levels: ie,
        samplerDesc: we,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Ne
    }

    function oe(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Me = le.invertY ?? !0,
        ae = le.premultiplyAlpha ?? !1;
      ee._device.queue.copyExternalImageToTexture({
        source: je,
        flipY: Me
      }, {
        texture: Qe.texture,
        premultipliedAlpha: ae
      }, [Qe.width, Qe.height]);
      const Re = Qe._recoverySource;
      Re && "dynamic" === Re.kind && (Re.source = je, Re.flipY = Me, Re.premultipliedAlpha = ae), Qe.texture.mipLevelCount > 1 && (0, ne.generateMipmaps)(ee, Qe.texture)
    }
  },
  57529: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye
    });
    var le = je(57491),
      Me = je(57495),
      ae = je(57503),
      Re = je(57505),
      ne = je(57514);
    async function Ye(ee, Qe) {
      let Ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [re, oe] = function(ee) {
        const Qe = ee,
          je = [
            [Qe.displayWidth, Qe.displayHeight],
            [Qe.videoWidth, Qe.videoHeight],
            [Qe.naturalWidth, Qe.naturalHeight],
            [Qe.width, Qe.height]
          ];
        for (const [le, Me] of je)
          if (void 0 !== le && void 0 !== Me && Number.isInteger(le) && Number.isInteger(Me) && le > 0 && Me > 0) return [le, Me];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(Qe), [Ke, ie] = function(ee, Qe, je) {
        if (void 0 === je) return [ee, Qe];
        if (!Number.isInteger(je) || je < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${je})`);
        if (Math.max(ee, Qe) <= je) return [ee, Qe];
        const le = je / Math.max(ee, Qe);
        return ee >= Qe ? [je, Math.max(1, Math.round(Qe * le))] : [Math.max(1, Math.round(ee * le)), je]
      }(re, oe, Ye.maxDimension), Ae = Ye.mipMaps ?? !0, we = Ye.premultiplyAlpha ?? !1;
      let fe = Qe,
        Ne = null;
      const Pe = {
        texture: null
      };
      try {
        Ke === re && ie === oe || (Ne = await createImageBitmap(Qe, {
          resizeWidth: Ke,
          resizeHeight: ie,
          resizeQuality: "high",
          premultiplyAlpha: we ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), fe = Ne);
        const me = ee._device,
          pe = Ye.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          ce = Ae ? (0, ne.b)(Ke, ie) : 1,
          ve = ce > 1 ? (await Promise.resolve().then((() => je(57510)))).generateMipmaps : null,
          Se = {
            addressModeU: Ye.addressModeU ?? "repeat",
            addressModeV: Ye.addressModeV ?? "repeat",
            minFilter: Ye.minFilter ?? "linear",
            magFilter: Ye.magFilter ?? "linear",
            mipmapFilter: Ae ? "linear" : "nearest"
          };
        Se.maxAnisotropy = "linear" === Se.minFilter && "linear" === Se.magFilter && "linear" === Se.mipmapFilter ? 4 : 1;
        const he = Ye.invertY ?? !0,
          Ge = async Qe => {
            let je;
            me.pushErrorScope("validation"), me.pushErrorScope("out-of-memory");
            let ae = null;
            try {
              const je = Pe.texture = me.createTexture({
                size: {
                  width: Ke,
                  height: ie
                },
                format: pe,
                mipLevelCount: ce,
                usage: Me.i.TEXTURE_BINDING | Me.i.COPY_DST | Me.i.RENDER_ATTACHMENT
              });
              me.queue.copyExternalImageToTexture({
                source: Qe,
                flipY: he
              }, {
                texture: je,
                premultipliedAlpha: we
              }, {
                width: Ke,
                height: ie
              }), ve && ve(ee, je), ae = (0, Re.e)(ee, Se)
            } catch (Ae) {
              je = Ae
            }
            const [ne, Ye] = await Promise.all([me.popErrorScope(), me.popErrorScope()]);
            if (je) throw je;
            const re = Ye ?? ne;
            if (re) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${re.message}`, {
              cause: re
            });
            const oe = Pe.texture;
            return oe && ae || (0, le.d)(677), {
              texture: oe,
              view: oe.createView(),
              sampler: ae,
              width: Ke,
              height: ie
            }
          }, Fe = await (ee._dlr?.x(fe, Ke, ie, pe, ce, Se, he, we, Ge)) ?? await Ge(fe);
        return (0, ae.d)(Fe), Fe
      } catch (me) {
        throw Pe.texture?.destroy(), me
      } finally {
        Ne?.close()
      }
    }
  },
  57510: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      generateMipmaps: () => Ae,
      recordMipmaps: () => we
    });
    var le = je(57495),
      Me = je(57505),
      ae = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Re = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      ne = null,
      Ye = null,
      re = null,
      oe = null,
      Ke = null;

    function ie(ee) {
      const Qe = ee._device;
      Qe !== Ke && (ne?.clear(), ne = null, Ye = null, re = null, oe = null, Ke = null, Ke = Qe), Ye ??= Qe.createShaderModule({
        code: Re
      }), re ??= function(ee) {
        return (0, Me.e)(ee, ae)
      }(ee), oe ??= Qe.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: le.f.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: le.f.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function Ae(ee, Qe, je) {
      const le = ee._device,
        Me = le.createCommandEncoder();
      we(ee, Qe, Me, je), le.queue.submit([Me.finish()])
    }

    function we(ee, Qe, je, le) {
      if (Qe.mipLevelCount <= 1) return;
      const Me = ee._device,
        ae = function(ee, Qe) {
          const je = ee._device;
          ie(ee), ne ??= new Map;
          let le = ne.get(Qe);
          return le || (le = je.createRenderPipeline({
            layout: je.createPipelineLayout({
              bindGroupLayouts: [oe]
            }),
            vertex: {
              module: Ye,
              entryPoint: "vs"
            },
            fragment: {
              module: Ye,
              entryPoint: "fs",
              targets: [{
                format: Qe
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), ne.set(Qe, le)), le
        }(ee, Qe.format),
        Re = null != le ? {
          dimension: "2d",
          baseArrayLayer: le,
          arrayLayerCount: 1
        } : {};
      for (let ne = 1; ne < Qe.mipLevelCount; ne++) {
        const ee = Qe.createView({
            baseMipLevel: ne - 1,
            mipLevelCount: 1,
            ...Re
          }),
          le = Qe.createView({
            baseMipLevel: ne,
            mipLevelCount: 1,
            ...Re
          }),
          Ye = Me.createBindGroup({
            layout: oe,
            entries: [{
              binding: 0,
              resource: ee
            }, {
              binding: 1,
              resource: re
            }]
          }),
          Ke = je.beginRenderPass({
            colorAttachments: [{
              view: le,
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
        Ke.setPipeline(ae), Ke.setBindGroup(0, Ye), Ke.draw(3), Ke.end()
      }
    }
  },
  57514: (ee, Qe, je) => {
    function le(ee, Qe) {
      return Math.floor(Math.log2(Math.max(ee, Qe))) + 1
    }
    je.d(Qe, {
      b: () => le
    })
  },
  57488: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      e: () => oe
    });
    var le = je(57491),
      Me = je(57495),
      ae = je(57503),
      Re = je(57505),
      ne = je(57510),
      Ye = je(57514);

    function re(ee, Qe, je, ne) {
      let re = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Qe < 1 || je < 1 || ne < 1) && (0, le.d)(722, Qe, je, ne);
      const oe = ee._device,
        Ke = re.mipMaps ?? !0,
        ie = re.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Ae = oe.createTexture({
          size: {
            width: Qe,
            height: je,
            depthOrArrayLayers: ne
          },
          dimension: "2d",
          format: ie,
          mipLevelCount: Ke ? (0, Ye.b)(Qe, je) : 1,
          usage: Me.i.TEXTURE_BINDING | Me.i.COPY_DST | Me.i.RENDER_ATTACHMENT
        }),
        we = (0, Re.e)(ee, {
          addressModeU: re.addressModeU ?? "repeat",
          addressModeV: re.addressModeV ?? "repeat",
          minFilter: re.minFilter ?? "linear",
          magFilter: re.magFilter ?? "linear",
          mipmapFilter: Ke ? "linear" : "nearest"
        }),
        fe = {
          texture: Ae,
          view: Ae.createView({
            dimension: "2d-array"
          }),
          sampler: we,
          width: Qe,
          height: je,
          layers: ne
        };
      return (0, ae.d)(fe), fe
    }

    function oe(ee, Qe, je, Me) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (je < 0 || je >= Qe.layers || (0 | je) !== je) && (0, le.d)(723, Qe.layers, je);
      const Re = ae.invertY ?? !0,
        Ye = ae.premultiplyAlpha ?? !1;
      ee._device.queue.copyExternalImageToTexture({
        source: Me,
        flipY: Re
      }, {
        texture: Qe.texture,
        origin: [0, 0, je],
        premultipliedAlpha: Ye
      }, [Qe.width, Qe.height, 1]), Qe.texture.mipLevelCount > 1 && (0, ne.generateMipmaps)(ee, Qe.texture, je)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);