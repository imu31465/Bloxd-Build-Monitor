export const id = 271;
export const ids = [271];
export const modules = {
  40661: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      e: () => LO
    });
    const kO = "renderer",
      LO = "bloxdRenderer"
  },
  40656: (OO, yO, EO) => {
    EO.d(yO, {
      C: () => uy,
      Db: () => IO,
      Eb: () => xy,
      F: () => qy,
      G: () => ay,
      Hb: () => MO,
      Ib: () => ky,
      J: () => Xy,
      L: () => ey,
      M: () => Fy,
      Mb: () => Yy,
      Q: () => by,
      Qb: () => Ky,
      Tb: () => YO,
      U: () => hy,
      Ub: () => XO,
      Y: () => Hy,
      _: () => Jy,
      ab: () => Zy,
      e: () => ry,
      eb: () => fy,
      h: () => Sy,
      ib: () => my,
      l: () => By,
      lb: () => jy,
      n: () => Ry,
      nb: () => Py,
      o: () => Uy,
      pb: () => sy,
      q: () => Iy,
      qb: () => py,
      rb: () => Gy,
      u: () => zy,
      vb: () => oy,
      x: () => Ly,
      z: () => Cy,
      zb: () => iy
    });
    var kO = EO(872),
      LO = EO(399),
      zO = EO(846),
      nO = EO(849),
      dO = EO(21),
      BO = EO(1527),
      HO = EO(1489),
      QO = EO(6455),
      hO = EO(40661),
      VO = EO(5402),
      tO = EO(92),
      gO = EO(860),
      wO = EO(741),
      bO = EO(928),
      DO = EO(32),
      UO = EO(922),
      RO = EO(725),
      KO = EO(5419),
      cO = EO(960),
      FO = EO(984),
      fO = EO(899),
      GO = EO(910),
      ZO = EO(733),
      vO = EO(728),
      JO = EO(7271),
      pO = EO(40663),
      mO = EO(1056),
      jO = EO(40665),
      sO = EO(40669),
      oO = EO(40672),
      iO = EO(40676),
      lO = EO(37932),
      TO = EO(40683),
      uO = EO(40686);
    const qO = "bloxd-webgpuOffAfterLoss",
      xO = "context:webgl",
      NO = "probe:threw";

    function IO(OO) {
      return OO.includes("Web page caused context loss and was blocked")
    }

    function YO() {
      const OO = document.createElement("canvas");
      let yO = "";
      OO.addEventListener("webglcontextcreationerror", (OO => {
        yO = OO.statusMessage
      }));
      try {
        var EO, kO;
        null === (EO = OO.getContext("webgl")) || void 0 === EO || null === (kO = EO.getExtension("WEBGL_lose_context")) || void 0 === kO || kO.loseContext()
      } catch (LO) {
        return String(LO)
      }
      return yO
    }

    function XO(OO) {
      let yO;
      try {
        yO = OO.getContext("webgl", {
          powerPreference: ZO.c
        })
      } catch {
        yO = null
      }
      if (null === yO) return null;
      let EO = null;
      try {
        const OO = yO.getParameter(yO.MAX_TEXTURE_SIZE);
        EO = "number" === typeof OO && OO > 0 ? OO : null
      } catch {
        EO = null
      }
      try {
        var kO;
        null === (kO = yO.getExtension("WEBGL_lose_context")) || void 0 === kO || kO.loseContext()
      } catch {}
      return EO
    }
    const aO = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      CO = "mali_valhall",
      PO = "mali_bifrost",
      rO = "adreno_6",
      WO = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const AO = new Set(["nvidia_pre_turing"]),
      eO = new Set(["intel_gen7_8"]),
      SO = new Set(["intel_gen11"]);

    function MO(OO, yO) {
      return eO.has(yO) || "chrome_os" === OO && SO.has(yO)
    }
    const Oy = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const yy = 2,
      Ey = new Set(["powervr_rogue"]);

    function ky(OO, yO) {
      if ("chrome_os" !== OO) return !1;
      const EO = yO();
      return null !== EO && Ey.has((0, nO.k)(EO.vendor, EO.renderer))
    }

    function Ly(OO) {
      return AO.has(OO)
    }

    function zy(OO, yO, EO) {
      if ("android_qualcomm" === OO && yO === rO && "mobileAndroid" === EO) return "adreno6_webgl2";
      if (!aO.has(OO)) return null;
      if ("android_arm" === OO && yO === PO) return "bifrost_webgl2";
      if ("chromeos_intel" === OO && "intel_gen9" !== yO) return "cros_intel_webgl2";
      const kO = "windows_intel_low" === OO ? WO.get(yO) : void 0;
      return void 0 !== kO ? kO : "android_arm" === OO && yO === CO && "mobileAndroid" !== EO ? "webgpu_default" : "webgl_default"
    }

    function ny(OO) {
      return ty((() => {
        var yO, EO, kO, LO;
        const dO = null !== (yO = null === (EO = OO.info) || void 0 === EO ? void 0 : EO.vendor) && void 0 !== yO ? yO : "";
        return "windows" === (0, tO.getOperatingSystem)() && "" !== dO && "intel" !== (0, tO.normaliseGpuVendor)(dO) ? null : ((0, tO.seedGpuVendor)(dO), (0, FO.h)() ? "webgl_default" : zy((0, zO.h)(), function(OO, yO, EO) {
          return EO !== PO || "" !== OO && !(0, nO.m)(OO, PO) ? (0, nO.g)(OO, yO) : PO
        }(dO, null !== (kO = null === (LO = OO.info) || void 0 === LO ? void 0 : LO.architecture) && void 0 !== kO ? kO : "", (0, nO.o)()), wO.siteUsed))
      }))
    }

    function dy(OO) {
      return ty((() => {
        var yO;
        const EO = function(OO, yO, EO) {
          const kO = yO.architecture.toLowerCase(),
            LO = OO => "" === kO || OO.includes(kO);
          if ("windows" !== OO || "amd" !== (0, tO.normaliseGpuVendor)(yO.vendor) || ![...Oy.values()].some(LO)) return !1;
          const nO = EO(),
            dO = null === nO ? void 0 : (0, zO.l)(nO.renderer),
            BO = void 0 === dO ? void 0 : Oy.get(dO);
          return void 0 !== BO && LO(BO)
        }(null !== (yO = (0, tO.pageOperatingSystem)()) && void 0 !== yO ? yO : "other", OO, (() => {
          var OO;
          return null !== (OO = (0, ZO.q)()) && void 0 !== OO ? OO : (0, ZO.B)()
        }));
        if (!EO) return null;
        const LO = gO.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== LO && kO.ib.has(LO) ? "vega_webgl2" : LO
      }))
    }

    function By() {
      var OO;
      return {
        gpu: null !== (OO = navigator.gpu) && void 0 !== OO ? OO : null,
        webgl2: TO.h,
        webgl1: () => function(OO) {
          let yO, EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pO.c;
          try {
            yO = OO.getContext("webgl")
          } catch {
            yO = null
          }
          if (null === yO) return [xO];
          const kO = [];
          try {
            for (const LO of EO.extensions) null === yO.getExtension(LO) && kO.push(LO);
            for (const [LO, zO] of Object.entries(EO.limits)) {
              const OO = yO[LO],
                EO = "number" === typeof OO ? yO.getParameter(OO) : null;
              ("number" !== typeof EO || EO < zO) && kO.push(`limit:${LO}`)
            }
            const OO = yO.getShaderPrecisionFormat(yO.VERTEX_SHADER, yO.HIGH_FLOAT);
            (null === OO || OO.precision < EO.vertexHighFloatBits) && kO.push("precision:vertex_high_float")
          } catch {
            kO.push(NO)
          }
          try {
            var LO;
            null === (LO = yO.getExtension("WEBGL_lose_context")) || void 0 === LO || LO.loseContext()
          } catch {}
          return kO
        }(document.createElement("canvas")),
        webgl1First: () => gy((() => ky((0, tO.getOperatingSystem)(), ZO.B))),
        offAfterLoss: OO => gy((() => OO ? (0, UO.H)() : dO.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: GO.e,
        firefox148: fO.d,
        oldIntelDriver: OO => gy((() => (0, RO.e)(OO))),
        intelGen9: OO => gy((() => (0, RO.n)(OO))),
        storeIntelGen9Verdict: OO => {
          DO.i.setItem(RO.z, OO)
        },
        gpuClassWebGlArm: ny,
        storeGpuClassVerdict: OO => {
          DO.i.setItem(RO.x, OO)
        },
        gpuClassOnWebGl: OO => (0, cO.d)(OO),
        webGlDefaultFamily: OO => {
          var yO;
          const EO = (0, nO.g)(OO.vendor, OO.architecture);
          return MO(null !== (yO = (0, tO.pageOperatingSystem)()) && void 0 !== yO ? yO : "other", EO) || "vega_webgl2" === dy(OO)
        },
        storeWebGlDefaultFamilyVerdict: OO => {
          DO.i.setItem(RO.G, OO);
          const yO = gy((() => {
            if ("chrome_os" !== (0, tO.pageOperatingSystem)()) return !1;
            const yO = DO.i.getItem(RO.x),
              EO = (0, ZO.m)();
            return (0, KO.d)({
              gpuClass: (0, zO.h)(),
              webGpuSettingOn: !0 === DO.i.getItem(LO.Wb),
              classVerdict: yO,
              classVerdictOnWebGl: (0, cO.d)(yO),
              familyVerdictOnWebGl: OO,
              adapterFamily: null === EO ? null : (0, nO.g)(EO.vendor, EO.architecture)
            })
          }));
          (0, KO.h)(yO)
        },
        vegaWebGpuArm: dy,
        override: () => {
          var OO, yO;
          const EO = Vy();
          return Qy ??= null !== (OO = null === EO || void 0 === EO ? void 0 : EO.from) && void 0 !== OO ? OO : null, null !== (yO = null === EO || void 0 === EO ? void 0 : EO.asked) && void 0 !== yO ? yO : null
        },
        claimed: () => {
          const OO = wy((0, HO.g)());
          return "webgpu" === OO && (0, FO.h)() ? null : OO
        },
        webGpuSetting: () => {
          if ((0, FO.h)()) return null;
          const OO = DO.i.getItem(LO.Wb);
          return "boolean" === typeof OO ? OO : null
        },
        heldBack: () => cO.f,
        storeHoldbackSpared: OO => {
          DO.i.setItem(RO.u, OO)
        },
        intelGen9OnWebGl: () => cO.j,
        fV: () => gy((() => (0, VO.f)(tO.featureFlags.settings.canUseShaderPacks))),
        windows: () => gy((() => "windows" === (0, tO.getOperatingSystem)())),
        defaultCompatibility: lO.b
      }
    }

    function Hy() {
      var OO, yO;
      return null !== (OO = null === (yO = Vy(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === yO ? void 0 : yO.asked) && void 0 !== OO ? OO : null
    }
    let Qy = null;

    function hy() {
      return Qy
    }

    function Vy() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, BO.n)("render") && "webgl1" === (0, BO.m)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const yO = [
        ["url", () => new URLSearchParams(window.location.search).get(hO.c)],
        ["key", () => DO.i.getItem(hO.e)],
        ["legacy", () => {
          const yO = localStorage.getItem(qO);
          return null !== yO && OO && localStorage.removeItem(qO), "1" === yO ? "webgl2" : null
        }]
      ];
      for (const [EO, kO] of yO) {
        let OO = null;
        try {
          OO = wy(kO())
        } catch {}
        if (null !== OO) return {
          asked: OO,
          from: EO
        }
      }
      return null
    }

    function ty(OO) {
      try {
        return OO()
      } catch {
        return null
      }
    }

    function gy(OO) {
      try {
        return OO()
      } catch {
        return !1
      }
    }

    function wy(OO) {
      return "lite" === OO ? "webgpu" : "webgl2" === OO || "babylon" === OO ? "webgl" : null
    }

    function by(OO) {
      return "none" === OO || "compatibility_mode" === OO
    }
    async function Dy() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : By();
      const yO = await async function(OO) {
        var yO, EO, kO;
        const LO = Ky(OO),
          {
            source: zO
          } = LO,
          dO = !LO.asked,
          BO = "gpu" in LO && LO.heldBack,
          HO = function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return BO && !by(OO) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: zO
            } : {
              reason: OO,
              adapter: yO,
              source: zO
            }
          };
        if (!("gpu" in LO)) return HO(LO.refused);
        let QO;
        try {
          QO = await (0, mO.l)((0, vO.s)(LO.gpu, {
            compatibility: Ry(OO, LO)
          }), Wy, `requestAdapter didn't settle in ${Wy/1e3} s`)
        } catch {
          return HO("adapter_error")
        }
        if ("string" === typeof QO) return HO(QO);
        const {
          adapter: hO,
          compatibility: VO
        } = QO, tO = (0, vO.d)(hO);
        if ((0, vO.l)(hO)) return HO("software_adapter", tO);
        const gO = OO.windows() && Ly((0, nO.g)(tO.vendor, tO.architecture));
        if (OO.storeHoldbackSpared(gO), BO && !gO) return HO("webgl_holdback");
        const wO = OO.intelGen9(hO);
        OO.storeIntelGen9Verdict(wO);
        const bO = wO ? null : OO.gpuClassWebGlArm(hO);
        OO.storeGpuClassVerdict(null !== bO && void 0 !== bO && bO);
        const DO = OO.webGlDefaultFamily(tO);
        if (OO.storeWebGlDefaultFamilyVerdict(DO), dO && OO.oldIntelDriver(hO)) return HO("old_intel_driver", tO);
        const UO = HO(null !== (yO = Uy(zO, {
            intelGen9: wO,
            webGlArm: bO,
            webGlDefaultFamily: DO
          }, OO)) && void 0 !== yO ? yO : VO ? "compatibility_mode" : "none", tO),
          RO = by(UO.reason) && null !== (EO = null === (kO = OO.vegaWebGpuArm) || void 0 === kO ? void 0 : kO.call(OO, tO)) && void 0 !== EO ? EO : null;
        return null === RO || "vega_webgl2" === RO ? UO : {
          ...UO,
          vegaArm: RO
        }
      }(OO);
      if (by(yO.reason)) return {
        backend: "webgpu",
        ...yO
      };
      const EO = "webgl1" === OO.override(),
        kO = "not_requested" === yO.reason && ("override" === yO.source || "claim" === yO.source),
        LO = !EO && !kO && OO.webgl1First();
      if (!EO && !LO && OO.webgl2()) return {
        backend: "webgl",
        ...yO
      };
      const zO = OO.webgl1();
      return 0 === zO.length ? {
        backend: "webgl1",
        ...yO
      } : LO && OO.webgl2() ? {
        backend: "webgl",
        ...yO
      } : {
        missing: zO
      }
    }

    function Uy(OO, yO, EO) {
      let {
        intelGen9: kO,
        webGlArm: LO,
        webGlDefaultFamily: zO
      } = yO;
      return "default" !== OO ? null : kO && EO.intelGen9OnWebGl() ? "intel_gen9" : null !== LO && EO.gpuClassOnWebGl(LO) ? "gpu_class_webgl" : zO ? "gpu_wasm_arm" : null
    }

    function Ry(OO, yO) {
      let {
        source: EO
      } = yO;
      return "pack" === EO || "claim" === EO ? void 0 : (0, lO.f)(EO, OO.defaultCompatibility)
    }

    function Ky(OO) {
      const yO = OO.override(),
        EO = OO.webGpuSetting(),
        kO = null === yO && !0 !== EO && OO.fV(),
        LO = null !== yO || null !== EO || kO ? null : OO.claimed(),
        zO = null !== yO ? "override" : !0 === EO ? "setting" : kO ? "pack" : !1 === EO ? "setting" : null !== LO ? "claim" : "default",
        nO = function(OO) {
          return "override" === OO || "setting" === OO
        }(zO);
      if ("webgl" === yO || "webgl1" === yO || "webgl" === LO || "setting" === zO && !1 === EO) return {
        source: zO,
        asked: nO,
        refused: "not_requested"
      };
      if (!OO.gpu) return {
        source: zO,
        asked: nO,
        refused: "no_webgpu_api"
      };
      const dO = "default" === zO && OO.heldBack();
      if (dO && !OO.windows()) return {
        source: zO,
        asked: nO,
        refused: "webgl_holdback"
      };
      const BO = nO ? null : function(OO, yO) {
        if (OO.offAfterLoss(yO)) return "off_after_loss";
        if (OO.fewWasmMemories()) return "few_wasm_memories";
        return OO.firefox148() ? "firefox_148" : null
      }(OO, "pack" === zO);
      return null !== BO ? {
        source: zO,
        asked: nO,
        refused: dO ? "webgl_holdback" : BO
      } : {
        source: zO,
        asked: nO,
        heldBack: dO,
        gpu: OO.gpu
      }
    }
    let cy = !1;
    async function Fy(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : By();
      if (null === OO) return null;
      const EO = await Dy(yO);
      return cy = !("missing" in EO) && "webgpu" === EO.backend && "claim" === EO.source, "missing" in EO ? EO : {
        ...EO,
        load: OO[EO.backend]
      }
    }
    async function fy(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : By().gpu,
        kO = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== OO.backend) return !1;
      const LO = Ty(OO, yO, "indirectDraws", "off", "on");
      if (null !== LO) return LO;
      if ("vega_webgpu_no_indirect" === OO.vegaArm) return !0;
      if (null !== OO.adapter && (0, RO.p)(OO.adapter, kO)) return !0;
      if (null === EO) return !1;
      try {
        var zO;
        const OO = await (0, mO.l)(EO.requestAdapter({
          powerPreference: "low-power"
        }).then((async OO => (null !== OO && await (0, vO.h)(OO), OO))), Wy, `the low-power requestAdapter didn't settle in ${Wy/1e3} s`);
        return (0, RO.p)(null !== (zO = null === OO || void 0 === OO ? void 0 : OO.info) && void 0 !== zO ? zO : {}, kO)
      } catch (nO) {
        return nO instanceof mO.f
      }
    }

    function Gy(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, tO.pageOperatingSystem)();
      if ("webgpu" !== OO.backend) return !1;
      const LO = Ty(OO, yO, "terrainFetch", "texture", "storage");
      return null !== LO ? LO : null !== OO.adapter && ((0, RO.l)(OO.adapter, EO) || (0, RO.h)(OO.adapter, kO))
    }

    function Zy(OO, yO) {
      if ("webgpu" !== OO.backend) return !1;
      const EO = Ty(OO, yO, "skyOrder", "early", "last");
      return null !== EO ? EO : null !== OO.adapter && (0, nO.g)(OO.adapter.vendor, OO.adapter.architecture) === CO
    }
    const vy = new Set(["android", "chrome_os", "linux"]);

    function Jy(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, tO.pageOperatingSystem)();
      if ("webgpu" !== OO.backend) return !1;
      const kO = Ty(OO, yO, "uploadCopies", "off", "on");
      return null !== kO ? kO : !("compatibility_mode" !== OO.reason || null === EO || !vy.has(EO)) || null !== OO.adapter && "powervr_rogue" === (0, nO.g)(OO.adapter.vendor, OO.adapter.architecture)
    }

    function py(OO, yO, EO) {
      if ("webgpu" !== OO.backend) return !1;
      const kO = Ty(OO, yO, "sceneDepth", "off", "on");
      return null !== kO ? kO : null !== OO.adapter && (0, RO.m)(OO.adapter, EO)
    }

    function my(OO, yO) {
      return "webgl" === OO.backend ? Ty(OO, yO, "instancedTerrain", "1", "0") : null
    }

    function jy(OO, yO) {
      return "webgl" === OO.backend ? Ty(OO, yO, "lifeformFold", "1", "0") : null
    }

    function sy(OO, yO) {
      if ("webgl" === OO.backend) {
        const EO = !0 === Ty(OO, yO, "glFenceTrim", "on", "off"),
          kO = !0 === Ty(OO, yO, "constantArrays", "on", "off");
        return (EO ? iO.f : 0) | (kO ? iO.b : 0)
      }
      if ("webgpu" === OO.backend) {
        return (!0 === Ty(OO, yO, "gpuWorkDoneTrim", "on", "off") ? iO.h : 0) | ("vega_webgpu_pacing" === OO.vegaArm ? iO.l : 0)
      }
      return 0
    }

    function oy(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, tO.pageOperatingSystem)();
      if ("webgl" !== OO.backend) return 0;
      const kO = Ty(OO, yO, "vaoPool", "1", "0");
      if (!(null !== kO && void 0 !== kO ? kO : "ios" === EO)) return 0;
      const LO = !0 === Ty(OO, yO, "vaoPoolSize", "256", "64");
      return iO.r | (LO ? iO.o : 0)
    }

    function iy(OO, yO) {
      return "webgpu" !== OO.backend || yO && (null === OO.adapter || !(0, UO.K)(OO.adapter))
    }

    function ly(OO, yO, EO, kO) {
      const LO = new URLSearchParams(yO).get(EO),
        zO = null !== LO && void 0 !== LO ? LO : null === OO ? null : (0, HO.d)(EO);
      return null !== zO && kO(zO) ? (cy ||= null === LO && "webgpu" === (null === OO || void 0 === OO ? void 0 : OO.backend), zO) : null
    }

    function Ty(OO, yO, EO, kO, LO) {
      const zO = ly(OO, yO, EO, (OO => OO === kO || OO === LO));
      return null === zO ? null : zO === kO
    }

    function uy(OO) {
      return null !== OO && "missing" in OO
    }

    function qy(OO) {
      return 1 === OO.missing.length && OO.missing[0] === xO
    }

    function xy(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Yy(),
        EO = arguments.length > 2 ? arguments[2] : void 0;
      return yO ? function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dO.e,
          EO = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const kO = "start_failed" === OO || "pipeline_failed" === OO,
            LO = (0, uO.h)(OO, EO),
            zO = yO.turnOffWebGpuAfterDeviceLoss(kO ? "visible" : (0, UO.m)((0, bO.h)()), kO, LO);
          return cy && (0, HO.q)("webgpuLoss"), yO.isWebGpuOffAfterLoss() && "webgpu" === wy(DO.i.getItem(hO.e)) && DO.i.removeItem(hO.e), (0, BO.n)("webgpuloss") && (0, QO.c)((yO => {
            var EO;
            yO.noteWebGpuLoss("wasm", zO ? OO : `${OO}, which storage didn't keep`, null !== (EO = LO.message) && void 0 !== EO ? EO : null)
          })), zO
        } catch {
          return !1
        }
      }(OO, dO.e, EO) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Ny = "framePacing";

    function Iy(OO, yO) {
      const EO = ly("webgpu" === (null === yO || void 0 === yO ? void 0 : yO.backend) ? yO : null, OO, Ny, (OO => /^\d{1,9}$/.test(OO)));
      return null !== EO ? Number(EO) : "webgpu" === (null === yO || void 0 === yO ? void 0 : yO.backend) && "vega_webgpu_pacing" === yO.vegaArm ? yy : void 0
    }

    function Yy() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === wy(new URLSearchParams(OO).get(hO.c))
      } catch {
        return !1
      }
    }

    function Xy(OO) {
      return !!ay(OO) || OO instanceof Error && !(OO instanceof WebAssembly.RuntimeError) && OO.message.startsWith(`${JO.m.RenderSurfaceUnusable}:`)
    }

    function ay(OO) {
      const {
        name: yO,
        message: EO
      } = null !== OO && void 0 !== OO ? OO : {};
      return "InvalidStateError" === yO && "string" === typeof EO && EO.startsWith("GPUDevice.")
    }

    function Cy(OO) {
      const yO = OO;
      return "function" === typeof yO.i9 && "function" === typeof yO.o4 ? yO : null
    }

    function Py(OO) {
      return "function" === typeof OO.WV ? OO : null
    }
    const ry = "openRenderer";
    const Wy = 5e3,
      Ay = 15e3;
    async function ey(OO, yO, EO, kO, LO, zO) {
      const nO = () => (0, mO.l)(function(OO, yO, EO, kO, LO, zO) {
          const nO = (0, jO.d)(OO, yO, (() => OO.WV(EO, kO, LO, zO.indirectHangs, zO.storagePullBreaks, zO.splitPassBreaks, zO.earlySky, zO.instancedTerrain, zO.cellLight, zO.framesAhead, zO.webGpuRestores, zO.bufferCopiesCrash, zO.khrWarmLinks, zO.heldFrames, zO.lifeformFold, zO.underwaterTwins, zO.khrWarmGate, zO.iosWebKit15))),
            {
              firstVertex: dO
            } = zO;
          return void 0 === dO ? nO : nO.then((OO => ((0, oO.d)(EO, dO), OO)))
        }(OO, yO, EO, kO, LO, zO), Ay, `${JO.m.RenderSurfaceUnusable}: the renderer didn't open in ${Ay/1e3} s`, My),
        dO = new sO.g(EO);
      try {
        return await nO()
      } catch (BO) {
        if (!(0, sO.k)(BO)) throw BO;
        const OO = await dO.waitForRestore();
        if ("restored" !== OO) throw BO.message += "not_restored" === OO ? `; not restored in ${sO.d/1e3} s` : "; no loss event", BO;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await nO()
      } finally {
        dO.stop()
      }
    }
    async function Sy(OO, yO, EO, kO, LO, zO) {
      if ("function" !== typeof OO.QyO) throw new Error("this core has no set_renderer");
      const nO = await ey(yO, ry, EO, LO, kO, zO);
      try {
        OO.QyO(nO)
      } catch (dO) {
        throw My(nO), dO
      }
    }

    function My(OO) {
      try {
        OO.free()
      } catch {}
    }
  },
  40663: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO
    });
    const kO = {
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
  40669: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      g: () => nO,
      k: () => LO,
      n: () => zO
    });
    const kO = 1e4;

    function LO(OO) {
      return OO instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(OO.message)
    }

    function zO(OO) {
      return OO instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(OO.message)
    }
    class nO {
      constructor(OO) {
        var yO, EO;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = OO => {
          var yO;
          OO.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (yO = this.wake) || void 0 === yO || yO.call(this)
        }, this.onRestored = () => {
          var OO;
          this.restoredSeen = !0, null === (OO = this.wake) || void 0 === OO || OO.call(this)
        };
        const kO = OO;
        this.target = "function" === typeof(null === kO || void 0 === kO ? void 0 : kO.addEventListener) && "function" === typeof kO.removeEventListener ? kO : null, null === (yO = this.target) || void 0 === yO || yO.addEventListener("webglcontextlost", this.onLost), null === (EO = this.target) || void 0 === EO || EO.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const OO = Date.now();
        return new Promise((yO => {
          let EO = null;
          const LO = OO => {
              this.wake = null, null !== EO && clearTimeout(EO), yO(OO)
            },
            zO = () => {
              if (this.restoredSeen) return void LO("restored");
              null !== EO && clearTimeout(EO);
              const yO = Date.now() - OO,
                nO = this.lossSeen ? kO : 1e3;
              yO >= nO ? LO(this.lossSeen ? "not_restored" : "no_loss_event") : EO = setTimeout(zO, nO - yO)
            };
          this.wake = zO, zO()
        }))
      }
      stop() {
        var OO, yO;
        this.wake = null, null === (OO = this.target) || void 0 === OO || OO.removeEventListener("webglcontextlost", this.onLost), null === (yO = this.target) || void 0 === yO || yO.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  40676: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      f: () => BO,
      h: () => HO,
      l: () => tO,
      o: () => VO,
      r: () => hO,
      v: () => wO,
      y: () => gO
    });
    var kO = EO(860),
      LO = EO(92);
    const zO = 1,
      nO = 2,
      dO = 3,
      BO = 4,
      HO = 8,
      QO = 16,
      hO = 32,
      VO = 64,
      tO = 128;

    function gO(OO, yO) {
      return 0 === yO ? OO : (null !== OO && void 0 !== OO ? OO : 0) | yO
    }

    function wO(OO) {
      var yO;
      const EO = (0, LO.pageOperatingSystem)();
      return null !== (yO = function(OO, yO, EO, kO) {
        if ("android" === yO && !EO) return "flush" === kO ? "webgl" === OO ? zO : void 0 : "pause_compiles" !== kO || "webgl" !== OO && "webgpu" !== OO ? void 0 : nO
      }(OO, EO, (0, LO.isMobileApp)(), kO.c.android_held_frames_v1)) && void 0 !== yO ? yO : function(OO, yO, EO) {
        return "windows" !== yO || "webgl" !== OO && "webgpu" !== OO || "capped" !== EO ? void 0 : dO
      }(OO, EO, kO.c.cpu_warm_links_v1)
    }
  },
  40648: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => Ly,
      i: () => eO,
      m: () => Qy,
      n: () => rO,
      q: () => Vy,
      r: () => By,
      u: () => PO,
      v: () => AO,
      w: () => aO,
      A: () => Oy,
      B: () => Ey,
      E: () => Uy,
      F: () => Dy,
      I: () => dy,
      J: () => SO,
      N: () => zy,
      O: () => Ry,
      Q: () => ny,
      U: () => ty,
      Y: () => Hy,
      _: () => ky,
      bb: () => Ky
    });
    var kO = EO(118),
      LO = EO(21),
      zO = EO(6112),
      nO = EO(92),
      dO = EO(733),
      BO = EO(2281),
      HO = EO(928),
      QO = EO(32),
      hO = EO(2272),
      VO = EO(910),
      tO = EO(40656),
      gO = EO(40672),
      wO = EO(40693),
      bO = EO(40676),
      DO = EO(860),
      UO = EO(40720);
    const RO = 1,
      KO = new Set(["intel_gen7_8", "intel_gen9"]),
      cO = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      FO = KO;

    function fO(OO) {
      return function(OO, yO, EO, kO) {
        if ("webgl" !== OO || "windows" !== yO) return;
        const LO = kO();
        return null !== LO && (KO.has(LO) || cO.has(LO) && "capped" === EO) ? RO : void 0
      }(OO.backend, (0, nO.pageOperatingSystem)(), DO.c.khr_warm_links_v1, (() => (0, UO.e)(OO)))
    }

    function GO(OO) {
      return function(OO, yO, EO) {
        if ("android" === yO) return !1;
        if ("webgl" !== OO || "windows" !== yO) return;
        const kO = EO();
        return (null === kO || !FO.has(kO)) && void 0
      }(OO.backend, (0, nO.pageOperatingSystem)(), (() => (0, UO.e)(OO)))
    }
    var ZO = EO(40727),
      vO = (EO(40774), EO(40896)),
      JO = EO(846),
      pO = EO(849),
      mO = EO(741),
      jO = EO(784);
    const sO = new Set(["windows", "macos", "chrome_os"]);

    function oO() {
      const OO = (0, nO.getOperatingSystem)();
      if ((0, nO.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === OO ? "ios" : "other",
        os: OO
      };
      if (!(0, nO.isBlink)() || !sO.has(OO)) return null;
      const yO = (0, dO.y)();
      if (!yO || "none" !== (0, jO.e)(yO)) return null;
      const EO = (0, pO.k)(yO.vendor, yO.renderer),
        kO = (0, JO.n)("");
      return "unknown" === EO || "other" === EO || null === kO ? null : {
        vendor: (0, nO.normaliseGpuVendor)(yO.vendor),
        family: EO,
        gpuClass: kO,
        os: OO
      }
    }

    function iO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, tO.l)(),
          override: () => (0, tO.Y)(!1)
        },
        yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oO;
      try {
        const EO = yO();
        if (null === EO) return !1;
        const kO = (0, tO.Qb)(OO);
        if (!("gpu" in kO) || kO.heldBack && (!OO.windows() || !(0, tO.x)(EO.family))) return !1;
        if ("windows" === EO.os && "qualcomm" === EO.vendor && void 0 === (0, tO.n)(OO, kO)) return !1;
        const LO = "windows" === EO.os && "intel_gen9" === EO.family,
          zO = {
            intelGen9: LO,
            webGlArm: LO ? null : (0, tO.u)(EO.gpuClass, EO.family, mO.siteUsed),
            webGlDefaultFamily: (0, tO.Hb)(EO.os, EO.family)
          };
        return null === (0, tO.o)(kO.source, zO, OO)
      } catch (EO) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", EO), !1
      }
    }
    var lO = EO(40750),
      TO = EO(2061),
      uO = EO(953);

    function qO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (OO) {
        case "override":
          return `override:${null!==yO&&void 0!==yO?yO:"unknown"}`;
        case "setting":
          return `setting:${(0,uO.h)(!1,EO)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return OO;
        default:
          return OO
      }
    }
    var xO = EO(40683);
    const NO = "wasmJoinBuild";
    let IO = null,
      YO = null,
      XO = null;

    function aO(OO) {
      XO = OO
    }
    let CO = !1;

    function PO() {
      CO = !0
    }

    function rO() {
      return CO
    }
    let WO = !1;

    function AO() {
      WO = !0
    }

    function eO() {
      return WO
    }

    function SO() {
      return XO
    }
    let MO = null;

    function Oy(OO) {
      MO = OO, (0, HO.d)(OO), hO.b.noteOpened()
    }
    const yy = "wasmClientRenderLost";

    function Ey() {
      QO.k.setItem(yy, !0)
    }

    function ky() {
      return !0 === QO.k.getItem(yy)
    }

    function Ly() {
      MO = null
    }

    function zy() {
      return MO
    }

    function ny() {
      if (null === IO) {
        QO.i.removeItem("wasmLastPick"), QO.i.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, HO.i)(), IO = (0, VO.l)().then((() => (0, tO.M)(ZO.e))).then((OO => (hO.b.notePick(OO, (0, nO.pageOperatingSystem)()), function(OO) {
          if (null !== OO && !("missing" in OO) && "not_requested" === OO.reason) try {
            (0, TO.g)({
              id: "device.webgpu_not_requested",
              value: qO(OO.source, (0, tO.U)())
            })
          } catch (yO) {
            console.error("Failed to report device.webgpu_not_requested", yO)
          }
        }(OO), null === OO || (0, tO.C)(OO) || (YO = vO.b[OO.backend], LO.e.followGameGpu("webgpu" === OO.backend ? OO.adapter : null), "webgpu" === OO.backend && (0, lO.g)()), OO)))
      }
      return IO
    }

    function dy() {
      return YO
    }

    function By(OO) {
      return OO ? OO.load() : Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '@bloxd/wasm/client'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      })).then((OO => OO.bloxdWasmClient))
    }

    function Hy(OO) {
      QO.i.setItem(NO, OO)
    }

    function Qy() {
      return null !== QO.i.getItem(NO)
    }

    function hy(OO, yO) {
      const EO = QO.i.getItem(NO);
      return null === EO ? function(OO) {
        if (!1 === (0, dO.u)()) return "webgl1";
        if (void 0 !== (0, kO.e)(OO, "webgpu") && iO()) return "webgpu";
        return function() {
          try {
            return (0, tO.Ib)((0, nO.getOperatingSystem)(), dO.q)
          } catch (OO) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", OO), !1
          }
        }() ? "webgl1" : "webgl"
      }(OO) : "none" === EO ? null : "string" === typeof EO && void 0 !== (0, kO.e)(OO, EO) ? EO : (yO && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(EO)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Vy() {
      if (null === ZO.e) return By(null);
      const OO = hy(ZO.e, !0);
      return null === OO ? null : ZO.e[OO]()
    }

    function ty() {
      if (null !== IO || null === ZO.e) return;
      const OO = hy(ZO.e, !1);
      ("webgl" === OO || "webgpu" === OO && (0, dO.r)()) && (0, xO.e)()
    }
    let gy = null,
      wy = null,
      by = null;

    function Dy() {
      return gy ??= ny().then((async OO => {
        const yO = null !== OO && !(0, tO.C)(OO),
          EO = yO ? fO(OO) : void 0,
          kO = {
            indirectHangs: yO && await (0, tO.eb)(OO, window.location.search),
            storagePullBreaks: yO && (0, tO.rb)(OO, window.location.search),
            splitPassBreaks: yO && (0, tO.qb)(OO, window.location.search),
            earlySky: yO && (0, tO.ab)(OO, window.location.search),
            instancedTerrain: yO ? (0, tO.ib)(OO, window.location.search) : null,
            cellLight: yO && await (0, zO.k)("cellLight"),
            framesAhead: (0, tO.q)(window.location.search, yO ? OO : null),
            webGpuRestores: !yO || (0, tO.zb)(OO, (0, wO.b)()),
            bufferCopiesCrash: yO && (0, tO._)(OO, window.location.search),
            firstVertex: yO ? (0, gO.f)(OO.backend, window.location.search) : void 0,
            khrWarmLinks: EO,
            khrWarmGate: (LO = EO, function(OO, yO) {
              return (void 0 === OO || "gate_off" !== yO) && void 0
            }(LO, DO.c.khr_warm_gate_v1)),
            underwaterTwins: yO ? GO(OO) : void 0,
            heldFrames: yO ? (0, bO.y)((0, bO.v)(OO.backend), (0, tO.pb)(OO, window.location.search) | (0, tO.vb)(OO, window.location.search)) : void 0,
            lifeformFold: yO ? (0, tO.lb)(OO, window.location.search) : null,
            iosWebKit15: yO ? (0, BO.e)() : void 0
          };
        var LO;
        return wy = kO.indirectHangs, by = !kO.webGpuRestores, kO
      })), gy
    }

    function Uy() {
      return wy
    }

    function Ry() {
      return by
    }
    async function Ky() {
      const OO = null === IO ? null : await IO;
      return null !== OO && (0, tO.C)(OO) && (IO = null, gy = null, wy = null, by = null), ny()
    }
  },
  40672: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      f: () => zO
    });
    var kO = EO(849);
    const LO = "provokingVertex";

    function zO(OO, yO) {
      if ("webgl" !== OO) return;
      const EO = new URLSearchParams(yO).get(LO);
      return "first" === EO || "last" !== EO && null
    }
    const nO = new WeakSet;

    function dO(OO, yO) {
      var EO, LO;
      let zO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (EO = null === (LO = globalThis.navigator) || void 0 === LO ? void 0 : LO.userAgent) && void 0 !== EO ? EO : "";
      try {
        !1 === yO || nO.has(OO) || (nO.add(OO), OO.addEventListener("webglcontextrestored", (() => {
          dO(OO, yO, zO)
        })));
        const EO = OO.getContext("webgl2");
        if (null === EO || EO.isContextLost()) return !1;
        if (!(null !== yO && void 0 !== yO ? yO : function(OO, yO) {
            var EO, LO;
            const zO = OO.getExtension("WEBGL_debug_renderer_info");
            if (null === zO) return !1;
            return function(OO, yO, EO) {
              return EO.includes("Windows") && "adreno_6" === (0, kO.k)(OO, yO)
            }(String(null !== (EO = OO.getParameter(zO.UNMASKED_VENDOR_WEBGL)) && void 0 !== EO ? EO : ""), String(null !== (LO = OO.getParameter(zO.UNMASKED_RENDERER_WEBGL)) && void 0 !== LO ? LO : ""), yO)
          }(EO, zO))) return !1;
        const LO = EO.getExtension("WEBGL_provoking_vertex");
        return null !== LO && (LO.provokingVertexWEBGL(LO.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (BO) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", BO), !1
      }
    }
  },
  40686: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO,
      g: () => dO,
      h: () => QO,
      l: () => nO
    });
    var kO = EO(937),
      LO = EO(948);
    let zO;

    function nO(OO) {
      var yO;
      const EO = zO;
      return zO = void 0, null !== (yO = BO(OO)) && void 0 !== yO ? yO : EO
    }

    function dO(OO) {
      try {
        const yO = BO(OO);
        void 0 !== yO && (zO = yO, (0, LO.e)((0, kO.m)(yO.reason, yO.message)))
      } catch (yO) {
        console.warn("Couldn't keep the WebGPU loss's cause", yO)
      }
    }

    function BO(OO) {
      var yO;
      const EO = null === OO || void 0 === OO || null === (yO = OO.N7) || void 0 === yO ? void 0 : yO.call(OO),
        kO = null === OO || void 0 === OO ? void 0 : OO.R7();
      if (void 0 === kO) return;
      const LO = new Error(kO);
      return void 0 !== EO && (LO.reason = EO), LO
    }

    function HO(OO) {
      return OO instanceof Error ? OO : void 0
    }

    function QO(OO, yO) {
      return "lost" !== OO && "frames_refused" !== OO ? {} : (0, kO.m)("frames_refused" === OO ? OO : null === yO || void 0 === yO ? void 0 : yO.reason, null === yO || void 0 === yO ? void 0 : yO.message)
    }
  },
  40727: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      e: () => zO
    });
    var kO = EO(40734);
    const LO = new WeakSet;
    const zO = {
        webgpu: async () => (function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === OO || LO.has(OO.prototype)) return;
          LO.add(OO.prototype);
          const yO = OO.prototype.requestDevice;
          OO.prototype.requestDevice = function(OO) {
            var EO;
            const LO = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.requiredLimits) && void 0 !== EO ? EO : {},
              zO = Object.keys(LO).filter((OO => !(OO in this.limits)));
            if (0 === zO.length) return yO.call(this, OO);
            const nO = Object.fromEntries(Object.entries(LO).filter((OO => {
              let [yO] = OO;
              return yO in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${zO.join(", ")}`), (0, kO.reportDroppedRequiredLimits)(zO), yO.call(this, {
              ...OO,
              requiredLimits: nO
            })
          }
        }(), (await EO.e(8).then((() => EO(45121)))).bloxdWasmWebgpu),
        webgl: async () => (await EO.e(6).then((() => EO(45132)))).bloxdWasmWebgl,
        webgl1: async () => (await EO.e(7).then((() => EO(45148)))).bloxdWasmWebgl1
      },
      nO = async () => (await EO.e(5).then((() => EO(45156)))).compileAnimationPackInWasm
  },
  40720: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO
    });
    var kO = EO(849),
      LO = EO(92),
      zO = EO(733);
    const nO = new Set(["android", "ios"]);
    let dO = null;

    function BO() {
      return dO ??= function() {
        let OO = null;
        try {
          var yO, EO, LO;
          const nO = document.createElement("canvas"),
            dO = {
              powerPreference: zO.c
            };
          if (OO = null !== (yO = nO.getContext("webgl2", dO)) && void 0 !== yO ? yO : nO.getContext("webgl", dO), !OO) return null;
          const BO = OO.getExtension("WEBGL_debug_renderer_info");
          if (!BO) return "unknown";
          const HO = String(null !== (EO = OO.getParameter(BO.UNMASKED_RENDERER_WEBGL)) && void 0 !== EO ? EO : "");
          return "" === HO ? "unknown" : (0, kO.k)(String(null !== (LO = OO.getParameter(BO.UNMASKED_VENDOR_WEBGL)) && void 0 !== LO ? LO : ""), HO)
        } catch {
          return null
        } finally {
          try {
            var nO, dO;
            null === (nO = OO) || void 0 === nO || null === (dO = nO.getExtension("WEBGL_lose_context")) || void 0 === dO || dO.loseContext()
          } catch {}
        }
      }(), dO
    }

    function HO(OO) {
      const yO = (0, LO.pageOperatingSystem)();
      return null === yO ? null : function(OO, yO, EO) {
        const LO = "software_adapter" === OO.reason ? null : OO.adapter,
          zO = null === LO || "" === LO.vendor ? null : (0, kO.g)(LO.vendor, LO.architecture);
        return null !== zO && "other_intel" !== zO ? zO : nO.has(yO) ? null : EO()
      }(OO, yO, BO)
    }
  },
  37932: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      c: () => QO,
      f: () => HO
    });
    var kO = EO(849),
      LO = EO(92),
      zO = EO(728),
      nO = EO(960);
    const dO = new Set;

    function BO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dO;
      if (nO.f) return;
      const yO = (0, LO.pageOperatingSystem)();
      if ("android" !== yO && "windows" !== yO) return;
      if ("windows" === yO) {
        if ((0, nO.d)("webgl_default")) return;
        return OO => "qualcomm" === (0, LO.normaliseGpuVendor)((0, zO.d)(OO).vendor)
      }
      const EO = (0, kO.o)();
      return null !== EO && OO.has(EO) ? OO => (0, kO.m)((0, zO.d)(OO).vendor, EO) : void 0
    }

    function HO(OO, yO) {
      return "override" === OO ? () => !0 : yO()
    }
    async function QO() {
      try {
        const OO = BO(),
          yO = navigator.gpu;
        if (void 0 === OO || void 0 === yO) return !1;
        const EO = await (0, zO.s)(yO, {
          seed: !1,
          compatibility: OO
        });
        return "string" !== typeof EO && EO.compatibility && !(0, zO.l)(EO.adapter)
      } catch (OO) {
        return console.error("WebGPU compatibility-mode adapter request failed.", OO), !1
      }
    }
  },
  40683: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      h: () => BO
    });
    var kO = EO(733);
    let LO = !1;

    function zO() {
      let OO = null;
      try {
        return OO = document.createElement("canvas").getContext("webgl2"), null !== OO
      } catch {
        return !1
      } finally {
        try {
          var yO, EO;
          null === (yO = OO) || void 0 === yO || null === (EO = yO.getExtension("WEBGL_lose_context")) || void 0 === EO || EO.loseContext()
        } catch {}
      }
    }

    function nO() {
      "hidden" === document.visibilityState && (LO = !1, document.removeEventListener("visibilitychange", nO))
    }

    function dO() {
      LO || "visible" !== document.visibilityState || !(0, kO.r)() && !zO() || (LO = !0, document.addEventListener("visibilitychange", nO))
    }

    function BO() {
      return LO || zO()
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);