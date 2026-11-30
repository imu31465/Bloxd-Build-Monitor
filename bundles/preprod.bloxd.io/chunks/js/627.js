export const id = 627;
export const ids = [627];
export const modules = {
  54568: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(54556),
      aC = lC(54572);

    function PC(CC) {
      (0, aC.c)(CC), (0, oC.t)(CC);
      const DC = CC._surfaces;
      for (const lC of DC) lC._renderingContexts.length = 0, lC._ro?.disconnect(), lC._context.unconfigure();
      DC.length = 0;
      try {
        CC._disposeManagedResources?.(), CC._disposeStorageBuffers?.()
      } finally {
        CC._device.destroy()
      }
    }
  },
  54556: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => hC,
      f: () => iC,
      g: () => kC,
      i: () => QC,
      l: () => EC,
      p: () => XC,
      t: () => RC
    });
    var oC = lC(54510);
    var aC = "Babylon Lite v1.32.0",
      PC = lC(54560);

    function AC(CC) {
      return "clientWidth" in CC
    }
    var KC = 1;

    function LC(CC, DC, lC) {
      const LC = DC.getContext("webgpu");
      LC || (0, oC.c)(54), AC(DC) && DC.setAttribute("data-engine", aC);
      const vC = lC?.format ?? navigator.gpu.getPreferredCanvasFormat(),
        bC = lC?.srgb ? (cC = vC).endsWith("-srgb") ? cC : `${cC}-srgb` : vC;
      var cC;
      const hC = lC?.alphaMode ?? "opaque";
      LC.configure({
        device: CC._device,
        format: vC,
        alphaMode: hC,
        viewFormats: [bC]
      });
      const kC = 1 === lC?.msaaSamples ? 1 : 4,
        QC = (0, PC.b)({
          lbl: "swapchain",
          format: bC,
          samples: 1,
          size: {
            width: 0,
            height: 0
          }
        });
      return QC._eager = !0, {
        engine: CC,
        canvas: DC,
        format: bC,
        msaaSamples: kC,
        scRT: QC,
        maxDevicePixelRatio: lC?.maxDevicePixelRatio ?? 1 / 0,
        _uniqueId: KC++,
        _context: LC,
        _configureFormat: vC,
        _alphaMode: hC,
        _renderingContexts: []
      }
    }

    function vC(CC) {
      const DC = CC._context.getCurrentTexture(),
        lC = CC.scRT;
      lC._colorTexture = DC, lC._colorView = DC.createView({
        format: CC.format
      }), lC._width = DC.width, lC._height = DC.height
    }

    function bC(CC) {
      const DC = CC.canvas;
      if (!AC(DC)) return;
      const lC = CC._w ?? DC.clientWidth,
        oC = CC._h ?? DC.clientHeight;
      if (!(lC > 0 && oC > 0)) return;
      const aC = Math.min(globalThis.devicePixelRatio || 1, CC.maxDevicePixelRatio);
      cC(CC, lC * aC | 0, oC * aC | 0)
    }

    function cC(CC, DC, lC) {
      const oC = CC.canvas,
        aC = 0 | DC,
        PC = 0 | lC;
      if (aC > 0 && PC > 0 && (aC !== oC.width || PC !== oC.height)) {
        oC.width = aC, oC.height = PC, CC.scRT._width = aC, CC.scRT._height = PC;
        for (const DC of CC._renderingContexts) DC._resize?.()
      }
    }
    var hC = 0;

    function kC(CC, DC) {
      return -1 !== CC._renderingContexts.indexOf(DC)
    }

    function QC(CC, DC) {
      return -1 === CC._renderingContexts.indexOf(DC) && (CC._renderingContexts.push(DC), !0)
    }
    var rC = null;
    var yC = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
    async function iC(CC, DC) {
      const PC = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance",
        ...rC ? rC() : {}
      });
      PC || (0, oC.c)(47);
      const AC = rC?.deviceFeatures?.(PC, DC) ?? function(CC) {
          return yC.filter((DC => CC.features.has(DC)))
        }(PC),
        KC = await PC.requestDevice({
          requiredFeatures: AC,
          requiredLimits: DC?.requiredLimits
        });
      console.log(`${aC} - WebGPU engine`);
      const cC = !!DC?.useHighPrecisionMatrix,
        hC = !!DC?.useFloatingOrigin;
      if (hC && !cC && (0, oC.c)(48), cC) {
        const {
          allocateF64Mat4: CC
        } = await lC.e(680).then((() => lC(65143)));
        0
      }
      let kC, QC, iC, XC;
      if (hC) {
        const [{
          wrapRenderableForFO: CC,
          lightFoVersion: DC,
          applyLightFoOffset: oC
        }, {
          makePackMeshWorld: aC
        }] = await Promise.all([lC.e(681).then((() => lC(65145))), lC.e(682).then((() => lC(65148)))]);
        kC = CC, QC = aC, iC = DC, XC = oC
      }
      const RC = {
          _device: KC
        },
        EC = [RC];
      return Object.assign(RC, {
        engine: RC,
        surfaces: EC,
        _surfaces: EC,
        _device: KC,
        _options: DC,
        drawCallCount: 0,
        gpuFrameTimeMs: 0,
        useHighPrecisionMatrix: cC,
        useFloatingOrigin: hC,
        _animFrameId: 0,
        _renderFn: null,
        _currentEncoder: void 0,
        _currentDelta: 0,
        _cbs: [],
        _wrapRenderableForFO: kC,
        _makePackMeshWorld: QC,
        _lightFoVersion: iC,
        _applyLightFoOffset: XC
      }, LC(RC, CC, DC)), bC(RC), vC(RC), RC
    }

    function XC(CC, DC, lC) {
      cC(CC, DC, lC)
    }

    function RC(CC) {
      CC._animFrameId && cancelAnimationFrame(CC._animFrameId), CC._animFrameId = 0, CC._renderFn = null, CC._flushGpuRetirements?.(CC)
    }

    function EC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC.surfaces;
      if (lC !== CC.surfaces)
        for (let aC = lC.length; aC--;) lC[aC].engine !== CC && (0, oC.c)(49);
      xC(CC, DC, lC)
    }

    function xC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC._surfaces,
        oC = 0;
      for (let PC = lC.length; PC--;) oC += lC[PC]._renderingContexts.length;
      if (!oC) return CC.drawCallCount = 0, CC._flushGpuRetirements?.(CC);
      const aC = CC._device.createCommandEncoder({
        label: "frame"
      });
      CC._currentEncoder = aC, CC._currentDelta = DC;
      try {
        CC._gpuTimerBegin?.(aC), oC = 0;
        for (let CC = 0; CC < lC.length; CC++) {
          const DC = lC[CC];
          DC._capturePreFrame?.(DC), vC(DC);
          const aC = DC._renderingContexts;
          for (let CC = 0; CC < aC.length; CC++) {
            const DC = aC[CC];
            DC._update(), oC += DC._drawCallsPre + DC._record()
          }
        }
        const DC = CC._currentEncoder;
        for (let CC = 0; CC < lC.length; CC++) {
          const oC = lC[CC];
          oC._captureService?.(oC, DC)
        }
        CC._gpuTimerEnd?.(DC), CC._cbs[0] = DC.finish(), CC._device.queue.submit(CC._cbs), CC._flushGpuRetirements?.(CC), CC.drawCallCount = oC, CC._gpuTimerResolve?.()
      } finally {
        CC._currentEncoder = void 0
      }
    }
  },
  54512: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => PC,
      j: () => oC
    });
    var oC = globalThis.GPUTextureUsage,
      aC = globalThis.GPUBufferUsage,
      PC = globalThis.GPUShaderStage;
    globalThis.GPUColorWrite
  },
  54572: (CC, DC, lC) => {
    function oC(CC) {
      aC(CC.splice(0))
    }

    function aC(CC) {
      for (const lC of CC) try {
        lC()
      } catch (DC) {
        console.error("GPU resource retirement failed.", DC)
      }
    }

    function PC(CC, DC) {
      CC._flushGpuRetirements ??= AC, (CC._retirements ??= []).push(DC)
    }

    function AC(CC) {
      const DC = CC._retirements;
      if (!DC) return;
      CC._retirements = null;
      const lC = CC._retiring ??= new Set;
      lC.add(DC), queueMicrotask((() => {
        CC._device.queue.onSubmittedWorkDone().then((() => {
          lC.delete(DC), oC(DC)
        })).catch((() => {}))
      }))
    }

    function KC(CC) {
      const DC = CC._retirements,
        lC = CC._retiring;
      CC._retirements = null, CC._retiring = null, DC && oC(DC), lC?.forEach(oC)
    }
    lC.d(DC, {
      c: () => KC,
      f: () => PC
    })
  },
  54560: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      d: () => AC,
      e: () => KC
    });
    var oC = lC(54512);

    function aC(CC) {
      const DC = CC.size;
      return "canvas" in DC ? DC.canvas : DC
    }

    function PC(CC) {
      return {
        _descriptor: CC,
        _resolveSize: aC,
        _colorTexture: null,
        _colorView: null,
        _depthTexture: null,
        _depthView: null,
        _width: 0,
        _height: 0
      }
    }

    function AC(CC, DC) {
      if (CC._eager) return void CC._syncEager?.(DC);
      KC(CC);
      const lC = CC._descriptor,
        {
          width: PC,
          height: AC
        } = (CC._resolveSize ?? aC)(lC);
      CC._width = PC, CC._height = AC;
      const LC = DC._device;
      lC.format && (CC._colorTexture = LC.createTexture({
        label: lC.lbl,
        size: {
          width: PC,
          height: AC
        },
        format: lC.format,
        sampleCount: lC.samples,
        usage: oC.j.RENDER_ATTACHMENT | oC.j.TEXTURE_BINDING | oC.j.COPY_SRC | oC.j.COPY_DST
      }), CC._colorView = CC._colorTexture.createView()), lC.dFormat && (CC._depthTexture = LC.createTexture({
        label: lC.lbl,
        size: {
          width: PC,
          height: AC
        },
        format: lC.dFormat,
        sampleCount: lC.samples,
        usage: oC.j.RENDER_ATTACHMENT | oC.j.TEXTURE_BINDING
      }), CC._depthView = CC._depthTexture.createView())
    }

    function KC(CC) {
      if (!CC || CC._eager && !CC._disposeAttachments) return;
      const DC = CC._colorTexture,
        lC = CC._depthTexture;
      if (CC._colorTexture = CC._depthTexture = null, CC._colorView = CC._depthView = null, CC._width = CC._height = 0, CC._disposeAttachments) CC._disposeAttachments(DC, lC);
      else try {
        DC?.destroy()
      } finally {
        !1 !== CC._ownsDepthTexture && lC?.destroy()
      }
    }
  },
  54585: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      c: () => aC,
      d: () => PC
    });
    var oC = Float32Array,
      aC = Float64Array,
      PC = Uint32Array
  },
  54588: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    var oC = 16
  },
  54510: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = null;

    function aC(CC) {
      for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), aC = 1; aC < DC; aC++) lC[aC - 1] = arguments[aC];
      const PC = new Error(oC?.(CC, lC) ?? `#${CC}`);
      throw PC.lite = lC, PC
    }
  },
  54538: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    var oC = lC(54528);

    function aC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const lC = DC.compare,
        aC = DC.lodMinClamp ?? 0,
        PC = DC.lodMaxClamp ?? 32,
        AC = void 0 !== lC || 0 !== aC || 32 !== PC ? `${lC??""}:${aC}:${PC}` : "";
      return (0, oC.e)(CC, DC, AC)
    }
  },
  54519: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = null;

    function aC(CC) {
      const DC = oC ??= new WeakMap;
      DC.set(CC, (DC.get(CC) ?? 0) + 1)
    }

    function PC(CC) {
      aC(CC.texture)
    }
  },
  54528: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC
    });
    var oC = null,
      aC = "nearest",
      PC = "clamp-to-edge",
      AC = {
        minFilter: aC,
        magFilter: aC,
        mipmapFilter: aC,
        addressModeU: PC,
        addressModeV: PC,
        addressModeW: PC,
        maxAnisotropy: 1
      };

    function KC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      const aC = CC._device,
        PC = oC ??= new WeakMap;
      let KC = PC.get(aC);
      KC || PC.set(aC, KC = new Map);
      let LC = lC;
      for (const oC in AC) {
        const CC = oC;
        LC += `:${DC[CC]??AC[CC]}`
      }
      let vC = KC.get(LC);
      return vC || KC.set(LC, vC = aC.createSampler(DC)), vC
    }
  },
  54581: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => qC,
      d: () => JC
    });
    var oC = lC(54560),
      aC = lC(54556);

    function PC(CC, DC) {
      DC._passes.length = 0, CC._currentProcessedTask = DC;
      try {
        DC.record()
      } finally {
        CC._currentProcessedTask = null
      }
    }
    var AC = lC(54585);

    function KC(CC) {
      const DC = CC.worldMatrixVersion;
      if (CC._viewVer === DC) return CC._viewCache;
      const lC = CC._viewCache,
        oC = CC.worldMatrix,
        aC = CC._useFloatingOrigin,
        PC = aC ? 0 : oC[12],
        AC = aC ? 0 : oC[13],
        KC = aC ? 0 : oC[14];
      return lC[0] = oC[0], lC[1] = oC[4], lC[2] = oC[8], lC[3] = 0, lC[4] = oC[1], lC[5] = oC[5], lC[6] = oC[9], lC[7] = 0, lC[8] = oC[2], lC[9] = oC[6], lC[10] = oC[10], lC[11] = 0, lC[12] = -(oC[0] * PC + oC[1] * AC + oC[2] * KC), lC[13] = -(oC[4] * PC + oC[5] * AC + oC[6] * KC), lC[14] = -(oC[8] * PC + oC[9] * AC + oC[10] * KC), lC[15] = 1, CC._viewVer = DC, lC
    }
    var LC = null;

    function vC(CC) {
      return CC._projFov === CC.fov && CC._projNear === CC.nearPlane && CC._projFar === CC.farPlane || (CC._projFov = CC.fov, CC._projNear = CC.nearPlane, CC._projFar = CC.farPlane, CC._projRev = (CC._projRev ?? 0) + 1), CC.worldMatrixVersion + (CC._projRev ?? 0)
    }

    function bC(CC, DC) {
      const lC = vC(CC);
      if (CC._projVer === lC && CC._projAspect === DC) return CC._projCache;
      const oC = CC._projCache;
      return null !== LC && CC.ortho ? LC(CC, DC, oC) : function(CC, DC, lC, oC, aC) {
        const PC = 1 / Math.tan(.5 * DC),
          AC = aC - oC;
        CC[0] = PC / lC, CC[5] = PC, CC[10] = -oC / AC, CC[11] = 1, CC[14] = aC * oC / AC
      }(oC, CC.fov, DC, CC.nearPlane, CC.farPlane), CC._projVer = lC, CC._projAspect = DC, oC
    }
    var cC = lC(54512);

    function hC(CC, DC, lC) {
      return CC._device.createBuffer({
        label: lC,
        size: (oC = DC, aC = 16, Math.ceil(oC / aC) * aC),
        usage: cC.e.UNIFORM | cC.e.COPY_DST
      });
      var oC, aC
    }
    var kC = lC(54572),
      QC = null;

    function rC(CC) {
      const DC = CC._device,
        lC = QC ??= new WeakMap;
      let oC = lC.get(DC);
      return oC || (oC = DC.createBindGroupLayout({
        label: "mr",
        entries: [{
          binding: 0,
          visibility: cC.i.VERTEX | cC.i.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: 1,
          visibility: cC.i.FRAGMENT,
          buffer: {
            type: "uniform"
          }
        }]
      }), lC.set(DC, oC)), oC
    }

    function yC(CC, DC, lC) {
      const oC = CC._device,
        aC = hC(CC, DC.byteLength, lC);
      try {
        oC.queue.writeBuffer(aC, 0, DC.buffer, DC.byteOffset, DC.byteLength)
      } catch (PC) {
        throw aC.destroy(), PC
      }
      return aC
    }
    var iC = lC(54588),
      XC = new AC.d(1),
      RC = new AC.b(XC.buffer);

    function EC(CC) {
      let DC = 0;
      for (const lC of CC) DC += lC._lightVersion ?? 0;
      return DC
    }

    function xC(CC, DC) {
      CC.fill(0);
      let lC = 0;
      for (const oC of DC) {
        if (lC >= iC.b) break;
        oC._writeLightUbo && (oC._writeLightUbo(CC, 4 + 16 * lC), lC++)
      }
      XC[0] = lC, CC[0] = RC[0]
    }

    function nC(CC, DC) {
      let lC = DC._lightGpuState;
      const oC = 16 + 16 * iC.b * 4;
      if (lC && lC._byteSize === oC) return lC;
      const aC = !lC;
      lC?._buffer.destroy();
      const PC = new AC.b(oC / 4);
      return xC(PC, DC.lights), CC._applyLightFoOffset?.(PC, DC), lC = {
        _buffer: yC(CC, PC),
        _scratch: PC,
        AY: EC(DC.lights) + (CC._lightFoVersion?.(DC) ?? 0),
        _listVersion: DC._lightListVersion ?? 0,
        _lightCount: DC.lights.length,
        _byteSize: oC
      }, DC._lightGpuState = lC, aC && DC._disposables.push((() => {
        DC._lightGpuState?._buffer.destroy(), DC._lightGpuState = void 0
      })), lC
    }

    function wC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const aC = DC;
      if (0 === oC && 16 === aC.length) return void CC.set(aC, lC);
      const PC = oC,
        AC = lC;
      CC[AC + 0] = aC[PC + 0], CC[AC + 1] = aC[PC + 1], CC[AC + 2] = aC[PC + 2], CC[AC + 3] = aC[PC + 3], CC[AC + 4] = aC[PC + 4], CC[AC + 5] = aC[PC + 5], CC[AC + 6] = aC[PC + 6], CC[AC + 7] = aC[PC + 7], CC[AC + 8] = aC[PC + 8], CC[AC + 9] = aC[PC + 9], CC[AC + 10] = aC[PC + 10], CC[AC + 11] = aC[PC + 11], CC[AC + 12] = aC[PC + 12], CC[AC + 13] = aC[PC + 13], CC[AC + 14] = aC[PC + 14], CC[AC + 15] = aC[PC + 15]
    }

    function uC(CC, DC, lC, oC, aC) {
      CC.fill(0);
      const PC = function(CC, DC) {
          const lC = vC(CC);
          if (CC._vpVer === lC && CC._vpAspect === DC) return CC._vpCache;
          const oC = CC._vpCache;
          return function(CC, DC, lC, oC, aC, PC) {
            const AC = lC[oC],
              KC = lC[oC + 1],
              LC = lC[oC + 2],
              vC = lC[oC + 3],
              bC = lC[oC + 4],
              cC = lC[oC + 5],
              hC = lC[oC + 6],
              kC = lC[oC + 7],
              QC = lC[oC + 8],
              rC = lC[oC + 9],
              yC = lC[oC + 10],
              iC = lC[oC + 11],
              XC = lC[oC + 12],
              RC = lC[oC + 13],
              EC = lC[oC + 14],
              xC = lC[oC + 15];
            let nC = aC[PC],
              wC = aC[PC + 1],
              uC = aC[PC + 2],
              jC = aC[PC + 3];
            CC[DC] = AC * nC + bC * wC + QC * uC + XC * jC, CC[DC + 1] = KC * nC + cC * wC + rC * uC + RC * jC, CC[DC + 2] = LC * nC + hC * wC + yC * uC + EC * jC, CC[DC + 3] = vC * nC + kC * wC + iC * uC + xC * jC, nC = aC[PC + 4], wC = aC[PC + 5], uC = aC[PC + 6], jC = aC[PC + 7], CC[DC + 4] = AC * nC + bC * wC + QC * uC + XC * jC, CC[DC + 5] = KC * nC + cC * wC + rC * uC + RC * jC, CC[DC + 6] = LC * nC + hC * wC + yC * uC + EC * jC, CC[DC + 7] = vC * nC + kC * wC + iC * uC + xC * jC, nC = aC[PC + 8], wC = aC[PC + 9], uC = aC[PC + 10], jC = aC[PC + 11], CC[DC + 8] = AC * nC + bC * wC + QC * uC + XC * jC, CC[DC + 9] = KC * nC + cC * wC + rC * uC + RC * jC, CC[DC + 10] = LC * nC + hC * wC + yC * uC + EC * jC, CC[DC + 11] = vC * nC + kC * wC + iC * uC + xC * jC, nC = aC[PC + 12], wC = aC[PC + 13], uC = aC[PC + 14], jC = aC[PC + 15], CC[DC + 12] = AC * nC + bC * wC + QC * uC + XC * jC, CC[DC + 13] = KC * nC + cC * wC + rC * uC + RC * jC, CC[DC + 14] = LC * nC + hC * wC + yC * uC + EC * jC, CC[DC + 15] = vC * nC + kC * wC + iC * uC + xC * jC
          }(oC, 0, bC(CC, DC), 0, KC(CC), 0), CC._vpVer = lC, CC._vpAspect = DC, oC
        }(oC, aC),
        AC = KC(oC),
        LC = oC.worldMatrix;
      wC(CC, PC, 0), wC(CC, AC, 16), DC.useFloatingOrigin ? (CC[32] = 0, CC[33] = 0, CC[34] = 0) : (CC[32] = LC[12], CC[33] = LC[13], CC[34] = LC[14]), CC[87] = DC.canvas.width;
      const cC = lC.imageProcessing;
      CC[76] = cC.exposure, CC[77] = cC.contrast, CC[78] = lC._envTextures?.lodGenerationScale ?? .8, CC[79] = +cC.toneMappingEnabled, CC[37] = DC.canvas.height
    }

    function jC(CC, DC) {
      return {
        _renderables: CC,
        _opaqueBindings: [],
        _directBindings: [],
        _transparentBindings: [],
        _ob: [],
        _lastVersion: DC
      }
    }

    function SC(CC, DC, lC) {
      CC.clr ??= !0;
      const aC = CC.rt._descriptor,
        PC = CC.depth?._descriptor,
        LC = {
          _colorFormat: aC.format,
          _depthStencilFormat: PC?.dFormat ?? aC.dFormat,
          _depthCompare: aC.depthCompare ?? PC?.depthCompare,
          _sampleCount: aC.samples
        },
        bC = {
          loadOp: "clear",
          storeOp: "store"
        },
        cC = {
          ...jC([], -1),
          name: CC.name,
          _config: CC,
          _ownsTargets: !CC.sharedRt,
          engine: DC,
          mr: lC,
          _passes: [],
          _renderPassDescriptor: {
            colorAttachments: [bC]
          },
          _colorAttachment: bC,
          _sceneUBO: hC(DC, 368),
          _suData: new AC.b(92),
          _sceneUboCacheKey: [],
          _targetSignature: LC,
          _updateContext: {
            targetWidth: 0,
            targetHeight: 0
          },
          record() {
            if (cC._disposed) throw new Error("RenderTask has been disposed.");
            cC._recordExplicit ? cC._recordExplicit(cC, !0) : ZC(cC, !1 !== CC.autoMirror ? lC._renderables.slice() : cC._renderables, !0)
          },
          execute: () => function(CC, DC, lC) {
            if (!1 === CC.enabled) return 0;
            const oC = CC.mr;
            ! function(CC, DC, lC) {
              const oC = CC.mr;
              !1 !== CC._config.autoMirror && CC._lastVersion !== oC._renderableVersion && ZC(CC, oC._renderables.slice());
              TC(CC, DC);
              const aC = CC._updateContext,
                PC = CC._config.cam ?? oC.camera;
              lC._colorFormat && (CC._config._skipClusteredLights || oC._clusteredLightUpdater?.(PC, aC.targetWidth, aC.targetHeight), function(CC, DC) {
                const lC = nC(CC, DC),
                  oC = EC(DC.lights) + (CC._lightFoVersion?.(DC) ?? 0),
                  aC = DC._lightListVersion ?? 0;
                oC === lC.AY && aC === lC._listVersion && DC.lights.length === lC._lightCount || (lC.AY = oC, lC._listVersion = aC, lC._lightCount = DC.lights.length, xC(lC._scratch, DC.lights), CC._applyLightFoOffset?.(lC._scratch, DC), CC._device.queue.writeBuffer(lC._buffer, 0, lC._scratch)), lC._buffer
              }(DC, oC));
              (function(CC, DC, lC, oC) {
                if (!oC) return;
                const aC = oC.viewport,
                  PC = CC._config.rt,
                  AC = (CC._config.cs ? DC.canvas.width / DC.canvas.height : PC._width / PC._height) * (aC ? aC.width / aC.height : 1),
                  KC = lC.fog,
                  LC = lC.imageProcessing,
                  bC = vC(oC),
                  cC = lC._envTextures,
                  hC = CC._sceneUboCacheKey;
                if (hC[0] === oC && hC[1] === KC && hC[2] === bC && hC[3] === AC && hC[4] === LC.exposure && hC[5] === LC.contrast && hC[6] === cC) return;
                hC[0] = oC, hC[1] = KC, hC[2] = bC, hC[3] = AC, hC[4] = LC.exposure, hC[5] = LC.contrast, hC[6] = cC;
                const kC = CC._suData;
                uC(kC, DC, lC, oC, AC);
                const QC = lC._sceneUboContributors;
                if (QC)
                  for (const vC of QC) vC(kC, lC);
                DC._device.queue.writeBuffer(CC._sceneUBO, 0, kC)
              })(CC, DC, oC, PC), aC.N9 = PC, CC._batchState?._reset(), dC(CC._opaqueBindings, aC), dC(CC._directBindings, aC), dC(CC._transparentBindings, aC), CC._batchState?._flush(DC),
                function(CC, DC) {
                  const lC = CC._transparentBindings;
                  if (lC.length <= 1 || !DC) return;
                  const oC = KC(DC);
                  for (const aC of lC) {
                    const CC = aC.renderable._worldCenter;
                    aC._sortDistance = CC ? CC[0] * oC[2] + CC[1] * oC[6] + CC[2] * oC[10] + oC[14] : 0
                  }
                  lC.sort(BC)
                }(CC, PC)
            }(CC, DC, lC);
            const aC = CC._colorAttachment,
              PC = CC._config;
            PC.rt._colorView && (PC.rt === oC.surface.scRT && (aC.view = PC.rt._colorView), aC.resolveTarget = PC.rst?._colorView ?? void 0, aC.clearValue = PC.clrColor ?? oC.clearColor, aC.loadOp = PC.clr ? "clear" : "load");
            if (CC._executeWithTransmission) return CC._executeWithTransmission(lC._sampleCount);
            const AC = DC._currentEncoder.beginRenderPass(CC._renderPassDescriptor),
              LC = UC(CC, AC);
            return AC.end(), LC
          }(cC, DC, LC),
          dispose() {
            if (cC._disposed) return;
            cC._disposed = !0;
            const DC = cC._pendingMeshes;
            DC && (DC.length = 0);
            for (const CC of cC._renderables) cC._retireRenderable?.(cC.engine, CC);
            cC._passes.length = cC._opaqueBindings.length = cC._directBindings.length = 0, cC._transparentBindings.length = cC._renderables.length = cC._ob.length = 0, cC._ownsTargets && ((0, oC.e)(CC.rt), (0, oC.e)(CC.rst)), CC.depth?._eager || (0, oC.e)(CC.depth);
            const lC = cC._sceneUBO;
            (0, kC.f)(cC.engine, (() => lC.destroy())), cC._batchState?._release(cC.engine), cC._batchState = void 0
          }
        };
      return cC
    }

    function BC(CC, DC) {
      return DC._sortDistance - CC._sortDistance || CC.renderable.order - DC.renderable.order
    }

    function sC(CC, DC) {
      return CC.renderable.order - DC.renderable.order
    }

    function ZC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC._renderables,
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        aC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        PC = arguments.length > 4 ? arguments[4] : void 0;
      const AC = CC._config,
        KC = AC.rt,
        LC = CC._batchState,
        vC = jC(DC, CC.mr._renderableVersion);
      if (lC) {
        const DC = (DC, lC) => {
          DC && (lC || CC._ownsTargets || DC._eager) && (0, oC.d)(DC, CC.engine)
        };
        DC(KC), KC._descriptor.samples > 1 && DC(AC.rst), DC(AC.depth, !0)
      }
      const {
        _opaqueBindings: bC,
        _directBindings: cC,
        _transparentBindings: hC
      } = vC;
      try {
        for (const lC of DC) {
          const DC = lC.bind(CC.engine, CC._targetSignature);
          vC._batchState = CC._targetSignature._collectBatches?.(vC._batchState, DC), lC.isTransparent || lC._transmissive ? hC.push(DC) : lC._direct ? cC.push(DC) : bC.push(DC)
        }
        bC.sort(sC), cC.sort(sC), lC && TC(CC, CC.engine, !1)
      } catch (kC) {
        throw vC._batchState?._release(void 0, PC ?? [LC]), kC
      }
      return lC && (! function(CC, DC) {
        const lC = CC._config,
          oC = CC._colorAttachment;
        oC.view = DC._colorView, CC._renderPassDescriptor.colorAttachments = DC._colorView ? [oC] : [];
        const aC = lC.depth ?? DC,
          PC = aC._depthView;
        let AC;
        if (PC) {
          const CC = aC._descriptor,
            DC = (lC.depth ? aC._eager : !1 === lC.depthClear) ? "load" : "clear";
          AC = {
            view: PC,
            depthClearValue: CC.depthClearValue ?? 0,
            depthLoadOp: DC,
            depthStoreOp: "store"
          }, CC.dFormat?.includes("stencil") && (AC.stencilClearValue = 0, AC.stencilLoadOp = DC, AC.stencilStoreOp = "store")
        }
        CC._renderPassDescriptor.depthStencilAttachment = AC
      }(CC, KC), CC._updateContext.targetWidth = KC._width, CC._updateContext.targetHeight = KC._height), aC && (Object.assign(CC, vC), LC?._release(CC.engine, [vC._batchState])), vC
    }

    function UC(CC, DC) {
      const lC = CC.engine,
        oC = CC._config,
        PC = oC.rt,
        AC = CC.mr,
        KC = CC._opaqueBindings,
        LC = CC._ob,
        vC = CC._sceneBG;
      if (function(CC, DC, lC, oC) {
          const aC = DC?.viewport;
          if (!aC) return;
          const PC = Math.floor(aC.x * lC),
            AC = Math.floor((1 - aC.y - aC.height) * oC),
            KC = Math.ceil((aC.x + aC.width) * lC) - PC,
            LC = Math.ceil((1 - aC.y) * oC) - AC;
          CC.setViewport(PC, AC, KC, LC, 0, 1), CC.setScissorRect(PC, AC, KC, LC)
        }(DC, oC.cam ?? AC.camera, PC._width, PC._height), DC.setBindGroup(0, vC), CC._lastVis !== aC.b || !LC.length) {
        const DC = PC._descriptor,
          oC = lC._device.createRenderBundleEncoder({
            colorFormats: DC.format ? [DC.format] : [],
            depthStencilFormat: CC._targetSignature._depthStencilFormat,
            sampleCount: DC.samples
          });
        oC.setBindGroup(0, vC), MC(oC, KC, lC), LC[0] = oC.finish(), CC._lastVis = aC.b
      }
      let bC = KC.length;
      return DC.executeBundles(LC), DC.setBindGroup(0, vC), bC += MC(DC, CC._directBindings, lC), bC += MC(DC, CC._transparentBindings, lC), bC
    }

    function TC(CC, DC) {
      let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const oC = nC(DC, CC.mr)._buffer;
      if (oC === CC._lightsUBO) return;
      const aC = DC._device.createBindGroup({
        layout: rC(DC),
        entries: [{
          binding: 0,
          resource: {
            buffer: CC._sceneUBO
          }
        }, {
          binding: 1,
          resource: {
            buffer: oC
          }
        }]
      });
      CC._lightsUBO = oC, CC._sceneBG = aC, lC && (CC._ob = [])
    }

    function dC(CC, DC) {
      for (const lC of CC) lC.update?.(DC)
    }

    function MC(CC, DC, lC) {
      let oC = null,
        aC = 0;
      for (const PC of DC) {
        const DC = PC.renderable.mesh;
        DC && !1 === DC.visible || (PC.pipeline !== oC && (CC.setPipeline(PC.pipeline), oC = PC.pipeline), aC += PC.draw(CC, lC))
      }
      return aC
    }

    function IC(CC) {
      const DC = CC._materialSwapQueue;
      if (!DC[0] || CC._runtimeBuilds?.w) return;
      let oC, aC, PC;
      const AC = CC._renderables;
      for (const lC of DC) {
        const DC = lC.material;
        if (!DC) continue;
        const KC = lC._runtimeThinBuild;
        if (KC) {
          aC = KC(CC, lC, aC);
          continue
        }
        const LC = CC._groups.get(DC._buildGroup),
          vC = LC?.r;
        if (!vC) {
          (PC ??= []).push(lC);
          continue
        }
        if (LC._w?.(lC)) {
          (PC ??= []).push([lC, DC]);
          continue
        }
        const bC = CC._meshDisposables.get(lC);
        bC && (CC._meshDisposables.delete(lC), (0, kC.f)(CC.surface.engine, (() => bC.forEach((CC => CC())))));
        const cC = LC.o;
        let hC;
        for (let CC = AC.length; CC--;) AC[CC].mesh === lC && (hC = AC.splice(CC, 1)[0]);
        DC._csmGen = -~DC._csmGen;
        const QC = vC(CC, lC);
        if (cC) {
          const CC = cC.indexOf(hC);
          CC < 0 ? cC.push(QC) : cC[CC] = QC
        }
        oC = AC.push(QC)
      }
      if (oC && (AC.sort(((CC, DC) => CC.order - DC.order)), CC._renderableVersion++, CC._materialEpoch++), DC.length = 0, !PC) return aC;
      const KC = PC;
      return lC.e(686).then((() => lC(65176))).then((DC => {
        let {
          C: lC
        } = DC;
        return lC(CC, KC, aC)
      }), (DC => {
        const lC = CC._runtimeBuilds;
        lC ? lC._x(DC) : console.error(DC)
      }))
    }
    var eC = null;

    function qC(CC, DC) {
      const lC = CC.engine,
        aC = {
          _kind: "mr",
          surface: CC,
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
            lC.useFloatingOrigin && aC.camera && !aC.camera._useFloatingOrigin && (aC.camera._useFloatingOrigin = !0, aC.camera._viewVer = -1, aC.camera._vpVer = -1);
            const CC = aC.fixedDeltaMs > 0 ? aC.fixedDeltaMs : lC._currentDelta,
              DC = lC._currentEncoder;
            let oC = 0;
            for (const lC of aC._beforeRender) lC(CC);
            aC._materialSwapQueue.length && IC(aC);
            for (const PC of aC._prePasses) oC += PC.execute(DC, lC);
            for (const PC of aC._uniformUpdaters) PC.update(lC);
            aC._drawCallsPre = oC
          },
          _record: () => aC._frameGraph.execute(),
          _resize() {
            aC._frameGraph.build()
          }
        },
        AC = function() {
          const CC = {
            _tasks: [],
            _currentProcessedTask: null,
            build() {
              for (let DC = 0; DC < CC._tasks.length; DC++) PC(CC, CC._tasks[DC]);
              for (const DC of CC._tasks)
                for (const CC of DC._passes) CC._initialize()
            },
            execute() {
              let DC = 0;
              for (const lC of CC._tasks)
                if (!1 !== lC.executionEnabled)
                  if (lC.execute) DC += lC.execute();
                  else
                    for (const CC of lC._passes) DC += CC._execute();
              return DC
            },
            dispose() {
              for (const DC of CC._tasks) DC.dispose();
              CC._tasks.length = 0, CC._currentProcessedTask = null
            }
          };
          return CC
        }();
      if (aC._frameGraph = AC, !1 !== DC?.defaultRenderTask) {
        const DC = CC.msaaSamples > 1,
          PC = DC ? (0, oC.b)({
            lbl: "scene-color",
            format: CC.format,
            dFormat: "depth24plus-stencil8",
            samples: CC.msaaSamples,
            size: CC
          }) : CC.scRT,
          KC = DC ? void 0 : (0, oC.b)({
            lbl: "scene-depth",
            dFormat: "depth24plus-stencil8",
            samples: 1,
            size: CC
          });
        ! function(CC, DC) {
          CC._tasks.push(DC)
        }(AC, SC({
          name: "mr",
          rt: PC,
          rst: DC ? CC.scRT : void 0,
          depth: KC
        }, lC, aC))
      }
      return aC._disposables.push((() => AC.dispose())), aC
    }
    async function tC(CC) {
      const DC = CC;
      for (DC._built || (DC._materialSwapQueue.length = 0); DC._deferredBuilders.length;) {
        const CC = DC._deferredBuilders.splice(0);
        await Promise.all(CC.map((CC => CC())))
      }
      await IC(DC), eC?.get(DC)?.() || (DC._runtimeBuilds?._e(), DC._renderableVersion++, DC._built = !0), await (DC._rebuildHook?.(DC))
    }
    var FC = null;
    async function JC(CC) {
      const DC = CC,
        oC = DC.surface;
      (0, aC.g)(oC, DC) || (await tC(CC), DC._renderables.sort(OC), await Promise.all(DC._frameGraph._tasks.map((CC => CC._preload?.()))), FC && await FC(DC), DC._frameGraph.build(), oC._renderingContexts[0] && (await lC.e(684).then((() => lC(65160)))).configureSwapchainOverlayScene(oC, DC), eC?.get(DC)?.() || (0, aC.i)(oC, DC))
    }
    var OC = (CC, DC) => CC.order - DC.order
  },
  54552: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC,
      e: () => bC
    });
    var oC = lC(54510),
      aC = lC(54512),
      PC = lC(54519),
      AC = lC(54528),
      KC = lC(54530),
      LC = lC(54532);

    function vC(CC, DC, lC) {
      let KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      (DC < 1 || lC < 1) && (0, oC.c)(676, DC, lC);
      const vC = CC._device,
        bC = KC.mipMaps ?? !1,
        cC = KC.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        hC = bC ? (0, LC.e)(DC, lC) : 1,
        kC = vC.createTexture({
          size: {
            width: DC,
            height: lC
          },
          format: cC,
          mipLevelCount: hC,
          usage: aC.j.TEXTURE_BINDING | aC.j.COPY_DST | aC.j.RENDER_ATTACHMENT
        }),
        QC = {
          addressModeU: KC.addressModeU ?? "clamp-to-edge",
          addressModeV: KC.addressModeV ?? "clamp-to-edge",
          minFilter: KC.minFilter ?? "linear",
          magFilter: KC.magFilter ?? "linear",
          mipmapFilter: bC ? "linear" : "nearest"
        },
        rC = (0, AC.e)(CC, QC),
        yC = {
          texture: kC,
          view: kC.createView(),
          sampler: rC,
          width: DC,
          height: lC
        };
      return (0, PC.c)(yC), CC._dlr && CC._dlr.t(yC, {
        kind: "dynamic",
        width: DC,
        height: lC,
        format: cC,
        levels: hC,
        samplerDesc: QC,
        source: null,
        flipY: !0,
        premultipliedAlpha: !1
      }), yC
    }

    function bC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const aC = oC.invertY ?? !0,
        PC = oC.premultiplyAlpha ?? !1;
      CC._device.queue.copyExternalImageToTexture({
        source: lC,
        flipY: aC
      }, {
        texture: DC.texture,
        premultipliedAlpha: PC
      }, [DC.width, DC.height]);
      const AC = DC._recoverySource;
      AC && "dynamic" === AC.kind && (AC.source = lC, AC.flipY = aC, AC.premultipliedAlpha = PC), DC.texture.mipLevelCount > 1 && (0, KC.generateMipmaps)(CC, DC.texture)
    }
  },
  54543: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC
    });
    var oC = lC(54510),
      aC = lC(54512),
      PC = lC(54519),
      AC = lC(54528),
      KC = lC(54532);
    async function LC(CC, DC) {
      let LC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const [vC, bC] = function(CC) {
        const DC = CC,
          lC = [
            [DC.displayWidth, DC.displayHeight],
            [DC.videoWidth, DC.videoHeight],
            [DC.naturalWidth, DC.naturalHeight],
            [DC.width, DC.height]
          ];
        for (const [oC, aC] of lC)
          if (void 0 !== oC && void 0 !== aC && Number.isInteger(oC) && Number.isInteger(aC) && oC > 0 && aC > 0) return [oC, aC];
        throw new TypeError("createTexture2DFromExternalImage: source has no supported positive intrinsic dimensions")
      }(DC), [cC, hC] = function(CC, DC, lC) {
        if (void 0 === lC) return [CC, DC];
        if (!Number.isInteger(lC) || lC < 1) throw new TypeError(`createTexture2DFromExternalImage: maxDimension must be a positive integer (got ${lC})`);
        if (Math.max(CC, DC) <= lC) return [CC, DC];
        const oC = lC / Math.max(CC, DC);
        return CC >= DC ? [lC, Math.max(1, Math.round(DC * oC))] : [Math.max(1, Math.round(CC * oC)), lC]
      }(vC, bC, LC.maxDimension), kC = LC.mipMaps ?? !0, QC = LC.premultiplyAlpha ?? !1;
      let rC = DC,
        yC = null;
      const iC = {
        texture: null
      };
      try {
        cC === vC && hC === bC || (yC = await createImageBitmap(DC, {
          resizeWidth: cC,
          resizeHeight: hC,
          resizeQuality: "high",
          premultiplyAlpha: QC ? "premultiply" : "none",
          colorSpaceConversion: "none"
        }), rC = yC);
        const XC = CC._device,
          RC = LC.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
          EC = kC ? (0, KC.e)(cC, hC) : 1,
          xC = EC > 1 ? (await Promise.resolve().then((() => lC(54530)))).generateMipmaps : null,
          nC = {
            addressModeU: LC.addressModeU ?? "repeat",
            addressModeV: LC.addressModeV ?? "repeat",
            minFilter: LC.minFilter ?? "linear",
            magFilter: LC.magFilter ?? "linear",
            mipmapFilter: kC ? "linear" : "nearest"
          };
        nC.maxAnisotropy = "linear" === nC.minFilter && "linear" === nC.magFilter && "linear" === nC.mipmapFilter ? 4 : 1;
        const wC = LC.invertY ?? !0,
          uC = async DC => {
            let lC;
            XC.pushErrorScope("validation"), XC.pushErrorScope("out-of-memory");
            let PC = null;
            try {
              const lC = iC.texture = XC.createTexture({
                size: {
                  width: cC,
                  height: hC
                },
                format: RC,
                mipLevelCount: EC,
                usage: aC.j.TEXTURE_BINDING | aC.j.COPY_DST | aC.j.RENDER_ATTACHMENT
              });
              XC.queue.copyExternalImageToTexture({
                source: DC,
                flipY: wC
              }, {
                texture: lC,
                premultipliedAlpha: QC
              }, {
                width: cC,
                height: hC
              }), xC && xC(CC, lC), PC = (0, AC.e)(CC, nC)
            } catch (kC) {
              lC = kC
            }
            const [KC, LC] = await Promise.all([XC.popErrorScope(), XC.popErrorScope()]);
            if (lC) throw lC;
            const vC = LC ?? KC;
            if (vC) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${vC.message}`, {
              cause: vC
            });
            const bC = iC.texture;
            return bC && PC || (0, oC.c)(677), {
              texture: bC,
              view: bC.createView(),
              sampler: PC,
              width: cC,
              height: hC
            }
          }, jC = await (CC._dlr?.x(rC, cC, hC, RC, EC, nC, wC, QC, uC)) ?? await uC(rC);
        return (0, PC.c)(jC), jC
      } catch (XC) {
        throw iC.texture?.destroy(), XC
      } finally {
        yC?.close()
      }
    }
  },
  54530: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      generateMipmaps: () => kC,
      recordMipmaps: () => QC
    });
    var oC = lC(54512),
      aC = lC(54528),
      PC = {
        magFilter: "linear",
        minFilter: "linear"
      };
    var AC = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*vec2f(.5,-.5)+.5);}@fragment fn fs(v:V)->@location(0)vec4f{return textureSample(t,s,v.u);}",
      KC = null,
      LC = null,
      vC = null,
      bC = null,
      cC = null;

    function hC(CC) {
      const DC = CC._device;
      DC !== cC && (KC?.clear(), KC = null, LC = null, vC = null, bC = null, cC = null, cC = DC), LC ??= DC.createShaderModule({
        code: AC
      }), vC ??= function(CC) {
        return (0, aC.e)(CC, PC)
      }(CC), bC ??= DC.createBindGroupLayout({
        entries: [{
          binding: 0,
          visibility: oC.i.FRAGMENT,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: 1,
          visibility: oC.i.FRAGMENT,
          sampler: {}
        }]
      })
    }

    function kC(CC, DC, lC) {
      const oC = CC._device,
        aC = oC.createCommandEncoder();
      QC(CC, DC, aC, lC), oC.queue.submit([aC.finish()])
    }

    function QC(CC, DC, lC, oC) {
      if (DC.mipLevelCount <= 1) return;
      const aC = CC._device,
        PC = function(CC, DC) {
          const lC = CC._device;
          hC(CC), KC ??= new Map;
          let oC = KC.get(DC);
          return oC || (oC = lC.createRenderPipeline({
            layout: lC.createPipelineLayout({
              bindGroupLayouts: [bC]
            }),
            vertex: {
              module: LC,
              entryPoint: "vs"
            },
            fragment: {
              module: LC,
              entryPoint: "fs",
              targets: [{
                format: DC
              }]
            },
            primitive: {
              topology: "triangle-list"
            }
          }), KC.set(DC, oC)), oC
        }(CC, DC.format),
        AC = null != oC ? {
          dimension: "2d",
          baseArrayLayer: oC,
          arrayLayerCount: 1
        } : {};
      for (let KC = 1; KC < DC.mipLevelCount; KC++) {
        const CC = DC.createView({
            baseMipLevel: KC - 1,
            mipLevelCount: 1,
            ...AC
          }),
          oC = DC.createView({
            baseMipLevel: KC,
            mipLevelCount: 1,
            ...AC
          }),
          LC = aC.createBindGroup({
            layout: bC,
            entries: [{
              binding: 0,
              resource: CC
            }, {
              binding: 1,
              resource: vC
            }]
          }),
          cC = lC.beginRenderPass({
            colorAttachments: [{
              view: oC,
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
        cC.setPipeline(PC), cC.setBindGroup(0, LC), cC.draw(3), cC.end()
      }
    }
  },
  54532: (CC, DC, lC) => {
    function oC(CC, DC) {
      return Math.floor(Math.log2(Math.max(CC, DC))) + 1
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  54505: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      g: () => bC
    });
    var oC = lC(54510),
      aC = lC(54512),
      PC = lC(54519),
      AC = lC(54528),
      KC = lC(54530),
      LC = lC(54532);

    function vC(CC, DC, lC, KC) {
      let vC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (DC < 1 || lC < 1 || KC < 1) && (0, oC.c)(722, DC, lC, KC);
      const bC = CC._device,
        cC = vC.mipMaps ?? !0,
        hC = vC.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
        kC = bC.createTexture({
          size: {
            width: DC,
            height: lC,
            depthOrArrayLayers: KC
          },
          dimension: "2d",
          format: hC,
          mipLevelCount: cC ? (0, LC.e)(DC, lC) : 1,
          usage: aC.j.TEXTURE_BINDING | aC.j.COPY_DST | aC.j.RENDER_ATTACHMENT
        }),
        QC = (0, AC.e)(CC, {
          addressModeU: vC.addressModeU ?? "repeat",
          addressModeV: vC.addressModeV ?? "repeat",
          minFilter: vC.minFilter ?? "linear",
          magFilter: vC.magFilter ?? "linear",
          mipmapFilter: cC ? "linear" : "nearest"
        }),
        rC = {
          texture: kC,
          view: kC.createView({
            dimension: "2d-array"
          }),
          sampler: QC,
          width: DC,
          height: lC,
          layers: KC
        };
      return (0, PC.c)(rC), rC
    }

    function bC(CC, DC, lC, aC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      (lC < 0 || lC >= DC.layers || (0 | lC) !== lC) && (0, oC.c)(723, DC.layers, lC);
      const AC = PC.invertY ?? !0,
        LC = PC.premultiplyAlpha ?? !1;
      CC._device.queue.copyExternalImageToTexture({
        source: aC,
        flipY: AC
      }, {
        texture: DC.texture,
        origin: [0, 0, lC],
        premultipliedAlpha: LC
      }, [DC.width, DC.height, 1]), DC.texture.mipLevelCount > 1 && (0, KC.generateMipmaps)(CC, DC.texture, lC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);