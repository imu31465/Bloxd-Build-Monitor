export const id = 639;
export const ids = [639];
export const modules = {
  54994: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(54981),
      sr = tr(54999);

    function Kr(rr) {
      (0, sr.c)(rr), (0, pr.p)(rr);
      const Lr = rr._surfaces;
      for (const tr of Lr) tr._renderingContexts.length = 0, tr._ro?.disconnect(), tr._context.unconfigure();
      Lr.length = 0;
      try {
        rr._disposeManagedResources?.(), rr._disposeStorageBuffers?.()
      } finally {
        rr._device.destroy()
      }
    }
  },
  54981: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => yr,
      f: () => Zr,
      i: () => qr,
      j: () => Br,
      k: () => xr,
      m: () => vr,
      p: () => wr
    });
    var pr = tr(54943);
    var sr = "Babylon Lite v1.32.0",
      Kr = tr(54985);

    function Cr(rr) {
      return "clientWidth" in rr
    }
    var br = 1;

    function kr(rr, Lr, tr) {
      const kr = Lr.getContext("webgpu");
      kr || (0, pr.e)(54), Cr(Lr) && Lr.setAttribute("data-engine", sr);
      const Sr = tr?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        Rr = tr?.srgb ? (Nr = Sr).endsWith("-srgb") ? Nr : `${Nr}-srgb` : Sr;
      var Nr;
      const yr = tr?.alphaMode ?? "opaque";
      kr.configure({
        device: rr._device,
        format: Sr,
        alphaMode: yr,
        viewFormats: [Rr]
      });
      const qr = 1 === tr?.msaaSamples ? 1 : 4,
        Br = (0, Kr.e)({
          lbl: "swapchain",
          format: Rr,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return Br._eager = !0, {
        engine: rr,
        canvas: Lr,
        format: Rr,
        msaaSamples: qr,
        scRT: Br,
        maxDevicePixelRatio: tr?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: br++,
        _context: kr,
        _configureFormat: Sr,
        _alphaMode: yr,
        _renderingContexts: []
      }
    }

    function Sr(rr) {
      const Lr = rr._context.getCurrentTexture(),
        tr = rr.scRT;
      tr._colorTexture = Lr, tr._colorView = Lr.createView({
        format: rr.format
      }), tr._width = Lr.width, tr._height = Lr.height
    }

    function Rr(rr) {
      const Lr = rr.canvas;
      if (!Cr(Lr)) return;
      const tr = rr._w ?? Lr.clientWidth,
        pr = rr._h ?? Lr.clientHeight;
      if (!(tr > 0 && pr > 0)) return;
      const sr = Math.min(globalThis.devicePixelRatio || 1, rr.maxDevicePixelRatio);
      Nr(rr, tr * sr | 0, pr * sr | 0)
    }

    function Nr(rr, Lr, tr) {
      const pr = rr.canvas,
        sr = 0 | Lr,
        Kr = 0 | tr;
      if (sr > 0 && Kr > 0 && (sr !== pr.width || Kr !== pr.height)) {
        pr.width = sr, pr.height = Kr, rr.scRT._width = sr, rr.scRT._height = Kr;
        for (const Lr of rr._renderingContexts) Lr._resize?.()
      }
    }
    var yr = 0;

    function qr(rr, Lr) {
      return -1 !== rr._renderingContexts.indexOf(Lr)
    }

    function Br(rr, Lr) {
      return -1 === rr._renderingContexts.indexOf(Lr) && (rr._renderingContexts.push(Lr), !0)
    }
    var ar = null;
    var er = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function Zr(rr, Lr) {
      const Kr = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...ar ? ar() : {}
      });
      Kr || (0, pr.e)(47);
      const Cr = ar?.deviceFeatures?.(Kr, Lr) ?? function(rr) {
          return er.filter((Lr => rr.features.has(Lr)))
        }(Kr),
        br = await Kr.requestDevice({
          requiredFeatures: Cr,
          requiredLimits: Lr?.requiredLimits
        });
      console.log(`${sr} - WebGPU engine`);
      const Nr = !!Lr?.useHighPrecisionMatrix,
        yr = !!Lr?.useFloatingOrigin;
      if (yr && !Nr && (0, pr.e)(48), Nr) {
        const {
          allocateF64Mat4: rr
        } = await tr.e(690).then((() => tr(65587)));
        0
      }
      let qr, Br, Zr, vr;
      if (yr) {
        const [{
          wrapRenderableForFO: rr,
          lightFoVersion: Lr,
          applyLightFoOffset: pr
        }, {
          makePackMeshWorld: sr
        }] = await Promise.all([tr.e(691).then((() => tr(65590))), tr.e(692).then((() => tr(65592)))]);
        qr = rr, Br = sr, Zr = Lr, vr = pr
      }
      const wr = {
          _device: br
        },
        xr = [wr];
      return Object.assign(wr, {
        engine: wr,
        surfaces: xr,
        _surfaces: xr,
        _device: br,
        _options: Lr,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: Nr,
        useFloatingOrigin: yr,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: qr,
        _makePackMeshWorld: Br,
        _lightFoVersion: Zr,
        _applyLightFoOffset: vr
      }, kr(wr, rr, Lr)), Rr(wr), Sr(wr), wr
    }

    function vr(rr, Lr, tr) {
      Nr(rr, Lr, tr)
    }

    function wr(rr) {
      rr._animFrameId && cancelAnimationFrame(rr._animFrameId), rr._animFrameId = 0, rr._renderFn = null, rr._flushGpuRetirements?.(rr)
    }

    function xr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr.surfaces;
      if (tr !== rr.surfaces)
        for (let sr = tr.length; sr--;) tr[sr].engine !== rr && (0, pr.e)(49);
      jr(rr, Lr, tr)
    }

    function jr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr._surfaces,
        pr = 0;
      for (let Kr = tr.length; Kr--;) pr += tr[Kr]._renderingContexts.length;
      if (!pr) return rr.drawCallCount = 0, rr._flushGpuRetirements?.(rr);
      const sr = rr._device.createCommandEncoder({
        label: "frame"
      });
      rr._currentEncoder = sr, rr._currentDelta = Lr;
      try {
        rr._gpuTimerBegin?.(sr), pr = 0;
        for (let rr = 0; rr < tr.length; rr++) {
          const Lr = tr[rr];
          Lr._capturePreFrame?.(Lr), Sr(Lr);
          const sr = Lr._renderingContexts;
          for (let rr = 0; rr < sr.length; rr++) {
            const Lr = sr[rr];
            Lr._update(), pr += Lr._drawCallsPre + Lr._record()
          }
        }
        const Lr = rr._currentEncoder;
        for (let rr = 0; rr < tr.length; rr++) {
          const pr = tr[rr];
          pr._captureService?.(pr, Lr)
        }
        rr._gpuTimerEnd?.(Lr), rr._cbs[0] = Lr.finish(), rr._device.queue.submit(rr._cbs), rr._flushGpuRetirements?.(rr), rr.drawCallCount = pr, rr._gpuTimerResolve?.()
      } finally {
        rr._currentEncoder = void 0
      }
    }
  },
  54946: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      g: () => Kr,
      i: () => pr
    });
    var pr = globalThis.GPUTextureUsage,
      sr = globalThis.GPUBufferUsage,
      Kr = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  54999: (rr, Lr, tr) => {
    function pr(rr) {
      sr(rr.splice(0))
    }

    function sr(rr) {
      for (const tr of rr) try {
        tr()
      } catch (Lr) {
        console.error("GPU resource retirement failed.", Lr)
      }
    }

    function Kr(rr, Lr) {
      rr._flushGpuRetirements ??= Cr, (rr._retirements ??= []).push(Lr)
    }

    function Cr(rr) {
      const Lr = rr._retirements;
      if (!Lr) return;
      rr._retirements = null;
      const tr = rr._retiring ??= new Set;
      tr.add(Lr), queueMicrotask((() => {
        rr._device.queue.onSubmittedWorkDone().then((() => {
          tr.delete(Lr), pr(Lr)
        })).catch((() => {}))
      }))
    }

    function br(rr) {
      const Lr = rr._retirements,
        tr = rr._retiring;
      rr._retirements = null, rr._retiring = null, Lr && pr(Lr), tr?.forEach(pr)
    }
    tr.d(Lr, {
      c: () => br,
      f: () => Kr
    })
  },
  54985: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      f: () => Cr,
      i: () => br
    });
    var pr = tr(54946);

    function sr(rr) {
      const Lr = rr.size;
      return "canvas" in Lr ? Lr.canvas : Lr
    }

    function Kr(rr) {
      return {
        _descriptor: rr,
        _resolveSize: sr,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function Cr(rr, Lr) {
      if (rr._eager) return void rr._syncEager?.(Lr);
      br(rr);
      const tr = rr._descriptor,
        {
          width: Kr,
          height: Cr
        } = (rr._resolveSize ?? sr)(tr);
      rr._width = Kr, rr._height = Cr;
      const kr = Lr._device;
      tr.format && (rr._colorTexture = kr.createTexture({
        label: tr.lbl,
        size: {
          width: Kr,
          height: Cr
        },
        format: tr.format,
        sampleCount: tr.samples,
        usage: pr.i.RENDER_ATTACHMENT | pr.i.TEXTURE_BINDING | pr.i.COPY_SRC | pr.i.COPY_DST
      }), rr._colorView = rr._colorTexture.createView()), tr.dFormat && (rr._depthTexture = kr.createTexture({
        label: tr.lbl,
        size: {
          width: Kr,
          height: Cr
        },
        format: tr.dFormat,
        sampleCount: tr.samples,
        usage: pr.i.RENDER_ATTACHMENT | pr.i.TEXTURE_BINDING
      }), rr._depthView = rr._depthTexture.createView())
    }

    function br(rr) {
      if (!rr || rr._eager && !rr._disposeAttachments) return;
      const Lr = rr._colorTexture,
        tr = rr._depthTexture;
      if (rr._colorTexture = rr._depthTexture = null, rr._colorView = rr._depthView = null, rr._width = rr._height = 0, rr._disposeAttachments) rr._disposeAttachments(Lr, tr);
      else try {
        Lr?.destroy()
      } finally {
        !1 !== rr._ownsDepthTexture && tr?.destroy()
      }
    }
  },
  55013: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      e: () => sr,
      h: () => Kr
    });
    var pr = Float32Array,
      sr = Float64Array,
      Kr = Uint32Array
  },
  55017: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    var pr = 16
  },
  54943: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = null;

    function sr(rr) {
      for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), sr = 1; sr < Lr; sr++) tr[sr - 1] = arguments[sr];
      const Kr = new Error(pr?.(rr, tr) ?? `#${rr}`);
      throw Kr.lite = tr, Kr
    }
  },
  54969: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(54955);

    function sr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const tr = Lr.compare,
        sr = Lr.lodMinClamp ?? 0,
        Kr = Lr.lodMaxClamp ?? 32,
        Cr = void 0 !== tr || 0 !== sr || 32 !== Kr ? `${tr??""}:${sr}:${Kr}` : "";
      return (0, pr.e)(rr, Lr, Cr)
    }
  },
  54953: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = null;

    function sr(rr) {
      const Lr = pr ??= new WeakMap;
      Lr.set(rr, (Lr.get(rr) ?? 0) + 1)
    }

    function Kr(rr) {
      sr(rr.texture)
    }
  },
  54955: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br
    });
    var pr = null,
      sr = "nearest",
      Kr = "clamp-to-edge",
      Cr = {
        minFilter: sr,
        magFilter: sr,
        mipmapFilter: sr,
        addressModeU: Kr,
        addressModeV: Kr,
        addressModeW: Kr,
        maxAnisotropy: 1
      };

    function br(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const sr = rr._device,
        Kr = pr ??= new WeakMap;
      let br = Kr.get(sr);
      br || Kr.set(sr, br = new Map);
      let kr = tr;
      for (const pr in Cr) {
        const rr = pr;
        kr += `:${Lr[rr]??Cr[rr]}`
      }
      let Sr = br.get(kr);
      return Sr || br.set(kr, Sr = sr.createSampler(Lr)), Sr
    }
  },
  55007: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Wr,
      g: () => Or
    });
    var pr = tr(54985),
      sr = tr(54981);

    function Kr(rr, Lr) {
      Lr._passes.length = 0, rr._currentProcessedTask = Lr;
      try {
        Lr.record()
      } finally {
        rr._currentProcessedTask = null
      }
    }
    var Cr = tr(55013);

    function br(rr) {
      const Lr = rr.worldMatrixVersion;
      if (rr._viewVer === Lr) return rr._viewCache;
      const tr = rr._viewCache,
        pr = rr.worldMatrix,
        sr = rr._useFloatingOrigin,
        Kr = sr ? 0 : pr[12],
        Cr = sr ? 0 : pr[13],
        br = sr ? 0 : pr[14];
      return tr[0] = pr[0], tr[1] = pr[4], tr[2] = pr[8], tr[3] = 0, tr[4] = pr[1], tr[5] = pr[5], tr[6] = pr[9], tr[7] = 0, tr[8] = pr[2], tr[9] = pr[6], tr[10] = pr[10], tr[11] = 0, tr[12] = -(pr[0] * Kr + pr[1] * Cr + pr[2] * br), tr[13] = -(pr[4] * Kr + pr[5] * Cr + pr[6] * br), tr[14] = -(pr[8] * Kr + pr[9] * Cr + pr[10] * br), tr[15] = 1, rr._viewVer = Lr, tr
    }
    var kr = null;

    function Sr(rr) {
      return rr._projFov === rr.fov && rr._projNear === rr.nearPlane && rr._projFar === rr.farPlane || (rr._projFov = rr.fov, rr._projNear = rr.nearPlane, rr._projFar = rr.farPlane, rr._projRev = (rr._projRev ?? 0) + 1), rr.worldMatrixVersion + (rr._projRev ?? 0)
    }

    function Rr(rr, Lr) {
      const tr = Sr(rr);
      if (rr._projVer === tr && rr._projAspect === Lr) return rr._projCache;
      const pr = rr._projCache;
      return null !== kr && rr.ortho ? kr(rr, Lr, pr) : function(rr, Lr, tr, pr, sr) {
        const Kr = 1 / Math.tan(.5 * Lr),
          Cr = sr - pr;
        rr[0] = Kr / tr, rr[5] = Kr, rr[10] = -pr / Cr, rr[11] = 1, rr[14] = sr * pr / Cr
      }(pr, rr.fov, Lr, rr.nearPlane, rr.farPlane), rr._projVer = tr, rr._projAspect = Lr, pr
    }
    var Nr = tr(54946);

    function yr(rr, Lr, tr) {
      return rr._device.createBuffer({
        label: tr,
        size: (pr = Lr, sr = 16, Math.ceil(pr / sr) * sr),
        usage: Nr.d.UNIFORM | Nr.d.COPY_DST
      });
      var pr, sr
    }
    var qr = tr(54999),
      Br = null;

    function ar(rr) {
      const Lr = rr._device,
        tr = Br ??= new WeakMap;
      let pr = tr.get(Lr);
      return pr || (pr = Lr.createBindGroupLayout({
        label: "Se",
        entries: [{
          binding: 0,
          visibility: Nr.g.VERTEX | Nr.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: Nr.g.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), tr.set(Lr, pr)), pr
    }

    function er(rr, Lr, tr) {
      const pr = rr._device,
        sr = yr(rr, Lr.byteLength, tr);
      try {
        pr.queue.writeBuffer(sr, 0, Lr.buffer, Lr.byteOffset, Lr.byteLength)
      } catch (Kr) {
        throw sr.destroy(), Kr
      }
      return sr
    }
    var Zr = tr(55017),
      vr = new Cr.h(1),
      wr = new Cr.b(vr.buffer);

    function xr(rr) {
      let Lr = 0;
      for (const tr of rr) Lr += tr._lightVersion ?? 0;
      return Lr
    }

    function jr(rr, Lr) {
      rr.fill(0);
      let tr = 0;
      for (const pr of Lr) {
        if (tr >= Zr.b) break;
        pr._writeLightUbo && (pr._writeLightUbo(rr, 4 + 16 * tr), tr++)
      }
      vr[0] = tr, rr[0] = wr[0]
    }

    function gr(rr, Lr) {
      let tr = Lr._lightGpuState;
      const pr = 16 + 16 * Zr.b * 4;
      if (tr && tr._byteSize === pr) return tr;
      const sr = !tr;
      tr?._buffer.destroy();
      const Kr = new Cr.b(pr / 4);
      return jr(Kr, Lr.lights), rr._applyLightFoOffset?.(Kr, Lr), tr = {
        _buffer: er(rr, Kr),
        _scratch: Kr,
        L_: xr(Lr.lights) + (rr._lightFoVersion?.(Lr) ?? 0),
        _listVersion: Lr._lightListVersion ?? 0,
        _lightCount: Lr.lights.length,
        _byteSize: pr
      }, Lr._lightGpuState = tr, sr && Lr._disposables.push((() => {
        Lr._lightGpuState?._buffer.destroy(), Lr._lightGpuState = void 0
      })), tr
    }

    function cr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const sr = Lr;
      if (0 === pr && 16 === sr.length) return void rr.set(sr, tr);
      const Kr = pr,
        Cr = tr;
      rr[Cr + 0] = sr[Kr + 0], rr[Cr + 1] = sr[Kr + 1], rr[Cr + 2] = sr[Kr + 2], rr[Cr + 3] = sr[Kr + 3], rr[Cr + 4] = sr[Kr + 4], rr[Cr + 5] = sr[Kr + 5], rr[Cr + 6] = sr[Kr + 6], rr[Cr + 7] = sr[Kr + 7], rr[Cr + 8] = sr[Kr + 8], rr[Cr + 9] = sr[Kr + 9], rr[Cr + 10] = sr[Kr + 10], rr[Cr + 11] = sr[Kr + 11], rr[Cr + 12] = sr[Kr + 12], rr[Cr + 13] = sr[Kr + 13], rr[Cr + 14] = sr[Kr + 14], rr[Cr + 15] = sr[Kr + 15]
    }

    function lr(rr, Lr, tr, pr, sr) {
      rr.fill(0);
      const Kr = function(rr, Lr) {
          const tr = Sr(rr);
          if (rr._vpVer === tr && rr._vpAspect === Lr) return rr._vpCache;
          const pr = rr._vpCache;
          return function(rr, Lr, tr, pr, sr, Kr) {
            const Cr = tr[pr],
              br = tr[pr + 1],
              kr = tr[pr + 2],
              Sr = tr[pr + 3],
              Rr = tr[pr + 4],
              Nr = tr[pr + 5],
              yr = tr[pr + 6],
              qr = tr[pr + 7],
              Br = tr[pr + 8],
              ar = tr[pr + 9],
              er = tr[pr + 10],
              Zr = tr[pr + 11],
              vr = tr[pr + 12],
              wr = tr[pr + 13],
              xr = tr[pr + 14],
              jr = tr[pr + 15];
            let gr = sr[Kr],
              cr = sr[Kr + 1],
              lr = sr[Kr + 2],
              fr = sr[Kr + 3];
            rr[Lr] = Cr * gr + Rr * cr + Br * lr + vr * fr, rr[Lr + 1] = br * gr + Nr * cr + ar * lr + wr * fr, rr[Lr + 2] = kr * gr + yr * cr + er * lr + xr * fr, rr[Lr + 3] = Sr * gr + qr * cr + Zr * lr + jr * fr, gr = sr[Kr + 4], cr = sr[Kr + 5], lr = sr[Kr + 6], fr = sr[Kr + 7], rr[Lr + 4] = Cr * gr + Rr * cr + Br * lr + vr * fr, rr[Lr + 5] = br * gr + Nr * cr + ar * lr + wr * fr, rr[Lr + 6] = kr * gr + yr * cr + er * lr + xr * fr, rr[Lr + 7] = Sr * gr + qr * cr + Zr * lr + jr * fr, gr = sr[Kr + 8], cr = sr[Kr + 9], lr = sr[Kr + 10], fr = sr[Kr + 11], rr[Lr + 8] = Cr * gr + Rr * cr + Br * lr + vr * fr, rr[Lr + 9] = br * gr + Nr * cr + ar * lr + wr * fr, rr[Lr + 10] = kr * gr + yr * cr + er * lr + xr * fr, rr[Lr + 11] = Sr * gr + qr * cr + Zr * lr + jr * fr, gr = sr[Kr + 12], cr = sr[Kr + 13], lr = sr[Kr + 14], fr = sr[Kr + 15], rr[Lr + 12] = Cr * gr + Rr * cr + Br * lr + vr * fr, rr[Lr + 13] = br * gr + Nr * cr + ar * lr + wr * fr, rr[Lr + 14] = kr * gr + yr * cr + er * lr + xr * fr, rr[Lr + 15] = Sr * gr + qr * cr + Zr * lr + jr * fr
          }(pr, 0, Rr(rr, Lr), 0, br(rr), 0), rr._vpVer = tr, rr._vpAspect = Lr, pr
        }(pr, sr),
        Cr = br(pr),
        kr = pr.worldMatrix;
      cr(rr, Kr, 0), cr(rr, Cr, 16), Lr.useFloatingOrigin ? (rr[32] = 0, rr[33] = 0, rr[34] = 0) : (rr[32] = kr[12], rr[33] = kr[13], rr[34] = kr[14]), rr[87] = Lr.canvas.width;
      const Nr = tr.imageProcessing;
      rr[76] = Nr.exposure, rr[77] = Nr.contrast, rr[78] = tr._envTextures?.lodGenerationScale ?? .8, rr[79] = +Nr.toneMappingEnabled, rr[37] = Lr.canvas.height
    }

    function fr(rr, Lr) {
      return {
        _renderables: rr,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: Lr
      }
    }

    function ur(rr, Lr, tr) {
      rr.clr ??= !0;
      const sr = rr.rt._descriptor,
        Kr = rr.depth?._descriptor,
        kr = {
          _colorFormat: sr.format,
          _depthStencilFormat: Kr?.dFormat ?? sr.dFormat,
          _depthCompare: sr.depthCompare ?? Kr?.depthCompare,
          _sampleCount: sr.samples
        },
        Rr = {
          loadOp: "clear",
          storeOp: "store"
        },
        Nr = {
          ...fr([], -1),
          name: rr.name,
          _config: rr,
          _ownsTargets: !rr.sharedRt,
          engine: Lr,
          Se: tr,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [Rr]
          },
          _colorAttachment: Rr,
          _sceneUBO: yr(Lr, 368),
          _suData: new Cr.b(92),
          _sceneUboCacheKey: [],
          _targetSignature: kr,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (Nr._disposed) throw new Error("RenderTask has been disposed.");
            Nr._recordExplicit ? Nr._recordExplicit(Nr, !0) : Yr(Nr, !1 !== rr.autoMirror ? tr._renderables.slice() : Nr._renderables, !0)
          },
          execute: () => function(rr, Lr, tr) {
            if (!1 === rr.enabled) return 0;
            const pr = rr.Se;
            ! function(rr, Lr, tr) {
              const pr = rr.Se;
              !1 !== rr._config.autoMirror && rr._lastVersion !== pr._renderableVersion && Yr(rr, pr._renderables.slice());
              ir(rr, Lr);
              const sr = rr._updateContext,
                Kr = rr._config.cam ?? pr.camera;
              tr._colorFormat && (rr._config._skipClusteredLights || pr._clusteredLightUpdater?.(Kr, sr.targetWidth, sr.targetHeight), function(rr, Lr) {
                const tr = gr(rr, Lr),
                  pr = xr(Lr.lights) + (rr._lightFoVersion?.(Lr) ?? 0),
                  sr = Lr._lightListVersion ?? 0;
                pr === tr.L_ && sr === tr._listVersion && Lr.lights.length === tr._lightCount || (tr.L_ = pr, tr._listVersion = sr, tr._lightCount = Lr.lights.length, jr(tr._scratch, Lr.lights), rr._applyLightFoOffset?.(tr._scratch, Lr), rr._device.queue.writeBuffer(tr._buffer, 0, tr._scratch)), tr._buffer
              }(Lr, pr));
              (function(rr, Lr, tr, pr) {
                if (!pr) return;
                const sr = pr.viewport,
                  Kr = rr._config.rt,
                  Cr = (rr._config.cs ? Lr.canvas.width / Lr.canvas.height : Kr._width / Kr._height) * (sr ? sr.width / sr.height : 1),
                  br = tr.fog,
                  kr = tr.imageProcessing,
                  Rr = Sr(pr),
                  Nr = tr._envTextures,
                  yr = rr._sceneUboCacheKey;
                if (yr[0] === pr && yr[1] === br && yr[2] === Rr && yr[3] === Cr && yr[4] === kr.exposure && yr[5] === kr.contrast && yr[6] === Nr) return;
                yr[0] = pr, yr[1] = br, yr[2] = Rr, yr[3] = Cr, yr[4] = kr.exposure, yr[5] = kr.contrast, yr[6] = Nr;
                const qr = rr._suData;
                lr(qr, Lr, tr, pr, Cr);
                const Br = tr._sceneUboContributors;
                if (Br)
                  for (const Sr of Br) Sr(qr, tr);
                Lr._device.queue.writeBuffer(rr._sceneUBO, 0, qr)
              })(rr, Lr, pr, Kr), sr.Trr = Kr, rr._batchState?._reset(), nr(rr._opaqueBindings, sr), nr(rr._directBindings, sr), nr(rr._transparentBindings, sr), rr._batchState?._flush(Lr),
                function(rr, Lr) {
                  const tr = rr._transparentBindings;
                  if (tr.length <= 1 || !Lr) return;
                  const pr = br(Lr);
                  for (const sr of tr) {
                    const rr = sr.renderable._worldCenter;
                    sr._sortDistance = rr ? rr[0] * pr[2] + rr[1] * pr[6] + rr[2] * pr[10] + pr[14] : 0
                  }
                  tr.sort(Hr)
                }(rr, Kr)
            }(rr, Lr, tr);
            const sr = rr._colorAttachment,
              Kr = rr._config;
            Kr.rt._colorView && (Kr.rt === pr.surface.scRT && (sr.view = Kr.rt._colorView), sr.resolveTarget = Kr.rst?._colorView ?? void 0, sr.clearValue = Kr.clrColor ?? pr.clearColor, sr.loadOp = Kr.clr ? "clear" : "load");
            if (rr._executeWithTransmission) return rr._executeWithTransmission(tr._sampleCount);
            const Cr = Lr._currentEncoder.beginRenderPass(rr._renderPassDescriptor),
              kr = Fr(rr, Cr);
            return Cr.end(), kr
          }(Nr, Lr, kr),
          dispose() {
            if (Nr._disposed) return;
            Nr._disposed = !0;
            const Lr = Nr._pendingMeshes;
            Lr && (Lr.length = 0);
            for (const rr of Nr._renderables) Nr._retireRenderable?.(Nr.engine, rr);
            Nr._passes.length = Nr._opaqueBindings.length = Nr._directBindings.length = 0, Nr._transparentBindings.length = Nr._renderables.length = Nr._ob.length = 0, Nr._ownsTargets && ((0, pr.i)(rr.rt), (0, pr.i)(rr.rst)), rr.depth?._eager || (0, pr.i)(rr.depth);
            const tr = Nr._sceneUBO;
            (0, qr.f)(Nr.engine, (() => tr.destroy())), Nr._batchState?._release(Nr.engine), Nr._batchState = void 0
          }
        };
      return Nr
    }

    function Hr(rr, Lr) {
      return Lr._sortDistance - rr._sortDistance || rr.renderable.order - Lr.renderable.order
    }

    function Er(rr, Lr) {
      return rr.renderable.order - Lr.renderable.order
    }

    function Yr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr._renderables,
        tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Kr = arguments.length > 4 ? arguments[4] : void 0;
      const Cr = rr._config,
        br = Cr.rt,
        kr = rr._batchState,
        Sr = fr(Lr, rr.Se._renderableVersion);
      if (tr) {
        const Lr = (Lr, tr) => {
          Lr && (tr || rr._ownsTargets || Lr._eager) && (0, pr.f)(Lr, rr.engine)
        };
        Lr(br), br._descriptor.samples > 1 && Lr(Cr.rst), Lr(Cr.depth, !0)
      }
      const {
        _opaqueBindings: Rr,
        _directBindings: Nr,
        _transparentBindings: yr
      } = Sr;
      try {
        for (const tr of Lr) {
          const Lr = tr.bind(rr.engine, rr._targetSignature);
          Sr._batchState = rr._targetSignature._collectBatches?.(Sr._batchState, Lr), tr.isTransparent || tr._transmissive ? yr.push(Lr) : tr._direct ? Nr.push(Lr) : Rr.push(Lr)
        }
        Rr.sort(Er), Nr.sort(Er), tr && ir(rr, rr.engine, !1)
      } catch (qr) {
        throw Sr._batchState?._release(void 0, Kr ?? [kr]), qr
      }
      return tr && (! function(rr, Lr) {
        const tr = rr._config,
          pr = rr._colorAttachment;
        pr.view = Lr._colorView, rr._renderPassDescriptor.colorAttachments = Lr._colorView ? [pr] : [];
        const sr = tr.depth ?? Lr,
          Kr = sr._depthView;
        let Cr;
        if (Kr) {
          const rr = sr._descriptor,
            Lr = (tr.depth ? sr._eager : !1 === tr.depthClear) ? "load" : "clear";
          Cr = {
            view: Kr,
            depthClearValue: rr.depthClearValue ?? 0,
            depthLoadOp: Lr,
            depthStoreOp: "store"
          }, rr.dFormat?.includes("stencil") && (Cr.stencilClearValue = 0, Cr.stencilLoadOp = Lr, Cr.stencilStoreOp = "store")
        }
        rr._renderPassDescriptor.depthStencilAttachment = Cr
      }(rr, br), rr._updateContext.targetWidth = br._width, rr._updateContext.targetHeight = br._height), sr && (Object.assign(rr, Sr), kr?._release(rr.engine, [Sr._batchState])), Sr
    }

    function Fr(rr, Lr) {
      const tr = rr.engine,
        pr = rr._config,
        Kr = pr.rt,
        Cr = rr.Se,
        br = rr._opaqueBindings,
        kr = rr._ob,
        Sr = rr._sceneBG;
      if (function(rr, Lr, tr, pr) {
          const sr = Lr?.viewport;
          if (!sr) return;
          const Kr = Math.floor(sr.x * tr),
            Cr = Math.floor((1 - sr.y - sr.height) * pr),
            br = Math.ceil((sr.x + sr.width) * tr) - Kr,
            kr = Math.ceil((1 - sr.y) * pr) - Cr;
          rr.setViewport(Kr, Cr, br, kr, 0, 1), rr.setScissorRect(Kr, Cr, br, kr)
        }(Lr, pr.cam ?? Cr.camera, Kr._width, Kr._height), Lr.setBindGroup(0, Sr), rr._lastVis !== sr.d || !kr.length) {
        const Lr = Kr._descriptor,
          pr = tr._device.createRenderBundleEncoder({
            colorFormats: Lr.format ? [Lr.format] : [],
            depthStencilFormat: rr._targetSignature._depthStencilFormat,
            sampleCount: Lr.samples
          });
        pr.setBindGroup(0, Sr), Dr(pr, br, tr), kr[0] = pr.finish(), rr._lastVis = sr.d
      }
      let Rr = br.length;
      return Lr.executeBundles(kr), Lr.setBindGroup(0, Sr), Rr += Dr(Lr, rr._directBindings, tr), Rr += Dr(Lr, rr._transparentBindings, tr), Rr
    }

    function ir(rr, Lr) {
      let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const pr = gr(Lr, rr.Se)._buffer;
      if (pr === rr._lightsUBO) return;
      const sr = Lr._device.createBindGroup({
        layout: ar(Lr),
        entries: [{
          binding: 0,
          resource: {
            buffer: rr._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: pr
          }
        }]
      });
      rr._lightsUBO = pr, rr._sceneBG = sr, tr && (rr._ob = [])
    }

    function nr(rr, Lr) {
      for (const tr of rr) tr.update?.(Lr)
    }

    function Dr(rr, Lr, tr) {
      let pr = null,
        sr = 0;
      for (const Kr of Lr) {
        const Lr = Kr.renderable.mesh;
        Lr && !1 === Lr.visible || (Kr.pipeline !== pr && (rr.setPipeline(Kr.pipeline), pr = Kr.pipeline), sr += Kr.draw(rr, tr))
      }
      return sr
    }

    function Tr(rr) {
      const Lr = rr._materialSwapQueue;
      if (!Lr[0] || rr._runtimeBuilds?.w) return;
      let pr, sr, Kr;
      const Cr = rr._renderables;
      for (const tr of Lr) {
        const Lr = tr.material;
        if (!Lr) continue;
        const br = tr._runtimeThinBuild;
        if (br) {
          sr = br(rr, tr, sr);
          continue
        }
        const kr = rr._groups.get(Lr._buildGroup),
          Sr = kr?.r;
        if (!Sr) {
          (Kr ??= []).push(tr);
          continue
        }
        if (kr._w?.(tr)) {
          (Kr ??= []).push([tr, Lr]);
          continue
        }
        const Rr = rr._meshDisposables.get(tr);
        Rr && (rr._meshDisposables.delete(tr), (0, qr.f)(rr.surface.engine, (() => Rr.forEach((rr => rr())))));
        const Nr = kr.o;
        let yr;
        for (let rr = Cr.length; rr--;) Cr[rr].mesh === tr && (yr = Cr.splice(rr, 1)[0]);
        Lr._csmGen = -~Lr._csmGen;
        const Br = Sr(rr, tr);
        if (Nr) {
          const rr = Nr.indexOf(yr);
          rr < 0 ? Nr.push(Br) : Nr[rr] = Br
        }
        pr = Cr.push(Br)
      }
      if (pr && (Cr.sort(((rr, Lr) => rr.order - Lr.order)), rr._renderableVersion++, rr._materialEpoch++), Lr.length = 0, !Kr) return sr;
      const br = Kr;
      return tr.e(696).then((() => tr(65609))).then((Lr => {
        let {
          C: tr
        } = Lr;
        return tr(rr, br, sr)
      }), (Lr => {
        const tr = rr._runtimeBuilds;
        tr ? tr._x(Lr) : console.error(Lr)
      }))
    }
    var Jr = null;

    function Wr(rr, Lr) {
      const tr = rr.engine,
        sr = {
          _kind: "Se",
          surface: rr,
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
            tr.useFloatingOrigin && sr.camera && !sr.camera._useFloatingOrigin && (sr.camera._useFloatingOrigin = !0, sr.camera._viewVer = -1, sr.camera._vpVer = -1);
            const rr = sr.fixedDeltaMs > 0 ? sr.fixedDeltaMs : tr._currentDelta,
              Lr = tr._currentEncoder;
            let pr = 0;
            for (const tr of sr._beforeRender) tr(rr);
            sr._materialSwapQueue.length && Tr(sr);
            for (const Kr of sr._prePasses) pr += Kr.execute(Lr, tr);
            for (const Kr of sr._uniformUpdaters) Kr.update(tr);
            sr._drawCallsPre = pr
          },
          _record: () => sr._frameGraph.execute(),
          _resize() {
            sr._frameGraph.build()
          }
        },
        Cr = function() {
          const rr = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let Lr = 0; Lr < rr._tasks.length; Lr++) Kr(rr, rr._tasks[Lr]);
              for (const Lr of rr._tasks)
                for (const rr of Lr._passes) rr._initialize()
            },
            execute() {
              let Lr = 0;
              for (const tr of rr._tasks)
                if (!1 !== tr.executionEnabled)
                  if (tr.execute) Lr += tr.execute();
                  else
                    for (const rr of tr._passes) Lr += rr._execute();
              return Lr
            },
            dispose() {
              for (const Lr of rr._tasks) Lr.dispose();
              rr._tasks.length = 0, rr._currentProcessedTask = null
            }
          };
          return rr
        }();
      if (sr._frameGraph = Cr, !1 !== Lr?.defaultRenderTask) {
        const Lr = rr.msaaSamples > 1,
          Kr = Lr ? (0, pr.e)({
            lbl: "scene-color",
            format: rr.format,
            dFormat: "depth24plus-stencil8",
            samples: rr.msaaSamples,
            size: rr
          }) : rr.scRT,
          br = Lr ? void 0 : (0, pr.e)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: rr
          });
        ! function(rr, Lr) {
          rr._tasks.push(Lr)
        }(Cr, ur({
          name: "Se",
          rt: Kr,
          rst: Lr ? rr.scRT : void 0,
          depth: br
        }, tr, sr))
      }
      return sr._disposables.push((() => Cr.dispose())), sr
    }
    async function Pr(rr) {
      const Lr = rr;
      for (Lr._built || (Lr._materialSwapQueue.length = 0); Lr._deferredBuilders.length;) {
        const rr = Lr._deferredBuilders.splice(0);
        await Promise.all(rr.map((rr => rr())))
      }
      await Tr(Lr), Jr?.get(Lr)?.() || (Lr._runtimeBuilds?._e(), Lr._renderableVersion++, Lr._built = !0), await (Lr._rebuildHook?.(Lr))
    }
    var or = null;
    async function Or(rr) {
      const Lr = rr,
        pr = Lr.surface;
      (0, sr.i)(pr, Lr) || (await Pr(rr), Lr._renderables.sort(Ar), await Promise.all(Lr._frameGraph._tasks.map((rr => rr._preload?.()))), or && await or(Lr), Lr._frameGraph.build(), pr._renderingContexts[0] && (await tr.e(694).then((() => tr(65601)))).configureSwapchainOverlayScene(pr, Lr), Jr?.get(Lr)?.() || (0, sr.j)(pr, Lr))
    }
    var Ar = (rr, Lr) => rr.order - Lr.order
  },
  54977: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr,
      d: () => Rr
    });
    var pr = tr(54943),
      sr = tr(54946),
      Kr = tr(54953),
      Cr = tr(54955),
      br = tr(54959),
      kr = tr(54962);

    function Sr(rr, Lr, tr) {
      let br = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (Lr < 1 || tr < 1) && (0, pr.e)(676, Lr, tr);
      const Sr = rr._device,
        Rr = br.mipMaps ?? !1,
        Nr = br.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        yr = Rr ? (0, kr.c)(Lr, tr) : 1,
        qr = Sr.createTexture({
          size: {
            width: Lr,
            height: tr
          },
          format: Nr,
          mipLevelCount: yr,
          usage: sr.i.TEXTURE_BINDING | sr.i.COPY_DST | sr.i.RENDER_ATTACHMENT
        }),
        Br = {
          addressModeU: br.addressModeU ?? "clamp-to-edge",
          addressModeV: br.addressModeV ?? "clamp-to-edge",
          minFilter: br.minFilter ?? "linear",
          magFilter: br.magFilter ?? "linear",
          mipmapFilter: Rr ? "linear" : "nearest"
        },
        ar = (0, Cr.e)(rr, Br),
        er = {
          texture: qr,
          view: qr.createView(),
          sampler: ar,
          width: Lr,
          height: tr
        };
      return (0, Kr.e)(er), rr._dlr && rr._dlr.t(er, {
        kind: "dynamic",
        width: Lr,
        height: tr,
        format: Nr,
        levels: yr,
        samplerDesc: Br,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), er
    }

    function Rr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const sr = pr.invertY ?? !0,
        Kr = pr.premultiplyAlpha ?? !1;
      rr._device.queue.copyExternalImageToTexture({
        source: tr,
        flipY: sr
      }, {
        texture: Lr.texture,
        premultipliedAlpha: Kr
      }, [Lr.width, Lr.height]);
      const Cr = Lr._recoverySource;
      Cr && "dynamic" === Cr.kind && (Cr.source = tr, Cr.flipY = sr, Cr.premultipliedAlpha = Kr), Lr.texture.mipLevelCount > 1 && (0, br.generateMipmaps)(rr, Lr.texture)
    }
  },
  54973: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr
    });
    var pr = tr(54943),
      sr = tr(54946),
      Kr = tr(54953),
      Cr = tr(54955),
      br = tr(54962);
    async function kr(rr, Lr) {
      let kr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [Sr, Rr] = function(rr) {
        const Lr = rr,
          tr = [
            [Lr.displayWidth, Lr.displayHeight],
            [Lr.videoWidth, Lr.videoHeight],
            [Lr.naturalWidth, Lr.naturalHeight],
            [Lr.width, Lr.height]
          ];
        for (const [pr, sr] of tr)
          if (void 0 !== pr && void 0 !== sr && Number.isInteger(pr) && Number.isInteger(sr) && pr > 0 && sr > 0) return [pr, sr];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(Lr), [Nr, yr] = function(rr, Lr, tr) {
        if (void 0 === tr) return [rr, Lr];
        if (!Number.isInteger(tr) || tr < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${tr})`);
        if (Math.max(rr, Lr) <= tr) return [rr, Lr];
        const pr = tr / Math.max(rr, Lr);
        return rr >= Lr ? [tr, Math.max(1, Math.round(Lr * pr))] : [Math.max(1, Math.round(rr * pr)), tr]
      }(Sr, Rr, kr.maxDimension), qr = kr.mipMaps ?? !0, Br = kr.premultiplyAlpha ?? !1;
      let ar = Lr,
        er = null;
      const Zr = {
        texture: null
      };
      try {
        Nr === Sr && yr === Rr || (er = await createImageBitmap(Lr, {
          resizeWidth: Nr,
          resizeHeight: yr,
          resizeQuality: "high",
          premultiplyAlpha: Br ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), ar = er);
        const vr = rr._device,
          wr = kr.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          xr = qr ? (0, br.c)(Nr, yr) : 1,
          jr = xr > 1 ? (await Promise.resolve().then((() => tr(54959)))).generateMipmaps : null,
          gr = {
            addressModeU: kr.addressModeU ?? "repeat",
            addressModeV: kr.addressModeV ?? "repeat",
            minFilter: kr.minFilter ?? "linear",
            magFilter: kr.magFilter ?? "linear",
            mipmapFilter: qr ? "linear" : "nearest"
          };
        gr.maxAnisotropy = "linear" === gr.minFilter && "linear" === gr.magFilter && "linear" === gr.mipmapFilter ? 4 : 1;
        const cr = kr.invertY ?? !0,
          lr = async Lr => {
            let tr;
            vr.pushErrorScope("validation"), vr.pushErrorScope("out-of-memory");
            let Kr = null;
            try {
              const tr = Zr.texture = vr.createTexture({
                size: {
                  width: Nr,
                  height: yr
                },
                format: wr,
                mipLevelCount: xr,
                usage: sr.i.TEXTURE_BINDING | sr.i.COPY_DST | sr.i.RENDER_ATTACHMENT
              });
              vr.queue.copyExternalImageToTexture({
                source: Lr,
                flipY: cr
              }, {
                texture: tr,
                premultipliedAlpha: Br
              }, {
                width: Nr,
                height: yr
              }), jr && jr(rr, tr), Kr = (0, Cr.e)(rr, gr)
            } catch (qr) {
              tr = qr
            }
            const [br, kr] = await Promise.all([vr.popErrorScope(), vr.popErrorScope()]);
            if (tr) throw tr;
            const Sr = kr ?? br;
            if (Sr) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${Sr.message}`, {
              cause: Sr
            });
            const Rr = Zr.texture;
            return Rr && Kr || (0, pr.e)(677), {
              texture: Rr,
              view: Rr.createView(),
              sampler: Kr,
              width: Nr,
              height: yr
            }
          }, fr = await (rr._dlr?.x(ar, Nr, yr, wr, xr, gr, cr, Br, lr)) ?? await lr(ar);
        return (0, Kr.e)(fr), fr
      } catch (vr) {
        throw Zr.texture?.destroy(), vr
      } finally {
        er?.close()
      }
    }
  },
  54959: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      generateMipmaps: () => qr,
      recordMipmaps: () => Br
    });
    var pr = tr(54946),
      sr = tr(54955),
      Kr = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var Cr = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      br = null,
      kr = null,
      Sr = null,
      Rr = null,
      Nr = null;

    function yr(rr) {
      const Lr = rr._device;
      Lr !== Nr && (br?.clear(), br = null, kr = null, Sr = null, Rr = null, Nr = null, Nr = Lr), kr ??= Lr.createShaderModule({
        code: Cr
      }), Sr ??= function(rr) {
        return (0, sr.e)(rr, Kr)
      }(rr), Rr ??= Lr.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: pr.g.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: pr.g.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function qr(rr, Lr, tr) {
      const pr = rr._device,
        sr = pr.createCommandEncoder();
      Br(rr, Lr, sr, tr), pr.queue.submit([sr.finish()])
    }

    function Br(rr, Lr, tr, pr) {
      if (Lr.mipLevelCount <= 1) return;
      const sr = rr._device,
        Kr = function(rr, Lr) {
          const tr = rr._device;
          yr(rr), br ??= new Map;
          let pr = br.get(Lr);
          return pr || (pr = tr.createRenderPipeline({
            layout: tr.createPipelineLayout({
              bindGroupLayouts: [Rr]
            }),
            vertex: {
              module: kr,
              entryPoint: "vs"
            },
            fragment: {
              module: kr,
              entryPoint: "fs",
              targets: [{
                format: Lr
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), br.set(Lr, pr)), pr
        }(rr, Lr.format),
        Cr = null != pr ? {
          dimension: "2d",
          baseArrayLayer: pr,
          arrayLayerCount: 1
        } : {};
      for (let br = 1; br < Lr.mipLevelCount; br++) {
        const rr = Lr.createView({
            baseMipLevel: br - 1,
            mipLevelCount: 1,
            ...Cr
          }),
          pr = Lr.createView({
            baseMipLevel: br,
            mipLevelCount: 1,
            ...Cr
          }),
          kr = sr.createBindGroup({
            layout: Rr,
            entries: [{
              binding: 0,
              resource: rr
            }, {
              binding: 1,
              resource: Sr
            }]
          }),
          Nr = tr.beginRenderPass({
            colorAttachments: [{
              view: pr,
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
        Nr.setPipeline(Kr), Nr.setBindGroup(0, kr), Nr.draw(3), Nr.end()
      }
    }
  },
  54962: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return Math.floor(Math.log2(Math.max(rr, Lr))) + 1
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  54940: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr,
      h: () => Rr
    });
    var pr = tr(54943),
      sr = tr(54946),
      Kr = tr(54953),
      Cr = tr(54955),
      br = tr(54959),
      kr = tr(54962);

    function Sr(rr, Lr, tr, br) {
      let Sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (Lr < 1 || tr < 1 || br < 1) && (0, pr.e)(722, Lr, tr, br);
      const Rr = rr._device,
        Nr = Sr.mipMaps ?? !0,
        yr = Sr.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        qr = Rr.createTexture({
          size: {
            width: Lr,
            height: tr,
            depthOrArrayLayers: br
          },
          dimension: "2d",
          format: yr,
          mipLevelCount: Nr ? (0, kr.c)(Lr, tr) : 1,
          usage: sr.i.TEXTURE_BINDING | sr.i.COPY_DST | sr.i.RENDER_ATTACHMENT
        }),
        Br = (0, Cr.e)(rr, {
          addressModeU: Sr.addressModeU ?? "repeat",
          addressModeV: Sr.addressModeV ?? "repeat",
          minFilter: Sr.minFilter ?? "linear",
          magFilter: Sr.magFilter ?? "linear",
          mipmapFilter: Nr ? "linear" : "nearest"
        }),
        ar = {
          texture: qr,
          view: qr.createView({
            dimension: "2d-array"
          }),
          sampler: Br,
          width: Lr,
          height: tr,
          layers: br
        };
      return (0, Kr.e)(ar), ar
    }

    function Rr(rr, Lr, tr, sr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (tr < 0 || tr >= Lr.layers || (0 | tr) !== tr) && (0, pr.e)(723, Lr.layers, tr);
      const Cr = Kr.invertY ?? !0,
        kr = Kr.premultiplyAlpha ?? !1;
      rr._device.queue.copyExternalImageToTexture({
        source: sr,
        flipY: Cr
      }, {
        texture: Lr.texture,
        origin: [0, 0, tr],
        premultipliedAlpha: kr
      }, [Lr.width, Lr.height, 1]), Lr.texture.mipLevelCount > 1 && (0, br.generateMipmaps)(rr, Lr.texture, tr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);