export const id = 665;
export const ids = [665];
export const modules = {
  57344: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(57331),
      Vb = Qb(57347);

    function Hb(bb) {
      (0, Vb.d)(bb), (0, Yb.r)(bb);
      const Lb = bb._surfaces;
      for (const Qb of Lb) Qb._renderingContexts.length = 0, Qb._ro?.disconnect(), Qb._context.unconfigure();
      Lb.length = 0;
      try {
        bb._disposeManagedResources?.(), bb._disposeStorageBuffers?.()
      } finally {
        bb._device.destroy()
      }
    }
  },
  57331: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => wb,
      f: () => ib,
      h: () => Xb,
      l: () => Gb,
      m: () => Nb,
      q: () => ab,
      r: () => lb
    });
    var Yb = Qb(57278);
    var Vb = "Babylon Lite v1.32.0",
      Hb = Qb(57338);

    function Sb(bb) {
      return "clientWidth" in bb
    }
    var rb = 1;

    function fb(bb, Lb, Qb) {
      const fb = Lb.getContext("webgpu");
      fb || (0, Yb.c)(54), Sb(Lb) && Lb.setAttribute("data-engine", Vb);
      const mb = Qb?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        Ab = Qb?.srgb ? (Fb = mb).endsWith("-srgb") ? Fb : `${Fb}-srgb` : mb;
      var Fb;
      const wb = Qb?.alphaMode ?? "opaque";
      fb.configure({
        device: bb._device,
        format: mb,
        alphaMode: wb,
        viewFormats: [Ab]
      });
      const Xb = 1 === Qb?.msaaSamples ? 1 : 4,
        Gb = (0, Hb.d)({
          lbl: "swapchain",
          format: Ab,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return Gb._eager = !0, {
        engine: bb,
        canvas: Lb,
        format: Ab,
        msaaSamples: Xb,
        scRT: Gb,
        maxDevicePixelRatio: Qb?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: rb++,
        _context: fb,
        _configureFormat: mb,
        _alphaMode: wb,
        _renderingContexts: []
      }
    }

    function mb(bb) {
      const Lb = bb._context.getCurrentTexture(),
        Qb = bb.scRT;
      Qb._colorTexture = Lb, Qb._colorView = Lb.createView({
        format: bb.format
      }), Qb._width = Lb.width, Qb._height = Lb.height
    }

    function Ab(bb) {
      const Lb = bb.canvas;
      if (!Sb(Lb)) return;
      const Qb = bb._w ?? Lb.clientWidth,
        Yb = bb._h ?? Lb.clientHeight;
      if (!(Qb > 0 && Yb > 0)) return;
      const Vb = Math.min(globalThis.devicePixelRatio || 1, bb.maxDevicePixelRatio);
      Fb(bb, Qb * Vb | 0, Yb * Vb | 0)
    }

    function Fb(bb, Lb, Qb) {
      const Yb = bb.canvas,
        Vb = 0 | Lb,
        Hb = 0 | Qb;
      if (Vb > 0 && Hb > 0 && (Vb !== Yb.width || Hb !== Yb.height)) {
        Yb.width = Vb, Yb.height = Hb, bb.scRT._width = Vb, bb.scRT._height = Hb;
        for (const Lb of bb._renderingContexts) Lb._resize?.()
      }
    }
    var wb = 0;

    function Xb(bb, Lb) {
      return -1 !== bb._renderingContexts.indexOf(Lb)
    }

    function Gb(bb, Lb) {
      return -1 === bb._renderingContexts.indexOf(Lb) && (bb._renderingContexts.push(Lb), !0)
    }
    var Tb = null;
    var kb = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function ib(bb, Lb) {
      const Hb = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...Tb ? Tb() : {}
      });
      Hb || (0, Yb.c)(47);
      const Sb = Tb?.deviceFeatures?.(Hb, Lb) ?? function(bb) {
          return kb.filter((Lb => bb.features.has(Lb)))
        }(Hb),
        rb = await Hb.requestDevice({
          requiredFeatures: Sb,
          requiredLimits: Lb?.requiredLimits
        });
      console.log(`${Vb} - WebGPU engine`);
      const Fb = !!Lb?.useHighPrecisionMatrix,
        wb = !!Lb?.useFloatingOrigin;
      if (wb && !Fb && (0, Yb.c)(48), Fb) {
        const {
          allocateF64Mat4: bb
        } = await Qb.e(717).then((() => Qb(68138)));
        0
      }
      let Xb, Gb, ib, ab;
      if (wb) {
        const [{
          wrapRenderableForFO: bb,
          lightFoVersion: Lb,
          applyLightFoOffset: Yb
        }, {
          makePackMeshWorld: Vb
        }] = await Promise.all([Qb.e(718).then((() => Qb(68144))), Qb.e(719).then((() => Qb(68152)))]);
        Xb = bb, Gb = Vb, ib = Lb, ab = Yb
      }
      const lb = {
          _device: rb
        },
        Nb = [lb];
      return Object.assign(lb, {
        engine: lb,
        surfaces: Nb,
        _surfaces: Nb,
        _device: rb,
        _options: Lb,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Fb,
        useFloatingOrigin: wb,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: Xb,
        _makePackMeshWorld: Gb,
        _lightFoVersion: ib,
        _applyLightFoOffset: ab
      }, fb(lb, bb, Lb)), Ab(lb), mb(lb), lb
    }

    function ab(bb, Lb, Qb) {
      Fb(bb, Lb, Qb)
    }

    function lb(bb) {
      bb._animFrameId && cancelAnimationFrame(bb._animFrameId), bb._animFrameId = 0, bb._renderFn = null, bb._flushGpuRetirements?.(bb)
    }

    function Nb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bb.surfaces;
      if (Qb !== bb.surfaces)
        for (let Vb = Qb.length; Vb--;) Qb[Vb].engine !== bb && (0, Yb.c)(49);
      sb(bb, Lb, Qb)
    }

    function sb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bb._surfaces,
        Yb = 0;
      for (let Hb = Qb.length; Hb--;) Yb += Qb[Hb]._renderingContexts.length;
      if (!Yb) return bb.drawCallCount = 0, bb._flushGpuRetirements?.(bb);
      const Vb = bb._device.createCommandEncoder({
        label: "frame"
      });
      bb._currentEncoder = Vb, bb._currentDelta = Lb;
      try {
        bb._gpuTimerBegin?.(Vb), Yb = 0;
        for (let bb = 0; bb < Qb.length; bb++) {
          const Lb = Qb[bb];
          Lb._capturePreFrame?.(Lb), mb(Lb);
          const Vb = Lb._renderingContexts;
          for (let bb = 0; bb < Vb.length; bb++) {
            const Lb = Vb[bb];
            Lb._update(), Yb += Lb._drawCallsPre + Lb._record()
          }
        }
        const Lb = bb._currentEncoder;
        for (let bb = 0; bb < Qb.length; bb++) {
          const Yb = Qb[bb];
          Yb._captureService?.(Yb, Lb)
        }
        bb._gpuTimerEnd?.(Lb), bb._cbs[0] = Lb.finish(), bb._device.queue.submit(bb._cbs), bb._flushGpuRetirements?.(bb), bb.drawCallCount = Yb, bb._gpuTimerResolve?.()
      } finally {
        bb._currentEncoder = void 0
      }
    }
  },
  57285: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      f: () => Hb,
      j: () => Yb
    });
    var Yb = globalThis.GPUTextureUsage,
      Vb = globalThis.GPUBufferUsage,
      Hb = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  57347: (bb, Lb, Qb) => {
    function Yb(bb) {
      Vb(bb.splice(0))
    }

    function Vb(bb) {
      for (const Qb of bb) try {
        Qb()
      } catch (Lb) {
        console.error("GPU resource retirement failed.", Lb)
      }
    }

    function Hb(bb, Lb) {
      bb._flushGpuRetirements ??= Sb, (bb._retirements ??= []).push(Lb)
    }

    function Sb(bb) {
      const Lb = bb._retirements;
      if (!Lb) return;
      bb._retirements = null;
      const Qb = bb._retiring ??= new Set;
      Qb.add(Lb), queueMicrotask((() => {
        bb._device.queue.onSubmittedWorkDone().then((() => {
          Qb.delete(Lb), Yb(Lb)
        })).catch((() => {}))
      }))
    }

    function rb(bb) {
      const Lb = bb._retirements,
        Qb = bb._retiring;
      bb._retirements = null, bb._retiring = null, Lb && Yb(Lb), Qb?.forEach(Yb)
    }
    Qb.d(Lb, {
      d: () => rb,
      f: () => Hb
    })
  },
  57338: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      g: () => Sb,
      h: () => rb
    });
    var Yb = Qb(57285);

    function Vb(bb) {
      const Lb = bb.size;
      return "canvas" in Lb ? Lb.canvas : Lb
    }

    function Hb(bb) {
      return {
        _descriptor: bb,
        _resolveSize: Vb,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Sb(bb, Lb) {
      if (bb._eager) return void bb._syncEager?.(Lb);
      rb(bb);
      const Qb = bb._descriptor,
        {
          width: Hb,
          height: Sb
        } = (bb._resolveSize ?? Vb)(Qb);
      bb._width = Hb, bb._height = Sb;
      const fb = Lb._device;
      Qb.format && (bb._colorTexture = fb.createTexture({
        label: Qb.lbl,
        size: {
          width: Hb,
          height: Sb
        },
        format: Qb.format,
        sampleCount: Qb.samples,
        usage: Yb.j.RENDER_ATTACHMENT | Yb.j.TEXTURE_BINDING | Yb.j.COPY_SRC | Yb.j.COPY_DST
      }), bb._colorView = bb._colorTexture.createView()), Qb.dFormat && (bb._depthTexture = fb.createTexture({
        label: Qb.lbl,
        size: {
          width: Hb,
          height: Sb
        },
        format: Qb.dFormat,
        sampleCount: Qb.samples,
        usage: Yb.j.RENDER_ATTACHMENT | Yb.j.TEXTURE_BINDING
      }), bb._depthView = bb._depthTexture.createView())
    }

    function rb(bb) {
      if (!bb || bb._eager && !bb._disposeAttachments) return;
      const Lb = bb._colorTexture,
        Qb = bb._depthTexture;
      if (bb._colorTexture = bb._depthTexture = null, bb._colorView = bb._depthView = null, bb._width = bb._height = 0, bb._disposeAttachments) bb._disposeAttachments(Lb, Qb);
      else try {
        Lb?.destroy()
      } finally {
        !1 !== bb._ownsDepthTexture && Qb?.destroy()
      }
    }
  },
  57357: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb,
      i: () => Vb,
      m: () => Hb
    });
    var Yb = Float32Array,
      Vb = Float64Array,
      Hb = Uint32Array
  },
  57363: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    var Yb = 16
  },
  57278: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = null;

    function Vb(bb) {
      for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Vb = 1; Vb < Lb; Vb++) Qb[Vb - 1] = arguments[Vb];
      const Hb = new Error(Yb?.(bb, Qb) ?? `#${bb}`);
      throw Hb.lite = Qb, Hb
    }
  },
  57311: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(57292);

    function Vb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qb = Lb.compare,
        Vb = Lb.lodMinClamp ?? 0,
        Hb = Lb.lodMaxClamp ?? 32,
        Sb = void 0 !== Qb || 0 !== Vb || 32 !== Hb ? `${Qb??""}:${Vb}:${Hb}` : "";
      return (0, Yb.b)(bb, Lb, Sb)
    }
  },
  57287: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = null;

    function Vb(bb) {
      const Lb = Yb ??= new WeakMap;
      Lb.set(bb, (Lb.get(bb) ?? 0) + 1)
    }

    function Hb(bb) {
      Vb(bb.texture)
    }
  },
  57292: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb
    });
    var Yb = null,
      Vb = "nearest",
      Hb = "clamp-to-edge",
      Sb = {
        minFilter: Vb,
        magFilter: Vb,
        mipmapFilter: Vb,
        addressModeU: Hb,
        addressModeV: Hb,
        addressModeW: Hb,
        maxAnisotropy: 1
      };

    function rb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Vb = bb._device,
        Hb = Yb ??= new WeakMap;
      let rb = Hb.get(Vb);
      rb || Hb.set(Vb, rb = new Map);
      let fb = Qb;
      for (const Yb in Sb) {
        const bb = Yb;
        fb += `:${Lb[bb]??Sb[bb]}`
      }
      let mb = rb.get(fb);
      return mb || rb.set(fb, mb = Vb.createSampler(Lb)), mb
    }
  },
  57355: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Bb,
      f: () => Cb
    });
    var Yb = Qb(57338),
      Vb = Qb(57331);

    function Hb(bb, Lb) {
      Lb._passes.length = 0, bb._currentProcessedTask = Lb;
      try {
        Lb.record()
      } finally {
        bb._currentProcessedTask = null
      }
    }
    var Sb = Qb(57357);

    function rb(bb) {
      const Lb = bb.worldMatrixVersion;
      if (bb._viewVer === Lb) return bb._viewCache;
      const Qb = bb._viewCache,
        Yb = bb.worldMatrix,
        Vb = bb._useFloatingOrigin,
        Hb = Vb ? 0 : Yb[12],
        Sb = Vb ? 0 : Yb[13],
        rb = Vb ? 0 : Yb[14];
      return Qb[0] = Yb[0], Qb[1] = Yb[4], Qb[2] = Yb[8], Qb[3] = 0, Qb[4] = Yb[1], Qb[5] = Yb[5], Qb[6] = Yb[9], Qb[7] = 0, Qb[8] = Yb[2], Qb[9] = Yb[6], Qb[10] = Yb[10], Qb[11] = 0, Qb[12] = -(Yb[0] * Hb + Yb[1] * Sb + Yb[2] * rb), Qb[13] = -(Yb[4] * Hb + Yb[5] * Sb + Yb[6] * rb), Qb[14] = -(Yb[8] * Hb + Yb[9] * Sb + Yb[10] * rb), Qb[15] = 1, bb._viewVer = Lb, Qb
    }
    var fb = null;

    function mb(bb) {
      return bb._projFov === bb.fov && bb._projNear === bb.nearPlane && bb._projFar === bb.farPlane || (bb._projFov = bb.fov, bb._projNear = bb.nearPlane, bb._projFar = bb.farPlane, bb._projRev = (bb._projRev ?? 0) + 1), bb.worldMatrixVersion + (bb._projRev ?? 0)
    }

    function Ab(bb, Lb) {
      const Qb = mb(bb);
      if (bb._projVer === Qb && bb._projAspect === Lb) return bb._projCache;
      const Yb = bb._projCache;
      return null !== fb && bb.ortho ? fb(bb, Lb, Yb) : function(bb, Lb, Qb, Yb, Vb) {
        const Hb = 1 / Math.tan(.5 * Lb),
          Sb = Vb - Yb;
        bb[0] = Hb / Qb, bb[5] = Hb, bb[10] = -Yb / Sb, bb[11] = 1, bb[14] = Vb * Yb / Sb
      }(Yb, bb.fov, Lb, bb.nearPlane, bb.farPlane), bb._projVer = Qb, bb._projAspect = Lb, Yb
    }
    var Fb = Qb(57285);

    function wb(bb, Lb, Qb) {
      return bb._device.createBuffer({
        label: Qb,
        size: (Yb = Lb, Vb = 16, Math.ceil(Yb / Vb) * Vb),
        usage: Fb.c.UNIFORM | Fb.c.COPY_DST
      });
      var Yb, Vb
    }
    var Xb = Qb(57347),
      Gb = null;

    function Tb(bb) {
      const Lb = bb._device,
        Qb = Gb ??= new WeakMap;
      let Yb = Qb.get(Lb);
      return Yb || (Yb = Lb.createBindGroupLayout({
        label: "hT",
        entries: [{
          binding: 0,
          visibility: Fb.f.VERTEX | Fb.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Fb.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), Qb.set(Lb, Yb)), Yb
    }

    function kb(bb, Lb, Qb) {
      const Yb = bb._device,
        Vb = wb(bb, Lb.byteLength, Qb);
      try {
        Yb.queue.writeBuffer(Vb, 0, Lb.buffer, Lb.byteOffset, Lb.byteLength)
      } catch (Hb) {
        throw Vb.destroy(), Hb
      }
      return Vb
    }
    var ib = Qb(57363),
      ab = new Sb.m(1),
      lb = new Sb.e(ab.buffer);

    function Nb(bb) {
      let Lb = 0;
      for (const Qb of bb) Lb += Qb._lightVersion ?? 0;
      return Lb
    }

    function sb(bb, Lb) {
      bb.fill(0);
      let Qb = 0;
      for (const Yb of Lb) {
        if (Qb >= ib.e) break;
        Yb._writeLightUbo && (Yb._writeLightUbo(bb, 4 + 16 * Qb), Qb++)
      }
      ab[0] = Qb, bb[0] = lb[0]
    }

    function xb(bb, Lb) {
      let Qb = Lb._lightGpuState;
      const Yb = 16 + 16 * ib.e * 4;
      if (Qb && Qb._byteSize === Yb) return Qb;
      const Vb = !Qb;
      Qb?._buffer.destroy();
      const Hb = new Sb.e(Yb / 4);
      return sb(Hb, Lb.lights), bb._applyLightFoOffset?.(Hb, Lb), Qb = {
        _buffer: kb(bb, Hb),
        _scratch: Hb,
        jbb: Nb(Lb.lights) + (bb._lightFoVersion?.(Lb) ?? 0),
        _listVersion: Lb._lightListVersion ?? 0,
        _lightCount: Lb.lights.length,
        _byteSize: Yb
      }, Lb._lightGpuState = Qb, Vb && Lb._disposables.push((() => {
        Lb._lightGpuState?._buffer.destroy(), Lb._lightGpuState = void 0
      })), Qb
    }

    function zb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Vb = Lb;
      if (0 === Yb && 16 === Vb.length) return void bb.set(Vb, Qb);
      const Hb = Yb,
        Sb = Qb;
      bb[Sb + 0] = Vb[Hb + 0], bb[Sb + 1] = Vb[Hb + 1], bb[Sb + 2] = Vb[Hb + 2], bb[Sb + 3] = Vb[Hb + 3], bb[Sb + 4] = Vb[Hb + 4], bb[Sb + 5] = Vb[Hb + 5], bb[Sb + 6] = Vb[Hb + 6], bb[Sb + 7] = Vb[Hb + 7], bb[Sb + 8] = Vb[Hb + 8], bb[Sb + 9] = Vb[Hb + 9], bb[Sb + 10] = Vb[Hb + 10], bb[Sb + 11] = Vb[Hb + 11], bb[Sb + 12] = Vb[Hb + 12], bb[Sb + 13] = Vb[Hb + 13], bb[Sb + 14] = Vb[Hb + 14], bb[Sb + 15] = Vb[Hb + 15]
    }

    function Pb(bb, Lb, Qb, Yb, Vb) {
      bb.fill(0);
      const Hb = function(bb, Lb) {
          const Qb = mb(bb);
          if (bb._vpVer === Qb && bb._vpAspect === Lb) return bb._vpCache;
          const Yb = bb._vpCache;
          return function(bb, Lb, Qb, Yb, Vb, Hb) {
            const Sb = Qb[Yb],
              rb = Qb[Yb + 1],
              fb = Qb[Yb + 2],
              mb = Qb[Yb + 3],
              Ab = Qb[Yb + 4],
              Fb = Qb[Yb + 5],
              wb = Qb[Yb + 6],
              Xb = Qb[Yb + 7],
              Gb = Qb[Yb + 8],
              Tb = Qb[Yb + 9],
              kb = Qb[Yb + 10],
              ib = Qb[Yb + 11],
              ab = Qb[Yb + 12],
              lb = Qb[Yb + 13],
              Nb = Qb[Yb + 14],
              sb = Qb[Yb + 15];
            let xb = Vb[Hb],
              zb = Vb[Hb + 1],
              Pb = Vb[Hb + 2],
              gb = Vb[Hb + 3];
            bb[Lb] = Sb * xb + Ab * zb + Gb * Pb + ab * gb, bb[Lb + 1] = rb * xb + Fb * zb + Tb * Pb + lb * gb, bb[Lb + 2] = fb * xb + wb * zb + kb * Pb + Nb * gb, bb[Lb + 3] = mb * xb + Xb * zb + ib * Pb + sb * gb, xb = Vb[Hb + 4], zb = Vb[Hb + 5], Pb = Vb[Hb + 6], gb = Vb[Hb + 7], bb[Lb + 4] = Sb * xb + Ab * zb + Gb * Pb + ab * gb, bb[Lb + 5] = rb * xb + Fb * zb + Tb * Pb + lb * gb, bb[Lb + 6] = fb * xb + wb * zb + kb * Pb + Nb * gb, bb[Lb + 7] = mb * xb + Xb * zb + ib * Pb + sb * gb, xb = Vb[Hb + 8], zb = Vb[Hb + 9], Pb = Vb[Hb + 10], gb = Vb[Hb + 11], bb[Lb + 8] = Sb * xb + Ab * zb + Gb * Pb + ab * gb, bb[Lb + 9] = rb * xb + Fb * zb + Tb * Pb + lb * gb, bb[Lb + 10] = fb * xb + wb * zb + kb * Pb + Nb * gb, bb[Lb + 11] = mb * xb + Xb * zb + ib * Pb + sb * gb, xb = Vb[Hb + 12], zb = Vb[Hb + 13], Pb = Vb[Hb + 14], gb = Vb[Hb + 15], bb[Lb + 12] = Sb * xb + Ab * zb + Gb * Pb + ab * gb, bb[Lb + 13] = rb * xb + Fb * zb + Tb * Pb + lb * gb, bb[Lb + 14] = fb * xb + wb * zb + kb * Pb + Nb * gb, bb[Lb + 15] = mb * xb + Xb * zb + ib * Pb + sb * gb
          }(Yb, 0, Ab(bb, Lb), 0, rb(bb), 0), bb._vpVer = Qb, bb._vpAspect = Lb, Yb
        }(Yb, Vb),
        Sb = rb(Yb),
        fb = Yb.worldMatrix;
      zb(bb, Hb, 0), zb(bb, Sb, 16), Lb.useFloatingOrigin ? (bb[32] = 0, bb[33] = 0, bb[34] = 0) : (bb[32] = fb[12], bb[33] = fb[13], bb[34] = fb[14]), bb[87] = Lb.canvas.width;
      const Fb = Qb.imageProcessing;
      bb[76] = Fb.exposure, bb[77] = Fb.contrast, bb[78] = Qb._envTextures?.lodGenerationScale ?? .8, bb[79] = +Fb.toneMappingEnabled, bb[37] = Lb.canvas.height
    }

    function gb(bb, Lb) {
      return {
        _renderables: bb,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: Lb
      }
    }

    function Jb(bb, Lb, Qb) {
      bb.clr ??= !0;
      const Vb = bb.rt._descriptor,
        Hb = bb.depth?._descriptor,
        fb = {
          _colorFormat: Vb.format,
          _depthStencilFormat: Hb?.dFormat ?? Vb.dFormat,
          _depthCompare: Vb.depthCompare ?? Hb?.depthCompare,
          _sampleCount: Vb.samples
        },
        Ab = {
          loadOp: "clear",
          storeOp: "store"
        },
        Fb = {
          ...gb([], -1),
          name: bb.name,
          _config: bb,
          _ownsTargets: !bb.sharedRt,
          engine: Lb,
          hT: Qb,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [Ab]
          },
          _colorAttachment: Ab,
          _sceneUBO: wb(Lb, 368),
          _suData: new Sb.e(92),
          _sceneUboCacheKey: [],
          _targetSignature: fb,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Fb._disposed) throw new Error("RenderTask has been disposed.");
            Fb._recordExplicit ? Fb._recordExplicit(Fb, !0) : pb(Fb, !1 !== bb.autoMirror ? Qb._renderables.slice() : Fb._renderables, !0)
          },
          execute: () => function(bb, Lb, Qb) {
            if (!1 === bb.enabled) return 0;
            const Yb = bb.hT;
            ! function(bb, Lb, Qb) {
              const Yb = bb.hT;
              !1 !== bb._config.autoMirror && bb._lastVersion !== Yb._renderableVersion && pb(bb, Yb._renderables.slice());
              ob(bb, Lb);
              const Vb = bb._updateContext,
                Hb = bb._config.cam ?? Yb.camera;
              Qb._colorFormat && (bb._config._skipClusteredLights || Yb._clusteredLightUpdater?.(Hb, Vb.targetWidth, Vb.targetHeight), function(bb, Lb) {
                const Qb = xb(bb, Lb),
                  Yb = Nb(Lb.lights) + (bb._lightFoVersion?.(Lb) ?? 0),
                  Vb = Lb._lightListVersion ?? 0;
                Yb === Qb.jbb && Vb === Qb._listVersion && Lb.lights.length === Qb._lightCount || (Qb.jbb = Yb, Qb._listVersion = Vb, Qb._lightCount = Lb.lights.length, sb(Qb._scratch, Lb.lights), bb._applyLightFoOffset?.(Qb._scratch, Lb), bb._device.queue.writeBuffer(Qb._buffer, 0, Qb._scratch)), Qb._buffer
              }(Lb, Yb));
              (function(bb, Lb, Qb, Yb) {
                if (!Yb) return;
                const Vb = Yb.viewport,
                  Hb = bb._config.rt,
                  Sb = (bb._config.cs ? Lb.canvas.width / Lb.canvas.height : Hb._width / Hb._height) * (Vb ? Vb.width / Vb.height : 1),
                  rb = Qb.fog,
                  fb = Qb.imageProcessing,
                  Ab = mb(Yb),
                  Fb = Qb._envTextures,
                  wb = bb._sceneUboCacheKey;
                if (wb[0] === Yb && wb[1] === rb && wb[2] === Ab && wb[3] === Sb && wb[4] === fb.exposure && wb[5] === fb.contrast && wb[6] === Fb) return;
                wb[0] = Yb, wb[1] = rb, wb[2] = Ab, wb[3] = Sb, wb[4] = fb.exposure, wb[5] = fb.contrast, wb[6] = Fb;
                const Xb = bb._suData;
                Pb(Xb, Lb, Qb, Yb, Sb);
                const Gb = Qb._sceneUboContributors;
                if (Gb)
                  for (const mb of Gb) mb(Xb, Qb);
                Lb._device.queue.writeBuffer(bb._sceneUBO, 0, Xb)
              })(bb, Lb, Yb, Hb), Vb.TQb = Hb, bb._batchState?._reset(), jb(bb._opaqueBindings, Vb), jb(bb._directBindings, Vb), jb(bb._transparentBindings, Vb), bb._batchState?._flush(Lb),
                function(bb, Lb) {
                  const Qb = bb._transparentBindings;
                  if (Qb.length <= 1 || !Lb) return;
                  const Yb = rb(Lb);
                  for (const Vb of Qb) {
                    const bb = Vb.renderable._worldCenter;
                    Vb._sortDistance = bb ? bb[0] * Yb[2] + bb[1] * Yb[6] + bb[2] * Yb[10] + Yb[14] : 0
                  }
                  Qb.sort(eb)
                }(bb, Hb)
            }(bb, Lb, Qb);
            const Vb = bb._colorAttachment,
              Hb = bb._config;
            Hb.rt._colorView && (Hb.rt === Yb.surface.scRT && (Vb.view = Hb.rt._colorView), Vb.resolveTarget = Hb.rst?._colorView ?? void 0, Vb.clearValue = Hb.clrColor ?? Yb.clearColor, Vb.loadOp = Hb.clr ? "clear" : "load");
            if (bb._executeWithTransmission) return bb._executeWithTransmission(Qb._sampleCount);
            const Sb = Lb._currentEncoder.beginRenderPass(bb._renderPassDescriptor),
              fb = Mb(bb, Sb);
            return Sb.end(), fb
          }(Fb, Lb, fb),
          dispose() {
            if (Fb._disposed) return;
            Fb._disposed = !0;
            const Lb = Fb._pendingMeshes;
            Lb && (Lb.length = 0);
            for (const bb of Fb._renderables) Fb._retireRenderable?.(Fb.engine, bb);
            Fb._passes.length = Fb._opaqueBindings.length = Fb._directBindings.length = 0, Fb._transparentBindings.length = Fb._renderables.length = Fb._ob.length = 0, Fb._ownsTargets && ((0, Yb.h)(bb.rt), (0, Yb.h)(bb.rst)), bb.depth?._eager || (0, Yb.h)(bb.depth);
            const Qb = Fb._sceneUBO;
            (0, Xb.f)(Fb.engine, (() => Qb.destroy())), Fb._batchState?._release(Fb.engine), Fb._batchState = void 0
          }
        };
      return Fb
    }

    function eb(bb, Lb) {
      return Lb._sortDistance - bb._sortDistance || bb.renderable.order - Lb.renderable.order
    }

    function Kb(bb, Lb) {
      return bb.renderable.order - Lb.renderable.order
    }

    function pb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb._renderables,
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Vb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Hb = arguments.length > 4 ? arguments[4] : void 0;
      const Sb = bb._config,
        rb = Sb.rt,
        fb = bb._batchState,
        mb = gb(Lb, bb.hT._renderableVersion);
      if (Qb) {
        const Lb = (Lb, Qb) => {
          Lb && (Qb || bb._ownsTargets || Lb._eager) && (0, Yb.g)(Lb, bb.engine)
        };
        Lb(rb), rb._descriptor.samples > 1 && Lb(Sb.rst), Lb(Sb.depth, !0)
      }
      const {
        _opaqueBindings: Ab,
        _directBindings: Fb,
        _transparentBindings: wb
      } = mb;
      try {
        for (const Qb of Lb) {
          const Lb = Qb.bind(bb.engine, bb._targetSignature);
          mb._batchState = bb._targetSignature._collectBatches?.(mb._batchState, Lb), Qb.isTransparent || Qb._transmissive ? wb.push(Lb) : Qb._direct ? Fb.push(Lb) : Ab.push(Lb)
        }
        Ab.sort(Kb), Fb.sort(Kb), Qb && ob(bb, bb.engine, !1)
      } catch (Xb) {
        throw mb._batchState?._release(void 0, Hb ?? [fb]), Xb
      }
      return Qb && (! function(bb, Lb) {
        const Qb = bb._config,
          Yb = bb._colorAttachment;
        Yb.view = Lb._colorView, bb._renderPassDescriptor.colorAttachments = Lb._colorView ? [Yb] : [];
        const Vb = Qb.depth ?? Lb,
          Hb = Vb._depthView;
        let Sb;
        if (Hb) {
          const bb = Vb._descriptor,
            Lb = (Qb.depth ? Vb._eager : !1 === Qb.depthClear) ? "load" : "clear";
          Sb = {
            view: Hb,
            depthClearValue: bb.depthClearValue ?? 0,
            depthLoadOp: Lb,
            depthStoreOp: "store"
          }, bb.dFormat?.includes("stencil") && (Sb.stencilClearValue = 0, Sb.stencilLoadOp = Lb, Sb.stencilStoreOp = "store")
        }
        bb._renderPassDescriptor.depthStencilAttachment = Sb
      }(bb, rb), bb._updateContext.targetWidth = rb._width, bb._updateContext.targetHeight = rb._height), Vb && (Object.assign(bb, mb), fb?._release(bb.engine, [mb._batchState])), mb
    }

    function Mb(bb, Lb) {
      const Qb = bb.engine,
        Yb = bb._config,
        Hb = Yb.rt,
        Sb = bb.hT,
        rb = bb._opaqueBindings,
        fb = bb._ob,
        mb = bb._sceneBG;
      if (function(bb, Lb, Qb, Yb) {
          const Vb = Lb?.viewport;
          if (!Vb) return;
          const Hb = Math.floor(Vb.x * Qb),
            Sb = Math.floor((1 - Vb.y - Vb.height) * Yb),
            rb = Math.ceil((Vb.x + Vb.width) * Qb) - Hb,
            fb = Math.ceil((1 - Vb.y) * Yb) - Sb;
          bb.setViewport(Hb, Sb, rb, fb, 0, 1), bb.setScissorRect(Hb, Sb, rb, fb)
        }(Lb, Yb.cam ?? Sb.camera, Hb._width, Hb._height), Lb.setBindGroup(0, mb), bb._lastVis !== Vb.d || !fb.length) {
        const Lb = Hb._descriptor,
          Yb = Qb._device.createRenderBundleEncoder({
            colorFormats: Lb.format ? [Lb.format] : [],
            depthStencilFormat: bb._targetSignature._depthStencilFormat,
            sampleCount: Lb.samples
          });
        Yb.setBindGroup(0, mb), Ib(Yb, rb, Qb), fb[0] = Yb.finish(), bb._lastVis = Vb.d
      }
      let Ab = rb.length;
      return Lb.executeBundles(fb), Lb.setBindGroup(0, mb), Ab += Ib(Lb, bb._directBindings, Qb), Ab += Ib(Lb, bb._transparentBindings, Qb), Ab
    }

    function ob(bb, Lb) {
      let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Yb = xb(Lb, bb.hT)._buffer;
      if (Yb === bb._lightsUBO) return;
      const Vb = Lb._device.createBindGroup({
        layout: Tb(Lb),
        entries: [{
          binding: 0,
          resource: {
            buffer: bb._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: Yb
          }
        }]
      });
      bb._lightsUBO = Yb, bb._sceneBG = Vb, Qb && (bb._ob = [])
    }

    function jb(bb, Lb) {
      for (const Qb of bb) Qb.update?.(Lb)
    }

    function Ib(bb, Lb, Qb) {
      let Yb = null,
        Vb = 0;
      for (const Hb of Lb) {
        const Lb = Hb.renderable.mesh;
        Lb && !1 === Lb.visible || (Hb.pipeline !== Yb && (bb.setPipeline(Hb.pipeline), Yb = Hb.pipeline), Vb += Hb.draw(bb, Qb))
      }
      return Vb
    }

    function Eb(bb) {
      const Lb = bb._materialSwapQueue;
      if (!Lb[0] || bb._runtimeBuilds?.w) return;
      let Yb, Vb, Hb;
      const Sb = bb._renderables;
      for (const Qb of Lb) {
        const Lb = Qb.material;
        if (!Lb) continue;
        const rb = Qb._runtimeThinBuild;
        if (rb) {
          Vb = rb(bb, Qb, Vb);
          continue
        }
        const fb = bb._groups.get(Lb._buildGroup),
          mb = fb?.r;
        if (!mb) {
          (Hb ??= []).push(Qb);
          continue
        }
        if (fb._w?.(Qb)) {
          (Hb ??= []).push([Qb, Lb]);
          continue
        }
        const Ab = bb._meshDisposables.get(Qb);
        Ab && (bb._meshDisposables.delete(Qb), (0, Xb.f)(bb.surface.engine, (() => Ab.forEach((bb => bb())))));
        const Fb = fb.o;
        let wb;
        for (let bb = Sb.length; bb--;) Sb[bb].mesh === Qb && (wb = Sb.splice(bb, 1)[0]);
        Lb._csmGen = -~Lb._csmGen;
        const Gb = mb(bb, Qb);
        if (Fb) {
          const bb = Fb.indexOf(wb);
          bb < 0 ? Fb.push(Gb) : Fb[bb] = Gb
        }
        Yb = Sb.push(Gb)
      }
      if (Yb && (Sb.sort(((bb, Lb) => bb.order - Lb.order)), bb._renderableVersion++, bb._materialEpoch++), Lb.length = 0, !Hb) return Vb;
      const rb = Hb;
      return Qb.e(723).then((() => Qb(68167))).then((Lb => {
        let {
          C: Qb
        } = Lb;
        return Qb(bb, rb, Vb)
      }), (Lb => {
        const Qb = bb._runtimeBuilds;
        Qb ? Qb._x(Lb) : console.error(Lb)
      }))
    }
    var Ob = null;

    function Bb(bb, Lb) {
      const Qb = bb.engine,
        Vb = {
          _kind: "hT",
          surface: bb,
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
            Qb.useFloatingOrigin && Vb.camera && !Vb.camera._useFloatingOrigin && (Vb.camera._useFloatingOrigin = !0, Vb.camera._viewVer = -1, Vb.camera._vpVer = -1);
            const bb = Vb.fixedDeltaMs > 0 ? Vb.fixedDeltaMs : Qb._currentDelta,
              Lb = Qb._currentEncoder;
            let Yb = 0;
            for (const Qb of Vb._beforeRender) Qb(bb);
            Vb._materialSwapQueue.length && Eb(Vb);
            for (const Hb of Vb._prePasses) Yb += Hb.execute(Lb, Qb);
            for (const Hb of Vb._uniformUpdaters) Hb.update(Qb);
            Vb._drawCallsPre = Yb
          },
          _record: () => Vb._frameGraph.execute(),
          _resize() {
            Vb._frameGraph.build()
          }
        },
        Sb = function() {
          const bb = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let Lb = 0; Lb < bb._tasks.length; Lb++) Hb(bb, bb._tasks[Lb]);
              for (const Lb of bb._tasks)
                for (const bb of Lb._passes) bb._initialize()
            },
            execute() {
              let Lb = 0;
              for (const Qb of bb._tasks)
                if (!1 !== Qb.executionEnabled)
                  if (Qb.execute) Lb += Qb.execute();
                  else
                    for (const bb of Qb._passes) Lb += bb._execute();
              return Lb
            },
            dispose() {
              for (const Lb of bb._tasks) Lb.dispose();
              bb._tasks.length = 0, bb._currentProcessedTask = null
            }
          };
          return bb
        }();
      if (Vb._frameGraph = Sb, !1 !== Lb?.defaultRenderTask) {
        const Lb = bb.msaaSamples > 1,
          Hb = Lb ? (0, Yb.d)({
            lbl: "scene-color",
            format: bb.format,
            dFormat: "depth24plus-stencil8",
            samples: bb.msaaSamples,
            size: bb
          }) : bb.scRT,
          rb = Lb ? void 0 : (0, Yb.d)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: bb
          });
        ! function(bb, Lb) {
          bb._tasks.push(Lb)
        }(Sb, Jb({
          name: "hT",
          rt: Hb,
          rst: Lb ? bb.scRT : void 0,
          depth: rb
        }, Qb, Vb))
      }
      return Vb._disposables.push((() => Sb.dispose())), Vb
    }
    async function hb(bb) {
      const Lb = bb;
      for (Lb._built || (Lb._materialSwapQueue.length = 0); Lb._deferredBuilders.length;) {
        const bb = Lb._deferredBuilders.splice(0);
        await Promise.all(bb.map((bb => bb())))
      }
      await Eb(Lb), Ob?.get(Lb)?.() || (Lb._runtimeBuilds?._e(), Lb._renderableVersion++, Lb._built = !0), await (Lb._rebuildHook?.(Lb))
    }
    var tb = null;
    async function Cb(bb) {
      const Lb = bb,
        Yb = Lb.surface;
      (0, Vb.h)(Yb, Lb) || (await hb(bb), Lb._renderables.sort(qb), await Promise.all(Lb._frameGraph._tasks.map((bb => bb._preload?.()))), tb && await tb(Lb), Lb._frameGraph.build(), Yb._renderingContexts[0] && (await Qb.e(721).then((() => Qb(68157)))).configureSwapchainOverlayScene(Yb, Lb), Ob?.get(Lb)?.() || (0, Vb.l)(Yb, Lb))
    }
    var qb = (bb, Lb) => bb.order - Lb.order
  },
  57325: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb,
      g: () => Ab
    });
    var Yb = Qb(57278),
      Vb = Qb(57285),
      Hb = Qb(57287),
      Sb = Qb(57292),
      rb = Qb(57295),
      fb = Qb(57304);

    function mb(bb, Lb, Qb) {
      let rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (Lb < 1 || Qb < 1) && (0, Yb.c)(676, Lb, Qb);
      const mb = bb._device,
        Ab = rb.mipMaps ?? !1,
        Fb = rb.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        wb = Ab ? (0, fb.e)(Lb, Qb) : 1,
        Xb = mb.createTexture({
          size: {
            width: Lb,
            height: Qb
          },
          format: Fb,
          mipLevelCount: wb,
          usage: Vb.j.TEXTURE_BINDING | Vb.j.COPY_DST | Vb.j.RENDER_ATTACHMENT
        }),
        Gb = {
          addressModeU: rb.addressModeU ?? "clamp-to-edge",
          addressModeV: rb.addressModeV ?? "clamp-to-edge",
          minFilter: rb.minFilter ?? "linear",
          magFilter: rb.magFilter ?? "linear",
          mipmapFilter: Ab ? "linear" : "nearest"
        },
        Tb = (0, Sb.b)(bb, Gb),
        kb = {
          texture: Xb,
          view: Xb.createView(),
          sampler: Tb,
          width: Lb,
          height: Qb
        };
      return (0, Hb.d)(kb), bb._dlr && bb._dlr.t(kb, {
        kind: "dynamic",
        width: Lb,
        height: Qb,
        format: Fb,
        levels: wb,
        samplerDesc: Gb,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), kb
    }

    function Ab(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Vb = Yb.invertY ?? !0,
        Hb = Yb.premultiplyAlpha ?? !1;
      bb._device.queue.copyExternalImageToTexture({
        source: Qb,
        flipY: Vb
      }, {
        texture: Lb.texture,
        premultipliedAlpha: Hb
      }, [Lb.width, Lb.height]);
      const Sb = Lb._recoverySource;
      Sb && "dynamic" === Sb.kind && (Sb.source = Qb, Sb.flipY = Vb, Sb.premultipliedAlpha = Hb), Lb.texture.mipLevelCount > 1 && (0, rb.generateMipmaps)(bb, Lb.texture)
    }
  },
  57316: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb
    });
    var Yb = Qb(57278),
      Vb = Qb(57285),
      Hb = Qb(57287),
      Sb = Qb(57292),
      rb = Qb(57304);
    async function fb(bb, Lb) {
      let fb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [mb, Ab] = function(bb) {
        const Lb = bb,
          Qb = [
            [Lb.displayWidth, Lb.displayHeight],
            [Lb.videoWidth, Lb.videoHeight],
            [Lb.naturalWidth, Lb.naturalHeight],
            [Lb.width, Lb.height]
          ];
        for (const [Yb, Vb] of Qb)
          if (void 0 !== Yb && void 0 !== Vb && Number.isInteger(Yb) && Number.isInteger(Vb) && Yb > 0 && Vb > 0) return [Yb, Vb];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(Lb), [Fb, wb] = function(bb, Lb, Qb) {
        if (void 0 === Qb) return [bb, Lb];
        if (!Number.isInteger(Qb) || Qb < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${Qb})`);
        if (Math.max(bb, Lb) <= Qb) return [bb, Lb];
        const Yb = Qb / Math.max(bb, Lb);
        return bb >= Lb ? [Qb, Math.max(1, Math.round(Lb * Yb))] : [Math.max(1, Math.round(bb * Yb)), Qb]
      }(mb, Ab, fb.maxDimension), Xb = fb.mipMaps ?? !0, Gb = fb.premultiplyAlpha ?? !1;
      let Tb = Lb,
        kb = null;
      const ib = {
        texture: null
      };
      try {
        Fb === mb && wb === Ab || (kb = await createImageBitmap(Lb, {
          resizeWidth: Fb,
          resizeHeight: wb,
          resizeQuality: "high",
          premultiplyAlpha: Gb ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), Tb = kb);
        const ab = bb._device,
          lb = fb.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          Nb = Xb ? (0, rb.e)(Fb, wb) : 1,
          sb = Nb > 1 ? (await Promise.resolve().then((() => Qb(57295)))).generateMipmaps : null,
          xb = {
            addressModeU: fb.addressModeU ?? "repeat",
            addressModeV: fb.addressModeV ?? "repeat",
            minFilter: fb.minFilter ?? "linear",
            magFilter: fb.magFilter ?? "linear",
            mipmapFilter: Xb ? "linear" : "nearest"
          };
        xb.maxAnisotropy = "linear" === xb.minFilter && "linear" === xb.magFilter && "linear" === xb.mipmapFilter ? 4 : 1;
        const zb = fb.invertY ?? !0,
          Pb = async Lb => {
            let Qb;
            ab.pushErrorScope("validation"), ab.pushErrorScope("out-of-memory");
            let Hb = null;
            try {
              const Qb = ib.texture = ab.createTexture({
                size: {
                  width: Fb,
                  height: wb
                },
                format: lb,
                mipLevelCount: Nb,
                usage: Vb.j.TEXTURE_BINDING | Vb.j.COPY_DST | Vb.j.RENDER_ATTACHMENT
              });
              ab.queue.copyExternalImageToTexture({
                source: Lb,
                flipY: zb
              }, {
                texture: Qb,
                premultipliedAlpha: Gb
              }, {
                width: Fb,
                height: wb
              }), sb && sb(bb, Qb), Hb = (0, Sb.b)(bb, xb)
            } catch (Xb) {
              Qb = Xb
            }
            const [rb, fb] = await Promise.all([ab.popErrorScope(), ab.popErrorScope()]);
            if (Qb) throw Qb;
            const mb = fb ?? rb;
            if (mb) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${mb.message}`, {
              cause: mb
            });
            const Ab = ib.texture;
            return Ab && Hb || (0, Yb.c)(677), {
              texture: Ab,
              view: Ab.createView(),
              sampler: Hb,
              width: Fb,
              height: wb
            }
          }, gb = await (bb._dlr?.x(Tb, Fb, wb, lb, Nb, xb, zb, Gb, Pb)) ?? await Pb(Tb);
        return (0, Hb.d)(gb), gb
      } catch (ab) {
        throw ib.texture?.destroy(), ab
      } finally {
        kb?.close()
      }
    }
  },
  57295: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      generateMipmaps: () => Xb,
      recordMipmaps: () => Gb
    });
    var Yb = Qb(57285),
      Vb = Qb(57292),
      Hb = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Sb = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      rb = null,
      fb = null,
      mb = null,
      Ab = null,
      Fb = null;

    function wb(bb) {
      const Lb = bb._device;
      Lb !== Fb && (rb?.clear(), rb = null, fb = null, mb = null, Ab = null, Fb = null, Fb = Lb), fb ??= Lb.createShaderModule({
        code: Sb
      }), mb ??= function(bb) {
        return (0, Vb.b)(bb, Hb)
      }(bb), Ab ??= Lb.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: Yb.f.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: Yb.f.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function Xb(bb, Lb, Qb) {
      const Yb = bb._device,
        Vb = Yb.createCommandEncoder();
      Gb(bb, Lb, Vb, Qb), Yb.queue.submit([Vb.finish()])
    }

    function Gb(bb, Lb, Qb, Yb) {
      if (Lb.mipLevelCount <= 1) return;
      const Vb = bb._device,
        Hb = function(bb, Lb) {
          const Qb = bb._device;
          wb(bb), rb ??= new Map;
          let Yb = rb.get(Lb);
          return Yb || (Yb = Qb.createRenderPipeline({
            layout: Qb.createPipelineLayout({
              bindGroupLayouts: [Ab]
            }),
            vertex: {
              module: fb,
              entryPoint: "vs"
            },
            fragment: {
              module: fb,
              entryPoint: "fs",
              targets: [{
                format: Lb
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), rb.set(Lb, Yb)), Yb
        }(bb, Lb.format),
        Sb = null != Yb ? {
          dimension: "2d",
          baseArrayLayer: Yb,
          arrayLayerCount: 1
        } : {};
      for (let rb = 1; rb < Lb.mipLevelCount; rb++) {
        const bb = Lb.createView({
            baseMipLevel: rb - 1,
            mipLevelCount: 1,
            ...Sb
          }),
          Yb = Lb.createView({
            baseMipLevel: rb,
            mipLevelCount: 1,
            ...Sb
          }),
          fb = Vb.createBindGroup({
            layout: Ab,
            entries: [{
              binding: 0,
              resource: bb
            }, {
              binding: 1,
              resource: mb
            }]
          }),
          Fb = Qb.beginRenderPass({
            colorAttachments: [{
              view: Yb,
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
        Fb.setPipeline(Hb), Fb.setBindGroup(0, fb), Fb.draw(3), Fb.end()
      }
    }
  },
  57304: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return Math.floor(Math.log2(Math.max(bb, Lb))) + 1
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  },
  57275: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb,
      e: () => Ab
    });
    var Yb = Qb(57278),
      Vb = Qb(57285),
      Hb = Qb(57287),
      Sb = Qb(57292),
      rb = Qb(57295),
      fb = Qb(57304);

    function mb(bb, Lb, Qb, rb) {
      let mb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Lb < 1 || Qb < 1 || rb < 1) && (0, Yb.c)(722, Lb, Qb, rb);
      const Ab = bb._device,
        Fb = mb.mipMaps ?? !0,
        wb = mb.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Xb = Ab.createTexture({
          size: {
            width: Lb,
            height: Qb,
            depthOrArrayLayers: rb
          },
          dimension: "2d",
          format: wb,
          mipLevelCount: Fb ? (0, fb.e)(Lb, Qb) : 1,
          usage: Vb.j.TEXTURE_BINDING | Vb.j.COPY_DST | Vb.j.RENDER_ATTACHMENT
        }),
        Gb = (0, Sb.b)(bb, {
          addressModeU: mb.addressModeU ?? "repeat",
          addressModeV: mb.addressModeV ?? "repeat",
          minFilter: mb.minFilter ?? "linear",
          magFilter: mb.magFilter ?? "linear",
          mipmapFilter: Fb ? "linear" : "nearest"
        }),
        Tb = {
          texture: Xb,
          view: Xb.createView({
            dimension: "2d-array"
          }),
          sampler: Gb,
          width: Lb,
          height: Qb,
          layers: rb
        };
      return (0, Hb.d)(Tb), Tb
    }

    function Ab(bb, Lb, Qb, Vb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Qb < 0 || Qb >= Lb.layers || (0 | Qb) !== Qb) && (0, Yb.c)(723, Lb.layers, Qb);
      const Sb = Hb.invertY ?? !0,
        fb = Hb.premultiplyAlpha ?? !1;
      bb._device.queue.copyExternalImageToTexture({
        source: Vb,
        flipY: Sb
      }, {
        texture: Lb.texture,
        origin: [0, 0, Qb],
        premultipliedAlpha: fb
      }, [Lb.width, Lb.height, 1]), Lb.texture.mipLevelCount > 1 && (0, rb.generateMipmaps)(bb, Lb.texture, Qb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);