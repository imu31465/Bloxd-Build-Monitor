export const id = 271;
export const ids = [271];
export const modules = {
  40997: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      h: () => HY
    });
    const lY = "renderer",
      HY = "bloxdRenderer"
  },
  40989: (YY, QY, bY) => {
    bY.d(QY, {
      $: () => rQ,
      Bb: () => iQ,
      Cb: () => NY,
      D: () => WQ,
      F: () => tQ,
      Fb: () => EQ,
      H: () => nQ,
      Ib: () => kY,
      Jb: () => lQ,
      L: () => sQ,
      Mb: () => IQ,
      O: () => SQ,
      Pb: () => GQ,
      Q: () => LQ,
      Tb: () => IY,
      U: () => xQ,
      Xb: () => sY,
      Y: () => ZQ,
      Z: () => yQ,
      _: () => cQ,
      c: () => XQ,
      db: () => mQ,
      fb: () => wQ,
      g: () => JQ,
      h: () => VQ,
      hb: () => dQ,
      j: () => DQ,
      jb: () => aQ,
      m: () => eQ,
      n: () => NQ,
      nb: () => gQ,
      qb: () => hQ,
      r: () => vQ,
      tb: () => PQ,
      v: () => HQ,
      xb: () => zQ,
      z: () => MQ
    });
    var lY = bY(986),
      HY = bY(438),
      vY = bY(955),
      qY = bY(962),
      BY = bY(16),
      VY = bY(1688),
      yY = bY(1649),
      pY = bY(6629),
      ZY = bY(40997),
      fY = bY(5529),
      CY = bY(105),
      oY = bY(978),
      FY = bY(802),
      xY = bY(1041),
      KY = bY(29),
      eY = bY(1033),
      DY = bY(789),
      GY = bY(5550),
      AY = bY(1073),
      LY = bY(1092),
      mY = bY(1013),
      PY = bY(1021),
      rY = bY(799),
      jY = bY(792),
      cY = bY(7463),
      hY = bY(41006),
      wY = bY(1180),
      dY = bY(41010),
      gY = bY(41014),
      zY = bY(41023),
      iY = bY(41028),
      uY = bY(38233),
      OY = bY(41035),
      WY = bY(41037);
    const tY = "bloxd-webgpuOffAfterLoss",
      EY = "context:webgl",
      UY = "probe:threw";

    function NY(YY) {
      return YY.includes("Web page caused context loss and was blocked")
    }

    function IY() {
      const YY = document.createElement("canvas");
      let QY = "";
      YY.addEventListener("webglcontextcreationerror", (YY => {
        QY = YY.statusMessage
      }));
      try {
        var bY, lY;
        null === (bY = YY.getContext("webgl")) || void 0 === bY || null === (lY = bY.getExtension("WEBGL_lose_context")) || void 0 === lY || lY.loseContext()
      } catch (HY) {
        return String(HY)
      }
      return QY
    }

    function sY(YY) {
      let QY;
      try {
        QY = YY.getContext("webgl", {
          powerPreference: rY.d
        })
      } catch {
        QY = null
      }
      if (null === QY) return null;
      let bY = null;
      try {
        const YY = QY.getParameter(QY.MAX_TEXTURE_SIZE);
        bY = "number" === typeof YY && YY > 0 ? YY : null
      } catch {
        bY = null
      }
      try {
        var lY;
        null === (lY = QY.getExtension("WEBGL_lose_context")) || void 0 === lY || lY.loseContext()
      } catch {}
      return bY
    }
    const nY = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      MY = "mali_valhall",
      aY = "mali_bifrost",
      XY = "adreno_6",
      TY = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const RY = new Set(["nvidia_pre_turing"]),
      SY = new Set(["intel_gen7_8"]),
      JY = new Set(["intel_gen11"]);

    function kY(YY, QY) {
      return SY.has(QY) || "chrome_os" === YY && JY.has(QY)
    }
    const YQ = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const QQ = 2,
      bQ = new Set(["powervr_rogue"]);

    function lQ(YY, QY) {
      if ("chrome_os" !== YY) return !1;
      const bY = QY();
      return null !== bY && bQ.has((0, qY.n)(bY.vendor, bY.renderer))
    }

    function HQ(YY) {
      return RY.has(YY)
    }

    function vQ(YY, QY, bY) {
      if ("android_qualcomm" === YY && QY === XY && "mobileAndroid" === bY) return "adreno6_webgl2";
      if (!nY.has(YY)) return null;
      if ("android_arm" === YY && QY === aY) return "bifrost_webgl2";
      if ("chromeos_intel" === YY && "intel_gen9" !== QY) return "cros_intel_webgl2";
      const lY = "windows_intel_low" === YY ? TY.get(QY) : void 0;
      return void 0 !== lY ? lY : "android_arm" === YY && QY === MY && "mobileAndroid" !== bY ? "webgpu_default" : "webgl_default"
    }

    function qQ(YY) {
      return CQ((() => {
        var QY, bY, lY, HY;
        const BY = null !== (QY = null === (bY = YY.info) || void 0 === bY ? void 0 : bY.vendor) && void 0 !== QY ? QY : "";
        return "windows" === (0, CY.getOperatingSystem)() && "" !== BY && "intel" !== (0, CY.normaliseGpuVendor)(BY) ? null : ((0, CY.seedGpuVendor)(BY), (0, LY.e)() ? "webgl_default" : vQ((0, vY.j)(), function(YY, QY, bY) {
          return bY !== aY || "" !== YY && !(0, qY.q)(YY, aY) ? (0, qY.k)(YY, QY) : aY
        }(BY, null !== (lY = null === (HY = YY.info) || void 0 === HY ? void 0 : HY.architecture) && void 0 !== lY ? lY : "", (0, qY.r)()), FY.siteUsed))
      }))
    }

    function BQ(YY) {
      return CQ((() => {
        var QY;
        const bY = function(YY, QY, bY) {
          const lY = QY.architecture.toLowerCase(),
            HY = YY => "" === lY || YY.includes(lY);
          if ("windows" !== YY || "amd" !== (0, CY.normaliseGpuVendor)(QY.vendor) || ![...YQ.values()].some(HY)) return !1;
          const qY = bY(),
            BY = null === qY ? void 0 : (0, vY.o)(qY.renderer),
            VY = void 0 === BY ? void 0 : YQ.get(BY);
          return void 0 !== VY && HY(VY)
        }(null !== (QY = (0, CY.pageOperatingSystem)()) && void 0 !== QY ? QY : "other", YY, (() => {
          var YY;
          return null !== (YY = (0, rY.p)()) && void 0 !== YY ? YY : (0, rY.D)()
        }));
        if (!bY) return null;
        const HY = oY.b.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== HY && lY._.has(HY) ? "vega_webgl2" : HY
      }))
    }

    function VQ() {
      var YY;
      return {
        gpu: null !== (YY = navigator.gpu) && void 0 !== YY ? YY : null,
        webgl2: OY.h,
        webgl1: () => function(YY) {
          let QY, bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hY.d;
          try {
            QY = YY.getContext("webgl")
          } catch {
            QY = null
          }
          if (null === QY) return [EY];
          const lY = [];
          try {
            for (const HY of bY.extensions) null === QY.getExtension(HY) && lY.push(HY);
            for (const [HY, vY] of Object.entries(bY.limits)) {
              const YY = QY[HY],
                bY = "number" === typeof YY ? QY.getParameter(YY) : null;
              ("number" !== typeof bY || bY < vY) && lY.push(`limit:${HY}`)
            }
            const YY = QY.getShaderPrecisionFormat(QY.VERTEX_SHADER, QY.HIGH_FLOAT);
            (null === YY || YY.precision < bY.vertexHighFloatBits) && lY.push("precision:vertex_high_float")
          } catch {
            lY.push(UY)
          }
          try {
            var HY;
            null === (HY = QY.getExtension("WEBGL_lose_context")) || void 0 === HY || HY.loseContext()
          } catch {}
          return lY
        }(document.createElement("canvas")),
        webgl1First: () => oQ((() => lQ((0, CY.getOperatingSystem)(), rY.D))),
        offAfterLoss: YY => oQ((() => YY ? (0, eY.M)() : BY.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: PY.c,
        firefox148: mY.b,
        oldIntelDriver: YY => oQ((() => (0, DY.h)(YY))),
        intelGen9: YY => oQ((() => (0, DY.t)(YY))),
        storeIntelGen9Verdict: YY => {
          KY.k.setItem(DY.I, YY)
        },
        gpuClassWebGlArm: qQ,
        storeGpuClassVerdict: YY => {
          KY.k.setItem(DY.G, YY)
        },
        gpuClassOnWebGl: YY => (0, AY.e)(YY),
        webGlDefaultFamily: YY => {
          var QY;
          const bY = (0, qY.k)(YY.vendor, YY.architecture);
          return kY(null !== (QY = (0, CY.pageOperatingSystem)()) && void 0 !== QY ? QY : "other", bY) || "vega_webgl2" === BQ(YY)
        },
        storeWebGlDefaultFamilyVerdict: YY => {
          KY.k.setItem(DY.O, YY);
          const QY = oQ((() => {
            if ("chrome_os" !== (0, CY.pageOperatingSystem)()) return !1;
            const QY = KY.k.getItem(DY.G),
              bY = (0, rY.o)();
            return (0, GY.f)({
              gpuClass: (0, vY.j)(),
              webGpuSettingOn: !0 === KY.k.getItem(HY.vc),
              classVerdict: QY,
              classVerdictOnWebGl: (0, AY.e)(QY),
              familyVerdictOnWebGl: YY,
              adapterFamily: null === bY ? null : (0, qY.k)(bY.vendor, bY.architecture)
            })
          }));
          (0, GY.g)(QY)
        },
        vegaWebGpuArm: BQ,
        override: () => {
          var YY, QY;
          const bY = fQ();
          return pQ ??= null !== (YY = null === bY || void 0 === bY ? void 0 : bY.from) && void 0 !== YY ? YY : null, null !== (QY = null === bY || void 0 === bY ? void 0 : bY.asked) && void 0 !== QY ? QY : null
        },
        claimed: () => {
          const YY = FQ((0, yY.j)());
          return "webgpu" === YY && (0, LY.e)() ? null : YY
        },
        webGpuSetting: () => {
          if ((0, LY.e)()) return null;
          const YY = KY.k.getItem(HY.vc);
          return "boolean" === typeof YY ? YY : null
        },
        heldBack: () => AY.f,
        storeHoldbackSpared: YY => {
          KY.k.setItem(DY.A, YY)
        },
        intelGen9OnWebGl: () => AY.g,
        Cf: () => oQ((() => (0, fY.g)(CY.featureFlags.settings.canUseShaderPacks))),
        windows: () => oQ((() => "windows" === (0, CY.getOperatingSystem)())),
        defaultCompatibility: uY.b
      }
    }

    function yQ() {
      var YY, QY;
      return null !== (YY = null === (QY = fQ(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === QY ? void 0 : QY.asked) && void 0 !== YY ? YY : null
    }
    let pQ = null;

    function ZQ() {
      return pQ
    }

    function fQ() {
      let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, VY.p)("render") && "webgl1" === (0, VY.m)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const QY = [
        ["url", () => new URLSearchParams(window.location.search).get(ZY.d)],
        ["key", () => KY.k.getItem(ZY.h)],
        ["legacy", () => {
          const QY = localStorage.getItem(tY);
          return null !== QY && YY && localStorage.removeItem(tY), "1" === QY ? "webgl2" : null
        }]
      ];
      for (const [bY, lY] of QY) {
        let YY = null;
        try {
          YY = FQ(lY())
        } catch {}
        if (null !== YY) return {
          asked: YY,
          from: bY
        }
      }
      return null
    }

    function CQ(YY) {
      try {
        return YY()
      } catch {
        return null
      }
    }

    function oQ(YY) {
      try {
        return YY()
      } catch {
        return !1
      }
    }

    function FQ(YY) {
      return "lite" === YY ? "webgpu" : "webgl2" === YY || "babylon" === YY ? "webgl" : null
    }

    function xQ(YY) {
      return "none" === YY || "compatibility_mode" === YY
    }
    async function KQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VQ();
      const QY = await async function(YY) {
        var QY, bY, lY;
        const HY = GQ(YY),
          {
            source: vY
          } = HY,
          BY = !HY.asked,
          VY = "gpu" in HY && HY.heldBack,
          yY = function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return VY && !xQ(YY) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: vY
            } : {
              reason: YY,
              adapter: QY,
              source: vY
            }
          };
        if (!("gpu" in HY)) return yY(HY.refused);
        let pY;
        try {
          pY = await (0, wY.h)((0, jY.l)(HY.gpu, {
            compatibility: DQ(YY, HY)
          }), TQ, `requestAdapter didn't settle in ${TQ/1e3} s`)
        } catch {
          return yY("adapter_error")
        }
        if ("string" === typeof pY) return yY(pY);
        const {
          adapter: ZY,
          compatibility: fY
        } = pY, CY = (0, jY.b)(ZY);
        if ((0, jY.g)(ZY)) return yY("software_adapter", CY);
        const oY = YY.windows() && HQ((0, qY.k)(CY.vendor, CY.architecture));
        if (YY.storeHoldbackSpared(oY), VY && !oY) return yY("webgl_holdback");
        const FY = YY.intelGen9(ZY);
        YY.storeIntelGen9Verdict(FY);
        const xY = FY ? null : YY.gpuClassWebGlArm(ZY);
        YY.storeGpuClassVerdict(null !== xY && void 0 !== xY && xY);
        const KY = YY.webGlDefaultFamily(CY);
        if (YY.storeWebGlDefaultFamilyVerdict(KY), BY && YY.oldIntelDriver(ZY)) return yY("old_intel_driver", CY);
        const eY = yY(null !== (QY = eQ(vY, {
            intelGen9: FY,
            webGlArm: xY,
            webGlDefaultFamily: KY
          }, YY)) && void 0 !== QY ? QY : fY ? "compatibility_mode" : "none", CY),
          DY = xQ(eY.reason) && null !== (bY = null === (lY = YY.vegaWebGpuArm) || void 0 === lY ? void 0 : lY.call(YY, CY)) && void 0 !== bY ? bY : null;
        return null === DY || "vega_webgl2" === DY ? eY : {
          ...eY,
          vegaArm: DY
        }
      }(YY);
      if (xQ(QY.reason)) return {
        backend: "webgpu",
        ...QY
      };
      const bY = "webgl1" === YY.override(),
        lY = "not_requested" === QY.reason && ("override" === QY.source || "claim" === QY.source),
        HY = !bY && !lY && YY.webgl1First();
      if (!bY && !HY && YY.webgl2()) return {
        backend: "webgl",
        ...QY
      };
      const vY = YY.webgl1();
      return 0 === vY.length ? {
        backend: "webgl1",
        ...QY
      } : HY && YY.webgl2() ? {
        backend: "webgl",
        ...QY
      } : {
        missing: vY
      }
    }

    function eQ(YY, QY, bY) {
      let {
        intelGen9: lY,
        webGlArm: HY,
        webGlDefaultFamily: vY
      } = QY;
      return "default" !== YY ? null : lY && bY.intelGen9OnWebGl() ? "intel_gen9" : null !== HY && bY.gpuClassOnWebGl(HY) ? "gpu_class_webgl" : vY ? "gpu_wasm_arm" : null
    }

    function DQ(YY, QY) {
      let {
        source: bY
      } = QY;
      return "pack" === bY || "claim" === bY ? void 0 : (0, uY.g)(bY, YY.defaultCompatibility)
    }

    function GQ(YY) {
      const QY = YY.override(),
        bY = YY.webGpuSetting(),
        lY = null === QY && !0 !== bY && YY.Cf(),
        HY = null !== QY || null !== bY || lY ? null : YY.claimed(),
        vY = null !== QY ? "override" : !0 === bY ? "setting" : lY ? "pack" : !1 === bY ? "setting" : null !== HY ? "claim" : "default",
        qY = function(YY) {
          return "override" === YY || "setting" === YY
        }(vY);
      if ("webgl" === QY || "webgl1" === QY || "webgl" === HY || "setting" === vY && !1 === bY) return {
        source: vY,
        asked: qY,
        refused: "not_requested"
      };
      if (!YY.gpu) return {
        source: vY,
        asked: qY,
        refused: "no_webgpu_api"
      };
      const BY = "default" === vY && YY.heldBack();
      if (BY && !YY.windows()) return {
        source: vY,
        asked: qY,
        refused: "webgl_holdback"
      };
      const VY = qY ? null : function(YY, QY) {
        if (YY.offAfterLoss(QY)) return "off_after_loss";
        if (YY.fewWasmMemories()) return "few_wasm_memories";
        return YY.firefox148() ? "firefox_148" : null
      }(YY, "pack" === vY);
      return null !== VY ? {
        source: vY,
        asked: qY,
        refused: BY ? "webgl_holdback" : VY
      } : {
        source: vY,
        asked: qY,
        heldBack: BY,
        gpu: YY.gpu
      }
    }
    let AQ = !1;
    async function LQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VQ();
      if (null === YY) return null;
      const bY = await KQ(QY);
      return AQ = !("missing" in bY) && "webgpu" === bY.backend && "claim" === bY.source, "missing" in bY ? bY : {
        ...bY,
        load: YY[bY.backend]
      }
    }
    async function mQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VQ().gpu,
        lY = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== YY.backend) return !1;
      const HY = OQ(YY, QY, "indirectDraws", "off", "on");
      if (null !== HY) return HY;
      if ("vega_webgpu_no_indirect" === YY.vegaArm) return !0;
      if (null !== YY.adapter && (0, DY.v)(YY.adapter, lY)) return !0;
      if (null === bY) return !1;
      try {
        var vY;
        const YY = await (0, wY.h)(bY.requestAdapter({
          powerPreference: "low-power"
        }).then((async YY => (null !== YY && await (0, jY.d)(YY), YY))), TQ, `the low-power requestAdapter didn't settle in ${TQ/1e3} s`);
        return (0, DY.v)(null !== (vY = null === YY || void 0 === YY ? void 0 : YY.info) && void 0 !== vY ? vY : {}, lY)
      } catch (qY) {
        return qY instanceof wY.e
      }
    }

    function PQ(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, CY.pageOperatingSystem)();
      if ("webgpu" !== YY.backend) return !1;
      const HY = OQ(YY, QY, "terrainFetch", "texture", "storage");
      return null !== HY ? HY : null !== YY.adapter && ((0, DY.n)(YY.adapter, bY) || (0, DY.l)(YY.adapter, lY))
    }

    function rQ(YY, QY) {
      if ("webgpu" !== YY.backend) return !1;
      const bY = OQ(YY, QY, "skyOrder", "early", "last");
      return null !== bY ? bY : null !== YY.adapter && (0, qY.k)(YY.adapter.vendor, YY.adapter.architecture) === MY
    }
    const jQ = new Set(["android", "chrome_os", "linux"]);

    function cQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CY.pageOperatingSystem)();
      if ("webgpu" !== YY.backend) return !1;
      const lY = OQ(YY, QY, "uploadCopies", "off", "on");
      return null !== lY ? lY : !("compatibility_mode" !== YY.reason || null === bY || !jQ.has(bY)) || null !== YY.adapter && "powervr_rogue" === (0, qY.k)(YY.adapter.vendor, YY.adapter.architecture)
    }

    function hQ(YY, QY, bY) {
      if ("webgpu" !== YY.backend) return !1;
      const lY = OQ(YY, QY, "sceneDepth", "off", "on");
      return null !== lY ? lY : null !== YY.adapter && (0, DY.p)(YY.adapter, bY)
    }

    function wQ(YY, QY) {
      return "webgl" === YY.backend ? OQ(YY, QY, "instancedTerrain", "1", "0") : null
    }

    function dQ(YY, QY) {
      return "webgl" === YY.backend ? OQ(YY, QY, "lifeformFold", "1", "0") : null
    }

    function gQ(YY, QY) {
      if ("webgl" === YY.backend) {
        const bY = !0 === OQ(YY, QY, "glFenceTrim", "on", "off"),
          lY = !0 === OQ(YY, QY, "constantArrays", "on", "off");
        return (bY ? iY.f : 0) | (lY ? iY.e : 0)
      }
      if ("webgpu" === YY.backend) {
        return (!0 === OQ(YY, QY, "gpuWorkDoneTrim", "on", "off") ? iY.j : 0) | ("vega_webgpu_pacing" === YY.vegaArm ? iY.l : 0)
      }
      return 0
    }

    function zQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CY.pageOperatingSystem)();
      if ("webgl" !== YY.backend) return 0;
      const lY = OQ(YY, QY, "vaoPool", "1", "0");
      if (!(null !== lY && void 0 !== lY ? lY : "ios" === bY)) return 0;
      const HY = !0 === OQ(YY, QY, "vaoPoolSize", "256", "64");
      return iY.n | (HY ? iY.m : 0)
    }

    function iQ(YY, QY) {
      return "webgpu" !== YY.backend || QY && (null === YY.adapter || !(0, eY.Q)(YY.adapter))
    }

    function uQ(YY, QY, bY, lY) {
      const HY = new URLSearchParams(QY).get(bY),
        vY = null !== HY && void 0 !== HY ? HY : null === YY ? null : (0, yY.f)(bY);
      return null !== vY && lY(vY) ? (AQ ||= null === HY && "webgpu" === (null === YY || void 0 === YY ? void 0 : YY.backend), vY) : null
    }

    function OQ(YY, QY, bY, lY, HY) {
      const vY = uQ(YY, QY, bY, (YY => YY === lY || YY === HY));
      return null === vY ? null : vY === lY
    }

    function WQ(YY) {
      return null !== YY && "missing" in YY
    }

    function tQ(YY) {
      return 1 === YY.missing.length && YY.missing[0] === EY
    }

    function EQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !IQ(),
        bY = arguments.length > 2 ? arguments[2] : void 0;
      return QY ? function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BY.d,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const lY = "start_failed" === YY || "pipeline_failed" === YY,
            HY = (0, WY.j)(YY, bY),
            vY = QY.turnOffWebGpuAfterDeviceLoss(lY ? "visible" : (0, eY.m)((0, xY.i)()), lY, HY);
          return AQ && (0, yY.s)("webgpuLoss"), QY.isWebGpuOffAfterLoss() && "webgpu" === FQ(KY.k.getItem(ZY.h)) && KY.k.removeItem(ZY.h), (0, VY.p)("webgpuloss") && (0, pY.b)((QY => {
            var bY;
            QY.noteWebGpuLoss("wasm", vY ? YY : `${YY}, which storage didn't keep`, null !== (bY = HY.message) && void 0 !== bY ? bY : null)
          })), vY
        } catch {
          return !1
        }
      }(YY, BY.d, bY) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const UQ = "framePacing";

    function NQ(YY, QY) {
      const bY = uQ("webgpu" === (null === QY || void 0 === QY ? void 0 : QY.backend) ? QY : null, YY, UQ, (YY => /^\d{1,9}$/.test(YY)));
      return null !== bY ? Number(bY) : "webgpu" === (null === QY || void 0 === QY ? void 0 : QY.backend) && "vega_webgpu_pacing" === QY.vegaArm ? QQ : void 0
    }

    function IQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === FQ(new URLSearchParams(YY).get(ZY.d))
      } catch {
        return !1
      }
    }

    function sQ(YY) {
      return !!nQ(YY) || YY instanceof Error && !(YY instanceof WebAssembly.RuntimeError) && YY.message.startsWith(`${cY.j.RenderSurfaceUnusable}:`)
    }

    function nQ(YY) {
      const {
        name: QY,
        message: bY
      } = null !== YY && void 0 !== YY ? YY : {};
      return "InvalidStateError" === QY && "string" === typeof bY && bY.startsWith("GPUDevice.")
    }

    function MQ(YY) {
      const QY = YY;
      return "function" === typeof QY.lYY && "function" === typeof QY.qYY ? QY : null
    }

    function aQ(YY) {
      return "function" === typeof YY.Nf ? YY : null
    }
    const XQ = "openRenderer";
    const TQ = 5e3,
      RQ = 15e3;
    async function SQ(YY, QY, bY, lY, HY, vY) {
      const qY = () => (0, wY.h)(function(YY, QY, bY, lY, HY, vY) {
          const qY = (0, dY.h)(YY, QY, (() => YY.Nf(bY, lY, HY, vY.indirectHangs, vY.storagePullBreaks, vY.splitPassBreaks, vY.earlySky, vY.instancedTerrain, vY.cellLight, vY.framesAhead, vY.webGpuRestores, vY.bufferCopiesCrash, vY.khrWarmLinks, vY.heldFrames, vY.lifeformFold, vY.underwaterTwins, vY.khrWarmGate, vY.iosWebKit15))),
            {
              firstVertex: BY
            } = vY;
          return void 0 === BY ? qY : qY.then((YY => ((0, zY.b)(bY, BY), YY)))
        }(YY, QY, bY, lY, HY, vY), RQ, `${cY.j.RenderSurfaceUnusable}: the renderer didn't open in ${RQ/1e3} s`, kQ),
        BY = new gY.f(bY);
      try {
        return await qY()
      } catch (VY) {
        if (!(0, gY.h)(VY)) throw VY;
        const YY = await BY.waitForRestore();
        if ("restored" !== YY) throw VY.message += "not_restored" === YY ? `; not restored in ${gY.b/1e3} s` : "; no loss event", VY;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await qY()
      } finally {
        BY.stop()
      }
    }
    async function JQ(YY, QY, bY, lY, HY, vY) {
      if ("function" !== typeof YY.PQY) throw new Error("this core has no set_renderer");
      const qY = await SQ(QY, XQ, bY, HY, lY, vY);
      try {
        YY.PQY(qY)
      } catch (BY) {
        throw kQ(qY), BY
      }
    }

    function kQ(YY) {
      try {
        YY.free()
      } catch {}
    }
  },
  41006: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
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
  41014: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      f: () => qY,
      h: () => HY,
      i: () => vY
    });
    const lY = 1e4;

    function HY(YY) {
      return YY instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(YY.message)
    }

    function vY(YY) {
      return YY instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(YY.message)
    }
    class qY {
      constructor(YY) {
        var QY, bY;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = YY => {
          var QY;
          YY.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (QY = this.wake) || void 0 === QY || QY.call(this)
        }, this.onRestored = () => {
          var YY;
          this.restoredSeen = !0, null === (YY = this.wake) || void 0 === YY || YY.call(this)
        };
        const lY = YY;
        this.target = "function" === typeof(null === lY || void 0 === lY ? void 0 : lY.addEventListener) && "function" === typeof lY.removeEventListener ? lY : null, null === (QY = this.target) || void 0 === QY || QY.addEventListener("webglcontextlost", this.onLost), null === (bY = this.target) || void 0 === bY || bY.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const YY = Date.now();
        return new Promise((QY => {
          let bY = null;
          const HY = YY => {
              this.wake = null, null !== bY && clearTimeout(bY), QY(YY)
            },
            vY = () => {
              if (this.restoredSeen) return void HY("restored");
              null !== bY && clearTimeout(bY);
              const QY = Date.now() - YY,
                qY = this.lossSeen ? lY : 1e3;
              QY >= qY ? HY(this.lossSeen ? "not_restored" : "no_loss_event") : bY = setTimeout(vY, qY - QY)
            };
          this.wake = vY, vY()
        }))
      }
      stop() {
        var YY, QY;
        this.wake = null, null === (YY = this.target) || void 0 === YY || YY.removeEventListener("webglcontextlost", this.onLost), null === (QY = this.target) || void 0 === QY || QY.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41028: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY,
      f: () => VY,
      j: () => yY,
      l: () => CY,
      m: () => fY,
      n: () => ZY,
      q: () => FY,
      s: () => oY
    });
    var lY = bY(978),
      HY = bY(105);
    const vY = 1,
      qY = 2,
      BY = 3,
      VY = 4,
      yY = 8,
      pY = 16,
      ZY = 32,
      fY = 64,
      CY = 128;

    function oY(YY, QY) {
      return 0 === QY ? YY : (null !== YY && void 0 !== YY ? YY : 0) | QY
    }

    function FY(YY) {
      var QY;
      const bY = (0, HY.pageOperatingSystem)();
      return null !== (QY = function(YY, QY, bY, lY) {
        if ("android" === QY && !bY) return "flush" === lY ? "webgl" === YY ? vY : void 0 : "pause_compiles" !== lY || "webgl" !== YY && "webgpu" !== YY ? void 0 : qY
      }(YY, bY, (0, HY.isMobileApp)(), lY.b.android_held_frames_v1)) && void 0 !== QY ? QY : function(YY, QY, bY) {
        return "windows" !== QY || "webgl" !== YY && "webgpu" !== YY || "capped" !== bY ? void 0 : BY
      }(YY, bY, lY.b.cpu_warm_links_v1)
    }
  },
  40987: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HQ,
      h: () => SY,
      k: () => pQ,
      l: () => XY,
      p: () => fQ,
      r: () => VQ,
      u: () => aY,
      w: () => RY,
      y: () => nY,
      B: () => YQ,
      F: () => bQ,
      I: () => eQ,
      J: () => KQ,
      M: () => BQ,
      P: () => JY,
      T: () => vQ,
      W: () => DQ,
      X: () => qQ,
      Y: () => CQ,
      _: () => yQ,
      $: () => lQ,
      bb: () => GQ
    });
    var lY = bY(139),
      HY = bY(16),
      vY = bY(6257),
      qY = bY(105),
      BY = bY(799),
      VY = bY(2403),
      yY = bY(1041),
      pY = bY(29),
      ZY = bY(2396),
      fY = bY(1021),
      CY = bY(40989),
      oY = bY(41023),
      FY = bY(41041),
      xY = bY(41028),
      KY = bY(978),
      eY = bY(41057);
    const DY = 1,
      GY = new Set(["intel_gen7_8", "intel_gen9"]),
      AY = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      LY = GY;

    function mY(YY) {
      return function(YY, QY, bY, lY) {
        if ("webgl" !== YY || "windows" !== QY) return;
        const HY = lY();
        return null !== HY && (GY.has(HY) || AY.has(HY) && "capped" === bY) ? DY : void 0
      }(YY.backend, (0, qY.pageOperatingSystem)(), KY.b.khr_warm_links_v1, (() => (0, eY.e)(YY)))
    }

    function PY(YY) {
      return function(YY, QY, bY) {
        if ("android" === QY) return !1;
        if ("webgl" !== YY || "windows" !== QY) return;
        const lY = bY();
        return (null === lY || !LY.has(lY)) && void 0
      }(YY.backend, (0, qY.pageOperatingSystem)(), (() => (0, eY.e)(YY)))
    }
    var rY = bY(41061),
      jY = (bY(41094), bY(41216)),
      cY = bY(955),
      hY = bY(962),
      wY = bY(802),
      dY = bY(869);
    const gY = new Set(["windows", "macos", "chrome_os"]);

    function zY() {
      const YY = (0, qY.getOperatingSystem)();
      if ((0, qY.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === YY ? "ios" : "other",
        os: YY
      };
      if (!(0, qY.isBlink)() || !gY.has(YY)) return null;
      const QY = (0, BY.y)();
      if (!QY || "none" !== (0, dY.e)(QY)) return null;
      const bY = (0, hY.n)(QY.vendor, QY.renderer),
        lY = (0, cY.s)("");
      return "unknown" === bY || "other" === bY || null === lY ? null : {
        vendor: (0, qY.normaliseGpuVendor)(QY.vendor),
        family: bY,
        gpuClass: lY,
        os: YY
      }
    }

    function iY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, CY.h)(),
          override: () => (0, CY.Z)(!1)
        },
        QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zY;
      try {
        const bY = QY();
        if (null === bY) return !1;
        const lY = (0, CY.Pb)(YY);
        if (!("gpu" in lY) || lY.heldBack && (!YY.windows() || !(0, CY.v)(bY.family))) return !1;
        if ("windows" === bY.os && "qualcomm" === bY.vendor && void 0 === (0, CY.j)(YY, lY)) return !1;
        const HY = "windows" === bY.os && "intel_gen9" === bY.family,
          vY = {
            intelGen9: HY,
            webGlArm: HY ? null : (0, CY.r)(bY.gpuClass, bY.family, wY.siteUsed),
            webGlDefaultFamily: (0, CY.Ib)(bY.os, bY.family)
          };
        return null === (0, CY.m)(lY.source, vY, YY)
      } catch (bY) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", bY), !1
      }
    }
    var uY = bY(41079),
      OY = bY(2185),
      WY = bY(1064);

    function tY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (YY) {
        case "override":
          return `override:${null!==QY&&void 0!==QY?QY:"unknown"}`;
        case "setting":
          return `setting:${(0,WY.i)(!1,bY)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return YY;
        default:
          return YY
      }
    }
    var EY = bY(41035);
    const UY = "wasmJoinBuild";
    let NY = null,
      IY = null,
      sY = null;

    function nY(YY) {
      sY = YY
    }
    let MY = !1;

    function aY() {
      MY = !0
    }

    function XY() {
      return MY
    }
    let TY = !1;

    function RY() {
      TY = !0
    }

    function SY() {
      return TY
    }

    function JY() {
      return sY
    }
    let kY = null;

    function YQ(YY) {
      kY = YY, (0, yY.e)(YY), ZY.d.noteOpened()
    }
    const QQ = "wasmClientRenderLost";

    function bQ() {
      pY.m.setItem(QQ, !0)
    }

    function lQ() {
      return !0 === pY.m.getItem(QQ)
    }

    function HQ() {
      kY = null
    }

    function vQ() {
      return kY
    }

    function qQ() {
      if (null === NY) {
        pY.k.removeItem("wasmLastPick"), pY.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, yY.j)(), NY = (0, fY.k)().then((() => (0, CY.Q)(rY.d))).then((YY => (ZY.d.notePick(YY, (0, qY.pageOperatingSystem)()), function(YY) {
          if (null !== YY && !("missing" in YY) && "not_requested" === YY.reason) try {
            (0, OY.g)({
              id: "device.webgpu_not_requested",
              value: tY(YY.source, (0, CY.Y)())
            })
          } catch (QY) {
            console.error("Failed to report device.webgpu_not_requested", QY)
          }
        }(YY), null === YY || (0, CY.D)(YY) || (IY = jY.c[YY.backend], HY.d.followGameGpu("webgpu" === YY.backend ? YY.adapter : null), "webgpu" === YY.backend && (0, uY.h)()), YY)))
      }
      return NY
    }

    function BQ() {
      return IY
    }

    function VQ(YY) {
      return YY ? YY.load() : Promise.resolve().then((function() {
        var YY = new Error("Cannot find module '@bloxd/wasm/client'");
        throw YY.code = "MODULE_NOT_FOUND", YY
      })).then((YY => YY.bloxdWasmClient))
    }

    function yQ(YY) {
      pY.k.setItem(UY, YY)
    }

    function pQ() {
      return null !== pY.k.getItem(UY)
    }

    function ZQ(YY, QY) {
      const bY = pY.k.getItem(UY);
      return null === bY ? function(YY) {
        if (!1 === (0, BY.w)()) return "webgl1";
        if (void 0 !== (0, lY.e)(YY, "webgpu") && iY()) return "webgpu";
        return function() {
          try {
            return (0, CY.Jb)((0, qY.getOperatingSystem)(), BY.p)
          } catch (YY) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", YY), !1
          }
        }() ? "webgl1" : "webgl"
      }(YY) : "none" === bY ? null : "string" === typeof bY && void 0 !== (0, lY.e)(YY, bY) ? bY : (QY && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(bY)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function fQ() {
      if (null === rY.d) return VQ(null);
      const YY = ZQ(rY.d, !0);
      return null === YY ? null : rY.d[YY]()
    }

    function CQ() {
      if (null !== NY || null === rY.d) return;
      const YY = ZQ(rY.d, !1);
      ("webgl" === YY || "webgpu" === YY && (0, BY.s)()) && (0, EY.e)()
    }
    let oQ = null,
      FQ = null,
      xQ = null;

    function KQ() {
      return oQ ??= qQ().then((async YY => {
        const QY = null !== YY && !(0, CY.D)(YY),
          bY = QY ? mY(YY) : void 0,
          lY = {
            indirectHangs: QY && await (0, CY.db)(YY, window.location.search),
            storagePullBreaks: QY && (0, CY.tb)(YY, window.location.search),
            splitPassBreaks: QY && (0, CY.qb)(YY, window.location.search),
            earlySky: QY && (0, CY.$)(YY, window.location.search),
            instancedTerrain: QY ? (0, CY.fb)(YY, window.location.search) : null,
            cellLight: QY && await (0, vY.i)("cellLight"),
            framesAhead: (0, CY.n)(window.location.search, QY ? YY : null),
            webGpuRestores: !QY || (0, CY.Bb)(YY, (0, FY.c)()),
            bufferCopiesCrash: QY && (0, CY._)(YY, window.location.search),
            firstVertex: QY ? (0, oY.f)(YY.backend, window.location.search) : void 0,
            khrWarmLinks: bY,
            khrWarmGate: (HY = bY, function(YY, QY) {
              return (void 0 === YY || "gate_off" !== QY) && void 0
            }(HY, KY.b.khr_warm_gate_v1)),
            underwaterTwins: QY ? PY(YY) : void 0,
            heldFrames: QY ? (0, xY.s)((0, xY.q)(YY.backend), (0, CY.nb)(YY, window.location.search) | (0, CY.xb)(YY, window.location.search)) : void 0,
            lifeformFold: QY ? (0, CY.hb)(YY, window.location.search) : null,
            iosWebKit15: QY ? (0, VY.e)() : void 0
          };
        var HY;
        return FQ = lY.indirectHangs, xQ = !lY.webGpuRestores, lY
      })), oQ
    }

    function eQ() {
      return FQ
    }

    function DQ() {
      return xQ
    }
    async function GQ() {
      const YY = null === NY ? null : await NY;
      return null !== YY && (0, CY.D)(YY) && (NY = null, oQ = null, FQ = null, xQ = null), qQ()
    }
  },
  41023: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      f: () => vY
    });
    var lY = bY(962);
    const HY = "provokingVertex";

    function vY(YY, QY) {
      if ("webgl" !== YY) return;
      const bY = new URLSearchParams(QY).get(HY);
      return "first" === bY || "last" !== bY && null
    }
    const qY = new WeakSet;

    function BY(YY, QY) {
      var bY, HY;
      let vY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (bY = null === (HY = globalThis.navigator) || void 0 === HY ? void 0 : HY.userAgent) && void 0 !== bY ? bY : "";
      try {
        !1 === QY || qY.has(YY) || (qY.add(YY), YY.addEventListener("webglcontextrestored", (() => {
          BY(YY, QY, vY)
        })));
        const bY = YY.getContext("webgl2");
        if (null === bY || bY.isContextLost()) return !1;
        if (!(null !== QY && void 0 !== QY ? QY : function(YY, QY) {
            var bY, HY;
            const vY = YY.getExtension("WEBGL_debug_renderer_info");
            if (null === vY) return !1;
            return function(YY, QY, bY) {
              return bY.includes("Windows") && "adreno_6" === (0, lY.n)(YY, QY)
            }(String(null !== (bY = YY.getParameter(vY.UNMASKED_VENDOR_WEBGL)) && void 0 !== bY ? bY : ""), String(null !== (HY = YY.getParameter(vY.UNMASKED_RENDERER_WEBGL)) && void 0 !== HY ? HY : ""), QY)
          }(bY, vY))) return !1;
        const HY = bY.getExtension("WEBGL_provoking_vertex");
        return null !== HY && (HY.provokingVertexWEBGL(HY.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (VY) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", VY), !1
      }
    }
  },
  41037: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY,
      h: () => BY,
      j: () => pY,
      l: () => qY
    });
    var lY = bY(1048),
      HY = bY(1055);
    let vY;

    function qY(YY) {
      var QY;
      const bY = vY;
      return vY = void 0, null !== (QY = VY(YY)) && void 0 !== QY ? QY : bY
    }

    function BY(YY) {
      try {
        const QY = VY(YY);
        void 0 !== QY && (vY = QY, (0, HY.g)((0, lY.p)(QY.reason, QY.message)))
      } catch (QY) {
        console.warn("Couldn't keep the WebGPU loss's cause", QY)
      }
    }

    function VY(YY) {
      var QY;
      const bY = null === YY || void 0 === YY || null === (QY = YY.ZYY) || void 0 === QY ? void 0 : QY.call(YY),
        lY = null === YY || void 0 === YY ? void 0 : YY.pYY();
      if (void 0 === lY) return;
      const HY = new Error(lY);
      return void 0 !== bY && (HY.reason = bY), HY
    }

    function yY(YY) {
      return YY instanceof Error ? YY : void 0
    }

    function pY(YY, QY) {
      return "lost" !== YY && "frames_refused" !== YY ? {} : (0, lY.p)("frames_refused" === YY ? YY : null === QY || void 0 === QY ? void 0 : QY.reason, null === QY || void 0 === QY ? void 0 : QY.message)
    }
  },
  41061: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      d: () => vY
    });
    var lY = bY(41063);
    const HY = new WeakSet;
    const vY = {
        webgpu: async () => (function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === YY || HY.has(YY.prototype)) return;
          HY.add(YY.prototype);
          const QY = YY.prototype.requestDevice;
          YY.prototype.requestDevice = function(YY) {
            var bY;
            const HY = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.requiredLimits) && void 0 !== bY ? bY : {},
              vY = Object.keys(HY).filter((YY => !(YY in this.limits)));
            if (0 === vY.length) return QY.call(this, YY);
            const qY = Object.fromEntries(Object.entries(HY).filter((YY => {
              let [QY] = YY;
              return QY in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${vY.join(", ")}`), (0, lY.reportDroppedRequiredLimits)(vY), QY.call(this, {
              ...YY,
              requiredLimits: qY
            })
          }
        }(), (await bY.e(8).then((() => bY(45492)))).bloxdWasmWebgpu),
        webgl: async () => (await bY.e(6).then((() => bY(45506)))).bloxdWasmWebgl,
        webgl1: async () => (await bY.e(7).then((() => bY(45515)))).bloxdWasmWebgl1
      },
      qY = async () => (await bY.e(5).then((() => bY(45526)))).compileAnimationPackInWasm
  },
  41057: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => yY
    });
    var lY = bY(962),
      HY = bY(105),
      vY = bY(799);
    const qY = new Set(["android", "ios"]);
    let BY = null;

    function VY() {
      return BY ??= function() {
        let YY = null;
        try {
          var QY, bY, HY;
          const qY = document.createElement("canvas"),
            BY = {
              powerPreference: vY.d
            };
          if (YY = null !== (QY = qY.getContext("webgl2", BY)) && void 0 !== QY ? QY : qY.getContext("webgl", BY), !YY) return null;
          const VY = YY.getExtension("WEBGL_debug_renderer_info");
          if (!VY) return "unknown";
          const yY = String(null !== (bY = YY.getParameter(VY.UNMASKED_RENDERER_WEBGL)) && void 0 !== bY ? bY : "");
          return "" === yY ? "unknown" : (0, lY.n)(String(null !== (HY = YY.getParameter(VY.UNMASKED_VENDOR_WEBGL)) && void 0 !== HY ? HY : ""), yY)
        } catch {
          return null
        } finally {
          try {
            var qY, BY;
            null === (qY = YY) || void 0 === qY || null === (BY = qY.getExtension("WEBGL_lose_context")) || void 0 === BY || BY.loseContext()
          } catch {}
        }
      }(), BY
    }

    function yY(YY) {
      const QY = (0, HY.pageOperatingSystem)();
      return null === QY ? null : function(YY, QY, bY) {
        const HY = "software_adapter" === YY.reason ? null : YY.adapter,
          vY = null === HY || "" === HY.vendor ? null : (0, lY.k)(HY.vendor, HY.architecture);
        return null !== vY && "other_intel" !== vY ? vY : qY.has(QY) ? null : bY()
      }(YY, QY, VY)
    }
  },
  38233: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      d: () => pY,
      g: () => yY
    });
    var lY = bY(962),
      HY = bY(105),
      vY = bY(792),
      qY = bY(1073);
    const BY = new Set;

    function VY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BY;
      if (qY.f) return;
      const QY = (0, HY.pageOperatingSystem)();
      if ("android" !== QY && "windows" !== QY) return;
      if ("windows" === QY) {
        if ((0, qY.e)("webgl_default")) return;
        return YY => "qualcomm" === (0, HY.normaliseGpuVendor)((0, vY.b)(YY).vendor)
      }
      const bY = (0, lY.r)();
      return null !== bY && YY.has(bY) ? YY => (0, lY.q)((0, vY.b)(YY).vendor, bY) : void 0
    }

    function yY(YY, QY) {
      return "override" === YY ? () => !0 : QY()
    }
    async function pY() {
      try {
        const YY = VY(),
          QY = navigator.gpu;
        if (void 0 === YY || void 0 === QY) return !1;
        const bY = await (0, vY.l)(QY, {
          seed: !1,
          compatibility: YY
        });
        return "string" !== typeof bY && bY.compatibility && !(0, vY.g)(bY.adapter)
      } catch (YY) {
        return console.error("WebGPU compatibility-mode adapter request failed.", YY), !1
      }
    }
  },
  41035: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      h: () => VY
    });
    var lY = bY(799);
    let HY = !1;

    function vY() {
      let YY = null;
      try {
        return YY = document.createElement("canvas").getContext("webgl2"), null !== YY
      } catch {
        return !1
      } finally {
        try {
          var QY, bY;
          null === (QY = YY) || void 0 === QY || null === (bY = QY.getExtension("WEBGL_lose_context")) || void 0 === bY || bY.loseContext()
        } catch {}
      }
    }

    function qY() {
      "hidden" === document.visibilityState && (HY = !1, document.removeEventListener("visibilitychange", qY))
    }

    function BY() {
      HY || "visible" !== document.visibilityState || !(0, lY.s)() && !vY() || (HY = !0, document.addEventListener("visibilitychange", qY))
    }

    function VY() {
      return HY || vY()
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);