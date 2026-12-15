export const id = 285;
export const ids = [285];
export const modules = {
  41405: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD,
      f: () => sD
    });
    const kD = "renderer",
      sD = "bloxdRenderer"
  },
  41397: (DD, JD, FD) => {
    FD.d(JD, {
      $: () => qJ,
      Bb: () => aJ,
      C: () => NJ,
      E: () => vJ,
      Eb: () => AD,
      Fb: () => kJ,
      H: () => gJ,
      Jb: () => oJ,
      L: () => wJ,
      M: () => nJ,
      Mb: () => SJ,
      N: () => rJ,
      Qb: () => oD,
      R: () => jJ,
      Rb: () => gD,
      U: () => pJ,
      W: () => ZJ,
      Z: () => cJ,
      bb: () => bJ,
      d: () => OJ,
      fb: () => TJ,
      gb: () => lJ,
      h: () => WJ,
      ib: () => iJ,
      j: () => uJ,
      k: () => LJ,
      l: () => BJ,
      lb: () => VJ,
      ob: () => IJ,
      p: () => HJ,
      q: () => UJ,
      qb: () => mJ,
      r: () => sJ,
      tb: () => KJ,
      v: () => PJ,
      xb: () => HD,
      z: () => MJ
    });
    var kD = FD(929),
      sD = FD(414),
      UD = FD(898),
      xD = FD(905),
      dD = FD(18),
      uD = FD(1633),
      pD = FD(1594),
      zD = FD(6711),
      jD = FD(41405),
      tD = FD(5589),
      eD = FD(105),
      yD = FD(916),
      hD = FD(791),
      rD = FD(992),
      GD = FD(27),
      BD = FD(987),
      LD = FD(773),
      SD = FD(5604),
      fD = FD(1028),
      nD = FD(1040),
      qD = FD(962),
      ID = FD(977),
      cD = FD(786),
      CD = FD(777),
      ZD = FD(7546),
      VD = FD(41407),
      bD = FD(1104),
      TD = FD(41410),
      iD = FD(41415),
      mD = FD(41424),
      KD = FD(41432),
      ED = FD(38580),
      YD = FD(41437),
      MD = FD(41441);
    const ND = "bloxd-webgpuOffAfterLoss",
      aD = "context:webgl",
      RD = "probe:threw";

    function HD(DD) {
      return DD.includes("Web page caused context loss and was blocked")
    }

    function oD() {
      const DD = document.createElement("canvas");
      let JD = "";
      DD.addEventListener("webglcontextcreationerror", (DD => {
        JD = DD.statusMessage
      }));
      try {
        var FD, kD;
        null === (FD = DD.getContext("webgl")) || void 0 === FD || null === (kD = FD.getExtension("WEBGL_lose_context")) || void 0 === kD || kD.loseContext()
      } catch (sD) {
        return String(sD)
      }
      return JD
    }

    function gD(DD) {
      let JD;
      try {
        JD = DD.getContext("webgl", {
          powerPreference: cD.d
        })
      } catch {
        JD = null
      }
      if (null === JD) return null;
      let FD = null;
      try {
        const DD = JD.getParameter(JD.MAX_TEXTURE_SIZE);
        FD = "number" === typeof DD && DD > 0 ? DD : null
      } catch {
        FD = null
      }
      try {
        var kD;
        null === (kD = JD.getExtension("WEBGL_lose_context")) || void 0 === kD || kD.loseContext()
      } catch {}
      return FD
    }
    const vD = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      PD = "mali_valhall",
      lD = "mali_bifrost",
      OD = "adreno_6",
      QD = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const XD = new Set(["nvidia_pre_turing"]),
      wD = new Set(["intel_gen7_8"]),
      WD = new Set(["intel_gen11"]);

    function AD(DD, JD) {
      return wD.has(JD) || "chrome_os" === DD && WD.has(JD)
    }
    const DJ = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const JJ = 2,
      FJ = new Set(["powervr_rogue"]);

    function kJ(DD, JD) {
      if ("chrome_os" !== DD) return !1;
      const FD = JD();
      return null !== FD && FJ.has((0, xD.m)(FD.vendor, FD.renderer))
    }

    function sJ(DD) {
      return XD.has(DD)
    }

    function UJ(DD, JD, FD) {
      if ("android_qualcomm" === DD && JD === OD && "mobileAndroid" === FD) return "adreno6_webgl2";
      if (!vD.has(DD)) return null;
      if ("android_arm" === DD && JD === lD) return "bifrost_webgl2";
      if ("chromeos_intel" === DD && "intel_gen9" !== JD) return "cros_intel_webgl2";
      const kD = "windows_intel_low" === DD ? QD.get(JD) : void 0;
      return void 0 !== kD ? kD : "android_arm" === DD && JD === PD && "mobileAndroid" !== FD ? "webgpu_default" : "webgl_default"
    }

    function xJ(DD) {
      return eJ((() => {
        var JD, FD, kD, sD;
        const dD = null !== (JD = null === (FD = DD.info) || void 0 === FD ? void 0 : FD.vendor) && void 0 !== JD ? JD : "";
        return "windows" === (0, eD.getOperatingSystem)() && "" !== dD && "intel" !== (0, eD.normaliseGpuVendor)(dD) ? null : ((0, eD.seedGpuVendor)(dD), (0, nD.l)() ? "webgl_default" : UJ((0, UD.d)(), function(DD, JD, FD) {
          return FD !== lD || "" !== DD && !(0, xD.o)(DD, lD) ? (0, xD.i)(DD, JD) : lD
        }(dD, null !== (kD = null === (sD = DD.info) || void 0 === sD ? void 0 : sD.architecture) && void 0 !== kD ? kD : "", (0, xD.q)()), hD.siteUsed))
      }))
    }

    function dJ(DD) {
      return eJ((() => {
        var JD;
        const FD = function(DD, JD, FD) {
          const kD = JD.architecture.toLowerCase(),
            sD = DD => "" === kD || DD.includes(kD);
          if ("windows" !== DD || "amd" !== (0, eD.normaliseGpuVendor)(JD.vendor) || ![...DJ.values()].some(sD)) return !1;
          const xD = FD(),
            dD = null === xD ? void 0 : (0, UD.f)(xD.renderer),
            uD = void 0 === dD ? void 0 : DJ.get(dD);
          return void 0 !== uD && sD(uD)
        }(null !== (JD = (0, eD.pageOperatingSystem)()) && void 0 !== JD ? JD : "other", DD, (() => {
          var DD;
          return null !== (DD = (0, cD.q)()) && void 0 !== DD ? DD : (0, cD.E)()
        }));
        if (!FD) return null;
        const sD = yD.e.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== sD && kD.sb.has(sD) ? "vega_webgl2" : sD
      }))
    }

    function uJ() {
      var DD;
      return {
        gpu: null !== (DD = navigator.gpu) && void 0 !== DD ? DD : null,
        webgl2: YD.f,
        webgl1: () => function(DD) {
          let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VD.c;
          try {
            JD = DD.getContext("webgl")
          } catch {
            JD = null
          }
          if (null === JD) return [aD];
          const kD = [];
          try {
            for (const sD of FD.extensions) null === JD.getExtension(sD) && kD.push(sD);
            for (const [sD, UD] of Object.entries(FD.limits)) {
              const DD = JD[sD],
                FD = "number" === typeof DD ? JD.getParameter(DD) : null;
              ("number" !== typeof FD || FD < UD) && kD.push(`limit:${sD}`)
            }
            const DD = JD.getShaderPrecisionFormat(JD.VERTEX_SHADER, JD.HIGH_FLOAT);
            (null === DD || DD.precision < FD.vertexHighFloatBits) && kD.push("precision:vertex_high_float")
          } catch {
            kD.push(RD)
          }
          try {
            var sD;
            null === (sD = JD.getExtension("WEBGL_lose_context")) || void 0 === sD || sD.loseContext()
          } catch {}
          return kD
        }(document.createElement("canvas")),
        webgl1First: () => yJ((() => kJ((0, eD.getOperatingSystem)(), cD.E))),
        offAfterLoss: DD => yJ((() => DD ? (0, BD.O)() : dD.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: ID.b,
        firefox148: qD.c,
        oldIntelDriver: DD => yJ((() => (0, LD.c)(DD))),
        intelGen9: DD => yJ((() => (0, LD.l)(DD))),
        storeIntelGen9Verdict: DD => {
          GD.h.setItem(LD.B, DD)
        },
        gpuClassWebGlArm: xJ,
        storeGpuClassVerdict: DD => {
          GD.h.setItem(LD.y, DD)
        },
        gpuClassOnWebGl: DD => (0, fD.d)(DD),
        webGlDefaultFamily: DD => {
          var JD;
          const FD = (0, xD.i)(DD.vendor, DD.architecture);
          return AD(null !== (JD = (0, eD.pageOperatingSystem)()) && void 0 !== JD ? JD : "other", FD) || "vega_webgl2" === dJ(DD)
        },
        storeWebGlDefaultFamilyVerdict: DD => {
          GD.h.setItem(LD.H, DD);
          const JD = yJ((() => {
            if ("chrome_os" !== (0, eD.pageOperatingSystem)()) return !1;
            const JD = GD.h.getItem(LD.y),
              FD = (0, cD.m)();
            return (0, SD.h)({
              gpuClass: (0, UD.d)(),
              webGpuSettingOn: !0 === GD.h.getItem(sD.sc),
              classVerdict: JD,
              classVerdictOnWebGl: (0, fD.d)(JD),
              familyVerdictOnWebGl: DD,
              adapterFamily: null === FD ? null : (0, xD.i)(FD.vendor, FD.architecture)
            })
          }));
          (0, SD.i)(JD)
        },
        vegaWebGpuArm: dJ,
        override: () => {
          var DD, JD;
          const FD = tJ();
          return zJ ??= null !== (DD = null === FD || void 0 === FD ? void 0 : FD.from) && void 0 !== DD ? DD : null, null !== (JD = null === FD || void 0 === FD ? void 0 : FD.asked) && void 0 !== JD ? JD : null
        },
        claimed: () => {
          const DD = hJ((0, pD.h)());
          return "webgpu" === DD && (0, nD.l)() ? null : DD
        },
        webGpuSetting: () => {
          if ((0, nD.l)()) return null;
          const DD = GD.h.getItem(sD.sc);
          return "boolean" === typeof DD ? DD : null
        },
        heldBack: () => fD.g,
        storeHoldbackSpared: DD => {
          GD.h.setItem(LD.s, DD)
        },
        intelGen9OnWebGl: () => fD.i,
        Ct: () => yJ((() => (0, tD.g)(eD.featureFlags.settings.canUseShaderPacks))),
        windows: () => yJ((() => "windows" === (0, eD.getOperatingSystem)())),
        defaultCompatibility: ED.e
      }
    }

    function pJ() {
      var DD, JD;
      return null !== (DD = null === (JD = tJ(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === JD ? void 0 : JD.asked) && void 0 !== DD ? DD : null
    }
    let zJ = null;

    function jJ() {
      return zJ
    }

    function tJ() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, uD.n)("render") && "webgl1" === (0, uD.j)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const JD = [
        ["url", () => new URLSearchParams(window.location.search).get(jD.e)],
        ["key", () => GD.h.getItem(jD.f)],
        ["legacy", () => {
          const JD = localStorage.getItem(ND);
          return null !== JD && DD && localStorage.removeItem(ND), "1" === JD ? "webgl2" : null
        }]
      ];
      for (const [FD, kD] of JD) {
        let DD = null;
        try {
          DD = hJ(kD())
        } catch {}
        if (null !== DD) return {
          asked: DD,
          from: FD
        }
      }
      return null
    }

    function eJ(DD) {
      try {
        return DD()
      } catch {
        return null
      }
    }

    function yJ(DD) {
      try {
        return DD()
      } catch {
        return !1
      }
    }

    function hJ(DD) {
      return "lite" === DD ? "webgpu" : "webgl2" === DD || "babylon" === DD ? "webgl" : null
    }

    function rJ(DD) {
      return "none" === DD || "compatibility_mode" === DD
    }
    async function GJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uJ();
      const JD = await async function(DD) {
        var JD, FD, kD;
        const sD = SJ(DD),
          {
            source: UD
          } = sD,
          dD = !sD.asked,
          uD = "gpu" in sD && sD.heldBack,
          pD = function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return uD && !rJ(DD) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: UD
            } : {
              reason: DD,
              adapter: JD,
              source: UD
            }
          };
        if (!("gpu" in sD)) return pD(sD.refused);
        let zD;
        try {
          zD = await (0, bD.i)((0, CD.j)(sD.gpu, {
            compatibility: LJ(DD, sD)
          }), QJ, `requestAdapter didn't settle in ${QJ/1e3} s`)
        } catch {
          return pD("adapter_error")
        }
        if ("string" === typeof zD) return pD(zD);
        const {
          adapter: jD,
          compatibility: tD
        } = zD, eD = (0, CD.c)(jD);
        if ((0, CD.f)(jD)) return pD("software_adapter", eD);
        const yD = DD.windows() && sJ((0, xD.i)(eD.vendor, eD.architecture));
        if (DD.storeHoldbackSpared(yD), uD && !yD) return pD("webgl_holdback");
        const hD = DD.intelGen9(jD);
        DD.storeIntelGen9Verdict(hD);
        const rD = hD ? null : DD.gpuClassWebGlArm(jD);
        DD.storeGpuClassVerdict(null !== rD && void 0 !== rD && rD);
        const GD = DD.webGlDefaultFamily(eD);
        if (DD.storeWebGlDefaultFamilyVerdict(GD), dD && DD.oldIntelDriver(jD)) return pD("old_intel_driver", eD);
        const BD = pD(null !== (JD = BJ(UD, {
            intelGen9: hD,
            webGlArm: rD,
            webGlDefaultFamily: GD
          }, DD)) && void 0 !== JD ? JD : tD ? "compatibility_mode" : "none", eD),
          LD = rJ(BD.reason) && null !== (FD = null === (kD = DD.vegaWebGpuArm) || void 0 === kD ? void 0 : kD.call(DD, eD)) && void 0 !== FD ? FD : null;
        return null === LD || "vega_webgl2" === LD ? BD : {
          ...BD,
          vegaArm: LD
        }
      }(DD);
      if (rJ(JD.reason)) return {
        backend: "webgpu",
        ...JD
      };
      const FD = "webgl1" === DD.override(),
        kD = "not_requested" === JD.reason && ("override" === JD.source || "claim" === JD.source),
        sD = !FD && !kD && DD.webgl1First();
      if (!FD && !sD && DD.webgl2()) return {
        backend: "webgl",
        ...JD
      };
      const UD = DD.webgl1();
      return 0 === UD.length ? {
        backend: "webgl1",
        ...JD
      } : sD && DD.webgl2() ? {
        backend: "webgl",
        ...JD
      } : {
        missing: UD
      }
    }

    function BJ(DD, JD, FD) {
      let {
        intelGen9: kD,
        webGlArm: sD,
        webGlDefaultFamily: UD
      } = JD;
      return "default" !== DD ? null : kD && FD.intelGen9OnWebGl() ? "intel_gen9" : null !== sD && FD.gpuClassOnWebGl(sD) ? "gpu_class_webgl" : UD ? "gpu_wasm_arm" : null
    }

    function LJ(DD, JD) {
      let {
        source: FD
      } = JD;
      return "pack" === FD || "claim" === FD ? void 0 : (0, ED.m)(FD, DD.defaultCompatibility)
    }

    function SJ(DD) {
      const JD = DD.override(),
        FD = DD.webGpuSetting(),
        kD = null === JD && !0 !== FD && DD.Ct(),
        sD = null !== JD || null !== FD || kD ? null : DD.claimed(),
        UD = null !== JD ? "override" : !0 === FD ? "setting" : kD ? "pack" : !1 === FD ? "setting" : null !== sD ? "claim" : "default",
        xD = function(DD) {
          return "override" === DD || "setting" === DD
        }(UD);
      if ("webgl" === JD || "webgl1" === JD || "webgl" === sD || "setting" === UD && !1 === FD) return {
        source: UD,
        asked: xD,
        refused: "not_requested"
      };
      if (!DD.gpu) return {
        source: UD,
        asked: xD,
        refused: "no_webgpu_api"
      };
      const dD = "default" === UD && DD.heldBack();
      if (dD && !DD.windows()) return {
        source: UD,
        asked: xD,
        refused: "webgl_holdback"
      };
      const uD = xD ? null : function(DD, JD) {
        if (DD.offAfterLoss(JD)) return "off_after_loss";
        if (DD.fewWasmMemories()) return "few_wasm_memories";
        return DD.firefox148() ? "firefox_148" : null
      }(DD, "pack" === UD);
      return null !== uD ? {
        source: UD,
        asked: xD,
        refused: dD ? "webgl_holdback" : uD
      } : {
        source: UD,
        asked: xD,
        heldBack: dD,
        gpu: DD.gpu
      }
    }
    let fJ = !1;
    async function nJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uJ();
      if (null === DD) return null;
      const FD = await GJ(JD);
      return fJ = !("missing" in FD) && "webgpu" === FD.backend && "claim" === FD.source, "missing" in FD ? FD : {
        ...FD,
        load: DD[FD.backend]
      }
    }
    async function qJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uJ().gpu,
        kD = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== DD.backend) return !1;
      const sD = YJ(DD, JD, "indirectDraws", "off", "on");
      if (null !== sD) return sD;
      if ("vega_webgpu_no_indirect" === DD.vegaArm) return !0;
      if (null !== DD.adapter && (0, LD.o)(DD.adapter, kD)) return !0;
      if (null === FD) return !1;
      try {
        var UD;
        const DD = await (0, bD.i)(FD.requestAdapter({
          powerPreference: "low-power"
        }).then((async DD => (null !== DD && await (0, CD.e)(DD), DD))), QJ, `the low-power requestAdapter didn't settle in ${QJ/1e3} s`);
        return (0, LD.o)(null !== (UD = null === DD || void 0 === DD ? void 0 : DD.info) && void 0 !== UD ? UD : {}, kD)
      } catch (xD) {
        return xD instanceof bD.e
      }
    }

    function IJ(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, eD.pageOperatingSystem)();
      if ("webgpu" !== DD.backend) return !1;
      const sD = YJ(DD, JD, "terrainFetch", "texture", "storage");
      return null !== sD ? sD : null !== DD.adapter && ((0, LD.j)(DD.adapter, FD) || (0, LD.g)(DD.adapter, kD))
    }

    function cJ(DD, JD) {
      if ("webgpu" !== DD.backend) return !1;
      const FD = YJ(DD, JD, "skyOrder", "early", "last");
      return null !== FD ? FD : null !== DD.adapter && (0, xD.i)(DD.adapter.vendor, DD.adapter.architecture) === PD
    }
    const CJ = new Set(["android", "chrome_os", "linux"]);

    function ZJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, eD.pageOperatingSystem)();
      if ("webgpu" !== DD.backend) return !1;
      const kD = YJ(DD, JD, "uploadCopies", "off", "on");
      return null !== kD ? kD : !("compatibility_mode" !== DD.reason || null === FD || !CJ.has(FD)) || null !== DD.adapter && "powervr_rogue" === (0, xD.i)(DD.adapter.vendor, DD.adapter.architecture)
    }

    function VJ(DD, JD, FD) {
      if ("webgpu" !== DD.backend) return !1;
      const kD = YJ(DD, JD, "sceneDepth", "off", "on");
      return null !== kD ? kD : null !== DD.adapter && (0, LD.k)(DD.adapter, FD)
    }

    function bJ(DD, JD) {
      return "webgl" === DD.backend ? YJ(DD, JD, "instancedTerrain", "1", "0") : null
    }

    function TJ(DD, JD) {
      return "webgl" === DD.backend ? YJ(DD, JD, "lifeformFold", "1", "0") : null
    }

    function iJ(DD, JD) {
      if ("webgl" === DD.backend) {
        const FD = !0 === YJ(DD, JD, "glFenceTrim", "on", "off"),
          kD = !0 === YJ(DD, JD, "constantArrays", "on", "off");
        return (FD ? KD.e : 0) | (kD ? KD.d : 0)
      }
      if ("webgpu" === DD.backend) {
        return (!0 === YJ(DD, JD, "gpuWorkDoneTrim", "on", "off") ? KD.f : 0) | ("vega_webgpu_pacing" === DD.vegaArm ? KD.g : 0)
      }
      return 0
    }

    function mJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, eD.pageOperatingSystem)();
      if ("webgl" !== DD.backend) return 0;
      const kD = YJ(DD, JD, "vaoPool", "1", "0");
      if (!(null !== kD && void 0 !== kD ? kD : "ios" === FD)) return 0;
      const sD = !0 === YJ(DD, JD, "vaoPoolSize", "256", "64");
      return KD.m | (sD ? KD.j : 0)
    }

    function KJ(DD, JD) {
      return "webgpu" !== DD.backend || JD && (null === DD.adapter || !(0, BD.P)(DD.adapter))
    }

    function EJ(DD, JD, FD, kD) {
      const sD = new URLSearchParams(JD).get(FD),
        UD = null !== sD && void 0 !== sD ? sD : null === DD ? null : (0, pD.f)(FD);
      return null !== UD && kD(UD) ? (fJ ||= null === sD && "webgpu" === (null === DD || void 0 === DD ? void 0 : DD.backend), UD) : null
    }

    function YJ(DD, JD, FD, kD, sD) {
      const UD = EJ(DD, JD, FD, (DD => DD === kD || DD === sD));
      return null === UD ? null : UD === kD
    }

    function MJ(DD) {
      return null !== DD && "missing" in DD
    }

    function NJ(DD) {
      return 1 === DD.missing.length && DD.missing[0] === aD
    }

    function aJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !oJ(),
        FD = arguments.length > 2 ? arguments[2] : void 0;
      return JD ? function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dD.e,
          FD = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const kD = "start_failed" === DD || "pipeline_failed" === DD,
            sD = (0, MD.g)(DD, FD),
            UD = JD.turnOffWebGpuAfterDeviceLoss(kD ? "visible" : (0, BD.p)((0, rD.j)()), kD, sD);
          return fJ && (0, pD.q)("webgpuLoss"), JD.isWebGpuOffAfterLoss() && "webgpu" === hJ(GD.h.getItem(jD.f)) && GD.h.removeItem(jD.f), (0, uD.n)("webgpuloss") && (0, zD.d)((JD => {
            var FD;
            JD.noteWebGpuLoss("wasm", UD ? DD : `${DD}, which storage didn't keep`, null !== (FD = sD.message) && void 0 !== FD ? FD : null)
          })), UD
        } catch {
          return !1
        }
      }(DD, dD.e, FD) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const RJ = "framePacing";

    function HJ(DD, JD) {
      const FD = EJ("webgpu" === (null === JD || void 0 === JD ? void 0 : JD.backend) ? JD : null, DD, RJ, (DD => /^\d{1,9}$/.test(DD)));
      return null !== FD ? Number(FD) : "webgpu" === (null === JD || void 0 === JD ? void 0 : JD.backend) && "vega_webgpu_pacing" === JD.vegaArm ? JJ : void 0
    }

    function oJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === hJ(new URLSearchParams(DD).get(jD.e))
      } catch {
        return !1
      }
    }

    function gJ(DD) {
      return !!vJ(DD) || DD instanceof Error && !(DD instanceof WebAssembly.RuntimeError) && DD.message.startsWith(`${ZD.n.RenderSurfaceUnusable}:`)
    }

    function vJ(DD) {
      const {
        name: JD,
        message: FD
      } = null !== DD && void 0 !== DD ? DD : {};
      return "InvalidStateError" === JD && "string" === typeof FD && FD.startsWith("GPUDevice.")
    }

    function PJ(DD) {
      const JD = DD;
      return "function" === typeof JD.O4 && "function" === typeof JD.F_ ? JD : null
    }

    function lJ(DD) {
      return "function" === typeof DD.De ? DD : null
    }
    const OJ = "openRenderer";
    const QJ = 5e3,
      XJ = 15e3;
    async function wJ(DD, JD, FD, kD, sD, UD) {
      const xD = () => (0, bD.i)(function(DD, JD, FD, kD, sD, UD) {
          const xD = (0, TD.g)(DD, JD, (() => DD.De(FD, kD, sD, UD.indirectHangs, UD.storagePullBreaks, UD.splitPassBreaks, UD.earlySky, UD.instancedTerrain, UD.cellLight, UD.framesAhead, UD.webGpuRestores, UD.bufferCopiesCrash, UD.khrWarmLinks, UD.heldFrames, UD.lifeformFold, UD.underwaterTwins, UD.khrWarmGate, UD.iosWebKit15))),
            {
              firstVertex: dD
            } = UD;
          return void 0 === dD ? xD : xD.then((DD => ((0, mD.b)(FD, dD), DD)))
        }(DD, JD, FD, kD, sD, UD), XJ, `${ZD.n.RenderSurfaceUnusable}: the renderer didn't open in ${XJ/1e3} s`, AJ),
        dD = new iD.g(FD);
      try {
        return await xD()
      } catch (uD) {
        if (!(0, iD.i)(uD)) throw uD;
        const DD = await dD.waitForRestore();
        if ("restored" !== DD) throw uD.message += "not_restored" === DD ? `; not restored in ${iD.d/1e3} s` : "; no loss event", uD;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await xD()
      } finally {
        dD.stop()
      }
    }
    async function WJ(DD, JD, FD, kD, sD, UD) {
      if ("function" !== typeof DD.PDD) throw new Error("this core has no set_renderer");
      const xD = await wJ(JD, OJ, FD, sD, kD, UD);
      try {
        DD.PDD(xD)
      } catch (dD) {
        throw AJ(xD), dD
      }
    }

    function AJ(DD) {
      try {
        DD.free()
      } catch {}
    }
  },
  41407: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    const kD = {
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
  41415: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD,
      g: () => xD,
      i: () => sD,
      l: () => UD
    });
    const kD = 1e4;

    function sD(DD) {
      return DD instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(DD.message)
    }

    function UD(DD) {
      return DD instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(DD.message)
    }
    class xD {
      constructor(DD) {
        var JD, FD;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = DD => {
          var JD;
          DD.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (JD = this.wake) || void 0 === JD || JD.call(this)
        }, this.onRestored = () => {
          var DD;
          this.restoredSeen = !0, null === (DD = this.wake) || void 0 === DD || DD.call(this)
        };
        const kD = DD;
        this.target = "function" === typeof(null === kD || void 0 === kD ? void 0 : kD.addEventListener) && "function" === typeof kD.removeEventListener ? kD : null, null === (JD = this.target) || void 0 === JD || JD.addEventListener("webglcontextlost", this.onLost), null === (FD = this.target) || void 0 === FD || FD.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const DD = Date.now();
        return new Promise((JD => {
          let FD = null;
          const sD = DD => {
              this.wake = null, null !== FD && clearTimeout(FD), JD(DD)
            },
            UD = () => {
              if (this.restoredSeen) return void sD("restored");
              null !== FD && clearTimeout(FD);
              const JD = Date.now() - DD,
                xD = this.lossSeen ? kD : 1e3;
              JD >= xD ? sD(this.lossSeen ? "not_restored" : "no_loss_event") : FD = setTimeout(UD, xD - JD)
            };
          this.wake = UD, UD()
        }))
      }
      stop() {
        var DD, JD;
        this.wake = null, null === (DD = this.target) || void 0 === DD || DD.removeEventListener("webglcontextlost", this.onLost), null === (JD = this.target) || void 0 === JD || JD.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41432: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      e: () => uD,
      f: () => pD,
      g: () => eD,
      j: () => tD,
      m: () => jD,
      q: () => hD,
      r: () => yD
    });
    var kD = FD(916),
      sD = FD(105);
    const UD = 1,
      xD = 2,
      dD = 3,
      uD = 4,
      pD = 8,
      zD = 16,
      jD = 32,
      tD = 64,
      eD = 128;

    function yD(DD, JD) {
      return 0 === JD ? DD : (null !== DD && void 0 !== DD ? DD : 0) | JD
    }

    function hD(DD) {
      var JD;
      const FD = (0, sD.pageOperatingSystem)();
      return null !== (JD = function(DD, JD, FD, kD) {
        if ("android" === JD && !FD) return "flush" === kD ? "webgl" === DD ? UD : void 0 : "pause_compiles" !== kD || "webgl" !== DD && "webgpu" !== DD ? void 0 : xD
      }(DD, FD, (0, sD.isMobileApp)(), kD.e.android_held_frames_v1)) && void 0 !== JD ? JD : function(DD, JD, FD) {
        return "windows" !== JD || "webgl" !== DD && "webgpu" !== DD || "capped" !== FD ? void 0 : dD
      }(DD, FD, kD.e.cpu_warm_links_v1)
    }
  },
  41394: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sJ,
      h: () => wD,
      j: () => zJ,
      l: () => OD,
      m: () => tJ,
      n: () => uJ,
      q: () => lD,
      r: () => XD,
      s: () => vD,
      t: () => DJ,
      x: () => FJ,
      A: () => BJ,
      E: () => GJ,
      G: () => dJ,
      H: () => WD,
      L: () => UJ,
      P: () => LJ,
      T: () => xJ,
      U: () => eJ,
      X: () => pJ,
      Y: () => kJ,
      $: () => SJ
    });
    var kD = FD(132),
      sD = FD(18),
      UD = FD(6343),
      xD = FD(105),
      dD = FD(786),
      uD = FD(2590),
      pD = FD(992),
      zD = FD(27),
      jD = FD(2587),
      tD = FD(977),
      eD = FD(41397),
      yD = FD(41424),
      hD = FD(41450),
      rD = FD(41432),
      GD = FD(916),
      BD = FD(41470);
    const LD = 1,
      SD = new Set(["intel_gen7_8", "intel_gen9"]),
      fD = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      nD = SD;

    function qD(DD) {
      return function(DD, JD, FD, kD) {
        if ("webgl" !== DD || "windows" !== JD) return;
        const sD = kD();
        return null !== sD && (SD.has(sD) || fD.has(sD) && "capped" === FD) ? LD : void 0
      }(DD.backend, (0, xD.pageOperatingSystem)(), GD.e.khr_warm_links_v1, (() => (0, BD.e)(DD)))
    }

    function ID(DD) {
      return function(DD, JD, FD) {
        if ("android" === JD) return !1;
        if ("webgl" !== DD || "windows" !== JD) return;
        const kD = FD();
        return (null === kD || !nD.has(kD)) && void 0
      }(DD.backend, (0, xD.pageOperatingSystem)(), (() => (0, BD.e)(DD)))
    }
    var cD = FD(41476),
      CD = (FD(41510), FD(41630)),
      ZD = FD(898),
      VD = FD(905),
      bD = FD(791),
      TD = FD(848);
    const iD = new Set(["windows", "macos", "chrome_os"]);

    function mD() {
      const DD = (0, xD.getOperatingSystem)();
      if ((0, xD.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === DD ? "ios" : "other",
        os: DD
      };
      if (!(0, xD.isBlink)() || !iD.has(DD)) return null;
      const JD = (0, dD.x)();
      if (!JD || "none" !== (0, TD.c)(JD)) return null;
      const FD = (0, VD.m)(JD.vendor, JD.renderer),
        kD = (0, ZD.g)("");
      return "unknown" === FD || "other" === FD || null === kD ? null : {
        vendor: (0, xD.normaliseGpuVendor)(JD.vendor),
        family: FD,
        gpuClass: kD,
        os: DD
      }
    }

    function KD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, eD.j)(),
          override: () => (0, eD.U)(!1)
        },
        JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD;
      try {
        const FD = JD();
        if (null === FD) return !1;
        const kD = (0, eD.Mb)(DD);
        if (!("gpu" in kD) || kD.heldBack && (!DD.windows() || !(0, eD.r)(FD.family))) return !1;
        if ("windows" === FD.os && "qualcomm" === FD.vendor && void 0 === (0, eD.k)(DD, kD)) return !1;
        const sD = "windows" === FD.os && "intel_gen9" === FD.family,
          UD = {
            intelGen9: sD,
            webGlArm: sD ? null : (0, eD.q)(FD.gpuClass, FD.family, bD.siteUsed),
            webGlDefaultFamily: (0, eD.Eb)(FD.os, FD.family)
          };
        return null === (0, eD.l)(kD.source, UD, DD)
      } catch (FD) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", FD), !1
      }
    }
    var ED = FD(41496),
      YD = FD(2188),
      MD = FD(1021);

    function ND(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (DD) {
        case "override":
          return `override:${null!==JD&&void 0!==JD?JD:"unknown"}`;
        case "setting":
          return `setting:${(0,MD.g)(!1,FD)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return DD;
        default:
          return DD
      }
    }
    var aD = FD(41437);
    const RD = "wasmJoinBuild";
    let HD = null,
      oD = null,
      gD = null;

    function vD(DD) {
      gD = DD
    }
    let PD = !1;

    function lD() {
      PD = !0
    }

    function OD() {
      return PD
    }
    let QD = !1;

    function XD() {
      QD = !0
    }

    function wD() {
      return QD
    }

    function WD() {
      return gD
    }
    let AD = null;

    function DJ(DD) {
      AD = DD, (0, pD.e)(DD), jD.d.noteOpened()
    }
    const JJ = "wasmClientRenderLost";

    function FJ() {
      zD.l.setItem(JJ, !0)
    }

    function kJ() {
      return !0 === zD.l.getItem(JJ)
    }

    function sJ() {
      AD = null
    }

    function UJ() {
      return AD
    }

    function xJ() {
      if (null === HD) {
        zD.h.removeItem("wasmLastPick"), zD.h.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, pD.l)(), HD = (0, tD.l)().then((() => (0, eD.M)(cD.d))).then((DD => (jD.d.notePick(DD, (0, xD.pageOperatingSystem)()), function(DD) {
          if (null !== DD && !("missing" in DD) && "not_requested" === DD.reason) try {
            (0, YD.h)({
              id: "device.webgpu_not_requested",
              value: ND(DD.source, (0, eD.R)())
            })
          } catch (JD) {
            console.error("Failed to report device.webgpu_not_requested", JD)
          }
        }(DD), null === DD || (0, eD.z)(DD) || (oD = CD.c[DD.backend], sD.e.followGameGpu("webgpu" === DD.backend ? DD.adapter : null), "webgpu" === DD.backend && (0, ED.d)()), DD)))
      }
      return HD
    }

    function dJ() {
      return oD
    }

    function uJ(DD) {
      return DD ? DD.load() : Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '@bloxd/wasm/client'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      })).then((DD => DD.bloxdWasmClient))
    }

    function pJ(DD) {
      zD.h.setItem(RD, DD)
    }

    function zJ() {
      return null !== zD.h.getItem(RD)
    }

    function jJ(DD, JD) {
      const FD = zD.h.getItem(RD);
      return null === FD ? function(DD) {
        if (!1 === (0, dD.w)()) return "webgl1";
        if (void 0 !== (0, kD.b)(DD, "webgpu") && KD()) return "webgpu";
        return function() {
          try {
            return (0, eD.Fb)((0, xD.getOperatingSystem)(), dD.q)
          } catch (DD) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", DD), !1
          }
        }() ? "webgl1" : "webgl"
      }(DD) : "none" === FD ? null : "string" === typeof FD && void 0 !== (0, kD.b)(DD, FD) ? FD : (JD && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(FD)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function tJ() {
      if (null === cD.d) return uJ(null);
      const DD = jJ(cD.d, !0);
      return null === DD ? null : cD.d[DD]()
    }

    function eJ() {
      if (null !== HD || null === cD.d) return;
      const DD = jJ(cD.d, !1);
      ("webgl" === DD || "webgpu" === DD && (0, dD.t)()) && (0, aD.c)()
    }
    let yJ = null,
      hJ = null,
      rJ = null;

    function GJ() {
      return yJ ??= xJ().then((async DD => {
        const JD = null !== DD && !(0, eD.z)(DD),
          FD = JD ? qD(DD) : void 0,
          kD = {
            indirectHangs: JD && await (0, eD.$)(DD, window.location.search),
            storagePullBreaks: JD && (0, eD.ob)(DD, window.location.search),
            splitPassBreaks: JD && (0, eD.lb)(DD, window.location.search),
            earlySky: JD && (0, eD.Z)(DD, window.location.search),
            instancedTerrain: JD ? (0, eD.bb)(DD, window.location.search) : null,
            cellLight: JD && await (0, UD.j)("cellLight"),
            framesAhead: (0, eD.p)(window.location.search, JD ? DD : null),
            webGpuRestores: !JD || (0, eD.tb)(DD, (0, hD.d)()),
            bufferCopiesCrash: JD && (0, eD.W)(DD, window.location.search),
            firstVertex: JD ? (0, yD.f)(DD.backend, window.location.search) : void 0,
            khrWarmLinks: FD,
            khrWarmGate: (sD = FD, function(DD, JD) {
              return (void 0 === DD || "gate_off" !== JD) && void 0
            }(sD, GD.e.khr_warm_gate_v1)),
            underwaterTwins: JD ? ID(DD) : void 0,
            heldFrames: JD ? (0, rD.r)((0, rD.q)(DD.backend), (0, eD.ib)(DD, window.location.search) | (0, eD.qb)(DD, window.location.search)) : void 0,
            lifeformFold: JD ? (0, eD.fb)(DD, window.location.search) : null,
            iosWebKit15: JD ? (0, uD.d)() : void 0
          };
        var sD;
        return hJ = kD.indirectHangs, rJ = !kD.webGpuRestores, kD
      })), yJ
    }

    function BJ() {
      return hJ
    }

    function LJ() {
      return rJ
    }
    async function SJ() {
      const DD = null === HD ? null : await HD;
      return null !== DD && (0, eD.z)(DD) && (HD = null, yJ = null, hJ = null, rJ = null), xJ()
    }
  },
  41424: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      f: () => UD
    });
    var kD = FD(905);
    const sD = "provokingVertex";

    function UD(DD, JD) {
      if ("webgl" !== DD) return;
      const FD = new URLSearchParams(JD).get(sD);
      return "first" === FD || "last" !== FD && null
    }
    const xD = new WeakSet;

    function dD(DD, JD) {
      var FD, sD;
      let UD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (FD = null === (sD = globalThis.navigator) || void 0 === sD ? void 0 : sD.userAgent) && void 0 !== FD ? FD : "";
      try {
        !1 === JD || xD.has(DD) || (xD.add(DD), DD.addEventListener("webglcontextrestored", (() => {
          dD(DD, JD, UD)
        })));
        const FD = DD.getContext("webgl2");
        if (null === FD || FD.isContextLost()) return !1;
        if (!(null !== JD && void 0 !== JD ? JD : function(DD, JD) {
            var FD, sD;
            const UD = DD.getExtension("WEBGL_debug_renderer_info");
            if (null === UD) return !1;
            return function(DD, JD, FD) {
              return FD.includes("Windows") && "adreno_6" === (0, kD.m)(DD, JD)
            }(String(null !== (FD = DD.getParameter(UD.UNMASKED_VENDOR_WEBGL)) && void 0 !== FD ? FD : ""), String(null !== (sD = DD.getParameter(UD.UNMASKED_RENDERER_WEBGL)) && void 0 !== sD ? sD : ""), JD)
          }(FD, UD))) return !1;
        const sD = FD.getExtension("WEBGL_provoking_vertex");
        return null !== sD && (sD.provokingVertexWEBGL(sD.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (uD) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", uD), !1
      }
    }
  },
  41441: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD,
      d: () => dD,
      g: () => zD,
      h: () => xD
    });
    var kD = FD(1001),
      sD = FD(1015);
    let UD;

    function xD(DD) {
      var JD;
      const FD = UD;
      return UD = void 0, null !== (JD = uD(DD)) && void 0 !== JD ? JD : FD
    }

    function dD(DD) {
      try {
        const JD = uD(DD);
        void 0 !== JD && (UD = JD, (0, sD.f)((0, kD.p)(JD.reason, JD.message)))
      } catch (JD) {
        console.warn("Couldn't keep the WebGPU loss's cause", JD)
      }
    }

    function uD(DD) {
      var JD;
      const FD = null === DD || void 0 === DD || null === (JD = DD.B_) || void 0 === JD ? void 0 : JD.call(DD),
        kD = null === DD || void 0 === DD ? void 0 : DD.e_();
      if (void 0 === kD) return;
      const sD = new Error(kD);
      return void 0 !== FD && (sD.reason = FD), sD
    }

    function pD(DD) {
      return DD instanceof Error ? DD : void 0
    }

    function zD(DD, JD) {
      return "lost" !== DD && "frames_refused" !== DD ? {} : (0, kD.p)("frames_refused" === DD ? DD : null === JD || void 0 === JD ? void 0 : JD.reason, null === JD || void 0 === JD ? void 0 : JD.message)
    }
  },
  41476: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      d: () => UD
    });
    var kD = FD(41482);
    const sD = new WeakSet;
    const UD = {
        webgpu: async () => (function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === DD || sD.has(DD.prototype)) return;
          sD.add(DD.prototype);
          const JD = DD.prototype.requestDevice;
          DD.prototype.requestDevice = function(DD) {
            var FD;
            const sD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.requiredLimits) && void 0 !== FD ? FD : {},
              UD = Object.keys(sD).filter((DD => !(DD in this.limits)));
            if (0 === UD.length) return JD.call(this, DD);
            const xD = Object.fromEntries(Object.entries(sD).filter((DD => {
              let [JD] = DD;
              return JD in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${UD.join(", ")}`), (0, kD.reportDroppedRequiredLimits)(UD), JD.call(this, {
              ...DD,
              requiredLimits: xD
            })
          }
        }(), (await FD.e(8).then((() => FD(46465)))).bloxdWasmWebgpu),
        webgl: async () => (await FD.e(6).then((() => FD(46476)))).bloxdWasmWebgl,
        webgl1: async () => (await FD.e(7).then((() => FD(46488)))).bloxdWasmWebgl1
      },
      xD = async () => (await FD.e(5).then((() => FD(46499)))).compileAnimationPackInWasm
  },
  41470: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => pD
    });
    var kD = FD(905),
      sD = FD(105),
      UD = FD(786);
    const xD = new Set(["android", "ios"]);
    let dD = null;

    function uD() {
      return dD ??= function() {
        let DD = null;
        try {
          var JD, FD, sD;
          const xD = document.createElement("canvas"),
            dD = {
              powerPreference: UD.d
            };
          if (DD = null !== (JD = xD.getContext("webgl2", dD)) && void 0 !== JD ? JD : xD.getContext("webgl", dD), !DD) return null;
          const uD = DD.getExtension("WEBGL_debug_renderer_info");
          if (!uD) return "unknown";
          const pD = String(null !== (FD = DD.getParameter(uD.UNMASKED_RENDERER_WEBGL)) && void 0 !== FD ? FD : "");
          return "" === pD ? "unknown" : (0, kD.m)(String(null !== (sD = DD.getParameter(uD.UNMASKED_VENDOR_WEBGL)) && void 0 !== sD ? sD : ""), pD)
        } catch {
          return null
        } finally {
          try {
            var xD, dD;
            null === (xD = DD) || void 0 === xD || null === (dD = xD.getExtension("WEBGL_lose_context")) || void 0 === dD || dD.loseContext()
          } catch {}
        }
      }(), dD
    }

    function pD(DD) {
      const JD = (0, sD.pageOperatingSystem)();
      return null === JD ? null : function(DD, JD, FD) {
        const sD = "software_adapter" === DD.reason ? null : DD.adapter,
          UD = null === sD || "" === sD.vendor ? null : (0, kD.i)(sD.vendor, sD.architecture);
        return null !== UD && "other_intel" !== UD ? UD : xD.has(JD) ? null : FD()
      }(DD, JD, uD)
    }
  },
  38580: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      i: () => zD,
      m: () => pD
    });
    var kD = FD(905),
      sD = FD(105),
      UD = FD(777),
      xD = FD(1028);
    const dD = new Set;

    function uD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dD;
      if (xD.g) return;
      const JD = (0, sD.pageOperatingSystem)();
      if ("android" !== JD && "windows" !== JD) return;
      if ("windows" === JD) {
        if ((0, xD.d)("webgl_default")) return;
        return DD => "qualcomm" === (0, sD.normaliseGpuVendor)((0, UD.c)(DD).vendor)
      }
      const FD = (0, kD.q)();
      return null !== FD && DD.has(FD) ? DD => (0, kD.o)((0, UD.c)(DD).vendor, FD) : void 0
    }

    function pD(DD, JD) {
      return "override" === DD ? () => !0 : JD()
    }
    async function zD() {
      try {
        const DD = uD(),
          JD = navigator.gpu;
        if (void 0 === DD || void 0 === JD) return !1;
        const FD = await (0, UD.j)(JD, {
          seed: !1,
          compatibility: DD
        });
        return "string" !== typeof FD && FD.compatibility && !(0, UD.f)(FD.adapter)
      } catch (DD) {
        return console.error("WebGPU compatibility-mode adapter request failed.", DD), !1
      }
    }
  },
  41437: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      f: () => uD
    });
    var kD = FD(786);
    let sD = !1;

    function UD() {
      let DD = null;
      try {
        return DD = document.createElement("canvas").getContext("webgl2"), null !== DD
      } catch {
        return !1
      } finally {
        try {
          var JD, FD;
          null === (JD = DD) || void 0 === JD || null === (FD = JD.getExtension("WEBGL_lose_context")) || void 0 === FD || FD.loseContext()
        } catch {}
      }
    }

    function xD() {
      "hidden" === document.visibilityState && (sD = !1, document.removeEventListener("visibilitychange", xD))
    }

    function dD() {
      sD || "visible" !== document.visibilityState || !(0, kD.t)() && !UD() || (sD = !0, document.addEventListener("visibilitychange", xD))
    }

    function uD() {
      return sD || UD()
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);