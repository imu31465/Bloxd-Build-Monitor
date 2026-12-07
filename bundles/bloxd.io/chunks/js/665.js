export const id = 665;
export const ids = [665];
export const modules = {
  57140: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux
    });
    var Zx = gx(57133),
      Px = gx(57146);

    function Ux(xx) {
      (0, Px.b)(xx), (0, Zx.r)(xx);
      const px = xx._surfaces;
      for (const gx of px) gx._renderingContexts.length = 0, gx._ro?.disconnect(), gx._context.unconfigure();
      px.length = 0;
      try {
        xx._disposeManagedResources?.(), xx._disposeStorageBuffers?.()
      } finally {
        xx._device.destroy()
      }
    }
  },
  57133: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      f: () => cx,
      i: () => wx,
      m: () => Nx,
      o: () => Yx,
      p: () => vx,
      r: () => dx
    });
    var Zx = gx(57085);
    var Px = "Babylon Lite v1.32.0",
      Ux = gx(57135);

    function bx(xx) {
      return "clientWidth" in xx
    }
    var Fx = 1;

    function fx(xx, px, gx) {
      const fx = px.getContext("webgpu");
      fx || (0, Zx.e)(54), bx(px) && px.setAttribute("data-engine", Px);
      const zx = gx?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        kx = gx?.srgb ? (sx = zx).endsWith("-srgb") ? sx : `${sx}-srgb` : zx;
      var sx;
      const ax = gx?.alphaMode ?? "opaque";
      fx.configure({
        device: xx._device,
        format: zx,
        alphaMode: ax,
        viewFormats: [kx]
      });
      const wx = 1 === gx?.msaaSamples ? 1 : 4,
        Nx = (0, Ux.e)({
          lbl: "swapchain",
          format: kx,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return Nx._eager = !0, {
        engine: xx,
        canvas: px,
        format: kx,
        msaaSamples: wx,
        scRT: Nx,
        maxDevicePixelRatio: gx?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: Fx++,
        _context: fx,
        _configureFormat: zx,
        _alphaMode: ax,
        _renderingContexts: []
      }
    }

    function zx(xx) {
      const px = xx._context.getCurrentTexture(),
        gx = xx.scRT;
      gx._colorTexture = px, gx._colorView = px.createView({
        format: xx.format
      }), gx._width = px.width, gx._height = px.height
    }

    function kx(xx) {
      const px = xx.canvas;
      if (!bx(px)) return;
      const gx = xx._w ?? px.clientWidth,
        Zx = xx._h ?? px.clientHeight;
      if (!(gx > 0 && Zx > 0)) return;
      const Px = Math.min(globalThis.devicePixelRatio || 1, xx.maxDevicePixelRatio);
      sx(xx, gx * Px | 0, Zx * Px | 0)
    }

    function sx(xx, px, gx) {
      const Zx = xx.canvas,
        Px = 0 | px,
        Ux = 0 | gx;
      if (Px > 0 && Ux > 0 && (Px !== Zx.width || Ux !== Zx.height)) {
        Zx.width = Px, Zx.height = Ux, xx.scRT._width = Px, xx.scRT._height = Ux;
        for (const px of xx._renderingContexts) px._resize?.()
      }
    }
    var ax = 0;

    function wx(xx, px) {
      return -1 !== xx._renderingContexts.indexOf(px)
    }

    function Nx(xx, px) {
      return -1 === xx._renderingContexts.indexOf(px) && (xx._renderingContexts.push(px), !0)
    }
    var lx = null;
    var Ix = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function cx(xx, px) {
      const Ux = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...lx ? lx() : {}
      });
      Ux || (0, Zx.e)(47);
      const bx = lx?.deviceFeatures?.(Ux, px) ?? function(xx) {
          return Ix.filter((px => xx.features.has(px)))
        }(Ux),
        Fx = await Ux.requestDevice({
          requiredFeatures: bx,
          requiredLimits: px?.requiredLimits
        });
      console.log(`${Px} - WebGPU engine`);
      const sx = !!px?.useHighPrecisionMatrix,
        ax = !!px?.useFloatingOrigin;
      if (ax && !sx && (0, Zx.e)(48), sx) {
        const {
          allocateF64Mat4: xx
        } = await gx.e(717).then((() => gx(67702)));
        0
      }
      let wx, Nx, cx, vx;
      if (ax) {
        const [{
          wrapRenderableForFO: xx,
          lightFoVersion: px,
          applyLightFoOffset: Zx
        }, {
          makePackMeshWorld: Px
        }] = await Promise.all([gx.e(718).then((() => gx(67710))), gx.e(719).then((() => gx(67714)))]);
        wx = xx, Nx = Px, cx = px, vx = Zx
      }
      const dx = {
          _device: Fx
        },
        Yx = [dx];
      return Object.assign(dx, {
        engine: dx,
        surfaces: Yx,
        _surfaces: Yx,
        _device: Fx,
        _options: px,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: sx,
        useFloatingOrigin: ax,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: wx,
        _makePackMeshWorld: Nx,
        _lightFoVersion: cx,
        _applyLightFoOffset: vx
      }, fx(dx, xx, px)), kx(dx), zx(dx), dx
    }

    function vx(xx, px, gx) {
      sx(xx, px, gx)
    }

    function dx(xx) {
      xx._animFrameId && cancelAnimationFrame(xx._animFrameId), xx._animFrameId = 0, xx._renderFn = null, xx._flushGpuRetirements?.(xx)
    }

    function Yx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.surfaces;
      if (gx !== xx.surfaces)
        for (let Px = gx.length; Px--;) gx[Px].engine !== xx && (0, Zx.e)(49);
      qx(xx, px, gx)
    }

    function qx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx._surfaces,
        Zx = 0;
      for (let Ux = gx.length; Ux--;) Zx += gx[Ux]._renderingContexts.length;
      if (!Zx) return xx.drawCallCount = 0, xx._flushGpuRetirements?.(xx);
      const Px = xx._device.createCommandEncoder({
        label: "frame"
      });
      xx._currentEncoder = Px, xx._currentDelta = px;
      try {
        xx._gpuTimerBegin?.(Px), Zx = 0;
        for (let xx = 0; xx < gx.length; xx++) {
          const px = gx[xx];
          px._capturePreFrame?.(px), zx(px);
          const Px = px._renderingContexts;
          for (let xx = 0; xx < Px.length; xx++) {
            const px = Px[xx];
            px._update(), Zx += px._drawCallsPre + px._record()
          }
        }
        const px = xx._currentEncoder;
        for (let xx = 0; xx < gx.length; xx++) {
          const Zx = gx[xx];
          Zx._captureService?.(Zx, px)
        }
        xx._gpuTimerEnd?.(px), xx._cbs[0] = px.finish(), xx._device.queue.submit(xx._cbs), xx._flushGpuRetirements?.(xx), xx.drawCallCount = Zx, xx._gpuTimerResolve?.()
      } finally {
        xx._currentEncoder = void 0
      }
    }
  },
  57091: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      f: () => Ux,
      i: () => Zx
    });
    var Zx = globalThis.GPUTextureUsage,
      Px = globalThis.GPUBufferUsage,
      Ux = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  57146: (xx, px, gx) => {
    function Zx(xx) {
      Px(xx.splice(0))
    }

    function Px(xx) {
      for (const gx of xx) try {
        gx()
      } catch (px) {
        console.error("GPU resource retirement failed.", px)
      }
    }

    function Ux(xx, px) {
      xx._flushGpuRetirements ??= bx, (xx._retirements ??= []).push(px)
    }

    function bx(xx) {
      const px = xx._retirements;
      if (!px) return;
      xx._retirements = null;
      const gx = xx._retiring ??= new Set;
      gx.add(px), queueMicrotask((() => {
        xx._device.queue.onSubmittedWorkDone().then((() => {
          gx.delete(px), Zx(px)
        })).catch((() => {}))
      }))
    }

    function Fx(xx) {
      const px = xx._retirements,
        gx = xx._retiring;
      xx._retirements = null, xx._retiring = null, px && Zx(px), gx?.forEach(Zx)
    }
    gx.d(px, {
      b: () => Fx,
      f: () => Ux
    })
  },
  57135: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      g: () => bx,
      i: () => Fx
    });
    var Zx = gx(57091);

    function Px(xx) {
      const px = xx.size;
      return "canvas" in px ? px.canvas : px
    }

    function Ux(xx) {
      return {
        _descriptor: xx,
        _resolveSize: Px,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function bx(xx, px) {
      if (xx._eager) return void xx._syncEager?.(px);
      Fx(xx);
      const gx = xx._descriptor,
        {
          width: Ux,
          height: bx
        } = (xx._resolveSize ?? Px)(gx);
      xx._width = Ux, xx._height = bx;
      const fx = px._device;
      gx.format && (xx._colorTexture = fx.createTexture({
        label: gx.lbl,
        size: {
          width: Ux,
          height: bx
        },
        format: gx.format,
        sampleCount: gx.samples,
        usage: Zx.i.RENDER_ATTACHMENT | Zx.i.TEXTURE_BINDING | Zx.i.COPY_SRC | Zx.i.COPY_DST
      }), xx._colorView = xx._colorTexture.createView()), gx.dFormat && (xx._depthTexture = fx.createTexture({
        label: gx.lbl,
        size: {
          width: Ux,
          height: bx
        },
        format: gx.dFormat,
        sampleCount: gx.samples,
        usage: Zx.i.RENDER_ATTACHMENT | Zx.i.TEXTURE_BINDING
      }), xx._depthView = xx._depthTexture.createView())
    }

    function Fx(xx) {
      if (!xx || xx._eager && !xx._disposeAttachments) return;
      const px = xx._colorTexture,
        gx = xx._depthTexture;
      if (xx._colorTexture = xx._depthTexture = null, xx._colorView = xx._depthView = null, xx._width = xx._height = 0, xx._disposeAttachments) xx._disposeAttachments(px, gx);
      else try {
        px?.destroy()
      } finally {
        !1 !== xx._ownsDepthTexture && gx?.destroy()
      }
    }
  },
  57155: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      e: () => Px,
      f: () => Ux
    });
    var Zx = Float32Array,
      Px = Float64Array,
      Ux = Uint32Array
  },
  57162: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    var Zx = 16
  },
  57085: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = null;

    function Px(xx) {
      for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Px = 1; Px < px; Px++) gx[Px - 1] = arguments[Px];
      const Ux = new Error(Zx?.(xx, gx) ?? `#${xx}`);
      throw Ux.lite = gx, Ux
    }
  },
  57117: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(57105);

    function Px(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const gx = px.compare,
        Px = px.lodMinClamp ?? 0,
        Ux = px.lodMaxClamp ?? 32,
        bx = void 0 !== gx || 0 !== Px || 32 !== Ux ? `${gx??""}:${Px}:${Ux}` : "";
      return (0, Zx.e)(xx, px, bx)
    }
  },
  57096: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux
    });
    var Zx = null;

    function Px(xx) {
      const px = Zx ??= new WeakMap;
      px.set(xx, (px.get(xx) ?? 0) + 1)
    }

    function Ux(xx) {
      Px(xx.texture)
    }
  },
  57105: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx
    });
    var Zx = null,
      Px = "nearest",
      Ux = "clamp-to-edge",
      bx = {
        minFilter: Px,
        magFilter: Px,
        mipmapFilter: Px,
        addressModeU: Ux,
        addressModeV: Ux,
        addressModeW: Ux,
        maxAnisotropy: 1
      };

    function Fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const Px = xx._device,
        Ux = Zx ??= new WeakMap;
      let Fx = Ux.get(Px);
      Fx || Ux.set(Px, Fx = new Map);
      let fx = gx;
      for (const Zx in bx) {
        const xx = Zx;
        fx += `:${px[xx]??bx[xx]}`
      }
      let zx = Fx.get(fx);
      return zx || Fx.set(fx, zx = Px.createSampler(px)), zx
    }
  },
  57152: (xx, px, gx) => {
    gx.d(px, {
      d: () => Kx,
      g: () => Ox
    });
    var Zx = gx(57135),
      Px = gx(57133);

    function Ux(xx, px) {
      px._passes.length = 0, xx._currentProcessedTask = px;
      try {
        px.record()
      } finally {
        xx._currentProcessedTask = null
      }
    }
    var bx = gx(57155);

    function Fx(xx) {
      const px = xx.worldMatrixVersion;
      if (xx._viewVer === px) return xx._viewCache;
      const gx = xx._viewCache,
        Zx = xx.worldMatrix,
        Px = xx._useFloatingOrigin,
        Ux = Px ? 0 : Zx[12],
        bx = Px ? 0 : Zx[13],
        Fx = Px ? 0 : Zx[14];
      return gx[0] = Zx[0], gx[1] = Zx[4], gx[2] = Zx[8], gx[3] = 0, gx[4] = Zx[1], gx[5] = Zx[5], gx[6] = Zx[9], gx[7] = 0, gx[8] = Zx[2], gx[9] = Zx[6], gx[10] = Zx[10], gx[11] = 0, gx[12] = -(Zx[0] * Ux + Zx[1] * bx + Zx[2] * Fx), gx[13] = -(Zx[4] * Ux + Zx[5] * bx + Zx[6] * Fx), gx[14] = -(Zx[8] * Ux + Zx[9] * bx + Zx[10] * Fx), gx[15] = 1, xx._viewVer = px, gx
    }
    var fx = null;

    function zx(xx) {
      return xx._projFov === xx.fov && xx._projNear === xx.nearPlane && xx._projFar === xx.farPlane || (xx._projFov = xx.fov, xx._projNear = xx.nearPlane, xx._projFar = xx.farPlane, xx._projRev = (xx._projRev ?? 0) + 1), xx.worldMatrixVersion + (xx._projRev ?? 0)
    }

    function kx(xx, px) {
      const gx = zx(xx);
      if (xx._projVer === gx && xx._projAspect === px) return xx._projCache;
      const Zx = xx._projCache;
      return null !== fx && xx.ortho ? fx(xx, px, Zx) : function(xx, px, gx, Zx, Px) {
        const Ux = 1 / Math.tan(.5 * px),
          bx = Px - Zx;
        xx[0] = Ux / gx, xx[5] = Ux, xx[10] = -Zx / bx, xx[11] = 1, xx[14] = Px * Zx / bx
      }(Zx, xx.fov, px, xx.nearPlane, xx.farPlane), xx._projVer = gx, xx._projAspect = px, Zx
    }
    var sx = gx(57091);

    function ax(xx, px, gx) {
      return xx._device.createBuffer({
        label: gx,
        size: (Zx = px, Px = 16, Math.ceil(Zx / Px) * Px),
        usage: sx.d.UNIFORM | sx.d.COPY_DST
      });
      var Zx, Px
    }
    var wx = gx(57146),
      Nx = null;

    function lx(xx) {
      const px = xx._device,
        gx = Nx ??= new WeakMap;
      let Zx = gx.get(px);
      return Zx || (Zx = px.createBindGroupLayout({
        label: "Rl",
        entries: [{
          binding: 0,
          visibility: sx.f.VERTEX | sx.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: sx.f.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), gx.set(px, Zx)), Zx
    }

    function Ix(xx, px, gx) {
      const Zx = xx._device,
        Px = ax(xx, px.byteLength, gx);
      try {
        Zx.queue.writeBuffer(Px, 0, px.buffer, px.byteOffset, px.byteLength)
      } catch (Ux) {
        throw Px.destroy(), Ux
      }
      return Px
    }
    var cx = gx(57162),
      vx = new bx.f(1),
      dx = new bx.c(vx.buffer);

    function Yx(xx) {
      let px = 0;
      for (const gx of xx) px += gx._lightVersion ?? 0;
      return px
    }

    function qx(xx, px) {
      xx.fill(0);
      let gx = 0;
      for (const Zx of px) {
        if (gx >= cx.b) break;
        Zx._writeLightUbo && (Zx._writeLightUbo(xx, 4 + 16 * gx), gx++)
      }
      vx[0] = gx, xx[0] = dx[0]
    }

    function hx(xx, px) {
      let gx = px._lightGpuState;
      const Zx = 16 + 16 * cx.b * 4;
      if (gx && gx._byteSize === Zx) return gx;
      const Px = !gx;
      gx?._buffer.destroy();
      const Ux = new bx.c(Zx / 4);
      return qx(Ux, px.lights), xx._applyLightFoOffset?.(Ux, px), gx = {
        _buffer: Ix(xx, Ux),
        _scratch: Ux,
        x_: Yx(px.lights) + (xx._lightFoVersion?.(px) ?? 0),
        _listVersion: px._lightListVersion ?? 0,
        _lightCount: px.lights.length,
        _byteSize: Zx
      }, px._lightGpuState = gx, Px && px._disposables.push((() => {
        px._lightGpuState?._buffer.destroy(), px._lightGpuState = void 0
      })), gx
    }

    function nx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Px = px;
      if (0 === Zx && 16 === Px.length) return void xx.set(Px, gx);
      const Ux = Zx,
        bx = gx;
      xx[bx + 0] = Px[Ux + 0], xx[bx + 1] = Px[Ux + 1], xx[bx + 2] = Px[Ux + 2], xx[bx + 3] = Px[Ux + 3], xx[bx + 4] = Px[Ux + 4], xx[bx + 5] = Px[Ux + 5], xx[bx + 6] = Px[Ux + 6], xx[bx + 7] = Px[Ux + 7], xx[bx + 8] = Px[Ux + 8], xx[bx + 9] = Px[Ux + 9], xx[bx + 10] = Px[Ux + 10], xx[bx + 11] = Px[Ux + 11], xx[bx + 12] = Px[Ux + 12], xx[bx + 13] = Px[Ux + 13], xx[bx + 14] = Px[Ux + 14], xx[bx + 15] = Px[Ux + 15]
    }

    function ox(xx, px, gx, Zx, Px) {
      xx.fill(0);
      const Ux = function(xx, px) {
          const gx = zx(xx);
          if (xx._vpVer === gx && xx._vpAspect === px) return xx._vpCache;
          const Zx = xx._vpCache;
          return function(xx, px, gx, Zx, Px, Ux) {
            const bx = gx[Zx],
              Fx = gx[Zx + 1],
              fx = gx[Zx + 2],
              zx = gx[Zx + 3],
              kx = gx[Zx + 4],
              sx = gx[Zx + 5],
              ax = gx[Zx + 6],
              wx = gx[Zx + 7],
              Nx = gx[Zx + 8],
              lx = gx[Zx + 9],
              Ix = gx[Zx + 10],
              cx = gx[Zx + 11],
              vx = gx[Zx + 12],
              dx = gx[Zx + 13],
              Yx = gx[Zx + 14],
              qx = gx[Zx + 15];
            let hx = Px[Ux],
              nx = Px[Ux + 1],
              ox = Px[Ux + 2],
              Lx = Px[Ux + 3];
            xx[px] = bx * hx + kx * nx + Nx * ox + vx * Lx, xx[px + 1] = Fx * hx + sx * nx + lx * ox + dx * Lx, xx[px + 2] = fx * hx + ax * nx + Ix * ox + Yx * Lx, xx[px + 3] = zx * hx + wx * nx + cx * ox + qx * Lx, hx = Px[Ux + 4], nx = Px[Ux + 5], ox = Px[Ux + 6], Lx = Px[Ux + 7], xx[px + 4] = bx * hx + kx * nx + Nx * ox + vx * Lx, xx[px + 5] = Fx * hx + sx * nx + lx * ox + dx * Lx, xx[px + 6] = fx * hx + ax * nx + Ix * ox + Yx * Lx, xx[px + 7] = zx * hx + wx * nx + cx * ox + qx * Lx, hx = Px[Ux + 8], nx = Px[Ux + 9], ox = Px[Ux + 10], Lx = Px[Ux + 11], xx[px + 8] = bx * hx + kx * nx + Nx * ox + vx * Lx, xx[px + 9] = Fx * hx + sx * nx + lx * ox + dx * Lx, xx[px + 10] = fx * hx + ax * nx + Ix * ox + Yx * Lx, xx[px + 11] = zx * hx + wx * nx + cx * ox + qx * Lx, hx = Px[Ux + 12], nx = Px[Ux + 13], ox = Px[Ux + 14], Lx = Px[Ux + 15], xx[px + 12] = bx * hx + kx * nx + Nx * ox + vx * Lx, xx[px + 13] = Fx * hx + sx * nx + lx * ox + dx * Lx, xx[px + 14] = fx * hx + ax * nx + Ix * ox + Yx * Lx, xx[px + 15] = zx * hx + wx * nx + cx * ox + qx * Lx
          }(Zx, 0, kx(xx, px), 0, Fx(xx), 0), xx._vpVer = gx, xx._vpAspect = px, Zx
        }(Zx, Px),
        bx = Fx(Zx),
        fx = Zx.worldMatrix;
      nx(xx, Ux, 0), nx(xx, bx, 16), px.useFloatingOrigin ? (xx[32] = 0, xx[33] = 0, xx[34] = 0) : (xx[32] = fx[12], xx[33] = fx[13], xx[34] = fx[14]), xx[87] = px.canvas.width;
      const sx = gx.imageProcessing;
      xx[76] = sx.exposure, xx[77] = sx.contrast, xx[78] = gx._envTextures?.lodGenerationScale ?? .8, xx[79] = +sx.toneMappingEnabled, xx[37] = px.canvas.height
    }

    function Lx(xx, px) {
      return {
        _renderables: xx,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: px
      }
    }

    function Tx(xx, px, gx) {
      xx.clr ??= !0;
      const Px = xx.rt._descriptor,
        Ux = xx.depth?._descriptor,
        fx = {
          _colorFormat: Px.format,
          _depthStencilFormat: Ux?.dFormat ?? Px.dFormat,
          _depthCompare: Px.depthCompare ?? Ux?.depthCompare,
          _sampleCount: Px.samples
        },
        kx = {
          loadOp: "clear",
          storeOp: "store"
        },
        sx = {
          ...Lx([], -1),
          name: xx.name,
          _config: xx,
          _ownsTargets: !xx.sharedRt,
          engine: px,
          Rl: gx,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [kx]
          },
          _colorAttachment: kx,
          _sceneUBO: ax(px, 368),
          _suData: new bx.c(92),
          _sceneUboCacheKey: [],
          _targetSignature: fx,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (sx._disposed) throw new Error("RenderTask has been disposed.");
            sx._recordExplicit ? sx._recordExplicit(sx, !0) : Bx(sx, !1 !== xx.autoMirror ? gx._renderables.slice() : sx._renderables, !0)
          },
          execute: () => function(xx, px, gx) {
            if (!1 === xx.enabled) return 0;
            const Zx = xx.Rl;
            ! function(xx, px, gx) {
              const Zx = xx.Rl;
              !1 !== xx._config.autoMirror && xx._lastVersion !== Zx._renderableVersion && Bx(xx, Zx._renderables.slice());
              Xx(xx, px);
              const Px = xx._updateContext,
                Ux = xx._config.cam ?? Zx.camera;
              gx._colorFormat && (xx._config._skipClusteredLights || Zx._clusteredLightUpdater?.(Ux, Px.targetWidth, Px.targetHeight), function(xx, px) {
                const gx = hx(xx, px),
                  Zx = Yx(px.lights) + (xx._lightFoVersion?.(px) ?? 0),
                  Px = px._lightListVersion ?? 0;
                Zx === gx.x_ && Px === gx._listVersion && px.lights.length === gx._lightCount || (gx.x_ = Zx, gx._listVersion = Px, gx._lightCount = px.lights.length, qx(gx._scratch, px.lights), xx._applyLightFoOffset?.(gx._scratch, px), xx._device.queue.writeBuffer(gx._buffer, 0, gx._scratch)), gx._buffer
              }(px, Zx));
              (function(xx, px, gx, Zx) {
                if (!Zx) return;
                const Px = Zx.viewport,
                  Ux = xx._config.rt,
                  bx = (xx._config.cs ? px.canvas.width / px.canvas.height : Ux._width / Ux._height) * (Px ? Px.width / Px.height : 1),
                  Fx = gx.fog,
                  fx = gx.imageProcessing,
                  kx = zx(Zx),
                  sx = gx._envTextures,
                  ax = xx._sceneUboCacheKey;
                if (ax[0] === Zx && ax[1] === Fx && ax[2] === kx && ax[3] === bx && ax[4] === fx.exposure && ax[5] === fx.contrast && ax[6] === sx) return;
                ax[0] = Zx, ax[1] = Fx, ax[2] = kx, ax[3] = bx, ax[4] = fx.exposure, ax[5] = fx.contrast, ax[6] = sx;
                const wx = xx._suData;
                ox(wx, px, gx, Zx, bx);
                const Nx = gx._sceneUboContributors;
                if (Nx)
                  for (const zx of Nx) zx(wx, gx);
                px._device.queue.writeBuffer(xx._sceneUBO, 0, wx)
              })(xx, px, Zx, Ux), Px.zpx = Ux, xx._batchState?._reset(), yx(xx._opaqueBindings, Px), yx(xx._directBindings, Px), yx(xx._transparentBindings, Px), xx._batchState?._flush(px),
                function(xx, px) {
                  const gx = xx._transparentBindings;
                  if (gx.length <= 1 || !px) return;
                  const Zx = Fx(px);
                  for (const Px of gx) {
                    const xx = Px.renderable._worldCenter;
                    Px._sortDistance = xx ? xx[0] * Zx[2] + xx[1] * Zx[6] + xx[2] * Zx[10] + Zx[14] : 0
                  }
                  gx.sort(Cx)
                }(xx, Ux)
            }(xx, px, gx);
            const Px = xx._colorAttachment,
              Ux = xx._config;
            Ux.rt._colorView && (Ux.rt === Zx.surface.scRT && (Px.view = Ux.rt._colorView), Px.resolveTarget = Ux.rst?._colorView ?? void 0, Px.clearValue = Ux.clrColor ?? Zx.clearColor, Px.loadOp = Ux.clr ? "clear" : "load");
            if (xx._executeWithTransmission) return xx._executeWithTransmission(gx._sampleCount);
            const bx = px._currentEncoder.beginRenderPass(xx._renderPassDescriptor),
              fx = ex(xx, bx);
            return bx.end(), fx
          }(sx, px, fx),
          dispose() {
            if (sx._disposed) return;
            sx._disposed = !0;
            const px = sx._pendingMeshes;
            px && (px.length = 0);
            for (const xx of sx._renderables) sx._retireRenderable?.(sx.engine, xx);
            sx._passes.length = sx._opaqueBindings.length = sx._directBindings.length = 0, sx._transparentBindings.length = sx._renderables.length = sx._ob.length = 0, sx._ownsTargets && ((0, Zx.i)(xx.rt), (0, Zx.i)(xx.rst)), xx.depth?._eager || (0, Zx.i)(xx.depth);
            const gx = sx._sceneUBO;
            (0, wx.f)(sx.engine, (() => gx.destroy())), sx._batchState?._release(sx.engine), sx._batchState = void 0
          }
        };
      return sx
    }

    function Cx(xx, px) {
      return px._sortDistance - xx._sortDistance || xx.renderable.order - px.renderable.order
    }

    function Hx(xx, px) {
      return xx.renderable.order - px.renderable.order
    }

    function Bx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx._renderables,
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Ux = arguments.length > 4 ? arguments[4] : void 0;
      const bx = xx._config,
        Fx = bx.rt,
        fx = xx._batchState,
        zx = Lx(px, xx.Rl._renderableVersion);
      if (gx) {
        const px = (px, gx) => {
          px && (gx || xx._ownsTargets || px._eager) && (0, Zx.g)(px, xx.engine)
        };
        px(Fx), Fx._descriptor.samples > 1 && px(bx.rst), px(bx.depth, !0)
      }
      const {
        _opaqueBindings: kx,
        _directBindings: sx,
        _transparentBindings: ax
      } = zx;
      try {
        for (const gx of px) {
          const px = gx.bind(xx.engine, xx._targetSignature);
          zx._batchState = xx._targetSignature._collectBatches?.(zx._batchState, px), gx.isTransparent || gx._transmissive ? ax.push(px) : gx._direct ? sx.push(px) : kx.push(px)
        }
        kx.sort(Hx), sx.sort(Hx), gx && Xx(xx, xx.engine, !1)
      } catch (wx) {
        throw zx._batchState?._release(void 0, Ux ?? [fx]), wx
      }
      return gx && (! function(xx, px) {
        const gx = xx._config,
          Zx = xx._colorAttachment;
        Zx.view = px._colorView, xx._renderPassDescriptor.colorAttachments = px._colorView ? [Zx] : [];
        const Px = gx.depth ?? px,
          Ux = Px._depthView;
        let bx;
        if (Ux) {
          const xx = Px._descriptor,
            px = (gx.depth ? Px._eager : !1 === gx.depthClear) ? "load" : "clear";
          bx = {
            view: Ux,
            depthClearValue: xx.depthClearValue ?? 0,
            depthLoadOp: px,
            depthStoreOp: "store"
          }, xx.dFormat?.includes("stencil") && (bx.stencilClearValue = 0, bx.stencilLoadOp = px, bx.stencilStoreOp = "store")
        }
        xx._renderPassDescriptor.depthStencilAttachment = bx
      }(xx, Fx), xx._updateContext.targetWidth = Fx._width, xx._updateContext.targetHeight = Fx._height), Px && (Object.assign(xx, zx), fx?._release(xx.engine, [zx._batchState])), zx
    }

    function ex(xx, px) {
      const gx = xx.engine,
        Zx = xx._config,
        Ux = Zx.rt,
        bx = xx.Rl,
        Fx = xx._opaqueBindings,
        fx = xx._ob,
        zx = xx._sceneBG;
      if (function(xx, px, gx, Zx) {
          const Px = px?.viewport;
          if (!Px) return;
          const Ux = Math.floor(Px.x * gx),
            bx = Math.floor((1 - Px.y - Px.height) * Zx),
            Fx = Math.ceil((Px.x + Px.width) * gx) - Ux,
            fx = Math.ceil((1 - Px.y) * Zx) - bx;
          xx.setViewport(Ux, bx, Fx, fx, 0, 1), xx.setScissorRect(Ux, bx, Fx, fx)
        }(px, Zx.cam ?? bx.camera, Ux._width, Ux._height), px.setBindGroup(0, zx), xx._lastVis !== Px.d || !fx.length) {
        const px = Ux._descriptor,
          Zx = gx._device.createRenderBundleEncoder({
            colorFormats: px.format ? [px.format] : [],
            depthStencilFormat: xx._targetSignature._depthStencilFormat,
            sampleCount: px.samples
          });
        Zx.setBindGroup(0, zx), Dx(Zx, Fx, gx), fx[0] = Zx.finish(), xx._lastVis = Px.d
      }
      let kx = Fx.length;
      return px.executeBundles(fx), px.setBindGroup(0, zx), kx += Dx(px, xx._directBindings, gx), kx += Dx(px, xx._transparentBindings, gx), kx
    }

    function Xx(xx, px) {
      let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Zx = hx(px, xx.Rl)._buffer;
      if (Zx === xx._lightsUBO) return;
      const Px = px._device.createBindGroup({
        layout: lx(px),
        entries: [{
          binding: 0,
          resource: {
            buffer: xx._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: Zx
          }
        }]
      });
      xx._lightsUBO = Zx, xx._sceneBG = Px, gx && (xx._ob = [])
    }

    function yx(xx, px) {
      for (const gx of xx) gx.update?.(px)
    }

    function Dx(xx, px, gx) {
      let Zx = null,
        Px = 0;
      for (const Ux of px) {
        const px = Ux.renderable.mesh;
        px && !1 === px.visible || (Ux.pipeline !== Zx && (xx.setPipeline(Ux.pipeline), Zx = Ux.pipeline), Px += Ux.draw(xx, gx))
      }
      return Px
    }

    function Jx(xx) {
      const px = xx._materialSwapQueue;
      if (!px[0] || xx._runtimeBuilds?.w) return;
      let Zx, Px, Ux;
      const bx = xx._renderables;
      for (const gx of px) {
        const px = gx.material;
        if (!px) continue;
        const Fx = gx._runtimeThinBuild;
        if (Fx) {
          Px = Fx(xx, gx, Px);
          continue
        }
        const fx = xx._groups.get(px._buildGroup),
          zx = fx?.r;
        if (!zx) {
          (Ux ??= []).push(gx);
          continue
        }
        if (fx._w?.(gx)) {
          (Ux ??= []).push([gx, px]);
          continue
        }
        const kx = xx._meshDisposables.get(gx);
        kx && (xx._meshDisposables.delete(gx), (0, wx.f)(xx.surface.engine, (() => kx.forEach((xx => xx())))));
        const sx = fx.o;
        let ax;
        for (let xx = bx.length; xx--;) bx[xx].mesh === gx && (ax = bx.splice(xx, 1)[0]);
        px._csmGen = -~px._csmGen;
        const Nx = zx(xx, gx);
        if (sx) {
          const xx = sx.indexOf(ax);
          xx < 0 ? sx.push(Nx) : sx[xx] = Nx
        }
        Zx = bx.push(Nx)
      }
      if (Zx && (bx.sort(((xx, px) => xx.order - px.order)), xx._renderableVersion++, xx._materialEpoch++), px.length = 0, !Ux) return Px;
      const Fx = Ux;
      return gx.e(723).then((() => gx(67730))).then((px => {
        let {
          C: gx
        } = px;
        return gx(xx, Fx, Px)
      }), (px => {
        const gx = xx._runtimeBuilds;
        gx ? gx._x(px) : console.error(px)
      }))
    }
    var Qx = null;

    function Kx(xx, px) {
      const gx = xx.engine,
        Px = {
          _kind: "Rl",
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
            gx.useFloatingOrigin && Px.camera && !Px.camera._useFloatingOrigin && (Px.camera._useFloatingOrigin = !0, Px.camera._viewVer = -1, Px.camera._vpVer = -1);
            const xx = Px.fixedDeltaMs > 0 ? Px.fixedDeltaMs : gx._currentDelta,
              px = gx._currentEncoder;
            let Zx = 0;
            for (const gx of Px._beforeRender) gx(xx);
            Px._materialSwapQueue.length && Jx(Px);
            for (const Ux of Px._prePasses) Zx += Ux.execute(px, gx);
            for (const Ux of Px._uniformUpdaters) Ux.update(gx);
            Px._drawCallsPre = Zx
          },
          _record: () => Px._frameGraph.execute(),
          _resize() {
            Px._frameGraph.build()
          }
        },
        bx = function() {
          const xx = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let px = 0; px < xx._tasks.length; px++) Ux(xx, xx._tasks[px]);
              for (const px of xx._tasks)
                for (const xx of px._passes) xx._initialize()
            },
            execute() {
              let px = 0;
              for (const gx of xx._tasks)
                if (!1 !== gx.executionEnabled)
                  if (gx.execute) px += gx.execute();
                  else
                    for (const xx of gx._passes) px += xx._execute();
              return px
            },
            dispose() {
              for (const px of xx._tasks) px.dispose();
              xx._tasks.length = 0, xx._currentProcessedTask = null
            }
          };
          return xx
        }();
      if (Px._frameGraph = bx, !1 !== px?.defaultRenderTask) {
        const px = xx.msaaSamples > 1,
          Ux = px ? (0, Zx.e)({
            lbl: "scene-color",
            format: xx.format,
            dFormat: "depth24plus-stencil8",
            samples: xx.msaaSamples,
            size: xx
          }) : xx.scRT,
          Fx = px ? void 0 : (0, Zx.e)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: xx
          });
        ! function(xx, px) {
          xx._tasks.push(px)
        }(bx, Tx({
          name: "Rl",
          rt: Ux,
          rst: px ? xx.scRT : void 0,
          depth: Fx
        }, gx, Px))
      }
      return Px._disposables.push((() => bx.dispose())), Px
    }
    async function Wx(xx) {
      const px = xx;
      for (px._built || (px._materialSwapQueue.length = 0); px._deferredBuilders.length;) {
        const xx = px._deferredBuilders.splice(0);
        await Promise.all(xx.map((xx => xx())))
      }
      await Jx(px), Qx?.get(px)?.() || (px._runtimeBuilds?._e(), px._renderableVersion++, px._built = !0), await (px._rebuildHook?.(px))
    }
    var tx = null;
    async function Ox(xx) {
      const px = xx,
        Zx = px.surface;
      (0, Px.i)(Zx, px) || (await Wx(xx), px._renderables.sort(Vx), await Promise.all(px._frameGraph._tasks.map((xx => xx._preload?.()))), tx && await tx(px), px._frameGraph.build(), Zx._renderingContexts[0] && (await gx.e(721).then((() => gx(67724)))).configureSwapchainOverlayScene(Zx, px), Qx?.get(px)?.() || (0, Px.m)(Zx, px))
    }
    var Vx = (xx, px) => xx.order - px.order
  },
  57125: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      d: () => kx
    });
    var Zx = gx(57085),
      Px = gx(57091),
      Ux = gx(57096),
      bx = gx(57105),
      Fx = gx(57107),
      fx = gx(57111);

    function zx(xx, px, gx) {
      let Fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (px < 1 || gx < 1) && (0, Zx.e)(676, px, gx);
      const zx = xx._device,
        kx = Fx.mipMaps ?? !1,
        sx = Fx.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        ax = kx ? (0, fx.b)(px, gx) : 1,
        wx = zx.createTexture({
          size: {
            width: px,
            height: gx
          },
          format: sx,
          mipLevelCount: ax,
          usage: Px.i.TEXTURE_BINDING | Px.i.COPY_DST | Px.i.RENDER_ATTACHMENT
        }),
        Nx = {
          addressModeU: Fx.addressModeU ?? "clamp-to-edge",
          addressModeV: Fx.addressModeV ?? "clamp-to-edge",
          minFilter: Fx.minFilter ?? "linear",
          magFilter: Fx.magFilter ?? "linear",
          mipmapFilter: kx ? "linear" : "nearest"
        },
        lx = (0, bx.e)(xx, Nx),
        Ix = {
          texture: wx,
          view: wx.createView(),
          sampler: lx,
          width: px,
          height: gx
        };
      return (0, Ux.e)(Ix), xx._dlr && xx._dlr.t(Ix, {
        kind: "dynamic",
        width: px,
        height: gx,
        format: sx,
        levels: ax,
        samplerDesc: Nx,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), Ix
    }

    function kx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Px = Zx.invertY ?? !0,
        Ux = Zx.premultiplyAlpha ?? !1;
      xx._device.queue.copyExternalImageToTexture({
        source: gx,
        flipY: Px
      }, {
        texture: px.texture,
        premultipliedAlpha: Ux
      }, [px.width, px.height]);
      const bx = px._recoverySource;
      bx && "dynamic" === bx.kind && (bx.source = gx, bx.flipY = Px, bx.premultipliedAlpha = Ux), px.texture.mipLevelCount > 1 && (0, Fx.generateMipmaps)(xx, px.texture)
    }
  },
  57120: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx
    });
    var Zx = gx(57085),
      Px = gx(57091),
      Ux = gx(57096),
      bx = gx(57105),
      Fx = gx(57111);
    async function fx(xx, px) {
      let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [zx, kx] = function(xx) {
        const px = xx,
          gx = [
            [px.displayWidth, px.displayHeight],
            [px.videoWidth, px.videoHeight],
            [px.naturalWidth, px.naturalHeight],
            [px.width, px.height]
          ];
        for (const [Zx, Px] of gx)
          if (void 0 !== Zx && void 0 !== Px && Number.isInteger(Zx) && Number.isInteger(Px) && Zx > 0 && Px > 0) return [Zx, Px];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(px), [sx, ax] = function(xx, px, gx) {
        if (void 0 === gx) return [xx, px];
        if (!Number.isInteger(gx) || gx < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${gx})`);
        if (Math.max(xx, px) <= gx) return [xx, px];
        const Zx = gx / Math.max(xx, px);
        return xx >= px ? [gx, Math.max(1, Math.round(px * Zx))] : [Math.max(1, Math.round(xx * Zx)), gx]
      }(zx, kx, fx.maxDimension), wx = fx.mipMaps ?? !0, Nx = fx.premultiplyAlpha ?? !1;
      let lx = px,
        Ix = null;
      const cx = {
        texture: null
      };
      try {
        sx === zx && ax === kx || (Ix = await createImageBitmap(px, {
          resizeWidth: sx,
          resizeHeight: ax,
          resizeQuality: "high",
          premultiplyAlpha: Nx ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), lx = Ix);
        const vx = xx._device,
          dx = fx.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          Yx = wx ? (0, Fx.b)(sx, ax) : 1,
          qx = Yx > 1 ? (await Promise.resolve().then((() => gx(57107)))).generateMipmaps : null,
          hx = {
            addressModeU: fx.addressModeU ?? "repeat",
            addressModeV: fx.addressModeV ?? "repeat",
            minFilter: fx.minFilter ?? "linear",
            magFilter: fx.magFilter ?? "linear",
            mipmapFilter: wx ? "linear" : "nearest"
          };
        hx.maxAnisotropy = "linear" === hx.minFilter && "linear" === hx.magFilter && "linear" === hx.mipmapFilter ? 4 : 1;
        const nx = fx.invertY ?? !0,
          ox = async px => {
            let gx;
            vx.pushErrorScope("validation"), vx.pushErrorScope("out-of-memory");
            let Ux = null;
            try {
              const gx = cx.texture = vx.createTexture({
                size: {
                  width: sx,
                  height: ax
                },
                format: dx,
                mipLevelCount: Yx,
                usage: Px.i.TEXTURE_BINDING | Px.i.COPY_DST | Px.i.RENDER_ATTACHMENT
              });
              vx.queue.copyExternalImageToTexture({
                source: px,
                flipY: nx
              }, {
                texture: gx,
                premultipliedAlpha: Nx
              }, {
                width: sx,
                height: ax
              }), qx && qx(xx, gx), Ux = (0, bx.e)(xx, hx)
            } catch (wx) {
              gx = wx
            }
            const [Fx, fx] = await Promise.all([vx.popErrorScope(), vx.popErrorScope()]);
            if (gx) throw gx;
            const zx = fx ?? Fx;
            if (zx) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${zx.message}`, {
              cause: zx
            });
            const kx = cx.texture;
            return kx && Ux || (0, Zx.e)(677), {
              texture: kx,
              view: kx.createView(),
              sampler: Ux,
              width: sx,
              height: ax
            }
          }, Lx = await (xx._dlr?.x(lx, sx, ax, dx, Yx, hx, nx, Nx, ox)) ?? await ox(lx);
        return (0, Ux.e)(Lx), Lx
      } catch (vx) {
        throw cx.texture?.destroy(), vx
      } finally {
        Ix?.close()
      }
    }
  },
  57107: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      generateMipmaps: () => wx,
      recordMipmaps: () => Nx
    });
    var Zx = gx(57091),
      Px = gx(57105),
      Ux = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var bx = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      Fx = null,
      fx = null,
      zx = null,
      kx = null,
      sx = null;

    function ax(xx) {
      const px = xx._device;
      px !== sx && (Fx?.clear(), Fx = null, fx = null, zx = null, kx = null, sx = null, sx = px), fx ??= px.createShaderModule({
        code: bx
      }), zx ??= function(xx) {
        return (0, Px.e)(xx, Ux)
      }(xx), kx ??= px.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: Zx.f.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: Zx.f.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function wx(xx, px, gx) {
      const Zx = xx._device,
        Px = Zx.createCommandEncoder();
      Nx(xx, px, Px, gx), Zx.queue.submit([Px.finish()])
    }

    function Nx(xx, px, gx, Zx) {
      if (px.mipLevelCount <= 1) return;
      const Px = xx._device,
        Ux = function(xx, px) {
          const gx = xx._device;
          ax(xx), Fx ??= new Map;
          let Zx = Fx.get(px);
          return Zx || (Zx = gx.createRenderPipeline({
            layout: gx.createPipelineLayout({
              bindGroupLayouts: [kx]
            }),
            vertex: {
              module: fx,
              entryPoint: "vs"
            },
            fragment: {
              module: fx,
              entryPoint: "fs",
              targets: [{
                format: px
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), Fx.set(px, Zx)), Zx
        }(xx, px.format),
        bx = null != Zx ? {
          dimension: "2d",
          baseArrayLayer: Zx,
          arrayLayerCount: 1
        } : {};
      for (let Fx = 1; Fx < px.mipLevelCount; Fx++) {
        const xx = px.createView({
            baseMipLevel: Fx - 1,
            mipLevelCount: 1,
            ...bx
          }),
          Zx = px.createView({
            baseMipLevel: Fx,
            mipLevelCount: 1,
            ...bx
          }),
          fx = Px.createBindGroup({
            layout: kx,
            entries: [{
              binding: 0,
              resource: xx
            }, {
              binding: 1,
              resource: zx
            }]
          }),
          sx = gx.beginRenderPass({
            colorAttachments: [{
              view: Zx,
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
        sx.setPipeline(Ux), sx.setBindGroup(0, fx), sx.draw(3), sx.end()
      }
    }
  },
  57111: (xx, px, gx) => {
    function Zx(xx, px) {
      return Math.floor(Math.log2(Math.max(xx, px))) + 1
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  57080: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      d: () => kx
    });
    var Zx = gx(57085),
      Px = gx(57091),
      Ux = gx(57096),
      bx = gx(57105),
      Fx = gx(57107),
      fx = gx(57111);

    function zx(xx, px, gx, Fx) {
      let zx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (px < 1 || gx < 1 || Fx < 1) && (0, Zx.e)(722, px, gx, Fx);
      const kx = xx._device,
        sx = zx.mipMaps ?? !0,
        ax = zx.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        wx = kx.createTexture({
          size: {
            width: px,
            height: gx,
            depthOrArrayLayers: Fx
          },
          dimension: "2d",
          format: ax,
          mipLevelCount: sx ? (0, fx.b)(px, gx) : 1,
          usage: Px.i.TEXTURE_BINDING | Px.i.COPY_DST | Px.i.RENDER_ATTACHMENT
        }),
        Nx = (0, bx.e)(xx, {
          addressModeU: zx.addressModeU ?? "repeat",
          addressModeV: zx.addressModeV ?? "repeat",
          minFilter: zx.minFilter ?? "linear",
          magFilter: zx.magFilter ?? "linear",
          mipmapFilter: sx ? "linear" : "nearest"
        }),
        lx = {
          texture: wx,
          view: wx.createView({
            dimension: "2d-array"
          }),
          sampler: Nx,
          width: px,
          height: gx,
          layers: Fx
        };
      return (0, Ux.e)(lx), lx
    }

    function kx(xx, px, gx, Px) {
      let Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (gx < 0 || gx >= px.layers || (0 | gx) !== gx) && (0, Zx.e)(723, px.layers, gx);
      const bx = Ux.invertY ?? !0,
        fx = Ux.premultiplyAlpha ?? !1;
      xx._device.queue.copyExternalImageToTexture({
        source: Px,
        flipY: bx
      }, {
        texture: px.texture,
        origin: [0, 0, gx],
        premultipliedAlpha: fx
      }, [px.width, px.height, 1]), px.texture.mipLevelCount > 1 && (0, Fx.generateMipmaps)(xx, px.texture, gx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);