export const id = 160;
export const ids = [160];
export const modules = {
  36549: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => pU
    });
    var tU = FU(292),
      aU = FU(139),
      gU = FU(36554);

    function pU() {
      var UU, uU, FU;
      return null !== (UU = (0, tU.k)(null !== (uU = null === (FU = (0, aU.l)()) || void 0 === FU ? void 0 : FU.renderer) && void 0 !== uU ? uU : null, (0, aU.h)())) && void 0 !== UU ? UU : "unknown"
    }

    function nU(UU, uU, FU, tU, aU) {
      const pU = null === uU ? "untimed" : `${Math.round(uU)} ms`;
      return `frames stalled, ${FU}, gpu ${(0,gU.b)(aU)}, blocking ${pU}, drawn ${Math.round(UU)} ms apart, timers ${tU.timers}, timer gap ${Math.round(tU.longestGapMs)} ms`
    }
  },
  39391: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU
    });
    var tU = FU(10951),
      aU = FU(8166),
      gU = FU(39397);
    const pU = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      nU = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function NU(UU, uU) {
      if (UU instanceof aU.h) return {
        at: pU[uU],
        code: 0
      };
      const FU = (0, tU.g)(UU),
        NU = "number" === typeof FU ? FU : 0;
      return null !== (0, gU.g)(NU).name ? {
        at: "refused",
        code: NU
      } : {
        at: nU[uU],
        code: NU
      }
    }
  },
  10951: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      g: () => pU,
      i: () => nU,
      j: () => dU,
      n: () => NU
    });
    var tU = FU(221),
      aU = FU(6136);

    function gU(UU) {
      return pU(UU) === tU.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }

    function nU(UU) {
      var uU;
      return null !== (uU = Object.keys(aU.e).find((uU => aU.e[uU] === UU))) && void 0 !== uU ? uU : null
    }

    function NU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const dU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36554: (UU, uU, FU) => {
    function tU(UU) {
      return String(UU).replace(/\d/g, (UU => String.fromCharCode(97 + Number(UU))))
    }
    FU.d(uU, {
      b: () => tU
    })
  },
  39397: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      g: () => NU,
      k: () => pU,
      o: () => aU
    });
    var tU = FU(221);

    function aU(UU) {
      const uU = UU.endsWith(tU.j);
      return {
        text: (uU ? UU.slice(0, -tU.j.length) : UU) || null,
        dropsCache: uU
      }
    }
    const gU = "Either your internet isn't working or this is a bug.";

    function pU(UU, uU) {
      const FU = NU(UU);
      return null !== FU.name && "" === tU.d[FU.name].text && null !== uU ? uU : FU.reason
    }
    const nU = "You were removed from the game.";

    function NU(UU) {
      var uU;
      let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aU = null !== (uU = Object.keys(tU.d).find((uU => tU.d[uU].code === UU))) && void 0 !== uU ? uU : null;
      if (null === aU) return {
        code: UU,
        name: aU,
        reason: null !== FU && void 0 !== FU ? FU : `${gU}\nCode: ${UU}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: pU,
        canReconnect: NU = !1
      } = tU.d[aU], dU = UU === tU.d.outdatedVersion.code || UU === tU.d.loadRecaptchaError.code;
      return {
        code: UU,
        name: aU,
        reason: "" !== pU ? pU : null !== FU && void 0 !== FU ? FU : UU === tU.d.gameOrPluginKick.code ? nU : `Code: ${UU}`,
        canReconnect: NU,
        automaticallyReconnect: UU === tU.d.customGameUpdated.code || UU === tU.d.duplicateLobbyNameError.code,
        requiresRefresh: dU
      }
    }
  },
  39343: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      d: () => AU,
      h: () => pU,
      l: () => aU,
      m: () => nU,
      o: () => dU
    });
    class tU extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aU(UU) {
      return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
    }
    const gU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function pU(UU) {
      var uU;
      return UU instanceof WebAssembly.RuntimeError || UU instanceof tU || aU(UU) && gU.test(null !== (uU = UU.stack) && void 0 !== uU ? uU : "")
    }

    function nU(UU, uU) {
      if (pU(UU)) throw UU;
      console.error(uU, UU)
    }

    function NU(UU, uU, FU, aU, gU) {
      if (uU % aU !== 0 || uU + FU > UU.byteLength) throw new tU(`${gU}: ${FU} bytes at ${uU}, ${aU}-aligned, outside ${UU.byteLength} bytes of memory`)
    }

    function dU(UU, uU, FU, tU, aU) {
      return 0 === FU ? null : (NU(uU, FU, tU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, aU), new UU(uU, FU, tU))
    }

    function AU(UU, uU, FU, tU, aU) {
      return 0 === uU ? null : (NU(UU, uU, FU, tU, aU), new DataView(UU, uU, FU))
    }
  },
  39254: (UU, uU, FU) => {
    FU.d(uU, {
      $: () => eu,
      A: () => yu,
      E: () => Fu,
      F: () => au,
      G: () => VU,
      H: () => Nu,
      L: () => nu,
      O: () => gu,
      Q: () => Au,
      R: () => ou,
      S: () => Gu,
      T: () => du,
      W: () => pu,
      Y: () => Wu,
      _: () => QU,
      ab: () => Cu,
      d: () => ZU,
      eb: () => rU,
      f: () => Pu,
      i: () => cu,
      ib: () => IU,
      m: () => qu,
      n: () => su,
      r: () => Lu,
      s: () => iu,
      w: () => vu
    });
    var tU = FU(371),
      aU = FU(289),
      gU = FU(292),
      pU = FU(22),
      nU = FU(4437),
      NU = FU(781),
      dU = FU(6031),
      AU = FU(4569),
      oU = FU(4611),
      WU = FU(101),
      KU = FU(147),
      xU = FU(364),
      LU = FU(34),
      eU = FU(359),
      bU = FU(126),
      qU = FU(743),
      CU = FU(837),
      vU = FU(349),
      iU = FU(139),
      sU = FU(130),
      GU = FU(6434),
      PU = FU(39261),
      hU = FU(888),
      EU = FU(39269),
      yU = FU(39275),
      cU = FU(36677),
      zU = FU(39278),
      JU = FU(39284);
    const SU = "bloxd-webgpuOffAfterLoss",
      ZU = "context:webgl",
      jU = "probe:threw";

    function QU(UU) {
      return UU.includes("Web page caused context loss and was blocked")
    }

    function rU() {
      const UU = document.createElement("canvas");
      let uU = "";
      UU.addEventListener("webglcontextcreationerror", (UU => {
        uU = UU.statusMessage
      }));
      try {
        var FU, tU;
        null === (FU = UU.getContext("webgl")) || void 0 === FU || null === (tU = FU.getExtension("WEBGL_lose_context")) || void 0 === tU || tU.loseContext()
      } catch (aU) {
        return String(aU)
      }
      return uU
    }

    function IU(UU) {
      let uU;
      try {
        uU = UU.getContext("webgl", {
          powerPreference: iU.b
        })
      } catch {
        uU = null
      }
      if (null === uU) return null;
      let FU = null;
      try {
        const UU = uU.getParameter(uU.MAX_TEXTURE_SIZE);
        FU = "number" === typeof UU && UU > 0 ? UU : null
      } catch {
        FU = null
      }
      try {
        var tU;
        null === (tU = uU.getExtension("WEBGL_lose_context")) || void 0 === tU || tU.loseContext()
      } catch {}
      return FU
    }
    const kU = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function BU() {
      return "ios" === (0, WU.getOperatingSystem)() ? "ios" : "other"
    }
    const MU = "mali_valhall",
      XU = new Set(["nvidia_pre_turing"]),
      RU = new Set(["intel_gen7_8"]),
      fU = new Set(["intel_gen11"]);
    const lU = new Set(["powervr_rogue"]);

    function OU(UU, uU, FU) {
      return kU.has(UU) ? "android_arm" === UU && uU === MU && "mobileAndroid" !== FU ? "webgpu_default" : "webgl_default" : null
    }

    function TU(UU) {
      return function(UU) {
        try {
          return UU()
        } catch {
          return null
        }
      }((() => {
        var uU, FU, tU, pU;
        const nU = null !== (uU = null === (FU = UU.info) || void 0 === FU ? void 0 : FU.vendor) && void 0 !== uU ? uU : "";
        return "windows" === (0, WU.getOperatingSystem)() && "" !== nU && "intel" !== (0, WU.normaliseGpuVendor)(nU) ? null : ((0, WU.seedGpuVendor)(nU), (0, CU.e)() ? "webgl_default" : OU((0, aU.k)(), (0, gU.f)(nU, null !== (tU = null === (pU = UU.info) || void 0 === pU ? void 0 : pU.architecture) && void 0 !== tU ? tU : ""), KU.siteUsed))
      }))
    }

    function HU() {
      var UU;
      return {
        gpu: null !== (UU = navigator.gpu) && void 0 !== UU ? UU : null,
        webgl2: zU.h,
        webgl1: () => function(UU) {
          let uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PU.e;
          try {
            uU = UU.getContext("webgl")
          } catch {
            uU = null
          }
          if (null === uU) return [ZU];
          const tU = [];
          try {
            for (const aU of FU.extensions) null === uU.getExtension(aU) && tU.push(aU);
            for (const [aU, gU] of Object.entries(FU.limits)) {
              const UU = uU[aU],
                FU = "number" === typeof UU ? uU.getParameter(UU) : null;
              ("number" !== typeof FU || FU < gU) && tU.push(`limit:${aU}`)
            }
            const UU = uU.getShaderPrecisionFormat(uU.VERTEX_SHADER, uU.HIGH_FLOAT);
            (null === UU || UU.precision < FU.vertexHighFloatBits) && tU.push("precision:vertex_high_float")
          } catch {
            tU.push(jU)
          }
          try {
            var aU;
            null === (aU = uU.getExtension("WEBGL_lose_context")) || void 0 === aU || aU.loseContext()
          } catch {}
          return tU
        }(document.createElement("canvas")),
        webgl1First: () => wU((() => function(UU, uU) {
          if ("chrome_os" !== UU) return !1;
          const FU = uU();
          return null !== FU && lU.has((0, gU.h)(FU.vendor, FU.renderer))
        }((0, WU.getOperatingSystem)(), iU.w))),
        offAfterLoss: UU => wU((() => UU ? (0, eU.N)() : pU.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: vU.g,
        oldIntelDriver: UU => wU((() => (0, bU.g)(UU))),
        intelGen9: UU => wU((() => (0, bU.s)(UU))),
        storeIntelGen9Verdict: UU => {
          LU.g.setItem(bU.I, UU)
        },
        gpuClassWebGlArm: TU,
        storeGpuClassVerdict: UU => {
          LU.g.setItem(bU.H, UU)
        },
        gpuClassOnWebGl: UU => (0, qU.c)(UU),
        webGlDefaultFamily: UU => {
          var uU;
          const FU = (0, gU.f)(UU.vendor, UU.architecture);
          return function(UU, uU) {
            return RU.has(uU) || "chrome_os" === UU && fU.has(uU)
          }(null !== (uU = (0, WU.pageOperatingSystem)()) && void 0 !== uU ? uU : "other", FU)
        },
        storeWebGlDefaultFamilyVerdict: UU => {
          LU.g.setItem(bU.P, UU)
        },
        override: () => mU(),
        claimed: () => {
          const UU = YU((0, NU.m)());
          return "webgpu" === UU && (0, CU.e)() ? null : UU
        },
        webGpuSetting: () => {
          if ((0, CU.e)()) return null;
          const UU = LU.g.getItem(tU.sc);
          return "boolean" === typeof UU ? UU : null
        },
        heldBack: () => qU.f,
        storeHoldbackSpared: UU => {
          LU.g.setItem(bU.C, UU)
        },
        intelGen9OnWebGl: () => qU.g,
        Zx: () => wU((() => (0, oU.i)(WU.featureFlags.settings.canUseShaderPacks))),
        windows: () => wU((() => "windows" === (0, WU.getOperatingSystem)())),
        defaultCompatibility: cU.c
      }
    }

    function mU() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, nU.q)("render") && "webgl1" === (0, nU.m)("renderer")) return "webgl1";
      const uU = [() => new URLSearchParams(window.location.search).get(AU.e), () => LU.g.getItem(AU.g), () => {
        const uU = localStorage.getItem(SU);
        return null !== uU && UU && localStorage.removeItem(SU), "1" === uU ? "webgl2" : null
      }];
      for (const FU of uU) {
        let UU = null;
        try {
          UU = YU(FU())
        } catch {}
        if (null !== UU) return UU
      }
      return null
    }

    function wU(UU) {
      try {
        return UU()
      } catch {
        return !1
      }
    }

    function YU(UU) {
      return "lite" === UU ? "webgpu" : "webgl2" === UU || "babylon" === UU ? "webgl" : null
    }

    function VU(UU) {
      return "none" === UU || "compatibility_mode" === UU
    }
    async function DU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HU();
      const uU = await async function(UU) {
        const uU = uu(UU),
          {
            source: FU
          } = uU,
          tU = !uU.asked,
          aU = "gpu" in uU && uU.heldBack,
          pU = function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return aU && !VU(UU) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: FU
            } : {
              reason: UU,
              adapter: uU,
              source: FU
            }
          };
        if (!("gpu" in uU)) return pU(uU.refused);
        let nU;
        try {
          nU = await (0, hU.h)((0, sU.n)(uU.gpu, {
            compatibility: Uu(UU, uU)
          }), hu, `requestAdapter didn't settle in ${hu/1e3} s`)
        } catch {
          return pU("adapter_error")
        }
        if ("string" === typeof nU) return pU(nU);
        const {
          adapter: NU,
          compatibility: dU
        } = nU, AU = (0, sU.c)(NU);
        if ((0, sU.h)(NU)) return pU("software_adapter", AU);
        const oU = UU.windows() && function(UU) {
          return XU.has((0, gU.f)(UU.vendor, UU.architecture))
        }(AU);
        if (UU.storeHoldbackSpared(oU), aU && !oU) return pU("webgl_holdback");
        const WU = UU.intelGen9(NU);
        UU.storeIntelGen9Verdict(WU);
        const KU = WU ? null : UU.gpuClassWebGlArm(NU);
        UU.storeGpuClassVerdict(null !== KU && void 0 !== KU && KU);
        const xU = UU.webGlDefaultFamily(AU);
        if (UU.storeWebGlDefaultFamilyVerdict(xU), tU && UU.oldIntelDriver(NU)) return pU("old_intel_driver", AU);
        if ("default" === FU && WU && UU.intelGen9OnWebGl()) return pU("intel_gen9", AU);
        if ("default" === FU && null !== KU && UU.gpuClassOnWebGl(KU)) return pU("gpu_class_webgl", AU);
        if ("default" === FU && xU) return pU("gpu_wasm_arm", AU);
        return pU(dU ? "compatibility_mode" : "none", AU)
      }(UU);
      if (VU(uU.reason)) return {
        backend: "webgpu",
        ...uU
      };
      const FU = "webgl1" === UU.override(),
        tU = "not_requested" === uU.reason && ("override" === uU.source || "claim" === uU.source),
        aU = !FU && !tU && UU.webgl1First();
      if (!FU && !aU && UU.webgl2()) return {
        backend: "webgl",
        ...uU
      };
      const pU = UU.webgl1();
      return 0 === pU.length ? {
        backend: "webgl1",
        ...uU
      } : aU && UU.webgl2() ? {
        backend: "webgl",
        ...uU
      } : {
        missing: pU
      }
    }

    function Uu(UU, uU) {
      let {
        source: FU,
        asked: tU
      } = uU;
      return tU || "default" === FU ? (0, cU.g)(tU, UU.defaultCompatibility) : void 0
    }

    function uu(UU) {
      const uU = UU.override(),
        FU = UU.webGpuSetting(),
        tU = null === uU && !0 !== FU && UU.Zx(),
        aU = null !== uU || null !== FU || tU ? null : UU.claimed(),
        gU = null !== uU ? "override" : !0 === FU ? "setting" : tU ? "pack" : !1 === FU ? "setting" : null !== aU ? "claim" : "default",
        pU = function(UU) {
          return "override" === UU || "setting" === UU
        }(gU);
      if ("webgl" === uU || "webgl1" === uU || "webgl" === aU || "setting" === gU && !1 === FU) return {
        source: gU,
        asked: pU,
        refused: "not_requested"
      };
      if (!UU.gpu) return {
        source: gU,
        asked: pU,
        refused: "no_webgpu_api"
      };
      const nU = "default" === gU && UU.heldBack();
      if (nU && !UU.windows()) return {
        source: gU,
        asked: pU,
        refused: "webgl_holdback"
      };
      const NU = pU ? null : UU.offAfterLoss("pack" === gU) ? "off_after_loss" : UU.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== NU ? {
        source: gU,
        asked: pU,
        refused: nU ? "webgl_holdback" : NU
      } : {
        source: gU,
        asked: pU,
        heldBack: nU,
        gpu: UU.gpu
      }
    }

    function Fu() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...HU(),
          override: () => mU(!1)
        },
        uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU.isWebKit,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BU;
      try {
        if (!uU()) return !1;
        const tU = uu(UU);
        if (!("gpu" in tU) || tU.heldBack) return !1;
        const aU = "default" === tU.source ? OU(FU(), "apple", KU.siteUsed) : null;
        return null === aU || !UU.gpuClassOnWebGl(aU)
      } catch (tU) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", tU), !1
      }
    }
    let tu = !1;
    async function au(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HU();
      if (null === UU) return null;
      const FU = await DU(uU);
      return tu = !("missing" in FU) && "webgpu" === FU.backend && "claim" === FU.source, "missing" in FU ? FU : {
        ...FU,
        load: UU[FU.backend]
      }
    }
    async function gu(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HU().gpu,
        tU = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== UU.backend) return !1;
      const aU = xu(UU, uU, "indirectDraws", "off", "on");
      if (null !== aU) return aU;
      if (null !== UU.adapter && (0, bU.t)(UU.adapter, tU)) return !0;
      if (null === FU) return !1;
      try {
        var gU;
        const UU = await (0, hU.h)(FU.requestAdapter({
          powerPreference: "low-power"
        }).then((async UU => (null !== UU && await (0, sU.g)(UU), UU))), hu, `the low-power requestAdapter didn't settle in ${hu/1e3} s`);
        return (0, bU.t)(null !== (gU = null === UU || void 0 === UU ? void 0 : UU.info) && void 0 !== gU ? gU : {}, tU)
      } catch (pU) {
        return pU instanceof hU.c
      }
    }

    function pu(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, WU.pageOperatingSystem)();
      if ("webgpu" !== UU.backend) return !1;
      const aU = xu(UU, uU, "terrainFetch", "texture", "storage");
      return null !== aU ? aU : null !== UU.adapter && ((0, bU.q)(UU.adapter, FU) || (0, bU.m)(UU.adapter, tU))
    }

    function nu(UU, uU) {
      if ("webgpu" !== UU.backend) return !1;
      const FU = xu(UU, uU, "skyOrder", "early", "last");
      return null !== FU ? FU : null !== UU.adapter && (0, gU.f)(UU.adapter.vendor, UU.adapter.architecture) === MU
    }

    function Nu(UU, uU) {
      if ("webgpu" !== UU.backend) return !1;
      const FU = xu(UU, uU, "uploadCopies", "off", "on");
      return null !== FU ? FU : null !== UU.adapter && "powervr_rogue" === (0, gU.f)(UU.adapter.vendor, UU.adapter.architecture)
    }

    function du(UU, uU, FU) {
      if ("webgpu" !== UU.backend) return !1;
      const tU = xu(UU, uU, "sceneDepth", "off", "on");
      return null !== tU ? tU : null !== UU.adapter && (0, bU.r)(UU.adapter, FU)
    }

    function Au(UU, uU) {
      return "webgl" === UU.backend ? xu(UU, uU, "instancedTerrain", "1", "0") : null
    }

    function ou(UU, uU) {
      return "webgl" === UU.backend ? xu(UU, uU, "lifeformFold", "1", "0") : null
    }

    function Wu(UU, uU) {
      return "webgpu" !== UU.backend || uU && (null === UU.adapter || !(0, eU.Q)(UU.adapter))
    }

    function Ku(UU, uU, FU, tU) {
      const aU = new URLSearchParams(uU).get(FU),
        gU = null !== aU && void 0 !== aU ? aU : null === UU ? null : (0, NU.f)(FU);
      return null !== gU && tU(gU) ? (tu ||= null === aU && "webgpu" === (null === UU || void 0 === UU ? void 0 : UU.backend), gU) : null
    }

    function xu(UU, uU, FU, tU, aU) {
      const gU = Ku(UU, uU, FU, (UU => UU === tU || UU === aU));
      return null === gU ? null : gU === tU
    }

    function Lu(UU) {
      return null !== UU && "missing" in UU
    }

    function eu(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Cu(),
        FU = arguments.length > 2 ? arguments[2] : void 0;
      return uU ? function(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.d,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const tU = "start_failed" === UU || "pipeline_failed" === UU,
            aU = (0, JU.f)(UU, FU),
            gU = uU.turnOffWebGpuAfterDeviceLoss(tU ? "visible" : (0, eU.o)((0, xU.e)()), tU, aU);
          return tu && (0, NU.y)("webgpuLoss"), uU.isWebGpuOffAfterLoss() && "webgpu" === YU(LU.g.getItem(AU.g)) && LU.g.removeItem(AU.g), (0, nU.q)("webgpuloss") && (0, dU.c)((uU => {
            var FU;
            uU.noteWebGpuLoss("wasm", gU ? UU : `${UU}, which storage didn't keep`, null !== (FU = aU.message) && void 0 !== FU ? FU : null)
          })), gU
        } catch {
          return !1
        }
      }(UU, pU.d, FU) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const bu = "framePacing";

    function qu(UU, uU) {
      const FU = Ku("webgpu" === (null === uU || void 0 === uU ? void 0 : uU.backend) ? uU : null, UU, bu, (UU => /^\d{1,9}$/.test(UU)));
      return null === FU ? void 0 : Number(FU)
    }

    function Cu() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === YU(new URLSearchParams(UU).get(AU.e))
      } catch {
        return !1
      }
    }

    function vu(UU) {
      return !!iu(UU) || UU instanceof Error && !(UU instanceof WebAssembly.RuntimeError) && UU.message.startsWith(`${GU.q.RenderSurfaceUnusable}:`)
    }

    function iu(UU) {
      const {
        name: uU,
        message: FU
      } = null !== UU && void 0 !== UU ? UU : {};
      return "InvalidStateError" === uU && "string" === typeof FU && FU.startsWith("GPUDevice.")
    }

    function su(UU) {
      const uU = UU;
      return "function" === typeof uU.LpU && "function" === typeof uU.qpU ? uU : null
    }

    function Gu(UU) {
      return "function" === typeof UU.Pb ? UU : null
    }
    const Pu = "openRenderer";
    const hu = 5e3,
      Eu = 15e3;

    function yu(UU, uU, FU, tU, aU, gU) {
      return (0, hU.h)(function(UU, uU, FU, tU, aU, gU) {
        const pU = (0, EU.f)(UU, uU, (() => UU.Pb(FU, tU, aU, gU.indirectHangs, gU.storagePullBreaks, gU.splitPassBreaks, gU.earlySky, gU.instancedTerrain, gU.cellLight, gU.framesAhead, gU.webGpuRestores, gU.bufferCopiesCrash, gU.khrWarmLinks, gU.heldFrames, gU.lifeformFold))),
          {
            firstVertex: nU
          } = gU;
        return void 0 === nU ? pU : pU.then((UU => ((0, yU.d)(FU, nU), UU)))
      }(UU, uU, FU, tU, aU, gU), Eu, `${GU.q.RenderSurfaceUnusable}: the renderer didn't open in ${Eu/1e3} s`, zu)
    }
    async function cu(UU, uU, FU, tU, aU, gU) {
      if ("function" !== typeof UU.knU) throw new Error("this core has no set_renderer");
      const pU = await yu(uU, Pu, FU, aU, tU, gU);
      try {
        UU.knU(pU)
      } catch (nU) {
        throw zu(pU), nU
      }
    }

    function zu(UU) {
      try {
        UU.free()
      } catch {}
    }
  },
  39440: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    const tU = {
      destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
      destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
      destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
      destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
      destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
      destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
      destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
      destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
      destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
      destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
    }
  },
  39321: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU,
      f: () => LU,
      j: () => WU,
      m: () => oU
    });
    const tU = 2e3,
      aU = "unavailable";
    let gU = () => Promise.resolve().then((() => FU(2206))),
      pU = null,
      nU = null,
      NU = dU();

    function dU() {
      let UU = () => {};
      return {
        promise: new Promise((uU => {
          UU = () => {
            uU(null)
          }
        })),
        resolve: UU
      }
    }

    function AU() {
      if (null === pU) {
        const UU = gU();
        pU = UU, UU.then((uU => {
          pU === UU && (nU = uU)
        }), (() => {
          pU === UU && (pU = null)
        }))
      }
      return pU
    }

    function oU() {
      AU().catch((() => {}))
    }

    function WU() {
      NU.resolve()
    }

    function KU(UU, uU, FU, tU) {
      if (null === UU) return {
        errorKind: uU,
        fingerprint: aU,
        dedupe: `${uU}|${tU}`
      };
      const {
        fingerprint: gU
      } = UU.clientErrorKey(uU, FU, tU);
      return {
        errorKind: uU,
        fingerprint: gU,
        dedupe: gU
      }
    }

    function xU(UU, uU, FU, tU) {
      return null === nU ? tU ? (oU(), KU(null, UU, uU, FU)) : null : KU(nU, UU, uU, FU)
    }
    async function LU(UU, uU, FU) {
      let aU;
      const gU = new Promise((UU => {
        aU = setTimeout((() => {
          UU(null)
        }), tU)
      }));
      try {
        return KU(await Promise.race([AU(), gU, NU.promise]), UU, uU, FU)
      } catch {
        return KU(null, UU, uU, FU)
      } finally {
        clearTimeout(aU)
      }
    }
  },
  39312: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BUILT_IN_ANIMATIONS_SITE: () => uu,
      CAMERA_DIRECTOR_SITE: () => nu,
      CORE_ERRORS_SITE: () => lU,
      EVENT_OVERFLOW_SITE: () => Uu,
      FIRST_VIEW_SITE: () => au,
      GraphicsLostError: () => gF,
      JOIN_SITE: () => TU,
      LEAVE_SITE: () => HU,
      MAIN_THREAD_SITE: () => gu,
      MODEL_FEED_SITE: () => mU,
      MODEL_POOL_SITE: () => wU,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Au,
      NON_FATAL_REPORTS_PER_SESSION: () => zu,
      PREVIEW_ANIMATIONS_SITE: () => DU,
      RENDER_RELOAD_SITE: () => VU,
      REQUEST_DEVICE_SITE: () => pu,
      TEXTURE_NAMES_SITE: () => YU,
      TEXTURE_PACK_FEED_SITE: () => Fu,
      TEXTURE_PACK_SWAP_SITE: () => tu,
      TurnstilePageError: () => eF,
      WASM_LOAD_SITE: () => OU,
      countRenderLost: () => DF,
      crashError: () => ru,
      crashReportsSettled: () => Tu,
      deviceLossFields: () => Vu,
      deviceLossWords: () => mF,
      flushCrashReports: () => lu,
      joinFailureCode: () => bF,
      loadRecoveryCode: () => AF,
      lokiTransport: () => Ku,
      modelFailureCode: () => PF,
      readTrap: () => uF,
      renderLoss: () => VF,
      renderReloadMessage: () => wF,
      reportCameraDirectorFault: () => lF,
      reportCoreErrors: () => wu,
      reportCrash: () => Iu,
      reportDataLoadFailure: () => pt,
      reportDisconnect: () => sF,
      reportDroppedRequiredLimits: () => WF,
      reportEventOverflow: () => SF,
      reportFirstViewNoTerrain: () => BF,
      reportFirstViewUnshown: () => MF,
      reportLightFault: () => QF,
      reportLoadRecovery: () => oF,
      reportLoadReload: () => xF,
      reportMainStall: () => XF,
      reportMemoryShed: () => IF,
      reportModelFailure: () => hF,
      reportModelPoolFailure: () => EF,
      reportModelsModuleRetry: () => yF,
      reportNoBackendRetry: () => NF,
      reportPageJoinFailure: () => CF,
      reportReconnectGaveUp: () => GF,
      reportRenderRecovery: () => Xu,
      reportRenderReload: () => Ft,
      reportReplayFault: () => fF,
      reportStaleBuildReload: () => Nt,
      reportStoppedCore: () => tF,
      reportTerrainTextureFailure: () => tt,
      reportTexturePackFeedLoadFailure: () => zF,
      reportTexturePackKeptOut: () => JF,
      reportUnstreamedCoreLoad: () => LF,
      reportUnusedSeat: () => iF,
      reportWorkerLost: () => ZF,
      reportWorkerStartTimeout: () => RF,
      reportWorldgenGaveUp: () => rF,
      reportWorldgenLoadFailure: () => cF,
      reportWorldgenWorkerLost: () => jF,
      resetCrashReports: () => Hu,
      setCrashAdPreload: () => su,
      setCrashBackend: () => iu,
      setCrashScreen: () => qu,
      setCrashTransport: () => eu,
      showCrash: () => FF,
      showJoinFailure: () => qF,
      showUnsupported: () => pF,
      unknownSkyWords: () => mu,
      unsupportedCrashScreen: () => nF,
      warmCrashCounts: () => Bu
    });
    var tU = FU(1299),
      aU = FU(1663),
      gU = FU(202),
      pU = FU(1646),
      nU = FU(1583),
      NU = FU(2218),
      dU = FU(292),
      AU = FU(2212),
      oU = FU(5764),
      WU = FU(39321),
      KU = FU(6432),
      xU = FU(39323),
      LU = FU(36554),
      eU = FU(2922),
      bU = FU(36549),
      qU = FU(5902),
      CU = FU(147),
      vU = FU(139),
      iU = FU(2930),
      sU = FU(8166),
      GU = FU(888),
      PU = FU(39340),
      hU = FU(39367),
      EU = FU(39375),
      yU = FU(39383),
      cU = FU(39388),
      zU = FU(39301),
      JU = FU(2863),
      SU = FU(2869),
      ZU = FU(39417),
      jU = FU(39371),
      QU = FU(39437),
      rU = FU(39446),
      IU = FU(755),
      kU = FU(5226),
      BU = FU(39012),
      MU = FU(39269),
      XU = FU(39028),
      RU = FU(39453);
    const fU = "[bloxd-wasm-client]",
      lU = "coreErrors",
      OU = "wasmLoad",
      TU = "join",
      HU = "leave",
      mU = "modelFeed",
      wU = "modelWorkerPool",
      YU = "textureNames",
      VU = "renderReload",
      DU = "previewAnimations",
      Uu = "eventOverflow",
      uu = "builtInAnimations",
      Fu = "texturePackFeed",
      tu = "texturePackSwap",
      au = "firstView",
      gu = "mainThread",
      pu = "requestDevice",
      nu = "cameraDirector",
      Nu = 300,
      du = 64,
      Au = 8;
    let ou = 0;
    const Wu = new Set,
      Ku = (UU, uU) => {
        const FU = Gu[UU.kind],
          tU = {
            backend: Cu,
            adPreload: vu
          };
        if (null === FU) return void xu(UU, uU, tU, null);
        const aU = (0, WU.d)(FU, UU.message, UU.code, UU.fatal);
        null === aU ? fu("Loki", (async () => {
          xu(UU, uU, tU, await (0, WU.f)(FU, UU.message, UU.code))
        })) : xu(UU, uU, tU, aU)
      };

    function xu(UU, uU, FU, tU) {
      let {
        backend: aU,
        adPreload: gU
      } = FU;
      const {
        kind: pU,
        code: NU,
        site: dU,
        fatal: oU,
        details: WU
      } = UU;
      if (!oU)
        if (null === tU || (0, AU.b)(tU.errorKind) || Wu.has(tU.dedupe)) {
          if (ou >= Au) return;
          ou++
        } else Wu.add(tU.dedupe);
      const KU = {
        ...WU,
        kind: pU,
        code: NU,
        site: dU,
        fatal: String(oU),
        backend: aU
      };
      gU && (KU.adPreload = "true"), null !== tU && (KU.errorKind = tU.errorKind, KU.fingerprint = tU.fingerprint), uU instanceof Error && "string" === typeof uU.stack && (KU.causeStack = uU.stack.slice(0, 2e3)), (0, nU.OL)(ru(UU, uU), KU)
    }
    let Lu = Ku;

    function eu(UU) {
      const uU = Lu;
      return Lu = UU, uU
    }
    let bu = () => {};

    function qu(UU) {
      const uU = bu;
      return bu = UU, uU
    }
    let Cu = "unpicked",
      vu = !1;

    function iu(UU) {
      Cu = UU
    }

    function su(UU) {
      vu = UU
    }
    const Gu = {
        crash: "wasm_load",
        unsupported: "wasm_load",
        model: "wasm_load",
        join: "matchmake_failed",
        pageJoin: null,
        coreError: null,
        meshHeap: null,
        recovered: null,
        unstreamedLoad: null,
        modelLate: null,
        worldgenLoad: null,
        texturePackLoad: null,
        texturePackKeptOut: null,
        terrainTexture: null,
        previewAnimations: null,
        builtInAnimations: null,
        seat: null,
        noTerrain: null,
        viewUnshown: null,
        mainStall: null,
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load"
      },
      Pu = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      hu = new Set(["unstreamedLoad"]),
      Eu = new Set(["linkCensus", "linksReadAfterView"]);

    function yu(UU) {
      return Eu.has(UU) || hu.has(UU)
    }
    let cu = !1;
    const zu = 20,
      Ju = new Map;
    let Su = 0,
      Zu = 0;
    const ju = new Set,
      Qu = new Set;

    function ru(UU, uU) {
      const FU = Object.assign(new Error(`${UU.code}: ${UU.message}`), {
        name: "WasmClientCrash",
        cause: null !== uU && void 0 !== uU ? uU : void 0
      });
      return uU instanceof Error && uU.stack && (FU.stack = uU.stack), FU
    }

    function Iu(UU) {
      var uU, tU;
      const {
        kind: aU,
        code: gU,
        site: pU,
        fatal: nU,
        message: dU,
        error: AU
      } = UU, oU = !1 !== UU.toTransport && !hu.has(aU), WU = !nU && oU && !Eu.has(aU), KU = {
        kind: aU,
        code: gU,
        site: pU,
        fatal: nU,
        message: dU,
        details: null !== (uU = UU.details) && void 0 !== uU ? uU : {}
      }, xU = `${gU}@${pU}${void 0===UU.instance?"":`#${UU.instance}`}${nU?"!":""}`, LU = (null !== (tU = Ju.get(xU)) && void 0 !== tU ? tU : 0) + 1;
      if (Ju.set(xU, LU), 1 === LU && (yu(aU) || Ru((() => {
          const uU = UU.countAs;
          void 0 === uU || ju.has(uU.errorKind) ? (0, NU.k)(aU, gU, dU) : (0, NU.h)(uU.errorKind, uU.code, `${uU.error.name}: ${uU.error.message}`)
        }))), void 0 !== UU.countAs && 1 === LU && Mu(UU.countAs), LU > 1 ? 0 === (LU & LU - 1) && Ru((() => {
          console.warn(`${fU} ${gU} at ${pU} reported ${LU} times`)
        })) : WU && Su >= zu ? Ru((() => {
          console.warn(`${fU} ${aU} ${gU} at ${pU}: ${dU} (not sent: the session's ${zu} went)`, KU.details, null !== AU && void 0 !== AU ? AU : "")
        })) : (WU && Su++, function(UU, uU, tU, aU) {
          var gU, pU;
          const {
            kind: nU,
            code: dU,
            site: AU,
            fatal: oU,
            message: WU,
            details: KU
          } = UU;
          Ru((() => {
            (oU ? console.error : console.warn)(`${fU} ${nU} ${dU} at ${AU}: ${WU}`, KU, null !== uU && void 0 !== uU ? uU : "")
          }));
          const xU = Pu[nU],
            LU = null !== (gU = null !== (pU = Gu[nU]) && void 0 !== pU ? pU : xU) && void 0 !== gU ? gU : null;
          aU || null === LU || ku((async () => {
            const {
              reportCappedWasmFailure: uU,
              reportUncappedWasmFailure: tU,
              reportWasmFailure: aU
            } = await FU.e(236).then((() => FU(36544))), gU = Eu.has(nU) ? tU : void 0 === xU ? aU : uU, pU = function(UU) {
              let {
                kind: uU,
                site: FU,
                fatal: tU,
                details: aU
              } = UU;
              if ("crash" !== uU) return;
              return {
                ...aU,
                site: FU,
                fatal: String(tU)
              }
            }(UU), AU = () => {
              void 0 === pU ? gU(LU, WU, dU) : gU(LU, WU, dU, pU)
            };
            yu(nU) ? (0, NU.b)(AU) : AU()
          }));
          tU && Ru((() => {
            Lu(UU, uU)
          }))
        }(KU, AU, oU, void 0 !== UU.countAs)), nU) {
        var eU;
        const uU = null !== (eU = UU.screen) && void 0 !== eU ? eU : {
          text: (0, rU.d)(KU, !0),
          reload: !0,
          stillBlocked: null
        };
        Ru((() => {
          bu(uU)
        }))
      }
      return KU
    }

    function ku(UU) {
      fu("counts", (async () => {
        const {
          peekVisitSessionId: uU
        } = await Promise.resolve().then((() => FU(763)));
        null !== uU() && (await UU(), cu = !0)
      }))
    }

    function Bu() {
      Promise.all([Promise.resolve().then((() => FU(763))), FU.e(236).then((() => FU(36544)))]).catch((UU => {
        console.warn(`${fU} the counts' modules didn't load ahead`, UU)
      }))
    }

    function Mu(UU) {
      ju.has(UU.errorKind) || (ju.add(UU.errorKind), ku((async () => {
        const {
          reportClientError: uU
        } = await Promise.resolve().then((() => FU(2204)));
        uU(UU.errorKind, UU.error, UU.code, !0, void 0, UU.fields)
      })))
    }

    function Xu(UU, uU) {
      fu("render_lost", (async () => {
        const [{
          reportClientError: tU
        }, {
          CAPPED_COUNTS_VISIT_CAP: aU
        }] = await Promise.all([Promise.resolve().then((() => FU(2204))), FU.e(236).then((() => FU(36544)))]);
        tU("render_lost", uU, UU, !0, aU)
      }))
    }

    function Ru(UU) {
      try {
        UU()
      } catch (uU) {
        try {
          console.warn(`${fU} could not send a report`, uU)
        } catch {}
      }
    }

    function fu(UU, uU) {
      try {
        const FU = uU().catch((uU => {
          console.warn(`${fU} could not send the report to ${UU}`, uU)
        })).finally((() => {
          Qu.delete(FU)
        }));
        Qu.add(FU)
      } catch (FU) {
        console.warn(`${fU} could not send the report to ${UU}`, FU)
      }
    }
    async function lu(UU) {
      let uU;
      (0, WU.j)();
      const FU = new Promise((FU => {
        uU = setTimeout(FU, UU)
      }));
      await Promise.race([Ou(), FU]), clearTimeout(uU)
    }
    async function Ou() {
      if (await Promise.allSettled([...Qu]), cu) try {
        const {
          flushClientAnalyticsEvents: UU
        } = await Promise.resolve().then((() => FU(1843)));
        await UU()
      } catch (UU) {
        console.warn(`${fU} could not send the counts`, UU)
      }
    }
    async function Tu() {
      for (; Qu.size > 0;) await Promise.allSettled([...Qu])
    }

    function Hu() {
      Ju.clear(), Su = 0, cu = !1, ou = 0, Wu.clear(), Zu = 0, ju.clear(), (0, xU.t)()
    }

    function mu(UU) {
      const uU = "object" === typeof UU && null !== UU ? UU.type : UU;
      return "string" !== typeof uU ? "sky not named" : `sky ${JSON.stringify(Array.from(uU).slice(0,du).join(""))}`
    }

    function wu(UU, uU, FU, tU) {
      Zu += uU;
      for (const {
          code: nU,
          detail: NU
        }
        of UU) {
        var aU, gU, pU;
        const UU = (0, KU.fe)(nU),
          uU = (0, xU.h)(nU, NU),
          dU = uU ? "CORE-RenderLinkPending" : `CORE-${UU}`,
          AU = (0, xU.d)(nU, NU),
          oU = null === tU || void 0 === tU ? void 0 : tU(nU, NU),
          WU = void 0 !== (null === AU || void 0 === AU ? void 0 : AU.gpuDetails),
          eU = WU ? null === (aU = (0, vU.s)()) || void 0 === aU ? void 0 : aU.renderer : void 0,
          bU = WU ? ` ${(0,xU.n)()}` : "",
          qU = Array.from([eU && `gpu ${(0,LU.b)(eU)}`, oU].filter(Boolean).join("; ")).slice(0, Nu).join(""),
          CU = `core error ${UU}${null!==(gU=null===AU||void 0===AU?void 0:AU.words)&&void 0!==gU?gU:""}${bU}${qU?`: ${qU}`:""}`,
          iU = {
            errorCode: String(nU),
            detail: String(NU),
            droppedBefore: String(Zu),
            wasmBuild: FU.wasm,
            clientVersion: FU.client,
            ...null === AU || void 0 === AU ? void 0 : AU.gpuDetails,
            ...Vu(nU, NU)
          };
        null !== AU && (0, xU.p)(AU) ? Ru((() => {
          console.warn(`${fU} coreError ${dU}: ${CU} (not sent: the session's render warnings of its kind went)`, iU)
        })) : Yu(nU) ? Ru((() => {
          console.warn(`${fU} coreError ${dU}: ${CU} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, iU)
        })) : Iu({
          kind: uU ? "recovered" : UF(nU, NU),
          code: dU,
          site: lU,
          fatal: !1,
          message: CU,
          details: iU,
          instance: null !== (pU = null === AU || void 0 === AU ? void 0 : AU.instance) && void 0 !== pU ? pU : Du(nU, NU)
        })
      }
    }

    function Yu(UU) {
      if (UU !== KU.J.AudioUnknownSound && UU !== KU.J.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: uU,
        lobbyName: FU
      } = (0, pU.c)();
      return null !== uU && (!!(0, tU.g)(uU) || UU === KU.J.AudioUnknownSound && (0, aU.g)(uU, FU))
    }

    function Vu(UU, uU) {
      if (UU !== KU.J.RenderDeviceLost) return;
      const FU = uU >>> KU.P.LINKS_IN_FLIGHT_SHIFT & KU.P.LINKS_IN_FLIGHT_MAX,
        tU = uU >>> KU.P.OLDEST_LINK_SHIFT & KU.P.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(FU),
        oldestLinkMs: String(tU * KU.P.OLDEST_LINK_UNIT_MS)
      }
    }

    function Du(UU, uU) {
      return UU === KU.J.RenderDeviceLost && 0 !== (uU & KU.P.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function UF(UU, uU) {
      return UU === KU.J.JobsHeapGaveUp ? "meshHeap" : (0, xU.j)(UU, uU) ? "linksReadAfterView" : (0, xU.f)(UU, uU) ? "linkCensus" : "coreError"
    }

    function uF(UU) {
      return (0, BU.h)(UU instanceof MU.b ? UU.trap : UU, JU.E, JU.fb)
    }

    function FF(UU, uU, FU) {
      return aF(UU, uU, FU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function tF(UU, uU, FU) {
      return aF(UU, uU, FU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function aF(UU, uU, FU, tU, aU) {
      let {
        memoryDetails: gU = {},
        memoryStep: pU
      } = tU;
      const {
        code: nU,
        details: NU,
        message: dU
      } = (0, PU.I)(UU, uU), AU = [];
      Object.assign(NU, (0, XU.g)(UU.error)), null !== FU && (NU.trapKind = FU.kind, null !== FU.panic && (NU.panic = (0, BU.g)(FU.panic)), FU.refusedBytes > 0 && (NU.refusedAllocation = String(FU.refusedBytes)), AU.push((0, BU.k)(FU.kind, FU.refusedBytes))), void 0 !== pU && AU.push(`memory=${pU}`);
      const oU = UU.error instanceof gF;
      return oU && (0, IU.F)(), Iu({
        kind: "crash",
        code: nU,
        site: UU.site,
        fatal: aU,
        message: [...AU, dU].join("; "),
        details: {
          ...NU,
          ...gU,
          ...void 0 === pU ? {} : {
            memoryStep: pU
          }
        },
        error: UU.error,
        screen: oU ? nF("graphicsLost") : void 0
      })
    }
    class gF extends Error {}

    function pF(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== UU && (0, IU.F)(), Iu({
        kind: "unsupported",
        code: uU,
        site: OU,
        fatal: !0,
        message: FU,
        details: {
          ...tU,
          cause: UU,
          status: uU
        },
        screen: nF(UU)
      })
    }

    function nF(UU) {
      const uU = (0, gU.v)(CU.siteUsed),
        FU = (0, rU.t)(UU, uU),
        tU = "noContext" === UU || "graphicsLost" === UU ? (0, rU.k)(UU, uU) : null;
      return {
        text: FU,
        reload: "general:tryAgain" === FU.confirm,
        stillBlocked: tU
      }
    }

    function NF(UU, uU, FU) {
      return Iu({
        kind: "recovered",
        code: "reprobed" === UU ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: OU,
        fatal: !1,
        message: FU,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: uU,
          step: UU
        }
      })
    }
    const dF = 9;

    function AF(UU) {
      const uU = "recovered" === UU.outcome ? "recovered" : "gave_up",
        FU = "load" === UU.step ? `wasm_load_${uU}${UU.oom?"_oom":""}` : `no_context_${uU}`;
      return "recovered" === UU.outcome ? `${FU}_t${Math.min(UU.tries,dF)}` : "load" === UU.step ? `${FU}_${UU.stage}` : FU
    }

    function oF(UU) {
      const {
        step: uU,
        outcome: FU,
        tries: tU,
        detail: aU,
        details: gU = {}
      } = UU, pU = "load" === UU.step ? {
        stage: UU.stage,
        ...UU.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Iu({
        kind: "recovered",
        code: AF(UU),
        site: OU,
        fatal: !1,
        message: aU,
        details: {
          ...gU,
          step: uU,
          outcome: FU,
          tries: String(tU),
          ...pU
        }
      })
    }

    function WF(UU) {
      return Iu({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: pu,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: UU.join(",")
        }
      })
    }
    const KF = "reload=wasm";

    function xF(UU, uU, FU) {
      return Iu({
        kind: "unsupported",
        code: uU,
        site: OU,
        fatal: !1,
        message: [KF, FU].join("; "),
        details: {
          cause: UU,
          status: uU,
          fallback: "wasmReload"
        }
      })
    }

    function LF() {
      const {
        code: UU,
        message: uU
      } = kU.b;
      return Iu({
        kind: "unstreamedLoad",
        code: UU,
        site: OU,
        fatal: !1,
        message: uU
      })
    }
    class eF extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function bF(UU) {
      return UU instanceof yU.n ? 0 === UU.code ? "JOIN-matchmake" : `JOIN-${UU.code}` : UU instanceof yU.e ? 0 === UU.code ? `JOIN-${UU.stage}` : `JOIN-${UU.stage}-${UU.code}` : UU instanceof EU.d ? "JOIN-gameCode" : UU instanceof eF ? "JOIN-turnstilePage" : UU instanceof yU.y ? "JOIN-trafficCheck" : UU instanceof sU.h ? "JOIN-timeout" : "JOIN-network"
    }

    function qF(UU, uU) {
      const FU = (0, XU.m)(UU),
        tU = {
          wasmBuild: uU.wasm,
          clientVersion: uU.client
        },
        aU = UU instanceof eF ? {
          text: (0, rU.n)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        gU = (0, cU.g)(UU),
        pU = "expected" !== gU;
      return Iu({
        kind: "join",
        code: bF(UU),
        site: TU,
        fatal: !0,
        message: FU,
        details: tU,
        error: UU,
        screen: aU,
        toTransport: pU,
        instance: gU
      })
    }

    function CF(UU, uU, FU) {
      var tU;
      const aU = (0, cU.g)(UU),
        gU = {
          cause: (UU instanceof yU.e || UU instanceof yU.n) && null !== (tU = UU.serverText) && void 0 !== tU ? tU : "",
          sinceJoinStart: (0, iU.d)(FU.sinceJoinStartMs),
          game: FU.game,
          ...(0, iU.k)(),
          wasmBuild: uU.wasm,
          clientVersion: uU.client
        };
      return Iu({
        kind: "pageJoin",
        code: bF(UU),
        site: TU,
        fatal: !1,
        message: (0, XU.m)(UU),
        details: gU,
        error: UU,
        toTransport: "unrecognised" === aU,
        instance: aU
      })
    }
    const vF = {
      renewed: {
        code: "CORE-seatRenewed",
        message: "the early seat outlasted the room's hold, so the join reserved another"
      },
      lost: {
        code: "CORE-seatAbandoned",
        message: "the early seat's request failed before the join, so the join reserved another"
      },
      rematched: {
        code: "CORE-seatAbandoned",
        message: "the early seat was for a place matchmaking replaced"
      },
      abandoned: {
        code: "CORE-seatAbandoned",
        message: "the early seat was abandoned by a leave or a failed boot or join"
      }
    };

    function iF(UU, uU) {
      let {
        unused: FU,
        answered: tU,
        ZH: aU
      } = UU;
      const {
        code: gU,
        message: pU
      } = vF[FU], nU = {
        unused: FU,
        answered: String(tU),
        ZH: String(aU),
        wasmBuild: uU.wasm,
        clientVersion: uU.client
      };
      return Iu({
        kind: "seat",
        code: gU,
        site: TU,
        fatal: !1,
        message: pU,
        details: nU
      })
    }

    function sF(UU, uU, FU) {
      var tU;
      let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (tU = UU.name) && void 0 !== tU ? tU : String(UU.code);
      const gU = {
          closeCode: String(UU.code),
          recognised: String(null !== UU.name),
          closeReason: FU.closeReason,
          sinceJoined: (0, iU.d)(FU.sinceJoinedMs),
          game: FU.game,
          ...(0, iU.k)(),
          wasmBuild: uU.wasm,
          clientVersion: uU.client
        },
        pU = null === UU.name && !(0, iU.f)(UU.code);
      return Iu({
        kind: "disconnect",
        code: aU,
        site: HU,
        fatal: !1,
        message: "Left room",
        details: gU,
        toTransport: pU
      })
    }

    function GF(UU, uU) {
      const FU = {
        ...(0, eU.s)(UU),
        wasmBuild: uU.wasm,
        clientVersion: uU.client
      };
      return Iu({
        kind: "disconnect",
        code: `reconnect-${UU.reason}`,
        site: TU,
        fatal: !1,
        message: "Reconnect failed",
        details: FU
      })
    }

    function PF(UU) {
      return UU.error instanceof SU.e ? `MODEL-${UU.error.status}` : UU.error instanceof ZU.i ? "MODEL-ring" : "MODEL-network"
    }

    function hF(UU, uU) {
      const FU = PF(UU),
        tU = `model file ${UU.file} ${UU.startup?"(startup) ":""}could not load`,
        aU = {
          file: String(UU.file),
          url: UU.url,
          wasmBuild: uU.wasm,
          clientVersion: uU.client
        };
      return Iu({
        kind: UU.startup ? "model" : "modelLate",
        code: FU,
        site: mU,
        fatal: UU.startup,
        message: tU,
        details: aU,
        error: UU.error
      })
    }

    function EF(UU, uU) {
      const FU = {
        wasmBuild: uU.wasm,
        clientVersion: uU.client
      };
      return Iu({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: wU,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: FU,
        error: UU
      })
    }

    function yF(UU, uU, FU) {
      const tU = {
        delayMs: String(uU),
        wasmBuild: FU.wasm,
        clientVersion: FU.client
      };
      UU instanceof SU.e && (tU.status = String(UU.status));
      return Iu({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: wU,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: tU,
        error: UU
      })
    }

    function cF(UU, uU) {
      const FU = {
        wasmBuild: uU.wasm,
        clientVersion: uU.client
      };
      return Iu({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: PU.E,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: FU,
        error: UU
      })
    }

    function zF(UU, uU) {
      const FU = {
        wasmBuild: uU.wasm,
        clientVersion: uU.client
      };
      return Iu({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Fu,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: FU,
        error: UU
      })
    }

    function JF(UU, uU, FU, tU) {
      const aU = {
        wasmBuild: tU.wasm,
        clientVersion: tU.client
      };
      return Iu({
        kind: "texturePackKeptOut",
        code: (0, oU.f)("wasm", UU, uU),
        site: tu,
        fatal: !1,
        message: uU.detail,
        details: aU,
        error: FU
      })
    }

    function SF(UU, uU) {
      const {
        frames: FU,
        acks: tU,
        mask: aU,
        outcome: gU
      } = UU, pU = {
        frames: String(FU),
        acks: String(tU),
        mask: String(aU),
        outcome: null !== gU && void 0 !== gU ? gU : "resynced",
        wasmBuild: uU.wasm,
        clientVersion: uU.client
      };
      return Iu({
        kind: "recovered",
        code: "rejoined" === gU ? "CORE-eventOverflowRejoin" : "failed" === gU ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Uu,
        fatal: !1,
        message: `the event buffer refused records in ${FU} frames`,
        details: pU
      })
    }

    function ZF(UU, uU, FU) {
      return Iu({
        kind: "recovered",
        code: "CORE-workerLost",
        site: UU,
        fatal: !1,
        message: `a ${UU} worker was lost`,
        details: {
          reason: uU,
          wasmBuild: FU.wasm,
          clientVersion: FU.client
        }
      })
    }

    function jF(UU, uU, FU, tU) {
      const aU = {
          reason: UU,
          pageBuild: tU.build,
          pageAgeMin: String(Math.floor(tU.ageMs / 6e4)),
          wasmBuild: FU.wasm,
          clientVersion: FU.client
        },
        gU = uU ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Iu({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: PU.E,
        fatal: !1,
        message: gU,
        details: aU
      })
    }

    function QF(UU, uU, FU) {
      const tU = {
        wasmBuild: FU.wasm,
        clientVersion: FU.client
      };
      return Iu({
        kind: "recovered",
        code: UU,
        site: PU.p,
        fatal: !1,
        message: uU,
        details: tU
      })
    }

    function rF(UU, uU) {
      const FU = {
        lastReason: UU,
        wasmBuild: uU.wasm,
        clientVersion: uU.client
      };
      return Iu({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: PU.E,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: FU
      })
    }

    function IF(UU, uU, FU) {
      return Iu({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: PU.o,
        fatal: !1,
        message: `${(0,zU.C)(UU)}: the session shed load`,
        details: {
          cause: UU,
          ...uU,
          wasmBuild: FU.wasm,
          clientVersion: FU.client
        }
      })
    }

    function kF(UU, uU, FU, tU) {
      var aU, gU;
      return {
        game: UU,
        cause: uU,
        census: null === FU ? "none" : JSON.stringify(FU),
        gpu: null !== (aU = null === (gU = (0, vU.s)()) || void 0 === gU ? void 0 : gU.renderer) && void 0 !== aU ? aU : "",
        browser: (0, xU.n)(),
        wasmBuild: tU.wasm,
        clientVersion: tU.client
      }
    }

    function BF(UU, uU, FU, tU) {
      const aU = (0, xU.o)(),
        gU = {
          ...kF(UU, uU, FU, tU),
          renderWarned: String(aU)
        },
        pU = `first view drew no whole terrain in ${jU.e/1e3} s, ${uU}${aU?", render warned":""}`;
      return Iu({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: au,
        fatal: !1,
        message: pU,
        details: gU
      })
    }

    function MF(UU, uU, FU, tU, aU) {
      const gU = {
          ...kF(UU, FU.cause, tU, aU),
          waitedMs: String(Math.round(uU.waitedMs)),
          visibleMs: String(Math.round(uU.visibleMs)),
          drawnMs: String(Math.round(uU.drawnMs)),
          frames: String(uU.frames),
          renderPending: String(FU.renderPending),
          viewWait: null === FU.wait ? "none" : FU.wait.slice(0, 6).join(",")
        },
        pU = (0, hU.g)(uU, FU);
      return Iu({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: au,
        fatal: !1,
        message: pU,
        details: gU
      })
    }

    function XF(UU, uU, FU, tU, aU) {
      const gU = (0, bU.f)(),
        pU = (0, bU.b)(UU, uU, FU, tU, gU),
        nU = {
          gpuModel: gU,
          wasmBuild: aU.wasm,
          clientVersion: aU.client
        };
      return Iu({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: gu,
        fatal: !1,
        message: pU,
        details: nU
      })
    }

    function RF(UU, uU, FU) {
      return Iu({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: UU,
        fatal: !1,
        message: `a ${UU} worker did not start`,
        details: {
          waitedMs: String(Math.round(uU)),
          wasmBuild: FU.wasm,
          clientVersion: FU.client
        }
      })
    }

    function fF(UU, uU, FU) {
      return Iu({
        kind: "recovered",
        code: "CORE-replayFault",
        site: UU,
        fatal: !1,
        message: `the replay's ${UU} failed`,
        details: {
          wasmBuild: FU.wasm,
          clientVersion: FU.client
        },
        error: uU
      })
    }

    function lF(UU, uU) {
      const FU = {
          wasmBuild: uU.wasm,
          clientVersion: uU.client
        },
        tU = UU instanceof Error ? UU.message : String(UU);
      return Iu({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: nu,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: FU,
        instance: tU,
        error: UU
      })
    }
    const OF = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function TF(UU) {
      if (0 === UU) return "none";
      const uU = [60, 600, 3600].find((uU => UU < uU));
      return void 0 === uU ? "ge3600" : `lt${uU}`
    }

    function HF(UU, uU) {
      return null === UU ? "unbound" : (0, qU.e)(uU - UU)
    }

    function mF(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (UU & KU.P.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (UU & KU.P.LINKS_RUNNING) ? "links running" : "", `frames ${(0,LU.b)(TF(UU&KU.P.FRAMES))}`, `up ${(0,LU.b)(HF(uU,FU))}`].filter(Boolean).join(", ")
    }

    function wF(UU, uU, FU) {
      const tU = "lost" === uU && void 0 !== FU ? ` (${FU})` : "";
      return `the ${UU} ${OF[uU]}${tU}`
    }
    const YF = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function VF(UU, uU, FU, tU) {
      var aU;
      let {
        restoreLost: gU = !1,
        adapterRemembered: pU = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const NU = null === FU || void 0 === FU ? void 0 : FU.message,
        dU = "pipeline_failed" === uU ? uU : FU instanceof GU.c ? "timeout" : (0, qU.l)("frames_refused" === uU, "string" === typeof NU ? NU : ""),
        AU = null === tU.boundAtMs ? "unbound" : `up${(0,qU.d)(nU-tU.boundAtMs)}`,
        oU = null === tU.adapter ? "no adapter" : (0, qU.j)(tU.adapter),
        WU = `${!0===tU.indirectHangs?" ih":""}${!0===tU.restoresSkipped?" nr":""}${gU?" rl":""}${pU?" ar":""}`,
        KU = `${dU} ${(0,GU.f)()?"hidden":"visible"} ${AU}${WU} ${oU}`;
      if ("webgpu" !== UU || "lost" !== uU && "frames_refused" !== uU) return {
        detail: KU,
        count: void 0
      };
      return {
        detail: KU,
        count: {
          errorKind: "render_lost",
          error: new Error(KU),
          code: (0, qU.t)(dU, null !== (aU = tU.boundAtMs) && void 0 !== aU ? aU : nU, nU).code,
          fields: {
            renderBackend: RU.c.webgpu
          }
        }
      }
    }

    function DF(UU, uU, FU) {
      const {
        count: tU
      } = VF("webgpu", UU, uU, FU);
      void 0 !== tU && Mu(tU)
    }
    const Ut = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function ut(UU) {
      var uU;
      return null !== (uU = UU instanceof Error ? UU.reason : void 0) && void 0 !== uU ? uU : ""
    }

    function Ft(UU, uU, tU) {
      var aU, gU, pU, nU, NU;
      let {
        from: AU,
        cause: oU = "lost",
        restoreLost: WU = !1,
        adapterRemembered: KU = !1,
        error: eU,
        context: bU = YF,
        session: vU = Ut
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, iU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: sU,
        count: GU
      } = VF(UU, oU, eU, bU, {
        restoreLost: WU,
        adapterRemembered: KU
      }, iU), PU = {
        reloadFrom: null !== AU && void 0 !== AU ? AU : "",
        losses: String(uU),
        cause: oU,
        detail: sU,
        vendor: null !== (aU = null === (gU = bU.adapter) || void 0 === gU ? void 0 : gU.vendor) && void 0 !== aU ? aU : "",
        architecture: null !== (pU = null === (nU = bU.adapter) || void 0 === nU ? void 0 : nU.architecture) && void 0 !== pU ? pU : "",
        indirectHangs: String(bU.indirectHangs),
        restoresSkipped: String(bU.restoresSkipped),
        restoreLost: String(WU),
        adapterRemembered: String(KU),
        lossReason: ut(eU),
        samples: String(vU.samples),
        sunShadows: String(vU.sunShadows),
        renderDistance: String(vU.renderDistance),
        gpuFamily: null !== (NU = (0, dU.b)()) && void 0 !== NU ? NU : "",
        browser: (0, xU.n)(),
        siteUsed: CU.siteUsed,
        wasmBuild: tU.wasm,
        clientVersion: tU.client
      }, hU = "webgpu" !== UU && void 0 !== AU ? function(UU, uU, FU, tU) {
        return `: ${UU}, ${uU?"restore lost":"not restored"}, up ${(0,LU.b)(HF(FU,tU))}`
      }(AU, WU, bU.boundAtMs, iU) : "", EU = `${wF(UU,oU)}${hU}`, yU = Iu({
        kind: "recovered",
        code: "CORE-renderLost",
        site: VU,
        fatal: !1,
        message: EU,
        details: PU,
        error: eU,
        countAs: GU
      });
      return fu("ga", (async () => {
        const {
          logError: uU
        } = await Promise.resolve().then((() => FU(4753))), tU = `${qU.c["webgpu"===UU?"WebGPU":"WebGL2"]}\n Error: ${sU}`;
        uU("warning", tU), uU("error", tU)
      })), yU
    }

    function tt(UU, uU) {
      var FU, tU;
      const aU = null === UU.name ? "TEXTURE-sources" : null === UU.url ? "TEXTURE-nourl" : UU.error instanceof QU.c ? `TEXTURE-${UU.error.status}` : "TEXTURE-network",
        gU = null === UU.name ? "terrain textures could not load" : `terrain texture ${UU.name} could not load`,
        pU = {
          texture: null !== (FU = UU.name) && void 0 !== FU ? FU : "",
          url: null !== (tU = UU.url) && void 0 !== tU ? tU : "",
          wasmBuild: uU.wasm,
          clientVersion: uU.client
        };
      return Iu({
        kind: "terrainTexture",
        code: aU,
        site: PU.A,
        fatal: !1,
        message: gU,
        details: pU,
        error: UU.error
      })
    }
    const gt = {
      previewAnimations: {
        site: DU,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: uu,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function pt(UU, uU, FU, tU) {
      const {
        site: aU,
        prefix: gU,
        name: pU
      } = gt[UU], {
        stage: nU,
        error: NU
      } = FU;
      return Iu({
        kind: UU,
        code: "decode" === nU ? null === NU ? `${gU}-decode` : `${gU}-trap` : NU instanceof SU.e ? `${gU}-${NU.status}` : `${gU}-network`,
        site: aU,
        fatal: !1,
        message: "decode" === nU ? `${pU} did not decode` : `${pU} could not load`,
        details: {
          url: uU,
          wasmBuild: tU.wasm,
          clientVersion: tU.client
        },
        error: NU
      })
    }
    const nt = "staleBuild";

    function Nt(UU, uU, FU) {
      const tU = {
          failedSite: UU.site,
          url: UU.url,
          from: UU.from,
          sameBuild: String(UU.from === uU),
          reloadMs: String(Math.max(0, Date.now() - UU.at)),
          wasmBuild: FU.wasm,
          clientVersion: FU.client
        },
        aU = `reloaded into a newer build after ${UU.site} failed to load: ${UU.error}`;
      return Iu({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: nt,
        fatal: !1,
        message: aU,
        details: tU
      })
    }
  },
  39371: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU,
      e: () => aU,
      h: () => pU,
      j: () => NU
    });
    var tU = FU(6434);
    const aU = 3e4,
      gU = 900;

    function pU(UU, uU) {
      const FU = null === UU ? 0 : uU - UU;
      return FU <= gU ? FU : 0
    }
    class nU {
      constructor(UU) {
        this.bo = UU, this.waitedMs = 0, this.lastMs = null
      }
      frame(UU, uU) {
        return !!uU || (this.waitedMs += pU(this.lastMs, UU), this.lastMs = UU, !(this.waitedMs < aU) && (this.bo(), !0))
      }
    }

    function NU(UU, uU) {
      return 0 === (UU & tU.Z.ChunkRequested) ? "no_chunk_request" : 0 === (UU & tU.Z.ChunkStored) ? "chunk_not_stored" : 0 === (UU & tU.Z.MeshLanded) ? "not_meshed" : null === uU ? "no_frame_drawn" : 0 === uU.terrainParts ? "no_terrain_parts" : uU.terrainCompiling > 0 ? "terrain_compiling" : uU.terrainOpaque + uU.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39367: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU,
      d: () => pU,
      g: () => AU
    });
    var tU = FU(209),
      aU = FU(39371);
    const gU = ["view", "startup", "skipped"];

    function pU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
      return 0 === UU.clientWidth || 0 === UU.clientHeight || 0 === uU.width || 0 === uU.height
    }

    function nU(UU) {
      if (null === UU) return "none";
      const [uU, FU, tU, aU] = UU, gU = [
        ["link", uU],
        ["terrain", FU],
        ["ld", tU],
        ["other", aU]
      ];
      let pU = "none",
        nU = 0;
      for (const [NU, dU] of gU) dU > nU && (pU = NU, nU = dU);
      return pU
    }
    class NU {
      constructor(UU) {
        this.gap = UU, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(UU, uU) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = UU, uU || this.pageShown(UU))
      }
      pageShown(UU) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = UU, this.gap.restart(UU))
      }
      animationFrame(UU, uU, FU) {
        !this.open || null === this.visibleFromMs || UU <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === uU ? this.gap.paced() : "skipped" === uU ? this.undrawn.skipped++ : "none" === uU && this.undrawn[FU ? "startup" : "view"]++)
      }
      frame(UU) {
        this.open && (this.drawnMs += (0, aU.h)(this.lastFrameMs, UU), this.lastFrameMs = UU, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(UU, uU) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const FU = null === this.visibleFromMs ? null : this.gap.words(!1, uU);
        return this.gap.stop(), {
          end: UU,
          waitedMs: Math.max(uU - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(uU - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: FU
        }
      }
    }

    function dU(UU) {
      return UU < 5e3 ? "brief" : UU < 15e3 ? "short" : UU < 6e4 ? "long" : "very_long"
    }

    function AU(UU, uU) {
      var FU, aU;
      const pU = [...null === UU.page ? [] : UU.page.split(" "), ...gU.filter((uU => UU.undrawn[uU] > 0)).map((UU => `undrawn:${UU}`)), ...uU.canvasEmpty ? ["canvas:empty"] : []],
        NU = [
          ["", `first view unshown, ${uU.cause}, ended ${UU.end}`],
          [", ", 0 === UU.visibleMs ? "visible none" : `visible ${dU(UU.visibleMs)}`],
          [", ", 0 === UU.frames ? "no frames" : `drew ${dU(UU.drawnMs)}`], ...pU.map(((UU, uU) => [0 === uU ? ", " : " ", UU])), [", ", `waited ${dU(UU.waitedMs)}`],
          [", ", uU.bound ? "bound" : "unbound"], ...uU.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", uU.startupLoaded ? "startup in" : "startup out"],
          [", ", uU.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${nU(uU.wait)}${(null!==(FU=null===(aU=uU.wait)||void 0===aU?void 0:aU[4])&&void 0!==FU?FU:0)>0?" gapped":""}`]
        ];
      let AU = "";
      for (const [gU, nU] of NU) {
        const UU = AU + gU + nU;
        if (UU.length > tU.Z) break;
        AU = UU
      }
      return AU
    }
  },
  39375: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU,
      h: () => bU,
      l: () => LU,
      o: () => eU,
      p: () => WU,
      r: () => KU,
      t: () => AU,
      v: () => oU,
      w: () => xU
    });
    class tU extends Error {
      constructor(UU) {
        super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
          cause: UU
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
      }
    }
    let aU = null,
      gU = null,
      pU = null;
    const nU = [];
    let NU = null;

    function dU(UU, uU) {
      try {
        UU(uU)
      } catch (FU) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", FU)
      }
    }

    function AU() {
      return NU
    }

    function oU(UU) {
      nU.push(UU), null !== NU && dU(UU, NU)
    }

    function WU(UU) {
      return aU ??= Promise.all([FU.e(92), FU.e(123), FU.e(95), FU.e(176), FU.e(99), FU.e(242), FU.e(281), FU.e(122), FU.e(266), FU.e(140), FU.e(269), FU.e(102), FU.e(334), FU.e(241), FU.e(335), FU.e(101), FU.e(55), FU.e(191), FU.e(229), FU.e(114), FU.e(141), FU.e(307), FU.e(76)]).then((() => FU(45617))).then((uU => {
        uU.loadAudio(UU), NU = uU;
        for (const UU of nU) dU(UU, uU);
        return uU
      })).catch((UU => {
        throw aU = null, UU
      })), aU
    }
    async function KU(UU, uU) {
      try {
        const FU = await WU(UU);
        await FU.loadClientGame(uU)
      } catch (FU) {
        throw new tU(FU)
      }
    }

    function xU(UU, uU) {
      gU = {
        running: UU,
        shell: uU
      }
    }

    function LU() {
      return pU
    }
    async function eU(UU) {
      const uU = gU;
      if ((null === uU || void 0 === uU ? void 0 : uU.running) !== UU) throw new Error("the core's session has ended");
      const FU = await WU(uU.shell.audio).catch((UU => {
        throw new tU(UU)
      }));
      if (null !== pU) return pU;
      if (gU !== uU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
      if (pU = FU.startGameHost(UU, uU.shell), null === pU) throw new Error("the core's shared tables didn't read, so the game can't start");
      return pU
    }

    function bU() {
      null !== pU && (null !== NU ? NU.endGameHost(pU) : pU.closeGame()), pU = null, gU = null
    }
  },
  39261: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    const tU = {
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
  39383: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => nU,
      e: () => dU,
      f: () => gU,
      h: () => pU,
      k: () => aU,
      n: () => KU,
      p: () => AU,
      t: () => NU,
      u: () => WU,
      y: () => oU
    });
    var tU = FU(2246);
    const aU = new Uint8Array([12]),
      gU = 2e3,
      pU = 257;

    function nU(UU) {
      const uU = new Uint8Array(4);
      return new DataView(uU.buffer).setUint32(0, UU, !0), uU
    }
    class NU extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class dU extends Error {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(UU), this.stage = uU, this.code = FU, this.serverText = tU, this.socketOpened = aU, this.name = "JoinError"
      }
    }
    class AU extends Error {
      constructor(UU) {
        super(UU), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class oU extends Error {
      constructor(UU) {
        super((0, tU.c)(UU), {
          cause: UU
        }), this.name = "TrafficCheckError"
      }
    }
    class WU extends Error {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(UU, {
          cause: FU
        }), this.networkLost = uU, this.httpStatus = tU, this.name = "SeatRequestError"
      }
    }
    class KU extends Error {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(UU), this.code = uU, this.serverText = FU, this.name = "MatchmakeError"
      }
    }
  },
  39388: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => KU,
      g: () => WU,
      k: () => xU
    });
    var tU = FU(4228),
      aU = FU(2930),
      gU = FU(39391),
      pU = FU(8166),
      nU = FU(39397),
      NU = FU(39383),
      dU = FU(39399);
    const AU = "seat reservation expired.",
      oU = "early_leave";

    function WU(UU) {
      if (UU instanceof pU.h) return "expected";
      if (UU instanceof NU.u) return UU.networkLost ? "expected" : "unrecognised";
      if (UU instanceof NU.e) {
        if ("closed" === UU.stage && (0 === UU.code || (0, aU.f)(UU.code))) return "expected";
        if ("roomError" === UU.stage && (UU.serverText === AU || UU.serverText === oU)) return "expected"
      }
      return UU instanceof NU.e || UU instanceof NU.n ? null === (0, nU.g)(UU.code).name ? "unrecognised" : "known" : (0, tU.f)(UU) ? "expected" : UU instanceof NU.y || UU instanceof dU.d ? "known" : "unrecognised"
    }

    function KU(UU) {
      return UU instanceof pU.h ? "timedOut" : "expected" !== WU(UU) || (0, tU.f)(UU) || UU instanceof NU.e && 1001 === UU.code ? void 0 : "failed"
    }

    function xU(UU) {
      return UU instanceof NU.e && "attach" !== UU.stage ? (0, gU.d)(UU, "closed" !== UU.stage || UU.socketOpened ? "socket" : "socket_unopened") : UU instanceof NU.u ? {
        at: "seat_lost",
        code: UU.httpStatus
      } : UU instanceof NU.n || UU instanceof pU.h ? (0, gU.d)(UU, UU instanceof pU.h ? UU.leg : "seat") : void 0
    }
  },
  39417: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => dU,
      f: () => KU,
      i: () => oU
    });
    var tU = FU(2869),
      aU = FU(6432),
      gU = FU(39425),
      pU = FU(39433),
      nU = FU(39028);
    const NU = 395,
      dU = 2147483648,
      AU = new Uint8Array(0);
    class oU extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class WU extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class KU {
      constructor(UU, uU, FU) {
        var tU, aU, pU, nU;
        let NU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = UU, this.build = uU, this.onFailure = FU, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.oo = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (tU = NU.fetchFile) && void 0 !== tU ? tU : UU => (0, gU.k)(UU), this.onWritten = null !== (aU = NU.onWritten) && void 0 !== aU ? aU : null, this.onTaken = null !== (pU = NU.onTaken) && void 0 !== pU ? pU : null, this.onPackFileFailed = null !== (nU = NU.onPackFileFailed) && void 0 !== nU ? nU : null, this.startupLeft = new Set(UU.startup);
        for (const gU of UU.startup) this.request(gU)
      }
      get startupDone() {
        return 0 === this.startupLeft.size
      }
      get waiting() {
        return this.ready.length
      }
      get asking() {
        return this.pending.size
      }
      get inFlight() {
        return this.pending.size - this.ready.length
      }
      get unanswered() {
        return this.written.size
      }
      get keptBytes() {
        return this.keptTotal
      }
      drawnUrl(UU) {
        return this.drawn.get(UU)
      }
      request(UU) {
        const uU = this.pending.get(UU);
        if (!0 === (null === uU || void 0 === uU ? void 0 : uU.ask)) return;
        const FU = this.co(UU, !0);
        FU.recheck = void 0 !== uU;
        const tU = this.drawn.get(UU);
        if (void 0 !== tU) return FU.ld = !0, FU.recheck = !0, void this.fetch(UU, FU, tU);
        this.fetchWanted(UU, FU)
      }
      async refresh() {
        const UU = ++this.refreshes,
          uU = new Set;
        for (const pU of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const UU of pU) 0 === (UU & gU.h) && uU.add(UU);
        const FU = [...uU];
        let tU;
        try {
          tU = await Promise.all(FU.map((UU => this.wanted(UU))))
        } catch {
          return null
        }
        if (UU !== this.refreshes) return null;
        const aU = {
          resent: 0,
          refetched: 0,
          delivered: FU.filter((UU => this.drawn.has(UU))).length
        };
        return FU.forEach(((UU, uU) => {
          const {
            url: FU,
            inPlaceOf: gU
          } = tU[uU], pU = this.pending.get(UU);
          if (void 0 !== pU) {
            if (pU.ld || void 0 === pU.url) return void(pU.recheck = !0);
            if (pU.url === FU) return;
            aU.refetched++;
            const uU = this.co(UU, pU.ask);
            return uU.recheck = pU.recheck, void this.fetch(UU, uU, FU, gU)
          }
          const nU = this.written.get(UU);
          void 0 === nU ? this.drawn.get(UU) !== (null !== FU && void 0 !== FU ? FU : void 0) && (aU.resent++, this.fetch(UU, this.co(UU, !1), FU, gU)) : nU.url !== (null !== FU && void 0 !== FU ? FU : "") && (nU.attempt.recheck = !0)
        })), aU
      }
      taken(UU, uU) {
        const FU = new Set,
          tU = new Set;
        for (const aU of Array.from(uU)) 0 === (aU & dU) ? FU.add(aU) : tU.add((aU & ~dU) >>> 0);
        for (const [aU, gU] of this.written) gU.seq > UU || (this.written.delete(aU), FU.has(gU.seq) ? this.refusedFile(aU, gU) : this.takenFile(aU, gU, !gU.empty && !tU.has(gU.seq)))
      }
      takenFile(UU, uU, FU) {
        const {
          attempt: tU
        } = uU;
        if (FU) {
          var aU;
          this.drawn.set(UU, uU.url), this.undrawn.delete(UU), void 0 !== tU.inPlaceOf ? this.refusedPack.set(UU, tU.inPlaceOf) : tU.ld || this.refusedPack.delete(UU), null === (aU = this.onTaken) || void 0 === aU || aU.call(this, UU, !0);
          const FU = this.pending.get(UU);
          if (!0 === (null === FU || void 0 === FU ? void 0 : FU.ld) && FU.url !== uU.url) {
            const FU = this.co(UU, !0);
            FU.ld = !0, FU.recheck = !0, this.fetch(UU, FU, uU.url)
          }
        } else {
          var gU;
          this.drawn.has(UU) || this.undrawn.add(UU), null === (gU = this.onTaken) || void 0 === gU || gU.call(this, UU, !1)
        }
        tU.recheck && this.resendIfChanged(UU)
      }
      refusedFile(UU, uU) {
        var FU, tU;
        if (null === (FU = this.onTaken) || void 0 === FU || FU.call(this, UU, !1), this.refusedPack.set(UU, uU.url), this.pending.has(UU)) return void(null === (tU = this.onPackFileFailed) || void 0 === tU || tU.call(this, UU, xU(uU.url)));
        const aU = this.co(UU, uU.attempt.ask);
        aU.recheck = uU.attempt.recheck, this.afterRefusal(UU, aU, uU.url)
      }
      async afterRefusal(UU, uU, FU) {
        var tU;
        let aU;
        try {
          aU = await this.wanted(UU)
        } catch (gU) {
          return void(this.pending.get(UU) === uU && this.giveUp(UU, uU, FU, gU))
        }
        this.pending.get(UU) === uU && (aU.inPlaceOf !== FU ? uU.ask || (null !== (tU = aU.url) && void 0 !== tU ? tU : void 0) !== this.drawn.get(UU) ? this.fetch(UU, uU, aU.url, aU.inPlaceOf) : this.pending.delete(UU) : this.fallBack(UU, uU, FU, xU(FU)))
      }
      co(UU, uU) {
        const FU = {
          url: void 0,
          ask: uU,
          ld: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(UU, FU);
        for (let tU = this.ready.length - 1; tU >= 0; tU--) this.ready[tU].file === UU && this.ready.splice(tU, 1);
        return FU
      }
      async wanted(UU) {
        const uU = await this.files.url(UU);
        return null !== uU && this.refusedPack.get(UU) === uU ? {
          url: await this.files.shippedUrl(UU),
          inPlaceOf: uU
        } : {
          url: uU,
          inPlaceOf: void 0
        }
      }
      fetchWanted(UU, uU) {
        const FU = this.files.url(UU);
        FU instanceof Promise ? FU.then((FU => {
          this.fetchFound(UU, uU, FU)
        }), (FU => {
          this.pending.get(UU) === uU && this.giveUp(UU, uU, "", FU)
        })) : this.fetchFound(UU, uU, FU)
      }
      fetchFound(UU, uU, FU) {
        null !== FU && this.refusedPack.get(UU) === FU ? Promise.resolve(this.files.shippedUrl(UU)).then((tU => {
          this.fetch(UU, uU, tU, FU)
        }), (tU => {
          this.pending.get(UU) === uU && this.giveUp(UU, uU, FU, tU)
        })) : this.fetch(UU, uU, FU)
      }
      fetch(UU, uU, FU, tU) {
        this.pending.get(UU) === uU && (uU.url = FU, uU.inPlaceOf = tU, null !== FU ? this.load(UU, uU, FU) : this.buildFile(UU, uU, "", AU))
      }
      load(UU, uU, FU) {
        const tU = this.oo.get(UU);
        (null === tU || void 0 === tU ? void 0 : tU.url) !== FU ? this.fetchFile(FU).then((tU => {
          var aU, gU;
          this.pending.get(UU) === uU && (this.keptTotal += tU.byteLength - (null !== (aU = null === (gU = this.oo.get(UU)) || void 0 === gU ? void 0 : gU.glb.byteLength) && void 0 !== aU ? aU : 0), this.oo.set(UU, {
            url: FU,
            glb: tU
          }), this.buildFile(UU, uU, FU, tU))
        }), (tU => {
          this.pending.get(UU) === uU && this.fallBack(UU, uU, FU, tU)
        })) : this.buildFile(UU, uU, FU, tU.glb)
      }
      buildFile(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const pU = tU.byteLength > 0 && (0, gU.o)(FU) ? (UU | gU.e) >>> 0 : UU;
        this.queueRecord(UU, uU, FU, tU, this.build(pU, tU), aU)
      }
      queueRecord(UU, uU, FU, tU, gU, nU) {
        gU.then((gU => {
          if (this.pending.get(UU) !== uU) return;
          if (aU.t + (0, aU.we)(gU.byteLength) > aU.Gc) return void this.ringRefused(UU, uU, FU, new oU(`${LU(FU)}'s record is ${gU.byteLength-pU.e} bytes, past the cmd ring's ${aU.Gc}`), nU);
          const NU = {
            file: UU,
            url: FU,
            payload: gU,
            glb: tU,
            attempt: uU
          };
          nU ? this.ready.unshift(NU) : this.ready.push(NU)
        }))
      }
      async fallBack(UU, uU, FU, tU) {
        var aU;
        let gU = null,
          pU = tU;
        try {
          gU = await this.files.shippedUrl(UU)
        } catch (nU) {
          pU = nU
        }
        this.pending.get(UU) === uU && (null !== gU && gU !== FU ? (null === (aU = this.onPackFileFailed) || void 0 === aU || aU.call(this, UU, tU), uU.ask || this.drawn.get(UU) !== gU ? (uU.url = gU, uU.inPlaceOf = FU, this.load(UU, uU, gU)) : this.pending.delete(UU)) : this.giveUp(UU, uU, FU, pU))
      }
      ringRefused(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, gU.o)(FU) ? this.fallBack(UU, uU, FU, tU): this.giveUp(UU, uU, FU, tU, aU)
      }
      giveUp(UU, uU, FU, aU) {
        let gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: UU,
          url: LU(FU),
          error: aU,
          startup: this.startupLeft.has(UU)
        }), uU.ask || !this.drawn.has(UU) ? (0, tU.U)(aU) ? this.queueRecord(UU, uU, FU, AU, Promise.resolve((0, pU.m)(UU, (0, nU.m)(aU))), gU) : this.buildFile(UU, uU, FU, AU, gU) : this.pending.delete(UU)
      }
      async resendIfChanged(UU) {
        var uU;
        if (0 !== (UU & gU.h)) return;
        let FU;
        try {
          FU = await this.wanted(UU)
        } catch {
          return
        }(null !== (uU = FU.url) && void 0 !== uU ? uU : void 0) === this.drawn.get(UU) || this.pending.has(UU) || this.written.has(UU) || this.fetch(UU, this.co(UU, !1), FU.url, FU.inPlaceOf)
      }
      drain(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === UU) return;
        let FU = 0,
          tU = 0;
        for (; tU < this.ready.length && FU < 262144;) {
          const nU = this.ready[tU];
          if (this.written.has(nU.file)) {
            tU++;
            continue
          }
          const AU = this.nextSeq;
          new DataView(nU.payload.buffer, nU.payload.byteOffset, nU.payload.byteLength).setUint32(pU.g, AU, !0);
          const WU = nU.attempt.ld && nU.glb.byteLength > 0 && this.drawn.get(nU.file) === nU.url;
          if (UU(NU, WU ? 1 : 0, nU.payload)) {
            if (this.nextSeq = AU >= dU - 1 ? 1 : AU + 1, this.ready.splice(tU, 1), FU += nU.payload.byteLength, this.pending.delete(nU.file), this.startupLeft.delete(nU.file), this.written.set(nU.file, {
                seq: AU,
                url: nU.url,
                empty: 0 === nU.glb.byteLength,
                attempt: nU.attempt
              }), nU.glb.byteLength > 0) try {
              var aU;
              null === (aU = this.onWritten) || void 0 === aU || aU.call(this, nU.file, nU.glb)
            } catch (gU) {
              console.warn("ModelFeed: reading the file's images failed", gU)
            }
          } else {
            if (null === uU || 0 === nU.glb.byteLength || uU(nU.payload.byteLength)) return;
            this.ready.splice(tU, 1);
            const UU = new oU(`${LU(nU.url)}'s record is ${nU.payload.byteLength-pU.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(nU.file, nU.attempt, nU.url, UU, !0)
          }
        }
      }
    }

    function xU(UU) {
      return new WU(`presentation refused ${LU(UU)}`)
    }

    function LU(UU) {
      return UU.startsWith("data:") ? `${UU.slice(0,Math.min(Math.max(UU.indexOf(","),5),64))},...` : UU
    }
  },
  39425: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      h: () => gU,
      k: () => AU,
      o: () => nU,
      p: () => dU,
      t: () => NU
    });
    var tU = FU(2869),
      aU = FU(5196);
    const gU = 2147483648,
      pU = 1073741824;

    function nU(UU) {
      return UU.startsWith("data:")
    }

    function NU(UU) {
      let {
        onTableFailed: uU,
        packUrl: FU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const tU = dU();
      tU.catch((UU => {
        null === uU || void 0 === uU || uU(UU)
      }));
      const aU = async uU => (await tU).fileUrl((uU & ~gU) >>> 0, UU);
      return {
        startup: [],
        url: async UU => {
          if (FU && 0 === (UU & gU)) {
            const uU = await tU,
              aU = uU.filePackName(UU),
              gU = null === aU || "lifeform" === uU.fileSource(UU) ? null : FU(aU);
            if (null !== gU) return gU
          }
          return aU(UU)
        },
        shippedUrl: aU
      }
    }

    function dU() {
      return FU.e(55).then((() => FU(45623)))
    }
    async function AU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return UU.startsWith("data:") ? (0, aU.d)(UU.slice(UU.indexOf(",") + 1), uU) : (0, tU.K)(UU, {
        spare: uU
      })
    }
  },
  39433: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU,
      g: () => dU,
      i: () => xU,
      m: () => WU,
      q: () => oU,
      s: () => KU
    });
    const tU = 826427981,
      aU = 1,
      gU = 2,
      pU = 44,
      nU = 58,
      NU = 8,
      dU = 4;

    function AU(UU, uU, FU) {
      const aU = (new TextEncoder).encode(FU),
        gU = NU + 4 * (uU.length + 2),
        pU = new Uint8Array(gU + (aU.byteLength + 3 & -4)),
        nU = new DataView(pU.buffer);
      return nU.setUint32(0, UU, !0), nU.setUint32(NU, tU, !0), uU.forEach(((UU, uU) => {
        nU.setUint32(NU + 4 * (uU + 1), UU, !0)
      })), nU.setUint32(gU - 4, aU.byteLength, !0), pU.set(aU, gU), pU
    }

    function oU(UU, uU) {
      return AU(UU, [gU], uU)
    }

    function WU(UU, uU) {
      return AU(UU, [aU, nU], uU)
    }

    function KU(UU, uU) {
      return AU(UU, [aU, pU], uU)
    }

    function xU(UU) {
      const uU = NU;
      if (UU.byteLength < uU + 12) return !1;
      const FU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      return FU.getUint32(uU, !0) === tU && FU.getUint32(uU + 4, !0) === aU && FU.getUint32(uU + 8, !0) === pU
    }
  },
  39269: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      f: () => AU,
      g: () => pU,
      j: () => NU
    });
    var tU = FU(39028);
    class aU extends Error {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${UU}: the module trapped${FU?" in an earlier call":""}: ${String(uU)}`, {
          cause: uU
        }), this.site = UU, this.trap = uU, this.earlier = FU, this.name = "ModuleTrapError", uU instanceof Error && void 0 !== uU.stack && (this.stack = `${this.name}: ${this.message}\n${uU.stack}`)
      }
    }
    const gU = new WeakMap;

    function pU(UU) {
      return gU.has(UU)
    }

    function nU(UU, uU) {
      gU.has(UU) || gU.set(UU, uU)
    }

    function NU(UU, uU) {
      return !!(0, tU.j)(uU) && (nU(UU, uU), !0)
    }
    const dU = [
      ["error", UU => UU.error],
      ["unhandledrejection", UU => UU.reason]
    ];

    function AU(UU, uU, FU) {
      let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return gU.has(UU) ? Promise.reject(new aU(uU, gU.get(UU), !0)) : new Promise(((gU, NU) => {
        const AU = FU => {
            nU(UU, FU), KU(), NU(new aU(uU, FU))
          },
          oU = UU => {
            UU instanceof WebAssembly.RuntimeError ? AU(UU) : (KU(), NU(UU))
          },
          WU = dU.map((UU => {
            let [uU, FU] = UU;
            return [uU, UU => {
              const uU = FU(UU);
              (0, tU.j)(uU) && AU(uU)
            }]
          })),
          KU = () => {
            for (const [UU, uU] of WU) null === pU || void 0 === pU || pU.removeEventListener(UU, uU)
          };
        for (const [UU, uU] of WU) null === pU || void 0 === pU || pU.addEventListener(UU, uU);
        let xU;
        try {
          xU = FU()
        } catch (LU) {
          return void oU(LU)
        }
        xU.then((UU => {
          KU(), gU(UU)
        }), oU)
      }))
    }
  },
  39249: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => kU,
      c: () => QU,
      e: () => VU,
      f: () => mU,
      j: () => jU,
      m: () => IU,
      n: () => SU,
      q: () => XU,
      r: () => fU,
      t: () => au,
      v: () => tu,
      z: () => HU,
      A: () => BU,
      E: () => OU,
      G: () => gu,
      I: () => TU,
      K: () => DU,
      L: () => wU,
      N: () => lU,
      O: () => pu
    });
    var tU = FU(229),
      aU = FU(22),
      gU = FU(5605),
      pU = FU(139),
      nU = FU(364),
      NU = FU(34),
      dU = FU(800),
      AU = FU(349),
      oU = FU(39254),
      WU = FU(39275),
      KU = FU(39287),
      xU = FU(301),
      LU = FU(101);
    const eU = 1,
      bU = 2;

    function qU(UU) {
      return function(UU, uU, FU, tU) {
        if ("android" === uU && !FU) return "flush" === tU ? "webgl" === UU ? eU : void 0 : "pause_compiles" !== tU || "webgl" !== UU && "webgpu" !== UU ? void 0 : bU
      }(UU, (0, LU.pageOperatingSystem)(), (0, LU.isMobileApp)(), xU.d.android_held_frames_v1)
    }
    var CU = FU(39303);
    const vU = 1,
      iU = new Set(["intel_gen7_8", "intel_gen9"]);

    function sU(UU) {
      return function(UU, uU, FU) {
        if ("webgl" !== UU || "windows" !== uU) return;
        const tU = FU();
        return null !== tU && iU.has(tU) ? vU : void 0
      }(UU.backend, (0, LU.pageOperatingSystem)(), (() => (0, CU.c)(UU)))
    }
    var GU = FU(39306),
      PU = (FU(39350), FU(39453)),
      hU = FU(39331),
      EU = FU(39278);
    const yU = "wasmJoinBuild";
    let cU = null,
      zU = null,
      JU = null;

    function SU(UU) {
      JU = UU
    }
    let ZU = !1;

    function jU() {
      ZU = !0
    }

    function QU() {
      return ZU
    }
    let rU = !1;

    function IU() {
      rU = !0
    }

    function kU() {
      return rU
    }

    function BU() {
      return JU
    }
    let MU = null;

    function XU(UU) {
      MU = UU, (0, nU.b)(UU), dU.b.noteOpened()
    }
    const RU = "wasmClientRenderLost";

    function fU() {
      NU.i.setItem(RU, !0)
    }

    function lU() {
      return !0 === NU.i.getItem(RU)
    }

    function OU() {
      return MU
    }

    function TU() {
      if (null === cU) {
        NU.g.removeItem("wasmLastPick"), NU.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, nU.h)(), cU = (0, AU.n)().then((() => (0, oU.F)(GU.d))).then((UU => (dU.b.notePick(UU), null === UU || (0, oU.r)(UU) || (zU = PU.c[UU.backend], aU.d.followGameGpu("webgpu" === UU.backend ? UU.adapter : null), "webgpu" === UU.backend && (0, hU.g)()), UU)))
      }
      return cU
    }

    function HU() {
      return zU
    }

    function mU(UU) {
      return UU ? UU.load() : Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '@bloxd/wasm/client'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      })).then((UU => UU.bloxdWasmClient))
    }

    function wU(UU) {
      NU.g.setItem(yU, UU)
    }

    function YU(UU, uU) {
      const FU = NU.g.getItem(yU);
      return null === FU ? function(UU) {
        if (void 0 !== (0, tU.b)(UU, "webgpu") && (0, oU.E)()) return "webgpu";
        return !1 === (0, pU.p)() ? "webgl1" : "webgl"
      }(UU) : "none" === FU ? null : "string" === typeof FU && void 0 !== (0, tU.b)(UU, FU) ? FU : (uU && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(FU)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function VU() {
      if (null === GU.d) return mU(null);
      const UU = YU(GU.d, !0);
      return null === UU ? null : GU.d[UU]()
    }

    function DU() {
      null === cU && null !== GU.d && "webgl" === YU(GU.d, !1) && (0, EU.d)()
    }
    let Uu = null,
      uu = null,
      Fu = null;

    function tu() {
      return Uu ??= TU().then((async UU => {
        const uU = null !== UU && !(0, oU.r)(UU),
          FU = {
            indirectHangs: uU && await (0, oU.O)(UU, window.location.search),
            storagePullBreaks: uU && (0, oU.W)(UU, window.location.search),
            splitPassBreaks: uU && (0, oU.T)(UU, window.location.search),
            earlySky: uU && (0, oU.L)(UU, window.location.search),
            instancedTerrain: uU ? (0, oU.Q)(UU, window.location.search) : null,
            cellLight: uU && await (0, gU.j)("cellLight"),
            framesAhead: (0, oU.m)(window.location.search, uU ? UU : null),
            webGpuRestores: !uU || (0, oU.Y)(UU, (0, KU.c)()),
            bufferCopiesCrash: uU && (0, oU.H)(UU, window.location.search),
            firstVertex: uU ? (0, WU.f)(UU.backend, window.location.search) : void 0,
            khrWarmLinks: uU ? sU(UU) : void 0,
            heldFrames: uU ? qU(UU.backend) : void 0,
            lifeformFold: uU ? (0, oU.R)(UU, window.location.search) : null
          };
        return uu = FU.indirectHangs, Fu = !FU.webGpuRestores, FU
      })), Uu
    }

    function au() {
      return uu
    }

    function gu() {
      return Fu
    }
    async function pu() {
      const UU = null === cU ? null : await cU;
      return null !== UU && (0, oU.r)(UU) && (cU = null, Uu = null, uu = null, Fu = null), TU()
    }
  },
  39275: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      f: () => gU
    });
    var tU = FU(292);
    const aU = "provokingVertex";

    function gU(UU, uU) {
      if ("webgl" !== UU) return;
      const FU = new URLSearchParams(uU).get(aU);
      return "first" === FU || "last" !== FU && null
    }
    const pU = new WeakSet;

    function nU(UU, uU) {
      var FU, aU;
      let gU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (FU = null === (aU = globalThis.navigator) || void 0 === aU ? void 0 : aU.userAgent) && void 0 !== FU ? FU : "";
      try {
        !1 === uU || pU.has(UU) || (pU.add(UU), UU.addEventListener("webglcontextrestored", (() => {
          nU(UU, uU, gU)
        })));
        const FU = UU.getContext("webgl2");
        if (null === FU || FU.isContextLost()) return !1;
        if (!(null !== uU && void 0 !== uU ? uU : function(UU, uU) {
            var FU, aU;
            const gU = UU.getExtension("WEBGL_debug_renderer_info");
            if (null === gU) return !1;
            return function(UU, uU, FU) {
              return FU.includes("Windows") && "adreno_6" === (0, tU.h)(UU, uU)
            }(String(null !== (FU = UU.getParameter(gU.UNMASKED_VENDOR_WEBGL)) && void 0 !== FU ? FU : ""), String(null !== (aU = UU.getParameter(gU.UNMASKED_RENDERER_WEBGL)) && void 0 !== aU ? aU : ""), uU)
          }(FU, gU))) return !1;
        const aU = FU.getExtension("WEBGL_provoking_vertex");
        return null !== aU && (aU.provokingVertexWEBGL(aU.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (NU) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", NU), !1
      }
    }
  },
  39284: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      e: () => nU,
      f: () => AU,
      i: () => pU
    });
    var tU = FU(380),
      aU = FU(741);
    let gU;

    function pU(UU) {
      var uU;
      const FU = gU;
      return gU = void 0, null !== (uU = NU(UU)) && void 0 !== uU ? uU : FU
    }

    function nU(UU) {
      try {
        const uU = NU(UU);
        void 0 !== uU && (gU = uU, (0, aU.i)((0, tU.r)(uU.reason, uU.message)))
      } catch (uU) {
        console.warn("Couldn't keep the WebGPU loss's cause", uU)
      }
    }

    function NU(UU) {
      var uU;
      const FU = null === UU || void 0 === UU || null === (uU = UU.spU) || void 0 === uU ? void 0 : uU.call(UU),
        tU = null === UU || void 0 === UU ? void 0 : UU.ipU();
      if (void 0 === tU) return;
      const aU = new Error(tU);
      return void 0 !== FU && (aU.reason = FU), aU
    }

    function dU(UU) {
      return UU instanceof Error ? UU : void 0
    }

    function AU(UU, uU) {
      return "lost" !== UU && "frames_refused" !== UU ? {} : (0, tU.r)("frames_refused" === UU ? UU : null === uU || void 0 === uU ? void 0 : uU.reason, null === uU || void 0 === uU ? void 0 : uU.message)
    }
  },
  39323: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => yU,
      f: () => GU,
      h: () => sU,
      j: () => iU,
      n: () => EU,
      o: () => SU,
      p: () => JU,
      t: () => ZU
    });
    var tU = FU(6434),
      aU = FU(39331),
      gU = FU(36554);
    const pU = 1,
      nU = 18,
      NU = 19,
      dU = 20,
      AU = 21,
      oU = 22,
      WU = 23,
      KU = {
        [pU]: "link",
        2: "draw",
        3: "draw base vertex",
        4: "draw no index buffer",
        7: "draw missing block",
        8: "draw small binding",
        9: "draw missing texture",
        10: "draw no texture storage",
        11: "draw missing sampler",
        12: "draw missing vertex buffer",
        13: "draw short constant",
        15: "draw no zero buffer",
        16: "draw feedback loop",
        [nU]: "retry linked",
        [NU]: "fallback linked",
        [dU]: "fallback failed",
        [AU]: "link stalled",
        [oU]: "link left pending",
        [WU]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function xU(UU, uU, FU) {
      return UU === nU ? "program retry" : UU === pU ? "program link" : UU === AU ? "program link stall" : UU === oU ? "program link pending" : UU === NU || UU === dU || UU === WU ? `program ${uU} ${FU}` : "program"
    }
    const LU = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      eU = {
        0: "transform",
        1: "object",
        2: "instance batch",
        3: "material",
        4: "terrain part",
        5: "particle system",
        6: "geometry",
        7: "texture",
        9: "shader pack",
        10: "text plane",
        11: "object chunk"
      },
      bU = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      qU = {
        11: "none read after view",
        12: "some read after view"
      },
      CU = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...qU
      },
      vU = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function iU(UU, uU) {
      return UU === tU.q.RenderSerialLinks && void 0 !== qU[uU]
    }

    function sU(UU, uU) {
      return UU === tU.q.RenderInternal && (uU >>> 8 & 255) === oU
    }

    function GU(UU, uU) {
      return UU === tU.q.RenderSerialLinks && void 0 !== vU[15 & uU]
    }
    const PU = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function hU(UU, uU) {
      var FU;
      return null !== (FU = UU[uU]) && void 0 !== FU ? FU : (0, gU.b)(uU)
    }

    function EU() {
      return (0, gU.b)((0, aU.e)())
    }

    function yU(UU, uU) {
      switch (UU) {
        case tU.q.RenderSceneRowNotDrawn:
          return {
            words: ` ${hU(eU,uU)}`, instance: String(uU), group: String(UU)
          };
        case tU.q.RenderChunkMeshNotDrawn: {
          const FU = 0 === (128 & uU) ? "" : " shortage",
            tU = uU >>> 8;
          return {
            words: ` ${hU(bU,127&uU)}${FU}${0===tU?"":` kind ${(0,gU.b)(tU)}`}`,
            instance: String(uU),
            group: String(UU)
          }
        }
        case tU.q.RenderInternal: {
          const FU = hU(LU, 255 & uU),
            tU = uU >>> 8 & 255;
          if (0 === tU) return {
            words: ` ${FU}`,
            instance: String(uU),
            group: String(UU)
          };
          const aU = hU(KU, tU),
            pU = uU >>> 16;
          return {
            words: ` ${FU} ${aU} program ${(0,gU.b)(pU)}`,
            instance: `${FU} ${aU} ${pU}`,
            group: xU(tU, aU, FU),
            gpuDetails: {
              programFailure: aU,
              program: String(pU)
            }
          }
        }
        case tU.q.RenderSerialLinks: {
          if (GU(UU, uU)) {
            const UU = function(UU) {
              const uU = (uU, FU) => (0, gU.b)(UU >>> uU & (1 << FU) - 1),
                FU = UU >>> 30 & 1 ? " restored" : "";
              return `link census ${vU[15&UU]} linked ${uU(22,8)} failed ${uU(4,6)} retried ${uU(10,6)} fallback ${uU(16,6)}${FU}`
            }(uU);
            return {
              words: ` ${UU}`,
              instance: String(15 & uU),
              group: "link census",
              gpuDetails: {
                linkCensus: UU
              }
            }
          }
          const FU = hU(CU, uU);
          return {
            words: ` ${FU}`,
            instance: String(uU),
            group: String(UU),
            gpuDetails: {
              serialLinks: FU
            }
          }
        }
        case tU.q.RenderGlErrorAfterRestore: {
          const FU = hU(PU, 65535 & uU),
            tU = uU >>> 16,
            aU = 65535 !== tU;
          return {
            words: ` ${FU}${aU?` program ${(0,gU.b)(tU)}`:""}`,
            instance: String(uU),
            group: String(UU),
            gpuDetails: aU ? {
              glError: FU,
              program: String(tU)
            } : {
              glError: FU
            }
          }
        }
        default:
          return null
      }
    }
    const cU = 2,
      zU = new Map;

    function JU(UU) {
      let {
        group: uU,
        instance: FU
      } = UU, tU = zU.get(uU);
      return void 0 === tU && (tU = [], zU.set(uU, tU)), !tU.includes(FU) && (tU.length >= cU || (tU.push(FU), !1))
    }

    function SU() {
      return zU.size > 0
    }

    function ZU() {
      zU.clear()
    }
  },
  39306: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      d: () => gU
    });
    var tU = FU(39312);
    const aU = new WeakSet;
    const gU = {
        webgpu: async () => (function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === UU || aU.has(UU.prototype)) return;
          aU.add(UU.prototype);
          const uU = UU.prototype.requestDevice;
          UU.prototype.requestDevice = function(UU) {
            var FU;
            const aU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.requiredLimits) && void 0 !== FU ? FU : {},
              gU = Object.keys(aU).filter((UU => !(UU in this.limits)));
            if (0 === gU.length) return uU.call(this, UU);
            const pU = Object.fromEntries(Object.entries(aU).filter((UU => {
              let [uU] = UU;
              return uU in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${gU.join(", ")}`), (0, tU.reportDroppedRequiredLimits)(gU), uU.call(this, {
              ...UU,
              requiredLimits: pU
            })
          }
        }(), (await FU.e(8).then((() => FU(45577)))).bloxdWasmWebgpu),
        webgl: async () => (await FU.e(6).then((() => FU(45587)))).bloxdWasmWebgl,
        webgl1: async () => (await FU.e(7).then((() => FU(45600)))).bloxdWasmWebgl1
      },
      pU = async () => (await FU.e(5).then((() => FU(45611)))).compileAnimationPackInWasm
  },
  39303: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => dU
    });
    var tU = FU(292),
      aU = FU(101),
      gU = FU(139);
    const pU = new Set(["android", "ios"]);
    let nU = null;

    function NU() {
      return nU ??= function() {
        let UU = null;
        try {
          var uU, FU, aU;
          const pU = document.createElement("canvas"),
            nU = {
              powerPreference: gU.b
            };
          if (UU = null !== (uU = pU.getContext("webgl2", nU)) && void 0 !== uU ? uU : pU.getContext("webgl", nU), !UU) return null;
          const NU = UU.getExtension("WEBGL_debug_renderer_info");
          if (!NU) return "unknown";
          const dU = String(null !== (FU = UU.getParameter(NU.UNMASKED_RENDERER_WEBGL)) && void 0 !== FU ? FU : "");
          return "" === dU ? "unknown" : (0, tU.h)(String(null !== (aU = UU.getParameter(NU.UNMASKED_VENDOR_WEBGL)) && void 0 !== aU ? aU : ""), dU)
        } catch {
          return null
        } finally {
          try {
            var pU, nU;
            null === (pU = UU) || void 0 === pU || null === (nU = pU.getExtension("WEBGL_lose_context")) || void 0 === nU || nU.loseContext()
          } catch {}
        }
      }(), nU
    }

    function dU(UU) {
      const uU = (0, aU.pageOperatingSystem)();
      return null === uU ? null : function(UU, uU, FU) {
        const aU = "software_adapter" === UU.reason ? null : UU.adapter,
          gU = null === aU || "" === aU.vendor ? null : (0, tU.f)(aU.vendor, aU.architecture);
        return null !== gU && "other_intel" !== gU ? gU : pU.has(uU) ? null : FU()
      }(UU, uU, NU)
    }
  },
  39399: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => qU,
      e: () => bU,
      g: () => sU
    });
    var tU = FU(8310),
      aU = FU(25),
      gU = FU(5748),
      pU = FU(6434),
      nU = FU(8308),
      NU = FU(39408);

    function dU(UU, uU) {
      const FU = (0, nU.e)(uU.variants);
      return UU.setShaderPack(FU.variantFlags, FU.hooks, FU.moduleCodes, (0, NU.L)(uU.layers), NU.o[uU.policy], uU.keepCircleShadows)
    }
    const AU = 0,
      oU = 1,
      WU = 2,
      KU = 4,
      xU = "shaderPack:failedToCompile",
      LU = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      eU = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function bU(UU, uU, FU) {
      var tU;
      const aU = null !== (tU = null === UU || void 0 === UU ? void 0 : UU.reason) && void 0 !== tU ? tU : "none";
      return LU.has(aU) ? {
        messageKey: uU ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === aU && "override" === (null === UU || void 0 === UU ? void 0 : UU.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: eU.has(aU) && !FU ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class qU extends Error {
      constructor(UU) {
        super(`the shader pack can't run in this game: ${UU}`), this.messageKey = UU, this.name = "ShaderPackJoinError"
      }
    }
    const CU = "strict";
    class vU {
      constructor(UU) {
        this.deps = UU, this.pagePack = void 0, this.loaded = null, this.policy = CU, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = UU.load().catch((uU => (UU.warn("the shader pack could not load: the game draws without it", uU), {
          status: "none"
        }))).then((UU => {
          var uU;
          (this.loaded = UU, "active" === UU.status) && (this.policy = null !== (uU = UU.harnessPolicy) && void 0 !== uU ? uU : CU, this.handOverToPreviews(UU.pack), this.handOver());
          return UU
        }))
      }
      async join(UU) {
        this.leave();
        const uU = this.game,
          [FU, aU] = await Promise.all([this.pagePack, this.policyOf(UU)]);
        if (uU !== this.game || "none" === FU.status) return null;
        const gU = "active" === FU.status ? FU.pack.variants : FU.variants,
          pU = (0, tU.q)(gU, aU);
        if (pU && "active" === FU.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (pU) {
          const UU = this.cantRun(FU, aU);
          if (null !== UU) return UU
        } else if ("blocked" === FU.status || null === this.deps.core) return null;
        return this.policy = aU, this.handOver(), pU && this.refused ? xU : (this.joined = !0, this.offInThisGame = !pU, null)
      }
      async replay(UU) {
        const uU = this.join(UU);
        this.replayGame = this.game;
        const FU = await uU;
        null === FU ? this.playable() : this.deps.failInGame(FU, !1)
      }
      cantRun(UU, uU) {
        const {
          core: FU,
          noWebGpu: tU
        } = this.deps;
        if ("blocked" === UU.status) {
          return "shaderPack:failedUnchecked" === UU.messageKey && null === FU && tU.noAdapter ? tU.messageKey : UU.messageKey
        }
        return this.refused || this.failedPolicies.has(uU) ? xU : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var UU;
        return this.runsInJoinedGame() && "active" === (null === (UU = this.loaded) || void 0 === UU ? void 0 : UU.status) ? function(UU, uU) {
          const FU = UU.filter((UU => (0, tU.q)([UU], uU))),
            aU = UU => FU.some((uU => uU[UU]));
          return {
            sceneDepth: aU("sceneDepth"),
            sunShadow: aU("sunShadow"),
            airShadow: aU("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(xU);
          else {
            null !== this.couldntRun ? this.notify(gU.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [UU, uU] of this.fallbackPolicies) uU.has(this.policy) && this.notifyFallback(UU)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(UU) {
        for (const {
            code: uU,
            detail: FU
          }
          of UU) {
          if (uU !== pU.q.RenderShaderPackNotRun) continue;
          const UU = 255 & FU;
          switch (UU) {
            case AU:
              this.refused = !0, this.failed();
              break;
            case oU:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case WU:
            case KU: {
              const uU = UU === KU ? "sky" : "model";
              let FU = this.fallbackPolicies.get(uU);
              FU || (FU = new Set, this.fallbackPolicies.set(uU, FU)), FU.add(this.policy), this.playing && this.notifyFallback(uU);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(xU) : this.failedWhileJoining = !0)
      }
      fail(UU) {
        const uU = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(UU, uU)
      }
      notifyFallback(UU) {
        this.notified.has(UU) || (this.notified.add(UU), this.notify(gU.g[UU].notice))
      }
      notify(UU, uU) {
        const FU = this.game;
        this.deps.notify(UU, (() => FU === this.game && this.joined), uU)
      }
      handOver() {
        var UU;
        const {
          core: uU
        } = this.deps;
        null !== uU && "active" === (null === (UU = this.loaded) || void 0 === UU ? void 0 : UU.status) && (dU(uU, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(UU) {
        const {
          previews: uU
        } = this.deps;
        null !== uU && dU(uU, {
          ...UU,
          policy: this.policy
        })
      }
      policyOf(UU) {
        return this.deps.policyOf(UU).catch((UU => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", UU), CU)))
      }
    }
    const iU = "wasmShaderPackNotice";

    function sU(UU, uU, tU, pU) {
      return Promise.resolve().then((() => FU(4621))).then((uU => {
        let {
          noteShaderPackPresetRenderer: FU
        } = uU;
        FU((() => Promise.resolve(null !== UU)))
      })).catch((UU => {
        pU("the shader pack preset test could not load", UU)
      })), aU.h.subscribe(iU, (UU => {
        let {
          translationKey: uU,
          stillCurrent: FU,
          reasonKey: tU
        } = UU;
        FU() && aU.h.ao("chat", (0, gU.j)(uU, tU))
      })), new vU({
        load: GU,
        policyOf: PU,
        core: UU,
        previews: uU,
        noWebGpu: tU,
        notify: (UU, uU, FU) => {
          const tU = {
            translationKey: UU,
            stillCurrent: uU,
            reasonKey: FU
          };
          aU.h.ao(iU, tU, !0)
        },
        failInGame: (UU, uU) => {
          uU && FU.e(283).then((() => FU(42590))).then((UU => {
            let {
              reportShaderPackFailedInGame: uU
            } = UU;
            uU()
          })).catch((UU => {
            pU("the shader pack's failure could not be reported", UU)
          })), aU.h.ao(gU.f, UU)
        },
        warn: pU
      })
    }
    async function GU() {
      const [{
        shaderPackPage: UU,
        harnessShaderPackMode: uU
      }, {
        shaderPackTextures: tU
      }] = await Promise.all([Promise.resolve().then((() => FU(4578))), Promise.resolve().then((() => FU(4628)))]), aU = await UU.load();
      return "active" !== aU.status ? aU : {
        status: "active",
        pack: {
          variants: aU.pack.variants,
          layers: tU().layers,
          keepCircleShadows: aU.pack.keepCircleShadows
        },
        harnessPolicy: uU()
      }
    }
    async function PU(UU) {
      var uU;
      const [{
        shaderPackPage: tU,
        harnessShaderPackMode: aU
      }, {
        getShaderPackPolicy: gU
      }] = await Promise.all([Promise.resolve().then((() => FU(4578))), FU.e(118).then((() => FU(54267)))]);
      return await tU.load(), null !== (uU = aU()) && void 0 !== uU ? uU : gU(UU)
    }
  },
  39437: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU,
      g: () => eU,
      h: () => NU,
      j: () => dU,
      m: () => AU,
      o: () => WU
    });
    var tU = FU(39118),
      aU = FU(39440);
    const gU = "atlas:",
      pU = 3e4;
    class nU extends Error {
      constructor(UU, uU) {
        super(`fetching ${UU} answered HTTP ${uU}`), this.url = UU, this.status = uU, this.name = "TerrainTextureFetchError"
      }
    }

    function NU(UU) {
      if (!UU.startsWith(gU)) return null;
      const uU = Number(UU.slice(gU.length));
      return Number.isInteger(uU) && uU >= 0 ? uU : null
    }
    async function dU() {
      const UU = await FU.e(259).then((() => FU(36979)));
      return {
        atlasSheets: UU.blockAtlasUrls,
        texture: uU => {
          var FU, tU, gU;
          return null !== (FU = null !== (tU = null !== (gU = UU.animatedBlockTextures[uU]) && void 0 !== gU ? gU : UU.rotatedBlockTextures[uU]) && void 0 !== tU ? tU : aU.e[uU]) && void 0 !== FU ? FU : null
        }
      }
    }
    async function AU(UU) {
      const uU = new AbortController,
        FU = setTimeout((() => {
          uU.abort(new DOMException(`${UU} took over ${pU} ms`, "TimeoutError"))
        }), pU);
      let tU;
      try {
        const FU = await fetch(UU, {
          signal: uU.signal
        });
        if (!FU.ok) throw new nU(UU, FU.status);
        tU = await FU.blob()
      } finally {
        clearTimeout(FU)
      }
      const aU = await createImageBitmap(tU, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return WU(aU)
      } finally {
        aU.close()
      }
    }
    const oU = 8192;

    function WU(UU) {
      const {
        width: uU,
        height: FU
      } = UU, aU = Math.max(1, Math.min(FU, oU)), gU = (0, tU.d)(uU, aU, {
        willReadFrequently: !0
      });
      if (!gU) throw new Error("no 2D context to read the texture back");
      gU.globalCompositeOperation = "copy";
      const pU = new Uint8Array(uU * FU * 4);
      for (let tU = 0; tU < FU; tU += aU) {
        const nU = Math.min(aU, FU - tU);
        gU.drawImage(UU, 0, tU, uU, nU, 0, 0, uU, nU), pU.set(gU.getImageData(0, 0, uU, nU).data, tU * uU * 4)
      }
      return {
        width: uU,
        height: FU,
        pixels: pU
      }
    }
    async function KU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AU;
      const tU = [],
        aU = await Promise.all(UU.map((async UU => {
          var aU, pU;
          const nU = null !== (aU = null === (pU = uU.decoded) || void 0 === pU ? void 0 : pU.call(uU, UU)) && void 0 !== aU ? aU : null,
            dU = null === nU ? function(UU, uU) {
              if (UU.startsWith(gU)) {
                var FU;
                const tU = NU(UU);
                return null === tU ? null : null !== (FU = uU.atlasSheets[tU]) && void 0 !== FU ? FU : null
              }
              return uU.texture(UU)
            }(UU, uU) : null,
            AU = null !== nU && void 0 !== nU ? nU : null === dU ? null : FU(dU);
          if (null === AU) return tU.push({
            name: UU,
            url: dU,
            error: new Error(`no URL for terrain texture ${UU}`)
          }), null;
          try {
            const uU = await AU;
            if (uU.pixels.byteLength !== uU.width * uU.height * 4) throw new Error(`decoded ${uU.pixels.byteLength} bytes for ${uU.width}x${uU.height} texels`);
            return {
              name: UU,
              texture: uU
            }
          } catch (oU) {
            return tU.push({
              name: UU,
              url: dU,
              error: oU
            }), null
          }
        }))),
        pU = aU.filter((UU => null !== UU)),
        nU = new Uint32Array(2 * pU.length);
      pU.forEach(((UU, uU) => {
        let {
          texture: FU
        } = UU;
        nU[2 * uU] = FU.width, nU[2 * uU + 1] = FU.height
      }));
      return {
        handOver: {
          names: pU.map((UU => {
            let {
              name: uU
            } = UU;
            return uU
          })),
          textures: pU.map((UU => {
            let {
              texture: uU
            } = UU;
            return uU.pixels
          })),
          sizes: nU
        },
        failures: tU
      }
    }
    const xU = [2e3, 1e4, 3e4, 6e4, 12e4];

    function LU() {}
    class eU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xU,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = UU, this.retryMs = uU, this.keepBelow = FU, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const tU = ++this.started,
          aU = {
            decode: FU.decode,
            wholeAtlas: FU.wholeAtlas
          };
        return this.loadAndHandOver(uU, aU, UU, (() => {
          var UU;
          return tU < this.landed || !1 === (null === (UU = FU.wanted) || void 0 === UU ? void 0 : UU.call(FU))
        }), {
          onTaken: (UU, FU) => {
            this.landed = tU, this.current = {
              mine: tU,
              sources: uU,
              load: aU,
              oo: UU,
              failed: FU
            }
          }
        })
      }
      restore(UU) {
        var uU;
        const FU = this.current;
        if (null === FU) return Promise.resolve(null);
        if ((null === (uU = this.restoring) || void 0 === uU ? void 0 : uU.mine) === FU.mine) return this.restoring.done;
        const tU = {
          mine: FU.mine,
          done: this.restoreLanded(FU, UU).finally((() => {
            this.restoring === tU && (this.restoring = null)
          }))
        };
        return this.restoring = tU, tU.done
      }
      async restoreLanded(UU, uU) {
        const FU = () => this.landed !== UU.mine,
          {
            oo: tU
          } = UU;
        if (null !== tU) return this.stopped() ? null : this.core.setTerrainTextures(tU.names, tU.textures, tU.sizes);
        let aU = uU;
        for (let gU = 0;; gU++) {
          const uU = this.retryMs.at(gU),
            tU = {
              allOrNothingExcept: void 0 === uU ? void 0 : UU.failed
            },
            pU = await this.loadAndHandOver(UU.sources, UU.load, aU, FU, tU);
          if (!1 !== pU || void 0 === uU || this.stopped()) return pU;
          if (aU = LU, await new Promise((UU => {
              setTimeout(UU, uU)
            })), FU()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const gU = this.core.terrainTextureNames();
        var pU;
        if (0 === gU.length) return null === (pU = aU.onTaken) || void 0 === pU || pU.call(aU, null, new Set), !0;
        let nU, dU;
        try {
          nU = await UU(), dU = await KU(gU, nU, uU.decode)
        } catch (eU) {
          return tU() ? null : (FU({
            name: null,
            url: null,
            error: eU
          }), !1)
        }
        if (tU() || this.stopped()) return null;
        for (const NU of dU.failures) FU(NU);
        const AU = aU.allOrNothingExcept;
        if (void 0 !== AU && dU.failures.some((UU => {
            let {
              name: uU
            } = UU;
            return null === uU || !AU.has(uU)
          })) || !0 === uU.wholeAtlas && dU.failures.some((UU => {
            let {
              name: uU
            } = UU;
            return null === uU || null !== NU(uU)
          }))) return !1;
        const {
          handOver: oU
        } = dU, WU = function(UU) {
          return UU.textures.reduce(((UU, uU) => UU + uU.byteLength), 0)
        }(oU) < this.keepBelow, xU = this.core.setTerrainTextures(oU.names, oU.textures, oU.sizes, WU ? void 0 : () => {
          !async function(UU, uU) {
            await uU;
            for (const {
                buffer: tU
              }
              of UU) {
              const UU = tU;
              var FU;
              if (!UU.detached) null === (FU = UU.transfer) || void 0 === FU || FU.call(UU, 0)
            }
          }(oU.textures, nU.heldUntil)
        });
        if (xU) {
          var LU;
          const UU = new Set(dU.failures.flatMap((UU => {
            let {
              name: uU
            } = UU;
            return null === uU ? [] : [uU]
          })));
          null === (LU = aU.onTaken) || void 0 === LU || LU.call(aU, WU ? oU : null, UU)
        }
        return xU
      }
    }
  },
  36677: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => dU,
      d: () => oU,
      g: () => AU
    });
    var tU = FU(292),
      aU = FU(101),
      gU = FU(139),
      pU = FU(130),
      nU = FU(743);
    const NU = new Set(["mali_bifrost"]);

    function dU() {
      if (nU.f) return;
      const UU = (0, aU.pageOperatingSystem)();
      if ("android" !== UU && "windows" !== UU || (0, nU.c)("webgl_default")) return;
      if ("windows" === UU) return UU => "qualcomm" === (0, aU.normaliseGpuVendor)((0, pU.c)(UU).vendor);
      const uU = (0, gU.l)(),
        FU = null === uU ? (0, tU.n)() : (0, tU.h)(uU.vendor, uU.renderer);
      return null !== FU && NU.has(FU) ? UU => (0, tU.l)((0, pU.c)(UU).vendor, FU) : void 0
    }

    function AU(UU, uU) {
      return UU ? () => !0 : uU()
    }
    async function oU(UU) {
      try {
        const uU = AU(UU, dU),
          FU = navigator.gpu;
        if (void 0 === uU || void 0 === FU) return !1;
        const tU = await (0, pU.n)(FU, {
          seed: !1,
          compatibility: uU
        });
        return "string" !== typeof tU && tU.compatibility && !(0, pU.h)(tU.adapter)
      } catch (uU) {
        return console.error("WebGPU compatibility-mode adapter request failed.", uU), !1
      }
    }
  },
  39331: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU,
      g: () => dU
    });
    var tU = FU(101),
      aU = FU(5902);
    const gU = "webgpuPipeline";

    function pU(UU) {
      return UU.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let nU = null;

    function NU() {
      if (null === nU) try {
        UU = (0, tU.getBrowserName)(), uU = (0, tU.getBrowserVersion)(), FU = (0, tU.getOperatingSystem)(), aU = (0, tU.getOperatingSystemVersion)(), nU = `${UU.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===uU?"unknown":pU(uU)}-${FU}${void 0===aU?"":`_${pU(aU)}`}`
      } catch (gU) {
        console.warn("The user agent couldn't be read for its browser code", gU), nU = "unknown"
      }
      var UU, uU, FU, aU;
      return nU
    }

    function dU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const uU = `WGPU-${NU()}`,
        tU = (UU, tU) => {
          const {
            reason: pU,
            message: nU
          } = tU, NU = String(nU);
          if ((0, aU.q)(pU, NU)) return;
          const dU = {
            pipeline: null !== UU && void 0 !== UU ? UU : "",
            reason: String(pU),
            browserMessage: NU
          };
          Promise.resolve().then((() => FU(39312))).then((UU => {
            let {
              reportCrash: FU
            } = UU;
            FU({
              kind: "coreError",
              code: uU,
              site: gU,
              fatal: !1,
              message: `${dU.pipeline} ${dU.reason}: ${dU.browserMessage}`,
              details: dU,
              error: tU
            })
          })).catch((UU => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", UU)
          }))
        },
        pU = UU.createRenderPipelineAsync;
      UU.createRenderPipelineAsync = function(UU) {
        return pU.call(this, UU).catch((uU => {
          throw tU(UU.label, uU), uU
        }))
      };
      const nU = UU.createComputePipelineAsync;
      UU.createComputePipelineAsync = function(UU) {
        return nU.call(this, UU).catch((uU => {
          throw tU(UU.label, uU), uU
        }))
      }
    }
  },
  39278: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      h: () => NU
    });
    var tU = FU(139);
    let aU = !1;

    function gU() {
      let UU = null;
      try {
        return UU = document.createElement("canvas").getContext("webgl2"), null !== UU
      } catch {
        return !1
      } finally {
        try {
          var uU, FU;
          null === (uU = UU) || void 0 === uU || null === (FU = uU.getExtension("WEBGL_lose_context")) || void 0 === FU || FU.loseContext()
        } catch {}
      }
    }

    function pU() {
      "hidden" === document.visibilityState && (aU = !1, document.removeEventListener("visibilitychange", pU))
    }

    function nU() {
      aU || "visible" !== document.visibilityState || !(0, tU.o)() && !gU() || (aU = !0, document.addEventListener("visibilitychange", pU))
    }

    function NU() {
      return aU || gU()
    }
  },
  8308: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => yU,
      g: () => cU,
      j: () => PU,
      m: () => GU
    });
    var tU = FU(8310);
    const aU = 8,
      gU = 3,
      pU = 1,
      nU = 2,
      NU = 4,
      dU = 8,
      AU = 16,
      oU = 32,
      WU = 64,
      KU = 128,
      xU = 256,
      LU = 512,
      eU = 1024,
      bU = 2048,
      qU = 16384,
      CU = 32768,
      vU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tU.j, tU.i];

    function iU(UU) {
      if (!UU) return 0;
      const uU = vU.indexOf(UU);
      if (uU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return uU
    }

    function sU(UU) {
      if (0 === UU) return null;
      const uU = vU[UU];
      if (void 0 === uU) throw new Error(`${UU} is not a shader pack hook function id`);
      return uU
    }

    function GU(UU) {
      const uU = tU.e.length;
      return {
        strict: UU >= uU,
        program: tU.e[UU % uU]
      }
    }

    function PU(UU) {
      return Number(UU.strict) * tU.e.length + tU.e.indexOf(UU.program)
    }

    function hU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function EU(UU) {
      if (null === UU) return 0;
      if (UU === tU.j) return xU;
      if (UU === tU.i) return LU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function yU(UU) {
      const uU = {
        variantFlags: new Uint16Array(aU),
        hooks: new Uint8Array(aU * gU),
        moduleCodes: Array(aU).fill(""),
        reads: Array(2 * aU).fill("")
      };
      for (const FU of UU) {
        const UU = PU(FU.key),
          tU = (UU, uU) => null === FU.hooks.surface || FU.reads.fragment.includes(UU) ? 0 : uU;
        uU.variantFlags[UU] = (FU.sceneDepth ? pU : 0) | (FU.movesVertices ? nU : 0) | (FU.sunShadow ? NU : 0) | (FU.airShadow ? dU : 0) | (FU.discards ? AU : 0) | tU("localPosition", oU) | tU("enchantSpeed", WU) | tU("enchantTier", KU) | EU(FU.sky) | (FU.noise ? eU : 0) | (FU.stars ? bU : 0) | (FU.texel ? qU : 0) | (FU.skyCells ? CU : 0), uU.hooks[UU * gU] = iU(FU.hooks.vertex), uU.hooks[UU * gU + 1] = iU(FU.hooks.surface), uU.hooks[UU * gU + 2] = iU(FU.hooks.light), uU.moduleCodes[UU] = FU.moduleCode, uU.reads[2 * UU] = FU.reads.vertex.join(" "), uU.reads[2 * UU + 1] = FU.reads.fragment.join(" ")
      }
      return uU
    }

    function cU(UU) {
      const {
        hooks: uU,
        moduleCodes: FU,
        reads: aU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, oU) => {
        const WU = oU * gU;
        return {
          key: GU(oU),
          hooks: {
            vertex: sU(uU[WU]),
            surface: sU(uU[WU + 1]),
            light: sU(uU[WU + 2])
          },
          moduleCode: FU[oU],
          sceneDepth: 0 !== (UU & pU),
          sunShadow: 0 !== (UU & NU),
          airShadow: 0 !== (UU & dU),
          movesVertices: 0 !== (UU & nU),
          discards: 0 !== (UU & AU),
          sky: 0 !== (UU & xU) ? tU.j : 0 !== (UU & LU) ? tU.i : null,
          noise: 0 !== (UU & eU),
          stars: 0 !== (UU & bU),
          texel: 0 !== (UU & qU),
          skyCells: 0 !== (UU & CU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FU[oU]),
          reads: {
            vertex: hU(aU[2 * oU]),
            fragment: hU(aU[2 * oU + 1])
          }
        }
      }))
    }
  },
  39408: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => dU,
      D: () => nU,
      F: () => NU,
      H: () => pU,
      L: () => CU,
      P: () => eU,
      T: () => bU,
      U: () => qU,
      d: () => aU,
      f: () => tU,
      i: () => LU,
      l: () => KU,
      o: () => vU,
      r: () => AU,
      v: () => oU,
      z: () => gU
    });
    const tU = 3,
      aU = 0,
      gU = 1,
      pU = 2,
      nU = {
        uniform: 3,
        NK: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      NU = 10,
      dU = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      AU = {
        texture: 14,
        sampler: 15
      },
      oU = 256,
      WU = "BloxdPackInputs",
      KU = "bloxdPackInputs",
      xU = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      LU = 80;

    function eU() {
      const UU = xU.map((UU => {
          let {
            name: uU,
            type: FU
          } = UU;
          return `    ${uU}: ${FU},\n`
        })).join(""),
        uU = `@group(${tU})`,
        FU = AU;
      return `struct ${WU} {\n${UU}}\n${uU} @binding(${aU}) var<uniform> ${KU}: ${WU};\n${uU} @binding(${FU.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${uU} @binding(${FU.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function bU() {
      const UU = new Uint8Array(oU * oU * 4);
      for (let uU = 0; uU < UU.length; uU++) {
        let FU = uU ^ uU >>> 16;
        FU = Math.imul(FU, 2146121005), FU ^= FU >>> 15, FU = Math.imul(FU, 2221713035), UU[uU] = (FU ^ FU >>> 16) >>> 24
      }
      return UU
    }

    function qU(UU, uU) {
      const FU = new DataView(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, LU),
        [tU, aU, gU, pU, nU, NU] = xU;
      FU.setFloat32(tU.offset, uU.seconds, !0), FU.setUint32(aU.offset, uU.lit ? 1 : 0, !0);
      for (let dU = 0; dU < 3; dU++) FU.setInt32(gU.offset + 4 * dU, uU.renderOffset[dU], !0), FU.setFloat32(pU.offset + 4 * dU, uU.sunDirection[dU], !0), FU.setFloat32(nU.offset + 4 * dU, uU.eyePosition[dU], !0), FU.setFloat32(NU.offset + 4 * dU, uU.shadowDirection[dU], !0)
    }

    function CU(UU) {
      const uU = new Uint32Array(Math.max(1, UU.length));
      return UU.forEach(((UU, FU) => {
        let {
          id: tU,
          rotation: aU
        } = UU;
        uU[FU] = 65535 & tU | (3 & aU) << 16
      })), uU
    }
    const vU = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8310: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => gU,
      i: () => pU,
      j: () => aU,
      n: () => dU,
      q: () => AU,
      t: () => nU,
      w: () => NU
    });
    const tU = ["terrain", "liquid", "model", "sky"],
      aU = "bloxdSkyLight",
      gU = "bloxdSky",
      pU = "bloxdDefaultSkyLight";

    function nU() {
      const UU = [];
      for (const uU of [!1, !0])
        for (const FU of tU) UU.push({
          strict: uU,
          program: FU
        });
      return UU
    }

    function NU(UU) {
      return `${UU.strict?"strict":"allow"}.${UU.program}`
    }

    function dU(UU) {
      return !UU.hooks.vertex && !UU.hooks.surface && !UU.hooks.light
    }

    function AU(UU, uU) {
      return "off" !== uU && (null === UU || UU.some((UU => UU.key.strict === ("strict" === uU) && !dU(UU))))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);