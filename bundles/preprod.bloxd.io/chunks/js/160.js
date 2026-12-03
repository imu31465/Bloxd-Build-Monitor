export const id = 160;
export const ids = [160];
export const modules = {
  36399: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      f: () => eI
    });
    var WI = sI(316),
      QI = sI(155),
      TI = sI(36405);

    function eI() {
      var II, RI, sI;
      return null !== (II = (0, WI.h)(null !== (RI = null === (sI = (0, QI.m)()) || void 0 === sI ? void 0 : sI.renderer) && void 0 !== RI ? RI : null, (0, QI.j)())) && void 0 !== II ? II : "unknown"
    }

    function gI(II, RI, sI, WI, QI) {
      const eI = null === RI ? "untimed" : `${Math.round(RI)} ms`;
      return `frames stalled, ${sI}, gpu ${(0,TI.e)(QI)}, blocking ${eI}, drawn ${Math.round(II)} ms apart, timers ${WI.timers}, timer gap ${Math.round(WI.longestGapMs)} ms`
    }
  },
  39256: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI
    });
    var WI = sI(10959),
      QI = sI(8238),
      TI = sI(39258);
    const eI = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      gI = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function MI(II, RI) {
      if (II instanceof QI.h) return {
        at: eI[RI],
        code: 0
      };
      const sI = (0, WI.g)(II),
        MI = "number" === typeof sI ? sI : 0;
      return null !== (0, TI.h)(MI).name ? {
        at: "refused",
        code: MI
      } : {
        at: gI[RI],
        code: MI
      }
    }
  },
  10959: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => eI,
      j: () => gI,
      k: () => OI,
      l: () => MI
    });
    var WI = sI(237),
      QI = sI(6128);

    function TI(II) {
      return eI(II) === WI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function eI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }

    function gI(II) {
      var RI;
      return null !== (RI = Object.keys(QI.b).find((RI => QI.b[RI] === II))) && void 0 !== RI ? RI : null
    }

    function MI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const OI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36405: (II, RI, sI) => {
    function WI(II) {
      return String(II).replace(/\d/g, (II => String.fromCharCode(97 + Number(II))))
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  39258: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      h: () => MI,
      k: () => eI,
      n: () => QI
    });
    var WI = sI(237);

    function QI(II) {
      const RI = II.endsWith(WI.q);
      return {
        text: (RI ? II.slice(0, -WI.q.length) : II) || null,
        dropsCache: RI
      }
    }
    const TI = "Either your internet isn't working or this is a bug.";

    function eI(II, RI) {
      const sI = MI(II);
      return null !== sI.name && "" === WI.e[sI.name].text && null !== RI ? RI : sI.reason
    }
    const gI = "You were removed from the game.";

    function MI(II) {
      var RI;
      let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const QI = null !== (RI = Object.keys(WI.e).find((RI => WI.e[RI].code === II))) && void 0 !== RI ? RI : null;
      if (null === QI) return {
        code: II,
        name: QI,
        reason: null !== sI && void 0 !== sI ? sI : `${TI}\nCode: ${II}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: eI,
        canReconnect: MI = !1
      } = WI.e[QI], OI = II === WI.e.outdatedVersion.code || II === WI.e.loadRecaptchaError.code;
      return {
        code: II,
        name: QI,
        reason: "" !== eI ? eI : null !== sI && void 0 !== sI ? sI : II === WI.e.gameOrPluginKick.code ? gI : `Code: ${II}`,
        canReconnect: MI,
        automaticallyReconnect: II === WI.e.customGameUpdated.code || II === WI.e.duplicateLobbyNameError.code,
        requiresRefresh: OI
      }
    }
  },
  39222: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      f: () => lI,
      j: () => eI,
      n: () => QI,
      q: () => gI,
      u: () => OI
    });
    class WI extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function QI(II) {
      return II instanceof RangeError && /call stack/i.test(II.message) || II instanceof Error && "InternalError" === II.name && /recursion/i.test(II.message)
    }
    const TI = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function eI(II) {
      var RI;
      return II instanceof WebAssembly.RuntimeError || II instanceof WI || QI(II) && TI.test(null !== (RI = II.stack) && void 0 !== RI ? RI : "")
    }

    function gI(II, RI) {
      if (eI(II)) throw II;
      console.error(RI, II)
    }

    function MI(II, RI, sI, QI, TI) {
      if (RI % QI !== 0 || RI + sI > II.byteLength) throw new WI(`${TI}: ${sI} bytes at ${RI}, ${QI}-aligned, outside ${II.byteLength} bytes of memory`)
    }

    function OI(II, RI, sI, WI, QI) {
      return 0 === sI ? null : (MI(RI, sI, WI * II.BYTES_PER_ELEMENT, II.BYTES_PER_ELEMENT, QI), new II(RI, sI, WI))
    }

    function lI(II, RI, sI, WI, QI) {
      return 0 === RI ? null : (MI(II, RI, sI, WI, QI), new DataView(II, RI, sI))
    }
  },
  39124: (II, RI, sI) => {
    sI.d(RI, {
      B: () => QR,
      C: () => yI,
      F: () => MR,
      H: () => gR,
      I: () => TR,
      L: () => lR,
      P: () => AR,
      S: () => HR,
      U: () => OR,
      X: () => eR,
      Z: () => cR,
      bb: () => FI,
      c: () => LI,
      e: () => pR,
      fb: () => XR,
      h: () => dR,
      hb: () => kR,
      j: () => ER,
      k: () => SR,
      lb: () => iI,
      o: () => qR,
      ob: () => mI,
      q: () => xR,
      s: () => bR,
      w: () => rR,
      y: () => sR
    });
    var WI = sI(406),
      QI = sI(309),
      TI = sI(316),
      eI = sI(30),
      gI = sI(4371),
      MI = sI(823),
      OI = sI(6013),
      lI = sI(4501),
      AI = sI(4537),
      cI = sI(117),
      zI = sI(157),
      JI = sI(404),
      qI = sI(43),
      XI = sI(397),
      wI = sI(145),
      EI = sI(766),
      kI = sI(873),
      bI = sI(389),
      xI = sI(155),
      SI = sI(148),
      HI = sI(6453),
      pI = sI(39132),
      vI = sI(928),
      KI = sI(39134),
      rI = sI(39138),
      dI = sI(36531),
      jI = sI(39143),
      nI = sI(39149);
    const ZI = "bloxd-webgpuOffAfterLoss",
      LI = "context:webgl",
      CI = "probe:threw";

    function FI(II) {
      return II.includes("Web page caused context loss and was blocked")
    }

    function iI() {
      const II = document.createElement("canvas");
      let RI = "";
      II.addEventListener("webglcontextcreationerror", (II => {
        RI = II.statusMessage
      }));
      try {
        var sI, WI;
        null === (sI = II.getContext("webgl")) || void 0 === sI || null === (WI = sI.getExtension("WEBGL_lose_context")) || void 0 === WI || WI.loseContext()
      } catch (QI) {
        return String(QI)
      }
      return RI
    }

    function mI(II) {
      let RI;
      try {
        RI = II.getContext("webgl", {
          powerPreference: xI.e
        })
      } catch {
        RI = null
      }
      if (null === RI) return null;
      let sI = null;
      try {
        const II = RI.getParameter(RI.MAX_TEXTURE_SIZE);
        sI = "number" === typeof II && II > 0 ? II : null
      } catch {
        sI = null
      }
      try {
        var WI;
        null === (WI = RI.getExtension("WEBGL_lose_context")) || void 0 === WI || WI.loseContext()
      } catch {}
      return sI
    }
    const VI = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function DI() {
      return "ios" === (0, cI.getOperatingSystem)() ? "ios" : "other"
    }
    const BI = "mali_valhall",
      tI = new Set(["nvidia_pre_turing"]),
      fI = new Set(["intel_gen7_8"]),
      YI = new Set(["intel_gen11"]);
    const UI = new Set(["powervr_rogue"]);

    function GI(II, RI, sI) {
      return VI.has(II) ? "android_arm" === II && RI === BI && "mobileAndroid" !== sI ? "webgpu_default" : "webgl_default" : null
    }

    function uI(II) {
      return function(II) {
        try {
          return II()
        } catch {
          return null
        }
      }((() => {
        var RI, sI, WI, eI;
        const gI = null !== (RI = null === (sI = II.info) || void 0 === sI ? void 0 : sI.vendor) && void 0 !== RI ? RI : "";
        return "windows" === (0, cI.getOperatingSystem)() && "" !== gI && "intel" !== (0, cI.normaliseGpuVendor)(gI) ? null : ((0, cI.seedGpuVendor)(gI), (0, kI.d)() ? "webgl_default" : GI((0, QI.h)(), (0, TI.d)(gI, null !== (WI = null === (eI = II.info) || void 0 === eI ? void 0 : eI.architecture) && void 0 !== WI ? WI : ""), zI.siteUsed))
      }))
    }

    function NI() {
      var II;
      return {
        gpu: null !== (II = navigator.gpu) && void 0 !== II ? II : null,
        webgl2: jI.i,
        webgl1: () => function(II) {
          let RI, sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.c;
          try {
            RI = II.getContext("webgl")
          } catch {
            RI = null
          }
          if (null === RI) return [LI];
          const WI = [];
          try {
            for (const QI of sI.extensions) null === RI.getExtension(QI) && WI.push(QI);
            for (const [QI, TI] of Object.entries(sI.limits)) {
              const II = RI[QI],
                sI = "number" === typeof II ? RI.getParameter(II) : null;
              ("number" !== typeof sI || sI < TI) && WI.push(`limit:${QI}`)
            }
            const II = RI.getShaderPrecisionFormat(RI.VERTEX_SHADER, RI.HIGH_FLOAT);
            (null === II || II.precision < sI.vertexHighFloatBits) && WI.push("precision:vertex_high_float")
          } catch {
            WI.push(CI)
          }
          try {
            var QI;
            null === (QI = RI.getExtension("WEBGL_lose_context")) || void 0 === QI || QI.loseContext()
          } catch {}
          return WI
        }(document.createElement("canvas")),
        webgl1First: () => oI((() => function(II, RI) {
          if ("chrome_os" !== II) return !1;
          const sI = RI();
          return null !== sI && UI.has((0, TI.e)(sI.vendor, sI.renderer))
        }((0, cI.getOperatingSystem)(), xI.x))),
        offAfterLoss: II => oI((() => II ? (0, XI.B)() : eI.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: bI.d,
        oldIntelDriver: II => oI((() => (0, wI.h)(II))),
        intelGen9: II => oI((() => (0, wI.v)(II))),
        storeIntelGen9Verdict: II => {
          qI.j.setItem(wI.R, II)
        },
        gpuClassWebGlArm: uI,
        storeGpuClassVerdict: II => {
          qI.j.setItem(wI.O, II)
        },
        gpuClassOnWebGl: II => (0, EI.c)(II),
        webGlDefaultFamily: II => {
          var RI;
          const sI = (0, TI.d)(II.vendor, II.architecture);
          return function(II, RI) {
            return fI.has(RI) || "chrome_os" === II && YI.has(RI)
          }(null !== (RI = (0, cI.pageOperatingSystem)()) && void 0 !== RI ? RI : "other", sI)
        },
        storeWebGlDefaultFamilyVerdict: II => {
          qI.j.setItem(wI.X, II)
        },
        override: () => aI(),
        claimed: () => {
          const II = PI((0, MI.n)());
          return "webgpu" === II && (0, kI.d)() ? null : II
        },
        webGpuSetting: () => {
          if ((0, kI.d)()) return null;
          const II = qI.j.getItem(WI.Dc);
          return "boolean" === typeof II ? II : null
        },
        heldBack: () => EI.g,
        storeHoldbackSpared: II => {
          qI.j.setItem(wI.L, II)
        },
        intelGen9OnWebGl: () => EI.j,
        XJ: () => oI((() => (0, AI.d)(cI.featureFlags.settings.canUseShaderPacks))),
        windows: () => oI((() => "windows" === (0, cI.getOperatingSystem)())),
        defaultCompatibility: dI.c
      }
    }

    function aI() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, gI.w)("render") && "webgl1" === (0, gI.s)("renderer")) return "webgl1";
      const RI = [() => new URLSearchParams(window.location.search).get(lI.d), () => qI.j.getItem(lI.g), () => {
        const RI = localStorage.getItem(ZI);
        return null !== RI && II && localStorage.removeItem(ZI), "1" === RI ? "webgl2" : null
      }];
      for (const sI of RI) {
        let II = null;
        try {
          II = PI(sI())
        } catch {}
        if (null !== II) return II
      }
      return null
    }

    function oI(II) {
      try {
        return II()
      } catch {
        return !1
      }
    }

    function PI(II) {
      return "lite" === II ? "webgpu" : "webgl2" === II || "babylon" === II ? "webgl" : null
    }

    function yI(II) {
      return "none" === II || "compatibility_mode" === II
    }
    async function hI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NI();
      const RI = await async function(II) {
        const RI = RR(II),
          {
            source: sI
          } = RI,
          WI = !RI.asked,
          QI = "gpu" in RI && RI.heldBack,
          eI = function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return QI && !yI(II) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: sI
            } : {
              reason: II,
              adapter: RI,
              source: sI
            }
          };
        if (!("gpu" in RI)) return eI(RI.refused);
        let gI;
        try {
          gI = await (0, vI.o)((0, SI.n)(RI.gpu, {
            compatibility: IR(II, RI)
          }), vR, `requestAdapter didn't settle in ${vR/1e3} s`)
        } catch {
          return eI("adapter_error")
        }
        if ("string" === typeof gI) return eI(gI);
        const {
          adapter: MI,
          compatibility: OI
        } = gI, lI = (0, SI.d)(MI);
        if ((0, SI.g)(MI)) return eI("software_adapter", lI);
        const AI = II.windows() && function(II) {
          return tI.has((0, TI.d)(II.vendor, II.architecture))
        }(lI);
        if (II.storeHoldbackSpared(AI), QI && !AI) return eI("webgl_holdback");
        const cI = II.intelGen9(MI);
        II.storeIntelGen9Verdict(cI);
        const zI = cI ? null : II.gpuClassWebGlArm(MI);
        II.storeGpuClassVerdict(null !== zI && void 0 !== zI && zI);
        const JI = II.webGlDefaultFamily(lI);
        if (II.storeWebGlDefaultFamilyVerdict(JI), WI && II.oldIntelDriver(MI)) return eI("old_intel_driver", lI);
        if ("default" === sI && cI && II.intelGen9OnWebGl()) return eI("intel_gen9", lI);
        if ("default" === sI && null !== zI && II.gpuClassOnWebGl(zI)) return eI("gpu_class_webgl", lI);
        if ("default" === sI && JI) return eI("gpu_wasm_arm", lI);
        return eI(OI ? "compatibility_mode" : "none", lI)
      }(II);
      if (yI(RI.reason)) return {
        backend: "webgpu",
        ...RI
      };
      const sI = "webgl1" === II.override(),
        WI = "not_requested" === RI.reason && ("override" === RI.source || "claim" === RI.source),
        QI = !sI && !WI && II.webgl1First();
      if (!sI && !QI && II.webgl2()) return {
        backend: "webgl",
        ...RI
      };
      const eI = II.webgl1();
      return 0 === eI.length ? {
        backend: "webgl1",
        ...RI
      } : QI && II.webgl2() ? {
        backend: "webgl",
        ...RI
      } : {
        missing: eI
      }
    }

    function IR(II, RI) {
      let {
        source: sI,
        asked: WI
      } = RI;
      return WI || "default" === sI ? (0, dI.i)(WI, II.defaultCompatibility) : void 0
    }

    function RR(II) {
      const RI = II.override(),
        sI = II.webGpuSetting(),
        WI = null === RI && !0 !== sI && II.XJ(),
        QI = null !== RI || null !== sI || WI ? null : II.claimed(),
        TI = null !== RI ? "override" : !0 === sI ? "setting" : WI ? "pack" : !1 === sI ? "setting" : null !== QI ? "claim" : "default",
        eI = function(II) {
          return "override" === II || "setting" === II
        }(TI);
      if ("webgl" === RI || "webgl1" === RI || "webgl" === QI || "setting" === TI && !1 === sI) return {
        source: TI,
        asked: eI,
        refused: "not_requested"
      };
      if (!II.gpu) return {
        source: TI,
        asked: eI,
        refused: "no_webgpu_api"
      };
      const gI = "default" === TI && II.heldBack();
      if (gI && !II.windows()) return {
        source: TI,
        asked: eI,
        refused: "webgl_holdback"
      };
      const MI = eI ? null : II.offAfterLoss("pack" === TI) ? "off_after_loss" : II.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== MI ? {
        source: TI,
        asked: eI,
        refused: gI ? "webgl_holdback" : MI
      } : {
        source: TI,
        asked: eI,
        heldBack: gI,
        gpu: II.gpu
      }
    }

    function sR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...NI(),
          override: () => aI(!1)
        },
        RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cI.isWebKit,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DI;
      try {
        if (!RI()) return !1;
        const WI = RR(II);
        if (!("gpu" in WI) || WI.heldBack) return !1;
        const QI = "default" === WI.source ? GI(sI(), "apple", zI.siteUsed) : null;
        return null === QI || !II.gpuClassOnWebGl(QI)
      } catch (WI) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", WI), !1
      }
    }
    let WR = !1;
    async function QR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NI();
      if (null === II) return null;
      const sI = await hI(RI);
      return WR = !("missing" in sI) && "webgpu" === sI.backend && "claim" === sI.source, "missing" in sI ? sI : {
        ...sI,
        load: II[sI.backend]
      }
    }
    async function TR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NI().gpu,
        WI = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== II.backend) return !1;
      const QI = JR(II, RI, "indirectDraws", "off", "on");
      if (null !== QI) return QI;
      if (null !== II.adapter && (0, wI.z)(II.adapter, WI)) return !0;
      if (null === sI) return !1;
      try {
        var TI;
        const II = await (0, vI.o)(sI.requestAdapter({
          powerPreference: "low-power"
        }).then((async II => (null !== II && await (0, SI.f)(II), II))), vR, `the low-power requestAdapter didn't settle in ${vR/1e3} s`);
        return (0, wI.z)(null !== (TI = null === II || void 0 === II ? void 0 : II.info) && void 0 !== TI ? TI : {}, WI)
      } catch (eI) {
        return eI instanceof vI.i
      }
    }

    function eR(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, cI.pageOperatingSystem)();
      if ("webgpu" !== II.backend) return !1;
      const QI = JR(II, RI, "terrainFetch", "texture", "storage");
      return null !== QI ? QI : null !== II.adapter && ((0, wI.p)(II.adapter, sI) || (0, wI.n)(II.adapter, WI))
    }

    function gR(II, RI) {
      if ("webgpu" !== II.backend) return !1;
      const sI = JR(II, RI, "skyOrder", "early", "last");
      return null !== sI ? sI : null !== II.adapter && (0, TI.d)(II.adapter.vendor, II.adapter.architecture) === BI
    }

    function MR(II, RI) {
      if ("webgpu" !== II.backend) return !1;
      const sI = JR(II, RI, "uploadCopies", "off", "on");
      return null !== sI ? sI : null !== II.adapter && "powervr_rogue" === (0, TI.d)(II.adapter.vendor, II.adapter.architecture)
    }

    function OR(II, RI, sI) {
      if ("webgpu" !== II.backend) return !1;
      const WI = JR(II, RI, "sceneDepth", "off", "on");
      return null !== WI ? WI : null !== II.adapter && (0, wI.s)(II.adapter, sI)
    }

    function lR(II, RI) {
      return "webgl" === II.backend ? JR(II, RI, "instancedTerrain", "1", "0") : null
    }

    function AR(II, RI) {
      return "webgl" === II.backend ? JR(II, RI, "lifeformFold", "1", "0") : null
    }

    function cR(II, RI) {
      return "webgpu" !== II.backend || RI && (null === II.adapter || !(0, XI.E)(II.adapter))
    }

    function zR(II, RI, sI, WI) {
      const QI = new URLSearchParams(RI).get(sI),
        TI = null !== QI && void 0 !== QI ? QI : null === II ? null : (0, MI.i)(sI);
      return null !== TI && WI(TI) ? (WR ||= null === QI && "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), TI) : null
    }

    function JR(II, RI, sI, WI, QI) {
      const TI = zR(II, RI, sI, (II => II === WI || II === QI));
      return null === TI ? null : TI === WI
    }

    function qR(II) {
      return null !== II && "missing" in II
    }

    function XR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !kR(),
        sI = arguments.length > 2 ? arguments[2] : void 0;
      return RI ? function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI.b,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const WI = "start_failed" === II || "pipeline_failed" === II,
            QI = (0, nI.j)(II, sI),
            TI = RI.turnOffWebGpuAfterDeviceLoss(WI ? "visible" : (0, XI.j)((0, JI.h)()), WI, QI);
          return WR && (0, MI.y)("webgpuLoss"), RI.isWebGpuOffAfterLoss() && "webgpu" === PI(qI.j.getItem(lI.g)) && qI.j.removeItem(lI.g), (0, gI.w)("webgpuloss") && (0, OI.e)((RI => {
            var sI;
            RI.noteWebGpuLoss("wasm", TI ? II : `${II}, which storage didn't keep`, null !== (sI = QI.message) && void 0 !== sI ? sI : null)
          })), TI
        } catch {
          return !1
        }
      }(II, eI.b, sI) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const wR = "framePacing";

    function ER(II, RI) {
      const sI = zR("webgpu" === (null === RI || void 0 === RI ? void 0 : RI.backend) ? RI : null, II, wR, (II => /^\d{1,9}$/.test(II)));
      return null === sI ? void 0 : Number(sI)
    }

    function kR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === PI(new URLSearchParams(II).get(lI.d))
      } catch {
        return !1
      }
    }

    function bR(II) {
      return !!xR(II) || II instanceof Error && !(II instanceof WebAssembly.RuntimeError) && II.message.startsWith(`${HI.k.RenderSurfaceUnusable}:`)
    }

    function xR(II) {
      const {
        name: RI,
        message: sI
      } = null !== II && void 0 !== II ? II : {};
      return "InvalidStateError" === RI && "string" === typeof sI && sI.startsWith("GPUDevice.")
    }

    function SR(II) {
      const RI = II;
      return "function" === typeof RI.qeI && "function" === typeof RI.EeI ? RI : null
    }

    function HR(II) {
      return "function" === typeof II.Tw ? II : null
    }
    const pR = "openRenderer";
    const vR = 5e3,
      KR = 15e3;

    function rR(II, RI, sI, WI, QI, TI) {
      return (0, vI.o)(function(II, RI, sI, WI, QI, TI) {
        const eI = (0, KI.e)(II, RI, (() => II.Tw(sI, WI, QI, TI.indirectHangs, TI.storagePullBreaks, TI.splitPassBreaks, TI.earlySky, TI.instancedTerrain, TI.cellLight, TI.framesAhead, TI.webGpuRestores, TI.bufferCopiesCrash, TI.khrWarmLinks, TI.heldFrames, TI.lifeformFold))),
          {
            firstVertex: gI
          } = TI;
        return void 0 === gI ? eI : eI.then((II => ((0, rI.c)(sI, gI), II)))
      }(II, RI, sI, WI, QI, TI), KR, `${HI.k.RenderSurfaceUnusable}: the renderer didn't open in ${KR/1e3} s`, jR)
    }
    async function dR(II, RI, sI, WI, QI, TI) {
      if ("function" !== typeof II.VgI) throw new Error("this core has no set_renderer");
      const eI = await rR(RI, pR, sI, QI, WI, TI);
      try {
        II.VgI(eI)
      } catch (gI) {
        throw jR(eI), gI
      }
    }

    function jR(II) {
      try {
        II.free()
      } catch {}
    }
  },
  39295: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    const WI = {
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
  39191: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI,
      h: () => qI,
      k: () => cI,
      n: () => AI
    });
    const WI = 2e3,
      QI = "unavailable";
    let TI = () => Promise.resolve().then((() => sI(2260))),
      eI = null,
      gI = null,
      MI = OI();

    function OI() {
      let II = () => {};
      return {
        promise: new Promise((RI => {
          II = () => {
            RI(null)
          }
        })),
        resolve: II
      }
    }

    function lI() {
      if (null === eI) {
        const II = TI();
        eI = II, II.then((RI => {
          eI === II && (gI = RI)
        }), (() => {
          eI === II && (eI = null)
        }))
      }
      return eI
    }

    function AI() {
      lI().catch((() => {}))
    }

    function cI() {
      MI.resolve()
    }

    function zI(II, RI, sI, WI) {
      if (null === II) return {
        errorKind: RI,
        fingerprint: QI,
        dedupe: `${RI}|${WI}`
      };
      const {
        fingerprint: TI
      } = II.clientErrorKey(RI, sI, WI);
      return {
        errorKind: RI,
        fingerprint: TI,
        dedupe: TI
      }
    }

    function JI(II, RI, sI, WI) {
      return null === gI ? WI ? (AI(), zI(null, II, RI, sI)) : null : zI(gI, II, RI, sI)
    }
    async function qI(II, RI, sI) {
      let QI;
      const TI = new Promise((II => {
        QI = setTimeout((() => {
          II(null)
        }), WI)
      }));
      try {
        return zI(await Promise.race([lI(), TI, MI.promise]), II, RI, sI)
      } catch {
        return zI(null, II, RI, sI)
      } finally {
        clearTimeout(QI)
      }
    }
  },
  39186: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BUILT_IN_ANIMATIONS_SITE: () => RR,
      CAMERA_DIRECTOR_SITE: () => gR,
      CORE_ERRORS_SITE: () => UI,
      EVENT_OVERFLOW_SITE: () => IR,
      FIRST_VIEW_SITE: () => QR,
      GraphicsLostError: () => Ts,
      JOIN_SITE: () => uI,
      LEAVE_SITE: () => NI,
      MAIN_THREAD_SITE: () => TR,
      MODEL_FEED_SITE: () => aI,
      MODEL_POOL_SITE: () => oI,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => lR,
      NON_FATAL_REPORTS_PER_SESSION: () => jR,
      PREVIEW_ANIMATIONS_SITE: () => hI,
      RENDER_RELOAD_SITE: () => yI,
      REQUEST_DEVICE_SITE: () => eR,
      TEXTURE_NAMES_SITE: () => PI,
      TEXTURE_PACK_FEED_SITE: () => sR,
      TEXTURE_PACK_SWAP_SITE: () => WR,
      TurnstilePageError: () => ws,
      WASM_LOAD_SITE: () => GI,
      countRenderLost: () => RW,
      crashError: () => iR,
      crashReportsSettled: () => uR,
      deviceLossFields: () => yR,
      deviceLossWords: () => Ps,
      flushCrashReports: () => UR,
      joinFailureCode: () => Es,
      loadRecoveryCode: () => ls,
      lokiTransport: () => zR,
      modelFailureCode: () => vs,
      readTrap: () => Rs,
      renderLoss: () => IW,
      renderReloadMessage: () => ys,
      reportCameraDirectorFault: () => us,
      reportCoreErrors: () => oR,
      reportCrash: () => mR,
      reportDataLoadFailure: () => gW,
      reportDisconnect: () => Hs,
      reportDroppedRequiredLimits: () => cs,
      reportEventOverflow: () => Cs,
      reportFirstViewNoTerrain: () => ts,
      reportFirstViewUnshown: () => fs,
      reportLightFault: () => ms,
      reportLoadRecovery: () => As,
      reportLoadReload: () => qs,
      reportMainStall: () => Ys,
      reportMemoryShed: () => Ds,
      reportModelFailure: () => Ks,
      reportModelPoolFailure: () => rs,
      reportModelsModuleRetry: () => ds,
      reportNoBackendRetry: () => Ms,
      reportPageJoinFailure: () => bs,
      reportReconnectGaveUp: () => ps,
      reportRenderRecovery: () => tR,
      reportRenderReload: () => QW,
      reportReplayFault: () => Gs,
      reportStaleBuildReload: () => OW,
      reportStoppedCore: () => Ws,
      reportTerrainTextureFailure: () => TW,
      reportTexturePackFeedLoadFailure: () => Zs,
      reportTexturePackKeptOut: () => Ls,
      reportUnstreamedCoreLoad: () => Xs,
      reportUnusedSeat: () => Ss,
      reportWorkerLost: () => Fs,
      reportWorkerStartTimeout: () => Us,
      reportWorldgenGaveUp: () => Vs,
      reportWorldgenLoadFailure: () => ns,
      reportWorldgenWorkerLost: () => is,
      resetCrashReports: () => NR,
      setCrashAdPreload: () => SR,
      setCrashBackend: () => xR,
      setCrashScreen: () => ER,
      setCrashTransport: () => XR,
      showCrash: () => ss,
      showJoinFailure: () => ks,
      showUnsupported: () => es,
      unknownSkyWords: () => aR,
      unsupportedCrashScreen: () => gs,
      warmCrashCounts: () => DR
    });
    var WI = sI(1326),
      QI = sI(1697),
      TI = sI(222),
      eI = sI(1686),
      gI = sI(1611),
      MI = sI(2276),
      OI = sI(316),
      lI = sI(2273),
      AI = sI(5698),
      cI = sI(39191),
      zI = sI(6446),
      JI = sI(39200),
      qI = sI(36405),
      XI = sI(2925),
      wI = sI(36399),
      EI = sI(5865),
      kI = sI(157),
      bI = sI(155),
      xI = sI(2931),
      SI = sI(8238),
      HI = sI(928),
      pI = sI(39217),
      vI = sI(39242),
      KI = sI(39247),
      rI = sI(39249),
      dI = sI(39254),
      jI = sI(39172),
      nI = sI(2868),
      ZI = sI(2872),
      LI = sI(39275),
      CI = sI(39244),
      FI = sI(39290),
      iI = sI(39303),
      mI = sI(777),
      VI = sI(5170),
      DI = sI(38879),
      BI = sI(39134),
      tI = sI(38888),
      fI = sI(39306);
    const YI = "[bloxd-wasm-client]",
      UI = "coreErrors",
      GI = "wasmLoad",
      uI = "join",
      NI = "leave",
      aI = "modelFeed",
      oI = "modelWorkerPool",
      PI = "textureNames",
      yI = "renderReload",
      hI = "previewAnimations",
      IR = "eventOverflow",
      RR = "builtInAnimations",
      sR = "texturePackFeed",
      WR = "texturePackSwap",
      QR = "firstView",
      TR = "mainThread",
      eR = "requestDevice",
      gR = "cameraDirector",
      MR = 300,
      OR = 64,
      lR = 8;
    let AR = 0;
    const cR = new Set,
      zR = (II, RI) => {
        const sI = HR[II.kind],
          WI = {
            backend: kR,
            adPreload: bR
          };
        if (null === sI) return void JR(II, RI, WI, null);
        const QI = (0, cI.e)(sI, II.message, II.code, II.fatal);
        null === QI ? YR("Loki", (async () => {
          JR(II, RI, WI, await (0, cI.h)(sI, II.message, II.code))
        })) : JR(II, RI, WI, QI)
      };

    function JR(II, RI, sI, WI) {
      let {
        backend: QI,
        adPreload: TI
      } = sI;
      const {
        kind: eI,
        code: MI,
        site: OI,
        fatal: AI,
        details: cI
      } = II;
      if (!AI)
        if (null === WI || (0, lI.c)(WI.errorKind) || cR.has(WI.dedupe)) {
          if (AR >= lR) return;
          AR++
        } else cR.add(WI.dedupe);
      const zI = {
        ...cI,
        kind: eI,
        code: MI,
        site: OI,
        fatal: String(AI),
        backend: QI
      };
      TI && (zI.adPreload = "true"), null !== WI && (zI.errorKind = WI.errorKind, zI.fingerprint = WI.fingerprint), RI instanceof Error && "string" === typeof RI.stack && (zI.causeStack = RI.stack.slice(0, 2e3)), (0, gI.rq)(iR(II, RI), zI)
    }
    let qR = zR;

    function XR(II) {
      const RI = qR;
      return qR = II, RI
    }
    let wR = () => {};

    function ER(II) {
      const RI = wR;
      return wR = II, RI
    }
    let kR = "unpicked",
      bR = !1;

    function xR(II) {
      kR = II
    }

    function SR(II) {
      bR = II
    }
    const HR = {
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
      pR = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      vR = new Set(["unstreamedLoad"]),
      KR = new Set(["linkCensus", "linksReadAfterView"]);

    function rR(II) {
      return KR.has(II) || vR.has(II)
    }
    let dR = !1;
    const jR = 20,
      nR = new Map;
    let ZR = 0,
      LR = 0;
    const CR = new Set,
      FR = new Set;

    function iR(II, RI) {
      const sI = Object.assign(new Error(`${II.code}: ${II.message}`), {
        name: "WasmClientCrash",
        cause: null !== RI && void 0 !== RI ? RI : void 0
      });
      return RI instanceof Error && RI.stack && (sI.stack = RI.stack), sI
    }

    function mR(II) {
      var RI, WI;
      const {
        kind: QI,
        code: TI,
        site: eI,
        fatal: gI,
        message: OI,
        error: lI
      } = II, AI = !1 !== II.toTransport && !vR.has(QI), cI = !gI && AI && !KR.has(QI), zI = {
        kind: QI,
        code: TI,
        site: eI,
        fatal: gI,
        message: OI,
        details: null !== (RI = II.details) && void 0 !== RI ? RI : {}
      }, JI = `${TI}@${eI}${void 0===II.instance?"":`#${II.instance}`}${gI?"!":""}`, qI = (null !== (WI = nR.get(JI)) && void 0 !== WI ? WI : 0) + 1;
      if (nR.set(JI, qI), 1 === qI && (rR(QI) || fR((() => {
          const RI = II.countAs;
          void 0 === RI || CR.has(RI.errorKind) ? (0, MI.g)(QI, TI, OI) : (0, MI.f)(RI.errorKind, RI.code, `${RI.error.name}: ${RI.error.message}`)
        }))), void 0 !== II.countAs && 1 === qI && BR(II.countAs), qI > 1 ? 0 === (qI & qI - 1) && fR((() => {
          console.warn(`${YI} ${TI} at ${eI} reported ${qI} times`)
        })) : cI && ZR >= jR ? fR((() => {
          console.warn(`${YI} ${QI} ${TI} at ${eI}: ${OI} (not sent: the session's ${jR} went)`, zI.details, null !== lI && void 0 !== lI ? lI : "")
        })) : (cI && ZR++, function(II, RI, WI, QI) {
          var TI, eI;
          const {
            kind: gI,
            code: OI,
            site: lI,
            fatal: AI,
            message: cI,
            details: zI
          } = II;
          fR((() => {
            (AI ? console.error : console.warn)(`${YI} ${gI} ${OI} at ${lI}: ${cI}`, zI, null !== RI && void 0 !== RI ? RI : "")
          }));
          const JI = pR[gI],
            qI = null !== (TI = null !== (eI = HR[gI]) && void 0 !== eI ? eI : JI) && void 0 !== TI ? TI : null;
          QI || null === qI || VR((async () => {
            const {
              reportCappedWasmFailure: RI,
              reportUncappedWasmFailure: WI,
              reportWasmFailure: QI
            } = await sI.e(236).then((() => sI(36396))), TI = KR.has(gI) ? WI : void 0 === JI ? QI : RI, eI = function(II) {
              let {
                kind: RI,
                site: sI,
                fatal: WI,
                details: QI
              } = II;
              if ("crash" !== RI) return;
              return {
                ...QI,
                site: sI,
                fatal: String(WI)
              }
            }(II), lI = () => {
              void 0 === eI ? TI(qI, cI, OI) : TI(qI, cI, OI, eI)
            };
            rR(gI) ? (0, MI.b)(lI) : lI()
          }));
          WI && fR((() => {
            qR(II, RI)
          }))
        }(zI, lI, AI, void 0 !== II.countAs)), gI) {
        var XI;
        const RI = null !== (XI = II.screen) && void 0 !== XI ? XI : {
          text: (0, iI.h)(zI, !0),
          reload: !0,
          stillBlocked: null
        };
        fR((() => {
          wR(RI)
        }))
      }
      return zI
    }

    function VR(II) {
      YR("counts", (async () => {
        const {
          peekVisitSessionId: RI
        } = await Promise.resolve().then((() => sI(795)));
        null !== RI() && (await II(), dR = !0)
      }))
    }

    function DR() {
      Promise.all([Promise.resolve().then((() => sI(795))), sI.e(236).then((() => sI(36396)))]).catch((II => {
        console.warn(`${YI} the counts' modules didn't load ahead`, II)
      }))
    }

    function BR(II) {
      CR.has(II.errorKind) || (CR.add(II.errorKind), VR((async () => {
        const {
          reportClientError: RI
        } = await Promise.resolve().then((() => sI(2254)));
        RI(II.errorKind, II.error, II.code, !0, void 0, II.fields)
      })))
    }

    function tR(II, RI) {
      YR("render_lost", (async () => {
        const [{
          reportClientError: WI
        }, {
          CAPPED_COUNTS_VISIT_CAP: QI
        }] = await Promise.all([Promise.resolve().then((() => sI(2254))), sI.e(236).then((() => sI(36396)))]);
        WI("render_lost", RI, II, !0, QI)
      }))
    }

    function fR(II) {
      try {
        II()
      } catch (RI) {
        try {
          console.warn(`${YI} could not send a report`, RI)
        } catch {}
      }
    }

    function YR(II, RI) {
      try {
        const sI = RI().catch((RI => {
          console.warn(`${YI} could not send the report to ${II}`, RI)
        })).finally((() => {
          FR.delete(sI)
        }));
        FR.add(sI)
      } catch (sI) {
        console.warn(`${YI} could not send the report to ${II}`, sI)
      }
    }
    async function UR(II) {
      let RI;
      (0, cI.k)();
      const sI = new Promise((sI => {
        RI = setTimeout(sI, II)
      }));
      await Promise.race([GR(), sI]), clearTimeout(RI)
    }
    async function GR() {
      if (await Promise.allSettled([...FR]), dR) try {
        const {
          flushClientAnalyticsEvents: II
        } = await Promise.resolve().then((() => sI(1887)));
        await II()
      } catch (II) {
        console.warn(`${YI} could not send the counts`, II)
      }
    }
    async function uR() {
      for (; FR.size > 0;) await Promise.allSettled([...FR])
    }

    function NR() {
      nR.clear(), ZR = 0, dR = !1, AR = 0, cR.clear(), LR = 0, CR.clear(), (0, JI.s)()
    }

    function aR(II) {
      const RI = "object" === typeof II && null !== II ? II.type : II;
      return "string" !== typeof RI ? "sky not named" : `sky ${JSON.stringify(Array.from(RI).slice(0,OR).join(""))}`
    }

    function oR(II, RI, sI, WI) {
      LR += RI;
      for (const {
          code: gI,
          detail: MI
        }
        of II) {
        var QI, TI, eI;
        const II = (0, zI.qe)(gI),
          RI = (0, JI.f)(gI, MI),
          OI = RI ? "CORE-RenderLinkPending" : `CORE-${II}`,
          lI = (0, JI.b)(gI, MI),
          AI = null === WI || void 0 === WI ? void 0 : WI(gI, MI),
          cI = void 0 !== (null === lI || void 0 === lI ? void 0 : lI.gpuDetails),
          XI = cI ? null === (QI = (0, bI.u)()) || void 0 === QI ? void 0 : QI.renderer : void 0,
          wI = cI ? ` ${(0,JI.k)()}` : "",
          EI = Array.from([XI && `gpu ${(0,qI.e)(XI)}`, AI].filter(Boolean).join("; ")).slice(0, MR).join(""),
          kI = `core error ${II}${null!==(TI=null===lI||void 0===lI?void 0:lI.words)&&void 0!==TI?TI:""}${wI}${EI?`: ${EI}`:""}`,
          xI = {
            errorCode: String(gI),
            detail: String(MI),
            droppedBefore: String(LR),
            wasmBuild: sI.wasm,
            clientVersion: sI.client,
            ...null === lI || void 0 === lI ? void 0 : lI.gpuDetails,
            ...yR(gI, MI)
          };
        null !== lI && (0, JI.p)(lI) ? fR((() => {
          console.warn(`${YI} coreError ${OI}: ${kI} (not sent: the session's render warnings of its kind went)`, xI)
        })) : PR(gI) ? fR((() => {
          console.warn(`${YI} coreError ${OI}: ${kI} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, xI)
        })) : mR({
          kind: RI ? "recovered" : Is(gI, MI),
          code: OI,
          site: UI,
          fatal: !1,
          message: kI,
          details: xI,
          instance: null !== (eI = null === lI || void 0 === lI ? void 0 : lI.instance) && void 0 !== eI ? eI : hR(gI, MI)
        })
      }
    }

    function PR(II) {
      if (II !== zI.G.AudioUnknownSound && II !== zI.G.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: RI,
        lobbyName: sI
      } = (0, eI.b)();
      return null !== RI && (!!(0, WI.k)(RI) || II === zI.G.AudioUnknownSound && (0, QI.j)(RI, sI))
    }

    function yR(II, RI) {
      if (II !== zI.G.RenderDeviceLost) return;
      const sI = RI >>> zI.P.LINKS_IN_FLIGHT_SHIFT & zI.P.LINKS_IN_FLIGHT_MAX,
        WI = RI >>> zI.P.OLDEST_LINK_SHIFT & zI.P.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(sI),
        oldestLinkMs: String(WI * zI.P.OLDEST_LINK_UNIT_MS)
      }
    }

    function hR(II, RI) {
      return II === zI.G.RenderDeviceLost && 0 !== (RI & zI.P.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Is(II, RI) {
      return II === zI.G.JobsHeapGaveUp ? "meshHeap" : (0, JI.g)(II, RI) ? "linksReadAfterView" : (0, JI.c)(II, RI) ? "linkCensus" : "coreError"
    }

    function Rs(II) {
      return (0, DI.k)(II instanceof BI.d ? II.trap : II, nI.w, nI.W)
    }

    function ss(II, RI, sI) {
      return Qs(II, RI, sI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Ws(II, RI, sI) {
      return Qs(II, RI, sI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Qs(II, RI, sI, WI, QI) {
      let {
        memoryDetails: TI = {},
        memoryStep: eI
      } = WI;
      const {
        code: gI,
        details: MI,
        message: OI
      } = (0, pI.Q)(II, RI), lI = [];
      Object.assign(MI, (0, tI.d)(II.error)), null !== sI && (MI.trapKind = sI.kind, null !== sI.panic && (MI.panic = (0, DI.h)(sI.panic)), sI.refusedBytes > 0 && (MI.refusedAllocation = String(sI.refusedBytes)), lI.push((0, DI.o)(sI.kind, sI.refusedBytes))), void 0 !== eI && lI.push(`memory=${eI}`);
      const AI = II.error instanceof Ts;
      return AI && (0, mI.E)(), mR({
        kind: "crash",
        code: gI,
        site: II.site,
        fatal: QI,
        message: [...lI, OI].join("; "),
        details: {
          ...MI,
          ...TI,
          ...void 0 === eI ? {} : {
            memoryStep: eI
          }
        },
        error: II.error,
        screen: AI ? gs("graphicsLost") : void 0
      })
    }
    class Ts extends Error {}

    function es(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== II && (0, mI.E)(), mR({
        kind: "unsupported",
        code: RI,
        site: GI,
        fatal: !0,
        message: sI,
        details: {
          ...WI,
          cause: II,
          status: RI
        },
        screen: gs(II)
      })
    }

    function gs(II) {
      const RI = (0, TI.w)(kI.siteUsed),
        sI = (0, iI.s)(II, RI),
        WI = "noContext" === II || "graphicsLost" === II ? (0, iI.l)(II, RI) : null;
      return {
        text: sI,
        reload: "general:tryAgain" === sI.confirm,
        stillBlocked: WI
      }
    }

    function Ms(II, RI, sI) {
      return mR({
        kind: "recovered",
        code: "reprobed" === II ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: GI,
        fatal: !1,
        message: sI,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: RI,
          step: II
        }
      })
    }
    const Os = 9;

    function ls(II) {
      const RI = "recovered" === II.outcome ? "recovered" : "gave_up",
        sI = "load" === II.step ? `wasm_load_${RI}${II.oom?"_oom":""}` : `no_context_${RI}`;
      return "recovered" === II.outcome ? `${sI}_t${Math.min(II.tries,Os)}` : "load" === II.step ? `${sI}_${II.stage}` : sI
    }

    function As(II) {
      const {
        step: RI,
        outcome: sI,
        tries: WI,
        detail: QI,
        details: TI = {}
      } = II, eI = "load" === II.step ? {
        stage: II.stage,
        ...II.oom ? {
          oom: "true"
        } : {}
      } : {};
      return mR({
        kind: "recovered",
        code: ls(II),
        site: GI,
        fatal: !1,
        message: QI,
        details: {
          ...TI,
          step: RI,
          outcome: sI,
          tries: String(WI),
          ...eI
        }
      })
    }

    function cs(II) {
      return mR({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: eR,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: II.join(",")
        }
      })
    }
    const zs = "reload=wasm";

    function qs(II, RI, sI) {
      return mR({
        kind: "unsupported",
        code: RI,
        site: GI,
        fatal: !1,
        message: [zs, sI].join("; "),
        details: {
          cause: II,
          status: RI,
          fallback: "wasmReload"
        }
      })
    }

    function Xs() {
      const {
        code: II,
        message: RI
      } = VI.e;
      return mR({
        kind: "unstreamedLoad",
        code: II,
        site: GI,
        fatal: !1,
        message: RI
      })
    }
    class ws extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Es(II) {
      return II instanceof rI.m ? 0 === II.code ? "JOIN-matchmake" : `JOIN-${II.code}` : II instanceof rI.e ? 0 === II.code ? `JOIN-${II.stage}` : `JOIN-${II.stage}-${II.code}` : II instanceof KI.d ? "JOIN-gameCode" : II instanceof ws ? "JOIN-turnstilePage" : II instanceof rI.t ? "JOIN-trafficCheck" : II instanceof SI.h ? "JOIN-timeout" : "JOIN-network"
    }

    function ks(II, RI) {
      const sI = (0, tI.k)(II),
        WI = {
          wasmBuild: RI.wasm,
          clientVersion: RI.client
        },
        QI = II instanceof ws ? {
          text: (0, iI.n)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        TI = (0, dI.d)(II),
        eI = "expected" !== TI;
      return mR({
        kind: "join",
        code: Es(II),
        site: uI,
        fatal: !0,
        message: sI,
        details: WI,
        error: II,
        screen: QI,
        toTransport: eI,
        instance: TI
      })
    }

    function bs(II, RI, sI) {
      var WI;
      const QI = (0, dI.d)(II),
        TI = {
          cause: (II instanceof rI.e || II instanceof rI.m) && null !== (WI = II.serverText) && void 0 !== WI ? WI : "",
          sinceJoinStart: (0, xI.e)(sI.sinceJoinStartMs),
          game: sI.game,
          ...(0, xI.n)(),
          wasmBuild: RI.wasm,
          clientVersion: RI.client
        };
      return mR({
        kind: "pageJoin",
        code: Es(II),
        site: uI,
        fatal: !1,
        message: (0, tI.k)(II),
        details: TI,
        error: II,
        toTransport: "unrecognised" === QI,
        instance: QI
      })
    }
    const xs = {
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

    function Ss(II, RI) {
      let {
        unused: sI,
        answered: WI,
        uB: QI
      } = II;
      const {
        code: TI,
        message: eI
      } = xs[sI], gI = {
        unused: sI,
        answered: String(WI),
        uB: String(QI),
        wasmBuild: RI.wasm,
        clientVersion: RI.client
      };
      return mR({
        kind: "seat",
        code: TI,
        site: uI,
        fatal: !1,
        message: eI,
        details: gI
      })
    }

    function Hs(II, RI, sI) {
      var WI;
      let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (WI = II.name) && void 0 !== WI ? WI : String(II.code);
      const TI = {
          closeCode: String(II.code),
          recognised: String(null !== II.name),
          closeReason: sI.closeReason,
          sinceJoined: (0, xI.e)(sI.sinceJoinedMs),
          game: sI.game,
          ...(0, xI.n)(),
          wasmBuild: RI.wasm,
          clientVersion: RI.client
        },
        eI = null === II.name && !(0, xI.h)(II.code);
      return mR({
        kind: "disconnect",
        code: QI,
        site: NI,
        fatal: !1,
        message: "Left room",
        details: TI,
        toTransport: eI
      })
    }

    function ps(II, RI) {
      const sI = {
        ...(0, XI.n)(II),
        wasmBuild: RI.wasm,
        clientVersion: RI.client
      };
      return mR({
        kind: "disconnect",
        code: `reconnect-${II.reason}`,
        site: uI,
        fatal: !1,
        message: "Reconnect failed",
        details: sI
      })
    }

    function vs(II) {
      return II.error instanceof ZI.i ? `MODEL-${II.error.status}` : II.error instanceof LI.j ? "MODEL-ring" : "MODEL-network"
    }

    function Ks(II, RI) {
      const sI = vs(II),
        WI = `model file ${II.file} ${II.startup?"(startup) ":""}could not load`,
        QI = {
          file: String(II.file),
          url: II.url,
          wasmBuild: RI.wasm,
          clientVersion: RI.client
        };
      return mR({
        kind: II.startup ? "model" : "modelLate",
        code: sI,
        site: aI,
        fatal: II.startup,
        message: WI,
        details: QI,
        error: II.error
      })
    }

    function rs(II, RI) {
      const sI = {
        wasmBuild: RI.wasm,
        clientVersion: RI.client
      };
      return mR({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: oI,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: sI,
        error: II
      })
    }

    function ds(II, RI, sI) {
      const WI = {
        delayMs: String(RI),
        wasmBuild: sI.wasm,
        clientVersion: sI.client
      };
      II instanceof ZI.i && (WI.status = String(II.status));
      return mR({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: oI,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: WI,
        error: II
      })
    }

    function ns(II, RI) {
      const sI = {
        wasmBuild: RI.wasm,
        clientVersion: RI.client
      };
      return mR({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: pI.L,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: sI,
        error: II
      })
    }

    function Zs(II, RI) {
      const sI = {
        wasmBuild: RI.wasm,
        clientVersion: RI.client
      };
      return mR({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: sR,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: sI,
        error: II
      })
    }

    function Ls(II, RI, sI, WI) {
      const QI = {
        wasmBuild: WI.wasm,
        clientVersion: WI.client
      };
      return mR({
        kind: "texturePackKeptOut",
        code: (0, AI.h)("wasm", II, RI),
        site: WR,
        fatal: !1,
        message: RI.detail,
        details: QI,
        error: sI
      })
    }

    function Cs(II, RI) {
      const {
        frames: sI,
        acks: WI,
        mask: QI,
        outcome: TI
      } = II, eI = {
        frames: String(sI),
        acks: String(WI),
        mask: String(QI),
        outcome: null !== TI && void 0 !== TI ? TI : "resynced",
        wasmBuild: RI.wasm,
        clientVersion: RI.client
      };
      return mR({
        kind: "recovered",
        code: "rejoined" === TI ? "CORE-eventOverflowRejoin" : "failed" === TI ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: IR,
        fatal: !1,
        message: `the event buffer refused records in ${sI} frames`,
        details: eI
      })
    }

    function Fs(II, RI, sI) {
      return mR({
        kind: "recovered",
        code: "CORE-workerLost",
        site: II,
        fatal: !1,
        message: `a ${II} worker was lost`,
        details: {
          reason: RI,
          wasmBuild: sI.wasm,
          clientVersion: sI.client
        }
      })
    }

    function is(II, RI, sI, WI) {
      const QI = {
          reason: II,
          pageBuild: WI.build,
          pageAgeMin: String(Math.floor(WI.ageMs / 6e4)),
          wasmBuild: sI.wasm,
          clientVersion: sI.client
        },
        TI = RI ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return mR({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: pI.L,
        fatal: !1,
        message: TI,
        details: QI
      })
    }

    function ms(II, RI, sI) {
      const WI = {
        wasmBuild: sI.wasm,
        clientVersion: sI.client
      };
      return mR({
        kind: "recovered",
        code: II,
        site: pI.t,
        fatal: !1,
        message: RI,
        details: WI
      })
    }

    function Vs(II, RI) {
      const sI = {
        lastReason: II,
        wasmBuild: RI.wasm,
        clientVersion: RI.client
      };
      return mR({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: pI.L,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: sI
      })
    }

    function Ds(II, RI, sI) {
      return mR({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: pI.r,
        fatal: !1,
        message: `${(0,jI.A)(II)}: the session shed load`,
        details: {
          cause: II,
          ...RI,
          wasmBuild: sI.wasm,
          clientVersion: sI.client
        }
      })
    }

    function Bs(II, RI, sI, WI) {
      var QI, TI;
      return {
        game: II,
        cause: RI,
        census: null === sI ? "none" : JSON.stringify(sI),
        gpu: null !== (QI = null === (TI = (0, bI.u)()) || void 0 === TI ? void 0 : TI.renderer) && void 0 !== QI ? QI : "",
        browser: (0, JI.k)(),
        wasmBuild: WI.wasm,
        clientVersion: WI.client
      }
    }

    function ts(II, RI, sI, WI) {
      const QI = (0, JI.n)(),
        TI = {
          ...Bs(II, RI, sI, WI),
          renderWarned: String(QI)
        },
        eI = `first view drew no whole terrain in ${CI.f/1e3} s, ${RI}${QI?", render warned":""}`;
      return mR({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: QR,
        fatal: !1,
        message: eI,
        details: TI
      })
    }

    function fs(II, RI, sI, WI, QI) {
      const TI = {
          ...Bs(II, sI.cause, WI, QI),
          waitedMs: String(Math.round(RI.waitedMs)),
          visibleMs: String(Math.round(RI.visibleMs)),
          drawnMs: String(Math.round(RI.drawnMs)),
          frames: String(RI.frames),
          renderPending: String(sI.renderPending),
          viewWait: null === sI.wait ? "none" : sI.wait.slice(0, 6).join(",")
        },
        eI = (0, vI.j)(RI, sI);
      return mR({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: QR,
        fatal: !1,
        message: eI,
        details: TI
      })
    }

    function Ys(II, RI, sI, WI, QI) {
      const TI = (0, wI.f)(),
        eI = (0, wI.b)(II, RI, sI, WI, TI),
        gI = {
          gpuModel: TI,
          wasmBuild: QI.wasm,
          clientVersion: QI.client
        };
      return mR({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: TR,
        fatal: !1,
        message: eI,
        details: gI
      })
    }

    function Us(II, RI, sI) {
      return mR({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: II,
        fatal: !1,
        message: `a ${II} worker did not start`,
        details: {
          waitedMs: String(Math.round(RI)),
          wasmBuild: sI.wasm,
          clientVersion: sI.client
        }
      })
    }

    function Gs(II, RI, sI) {
      return mR({
        kind: "recovered",
        code: "CORE-replayFault",
        site: II,
        fatal: !1,
        message: `the replay's ${II} failed`,
        details: {
          wasmBuild: sI.wasm,
          clientVersion: sI.client
        },
        error: RI
      })
    }

    function us(II, RI) {
      const sI = {
          wasmBuild: RI.wasm,
          clientVersion: RI.client
        },
        WI = II instanceof Error ? II.message : String(II);
      return mR({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: gR,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: sI,
        instance: WI,
        error: II
      })
    }
    const Ns = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function as(II) {
      if (0 === II) return "none";
      const RI = [60, 600, 3600].find((RI => II < RI));
      return void 0 === RI ? "ge3600" : `lt${RI}`
    }

    function os(II, RI) {
      return null === II ? "unbound" : (0, EI.k)(RI - II)
    }

    function Ps(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (II & zI.P.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (II & zI.P.LINKS_RUNNING) ? "links running" : "", `frames ${(0,qI.e)(as(II&zI.P.FRAMES))}`, `up ${(0,qI.e)(os(RI,sI))}`].filter(Boolean).join(", ")
    }

    function ys(II, RI, sI) {
      const WI = "lost" === RI && void 0 !== sI ? ` (${sI})` : "";
      return `the ${II} ${Ns[RI]}${WI}`
    }
    const hs = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function IW(II, RI, sI, WI) {
      var QI;
      let {
        restoreLost: TI = !1,
        adapterRemembered: eI = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const MI = null === sI || void 0 === sI ? void 0 : sI.message,
        OI = "pipeline_failed" === RI ? RI : sI instanceof HI.i ? "timeout" : (0, EI.u)("frames_refused" === RI, "string" === typeof MI ? MI : ""),
        lI = null === WI.boundAtMs ? "unbound" : `up${(0,EI.h)(gI-WI.boundAtMs)}`,
        AI = null === WI.adapter ? "no adapter" : (0, EI.r)(WI.adapter),
        cI = `${!0===WI.indirectHangs?" ih":""}${!0===WI.restoresSkipped?" nr":""}${TI?" rl":""}${eI?" ar":""}`,
        zI = `${OI} ${(0,HI.l)()?"hidden":"visible"} ${lI}${cI} ${AI}`;
      if ("webgpu" !== II || "lost" !== RI && "frames_refused" !== RI) return {
        detail: zI,
        count: void 0
      };
      return {
        detail: zI,
        count: {
          errorKind: "render_lost",
          error: new Error(zI),
          code: (0, EI.E)(OI, null !== (QI = WI.boundAtMs) && void 0 !== QI ? QI : gI, gI).code,
          fields: {
            renderBackend: fI.b.webgpu
          }
        }
      }
    }

    function RW(II, RI, sI) {
      const {
        count: WI
      } = IW("webgpu", II, RI, sI);
      void 0 !== WI && BR(WI)
    }
    const sW = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function WW(II) {
      var RI;
      return null !== (RI = II instanceof Error ? II.reason : void 0) && void 0 !== RI ? RI : ""
    }

    function QW(II, RI, WI) {
      var QI, TI, eI, gI, MI;
      let {
        from: lI,
        cause: AI = "lost",
        restoreLost: cI = !1,
        adapterRemembered: zI = !1,
        error: XI,
        context: wI = hs,
        session: bI = sW
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, xI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: SI,
        count: HI
      } = IW(II, AI, XI, wI, {
        restoreLost: cI,
        adapterRemembered: zI
      }, xI), pI = {
        reloadFrom: null !== lI && void 0 !== lI ? lI : "",
        losses: String(RI),
        cause: AI,
        detail: SI,
        vendor: null !== (QI = null === (TI = wI.adapter) || void 0 === TI ? void 0 : TI.vendor) && void 0 !== QI ? QI : "",
        architecture: null !== (eI = null === (gI = wI.adapter) || void 0 === gI ? void 0 : gI.architecture) && void 0 !== eI ? eI : "",
        indirectHangs: String(wI.indirectHangs),
        restoresSkipped: String(wI.restoresSkipped),
        restoreLost: String(cI),
        adapterRemembered: String(zI),
        lossReason: WW(XI),
        samples: String(bI.samples),
        sunShadows: String(bI.sunShadows),
        renderDistance: String(bI.renderDistance),
        gpuFamily: null !== (MI = (0, OI.b)()) && void 0 !== MI ? MI : "",
        browser: (0, JI.k)(),
        siteUsed: kI.siteUsed,
        wasmBuild: WI.wasm,
        clientVersion: WI.client
      }, vI = "webgpu" !== II && void 0 !== lI ? function(II, RI, sI, WI) {
        return `: ${II}, ${RI?"restore lost":"not restored"}, up ${(0,qI.e)(os(sI,WI))}`
      }(lI, cI, wI.boundAtMs, xI) : "", KI = `${ys(II,AI)}${vI}`, rI = mR({
        kind: "recovered",
        code: "CORE-renderLost",
        site: yI,
        fatal: !1,
        message: KI,
        details: pI,
        error: XI,
        countAs: HI
      });
      return YR("ga", (async () => {
        const {
          logError: RI
        } = await Promise.resolve().then((() => sI(4653))), WI = `${EI.e["webgpu"===II?"WebGPU":"WebGL2"]}\n Error: ${SI}`;
        RI("warning", WI), RI("error", WI)
      })), rI
    }

    function TW(II, RI) {
      var sI, WI;
      const QI = null === II.name ? "TEXTURE-sources" : null === II.url ? "TEXTURE-nourl" : II.error instanceof FI.e ? `TEXTURE-${II.error.status}` : "TEXTURE-network",
        TI = null === II.name ? "terrain textures could not load" : `terrain texture ${II.name} could not load`,
        eI = {
          texture: null !== (sI = II.name) && void 0 !== sI ? sI : "",
          url: null !== (WI = II.url) && void 0 !== WI ? WI : "",
          wasmBuild: RI.wasm,
          clientVersion: RI.client
        };
      return mR({
        kind: "terrainTexture",
        code: QI,
        site: pI.K,
        fatal: !1,
        message: TI,
        details: eI,
        error: II.error
      })
    }
    const eW = {
      previewAnimations: {
        site: hI,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: RR,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function gW(II, RI, sI, WI) {
      const {
        site: QI,
        prefix: TI,
        name: eI
      } = eW[II], {
        stage: gI,
        error: MI
      } = sI;
      return mR({
        kind: II,
        code: "decode" === gI ? null === MI ? `${TI}-decode` : `${TI}-trap` : MI instanceof ZI.i ? `${TI}-${MI.status}` : `${TI}-network`,
        site: QI,
        fatal: !1,
        message: "decode" === gI ? `${eI} did not decode` : `${eI} could not load`,
        details: {
          url: RI,
          wasmBuild: WI.wasm,
          clientVersion: WI.client
        },
        error: MI
      })
    }
    const MW = "staleBuild";

    function OW(II, RI, sI) {
      const WI = {
          failedSite: II.site,
          url: II.url,
          from: II.from,
          sameBuild: String(II.from === RI),
          reloadMs: String(Math.max(0, Date.now() - II.at)),
          wasmBuild: sI.wasm,
          clientVersion: sI.client
        },
        QI = `reloaded into a newer build after ${II.site} failed to load: ${II.error}`;
      return mR({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: MW,
        fatal: !1,
        message: QI,
        details: WI
      })
    }
  },
  39244: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      f: () => QI,
      j: () => eI,
      k: () => MI
    });
    var WI = sI(6453);
    const QI = 3e4,
      TI = 900;

    function eI(II, RI) {
      const sI = null === II ? 0 : RI - II;
      return sI <= TI ? sI : 0
    }
    class gI {
      constructor(II) {
        this.cA = II, this.waitedMs = 0, this.lastMs = null
      }
      frame(II, RI) {
        return !!RI || (this.waitedMs += eI(this.lastMs, II), this.lastMs = II, !(this.waitedMs < QI) && (this.cA(), !0))
      }
    }

    function MI(II, RI) {
      return 0 === (II & WI.W.ChunkRequested) ? "no_chunk_request" : 0 === (II & WI.W.ChunkStored) ? "chunk_not_stored" : 0 === (II & WI.W.MeshLanded) ? "not_meshed" : null === RI ? "no_frame_drawn" : 0 === RI.terrainParts ? "no_terrain_parts" : RI.terrainCompiling > 0 ? "terrain_compiling" : RI.terrainOpaque + RI.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39242: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      f: () => eI,
      j: () => lI
    });
    var WI = sI(226),
      QI = sI(39244);
    const TI = ["view", "startup", "skipped"];

    function eI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
      return 0 === II.clientWidth || 0 === II.clientHeight || 0 === RI.width || 0 === RI.height
    }

    function gI(II) {
      if (null === II) return "none";
      const [RI, sI, WI, QI] = II, TI = [
        ["link", RI],
        ["terrain", sI],
        ["GO", WI],
        ["other", QI]
      ];
      let eI = "none",
        gI = 0;
      for (const [MI, OI] of TI) OI > gI && (eI = MI, gI = OI);
      return eI
    }
    class MI {
      constructor(II) {
        this.gap = II, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(II, RI) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = II, RI || this.pageShown(II))
      }
      pageShown(II) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = II, this.gap.restart(II))
      }
      animationFrame(II, RI, sI) {
        !this.open || null === this.visibleFromMs || II <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === RI ? this.gap.paced() : "skipped" === RI ? this.undrawn.skipped++ : "none" === RI && this.undrawn[sI ? "startup" : "view"]++)
      }
      frame(II) {
        this.open && (this.drawnMs += (0, QI.j)(this.lastFrameMs, II), this.lastFrameMs = II, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(II, RI) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const sI = null === this.visibleFromMs ? null : this.gap.words(!1, RI);
        return this.gap.stop(), {
          end: II,
          waitedMs: Math.max(RI - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(RI - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: sI
        }
      }
    }

    function OI(II) {
      return II < 5e3 ? "brief" : II < 15e3 ? "short" : II < 6e4 ? "long" : "very_long"
    }

    function lI(II, RI) {
      var sI, QI;
      const eI = [...null === II.page ? [] : II.page.split(" "), ...TI.filter((RI => II.undrawn[RI] > 0)).map((II => `undrawn:${II}`)), ...RI.canvasEmpty ? ["canvas:empty"] : []],
        MI = [
          ["", `first view unshown, ${RI.cause}, ended ${II.end}`],
          [", ", 0 === II.visibleMs ? "visible none" : `visible ${OI(II.visibleMs)}`],
          [", ", 0 === II.frames ? "no frames" : `drew ${OI(II.drawnMs)}`], ...eI.map(((II, RI) => [0 === RI ? ", " : " ", II])), [", ", `waited ${OI(II.waitedMs)}`],
          [", ", RI.bound ? "bound" : "unbound"], ...RI.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", RI.startupLoaded ? "startup in" : "startup out"],
          [", ", RI.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${gI(RI.wait)}${(null!==(sI=null===(QI=RI.wait)||void 0===QI?void 0:QI[4])&&void 0!==sI?sI:0)>0?" gapped":""}`]
        ];
      let lI = "";
      for (const [TI, gI] of MI) {
        const II = lI + TI + gI;
        if (II.length > WI._) break;
        lI = II
      }
      return lI
    }
  },
  39247: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      g: () => wI,
      k: () => qI,
      l: () => XI,
      m: () => cI,
      o: () => zI,
      s: () => lI,
      w: () => AI,
      z: () => JI
    });
    class WI extends Error {
      constructor(II) {
        super(`the join's code did not load: ${II instanceof Error?II.message:String(II)}`, {
          cause: II
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === II || void 0 === II ? void 0 : II.request
      }
    }
    let QI = null,
      TI = null,
      eI = null;
    const gI = [];
    let MI = null;

    function OI(II, RI) {
      try {
        II(RI)
      } catch (sI) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", sI)
      }
    }

    function lI() {
      return MI
    }

    function AI(II) {
      gI.push(II), null !== MI && OI(II, MI)
    }

    function cI(II) {
      return QI ??= Promise.all([sI.e(92), sI.e(123), sI.e(95), sI.e(176), sI.e(99), sI.e(242), sI.e(281), sI.e(122), sI.e(266), sI.e(140), sI.e(269), sI.e(102), sI.e(334), sI.e(241), sI.e(335), sI.e(101), sI.e(55), sI.e(191), sI.e(229), sI.e(114), sI.e(141), sI.e(307), sI.e(76)]).then((() => sI(45500))).then((RI => {
        RI.loadAudio(II), MI = RI;
        for (const II of gI) OI(II, RI);
        return RI
      })).catch((II => {
        throw QI = null, II
      })), QI
    }
    async function zI(II, RI) {
      try {
        const sI = await cI(II);
        await sI.loadClientGame(RI)
      } catch (sI) {
        throw new WI(sI)
      }
    }

    function JI(II, RI) {
      TI = {
        running: II,
        shell: RI
      }
    }

    function qI() {
      return eI
    }
    async function XI(II) {
      const RI = TI;
      if ((null === RI || void 0 === RI ? void 0 : RI.running) !== II) throw new Error("the core's session has ended");
      const sI = await cI(RI.shell.audio).catch((II => {
        throw new WI(II)
      }));
      if (null !== eI) return eI;
      if (TI !== RI || II.isStopped) throw new Error("the core stopped while the game code loaded");
      if (eI = sI.startGameHost(II, RI.shell), null === eI) throw new Error("the core's shared tables didn't read, so the game can't start");
      return eI
    }

    function wI() {
      null !== eI && (null !== MI ? MI.endGameHost(eI) : eI.closeGame()), eI = null, TI = null
    }
  },
  39132: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = {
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
  39249: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI,
      f: () => TI,
      j: () => eI,
      k: () => QI,
      m: () => zI,
      n: () => lI,
      o: () => MI,
      r: () => cI,
      t: () => AI,
      w: () => gI
    });
    var WI = sI(2302);
    const QI = new Uint8Array([12]),
      TI = 2e3,
      eI = 257;

    function gI(II) {
      const RI = new Uint8Array(4);
      return new DataView(RI.buffer).setUint32(0, II, !0), RI
    }
    class MI extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class OI extends Error {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(II), this.stage = RI, this.code = sI, this.serverText = WI, this.socketOpened = QI, this.name = "JoinError"
      }
    }
    class lI extends Error {
      constructor(II) {
        super(II), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class AI extends Error {
      constructor(II) {
        super((0, WI.g)(II), {
          cause: II
        }), this.name = "TrafficCheckError"
      }
    }
    class cI extends Error {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(II, {
          cause: sI
        }), this.networkLost = RI, this.httpStatus = WI, this.name = "SeatRequestError"
      }
    }
    class zI extends Error {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(II), this.code = RI, this.serverText = sI, this.name = "MatchmakeError"
      }
    }
  },
  39254: (II, RI, sI) => {
    sI.d(RI, {
      c: () => zI,
      d: () => cI,
      e: () => JI
    });
    var WI = sI(4190),
      QI = sI(2931),
      TI = sI(39256),
      eI = sI(8238),
      gI = sI(39258),
      MI = sI(39249),
      OI = sI(39263);
    const lI = "seat reservation expired.",
      AI = "early_leave";

    function cI(II) {
      if (II instanceof eI.h) return "expected";
      if (II instanceof MI.r) return II.networkLost ? "expected" : "unrecognised";
      if (II instanceof MI.e) {
        if ("closed" === II.stage && (0 === II.code || (0, QI.h)(II.code))) return "expected";
        if ("roomError" === II.stage && (II.serverText === lI || II.serverText === AI)) return "expected"
      }
      return II instanceof MI.e || II instanceof MI.m ? null === (0, gI.h)(II.code).name ? "unrecognised" : "known" : (0, WI.f)(II) ? "expected" : II instanceof MI.t || II instanceof OI.c ? "known" : "unrecognised"
    }

    function zI(II) {
      return II instanceof eI.h ? "timedOut" : "expected" !== cI(II) || (0, WI.f)(II) || II instanceof MI.e && 1001 === II.code ? void 0 : "failed"
    }

    function JI(II) {
      return II instanceof MI.e && "attach" !== II.stage ? (0, TI.b)(II, "closed" !== II.stage || II.socketOpened ? "socket" : "socket_unopened") : II instanceof MI.r ? {
        at: "seat_lost",
        code: II.httpStatus
      } : II instanceof MI.m || II instanceof eI.h ? (0, TI.b)(II, II instanceof eI.h ? II.leg : "seat") : void 0
    }
  },
  39275: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      d: () => OI,
      g: () => zI,
      j: () => AI
    });
    var WI = sI(2872),
      QI = sI(6446),
      TI = sI(39277),
      eI = sI(39286),
      gI = sI(38888);
    const MI = 395,
      OI = 2147483648,
      lI = new Uint8Array(0);
    class AI extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class cI extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class zI {
      constructor(II, RI, sI) {
        var WI, QI, eI, gI;
        let MI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = II, this.build = RI, this.onFailure = sI, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.gA = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (WI = MI.fetchFile) && void 0 !== WI ? WI : II => (0, TI.h)(II), this.onWritten = null !== (QI = MI.onWritten) && void 0 !== QI ? QI : null, this.onTaken = null !== (eI = MI.onTaken) && void 0 !== eI ? eI : null, this.onPackFileFailed = null !== (gI = MI.onPackFileFailed) && void 0 !== gI ? gI : null, this.startupLeft = new Set(II.startup);
        for (const TI of II.startup) this.request(TI)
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
      drawnUrl(II) {
        return this.drawn.get(II)
      }
      request(II) {
        const RI = this.pending.get(II);
        if (!0 === (null === RI || void 0 === RI ? void 0 : RI.ask)) return;
        const sI = this.xA(II, !0);
        sI.recheck = void 0 !== RI;
        const WI = this.drawn.get(II);
        if (void 0 !== WI) return sI.GO = !0, sI.recheck = !0, void this.fetch(II, sI, WI);
        this.fetchWanted(II, sI)
      }
      async refresh() {
        const II = ++this.refreshes,
          RI = new Set;
        for (const eI of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const II of eI) 0 === (II & TI.g) && RI.add(II);
        const sI = [...RI];
        let WI;
        try {
          WI = await Promise.all(sI.map((II => this.wanted(II))))
        } catch {
          return null
        }
        if (II !== this.refreshes) return null;
        const QI = {
          resent: 0,
          refetched: 0,
          delivered: sI.filter((II => this.drawn.has(II))).length
        };
        return sI.forEach(((II, RI) => {
          const {
            url: sI,
            inPlaceOf: TI
          } = WI[RI], eI = this.pending.get(II);
          if (void 0 !== eI) {
            if (eI.GO || void 0 === eI.url) return void(eI.recheck = !0);
            if (eI.url === sI) return;
            QI.refetched++;
            const RI = this.xA(II, eI.ask);
            return RI.recheck = eI.recheck, void this.fetch(II, RI, sI, TI)
          }
          const gI = this.written.get(II);
          void 0 === gI ? this.drawn.get(II) !== (null !== sI && void 0 !== sI ? sI : void 0) && (QI.resent++, this.fetch(II, this.xA(II, !1), sI, TI)) : gI.url !== (null !== sI && void 0 !== sI ? sI : "") && (gI.attempt.recheck = !0)
        })), QI
      }
      taken(II, RI) {
        const sI = new Set,
          WI = new Set;
        for (const QI of Array.from(RI)) 0 === (QI & OI) ? sI.add(QI) : WI.add((QI & ~OI) >>> 0);
        for (const [QI, TI] of this.written) TI.seq > II || (this.written.delete(QI), sI.has(TI.seq) ? this.refusedFile(QI, TI) : this.takenFile(QI, TI, !TI.empty && !WI.has(TI.seq)))
      }
      takenFile(II, RI, sI) {
        const {
          attempt: WI
        } = RI;
        if (sI) {
          var QI;
          this.drawn.set(II, RI.url), this.undrawn.delete(II), void 0 !== WI.inPlaceOf ? this.refusedPack.set(II, WI.inPlaceOf) : WI.GO || this.refusedPack.delete(II), null === (QI = this.onTaken) || void 0 === QI || QI.call(this, II, !0);
          const sI = this.pending.get(II);
          if (!0 === (null === sI || void 0 === sI ? void 0 : sI.GO) && sI.url !== RI.url) {
            const sI = this.xA(II, !0);
            sI.GO = !0, sI.recheck = !0, this.fetch(II, sI, RI.url)
          }
        } else {
          var TI;
          this.drawn.has(II) || this.undrawn.add(II), null === (TI = this.onTaken) || void 0 === TI || TI.call(this, II, !1)
        }
        WI.recheck && this.resendIfChanged(II)
      }
      refusedFile(II, RI) {
        var sI, WI;
        if (null === (sI = this.onTaken) || void 0 === sI || sI.call(this, II, !1), this.refusedPack.set(II, RI.url), this.pending.has(II)) return void(null === (WI = this.onPackFileFailed) || void 0 === WI || WI.call(this, II, JI(RI.url)));
        const QI = this.xA(II, RI.attempt.ask);
        QI.recheck = RI.attempt.recheck, this.afterRefusal(II, QI, RI.url)
      }
      async afterRefusal(II, RI, sI) {
        var WI;
        let QI;
        try {
          QI = await this.wanted(II)
        } catch (TI) {
          return void(this.pending.get(II) === RI && this.giveUp(II, RI, sI, TI))
        }
        this.pending.get(II) === RI && (QI.inPlaceOf !== sI ? RI.ask || (null !== (WI = QI.url) && void 0 !== WI ? WI : void 0) !== this.drawn.get(II) ? this.fetch(II, RI, QI.url, QI.inPlaceOf) : this.pending.delete(II) : this.fallBack(II, RI, sI, JI(sI)))
      }
      xA(II, RI) {
        const sI = {
          url: void 0,
          ask: RI,
          GO: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(II, sI);
        for (let WI = this.ready.length - 1; WI >= 0; WI--) this.ready[WI].file === II && this.ready.splice(WI, 1);
        return sI
      }
      async wanted(II) {
        const RI = await this.files.url(II);
        return null !== RI && this.refusedPack.get(II) === RI ? {
          url: await this.files.shippedUrl(II),
          inPlaceOf: RI
        } : {
          url: RI,
          inPlaceOf: void 0
        }
      }
      fetchWanted(II, RI) {
        const sI = this.files.url(II);
        sI instanceof Promise ? sI.then((sI => {
          this.fetchFound(II, RI, sI)
        }), (sI => {
          this.pending.get(II) === RI && this.giveUp(II, RI, "", sI)
        })) : this.fetchFound(II, RI, sI)
      }
      fetchFound(II, RI, sI) {
        null !== sI && this.refusedPack.get(II) === sI ? Promise.resolve(this.files.shippedUrl(II)).then((WI => {
          this.fetch(II, RI, WI, sI)
        }), (WI => {
          this.pending.get(II) === RI && this.giveUp(II, RI, sI, WI)
        })) : this.fetch(II, RI, sI)
      }
      fetch(II, RI, sI, WI) {
        this.pending.get(II) === RI && (RI.url = sI, RI.inPlaceOf = WI, null !== sI ? this.load(II, RI, sI) : this.buildFile(II, RI, "", lI))
      }
      load(II, RI, sI) {
        const WI = this.gA.get(II);
        (null === WI || void 0 === WI ? void 0 : WI.url) !== sI ? this.fetchFile(sI).then((WI => {
          var QI, TI;
          this.pending.get(II) === RI && (this.keptTotal += WI.byteLength - (null !== (QI = null === (TI = this.gA.get(II)) || void 0 === TI ? void 0 : TI.glb.byteLength) && void 0 !== QI ? QI : 0), this.gA.set(II, {
            url: sI,
            glb: WI
          }), this.buildFile(II, RI, sI, WI))
        }), (WI => {
          this.pending.get(II) === RI && this.fallBack(II, RI, sI, WI)
        })) : this.buildFile(II, RI, sI, WI.glb)
      }
      buildFile(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const eI = WI.byteLength > 0 && (0, TI.k)(sI) ? (II | TI.c) >>> 0 : II;
        this.queueRecord(II, RI, sI, WI, this.build(eI, WI), QI)
      }
      queueRecord(II, RI, sI, WI, TI, gI) {
        TI.then((TI => {
          if (this.pending.get(II) !== RI) return;
          if (QI.r + (0, QI.Ge)(TI.byteLength) > QI.Wc) return void this.ringRefused(II, RI, sI, new AI(`${qI(sI)}'s record is ${TI.byteLength-eI.d} bytes, past the cmd ring's ${QI.Wc}`), gI);
          const MI = {
            file: II,
            url: sI,
            payload: TI,
            glb: WI,
            attempt: RI
          };
          gI ? this.ready.unshift(MI) : this.ready.push(MI)
        }))
      }
      async fallBack(II, RI, sI, WI) {
        var QI;
        let TI = null,
          eI = WI;
        try {
          TI = await this.files.shippedUrl(II)
        } catch (gI) {
          eI = gI
        }
        this.pending.get(II) === RI && (null !== TI && TI !== sI ? (null === (QI = this.onPackFileFailed) || void 0 === QI || QI.call(this, II, WI), RI.ask || this.drawn.get(II) !== TI ? (RI.url = TI, RI.inPlaceOf = sI, this.load(II, RI, TI)) : this.pending.delete(II)) : this.giveUp(II, RI, sI, eI))
      }
      ringRefused(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, TI.k)(sI) ? this.fallBack(II, RI, sI, WI): this.giveUp(II, RI, sI, WI, QI)
      }
      giveUp(II, RI, sI, QI) {
        let TI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: II,
          url: qI(sI),
          error: QI,
          startup: this.startupLeft.has(II)
        }), RI.ask || !this.drawn.has(II) ? (0, WI.X)(QI) ? this.queueRecord(II, RI, sI, lI, Promise.resolve((0, eI.j)(II, (0, gI.k)(QI))), TI) : this.buildFile(II, RI, sI, lI, TI) : this.pending.delete(II)
      }
      async resendIfChanged(II) {
        var RI;
        if (0 !== (II & TI.g)) return;
        let sI;
        try {
          sI = await this.wanted(II)
        } catch {
          return
        }(null !== (RI = sI.url) && void 0 !== RI ? RI : void 0) === this.drawn.get(II) || this.pending.has(II) || this.written.has(II) || this.fetch(II, this.xA(II, !1), sI.url, sI.inPlaceOf)
      }
      drain(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === II) return;
        let sI = 0,
          WI = 0;
        for (; WI < this.ready.length && sI < 262144;) {
          const gI = this.ready[WI];
          if (this.written.has(gI.file)) {
            WI++;
            continue
          }
          const lI = this.nextSeq;
          new DataView(gI.payload.buffer, gI.payload.byteOffset, gI.payload.byteLength).setUint32(eI.e, lI, !0);
          const cI = gI.attempt.GO && gI.glb.byteLength > 0 && this.drawn.get(gI.file) === gI.url;
          if (II(MI, cI ? 1 : 0, gI.payload)) {
            if (this.nextSeq = lI >= OI - 1 ? 1 : lI + 1, this.ready.splice(WI, 1), sI += gI.payload.byteLength, this.pending.delete(gI.file), this.startupLeft.delete(gI.file), this.written.set(gI.file, {
                seq: lI,
                url: gI.url,
                empty: 0 === gI.glb.byteLength,
                attempt: gI.attempt
              }), gI.glb.byteLength > 0) try {
              var QI;
              null === (QI = this.onWritten) || void 0 === QI || QI.call(this, gI.file, gI.glb)
            } catch (TI) {
              console.warn("ModelFeed: reading the file's images failed", TI)
            }
          } else {
            if (null === RI || 0 === gI.glb.byteLength || RI(gI.payload.byteLength)) return;
            this.ready.splice(WI, 1);
            const II = new AI(`${qI(gI.url)}'s record is ${gI.payload.byteLength-eI.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(gI.file, gI.attempt, gI.url, II, !0)
          }
        }
      }
    }

    function JI(II) {
      return new cI(`presentation refused ${qI(II)}`)
    }

    function qI(II) {
      return II.startsWith("data:") ? `${II.slice(0,Math.min(Math.max(II.indexOf(","),5),64))},...` : II
    }
  },
  39277: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      g: () => TI,
      h: () => lI,
      k: () => gI,
      o: () => OI,
      p: () => MI
    });
    var WI = sI(2872),
      QI = sI(5149);
    const TI = 2147483648,
      eI = 1073741824;

    function gI(II) {
      return II.startsWith("data:")
    }

    function MI(II) {
      let {
        onTableFailed: RI,
        packUrl: sI
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const WI = OI();
      WI.catch((II => {
        null === RI || void 0 === RI || RI(II)
      }));
      const QI = async RI => (await WI).fileUrl((RI & ~TI) >>> 0, II);
      return {
        startup: [],
        url: async II => {
          if (sI && 0 === (II & TI)) {
            const RI = await WI,
              QI = RI.filePackName(II),
              TI = null === QI || "lifeform" === RI.fileSource(II) ? null : sI(QI);
            if (null !== TI) return TI
          }
          return QI(II)
        },
        shippedUrl: QI
      }
    }

    function OI() {
      return sI.e(55).then((() => sI(45508)))
    }
    async function lI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return II.startsWith("data:") ? (0, QI.b)(II.slice(II.indexOf(",") + 1), RI) : (0, WI.O)(II, {
        spare: RI
      })
    }
  },
  39286: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI,
      e: () => OI,
      g: () => JI,
      j: () => cI,
      l: () => AI,
      p: () => zI
    });
    const WI = 826427981,
      QI = 1,
      TI = 2,
      eI = 44,
      gI = 58,
      MI = 8,
      OI = 4;

    function lI(II, RI, sI) {
      const QI = (new TextEncoder).encode(sI),
        TI = MI + 4 * (RI.length + 2),
        eI = new Uint8Array(TI + (QI.byteLength + 3 & -4)),
        gI = new DataView(eI.buffer);
      return gI.setUint32(0, II, !0), gI.setUint32(MI, WI, !0), RI.forEach(((II, RI) => {
        gI.setUint32(MI + 4 * (RI + 1), II, !0)
      })), gI.setUint32(TI - 4, QI.byteLength, !0), eI.set(QI, TI), eI
    }

    function AI(II, RI) {
      return lI(II, [TI], RI)
    }

    function cI(II, RI) {
      return lI(II, [QI, gI], RI)
    }

    function zI(II, RI) {
      return lI(II, [QI, eI], RI)
    }

    function JI(II) {
      const RI = MI;
      if (II.byteLength < RI + 12) return !1;
      const sI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      return sI.getUint32(RI, !0) === WI && sI.getUint32(RI + 4, !0) === QI && sI.getUint32(RI + 8, !0) === eI
    }
  },
  39134: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      e: () => lI,
      i: () => eI,
      j: () => MI
    });
    var WI = sI(38888);
    class QI extends Error {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${II}: the module trapped${sI?" in an earlier call":""}: ${String(RI)}`, {
          cause: RI
        }), this.site = II, this.trap = RI, this.earlier = sI, this.name = "ModuleTrapError", RI instanceof Error && void 0 !== RI.stack && (this.stack = `${this.name}: ${this.message}\n${RI.stack}`)
      }
    }
    const TI = new WeakMap;

    function eI(II) {
      return TI.has(II)
    }

    function gI(II, RI) {
      TI.has(II) || TI.set(II, RI)
    }

    function MI(II, RI) {
      return !!(0, WI.g)(RI) && (gI(II, RI), !0)
    }
    const OI = [
      ["error", II => II.error],
      ["unhandledrejection", II => II.reason]
    ];

    function lI(II, RI, sI) {
      let eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return TI.has(II) ? Promise.reject(new QI(RI, TI.get(II), !0)) : new Promise(((TI, MI) => {
        const lI = sI => {
            gI(II, sI), zI(), MI(new QI(RI, sI))
          },
          AI = II => {
            II instanceof WebAssembly.RuntimeError ? lI(II) : (zI(), MI(II))
          },
          cI = OI.map((II => {
            let [RI, sI] = II;
            return [RI, II => {
              const RI = sI(II);
              (0, WI.g)(RI) && lI(RI)
            }]
          })),
          zI = () => {
            for (const [II, RI] of cI) null === eI || void 0 === eI || eI.removeEventListener(II, RI)
          };
        for (const [II, RI] of cI) null === eI || void 0 === eI || eI.addEventListener(II, RI);
        let JI;
        try {
          JI = sI()
        } catch (qI) {
          return void AI(qI)
        }
        JI.then((II => {
          zI(), TI(II)
        }), AI)
      }))
    }
  },
  39115: (II, RI, sI) => {
    sI.d(RI, {
      e: () => VI,
      i: () => FI,
      j: () => yI,
      m: () => aI,
      p: () => CI,
      t: () => mI,
      v: () => ZI,
      y: () => tI,
      B: () => YI,
      E: () => QR,
      F: () => WR,
      J: () => NI,
      N: () => DI,
      P: () => GI,
      T: () => TR,
      V: () => uI,
      W: () => hI,
      Z: () => oI,
      ab: () => UI,
      db: () => eR
    });
    var WI = sI(252),
      QI = sI(30),
      TI = sI(5538),
      eI = sI(155),
      gI = sI(404),
      MI = sI(43),
      OI = sI(838),
      lI = sI(389),
      AI = sI(39124),
      cI = sI(39138),
      zI = sI(39152),
      JI = sI(329),
      qI = sI(117);
    const XI = 1,
      wI = 2;

    function EI(II) {
      return function(II, RI, sI, WI) {
        if ("android" === RI && !sI) return "flush" === WI ? "webgl" === II ? XI : void 0 : "pause_compiles" !== WI || "webgl" !== II && "webgpu" !== II ? void 0 : wI
      }(II, (0, qI.pageOperatingSystem)(), (0, qI.isMobileApp)(), JI.b.android_held_frames_v1)
    }
    var kI = sI(39178);
    const bI = 1,
      xI = new Set(["intel_gen7_8", "intel_gen9"]);

    function SI(II) {
      return function(II, RI, sI) {
        if ("webgl" !== II || "windows" !== RI) return;
        const WI = sI();
        return null !== WI && xI.has(WI) ? bI : void 0
      }(II.backend, (0, qI.pageOperatingSystem)(), (() => (0, kI.c)(II)))
    }
    var HI = sI(39182),
      pI = (sI(39229), sI(39306)),
      vI = sI(39208),
      KI = sI(39143);
    const rI = "wasmJoinBuild";
    let dI = null,
      jI = null,
      nI = null;

    function ZI(II) {
      nI = II
    }
    let LI = !1;

    function CI() {
      LI = !0
    }

    function FI() {
      return LI
    }
    let iI = !1;

    function mI() {
      iI = !0
    }

    function VI() {
      return iI
    }

    function DI() {
      return nI
    }
    let BI = null;

    function tI(II) {
      BI = II, (0, gI.b)(II), OI.d.noteOpened()
    }
    const fI = "wasmClientRenderLost";

    function YI() {
      MI.n.setItem(fI, !0)
    }

    function UI() {
      return !0 === MI.n.getItem(fI)
    }

    function GI() {
      return BI
    }

    function uI() {
      if (null === dI) {
        MI.j.removeItem("wasmLastPick"), MI.j.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, gI.l)(), dI = (0, lI.o)().then((() => (0, AI.B)(HI.f))).then((II => (OI.d.notePick(II), null === II || (0, AI.o)(II) || (jI = pI.b[II.backend], QI.b.followGameGpu("webgpu" === II.backend ? II.adapter : null), "webgpu" === II.backend && (0, vI.f)()), II)))
      }
      return dI
    }

    function NI() {
      return jI
    }

    function aI(II) {
      return II ? II.load() : Promise.resolve().then((function() {
        var II = new Error("Cannot find module '@bloxd/wasm/client'");
        throw II.code = "MODULE_NOT_FOUND", II
      })).then((II => II.bloxdWasmClient))
    }

    function oI(II) {
      MI.j.setItem(rI, II)
    }

    function PI(II, RI) {
      const sI = MI.j.getItem(rI);
      return null === sI ? function(II) {
        if (void 0 !== (0, WI.c)(II, "webgpu") && (0, AI.y)()) return "webgpu";
        return !1 === (0, eI.q)() ? "webgl1" : "webgl"
      }(II) : "none" === sI ? null : "string" === typeof sI && void 0 !== (0, WI.c)(II, sI) ? sI : (RI && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(sI)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function yI() {
      if (null === HI.f) return aI(null);
      const II = PI(HI.f, !0);
      return null === II ? null : HI.f[II]()
    }

    function hI() {
      null === dI && null !== HI.f && "webgl" === PI(HI.f, !1) && (0, KI.e)()
    }
    let IR = null,
      RR = null,
      sR = null;

    function WR() {
      return IR ??= uI().then((async II => {
        const RI = null !== II && !(0, AI.o)(II),
          sI = {
            indirectHangs: RI && await (0, AI.I)(II, window.location.search),
            storagePullBreaks: RI && (0, AI.X)(II, window.location.search),
            splitPassBreaks: RI && (0, AI.U)(II, window.location.search),
            earlySky: RI && (0, AI.H)(II, window.location.search),
            instancedTerrain: RI ? (0, AI.L)(II, window.location.search) : null,
            cellLight: RI && await (0, TI.g)("cellLight"),
            framesAhead: (0, AI.j)(window.location.search, RI ? II : null),
            webGpuRestores: !RI || (0, AI.Z)(II, (0, zI.e)()),
            bufferCopiesCrash: RI && (0, AI.F)(II, window.location.search),
            firstVertex: RI ? (0, cI.d)(II.backend, window.location.search) : void 0,
            khrWarmLinks: RI ? SI(II) : void 0,
            heldFrames: RI ? EI(II.backend) : void 0,
            lifeformFold: RI ? (0, AI.P)(II, window.location.search) : null
          };
        return RR = sI.indirectHangs, sR = !sI.webGpuRestores, sI
      })), IR
    }

    function QR() {
      return RR
    }

    function TR() {
      return sR
    }
    async function eR() {
      const II = null === dI ? null : await dI;
      return null !== II && (0, AI.o)(II) && (dI = null, IR = null, RR = null, sR = null), uI()
    }
  },
  39138: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      d: () => TI
    });
    var WI = sI(316);
    const QI = "provokingVertex";

    function TI(II, RI) {
      if ("webgl" !== II) return;
      const sI = new URLSearchParams(RI).get(QI);
      return "first" === sI || "last" !== sI && null
    }
    const eI = new WeakSet;

    function gI(II, RI) {
      var sI, QI;
      let TI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (sI = null === (QI = globalThis.navigator) || void 0 === QI ? void 0 : QI.userAgent) && void 0 !== sI ? sI : "";
      try {
        !1 === RI || eI.has(II) || (eI.add(II), II.addEventListener("webglcontextrestored", (() => {
          gI(II, RI, TI)
        })));
        const sI = II.getContext("webgl2");
        if (null === sI || sI.isContextLost()) return !1;
        if (!(null !== RI && void 0 !== RI ? RI : function(II, RI) {
            var sI, QI;
            const TI = II.getExtension("WEBGL_debug_renderer_info");
            if (null === TI) return !1;
            return function(II, RI, sI) {
              return sI.includes("Windows") && "adreno_6" === (0, WI.e)(II, RI)
            }(String(null !== (sI = II.getParameter(TI.UNMASKED_VENDOR_WEBGL)) && void 0 !== sI ? sI : ""), String(null !== (QI = II.getParameter(TI.UNMASKED_RENDERER_WEBGL)) && void 0 !== QI ? QI : ""), RI)
          }(sI, TI))) return !1;
        const QI = sI.getExtension("WEBGL_provoking_vertex");
        return null !== QI && (QI.provokingVertexWEBGL(QI.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (MI) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", MI), !1
      }
    }
  },
  39149: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI,
      i: () => gI,
      j: () => lI,
      k: () => eI
    });
    var WI = sI(414),
      QI = sI(762);
    let TI;

    function eI(II) {
      var RI;
      const sI = TI;
      return TI = void 0, null !== (RI = MI(II)) && void 0 !== RI ? RI : sI
    }

    function gI(II) {
      try {
        const RI = MI(II);
        void 0 !== RI && (TI = RI, (0, QI.h)((0, WI.p)(RI.reason, RI.message)))
      } catch (RI) {
        console.warn("Couldn't keep the WebGPU loss's cause", RI)
      }
    }

    function MI(II) {
      var RI;
      const sI = null === II || void 0 === II || null === (RI = II.SeI) || void 0 === RI ? void 0 : RI.call(II),
        WI = null === II || void 0 === II ? void 0 : II.xeI();
      if (void 0 === WI) return;
      const QI = new Error(WI);
      return void 0 !== sI && (QI.reason = sI), QI
    }

    function OI(II) {
      return II instanceof Error ? II : void 0
    }

    function lI(II, RI) {
      return "lost" !== II && "frames_refused" !== II ? {} : (0, WI.p)("frames_refused" === II ? II : null === RI || void 0 === RI ? void 0 : RI.reason, null === RI || void 0 === RI ? void 0 : RI.message)
    }
  },
  39200: (II, RI, sI) => {
    sI.d(RI, {
      b: () => rI,
      c: () => HI,
      f: () => SI,
      g: () => xI,
      k: () => KI,
      n: () => ZI,
      p: () => nI,
      s: () => LI
    });
    var WI = sI(6453),
      QI = sI(39208),
      TI = sI(36405);
    const eI = 1,
      gI = 18,
      MI = 19,
      OI = 20,
      lI = 21,
      AI = 22,
      cI = 23,
      zI = {
        [eI]: "link",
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
        [gI]: "retry linked",
        [MI]: "fallback linked",
        [OI]: "fallback failed",
        [lI]: "link stalled",
        [AI]: "link left pending",
        [cI]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function JI(II, RI, sI) {
      return II === gI ? "program retry" : II === eI ? "program link" : II === lI ? "program link stall" : II === AI ? "program link pending" : II === MI || II === OI || II === cI ? `program ${RI} ${sI}` : "program"
    }
    const qI = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      XI = {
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
      wI = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      EI = {
        11: "none read after view",
        12: "some read after view"
      },
      kI = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...EI
      },
      bI = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function xI(II, RI) {
      return II === WI.k.RenderSerialLinks && void 0 !== EI[RI]
    }

    function SI(II, RI) {
      return II === WI.k.RenderInternal && (RI >>> 8 & 255) === AI
    }

    function HI(II, RI) {
      return II === WI.k.RenderSerialLinks && void 0 !== bI[15 & RI]
    }
    const pI = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function vI(II, RI) {
      var sI;
      return null !== (sI = II[RI]) && void 0 !== sI ? sI : (0, TI.e)(RI)
    }

    function KI() {
      return (0, TI.e)((0, QI.e)())
    }

    function rI(II, RI) {
      switch (II) {
        case WI.k.RenderSceneRowNotDrawn:
          return {
            words: ` ${vI(XI,RI)}`, instance: String(RI), group: String(II)
          };
        case WI.k.RenderChunkMeshNotDrawn: {
          const sI = 0 === (128 & RI) ? "" : " shortage",
            WI = RI >>> 8;
          return {
            words: ` ${vI(wI,127&RI)}${sI}${0===WI?"":` kind ${(0,TI.e)(WI)}`}`,
            instance: String(RI),
            group: String(II)
          }
        }
        case WI.k.RenderInternal: {
          const sI = vI(qI, 255 & RI),
            WI = RI >>> 8 & 255;
          if (0 === WI) return {
            words: ` ${sI}`,
            instance: String(RI),
            group: String(II)
          };
          const QI = vI(zI, WI),
            eI = RI >>> 16;
          return {
            words: ` ${sI} ${QI} program ${(0,TI.e)(eI)}`,
            instance: `${sI} ${QI} ${eI}`,
            group: JI(WI, QI, sI),
            gpuDetails: {
              programFailure: QI,
              program: String(eI)
            }
          }
        }
        case WI.k.RenderSerialLinks: {
          if (HI(II, RI)) {
            const II = function(II) {
              const RI = (RI, sI) => (0, TI.e)(II >>> RI & (1 << sI) - 1),
                sI = II >>> 30 & 1 ? " restored" : "";
              return `link census ${bI[15&II]} linked ${RI(22,8)} failed ${RI(4,6)} retried ${RI(10,6)} fallback ${RI(16,6)}${sI}`
            }(RI);
            return {
              words: ` ${II}`,
              instance: String(15 & RI),
              group: "link census",
              gpuDetails: {
                linkCensus: II
              }
            }
          }
          const sI = vI(kI, RI);
          return {
            words: ` ${sI}`,
            instance: String(RI),
            group: String(II),
            gpuDetails: {
              serialLinks: sI
            }
          }
        }
        case WI.k.RenderGlErrorAfterRestore: {
          const sI = vI(pI, 65535 & RI),
            WI = RI >>> 16,
            QI = 65535 !== WI;
          return {
            words: ` ${sI}${QI?` program ${(0,TI.e)(WI)}`:""}`,
            instance: String(RI),
            group: String(II),
            gpuDetails: QI ? {
              glError: sI,
              program: String(WI)
            } : {
              glError: sI
            }
          }
        }
        default:
          return null
      }
    }
    const dI = 2,
      jI = new Map;

    function nI(II) {
      let {
        group: RI,
        instance: sI
      } = II, WI = jI.get(RI);
      return void 0 === WI && (WI = [], jI.set(RI, WI)), !WI.includes(sI) && (WI.length >= dI || (WI.push(sI), !1))
    }

    function ZI() {
      return jI.size > 0
    }

    function LI() {
      jI.clear()
    }
  },
  39182: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      f: () => TI
    });
    var WI = sI(39186);
    const QI = new WeakSet;
    const TI = {
        webgpu: async () => (function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === II || QI.has(II.prototype)) return;
          QI.add(II.prototype);
          const RI = II.prototype.requestDevice;
          II.prototype.requestDevice = function(II) {
            var sI;
            const QI = null !== (sI = null === II || void 0 === II ? void 0 : II.requiredLimits) && void 0 !== sI ? sI : {},
              TI = Object.keys(QI).filter((II => !(II in this.limits)));
            if (0 === TI.length) return RI.call(this, II);
            const eI = Object.fromEntries(Object.entries(QI).filter((II => {
              let [RI] = II;
              return RI in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${TI.join(", ")}`), (0, WI.reportDroppedRequiredLimits)(TI), RI.call(this, {
              ...II,
              requiredLimits: eI
            })
          }
        }(), (await sI.e(8).then((() => sI(45451)))).bloxdWasmWebgpu),
        webgl: async () => (await sI.e(6).then((() => sI(45461)))).bloxdWasmWebgl,
        webgl1: async () => (await sI.e(7).then((() => sI(45478)))).bloxdWasmWebgl1
      },
      eI = async () => (await sI.e(5).then((() => sI(45488)))).compileAnimationPackInWasm
  },
  39178: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI
    });
    var WI = sI(316),
      QI = sI(117),
      TI = sI(155);
    const eI = new Set(["android", "ios"]);
    let gI = null;

    function MI() {
      return gI ??= function() {
        let II = null;
        try {
          var RI, sI, QI;
          const eI = document.createElement("canvas"),
            gI = {
              powerPreference: TI.e
            };
          if (II = null !== (RI = eI.getContext("webgl2", gI)) && void 0 !== RI ? RI : eI.getContext("webgl", gI), !II) return null;
          const MI = II.getExtension("WEBGL_debug_renderer_info");
          if (!MI) return "unknown";
          const OI = String(null !== (sI = II.getParameter(MI.UNMASKED_RENDERER_WEBGL)) && void 0 !== sI ? sI : "");
          return "" === OI ? "unknown" : (0, WI.e)(String(null !== (QI = II.getParameter(MI.UNMASKED_VENDOR_WEBGL)) && void 0 !== QI ? QI : ""), OI)
        } catch {
          return null
        } finally {
          try {
            var eI, gI;
            null === (eI = II) || void 0 === eI || null === (gI = eI.getExtension("WEBGL_lose_context")) || void 0 === gI || gI.loseContext()
          } catch {}
        }
      }(), gI
    }

    function OI(II) {
      const RI = (0, QI.pageOperatingSystem)();
      return null === RI ? null : function(II, RI, sI) {
        const QI = "software_adapter" === II.reason ? null : II.adapter,
          TI = null === QI || "" === QI.vendor ? null : (0, WI.d)(QI.vendor, QI.architecture);
        return null !== TI && "other_intel" !== TI ? TI : eI.has(RI) ? null : sI()
      }(II, RI, MI)
    }
  },
  39263: (II, RI, sI) => {
    sI.d(RI, {
      c: () => EI,
      f: () => wI,
      g: () => SI
    });
    var WI = sI(8410),
      QI = sI(35),
      TI = sI(5686),
      eI = sI(6453),
      gI = sI(8407),
      MI = sI(39266);

    function OI(II, RI) {
      const sI = (0, gI.e)(RI.variants);
      return II.setShaderPack(sI.variantFlags, sI.hooks, sI.moduleCodes, (0, MI.F)(RI.layers), MI.n[RI.policy], RI.keepCircleShadows)
    }
    const lI = 0,
      AI = 1,
      cI = 2,
      zI = 4,
      JI = "shaderPack:failedToCompile",
      qI = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      XI = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function wI(II, RI, sI) {
      var WI;
      const QI = null !== (WI = null === II || void 0 === II ? void 0 : II.reason) && void 0 !== WI ? WI : "none";
      return qI.has(QI) ? {
        messageKey: RI ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === QI && "override" === (null === II || void 0 === II ? void 0 : II.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: XI.has(QI) && !sI ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class EI extends Error {
      constructor(II) {
        super(`the shader pack can't run in this game: ${II}`), this.messageKey = II, this.name = "ShaderPackJoinError"
      }
    }
    const kI = "strict";
    class bI {
      constructor(II) {
        this.deps = II, this.pagePack = void 0, this.loaded = null, this.policy = kI, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = II.load().catch((RI => (II.warn("the shader pack could not load: the game draws without it", RI), {
          status: "none"
        }))).then((II => {
          var RI;
          (this.loaded = II, "active" === II.status) && (this.policy = null !== (RI = II.harnessPolicy) && void 0 !== RI ? RI : kI, this.handOverToPreviews(II.pack), this.handOver());
          return II
        }))
      }
      async join(II) {
        this.leave();
        const RI = this.game,
          [sI, QI] = await Promise.all([this.pagePack, this.policyOf(II)]);
        if (RI !== this.game || "none" === sI.status) return null;
        const TI = "active" === sI.status ? sI.pack.variants : sI.variants,
          eI = (0, WI.q)(TI, QI);
        if (eI && "active" === sI.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (eI) {
          const II = this.cantRun(sI, QI);
          if (null !== II) return II
        } else if ("blocked" === sI.status || null === this.deps.core) return null;
        return this.policy = QI, this.handOver(), eI && this.refused ? JI : (this.joined = !0, this.offInThisGame = !eI, null)
      }
      async replay(II) {
        const RI = this.join(II);
        this.replayGame = this.game;
        const sI = await RI;
        null === sI ? this.playable() : this.deps.failInGame(sI, !1)
      }
      cantRun(II, RI) {
        const {
          core: sI,
          noWebGpu: WI
        } = this.deps;
        if ("blocked" === II.status) {
          return "shaderPack:failedUnchecked" === II.messageKey && null === sI && WI.noAdapter ? WI.messageKey : II.messageKey
        }
        return this.refused || this.failedPolicies.has(RI) ? JI : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var II;
        return this.runsInJoinedGame() && "active" === (null === (II = this.loaded) || void 0 === II ? void 0 : II.status) ? function(II, RI) {
          const sI = II.filter((II => (0, WI.q)([II], RI))),
            QI = II => sI.some((RI => RI[II]));
          return {
            sceneDepth: QI("sceneDepth"),
            sunShadow: QI("sunShadow"),
            airShadow: QI("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(JI);
          else {
            null !== this.couldntRun ? this.notify(TI.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [II, RI] of this.fallbackPolicies) RI.has(this.policy) && this.notifyFallback(II)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(II) {
        for (const {
            code: RI,
            detail: sI
          }
          of II) {
          if (RI !== eI.k.RenderShaderPackNotRun) continue;
          const II = 255 & sI;
          switch (II) {
            case lI:
              this.refused = !0, this.failed();
              break;
            case AI:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case cI:
            case zI: {
              const RI = II === zI ? "sky" : "model";
              let sI = this.fallbackPolicies.get(RI);
              sI || (sI = new Set, this.fallbackPolicies.set(RI, sI)), sI.add(this.policy), this.playing && this.notifyFallback(RI);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(JI) : this.failedWhileJoining = !0)
      }
      fail(II) {
        const RI = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(II, RI)
      }
      notifyFallback(II) {
        this.notified.has(II) || (this.notified.add(II), this.notify(TI.e[II].notice))
      }
      notify(II, RI) {
        const sI = this.game;
        this.deps.notify(II, (() => sI === this.game && this.joined), RI)
      }
      handOver() {
        var II;
        const {
          core: RI
        } = this.deps;
        null !== RI && "active" === (null === (II = this.loaded) || void 0 === II ? void 0 : II.status) && (OI(RI, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(II) {
        const {
          previews: RI
        } = this.deps;
        null !== RI && OI(RI, {
          ...II,
          policy: this.policy
        })
      }
      policyOf(II) {
        return this.deps.policyOf(II).catch((II => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", II), kI)))
      }
    }
    const xI = "wasmShaderPackNotice";

    function SI(II, RI, WI, eI) {
      return Promise.resolve().then((() => sI(4553))).then((RI => {
        let {
          noteShaderPackPresetRenderer: sI
        } = RI;
        sI((() => Promise.resolve(null !== II)))
      })).catch((II => {
        eI("the shader pack preset test could not load", II)
      })), QI.m.subscribe(xI, (II => {
        let {
          translationKey: RI,
          stillCurrent: sI,
          reasonKey: WI
        } = II;
        sI() && QI.m.QA("chat", (0, TI.h)(RI, WI))
      })), new bI({
        load: HI,
        policyOf: pI,
        core: II,
        previews: RI,
        noWebGpu: WI,
        notify: (II, RI, sI) => {
          const WI = {
            translationKey: II,
            stillCurrent: RI,
            reasonKey: sI
          };
          QI.m.QA(xI, WI, !0)
        },
        failInGame: (II, RI) => {
          RI && sI.e(283).then((() => sI(42451))).then((II => {
            let {
              reportShaderPackFailedInGame: RI
            } = II;
            RI()
          })).catch((II => {
            eI("the shader pack's failure could not be reported", II)
          })), QI.m.QA(TI.d, II)
        },
        warn: eI
      })
    }
    async function HI() {
      const [{
        shaderPackPage: II,
        harnessShaderPackMode: RI
      }, {
        shaderPackTextures: WI
      }] = await Promise.all([Promise.resolve().then((() => sI(4503))), Promise.resolve().then((() => sI(4561)))]), QI = await II.load();
      return "active" !== QI.status ? QI : {
        status: "active",
        pack: {
          variants: QI.pack.variants,
          layers: WI().layers,
          keepCircleShadows: QI.pack.keepCircleShadows
        },
        harnessPolicy: RI()
      }
    }
    async function pI(II) {
      var RI;
      const [{
        shaderPackPage: WI,
        harnessShaderPackMode: QI
      }, {
        getShaderPackPolicy: TI
      }] = await Promise.all([Promise.resolve().then((() => sI(4503))), sI.e(118).then((() => sI(54013)))]);
      return await WI.load(), null !== (RI = QI()) && void 0 !== RI ? RI : TI(II)
    }
  },
  39290: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      f: () => XI,
      j: () => MI,
      l: () => OI,
      m: () => lI,
      o: () => cI
    });
    var WI = sI(38984),
      QI = sI(39295);
    const TI = "atlas:",
      eI = 3e4;
    class gI extends Error {
      constructor(II, RI) {
        super(`fetching ${II} answered HTTP ${RI}`), this.url = II, this.status = RI, this.name = "TerrainTextureFetchError"
      }
    }

    function MI(II) {
      if (!II.startsWith(TI)) return null;
      const RI = Number(II.slice(TI.length));
      return Number.isInteger(RI) && RI >= 0 ? RI : null
    }
    async function OI() {
      const II = await sI.e(259).then((() => sI(36822)));
      return {
        atlasSheets: II.blockAtlasUrls,
        texture: RI => {
          var sI, WI, TI;
          return null !== (sI = null !== (WI = null !== (TI = II.animatedBlockTextures[RI]) && void 0 !== TI ? TI : II.rotatedBlockTextures[RI]) && void 0 !== WI ? WI : QI.d[RI]) && void 0 !== sI ? sI : null
        }
      }
    }
    async function lI(II) {
      const RI = new AbortController,
        sI = setTimeout((() => {
          RI.abort(new DOMException(`${II} took over ${eI} ms`, "TimeoutError"))
        }), eI);
      let WI;
      try {
        const sI = await fetch(II, {
          signal: RI.signal
        });
        if (!sI.ok) throw new gI(II, sI.status);
        WI = await sI.blob()
      } finally {
        clearTimeout(sI)
      }
      const QI = await createImageBitmap(WI, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return cI(QI)
      } finally {
        QI.close()
      }
    }
    const AI = 8192;

    function cI(II) {
      const {
        width: RI,
        height: sI
      } = II, QI = Math.max(1, Math.min(sI, AI)), TI = (0, WI.f)(RI, QI, {
        willReadFrequently: !0
      });
      if (!TI) throw new Error("no 2D context to read the texture back");
      TI.globalCompositeOperation = "copy";
      const eI = new Uint8Array(RI * sI * 4);
      for (let WI = 0; WI < sI; WI += QI) {
        const gI = Math.min(QI, sI - WI);
        TI.drawImage(II, 0, WI, RI, gI, 0, 0, RI, gI), eI.set(TI.getImageData(0, 0, RI, gI).data, WI * RI * 4)
      }
      return {
        width: RI,
        height: sI,
        pixels: eI
      }
    }
    async function zI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lI;
      const WI = [],
        QI = await Promise.all(II.map((async II => {
          var QI, eI;
          const gI = null !== (QI = null === (eI = RI.decoded) || void 0 === eI ? void 0 : eI.call(RI, II)) && void 0 !== QI ? QI : null,
            OI = null === gI ? function(II, RI) {
              if (II.startsWith(TI)) {
                var sI;
                const WI = MI(II);
                return null === WI ? null : null !== (sI = RI.atlasSheets[WI]) && void 0 !== sI ? sI : null
              }
              return RI.texture(II)
            }(II, RI) : null,
            lI = null !== gI && void 0 !== gI ? gI : null === OI ? null : sI(OI);
          if (null === lI) return WI.push({
            name: II,
            url: OI,
            error: new Error(`no URL for terrain texture ${II}`)
          }), null;
          try {
            const RI = await lI;
            if (RI.pixels.byteLength !== RI.width * RI.height * 4) throw new Error(`decoded ${RI.pixels.byteLength} bytes for ${RI.width}x${RI.height} texels`);
            return {
              name: II,
              texture: RI
            }
          } catch (AI) {
            return WI.push({
              name: II,
              url: OI,
              error: AI
            }), null
          }
        }))),
        eI = QI.filter((II => null !== II)),
        gI = new Uint32Array(2 * eI.length);
      eI.forEach(((II, RI) => {
        let {
          texture: sI
        } = II;
        gI[2 * RI] = sI.width, gI[2 * RI + 1] = sI.height
      }));
      return {
        handOver: {
          names: eI.map((II => {
            let {
              name: RI
            } = II;
            return RI
          })),
          textures: eI.map((II => {
            let {
              texture: RI
            } = II;
            return RI.pixels
          })),
          sizes: gI
        },
        failures: WI
      }
    }
    const JI = [2e3, 1e4, 3e4, 6e4, 12e4];

    function qI() {}
    class XI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JI,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = II, this.retryMs = RI, this.keepBelow = sI, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OI,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const WI = ++this.started,
          QI = {
            decode: sI.decode,
            wholeAtlas: sI.wholeAtlas
          };
        return this.loadAndHandOver(RI, QI, II, (() => {
          var II;
          return WI < this.landed || !1 === (null === (II = sI.wanted) || void 0 === II ? void 0 : II.call(sI))
        }), {
          onTaken: (II, sI) => {
            this.landed = WI, this.current = {
              mine: WI,
              sources: RI,
              load: QI,
              gA: II,
              failed: sI
            }
          }
        })
      }
      restore(II) {
        var RI;
        const sI = this.current;
        if (null === sI) return Promise.resolve(null);
        if ((null === (RI = this.restoring) || void 0 === RI ? void 0 : RI.mine) === sI.mine) return this.restoring.done;
        const WI = {
          mine: sI.mine,
          done: this.restoreLanded(sI, II).finally((() => {
            this.restoring === WI && (this.restoring = null)
          }))
        };
        return this.restoring = WI, WI.done
      }
      async restoreLanded(II, RI) {
        const sI = () => this.landed !== II.mine,
          {
            gA: WI
          } = II;
        if (null !== WI) return this.stopped() ? null : this.core.setTerrainTextures(WI.names, WI.textures, WI.sizes);
        let QI = RI;
        for (let TI = 0;; TI++) {
          const RI = this.retryMs.at(TI),
            WI = {
              allOrNothingExcept: void 0 === RI ? void 0 : II.failed
            },
            eI = await this.loadAndHandOver(II.sources, II.load, QI, sI, WI);
          if (!1 !== eI || void 0 === RI || this.stopped()) return eI;
          if (QI = qI, await new Promise((II => {
              setTimeout(II, RI)
            })), sI()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const TI = this.core.terrainTextureNames();
        var eI;
        if (0 === TI.length) return null === (eI = QI.onTaken) || void 0 === eI || eI.call(QI, null, new Set), !0;
        let gI, OI;
        try {
          gI = await II(), OI = await zI(TI, gI, RI.decode)
        } catch (XI) {
          return WI() ? null : (sI({
            name: null,
            url: null,
            error: XI
          }), !1)
        }
        if (WI() || this.stopped()) return null;
        for (const MI of OI.failures) sI(MI);
        const lI = QI.allOrNothingExcept;
        if (void 0 !== lI && OI.failures.some((II => {
            let {
              name: RI
            } = II;
            return null === RI || !lI.has(RI)
          })) || !0 === RI.wholeAtlas && OI.failures.some((II => {
            let {
              name: RI
            } = II;
            return null === RI || null !== MI(RI)
          }))) return !1;
        const {
          handOver: AI
        } = OI, cI = function(II) {
          return II.textures.reduce(((II, RI) => II + RI.byteLength), 0)
        }(AI) < this.keepBelow, JI = this.core.setTerrainTextures(AI.names, AI.textures, AI.sizes, cI ? void 0 : () => {
          !async function(II, RI) {
            await RI;
            for (const {
                buffer: WI
              }
              of II) {
              const II = WI;
              var sI;
              if (!II.detached) null === (sI = II.transfer) || void 0 === sI || sI.call(II, 0)
            }
          }(AI.textures, gI.heldUntil)
        });
        if (JI) {
          var qI;
          const II = new Set(OI.failures.flatMap((II => {
            let {
              name: RI
            } = II;
            return null === RI ? [] : [RI]
          })));
          null === (qI = QI.onTaken) || void 0 === qI || qI.call(QI, cI ? AI : null, II)
        }
        return JI
      }
    }
  },
  36531: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      e: () => AI,
      i: () => lI
    });
    var WI = sI(316),
      QI = sI(117),
      TI = sI(155),
      eI = sI(148),
      gI = sI(766);
    const MI = new Set(["mali_bifrost"]);

    function OI() {
      if (gI.g) return;
      const II = (0, QI.pageOperatingSystem)();
      if ("android" !== II && "windows" !== II || (0, gI.c)("webgl_default")) return;
      if ("windows" === II) return II => "qualcomm" === (0, QI.normaliseGpuVendor)((0, eI.d)(II).vendor);
      const RI = (0, TI.m)(),
        sI = null === RI ? (0, WI.p)() : (0, WI.e)(RI.vendor, RI.renderer);
      return null !== sI && MI.has(sI) ? II => (0, WI.k)((0, eI.d)(II).vendor, sI) : void 0
    }

    function lI(II, RI) {
      return II ? () => !0 : RI()
    }
    async function AI(II) {
      try {
        const RI = lI(II, OI),
          sI = navigator.gpu;
        if (void 0 === RI || void 0 === sI) return !1;
        const WI = await (0, eI.n)(sI, {
          seed: !1,
          compatibility: RI
        });
        return "string" !== typeof WI && WI.compatibility && !(0, eI.g)(WI.adapter)
      } catch (RI) {
        return console.error("WebGPU compatibility-mode adapter request failed.", RI), !1
      }
    }
  },
  39208: (II, RI, sI) => {
    sI.d(RI, {
      e: () => MI,
      f: () => OI
    });
    var WI = sI(117),
      QI = sI(5865);
    const TI = "webgpuPipeline";

    function eI(II) {
      return II.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let gI = null;

    function MI() {
      if (null === gI) try {
        II = (0, WI.getBrowserName)(), RI = (0, WI.getBrowserVersion)(), sI = (0, WI.getOperatingSystem)(), QI = (0, WI.getOperatingSystemVersion)(), gI = `${II.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===RI?"unknown":eI(RI)}-${sI}${void 0===QI?"":`_${eI(QI)}`}`
      } catch (TI) {
        console.warn("The user agent couldn't be read for its browser code", TI), gI = "unknown"
      }
      var II, RI, sI, QI;
      return gI
    }

    function OI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const RI = `WGPU-${MI()}`,
        WI = (II, WI) => {
          const {
            reason: eI,
            message: gI
          } = WI, MI = String(gI);
          if ((0, QI.C)(eI, MI)) return;
          const OI = {
            pipeline: null !== II && void 0 !== II ? II : "",
            reason: String(eI),
            browserMessage: MI
          };
          Promise.resolve().then((() => sI(39186))).then((II => {
            let {
              reportCrash: sI
            } = II;
            sI({
              kind: "coreError",
              code: RI,
              site: TI,
              fatal: !1,
              message: `${OI.pipeline} ${OI.reason}: ${OI.browserMessage}`,
              details: OI,
              error: WI
            })
          })).catch((II => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", II)
          }))
        },
        eI = II.createRenderPipelineAsync;
      II.createRenderPipelineAsync = function(II) {
        return eI.call(this, II).catch((RI => {
          throw WI(II.label, RI), RI
        }))
      };
      const gI = II.createComputePipelineAsync;
      II.createComputePipelineAsync = function(II) {
        return gI.call(this, II).catch((RI => {
          throw WI(II.label, RI), RI
        }))
      }
    }
  },
  39143: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      i: () => MI
    });
    var WI = sI(155);
    let QI = !1;

    function TI() {
      let II = null;
      try {
        return II = document.createElement("canvas").getContext("webgl2"), null !== II
      } catch {
        return !1
      } finally {
        try {
          var RI, sI;
          null === (RI = II) || void 0 === RI || null === (sI = RI.getExtension("WEBGL_lose_context")) || void 0 === sI || sI.loseContext()
        } catch {}
      }
    }

    function eI() {
      "hidden" === document.visibilityState && (QI = !1, document.removeEventListener("visibilitychange", eI))
    }

    function gI() {
      QI || "visible" !== document.visibilityState || !(0, WI.n)() && !TI() || (QI = !0, document.addEventListener("visibilitychange", eI))
    }

    function MI() {
      return QI || TI()
    }
  },
  8407: (II, RI, sI) => {
    sI.d(RI, {
      e: () => rI,
      h: () => dI,
      j: () => pI,
      n: () => HI
    });
    var WI = sI(8410);
    const QI = 8,
      TI = 3,
      eI = 1,
      gI = 2,
      MI = 4,
      OI = 8,
      lI = 16,
      AI = 32,
      cI = 64,
      zI = 128,
      JI = 256,
      qI = 512,
      XI = 1024,
      wI = 2048,
      EI = 16384,
      kI = 32768,
      bI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", WI.j, WI.f];

    function xI(II) {
      if (!II) return 0;
      const RI = bI.indexOf(II);
      if (RI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return RI
    }

    function SI(II) {
      if (0 === II) return null;
      const RI = bI[II];
      if (void 0 === RI) throw new Error(`${II} is not a shader pack hook function id`);
      return RI
    }

    function HI(II) {
      const RI = WI.b.length;
      return {
        strict: II >= RI,
        program: WI.b[II % RI]
      }
    }

    function pI(II) {
      return Number(II.strict) * WI.b.length + WI.b.indexOf(II.program)
    }

    function vI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function KI(II) {
      if (null === II) return 0;
      if (II === WI.j) return JI;
      if (II === WI.f) return qI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function rI(II) {
      const RI = {
        variantFlags: new Uint16Array(QI),
        hooks: new Uint8Array(QI * TI),
        moduleCodes: Array(QI).fill(""),
        reads: Array(2 * QI).fill("")
      };
      for (const sI of II) {
        const II = pI(sI.key),
          WI = (II, RI) => null === sI.hooks.surface || sI.reads.fragment.includes(II) ? 0 : RI;
        RI.variantFlags[II] = (sI.sceneDepth ? eI : 0) | (sI.movesVertices ? gI : 0) | (sI.sunShadow ? MI : 0) | (sI.airShadow ? OI : 0) | (sI.discards ? lI : 0) | WI("localPosition", AI) | WI("enchantSpeed", cI) | WI("enchantTier", zI) | KI(sI.sky) | (sI.noise ? XI : 0) | (sI.stars ? wI : 0) | (sI.texel ? EI : 0) | (sI.skyCells ? kI : 0), RI.hooks[II * TI] = xI(sI.hooks.vertex), RI.hooks[II * TI + 1] = xI(sI.hooks.surface), RI.hooks[II * TI + 2] = xI(sI.hooks.light), RI.moduleCodes[II] = sI.moduleCode, RI.reads[2 * II] = sI.reads.vertex.join(" "), RI.reads[2 * II + 1] = sI.reads.fragment.join(" ")
      }
      return RI
    }

    function dI(II) {
      const {
        hooks: RI,
        moduleCodes: sI,
        reads: QI
      } = II;
      return Array.from(II.variantFlags, ((II, AI) => {
        const cI = AI * TI;
        return {
          key: HI(AI),
          hooks: {
            vertex: SI(RI[cI]),
            surface: SI(RI[cI + 1]),
            light: SI(RI[cI + 2])
          },
          moduleCode: sI[AI],
          sceneDepth: 0 !== (II & eI),
          sunShadow: 0 !== (II & MI),
          airShadow: 0 !== (II & OI),
          movesVertices: 0 !== (II & gI),
          discards: 0 !== (II & lI),
          sky: 0 !== (II & JI) ? WI.j : 0 !== (II & qI) ? WI.f : null,
          noise: 0 !== (II & XI),
          stars: 0 !== (II & wI),
          texel: 0 !== (II & EI),
          skyCells: 0 !== (II & kI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(sI[AI]),
          reads: {
            vertex: vI(QI[2 * AI]),
            fragment: vI(QI[2 * AI + 1])
          }
        }
      }))
    }
  },
  39266: (II, RI, sI) => {
    sI.d(RI, {
      A: () => MI,
      E: () => eI,
      F: () => kI,
      H: () => XI,
      L: () => wI,
      O: () => EI,
      c: () => QI,
      g: () => WI,
      i: () => qI,
      j: () => zI,
      n: () => bI,
      r: () => lI,
      u: () => AI,
      v: () => TI,
      y: () => OI,
      z: () => gI
    });
    const WI = 3,
      QI = 0,
      TI = 1,
      eI = 2,
      gI = {
        uniform: 3,
        Pc: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      MI = 10,
      OI = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      lI = {
        texture: 14,
        sampler: 15
      },
      AI = 256,
      cI = "BloxdPackInputs",
      zI = "bloxdPackInputs",
      JI = [{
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
      qI = 80;

    function XI() {
      const II = JI.map((II => {
          let {
            name: RI,
            type: sI
          } = II;
          return `    ${RI}: ${sI},\n`
        })).join(""),
        RI = `@group(${WI})`,
        sI = lI;
      return `struct ${cI} {\n${II}}\n${RI} @binding(${QI}) var<uniform> ${zI}: ${cI};\n${RI} @binding(${sI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${RI} @binding(${sI.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function wI() {
      const II = new Uint8Array(AI * AI * 4);
      for (let RI = 0; RI < II.length; RI++) {
        let sI = RI ^ RI >>> 16;
        sI = Math.imul(sI, 2146121005), sI ^= sI >>> 15, sI = Math.imul(sI, 2221713035), II[RI] = (sI ^ sI >>> 16) >>> 24
      }
      return II
    }

    function EI(II, RI) {
      const sI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, qI),
        [WI, QI, TI, eI, gI, MI] = JI;
      sI.setFloat32(WI.offset, RI.seconds, !0), sI.setUint32(QI.offset, RI.lit ? 1 : 0, !0);
      for (let OI = 0; OI < 3; OI++) sI.setInt32(TI.offset + 4 * OI, RI.renderOffset[OI], !0), sI.setFloat32(eI.offset + 4 * OI, RI.sunDirection[OI], !0), sI.setFloat32(gI.offset + 4 * OI, RI.eyePosition[OI], !0), sI.setFloat32(MI.offset + 4 * OI, RI.shadowDirection[OI], !0)
    }

    function kI(II) {
      const RI = new Uint32Array(Math.max(1, II.length));
      return II.forEach(((II, sI) => {
        let {
          id: WI,
          rotation: QI
        } = II;
        RI[sI] = 65535 & WI | (3 & QI) << 16
      })), RI
    }
    const bI = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8410: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      e: () => TI,
      f: () => eI,
      j: () => QI,
      n: () => OI,
      q: () => lI,
      s: () => gI,
      t: () => MI
    });
    const WI = ["terrain", "liquid", "model", "sky"],
      QI = "bloxdSkyLight",
      TI = "bloxdSky",
      eI = "bloxdDefaultSkyLight";

    function gI() {
      const II = [];
      for (const RI of [!1, !0])
        for (const sI of WI) II.push({
          strict: RI,
          program: sI
        });
      return II
    }

    function MI(II) {
      return `${II.strict?"strict":"allow"}.${II.program}`
    }

    function OI(II) {
      return !II.hooks.vertex && !II.hooks.surface && !II.hooks.light
    }

    function lI(II, RI) {
      return "off" !== RI && (null === II || II.some((II => II.key.strict === ("strict" === RI) && !OI(II))))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);