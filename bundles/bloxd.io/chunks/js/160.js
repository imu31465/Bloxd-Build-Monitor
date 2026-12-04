export const id = 160;
export const ids = [160];
export const modules = {
  36243: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      g: () => uF
    });
    var KF = IF(922),
      sF = IF(804),
      AF = IF(36251);

    function uF() {
      var FF, cF, IF;
      return null !== (FF = (0, KF.l)(null !== (cF = null === (IF = (0, sF.l)()) || void 0 === IF ? void 0 : IF.renderer) && void 0 !== cF ? cF : null, (0, sF.j)())) && void 0 !== FF ? FF : "unknown"
    }

    function iF(FF, cF, IF, KF, sF) {
      const uF = null === cF ? "untimed" : `${Math.round(cF)} ms`;
      return `frames stalled, ${IF}, gpu ${(0,AF.d)(sF)}, blocking ${uF}, drawn ${Math.round(FF)} ms apart, timers ${KF.timers}, timer gap ${Math.round(KF.longestGapMs)} ms`
    }
  },
  39103: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF
    });
    var KF = IF(10942),
      sF = IF(8304),
      AF = IF(39112);
    const uF = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      iF = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function bF(FF, cF) {
      if (FF instanceof sF.g) return {
        at: uF[cF],
        code: 0
      };
      const IF = (0, KF.i)(FF),
        bF = "number" === typeof IF ? IF : 0;
      return null !== (0, AF.e)(bF).name ? {
        at: "refused",
        code: bF
      } : {
        at: iF[cF],
        code: bF
      }
    }
  },
  10942: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      h: () => bF,
      i: () => uF,
      j: () => rF,
      k: () => GF,
      o: () => QF,
      r: () => kF
    });
    var KF = IF(879),
      sF = IF(5949);

    function AF(FF) {
      return uF(FF) === KF.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function uF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }
    const iF = new Set([KF.c.failedConnectionArgs.code, KF.c.failedConnectionArgs2.code, KF.c.failedConnectionArgs4.code, KF.c.failedConnectionArgs5.code]);

    function bF(FF) {
      return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && iF.has(FF.code)
    }
    let oF = 0;

    function rF() {
      return oF++, 1 === oF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function GF(FF) {
      var cF;
      return null !== (cF = Object.keys(sF.c).find((cF => sF.c[cF] === FF))) && void 0 !== cF ? cF : null
    }

    function kF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const QF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36251: (FF, cF, IF) => {
    function KF(FF) {
      return String(FF).replace(/\d/g, (FF => String.fromCharCode(97 + Number(FF))))
    }
    IF.d(cF, {
      d: () => KF
    })
  },
  39112: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      e: () => bF,
      i: () => uF,
      l: () => sF
    });
    var KF = IF(879);

    function sF(FF) {
      const cF = FF.endsWith(KF.m);
      return {
        text: (cF ? FF.slice(0, -KF.m.length) : FF) || null,
        dropsCache: cF
      }
    }
    const AF = "Either your internet isn't working or this is a bug.";

    function uF(FF, cF) {
      const IF = bF(FF);
      return null !== IF.name && "" === KF.c[IF.name].text && null !== cF ? cF : IF.reason
    }
    const iF = "You were removed from the game.";

    function bF(FF) {
      var cF;
      let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sF = null !== (cF = Object.keys(KF.c).find((cF => KF.c[cF].code === FF))) && void 0 !== cF ? cF : null;
      if (null === sF) return {
        code: FF,
        name: sF,
        reason: null !== IF && void 0 !== IF ? IF : `${AF}\nCode: ${FF}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: uF,
        canReconnect: bF = !1
      } = KF.c[sF], oF = FF === KF.c.outdatedVersion.code || FF === KF.c.loadRecaptchaError.code;
      return {
        code: FF,
        name: sF,
        reason: "" !== uF ? uF : null !== IF && void 0 !== IF ? IF : FF === KF.c.gameOrPluginKick.code ? iF : `Code: ${FF}`,
        canReconnect: bF,
        automaticallyReconnect: FF === KF.c.customGameUpdated.code || FF === KF.c.duplicateLobbyNameError.code,
        requiresRefresh: oF
      }
    }
  },
  39055: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      d: () => rF,
      e: () => uF,
      i: () => sF,
      l: () => iF,
      p: () => oF
    });
    class KF extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sF(FF) {
      return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
    }
    const AF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function uF(FF) {
      var cF;
      return FF instanceof WebAssembly.RuntimeError || FF instanceof KF || sF(FF) && AF.test(null !== (cF = FF.stack) && void 0 !== cF ? cF : "")
    }

    function iF(FF, cF) {
      if (uF(FF)) throw FF;
      console.error(cF, FF)
    }

    function bF(FF, cF, IF, sF, AF) {
      if (cF % sF !== 0 || cF + IF > FF.byteLength) throw new KF(`${AF}: ${IF} bytes at ${cF}, ${sF}-aligned, outside ${FF.byteLength} bytes of memory`)
    }

    function oF(FF, cF, IF, KF, sF) {
      return 0 === IF ? null : (bF(cF, IF, KF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, sF), new FF(cF, IF, KF))
    }

    function rF(FF, cF, IF, KF, sF) {
      return 0 === cF ? null : (bF(FF, cF, IF, KF, sF), new DataView(FF, cF, IF))
    }
  },
  38960: (FF, cF, IF) => {
    IF.d(cF, {
      D: () => Ac,
      F: () => vF,
      G: () => oc,
      H: () => bc,
      I: () => uc,
      K: () => Gc,
      M: () => kc,
      P: () => Mc,
      T: () => rc,
      V: () => ic,
      X: () => Qc,
      Y: () => dF,
      _: () => Jc,
      ab: () => tc,
      cb: () => XF,
      e: () => PF,
      eb: () => yF,
      g: () => ec,
      h: () => xc,
      i: () => Vc,
      m: () => fc,
      q: () => Bc,
      r: () => pc,
      s: () => Rc,
      v: () => Cc,
      z: () => Kc
    });
    var KF = IF(440),
      sF = IF(920),
      AF = IF(922),
      uF = IF(26),
      iF = IF(4290),
      bF = IF(1066),
      oF = IF(5841),
      rF = IF(4422),
      GF = IF(4453),
      kF = IF(120),
      QF = IF(810),
      YF = IF(996),
      zF = IF(49),
      BF = IF(988),
      JF = IF(789),
      SF = IF(1018),
      VF = IF(1122),
      tF = IF(980),
      RF = IF(804),
      pF = IF(796),
      fF = IF(6512),
      MF = IF(38968),
      eF = IF(1180),
      DF = IF(38977),
      LF = IF(38979),
      CF = IF(36377),
      xF = IF(38987),
      aF = IF(38991);
    const qF = "bloxd-webgpuOffAfterLoss",
      PF = "context:webgl",
      TF = "probe:threw";

    function dF(FF) {
      return FF.includes("Web page caused context loss and was blocked")
    }

    function XF() {
      const FF = document.createElement("canvas");
      let cF = "";
      FF.addEventListener("webglcontextcreationerror", (FF => {
        cF = FF.statusMessage
      }));
      try {
        var IF, KF;
        null === (IF = FF.getContext("webgl")) || void 0 === IF || null === (KF = IF.getExtension("WEBGL_lose_context")) || void 0 === KF || KF.loseContext()
      } catch (sF) {
        return String(sF)
      }
      return cF
    }

    function yF(FF) {
      let cF;
      try {
        cF = FF.getContext("webgl", {
          powerPreference: RF.d
        })
      } catch {
        cF = null
      }
      if (null === cF) return null;
      let IF = null;
      try {
        const FF = cF.getParameter(cF.MAX_TEXTURE_SIZE);
        IF = "number" === typeof FF && FF > 0 ? FF : null
      } catch {
        IF = null
      }
      try {
        var KF;
        null === (KF = cF.getExtension("WEBGL_lose_context")) || void 0 === KF || KF.loseContext()
      } catch {}
      return IF
    }
    const lF = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function HF() {
      return "ios" === (0, kF.getOperatingSystem)() ? "ios" : "other"
    }
    const OF = "mali_valhall",
      UF = "mali_bifrost";
    const hF = new Set(["nvidia_pre_turing"]),
      mF = new Set(["intel_gen7_8"]),
      nF = new Set(["intel_gen11"]);
    const ZF = new Set(["powervr_rogue"]);

    function jF(FF, cF, IF) {
      return lF.has(FF) ? "android_arm" === FF && cF === UF ? "bifrost_webgl2" : "android_arm" === FF && cF === OF && "mobileAndroid" !== IF ? "webgpu_default" : "webgl_default" : null
    }

    function NF(FF) {
      return function(FF) {
        try {
          return FF()
        } catch {
          return null
        }
      }((() => {
        var cF, IF, KF, uF;
        const iF = null !== (cF = null === (IF = FF.info) || void 0 === IF ? void 0 : IF.vendor) && void 0 !== cF ? cF : "";
        return "windows" === (0, kF.getOperatingSystem)() && "" !== iF && "intel" !== (0, kF.normaliseGpuVendor)(iF) ? null : ((0, kF.seedGpuVendor)(iF), (0, VF.i)() ? "webgl_default" : jF((0, sF.h)(), function(FF, cF, IF) {
          return IF !== UF || "" !== FF && !(0, AF.p)(FF, UF) ? (0, AF.g)(FF, cF) : UF
        }(iF, null !== (KF = null === (uF = FF.info) || void 0 === uF ? void 0 : uF.architecture) && void 0 !== KF ? KF : "", (0, AF.r)()), QF.siteUsed))
      }))
    }

    function wF() {
      var FF;
      return {
        gpu: null !== (FF = navigator.gpu) && void 0 !== FF ? FF : null,
        webgl2: xF.h,
        webgl1: () => function(FF) {
          let cF, IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MF.c;
          try {
            cF = FF.getContext("webgl")
          } catch {
            cF = null
          }
          if (null === cF) return [PF];
          const KF = [];
          try {
            for (const sF of IF.extensions) null === cF.getExtension(sF) && KF.push(sF);
            for (const [sF, AF] of Object.entries(IF.limits)) {
              const FF = cF[sF],
                IF = "number" === typeof FF ? cF.getParameter(FF) : null;
              ("number" !== typeof IF || IF < AF) && KF.push(`limit:${sF}`)
            }
            const FF = cF.getShaderPrecisionFormat(cF.VERTEX_SHADER, cF.HIGH_FLOAT);
            (null === FF || FF.precision < IF.vertexHighFloatBits) && KF.push("precision:vertex_high_float")
          } catch {
            KF.push(TF)
          }
          try {
            var sF;
            null === (sF = cF.getExtension("WEBGL_lose_context")) || void 0 === sF || sF.loseContext()
          } catch {}
          return KF
        }(document.createElement("canvas")),
        webgl1First: () => gF((() => function(FF, cF) {
          if ("chrome_os" !== FF) return !1;
          const IF = cF();
          return null !== IF && ZF.has((0, AF.k)(IF.vendor, IF.renderer))
        }((0, kF.getOperatingSystem)(), RF.y))),
        offAfterLoss: FF => gF((() => FF ? (0, BF.Q)() : uF.c.isWebGpuOffAfterLoss())),
        fewWasmMemories: tF.h,
        oldIntelDriver: FF => gF((() => (0, JF.m)(FF))),
        intelGen9: FF => gF((() => (0, JF.z)(FF))),
        storeIntelGen9Verdict: FF => {
          zF.g.setItem(JF.Q, FF)
        },
        gpuClassWebGlArm: NF,
        storeGpuClassVerdict: FF => {
          zF.g.setItem(JF.M, FF)
        },
        gpuClassOnWebGl: FF => (0, SF.c)(FF),
        webGlDefaultFamily: FF => {
          var cF;
          const IF = (0, AF.g)(FF.vendor, FF.architecture);
          return function(FF, cF) {
            return mF.has(cF) || "chrome_os" === FF && nF.has(cF)
          }(null !== (cF = (0, kF.pageOperatingSystem)()) && void 0 !== cF ? cF : "other", IF)
        },
        storeWebGlDefaultFamilyVerdict: FF => {
          zF.g.setItem(JF.V, FF)
        },
        override: () => EF(),
        claimed: () => {
          const FF = WF((0, bF.i)());
          return "webgpu" === FF && (0, VF.i)() ? null : FF
        },
        webGpuSetting: () => {
          if ((0, VF.i)()) return null;
          const FF = zF.g.getItem(KF.tc);
          return "boolean" === typeof FF ? FF : null
        },
        heldBack: () => SF.f,
        storeHoldbackSpared: FF => {
          zF.g.setItem(JF.H, FF)
        },
        intelGen9OnWebGl: () => SF.i,
        xY: () => gF((() => (0, GF.g)(kF.featureFlags.settings.canUseShaderPacks))),
        windows: () => gF((() => "windows" === (0, kF.getOperatingSystem)())),
        defaultCompatibility: CF.d
      }
    }

    function EF() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, iF.o)("render") && "webgl1" === (0, iF.k)("renderer")) return "webgl1";
      const cF = [() => new URLSearchParams(window.location.search).get(rF.d), () => zF.g.getItem(rF.f), () => {
        const cF = localStorage.getItem(qF);
        return null !== cF && FF && localStorage.removeItem(qF), "1" === cF ? "webgl2" : null
      }];
      for (const IF of cF) {
        let FF = null;
        try {
          FF = WF(IF())
        } catch {}
        if (null !== FF) return FF
      }
      return null
    }

    function gF(FF) {
      try {
        return FF()
      } catch {
        return !1
      }
    }

    function WF(FF) {
      return "lite" === FF ? "webgpu" : "webgl2" === FF || "babylon" === FF ? "webgl" : null
    }

    function vF(FF) {
      return "none" === FF || "compatibility_mode" === FF
    }
    async function Fc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wF();
      const cF = await async function(FF) {
        const cF = Ic(FF),
          {
            source: IF
          } = cF,
          KF = !cF.asked,
          sF = "gpu" in cF && cF.heldBack,
          uF = function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return sF && !vF(FF) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: IF
            } : {
              reason: FF,
              adapter: cF,
              source: IF
            }
          };
        if (!("gpu" in cF)) return uF(cF.refused);
        let iF;
        try {
          iF = await (0, eF.i)((0, pF.m)(cF.gpu, {
            compatibility: cc(FF, cF)
          }), Dc, `requestAdapter didn't settle in ${Dc/1e3} s`)
        } catch {
          return uF("adapter_error")
        }
        if ("string" === typeof iF) return uF(iF);
        const {
          adapter: bF,
          compatibility: oF
        } = iF, rF = (0, pF.c)(bF);
        if ((0, pF.i)(bF)) return uF("software_adapter", rF);
        const GF = FF.windows() && function(FF) {
          return hF.has((0, AF.g)(FF.vendor, FF.architecture))
        }(rF);
        if (FF.storeHoldbackSpared(GF), sF && !GF) return uF("webgl_holdback");
        const kF = FF.intelGen9(bF);
        FF.storeIntelGen9Verdict(kF);
        const QF = kF ? null : FF.gpuClassWebGlArm(bF);
        FF.storeGpuClassVerdict(null !== QF && void 0 !== QF && QF);
        const YF = FF.webGlDefaultFamily(rF);
        if (FF.storeWebGlDefaultFamilyVerdict(YF), KF && FF.oldIntelDriver(bF)) return uF("old_intel_driver", rF);
        if ("default" === IF && kF && FF.intelGen9OnWebGl()) return uF("intel_gen9", rF);
        if ("default" === IF && null !== QF && FF.gpuClassOnWebGl(QF)) return uF("gpu_class_webgl", rF);
        if ("default" === IF && YF) return uF("gpu_wasm_arm", rF);
        return uF(oF ? "compatibility_mode" : "none", rF)
      }(FF);
      if (vF(cF.reason)) return {
        backend: "webgpu",
        ...cF
      };
      const IF = "webgl1" === FF.override(),
        KF = "not_requested" === cF.reason && ("override" === cF.source || "claim" === cF.source),
        sF = !IF && !KF && FF.webgl1First();
      if (!IF && !sF && FF.webgl2()) return {
        backend: "webgl",
        ...cF
      };
      const uF = FF.webgl1();
      return 0 === uF.length ? {
        backend: "webgl1",
        ...cF
      } : sF && FF.webgl2() ? {
        backend: "webgl",
        ...cF
      } : {
        missing: uF
      }
    }

    function cc(FF, cF) {
      let {
        source: IF,
        asked: KF
      } = cF;
      return KF || "default" === IF ? (0, CF.l)(KF, FF.defaultCompatibility) : void 0
    }

    function Ic(FF) {
      const cF = FF.override(),
        IF = FF.webGpuSetting(),
        KF = null === cF && !0 !== IF && FF.xY(),
        sF = null !== cF || null !== IF || KF ? null : FF.claimed(),
        AF = null !== cF ? "override" : !0 === IF ? "setting" : KF ? "pack" : !1 === IF ? "setting" : null !== sF ? "claim" : "default",
        uF = function(FF) {
          return "override" === FF || "setting" === FF
        }(AF);
      if ("webgl" === cF || "webgl1" === cF || "webgl" === sF || "setting" === AF && !1 === IF) return {
        source: AF,
        asked: uF,
        refused: "not_requested"
      };
      if (!FF.gpu) return {
        source: AF,
        asked: uF,
        refused: "no_webgpu_api"
      };
      const iF = "default" === AF && FF.heldBack();
      if (iF && !FF.windows()) return {
        source: AF,
        asked: uF,
        refused: "webgl_holdback"
      };
      const bF = uF ? null : FF.offAfterLoss("pack" === AF) ? "off_after_loss" : FF.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== bF ? {
        source: AF,
        asked: uF,
        refused: iF ? "webgl_holdback" : bF
      } : {
        source: AF,
        asked: uF,
        heldBack: iF,
        gpu: FF.gpu
      }
    }

    function Kc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...wF(),
          override: () => EF(!1)
        },
        cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kF.isWebKit,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HF;
      try {
        if (!cF()) return !1;
        const KF = Ic(FF);
        if (!("gpu" in KF) || KF.heldBack) return !1;
        const sF = "default" === KF.source ? jF(IF(), "apple", QF.siteUsed) : null;
        return null === sF || !FF.gpuClassOnWebGl(sF)
      } catch (KF) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", KF), !1
      }
    }
    let sc = !1;
    async function Ac(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wF();
      if (null === FF) return null;
      const IF = await Fc(cF);
      return sc = !("missing" in IF) && "webgpu" === IF.backend && "claim" === IF.source, "missing" in IF ? IF : {
        ...IF,
        load: FF[IF.backend]
      }
    }
    async function uc(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wF().gpu,
        KF = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== FF.backend) return !1;
      const sF = zc(FF, cF, "indirectDraws", "off", "on");
      if (null !== sF) return sF;
      if (null !== FF.adapter && (0, JF.B)(FF.adapter, KF)) return !0;
      if (null === IF) return !1;
      try {
        var AF;
        const FF = await (0, eF.i)(IF.requestAdapter({
          powerPreference: "low-power"
        }).then((async FF => (null !== FF && await (0, pF.g)(FF), FF))), Dc, `the low-power requestAdapter didn't settle in ${Dc/1e3} s`);
        return (0, JF.B)(null !== (AF = null === FF || void 0 === FF ? void 0 : FF.info) && void 0 !== AF ? AF : {}, KF)
      } catch (uF) {
        return uF instanceof eF.e
      }
    }

    function ic(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, kF.pageOperatingSystem)();
      if ("webgpu" !== FF.backend) return !1;
      const sF = zc(FF, cF, "terrainFetch", "texture", "storage");
      return null !== sF ? sF : null !== FF.adapter && ((0, JF.t)(FF.adapter, IF) || (0, JF.s)(FF.adapter, KF))
    }

    function bc(FF, cF) {
      if ("webgpu" !== FF.backend) return !1;
      const IF = zc(FF, cF, "skyOrder", "early", "last");
      return null !== IF ? IF : null !== FF.adapter && (0, AF.g)(FF.adapter.vendor, FF.adapter.architecture) === OF
    }

    function oc(FF, cF) {
      if ("webgpu" !== FF.backend) return !1;
      const IF = zc(FF, cF, "uploadCopies", "off", "on");
      return null !== IF ? IF : null !== FF.adapter && "powervr_rogue" === (0, AF.g)(FF.adapter.vendor, FF.adapter.architecture)
    }

    function rc(FF, cF, IF) {
      if ("webgpu" !== FF.backend) return !1;
      const KF = zc(FF, cF, "sceneDepth", "off", "on");
      return null !== KF ? KF : null !== FF.adapter && (0, JF.x)(FF.adapter, IF)
    }

    function Gc(FF, cF) {
      return "webgl" === FF.backend ? zc(FF, cF, "instancedTerrain", "1", "0") : null
    }

    function kc(FF, cF) {
      return "webgl" === FF.backend ? zc(FF, cF, "lifeformFold", "1", "0") : null
    }

    function Qc(FF, cF) {
      return "webgpu" !== FF.backend || cF && (null === FF.adapter || !(0, BF.T)(FF.adapter))
    }

    function Yc(FF, cF, IF, KF) {
      const sF = new URLSearchParams(cF).get(IF),
        AF = null !== sF && void 0 !== sF ? sF : null === FF ? null : (0, bF.f)(IF);
      return null !== AF && KF(AF) ? (sc ||= null === sF && "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), AF) : null
    }

    function zc(FF, cF, IF, KF, sF) {
      const AF = Yc(FF, cF, IF, (FF => FF === KF || FF === sF));
      return null === AF ? null : AF === KF
    }

    function Bc(FF) {
      return null !== FF && "missing" in FF
    }

    function Jc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !tc(),
        IF = arguments.length > 2 ? arguments[2] : void 0;
      return cF ? function(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF.c,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const KF = "start_failed" === FF || "pipeline_failed" === FF,
            sF = (0, aF.i)(FF, IF),
            AF = cF.turnOffWebGpuAfterDeviceLoss(KF ? "visible" : (0, BF.m)((0, YF.i)()), KF, sF);
          return sc && (0, bF.u)("webgpuLoss"), cF.isWebGpuOffAfterLoss() && "webgpu" === WF(zF.g.getItem(rF.f)) && zF.g.removeItem(rF.f), (0, iF.o)("webgpuloss") && (0, oF.e)((cF => {
            var IF;
            cF.noteWebGpuLoss("wasm", AF ? FF : `${FF}, which storage didn't keep`, null !== (IF = sF.message) && void 0 !== IF ? IF : null)
          })), AF
        } catch {
          return !1
        }
      }(FF, uF.c, IF) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Sc = "framePacing";

    function Vc(FF, cF) {
      const IF = Yc("webgpu" === (null === cF || void 0 === cF ? void 0 : cF.backend) ? cF : null, FF, Sc, (FF => /^\d{1,9}$/.test(FF)));
      return null === IF ? void 0 : Number(IF)
    }

    function tc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === WF(new URLSearchParams(FF).get(rF.d))
      } catch {
        return !1
      }
    }

    function Rc(FF) {
      return !!pc(FF) || FF instanceof Error && !(FF instanceof WebAssembly.RuntimeError) && FF.message.startsWith(`${fF.n.RenderSurfaceUnusable}:`)
    }

    function pc(FF) {
      const {
        name: cF,
        message: IF
      } = null !== FF && void 0 !== FF ? FF : {};
      return "InvalidStateError" === cF && "string" === typeof IF && IF.startsWith("GPUDevice.")
    }

    function fc(FF) {
      const cF = FF;
      return "function" === typeof cF.LuF && "function" === typeof cF.auF ? cF : null
    }

    function Mc(FF) {
      return "function" === typeof FF.pJ ? FF : null
    }
    const ec = "openRenderer";
    const Dc = 5e3,
      Lc = 15e3;

    function Cc(FF, cF, IF, KF, sF, AF) {
      return (0, eF.i)(function(FF, cF, IF, KF, sF, AF) {
        const uF = (0, DF.f)(FF, cF, (() => FF.pJ(IF, KF, sF, AF.indirectHangs, AF.storagePullBreaks, AF.splitPassBreaks, AF.earlySky, AF.instancedTerrain, AF.cellLight, AF.framesAhead, AF.webGpuRestores, AF.bufferCopiesCrash, AF.khrWarmLinks, AF.heldFrames, AF.lifeformFold))),
          {
            firstVertex: iF
          } = AF;
        return void 0 === iF ? uF : uF.then((FF => ((0, LF.c)(IF, iF), FF)))
      }(FF, cF, IF, KF, sF, AF), Lc, `${fF.n.RenderSurfaceUnusable}: the renderer didn't open in ${Lc/1e3} s`, ac)
    }
    async function xc(FF, cF, IF, KF, sF, AF) {
      if ("function" !== typeof FF.giF) throw new Error("this core has no set_renderer");
      const uF = await Cc(cF, ec, IF, sF, KF, AF);
      try {
        FF.giF(uF)
      } catch (iF) {
        throw ac(uF), iF
      }
    }

    function ac(FF) {
      try {
        FF.free()
      } catch {}
    }
  },
  39161: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = {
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
  39037: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => YF,
      e: () => zF,
      g: () => kF,
      j: () => GF
    });
    const KF = 2e3,
      sF = "unavailable";
    let AF = () => Promise.resolve().then((() => IF(2070))),
      uF = null,
      iF = null,
      bF = oF();

    function oF() {
      let FF = () => {};
      return {
        promise: new Promise((cF => {
          FF = () => {
            cF(null)
          }
        })),
        resolve: FF
      }
    }

    function rF() {
      if (null === uF) {
        const FF = AF();
        uF = FF, FF.then((cF => {
          uF === FF && (iF = cF)
        }), (() => {
          uF === FF && (uF = null)
        }))
      }
      return uF
    }

    function GF() {
      rF().catch((() => {}))
    }

    function kF() {
      bF.resolve()
    }

    function QF(FF, cF, IF, KF) {
      if (null === FF) return {
        errorKind: cF,
        fingerprint: sF,
        dedupe: `${cF}|${KF}`
      };
      const {
        fingerprint: AF
      } = FF.clientErrorKey(cF, IF, KF);
      return {
        errorKind: cF,
        fingerprint: AF,
        dedupe: AF
      }
    }

    function YF(FF, cF, IF, KF) {
      return null === iF ? KF ? (GF(), QF(null, FF, cF, IF)) : null : QF(iF, FF, cF, IF)
    }
    async function zF(FF, cF, IF) {
      let sF;
      const AF = new Promise((FF => {
        sF = setTimeout((() => {
          FF(null)
        }), KF)
      }));
      try {
        return QF(await Promise.race([rF(), AF, bF.promise]), FF, cF, IF)
      } catch {
        return QF(null, FF, cF, IF)
      } finally {
        clearTimeout(sF)
      }
    }
  },
  39033: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BUILT_IN_ANIMATIONS_SITE: () => cc,
      CAMERA_DIRECTOR_SITE: () => ic,
      CORE_ERRORS_SITE: () => nF,
      EVENT_OVERFLOW_SITE: () => Fc,
      FIRST_VIEW_SITE: () => sc,
      GraphicsLostError: () => AI,
      JOIN_SITE: () => jF,
      LEAVE_SITE: () => NF,
      MAIN_THREAD_SITE: () => Ac,
      MODEL_FEED_SITE: () => wF,
      MODEL_POOL_SITE: () => EF,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => rc,
      NON_FATAL_REPORTS_PER_SESSION: () => xc,
      PREVIEW_ANIMATIONS_SITE: () => vF,
      RENDER_RELOAD_SITE: () => WF,
      REQUEST_DEVICE_SITE: () => uc,
      TEXTURE_NAMES_SITE: () => gF,
      TEXTURE_PACK_FEED_SITE: () => Ic,
      TEXTURE_PACK_SWAP_SITE: () => Kc,
      TurnstilePageError: () => BI,
      WASM_LOAD_SITE: () => ZF,
      countRenderLost: () => vI,
      crashError: () => Xc,
      crashReportsSettled: () => jc,
      deviceLossFields: () => Wc,
      deviceLossWords: () => wI,
      flushCrashReports: () => nc,
      joinFailureCode: () => JI,
      loadRecoveryCode: () => rI,
      lokiTransport: () => Qc,
      modelFailureCode: () => MI,
      readTrap: () => cI,
      renderLoss: () => WI,
      renderReloadMessage: () => EI,
      reportCameraDirectorFault: () => nI,
      reportCoreErrors: () => Ec,
      reportCrash: () => yc,
      reportDataLoadFailure: () => AK,
      reportDisconnect: () => pI,
      reportDroppedRequiredLimits: () => kI,
      reportEventOverflow: () => qI,
      reportFirstViewNoTerrain: () => HI,
      reportFirstViewUnshown: () => OI,
      reportLightFault: () => dI,
      reportLoadRecovery: () => GI,
      reportLoadReload: () => YI,
      reportMainStall: () => UI,
      reportMemoryShed: () => yI,
      reportModelFailure: () => eI,
      reportModelPoolFailure: () => DI,
      reportModelsModuleRetry: () => LI,
      reportNoBackendRetry: () => bI,
      reportPageJoinFailure: () => VI,
      reportReconnectGaveUp: () => fI,
      reportRenderRecovery: () => Uc,
      reportRenderReload: () => IK,
      reportReplayFault: () => mI,
      reportStaleBuildReload: () => iK,
      reportStoppedCore: () => KI,
      reportTerrainTextureFailure: () => KK,
      reportTexturePackFeedLoadFailure: () => xI,
      reportTexturePackKeptOut: () => aI,
      reportUnstreamedCoreLoad: () => zI,
      reportUnusedSeat: () => RI,
      reportWorkerLost: () => PI,
      reportWorkerStartTimeout: () => hI,
      reportWorldgenGaveUp: () => XI,
      reportWorldgenLoadFailure: () => CI,
      reportWorldgenWorkerLost: () => TI,
      resetCrashReports: () => Nc,
      setCrashAdPreload: () => pc,
      setCrashBackend: () => Rc,
      setCrashScreen: () => Sc,
      setCrashTransport: () => Bc,
      showCrash: () => II,
      showJoinFailure: () => SI,
      showUnsupported: () => uI,
      unknownSkyWords: () => wc,
      unsupportedCrashScreen: () => iI,
      warmCrashCounts: () => Hc
    });
    var KF = IF(759),
      sF = IF(137),
      AF = IF(859),
      uF = IF(1582),
      iF = IF(1516),
      bF = IF(2090),
      oF = IF(922),
      rF = IF(2085),
      GF = IF(5538),
      kF = IF(39037),
      QF = IF(6506),
      YF = IF(39046),
      zF = IF(36251),
      BF = IF(2795),
      JF = IF(36243),
      SF = IF(5697),
      VF = IF(810),
      tF = IF(804),
      RF = IF(2797),
      pF = IF(8304),
      fF = IF(1180),
      MF = IF(39051),
      eF = IF(39071),
      DF = IF(39086),
      LF = IF(39094),
      CF = IF(39098),
      xF = IF(39012),
      aF = IF(2727),
      qF = IF(2729),
      PF = IF(39135),
      TF = IF(39078),
      dF = IF(39157),
      XF = IF(39163),
      yF = IF(1032),
      lF = IF(5039),
      HF = IF(38735),
      OF = IF(38977),
      UF = IF(38748),
      hF = IF(39171);
    const mF = "[bloxd-wasm-client]",
      nF = "coreErrors",
      ZF = "wasmLoad",
      jF = "join",
      NF = "leave",
      wF = "modelFeed",
      EF = "modelWorkerPool",
      gF = "textureNames",
      WF = "renderReload",
      vF = "previewAnimations",
      Fc = "eventOverflow",
      cc = "builtInAnimations",
      Ic = "texturePackFeed",
      Kc = "texturePackSwap",
      sc = "firstView",
      Ac = "mainThread",
      uc = "requestDevice",
      ic = "cameraDirector",
      bc = 300,
      oc = 64,
      rc = 8;
    let Gc = 0;
    const kc = new Set,
      Qc = (FF, cF) => {
        const IF = fc[FF.kind],
          KF = {
            backend: Vc,
            adPreload: tc
          };
        if (null === IF) return void Yc(FF, cF, KF, null);
        const sF = (0, kF.d)(IF, FF.message, FF.code, FF.fatal);
        null === sF ? mc("Loki", (async () => {
          Yc(FF, cF, KF, await (0, kF.e)(IF, FF.message, FF.code))
        })) : Yc(FF, cF, KF, sF)
      };

    function Yc(FF, cF, IF, KF) {
      let {
        backend: sF,
        adPreload: AF
      } = IF;
      const {
        kind: uF,
        code: bF,
        site: oF,
        fatal: GF,
        details: kF
      } = FF;
      if (!GF)
        if (null === KF || (0, rF.c)(KF.errorKind) || kc.has(KF.dedupe)) {
          if (Gc >= rc) return;
          Gc++
        } else kc.add(KF.dedupe);
      const QF = {
        ...kF,
        kind: uF,
        code: bF,
        site: oF,
        fatal: String(GF),
        backend: sF
      };
      AF && (QF.adPreload = "true"), null !== KF && (QF.errorKind = KF.errorKind, QF.fingerprint = KF.fingerprint), cF instanceof Error && "string" === typeof cF.stack && (QF.causeStack = cF.stack.slice(0, 2e3)), (0, iF.nz)(Xc(FF, cF), QF)
    }
    let zc = Qc;

    function Bc(FF) {
      const cF = zc;
      return zc = FF, cF
    }
    let Jc = () => {};

    function Sc(FF) {
      const cF = Jc;
      return Jc = FF, cF
    }
    let Vc = "unpicked",
      tc = !1;

    function Rc(FF) {
      Vc = FF
    }

    function pc(FF) {
      tc = FF
    }
    const fc = {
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
      Mc = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      ec = new Set(["unstreamedLoad"]),
      Dc = new Set(["linkCensus", "linksReadAfterView"]);

    function Lc(FF) {
      return Dc.has(FF) || ec.has(FF)
    }
    let Cc = !1;
    const xc = 20,
      ac = new Map;
    let qc = 0,
      Pc = 0;
    const Tc = new Set,
      dc = new Set;

    function Xc(FF, cF) {
      const IF = Object.assign(new Error(`${FF.code}: ${FF.message}`), {
        name: "WasmClientCrash",
        cause: null !== cF && void 0 !== cF ? cF : void 0
      });
      return cF instanceof Error && cF.stack && (IF.stack = cF.stack), IF
    }

    function yc(FF) {
      var cF, KF;
      const {
        kind: sF,
        code: AF,
        site: uF,
        fatal: iF,
        message: oF,
        error: rF
      } = FF, GF = !1 !== FF.toTransport && !ec.has(sF), kF = !iF && GF && !Dc.has(sF), QF = {
        kind: sF,
        code: AF,
        site: uF,
        fatal: iF,
        message: oF,
        details: null !== (cF = FF.details) && void 0 !== cF ? cF : {}
      }, YF = `${AF}@${uF}${void 0===FF.instance?"":`#${FF.instance}`}${iF?"!":""}`, zF = (null !== (KF = ac.get(YF)) && void 0 !== KF ? KF : 0) + 1;
      if (ac.set(YF, zF), 1 === zF && (Lc(sF) || hc((() => {
          const cF = FF.countAs;
          void 0 === cF || Tc.has(cF.errorKind) ? (0, bF.j)(sF, AF, oF) : (0, bF.h)(cF.errorKind, cF.code, `${cF.error.name}: ${cF.error.message}`)
        }))), void 0 !== FF.countAs && 1 === zF && Oc(FF.countAs), zF > 1 ? 0 === (zF & zF - 1) && hc((() => {
          console.warn(`${mF} ${AF} at ${uF} reported ${zF} times`)
        })) : kF && qc >= xc ? hc((() => {
          console.warn(`${mF} ${sF} ${AF} at ${uF}: ${oF} (not sent: the session's ${xc} went)`, QF.details, null !== rF && void 0 !== rF ? rF : "")
        })) : (kF && qc++, function(FF, cF, KF, sF) {
          var AF, uF;
          const {
            kind: iF,
            code: oF,
            site: rF,
            fatal: GF,
            message: kF,
            details: QF
          } = FF;
          hc((() => {
            (GF ? console.error : console.warn)(`${mF} ${iF} ${oF} at ${rF}: ${kF}`, QF, null !== cF && void 0 !== cF ? cF : "")
          }));
          const YF = Mc[iF],
            zF = null !== (AF = null !== (uF = fc[iF]) && void 0 !== uF ? uF : YF) && void 0 !== AF ? AF : null;
          sF || null === zF || lc((async () => {
            const {
              reportCappedWasmFailure: cF,
              reportUncappedWasmFailure: KF,
              reportWasmFailure: sF
            } = await IF.e(236).then((() => IF(36235))), AF = Dc.has(iF) ? KF : void 0 === YF ? sF : cF, uF = function(FF) {
              let {
                kind: cF,
                site: IF,
                fatal: KF,
                details: sF
              } = FF;
              if ("crash" !== cF) return;
              return {
                ...sF,
                site: IF,
                fatal: String(KF)
              }
            }(FF), rF = () => {
              void 0 === uF ? AF(zF, kF, oF) : AF(zF, kF, oF, uF)
            };
            Lc(iF) ? (0, bF.c)(rF) : rF()
          }));
          KF && hc((() => {
            zc(FF, cF)
          }))
        }(QF, rF, GF, void 0 !== FF.countAs)), iF) {
        var BF;
        const cF = null !== (BF = FF.screen) && void 0 !== BF ? BF : {
          text: (0, XF.f)(QF, !0),
          reload: !0,
          stillBlocked: null
        };
        hc((() => {
          Jc(cF)
        }))
      }
      return QF
    }

    function lc(FF) {
      mc("counts", (async () => {
        const {
          peekVisitSessionId: cF
        } = await Promise.resolve().then((() => IF(1048)));
        null !== cF() && (await FF(), Cc = !0)
      }))
    }

    function Hc() {
      Promise.all([Promise.resolve().then((() => IF(1048))), IF.e(236).then((() => IF(36235)))]).catch((FF => {
        console.warn(`${mF} the counts' modules didn't load ahead`, FF)
      }))
    }

    function Oc(FF) {
      Tc.has(FF.errorKind) || (Tc.add(FF.errorKind), lc((async () => {
        const {
          reportClientError: cF
        } = await Promise.resolve().then((() => IF(2065)));
        cF(FF.errorKind, FF.error, FF.code, !0, void 0, FF.fields)
      })))
    }

    function Uc(FF, cF) {
      mc("render_lost", (async () => {
        const [{
          reportClientError: KF
        }, {
          CAPPED_COUNTS_VISIT_CAP: sF
        }] = await Promise.all([Promise.resolve().then((() => IF(2065))), IF.e(236).then((() => IF(36235)))]);
        KF("render_lost", cF, FF, !0, sF)
      }))
    }

    function hc(FF) {
      try {
        FF()
      } catch (cF) {
        try {
          console.warn(`${mF} could not send a report`, cF)
        } catch {}
      }
    }

    function mc(FF, cF) {
      try {
        const IF = cF().catch((cF => {
          console.warn(`${mF} could not send the report to ${FF}`, cF)
        })).finally((() => {
          dc.delete(IF)
        }));
        dc.add(IF)
      } catch (IF) {
        console.warn(`${mF} could not send the report to ${FF}`, IF)
      }
    }
    async function nc(FF) {
      let cF;
      (0, kF.g)();
      const IF = new Promise((IF => {
        cF = setTimeout(IF, FF)
      }));
      await Promise.race([Zc(), IF]), clearTimeout(cF)
    }
    async function Zc() {
      if (await Promise.allSettled([...dc]), Cc) try {
        const {
          flushClientAnalyticsEvents: FF
        } = await Promise.resolve().then((() => IF(1752)));
        await FF()
      } catch (FF) {
        console.warn(`${mF} could not send the counts`, FF)
      }
    }
    async function jc() {
      for (; dc.size > 0;) await Promise.allSettled([...dc])
    }

    function Nc() {
      ac.clear(), qc = 0, Cc = !1, Gc = 0, kc.clear(), Pc = 0, Tc.clear(), (0, YF.s)()
    }

    function wc(FF) {
      const cF = "object" === typeof FF && null !== FF ? FF.type : FF;
      return "string" !== typeof cF ? "sky not named" : `sky ${JSON.stringify(Array.from(cF).slice(0,oc).join(""))}`
    }

    function Ec(FF, cF, IF, KF) {
      Pc += cF;
      for (const {
          code: iF,
          detail: bF
        }
        of FF) {
        var sF, AF, uF;
        const FF = (0, QF.Yd)(iF),
          cF = (0, YF.j)(iF, bF),
          oF = cF ? "CORE-RenderLinkPending" : `CORE-${FF}`,
          rF = (0, YF.c)(iF, bF),
          GF = null === KF || void 0 === KF ? void 0 : KF(iF, bF),
          kF = void 0 !== (null === rF || void 0 === rF ? void 0 : rF.gpuDetails),
          BF = kF ? null === (sF = (0, tF.v)()) || void 0 === sF ? void 0 : sF.renderer : void 0,
          JF = kF ? ` ${(0,YF.l)()}` : "",
          SF = Array.from([BF && `gpu ${(0,zF.d)(BF)}`, GF].filter(Boolean).join("; ")).slice(0, bc).join(""),
          VF = `core error ${FF}${null!==(AF=null===rF||void 0===rF?void 0:rF.words)&&void 0!==AF?AF:""}${JF}${SF?`: ${SF}`:""}`,
          RF = {
            errorCode: String(iF),
            detail: String(bF),
            droppedBefore: String(Pc),
            wasmBuild: IF.wasm,
            clientVersion: IF.client,
            ...null === rF || void 0 === rF ? void 0 : rF.gpuDetails,
            ...Wc(iF, bF)
          };
        null !== rF && (0, YF.q)(rF) ? hc((() => {
          console.warn(`${mF} coreError ${oF}: ${VF} (not sent: the session's render warnings of its kind went)`, RF)
        })) : gc(iF) ? hc((() => {
          console.warn(`${mF} coreError ${oF}: ${VF} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, RF)
        })) : yc({
          kind: cF ? "recovered" : FI(iF, bF),
          code: oF,
          site: nF,
          fatal: !1,
          message: VF,
          details: RF,
          instance: null !== (uF = null === rF || void 0 === rF ? void 0 : rF.instance) && void 0 !== uF ? uF : vc(iF, bF)
        })
      }
    }

    function gc(FF) {
      if (FF !== QF.L.AudioUnknownSound && FF !== QF.L.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: cF,
        lobbyName: IF
      } = (0, uF.e)();
      return null !== cF && (!!(0, KF.l)(cF) || FF === QF.L.AudioUnknownSound && (0, sF.i)(cF, IF))
    }

    function Wc(FF, cF) {
      if (FF !== QF.L.RenderDeviceLost) return;
      const IF = cF >>> QF.V.LINKS_IN_FLIGHT_SHIFT & QF.V.LINKS_IN_FLIGHT_MAX,
        KF = cF >>> QF.V.OLDEST_LINK_SHIFT & QF.V.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(IF),
        oldestLinkMs: String(KF * QF.V.OLDEST_LINK_UNIT_MS)
      }
    }

    function vc(FF, cF) {
      return FF === QF.L.RenderDeviceLost && 0 !== (cF & QF.V.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function FI(FF, cF) {
      return FF === QF.L.JobsHeapGaveUp ? "meshHeap" : (0, YF.k)(FF, cF) ? "linksReadAfterView" : (0, YF.g)(FF, cF) ? "linkCensus" : "coreError"
    }

    function cI(FF) {
      return (0, HF.m)(FF instanceof OF.e ? FF.trap : FF, aF.F, aF.eb)
    }

    function II(FF, cF, IF) {
      return sI(FF, cF, IF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function KI(FF, cF, IF) {
      return sI(FF, cF, IF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function sI(FF, cF, IF, KF, sF) {
      let {
        memoryDetails: AF = {},
        memoryStep: uF
      } = KF;
      const {
        code: iF,
        details: bF,
        message: oF
      } = (0, MF.O)(FF, cF), rF = [];
      Object.assign(bF, (0, UF.h)(FF.error)), null !== IF && (bF.trapKind = IF.kind, null !== IF.panic && (bF.panic = (0, HF.l)(IF.panic)), IF.refusedBytes > 0 && (bF.refusedAllocation = String(IF.refusedBytes)), rF.push((0, HF.n)(IF.kind, IF.refusedBytes))), void 0 !== uF && rF.push(`memory=${uF}`);
      const GF = FF.error instanceof AI;
      return GF && (0, yF.z)(), yc({
        kind: "crash",
        code: iF,
        site: FF.site,
        fatal: sF,
        message: [...rF, oF].join("; "),
        details: {
          ...bF,
          ...AF,
          ...void 0 === uF ? {} : {
            memoryStep: uF
          }
        },
        error: FF.error,
        screen: GF ? iI("graphicsLost") : void 0
      })
    }
    class AI extends Error {}

    function uI(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== FF && (0, yF.z)(), yc({
        kind: "unsupported",
        code: cF,
        site: ZF,
        fatal: !0,
        message: IF,
        details: {
          ...KF,
          cause: FF,
          status: cF
        },
        screen: iI(FF)
      })
    }

    function iI(FF) {
      const cF = (0, AF.s)(VF.siteUsed),
        IF = (0, XF.q)(FF, cF),
        KF = "noContext" === FF || "graphicsLost" === FF ? (0, XF.l)(FF, cF) : null;
      return {
        text: IF,
        reload: "general:tryAgain" === IF.confirm,
        stillBlocked: KF
      }
    }

    function bI(FF, cF, IF) {
      return yc({
        kind: "recovered",
        code: "reprobed" === FF ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: ZF,
        fatal: !1,
        message: IF,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: cF,
          step: FF
        }
      })
    }
    const oI = 9;

    function rI(FF) {
      const cF = "recovered" === FF.outcome ? "recovered" : "gave_up",
        IF = "load" === FF.step ? `wasm_load_${cF}${FF.oom?"_oom":""}` : `no_context_${cF}`;
      return "recovered" === FF.outcome ? `${IF}_t${Math.min(FF.tries,oI)}` : "load" === FF.step ? `${IF}_${FF.stage}` : IF
    }

    function GI(FF) {
      const {
        step: cF,
        outcome: IF,
        tries: KF,
        detail: sF,
        details: AF = {}
      } = FF, uF = "load" === FF.step ? {
        stage: FF.stage,
        ...FF.oom ? {
          oom: "true"
        } : {}
      } : {};
      return yc({
        kind: "recovered",
        code: rI(FF),
        site: ZF,
        fatal: !1,
        message: sF,
        details: {
          ...AF,
          step: cF,
          outcome: IF,
          tries: String(KF),
          ...uF
        }
      })
    }

    function kI(FF) {
      return yc({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: uc,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: FF.join(",")
        }
      })
    }
    const QI = "reload=wasm";

    function YI(FF, cF, IF) {
      return yc({
        kind: "unsupported",
        code: cF,
        site: ZF,
        fatal: !1,
        message: [QI, IF].join("; "),
        details: {
          cause: FF,
          status: cF,
          fallback: "wasmReload"
        }
      })
    }

    function zI() {
      const {
        code: FF,
        message: cF
      } = lF.c;
      return yc({
        kind: "unstreamedLoad",
        code: FF,
        site: ZF,
        fatal: !1,
        message: cF
      })
    }
    class BI extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function JI(FF) {
      return FF instanceof LF.q ? 0 === FF.code ? "JOIN-matchmake" : `JOIN-${FF.code}` : FF instanceof LF.d ? 0 === FF.code ? `JOIN-${FF.stage}` : `JOIN-${FF.stage}-${FF.code}` : FF instanceof DF.e ? "JOIN-gameCode" : FF instanceof BI ? "JOIN-turnstilePage" : FF instanceof LF.A ? "JOIN-trafficCheck" : FF instanceof pF.g ? "JOIN-timeout" : "JOIN-network"
    }

    function SI(FF, cF) {
      const IF = (0, UF.n)(FF),
        KF = {
          wasmBuild: cF.wasm,
          clientVersion: cF.client
        },
        sF = FF instanceof BI ? {
          text: (0, XF.o)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        AF = (0, CF.f)(FF),
        uF = "expected" !== AF;
      return yc({
        kind: "join",
        code: JI(FF),
        site: jF,
        fatal: !0,
        message: IF,
        details: KF,
        error: FF,
        screen: sF,
        toTransport: uF,
        instance: AF
      })
    }

    function VI(FF, cF, IF) {
      var KF;
      const sF = (0, CF.f)(FF),
        AF = {
          cause: (FF instanceof LF.d || FF instanceof LF.q) && null !== (KF = FF.serverText) && void 0 !== KF ? KF : "",
          sinceJoinStart: (0, RF.b)(IF.sinceJoinStartMs),
          game: IF.game,
          ...(0, RF.e)(),
          wasmBuild: cF.wasm,
          clientVersion: cF.client
        };
      return yc({
        kind: "pageJoin",
        code: JI(FF),
        site: jF,
        fatal: !1,
        message: (0, UF.n)(FF),
        details: AF,
        error: FF,
        toTransport: "unrecognised" === sF,
        instance: sF
      })
    }
    const tI = {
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

    function RI(FF, cF) {
      let {
        unused: IF,
        answered: KF,
        Tm: sF
      } = FF;
      const {
        code: AF,
        message: uF
      } = tI[IF], iF = {
        unused: IF,
        answered: String(KF),
        Tm: String(sF),
        wasmBuild: cF.wasm,
        clientVersion: cF.client
      };
      return yc({
        kind: "seat",
        code: AF,
        site: jF,
        fatal: !1,
        message: uF,
        details: iF
      })
    }

    function pI(FF, cF, IF) {
      var KF;
      let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (KF = FF.name) && void 0 !== KF ? KF : String(FF.code);
      const AF = {
          closeCode: String(FF.code),
          recognised: String(null !== FF.name),
          closeReason: IF.closeReason,
          sinceJoined: (0, RF.b)(IF.sinceJoinedMs),
          game: IF.game,
          ...(0, RF.e)(),
          wasmBuild: cF.wasm,
          clientVersion: cF.client
        },
        uF = null === FF.name && !(0, RF.c)(FF.code);
      return yc({
        kind: "disconnect",
        code: sF,
        site: NF,
        fatal: !1,
        message: "Left room",
        details: AF,
        toTransport: uF
      })
    }

    function fI(FF, cF) {
      const IF = {
        ...(0, BF.q)(FF),
        wasmBuild: cF.wasm,
        clientVersion: cF.client
      };
      return yc({
        kind: "disconnect",
        code: `reconnect-${FF.reason}`,
        site: jF,
        fatal: !1,
        message: "Reconnect failed",
        details: IF
      })
    }

    function MI(FF) {
      return FF.error instanceof qF.i ? `MODEL-${FF.error.status}` : FF.error instanceof PF.k ? "MODEL-ring" : "MODEL-network"
    }

    function eI(FF, cF) {
      const IF = MI(FF),
        KF = `model file ${FF.file} ${FF.startup?"(startup) ":""}could not load`,
        sF = {
          file: String(FF.file),
          url: FF.url,
          wasmBuild: cF.wasm,
          clientVersion: cF.client
        };
      return yc({
        kind: FF.startup ? "model" : "modelLate",
        code: IF,
        site: wF,
        fatal: FF.startup,
        message: KF,
        details: sF,
        error: FF.error
      })
    }

    function DI(FF, cF) {
      const IF = {
        wasmBuild: cF.wasm,
        clientVersion: cF.client
      };
      return yc({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: EF,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: IF,
        error: FF
      })
    }

    function LI(FF, cF, IF) {
      const KF = {
        delayMs: String(cF),
        wasmBuild: IF.wasm,
        clientVersion: IF.client
      };
      FF instanceof qF.i && (KF.status = String(FF.status));
      return yc({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: EF,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: KF,
        error: FF
      })
    }

    function CI(FF, cF) {
      const IF = {
        wasmBuild: cF.wasm,
        clientVersion: cF.client
      };
      return yc({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: MF.J,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: IF,
        error: FF
      })
    }

    function xI(FF, cF) {
      const IF = {
        wasmBuild: cF.wasm,
        clientVersion: cF.client
      };
      return yc({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Ic,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: IF,
        error: FF
      })
    }

    function aI(FF, cF, IF, KF) {
      const sF = {
        wasmBuild: KF.wasm,
        clientVersion: KF.client
      };
      return yc({
        kind: "texturePackKeptOut",
        code: (0, GF.g)("wasm", FF, cF),
        site: Kc,
        fatal: !1,
        message: cF.detail,
        details: sF,
        error: IF
      })
    }

    function qI(FF, cF) {
      const {
        frames: IF,
        acks: KF,
        mask: sF,
        outcome: AF
      } = FF, uF = {
        frames: String(IF),
        acks: String(KF),
        mask: String(sF),
        outcome: null !== AF && void 0 !== AF ? AF : "resynced",
        wasmBuild: cF.wasm,
        clientVersion: cF.client
      };
      return yc({
        kind: "recovered",
        code: "rejoined" === AF ? "CORE-eventOverflowRejoin" : "failed" === AF ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Fc,
        fatal: !1,
        message: `the event buffer refused records in ${IF} frames`,
        details: uF
      })
    }

    function PI(FF, cF, IF) {
      return yc({
        kind: "recovered",
        code: "CORE-workerLost",
        site: FF,
        fatal: !1,
        message: `a ${FF} worker was lost`,
        details: {
          reason: cF,
          wasmBuild: IF.wasm,
          clientVersion: IF.client
        }
      })
    }

    function TI(FF, cF, IF, KF) {
      const sF = {
          reason: FF,
          pageBuild: KF.build,
          pageAgeMin: String(Math.floor(KF.ageMs / 6e4)),
          wasmBuild: IF.wasm,
          clientVersion: IF.client
        },
        AF = cF ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return yc({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: MF.J,
        fatal: !1,
        message: AF,
        details: sF
      })
    }

    function dI(FF, cF, IF) {
      const KF = {
        wasmBuild: IF.wasm,
        clientVersion: IF.client
      };
      return yc({
        kind: "recovered",
        code: FF,
        site: MF.s,
        fatal: !1,
        message: cF,
        details: KF
      })
    }

    function XI(FF, cF) {
      const IF = {
        lastReason: FF,
        wasmBuild: cF.wasm,
        clientVersion: cF.client
      };
      return yc({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: MF.J,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: IF
      })
    }

    function yI(FF, cF, IF) {
      return yc({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: MF.p,
        fatal: !1,
        message: `${(0,xF.v)(FF)}: the session shed load`,
        details: {
          cause: FF,
          ...cF,
          wasmBuild: IF.wasm,
          clientVersion: IF.client
        }
      })
    }

    function lI(FF, cF, IF, KF) {
      var sF, AF;
      return {
        game: FF,
        cause: cF,
        census: null === IF ? "none" : JSON.stringify(IF),
        gpu: null !== (sF = null === (AF = (0, tF.v)()) || void 0 === AF ? void 0 : AF.renderer) && void 0 !== sF ? sF : "",
        browser: (0, YF.l)(),
        wasmBuild: KF.wasm,
        clientVersion: KF.client
      }
    }

    function HI(FF, cF, IF, KF) {
      const sF = (0, YF.m)(),
        AF = {
          ...lI(FF, cF, IF, KF),
          renderWarned: String(sF)
        },
        uF = `first view drew no whole terrain in ${TF.e/1e3} s, ${cF}${sF?", render warned":""}`;
      return yc({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: sc,
        fatal: !1,
        message: uF,
        details: AF
      })
    }

    function OI(FF, cF, IF, KF, sF) {
      const AF = {
          ...lI(FF, IF.cause, KF, sF),
          waitedMs: String(Math.round(cF.waitedMs)),
          visibleMs: String(Math.round(cF.visibleMs)),
          drawnMs: String(Math.round(cF.drawnMs)),
          frames: String(cF.frames),
          renderPending: String(IF.renderPending),
          viewWait: null === IF.wait ? "none" : IF.wait.slice(0, 6).join(",")
        },
        uF = (0, eF.i)(cF, IF);
      return yc({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: sc,
        fatal: !1,
        message: uF,
        details: AF
      })
    }

    function UI(FF, cF, IF, KF, sF) {
      const AF = (0, JF.g)(),
        uF = (0, JF.e)(FF, cF, IF, KF, AF),
        iF = {
          gpuModel: AF,
          wasmBuild: sF.wasm,
          clientVersion: sF.client
        };
      return yc({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Ac,
        fatal: !1,
        message: uF,
        details: iF
      })
    }

    function hI(FF, cF, IF) {
      return yc({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: FF,
        fatal: !1,
        message: `a ${FF} worker did not start`,
        details: {
          waitedMs: String(Math.round(cF)),
          wasmBuild: IF.wasm,
          clientVersion: IF.client
        }
      })
    }

    function mI(FF, cF, IF) {
      return yc({
        kind: "recovered",
        code: "CORE-replayFault",
        site: FF,
        fatal: !1,
        message: `the replay's ${FF} failed`,
        details: {
          wasmBuild: IF.wasm,
          clientVersion: IF.client
        },
        error: cF
      })
    }

    function nI(FF, cF) {
      const IF = {
          wasmBuild: cF.wasm,
          clientVersion: cF.client
        },
        KF = FF instanceof Error ? FF.message : String(FF);
      return yc({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: ic,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: IF,
        instance: KF,
        error: FF
      })
    }
    const ZI = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function jI(FF) {
      if (0 === FF) return "none";
      const cF = [60, 600, 3600].find((cF => FF < cF));
      return void 0 === cF ? "ge3600" : `lt${cF}`
    }

    function NI(FF, cF) {
      return null === FF ? "unbound" : (0, SF.g)(cF - FF)
    }

    function wI(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (FF & QF.V.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (FF & QF.V.LINKS_RUNNING) ? "links running" : "", `frames ${(0,zF.d)(jI(FF&QF.V.FRAMES))}`, `up ${(0,zF.d)(NI(cF,IF))}`].filter(Boolean).join(", ")
    }

    function EI(FF, cF, IF) {
      const KF = "lost" === cF && void 0 !== IF ? ` (${IF})` : "";
      return `the ${FF} ${ZI[cF]}${KF}`
    }
    const gI = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function WI(FF, cF, IF, KF) {
      var sF;
      let {
        restoreLost: AF = !1,
        adapterRemembered: uF = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, iF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const bF = null === IF || void 0 === IF ? void 0 : IF.message,
        oF = "pipeline_failed" === cF ? cF : IF instanceof fF.e ? "timeout" : (0, SF.o)("frames_refused" === cF, "string" === typeof bF ? bF : ""),
        rF = null === KF.boundAtMs ? "unbound" : `up${(0,SF.e)(iF-KF.boundAtMs)}`,
        GF = null === KF.adapter ? "no adapter" : (0, SF.n)(KF.adapter),
        kF = `${!0===KF.indirectHangs?" ih":""}${!0===KF.restoresSkipped?" nr":""}${AF?" rl":""}${uF?" ar":""}`,
        QF = `${oF} ${(0,fF.g)()?"hidden":"visible"} ${rF}${kF} ${GF}`;
      if ("webgpu" !== FF || "lost" !== cF && "frames_refused" !== cF) return {
        detail: QF,
        count: void 0
      };
      return {
        detail: QF,
        count: {
          errorKind: "render_lost",
          error: new Error(QF),
          code: (0, SF.y)(oF, null !== (sF = KF.boundAtMs) && void 0 !== sF ? sF : iF, iF).code,
          fields: {
            renderBackend: hF.d.webgpu
          }
        }
      }
    }

    function vI(FF, cF, IF) {
      const {
        count: KF
      } = WI("webgpu", FF, cF, IF);
      void 0 !== KF && Oc(KF)
    }
    const FK = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function cK(FF) {
      var cF;
      return null !== (cF = FF instanceof Error ? FF.reason : void 0) && void 0 !== cF ? cF : ""
    }

    function IK(FF, cF, KF) {
      var sF, AF, uF, iF, bF;
      let {
        from: rF,
        cause: GF = "lost",
        restoreLost: kF = !1,
        adapterRemembered: QF = !1,
        error: BF,
        context: JF = gI,
        session: tF = FK
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, RF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: pF,
        count: fF
      } = WI(FF, GF, BF, JF, {
        restoreLost: kF,
        adapterRemembered: QF
      }, RF), MF = {
        reloadFrom: null !== rF && void 0 !== rF ? rF : "",
        losses: String(cF),
        cause: GF,
        detail: pF,
        vendor: null !== (sF = null === (AF = JF.adapter) || void 0 === AF ? void 0 : AF.vendor) && void 0 !== sF ? sF : "",
        architecture: null !== (uF = null === (iF = JF.adapter) || void 0 === iF ? void 0 : iF.architecture) && void 0 !== uF ? uF : "",
        indirectHangs: String(JF.indirectHangs),
        restoresSkipped: String(JF.restoresSkipped),
        restoreLost: String(kF),
        adapterRemembered: String(QF),
        lossReason: cK(BF),
        samples: String(tF.samples),
        sunShadows: String(tF.sunShadows),
        renderDistance: String(tF.renderDistance),
        gpuFamily: null !== (bF = (0, oF.e)()) && void 0 !== bF ? bF : "",
        browser: (0, YF.l)(),
        siteUsed: VF.siteUsed,
        wasmBuild: KF.wasm,
        clientVersion: KF.client
      }, eF = "webgpu" !== FF && void 0 !== rF ? function(FF, cF, IF, KF) {
        return `: ${FF}, ${cF?"restore lost":"not restored"}, up ${(0,zF.d)(NI(IF,KF))}`
      }(rF, kF, JF.boundAtMs, RF) : "", DF = `${EI(FF,GF)}${eF}`, LF = yc({
        kind: "recovered",
        code: "CORE-renderLost",
        site: WF,
        fatal: !1,
        message: DF,
        details: MF,
        error: BF,
        countAs: fF
      });
      return mc("ga", (async () => {
        const {
          logError: cF
        } = await Promise.resolve().then((() => IF(4580))), KF = `${SF.b["webgpu"===FF?"WebGPU":"WebGL2"]}\n Error: ${pF}`;
        cF("warning", KF), cF("error", KF)
      })), LF
    }

    function KK(FF, cF) {
      var IF, KF;
      const sF = null === FF.name ? "TEXTURE-sources" : null === FF.url ? "TEXTURE-nourl" : FF.error instanceof dF.d ? `TEXTURE-${FF.error.status}` : "TEXTURE-network",
        AF = null === FF.name ? "terrain textures could not load" : `terrain texture ${FF.name} could not load`,
        uF = {
          texture: null !== (IF = FF.name) && void 0 !== IF ? IF : "",
          url: null !== (KF = FF.url) && void 0 !== KF ? KF : "",
          wasmBuild: cF.wasm,
          clientVersion: cF.client
        };
      return yc({
        kind: "terrainTexture",
        code: sF,
        site: MF.F,
        fatal: !1,
        message: AF,
        details: uF,
        error: FF.error
      })
    }
    const sK = {
      previewAnimations: {
        site: vF,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: cc,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function AK(FF, cF, IF, KF) {
      const {
        site: sF,
        prefix: AF,
        name: uF
      } = sK[FF], {
        stage: iF,
        error: bF
      } = IF;
      return yc({
        kind: FF,
        code: "decode" === iF ? null === bF ? `${AF}-decode` : `${AF}-trap` : bF instanceof qF.i ? `${AF}-${bF.status}` : `${AF}-network`,
        site: sF,
        fatal: !1,
        message: "decode" === iF ? `${uF} did not decode` : `${uF} could not load`,
        details: {
          url: cF,
          wasmBuild: KF.wasm,
          clientVersion: KF.client
        },
        error: bF
      })
    }
    const uK = "staleBuild";

    function iK(FF, cF, IF) {
      const KF = {
          failedSite: FF.site,
          url: FF.url,
          from: FF.from,
          sameBuild: String(FF.from === cF),
          reloadMs: String(Math.max(0, Date.now() - FF.at)),
          wasmBuild: IF.wasm,
          clientVersion: IF.client
        },
        sF = `reloaded into a newer build after ${FF.site} failed to load: ${FF.error}`;
      return yc({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: uK,
        fatal: !1,
        message: sF,
        details: KF
      })
    }
  },
  39078: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      e: () => sF,
      i: () => uF,
      k: () => bF
    });
    var KF = IF(6512);
    const sF = 3e4,
      AF = 900;

    function uF(FF, cF) {
      const IF = null === FF ? 0 : cF - FF;
      return IF <= AF ? IF : 0
    }
    class iF {
      constructor(FF) {
        this.MG = FF, this.waitedMs = 0, this.lastMs = null
      }
      frame(FF, cF) {
        return !!cF || (this.waitedMs += uF(this.lastMs, FF), this.lastMs = FF, !(this.waitedMs < sF) && (this.MG(), !0))
      }
    }

    function bF(FF, cF) {
      return 0 === (FF & KF.bb.ChunkRequested) ? "no_chunk_request" : 0 === (FF & KF.bb.ChunkStored) ? "chunk_not_stored" : 0 === (FF & KF.bb.MeshLanded) ? "not_meshed" : null === cF ? "no_frame_drawn" : 0 === cF.terrainParts ? "no_terrain_parts" : cF.terrainCompiling > 0 ? "terrain_compiling" : cF.terrainOpaque + cF.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39071: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF,
      h: () => uF,
      i: () => rF
    });
    var KF = IF(867),
      sF = IF(39078);
    const AF = ["view", "startup", "skipped"];

    function uF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
      return 0 === FF.clientWidth || 0 === FF.clientHeight || 0 === cF.width || 0 === cF.height
    }

    function iF(FF) {
      if (null === FF) return "none";
      const [cF, IF, KF, sF] = FF, AF = [
        ["link", cF],
        ["terrain", IF],
        ["nu", KF],
        ["other", sF]
      ];
      let uF = "none",
        iF = 0;
      for (const [bF, oF] of AF) oF > iF && (uF = bF, iF = oF);
      return uF
    }
    class bF {
      constructor(FF) {
        this.gap = FF, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(FF, cF) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = FF, cF || this.pageShown(FF))
      }
      pageShown(FF) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = FF, this.gap.restart(FF))
      }
      animationFrame(FF, cF, IF) {
        !this.open || null === this.visibleFromMs || FF <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === cF ? this.gap.paced() : "skipped" === cF ? this.undrawn.skipped++ : "none" === cF && this.undrawn[IF ? "startup" : "view"]++)
      }
      frame(FF) {
        this.open && (this.drawnMs += (0, sF.i)(this.lastFrameMs, FF), this.lastFrameMs = FF, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(FF, cF) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const IF = null === this.visibleFromMs ? null : this.gap.words(!1, cF);
        return this.gap.stop(), {
          end: FF,
          waitedMs: Math.max(cF - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(cF - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: IF
        }
      }
    }

    function oF(FF) {
      return FF < 5e3 ? "brief" : FF < 15e3 ? "short" : FF < 6e4 ? "long" : "very_long"
    }

    function rF(FF, cF) {
      var IF, sF;
      const uF = [...null === FF.page ? [] : FF.page.split(" "), ...AF.filter((cF => FF.undrawn[cF] > 0)).map((FF => `undrawn:${FF}`)), ...cF.canvasEmpty ? ["canvas:empty"] : []],
        bF = [
          ["", `first view unshown, ${cF.cause}, ended ${FF.end}`],
          [", ", 0 === FF.visibleMs ? "visible none" : `visible ${oF(FF.visibleMs)}`],
          [", ", 0 === FF.frames ? "no frames" : `drew ${oF(FF.drawnMs)}`], ...uF.map(((FF, cF) => [0 === cF ? ", " : " ", FF])), [", ", `waited ${oF(FF.waitedMs)}`],
          [", ", cF.bound ? "bound" : "unbound"], ...cF.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", cF.startupLoaded ? "startup in" : "startup out"],
          [", ", cF.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${iF(cF.wait)}${(null!==(IF=null===(sF=cF.wait)||void 0===sF?void 0:sF[4])&&void 0!==IF?IF:0)>0?" gapped":""}`]
        ];
      let rF = "";
      for (const [AF, iF] of bF) {
        const FF = rF + AF + iF;
        if (FF.length > KF.X) break;
        rF = FF
      }
      return rF
    }
  },
  39086: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => GF,
      D: () => YF,
      e: () => KF,
      g: () => JF,
      k: () => zF,
      o: () => BF,
      s: () => kF,
      w: () => QF,
      z: () => rF
    });
    class KF extends Error {
      constructor(FF) {
        super(`the join's code did not load: ${FF instanceof Error?FF.message:String(FF)}`, {
          cause: FF
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === FF || void 0 === FF ? void 0 : FF.request
      }
    }
    let sF = null,
      AF = null,
      uF = null;
    const iF = [];
    let bF = null;

    function oF(FF, cF) {
      try {
        FF(cF)
      } catch (IF) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", IF)
      }
    }

    function rF() {
      return bF
    }

    function GF(FF) {
      iF.push(FF), null !== bF && oF(FF, bF)
    }

    function kF(FF) {
      return sF ??= Promise.all([IF.e(92), IF.e(123), IF.e(95), IF.e(176), IF.e(99), IF.e(242), IF.e(280), IF.e(122), IF.e(266), IF.e(140), IF.e(269), IF.e(102), IF.e(333), IF.e(241), IF.e(334), IF.e(101), IF.e(55), IF.e(191), IF.e(229), IF.e(114), IF.e(141), IF.e(306), IF.e(76)]).then((() => IF(45236))).then((cF => {
        cF.loadAudio(FF), bF = cF;
        for (const FF of iF) oF(FF, cF);
        return cF
      })).catch((FF => {
        throw sF = null, FF
      })), sF
    }
    async function QF(FF, cF) {
      try {
        const IF = await kF(FF);
        await IF.loadClientGame(cF)
      } catch (IF) {
        throw new KF(IF)
      }
    }

    function YF(FF, cF) {
      AF = {
        running: FF,
        shell: cF
      }
    }

    function zF() {
      return uF
    }
    async function BF(FF) {
      const cF = AF;
      if ((null === cF || void 0 === cF ? void 0 : cF.running) !== FF) throw new Error("the core's session has ended");
      const IF = await kF(cF.shell.audio).catch((FF => {
        throw new KF(FF)
      }));
      if (null !== uF) return uF;
      if (AF !== cF || FF.isStopped) throw new Error("the core stopped while the game code loaded");
      if (uF = IF.startGameHost(FF, cF.shell), null === uF) throw new Error("the core's shared tables didn't read, so the game can't start");
      return uF
    }

    function JF() {
      null !== uF && (null !== bF ? bF.endGameHost(uF) : uF.closeGame()), uF = null, AF = null
    }
  },
  38968: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    const KF = {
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
  39094: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => GF,
      B: () => iF,
      d: () => oF,
      e: () => AF,
      i: () => uF,
      m: () => sF,
      q: () => QF,
      r: () => rF,
      u: () => bF,
      x: () => kF
    });
    var KF = IF(2123);
    const sF = new Uint8Array([12]),
      AF = 2e3,
      uF = 257;

    function iF(FF) {
      const cF = new Uint8Array(4);
      return new DataView(cF.buffer).setUint32(0, FF, !0), cF
    }
    class bF extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class oF extends Error {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(FF), this.stage = cF, this.code = IF, this.serverText = KF, this.socketOpened = sF, this.name = "JoinError"
      }
    }
    class rF extends Error {
      constructor(FF) {
        super(FF), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class GF extends Error {
      constructor(FF) {
        super((0, KF.f)(FF), {
          cause: FF
        }), this.name = "TrafficCheckError"
      }
    }
    class kF extends Error {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(FF, {
          cause: IF
        }), this.networkLost = cF, this.httpStatus = KF, this.name = "SeatRequestError"
      }
    }
    class QF extends Error {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(FF), this.code = cF, this.serverText = IF, this.name = "MatchmakeError"
      }
    }
  },
  39098: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => QF,
      f: () => kF,
      g: () => YF
    });
    var KF = IF(4094),
      sF = IF(2797),
      AF = IF(39103),
      uF = IF(8304),
      iF = IF(39112),
      bF = IF(39094),
      oF = IF(39117);
    const rF = "seat reservation expired.",
      GF = "early_leave";

    function kF(FF) {
      if (FF instanceof uF.g) return "expected";
      if (FF instanceof bF.x) return FF.networkLost ? "expected" : "unrecognised";
      if (FF instanceof bF.d) {
        if ("closed" === FF.stage && (0 === FF.code || (0, sF.c)(FF.code))) return "expected";
        if ("roomError" === FF.stage && (FF.serverText === rF || FF.serverText === GF)) return "expected"
      }
      return FF instanceof bF.d || FF instanceof bF.q ? null === (0, iF.e)(FF.code).name ? "unrecognised" : "known" : (0, KF.h)(FF) ? "expected" : FF instanceof bF.A || FF instanceof oF.b ? "known" : "unrecognised"
    }

    function QF(FF) {
      return FF instanceof uF.g ? "timedOut" : "expected" !== kF(FF) || (0, KF.h)(FF) || FF instanceof bF.d && 1001 === FF.code ? void 0 : "failed"
    }

    function YF(FF) {
      return FF instanceof bF.d && "attach" !== FF.stage ? (0, AF.d)(FF, "closed" !== FF.stage || FF.socketOpened ? "socket" : "socket_unopened") : FF instanceof bF.x ? {
        at: "seat_lost",
        code: FF.httpStatus
      } : FF instanceof bF.q || FF instanceof uF.g ? (0, AF.d)(FF, FF instanceof uF.g ? FF.leg : "seat") : void 0
    }
  },
  39120: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => rF,
      d: () => kF,
      e: () => GF
    });
    var KF = IF(49);
    const sF = "wasmJoinWarm",
      AF = 8,
      uF = 64;

    function iF(FF) {
      return "number" === typeof FF && Number.isInteger(FF) && FF >= 0 && FF <= 4294967295
    }

    function bF(FF) {
      if ("object" !== typeof FF || null === FF) return !1;
      const {
        game: cF,
        codes: IF
      } = FF;
      return "string" === typeof cF && "" !== cF && Array.isArray(IF) && IF.every(iF)
    }

    function oF(FF) {
      const cF = FF.getItem(sF);
      return Array.isArray(cF) ? cF.filter(bF).slice(0, AF) : []
    }

    function rF(FF) {
      var cF;
      const IF = oF(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.g),
        sF = null === FF ? IF[0] : IF.find((cF => cF.game === FF));
      return Uint32Array.from(null !== (cF = null === sF || void 0 === sF ? void 0 : sF.codes.slice(0, uF)) && void 0 !== cF ? cF : [])
    }

    function GF() {
      var FF, cF;
      return null !== (FF = null === (cF = oF(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KF.g)[0]) || void 0 === cF ? void 0 : cF.game) && void 0 !== FF ? FF : null
    }

    function kF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF.g;
      const bF = Array.from(cF).filter(iF).slice(0, uF);
      if ("" === FF || 0 === bF.length) return;
      const rF = oF(IF).filter((cF => cF.game !== FF));
      IF.setItem(sF, [{
        game: FF,
        codes: bF
      }, ...rF].slice(0, AF))
    }
  },
  39135: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF,
      g: () => oF,
      i: () => QF,
      k: () => GF
    });
    var KF = IF(2729),
      sF = IF(6506),
      AF = IF(39142),
      uF = IF(39149),
      iF = IF(38748);
    const bF = 395,
      oF = 2147483648,
      rF = new Uint8Array(0);
    class GF extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class kF extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class QF {
      constructor(FF, cF, IF) {
        var KF, sF, uF, iF;
        let bF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = FF, this.build = cF, this.onFailure = IF, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.SG = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (KF = bF.fetchFile) && void 0 !== KF ? KF : FF => (0, AF.l)(FF), this.onWritten = null !== (sF = bF.onWritten) && void 0 !== sF ? sF : null, this.onTaken = null !== (uF = bF.onTaken) && void 0 !== uF ? uF : null, this.onPackFileFailed = null !== (iF = bF.onPackFileFailed) && void 0 !== iF ? iF : null, this.startupLeft = new Set(FF.startup);
        for (const AF of FF.startup) this.request(AF)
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
      drawnUrl(FF) {
        return this.drawn.get(FF)
      }
      request(FF) {
        const cF = this.pending.get(FF);
        if (!0 === (null === cF || void 0 === cF ? void 0 : cF.ask)) return;
        const IF = this.TG(FF, !0);
        IF.recheck = void 0 !== cF;
        const KF = this.drawn.get(FF);
        if (void 0 !== KF) return IF.nu = !0, IF.recheck = !0, void this.fetch(FF, IF, KF);
        this.fetchWanted(FF, IF)
      }
      async refresh() {
        const FF = ++this.refreshes,
          cF = new Set;
        for (const uF of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const FF of uF) 0 === (FF & AF.i) && cF.add(FF);
        const IF = [...cF];
        let KF;
        try {
          KF = await Promise.all(IF.map((FF => this.wanted(FF))))
        } catch {
          return null
        }
        if (FF !== this.refreshes) return null;
        const sF = {
          resent: 0,
          refetched: 0,
          delivered: IF.filter((FF => this.drawn.has(FF))).length
        };
        return IF.forEach(((FF, cF) => {
          const {
            url: IF,
            inPlaceOf: AF
          } = KF[cF], uF = this.pending.get(FF);
          if (void 0 !== uF) {
            if (uF.nu || void 0 === uF.url) return void(uF.recheck = !0);
            if (uF.url === IF) return;
            sF.refetched++;
            const cF = this.TG(FF, uF.ask);
            return cF.recheck = uF.recheck, void this.fetch(FF, cF, IF, AF)
          }
          const iF = this.written.get(FF);
          void 0 === iF ? this.drawn.get(FF) !== (null !== IF && void 0 !== IF ? IF : void 0) && (sF.resent++, this.fetch(FF, this.TG(FF, !1), IF, AF)) : iF.url !== (null !== IF && void 0 !== IF ? IF : "") && (iF.attempt.recheck = !0)
        })), sF
      }
      taken(FF, cF) {
        const IF = new Set,
          KF = new Set;
        for (const sF of Array.from(cF)) 0 === (sF & oF) ? IF.add(sF) : KF.add((sF & ~oF) >>> 0);
        for (const [sF, AF] of this.written) AF.seq > FF || (this.written.delete(sF), IF.has(AF.seq) ? this.refusedFile(sF, AF) : this.takenFile(sF, AF, !AF.empty && !KF.has(AF.seq)))
      }
      takenFile(FF, cF, IF) {
        const {
          attempt: KF
        } = cF;
        if (IF) {
          var sF;
          this.drawn.set(FF, cF.url), this.undrawn.delete(FF), void 0 !== KF.inPlaceOf ? this.refusedPack.set(FF, KF.inPlaceOf) : KF.nu || this.refusedPack.delete(FF), null === (sF = this.onTaken) || void 0 === sF || sF.call(this, FF, !0);
          const IF = this.pending.get(FF);
          if (!0 === (null === IF || void 0 === IF ? void 0 : IF.nu) && IF.url !== cF.url) {
            const IF = this.TG(FF, !0);
            IF.nu = !0, IF.recheck = !0, this.fetch(FF, IF, cF.url)
          }
        } else {
          var AF;
          this.drawn.has(FF) || this.undrawn.add(FF), null === (AF = this.onTaken) || void 0 === AF || AF.call(this, FF, !1)
        }
        KF.recheck && this.resendIfChanged(FF)
      }
      refusedFile(FF, cF) {
        var IF, KF;
        if (null === (IF = this.onTaken) || void 0 === IF || IF.call(this, FF, !1), this.refusedPack.set(FF, cF.url), this.pending.has(FF)) return void(null === (KF = this.onPackFileFailed) || void 0 === KF || KF.call(this, FF, YF(cF.url)));
        const sF = this.TG(FF, cF.attempt.ask);
        sF.recheck = cF.attempt.recheck, this.afterRefusal(FF, sF, cF.url)
      }
      async afterRefusal(FF, cF, IF) {
        var KF;
        let sF;
        try {
          sF = await this.wanted(FF)
        } catch (AF) {
          return void(this.pending.get(FF) === cF && this.giveUp(FF, cF, IF, AF))
        }
        this.pending.get(FF) === cF && (sF.inPlaceOf !== IF ? cF.ask || (null !== (KF = sF.url) && void 0 !== KF ? KF : void 0) !== this.drawn.get(FF) ? this.fetch(FF, cF, sF.url, sF.inPlaceOf) : this.pending.delete(FF) : this.fallBack(FF, cF, IF, YF(IF)))
      }
      TG(FF, cF) {
        const IF = {
          url: void 0,
          ask: cF,
          nu: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(FF, IF);
        for (let KF = this.ready.length - 1; KF >= 0; KF--) this.ready[KF].file === FF && this.ready.splice(KF, 1);
        return IF
      }
      async wanted(FF) {
        const cF = await this.files.url(FF);
        return null !== cF && this.refusedPack.get(FF) === cF ? {
          url: await this.files.shippedUrl(FF),
          inPlaceOf: cF
        } : {
          url: cF,
          inPlaceOf: void 0
        }
      }
      fetchWanted(FF, cF) {
        const IF = this.files.url(FF);
        IF instanceof Promise ? IF.then((IF => {
          this.fetchFound(FF, cF, IF)
        }), (IF => {
          this.pending.get(FF) === cF && this.giveUp(FF, cF, "", IF)
        })) : this.fetchFound(FF, cF, IF)
      }
      fetchFound(FF, cF, IF) {
        null !== IF && this.refusedPack.get(FF) === IF ? Promise.resolve(this.files.shippedUrl(FF)).then((KF => {
          this.fetch(FF, cF, KF, IF)
        }), (KF => {
          this.pending.get(FF) === cF && this.giveUp(FF, cF, IF, KF)
        })) : this.fetch(FF, cF, IF)
      }
      fetch(FF, cF, IF, KF) {
        this.pending.get(FF) === cF && (cF.url = IF, cF.inPlaceOf = KF, null !== IF ? this.load(FF, cF, IF) : this.buildFile(FF, cF, "", rF))
      }
      load(FF, cF, IF) {
        const KF = this.SG.get(FF);
        (null === KF || void 0 === KF ? void 0 : KF.url) !== IF ? this.fetchFile(IF).then((KF => {
          var sF, AF;
          this.pending.get(FF) === cF && (this.keptTotal += KF.byteLength - (null !== (sF = null === (AF = this.SG.get(FF)) || void 0 === AF ? void 0 : AF.glb.byteLength) && void 0 !== sF ? sF : 0), this.SG.set(FF, {
            url: IF,
            glb: KF
          }), this.buildFile(FF, cF, IF, KF))
        }), (KF => {
          this.pending.get(FF) === cF && this.fallBack(FF, cF, IF, KF)
        })) : this.buildFile(FF, cF, IF, KF.glb)
      }
      buildFile(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const uF = KF.byteLength > 0 && (0, AF.m)(IF) ? (FF | AF.e) >>> 0 : FF;
        this.queueRecord(FF, cF, IF, KF, this.build(uF, KF), sF)
      }
      queueRecord(FF, cF, IF, KF, AF, iF) {
        AF.then((AF => {
          if (this.pending.get(FF) !== cF) return;
          if (sF.r + (0, sF.oe)(AF.byteLength) > sF.yc) return void this.ringRefused(FF, cF, IF, new GF(`${zF(IF)}'s record is ${AF.byteLength-uF.b} bytes, past the cmd ring's ${sF.yc}`), iF);
          const bF = {
            file: FF,
            url: IF,
            payload: AF,
            glb: KF,
            attempt: cF
          };
          iF ? this.ready.unshift(bF) : this.ready.push(bF)
        }))
      }
      async fallBack(FF, cF, IF, KF) {
        var sF;
        let AF = null,
          uF = KF;
        try {
          AF = await this.files.shippedUrl(FF)
        } catch (iF) {
          uF = iF
        }
        this.pending.get(FF) === cF && (null !== AF && AF !== IF ? (null === (sF = this.onPackFileFailed) || void 0 === sF || sF.call(this, FF, KF), cF.ask || this.drawn.get(FF) !== AF ? (cF.url = AF, cF.inPlaceOf = IF, this.load(FF, cF, AF)) : this.pending.delete(FF)) : this.giveUp(FF, cF, IF, uF))
      }
      ringRefused(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, AF.m)(IF) ? this.fallBack(FF, cF, IF, KF): this.giveUp(FF, cF, IF, KF, sF)
      }
      giveUp(FF, cF, IF, sF) {
        let AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: FF,
          url: zF(IF),
          error: sF,
          startup: this.startupLeft.has(FF)
        }), cF.ask || !this.drawn.has(FF) ? (0, KF.O)(sF) ? this.queueRecord(FF, cF, IF, rF, Promise.resolve((0, uF.i)(FF, (0, iF.n)(sF))), AF) : this.buildFile(FF, cF, IF, rF, AF) : this.pending.delete(FF)
      }
      async resendIfChanged(FF) {
        var cF;
        if (0 !== (FF & AF.i)) return;
        let IF;
        try {
          IF = await this.wanted(FF)
        } catch {
          return
        }(null !== (cF = IF.url) && void 0 !== cF ? cF : void 0) === this.drawn.get(FF) || this.pending.has(FF) || this.written.has(FF) || this.fetch(FF, this.TG(FF, !1), IF.url, IF.inPlaceOf)
      }
      drain(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === FF) return;
        let IF = 0,
          KF = 0;
        for (; KF < this.ready.length && IF < 262144;) {
          const iF = this.ready[KF];
          if (this.written.has(iF.file)) {
            KF++;
            continue
          }
          const rF = this.nextSeq;
          new DataView(iF.payload.buffer, iF.payload.byteOffset, iF.payload.byteLength).setUint32(uF.d, rF, !0);
          const kF = iF.attempt.nu && iF.glb.byteLength > 0 && this.drawn.get(iF.file) === iF.url;
          if (FF(bF, kF ? 1 : 0, iF.payload)) {
            if (this.nextSeq = rF >= oF - 1 ? 1 : rF + 1, this.ready.splice(KF, 1), IF += iF.payload.byteLength, this.pending.delete(iF.file), this.startupLeft.delete(iF.file), this.written.set(iF.file, {
                seq: rF,
                url: iF.url,
                empty: 0 === iF.glb.byteLength,
                attempt: iF.attempt
              }), iF.glb.byteLength > 0) try {
              var sF;
              null === (sF = this.onWritten) || void 0 === sF || sF.call(this, iF.file, iF.glb)
            } catch (AF) {
              console.warn("ModelFeed: reading the file's images failed", AF)
            }
          } else {
            if (null === cF || 0 === iF.glb.byteLength || cF(iF.payload.byteLength)) return;
            this.ready.splice(KF, 1);
            const FF = new GF(`${zF(iF.url)}'s record is ${iF.payload.byteLength-uF.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(iF.file, iF.attempt, iF.url, FF, !0)
          }
        }
      }
    }

    function YF(FF) {
      return new kF(`presentation refused ${zF(FF)}`)
    }

    function zF(FF) {
      return FF.startsWith("data:") ? `${FF.slice(0,Math.min(Math.max(FF.indexOf(","),5),64))},...` : FF
    }
  },
  39142: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      i: () => AF,
      l: () => rF,
      m: () => iF,
      o: () => oF,
      p: () => bF
    });
    var KF = IF(2729),
      sF = IF(5021);
    const AF = 2147483648,
      uF = 1073741824;

    function iF(FF) {
      return FF.startsWith("data:")
    }

    function bF(FF) {
      let {
        onTableFailed: cF,
        packUrl: IF
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const KF = oF();
      KF.catch((FF => {
        null === cF || void 0 === cF || cF(FF)
      }));
      const sF = async cF => (await KF).fileUrl((cF & ~AF) >>> 0, FF);
      return {
        startup: [],
        url: async FF => {
          if (IF && 0 === (FF & AF)) {
            const cF = await KF,
              sF = cF.filePackName(FF),
              AF = null === sF || "lifeform" === cF.fileSource(FF) ? null : IF(sF);
            if (null !== AF) return AF
          }
          return sF(FF)
        },
        shippedUrl: sF
      }
    }

    function oF() {
      return IF.e(55).then((() => IF(45244)))
    }
    async function rF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return FF.startsWith("data:") ? (0, sF.d)(FF.slice(FF.indexOf(",") + 1), cF) : (0, KF.G)(FF, {
        spare: cF
      })
    }
  },
  39149: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF,
      d: () => oF,
      e: () => YF,
      i: () => kF,
      l: () => GF,
      m: () => QF
    });
    const KF = 826427981,
      sF = 1,
      AF = 2,
      uF = 44,
      iF = 58,
      bF = 8,
      oF = 4;

    function rF(FF, cF, IF) {
      const sF = (new TextEncoder).encode(IF),
        AF = bF + 4 * (cF.length + 2),
        uF = new Uint8Array(AF + (sF.byteLength + 3 & -4)),
        iF = new DataView(uF.buffer);
      return iF.setUint32(0, FF, !0), iF.setUint32(bF, KF, !0), cF.forEach(((FF, cF) => {
        iF.setUint32(bF + 4 * (cF + 1), FF, !0)
      })), iF.setUint32(AF - 4, sF.byteLength, !0), uF.set(sF, AF), uF
    }

    function GF(FF, cF) {
      return rF(FF, [AF], cF)
    }

    function kF(FF, cF) {
      return rF(FF, [sF, iF], cF)
    }

    function QF(FF, cF) {
      return rF(FF, [sF, uF], cF)
    }

    function YF(FF) {
      const cF = bF;
      if (FF.byteLength < cF + 12) return !1;
      const IF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      return IF.getUint32(cF, !0) === KF && IF.getUint32(cF + 4, !0) === sF && IF.getUint32(cF + 8, !0) === uF
    }
  },
  38977: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => rF,
      j: () => uF,
      m: () => bF
    });
    var KF = IF(38748);
    class sF extends Error {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${FF}: the module trapped${IF?" in an earlier call":""}: ${String(cF)}`, {
          cause: cF
        }), this.site = FF, this.trap = cF, this.earlier = IF, this.name = "ModuleTrapError", cF instanceof Error && void 0 !== cF.stack && (this.stack = `${this.name}: ${this.message}\n${cF.stack}`)
      }
    }
    const AF = new WeakMap;

    function uF(FF) {
      return AF.has(FF)
    }

    function iF(FF, cF) {
      AF.has(FF) || AF.set(FF, cF)
    }

    function bF(FF, cF) {
      return !!(0, KF.k)(cF) && (iF(FF, cF), !0)
    }
    const oF = [
      ["error", FF => FF.error],
      ["unhandledrejection", FF => FF.reason]
    ];

    function rF(FF, cF, IF) {
      let uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return AF.has(FF) ? Promise.reject(new sF(cF, AF.get(FF), !0)) : new Promise(((AF, bF) => {
        const rF = IF => {
            iF(FF, IF), QF(), bF(new sF(cF, IF))
          },
          GF = FF => {
            FF instanceof WebAssembly.RuntimeError ? rF(FF) : (QF(), bF(FF))
          },
          kF = oF.map((FF => {
            let [cF, IF] = FF;
            return [cF, FF => {
              const cF = IF(FF);
              (0, KF.k)(cF) && rF(cF)
            }]
          })),
          QF = () => {
            for (const [FF, cF] of kF) null === uF || void 0 === uF || uF.removeEventListener(FF, cF)
          };
        for (const [FF, cF] of kF) null === uF || void 0 === uF || uF.addEventListener(FF, cF);
        let YF;
        try {
          YF = IF()
        } catch (zF) {
          return void GF(zF)
        }
        YF.then((FF => {
          QF(), AF(FF)
        }), GF)
      }))
    }
  },
  38953: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => lF,
      f: () => dF,
      g: () => WF,
      k: () => wF,
      l: () => TF,
      n: () => yF,
      r: () => qF,
      t: () => UF,
      u: () => mF,
      w: () => sc,
      A: () => Kc,
      E: () => NF,
      G: () => HF,
      J: () => ZF,
      L: () => Ac,
      P: () => jF,
      S: () => vF,
      W: () => EF,
      Z: () => nF,
      $: () => uc
    });
    var KF = IF(147),
      sF = IF(26),
      AF = IF(5376),
      uF = IF(804),
      iF = IF(996),
      bF = IF(49),
      oF = IF(1090),
      rF = IF(980),
      GF = IF(38960),
      kF = IF(38979),
      QF = IF(38993),
      YF = IF(934),
      zF = IF(120);
    const BF = 1,
      JF = 2;

    function SF(FF) {
      return function(FF, cF, IF, KF) {
        if ("android" === cF && !IF) return "flush" === KF ? "webgl" === FF ? BF : void 0 : "pause_compiles" !== KF || "webgl" !== FF && "webgpu" !== FF ? void 0 : JF
      }(FF, (0, zF.pageOperatingSystem)(), (0, zF.isMobileApp)(), YF.b.android_held_frames_v1)
    }
    var VF = IF(39021);
    const tF = 1,
      RF = new Set(["intel_gen7_8", "intel_gen9"]);

    function pF(FF) {
      return function(FF, cF, IF) {
        if ("webgl" !== FF || "windows" !== cF) return;
        const KF = IF();
        return null !== KF && RF.has(KF) ? tF : void 0
      }(FF.backend, (0, zF.pageOperatingSystem)(), (() => (0, VF.b)(FF)))
    }
    var fF = IF(39029),
      MF = (IF(39059), IF(39171)),
      eF = IF(39049),
      DF = IF(38987);
    const LF = "wasmJoinBuild";
    let CF = null,
      xF = null,
      aF = null;

    function qF(FF) {
      aF = FF
    }
    let PF = !1;

    function TF() {
      PF = !0
    }

    function dF() {
      return PF
    }
    let XF = !1;

    function yF() {
      XF = !0
    }

    function lF() {
      return XF
    }

    function HF() {
      return aF
    }
    let OF = null;

    function UF(FF) {
      OF = FF, (0, iF.b)(FF), oF.e.noteOpened()
    }
    const hF = "wasmClientRenderLost";

    function mF() {
      bF.i.setItem(hF, !0)
    }

    function nF() {
      return !0 === bF.i.getItem(hF)
    }

    function ZF() {
      return OF
    }

    function jF() {
      if (null === CF) {
        bF.g.removeItem("wasmLastPick"), bF.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, iF.k)(), CF = (0, rF.n)().then((() => (0, GF.D)(fF.i))).then((FF => (oF.e.notePick(FF), null === FF || (0, GF.q)(FF) || (xF = MF.d[FF.backend], sF.c.followGameGpu("webgpu" === FF.backend ? FF.adapter : null), "webgpu" === FF.backend && (0, eF.e)()), FF)))
      }
      return CF
    }

    function NF() {
      return xF
    }

    function wF(FF) {
      return FF ? FF.load() : Promise.resolve().then((function() {
        var FF = new Error("Cannot find module '@bloxd/wasm/client'");
        throw FF.code = "MODULE_NOT_FOUND", FF
      })).then((FF => FF.bloxdWasmClient))
    }

    function EF(FF) {
      bF.g.setItem(LF, FF)
    }

    function gF(FF, cF) {
      const IF = bF.g.getItem(LF);
      return null === IF ? function(FF) {
        if (void 0 !== (0, KF.d)(FF, "webgpu") && (0, GF.z)()) return "webgpu";
        return !1 === (0, uF.o)() ? "webgl1" : "webgl"
      }(FF) : "none" === IF ? null : "string" === typeof IF && void 0 !== (0, KF.d)(FF, IF) ? IF : (cF && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(IF)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function WF() {
      if (null === fF.i) return wF(null);
      const FF = gF(fF.i, !0);
      return null === FF ? null : fF.i[FF]()
    }

    function vF() {
      null === CF && null !== fF.i && "webgl" === gF(fF.i, !1) && (0, DF.e)()
    }
    let Fc = null,
      cc = null,
      Ic = null;

    function Kc() {
      return Fc ??= jF().then((async FF => {
        const cF = null !== FF && !(0, GF.q)(FF),
          IF = {
            indirectHangs: cF && await (0, GF.I)(FF, window.location.search),
            storagePullBreaks: cF && (0, GF.V)(FF, window.location.search),
            splitPassBreaks: cF && (0, GF.T)(FF, window.location.search),
            earlySky: cF && (0, GF.H)(FF, window.location.search),
            instancedTerrain: cF ? (0, GF.K)(FF, window.location.search) : null,
            cellLight: cF && await (0, AF.g)("cellLight"),
            framesAhead: (0, GF.i)(window.location.search, cF ? FF : null),
            webGpuRestores: !cF || (0, GF.X)(FF, (0, QF.e)()),
            bufferCopiesCrash: cF && (0, GF.G)(FF, window.location.search),
            firstVertex: cF ? (0, kF.e)(FF.backend, window.location.search) : void 0,
            khrWarmLinks: cF ? pF(FF) : void 0,
            heldFrames: cF ? SF(FF.backend) : void 0,
            lifeformFold: cF ? (0, GF.M)(FF, window.location.search) : null
          };
        return cc = IF.indirectHangs, Ic = !IF.webGpuRestores, IF
      })), Fc
    }

    function sc() {
      return cc
    }

    function Ac() {
      return Ic
    }
    async function uc() {
      const FF = null === CF ? null : await CF;
      return null !== FF && (0, GF.q)(FF) && (CF = null, Fc = null, cc = null, Ic = null), jF()
    }
  },
  38979: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF,
      e: () => AF
    });
    var KF = IF(922);
    const sF = "provokingVertex";

    function AF(FF, cF) {
      if ("webgl" !== FF) return;
      const IF = new URLSearchParams(cF).get(sF);
      return "first" === IF || "last" !== IF && null
    }
    const uF = new WeakSet;

    function iF(FF, cF) {
      var IF, sF;
      let AF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (IF = null === (sF = globalThis.navigator) || void 0 === sF ? void 0 : sF.userAgent) && void 0 !== IF ? IF : "";
      try {
        !1 === cF || uF.has(FF) || (uF.add(FF), FF.addEventListener("webglcontextrestored", (() => {
          iF(FF, cF, AF)
        })));
        const IF = FF.getContext("webgl2");
        if (null === IF || IF.isContextLost()) return !1;
        if (!(null !== cF && void 0 !== cF ? cF : function(FF, cF) {
            var IF, sF;
            const AF = FF.getExtension("WEBGL_debug_renderer_info");
            if (null === AF) return !1;
            return function(FF, cF, IF) {
              return IF.includes("Windows") && "adreno_6" === (0, KF.k)(FF, cF)
            }(String(null !== (IF = FF.getParameter(AF.UNMASKED_VENDOR_WEBGL)) && void 0 !== IF ? IF : ""), String(null !== (sF = FF.getParameter(AF.UNMASKED_RENDERER_WEBGL)) && void 0 !== sF ? sF : ""), cF)
          }(IF, AF))) return !1;
        const sF = IF.getExtension("WEBGL_provoking_vertex");
        return null !== sF && (sF.provokingVertexWEBGL(sF.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (bF) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", bF), !1
      }
    }
  },
  38991: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      f: () => iF,
      i: () => rF,
      m: () => uF
    });
    var KF = IF(1001),
      sF = IF(1016);
    let AF;

    function uF(FF) {
      var cF;
      const IF = AF;
      return AF = void 0, null !== (cF = bF(FF)) && void 0 !== cF ? cF : IF
    }

    function iF(FF) {
      try {
        const cF = bF(FF);
        void 0 !== cF && (AF = cF, (0, sF.f)((0, KF.q)(cF.reason, cF.message)))
      } catch (cF) {
        console.warn("Couldn't keep the WebGPU loss's cause", cF)
      }
    }

    function bF(FF) {
      var cF;
      const IF = null === FF || void 0 === FF || null === (cF = FF.duF) || void 0 === cF ? void 0 : cF.call(FF),
        KF = null === FF || void 0 === FF ? void 0 : FF.TuF();
      if (void 0 === KF) return;
      const sF = new Error(KF);
      return void 0 !== IF && (sF.reason = IF), sF
    }

    function oF(FF) {
      return FF instanceof Error ? FF : void 0
    }

    function rF(FF, cF) {
      return "lost" !== FF && "frames_refused" !== FF ? {} : (0, KF.q)("frames_refused" === FF ? FF : null === cF || void 0 === cF ? void 0 : cF.reason, null === cF || void 0 === cF ? void 0 : cF.message)
    }
  },
  39046: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => LF,
      g: () => fF,
      j: () => pF,
      k: () => RF,
      l: () => DF,
      m: () => qF,
      q: () => aF,
      s: () => PF
    });
    var KF = IF(6512),
      sF = IF(39049),
      AF = IF(36251);
    const uF = 1,
      iF = 18,
      bF = 19,
      oF = 20,
      rF = 21,
      GF = 22,
      kF = 23,
      QF = {
        [uF]: "link",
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
        [iF]: "retry linked",
        [bF]: "fallback linked",
        [oF]: "fallback failed",
        [rF]: "link stalled",
        [GF]: "link left pending",
        [kF]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function YF(FF, cF, IF) {
      return FF === iF ? "program retry" : FF === uF ? "program link" : FF === rF ? "program link stall" : FF === GF ? "program link pending" : FF === bF || FF === oF || FF === kF ? `program ${cF} ${IF}` : "program"
    }
    const zF = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      BF = {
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
      JF = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      SF = {
        11: "none read after view",
        12: "some read after view"
      },
      VF = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...SF
      },
      tF = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function RF(FF, cF) {
      return FF === KF.n.RenderSerialLinks && void 0 !== SF[cF]
    }

    function pF(FF, cF) {
      return FF === KF.n.RenderInternal && (cF >>> 8 & 255) === GF
    }

    function fF(FF, cF) {
      return FF === KF.n.RenderSerialLinks && void 0 !== tF[15 & cF]
    }
    const MF = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function eF(FF, cF) {
      var IF;
      return null !== (IF = FF[cF]) && void 0 !== IF ? IF : (0, AF.d)(cF)
    }

    function DF() {
      return (0, AF.d)((0, sF.c)())
    }

    function LF(FF, cF) {
      switch (FF) {
        case KF.n.RenderSceneRowNotDrawn:
          return {
            words: ` ${eF(BF,cF)}`, instance: String(cF), group: String(FF)
          };
        case KF.n.RenderChunkMeshNotDrawn: {
          const IF = 0 === (128 & cF) ? "" : " shortage",
            KF = cF >>> 8;
          return {
            words: ` ${eF(JF,127&cF)}${IF}${0===KF?"":` kind ${(0,AF.d)(KF)}`}`,
            instance: String(cF),
            group: String(FF)
          }
        }
        case KF.n.RenderInternal: {
          const IF = eF(zF, 255 & cF),
            KF = cF >>> 8 & 255;
          if (0 === KF) return {
            words: ` ${IF}`,
            instance: String(cF),
            group: String(FF)
          };
          const sF = eF(QF, KF),
            uF = cF >>> 16;
          return {
            words: ` ${IF} ${sF} program ${(0,AF.d)(uF)}`,
            instance: `${IF} ${sF} ${uF}`,
            group: YF(KF, sF, IF),
            gpuDetails: {
              programFailure: sF,
              program: String(uF)
            }
          }
        }
        case KF.n.RenderSerialLinks: {
          if (fF(FF, cF)) {
            const FF = function(FF) {
              const cF = (cF, IF) => (0, AF.d)(FF >>> cF & (1 << IF) - 1),
                IF = FF >>> 30 & 1 ? " restored" : "";
              return `link census ${tF[15&FF]} linked ${cF(22,8)} failed ${cF(4,6)} retried ${cF(10,6)} fallback ${cF(16,6)}${IF}`
            }(cF);
            return {
              words: ` ${FF}`,
              instance: String(15 & cF),
              group: "link census",
              gpuDetails: {
                linkCensus: FF
              }
            }
          }
          const IF = eF(VF, cF);
          return {
            words: ` ${IF}`,
            instance: String(cF),
            group: String(FF),
            gpuDetails: {
              serialLinks: IF
            }
          }
        }
        case KF.n.RenderGlErrorAfterRestore: {
          const IF = eF(MF, 65535 & cF),
            KF = cF >>> 16,
            sF = 65535 !== KF;
          return {
            words: ` ${IF}${sF?` program ${(0,AF.d)(KF)}`:""}`,
            instance: String(cF),
            group: String(FF),
            gpuDetails: sF ? {
              glError: IF,
              program: String(KF)
            } : {
              glError: IF
            }
          }
        }
        default:
          return null
      }
    }
    const CF = 2,
      xF = new Map;

    function aF(FF) {
      let {
        group: cF,
        instance: IF
      } = FF, KF = xF.get(cF);
      return void 0 === KF && (KF = [], xF.set(cF, KF)), !KF.includes(IF) && (KF.length >= CF || (KF.push(IF), !1))
    }

    function qF() {
      return xF.size > 0
    }

    function PF() {
      xF.clear()
    }
  },
  39029: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      i: () => AF
    });
    var KF = IF(39033);
    const sF = new WeakSet;
    const AF = {
        webgpu: async () => (function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === FF || sF.has(FF.prototype)) return;
          sF.add(FF.prototype);
          const cF = FF.prototype.requestDevice;
          FF.prototype.requestDevice = function(FF) {
            var IF;
            const sF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.requiredLimits) && void 0 !== IF ? IF : {},
              AF = Object.keys(sF).filter((FF => !(FF in this.limits)));
            if (0 === AF.length) return cF.call(this, FF);
            const uF = Object.fromEntries(Object.entries(sF).filter((FF => {
              let [cF] = FF;
              return cF in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${AF.join(", ")}`), (0, KF.reportDroppedRequiredLimits)(AF), cF.call(this, {
              ...FF,
              requiredLimits: uF
            })
          }
        }(), (await IF.e(8).then((() => IF(45184)))).bloxdWasmWebgpu),
        webgl: async () => (await IF.e(6).then((() => IF(45196)))).bloxdWasmWebgl,
        webgl1: async () => (await IF.e(7).then((() => IF(45213)))).bloxdWasmWebgl1
      },
      uF = async () => (await IF.e(5).then((() => IF(45224)))).compileAnimationPackInWasm
  },
  39021: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(922),
      sF = IF(120),
      AF = IF(804);
    const uF = new Set(["android", "ios"]);
    let iF = null;

    function bF() {
      return iF ??= function() {
        let FF = null;
        try {
          var cF, IF, sF;
          const uF = document.createElement("canvas"),
            iF = {
              powerPreference: AF.d
            };
          if (FF = null !== (cF = uF.getContext("webgl2", iF)) && void 0 !== cF ? cF : uF.getContext("webgl", iF), !FF) return null;
          const bF = FF.getExtension("WEBGL_debug_renderer_info");
          if (!bF) return "unknown";
          const oF = String(null !== (IF = FF.getParameter(bF.UNMASKED_RENDERER_WEBGL)) && void 0 !== IF ? IF : "");
          return "" === oF ? "unknown" : (0, KF.k)(String(null !== (sF = FF.getParameter(bF.UNMASKED_VENDOR_WEBGL)) && void 0 !== sF ? sF : ""), oF)
        } catch {
          return null
        } finally {
          try {
            var uF, iF;
            null === (uF = FF) || void 0 === uF || null === (iF = uF.getExtension("WEBGL_lose_context")) || void 0 === iF || iF.loseContext()
          } catch {}
        }
      }(), iF
    }

    function oF(FF) {
      const cF = (0, sF.pageOperatingSystem)();
      return null === cF ? null : function(FF, cF, IF) {
        const sF = "software_adapter" === FF.reason ? null : FF.adapter,
          AF = null === sF || "" === sF.vendor ? null : (0, KF.g)(sF.vendor, sF.architecture);
        return null !== AF && "other_intel" !== AF ? AF : uF.has(cF) ? null : IF()
      }(FF, cF, bF)
    }
  },
  39117: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => BF,
      e: () => RF
    });
    var KF = IF(8443),
      sF = IF(34),
      AF = IF(5527),
      uF = IF(6512),
      iF = IF(39120),
      bF = IF(8437),
      oF = IF(39128);

    function rF(FF, cF) {
      const IF = (0, bF.b)(cF.variants);
      return FF.setShaderPack(IF.variantFlags, IF.hooks, IF.moduleCodes, (0, oF.G)(cF.layers), oF.o[cF.policy], cF.keepCircleShadows)
    }
    const GF = 0,
      kF = 1,
      QF = 2,
      YF = 4,
      zF = "shaderPack:failedToCompile";
    class BF extends Error {
      constructor(FF) {
        super(`the shader pack can't run in this game: ${FF}`), this.messageKey = FF, this.name = "ShaderPackJoinError"
      }
    }
    const JF = "strict";

    function SF(FF) {
      var cF;
      return null !== (cF = FF.harnessPolicy) && void 0 !== cF ? cF : JF
    }
    class VF {
      constructor(FF) {
        this.deps = FF, this.pagePack = void 0, this.loaded = null, this.policy = JF, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = FF.load().catch((cF => (FF.warn("the shader pack could not load: the game draws without it", cF), {
          status: "none"
        }))).then((async FF => (this.loaded = FF, "active" === FF.status && (this.handOverToPreviews(FF.pack, SF(FF)), this.policy = await this.homePolicy(FF), this.handOver()), FF)))
      }
      async join(FF) {
        this.leave();
        const cF = this.game,
          [IF, sF] = await Promise.all([this.pagePack, this.policyOf(FF)]);
        if (cF !== this.game || "none" === IF.status) return null;
        const AF = "active" === IF.status ? IF.pack.variants : IF.variants,
          uF = (0, KF.n)(AF, sF);
        if (uF && "active" === IF.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (uF) {
          const FF = this.cantRun(IF, sF);
          if (null !== FF) return FF
        } else if ("blocked" === IF.status || null === this.deps.core) return null;
        return this.policy = sF, this.handOver(), uF && this.refused ? zF : (this.joined = !0, this.offInThisGame = !uF, null)
      }
      async joinWithoutGame() {
        this.leave();
        const FF = await this.pagePack;
        if ("active" !== FF.status) return;
        const cF = SF(FF);
        cF !== this.policy && (this.policy = cF, this.handOver())
      }
      async replay(FF) {
        const cF = this.join(FF);
        this.replayGame = this.game;
        const IF = await cF;
        null === IF ? this.playable() : this.deps.failInGame(IF, !1)
      }
      cantRun(FF, cF) {
        const {
          core: IF,
          noWebGpu: KF
        } = this.deps;
        if ("blocked" === FF.status) {
          return "shaderPack:failedUnchecked" === FF.messageKey && null === IF && KF.noAdapter ? KF.messageKey : FF.messageKey
        }
        return this.refused || this.failedPolicies.has(cF) ? zF : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var FF;
        return this.runsInJoinedGame() && "active" === (null === (FF = this.loaded) || void 0 === FF ? void 0 : FF.status) ? function(FF, cF) {
          const IF = FF.filter((FF => (0, KF.n)([FF], cF))),
            sF = FF => IF.some((cF => cF[FF]));
          return {
            sceneDepth: sF("sceneDepth"),
            sunShadow: sF("sunShadow"),
            airShadow: sF("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(zF);
          else {
            null !== this.couldntRun ? this.notify(AF.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [FF, cF] of this.fallbackPolicies) cF.has(this.policy) && this.notifyFallback(FF)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(FF) {
        for (const {
            code: cF,
            detail: IF
          }
          of FF) {
          if (cF !== uF.n.RenderShaderPackNotRun) continue;
          const FF = 255 & IF;
          switch (FF) {
            case GF:
              this.refused = !0, this.failed();
              break;
            case kF:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case QF:
            case YF: {
              const cF = FF === YF ? "sky" : "model";
              let IF = this.fallbackPolicies.get(cF);
              IF || (IF = new Set, this.fallbackPolicies.set(cF, IF)), IF.add(this.policy), this.playing && this.notifyFallback(cF);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(zF) : this.failedWhileJoining = !0)
      }
      fail(FF) {
        const cF = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(FF, cF)
      }
      notifyFallback(FF) {
        this.notified.has(FF) || (this.notified.add(FF), this.notify(AF.h[FF].notice))
      }
      notify(FF, cF) {
        const IF = this.game;
        this.deps.notify(FF, (() => IF === this.game && this.joined), cF)
      }
      handOver() {
        var FF;
        const {
          core: cF
        } = this.deps;
        null !== cF && "active" === (null === (FF = this.loaded) || void 0 === FF ? void 0 : FF.status) && (rF(cF, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(FF, cF) {
        const {
          previews: IF
        } = this.deps;
        null !== IF && rF(IF, {
          ...FF,
          policy: cF
        })
      }
      homePolicy(FF) {
        const cF = this.deps.likelyGame();
        return null !== FF.harnessPolicy || null === cF ? Promise.resolve(SF(FF)) : this.policyOf(cF)
      }
      policyOf(FF) {
        return this.deps.policyOf(FF).catch((FF => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", FF), JF)))
      }
    }
    const tF = "wasmShaderPackNotice";

    function RF(FF, cF, KF, uF) {
      return Promise.resolve().then((() => IF(4470))).then((cF => {
        let {
          noteShaderPackPresetRenderer: IF
        } = cF;
        IF((() => Promise.resolve(null !== FF)))
      })).catch((FF => {
        uF("the shader pack preset test could not load", FF)
      })), sF.k.subscribe(tF, (FF => {
        let {
          translationKey: cF,
          stillCurrent: IF,
          reasonKey: KF
        } = FF;
        IF() && sF.k.YG("chat", (0, AF.l)(cF, KF))
      })), new VF({
        load: pF,
        policyOf: fF,
        likelyGame: iF.e,
        core: FF,
        previews: cF,
        noWebGpu: KF,
        notify: (FF, cF, IF) => {
          const KF = {
            translationKey: FF,
            stillCurrent: cF,
            reasonKey: IF
          };
          sF.k.YG(tF, KF, !0)
        },
        failInGame: (FF, cF) => {
          cF && IF.e(282).then((() => IF(42257))).then((FF => {
            let {
              reportShaderPackFailedInGame: cF
            } = FF;
            cF()
          })).catch((FF => {
            uF("the shader pack's failure could not be reported", FF)
          })), sF.k.YG(AF.d, FF)
        },
        warn: uF
      })
    }
    async function pF() {
      const [{
        shaderPackPage: FF,
        harnessShaderPackMode: cF
      }, {
        shaderPackTextures: KF
      }] = await Promise.all([Promise.resolve().then((() => IF(4430))), Promise.resolve().then((() => IF(4476)))]), sF = await FF.load();
      return "active" !== sF.status ? sF : {
        status: "active",
        pack: {
          variants: sF.pack.variants,
          layers: KF().layers,
          keepCircleShadows: sF.pack.keepCircleShadows
        },
        harnessPolicy: cF()
      }
    }
    async function fF(FF) {
      var cF;
      const [{
        shaderPackPage: KF,
        harnessShaderPackMode: sF
      }, {
        getShaderPackPolicy: AF
      }] = await Promise.all([Promise.resolve().then((() => IF(4430))), IF.e(118).then((() => IF(53847)))]);
      return await KF.load(), null !== (cF = sF()) && void 0 !== cF ? cF : AF(FF)
    }
  },
  39157: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      h: () => BF,
      k: () => bF,
      o: () => oF,
      s: () => rF,
      u: () => kF
    });
    var KF = IF(38813),
      sF = IF(39161);
    const AF = "atlas:",
      uF = 3e4;
    class iF extends Error {
      constructor(FF, cF) {
        super(`fetching ${FF} answered HTTP ${cF}`), this.url = FF, this.status = cF, this.name = "TerrainTextureFetchError"
      }
    }

    function bF(FF) {
      if (!FF.startsWith(AF)) return null;
      const cF = Number(FF.slice(AF.length));
      return Number.isInteger(cF) && cF >= 0 ? cF : null
    }
    async function oF() {
      const FF = await IF.e(259).then((() => IF(36690)));
      return {
        atlasSheets: FF.blockAtlasUrls,
        texture: cF => {
          var IF, KF, AF;
          return null !== (IF = null !== (KF = null !== (AF = FF.animatedBlockTextures[cF]) && void 0 !== AF ? AF : FF.rotatedBlockTextures[cF]) && void 0 !== KF ? KF : sF.d[cF]) && void 0 !== IF ? IF : null
        }
      }
    }
    async function rF(FF) {
      const cF = new AbortController,
        IF = setTimeout((() => {
          cF.abort(new DOMException(`${FF} took over ${uF} ms`, "TimeoutError"))
        }), uF);
      let KF;
      try {
        const IF = await fetch(FF, {
          signal: cF.signal
        });
        if (!IF.ok) throw new iF(FF, IF.status);
        KF = await IF.blob()
      } finally {
        clearTimeout(IF)
      }
      const sF = await createImageBitmap(KF, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return kF(sF)
      } finally {
        sF.close()
      }
    }
    const GF = 8192;

    function kF(FF) {
      const {
        width: cF,
        height: IF
      } = FF, sF = Math.max(1, Math.min(IF, GF)), AF = (0, KF.g)(cF, sF, {
        willReadFrequently: !0
      });
      if (!AF) throw new Error("no 2D context to read the texture back");
      AF.globalCompositeOperation = "copy";
      const uF = new Uint8Array(cF * IF * 4);
      for (let KF = 0; KF < IF; KF += sF) {
        const iF = Math.min(sF, IF - KF);
        AF.drawImage(FF, 0, KF, cF, iF, 0, 0, cF, iF), uF.set(AF.getImageData(0, 0, cF, iF).data, KF * cF * 4)
      }
      return {
        width: cF,
        height: IF,
        pixels: uF
      }
    }
    async function QF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rF;
      const KF = [],
        sF = await Promise.all(FF.map((async FF => {
          var sF, uF;
          const iF = null !== (sF = null === (uF = cF.decoded) || void 0 === uF ? void 0 : uF.call(cF, FF)) && void 0 !== sF ? sF : null,
            oF = null === iF ? function(FF, cF) {
              if (FF.startsWith(AF)) {
                var IF;
                const KF = bF(FF);
                return null === KF ? null : null !== (IF = cF.atlasSheets[KF]) && void 0 !== IF ? IF : null
              }
              return cF.texture(FF)
            }(FF, cF) : null,
            rF = null !== iF && void 0 !== iF ? iF : null === oF ? null : IF(oF);
          if (null === rF) return KF.push({
            name: FF,
            url: oF,
            error: new Error(`no URL for terrain texture ${FF}`)
          }), null;
          try {
            const cF = await rF;
            if (cF.pixels.byteLength !== cF.width * cF.height * 4) throw new Error(`decoded ${cF.pixels.byteLength} bytes for ${cF.width}x${cF.height} texels`);
            return {
              name: FF,
              texture: cF
            }
          } catch (GF) {
            return KF.push({
              name: FF,
              url: oF,
              error: GF
            }), null
          }
        }))),
        uF = sF.filter((FF => null !== FF)),
        iF = new Uint32Array(2 * uF.length);
      uF.forEach(((FF, cF) => {
        let {
          texture: IF
        } = FF;
        iF[2 * cF] = IF.width, iF[2 * cF + 1] = IF.height
      }));
      return {
        handOver: {
          names: uF.map((FF => {
            let {
              name: cF
            } = FF;
            return cF
          })),
          textures: uF.map((FF => {
            let {
              texture: cF
            } = FF;
            return cF.pixels
          })),
          sizes: iF
        },
        failures: KF
      }
    }
    const YF = [2e3, 1e4, 3e4, 6e4, 12e4];

    function zF() {}
    class BF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YF,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = FF, this.retryMs = cF, this.keepBelow = IF, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const KF = ++this.started,
          sF = {
            decode: IF.decode,
            wholeAtlas: IF.wholeAtlas
          };
        return this.loadAndHandOver(cF, sF, FF, (() => {
          var FF;
          return KF < this.landed || !1 === (null === (FF = IF.wanted) || void 0 === FF ? void 0 : FF.call(IF))
        }), {
          onTaken: (FF, IF) => {
            this.landed = KF, this.current = {
              mine: KF,
              sources: cF,
              load: sF,
              SG: FF,
              failed: IF
            }
          }
        })
      }
      restore(FF) {
        var cF;
        const IF = this.current;
        if (null === IF) return Promise.resolve(null);
        if ((null === (cF = this.restoring) || void 0 === cF ? void 0 : cF.mine) === IF.mine) return this.restoring.done;
        const KF = {
          mine: IF.mine,
          done: this.restoreLanded(IF, FF).finally((() => {
            this.restoring === KF && (this.restoring = null)
          }))
        };
        return this.restoring = KF, KF.done
      }
      async restoreLanded(FF, cF) {
        const IF = () => this.landed !== FF.mine,
          {
            SG: KF
          } = FF;
        if (null !== KF) return this.stopped() ? null : this.core.setTerrainTextures(KF.names, KF.textures, KF.sizes);
        let sF = cF;
        for (let AF = 0;; AF++) {
          const cF = this.retryMs.at(AF),
            KF = {
              allOrNothingExcept: void 0 === cF ? void 0 : FF.failed
            },
            uF = await this.loadAndHandOver(FF.sources, FF.load, sF, IF, KF);
          if (!1 !== uF || void 0 === cF || this.stopped()) return uF;
          if (sF = zF, await new Promise((FF => {
              setTimeout(FF, cF)
            })), IF()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const AF = this.core.terrainTextureNames();
        var uF;
        if (0 === AF.length) return null === (uF = sF.onTaken) || void 0 === uF || uF.call(sF, null, new Set), !0;
        let iF, oF;
        try {
          iF = await FF(), oF = await QF(AF, iF, cF.decode)
        } catch (BF) {
          return KF() ? null : (IF({
            name: null,
            url: null,
            error: BF
          }), !1)
        }
        if (KF() || this.stopped()) return null;
        for (const bF of oF.failures) IF(bF);
        const rF = sF.allOrNothingExcept;
        if (void 0 !== rF && oF.failures.some((FF => {
            let {
              name: cF
            } = FF;
            return null === cF || !rF.has(cF)
          })) || !0 === cF.wholeAtlas && oF.failures.some((FF => {
            let {
              name: cF
            } = FF;
            return null === cF || null !== bF(cF)
          }))) return !1;
        const {
          handOver: GF
        } = oF, kF = function(FF) {
          return FF.textures.reduce(((FF, cF) => FF + cF.byteLength), 0)
        }(GF) < this.keepBelow, YF = this.core.setTerrainTextures(GF.names, GF.textures, GF.sizes, kF ? void 0 : () => {
          !async function(FF, cF) {
            await cF;
            for (const {
                buffer: KF
              }
              of FF) {
              const FF = KF;
              var IF;
              if (!FF.detached) null === (IF = FF.transfer) || void 0 === IF || IF.call(FF, 0)
            }
          }(GF.textures, iF.heldUntil)
        });
        if (YF) {
          var zF;
          const FF = new Set(oF.failures.flatMap((FF => {
            let {
              name: cF
            } = FF;
            return null === cF ? [] : [cF]
          })));
          null === (zF = sF.onTaken) || void 0 === zF || zF.call(sF, kF ? GF : null, FF)
        }
        return YF
      }
    }
  },
  36377: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF,
      h: () => rF,
      l: () => oF
    });
    var KF = IF(922),
      sF = IF(120),
      AF = IF(796),
      uF = IF(1018);
    const iF = new Set(["mali_bifrost"]);

    function bF() {
      if (uF.f) return;
      const FF = (0, sF.pageOperatingSystem)();
      if ("android" !== FF && "windows" !== FF) return;
      if ("windows" === FF) {
        if ((0, uF.c)("webgl_default")) return;
        return FF => "qualcomm" === (0, sF.normaliseGpuVendor)((0, AF.c)(FF).vendor)
      }
      const cF = (0, KF.r)();
      return null !== cF && iF.has(cF) && !(0, uF.c)("bifrost_webgl2") ? FF => (0, KF.p)((0, AF.c)(FF).vendor, cF) : void 0
    }

    function oF(FF, cF) {
      return FF ? () => !0 : cF()
    }
    async function rF(FF) {
      try {
        const cF = oF(FF, bF),
          IF = navigator.gpu;
        if (void 0 === cF || void 0 === IF) return !1;
        const KF = await (0, AF.m)(IF, {
          seed: !1,
          compatibility: cF
        });
        return "string" !== typeof KF && KF.compatibility && !(0, AF.i)(KF.adapter)
      } catch (cF) {
        return console.error("WebGPU compatibility-mode adapter request failed.", cF), !1
      }
    }
  },
  39049: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      e: () => oF
    });
    var KF = IF(120),
      sF = IF(5697);
    const AF = "webgpuPipeline";

    function uF(FF) {
      return FF.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let iF = null;

    function bF() {
      if (null === iF) try {
        FF = (0, KF.getBrowserName)(), cF = (0, KF.getBrowserVersion)(), IF = (0, KF.getOperatingSystem)(), sF = (0, KF.getOperatingSystemVersion)(), iF = `${FF.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===cF?"unknown":uF(cF)}-${IF}${void 0===sF?"":`_${uF(sF)}`}`
      } catch (AF) {
        console.warn("The user agent couldn't be read for its browser code", AF), iF = "unknown"
      }
      var FF, cF, IF, sF;
      return iF
    }

    function oF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const cF = `WGPU-${bF()}`,
        KF = (FF, KF) => {
          const {
            reason: uF,
            message: iF
          } = KF, bF = String(iF);
          if ((0, sF.w)(uF, bF)) return;
          const oF = {
            pipeline: null !== FF && void 0 !== FF ? FF : "",
            reason: String(uF),
            browserMessage: bF
          };
          Promise.resolve().then((() => IF(39033))).then((FF => {
            let {
              reportCrash: IF
            } = FF;
            IF({
              kind: "coreError",
              code: cF,
              site: AF,
              fatal: !1,
              message: `${oF.pipeline} ${oF.reason}: ${oF.browserMessage}`,
              details: oF,
              error: KF
            })
          })).catch((FF => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", FF)
          }))
        },
        uF = FF.createRenderPipelineAsync;
      FF.createRenderPipelineAsync = function(FF) {
        return uF.call(this, FF).catch((cF => {
          throw KF(FF.label, cF), cF
        }))
      };
      const iF = FF.createComputePipelineAsync;
      FF.createComputePipelineAsync = function(FF) {
        return iF.call(this, FF).catch((cF => {
          throw KF(FF.label, cF), cF
        }))
      }
    }
  },
  38987: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF
    });
    var KF = IF(804);
    let sF = !1;

    function AF() {
      let FF = null;
      try {
        return FF = document.createElement("canvas").getContext("webgl2"), null !== FF
      } catch {
        return !1
      } finally {
        try {
          var cF, IF;
          null === (cF = FF) || void 0 === cF || null === (IF = cF.getExtension("WEBGL_lose_context")) || void 0 === IF || IF.loseContext()
        } catch {}
      }
    }

    function uF() {
      "hidden" === document.visibilityState && (sF = !1, document.removeEventListener("visibilitychange", uF))
    }

    function iF() {
      sF || "visible" !== document.visibilityState || !(0, KF.n)() && !AF() || (sF = !0, document.addEventListener("visibilitychange", uF))
    }

    function bF() {
      return sF || AF()
    }
  },
  8437: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => LF,
      d: () => CF,
      h: () => MF,
      k: () => fF
    });
    var KF = IF(8443);
    const sF = 8,
      AF = 3,
      uF = 1,
      iF = 2,
      bF = 4,
      oF = 8,
      rF = 16,
      GF = 32,
      kF = 64,
      QF = 128,
      YF = 256,
      zF = 512,
      BF = 1024,
      JF = 2048,
      SF = 16384,
      VF = 32768,
      tF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", KF.l, KF.i];

    function RF(FF) {
      if (!FF) return 0;
      const cF = tF.indexOf(FF);
      if (cF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return cF
    }

    function pF(FF) {
      if (0 === FF) return null;
      const cF = tF[FF];
      if (void 0 === cF) throw new Error(`${FF} is not a shader pack hook function id`);
      return cF
    }

    function fF(FF) {
      const cF = KF.c.length;
      return {
        strict: FF >= cF,
        program: KF.c[FF % cF]
      }
    }

    function MF(FF) {
      return Number(FF.strict) * KF.c.length + KF.c.indexOf(FF.program)
    }

    function eF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function DF(FF) {
      if (null === FF) return 0;
      if (FF === KF.l) return YF;
      if (FF === KF.i) return zF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function LF(FF) {
      const cF = {
        variantFlags: new Uint16Array(sF),
        hooks: new Uint8Array(sF * AF),
        moduleCodes: Array(sF).fill(""),
        reads: Array(2 * sF).fill("")
      };
      for (const IF of FF) {
        const FF = MF(IF.key),
          KF = (FF, cF) => null === IF.hooks.surface || IF.reads.fragment.includes(FF) ? 0 : cF;
        cF.variantFlags[FF] = (IF.sceneDepth ? uF : 0) | (IF.movesVertices ? iF : 0) | (IF.sunShadow ? bF : 0) | (IF.airShadow ? oF : 0) | (IF.discards ? rF : 0) | KF("localPosition", GF) | KF("enchantSpeed", kF) | KF("enchantTier", QF) | DF(IF.sky) | (IF.noise ? BF : 0) | (IF.stars ? JF : 0) | (IF.texel ? SF : 0) | (IF.skyCells ? VF : 0), cF.hooks[FF * AF] = RF(IF.hooks.vertex), cF.hooks[FF * AF + 1] = RF(IF.hooks.surface), cF.hooks[FF * AF + 2] = RF(IF.hooks.light), cF.moduleCodes[FF] = IF.moduleCode, cF.reads[2 * FF] = IF.reads.vertex.join(" "), cF.reads[2 * FF + 1] = IF.reads.fragment.join(" ")
      }
      if (FF.some((FF => void 0 !== FF.retryModuleCode))) {
        const IF = Array(sF).fill("");
        for (const cF of FF) IF[MF(cF.key)] = cF.retryModuleCode ?? "";
        cF.moduleCodes.push(...IF)
      }
      return cF
    }

    function CF(FF) {
      const {
        hooks: cF,
        moduleCodes: IF,
        reads: GF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, kF) => {
        const QF = kF * AF,
          tF = IF[sF + kF];
        return {
          key: fF(kF),
          hooks: {
            vertex: pF(cF[QF]),
            surface: pF(cF[QF + 1]),
            light: pF(cF[QF + 2])
          },
          moduleCode: IF[kF],
          sceneDepth: 0 !== (FF & uF),
          sunShadow: 0 !== (FF & bF),
          airShadow: 0 !== (FF & oF),
          movesVertices: 0 !== (FF & iF),
          discards: 0 !== (FF & rF),
          sky: 0 !== (FF & YF) ? KF.l : 0 !== (FF & zF) ? KF.i : null,
          noise: 0 !== (FF & BF),
          stars: 0 !== (FF & JF),
          texel: 0 !== (FF & SF),
          skyCells: 0 !== (FF & VF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(IF[kF]),
          reads: {
            vertex: eF(GF[2 * kF]),
            fragment: eF(GF[2 * kF + 1])
          },
          ...tF ? {
            retryModuleCode: tF
          } : {}
        }
      }))
    }
  },
  39128: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => iF,
      D: () => bF,
      F: () => uF,
      G: () => VF,
      K: () => BF,
      O: () => JF,
      Q: () => SF,
      e: () => sF,
      h: () => KF,
      i: () => zF,
      l: () => QF,
      o: () => tF,
      p: () => rF,
      t: () => GF,
      v: () => AF,
      z: () => oF
    });
    const KF = 3,
      sF = 0,
      AF = 1,
      uF = 2,
      iF = {
        uniform: 3,
        YQ: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      bF = 10,
      oF = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      rF = {
        texture: 14,
        sampler: 15
      },
      GF = 256,
      kF = "BloxdPackInputs",
      QF = "bloxdPackInputs",
      YF = [{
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
      zF = 80;

    function BF() {
      const FF = YF.map((FF => {
          let {
            name: cF,
            type: IF
          } = FF;
          return `    ${cF}: ${IF},\n`
        })).join(""),
        cF = `@group(${KF})`,
        IF = rF;
      return `struct ${kF} {\n${FF}}\n${cF} @binding(${sF}) var<uniform> ${QF}: ${kF};\n${cF} @binding(${IF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${cF} @binding(${IF.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function JF() {
      const FF = new Uint8Array(GF * GF * 4);
      for (let cF = 0; cF < FF.length; cF++) {
        let IF = cF ^ cF >>> 16;
        IF = Math.imul(IF, 2146121005), IF ^= IF >>> 15, IF = Math.imul(IF, 2221713035), FF[cF] = (IF ^ IF >>> 16) >>> 24
      }
      return FF
    }

    function SF(FF, cF) {
      const IF = new DataView(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, zF),
        [KF, sF, AF, uF, iF, bF] = YF;
      IF.setFloat32(KF.offset, cF.seconds, !0), IF.setUint32(sF.offset, cF.lit ? 1 : 0, !0);
      for (let oF = 0; oF < 3; oF++) IF.setInt32(AF.offset + 4 * oF, cF.renderOffset[oF], !0), IF.setFloat32(uF.offset + 4 * oF, cF.sunDirection[oF], !0), IF.setFloat32(iF.offset + 4 * oF, cF.eyePosition[oF], !0), IF.setFloat32(bF.offset + 4 * oF, cF.shadowDirection[oF], !0)
    }

    function VF(FF) {
      const cF = new Uint32Array(Math.max(1, FF.length));
      return FF.forEach(((FF, IF) => {
        let {
          id: KF,
          rotation: sF
        } = FF;
        cF[IF] = 65535 & KF | (3 & sF) << 16
      })), cF
    }
    const tF = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8443: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      f: () => AF,
      i: () => uF,
      l: () => sF,
      m: () => oF,
      n: () => rF,
      p: () => iF,
      t: () => bF
    });
    const KF = ["terrain", "liquid", "model", "sky"],
      sF = "bloxdSkyLight",
      AF = "bloxdSky",
      uF = "bloxdDefaultSkyLight";

    function iF() {
      const FF = [];
      for (const cF of [!1, !0])
        for (const IF of KF) FF.push({
          strict: cF,
          program: IF
        });
      return FF
    }

    function bF(FF) {
      return `${FF.strict?"strict":"allow"}.${FF.program}`
    }

    function oF(FF) {
      return !FF.hooks.vertex && !FF.hooks.surface && !FF.hooks.light
    }

    function rF(FF, cF) {
      return "off" !== cF && (null === FF || FF.some((FF => FF.key.strict === ("strict" === cF) && !oF(FF))))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);