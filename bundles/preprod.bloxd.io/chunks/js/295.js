export const id = 295;
export const ids = [295];
export const modules = {
  41380: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      e: () => SO
    });
    const TO = "renderer",
      SO = "bloxdRenderer"
  },
  41373: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => gM,
      e: () => xD,
      i: () => uD,
      m: () => xM,
      q: () => sD,
      u: () => lD,
      w: () => ND,
      z: () => IM,
      B: () => ZD,
      D: () => CD,
      E: () => QM,
      F: () => MM,
      G: () => TM,
      K: () => aM,
      O: () => kM,
      R: () => PM,
      S: () => hD,
      T: () => WD,
      U: () => jD,
      Y: () => AD,
      Z: () => tD,
      ab: () => mD,
      cb: () => JD,
      gb: () => vD,
      hb: () => VD,
      ib: () => LM,
      lb: () => bD,
      ob: () => oD,
      sb: () => BD,
      wb: () => GD,
      yb: () => nD,
      zb: () => SD,
      Ab: () => SM,
      Bb: () => PD,
      Fb: () => wD,
      Ib: () => uM,
      Jb: () => dD,
      Qb: () => ID,
      Nb: () => HD
    });
    var TO = MO(754),
      SO = MO(383),
      HO = MO(897),
      IO = MO(901),
      uO = MO(13),
      kO = MO(1687),
      aO = MO(1636),
      QO = MO(6945),
      LO = MO(41380),
      gO = MO(5684),
      zO = MO(96),
      EO = MO(748),
      PO = MO(761),
      xO = MO(972),
      XO = MO(27),
      pO = MO(964),
      wO = MO(720),
      CO = MO(5699),
      ZO = MO(1e3),
      KO = MO(1022),
      UO = MO(945),
      sO = MO(957),
      AO = MO(741),
      RO = MO(732),
      jO = MO(727),
      eO = MO(7740),
      yO = MO(41389),
      iO = MO(1093),
      YO = MO(41394),
      WO = MO(41400),
      fO = MO(41402),
      NO = MO(41407),
      lO = MO(38891),
      dO = MO(41409);
    const qO = 64,
      hO = 5e3,
      rO = 8,
      cO = 4,
      JO = qO * cO,
      BO = [0, 0, 0, 255],
      mO = [{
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
      FO = 4,
      tO = [{
        x: 16,
        y: 16,
        color: mO[0].color
      }, {
        x: 48,
        y: 16,
        color: mO[1].color
      }, {
        x: 16,
        y: 48,
        color: mO[2].color
      }, {
        x: 48,
        y: 48,
        color: mO[3].color
      }, {
        x: 28,
        y: 28,
        color: mO[4].color
      }, {
        x: 35,
        y: 35,
        color: mO[4].color
      }, {
        x: 0,
        y: 0,
        color: BO
      }, {
        x: 63,
        y: 63,
        color: BO
      }, {
        x: 1,
        y: 32,
        color: BO
      }, {
        x: 32,
        y: 1,
        color: BO
      }, {
        x: 32,
        y: 62,
        color: BO
      }, {
        x: 62,
        y: 32,
        color: BO
      }],
      oO = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function vO(OO, DO) {
      const MO = "rgba8unorm";
      OO.pushErrorScope("validation");
      const TO = OO.createShaderModule({
          code: oO
        }),
        SO = OO.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: TO,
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
            module: TO,
            entryPoint: "fs",
            targets: [{
              format: MO
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        HO = (DO, MO) => {
          const TO = OO.createBuffer({
            size: MO.byteLength,
            usage: DO | GPUBufferUsage.COPY_DST
          });
          return OO.queue.writeBuffer(TO, 0, MO), TO
        },
        IO = HO(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        uO = HO(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        kO = HO(GPUBufferUsage.VERTEX, new Uint8Array(mO.flatMap((OO => {
          let {
            color: DO
          } = OO;
          return [...DO]
        })))),
        aO = HO(GPUBufferUsage.STORAGE, new Float32Array(mO.flatMap((OO => {
          let {
            rect: DO
          } = OO;
          return [...DO]
        })))),
        QO = OO.createBindGroup({
          layout: SO.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: aO
            }
          }]
        }),
        LO = OO => {
          OO.setPipeline(SO), OO.setBindGroup(0, QO), OO.setVertexBuffer(0, IO), OO.setVertexBuffer(1, kO), OO.setIndexBuffer(uO, "uint16")
        };
      let gO = null;
      if (DO) {
        const DO = OO.createRenderBundleEncoder({
          colorFormats: [MO],
          sampleCount: 4
        });
        LO(DO), DO.drawIndexedIndirect(HO(GPUBufferUsage.INDIRECT, new Uint32Array([6, FO, 0, 0, 0])), 0), gO = DO.finish()
      }
      const zO = [qO, qO],
        EO = OO.createTexture({
          size: zO,
          format: MO,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        PO = OO.createTexture({
          size: zO,
          format: MO,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        xO = OO.createBuffer({
          size: JO * qO,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        XO = OO.createCommandEncoder(),
        pO = XO.beginRenderPass({
          colorAttachments: [{
            view: EO.createView(),
            resolveTarget: PO.createView(),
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
      return LO(pO), null === gO ? pO.drawIndexed(6, FO) : (pO.executeBundles([gO]), LO(pO)), pO.drawIndexed(6, 1, 0, 0, FO), pO.end(), XO.copyTextureToBuffer({
        texture: PO
      }, {
        buffer: xO,
        bytesPerRow: JO
      }, zO), OO.queue.submit([XO.finish()]), null !== await OO.popErrorScope() ? "error" : (await xO.mapAsync(GPUMapMode.READ), new Uint8Array(xO.getMappedRange().slice(0)))
    }
    async function VO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hO,
        TO = null,
        SO = !1;
      const HO = async () => {
        const MO = await OO.requestAdapter({
          powerPreference: RO.b
        });
        if (null === MO) return "error";
        const HO = await MO.requestDevice();
        if (SO) return HO.destroy(), "timeout";
        TO = HO;
        const IO = TO.lost.then((() => "error")),
          uO = await Promise.race([vO(TO, DO), IO]);
        return "error" === uO ? "error" : function(OO) {
          return !(OO.length < JO * qO) && tO.every((DO => {
            let {
              x: MO,
              y: TO,
              color: SO
            } = DO;
            const HO = TO * JO + MO * cO;
            return SO.every(((DO, MO) => Math.abs(OO[HO + MO] - DO) <= rO))
          }))
        }(uO) ? "pass" : "misdraw"
      };
      try {
        return await (0, iO.k)(HO(), MO, `the old Intel draw check didn't settle in ${MO/1e3} s`)
      } catch (uO) {
        return uO instanceof iO.e ? (SO = !0, "timeout") : (console.warn("The old Intel draw check failed.", uO), "error")
      } finally {
        var IO;
        null === (IO = TO) || void 0 === IO || IO.destroy()
      }
    }
    const bO = "oldIntelDrawCheck";

    function GO() {
      try {
        return new URLSearchParams(window.location.search).has(bO)
      } catch {
        return !1
      }
    }
    async function nO(OO, DO) {
      const MO = navigator.gpu,
        TO = void 0 === MO ? "error" : await VO(MO, DO);
      return OO && (0, AO.v)(TO, DO), console.info(`Old Intel draw check: ${TO}.`), TO
    }
    var OD = MO(41418);
    const DD = "bloxd-webgpuOffAfterLoss",
      MD = "context:webgl",
      TD = "probe:threw";

    function SD(OO) {
      return OO.includes("Web page caused context loss and was blocked")
    }

    function HD() {
      const OO = document.createElement("canvas");
      let DO = "";
      OO.addEventListener("webglcontextcreationerror", (OO => {
        DO = OO.statusMessage
      }));
      try {
        var MO, TO;
        null === (MO = OO.getContext("webgl")) || void 0 === MO || null === (TO = MO.getExtension("WEBGL_lose_context")) || void 0 === TO || TO.loseContext()
      } catch (SO) {
        return String(SO)
      }
      return DO
    }

    function ID(OO) {
      let DO;
      try {
        DO = OO.getContext("webgl", {
          powerPreference: RO.b
        })
      } catch {
        DO = null
      }
      if (null === DO) return null;
      let MO = null;
      try {
        const OO = DO.getParameter(DO.MAX_TEXTURE_SIZE);
        MO = "number" === typeof OO && OO > 0 ? OO : null
      } catch {
        MO = null
      }
      try {
        var TO;
        null === (TO = DO.getExtension("WEBGL_lose_context")) || void 0 === TO || TO.loseContext()
      } catch {}
      return MO
    }
    const uD = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      kD = "mali_valhall",
      aD = "mali_bifrost",
      QD = "adreno_6",
      LD = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const gD = new Set(["nvidia_pre_turing"]),
      zD = new Set(["intel_gen7_8"]),
      ED = new Set(["intel_gen11"]);

    function PD(OO, DO) {
      return zD.has(DO) || "chrome_os" === OO && ED.has(DO)
    }
    const xD = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const XD = 2,
      pD = new Set(["powervr_rogue"]);

    function wD(OO, DO) {
      if ("chrome_os" !== OO) return !1;
      const MO = DO();
      return null !== MO && pD.has((0, IO.j)(MO.vendor, MO.renderer))
    }

    function CD(OO) {
      return gD.has(OO)
    }

    function ZD(OO, DO, MO) {
      if ("android_qualcomm" === OO && DO === QD && "mobileAndroid" === MO) return "adreno6_webgl2";
      if (!uD.has(OO)) return null;
      if ("android_arm" === OO && DO === aD) return "bifrost_webgl2";
      if ("chromeos_intel" === OO) return "cros_intel_webgl2";
      const TO = "windows_intel_low" === OO ? LD.get(DO) : void 0;
      return void 0 !== TO ? TO : "android_arm" === OO && DO === kD && "mobileAndroid" !== MO ? "webgpu_default" : "webgl_default"
    }

    function KD(OO) {
      return yD((() => {
        var DO, MO, TO, SO;
        const uO = null !== (DO = null === (MO = OO.info) || void 0 === MO ? void 0 : MO.vendor) && void 0 !== DO ? DO : "";
        return "windows" === (0, zO.getOperatingSystem)() && "" !== uO && "intel" !== (0, zO.normaliseGpuVendor)(uO) ? null : ((0, zO.seedGpuVendor)(uO), (0, KO.l)() ? "webgl_default" : ZD((0, HO.g)(), function(OO, DO, MO) {
          return MO !== aD || "" !== OO && !(0, IO.l)(OO, aD) ? (0, IO.h)(OO, DO) : aD
        }(uO, null !== (TO = null === (SO = OO.info) || void 0 === SO ? void 0 : SO.architecture) && void 0 !== TO ? TO : "", (0, IO.p)()), PO.siteUsed))
      }))
    }

    function UD(OO) {
      return yD((() => {
        var DO;
        const MO = function(OO, DO, MO) {
          const TO = DO.architecture.toLowerCase(),
            SO = OO => "" === TO || OO.includes(TO);
          if ("windows" !== OO || "amd" !== (0, zO.normaliseGpuVendor)(DO.vendor) || ![...xD.values()].some(SO)) return !1;
          const IO = MO(),
            uO = null === IO ? void 0 : (0, HO.n)(IO.renderer),
            kO = void 0 === uO ? void 0 : xD.get(uO);
          return void 0 !== kO && SO(kO)
        }(null !== (DO = (0, zO.pageOperatingSystem)()) && void 0 !== DO ? DO : "other", OO, (() => {
          var OO;
          return null !== (OO = (0, RO.n)()) && void 0 !== OO ? OO : (0, RO.y)()
        }));
        if (!MO) return null;
        const SO = EO.b.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== SO && TO.tb.has(SO) ? "vega_webgl2" : SO
      }))
    }

    function sD() {
      var OO;
      return {
        gpu: null !== (OO = navigator.gpu) && void 0 !== OO ? OO : null,
        webgl2: dO.e,
        webgl1: () => function(OO) {
          let DO, MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yO.c;
          try {
            DO = OO.getContext("webgl")
          } catch {
            DO = null
          }
          if (null === DO) return [MD];
          const TO = [];
          try {
            for (const SO of MO.extensions) null === DO.getExtension(SO) && TO.push(SO);
            for (const [SO, HO] of Object.entries(MO.limits)) {
              const OO = DO[SO],
                MO = "number" === typeof OO ? DO.getParameter(OO) : null;
              ("number" !== typeof MO || MO < HO) && TO.push(`limit:${SO}`)
            }
            const OO = DO.getShaderPrecisionFormat(DO.VERTEX_SHADER, DO.HIGH_FLOAT);
            (null === OO || OO.precision < MO.vertexHighFloatBits) && TO.push("precision:vertex_high_float")
          } catch {
            TO.push(TD)
          }
          try {
            var SO;
            null === (SO = DO.getExtension("WEBGL_lose_context")) || void 0 === SO || SO.loseContext()
          } catch {}
          return TO
        }(document.createElement("canvas")),
        webgl1First: () => iD((() => wD((0, zO.getOperatingSystem)(), RO.y))),
        offAfterLoss: OO => iD((() => OO ? (0, pO.K)() : uO.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: sO.b,
        firefox148: UO.c,
        winOldChromium: () => ZO.q,
        oldIntelDriver: OO => iD((() => (0, wO.i)(OO))),
        intelGen9: OO => iD((() => (0, wO.t)(OO))),
        storeIntelGen9Verdict: OO => {
          XO.g.setItem(wO.F, OO)
        },
        gpuClassWebGlArm: KD,
        storeGpuClassVerdict: OO => {
          XO.g.setItem(wO.E, OO)
        },
        gpuClassOnWebGl: OO => (0, ZO.d)(OO),
        webGlDefaultFamily: OO => {
          var DO;
          const MO = (0, IO.h)(OO.vendor, OO.architecture);
          return PD(null !== (DO = (0, zO.pageOperatingSystem)()) && void 0 !== DO ? DO : "other", MO) || "vega_webgl2" === UD(OO)
        },
        storeWebGlDefaultFamilyVerdict: OO => {
          XO.g.setItem(wO.L, OO);
          const DO = iD((() => {
            if ("chrome_os" !== (0, zO.pageOperatingSystem)()) return !1;
            const DO = XO.g.getItem(wO.E),
              MO = (0, RO.k)();
            return (0, CO.f)({
              gpuClass: (0, HO.g)(),
              webGpuSettingOn: !0 === XO.g.getItem(SO.Bc),
              classVerdict: DO,
              classVerdictOnWebGl: (0, ZO.d)(DO),
              familyVerdictOnWebGl: OO,
              adapterFamily: null === MO ? null : (0, IO.h)(MO.vendor, MO.architecture)
            })
          }));
          (0, CO.h)(DO)
        },
        vegaWebGpuArm: UD,
        storeOldIntelSeen: AO.c,
        oldIntelDefault: () => (0, AO.f)(),
        oldIntelDrawCheck: nO,
        drawsIndirect: (OO, DO) => !0 !== yD((() => DO ? cD(OO) : rD(OO, window.location.search))),
        oldIntelPassDirect: AO.g,
        drawCheckAsked: GO,
        override: () => {
          var OO, DO;
          const MO = eD();
          return RD ??= null !== (OO = null === MO || void 0 === MO ? void 0 : MO.from) && void 0 !== OO ? OO : null, null !== (DO = null === MO || void 0 === MO ? void 0 : MO.asked) && void 0 !== DO ? DO : null
        },
        claimed: () => {
          const OO = YD((0, aO.i)());
          return "webgpu" === OO && (0, KO.l)() ? null : OO
        },
        webGpuSetting: () => {
          if ((0, KO.l)()) return null;
          const OO = XO.g.getItem(SO.Bc);
          return "boolean" === typeof OO ? OO : null
        },
        heldBack: () => ZO.g,
        storeHoldbackSpared: OO => {
          XO.g.setItem(wO.B, OO)
        },
        intelGen9OnWebGl: () => ZO.i,
        Xg: () => iD((() => (0, gO.f)(zO.featureFlags.settings.canUseShaderPacks))),
        windows: () => iD((() => "windows" === (0, zO.getOperatingSystem)())),
        defaultCompatibility: lO.b
      }
    }

    function AD() {
      var OO, DO;
      return null !== (OO = null === (DO = eD(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === DO ? void 0 : DO.asked) && void 0 !== OO ? OO : null
    }
    let RD = null;

    function jD() {
      return RD
    }

    function eD() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, kO.k)("render") && "webgl1" === (0, kO.i)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const DO = [
        ["url", () => new URLSearchParams(window.location.search).get(LO.c)],
        ["key", () => XO.g.getItem(LO.e)],
        ["legacy", () => {
          const DO = localStorage.getItem(DD);
          return null !== DO && OO && localStorage.removeItem(DD), "1" === DO ? "webgl2" : null
        }]
      ];
      for (const [MO, TO] of DO) {
        let OO = null;
        try {
          OO = YD(TO())
        } catch {}
        if (null !== OO) return {
          asked: OO,
          from: MO
        }
      }
      return null
    }

    function yD(OO) {
      try {
        return OO()
      } catch {
        return null
      }
    }

    function iD(OO) {
      try {
        return OO()
      } catch {
        return !1
      }
    }

    function YD(OO) {
      return "lite" === OO ? "webgpu" : "webgl2" === OO || "babylon" === OO ? "webgl" : null
    }

    function WD(OO) {
      return "none" === OO || "compatibility_mode" === OO
    }
    async function fD() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD();
      const DO = await async function(OO) {
        var DO, MO, TO, SO, HO, uO, kO, aO, QO, LO;
        const gO = dD(OO),
          {
            source: zO
          } = gO,
          EO = !gO.asked,
          PO = "gpu" in gO && gO.heldBack,
          xO = function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return PO && !WD(OO) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: zO
            } : {
              reason: OO,
              adapter: DO,
              source: zO
            }
          };
        if (!("gpu" in gO)) return xO(gO.refused);
        let XO;
        try {
          XO = await (0, iO.k)((0, jO.n)(gO.gpu, {
            compatibility: lD(OO, gO)
          }), zM, `requestAdapter didn't settle in ${zM/1e3} s`)
        } catch {
          return xO("adapter_error")
        }
        if ("string" === typeof XO) return xO(XO);
        const {
          adapter: pO,
          compatibility: wO
        } = XO, CO = (0, jO.d)(pO);
        if ((0, jO.h)(pO)) return xO("software_adapter", CO);
        const ZO = OO.windows() && CD((0, IO.h)(CO.vendor, CO.architecture));
        if (OO.storeHoldbackSpared(ZO), PO && !ZO) return xO("webgl_holdback");
        const KO = OO.intelGen9(pO);
        OO.storeIntelGen9Verdict(KO);
        const UO = KO ? null : OO.gpuClassWebGlArm(pO);
        OO.storeGpuClassVerdict(null !== UO && void 0 !== UO && UO);
        const sO = OO.webGlDefaultFamily(CO);
        OO.storeWebGlDefaultFamilyVerdict(sO);
        const RO = OO.oldIntelDriver(pO);
        null === (DO = OO.storeOldIntelSeen) || void 0 === DO || DO.call(OO, RO);
        const eO = EO && RO ? null !== (MO = null === (TO = OO.oldIntelDefault) || void 0 === TO ? void 0 : TO.call(OO)) && void 0 !== MO ? MO : "webgl2" : null,
          yO = null === eO ? null : (0, AO.j)(eO);
        if (null !== yO) return xO(yO, CO);
        const YO = xO(null !== (SO = ND(zO, {
            intelGen9: KO,
            webGlArm: UO,
            webGlDefaultFamily: sO
          }, OO)) && void 0 !== SO ? SO : wO ? "compatibility_mode" : "none", CO),
          WO = WD(YO.reason),
          fO = WO && null !== (HO = null === (uO = OO.vegaWebGpuArm) || void 0 === uO ? void 0 : uO.call(OO, CO)) && void 0 !== HO ? HO : null,
          NO = null === fO || "vega_webgl2" === fO ? YO : {
            ...YO,
            vegaArm: fO
          },
          lO = {
            backend: "webgpu",
            ...NO
          },
          dO = !WO || "check" !== eO && "passed" !== eO ? null : null === (kO = null === (aO = OO.drawsIndirect) || void 0 === aO ? void 0 : aO.call(OO, lO, !0)) || void 0 === kO || kO,
          qO = "passed" === eO && !0 === dO && !0 === (null === (QO = OO.oldIntelPassDirect) || void 0 === QO ? void 0 : QO.call(OO)),
          hO = WO && ("check" === eO || qO);
        if (WO && (hO || !0 === (null === (LO = OO.drawCheckAsked) || void 0 === LO ? void 0 : LO.call(OO)))) {
          var rO, cO, JO, BO;
          const DO = null === (rO = hO ? dO : null === (cO = OO.drawsIndirect) || void 0 === cO ? void 0 : cO.call(OO, lO, !1)) || void 0 === rO || rO;
          if ("pass" !== (null !== (JO = await (null === (BO = OO.oldIntelDrawCheck) || void 0 === BO ? void 0 : BO.call(OO, hO, DO))) && void 0 !== JO ? JO : "error")) return xO("old_intel_selftest", CO)
        }
        return NO
      }(OO).finally(AO.t);
      if (WD(DO.reason)) return {
        backend: "webgpu",
        ...DO
      };
      const MO = "webgl1" === OO.override(),
        TO = "not_requested" === DO.reason && ("override" === DO.source || "claim" === DO.source),
        SO = !MO && !TO && OO.webgl1First();
      if (!MO && !SO && OO.webgl2()) return {
        backend: "webgl",
        ...DO
      };
      const HO = OO.webgl1();
      return 0 === HO.length ? {
        backend: "webgl1",
        ...DO
      } : SO && OO.webgl2() ? {
        backend: "webgl",
        ...DO
      } : {
        missing: HO
      }
    }

    function ND(OO, DO, MO) {
      let {
        intelGen9: TO,
        webGlArm: SO,
        webGlDefaultFamily: HO
      } = DO;
      return "default" !== OO ? null : TO && MO.intelGen9OnWebGl() ? "intel_gen9" : null !== SO && MO.gpuClassOnWebGl(SO) ? "gpu_class_webgl" : HO ? "gpu_wasm_arm" : null
    }

    function lD(OO, DO) {
      let {
        source: MO
      } = DO;
      return "pack" === MO || "claim" === MO ? void 0 : (0, lO.i)(MO, OO.defaultCompatibility)
    }

    function dD(OO) {
      const DO = OO.override(),
        MO = OO.webGpuSetting(),
        TO = null === DO && !0 !== MO && OO.Xg(),
        SO = null !== DO || null !== MO || TO ? null : OO.claimed(),
        HO = null !== DO ? "override" : !0 === MO ? "setting" : TO ? "pack" : !1 === MO ? "setting" : null !== SO ? "claim" : "default",
        IO = function(OO) {
          return "override" === OO || "setting" === OO
        }(HO);
      if ("webgl" === DO || "webgl1" === DO || "webgl" === SO || "setting" === HO && !1 === MO) return {
        source: HO,
        asked: IO,
        refused: "not_requested"
      };
      if (!OO.gpu) return {
        source: HO,
        asked: IO,
        refused: "no_webgpu_api"
      };
      const uO = "default" === HO && OO.heldBack();
      if (uO && !OO.windows()) return {
        source: HO,
        asked: IO,
        refused: "webgl_holdback"
      };
      const kO = IO ? null : function(OO, DO) {
        if (OO.offAfterLoss("pack" === DO)) return "off_after_loss";
        if (OO.fewWasmMemories()) return "few_wasm_memories";
        if (OO.firefox148()) return "firefox_148";
        return "default" === DO && OO.winOldChromium() ? "win_old_chromium" : null
      }(OO, HO);
      return null !== kO ? {
        source: HO,
        asked: IO,
        refused: uO ? "webgl_holdback" : kO
      } : {
        source: HO,
        asked: IO,
        heldBack: uO,
        gpu: OO.gpu
      }
    }
    let qD = !1;
    async function hD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD();
      if (null === OO) return null;
      const MO = await fD(DO);
      return qD = !("missing" in MO) && "webgpu" === MO.backend && "claim" === MO.source, "missing" in MO ? MO : {
        ...MO,
        load: OO[MO.backend]
      }
    }

    function rD(OO, DO, MO) {
      var TO;
      return "webgpu" === OO.backend && (null !== (TO = DM(OO, DO, "indirectDraws", "off", "on")) && void 0 !== TO ? TO : cD(OO, MO))
    }

    function cD(OO, DO) {
      return "vega_webgpu_no_indirect" === OO.vegaArm || (!(null === OO.adapter || !(0, wO.w)(OO.adapter, DO) || "gen9_no_indirect" !== EO.b.intel_gen9_indirect_v1) || (!(null === OO.adapter || !(0, wO.v)(OO.adapter, DO)) || null))
    }
    async function JD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sD().gpu,
        TO = arguments.length > 3 ? arguments[3] : void 0;
      const SO = rD(OO, DO, TO);
      if (null !== SO) return SO;
      if (null === MO) return !1;
      try {
        var HO;
        const OO = await (0, iO.k)(MO.requestAdapter({
          powerPreference: "low-power"
        }).then((async OO => (null !== OO && await (0, jO.e)(OO), OO))), zM, `the low-power requestAdapter didn't settle in ${zM/1e3} s`);
        return (0, wO.v)(null !== (HO = null === OO || void 0 === OO ? void 0 : OO.info) && void 0 !== HO ? HO : {}, TO)
      } catch (IO) {
        return IO instanceof iO.e
      }
    }

    function BD(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, zO.pageOperatingSystem)();
      if ("webgpu" !== OO.backend) return !1;
      const SO = DM(OO, DO, "terrainFetch", "texture", "storage");
      return null !== SO ? SO : null !== OO.adapter && ((0, wO.q)(OO.adapter, MO) || (0, wO.o)(OO.adapter, TO))
    }

    function mD(OO, DO) {
      if ("webgpu" !== OO.backend) return !1;
      const MO = DM(OO, DO, "skyOrder", "early", "last");
      return null !== MO ? MO : null !== OO.adapter && (0, IO.h)(OO.adapter.vendor, OO.adapter.architecture) === kD
    }
    const FD = new Set(["android", "chrome_os", "linux"]);

    function tD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, zO.pageOperatingSystem)();
      if ("webgpu" !== OO.backend) return !1;
      const TO = DM(OO, DO, "uploadCopies", "off", "on");
      return null !== TO ? TO : !("compatibility_mode" !== OO.reason || null === MO || !FD.has(MO)) || null !== OO.adapter && "powervr_rogue" === (0, IO.h)(OO.adapter.vendor, OO.adapter.architecture)
    }

    function oD(OO, DO, MO) {
      if ("webgpu" !== OO.backend) return !1;
      const TO = DM(OO, DO, "sceneDepth", "off", "on");
      return null !== TO ? TO : null !== OO.adapter && (0, wO.s)(OO.adapter, MO)
    }

    function vD(OO, DO) {
      return "webgl" === OO.backend ? DM(OO, DO, "instancedTerrain", "1", "0") : null
    }

    function VD(OO, DO) {
      return "webgl" === OO.backend ? DM(OO, DO, "lifeformFold", "1", "0") : null
    }

    function bD(OO, DO) {
      if ("webgl" === OO.backend) {
        var MO;
        const TO = !0 === DM(OO, DO, "glFenceTrim", "on", "off"),
          SO = !0 === DM(OO, DO, "constantArrays", "on", "off"),
          HO = null !== (MO = DM(OO, DO, "particleRecords", "inst", "tex")) && void 0 !== MO ? MO : "inst" === EO.b.infernal_records_inst_v1;
        return (TO ? NO.d : 0) | (SO ? NO.c : 0) | (HO ? NO.f : 0)
      }
      if ("webgpu" === OO.backend) {
        return (!0 === DM(OO, DO, "gpuWorkDoneTrim", "on", "off") ? NO.e : 0) | ("vega_webgpu_pacing" === OO.vegaArm ? NO.j : 0)
      }
      return 0
    }

    function GD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, zO.pageOperatingSystem)();
      if ("webgl" !== OO.backend) return 0;
      const TO = DM(OO, DO, "vaoPool", "1", "0");
      if (!(null !== TO && void 0 !== TO ? TO : "ios" === MO)) return 0;
      const SO = !0 === DM(OO, DO, "vaoPoolSize", "256", "64");
      return NO.p | (SO ? NO.l : 0)
    }

    function nD(OO, DO) {
      return "webgpu" !== OO.backend || DO && (null === OO.adapter || !(0, pO.O)(OO.adapter))
    }

    function OM(OO, DO, MO, TO) {
      const SO = new URLSearchParams(DO).get(MO),
        HO = null !== SO && void 0 !== SO ? SO : null === OO ? null : (0, aO.h)(MO);
      return null !== HO && TO(HO) ? (qD ||= null === SO && "webgpu" === (null === OO || void 0 === OO ? void 0 : OO.backend), HO) : null
    }

    function DM(OO, DO, MO, TO, SO) {
      const HO = OM(OO, DO, MO, (OO => OO === TO || OO === SO));
      return null === HO ? null : HO === TO
    }

    function MM(OO) {
      return null !== OO && "missing" in OO
    }

    function TM(OO) {
      return 1 === OO.missing.length && OO.missing[0] === MD
    }

    function SM(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !uM(),
        MO = arguments.length > 2 ? arguments[2] : void 0;
      return DO ? function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uO.e,
          MO = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const TO = "start_failed" === OO || "pipeline_failed" === OO,
            SO = (0, OD.i)(OO, MO),
            HO = DO.turnOffWebGpuAfterDeviceLoss(TO ? "visible" : (0, pO.o)((0, xO.k)()), TO, SO);
          return qD && (0, aO.v)("webgpuLoss"), DO.isWebGpuOffAfterLoss() && "webgpu" === YD(XO.g.getItem(LO.e)) && XO.g.removeItem(LO.e), (0, kO.k)("webgpuloss") && (0, QO.c)((DO => {
            var MO;
            DO.noteWebGpuLoss("wasm", HO ? OO : `${OO}, which storage didn't keep`, null !== (MO = SO.message) && void 0 !== MO ? MO : null)
          })), HO
        } catch {
          return !1
        }
      }(OO, uO.e, MO) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const HM = "framePacing";

    function IM(OO, DO) {
      const MO = OM("webgpu" === (null === DO || void 0 === DO ? void 0 : DO.backend) ? DO : null, OO, HM, (OO => /^\d{1,9}$/.test(OO)));
      return null !== MO ? Number(MO) : "webgpu" === (null === DO || void 0 === DO ? void 0 : DO.backend) && "vega_webgpu_pacing" === DO.vegaArm ? XD : void 0
    }

    function uM() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === YD(new URLSearchParams(OO).get(LO.c))
      } catch {
        return !1
      }
    }

    function kM(OO) {
      return !!aM(OO) || OO instanceof Error && !(OO instanceof WebAssembly.RuntimeError) && OO.message.startsWith(`${eO.j.RenderSurfaceUnusable}:`)
    }

    function aM(OO) {
      const {
        name: DO,
        message: MO
      } = null !== OO && void 0 !== OO ? OO : {};
      return "InvalidStateError" === DO && "string" === typeof MO && MO.startsWith("GPUDevice.")
    }

    function QM(OO) {
      const DO = OO;
      return "function" === typeof DO.J3 && "function" === typeof DO.G9 ? DO : null
    }

    function LM(OO) {
      return "function" === typeof OO.cg ? OO : null
    }
    const gM = "openRenderer";
    const zM = 5e3,
      EM = 15e3;
    async function PM(OO, DO, MO, TO, SO, HO) {
      const IO = () => (0, iO.k)(function(OO, DO, MO, TO, SO, HO) {
          const IO = (0, YO.f)(OO, DO, (() => OO.cg(MO, TO, SO, HO.indirectHangs, HO.storagePullBreaks, HO.splitPassBreaks, HO.earlySky, HO.instancedTerrain, HO.cellLight, HO.framesAhead, HO.webGpuRestores, HO.bufferCopiesCrash, HO.khrWarmLinks, HO.heldFrames, HO.lifeformFold, HO.underwaterTwins, HO.khrWarmGate, HO.iosWebKit15))),
            {
              firstVertex: uO
            } = HO;
          return void 0 === uO ? IO : IO.then((OO => ((0, fO.b)(MO, uO), OO)))
        }(OO, DO, MO, TO, SO, HO), EM, `${eO.j.RenderSurfaceUnusable}: the renderer didn't open in ${EM/1e3} s`, XM),
        uO = new WO.f(MO);
      try {
        return await IO()
      } catch (kO) {
        if (!(0, WO.j)(kO)) throw kO;
        const OO = await uO.waitForRestore();
        if ("restored" !== OO) throw kO.message += "not_restored" === OO ? `; not restored in ${WO.e/1e3} s` : "; no loss event", kO;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await IO()
      } finally {
        uO.stop()
      }
    }
    async function xM(OO, DO, MO, TO, SO, HO) {
      if ("function" !== typeof OO.NOO) throw new Error("this core has no set_renderer");
      const IO = await PM(DO, gM, MO, SO, TO, HO);
      try {
        OO.NOO(IO)
      } catch (uO) {
        throw XM(IO), uO
      }
    }

    function XM(OO) {
      try {
        OO.free()
      } catch {}
    }
  },
  41389: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = {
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
  41425: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => PO,
      i: () => XO,
      l: () => uO
    });
    var TO = MO(7561),
      SO = MO(5639),
      HO = MO(1039),
      IO = MO(5711);

    function uO() {
      return (0, SO.i)() || (0, IO.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, HO.g)() ? "low" : "classic"
    }
    const kO = {
        classic: 0,
        low: 1
      },
      aO = 0,
      QO = 1,
      LO = 2,
      gO = 3,
      zO = {
        [QO]: "another build's",
        [LO]: "altered",
        [gO]: "not a look's file"
      },
      EO = {};

    function PO(OO) {
      const DO = EO[OO] ??= ("low" === OO ? MO.e(47).then((() => MO.t(46391, 17))) : MO.e(46).then((() => MO.t(46393, 17)))).then((OO => {
        let {
          default: DO
        } = OO;
        return DO
      }));
      return DO.catch((() => {
        EO[OO] === DO && delete EO[OO]
      })), DO
    }
    class xO {
      constructor(OO) {
        this.module = OO, this.loading = {}
      }
      Bp() {
        return this.module.Bp()
      }
      loaded(OO) {
        return this.module.xDO(kO[OO])
      }
      ensure(OO) {
        if (this.loaded(OO)) return Promise.resolve();
        const DO = this.loading[OO] ??= PO(OO).then((DO => {
          var MO;
          const SO = this.module.XDO(kO[OO], DO);
          if (SO !== aO) throw SO === LO && (0, TO.l)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${OO} look's file was refused (${null!==(MO=zO[SO])&&void 0!==MO?MO:SO})`)
        }));
        return DO.catch((() => {
          this.loading[OO] === DO && delete this.loading[OO]
        })), DO
      }
    }

    function XO(OO) {
      const DO = OO;
      return "function" !== typeof DO.XDO || "function" !== typeof DO.xDO ? null : new xO(DO)
    }
  },
  41400: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO,
      f: () => IO,
      j: () => SO,
      n: () => HO
    });
    const TO = 1e4;

    function SO(OO) {
      return OO instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(OO.message)
    }

    function HO(OO) {
      return OO instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(OO.message)
    }
    class IO {
      constructor(OO) {
        var DO, MO;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = OO => {
          var DO;
          OO.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (DO = this.wake) || void 0 === DO || DO.call(this)
        }, this.onRestored = () => {
          var OO;
          this.restoredSeen = !0, null === (OO = this.wake) || void 0 === OO || OO.call(this)
        };
        const TO = OO;
        this.target = "function" === typeof(null === TO || void 0 === TO ? void 0 : TO.addEventListener) && "function" === typeof TO.removeEventListener ? TO : null, null === (DO = this.target) || void 0 === DO || DO.addEventListener("webglcontextlost", this.onLost), null === (MO = this.target) || void 0 === MO || MO.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const OO = Date.now();
        return new Promise((DO => {
          let MO = null;
          const SO = OO => {
              this.wake = null, null !== MO && clearTimeout(MO), DO(OO)
            },
            HO = () => {
              if (this.restoredSeen) return void SO("restored");
              null !== MO && clearTimeout(MO);
              const DO = Date.now() - OO,
                IO = this.lossSeen ? TO : 1e3;
              DO >= IO ? SO(this.lossSeen ? "not_restored" : "no_loss_event") : MO = setTimeout(HO, IO - DO)
            };
          this.wake = HO, HO()
        }))
      }
      stop() {
        var OO, DO;
        this.wake = null, null === (OO = this.target) || void 0 === OO || OO.removeEventListener("webglcontextlost", this.onLost), null === (DO = this.target) || void 0 === DO || DO.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41407: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      d: () => kO,
      e: () => aO,
      f: () => EO,
      j: () => zO,
      l: () => gO,
      p: () => LO,
      s: () => xO,
      t: () => PO
    });
    var TO = MO(748),
      SO = MO(96);
    const HO = 1,
      IO = 2,
      uO = 3,
      kO = 4,
      aO = 8,
      QO = 16,
      LO = 32,
      gO = 64,
      zO = 128,
      EO = 512;

    function PO(OO, DO) {
      return 0 === DO ? OO : (null !== OO && void 0 !== OO ? OO : 0) | DO
    }

    function xO(OO) {
      var DO;
      const MO = (0, SO.pageOperatingSystem)();
      return null !== (DO = function(OO, DO, MO, TO) {
        if ("android" === DO && !MO) return "flush" === TO ? "webgl" === OO ? HO : void 0 : "pause_compiles" !== TO || "webgl" !== OO && "webgpu" !== OO ? void 0 : IO
      }(OO, MO, (0, SO.isMobileApp)(), TO.b.android_held_frames_v1)) && void 0 !== DO ? DO : function(OO, DO, MO) {
        return "windows" !== DO || "webgl" !== OO && "webgpu" !== OO || "capped" !== MO ? void 0 : uO
      }(OO, MO, TO.b.cpu_warm_links_v1)
    }
  },
  41369: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HD,
      d: () => GO,
      f: () => LD,
      g: () => vO,
      h: () => zD,
      k: () => aD,
      m: () => oO,
      n: () => bO,
      q: () => FO,
      r: () => DD,
      s: () => TD,
      v: () => wD,
      y: () => pD,
      C: () => kD,
      D: () => nO,
      G: () => ID,
      H: () => CD,
      J: () => uD,
      K: () => ED,
      O: () => QD,
      R: () => SD,
      U: () => ZD
    });
    var TO = MO(115),
      SO = MO(13),
      HO = MO(6546),
      IO = MO(96),
      uO = MO(732),
      kO = MO(2458),
      aO = MO(972),
      QO = MO(27),
      LO = MO(2452),
      gO = MO(957),
      zO = MO(41373),
      EO = MO(41425),
      PO = MO(41402),
      xO = MO(41428),
      XO = MO(41407),
      pO = MO(748),
      wO = MO(41455);
    const CO = 1,
      ZO = new Set(["intel_gen7_8", "intel_gen9"]),
      KO = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      UO = ZO;

    function sO(OO) {
      return function(OO, DO, MO, TO) {
        if ("webgl" !== OO || "windows" !== DO) return;
        const SO = TO();
        return null !== SO && (ZO.has(SO) || KO.has(SO) && "capped" === MO) ? CO : void 0
      }(OO.backend, (0, IO.pageOperatingSystem)(), pO.b.khr_warm_links_v1, (() => (0, wO.e)(OO)))
    }

    function AO(OO) {
      return function(OO, DO, MO) {
        if ("android" === DO) return !1;
        if ("webgl" !== OO || "windows" !== DO) return;
        const TO = MO();
        return (null === TO || !UO.has(TO)) && void 0
      }(OO.backend, (0, IO.pageOperatingSystem)(), (() => (0, wO.e)(OO)))
    }
    var RO = MO(41459),
      jO = (MO(41500), MO(41627)),
      eO = MO(897),
      yO = MO(901),
      iO = MO(761),
      YO = MO(829);
    const WO = new Set(["windows", "macos", "chrome_os"]);

    function fO() {
      const OO = (0, IO.getOperatingSystem)();
      if ((0, IO.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === OO ? "ios" : "other",
        os: OO
      };
      if (!(0, IO.isBlink)() || !WO.has(OO)) return null;
      const DO = (0, uO.v)();
      if (!DO || "none" !== (0, YO.e)(DO)) return null;
      const MO = (0, yO.j)(DO.vendor, DO.renderer),
        TO = (0, eO.q)("");
      return "unknown" === MO || "other" === MO || null === TO ? null : {
        vendor: (0, IO.normaliseGpuVendor)(DO.vendor),
        family: MO,
        gpuClass: TO,
        os: OO
      }
    }

    function NO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, zO.q)(),
          override: () => (0, zO.Y)(!1)
        },
        DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fO;
      try {
        const MO = DO();
        if (null === MO) return !1;
        const TO = (0, zO.Jb)(OO);
        if (!("gpu" in TO) || TO.heldBack && (!OO.windows() || !(0, zO.D)(MO.family))) return !1;
        if ("windows" === MO.os && "qualcomm" === MO.vendor && void 0 === (0, zO.u)(OO, TO)) return !1;
        const SO = "windows" === MO.os && "intel_gen9" === MO.family,
          HO = {
            intelGen9: SO,
            webGlArm: SO ? null : (0, zO.B)(MO.gpuClass, MO.family, iO.siteUsed),
            webGlDefaultFamily: (0, zO.Bb)(MO.os, MO.family)
          };
        return null === (0, zO.w)(TO.source, HO, OO)
      } catch (MO) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", MO), !1
      }
    }
    var lO = MO(41484),
      dO = MO(2218),
      qO = MO(994);

    function hO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (OO) {
        case "override":
          return `override:${null!==DO&&void 0!==DO?DO:"unknown"}`;
        case "setting":
          return `setting:${(0,qO.p)(!1,MO)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return OO;
        default:
          return OO
      }
    }
    var rO = MO(41409);
    const cO = "wasmJoinBuild";
    let JO = null,
      BO = null,
      mO = null;

    function FO(OO) {
      mO = OO
    }
    let tO = !1;

    function oO() {
      tO = !0
    }

    function vO() {
      return tO
    }
    let VO = !1;

    function bO() {
      VO = !0
    }

    function GO() {
      return VO
    }

    function nO() {
      return mO
    }
    let OD = null;

    function DD(OO) {
      OD = OO, (0, aO.e)(OO), LO.c.noteOpened()
    }
    const MD = "wasmClientRenderLost";

    function TD() {
      QO.i.setItem(MD, !0)
    }

    function SD() {
      return !0 === QO.i.getItem(MD)
    }

    function HD() {
      OD = null
    }

    function ID() {
      return OD
    }

    function uD() {
      if (null === JO) {
        QO.g.removeItem("wasmLastPick"), QO.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, aO.o)(), JO = (0, gO.j)().then((() => (0, zO.S)(RO.e))).then((OO => (LO.c.notePick(OO, (0, IO.pageOperatingSystem)()), function(OO) {
          if (null !== OO && !("missing" in OO) && "not_requested" === OO.reason) try {
            (0, dO.e)({
              id: "device.webgpu_not_requested",
              value: hO(OO.source, (0, zO.U)())
            })
          } catch (DO) {
            console.error("Failed to report device.webgpu_not_requested", DO)
          }
        }(OO), MO.e(365).then((() => MO(46388))).then((OO => {
          let {
            scheduleWebGpuOffReset: DO
          } = OO;
          DO()
        }), (OO => {
          console.warn("The WebGPU setting's off reset didn't load", OO)
        })), null === OO || (0, zO.F)(OO) || (BO = jO.d[OO.backend], SO.e.followGameGpu("webgpu" === OO.backend ? OO.adapter : null), "webgpu" === OO.backend && (0, lO.g)()), OO)))
      }
      return JO
    }

    function kD() {
      return BO
    }

    function aD(OO) {
      return OO ? OO.load() : Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '@bloxd/wasm/client'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      })).then((OO => OO.bloxdWasmClient))
    }

    function QD(OO) {
      QO.g.setItem(cO, OO)
    }

    function LD() {
      return null !== QO.g.getItem(cO)
    }

    function gD(OO, DO) {
      const MO = QO.g.getItem(cO);
      return null === MO ? function(OO) {
        if (!1 === (0, uO.s)()) return "webgl1";
        if (void 0 !== (0, TO.e)(OO, "webgpu") && NO()) return "webgpu";
        return function() {
          try {
            return (0, zO.Fb)((0, IO.getOperatingSystem)(), uO.n)
          } catch (OO) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", OO), !1
          }
        }() ? "webgl1" : "webgl"
      }(OO) : "none" === MO ? null : "string" === typeof MO && void 0 !== (0, TO.e)(OO, MO) ? MO : (DO && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(MO)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function zD() {
      if (null === RO.e) return aD(null);
      const OO = gD(RO.e, !0);
      return "webgl" === OO && (0, EO.e)((0, EO.l)()).catch((() => {})), null === OO ? null : RO.e[OO]()
    }

    function ED() {
      if (null !== JO || null === RO.e) return;
      const OO = gD(RO.e, !1);
      ("webgl" === OO || "webgpu" === OO && (0, uO.q)()) && (0, rO.d)()
    }
    let PD = null,
      xD = null,
      XD = null;

    function pD() {
      return PD ??= uD().then((async OO => {
        const DO = null !== OO && !(0, zO.F)(OO),
          MO = DO ? sO(OO) : void 0,
          TO = {
            indirectHangs: DO && await (0, zO.cb)(OO, window.location.search),
            storagePullBreaks: DO && (0, zO.sb)(OO, window.location.search),
            splitPassBreaks: DO && (0, zO.ob)(OO, window.location.search),
            earlySky: DO && (0, zO.ab)(OO, window.location.search),
            instancedTerrain: DO ? (0, zO.gb)(OO, window.location.search) : null,
            cellLight: DO && await (0, HO.j)("cellLight"),
            framesAhead: (0, zO.z)(window.location.search, DO ? OO : null),
            webGpuRestores: !DO || (0, zO.yb)(OO, (0, xO.d)()),
            bufferCopiesCrash: DO && (0, zO.Z)(OO, window.location.search),
            firstVertex: DO ? (0, PO.f)(OO.backend, window.location.search) : void 0,
            khrWarmLinks: MO,
            khrWarmGate: (SO = MO, function(OO, DO) {
              return (void 0 === OO || "gate_off" !== DO) && void 0
            }(SO, pO.b.khr_warm_gate_v1)),
            underwaterTwins: DO ? AO(OO) : void 0,
            heldFrames: DO ? (0, XO.t)((0, XO.s)(OO.backend), (0, zO.lb)(OO, window.location.search) | (0, zO.wb)(OO, window.location.search)) : void 0,
            lifeformFold: DO ? (0, zO.hb)(OO, window.location.search) : null,
            iosWebKit15: DO ? (0, kO.b)() : void 0
          };
        var SO;
        return xD = TO.indirectHangs, XD = !TO.webGpuRestores, TO
      })), PD
    }

    function wD() {
      return xD
    }

    function CD() {
      return XD
    }
    async function ZD() {
      const OO = null === JO ? null : await JO;
      return null !== OO && (0, zO.F)(OO) && (JO = null, PD = null, xD = null, XD = null), uD()
    }
  },
  41402: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      f: () => HO
    });
    var TO = MO(901);
    const SO = "provokingVertex";

    function HO(OO, DO) {
      if ("webgl" !== OO) return;
      const MO = new URLSearchParams(DO).get(SO);
      return "first" === MO || "last" !== MO && null
    }
    const IO = new WeakSet;

    function uO(OO, DO) {
      var MO, SO;
      let HO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (MO = null === (SO = globalThis.navigator) || void 0 === SO ? void 0 : SO.userAgent) && void 0 !== MO ? MO : "";
      try {
        !1 === DO || IO.has(OO) || (IO.add(OO), OO.addEventListener("webglcontextrestored", (() => {
          uO(OO, DO, HO)
        })));
        const MO = OO.getContext("webgl2");
        if (null === MO || MO.isContextLost()) return !1;
        if (!(null !== DO && void 0 !== DO ? DO : function(OO, DO) {
            var MO, SO;
            const HO = OO.getExtension("WEBGL_debug_renderer_info");
            if (null === HO) return !1;
            return function(OO, DO, MO) {
              return MO.includes("Windows") && "adreno_6" === (0, TO.j)(OO, DO)
            }(String(null !== (MO = OO.getParameter(HO.UNMASKED_VENDOR_WEBGL)) && void 0 !== MO ? MO : ""), String(null !== (SO = OO.getParameter(HO.UNMASKED_RENDERER_WEBGL)) && void 0 !== SO ? SO : ""), DO)
          }(MO, HO))) return !1;
        const SO = MO.getExtension("WEBGL_provoking_vertex");
        return null !== SO && (SO.provokingVertexWEBGL(SO.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (kO) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", kO), !1
      }
    }
  },
  41418: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO,
      f: () => uO,
      i: () => QO,
      l: () => IO
    });
    var TO = MO(976),
      SO = MO(990);
    let HO;

    function IO(OO) {
      var DO;
      const MO = HO;
      return HO = void 0, null !== (DO = kO(OO)) && void 0 !== DO ? DO : MO
    }

    function uO(OO) {
      try {
        const DO = kO(OO);
        void 0 !== DO && (HO = DO, (0, SO.f)((0, TO.m)(DO.reason, DO.message)))
      } catch (DO) {
        console.warn("Couldn't keep the WebGPU loss's cause", DO)
      }
    }

    function kO(OO) {
      var DO;
      const MO = null === OO || void 0 === OO || null === (DO = OO.N7) || void 0 === DO ? void 0 : DO.call(OO),
        TO = null === OO || void 0 === OO ? void 0 : OO.R7();
      if (void 0 === TO) return;
      const SO = new Error(TO);
      return void 0 !== MO && (SO.reason = MO), SO
    }

    function aO(OO) {
      return OO instanceof Error ? OO : void 0
    }

    function QO(OO, DO) {
      return "lost" !== OO && "frames_refused" !== OO ? {} : (0, TO.m)("frames_refused" === OO ? OO : null === DO || void 0 === DO ? void 0 : DO.reason, null === DO || void 0 === DO ? void 0 : DO.message)
    }
  },
  41459: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      e: () => HO
    });
    var TO = MO(41468);
    const SO = new WeakSet;
    const HO = {
        webgpu: async () => (function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === OO || SO.has(OO.prototype)) return;
          SO.add(OO.prototype);
          const DO = OO.prototype.requestDevice;
          OO.prototype.requestDevice = function(OO) {
            var MO;
            const SO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.requiredLimits) && void 0 !== MO ? MO : {},
              HO = Object.keys(SO).filter((OO => !(OO in this.limits)));
            if (0 === HO.length) return DO.call(this, OO);
            const IO = Object.fromEntries(Object.entries(SO).filter((OO => {
              let [DO] = OO;
              return DO in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${HO.join(", ")}`), (0, TO.reportDroppedRequiredLimits)(HO), DO.call(this, {
              ...OO,
              requiredLimits: IO
            })
          }
        }(), (await MO.e(8).then((() => MO(46402)))).bloxdWasmWebgpu),
        webgl: async () => (await MO.e(6).then((() => MO(46406)))).bloxdWasmWebgl,
        webgl1: async () => (await MO.e(7).then((() => MO(46416)))).bloxdWasmWebgl1
      },
      IO = async () => (await MO.e(5).then((() => MO(46425)))).compileAnimationPackInWasm
  },
  41455: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => aO
    });
    var TO = MO(901),
      SO = MO(96),
      HO = MO(732);
    const IO = new Set(["android", "ios"]);
    let uO = null;

    function kO() {
      return uO ??= function() {
        let OO = null;
        try {
          var DO, MO, SO;
          const IO = document.createElement("canvas"),
            uO = {
              powerPreference: HO.b
            };
          if (OO = null !== (DO = IO.getContext("webgl2", uO)) && void 0 !== DO ? DO : IO.getContext("webgl", uO), !OO) return null;
          const kO = OO.getExtension("WEBGL_debug_renderer_info");
          if (!kO) return "unknown";
          const aO = String(null !== (MO = OO.getParameter(kO.UNMASKED_RENDERER_WEBGL)) && void 0 !== MO ? MO : "");
          return "" === aO ? "unknown" : (0, TO.j)(String(null !== (SO = OO.getParameter(kO.UNMASKED_VENDOR_WEBGL)) && void 0 !== SO ? SO : ""), aO)
        } catch {
          return null
        } finally {
          try {
            var IO, uO;
            null === (IO = OO) || void 0 === IO || null === (uO = IO.getExtension("WEBGL_lose_context")) || void 0 === uO || uO.loseContext()
          } catch {}
        }
      }(), uO
    }

    function aO(OO) {
      const DO = (0, SO.pageOperatingSystem)();
      return null === DO ? null : function(OO, DO, MO) {
        const SO = "software_adapter" === OO.reason ? null : OO.adapter,
          HO = null === SO || "" === SO.vendor ? null : (0, TO.h)(SO.vendor, SO.architecture);
        return null !== HO && "other_intel" !== HO ? HO : IO.has(DO) ? null : MO()
      }(OO, DO, kO)
    }
  },
  38891: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      e: () => QO,
      i: () => aO
    });
    var TO = MO(901),
      SO = MO(96),
      HO = MO(727),
      IO = MO(1e3);
    const uO = new Set;

    function kO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO;
      if (IO.g) return;
      const DO = (0, SO.pageOperatingSystem)();
      if ("android" !== DO && "windows" !== DO) return;
      if ("windows" === DO) {
        if ((0, IO.d)("webgl_default")) return;
        return OO => "qualcomm" === (0, SO.normaliseGpuVendor)((0, HO.d)(OO).vendor)
      }
      const MO = (0, TO.p)();
      return null !== MO && OO.has(MO) ? OO => (0, TO.l)((0, HO.d)(OO).vendor, MO) : void 0
    }

    function aO(OO, DO) {
      return "override" === OO ? () => !0 : DO()
    }
    async function QO() {
      try {
        const OO = kO(),
          DO = navigator.gpu;
        if (void 0 === OO || void 0 === DO) return !1;
        const MO = await (0, HO.n)(DO, {
          seed: !1,
          compatibility: OO
        });
        return "string" !== typeof MO && MO.compatibility && !(0, HO.h)(MO.adapter)
      } catch (OO) {
        return console.error("WebGPU compatibility-mode adapter request failed.", OO), !1
      }
    }
  },
  41409: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      e: () => kO
    });
    var TO = MO(732);
    let SO = !1;

    function HO() {
      let OO = null;
      try {
        return OO = document.createElement("canvas").getContext("webgl2"), null !== OO
      } catch {
        return !1
      } finally {
        try {
          var DO, MO;
          null === (DO = OO) || void 0 === DO || null === (MO = DO.getExtension("WEBGL_lose_context")) || void 0 === MO || MO.loseContext()
        } catch {}
      }
    }

    function IO() {
      "hidden" === document.visibilityState && (SO = !1, document.removeEventListener("visibilitychange", IO))
    }

    function uO() {
      SO || "visible" !== document.visibilityState || !(0, TO.q)() && !HO() || (SO = !0, document.addEventListener("visibilitychange", IO))
    }

    function kO() {
      return SO || HO()
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);