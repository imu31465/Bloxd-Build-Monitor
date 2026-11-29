export const id = 161;
export const ids = [161];
export const modules = {
  35335: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      e: () => AX
    });
    var fX = CX(289),
      aX = CX(139),
      nX = CX(35342);

    function AX() {
      var XX, RX, CX;
      return null !== (XX = (0, fX.e)(null !== (RX = null === (CX = (0, aX.r)()) || void 0 === CX ? void 0 : CX.renderer) && void 0 !== RX ? RX : null, (0, aX.n)())) && void 0 !== XX ? XX : "unknown"
    }

    function oX(XX, RX, CX, fX, aX) {
      const AX = null === RX ? "untimed" : `${Math.round(RX)} ms`;
      return `frames stalled, ${CX}, gpu ${(0,nX.e)(aX)}, blocking ${AX}, drawn ${Math.round(XX)} ms apart, timers ${fX.timers}, timer gap ${Math.round(fX.longestGapMs)} ms`
    }
  },
  40664: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX
    });
    var fX = CX(10144),
      aX = CX(38010),
      nX = CX(40673);
    const AX = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      oX = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function iX(XX, RX) {
      if (XX instanceof aX.g) return {
        at: AX[RX],
        code: 0
      };
      const CX = (0, fX.f)(XX),
        iX = "number" === typeof CX ? CX : 0;
      return null !== (0, nX.d)(iX).name ? {
        at: "refused",
        code: iX
      } : {
        at: oX[RX],
        code: iX
      }
    }
  },
  10144: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      f: () => AX,
      g: () => oX,
      k: () => LX,
      m: () => iX
    });
    var fX = CX(210),
      aX = CX(5316);

    function nX(XX) {
      return AX(XX) === fX.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function AX(XX) {
      return "object" === typeof XX && null !== XX ? XX.code : void 0
    }

    function oX(XX) {
      var RX;
      return null !== (RX = Object.keys(aX.b).find((RX => aX.b[RX] === XX))) && void 0 !== RX ? RX : null
    }

    function iX(XX) {
      return "notWhitelisted" === XX ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LX = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35342: (XX, RX, CX) => {
    function fX(XX) {
      return String(XX).replace(/\d/g, (XX => String.fromCharCode(97 + Number(XX))))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  40673: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      d: () => iX,
      h: () => AX,
      l: () => aX
    });
    var fX = CX(210);

    function aX(XX) {
      const RX = XX.endsWith(fX.j);
      return {
        text: (RX ? XX.slice(0, -fX.j.length) : XX) || null,
        dropsCache: RX
      }
    }
    const nX = "Either your internet isn't working or this is a bug.";

    function AX(XX, RX) {
      const CX = iX(XX);
      return null !== CX.name && "" === fX.c[CX.name].text && null !== RX ? RX : CX.reason
    }
    const oX = "You were removed from the game.";

    function iX(XX) {
      var RX;
      let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aX = null !== (RX = Object.keys(fX.c).find((RX => fX.c[RX].code === XX))) && void 0 !== RX ? RX : null;
      if (null === aX) return {
        code: XX,
        name: aX,
        reason: null !== CX && void 0 !== CX ? CX : `${nX}\nCode: ${XX}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: AX,
        canReconnect: iX = !1
      } = fX.c[aX], LX = XX === fX.c.outdatedVersion.code || XX === fX.c.loadRecaptchaError.code;
      return {
        code: XX,
        name: aX,
        reason: "" !== AX ? AX : null !== CX && void 0 !== CX ? CX : XX === fX.c.gameOrPluginKick.code ? oX : `Code: ${XX}`,
        canReconnect: iX,
        automaticallyReconnect: XX === fX.c.customGameUpdated.code || XX === fX.c.duplicateLobbyNameError.code,
        requiresRefresh: LX
      }
    }
  },
  42615: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      d: () => cX,
      f: () => AX,
      h: () => aX,
      i: () => oX,
      k: () => LX
    });
    class fX extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aX(XX) {
      return XX instanceof RangeError && /call stack/i.test(XX.message) || XX instanceof Error && "InternalError" === XX.name && /recursion/i.test(XX.message)
    }
    const nX = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function AX(XX) {
      var RX;
      return XX instanceof WebAssembly.RuntimeError || XX instanceof fX || aX(XX) && nX.test(null !== (RX = XX.stack) && void 0 !== RX ? RX : "")
    }

    function oX(XX, RX) {
      if (AX(XX)) throw XX;
      console.error(RX, XX)
    }

    function iX(XX, RX, CX, aX, nX) {
      if (RX % aX !== 0 || RX + CX > XX.byteLength) throw new fX(`${nX}: ${CX} bytes at ${RX}, ${aX}-aligned, outside ${XX.byteLength} bytes of memory`)
    }

    function LX(XX, RX, CX, fX, aX) {
      return 0 === CX ? null : (iX(RX, CX, fX * XX.BYTES_PER_ELEMENT, XX.BYTES_PER_ELEMENT, aX), new XX(RX, CX, fX))
    }

    function cX(XX, RX, CX, fX, aX) {
      return 0 === RX ? null : (iX(XX, RX, CX, fX, aX), new DataView(XX, RX, CX))
    }
  },
  42683: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => XR,
      C: () => CR,
      E: () => gX,
      H: () => AR,
      I: () => nR,
      J: () => fR,
      M: () => iR,
      N: () => uR,
      O: () => oR,
      R: () => aR,
      V: () => LR,
      Z: () => xX,
      bb: () => PR,
      e: () => UX,
      fb: () => eR,
      g: () => jR,
      i: () => ZR,
      ib: () => yX,
      kb: () => kX,
      m: () => NR,
      o: () => TR,
      q: () => hR,
      r: () => QR,
      v: () => bR,
      z: () => WR
    });
    var fX = CX(381),
      aX = CX(281),
      nX = CX(289),
      AX = CX(23),
      oX = CX(3947),
      iX = CX(748),
      LX = CX(5216),
      cX = CX(3918),
      dX = CX(4694),
      hX = CX(104),
      PX = CX(148),
      GX = CX(378),
      NX = CX(34),
      eX = CX(369),
      bX = CX(127),
      QX = CX(706),
      TX = CX(355),
      uX = CX(139),
      jX = CX(136),
      SX = CX(5538),
      zX = CX(42691),
      WX = CX(1837),
      ZX = CX(42700),
      JX = CX(42705),
      pX = CX(35444),
      BX = CX(42707),
      VX = CX(42712);
    const MX = "bloxd-webgpuOffAfterLoss",
      UX = "context:webgl",
      FX = "probe:threw";

    function xX(XX) {
      return XX.includes("Web page caused context loss and was blocked")
    }

    function yX() {
      const XX = document.createElement("canvas");
      let RX = "";
      XX.addEventListener("webglcontextcreationerror", (XX => {
        RX = XX.statusMessage
      }));
      try {
        var CX, fX;
        null === (CX = XX.getContext("webgl")) || void 0 === CX || null === (fX = CX.getExtension("WEBGL_lose_context")) || void 0 === fX || fX.loseContext()
      } catch (aX) {
        return String(aX)
      }
      return RX
    }

    function kX(XX) {
      let RX;
      try {
        RX = XX.getContext("webgl", {
          powerPreference: uX.e
        })
      } catch {
        RX = null
      }
      if (null === RX) return null;
      let CX = null;
      try {
        const XX = RX.getParameter(RX.MAX_TEXTURE_SIZE);
        CX = "number" === typeof XX && XX > 0 ? XX : null
      } catch {
        CX = null
      }
      try {
        var fX;
        null === (fX = RX.getExtension("WEBGL_lose_context")) || void 0 === fX || fX.loseContext()
      } catch {}
      return CX
    }
    const mX = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function vX() {
      return "ios" === (0, hX.getOperatingSystem)() ? "ios" : "other"
    }
    const KX = "mali_valhall",
      qX = new Set(["nvidia_pre_turing"]),
      lX = new Set(["intel_gen7_8"]),
      YX = new Set(["powervr_rogue"]);

    function DX(XX, RX, CX) {
      return mX.has(XX) ? "android_arm" === XX && RX === KX && "mobileAndroid" !== CX ? "webgpu_default" : "webgl_default" : null
    }

    function IX(XX) {
      return function(XX) {
        try {
          return XX()
        } catch {
          return null
        }
      }((() => {
        var RX, CX, fX, AX;
        const oX = null !== (RX = null === (CX = XX.info) || void 0 === CX ? void 0 : CX.vendor) && void 0 !== RX ? RX : "";
        return "windows" === (0, hX.getOperatingSystem)() && "" !== oX && "intel" !== (0, hX.normaliseGpuVendor)(oX) ? null : ((0, hX.seedGpuVendor)(oX), DX((0, aX.h)(), (0, nX.c)(oX, null !== (fX = null === (AX = XX.info) || void 0 === AX ? void 0 : AX.architecture) && void 0 !== fX ? fX : ""), PX.siteUsed))
      }))
    }

    function wX() {
      var XX;
      return {
        gpu: null !== (XX = navigator.gpu) && void 0 !== XX ? XX : null,
        webgl2: BX.f,
        webgl1: () => function(XX) {
          let RX, CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zX.b;
          try {
            RX = XX.getContext("webgl")
          } catch {
            RX = null
          }
          if (null === RX) return [UX];
          const fX = [];
          try {
            for (const aX of CX.extensions) null === RX.getExtension(aX) && fX.push(aX);
            for (const [aX, nX] of Object.entries(CX.limits)) {
              const XX = RX[aX],
                CX = "number" === typeof XX ? RX.getParameter(XX) : null;
              ("number" !== typeof CX || CX < nX) && fX.push(`limit:${aX}`)
            }
            const XX = RX.getShaderPrecisionFormat(RX.VERTEX_SHADER, RX.HIGH_FLOAT);
            (null === XX || XX.precision < CX.vertexHighFloatBits) && fX.push("precision:vertex_high_float")
          } catch {
            fX.push(FX)
          }
          try {
            var aX;
            null === (aX = RX.getExtension("WEBGL_lose_context")) || void 0 === aX || aX.loseContext()
          } catch {}
          return fX
        }(document.createElement("canvas")),
        webgl1First: () => sX((() => function(XX, RX) {
          if ("chrome_os" !== XX) return !1;
          const CX = RX();
          return null !== CX && YX.has((0, nX.d)(CX.vendor, CX.renderer))
        }((0, hX.getOperatingSystem)(), uX.C))),
        offAfterLoss: XX => sX((() => XX ? (0, eX.F)() : AX.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: TX.f,
        oldIntelDriver: XX => sX((() => (0, bX.g)(XX))),
        intelGen9: XX => sX((() => (0, bX.o)(XX))),
        storeIntelGen9Verdict: XX => {
          NX.k.setItem(bX.G, XX)
        },
        gpuClassWebGlArm: IX,
        storeGpuClassVerdict: XX => {
          NX.k.setItem(bX.C, XX)
        },
        gpuClassOnWebGl: XX => (0, QX.b)(XX),
        webGlDefaultFamily: XX => lX.has((0, nX.c)(XX.vendor, XX.architecture)),
        storeWebGlDefaultFamilyVerdict: XX => {
          NX.k.setItem(bX.N, XX)
        },
        override: () => HX(),
        claimed: () => OX((0, iX.h)()),
        webGpuSetting: () => {
          const XX = NX.k.getItem(fX.tc);
          return "boolean" === typeof XX ? XX : null
        },
        heldBack: () => QX.d,
        storeHoldbackSpared: XX => {
          NX.k.setItem(bX.B, XX)
        },
        intelGen9OnWebGl: () => QX.g,
        VG: () => sX((() => (0, dX.h)(hX.featureFlags.settings.canUseShaderPacks))),
        windows: () => sX((() => "windows" === (0, hX.getOperatingSystem)())),
        defaultCompatibility: pX.e
      }
    }

    function HX() {
      let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, oX.r)("render") && "webgl1" === (0, oX.p)("renderer")) return "webgl1";
      const RX = [() => new URLSearchParams(window.location.search).get(cX.e), () => NX.k.getItem(cX.i), () => {
        const RX = localStorage.getItem(MX);
        return null !== RX && XX && localStorage.removeItem(MX), "1" === RX ? "webgl2" : null
      }];
      for (const CX of RX) {
        let XX = null;
        try {
          XX = OX(CX())
        } catch {}
        if (null !== XX) return XX
      }
      return null
    }

    function sX(XX) {
      try {
        return XX()
      } catch {
        return !1
      }
    }

    function OX(XX) {
      return "lite" === XX ? "webgpu" : "webgl2" === XX || "babylon" === XX ? "webgl" : null
    }

    function gX(XX) {
      return "none" === XX || "compatibility_mode" === XX
    }
    async function EX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wX();
      const RX = await async function(XX) {
        const RX = rX(XX),
          {
            source: CX
          } = RX,
          fX = !RX.asked,
          aX = "gpu" in RX && RX.heldBack,
          AX = function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return aX && !gX(XX) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: CX
            } : {
              reason: XX,
              adapter: RX,
              source: CX
            }
          };
        if (!("gpu" in RX)) return AX(RX.refused);
        let oX;
        try {
          oX = await (0, WX.j)((0, jX.k)(RX.gpu, {
            compatibility: tX(XX, RX)
          }), SR, `requestAdapter didn't settle in ${SR/1e3} s`)
        } catch {
          return AX("adapter_error")
        }
        if ("string" === typeof oX) return AX(oX);
        const {
          adapter: iX,
          compatibility: LX
        } = oX, cX = (0, jX.c)(iX);
        if ((0, jX.g)(iX)) return AX("software_adapter", cX);
        const dX = XX.windows() && function(XX) {
          return qX.has((0, nX.c)(XX.vendor, XX.architecture))
        }(cX);
        if (XX.storeHoldbackSpared(dX), aX && !dX) return AX("webgl_holdback");
        const hX = XX.intelGen9(iX);
        XX.storeIntelGen9Verdict(hX);
        const PX = hX ? null : XX.gpuClassWebGlArm(iX);
        XX.storeGpuClassVerdict(null !== PX && void 0 !== PX && PX);
        const GX = XX.webGlDefaultFamily(cX);
        if (XX.storeWebGlDefaultFamilyVerdict(GX), fX && XX.oldIntelDriver(iX)) return AX("old_intel_driver", cX);
        if ("default" === CX && hX && XX.intelGen9OnWebGl()) return AX("intel_gen9", cX);
        if ("default" === CX && null !== PX && XX.gpuClassOnWebGl(PX)) return AX("gpu_class_webgl", cX);
        if ("default" === CX && GX) return AX("gpu_wasm_arm", cX);
        return AX(LX ? "compatibility_mode" : "none", cX)
      }(XX);
      if (gX(RX.reason)) return {
        backend: "webgpu",
        ...RX
      };
      const CX = "webgl1" === XX.override(),
        fX = "not_requested" === RX.reason && ("override" === RX.source || "claim" === RX.source),
        aX = !CX && !fX && XX.webgl1First();
      if (!CX && !aX && XX.webgl2()) return {
        backend: "webgl",
        ...RX
      };
      const AX = XX.webgl1();
      return 0 === AX.length ? {
        backend: "webgl1",
        ...RX
      } : aX && XX.webgl2() ? {
        backend: "webgl",
        ...RX
      } : {
        missing: AX
      }
    }

    function tX(XX, RX) {
      let {
        source: CX,
        asked: fX
      } = RX;
      return fX || "default" === CX ? (0, pX.j)(fX, XX.defaultCompatibility) : void 0
    }

    function rX(XX) {
      const RX = XX.override(),
        CX = XX.webGpuSetting(),
        fX = null === RX && !0 !== CX && XX.VG(),
        aX = null !== RX || null !== CX || fX ? null : XX.claimed(),
        nX = null !== RX ? "override" : !0 === CX ? "setting" : fX ? "pack" : !1 === CX ? "setting" : null !== aX ? "claim" : "default",
        AX = function(XX) {
          return "override" === XX || "setting" === XX
        }(nX);
      if ("webgl" === RX || "webgl1" === RX || "webgl" === aX || "setting" === nX && !1 === CX) return {
        source: nX,
        asked: AX,
        refused: "not_requested"
      };
      if (!XX.gpu) return {
        source: nX,
        asked: AX,
        refused: "no_webgpu_api"
      };
      const oX = "default" === nX && XX.heldBack();
      if (oX && !XX.windows()) return {
        source: nX,
        asked: AX,
        refused: "webgl_holdback"
      };
      const iX = AX ? null : XX.offAfterLoss("pack" === nX) ? "off_after_loss" : XX.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== iX ? {
        source: nX,
        asked: AX,
        refused: oX ? "webgl_holdback" : iX
      } : {
        source: nX,
        asked: AX,
        heldBack: oX,
        gpu: XX.gpu
      }
    }

    function XR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...wX(),
          override: () => HX(!1)
        },
        RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hX.isWebKit,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vX;
      try {
        if (!RX()) return !1;
        const fX = rX(XX);
        if (!("gpu" in fX) || fX.heldBack) return !1;
        const aX = "default" === fX.source ? DX(CX(), "apple", PX.siteUsed) : null;
        return null === aX || !XX.gpuClassOnWebGl(aX)
      } catch (fX) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", fX), !1
      }
    }
    let RR = !1;
    async function CR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wX();
      if (null === XX) return null;
      const CX = await EX(RX);
      return RR = !("missing" in CX) && "webgpu" === CX.backend && "claim" === CX.source, "missing" in CX ? CX : {
        ...CX,
        load: XX[CX.backend]
      }
    }
    async function fR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wX().gpu,
        fX = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== XX.backend) return !1;
      const aX = dR(XX, RX, "indirectDraws", "off", "on");
      if (null !== aX) return aX;
      if (null !== XX.adapter && (0, bX.q)(XX.adapter, fX)) return !0;
      if (null === CX) return !1;
      try {
        var nX;
        const XX = await (0, WX.j)(CX.requestAdapter({
          powerPreference: "low-power"
        }).then((async XX => (null !== XX && await (0, jX.f)(XX), XX))), SR, `the low-power requestAdapter didn't settle in ${SR/1e3} s`);
        return (0, bX.q)(null !== (nX = null === XX || void 0 === XX ? void 0 : XX.info) && void 0 !== nX ? nX : {}, fX)
      } catch (AX) {
        return AX instanceof WX.f
      }
    }

    function aR(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, hX.pageOperatingSystem)();
      if ("webgpu" !== XX.backend) return !1;
      const aX = dR(XX, RX, "terrainFetch", "texture", "storage");
      return null !== aX ? aX : null !== XX.adapter && ((0, bX.j)(XX.adapter, CX) || (0, bX.i)(XX.adapter, fX))
    }

    function nR(XX, RX) {
      if ("webgpu" !== XX.backend) return !1;
      const CX = dR(XX, RX, "skyOrder", "early", "last");
      return null !== CX ? CX : null !== XX.adapter && (0, nX.c)(XX.adapter.vendor, XX.adapter.architecture) === KX
    }

    function AR(XX, RX) {
      if ("webgpu" !== XX.backend) return !1;
      const CX = dR(XX, RX, "uploadCopies", "off", "on");
      return null !== CX ? CX : null !== XX.adapter && "powervr_rogue" === (0, nX.c)(XX.adapter.vendor, XX.adapter.architecture)
    }

    function oR(XX, RX, CX) {
      if ("webgpu" !== XX.backend) return !1;
      const fX = dR(XX, RX, "sceneDepth", "off", "on");
      return null !== fX ? fX : null !== XX.adapter && (0, bX.n)(XX.adapter, CX)
    }

    function iR(XX, RX) {
      return "webgl" === XX.backend ? dR(XX, RX, "instancedTerrain", "1", "0") : null
    }

    function LR(XX, RX) {
      return "webgpu" !== XX.backend || RX && (null === XX.adapter || !(0, eX.H)(XX.adapter))
    }

    function cR(XX, RX, CX, fX) {
      const aX = new URLSearchParams(RX).get(CX),
        nX = null !== aX && void 0 !== aX ? aX : null === XX ? null : (0, iX.f)(CX);
      return null !== nX && fX(nX) ? (RR ||= null === aX && "webgpu" === (null === XX || void 0 === XX ? void 0 : XX.backend), nX) : null
    }

    function dR(XX, RX, CX, fX, aX) {
      const nX = cR(XX, RX, CX, (XX => XX === fX || XX === aX));
      return null === nX ? null : nX === fX
    }

    function hR(XX) {
      return null !== XX && "missing" in XX
    }

    function PR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !eR(),
        CX = arguments.length > 2 ? arguments[2] : void 0;
      return RX ? function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AX.d,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const fX = "start_failed" === XX || "pipeline_failed" === XX,
            aX = (0, VX.k)(XX, CX),
            nX = RX.turnOffWebGpuAfterDeviceLoss(fX ? "visible" : (0, eX.i)((0, GX.j)()), fX, aX);
          return RR && (0, iX.o)("webgpuLoss"), RX.isWebGpuOffAfterLoss() && "webgpu" === OX(NX.k.getItem(cX.i)) && NX.k.removeItem(cX.i), (0, oX.r)("webgpuloss") && (0, LX.e)((RX => {
            var CX;
            RX.noteWebGpuLoss("wasm", nX ? XX : `${XX}, which storage didn't keep`, null !== (CX = aX.message) && void 0 !== CX ? CX : null)
          })), nX
        } catch {
          return !1
        }
      }(XX, AX.d, CX) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const GR = "framePacing";

    function NR(XX, RX) {
      const CX = cR("webgpu" === (null === RX || void 0 === RX ? void 0 : RX.backend) ? RX : null, XX, GR, (XX => /^\d{1,9}$/.test(XX)));
      return null === CX ? void 0 : Number(CX)
    }

    function eR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === OX(new URLSearchParams(XX).get(cX.e))
      } catch {
        return !1
      }
    }

    function bR(XX) {
      return !!QR(XX) || XX instanceof Error && !(XX instanceof WebAssembly.RuntimeError) && XX.message.startsWith(`${SX.o.RenderSurfaceUnusable}:`)
    }

    function QR(XX) {
      const {
        name: RX,
        message: CX
      } = null !== XX && void 0 !== XX ? XX : {};
      return "InvalidStateError" === RX && "string" === typeof CX && CX.startsWith("GPUDevice.")
    }

    function TR(XX) {
      const RX = XX;
      return "function" === typeof RX.sfX && "function" === typeof RX.OfX ? RX : null
    }

    function uR(XX) {
      return "function" === typeof XX.Pb ? XX : null
    }
    const jR = "openRenderer";
    const SR = 5e3,
      zR = 15e3;

    function WR(XX, RX, CX, fX, aX, nX) {
      return (0, WX.j)(function(XX, RX, CX, fX, aX, nX) {
        const AX = (0, ZX.f)(XX, RX, (() => XX.Pb(CX, fX, aX, nX.indirectHangs, nX.storagePullBreaks, nX.splitPassBreaks, nX.earlySky, nX.instancedTerrain, nX.cellLight, nX.framesAhead, nX.webGpuRestores, nX.bufferCopiesCrash))),
          {
            firstVertex: oX
          } = nX;
        return void 0 === oX ? AX : AX.then((XX => ((0, JX.b)(CX, oX), XX)))
      }(XX, RX, CX, fX, aX, nX), zR, `${SX.o.RenderSurfaceUnusable}: the renderer didn't open in ${zR/1e3} s`, JR)
    }
    async function ZR(XX, RX, CX, fX, aX, nX) {
      if ("function" !== typeof XX.vfX) throw new Error("this core has no set_renderer");
      const AX = await WR(RX, jR, CX, aX, fX, nX);
      try {
        XX.vfX(AX)
      } catch (oX) {
        throw JR(AX), oX
      }
    }

    function JR(XX) {
      try {
        XX.free()
      } catch {}
    }
  },
  42851: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    const fX = {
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
  42750: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => GX,
      f: () => NX,
      h: () => hX,
      k: () => dX
    });
    const fX = 2e3,
      aX = "unavailable";
    let nX = () => Promise.resolve().then((() => CX(1965))),
      AX = null,
      oX = null,
      iX = LX();

    function LX() {
      let XX = () => {};
      return {
        promise: new Promise((RX => {
          XX = () => {
            RX(null)
          }
        })),
        resolve: XX
      }
    }

    function cX() {
      if (null === AX) {
        const XX = nX();
        AX = XX, XX.then((RX => {
          AX === XX && (oX = RX)
        }), (() => {
          AX === XX && (AX = null)
        }))
      }
      return AX
    }

    function dX() {
      cX().catch((() => {}))
    }

    function hX() {
      iX.resolve()
    }

    function PX(XX, RX, CX, fX) {
      if (null === XX) return {
        errorKind: RX,
        fingerprint: aX,
        dedupe: `${RX}|${fX}`
      };
      const {
        fingerprint: nX
      } = XX.clientErrorKey(RX, CX, fX);
      return {
        errorKind: RX,
        fingerprint: nX,
        dedupe: nX
      }
    }

    function GX(XX, RX, CX, fX) {
      return null === oX ? fX ? (dX(), PX(null, XX, RX, CX)) : null : PX(oX, XX, RX, CX)
    }
    async function NX(XX, RX, CX) {
      let aX;
      const nX = new Promise((XX => {
        aX = setTimeout((() => {
          XX(null)
        }), fX)
      }));
      try {
        return PX(await Promise.race([cX(), nX, iX.promise]), XX, RX, CX)
      } catch {
        return PX(null, XX, RX, CX)
      } finally {
        clearTimeout(aX)
      }
    }
  },
  42742: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      BUILT_IN_ANIMATIONS_SITE: () => XR,
      CAMERA_DIRECTOR_SITE: () => AR,
      CORE_ERRORS_SITE: () => DX,
      EVENT_OVERFLOW_SITE: () => rX,
      FIRST_VIEW_SITE: () => fR,
      GraphicsLostError: () => fC,
      JOIN_SITE: () => wX,
      LEAVE_SITE: () => HX,
      MAIN_THREAD_SITE: () => aR,
      MODEL_FEED_SITE: () => sX,
      MODEL_POOL_SITE: () => OX,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => LR,
      NON_FATAL_REPORTS_PER_SESSION: () => pR,
      PREVIEW_ANIMATIONS_SITE: () => tX,
      RENDER_RELOAD_SITE: () => EX,
      REQUEST_DEVICE_SITE: () => nR,
      TEXTURE_NAMES_SITE: () => gX,
      TEXTURE_PACK_FEED_SITE: () => RR,
      TEXTURE_PACK_SWAP_SITE: () => CR,
      TurnstilePageError: () => GC,
      WASM_LOAD_SITE: () => IX,
      countRenderLost: () => EC,
      crashError: () => xR,
      crashReportsSettled: () => IR,
      deviceLossFields: () => gR,
      deviceLossWords: () => HC,
      flushCrashReports: () => YR,
      joinFailureCode: () => NC,
      loadRecoveryCode: () => iC,
      lokiTransport: () => hR,
      modelFailureCode: () => SC,
      readTrap: () => rR,
      renderLoss: () => gC,
      renderReloadMessage: () => sC,
      reportCameraDirectorFault: () => YC,
      reportCoreErrors: () => sR,
      reportCrash: () => yR,
      reportDataLoadFailure: () => ff,
      reportDisconnect: () => uC,
      reportDroppedRequiredLimits: () => cC,
      reportEventOverflow: () => VC,
      reportFirstViewNoTerrain: () => mC,
      reportFirstViewUnshown: () => vC,
      reportLightFault: () => FC,
      reportLoadRecovery: () => LC,
      reportLoadReload: () => hC,
      reportMainStall: () => KC,
      reportMemoryShed: () => yC,
      reportModelFailure: () => zC,
      reportModelPoolFailure: () => WC,
      reportModelsModuleRetry: () => ZC,
      reportNoBackendRetry: () => AC,
      reportPageJoinFailure: () => bC,
      reportReconnectGaveUp: () => jC,
      reportRenderRecovery: () => KR,
      reportRenderReload: () => Xf,
      reportReplayFault: () => lC,
      reportStaleBuildReload: () => nf,
      reportStoppedCore: () => RC,
      reportTerrainTextureFailure: () => Rf,
      reportTexturePackFeedLoadFailure: () => pC,
      reportTexturePackKeptOut: () => BC,
      reportUnstreamedCoreLoad: () => PC,
      reportUnusedSeat: () => TC,
      reportWorkerLost: () => MC,
      reportWorkerStartTimeout: () => qC,
      reportWorldgenGaveUp: () => xC,
      reportWorldgenLoadFailure: () => JC,
      reportWorldgenWorkerLost: () => UC,
      resetCrashReports: () => wR,
      setCrashAdPreload: () => jR,
      setCrashBackend: () => uR,
      setCrashScreen: () => bR,
      setCrashTransport: () => NR,
      showCrash: () => XC,
      showJoinFailure: () => eC,
      showUnsupported: () => aC,
      unknownSkyWords: () => HR,
      unsupportedCrashScreen: () => nC,
      warmCrashCounts: () => mR
    });
    var fX = CX(1157),
      aX = CX(1466),
      nX = CX(197),
      AX = CX(1459),
      oX = CX(1406),
      iX = CX(289),
      LX = CX(1973),
      cX = CX(4961),
      dX = CX(42750),
      hX = CX(5536),
      PX = CX(42759),
      GX = CX(35342),
      NX = CX(2536),
      eX = CX(35335),
      bX = CX(5071),
      QX = CX(148),
      TX = CX(139),
      uX = CX(2545),
      jX = CX(38010),
      SX = CX(1837),
      zX = CX(42766),
      WX = CX(42777),
      ZX = CX(42566),
      JX = CX(42793),
      pX = CX(42800),
      BX = CX(38001),
      VX = CX(2471),
      MX = CX(2480),
      UX = CX(42824),
      FX = CX(42784),
      xX = CX(42842),
      yX = CX(38303),
      kX = CX(710),
      mX = CX(4450),
      vX = CX(37550),
      KX = CX(42700),
      qX = CX(37566),
      lX = CX(42857);
    const YX = "[bloxd-wasm-client]",
      DX = "coreErrors",
      IX = "wasmLoad",
      wX = "join",
      HX = "leave",
      sX = "modelFeed",
      OX = "modelWorkerPool",
      gX = "textureNames",
      EX = "renderReload",
      tX = "previewAnimations",
      rX = "eventOverflow",
      XR = "builtInAnimations",
      RR = "texturePackFeed",
      CR = "texturePackSwap",
      fR = "firstView",
      aR = "mainThread",
      nR = "requestDevice",
      AR = "cameraDirector",
      oR = 300,
      iR = 64,
      LR = 8;
    let cR = 0;
    const dR = new Set,
      hR = (XX, RX) => {
        const CX = SR[XX.kind],
          fX = {
            backend: QR,
            adPreload: TR
          };
        if (null === CX) return void PR(XX, RX, fX, null);
        const aX = (0, dX.d)(CX, XX.message, XX.code, XX.fatal);
        null === aX ? lR("Loki", (async () => {
          PR(XX, RX, fX, await (0, dX.f)(CX, XX.message, XX.code))
        })) : PR(XX, RX, fX, aX)
      };

    function PR(XX, RX, CX, fX) {
      let {
        backend: aX,
        adPreload: nX
      } = CX;
      const {
        kind: AX,
        code: iX,
        site: cX,
        fatal: dX,
        details: hX
      } = XX;
      if (!dX)
        if (null === fX || (0, LX.c)(fX.errorKind) || dR.has(fX.dedupe)) {
          if (cR >= LR) return;
          cR++
        } else dR.add(fX.dedupe);
      const PX = {
        ...hX,
        kind: AX,
        code: iX,
        site: cX,
        fatal: String(dX),
        backend: aX
      };
      nX && (PX.adPreload = "true"), null !== fX && (PX.errorKind = fX.errorKind, PX.fingerprint = fX.fingerprint), RX instanceof Error && "string" === typeof RX.stack && (PX.causeStack = RX.stack.slice(0, 2e3)), (0, oX.KN)(xR(XX, RX), PX)
    }
    let GR = hR;

    function NR(XX) {
      const RX = GR;
      return GR = XX, RX
    }
    let eR = () => {};

    function bR(XX) {
      const RX = eR;
      return eR = XX, RX
    }
    let QR = "unpicked",
      TR = !1;

    function uR(XX) {
      QR = XX
    }

    function jR(XX) {
      TR = XX
    }
    const SR = {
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
      zR = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      WR = new Set(["unstreamedLoad"]),
      ZR = new Set(["linkCensus", "linksReadAfterView"]);
    let JR = !1;
    const pR = 20,
      BR = new Map;
    let VR = 0,
      MR = 0;
    const UR = new Set,
      FR = new Set;

    function xR(XX, RX) {
      const CX = Object.assign(new Error(`${XX.code}: ${XX.message}`), {
        name: "WasmClientCrash",
        cause: null !== RX && void 0 !== RX ? RX : void 0
      });
      return RX instanceof Error && RX.stack && (CX.stack = RX.stack), CX
    }

    function yR(XX) {
      var RX, fX;
      const {
        kind: aX,
        code: nX,
        site: AX,
        fatal: oX,
        message: iX,
        error: LX
      } = XX, cX = !1 !== XX.toTransport && !WR.has(aX), dX = !oX && cX && !ZR.has(aX), hX = {
        kind: aX,
        code: nX,
        site: AX,
        fatal: oX,
        message: iX,
        details: null !== (RX = XX.details) && void 0 !== RX ? RX : {}
      }, PX = `${nX}@${AX}${void 0===XX.instance?"":`#${XX.instance}`}${oX?"!":""}`, GX = (null !== (fX = BR.get(PX)) && void 0 !== fX ? fX : 0) + 1;
      if (BR.set(PX, GX), void 0 !== XX.countAs && 1 === GX && vR(XX.countAs), GX > 1 ? 0 === (GX & GX - 1) && qR((() => {
          console.warn(`${YX} ${nX} at ${AX} reported ${GX} times`)
        })) : dX && VR >= pR ? qR((() => {
          console.warn(`${YX} ${aX} ${nX} at ${AX}: ${iX} (not sent: the session's ${pR} went)`, hX.details, null !== LX && void 0 !== LX ? LX : "")
        })) : (dX && VR++, function(XX, RX, fX, aX) {
          var nX, AX;
          const {
            kind: oX,
            code: iX,
            site: LX,
            fatal: cX,
            message: dX,
            details: hX
          } = XX;
          qR((() => {
            (cX ? console.error : console.warn)(`${YX} ${oX} ${iX} at ${LX}: ${dX}`, hX, null !== RX && void 0 !== RX ? RX : "")
          }));
          const PX = zR[oX],
            GX = null !== (nX = null !== (AX = SR[oX]) && void 0 !== AX ? AX : PX) && void 0 !== nX ? nX : null;
          aX || null === GX || kR((async () => {
            const {
              reportCappedWasmFailure: RX,
              reportUncappedWasmFailure: fX,
              reportWasmFailure: aX
            } = await CX.e(218).then((() => CX(35327))), nX = ZR.has(oX) ? fX : void 0 === PX ? aX : RX, AX = function(XX) {
              let {
                kind: RX,
                site: CX,
                fatal: fX,
                details: aX
              } = XX;
              if ("crash" !== RX) return;
              return {
                ...aX,
                site: CX,
                fatal: String(fX)
              }
            }(XX);
            void 0 === AX ? nX(GX, dX, iX) : nX(GX, dX, iX, AX)
          }));
          fX && qR((() => {
            GR(XX, RX)
          }))
        }(hX, LX, cX, void 0 !== XX.countAs)), oX) {
        var NX;
        const RX = null !== (NX = XX.screen) && void 0 !== NX ? NX : {
          text: (0, yX.g)(hX, !0),
          reload: !0,
          stillBlocked: null
        };
        qR((() => {
          eR(RX)
        }))
      }
      return hX
    }

    function kR(XX) {
      lR("counts", (async () => {
        const {
          peekVisitSessionId: RX
        } = await Promise.resolve().then((() => CX(723)));
        null !== RX() && (await XX(), JR = !0)
      }))
    }

    function mR() {
      Promise.all([Promise.resolve().then((() => CX(723))), CX.e(218).then((() => CX(35327)))]).catch((XX => {
        console.warn(`${YX} the counts' modules didn't load ahead`, XX)
      }))
    }

    function vR(XX) {
      UR.has(XX.errorKind) || (UR.add(XX.errorKind), kR((async () => {
        const {
          reportClientError: RX
        } = await Promise.resolve().then((() => CX(1961)));
        RX(XX.errorKind, XX.error, XX.code, !0, void 0, XX.fields)
      })))
    }

    function KR(XX, RX) {
      lR("render_lost", (async () => {
        const [{
          reportClientError: fX
        }, {
          CAPPED_COUNTS_VISIT_CAP: aX
        }] = await Promise.all([Promise.resolve().then((() => CX(1961))), CX.e(218).then((() => CX(35327)))]);
        fX("render_lost", RX, XX, !0, aX)
      }))
    }

    function qR(XX) {
      try {
        XX()
      } catch (RX) {
        try {
          console.warn(`${YX} could not send a report`, RX)
        } catch {}
      }
    }

    function lR(XX, RX) {
      try {
        const CX = RX().catch((RX => {
          console.warn(`${YX} could not send the report to ${XX}`, RX)
        })).finally((() => {
          FR.delete(CX)
        }));
        FR.add(CX)
      } catch (CX) {
        console.warn(`${YX} could not send the report to ${XX}`, CX)
      }
    }
    async function YR(XX) {
      let RX;
      (0, dX.h)();
      const CX = new Promise((CX => {
        RX = setTimeout(CX, XX)
      }));
      await Promise.race([DR(), CX]), clearTimeout(RX)
    }
    async function DR() {
      if (await Promise.allSettled([...FR]), JR) try {
        const {
          flushClientAnalyticsEvents: XX
        } = await Promise.resolve().then((() => CX(1645)));
        await XX()
      } catch (XX) {
        console.warn(`${YX} could not send the counts`, XX)
      }
    }
    async function IR() {
      for (; FR.size > 0;) await Promise.allSettled([...FR])
    }

    function wR() {
      BR.clear(), VR = 0, JR = !1, cR = 0, dR.clear(), MR = 0, UR.clear(), (0, PX.w)()
    }

    function HR(XX) {
      const RX = "object" === typeof XX && null !== XX ? XX.type : XX;
      return "string" !== typeof RX ? "sky not named" : `sky ${JSON.stringify(Array.from(RX).slice(0,iR).join(""))}`
    }

    function sR(XX, RX, CX, fX) {
      MR += RX;
      for (const {
          code: oX,
          detail: iX
        }
        of XX) {
        var aX, nX, AX;
        const XX = (0, hX.Zd)(oX),
          RX = (0, PX.f)(oX, iX),
          LX = RX ? "CORE-RenderLinkPending" : `CORE-${XX}`,
          cX = (0, PX.b)(oX, iX),
          dX = null === fX || void 0 === fX ? void 0 : fX(oX, iX),
          NX = void 0 !== (null === cX || void 0 === cX ? void 0 : cX.gpuDetails),
          eX = NX ? null === (aX = (0, TX.y)()) || void 0 === aX ? void 0 : aX.renderer : void 0,
          bX = NX ? ` ${(0,PX.m)()}` : "",
          QX = Array.from([eX && `gpu ${(0,GX.e)(eX)}`, dX].filter(Boolean).join("; ")).slice(0, oR).join(""),
          uX = `core error ${XX}${null!==(nX=null===cX||void 0===cX?void 0:cX.words)&&void 0!==nX?nX:""}${bX}${QX?`: ${QX}`:""}`,
          jX = {
            errorCode: String(oX),
            detail: String(iX),
            droppedBefore: String(MR),
            wasmBuild: CX.wasm,
            clientVersion: CX.client,
            ...null === cX || void 0 === cX ? void 0 : cX.gpuDetails,
            ...gR(oX, iX)
          };
        null !== cX && (0, PX.s)(cX) ? qR((() => {
          console.warn(`${YX} coreError ${LX}: ${uX} (not sent: the session's render warnings of its kind went)`, jX)
        })) : OR(oX) ? qR((() => {
          console.warn(`${YX} coreError ${LX}: ${uX} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, jX)
        })) : yR({
          kind: RX ? "recovered" : tR(oX, iX),
          code: LX,
          site: DX,
          fatal: !1,
          message: uX,
          details: jX,
          instance: null !== (AX = null === cX || void 0 === cX ? void 0 : cX.instance) && void 0 !== AX ? AX : ER(oX, iX)
        })
      }
    }

    function OR(XX) {
      if (XX !== hX.L.AudioUnknownSound && XX !== hX.L.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: RX,
        lobbyName: CX
      } = (0, AX.b)();
      return null !== RX && (!!(0, fX.j)(RX) || XX === hX.L.AudioUnknownSound && (0, aX.e)(RX, CX))
    }

    function gR(XX, RX) {
      if (XX !== hX.L.RenderDeviceLost) return;
      const CX = RX >>> hX.U.LINKS_IN_FLIGHT_SHIFT & hX.U.LINKS_IN_FLIGHT_MAX,
        fX = RX >>> hX.U.OLDEST_LINK_SHIFT & hX.U.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(CX),
        oldestLinkMs: String(fX * hX.U.OLDEST_LINK_UNIT_MS)
      }
    }

    function ER(XX, RX) {
      return XX === hX.L.RenderDeviceLost && 0 !== (RX & hX.U.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function tR(XX, RX) {
      return XX === hX.L.JobsHeapGaveUp ? "meshHeap" : (0, PX.j)(XX, RX) ? "linksReadAfterView" : (0, PX.c)(XX, RX) ? "linkCensus" : "coreError"
    }

    function rR(XX) {
      return (0, vX.k)(XX instanceof KX.b ? XX.trap : XX, VX.E, VX.cb)
    }

    function XC(XX, RX, CX) {
      return CC(XX, RX, CX, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function RC(XX, RX, CX) {
      return CC(XX, RX, CX, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function CC(XX, RX, CX, fX, aX) {
      let {
        memoryDetails: nX = {},
        memoryStep: AX
      } = fX;
      const {
        code: oX,
        details: iX,
        message: LX
      } = (0, zX.O)(XX, RX), cX = [];
      Object.assign(iX, (0, qX.h)(XX.error)), null !== CX && (iX.trapKind = CX.kind, null !== CX.panic && (iX.panic = (0, vX.g)(CX.panic)), CX.refusedBytes > 0 && (iX.refusedAllocation = String(CX.refusedBytes)), cX.push((0, vX.m)(CX.kind, CX.refusedBytes))), void 0 !== AX && cX.push(`memory=${AX}`);
      const dX = XX.error instanceof fC;
      return dX && (0, kX.E)(), yR({
        kind: "crash",
        code: oX,
        site: XX.site,
        fatal: aX,
        message: [...cX, LX].join("; "),
        details: {
          ...iX,
          ...nX,
          ...void 0 === AX ? {} : {
            memoryStep: AX
          }
        },
        error: XX.error,
        screen: dX ? nC("graphicsLost") : void 0
      })
    }
    class fC extends Error {}

    function aC(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== XX && (0, kX.E)(), yR({
        kind: "unsupported",
        code: RX,
        site: IX,
        fatal: !0,
        message: CX,
        details: {
          ...fX,
          cause: XX,
          status: RX
        },
        screen: nC(XX)
      })
    }

    function nC(XX) {
      const RX = (0, nX.t)(QX.siteUsed),
        CX = (0, yX.w)(XX, RX),
        fX = "noContext" === XX || "graphicsLost" === XX ? (0, yX.q)(XX, RX) : null;
      return {
        text: CX,
        reload: "general:tryAgain" === CX.confirm,
        stillBlocked: fX
      }
    }

    function AC(XX, RX, CX) {
      return yR({
        kind: "recovered",
        code: "reprobed" === XX ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: IX,
        fatal: !1,
        message: CX,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: RX,
          step: XX
        }
      })
    }
    const oC = 9;

    function iC(XX) {
      const RX = "recovered" === XX.outcome ? "recovered" : "gave_up",
        CX = "load" === XX.step ? `wasm_load_${RX}${XX.oom?"_oom":""}` : `no_context_${RX}`;
      return "recovered" === XX.outcome ? `${CX}_t${Math.min(XX.tries,oC)}` : "load" === XX.step ? `${CX}_${XX.stage}` : CX
    }

    function LC(XX) {
      const {
        step: RX,
        outcome: CX,
        tries: fX,
        detail: aX,
        details: nX = {}
      } = XX, AX = "load" === XX.step ? {
        stage: XX.stage,
        ...XX.oom ? {
          oom: "true"
        } : {}
      } : {};
      return yR({
        kind: "recovered",
        code: iC(XX),
        site: IX,
        fatal: !1,
        message: aX,
        details: {
          ...nX,
          step: RX,
          outcome: CX,
          tries: String(fX),
          ...AX
        }
      })
    }

    function cC(XX) {
      return yR({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: nR,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: XX.join(",")
        }
      })
    }
    const dC = "reload=wasm";

    function hC(XX, RX, CX) {
      return yR({
        kind: "unsupported",
        code: RX,
        site: IX,
        fatal: !1,
        message: [dC, CX].join("; "),
        details: {
          cause: XX,
          status: RX,
          fallback: "wasmReload"
        }
      })
    }

    function PC() {
      const {
        code: XX,
        message: RX
      } = mX.c;
      return yR({
        kind: "unstreamedLoad",
        code: XX,
        site: IX,
        fatal: !1,
        message: RX
      })
    }
    class GC extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function NC(XX) {
      return XX instanceof JX.n ? 0 === XX.code ? "JOIN-matchmake" : `JOIN-${XX.code}` : XX instanceof JX.e ? 0 === XX.code ? `JOIN-${XX.stage}` : `JOIN-${XX.stage}-${XX.code}` : XX instanceof ZX.c ? "JOIN-gameCode" : XX instanceof GC ? "JOIN-turnstilePage" : XX instanceof JX.u ? "JOIN-trafficCheck" : XX instanceof jX.g ? "JOIN-timeout" : "JOIN-network"
    }

    function eC(XX, RX) {
      const CX = (0, qX.m)(XX),
        fX = {
          wasmBuild: RX.wasm,
          clientVersion: RX.client
        },
        aX = XX instanceof GC ? {
          text: (0, yX.r)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        nX = (0, pX.c)(XX),
        AX = "expected" !== nX;
      return yR({
        kind: "join",
        code: NC(XX),
        site: wX,
        fatal: !0,
        message: CX,
        details: fX,
        error: XX,
        screen: aX,
        toTransport: AX,
        instance: nX
      })
    }

    function bC(XX, RX, CX) {
      var fX;
      const aX = (0, pX.c)(XX),
        nX = {
          cause: (XX instanceof JX.e || XX instanceof JX.n) && null !== (fX = XX.serverText) && void 0 !== fX ? fX : "",
          sinceJoinStart: (0, uX.c)(CX.sinceJoinStartMs),
          game: CX.game,
          ...(0, uX.k)(),
          wasmBuild: RX.wasm,
          clientVersion: RX.client
        };
      return yR({
        kind: "pageJoin",
        code: NC(XX),
        site: wX,
        fatal: !1,
        message: (0, qX.m)(XX),
        details: nX,
        error: XX,
        toTransport: "unrecognised" === aX,
        instance: aX
      })
    }
    const QC = {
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

    function TC(XX, RX) {
      let {
        unused: CX,
        answered: fX,
        vU: aX
      } = XX;
      const {
        code: nX,
        message: AX
      } = QC[CX], oX = {
        unused: CX,
        answered: String(fX),
        vU: String(aX),
        wasmBuild: RX.wasm,
        clientVersion: RX.client
      };
      return yR({
        kind: "seat",
        code: nX,
        site: wX,
        fatal: !1,
        message: AX,
        details: oX
      })
    }

    function uC(XX, RX, CX) {
      var fX;
      let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (fX = XX.name) && void 0 !== fX ? fX : String(XX.code);
      const nX = {
          closeCode: String(XX.code),
          recognised: String(null !== XX.name),
          closeReason: CX.closeReason,
          sinceJoined: (0, uX.c)(CX.sinceJoinedMs),
          game: CX.game,
          ...(0, uX.k)(),
          wasmBuild: RX.wasm,
          clientVersion: RX.client
        },
        AX = null === XX.name && !(0, uX.e)(XX.code);
      return yR({
        kind: "disconnect",
        code: aX,
        site: HX,
        fatal: !1,
        message: "Left room",
        details: nX,
        toTransport: AX
      })
    }

    function jC(XX, RX) {
      const CX = {
        ...(0, NX.r)(XX),
        wasmBuild: RX.wasm,
        clientVersion: RX.client
      };
      return yR({
        kind: "disconnect",
        code: `reconnect-${XX.reason}`,
        site: wX,
        fatal: !1,
        message: "Reconnect failed",
        details: CX
      })
    }

    function SC(XX) {
      return XX.error instanceof MX.e ? `MODEL-${XX.error.status}` : XX.error instanceof UX.m ? "MODEL-ring" : "MODEL-network"
    }

    function zC(XX, RX) {
      const CX = SC(XX),
        fX = `model file ${XX.file} ${XX.startup?"(startup) ":""}could not load`,
        aX = {
          file: String(XX.file),
          url: XX.url,
          wasmBuild: RX.wasm,
          clientVersion: RX.client
        };
      return yR({
        kind: XX.startup ? "model" : "modelLate",
        code: CX,
        site: sX,
        fatal: XX.startup,
        message: fX,
        details: aX,
        error: XX.error
      })
    }

    function WC(XX, RX) {
      const CX = {
        wasmBuild: RX.wasm,
        clientVersion: RX.client
      };
      return yR({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: OX,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: CX,
        error: XX
      })
    }

    function ZC(XX, RX, CX) {
      const fX = {
        delayMs: String(RX),
        wasmBuild: CX.wasm,
        clientVersion: CX.client
      };
      XX instanceof MX.e && (fX.status = String(XX.status));
      return yR({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: OX,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: fX,
        error: XX
      })
    }

    function JC(XX, RX) {
      const CX = {
        wasmBuild: RX.wasm,
        clientVersion: RX.client
      };
      return yR({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: zX.H,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: CX,
        error: XX
      })
    }

    function pC(XX, RX) {
      const CX = {
        wasmBuild: RX.wasm,
        clientVersion: RX.client
      };
      return yR({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: RR,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: CX,
        error: XX
      })
    }

    function BC(XX, RX, CX, fX) {
      const aX = {
        wasmBuild: fX.wasm,
        clientVersion: fX.client
      };
      return yR({
        kind: "texturePackKeptOut",
        code: (0, cX.g)("wasm", XX, RX),
        site: CR,
        fatal: !1,
        message: RX.detail,
        details: aX,
        error: CX
      })
    }

    function VC(XX, RX) {
      const {
        frames: CX,
        acks: fX,
        mask: aX,
        outcome: nX
      } = XX, AX = {
        frames: String(CX),
        acks: String(fX),
        mask: String(aX),
        outcome: null !== nX && void 0 !== nX ? nX : "resynced",
        wasmBuild: RX.wasm,
        clientVersion: RX.client
      };
      return yR({
        kind: "recovered",
        code: "rejoined" === nX ? "CORE-eventOverflowRejoin" : "failed" === nX ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: rX,
        fatal: !1,
        message: `the event buffer refused records in ${CX} frames`,
        details: AX
      })
    }

    function MC(XX, RX, CX) {
      return yR({
        kind: "recovered",
        code: "CORE-workerLost",
        site: XX,
        fatal: !1,
        message: `a ${XX} worker was lost`,
        details: {
          reason: RX,
          wasmBuild: CX.wasm,
          clientVersion: CX.client
        }
      })
    }

    function UC(XX, RX, CX, fX) {
      const aX = {
          reason: XX,
          pageBuild: fX.build,
          pageAgeMin: String(Math.floor(fX.ageMs / 6e4)),
          wasmBuild: CX.wasm,
          clientVersion: CX.client
        },
        nX = RX ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return yR({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: zX.H,
        fatal: !1,
        message: nX,
        details: aX
      })
    }

    function FC(XX, RX, CX) {
      const fX = {
        wasmBuild: CX.wasm,
        clientVersion: CX.client
      };
      return yR({
        kind: "recovered",
        code: XX,
        site: zX.t,
        fatal: !1,
        message: RX,
        details: fX
      })
    }

    function xC(XX, RX) {
      const CX = {
        lastReason: XX,
        wasmBuild: RX.wasm,
        clientVersion: RX.client
      };
      return yR({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: zX.H,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: CX
      })
    }

    function yC(XX, RX, CX) {
      return yR({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: zX.q,
        fatal: !1,
        message: `${(0,BX.t)(XX)}: the session shed load`,
        details: {
          cause: XX,
          ...RX,
          wasmBuild: CX.wasm,
          clientVersion: CX.client
        }
      })
    }

    function kC(XX, RX, CX, fX) {
      var aX, nX;
      return {
        game: XX,
        cause: RX,
        census: null === CX ? "none" : JSON.stringify(CX),
        gpu: null !== (aX = null === (nX = (0, TX.y)()) || void 0 === nX ? void 0 : nX.renderer) && void 0 !== aX ? aX : "",
        browser: (0, PX.m)(),
        wasmBuild: fX.wasm,
        clientVersion: fX.client
      }
    }

    function mC(XX, RX, CX, fX) {
      const aX = (0, PX.q)(),
        nX = {
          ...kC(XX, RX, CX, fX),
          renderWarned: String(aX)
        },
        AX = `first view drew no whole terrain in ${FX.f/1e3} s, ${RX}${aX?", render warned":""}`;
      return yR({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: fR,
        fatal: !1,
        message: AX,
        details: nX
      })
    }

    function vC(XX, RX, CX, fX, aX) {
      const nX = {
          ...kC(XX, CX.cause, fX, aX),
          waitedMs: String(Math.round(RX.waitedMs)),
          visibleMs: String(Math.round(RX.visibleMs)),
          drawnMs: String(Math.round(RX.drawnMs)),
          frames: String(RX.frames),
          renderPending: String(CX.renderPending),
          viewWait: null === CX.wait ? "none" : CX.wait.slice(0, 6).join(",")
        },
        AX = (0, WX.l)(RX, CX);
      return yR({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: fR,
        fatal: !1,
        message: AX,
        details: nX
      })
    }

    function KC(XX, RX, CX, fX, aX) {
      const nX = (0, eX.e)(),
        AX = (0, eX.b)(XX, RX, CX, fX, nX),
        oX = {
          gpuModel: nX,
          wasmBuild: aX.wasm,
          clientVersion: aX.client
        };
      return yR({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: aR,
        fatal: !1,
        message: AX,
        details: oX
      })
    }

    function qC(XX, RX, CX) {
      return yR({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: XX,
        fatal: !1,
        message: `a ${XX} worker did not start`,
        details: {
          waitedMs: String(Math.round(RX)),
          wasmBuild: CX.wasm,
          clientVersion: CX.client
        }
      })
    }

    function lC(XX, RX, CX) {
      return yR({
        kind: "recovered",
        code: "CORE-replayFault",
        site: XX,
        fatal: !1,
        message: `the replay's ${XX} failed`,
        details: {
          wasmBuild: CX.wasm,
          clientVersion: CX.client
        },
        error: RX
      })
    }

    function YC(XX, RX) {
      const CX = {
          wasmBuild: RX.wasm,
          clientVersion: RX.client
        },
        fX = XX instanceof Error ? XX.message : String(XX);
      return yR({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: AR,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: CX,
        instance: fX,
        error: XX
      })
    }
    const DC = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function IC(XX) {
      if (0 === XX) return "none";
      const RX = [60, 600, 3600].find((RX => XX < RX));
      return void 0 === RX ? "ge3600" : `lt${RX}`
    }

    function wC(XX, RX) {
      return null === XX ? "unbound" : (0, bX.e)(RX - XX)
    }

    function HC(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (XX & hX.U.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (XX & hX.U.LINKS_RUNNING) ? "links running" : "", `frames ${(0,GX.e)(IC(XX&hX.U.FRAMES))}`, `up ${(0,GX.e)(wC(RX,CX))}`].filter(Boolean).join(", ")
    }

    function sC(XX, RX, CX) {
      const fX = "lost" === RX && void 0 !== CX ? ` (${CX})` : "";
      return `the ${XX} ${DC[RX]}${fX}`
    }
    const OC = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function gC(XX, RX, CX, fX) {
      var aX;
      let {
        restoreLost: nX = !1,
        adapterRemembered: AX = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, oX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const iX = null === CX || void 0 === CX ? void 0 : CX.message,
        LX = "pipeline_failed" === RX ? RX : CX instanceof SX.f ? "timeout" : (0, bX.l)("frames_refused" === RX, "string" === typeof iX ? iX : ""),
        cX = null === fX.boundAtMs ? "unbound" : `up${(0,bX.c)(oX-fX.boundAtMs)}`,
        dX = null === fX.adapter ? "no adapter" : (0, bX.i)(fX.adapter),
        hX = `${!0===fX.indirectHangs?" ih":""}${!0===fX.restoresSkipped?" nr":""}${nX?" rl":""}${AX?" ar":""}`,
        PX = `${LX} ${(0,SX.g)()?"hidden":"visible"} ${cX}${hX} ${dX}`;
      if ("webgpu" !== XX || "lost" !== RX && "frames_refused" !== RX) return {
        detail: PX,
        count: void 0
      };
      return {
        detail: PX,
        count: {
          errorKind: "render_lost",
          error: new Error(PX),
          code: (0, bX.u)(LX, null !== (aX = fX.boundAtMs) && void 0 !== aX ? aX : oX, oX).code,
          fields: {
            renderBackend: lX.c.webgpu
          }
        }
      }
    }

    function EC(XX, RX, CX) {
      const {
        count: fX
      } = gC("webgpu", XX, RX, CX);
      void 0 !== fX && vR(fX)
    }
    const tC = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function rC(XX) {
      var RX;
      return null !== (RX = XX instanceof Error ? XX.reason : void 0) && void 0 !== RX ? RX : ""
    }

    function Xf(XX, RX, fX) {
      var aX, nX, AX, oX, LX;
      let {
        from: cX,
        cause: dX = "lost",
        restoreLost: hX = !1,
        adapterRemembered: NX = !1,
        error: eX,
        context: TX = OC,
        session: uX = tC
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, jX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: SX,
        count: zX
      } = gC(XX, dX, eX, TX, {
        restoreLost: hX,
        adapterRemembered: NX
      }, jX), WX = {
        reloadFrom: null !== cX && void 0 !== cX ? cX : "",
        losses: String(RX),
        cause: dX,
        detail: SX,
        vendor: null !== (aX = null === (nX = TX.adapter) || void 0 === nX ? void 0 : nX.vendor) && void 0 !== aX ? aX : "",
        architecture: null !== (AX = null === (oX = TX.adapter) || void 0 === oX ? void 0 : oX.architecture) && void 0 !== AX ? AX : "",
        indirectHangs: String(TX.indirectHangs),
        restoresSkipped: String(TX.restoresSkipped),
        restoreLost: String(hX),
        adapterRemembered: String(NX),
        lossReason: rC(eX),
        samples: String(uX.samples),
        sunShadows: String(uX.sunShadows),
        renderDistance: String(uX.renderDistance),
        gpuFamily: null !== (LX = (0, iX.b)()) && void 0 !== LX ? LX : "",
        browser: (0, PX.m)(),
        siteUsed: QX.siteUsed,
        wasmBuild: fX.wasm,
        clientVersion: fX.client
      }, ZX = "webgpu" !== XX && void 0 !== cX ? function(XX, RX, CX, fX) {
        return `: ${XX}, ${RX?"restore lost":"not restored"}, up ${(0,GX.e)(wC(CX,fX))}`
      }(cX, hX, TX.boundAtMs, jX) : "", JX = `${sC(XX,dX)}${ZX}`, pX = yR({
        kind: "recovered",
        code: "CORE-renderLost",
        site: EX,
        fatal: !1,
        message: JX,
        details: WX,
        error: eX,
        countAs: zX
      });
      return lR("ga", (async () => {
        const {
          logError: RX
        } = await Promise.resolve().then((() => CX(4035))), fX = `${bX.b["webgpu"===XX?"WebGPU":"WebGL2"]}\n Error: ${SX}`;
        RX("warning", fX), RX("error", fX)
      })), pX
    }

    function Rf(XX, RX) {
      var CX, fX;
      const aX = null === XX.name ? "TEXTURE-sources" : null === XX.url ? "TEXTURE-nourl" : XX.error instanceof xX.d ? `TEXTURE-${XX.error.status}` : "TEXTURE-network",
        nX = null === XX.name ? "terrain textures could not load" : `terrain texture ${XX.name} could not load`,
        AX = {
          texture: null !== (CX = XX.name) && void 0 !== CX ? CX : "",
          url: null !== (fX = XX.url) && void 0 !== fX ? fX : "",
          wasmBuild: RX.wasm,
          clientVersion: RX.client
        };
      return yR({
        kind: "terrainTexture",
        code: aX,
        site: zX.F,
        fatal: !1,
        message: nX,
        details: AX,
        error: XX.error
      })
    }
    const Cf = {
      previewAnimations: {
        site: tX,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: XR,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function ff(XX, RX, CX, fX) {
      const {
        site: aX,
        prefix: nX,
        name: AX
      } = Cf[XX], {
        stage: oX,
        error: iX
      } = CX;
      return yR({
        kind: XX,
        code: "decode" === oX ? null === iX ? `${nX}-decode` : `${nX}-trap` : iX instanceof MX.e ? `${nX}-${iX.status}` : `${nX}-network`,
        site: aX,
        fatal: !1,
        message: "decode" === oX ? `${AX} did not decode` : `${AX} could not load`,
        details: {
          url: RX,
          wasmBuild: fX.wasm,
          clientVersion: fX.client
        },
        error: iX
      })
    }
    const af = "staleBuild";

    function nf(XX, RX, CX) {
      const fX = {
          failedSite: XX.site,
          url: XX.url,
          from: XX.from,
          sameBuild: String(XX.from === RX),
          reloadMs: String(Math.max(0, Date.now() - XX.at)),
          wasmBuild: CX.wasm,
          clientVersion: CX.client
        },
        aX = `reloaded into a newer build after ${XX.site} failed to load: ${XX.error}`;
      return yR({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: af,
        fatal: !1,
        message: aX,
        details: fX
      })
    }
  },
  42784: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      f: () => aX,
      j: () => AX,
      k: () => iX
    });
    var fX = CX(5538);
    const aX = 3e4,
      nX = 900;

    function AX(XX, RX) {
      const CX = null === XX ? 0 : RX - XX;
      return CX <= nX ? CX : 0
    }
    class oX {
      constructor(XX) {
        this.Wd = XX, this.waitedMs = 0, this.lastMs = null
      }
      frame(XX, RX) {
        return !!RX || (this.waitedMs += AX(this.lastMs, XX), this.lastMs = XX, !(this.waitedMs < aX) && (this.Wd(), !0))
      }
    }

    function iX(XX, RX) {
      return 0 === (XX & fX.bb.ChunkRequested) ? "no_chunk_request" : 0 === (XX & fX.bb.ChunkStored) ? "chunk_not_stored" : 0 === (XX & fX.bb.MeshLanded) ? "not_meshed" : null === RX ? "no_frame_drawn" : 0 === RX.terrainParts ? "no_terrain_parts" : RX.terrainCompiling > 0 ? "terrain_compiling" : RX.terrainOpaque + RX.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42777: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      i: () => AX,
      l: () => cX
    });
    var fX = CX(202),
      aX = CX(42784);
    const nX = ["view", "startup", "skipped"];

    function AX(XX) {
      return 0 === XX.clientWidth || 0 === XX.clientHeight || 0 === XX.width || 0 === XX.height
    }

    function oX(XX) {
      if (null === XX) return "none";
      const [RX, CX, fX, aX] = XX, nX = [
        ["link", RX],
        ["terrain", CX],
        ["ii", fX],
        ["other", aX]
      ];
      let AX = "none",
        oX = 0;
      for (const [iX, LX] of nX) LX > oX && (AX = iX, oX = LX);
      return AX
    }
    class iX {
      constructor(XX) {
        this.gap = XX, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(XX, RX) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = XX, RX || this.pageShown(XX))
      }
      pageShown(XX) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = XX, this.gap.restart(XX))
      }
      animationFrame(XX, RX, CX) {
        !this.open || null === this.visibleFromMs || XX <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === RX ? this.gap.paced() : "skipped" === RX ? this.undrawn.skipped++ : "none" === RX && this.undrawn[CX ? "startup" : "view"]++)
      }
      frame(XX) {
        this.open && (this.drawnMs += (0, aX.j)(this.lastFrameMs, XX), this.lastFrameMs = XX, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(XX, RX) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const CX = null === this.visibleFromMs ? null : this.gap.words(!1, RX);
        return this.gap.stop(), {
          end: XX,
          waitedMs: Math.max(RX - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(RX - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: CX
        }
      }
    }

    function LX(XX) {
      return XX < 5e3 ? "brief" : XX < 15e3 ? "short" : XX < 6e4 ? "long" : "very_long"
    }

    function cX(XX, RX) {
      var CX, aX;
      const AX = [...null === XX.page ? [] : XX.page.split(" "), ...nX.filter((RX => XX.undrawn[RX] > 0)).map((XX => `undrawn:${XX}`)), ...RX.canvasEmpty ? ["canvas:empty"] : []],
        iX = [
          ["", `first view unshown, ${RX.cause}, ended ${XX.end}`],
          [", ", 0 === XX.visibleMs ? "visible none" : `visible ${LX(XX.visibleMs)}`],
          [", ", 0 === XX.frames ? "no frames" : `drew ${LX(XX.drawnMs)}`], ...AX.map(((XX, RX) => [0 === RX ? ", " : " ", XX])), [", ", `waited ${LX(XX.waitedMs)}`],
          [", ", RX.bound ? "bound" : "unbound"], ...RX.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", RX.startupLoaded ? "startup in" : "startup out"],
          [", ", RX.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${oX(RX.wait)}${(null!==(CX=null===(aX=RX.wait)||void 0===aX?void 0:aX[4])&&void 0!==CX?CX:0)>0?" gapped":""}`]
        ];
      let cX = "";
      for (const [nX, oX] of iX) {
        const XX = cX + nX + oX;
        if (XX.length > fX.eb) break;
        cX = XX
      }
      return cX
    }
  },
  42566: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      g: () => bX,
      h: () => NX,
      l: () => eX,
      p: () => hX,
      s: () => PX,
      t: () => cX,
      u: () => dX,
      y: () => GX
    });
    class fX extends Error {
      constructor(XX) {
        super(`the join's code did not load: ${XX instanceof Error?XX.message:String(XX)}`, {
          cause: XX
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === XX || void 0 === XX ? void 0 : XX.request
      }
    }
    let aX = null,
      nX = null,
      AX = null;
    const oX = [];
    let iX = null;

    function LX(XX, RX) {
      try {
        XX(RX)
      } catch (CX) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", CX)
      }
    }

    function cX() {
      return iX
    }

    function dX(XX) {
      oX.push(XX), null !== iX && LX(XX, iX)
    }

    function hX(XX) {
      return aX ??= Promise.all([CX.e(85), CX.e(113), CX.e(88), CX.e(177), CX.e(91), CX.e(225), CX.e(253), CX.e(112), CX.e(142), CX.e(246), CX.e(245), CX.e(307), CX.e(244), CX.e(223), CX.e(50), CX.e(224), CX.e(127), CX.e(214), CX.e(281), CX.e(143), CX.e(103), CX.e(69)]).then((() => CX(54975))).then((RX => {
        RX.loadAudio(XX), iX = RX;
        for (const XX of oX) LX(XX, RX);
        return RX
      })).catch((XX => {
        throw aX = null, XX
      })), aX
    }
    async function PX(XX, RX) {
      try {
        const CX = await hX(XX);
        await CX.loadClientGame(RX)
      } catch (CX) {
        throw new fX(CX)
      }
    }

    function GX(XX, RX) {
      nX = {
        running: XX,
        shell: RX
      }
    }

    function NX() {
      return AX
    }
    async function eX(XX) {
      const RX = nX;
      if ((null === RX || void 0 === RX ? void 0 : RX.running) !== XX) throw new Error("the core's session has ended");
      const CX = await hX(RX.shell.audio).catch((XX => {
        throw new fX(XX)
      }));
      if (null !== AX) return AX;
      if (nX !== RX || XX.isStopped) throw new Error("the core stopped while the game code loaded");
      if (AX = CX.startGameHost(XX, RX.shell), null === AX) throw new Error("the core's shared tables didn't read, so the game can't start");
      return AX
    }

    function bX() {
      null !== AX && (null !== iX ? iX.endGameHost(AX) : AX.closeGame()), AX = null, nX = null
    }
  },
  42691: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    const fX = {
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
  42793: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX,
      g: () => nX,
      h: () => AX,
      j: () => aX,
      n: () => PX,
      p: () => cX,
      s: () => iX,
      t: () => hX,
      u: () => dX,
      y: () => oX
    });
    var fX = CX(2003);
    const aX = new Uint8Array([12]),
      nX = 2e3,
      AX = 257;

    function oX(XX) {
      const RX = new Uint8Array(4);
      return new DataView(RX.buffer).setUint32(0, XX, !0), RX
    }
    class iX extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class LX extends Error {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(XX), this.stage = RX, this.code = CX, this.serverText = fX, this.socketOpened = aX, this.name = "JoinError"
      }
    }
    class cX extends Error {
      constructor(XX) {
        super(XX), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class dX extends Error {
      constructor(XX) {
        super((0, fX.i)(XX), {
          cause: XX
        }), this.name = "TrafficCheckError"
      }
    }
    class hX extends Error {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(XX, {
          cause: CX
        }), this.networkLost = RX, this.httpStatus = fX, this.name = "SeatRequestError"
      }
    }
    class PX extends Error {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(XX), this.code = RX, this.serverText = CX, this.name = "MatchmakeError"
      }
    }
  },
  42800: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => PX,
      c: () => hX,
      g: () => GX
    });
    var fX = CX(3727),
      aX = CX(2545),
      nX = CX(40664),
      AX = CX(38010),
      oX = CX(40673),
      iX = CX(42793),
      LX = CX(42808);
    const cX = "seat reservation expired.",
      dX = "early_leave";

    function hX(XX) {
      if (XX instanceof AX.g) return "expected";
      if (XX instanceof iX.t) return XX.networkLost ? "expected" : "unrecognised";
      if (XX instanceof iX.e) {
        if ("closed" === XX.stage && (0 === XX.code || (0, aX.e)(XX.code))) return "expected";
        if ("roomError" === XX.stage && (XX.serverText === cX || XX.serverText === dX)) return "expected"
      }
      return XX instanceof iX.e || XX instanceof iX.n ? null === (0, oX.d)(XX.code).name ? "unrecognised" : "known" : (0, fX.c)(XX) ? "expected" : XX instanceof iX.u || XX instanceof LX.d ? "known" : "unrecognised"
    }

    function PX(XX) {
      return XX instanceof AX.g ? "timedOut" : "expected" !== hX(XX) || (0, fX.c)(XX) || XX instanceof iX.e && 1001 === XX.code ? void 0 : "failed"
    }

    function GX(XX) {
      return XX instanceof iX.e && "attach" !== XX.stage ? (0, nX.c)(XX, "closed" !== XX.stage || XX.socketOpened ? "socket" : "socket_unopened") : XX instanceof iX.t ? {
        at: "seat_lost",
        code: XX.httpStatus
      } : XX instanceof iX.n || XX instanceof AX.g ? (0, nX.c)(XX, XX instanceof AX.g ? XX.leg : "seat") : void 0
    }
  },
  42824: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX,
      g: () => LX,
      j: () => PX,
      m: () => dX
    });
    var fX = CX(2480),
      aX = CX(5536),
      nX = CX(42829),
      AX = CX(42836),
      oX = CX(37566);
    const iX = 395,
      LX = 2147483648,
      cX = new Uint8Array(0);
    class dX extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class hX extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class PX {
      constructor(XX, RX, CX) {
        var fX, aX, AX, oX;
        let iX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = XX, this.build = RX, this.onFailure = CX, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Td = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (fX = iX.fetchFile) && void 0 !== fX ? fX : XX => (0, nX.l)(XX), this.onWritten = null !== (aX = iX.onWritten) && void 0 !== aX ? aX : null, this.onTaken = null !== (AX = iX.onTaken) && void 0 !== AX ? AX : null, this.onPackFileFailed = null !== (oX = iX.onPackFileFailed) && void 0 !== oX ? oX : null, this.startupLeft = new Set(XX.startup);
        for (const nX of XX.startup) this.request(nX)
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
      drawnUrl(XX) {
        return this.drawn.get(XX)
      }
      request(XX) {
        const RX = this.pending.get(XX);
        if (!0 === (null === RX || void 0 === RX ? void 0 : RX.ask)) return;
        const CX = this.xd(XX, !0);
        CX.recheck = void 0 !== RX;
        const fX = this.drawn.get(XX);
        if (void 0 !== fX) return CX.ii = !0, CX.recheck = !0, void this.fetch(XX, CX, fX);
        this.fetchWanted(XX, CX)
      }
      async refresh() {
        const XX = ++this.refreshes,
          RX = new Set;
        for (const AX of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const XX of AX) 0 === (XX & nX.h) && RX.add(XX);
        const CX = [...RX];
        let fX;
        try {
          fX = await Promise.all(CX.map((XX => this.wanted(XX))))
        } catch {
          return null
        }
        if (XX !== this.refreshes) return null;
        const aX = {
          resent: 0,
          refetched: 0,
          delivered: CX.filter((XX => this.drawn.has(XX))).length
        };
        return CX.forEach(((XX, RX) => {
          const {
            url: CX,
            inPlaceOf: nX
          } = fX[RX], AX = this.pending.get(XX);
          if (void 0 !== AX) {
            if (AX.ii || void 0 === AX.url) return void(AX.recheck = !0);
            if (AX.url === CX) return;
            aX.refetched++;
            const RX = this.xd(XX, AX.ask);
            return RX.recheck = AX.recheck, void this.fetch(XX, RX, CX, nX)
          }
          const oX = this.written.get(XX);
          void 0 === oX ? this.drawn.get(XX) !== (null !== CX && void 0 !== CX ? CX : void 0) && (aX.resent++, this.fetch(XX, this.xd(XX, !1), CX, nX)) : oX.url !== (null !== CX && void 0 !== CX ? CX : "") && (oX.attempt.recheck = !0)
        })), aX
      }
      taken(XX, RX) {
        const CX = new Set,
          fX = new Set;
        for (const aX of Array.from(RX)) 0 === (aX & LX) ? CX.add(aX) : fX.add((aX & ~LX) >>> 0);
        for (const [aX, nX] of this.written) nX.seq > XX || (this.written.delete(aX), CX.has(nX.seq) ? this.refusedFile(aX, nX) : this.takenFile(aX, nX, !nX.empty && !fX.has(nX.seq)))
      }
      takenFile(XX, RX, CX) {
        const {
          attempt: fX
        } = RX;
        if (CX) {
          var aX;
          this.drawn.set(XX, RX.url), this.undrawn.delete(XX), void 0 !== fX.inPlaceOf ? this.refusedPack.set(XX, fX.inPlaceOf) : fX.ii || this.refusedPack.delete(XX), null === (aX = this.onTaken) || void 0 === aX || aX.call(this, XX, !0);
          const CX = this.pending.get(XX);
          if (!0 === (null === CX || void 0 === CX ? void 0 : CX.ii) && CX.url !== RX.url) {
            const CX = this.xd(XX, !0);
            CX.ii = !0, CX.recheck = !0, this.fetch(XX, CX, RX.url)
          }
        } else {
          var nX;
          this.drawn.has(XX) || this.undrawn.add(XX), null === (nX = this.onTaken) || void 0 === nX || nX.call(this, XX, !1)
        }
        fX.recheck && this.resendIfChanged(XX)
      }
      refusedFile(XX, RX) {
        var CX, fX;
        if (null === (CX = this.onTaken) || void 0 === CX || CX.call(this, XX, !1), this.refusedPack.set(XX, RX.url), this.pending.has(XX)) return void(null === (fX = this.onPackFileFailed) || void 0 === fX || fX.call(this, XX, GX(RX.url)));
        const aX = this.xd(XX, RX.attempt.ask);
        aX.recheck = RX.attempt.recheck, this.afterRefusal(XX, aX, RX.url)
      }
      async afterRefusal(XX, RX, CX) {
        var fX;
        let aX;
        try {
          aX = await this.wanted(XX)
        } catch (nX) {
          return void(this.pending.get(XX) === RX && this.giveUp(XX, RX, CX, nX))
        }
        this.pending.get(XX) === RX && (aX.inPlaceOf !== CX ? RX.ask || (null !== (fX = aX.url) && void 0 !== fX ? fX : void 0) !== this.drawn.get(XX) ? this.fetch(XX, RX, aX.url, aX.inPlaceOf) : this.pending.delete(XX) : this.fallBack(XX, RX, CX, GX(CX)))
      }
      xd(XX, RX) {
        const CX = {
          url: void 0,
          ask: RX,
          ii: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(XX, CX);
        for (let fX = this.ready.length - 1; fX >= 0; fX--) this.ready[fX].file === XX && this.ready.splice(fX, 1);
        return CX
      }
      async wanted(XX) {
        const RX = await this.files.url(XX);
        return null !== RX && this.refusedPack.get(XX) === RX ? {
          url: await this.files.shippedUrl(XX),
          inPlaceOf: RX
        } : {
          url: RX,
          inPlaceOf: void 0
        }
      }
      fetchWanted(XX, RX) {
        const CX = this.files.url(XX);
        CX instanceof Promise ? CX.then((CX => {
          this.fetchFound(XX, RX, CX)
        }), (CX => {
          this.pending.get(XX) === RX && this.giveUp(XX, RX, "", CX)
        })) : this.fetchFound(XX, RX, CX)
      }
      fetchFound(XX, RX, CX) {
        null !== CX && this.refusedPack.get(XX) === CX ? Promise.resolve(this.files.shippedUrl(XX)).then((fX => {
          this.fetch(XX, RX, fX, CX)
        }), (fX => {
          this.pending.get(XX) === RX && this.giveUp(XX, RX, CX, fX)
        })) : this.fetch(XX, RX, CX)
      }
      fetch(XX, RX, CX, fX) {
        this.pending.get(XX) === RX && (RX.url = CX, RX.inPlaceOf = fX, null !== CX ? this.load(XX, RX, CX) : this.buildFile(XX, RX, "", cX))
      }
      load(XX, RX, CX) {
        const fX = this.Td.get(XX);
        (null === fX || void 0 === fX ? void 0 : fX.url) !== CX ? this.fetchFile(CX).then((fX => {
          var aX, nX;
          this.pending.get(XX) === RX && (this.keptTotal += fX.byteLength - (null !== (aX = null === (nX = this.Td.get(XX)) || void 0 === nX ? void 0 : nX.glb.byteLength) && void 0 !== aX ? aX : 0), this.Td.set(XX, {
            url: CX,
            glb: fX
          }), this.buildFile(XX, RX, CX, fX))
        }), (fX => {
          this.pending.get(XX) === RX && this.fallBack(XX, RX, CX, fX)
        })) : this.buildFile(XX, RX, CX, fX.glb)
      }
      buildFile(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const AX = fX.byteLength > 0 && (0, nX.o)(CX) ? (XX | nX.d) >>> 0 : XX;
        this.queueRecord(XX, RX, CX, fX, this.build(AX, fX), aX)
      }
      queueRecord(XX, RX, CX, fX, nX, oX) {
        nX.then((nX => {
          if (this.pending.get(XX) !== RX) return;
          if (aX.t + (0, aX.pe)(nX.byteLength) > aX.Gc) return void this.ringRefused(XX, RX, CX, new dX(`${NX(CX)}'s record is ${nX.byteLength-AX.e} bytes, past the cmd ring's ${aX.Gc}`), oX);
          const iX = {
            file: XX,
            url: CX,
            payload: nX,
            glb: fX,
            attempt: RX
          };
          oX ? this.ready.unshift(iX) : this.ready.push(iX)
        }))
      }
      async fallBack(XX, RX, CX, fX) {
        var aX;
        let nX = null,
          AX = fX;
        try {
          nX = await this.files.shippedUrl(XX)
        } catch (oX) {
          AX = oX
        }
        this.pending.get(XX) === RX && (null !== nX && nX !== CX ? (null === (aX = this.onPackFileFailed) || void 0 === aX || aX.call(this, XX, fX), RX.ask || this.drawn.get(XX) !== nX ? (RX.url = nX, RX.inPlaceOf = CX, this.load(XX, RX, nX)) : this.pending.delete(XX)) : this.giveUp(XX, RX, CX, AX))
      }
      ringRefused(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, nX.o)(CX) ? this.fallBack(XX, RX, CX, fX): this.giveUp(XX, RX, CX, fX, aX)
      }
      giveUp(XX, RX, CX, aX) {
        let nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: XX,
          url: NX(CX),
          error: aX,
          startup: this.startupLeft.has(XX)
        }), RX.ask || !this.drawn.has(XX) ? (0, fX.R)(aX) ? this.queueRecord(XX, RX, CX, cX, Promise.resolve((0, AX.m)(XX, (0, oX.m)(aX))), nX) : this.buildFile(XX, RX, CX, cX, nX) : this.pending.delete(XX)
      }
      async resendIfChanged(XX) {
        var RX;
        if (0 !== (XX & nX.h)) return;
        let CX;
        try {
          CX = await this.wanted(XX)
        } catch {
          return
        }(null !== (RX = CX.url) && void 0 !== RX ? RX : void 0) === this.drawn.get(XX) || this.pending.has(XX) || this.written.has(XX) || this.fetch(XX, this.xd(XX, !1), CX.url, CX.inPlaceOf)
      }
      drain(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === XX) return;
        let CX = 0,
          fX = 0;
        for (; fX < this.ready.length && CX < 262144;) {
          const oX = this.ready[fX];
          if (this.written.has(oX.file)) {
            fX++;
            continue
          }
          const cX = this.nextSeq;
          new DataView(oX.payload.buffer, oX.payload.byteOffset, oX.payload.byteLength).setUint32(AX.h, cX, !0);
          const hX = oX.attempt.ii && oX.glb.byteLength > 0 && this.drawn.get(oX.file) === oX.url;
          if (XX(iX, hX ? 1 : 0, oX.payload)) {
            if (this.nextSeq = cX >= LX - 1 ? 1 : cX + 1, this.ready.splice(fX, 1), CX += oX.payload.byteLength, this.pending.delete(oX.file), this.startupLeft.delete(oX.file), this.written.set(oX.file, {
                seq: cX,
                url: oX.url,
                empty: 0 === oX.glb.byteLength,
                attempt: oX.attempt
              }), oX.glb.byteLength > 0) try {
              var aX;
              null === (aX = this.onWritten) || void 0 === aX || aX.call(this, oX.file, oX.glb)
            } catch (nX) {
              console.warn("ModelFeed: reading the file's images failed", nX)
            }
          } else {
            if (null === RX || 0 === oX.glb.byteLength || RX(oX.payload.byteLength)) return;
            this.ready.splice(fX, 1);
            const XX = new dX(`${NX(oX.url)}'s record is ${oX.payload.byteLength-AX.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(oX.file, oX.attempt, oX.url, XX, !0)
          }
        }
      }
    }

    function GX(XX) {
      return new hX(`presentation refused ${NX(XX)}`)
    }

    function NX(XX) {
      return XX.startsWith("data:") ? `${XX.slice(0,Math.min(Math.max(XX.indexOf(","),5),64))},...` : XX
    }
  },
  42829: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX,
      h: () => nX,
      l: () => cX,
      o: () => oX,
      r: () => LX,
      v: () => iX
    });
    var fX = CX(2480),
      aX = CX(4433);
    const nX = 2147483648,
      AX = 1073741824;

    function oX(XX) {
      return XX.startsWith("data:")
    }

    function iX(XX) {
      let {
        onTableFailed: RX,
        packUrl: CX
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const fX = LX();
      fX.catch((XX => {
        null === RX || void 0 === RX || RX(XX)
      }));
      const aX = async RX => (await fX).fileUrl((RX & ~nX) >>> 0, XX);
      return {
        startup: [],
        url: async XX => {
          if (CX && 0 === (XX & nX)) {
            const RX = await fX,
              aX = RX.filePackName(XX),
              nX = null === aX || "lifeform" === RX.fileSource(XX) ? null : CX(aX);
            if (null !== nX) return nX
          }
          return aX(XX)
        },
        shippedUrl: aX
      }
    }

    function LX() {
      return CX.e(50).then((() => CX(45510)))
    }
    async function cX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return XX.startsWith("data:") ? (0, aX.b)(XX.slice(XX.indexOf(",") + 1), RX) : (0, fX.H)(XX, {
        spare: RX
      })
    }
  },
  42836: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      h: () => LX,
      j: () => GX,
      m: () => hX,
      n: () => dX,
      p: () => PX
    });
    const fX = 826427981,
      aX = 1,
      nX = 2,
      AX = 44,
      oX = 58,
      iX = 8,
      LX = 4;

    function cX(XX, RX, CX) {
      const aX = (new TextEncoder).encode(CX),
        nX = iX + 4 * (RX.length + 2),
        AX = new Uint8Array(nX + (aX.byteLength + 3 & -4)),
        oX = new DataView(AX.buffer);
      return oX.setUint32(0, XX, !0), oX.setUint32(iX, fX, !0), RX.forEach(((XX, RX) => {
        oX.setUint32(iX + 4 * (RX + 1), XX, !0)
      })), oX.setUint32(nX - 4, aX.byteLength, !0), AX.set(aX, nX), AX
    }

    function dX(XX, RX) {
      return cX(XX, [nX], RX)
    }

    function hX(XX, RX) {
      return cX(XX, [aX, oX], RX)
    }

    function PX(XX, RX) {
      return cX(XX, [aX, AX], RX)
    }

    function GX(XX) {
      const RX = iX;
      if (XX.byteLength < RX + 12) return !1;
      const CX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
      return CX.getUint32(RX, !0) === fX && CX.getUint32(RX + 4, !0) === aX && CX.getUint32(RX + 8, !0) === AX
    }
  },
  42700: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => cX,
      i: () => AX,
      k: () => iX
    });
    var fX = CX(37566);
    class aX extends Error {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${XX}: the module trapped${CX?" in an earlier call":""}: ${String(RX)}`, {
          cause: RX
        }), this.site = XX, this.trap = RX, this.earlier = CX, this.name = "ModuleTrapError", RX instanceof Error && void 0 !== RX.stack && (this.stack = `${this.name}: ${this.message}\n${RX.stack}`)
      }
    }
    const nX = new WeakMap;

    function AX(XX) {
      return nX.has(XX)
    }

    function oX(XX, RX) {
      nX.has(XX) || nX.set(XX, RX)
    }

    function iX(XX, RX) {
      return !!(0, fX.i)(RX) && (oX(XX, RX), !0)
    }
    const LX = [
      ["error", XX => XX.error],
      ["unhandledrejection", XX => XX.reason]
    ];

    function cX(XX, RX, CX) {
      let AX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return nX.has(XX) ? Promise.reject(new aX(RX, nX.get(XX), !0)) : new Promise(((nX, iX) => {
        const cX = CX => {
            oX(XX, CX), PX(), iX(new aX(RX, CX))
          },
          dX = XX => {
            XX instanceof WebAssembly.RuntimeError ? cX(XX) : (PX(), iX(XX))
          },
          hX = LX.map((XX => {
            let [RX, CX] = XX;
            return [RX, XX => {
              const RX = CX(XX);
              (0, fX.i)(RX) && cX(RX)
            }]
          })),
          PX = () => {
            for (const [XX, RX] of hX) null === AX || void 0 === AX || AX.removeEventListener(XX, RX)
          };
        for (const [XX, RX] of hX) null === AX || void 0 === AX || AX.addEventListener(XX, RX);
        let GX;
        try {
          GX = CX()
        } catch (NX) {
          return void dX(NX)
        }
        GX.then((XX => {
          PX(), nX(XX)
        }), dX)
      }))
    }
  },
  42725: (XX, RX, CX) => {
    CX.d(RX, {
      $: () => KX,
      D: () => sX,
      E: () => HX,
      H: () => mX,
      K: () => BX,
      O: () => yX,
      R: () => OX,
      T: () => kX,
      X: () => YX,
      db: () => xX,
      e: () => pX,
      h: () => WX,
      hb: () => gX,
      i: () => lX,
      l: () => vX,
      m: () => zX,
      o: () => JX,
      r: () => jX,
      v: () => MX,
      z: () => FX
    });
    var fX = CX(219),
      aX = CX(23),
      nX = CX(4800),
      AX = CX(139),
      oX = CX(378),
      iX = CX(34),
      LX = CX(355),
      cX = CX(42683),
      dX = CX(42705),
      hX = CX(37991),
      PX = CX(42734),
      GX = (CX(42717), CX(42857)),
      NX = CX(42763),
      eX = CX(42707);
    const bX = "wasmJoinBuild";
    let QX = null,
      TX = null,
      uX = null;

    function jX(XX) {
      uX = XX
    }
    let SX = !1;

    function zX() {
      SX = !0
    }

    function WX() {
      return SX
    }
    let ZX = !1;

    function JX() {
      ZX = !0
    }

    function pX() {
      return ZX
    }

    function BX() {
      return uX
    }
    let VX = null;

    function MX(XX) {
      VX = XX, (0, oX.e)(XX)
    }
    const UX = "wasmClientRenderLost";

    function FX() {
      iX.m.setItem(UX, !0)
    }

    function xX() {
      return !0 === iX.m.getItem(UX)
    }

    function yX() {
      return VX
    }

    function kX() {
      if (null === QX) {
        iX.k.removeItem("wasmLastPick"), iX.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, oX.n)(), QX = (0, LX.j)().then((() => (0, cX.C)(PX.f))).then((XX => (null === XX || (0, cX.q)(XX) || (TX = GX.c[XX.backend], aX.d.followGameGpu("webgpu" === XX.backend ? XX.adapter : null), "webgpu" === XX.backend && (0, NX.i)()), XX)))
      }
      return QX
    }

    function mX() {
      return TX
    }

    function vX(XX) {
      return XX ? XX.load() : Promise.resolve().then((function() {
        var XX = new Error("Cannot find module '@bloxd/wasm/client'");
        throw XX.code = "MODULE_NOT_FOUND", XX
      })).then((XX => XX.bloxdWasmClient))
    }

    function KX(XX) {
      iX.k.setItem(bX, XX)
    }

    function qX(XX, RX) {
      const CX = iX.k.getItem(bX);
      return null === CX ? function(XX) {
        if (void 0 !== (0, fX.d)(XX, "webgpu") && (0, cX.B)()) return "webgpu";
        return !1 === (0, AX.v)() ? "webgl1" : "webgl"
      }(XX) : "none" === CX ? null : "string" === typeof CX && void 0 !== (0, fX.d)(XX, CX) ? CX : (RX && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(CX)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function lX() {
      if (null === PX.f) return vX(null);
      const XX = qX(PX.f, !0);
      return null === XX ? null : PX.f[XX]()
    }

    function YX() {
      null === QX && null !== PX.f && "webgl" === qX(PX.f, !1) && (0, eX.e)()
    }
    let DX = null,
      IX = null,
      wX = null;

    function HX() {
      return DX ??= kX().then((async XX => {
        const RX = null !== XX && !(0, cX.q)(XX),
          CX = {
            indirectHangs: RX && await (0, cX.J)(XX, window.location.search),
            storagePullBreaks: RX && (0, cX.R)(XX, window.location.search),
            splitPassBreaks: RX && (0, cX.O)(XX, window.location.search),
            earlySky: RX && (0, cX.I)(XX, window.location.search),
            instancedTerrain: RX ? (0, cX.M)(XX, window.location.search) : null,
            cellLight: RX && await (0, nX.i)("cellLight"),
            framesAhead: (0, cX.m)(window.location.search, RX ? XX : null),
            webGpuRestores: !RX || (0, cX.V)(XX, (0, hX.b)()),
            bufferCopiesCrash: RX && (0, cX.H)(XX, window.location.search),
            firstVertex: RX ? (0, dX.c)(XX.backend, window.location.search) : void 0
          };
        return IX = CX.indirectHangs, wX = !CX.webGpuRestores, CX
      })), DX
    }

    function sX() {
      return IX
    }

    function OX() {
      return wX
    }
    async function gX() {
      const XX = null === QX ? null : await QX;
      return null !== XX && (0, cX.q)(XX) && (QX = null, DX = null, IX = null, wX = null), kX()
    }
  },
  42865: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      g: () => LX
    });
    var fX = CX(37600),
      aX = CX(42666),
      nX = CX(5063),
      AX = CX(355),
      oX = CX(37991);
    async function iX(XX, RX) {
      return await Promise.all([(0, nX.h)(void 0, !0), (0, AX.j)()]), (0, fX.l)(XX, aX.f, {
        ...RX,
        memoryMaximumBytes: (0, oX.k)()
      })
    }
    async function LX() {
      return await (0, nX.h)(void 0, !0), (0, fX.m)((0, oX.k)())
    }
  },
  42705: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      c: () => nX
    });
    var fX = CX(289);
    const aX = "provokingVertex";

    function nX(XX, RX) {
      if ("webgl" !== XX) return;
      const CX = new URLSearchParams(RX).get(aX);
      return "first" === CX || "last" !== CX && null
    }
    const AX = new WeakSet;

    function oX(XX, RX) {
      var CX, aX;
      let nX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (CX = null === (aX = globalThis.navigator) || void 0 === aX ? void 0 : aX.userAgent) && void 0 !== CX ? CX : "";
      try {
        !1 === RX || AX.has(XX) || (AX.add(XX), XX.addEventListener("webglcontextrestored", (() => {
          oX(XX, RX, nX)
        })));
        const CX = XX.getContext("webgl2");
        if (null === CX || CX.isContextLost()) return !1;
        if (!(null !== RX && void 0 !== RX ? RX : function(XX, RX) {
            var CX, aX;
            const nX = XX.getExtension("WEBGL_debug_renderer_info");
            if (null === nX) return !1;
            return function(XX, RX, CX) {
              return CX.includes("Windows") && "adreno_6" === (0, fX.d)(XX, RX)
            }(String(null !== (CX = XX.getParameter(nX.UNMASKED_VENDOR_WEBGL)) && void 0 !== CX ? CX : ""), String(null !== (aX = XX.getParameter(nX.UNMASKED_RENDERER_WEBGL)) && void 0 !== aX ? aX : ""), RX)
          }(CX, nX))) return !1;
        const aX = CX.getExtension("WEBGL_provoking_vertex");
        return null !== aX && (aX.provokingVertexWEBGL(aX.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (iX) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", iX), !1
      }
    }
  },
  42712: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX,
      h: () => oX,
      k: () => cX,
      m: () => AX
    });
    var fX = CX(393),
      aX = CX(704);
    let nX;

    function AX(XX) {
      var RX;
      const CX = nX;
      return nX = void 0, null !== (RX = iX(XX)) && void 0 !== RX ? RX : CX
    }

    function oX(XX) {
      try {
        const RX = iX(XX);
        void 0 !== RX && (nX = RX, (0, aX.e)((0, fX.m)(RX.reason, RX.message)))
      } catch (RX) {
        console.warn("Couldn't keep the WebGPU loss's cause", RX)
      }
    }

    function iX(XX) {
      var RX;
      const CX = null === XX || void 0 === XX || null === (RX = XX.nAX) || void 0 === RX ? void 0 : RX.call(XX),
        fX = null === XX || void 0 === XX ? void 0 : XX.aAX();
      if (void 0 === fX) return;
      const aX = new Error(fX);
      return void 0 !== CX && (aX.reason = CX), aX
    }

    function LX(XX) {
      return XX instanceof Error ? XX : void 0
    }

    function cX(XX, RX) {
      return "lost" !== XX && "frames_refused" !== XX ? {} : (0, fX.m)("frames_refused" === XX ? XX : null === RX || void 0 === RX ? void 0 : RX.reason, null === RX || void 0 === RX ? void 0 : RX.message)
    }
  },
  42759: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => pX,
      c: () => zX,
      f: () => SX,
      j: () => jX,
      m: () => JX,
      q: () => UX,
      s: () => MX,
      w: () => FX
    });
    var fX = CX(5538),
      aX = CX(42763),
      nX = CX(35342);
    const AX = 1,
      oX = 18,
      iX = 19,
      LX = 20,
      cX = 21,
      dX = 22,
      hX = 23,
      PX = {
        [AX]: "link",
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
        [oX]: "retry linked",
        [iX]: "fallback linked",
        [LX]: "fallback failed",
        [cX]: "link stalled",
        [dX]: "link left pending",
        [hX]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function GX(XX, RX, CX) {
      return XX === oX ? "program retry" : XX === AX ? "program link" : XX === cX ? "program link stall" : XX === dX ? "program link pending" : XX === iX || XX === LX || XX === hX ? `program ${RX} ${CX}` : "program"
    }
    const NX = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      eX = {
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
      bX = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      QX = {
        11: "none read after view",
        12: "some read after view"
      },
      TX = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...QX
      },
      uX = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function jX(XX, RX) {
      return XX === fX.o.RenderSerialLinks && void 0 !== QX[RX]
    }

    function SX(XX, RX) {
      return XX === fX.o.RenderInternal && (RX >>> 8 & 255) === dX
    }

    function zX(XX, RX) {
      return XX === fX.o.RenderSerialLinks && void 0 !== uX[15 & RX]
    }
    const WX = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function ZX(XX, RX) {
      var CX;
      return null !== (CX = XX[RX]) && void 0 !== CX ? CX : (0, nX.e)(RX)
    }

    function JX() {
      return (0, nX.e)((0, aX.e)())
    }

    function pX(XX, RX) {
      switch (XX) {
        case fX.o.RenderSceneRowNotDrawn:
          return {
            words: ` ${ZX(eX,RX)}`, instance: String(RX), group: String(XX)
          };
        case fX.o.RenderChunkMeshNotDrawn: {
          const CX = 0 === (128 & RX) ? "" : " shortage",
            fX = RX >>> 8;
          return {
            words: ` ${ZX(bX,127&RX)}${CX}${0===fX?"":` kind ${(0,nX.e)(fX)}`}`,
            instance: String(RX),
            group: String(XX)
          }
        }
        case fX.o.RenderInternal: {
          const CX = ZX(NX, 255 & RX),
            fX = RX >>> 8 & 255;
          if (0 === fX) return {
            words: ` ${CX}`,
            instance: String(RX),
            group: String(XX)
          };
          const aX = ZX(PX, fX),
            AX = RX >>> 16;
          return {
            words: ` ${CX} ${aX} program ${(0,nX.e)(AX)}`,
            instance: `${CX} ${aX} ${AX}`,
            group: GX(fX, aX, CX),
            gpuDetails: {
              programFailure: aX,
              program: String(AX)
            }
          }
        }
        case fX.o.RenderSerialLinks: {
          if (zX(XX, RX)) {
            const XX = function(XX) {
              const RX = (RX, CX) => (0, nX.e)(XX >>> RX & (1 << CX) - 1),
                CX = XX >>> 30 & 1 ? " restored" : "";
              return `link census ${uX[15&XX]} linked ${RX(22,8)} failed ${RX(4,6)} retried ${RX(10,6)} fallback ${RX(16,6)}${CX}`
            }(RX);
            return {
              words: ` ${XX}`,
              instance: String(15 & RX),
              group: "link census",
              gpuDetails: {
                linkCensus: XX
              }
            }
          }
          const CX = ZX(TX, RX);
          return {
            words: ` ${CX}`,
            instance: String(RX),
            group: String(XX),
            gpuDetails: {
              serialLinks: CX
            }
          }
        }
        case fX.o.RenderGlErrorAfterRestore: {
          const CX = ZX(WX, 65535 & RX),
            fX = RX >>> 16,
            aX = 65535 !== fX;
          return {
            words: ` ${CX}${aX?` program ${(0,nX.e)(fX)}`:""}`,
            instance: String(RX),
            group: String(XX),
            gpuDetails: aX ? {
              glError: CX,
              program: String(fX)
            } : {
              glError: CX
            }
          }
        }
        default:
          return null
      }
    }
    const BX = 2,
      VX = new Map;

    function MX(XX) {
      let {
        group: RX,
        instance: CX
      } = XX, fX = VX.get(RX);
      return void 0 === fX && (fX = [], VX.set(RX, fX)), !fX.includes(CX) && (fX.length >= BX || (fX.push(CX), !1))
    }

    function UX() {
      return VX.size > 0
    }

    function FX() {
      VX.clear()
    }
  },
  42734: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      f: () => nX
    });
    var fX = CX(42742);
    const aX = new WeakSet;
    const nX = {
        webgpu: async () => (function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === XX || aX.has(XX.prototype)) return;
          aX.add(XX.prototype);
          const RX = XX.prototype.requestDevice;
          XX.prototype.requestDevice = function(XX) {
            var CX;
            const aX = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.requiredLimits) && void 0 !== CX ? CX : {},
              nX = Object.keys(aX).filter((XX => !(XX in this.limits)));
            if (0 === nX.length) return RX.call(this, XX);
            const AX = Object.fromEntries(Object.entries(aX).filter((XX => {
              let [RX] = XX;
              return RX in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${nX.join(", ")}`), (0, fX.reportDroppedRequiredLimits)(nX), RX.call(this, {
              ...XX,
              requiredLimits: AX
            })
          }
        }(), (await CX.e(8).then((() => CX(54988)))).bloxdWasmWebgpu),
        webgl: async () => (await CX.e(6).then((() => CX(54999)))).bloxdWasmWebgl,
        webgl1: async () => (await CX.e(7).then((() => CX(55012)))).bloxdWasmWebgl1
      },
      AX = async () => (await CX.e(5).then((() => CX(55029)))).compileAnimationPackInWasm
  },
  42808: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => bX,
      e: () => eX,
      i: () => jX
    });
    var fX = CX(7618),
      aX = CX(27),
      nX = CX(4950),
      AX = CX(5538),
      oX = CX(7611),
      iX = CX(42815);

    function LX(XX, RX) {
      const CX = (0, oX.c)(RX.variants);
      return XX.setShaderPack(CX.variantFlags, CX.hooks, CX.moduleCodes, (0, iX.w)(RX.layers), iX.k[RX.policy], RX.keepCircleShadows)
    }
    const cX = 0,
      dX = 1,
      hX = 2,
      PX = "shaderPack:failedToCompile",
      GX = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      NX = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function eX(XX, RX, CX) {
      var fX;
      const aX = null !== (fX = null === XX || void 0 === XX ? void 0 : XX.reason) && void 0 !== fX ? fX : "none";
      return GX.has(aX) ? {
        messageKey: RX ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === aX && "override" === (null === XX || void 0 === XX ? void 0 : XX.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: NX.has(aX) && !CX ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class bX extends Error {
      constructor(XX) {
        super(`the shader pack can't run in this game: ${XX}`), this.messageKey = XX, this.name = "ShaderPackJoinError"
      }
    }
    const QX = "strict";
    class TX {
      constructor(XX) {
        this.deps = XX, this.pagePack = void 0, this.loaded = null, this.policy = QX, this.failedPolicies = new Set, this.failedModelPolicies = new Set, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1, this.pagePack = XX.load().catch((RX => (XX.warn("the shader pack could not load: the game draws without it", RX), {
          status: "none"
        }))).then((XX => (this.loaded = XX, "active" === XX.status && (this.handOverToPreviews(XX), null !== XX.harnessPolicy && (this.policy = XX.harnessPolicy, this.handOver())), XX)))
      }
      async join(XX) {
        this.leave();
        const RX = this.game,
          [CX, aX] = await Promise.all([this.pagePack, this.policyOf(XX)]);
        if (RX !== this.game || "none" === CX.status) return null;
        const nX = "active" === CX.status ? CX.pack.variants : CX.variants,
          AX = (0, fX.h)(nX, aX);
        if (AX && "active" === CX.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (AX) {
          const XX = this.cantRun(CX, aX);
          if (null !== XX) return XX
        } else if ("blocked" === CX.status || null === this.deps.core) return null;
        return this.policy = aX, this.handOver(), AX && this.refused ? PX : (this.joined = !0, this.offInThisGame = !AX, null)
      }
      async replay(XX) {
        const RX = await this.join(XX);
        null === RX ? this.playable() : this.deps.failInGame(RX)
      }
      cantRun(XX, RX) {
        const {
          core: CX,
          noWebGpu: fX
        } = this.deps;
        if ("blocked" === XX.status) {
          return "shaderPack:failedUnchecked" === XX.messageKey && null === CX && fX.noAdapter ? fX.messageKey : XX.messageKey
        }
        return this.refused || this.failedPolicies.has(RX) ? PX : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var XX;
        return this.runsInJoinedGame() && "active" === (null === (XX = this.loaded) || void 0 === XX ? void 0 : XX.status) ? function(XX, RX) {
          const CX = XX.filter((XX => (0, fX.h)([XX], RX))),
            aX = XX => CX.some((RX => RX[XX]));
          return {
            sceneDepth: aX("sceneDepth"),
            sunShadow: aX("sunShadow"),
            airShadow: aX("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        this.joined && !this.playing && (this.playing = !0, this.failedWhileJoining ? this.fail(PX) : (null !== this.couldntRun ? this.notify(nX.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame"), this.failedModelPolicies.has(this.policy) && this.notifyModelFallback()))
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1
      }
      coreErrors(XX) {
        for (const {
            code: RX,
            detail: CX
          }
          of XX)
          if (RX === AX.o.RenderShaderPackNotRun) switch (255 & CX) {
            case cX:
              this.refused = !0, this.failed();
              break;
            case dX:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case hX:
              this.failedModelPolicies.add(this.policy), this.playing && this.notifyModelFallback()
          }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(PX) : this.failedWhileJoining = !0)
      }
      fail(XX) {
        this.leave(), this.deps.failInGame(XX)
      }
      notifyModelFallback() {
        this.modelsNotified || (this.modelsNotified = !0, this.notify("shaderPack:modelsWithoutPack"))
      }
      notify(XX, RX) {
        const CX = this.game;
        this.deps.notify(XX, (() => CX === this.game && this.joined), RX)
      }
      handOver() {
        var XX;
        const {
          core: RX
        } = this.deps;
        null !== RX && "active" === (null === (XX = this.loaded) || void 0 === XX ? void 0 : XX.status) && (LX(RX, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(XX) {
        let {
          pack: RX,
          harnessPolicy: CX
        } = XX;
        const {
          previews: fX
        } = this.deps;
        null !== fX && LX(fX, {
          ...RX,
          policy: null !== CX && void 0 !== CX ? CX : QX
        })
      }
      policyOf(XX) {
        return this.deps.policyOf(XX).catch((XX => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", XX), QX)))
      }
    }
    const uX = "wasmShaderPackNotice";

    function jX(XX, RX, CX, fX) {
      return aX.j.subscribe(uX, (XX => {
        let {
          translationKey: RX,
          stillCurrent: CX,
          reasonKey: fX
        } = XX;
        CX() && aX.j.ed("chat", (0, nX.k)(RX, fX))
      })), new TX({
        load: SX,
        policyOf: zX,
        core: XX,
        previews: RX,
        noWebGpu: CX,
        notify: (XX, RX, CX) => {
          const fX = {
            translationKey: XX,
            stillCurrent: RX,
            reasonKey: CX
          };
          aX.j.ed(uX, fX, !0)
        },
        failInGame: XX => {
          aX.j.ed(nX.g, XX)
        },
        warn: fX
      })
    }
    async function SX() {
      const [{
        shaderPackPage: XX,
        harnessShaderPackMode: RX
      }, {
        shaderPackTextures: fX
      }] = await Promise.all([CX.e(138).then((() => CX(40862))), CX.e(139).then((() => CX(7604)))]), aX = await XX.load();
      return "active" !== aX.status ? aX : {
        status: "active",
        pack: {
          variants: aX.pack.variants,
          layers: fX().layers,
          keepCircleShadows: aX.pack.keepCircleShadows
        },
        harnessPolicy: RX()
      }
    }
    async function zX(XX) {
      var RX;
      const [{
        shaderPackPage: fX,
        harnessShaderPackMode: aX
      }, {
        getShaderPackPolicy: nX
      }] = await Promise.all([CX.e(138).then((() => CX(40862))), CX.e(108).then((() => CX(45474)))]);
      return await fX.load(), null !== (RX = aX()) && void 0 !== RX ? RX : nX(XX)
    }
  },
  42842: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      g: () => eX,
      k: () => iX,
      m: () => LX,
      q: () => cX,
      u: () => hX
    });
    var fX = CX(37634),
      aX = CX(42851);
    const nX = "atlas:",
      AX = 3e4;
    class oX extends Error {
      constructor(XX, RX) {
        super(`fetching ${XX} answered HTTP ${RX}`), this.url = XX, this.status = RX, this.name = "TerrainTextureFetchError"
      }
    }

    function iX(XX) {
      if (!XX.startsWith(nX)) return null;
      const RX = Number(XX.slice(nX.length));
      return Number.isInteger(RX) && RX >= 0 ? RX : null
    }
    async function LX() {
      const XX = await CX.e(235).then((() => CX(35613)));
      return {
        atlasSheets: XX.blockAtlasUrls,
        texture: RX => {
          var CX, fX, nX;
          return null !== (CX = null !== (fX = null !== (nX = XX.animatedBlockTextures[RX]) && void 0 !== nX ? nX : XX.rotatedBlockTextures[RX]) && void 0 !== fX ? fX : aX.d[RX]) && void 0 !== CX ? CX : null
        }
      }
    }
    async function cX(XX) {
      const RX = new AbortController,
        CX = setTimeout((() => {
          RX.abort(new DOMException(`${XX} took over ${AX} ms`, "TimeoutError"))
        }), AX);
      let fX;
      try {
        const CX = await fetch(XX, {
          signal: RX.signal
        });
        if (!CX.ok) throw new oX(XX, CX.status);
        fX = await CX.blob()
      } finally {
        clearTimeout(CX)
      }
      const aX = await createImageBitmap(fX, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return hX(aX)
      } finally {
        aX.close()
      }
    }
    const dX = 8192;

    function hX(XX) {
      const {
        width: RX,
        height: CX
      } = XX, aX = Math.max(1, Math.min(CX, dX)), nX = (0, fX.f)(RX, aX, {
        willReadFrequently: !0
      });
      if (!nX) throw new Error("no 2D context to read the texture back");
      nX.globalCompositeOperation = "copy";
      const AX = new Uint8Array(RX * CX * 4);
      for (let fX = 0; fX < CX; fX += aX) {
        const oX = Math.min(aX, CX - fX);
        nX.drawImage(XX, 0, fX, RX, oX, 0, 0, RX, oX), AX.set(nX.getImageData(0, 0, RX, oX).data, fX * RX * 4)
      }
      return {
        width: RX,
        height: CX,
        pixels: AX
      }
    }
    async function PX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cX;
      const fX = [],
        aX = await Promise.all(XX.map((async XX => {
          var aX, AX;
          const oX = null !== (aX = null === (AX = RX.decoded) || void 0 === AX ? void 0 : AX.call(RX, XX)) && void 0 !== aX ? aX : null,
            LX = null === oX ? function(XX, RX) {
              if (XX.startsWith(nX)) {
                var CX;
                const fX = iX(XX);
                return null === fX ? null : null !== (CX = RX.atlasSheets[fX]) && void 0 !== CX ? CX : null
              }
              return RX.texture(XX)
            }(XX, RX) : null,
            cX = null !== oX && void 0 !== oX ? oX : null === LX ? null : CX(LX);
          if (null === cX) return fX.push({
            name: XX,
            url: LX,
            error: new Error(`no URL for terrain texture ${XX}`)
          }), null;
          try {
            const RX = await cX;
            if (RX.pixels.byteLength !== RX.width * RX.height * 4) throw new Error(`decoded ${RX.pixels.byteLength} bytes for ${RX.width}x${RX.height} texels`);
            return {
              name: XX,
              texture: RX
            }
          } catch (dX) {
            return fX.push({
              name: XX,
              url: LX,
              error: dX
            }), null
          }
        }))),
        AX = aX.filter((XX => null !== XX)),
        oX = new Uint32Array(2 * AX.length);
      AX.forEach(((XX, RX) => {
        let {
          texture: CX
        } = XX;
        oX[2 * RX] = CX.width, oX[2 * RX + 1] = CX.height
      }));
      return {
        handOver: {
          names: AX.map((XX => {
            let {
              name: RX
            } = XX;
            return RX
          })),
          textures: AX.map((XX => {
            let {
              texture: RX
            } = XX;
            return RX.pixels
          })),
          sizes: oX
        },
        failures: fX
      }
    }
    const GX = [2e3, 1e4, 3e4, 6e4, 12e4];

    function NX() {}
    class eX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GX,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = XX, this.retryMs = RX, this.keepBelow = CX, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LX,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const fX = ++this.started,
          aX = {
            decode: CX.decode,
            wholeAtlas: CX.wholeAtlas
          };
        return this.loadAndHandOver(RX, aX, XX, (() => {
          var XX;
          return fX < this.landed || !1 === (null === (XX = CX.wanted) || void 0 === XX ? void 0 : XX.call(CX))
        }), {
          onTaken: (XX, CX) => {
            this.landed = fX, this.current = {
              mine: fX,
              sources: RX,
              load: aX,
              Td: XX,
              failed: CX
            }
          }
        })
      }
      restore(XX) {
        var RX;
        const CX = this.current;
        if (null === CX) return Promise.resolve(null);
        if ((null === (RX = this.restoring) || void 0 === RX ? void 0 : RX.mine) === CX.mine) return this.restoring.done;
        const fX = {
          mine: CX.mine,
          done: this.restoreLanded(CX, XX).finally((() => {
            this.restoring === fX && (this.restoring = null)
          }))
        };
        return this.restoring = fX, fX.done
      }
      async restoreLanded(XX, RX) {
        const CX = () => this.landed !== XX.mine,
          {
            Td: fX
          } = XX;
        if (null !== fX) return this.stopped() ? null : this.core.setTerrainTextures(fX.names, fX.textures, fX.sizes);
        let aX = RX;
        for (let nX = 0;; nX++) {
          const RX = this.retryMs.at(nX),
            fX = {
              allOrNothingExcept: void 0 === RX ? void 0 : XX.failed
            },
            AX = await this.loadAndHandOver(XX.sources, XX.load, aX, CX, fX);
          if (!1 !== AX || void 0 === RX || this.stopped()) return AX;
          if (aX = NX, await new Promise((XX => {
              setTimeout(XX, RX)
            })), CX()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const nX = this.core.terrainTextureNames();
        var AX;
        if (0 === nX.length) return null === (AX = aX.onTaken) || void 0 === AX || AX.call(aX, null, new Set), !0;
        let oX, LX;
        try {
          oX = await XX(), LX = await PX(nX, oX, RX.decode)
        } catch (eX) {
          return fX() ? null : (CX({
            name: null,
            url: null,
            error: eX
          }), !1)
        }
        if (fX() || this.stopped()) return null;
        for (const iX of LX.failures) CX(iX);
        const cX = aX.allOrNothingExcept;
        if (void 0 !== cX && LX.failures.some((XX => {
            let {
              name: RX
            } = XX;
            return null === RX || !cX.has(RX)
          })) || !0 === RX.wholeAtlas && LX.failures.some((XX => {
            let {
              name: RX
            } = XX;
            return null === RX || null !== iX(RX)
          }))) return !1;
        const {
          handOver: dX
        } = LX, hX = function(XX) {
          return XX.textures.reduce(((XX, RX) => XX + RX.byteLength), 0)
        }(dX) < this.keepBelow, GX = this.core.setTerrainTextures(dX.names, dX.textures, dX.sizes, hX ? void 0 : () => {
          !async function(XX, RX) {
            await RX;
            for (const {
                buffer: fX
              }
              of XX) {
              const XX = fX;
              var CX;
              if (!XX.detached) null === (CX = XX.transfer) || void 0 === CX || CX.call(XX, 0)
            }
          }(dX.textures, oX.heldUntil)
        });
        if (GX) {
          var NX;
          const XX = new Set(LX.failures.flatMap((XX => {
            let {
              name: RX
            } = XX;
            return null === RX ? [] : [RX]
          })));
          null === (NX = aX.onTaken) || void 0 === NX || NX.call(aX, hX ? dX : null, XX)
        }
        return GX
      }
    }
  },
  35444: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX,
      i: () => dX,
      j: () => cX
    });
    var fX = CX(289),
      aX = CX(104),
      nX = CX(139),
      AX = CX(136),
      oX = CX(706);
    const iX = new Set(["mali_bifrost"]);

    function LX() {
      if (oX.d) return;
      const XX = (0, aX.pageOperatingSystem)();
      if ("android" !== XX && "windows" !== XX || (0, oX.b)("webgl_default")) return;
      if ("windows" === XX) return XX => "qualcomm" === (0, aX.normaliseGpuVendor)((0, AX.c)(XX).vendor);
      const RX = (0, nX.r)(),
        CX = null === RX ? (0, fX.k)() : (0, fX.d)(RX.vendor, RX.renderer);
      return null !== CX && iX.has(CX) ? XX => (0, fX.h)((0, AX.c)(XX).vendor, CX) : void 0
    }

    function cX(XX, RX) {
      return XX ? () => !0 : RX()
    }
    async function dX(XX) {
      try {
        const RX = cX(XX, LX),
          CX = navigator.gpu;
        if (void 0 === RX || void 0 === CX) return !1;
        const fX = await (0, AX.k)(CX, {
          seed: !1,
          compatibility: RX
        });
        return "string" !== typeof fX && fX.compatibility && !(0, AX.g)(fX.adapter)
      } catch (RX) {
        return console.error("WebGPU compatibility-mode adapter request failed.", RX), !1
      }
    }
  },
  42763: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      i: () => LX
    });
    var fX = CX(104),
      aX = CX(5071);
    const nX = "webgpuPipeline";

    function AX(XX) {
      return XX.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let oX = null;

    function iX() {
      if (null === oX) try {
        XX = (0, fX.getBrowserName)(), RX = (0, fX.getBrowserVersion)(), CX = (0, fX.getOperatingSystem)(), aX = (0, fX.getOperatingSystemVersion)(), oX = `${XX.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===RX?"unknown":AX(RX)}-${CX}${void 0===aX?"":`_${AX(aX)}`}`
      } catch (nX) {
        console.warn("The user agent couldn't be read for its browser code", nX), oX = "unknown"
      }
      var XX, RX, CX, aX;
      return oX
    }

    function LX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const RX = `WGPU-${iX()}`,
        fX = (XX, fX) => {
          const {
            reason: AX,
            message: oX
          } = fX, iX = String(oX);
          if ((0, aX.s)(AX, iX)) return;
          const LX = {
            pipeline: null !== XX && void 0 !== XX ? XX : "",
            reason: String(AX),
            browserMessage: iX
          };
          Promise.resolve().then((() => CX(42742))).then((XX => {
            let {
              reportCrash: CX
            } = XX;
            CX({
              kind: "coreError",
              code: RX,
              site: nX,
              fatal: !1,
              message: `${LX.pipeline} ${LX.reason}: ${LX.browserMessage}`,
              details: LX,
              error: fX
            })
          })).catch((XX => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", XX)
          }))
        },
        AX = XX.createRenderPipelineAsync;
      XX.createRenderPipelineAsync = function(XX) {
        return AX.call(this, XX).catch((RX => {
          throw fX(XX.label, RX), RX
        }))
      };
      const oX = XX.createComputePipelineAsync;
      XX.createComputePipelineAsync = function(XX) {
        return oX.call(this, XX).catch((RX => {
          throw fX(XX.label, RX), RX
        }))
      }
    }
  },
  42707: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      f: () => iX
    });
    var fX = CX(139);
    let aX = !1;

    function nX() {
      let XX = null;
      try {
        return XX = document.createElement("canvas").getContext("webgl2"), null !== XX
      } catch {
        return !1
      } finally {
        try {
          var RX, CX;
          null === (RX = XX) || void 0 === RX || null === (CX = RX.getExtension("WEBGL_lose_context")) || void 0 === CX || CX.loseContext()
        } catch {}
      }
    }

    function AX() {
      "hidden" === document.visibilityState && (aX = !1, document.removeEventListener("visibilitychange", AX))
    }

    function oX() {
      aX || "visible" !== document.visibilityState || !(0, fX.s)() && !nX() || (aX = !0, document.addEventListener("visibilitychange", AX))
    }

    function iX() {
      return aX || nX()
    }
  },
  42676: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bloxd_wasm_models_bg.3b39a1cf38c9f7adcd6f.wasm"
  },
  42671: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bloxd_wasm_workers_bg.aad8e5b7634cb1e8015d.wasm"
  },
  42666: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    });
    const fX = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new CX.U(CX(42671))
      }
    };
    const aX = {
      name: "bloxd_wasm_models",
      url: function() {
        return new CX.U(CX(42676))
      }
    }
  },
  7611: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => uX,
      g: () => jX,
      h: () => QX,
      j: () => bX
    });
    var fX = CX(7618);
    const aX = 6,
      nX = 3,
      AX = 1,
      oX = 2,
      iX = 4,
      LX = 8,
      cX = 16,
      dX = 32,
      hX = 64,
      PX = 128,
      GX = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function NX(XX) {
      if (!XX) return 0;
      const RX = GX.indexOf(XX);
      if (RX <= 0) throw new Error(`"${XX}" is not a shader pack hook function`);
      return RX
    }

    function eX(XX) {
      if (0 === XX) return null;
      const RX = GX[XX];
      if (void 0 === RX) throw new Error(`${XX} is not a shader pack hook function id`);
      return RX
    }

    function bX(XX) {
      const RX = fX.d.length;
      return {
        strict: XX >= RX,
        program: fX.d[XX % RX]
      }
    }

    function QX(XX) {
      return Number(XX.strict) * fX.d.length + fX.d.indexOf(XX.program)
    }

    function TX(XX) {
      return "" === XX ? [] : XX.split(" ")
    }

    function uX(XX) {
      const RX = {
        variantFlags: new Uint8Array(aX),
        hooks: new Uint8Array(aX * nX),
        moduleCodes: Array(aX).fill(""),
        reads: Array(2 * aX).fill("")
      };
      for (const CX of XX) {
        const XX = QX(CX.key),
          fX = (XX, RX) => null === CX.hooks.surface || CX.reads.fragment.includes(XX) ? 0 : RX;
        RX.variantFlags[XX] = (CX.sceneDepth ? AX : 0) | (CX.movesVertices ? oX : 0) | (CX.sunShadow ? iX : 0) | (CX.airShadow ? LX : 0) | (CX.discards ? cX : 0) | fX("localPosition", dX) | fX("enchantSpeed", hX) | fX("enchantTier", PX), RX.hooks[XX * nX] = NX(CX.hooks.vertex), RX.hooks[XX * nX + 1] = NX(CX.hooks.surface), RX.hooks[XX * nX + 2] = NX(CX.hooks.light), RX.moduleCodes[XX] = CX.moduleCode, RX.reads[2 * XX] = CX.reads.vertex.join(" "), RX.reads[2 * XX + 1] = CX.reads.fragment.join(" ")
      }
      return RX
    }

    function jX(XX) {
      const {
        hooks: RX,
        moduleCodes: CX,
        reads: fX
      } = XX;
      return Array.from(XX.variantFlags, ((XX, aX) => {
        const dX = aX * nX;
        return {
          key: bX(aX),
          hooks: {
            vertex: eX(RX[dX]),
            surface: eX(RX[dX + 1]),
            light: eX(RX[dX + 2])
          },
          moduleCode: CX[aX],
          sceneDepth: 0 !== (XX & AX),
          sunShadow: 0 !== (XX & iX),
          airShadow: 0 !== (XX & LX),
          movesVertices: 0 !== (XX & oX),
          discards: 0 !== (XX & cX),
          reads: {
            vertex: TX(fX[2 * aX]),
            fragment: TX(fX[2 * aX + 1])
          }
        }
      }))
    }
  },
  42815: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => GX,
      d: () => aX,
      f: () => fX,
      i: () => hX,
      j: () => cX,
      k: () => eX,
      n: () => nX,
      q: () => oX,
      t: () => iX,
      v: () => AX,
      w: () => NX,
      z: () => PX
    });
    const fX = 3,
      aX = 0,
      nX = 1,
      AX = 2,
      oX = {
        uniform: 3,
        GP: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      iX = 10,
      LX = "BloxdPackInputs",
      cX = "bloxdPackInputs",
      dX = [{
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
      hX = 80;

    function PX() {
      const XX = dX.map((XX => {
        let {
          name: RX,
          type: CX
        } = XX;
        return `    ${RX}: ${CX},\n`
      })).join("");
      return `struct ${LX} {\n${XX}}\n@group(${fX}) @binding(${aX}) var<uniform> ${cX}: ${LX};\n`
    }

    function GX(XX, RX) {
      const CX = new DataView(XX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hX),
        [fX, aX, nX, AX, oX, iX] = dX;
      CX.setFloat32(fX.offset, RX.seconds, !0), CX.setUint32(aX.offset, RX.lit ? 1 : 0, !0);
      for (let LX = 0; LX < 3; LX++) CX.setInt32(nX.offset + 4 * LX, RX.renderOffset[LX], !0), CX.setFloat32(AX.offset + 4 * LX, RX.TXX[LX], !0), CX.setFloat32(oX.offset + 4 * LX, RX.eyePosition[LX], !0), CX.setFloat32(iX.offset + 4 * LX, RX.shadowDirection[LX], !0)
    }

    function NX(XX) {
      const RX = new Uint32Array(Math.max(1, XX.length));
      return XX.forEach(((XX, CX) => {
        let {
          id: fX,
          rotation: aX
        } = XX;
        RX[CX] = 65535 & fX | (3 & aX) << 16
      })), RX
    }
    const eX = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7618: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      e: () => AX,
      h: () => oX,
      l: () => aX,
      n: () => nX
    });
    const fX = ["terrain", "liquid", "model"];

    function aX() {
      const XX = [];
      for (const RX of [!1, !0])
        for (const CX of fX) XX.push({
          strict: RX,
          program: CX
        });
      return XX
    }

    function nX(XX) {
      return `${XX.strict?"strict":"allow"}.${XX.program}`
    }

    function AX(XX) {
      return !XX.hooks.vertex && !XX.hooks.surface && !XX.hooks.light
    }

    function oX(XX, RX) {
      return "off" !== RX && (null === XX || XX.some((XX => XX.key.strict === ("strict" === RX) && !AX(XX))))
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);