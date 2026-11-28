export const id = 161;
export const ids = [161];
export const modules = {
  35306: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      e: () => WJ
    });
    var eJ = cJ(280),
      sJ = cJ(110),
      nJ = cJ(35310);

    function WJ() {
      var JJ, ZJ, cJ;
      return null !== (JJ = (0, eJ.l)(null !== (ZJ = null === (cJ = (0, sJ.o)()) || void 0 === cJ ? void 0 : cJ.renderer) && void 0 !== ZJ ? ZJ : null, (0, sJ.k)())) && void 0 !== JJ ? JJ : "unknown"
    }

    function PJ(JJ, ZJ, cJ, eJ, sJ) {
      const WJ = null === ZJ ? "untimed" : `${Math.round(ZJ)} ms`;
      return `frames stalled, ${cJ}, gpu ${(0,nJ.d)(sJ)}, blocking ${WJ}, drawn ${Math.round(JJ)} ms apart, timers ${eJ.timers}, timer gap ${Math.round(eJ.longestGapMs)} ms`
    }
  },
  40642: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ
    });
    var eJ = cJ(10250),
      sJ = cJ(38044),
      nJ = cJ(40648);
    const WJ = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      PJ = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function xJ(JJ, ZJ) {
      if (JJ instanceof sJ.d) return {
        at: WJ[ZJ],
        code: 0
      };
      const cJ = (0, eJ.c)(JJ),
        xJ = "number" === typeof cJ ? cJ : 0;
      return null !== (0, nJ.g)(xJ).name ? {
        at: "refused",
        code: xJ
      } : {
        at: PJ[ZJ],
        code: xJ
      }
    }
  },
  10250: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => WJ,
      f: () => PJ,
      h: () => FJ,
      k: () => xJ
    });
    var eJ = cJ(186),
      sJ = cJ(5438);

    function nJ(JJ) {
      return WJ(JJ) === eJ.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function WJ(JJ) {
      return "object" === typeof JJ && null !== JJ ? JJ.code : void 0
    }

    function PJ(JJ) {
      var ZJ;
      return null !== (ZJ = Object.keys(sJ.e).find((ZJ => sJ.e[ZJ] === JJ))) && void 0 !== ZJ ? ZJ : null
    }

    function xJ(JJ) {
      return "notWhitelisted" === JJ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const FJ = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35310: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return String(JJ).replace(/\d/g, (JJ => String.fromCharCode(97 + Number(JJ))))
    }
    cJ.d(ZJ, {
      d: () => eJ
    })
  },
  40648: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      g: () => xJ,
      h: () => WJ,
      k: () => sJ
    });
    var eJ = cJ(186);

    function sJ(JJ) {
      const ZJ = JJ.endsWith(eJ.m);
      return {
        text: (ZJ ? JJ.slice(0, -eJ.m.length) : JJ) || null,
        dropsCache: ZJ
      }
    }
    const nJ = "Either your internet isn't working or this is a bug.";

    function WJ(JJ, ZJ) {
      const cJ = xJ(JJ);
      return null !== cJ.name && "" === eJ.e[cJ.name].text && null !== ZJ ? ZJ : cJ.reason
    }
    const PJ = "You were removed from the game.";

    function xJ(JJ) {
      var ZJ;
      let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sJ = null !== (ZJ = Object.keys(eJ.e).find((ZJ => eJ.e[ZJ].code === JJ))) && void 0 !== ZJ ? ZJ : null;
      if (null === sJ) return {
        code: JJ,
        name: sJ,
        reason: null !== cJ && void 0 !== cJ ? cJ : `${nJ}\nCode: ${JJ}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: WJ,
        canReconnect: xJ = !1
      } = eJ.e[sJ], FJ = JJ === eJ.e.outdatedVersion.code || JJ === eJ.e.loadRecaptchaError.code;
      return {
        code: JJ,
        name: sJ,
        reason: "" !== WJ ? WJ : null !== cJ && void 0 !== cJ ? cJ : JJ === eJ.e.gameOrPluginKick.code ? PJ : `Code: ${JJ}`,
        canReconnect: xJ,
        automaticallyReconnect: JJ === eJ.e.customGameUpdated.code || JJ === eJ.e.duplicateLobbyNameError.code,
        requiresRefresh: FJ
      }
    }
  },
  42624: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      e: () => iJ,
      h: () => WJ,
      i: () => sJ,
      j: () => PJ,
      m: () => FJ
    });
    class eJ extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sJ(JJ) {
      return JJ instanceof RangeError && /call stack/i.test(JJ.message) || JJ instanceof Error && "InternalError" === JJ.name && /recursion/i.test(JJ.message)
    }
    const nJ = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function WJ(JJ) {
      var ZJ;
      return JJ instanceof WebAssembly.RuntimeError || JJ instanceof eJ || sJ(JJ) && nJ.test(null !== (ZJ = JJ.stack) && void 0 !== ZJ ? ZJ : "")
    }

    function PJ(JJ, ZJ) {
      if (WJ(JJ)) throw JJ;
      console.error(ZJ, JJ)
    }

    function xJ(JJ, ZJ, cJ, sJ, nJ) {
      if (ZJ % sJ !== 0 || ZJ + cJ > JJ.byteLength) throw new eJ(`${nJ}: ${cJ} bytes at ${ZJ}, ${sJ}-aligned, outside ${JJ.byteLength} bytes of memory`)
    }

    function FJ(JJ, ZJ, cJ, eJ, sJ) {
      return 0 === cJ ? null : (xJ(ZJ, cJ, eJ * JJ.BYTES_PER_ELEMENT, JJ.BYTES_PER_ELEMENT, sJ), new JJ(ZJ, cJ, eJ))
    }

    function iJ(JJ, ZJ, cJ, eJ, sJ) {
      return 0 === ZJ ? null : (xJ(JJ, ZJ, cJ, eJ, sJ), new DataView(JJ, ZJ, cJ))
    }
  },
  42664: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => cZ,
      D: () => XJ,
      H: () => WZ,
      I: () => nZ,
      J: () => eZ,
      M: () => xZ,
      P: () => IZ,
      R: () => PZ,
      V: () => sZ,
      X: () => FZ,
      _: () => kJ,
      bb: () => RZ,
      d: () => VJ,
      e: () => wZ,
      fb: () => gZ,
      gb: () => dJ,
      h: () => EZ,
      j: () => tZ,
      jb: () => MJ,
      m: () => jZ,
      q: () => SZ,
      t: () => qZ,
      w: () => pZ,
      x: () => bZ,
      y: () => JZ
    });
    var eJ = cJ(365),
      sJ = cJ(274),
      nJ = cJ(280),
      WJ = cJ(16),
      PJ = cJ(4010),
      xJ = cJ(704),
      FJ = cJ(5316),
      iJ = cJ(3980),
      hJ = cJ(4775),
      SJ = cJ(80),
      RJ = cJ(119),
      CJ = cJ(360),
      tJ = cJ(31),
      gJ = cJ(351),
      pJ = cJ(101),
      qJ = cJ(667),
      jJ = cJ(336),
      IJ = cJ(110),
      wJ = cJ(107),
      LJ = cJ(5685),
      AJ = cJ(42673),
      bJ = cJ(1777),
      EJ = cJ(42682),
      HJ = cJ(42685),
      aJ = cJ(35421),
      vJ = cJ(42691),
      zJ = cJ(42698);
    const QJ = "bloxd-webgpuOffAfterLoss",
      VJ = "context:webgl",
      GJ = "probe:threw";

    function kJ(JJ) {
      return JJ.includes("Web page caused context loss and was blocked")
    }

    function dJ() {
      const JJ = document.createElement("canvas");
      let ZJ = "";
      JJ.addEventListener("webglcontextcreationerror", (JJ => {
        ZJ = JJ.statusMessage
      }));
      try {
        var cJ, eJ;
        null === (cJ = JJ.getContext("webgl")) || void 0 === cJ || null === (eJ = cJ.getExtension("WEBGL_lose_context")) || void 0 === eJ || eJ.loseContext()
      } catch (sJ) {
        return String(sJ)
      }
      return ZJ
    }

    function MJ(JJ) {
      let ZJ;
      try {
        ZJ = JJ.getContext("webgl", {
          powerPreference: IJ.b
        })
      } catch {
        ZJ = null
      }
      if (null === ZJ) return null;
      let cJ = null;
      try {
        const JJ = ZJ.getParameter(ZJ.MAX_TEXTURE_SIZE);
        cJ = "number" === typeof JJ && JJ > 0 ? JJ : null
      } catch {
        cJ = null
      }
      try {
        var eJ;
        null === (eJ = ZJ.getExtension("WEBGL_lose_context")) || void 0 === eJ || eJ.loseContext()
      } catch {}
      return cJ
    }
    const YJ = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function uJ() {
      return "ios" === (0, SJ.getOperatingSystem)() ? "ios" : "other"
    }
    const OJ = "mali_valhall",
      KJ = new Set(["nvidia_pre_turing"]),
      lJ = new Set(["intel_gen7_8"]),
      NJ = new Set(["powervr_rogue"]);

    function yJ(JJ, ZJ, cJ) {
      return YJ.has(JJ) ? "android_arm" === JJ && ZJ === OJ && "mobileAndroid" !== cJ ? "webgpu_default" : "webgl_default" : null
    }

    function DJ(JJ) {
      return function(JJ) {
        try {
          return JJ()
        } catch {
          return null
        }
      }((() => {
        var ZJ, cJ, eJ, WJ;
        const PJ = null !== (ZJ = null === (cJ = JJ.info) || void 0 === cJ ? void 0 : cJ.vendor) && void 0 !== ZJ ? ZJ : "";
        return "windows" === (0, SJ.getOperatingSystem)() && "" !== PJ && "intel" !== (0, SJ.normaliseGpuVendor)(PJ) ? null : ((0, SJ.seedGpuVendor)(PJ), yJ((0, sJ.k)(), (0, nJ.h)(PJ, null !== (eJ = null === (WJ = JJ.info) || void 0 === WJ ? void 0 : WJ.architecture) && void 0 !== eJ ? eJ : ""), RJ.siteUsed))
      }))
    }

    function BJ() {
      var JJ;
      return {
        gpu: null !== (JJ = navigator.gpu) && void 0 !== JJ ? JJ : null,
        webgl2: vJ.d,
        webgl1: () => function(JJ) {
          let ZJ, cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AJ.b;
          try {
            ZJ = JJ.getContext("webgl")
          } catch {
            ZJ = null
          }
          if (null === ZJ) return [VJ];
          const eJ = [];
          try {
            for (const sJ of cJ.extensions) null === ZJ.getExtension(sJ) && eJ.push(sJ);
            for (const [sJ, nJ] of Object.entries(cJ.limits)) {
              const JJ = ZJ[sJ],
                cJ = "number" === typeof JJ ? ZJ.getParameter(JJ) : null;
              ("number" !== typeof cJ || cJ < nJ) && eJ.push(`limit:${sJ}`)
            }
            const JJ = ZJ.getShaderPrecisionFormat(ZJ.VERTEX_SHADER, ZJ.HIGH_FLOAT);
            (null === JJ || JJ.precision < cJ.vertexHighFloatBits) && eJ.push("precision:vertex_high_float")
          } catch {
            eJ.push(GJ)
          }
          try {
            var sJ;
            null === (sJ = ZJ.getExtension("WEBGL_lose_context")) || void 0 === sJ || sJ.loseContext()
          } catch {}
          return eJ
        }(document.createElement("canvas")),
        webgl1First: () => mJ((() => function(JJ, ZJ) {
          if ("chrome_os" !== JJ) return !1;
          const cJ = ZJ();
          return null !== cJ && NJ.has((0, nJ.k)(cJ.vendor, cJ.renderer))
        }((0, SJ.getOperatingSystem)(), IJ.D))),
        offAfterLoss: JJ => mJ((() => JJ ? (0, gJ.L)() : WJ.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: jJ.i,
        oldIntelDriver: JJ => mJ((() => (0, pJ.d)(JJ))),
        intelGen9: JJ => mJ((() => (0, pJ.l)(JJ))),
        storeIntelGen9Verdict: JJ => {
          tJ.k.setItem(pJ.G, JJ)
        },
        gpuClassWebGlArm: DJ,
        storeGpuClassVerdict: JJ => {
          tJ.k.setItem(pJ.C, JJ)
        },
        gpuClassOnWebGl: JJ => (0, qJ.e)(JJ),
        webGlDefaultFamily: JJ => lJ.has((0, nJ.h)(JJ.vendor, JJ.architecture)),
        storeWebGlDefaultFamilyVerdict: JJ => {
          tJ.k.setItem(pJ.O, JJ)
        },
        override: () => rJ(),
        claimed: () => fJ((0, xJ.k)()),
        webGpuSetting: () => {
          const JJ = tJ.k.getItem(eJ.nc);
          return "boolean" === typeof JJ ? JJ : null
        },
        heldBack: () => qJ.i,
        storeHoldbackSpared: JJ => {
          tJ.k.setItem(pJ.z, JJ)
        },
        intelGen9OnWebGl: () => qJ.j,
        QC: () => mJ((() => (0, hJ.g)(SJ.featureFlags.settings.canUseShaderPacks))),
        windows: () => mJ((() => "windows" === (0, SJ.getOperatingSystem)())),
        defaultCompatibility: aJ.c
      }
    }

    function rJ() {
      let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, PJ.r)("render") && "webgl1" === (0, PJ.p)("renderer")) return "webgl1";
      const ZJ = [() => new URLSearchParams(window.location.search).get(iJ.b), () => tJ.k.getItem(iJ.c), () => {
        const ZJ = localStorage.getItem(QJ);
        return null !== ZJ && JJ && localStorage.removeItem(QJ), "1" === ZJ ? "webgl2" : null
      }];
      for (const cJ of ZJ) {
        let JJ = null;
        try {
          JJ = fJ(cJ())
        } catch {}
        if (null !== JJ) return JJ
      }
      return null
    }

    function mJ(JJ) {
      try {
        return JJ()
      } catch {
        return !1
      }
    }

    function fJ(JJ) {
      return "lite" === JJ ? "webgpu" : "webgl2" === JJ || "babylon" === JJ ? "webgl" : null
    }

    function XJ(JJ) {
      return "none" === JJ || "compatibility_mode" === JJ
    }
    async function UJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BJ();
      const ZJ = await async function(JJ) {
        const ZJ = oJ(JJ),
          {
            source: cJ
          } = ZJ,
          eJ = !ZJ.asked,
          sJ = "gpu" in ZJ && ZJ.heldBack,
          WJ = function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return sJ && !XJ(JJ) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: cJ
            } : {
              reason: JJ,
              adapter: ZJ,
              source: cJ
            }
          };
        if (!("gpu" in ZJ)) return WJ(ZJ.refused);
        let PJ;
        try {
          PJ = await (0, bJ.f)((0, wJ.q)(ZJ.gpu, {
            compatibility: TJ(JJ, ZJ)
          }), LZ, `requestAdapter didn't settle in ${LZ/1e3} s`)
        } catch {
          return WJ("adapter_error")
        }
        if ("string" === typeof PJ) return WJ(PJ);
        const {
          adapter: xJ,
          compatibility: FJ
        } = PJ, iJ = (0, wJ.c)(xJ);
        if ((0, wJ.i)(xJ)) return WJ("software_adapter", iJ);
        const hJ = JJ.windows() && function(JJ) {
          return KJ.has((0, nJ.h)(JJ.vendor, JJ.architecture))
        }(iJ);
        if (JJ.storeHoldbackSpared(hJ), sJ && !hJ) return WJ("webgl_holdback");
        const SJ = JJ.intelGen9(xJ);
        JJ.storeIntelGen9Verdict(SJ);
        const RJ = SJ ? null : JJ.gpuClassWebGlArm(xJ);
        JJ.storeGpuClassVerdict(null !== RJ && void 0 !== RJ && RJ);
        const CJ = JJ.webGlDefaultFamily(iJ);
        if (JJ.storeWebGlDefaultFamilyVerdict(CJ), eJ && JJ.oldIntelDriver(xJ)) return WJ("old_intel_driver", iJ);
        if ("default" === cJ && SJ && JJ.intelGen9OnWebGl()) return WJ("intel_gen9", iJ);
        if ("default" === cJ && null !== RJ && JJ.gpuClassOnWebGl(RJ)) return WJ("gpu_class_webgl", iJ);
        if ("default" === cJ && CJ) return WJ("gpu_wasm_arm", iJ);
        return WJ(FJ ? "compatibility_mode" : "none", iJ)
      }(JJ);
      if (XJ(ZJ.reason)) return {
        backend: "webgpu",
        ...ZJ
      };
      const cJ = "webgl1" === JJ.override(),
        eJ = "not_requested" === ZJ.reason && ("override" === ZJ.source || "claim" === ZJ.source),
        sJ = !cJ && !eJ && JJ.webgl1First();
      if (!cJ && !sJ && JJ.webgl2()) return {
        backend: "webgl",
        ...ZJ
      };
      const WJ = JJ.webgl1();
      return 0 === WJ.length ? {
        backend: "webgl1",
        ...ZJ
      } : sJ && JJ.webgl2() ? {
        backend: "webgl",
        ...ZJ
      } : {
        missing: WJ
      }
    }

    function TJ(JJ, ZJ) {
      let {
        source: cJ,
        asked: eJ
      } = ZJ;
      return eJ || "default" === cJ ? (0, aJ.h)(eJ, JJ.defaultCompatibility) : void 0
    }

    function oJ(JJ) {
      const ZJ = JJ.override(),
        cJ = JJ.webGpuSetting(),
        eJ = null === ZJ && !0 !== cJ && JJ.QC(),
        sJ = null !== ZJ || null !== cJ || eJ ? null : JJ.claimed(),
        nJ = null !== ZJ ? "override" : !0 === cJ ? "setting" : eJ ? "pack" : !1 === cJ ? "setting" : null !== sJ ? "claim" : "default",
        WJ = function(JJ) {
          return "override" === JJ || "setting" === JJ
        }(nJ);
      if ("webgl" === ZJ || "webgl1" === ZJ || "webgl" === sJ || "setting" === nJ && !1 === cJ) return {
        source: nJ,
        asked: WJ,
        refused: "not_requested"
      };
      if (!JJ.gpu) return {
        source: nJ,
        asked: WJ,
        refused: "no_webgpu_api"
      };
      const PJ = "default" === nJ && JJ.heldBack();
      if (PJ && !JJ.windows()) return {
        source: nJ,
        asked: WJ,
        refused: "webgl_holdback"
      };
      const xJ = WJ ? null : JJ.offAfterLoss("pack" === nJ) ? "off_after_loss" : JJ.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== xJ ? {
        source: nJ,
        asked: WJ,
        refused: PJ ? "webgl_holdback" : xJ
      } : {
        source: nJ,
        asked: WJ,
        heldBack: PJ,
        gpu: JJ.gpu
      }
    }

    function JZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...BJ(),
          override: () => rJ(!1)
        },
        ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SJ.isWebKit,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uJ;
      try {
        if (!ZJ()) return !1;
        const eJ = oJ(JJ);
        if (!("gpu" in eJ) || eJ.heldBack) return !1;
        const sJ = "default" === eJ.source ? yJ(cJ(), "apple", RJ.siteUsed) : null;
        return null === sJ || !JJ.gpuClassOnWebGl(sJ)
      } catch (eJ) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", eJ), !1
      }
    }
    let ZZ = !1;
    async function cZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BJ();
      if (null === JJ) return null;
      const cJ = await UJ(ZJ);
      return ZZ = !("missing" in cJ) && "webgpu" === cJ.backend && "claim" === cJ.source, "missing" in cJ ? cJ : {
        ...cJ,
        load: JJ[cJ.backend]
      }
    }
    async function eZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BJ().gpu,
        eJ = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== JJ.backend) return !1;
      const sJ = hZ(JJ, ZJ, "indirectDraws", "off", "on");
      if (null !== sJ) return sJ;
      if (null !== JJ.adapter && (0, pJ.o)(JJ.adapter, eJ)) return !0;
      if (null === cJ) return !1;
      try {
        var nJ;
        const JJ = await (0, bJ.f)(cJ.requestAdapter({
          powerPreference: "low-power"
        }).then((async JJ => (null !== JJ && await (0, wJ.f)(JJ), JJ))), LZ, `the low-power requestAdapter didn't settle in ${LZ/1e3} s`);
        return (0, pJ.o)(null !== (nJ = null === JJ || void 0 === JJ ? void 0 : JJ.info) && void 0 !== nJ ? nJ : {}, eJ)
      } catch (WJ) {
        return WJ instanceof bJ.d
      }
    }

    function sZ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SJ.pageOperatingSystem)();
      if ("webgpu" !== JJ.backend) return !1;
      const sJ = hZ(JJ, ZJ, "terrainFetch", "texture", "storage");
      return null !== sJ ? sJ : null !== JJ.adapter && ((0, pJ.i)(JJ.adapter, cJ) || (0, pJ.f)(JJ.adapter, eJ))
    }

    function nZ(JJ, ZJ) {
      if ("webgpu" !== JJ.backend) return !1;
      const cJ = hZ(JJ, ZJ, "skyOrder", "early", "last");
      return null !== cJ ? cJ : null !== JJ.adapter && (0, nJ.h)(JJ.adapter.vendor, JJ.adapter.architecture) === OJ
    }

    function WZ(JJ, ZJ) {
      if ("webgpu" !== JJ.backend) return !1;
      const cJ = hZ(JJ, ZJ, "uploadCopies", "off", "on");
      return null !== cJ ? cJ : null !== JJ.adapter && "powervr_rogue" === (0, nJ.h)(JJ.adapter.vendor, JJ.adapter.architecture)
    }

    function PZ(JJ, ZJ, cJ) {
      if ("webgpu" !== JJ.backend) return !1;
      const eJ = hZ(JJ, ZJ, "sceneDepth", "off", "on");
      return null !== eJ ? eJ : null !== JJ.adapter && (0, pJ.k)(JJ.adapter, cJ)
    }

    function xZ(JJ, ZJ) {
      return "webgl" === JJ.backend ? hZ(JJ, ZJ, "instancedTerrain", "1", "0") : null
    }

    function FZ(JJ, ZJ) {
      return "webgpu" !== JJ.backend || ZJ && (null === JJ.adapter || !(0, gJ.O)(JJ.adapter))
    }

    function iZ(JJ, ZJ, cJ, eJ) {
      const sJ = new URLSearchParams(ZJ).get(cJ),
        nJ = null !== sJ && void 0 !== sJ ? sJ : null === JJ ? null : (0, xJ.g)(cJ);
      return null !== nJ && eJ(nJ) ? (ZZ ||= null === sJ && "webgpu" === (null === JJ || void 0 === JJ ? void 0 : JJ.backend), nJ) : null
    }

    function hZ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = iZ(JJ, ZJ, cJ, (JJ => JJ === eJ || JJ === sJ));
      return null === nJ ? null : nJ === eJ
    }

    function SZ(JJ) {
      return null !== JJ && "missing" in JJ
    }

    function RZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !gZ(),
        cJ = arguments.length > 2 ? arguments[2] : void 0;
      return ZJ ? function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WJ.d,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const eJ = "start_failed" === JJ || "pipeline_failed" === JJ,
            sJ = (0, zJ.j)(JJ, cJ),
            nJ = ZJ.turnOffWebGpuAfterDeviceLoss(eJ ? "visible" : (0, gJ.q)((0, CJ.i)()), eJ, sJ);
          return ZZ && (0, xJ.v)("webgpuLoss"), ZJ.isWebGpuOffAfterLoss() && "webgpu" === fJ(tJ.k.getItem(iJ.c)) && tJ.k.removeItem(iJ.c), (0, PJ.r)("webgpuloss") && (0, FJ.b)((ZJ => {
            var cJ;
            ZJ.noteWebGpuLoss("wasm", nJ ? JJ : `${JJ}, which storage didn't keep`, null !== (cJ = sJ.message) && void 0 !== cJ ? cJ : null)
          })), nJ
        } catch {
          return !1
        }
      }(JJ, WJ.d, cJ) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const CZ = "framePacing";

    function tZ(JJ, ZJ) {
      const cJ = iZ("webgpu" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.backend) ? ZJ : null, JJ, CZ, (JJ => /^\d{1,9}$/.test(JJ)));
      return null === cJ ? void 0 : Number(cJ)
    }

    function gZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === fJ(new URLSearchParams(JJ).get(iJ.b))
      } catch {
        return !1
      }
    }

    function pZ(JJ) {
      return !!qZ(JJ) || JJ instanceof Error && !(JJ instanceof WebAssembly.RuntimeError) && JJ.message.startsWith(`${LJ.m.RenderSurfaceUnusable}:`)
    }

    function qZ(JJ) {
      const {
        name: ZJ,
        message: cJ
      } = null !== JJ && void 0 !== JJ ? JJ : {};
      return "InvalidStateError" === ZJ && "string" === typeof cJ && cJ.startsWith("GPUDevice.")
    }

    function jZ(JJ) {
      const ZJ = JJ;
      return "function" === typeof ZJ.isJ && "function" === typeof ZJ.hsJ ? ZJ : null
    }

    function IZ(JJ) {
      return "function" === typeof JJ.qp ? JJ : null
    }
    const wZ = "openRenderer";
    const LZ = 5e3,
      AZ = 15e3;

    function bZ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      return (0, bJ.f)(function(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = (0, EJ.e)(JJ, ZJ, (() => JJ.qp(cJ, eJ, sJ, nJ.indirectHangs, nJ.storagePullBreaks, nJ.splitPassBreaks, nJ.earlySky, nJ.instancedTerrain, nJ.cellLight, nJ.framesAhead, nJ.webGpuRestores, nJ.bufferCopiesCrash))),
          {
            firstVertex: PJ
          } = nJ;
        return void 0 === PJ ? WJ : WJ.then((JJ => ((0, HJ.c)(cJ, PJ), JJ)))
      }(JJ, ZJ, cJ, eJ, sJ, nJ), AZ, `${LJ.m.RenderSurfaceUnusable}: the renderer didn't open in ${AZ/1e3} s`, HZ)
    }
    async function EZ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      if ("function" !== typeof JJ.csJ) throw new Error("this core has no set_renderer");
      const WJ = await bZ(ZJ, wZ, cJ, sJ, eJ, nJ);
      try {
        JJ.csJ(WJ)
      } catch (PJ) {
        throw HZ(WJ), PJ
      }
    }

    function HZ(JJ) {
      try {
        JJ.free()
      } catch {}
    }
  },
  42826: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    const eJ = {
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
  42734: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ,
      d: () => tJ,
      h: () => SJ,
      l: () => hJ
    });
    const eJ = 2e3,
      sJ = "unavailable";
    let nJ = () => Promise.resolve().then((() => cJ(1915))),
      WJ = null,
      PJ = null,
      xJ = FJ();

    function FJ() {
      let JJ = () => {};
      return {
        promise: new Promise((ZJ => {
          JJ = () => {
            ZJ(null)
          }
        })),
        resolve: JJ
      }
    }

    function iJ() {
      if (null === WJ) {
        const JJ = nJ();
        WJ = JJ, JJ.then((ZJ => {
          WJ === JJ && (PJ = ZJ)
        }), (() => {
          WJ === JJ && (WJ = null)
        }))
      }
      return WJ
    }

    function hJ() {
      iJ().catch((() => {}))
    }

    function SJ() {
      xJ.resolve()
    }

    function RJ(JJ, ZJ, cJ, eJ) {
      if (null === JJ) return {
        errorKind: ZJ,
        fingerprint: sJ,
        dedupe: `${ZJ}|${eJ}`
      };
      const {
        fingerprint: nJ
      } = JJ.clientErrorKey(ZJ, cJ, eJ);
      return {
        errorKind: ZJ,
        fingerprint: nJ,
        dedupe: nJ
      }
    }

    function CJ(JJ, ZJ, cJ, eJ) {
      return null === PJ ? eJ ? (hJ(), RJ(null, JJ, ZJ, cJ)) : null : RJ(PJ, JJ, ZJ, cJ)
    }
    async function tJ(JJ, ZJ, cJ) {
      let sJ;
      const nJ = new Promise((JJ => {
        sJ = setTimeout((() => {
          JJ(null)
        }), eJ)
      }));
      try {
        return RJ(await Promise.race([iJ(), nJ, xJ.promise]), JJ, ZJ, cJ)
      } catch {
        return RJ(null, JJ, ZJ, cJ)
      } finally {
        clearTimeout(sJ)
      }
    }
  },
  42728: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BUILT_IN_ANIMATIONS_SITE: () => JZ,
      CAMERA_DIRECTOR_SITE: () => WZ,
      CORE_ERRORS_SITE: () => yJ,
      EVENT_OVERFLOW_SITE: () => oJ,
      FIRST_VIEW_SITE: () => eZ,
      GraphicsLostError: () => ec,
      JOIN_SITE: () => BJ,
      LEAVE_SITE: () => rJ,
      MAIN_THREAD_SITE: () => sZ,
      MODEL_FEED_SITE: () => mJ,
      MODEL_POOL_SITE: () => fJ,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => FZ,
      NON_FATAL_REPORTS_PER_SESSION: () => aZ,
      PREVIEW_ANIMATIONS_SITE: () => TJ,
      RENDER_RELOAD_SITE: () => UJ,
      REQUEST_DEVICE_SITE: () => nZ,
      TEXTURE_NAMES_SITE: () => XJ,
      TEXTURE_PACK_FEED_SITE: () => ZZ,
      TEXTURE_PACK_SWAP_SITE: () => cZ,
      TurnstilePageError: () => Cc,
      WASM_LOAD_SITE: () => DJ,
      countRenderLost: () => Uc,
      crashError: () => kZ,
      crashReportsSettled: () => DZ,
      deviceLossFields: () => XZ,
      deviceLossWords: () => rc,
      flushCrashReports: () => NZ,
      joinFailureCode: () => tc,
      loadRecoveryCode: () => xc,
      lokiTransport: () => SZ,
      modelFailureCode: () => Lc,
      readTrap: () => oZ,
      renderLoss: () => Xc,
      renderReloadMessage: () => mc,
      reportCameraDirectorFault: () => Nc,
      reportCoreErrors: () => mZ,
      reportCrash: () => dZ,
      reportDataLoadFailure: () => ee,
      reportDisconnect: () => Ic,
      reportDroppedRequiredLimits: () => ic,
      reportEventOverflow: () => zc,
      reportFirstViewNoTerrain: () => Yc,
      reportFirstViewUnshown: () => uc,
      reportLightFault: () => Gc,
      reportLoadRecovery: () => Fc,
      reportLoadReload: () => Sc,
      reportMainStall: () => Oc,
      reportMemoryShed: () => dc,
      reportModelFailure: () => Ac,
      reportModelPoolFailure: () => bc,
      reportModelsModuleRetry: () => Ec,
      reportNoBackendRetry: () => Wc,
      reportPageJoinFailure: () => pc,
      reportReconnectGaveUp: () => wc,
      reportRenderRecovery: () => OZ,
      reportRenderReload: () => Je,
      reportReplayFault: () => lc,
      reportStaleBuildReload: () => ne,
      reportStoppedCore: () => Zc,
      reportTerrainTextureFailure: () => Ze,
      reportTexturePackFeedLoadFailure: () => ac,
      reportTexturePackKeptOut: () => vc,
      reportUnstreamedCoreLoad: () => Rc,
      reportUnusedSeat: () => jc,
      reportWorkerLost: () => Qc,
      reportWorkerStartTimeout: () => Kc,
      reportWorldgenGaveUp: () => kc,
      reportWorldgenLoadFailure: () => Hc,
      reportWorldgenWorkerLost: () => Vc,
      resetCrashReports: () => BZ,
      setCrashAdPreload: () => wZ,
      setCrashBackend: () => IZ,
      setCrashScreen: () => pZ,
      setCrashTransport: () => tZ,
      showCrash: () => Jc,
      showJoinFailure: () => gc,
      showUnsupported: () => sc,
      unknownSkyWords: () => rZ,
      unsupportedCrashScreen: () => nc,
      warmCrashCounts: () => YZ
    });
    var eJ = cJ(1084),
      sJ = cJ(1389),
      nJ = cJ(163),
      WJ = cJ(1385),
      PJ = cJ(1334),
      xJ = cJ(280),
      FJ = cJ(1921),
      iJ = cJ(5064),
      hJ = cJ(42734),
      SJ = cJ(5680),
      RJ = cJ(42741),
      CJ = cJ(35310),
      tJ = cJ(2479),
      gJ = cJ(35306),
      pJ = cJ(5188),
      qJ = cJ(119),
      jJ = cJ(110),
      IJ = cJ(2481),
      wJ = cJ(38044),
      LJ = cJ(1777),
      AJ = cJ(42750),
      bJ = cJ(42755),
      EJ = cJ(42576),
      HJ = cJ(42765),
      aJ = cJ(42774),
      vJ = cJ(38041),
      zJ = cJ(2407),
      QJ = cJ(2414),
      VJ = cJ(42792),
      GJ = cJ(42759),
      kJ = cJ(42817),
      dJ = cJ(38316),
      MJ = cJ(676),
      YJ = cJ(4531),
      uJ = cJ(37577),
      OJ = cJ(42682),
      KJ = cJ(37587),
      lJ = cJ(42835);
    const NJ = "[bloxd-wasm-client]",
      yJ = "coreErrors",
      DJ = "wasmLoad",
      BJ = "join",
      rJ = "leave",
      mJ = "modelFeed",
      fJ = "modelWorkerPool",
      XJ = "textureNames",
      UJ = "renderReload",
      TJ = "previewAnimations",
      oJ = "eventOverflow",
      JZ = "builtInAnimations",
      ZZ = "texturePackFeed",
      cZ = "texturePackSwap",
      eZ = "firstView",
      sZ = "mainThread",
      nZ = "requestDevice",
      WZ = "cameraDirector",
      PZ = 300,
      xZ = 64,
      FZ = 8;
    let iZ = 0;
    const hZ = new Set,
      SZ = (JJ, ZJ) => {
        const cJ = LZ[JJ.kind],
          eJ = {
            backend: qZ,
            adPreload: jZ
          };
        if (null === cJ) return void RZ(JJ, ZJ, eJ, null);
        const sJ = (0, hJ.b)(cJ, JJ.message, JJ.code, JJ.fatal);
        null === sJ ? lZ("Loki", (async () => {
          RZ(JJ, ZJ, eJ, await (0, hJ.d)(cJ, JJ.message, JJ.code))
        })) : RZ(JJ, ZJ, eJ, sJ)
      };

    function RZ(JJ, ZJ, cJ, eJ) {
      let {
        backend: sJ,
        adPreload: nJ
      } = cJ;
      const {
        kind: WJ,
        code: xJ,
        site: iJ,
        fatal: hJ,
        details: SJ
      } = JJ;
      if (!hJ)
        if (null === eJ || (0, FJ.d)(eJ.errorKind) || hZ.has(eJ.dedupe)) {
          if (iZ >= FZ) return;
          iZ++
        } else hZ.add(eJ.dedupe);
      const RJ = {
        ...SJ,
        kind: WJ,
        code: xJ,
        site: iJ,
        fatal: String(hJ),
        backend: sJ
      };
      nJ && (RJ.adPreload = "true"), null !== eJ && (RJ.errorKind = eJ.errorKind, RJ.fingerprint = eJ.fingerprint), ZJ instanceof Error && "string" === typeof ZJ.stack && (RJ.causeStack = ZJ.stack.slice(0, 2e3)), (0, PJ.ft)(kZ(JJ, ZJ), RJ)
    }
    let CZ = SZ;

    function tZ(JJ) {
      const ZJ = CZ;
      return CZ = JJ, ZJ
    }
    let gZ = () => {};

    function pZ(JJ) {
      const ZJ = gZ;
      return gZ = JJ, ZJ
    }
    let qZ = "unpicked",
      jZ = !1;

    function IZ(JJ) {
      qZ = JJ
    }

    function wZ(JJ) {
      jZ = JJ
    }
    const LZ = {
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
      AZ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      bZ = new Set(["unstreamedLoad"]),
      EZ = new Set(["linkCensus", "linksReadAfterView"]);
    let HZ = !1;
    const aZ = 20,
      vZ = new Map;
    let zZ = 0,
      QZ = 0;
    const VZ = new Set,
      GZ = new Set;

    function kZ(JJ, ZJ) {
      const cJ = Object.assign(new Error(`${JJ.code}: ${JJ.message}`), {
        name: "WasmClientCrash",
        cause: null !== ZJ && void 0 !== ZJ ? ZJ : void 0
      });
      return ZJ instanceof Error && ZJ.stack && (cJ.stack = ZJ.stack), cJ
    }

    function dZ(JJ) {
      var ZJ, eJ;
      const {
        kind: sJ,
        code: nJ,
        site: WJ,
        fatal: PJ,
        message: xJ,
        error: FJ
      } = JJ, iJ = !1 !== JJ.toTransport && !bZ.has(sJ), hJ = !PJ && iJ && !EZ.has(sJ), SJ = {
        kind: sJ,
        code: nJ,
        site: WJ,
        fatal: PJ,
        message: xJ,
        details: null !== (ZJ = JJ.details) && void 0 !== ZJ ? ZJ : {}
      }, RJ = `${nJ}@${WJ}${void 0===JJ.instance?"":`#${JJ.instance}`}${PJ?"!":""}`, CJ = (null !== (eJ = vZ.get(RJ)) && void 0 !== eJ ? eJ : 0) + 1;
      if (vZ.set(RJ, CJ), void 0 !== JJ.countAs && 1 === CJ && uZ(JJ.countAs), CJ > 1 ? 0 === (CJ & CJ - 1) && KZ((() => {
          console.warn(`${NJ} ${nJ} at ${WJ} reported ${CJ} times`)
        })) : hJ && zZ >= aZ ? KZ((() => {
          console.warn(`${NJ} ${sJ} ${nJ} at ${WJ}: ${xJ} (not sent: the session's ${aZ} went)`, SJ.details, null !== FJ && void 0 !== FJ ? FJ : "")
        })) : (hJ && zZ++, function(JJ, ZJ, eJ, sJ) {
          var nJ, WJ;
          const {
            kind: PJ,
            code: xJ,
            site: FJ,
            fatal: iJ,
            message: hJ,
            details: SJ
          } = JJ;
          KZ((() => {
            (iJ ? console.error : console.warn)(`${NJ} ${PJ} ${xJ} at ${FJ}: ${hJ}`, SJ, null !== ZJ && void 0 !== ZJ ? ZJ : "")
          }));
          const RJ = AZ[PJ],
            CJ = null !== (nJ = null !== (WJ = LZ[PJ]) && void 0 !== WJ ? WJ : RJ) && void 0 !== nJ ? nJ : null;
          sJ || null === CJ || MZ((async () => {
            const {
              reportCappedWasmFailure: ZJ,
              reportUncappedWasmFailure: eJ,
              reportWasmFailure: sJ
            } = await cJ.e(218).then((() => cJ(35302))), nJ = EZ.has(PJ) ? eJ : void 0 === RJ ? sJ : ZJ, WJ = function(JJ) {
              let {
                kind: ZJ,
                site: cJ,
                fatal: eJ,
                details: sJ
              } = JJ;
              if ("crash" !== ZJ) return;
              return {
                ...sJ,
                site: cJ,
                fatal: String(eJ)
              }
            }(JJ);
            void 0 === WJ ? nJ(CJ, hJ, xJ) : nJ(CJ, hJ, xJ, WJ)
          }));
          eJ && KZ((() => {
            CZ(JJ, ZJ)
          }))
        }(SJ, FJ, iJ, void 0 !== JJ.countAs)), PJ) {
        var tJ;
        const ZJ = null !== (tJ = JJ.screen) && void 0 !== tJ ? tJ : {
          text: (0, dJ.g)(SJ, !0),
          reload: !0,
          stillBlocked: null
        };
        KZ((() => {
          gZ(ZJ)
        }))
      }
      return SJ
    }

    function MZ(JJ) {
      lZ("counts", (async () => {
        const {
          peekVisitSessionId: ZJ
        } = await Promise.resolve().then((() => cJ(689)));
        null !== ZJ() && (await JJ(), HZ = !0)
      }))
    }

    function YZ() {
      Promise.all([Promise.resolve().then((() => cJ(689))), cJ.e(218).then((() => cJ(35302)))]).catch((JJ => {
        console.warn(`${NJ} the counts' modules didn't load ahead`, JJ)
      }))
    }

    function uZ(JJ) {
      VZ.has(JJ.errorKind) || (VZ.add(JJ.errorKind), MZ((async () => {
        const {
          reportClientError: ZJ
        } = await Promise.resolve().then((() => cJ(1911)));
        ZJ(JJ.errorKind, JJ.error, JJ.code, !0, void 0, JJ.fields)
      })))
    }

    function OZ(JJ, ZJ) {
      lZ("render_lost", (async () => {
        const [{
          reportClientError: eJ
        }, {
          CAPPED_COUNTS_VISIT_CAP: sJ
        }] = await Promise.all([Promise.resolve().then((() => cJ(1911))), cJ.e(218).then((() => cJ(35302)))]);
        eJ("render_lost", ZJ, JJ, !0, sJ)
      }))
    }

    function KZ(JJ) {
      try {
        JJ()
      } catch (ZJ) {
        try {
          console.warn(`${NJ} could not send a report`, ZJ)
        } catch {}
      }
    }

    function lZ(JJ, ZJ) {
      try {
        const cJ = ZJ().catch((ZJ => {
          console.warn(`${NJ} could not send the report to ${JJ}`, ZJ)
        })).finally((() => {
          GZ.delete(cJ)
        }));
        GZ.add(cJ)
      } catch (cJ) {
        console.warn(`${NJ} could not send the report to ${JJ}`, cJ)
      }
    }
    async function NZ(JJ) {
      let ZJ;
      (0, hJ.h)();
      const cJ = new Promise((cJ => {
        ZJ = setTimeout(cJ, JJ)
      }));
      await Promise.race([yZ(), cJ]), clearTimeout(ZJ)
    }
    async function yZ() {
      if (await Promise.allSettled([...GZ]), HZ) try {
        const {
          flushClientAnalyticsEvents: JJ
        } = await Promise.resolve().then((() => cJ(1589)));
        await JJ()
      } catch (JJ) {
        console.warn(`${NJ} could not send the counts`, JJ)
      }
    }
    async function DZ() {
      for (; GZ.size > 0;) await Promise.allSettled([...GZ])
    }

    function BZ() {
      vZ.clear(), zZ = 0, HZ = !1, iZ = 0, hZ.clear(), QZ = 0, VZ.clear(), (0, RJ.s)()
    }

    function rZ(JJ) {
      const ZJ = "object" === typeof JJ && null !== JJ ? JJ.type : JJ;
      return "string" !== typeof ZJ ? "sky not named" : `sky ${JSON.stringify(Array.from(ZJ).slice(0,xZ).join(""))}`
    }

    function mZ(JJ, ZJ, cJ, eJ) {
      QZ += ZJ;
      for (const {
          code: PJ,
          detail: xJ
        }
        of JJ) {
        var sJ, nJ, WJ;
        const JJ = (0, SJ.ne)(PJ),
          ZJ = (0, RJ.g)(PJ, xJ),
          FJ = ZJ ? "CORE-RenderLinkPending" : `CORE-${JJ}`,
          iJ = (0, RJ.b)(PJ, xJ),
          hJ = null === eJ || void 0 === eJ ? void 0 : eJ(PJ, xJ),
          tJ = void 0 !== (null === iJ || void 0 === iJ ? void 0 : iJ.gpuDetails),
          gJ = tJ ? null === (sJ = (0, jJ.C)()) || void 0 === sJ ? void 0 : sJ.renderer : void 0,
          pJ = tJ ? ` ${(0,RJ.i)()}` : "",
          qJ = Array.from([gJ && `gpu ${(0,CJ.d)(gJ)}`, hJ].filter(Boolean).join("; ")).slice(0, PZ).join(""),
          IJ = `core error ${JJ}${null!==(nJ=null===iJ||void 0===iJ?void 0:iJ.words)&&void 0!==nJ?nJ:""}${pJ}${qJ?`: ${qJ}`:""}`,
          wJ = {
            errorCode: String(PJ),
            detail: String(xJ),
            droppedBefore: String(QZ),
            wasmBuild: cJ.wasm,
            clientVersion: cJ.client,
            ...null === iJ || void 0 === iJ ? void 0 : iJ.gpuDetails,
            ...XZ(PJ, xJ)
          };
        null !== iJ && (0, RJ.o)(iJ) ? KZ((() => {
          console.warn(`${NJ} coreError ${FJ}: ${IJ} (not sent: the session's render warnings of its kind went)`, wJ)
        })) : fZ(PJ) ? KZ((() => {
          console.warn(`${NJ} coreError ${FJ}: ${IJ} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, wJ)
        })) : dZ({
          kind: ZJ ? "recovered" : TZ(PJ, xJ),
          code: FJ,
          site: yJ,
          fatal: !1,
          message: IJ,
          details: wJ,
          instance: null !== (WJ = null === iJ || void 0 === iJ ? void 0 : iJ.instance) && void 0 !== WJ ? WJ : UZ(PJ, xJ)
        })
      }
    }

    function fZ(JJ) {
      if (JJ !== SJ.G.AudioUnknownSound && JJ !== SJ.G.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: ZJ,
        lobbyName: cJ
      } = (0, WJ.b)();
      return null !== ZJ && (!!(0, eJ.k)(ZJ) || JJ === SJ.G.AudioUnknownSound && (0, sJ.g)(ZJ, cJ))
    }

    function XZ(JJ, ZJ) {
      if (JJ !== SJ.G.RenderDeviceLost) return;
      const cJ = ZJ >>> SJ.O.LINKS_IN_FLIGHT_SHIFT & SJ.O.LINKS_IN_FLIGHT_MAX,
        eJ = ZJ >>> SJ.O.OLDEST_LINK_SHIFT & SJ.O.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(cJ),
        oldestLinkMs: String(eJ * SJ.O.OLDEST_LINK_UNIT_MS)
      }
    }

    function UZ(JJ, ZJ) {
      return JJ === SJ.G.RenderDeviceLost && 0 !== (ZJ & SJ.O.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function TZ(JJ, ZJ) {
      return JJ === SJ.G.JobsHeapGaveUp ? "meshHeap" : (0, RJ.h)(JJ, ZJ) ? "linksReadAfterView" : (0, RJ.c)(JJ, ZJ) ? "linkCensus" : "coreError"
    }

    function oZ(JJ) {
      return (0, uJ.n)(JJ instanceof OJ.d ? JJ.trap : JJ, zJ.G, zJ.db)
    }

    function Jc(JJ, ZJ, cJ) {
      return cc(JJ, ZJ, cJ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Zc(JJ, ZJ, cJ) {
      return cc(JJ, ZJ, cJ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function cc(JJ, ZJ, cJ, eJ, sJ) {
      let {
        memoryDetails: nJ = {},
        memoryStep: WJ
      } = eJ;
      const {
        code: PJ,
        details: xJ,
        message: FJ
      } = (0, AJ.M)(JJ, ZJ), iJ = [];
      Object.assign(xJ, (0, KJ.f)(JJ.error)), null !== cJ && (xJ.trapKind = cJ.kind, null !== cJ.panic && (xJ.panic = (0, uJ.k)(cJ.panic)), cJ.refusedBytes > 0 && (xJ.refusedAllocation = String(cJ.refusedBytes)), iJ.push((0, uJ.p)(cJ.kind, cJ.refusedBytes))), void 0 !== WJ && iJ.push(`memory=${WJ}`);
      const hJ = JJ.error instanceof ec;
      return hJ && (0, MJ.D)(), dZ({
        kind: "crash",
        code: PJ,
        site: JJ.site,
        fatal: sJ,
        message: [...iJ, FJ].join("; "),
        details: {
          ...xJ,
          ...nJ,
          ...void 0 === WJ ? {} : {
            memoryStep: WJ
          }
        },
        error: JJ.error,
        screen: hJ ? nc("graphicsLost") : void 0
      })
    }
    class ec extends Error {}

    function sc(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== JJ && (0, MJ.D)(), dZ({
        kind: "unsupported",
        code: ZJ,
        site: DJ,
        fatal: !0,
        message: cJ,
        details: {
          ...eJ,
          cause: JJ,
          status: ZJ
        },
        screen: nc(JJ)
      })
    }

    function nc(JJ) {
      const ZJ = (0, nJ.x)(qJ.siteUsed),
        cJ = (0, dJ.x)(JJ, ZJ),
        eJ = "noContext" === JJ || "graphicsLost" === JJ ? (0, dJ.n)(JJ, ZJ) : null;
      return {
        text: cJ,
        reload: "general:tryAgain" === cJ.confirm,
        stillBlocked: eJ
      }
    }

    function Wc(JJ, ZJ, cJ) {
      return dZ({
        kind: "recovered",
        code: "reprobed" === JJ ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: DJ,
        fatal: !1,
        message: cJ,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: ZJ,
          step: JJ
        }
      })
    }
    const Pc = 9;

    function xc(JJ) {
      const ZJ = "recovered" === JJ.outcome ? "recovered" : "gave_up",
        cJ = "load" === JJ.step ? `wasm_load_${ZJ}${JJ.oom?"_oom":""}` : `no_context_${ZJ}`;
      return "recovered" === JJ.outcome ? `${cJ}_t${Math.min(JJ.tries,Pc)}` : "load" === JJ.step ? `${cJ}_${JJ.stage}` : cJ
    }

    function Fc(JJ) {
      const {
        step: ZJ,
        outcome: cJ,
        tries: eJ,
        detail: sJ,
        details: nJ = {}
      } = JJ, WJ = "load" === JJ.step ? {
        stage: JJ.stage,
        ...JJ.oom ? {
          oom: "true"
        } : {}
      } : {};
      return dZ({
        kind: "recovered",
        code: xc(JJ),
        site: DJ,
        fatal: !1,
        message: sJ,
        details: {
          ...nJ,
          step: ZJ,
          outcome: cJ,
          tries: String(eJ),
          ...WJ
        }
      })
    }

    function ic(JJ) {
      return dZ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: nZ,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: JJ.join(",")
        }
      })
    }
    const hc = "reload=wasm";

    function Sc(JJ, ZJ, cJ) {
      return dZ({
        kind: "unsupported",
        code: ZJ,
        site: DJ,
        fatal: !1,
        message: [hc, cJ].join("; "),
        details: {
          cause: JJ,
          status: ZJ,
          fallback: "wasmReload"
        }
      })
    }

    function Rc() {
      const {
        code: JJ,
        message: ZJ
      } = YJ.d;
      return dZ({
        kind: "unstreamedLoad",
        code: JJ,
        site: DJ,
        fatal: !1,
        message: ZJ
      })
    }
    class Cc extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function tc(JJ) {
      return JJ instanceof HJ.o ? 0 === JJ.code ? "JOIN-matchmake" : `JOIN-${JJ.code}` : JJ instanceof HJ.b ? 0 === JJ.code ? `JOIN-${JJ.stage}` : `JOIN-${JJ.stage}-${JJ.code}` : JJ instanceof EJ.b ? "JOIN-gameCode" : JJ instanceof Cc ? "JOIN-turnstilePage" : JJ instanceof HJ.z ? "JOIN-trafficCheck" : JJ instanceof wJ.d ? "JOIN-timeout" : "JOIN-network"
    }

    function gc(JJ, ZJ) {
      const cJ = (0, KJ.k)(JJ),
        eJ = {
          wasmBuild: ZJ.wasm,
          clientVersion: ZJ.client
        },
        sJ = JJ instanceof Cc ? {
          text: (0, dJ.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        nJ = (0, aJ.f)(JJ),
        WJ = "expected" !== nJ;
      return dZ({
        kind: "join",
        code: tc(JJ),
        site: BJ,
        fatal: !0,
        message: cJ,
        details: eJ,
        error: JJ,
        screen: sJ,
        toTransport: WJ,
        instance: nJ
      })
    }

    function pc(JJ, ZJ, cJ) {
      var eJ;
      const sJ = (0, aJ.f)(JJ),
        nJ = {
          cause: (JJ instanceof HJ.b || JJ instanceof HJ.o) && null !== (eJ = JJ.serverText) && void 0 !== eJ ? eJ : "",
          sinceJoinStart: (0, IJ.d)(cJ.sinceJoinStartMs),
          game: cJ.game,
          ...(0, IJ.i)(),
          wasmBuild: ZJ.wasm,
          clientVersion: ZJ.client
        };
      return dZ({
        kind: "pageJoin",
        code: tc(JJ),
        site: BJ,
        fatal: !1,
        message: (0, KJ.k)(JJ),
        details: nJ,
        error: JJ,
        toTransport: "unrecognised" === sJ,
        instance: sJ
      })
    }
    const qc = {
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

    function jc(JJ, ZJ) {
      let {
        unused: cJ,
        answered: eJ,
        yG: sJ
      } = JJ;
      const {
        code: nJ,
        message: WJ
      } = qc[cJ], PJ = {
        unused: cJ,
        answered: String(eJ),
        yG: String(sJ),
        wasmBuild: ZJ.wasm,
        clientVersion: ZJ.client
      };
      return dZ({
        kind: "seat",
        code: nJ,
        site: BJ,
        fatal: !1,
        message: WJ,
        details: PJ
      })
    }

    function Ic(JJ, ZJ, cJ) {
      var eJ;
      let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (eJ = JJ.name) && void 0 !== eJ ? eJ : String(JJ.code);
      const nJ = {
          closeCode: String(JJ.code),
          recognised: String(null !== JJ.name),
          closeReason: cJ.closeReason,
          sinceJoined: (0, IJ.d)(cJ.sinceJoinedMs),
          game: cJ.game,
          ...(0, IJ.i)(),
          wasmBuild: ZJ.wasm,
          clientVersion: ZJ.client
        },
        WJ = null === JJ.name && !(0, IJ.e)(JJ.code);
      return dZ({
        kind: "disconnect",
        code: sJ,
        site: rJ,
        fatal: !1,
        message: "Left room",
        details: nJ,
        toTransport: WJ
      })
    }

    function wc(JJ, ZJ) {
      const cJ = {
        ...(0, tJ.r)(JJ),
        wasmBuild: ZJ.wasm,
        clientVersion: ZJ.client
      };
      return dZ({
        kind: "disconnect",
        code: `reconnect-${JJ.reason}`,
        site: BJ,
        fatal: !1,
        message: "Reconnect failed",
        details: cJ
      })
    }

    function Lc(JJ) {
      return JJ.error instanceof QJ.d ? `MODEL-${JJ.error.status}` : JJ.error instanceof VJ.n ? "MODEL-ring" : "MODEL-network"
    }

    function Ac(JJ, ZJ) {
      const cJ = Lc(JJ),
        eJ = `model file ${JJ.file} ${JJ.startup?"(startup) ":""}could not load`,
        sJ = {
          file: String(JJ.file),
          url: JJ.url,
          wasmBuild: ZJ.wasm,
          clientVersion: ZJ.client
        };
      return dZ({
        kind: JJ.startup ? "model" : "modelLate",
        code: cJ,
        site: mJ,
        fatal: JJ.startup,
        message: eJ,
        details: sJ,
        error: JJ.error
      })
    }

    function bc(JJ, ZJ) {
      const cJ = {
        wasmBuild: ZJ.wasm,
        clientVersion: ZJ.client
      };
      return dZ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: fJ,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: cJ,
        error: JJ
      })
    }

    function Ec(JJ, ZJ, cJ) {
      const eJ = {
        delayMs: String(ZJ),
        wasmBuild: cJ.wasm,
        clientVersion: cJ.client
      };
      JJ instanceof QJ.d && (eJ.status = String(JJ.status));
      return dZ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: fJ,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: eJ,
        error: JJ
      })
    }

    function Hc(JJ, ZJ) {
      const cJ = {
        wasmBuild: ZJ.wasm,
        clientVersion: ZJ.client
      };
      return dZ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: AJ.I,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: cJ,
        error: JJ
      })
    }

    function ac(JJ, ZJ) {
      const cJ = {
        wasmBuild: ZJ.wasm,
        clientVersion: ZJ.client
      };
      return dZ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: ZZ,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: cJ,
        error: JJ
      })
    }

    function vc(JJ, ZJ, cJ, eJ) {
      const sJ = {
        wasmBuild: eJ.wasm,
        clientVersion: eJ.client
      };
      return dZ({
        kind: "texturePackKeptOut",
        code: (0, iJ.h)("wasm", JJ, ZJ),
        site: cZ,
        fatal: !1,
        message: ZJ.detail,
        details: sJ,
        error: cJ
      })
    }

    function zc(JJ, ZJ) {
      const {
        frames: cJ,
        acks: eJ,
        mask: sJ,
        outcome: nJ
      } = JJ, WJ = {
        frames: String(cJ),
        acks: String(eJ),
        mask: String(sJ),
        outcome: null !== nJ && void 0 !== nJ ? nJ : "resynced",
        wasmBuild: ZJ.wasm,
        clientVersion: ZJ.client
      };
      return dZ({
        kind: "recovered",
        code: "rejoined" === nJ ? "CORE-eventOverflowRejoin" : "failed" === nJ ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: oJ,
        fatal: !1,
        message: `the event buffer refused records in ${cJ} frames`,
        details: WJ
      })
    }

    function Qc(JJ, ZJ, cJ) {
      return dZ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: JJ,
        fatal: !1,
        message: `a ${JJ} worker was lost`,
        details: {
          reason: ZJ,
          wasmBuild: cJ.wasm,
          clientVersion: cJ.client
        }
      })
    }

    function Vc(JJ, ZJ, cJ, eJ) {
      const sJ = {
          reason: JJ,
          pageBuild: eJ.build,
          pageAgeMin: String(Math.floor(eJ.ageMs / 6e4)),
          wasmBuild: cJ.wasm,
          clientVersion: cJ.client
        },
        nJ = ZJ ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return dZ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: AJ.I,
        fatal: !1,
        message: nJ,
        details: sJ
      })
    }

    function Gc(JJ, ZJ, cJ) {
      const eJ = {
        wasmBuild: cJ.wasm,
        clientVersion: cJ.client
      };
      return dZ({
        kind: "recovered",
        code: JJ,
        site: AJ.s,
        fatal: !1,
        message: ZJ,
        details: eJ
      })
    }

    function kc(JJ, ZJ) {
      const cJ = {
        lastReason: JJ,
        wasmBuild: ZJ.wasm,
        clientVersion: ZJ.client
      };
      return dZ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: AJ.I,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: cJ
      })
    }

    function dc(JJ, ZJ, cJ) {
      return dZ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: AJ.r,
        fatal: !1,
        message: `${(0,vJ.B)(JJ)}: the session shed load`,
        details: {
          cause: JJ,
          ...ZJ,
          wasmBuild: cJ.wasm,
          clientVersion: cJ.client
        }
      })
    }

    function Mc(JJ, ZJ, cJ, eJ) {
      var sJ, nJ;
      return {
        game: JJ,
        cause: ZJ,
        census: null === cJ ? "none" : JSON.stringify(cJ),
        gpu: null !== (sJ = null === (nJ = (0, jJ.C)()) || void 0 === nJ ? void 0 : nJ.renderer) && void 0 !== sJ ? sJ : "",
        browser: (0, RJ.i)(),
        wasmBuild: eJ.wasm,
        clientVersion: eJ.client
      }
    }

    function Yc(JJ, ZJ, cJ, eJ) {
      const sJ = (0, RJ.l)(),
        nJ = {
          ...Mc(JJ, ZJ, cJ, eJ),
          renderWarned: String(sJ)
        },
        WJ = `first view drew no whole terrain in ${GJ.e/1e3} s, ${ZJ}${sJ?", render warned":""}`;
      return dZ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: eZ,
        fatal: !1,
        message: WJ,
        details: nJ
      })
    }

    function uc(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = {
          ...Mc(JJ, cJ.cause, eJ, sJ),
          waitedMs: String(Math.round(ZJ.waitedMs)),
          visibleMs: String(Math.round(ZJ.visibleMs)),
          drawnMs: String(Math.round(ZJ.drawnMs)),
          frames: String(ZJ.frames),
          renderPending: String(cJ.renderPending),
          viewWait: null === cJ.wait ? "none" : cJ.wait.slice(0, 6).join(",")
        },
        WJ = (0, bJ.f)(ZJ, cJ);
      return dZ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: eZ,
        fatal: !1,
        message: WJ,
        details: nJ
      })
    }

    function Oc(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = (0, gJ.e)(),
        WJ = (0, gJ.c)(JJ, ZJ, cJ, eJ, nJ),
        PJ = {
          gpuModel: nJ,
          wasmBuild: sJ.wasm,
          clientVersion: sJ.client
        };
      return dZ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: sZ,
        fatal: !1,
        message: WJ,
        details: PJ
      })
    }

    function Kc(JJ, ZJ, cJ) {
      return dZ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: JJ,
        fatal: !1,
        message: `a ${JJ} worker did not start`,
        details: {
          waitedMs: String(Math.round(ZJ)),
          wasmBuild: cJ.wasm,
          clientVersion: cJ.client
        }
      })
    }

    function lc(JJ, ZJ, cJ) {
      return dZ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: JJ,
        fatal: !1,
        message: `the replay's ${JJ} failed`,
        details: {
          wasmBuild: cJ.wasm,
          clientVersion: cJ.client
        },
        error: ZJ
      })
    }

    function Nc(JJ, ZJ) {
      const cJ = {
          wasmBuild: ZJ.wasm,
          clientVersion: ZJ.client
        },
        eJ = JJ instanceof Error ? JJ.message : String(JJ);
      return dZ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: WZ,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: cJ,
        instance: eJ,
        error: JJ
      })
    }
    const yc = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Dc(JJ) {
      if (0 === JJ) return "none";
      const ZJ = [60, 600, 3600].find((ZJ => JJ < ZJ));
      return void 0 === ZJ ? "ge3600" : `lt${ZJ}`
    }

    function Bc(JJ, ZJ) {
      return null === JJ ? "unbound" : (0, pJ.l)(ZJ - JJ)
    }

    function rc(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (JJ & SJ.O.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (JJ & SJ.O.LINKS_RUNNING) ? "links running" : "", `frames ${(0,CJ.d)(Dc(JJ&SJ.O.FRAMES))}`, `up ${(0,CJ.d)(Bc(ZJ,cJ))}`].filter(Boolean).join(", ")
    }

    function mc(JJ, ZJ, cJ) {
      const eJ = "lost" === ZJ && void 0 !== cJ ? ` (${cJ})` : "";
      return `the ${JJ} ${yc[ZJ]}${eJ}`
    }
    const fc = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Xc(JJ, ZJ, cJ, eJ) {
      var sJ;
      let {
        restoreLost: nJ = !1,
        adapterRemembered: WJ = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, PJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const xJ = null === cJ || void 0 === cJ ? void 0 : cJ.message,
        FJ = "pipeline_failed" === ZJ ? ZJ : cJ instanceof LJ.d ? "timeout" : (0, pJ.v)("frames_refused" === ZJ, "string" === typeof xJ ? xJ : ""),
        iJ = null === eJ.boundAtMs ? "unbound" : `up${(0,pJ.h)(PJ-eJ.boundAtMs)}`,
        hJ = null === eJ.adapter ? "no adapter" : (0, pJ.r)(eJ.adapter),
        SJ = `${!0===eJ.indirectHangs?" ih":""}${!0===eJ.restoresSkipped?" nr":""}${nJ?" rl":""}${WJ?" ar":""}`,
        RJ = `${FJ} ${(0,LJ.e)()?"hidden":"visible"} ${iJ}${SJ} ${hJ}`;
      if ("webgpu" !== JJ || "lost" !== ZJ && "frames_refused" !== ZJ) return {
        detail: RJ,
        count: void 0
      };
      return {
        detail: RJ,
        count: {
          errorKind: "render_lost",
          error: new Error(RJ),
          code: (0, pJ.F)(FJ, null !== (sJ = eJ.boundAtMs) && void 0 !== sJ ? sJ : PJ, PJ).code,
          fields: {
            renderBackend: lJ.b.webgpu
          }
        }
      }
    }

    function Uc(JJ, ZJ, cJ) {
      const {
        count: eJ
      } = Xc("webgpu", JJ, ZJ, cJ);
      void 0 !== eJ && uZ(eJ)
    }
    const Tc = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function oc(JJ) {
      var ZJ;
      return null !== (ZJ = JJ instanceof Error ? JJ.reason : void 0) && void 0 !== ZJ ? ZJ : ""
    }

    function Je(JJ, ZJ, eJ) {
      var sJ, nJ, WJ, PJ, FJ;
      let {
        from: iJ,
        cause: hJ = "lost",
        restoreLost: SJ = !1,
        adapterRemembered: tJ = !1,
        error: gJ,
        context: jJ = fc,
        session: IJ = Tc
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, wJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: LJ,
        count: AJ
      } = Xc(JJ, hJ, gJ, jJ, {
        restoreLost: SJ,
        adapterRemembered: tJ
      }, wJ), bJ = {
        reloadFrom: null !== iJ && void 0 !== iJ ? iJ : "",
        losses: String(ZJ),
        cause: hJ,
        detail: LJ,
        vendor: null !== (sJ = null === (nJ = jJ.adapter) || void 0 === nJ ? void 0 : nJ.vendor) && void 0 !== sJ ? sJ : "",
        architecture: null !== (WJ = null === (PJ = jJ.adapter) || void 0 === PJ ? void 0 : PJ.architecture) && void 0 !== WJ ? WJ : "",
        indirectHangs: String(jJ.indirectHangs),
        restoresSkipped: String(jJ.restoresSkipped),
        restoreLost: String(SJ),
        adapterRemembered: String(tJ),
        lossReason: oc(gJ),
        samples: String(IJ.samples),
        sunShadows: String(IJ.sunShadows),
        renderDistance: String(IJ.renderDistance),
        gpuFamily: null !== (FJ = (0, xJ.d)()) && void 0 !== FJ ? FJ : "",
        browser: (0, RJ.i)(),
        siteUsed: qJ.siteUsed,
        wasmBuild: eJ.wasm,
        clientVersion: eJ.client
      }, EJ = "webgpu" !== JJ && void 0 !== iJ ? function(JJ, ZJ, cJ, eJ) {
        return `: ${JJ}, ${ZJ?"restore lost":"not restored"}, up ${(0,CJ.d)(Bc(cJ,eJ))}`
      }(iJ, SJ, jJ.boundAtMs, wJ) : "", HJ = `${mc(JJ,hJ)}${EJ}`, aJ = dZ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: UJ,
        fatal: !1,
        message: HJ,
        details: bJ,
        error: gJ,
        countAs: AJ
      });
      return lZ("ga", (async () => {
        const {
          logError: ZJ
        } = await Promise.resolve().then((() => cJ(4097))), eJ = `${pJ.e["webgpu"===JJ?"WebGPU":"WebGL2"]}\n Error: ${LJ}`;
        ZJ("warning", eJ), ZJ("error", eJ)
      })), aJ
    }

    function Ze(JJ, ZJ) {
      var cJ, eJ;
      const sJ = null === JJ.name ? "TEXTURE-sources" : null === JJ.url ? "TEXTURE-nourl" : JJ.error instanceof kJ.b ? `TEXTURE-${JJ.error.status}` : "TEXTURE-network",
        nJ = null === JJ.name ? "terrain textures could not load" : `terrain texture ${JJ.name} could not load`,
        WJ = {
          texture: null !== (cJ = JJ.name) && void 0 !== cJ ? cJ : "",
          url: null !== (eJ = JJ.url) && void 0 !== eJ ? eJ : "",
          wasmBuild: ZJ.wasm,
          clientVersion: ZJ.client
        };
      return dZ({
        kind: "terrainTexture",
        code: sJ,
        site: AJ.G,
        fatal: !1,
        message: nJ,
        details: WJ,
        error: JJ.error
      })
    }
    const ce = {
      previewAnimations: {
        site: TJ,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: JZ,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function ee(JJ, ZJ, cJ, eJ) {
      const {
        site: sJ,
        prefix: nJ,
        name: WJ
      } = ce[JJ], {
        stage: PJ,
        error: xJ
      } = cJ;
      return dZ({
        kind: JJ,
        code: "decode" === PJ ? null === xJ ? `${nJ}-decode` : `${nJ}-trap` : xJ instanceof QJ.d ? `${nJ}-${xJ.status}` : `${nJ}-network`,
        site: sJ,
        fatal: !1,
        message: "decode" === PJ ? `${WJ} did not decode` : `${WJ} could not load`,
        details: {
          url: ZJ,
          wasmBuild: eJ.wasm,
          clientVersion: eJ.client
        },
        error: xJ
      })
    }
    const se = "staleBuild";

    function ne(JJ, ZJ, cJ) {
      const eJ = {
          failedSite: JJ.site,
          url: JJ.url,
          from: JJ.from,
          sameBuild: String(JJ.from === ZJ),
          reloadMs: String(Math.max(0, Date.now() - JJ.at)),
          wasmBuild: cJ.wasm,
          clientVersion: cJ.client
        },
        sJ = `reloaded into a newer build after ${JJ.site} failed to load: ${JJ.error}`;
      return dZ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: se,
        fatal: !1,
        message: sJ,
        details: eJ
      })
    }
  },
  42759: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      e: () => sJ,
      i: () => WJ,
      m: () => xJ
    });
    var eJ = cJ(5685);
    const sJ = 3e4,
      nJ = 900;

    function WJ(JJ, ZJ) {
      const cJ = null === JJ ? 0 : ZJ - JJ;
      return cJ <= nJ ? cJ : 0
    }
    class PJ {
      constructor(JJ) {
        this.Eh = JJ, this.waitedMs = 0, this.lastMs = null
      }
      frame(JJ, ZJ) {
        return !!ZJ || (this.waitedMs += WJ(this.lastMs, JJ), this.lastMs = JJ, !(this.waitedMs < sJ) && (this.Eh(), !0))
      }
    }

    function xJ(JJ, ZJ) {
      return 0 === (JJ & eJ.W.ChunkRequested) ? "no_chunk_request" : 0 === (JJ & eJ.W.ChunkStored) ? "chunk_not_stored" : 0 === (JJ & eJ.W.MeshLanded) ? "not_meshed" : null === ZJ ? "no_frame_drawn" : 0 === ZJ.terrainParts ? "no_terrain_parts" : ZJ.terrainCompiling > 0 ? "terrain_compiling" : ZJ.terrainOpaque + ZJ.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42755: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      e: () => WJ,
      f: () => iJ
    });
    var eJ = cJ(171),
      sJ = cJ(42759);
    const nJ = ["view", "startup", "skipped"];

    function WJ(JJ) {
      return 0 === JJ.clientWidth || 0 === JJ.clientHeight || 0 === JJ.width || 0 === JJ.height
    }

    function PJ(JJ) {
      if (null === JJ) return "none";
      const [ZJ, cJ, eJ, sJ] = JJ, nJ = [
        ["link", ZJ],
        ["terrain", cJ],
        ["xx", eJ],
        ["other", sJ]
      ];
      let WJ = "none",
        PJ = 0;
      for (const [xJ, FJ] of nJ) FJ > PJ && (WJ = xJ, PJ = FJ);
      return WJ
    }
    class xJ {
      constructor(JJ) {
        this.gap = JJ, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(JJ, ZJ) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = JJ, ZJ || this.pageShown(JJ))
      }
      pageShown(JJ) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = JJ, this.gap.restart(JJ))
      }
      animationFrame(JJ, ZJ, cJ) {
        !this.open || null === this.visibleFromMs || JJ <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === ZJ ? this.gap.paced() : "skipped" === ZJ ? this.undrawn.skipped++ : "none" === ZJ && this.undrawn[cJ ? "startup" : "view"]++)
      }
      frame(JJ) {
        this.open && (this.drawnMs += (0, sJ.i)(this.lastFrameMs, JJ), this.lastFrameMs = JJ, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(JJ, ZJ) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const cJ = null === this.visibleFromMs ? null : this.gap.words(!1, ZJ);
        return this.gap.stop(), {
          end: JJ,
          waitedMs: Math.max(ZJ - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(ZJ - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: cJ
        }
      }
    }

    function FJ(JJ) {
      return JJ < 5e3 ? "brief" : JJ < 15e3 ? "short" : JJ < 6e4 ? "long" : "very_long"
    }

    function iJ(JJ, ZJ) {
      var cJ, sJ;
      const WJ = [...null === JJ.page ? [] : JJ.page.split(" "), ...nJ.filter((ZJ => JJ.undrawn[ZJ] > 0)).map((JJ => `undrawn:${JJ}`)), ...ZJ.canvasEmpty ? ["canvas:empty"] : []],
        xJ = [
          ["", `first view unshown, ${ZJ.cause}, ended ${JJ.end}`],
          [", ", 0 === JJ.visibleMs ? "visible none" : `visible ${FJ(JJ.visibleMs)}`],
          [", ", 0 === JJ.frames ? "no frames" : `drew ${FJ(JJ.drawnMs)}`], ...WJ.map(((JJ, ZJ) => [0 === ZJ ? ", " : " ", JJ])), [", ", `waited ${FJ(JJ.waitedMs)}`],
          [", ", ZJ.bound ? "bound" : "unbound"], ...ZJ.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", ZJ.startupLoaded ? "startup in" : "startup out"],
          [", ", ZJ.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${PJ(ZJ.wait)}${(null!==(cJ=null===(sJ=ZJ.wait)||void 0===sJ?void 0:sJ[4])&&void 0!==cJ?cJ:0)>0?" gapped":""}`]
        ];
      let iJ = "";
      for (const [nJ, PJ] of xJ) {
        const JJ = iJ + nJ + PJ;
        if (JJ.length > eJ.W) break;
        iJ = JJ
      }
      return iJ
    }
  },
  42576: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      d: () => pJ,
      f: () => tJ,
      i: () => gJ,
      m: () => SJ,
      q: () => RJ,
      t: () => iJ,
      u: () => hJ,
      w: () => CJ
    });
    class eJ extends Error {
      constructor(JJ) {
        super(`the join's code did not load: ${JJ instanceof Error?JJ.message:String(JJ)}`, {
          cause: JJ
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === JJ || void 0 === JJ ? void 0 : JJ.request
      }
    }
    let sJ = null,
      nJ = null,
      WJ = null;
    const PJ = [];
    let xJ = null;

    function FJ(JJ, ZJ) {
      try {
        JJ(ZJ)
      } catch (cJ) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", cJ)
      }
    }

    function iJ() {
      return xJ
    }

    function hJ(JJ) {
      PJ.push(JJ), null !== xJ && FJ(JJ, xJ)
    }

    function SJ(JJ) {
      return sJ ??= Promise.all([cJ.e(85), cJ.e(113), cJ.e(88), cJ.e(177), cJ.e(91), cJ.e(225), cJ.e(253), cJ.e(112), cJ.e(142), cJ.e(246), cJ.e(245), cJ.e(307), cJ.e(244), cJ.e(223), cJ.e(50), cJ.e(224), cJ.e(127), cJ.e(214), cJ.e(281), cJ.e(143), cJ.e(103), cJ.e(69)]).then((() => cJ(55212))).then((ZJ => {
        ZJ.loadAudio(JJ), xJ = ZJ;
        for (const JJ of PJ) FJ(JJ, ZJ);
        return ZJ
      })).catch((JJ => {
        throw sJ = null, JJ
      })), sJ
    }
    async function RJ(JJ, ZJ) {
      try {
        const cJ = await SJ(JJ);
        await cJ.loadClientGame(ZJ)
      } catch (cJ) {
        throw new eJ(cJ)
      }
    }

    function CJ(JJ, ZJ) {
      nJ = {
        running: JJ,
        shell: ZJ
      }
    }

    function tJ() {
      return WJ
    }
    async function gJ(JJ) {
      const ZJ = nJ;
      if ((null === ZJ || void 0 === ZJ ? void 0 : ZJ.running) !== JJ) throw new Error("the core's session has ended");
      const cJ = await SJ(ZJ.shell.audio).catch((JJ => {
        throw new eJ(JJ)
      }));
      if (null !== WJ) return WJ;
      if (nJ !== ZJ || JJ.isStopped) throw new Error("the core stopped while the game code loaded");
      if (WJ = cJ.startGameHost(JJ, ZJ.shell), null === WJ) throw new Error("the core's shared tables didn't read, so the game can't start");
      return WJ
    }

    function pJ() {
      null !== WJ && (null !== xJ ? xJ.endGameHost(WJ) : WJ.closeGame()), WJ = null, nJ = null
    }
  },
  42673: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    const eJ = {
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
  42765: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      B: () => PJ,
      b: () => FJ,
      e: () => nJ,
      i: () => WJ,
      m: () => sJ,
      o: () => RJ,
      q: () => iJ,
      u: () => xJ,
      x: () => SJ,
      z: () => hJ
    });
    var eJ = cJ(1947);
    const sJ = new Uint8Array([12]),
      nJ = 2e3,
      WJ = 257;

    function PJ(JJ) {
      const ZJ = new Uint8Array(4);
      return new DataView(ZJ.buffer).setUint32(0, JJ, !0), ZJ
    }
    class xJ extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class FJ extends Error {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(JJ), this.stage = ZJ, this.code = cJ, this.serverText = eJ, this.socketOpened = sJ, this.name = "JoinError"
      }
    }
    class iJ extends Error {
      constructor(JJ) {
        super(JJ), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class hJ extends Error {
      constructor(JJ) {
        super((0, eJ.f)(JJ), {
          cause: JJ
        }), this.name = "TrafficCheckError"
      }
    }
    class SJ extends Error {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(JJ, {
          cause: cJ
        }), this.networkLost = ZJ, this.httpStatus = eJ, this.name = "SeatRequestError"
      }
    }
    class RJ extends Error {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(JJ), this.code = ZJ, this.serverText = cJ, this.name = "MatchmakeError"
      }
    }
  },
  42774: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => RJ,
      f: () => SJ,
      j: () => CJ
    });
    var eJ = cJ(3800),
      sJ = cJ(2481),
      nJ = cJ(40642),
      WJ = cJ(38044),
      PJ = cJ(40648),
      xJ = cJ(42765),
      FJ = cJ(42781);
    const iJ = "seat reservation expired.",
      hJ = "early_leave";

    function SJ(JJ) {
      if (JJ instanceof WJ.d) return "expected";
      if (JJ instanceof xJ.x) return JJ.networkLost ? "expected" : "unrecognised";
      if (JJ instanceof xJ.b) {
        if ("closed" === JJ.stage && (0 === JJ.code || (0, sJ.e)(JJ.code))) return "expected";
        if ("roomError" === JJ.stage && (JJ.serverText === iJ || JJ.serverText === hJ)) return "expected"
      }
      return JJ instanceof xJ.b || JJ instanceof xJ.o ? null === (0, PJ.g)(JJ.code).name ? "unrecognised" : "known" : (0, eJ.i)(JJ) ? "expected" : JJ instanceof xJ.z || JJ instanceof FJ.e ? "known" : "unrecognised"
    }

    function RJ(JJ) {
      return JJ instanceof WJ.d ? "timedOut" : "expected" !== SJ(JJ) || (0, eJ.i)(JJ) || JJ instanceof xJ.b && 1001 === JJ.code ? void 0 : "failed"
    }

    function CJ(JJ) {
      return JJ instanceof xJ.b && "attach" !== JJ.stage ? (0, nJ.e)(JJ, "closed" !== JJ.stage || JJ.socketOpened ? "socket" : "socket_unopened") : JJ instanceof xJ.x ? {
        at: "seat_lost",
        code: JJ.httpStatus
      } : JJ instanceof xJ.o || JJ instanceof WJ.d ? (0, nJ.e)(JJ, JJ instanceof WJ.d ? JJ.leg : "seat") : void 0
    }
  },
  42792: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      f: () => FJ,
      j: () => RJ,
      n: () => hJ
    });
    var eJ = cJ(2414),
      sJ = cJ(5680),
      nJ = cJ(42801),
      WJ = cJ(42810),
      PJ = cJ(37587);
    const xJ = 395,
      FJ = 2147483648,
      iJ = new Uint8Array(0);
    class hJ extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class SJ extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class RJ {
      constructor(JJ, ZJ, cJ) {
        var eJ, sJ, WJ, PJ;
        let xJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = JJ, this.build = ZJ, this.onFailure = cJ, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Ih = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (eJ = xJ.fetchFile) && void 0 !== eJ ? eJ : JJ => (0, nJ.f)(JJ), this.onWritten = null !== (sJ = xJ.onWritten) && void 0 !== sJ ? sJ : null, this.onTaken = null !== (WJ = xJ.onTaken) && void 0 !== WJ ? WJ : null, this.onPackFileFailed = null !== (PJ = xJ.onPackFileFailed) && void 0 !== PJ ? PJ : null, this.startupLeft = new Set(JJ.startup);
        for (const nJ of JJ.startup) this.request(nJ)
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
      drawnUrl(JJ) {
        return this.drawn.get(JJ)
      }
      request(JJ) {
        const ZJ = this.pending.get(JJ);
        if (!0 === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.ask)) return;
        const cJ = this.Mh(JJ, !0);
        cJ.recheck = void 0 !== ZJ;
        const eJ = this.drawn.get(JJ);
        if (void 0 !== eJ) return cJ.xx = !0, cJ.recheck = !0, void this.fetch(JJ, cJ, eJ);
        this.fetchWanted(JJ, cJ)
      }
      async refresh() {
        const JJ = ++this.refreshes,
          ZJ = new Set;
        for (const WJ of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const JJ of WJ) 0 === (JJ & nJ.d) && ZJ.add(JJ);
        const cJ = [...ZJ];
        let eJ;
        try {
          eJ = await Promise.all(cJ.map((JJ => this.wanted(JJ))))
        } catch {
          return null
        }
        if (JJ !== this.refreshes) return null;
        const sJ = {
          resent: 0,
          refetched: 0,
          delivered: cJ.filter((JJ => this.drawn.has(JJ))).length
        };
        return cJ.forEach(((JJ, ZJ) => {
          const {
            url: cJ,
            inPlaceOf: nJ
          } = eJ[ZJ], WJ = this.pending.get(JJ);
          if (void 0 !== WJ) {
            if (WJ.xx || void 0 === WJ.url) return void(WJ.recheck = !0);
            if (WJ.url === cJ) return;
            sJ.refetched++;
            const ZJ = this.Mh(JJ, WJ.ask);
            return ZJ.recheck = WJ.recheck, void this.fetch(JJ, ZJ, cJ, nJ)
          }
          const PJ = this.written.get(JJ);
          void 0 === PJ ? this.drawn.get(JJ) !== (null !== cJ && void 0 !== cJ ? cJ : void 0) && (sJ.resent++, this.fetch(JJ, this.Mh(JJ, !1), cJ, nJ)) : PJ.url !== (null !== cJ && void 0 !== cJ ? cJ : "") && (PJ.attempt.recheck = !0)
        })), sJ
      }
      taken(JJ, ZJ) {
        const cJ = new Set,
          eJ = new Set;
        for (const sJ of Array.from(ZJ)) 0 === (sJ & FJ) ? cJ.add(sJ) : eJ.add((sJ & ~FJ) >>> 0);
        for (const [sJ, nJ] of this.written) nJ.seq > JJ || (this.written.delete(sJ), cJ.has(nJ.seq) ? this.refusedFile(sJ, nJ) : this.takenFile(sJ, nJ, !nJ.empty && !eJ.has(nJ.seq)))
      }
      takenFile(JJ, ZJ, cJ) {
        const {
          attempt: eJ
        } = ZJ;
        if (cJ) {
          var sJ;
          this.drawn.set(JJ, ZJ.url), this.undrawn.delete(JJ), void 0 !== eJ.inPlaceOf ? this.refusedPack.set(JJ, eJ.inPlaceOf) : eJ.xx || this.refusedPack.delete(JJ), null === (sJ = this.onTaken) || void 0 === sJ || sJ.call(this, JJ, !0);
          const cJ = this.pending.get(JJ);
          if (!0 === (null === cJ || void 0 === cJ ? void 0 : cJ.xx) && cJ.url !== ZJ.url) {
            const cJ = this.Mh(JJ, !0);
            cJ.xx = !0, cJ.recheck = !0, this.fetch(JJ, cJ, ZJ.url)
          }
        } else {
          var nJ;
          this.drawn.has(JJ) || this.undrawn.add(JJ), null === (nJ = this.onTaken) || void 0 === nJ || nJ.call(this, JJ, !1)
        }
        eJ.recheck && this.resendIfChanged(JJ)
      }
      refusedFile(JJ, ZJ) {
        var cJ, eJ;
        if (null === (cJ = this.onTaken) || void 0 === cJ || cJ.call(this, JJ, !1), this.refusedPack.set(JJ, ZJ.url), this.pending.has(JJ)) return void(null === (eJ = this.onPackFileFailed) || void 0 === eJ || eJ.call(this, JJ, CJ(ZJ.url)));
        const sJ = this.Mh(JJ, ZJ.attempt.ask);
        sJ.recheck = ZJ.attempt.recheck, this.afterRefusal(JJ, sJ, ZJ.url)
      }
      async afterRefusal(JJ, ZJ, cJ) {
        var eJ;
        let sJ;
        try {
          sJ = await this.wanted(JJ)
        } catch (nJ) {
          return void(this.pending.get(JJ) === ZJ && this.giveUp(JJ, ZJ, cJ, nJ))
        }
        this.pending.get(JJ) === ZJ && (sJ.inPlaceOf !== cJ ? ZJ.ask || (null !== (eJ = sJ.url) && void 0 !== eJ ? eJ : void 0) !== this.drawn.get(JJ) ? this.fetch(JJ, ZJ, sJ.url, sJ.inPlaceOf) : this.pending.delete(JJ) : this.fallBack(JJ, ZJ, cJ, CJ(cJ)))
      }
      Mh(JJ, ZJ) {
        const cJ = {
          url: void 0,
          ask: ZJ,
          xx: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(JJ, cJ);
        for (let eJ = this.ready.length - 1; eJ >= 0; eJ--) this.ready[eJ].file === JJ && this.ready.splice(eJ, 1);
        return cJ
      }
      async wanted(JJ) {
        const ZJ = await this.files.url(JJ);
        return null !== ZJ && this.refusedPack.get(JJ) === ZJ ? {
          url: await this.files.shippedUrl(JJ),
          inPlaceOf: ZJ
        } : {
          url: ZJ,
          inPlaceOf: void 0
        }
      }
      fetchWanted(JJ, ZJ) {
        const cJ = this.files.url(JJ);
        cJ instanceof Promise ? cJ.then((cJ => {
          this.fetchFound(JJ, ZJ, cJ)
        }), (cJ => {
          this.pending.get(JJ) === ZJ && this.giveUp(JJ, ZJ, "", cJ)
        })) : this.fetchFound(JJ, ZJ, cJ)
      }
      fetchFound(JJ, ZJ, cJ) {
        null !== cJ && this.refusedPack.get(JJ) === cJ ? Promise.resolve(this.files.shippedUrl(JJ)).then((eJ => {
          this.fetch(JJ, ZJ, eJ, cJ)
        }), (eJ => {
          this.pending.get(JJ) === ZJ && this.giveUp(JJ, ZJ, cJ, eJ)
        })) : this.fetch(JJ, ZJ, cJ)
      }
      fetch(JJ, ZJ, cJ, eJ) {
        this.pending.get(JJ) === ZJ && (ZJ.url = cJ, ZJ.inPlaceOf = eJ, null !== cJ ? this.load(JJ, ZJ, cJ) : this.buildFile(JJ, ZJ, "", iJ))
      }
      load(JJ, ZJ, cJ) {
        const eJ = this.Ih.get(JJ);
        (null === eJ || void 0 === eJ ? void 0 : eJ.url) !== cJ ? this.fetchFile(cJ).then((eJ => {
          var sJ, nJ;
          this.pending.get(JJ) === ZJ && (this.keptTotal += eJ.byteLength - (null !== (sJ = null === (nJ = this.Ih.get(JJ)) || void 0 === nJ ? void 0 : nJ.glb.byteLength) && void 0 !== sJ ? sJ : 0), this.Ih.set(JJ, {
            url: cJ,
            glb: eJ
          }), this.buildFile(JJ, ZJ, cJ, eJ))
        }), (eJ => {
          this.pending.get(JJ) === ZJ && this.fallBack(JJ, ZJ, cJ, eJ)
        })) : this.buildFile(JJ, ZJ, cJ, eJ.glb)
      }
      buildFile(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const WJ = eJ.byteLength > 0 && (0, nJ.h)(cJ) ? (JJ | nJ.c) >>> 0 : JJ;
        this.queueRecord(JJ, ZJ, cJ, eJ, this.build(WJ, eJ), sJ)
      }
      queueRecord(JJ, ZJ, cJ, eJ, nJ, PJ) {
        nJ.then((nJ => {
          if (this.pending.get(JJ) !== ZJ) return;
          if (sJ.m + (0, sJ.ye)(nJ.byteLength) > sJ.Mc) return void this.ringRefused(JJ, ZJ, cJ, new hJ(`${tJ(cJ)}'s record is ${nJ.byteLength-WJ.e} bytes, past the cmd ring's ${sJ.Mc}`), PJ);
          const xJ = {
            file: JJ,
            url: cJ,
            payload: nJ,
            glb: eJ,
            attempt: ZJ
          };
          PJ ? this.ready.unshift(xJ) : this.ready.push(xJ)
        }))
      }
      async fallBack(JJ, ZJ, cJ, eJ) {
        var sJ;
        let nJ = null,
          WJ = eJ;
        try {
          nJ = await this.files.shippedUrl(JJ)
        } catch (PJ) {
          WJ = PJ
        }
        this.pending.get(JJ) === ZJ && (null !== nJ && nJ !== cJ ? (null === (sJ = this.onPackFileFailed) || void 0 === sJ || sJ.call(this, JJ, eJ), ZJ.ask || this.drawn.get(JJ) !== nJ ? (ZJ.url = nJ, ZJ.inPlaceOf = cJ, this.load(JJ, ZJ, nJ)) : this.pending.delete(JJ)) : this.giveUp(JJ, ZJ, cJ, WJ))
      }
      ringRefused(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, nJ.h)(cJ) ? this.fallBack(JJ, ZJ, cJ, eJ): this.giveUp(JJ, ZJ, cJ, eJ, sJ)
      }
      giveUp(JJ, ZJ, cJ, sJ) {
        let nJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: JJ,
          url: tJ(cJ),
          error: sJ,
          startup: this.startupLeft.has(JJ)
        }), ZJ.ask || !this.drawn.has(JJ) ? (0, eJ.T)(sJ) ? this.queueRecord(JJ, ZJ, cJ, iJ, Promise.resolve((0, WJ.l)(JJ, (0, PJ.k)(sJ))), nJ) : this.buildFile(JJ, ZJ, cJ, iJ, nJ) : this.pending.delete(JJ)
      }
      async resendIfChanged(JJ) {
        var ZJ;
        if (0 !== (JJ & nJ.d)) return;
        let cJ;
        try {
          cJ = await this.wanted(JJ)
        } catch {
          return
        }(null !== (ZJ = cJ.url) && void 0 !== ZJ ? ZJ : void 0) === this.drawn.get(JJ) || this.pending.has(JJ) || this.written.has(JJ) || this.fetch(JJ, this.Mh(JJ, !1), cJ.url, cJ.inPlaceOf)
      }
      drain(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === JJ) return;
        let cJ = 0,
          eJ = 0;
        for (; eJ < this.ready.length && cJ < 262144;) {
          const PJ = this.ready[eJ];
          if (this.written.has(PJ.file)) {
            eJ++;
            continue
          }
          const iJ = this.nextSeq;
          new DataView(PJ.payload.buffer, PJ.payload.byteOffset, PJ.payload.byteLength).setUint32(WJ.i, iJ, !0);
          const SJ = PJ.attempt.xx && PJ.glb.byteLength > 0 && this.drawn.get(PJ.file) === PJ.url;
          if (JJ(xJ, SJ ? 1 : 0, PJ.payload)) {
            if (this.nextSeq = iJ >= FJ - 1 ? 1 : iJ + 1, this.ready.splice(eJ, 1), cJ += PJ.payload.byteLength, this.pending.delete(PJ.file), this.startupLeft.delete(PJ.file), this.written.set(PJ.file, {
                seq: iJ,
                url: PJ.url,
                empty: 0 === PJ.glb.byteLength,
                attempt: PJ.attempt
              }), PJ.glb.byteLength > 0) try {
              var sJ;
              null === (sJ = this.onWritten) || void 0 === sJ || sJ.call(this, PJ.file, PJ.glb)
            } catch (nJ) {
              console.warn("ModelFeed: reading the file's images failed", nJ)
            }
          } else {
            if (null === ZJ || 0 === PJ.glb.byteLength || ZJ(PJ.payload.byteLength)) return;
            this.ready.splice(eJ, 1);
            const JJ = new hJ(`${tJ(PJ.url)}'s record is ${PJ.payload.byteLength-WJ.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(PJ.file, PJ.attempt, PJ.url, JJ, !0)
          }
        }
      }
    }

    function CJ(JJ) {
      return new SJ(`presentation refused ${tJ(JJ)}`)
    }

    function tJ(JJ) {
      return JJ.startsWith("data:") ? `${JJ.slice(0,Math.min(Math.max(JJ.indexOf(","),5),64))},...` : JJ
    }
  },
  42801: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      d: () => nJ,
      f: () => iJ,
      h: () => PJ,
      l: () => FJ,
      n: () => xJ
    });
    var eJ = cJ(2414),
      sJ = cJ(4517);
    const nJ = 2147483648,
      WJ = 1073741824;

    function PJ(JJ) {
      return JJ.startsWith("data:")
    }

    function xJ(JJ) {
      let {
        onTableFailed: ZJ,
        packUrl: cJ
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eJ = FJ();
      eJ.catch((JJ => {
        null === ZJ || void 0 === ZJ || ZJ(JJ)
      }));
      const sJ = async ZJ => (await eJ).fileUrl((ZJ & ~nJ) >>> 0, JJ);
      return {
        startup: [],
        url: async JJ => {
          if (cJ && 0 === (JJ & nJ)) {
            const ZJ = await eJ,
              sJ = ZJ.filePackName(JJ),
              nJ = null === sJ || "lifeform" === ZJ.fileSource(JJ) ? null : cJ(sJ);
            if (null !== nJ) return nJ
          }
          return sJ(JJ)
        },
        shippedUrl: sJ
      }
    }

    function FJ() {
      return cJ.e(50).then((() => cJ(45445)))
    }
    async function iJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return JJ.startsWith("data:") ? (0, sJ.d)(JJ.slice(JJ.indexOf(",") + 1), ZJ) : (0, eJ.G)(JJ, {
        spare: ZJ
      })
    }
  },
  42810: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ,
      i: () => FJ,
      j: () => CJ,
      l: () => SJ,
      n: () => hJ,
      p: () => RJ
    });
    const eJ = 826427981,
      sJ = 1,
      nJ = 2,
      WJ = 44,
      PJ = 58,
      xJ = 8,
      FJ = 4;

    function iJ(JJ, ZJ, cJ) {
      const sJ = (new TextEncoder).encode(cJ),
        nJ = xJ + 4 * (ZJ.length + 2),
        WJ = new Uint8Array(nJ + (sJ.byteLength + 3 & -4)),
        PJ = new DataView(WJ.buffer);
      return PJ.setUint32(0, JJ, !0), PJ.setUint32(xJ, eJ, !0), ZJ.forEach(((JJ, ZJ) => {
        PJ.setUint32(xJ + 4 * (ZJ + 1), JJ, !0)
      })), PJ.setUint32(nJ - 4, sJ.byteLength, !0), WJ.set(sJ, nJ), WJ
    }

    function hJ(JJ, ZJ) {
      return iJ(JJ, [nJ], ZJ)
    }

    function SJ(JJ, ZJ) {
      return iJ(JJ, [sJ, PJ], ZJ)
    }

    function RJ(JJ, ZJ) {
      return iJ(JJ, [sJ, WJ], ZJ)
    }

    function CJ(JJ) {
      const ZJ = xJ;
      if (JJ.byteLength < ZJ + 12) return !1;
      const cJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
      return cJ.getUint32(ZJ, !0) === eJ && cJ.getUint32(ZJ + 4, !0) === sJ && cJ.getUint32(ZJ + 8, !0) === WJ
    }
  },
  42682: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      e: () => iJ,
      g: () => WJ,
      i: () => xJ
    });
    var eJ = cJ(37587);
    class sJ extends Error {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${JJ}: the module trapped${cJ?" in an earlier call":""}: ${String(ZJ)}`, {
          cause: ZJ
        }), this.site = JJ, this.trap = ZJ, this.earlier = cJ, this.name = "ModuleTrapError", ZJ instanceof Error && void 0 !== ZJ.stack && (this.stack = `${this.name}: ${this.message}\n${ZJ.stack}`)
      }
    }
    const nJ = new WeakMap;

    function WJ(JJ) {
      return nJ.has(JJ)
    }

    function PJ(JJ, ZJ) {
      nJ.has(JJ) || nJ.set(JJ, ZJ)
    }

    function xJ(JJ, ZJ) {
      return !!(0, eJ.j)(ZJ) && (PJ(JJ, ZJ), !0)
    }
    const FJ = [
      ["error", JJ => JJ.error],
      ["unhandledrejection", JJ => JJ.reason]
    ];

    function iJ(JJ, ZJ, cJ) {
      let WJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return nJ.has(JJ) ? Promise.reject(new sJ(ZJ, nJ.get(JJ), !0)) : new Promise(((nJ, xJ) => {
        const iJ = cJ => {
            PJ(JJ, cJ), RJ(), xJ(new sJ(ZJ, cJ))
          },
          hJ = JJ => {
            JJ instanceof WebAssembly.RuntimeError ? iJ(JJ) : (RJ(), xJ(JJ))
          },
          SJ = FJ.map((JJ => {
            let [ZJ, cJ] = JJ;
            return [ZJ, JJ => {
              const ZJ = cJ(JJ);
              (0, eJ.j)(ZJ) && iJ(ZJ)
            }]
          })),
          RJ = () => {
            for (const [JJ, ZJ] of SJ) null === WJ || void 0 === WJ || WJ.removeEventListener(JJ, ZJ)
          };
        for (const [JJ, ZJ] of SJ) null === WJ || void 0 === WJ || WJ.addEventListener(JJ, ZJ);
        let CJ;
        try {
          CJ = cJ()
        } catch (tJ) {
          return void hJ(tJ)
        }
        CJ.then((JJ => {
          RJ(), nJ(JJ)
        }), hJ)
      }))
    }
  },
  42715: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => dJ,
      E: () => fJ,
      F: () => MJ,
      H: () => NJ,
      K: () => OJ,
      N: () => kJ,
      Q: () => XJ,
      d: () => aJ,
      e: () => bJ,
      h: () => lJ,
      i: () => uJ,
      m: () => AJ,
      n: () => HJ,
      q: () => wJ,
      r: () => QJ,
      u: () => GJ,
      w: () => mJ,
      x: () => rJ,
      y: () => YJ,
      z: () => vJ
    });
    var eJ = cJ(202),
      sJ = cJ(16),
      nJ = cJ(4893),
      WJ = cJ(110),
      PJ = cJ(360),
      xJ = cJ(31),
      FJ = cJ(336),
      iJ = cJ(42664),
      hJ = cJ(42685),
      SJ = cJ(38035),
      RJ = cJ(42721),
      CJ = (cJ(42707), cJ(42835)),
      tJ = cJ(42744),
      gJ = cJ(42691);
    const pJ = "wasmJoinBuild";
    let qJ = null,
      jJ = null,
      IJ = null;

    function wJ(JJ) {
      IJ = JJ
    }
    let LJ = !1;

    function AJ() {
      LJ = !0
    }

    function bJ() {
      return LJ
    }
    let EJ = !1;

    function HJ() {
      EJ = !0
    }

    function aJ() {
      return EJ
    }

    function vJ() {
      return IJ
    }
    let zJ = null;

    function QJ(JJ) {
      zJ = JJ, (0, PJ.d)(JJ)
    }
    const VJ = "wasmClientRenderLost";

    function GJ() {
      xJ.m.setItem(VJ, !0)
    }

    function kJ() {
      return !0 === xJ.m.getItem(VJ)
    }

    function dJ() {
      return zJ
    }

    function MJ() {
      if (null === qJ) {
        xJ.k.removeItem("wasmLastPick"), xJ.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, PJ.j)(), qJ = (0, FJ.p)().then((() => (0, iJ.C)(RJ.h))).then((JJ => (null === JJ || (0, iJ.q)(JJ) || (jJ = CJ.b[JJ.backend], sJ.d.followGameGpu("webgpu" === JJ.backend ? JJ.adapter : null), "webgpu" === JJ.backend && (0, tJ.h)()), JJ)))
      }
      return qJ
    }

    function YJ() {
      return jJ
    }

    function uJ(JJ) {
      return JJ ? JJ.load() : Promise.resolve().then((function() {
        var JJ = new Error("Cannot find module '@bloxd/wasm/client'");
        throw JJ.code = "MODULE_NOT_FOUND", JJ
      })).then((JJ => JJ.bloxdWasmClient))
    }

    function OJ(JJ) {
      xJ.k.setItem(pJ, JJ)
    }

    function KJ(JJ, ZJ) {
      const cJ = xJ.k.getItem(pJ);
      return null === cJ ? function(JJ) {
        if (void 0 !== (0, eJ.b)(JJ, "webgpu") && (0, iJ.y)()) return "webgpu";
        return !1 === (0, WJ.v)() ? "webgl1" : "webgl"
      }(JJ) : "none" === cJ ? null : "string" === typeof cJ && void 0 !== (0, eJ.b)(JJ, cJ) ? cJ : (ZJ && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(cJ)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function lJ() {
      if (null === RJ.h) return uJ(null);
      const JJ = KJ(RJ.h, !0);
      return null === JJ ? null : RJ.h[JJ]()
    }

    function NJ() {
      null === qJ && null !== RJ.h && "webgl" === KJ(RJ.h, !1) && (0, gJ.c)()
    }
    let yJ = null,
      DJ = null,
      BJ = null;

    function rJ() {
      return yJ ??= MJ().then((async JJ => {
        const ZJ = null !== JJ && !(0, iJ.q)(JJ),
          cJ = {
            indirectHangs: ZJ && await (0, iJ.J)(JJ, window.location.search),
            storagePullBreaks: ZJ && (0, iJ.V)(JJ, window.location.search),
            splitPassBreaks: ZJ && (0, iJ.R)(JJ, window.location.search),
            earlySky: ZJ && (0, iJ.I)(JJ, window.location.search),
            instancedTerrain: ZJ ? (0, iJ.M)(JJ, window.location.search) : null,
            cellLight: ZJ && await (0, nJ.i)("cellLight"),
            framesAhead: (0, iJ.j)(window.location.search, ZJ ? JJ : null),
            webGpuRestores: !ZJ || (0, iJ.X)(JJ, (0, SJ.b)()),
            bufferCopiesCrash: ZJ && (0, iJ.H)(JJ, window.location.search),
            firstVertex: ZJ ? (0, hJ.d)(JJ.backend, window.location.search) : void 0
          };
        return DJ = cJ.indirectHangs, BJ = !cJ.webGpuRestores, cJ
      })), yJ
    }

    function mJ() {
      return DJ
    }

    function fJ() {
      return BJ
    }
    async function XJ() {
      const JJ = null === qJ ? null : await qJ;
      return null !== JJ && (0, iJ.q)(JJ) && (qJ = null, yJ = null, DJ = null, BJ = null), MJ()
    }
  },
  42838: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => xJ,
      f: () => FJ
    });
    var eJ = cJ(37619),
      sJ = cJ(42654),
      nJ = cJ(5180),
      WJ = cJ(336),
      PJ = cJ(38035);
    async function xJ(JJ, ZJ) {
      return await Promise.all([(0, nJ.j)(void 0, !0), (0, WJ.p)()]), (0, eJ.l)(JJ, sJ.f, {
        ...ZJ,
        memoryMaximumBytes: (0, PJ.n)()
      })
    }
    async function FJ() {
      return await (0, nJ.j)(void 0, !0), (0, eJ.m)((0, PJ.n)())
    }
  },
  42685: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      d: () => nJ
    });
    var eJ = cJ(280);
    const sJ = "provokingVertex";

    function nJ(JJ, ZJ) {
      if ("webgl" !== JJ) return;
      const cJ = new URLSearchParams(ZJ).get(sJ);
      return "first" === cJ || "last" !== cJ && null
    }
    const WJ = new WeakSet;

    function PJ(JJ, ZJ) {
      var cJ, sJ;
      let nJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (cJ = null === (sJ = globalThis.navigator) || void 0 === sJ ? void 0 : sJ.userAgent) && void 0 !== cJ ? cJ : "";
      try {
        !1 === ZJ || WJ.has(JJ) || (WJ.add(JJ), JJ.addEventListener("webglcontextrestored", (() => {
          PJ(JJ, ZJ, nJ)
        })));
        const cJ = JJ.getContext("webgl2");
        if (null === cJ || cJ.isContextLost()) return !1;
        if (!(null !== ZJ && void 0 !== ZJ ? ZJ : function(JJ, ZJ) {
            var cJ, sJ;
            const nJ = JJ.getExtension("WEBGL_debug_renderer_info");
            if (null === nJ) return !1;
            return function(JJ, ZJ, cJ) {
              return cJ.includes("Windows") && "adreno_6" === (0, eJ.k)(JJ, ZJ)
            }(String(null !== (cJ = JJ.getParameter(nJ.UNMASKED_VENDOR_WEBGL)) && void 0 !== cJ ? cJ : ""), String(null !== (sJ = JJ.getParameter(nJ.UNMASKED_RENDERER_WEBGL)) && void 0 !== sJ ? sJ : ""), ZJ)
          }(cJ, nJ))) return !1;
        const sJ = cJ.getExtension("WEBGL_provoking_vertex");
        return null !== sJ && (sJ.provokingVertexWEBGL(sJ.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (xJ) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", xJ), !1
      }
    }
  },
  42698: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      h: () => PJ,
      j: () => iJ,
      n: () => WJ
    });
    var eJ = cJ(375),
      sJ = cJ(659);
    let nJ;

    function WJ(JJ) {
      var ZJ;
      const cJ = nJ;
      return nJ = void 0, null !== (ZJ = xJ(JJ)) && void 0 !== ZJ ? ZJ : cJ
    }

    function PJ(JJ) {
      try {
        const ZJ = xJ(JJ);
        void 0 !== ZJ && (nJ = ZJ, (0, sJ.c)((0, eJ.q)(ZJ.reason, ZJ.message)))
      } catch (ZJ) {
        console.warn("Couldn't keep the WebGPU loss's cause", ZJ)
      }
    }

    function xJ(JJ) {
      var ZJ;
      const cJ = null === JJ || void 0 === JJ || null === (ZJ = JJ.IWJ) || void 0 === ZJ ? void 0 : ZJ.call(JJ),
        eJ = null === JJ || void 0 === JJ ? void 0 : JJ.jWJ();
      if (void 0 === eJ) return;
      const sJ = new Error(eJ);
      return void 0 !== cJ && (sJ.reason = cJ), sJ
    }

    function FJ(JJ) {
      return JJ instanceof Error ? JJ : void 0
    }

    function iJ(JJ, ZJ) {
      return "lost" !== JJ && "frames_refused" !== JJ ? {} : (0, eJ.q)("frames_refused" === JJ ? JJ : null === ZJ || void 0 === ZJ ? void 0 : ZJ.reason, null === ZJ || void 0 === ZJ ? void 0 : ZJ.message)
    }
  },
  42741: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => aJ,
      c: () => AJ,
      g: () => LJ,
      h: () => wJ,
      i: () => HJ,
      l: () => VJ,
      o: () => QJ,
      s: () => GJ
    });
    var eJ = cJ(5685),
      sJ = cJ(42744),
      nJ = cJ(35310);
    const WJ = 1,
      PJ = 18,
      xJ = 19,
      FJ = 20,
      iJ = 21,
      hJ = 22,
      SJ = 23,
      RJ = {
        [WJ]: "link",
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
        [PJ]: "retry linked",
        [xJ]: "fallback linked",
        [FJ]: "fallback failed",
        [iJ]: "link stalled",
        [hJ]: "link left pending",
        [SJ]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function CJ(JJ, ZJ, cJ) {
      return JJ === PJ ? "program retry" : JJ === WJ ? "program link" : JJ === iJ ? "program link stall" : JJ === hJ ? "program link pending" : JJ === xJ || JJ === FJ || JJ === SJ ? `program ${ZJ} ${cJ}` : "program"
    }
    const tJ = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      gJ = {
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
      pJ = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      qJ = {
        11: "none read after view",
        12: "some read after view"
      },
      jJ = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...qJ
      },
      IJ = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function wJ(JJ, ZJ) {
      return JJ === eJ.m.RenderSerialLinks && void 0 !== qJ[ZJ]
    }

    function LJ(JJ, ZJ) {
      return JJ === eJ.m.RenderInternal && (ZJ >>> 8 & 255) === hJ
    }

    function AJ(JJ, ZJ) {
      return JJ === eJ.m.RenderSerialLinks && void 0 !== IJ[15 & ZJ]
    }
    const bJ = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function EJ(JJ, ZJ) {
      var cJ;
      return null !== (cJ = JJ[ZJ]) && void 0 !== cJ ? cJ : (0, nJ.d)(ZJ)
    }

    function HJ() {
      return (0, nJ.d)((0, sJ.e)())
    }

    function aJ(JJ, ZJ) {
      switch (JJ) {
        case eJ.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${EJ(gJ,ZJ)}`, instance: String(ZJ), group: String(JJ)
          };
        case eJ.m.RenderChunkMeshNotDrawn: {
          const cJ = 0 === (128 & ZJ) ? "" : " shortage",
            eJ = ZJ >>> 8;
          return {
            words: ` ${EJ(pJ,127&ZJ)}${cJ}${0===eJ?"":` kind ${(0,nJ.d)(eJ)}`}`,
            instance: String(ZJ),
            group: String(JJ)
          }
        }
        case eJ.m.RenderInternal: {
          const cJ = EJ(tJ, 255 & ZJ),
            eJ = ZJ >>> 8 & 255;
          if (0 === eJ) return {
            words: ` ${cJ}`,
            instance: String(ZJ),
            group: String(JJ)
          };
          const sJ = EJ(RJ, eJ),
            WJ = ZJ >>> 16;
          return {
            words: ` ${cJ} ${sJ} program ${(0,nJ.d)(WJ)}`,
            instance: `${cJ} ${sJ} ${WJ}`,
            group: CJ(eJ, sJ, cJ),
            gpuDetails: {
              programFailure: sJ,
              program: String(WJ)
            }
          }
        }
        case eJ.m.RenderSerialLinks: {
          if (AJ(JJ, ZJ)) {
            const JJ = function(JJ) {
              const ZJ = (ZJ, cJ) => (0, nJ.d)(JJ >>> ZJ & (1 << cJ) - 1),
                cJ = JJ >>> 30 & 1 ? " restored" : "";
              return `link census ${IJ[15&JJ]} linked ${ZJ(22,8)} failed ${ZJ(4,6)} retried ${ZJ(10,6)} fallback ${ZJ(16,6)}${cJ}`
            }(ZJ);
            return {
              words: ` ${JJ}`,
              instance: String(15 & ZJ),
              group: "link census",
              gpuDetails: {
                linkCensus: JJ
              }
            }
          }
          const cJ = EJ(jJ, ZJ);
          return {
            words: ` ${cJ}`,
            instance: String(ZJ),
            group: String(JJ),
            gpuDetails: {
              serialLinks: cJ
            }
          }
        }
        case eJ.m.RenderGlErrorAfterRestore: {
          const cJ = EJ(bJ, 65535 & ZJ),
            eJ = ZJ >>> 16,
            sJ = 65535 !== eJ;
          return {
            words: ` ${cJ}${sJ?` program ${(0,nJ.d)(eJ)}`:""}`,
            instance: String(ZJ),
            group: String(JJ),
            gpuDetails: sJ ? {
              glError: cJ,
              program: String(eJ)
            } : {
              glError: cJ
            }
          }
        }
        default:
          return null
      }
    }
    const vJ = 2,
      zJ = new Map;

    function QJ(JJ) {
      let {
        group: ZJ,
        instance: cJ
      } = JJ, eJ = zJ.get(ZJ);
      return void 0 === eJ && (eJ = [], zJ.set(ZJ, eJ)), !eJ.includes(cJ) && (eJ.length >= vJ || (eJ.push(cJ), !1))
    }

    function VJ() {
      return zJ.size > 0
    }

    function GJ() {
      zJ.clear()
    }
  },
  42721: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      h: () => nJ
    });
    var eJ = cJ(42728);
    const sJ = new WeakSet;
    const nJ = {
        webgpu: async () => (function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === JJ || sJ.has(JJ.prototype)) return;
          sJ.add(JJ.prototype);
          const ZJ = JJ.prototype.requestDevice;
          JJ.prototype.requestDevice = function(JJ) {
            var cJ;
            const sJ = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.requiredLimits) && void 0 !== cJ ? cJ : {},
              nJ = Object.keys(sJ).filter((JJ => !(JJ in this.limits)));
            if (0 === nJ.length) return ZJ.call(this, JJ);
            const WJ = Object.fromEntries(Object.entries(sJ).filter((JJ => {
              let [ZJ] = JJ;
              return ZJ in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${nJ.join(", ")}`), (0, eJ.reportDroppedRequiredLimits)(nJ), ZJ.call(this, {
              ...JJ,
              requiredLimits: WJ
            })
          }
        }(), (await cJ.e(8).then((() => cJ(55224)))).bloxdWasmWebgpu),
        webgl: async () => (await cJ.e(6).then((() => cJ(55233)))).bloxdWasmWebgl,
        webgl1: async () => (await cJ.e(7).then((() => cJ(55240)))).bloxdWasmWebgl1
      },
      WJ = async () => (await cJ.e(5).then((() => cJ(55257)))).compileAnimationPackInWasm
  },
  42781: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => pJ,
      i: () => gJ,
      m: () => wJ
    });
    var eJ = cJ(7710),
      sJ = cJ(18),
      nJ = cJ(5056),
      WJ = cJ(5685),
      PJ = cJ(7704),
      xJ = cJ(42783);

    function FJ(JJ, ZJ) {
      const cJ = (0, PJ.e)(ZJ.variants);
      return JJ.setShaderPack(cJ.variantFlags, cJ.hooks, cJ.moduleCodes, (0, xJ.z)(ZJ.layers), xJ.k[ZJ.policy], ZJ.keepCircleShadows)
    }
    const iJ = 0,
      hJ = 1,
      SJ = 2,
      RJ = "shaderPack:failedToCompile",
      CJ = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      tJ = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function gJ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ.reason) && void 0 !== eJ ? eJ : "none";
      return CJ.has(sJ) ? {
        messageKey: ZJ ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === sJ && "override" === (null === JJ || void 0 === JJ ? void 0 : JJ.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: tJ.has(sJ) && !cJ ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class pJ extends Error {
      constructor(JJ) {
        super(`the shader pack can't run in this game: ${JJ}`), this.messageKey = JJ, this.name = "ShaderPackJoinError"
      }
    }
    const qJ = "strict";
    class jJ {
      constructor(JJ) {
        this.deps = JJ, this.pagePack = void 0, this.loaded = null, this.policy = qJ, this.failedPolicies = new Set, this.failedModelPolicies = new Set, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1, this.pagePack = JJ.load().catch((ZJ => (JJ.warn("the shader pack could not load: the game draws without it", ZJ), {
          status: "none"
        }))).then((JJ => (this.loaded = JJ, "active" === JJ.status && (this.handOverToPreviews(JJ), null !== JJ.harnessPolicy && (this.policy = JJ.harnessPolicy, this.handOver())), JJ)))
      }
      async join(JJ) {
        this.leave();
        const ZJ = this.game,
          [cJ, sJ] = await Promise.all([this.pagePack, this.policyOf(JJ)]);
        if (ZJ !== this.game || "none" === cJ.status) return null;
        const nJ = "active" === cJ.status ? cJ.pack.variants : cJ.variants,
          WJ = (0, eJ.d)(nJ, sJ);
        if (WJ && "active" === cJ.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (WJ) {
          const JJ = this.cantRun(cJ, sJ);
          if (null !== JJ) return JJ
        } else if ("blocked" === cJ.status || null === this.deps.core) return null;
        return this.policy = sJ, this.handOver(), WJ && this.refused ? RJ : (this.joined = !0, this.offInThisGame = !WJ, null)
      }
      async replay(JJ) {
        const ZJ = await this.join(JJ);
        null === ZJ ? this.playable() : this.deps.failInGame(ZJ)
      }
      cantRun(JJ, ZJ) {
        const {
          core: cJ,
          noWebGpu: eJ
        } = this.deps;
        if ("blocked" === JJ.status) {
          return "shaderPack:failedUnchecked" === JJ.messageKey && null === cJ && eJ.noAdapter ? eJ.messageKey : JJ.messageKey
        }
        return this.refused || this.failedPolicies.has(ZJ) ? RJ : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var JJ;
        return this.runsInJoinedGame() && "active" === (null === (JJ = this.loaded) || void 0 === JJ ? void 0 : JJ.status) ? function(JJ, ZJ) {
          const cJ = JJ.filter((JJ => (0, eJ.d)([JJ], ZJ))),
            sJ = JJ => cJ.some((ZJ => ZJ[JJ]));
          return {
            sceneDepth: sJ("sceneDepth"),
            sunShadow: sJ("sunShadow"),
            airShadow: sJ("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        this.joined && !this.playing && (this.playing = !0, this.failedWhileJoining ? this.fail(RJ) : (null !== this.couldntRun ? this.notify(nJ.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame"), this.failedModelPolicies.has(this.policy) && this.notifyModelFallback()))
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1
      }
      coreErrors(JJ) {
        for (const {
            code: ZJ,
            detail: cJ
          }
          of JJ)
          if (ZJ === WJ.m.RenderShaderPackNotRun) switch (255 & cJ) {
            case iJ:
              this.refused = !0, this.failed();
              break;
            case hJ:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case SJ:
              this.failedModelPolicies.add(this.policy), this.playing && this.notifyModelFallback()
          }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(RJ) : this.failedWhileJoining = !0)
      }
      fail(JJ) {
        this.leave(), this.deps.failInGame(JJ)
      }
      notifyModelFallback() {
        this.modelsNotified || (this.modelsNotified = !0, this.notify("shaderPack:modelsWithoutPack"))
      }
      notify(JJ, ZJ) {
        const cJ = this.game;
        this.deps.notify(JJ, (() => cJ === this.game && this.joined), ZJ)
      }
      handOver() {
        var JJ;
        const {
          core: ZJ
        } = this.deps;
        null !== ZJ && "active" === (null === (JJ = this.loaded) || void 0 === JJ ? void 0 : JJ.status) && (FJ(ZJ, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(JJ) {
        let {
          pack: ZJ,
          harnessPolicy: cJ
        } = JJ;
        const {
          previews: eJ
        } = this.deps;
        null !== eJ && FJ(eJ, {
          ...ZJ,
          policy: null !== cJ && void 0 !== cJ ? cJ : qJ
        })
      }
      policyOf(JJ) {
        return this.deps.policyOf(JJ).catch((JJ => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", JJ), qJ)))
      }
    }
    const IJ = "wasmShaderPackNotice";

    function wJ(JJ, ZJ, cJ, eJ) {
      return sJ.j.subscribe(IJ, (JJ => {
        let {
          translationKey: ZJ,
          stillCurrent: cJ,
          reasonKey: eJ
        } = JJ;
        cJ() && sJ.j.ph("chat", (0, nJ.j)(ZJ, eJ))
      })), new jJ({
        load: LJ,
        policyOf: AJ,
        core: JJ,
        previews: ZJ,
        noWebGpu: cJ,
        notify: (JJ, ZJ, cJ) => {
          const eJ = {
            translationKey: JJ,
            stillCurrent: ZJ,
            reasonKey: cJ
          };
          sJ.j.ph(IJ, eJ, !0)
        },
        failInGame: JJ => {
          sJ.j.ph(nJ.i, JJ)
        },
        warn: eJ
      })
    }
    async function LJ() {
      const [{
        shaderPackPage: JJ,
        harnessShaderPackMode: ZJ
      }, {
        shaderPackTextures: eJ
      }] = await Promise.all([cJ.e(138).then((() => cJ(40844))), cJ.e(139).then((() => cJ(7701)))]), sJ = await JJ.load();
      return "active" !== sJ.status ? sJ : {
        status: "active",
        pack: {
          variants: sJ.pack.variants,
          layers: eJ().layers,
          keepCircleShadows: sJ.pack.keepCircleShadows
        },
        harnessPolicy: ZJ()
      }
    }
    async function AJ(JJ) {
      var ZJ;
      const [{
        shaderPackPage: eJ,
        harnessShaderPackMode: sJ
      }, {
        getShaderPackPolicy: nJ
      }] = await Promise.all([cJ.e(138).then((() => cJ(40844))), cJ.e(108).then((() => cJ(45412)))]);
      return await eJ.load(), null !== (ZJ = sJ()) && void 0 !== ZJ ? ZJ : nJ(JJ)
    }
  },
  42817: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      e: () => gJ,
      i: () => xJ,
      k: () => FJ,
      n: () => iJ,
      p: () => SJ
    });
    var eJ = cJ(37665),
      sJ = cJ(42826);
    const nJ = "atlas:",
      WJ = 3e4;
    class PJ extends Error {
      constructor(JJ, ZJ) {
        super(`fetching ${JJ} answered HTTP ${ZJ}`), this.url = JJ, this.status = ZJ, this.name = "TerrainTextureFetchError"
      }
    }

    function xJ(JJ) {
      if (!JJ.startsWith(nJ)) return null;
      const ZJ = Number(JJ.slice(nJ.length));
      return Number.isInteger(ZJ) && ZJ >= 0 ? ZJ : null
    }
    async function FJ() {
      const JJ = await cJ.e(235).then((() => cJ(35566)));
      return {
        atlasSheets: JJ.blockAtlasUrls,
        texture: ZJ => {
          var cJ, eJ, nJ;
          return null !== (cJ = null !== (eJ = null !== (nJ = JJ.animatedBlockTextures[ZJ]) && void 0 !== nJ ? nJ : JJ.rotatedBlockTextures[ZJ]) && void 0 !== eJ ? eJ : sJ.e[ZJ]) && void 0 !== cJ ? cJ : null
        }
      }
    }
    async function iJ(JJ) {
      const ZJ = new AbortController,
        cJ = setTimeout((() => {
          ZJ.abort(new DOMException(`${JJ} took over ${WJ} ms`, "TimeoutError"))
        }), WJ);
      let eJ;
      try {
        const cJ = await fetch(JJ, {
          signal: ZJ.signal
        });
        if (!cJ.ok) throw new PJ(JJ, cJ.status);
        eJ = await cJ.blob()
      } finally {
        clearTimeout(cJ)
      }
      const sJ = await createImageBitmap(eJ, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return SJ(sJ)
      } finally {
        sJ.close()
      }
    }
    const hJ = 8192;

    function SJ(JJ) {
      const {
        width: ZJ,
        height: cJ
      } = JJ, sJ = Math.max(1, Math.min(cJ, hJ)), nJ = (0, eJ.c)(ZJ, sJ, {
        willReadFrequently: !0
      });
      if (!nJ) throw new Error("no 2D context to read the texture back");
      nJ.globalCompositeOperation = "copy";
      const WJ = new Uint8Array(ZJ * cJ * 4);
      for (let eJ = 0; eJ < cJ; eJ += sJ) {
        const PJ = Math.min(sJ, cJ - eJ);
        nJ.drawImage(JJ, 0, eJ, ZJ, PJ, 0, 0, ZJ, PJ), WJ.set(nJ.getImageData(0, 0, ZJ, PJ).data, eJ * ZJ * 4)
      }
      return {
        width: ZJ,
        height: cJ,
        pixels: WJ
      }
    }
    async function RJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iJ;
      const eJ = [],
        sJ = await Promise.all(JJ.map((async JJ => {
          var sJ, WJ;
          const PJ = null !== (sJ = null === (WJ = ZJ.decoded) || void 0 === WJ ? void 0 : WJ.call(ZJ, JJ)) && void 0 !== sJ ? sJ : null,
            FJ = null === PJ ? function(JJ, ZJ) {
              if (JJ.startsWith(nJ)) {
                var cJ;
                const eJ = xJ(JJ);
                return null === eJ ? null : null !== (cJ = ZJ.atlasSheets[eJ]) && void 0 !== cJ ? cJ : null
              }
              return ZJ.texture(JJ)
            }(JJ, ZJ) : null,
            iJ = null !== PJ && void 0 !== PJ ? PJ : null === FJ ? null : cJ(FJ);
          if (null === iJ) return eJ.push({
            name: JJ,
            url: FJ,
            error: new Error(`no URL for terrain texture ${JJ}`)
          }), null;
          try {
            const ZJ = await iJ;
            if (ZJ.pixels.byteLength !== ZJ.width * ZJ.height * 4) throw new Error(`decoded ${ZJ.pixels.byteLength} bytes for ${ZJ.width}x${ZJ.height} texels`);
            return {
              name: JJ,
              texture: ZJ
            }
          } catch (hJ) {
            return eJ.push({
              name: JJ,
              url: FJ,
              error: hJ
            }), null
          }
        }))),
        WJ = sJ.filter((JJ => null !== JJ)),
        PJ = new Uint32Array(2 * WJ.length);
      WJ.forEach(((JJ, ZJ) => {
        let {
          texture: cJ
        } = JJ;
        PJ[2 * ZJ] = cJ.width, PJ[2 * ZJ + 1] = cJ.height
      }));
      return {
        handOver: {
          names: WJ.map((JJ => {
            let {
              name: ZJ
            } = JJ;
            return ZJ
          })),
          textures: WJ.map((JJ => {
            let {
              texture: ZJ
            } = JJ;
            return ZJ.pixels
          })),
          sizes: PJ
        },
        failures: eJ
      }
    }
    const CJ = [2e3, 1e4, 3e4, 6e4, 12e4];

    function tJ() {}
    class gJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CJ,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = JJ, this.retryMs = ZJ, this.keepBelow = cJ, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FJ,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const eJ = ++this.started,
          sJ = {
            decode: cJ.decode,
            wholeAtlas: cJ.wholeAtlas
          };
        return this.loadAndHandOver(ZJ, sJ, JJ, (() => {
          var JJ;
          return eJ < this.landed || !1 === (null === (JJ = cJ.wanted) || void 0 === JJ ? void 0 : JJ.call(cJ))
        }), {
          onTaken: (JJ, cJ) => {
            this.landed = eJ, this.current = {
              mine: eJ,
              sources: ZJ,
              load: sJ,
              Ih: JJ,
              failed: cJ
            }
          }
        })
      }
      restore(JJ) {
        var ZJ;
        const cJ = this.current;
        if (null === cJ) return Promise.resolve(null);
        if ((null === (ZJ = this.restoring) || void 0 === ZJ ? void 0 : ZJ.mine) === cJ.mine) return this.restoring.done;
        const eJ = {
          mine: cJ.mine,
          done: this.restoreLanded(cJ, JJ).finally((() => {
            this.restoring === eJ && (this.restoring = null)
          }))
        };
        return this.restoring = eJ, eJ.done
      }
      async restoreLanded(JJ, ZJ) {
        const cJ = () => this.landed !== JJ.mine,
          {
            Ih: eJ
          } = JJ;
        if (null !== eJ) return this.stopped() ? null : this.core.setTerrainTextures(eJ.names, eJ.textures, eJ.sizes);
        let sJ = ZJ;
        for (let nJ = 0;; nJ++) {
          const ZJ = this.retryMs.at(nJ),
            eJ = {
              allOrNothingExcept: void 0 === ZJ ? void 0 : JJ.failed
            },
            WJ = await this.loadAndHandOver(JJ.sources, JJ.load, sJ, cJ, eJ);
          if (!1 !== WJ || void 0 === ZJ || this.stopped()) return WJ;
          if (sJ = tJ, await new Promise((JJ => {
              setTimeout(JJ, ZJ)
            })), cJ()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const nJ = this.core.terrainTextureNames();
        var WJ;
        if (0 === nJ.length) return null === (WJ = sJ.onTaken) || void 0 === WJ || WJ.call(sJ, null, new Set), !0;
        let PJ, FJ;
        try {
          PJ = await JJ(), FJ = await RJ(nJ, PJ, ZJ.decode)
        } catch (gJ) {
          return eJ() ? null : (cJ({
            name: null,
            url: null,
            error: gJ
          }), !1)
        }
        if (eJ() || this.stopped()) return null;
        for (const xJ of FJ.failures) cJ(xJ);
        const iJ = sJ.allOrNothingExcept;
        if (void 0 !== iJ && FJ.failures.some((JJ => {
            let {
              name: ZJ
            } = JJ;
            return null === ZJ || !iJ.has(ZJ)
          })) || !0 === ZJ.wholeAtlas && FJ.failures.some((JJ => {
            let {
              name: ZJ
            } = JJ;
            return null === ZJ || null !== xJ(ZJ)
          }))) return !1;
        const {
          handOver: hJ
        } = FJ, SJ = function(JJ) {
          return JJ.textures.reduce(((JJ, ZJ) => JJ + ZJ.byteLength), 0)
        }(hJ) < this.keepBelow, CJ = this.core.setTerrainTextures(hJ.names, hJ.textures, hJ.sizes, SJ ? void 0 : () => {
          !async function(JJ, ZJ) {
            await ZJ;
            for (const {
                buffer: eJ
              }
              of JJ) {
              const JJ = eJ;
              var cJ;
              if (!JJ.detached) null === (cJ = JJ.transfer) || void 0 === cJ || cJ.call(JJ, 0)
            }
          }(hJ.textures, PJ.heldUntil)
        });
        if (CJ) {
          var tJ;
          const JJ = new Set(FJ.failures.flatMap((JJ => {
            let {
              name: ZJ
            } = JJ;
            return null === ZJ ? [] : [ZJ]
          })));
          null === (tJ = sJ.onTaken) || void 0 === tJ || tJ.call(sJ, SJ ? hJ : null, JJ)
        }
        return CJ
      }
    }
  },
  35421: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      f: () => hJ,
      h: () => iJ
    });
    var eJ = cJ(280),
      sJ = cJ(80),
      nJ = cJ(110),
      WJ = cJ(107),
      PJ = cJ(667);
    const xJ = new Set(["mali_bifrost"]);

    function FJ() {
      if (PJ.i) return;
      const JJ = (0, sJ.pageOperatingSystem)();
      if ("android" !== JJ && "windows" !== JJ || (0, PJ.e)("webgl_default")) return;
      if ("windows" === JJ) return JJ => "qualcomm" === (0, sJ.normaliseGpuVendor)((0, WJ.c)(JJ).vendor);
      const ZJ = (0, nJ.o)(),
        cJ = null === ZJ ? (0, eJ.u)() : (0, eJ.k)(ZJ.vendor, ZJ.renderer);
      return null !== cJ && xJ.has(cJ) ? JJ => (0, eJ.p)((0, WJ.c)(JJ).vendor, cJ) : void 0
    }

    function iJ(JJ, ZJ) {
      return JJ ? () => !0 : ZJ()
    }
    async function hJ(JJ) {
      try {
        const ZJ = iJ(JJ, FJ),
          cJ = navigator.gpu;
        if (void 0 === ZJ || void 0 === cJ) return !1;
        const eJ = await (0, WJ.q)(cJ, {
          seed: !1,
          compatibility: ZJ
        });
        return "string" !== typeof eJ && eJ.compatibility && !(0, WJ.i)(eJ.adapter)
      } catch (ZJ) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ZJ), !1
      }
    }
  },
  42744: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ,
      h: () => FJ
    });
    var eJ = cJ(80),
      sJ = cJ(5188);
    const nJ = "webgpuPipeline";

    function WJ(JJ) {
      return JJ.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let PJ = null;

    function xJ() {
      if (null === PJ) try {
        JJ = (0, eJ.getBrowserName)(), ZJ = (0, eJ.getBrowserVersion)(), cJ = (0, eJ.getOperatingSystem)(), sJ = (0, eJ.getOperatingSystemVersion)(), PJ = `${JJ.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===ZJ?"unknown":WJ(ZJ)}-${cJ}${void 0===sJ?"":`_${WJ(sJ)}`}`
      } catch (nJ) {
        console.warn("The user agent couldn't be read for its browser code", nJ), PJ = "unknown"
      }
      var JJ, ZJ, cJ, sJ;
      return PJ
    }

    function FJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const ZJ = `WGPU-${xJ()}`,
        eJ = (JJ, eJ) => {
          const {
            reason: WJ,
            message: PJ
          } = eJ, xJ = String(PJ);
          if ((0, sJ.B)(WJ, xJ)) return;
          const FJ = {
            pipeline: null !== JJ && void 0 !== JJ ? JJ : "",
            reason: String(WJ),
            browserMessage: xJ
          };
          Promise.resolve().then((() => cJ(42728))).then((JJ => {
            let {
              reportCrash: cJ
            } = JJ;
            cJ({
              kind: "coreError",
              code: ZJ,
              site: nJ,
              fatal: !1,
              message: `${FJ.pipeline} ${FJ.reason}: ${FJ.browserMessage}`,
              details: FJ,
              error: eJ
            })
          })).catch((JJ => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", JJ)
          }))
        },
        WJ = JJ.createRenderPipelineAsync;
      JJ.createRenderPipelineAsync = function(JJ) {
        return WJ.call(this, JJ).catch((ZJ => {
          throw eJ(JJ.label, ZJ), ZJ
        }))
      };
      const PJ = JJ.createComputePipelineAsync;
      JJ.createComputePipelineAsync = function(JJ) {
        return PJ.call(this, JJ).catch((ZJ => {
          throw eJ(JJ.label, ZJ), ZJ
        }))
      }
    }
  },
  42691: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      d: () => xJ
    });
    var eJ = cJ(110);
    let sJ = !1;

    function nJ() {
      let JJ = null;
      try {
        return JJ = document.createElement("canvas").getContext("webgl2"), null !== JJ
      } catch {
        return !1
      } finally {
        try {
          var ZJ, cJ;
          null === (ZJ = JJ) || void 0 === ZJ || null === (cJ = ZJ.getExtension("WEBGL_lose_context")) || void 0 === cJ || cJ.loseContext()
        } catch {}
      }
    }

    function WJ() {
      "hidden" === document.visibilityState && (sJ = !1, document.removeEventListener("visibilitychange", WJ))
    }

    function PJ() {
      sJ || "visible" !== document.visibilityState || !(0, eJ.s)() && !nJ() || (sJ = !0, document.addEventListener("visibilitychange", WJ))
    }

    function xJ() {
      return sJ || nJ()
    }
  },
  42661: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bloxd_wasm_models_bg.610419755fdc9dab9d20.wasm"
  },
  42659: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bloxd_wasm_workers_bg.10aa619cdbc49a86f039.wasm"
  },
  42654: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      f: () => eJ
    });
    const eJ = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new cJ.U(cJ(42659))
      }
    };
    const sJ = {
      name: "bloxd_wasm_models",
      url: function() {
        return new cJ.U(cJ(42661))
      }
    }
  },
  7704: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => IJ,
      f: () => wJ,
      h: () => qJ,
      j: () => pJ
    });
    var eJ = cJ(7710);
    const sJ = 6,
      nJ = 3,
      WJ = 1,
      PJ = 2,
      xJ = 4,
      FJ = 8,
      iJ = 16,
      hJ = 32,
      SJ = 64,
      RJ = 128,
      CJ = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function tJ(JJ) {
      if (!JJ) return 0;
      const ZJ = CJ.indexOf(JJ);
      if (ZJ <= 0) throw new Error(`"${JJ}" is not a shader pack hook function`);
      return ZJ
    }

    function gJ(JJ) {
      if (0 === JJ) return null;
      const ZJ = CJ[JJ];
      if (void 0 === ZJ) throw new Error(`${JJ} is not a shader pack hook function id`);
      return ZJ
    }

    function pJ(JJ) {
      const ZJ = eJ.b.length;
      return {
        strict: JJ >= ZJ,
        program: eJ.b[JJ % ZJ]
      }
    }

    function qJ(JJ) {
      return Number(JJ.strict) * eJ.b.length + eJ.b.indexOf(JJ.program)
    }

    function jJ(JJ) {
      return "" === JJ ? [] : JJ.split(" ")
    }

    function IJ(JJ) {
      const ZJ = {
        variantFlags: new Uint8Array(sJ),
        hooks: new Uint8Array(sJ * nJ),
        moduleCodes: Array(sJ).fill(""),
        reads: Array(2 * sJ).fill("")
      };
      for (const cJ of JJ) {
        const JJ = qJ(cJ.key),
          eJ = (JJ, ZJ) => null === cJ.hooks.surface || cJ.reads.fragment.includes(JJ) ? 0 : ZJ;
        ZJ.variantFlags[JJ] = (cJ.sceneDepth ? WJ : 0) | (cJ.movesVertices ? PJ : 0) | (cJ.sunShadow ? xJ : 0) | (cJ.airShadow ? FJ : 0) | (cJ.discards ? iJ : 0) | eJ("localPosition", hJ) | eJ("enchantSpeed", SJ) | eJ("enchantTier", RJ), ZJ.hooks[JJ * nJ] = tJ(cJ.hooks.vertex), ZJ.hooks[JJ * nJ + 1] = tJ(cJ.hooks.surface), ZJ.hooks[JJ * nJ + 2] = tJ(cJ.hooks.light), ZJ.moduleCodes[JJ] = cJ.moduleCode, ZJ.reads[2 * JJ] = cJ.reads.vertex.join(" "), ZJ.reads[2 * JJ + 1] = cJ.reads.fragment.join(" ")
      }
      return ZJ
    }

    function wJ(JJ) {
      const {
        hooks: ZJ,
        moduleCodes: cJ,
        reads: eJ
      } = JJ;
      return Array.from(JJ.variantFlags, ((JJ, sJ) => {
        const hJ = sJ * nJ;
        return {
          key: pJ(sJ),
          hooks: {
            vertex: gJ(ZJ[hJ]),
            surface: gJ(ZJ[hJ + 1]),
            light: gJ(ZJ[hJ + 2])
          },
          moduleCode: cJ[sJ],
          sceneDepth: 0 !== (JJ & WJ),
          sunShadow: 0 !== (JJ & xJ),
          airShadow: 0 !== (JJ & FJ),
          movesVertices: 0 !== (JJ & PJ),
          discards: 0 !== (JJ & iJ),
          reads: {
            vertex: jJ(eJ[2 * sJ]),
            fragment: jJ(eJ[2 * sJ + 1])
          }
        }
      }))
    }
  },
  42783: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => RJ,
      F: () => CJ,
      d: () => sJ,
      e: () => eJ,
      i: () => SJ,
      j: () => iJ,
      k: () => gJ,
      n: () => nJ,
      r: () => PJ,
      t: () => xJ,
      x: () => WJ,
      z: () => tJ
    });
    const eJ = 3,
      sJ = 0,
      nJ = 1,
      WJ = 2,
      PJ = {
        uniform: 3,
        tR: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      xJ = 10,
      FJ = "BloxdPackInputs",
      iJ = "bloxdPackInputs",
      hJ = [{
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
      SJ = 80;

    function RJ() {
      const JJ = hJ.map((JJ => {
        let {
          name: ZJ,
          type: cJ
        } = JJ;
        return `    ${ZJ}: ${cJ},\n`
      })).join("");
      return `struct ${FJ} {\n${JJ}}\n@group(${eJ}) @binding(${sJ}) var<uniform> ${iJ}: ${FJ};\n`
    }

    function CJ(JJ, ZJ) {
      const cJ = new DataView(JJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, SJ),
        [eJ, sJ, nJ, WJ, PJ, xJ] = hJ;
      cJ.setFloat32(eJ.offset, ZJ.seconds, !0), cJ.setUint32(sJ.offset, ZJ.lit ? 1 : 0, !0);
      for (let FJ = 0; FJ < 3; FJ++) cJ.setInt32(nJ.offset + 4 * FJ, ZJ.renderOffset[FJ], !0), cJ.setFloat32(WJ.offset + 4 * FJ, ZJ.NJJ[FJ], !0), cJ.setFloat32(PJ.offset + 4 * FJ, ZJ.eyePosition[FJ], !0), cJ.setFloat32(xJ.offset + 4 * FJ, ZJ.shadowDirection[FJ], !0)
    }

    function tJ(JJ) {
      const ZJ = new Uint32Array(Math.max(1, JJ.length));
      return JJ.forEach(((JJ, cJ) => {
        let {
          id: eJ,
          rotation: sJ
        } = JJ;
        ZJ[cJ] = 65535 & eJ | (3 & sJ) << 16
      })), ZJ
    }
    const gJ = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7710: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      c: () => WJ,
      d: () => PJ,
      e: () => sJ,
      h: () => nJ
    });
    const eJ = ["terrain", "liquid", "model"];

    function sJ() {
      const JJ = [];
      for (const ZJ of [!1, !0])
        for (const cJ of eJ) JJ.push({
          strict: ZJ,
          program: cJ
        });
      return JJ
    }

    function nJ(JJ) {
      return `${JJ.strict?"strict":"allow"}.${JJ.program}`
    }

    function WJ(JJ) {
      return !JJ.hooks.vertex && !JJ.hooks.surface && !JJ.hooks.light
    }

    function PJ(JJ, ZJ) {
      return "off" !== ZJ && (null === JJ || JJ.some((JJ => JJ.key.strict === ("strict" === ZJ) && !WJ(JJ))))
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);