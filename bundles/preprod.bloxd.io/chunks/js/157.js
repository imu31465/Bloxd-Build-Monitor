export const id = 157;
export const ids = [157];
export const modules = {
  36250: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => IV
    });
    var tV = PV(298),
      pV = PV(143),
      fV = PV(36253);

    function IV() {
      var VV, XV, PV;
      return null !== (VV = (0, tV.j)(null !== (XV = null === (PV = (0, pV.l)()) || void 0 === PV ? void 0 : PV.renderer) && void 0 !== XV ? XV : null, (0, pV.i)())) && void 0 !== VV ? VV : "unknown"
    }

    function SV(VV, XV, PV, tV, pV) {
      const IV = null === XV ? "untimed" : `${Math.round(XV)} ms`;
      return `frames stalled, ${PV}, gpu ${(0,fV.b)(pV)}, blocking ${IV}, drawn ${Math.round(VV)} ms apart, timers ${tV.timers}, timer gap ${Math.round(tV.longestGapMs)} ms`
    }
  },
  39068: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV
    });
    var tV = PV(10700),
      pV = PV(7962),
      fV = PV(39071);
    const IV = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      SV = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function gV(VV, XV) {
      if (VV instanceof pV.h) return {
        at: IV[XV],
        code: 0
      };
      const PV = (0, tV.e)(VV),
        gV = "number" === typeof PV ? PV : 0;
      return null !== (0, fV.g)(gV).name ? {
        at: "refused",
        code: gV
      } : {
        at: SV[XV],
        code: gV
      }
    }
  },
  10700: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      e: () => IV,
      f: () => SV,
      h: () => jV,
      k: () => gV
    });
    var tV = PV(219),
      pV = PV(5944);

    function fV(VV) {
      return IV(VV) === tV.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function IV(VV) {
      return "object" === typeof VV && null !== VV ? VV.code : void 0
    }

    function SV(VV) {
      var XV;
      return null !== (XV = Object.keys(pV.b).find((XV => pV.b[XV] === VV))) && void 0 !== XV ? XV : null
    }

    function gV(VV) {
      return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const jV = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36253: (VV, XV, PV) => {
    function tV(VV) {
      return String(VV).replace(/\d/g, (VV => String.fromCharCode(97 + Number(VV))))
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  39071: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      g: () => gV,
      j: () => IV,
      m: () => pV
    });
    var tV = PV(219);

    function pV(VV) {
      const XV = VV.endsWith(tV.h);
      return {
        text: (XV ? VV.slice(0, -tV.h.length) : VV) || null,
        dropsCache: XV
      }
    }
    const fV = "Either your internet isn't working or this is a bug.";

    function IV(VV, XV) {
      const PV = gV(VV);
      return null !== PV.name && "" === tV.b[PV.name].text && null !== XV ? XV : PV.reason
    }
    const SV = "You were removed from the game.";

    function gV(VV) {
      var XV;
      let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const pV = null !== (XV = Object.keys(tV.b).find((XV => tV.b[XV].code === VV))) && void 0 !== XV ? XV : null;
      if (null === pV) return {
        code: VV,
        name: pV,
        reason: null !== PV && void 0 !== PV ? PV : `${fV}\nCode: ${VV}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: IV,
        canReconnect: gV = !1
      } = tV.b[pV], jV = VV === tV.b.outdatedVersion.code || VV === tV.b.loadRecaptchaError.code;
      return {
        code: VV,
        name: pV,
        reason: "" !== IV ? IV : null !== PV && void 0 !== PV ? PV : VV === tV.b.gameOrPluginKick.code ? SV : `Code: ${VV}`,
        canReconnect: gV,
        automaticallyReconnect: VV === tV.b.customGameUpdated.code || VV === tV.b.duplicateLobbyNameError.code,
        requiresRefresh: jV
      }
    }
  },
  39019: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      f: () => ZV,
      g: () => IV,
      i: () => pV,
      m: () => SV,
      p: () => jV
    });
    class tV extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function pV(VV) {
      return VV instanceof RangeError && /call stack/i.test(VV.message) || VV instanceof Error && "InternalError" === VV.name && /recursion/i.test(VV.message)
    }
    const fV = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function IV(VV) {
      var XV;
      return VV instanceof WebAssembly.RuntimeError || VV instanceof tV || pV(VV) && fV.test(null !== (XV = VV.stack) && void 0 !== XV ? XV : "")
    }

    function SV(VV, XV) {
      if (IV(VV)) throw VV;
      console.error(XV, VV)
    }

    function gV(VV, XV, PV, pV, fV) {
      if (XV % pV !== 0 || XV + PV > VV.byteLength) throw new tV(`${fV}: ${PV} bytes at ${XV}, ${pV}-aligned, outside ${VV.byteLength} bytes of memory`)
    }

    function jV(VV, XV, PV, tV, pV) {
      return 0 === PV ? null : (gV(XV, PV, tV * VV.BYTES_PER_ELEMENT, VV.BYTES_PER_ELEMENT, pV), new VV(XV, PV, tV))
    }

    function ZV(VV, XV, PV, tV, pV) {
      return 0 === XV ? null : (gV(VV, XV, PV, tV, pV), new DataView(VV, XV, PV))
    }
  },
  38936: (VV, XV, PV) => {
    PV.d(XV, {
      $: () => bX,
      B: () => PX,
      D: () => pX,
      F: () => HV,
      J: () => gX,
      L: () => SX,
      M: () => fX,
      N: () => ZX,
      O: () => cX,
      S: () => lX,
      W: () => jX,
      _: () => IX,
      ab: () => uV,
      c: () => iV,
      db: () => wX,
      g: () => EX,
      gb: () => sX,
      i: () => rX,
      jb: () => vV,
      k: () => eX,
      lb: () => DV,
      n: () => CX,
      q: () => TX,
      u: () => UX,
      w: () => YX,
      z: () => KX
    });
    var tV = PV(396),
      pV = PV(294),
      fV = PV(298),
      IV = PV(24),
      SV = PV(4265),
      gV = PV(749),
      jV = PV(5827),
      ZV = PV(4389),
      cV = PV(4417),
      bV = PV(112),
      kV = PV(146),
      LV = PV(391),
      TV = PV(42),
      wV = PV(385),
      nV = PV(127),
      eV = PV(690),
      sV = PV(800),
      YV = PV(371),
      UV = PV(143),
      CV = PV(135),
      lV = PV(6234),
      EV = PV(38941),
      OV = PV(873),
      FV = PV(38945),
      KV = PV(38949),
      rV = PV(36372),
      WV = PV(38951),
      dV = PV(38960);
    const aV = "bloxd-webgpuOffAfterLoss",
      iV = "context:webgl",
      zV = "probe:threw";

    function uV(VV) {
      return VV.includes("Web page caused context loss and was blocked")
    }

    function vV() {
      const VV = document.createElement("canvas");
      let XV = "";
      VV.addEventListener("webglcontextcreationerror", (VV => {
        XV = VV.statusMessage
      }));
      try {
        var PV, tV;
        null === (PV = VV.getContext("webgl")) || void 0 === PV || null === (tV = PV.getExtension("WEBGL_lose_context")) || void 0 === tV || tV.loseContext()
      } catch (pV) {
        return String(pV)
      }
      return XV
    }

    function DV(VV) {
      let XV;
      try {
        XV = VV.getContext("webgl", {
          powerPreference: UV.d
        })
      } catch {
        XV = null
      }
      if (null === XV) return null;
      let PV = null;
      try {
        const VV = XV.getParameter(XV.MAX_TEXTURE_SIZE);
        PV = "number" === typeof VV && VV > 0 ? VV : null
      } catch {
        PV = null
      }
      try {
        var tV;
        null === (tV = XV.getExtension("WEBGL_lose_context")) || void 0 === tV || tV.loseContext()
      } catch {}
      return PV
    }
    const BV = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function QV() {
      return "ios" === (0, bV.getOperatingSystem)() ? "ios" : "other"
    }
    const oV = "mali_valhall",
      hV = new Set(["nvidia_pre_turing"]),
      qV = new Set(["intel_gen7_8"]),
      GV = new Set(["intel_gen11"]);
    const JV = new Set(["powervr_rogue"]);

    function NV(VV, XV, PV) {
      return BV.has(VV) ? "android_arm" === VV && XV === oV && "mobileAndroid" !== PV ? "webgpu_default" : "webgl_default" : null
    }

    function RV(VV) {
      return function(VV) {
        try {
          return VV()
        } catch {
          return null
        }
      }((() => {
        var XV, PV, tV, IV;
        const SV = null !== (XV = null === (PV = VV.info) || void 0 === PV ? void 0 : PV.vendor) && void 0 !== XV ? XV : "";
        return "windows" === (0, bV.getOperatingSystem)() && "" !== SV && "intel" !== (0, bV.normaliseGpuVendor)(SV) ? null : ((0, bV.seedGpuVendor)(SV), (0, sV.g)() ? "webgl_default" : NV((0, pV.i)(), (0, fV.h)(SV, null !== (tV = null === (IV = VV.info) || void 0 === IV ? void 0 : IV.architecture) && void 0 !== tV ? tV : ""), kV.siteUsed))
      }))
    }

    function MV() {
      var VV;
      return {
        gpu: null !== (VV = navigator.gpu) && void 0 !== VV ? VV : null,
        webgl2: WV.i,
        webgl1: () => function(VV) {
          let XV, PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EV.c;
          try {
            XV = VV.getContext("webgl")
          } catch {
            XV = null
          }
          if (null === XV) return [iV];
          const tV = [];
          try {
            for (const pV of PV.extensions) null === XV.getExtension(pV) && tV.push(pV);
            for (const [pV, fV] of Object.entries(PV.limits)) {
              const VV = XV[pV],
                PV = "number" === typeof VV ? XV.getParameter(VV) : null;
              ("number" !== typeof PV || PV < fV) && tV.push(`limit:${pV}`)
            }
            const VV = XV.getShaderPrecisionFormat(XV.VERTEX_SHADER, XV.HIGH_FLOAT);
            (null === VV || VV.precision < PV.vertexHighFloatBits) && tV.push("precision:vertex_high_float")
          } catch {
            tV.push(zV)
          }
          try {
            var pV;
            null === (pV = XV.getExtension("WEBGL_lose_context")) || void 0 === pV || pV.loseContext()
          } catch {}
          return tV
        }(document.createElement("canvas")),
        webgl1First: () => yV((() => function(VV, XV) {
          if ("chrome_os" !== VV) return !1;
          const PV = XV();
          return null !== PV && JV.has((0, fV.i)(PV.vendor, PV.renderer))
        }((0, bV.getOperatingSystem)(), UV.v))),
        offAfterLoss: VV => yV((() => VV ? (0, wV.G)() : IV.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: YV.f,
        oldIntelDriver: VV => yV((() => (0, nV.i)(VV))),
        intelGen9: VV => yV((() => (0, nV.v)(VV))),
        storeIntelGen9Verdict: VV => {
          TV.l.setItem(nV.M, VV)
        },
        gpuClassWebGlArm: RV,
        storeGpuClassVerdict: VV => {
          TV.l.setItem(nV.L, VV)
        },
        gpuClassOnWebGl: VV => (0, eV.c)(VV),
        webGlDefaultFamily: VV => {
          var XV;
          const PV = (0, fV.h)(VV.vendor, VV.architecture);
          return function(VV, XV) {
            return qV.has(XV) || "chrome_os" === VV && GV.has(XV)
          }(null !== (XV = (0, bV.pageOperatingSystem)()) && void 0 !== XV ? XV : "other", PV)
        },
        storeWebGlDefaultFamilyVerdict: VV => {
          TV.l.setItem(nV.S, VV)
        },
        override: () => AV(),
        claimed: () => {
          const VV = xV((0, gV.j)());
          return "webgpu" === VV && (0, sV.g)() ? null : VV
        },
        webGpuSetting: () => {
          if ((0, sV.g)()) return null;
          const VV = TV.l.getItem(tV.ic);
          return "boolean" === typeof VV ? VV : null
        },
        heldBack: () => eV.f,
        storeHoldbackSpared: VV => {
          TV.l.setItem(nV.H, VV)
        },
        intelGen9OnWebGl: () => eV.g,
        sL: () => yV((() => (0, cV.e)(bV.featureFlags.settings.canUseShaderPacks))),
        windows: () => yV((() => "windows" === (0, bV.getOperatingSystem)())),
        defaultCompatibility: rV.d
      }
    }

    function AV() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, SV.o)("render") && "webgl1" === (0, SV.k)("renderer")) return "webgl1";
      const XV = [() => new URLSearchParams(window.location.search).get(ZV.d), () => TV.l.getItem(ZV.e), () => {
        const XV = localStorage.getItem(aV);
        return null !== XV && VV && localStorage.removeItem(aV), "1" === XV ? "webgl2" : null
      }];
      for (const PV of XV) {
        let VV = null;
        try {
          VV = xV(PV())
        } catch {}
        if (null !== VV) return VV
      }
      return null
    }

    function yV(VV) {
      try {
        return VV()
      } catch {
        return !1
      }
    }

    function xV(VV) {
      return "lite" === VV ? "webgpu" : "webgl2" === VV || "babylon" === VV ? "webgl" : null
    }

    function HV(VV) {
      return "none" === VV || "compatibility_mode" === VV
    }
    async function mV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MV();
      const XV = await async function(VV) {
        const XV = XX(VV),
          {
            source: PV
          } = XV,
          tV = !XV.asked,
          pV = "gpu" in XV && XV.heldBack,
          IV = function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return pV && !HV(VV) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: PV
            } : {
              reason: VV,
              adapter: XV,
              source: PV
            }
          };
        if (!("gpu" in XV)) return IV(XV.refused);
        let SV;
        try {
          SV = await (0, OV.i)((0, CV.o)(XV.gpu, {
            compatibility: VX(VV, XV)
          }), OX, `requestAdapter didn't settle in ${OX/1e3} s`)
        } catch {
          return IV("adapter_error")
        }
        if ("string" === typeof SV) return IV(SV);
        const {
          adapter: gV,
          compatibility: jV
        } = SV, ZV = (0, CV.e)(gV);
        if ((0, CV.i)(gV)) return IV("software_adapter", ZV);
        const cV = VV.windows() && function(VV) {
          return hV.has((0, fV.h)(VV.vendor, VV.architecture))
        }(ZV);
        if (VV.storeHoldbackSpared(cV), pV && !cV) return IV("webgl_holdback");
        const bV = VV.intelGen9(gV);
        VV.storeIntelGen9Verdict(bV);
        const kV = bV ? null : VV.gpuClassWebGlArm(gV);
        VV.storeGpuClassVerdict(null !== kV && void 0 !== kV && kV);
        const LV = VV.webGlDefaultFamily(ZV);
        if (VV.storeWebGlDefaultFamilyVerdict(LV), tV && VV.oldIntelDriver(gV)) return IV("old_intel_driver", ZV);
        if ("default" === PV && bV && VV.intelGen9OnWebGl()) return IV("intel_gen9", ZV);
        if ("default" === PV && null !== kV && VV.gpuClassOnWebGl(kV)) return IV("gpu_class_webgl", ZV);
        if ("default" === PV && LV) return IV("gpu_wasm_arm", ZV);
        return IV(jV ? "compatibility_mode" : "none", ZV)
      }(VV);
      if (HV(XV.reason)) return {
        backend: "webgpu",
        ...XV
      };
      const PV = "webgl1" === VV.override(),
        tV = "not_requested" === XV.reason && ("override" === XV.source || "claim" === XV.source),
        pV = !PV && !tV && VV.webgl1First();
      if (!PV && !pV && VV.webgl2()) return {
        backend: "webgl",
        ...XV
      };
      const IV = VV.webgl1();
      return 0 === IV.length ? {
        backend: "webgl1",
        ...XV
      } : pV && VV.webgl2() ? {
        backend: "webgl",
        ...XV
      } : {
        missing: IV
      }
    }

    function VX(VV, XV) {
      let {
        source: PV,
        asked: tV
      } = XV;
      return tV || "default" === PV ? (0, rV.i)(tV, VV.defaultCompatibility) : void 0
    }

    function XX(VV) {
      const XV = VV.override(),
        PV = VV.webGpuSetting(),
        tV = null === XV && !0 !== PV && VV.sL(),
        pV = null !== XV || null !== PV || tV ? null : VV.claimed(),
        fV = null !== XV ? "override" : !0 === PV ? "setting" : tV ? "pack" : !1 === PV ? "setting" : null !== pV ? "claim" : "default",
        IV = function(VV) {
          return "override" === VV || "setting" === VV
        }(fV);
      if ("webgl" === XV || "webgl1" === XV || "webgl" === pV || "setting" === fV && !1 === PV) return {
        source: fV,
        asked: IV,
        refused: "not_requested"
      };
      if (!VV.gpu) return {
        source: fV,
        asked: IV,
        refused: "no_webgpu_api"
      };
      const SV = "default" === fV && VV.heldBack();
      if (SV && !VV.windows()) return {
        source: fV,
        asked: IV,
        refused: "webgl_holdback"
      };
      const gV = IV ? null : VV.offAfterLoss("pack" === fV) ? "off_after_loss" : VV.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== gV ? {
        source: fV,
        asked: IV,
        refused: SV ? "webgl_holdback" : gV
      } : {
        source: fV,
        asked: IV,
        heldBack: SV,
        gpu: VV.gpu
      }
    }

    function PX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...MV(),
          override: () => AV(!1)
        },
        XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bV.isWebKit,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QV;
      try {
        if (!XV()) return !1;
        const tV = XX(VV);
        if (!("gpu" in tV) || tV.heldBack) return !1;
        const pV = "default" === tV.source ? NV(PV(), "apple", kV.siteUsed) : null;
        return null === pV || !VV.gpuClassOnWebGl(pV)
      } catch (tV) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", tV), !1
      }
    }
    let tX = !1;
    async function pX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
      if (null === VV) return null;
      const PV = await mV(XV);
      return tX = !("missing" in PV) && "webgpu" === PV.backend && "claim" === PV.source, "missing" in PV ? PV : {
        ...PV,
        load: VV[PV.backend]
      }
    }
    async function fX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MV().gpu,
        tV = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== VV.backend) return !1;
      const pV = LX(VV, XV, "indirectDraws", "off", "on");
      if (null !== pV) return pV;
      if (null !== VV.adapter && (0, nV.x)(VV.adapter, tV)) return !0;
      if (null === PV) return !1;
      try {
        var fV;
        const VV = await (0, OV.i)(PV.requestAdapter({
          powerPreference: "low-power"
        }).then((async VV => (null !== VV && await (0, CV.f)(VV), VV))), OX, `the low-power requestAdapter didn't settle in ${OX/1e3} s`);
        return (0, nV.x)(null !== (fV = null === VV || void 0 === VV ? void 0 : VV.info) && void 0 !== fV ? fV : {}, tV)
      } catch (IV) {
        return IV instanceof OV.d
      }
    }

    function IX(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, bV.pageOperatingSystem)();
      if ("webgpu" !== VV.backend) return !1;
      const pV = LX(VV, XV, "terrainFetch", "texture", "storage");
      return null !== pV ? pV : null !== VV.adapter && ((0, nV.q)(VV.adapter, PV) || (0, nV.n)(VV.adapter, tV))
    }

    function SX(VV, XV) {
      if ("webgpu" !== VV.backend) return !1;
      const PV = LX(VV, XV, "skyOrder", "early", "last");
      return null !== PV ? PV : null !== VV.adapter && (0, fV.h)(VV.adapter.vendor, VV.adapter.architecture) === oV
    }

    function gX(VV, XV) {
      if ("webgpu" !== VV.backend) return !1;
      const PV = LX(VV, XV, "uploadCopies", "off", "on");
      return null !== PV ? PV : null !== VV.adapter && "powervr_rogue" === (0, fV.h)(VV.adapter.vendor, VV.adapter.architecture)
    }

    function jX(VV, XV, PV) {
      if ("webgpu" !== VV.backend) return !1;
      const tV = LX(VV, XV, "sceneDepth", "off", "on");
      return null !== tV ? tV : null !== VV.adapter && (0, nV.s)(VV.adapter, PV)
    }

    function ZX(VV, XV) {
      return "webgl" === VV.backend ? LX(VV, XV, "instancedTerrain", "1", "0") : null
    }

    function cX(VV, XV) {
      return "webgl" === VV.backend ? LX(VV, XV, "lifeformFold", "1", "0") : null
    }

    function bX(VV, XV) {
      return "webgpu" !== VV.backend || XV && (null === VV.adapter || !(0, wV.H)(VV.adapter))
    }

    function kX(VV, XV, PV, tV) {
      const pV = new URLSearchParams(XV).get(PV),
        fV = null !== pV && void 0 !== pV ? pV : null === VV ? null : (0, gV.f)(PV);
      return null !== fV && tV(fV) ? (tX ||= null === pV && "webgpu" === (null === VV || void 0 === VV ? void 0 : VV.backend), fV) : null
    }

    function LX(VV, XV, PV, tV, pV) {
      const fV = kX(VV, XV, PV, (VV => VV === tV || VV === pV));
      return null === fV ? null : fV === tV
    }

    function TX(VV) {
      return null !== VV && "missing" in VV
    }

    function wX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !sX(),
        PV = arguments.length > 2 ? arguments[2] : void 0;
      return XV ? function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IV.b,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const tV = "start_failed" === VV || "pipeline_failed" === VV,
            pV = (0, dV.f)(VV, PV),
            fV = XV.turnOffWebGpuAfterDeviceLoss(tV ? "visible" : (0, wV.o)((0, LV.f)()), tV, pV);
          return tX && (0, gV.u)("webgpuLoss"), XV.isWebGpuOffAfterLoss() && "webgpu" === xV(TV.l.getItem(ZV.e)) && TV.l.removeItem(ZV.e), (0, SV.o)("webgpuloss") && (0, jV.d)((XV => {
            var PV;
            XV.noteWebGpuLoss("wasm", fV ? VV : `${VV}, which storage didn't keep`, null !== (PV = pV.message) && void 0 !== PV ? PV : null)
          })), fV
        } catch {
          return !1
        }
      }(VV, IV.b, PV) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const nX = "framePacing";

    function eX(VV, XV) {
      const PV = kX("webgpu" === (null === XV || void 0 === XV ? void 0 : XV.backend) ? XV : null, VV, nX, (VV => /^\d{1,9}$/.test(VV)));
      return null === PV ? void 0 : Number(PV)
    }

    function sX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === xV(new URLSearchParams(VV).get(ZV.d))
      } catch {
        return !1
      }
    }

    function YX(VV) {
      return !!UX(VV) || VV instanceof Error && !(VV instanceof WebAssembly.RuntimeError) && VV.message.startsWith(`${lV.t.RenderSurfaceUnusable}:`)
    }

    function UX(VV) {
      const {
        name: XV,
        message: PV
      } = null !== VV && void 0 !== VV ? VV : {};
      return "InvalidStateError" === XV && "string" === typeof PV && PV.startsWith("GPUDevice.")
    }

    function CX(VV) {
      const XV = VV;
      return "function" === typeof XV.KfV && "function" === typeof XV.dfV ? XV : null
    }

    function lX(VV) {
      return "function" === typeof VV.bn ? VV : null
    }
    const EX = "openRenderer";
    const OX = 5e3,
      FX = 15e3;

    function KX(VV, XV, PV, tV, pV, fV) {
      return (0, OV.i)(function(VV, XV, PV, tV, pV, fV) {
        const IV = (0, FV.g)(VV, XV, (() => VV.bn(PV, tV, pV, fV.indirectHangs, fV.storagePullBreaks, fV.splitPassBreaks, fV.earlySky, fV.instancedTerrain, fV.cellLight, fV.framesAhead, fV.webGpuRestores, fV.bufferCopiesCrash, fV.khrWarmLinks, fV.heldFrames, fV.lifeformFold))),
          {
            firstVertex: SV
          } = fV;
        return void 0 === SV ? IV : IV.then((VV => ((0, KV.b)(PV, SV), VV)))
      }(VV, XV, PV, tV, pV, fV), FX, `${lV.t.RenderSurfaceUnusable}: the renderer didn't open in ${FX/1e3} s`, WX)
    }
    async function rX(VV, XV, PV, tV, pV, fV) {
      if ("function" !== typeof VV.HIV) throw new Error("this core has no set_renderer");
      const IV = await KX(XV, EX, PV, pV, tV, fV);
      try {
        VV.HIV(IV)
      } catch (SV) {
        throw WX(IV), SV
      }
    }

    function WX(VV) {
      try {
        VV.free()
      } catch {}
    }
  },
  39111: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    const tV = {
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
  38997: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => LV,
      g: () => TV,
      k: () => bV,
      n: () => cV
    });
    const tV = 2e3,
      pV = "unavailable";
    let fV = () => Promise.resolve().then((() => PV(2117))),
      IV = null,
      SV = null,
      gV = jV();

    function jV() {
      let VV = () => {};
      return {
        promise: new Promise((XV => {
          VV = () => {
            XV(null)
          }
        })),
        resolve: VV
      }
    }

    function ZV() {
      if (null === IV) {
        const VV = fV();
        IV = VV, VV.then((XV => {
          IV === VV && (SV = XV)
        }), (() => {
          IV === VV && (IV = null)
        }))
      }
      return IV
    }

    function cV() {
      ZV().catch((() => {}))
    }

    function bV() {
      gV.resolve()
    }

    function kV(VV, XV, PV, tV) {
      if (null === VV) return {
        errorKind: XV,
        fingerprint: pV,
        dedupe: `${XV}|${tV}`
      };
      const {
        fingerprint: fV
      } = VV.clientErrorKey(XV, PV, tV);
      return {
        errorKind: XV,
        fingerprint: fV,
        dedupe: fV
      }
    }

    function LV(VV, XV, PV, tV) {
      return null === SV ? tV ? (cV(), kV(null, VV, XV, PV)) : null : kV(SV, VV, XV, PV)
    }
    async function TV(VV, XV, PV) {
      let pV;
      const fV = new Promise((VV => {
        pV = setTimeout((() => {
          VV(null)
        }), tV)
      }));
      try {
        return kV(await Promise.race([ZV(), fV, gV.promise]), VV, XV, PV)
      } catch {
        return kV(null, VV, XV, PV)
      } finally {
        clearTimeout(pV)
      }
    }
  },
  38995: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BUILT_IN_ANIMATIONS_SITE: () => XX,
      CAMERA_DIRECTOR_SITE: () => SX,
      CORE_ERRORS_SITE: () => JV,
      EVENT_OVERFLOW_SITE: () => VX,
      FIRST_VIEW_SITE: () => pX,
      GraphicsLostError: () => fP,
      JOIN_SITE: () => RV,
      LEAVE_SITE: () => MV,
      MAIN_THREAD_SITE: () => fX,
      MODEL_FEED_SITE: () => AV,
      MODEL_POOL_SITE: () => yV,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => ZX,
      NON_FATAL_REPORTS_PER_SESSION: () => WX,
      PREVIEW_ANIMATIONS_SITE: () => mV,
      RENDER_RELOAD_SITE: () => HV,
      REQUEST_DEVICE_SITE: () => IX,
      TEXTURE_NAMES_SITE: () => xV,
      TEXTURE_PACK_FEED_SITE: () => PX,
      TEXTURE_PACK_SWAP_SITE: () => tX,
      TurnstilePageError: () => wP,
      WASM_LOAD_SITE: () => NV,
      countRenderLost: () => mP,
      crashError: () => vX,
      crashReportsSettled: () => RX,
      deviceLossFields: () => HX,
      deviceLossWords: () => AP,
      flushCrashReports: () => JX,
      joinFailureCode: () => nP,
      loadRecoveryCode: () => ZP,
      lokiTransport: () => kX,
      modelFailureCode: () => EP,
      readTrap: () => XP,
      renderLoss: () => HP,
      renderReloadMessage: () => yP,
      reportCameraDirectorFault: () => JP,
      reportCoreErrors: () => yX,
      reportCrash: () => DX,
      reportDataLoadFailure: () => ft,
      reportDisconnect: () => CP,
      reportDroppedRequiredLimits: () => bP,
      reportEventOverflow: () => aP,
      reportFirstViewNoTerrain: () => QP,
      reportFirstViewUnshown: () => oP,
      reportLightFault: () => uP,
      reportLoadRecovery: () => cP,
      reportLoadReload: () => LP,
      reportMainStall: () => hP,
      reportMemoryShed: () => DP,
      reportModelFailure: () => OP,
      reportModelPoolFailure: () => FP,
      reportModelsModuleRetry: () => KP,
      reportNoBackendRetry: () => gP,
      reportPageJoinFailure: () => sP,
      reportReconnectGaveUp: () => lP,
      reportRenderRecovery: () => hX,
      reportRenderReload: () => Pt,
      reportReplayFault: () => GP,
      reportStaleBuildReload: () => St,
      reportStoppedCore: () => tP,
      reportTerrainTextureFailure: () => tt,
      reportTexturePackFeedLoadFailure: () => WP,
      reportTexturePackKeptOut: () => dP,
      reportUnstreamedCoreLoad: () => TP,
      reportUnusedSeat: () => UP,
      reportWorkerLost: () => iP,
      reportWorkerStartTimeout: () => qP,
      reportWorldgenGaveUp: () => vP,
      reportWorldgenLoadFailure: () => rP,
      reportWorldgenWorkerLost: () => zP,
      resetCrashReports: () => MX,
      setCrashAdPreload: () => CX,
      setCrashBackend: () => UX,
      setCrashScreen: () => eX,
      setCrashTransport: () => wX,
      showCrash: () => PP,
      showJoinFailure: () => eP,
      showUnsupported: () => IP,
      unknownSkyWords: () => AX,
      unsupportedCrashScreen: () => SP,
      warmCrashCounts: () => QX
    });
    var tV = PV(1232),
      pV = PV(1579),
      fV = PV(204),
      IV = PV(1559),
      SV = PV(1475),
      gV = PV(2134),
      jV = PV(298),
      ZV = PV(2132),
      cV = PV(5534),
      bV = PV(38997),
      kV = PV(6229),
      LV = PV(39006),
      TV = PV(36253),
      wV = PV(2804),
      nV = PV(36250),
      eV = PV(5678),
      sV = PV(146),
      YV = PV(143),
      UV = PV(2811),
      CV = PV(7962),
      lV = PV(873),
      EV = PV(39012),
      OV = PV(39040),
      FV = PV(39051),
      KV = PV(39056),
      rV = PV(39064),
      WV = PV(38982),
      dV = PV(2732),
      aV = PV(2741),
      iV = PV(39087),
      zV = PV(39045),
      uV = PV(39108),
      vV = PV(39119),
      DV = PV(701),
      BV = PV(5052),
      QV = PV(38707),
      oV = PV(38945),
      hV = PV(38715),
      qV = PV(39124);
    const GV = "[bloxd-wasm-client]",
      JV = "coreErrors",
      NV = "wasmLoad",
      RV = "join",
      MV = "leave",
      AV = "modelFeed",
      yV = "modelWorkerPool",
      xV = "textureNames",
      HV = "renderReload",
      mV = "previewAnimations",
      VX = "eventOverflow",
      XX = "builtInAnimations",
      PX = "texturePackFeed",
      tX = "texturePackSwap",
      pX = "firstView",
      fX = "mainThread",
      IX = "requestDevice",
      SX = "cameraDirector",
      gX = 300,
      jX = 64,
      ZX = 8;
    let cX = 0;
    const bX = new Set,
      kX = (VV, XV) => {
        const PV = lX[VV.kind],
          tV = {
            backend: sX,
            adPreload: YX
          };
        if (null === PV) return void LX(VV, XV, tV, null);
        const pV = (0, bV.e)(PV, VV.message, VV.code, VV.fatal);
        null === pV ? GX("Loki", (async () => {
          LX(VV, XV, tV, await (0, bV.g)(PV, VV.message, VV.code))
        })) : LX(VV, XV, tV, pV)
      };

    function LX(VV, XV, PV, tV) {
      let {
        backend: pV,
        adPreload: fV
      } = PV;
      const {
        kind: IV,
        code: gV,
        site: jV,
        fatal: cV,
        details: bV
      } = VV;
      if (!cV)
        if (null === tV || (0, ZV.b)(tV.errorKind) || bX.has(tV.dedupe)) {
          if (cX >= ZX) return;
          cX++
        } else bX.add(tV.dedupe);
      const kV = {
        ...bV,
        kind: IV,
        code: gV,
        site: jV,
        fatal: String(cV),
        backend: pV
      };
      fV && (kV.adPreload = "true"), null !== tV && (kV.errorKind = tV.errorKind, kV.fingerprint = tV.fingerprint), XV instanceof Error && "string" === typeof XV.stack && (kV.causeStack = XV.stack.slice(0, 2e3)), (0, SV.WT)(vX(VV, XV), kV)
    }
    let TX = kX;

    function wX(VV) {
      const XV = TX;
      return TX = VV, XV
    }
    let nX = () => {};

    function eX(VV) {
      const XV = nX;
      return nX = VV, XV
    }
    let sX = "unpicked",
      YX = !1;

    function UX(VV) {
      sX = VV
    }

    function CX(VV) {
      YX = VV
    }
    const lX = {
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
      EX = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      OX = new Set(["unstreamedLoad"]),
      FX = new Set(["linkCensus", "linksReadAfterView"]);

    function KX(VV) {
      return FX.has(VV) || OX.has(VV)
    }
    let rX = !1;
    const WX = 20,
      dX = new Map;
    let aX = 0,
      iX = 0;
    const zX = new Set,
      uX = new Set;

    function vX(VV, XV) {
      const PV = Object.assign(new Error(`${VV.code}: ${VV.message}`), {
        name: "WasmClientCrash",
        cause: null !== XV && void 0 !== XV ? XV : void 0
      });
      return XV instanceof Error && XV.stack && (PV.stack = XV.stack), PV
    }

    function DX(VV) {
      var XV, tV;
      const {
        kind: pV,
        code: fV,
        site: IV,
        fatal: SV,
        message: jV,
        error: ZV
      } = VV, cV = !1 !== VV.toTransport && !OX.has(pV), bV = !SV && cV && !FX.has(pV), kV = {
        kind: pV,
        code: fV,
        site: IV,
        fatal: SV,
        message: jV,
        details: null !== (XV = VV.details) && void 0 !== XV ? XV : {}
      }, LV = `${fV}@${IV}${void 0===VV.instance?"":`#${VV.instance}`}${SV?"!":""}`, TV = (null !== (tV = dX.get(LV)) && void 0 !== tV ? tV : 0) + 1;
      if (dX.set(LV, TV), 1 === TV && (KX(pV) || qX((() => {
          const XV = VV.countAs;
          void 0 === XV || zX.has(XV.errorKind) ? (0, gV.l)(pV, fV, jV) : (0, gV.h)(XV.errorKind, XV.code, `${XV.error.name}: ${XV.error.message}`)
        }))), void 0 !== VV.countAs && 1 === TV && oX(VV.countAs), TV > 1 ? 0 === (TV & TV - 1) && qX((() => {
          console.warn(`${GV} ${fV} at ${IV} reported ${TV} times`)
        })) : bV && aX >= WX ? qX((() => {
          console.warn(`${GV} ${pV} ${fV} at ${IV}: ${jV} (not sent: the session's ${WX} went)`, kV.details, null !== ZV && void 0 !== ZV ? ZV : "")
        })) : (bV && aX++, function(VV, XV, tV, pV) {
          var fV, IV;
          const {
            kind: SV,
            code: jV,
            site: ZV,
            fatal: cV,
            message: bV,
            details: kV
          } = VV;
          qX((() => {
            (cV ? console.error : console.warn)(`${GV} ${SV} ${jV} at ${ZV}: ${bV}`, kV, null !== XV && void 0 !== XV ? XV : "")
          }));
          const LV = EX[SV],
            TV = null !== (fV = null !== (IV = lX[SV]) && void 0 !== IV ? IV : LV) && void 0 !== fV ? fV : null;
          pV || null === TV || BX((async () => {
            const {
              reportCappedWasmFailure: XV,
              reportUncappedWasmFailure: tV,
              reportWasmFailure: pV
            } = await PV.e(230).then((() => PV(36243))), fV = FX.has(SV) ? tV : void 0 === LV ? pV : XV, IV = function(VV) {
              let {
                kind: XV,
                site: PV,
                fatal: tV,
                details: pV
              } = VV;
              if ("crash" !== XV) return;
              return {
                ...pV,
                site: PV,
                fatal: String(tV)
              }
            }(VV), ZV = () => {
              void 0 === IV ? fV(TV, bV, jV) : fV(TV, bV, jV, IV)
            };
            KX(SV) ? (0, gV.c)(ZV) : ZV()
          }));
          tV && qX((() => {
            TX(VV, XV)
          }))
        }(kV, ZV, cV, void 0 !== VV.countAs)), SV) {
        var wV;
        const XV = null !== (wV = VV.screen) && void 0 !== wV ? wV : {
          text: (0, vV.f)(kV, !0),
          reload: !0,
          stillBlocked: null
        };
        qX((() => {
          nX(XV)
        }))
      }
      return kV
    }

    function BX(VV) {
      GX("counts", (async () => {
        const {
          peekVisitSessionId: XV
        } = await Promise.resolve().then((() => PV(717)));
        null !== XV() && (await VV(), rX = !0)
      }))
    }

    function QX() {
      Promise.all([Promise.resolve().then((() => PV(717))), PV.e(230).then((() => PV(36243)))]).catch((VV => {
        console.warn(`${GV} the counts' modules didn't load ahead`, VV)
      }))
    }

    function oX(VV) {
      zX.has(VV.errorKind) || (zX.add(VV.errorKind), BX((async () => {
        const {
          reportClientError: XV
        } = await Promise.resolve().then((() => PV(2114)));
        XV(VV.errorKind, VV.error, VV.code, !0, void 0, VV.fields)
      })))
    }

    function hX(VV, XV) {
      GX("render_lost", (async () => {
        const [{
          reportClientError: tV
        }, {
          CAPPED_COUNTS_VISIT_CAP: pV
        }] = await Promise.all([Promise.resolve().then((() => PV(2114))), PV.e(230).then((() => PV(36243)))]);
        tV("render_lost", XV, VV, !0, pV)
      }))
    }

    function qX(VV) {
      try {
        VV()
      } catch (XV) {
        try {
          console.warn(`${GV} could not send a report`, XV)
        } catch {}
      }
    }

    function GX(VV, XV) {
      try {
        const PV = XV().catch((XV => {
          console.warn(`${GV} could not send the report to ${VV}`, XV)
        })).finally((() => {
          uX.delete(PV)
        }));
        uX.add(PV)
      } catch (PV) {
        console.warn(`${GV} could not send the report to ${VV}`, PV)
      }
    }
    async function JX(VV) {
      let XV;
      (0, bV.k)();
      const PV = new Promise((PV => {
        XV = setTimeout(PV, VV)
      }));
      await Promise.race([NX(), PV]), clearTimeout(XV)
    }
    async function NX() {
      if (await Promise.allSettled([...uX]), rX) try {
        const {
          flushClientAnalyticsEvents: VV
        } = await Promise.resolve().then((() => PV(1780)));
        await VV()
      } catch (VV) {
        console.warn(`${GV} could not send the counts`, VV)
      }
    }
    async function RX() {
      for (; uX.size > 0;) await Promise.allSettled([...uX])
    }

    function MX() {
      dX.clear(), aX = 0, rX = !1, cX = 0, bX.clear(), iX = 0, zX.clear(), (0, LV.v)()
    }

    function AX(VV) {
      const XV = "object" === typeof VV && null !== VV ? VV.type : VV;
      return "string" !== typeof XV ? "sky not named" : `sky ${JSON.stringify(Array.from(XV).slice(0,jX).join(""))}`
    }

    function yX(VV, XV, PV, tV) {
      iX += XV;
      for (const {
          code: SV,
          detail: gV
        }
        of VV) {
        var pV, fV, IV;
        const VV = (0, kV.qe)(SV),
          XV = (0, LV.j)(SV, gV),
          jV = XV ? "CORE-RenderLinkPending" : `CORE-${VV}`,
          ZV = (0, LV.b)(SV, gV),
          cV = null === tV || void 0 === tV ? void 0 : tV(SV, gV),
          bV = void 0 !== (null === ZV || void 0 === ZV ? void 0 : ZV.gpuDetails),
          wV = bV ? null === (pV = (0, YV.t)()) || void 0 === pV ? void 0 : pV.renderer : void 0,
          nV = bV ? ` ${(0,LV.o)()}` : "",
          eV = Array.from([wV && `gpu ${(0,TV.b)(wV)}`, cV].filter(Boolean).join("; ")).slice(0, gX).join(""),
          sV = `core error ${VV}${null!==(fV=null===ZV||void 0===ZV?void 0:ZV.words)&&void 0!==fV?fV:""}${nV}${eV?`: ${eV}`:""}`,
          UV = {
            errorCode: String(SV),
            detail: String(gV),
            droppedBefore: String(iX),
            wasmBuild: PV.wasm,
            clientVersion: PV.client,
            ...null === ZV || void 0 === ZV ? void 0 : ZV.gpuDetails,
            ...HX(SV, gV)
          };
        null !== ZV && (0, LV.u)(ZV) ? qX((() => {
          console.warn(`${GV} coreError ${jV}: ${sV} (not sent: the session's render warnings of its kind went)`, UV)
        })) : xX(SV) ? qX((() => {
          console.warn(`${GV} coreError ${jV}: ${sV} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, UV)
        })) : DX({
          kind: XV ? "recovered" : VP(SV, gV),
          code: jV,
          site: JV,
          fatal: !1,
          message: sV,
          details: UV,
          instance: null !== (IV = null === ZV || void 0 === ZV ? void 0 : ZV.instance) && void 0 !== IV ? IV : mX(SV, gV)
        })
      }
    }

    function xX(VV) {
      if (VV !== kV.J.AudioUnknownSound && VV !== kV.J.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: XV,
        lobbyName: PV
      } = (0, IV.d)();
      return null !== XV && (!!(0, tV.k)(XV) || VV === kV.J.AudioUnknownSound && (0, pV.f)(XV, PV))
    }

    function HX(VV, XV) {
      if (VV !== kV.J.RenderDeviceLost) return;
      const PV = XV >>> kV.P.LINKS_IN_FLIGHT_SHIFT & kV.P.LINKS_IN_FLIGHT_MAX,
        tV = XV >>> kV.P.OLDEST_LINK_SHIFT & kV.P.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(PV),
        oldestLinkMs: String(tV * kV.P.OLDEST_LINK_UNIT_MS)
      }
    }

    function mX(VV, XV) {
      return VV === kV.J.RenderDeviceLost && 0 !== (XV & kV.P.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function VP(VV, XV) {
      return VV === kV.J.JobsHeapGaveUp ? "meshHeap" : (0, LV.k)(VV, XV) ? "linksReadAfterView" : (0, LV.f)(VV, XV) ? "linkCensus" : "coreError"
    }

    function XP(VV) {
      return (0, QV.h)(VV instanceof oV.d ? VV.trap : VV, dV.D, dV.ab)
    }

    function PP(VV, XV, PV) {
      return pP(VV, XV, PV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function tP(VV, XV, PV) {
      return pP(VV, XV, PV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function pP(VV, XV, PV, tV, pV) {
      let {
        memoryDetails: fV = {},
        memoryStep: IV
      } = tV;
      const {
        code: SV,
        details: gV,
        message: jV
      } = (0, EV.R)(VV, XV), ZV = [];
      Object.assign(gV, (0, hV.d)(VV.error)), null !== PV && (gV.trapKind = PV.kind, null !== PV.panic && (gV.panic = (0, QV.f)(PV.panic)), PV.refusedBytes > 0 && (gV.refusedAllocation = String(PV.refusedBytes)), ZV.push((0, QV.j)(PV.kind, PV.refusedBytes))), void 0 !== IV && ZV.push(`memory=${IV}`);
      const cV = VV.error instanceof fP;
      return cV && (0, DV.B)(), DX({
        kind: "crash",
        code: SV,
        site: VV.site,
        fatal: pV,
        message: [...ZV, jV].join("; "),
        details: {
          ...gV,
          ...fV,
          ...void 0 === IV ? {} : {
            memoryStep: IV
          }
        },
        error: VV.error,
        screen: cV ? SP("graphicsLost") : void 0
      })
    }
    class fP extends Error {}

    function IP(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== VV && (0, DV.B)(), DX({
        kind: "unsupported",
        code: XV,
        site: NV,
        fatal: !0,
        message: PV,
        details: {
          ...tV,
          cause: VV,
          status: XV
        },
        screen: SP(VV)
      })
    }

    function SP(VV) {
      const XV = (0, fV.q)(sV.siteUsed),
        PV = (0, vV.s)(VV, XV),
        tV = "noContext" === VV || "graphicsLost" === VV ? (0, vV.k)(VV, XV) : null;
      return {
        text: PV,
        reload: "general:tryAgain" === PV.confirm,
        stillBlocked: tV
      }
    }

    function gP(VV, XV, PV) {
      return DX({
        kind: "recovered",
        code: "reprobed" === VV ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: NV,
        fatal: !1,
        message: PV,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: XV,
          step: VV
        }
      })
    }
    const jP = 9;

    function ZP(VV) {
      const XV = "recovered" === VV.outcome ? "recovered" : "gave_up",
        PV = "load" === VV.step ? `wasm_load_${XV}${VV.oom?"_oom":""}` : `no_context_${XV}`;
      return "recovered" === VV.outcome ? `${PV}_t${Math.min(VV.tries,jP)}` : "load" === VV.step ? `${PV}_${VV.stage}` : PV
    }

    function cP(VV) {
      const {
        step: XV,
        outcome: PV,
        tries: tV,
        detail: pV,
        details: fV = {}
      } = VV, IV = "load" === VV.step ? {
        stage: VV.stage,
        ...VV.oom ? {
          oom: "true"
        } : {}
      } : {};
      return DX({
        kind: "recovered",
        code: ZP(VV),
        site: NV,
        fatal: !1,
        message: pV,
        details: {
          ...fV,
          step: XV,
          outcome: PV,
          tries: String(tV),
          ...IV
        }
      })
    }

    function bP(VV) {
      return DX({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: IX,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: VV.join(",")
        }
      })
    }
    const kP = "reload=wasm";

    function LP(VV, XV, PV) {
      return DX({
        kind: "unsupported",
        code: XV,
        site: NV,
        fatal: !1,
        message: [kP, PV].join("; "),
        details: {
          cause: VV,
          status: XV,
          fallback: "wasmReload"
        }
      })
    }

    function TP() {
      const {
        code: VV,
        message: XV
      } = BV.e;
      return DX({
        kind: "unstreamedLoad",
        code: VV,
        site: NV,
        fatal: !1,
        message: XV
      })
    }
    class wP extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function nP(VV) {
      return VV instanceof KV.j ? 0 === VV.code ? "JOIN-matchmake" : `JOIN-${VV.code}` : VV instanceof KV.c ? 0 === VV.code ? `JOIN-${VV.stage}` : `JOIN-${VV.stage}-${VV.code}` : VV instanceof FV.d ? "JOIN-gameCode" : VV instanceof wP ? "JOIN-turnstilePage" : VV instanceof KV.t ? "JOIN-trafficCheck" : VV instanceof CV.h ? "JOIN-timeout" : "JOIN-network"
    }

    function eP(VV, XV) {
      const PV = (0, hV.k)(VV),
        tV = {
          wasmBuild: XV.wasm,
          clientVersion: XV.client
        },
        pV = VV instanceof wP ? {
          text: (0, vV.n)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        fV = (0, rV.d)(VV),
        IV = "expected" !== fV;
      return DX({
        kind: "join",
        code: nP(VV),
        site: RV,
        fatal: !0,
        message: PV,
        details: tV,
        error: VV,
        screen: pV,
        toTransport: IV,
        instance: fV
      })
    }

    function sP(VV, XV, PV) {
      var tV;
      const pV = (0, rV.d)(VV),
        fV = {
          cause: (VV instanceof KV.c || VV instanceof KV.j) && null !== (tV = VV.serverText) && void 0 !== tV ? tV : "",
          sinceJoinStart: (0, UV.e)(PV.sinceJoinStartMs),
          game: PV.game,
          ...(0, UV.k)(),
          wasmBuild: XV.wasm,
          clientVersion: XV.client
        };
      return DX({
        kind: "pageJoin",
        code: nP(VV),
        site: RV,
        fatal: !1,
        message: (0, hV.k)(VV),
        details: fV,
        error: VV,
        toTransport: "unrecognised" === pV,
        instance: pV
      })
    }
    const YP = {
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

    function UP(VV, XV) {
      let {
        unused: PV,
        answered: tV,
        hG: pV
      } = VV;
      const {
        code: fV,
        message: IV
      } = YP[PV], SV = {
        unused: PV,
        answered: String(tV),
        hG: String(pV),
        wasmBuild: XV.wasm,
        clientVersion: XV.client
      };
      return DX({
        kind: "seat",
        code: fV,
        site: RV,
        fatal: !1,
        message: IV,
        details: SV
      })
    }

    function CP(VV, XV, PV) {
      var tV;
      let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (tV = VV.name) && void 0 !== tV ? tV : String(VV.code);
      const fV = {
          closeCode: String(VV.code),
          recognised: String(null !== VV.name),
          closeReason: PV.closeReason,
          sinceJoined: (0, UV.e)(PV.sinceJoinedMs),
          game: PV.game,
          ...(0, UV.k)(),
          wasmBuild: XV.wasm,
          clientVersion: XV.client
        },
        IV = null === VV.name && !(0, UV.i)(VV.code);
      return DX({
        kind: "disconnect",
        code: pV,
        site: MV,
        fatal: !1,
        message: "Left room",
        details: fV,
        toTransport: IV
      })
    }

    function lP(VV, XV) {
      const PV = {
        ...(0, wV.n)(VV),
        wasmBuild: XV.wasm,
        clientVersion: XV.client
      };
      return DX({
        kind: "disconnect",
        code: `reconnect-${VV.reason}`,
        site: RV,
        fatal: !1,
        message: "Reconnect failed",
        details: PV
      })
    }

    function EP(VV) {
      return VV.error instanceof aV.c ? `MODEL-${VV.error.status}` : VV.error instanceof iV.k ? "MODEL-ring" : "MODEL-network"
    }

    function OP(VV, XV) {
      const PV = EP(VV),
        tV = `model file ${VV.file} ${VV.startup?"(startup) ":""}could not load`,
        pV = {
          file: String(VV.file),
          url: VV.url,
          wasmBuild: XV.wasm,
          clientVersion: XV.client
        };
      return DX({
        kind: VV.startup ? "model" : "modelLate",
        code: PV,
        site: AV,
        fatal: VV.startup,
        message: tV,
        details: pV,
        error: VV.error
      })
    }

    function FP(VV, XV) {
      const PV = {
        wasmBuild: XV.wasm,
        clientVersion: XV.client
      };
      return DX({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: yV,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: PV,
        error: VV
      })
    }

    function KP(VV, XV, PV) {
      const tV = {
        delayMs: String(XV),
        wasmBuild: PV.wasm,
        clientVersion: PV.client
      };
      VV instanceof aV.c && (tV.status = String(VV.status));
      return DX({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: yV,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: tV,
        error: VV
      })
    }

    function rP(VV, XV) {
      const PV = {
        wasmBuild: XV.wasm,
        clientVersion: XV.client
      };
      return DX({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: EV.M,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: PV,
        error: VV
      })
    }

    function WP(VV, XV) {
      const PV = {
        wasmBuild: XV.wasm,
        clientVersion: XV.client
      };
      return DX({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: PX,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: PV,
        error: VV
      })
    }

    function dP(VV, XV, PV, tV) {
      const pV = {
        wasmBuild: tV.wasm,
        clientVersion: tV.client
      };
      return DX({
        kind: "texturePackKeptOut",
        code: (0, cV.h)("wasm", VV, XV),
        site: tX,
        fatal: !1,
        message: XV.detail,
        details: pV,
        error: PV
      })
    }

    function aP(VV, XV) {
      const {
        frames: PV,
        acks: tV,
        mask: pV,
        outcome: fV
      } = VV, IV = {
        frames: String(PV),
        acks: String(tV),
        mask: String(pV),
        outcome: null !== fV && void 0 !== fV ? fV : "resynced",
        wasmBuild: XV.wasm,
        clientVersion: XV.client
      };
      return DX({
        kind: "recovered",
        code: "rejoined" === fV ? "CORE-eventOverflowRejoin" : "failed" === fV ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: VX,
        fatal: !1,
        message: `the event buffer refused records in ${PV} frames`,
        details: IV
      })
    }

    function iP(VV, XV, PV) {
      return DX({
        kind: "recovered",
        code: "CORE-workerLost",
        site: VV,
        fatal: !1,
        message: `a ${VV} worker was lost`,
        details: {
          reason: XV,
          wasmBuild: PV.wasm,
          clientVersion: PV.client
        }
      })
    }

    function zP(VV, XV, PV, tV) {
      const pV = {
          reason: VV,
          pageBuild: tV.build,
          pageAgeMin: String(Math.floor(tV.ageMs / 6e4)),
          wasmBuild: PV.wasm,
          clientVersion: PV.client
        },
        fV = XV ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return DX({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: EV.M,
        fatal: !1,
        message: fV,
        details: pV
      })
    }

    function uP(VV, XV, PV) {
      const tV = {
        wasmBuild: PV.wasm,
        clientVersion: PV.client
      };
      return DX({
        kind: "recovered",
        code: VV,
        site: EV.v,
        fatal: !1,
        message: XV,
        details: tV
      })
    }

    function vP(VV, XV) {
      const PV = {
        lastReason: VV,
        wasmBuild: XV.wasm,
        clientVersion: XV.client
      };
      return DX({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: EV.M,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: PV
      })
    }

    function DP(VV, XV, PV) {
      return DX({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: EV.t,
        fatal: !1,
        message: `${(0,WV.C)(VV)}: the session shed load`,
        details: {
          cause: VV,
          ...XV,
          wasmBuild: PV.wasm,
          clientVersion: PV.client
        }
      })
    }

    function BP(VV, XV, PV, tV) {
      var pV, fV;
      return {
        game: VV,
        cause: XV,
        census: null === PV ? "none" : JSON.stringify(PV),
        gpu: null !== (pV = null === (fV = (0, YV.t)()) || void 0 === fV ? void 0 : fV.renderer) && void 0 !== pV ? pV : "",
        browser: (0, LV.o)(),
        wasmBuild: tV.wasm,
        clientVersion: tV.client
      }
    }

    function QP(VV, XV, PV, tV) {
      const pV = (0, LV.q)(),
        fV = {
          ...BP(VV, XV, PV, tV),
          renderWarned: String(pV)
        },
        IV = `first view drew no whole terrain in ${zV.h/1e3} s, ${XV}${pV?", render warned":""}`;
      return DX({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: pX,
        fatal: !1,
        message: IV,
        details: fV
      })
    }

    function oP(VV, XV, PV, tV, pV) {
      const fV = {
          ...BP(VV, PV.cause, tV, pV),
          waitedMs: String(Math.round(XV.waitedMs)),
          visibleMs: String(Math.round(XV.visibleMs)),
          drawnMs: String(Math.round(XV.drawnMs)),
          frames: String(XV.frames),
          renderPending: String(PV.renderPending),
          viewWait: null === PV.wait ? "none" : PV.wait.slice(0, 6).join(",")
        },
        IV = (0, OV.j)(XV, PV);
      return DX({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: pX,
        fatal: !1,
        message: IV,
        details: fV
      })
    }

    function hP(VV, XV, PV, tV, pV) {
      const fV = (0, nV.f)(),
        IV = (0, nV.b)(VV, XV, PV, tV, fV),
        SV = {
          gpuModel: fV,
          wasmBuild: pV.wasm,
          clientVersion: pV.client
        };
      return DX({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: fX,
        fatal: !1,
        message: IV,
        details: SV
      })
    }

    function qP(VV, XV, PV) {
      return DX({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: VV,
        fatal: !1,
        message: `a ${VV} worker did not start`,
        details: {
          waitedMs: String(Math.round(XV)),
          wasmBuild: PV.wasm,
          clientVersion: PV.client
        }
      })
    }

    function GP(VV, XV, PV) {
      return DX({
        kind: "recovered",
        code: "CORE-replayFault",
        site: VV,
        fatal: !1,
        message: `the replay's ${VV} failed`,
        details: {
          wasmBuild: PV.wasm,
          clientVersion: PV.client
        },
        error: XV
      })
    }

    function JP(VV, XV) {
      const PV = {
          wasmBuild: XV.wasm,
          clientVersion: XV.client
        },
        tV = VV instanceof Error ? VV.message : String(VV);
      return DX({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: SX,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: PV,
        instance: tV,
        error: VV
      })
    }
    const NP = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function RP(VV) {
      if (0 === VV) return "none";
      const XV = [60, 600, 3600].find((XV => VV < XV));
      return void 0 === XV ? "ge3600" : `lt${XV}`
    }

    function MP(VV, XV) {
      return null === VV ? "unbound" : (0, eV.l)(XV - VV)
    }

    function AP(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (VV & kV.P.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (VV & kV.P.LINKS_RUNNING) ? "links running" : "", `frames ${(0,TV.b)(RP(VV&kV.P.FRAMES))}`, `up ${(0,TV.b)(MP(XV,PV))}`].filter(Boolean).join(", ")
    }

    function yP(VV, XV, PV) {
      const tV = "lost" === XV && void 0 !== PV ? ` (${PV})` : "";
      return `the ${VV} ${NP[XV]}${tV}`
    }
    const xP = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function HP(VV, XV, PV, tV) {
      var pV;
      let {
        restoreLost: fV = !1,
        adapterRemembered: IV = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, SV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const gV = null === PV || void 0 === PV ? void 0 : PV.message,
        jV = "pipeline_failed" === XV ? XV : PV instanceof lV.d ? "timeout" : (0, eV.s)("frames_refused" === XV, "string" === typeof gV ? gV : ""),
        ZV = null === tV.boundAtMs ? "unbound" : `up${(0,eV.h)(SV-tV.boundAtMs)}`,
        cV = null === tV.adapter ? "no adapter" : (0, eV.r)(tV.adapter),
        bV = `${!0===tV.indirectHangs?" ih":""}${!0===tV.restoresSkipped?" nr":""}${fV?" rl":""}${IV?" ar":""}`,
        kV = `${jV} ${(0,lV.f)()?"hidden":"visible"} ${ZV}${bV} ${cV}`;
      if ("webgpu" !== VV || "lost" !== XV && "frames_refused" !== XV) return {
        detail: kV,
        count: void 0
      };
      return {
        detail: kV,
        count: {
          errorKind: "render_lost",
          error: new Error(kV),
          code: (0, eV.A)(jV, null !== (pV = tV.boundAtMs) && void 0 !== pV ? pV : SV, SV).code,
          fields: {
            renderBackend: qV.b.webgpu
          }
        }
      }
    }

    function mP(VV, XV, PV) {
      const {
        count: tV
      } = HP("webgpu", VV, XV, PV);
      void 0 !== tV && oX(tV)
    }
    const Vt = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Xt(VV) {
      var XV;
      return null !== (XV = VV instanceof Error ? VV.reason : void 0) && void 0 !== XV ? XV : ""
    }

    function Pt(VV, XV, tV) {
      var pV, fV, IV, SV, gV;
      let {
        from: ZV,
        cause: cV = "lost",
        restoreLost: bV = !1,
        adapterRemembered: kV = !1,
        error: wV,
        context: nV = xP,
        session: YV = Vt
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, UV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: CV,
        count: lV
      } = HP(VV, cV, wV, nV, {
        restoreLost: bV,
        adapterRemembered: kV
      }, UV), EV = {
        reloadFrom: null !== ZV && void 0 !== ZV ? ZV : "",
        losses: String(XV),
        cause: cV,
        detail: CV,
        vendor: null !== (pV = null === (fV = nV.adapter) || void 0 === fV ? void 0 : fV.vendor) && void 0 !== pV ? pV : "",
        architecture: null !== (IV = null === (SV = nV.adapter) || void 0 === SV ? void 0 : SV.architecture) && void 0 !== IV ? IV : "",
        indirectHangs: String(nV.indirectHangs),
        restoresSkipped: String(nV.restoresSkipped),
        restoreLost: String(bV),
        adapterRemembered: String(kV),
        lossReason: Xt(wV),
        samples: String(YV.samples),
        sunShadows: String(YV.sunShadows),
        renderDistance: String(YV.renderDistance),
        gpuFamily: null !== (gV = (0, jV.e)()) && void 0 !== gV ? gV : "",
        browser: (0, LV.o)(),
        siteUsed: sV.siteUsed,
        wasmBuild: tV.wasm,
        clientVersion: tV.client
      }, OV = "webgpu" !== VV && void 0 !== ZV ? function(VV, XV, PV, tV) {
        return `: ${VV}, ${XV?"restore lost":"not restored"}, up ${(0,TV.b)(MP(PV,tV))}`
      }(ZV, bV, nV.boundAtMs, UV) : "", FV = `${yP(VV,cV)}${OV}`, KV = DX({
        kind: "recovered",
        code: "CORE-renderLost",
        site: HV,
        fatal: !1,
        message: FV,
        details: EV,
        error: wV,
        countAs: lV
      });
      return GX("ga", (async () => {
        const {
          logError: XV
        } = await Promise.resolve().then((() => PV(4548))), tV = `${eV.d["webgpu"===VV?"WebGPU":"WebGL2"]}\n Error: ${CV}`;
        XV("warning", tV), XV("error", tV)
      })), KV
    }

    function tt(VV, XV) {
      var PV, tV;
      const pV = null === VV.name ? "TEXTURE-sources" : null === VV.url ? "TEXTURE-nourl" : VV.error instanceof uV.e ? `TEXTURE-${VV.error.status}` : "TEXTURE-network",
        fV = null === VV.name ? "terrain textures could not load" : `terrain texture ${VV.name} could not load`,
        IV = {
          texture: null !== (PV = VV.name) && void 0 !== PV ? PV : "",
          url: null !== (tV = VV.url) && void 0 !== tV ? tV : "",
          wasmBuild: XV.wasm,
          clientVersion: XV.client
        };
      return DX({
        kind: "terrainTexture",
        code: pV,
        site: EV.J,
        fatal: !1,
        message: fV,
        details: IV,
        error: VV.error
      })
    }
    const pt = {
      previewAnimations: {
        site: mV,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: XX,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function ft(VV, XV, PV, tV) {
      const {
        site: pV,
        prefix: fV,
        name: IV
      } = pt[VV], {
        stage: SV,
        error: gV
      } = PV;
      return DX({
        kind: VV,
        code: "decode" === SV ? null === gV ? `${fV}-decode` : `${fV}-trap` : gV instanceof aV.c ? `${fV}-${gV.status}` : `${fV}-network`,
        site: pV,
        fatal: !1,
        message: "decode" === SV ? `${IV} did not decode` : `${IV} could not load`,
        details: {
          url: XV,
          wasmBuild: tV.wasm,
          clientVersion: tV.client
        },
        error: gV
      })
    }
    const It = "staleBuild";

    function St(VV, XV, PV) {
      const tV = {
          failedSite: VV.site,
          url: VV.url,
          from: VV.from,
          sameBuild: String(VV.from === XV),
          reloadMs: String(Math.max(0, Date.now() - VV.at)),
          wasmBuild: PV.wasm,
          clientVersion: PV.client
        },
        pV = `reloaded into a newer build after ${VV.site} failed to load: ${VV.error}`;
      return DX({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: It,
        fatal: !1,
        message: pV,
        details: tV
      })
    }
  },
  39045: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      h: () => pV,
      k: () => IV,
      o: () => gV
    });
    var tV = PV(6234);
    const pV = 3e4,
      fV = 900;

    function IV(VV, XV) {
      const PV = null === VV ? 0 : XV - VV;
      return PV <= fV ? PV : 0
    }
    class SV {
      constructor(VV) {
        this.gc = VV, this.waitedMs = 0, this.lastMs = null
      }
      frame(VV, XV) {
        return !!XV || (this.waitedMs += IV(this.lastMs, VV), this.lastMs = VV, !(this.waitedMs < pV) && (this.gc(), !0))
      }
    }

    function gV(VV, XV) {
      return 0 === (VV & tV.bb.ChunkRequested) ? "no_chunk_request" : 0 === (VV & tV.bb.ChunkStored) ? "chunk_not_stored" : 0 === (VV & tV.bb.MeshLanded) ? "not_meshed" : null === XV ? "no_frame_drawn" : 0 === XV.terrainParts ? "no_terrain_parts" : XV.terrainCompiling > 0 ? "terrain_compiling" : XV.terrainOpaque + XV.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39040: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      h: () => IV,
      j: () => ZV
    });
    var tV = PV(207),
      pV = PV(39045);
    const fV = ["view", "startup", "skipped"];

    function IV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
      return 0 === VV.clientWidth || 0 === VV.clientHeight || 0 === XV.width || 0 === XV.height
    }

    function SV(VV) {
      if (null === VV) return "none";
      const [XV, PV, tV, pV] = VV, fV = [
        ["link", XV],
        ["terrain", PV],
        ["Zg", tV],
        ["other", pV]
      ];
      let IV = "none",
        SV = 0;
      for (const [gV, jV] of fV) jV > SV && (IV = gV, SV = jV);
      return IV
    }
    class gV {
      constructor(VV) {
        this.gap = VV, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(VV, XV) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = VV, XV || this.pageShown(VV))
      }
      pageShown(VV) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = VV, this.gap.restart(VV))
      }
      animationFrame(VV, XV, PV) {
        !this.open || null === this.visibleFromMs || VV <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === XV ? this.gap.paced() : "skipped" === XV ? this.undrawn.skipped++ : "none" === XV && this.undrawn[PV ? "startup" : "view"]++)
      }
      frame(VV) {
        this.open && (this.drawnMs += (0, pV.k)(this.lastFrameMs, VV), this.lastFrameMs = VV, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(VV, XV) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const PV = null === this.visibleFromMs ? null : this.gap.words(!1, XV);
        return this.gap.stop(), {
          end: VV,
          waitedMs: Math.max(XV - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(XV - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: PV
        }
      }
    }

    function jV(VV) {
      return VV < 5e3 ? "brief" : VV < 15e3 ? "short" : VV < 6e4 ? "long" : "very_long"
    }

    function ZV(VV, XV) {
      var PV, pV;
      const IV = [...null === VV.page ? [] : VV.page.split(" "), ...fV.filter((XV => VV.undrawn[XV] > 0)).map((VV => `undrawn:${VV}`)), ...XV.canvasEmpty ? ["canvas:empty"] : []],
        gV = [
          ["", `first view unshown, ${XV.cause}, ended ${VV.end}`],
          [", ", 0 === VV.visibleMs ? "visible none" : `visible ${jV(VV.visibleMs)}`],
          [", ", 0 === VV.frames ? "no frames" : `drew ${jV(VV.drawnMs)}`], ...IV.map(((VV, XV) => [0 === XV ? ", " : " ", VV])), [", ", `waited ${jV(VV.waitedMs)}`],
          [", ", XV.bound ? "bound" : "unbound"], ...XV.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", XV.startupLoaded ? "startup in" : "startup out"],
          [", ", XV.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${SV(XV.wait)}${(null!==(PV=null===(pV=XV.wait)||void 0===pV?void 0:pV[4])&&void 0!==PV?PV:0)>0?" gapped":""}`]
        ];
      let ZV = "";
      for (const [fV, SV] of gV) {
        const VV = ZV + fV + SV;
        if (VV.length > tV._) break;
        ZV = VV
      }
      return ZV
    }
  },
  39051: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      f: () => nV,
      g: () => TV,
      h: () => wV,
      k: () => bV,
      l: () => kV,
      o: () => ZV,
      s: () => cV,
      v: () => LV
    });
    class tV extends Error {
      constructor(VV) {
        super(`the join's code did not load: ${VV instanceof Error?VV.message:String(VV)}`, {
          cause: VV
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === VV || void 0 === VV ? void 0 : VV.request
      }
    }
    let pV = null,
      fV = null,
      IV = null;
    const SV = [];
    let gV = null;

    function jV(VV, XV) {
      try {
        VV(XV)
      } catch (PV) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", PV)
      }
    }

    function ZV() {
      return gV
    }

    function cV(VV) {
      SV.push(VV), null !== gV && jV(VV, gV)
    }

    function bV(VV) {
      return pV ??= Promise.all([PV.e(89), PV.e(119), PV.e(92), PV.e(174), PV.e(95), PV.e(236), PV.e(268), PV.e(118), PV.e(256), PV.e(136), PV.e(259), PV.e(98), PV.e(322), PV.e(235), PV.e(97), PV.e(53), PV.e(186), PV.e(222), PV.e(224), PV.e(295), PV.e(137), PV.e(110), PV.e(73)]).then((() => PV(44947))).then((XV => {
        XV.loadAudio(VV), gV = XV;
        for (const VV of SV) jV(VV, XV);
        return XV
      })).catch((VV => {
        throw pV = null, VV
      })), pV
    }
    async function kV(VV, XV) {
      try {
        const PV = await bV(VV);
        await PV.loadClientGame(XV)
      } catch (PV) {
        throw new tV(PV)
      }
    }

    function LV(VV, XV) {
      fV = {
        running: VV,
        shell: XV
      }
    }

    function TV() {
      return IV
    }
    async function wV(VV) {
      const XV = fV;
      if ((null === XV || void 0 === XV ? void 0 : XV.running) !== VV) throw new Error("the core's session has ended");
      const PV = await bV(XV.shell.audio).catch((VV => {
        throw new tV(VV)
      }));
      if (null !== IV) return IV;
      if (fV !== XV || VV.isStopped) throw new Error("the core stopped while the game code loaded");
      if (IV = PV.startGameHost(VV, XV.shell), null === IV) throw new Error("the core's shared tables didn't read, so the game can't start");
      return IV
    }

    function nV() {
      null !== IV && (null !== gV ? gV.endGameHost(IV) : IV.closeGame()), IV = null, fV = null
    }
  },
  38941: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    const tV = {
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
  39056: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV,
      d: () => fV,
      g: () => IV,
      i: () => pV,
      j: () => kV,
      l: () => ZV,
      n: () => gV,
      p: () => bV,
      t: () => cV,
      v: () => SV
    });
    var tV = PV(2163);
    const pV = new Uint8Array([12]),
      fV = 2e3,
      IV = 257;

    function SV(VV) {
      const XV = new Uint8Array(4);
      return new DataView(XV.buffer).setUint32(0, VV, !0), XV
    }
    class gV extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class jV extends Error {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(VV), this.stage = XV, this.code = PV, this.serverText = tV, this.socketOpened = pV, this.name = "JoinError"
      }
    }
    class ZV extends Error {
      constructor(VV) {
        super(VV), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class cV extends Error {
      constructor(VV) {
        super((0, tV.i)(VV), {
          cause: VV
        }), this.name = "TrafficCheckError"
      }
    }
    class bV extends Error {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(VV, {
          cause: PV
        }), this.networkLost = XV, this.httpStatus = tV, this.name = "SeatRequestError"
      }
    }
    class kV extends Error {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(VV), this.code = XV, this.serverText = PV, this.name = "MatchmakeError"
      }
    }
  },
  39064: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => kV,
      d: () => bV,
      f: () => LV
    });
    var tV = PV(4067),
      pV = PV(2811),
      fV = PV(39068),
      IV = PV(7962),
      SV = PV(39071),
      gV = PV(39056),
      jV = PV(39077);
    const ZV = "seat reservation expired.",
      cV = "early_leave";

    function bV(VV) {
      if (VV instanceof IV.h) return "expected";
      if (VV instanceof gV.p) return VV.networkLost ? "expected" : "unrecognised";
      if (VV instanceof gV.c) {
        if ("closed" === VV.stage && (0 === VV.code || (0, pV.i)(VV.code))) return "expected";
        if ("roomError" === VV.stage && (VV.serverText === ZV || VV.serverText === cV)) return "expected"
      }
      return VV instanceof gV.c || VV instanceof gV.j ? null === (0, SV.g)(VV.code).name ? "unrecognised" : "known" : (0, tV.e)(VV) ? "expected" : VV instanceof gV.t || VV instanceof jV.c ? "known" : "unrecognised"
    }

    function kV(VV) {
      return VV instanceof IV.h ? "timedOut" : "expected" !== bV(VV) || (0, tV.e)(VV) || VV instanceof gV.c && 1001 === VV.code ? void 0 : "failed"
    }

    function LV(VV) {
      return VV instanceof gV.c && "attach" !== VV.stage ? (0, fV.e)(VV, "closed" !== VV.stage || VV.socketOpened ? "socket" : "socket_unopened") : VV instanceof gV.p ? {
        at: "seat_lost",
        code: VV.httpStatus
      } : VV instanceof gV.j || VV instanceof IV.h ? (0, fV.e)(VV, VV instanceof IV.h ? VV.leg : "seat") : void 0
    }
  },
  39087: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV,
      f: () => jV,
      j: () => kV,
      k: () => cV
    });
    var tV = PV(2741),
      pV = PV(6229),
      fV = PV(39094),
      IV = PV(39099),
      SV = PV(38715);
    const gV = 395,
      jV = 2147483648,
      ZV = new Uint8Array(0);
    class cV extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class bV extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class kV {
      constructor(VV, XV, PV) {
        var tV, pV, IV, SV;
        let gV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = VV, this.build = XV, this.onFailure = PV, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Pc = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (tV = gV.fetchFile) && void 0 !== tV ? tV : VV => (0, fV.h)(VV), this.onWritten = null !== (pV = gV.onWritten) && void 0 !== pV ? pV : null, this.onTaken = null !== (IV = gV.onTaken) && void 0 !== IV ? IV : null, this.onPackFileFailed = null !== (SV = gV.onPackFileFailed) && void 0 !== SV ? SV : null, this.startupLeft = new Set(VV.startup);
        for (const fV of VV.startup) this.request(fV)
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
      drawnUrl(VV) {
        return this.drawn.get(VV)
      }
      request(VV) {
        const XV = this.pending.get(VV);
        if (!0 === (null === XV || void 0 === XV ? void 0 : XV.ask)) return;
        const PV = this.sc(VV, !0);
        PV.recheck = void 0 !== XV;
        const tV = this.drawn.get(VV);
        if (void 0 !== tV) return PV.Zg = !0, PV.recheck = !0, void this.fetch(VV, PV, tV);
        this.fetchWanted(VV, PV)
      }
      async refresh() {
        const VV = ++this.refreshes,
          XV = new Set;
        for (const IV of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const VV of IV) 0 === (VV & fV.f) && XV.add(VV);
        const PV = [...XV];
        let tV;
        try {
          tV = await Promise.all(PV.map((VV => this.wanted(VV))))
        } catch {
          return null
        }
        if (VV !== this.refreshes) return null;
        const pV = {
          resent: 0,
          refetched: 0,
          delivered: PV.filter((VV => this.drawn.has(VV))).length
        };
        return PV.forEach(((VV, XV) => {
          const {
            url: PV,
            inPlaceOf: fV
          } = tV[XV], IV = this.pending.get(VV);
          if (void 0 !== IV) {
            if (IV.Zg || void 0 === IV.url) return void(IV.recheck = !0);
            if (IV.url === PV) return;
            pV.refetched++;
            const XV = this.sc(VV, IV.ask);
            return XV.recheck = IV.recheck, void this.fetch(VV, XV, PV, fV)
          }
          const SV = this.written.get(VV);
          void 0 === SV ? this.drawn.get(VV) !== (null !== PV && void 0 !== PV ? PV : void 0) && (pV.resent++, this.fetch(VV, this.sc(VV, !1), PV, fV)) : SV.url !== (null !== PV && void 0 !== PV ? PV : "") && (SV.attempt.recheck = !0)
        })), pV
      }
      taken(VV, XV) {
        const PV = new Set,
          tV = new Set;
        for (const pV of Array.from(XV)) 0 === (pV & jV) ? PV.add(pV) : tV.add((pV & ~jV) >>> 0);
        for (const [pV, fV] of this.written) fV.seq > VV || (this.written.delete(pV), PV.has(fV.seq) ? this.refusedFile(pV, fV) : this.takenFile(pV, fV, !fV.empty && !tV.has(fV.seq)))
      }
      takenFile(VV, XV, PV) {
        const {
          attempt: tV
        } = XV;
        if (PV) {
          var pV;
          this.drawn.set(VV, XV.url), this.undrawn.delete(VV), void 0 !== tV.inPlaceOf ? this.refusedPack.set(VV, tV.inPlaceOf) : tV.Zg || this.refusedPack.delete(VV), null === (pV = this.onTaken) || void 0 === pV || pV.call(this, VV, !0);
          const PV = this.pending.get(VV);
          if (!0 === (null === PV || void 0 === PV ? void 0 : PV.Zg) && PV.url !== XV.url) {
            const PV = this.sc(VV, !0);
            PV.Zg = !0, PV.recheck = !0, this.fetch(VV, PV, XV.url)
          }
        } else {
          var fV;
          this.drawn.has(VV) || this.undrawn.add(VV), null === (fV = this.onTaken) || void 0 === fV || fV.call(this, VV, !1)
        }
        tV.recheck && this.resendIfChanged(VV)
      }
      refusedFile(VV, XV) {
        var PV, tV;
        if (null === (PV = this.onTaken) || void 0 === PV || PV.call(this, VV, !1), this.refusedPack.set(VV, XV.url), this.pending.has(VV)) return void(null === (tV = this.onPackFileFailed) || void 0 === tV || tV.call(this, VV, LV(XV.url)));
        const pV = this.sc(VV, XV.attempt.ask);
        pV.recheck = XV.attempt.recheck, this.afterRefusal(VV, pV, XV.url)
      }
      async afterRefusal(VV, XV, PV) {
        var tV;
        let pV;
        try {
          pV = await this.wanted(VV)
        } catch (fV) {
          return void(this.pending.get(VV) === XV && this.giveUp(VV, XV, PV, fV))
        }
        this.pending.get(VV) === XV && (pV.inPlaceOf !== PV ? XV.ask || (null !== (tV = pV.url) && void 0 !== tV ? tV : void 0) !== this.drawn.get(VV) ? this.fetch(VV, XV, pV.url, pV.inPlaceOf) : this.pending.delete(VV) : this.fallBack(VV, XV, PV, LV(PV)))
      }
      sc(VV, XV) {
        const PV = {
          url: void 0,
          ask: XV,
          Zg: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(VV, PV);
        for (let tV = this.ready.length - 1; tV >= 0; tV--) this.ready[tV].file === VV && this.ready.splice(tV, 1);
        return PV
      }
      async wanted(VV) {
        const XV = await this.files.url(VV);
        return null !== XV && this.refusedPack.get(VV) === XV ? {
          url: await this.files.shippedUrl(VV),
          inPlaceOf: XV
        } : {
          url: XV,
          inPlaceOf: void 0
        }
      }
      fetchWanted(VV, XV) {
        const PV = this.files.url(VV);
        PV instanceof Promise ? PV.then((PV => {
          this.fetchFound(VV, XV, PV)
        }), (PV => {
          this.pending.get(VV) === XV && this.giveUp(VV, XV, "", PV)
        })) : this.fetchFound(VV, XV, PV)
      }
      fetchFound(VV, XV, PV) {
        null !== PV && this.refusedPack.get(VV) === PV ? Promise.resolve(this.files.shippedUrl(VV)).then((tV => {
          this.fetch(VV, XV, tV, PV)
        }), (tV => {
          this.pending.get(VV) === XV && this.giveUp(VV, XV, PV, tV)
        })) : this.fetch(VV, XV, PV)
      }
      fetch(VV, XV, PV, tV) {
        this.pending.get(VV) === XV && (XV.url = PV, XV.inPlaceOf = tV, null !== PV ? this.load(VV, XV, PV) : this.buildFile(VV, XV, "", ZV))
      }
      load(VV, XV, PV) {
        const tV = this.Pc.get(VV);
        (null === tV || void 0 === tV ? void 0 : tV.url) !== PV ? this.fetchFile(PV).then((tV => {
          var pV, fV;
          this.pending.get(VV) === XV && (this.keptTotal += tV.byteLength - (null !== (pV = null === (fV = this.Pc.get(VV)) || void 0 === fV ? void 0 : fV.glb.byteLength) && void 0 !== pV ? pV : 0), this.Pc.set(VV, {
            url: PV,
            glb: tV
          }), this.buildFile(VV, XV, PV, tV))
        }), (tV => {
          this.pending.get(VV) === XV && this.fallBack(VV, XV, PV, tV)
        })) : this.buildFile(VV, XV, PV, tV.glb)
      }
      buildFile(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const IV = tV.byteLength > 0 && (0, fV.i)(PV) ? (VV | fV.d) >>> 0 : VV;
        this.queueRecord(VV, XV, PV, tV, this.build(IV, tV), pV)
      }
      queueRecord(VV, XV, PV, tV, fV, SV) {
        fV.then((fV => {
          if (this.pending.get(VV) !== XV) return;
          if (pV.w + (0, pV.Ie)(fV.byteLength) > pV.Yc) return void this.ringRefused(VV, XV, PV, new cV(`${TV(PV)}'s record is ${fV.byteLength-IV.d} bytes, past the cmd ring's ${pV.Yc}`), SV);
          const gV = {
            file: VV,
            url: PV,
            payload: fV,
            glb: tV,
            attempt: XV
          };
          SV ? this.ready.unshift(gV) : this.ready.push(gV)
        }))
      }
      async fallBack(VV, XV, PV, tV) {
        var pV;
        let fV = null,
          IV = tV;
        try {
          fV = await this.files.shippedUrl(VV)
        } catch (SV) {
          IV = SV
        }
        this.pending.get(VV) === XV && (null !== fV && fV !== PV ? (null === (pV = this.onPackFileFailed) || void 0 === pV || pV.call(this, VV, tV), XV.ask || this.drawn.get(VV) !== fV ? (XV.url = fV, XV.inPlaceOf = PV, this.load(VV, XV, fV)) : this.pending.delete(VV)) : this.giveUp(VV, XV, PV, IV))
      }
      ringRefused(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, fV.i)(PV) ? this.fallBack(VV, XV, PV, tV): this.giveUp(VV, XV, PV, tV, pV)
      }
      giveUp(VV, XV, PV, pV) {
        let fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: VV,
          url: TV(PV),
          error: pV,
          startup: this.startupLeft.has(VV)
        }), XV.ask || !this.drawn.has(VV) ? (0, tV.L)(pV) ? this.queueRecord(VV, XV, PV, ZV, Promise.resolve((0, IV.j)(VV, (0, SV.k)(pV))), fV) : this.buildFile(VV, XV, PV, ZV, fV) : this.pending.delete(VV)
      }
      async resendIfChanged(VV) {
        var XV;
        if (0 !== (VV & fV.f)) return;
        let PV;
        try {
          PV = await this.wanted(VV)
        } catch {
          return
        }(null !== (XV = PV.url) && void 0 !== XV ? XV : void 0) === this.drawn.get(VV) || this.pending.has(VV) || this.written.has(VV) || this.fetch(VV, this.sc(VV, !1), PV.url, PV.inPlaceOf)
      }
      drain(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === VV) return;
        let PV = 0,
          tV = 0;
        for (; tV < this.ready.length && PV < 262144;) {
          const SV = this.ready[tV];
          if (this.written.has(SV.file)) {
            tV++;
            continue
          }
          const ZV = this.nextSeq;
          new DataView(SV.payload.buffer, SV.payload.byteOffset, SV.payload.byteLength).setUint32(IV.g, ZV, !0);
          const bV = SV.attempt.Zg && SV.glb.byteLength > 0 && this.drawn.get(SV.file) === SV.url;
          if (VV(gV, bV ? 1 : 0, SV.payload)) {
            if (this.nextSeq = ZV >= jV - 1 ? 1 : ZV + 1, this.ready.splice(tV, 1), PV += SV.payload.byteLength, this.pending.delete(SV.file), this.startupLeft.delete(SV.file), this.written.set(SV.file, {
                seq: ZV,
                url: SV.url,
                empty: 0 === SV.glb.byteLength,
                attempt: SV.attempt
              }), SV.glb.byteLength > 0) try {
              var pV;
              null === (pV = this.onWritten) || void 0 === pV || pV.call(this, SV.file, SV.glb)
            } catch (fV) {
              console.warn("ModelFeed: reading the file's images failed", fV)
            }
          } else {
            if (null === XV || 0 === SV.glb.byteLength || XV(SV.payload.byteLength)) return;
            this.ready.splice(tV, 1);
            const VV = new cV(`${TV(SV.url)}'s record is ${SV.payload.byteLength-IV.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(SV.file, SV.attempt, SV.url, VV, !0)
          }
        }
      }
    }

    function LV(VV) {
      return new bV(`presentation refused ${TV(VV)}`)
    }

    function TV(VV) {
      return VV.startsWith("data:") ? `${VV.slice(0,Math.min(Math.max(VV.indexOf(","),5),64))},...` : VV
    }
  },
  39094: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      f: () => fV,
      h: () => ZV,
      i: () => SV,
      m: () => jV,
      p: () => gV
    });
    var tV = PV(2741),
      pV = PV(5034);
    const fV = 2147483648,
      IV = 1073741824;

    function SV(VV) {
      return VV.startsWith("data:")
    }

    function gV(VV) {
      let {
        onTableFailed: XV,
        packUrl: PV
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const tV = jV();
      tV.catch((VV => {
        null === XV || void 0 === XV || XV(VV)
      }));
      const pV = async XV => (await tV).fileUrl((XV & ~fV) >>> 0, VV);
      return {
        startup: [],
        url: async VV => {
          if (PV && 0 === (VV & fV)) {
            const XV = await tV,
              pV = XV.filePackName(VV),
              fV = null === pV || "lifeform" === XV.fileSource(VV) ? null : PV(pV);
            if (null !== fV) return fV
          }
          return pV(VV)
        },
        shippedUrl: pV
      }
    }

    function jV() {
      return PV.e(53).then((() => PV(44956)))
    }
    async function ZV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return VV.startsWith("data:") ? (0, pV.e)(VV.slice(VV.indexOf(",") + 1), XV) : (0, tV.z)(VV, {
        spare: XV
      })
    }
  },
  39099: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV,
      g: () => jV,
      h: () => LV,
      j: () => bV,
      k: () => cV,
      o: () => kV
    });
    const tV = 826427981,
      pV = 1,
      fV = 2,
      IV = 44,
      SV = 58,
      gV = 8,
      jV = 4;

    function ZV(VV, XV, PV) {
      const pV = (new TextEncoder).encode(PV),
        fV = gV + 4 * (XV.length + 2),
        IV = new Uint8Array(fV + (pV.byteLength + 3 & -4)),
        SV = new DataView(IV.buffer);
      return SV.setUint32(0, VV, !0), SV.setUint32(gV, tV, !0), XV.forEach(((VV, XV) => {
        SV.setUint32(gV + 4 * (XV + 1), VV, !0)
      })), SV.setUint32(fV - 4, pV.byteLength, !0), IV.set(pV, fV), IV
    }

    function cV(VV, XV) {
      return ZV(VV, [fV], XV)
    }

    function bV(VV, XV) {
      return ZV(VV, [pV, SV], XV)
    }

    function kV(VV, XV) {
      return ZV(VV, [pV, IV], XV)
    }

    function LV(VV) {
      const XV = gV;
      if (VV.byteLength < XV + 12) return !1;
      const PV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      return PV.getUint32(XV, !0) === tV && PV.getUint32(XV + 4, !0) === pV && PV.getUint32(XV + 8, !0) === IV
    }
  },
  38945: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      g: () => ZV,
      j: () => IV,
      m: () => gV
    });
    var tV = PV(38715);
    class pV extends Error {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${VV}: the module trapped${PV?" in an earlier call":""}: ${String(XV)}`, {
          cause: XV
        }), this.site = VV, this.trap = XV, this.earlier = PV, this.name = "ModuleTrapError", XV instanceof Error && void 0 !== XV.stack && (this.stack = `${this.name}: ${this.message}\n${XV.stack}`)
      }
    }
    const fV = new WeakMap;

    function IV(VV) {
      return fV.has(VV)
    }

    function SV(VV, XV) {
      fV.has(VV) || fV.set(VV, XV)
    }

    function gV(VV, XV) {
      return !!(0, tV.g)(XV) && (SV(VV, XV), !0)
    }
    const jV = [
      ["error", VV => VV.error],
      ["unhandledrejection", VV => VV.reason]
    ];

    function ZV(VV, XV, PV) {
      let IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return fV.has(VV) ? Promise.reject(new pV(XV, fV.get(VV), !0)) : new Promise(((fV, gV) => {
        const ZV = PV => {
            SV(VV, PV), kV(), gV(new pV(XV, PV))
          },
          cV = VV => {
            VV instanceof WebAssembly.RuntimeError ? ZV(VV) : (kV(), gV(VV))
          },
          bV = jV.map((VV => {
            let [XV, PV] = VV;
            return [XV, VV => {
              const XV = PV(VV);
              (0, tV.g)(XV) && ZV(XV)
            }]
          })),
          kV = () => {
            for (const [VV, XV] of bV) null === IV || void 0 === IV || IV.removeEventListener(VV, XV)
          };
        for (const [VV, XV] of bV) null === IV || void 0 === IV || IV.addEventListener(VV, XV);
        let LV;
        try {
          LV = PV()
        } catch (TV) {
          return void cV(TV)
        }
        LV.then((VV => {
          kV(), fV(VV)
        }), cV)
      }))
    }
  },
  38928: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => BV,
      f: () => uV,
      g: () => HV,
      i: () => AV,
      l: () => zV,
      n: () => DV,
      o: () => aV,
      r: () => hV,
      s: () => GV,
      u: () => pX,
      v: () => tX,
      y: () => MV,
      B: () => QV,
      C: () => NV,
      G: () => fX,
      H: () => RV,
      L: () => mV,
      M: () => yV,
      P: () => JV,
      Q: () => IX
    });
    var tV = PV(230),
      pV = PV(24),
      fV = PV(5404),
      IV = PV(143),
      SV = PV(391),
      gV = PV(42),
      jV = PV(766),
      ZV = PV(371),
      cV = PV(38936),
      bV = PV(38949),
      kV = PV(38967),
      LV = PV(306),
      TV = PV(112);
    const wV = 1,
      nV = 2;

    function eV(VV) {
      return function(VV, XV, PV, tV) {
        if ("android" === XV && !PV) return "flush" === tV ? "webgl" === VV ? wV : void 0 : "pause_compiles" !== tV || "webgl" !== VV && "webgpu" !== VV ? void 0 : nV
      }(VV, (0, TV.pageOperatingSystem)(), (0, TV.isMobileApp)(), LV.d.android_held_frames_v1)
    }
    var sV = PV(38984);
    const YV = 1,
      UV = new Set(["intel_gen7_8", "intel_gen9"]);

    function CV(VV) {
      return function(VV, XV, PV) {
        if ("webgl" !== VV || "windows" !== XV) return;
        const tV = PV();
        return null !== tV && UV.has(tV) ? YV : void 0
      }(VV.backend, (0, TV.pageOperatingSystem)(), (() => (0, sV.e)(VV)))
    }
    var lV = PV(38988),
      EV = (PV(39024), PV(39124)),
      OV = PV(39010),
      FV = PV(38951);
    const KV = "wasmJoinBuild";
    let rV = null,
      WV = null,
      dV = null;

    function aV(VV) {
      dV = VV
    }
    let iV = !1;

    function zV() {
      iV = !0
    }

    function uV() {
      return iV
    }
    let vV = !1;

    function DV() {
      vV = !0
    }

    function BV() {
      return vV
    }

    function QV() {
      return dV
    }
    let oV = null;

    function hV(VV) {
      oV = VV, (0, SV.c)(VV), jV.e.noteOpened()
    }
    const qV = "wasmClientRenderLost";

    function GV() {
      gV.p.setItem(qV, !0)
    }

    function JV() {
      return !0 === gV.p.getItem(qV)
    }

    function NV() {
      return oV
    }

    function RV() {
      if (null === rV) {
        gV.l.removeItem("wasmLastPick"), gV.l.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, SV.g)(), rV = (0, ZV.q)().then((() => (0, cV.D)(lV.h))).then((VV => (jV.e.notePick(VV), null === VV || (0, cV.q)(VV) || (WV = EV.b[VV.backend], pV.b.followGameGpu("webgpu" === VV.backend ? VV.adapter : null), "webgpu" === VV.backend && (0, OV.f)()), VV)))
      }
      return rV
    }

    function MV() {
      return WV
    }

    function AV(VV) {
      return VV ? VV.load() : Promise.resolve().then((function() {
        var VV = new Error("Cannot find module '@bloxd/wasm/client'");
        throw VV.code = "MODULE_NOT_FOUND", VV
      })).then((VV => VV.bloxdWasmClient))
    }

    function yV(VV) {
      gV.l.setItem(KV, VV)
    }

    function xV(VV, XV) {
      const PV = gV.l.getItem(KV);
      return null === PV ? function(VV) {
        if (void 0 !== (0, tV.b)(VV, "webgpu") && (0, cV.B)()) return "webgpu";
        return !1 === (0, IV.p)() ? "webgl1" : "webgl"
      }(VV) : "none" === PV ? null : "string" === typeof PV && void 0 !== (0, tV.b)(VV, PV) ? PV : (XV && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(PV)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function HV() {
      if (null === lV.h) return AV(null);
      const VV = xV(lV.h, !0);
      return null === VV ? null : lV.h[VV]()
    }

    function mV() {
      null === rV && null !== lV.h && "webgl" === xV(lV.h, !1) && (0, FV.e)()
    }
    let VX = null,
      XX = null,
      PX = null;

    function tX() {
      return VX ??= RV().then((async VV => {
        const XV = null !== VV && !(0, cV.q)(VV),
          PV = {
            indirectHangs: XV && await (0, cV.M)(VV, window.location.search),
            storagePullBreaks: XV && (0, cV._)(VV, window.location.search),
            splitPassBreaks: XV && (0, cV.W)(VV, window.location.search),
            earlySky: XV && (0, cV.L)(VV, window.location.search),
            instancedTerrain: XV ? (0, cV.N)(VV, window.location.search) : null,
            cellLight: XV && await (0, fV.g)("cellLight"),
            framesAhead: (0, cV.k)(window.location.search, XV ? VV : null),
            webGpuRestores: !XV || (0, cV.$)(VV, (0, kV.e)()),
            bufferCopiesCrash: XV && (0, cV.J)(VV, window.location.search),
            firstVertex: XV ? (0, bV.f)(VV.backend, window.location.search) : void 0,
            khrWarmLinks: XV ? CV(VV) : void 0,
            heldFrames: XV ? eV(VV.backend) : void 0,
            lifeformFold: XV ? (0, cV.O)(VV, window.location.search) : null
          };
        return XX = PV.indirectHangs, PX = !PV.webGpuRestores, PV
      })), VX
    }

    function pX() {
      return XX
    }

    function fX() {
      return PX
    }
    async function IX() {
      const VV = null === rV ? null : await rV;
      return null !== VV && (0, cV.q)(VV) && (rV = null, VX = null, XX = null, PX = null), RV()
    }
  },
  38949: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => fV
    });
    var tV = PV(298);
    const pV = "provokingVertex";

    function fV(VV, XV) {
      if ("webgl" !== VV) return;
      const PV = new URLSearchParams(XV).get(pV);
      return "first" === PV || "last" !== PV && null
    }
    const IV = new WeakSet;

    function SV(VV, XV) {
      var PV, pV;
      let fV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (PV = null === (pV = globalThis.navigator) || void 0 === pV ? void 0 : pV.userAgent) && void 0 !== PV ? PV : "";
      try {
        !1 === XV || IV.has(VV) || (IV.add(VV), VV.addEventListener("webglcontextrestored", (() => {
          SV(VV, XV, fV)
        })));
        const PV = VV.getContext("webgl2");
        if (null === PV || PV.isContextLost()) return !1;
        if (!(null !== XV && void 0 !== XV ? XV : function(VV, XV) {
            var PV, pV;
            const fV = VV.getExtension("WEBGL_debug_renderer_info");
            if (null === fV) return !1;
            return function(VV, XV, PV) {
              return PV.includes("Windows") && "adreno_6" === (0, tV.i)(VV, XV)
            }(String(null !== (PV = VV.getParameter(fV.UNMASKED_VENDOR_WEBGL)) && void 0 !== PV ? PV : ""), String(null !== (pV = VV.getParameter(fV.UNMASKED_RENDERER_WEBGL)) && void 0 !== pV ? pV : ""), XV)
          }(PV, fV))) return !1;
        const pV = PV.getExtension("WEBGL_provoking_vertex");
        return null !== pV && (pV.provokingVertexWEBGL(pV.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (gV) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", gV), !1
      }
    }
  },
  38960: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => jV,
      c: () => SV,
      f: () => ZV,
      h: () => IV
    });
    var tV = PV(405),
      pV = PV(687);
    let fV;

    function IV(VV) {
      var XV;
      const PV = fV;
      return fV = void 0, null !== (XV = gV(VV)) && void 0 !== XV ? XV : PV
    }

    function SV(VV) {
      try {
        const XV = gV(VV);
        void 0 !== XV && (fV = XV, (0, pV.g)((0, tV.s)(XV.reason, XV.message)))
      } catch (XV) {
        console.warn("Couldn't keep the WebGPU loss's cause", XV)
      }
    }

    function gV(VV) {
      var XV;
      const PV = null === VV || void 0 === VV || null === (XV = VV.ufV) || void 0 === XV ? void 0 : XV.call(VV),
        tV = null === VV || void 0 === VV ? void 0 : VV.zfV();
      if (void 0 === tV) return;
      const pV = new Error(tV);
      return void 0 !== PV && (pV.reason = PV), pV
    }

    function jV(VV) {
      return VV instanceof Error ? VV : void 0
    }

    function ZV(VV, XV) {
      return "lost" !== VV && "frames_refused" !== VV ? {} : (0, tV.s)("frames_refused" === VV ? VV : null === XV || void 0 === XV ? void 0 : XV.reason, null === XV || void 0 === XV ? void 0 : XV.message)
    }
  },
  39006: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => KV,
      f: () => lV,
      j: () => CV,
      k: () => UV,
      o: () => FV,
      q: () => aV,
      u: () => dV,
      v: () => iV
    });
    var tV = PV(6234),
      pV = PV(39010),
      fV = PV(36253);
    const IV = 1,
      SV = 18,
      gV = 19,
      jV = 20,
      ZV = 21,
      cV = 22,
      bV = 23,
      kV = {
        [IV]: "link",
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
        [SV]: "retry linked",
        [gV]: "fallback linked",
        [jV]: "fallback failed",
        [ZV]: "link stalled",
        [cV]: "link left pending",
        [bV]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function LV(VV, XV, PV) {
      return VV === SV ? "program retry" : VV === IV ? "program link" : VV === ZV ? "program link stall" : VV === cV ? "program link pending" : VV === gV || VV === jV || VV === bV ? `program ${XV} ${PV}` : "program"
    }
    const TV = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      wV = {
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
      nV = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      eV = {
        11: "none read after view",
        12: "some read after view"
      },
      sV = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...eV
      },
      YV = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function UV(VV, XV) {
      return VV === tV.t.RenderSerialLinks && void 0 !== eV[XV]
    }

    function CV(VV, XV) {
      return VV === tV.t.RenderInternal && (XV >>> 8 & 255) === cV
    }

    function lV(VV, XV) {
      return VV === tV.t.RenderSerialLinks && void 0 !== YV[15 & XV]
    }
    const EV = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function OV(VV, XV) {
      var PV;
      return null !== (PV = VV[XV]) && void 0 !== PV ? PV : (0, fV.b)(XV)
    }

    function FV() {
      return (0, fV.b)((0, pV.b)())
    }

    function KV(VV, XV) {
      switch (VV) {
        case tV.t.RenderSceneRowNotDrawn:
          return {
            words: ` ${OV(wV,XV)}`, instance: String(XV), group: String(VV)
          };
        case tV.t.RenderChunkMeshNotDrawn: {
          const PV = 0 === (128 & XV) ? "" : " shortage",
            tV = XV >>> 8;
          return {
            words: ` ${OV(nV,127&XV)}${PV}${0===tV?"":` kind ${(0,fV.b)(tV)}`}`,
            instance: String(XV),
            group: String(VV)
          }
        }
        case tV.t.RenderInternal: {
          const PV = OV(TV, 255 & XV),
            tV = XV >>> 8 & 255;
          if (0 === tV) return {
            words: ` ${PV}`,
            instance: String(XV),
            group: String(VV)
          };
          const pV = OV(kV, tV),
            IV = XV >>> 16;
          return {
            words: ` ${PV} ${pV} program ${(0,fV.b)(IV)}`,
            instance: `${PV} ${pV} ${IV}`,
            group: LV(tV, pV, PV),
            gpuDetails: {
              programFailure: pV,
              program: String(IV)
            }
          }
        }
        case tV.t.RenderSerialLinks: {
          if (lV(VV, XV)) {
            const VV = function(VV) {
              const XV = (XV, PV) => (0, fV.b)(VV >>> XV & (1 << PV) - 1),
                PV = VV >>> 30 & 1 ? " restored" : "";
              return `link census ${YV[15&VV]} linked ${XV(22,8)} failed ${XV(4,6)} retried ${XV(10,6)} fallback ${XV(16,6)}${PV}`
            }(XV);
            return {
              words: ` ${VV}`,
              instance: String(15 & XV),
              group: "link census",
              gpuDetails: {
                linkCensus: VV
              }
            }
          }
          const PV = OV(sV, XV);
          return {
            words: ` ${PV}`,
            instance: String(XV),
            group: String(VV),
            gpuDetails: {
              serialLinks: PV
            }
          }
        }
        case tV.t.RenderGlErrorAfterRestore: {
          const PV = OV(EV, 65535 & XV),
            tV = XV >>> 16,
            pV = 65535 !== tV;
          return {
            words: ` ${PV}${pV?` program ${(0,fV.b)(tV)}`:""}`,
            instance: String(XV),
            group: String(VV),
            gpuDetails: pV ? {
              glError: PV,
              program: String(tV)
            } : {
              glError: PV
            }
          }
        }
        default:
          return null
      }
    }
    const rV = 2,
      WV = new Map;

    function dV(VV) {
      let {
        group: XV,
        instance: PV
      } = VV, tV = WV.get(XV);
      return void 0 === tV && (tV = [], WV.set(XV, tV)), !tV.includes(PV) && (tV.length >= rV || (tV.push(PV), !1))
    }

    function aV() {
      return WV.size > 0
    }

    function iV() {
      WV.clear()
    }
  },
  38988: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      h: () => fV
    });
    var tV = PV(38995);
    const pV = new WeakSet;
    const fV = {
        webgpu: async () => (function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === VV || pV.has(VV.prototype)) return;
          pV.add(VV.prototype);
          const XV = VV.prototype.requestDevice;
          VV.prototype.requestDevice = function(VV) {
            var PV;
            const pV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.requiredLimits) && void 0 !== PV ? PV : {},
              fV = Object.keys(pV).filter((VV => !(VV in this.limits)));
            if (0 === fV.length) return XV.call(this, VV);
            const IV = Object.fromEntries(Object.entries(pV).filter((VV => {
              let [XV] = VV;
              return XV in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${fV.join(", ")}`), (0, tV.reportDroppedRequiredLimits)(fV), XV.call(this, {
              ...VV,
              requiredLimits: IV
            })
          }
        }(), (await PV.e(8).then((() => PV(44896)))).bloxdWasmWebgpu),
        webgl: async () => (await PV.e(6).then((() => PV(44907)))).bloxdWasmWebgl,
        webgl1: async () => (await PV.e(7).then((() => PV(44912)))).bloxdWasmWebgl1
      },
      IV = async () => (await PV.e(5).then((() => PV(44929)))).compileAnimationPackInWasm
  },
  38984: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV
    });
    var tV = PV(298),
      pV = PV(112),
      fV = PV(143);
    const IV = new Set(["android", "ios"]);
    let SV = null;

    function gV() {
      return SV ??= function() {
        let VV = null;
        try {
          var XV, PV, pV;
          const IV = document.createElement("canvas"),
            SV = {
              powerPreference: fV.d
            };
          if (VV = null !== (XV = IV.getContext("webgl2", SV)) && void 0 !== XV ? XV : IV.getContext("webgl", SV), !VV) return null;
          const gV = VV.getExtension("WEBGL_debug_renderer_info");
          if (!gV) return "unknown";
          const jV = String(null !== (PV = VV.getParameter(gV.UNMASKED_RENDERER_WEBGL)) && void 0 !== PV ? PV : "");
          return "" === jV ? "unknown" : (0, tV.i)(String(null !== (pV = VV.getParameter(gV.UNMASKED_VENDOR_WEBGL)) && void 0 !== pV ? pV : ""), jV)
        } catch {
          return null
        } finally {
          try {
            var IV, SV;
            null === (IV = VV) || void 0 === IV || null === (SV = IV.getExtension("WEBGL_lose_context")) || void 0 === SV || SV.loseContext()
          } catch {}
        }
      }(), SV
    }

    function jV(VV) {
      const XV = (0, pV.pageOperatingSystem)();
      return null === XV ? null : function(VV, XV, PV) {
        const pV = "software_adapter" === VV.reason ? null : VV.adapter,
          fV = null === pV || "" === pV.vendor ? null : (0, tV.h)(pV.vendor, pV.architecture);
        return null !== fV && "other_intel" !== fV ? fV : IV.has(XV) ? null : PV()
      }(VV, XV, gV)
    }
  },
  39077: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => eV,
      f: () => nV,
      h: () => CV
    });
    var tV = PV(8121),
      pV = PV(32),
      fV = PV(5522),
      IV = PV(6234),
      SV = PV(8114),
      gV = PV(39081);

    function jV(VV, XV) {
      const PV = (0, SV.c)(XV.variants);
      return VV.setShaderPack(PV.variantFlags, PV.hooks, PV.moduleCodes, (0, gV.F)(XV.layers), gV.l[XV.policy], XV.keepCircleShadows)
    }
    const ZV = 0,
      cV = 1,
      bV = 2,
      kV = 4,
      LV = "shaderPack:failedToCompile",
      TV = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      wV = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function nV(VV, XV, PV) {
      var tV;
      const pV = null !== (tV = null === VV || void 0 === VV ? void 0 : VV.reason) && void 0 !== tV ? tV : "none";
      return TV.has(pV) ? {
        messageKey: XV ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === pV && "override" === (null === VV || void 0 === VV ? void 0 : VV.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: wV.has(pV) && !PV ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class eV extends Error {
      constructor(VV) {
        super(`the shader pack can't run in this game: ${VV}`), this.messageKey = VV, this.name = "ShaderPackJoinError"
      }
    }
    const sV = "strict";
    class YV {
      constructor(VV) {
        this.deps = VV, this.pagePack = void 0, this.loaded = null, this.policy = sV, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = VV.load().catch((XV => (VV.warn("the shader pack could not load: the game draws without it", XV), {
          status: "none"
        }))).then((VV => (this.loaded = VV, "active" === VV.status && (this.handOverToPreviews(VV), null !== VV.harnessPolicy && (this.policy = VV.harnessPolicy, this.handOver())), VV)))
      }
      async join(VV) {
        this.leave();
        const XV = this.game,
          [PV, pV] = await Promise.all([this.pagePack, this.policyOf(VV)]);
        if (XV !== this.game || "none" === PV.status) return null;
        const fV = "active" === PV.status ? PV.pack.variants : PV.variants,
          IV = (0, tV.m)(fV, pV);
        if (IV && "active" === PV.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (IV) {
          const VV = this.cantRun(PV, pV);
          if (null !== VV) return VV
        } else if ("blocked" === PV.status || null === this.deps.core) return null;
        return this.policy = pV, this.handOver(), IV && this.refused ? LV : (this.joined = !0, this.offInThisGame = !IV, null)
      }
      async replay(VV) {
        const XV = await this.join(VV);
        null === XV ? this.playable() : this.deps.failInGame(XV)
      }
      cantRun(VV, XV) {
        const {
          core: PV,
          noWebGpu: tV
        } = this.deps;
        if ("blocked" === VV.status) {
          return "shaderPack:failedUnchecked" === VV.messageKey && null === PV && tV.noAdapter ? tV.messageKey : VV.messageKey
        }
        return this.refused || this.failedPolicies.has(XV) ? LV : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var VV;
        return this.runsInJoinedGame() && "active" === (null === (VV = this.loaded) || void 0 === VV ? void 0 : VV.status) ? function(VV, XV) {
          const PV = VV.filter((VV => (0, tV.m)([VV], XV))),
            pV = VV => PV.some((XV => XV[VV]));
          return {
            sceneDepth: pV("sceneDepth"),
            sunShadow: pV("sunShadow"),
            airShadow: pV("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(LV);
          else {
            null !== this.couldntRun ? this.notify(fV.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [VV, XV] of this.fallbackPolicies) XV.has(this.policy) && this.notifyFallback(VV)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(VV) {
        for (const {
            code: XV,
            detail: PV
          }
          of VV) {
          if (XV !== IV.t.RenderShaderPackNotRun) continue;
          const VV = 255 & PV;
          switch (VV) {
            case ZV:
              this.refused = !0, this.failed();
              break;
            case cV:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case bV:
            case kV: {
              const XV = VV === kV ? "sky" : "model";
              let PV = this.fallbackPolicies.get(XV);
              PV || (PV = new Set, this.fallbackPolicies.set(XV, PV)), PV.add(this.policy), this.playing && this.notifyFallback(XV);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(LV) : this.failedWhileJoining = !0)
      }
      fail(VV) {
        this.leave(), this.deps.failInGame(VV)
      }
      notifyFallback(VV) {
        this.notified.has(VV) || (this.notified.add(VV), this.notify(fV.f[VV].notice))
      }
      notify(VV, XV) {
        const PV = this.game;
        this.deps.notify(VV, (() => PV === this.game && this.joined), XV)
      }
      handOver() {
        var VV;
        const {
          core: XV
        } = this.deps;
        null !== XV && "active" === (null === (VV = this.loaded) || void 0 === VV ? void 0 : VV.status) && (jV(XV, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(VV) {
        let {
          pack: XV,
          harnessPolicy: PV
        } = VV;
        const {
          previews: tV
        } = this.deps;
        null !== tV && jV(tV, {
          ...XV,
          policy: null !== PV && void 0 !== PV ? PV : sV
        })
      }
      policyOf(VV) {
        return this.deps.policyOf(VV).catch((VV => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", VV), sV)))
      }
    }
    const UV = "wasmShaderPackNotice";

    function CV(VV, XV, tV, IV) {
      return Promise.resolve().then((() => PV(4429))).then((XV => {
        let {
          noteShaderPackPresetRenderer: PV
        } = XV;
        PV((() => Promise.resolve(null !== VV)))
      })).catch((VV => {
        IV("the shader pack preset test could not load", VV)
      })), pV.j.subscribe(UV, (VV => {
        let {
          translationKey: XV,
          stillCurrent: PV,
          reasonKey: tV
        } = VV;
        PV() && pV.j.mZ("chat", (0, fV.h)(XV, tV))
      })), new YV({
        load: lV,
        policyOf: EV,
        core: VV,
        previews: XV,
        noWebGpu: tV,
        notify: (VV, XV, PV) => {
          const tV = {
            translationKey: VV,
            stillCurrent: XV,
            reasonKey: PV
          };
          pV.j.mZ(UV, tV, !0)
        },
        failInGame: VV => {
          pV.j.mZ(fV.e, VV)
        },
        warn: IV
      })
    }
    async function lV() {
      const [{
        shaderPackPage: VV,
        harnessShaderPackMode: XV
      }, {
        shaderPackTextures: tV
      }] = await Promise.all([Promise.resolve().then((() => PV(4394))), Promise.resolve().then((() => PV(4436)))]), pV = await VV.load();
      return "active" !== pV.status ? pV : {
        status: "active",
        pack: {
          variants: pV.pack.variants,
          layers: tV().layers,
          keepCircleShadows: pV.pack.keepCircleShadows
        },
        harnessPolicy: XV()
      }
    }
    async function EV(VV) {
      var XV;
      const [{
        shaderPackPage: tV,
        harnessShaderPackMode: pV
      }, {
        getShaderPackPolicy: fV
      }] = await Promise.all([Promise.resolve().then((() => PV(4394))), PV.e(114).then((() => PV(53344)))]);
      return await tV.load(), null !== (XV = pV()) && void 0 !== XV ? XV : fV(VV)
    }
  },
  39108: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      h: () => wV,
      k: () => gV,
      o: () => jV,
      s: () => ZV,
      u: () => bV
    });
    var tV = PV(38789),
      pV = PV(39111);
    const fV = "atlas:",
      IV = 3e4;
    class SV extends Error {
      constructor(VV, XV) {
        super(`fetching ${VV} answered HTTP ${XV}`), this.url = VV, this.status = XV, this.name = "TerrainTextureFetchError"
      }
    }

    function gV(VV) {
      if (!VV.startsWith(fV)) return null;
      const XV = Number(VV.slice(fV.length));
      return Number.isInteger(XV) && XV >= 0 ? XV : null
    }
    async function jV() {
      const VV = await PV.e(249).then((() => PV(36663)));
      return {
        atlasSheets: VV.blockAtlasUrls,
        texture: XV => {
          var PV, tV, fV;
          return null !== (PV = null !== (tV = null !== (fV = VV.animatedBlockTextures[XV]) && void 0 !== fV ? fV : VV.rotatedBlockTextures[XV]) && void 0 !== tV ? tV : pV.d[XV]) && void 0 !== PV ? PV : null
        }
      }
    }
    async function ZV(VV) {
      const XV = new AbortController,
        PV = setTimeout((() => {
          XV.abort(new DOMException(`${VV} took over ${IV} ms`, "TimeoutError"))
        }), IV);
      let tV;
      try {
        const PV = await fetch(VV, {
          signal: XV.signal
        });
        if (!PV.ok) throw new SV(VV, PV.status);
        tV = await PV.blob()
      } finally {
        clearTimeout(PV)
      }
      const pV = await createImageBitmap(tV, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return bV(pV)
      } finally {
        pV.close()
      }
    }
    const cV = 8192;

    function bV(VV) {
      const {
        width: XV,
        height: PV
      } = VV, pV = Math.max(1, Math.min(PV, cV)), fV = (0, tV.d)(XV, pV, {
        willReadFrequently: !0
      });
      if (!fV) throw new Error("no 2D context to read the texture back");
      fV.globalCompositeOperation = "copy";
      const IV = new Uint8Array(XV * PV * 4);
      for (let tV = 0; tV < PV; tV += pV) {
        const SV = Math.min(pV, PV - tV);
        fV.drawImage(VV, 0, tV, XV, SV, 0, 0, XV, SV), IV.set(fV.getImageData(0, 0, XV, SV).data, tV * XV * 4)
      }
      return {
        width: XV,
        height: PV,
        pixels: IV
      }
    }
    async function kV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZV;
      const tV = [],
        pV = await Promise.all(VV.map((async VV => {
          var pV, IV;
          const SV = null !== (pV = null === (IV = XV.decoded) || void 0 === IV ? void 0 : IV.call(XV, VV)) && void 0 !== pV ? pV : null,
            jV = null === SV ? function(VV, XV) {
              if (VV.startsWith(fV)) {
                var PV;
                const tV = gV(VV);
                return null === tV ? null : null !== (PV = XV.atlasSheets[tV]) && void 0 !== PV ? PV : null
              }
              return XV.texture(VV)
            }(VV, XV) : null,
            ZV = null !== SV && void 0 !== SV ? SV : null === jV ? null : PV(jV);
          if (null === ZV) return tV.push({
            name: VV,
            url: jV,
            error: new Error(`no URL for terrain texture ${VV}`)
          }), null;
          try {
            const XV = await ZV;
            if (XV.pixels.byteLength !== XV.width * XV.height * 4) throw new Error(`decoded ${XV.pixels.byteLength} bytes for ${XV.width}x${XV.height} texels`);
            return {
              name: VV,
              texture: XV
            }
          } catch (cV) {
            return tV.push({
              name: VV,
              url: jV,
              error: cV
            }), null
          }
        }))),
        IV = pV.filter((VV => null !== VV)),
        SV = new Uint32Array(2 * IV.length);
      IV.forEach(((VV, XV) => {
        let {
          texture: PV
        } = VV;
        SV[2 * XV] = PV.width, SV[2 * XV + 1] = PV.height
      }));
      return {
        handOver: {
          names: IV.map((VV => {
            let {
              name: XV
            } = VV;
            return XV
          })),
          textures: IV.map((VV => {
            let {
              texture: XV
            } = VV;
            return XV.pixels
          })),
          sizes: SV
        },
        failures: tV
      }
    }
    const LV = [2e3, 1e4, 3e4, 6e4, 12e4];

    function TV() {}
    class wV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LV,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = VV, this.retryMs = XV, this.keepBelow = PV, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jV,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const tV = ++this.started,
          pV = {
            decode: PV.decode,
            wholeAtlas: PV.wholeAtlas
          };
        return this.loadAndHandOver(XV, pV, VV, (() => {
          var VV;
          return tV < this.landed || !1 === (null === (VV = PV.wanted) || void 0 === VV ? void 0 : VV.call(PV))
        }), {
          onTaken: (VV, PV) => {
            this.landed = tV, this.current = {
              mine: tV,
              sources: XV,
              load: pV,
              Pc: VV,
              failed: PV
            }
          }
        })
      }
      restore(VV) {
        var XV;
        const PV = this.current;
        if (null === PV) return Promise.resolve(null);
        if ((null === (XV = this.restoring) || void 0 === XV ? void 0 : XV.mine) === PV.mine) return this.restoring.done;
        const tV = {
          mine: PV.mine,
          done: this.restoreLanded(PV, VV).finally((() => {
            this.restoring === tV && (this.restoring = null)
          }))
        };
        return this.restoring = tV, tV.done
      }
      async restoreLanded(VV, XV) {
        const PV = () => this.landed !== VV.mine,
          {
            Pc: tV
          } = VV;
        if (null !== tV) return this.stopped() ? null : this.core.setTerrainTextures(tV.names, tV.textures, tV.sizes);
        let pV = XV;
        for (let fV = 0;; fV++) {
          const XV = this.retryMs.at(fV),
            tV = {
              allOrNothingExcept: void 0 === XV ? void 0 : VV.failed
            },
            IV = await this.loadAndHandOver(VV.sources, VV.load, pV, PV, tV);
          if (!1 !== IV || void 0 === XV || this.stopped()) return IV;
          if (pV = TV, await new Promise((VV => {
              setTimeout(VV, XV)
            })), PV()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const fV = this.core.terrainTextureNames();
        var IV;
        if (0 === fV.length) return null === (IV = pV.onTaken) || void 0 === IV || IV.call(pV, null, new Set), !0;
        let SV, jV;
        try {
          SV = await VV(), jV = await kV(fV, SV, XV.decode)
        } catch (wV) {
          return tV() ? null : (PV({
            name: null,
            url: null,
            error: wV
          }), !1)
        }
        if (tV() || this.stopped()) return null;
        for (const gV of jV.failures) PV(gV);
        const ZV = pV.allOrNothingExcept;
        if (void 0 !== ZV && jV.failures.some((VV => {
            let {
              name: XV
            } = VV;
            return null === XV || !ZV.has(XV)
          })) || !0 === XV.wholeAtlas && jV.failures.some((VV => {
            let {
              name: XV
            } = VV;
            return null === XV || null !== gV(XV)
          }))) return !1;
        const {
          handOver: cV
        } = jV, bV = function(VV) {
          return VV.textures.reduce(((VV, XV) => VV + XV.byteLength), 0)
        }(cV) < this.keepBelow, LV = this.core.setTerrainTextures(cV.names, cV.textures, cV.sizes, bV ? void 0 : () => {
          !async function(VV, XV) {
            await XV;
            for (const {
                buffer: tV
              }
              of VV) {
              const VV = tV;
              var PV;
              if (!VV.detached) null === (PV = VV.transfer) || void 0 === PV || PV.call(VV, 0)
            }
          }(cV.textures, SV.heldUntil)
        });
        if (LV) {
          var TV;
          const VV = new Set(jV.failures.flatMap((VV => {
            let {
              name: XV
            } = VV;
            return null === XV ? [] : [XV]
          })));
          null === (TV = pV.onTaken) || void 0 === TV || TV.call(pV, bV ? cV : null, VV)
        }
        return LV
      }
    }
  },
  36372: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      g: () => cV,
      i: () => ZV
    });
    var tV = PV(298),
      pV = PV(112),
      fV = PV(143),
      IV = PV(135),
      SV = PV(690);
    const gV = new Set(["mali_bifrost"]);

    function jV() {
      if (SV.f) return;
      const VV = (0, pV.pageOperatingSystem)();
      if ("android" !== VV && "windows" !== VV || (0, SV.c)("webgl_default")) return;
      if ("windows" === VV) return VV => "qualcomm" === (0, pV.normaliseGpuVendor)((0, IV.e)(VV).vendor);
      const XV = (0, fV.l)(),
        PV = null === XV ? (0, tV.p)() : (0, tV.i)(XV.vendor, XV.renderer);
      return null !== PV && gV.has(PV) ? VV => (0, tV.l)((0, IV.e)(VV).vendor, PV) : void 0
    }

    function ZV(VV, XV) {
      return VV ? () => !0 : XV()
    }
    async function cV(VV) {
      try {
        const XV = ZV(VV, jV),
          PV = navigator.gpu;
        if (void 0 === XV || void 0 === PV) return !1;
        const tV = await (0, IV.o)(PV, {
          seed: !1,
          compatibility: XV
        });
        return "string" !== typeof tV && tV.compatibility && !(0, IV.i)(tV.adapter)
      } catch (XV) {
        return console.error("WebGPU compatibility-mode adapter request failed.", XV), !1
      }
    }
  },
  39010: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => gV,
      f: () => jV
    });
    var tV = PV(112),
      pV = PV(5678);
    const fV = "webgpuPipeline";

    function IV(VV) {
      return VV.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let SV = null;

    function gV() {
      if (null === SV) try {
        VV = (0, tV.getBrowserName)(), XV = (0, tV.getBrowserVersion)(), PV = (0, tV.getOperatingSystem)(), pV = (0, tV.getOperatingSystemVersion)(), SV = `${VV.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===XV?"unknown":IV(XV)}-${PV}${void 0===pV?"":`_${IV(pV)}`}`
      } catch (fV) {
        console.warn("The user agent couldn't be read for its browser code", fV), SV = "unknown"
      }
      var VV, XV, PV, pV;
      return SV
    }

    function jV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const XV = `WGPU-${gV()}`,
        tV = (VV, tV) => {
          const {
            reason: IV,
            message: SV
          } = tV, gV = String(SV);
          if ((0, pV.x)(IV, gV)) return;
          const jV = {
            pipeline: null !== VV && void 0 !== VV ? VV : "",
            reason: String(IV),
            browserMessage: gV
          };
          Promise.resolve().then((() => PV(38995))).then((VV => {
            let {
              reportCrash: PV
            } = VV;
            PV({
              kind: "coreError",
              code: XV,
              site: fV,
              fatal: !1,
              message: `${jV.pipeline} ${jV.reason}: ${jV.browserMessage}`,
              details: jV,
              error: tV
            })
          })).catch((VV => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", VV)
          }))
        },
        IV = VV.createRenderPipelineAsync;
      VV.createRenderPipelineAsync = function(VV) {
        return IV.call(this, VV).catch((XV => {
          throw tV(VV.label, XV), XV
        }))
      };
      const SV = VV.createComputePipelineAsync;
      VV.createComputePipelineAsync = function(VV) {
        return SV.call(this, VV).catch((XV => {
          throw tV(VV.label, XV), XV
        }))
      }
    }
  },
  38951: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      i: () => gV
    });
    var tV = PV(143);
    let pV = !1;

    function fV() {
      let VV = null;
      try {
        return VV = document.createElement("canvas").getContext("webgl2"), null !== VV
      } catch {
        return !1
      } finally {
        try {
          var XV, PV;
          null === (XV = VV) || void 0 === XV || null === (PV = XV.getExtension("WEBGL_lose_context")) || void 0 === PV || PV.loseContext()
        } catch {}
      }
    }

    function IV() {
      "hidden" === document.visibilityState && (pV = !1, document.removeEventListener("visibilitychange", IV))
    }

    function SV() {
      pV || "visible" !== document.visibilityState || !(0, tV.m)() && !fV() || (pV = !0, document.addEventListener("visibilitychange", IV))
    }

    function gV() {
      return pV || fV()
    }
  },
  8114: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => KV,
      g: () => rV,
      j: () => EV,
      l: () => lV
    });
    var tV = PV(8121);
    const pV = 8,
      fV = 3,
      IV = 1,
      SV = 2,
      gV = 4,
      jV = 8,
      ZV = 16,
      cV = 32,
      bV = 64,
      kV = 128,
      LV = 256,
      TV = 512,
      wV = 1024,
      nV = 2048,
      eV = 16384,
      sV = 32768,
      YV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tV.f, tV.e];

    function UV(VV) {
      if (!VV) return 0;
      const XV = YV.indexOf(VV);
      if (XV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
      return XV
    }

    function CV(VV) {
      if (0 === VV) return null;
      const XV = YV[VV];
      if (void 0 === XV) throw new Error(`${VV} is not a shader pack hook function id`);
      return XV
    }

    function lV(VV) {
      const XV = tV.c.length;
      return {
        strict: VV >= XV,
        program: tV.c[VV % XV]
      }
    }

    function EV(VV) {
      return Number(VV.strict) * tV.c.length + tV.c.indexOf(VV.program)
    }

    function OV(VV) {
      return "" === VV ? [] : VV.split(" ")
    }

    function FV(VV) {
      if (null === VV) return 0;
      if (VV === tV.f) return LV;
      if (VV === tV.e) return TV;
      throw new Error(`"${VV}" is not what bloxdSky calls`)
    }

    function KV(VV) {
      const XV = {
        variantFlags: new Uint16Array(pV),
        hooks: new Uint8Array(pV * fV),
        moduleCodes: Array(pV).fill(""),
        reads: Array(2 * pV).fill("")
      };
      for (const PV of VV) {
        const VV = EV(PV.key),
          tV = (VV, XV) => null === PV.hooks.surface || PV.reads.fragment.includes(VV) ? 0 : XV;
        XV.variantFlags[VV] = (PV.sceneDepth ? IV : 0) | (PV.movesVertices ? SV : 0) | (PV.sunShadow ? gV : 0) | (PV.airShadow ? jV : 0) | (PV.discards ? ZV : 0) | tV("localPosition", cV) | tV("enchantSpeed", bV) | tV("enchantTier", kV) | FV(PV.sky) | (PV.noise ? wV : 0) | (PV.stars ? nV : 0) | (PV.texel ? eV : 0) | (PV.skyCells ? sV : 0), XV.hooks[VV * fV] = UV(PV.hooks.vertex), XV.hooks[VV * fV + 1] = UV(PV.hooks.surface), XV.hooks[VV * fV + 2] = UV(PV.hooks.light), XV.moduleCodes[VV] = PV.moduleCode, XV.reads[2 * VV] = PV.reads.vertex.join(" "), XV.reads[2 * VV + 1] = PV.reads.fragment.join(" ")
      }
      return XV
    }

    function rV(VV) {
      const {
        hooks: XV,
        moduleCodes: PV,
        reads: pV
      } = VV;
      return Array.from(VV.variantFlags, ((VV, cV) => {
        const bV = cV * fV;
        return {
          key: lV(cV),
          hooks: {
            vertex: CV(XV[bV]),
            surface: CV(XV[bV + 1]),
            light: CV(XV[bV + 2])
          },
          moduleCode: PV[cV],
          sceneDepth: 0 !== (VV & IV),
          sunShadow: 0 !== (VV & gV),
          airShadow: 0 !== (VV & jV),
          movesVertices: 0 !== (VV & SV),
          discards: 0 !== (VV & ZV),
          sky: 0 !== (VV & LV) ? tV.f : 0 !== (VV & TV) ? tV.e : null,
          noise: 0 !== (VV & wV),
          stars: 0 !== (VV & nV),
          texel: 0 !== (VV & eV),
          skyCells: 0 !== (VV & sV),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(PV[cV]),
          reads: {
            vertex: OV(pV[2 * cV]),
            fragment: OV(pV[2 * cV + 1])
          }
        }
      }))
    }
  },
  39081: (VV, XV, PV) => {
    PV.d(XV, {
      C: () => IV,
      F: () => sV,
      I: () => wV,
      M: () => nV,
      P: () => eV,
      d: () => pV,
      g: () => tV,
      h: () => TV,
      j: () => kV,
      l: () => YV,
      n: () => ZV,
      q: () => cV,
      r: () => fV,
      u: () => jV,
      v: () => SV,
      z: () => gV
    });
    const tV = 3,
      pV = 0,
      fV = 1,
      IV = 2,
      SV = {
        uniform: 3,
        Hb: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      gV = 10,
      jV = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      ZV = {
        texture: 14,
        sampler: 15
      },
      cV = 256,
      bV = "BloxdPackInputs",
      kV = "bloxdPackInputs",
      LV = [{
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
      TV = 80;

    function wV() {
      const VV = LV.map((VV => {
          let {
            name: XV,
            type: PV
          } = VV;
          return `    ${XV}: ${PV},\n`
        })).join(""),
        XV = `@group(${tV})`,
        PV = ZV;
      return `struct ${bV} {\n${VV}}\n${XV} @binding(${pV}) var<uniform> ${kV}: ${bV};\n${XV} @binding(${PV.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${XV} @binding(${PV.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function nV() {
      const VV = new Uint8Array(cV * cV * 4);
      for (let XV = 0; XV < VV.length; XV++) {
        let PV = XV ^ XV >>> 16;
        PV = Math.imul(PV, 2146121005), PV ^= PV >>> 15, PV = Math.imul(PV, 2221713035), VV[XV] = (PV ^ PV >>> 16) >>> 24
      }
      return VV
    }

    function eV(VV, XV) {
      const PV = new DataView(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, TV),
        [tV, pV, fV, IV, SV, gV] = LV;
      PV.setFloat32(tV.offset, XV.seconds, !0), PV.setUint32(pV.offset, XV.lit ? 1 : 0, !0);
      for (let jV = 0; jV < 3; jV++) PV.setInt32(fV.offset + 4 * jV, XV.renderOffset[jV], !0), PV.setFloat32(IV.offset + 4 * jV, XV.sunDirection[jV], !0), PV.setFloat32(SV.offset + 4 * jV, XV.eyePosition[jV], !0), PV.setFloat32(gV.offset + 4 * jV, XV.shadowDirection[jV], !0)
    }

    function sV(VV) {
      const XV = new Uint32Array(Math.max(1, VV.length));
      return VV.forEach(((VV, PV) => {
        let {
          id: tV,
          rotation: pV
        } = VV;
        XV[PV] = 65535 & tV | (3 & pV) << 16
      })), XV
    }
    const YV = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8121: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      d: () => fV,
      e: () => IV,
      f: () => pV,
      j: () => jV,
      m: () => ZV,
      o: () => SV,
      r: () => gV
    });
    const tV = ["terrain", "liquid", "model", "sky"],
      pV = "bloxdSkyLight",
      fV = "bloxdSky",
      IV = "bloxdDefaultSkyLight";

    function SV() {
      const VV = [];
      for (const XV of [!1, !0])
        for (const PV of tV) VV.push({
          strict: XV,
          program: PV
        });
      return VV
    }

    function gV(VV) {
      return `${VV.strict?"strict":"allow"}.${VV.program}`
    }

    function jV(VV) {
      return !VV.hooks.vertex && !VV.hooks.surface && !VV.hooks.light
    }

    function ZV(VV, XV) {
      return "off" !== XV && (null === VV || VV.some((VV => VV.key.strict === ("strict" === XV) && !jV(VV))))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);