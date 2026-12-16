export const id = 291;
export const ids = [291];
export const modules = {
  41798: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      f: () => rI
    });
    const pI = "renderer",
      rI = "bloxdRenderer"
  },
  41789: (II, JI, iI) => {
    iI.d(JI, {
      c: () => ei,
      f: () => Xi,
      g: () => cJ,
      j: () => oJ,
      k: () => jJ,
      l: () => gi,
      m: () => ZJ,
      n: () => hJ,
      o: () => xi,
      s: () => ii,
      v: () => ri,
      z: () => ui,
      A: () => Mi,
      B: () => Li,
      D: () => tJ,
      G: () => WJ,
      J: () => FJ,
      N: () => nJ,
      P: () => RJ,
      S: () => OJ,
      T: () => dJ,
      U: () => UJ,
      W: () => lJ,
      Z: () => ki,
      $: () => vJ,
      ab: () => QJ,
      cb: () => aJ,
      fb: () => zJ,
      jb: () => BJ,
      mb: () => rJ,
      nb: () => mi,
      ob: () => DJ,
      sb: () => qJ,
      wb: () => wi,
      zb: () => fJ,
      Db: () => EJ,
      Cb: () => mJ
    });
    var pI = iI(866),
      rI = iI(453),
      mI = iI(986),
      EI = iI(991),
      gI = iI(12),
      wI = iI(1746),
      MI = iI(1702),
      uI = iI(7026),
      xI = iI(41798),
      kI = iI(5848),
      eI = iI(114),
      PI = iI(853),
      DI = iI(870),
      LI = iI(1051),
      XI = iI(32),
      HI = iI(1042),
      qI = iI(828),
      hI = iI(5856),
      ZI = iI(1082),
      KI = iI(1098),
      yI = iI(1019),
      cI = iI(1029),
      nI = iI(850),
      CI = iI(841),
      FI = iI(836),
      NI = iI(7864),
      AI = iI(41801),
      VI = iI(1169),
      bI = iI(41810),
      WI = iI(41815),
      GI = iI(41817),
      jI = iI(41821),
      oI = iI(38906),
      fI = iI(41829);
    const sI = 64,
      tI = 5e3,
      SI = 8,
      TI = 4,
      dI = sI * TI,
      aI = [0, 0, 0, 255],
      OI = [{
        rect: [-.9, .1, .8, .8],
        color: [255, 0, 0, 255]
      }, {
        rect: [.1, .1, .8, .8],
        color: [0, 255, 0, 255]
      }, {
        rect: [-.9, -.9, .8, .8],
        color: [0, 0, 255, 255]
      }, {
        rect: [.1, -.9, .8, .8],
        color: [255, 255, 0, 255]
      }, {
        rect: [-.25, -.25, .5, .5],
        color: [255, 0, 255, 255]
      }],
      YI = 4,
      RI = [{
        x: 16,
        y: 16,
        color: OI[0].color
      }, {
        x: 48,
        y: 16,
        color: OI[1].color
      }, {
        x: 16,
        y: 48,
        color: OI[2].color
      }, {
        x: 48,
        y: 48,
        color: OI[3].color
      }, {
        x: 28,
        y: 28,
        color: OI[4].color
      }, {
        x: 35,
        y: 35,
        color: OI[4].color
      }, {
        x: 0,
        y: 0,
        color: aI
      }, {
        x: 63,
        y: 63,
        color: aI
      }, {
        x: 1,
        y: 32,
        color: aI
      }, {
        x: 32,
        y: 1,
        color: aI
      }, {
        x: 32,
        y: 62,
        color: aI
      }, {
        x: 62,
        y: 32,
        color: aI
      }],
      QI = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function UI(II, JI) {
      const iI = "rgba8unorm";
      II.pushErrorScope("validation");
      const pI = II.createShaderModule({
          code: QI
        }),
        rI = II.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: pI,
            entryPoint: "vs",
            buffers: [{
              arrayStride: 8,
              stepMode: "vertex",
              attributes: [{
                shaderLocation: 0,
                offset: 0,
                format: "float32x2"
              }]
            }, {
              arrayStride: 4,
              stepMode: "instance",
              attributes: [{
                shaderLocation: 1,
                offset: 0,
                format: "unorm8x4"
              }]
            }]
          },
          fragment: {
            module: pI,
            entryPoint: "fs",
            targets: [{
              format: iI
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        mI = (JI, iI) => {
          const pI = II.createBuffer({
            size: iI.byteLength,
            usage: JI | GPUBufferUsage.COPY_DST
          });
          return II.queue.writeBuffer(pI, 0, iI), pI
        },
        EI = mI(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        gI = mI(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        wI = mI(GPUBufferUsage.VERTEX, new Uint8Array(OI.flatMap((II => {
          let {
            color: JI
          } = II;
          return [...JI]
        })))),
        MI = mI(GPUBufferUsage.STORAGE, new Float32Array(OI.flatMap((II => {
          let {
            rect: JI
          } = II;
          return [...JI]
        })))),
        uI = II.createBindGroup({
          layout: rI.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: MI
            }
          }]
        }),
        xI = II => {
          II.setPipeline(rI), II.setBindGroup(0, uI), II.setVertexBuffer(0, EI), II.setVertexBuffer(1, wI), II.setIndexBuffer(gI, "uint16")
        };
      let kI = null;
      if (JI) {
        const JI = II.createRenderBundleEncoder({
          colorFormats: [iI],
          sampleCount: 4
        });
        xI(JI), JI.drawIndexedIndirect(mI(GPUBufferUsage.INDIRECT, new Uint32Array([6, YI, 0, 0, 0])), 0), kI = JI.finish()
      }
      const eI = [sI, sI],
        PI = II.createTexture({
          size: eI,
          format: iI,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        DI = II.createTexture({
          size: eI,
          format: iI,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        LI = II.createBuffer({
          size: dI * sI,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        XI = II.createCommandEncoder(),
        HI = XI.beginRenderPass({
          colorAttachments: [{
            view: PI.createView(),
            resolveTarget: DI.createView(),
            clearValue: {
              r: 0,
              g: 0,
              b: 0,
              a: 1
            },
            loadOp: "clear",
            storeOp: "discard"
          }]
        });
      return xI(HI), null === kI ? HI.drawIndexed(6, YI) : (HI.executeBundles([kI]), xI(HI)), HI.drawIndexed(6, 1, 0, 0, YI), HI.end(), XI.copyTextureToBuffer({
        texture: DI
      }, {
        buffer: LI,
        bytesPerRow: dI
      }, eI), II.queue.submit([XI.finish()]), null !== await II.popErrorScope() ? "error" : (await LI.mapAsync(GPUMapMode.READ), new Uint8Array(LI.getMappedRange().slice(0)))
    }
    async function lI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tI,
        pI = null,
        rI = !1;
      const mI = async () => {
        const iI = await II.requestAdapter({
          powerPreference: CI.d
        });
        if (null === iI) return "error";
        const mI = await iI.requestDevice();
        if (rI) return mI.destroy(), "timeout";
        pI = mI;
        const EI = pI.lost.then((() => "error")),
          gI = await Promise.race([UI(pI, JI), EI]);
        return "error" === gI ? "error" : function(II) {
          return !(II.length < dI * sI) && RI.every((JI => {
            let {
              x: iI,
              y: pI,
              color: rI
            } = JI;
            const mI = pI * dI + iI * TI;
            return rI.every(((JI, iI) => Math.abs(II[mI + iI] - JI) <= SI))
          }))
        }(gI) ? "pass" : "misdraw"
      };
      try {
        return await (0, VI.i)(mI(), iI, `the old Intel draw check didn't settle in ${iI/1e3} s`)
      } catch (gI) {
        return gI instanceof VI.d ? (rI = !0, "timeout") : (console.warn("The old Intel draw check failed.", gI), "error")
      } finally {
        var EI;
        null === (EI = pI) || void 0 === EI || EI.destroy()
      }
    }
    const vI = "oldIntelDrawCheck";

    function zI() {
      try {
        return new URLSearchParams(window.location.search).has(vI)
      } catch {
        return !1
      }
    }
    async function BI(II, JI) {
      const iI = navigator.gpu,
        pI = void 0 === iI ? "error" : await lI(iI, JI);
      return II && (0, nI.o)(pI, JI), console.info(`Old Intel draw check: ${pI}.`), pI
    }
    var IJ = iI(41831);
    const JJ = "bloxd-webgpuOffAfterLoss",
      iJ = "context:webgl",
      pJ = "probe:threw";

    function rJ(II) {
      return II.includes("Web page caused context loss and was blocked")
    }

    function mJ() {
      const II = document.createElement("canvas");
      let JI = "";
      II.addEventListener("webglcontextcreationerror", (II => {
        JI = II.statusMessage
      }));
      try {
        var iI, pI;
        null === (iI = II.getContext("webgl")) || void 0 === iI || null === (pI = iI.getExtension("WEBGL_lose_context")) || void 0 === pI || pI.loseContext()
      } catch (rI) {
        return String(rI)
      }
      return JI
    }

    function EJ(II) {
      let JI;
      try {
        JI = II.getContext("webgl", {
          powerPreference: CI.d
        })
      } catch {
        JI = null
      }
      if (null === JI) return null;
      let iI = null;
      try {
        const II = JI.getParameter(JI.MAX_TEXTURE_SIZE);
        iI = "number" === typeof II && II > 0 ? II : null
      } catch {
        iI = null
      }
      try {
        var pI;
        null === (pI = JI.getExtension("WEBGL_lose_context")) || void 0 === pI || pI.loseContext()
      } catch {}
      return iI
    }
    const gJ = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      wJ = "mali_valhall",
      MJ = "mali_bifrost",
      uJ = "adreno_6",
      xJ = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const kJ = new Set(["nvidia_pre_turing"]),
      eJ = new Set(["intel_gen7_8"]),
      PJ = new Set(["intel_gen11"]);

    function DJ(II, JI) {
      return eJ.has(JI) || "chrome_os" === II && PJ.has(JI)
    }
    const LJ = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const XJ = 2,
      HJ = new Set(["powervr_rogue"]);

    function qJ(II, JI) {
      if ("chrome_os" !== II) return !1;
      const iI = JI();
      return null !== iI && HJ.has((0, EI.j)(iI.vendor, iI.renderer))
    }

    function hJ(II) {
      return kJ.has(II)
    }

    function ZJ(II, JI, iI) {
      if ("android_qualcomm" === II && JI === uJ && "mobileAndroid" === iI) return "adreno6_webgl2";
      if (!gJ.has(II)) return null;
      if ("android_arm" === II && JI === MJ) return "bifrost_webgl2";
      if ("chromeos_intel" === II) return "cros_intel_webgl2";
      const pI = "windows_intel_low" === II ? xJ.get(JI) : void 0;
      return void 0 !== pI ? pI : "android_arm" === II && JI === wJ && "mobileAndroid" !== iI ? "webgpu_default" : "webgl_default"
    }

    function KJ(II) {
      return AJ((() => {
        var JI, iI, pI, rI;
        const gI = null !== (JI = null === (iI = II.info) || void 0 === iI ? void 0 : iI.vendor) && void 0 !== JI ? JI : "";
        return "windows" === (0, eI.getOperatingSystem)() && "" !== gI && "intel" !== (0, eI.normaliseGpuVendor)(gI) ? null : ((0, eI.seedGpuVendor)(gI), (0, KI.n)() ? "webgl_default" : ZJ((0, mI.g)(), function(II, JI, iI) {
          return iI !== MJ || "" !== II && !(0, EI.k)(II, MJ) ? (0, EI.i)(II, JI) : MJ
        }(gI, null !== (pI = null === (rI = II.info) || void 0 === rI ? void 0 : rI.architecture) && void 0 !== pI ? pI : "", (0, EI.n)()), DI.siteUsed))
      }))
    }

    function yJ(II) {
      return AJ((() => {
        var JI;
        const iI = function(II, JI, iI) {
          const pI = JI.architecture.toLowerCase(),
            rI = II => "" === pI || II.includes(pI);
          if ("windows" !== II || "amd" !== (0, eI.normaliseGpuVendor)(JI.vendor) || ![...LJ.values()].some(rI)) return !1;
          const EI = iI(),
            gI = null === EI ? void 0 : (0, mI.n)(EI.renderer),
            wI = void 0 === gI ? void 0 : LJ.get(gI);
          return void 0 !== wI && rI(wI)
        }(null !== (JI = (0, eI.pageOperatingSystem)()) && void 0 !== JI ? JI : "other", II, (() => {
          var II;
          return null !== (II = (0, CI.l)()) && void 0 !== II ? II : (0, CI.x)()
        }));
        if (!iI) return null;
        const rI = PI.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== rI && pI.rb.has(rI) ? "vega_webgl2" : rI
      }))
    }

    function cJ() {
      var II;
      return {
        gpu: null !== (II = navigator.gpu) && void 0 !== II ? II : null,
        webgl2: fI.f,
        webgl1: () => function(II) {
          let JI, iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AI.c;
          try {
            JI = II.getContext("webgl")
          } catch {
            JI = null
          }
          if (null === JI) return [iJ];
          const pI = [];
          try {
            for (const rI of iI.extensions) null === JI.getExtension(rI) && pI.push(rI);
            for (const [rI, mI] of Object.entries(iI.limits)) {
              const II = JI[rI],
                iI = "number" === typeof II ? JI.getParameter(II) : null;
              ("number" !== typeof iI || iI < mI) && pI.push(`limit:${rI}`)
            }
            const II = JI.getShaderPrecisionFormat(JI.VERTEX_SHADER, JI.HIGH_FLOAT);
            (null === II || II.precision < iI.vertexHighFloatBits) && pI.push("precision:vertex_high_float")
          } catch {
            pI.push(pJ)
          }
          try {
            var rI;
            null === (rI = JI.getExtension("WEBGL_lose_context")) || void 0 === rI || rI.loseContext()
          } catch {}
          return pI
        }(document.createElement("canvas")),
        webgl1First: () => VJ((() => qJ((0, eI.getOperatingSystem)(), CI.x))),
        offAfterLoss: II => VJ((() => II ? (0, HI.O)() : gI.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: cI.b,
        firefox148: yI.e,
        oldIntelDriver: II => VJ((() => (0, qI.f)(II))),
        intelGen9: II => VJ((() => (0, qI.q)(II))),
        storeIntelGen9Verdict: II => {
          XI.g.setItem(qI.K, II)
        },
        gpuClassWebGlArm: KJ,
        storeGpuClassVerdict: II => {
          XI.g.setItem(qI.G, II)
        },
        gpuClassOnWebGl: II => (0, ZI.c)(II),
        webGlDefaultFamily: II => {
          var JI;
          const iI = (0, EI.i)(II.vendor, II.architecture);
          return DJ(null !== (JI = (0, eI.pageOperatingSystem)()) && void 0 !== JI ? JI : "other", iI) || "vega_webgl2" === yJ(II)
        },
        storeWebGlDefaultFamilyVerdict: II => {
          XI.g.setItem(qI.S, II);
          const JI = VJ((() => {
            if ("chrome_os" !== (0, eI.pageOperatingSystem)()) return !1;
            const JI = XI.g.getItem(qI.G),
              iI = (0, CI.j)();
            return (0, hI.f)({
              gpuClass: (0, mI.g)(),
              webGpuSettingOn: !0 === XI.g.getItem(rI.Nc),
              classVerdict: JI,
              classVerdictOnWebGl: (0, ZI.c)(JI),
              familyVerdictOnWebGl: II,
              adapterFamily: null === iI ? null : (0, EI.i)(iI.vendor, iI.architecture)
            })
          }));
          (0, hI.j)(JI)
        },
        vegaWebGpuArm: yJ,
        storeOldIntelSeen: nI.c,
        oldIntelDefault: () => (0, nI.e)(),
        oldIntelDrawCheck: BI,
        drawsIndirect: (II, JI) => !0 !== AJ((() => JI ? TJ(II) : SJ(II, window.location.search))),
        oldIntelPassDirect: nI.f,
        drawCheckAsked: zI,
        override: () => {
          var II, JI;
          const iI = NJ();
          return CJ ??= null !== (II = null === iI || void 0 === iI ? void 0 : iI.from) && void 0 !== II ? II : null, null !== (JI = null === iI || void 0 === iI ? void 0 : iI.asked) && void 0 !== JI ? JI : null
        },
        claimed: () => {
          const II = bJ((0, MI.i)());
          return "webgpu" === II && (0, KI.n)() ? null : II
        },
        webGpuSetting: () => {
          if ((0, KI.n)()) return null;
          const II = XI.g.getItem(rI.Nc);
          return "boolean" === typeof II ? II : null
        },
        heldBack: () => ZI.g,
        storeHoldbackSpared: II => {
          XI.g.setItem(qI.B, II)
        },
        intelGen9OnWebGl: () => ZI.h,
        jk: () => VJ((() => (0, kI.f)(eI.featureFlags.settings.canUseShaderPacks))),
        windows: () => VJ((() => "windows" === (0, eI.getOperatingSystem)())),
        defaultCompatibility: oI.e
      }
    }

    function nJ() {
      var II, JI;
      return null !== (II = null === (JI = NJ(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === JI ? void 0 : JI.asked) && void 0 !== II ? II : null
    }
    let CJ = null;

    function FJ() {
      return CJ
    }

    function NJ() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, wI.r)("render") && "webgl1" === (0, wI.n)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const JI = [
        ["url", () => new URLSearchParams(window.location.search).get(xI.b)],
        ["key", () => XI.g.getItem(xI.f)],
        ["legacy", () => {
          const JI = localStorage.getItem(JJ);
          return null !== JI && II && localStorage.removeItem(JJ), "1" === JI ? "webgl2" : null
        }]
      ];
      for (const [iI, pI] of JI) {
        let II = null;
        try {
          II = bJ(pI())
        } catch {}
        if (null !== II) return {
          asked: II,
          from: iI
        }
      }
      return null
    }

    function AJ(II) {
      try {
        return II()
      } catch {
        return null
      }
    }

    function VJ(II) {
      try {
        return II()
      } catch {
        return !1
      }
    }

    function bJ(II) {
      return "lite" === II ? "webgpu" : "webgl2" === II || "babylon" === II ? "webgl" : null
    }

    function WJ(II) {
      return "none" === II || "compatibility_mode" === II
    }
    async function GJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cJ();
      const JI = await async function(II) {
        var JI, iI, pI, rI, mI, gI, wI, MI, uI, xI;
        const kI = fJ(II),
          {
            source: eI
          } = kI,
          PI = !kI.asked,
          DI = "gpu" in kI && kI.heldBack,
          LI = function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return DI && !WJ(II) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: eI
            } : {
              reason: II,
              adapter: JI,
              source: eI
            }
          };
        if (!("gpu" in kI)) return LI(kI.refused);
        let XI;
        try {
          XI = await (0, VI.i)((0, FI.i)(kI.gpu, {
            compatibility: oJ(II, kI)
          }), Pi, `requestAdapter didn't settle in ${Pi/1e3} s`)
        } catch {
          return LI("adapter_error")
        }
        if ("string" === typeof XI) return LI(XI);
        const {
          adapter: HI,
          compatibility: qI
        } = XI, hI = (0, FI.c)(HI);
        if ((0, FI.g)(HI)) return LI("software_adapter", hI);
        const ZI = II.windows() && hJ((0, EI.i)(hI.vendor, hI.architecture));
        if (II.storeHoldbackSpared(ZI), DI && !ZI) return LI("webgl_holdback");
        const KI = II.intelGen9(HI);
        II.storeIntelGen9Verdict(KI);
        const yI = KI ? null : II.gpuClassWebGlArm(HI);
        II.storeGpuClassVerdict(null !== yI && void 0 !== yI && yI);
        const cI = II.webGlDefaultFamily(hI);
        II.storeWebGlDefaultFamilyVerdict(cI);
        const CI = II.oldIntelDriver(HI);
        null === (JI = II.storeOldIntelSeen) || void 0 === JI || JI.call(II, CI);
        const NI = PI && CI ? null !== (iI = null === (pI = II.oldIntelDefault) || void 0 === pI ? void 0 : pI.call(II)) && void 0 !== iI ? iI : "webgl2" : null,
          AI = null === NI ? null : (0, nI.j)(NI);
        if (null !== AI) return LI(AI, hI);
        const bI = LI(null !== (rI = jJ(eI, {
            intelGen9: KI,
            webGlArm: yI,
            webGlDefaultFamily: cI
          }, II)) && void 0 !== rI ? rI : qI ? "compatibility_mode" : "none", hI),
          WI = WJ(bI.reason),
          GI = WI && null !== (mI = null === (gI = II.vegaWebGpuArm) || void 0 === gI ? void 0 : gI.call(II, hI)) && void 0 !== mI ? mI : null,
          jI = null === GI || "vega_webgl2" === GI ? bI : {
            ...bI,
            vegaArm: GI
          },
          oI = {
            backend: "webgpu",
            ...jI
          },
          fI = !WI || "check" !== NI && "passed" !== NI ? null : null === (wI = null === (MI = II.drawsIndirect) || void 0 === MI ? void 0 : MI.call(II, oI, !0)) || void 0 === wI || wI,
          sI = "passed" === NI && !0 === fI && !0 === (null === (uI = II.oldIntelPassDirect) || void 0 === uI ? void 0 : uI.call(II)),
          tI = WI && ("check" === NI || sI);
        if (WI && (tI || !0 === (null === (xI = II.drawCheckAsked) || void 0 === xI ? void 0 : xI.call(II)))) {
          var SI, TI, dI, aI;
          const JI = null === (SI = tI ? fI : null === (TI = II.drawsIndirect) || void 0 === TI ? void 0 : TI.call(II, oI, !1)) || void 0 === SI || SI;
          if ("pass" !== (null !== (dI = await (null === (aI = II.oldIntelDrawCheck) || void 0 === aI ? void 0 : aI.call(II, tI, JI))) && void 0 !== dI ? dI : "error")) return LI("old_intel_selftest", hI)
        }
        return jI
      }(II);
      if (WJ(JI.reason)) return {
        backend: "webgpu",
        ...JI
      };
      const iI = "webgl1" === II.override(),
        pI = "not_requested" === JI.reason && ("override" === JI.source || "claim" === JI.source),
        rI = !iI && !pI && II.webgl1First();
      if (!iI && !rI && II.webgl2()) return {
        backend: "webgl",
        ...JI
      };
      const mI = II.webgl1();
      return 0 === mI.length ? {
        backend: "webgl1",
        ...JI
      } : rI && II.webgl2() ? {
        backend: "webgl",
        ...JI
      } : {
        missing: mI
      }
    }

    function jJ(II, JI, iI) {
      let {
        intelGen9: pI,
        webGlArm: rI,
        webGlDefaultFamily: mI
      } = JI;
      return "default" !== II ? null : pI && iI.intelGen9OnWebGl() ? "intel_gen9" : null !== rI && iI.gpuClassOnWebGl(rI) ? "gpu_class_webgl" : mI ? "gpu_wasm_arm" : null
    }

    function oJ(II, JI) {
      let {
        source: iI
      } = JI;
      return "pack" === iI || "claim" === iI ? void 0 : (0, oI.k)(iI, II.defaultCompatibility)
    }

    function fJ(II) {
      const JI = II.override(),
        iI = II.webGpuSetting(),
        pI = null === JI && !0 !== iI && II.jk(),
        rI = null !== JI || null !== iI || pI ? null : II.claimed(),
        mI = null !== JI ? "override" : !0 === iI ? "setting" : pI ? "pack" : !1 === iI ? "setting" : null !== rI ? "claim" : "default",
        EI = function(II) {
          return "override" === II || "setting" === II
        }(mI);
      if ("webgl" === JI || "webgl1" === JI || "webgl" === rI || "setting" === mI && !1 === iI) return {
        source: mI,
        asked: EI,
        refused: "not_requested"
      };
      if (!II.gpu) return {
        source: mI,
        asked: EI,
        refused: "no_webgpu_api"
      };
      const gI = "default" === mI && II.heldBack();
      if (gI && !II.windows()) return {
        source: mI,
        asked: EI,
        refused: "webgl_holdback"
      };
      const wI = EI ? null : function(II, JI) {
        if (II.offAfterLoss(JI)) return "off_after_loss";
        if (II.fewWasmMemories()) return "few_wasm_memories";
        return II.firefox148() ? "firefox_148" : null
      }(II, "pack" === mI);
      return null !== wI ? {
        source: mI,
        asked: EI,
        refused: gI ? "webgl_holdback" : wI
      } : {
        source: mI,
        asked: EI,
        heldBack: gI,
        gpu: II.gpu
      }
    }
    let sJ = !1;
    async function tJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cJ();
      if (null === II) return null;
      const iI = await GJ(JI);
      return sJ = !("missing" in iI) && "webgpu" === iI.backend && "claim" === iI.source, "missing" in iI ? iI : {
        ...iI,
        load: II[iI.backend]
      }
    }

    function SJ(II, JI, iI) {
      var pI;
      return "webgpu" === II.backend && (null !== (pI = Ji(II, JI, "indirectDraws", "off", "on")) && void 0 !== pI ? pI : TJ(II, iI))
    }

    function TJ(II, JI) {
      return "vega_webgpu_no_indirect" === II.vegaArm || (!(null === II.adapter || !(0, qI.u)(II.adapter, JI) || "gen9_no_indirect" !== PI.c.intel_gen9_indirect_v1) || (!(null === II.adapter || !(0, qI.r)(II.adapter, JI)) || null))
    }
    async function dJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cJ().gpu,
        pI = arguments.length > 3 ? arguments[3] : void 0;
      const rI = SJ(II, JI, pI);
      if (null !== rI) return rI;
      if (null === iI) return !1;
      try {
        var mI;
        const II = await (0, VI.i)(iI.requestAdapter({
          powerPreference: "low-power"
        }).then((async II => (null !== II && await (0, FI.e)(II), II))), Pi, `the low-power requestAdapter didn't settle in ${Pi/1e3} s`);
        return (0, qI.r)(null !== (mI = null === II || void 0 === II ? void 0 : II.info) && void 0 !== mI ? mI : {}, pI)
      } catch (EI) {
        return EI instanceof VI.d
      }
    }

    function aJ(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, eI.pageOperatingSystem)();
      if ("webgpu" !== II.backend) return !1;
      const rI = Ji(II, JI, "terrainFetch", "texture", "storage");
      return null !== rI ? rI : null !== II.adapter && ((0, qI.m)(II.adapter, iI) || (0, qI.k)(II.adapter, pI))
    }

    function OJ(II, JI) {
      if ("webgpu" !== II.backend) return !1;
      const iI = Ji(II, JI, "skyOrder", "early", "last");
      return null !== iI ? iI : null !== II.adapter && (0, EI.i)(II.adapter.vendor, II.adapter.architecture) === wJ
    }
    const YJ = new Set(["android", "chrome_os", "linux"]);

    function RJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, eI.pageOperatingSystem)();
      if ("webgpu" !== II.backend) return !1;
      const pI = Ji(II, JI, "uploadCopies", "off", "on");
      return null !== pI ? pI : !("compatibility_mode" !== II.reason || null === iI || !YJ.has(iI)) || null !== II.adapter && "powervr_rogue" === (0, EI.i)(II.adapter.vendor, II.adapter.architecture)
    }

    function QJ(II, JI, iI) {
      if ("webgpu" !== II.backend) return !1;
      const pI = Ji(II, JI, "sceneDepth", "off", "on");
      return null !== pI ? pI : null !== II.adapter && (0, qI.n)(II.adapter, iI)
    }

    function UJ(II, JI) {
      return "webgl" === II.backend ? Ji(II, JI, "instancedTerrain", "1", "0") : null
    }

    function lJ(II, JI) {
      return "webgl" === II.backend ? Ji(II, JI, "lifeformFold", "1", "0") : null
    }

    function vJ(II, JI) {
      if ("webgl" === II.backend) {
        const iI = !0 === Ji(II, JI, "glFenceTrim", "on", "off"),
          pI = !0 === Ji(II, JI, "constantArrays", "on", "off");
        return (iI ? jI.h : 0) | (pI ? jI.d : 0)
      }
      if ("webgpu" === II.backend) {
        return (!0 === Ji(II, JI, "gpuWorkDoneTrim", "on", "off") ? jI.l : 0) | ("vega_webgpu_pacing" === II.vegaArm ? jI.o : 0)
      }
      return 0
    }

    function zJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, eI.pageOperatingSystem)();
      if ("webgl" !== II.backend) return 0;
      const pI = Ji(II, JI, "vaoPool", "1", "0");
      if (!(null !== pI && void 0 !== pI ? pI : "ios" === iI)) return 0;
      const rI = !0 === Ji(II, JI, "vaoPoolSize", "256", "64");
      return jI.r | (rI ? jI.q : 0)
    }

    function BJ(II, JI) {
      return "webgpu" !== II.backend || JI && (null === II.adapter || !(0, HI.S)(II.adapter))
    }

    function Ii(II, JI, iI, pI) {
      const rI = new URLSearchParams(JI).get(iI),
        mI = null !== rI && void 0 !== rI ? rI : null === II ? null : (0, MI.f)(iI);
      return null !== mI && pI(mI) ? (sJ ||= null === rI && "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), mI) : null
    }

    function Ji(II, JI, iI, pI, rI) {
      const mI = Ii(II, JI, iI, (II => II === pI || II === rI));
      return null === mI ? null : mI === pI
    }

    function ii(II) {
      return null !== II && "missing" in II
    }

    function ri(II) {
      return 1 === II.missing.length && II.missing[0] === iJ
    }

    function mi(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !wi(),
        iI = arguments.length > 2 ? arguments[2] : void 0;
      return JI ? function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gI.d,
          iI = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const pI = "start_failed" === II || "pipeline_failed" === II,
            rI = (0, IJ.i)(II, iI),
            mI = JI.turnOffWebGpuAfterDeviceLoss(pI ? "visible" : (0, HI.n)((0, LI.i)()), pI, rI);
          return sJ && (0, MI.r)("webgpuLoss"), JI.isWebGpuOffAfterLoss() && "webgpu" === bJ(XI.g.getItem(xI.f)) && XI.g.removeItem(xI.f), (0, wI.r)("webgpuloss") && (0, uI.d)((JI => {
            var iI;
            JI.noteWebGpuLoss("wasm", mI ? II : `${II}, which storage didn't keep`, null !== (iI = rI.message) && void 0 !== iI ? iI : null)
          })), mI
        } catch {
          return !1
        }
      }(II, gI.d, iI) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Ei = "framePacing";

    function gi(II, JI) {
      const iI = Ii("webgpu" === (null === JI || void 0 === JI ? void 0 : JI.backend) ? JI : null, II, Ei, (II => /^\d{1,9}$/.test(II)));
      return null !== iI ? Number(iI) : "webgpu" === (null === JI || void 0 === JI ? void 0 : JI.backend) && "vega_webgpu_pacing" === JI.vegaArm ? XJ : void 0
    }

    function wi() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === bJ(new URLSearchParams(II).get(xI.b))
      } catch {
        return !1
      }
    }

    function Mi(II) {
      return !!ui(II) || II instanceof Error && !(II instanceof WebAssembly.RuntimeError) && II.message.startsWith(`${NI.n.RenderSurfaceUnusable}:`)
    }

    function ui(II) {
      const {
        name: JI,
        message: iI
      } = null !== II && void 0 !== II ? II : {};
      return "InvalidStateError" === JI && "string" === typeof iI && iI.startsWith("GPUDevice.")
    }

    function xi(II) {
      const JI = II;
      return "function" === typeof JI.R7 && "function" === typeof JI.J9 ? JI : null
    }

    function ki(II) {
      return "function" === typeof II.ge ? II : null
    }
    const ei = "openRenderer";
    const Pi = 5e3,
      Di = 15e3;
    async function Li(II, JI, iI, pI, rI, mI) {
      const EI = () => (0, VI.i)(function(II, JI, iI, pI, rI, mI) {
          const EI = (0, bI.g)(II, JI, (() => II.ge(iI, pI, rI, mI.indirectHangs, mI.storagePullBreaks, mI.splitPassBreaks, mI.earlySky, mI.instancedTerrain, mI.cellLight, mI.framesAhead, mI.webGpuRestores, mI.bufferCopiesCrash, mI.khrWarmLinks, mI.heldFrames, mI.lifeformFold, mI.underwaterTwins, mI.khrWarmGate, mI.iosWebKit15))),
            {
              firstVertex: gI
            } = mI;
          return void 0 === gI ? EI : EI.then((II => ((0, GI.c)(iI, gI), II)))
        }(II, JI, iI, pI, rI, mI), Di, `${NI.n.RenderSurfaceUnusable}: the renderer didn't open in ${Di/1e3} s`, Hi),
        gI = new WI.g(iI);
      try {
        return await EI()
      } catch (wI) {
        if (!(0, WI.h)(wI)) throw wI;
        const II = await gI.waitForRestore();
        if ("restored" !== II) throw wI.message += "not_restored" === II ? `; not restored in ${WI.d/1e3} s` : "; no loss event", wI;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await EI()
      } finally {
        gI.stop()
      }
    }
    async function Xi(II, JI, iI, pI, rI, mI) {
      if ("function" !== typeof II.EJI) throw new Error("this core has no set_renderer");
      const EI = await Li(JI, ei, iI, rI, pI, mI);
      try {
        II.EJI(EI)
      } catch (gI) {
        throw Hi(EI), gI
      }
    }

    function Hi(II) {
      try {
        II.free()
      } catch {}
    }
  },
  41801: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    const pI = {
      extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
      limits: {
        MAX_VERTEX_ATTRIBS: 16,
        MAX_TEXTURE_SIZE: 2048,
        MAX_TEXTURE_IMAGE_UNITS: 8,
        MAX_VARYING_VECTORS: 8,
        MAX_VERTEX_UNIFORM_VECTORS: 128,
        MAX_FRAGMENT_UNIFORM_VECTORS: 34
      },
      vertexHighFloatBits: 23
    }
  },
  41837: (II, JI, iI) => {
    iI.d(JI, {
      d: () => eI,
      h: () => DI,
      k: () => mI
    });
    var pI = iI(7672),
      rI = iI(5807);

    function mI() {
      return (0, rI.i)() ? "low" : "classic"
    }
    const EI = {
        classic: 0,
        low: 1
      },
      gI = 0,
      wI = 1,
      MI = 2,
      uI = 3,
      xI = {
        [wI]: "another build's",
        [MI]: "altered",
        [uI]: "not a look's file"
      },
      kI = {};

    function eI(II) {
      const JI = kI[II] ??= ("low" === II ? iI.e(47).then((() => iI.t(46946, 17))) : iI.e(46).then((() => iI.t(46953, 17)))).then((II => {
        let {
          default: JI
        } = II;
        return JI
      }));
      return JI.catch((() => {
        kI[II] === JI && delete kI[II]
      })), JI
    }
    class PI {
      constructor(II) {
        this.module = II, this.loading = {}
      }
      UH() {
        return this.module.UH()
      }
      loaded(II) {
        return this.module.fJI(EI[II])
      }
      ensure(II) {
        if (this.loaded(II)) return Promise.resolve();
        const JI = this.loading[II] ??= eI(II).then((JI => {
          var iI;
          const rI = this.module.sJI(EI[II], JI);
          if (rI !== gI) throw rI === MI && (0, pI.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${II} look's file was refused (${null!==(iI=xI[rI])&&void 0!==iI?iI:rI})`)
        }));
        return JI.catch((() => {
          this.loading[II] === JI && delete this.loading[II]
        })), JI
      }
    }

    function DI(II) {
      const JI = II;
      return "function" !== typeof JI.sJI || "function" !== typeof JI.fJI ? null : new PI(JI)
    }
  },
  41815: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      g: () => EI,
      h: () => rI,
      l: () => mI
    });
    const pI = 1e4;

    function rI(II) {
      return II instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(II.message)
    }

    function mI(II) {
      return II instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(II.message)
    }
    class EI {
      constructor(II) {
        var JI, iI;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = II => {
          var JI;
          II.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (JI = this.wake) || void 0 === JI || JI.call(this)
        }, this.onRestored = () => {
          var II;
          this.restoredSeen = !0, null === (II = this.wake) || void 0 === II || II.call(this)
        };
        const pI = II;
        this.target = "function" === typeof(null === pI || void 0 === pI ? void 0 : pI.addEventListener) && "function" === typeof pI.removeEventListener ? pI : null, null === (JI = this.target) || void 0 === JI || JI.addEventListener("webglcontextlost", this.onLost), null === (iI = this.target) || void 0 === iI || iI.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const II = Date.now();
        return new Promise((JI => {
          let iI = null;
          const rI = II => {
              this.wake = null, null !== iI && clearTimeout(iI), JI(II)
            },
            mI = () => {
              if (this.restoredSeen) return void rI("restored");
              null !== iI && clearTimeout(iI);
              const JI = Date.now() - II,
                EI = this.lossSeen ? pI : 1e3;
              JI >= EI ? rI(this.lossSeen ? "not_restored" : "no_loss_event") : iI = setTimeout(mI, EI - JI)
            };
          this.wake = mI, mI()
        }))
      }
      stop() {
        var II, JI;
        this.wake = null, null === (II = this.target) || void 0 === II || II.removeEventListener("webglcontextlost", this.onLost), null === (JI = this.target) || void 0 === JI || JI.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41821: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      h: () => wI,
      l: () => MI,
      o: () => eI,
      q: () => kI,
      r: () => xI,
      v: () => DI,
      z: () => PI
    });
    var pI = iI(853),
      rI = iI(114);
    const mI = 1,
      EI = 2,
      gI = 3,
      wI = 4,
      MI = 8,
      uI = 16,
      xI = 32,
      kI = 64,
      eI = 128;

    function PI(II, JI) {
      return 0 === JI ? II : (null !== II && void 0 !== II ? II : 0) | JI
    }

    function DI(II) {
      var JI;
      const iI = (0, rI.pageOperatingSystem)();
      return null !== (JI = function(II, JI, iI, pI) {
        if ("android" === JI && !iI) return "flush" === pI ? "webgl" === II ? mI : void 0 : "pause_compiles" !== pI || "webgl" !== II && "webgpu" !== II ? void 0 : EI
      }(II, iI, (0, rI.isMobileApp)(), pI.c.android_held_frames_v1)) && void 0 !== JI ? JI : function(II, JI, iI) {
        return "windows" !== JI || "webgl" !== II && "webgpu" !== II || "capped" !== iI ? void 0 : gI
      }(II, iI, pI.c.cpu_warm_links_v1)
    }
  },
  41784: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mJ,
      e: () => zI,
      f: () => xJ,
      h: () => UI,
      l: () => eJ,
      n: () => MJ,
      o: () => QI,
      q: () => vI,
      r: () => YI,
      v: () => JJ,
      w: () => pJ,
      x: () => qJ,
      z: () => HJ,
      A: () => wJ,
      B: () => BI,
      C: () => EJ,
      F: () => hJ,
      I: () => gJ,
      M: () => PJ,
      Q: () => uJ,
      S: () => rJ,
      V: () => ZJ
    });
    var pI = iI(139),
      rI = iI(12),
      mI = iI(6623),
      EI = iI(114),
      gI = iI(841),
      wI = iI(2525),
      MI = iI(1051),
      uI = iI(32),
      xI = iI(2518),
      kI = iI(1029),
      eI = iI(41789),
      PI = iI(41837),
      DI = iI(41817),
      LI = iI(41839),
      XI = iI(41821),
      HI = iI(853),
      qI = iI(41860);
    const hI = 1,
      ZI = new Set(["intel_gen7_8", "intel_gen9"]),
      KI = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      yI = ZI;

    function cI(II) {
      return function(II, JI, iI, pI) {
        if ("webgl" !== II || "windows" !== JI) return;
        const rI = pI();
        return null !== rI && (ZI.has(rI) || KI.has(rI) && "capped" === iI) ? hI : void 0
      }(II.backend, (0, EI.pageOperatingSystem)(), HI.c.khr_warm_links_v1, (() => (0, qI.d)(II)))
    }

    function nI(II) {
      return function(II, JI, iI) {
        if ("android" === JI) return !1;
        if ("webgl" !== II || "windows" !== JI) return;
        const pI = iI();
        return (null === pI || !yI.has(pI)) && void 0
      }(II.backend, (0, EI.pageOperatingSystem)(), (() => (0, qI.d)(II)))
    }
    var CI = iI(41862),
      FI = (iI(41903), iI(42033)),
      NI = iI(986),
      AI = iI(991),
      VI = iI(870),
      bI = iI(926);
    const WI = new Set(["windows", "macos", "chrome_os"]);

    function GI() {
      const II = (0, EI.getOperatingSystem)();
      if ((0, EI.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === II ? "ios" : "other",
        os: II
      };
      if (!(0, EI.isBlink)() || !WI.has(II)) return null;
      const JI = (0, gI.t)();
      if (!JI || "none" !== (0, bI.e)(JI)) return null;
      const iI = (0, AI.j)(JI.vendor, JI.renderer),
        pI = (0, NI.q)("");
      return "unknown" === iI || "other" === iI || null === pI ? null : {
        vendor: (0, EI.normaliseGpuVendor)(JI.vendor),
        family: iI,
        gpuClass: pI,
        os: II
      }
    }

    function jI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, eI.g)(),
          override: () => (0, eI.N)(!1)
        },
        JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GI;
      try {
        const iI = JI();
        if (null === iI) return !1;
        const pI = (0, eI.zb)(II);
        if (!("gpu" in pI) || pI.heldBack && (!II.windows() || !(0, eI.n)(iI.family))) return !1;
        if ("windows" === iI.os && "qualcomm" === iI.vendor && void 0 === (0, eI.j)(II, pI)) return !1;
        const rI = "windows" === iI.os && "intel_gen9" === iI.family,
          mI = {
            intelGen9: rI,
            webGlArm: rI ? null : (0, eI.m)(iI.gpuClass, iI.family, VI.siteUsed),
            webGlDefaultFamily: (0, eI.ob)(iI.os, iI.family)
          };
        return null === (0, eI.k)(pI.source, mI, II)
      } catch (iI) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", iI), !1
      }
    }
    var oI = iI(41883),
      fI = iI(2322),
      sI = iI(1076);

    function tI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (II) {
        case "override":
          return `override:${null!==JI&&void 0!==JI?JI:"unknown"}`;
        case "setting":
          return `setting:${(0,sI.k)(!1,iI)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return II;
        default:
          return II
      }
    }
    var SI = iI(41829);
    const TI = "wasmJoinBuild";
    let dI = null,
      aI = null,
      OI = null;

    function YI(II) {
      OI = II
    }
    let RI = !1;

    function QI() {
      RI = !0
    }

    function UI() {
      return RI
    }
    let lI = !1;

    function vI() {
      lI = !0
    }

    function zI() {
      return lI
    }

    function BI() {
      return OI
    }
    let IJ = null;

    function JJ(II) {
      IJ = II, (0, MI.b)(II), xI.c.noteOpened()
    }
    const iJ = "wasmClientRenderLost";

    function pJ() {
      uI.k.setItem(iJ, !0)
    }

    function rJ() {
      return !0 === uI.k.getItem(iJ)
    }

    function mJ() {
      IJ = null
    }

    function EJ() {
      return IJ
    }

    function gJ() {
      if (null === dI) {
        uI.g.removeItem("wasmLastPick"), uI.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, MI.k)(), dI = (0, kI.i)().then((() => (0, eI.D)(CI.d))).then((II => (xI.c.notePick(II, (0, EI.pageOperatingSystem)()), function(II) {
          if (null !== II && !("missing" in II) && "not_requested" === II.reason) try {
            (0, fI.c)({
              id: "device.webgpu_not_requested",
              value: tI(II.source, (0, eI.J)())
            })
          } catch (JI) {
            console.error("Failed to report device.webgpu_not_requested", JI)
          }
        }(II), null === II || (0, eI.s)(II) || (aI = FI.d[II.backend], rI.d.followGameGpu("webgpu" === II.backend ? II.adapter : null), "webgpu" === II.backend && (0, oI.h)()), II)))
      }
      return dI
    }

    function wJ() {
      return aI
    }

    function MJ(II) {
      return II ? II.load() : Promise.resolve().then((function() {
        var II = new Error("Cannot find module '@bloxd/wasm/client'");
        throw II.code = "MODULE_NOT_FOUND", II
      })).then((II => II.bloxdWasmClient))
    }

    function uJ(II) {
      uI.g.setItem(TI, II)
    }

    function xJ() {
      return null !== uI.g.getItem(TI)
    }

    function kJ(II, JI) {
      const iI = uI.g.getItem(TI);
      return null === iI ? function(II) {
        if (!1 === (0, gI.q)()) return "webgl1";
        if (void 0 !== (0, pI.b)(II, "webgpu") && jI()) return "webgpu";
        return function() {
          try {
            return (0, eI.sb)((0, EI.getOperatingSystem)(), gI.l)
          } catch (II) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", II), !1
          }
        }() ? "webgl1" : "webgl"
      }(II) : "none" === iI ? null : "string" === typeof iI && void 0 !== (0, pI.b)(II, iI) ? iI : (JI && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(iI)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function eJ() {
      if (null === CI.d) return MJ(null);
      const II = kJ(CI.d, !0);
      return "webgl" === II && (0, PI.d)((0, PI.k)()).catch((() => {})), null === II ? null : CI.d[II]()
    }

    function PJ() {
      if (null !== dI || null === CI.d) return;
      const II = kJ(CI.d, !1);
      ("webgl" === II || "webgpu" === II && (0, gI.m)()) && (0, SI.e)()
    }
    let DJ = null,
      LJ = null,
      XJ = null;

    function HJ() {
      return DJ ??= gJ().then((async II => {
        const JI = null !== II && !(0, eI.s)(II),
          iI = JI ? cI(II) : void 0,
          pI = {
            indirectHangs: JI && await (0, eI.T)(II, window.location.search),
            storagePullBreaks: JI && (0, eI.cb)(II, window.location.search),
            splitPassBreaks: JI && (0, eI.ab)(II, window.location.search),
            earlySky: JI && (0, eI.S)(II, window.location.search),
            instancedTerrain: JI ? (0, eI.U)(II, window.location.search) : null,
            cellLight: JI && await (0, mI.e)("cellLight"),
            framesAhead: (0, eI.l)(window.location.search, JI ? II : null),
            webGpuRestores: !JI || (0, eI.jb)(II, (0, LI.d)()),
            bufferCopiesCrash: JI && (0, eI.P)(II, window.location.search),
            firstVertex: JI ? (0, DI.d)(II.backend, window.location.search) : void 0,
            khrWarmLinks: iI,
            khrWarmGate: (rI = iI, function(II, JI) {
              return (void 0 === II || "gate_off" !== JI) && void 0
            }(rI, HI.c.khr_warm_gate_v1)),
            underwaterTwins: JI ? nI(II) : void 0,
            heldFrames: JI ? (0, XI.z)((0, XI.v)(II.backend), (0, eI.$)(II, window.location.search) | (0, eI.fb)(II, window.location.search)) : void 0,
            lifeformFold: JI ? (0, eI.W)(II, window.location.search) : null,
            iosWebKit15: JI ? (0, wI.d)() : void 0
          };
        var rI;
        return LJ = pI.indirectHangs, XJ = !pI.webGpuRestores, pI
      })), DJ
    }

    function qJ() {
      return LJ
    }

    function hJ() {
      return XJ
    }
    async function ZJ() {
      const II = null === dI ? null : await dI;
      return null !== II && (0, eI.s)(II) && (dI = null, DJ = null, LJ = null, XJ = null), gJ()
    }
  },
  41817: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      d: () => mI
    });
    var pI = iI(991);
    const rI = "provokingVertex";

    function mI(II, JI) {
      if ("webgl" !== II) return;
      const iI = new URLSearchParams(JI).get(rI);
      return "first" === iI || "last" !== iI && null
    }
    const EI = new WeakSet;

    function gI(II, JI) {
      var iI, rI;
      let mI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (iI = null === (rI = globalThis.navigator) || void 0 === rI ? void 0 : rI.userAgent) && void 0 !== iI ? iI : "";
      try {
        !1 === JI || EI.has(II) || (EI.add(II), II.addEventListener("webglcontextrestored", (() => {
          gI(II, JI, mI)
        })));
        const iI = II.getContext("webgl2");
        if (null === iI || iI.isContextLost()) return !1;
        if (!(null !== JI && void 0 !== JI ? JI : function(II, JI) {
            var iI, rI;
            const mI = II.getExtension("WEBGL_debug_renderer_info");
            if (null === mI) return !1;
            return function(II, JI, iI) {
              return iI.includes("Windows") && "adreno_6" === (0, pI.j)(II, JI)
            }(String(null !== (iI = II.getParameter(mI.UNMASKED_VENDOR_WEBGL)) && void 0 !== iI ? iI : ""), String(null !== (rI = II.getParameter(mI.UNMASKED_RENDERER_WEBGL)) && void 0 !== rI ? rI : ""), JI)
          }(iI, mI))) return !1;
        const rI = iI.getExtension("WEBGL_provoking_vertex");
        return null !== rI && (rI.provokingVertexWEBGL(rI.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (wI) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", wI), !1
      }
    }
  },
  41831: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      e: () => gI,
      i: () => uI,
      l: () => EI
    });
    var pI = iI(1058),
      rI = iI(1069);
    let mI;

    function EI(II) {
      var JI;
      const iI = mI;
      return mI = void 0, null !== (JI = wI(II)) && void 0 !== JI ? JI : iI
    }

    function gI(II) {
      try {
        const JI = wI(II);
        void 0 !== JI && (mI = JI, (0, rI.f)((0, pI.q)(JI.reason, JI.message)))
      } catch (JI) {
        console.warn("Couldn't keep the WebGPU loss's cause", JI)
      }
    }

    function wI(II) {
      var JI;
      const iI = null === II || void 0 === II || null === (JI = II.B3) || void 0 === JI ? void 0 : JI.call(II),
        pI = null === II || void 0 === II ? void 0 : II.K3();
      if (void 0 === pI) return;
      const rI = new Error(pI);
      return void 0 !== iI && (rI.reason = iI), rI
    }

    function MI(II) {
      return II instanceof Error ? II : void 0
    }

    function uI(II, JI) {
      return "lost" !== II && "frames_refused" !== II ? {} : (0, pI.q)("frames_refused" === II ? II : null === JI || void 0 === JI ? void 0 : JI.reason, null === JI || void 0 === JI ? void 0 : JI.message)
    }
  },
  41862: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      d: () => mI
    });
    var pI = iI(41864);
    const rI = new WeakSet;
    const mI = {
        webgpu: async () => (function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === II || rI.has(II.prototype)) return;
          rI.add(II.prototype);
          const JI = II.prototype.requestDevice;
          II.prototype.requestDevice = function(II) {
            var iI;
            const rI = null !== (iI = null === II || void 0 === II ? void 0 : II.requiredLimits) && void 0 !== iI ? iI : {},
              mI = Object.keys(rI).filter((II => !(II in this.limits)));
            if (0 === mI.length) return JI.call(this, II);
            const EI = Object.fromEntries(Object.entries(rI).filter((II => {
              let [JI] = II;
              return JI in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${mI.join(", ")}`), (0, pI.reportDroppedRequiredLimits)(mI), JI.call(this, {
              ...II,
              requiredLimits: EI
            })
          }
        }(), (await iI.e(8).then((() => iI(46955)))).bloxdWasmWebgpu),
        webgl: async () => (await iI.e(6).then((() => iI(46965)))).bloxdWasmWebgl,
        webgl1: async () => (await iI.e(7).then((() => iI(46976)))).bloxdWasmWebgl1
      },
      EI = async () => (await iI.e(5).then((() => iI(46984)))).compileAnimationPackInWasm
  },
  41860: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI
    });
    var pI = iI(991),
      rI = iI(114),
      mI = iI(841);
    const EI = new Set(["android", "ios"]);
    let gI = null;

    function wI() {
      return gI ??= function() {
        let II = null;
        try {
          var JI, iI, rI;
          const EI = document.createElement("canvas"),
            gI = {
              powerPreference: mI.d
            };
          if (II = null !== (JI = EI.getContext("webgl2", gI)) && void 0 !== JI ? JI : EI.getContext("webgl", gI), !II) return null;
          const wI = II.getExtension("WEBGL_debug_renderer_info");
          if (!wI) return "unknown";
          const MI = String(null !== (iI = II.getParameter(wI.UNMASKED_RENDERER_WEBGL)) && void 0 !== iI ? iI : "");
          return "" === MI ? "unknown" : (0, pI.j)(String(null !== (rI = II.getParameter(wI.UNMASKED_VENDOR_WEBGL)) && void 0 !== rI ? rI : ""), MI)
        } catch {
          return null
        } finally {
          try {
            var EI, gI;
            null === (EI = II) || void 0 === EI || null === (gI = EI.getExtension("WEBGL_lose_context")) || void 0 === gI || gI.loseContext()
          } catch {}
        }
      }(), gI
    }

    function MI(II) {
      const JI = (0, rI.pageOperatingSystem)();
      return null === JI ? null : function(II, JI, iI) {
        const rI = "software_adapter" === II.reason ? null : II.adapter,
          mI = null === rI || "" === rI.vendor ? null : (0, pI.i)(rI.vendor, rI.architecture);
        return null !== mI && "other_intel" !== mI ? mI : EI.has(JI) ? null : iI()
      }(II, JI, wI)
    }
  },
  38906: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      g: () => uI,
      k: () => MI
    });
    var pI = iI(991),
      rI = iI(114),
      mI = iI(836),
      EI = iI(1082);
    const gI = new Set;

    function wI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gI;
      if (EI.g) return;
      const JI = (0, rI.pageOperatingSystem)();
      if ("android" !== JI && "windows" !== JI) return;
      if ("windows" === JI) {
        if ((0, EI.c)("webgl_default")) return;
        return II => "qualcomm" === (0, rI.normaliseGpuVendor)((0, mI.c)(II).vendor)
      }
      const iI = (0, pI.n)();
      return null !== iI && II.has(iI) ? II => (0, pI.k)((0, mI.c)(II).vendor, iI) : void 0
    }

    function MI(II, JI) {
      return "override" === II ? () => !0 : JI()
    }
    async function uI() {
      try {
        const II = wI(),
          JI = navigator.gpu;
        if (void 0 === II || void 0 === JI) return !1;
        const iI = await (0, mI.i)(JI, {
          seed: !1,
          compatibility: II
        });
        return "string" !== typeof iI && iI.compatibility && !(0, mI.g)(iI.adapter)
      } catch (II) {
        return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
      }
    }
  },
  41829: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      f: () => wI
    });
    var pI = iI(841);
    let rI = !1;

    function mI() {
      let II = null;
      try {
        return II = document.createElement("canvas").getContext("webgl2"), null !== II
      } catch {
        return !1
      } finally {
        try {
          var JI, iI;
          null === (JI = II) || void 0 === JI || null === (iI = JI.getExtension("WEBGL_lose_context")) || void 0 === iI || iI.loseContext()
        } catch {}
      }
    }

    function EI() {
      "hidden" === document.visibilityState && (rI = !1, document.removeEventListener("visibilitychange", EI))
    }

    function gI() {
      rI || "visible" !== document.visibilityState || !(0, pI.m)() && !mI() || (rI = !0, document.addEventListener("visibilitychange", EI))
    }

    function wI() {
      return rI || mI()
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);