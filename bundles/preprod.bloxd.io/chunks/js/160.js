export const id = 160;
export const ids = [160];
export const modules = {
  35854: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      d: () => WF
    });
    var HF = pF(264),
      oF = pF(117),
      vF = pF(35862);

    function WF() {
      var FF, jF, pF;
      return null !== (FF = (0, HF.l)(null !== (jF = null === (pF = (0, oF.n)()) || void 0 === pF ? void 0 : pF.renderer) && void 0 !== jF ? jF : null, (0, oF.l)())) && void 0 !== FF ? FF : "unknown"
    }

    function tF(FF, jF, pF, HF, oF) {
      const WF = null === jF ? "untimed" : `${Math.round(jF)} ms`;
      return `frames stalled, ${pF}, gpu ${(0,vF.d)(oF)}, blocking ${WF}, drawn ${Math.round(FF)} ms apart, timers ${HF.timers}, timer gap ${Math.round(HF.longestGapMs)} ms`
    }
  },
  38610: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF
    });
    var HF = pF(10479),
      oF = pF(7786),
      vF = pF(38616);
    const WF = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      tF = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function KF(FF, jF) {
      if (FF instanceof oF.e) return {
        at: WF[jF],
        code: 0
      };
      const pF = (0, HF.i)(FF),
        KF = "number" === typeof pF ? pF : 0;
      return null !== (0, vF.d)(KF).name ? {
        at: "refused",
        code: KF
      } : {
        at: tF[jF],
        code: KF
      }
    }
  },
  10479: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF,
      m: () => tF,
      n: () => zF,
      p: () => KF
    });
    var HF = pF(182),
      oF = pF(5785);

    function vF(FF) {
      return WF(FF) === HF.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function WF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }

    function tF(FF) {
      var jF;
      return null !== (jF = Object.keys(oF.b).find((jF => oF.b[jF] === FF))) && void 0 !== jF ? jF : null
    }

    function KF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const zF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35862: (FF, jF, pF) => {
    function HF(FF) {
      return String(FF).replace(/\d/g, (FF => String.fromCharCode(97 + Number(FF))))
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  38616: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => KF,
      h: () => WF,
      k: () => oF
    });
    var HF = pF(182);

    function oF(FF) {
      const jF = FF.endsWith(HF.l);
      return {
        text: (jF ? FF.slice(0, -HF.l.length) : FF) || null,
        dropsCache: jF
      }
    }
    const vF = "Either your internet isn't working or this is a bug.";

    function WF(FF, jF) {
      const pF = KF(FF);
      return null !== pF.name && "" === HF.e[pF.name].text && null !== jF ? jF : pF.reason
    }
    const tF = "You were removed from the game.";

    function KF(FF) {
      var jF;
      let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const oF = null !== (jF = Object.keys(HF.e).find((jF => HF.e[jF].code === FF))) && void 0 !== jF ? jF : null;
      if (null === oF) return {
        code: FF,
        name: oF,
        reason: null !== pF && void 0 !== pF ? pF : `${vF}\nCode: ${FF}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: WF,
        canReconnect: KF = !1
      } = HF.e[oF], zF = FF === HF.e.outdatedVersion.code || FF === HF.e.loadRecaptchaError.code;
      return {
        code: FF,
        name: oF,
        reason: "" !== WF ? WF : null !== pF && void 0 !== pF ? pF : FF === HF.e.gameOrPluginKick.code ? tF : `Code: ${FF}`,
        canReconnect: KF,
        automaticallyReconnect: FF === HF.e.customGameUpdated.code || FF === HF.e.duplicateLobbyNameError.code,
        requiresRefresh: zF
      }
    }
  },
  38551: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      f: () => CF,
      g: () => WF,
      h: () => oF,
      i: () => tF,
      m: () => zF
    });
    class HF extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function oF(FF) {
      return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
    }
    const vF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function WF(FF) {
      var jF;
      return FF instanceof WebAssembly.RuntimeError || FF instanceof HF || oF(FF) && vF.test(null !== (jF = FF.stack) && void 0 !== jF ? jF : "")
    }

    function tF(FF, jF) {
      if (WF(FF)) throw FF;
      console.error(jF, FF)
    }

    function KF(FF, jF, pF, oF, vF) {
      if (jF % oF !== 0 || jF + pF > FF.byteLength) throw new HF(`${vF}: ${pF} bytes at ${jF}, ${oF}-aligned, outside ${FF.byteLength} bytes of memory`)
    }

    function zF(FF, jF, pF, HF, oF) {
      return 0 === pF ? null : (KF(jF, pF, HF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, oF), new FF(jF, pF, HF))
    }

    function CF(FF, jF, pF, HF, oF) {
      return 0 === jF ? null : (KF(FF, jF, pF, HF, oF), new DataView(FF, jF, pF))
    }
  },
  38456: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => sj,
      B: () => pj,
      E: () => oj,
      I: () => PF,
      J: () => Kj,
      M: () => tj,
      O: () => vj,
      P: () => Cj,
      S: () => bj,
      U: () => zj,
      V: () => Wj,
      W: () => qj,
      Z: () => aF,
      ab: () => Jj,
      c: () => xF,
      eb: () => VF,
      f: () => Oj,
      fb: () => EF,
      g: () => mj,
      k: () => yj,
      n: () => hj,
      r: () => lj,
      v: () => Dj,
      x: () => Rj,
      z: () => Qj
    });
    var HF = pF(344),
      oF = pF(258),
      vF = pF(264),
      WF = pF(20),
      tF = pF(4155),
      KF = pF(739),
      zF = pF(5669),
      CF = pF(4082),
      qF = pF(4117),
      gF = pF(84),
      iF = pF(121),
      lF = pF(336),
      sF = pF(29),
      ZF = pF(332),
      yF = pF(107),
      JF = pF(678),
      RF = pF(796),
      DF = pF(317),
      hF = pF(117),
      bF = pF(114),
      OF = pF(6070),
      YF = pF(38465),
      XF = pF(1897),
      QF = pF(38471),
      mF = pF(38479),
      IF = pF(35980),
      MF = pF(38486),
      TF = pF(38488);
    const LF = "bloxd-webgpuOffAfterLoss",
      xF = "context:webgl",
      fF = "probe:threw";

    function aF(FF) {
      return FF.includes("Web page caused context loss and was blocked")
    }

    function VF() {
      const FF = document.createElement("canvas");
      let jF = "";
      FF.addEventListener("webglcontextcreationerror", (FF => {
        jF = FF.statusMessage
      }));
      try {
        var pF, HF;
        null === (pF = FF.getContext("webgl")) || void 0 === pF || null === (HF = pF.getExtension("WEBGL_lose_context")) || void 0 === HF || HF.loseContext()
      } catch (oF) {
        return String(oF)
      }
      return jF
    }

    function EF(FF) {
      let jF;
      try {
        jF = FF.getContext("webgl", {
          powerPreference: hF.e
        })
      } catch {
        jF = null
      }
      if (null === jF) return null;
      let pF = null;
      try {
        const FF = jF.getParameter(jF.MAX_TEXTURE_SIZE);
        pF = "number" === typeof FF && FF > 0 ? FF : null
      } catch {
        pF = null
      }
      try {
        var HF;
        null === (HF = jF.getExtension("WEBGL_lose_context")) || void 0 === HF || HF.loseContext()
      } catch {}
      return pF
    }
    const dF = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function nF() {
      return "ios" === (0, gF.getOperatingSystem)() ? "ios" : "other"
    }
    const BF = "mali_valhall",
      AF = new Set(["nvidia_pre_turing"]),
      UF = new Set(["intel_gen7_8"]),
      eF = new Set(["intel_gen11"]);
    const GF = new Set(["powervr_rogue"]);

    function SF(FF, jF, pF) {
      return dF.has(FF) ? "android_arm" === FF && jF === BF && "mobileAndroid" !== pF ? "webgpu_default" : "webgl_default" : null
    }

    function wF(FF) {
      return function(FF) {
        try {
          return FF()
        } catch {
          return null
        }
      }((() => {
        var jF, pF, HF, WF;
        const tF = null !== (jF = null === (pF = FF.info) || void 0 === pF ? void 0 : pF.vendor) && void 0 !== jF ? jF : "";
        return "windows" === (0, gF.getOperatingSystem)() && "" !== tF && "intel" !== (0, gF.normaliseGpuVendor)(tF) ? null : ((0, gF.seedGpuVendor)(tF), (0, RF.i)() ? "webgl_default" : SF((0, oF.l)(), (0, vF.g)(tF, null !== (HF = null === (WF = FF.info) || void 0 === WF ? void 0 : WF.architecture) && void 0 !== HF ? HF : ""), iF.siteUsed))
      }))
    }

    function cF() {
      var FF;
      return {
        gpu: null !== (FF = navigator.gpu) && void 0 !== FF ? FF : null,
        webgl2: MF.i,
        webgl1: () => function(FF) {
          let jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YF.e;
          try {
            jF = FF.getContext("webgl")
          } catch {
            jF = null
          }
          if (null === jF) return [xF];
          const HF = [];
          try {
            for (const oF of pF.extensions) null === jF.getExtension(oF) && HF.push(oF);
            for (const [oF, vF] of Object.entries(pF.limits)) {
              const FF = jF[oF],
                pF = "number" === typeof FF ? jF.getParameter(FF) : null;
              ("number" !== typeof pF || pF < vF) && HF.push(`limit:${oF}`)
            }
            const FF = jF.getShaderPrecisionFormat(jF.VERTEX_SHADER, jF.HIGH_FLOAT);
            (null === FF || FF.precision < pF.vertexHighFloatBits) && HF.push("precision:vertex_high_float")
          } catch {
            HF.push(fF)
          }
          try {
            var oF;
            null === (oF = jF.getExtension("WEBGL_lose_context")) || void 0 === oF || oF.loseContext()
          } catch {}
          return HF
        }(document.createElement("canvas")),
        webgl1First: () => rF((() => function(FF, jF) {
          if ("chrome_os" !== FF) return !1;
          const pF = jF();
          return null !== pF && GF.has((0, vF.k)(pF.vendor, pF.renderer))
        }((0, gF.getOperatingSystem)(), hF.y))),
        offAfterLoss: FF => rF((() => FF ? (0, ZF.I)() : WF.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: DF.h,
        oldIntelDriver: FF => rF((() => (0, yF.j)(FF))),
        intelGen9: FF => rF((() => (0, yF.y)(FF))),
        storeIntelGen9Verdict: FF => {
          sF.j.setItem(yF.M, FF)
        },
        gpuClassWebGlArm: wF,
        storeGpuClassVerdict: FF => {
          sF.j.setItem(yF.J, FF)
        },
        gpuClassOnWebGl: FF => (0, JF.b)(FF),
        webGlDefaultFamily: FF => {
          var jF;
          const pF = (0, vF.g)(FF.vendor, FF.architecture);
          return function(FF, jF) {
            return UF.has(jF) || "chrome_os" === FF && eF.has(jF)
          }(null !== (jF = (0, gF.pageOperatingSystem)()) && void 0 !== jF ? jF : "other", pF)
        },
        storeWebGlDefaultFamilyVerdict: FF => {
          sF.j.setItem(yF.W, FF)
        },
        override: () => uF(),
        claimed: () => {
          const FF = kF((0, KF.j)());
          return "webgpu" === FF && (0, RF.i)() ? null : FF
        },
        webGpuSetting: () => {
          const FF = sF.j.getItem(HF.mc);
          return "boolean" === typeof FF ? FF : null
        },
        heldBack: () => JF.d,
        storeHoldbackSpared: FF => {
          sF.j.setItem(yF.H, FF)
        },
        intelGen9OnWebGl: () => JF.g,
        Yl: () => rF((() => (0, qF.d)(gF.featureFlags.settings.canUseShaderPacks))),
        windows: () => rF((() => "windows" === (0, gF.getOperatingSystem)())),
        defaultCompatibility: IF.e
      }
    }

    function uF() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, tF.r)("render") && "webgl1" === (0, tF.n)("renderer")) return "webgl1";
      const jF = [() => new URLSearchParams(window.location.search).get(CF.b), () => sF.j.getItem(CF.f), () => {
        const jF = localStorage.getItem(LF);
        return null !== jF && FF && localStorage.removeItem(LF), "1" === jF ? "webgl2" : null
      }];
      for (const pF of jF) {
        let FF = null;
        try {
          FF = kF(pF())
        } catch {}
        if (null !== FF) return FF
      }
      return null
    }

    function rF(FF) {
      try {
        return FF()
      } catch {
        return !1
      }
    }

    function kF(FF) {
      return "lite" === FF ? "webgpu" : "webgl2" === FF || "babylon" === FF ? "webgl" : null
    }

    function PF(FF) {
      return "none" === FF || "compatibility_mode" === FF
    }
    async function NF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cF();
      const jF = await async function(FF) {
        const jF = jj(FF),
          {
            source: pF
          } = jF,
          HF = !jF.asked,
          oF = "gpu" in jF && jF.heldBack,
          WF = function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return oF && !PF(FF) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: pF
            } : {
              reason: FF,
              adapter: jF,
              source: pF
            }
          };
        if (!("gpu" in jF)) return WF(jF.refused);
        let tF;
        try {
          tF = await (0, XF.f)((0, bF.q)(jF.gpu, {
            compatibility: Fj(FF, jF)
          }), Yj, `requestAdapter didn't settle in ${Yj/1e3} s`)
        } catch {
          return WF("adapter_error")
        }
        if ("string" === typeof tF) return WF(tF);
        const {
          adapter: KF,
          compatibility: zF
        } = tF, CF = (0, bF.d)(KF);
        if ((0, bF.l)(KF)) return WF("software_adapter", CF);
        const qF = FF.windows() && function(FF) {
          return AF.has((0, vF.g)(FF.vendor, FF.architecture))
        }(CF);
        if (FF.storeHoldbackSpared(qF), oF && !qF) return WF("webgl_holdback");
        const gF = FF.intelGen9(KF);
        FF.storeIntelGen9Verdict(gF);
        const iF = gF ? null : FF.gpuClassWebGlArm(KF);
        FF.storeGpuClassVerdict(null !== iF && void 0 !== iF && iF);
        const lF = FF.webGlDefaultFamily(CF);
        if (FF.storeWebGlDefaultFamilyVerdict(lF), HF && FF.oldIntelDriver(KF)) return WF("old_intel_driver", CF);
        if ("default" === pF && gF && FF.intelGen9OnWebGl()) return WF("intel_gen9", CF);
        if ("default" === pF && null !== iF && FF.gpuClassOnWebGl(iF)) return WF("gpu_class_webgl", CF);
        if ("default" === pF && lF) return WF("gpu_wasm_arm", CF);
        return WF(zF ? "compatibility_mode" : "none", CF)
      }(FF);
      if (PF(jF.reason)) return {
        backend: "webgpu",
        ...jF
      };
      const pF = "webgl1" === FF.override(),
        HF = "not_requested" === jF.reason && ("override" === jF.source || "claim" === jF.source),
        oF = !pF && !HF && FF.webgl1First();
      if (!pF && !oF && FF.webgl2()) return {
        backend: "webgl",
        ...jF
      };
      const WF = FF.webgl1();
      return 0 === WF.length ? {
        backend: "webgl1",
        ...jF
      } : oF && FF.webgl2() ? {
        backend: "webgl",
        ...jF
      } : {
        missing: WF
      }
    }

    function Fj(FF, jF) {
      let {
        source: pF,
        asked: HF
      } = jF;
      return HF || "default" === pF ? (0, IF.j)(HF, FF.defaultCompatibility) : void 0
    }

    function jj(FF) {
      const jF = FF.override(),
        pF = FF.webGpuSetting(),
        HF = null === jF && !0 !== pF && FF.Yl(),
        oF = null !== jF || null !== pF || HF ? null : FF.claimed(),
        vF = null !== jF ? "override" : !0 === pF ? "setting" : HF ? "pack" : !1 === pF ? "setting" : null !== oF ? "claim" : "default",
        WF = function(FF) {
          return "override" === FF || "setting" === FF
        }(vF);
      if ("webgl" === jF || "webgl1" === jF || "webgl" === oF || "setting" === vF && !1 === pF) return {
        source: vF,
        asked: WF,
        refused: "not_requested"
      };
      if (!FF.gpu) return {
        source: vF,
        asked: WF,
        refused: "no_webgpu_api"
      };
      const tF = "default" === vF && FF.heldBack();
      if (tF && !FF.windows()) return {
        source: vF,
        asked: WF,
        refused: "webgl_holdback"
      };
      const KF = WF ? null : FF.offAfterLoss("pack" === vF) ? "off_after_loss" : FF.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== KF ? {
        source: vF,
        asked: WF,
        refused: tF ? "webgl_holdback" : KF
      } : {
        source: vF,
        asked: WF,
        heldBack: tF,
        gpu: FF.gpu
      }
    }

    function pj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...cF(),
          override: () => uF(!1)
        },
        jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF.isWebKit,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nF;
      try {
        if (!jF()) return !1;
        const HF = jj(FF);
        if (!("gpu" in HF) || HF.heldBack) return !1;
        const oF = "default" === HF.source ? SF(pF(), "apple", iF.siteUsed) : null;
        return null === oF || !FF.gpuClassOnWebGl(oF)
      } catch (HF) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", HF), !1
      }
    }
    let Hj = !1;
    async function oj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cF();
      if (null === FF) return null;
      const pF = await NF(jF);
      return Hj = !("missing" in pF) && "webgpu" === pF.backend && "claim" === pF.source, "missing" in pF ? pF : {
        ...pF,
        load: FF[pF.backend]
      }
    }
    async function vj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cF().gpu,
        HF = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== FF.backend) return !1;
      const oF = ij(FF, jF, "indirectDraws", "off", "on");
      if (null !== oF) return oF;
      if (null !== FF.adapter && (0, yF.z)(FF.adapter, HF)) return !0;
      if (null === pF) return !1;
      try {
        var vF;
        const FF = await (0, XF.f)(pF.requestAdapter({
          powerPreference: "low-power"
        }).then((async FF => (null !== FF && await (0, bF.h)(FF), FF))), Yj, `the low-power requestAdapter didn't settle in ${Yj/1e3} s`);
        return (0, yF.z)(null !== (vF = null === FF || void 0 === FF ? void 0 : FF.info) && void 0 !== vF ? vF : {}, HF)
      } catch (WF) {
        return WF instanceof XF.c
      }
    }

    function Wj(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gF.pageOperatingSystem)();
      if ("webgpu" !== FF.backend) return !1;
      const oF = ij(FF, jF, "terrainFetch", "texture", "storage");
      return null !== oF ? oF : null !== FF.adapter && ((0, yF.t)(FF.adapter, pF) || (0, yF.q)(FF.adapter, HF))
    }

    function tj(FF, jF) {
      if ("webgpu" !== FF.backend) return !1;
      const pF = ij(FF, jF, "skyOrder", "early", "last");
      return null !== pF ? pF : null !== FF.adapter && (0, vF.g)(FF.adapter.vendor, FF.adapter.architecture) === BF
    }

    function Kj(FF, jF) {
      if ("webgpu" !== FF.backend) return !1;
      const pF = ij(FF, jF, "uploadCopies", "off", "on");
      return null !== pF ? pF : null !== FF.adapter && "powervr_rogue" === (0, vF.g)(FF.adapter.vendor, FF.adapter.architecture)
    }

    function zj(FF, jF, pF) {
      if ("webgpu" !== FF.backend) return !1;
      const HF = ij(FF, jF, "sceneDepth", "off", "on");
      return null !== HF ? HF : null !== FF.adapter && (0, yF.u)(FF.adapter, pF)
    }

    function Cj(FF, jF) {
      return "webgl" === FF.backend ? ij(FF, jF, "instancedTerrain", "1", "0") : null
    }

    function qj(FF, jF) {
      return "webgpu" !== FF.backend || jF && (null === FF.adapter || !(0, ZF.K)(FF.adapter))
    }

    function gj(FF, jF, pF, HF) {
      const oF = new URLSearchParams(jF).get(pF),
        vF = null !== oF && void 0 !== oF ? oF : null === FF ? null : (0, KF.h)(pF);
      return null !== vF && HF(vF) ? (Hj ||= null === oF && "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), vF) : null
    }

    function ij(FF, jF, pF, HF, oF) {
      const vF = gj(FF, jF, pF, (FF => FF === HF || FF === oF));
      return null === vF ? null : vF === HF
    }

    function lj(FF) {
      return null !== FF && "missing" in FF
    }

    function sj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Jj(),
        pF = arguments.length > 2 ? arguments[2] : void 0;
      return jF ? function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WF.e,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const HF = "start_failed" === FF || "pipeline_failed" === FF,
            oF = (0, TF.h)(FF, pF),
            vF = jF.turnOffWebGpuAfterDeviceLoss(HF ? "visible" : (0, ZF.p)((0, lF.j)()), HF, oF);
          return Hj && (0, KF.s)("webgpuLoss"), jF.isWebGpuOffAfterLoss() && "webgpu" === kF(sF.j.getItem(CF.f)) && sF.j.removeItem(CF.f), (0, tF.r)("webgpuloss") && (0, zF.d)((jF => {
            var pF;
            jF.noteWebGpuLoss("wasm", vF ? FF : `${FF}, which storage didn't keep`, null !== (pF = oF.message) && void 0 !== pF ? pF : null)
          })), vF
        } catch {
          return !1
        }
      }(FF, WF.e, pF) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Zj = "framePacing";

    function yj(FF, jF) {
      const pF = gj("webgpu" === (null === jF || void 0 === jF ? void 0 : jF.backend) ? jF : null, FF, Zj, (FF => /^\d{1,9}$/.test(FF)));
      return null === pF ? void 0 : Number(pF)
    }

    function Jj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === kF(new URLSearchParams(FF).get(CF.b))
      } catch {
        return !1
      }
    }

    function Rj(FF) {
      return !!Dj(FF) || FF instanceof Error && !(FF instanceof WebAssembly.RuntimeError) && FF.message.startsWith(`${OF.n.RenderSurfaceUnusable}:`)
    }

    function Dj(FF) {
      const {
        name: jF,
        message: pF
      } = null !== FF && void 0 !== FF ? FF : {};
      return "InvalidStateError" === jF && "string" === typeof pF && pF.startsWith("GPUDevice.")
    }

    function hj(FF) {
      const jF = FF;
      return "function" === typeof jF.OvF && "function" === typeof jF.QvF ? jF : null
    }

    function bj(FF) {
      return "function" === typeof FF.Zy ? FF : null
    }
    const Oj = "openRenderer";
    const Yj = 5e3,
      Xj = 15e3;

    function Qj(FF, jF, pF, HF, oF, vF) {
      return (0, XF.f)(function(FF, jF, pF, HF, oF, vF) {
        const WF = (0, QF.e)(FF, jF, (() => FF.Zy(pF, HF, oF, vF.indirectHangs, vF.storagePullBreaks, vF.splitPassBreaks, vF.earlySky, vF.instancedTerrain, vF.cellLight, vF.framesAhead, vF.webGpuRestores, vF.bufferCopiesCrash, vF.khrWarmLinks, vF.heldFrames))),
          {
            firstVertex: tF
          } = vF;
        return void 0 === tF ? WF : WF.then((FF => ((0, mF.e)(pF, tF), FF)))
      }(FF, jF, pF, HF, oF, vF), Xj, `${OF.n.RenderSurfaceUnusable}: the renderer didn't open in ${Xj/1e3} s`, Ij)
    }
    async function mj(FF, jF, pF, HF, oF, vF) {
      if ("function" !== typeof FF.cWF) throw new Error("this core has no set_renderer");
      const WF = await Qj(jF, Oj, pF, oF, HF, vF);
      try {
        FF.cWF(WF)
      } catch (tF) {
        throw Ij(WF), tF
      }
    }

    function Ij(FF) {
      try {
        FF.free()
      } catch {}
    }
  },
  38652: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    const HF = {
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
  38529: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      f: () => sF,
      h: () => gF,
      l: () => qF
    });
    const HF = 2e3,
      oF = "unavailable";
    let vF = () => Promise.resolve().then((() => pF(2041))),
      WF = null,
      tF = null,
      KF = zF();

    function zF() {
      let FF = () => {};
      return {
        promise: new Promise((jF => {
          FF = () => {
            jF(null)
          }
        })),
        resolve: FF
      }
    }

    function CF() {
      if (null === WF) {
        const FF = vF();
        WF = FF, FF.then((jF => {
          WF === FF && (tF = jF)
        }), (() => {
          WF === FF && (WF = null)
        }))
      }
      return WF
    }

    function qF() {
      CF().catch((() => {}))
    }

    function gF() {
      KF.resolve()
    }

    function iF(FF, jF, pF, HF) {
      if (null === FF) return {
        errorKind: jF,
        fingerprint: oF,
        dedupe: `${jF}|${HF}`
      };
      const {
        fingerprint: vF
      } = FF.clientErrorKey(jF, pF, HF);
      return {
        errorKind: jF,
        fingerprint: vF,
        dedupe: vF
      }
    }

    function lF(FF, jF, pF, HF) {
      return null === tF ? HF ? (qF(), iF(null, FF, jF, pF)) : null : iF(tF, FF, jF, pF)
    }
    async function sF(FF, jF, pF) {
      let oF;
      const vF = new Promise((FF => {
        oF = setTimeout((() => {
          FF(null)
        }), HF)
      }));
      try {
        return iF(await Promise.race([CF(), vF, KF.promise]), FF, jF, pF)
      } catch {
        return iF(null, FF, jF, pF)
      } finally {
        clearTimeout(oF)
      }
    }
  },
  38525: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BUILT_IN_ANIMATIONS_SITE: () => jj,
      CAMERA_DIRECTOR_SITE: () => tj,
      CORE_ERRORS_SITE: () => GF,
      EVENT_OVERFLOW_SITE: () => Fj,
      FIRST_VIEW_SITE: () => oj,
      GraphicsLostError: () => vp,
      JOIN_SITE: () => wF,
      LEAVE_SITE: () => cF,
      MAIN_THREAD_SITE: () => vj,
      MODEL_FEED_SITE: () => uF,
      MODEL_POOL_SITE: () => rF,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Cj,
      NON_FATAL_REPORTS_PER_SESSION: () => Mj,
      PREVIEW_ANIMATIONS_SITE: () => NF,
      RENDER_RELOAD_SITE: () => PF,
      REQUEST_DEVICE_SITE: () => Wj,
      TEXTURE_NAMES_SITE: () => kF,
      TEXTURE_PACK_FEED_SITE: () => pj,
      TEXTURE_PACK_SWAP_SITE: () => Hj,
      TurnstilePageError: () => Zp,
      WASM_LOAD_SITE: () => SF,
      countRenderLost: () => FH,
      crashError: () => Vj,
      crashReportsSettled: () => wj,
      deviceLossFields: () => Pj,
      deviceLossWords: () => rp,
      flushCrashReports: () => Gj,
      joinFailureCode: () => yp,
      loadRecoveryCode: () => Cp,
      lokiTransport: () => ij,
      modelFailureCode: () => Yp,
      readTrap: () => jp,
      renderLoss: () => Np,
      renderReloadMessage: () => kp,
      reportCameraDirectorFault: () => Gp,
      reportCoreErrors: () => rj,
      reportCrash: () => Ej,
      reportDataLoadFailure: () => WH,
      reportDisconnect: () => bp,
      reportDroppedRequiredLimits: () => gp,
      reportEventOverflow: () => Lp,
      reportFirstViewNoTerrain: () => np,
      reportFirstViewUnshown: () => Bp,
      reportLightFault: () => ap,
      reportLoadRecovery: () => qp,
      reportLoadReload: () => lp,
      reportMainStall: () => Ap,
      reportMemoryShed: () => Ep,
      reportModelFailure: () => Xp,
      reportModelPoolFailure: () => Qp,
      reportModelsModuleRetry: () => mp,
      reportNoBackendRetry: () => Kp,
      reportPageJoinFailure: () => Rp,
      reportReconnectGaveUp: () => Op,
      reportRenderRecovery: () => Aj,
      reportRenderReload: () => HH,
      reportReplayFault: () => ep,
      reportStaleBuildReload: () => KH,
      reportStoppedCore: () => Hp,
      reportTerrainTextureFailure: () => oH,
      reportTexturePackFeedLoadFailure: () => Mp,
      reportTexturePackKeptOut: () => Tp,
      reportUnstreamedCoreLoad: () => sp,
      reportUnusedSeat: () => hp,
      reportWorkerLost: () => xp,
      reportWorkerStartTimeout: () => Up,
      reportWorldgenGaveUp: () => Vp,
      reportWorldgenLoadFailure: () => Ip,
      reportWorldgenWorkerLost: () => fp,
      resetCrashReports: () => cj,
      setCrashAdPreload: () => bj,
      setCrashBackend: () => hj,
      setCrashScreen: () => Jj,
      setCrashTransport: () => Zj,
      showCrash: () => pp,
      showJoinFailure: () => Jp,
      showUnsupported: () => Wp,
      unknownSkyWords: () => uj,
      unsupportedCrashScreen: () => tp,
      warmCrashCounts: () => nj
    });
    var HF = pF(1200),
      oF = pF(1537),
      vF = pF(166),
      WF = pF(1518),
      tF = pF(1451),
      KF = pF(2055),
      zF = pF(264),
      CF = pF(2051),
      qF = pF(5363),
      gF = pF(38529),
      iF = pF(6064),
      lF = pF(38536),
      sF = pF(35862),
      ZF = pF(2590),
      yF = pF(35854),
      JF = pF(5526),
      RF = pF(121),
      DF = pF(117),
      hF = pF(2599),
      bF = pF(7786),
      OF = pF(1897),
      YF = pF(38545),
      XF = pF(38580),
      QF = pF(38593),
      mF = pF(38599),
      IF = pF(38608),
      MF = pF(38506),
      TF = pF(2530),
      LF = pF(2533),
      xF = pF(38634),
      fF = pF(38587),
      aF = pF(38645),
      VF = pF(38655),
      EF = pF(691),
      dF = pF(4777),
      nF = pF(38247),
      BF = pF(38471),
      AF = pF(38253),
      UF = pF(38660);
    const eF = "[bloxd-wasm-client]",
      GF = "coreErrors",
      SF = "wasmLoad",
      wF = "join",
      cF = "leave",
      uF = "modelFeed",
      rF = "modelWorkerPool",
      kF = "textureNames",
      PF = "renderReload",
      NF = "previewAnimations",
      Fj = "eventOverflow",
      jj = "builtInAnimations",
      pj = "texturePackFeed",
      Hj = "texturePackSwap",
      oj = "firstView",
      vj = "mainThread",
      Wj = "requestDevice",
      tj = "cameraDirector",
      Kj = 300,
      zj = 64,
      Cj = 8;
    let qj = 0;
    const gj = new Set,
      ij = (FF, jF) => {
        const pF = Oj[FF.kind],
          HF = {
            backend: Rj,
            adPreload: Dj
          };
        if (null === pF) return void lj(FF, jF, HF, null);
        const oF = (0, gF.e)(pF, FF.message, FF.code, FF.fatal);
        null === oF ? ej("Loki", (async () => {
          lj(FF, jF, HF, await (0, gF.f)(pF, FF.message, FF.code))
        })) : lj(FF, jF, HF, oF)
      };

    function lj(FF, jF, pF, HF) {
      let {
        backend: oF,
        adPreload: vF
      } = pF;
      const {
        kind: WF,
        code: KF,
        site: zF,
        fatal: qF,
        details: gF
      } = FF;
      if (!qF)
        if (null === HF || (0, CF.e)(HF.errorKind) || gj.has(HF.dedupe)) {
          if (qj >= Cj) return;
          qj++
        } else gj.add(HF.dedupe);
      const iF = {
        ...gF,
        kind: WF,
        code: KF,
        site: zF,
        fatal: String(qF),
        backend: oF
      };
      vF && (iF.adPreload = "true"), null !== HF && (iF.errorKind = HF.errorKind, iF.fingerprint = HF.fingerprint), jF instanceof Error && "string" === typeof jF.stack && (iF.causeStack = jF.stack.slice(0, 2e3)), (0, tF.es)(Vj(FF, jF), iF)
    }
    let sj = ij;

    function Zj(FF) {
      const jF = sj;
      return sj = FF, jF
    }
    let yj = () => {};

    function Jj(FF) {
      const jF = yj;
      return yj = FF, jF
    }
    let Rj = "unpicked",
      Dj = !1;

    function hj(FF) {
      Rj = FF
    }

    function bj(FF) {
      Dj = FF
    }
    const Oj = {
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
      Yj = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Xj = new Set(["unstreamedLoad"]),
      Qj = new Set(["linkCensus", "linksReadAfterView"]);

    function mj(FF) {
      return Qj.has(FF) || Xj.has(FF)
    }
    let Ij = !1;
    const Mj = 20,
      Tj = new Map;
    let Lj = 0,
      xj = 0;
    const fj = new Set,
      aj = new Set;

    function Vj(FF, jF) {
      const pF = Object.assign(new Error(`${FF.code}: ${FF.message}`), {
        name: "WasmClientCrash",
        cause: null !== jF && void 0 !== jF ? jF : void 0
      });
      return jF instanceof Error && jF.stack && (pF.stack = jF.stack), pF
    }

    function Ej(FF) {
      var jF, HF;
      const {
        kind: oF,
        code: vF,
        site: WF,
        fatal: tF,
        message: zF,
        error: CF
      } = FF, qF = !1 !== FF.toTransport && !Xj.has(oF), gF = !tF && qF && !Qj.has(oF), iF = {
        kind: oF,
        code: vF,
        site: WF,
        fatal: tF,
        message: zF,
        details: null !== (jF = FF.details) && void 0 !== jF ? jF : {}
      }, lF = `${vF}@${WF}${void 0===FF.instance?"":`#${FF.instance}`}${tF?"!":""}`, sF = (null !== (HF = Tj.get(lF)) && void 0 !== HF ? HF : 0) + 1;
      if (Tj.set(lF, sF), 1 === sF && (mj(oF) || Uj((() => {
          const jF = FF.countAs;
          void 0 === jF || fj.has(jF.errorKind) ? (0, KF.i)(oF, vF, zF) : (0, KF.f)(jF.errorKind, jF.code, `${jF.error.name}: ${jF.error.message}`)
        }))), void 0 !== FF.countAs && 1 === sF && Bj(FF.countAs), sF > 1 ? 0 === (sF & sF - 1) && Uj((() => {
          console.warn(`${eF} ${vF} at ${WF} reported ${sF} times`)
        })) : gF && Lj >= Mj ? Uj((() => {
          console.warn(`${eF} ${oF} ${vF} at ${WF}: ${zF} (not sent: the session's ${Mj} went)`, iF.details, null !== CF && void 0 !== CF ? CF : "")
        })) : (gF && Lj++, function(FF, jF, HF, oF) {
          var vF, WF;
          const {
            kind: tF,
            code: zF,
            site: CF,
            fatal: qF,
            message: gF,
            details: iF
          } = FF;
          Uj((() => {
            (qF ? console.error : console.warn)(`${eF} ${tF} ${zF} at ${CF}: ${gF}`, iF, null !== jF && void 0 !== jF ? jF : "")
          }));
          const lF = Yj[tF],
            sF = null !== (vF = null !== (WF = Oj[tF]) && void 0 !== WF ? WF : lF) && void 0 !== vF ? vF : null;
          oF || null === sF || dj((async () => {
            const {
              reportCappedWasmFailure: jF,
              reportUncappedWasmFailure: HF,
              reportWasmFailure: oF
            } = await pF.e(230).then((() => pF(35847))), vF = Qj.has(tF) ? HF : void 0 === lF ? oF : jF, WF = function(FF) {
              let {
                kind: jF,
                site: pF,
                fatal: HF,
                details: oF
              } = FF;
              if ("crash" !== jF) return;
              return {
                ...oF,
                site: pF,
                fatal: String(HF)
              }
            }(FF), CF = () => {
              void 0 === WF ? vF(sF, gF, zF) : vF(sF, gF, zF, WF)
            };
            mj(tF) ? (0, KF.c)(CF) : CF()
          }));
          HF && Uj((() => {
            sj(FF, jF)
          }))
        }(iF, CF, qF, void 0 !== FF.countAs)), tF) {
        var ZF;
        const jF = null !== (ZF = FF.screen) && void 0 !== ZF ? ZF : {
          text: (0, VF.c)(iF, !0),
          reload: !0,
          stillBlocked: null
        };
        Uj((() => {
          yj(jF)
        }))
      }
      return iF
    }

    function dj(FF) {
      ej("counts", (async () => {
        const {
          peekVisitSessionId: jF
        } = await Promise.resolve().then((() => pF(708)));
        null !== jF() && (await FF(), Ij = !0)
      }))
    }

    function nj() {
      Promise.all([Promise.resolve().then((() => pF(708))), pF.e(230).then((() => pF(35847)))]).catch((FF => {
        console.warn(`${eF} the counts' modules didn't load ahead`, FF)
      }))
    }

    function Bj(FF) {
      fj.has(FF.errorKind) || (fj.add(FF.errorKind), dj((async () => {
        const {
          reportClientError: jF
        } = await Promise.resolve().then((() => pF(2038)));
        jF(FF.errorKind, FF.error, FF.code, !0, void 0, FF.fields)
      })))
    }

    function Aj(FF, jF) {
      ej("render_lost", (async () => {
        const [{
          reportClientError: HF
        }, {
          CAPPED_COUNTS_VISIT_CAP: oF
        }] = await Promise.all([Promise.resolve().then((() => pF(2038))), pF.e(230).then((() => pF(35847)))]);
        HF("render_lost", jF, FF, !0, oF)
      }))
    }

    function Uj(FF) {
      try {
        FF()
      } catch (jF) {
        try {
          console.warn(`${eF} could not send a report`, jF)
        } catch {}
      }
    }

    function ej(FF, jF) {
      try {
        const pF = jF().catch((jF => {
          console.warn(`${eF} could not send the report to ${FF}`, jF)
        })).finally((() => {
          aj.delete(pF)
        }));
        aj.add(pF)
      } catch (pF) {
        console.warn(`${eF} could not send the report to ${FF}`, pF)
      }
    }
    async function Gj(FF) {
      let jF;
      (0, gF.h)();
      const pF = new Promise((pF => {
        jF = setTimeout(pF, FF)
      }));
      await Promise.race([Sj(), pF]), clearTimeout(jF)
    }
    async function Sj() {
      if (await Promise.allSettled([...aj]), Ij) try {
        const {
          flushClientAnalyticsEvents: FF
        } = await Promise.resolve().then((() => pF(1710)));
        await FF()
      } catch (FF) {
        console.warn(`${eF} could not send the counts`, FF)
      }
    }
    async function wj() {
      for (; aj.size > 0;) await Promise.allSettled([...aj])
    }

    function cj() {
      Tj.clear(), Lj = 0, Ij = !1, qj = 0, gj.clear(), xj = 0, fj.clear(), (0, lF.p)()
    }

    function uj(FF) {
      const jF = "object" === typeof FF && null !== FF ? FF.type : FF;
      return "string" !== typeof jF ? "sky not named" : `sky ${JSON.stringify(Array.from(jF).slice(0,zj).join(""))}`
    }

    function rj(FF, jF, pF, HF) {
      xj += jF;
      for (const {
          code: tF,
          detail: KF
        }
        of FF) {
        var oF, vF, WF;
        const FF = (0, iF.ge)(tF),
          jF = (0, lF.e)(tF, KF),
          zF = jF ? "CORE-RenderLinkPending" : `CORE-${FF}`,
          CF = (0, lF.b)(tF, KF),
          qF = null === HF || void 0 === HF ? void 0 : HF(tF, KF),
          gF = void 0 !== (null === CF || void 0 === CF ? void 0 : CF.gpuDetails),
          ZF = gF ? null === (oF = (0, DF.x)()) || void 0 === oF ? void 0 : oF.renderer : void 0,
          yF = gF ? ` ${(0,lF.j)()}` : "",
          JF = Array.from([ZF && `gpu ${(0,sF.d)(ZF)}`, qF].filter(Boolean).join("; ")).slice(0, Kj).join(""),
          RF = `core error ${FF}${null!==(vF=null===CF||void 0===CF?void 0:CF.words)&&void 0!==vF?vF:""}${yF}${JF?`: ${JF}`:""}`,
          hF = {
            errorCode: String(tF),
            detail: String(KF),
            droppedBefore: String(xj),
            wasmBuild: pF.wasm,
            clientVersion: pF.client,
            ...null === CF || void 0 === CF ? void 0 : CF.gpuDetails,
            ...Pj(tF, KF)
          };
        null !== CF && (0, lF.n)(CF) ? Uj((() => {
          console.warn(`${eF} coreError ${zF}: ${RF} (not sent: the session's render warnings of its kind went)`, hF)
        })) : kj(tF) ? Uj((() => {
          console.warn(`${eF} coreError ${zF}: ${RF} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, hF)
        })) : Ej({
          kind: jF ? "recovered" : Fp(tF, KF),
          code: zF,
          site: GF,
          fatal: !1,
          message: RF,
          details: hF,
          instance: null !== (WF = null === CF || void 0 === CF ? void 0 : CF.instance) && void 0 !== WF ? WF : Nj(tF, KF)
        })
      }
    }

    function kj(FF) {
      if (FF !== iF.E.AudioUnknownSound && FF !== iF.E.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: jF,
        lobbyName: pF
      } = (0, WF.b)();
      return null !== jF && (!!(0, HF.k)(jF) || FF === iF.E.AudioUnknownSound && (0, oF.h)(jF, pF))
    }

    function Pj(FF, jF) {
      if (FF !== iF.E.RenderDeviceLost) return;
      const pF = jF >>> iF.M.LINKS_IN_FLIGHT_SHIFT & iF.M.LINKS_IN_FLIGHT_MAX,
        HF = jF >>> iF.M.OLDEST_LINK_SHIFT & iF.M.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(pF),
        oldestLinkMs: String(HF * iF.M.OLDEST_LINK_UNIT_MS)
      }
    }

    function Nj(FF, jF) {
      return FF === iF.E.RenderDeviceLost && 0 !== (jF & iF.M.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Fp(FF, jF) {
      return FF === iF.E.JobsHeapGaveUp ? "meshHeap" : (0, lF.f)(FF, jF) ? "linksReadAfterView" : (0, lF.c)(FF, jF) ? "linkCensus" : "coreError"
    }

    function jp(FF) {
      return (0, nF.m)(FF instanceof BF.b ? FF.trap : FF, TF.E, TF.kb)
    }

    function pp(FF, jF, pF) {
      return op(FF, jF, pF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Hp(FF, jF, pF) {
      return op(FF, jF, pF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function op(FF, jF, pF, HF, oF) {
      let {
        memoryDetails: vF = {},
        memoryStep: WF
      } = HF;
      const {
        code: tF,
        details: KF,
        message: zF
      } = (0, YF.K)(FF, jF), CF = [];
      Object.assign(KF, (0, AF.g)(FF.error)), null !== pF && (KF.trapKind = pF.kind, null !== pF.panic && (KF.panic = (0, nF.j)(pF.panic)), pF.refusedBytes > 0 && (KF.refusedAllocation = String(pF.refusedBytes)), CF.push((0, nF.q)(pF.kind, pF.refusedBytes))), void 0 !== WF && CF.push(`memory=${WF}`);
      const qF = FF.error instanceof vp;
      return qF && (0, EF.D)(), Ej({
        kind: "crash",
        code: tF,
        site: FF.site,
        fatal: oF,
        message: [...CF, zF].join("; "),
        details: {
          ...KF,
          ...vF,
          ...void 0 === WF ? {} : {
            memoryStep: WF
          }
        },
        error: FF.error,
        screen: qF ? tp("graphicsLost") : void 0
      })
    }
    class vp extends Error {}

    function Wp(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== FF && (0, EF.D)(), Ej({
        kind: "unsupported",
        code: jF,
        site: SF,
        fatal: !0,
        message: pF,
        details: {
          ...HF,
          cause: FF,
          status: jF
        },
        screen: tp(FF)
      })
    }

    function tp(FF) {
      const jF = (0, vF.w)(RF.siteUsed),
        pF = (0, VF.q)(FF, jF),
        HF = "noContext" === FF || "graphicsLost" === FF ? (0, VF.i)(FF, jF) : null;
      return {
        text: pF,
        reload: "general:tryAgain" === pF.confirm,
        stillBlocked: HF
      }
    }

    function Kp(FF, jF, pF) {
      return Ej({
        kind: "recovered",
        code: "reprobed" === FF ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: SF,
        fatal: !1,
        message: pF,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: jF,
          step: FF
        }
      })
    }
    const zp = 9;

    function Cp(FF) {
      const jF = "recovered" === FF.outcome ? "recovered" : "gave_up",
        pF = "load" === FF.step ? `wasm_load_${jF}${FF.oom?"_oom":""}` : `no_context_${jF}`;
      return "recovered" === FF.outcome ? `${pF}_t${Math.min(FF.tries,zp)}` : "load" === FF.step ? `${pF}_${FF.stage}` : pF
    }

    function qp(FF) {
      const {
        step: jF,
        outcome: pF,
        tries: HF,
        detail: oF,
        details: vF = {}
      } = FF, WF = "load" === FF.step ? {
        stage: FF.stage,
        ...FF.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Ej({
        kind: "recovered",
        code: Cp(FF),
        site: SF,
        fatal: !1,
        message: oF,
        details: {
          ...vF,
          step: jF,
          outcome: pF,
          tries: String(HF),
          ...WF
        }
      })
    }

    function gp(FF) {
      return Ej({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Wj,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: FF.join(",")
        }
      })
    }
    const ip = "reload=wasm";

    function lp(FF, jF, pF) {
      return Ej({
        kind: "unsupported",
        code: jF,
        site: SF,
        fatal: !1,
        message: [ip, pF].join("; "),
        details: {
          cause: FF,
          status: jF,
          fallback: "wasmReload"
        }
      })
    }

    function sp() {
      const {
        code: FF,
        message: jF
      } = dF.c;
      return Ej({
        kind: "unstreamedLoad",
        code: FF,
        site: SF,
        fatal: !1,
        message: jF
      })
    }
    class Zp extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function yp(FF) {
      return FF instanceof mF.k ? 0 === FF.code ? "JOIN-matchmake" : `JOIN-${FF.code}` : FF instanceof mF.b ? 0 === FF.code ? `JOIN-${FF.stage}` : `JOIN-${FF.stage}-${FF.code}` : FF instanceof QF.e ? "JOIN-gameCode" : FF instanceof Zp ? "JOIN-turnstilePage" : FF instanceof mF.w ? "JOIN-trafficCheck" : FF instanceof bF.e ? "JOIN-timeout" : "JOIN-network"
    }

    function Jp(FF, jF) {
      const pF = (0, AF.l)(FF),
        HF = {
          wasmBuild: jF.wasm,
          clientVersion: jF.client
        },
        oF = FF instanceof Zp ? {
          text: (0, VF.l)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        vF = (0, IF.f)(FF),
        WF = "expected" !== vF;
      return Ej({
        kind: "join",
        code: yp(FF),
        site: wF,
        fatal: !0,
        message: pF,
        details: HF,
        error: FF,
        screen: oF,
        toTransport: WF,
        instance: vF
      })
    }

    function Rp(FF, jF, pF) {
      var HF;
      const oF = (0, IF.f)(FF),
        vF = {
          cause: (FF instanceof mF.b || FF instanceof mF.k) && null !== (HF = FF.serverText) && void 0 !== HF ? HF : "",
          sinceJoinStart: (0, hF.e)(pF.sinceJoinStartMs),
          game: pF.game,
          ...(0, hF.l)(),
          wasmBuild: jF.wasm,
          clientVersion: jF.client
        };
      return Ej({
        kind: "pageJoin",
        code: yp(FF),
        site: wF,
        fatal: !1,
        message: (0, AF.l)(FF),
        details: vF,
        error: FF,
        toTransport: "unrecognised" === oF,
        instance: oF
      })
    }
    const Dp = {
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

    function hp(FF, jF) {
      let {
        unused: pF,
        answered: HF,
        yV: oF
      } = FF;
      const {
        code: vF,
        message: WF
      } = Dp[pF], tF = {
        unused: pF,
        answered: String(HF),
        yV: String(oF),
        wasmBuild: jF.wasm,
        clientVersion: jF.client
      };
      return Ej({
        kind: "seat",
        code: vF,
        site: wF,
        fatal: !1,
        message: WF,
        details: tF
      })
    }

    function bp(FF, jF, pF) {
      var HF;
      let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (HF = FF.name) && void 0 !== HF ? HF : String(FF.code);
      const vF = {
          closeCode: String(FF.code),
          recognised: String(null !== FF.name),
          closeReason: pF.closeReason,
          sinceJoined: (0, hF.e)(pF.sinceJoinedMs),
          game: pF.game,
          ...(0, hF.l)(),
          wasmBuild: jF.wasm,
          clientVersion: jF.client
        },
        WF = null === FF.name && !(0, hF.g)(FF.code);
      return Ej({
        kind: "disconnect",
        code: oF,
        site: cF,
        fatal: !1,
        message: "Left room",
        details: vF,
        toTransport: WF
      })
    }

    function Op(FF, jF) {
      const pF = {
        ...(0, ZF.q)(FF),
        wasmBuild: jF.wasm,
        clientVersion: jF.client
      };
      return Ej({
        kind: "disconnect",
        code: `reconnect-${FF.reason}`,
        site: wF,
        fatal: !1,
        message: "Reconnect failed",
        details: pF
      })
    }

    function Yp(FF) {
      return FF.error instanceof LF.e ? `MODEL-${FF.error.status}` : FF.error instanceof xF.k ? "MODEL-ring" : "MODEL-network"
    }

    function Xp(FF, jF) {
      const pF = Yp(FF),
        HF = `model file ${FF.file} ${FF.startup?"(startup) ":""}could not load`,
        oF = {
          file: String(FF.file),
          url: FF.url,
          wasmBuild: jF.wasm,
          clientVersion: jF.client
        };
      return Ej({
        kind: FF.startup ? "model" : "modelLate",
        code: pF,
        site: uF,
        fatal: FF.startup,
        message: HF,
        details: oF,
        error: FF.error
      })
    }

    function Qp(FF, jF) {
      const pF = {
        wasmBuild: jF.wasm,
        clientVersion: jF.client
      };
      return Ej({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: rF,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: pF,
        error: FF
      })
    }

    function mp(FF, jF, pF) {
      const HF = {
        delayMs: String(jF),
        wasmBuild: pF.wasm,
        clientVersion: pF.client
      };
      FF instanceof LF.e && (HF.status = String(FF.status));
      return Ej({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: rF,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: HF,
        error: FF
      })
    }

    function Ip(FF, jF) {
      const pF = {
        wasmBuild: jF.wasm,
        clientVersion: jF.client
      };
      return Ej({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: YF.G,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: pF,
        error: FF
      })
    }

    function Mp(FF, jF) {
      const pF = {
        wasmBuild: jF.wasm,
        clientVersion: jF.client
      };
      return Ej({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: pj,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: pF,
        error: FF
      })
    }

    function Tp(FF, jF, pF, HF) {
      const oF = {
        wasmBuild: HF.wasm,
        clientVersion: HF.client
      };
      return Ej({
        kind: "texturePackKeptOut",
        code: (0, qF.d)("wasm", FF, jF),
        site: Hj,
        fatal: !1,
        message: jF.detail,
        details: oF,
        error: pF
      })
    }

    function Lp(FF, jF) {
      const {
        frames: pF,
        acks: HF,
        mask: oF,
        outcome: vF
      } = FF, WF = {
        frames: String(pF),
        acks: String(HF),
        mask: String(oF),
        outcome: null !== vF && void 0 !== vF ? vF : "resynced",
        wasmBuild: jF.wasm,
        clientVersion: jF.client
      };
      return Ej({
        kind: "recovered",
        code: "rejoined" === vF ? "CORE-eventOverflowRejoin" : "failed" === vF ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Fj,
        fatal: !1,
        message: `the event buffer refused records in ${pF} frames`,
        details: WF
      })
    }

    function xp(FF, jF, pF) {
      return Ej({
        kind: "recovered",
        code: "CORE-workerLost",
        site: FF,
        fatal: !1,
        message: `a ${FF} worker was lost`,
        details: {
          reason: jF,
          wasmBuild: pF.wasm,
          clientVersion: pF.client
        }
      })
    }

    function fp(FF, jF, pF, HF) {
      const oF = {
          reason: FF,
          pageBuild: HF.build,
          pageAgeMin: String(Math.floor(HF.ageMs / 6e4)),
          wasmBuild: pF.wasm,
          clientVersion: pF.client
        },
        vF = jF ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Ej({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: YF.G,
        fatal: !1,
        message: vF,
        details: oF
      })
    }

    function ap(FF, jF, pF) {
      const HF = {
        wasmBuild: pF.wasm,
        clientVersion: pF.client
      };
      return Ej({
        kind: "recovered",
        code: FF,
        site: YF.t,
        fatal: !1,
        message: jF,
        details: HF
      })
    }

    function Vp(FF, jF) {
      const pF = {
        lastReason: FF,
        wasmBuild: jF.wasm,
        clientVersion: jF.client
      };
      return Ej({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: YF.G,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: pF
      })
    }

    function Ep(FF, jF, pF) {
      return Ej({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: YF.s,
        fatal: !1,
        message: `${(0,MF.A)(FF)}: the session shed load`,
        details: {
          cause: FF,
          ...jF,
          wasmBuild: pF.wasm,
          clientVersion: pF.client
        }
      })
    }

    function dp(FF, jF, pF, HF) {
      var oF, vF;
      return {
        game: FF,
        cause: jF,
        census: null === pF ? "none" : JSON.stringify(pF),
        gpu: null !== (oF = null === (vF = (0, DF.x)()) || void 0 === vF ? void 0 : vF.renderer) && void 0 !== oF ? oF : "",
        browser: (0, lF.j)(),
        wasmBuild: HF.wasm,
        clientVersion: HF.client
      }
    }

    function np(FF, jF, pF, HF) {
      const oF = (0, lF.k)(),
        vF = {
          ...dp(FF, jF, pF, HF),
          renderWarned: String(oF)
        },
        WF = `first view drew no whole terrain in ${fF.d/1e3} s, ${jF}${oF?", render warned":""}`;
      return Ej({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: oj,
        fatal: !1,
        message: WF,
        details: vF
      })
    }

    function Bp(FF, jF, pF, HF, oF) {
      const vF = {
          ...dp(FF, pF.cause, HF, oF),
          waitedMs: String(Math.round(jF.waitedMs)),
          visibleMs: String(Math.round(jF.visibleMs)),
          drawnMs: String(Math.round(jF.drawnMs)),
          frames: String(jF.frames),
          renderPending: String(pF.renderPending),
          viewWait: null === pF.wait ? "none" : pF.wait.slice(0, 6).join(",")
        },
        WF = (0, XF.h)(jF, pF);
      return Ej({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: oj,
        fatal: !1,
        message: WF,
        details: vF
      })
    }

    function Ap(FF, jF, pF, HF, oF) {
      const vF = (0, yF.d)(),
        WF = (0, yF.c)(FF, jF, pF, HF, vF),
        tF = {
          gpuModel: vF,
          wasmBuild: oF.wasm,
          clientVersion: oF.client
        };
      return Ej({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: vj,
        fatal: !1,
        message: WF,
        details: tF
      })
    }

    function Up(FF, jF, pF) {
      return Ej({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: FF,
        fatal: !1,
        message: `a ${FF} worker did not start`,
        details: {
          waitedMs: String(Math.round(jF)),
          wasmBuild: pF.wasm,
          clientVersion: pF.client
        }
      })
    }

    function ep(FF, jF, pF) {
      return Ej({
        kind: "recovered",
        code: "CORE-replayFault",
        site: FF,
        fatal: !1,
        message: `the replay's ${FF} failed`,
        details: {
          wasmBuild: pF.wasm,
          clientVersion: pF.client
        },
        error: jF
      })
    }

    function Gp(FF, jF) {
      const pF = {
          wasmBuild: jF.wasm,
          clientVersion: jF.client
        },
        HF = FF instanceof Error ? FF.message : String(FF);
      return Ej({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: tj,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: pF,
        instance: HF,
        error: FF
      })
    }
    const Sp = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function wp(FF) {
      if (0 === FF) return "none";
      const jF = [60, 600, 3600].find((jF => FF < jF));
      return void 0 === jF ? "ge3600" : `lt${jF}`
    }

    function cp(FF, jF) {
      return null === FF ? "unbound" : (0, JF.h)(jF - FF)
    }

    function rp(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (FF & iF.M.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (FF & iF.M.LINKS_RUNNING) ? "links running" : "", `frames ${(0,sF.d)(wp(FF&iF.M.FRAMES))}`, `up ${(0,sF.d)(cp(jF,pF))}`].filter(Boolean).join(", ")
    }

    function kp(FF, jF, pF) {
      const HF = "lost" === jF && void 0 !== pF ? ` (${pF})` : "";
      return `the ${FF} ${Sp[jF]}${HF}`
    }
    const Pp = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Np(FF, jF, pF, HF) {
      var oF;
      let {
        restoreLost: vF = !1,
        adapterRemembered: WF = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, tF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const KF = null === pF || void 0 === pF ? void 0 : pF.message,
        zF = "pipeline_failed" === jF ? jF : pF instanceof OF.c ? "timeout" : (0, JF.n)("frames_refused" === jF, "string" === typeof KF ? KF : ""),
        CF = null === HF.boundAtMs ? "unbound" : `up${(0,JF.g)(tF-HF.boundAtMs)}`,
        qF = null === HF.adapter ? "no adapter" : (0, JF.l)(HF.adapter),
        gF = `${!0===HF.indirectHangs?" ih":""}${!0===HF.restoresSkipped?" nr":""}${vF?" rl":""}${WF?" ar":""}`,
        iF = `${zF} ${(0,OF.d)()?"hidden":"visible"} ${CF}${gF} ${qF}`;
      if ("webgpu" !== FF || "lost" !== jF && "frames_refused" !== jF) return {
        detail: iF,
        count: void 0
      };
      return {
        detail: iF,
        count: {
          errorKind: "render_lost",
          error: new Error(iF),
          code: (0, JF.y)(zF, null !== (oF = HF.boundAtMs) && void 0 !== oF ? oF : tF, tF).code,
          fields: {
            renderBackend: UF.b.webgpu
          }
        }
      }
    }

    function FH(FF, jF, pF) {
      const {
        count: HF
      } = Np("webgpu", FF, jF, pF);
      void 0 !== HF && Bj(HF)
    }
    const jH = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function pH(FF) {
      var jF;
      return null !== (jF = FF instanceof Error ? FF.reason : void 0) && void 0 !== jF ? jF : ""
    }

    function HH(FF, jF, HF) {
      var oF, vF, WF, tF, KF;
      let {
        from: CF,
        cause: qF = "lost",
        restoreLost: gF = !1,
        adapterRemembered: iF = !1,
        error: ZF,
        context: yF = Pp,
        session: DF = jH
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, hF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: bF,
        count: OF
      } = Np(FF, qF, ZF, yF, {
        restoreLost: gF,
        adapterRemembered: iF
      }, hF), YF = {
        reloadFrom: null !== CF && void 0 !== CF ? CF : "",
        losses: String(jF),
        cause: qF,
        detail: bF,
        vendor: null !== (oF = null === (vF = yF.adapter) || void 0 === vF ? void 0 : vF.vendor) && void 0 !== oF ? oF : "",
        architecture: null !== (WF = null === (tF = yF.adapter) || void 0 === tF ? void 0 : tF.architecture) && void 0 !== WF ? WF : "",
        indirectHangs: String(yF.indirectHangs),
        restoresSkipped: String(yF.restoresSkipped),
        restoreLost: String(gF),
        adapterRemembered: String(iF),
        lossReason: pH(ZF),
        samples: String(DF.samples),
        sunShadows: String(DF.sunShadows),
        renderDistance: String(DF.renderDistance),
        gpuFamily: null !== (KF = (0, zF.d)()) && void 0 !== KF ? KF : "",
        browser: (0, lF.j)(),
        siteUsed: RF.siteUsed,
        wasmBuild: HF.wasm,
        clientVersion: HF.client
      }, XF = "webgpu" !== FF && void 0 !== CF ? function(FF, jF, pF, HF) {
        return `: ${FF}, ${jF?"restore lost":"not restored"}, up ${(0,sF.d)(cp(pF,HF))}`
      }(CF, gF, yF.boundAtMs, hF) : "", QF = `${kp(FF,qF)}${XF}`, mF = Ej({
        kind: "recovered",
        code: "CORE-renderLost",
        site: PF,
        fatal: !1,
        message: QF,
        details: YF,
        error: ZF,
        countAs: OF
      });
      return ej("ga", (async () => {
        const {
          logError: jF
        } = await Promise.resolve().then((() => pF(4240))), HF = `${JF.c["webgpu"===FF?"WebGPU":"WebGL2"]}\n Error: ${bF}`;
        jF("warning", HF), jF("error", HF)
      })), mF
    }

    function oH(FF, jF) {
      var pF, HF;
      const oF = null === FF.name ? "TEXTURE-sources" : null === FF.url ? "TEXTURE-nourl" : FF.error instanceof aF.b ? `TEXTURE-${FF.error.status}` : "TEXTURE-network",
        vF = null === FF.name ? "terrain textures could not load" : `terrain texture ${FF.name} could not load`,
        WF = {
          texture: null !== (pF = FF.name) && void 0 !== pF ? pF : "",
          url: null !== (HF = FF.url) && void 0 !== HF ? HF : "",
          wasmBuild: jF.wasm,
          clientVersion: jF.client
        };
      return Ej({
        kind: "terrainTexture",
        code: oF,
        site: YF.F,
        fatal: !1,
        message: vF,
        details: WF,
        error: FF.error
      })
    }
    const vH = {
      previewAnimations: {
        site: NF,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: jj,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function WH(FF, jF, pF, HF) {
      const {
        site: oF,
        prefix: vF,
        name: WF
      } = vH[FF], {
        stage: tF,
        error: KF
      } = pF;
      return Ej({
        kind: FF,
        code: "decode" === tF ? null === KF ? `${vF}-decode` : `${vF}-trap` : KF instanceof LF.e ? `${vF}-${KF.status}` : `${vF}-network`,
        site: oF,
        fatal: !1,
        message: "decode" === tF ? `${WF} did not decode` : `${WF} could not load`,
        details: {
          url: jF,
          wasmBuild: HF.wasm,
          clientVersion: HF.client
        },
        error: KF
      })
    }
    const tH = "staleBuild";

    function KH(FF, jF, pF) {
      const HF = {
          failedSite: FF.site,
          url: FF.url,
          from: FF.from,
          sameBuild: String(FF.from === jF),
          reloadMs: String(Math.max(0, Date.now() - FF.at)),
          wasmBuild: pF.wasm,
          clientVersion: pF.client
        },
        oF = `reloaded into a newer build after ${FF.site} failed to load: ${FF.error}`;
      return Ej({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: tH,
        fatal: !1,
        message: oF,
        details: HF
      })
    }
  },
  38587: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      d: () => oF,
      e: () => WF,
      h: () => KF
    });
    var HF = pF(6070);
    const oF = 3e4,
      vF = 900;

    function WF(FF, jF) {
      const pF = null === FF ? 0 : jF - FF;
      return pF <= vF ? pF : 0
    }
    class tF {
      constructor(FF) {
        this.qq = FF, this.waitedMs = 0, this.lastMs = null
      }
      frame(FF, jF) {
        return !!jF || (this.waitedMs += WF(this.lastMs, FF), this.lastMs = FF, !(this.waitedMs < oF) && (this.qq(), !0))
      }
    }

    function KF(FF, jF) {
      return 0 === (FF & HF.X.ChunkRequested) ? "no_chunk_request" : 0 === (FF & HF.X.ChunkStored) ? "chunk_not_stored" : 0 === (FF & HF.X.MeshLanded) ? "not_meshed" : null === jF ? "no_frame_drawn" : 0 === jF.terrainParts ? "no_terrain_parts" : jF.terrainCompiling > 0 ? "terrain_compiling" : jF.terrainOpaque + jF.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  38580: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      g: () => WF,
      h: () => CF
    });
    var HF = pF(175),
      oF = pF(38587);
    const vF = ["view", "startup", "skipped"];

    function WF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
      return 0 === FF.clientWidth || 0 === FF.clientHeight || 0 === jF.width || 0 === jF.height
    }

    function tF(FF) {
      if (null === FF) return "none";
      const [jF, pF, HF, oF] = FF, vF = [
        ["link", jF],
        ["terrain", pF],
        ["dz", HF],
        ["other", oF]
      ];
      let WF = "none",
        tF = 0;
      for (const [KF, zF] of vF) zF > tF && (WF = KF, tF = zF);
      return WF
    }
    class KF {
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
      playerChunk(FF, jF) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = FF, jF || this.pageShown(FF))
      }
      pageShown(FF) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = FF, this.gap.restart(FF))
      }
      animationFrame(FF, jF, pF) {
        !this.open || null === this.visibleFromMs || FF <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === jF ? this.gap.paced() : "skipped" === jF ? this.undrawn.skipped++ : "none" === jF && this.undrawn[pF ? "startup" : "view"]++)
      }
      frame(FF) {
        this.open && (this.drawnMs += (0, oF.e)(this.lastFrameMs, FF), this.lastFrameMs = FF, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(FF, jF) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const pF = null === this.visibleFromMs ? null : this.gap.words(!1, jF);
        return this.gap.stop(), {
          end: FF,
          waitedMs: Math.max(jF - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(jF - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: pF
        }
      }
    }

    function zF(FF) {
      return FF < 5e3 ? "brief" : FF < 15e3 ? "short" : FF < 6e4 ? "long" : "very_long"
    }

    function CF(FF, jF) {
      var pF, oF;
      const WF = [...null === FF.page ? [] : FF.page.split(" "), ...vF.filter((jF => FF.undrawn[jF] > 0)).map((FF => `undrawn:${FF}`)), ...jF.canvasEmpty ? ["canvas:empty"] : []],
        KF = [
          ["", `first view unshown, ${jF.cause}, ended ${FF.end}`],
          [", ", 0 === FF.visibleMs ? "visible none" : `visible ${zF(FF.visibleMs)}`],
          [", ", 0 === FF.frames ? "no frames" : `drew ${zF(FF.drawnMs)}`], ...WF.map(((FF, jF) => [0 === jF ? ", " : " ", FF])), [", ", `waited ${zF(FF.waitedMs)}`],
          [", ", jF.bound ? "bound" : "unbound"], ...jF.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", jF.startupLoaded ? "startup in" : "startup out"],
          [", ", jF.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${tF(jF.wait)}${(null!==(pF=null===(oF=jF.wait)||void 0===oF?void 0:oF[4])&&void 0!==pF?pF:0)>0?" gapped":""}`]
        ];
      let CF = "";
      for (const [vF, tF] of KF) {
        const FF = CF + vF + tF;
        if (FF.length > HF.W) break;
        CF = FF
      }
      return CF
    }
  },
  38593: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF,
      g: () => yF,
      i: () => sF,
      l: () => ZF,
      m: () => gF,
      o: () => iF,
      p: () => CF,
      q: () => qF,
      u: () => lF
    });
    class HF extends Error {
      constructor(FF) {
        super(`the join's code did not load: ${FF instanceof Error?FF.message:String(FF)}`, {
          cause: FF
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === FF || void 0 === FF ? void 0 : FF.request
      }
    }
    let oF = null,
      vF = null,
      WF = null;
    const tF = [];
    let KF = null;

    function zF(FF, jF) {
      try {
        FF(jF)
      } catch (pF) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", pF)
      }
    }

    function CF() {
      return KF
    }

    function qF(FF) {
      tF.push(FF), null !== KF && zF(FF, KF)
    }

    function gF(FF) {
      return oF ??= Promise.all([pF.e(89), pF.e(119), pF.e(92), pF.e(177), pF.e(95), pF.e(236), pF.e(267), pF.e(118), pF.e(256), pF.e(136), pF.e(98), pF.e(319), pF.e(97), pF.e(235), pF.e(53), pF.e(190), pF.e(222), pF.e(224), pF.e(292), pF.e(137), pF.e(110), pF.e(73)]).then((() => pF(44461))).then((jF => {
        jF.loadAudio(FF), KF = jF;
        for (const FF of tF) zF(FF, jF);
        return jF
      })).catch((FF => {
        throw oF = null, FF
      })), oF
    }
    async function iF(FF, jF) {
      try {
        const pF = await gF(FF);
        await pF.loadClientGame(jF)
      } catch (pF) {
        throw new HF(pF)
      }
    }

    function lF(FF, jF) {
      vF = {
        running: FF,
        shell: jF
      }
    }

    function sF() {
      return WF
    }
    async function ZF(FF) {
      const jF = vF;
      if ((null === jF || void 0 === jF ? void 0 : jF.running) !== FF) throw new Error("the core's session has ended");
      const pF = await gF(jF.shell.audio).catch((FF => {
        throw new HF(FF)
      }));
      if (null !== WF) return WF;
      if (vF !== jF || FF.isStopped) throw new Error("the core stopped while the game code loaded");
      if (WF = pF.startGameHost(FF, jF.shell), null === WF) throw new Error("the core's shared tables didn't read, so the game can't start");
      return WF
    }

    function yF() {
      null !== WF && (null !== KF ? KF.endGameHost(WF) : WF.closeGame()), WF = null, vF = null
    }
  },
  38465: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    const HF = {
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
  38599: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF,
      c: () => vF,
      f: () => WF,
      i: () => oF,
      k: () => iF,
      n: () => CF,
      p: () => KF,
      t: () => gF,
      w: () => qF,
      y: () => tF
    });
    var HF = pF(2090);
    const oF = new Uint8Array([12]),
      vF = 2e3,
      WF = 257;

    function tF(FF) {
      const jF = new Uint8Array(4);
      return new DataView(jF.buffer).setUint32(0, FF, !0), jF
    }
    class KF extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class zF extends Error {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(FF), this.stage = jF, this.code = pF, this.serverText = HF, this.socketOpened = oF, this.name = "JoinError"
      }
    }
    class CF extends Error {
      constructor(FF) {
        super(FF), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class qF extends Error {
      constructor(FF) {
        super((0, HF.f)(FF), {
          cause: FF
        }), this.name = "TrafficCheckError"
      }
    }
    class gF extends Error {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(FF, {
          cause: pF
        }), this.networkLost = jF, this.httpStatus = HF, this.name = "SeatRequestError"
      }
    }
    class iF extends Error {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(FF), this.code = jF, this.serverText = pF, this.name = "MatchmakeError"
      }
    }
  },
  38608: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => iF,
      f: () => gF,
      i: () => lF
    });
    var HF = pF(3873),
      oF = pF(2599),
      vF = pF(38610),
      WF = pF(7786),
      tF = pF(38616),
      KF = pF(38599),
      zF = pF(38622);
    const CF = "seat reservation expired.",
      qF = "early_leave";

    function gF(FF) {
      if (FF instanceof WF.e) return "expected";
      if (FF instanceof KF.t) return FF.networkLost ? "expected" : "unrecognised";
      if (FF instanceof KF.b) {
        if ("closed" === FF.stage && (0 === FF.code || (0, oF.g)(FF.code))) return "expected";
        if ("roomError" === FF.stage && (FF.serverText === CF || FF.serverText === qF)) return "expected"
      }
      return FF instanceof KF.b || FF instanceof KF.k ? null === (0, tF.d)(FF.code).name ? "unrecognised" : "known" : (0, HF.e)(FF) ? "expected" : FF instanceof KF.w || FF instanceof zF.c ? "known" : "unrecognised"
    }

    function iF(FF) {
      return FF instanceof WF.e ? "timedOut" : "expected" !== gF(FF) || (0, HF.e)(FF) || FF instanceof KF.b && 1001 === FF.code ? void 0 : "failed"
    }

    function lF(FF) {
      return FF instanceof KF.b && "attach" !== FF.stage ? (0, vF.d)(FF, "closed" !== FF.stage || FF.socketOpened ? "socket" : "socket_unopened") : FF instanceof KF.t ? {
        at: "seat_lost",
        code: FF.httpStatus
      } : FF instanceof KF.k || FF instanceof WF.e ? (0, vF.d)(FF, FF instanceof WF.e ? FF.leg : "seat") : void 0
    }
  },
  38634: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      d: () => zF,
      h: () => iF,
      k: () => qF
    });
    var HF = pF(2533),
      oF = pF(6064),
      vF = pF(38637),
      WF = pF(38640),
      tF = pF(38253);
    const KF = 395,
      zF = 2147483648,
      CF = new Uint8Array(0);
    class qF extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class gF extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class iF {
      constructor(FF, jF, pF) {
        var HF, oF, WF, tF;
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = FF, this.build = jF, this.onFailure = pF, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Wq = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (HF = KF.fetchFile) && void 0 !== HF ? HF : FF => (0, vF.f)(FF), this.onWritten = null !== (oF = KF.onWritten) && void 0 !== oF ? oF : null, this.onTaken = null !== (WF = KF.onTaken) && void 0 !== WF ? WF : null, this.onPackFileFailed = null !== (tF = KF.onPackFileFailed) && void 0 !== tF ? tF : null, this.startupLeft = new Set(FF.startup);
        for (const vF of FF.startup) this.request(vF)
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
        const jF = this.pending.get(FF);
        if (!0 === (null === jF || void 0 === jF ? void 0 : jF.ask)) return;
        const pF = this.Dq(FF, !0);
        pF.recheck = void 0 !== jF;
        const HF = this.drawn.get(FF);
        if (void 0 !== HF) return pF.dz = !0, pF.recheck = !0, void this.fetch(FF, pF, HF);
        this.fetchWanted(FF, pF)
      }
      async refresh() {
        const FF = ++this.refreshes,
          jF = new Set;
        for (const WF of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const FF of WF) 0 === (FF & vF.c) && jF.add(FF);
        const pF = [...jF];
        let HF;
        try {
          HF = await Promise.all(pF.map((FF => this.wanted(FF))))
        } catch {
          return null
        }
        if (FF !== this.refreshes) return null;
        const oF = {
          resent: 0,
          refetched: 0,
          delivered: pF.filter((FF => this.drawn.has(FF))).length
        };
        return pF.forEach(((FF, jF) => {
          const {
            url: pF,
            inPlaceOf: vF
          } = HF[jF], WF = this.pending.get(FF);
          if (void 0 !== WF) {
            if (WF.dz || void 0 === WF.url) return void(WF.recheck = !0);
            if (WF.url === pF) return;
            oF.refetched++;
            const jF = this.Dq(FF, WF.ask);
            return jF.recheck = WF.recheck, void this.fetch(FF, jF, pF, vF)
          }
          const tF = this.written.get(FF);
          void 0 === tF ? this.drawn.get(FF) !== (null !== pF && void 0 !== pF ? pF : void 0) && (oF.resent++, this.fetch(FF, this.Dq(FF, !1), pF, vF)) : tF.url !== (null !== pF && void 0 !== pF ? pF : "") && (tF.attempt.recheck = !0)
        })), oF
      }
      taken(FF, jF) {
        const pF = new Set,
          HF = new Set;
        for (const oF of Array.from(jF)) 0 === (oF & zF) ? pF.add(oF) : HF.add((oF & ~zF) >>> 0);
        for (const [oF, vF] of this.written) vF.seq > FF || (this.written.delete(oF), pF.has(vF.seq) ? this.refusedFile(oF, vF) : this.takenFile(oF, vF, !vF.empty && !HF.has(vF.seq)))
      }
      takenFile(FF, jF, pF) {
        const {
          attempt: HF
        } = jF;
        if (pF) {
          var oF;
          this.drawn.set(FF, jF.url), this.undrawn.delete(FF), void 0 !== HF.inPlaceOf ? this.refusedPack.set(FF, HF.inPlaceOf) : HF.dz || this.refusedPack.delete(FF), null === (oF = this.onTaken) || void 0 === oF || oF.call(this, FF, !0);
          const pF = this.pending.get(FF);
          if (!0 === (null === pF || void 0 === pF ? void 0 : pF.dz) && pF.url !== jF.url) {
            const pF = this.Dq(FF, !0);
            pF.dz = !0, pF.recheck = !0, this.fetch(FF, pF, jF.url)
          }
        } else {
          var vF;
          this.drawn.has(FF) || this.undrawn.add(FF), null === (vF = this.onTaken) || void 0 === vF || vF.call(this, FF, !1)
        }
        HF.recheck && this.resendIfChanged(FF)
      }
      refusedFile(FF, jF) {
        var pF, HF;
        if (null === (pF = this.onTaken) || void 0 === pF || pF.call(this, FF, !1), this.refusedPack.set(FF, jF.url), this.pending.has(FF)) return void(null === (HF = this.onPackFileFailed) || void 0 === HF || HF.call(this, FF, lF(jF.url)));
        const oF = this.Dq(FF, jF.attempt.ask);
        oF.recheck = jF.attempt.recheck, this.afterRefusal(FF, oF, jF.url)
      }
      async afterRefusal(FF, jF, pF) {
        var HF;
        let oF;
        try {
          oF = await this.wanted(FF)
        } catch (vF) {
          return void(this.pending.get(FF) === jF && this.giveUp(FF, jF, pF, vF))
        }
        this.pending.get(FF) === jF && (oF.inPlaceOf !== pF ? jF.ask || (null !== (HF = oF.url) && void 0 !== HF ? HF : void 0) !== this.drawn.get(FF) ? this.fetch(FF, jF, oF.url, oF.inPlaceOf) : this.pending.delete(FF) : this.fallBack(FF, jF, pF, lF(pF)))
      }
      Dq(FF, jF) {
        const pF = {
          url: void 0,
          ask: jF,
          dz: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(FF, pF);
        for (let HF = this.ready.length - 1; HF >= 0; HF--) this.ready[HF].file === FF && this.ready.splice(HF, 1);
        return pF
      }
      async wanted(FF) {
        const jF = await this.files.url(FF);
        return null !== jF && this.refusedPack.get(FF) === jF ? {
          url: await this.files.shippedUrl(FF),
          inPlaceOf: jF
        } : {
          url: jF,
          inPlaceOf: void 0
        }
      }
      fetchWanted(FF, jF) {
        const pF = this.files.url(FF);
        pF instanceof Promise ? pF.then((pF => {
          this.fetchFound(FF, jF, pF)
        }), (pF => {
          this.pending.get(FF) === jF && this.giveUp(FF, jF, "", pF)
        })) : this.fetchFound(FF, jF, pF)
      }
      fetchFound(FF, jF, pF) {
        null !== pF && this.refusedPack.get(FF) === pF ? Promise.resolve(this.files.shippedUrl(FF)).then((HF => {
          this.fetch(FF, jF, HF, pF)
        }), (HF => {
          this.pending.get(FF) === jF && this.giveUp(FF, jF, pF, HF)
        })) : this.fetch(FF, jF, pF)
      }
      fetch(FF, jF, pF, HF) {
        this.pending.get(FF) === jF && (jF.url = pF, jF.inPlaceOf = HF, null !== pF ? this.load(FF, jF, pF) : this.buildFile(FF, jF, "", CF))
      }
      load(FF, jF, pF) {
        const HF = this.Wq.get(FF);
        (null === HF || void 0 === HF ? void 0 : HF.url) !== pF ? this.fetchFile(pF).then((HF => {
          var oF, vF;
          this.pending.get(FF) === jF && (this.keptTotal += HF.byteLength - (null !== (oF = null === (vF = this.Wq.get(FF)) || void 0 === vF ? void 0 : vF.glb.byteLength) && void 0 !== oF ? oF : 0), this.Wq.set(FF, {
            url: pF,
            glb: HF
          }), this.buildFile(FF, jF, pF, HF))
        }), (HF => {
          this.pending.get(FF) === jF && this.fallBack(FF, jF, pF, HF)
        })) : this.buildFile(FF, jF, pF, HF.glb)
      }
      buildFile(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const WF = HF.byteLength > 0 && (0, vF.g)(pF) ? (FF | vF.b) >>> 0 : FF;
        this.queueRecord(FF, jF, pF, HF, this.build(WF, HF), oF)
      }
      queueRecord(FF, jF, pF, HF, vF, tF) {
        vF.then((vF => {
          if (this.pending.get(FF) !== jF) return;
          if (oF.u + (0, oF.Be)(vF.byteLength) > oF.Nc) return void this.ringRefused(FF, jF, pF, new qF(`${sF(pF)}'s record is ${vF.byteLength-WF.e} bytes, past the cmd ring's ${oF.Nc}`), tF);
          const KF = {
            file: FF,
            url: pF,
            payload: vF,
            glb: HF,
            attempt: jF
          };
          tF ? this.ready.unshift(KF) : this.ready.push(KF)
        }))
      }
      async fallBack(FF, jF, pF, HF) {
        var oF;
        let vF = null,
          WF = HF;
        try {
          vF = await this.files.shippedUrl(FF)
        } catch (tF) {
          WF = tF
        }
        this.pending.get(FF) === jF && (null !== vF && vF !== pF ? (null === (oF = this.onPackFileFailed) || void 0 === oF || oF.call(this, FF, HF), jF.ask || this.drawn.get(FF) !== vF ? (jF.url = vF, jF.inPlaceOf = pF, this.load(FF, jF, vF)) : this.pending.delete(FF)) : this.giveUp(FF, jF, pF, WF))
      }
      ringRefused(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, vF.g)(pF) ? this.fallBack(FF, jF, pF, HF): this.giveUp(FF, jF, pF, HF, oF)
      }
      giveUp(FF, jF, pF, oF) {
        let vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: FF,
          url: sF(pF),
          error: oF,
          startup: this.startupLeft.has(FF)
        }), jF.ask || !this.drawn.has(FF) ? (0, HF.V)(oF) ? this.queueRecord(FF, jF, pF, CF, Promise.resolve((0, WF.k)(FF, (0, tF.l)(oF))), vF) : this.buildFile(FF, jF, pF, CF, vF) : this.pending.delete(FF)
      }
      async resendIfChanged(FF) {
        var jF;
        if (0 !== (FF & vF.c)) return;
        let pF;
        try {
          pF = await this.wanted(FF)
        } catch {
          return
        }(null !== (jF = pF.url) && void 0 !== jF ? jF : void 0) === this.drawn.get(FF) || this.pending.has(FF) || this.written.has(FF) || this.fetch(FF, this.Dq(FF, !1), pF.url, pF.inPlaceOf)
      }
      drain(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === FF) return;
        let pF = 0,
          HF = 0;
        for (; HF < this.ready.length && pF < 262144;) {
          const tF = this.ready[HF];
          if (this.written.has(tF.file)) {
            HF++;
            continue
          }
          const CF = this.nextSeq;
          new DataView(tF.payload.buffer, tF.payload.byteOffset, tF.payload.byteLength).setUint32(WF.h, CF, !0);
          const gF = tF.attempt.dz && tF.glb.byteLength > 0 && this.drawn.get(tF.file) === tF.url;
          if (FF(KF, gF ? 1 : 0, tF.payload)) {
            if (this.nextSeq = CF >= zF - 1 ? 1 : CF + 1, this.ready.splice(HF, 1), pF += tF.payload.byteLength, this.pending.delete(tF.file), this.startupLeft.delete(tF.file), this.written.set(tF.file, {
                seq: CF,
                url: tF.url,
                empty: 0 === tF.glb.byteLength,
                attempt: tF.attempt
              }), tF.glb.byteLength > 0) try {
              var oF;
              null === (oF = this.onWritten) || void 0 === oF || oF.call(this, tF.file, tF.glb)
            } catch (vF) {
              console.warn("ModelFeed: reading the file's images failed", vF)
            }
          } else {
            if (null === jF || 0 === tF.glb.byteLength || jF(tF.payload.byteLength)) return;
            this.ready.splice(HF, 1);
            const FF = new qF(`${sF(tF.url)}'s record is ${tF.payload.byteLength-WF.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(tF.file, tF.attempt, tF.url, FF, !0)
          }
        }
      }
    }

    function lF(FF) {
      return new gF(`presentation refused ${sF(FF)}`)
    }

    function sF(FF) {
      return FF.startsWith("data:") ? `${FF.slice(0,Math.min(Math.max(FF.indexOf(","),5),64))},...` : FF
    }
  },
  38637: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      c: () => vF,
      f: () => CF,
      g: () => tF,
      k: () => zF,
      l: () => KF
    });
    var HF = pF(2533),
      oF = pF(4744);
    const vF = 2147483648,
      WF = 1073741824;

    function tF(FF) {
      return FF.startsWith("data:")
    }

    function KF(FF) {
      let {
        onTableFailed: jF,
        packUrl: pF
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const HF = zF();
      HF.catch((FF => {
        null === jF || void 0 === jF || jF(FF)
      }));
      const oF = async jF => (await HF).fileUrl((jF & ~vF) >>> 0, FF);
      return {
        startup: [],
        url: async FF => {
          if (pF && 0 === (FF & vF)) {
            const jF = await HF,
              oF = jF.filePackName(FF),
              vF = null === oF || "lifeform" === jF.fileSource(FF) ? null : pF(oF);
            if (null !== vF) return vF
          }
          return oF(FF)
        },
        shippedUrl: oF
      }
    }

    function zF() {
      return pF.e(53).then((() => pF(44468)))
    }
    async function CF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return FF.startsWith("data:") ? (0, oF.c)(FF.slice(FF.indexOf(",") + 1), jF) : (0, HF.J)(FF, {
        spare: jF
      })
    }
  },
  38640: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF,
      h: () => zF,
      j: () => lF,
      k: () => gF,
      m: () => qF,
      q: () => iF
    });
    const HF = 826427981,
      oF = 1,
      vF = 2,
      WF = 44,
      tF = 58,
      KF = 8,
      zF = 4;

    function CF(FF, jF, pF) {
      const oF = (new TextEncoder).encode(pF),
        vF = KF + 4 * (jF.length + 2),
        WF = new Uint8Array(vF + (oF.byteLength + 3 & -4)),
        tF = new DataView(WF.buffer);
      return tF.setUint32(0, FF, !0), tF.setUint32(KF, HF, !0), jF.forEach(((FF, jF) => {
        tF.setUint32(KF + 4 * (jF + 1), FF, !0)
      })), tF.setUint32(vF - 4, oF.byteLength, !0), WF.set(oF, vF), WF
    }

    function qF(FF, jF) {
      return CF(FF, [vF], jF)
    }

    function gF(FF, jF) {
      return CF(FF, [oF, tF], jF)
    }

    function iF(FF, jF) {
      return CF(FF, [oF, WF], jF)
    }

    function lF(FF) {
      const jF = KF;
      if (FF.byteLength < jF + 12) return !1;
      const pF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      return pF.getUint32(jF, !0) === HF && pF.getUint32(jF + 4, !0) === oF && pF.getUint32(jF + 8, !0) === WF
    }
  },
  38471: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      e: () => CF,
      g: () => WF,
      k: () => KF
    });
    var HF = pF(38253);
    class oF extends Error {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${FF}: the module trapped${pF?" in an earlier call":""}: ${String(jF)}`, {
          cause: jF
        }), this.site = FF, this.trap = jF, this.earlier = pF, this.name = "ModuleTrapError", jF instanceof Error && void 0 !== jF.stack && (this.stack = `${this.name}: ${this.message}\n${jF.stack}`)
      }
    }
    const vF = new WeakMap;

    function WF(FF) {
      return vF.has(FF)
    }

    function tF(FF, jF) {
      vF.has(FF) || vF.set(FF, jF)
    }

    function KF(FF, jF) {
      return !!(0, HF.k)(jF) && (tF(FF, jF), !0)
    }
    const zF = [
      ["error", FF => FF.error],
      ["unhandledrejection", FF => FF.reason]
    ];

    function CF(FF, jF, pF) {
      let WF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return vF.has(FF) ? Promise.reject(new oF(jF, vF.get(FF), !0)) : new Promise(((vF, KF) => {
        const CF = pF => {
            tF(FF, pF), iF(), KF(new oF(jF, pF))
          },
          qF = FF => {
            FF instanceof WebAssembly.RuntimeError ? CF(FF) : (iF(), KF(FF))
          },
          gF = zF.map((FF => {
            let [jF, pF] = FF;
            return [jF, FF => {
              const jF = pF(FF);
              (0, HF.k)(jF) && CF(jF)
            }]
          })),
          iF = () => {
            for (const [FF, jF] of gF) null === WF || void 0 === WF || WF.removeEventListener(FF, jF)
          };
        for (const [FF, jF] of gF) null === WF || void 0 === WF || WF.addEventListener(FF, jF);
        let lF;
        try {
          lF = pF()
        } catch (sF) {
          return void qF(sF)
        }
        lF.then((FF => {
          iF(), vF(FF)
        }), qF)
      }))
    }
  },
  38449: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => dF,
      g: () => aF,
      h: () => PF,
      l: () => uF,
      o: () => fF,
      q: () => EF,
      s: () => LF,
      v: () => AF,
      w: () => eF,
      A: () => oj,
      B: () => Hj,
      D: () => cF,
      E: () => nF,
      F: () => SF,
      I: () => vj,
      L: () => wF,
      P: () => NF,
      T: () => rF,
      U: () => GF,
      Y: () => Wj
    });
    var HF = pF(192),
      oF = pF(20),
      vF = pF(5193),
      WF = pF(117),
      tF = pF(336),
      KF = pF(29),
      zF = pF(762),
      CF = pF(317),
      qF = pF(38456),
      gF = pF(38479),
      iF = pF(38493),
      lF = pF(271),
      sF = pF(84);
    const ZF = 1,
      yF = 2;

    function JF(FF) {
      return function(FF, jF, pF, HF) {
        if ("android" === jF && !pF) return "flush" === HF ? "webgl" === FF ? ZF : void 0 : "pause_compiles" !== HF || "webgl" !== FF && "webgpu" !== FF ? void 0 : yF
      }(FF, (0, sF.pageOperatingSystem)(), (0, sF.isMobileApp)(), lF.d.android_held_frames_v1)
    }
    var RF = pF(38510);
    const DF = 1,
      hF = new Set(["intel_gen7_8", "intel_gen9"]);

    function bF(FF) {
      return function(FF, jF, pF, HF) {
        if ("capped" !== pF || "webgl" !== FF || "windows" !== jF) return;
        const oF = HF();
        return null !== oF && hF.has(oF) ? DF : void 0
      }(FF.backend, (0, sF.pageOperatingSystem)(), lF.d.khr_warm_links_v1, (() => (0, RF.b)(FF)))
    }
    var OF = pF(38518),
      YF = (pF(38555), pF(38660)),
      XF = pF(38538),
      QF = pF(38486);
    const mF = "wasmJoinBuild";
    let IF = null,
      MF = null,
      TF = null;

    function LF(FF) {
      TF = FF
    }
    let xF = !1;

    function fF() {
      xF = !0
    }

    function aF() {
      return xF
    }
    let VF = !1;

    function EF() {
      VF = !0
    }

    function dF() {
      return VF
    }

    function nF() {
      return TF
    }
    let BF = null;

    function AF(FF) {
      BF = FF, (0, tF.e)(FF), zF.e.noteOpened()
    }
    const UF = "wasmClientRenderLost";

    function eF() {
      KF.l.setItem(UF, !0)
    }

    function GF() {
      return !0 === KF.l.getItem(UF)
    }

    function SF() {
      return BF
    }

    function wF() {
      if (null === IF) {
        KF.j.removeItem("wasmLastPick"), KF.j.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, tF.n)(), IF = (0, CF.n)().then((() => (0, qF.E)(OF.e))).then((FF => (zF.e.notePick(FF), null === FF || (0, qF.r)(FF) || (MF = YF.b[FF.backend], oF.e.followGameGpu("webgpu" === FF.backend ? FF.adapter : null), "webgpu" === FF.backend && (0, XF.h)()), FF)))
      }
      return IF
    }

    function cF() {
      return MF
    }

    function uF(FF) {
      return FF ? FF.load() : Promise.resolve().then((function() {
        var FF = new Error("Cannot find module '@bloxd/wasm/client'");
        throw FF.code = "MODULE_NOT_FOUND", FF
      })).then((FF => FF.bloxdWasmClient))
    }

    function rF(FF) {
      KF.j.setItem(mF, FF)
    }

    function kF(FF, jF) {
      const pF = KF.j.getItem(mF);
      return null === pF ? function(FF) {
        if (void 0 !== (0, HF.b)(FF, "webgpu") && (0, qF.B)()) return "webgpu";
        return !1 === (0, WF.v)() ? "webgl1" : "webgl"
      }(FF) : "none" === pF ? null : "string" === typeof pF && void 0 !== (0, HF.b)(FF, pF) ? pF : (jF && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(pF)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function PF() {
      if (null === OF.e) return uF(null);
      const FF = kF(OF.e, !0);
      return null === FF ? null : OF.e[FF]()
    }

    function NF() {
      null === IF && null !== OF.e && "webgl" === kF(OF.e, !1) && (0, QF.e)()
    }
    let Fj = null,
      jj = null,
      pj = null;

    function Hj() {
      return Fj ??= wF().then((async FF => {
        const jF = null !== FF && !(0, qF.r)(FF),
          pF = {
            indirectHangs: jF && await (0, qF.O)(FF, window.location.search),
            storagePullBreaks: jF && (0, qF.V)(FF, window.location.search),
            splitPassBreaks: jF && (0, qF.U)(FF, window.location.search),
            earlySky: jF && (0, qF.M)(FF, window.location.search),
            instancedTerrain: jF ? (0, qF.P)(FF, window.location.search) : null,
            cellLight: jF && await (0, vF.i)("cellLight"),
            framesAhead: (0, qF.k)(window.location.search, jF ? FF : null),
            webGpuRestores: !jF || (0, qF.W)(FF, (0, iF.d)()),
            bufferCopiesCrash: jF && (0, qF.J)(FF, window.location.search),
            firstVertex: jF ? (0, gF.g)(FF.backend, window.location.search) : void 0,
            khrWarmLinks: jF ? bF(FF) : void 0,
            heldFrames: jF ? JF(FF.backend) : void 0
          };
        return jj = pF.indirectHangs, pj = !pF.webGpuRestores, pF
      })), Fj
    }

    function oj() {
      return jj
    }

    function vj() {
      return pj
    }
    async function Wj() {
      const FF = null === IF ? null : await IF;
      return null !== FF && (0, qF.r)(FF) && (IF = null, Fj = null, jj = null, pj = null), wF()
    }
  },
  38479: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      g: () => vF
    });
    var HF = pF(264);
    const oF = "provokingVertex";

    function vF(FF, jF) {
      if ("webgl" !== FF) return;
      const pF = new URLSearchParams(jF).get(oF);
      return "first" === pF || "last" !== pF && null
    }
    const WF = new WeakSet;

    function tF(FF, jF) {
      var pF, oF;
      let vF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (pF = null === (oF = globalThis.navigator) || void 0 === oF ? void 0 : oF.userAgent) && void 0 !== pF ? pF : "";
      try {
        !1 === jF || WF.has(FF) || (WF.add(FF), FF.addEventListener("webglcontextrestored", (() => {
          tF(FF, jF, vF)
        })));
        const pF = FF.getContext("webgl2");
        if (null === pF || pF.isContextLost()) return !1;
        if (!(null !== jF && void 0 !== jF ? jF : function(FF, jF) {
            var pF, oF;
            const vF = FF.getExtension("WEBGL_debug_renderer_info");
            if (null === vF) return !1;
            return function(FF, jF, pF) {
              return pF.includes("Windows") && "adreno_6" === (0, HF.k)(FF, jF)
            }(String(null !== (pF = FF.getParameter(vF.UNMASKED_VENDOR_WEBGL)) && void 0 !== pF ? pF : ""), String(null !== (oF = FF.getParameter(vF.UNMASKED_RENDERER_WEBGL)) && void 0 !== oF ? oF : ""), jF)
          }(pF, vF))) return !1;
        const oF = pF.getExtension("WEBGL_provoking_vertex");
        return null !== oF && (oF.provokingVertexWEBGL(oF.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (KF) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", KF), !1
      }
    }
  },
  38488: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      g: () => tF,
      h: () => CF,
      l: () => WF
    });
    var HF = pF(358),
      oF = pF(670);
    let vF;

    function WF(FF) {
      var jF;
      const pF = vF;
      return vF = void 0, null !== (jF = KF(FF)) && void 0 !== jF ? jF : pF
    }

    function tF(FF) {
      try {
        const jF = KF(FF);
        void 0 !== jF && (vF = jF, (0, oF.f)((0, HF.p)(jF.reason, jF.message)))
      } catch (jF) {
        console.warn("Couldn't keep the WebGPU loss's cause", jF)
      }
    }

    function KF(FF) {
      var jF;
      const pF = null === FF || void 0 === FF || null === (jF = FF.TvF) || void 0 === jF ? void 0 : jF.call(FF),
        HF = null === FF || void 0 === FF ? void 0 : FF.MvF();
      if (void 0 === HF) return;
      const oF = new Error(HF);
      return void 0 !== pF && (oF.reason = pF), oF
    }

    function zF(FF) {
      return FF instanceof Error ? FF : void 0
    }

    function CF(FF, jF) {
      return "lost" !== FF && "frames_refused" !== FF ? {} : (0, HF.p)("frames_refused" === FF ? FF : null === jF || void 0 === jF ? void 0 : jF.reason, null === jF || void 0 === jF ? void 0 : jF.message)
    }
  },
  38536: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => mF,
      c: () => OF,
      e: () => bF,
      f: () => hF,
      j: () => QF,
      k: () => LF,
      n: () => TF,
      p: () => xF
    });
    var HF = pF(6070),
      oF = pF(38538),
      vF = pF(35862);
    const WF = 1,
      tF = 18,
      KF = 19,
      zF = 20,
      CF = 21,
      qF = 22,
      gF = 23,
      iF = {
        [WF]: "link",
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
        [tF]: "retry linked",
        [KF]: "fallback linked",
        [zF]: "fallback failed",
        [CF]: "link stalled",
        [qF]: "link left pending",
        [gF]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function lF(FF, jF, pF) {
      return FF === tF ? "program retry" : FF === WF ? "program link" : FF === CF ? "program link stall" : FF === qF ? "program link pending" : FF === KF || FF === zF || FF === gF ? `program ${jF} ${pF}` : "program"
    }
    const sF = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      ZF = {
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
      yF = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      JF = {
        11: "none read after view",
        12: "some read after view"
      },
      RF = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...JF
      },
      DF = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function hF(FF, jF) {
      return FF === HF.n.RenderSerialLinks && void 0 !== JF[jF]
    }

    function bF(FF, jF) {
      return FF === HF.n.RenderInternal && (jF >>> 8 & 255) === qF
    }

    function OF(FF, jF) {
      return FF === HF.n.RenderSerialLinks && void 0 !== DF[15 & jF]
    }
    const YF = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function XF(FF, jF) {
      var pF;
      return null !== (pF = FF[jF]) && void 0 !== pF ? pF : (0, vF.d)(jF)
    }

    function QF() {
      return (0, vF.d)((0, oF.e)())
    }

    function mF(FF, jF) {
      switch (FF) {
        case HF.n.RenderSceneRowNotDrawn:
          return {
            words: ` ${XF(ZF,jF)}`, instance: String(jF), group: String(FF)
          };
        case HF.n.RenderChunkMeshNotDrawn: {
          const pF = 0 === (128 & jF) ? "" : " shortage",
            HF = jF >>> 8;
          return {
            words: ` ${XF(yF,127&jF)}${pF}${0===HF?"":` kind ${(0,vF.d)(HF)}`}`,
            instance: String(jF),
            group: String(FF)
          }
        }
        case HF.n.RenderInternal: {
          const pF = XF(sF, 255 & jF),
            HF = jF >>> 8 & 255;
          if (0 === HF) return {
            words: ` ${pF}`,
            instance: String(jF),
            group: String(FF)
          };
          const oF = XF(iF, HF),
            WF = jF >>> 16;
          return {
            words: ` ${pF} ${oF} program ${(0,vF.d)(WF)}`,
            instance: `${pF} ${oF} ${WF}`,
            group: lF(HF, oF, pF),
            gpuDetails: {
              programFailure: oF,
              program: String(WF)
            }
          }
        }
        case HF.n.RenderSerialLinks: {
          if (OF(FF, jF)) {
            const FF = function(FF) {
              const jF = (jF, pF) => (0, vF.d)(FF >>> jF & (1 << pF) - 1),
                pF = FF >>> 30 & 1 ? " restored" : "";
              return `link census ${DF[15&FF]} linked ${jF(22,8)} failed ${jF(4,6)} retried ${jF(10,6)} fallback ${jF(16,6)}${pF}`
            }(jF);
            return {
              words: ` ${FF}`,
              instance: String(15 & jF),
              group: "link census",
              gpuDetails: {
                linkCensus: FF
              }
            }
          }
          const pF = XF(RF, jF);
          return {
            words: ` ${pF}`,
            instance: String(jF),
            group: String(FF),
            gpuDetails: {
              serialLinks: pF
            }
          }
        }
        case HF.n.RenderGlErrorAfterRestore: {
          const pF = XF(YF, 65535 & jF),
            HF = jF >>> 16,
            oF = 65535 !== HF;
          return {
            words: ` ${pF}${oF?` program ${(0,vF.d)(HF)}`:""}`,
            instance: String(jF),
            group: String(FF),
            gpuDetails: oF ? {
              glError: pF,
              program: String(HF)
            } : {
              glError: pF
            }
          }
        }
        default:
          return null
      }
    }
    const IF = 2,
      MF = new Map;

    function TF(FF) {
      let {
        group: jF,
        instance: pF
      } = FF, HF = MF.get(jF);
      return void 0 === HF && (HF = [], MF.set(jF, HF)), !HF.includes(pF) && (HF.length >= IF || (HF.push(pF), !1))
    }

    function LF() {
      return MF.size > 0
    }

    function xF() {
      MF.clear()
    }
  },
  38518: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => vF
    });
    var HF = pF(38525);
    const oF = new WeakSet;
    const vF = {
        webgpu: async () => (function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === FF || oF.has(FF.prototype)) return;
          oF.add(FF.prototype);
          const jF = FF.prototype.requestDevice;
          FF.prototype.requestDevice = function(FF) {
            var pF;
            const oF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.requiredLimits) && void 0 !== pF ? pF : {},
              vF = Object.keys(oF).filter((FF => !(FF in this.limits)));
            if (0 === vF.length) return jF.call(this, FF);
            const WF = Object.fromEntries(Object.entries(oF).filter((FF => {
              let [jF] = FF;
              return jF in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${vF.join(", ")}`), (0, HF.reportDroppedRequiredLimits)(vF), jF.call(this, {
              ...FF,
              requiredLimits: WF
            })
          }
        }(), (await pF.e(8).then((() => pF(44423)))).bloxdWasmWebgpu),
        webgl: async () => (await pF.e(6).then((() => pF(44430)))).bloxdWasmWebgl,
        webgl1: async () => (await pF.e(7).then((() => pF(44437)))).bloxdWasmWebgl1
      },
      WF = async () => (await pF.e(5).then((() => pF(44447)))).compileAnimationPackInWasm
  },
  38510: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF
    });
    var HF = pF(264),
      oF = pF(84),
      vF = pF(117);
    const WF = new Set(["android", "ios"]);
    let tF = null;

    function KF() {
      return tF ??= function() {
        let FF = null;
        try {
          var jF, pF, oF;
          const WF = document.createElement("canvas"),
            tF = {
              powerPreference: vF.e
            };
          if (FF = null !== (jF = WF.getContext("webgl2", tF)) && void 0 !== jF ? jF : WF.getContext("webgl", tF), !FF) return null;
          const KF = FF.getExtension("WEBGL_debug_renderer_info");
          if (!KF) return "unknown";
          const zF = String(null !== (pF = FF.getParameter(KF.UNMASKED_RENDERER_WEBGL)) && void 0 !== pF ? pF : "");
          return "" === zF ? "unknown" : (0, HF.k)(String(null !== (oF = FF.getParameter(KF.UNMASKED_VENDOR_WEBGL)) && void 0 !== oF ? oF : ""), zF)
        } catch {
          return null
        } finally {
          try {
            var WF, tF;
            null === (WF = FF) || void 0 === WF || null === (tF = WF.getExtension("WEBGL_lose_context")) || void 0 === tF || tF.loseContext()
          } catch {}
        }
      }(), tF
    }

    function zF(FF) {
      const jF = (0, oF.pageOperatingSystem)();
      return null === jF ? null : function(FF, jF, pF) {
        const oF = "software_adapter" === FF.reason ? null : FF.adapter,
          vF = null === oF || "" === oF.vendor ? null : (0, HF.g)(oF.vendor, oF.architecture);
        return null !== vF && "other_intel" !== vF ? vF : WF.has(jF) ? null : pF()
      }(FF, jF, KF)
    }
  },
  38622: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => JF,
      e: () => yF,
      g: () => bF
    });
    var HF = pF(7985),
      oF = pF(23),
      vF = pF(5349),
      WF = pF(6070),
      tF = pF(7979),
      KF = pF(38628);

    function zF(FF, jF) {
      const pF = (0, tF.b)(jF.variants);
      return FF.setShaderPack(pF.variantFlags, pF.hooks, pF.moduleCodes, (0, KF.B)(jF.layers), KF.l[jF.policy], jF.keepCircleShadows)
    }
    const CF = 0,
      qF = 1,
      gF = 2,
      iF = 4,
      lF = "shaderPack:failedToCompile",
      sF = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      ZF = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function yF(FF, jF, pF) {
      var HF;
      const oF = null !== (HF = null === FF || void 0 === FF ? void 0 : FF.reason) && void 0 !== HF ? HF : "none";
      return sF.has(oF) ? {
        messageKey: jF ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === oF && "override" === (null === FF || void 0 === FF ? void 0 : FF.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: ZF.has(oF) && !pF ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class JF extends Error {
      constructor(FF) {
        super(`the shader pack can't run in this game: ${FF}`), this.messageKey = FF, this.name = "ShaderPackJoinError"
      }
    }
    const RF = "strict";
    class DF {
      constructor(FF) {
        this.deps = FF, this.pagePack = void 0, this.loaded = null, this.policy = RF, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = FF.load().catch((jF => (FF.warn("the shader pack could not load: the game draws without it", jF), {
          status: "none"
        }))).then((FF => (this.loaded = FF, "active" === FF.status && (this.handOverToPreviews(FF), null !== FF.harnessPolicy && (this.policy = FF.harnessPolicy, this.handOver())), FF)))
      }
      async join(FF) {
        this.leave();
        const jF = this.game,
          [pF, oF] = await Promise.all([this.pagePack, this.policyOf(FF)]);
        if (jF !== this.game || "none" === pF.status) return null;
        const vF = "active" === pF.status ? pF.pack.variants : pF.variants,
          WF = (0, HF.m)(vF, oF);
        if (WF && "active" === pF.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (WF) {
          const FF = this.cantRun(pF, oF);
          if (null !== FF) return FF
        } else if ("blocked" === pF.status || null === this.deps.core) return null;
        return this.policy = oF, this.handOver(), WF && this.refused ? lF : (this.joined = !0, this.offInThisGame = !WF, null)
      }
      async replay(FF) {
        const jF = await this.join(FF);
        null === jF ? this.playable() : this.deps.failInGame(jF)
      }
      cantRun(FF, jF) {
        const {
          core: pF,
          noWebGpu: HF
        } = this.deps;
        if ("blocked" === FF.status) {
          return "shaderPack:failedUnchecked" === FF.messageKey && null === pF && HF.noAdapter ? HF.messageKey : FF.messageKey
        }
        return this.refused || this.failedPolicies.has(jF) ? lF : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var FF;
        return this.runsInJoinedGame() && "active" === (null === (FF = this.loaded) || void 0 === FF ? void 0 : FF.status) ? function(FF, jF) {
          const pF = FF.filter((FF => (0, HF.m)([FF], jF))),
            oF = FF => pF.some((jF => jF[FF]));
          return {
            sceneDepth: oF("sceneDepth"),
            sunShadow: oF("sunShadow"),
            airShadow: oF("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(lF);
          else {
            null !== this.couldntRun ? this.notify(vF.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [FF, jF] of this.fallbackPolicies) jF.has(this.policy) && this.notifyFallback(FF)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(FF) {
        for (const {
            code: jF,
            detail: pF
          }
          of FF) {
          if (jF !== WF.n.RenderShaderPackNotRun) continue;
          const FF = 255 & pF;
          switch (FF) {
            case CF:
              this.refused = !0, this.failed();
              break;
            case qF:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case gF:
            case iF: {
              const jF = FF === iF ? "sky" : "model";
              let pF = this.fallbackPolicies.get(jF);
              pF || (pF = new Set, this.fallbackPolicies.set(jF, pF)), pF.add(this.policy), this.playing && this.notifyFallback(jF);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(lF) : this.failedWhileJoining = !0)
      }
      fail(FF) {
        this.leave(), this.deps.failInGame(FF)
      }
      notifyFallback(FF) {
        this.notified.has(FF) || (this.notified.add(FF), this.notify(vF.g[FF].notice))
      }
      notify(FF, jF) {
        const pF = this.game;
        this.deps.notify(FF, (() => pF === this.game && this.joined), jF)
      }
      handOver() {
        var FF;
        const {
          core: jF
        } = this.deps;
        null !== jF && "active" === (null === (FF = this.loaded) || void 0 === FF ? void 0 : FF.status) && (zF(jF, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(FF) {
        let {
          pack: jF,
          harnessPolicy: pF
        } = FF;
        const {
          previews: HF
        } = this.deps;
        null !== HF && zF(HF, {
          ...jF,
          policy: null !== pF && void 0 !== pF ? pF : RF
        })
      }
      policyOf(FF) {
        return this.deps.policyOf(FF).catch((FF => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", FF), RF)))
      }
    }
    const hF = "wasmShaderPackNotice";

    function bF(FF, jF, HF, WF) {
      return Promise.resolve().then((() => pF(4127))).then((jF => {
        let {
          noteShaderPackPresetRenderer: pF
        } = jF;
        pF((() => Promise.resolve(null !== FF)))
      })).catch((FF => {
        WF("the shader pack preset test could not load", FF)
      })), oF.l.subscribe(hF, (FF => {
        let {
          translationKey: jF,
          stillCurrent: pF,
          reasonKey: HF
        } = FF;
        pF() && oF.l.Hq("chat", (0, vF.k)(jF, HF))
      })), new DF({
        load: OF,
        policyOf: YF,
        core: FF,
        previews: jF,
        noWebGpu: HF,
        notify: (FF, jF, pF) => {
          const HF = {
            translationKey: FF,
            stillCurrent: jF,
            reasonKey: pF
          };
          oF.l.Hq(hF, HF, !0)
        },
        failInGame: FF => {
          oF.l.Hq(vF.e, FF)
        },
        warn: WF
      })
    }
    async function OF() {
      const [{
        shaderPackPage: FF,
        harnessShaderPackMode: jF
      }, {
        shaderPackTextures: HF
      }] = await Promise.all([Promise.resolve().then((() => pF(4088))), Promise.resolve().then((() => pF(4129)))]), oF = await FF.load();
      return "active" !== oF.status ? oF : {
        status: "active",
        pack: {
          variants: oF.pack.variants,
          layers: HF().layers,
          keepCircleShadows: oF.pack.keepCircleShadows
        },
        harnessPolicy: jF()
      }
    }
    async function YF(FF) {
      var jF;
      const [{
        shaderPackPage: HF,
        harnessShaderPackMode: oF
      }, {
        getShaderPackPolicy: vF
      }] = await Promise.all([Promise.resolve().then((() => pF(4088))), pF.e(114).then((() => pF(53026)))]);
      return await HF.load(), null !== (jF = oF()) && void 0 !== jF ? jF : vF(FF)
    }
  },
  38645: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      f: () => ZF,
      g: () => KF,
      j: () => zF,
      m: () => CF,
      n: () => gF
    });
    var HF = pF(38316),
      oF = pF(38652);
    const vF = "atlas:",
      WF = 3e4;
    class tF extends Error {
      constructor(FF, jF) {
        super(`fetching ${FF} answered HTTP ${jF}`), this.url = FF, this.status = jF, this.name = "TerrainTextureFetchError"
      }
    }

    function KF(FF) {
      if (!FF.startsWith(vF)) return null;
      const jF = Number(FF.slice(vF.length));
      return Number.isInteger(jF) && jF >= 0 ? jF : null
    }
    async function zF() {
      const FF = await pF.e(249).then((() => pF(36255)));
      return {
        atlasSheets: FF.blockAtlasUrls,
        texture: jF => {
          var pF, HF, vF;
          return null !== (pF = null !== (HF = null !== (vF = FF.animatedBlockTextures[jF]) && void 0 !== vF ? vF : FF.rotatedBlockTextures[jF]) && void 0 !== HF ? HF : oF.e[jF]) && void 0 !== pF ? pF : null
        }
      }
    }
    async function CF(FF) {
      const jF = new AbortController,
        pF = setTimeout((() => {
          jF.abort(new DOMException(`${FF} took over ${WF} ms`, "TimeoutError"))
        }), WF);
      let HF;
      try {
        const pF = await fetch(FF, {
          signal: jF.signal
        });
        if (!pF.ok) throw new tF(FF, pF.status);
        HF = await pF.blob()
      } finally {
        clearTimeout(pF)
      }
      const oF = await createImageBitmap(HF, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return gF(oF)
      } finally {
        oF.close()
      }
    }
    const qF = 8192;

    function gF(FF) {
      const {
        width: jF,
        height: pF
      } = FF, oF = Math.max(1, Math.min(pF, qF)), vF = (0, HF.f)(jF, oF, {
        willReadFrequently: !0
      });
      if (!vF) throw new Error("no 2D context to read the texture back");
      vF.globalCompositeOperation = "copy";
      const WF = new Uint8Array(jF * pF * 4);
      for (let HF = 0; HF < pF; HF += oF) {
        const tF = Math.min(oF, pF - HF);
        vF.drawImage(FF, 0, HF, jF, tF, 0, 0, jF, tF), WF.set(vF.getImageData(0, 0, jF, tF).data, HF * jF * 4)
      }
      return {
        width: jF,
        height: pF,
        pixels: WF
      }
    }
    async function iF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CF;
      const HF = [],
        oF = await Promise.all(FF.map((async FF => {
          var oF, WF;
          const tF = null !== (oF = null === (WF = jF.decoded) || void 0 === WF ? void 0 : WF.call(jF, FF)) && void 0 !== oF ? oF : null,
            zF = null === tF ? function(FF, jF) {
              if (FF.startsWith(vF)) {
                var pF;
                const HF = KF(FF);
                return null === HF ? null : null !== (pF = jF.atlasSheets[HF]) && void 0 !== pF ? pF : null
              }
              return jF.texture(FF)
            }(FF, jF) : null,
            CF = null !== tF && void 0 !== tF ? tF : null === zF ? null : pF(zF);
          if (null === CF) return HF.push({
            name: FF,
            url: zF,
            error: new Error(`no URL for terrain texture ${FF}`)
          }), null;
          try {
            const jF = await CF;
            if (jF.pixels.byteLength !== jF.width * jF.height * 4) throw new Error(`decoded ${jF.pixels.byteLength} bytes for ${jF.width}x${jF.height} texels`);
            return {
              name: FF,
              texture: jF
            }
          } catch (qF) {
            return HF.push({
              name: FF,
              url: zF,
              error: qF
            }), null
          }
        }))),
        WF = oF.filter((FF => null !== FF)),
        tF = new Uint32Array(2 * WF.length);
      WF.forEach(((FF, jF) => {
        let {
          texture: pF
        } = FF;
        tF[2 * jF] = pF.width, tF[2 * jF + 1] = pF.height
      }));
      return {
        handOver: {
          names: WF.map((FF => {
            let {
              name: jF
            } = FF;
            return jF
          })),
          textures: WF.map((FF => {
            let {
              texture: jF
            } = FF;
            return jF.pixels
          })),
          sizes: tF
        },
        failures: HF
      }
    }
    const lF = [2e3, 1e4, 3e4, 6e4, 12e4];

    function sF() {}
    class ZF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lF,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = FF, this.retryMs = jF, this.keepBelow = pF, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zF,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const HF = ++this.started,
          oF = {
            decode: pF.decode,
            wholeAtlas: pF.wholeAtlas
          };
        return this.loadAndHandOver(jF, oF, FF, (() => {
          var FF;
          return HF < this.landed || !1 === (null === (FF = pF.wanted) || void 0 === FF ? void 0 : FF.call(pF))
        }), {
          onTaken: (FF, pF) => {
            this.landed = HF, this.current = {
              mine: HF,
              sources: jF,
              load: oF,
              Wq: FF,
              failed: pF
            }
          }
        })
      }
      restore(FF) {
        var jF;
        const pF = this.current;
        if (null === pF) return Promise.resolve(null);
        if ((null === (jF = this.restoring) || void 0 === jF ? void 0 : jF.mine) === pF.mine) return this.restoring.done;
        const HF = {
          mine: pF.mine,
          done: this.restoreLanded(pF, FF).finally((() => {
            this.restoring === HF && (this.restoring = null)
          }))
        };
        return this.restoring = HF, HF.done
      }
      async restoreLanded(FF, jF) {
        const pF = () => this.landed !== FF.mine,
          {
            Wq: HF
          } = FF;
        if (null !== HF) return this.stopped() ? null : this.core.setTerrainTextures(HF.names, HF.textures, HF.sizes);
        let oF = jF;
        for (let vF = 0;; vF++) {
          const jF = this.retryMs.at(vF),
            HF = {
              allOrNothingExcept: void 0 === jF ? void 0 : FF.failed
            },
            WF = await this.loadAndHandOver(FF.sources, FF.load, oF, pF, HF);
          if (!1 !== WF || void 0 === jF || this.stopped()) return WF;
          if (oF = sF, await new Promise((FF => {
              setTimeout(FF, jF)
            })), pF()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const vF = this.core.terrainTextureNames();
        var WF;
        if (0 === vF.length) return null === (WF = oF.onTaken) || void 0 === WF || WF.call(oF, null, new Set), !0;
        let tF, zF;
        try {
          tF = await FF(), zF = await iF(vF, tF, jF.decode)
        } catch (ZF) {
          return HF() ? null : (pF({
            name: null,
            url: null,
            error: ZF
          }), !1)
        }
        if (HF() || this.stopped()) return null;
        for (const KF of zF.failures) pF(KF);
        const CF = oF.allOrNothingExcept;
        if (void 0 !== CF && zF.failures.some((FF => {
            let {
              name: jF
            } = FF;
            return null === jF || !CF.has(jF)
          })) || !0 === jF.wholeAtlas && zF.failures.some((FF => {
            let {
              name: jF
            } = FF;
            return null === jF || null !== KF(jF)
          }))) return !1;
        const {
          handOver: qF
        } = zF, gF = function(FF) {
          return FF.textures.reduce(((FF, jF) => FF + jF.byteLength), 0)
        }(qF) < this.keepBelow, lF = this.core.setTerrainTextures(qF.names, qF.textures, qF.sizes, gF ? void 0 : () => {
          !async function(FF, jF) {
            await jF;
            for (const {
                buffer: HF
              }
              of FF) {
              const FF = HF;
              var pF;
              if (!FF.detached) null === (pF = FF.transfer) || void 0 === pF || pF.call(FF, 0)
            }
          }(qF.textures, tF.heldUntil)
        });
        if (lF) {
          var sF;
          const FF = new Set(zF.failures.flatMap((FF => {
            let {
              name: jF
            } = FF;
            return null === jF ? [] : [jF]
          })));
          null === (sF = oF.onTaken) || void 0 === sF || sF.call(oF, gF ? qF : null, FF)
        }
        return lF
      }
    }
  },
  35980: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => zF,
      i: () => qF,
      j: () => CF
    });
    var HF = pF(264),
      oF = pF(84),
      vF = pF(117),
      WF = pF(114),
      tF = pF(678);
    const KF = new Set(["mali_bifrost"]);

    function zF() {
      if (tF.d) return;
      const FF = (0, oF.pageOperatingSystem)();
      if ("android" !== FF && "windows" !== FF || (0, tF.b)("webgl_default")) return;
      if ("windows" === FF) return FF => "qualcomm" === (0, oF.normaliseGpuVendor)((0, WF.d)(FF).vendor);
      const jF = (0, vF.n)(),
        pF = null === jF ? (0, HF.u)() : (0, HF.k)(jF.vendor, jF.renderer);
      return null !== pF && KF.has(pF) ? FF => (0, HF.n)((0, WF.d)(FF).vendor, pF) : void 0
    }

    function CF(FF, jF) {
      return FF ? () => !0 : jF()
    }
    async function qF(FF) {
      try {
        const jF = CF(FF, zF),
          pF = navigator.gpu;
        if (void 0 === jF || void 0 === pF) return !1;
        const HF = await (0, WF.q)(pF, {
          seed: !1,
          compatibility: jF
        });
        return "string" !== typeof HF && HF.compatibility && !(0, WF.l)(HF.adapter)
      } catch (jF) {
        return console.error("WebGPU compatibility-mode adapter request failed.", jF), !1
      }
    }
  },
  38538: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF,
      h: () => zF
    });
    var HF = pF(84),
      oF = pF(5526);
    const vF = "webgpuPipeline";

    function WF(FF) {
      return FF.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let tF = null;

    function KF() {
      if (null === tF) try {
        FF = (0, HF.getBrowserName)(), jF = (0, HF.getBrowserVersion)(), pF = (0, HF.getOperatingSystem)(), oF = (0, HF.getOperatingSystemVersion)(), tF = `${FF.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===jF?"unknown":WF(jF)}-${pF}${void 0===oF?"":`_${WF(oF)}`}`
      } catch (vF) {
        console.warn("The user agent couldn't be read for its browser code", vF), tF = "unknown"
      }
      var FF, jF, pF, oF;
      return tF
    }

    function zF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const jF = `WGPU-${KF()}`,
        HF = (FF, HF) => {
          const {
            reason: WF,
            message: tF
          } = HF, KF = String(tF);
          if ((0, oF.v)(WF, KF)) return;
          const zF = {
            pipeline: null !== FF && void 0 !== FF ? FF : "",
            reason: String(WF),
            browserMessage: KF
          };
          Promise.resolve().then((() => pF(38525))).then((FF => {
            let {
              reportCrash: pF
            } = FF;
            pF({
              kind: "coreError",
              code: jF,
              site: vF,
              fatal: !1,
              message: `${zF.pipeline} ${zF.reason}: ${zF.browserMessage}`,
              details: zF,
              error: HF
            })
          })).catch((FF => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", FF)
          }))
        },
        WF = FF.createRenderPipelineAsync;
      FF.createRenderPipelineAsync = function(FF) {
        return WF.call(this, FF).catch((jF => {
          throw HF(FF.label, jF), jF
        }))
      };
      const tF = FF.createComputePipelineAsync;
      FF.createComputePipelineAsync = function(FF) {
        return tF.call(this, FF).catch((jF => {
          throw HF(FF.label, jF), jF
        }))
      }
    }
  },
  38486: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      i: () => KF
    });
    var HF = pF(117);
    let oF = !1;

    function vF() {
      let FF = null;
      try {
        return FF = document.createElement("canvas").getContext("webgl2"), null !== FF
      } catch {
        return !1
      } finally {
        try {
          var jF, pF;
          null === (jF = FF) || void 0 === jF || null === (pF = jF.getExtension("WEBGL_lose_context")) || void 0 === pF || pF.loseContext()
        } catch {}
      }
    }

    function WF() {
      "hidden" === document.visibilityState && (oF = !1, document.removeEventListener("visibilitychange", WF))
    }

    function tF() {
      oF || "visible" !== document.visibilityState || !(0, HF.r)() && !vF() || (oF = !0, document.addEventListener("visibilitychange", WF))
    }

    function KF() {
      return oF || vF()
    }
  },
  7979: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => mF,
      f: () => IF,
      g: () => YF,
      k: () => OF
    });
    var HF = pF(7985);
    const oF = 8,
      vF = 3,
      WF = 1,
      tF = 2,
      KF = 4,
      zF = 8,
      CF = 16,
      qF = 32,
      gF = 64,
      iF = 128,
      lF = 256,
      sF = 512,
      ZF = 1024,
      yF = 2048,
      JF = 16384,
      RF = 32768,
      DF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", HF.j, HF.g];

    function hF(FF) {
      if (!FF) return 0;
      const jF = DF.indexOf(FF);
      if (jF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return jF
    }

    function bF(FF) {
      if (0 === FF) return null;
      const jF = DF[FF];
      if (void 0 === jF) throw new Error(`${FF} is not a shader pack hook function id`);
      return jF
    }

    function OF(FF) {
      const jF = HF.d.length;
      return {
        strict: FF >= jF,
        program: HF.d[FF % jF]
      }
    }

    function YF(FF) {
      return Number(FF.strict) * HF.d.length + HF.d.indexOf(FF.program)
    }

    function XF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function QF(FF) {
      if (null === FF) return 0;
      if (FF === HF.j) return lF;
      if (FF === HF.g) return sF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function mF(FF) {
      const jF = {
        variantFlags: new Uint16Array(oF),
        hooks: new Uint8Array(oF * vF),
        moduleCodes: Array(oF).fill(""),
        reads: Array(2 * oF).fill("")
      };
      for (const pF of FF) {
        const FF = YF(pF.key),
          HF = (FF, jF) => null === pF.hooks.surface || pF.reads.fragment.includes(FF) ? 0 : jF;
        jF.variantFlags[FF] = (pF.sceneDepth ? WF : 0) | (pF.movesVertices ? tF : 0) | (pF.sunShadow ? KF : 0) | (pF.airShadow ? zF : 0) | (pF.discards ? CF : 0) | HF("localPosition", qF) | HF("enchantSpeed", gF) | HF("enchantTier", iF) | QF(pF.sky) | (pF.noise ? ZF : 0) | (pF.stars ? yF : 0) | (pF.texel ? JF : 0) | (pF.skyCells ? RF : 0), jF.hooks[FF * vF] = hF(pF.hooks.vertex), jF.hooks[FF * vF + 1] = hF(pF.hooks.surface), jF.hooks[FF * vF + 2] = hF(pF.hooks.light), jF.moduleCodes[FF] = pF.moduleCode, jF.reads[2 * FF] = pF.reads.vertex.join(" "), jF.reads[2 * FF + 1] = pF.reads.fragment.join(" ")
      }
      return jF
    }

    function IF(FF) {
      const {
        hooks: jF,
        moduleCodes: pF,
        reads: oF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, qF) => {
        const gF = qF * vF;
        return {
          key: OF(qF),
          hooks: {
            vertex: bF(jF[gF]),
            surface: bF(jF[gF + 1]),
            light: bF(jF[gF + 2])
          },
          moduleCode: pF[qF],
          sceneDepth: 0 !== (FF & WF),
          sunShadow: 0 !== (FF & KF),
          airShadow: 0 !== (FF & zF),
          movesVertices: 0 !== (FF & tF),
          discards: 0 !== (FF & CF),
          sky: 0 !== (FF & lF) ? HF.j : 0 !== (FF & sF) ? HF.g : null,
          noise: 0 !== (FF & ZF),
          stars: 0 !== (FF & yF),
          texel: 0 !== (FF & JF),
          skyCells: 0 !== (FF & RF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(pF[qF]),
          reads: {
            vertex: XF(oF[2 * qF]),
            fragment: XF(oF[2 * qF + 1])
          }
        }
      }))
    }
  },
  38628: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => WF,
      B: () => RF,
      D: () => ZF,
      F: () => yF,
      H: () => JF,
      c: () => oF,
      e: () => HF,
      f: () => sF,
      i: () => iF,
      l: () => DF,
      m: () => CF,
      p: () => qF,
      q: () => vF,
      t: () => zF,
      v: () => tF,
      x: () => KF
    });
    const HF = 3,
      oF = 0,
      vF = 1,
      WF = 2,
      tF = {
        uniform: 3,
        Fi: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      KF = 10,
      zF = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      CF = {
        texture: 14,
        sampler: 15
      },
      qF = 256,
      gF = "BloxdPackInputs",
      iF = "bloxdPackInputs",
      lF = [{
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
      sF = 80;

    function ZF() {
      const FF = lF.map((FF => {
          let {
            name: jF,
            type: pF
          } = FF;
          return `    ${jF}: ${pF},\n`
        })).join(""),
        jF = `@group(${HF})`,
        pF = CF;
      return `struct ${gF} {\n${FF}}\n${jF} @binding(${oF}) var<uniform> ${iF}: ${gF};\n${jF} @binding(${pF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${jF} @binding(${pF.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function yF() {
      const FF = new Uint8Array(qF * qF * 4);
      for (let jF = 0; jF < FF.length; jF++) {
        let pF = jF ^ jF >>> 16;
        pF = Math.imul(pF, 2146121005), pF ^= pF >>> 15, pF = Math.imul(pF, 2221713035), FF[jF] = (pF ^ pF >>> 16) >>> 24
      }
      return FF
    }

    function JF(FF, jF) {
      const pF = new DataView(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, sF),
        [HF, oF, vF, WF, tF, KF] = lF;
      pF.setFloat32(HF.offset, jF.seconds, !0), pF.setUint32(oF.offset, jF.lit ? 1 : 0, !0);
      for (let zF = 0; zF < 3; zF++) pF.setInt32(vF.offset + 4 * zF, jF.renderOffset[zF], !0), pF.setFloat32(WF.offset + 4 * zF, jF.sunDirection[zF], !0), pF.setFloat32(tF.offset + 4 * zF, jF.eyePosition[zF], !0), pF.setFloat32(KF.offset + 4 * zF, jF.shadowDirection[zF], !0)
    }

    function RF(FF) {
      const jF = new Uint32Array(Math.max(1, FF.length));
      return FF.forEach(((FF, pF) => {
        let {
          id: HF,
          rotation: oF
        } = FF;
        jF[pF] = 65535 & HF | (3 & oF) << 16
      })), jF
    }
    const DF = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7985: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      e: () => vF,
      g: () => WF,
      j: () => oF,
      l: () => zF,
      m: () => CF,
      n: () => tF,
      q: () => KF
    });
    const HF = ["terrain", "liquid", "model", "sky"],
      oF = "bloxdSkyLight",
      vF = "bloxdSky",
      WF = "bloxdDefaultSkyLight";

    function tF() {
      const FF = [];
      for (const jF of [!1, !0])
        for (const pF of HF) FF.push({
          strict: jF,
          program: pF
        });
      return FF
    }

    function KF(FF) {
      return `${FF.strict?"strict":"allow"}.${FF.program}`
    }

    function zF(FF) {
      return !FF.hooks.vertex && !FF.hooks.surface && !FF.hooks.light
    }

    function CF(FF, jF) {
      return "off" !== jF && (null === FF || FF.some((FF => FF.key.strict === ("strict" === jF) && !zF(FF))))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);