export const id = 627;
export const ids = [627];
export const modules = {
  55081: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    var rx = Ox(55073),
      Kx = Ox(55085);

    function hx(xx) {
      (0, Kx.b)(xx), (0, rx.r)(xx);
      const Hx = xx._surfaces;
      for (const Ox of Hx) Ox._renderingContexts.length = 0, Ox._ro?.disconnect(), Ox._context.unconfigure();
      Hx.length = 0;
      try {
        xx._disposeManagedResources?.(), xx._disposeStorageBuffers?.()
      } finally {
        xx._device.destroy()
      }
    }
  },
  55073: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ix,
      f: () => Ax,
      g: () => Xx,
      i: () => Ix,
      m: () => ax,
      o: () => fx,
      r: () => Tx
    });
    var rx = Ox(55018);
    var Kx = "Babylon Lite v1.32.0",
      hx = Ox(55077);

    function cx(xx) {
      return "clientWidth" in xx
    }
    var Jx = 1;

    function tx(xx, Hx, Ox) {
      const tx = Hx.getContext("webgpu");
      tx || (0, rx.d)(54), cx(Hx) && Hx.setAttribute("data-engine", Kx);
      const Sx = Ox?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        Dx = Ox?.srgb ? (ox = Sx).endsWith("-srgb") ? ox : `${ox}-srgb` : Sx;
      var ox;
      const ix = Ox?.alphaMode ?? "opaque";
      tx.configure({
        device: xx._device,
        format: Sx,
        alphaMode: ix,
        viewFormats: [Dx]
      });
      const Xx = 1 === Ox?.msaaSamples ? 1 : 4,
        Ix = (0, hx.d)({
          lbl: "swapchain",
          format: Dx,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return Ix._eager = !0, {
        engine: xx,
        canvas: Hx,
        format: Dx,
        msaaSamples: Xx,
        scRT: Ix,
        maxDevicePixelRatio: Ox?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: Jx++,
        _context: tx,
        _configureFormat: Sx,
        _alphaMode: ix,
        _renderingContexts: []
      }
    }

    function Sx(xx) {
      const Hx = xx._context.getCurrentTexture(),
        Ox = xx.scRT;
      Ox._colorTexture = Hx, Ox._colorView = Hx.createView({
        format: xx.format
      }), Ox._width = Hx.width, Ox._height = Hx.height
    }

    function Dx(xx) {
      const Hx = xx.canvas;
      if (!cx(Hx)) return;
      const Ox = xx._w ?? Hx.clientWidth,
        rx = xx._h ?? Hx.clientHeight;
      if (!(Ox > 0 && rx > 0)) return;
      const Kx = Math.min(globalThis.devicePixelRatio || 1, xx.maxDevicePixelRatio);
      ox(xx, Ox * Kx | 0, rx * Kx | 0)
    }

    function ox(xx, Hx, Ox) {
      const rx = xx.canvas,
        Kx = 0 | Hx,
        hx = 0 | Ox;
      if (Kx > 0 && hx > 0 && (Kx !== rx.width || hx !== rx.height)) {
        rx.width = Kx, rx.height = hx, xx.scRT._width = Kx, xx.scRT._height = hx;
        for (const Hx of xx._renderingContexts) Hx._resize?.()
      }
    }
    var ix = 0;

    function Xx(xx, Hx) {
      return -1 !== xx._renderingContexts.indexOf(Hx)
    }

    function Ix(xx, Hx) {
      return -1 === xx._renderingContexts.indexOf(Hx) && (xx._renderingContexts.push(Hx), !0)
    }
    var jx = null;
    var Nx = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function Ax(xx, Hx) {
      const hx = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...jx ? jx() : {}
      });
      hx || (0, rx.d)(47);
      const cx = jx?.deviceFeatures?.(hx, Hx) ?? function(xx) {
          return Nx.filter((Hx => xx.features.has(Hx)))
        }(hx),
        Jx = await hx.requestDevice({
          requiredFeatures: cx,
          requiredLimits: Hx?.requiredLimits
        });
      console.log(`${Kx} - WebGPU engine`);
      const ox = !!Hx?.useHighPrecisionMatrix,
        ix = !!Hx?.useFloatingOrigin;
      if (ix && !ox && (0, rx.d)(48), ox) {
        const {
          allocateF64Mat4: xx
        } = await Ox.e(680).then((() => Ox(65568)));
        0
      }
      let Xx, Ix, Ax, fx;
      if (ix) {
        const [{
          wrapRenderableForFO: xx,
          lightFoVersion: Hx,
          applyLightFoOffset: rx
        }, {
          makePackMeshWorld: Kx
        }] = await Promise.all([Ox.e(681).then((() => Ox(65575))), Ox.e(682).then((() => Ox(65584)))]);
        Xx = xx, Ix = Kx, Ax = Hx, fx = rx
      }
      const Tx = {
          _device: Jx
        },
        ax = [Tx];
      return Object.assign(Tx, {
        engine: Tx,
        surfaces: ax,
        _surfaces: ax,
        _device: Jx,
        _options: Hx,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: ox,
        useFloatingOrigin: ix,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: Xx,
        _makePackMeshWorld: Ix,
        _lightFoVersion: Ax,
        _applyLightFoOffset: fx
      }, tx(Tx, xx, Hx)), Dx(Tx), Sx(Tx), Tx
    }

    function fx(xx, Hx, Ox) {
      ox(xx, Hx, Ox)
    }

    function Tx(xx) {
      xx._animFrameId && cancelAnimationFrame(xx._animFrameId), xx._animFrameId = 0, xx._renderFn = null, xx._flushGpuRetirements?.(xx)
    }

    function ax(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.surfaces;
      if (Ox !== xx.surfaces)
        for (let Kx = Ox.length; Kx--;) Ox[Kx].engine !== xx && (0, rx.d)(49);
      Px(xx, Hx, Ox)
    }

    function Px(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx._surfaces,
        rx = 0;
      for (let hx = Ox.length; hx--;) rx += Ox[hx]._renderingContexts.length;
      if (!rx) return xx.drawCallCount = 0, xx._flushGpuRetirements?.(xx);
      const Kx = xx._device.createCommandEncoder({
        label: "frame"
      });
      xx._currentEncoder = Kx, xx._currentDelta = Hx;
      try {
        xx._gpuTimerBegin?.(Kx), rx = 0;
        for (let xx = 0; xx < Ox.length; xx++) {
          const Hx = Ox[xx];
          Hx._capturePreFrame?.(Hx), Sx(Hx);
          const Kx = Hx._renderingContexts;
          for (let xx = 0; xx < Kx.length; xx++) {
            const Hx = Kx[xx];
            Hx._update(), rx += Hx._drawCallsPre + Hx._record()
          }
        }
        const Hx = xx._currentEncoder;
        for (let xx = 0; xx < Ox.length; xx++) {
          const rx = Ox[xx];
          rx._captureService?.(rx, Hx)
        }
        xx._gpuTimerEnd?.(Hx), xx._cbs[0] = Hx.finish(), xx._device.queue.submit(xx._cbs), xx._flushGpuRetirements?.(xx), xx.drawCallCount = rx, xx._gpuTimerResolve?.()
      } finally {
        xx._currentEncoder = void 0
      }
    }
  },
  55026: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      g: () => hx,
      j: () => rx
    });
    var rx = globalThis.GPUTextureUsage,
      Kx = globalThis.GPUBufferUsage,
      hx = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  55085: (xx, Hx, Ox) => {
    function rx(xx) {
      Kx(xx.splice(0))
    }

    function Kx(xx) {
      for (const Ox of xx) try {
        Ox()
      } catch (Hx) {
        console.error("GPU resource retirement failed.", Hx)
      }
    }

    function hx(xx, Hx) {
      xx._flushGpuRetirements ??= cx, (xx._retirements ??= []).push(Hx)
    }

    function cx(xx) {
      const Hx = xx._retirements;
      if (!Hx) return;
      xx._retirements = null;
      const Ox = xx._retiring ??= new Set;
      Ox.add(Hx), queueMicrotask((() => {
        xx._device.queue.onSubmittedWorkDone().then((() => {
          Ox.delete(Hx), rx(Hx)
        })).catch((() => {}))
      }))
    }

    function Jx(xx) {
      const Hx = xx._retirements,
        Ox = xx._retiring;
      xx._retirements = null, xx._retiring = null, Hx && rx(Hx), Ox?.forEach(rx)
    }
    Ox.d(Hx, {
      b: () => Jx,
      f: () => hx
    })
  },
  55077: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      h: () => cx,
      i: () => Jx
    });
    var rx = Ox(55026);

    function Kx(xx) {
      const Hx = xx.size;
      return "canvas" in Hx ? Hx.canvas : Hx
    }

    function hx(xx) {
      return {
        _descriptor: xx,
        _resolveSize: Kx,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function cx(xx, Hx) {
      if (xx._eager) return void xx._syncEager?.(Hx);
      Jx(xx);
      const Ox = xx._descriptor,
        {
          width: hx,
          height: cx
        } = (xx._resolveSize ?? Kx)(Ox);
      xx._width = hx, xx._height = cx;
      const tx = Hx._device;
      Ox.format && (xx._colorTexture = tx.createTexture({
        label: Ox.lbl,
        size: {
          width: hx,
          height: cx
        },
        format: Ox.format,
        sampleCount: Ox.samples,
        usage: rx.j.RENDER_ATTACHMENT | rx.j.TEXTURE_BINDING | rx.j.COPY_SRC | rx.j.COPY_DST
      }), xx._colorView = xx._colorTexture.createView()), Ox.dFormat && (xx._depthTexture = tx.createTexture({
        label: Ox.lbl,
        size: {
          width: hx,
          height: cx
        },
        format: Ox.dFormat,
        sampleCount: Ox.samples,
        usage: rx.j.RENDER_ATTACHMENT | rx.j.TEXTURE_BINDING
      }), xx._depthView = xx._depthTexture.createView())
    }

    function Jx(xx) {
      if (!xx || xx._eager && !xx._disposeAttachments) return;
      const Hx = xx._colorTexture,
        Ox = xx._depthTexture;
      if (xx._colorTexture = xx._depthTexture = null, xx._colorView = xx._depthView = null, xx._width = xx._height = 0, xx._disposeAttachments) xx._disposeAttachments(Hx, Ox);
      else try {
        Hx?.destroy()
      } finally {
        !1 !== xx._ownsDepthTexture && Ox?.destroy()
      }
    }
  },
  55090: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      d: () => Kx,
      e: () => hx
    });
    var rx = Float32Array,
      Kx = Float64Array,
      hx = Uint32Array
  },
  55092: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    var rx = 16
  },
  55018: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = null;

    function Kx(xx) {
      for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), Kx = 1; Kx < Hx; Kx++) Ox[Kx - 1] = arguments[Kx];
      const hx = new Error(rx?.(xx, Ox) ?? `#${xx}`);
      throw hx.lite = Ox, hx
    }
  },
  55047: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(55031);

    function Kx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ox = Hx.compare,
        Kx = Hx.lodMinClamp ?? 0,
        hx = Hx.lodMaxClamp ?? 32,
        cx = void 0 !== Ox || 0 !== Kx || 32 !== hx ? `${Ox??""}:${Kx}:${hx}` : "";
      return (0, rx.e)(xx, Hx, cx)
    }
  },
  55028: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = null;

    function Kx(xx) {
      const Hx = rx ??= new WeakMap;
      Hx.set(xx, (Hx.get(xx) ?? 0) + 1)
    }

    function hx(xx) {
      Kx(xx.texture)
    }
  },
  55031: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx
    });
    var rx = null,
      Kx = "nearest",
      hx = "clamp-to-edge",
      cx = {
        minFilter: Kx,
        magFilter: Kx,
        mipmapFilter: Kx,
        addressModeU: hx,
        addressModeV: hx,
        addressModeW: hx,
        maxAnisotropy: 1
      };

    function Jx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Kx = xx._device,
        hx = rx ??= new WeakMap;
      let Jx = hx.get(Kx);
      Jx || hx.set(Kx, Jx = new Map);
      let tx = Ox;
      for (const rx in cx) {
        const xx = rx;
        tx += `:${Hx[xx]??cx[xx]}`
      }
      let Sx = Jx.get(tx);
      return Sx || Jx.set(tx, Sx = Kx.createSampler(Hx)), Sx
    }
  },
  55088: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ex,
      e: () => Rx
    });
    var rx = Ox(55077),
      Kx = Ox(55073);

    function hx(xx, Hx) {
      Hx._passes.length = 0, xx._currentProcessedTask = Hx;
      try {
        Hx.record()
      } finally {
        xx._currentProcessedTask = null
      }
    }
    var cx = Ox(55090);

    function Jx(xx) {
      const Hx = xx.worldMatrixVersion;
      if (xx._viewVer === Hx) return xx._viewCache;
      const Ox = xx._viewCache,
        rx = xx.worldMatrix,
        Kx = xx._useFloatingOrigin,
        hx = Kx ? 0 : rx[12],
        cx = Kx ? 0 : rx[13],
        Jx = Kx ? 0 : rx[14];
      return Ox[0] = rx[0], Ox[1] = rx[4], Ox[2] = rx[8], Ox[3] = 0, Ox[4] = rx[1], Ox[5] = rx[5], Ox[6] = rx[9], Ox[7] = 0, Ox[8] = rx[2], Ox[9] = rx[6], Ox[10] = rx[10], Ox[11] = 0, Ox[12] = -(rx[0] * hx + rx[1] * cx + rx[2] * Jx), Ox[13] = -(rx[4] * hx + rx[5] * cx + rx[6] * Jx), Ox[14] = -(rx[8] * hx + rx[9] * cx + rx[10] * Jx), Ox[15] = 1, xx._viewVer = Hx, Ox
    }
    var tx = null;

    function Sx(xx) {
      return xx._projFov === xx.fov && xx._projNear === xx.nearPlane && xx._projFar === xx.farPlane || (xx._projFov = xx.fov, xx._projNear = xx.nearPlane, xx._projFar = xx.farPlane, xx._projRev = (xx._projRev ?? 0) + 1), xx.worldMatrixVersion + (xx._projRev ?? 0)
    }

    function Dx(xx, Hx) {
      const Ox = Sx(xx);
      if (xx._projVer === Ox && xx._projAspect === Hx) return xx._projCache;
      const rx = xx._projCache;
      return null !== tx && xx.ortho ? tx(xx, Hx, rx) : function(xx, Hx, Ox, rx, Kx) {
        const hx = 1 / Math.tan(.5 * Hx),
          cx = Kx - rx;
        xx[0] = hx / Ox, xx[5] = hx, xx[10] = -rx / cx, xx[11] = 1, xx[14] = Kx * rx / cx
      }(rx, xx.fov, Hx, xx.nearPlane, xx.farPlane), xx._projVer = Ox, xx._projAspect = Hx, rx
    }
    var ox = Ox(55026);

    function ix(xx, Hx, Ox) {
      return xx._device.createBuffer({
        label: Ox,
        size: (rx = Hx, Kx = 16, Math.ceil(rx / Kx) * Kx),
        usage: ox.e.UNIFORM | ox.e.COPY_DST
      });
      var rx, Kx
    }
    var Xx = Ox(55085),
      Ix = null;

    function jx(xx) {
      const Hx = xx._device,
        Ox = Ix ??= new WeakMap;
      let rx = Ox.get(Hx);
      return rx || (rx = Hx.createBindGroupLayout({
        label: "oN",
        entries: [{
          binding: 0,
          visibility: ox.g.VERTEX | ox.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: ox.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), Ox.set(Hx, rx)), rx
    }

    function Nx(xx, Hx, Ox) {
      const rx = xx._device,
        Kx = ix(xx, Hx.byteLength, Ox);
      try {
        rx.queue.writeBuffer(Kx, 0, Hx.buffer, Hx.byteOffset, Hx.byteLength)
      } catch (hx) {
        throw Kx.destroy(), hx
      }
      return Kx
    }
    var Ax = Ox(55092),
      fx = new cx.e(1),
      Tx = new cx.c(fx.buffer);

    function ax(xx) {
      let Hx = 0;
      for (const Ox of xx) Hx += Ox._lightVersion ?? 0;
      return Hx
    }

    function Px(xx, Hx) {
      xx.fill(0);
      let Ox = 0;
      for (const rx of Hx) {
        if (Ox >= Ax.b) break;
        rx._writeLightUbo && (rx._writeLightUbo(xx, 4 + 16 * Ox), Ox++)
      }
      fx[0] = Ox, xx[0] = Tx[0]
    }

    function zx(xx, Hx) {
      let Ox = Hx._lightGpuState;
      const rx = 16 + 16 * Ax.b * 4;
      if (Ox && Ox._byteSize === rx) return Ox;
      const Kx = !Ox;
      Ox?._buffer.destroy();
      const hx = new cx.c(rx / 4);
      return Px(hx, Hx.lights), xx._applyLightFoOffset?.(hx, Hx), Ox = {
        _buffer: Nx(xx, hx),
        _scratch: hx,
        Yk: ax(Hx.lights) + (xx._lightFoVersion?.(Hx) ?? 0),
        _listVersion: Hx._lightListVersion ?? 0,
        _lightCount: Hx.lights.length,
        _byteSize: rx
      }, Hx._lightGpuState = Ox, Kx && Hx._disposables.push((() => {
        Hx._lightGpuState?._buffer.destroy(), Hx._lightGpuState = void 0
      })), Ox
    }

    function Wx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Kx = Hx;
      if (0 === rx && 16 === Kx.length) return void xx.set(Kx, Ox);
      const hx = rx,
        cx = Ox;
      xx[cx + 0] = Kx[hx + 0], xx[cx + 1] = Kx[hx + 1], xx[cx + 2] = Kx[hx + 2], xx[cx + 3] = Kx[hx + 3], xx[cx + 4] = Kx[hx + 4], xx[cx + 5] = Kx[hx + 5], xx[cx + 6] = Kx[hx + 6], xx[cx + 7] = Kx[hx + 7], xx[cx + 8] = Kx[hx + 8], xx[cx + 9] = Kx[hx + 9], xx[cx + 10] = Kx[hx + 10], xx[cx + 11] = Kx[hx + 11], xx[cx + 12] = Kx[hx + 12], xx[cx + 13] = Kx[hx + 13], xx[cx + 14] = Kx[hx + 14], xx[cx + 15] = Kx[hx + 15]
    }

    function Yx(xx, Hx, Ox, rx, Kx) {
      xx.fill(0);
      const hx = function(xx, Hx) {
          const Ox = Sx(xx);
          if (xx._vpVer === Ox && xx._vpAspect === Hx) return xx._vpCache;
          const rx = xx._vpCache;
          return function(xx, Hx, Ox, rx, Kx, hx) {
            const cx = Ox[rx],
              Jx = Ox[rx + 1],
              tx = Ox[rx + 2],
              Sx = Ox[rx + 3],
              Dx = Ox[rx + 4],
              ox = Ox[rx + 5],
              ix = Ox[rx + 6],
              Xx = Ox[rx + 7],
              Ix = Ox[rx + 8],
              jx = Ox[rx + 9],
              Nx = Ox[rx + 10],
              Ax = Ox[rx + 11],
              fx = Ox[rx + 12],
              Tx = Ox[rx + 13],
              ax = Ox[rx + 14],
              Px = Ox[rx + 15];
            let zx = Kx[hx],
              Wx = Kx[hx + 1],
              Yx = Kx[hx + 2],
              Fx = Kx[hx + 3];
            xx[Hx] = cx * zx + Dx * Wx + Ix * Yx + fx * Fx, xx[Hx + 1] = Jx * zx + ox * Wx + jx * Yx + Tx * Fx, xx[Hx + 2] = tx * zx + ix * Wx + Nx * Yx + ax * Fx, xx[Hx + 3] = Sx * zx + Xx * Wx + Ax * Yx + Px * Fx, zx = Kx[hx + 4], Wx = Kx[hx + 5], Yx = Kx[hx + 6], Fx = Kx[hx + 7], xx[Hx + 4] = cx * zx + Dx * Wx + Ix * Yx + fx * Fx, xx[Hx + 5] = Jx * zx + ox * Wx + jx * Yx + Tx * Fx, xx[Hx + 6] = tx * zx + ix * Wx + Nx * Yx + ax * Fx, xx[Hx + 7] = Sx * zx + Xx * Wx + Ax * Yx + Px * Fx, zx = Kx[hx + 8], Wx = Kx[hx + 9], Yx = Kx[hx + 10], Fx = Kx[hx + 11], xx[Hx + 8] = cx * zx + Dx * Wx + Ix * Yx + fx * Fx, xx[Hx + 9] = Jx * zx + ox * Wx + jx * Yx + Tx * Fx, xx[Hx + 10] = tx * zx + ix * Wx + Nx * Yx + ax * Fx, xx[Hx + 11] = Sx * zx + Xx * Wx + Ax * Yx + Px * Fx, zx = Kx[hx + 12], Wx = Kx[hx + 13], Yx = Kx[hx + 14], Fx = Kx[hx + 15], xx[Hx + 12] = cx * zx + Dx * Wx + Ix * Yx + fx * Fx, xx[Hx + 13] = Jx * zx + ox * Wx + jx * Yx + Tx * Fx, xx[Hx + 14] = tx * zx + ix * Wx + Nx * Yx + ax * Fx, xx[Hx + 15] = Sx * zx + Xx * Wx + Ax * Yx + Px * Fx
          }(rx, 0, Dx(xx, Hx), 0, Jx(xx), 0), xx._vpVer = Ox, xx._vpAspect = Hx, rx
        }(rx, Kx),
        cx = Jx(rx),
        tx = rx.worldMatrix;
      Wx(xx, hx, 0), Wx(xx, cx, 16), Hx.useFloatingOrigin ? (xx[32] = 0, xx[33] = 0, xx[34] = 0) : (xx[32] = tx[12], xx[33] = tx[13], xx[34] = tx[14]), xx[87] = Hx.canvas.width;
      const ox = Ox.imageProcessing;
      xx[76] = ox.exposure, xx[77] = ox.contrast, xx[78] = Ox._envTextures?.lodGenerationScale ?? .8, xx[79] = +ox.toneMappingEnabled, xx[37] = Hx.canvas.height
    }

    function Fx(xx, Hx) {
      return {
        _renderables: xx,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: Hx
      }
    }

    function ux(xx, Hx, Ox) {
      xx.clr ??= !0;
      const Kx = xx.rt._descriptor,
        hx = xx.depth?._descriptor,
        tx = {
          _colorFormat: Kx.format,
          _depthStencilFormat: hx?.dFormat ?? Kx.dFormat,
          _depthCompare: Kx.depthCompare ?? hx?.depthCompare,
          _sampleCount: Kx.samples
        },
        Dx = {
          loadOp: "clear",
          storeOp: "store"
        },
        ox = {
          ...Fx([], -1),
          name: xx.name,
          _config: xx,
          _ownsTargets: !xx.sharedRt,
          engine: Hx,
          oN: Ox,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [Dx]
          },
          _colorAttachment: Dx,
          _sceneUBO: ix(Hx, 368),
          _suData: new cx.c(92),
          _sceneUboCacheKey: [],
          _targetSignature: tx,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (ox._disposed) throw new Error("RenderTask has been disposed.");
            ox._recordExplicit ? ox._recordExplicit(ox, !0) : bx(ox, !1 !== xx.autoMirror ? Ox._renderables.slice() : ox._renderables, !0)
          },
          execute: () => function(xx, Hx, Ox) {
            if (!1 === xx.enabled) return 0;
            const rx = xx.oN;
            ! function(xx, Hx, Ox) {
              const rx = xx.oN;
              !1 !== xx._config.autoMirror && xx._lastVersion !== rx._renderableVersion && bx(xx, rx._renderables.slice());
              Qx(xx, Hx);
              const Kx = xx._updateContext,
                hx = xx._config.cam ?? rx.camera;
              Ox._colorFormat && (xx._config._skipClusteredLights || rx._clusteredLightUpdater?.(hx, Kx.targetWidth, Kx.targetHeight), function(xx, Hx) {
                const Ox = zx(xx, Hx),
                  rx = ax(Hx.lights) + (xx._lightFoVersion?.(Hx) ?? 0),
                  Kx = Hx._lightListVersion ?? 0;
                rx === Ox.Yk && Kx === Ox._listVersion && Hx.lights.length === Ox._lightCount || (Ox.Yk = rx, Ox._listVersion = Kx, Ox._lightCount = Hx.lights.length, Px(Ox._scratch, Hx.lights), xx._applyLightFoOffset?.(Ox._scratch, Hx), xx._device.queue.writeBuffer(Ox._buffer, 0, Ox._scratch)), Ox._buffer
              }(Hx, rx));
              (function(xx, Hx, Ox, rx) {
                if (!rx) return;
                const Kx = rx.viewport,
                  hx = xx._config.rt,
                  cx = (xx._config.cs ? Hx.canvas.width / Hx.canvas.height : hx._width / hx._height) * (Kx ? Kx.width / Kx.height : 1),
                  Jx = Ox.fog,
                  tx = Ox.imageProcessing,
                  Dx = Sx(rx),
                  ox = Ox._envTextures,
                  ix = xx._sceneUboCacheKey;
                if (ix[0] === rx && ix[1] === Jx && ix[2] === Dx && ix[3] === cx && ix[4] === tx.exposure && ix[5] === tx.contrast && ix[6] === ox) return;
                ix[0] = rx, ix[1] = Jx, ix[2] = Dx, ix[3] = cx, ix[4] = tx.exposure, ix[5] = tx.contrast, ix[6] = ox;
                const Xx = xx._suData;
                Yx(Xx, Hx, Ox, rx, cx);
                const Ix = Ox._sceneUboContributors;
                if (Ix)
                  for (const Sx of Ix) Sx(Xx, Ox);
                Hx._device.queue.writeBuffer(xx._sceneUBO, 0, Xx)
              })(xx, Hx, rx, hx), Kx.Dxx = hx, xx._batchState?._reset(), mx(xx._opaqueBindings, Kx), mx(xx._directBindings, Kx), mx(xx._transparentBindings, Kx), xx._batchState?._flush(Hx),
                function(xx, Hx) {
                  const Ox = xx._transparentBindings;
                  if (Ox.length <= 1 || !Hx) return;
                  const rx = Jx(Hx);
                  for (const Kx of Ox) {
                    const xx = Kx.renderable._worldCenter;
                    Kx._sortDistance = xx ? xx[0] * rx[2] + xx[1] * rx[6] + xx[2] * rx[10] + rx[14] : 0
                  }
                  Ox.sort(dx)
                }(xx, hx)
            }(xx, Hx, Ox);
            const Kx = xx._colorAttachment,
              hx = xx._config;
            hx.rt._colorView && (hx.rt === rx.surface.scRT && (Kx.view = hx.rt._colorView), Kx.resolveTarget = hx.rst?._colorView ?? void 0, Kx.clearValue = hx.clrColor ?? rx.clearColor, Kx.loadOp = hx.clr ? "clear" : "load");
            if (xx._executeWithTransmission) return xx._executeWithTransmission(Ox._sampleCount);
            const cx = Hx._currentEncoder.beginRenderPass(xx._renderPassDescriptor),
              tx = Mx(xx, cx);
            return cx.end(), tx
          }(ox, Hx, tx),
          dispose() {
            if (ox._disposed) return;
            ox._disposed = !0;
            const Hx = ox._pendingMeshes;
            Hx && (Hx.length = 0);
            for (const xx of ox._renderables) ox._retireRenderable?.(ox.engine, xx);
            ox._passes.length = ox._opaqueBindings.length = ox._directBindings.length = 0, ox._transparentBindings.length = ox._renderables.length = ox._ob.length = 0, ox._ownsTargets && ((0, rx.i)(xx.rt), (0, rx.i)(xx.rst)), xx.depth?._eager || (0, rx.i)(xx.depth);
            const Ox = ox._sceneUBO;
            (0, Xx.f)(ox.engine, (() => Ox.destroy())), ox._batchState?._release(ox.engine), ox._batchState = void 0
          }
        };
      return ox
    }

    function dx(xx, Hx) {
      return Hx._sortDistance - xx._sortDistance || xx.renderable.order - Hx.renderable.order
    }

    function Gx(xx, Hx) {
      return xx.renderable.order - Hx.renderable.order
    }

    function bx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx._renderables,
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        hx = arguments.length > 4 ? arguments[4] : void 0;
      const cx = xx._config,
        Jx = cx.rt,
        tx = xx._batchState,
        Sx = Fx(Hx, xx.oN._renderableVersion);
      if (Ox) {
        const Hx = (Hx, Ox) => {
          Hx && (Ox || xx._ownsTargets || Hx._eager) && (0, rx.h)(Hx, xx.engine)
        };
        Hx(Jx), Jx._descriptor.samples > 1 && Hx(cx.rst), Hx(cx.depth, !0)
      }
      const {
        _opaqueBindings: Dx,
        _directBindings: ox,
        _transparentBindings: ix
      } = Sx;
      try {
        for (const Ox of Hx) {
          const Hx = Ox.bind(xx.engine, xx._targetSignature);
          Sx._batchState = xx._targetSignature._collectBatches?.(Sx._batchState, Hx), Ox.isTransparent || Ox._transmissive ? ix.push(Hx) : Ox._direct ? ox.push(Hx) : Dx.push(Hx)
        }
        Dx.sort(Gx), ox.sort(Gx), Ox && Qx(xx, xx.engine, !1)
      } catch (Xx) {
        throw Sx._batchState?._release(void 0, hx ?? [tx]), Xx
      }
      return Ox && (! function(xx, Hx) {
        const Ox = xx._config,
          rx = xx._colorAttachment;
        rx.view = Hx._colorView, xx._renderPassDescriptor.colorAttachments = Hx._colorView ? [rx] : [];
        const Kx = Ox.depth ?? Hx,
          hx = Kx._depthView;
        let cx;
        if (hx) {
          const xx = Kx._descriptor,
            Hx = (Ox.depth ? Kx._eager : !1 === Ox.depthClear) ? "load" : "clear";
          cx = {
            view: hx,
            depthClearValue: xx.depthClearValue ?? 0,
            depthLoadOp: Hx,
            depthStoreOp: "store"
          }, xx.dFormat?.includes("stencil") && (cx.stencilClearValue = 0, cx.stencilLoadOp = Hx, cx.stencilStoreOp = "store")
        }
        xx._renderPassDescriptor.depthStencilAttachment = cx
      }(xx, Jx), xx._updateContext.targetWidth = Jx._width, xx._updateContext.targetHeight = Jx._height), Kx && (Object.assign(xx, Sx), tx?._release(xx.engine, [Sx._batchState])), Sx
    }

    function Mx(xx, Hx) {
      const Ox = xx.engine,
        rx = xx._config,
        hx = rx.rt,
        cx = xx.oN,
        Jx = xx._opaqueBindings,
        tx = xx._ob,
        Sx = xx._sceneBG;
      if (function(xx, Hx, Ox, rx) {
          const Kx = Hx?.viewport;
          if (!Kx) return;
          const hx = Math.floor(Kx.x * Ox),
            cx = Math.floor((1 - Kx.y - Kx.height) * rx),
            Jx = Math.ceil((Kx.x + Kx.width) * Ox) - hx,
            tx = Math.ceil((1 - Kx.y) * rx) - cx;
          xx.setViewport(hx, cx, Jx, tx, 0, 1), xx.setScissorRect(hx, cx, Jx, tx)
        }(Hx, rx.cam ?? cx.camera, hx._width, hx._height), Hx.setBindGroup(0, Sx), xx._lastVis !== Kx.b || !tx.length) {
        const Hx = hx._descriptor,
          rx = Ox._device.createRenderBundleEncoder({
            colorFormats: Hx.format ? [Hx.format] : [],
            depthStencilFormat: xx._targetSignature._depthStencilFormat,
            sampleCount: Hx.samples
          });
        rx.setBindGroup(0, Sx), sx(rx, Jx, Ox), tx[0] = rx.finish(), xx._lastVis = Kx.b
      }
      let Dx = Jx.length;
      return Hx.executeBundles(tx), Hx.setBindGroup(0, Sx), Dx += sx(Hx, xx._directBindings, Ox), Dx += sx(Hx, xx._transparentBindings, Ox), Dx
    }

    function Qx(xx, Hx) {
      let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const rx = zx(Hx, xx.oN)._buffer;
      if (rx === xx._lightsUBO) return;
      const Kx = Hx._device.createBindGroup({
        layout: jx(Hx),
        entries: [{
          binding: 0,
          resource: {
            buffer: xx._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: rx
          }
        }]
      });
      xx._lightsUBO = rx, xx._sceneBG = Kx, Ox && (xx._ob = [])
    }

    function mx(xx, Hx) {
      for (const Ox of xx) Ox.update?.(Hx)
    }

    function sx(xx, Hx, Ox) {
      let rx = null,
        Kx = 0;
      for (const hx of Hx) {
        const Hx = hx.renderable.mesh;
        Hx && !1 === Hx.visible || (hx.pipeline !== rx && (xx.setPipeline(hx.pipeline), rx = hx.pipeline), Kx += hx.draw(xx, Ox))
      }
      return Kx
    }

    function nx(xx) {
      const Hx = xx._materialSwapQueue;
      if (!Hx[0] || xx._runtimeBuilds?.w) return;
      let rx, Kx, hx;
      const cx = xx._renderables;
      for (const Ox of Hx) {
        const Hx = Ox.material;
        if (!Hx) continue;
        const Jx = Ox._runtimeThinBuild;
        if (Jx) {
          Kx = Jx(xx, Ox, Kx);
          continue
        }
        const tx = xx._groups.get(Hx._buildGroup),
          Sx = tx?.r;
        if (!Sx) {
          (hx ??= []).push(Ox);
          continue
        }
        if (tx._w?.(Ox)) {
          (hx ??= []).push([Ox, Hx]);
          continue
        }
        const Dx = xx._meshDisposables.get(Ox);
        Dx && (xx._meshDisposables.delete(Ox), (0, Xx.f)(xx.surface.engine, (() => Dx.forEach((xx => xx())))));
        const ox = tx.o;
        let ix;
        for (let xx = cx.length; xx--;) cx[xx].mesh === Ox && (ix = cx.splice(xx, 1)[0]);
        Hx._csmGen = -~Hx._csmGen;
        const Ix = Sx(xx, Ox);
        if (ox) {
          const xx = ox.indexOf(ix);
          xx < 0 ? ox.push(Ix) : ox[xx] = Ix
        }
        rx = cx.push(Ix)
      }
      if (rx && (cx.sort(((xx, Hx) => xx.order - Hx.order)), xx._renderableVersion++, xx._materialEpoch++), Hx.length = 0, !hx) return Kx;
      const Jx = hx;
      return Ox.e(686).then((() => Ox(65600))).then((Hx => {
        let {
          C: Ox
        } = Hx;
        return Ox(xx, Jx, Kx)
      }), (Hx => {
        const Ox = xx._runtimeBuilds;
        Ox ? Ox._x(Hx) : console.error(Hx)
      }))
    }
    var lx = null;

    function ex(xx, Hx) {
      const Ox = xx.engine,
        Kx = {
          _kind: "oN",
          surface: xx,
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
            Ox.useFloatingOrigin && Kx.camera && !Kx.camera._useFloatingOrigin && (Kx.camera._useFloatingOrigin = !0, Kx.camera._viewVer = -1, Kx.camera._vpVer = -1);
            const xx = Kx.fixedDeltaMs > 0 ? Kx.fixedDeltaMs : Ox._currentDelta,
              Hx = Ox._currentEncoder;
            let rx = 0;
            for (const Ox of Kx._beforeRender) Ox(xx);
            Kx._materialSwapQueue.length && nx(Kx);
            for (const hx of Kx._prePasses) rx += hx.execute(Hx, Ox);
            for (const hx of Kx._uniformUpdaters) hx.update(Ox);
            Kx._drawCallsPre = rx
          },
          _record: () => Kx._frameGraph.execute(),
          _resize() {
            Kx._frameGraph.build()
          }
        },
        cx = function() {
          const xx = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let Hx = 0; Hx < xx._tasks.length; Hx++) hx(xx, xx._tasks[Hx]);
              for (const Hx of xx._tasks)
                for (const xx of Hx._passes) xx._initialize()
            },
            execute() {
              let Hx = 0;
              for (const Ox of xx._tasks)
                if (!1 !== Ox.executionEnabled)
                  if (Ox.execute) Hx += Ox.execute();
                  else
                    for (const xx of Ox._passes) Hx += xx._execute();
              return Hx
            },
            dispose() {
              for (const Hx of xx._tasks) Hx.dispose();
              xx._tasks.length = 0, xx._currentProcessedTask = null
            }
          };
          return xx
        }();
      if (Kx._frameGraph = cx, !1 !== Hx?.defaultRenderTask) {
        const Hx = xx.msaaSamples > 1,
          hx = Hx ? (0, rx.d)({
            lbl: "scene-color",
            format: xx.format,
            dFormat: "depth24plus-stencil8",
            samples: xx.msaaSamples,
            size: xx
          }) : xx.scRT,
          Jx = Hx ? void 0 : (0, rx.d)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: xx
          });
        ! function(xx, Hx) {
          xx._tasks.push(Hx)
        }(cx, ux({
          name: "oN",
          rt: hx,
          rst: Hx ? xx.scRT : void 0,
          depth: Jx
        }, Ox, Kx))
      }
      return Kx._disposables.push((() => cx.dispose())), Kx
    }
    async function px(xx) {
      const Hx = xx;
      for (Hx._built || (Hx._materialSwapQueue.length = 0); Hx._deferredBuilders.length;) {
        const xx = Hx._deferredBuilders.splice(0);
        await Promise.all(xx.map((xx => xx())))
      }
      await nx(Hx), lx?.get(Hx)?.() || (Hx._runtimeBuilds?._e(), Hx._renderableVersion++, Hx._built = !0), await (Hx._rebuildHook?.(Hx))
    }
    var Ex = null;
    async function Rx(xx) {
      const Hx = xx,
        rx = Hx.surface;
      (0, Kx.g)(rx, Hx) || (await px(xx), Hx._renderables.sort(Ux), await Promise.all(Hx._frameGraph._tasks.map((xx => xx._preload?.()))), Ex && await Ex(Hx), Hx._frameGraph.build(), rx._renderingContexts[0] && (await Ox.e(684).then((() => Ox(65596)))).configureSwapchainOverlayScene(rx, Hx), lx?.get(Hx)?.() || (0, Kx.i)(rx, Hx))
    }
    var Ux = (xx, Hx) => xx.order - Hx.order
  },
  55065: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx,
      d: () => Dx
    });
    var rx = Ox(55018),
      Kx = Ox(55026),
      hx = Ox(55028),
      cx = Ox(55031),
      Jx = Ox(55037),
      tx = Ox(55042);

    function Sx(xx, Hx, Ox) {
      let Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (Hx < 1 || Ox < 1) && (0, rx.d)(676, Hx, Ox);
      const Sx = xx._device,
        Dx = Jx.mipMaps ?? !1,
        ox = Jx.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        ix = Dx ? (0, tx.b)(Hx, Ox) : 1,
        Xx = Sx.createTexture({
          size: {
            width: Hx,
            height: Ox
          },
          format: ox,
          mipLevelCount: ix,
          usage: Kx.j.TEXTURE_BINDING | Kx.j.COPY_DST | Kx.j.RENDER_ATTACHMENT
        }),
        Ix = {
          addressModeU: Jx.addressModeU ?? "clamp-to-edge",
          addressModeV: Jx.addressModeV ?? "clamp-to-edge",
          minFilter: Jx.minFilter ?? "linear",
          magFilter: Jx.magFilter ?? "linear",
          mipmapFilter: Dx ? "linear" : "nearest"
        },
        jx = (0, cx.e)(xx, Ix),
        Nx = {
          texture: Xx,
          view: Xx.createView(),
          sampler: jx,
          width: Hx,
          height: Ox
        };
      return (0, hx.b)(Nx), xx._dlr && xx._dlr.t(Nx, {
        kind: "dynamic",
        width: Hx,
        height: Ox,
        format: ox,
        levels: ix,
        samplerDesc: Ix,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Nx
    }

    function Dx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Kx = rx.invertY ?? !0,
        hx = rx.premultiplyAlpha ?? !1;
      xx._device.queue.copyExternalImageToTexture({
        source: Ox,
        flipY: Kx
      }, {
        texture: Hx.texture,
        premultipliedAlpha: hx
      }, [Hx.width, Hx.height]);
      const cx = Hx._recoverySource;
      cx && "dynamic" === cx.kind && (cx.source = Ox, cx.flipY = Kx, cx.premultipliedAlpha = hx), Hx.texture.mipLevelCount > 1 && (0, Jx.generateMipmaps)(xx, Hx.texture)
    }
  },
  55056: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx
    });
    var rx = Ox(55018),
      Kx = Ox(55026),
      hx = Ox(55028),
      cx = Ox(55031),
      Jx = Ox(55042);
    async function tx(xx, Hx) {
      let tx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [Sx, Dx] = function(xx) {
        const Hx = xx,
          Ox = [
            [Hx.displayWidth, Hx.displayHeight],
            [Hx.videoWidth, Hx.videoHeight],
            [Hx.naturalWidth, Hx.naturalHeight],
            [Hx.width, Hx.height]
          ];
        for (const [rx, Kx] of Ox)
          if (void 0 !== rx && void 0 !== Kx && Number.isInteger(rx) && Number.isInteger(Kx) && rx > 0 && Kx > 0) return [rx, Kx];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(Hx), [ox, ix] = function(xx, Hx, Ox) {
        if (void 0 === Ox) return [xx, Hx];
        if (!Number.isInteger(Ox) || Ox < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${Ox})`);
        if (Math.max(xx, Hx) <= Ox) return [xx, Hx];
        const rx = Ox / Math.max(xx, Hx);
        return xx >= Hx ? [Ox, Math.max(1, Math.round(Hx * rx))] : [Math.max(1, Math.round(xx * rx)), Ox]
      }(Sx, Dx, tx.maxDimension), Xx = tx.mipMaps ?? !0, Ix = tx.premultiplyAlpha ?? !1;
      let jx = Hx,
        Nx = null;
      const Ax = {
        texture: null
      };
      try {
        ox === Sx && ix === Dx || (Nx = await createImageBitmap(Hx, {
          resizeWidth: ox,
          resizeHeight: ix,
          resizeQuality: "high",
          premultiplyAlpha: Ix ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), jx = Nx);
        const fx = xx._device,
          Tx = tx.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          ax = Xx ? (0, Jx.b)(ox, ix) : 1,
          Px = ax > 1 ? (await Promise.resolve().then((() => Ox(55037)))).generateMipmaps : null,
          zx = {
            addressModeU: tx.addressModeU ?? "repeat",
            addressModeV: tx.addressModeV ?? "repeat",
            minFilter: tx.minFilter ?? "linear",
            magFilter: tx.magFilter ?? "linear",
            mipmapFilter: Xx ? "linear" : "nearest"
          };
        zx.maxAnisotropy = "linear" === zx.minFilter && "linear" === zx.magFilter && "linear" === zx.mipmapFilter ? 4 : 1;
        const Wx = tx.invertY ?? !0,
          Yx = async Hx => {
            let Ox;
            fx.pushErrorScope("validation"), fx.pushErrorScope("out-of-memory");
            let hx = null;
            try {
              const Ox = Ax.texture = fx.createTexture({
                size: {
                  width: ox,
                  height: ix
                },
                format: Tx,
                mipLevelCount: ax,
                usage: Kx.j.TEXTURE_BINDING | Kx.j.COPY_DST | Kx.j.RENDER_ATTACHMENT
              });
              fx.queue.copyExternalImageToTexture({
                source: Hx,
                flipY: Wx
              }, {
                texture: Ox,
                premultipliedAlpha: Ix
              }, {
                width: ox,
                height: ix
              }), Px && Px(xx, Ox), hx = (0, cx.e)(xx, zx)
            } catch (Xx) {
              Ox = Xx
            }
            const [Jx, tx] = await Promise.all([fx.popErrorScope(), fx.popErrorScope()]);
            if (Ox) throw Ox;
            const Sx = tx ?? Jx;
            if (Sx) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${Sx.message}`, {
              cause: Sx
            });
            const Dx = Ax.texture;
            return Dx && hx || (0, rx.d)(677), {
              texture: Dx,
              view: Dx.createView(),
              sampler: hx,
              width: ox,
              height: ix
            }
          }, Fx = await (xx._dlr?.x(jx, ox, ix, Tx, ax, zx, Wx, Ix, Yx)) ?? await Yx(jx);
        return (0, hx.b)(Fx), Fx
      } catch (fx) {
        throw Ax.texture?.destroy(), fx
      } finally {
        Nx?.close()
      }
    }
  },
  55037: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      generateMipmaps: () => Xx,
      recordMipmaps: () => Ix
    });
    var rx = Ox(55026),
      Kx = Ox(55031),
      hx = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var cx = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      Jx = null,
      tx = null,
      Sx = null,
      Dx = null,
      ox = null;

    function ix(xx) {
      const Hx = xx._device;
      Hx !== ox && (Jx?.clear(), Jx = null, tx = null, Sx = null, Dx = null, ox = null, ox = Hx), tx ??= Hx.createShaderModule({
        code: cx
      }), Sx ??= function(xx) {
        return (0, Kx.e)(xx, hx)
      }(xx), Dx ??= Hx.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: rx.g.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: rx.g.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function Xx(xx, Hx, Ox) {
      const rx = xx._device,
        Kx = rx.createCommandEncoder();
      Ix(xx, Hx, Kx, Ox), rx.queue.submit([Kx.finish()])
    }

    function Ix(xx, Hx, Ox, rx) {
      if (Hx.mipLevelCount <= 1) return;
      const Kx = xx._device,
        hx = function(xx, Hx) {
          const Ox = xx._device;
          ix(xx), Jx ??= new Map;
          let rx = Jx.get(Hx);
          return rx || (rx = Ox.createRenderPipeline({
            layout: Ox.createPipelineLayout({
              bindGroupLayouts: [Dx]
            }),
            vertex: {
              module: tx,
              entryPoint: "vs"
            },
            fragment: {
              module: tx,
              entryPoint: "fs",
              targets: [{
                format: Hx
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), Jx.set(Hx, rx)), rx
        }(xx, Hx.format),
        cx = null != rx ? {
          dimension: "2d",
          baseArrayLayer: rx,
          arrayLayerCount: 1
        } : {};
      for (let Jx = 1; Jx < Hx.mipLevelCount; Jx++) {
        const xx = Hx.createView({
            baseMipLevel: Jx - 1,
            mipLevelCount: 1,
            ...cx
          }),
          rx = Hx.createView({
            baseMipLevel: Jx,
            mipLevelCount: 1,
            ...cx
          }),
          tx = Kx.createBindGroup({
            layout: Dx,
            entries: [{
              binding: 0,
              resource: xx
            }, {
              binding: 1,
              resource: Sx
            }]
          }),
          ox = Ox.beginRenderPass({
            colorAttachments: [{
              view: rx,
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
        ox.setPipeline(hx), ox.setBindGroup(0, tx), ox.draw(3), ox.end()
      }
    }
  },
  55042: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return Math.floor(Math.log2(Math.max(xx, Hx))) + 1
    }
    Ox.d(Hx, {
      b: () => rx
    })
  },
  55013: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      g: () => Dx
    });
    var rx = Ox(55018),
      Kx = Ox(55026),
      hx = Ox(55028),
      cx = Ox(55031),
      Jx = Ox(55037),
      tx = Ox(55042);

    function Sx(xx, Hx, Ox, Jx) {
      let Sx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Hx < 1 || Ox < 1 || Jx < 1) && (0, rx.d)(722, Hx, Ox, Jx);
      const Dx = xx._device,
        ox = Sx.mipMaps ?? !0,
        ix = Sx.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        Xx = Dx.createTexture({
          size: {
            width: Hx,
            height: Ox,
            depthOrArrayLayers: Jx
          },
          dimension: "2d",
          format: ix,
          mipLevelCount: ox ? (0, tx.b)(Hx, Ox) : 1,
          usage: Kx.j.TEXTURE_BINDING | Kx.j.COPY_DST | Kx.j.RENDER_ATTACHMENT
        }),
        Ix = (0, cx.e)(xx, {
          addressModeU: Sx.addressModeU ?? "repeat",
          addressModeV: Sx.addressModeV ?? "repeat",
          minFilter: Sx.minFilter ?? "linear",
          magFilter: Sx.magFilter ?? "linear",
          mipmapFilter: ox ? "linear" : "nearest"
        }),
        jx = {
          texture: Xx,
          view: Xx.createView({
            dimension: "2d-array"
          }),
          sampler: Ix,
          width: Hx,
          height: Ox,
          layers: Jx
        };
      return (0, hx.b)(jx), jx
    }

    function Dx(xx, Hx, Ox, Kx) {
      let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Ox < 0 || Ox >= Hx.layers || (0 | Ox) !== Ox) && (0, rx.d)(723, Hx.layers, Ox);
      const cx = hx.invertY ?? !0,
        tx = hx.premultiplyAlpha ?? !1;
      xx._device.queue.copyExternalImageToTexture({
        source: Kx,
        flipY: cx
      }, {
        texture: Hx.texture,
        origin: [0, 0, Ox],
        premultipliedAlpha: tx
      }, [Hx.width, Hx.height, 1]), Hx.texture.mipLevelCount > 1 && (0, Jx.generateMipmaps)(xx, Hx.texture, Ox)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);