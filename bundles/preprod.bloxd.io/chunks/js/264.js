export const id = 264;
export const ids = [264];
export const modules = {
  39749: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT,
      e: () => yT
    });
    const dT = "renderer",
      yT = "bloxdRenderer"
  },
  39746: (TT, wT, NT) => {
    NT.d(wT, {
      Bb: () => dw,
      C: () => Jw,
      Db: () => nw,
      E: () => vw,
      F: () => Qw,
      Fb: () => Mw,
      G: () => fw,
      J: () => Rw,
      Jb: () => pT,
      Mb: () => nT,
      N: () => hw,
      R: () => ow,
      T: () => bw,
      U: () => Uw,
      W: () => kw,
      _: () => ew,
      bb: () => Lw,
      c: () => Zw,
      d: () => Hw,
      e: () => Gw,
      eb: () => Cw,
      h: () => Dw,
      hb: () => Ew,
      ib: () => gw,
      j: () => Aw,
      l: () => pw,
      m: () => rw,
      mb: () => Xw,
      pb: () => iw,
      q: () => yw,
      qb: () => Kw,
      t: () => Ow,
      ub: () => aT,
      wb: () => sw,
      x: () => qw,
      yb: () => HT,
      z: () => zw
    });
    var dT = NT(942),
      yT = NT(425),
      rT = NT(911),
      xT = NT(918),
      YT = NT(26),
      GT = NT(1608),
      oT = NT(1566),
      VT = NT(6462),
      hT = NT(39749),
      mT = NT(5411),
      WT = NT(120),
      BT = NT(926),
      FT = NT(792),
      RT = NT(999),
      ST = NT(46),
      AT = NT(997),
      DT = NT(774),
      MT = NT(5434),
      uT = NT(1031),
      fT = NT(1045),
      kT = NT(985),
      XT = NT(991),
      UT = NT(786),
      lT = NT(779),
      bT = NT(7252),
      gT = NT(39757),
      eT = NT(1118),
      LT = NT(39760),
      ET = NT(39769),
      iT = NT(39771),
      cT = NT(39774),
      KT = NT(37282),
      jT = NT(39779),
      PT = NT(39788);
    const qT = "bloxd-webgpuOffAfterLoss",
      zT = "context:webgl",
      sT = "probe:threw";

    function aT(TT) {
      return TT.includes("Web page caused context loss and was blocked")
    }

    function pT() {
      const TT = document.createElement("canvas");
      let wT = "";
      TT.addEventListener("webglcontextcreationerror", (TT => {
        wT = TT.statusMessage
      }));
      try {
        var NT, dT;
        null === (NT = TT.getContext("webgl")) || void 0 === NT || null === (dT = NT.getExtension("WEBGL_lose_context")) || void 0 === dT || dT.loseContext()
      } catch (yT) {
        return String(yT)
      }
      return wT
    }

    function nT(TT) {
      let wT;
      try {
        wT = TT.getContext("webgl", {
          powerPreference: UT.e
        })
      } catch {
        wT = null
      }
      if (null === wT) return null;
      let NT = null;
      try {
        const TT = wT.getParameter(wT.MAX_TEXTURE_SIZE);
        NT = "number" === typeof TT && TT > 0 ? TT : null
      } catch {
        NT = null
      }
      try {
        var dT;
        null === (dT = wT.getExtension("WEBGL_lose_context")) || void 0 === dT || dT.loseContext()
      } catch {}
      return NT
    }
    const vT = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      JT = "mali_valhall",
      OT = "mali_bifrost",
      CT = "adreno_6",
      ZT = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const IT = new Set(["nvidia_pre_turing"]),
      tT = new Set(["intel_gen7_8"]),
      QT = new Set(["intel_gen11"]);

    function HT(TT, wT) {
      return tT.has(wT) || "chrome_os" === TT && QT.has(wT)
    }
    const Tw = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const ww = 2,
      Nw = new Set(["powervr_rogue"]);

    function dw(TT, wT) {
      if ("chrome_os" !== TT) return !1;
      const NT = wT();
      return null !== NT && Nw.has((0, xT.k)(NT.vendor, NT.renderer))
    }

    function yw(TT) {
      return IT.has(TT)
    }

    function rw(TT, wT, NT) {
      if ("android_qualcomm" === TT && wT === CT && "mobileAndroid" === NT) return "adreno6_webgl2";
      if (!vT.has(TT)) return null;
      if ("android_arm" === TT && wT === OT) return "bifrost_webgl2";
      if ("chromeos_intel" === TT && "intel_gen9" !== wT) return "cros_intel_webgl2";
      const dT = "windows_intel_low" === TT ? ZT.get(wT) : void 0;
      return void 0 !== dT ? dT : "android_arm" === TT && wT === JT && "mobileAndroid" !== NT ? "webgpu_default" : "webgl_default"
    }

    function xw(TT) {
      return Ww((() => {
        var wT, NT, dT, yT;
        const YT = null !== (wT = null === (NT = TT.info) || void 0 === NT ? void 0 : NT.vendor) && void 0 !== wT ? wT : "";
        return "windows" === (0, WT.getOperatingSystem)() && "" !== YT && "intel" !== (0, WT.normaliseGpuVendor)(YT) ? null : ((0, WT.seedGpuVendor)(YT), (0, fT.d)() ? "webgl_default" : rw((0, rT.g)(), function(TT, wT, NT) {
          return NT !== OT || "" !== TT && !(0, xT.l)(TT, OT) ? (0, xT.g)(TT, wT) : OT
        }(YT, null !== (dT = null === (yT = TT.info) || void 0 === yT ? void 0 : yT.architecture) && void 0 !== dT ? dT : "", (0, xT.m)()), FT.siteUsed))
      }))
    }

    function Yw(TT) {
      return Ww((() => {
        var wT;
        const NT = function(TT, wT, NT) {
          const dT = wT.architecture.toLowerCase(),
            yT = TT => "" === dT || TT.includes(dT);
          if ("windows" !== TT || "amd" !== (0, WT.normaliseGpuVendor)(wT.vendor) || ![...Tw.values()].some(yT)) return !1;
          const xT = NT(),
            YT = null === xT ? void 0 : (0, rT.j)(xT.renderer),
            GT = void 0 === YT ? void 0 : Tw.get(YT);
          return void 0 !== GT && yT(GT)
        }(null !== (wT = (0, WT.pageOperatingSystem)()) && void 0 !== wT ? wT : "other", TT, (() => {
          var TT;
          return null !== (TT = (0, UT.q)()) && void 0 !== TT ? TT : (0, UT.D)()
        }));
        if (!NT) return null;
        const yT = BT.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== yT && dT.db.has(yT) ? "vega_webgl2" : yT
      }))
    }

    function Gw() {
      var TT;
      return {
        gpu: null !== (TT = navigator.gpu) && void 0 !== TT ? TT : null,
        webgl2: jT.f,
        webgl1: () => function(TT) {
          let wT, NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gT.b;
          try {
            wT = TT.getContext("webgl")
          } catch {
            wT = null
          }
          if (null === wT) return [zT];
          const dT = [];
          try {
            for (const yT of NT.extensions) null === wT.getExtension(yT) && dT.push(yT);
            for (const [yT, rT] of Object.entries(NT.limits)) {
              const TT = wT[yT],
                NT = "number" === typeof TT ? wT.getParameter(TT) : null;
              ("number" !== typeof NT || NT < rT) && dT.push(`limit:${yT}`)
            }
            const TT = wT.getShaderPrecisionFormat(wT.VERTEX_SHADER, wT.HIGH_FLOAT);
            (null === TT || TT.precision < NT.vertexHighFloatBits) && dT.push("precision:vertex_high_float")
          } catch {
            dT.push(sT)
          }
          try {
            var yT;
            null === (yT = wT.getExtension("WEBGL_lose_context")) || void 0 === yT || yT.loseContext()
          } catch {}
          return dT
        }(document.createElement("canvas")),
        webgl1First: () => Bw((() => dw((0, WT.getOperatingSystem)(), UT.D))),
        offAfterLoss: TT => Bw((() => TT ? (0, AT.J)() : YT.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: XT.b,
        firefox148: kT.b,
        oldIntelDriver: TT => Bw((() => (0, DT.e)(TT))),
        intelGen9: TT => Bw((() => (0, DT.r)(TT))),
        storeIntelGen9Verdict: TT => {
          ST.i.setItem(DT.J, TT)
        },
        gpuClassWebGlArm: xw,
        storeGpuClassVerdict: TT => {
          ST.i.setItem(DT.F, TT)
        },
        gpuClassOnWebGl: TT => (0, uT.d)(TT),
        webGlDefaultFamily: TT => {
          var wT;
          const NT = (0, xT.g)(TT.vendor, TT.architecture);
          return HT(null !== (wT = (0, WT.pageOperatingSystem)()) && void 0 !== wT ? wT : "other", NT) || "vega_webgl2" === Yw(TT)
        },
        storeWebGlDefaultFamilyVerdict: TT => {
          ST.i.setItem(DT.Q, TT);
          const wT = Bw((() => {
            if ("chrome_os" !== (0, WT.pageOperatingSystem)()) return !1;
            const wT = ST.i.getItem(DT.F),
              NT = (0, UT.o)();
            return (0, MT.h)({
              gpuClass: (0, rT.g)(),
              webGpuSettingOn: !0 === ST.i.getItem(yT.hc),
              classVerdict: wT,
              classVerdictOnWebGl: (0, uT.d)(wT),
              familyVerdictOnWebGl: TT,
              adapterFamily: null === NT ? null : (0, xT.g)(NT.vendor, NT.architecture)
            })
          }));
          (0, MT.i)(wT)
        },
        vegaWebGpuArm: Yw,
        override: () => {
          var TT, wT;
          const NT = mw();
          return Vw ??= null !== (TT = null === NT || void 0 === NT ? void 0 : NT.from) && void 0 !== TT ? TT : null, null !== (wT = null === NT || void 0 === NT ? void 0 : NT.asked) && void 0 !== wT ? wT : null
        },
        claimed: () => {
          const TT = Fw((0, oT.g)());
          return "webgpu" === TT && (0, fT.d)() ? null : TT
        },
        webGpuSetting: () => {
          if ((0, fT.d)()) return null;
          const TT = ST.i.getItem(yT.hc);
          return "boolean" === typeof TT ? TT : null
        },
        heldBack: () => uT.f,
        storeHoldbackSpared: TT => {
          ST.i.setItem(DT.B, TT)
        },
        intelGen9OnWebGl: () => uT.h,
        zm: () => Bw((() => (0, mT.h)(WT.featureFlags.settings.canUseShaderPacks))),
        windows: () => Bw((() => "windows" === (0, WT.getOperatingSystem)())),
        defaultCompatibility: KT.d
      }
    }

    function ow() {
      var TT, wT;
      return null !== (TT = null === (wT = mw(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === wT ? void 0 : wT.asked) && void 0 !== TT ? TT : null
    }
    let Vw = null;

    function hw() {
      return Vw
    }

    function mw() {
      let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, GT.o)("render") && "webgl1" === (0, GT.k)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const wT = [
        ["url", () => new URLSearchParams(window.location.search).get(hT.b)],
        ["key", () => ST.i.getItem(hT.e)],
        ["legacy", () => {
          const wT = localStorage.getItem(qT);
          return null !== wT && TT && localStorage.removeItem(qT), "1" === wT ? "webgl2" : null
        }]
      ];
      for (const [NT, dT] of wT) {
        let TT = null;
        try {
          TT = Fw(dT())
        } catch {}
        if (null !== TT) return {
          asked: TT,
          from: NT
        }
      }
      return null
    }

    function Ww(TT) {
      try {
        return TT()
      } catch {
        return null
      }
    }

    function Bw(TT) {
      try {
        return TT()
      } catch {
        return !1
      }
    }

    function Fw(TT) {
      return "lite" === TT ? "webgpu" : "webgl2" === TT || "babylon" === TT ? "webgl" : null
    }

    function Rw(TT) {
      return "none" === TT || "compatibility_mode" === TT
    }
    async function Sw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gw();
      const wT = await async function(TT) {
        var wT, NT, dT;
        const yT = Mw(TT),
          {
            source: rT
          } = yT,
          YT = !yT.asked,
          GT = "gpu" in yT && yT.heldBack,
          oT = function(TT) {
            let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return GT && !Rw(TT) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: rT
            } : {
              reason: TT,
              adapter: wT,
              source: rT
            }
          };
        if (!("gpu" in yT)) return oT(yT.refused);
        let VT;
        try {
          VT = await (0, eT.m)((0, lT.q)(yT.gpu, {
            compatibility: Dw(TT, yT)
          }), Iw, `requestAdapter didn't settle in ${Iw/1e3} s`)
        } catch {
          return oT("adapter_error")
        }
        if ("string" === typeof VT) return oT(VT);
        const {
          adapter: hT,
          compatibility: mT
        } = VT, WT = (0, lT.e)(hT);
        if ((0, lT.k)(hT)) return oT("software_adapter", WT);
        const BT = TT.windows() && yw((0, xT.g)(WT.vendor, WT.architecture));
        if (TT.storeHoldbackSpared(BT), GT && !BT) return oT("webgl_holdback");
        const FT = TT.intelGen9(hT);
        TT.storeIntelGen9Verdict(FT);
        const RT = FT ? null : TT.gpuClassWebGlArm(hT);
        TT.storeGpuClassVerdict(null !== RT && void 0 !== RT && RT);
        const ST = TT.webGlDefaultFamily(WT);
        if (TT.storeWebGlDefaultFamilyVerdict(ST), YT && TT.oldIntelDriver(hT)) return oT("old_intel_driver", WT);
        const AT = oT(null !== (wT = Aw(rT, {
            intelGen9: FT,
            webGlArm: RT,
            webGlDefaultFamily: ST
          }, TT)) && void 0 !== wT ? wT : mT ? "compatibility_mode" : "none", WT),
          DT = Rw(AT.reason) && null !== (NT = null === (dT = TT.vegaWebGpuArm) || void 0 === dT ? void 0 : dT.call(TT, WT)) && void 0 !== NT ? NT : null;
        return null === DT || "vega_webgl2" === DT ? AT : {
          ...AT,
          vegaArm: DT
        }
      }(TT);
      if (Rw(wT.reason)) return {
        backend: "webgpu",
        ...wT
      };
      const NT = "webgl1" === TT.override(),
        dT = "not_requested" === wT.reason && ("override" === wT.source || "claim" === wT.source),
        yT = !NT && !dT && TT.webgl1First();
      if (!NT && !yT && TT.webgl2()) return {
        backend: "webgl",
        ...wT
      };
      const rT = TT.webgl1();
      return 0 === rT.length ? {
        backend: "webgl1",
        ...wT
      } : yT && TT.webgl2() ? {
        backend: "webgl",
        ...wT
      } : {
        missing: rT
      }
    }

    function Aw(TT, wT, NT) {
      let {
        intelGen9: dT,
        webGlArm: yT,
        webGlDefaultFamily: rT
      } = wT;
      return "default" !== TT ? null : dT && NT.intelGen9OnWebGl() ? "intel_gen9" : null !== yT && NT.gpuClassOnWebGl(yT) ? "gpu_class_webgl" : rT ? "gpu_wasm_arm" : null
    }

    function Dw(TT, wT) {
      let {
        source: NT
      } = wT;
      return "pack" === NT || "claim" === NT ? void 0 : (0, KT.j)(NT, TT.defaultCompatibility)
    }

    function Mw(TT) {
      const wT = TT.override(),
        NT = TT.webGpuSetting(),
        dT = null === wT && !0 !== NT && TT.zm(),
        yT = null !== wT || null !== NT || dT ? null : TT.claimed(),
        rT = null !== wT ? "override" : !0 === NT ? "setting" : dT ? "pack" : !1 === NT ? "setting" : null !== yT ? "claim" : "default",
        xT = function(TT) {
          return "override" === TT || "setting" === TT
        }(rT);
      if ("webgl" === wT || "webgl1" === wT || "webgl" === yT || "setting" === rT && !1 === NT) return {
        source: rT,
        asked: xT,
        refused: "not_requested"
      };
      if (!TT.gpu) return {
        source: rT,
        asked: xT,
        refused: "no_webgpu_api"
      };
      const YT = "default" === rT && TT.heldBack();
      if (YT && !TT.windows()) return {
        source: rT,
        asked: xT,
        refused: "webgl_holdback"
      };
      const GT = xT ? null : function(TT, wT) {
        if (TT.offAfterLoss(wT)) return "off_after_loss";
        if (TT.fewWasmMemories()) return "few_wasm_memories";
        return TT.firefox148() ? "firefox_148" : null
      }(TT, "pack" === rT);
      return null !== GT ? {
        source: rT,
        asked: xT,
        refused: YT ? "webgl_holdback" : GT
      } : {
        source: rT,
        asked: xT,
        heldBack: YT,
        gpu: TT.gpu
      }
    }
    let uw = !1;
    async function fw(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gw();
      if (null === TT) return null;
      const NT = await Sw(wT);
      return uw = !("missing" in NT) && "webgpu" === NT.backend && "claim" === NT.source, "missing" in NT ? NT : {
        ...NT,
        load: TT[NT.backend]
      }
    }
    async function kw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gw().gpu,
        dT = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== TT.backend) return !1;
      const yT = Pw(TT, wT, "indirectDraws", "off", "on");
      if (null !== yT) return yT;
      if ("vega_webgpu_no_indirect" === TT.vegaArm) return !0;
      if (null !== TT.adapter && (0, DT.u)(TT.adapter, dT)) return !0;
      if (null === NT) return !1;
      try {
        var rT;
        const TT = await (0, eT.m)(NT.requestAdapter({
          powerPreference: "low-power"
        }).then((async TT => (null !== TT && await (0, lT.g)(TT), TT))), Iw, `the low-power requestAdapter didn't settle in ${Iw/1e3} s`);
        return (0, DT.u)(null !== (rT = null === TT || void 0 === TT ? void 0 : TT.info) && void 0 !== rT ? rT : {}, dT)
      } catch (xT) {
        return xT instanceof eT.g
      }
    }

    function Xw(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, WT.pageOperatingSystem)();
      if ("webgpu" !== TT.backend) return !1;
      const yT = Pw(TT, wT, "terrainFetch", "texture", "storage");
      return null !== yT ? yT : null !== TT.adapter && ((0, DT.o)(TT.adapter, NT) || (0, DT.l)(TT.adapter, dT))
    }

    function Uw(TT, wT) {
      if ("webgpu" !== TT.backend) return !1;
      const NT = Pw(TT, wT, "skyOrder", "early", "last");
      return null !== NT ? NT : null !== TT.adapter && (0, xT.g)(TT.adapter.vendor, TT.adapter.architecture) === JT
    }
    const lw = new Set(["android", "chrome_os", "linux"]);

    function bw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, WT.pageOperatingSystem)();
      if ("webgpu" !== TT.backend) return !1;
      const dT = Pw(TT, wT, "uploadCopies", "off", "on");
      return null !== dT ? dT : !("compatibility_mode" !== TT.reason || null === NT || !lw.has(NT)) || null !== TT.adapter && "powervr_rogue" === (0, xT.g)(TT.adapter.vendor, TT.adapter.architecture)
    }

    function gw(TT, wT, NT) {
      if ("webgpu" !== TT.backend) return !1;
      const dT = Pw(TT, wT, "sceneDepth", "off", "on");
      return null !== dT ? dT : null !== TT.adapter && (0, DT.p)(TT.adapter, NT)
    }

    function ew(TT, wT) {
      return "webgl" === TT.backend ? Pw(TT, wT, "instancedTerrain", "1", "0") : null
    }

    function Lw(TT, wT) {
      return "webgl" === TT.backend ? Pw(TT, wT, "lifeformFold", "1", "0") : null
    }

    function Ew(TT, wT) {
      if ("webgl" === TT.backend) {
        const NT = !0 === Pw(TT, wT, "glFenceTrim", "on", "off"),
          dT = !0 === Pw(TT, wT, "constantArrays", "on", "off");
        return (NT ? cT.c : 0) | (dT ? cT.b : 0)
      }
      if ("webgpu" === TT.backend) {
        return (!0 === Pw(TT, wT, "gpuWorkDoneTrim", "on", "off") ? cT.f : 0) | ("vega_webgpu_pacing" === TT.vegaArm ? cT.j : 0)
      }
      return 0
    }

    function iw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, WT.pageOperatingSystem)();
      if ("webgl" !== TT.backend) return 0;
      const dT = Pw(TT, wT, "vaoPool", "1", "0");
      if (!(null !== dT && void 0 !== dT ? dT : "ios" === NT)) return 0;
      const yT = !0 === Pw(TT, wT, "vaoPoolSize", "256", "64");
      return cT.p | (yT ? cT.m : 0)
    }

    function Kw(TT, wT) {
      return "webgpu" !== TT.backend || wT && (null === TT.adapter || !(0, AT.M)(TT.adapter))
    }

    function jw(TT, wT, NT, dT) {
      const yT = new URLSearchParams(wT).get(NT),
        rT = null !== yT && void 0 !== yT ? yT : null === TT ? null : (0, oT.c)(NT);
      return null !== rT && dT(rT) ? (uw ||= null === yT && "webgpu" === (null === TT || void 0 === TT ? void 0 : TT.backend), rT) : null
    }

    function Pw(TT, wT, NT, dT, yT) {
      const rT = jw(TT, wT, NT, (TT => TT === dT || TT === yT));
      return null === rT ? null : rT === dT
    }

    function qw(TT) {
      return null !== TT && "missing" in TT
    }

    function zw(TT) {
      return 1 === TT.missing.length && TT.missing[0] === zT
    }

    function sw(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !nw(),
        NT = arguments.length > 2 ? arguments[2] : void 0;
      return wT ? function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YT.b,
          NT = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const dT = "start_failed" === TT || "pipeline_failed" === TT,
            yT = (0, PT.f)(TT, NT),
            rT = wT.turnOffWebGpuAfterDeviceLoss(dT ? "visible" : (0, AT.p)((0, RT.i)()), dT, yT);
          return uw && (0, oT.s)("webgpuLoss"), wT.isWebGpuOffAfterLoss() && "webgpu" === Fw(ST.i.getItem(hT.e)) && ST.i.removeItem(hT.e), (0, GT.o)("webgpuloss") && (0, VT.d)((wT => {
            var NT;
            wT.noteWebGpuLoss("wasm", rT ? TT : `${TT}, which storage didn't keep`, null !== (NT = yT.message) && void 0 !== NT ? NT : null)
          })), rT
        } catch {
          return !1
        }
      }(TT, YT.b, NT) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const aw = "framePacing";

    function pw(TT, wT) {
      const NT = jw("webgpu" === (null === wT || void 0 === wT ? void 0 : wT.backend) ? wT : null, TT, aw, (TT => /^\d{1,9}$/.test(TT)));
      return null !== NT ? Number(NT) : "webgpu" === (null === wT || void 0 === wT ? void 0 : wT.backend) && "vega_webgpu_pacing" === wT.vegaArm ? ww : void 0
    }

    function nw() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Fw(new URLSearchParams(TT).get(hT.b))
      } catch {
        return !1
      }
    }

    function vw(TT) {
      return !!Jw(TT) || TT instanceof Error && !(TT instanceof WebAssembly.RuntimeError) && TT.message.startsWith(`${bT.q.RenderSurfaceUnusable}:`)
    }

    function Jw(TT) {
      const {
        name: wT,
        message: NT
      } = null !== TT && void 0 !== TT ? TT : {};
      return "InvalidStateError" === wT && "string" === typeof NT && NT.startsWith("GPUDevice.")
    }

    function Ow(TT) {
      const wT = TT;
      return "function" === typeof wT.FTT && "function" === typeof wT.DTT ? wT : null
    }

    function Cw(TT) {
      return "function" === typeof TT.hW ? TT : null
    }
    const Zw = "openRenderer";
    const Iw = 5e3,
      tw = 15e3;
    async function Qw(TT, wT, NT, dT, yT, rT) {
      const xT = () => (0, eT.m)(function(TT, wT, NT, dT, yT, rT) {
          const xT = (0, LT.f)(TT, wT, (() => TT.hW(NT, dT, yT, rT.indirectHangs, rT.storagePullBreaks, rT.splitPassBreaks, rT.earlySky, rT.instancedTerrain, rT.cellLight, rT.framesAhead, rT.webGpuRestores, rT.bufferCopiesCrash, rT.khrWarmLinks, rT.heldFrames, rT.lifeformFold, rT.underwaterTwins, rT.khrWarmGate, rT.iosWebKit15))),
            {
              firstVertex: YT
            } = rT;
          return void 0 === YT ? xT : xT.then((TT => ((0, iT.b)(NT, YT), TT)))
        }(TT, wT, NT, dT, yT, rT), tw, `${bT.q.RenderSurfaceUnusable}: the renderer didn't open in ${tw/1e3} s`, TN),
        YT = new ET.f(NT);
      try {
        return await xT()
      } catch (GT) {
        if (!(0, ET.h)(GT)) throw GT;
        const TT = await YT.waitForRestore();
        if ("restored" !== TT) throw GT.message += "not_restored" === TT ? `; not restored in ${ET.b/1e3} s` : "; no loss event", GT;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await xT()
      } finally {
        YT.stop()
      }
    }
    async function Hw(TT, wT, NT, dT, yT, rT) {
      if ("function" !== typeof TT.qwT) throw new Error("this core has no set_renderer");
      const xT = await Qw(wT, Zw, NT, yT, dT, rT);
      try {
        TT.qwT(xT)
      } catch (YT) {
        throw TN(xT), YT
      }
    }

    function TN(TT) {
      try {
        TT.free()
      } catch {}
    }
  },
  39757: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    const dT = {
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
  39769: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT,
      f: () => xT,
      h: () => yT,
      j: () => rT
    });
    const dT = 1e4;

    function yT(TT) {
      return TT instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(TT.message)
    }

    function rT(TT) {
      return TT instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(TT.message)
    }
    class xT {
      constructor(TT) {
        var wT, NT;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = TT => {
          var wT;
          TT.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (wT = this.wake) || void 0 === wT || wT.call(this)
        }, this.onRestored = () => {
          var TT;
          this.restoredSeen = !0, null === (TT = this.wake) || void 0 === TT || TT.call(this)
        };
        const dT = TT;
        this.target = "function" === typeof(null === dT || void 0 === dT ? void 0 : dT.addEventListener) && "function" === typeof dT.removeEventListener ? dT : null, null === (wT = this.target) || void 0 === wT || wT.addEventListener("webglcontextlost", this.onLost), null === (NT = this.target) || void 0 === NT || NT.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const TT = Date.now();
        return new Promise((wT => {
          let NT = null;
          const yT = TT => {
              this.wake = null, null !== NT && clearTimeout(NT), wT(TT)
            },
            rT = () => {
              if (this.restoredSeen) return void yT("restored");
              null !== NT && clearTimeout(NT);
              const wT = Date.now() - TT,
                xT = this.lossSeen ? dT : 1e3;
              wT >= xT ? yT(this.lossSeen ? "not_restored" : "no_loss_event") : NT = setTimeout(rT, xT - wT)
            };
          this.wake = rT, rT()
        }))
      }
      stop() {
        var TT, wT;
        this.wake = null, null === (TT = this.target) || void 0 === TT || TT.removeEventListener("webglcontextlost", this.onLost), null === (wT = this.target) || void 0 === wT || wT.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  39774: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => VT,
      c: () => GT,
      f: () => oT,
      j: () => WT,
      m: () => mT,
      p: () => hT,
      q: () => FT,
      s: () => BT
    });
    var dT = NT(926),
      yT = NT(120);
    const rT = 1,
      xT = 2,
      YT = 3,
      GT = 4,
      oT = 8,
      VT = 16,
      hT = 32,
      mT = 64,
      WT = 128;

    function BT(TT, wT) {
      return 0 === wT ? TT : (null !== TT && void 0 !== TT ? TT : 0) | wT
    }

    function FT(TT) {
      var wT;
      const NT = (0, yT.pageOperatingSystem)();
      return null !== (wT = function(TT, wT, NT, dT) {
        if ("android" === wT && !NT) return "flush" === dT ? "webgl" === TT ? rT : void 0 : "pause_compiles" !== dT || "webgl" !== TT && "webgpu" !== TT ? void 0 : xT
      }(TT, NT, (0, yT.isMobileApp)(), dT.c.android_held_frames_v1)) && void 0 !== wT ? wT : function(TT, wT, NT) {
        return "windows" !== wT || "webgl" !== TT && "webgpu" !== TT || "capped" !== NT ? void 0 : YT
      }(TT, NT, dT.c.cpu_warm_links_v1)
    }
  },
  39740: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yw,
      d: () => tT,
      e: () => Vw,
      f: () => CT,
      j: () => mw,
      n: () => Gw,
      p: () => OT,
      r: () => IT,
      u: () => vT,
      y: () => Tw,
      B: () => Nw,
      F: () => Aw,
      I: () => Sw,
      J: () => Yw,
      K: () => QT,
      M: () => rw,
      O: () => Dw,
      S: () => xw,
      U: () => Ww,
      V: () => ow,
      X: () => dw,
      Z: () => Mw
    });
    var dT = NT(147),
      yT = NT(26),
      rT = NT(6097),
      xT = NT(120),
      YT = NT(786),
      GT = NT(2355),
      oT = NT(999),
      VT = NT(46),
      hT = NT(2348),
      mT = NT(991),
      WT = NT(39746),
      BT = NT(39771),
      FT = NT(39792),
      RT = NT(39774),
      ST = NT(926),
      AT = NT(39819);
    const DT = 1,
      MT = new Set(["intel_gen7_8", "intel_gen9"]),
      uT = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      fT = MT;

    function kT(TT) {
      return function(TT, wT, NT, dT) {
        if ("webgl" !== TT || "windows" !== wT) return;
        const yT = dT();
        return null !== yT && (MT.has(yT) || uT.has(yT) && "capped" === NT) ? DT : void 0
      }(TT.backend, (0, xT.pageOperatingSystem)(), ST.c.khr_warm_links_v1, (() => (0, AT.b)(TT)))
    }

    function XT(TT) {
      return function(TT, wT, NT) {
        if ("android" === wT) return !1;
        if ("webgl" !== TT || "windows" !== wT) return;
        const dT = NT();
        return (null === dT || !fT.has(dT)) && void 0
      }(TT.backend, (0, xT.pageOperatingSystem)(), (() => (0, AT.b)(TT)))
    }
    var UT = NT(39827),
      lT = (NT(39871), NT(39995)),
      bT = NT(911),
      gT = NT(918),
      eT = NT(792),
      LT = NT(846);
    const ET = new Set(["windows", "macos", "chrome_os"]);

    function iT() {
      const TT = (0, xT.getOperatingSystem)();
      if ((0, xT.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === TT ? "ios" : "other",
        os: TT
      };
      if (!(0, xT.isBlink)() || !ET.has(TT)) return null;
      const wT = (0, YT.w)();
      if (!wT || "none" !== (0, LT.d)(wT)) return null;
      const NT = (0, gT.k)(wT.vendor, wT.renderer),
        dT = (0, bT.n)("");
      return "unknown" === NT || "other" === NT || null === dT ? null : {
        vendor: (0, xT.normaliseGpuVendor)(wT.vendor),
        family: NT,
        gpuClass: dT,
        os: TT
      }
    }

    function cT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, WT.e)(),
          override: () => (0, WT.R)(!1)
        },
        wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iT;
      try {
        const NT = wT();
        if (null === NT) return !1;
        const dT = (0, WT.Fb)(TT);
        if (!("gpu" in dT) || dT.heldBack && (!TT.windows() || !(0, WT.q)(NT.family))) return !1;
        if ("windows" === NT.os && "qualcomm" === NT.vendor && void 0 === (0, WT.h)(TT, dT)) return !1;
        const yT = "windows" === NT.os && "intel_gen9" === NT.family,
          rT = {
            intelGen9: yT,
            webGlArm: yT ? null : (0, WT.m)(NT.gpuClass, NT.family, eT.siteUsed),
            webGlDefaultFamily: (0, WT.yb)(NT.os, NT.family)
          };
        return null === (0, WT.j)(dT.source, rT, TT)
      } catch (NT) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", NT), !1
      }
    }
    var KT = NT(39852),
      jT = NT(2111),
      PT = NT(1026);

    function qT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (TT) {
        case "override":
          return `override:${null!==wT&&void 0!==wT?wT:"unknown"}`;
        case "setting":
          return `setting:${(0,PT.g)(!1,NT)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return TT;
        default:
          return TT
      }
    }
    var zT = NT(39779);
    const sT = "wasmJoinBuild";
    let aT = null,
      pT = null,
      nT = null;

    function vT(TT) {
      nT = TT
    }
    let JT = !1;

    function OT() {
      JT = !0
    }

    function CT() {
      return JT
    }
    let ZT = !1;

    function IT() {
      ZT = !0
    }

    function tT() {
      return ZT
    }

    function QT() {
      return nT
    }
    let HT = null;

    function Tw(TT) {
      HT = TT, (0, oT.d)(TT), hT.b.noteOpened()
    }
    const ww = "wasmClientRenderLost";

    function Nw() {
      VT.k.setItem(ww, !0)
    }

    function dw() {
      return !0 === VT.k.getItem(ww)
    }

    function yw() {
      HT = null
    }

    function rw() {
      return HT
    }

    function xw() {
      if (null === aT) {
        VT.i.removeItem("wasmLastPick"), VT.i.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, oT.m)(), aT = (0, mT.f)().then((() => (0, WT.G)(UT.d))).then((TT => (hT.b.notePick(TT, (0, xT.pageOperatingSystem)()), function(TT) {
          if (null !== TT && !("missing" in TT) && "not_requested" === TT.reason) try {
            (0, jT.f)({
              id: "device.webgpu_not_requested",
              value: qT(TT.source, (0, WT.N)())
            })
          } catch (wT) {
            console.error("Failed to report device.webgpu_not_requested", wT)
          }
        }(TT), null === TT || (0, WT.x)(TT) || (pT = lT.b[TT.backend], yT.b.followGameGpu("webgpu" === TT.backend ? TT.adapter : null), "webgpu" === TT.backend && (0, KT.c)()), TT)))
      }
      return aT
    }

    function Yw() {
      return pT
    }

    function Gw(TT) {
      return TT ? TT.load() : Promise.resolve().then((function() {
        var TT = new Error("Cannot find module '@bloxd/wasm/client'");
        throw TT.code = "MODULE_NOT_FOUND", TT
      })).then((TT => TT.bloxdWasmClient))
    }

    function ow(TT) {
      VT.i.setItem(sT, TT)
    }

    function Vw() {
      return null !== VT.i.getItem(sT)
    }

    function hw(TT, wT) {
      const NT = VT.i.getItem(sT);
      return null === NT ? function(TT) {
        if (!1 === (0, YT.v)()) return "webgl1";
        if (void 0 !== (0, dT.b)(TT, "webgpu") && cT()) return "webgpu";
        return function() {
          try {
            return (0, WT.Bb)((0, xT.getOperatingSystem)(), YT.q)
          } catch (TT) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", TT), !1
          }
        }() ? "webgl1" : "webgl"
      }(TT) : "none" === NT ? null : "string" === typeof NT && void 0 !== (0, dT.b)(TT, NT) ? NT : (wT && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(NT)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function mw() {
      if (null === UT.d) return Gw(null);
      const TT = hw(UT.d, !0);
      return null === TT ? null : UT.d[TT]()
    }

    function Ww() {
      if (null !== aT || null === UT.d) return;
      const TT = hw(UT.d, !1);
      ("webgl" === TT || "webgpu" === TT && (0, YT.r)()) && (0, zT.d)()
    }
    let Bw = null,
      Fw = null,
      Rw = null;

    function Sw() {
      return Bw ??= xw().then((async TT => {
        const wT = null !== TT && !(0, WT.x)(TT),
          NT = wT ? kT(TT) : void 0,
          dT = {
            indirectHangs: wT && await (0, WT.W)(TT, window.location.search),
            storagePullBreaks: wT && (0, WT.mb)(TT, window.location.search),
            splitPassBreaks: wT && (0, WT.ib)(TT, window.location.search),
            earlySky: wT && (0, WT.U)(TT, window.location.search),
            instancedTerrain: wT ? (0, WT._)(TT, window.location.search) : null,
            cellLight: wT && await (0, rT.l)("cellLight"),
            framesAhead: (0, WT.l)(window.location.search, wT ? TT : null),
            webGpuRestores: !wT || (0, WT.qb)(TT, (0, FT.e)()),
            bufferCopiesCrash: wT && (0, WT.T)(TT, window.location.search),
            firstVertex: wT ? (0, BT.d)(TT.backend, window.location.search) : void 0,
            khrWarmLinks: NT,
            khrWarmGate: (yT = NT, function(TT, wT) {
              return (void 0 === TT || "gate_off" !== wT) && void 0
            }(yT, ST.c.khr_warm_gate_v1)),
            underwaterTwins: wT ? XT(TT) : void 0,
            heldFrames: wT ? (0, RT.s)((0, RT.q)(TT.backend), (0, WT.hb)(TT, window.location.search) | (0, WT.pb)(TT, window.location.search)) : void 0,
            lifeformFold: wT ? (0, WT.bb)(TT, window.location.search) : null,
            iosWebKit15: wT ? (0, GT.c)() : void 0
          };
        var yT;
        return Fw = dT.indirectHangs, Rw = !dT.webGpuRestores, dT
      })), Bw
    }

    function Aw() {
      return Fw
    }

    function Dw() {
      return Rw
    }
    async function Mw() {
      const TT = null === aT ? null : await aT;
      return null !== TT && (0, WT.x)(TT) && (aT = null, Bw = null, Fw = null, Rw = null), xw()
    }
  },
  39771: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      d: () => rT
    });
    var dT = NT(918);
    const yT = "provokingVertex";

    function rT(TT, wT) {
      if ("webgl" !== TT) return;
      const NT = new URLSearchParams(wT).get(yT);
      return "first" === NT || "last" !== NT && null
    }
    const xT = new WeakSet;

    function YT(TT, wT) {
      var NT, yT;
      let rT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (NT = null === (yT = globalThis.navigator) || void 0 === yT ? void 0 : yT.userAgent) && void 0 !== NT ? NT : "";
      try {
        !1 === wT || xT.has(TT) || (xT.add(TT), TT.addEventListener("webglcontextrestored", (() => {
          YT(TT, wT, rT)
        })));
        const NT = TT.getContext("webgl2");
        if (null === NT || NT.isContextLost()) return !1;
        if (!(null !== wT && void 0 !== wT ? wT : function(TT, wT) {
            var NT, yT;
            const rT = TT.getExtension("WEBGL_debug_renderer_info");
            if (null === rT) return !1;
            return function(TT, wT, NT) {
              return NT.includes("Windows") && "adreno_6" === (0, dT.k)(TT, wT)
            }(String(null !== (NT = TT.getParameter(rT.UNMASKED_VENDOR_WEBGL)) && void 0 !== NT ? NT : ""), String(null !== (yT = TT.getParameter(rT.UNMASKED_RENDERER_WEBGL)) && void 0 !== yT ? yT : ""), wT)
          }(NT, rT))) return !1;
        const yT = NT.getExtension("WEBGL_provoking_vertex");
        return null !== yT && (yT.provokingVertexWEBGL(yT.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (GT) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", GT), !1
      }
    }
  },
  39788: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      e: () => YT,
      f: () => VT,
      g: () => xT
    });
    var dT = NT(1005),
      yT = NT(1017);
    let rT;

    function xT(TT) {
      var wT;
      const NT = rT;
      return rT = void 0, null !== (wT = GT(TT)) && void 0 !== wT ? wT : NT
    }

    function YT(TT) {
      try {
        const wT = GT(TT);
        void 0 !== wT && (rT = wT, (0, yT.h)((0, dT.o)(wT.reason, wT.message)))
      } catch (wT) {
        console.warn("Couldn't keep the WebGPU loss's cause", wT)
      }
    }

    function GT(TT) {
      var wT;
      const NT = null === TT || void 0 === TT || null === (wT = TT.XTT) || void 0 === wT ? void 0 : wT.call(TT),
        dT = null === TT || void 0 === TT ? void 0 : TT.kTT();
      if (void 0 === dT) return;
      const yT = new Error(dT);
      return void 0 !== NT && (yT.reason = NT), yT
    }

    function oT(TT) {
      return TT instanceof Error ? TT : void 0
    }

    function VT(TT, wT) {
      return "lost" !== TT && "frames_refused" !== TT ? {} : (0, dT.o)("frames_refused" === TT ? TT : null === wT || void 0 === wT ? void 0 : wT.reason, null === wT || void 0 === wT ? void 0 : wT.message)
    }
  },
  39827: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => rT
    });
    var dT = NT(39829);
    const yT = new WeakSet;
    const rT = {
        webgpu: async () => (function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === TT || yT.has(TT.prototype)) return;
          yT.add(TT.prototype);
          const wT = TT.prototype.requestDevice;
          TT.prototype.requestDevice = function(TT) {
            var NT;
            const yT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.requiredLimits) && void 0 !== NT ? NT : {},
              rT = Object.keys(yT).filter((TT => !(TT in this.limits)));
            if (0 === rT.length) return wT.call(this, TT);
            const xT = Object.fromEntries(Object.entries(yT).filter((TT => {
              let [wT] = TT;
              return wT in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${rT.join(", ")}`), (0, dT.reportDroppedRequiredLimits)(rT), wT.call(this, {
              ...TT,
              requiredLimits: xT
            })
          }
        }(), (await NT.e(8).then((() => NT(44e3)))).bloxdWasmWebgpu),
        webgl: async () => (await NT.e(6).then((() => NT(44007)))).bloxdWasmWebgl,
        webgl1: async () => (await NT.e(7).then((() => NT(44020)))).bloxdWasmWebgl1
      },
      xT = async () => (await NT.e(5).then((() => NT(44036)))).compileAnimationPackInWasm
  },
  39819: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT
    });
    var dT = NT(918),
      yT = NT(120),
      rT = NT(786);
    const xT = new Set(["android", "ios"]);
    let YT = null;

    function GT() {
      return YT ??= function() {
        let TT = null;
        try {
          var wT, NT, yT;
          const xT = document.createElement("canvas"),
            YT = {
              powerPreference: rT.e
            };
          if (TT = null !== (wT = xT.getContext("webgl2", YT)) && void 0 !== wT ? wT : xT.getContext("webgl", YT), !TT) return null;
          const GT = TT.getExtension("WEBGL_debug_renderer_info");
          if (!GT) return "unknown";
          const oT = String(null !== (NT = TT.getParameter(GT.UNMASKED_RENDERER_WEBGL)) && void 0 !== NT ? NT : "");
          return "" === oT ? "unknown" : (0, dT.k)(String(null !== (yT = TT.getParameter(GT.UNMASKED_VENDOR_WEBGL)) && void 0 !== yT ? yT : ""), oT)
        } catch {
          return null
        } finally {
          try {
            var xT, YT;
            null === (xT = TT) || void 0 === xT || null === (YT = xT.getExtension("WEBGL_lose_context")) || void 0 === YT || YT.loseContext()
          } catch {}
        }
      }(), YT
    }

    function oT(TT) {
      const wT = (0, yT.pageOperatingSystem)();
      return null === wT ? null : function(TT, wT, NT) {
        const yT = "software_adapter" === TT.reason ? null : TT.adapter,
          rT = null === yT || "" === yT.vendor ? null : (0, dT.g)(yT.vendor, yT.architecture);
        return null !== rT && "other_intel" !== rT ? rT : xT.has(wT) ? null : NT()
      }(TT, wT, GT)
    }
  },
  37282: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      f: () => VT,
      j: () => oT
    });
    var dT = NT(918),
      yT = NT(120),
      rT = NT(779),
      xT = NT(1031);
    const YT = new Set;

    function GT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YT;
      if (xT.f) return;
      const wT = (0, yT.pageOperatingSystem)();
      if ("android" !== wT && "windows" !== wT) return;
      if ("windows" === wT) {
        if ((0, xT.d)("webgl_default")) return;
        return TT => "qualcomm" === (0, yT.normaliseGpuVendor)((0, rT.e)(TT).vendor)
      }
      const NT = (0, dT.m)();
      return null !== NT && TT.has(NT) ? TT => (0, dT.l)((0, rT.e)(TT).vendor, NT) : void 0
    }

    function oT(TT, wT) {
      return "override" === TT ? () => !0 : wT()
    }
    async function VT() {
      try {
        const TT = GT(),
          wT = navigator.gpu;
        if (void 0 === TT || void 0 === wT) return !1;
        const NT = await (0, rT.q)(wT, {
          seed: !1,
          compatibility: TT
        });
        return "string" !== typeof NT && NT.compatibility && !(0, rT.k)(NT.adapter)
      } catch (TT) {
        return console.error("WebGPU compatibility-mode adapter request failed.", TT), !1
      }
    }
  },
  39779: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      f: () => GT
    });
    var dT = NT(786);
    let yT = !1;

    function rT() {
      let TT = null;
      try {
        return TT = document.createElement("canvas").getContext("webgl2"), null !== TT
      } catch {
        return !1
      } finally {
        try {
          var wT, NT;
          null === (wT = TT) || void 0 === wT || null === (NT = wT.getExtension("WEBGL_lose_context")) || void 0 === NT || NT.loseContext()
        } catch {}
      }
    }

    function xT() {
      "hidden" === document.visibilityState && (yT = !1, document.removeEventListener("visibilitychange", xT))
    }

    function YT() {
      yT || "visible" !== document.visibilityState || !(0, dT.r)() && !rT() || (yT = !0, document.addEventListener("visibilitychange", xT))
    }

    function GT() {
      return yT || rT()
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);