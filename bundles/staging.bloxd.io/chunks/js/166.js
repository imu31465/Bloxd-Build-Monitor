export const id = 166;
export const ids = [166];
export const modules = {
  36886: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => SP
    });
    var AP = RP(940),
      fP = RP(825),
      sP = RP(36888);

    function SP() {
      var PP, JP, RP;
      return null !== (PP = (0, AP.i)(null !== (JP = null === (RP = (0, fP.o)()) || void 0 === RP ? void 0 : RP.renderer) && void 0 !== JP ? JP : null, (0, fP.k)())) && void 0 !== PP ? PP : "unknown"
    }

    function GP(PP, JP, RP, AP, fP) {
      const SP = null === JP ? "untimed" : `${Math.round(JP)} ms`;
      return `frames stalled, ${RP}, gpu ${(0,sP.e)(fP)}, blocking ${SP}, drawn ${Math.round(PP)} ms apart, timers ${AP.timers}, timer gap ${Math.round(AP.longestGapMs)} ms`
    }
  },
  39800: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP
    });
    var AP = RP(11304),
      fP = RP(8550),
      sP = RP(39802);
    const SP = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      GP = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function lP(PP, JP) {
      if (PP instanceof fP.e) return {
        at: SP[JP],
        code: 0
      };
      const RP = (0, AP.g)(PP),
        lP = "number" === typeof RP ? RP : 0;
      return null !== (0, sP.f)(lP).name ? {
        at: "refused",
        code: lP
      } : {
        at: GP[JP],
        code: lP
      }
    }
  },
  11304: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      e: () => lP,
      g: () => SP,
      k: () => IP,
      l: () => gP,
      n: () => vP,
      q: () => jP
    });
    var AP = RP(898),
      fP = RP(6269);

    function sP(PP) {
      return SP(PP) === AP.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function SP(PP) {
      return "object" === typeof PP && null !== PP ? PP.code : void 0
    }
    const GP = new Set([AP.b.failedConnectionArgs.code, AP.b.failedConnectionArgs2.code, AP.b.failedConnectionArgs4.code, AP.b.failedConnectionArgs5.code]);

    function lP(PP) {
      return "refused" === (null === PP || void 0 === PP ? void 0 : PP.at) && GP.has(PP.code)
    }
    let wP = 0;

    function IP() {
      return wP++, 1 === wP ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function gP(PP) {
      var JP;
      return null !== (JP = Object.keys(fP.d).find((JP => fP.d[JP] === PP))) && void 0 !== JP ? JP : null
    }

    function jP(PP) {
      return "notWhitelisted" === PP ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vP = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36888: (PP, JP, RP) => {
    function AP(PP) {
      return String(PP).replace(/\d/g, (PP => String.fromCharCode(97 + Number(PP))))
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  39802: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      f: () => wP,
      h: () => GP,
      l: () => sP
    });
    var AP = RP(898),
      fP = RP(3107);

    function sP(PP) {
      const JP = PP.endsWith(AP.j);
      return {
        text: (JP ? PP.slice(0, -AP.j.length) : PP) || null,
        dropsCache: JP
      }
    }
    const SP = "Either your internet isn't working or this is a bug.";

    function GP(PP, JP) {
      const RP = wP(PP);
      return null !== RP.name && "" === AP.b[RP.name].text && null !== JP ? JP : RP.reason
    }
    const lP = "You were removed from the game.";

    function wP(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sP = null !== (JP = Object.keys(AP.b).find((JP => AP.b[JP].code === PP))) && void 0 !== JP ? JP : null;
      if (null === sP) return {
        code: PP,
        name: sP,
        reason: null !== RP && void 0 !== RP ? RP : `${SP}\nCode: ${PP}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: GP,
        canReconnect: wP = !1
      } = AP.b[sP], IP = PP === AP.b.outdatedVersion.code || PP === AP.b.loadRecaptchaError.code;
      return {
        code: PP,
        name: sP,
        reason: "" !== GP ? GP : null !== RP && void 0 !== RP ? RP : PP === AP.b.gameOrPluginKick.code ? lP : `Code: ${PP}`,
        canReconnect: wP,
        automaticallyReconnect: (0, fP.n)(PP),
        requiresRefresh: IP
      }
    }
  },
  39748: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      h: () => IP,
      j: () => SP,
      k: () => fP,
      l: () => GP,
      m: () => wP
    });
    class AP extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function fP(PP) {
      return PP instanceof RangeError && /call stack/i.test(PP.message) || PP instanceof Error && "InternalError" === PP.name && /recursion/i.test(PP.message)
    }
    const sP = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function SP(PP) {
      var JP;
      return PP instanceof WebAssembly.RuntimeError || PP instanceof AP || fP(PP) && sP.test(null !== (JP = PP.stack) && void 0 !== JP ? JP : "")
    }

    function GP(PP, JP) {
      if (SP(PP)) throw PP;
      console.error(JP, PP)
    }

    function lP(PP, JP, RP, fP, sP) {
      if (JP % fP !== 0 || JP + RP > PP.byteLength) throw new AP(`${sP}: ${RP} bytes at ${JP}, ${fP}-aligned, outside ${PP.byteLength} bytes of memory`)
    }

    function wP(PP, JP, RP, AP, fP) {
      return 0 === RP ? null : (lP(JP, RP, AP * PP.BYTES_PER_ELEMENT, PP.BYTES_PER_ELEMENT, fP), new PP(JP, RP, AP))
    }

    function IP(PP, JP, RP, AP, fP) {
      return 0 === JP ? null : (lP(PP, JP, RP, AP, fP), new DataView(PP, JP, RP))
    }
  },
  39660: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => rJ,
      g: () => cJ,
      h: () => aJ,
      j: () => mJ,
      l: () => nJ,
      n: () => DJ,
      p: () => WJ,
      q: () => iJ,
      t: () => NJ,
      v: () => lJ,
      z: () => IJ,
      D: () => fJ,
      F: () => yJ,
      G: () => vJ,
      H: () => gJ,
      J: () => pJ,
      L: () => xJ,
      P: () => OJ,
      R: () => zJ,
      V: () => jJ,
      Z: () => LJ,
      _: () => kP,
      $: () => TJ,
      cb: () => YJ,
      jb: () => eP,
      fb: () => qP
    });
    var AP = RP(445),
      fP = RP(934),
      sP = RP(940),
      SP = RP(16),
      GP = RP(4492),
      lP = RP(1102),
      wP = RP(6155),
      IP = RP(4983),
      gP = RP(5014),
      jP = RP(115),
      vP = RP(832),
      yP = RP(1031),
      zP = RP(36),
      pP = RP(1029),
      xP = RP(814),
      LP = RP(1049),
      HP = RP(1147),
      ZP = RP(1003),
      nP = RP(1020),
      DP = RP(825),
      TP = RP(823),
      hP = RP(6854),
      aP = RP(39668),
      YP = RP(1205),
      iP = RP(39675);
    const WP = 1e4;
    class mP {
      constructor(PP) {
        var JP, RP;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = PP => {
          var JP;
          PP.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (JP = this.wake) || void 0 === JP || JP.call(this)
        }, this.onRestored = () => {
          var PP;
          this.restoredSeen = !0, null === (PP = this.wake) || void 0 === PP || PP.call(this)
        };
        const AP = PP;
        this.target = "function" === typeof(null === AP || void 0 === AP ? void 0 : AP.addEventListener) && "function" === typeof AP.removeEventListener ? AP : null, null === (JP = this.target) || void 0 === JP || JP.addEventListener("webglcontextlost", this.onLost), null === (RP = this.target) || void 0 === RP || RP.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const PP = Date.now();
        return new Promise((JP => {
          let RP = null;
          const AP = PP => {
              this.wake = null, null !== RP && clearTimeout(RP), JP(PP)
            },
            fP = () => {
              if (this.restoredSeen) return void AP("restored");
              null !== RP && clearTimeout(RP);
              const JP = Date.now() - PP,
                sP = this.lossSeen ? WP : 1e3;
              JP >= sP ? AP(this.lossSeen ? "not_restored" : "no_loss_event") : RP = setTimeout(fP, sP - JP)
            };
          this.wake = fP, fP()
        }))
      }
      stop() {
        var PP, JP;
        this.wake = null, null === (PP = this.target) || void 0 === PP || PP.removeEventListener("webglcontextlost", this.onLost), null === (JP = this.target) || void 0 === JP || JP.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
    var OP = RP(39678),
      rP = RP(37030),
      XP = RP(39683),
      oP = RP(39689);
    const NP = "bloxd-webgpuOffAfterLoss",
      cP = "context:webgl",
      FP = "probe:threw";

    function kP(PP) {
      return PP.includes("Web page caused context loss and was blocked")
    }

    function qP() {
      const PP = document.createElement("canvas");
      let JP = "";
      PP.addEventListener("webglcontextcreationerror", (PP => {
        JP = PP.statusMessage
      }));
      try {
        var RP, AP;
        null === (RP = PP.getContext("webgl")) || void 0 === RP || null === (AP = RP.getExtension("WEBGL_lose_context")) || void 0 === AP || AP.loseContext()
      } catch (fP) {
        return String(fP)
      }
      return JP
    }

    function eP(PP) {
      let JP;
      try {
        JP = PP.getContext("webgl", {
          powerPreference: DP.b
        })
      } catch {
        JP = null
      }
      if (null === JP) return null;
      let RP = null;
      try {
        const PP = JP.getParameter(JP.MAX_TEXTURE_SIZE);
        RP = "number" === typeof PP && PP > 0 ? PP : null
      } catch {
        RP = null
      }
      try {
        var AP;
        null === (AP = JP.getExtension("WEBGL_lose_context")) || void 0 === AP || AP.loseContext()
      } catch {}
      return RP
    }
    const dP = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function KP() {
      return "ios" === (0, jP.getOperatingSystem)() ? "ios" : "other"
    }
    const BP = "mali_valhall",
      QP = "mali_bifrost",
      CP = "adreno_6",
      MP = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const UP = new Set(["nvidia_pre_turing"]),
      tP = new Set(["intel_gen7_8"]),
      bP = new Set(["intel_gen11"]);
    const VP = new Set(["powervr_rogue"]);

    function EP(PP, JP, RP) {
      if ("android_qualcomm" === PP && JP === CP && "mobileAndroid" === RP) return "adreno6_webgl2";
      if (!dP.has(PP)) return null;
      if ("android_arm" === PP && JP === QP) return "bifrost_webgl2";
      const AP = "windows_intel_low" === PP ? MP.get(JP) : void 0;
      return void 0 !== AP ? AP : "android_arm" === PP && JP === BP && "mobileAndroid" !== RP ? "webgpu_default" : "webgl_default"
    }

    function uP(PP) {
      return function(PP) {
        try {
          return PP()
        } catch {
          return null
        }
      }((() => {
        var JP, RP, AP, SP;
        const GP = null !== (JP = null === (RP = PP.info) || void 0 === RP ? void 0 : RP.vendor) && void 0 !== JP ? JP : "";
        return "windows" === (0, jP.getOperatingSystem)() && "" !== GP && "intel" !== (0, jP.normaliseGpuVendor)(GP) ? null : ((0, jP.seedGpuVendor)(GP), (0, HP.f)() ? "webgl_default" : EP((0, fP.j)(), function(PP, JP, RP) {
          return RP !== QP || "" !== PP && !(0, sP.k)(PP, QP) ? (0, sP.f)(PP, JP) : QP
        }(GP, null !== (AP = null === (SP = PP.info) || void 0 === SP ? void 0 : SP.architecture) && void 0 !== AP ? AP : "", (0, sP.m)()), vP.siteUsed))
      }))
    }

    function PJ() {
      var PP;
      return {
        gpu: null !== (PP = navigator.gpu) && void 0 !== PP ? PP : null,
        webgl2: XP.h,
        webgl1: () => function(PP) {
          let JP, RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aP.c;
          try {
            JP = PP.getContext("webgl")
          } catch {
            JP = null
          }
          if (null === JP) return [cP];
          const AP = [];
          try {
            for (const fP of RP.extensions) null === JP.getExtension(fP) && AP.push(fP);
            for (const [fP, sP] of Object.entries(RP.limits)) {
              const PP = JP[fP],
                RP = "number" === typeof PP ? JP.getParameter(PP) : null;
              ("number" !== typeof RP || RP < sP) && AP.push(`limit:${fP}`)
            }
            const PP = JP.getShaderPrecisionFormat(JP.VERTEX_SHADER, JP.HIGH_FLOAT);
            (null === PP || PP.precision < RP.vertexHighFloatBits) && AP.push("precision:vertex_high_float")
          } catch {
            AP.push(FP)
          }
          try {
            var fP;
            null === (fP = JP.getExtension("WEBGL_lose_context")) || void 0 === fP || fP.loseContext()
          } catch {}
          return AP
        }(document.createElement("canvas")),
        webgl1First: () => RJ((() => function(PP, JP) {
          if ("chrome_os" !== PP) return !1;
          const RP = JP();
          return null !== RP && VP.has((0, sP.h)(RP.vendor, RP.renderer))
        }((0, jP.getOperatingSystem)(), DP.B))),
        offAfterLoss: PP => RJ((() => PP ? (0, pP.E)() : SP.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: nP.e,
        firefox148: ZP.b,
        oldIntelDriver: PP => RJ((() => (0, xP.j)(PP))),
        intelGen9: PP => RJ((() => (0, xP.z)(PP))),
        storeIntelGen9Verdict: PP => {
          zP.h.setItem(xP.Z, PP)
        },
        gpuClassWebGlArm: uP,
        storeGpuClassVerdict: PP => {
          zP.h.setItem(xP.Y, PP)
        },
        gpuClassOnWebGl: PP => (0, LP.d)(PP),
        webGlDefaultFamily: PP => {
          var JP;
          const RP = (0, sP.f)(PP.vendor, PP.architecture);
          return function(PP, JP) {
            return tP.has(JP) || "chrome_os" === PP && bP.has(JP)
          }(null !== (JP = (0, jP.pageOperatingSystem)()) && void 0 !== JP ? JP : "other", RP)
        },
        storeWebGlDefaultFamilyVerdict: PP => {
          zP.h.setItem(xP.gb, PP)
        },
        override: () => JJ(),
        claimed: () => {
          const PP = AJ((0, lP.g)());
          return "webgpu" === PP && (0, HP.f)() ? null : PP
        },
        webGpuSetting: () => {
          if ((0, HP.f)()) return null;
          const PP = zP.h.getItem(AP.sc);
          return "boolean" === typeof PP ? PP : null
        },
        heldBack: () => LP.h,
        storeHoldbackSpared: PP => {
          zP.h.setItem(xP.Q, PP)
        },
        intelGen9OnWebGl: () => LP.i,
        xy: () => RJ((() => (0, gP.c)(jP.featureFlags.settings.canUseShaderPacks))),
        windows: () => RJ((() => "windows" === (0, jP.getOperatingSystem)())),
        defaultCompatibility: rP.d
      }
    }

    function JJ() {
      let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, GP.h)("render") && "webgl1" === (0, GP.f)("renderer")) return "webgl1";
      const JP = [() => new URLSearchParams(window.location.search).get(IP.d), () => zP.h.getItem(IP.h), () => {
        const JP = localStorage.getItem(NP);
        return null !== JP && PP && localStorage.removeItem(NP), "1" === JP ? "webgl2" : null
      }];
      for (const RP of JP) {
        let PP = null;
        try {
          PP = AJ(RP())
        } catch {}
        if (null !== PP) return PP
      }
      return null
    }

    function RJ(PP) {
      try {
        return PP()
      } catch {
        return !1
      }
    }

    function AJ(PP) {
      return "lite" === PP ? "webgpu" : "webgl2" === PP || "babylon" === PP ? "webgl" : null
    }

    function fJ(PP) {
      return "none" === PP || "compatibility_mode" === PP
    }
    async function sJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PJ();
      const JP = await async function(PP) {
        const JP = GJ(PP),
          {
            source: RP
          } = JP,
          AP = !JP.asked,
          fP = "gpu" in JP && JP.heldBack,
          SP = function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return fP && !fJ(PP) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: RP
            } : {
              reason: PP,
              adapter: JP,
              source: RP
            }
          };
        if (!("gpu" in JP)) return SP(JP.refused);
        let GP;
        try {
          GP = await (0, YP.k)((0, TP.o)(JP.gpu, {
            compatibility: SJ(PP, JP)
          }), XJ, `requestAdapter didn't settle in ${XJ/1e3} s`)
        } catch {
          return SP("adapter_error")
        }
        if ("string" === typeof GP) return SP(GP);
        const {
          adapter: lP,
          compatibility: wP
        } = GP, IP = (0, TP.b)(lP);
        if ((0, TP.i)(lP)) return SP("software_adapter", IP);
        const gP = PP.windows() && function(PP) {
          return UP.has((0, sP.f)(PP.vendor, PP.architecture))
        }(IP);
        if (PP.storeHoldbackSpared(gP), fP && !gP) return SP("webgl_holdback");
        const jP = PP.intelGen9(lP);
        PP.storeIntelGen9Verdict(jP);
        const vP = jP ? null : PP.gpuClassWebGlArm(lP);
        PP.storeGpuClassVerdict(null !== vP && void 0 !== vP && vP);
        const yP = PP.webGlDefaultFamily(IP);
        if (PP.storeWebGlDefaultFamilyVerdict(yP), AP && PP.oldIntelDriver(lP)) return SP("old_intel_driver", IP);
        if ("default" === RP && jP && PP.intelGen9OnWebGl()) return SP("intel_gen9", IP);
        if ("default" === RP && null !== vP && PP.gpuClassOnWebGl(vP)) return SP("gpu_class_webgl", IP);
        if ("default" === RP && yP) return SP("gpu_wasm_arm", IP);
        return SP(wP ? "compatibility_mode" : "none", IP)
      }(PP);
      if (fJ(JP.reason)) return {
        backend: "webgpu",
        ...JP
      };
      const RP = "webgl1" === PP.override(),
        AP = "not_requested" === JP.reason && ("override" === JP.source || "claim" === JP.source),
        fP = !RP && !AP && PP.webgl1First();
      if (!RP && !fP && PP.webgl2()) return {
        backend: "webgl",
        ...JP
      };
      const SP = PP.webgl1();
      return 0 === SP.length ? {
        backend: "webgl1",
        ...JP
      } : fP && PP.webgl2() ? {
        backend: "webgl",
        ...JP
      } : {
        missing: SP
      }
    }

    function SJ(PP, JP) {
      let {
        source: RP
      } = JP;
      return "pack" === RP || "claim" === RP ? void 0 : (0, rP.l)(RP, PP.defaultCompatibility)
    }

    function GJ(PP) {
      const JP = PP.override(),
        RP = PP.webGpuSetting(),
        AP = null === JP && !0 !== RP && PP.xy(),
        fP = null !== JP || null !== RP || AP ? null : PP.claimed(),
        sP = null !== JP ? "override" : !0 === RP ? "setting" : AP ? "pack" : !1 === RP ? "setting" : null !== fP ? "claim" : "default",
        SP = function(PP) {
          return "override" === PP || "setting" === PP
        }(sP);
      if ("webgl" === JP || "webgl1" === JP || "webgl" === fP || "setting" === sP && !1 === RP) return {
        source: sP,
        asked: SP,
        refused: "not_requested"
      };
      if (!PP.gpu) return {
        source: sP,
        asked: SP,
        refused: "no_webgpu_api"
      };
      const GP = "default" === sP && PP.heldBack();
      if (GP && !PP.windows()) return {
        source: sP,
        asked: SP,
        refused: "webgl_holdback"
      };
      const lP = SP ? null : function(PP, JP) {
        if (PP.offAfterLoss(JP)) return "off_after_loss";
        if (PP.fewWasmMemories()) return "few_wasm_memories";
        return PP.firefox148() ? "firefox_148" : null
      }(PP, "pack" === sP);
      return null !== lP ? {
        source: sP,
        asked: SP,
        refused: GP ? "webgl_holdback" : lP
      } : {
        source: sP,
        asked: SP,
        heldBack: GP,
        gpu: PP.gpu
      }
    }

    function lJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...PJ(),
          override: () => JJ(!1)
        },
        JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jP.isWebKit,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KP;
      try {
        if (!JP()) return !1;
        const AP = GJ(PP);
        if (!("gpu" in AP) || AP.heldBack) return !1;
        const fP = "default" === AP.source ? EP(RP(), "apple", vP.siteUsed) : null;
        return null === fP || !PP.gpuClassOnWebGl(fP)
      } catch (AP) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", AP), !1
      }
    }
    let wJ = !1;
    async function IJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PJ();
      if (null === PP) return null;
      const RP = await sJ(JP);
      return wJ = !("missing" in RP) && "webgpu" === RP.backend && "claim" === RP.source, "missing" in RP ? RP : {
        ...RP,
        load: PP[RP.backend]
      }
    }
    async function gJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PJ().gpu,
        AP = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== PP.backend) return !1;
      const fP = ZJ(PP, JP, "indirectDraws", "off", "on");
      if (null !== fP) return fP;
      if (null !== PP.adapter && (0, xP.D)(PP.adapter, AP)) return !0;
      if (null === RP) return !1;
      try {
        var sP;
        const PP = await (0, YP.k)(RP.requestAdapter({
          powerPreference: "low-power"
        }).then((async PP => (null !== PP && await (0, TP.f)(PP), PP))), XJ, `the low-power requestAdapter didn't settle in ${XJ/1e3} s`);
        return (0, xP.D)(null !== (sP = null === PP || void 0 === PP ? void 0 : PP.info) && void 0 !== sP ? sP : {}, AP)
      } catch (SP) {
        return SP instanceof YP.e
      }
    }

    function jJ(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jP.pageOperatingSystem)();
      if ("webgpu" !== PP.backend) return !1;
      const fP = ZJ(PP, JP, "terrainFetch", "texture", "storage");
      return null !== fP ? fP : null !== PP.adapter && ((0, xP.v)(PP.adapter, RP) || (0, xP.r)(PP.adapter, AP))
    }

    function vJ(PP, JP) {
      if ("webgpu" !== PP.backend) return !1;
      const RP = ZJ(PP, JP, "skyOrder", "early", "last");
      return null !== RP ? RP : null !== PP.adapter && (0, sP.f)(PP.adapter.vendor, PP.adapter.architecture) === BP
    }

    function yJ(PP, JP) {
      if ("webgpu" !== PP.backend) return !1;
      const RP = ZJ(PP, JP, "uploadCopies", "off", "on");
      return null !== RP ? RP : null !== PP.adapter && "powervr_rogue" === (0, sP.f)(PP.adapter.vendor, PP.adapter.architecture)
    }

    function zJ(PP, JP, RP) {
      if ("webgpu" !== PP.backend) return !1;
      const AP = ZJ(PP, JP, "sceneDepth", "off", "on");
      return null !== AP ? AP : null !== PP.adapter && (0, xP.x)(PP.adapter, RP)
    }

    function pJ(PP, JP) {
      return "webgl" === PP.backend ? ZJ(PP, JP, "instancedTerrain", "1", "0") : null
    }

    function xJ(PP, JP) {
      return "webgl" === PP.backend ? ZJ(PP, JP, "lifeformFold", "1", "0") : null
    }

    function LJ(PP, JP) {
      return "webgpu" !== PP.backend || JP && (null === PP.adapter || !(0, pP.G)(PP.adapter))
    }

    function HJ(PP, JP, RP, AP) {
      const fP = new URLSearchParams(JP).get(RP),
        sP = null !== fP && void 0 !== fP ? fP : null === PP ? null : (0, lP.f)(RP);
      return null !== sP && AP(sP) ? (wJ ||= null === fP && "webgpu" === (null === PP || void 0 === PP ? void 0 : PP.backend), sP) : null
    }

    function ZJ(PP, JP, RP, AP, fP) {
      const sP = HJ(PP, JP, RP, (PP => PP === AP || PP === fP));
      return null === sP ? null : sP === AP
    }

    function nJ(PP) {
      return null !== PP && "missing" in PP
    }

    function DJ(PP) {
      return 1 === PP.missing.length && PP.missing[0] === cP
    }

    function TJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !YJ(),
        RP = arguments.length > 2 ? arguments[2] : void 0;
      return JP ? function(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP.e,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const AP = "start_failed" === PP || "pipeline_failed" === PP,
            fP = (0, oP.g)(PP, RP),
            sP = JP.turnOffWebGpuAfterDeviceLoss(AP ? "visible" : (0, pP.n)((0, yP.i)()), AP, fP);
          return wJ && (0, lP.n)("webgpuLoss"), JP.isWebGpuOffAfterLoss() && "webgpu" === AJ(zP.h.getItem(IP.h)) && zP.h.removeItem(IP.h), (0, GP.h)("webgpuloss") && (0, wP.d)((JP => {
            var RP;
            JP.noteWebGpuLoss("wasm", sP ? PP : `${PP}, which storage didn't keep`, null !== (RP = fP.message) && void 0 !== RP ? RP : null)
          })), sP
        } catch {
          return !1
        }
      }(PP, SP.e, RP) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const hJ = "framePacing";

    function aJ(PP, JP) {
      const RP = HJ("webgpu" === (null === JP || void 0 === JP ? void 0 : JP.backend) ? JP : null, PP, hJ, (PP => /^\d{1,9}$/.test(PP)));
      return null === RP ? void 0 : Number(RP)
    }

    function YJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === AJ(new URLSearchParams(PP).get(IP.d))
      } catch {
        return !1
      }
    }

    function iJ(PP) {
      return !!WJ(PP) || PP instanceof Error && !(PP instanceof WebAssembly.RuntimeError) && PP.message.startsWith(`${hP.n.RenderSurfaceUnusable}:`)
    }

    function WJ(PP) {
      const {
        name: JP,
        message: RP
      } = null !== PP && void 0 !== PP ? PP : {};
      return "InvalidStateError" === JP && "string" === typeof RP && RP.startsWith("GPUDevice.")
    }

    function mJ(PP) {
      const JP = PP;
      return "function" === typeof JP.wGP && "function" === typeof JP.vGP ? JP : null
    }

    function OJ(PP) {
      return "function" === typeof PP.Hx ? PP : null
    }
    const rJ = "openRenderer";
    const XJ = 5e3,
      oJ = 15e3;
    async function NJ(PP, JP, RP, AP, fP, sP) {
      const SP = () => (0, YP.k)(function(PP, JP, RP, AP, fP, sP) {
          const SP = (0, iP.g)(PP, JP, (() => PP.Hx(RP, AP, fP, sP.indirectHangs, sP.storagePullBreaks, sP.splitPassBreaks, sP.earlySky, sP.instancedTerrain, sP.cellLight, sP.framesAhead, sP.webGpuRestores, sP.bufferCopiesCrash, sP.khrWarmLinks, sP.heldFrames, sP.lifeformFold, sP.underwaterTwins, sP.khrWarmGate))),
            {
              firstVertex: GP
            } = sP;
          return void 0 === GP ? SP : SP.then((PP => ((0, OP.b)(RP, GP), PP)))
        }(PP, JP, RP, AP, fP, sP), oJ, `${hP.n.RenderSurfaceUnusable}: the renderer didn't open in ${oJ/1e3} s`, FJ),
        GP = new mP(RP);
      try {
        return await SP()
      } catch (lP) {
        if (! function(PP) {
            return PP instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(PP.message)
          }(lP)) throw lP;
        const PP = await GP.waitForRestore();
        if ("restored" !== PP) throw lP.message += "not_restored" === PP ? `; not restored in ${WP/1e3} s` : "; no loss event", lP;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await SP()
      } finally {
        GP.stop()
      }
    }
    async function cJ(PP, JP, RP, AP, fP, sP) {
      if ("function" !== typeof PP.qlP) throw new Error("this core has no set_renderer");
      const SP = await NJ(JP, rJ, RP, fP, AP, sP);
      try {
        PP.qlP(SP)
      } catch (GP) {
        throw FJ(SP), GP
      }
    }

    function FJ(PP) {
      try {
        PP.free()
      } catch {}
    }
  },
  39830: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = {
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
  39733: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => yP,
      h: () => zP,
      k: () => jP,
      l: () => gP
    });
    const AP = 2e3,
      fP = "unavailable";
    let sP = () => Promise.resolve().then((() => RP(2220))),
      SP = null,
      GP = null,
      lP = wP();

    function wP() {
      let PP = () => {};
      return {
        promise: new Promise((JP => {
          PP = () => {
            JP(null)
          }
        })),
        resolve: PP
      }
    }

    function IP() {
      if (null === SP) {
        const PP = sP();
        SP = PP, PP.then((JP => {
          SP === PP && (GP = JP)
        }), (() => {
          SP === PP && (SP = null)
        }))
      }
      return SP
    }

    function gP() {
      IP().catch((() => {}))
    }

    function jP() {
      lP.resolve()
    }

    function vP(PP, JP, RP, AP) {
      if (null === PP) return {
        errorKind: JP,
        fingerprint: fP,
        dedupe: `${JP}|${AP}`
      };
      const {
        fingerprint: sP
      } = PP.clientErrorKey(JP, RP, AP);
      return {
        errorKind: JP,
        fingerprint: sP,
        dedupe: sP
      }
    }

    function yP(PP, JP, RP, AP) {
      return null === GP ? AP ? (gP(), vP(null, PP, JP, RP)) : null : vP(GP, PP, JP, RP)
    }
    async function zP(PP, JP, RP) {
      let fP;
      const sP = new Promise((PP => {
        fP = setTimeout((() => {
          PP(null)
        }), AP)
      }));
      try {
        return vP(await Promise.race([IP(), sP, lP.promise]), PP, JP, RP)
      } catch {
        return vP(null, PP, JP, RP)
      } finally {
        clearTimeout(fP)
      }
    }
  },
  39731: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BUILT_IN_ANIMATIONS_SITE: () => PJ,
      CAMERA_DIRECTOR_SITE: () => SJ,
      CORE_ERRORS_SITE: () => BP,
      EVENT_OVERFLOW_SITE: () => uP,
      FIRST_VIEW_SITE: () => AJ,
      GraphicsLostError: () => fR,
      JOIN_SITE: () => CP,
      LEAVE_SITE: () => MP,
      MAIN_THREAD_SITE: () => fJ,
      MODEL_FEED_SITE: () => UP,
      MODEL_POOL_SITE: () => tP,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => wJ,
      NON_FATAL_REPORTS_PER_SESSION: () => WJ,
      PREVIEW_ANIMATIONS_SITE: () => EP,
      RENDER_RELOAD_SITE: () => VP,
      REQUEST_DEVICE_SITE: () => sJ,
      TEXTURE_NAMES_SITE: () => bP,
      TEXTURE_PACK_FEED_SITE: () => JJ,
      TEXTURE_PACK_SWAP_SITE: () => RJ,
      TurnstilePageError: () => zR,
      WASM_LOAD_SITE: () => QP,
      countRenderLost: () => ER,
      crashError: () => NJ,
      crashReportsSettled: () => CJ,
      deviceLossFields: () => VJ,
      deviceLossWords: () => UR,
      flushCrashReports: () => BJ,
      joinFailureCode: () => pR,
      loadRecoveryCode: () => wR,
      lokiTransport: () => jJ,
      modelFailureCode: () => TR,
      readTrap: () => PR,
      renderLoss: () => VR,
      renderReloadMessage: () => tR,
      reportCameraDirectorFault: () => BR,
      reportCoreErrors: () => tJ,
      reportCrash: () => cJ,
      reportDataLoadFailure: () => fA,
      reportDisconnect: () => nR,
      reportDroppedRequiredLimits: () => gR,
      reportEventOverflow: () => OR,
      reportFirstViewNoTerrain: () => kR,
      reportFirstViewUnshown: () => qR,
      reportLightFault: () => oR,
      reportLoadRecovery: () => IR,
      reportLoadReload: () => vR,
      reportMainStall: () => eR,
      reportMemoryShed: () => cR,
      reportModelFailure: () => hR,
      reportModelPoolFailure: () => aR,
      reportModelsModuleRetry: () => YR,
      reportNoBackendRetry: () => GR,
      reportPageJoinFailure: () => LR,
      reportReconnectGaveUp: () => DR,
      reportRenderRecovery: () => eJ,
      reportRenderReload: () => JA,
      reportReplayFault: () => KR,
      reportStaleBuildReload: () => SA,
      reportStoppedCore: () => RR,
      reportTerrainTextureFailure: () => RA,
      reportTexturePackFeedLoadFailure: () => WR,
      reportTexturePackKeptOut: () => mR,
      reportUnstreamedCoreLoad: () => yR,
      reportUnusedSeat: () => ZR,
      reportWorkerLost: () => rR,
      reportWorkerStartTimeout: () => dR,
      reportWorldgenGaveUp: () => NR,
      reportWorldgenLoadFailure: () => iR,
      reportWorldgenWorkerLost: () => XR,
      resetCrashReports: () => MJ,
      setCrashAdPreload: () => nJ,
      setCrashBackend: () => ZJ,
      setCrashScreen: () => xJ,
      setCrashTransport: () => zJ,
      showCrash: () => JR,
      showJoinFailure: () => xR,
      showUnsupported: () => sR,
      unknownSkyWords: () => UJ,
      unsupportedCrashScreen: () => SR,
      warmCrashCounts: () => kJ
    });
    var AP = RP(779),
      fP = RP(134),
      sP = RP(882),
      SP = RP(1637),
      GP = RP(1556),
      lP = RP(2231),
      wP = RP(940),
      IP = RP(2228),
      gP = RP(5846),
      jP = RP(39733),
      vP = RP(6846),
      yP = RP(39736),
      zP = RP(36888),
      pP = RP(3107),
      xP = RP(36886),
      LP = RP(6006),
      HP = RP(832),
      ZP = RP(825),
      nP = RP(3114),
      DP = RP(8550),
      TP = RP(1205),
      hP = RP(39746),
      aP = RP(39777),
      YP = RP(39781),
      iP = RP(39790),
      WP = RP(39796),
      mP = RP(39714),
      OP = RP(3038),
      rP = RP(3042),
      XP = RP(39820),
      oP = RP(39779),
      NP = RP(39828),
      cP = RP(39837),
      FP = RP(5390),
      kP = RP(39405),
      qP = RP(39675),
      eP = RP(39415),
      dP = RP(39846);
    const KP = "[bloxd-wasm-client]",
      BP = "coreErrors",
      QP = "wasmLoad",
      CP = "join",
      MP = "leave",
      UP = "modelFeed",
      tP = "modelWorkerPool",
      bP = "textureNames",
      VP = "renderReload",
      EP = "previewAnimations",
      uP = "eventOverflow",
      PJ = "builtInAnimations",
      JJ = "texturePackFeed",
      RJ = "texturePackSwap",
      AJ = "firstView",
      fJ = "mainThread",
      sJ = "requestDevice",
      SJ = "cameraDirector",
      GJ = 300,
      lJ = 64,
      wJ = 8;
    let IJ = 0;
    const gJ = new Set,
      jJ = (PP, JP) => {
        const RP = DJ[PP.kind],
          AP = {
            backend: LJ,
            adPreload: HJ
          };
        if (null === RP) return void vJ(PP, JP, AP, null);
        const fP = (0, jP.e)(RP, PP.message, PP.code, PP.fatal);
        null === fP ? KJ("Loki", (async () => {
          vJ(PP, JP, AP, await (0, jP.h)(RP, PP.message, PP.code))
        })) : vJ(PP, JP, AP, fP)
      };

    function vJ(PP, JP, RP, AP) {
      let {
        backend: fP,
        adPreload: sP
      } = RP;
      const {
        kind: SP,
        code: lP,
        site: wP,
        fatal: gP,
        details: jP
      } = PP;
      if (!gP)
        if (null === AP || (0, IP.b)(AP.errorKind) || gJ.has(AP.dedupe)) {
          if (IJ >= wJ) return;
          IJ++
        } else gJ.add(AP.dedupe);
      const vP = {
        ...jP,
        kind: SP,
        code: lP,
        site: wP,
        fatal: String(gP),
        backend: fP
      };
      sP && (vP.adPreload = "true"), null !== AP && (vP.errorKind = AP.errorKind, vP.fingerprint = AP.fingerprint), JP instanceof Error && "string" === typeof JP.stack && (vP.causeStack = JP.stack.slice(0, 2e3)), (0, GP.kz)(NJ(PP, JP), vP)
    }
    let yJ = jJ;

    function zJ(PP) {
      const JP = yJ;
      return yJ = PP, JP
    }
    let pJ = () => {};

    function xJ(PP) {
      const JP = pJ;
      return pJ = PP, JP
    }
    let LJ = "unpicked",
      HJ = !1;

    function ZJ(PP) {
      LJ = PP
    }

    function nJ(PP) {
      HJ = PP
    }
    const DJ = {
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
      TJ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      hJ = new Set(["unstreamedLoad"]),
      aJ = new Set(["linkCensus", "linksReadAfterView"]);

    function YJ(PP) {
      return aJ.has(PP) || hJ.has(PP)
    }
    let iJ = !1;
    const WJ = 20,
      mJ = new Map;
    let OJ = 0,
      rJ = 0;
    const XJ = new Set,
      oJ = new Set;

    function NJ(PP, JP) {
      const RP = Object.assign(new Error(`${PP.code}: ${PP.message}`), {
        name: "WasmClientCrash",
        cause: null !== JP && void 0 !== JP ? JP : void 0
      });
      return JP instanceof Error && JP.stack && (RP.stack = JP.stack), RP
    }

    function cJ(PP) {
      var JP, AP;
      const {
        kind: fP,
        code: sP,
        site: SP,
        fatal: GP,
        message: wP,
        error: IP
      } = PP, gP = !1 !== PP.toTransport && !hJ.has(fP), jP = !GP && gP && !aJ.has(fP), vP = {
        kind: fP,
        code: sP,
        site: SP,
        fatal: GP,
        message: wP,
        details: null !== (JP = PP.details) && void 0 !== JP ? JP : {}
      }, yP = `${sP}@${SP}${void 0===PP.instance?"":`#${PP.instance}`}${GP?"!":""}`, zP = (null !== (AP = mJ.get(yP)) && void 0 !== AP ? AP : 0) + 1;
      if (mJ.set(yP, zP), 1 === zP && (YJ(fP) || dJ((() => {
          const JP = PP.countAs;
          void 0 === JP || XJ.has(JP.errorKind) ? (0, lP.k)(fP, sP, wP) : (0, lP.j)(JP.errorKind, JP.code, `${JP.error.name}: ${JP.error.message}`)
        }))), void 0 !== PP.countAs && 1 === zP && qJ(PP.countAs), zP > 1 ? 0 === (zP & zP - 1) && dJ((() => {
          console.warn(`${KP} ${sP} at ${SP} reported ${zP} times`)
        })) : jP && OJ >= WJ ? dJ((() => {
          console.warn(`${KP} ${fP} ${sP} at ${SP}: ${wP} (not sent: the session's ${WJ} went)`, vP.details, null !== IP && void 0 !== IP ? IP : "")
        })) : (jP && OJ++, function(PP, JP, AP, fP) {
          var sP, SP;
          const {
            kind: GP,
            code: wP,
            site: IP,
            fatal: gP,
            message: jP,
            details: vP
          } = PP;
          dJ((() => {
            (gP ? console.error : console.warn)(`${KP} ${GP} ${wP} at ${IP}: ${jP}`, vP, null !== JP && void 0 !== JP ? JP : "")
          }));
          const yP = TJ[GP],
            zP = null !== (sP = null !== (SP = DJ[GP]) && void 0 !== SP ? SP : yP) && void 0 !== sP ? sP : null;
          fP || null === zP || FJ((async () => {
            const {
              reportCappedWasmFailure: JP,
              reportUncappedWasmFailure: AP,
              reportWasmFailure: fP
            } = await RP.e(239).then((() => RP(36878))), sP = aJ.has(GP) ? AP : void 0 === yP ? fP : JP, SP = function(PP) {
              let {
                kind: JP,
                site: RP,
                fatal: AP,
                details: fP
              } = PP;
              if ("crash" !== JP) return;
              return {
                ...fP,
                site: RP,
                fatal: String(AP)
              }
            }(PP), IP = () => {
              void 0 === SP ? sP(zP, jP, wP) : sP(zP, jP, wP, SP)
            };
            YJ(GP) ? (0, lP.d)(IP) : IP()
          }));
          AP && dJ((() => {
            yJ(PP, JP)
          }))
        }(vP, IP, gP, void 0 !== PP.countAs)), GP) {
        var pP;
        const JP = null !== (pP = PP.screen) && void 0 !== pP ? pP : {
          text: (0, cP.g)(vP, !0),
          reload: !0,
          stillBlocked: null
        };
        dJ((() => {
          pJ(JP)
        }))
      }
      return vP
    }

    function FJ(PP) {
      KJ("counts", (async () => {
        const {
          peekVisitSessionId: JP
        } = await Promise.resolve().then((() => RP(1070)));
        null !== JP() && (await PP(), iJ = !0)
      }))
    }

    function kJ() {
      Promise.all([Promise.resolve().then((() => RP(1070))), RP.e(239).then((() => RP(36878)))]).catch((PP => {
        console.warn(`${KP} the counts' modules didn't load ahead`, PP)
      }))
    }

    function qJ(PP) {
      XJ.has(PP.errorKind) || (XJ.add(PP.errorKind), FJ((async () => {
        const {
          reportClientError: JP
        } = await Promise.resolve().then((() => RP(2216)));
        JP(PP.errorKind, PP.error, PP.code, !0, void 0, PP.fields)
      })))
    }

    function eJ(PP, JP) {
      KJ("render_lost", (async () => {
        const [{
          reportClientError: AP
        }, {
          CAPPED_COUNTS_VISIT_CAP: fP
        }] = await Promise.all([Promise.resolve().then((() => RP(2216))), RP.e(239).then((() => RP(36878)))]);
        AP("render_lost", JP, PP, !0, fP)
      }))
    }

    function dJ(PP) {
      try {
        PP()
      } catch (JP) {
        try {
          console.warn(`${KP} could not send a report`, JP)
        } catch {}
      }
    }

    function KJ(PP, JP) {
      try {
        const RP = JP().catch((JP => {
          console.warn(`${KP} could not send the report to ${PP}`, JP)
        })).finally((() => {
          oJ.delete(RP)
        }));
        oJ.add(RP)
      } catch (RP) {
        console.warn(`${KP} could not send the report to ${PP}`, RP)
      }
    }
    async function BJ(PP) {
      let JP;
      (0, jP.k)();
      const RP = new Promise((RP => {
        JP = setTimeout(RP, PP)
      }));
      await Promise.race([QJ(), RP]), clearTimeout(JP)
    }
    async function QJ() {
      if (await Promise.allSettled([...oJ]), iJ) try {
        const {
          flushClientAnalyticsEvents: PP
        } = await Promise.resolve().then((() => RP(1835)));
        await PP()
      } catch (PP) {
        console.warn(`${KP} could not send the counts`, PP)
      }
    }
    async function CJ() {
      for (; oJ.size > 0;) await Promise.allSettled([...oJ])
    }

    function MJ() {
      mJ.clear(), OJ = 0, iJ = !1, IJ = 0, gJ.clear(), rJ = 0, XJ.clear(), (0, yP.v)()
    }

    function UJ(PP) {
      const JP = "object" === typeof PP && null !== PP ? PP.type : PP;
      return "string" !== typeof JP ? "sky not named" : `sky ${JSON.stringify(Array.from(JP).slice(0,lJ).join(""))}`
    }

    function tJ(PP, JP, RP, AP) {
      rJ += JP;
      for (const {
          code: GP,
          detail: lP
        }
        of PP) {
        var fP, sP, SP;
        const PP = (0, vP.be)(GP),
          JP = (0, yP.g)(GP, lP),
          wP = (0, yP.l)(GP, lP),
          IP = JP ? "CORE-RenderLinkPending" : null !== wP ? (0, yP.k)(wP) : `CORE-${PP}`,
          gP = (0, yP.e)(GP, lP),
          jP = null === AP || void 0 === AP ? void 0 : AP(GP, lP),
          pP = void 0 !== (null === gP || void 0 === gP ? void 0 : gP.gpuDetails),
          xP = pP ? null === (fP = (0, ZP.x)()) || void 0 === fP ? void 0 : fP.renderer : void 0,
          LP = pP ? ` ${(0,yP.p)()}` : "",
          HP = Array.from([xP && `gpu ${(0,zP.e)(xP)}`, jP].filter(Boolean).join("; ")).slice(0, GJ).join(""),
          nP = `core error ${PP}${null!==(sP=null===gP||void 0===gP?void 0:gP.words)&&void 0!==sP?sP:""}${LP}${HP?`: ${HP}`:""}`,
          DP = {
            errorCode: String(GP),
            detail: String(lP),
            droppedBefore: String(rJ),
            wasmBuild: RP.wasm,
            clientVersion: RP.client,
            ...null === gP || void 0 === gP ? void 0 : gP.gpuDetails,
            ...VJ(GP, lP)
          };
        (0, yP.j)(GP, lP) ? dJ((() => {
          console.info(`${KP} coreError ${IP}: ${nP} (not sent: a session's underwater twins note, no failure)`, DP)
        })): null !== gP && (0, yP.t)(gP) ? dJ((() => {
          console.warn(`${KP} coreError ${IP}: ${nP} (not sent: the session's render warnings of its kind went)`, DP)
        })) : bJ(GP) ? dJ((() => {
          console.warn(`${KP} coreError ${IP}: ${nP} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, DP)
        })) : cJ({
          kind: JP || "recovered" === wP ? "recovered" : uJ(GP, lP),
          code: IP,
          site: BP,
          fatal: !1,
          message: nP,
          details: DP,
          instance: null !== (SP = null === gP || void 0 === gP ? void 0 : gP.instance) && void 0 !== SP ? SP : EJ(GP, lP)
        })
      }
    }

    function bJ(PP) {
      if (PP !== vP.B.AudioUnknownSound && PP !== vP.B.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: JP,
        lobbyName: RP
      } = (0, SP.c)();
      return null !== JP && (!!(0, AP.o)(JP) || PP === vP.B.AudioUnknownSound && (0, fP.g)(JP, RP))
    }

    function VJ(PP, JP) {
      if (PP !== vP.B.RenderDeviceLost) return;
      const RP = JP >>> vP.L.LINKS_IN_FLIGHT_SHIFT & vP.L.LINKS_IN_FLIGHT_MAX,
        AP = JP >>> vP.L.OLDEST_LINK_SHIFT & vP.L.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(RP),
        oldestLinkMs: String(AP * vP.L.OLDEST_LINK_UNIT_MS)
      }
    }

    function EJ(PP, JP) {
      return PP === vP.B.RenderDeviceLost && 0 !== (JP & vP.L.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function uJ(PP, JP) {
      return PP === vP.B.JobsHeapGaveUp ? "meshHeap" : (0, yP.i)(PP, JP) ? "linksReadAfterView" : (0, yP.f)(PP, JP) ? "linkCensus" : "coreError"
    }

    function PR(PP) {
      return (0, kP.k)(PP instanceof qP.d ? PP.trap : PP, OP.H, OP.fb)
    }

    function JR(PP, JP, RP) {
      return AR(PP, JP, RP, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function RR(PP, JP, RP) {
      return AR(PP, JP, RP, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function AR(PP, JP, RP, AP, fP) {
      let {
        memoryDetails: sP = {},
        memoryStep: SP
      } = AP;
      const {
        code: GP,
        details: lP,
        message: wP
      } = (0, hP.O)(PP, JP), IP = [];
      Object.assign(lP, (0, eP.e)(PP.error)), null !== RP && (lP.trapKind = RP.kind, null !== RP.panic && (lP.panic = (0, kP.i)(RP.panic)), RP.refusedBytes > 0 && (lP.refusedAllocation = String(RP.refusedBytes)), IP.push((0, kP.o)(RP.kind, RP.refusedBytes))), void 0 !== SP && IP.push(`memory=${SP}`);
      const gP = PP.error instanceof fR;
      return cJ({
        kind: "crash",
        code: GP,
        site: PP.site,
        fatal: fP,
        message: [...IP, wP].join("; "),
        details: {
          ...lP,
          ...sP,
          ...void 0 === SP ? {} : {
            memoryStep: SP
          }
        },
        error: PP.error,
        screen: gP ? SR("graphicsLost") : void 0
      })
    }
    class fR extends Error {}

    function sR(PP, JP, RP) {
      return cJ({
        kind: "unsupported",
        code: JP,
        site: QP,
        fatal: !0,
        message: RP,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: PP,
          status: JP
        },
        screen: SR(PP)
      })
    }

    function SR(PP) {
      const JP = (0, sP.D)(HP.siteUsed),
        RP = (0, cP.u)(PP, JP),
        AP = "noContext" === PP || "graphicsLost" === PP ? (0, cP.p)(PP, JP) : null;
      return {
        text: RP,
        reload: "general:tryAgain" === RP.confirm,
        stillBlocked: AP
      }
    }

    function GR(PP, JP, RP) {
      return cJ({
        kind: "recovered",
        code: "reprobed" === PP ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: QP,
        fatal: !1,
        message: RP,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: JP,
          step: PP
        }
      })
    }
    const lR = 9;

    function wR(PP) {
      const JP = "recovered" === PP.outcome ? "recovered" : "gave_up",
        RP = "load" === PP.step ? `wasm_load_${JP}${PP.oom?"_oom":""}` : `no_context_${JP}`;
      return "recovered" === PP.outcome ? `${RP}_t${Math.min(PP.tries,lR)}` : "load" === PP.step ? `${RP}_${PP.stage}` : RP
    }

    function IR(PP) {
      const {
        step: JP,
        outcome: RP,
        tries: AP,
        detail: fP,
        details: sP = {}
      } = PP, SP = "load" === PP.step ? {
        stage: PP.stage,
        ...PP.oom ? {
          oom: "true"
        } : {}
      } : {};
      return cJ({
        kind: "recovered",
        code: wR(PP),
        site: QP,
        fatal: !1,
        message: fP,
        details: {
          ...sP,
          step: JP,
          outcome: RP,
          tries: String(AP),
          ...SP
        }
      })
    }

    function gR(PP) {
      return cJ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: sJ,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: PP.join(",")
        }
      })
    }
    const jR = "reload=wasm";

    function vR(PP, JP, RP) {
      return cJ({
        kind: "unsupported",
        code: JP,
        site: QP,
        fatal: !1,
        message: [jR, RP].join("; "),
        details: {
          cause: PP,
          status: JP,
          fallback: "wasmReload"
        }
      })
    }

    function yR() {
      const {
        code: PP,
        message: JP
      } = FP.e;
      return cJ({
        kind: "unstreamedLoad",
        code: PP,
        site: QP,
        fatal: !1,
        message: JP
      })
    }
    class zR extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function pR(PP) {
      return PP instanceof iP.m ? 0 === PP.code ? "JOIN-matchmake" : `JOIN-${PP.code}` : PP instanceof iP.d ? 0 === PP.code ? `JOIN-${PP.stage}` : `JOIN-${PP.stage}-${PP.code}` : PP instanceof YP.b ? "JOIN-gameCode" : PP instanceof zR ? "JOIN-turnstilePage" : PP instanceof iP.u ? "JOIN-trafficCheck" : PP instanceof DP.e ? "JOIN-timeout" : "JOIN-network"
    }

    function xR(PP, JP) {
      const RP = (0, eP.j)(PP),
        AP = {
          wasmBuild: JP.wasm,
          clientVersion: JP.client
        },
        fP = PP instanceof zR ? {
          text: (0, cP.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        sP = (0, WP.f)(PP),
        SP = "expected" !== sP;
      return cJ({
        kind: "join",
        code: pR(PP),
        site: CP,
        fatal: !0,
        message: RP,
        details: AP,
        error: PP,
        screen: fP,
        toTransport: SP,
        instance: sP
      })
    }

    function LR(PP, JP, RP) {
      var AP;
      const fP = (0, WP.f)(PP),
        sP = {
          cause: (PP instanceof iP.d || PP instanceof iP.m) && null !== (AP = PP.serverText) && void 0 !== AP ? AP : "",
          sinceJoinStart: (0, nP.d)(RP.sinceJoinStartMs),
          game: RP.game,
          ...(0, nP.k)(),
          wasmBuild: JP.wasm,
          clientVersion: JP.client
        };
      return cJ({
        kind: "pageJoin",
        code: pR(PP),
        site: CP,
        fatal: !1,
        message: (0, eP.j)(PP),
        details: sP,
        error: PP,
        toTransport: "unrecognised" === fP,
        instance: fP
      })
    }
    const HR = {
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

    function ZR(PP, JP) {
      let {
        unused: RP,
        answered: AP,
        jB: fP
      } = PP;
      const {
        code: sP,
        message: SP
      } = HR[RP], GP = {
        unused: RP,
        answered: String(AP),
        jB: String(fP),
        wasmBuild: JP.wasm,
        clientVersion: JP.client
      };
      return cJ({
        kind: "seat",
        code: sP,
        site: CP,
        fatal: !1,
        message: SP,
        details: GP
      })
    }

    function nR(PP, JP, RP) {
      var AP;
      let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (AP = PP.name) && void 0 !== AP ? AP : String(PP.code);
      const sP = {
          closeCode: String(PP.code),
          recognised: String(null !== PP.name),
          closeReason: RP.closeReason,
          sinceJoined: (0, nP.d)(RP.sinceJoinedMs),
          game: RP.game,
          ...(0, nP.k)(),
          wasmBuild: JP.wasm,
          clientVersion: JP.client
        },
        SP = null === PP.name && !(0, nP.f)(PP.code);
      return cJ({
        kind: "disconnect",
        code: fP,
        site: MP,
        fatal: !1,
        message: "Left room",
        details: sP,
        toTransport: SP
      })
    }

    function DR(PP, JP) {
      const RP = {
        ...(0, pP.p)(PP),
        wasmBuild: JP.wasm,
        clientVersion: JP.client
      };
      return cJ({
        kind: "disconnect",
        code: `reconnect-${PP.reason}`,
        site: CP,
        fatal: !1,
        message: "Reconnect failed",
        details: RP
      })
    }

    function TR(PP) {
      return PP.error instanceof rP.e ? `MODEL-${PP.error.status}` : PP.error instanceof XP.m ? "MODEL-ring" : "MODEL-network"
    }

    function hR(PP, JP) {
      const RP = TR(PP),
        AP = `model file ${PP.file} ${PP.startup?"(startup) ":""}could not load`,
        fP = {
          file: String(PP.file),
          url: PP.url,
          wasmBuild: JP.wasm,
          clientVersion: JP.client
        };
      return cJ({
        kind: PP.startup ? "model" : "modelLate",
        code: RP,
        site: UP,
        fatal: PP.startup,
        message: AP,
        details: fP,
        error: PP.error
      })
    }

    function aR(PP, JP) {
      const RP = {
        wasmBuild: JP.wasm,
        clientVersion: JP.client
      };
      return cJ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: tP,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: RP,
        error: PP
      })
    }

    function YR(PP, JP, RP) {
      const AP = {
        delayMs: String(JP),
        wasmBuild: RP.wasm,
        clientVersion: RP.client
      };
      PP instanceof rP.e && (AP.status = String(PP.status));
      return cJ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: tP,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: AP,
        error: PP
      })
    }

    function iR(PP, JP) {
      const RP = {
        wasmBuild: JP.wasm,
        clientVersion: JP.client
      };
      return cJ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: hP.I,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: RP,
        error: PP
      })
    }

    function WR(PP, JP) {
      const RP = {
        wasmBuild: JP.wasm,
        clientVersion: JP.client
      };
      return cJ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: JJ,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: RP,
        error: PP
      })
    }

    function mR(PP, JP, RP, AP) {
      const fP = {
        wasmBuild: AP.wasm,
        clientVersion: AP.client
      };
      return cJ({
        kind: "texturePackKeptOut",
        code: (0, gP.g)("wasm", PP, JP),
        site: RJ,
        fatal: !1,
        message: JP.detail,
        details: fP,
        error: RP
      })
    }

    function OR(PP, JP) {
      const {
        frames: RP,
        acks: AP,
        mask: fP,
        outcome: sP
      } = PP, SP = {
        frames: String(RP),
        acks: String(AP),
        mask: String(fP),
        outcome: null !== sP && void 0 !== sP ? sP : "resynced",
        wasmBuild: JP.wasm,
        clientVersion: JP.client
      };
      return cJ({
        kind: "recovered",
        code: "rejoined" === sP ? "CORE-eventOverflowRejoin" : "failed" === sP ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: uP,
        fatal: !1,
        message: `the event buffer refused records in ${RP} frames`,
        details: SP
      })
    }

    function rR(PP, JP, RP) {
      return cJ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: PP,
        fatal: !1,
        message: `a ${PP} worker was lost`,
        details: {
          reason: JP,
          wasmBuild: RP.wasm,
          clientVersion: RP.client
        }
      })
    }

    function XR(PP, JP, RP, AP) {
      const fP = {
          reason: PP,
          pageBuild: AP.build,
          pageAgeMin: String(Math.floor(AP.ageMs / 6e4)),
          wasmBuild: RP.wasm,
          clientVersion: RP.client
        },
        sP = JP ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return cJ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: hP.I,
        fatal: !1,
        message: sP,
        details: fP
      })
    }

    function oR(PP, JP, RP) {
      const AP = {
        wasmBuild: RP.wasm,
        clientVersion: RP.client
      };
      return cJ({
        kind: "recovered",
        code: PP,
        site: hP.w,
        fatal: !1,
        message: JP,
        details: AP
      })
    }

    function NR(PP, JP) {
      const RP = {
        lastReason: PP,
        wasmBuild: JP.wasm,
        clientVersion: JP.client
      };
      return cJ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: hP.I,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: RP
      })
    }

    function cR(PP, JP, RP) {
      return cJ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: hP.s,
        fatal: !1,
        message: `${(0,mP.A)(PP)}: the session shed load`,
        details: {
          cause: PP,
          ...JP,
          wasmBuild: RP.wasm,
          clientVersion: RP.client
        }
      })
    }

    function FR(PP, JP, RP, AP) {
      var fP, sP;
      return {
        game: PP,
        cause: JP,
        census: null === RP ? "none" : JSON.stringify(RP),
        gpu: null !== (fP = null === (sP = (0, ZP.x)()) || void 0 === sP ? void 0 : sP.renderer) && void 0 !== fP ? fP : "",
        browser: (0, yP.p)(),
        wasmBuild: AP.wasm,
        clientVersion: AP.client
      }
    }

    function kR(PP, JP, RP, AP) {
      const fP = (0, yP.r)(),
        sP = {
          ...FR(PP, JP, RP, AP),
          renderWarned: String(fP)
        },
        SP = `first view drew no whole terrain in ${oP.g/1e3} s, ${JP}${fP?", render warned":""}`;
      return cJ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: AJ,
        fatal: !1,
        message: SP,
        details: sP
      })
    }

    function qR(PP, JP, RP, AP, fP) {
      const sP = {
          ...FR(PP, RP.cause, AP, fP),
          waitedMs: String(Math.round(JP.waitedMs)),
          visibleMs: String(Math.round(JP.visibleMs)),
          drawnMs: String(Math.round(JP.drawnMs)),
          frames: String(JP.frames),
          renderPending: String(RP.renderPending),
          viewWait: null === RP.wait ? "none" : RP.wait.slice(0, 6).join(",")
        },
        SP = (0, aP.i)(JP, RP);
      return cJ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: AJ,
        fatal: !1,
        message: SP,
        details: sP
      })
    }

    function eR(PP, JP, RP, AP, fP) {
      const sP = (0, xP.g)(),
        SP = (0, xP.e)(PP, JP, RP, AP, sP),
        GP = {
          gpuModel: sP,
          wasmBuild: fP.wasm,
          clientVersion: fP.client
        };
      return cJ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: fJ,
        fatal: !1,
        message: SP,
        details: GP
      })
    }

    function dR(PP, JP, RP) {
      return cJ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: PP,
        fatal: !1,
        message: `a ${PP} worker did not start`,
        details: {
          waitedMs: String(Math.round(JP)),
          wasmBuild: RP.wasm,
          clientVersion: RP.client
        }
      })
    }

    function KR(PP, JP, RP) {
      return cJ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: PP,
        fatal: !1,
        message: `the replay's ${PP} failed`,
        details: {
          wasmBuild: RP.wasm,
          clientVersion: RP.client
        },
        error: JP
      })
    }

    function BR(PP, JP) {
      const RP = {
          wasmBuild: JP.wasm,
          clientVersion: JP.client
        },
        AP = PP instanceof Error ? PP.message : String(PP);
      return cJ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: SJ,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: RP,
        instance: AP,
        error: PP
      })
    }
    const QR = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function CR(PP) {
      if (0 === PP) return "none";
      const JP = [60, 600, 3600].find((JP => PP < JP));
      return void 0 === JP ? "ge3600" : `lt${JP}`
    }

    function MR(PP, JP) {
      return null === PP ? "unbound" : (0, LP.g)(JP - PP)
    }

    function UR(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (PP & vP.L.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (PP & vP.L.LINKS_RUNNING) ? "links running" : "", `frames ${(0,zP.e)(CR(PP&vP.L.FRAMES))}`, `up ${(0,zP.e)(MR(JP,RP))}`].filter(Boolean).join(", ")
    }

    function tR(PP, JP, RP) {
      const AP = "lost" === JP && void 0 !== RP ? ` (${RP})` : "";
      return `the ${PP} ${QR[JP]}${AP}`
    }
    const bR = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function VR(PP, JP, RP, AP) {
      var fP;
      let {
        restoreLost: sP = !1,
        adapterRemembered: SP = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, GP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const lP = null === RP || void 0 === RP ? void 0 : RP.message,
        wP = "pipeline_failed" === JP ? JP : RP instanceof TP.e ? "timeout" : (0, LP.l)("frames_refused" === JP, "string" === typeof lP ? lP : ""),
        IP = null === AP.boundAtMs ? "unbound" : `up${(0,LP.f)(GP-AP.boundAtMs)}`,
        gP = null === AP.adapter ? "no adapter" : (0, LP.k)(AP.adapter),
        jP = `${!0===AP.indirectHangs?" ih":""}${!0===AP.restoresSkipped?" nr":""}${sP?" rl":""}${SP?" ar":""}`,
        vP = `${wP} ${(0,TP.i)()?"hidden":"visible"} ${IP}${jP} ${gP}`;
      if ("webgpu" !== PP || "lost" !== JP && "frames_refused" !== JP) return {
        detail: vP,
        count: void 0
      };
      return {
        detail: vP,
        count: {
          errorKind: "render_lost",
          error: new Error(vP),
          code: (0, LP.q)(wP, null !== (fP = AP.boundAtMs) && void 0 !== fP ? fP : GP, GP).code,
          fields: {
            renderBackend: dP.d.webgpu
          }
        }
      }
    }

    function ER(PP, JP, RP) {
      const {
        count: AP
      } = VR("webgpu", PP, JP, RP);
      void 0 !== AP && qJ(AP)
    }
    const uR = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function PA(PP) {
      var JP;
      return null !== (JP = PP instanceof Error ? PP.reason : void 0) && void 0 !== JP ? JP : ""
    }

    function JA(PP, JP, AP) {
      var fP, sP, SP, GP, lP;
      let {
        from: IP,
        cause: gP = "lost",
        restoreLost: jP = !1,
        adapterRemembered: vP = !1,
        error: pP,
        context: xP = bR,
        session: ZP = uR
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, nP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: DP,
        count: TP
      } = VR(PP, gP, pP, xP, {
        restoreLost: jP,
        adapterRemembered: vP
      }, nP), hP = {
        reloadFrom: null !== IP && void 0 !== IP ? IP : "",
        losses: String(JP),
        cause: gP,
        detail: DP,
        vendor: null !== (fP = null === (sP = xP.adapter) || void 0 === sP ? void 0 : sP.vendor) && void 0 !== fP ? fP : "",
        architecture: null !== (SP = null === (GP = xP.adapter) || void 0 === GP ? void 0 : GP.architecture) && void 0 !== SP ? SP : "",
        indirectHangs: String(xP.indirectHangs),
        restoresSkipped: String(xP.restoresSkipped),
        restoreLost: String(jP),
        adapterRemembered: String(vP),
        lossReason: PA(pP),
        samples: String(ZP.samples),
        sunShadows: String(ZP.sunShadows),
        renderDistance: String(ZP.renderDistance),
        gpuFamily: null !== (lP = (0, wP.c)()) && void 0 !== lP ? lP : "",
        browser: (0, yP.p)(),
        siteUsed: HP.siteUsed,
        wasmBuild: AP.wasm,
        clientVersion: AP.client
      }, aP = "webgpu" !== PP && void 0 !== IP ? function(PP, JP, RP, AP) {
        return `: ${PP}, ${JP?"restore lost":"not restored"}, up ${(0,zP.e)(MR(RP,AP))}`
      }(IP, jP, xP.boundAtMs, nP) : "", YP = `${tR(PP,gP)}${aP}`, iP = cJ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: VP,
        fatal: !1,
        message: YP,
        details: hP,
        error: pP,
        countAs: TP
      });
      return KJ("ga", (async () => {
        const {
          logError: JP
        } = await Promise.resolve().then((() => RP(5129))), AP = `${LP.e["webgpu"===PP?"WebGPU":"WebGL2"]}\n Error: ${DP}`;
        JP("warning", AP), JP("error", AP)
      })), iP
    }

    function RA(PP, JP) {
      var RP, AP;
      const fP = null === PP.name ? "TEXTURE-sources" : null === PP.url ? "TEXTURE-nourl" : PP.error instanceof NP.e ? `TEXTURE-${PP.error.status}` : "TEXTURE-network",
        sP = null === PP.name ? "terrain textures could not load" : `terrain texture ${PP.name} could not load`,
        SP = {
          texture: null !== (RP = PP.name) && void 0 !== RP ? RP : "",
          url: null !== (AP = PP.url) && void 0 !== AP ? AP : "",
          wasmBuild: JP.wasm,
          clientVersion: JP.client
        };
      return cJ({
        kind: "terrainTexture",
        code: fP,
        site: hP.H,
        fatal: !1,
        message: sP,
        details: SP,
        error: PP.error
      })
    }
    const AA = {
      previewAnimations: {
        site: EP,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: PJ,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function fA(PP, JP, RP, AP) {
      const {
        site: fP,
        prefix: sP,
        name: SP
      } = AA[PP], {
        stage: GP,
        error: lP
      } = RP;
      return cJ({
        kind: PP,
        code: "decode" === GP ? null === lP ? `${sP}-decode` : `${sP}-trap` : lP instanceof rP.e ? `${sP}-${lP.status}` : `${sP}-network`,
        site: fP,
        fatal: !1,
        message: "decode" === GP ? `${SP} did not decode` : `${SP} could not load`,
        details: {
          url: JP,
          wasmBuild: AP.wasm,
          clientVersion: AP.client
        },
        error: lP
      })
    }
    const sA = "staleBuild";

    function SA(PP, JP, RP) {
      const AP = {
          failedSite: PP.site,
          url: PP.url,
          from: PP.from,
          sameBuild: String(PP.from === JP),
          reloadMs: String(Math.max(0, Date.now() - PP.at)),
          wasmBuild: RP.wasm,
          clientVersion: RP.client
        },
        fP = `reloaded into a newer build after ${PP.site} failed to load: ${PP.error}`;
      return cJ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: sA,
        fatal: !1,
        message: fP,
        details: AP
      })
    }
  },
  39779: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => fP,
      h: () => SP,
      j: () => lP
    });
    var AP = RP(6854);
    const fP = 3e4,
      sP = 900;

    function SP(PP, JP) {
      const RP = null === PP ? 0 : JP - PP;
      return RP <= sP ? RP : 0
    }
    class GP {
      constructor(PP) {
        this.xg = PP, this.waitedMs = 0, this.lastMs = null
      }
      frame(PP, JP) {
        return !!JP || (this.waitedMs += SP(this.lastMs, PP), this.lastMs = PP, !(this.waitedMs < fP) && (this.xg(), !0))
      }
    }

    function lP(PP, JP) {
      return 0 === (PP & AP.X.ChunkRequested) ? "no_chunk_request" : 0 === (PP & AP.X.ChunkStored) ? "chunk_not_stored" : 0 === (PP & AP.X.MeshLanded) ? "not_meshed" : null === JP ? "no_frame_drawn" : 0 === JP.terrainParts ? "no_terrain_parts" : JP.terrainCompiling > 0 ? "terrain_compiling" : JP.terrainOpaque + JP.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39777: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => SP,
      i: () => IP
    });
    var AP = RP(886),
      fP = RP(39779);
    const sP = ["view", "startup", "skipped"];

    function SP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
      return 0 === PP.clientWidth || 0 === PP.clientHeight || 0 === JP.width || 0 === JP.height
    }

    function GP(PP) {
      if (null === PP) return "none";
      const [JP, RP, AP, fP] = PP, sP = [
        ["link", JP],
        ["terrain", RP],
        ["held", AP],
        ["other", fP]
      ];
      let SP = "none",
        GP = 0;
      for (const [lP, wP] of sP) wP > GP && (SP = lP, GP = wP);
      return SP
    }
    class lP {
      constructor(PP) {
        this.gap = PP, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(PP, JP) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = PP, JP || this.pageShown(PP))
      }
      pageShown(PP) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = PP, this.gap.restart(PP))
      }
      animationFrame(PP, JP, RP) {
        !this.open || null === this.visibleFromMs || PP <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === JP ? this.gap.paced() : "skipped" === JP ? this.undrawn.skipped++ : "none" === JP && this.undrawn[RP ? "startup" : "view"]++)
      }
      frame(PP) {
        this.open && (this.drawnMs += (0, fP.h)(this.lastFrameMs, PP), this.lastFrameMs = PP, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(PP, JP) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const RP = null === this.visibleFromMs ? null : this.gap.words(!1, JP);
        return this.gap.stop(), {
          end: PP,
          waitedMs: Math.max(JP - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(JP - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: RP
        }
      }
    }

    function wP(PP) {
      return PP < 5e3 ? "brief" : PP < 15e3 ? "short" : PP < 6e4 ? "long" : "very_long"
    }

    function IP(PP, JP) {
      var RP, fP;
      const SP = [...null === PP.page ? [] : PP.page.split(" "), ...sP.filter((JP => PP.undrawn[JP] > 0)).map((PP => `undrawn:${PP}`)), ...JP.canvasEmpty ? ["canvas:empty"] : []],
        lP = [
          ["", `first view unshown, ${JP.cause}, ended ${PP.end}`],
          [", ", 0 === PP.visibleMs ? "visible none" : `visible ${wP(PP.visibleMs)}`],
          [", ", 0 === PP.frames ? "no frames" : `drew ${wP(PP.drawnMs)}`], ...SP.map(((PP, JP) => [0 === JP ? ", " : " ", PP])), [", ", `waited ${wP(PP.waitedMs)}`],
          [", ", JP.bound ? "bound" : "unbound"], ...JP.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", JP.startupLoaded ? "startup in" : "startup out"],
          [", ", JP.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${GP(JP.wait)}${(null!==(RP=null===(fP=JP.wait)||void 0===fP?void 0:fP[4])&&void 0!==RP?RP:0)>0?" gapped":""}`]
        ];
      let IP = "";
      for (const [sP, GP] of lP) {
        const PP = IP + sP + GP;
        if (PP.length > AP.bb) break;
        IP = PP
      }
      return IP
    }
  },
  39781: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      f: () => xP,
      h: () => zP,
      i: () => pP,
      j: () => jP,
      m: () => vP,
      q: () => IP,
      t: () => gP,
      x: () => yP
    });
    class AP extends Error {
      constructor(PP) {
        super(`the join's code did not load: ${PP instanceof Error?PP.message:String(PP)}`, {
          cause: PP
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === PP || void 0 === PP ? void 0 : PP.request
      }
    }
    let fP = null,
      sP = null,
      SP = null;
    const GP = [];
    let lP = null;

    function wP(PP, JP) {
      try {
        PP(JP)
      } catch (RP) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", RP)
      }
    }

    function IP() {
      return lP
    }

    function gP(PP) {
      GP.push(PP), null !== lP && wP(PP, lP)
    }

    function jP(PP) {
      return fP ??= Promise.all([RP.e(94), RP.e(127), RP.e(97), RP.e(181), RP.e(101), RP.e(246), RP.e(286), RP.e(125), RP.e(274), RP.e(105), RP.e(146), RP.e(342), RP.e(270), RP.e(343), RP.e(104), RP.e(245), RP.e(55), RP.e(188), RP.e(118), RP.e(231), RP.e(147), RP.e(344), RP.e(78)]).then((() => RP(46398))).then((JP => {
        JP.loadAudio(PP), lP = JP;
        for (const PP of GP) wP(PP, JP);
        return JP
      })).catch((PP => {
        throw fP = null, PP
      })), fP
    }
    async function vP(PP, JP) {
      try {
        const RP = await jP(PP);
        await RP.loadClientGame(JP)
      } catch (RP) {
        throw new AP(RP)
      }
    }

    function yP(PP, JP) {
      sP = {
        running: PP,
        shell: JP
      }
    }

    function zP() {
      return SP
    }
    async function pP(PP) {
      const JP = sP;
      if ((null === JP || void 0 === JP ? void 0 : JP.running) !== PP) throw new Error("the core's session has ended");
      const RP = await jP(JP.shell.audio).catch((PP => {
        throw new AP(PP)
      }));
      if (null !== SP) return SP;
      if (sP !== JP || PP.isStopped) throw new Error("the core stopped while the game code loaded");
      if (SP = RP.startGameHost(PP, JP.shell), null === SP) throw new Error("the core's shared tables didn't read, so the game can't start");
      return SP
    }

    function xP() {
      null !== SP && (null !== lP ? lP.endGameHost(SP) : SP.closeGame()), SP = null, sP = null
    }
  },
  39668: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP
    });
    const AP = {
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
  39790: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      e: () => sP,
      f: () => SP,
      j: () => fP,
      m: () => vP,
      o: () => IP,
      q: () => lP,
      s: () => jP,
      u: () => gP,
      v: () => GP
    });
    var AP = RP(2265);
    const fP = new Uint8Array([12]),
      sP = 2e3,
      SP = 257;

    function GP(PP) {
      const JP = new Uint8Array(4);
      return new DataView(JP.buffer).setUint32(0, PP, !0), JP
    }
    class lP extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class wP extends Error {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(PP), this.stage = JP, this.code = RP, this.serverText = AP, this.socketOpened = fP, this.name = "JoinError"
      }
    }
    class IP extends Error {
      constructor(PP) {
        super(PP), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class gP extends Error {
      constructor(PP) {
        super((0, AP.d)(PP), {
          cause: PP
        }), this.name = "TrafficCheckError"
      }
    }
    class jP extends Error {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(PP, {
          cause: RP
        }), this.networkLost = JP, this.httpStatus = AP, this.name = "SeatRequestError"
      }
    }
    class vP extends Error {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(PP), this.code = JP, this.serverText = RP, this.name = "MatchmakeError"
      }
    }
  },
  39796: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => vP,
      f: () => jP,
      g: () => yP
    });
    var AP = RP(4409),
      fP = RP(3114),
      sP = RP(39800),
      SP = RP(8550),
      GP = RP(39802),
      lP = RP(39790),
      wP = RP(39807);
    const IP = "seat reservation expired.",
      gP = "early_leave";

    function jP(PP) {
      if (PP instanceof SP.e) return "expected";
      if (PP instanceof lP.s) return PP.networkLost ? "expected" : "unrecognised";
      if (PP instanceof lP.d) {
        if ("closed" === PP.stage && (0 === PP.code || (0, fP.f)(PP.code))) return "expected";
        if ("roomError" === PP.stage && (PP.serverText === IP || PP.serverText === gP)) return "expected"
      }
      return PP instanceof lP.d || PP instanceof lP.m ? null === (0, GP.f)(PP.code).name ? "unrecognised" : "known" : (0, AP.h)(PP) ? "expected" : PP instanceof lP.u || PP instanceof wP.d ? "known" : "unrecognised"
    }

    function vP(PP) {
      return PP instanceof SP.e ? "timedOut" : "expected" !== jP(PP) || (0, AP.h)(PP) || PP instanceof lP.d && 1001 === PP.code ? void 0 : "failed"
    }

    function yP(PP) {
      return PP instanceof lP.d && "attach" !== PP.stage ? (0, sP.d)(PP, "closed" !== PP.stage || PP.socketOpened ? "socket" : "socket_unopened") : PP instanceof lP.s ? {
        at: "seat_lost",
        code: PP.httpStatus
      } : PP instanceof lP.m || PP instanceof SP.e ? (0, sP.d)(PP, PP instanceof SP.e ? PP.leg : "seat") : void 0
    }
  },
  39811: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      d: () => jP,
      e: () => gP
    });
    var AP = RP(36);
    const fP = "wasmJoinWarm",
      sP = 8,
      SP = 64;

    function GP(PP) {
      return "number" === typeof PP && Number.isInteger(PP) && PP >= 0 && PP <= 4294967295
    }

    function lP(PP) {
      if ("object" !== typeof PP || null === PP) return !1;
      const {
        game: JP,
        codes: RP
      } = PP;
      return "string" === typeof JP && "" !== JP && Array.isArray(RP) && RP.every(GP)
    }

    function wP(PP) {
      const JP = PP.getItem(fP);
      return Array.isArray(JP) ? JP.filter(lP).slice(0, sP) : []
    }

    function IP(PP) {
      var JP;
      const RP = wP(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.h),
        fP = null === PP ? RP[0] : RP.find((JP => JP.game === PP));
      return Uint32Array.from(null !== (JP = null === fP || void 0 === fP ? void 0 : fP.codes.slice(0, SP)) && void 0 !== JP ? JP : [])
    }

    function gP() {
      var PP, JP;
      return null !== (PP = null === (JP = wP(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AP.h)[0]) || void 0 === JP ? void 0 : JP.game) && void 0 !== PP ? PP : null
    }

    function jP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP.h;
      const lP = Array.from(JP).filter(GP).slice(0, SP);
      if ("" === PP || 0 === lP.length) return;
      const IP = wP(RP).filter((JP => JP.game !== PP));
      RP.setItem(fP, [{
        game: PP,
        codes: lP
      }, ...IP].slice(0, sP))
    }
  },
  39820: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      g: () => wP,
      k: () => vP,
      m: () => gP
    });
    var AP = RP(3042),
      fP = RP(6846),
      sP = RP(39822),
      SP = RP(39826),
      GP = RP(39415);
    const lP = 395,
      wP = 2147483648,
      IP = new Uint8Array(0);
    class gP extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class jP extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class vP {
      constructor(PP, JP, RP) {
        var AP, fP, SP, GP;
        let lP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = PP, this.build = JP, this.onFailure = RP, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.jg = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (AP = lP.fetchFile) && void 0 !== AP ? AP : PP => (0, sP.i)(PP), this.onWritten = null !== (fP = lP.onWritten) && void 0 !== fP ? fP : null, this.onTaken = null !== (SP = lP.onTaken) && void 0 !== SP ? SP : null, this.onPackFileFailed = null !== (GP = lP.onPackFileFailed) && void 0 !== GP ? GP : null, this.startupLeft = new Set(PP.startup);
        for (const sP of PP.startup) this.request(sP)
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
      drawnUrl(PP) {
        return this.drawn.get(PP)
      }
      request(PP) {
        const JP = this.pending.get(PP);
        if (!0 === (null === JP || void 0 === JP ? void 0 : JP.ask)) return;
        const RP = this.Yg(PP, !0);
        RP.recheck = void 0 !== JP;
        const AP = this.drawn.get(PP);
        if (void 0 !== AP) return RP.held = !0, RP.recheck = !0, void this.fetch(PP, RP, AP);
        this.fetchWanted(PP, RP)
      }
      async refresh() {
        const PP = ++this.refreshes,
          JP = new Set;
        for (const SP of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const PP of SP) 0 === (PP & sP.f) && JP.add(PP);
        const RP = [...JP];
        let AP;
        try {
          AP = await Promise.all(RP.map((PP => this.wanted(PP))))
        } catch {
          return null
        }
        if (PP !== this.refreshes) return null;
        const fP = {
          resent: 0,
          refetched: 0,
          delivered: RP.filter((PP => this.drawn.has(PP))).length
        };
        return RP.forEach(((PP, JP) => {
          const {
            url: RP,
            inPlaceOf: sP
          } = AP[JP], SP = this.pending.get(PP);
          if (void 0 !== SP) {
            if (SP.held || void 0 === SP.url) return void(SP.recheck = !0);
            if (SP.url === RP) return;
            fP.refetched++;
            const JP = this.Yg(PP, SP.ask);
            return JP.recheck = SP.recheck, void this.fetch(PP, JP, RP, sP)
          }
          const GP = this.written.get(PP);
          void 0 === GP ? this.drawn.get(PP) !== (null !== RP && void 0 !== RP ? RP : void 0) && (fP.resent++, this.fetch(PP, this.Yg(PP, !1), RP, sP)) : GP.url !== (null !== RP && void 0 !== RP ? RP : "") && (GP.attempt.recheck = !0)
        })), fP
      }
      taken(PP, JP) {
        const RP = new Set,
          AP = new Set;
        for (const fP of Array.from(JP)) 0 === (fP & wP) ? RP.add(fP) : AP.add((fP & ~wP) >>> 0);
        for (const [fP, sP] of this.written) sP.seq > PP || (this.written.delete(fP), RP.has(sP.seq) ? this.refusedFile(fP, sP) : this.takenFile(fP, sP, !sP.empty && !AP.has(sP.seq)))
      }
      takenFile(PP, JP, RP) {
        const {
          attempt: AP
        } = JP;
        if (RP) {
          var fP;
          this.drawn.set(PP, JP.url), this.undrawn.delete(PP), void 0 !== AP.inPlaceOf ? this.refusedPack.set(PP, AP.inPlaceOf) : AP.held || this.refusedPack.delete(PP), null === (fP = this.onTaken) || void 0 === fP || fP.call(this, PP, !0);
          const RP = this.pending.get(PP);
          if (!0 === (null === RP || void 0 === RP ? void 0 : RP.held) && RP.url !== JP.url) {
            const RP = this.Yg(PP, !0);
            RP.held = !0, RP.recheck = !0, this.fetch(PP, RP, JP.url)
          }
        } else {
          var sP;
          this.drawn.has(PP) || this.undrawn.add(PP), null === (sP = this.onTaken) || void 0 === sP || sP.call(this, PP, !1)
        }
        AP.recheck && this.resendIfChanged(PP)
      }
      refusedFile(PP, JP) {
        var RP, AP;
        if (null === (RP = this.onTaken) || void 0 === RP || RP.call(this, PP, !1), this.refusedPack.set(PP, JP.url), this.pending.has(PP)) return void(null === (AP = this.onPackFileFailed) || void 0 === AP || AP.call(this, PP, yP(JP.url)));
        const fP = this.Yg(PP, JP.attempt.ask);
        fP.recheck = JP.attempt.recheck, this.afterRefusal(PP, fP, JP.url)
      }
      async afterRefusal(PP, JP, RP) {
        var AP;
        let fP;
        try {
          fP = await this.wanted(PP)
        } catch (sP) {
          return void(this.pending.get(PP) === JP && this.giveUp(PP, JP, RP, sP))
        }
        this.pending.get(PP) === JP && (fP.inPlaceOf !== RP ? JP.ask || (null !== (AP = fP.url) && void 0 !== AP ? AP : void 0) !== this.drawn.get(PP) ? this.fetch(PP, JP, fP.url, fP.inPlaceOf) : this.pending.delete(PP) : this.fallBack(PP, JP, RP, yP(RP)))
      }
      Yg(PP, JP) {
        const RP = {
          url: void 0,
          ask: JP,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(PP, RP);
        for (let AP = this.ready.length - 1; AP >= 0; AP--) this.ready[AP].file === PP && this.ready.splice(AP, 1);
        return RP
      }
      async wanted(PP) {
        const JP = await this.files.url(PP);
        return null !== JP && this.refusedPack.get(PP) === JP ? {
          url: await this.files.shippedUrl(PP),
          inPlaceOf: JP
        } : {
          url: JP,
          inPlaceOf: void 0
        }
      }
      fetchWanted(PP, JP) {
        const RP = this.files.url(PP);
        RP instanceof Promise ? RP.then((RP => {
          this.fetchFound(PP, JP, RP)
        }), (RP => {
          this.pending.get(PP) === JP && this.giveUp(PP, JP, "", RP)
        })) : this.fetchFound(PP, JP, RP)
      }
      fetchFound(PP, JP, RP) {
        null !== RP && this.refusedPack.get(PP) === RP ? Promise.resolve(this.files.shippedUrl(PP)).then((AP => {
          this.fetch(PP, JP, AP, RP)
        }), (AP => {
          this.pending.get(PP) === JP && this.giveUp(PP, JP, RP, AP)
        })) : this.fetch(PP, JP, RP)
      }
      fetch(PP, JP, RP, AP) {
        this.pending.get(PP) === JP && (JP.url = RP, JP.inPlaceOf = AP, null !== RP ? this.load(PP, JP, RP) : this.buildFile(PP, JP, "", IP))
      }
      load(PP, JP, RP) {
        const AP = this.jg.get(PP);
        (null === AP || void 0 === AP ? void 0 : AP.url) !== RP ? this.fetchFile(RP).then((AP => {
          var fP, sP;
          this.pending.get(PP) === JP && (this.keptTotal += AP.byteLength - (null !== (fP = null === (sP = this.jg.get(PP)) || void 0 === sP ? void 0 : sP.glb.byteLength) && void 0 !== fP ? fP : 0), this.jg.set(PP, {
            url: RP,
            glb: AP
          }), this.buildFile(PP, JP, RP, AP))
        }), (AP => {
          this.pending.get(PP) === JP && this.fallBack(PP, JP, RP, AP)
        })) : this.buildFile(PP, JP, RP, AP.glb)
      }
      buildFile(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const SP = AP.byteLength > 0 && (0, sP.j)(RP) ? (PP | sP.d) >>> 0 : PP;
        this.queueRecord(PP, JP, RP, AP, this.build(SP, AP), fP)
      }
      queueRecord(PP, JP, RP, AP, sP, GP) {
        sP.then((sP => {
          if (this.pending.get(PP) !== JP) return;
          if (fP.l + (0, fP.ve)(sP.byteLength) > fP.Gc) return void this.ringRefused(PP, JP, RP, new gP(`${zP(RP)}'s record is ${sP.byteLength-SP.e} bytes, past the cmd ring's ${fP.Gc}`), GP);
          const lP = {
            file: PP,
            url: RP,
            payload: sP,
            glb: AP,
            attempt: JP
          };
          GP ? this.ready.unshift(lP) : this.ready.push(lP)
        }))
      }
      async fallBack(PP, JP, RP, AP) {
        var fP;
        let sP = null,
          SP = AP;
        try {
          sP = await this.files.shippedUrl(PP)
        } catch (GP) {
          SP = GP
        }
        this.pending.get(PP) === JP && (null !== sP && sP !== RP ? (null === (fP = this.onPackFileFailed) || void 0 === fP || fP.call(this, PP, AP), JP.ask || this.drawn.get(PP) !== sP ? (JP.url = sP, JP.inPlaceOf = RP, this.load(PP, JP, sP)) : this.pending.delete(PP)) : this.giveUp(PP, JP, RP, SP))
      }
      ringRefused(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, sP.j)(RP) ? this.fallBack(PP, JP, RP, AP): this.giveUp(PP, JP, RP, AP, fP)
      }
      giveUp(PP, JP, RP, fP) {
        let sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: PP,
          url: zP(RP),
          error: fP,
          startup: this.startupLeft.has(PP)
        }), JP.ask || !this.drawn.has(PP) ? (0, AP.N)(fP) ? this.queueRecord(PP, JP, RP, IP, Promise.resolve((0, SP.n)(PP, (0, GP.j)(fP))), sP) : this.buildFile(PP, JP, RP, IP, sP) : this.pending.delete(PP)
      }
      async resendIfChanged(PP) {
        var JP;
        if (0 !== (PP & sP.f)) return;
        let RP;
        try {
          RP = await this.wanted(PP)
        } catch {
          return
        }(null !== (JP = RP.url) && void 0 !== JP ? JP : void 0) === this.drawn.get(PP) || this.pending.has(PP) || this.written.has(PP) || this.fetch(PP, this.Yg(PP, !1), RP.url, RP.inPlaceOf)
      }
      drain(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === PP) return;
        let RP = 0,
          AP = 0;
        for (; AP < this.ready.length && RP < 262144;) {
          const GP = this.ready[AP];
          if (this.written.has(GP.file)) {
            AP++;
            continue
          }
          const IP = this.nextSeq;
          new DataView(GP.payload.buffer, GP.payload.byteOffset, GP.payload.byteLength).setUint32(SP.i, IP, !0);
          const jP = GP.attempt.held && GP.glb.byteLength > 0 && this.drawn.get(GP.file) === GP.url;
          if (PP(lP, jP ? 1 : 0, GP.payload)) {
            if (this.nextSeq = IP >= wP - 1 ? 1 : IP + 1, this.ready.splice(AP, 1), RP += GP.payload.byteLength, this.pending.delete(GP.file), this.startupLeft.delete(GP.file), this.written.set(GP.file, {
                seq: IP,
                url: GP.url,
                empty: 0 === GP.glb.byteLength,
                attempt: GP.attempt
              }), GP.glb.byteLength > 0) try {
              var fP;
              null === (fP = this.onWritten) || void 0 === fP || fP.call(this, GP.file, GP.glb)
            } catch (sP) {
              console.warn("ModelFeed: reading the file's images failed", sP)
            }
          } else {
            if (null === JP || 0 === GP.glb.byteLength || JP(GP.payload.byteLength)) return;
            this.ready.splice(AP, 1);
            const PP = new gP(`${zP(GP.url)}'s record is ${GP.payload.byteLength-SP.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(GP.file, GP.attempt, GP.url, PP, !0)
          }
        }
      }
    }

    function yP(PP) {
      return new jP(`presentation refused ${zP(PP)}`)
    }

    function zP(PP) {
      return PP.startsWith("data:") ? `${PP.slice(0,Math.min(Math.max(PP.indexOf(","),5),64))},...` : PP
    }
  },
  39822: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      f: () => sP,
      i: () => IP,
      j: () => GP,
      n: () => wP,
      r: () => lP
    });
    var AP = RP(3042),
      fP = RP(5370);
    const sP = 2147483648,
      SP = 1073741824;

    function GP(PP) {
      return PP.startsWith("data:")
    }

    function lP(PP) {
      let {
        onTableFailed: JP,
        packUrl: RP
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const AP = wP();
      AP.catch((PP => {
        null === JP || void 0 === JP || JP(PP)
      }));
      const fP = async JP => (await AP).fileUrl((JP & ~sP) >>> 0, PP);
      return {
        startup: [],
        url: async PP => {
          if (RP && 0 === (PP & sP)) {
            const JP = await AP,
              fP = JP.filePackName(PP),
              sP = null === fP || "lifeform" === JP.fileSource(PP) ? null : RP(fP);
            if (null !== sP) return sP
          }
          return fP(PP)
        },
        shippedUrl: fP
      }
    }

    function wP() {
      return RP.e(55).then((() => RP(46403)))
    }
    async function IP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return PP.startsWith("data:") ? (0, fP.c)(PP.slice(PP.indexOf(",") + 1), JP) : (0, AP.G)(PP, {
        spare: JP
      })
    }
  },
  39826: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      i: () => wP,
      j: () => yP,
      n: () => jP,
      r: () => gP,
      v: () => vP
    });
    const AP = 826427981,
      fP = 1,
      sP = 2,
      SP = 44,
      GP = 58,
      lP = 8,
      wP = 4;

    function IP(PP, JP, RP) {
      const fP = (new TextEncoder).encode(RP),
        sP = lP + 4 * (JP.length + 2),
        SP = new Uint8Array(sP + (fP.byteLength + 3 & -4)),
        GP = new DataView(SP.buffer);
      return GP.setUint32(0, PP, !0), GP.setUint32(lP, AP, !0), JP.forEach(((PP, JP) => {
        GP.setUint32(lP + 4 * (JP + 1), PP, !0)
      })), GP.setUint32(sP - 4, fP.byteLength, !0), SP.set(fP, sP), SP
    }

    function gP(PP, JP) {
      return IP(PP, [sP], JP)
    }

    function jP(PP, JP) {
      return IP(PP, [fP, GP], JP)
    }

    function vP(PP, JP) {
      return IP(PP, [fP, SP], JP)
    }

    function yP(PP) {
      const JP = lP;
      if (PP.byteLength < JP + 12) return !1;
      const RP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
      return RP.getUint32(JP, !0) === AP && RP.getUint32(JP + 4, !0) === fP && RP.getUint32(JP + 8, !0) === SP
    }
  },
  39675: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      g: () => IP,
      i: () => SP,
      j: () => lP
    });
    var AP = RP(39415);
    class fP extends Error {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${PP}: the module trapped${RP?" in an earlier call":""}: ${String(JP)}`, {
          cause: JP
        }), this.site = PP, this.trap = JP, this.earlier = RP, this.name = "ModuleTrapError", JP instanceof Error && void 0 !== JP.stack && (this.stack = `${this.name}: ${this.message}\n${JP.stack}`)
      }
    }
    const sP = new WeakMap;

    function SP(PP) {
      return sP.has(PP)
    }

    function GP(PP, JP) {
      sP.has(PP) || sP.set(PP, JP)
    }

    function lP(PP, JP) {
      return !!(0, AP.h)(JP) && (GP(PP, JP), !0)
    }
    const wP = [
      ["error", PP => PP.error],
      ["unhandledrejection", PP => PP.reason]
    ];

    function IP(PP, JP, RP) {
      let SP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return sP.has(PP) ? Promise.reject(new fP(JP, sP.get(PP), !0)) : new Promise(((sP, lP) => {
        const IP = RP => {
            GP(PP, RP), vP(), lP(new fP(JP, RP))
          },
          gP = PP => {
            PP instanceof WebAssembly.RuntimeError ? IP(PP) : (vP(), lP(PP))
          },
          jP = wP.map((PP => {
            let [JP, RP] = PP;
            return [JP, PP => {
              const JP = RP(PP);
              (0, AP.h)(JP) && IP(JP)
            }]
          })),
          vP = () => {
            for (const [PP, JP] of jP) null === SP || void 0 === SP || SP.removeEventListener(PP, JP)
          };
        for (const [PP, JP] of jP) null === SP || void 0 === SP || SP.addEventListener(PP, JP);
        let yP;
        try {
          yP = RP()
        } catch (zP) {
          return void gP(zP)
        }
        yP.then((PP => {
          vP(), sP(PP)
        }), gP)
      }))
    }
  },
  39651: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => dP,
      h: () => kP,
      i: () => JJ,
      k: () => EP,
      o: () => FP,
      q: () => eP,
      t: () => NP,
      x: () => QP,
      z: () => MP,
      B: () => GJ,
      F: () => SJ,
      G: () => VP,
      H: () => KP,
      L: () => tP,
      O: () => lJ,
      Q: () => bP,
      U: () => RJ,
      Y: () => uP,
      Z: () => UP,
      ab: () => wJ
    });
    var AP = RP(151),
      fP = RP(16),
      sP = RP(5745),
      SP = RP(825),
      GP = RP(1031),
      lP = RP(36),
      wP = RP(1094),
      IP = RP(1020),
      gP = RP(39660),
      jP = RP(39678),
      vP = RP(39691),
      yP = RP(948),
      zP = RP(115);
    const pP = 1,
      xP = 2;

    function LP(PP) {
      return function(PP, JP, RP, AP) {
        if ("android" === JP && !RP) return "flush" === AP ? "webgl" === PP ? pP : void 0 : "pause_compiles" !== AP || "webgl" !== PP && "webgpu" !== PP ? void 0 : xP
      }(PP, (0, zP.pageOperatingSystem)(), (0, zP.isMobileApp)(), yP.e.android_held_frames_v1)
    }
    var HP = RP(39721);
    const ZP = 1,
      nP = new Set(["intel_gen7_8", "intel_gen9"]),
      DP = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      TP = nP;

    function hP(PP) {
      return function(PP, JP, RP, AP) {
        if ("webgl" !== PP || "windows" !== JP) return;
        const fP = AP();
        return null !== fP && (nP.has(fP) || DP.has(fP) && "capped" === RP) ? ZP : void 0
      }(PP.backend, (0, zP.pageOperatingSystem)(), yP.e.khr_warm_links_v1, (() => (0, HP.b)(PP)))
    }

    function aP(PP) {
      return function(PP, JP, RP) {
        if ("webgl" !== PP || "windows" !== JP) return;
        const AP = RP();
        return (null === AP || !TP.has(AP)) && void 0
      }(PP.backend, (0, zP.pageOperatingSystem)(), (() => (0, HP.b)(PP)))
    }
    var YP = RP(39724),
      iP = (RP(39753), RP(39846)),
      WP = RP(39743),
      mP = RP(39683);
    const OP = "wasmJoinBuild";
    let rP = null,
      XP = null,
      oP = null;

    function NP(PP) {
      oP = PP
    }
    let cP = !1;

    function FP() {
      cP = !0
    }

    function kP() {
      return cP
    }
    let qP = !1;

    function eP() {
      qP = !0
    }

    function dP() {
      return qP
    }

    function KP() {
      return oP
    }
    let BP = null;

    function QP(PP) {
      BP = PP, (0, GP.c)(PP), wP.c.noteOpened()
    }
    const CP = "wasmClientRenderLost";

    function MP() {
      lP.j.setItem(CP, !0)
    }

    function UP() {
      return !0 === lP.j.getItem(CP)
    }

    function tP() {
      return BP
    }

    function bP() {
      if (null === rP) {
        lP.h.removeItem("wasmLastPick"), lP.h.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, GP.l)(), rP = (0, IP.m)().then((() => (0, gP.z)(YP.d))).then((PP => (wP.c.notePick(PP), null === PP || (0, gP.l)(PP) || (XP = iP.d[PP.backend], fP.e.followGameGpu("webgpu" === PP.backend ? PP.adapter : null), "webgpu" === PP.backend && (0, WP.e)()), PP)))
      }
      return rP
    }

    function VP() {
      return XP
    }

    function EP(PP) {
      return PP ? PP.load() : Promise.resolve().then((function() {
        var PP = new Error("Cannot find module '@bloxd/wasm/client'");
        throw PP.code = "MODULE_NOT_FOUND", PP
      })).then((PP => PP.bloxdWasmClient))
    }

    function uP(PP) {
      lP.h.setItem(OP, PP)
    }

    function PJ(PP, JP) {
      const RP = lP.h.getItem(OP);
      return null === RP ? function(PP) {
        if (void 0 !== (0, AP.b)(PP, "webgpu") && (0, gP.v)()) return "webgpu";
        return !1 === (0, SP.v)() ? "webgl1" : "webgl"
      }(PP) : "none" === RP ? null : "string" === typeof RP && void 0 !== (0, AP.b)(PP, RP) ? RP : (JP && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(RP)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function JJ() {
      if (null === YP.d) return EP(null);
      const PP = PJ(YP.d, !0);
      return null === PP ? null : YP.d[PP]()
    }

    function RJ() {
      null === rP && null !== YP.d && "webgl" === PJ(YP.d, !1) && (0, mP.e)()
    }
    let AJ = null,
      fJ = null,
      sJ = null;

    function SJ() {
      return AJ ??= bP().then((async PP => {
        const JP = null !== PP && !(0, gP.l)(PP),
          RP = JP ? hP(PP) : void 0,
          AP = {
            indirectHangs: JP && await (0, gP.H)(PP, window.location.search),
            storagePullBreaks: JP && (0, gP.V)(PP, window.location.search),
            splitPassBreaks: JP && (0, gP.R)(PP, window.location.search),
            earlySky: JP && (0, gP.G)(PP, window.location.search),
            instancedTerrain: JP ? (0, gP.J)(PP, window.location.search) : null,
            cellLight: JP && await (0, sP.g)("cellLight"),
            framesAhead: (0, gP.h)(window.location.search, JP ? PP : null),
            webGpuRestores: !JP || (0, gP.Z)(PP, (0, vP.d)()),
            bufferCopiesCrash: JP && (0, gP.F)(PP, window.location.search),
            firstVertex: JP ? (0, jP.d)(PP.backend, window.location.search) : void 0,
            khrWarmLinks: RP,
            khrWarmGate: (fP = RP, function(PP, JP) {
              return (void 0 === PP || "gate_off" !== JP) && void 0
            }(fP, yP.e.khr_warm_gate_v1)),
            underwaterTwins: JP ? aP(PP) : void 0,
            heldFrames: JP ? LP(PP.backend) : void 0,
            lifeformFold: JP ? (0, gP.L)(PP, window.location.search) : null
          };
        var fP;
        return fJ = AP.indirectHangs, sJ = !AP.webGpuRestores, AP
      })), AJ
    }

    function GJ() {
      return fJ
    }

    function lJ() {
      return sJ
    }
    async function wJ() {
      const PP = null === rP ? null : await rP;
      return null !== PP && (0, gP.l)(PP) && (rP = null, AJ = null, fJ = null, sJ = null), bP()
    }
  },
  39678: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      d: () => sP
    });
    var AP = RP(940);
    const fP = "provokingVertex";

    function sP(PP, JP) {
      if ("webgl" !== PP) return;
      const RP = new URLSearchParams(JP).get(fP);
      return "first" === RP || "last" !== RP && null
    }
    const SP = new WeakSet;

    function GP(PP, JP) {
      var RP, fP;
      let sP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (RP = null === (fP = globalThis.navigator) || void 0 === fP ? void 0 : fP.userAgent) && void 0 !== RP ? RP : "";
      try {
        !1 === JP || SP.has(PP) || (SP.add(PP), PP.addEventListener("webglcontextrestored", (() => {
          GP(PP, JP, sP)
        })));
        const RP = PP.getContext("webgl2");
        if (null === RP || RP.isContextLost()) return !1;
        if (!(null !== JP && void 0 !== JP ? JP : function(PP, JP) {
            var RP, fP;
            const sP = PP.getExtension("WEBGL_debug_renderer_info");
            if (null === sP) return !1;
            return function(PP, JP, RP) {
              return RP.includes("Windows") && "adreno_6" === (0, AP.h)(PP, JP)
            }(String(null !== (RP = PP.getParameter(sP.UNMASKED_VENDOR_WEBGL)) && void 0 !== RP ? RP : ""), String(null !== (fP = PP.getParameter(sP.UNMASKED_RENDERER_WEBGL)) && void 0 !== fP ? fP : ""), JP)
          }(RP, sP))) return !1;
        const fP = RP.getExtension("WEBGL_provoking_vertex");
        return null !== fP && (fP.provokingVertexWEBGL(fP.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (lP) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", lP), !1
      }
    }
  },
  39689: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      f: () => GP,
      g: () => IP,
      i: () => SP
    });
    var AP = RP(1035),
      fP = RP(1045);
    let sP;

    function SP(PP) {
      var JP;
      const RP = sP;
      return sP = void 0, null !== (JP = lP(PP)) && void 0 !== JP ? JP : RP
    }

    function GP(PP) {
      try {
        const JP = lP(PP);
        void 0 !== JP && (sP = JP, (0, fP.f)((0, AP.r)(JP.reason, JP.message)))
      } catch (JP) {
        console.warn("Couldn't keep the WebGPU loss's cause", JP)
      }
    }

    function lP(PP) {
      var JP;
      const RP = null === PP || void 0 === PP || null === (JP = PP.HGP) || void 0 === JP ? void 0 : JP.call(PP),
        AP = null === PP || void 0 === PP ? void 0 : PP.xGP();
      if (void 0 === AP) return;
      const fP = new Error(AP);
      return void 0 !== RP && (fP.reason = RP), fP
    }

    function wP(PP) {
      return PP instanceof Error ? PP : void 0
    }

    function IP(PP, JP) {
      return "lost" !== PP && "frames_refused" !== PP ? {} : (0, AP.r)("frames_refused" === PP ? PP : null === JP || void 0 === JP ? void 0 : JP.reason, null === JP || void 0 === JP ? void 0 : JP.message)
    }
  },
  39736: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => oP,
      f: () => mP,
      g: () => WP,
      i: () => iP,
      j: () => aP,
      k: () => HP,
      l: () => LP,
      p: () => XP,
      r: () => kP,
      t: () => FP,
      v: () => qP
    });
    var AP = RP(6854),
      fP = RP(39743),
      sP = RP(36888);
    const SP = 1,
      GP = 18,
      lP = 19,
      wP = 20,
      IP = 21,
      gP = 22,
      jP = 23,
      vP = {
        [SP]: "link",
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
        [GP]: "retry linked",
        [lP]: "fallback linked",
        [wP]: "fallback failed",
        [IP]: "link stalled",
        [gP]: "link left pending",
        [jP]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function yP(PP, JP, RP) {
      return PP === GP ? "program retry" : PP === SP ? "program link" : PP === IP ? "program link stall" : PP === gP ? "program link pending" : PP === lP || PP === wP || PP === jP ? `program ${JP} ${RP}` : "program"
    }
    const zP = 6,
      pP = 7,
      xP = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [zP]: "meshes pack retry recovered",
        [pP]: "meshes pack retry failed"
      };

    function LP(PP, JP) {
      return PP !== AP.n.RenderInternal ? null : JP === zP ? "recovered" : JP === pP ? "failed" : null
    }

    function HP(PP) {
      return "recovered" === PP ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const ZP = {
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
      nP = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      DP = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      TP = {
        11: "none read after view",
        12: "some read after view"
      },
      hP = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...TP,
        ...DP,
        14: "underwater twins tripped"
      };

    function aP(PP, JP) {
      return PP === AP.n.RenderSerialLinks && void 0 !== DP[JP]
    }
    const YP = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function iP(PP, JP) {
      return PP === AP.n.RenderSerialLinks && void 0 !== TP[JP]
    }

    function WP(PP, JP) {
      return PP === AP.n.RenderInternal && (JP >>> 8 & 255) === gP
    }

    function mP(PP, JP) {
      return PP === AP.n.RenderSerialLinks && void 0 !== YP[15 & JP]
    }
    const OP = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function rP(PP, JP) {
      var RP;
      return null !== (RP = PP[JP]) && void 0 !== RP ? RP : (0, sP.e)(JP)
    }

    function XP() {
      return (0, sP.e)((0, fP.c)())
    }

    function oP(PP, JP) {
      switch (PP) {
        case AP.n.RenderSceneRowNotDrawn:
          return {
            words: ` ${rP(ZP,JP)}`, instance: String(JP), group: String(PP)
          };
        case AP.n.RenderChunkMeshNotDrawn: {
          const RP = 0 === (128 & JP) ? "" : " shortage",
            AP = JP >>> 8;
          return {
            words: ` ${rP(nP,127&JP)}${RP}${0===AP?"":` kind ${(0,sP.e)(AP)}`}`,
            instance: String(JP),
            group: String(PP)
          }
        }
        case AP.n.RenderInternal: {
          const RP = rP(xP, 255 & JP),
            AP = JP >>> 8 & 255;
          if (0 === AP) {
            const AP = LP(PP, JP);
            return null !== AP ? {
              words: ` ${RP}`,
              instance: String(JP),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: AP
              }
            } : {
              words: ` ${RP}`,
              instance: String(JP),
              group: String(PP)
            }
          }
          const fP = rP(vP, AP),
            SP = JP >>> 16;
          return {
            words: ` ${RP} ${fP} program ${(0,sP.e)(SP)}`,
            instance: `${RP} ${fP} ${SP}`,
            group: yP(AP, fP, RP),
            gpuDetails: {
              programFailure: fP,
              program: String(SP)
            }
          }
        }
        case AP.n.RenderSerialLinks: {
          if (mP(PP, JP)) {
            const PP = function(PP) {
              const JP = (JP, RP) => (0, sP.e)(PP >>> JP & (1 << RP) - 1),
                RP = PP >>> 30 & 1 ? " restored" : "";
              return `link census ${YP[15&PP]} linked ${JP(22,8)} failed ${JP(4,6)} retried ${JP(10,6)} fallback ${JP(16,6)}${RP}`
            }(JP);
            return {
              words: ` ${PP}`,
              instance: String(15 & JP),
              group: "link census",
              gpuDetails: {
                linkCensus: PP
              }
            }
          }
          const RP = rP(hP, JP);
          return {
            words: ` ${RP}`,
            instance: String(JP),
            group: String(PP),
            gpuDetails: {
              serialLinks: RP
            }
          }
        }
        case AP.n.RenderGlErrorAfterRestore: {
          const RP = rP(OP, 65535 & JP),
            AP = JP >>> 16,
            fP = 65535 !== AP;
          return {
            words: ` ${RP}${fP?` program ${(0,sP.e)(AP)}`:""}`,
            instance: String(JP),
            group: String(PP),
            gpuDetails: fP ? {
              glError: RP,
              program: String(AP)
            } : {
              glError: RP
            }
          }
        }
        default:
          return null
      }
    }
    const NP = 2,
      cP = new Map;

    function FP(PP) {
      let {
        group: JP,
        instance: RP
      } = PP, AP = cP.get(JP);
      return void 0 === AP && (AP = [], cP.set(JP, AP)), !AP.includes(RP) && (AP.length >= NP || (AP.push(RP), !1))
    }

    function kP() {
      return cP.size > 0
    }

    function qP() {
      cP.clear()
    }
  },
  39724: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      d: () => sP
    });
    var AP = RP(39731);
    const fP = new WeakSet;
    const sP = {
        webgpu: async () => (function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === PP || fP.has(PP.prototype)) return;
          fP.add(PP.prototype);
          const JP = PP.prototype.requestDevice;
          PP.prototype.requestDevice = function(PP) {
            var RP;
            const fP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.requiredLimits) && void 0 !== RP ? RP : {},
              sP = Object.keys(fP).filter((PP => !(PP in this.limits)));
            if (0 === sP.length) return JP.call(this, PP);
            const SP = Object.fromEntries(Object.entries(fP).filter((PP => {
              let [JP] = PP;
              return JP in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${sP.join(", ")}`), (0, AP.reportDroppedRequiredLimits)(sP), JP.call(this, {
              ...PP,
              requiredLimits: SP
            })
          }
        }(), (await RP.e(8).then((() => RP(46350)))).bloxdWasmWebgpu),
        webgl: async () => (await RP.e(6).then((() => RP(46365)))).bloxdWasmWebgl,
        webgl1: async () => (await RP.e(7).then((() => RP(46378)))).bloxdWasmWebgl1
      },
      SP = async () => (await RP.e(5).then((() => RP(46389)))).compileAnimationPackInWasm
  },
  39721: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP
    });
    var AP = RP(940),
      fP = RP(115),
      sP = RP(825);
    const SP = new Set(["android", "ios"]);
    let GP = null;

    function lP() {
      return GP ??= function() {
        let PP = null;
        try {
          var JP, RP, fP;
          const SP = document.createElement("canvas"),
            GP = {
              powerPreference: sP.b
            };
          if (PP = null !== (JP = SP.getContext("webgl2", GP)) && void 0 !== JP ? JP : SP.getContext("webgl", GP), !PP) return null;
          const lP = PP.getExtension("WEBGL_debug_renderer_info");
          if (!lP) return "unknown";
          const wP = String(null !== (RP = PP.getParameter(lP.UNMASKED_RENDERER_WEBGL)) && void 0 !== RP ? RP : "");
          return "" === wP ? "unknown" : (0, AP.h)(String(null !== (fP = PP.getParameter(lP.UNMASKED_VENDOR_WEBGL)) && void 0 !== fP ? fP : ""), wP)
        } catch {
          return null
        } finally {
          try {
            var SP, GP;
            null === (SP = PP) || void 0 === SP || null === (GP = SP.getExtension("WEBGL_lose_context")) || void 0 === GP || GP.loseContext()
          } catch {}
        }
      }(), GP
    }

    function wP(PP) {
      const JP = (0, fP.pageOperatingSystem)();
      return null === JP ? null : function(PP, JP, RP) {
        const fP = "software_adapter" === PP.reason ? null : PP.adapter,
          sP = null === fP || "" === fP.vendor ? null : (0, AP.f)(fP.vendor, fP.architecture);
        return null !== sP && "other_intel" !== sP ? sP : SP.has(JP) ? null : RP()
      }(PP, JP, lP)
    }
  },
  39807: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => pP,
      e: () => nP
    });
    var AP = RP(8741),
      fP = RP(23),
      sP = RP(5837),
      SP = RP(6854),
      GP = RP(39811),
      lP = RP(8736),
      wP = RP(39813);

    function IP(PP, JP) {
      const RP = (0, lP.b)(JP.variants);
      return PP.setShaderPack(RP.variantFlags, RP.hooks, RP.moduleCodes, (0, wP.C)(JP.layers), wP.k[JP.policy], JP.keepCircleShadows)
    }
    const gP = 0,
      jP = 1,
      vP = 2,
      yP = 4,
      zP = "shaderPack:failedToCompile";
    class pP extends Error {
      constructor(PP) {
        super(`the shader pack can't run in this game: ${PP}`), this.messageKey = PP, this.name = "ShaderPackJoinError"
      }
    }
    const xP = "strict";

    function LP(PP) {
      var JP;
      return null !== (JP = PP.harnessPolicy) && void 0 !== JP ? JP : xP
    }
    class HP {
      constructor(PP) {
        this.deps = PP, this.pagePack = void 0, this.loaded = null, this.policy = xP, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = PP.load().catch((JP => (PP.warn("the shader pack could not load: the game draws without it", JP), {
          status: "none"
        }))).then((async PP => (this.loaded = PP, "active" === PP.status && (this.handOverToPreviews(PP.pack, LP(PP)), this.policy = await this.homePolicy(PP), this.handOver()), PP)))
      }
      async join(PP) {
        this.leave();
        const JP = this.game,
          [RP, fP] = await Promise.all([this.pagePack, this.policyOf(PP)]);
        if (JP !== this.game || "none" === RP.status) return null;
        const sP = "active" === RP.status ? RP.pack.variants : RP.variants,
          SP = (0, AP.s)(sP, fP);
        if (SP && "active" === RP.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (SP) {
          const PP = this.cantRun(RP, fP);
          if (null !== PP) return PP
        } else if ("blocked" === RP.status || null === this.deps.core) return null;
        return this.policy = fP, this.handOver(), SP && this.refused ? zP : (this.joined = !0, this.offInThisGame = !SP, null)
      }
      async joinWithoutGame() {
        this.leave();
        const PP = await this.pagePack;
        if ("active" !== PP.status) return;
        const JP = LP(PP);
        JP !== this.policy && (this.policy = JP, this.handOver())
      }
      async replay(PP) {
        const JP = this.join(PP);
        this.replayGame = this.game;
        const RP = await JP;
        null === RP ? this.playable() : this.deps.failInGame(RP, !1)
      }
      cantRun(PP, JP) {
        const {
          core: RP,
          noWebGpu: AP
        } = this.deps;
        if ("blocked" === PP.status) {
          return "shaderPack:failedUnchecked" === PP.messageKey && null === RP && AP.noAdapter ? AP.messageKey : PP.messageKey
        }
        return this.refused || this.failedPolicies.has(JP) ? zP : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var PP;
        return this.runsInJoinedGame() && "active" === (null === (PP = this.loaded) || void 0 === PP ? void 0 : PP.status) ? function(PP, JP) {
          const RP = PP.filter((PP => (0, AP.s)([PP], JP))),
            fP = PP => RP.some((JP => JP[PP]));
          return {
            sceneDepth: fP("sceneDepth"),
            sunShadow: fP("sunShadow"),
            airShadow: fP("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(zP);
          else {
            null !== this.couldntRun ? this.notify(sP.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [PP, JP] of this.fallbackPolicies) JP.has(this.policy) && this.notifyFallback(PP)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(PP) {
        for (const {
            code: JP,
            detail: RP
          }
          of PP) {
          if (JP !== SP.n.RenderShaderPackNotRun) continue;
          const PP = 255 & RP;
          switch (PP) {
            case gP:
              this.refused = !0, this.failed();
              break;
            case jP:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case vP:
            case yP: {
              const JP = PP === yP ? "sky" : "model";
              let RP = this.fallbackPolicies.get(JP);
              RP || (RP = new Set, this.fallbackPolicies.set(JP, RP)), RP.add(this.policy), this.playing && this.notifyFallback(JP);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(zP) : this.failedWhileJoining = !0)
      }
      fail(PP) {
        const JP = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(PP, JP)
      }
      notifyFallback(PP) {
        this.notified.has(PP) || (this.notified.add(PP), this.notify(sP.f[PP].notice))
      }
      notify(PP, JP) {
        const RP = this.game;
        this.deps.notify(PP, (() => RP === this.game && this.joined), JP)
      }
      handOver() {
        var PP;
        const {
          core: JP
        } = this.deps;
        null !== JP && "active" === (null === (PP = this.loaded) || void 0 === PP ? void 0 : PP.status) && (IP(JP, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(PP, JP) {
        const {
          previews: RP
        } = this.deps;
        null !== RP && IP(RP, {
          ...PP,
          policy: JP
        })
      }
      homePolicy(PP) {
        const JP = this.deps.likelyGame();
        return null !== PP.harnessPolicy || null === JP ? Promise.resolve(LP(PP)) : this.policyOf(JP)
      }
      policyOf(PP) {
        return this.deps.policyOf(PP).catch((PP => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", PP), xP)))
      }
    }
    const ZP = "wasmShaderPackNotice";

    function nP(PP, JP, AP, SP) {
      return Promise.resolve().then((() => RP(5030))).then((JP => {
        let {
          noteShaderPackPresetRenderer: RP
        } = JP;
        RP((() => Promise.resolve(null !== PP)))
      })).catch((PP => {
        SP("the shader pack preset test could not load", PP)
      })), fP.m.subscribe(ZP, (PP => {
        let {
          translationKey: JP,
          stillCurrent: RP,
          reasonKey: AP
        } = PP;
        RP() && fP.m.lg("chat", (0, sP.j)(JP, AP))
      })), new HP({
        load: DP,
        policyOf: TP,
        likelyGame: GP.e,
        core: PP,
        previews: JP,
        noWebGpu: AP,
        notify: (PP, JP, RP) => {
          const AP = {
            translationKey: PP,
            stillCurrent: JP,
            reasonKey: RP
          };
          fP.m.lg(ZP, AP, !0)
        },
        failInGame: (PP, JP) => {
          JP && RP.e(288).then((() => RP(43299))).then((PP => {
            let {
              reportShaderPackFailedInGame: JP
            } = PP;
            JP()
          })).catch((PP => {
            SP("the shader pack's failure could not be reported", PP)
          })), fP.m.lg(sP.e, PP)
        },
        warn: SP
      })
    }
    async function DP() {
      const [{
        shaderPackPage: PP,
        harnessShaderPackMode: JP
      }, {
        shaderPackTextures: AP
      }] = await Promise.all([Promise.resolve().then((() => RP(4989))), Promise.resolve().then((() => RP(5037)))]), fP = await PP.load();
      return "active" !== fP.status ? fP : {
        status: "active",
        pack: {
          variants: fP.pack.variants,
          layers: AP().layers,
          keepCircleShadows: fP.pack.keepCircleShadows
        },
        harnessPolicy: JP()
      }
    }
    async function TP(PP) {
      var JP;
      const [{
        shaderPackPage: AP,
        harnessShaderPackMode: fP
      }, {
        getShaderPackPolicy: sP
      }] = await Promise.all([Promise.resolve().then((() => RP(4989))), RP.e(122).then((() => RP(55246)))]);
      return await AP.load(), null !== (JP = fP()) && void 0 !== JP ? JP : sP(PP)
    }
  },
  39828: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      h: () => pP,
      l: () => lP,
      m: () => wP,
      q: () => IP,
      t: () => jP
    });
    var AP = RP(39530),
      fP = RP(39830);
    const sP = "atlas:",
      SP = 3e4;
    class GP extends Error {
      constructor(PP, JP) {
        super(`fetching ${PP} answered HTTP ${JP}`), this.url = PP, this.status = JP, this.name = "TerrainTextureFetchError"
      }
    }

    function lP(PP) {
      if (!PP.startsWith(sP)) return null;
      const JP = Number(PP.slice(sP.length));
      return Number.isInteger(JP) && JP >= 0 ? JP : null
    }
    async function wP() {
      const PP = await RP.e(263).then((() => RP(37343)));
      return {
        atlasSheets: PP.blockAtlasUrls,
        texture: JP => {
          var RP, AP, sP;
          return null !== (RP = null !== (AP = null !== (sP = PP.animatedBlockTextures[JP]) && void 0 !== sP ? sP : PP.rotatedBlockTextures[JP]) && void 0 !== AP ? AP : fP.e[JP]) && void 0 !== RP ? RP : null
        }
      }
    }
    async function IP(PP) {
      const JP = new AbortController,
        RP = setTimeout((() => {
          JP.abort(new DOMException(`${PP} took over ${SP} ms`, "TimeoutError"))
        }), SP);
      let AP;
      try {
        const RP = await fetch(PP, {
          signal: JP.signal
        });
        if (!RP.ok) throw new GP(PP, RP.status);
        AP = await RP.blob()
      } finally {
        clearTimeout(RP)
      }
      const fP = await createImageBitmap(AP, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return jP(fP)
      } finally {
        fP.close()
      }
    }
    const gP = 8192;

    function jP(PP) {
      const {
        width: JP,
        height: RP
      } = PP, fP = Math.max(1, Math.min(RP, gP)), sP = (0, AP.d)(JP, fP, {
        willReadFrequently: !0
      });
      if (!sP) throw new Error("no 2D context to read the texture back");
      sP.globalCompositeOperation = "copy";
      const SP = new Uint8Array(JP * RP * 4);
      for (let AP = 0; AP < RP; AP += fP) {
        const GP = Math.min(fP, RP - AP);
        sP.drawImage(PP, 0, AP, JP, GP, 0, 0, JP, GP), SP.set(sP.getImageData(0, 0, JP, GP).data, AP * JP * 4)
      }
      return {
        width: JP,
        height: RP,
        pixels: SP
      }
    }
    async function vP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IP;
      const AP = [],
        fP = await Promise.all(PP.map((async PP => {
          var fP, SP;
          const GP = null !== (fP = null === (SP = JP.decoded) || void 0 === SP ? void 0 : SP.call(JP, PP)) && void 0 !== fP ? fP : null,
            wP = null === GP ? function(PP, JP) {
              if (PP.startsWith(sP)) {
                var RP;
                const AP = lP(PP);
                return null === AP ? null : null !== (RP = JP.atlasSheets[AP]) && void 0 !== RP ? RP : null
              }
              return JP.texture(PP)
            }(PP, JP) : null,
            IP = null !== GP && void 0 !== GP ? GP : null === wP ? null : RP(wP);
          if (null === IP) return AP.push({
            name: PP,
            url: wP,
            error: new Error(`no URL for terrain texture ${PP}`)
          }), null;
          try {
            const JP = await IP;
            if (JP.pixels.byteLength !== JP.width * JP.height * 4) throw new Error(`decoded ${JP.pixels.byteLength} bytes for ${JP.width}x${JP.height} texels`);
            return {
              name: PP,
              texture: JP
            }
          } catch (gP) {
            return AP.push({
              name: PP,
              url: wP,
              error: gP
            }), null
          }
        }))),
        SP = fP.filter((PP => null !== PP)),
        GP = new Uint32Array(2 * SP.length);
      SP.forEach(((PP, JP) => {
        let {
          texture: RP
        } = PP;
        GP[2 * JP] = RP.width, GP[2 * JP + 1] = RP.height
      }));
      return {
        handOver: {
          names: SP.map((PP => {
            let {
              name: JP
            } = PP;
            return JP
          })),
          textures: SP.map((PP => {
            let {
              texture: JP
            } = PP;
            return JP.pixels
          })),
          sizes: GP
        },
        failures: AP
      }
    }
    const yP = [2e3, 1e4, 3e4, 6e4, 12e4];

    function zP() {}
    class pP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yP,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = PP, this.retryMs = JP, this.keepBelow = RP, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wP,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const AP = ++this.started,
          fP = {
            decode: RP.decode,
            wholeAtlas: RP.wholeAtlas
          };
        return this.loadAndHandOver(JP, fP, PP, (() => {
          var PP;
          return AP < this.landed || !1 === (null === (PP = RP.wanted) || void 0 === PP ? void 0 : PP.call(RP))
        }), {
          onTaken: (PP, RP) => {
            this.landed = AP, this.current = {
              mine: AP,
              sources: JP,
              load: fP,
              jg: PP,
              failed: RP
            }
          }
        })
      }
      restore(PP) {
        var JP;
        const RP = this.current;
        if (null === RP) return Promise.resolve(null);
        if ((null === (JP = this.restoring) || void 0 === JP ? void 0 : JP.mine) === RP.mine) return this.restoring.done;
        const AP = {
          mine: RP.mine,
          done: this.restoreLanded(RP, PP).finally((() => {
            this.restoring === AP && (this.restoring = null)
          }))
        };
        return this.restoring = AP, AP.done
      }
      async restoreLanded(PP, JP) {
        const RP = () => this.landed !== PP.mine,
          {
            jg: AP
          } = PP;
        if (null !== AP) return this.stopped() ? null : this.core.setTerrainTextures(AP.names, AP.textures, AP.sizes);
        let fP = JP;
        for (let sP = 0;; sP++) {
          const JP = this.retryMs.at(sP),
            AP = {
              allOrNothingExcept: void 0 === JP ? void 0 : PP.failed
            },
            SP = await this.loadAndHandOver(PP.sources, PP.load, fP, RP, AP);
          if (!1 !== SP || void 0 === JP || this.stopped()) return SP;
          if (fP = zP, await new Promise((PP => {
              setTimeout(PP, JP)
            })), RP()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const sP = this.core.terrainTextureNames();
        var SP;
        if (0 === sP.length) return null === (SP = fP.onTaken) || void 0 === SP || SP.call(fP, null, new Set), !0;
        let GP, wP;
        try {
          GP = await PP(), wP = await vP(sP, GP, JP.decode)
        } catch (pP) {
          return AP() ? null : (RP({
            name: null,
            url: null,
            error: pP
          }), !1)
        }
        if (AP() || this.stopped()) return null;
        for (const lP of wP.failures) RP(lP);
        const IP = fP.allOrNothingExcept;
        if (void 0 !== IP && wP.failures.some((PP => {
            let {
              name: JP
            } = PP;
            return null === JP || !IP.has(JP)
          })) || !0 === JP.wholeAtlas && wP.failures.some((PP => {
            let {
              name: JP
            } = PP;
            return null === JP || null !== lP(JP)
          }))) return !1;
        const {
          handOver: gP
        } = wP, jP = function(PP) {
          return PP.textures.reduce(((PP, JP) => PP + JP.byteLength), 0)
        }(gP) < this.keepBelow, yP = this.core.setTerrainTextures(gP.names, gP.textures, gP.sizes, jP ? void 0 : () => {
          !async function(PP, JP) {
            await JP;
            for (const {
                buffer: AP
              }
              of PP) {
              const PP = AP;
              var RP;
              if (!PP.detached) null === (RP = PP.transfer) || void 0 === RP || RP.call(PP, 0)
            }
          }(gP.textures, GP.heldUntil)
        });
        if (yP) {
          var zP;
          const PP = new Set(wP.failures.flatMap((PP => {
            let {
              name: JP
            } = PP;
            return null === JP ? [] : [JP]
          })));
          null === (zP = fP.onTaken) || void 0 === zP || zP.call(fP, jP ? gP : null, PP)
        }
        return yP
      }
    }
  },
  37030: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      h: () => jP,
      l: () => IP
    });
    var AP = RP(940),
      fP = RP(115),
      sP = RP(823),
      SP = RP(1049);
    const GP = new Set(["mali_bifrost"]);

    function lP() {
      return !1
    }

    function wP() {
      if (SP.h) return;
      const PP = (0, fP.pageOperatingSystem)();
      if ("android" !== PP && "windows" !== PP) return;
      if ("windows" === PP) {
        if ((0, SP.d)("webgl_default")) return;
        return PP => "qualcomm" === (0, fP.normaliseGpuVendor)((0, sP.b)(PP).vendor)
      }
      const JP = (0, AP.m)();
      return null !== JP && GP.has(JP) ? (0, SP.d)("bifrost_webgl2") ? void 0 : PP => (0, AP.k)((0, sP.b)(PP).vendor, JP) : (0, SP.d)("webgl_default") ? void 0 : lP
    }

    function IP(PP, JP) {
      return "override" === PP ? () => !0 : "setting" === PP ? gP : JP()
    }

    function gP(PP) {
      const {
        vendor: JP,
        architecture: RP
      } = (0, sP.b)(PP);
      return "powervr_rogue" !== (0, AP.f)(JP, RP) || "powervr_b_d" === (0, AP.m)()
    }
    async function jP(PP) {
      try {
        const JP = IP(PP ? "setting" : "default", wP),
          RP = navigator.gpu;
        if (void 0 === JP || JP === lP || void 0 === RP) return !1;
        const AP = await (0, sP.o)(RP, {
          seed: !1,
          compatibility: JP
        });
        return "string" !== typeof AP && AP.compatibility && !(0, sP.i)(AP.adapter)
      } catch (JP) {
        return console.error("WebGPU compatibility-mode adapter request failed.", JP), !1
      }
    }
  },
  39743: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      e: () => wP
    });
    var AP = RP(115),
      fP = RP(6006);
    const sP = "webgpuPipeline";

    function SP(PP) {
      return PP.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let GP = null;

    function lP() {
      if (null === GP) try {
        PP = (0, AP.getBrowserName)(), JP = (0, AP.getBrowserVersion)(), RP = (0, AP.getOperatingSystem)(), fP = (0, AP.getOperatingSystemVersion)(), GP = `${PP.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===JP?"unknown":SP(JP)}-${RP}${void 0===fP?"":`_${SP(fP)}`}`
      } catch (sP) {
        console.warn("The user agent couldn't be read for its browser code", sP), GP = "unknown"
      }
      var PP, JP, RP, fP;
      return GP
    }

    function wP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const JP = `WGPU-${lP()}`,
        AP = (PP, AP) => {
          const {
            reason: SP,
            message: GP
          } = AP, lP = String(GP);
          if ((0, fP.p)(SP, lP)) return;
          const wP = {
            pipeline: null !== PP && void 0 !== PP ? PP : "",
            reason: String(SP),
            browserMessage: lP
          };
          Promise.resolve().then((() => RP(39731))).then((PP => {
            let {
              reportCrash: RP
            } = PP;
            RP({
              kind: "coreError",
              code: JP,
              site: sP,
              fatal: !1,
              message: `${wP.pipeline} ${wP.reason}: ${wP.browserMessage}`,
              details: wP,
              error: AP
            })
          })).catch((PP => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", PP)
          }))
        },
        SP = PP.createRenderPipelineAsync;
      PP.createRenderPipelineAsync = function(PP) {
        return SP.call(this, PP).catch((JP => {
          throw AP(PP.label, JP), JP
        }))
      };
      const GP = PP.createComputePipelineAsync;
      PP.createComputePipelineAsync = function(PP) {
        return GP.call(this, PP).catch((JP => {
          throw AP(PP.label, JP), JP
        }))
      }
    }
  },
  39683: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      h: () => lP
    });
    var AP = RP(825);
    let fP = !1;

    function sP() {
      let PP = null;
      try {
        return PP = document.createElement("canvas").getContext("webgl2"), null !== PP
      } catch {
        return !1
      } finally {
        try {
          var JP, RP;
          null === (JP = PP) || void 0 === JP || null === (RP = JP.getExtension("WEBGL_lose_context")) || void 0 === RP || RP.loseContext()
        } catch {}
      }
    }

    function SP() {
      "hidden" === document.visibilityState && (fP = !1, document.removeEventListener("visibilitychange", SP))
    }

    function GP() {
      fP || "visible" !== document.visibilityState || !(0, AP.s)() && !sP() || (fP = !0, document.addEventListener("visibilitychange", SP))
    }

    function lP() {
      return fP || sP()
    }
  },
  8736: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => iP,
      f: () => WP,
      h: () => hP,
      j: () => TP
    });
    var AP = RP(8741);
    const fP = 8,
      sP = 3,
      SP = 1,
      GP = 2,
      lP = 4,
      wP = 8,
      IP = 16,
      gP = 32,
      jP = 64,
      vP = 128,
      yP = 256,
      zP = 512,
      pP = 1024,
      xP = 2048,
      LP = 16384,
      HP = 32768,
      ZP = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AP.l, AP.i];

    function nP(PP) {
      if (!PP) return 0;
      const JP = ZP.indexOf(PP);
      if (JP <= 0) throw new Error(`"${PP}" is not a shader pack hook function`);
      return JP
    }

    function DP(PP) {
      if (0 === PP) return null;
      const JP = ZP[PP];
      if (void 0 === JP) throw new Error(`${PP} is not a shader pack hook function id`);
      return JP
    }

    function TP(PP) {
      const JP = AP.c.length;
      return {
        strict: PP >= JP,
        program: AP.c[PP % JP]
      }
    }

    function hP(PP) {
      return Number(PP.strict) * AP.c.length + AP.c.indexOf(PP.program)
    }

    function aP(PP) {
      return "" === PP ? [] : PP.split(" ")
    }

    function YP(PP) {
      if (null === PP) return 0;
      if (PP === AP.l) return yP;
      if (PP === AP.i) return zP;
      throw new Error(`"${PP}" is not what bloxdSky calls`)
    }

    function iP(PP) {
      const JP = {
        variantFlags: new Uint16Array(fP),
        hooks: new Uint8Array(fP * sP),
        moduleCodes: Array(fP).fill(""),
        reads: Array(2 * fP).fill("")
      };
      for (const RP of PP) {
        const PP = hP(RP.key),
          AP = (PP, JP) => null === RP.hooks.surface || RP.reads.fragment.includes(PP) ? 0 : JP;
        JP.variantFlags[PP] = (RP.sceneDepth ? SP : 0) | (RP.movesVertices ? GP : 0) | (RP.sunShadow ? lP : 0) | (RP.airShadow ? wP : 0) | (RP.discards ? IP : 0) | AP("localPosition", gP) | AP("enchantSpeed", jP) | AP("enchantTier", vP) | YP(RP.sky) | (RP.noise ? pP : 0) | (RP.stars ? xP : 0) | (RP.texel ? LP : 0) | (RP.skyCells ? HP : 0), JP.hooks[PP * sP] = nP(RP.hooks.vertex), JP.hooks[PP * sP + 1] = nP(RP.hooks.surface), JP.hooks[PP * sP + 2] = nP(RP.hooks.light), JP.moduleCodes[PP] = RP.moduleCode, JP.reads[2 * PP] = RP.reads.vertex.join(" "), JP.reads[2 * PP + 1] = RP.reads.fragment.join(" ")
      }
      if (PP.some((PP => void 0 !== PP.retryModuleCode))) {
        const RP = Array(fP).fill("");
        for (const JP of PP) RP[hP(JP.key)] = JP.retryModuleCode ?? "";
        JP.moduleCodes.push(...RP)
      }
      return JP
    }

    function WP(PP) {
      const {
        hooks: JP,
        moduleCodes: RP,
        reads: gP
      } = PP;
      return Array.from(PP.variantFlags, ((PP, jP) => {
        const vP = jP * sP,
          ZP = RP[fP + jP];
        return {
          key: TP(jP),
          hooks: {
            vertex: DP(JP[vP]),
            surface: DP(JP[vP + 1]),
            light: DP(JP[vP + 2])
          },
          moduleCode: RP[jP],
          sceneDepth: 0 !== (PP & SP),
          sunShadow: 0 !== (PP & lP),
          airShadow: 0 !== (PP & wP),
          movesVertices: 0 !== (PP & GP),
          discards: 0 !== (PP & IP),
          sky: 0 !== (PP & yP) ? AP.l : 0 !== (PP & zP) ? AP.i : null,
          noise: 0 !== (PP & pP),
          stars: 0 !== (PP & xP),
          texel: 0 !== (PP & LP),
          skyCells: 0 !== (PP & HP),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(RP[jP]),
          reads: {
            vertex: aP(gP[2 * jP]),
            fragment: aP(gP[2 * jP + 1])
          },
          ...ZP ? {
            retryModuleCode: ZP
          } : {}
        }
      }))
    }
  },
  39813: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => HP,
      F: () => pP,
      I: () => xP,
      J: () => LP,
      b: () => fP,
      e: () => AP,
      f: () => zP,
      g: () => vP,
      k: () => ZP,
      l: () => IP,
      n: () => gP,
      q: () => sP,
      u: () => wP,
      w: () => GP,
      x: () => lP,
      z: () => SP
    });
    const AP = 3,
      fP = 0,
      sP = 1,
      SP = 2,
      GP = {
        uniform: 3,
        uj: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      lP = 10,
      wP = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      IP = {
        texture: 14,
        sampler: 15
      },
      gP = 256,
      jP = "BloxdPackInputs",
      vP = "bloxdPackInputs",
      yP = [{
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
      zP = 80;

    function pP() {
      const PP = yP.map((PP => {
          let {
            name: JP,
            type: RP
          } = PP;
          return `    ${JP}: ${RP},\n`
        })).join(""),
        JP = `@group(${AP})`,
        RP = IP;
      return `struct ${jP} {\n${PP}}\n${JP} @binding(${fP}) var<uniform> ${vP}: ${jP};\n${JP} @binding(${RP.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JP} @binding(${RP.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function xP() {
      const PP = new Uint8Array(gP * gP * 4);
      for (let JP = 0; JP < PP.length; JP++) {
        let RP = JP ^ JP >>> 16;
        RP = Math.imul(RP, 2146121005), RP ^= RP >>> 15, RP = Math.imul(RP, 2221713035), PP[JP] = (RP ^ RP >>> 16) >>> 24
      }
      return PP
    }

    function LP(PP, JP) {
      const RP = new DataView(PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, zP),
        [AP, fP, sP, SP, GP, lP] = yP;
      RP.setFloat32(AP.offset, JP.seconds, !0), RP.setUint32(fP.offset, JP.lit ? 1 : 0, !0);
      for (let wP = 0; wP < 3; wP++) RP.setInt32(sP.offset + 4 * wP, JP.renderOffset[wP], !0), RP.setFloat32(SP.offset + 4 * wP, JP.sunDirection[wP], !0), RP.setFloat32(GP.offset + 4 * wP, JP.eyePosition[wP], !0), RP.setFloat32(lP.offset + 4 * wP, JP.shadowDirection[wP], !0)
    }

    function HP(PP) {
      const JP = new Uint32Array(Math.max(1, PP.length));
      return PP.forEach(((PP, RP) => {
        let {
          id: AP,
          rotation: fP
        } = PP;
        JP[RP] = 65535 & AP | (3 & fP) << 16
      })), JP
    }
    const ZP = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8741: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      e: () => sP,
      i: () => SP,
      l: () => fP,
      o: () => wP,
      s: () => IP,
      t: () => GP,
      x: () => lP
    });
    const AP = ["terrain", "liquid", "model", "sky"],
      fP = "bloxdSkyLight",
      sP = "bloxdSky",
      SP = "bloxdDefaultSkyLight";

    function GP() {
      const PP = [];
      for (const JP of [!1, !0])
        for (const RP of AP) PP.push({
          strict: JP,
          program: RP
        });
      return PP
    }

    function lP(PP) {
      return `${PP.strict?"strict":"allow"}.${PP.program}`
    }

    function wP(PP) {
      return !PP.hooks.vertex && !PP.hooks.surface && !PP.hooks.light
    }

    function IP(PP, JP) {
      return "off" !== JP && (null === PP || PP.some((PP => PP.key.strict === ("strict" === JP) && !wP(PP))))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);