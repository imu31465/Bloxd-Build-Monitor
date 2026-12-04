export const id = 160;
export const ids = [160];
export const modules = {
  36248: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      f: () => bs
    });
    var Ps = qs(951),
      as = qs(821),
      Ys = qs(36251);

    function bs() {
      var ss, Ms, qs;
      return null !== (ss = (0, Ps.j)(null !== (Ms = null === (qs = (0, as.l)()) || void 0 === qs ? void 0 : qs.renderer) && void 0 !== Ms ? Ms : null, (0, as.j)())) && void 0 !== ss ? ss : "unknown"
    }

    function gs(ss, Ms, qs, Ps, as) {
      const bs = null === Ms ? "untimed" : `${Math.round(Ms)} ms`;
      return `frames stalled, ${qs}, gpu ${(0,Ys.b)(as)}, blocking ${bs}, drawn ${Math.round(ss)} ms apart, timers ${Ps.timers}, timer gap ${Math.round(Ps.longestGapMs)} ms`
    }
  },
  39015: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs
    });
    var Ps = qs(10910),
      as = qs(8188),
      Ys = qs(39019);
    const bs = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      gs = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function vs(ss, Ms) {
      if (ss instanceof as.d) return {
        at: bs[Ms],
        code: 0
      };
      const qs = (0, Ps.f)(ss),
        vs = "number" === typeof qs ? qs : 0;
      return null !== (0, Ys.d)(vs).name ? {
        at: "refused",
        code: vs
      } : {
        at: gs[Ms],
        code: vs
      }
    }
  },
  10910: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      c: () => vs,
      f: () => bs,
      g: () => zs,
      h: () => Xs,
      k: () => os,
      m: () => ds
    });
    var Ps = qs(902),
      as = qs(5949);

    function Ys(ss) {
      return bs(ss) === Ps.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function bs(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const gs = new Set([Ps.b.failedConnectionArgs.code, Ps.b.failedConnectionArgs2.code, Ps.b.failedConnectionArgs4.code, Ps.b.failedConnectionArgs5.code]);

    function vs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && gs.has(ss.code)
    }
    let Fs = 0;

    function zs() {
      return Fs++, 1 === Fs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Xs(ss) {
      var Ms;
      return null !== (Ms = Object.keys(as.d).find((Ms => as.d[Ms] === ss))) && void 0 !== Ms ? Ms : null
    }

    function ds(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const os = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36251: (ss, Ms, qs) => {
    function Ps(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  39019: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      d: () => vs,
      g: () => bs,
      k: () => as
    });
    var Ps = qs(902);

    function as(ss) {
      const Ms = ss.endsWith(Ps.m);
      return {
        text: (Ms ? ss.slice(0, -Ps.m.length) : ss) || null,
        dropsCache: Ms
      }
    }
    const Ys = "Either your internet isn't working or this is a bug.";

    function bs(ss, Ms) {
      const qs = vs(ss);
      return null !== qs.name && "" === Ps.b[qs.name].text && null !== Ms ? Ms : qs.reason
    }
    const gs = "You were removed from the game.";

    function vs(ss) {
      var Ms;
      let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const as = null !== (Ms = Object.keys(Ps.b).find((Ms => Ps.b[Ms].code === ss))) && void 0 !== Ms ? Ms : null;
      if (null === as) return {
        code: ss,
        name: as,
        reason: null !== qs && void 0 !== qs ? qs : `${Ys}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: bs,
        canReconnect: vs = !1
      } = Ps.b[as], Fs = ss === Ps.b.outdatedVersion.code || ss === Ps.b.loadRecaptchaError.code;
      return {
        code: ss,
        name: as,
        reason: "" !== bs ? bs : null !== qs && void 0 !== qs ? qs : ss === Ps.b.gameOrPluginKick.code ? gs : `Code: ${ss}`,
        canReconnect: vs,
        automaticallyReconnect: ss === Ps.b.customGameUpdated.code || ss === Ps.b.duplicateLobbyNameError.code,
        requiresRefresh: Fs
      }
    }
  },
  38966: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => zs,
      g: () => bs,
      h: () => as,
      i: () => gs,
      m: () => Fs
    });
    class Ps extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function as(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const Ys = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function bs(ss) {
      var Ms;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof Ps || as(ss) && Ys.test(null !== (Ms = ss.stack) && void 0 !== Ms ? Ms : "")
    }

    function gs(ss, Ms) {
      if (bs(ss)) throw ss;
      console.error(Ms, ss)
    }

    function vs(ss, Ms, qs, as, Ys) {
      if (Ms % as !== 0 || Ms + qs > ss.byteLength) throw new Ps(`${Ys}: ${qs} bytes at ${Ms}, ${as}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function Fs(ss, Ms, qs, Ps, as) {
      return 0 === qs ? null : (vs(Ms, qs, Ps * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, as), new ss(Ms, qs, Ps))
    }

    function zs(ss, Ms, qs, Ps, as) {
      return 0 === Ms ? null : (vs(ss, Ms, qs, Ps, as), new DataView(ss, Ms, qs))
    }
  },
  38892: (ss, Ms, qs) => {
    qs.d(Ms, {
      C: () => YM,
      D: () => gM,
      G: () => MM,
      J: () => XM,
      K: () => zM,
      M: () => vM,
      N: () => oM,
      Q: () => BM,
      R: () => cM,
      U: () => dM,
      X: () => FM,
      Y: () => OM,
      _: () => Ls,
      ab: () => tM,
      cb: () => UM,
      d: () => ks,
      e: () => SM,
      gb: () => Ts,
      h: () => nM,
      ib: () => ls,
      j: () => ZM,
      m: () => EM,
      p: () => DM,
      s: () => WM,
      u: () => QM,
      y: () => KM
    });
    var Ps = qs(436),
      as = qs(948),
      Ys = qs(951),
      bs = qs(25),
      gs = qs(4321),
      vs = qs(1087),
      Fs = qs(5866),
      zs = qs(4436),
      Xs = qs(4478),
      ds = qs(90),
      os = qs(830),
      Bs = qs(1014),
      Os = qs(36),
      is = qs(1011),
      Ds = qs(808),
      ts = qs(1037),
      Gs = qs(1133),
      Zs = qs(1003),
      Us = qs(821),
      Qs = qs(813),
      Ws = qs(6512),
      Es = qs(38894),
      cs = qs(1191),
      Ss = qs(38896),
      ps = qs(38905),
      Hs = qs(36361),
      Ks = qs(38910),
      ns = qs(38913);
    const Is = "bloxd-webgpuOffAfterLoss",
      ks = "context:webgl",
      xs = "probe:threw";

    function Ls(ss) {
      return ss.includes("Web page caused context loss and was blocked")
    }

    function Ts() {
      const ss = document.createElement("canvas");
      let Ms = "";
      ss.addEventListener("webglcontextcreationerror", (ss => {
        Ms = ss.statusMessage
      }));
      try {
        var qs, Ps;
        null === (qs = ss.getContext("webgl")) || void 0 === qs || null === (Ps = qs.getExtension("WEBGL_lose_context")) || void 0 === Ps || Ps.loseContext()
      } catch (as) {
        return String(as)
      }
      return Ms
    }

    function ls(ss) {
      let Ms;
      try {
        Ms = ss.getContext("webgl", {
          powerPreference: Us.c
        })
      } catch {
        Ms = null
      }
      if (null === Ms) return null;
      let qs = null;
      try {
        const ss = Ms.getParameter(Ms.MAX_TEXTURE_SIZE);
        qs = "number" === typeof ss && ss > 0 ? ss : null
      } catch {
        qs = null
      }
      try {
        var Ps;
        null === (Ps = Ms.getExtension("WEBGL_lose_context")) || void 0 === Ps || Ps.loseContext()
      } catch {}
      return qs
    }
    const As = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function fs() {
      return "ios" === (0, ds.getOperatingSystem)() ? "ios" : "other"
    }
    const Rs = "mali_valhall",
      ys = "mali_bifrost";
    const Cs = new Set(["nvidia_pre_turing"]),
      es = new Set(["intel_gen7_8"]),
      hs = new Set(["intel_gen11"]);
    const Ns = new Set(["powervr_rogue"]);

    function us(ss, Ms, qs) {
      return As.has(ss) ? "android_arm" === ss && Ms === ys ? "bifrost_webgl2" : "android_arm" === ss && Ms === Rs && "mobileAndroid" !== qs ? "webgpu_default" : "webgl_default" : null
    }

    function Vs(ss) {
      return function(ss) {
        try {
          return ss()
        } catch {
          return null
        }
      }((() => {
        var Ms, qs, Ps, bs;
        const gs = null !== (Ms = null === (qs = ss.info) || void 0 === qs ? void 0 : qs.vendor) && void 0 !== Ms ? Ms : "";
        return "windows" === (0, ds.getOperatingSystem)() && "" !== gs && "intel" !== (0, ds.normaliseGpuVendor)(gs) ? null : ((0, ds.seedGpuVendor)(gs), (0, Gs.d)() ? "webgl_default" : us((0, as.i)(), function(ss, Ms, qs) {
          return qs !== ys || "" !== ss && !(0, Ys.l)(ss, ys) ? (0, Ys.f)(ss, Ms) : ys
        }(gs, null !== (Ps = null === (bs = ss.info) || void 0 === bs ? void 0 : bs.architecture) && void 0 !== Ps ? Ps : "", (0, Ys.m)()), os.siteUsed))
      }))
    }

    function ws() {
      var ss;
      return {
        gpu: null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null,
        webgl2: Ks.f,
        webgl1: () => function(ss) {
          let Ms, qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.b;
          try {
            Ms = ss.getContext("webgl")
          } catch {
            Ms = null
          }
          if (null === Ms) return [ks];
          const Ps = [];
          try {
            for (const as of qs.extensions) null === Ms.getExtension(as) && Ps.push(as);
            for (const [as, Ys] of Object.entries(qs.limits)) {
              const ss = Ms[as],
                qs = "number" === typeof ss ? Ms.getParameter(ss) : null;
              ("number" !== typeof qs || qs < Ys) && Ps.push(`limit:${as}`)
            }
            const ss = Ms.getShaderPrecisionFormat(Ms.VERTEX_SHADER, Ms.HIGH_FLOAT);
            (null === ss || ss.precision < qs.vertexHighFloatBits) && Ps.push("precision:vertex_high_float")
          } catch {
            Ps.push(xs)
          }
          try {
            var as;
            null === (as = Ms.getExtension("WEBGL_lose_context")) || void 0 === as || as.loseContext()
          } catch {}
          return Ps
        }(document.createElement("canvas")),
        webgl1First: () => ms((() => function(ss, Ms) {
          if ("chrome_os" !== ss) return !1;
          const qs = Ms();
          return null !== qs && Ns.has((0, Ys.h)(qs.vendor, qs.renderer))
        }((0, ds.getOperatingSystem)(), Us.z))),
        offAfterLoss: ss => ms((() => ss ? (0, is.C)() : bs.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: Zs.g,
        oldIntelDriver: ss => ms((() => (0, Ds.n)(ss))),
        intelGen9: ss => ms((() => (0, Ds.y)(ss))),
        storeIntelGen9Verdict: ss => {
          Os.h.setItem(Ds.R, ss)
        },
        gpuClassWebGlArm: Vs,
        storeGpuClassVerdict: ss => {
          Os.h.setItem(Ds.P, ss)
        },
        gpuClassOnWebGl: ss => (0, ts.e)(ss),
        webGlDefaultFamily: ss => {
          var Ms;
          const qs = (0, Ys.f)(ss.vendor, ss.architecture);
          return function(ss, Ms) {
            return es.has(Ms) || "chrome_os" === ss && hs.has(Ms)
          }(null !== (Ms = (0, ds.pageOperatingSystem)()) && void 0 !== Ms ? Ms : "other", qs)
        },
        storeWebGlDefaultFamilyVerdict: ss => {
          Os.h.setItem(Ds.V, ss)
        },
        override: () => rs(),
        claimed: () => {
          const ss = sM((0, vs.j)());
          return "webgpu" === ss && (0, Gs.d)() ? null : ss
        },
        webGpuSetting: () => {
          if ((0, Gs.d)()) return null;
          const ss = Os.h.getItem(Ps.uc);
          return "boolean" === typeof ss ? ss : null
        },
        heldBack: () => ts.h,
        storeHoldbackSpared: ss => {
          Os.h.setItem(Ds.K, ss)
        },
        intelGen9OnWebGl: () => ts.j,
        WB: () => ms((() => (0, Xs.f)(ds.featureFlags.settings.canUseShaderPacks))),
        windows: () => ms((() => "windows" === (0, ds.getOperatingSystem)())),
        defaultCompatibility: Hs.d
      }
    }

    function rs() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, gs.r)("render") && "webgl1" === (0, gs.n)("renderer")) return "webgl1";
      const Ms = [() => new URLSearchParams(window.location.search).get(zs.c), () => Os.h.getItem(zs.d), () => {
        const Ms = localStorage.getItem(Is);
        return null !== Ms && ss && localStorage.removeItem(Is), "1" === Ms ? "webgl2" : null
      }];
      for (const qs of Ms) {
        let ss = null;
        try {
          ss = sM(qs())
        } catch {}
        if (null !== ss) return ss
      }
      return null
    }

    function ms(ss) {
      try {
        return ss()
      } catch {
        return !1
      }
    }

    function sM(ss) {
      return "lite" === ss ? "webgpu" : "webgl2" === ss || "babylon" === ss ? "webgl" : null
    }

    function MM(ss) {
      return "none" === ss || "compatibility_mode" === ss
    }
    async function qM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ws();
      const Ms = await async function(ss) {
        const Ms = aM(ss),
          {
            source: qs
          } = Ms,
          Ps = !Ms.asked,
          as = "gpu" in Ms && Ms.heldBack,
          bs = function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return as && !MM(ss) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: qs
            } : {
              reason: ss,
              adapter: Ms,
              source: qs
            }
          };
        if (!("gpu" in Ms)) return bs(Ms.refused);
        let gs;
        try {
          gs = await (0, cs.l)((0, Qs.q)(Ms.gpu, {
            compatibility: PM(ss, Ms)
          }), pM, `requestAdapter didn't settle in ${pM/1e3} s`)
        } catch {
          return bs("adapter_error")
        }
        if ("string" === typeof gs) return bs(gs);
        const {
          adapter: vs,
          compatibility: Fs
        } = gs, zs = (0, Qs.c)(vs);
        if ((0, Qs.k)(vs)) return bs("software_adapter", zs);
        const Xs = ss.windows() && function(ss) {
          return Cs.has((0, Ys.f)(ss.vendor, ss.architecture))
        }(zs);
        if (ss.storeHoldbackSpared(Xs), as && !Xs) return bs("webgl_holdback");
        const ds = ss.intelGen9(vs);
        ss.storeIntelGen9Verdict(ds);
        const os = ds ? null : ss.gpuClassWebGlArm(vs);
        ss.storeGpuClassVerdict(null !== os && void 0 !== os && os);
        const Bs = ss.webGlDefaultFamily(zs);
        if (ss.storeWebGlDefaultFamilyVerdict(Bs), Ps && ss.oldIntelDriver(vs)) return bs("old_intel_driver", zs);
        if ("default" === qs && ds && ss.intelGen9OnWebGl()) return bs("intel_gen9", zs);
        if ("default" === qs && null !== os && ss.gpuClassOnWebGl(os)) return bs("gpu_class_webgl", zs);
        if ("default" === qs && Bs) return bs("gpu_wasm_arm", zs);
        return bs(Fs ? "compatibility_mode" : "none", zs)
      }(ss);
      if (MM(Ms.reason)) return {
        backend: "webgpu",
        ...Ms
      };
      const qs = "webgl1" === ss.override(),
        Ps = "not_requested" === Ms.reason && ("override" === Ms.source || "claim" === Ms.source),
        as = !qs && !Ps && ss.webgl1First();
      if (!qs && !as && ss.webgl2()) return {
        backend: "webgl",
        ...Ms
      };
      const bs = ss.webgl1();
      return 0 === bs.length ? {
        backend: "webgl1",
        ...Ms
      } : as && ss.webgl2() ? {
        backend: "webgl",
        ...Ms
      } : {
        missing: bs
      }
    }

    function PM(ss, Ms) {
      let {
        source: qs,
        asked: Ps
      } = Ms;
      return Ps || "default" === qs ? (0, Hs.j)(Ps, ss.defaultCompatibility) : void 0
    }

    function aM(ss) {
      const Ms = ss.override(),
        qs = ss.webGpuSetting(),
        Ps = null === Ms && !0 !== qs && ss.WB(),
        as = null !== Ms || null !== qs || Ps ? null : ss.claimed(),
        Ys = null !== Ms ? "override" : !0 === qs ? "setting" : Ps ? "pack" : !1 === qs ? "setting" : null !== as ? "claim" : "default",
        bs = function(ss) {
          return "override" === ss || "setting" === ss
        }(Ys);
      if ("webgl" === Ms || "webgl1" === Ms || "webgl" === as || "setting" === Ys && !1 === qs) return {
        source: Ys,
        asked: bs,
        refused: "not_requested"
      };
      if (!ss.gpu) return {
        source: Ys,
        asked: bs,
        refused: "no_webgpu_api"
      };
      const gs = "default" === Ys && ss.heldBack();
      if (gs && !ss.windows()) return {
        source: Ys,
        asked: bs,
        refused: "webgl_holdback"
      };
      const vs = bs ? null : ss.offAfterLoss("pack" === Ys) ? "off_after_loss" : ss.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== vs ? {
        source: Ys,
        asked: bs,
        refused: gs ? "webgl_holdback" : vs
      } : {
        source: Ys,
        asked: bs,
        heldBack: gs,
        gpu: ss.gpu
      }
    }

    function YM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...ws(),
          override: () => rs(!1)
        },
        Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ds.isWebKit,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs;
      try {
        if (!Ms()) return !1;
        const Ps = aM(ss);
        if (!("gpu" in Ps) || Ps.heldBack) return !1;
        const as = "default" === Ps.source ? us(qs(), "apple", os.siteUsed) : null;
        return null === as || !ss.gpuClassOnWebGl(as)
      } catch (Ps) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Ps), !1
      }
    }
    let bM = !1;
    async function gM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws();
      if (null === ss) return null;
      const qs = await qM(Ms);
      return bM = !("missing" in qs) && "webgpu" === qs.backend && "claim" === qs.source, "missing" in qs ? qs : {
        ...qs,
        load: ss[qs.backend]
      }
    }
    async function vM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws().gpu,
        Ps = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== ss.backend) return !1;
      const as = iM(ss, Ms, "indirectDraws", "off", "on");
      if (null !== as) return as;
      if (null !== ss.adapter && (0, Ds.B)(ss.adapter, Ps)) return !0;
      if (null === qs) return !1;
      try {
        var Ys;
        const ss = await (0, cs.l)(qs.requestAdapter({
          powerPreference: "low-power"
        }).then((async ss => (null !== ss && await (0, Qs.g)(ss), ss))), pM, `the low-power requestAdapter didn't settle in ${pM/1e3} s`);
        return (0, Ds.B)(null !== (Ys = null === ss || void 0 === ss ? void 0 : ss.info) && void 0 !== Ys ? Ys : {}, Ps)
      } catch (bs) {
        return bs instanceof cs.f
      }
    }

    function FM(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ds.pageOperatingSystem)();
      if ("webgpu" !== ss.backend) return !1;
      const as = iM(ss, Ms, "terrainFetch", "texture", "storage");
      return null !== as ? as : null !== ss.adapter && ((0, Ds.t)(ss.adapter, qs) || (0, Ds.q)(ss.adapter, Ps))
    }

    function zM(ss, Ms) {
      if ("webgpu" !== ss.backend) return !1;
      const qs = iM(ss, Ms, "skyOrder", "early", "last");
      return null !== qs ? qs : null !== ss.adapter && (0, Ys.f)(ss.adapter.vendor, ss.adapter.architecture) === Rs
    }

    function XM(ss, Ms) {
      if ("webgpu" !== ss.backend) return !1;
      const qs = iM(ss, Ms, "uploadCopies", "off", "on");
      return null !== qs ? qs : null !== ss.adapter && "powervr_rogue" === (0, Ys.f)(ss.adapter.vendor, ss.adapter.architecture)
    }

    function dM(ss, Ms, qs) {
      if ("webgpu" !== ss.backend) return !1;
      const Ps = iM(ss, Ms, "sceneDepth", "off", "on");
      return null !== Ps ? Ps : null !== ss.adapter && (0, Ds.u)(ss.adapter, qs)
    }

    function oM(ss, Ms) {
      return "webgl" === ss.backend ? iM(ss, Ms, "instancedTerrain", "1", "0") : null
    }

    function BM(ss, Ms) {
      return "webgl" === ss.backend ? iM(ss, Ms, "lifeformFold", "1", "0") : null
    }

    function OM(ss, Ms) {
      return "webgpu" !== ss.backend || Ms && (null === ss.adapter || !(0, is.F)(ss.adapter))
    }

    function JM(ss, Ms, qs, Ps) {
      const as = new URLSearchParams(Ms).get(qs),
        Ys = null !== as && void 0 !== as ? as : null === ss ? null : (0, vs.e)(qs);
      return null !== Ys && Ps(Ys) ? (bM ||= null === as && "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Ys) : null
    }

    function iM(ss, Ms, qs, Ps, as) {
      const Ys = JM(ss, Ms, qs, (ss => ss === Ps || ss === as));
      return null === Ys ? null : Ys === Ps
    }

    function DM(ss) {
      return null !== ss && "missing" in ss
    }

    function tM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !UM(),
        qs = arguments.length > 2 ? arguments[2] : void 0;
      return Ms ? function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs.d,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Ps = "start_failed" === ss || "pipeline_failed" === ss,
            as = (0, ns.k)(ss, qs),
            Ys = Ms.turnOffWebGpuAfterDeviceLoss(Ps ? "visible" : (0, is.l)((0, Bs.k)()), Ps, as);
          return bM && (0, vs.u)("webgpuLoss"), Ms.isWebGpuOffAfterLoss() && "webgpu" === sM(Os.h.getItem(zs.d)) && Os.h.removeItem(zs.d), (0, gs.r)("webgpuloss") && (0, Fs.c)((Ms => {
            var qs;
            Ms.noteWebGpuLoss("wasm", Ys ? ss : `${ss}, which storage didn't keep`, null !== (qs = as.message) && void 0 !== qs ? qs : null)
          })), Ys
        } catch {
          return !1
        }
      }(ss, bs.d, qs) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const GM = "framePacing";

    function ZM(ss, Ms) {
      const qs = JM("webgpu" === (null === Ms || void 0 === Ms ? void 0 : Ms.backend) ? Ms : null, ss, GM, (ss => /^\d{1,9}$/.test(ss)));
      return null === qs ? void 0 : Number(qs)
    }

    function UM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === sM(new URLSearchParams(ss).get(zs.c))
      } catch {
        return !1
      }
    }

    function QM(ss) {
      return !!WM(ss) || ss instanceof Error && !(ss instanceof WebAssembly.RuntimeError) && ss.message.startsWith(`${Ws.m.RenderSurfaceUnusable}:`)
    }

    function WM(ss) {
      const {
        name: Ms,
        message: qs
      } = null !== ss && void 0 !== ss ? ss : {};
      return "InvalidStateError" === Ms && "string" === typeof qs && qs.startsWith("GPUDevice.")
    }

    function EM(ss) {
      const Ms = ss;
      return "function" === typeof Ms.ags && "function" === typeof Ms.ggs ? Ms : null
    }

    function cM(ss) {
      return "function" === typeof ss.di ? ss : null
    }
    const SM = "openRenderer";
    const pM = 5e3,
      HM = 15e3;

    function KM(ss, Ms, qs, Ps, as, Ys) {
      return (0, cs.l)(function(ss, Ms, qs, Ps, as, Ys) {
        const bs = (0, Ss.h)(ss, Ms, (() => ss.di(qs, Ps, as, Ys.indirectHangs, Ys.storagePullBreaks, Ys.splitPassBreaks, Ys.earlySky, Ys.instancedTerrain, Ys.cellLight, Ys.framesAhead, Ys.webGpuRestores, Ys.bufferCopiesCrash, Ys.khrWarmLinks, Ys.heldFrames, Ys.lifeformFold))),
          {
            firstVertex: gs
          } = Ys;
        return void 0 === gs ? bs : bs.then((ss => ((0, ps.e)(qs, gs), ss)))
      }(ss, Ms, qs, Ps, as, Ys), HM, `${Ws.m.RenderSurfaceUnusable}: the renderer didn't open in ${HM/1e3} s`, IM)
    }
    async function nM(ss, Ms, qs, Ps, as, Ys) {
      if ("function" !== typeof ss.Hvs) throw new Error("this core has no set_renderer");
      const bs = await KM(Ms, SM, qs, as, Ps, Ys);
      try {
        ss.Hvs(bs)
      } catch (gs) {
        throw IM(bs), gs
      }
    }

    function IM(ss) {
      try {
        ss.free()
      } catch {}
    }
  },
  39059: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    const Ps = {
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
  38951: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Bs,
      e: () => Os,
      g: () => ds,
      j: () => Xs
    });
    const Ps = 2e3,
      as = "unavailable";
    let Ys = () => Promise.resolve().then((() => qs(2177))),
      bs = null,
      gs = null,
      vs = Fs();

    function Fs() {
      let ss = () => {};
      return {
        promise: new Promise((Ms => {
          ss = () => {
            Ms(null)
          }
        })),
        resolve: ss
      }
    }

    function zs() {
      if (null === bs) {
        const ss = Ys();
        bs = ss, ss.then((Ms => {
          bs === ss && (gs = Ms)
        }), (() => {
          bs === ss && (bs = null)
        }))
      }
      return bs
    }

    function Xs() {
      zs().catch((() => {}))
    }

    function ds() {
      vs.resolve()
    }

    function os(ss, Ms, qs, Ps) {
      if (null === ss) return {
        errorKind: Ms,
        fingerprint: as,
        dedupe: `${Ms}|${Ps}`
      };
      const {
        fingerprint: Ys
      } = ss.clientErrorKey(Ms, qs, Ps);
      return {
        errorKind: Ms,
        fingerprint: Ys,
        dedupe: Ys
      }
    }

    function Bs(ss, Ms, qs, Ps) {
      return null === gs ? Ps ? (Xs(), os(null, ss, Ms, qs)) : null : os(gs, ss, Ms, qs)
    }
    async function Os(ss, Ms, qs) {
      let as;
      const Ys = new Promise((ss => {
        as = setTimeout((() => {
          ss(null)
        }), Ps)
      }));
      try {
        return os(await Promise.race([zs(), Ys, vs.promise]), ss, Ms, qs)
      } catch {
        return os(null, ss, Ms, qs)
      } finally {
        clearTimeout(as)
      }
    }
  },
  38943: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      BUILT_IN_ANIMATIONS_SITE: () => PM,
      CAMERA_DIRECTOR_SITE: () => FM,
      CORE_ERRORS_SITE: () => hs,
      EVENT_OVERFLOW_SITE: () => qM,
      FIRST_VIEW_SITE: () => bM,
      GraphicsLostError: () => gq,
      JOIN_SITE: () => us,
      LEAVE_SITE: () => Vs,
      MAIN_THREAD_SITE: () => gM,
      MODEL_FEED_SITE: () => ws,
      MODEL_POOL_SITE: () => rs,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => dM,
      NON_FATAL_REPORTS_PER_SESSION: () => nM,
      PREVIEW_ANIMATIONS_SITE: () => MM,
      RENDER_RELOAD_SITE: () => sM,
      REQUEST_DEVICE_SITE: () => vM,
      TEXTURE_NAMES_SITE: () => ms,
      TEXTURE_PACK_FEED_SITE: () => aM,
      TEXTURE_PACK_SWAP_SITE: () => YM,
      TurnstilePageError: () => Dq,
      WASM_LOAD_SITE: () => Ns,
      countRenderLost: () => MP,
      crashError: () => lM,
      crashReportsSettled: () => VM,
      deviceLossFields: () => sq,
      deviceLossWords: () => rq,
      flushCrashReports: () => NM,
      joinFailureCode: () => tq,
      loadRecoveryCode: () => dq,
      lokiTransport: () => OM,
      modelFailureCode: () => cq,
      readTrap: () => Pq,
      renderLoss: () => sP,
      renderReloadMessage: () => jq,
      reportCameraDirectorFault: () => Nq,
      reportCoreErrors: () => jM,
      reportCrash: () => AM,
      reportDataLoadFailure: () => gP,
      reportDisconnect: () => Wq,
      reportDroppedRequiredLimits: () => Bq,
      reportEventOverflow: () => kq,
      reportFirstViewNoTerrain: () => Rq,
      reportFirstViewUnshown: () => yq,
      reportLightFault: () => Tq,
      reportLoadRecovery: () => oq,
      reportLoadReload: () => Jq,
      reportMainStall: () => Cq,
      reportMemoryShed: () => Aq,
      reportModelFailure: () => Sq,
      reportModelPoolFailure: () => pq,
      reportModelsModuleRetry: () => Hq,
      reportNoBackendRetry: () => zq,
      reportPageJoinFailure: () => Zq,
      reportReconnectGaveUp: () => Eq,
      reportRenderRecovery: () => CM,
      reportRenderReload: () => aP,
      reportReplayFault: () => hq,
      reportStaleBuildReload: () => FP,
      reportStoppedCore: () => Yq,
      reportTerrainTextureFailure: () => YP,
      reportTexturePackFeedLoadFailure: () => nq,
      reportTexturePackKeptOut: () => Iq,
      reportUnstreamedCoreLoad: () => iq,
      reportUnusedSeat: () => Qq,
      reportWorkerLost: () => xq,
      reportWorkerStartTimeout: () => eq,
      reportWorldgenGaveUp: () => lq,
      reportWorldgenLoadFailure: () => Kq,
      reportWorldgenWorkerLost: () => Lq,
      resetCrashReports: () => wM,
      setCrashAdPreload: () => WM,
      setCrashBackend: () => QM,
      setCrashScreen: () => GM,
      setCrashTransport: () => DM,
      showCrash: () => aq,
      showJoinFailure: () => Gq,
      showUnsupported: () => vq,
      unknownSkyWords: () => rM,
      unsupportedCrashScreen: () => Fq,
      warmCrashCounts: () => RM
    });
    var Ps = qs(782),
      as = qs(105),
      Ys = qs(888),
      bs = qs(1654),
      gs = qs(1578),
      vs = qs(2191),
      Fs = qs(951),
      zs = qs(2184),
      Xs = qs(5565),
      ds = qs(38951),
      os = qs(6510),
      Bs = qs(38953),
      Os = qs(36251),
      is = qs(2861),
      Ds = qs(36248),
      ts = qs(5737),
      Gs = qs(830),
      Zs = qs(821),
      Us = qs(2868),
      Qs = qs(8188),
      Ws = qs(1191),
      Es = qs(38959),
      cs = qs(38992),
      Ss = qs(38999),
      ps = qs(39003),
      Hs = qs(39008),
      Ks = qs(38924),
      ns = qs(2794),
      Is = qs(2797),
      ks = qs(39039),
      xs = qs(38995),
      Ls = qs(39051),
      Ts = qs(39062),
      ls = qs(1048),
      As = qs(5075),
      fs = qs(38657),
      Rs = qs(38896),
      ys = qs(38662),
      Cs = qs(39064);
    const es = "[bloxd-wasm-client]",
      hs = "coreErrors",
      Ns = "wasmLoad",
      us = "join",
      Vs = "leave",
      ws = "modelFeed",
      rs = "modelWorkerPool",
      ms = "textureNames",
      sM = "renderReload",
      MM = "previewAnimations",
      qM = "eventOverflow",
      PM = "builtInAnimations",
      aM = "texturePackFeed",
      YM = "texturePackSwap",
      bM = "firstView",
      gM = "mainThread",
      vM = "requestDevice",
      FM = "cameraDirector",
      zM = 300,
      XM = 64,
      dM = 8;
    let oM = 0;
    const BM = new Set,
      OM = (ss, Ms) => {
        const qs = EM[ss.kind],
          Ps = {
            backend: ZM,
            adPreload: UM
          };
        if (null === qs) return void JM(ss, Ms, Ps, null);
        const as = (0, ds.c)(qs, ss.message, ss.code, ss.fatal);
        null === as ? hM("Loki", (async () => {
          JM(ss, Ms, Ps, await (0, ds.e)(qs, ss.message, ss.code))
        })) : JM(ss, Ms, Ps, as)
      };

    function JM(ss, Ms, qs, Ps) {
      let {
        backend: as,
        adPreload: Ys
      } = qs;
      const {
        kind: bs,
        code: vs,
        site: Fs,
        fatal: Xs,
        details: ds
      } = ss;
      if (!Xs)
        if (null === Ps || (0, zs.e)(Ps.errorKind) || BM.has(Ps.dedupe)) {
          if (oM >= dM) return;
          oM++
        } else BM.add(Ps.dedupe);
      const os = {
        ...ds,
        kind: bs,
        code: vs,
        site: Fs,
        fatal: String(Xs),
        backend: as
      };
      Ys && (os.adPreload = "true"), null !== Ps && (os.errorKind = Ps.errorKind, os.fingerprint = Ps.fingerprint), Ms instanceof Error && "string" === typeof Ms.stack && (os.causeStack = Ms.stack.slice(0, 2e3)), (0, gs.xO)(lM(ss, Ms), os)
    }
    let iM = OM;

    function DM(ss) {
      const Ms = iM;
      return iM = ss, Ms
    }
    let tM = () => {};

    function GM(ss) {
      const Ms = tM;
      return tM = ss, Ms
    }
    let ZM = "unpicked",
      UM = !1;

    function QM(ss) {
      ZM = ss
    }

    function WM(ss) {
      UM = ss
    }
    const EM = {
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
      cM = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      SM = new Set(["unstreamedLoad"]),
      pM = new Set(["linkCensus", "linksReadAfterView"]);

    function HM(ss) {
      return pM.has(ss) || SM.has(ss)
    }
    let KM = !1;
    const nM = 20,
      IM = new Map;
    let kM = 0,
      xM = 0;
    const LM = new Set,
      TM = new Set;

    function lM(ss, Ms) {
      const qs = Object.assign(new Error(`${ss.code}: ${ss.message}`), {
        name: "WasmClientCrash",
        cause: null !== Ms && void 0 !== Ms ? Ms : void 0
      });
      return Ms instanceof Error && Ms.stack && (qs.stack = Ms.stack), qs
    }

    function AM(ss) {
      var Ms, Ps;
      const {
        kind: as,
        code: Ys,
        site: bs,
        fatal: gs,
        message: Fs,
        error: zs
      } = ss, Xs = !1 !== ss.toTransport && !SM.has(as), ds = !gs && Xs && !pM.has(as), os = {
        kind: as,
        code: Ys,
        site: bs,
        fatal: gs,
        message: Fs,
        details: null !== (Ms = ss.details) && void 0 !== Ms ? Ms : {}
      }, Bs = `${Ys}@${bs}${void 0===ss.instance?"":`#${ss.instance}`}${gs?"!":""}`, Os = (null !== (Ps = IM.get(Bs)) && void 0 !== Ps ? Ps : 0) + 1;
      if (IM.set(Bs, Os), 1 === Os && (HM(as) || eM((() => {
          const Ms = ss.countAs;
          void 0 === Ms || LM.has(Ms.errorKind) ? (0, vs.m)(as, Ys, Fs) : (0, vs.k)(Ms.errorKind, Ms.code, `${Ms.error.name}: ${Ms.error.message}`)
        }))), void 0 !== ss.countAs && 1 === Os && yM(ss.countAs), Os > 1 ? 0 === (Os & Os - 1) && eM((() => {
          console.warn(`${es} ${Ys} at ${bs} reported ${Os} times`)
        })) : ds && kM >= nM ? eM((() => {
          console.warn(`${es} ${as} ${Ys} at ${bs}: ${Fs} (not sent: the session's ${nM} went)`, os.details, null !== zs && void 0 !== zs ? zs : "")
        })) : (ds && kM++, function(ss, Ms, Ps, as) {
          var Ys, bs;
          const {
            kind: gs,
            code: Fs,
            site: zs,
            fatal: Xs,
            message: ds,
            details: os
          } = ss;
          eM((() => {
            (Xs ? console.error : console.warn)(`${es} ${gs} ${Fs} at ${zs}: ${ds}`, os, null !== Ms && void 0 !== Ms ? Ms : "")
          }));
          const Bs = cM[gs],
            Os = null !== (Ys = null !== (bs = EM[gs]) && void 0 !== bs ? bs : Bs) && void 0 !== Ys ? Ys : null;
          as || null === Os || fM((async () => {
            const {
              reportCappedWasmFailure: Ms,
              reportUncappedWasmFailure: Ps,
              reportWasmFailure: as
            } = await qs.e(236).then((() => qs(36240))), Ys = pM.has(gs) ? Ps : void 0 === Bs ? as : Ms, bs = function(ss) {
              let {
                kind: Ms,
                site: qs,
                fatal: Ps,
                details: as
              } = ss;
              if ("crash" !== Ms) return;
              return {
                ...as,
                site: qs,
                fatal: String(Ps)
              }
            }(ss), zs = () => {
              void 0 === bs ? Ys(Os, ds, Fs) : Ys(Os, ds, Fs, bs)
            };
            HM(gs) ? (0, vs.d)(zs) : zs()
          }));
          Ps && eM((() => {
            iM(ss, Ms)
          }))
        }(os, zs, Xs, void 0 !== ss.countAs)), gs) {
        var is;
        const Ms = null !== (is = ss.screen) && void 0 !== is ? is : {
          text: (0, Ts.f)(os, !0),
          reload: !0,
          stillBlocked: null
        };
        eM((() => {
          tM(Ms)
        }))
      }
      return os
    }

    function fM(ss) {
      hM("counts", (async () => {
        const {
          peekVisitSessionId: Ms
        } = await Promise.resolve().then((() => qs(1072)));
        null !== Ms() && (await ss(), KM = !0)
      }))
    }

    function RM() {
      Promise.all([Promise.resolve().then((() => qs(1072))), qs.e(236).then((() => qs(36240)))]).catch((ss => {
        console.warn(`${es} the counts' modules didn't load ahead`, ss)
      }))
    }

    function yM(ss) {
      LM.has(ss.errorKind) || (LM.add(ss.errorKind), fM((async () => {
        const {
          reportClientError: Ms
        } = await Promise.resolve().then((() => qs(2168)));
        Ms(ss.errorKind, ss.error, ss.code, !0, void 0, ss.fields)
      })))
    }

    function CM(ss, Ms) {
      hM("render_lost", (async () => {
        const [{
          reportClientError: Ps
        }, {
          CAPPED_COUNTS_VISIT_CAP: as
        }] = await Promise.all([Promise.resolve().then((() => qs(2168))), qs.e(236).then((() => qs(36240)))]);
        Ps("render_lost", Ms, ss, !0, as)
      }))
    }

    function eM(ss) {
      try {
        ss()
      } catch (Ms) {
        try {
          console.warn(`${es} could not send a report`, Ms)
        } catch {}
      }
    }

    function hM(ss, Ms) {
      try {
        const qs = Ms().catch((Ms => {
          console.warn(`${es} could not send the report to ${ss}`, Ms)
        })).finally((() => {
          TM.delete(qs)
        }));
        TM.add(qs)
      } catch (qs) {
        console.warn(`${es} could not send the report to ${ss}`, qs)
      }
    }
    async function NM(ss) {
      let Ms;
      (0, ds.g)();
      const qs = new Promise((qs => {
        Ms = setTimeout(qs, ss)
      }));
      await Promise.race([uM(), qs]), clearTimeout(Ms)
    }
    async function uM() {
      if (await Promise.allSettled([...TM]), KM) try {
        const {
          flushClientAnalyticsEvents: ss
        } = await Promise.resolve().then((() => qs(1825)));
        await ss()
      } catch (ss) {
        console.warn(`${es} could not send the counts`, ss)
      }
    }
    async function VM() {
      for (; TM.size > 0;) await Promise.allSettled([...TM])
    }

    function wM() {
      IM.clear(), kM = 0, KM = !1, oM = 0, BM.clear(), xM = 0, LM.clear(), (0, Bs.s)()
    }

    function rM(ss) {
      const Ms = "object" === typeof ss && null !== ss ? ss.type : ss;
      return "string" !== typeof Ms ? "sky not named" : `sky ${JSON.stringify(Array.from(Ms).slice(0,XM).join(""))}`
    }

    function jM(ss, Ms, qs, Ps) {
      xM += Ms;
      for (const {
          code: gs,
          detail: vs
        }
        of ss) {
        var as, Ys, bs;
        const ss = (0, os.ze)(gs),
          Ms = (0, Bs.h)(gs, vs),
          Fs = Ms ? "CORE-RenderLinkPending" : `CORE-${ss}`,
          zs = (0, Bs.b)(gs, vs),
          Xs = null === Ps || void 0 === Ps ? void 0 : Ps(gs, vs),
          ds = void 0 !== (null === zs || void 0 === zs ? void 0 : zs.gpuDetails),
          is = ds ? null === (as = (0, Zs.v)()) || void 0 === as ? void 0 : as.renderer : void 0,
          Ds = ds ? ` ${(0,Bs.m)()}` : "",
          ts = Array.from([is && `gpu ${(0,Os.b)(is)}`, Xs].filter(Boolean).join("; ")).slice(0, zM).join(""),
          Gs = `core error ${ss}${null!==(Ys=null===zs||void 0===zs?void 0:zs.words)&&void 0!==Ys?Ys:""}${Ds}${ts?`: ${ts}`:""}`,
          Us = {
            errorCode: String(gs),
            detail: String(vs),
            droppedBefore: String(xM),
            wasmBuild: qs.wasm,
            clientVersion: qs.client,
            ...null === zs || void 0 === zs ? void 0 : zs.gpuDetails,
            ...sq(gs, vs)
          };
        null !== zs && (0, Bs.q)(zs) ? eM((() => {
          console.warn(`${es} coreError ${Fs}: ${Gs} (not sent: the session's render warnings of its kind went)`, Us)
        })) : mM(gs) ? eM((() => {
          console.warn(`${es} coreError ${Fs}: ${Gs} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Us)
        })) : AM({
          kind: Ms ? "recovered" : qq(gs, vs),
          code: Fs,
          site: hs,
          fatal: !1,
          message: Gs,
          details: Us,
          instance: null !== (bs = null === zs || void 0 === zs ? void 0 : zs.instance) && void 0 !== bs ? bs : Mq(gs, vs)
        })
      }
    }

    function mM(ss) {
      if (ss !== os.M.AudioUnknownSound && ss !== os.M.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Ms,
        lobbyName: qs
      } = (0, bs.e)();
      return null !== Ms && (!!(0, Ps.o)(Ms) || ss === os.M.AudioUnknownSound && (0, as.j)(Ms, qs))
    }

    function sq(ss, Ms) {
      if (ss !== os.M.RenderDeviceLost) return;
      const qs = Ms >>> os.Y.LINKS_IN_FLIGHT_SHIFT & os.Y.LINKS_IN_FLIGHT_MAX,
        Ps = Ms >>> os.Y.OLDEST_LINK_SHIFT & os.Y.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(qs),
        oldestLinkMs: String(Ps * os.Y.OLDEST_LINK_UNIT_MS)
      }
    }

    function Mq(ss, Ms) {
      return ss === os.M.RenderDeviceLost && 0 !== (Ms & os.Y.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function qq(ss, Ms) {
      return ss === os.M.JobsHeapGaveUp ? "meshHeap" : (0, Bs.j)(ss, Ms) ? "linksReadAfterView" : (0, Bs.f)(ss, Ms) ? "linkCensus" : "coreError"
    }

    function Pq(ss) {
      return (0, fs.l)(ss instanceof Rs.e ? ss.trap : ss, ns.H, ns.gb)
    }

    function aq(ss, Ms, qs) {
      return bq(ss, Ms, qs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Yq(ss, Ms, qs) {
      return bq(ss, Ms, qs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function bq(ss, Ms, qs, Ps, as) {
      let {
        memoryDetails: Ys = {},
        memoryStep: bs
      } = Ps;
      const {
        code: gs,
        details: vs,
        message: Fs
      } = (0, Es.G)(ss, Ms), zs = [];
      Object.assign(vs, (0, ys.e)(ss.error)), null !== qs && (vs.trapKind = qs.kind, null !== qs.panic && (vs.panic = (0, fs.h)(qs.panic)), qs.refusedBytes > 0 && (vs.refusedAllocation = String(qs.refusedBytes)), zs.push((0, fs.o)(qs.kind, qs.refusedBytes))), void 0 !== bs && zs.push(`memory=${bs}`);
      const Xs = ss.error instanceof gq;
      return Xs && (0, ls.F)(), AM({
        kind: "crash",
        code: gs,
        site: ss.site,
        fatal: as,
        message: [...zs, Fs].join("; "),
        details: {
          ...vs,
          ...Ys,
          ...void 0 === bs ? {} : {
            memoryStep: bs
          }
        },
        error: ss.error,
        screen: Xs ? Fq("graphicsLost") : void 0
      })
    }
    class gq extends Error {}

    function vq(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== ss && (0, ls.F)(), AM({
        kind: "unsupported",
        code: Ms,
        site: Ns,
        fatal: !0,
        message: qs,
        details: {
          ...Ps,
          cause: ss,
          status: Ms
        },
        screen: Fq(ss)
      })
    }

    function Fq(ss) {
      const Ms = (0, Ys.u)(Gs.siteUsed),
        qs = (0, Ts.q)(ss, Ms),
        Ps = "noContext" === ss || "graphicsLost" === ss ? (0, Ts.k)(ss, Ms) : null;
      return {
        text: qs,
        reload: "general:tryAgain" === qs.confirm,
        stillBlocked: Ps
      }
    }

    function zq(ss, Ms, qs) {
      return AM({
        kind: "recovered",
        code: "reprobed" === ss ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Ns,
        fatal: !1,
        message: qs,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Ms,
          step: ss
        }
      })
    }
    const Xq = 9;

    function dq(ss) {
      const Ms = "recovered" === ss.outcome ? "recovered" : "gave_up",
        qs = "load" === ss.step ? `wasm_load_${Ms}${ss.oom?"_oom":""}` : `no_context_${Ms}`;
      return "recovered" === ss.outcome ? `${qs}_t${Math.min(ss.tries,Xq)}` : "load" === ss.step ? `${qs}_${ss.stage}` : qs
    }

    function oq(ss) {
      const {
        step: Ms,
        outcome: qs,
        tries: Ps,
        detail: as,
        details: Ys = {}
      } = ss, bs = "load" === ss.step ? {
        stage: ss.stage,
        ...ss.oom ? {
          oom: "true"
        } : {}
      } : {};
      return AM({
        kind: "recovered",
        code: dq(ss),
        site: Ns,
        fatal: !1,
        message: as,
        details: {
          ...Ys,
          step: Ms,
          outcome: qs,
          tries: String(Ps),
          ...bs
        }
      })
    }

    function Bq(ss) {
      return AM({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: vM,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ss.join(",")
        }
      })
    }
    const Oq = "reload=wasm";

    function Jq(ss, Ms, qs) {
      return AM({
        kind: "unsupported",
        code: Ms,
        site: Ns,
        fatal: !1,
        message: [Oq, qs].join("; "),
        details: {
          cause: ss,
          status: Ms,
          fallback: "wasmReload"
        }
      })
    }

    function iq() {
      const {
        code: ss,
        message: Ms
      } = As.d;
      return AM({
        kind: "unstreamedLoad",
        code: ss,
        site: Ns,
        fatal: !1,
        message: Ms
      })
    }
    class Dq extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function tq(ss) {
      return ss instanceof ps.m ? 0 === ss.code ? "JOIN-matchmake" : `JOIN-${ss.code}` : ss instanceof ps.b ? 0 === ss.code ? `JOIN-${ss.stage}` : `JOIN-${ss.stage}-${ss.code}` : ss instanceof Ss.c ? "JOIN-gameCode" : ss instanceof Dq ? "JOIN-turnstilePage" : ss instanceof ps.x ? "JOIN-trafficCheck" : ss instanceof Qs.d ? "JOIN-timeout" : "JOIN-network"
    }

    function Gq(ss, Ms) {
      const qs = (0, ys.l)(ss),
        Ps = {
          wasmBuild: Ms.wasm,
          clientVersion: Ms.client
        },
        as = ss instanceof Dq ? {
          text: (0, Ts.m)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Ys = (0, Hs.f)(ss),
        bs = "expected" !== Ys;
      return AM({
        kind: "join",
        code: tq(ss),
        site: us,
        fatal: !0,
        message: qs,
        details: Ps,
        error: ss,
        screen: as,
        toTransport: bs,
        instance: Ys
      })
    }

    function Zq(ss, Ms, qs) {
      var Ps;
      const as = (0, Hs.f)(ss),
        Ys = {
          cause: (ss instanceof ps.b || ss instanceof ps.m) && null !== (Ps = ss.serverText) && void 0 !== Ps ? Ps : "",
          sinceJoinStart: (0, Us.c)(qs.sinceJoinStartMs),
          game: qs.game,
          ...(0, Us.k)(),
          wasmBuild: Ms.wasm,
          clientVersion: Ms.client
        };
      return AM({
        kind: "pageJoin",
        code: tq(ss),
        site: us,
        fatal: !1,
        message: (0, ys.l)(ss),
        details: Ys,
        error: ss,
        toTransport: "unrecognised" === as,
        instance: as
      })
    }
    const Uq = {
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

    function Qq(ss, Ms) {
      let {
        unused: qs,
        answered: Ps,
        bC: as
      } = ss;
      const {
        code: Ys,
        message: bs
      } = Uq[qs], gs = {
        unused: qs,
        answered: String(Ps),
        bC: String(as),
        wasmBuild: Ms.wasm,
        clientVersion: Ms.client
      };
      return AM({
        kind: "seat",
        code: Ys,
        site: us,
        fatal: !1,
        message: bs,
        details: gs
      })
    }

    function Wq(ss, Ms, qs) {
      var Ps;
      let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Ps = ss.name) && void 0 !== Ps ? Ps : String(ss.code);
      const Ys = {
          closeCode: String(ss.code),
          recognised: String(null !== ss.name),
          closeReason: qs.closeReason,
          sinceJoined: (0, Us.c)(qs.sinceJoinedMs),
          game: qs.game,
          ...(0, Us.k)(),
          wasmBuild: Ms.wasm,
          clientVersion: Ms.client
        },
        bs = null === ss.name && !(0, Us.e)(ss.code);
      return AM({
        kind: "disconnect",
        code: as,
        site: Vs,
        fatal: !1,
        message: "Left room",
        details: Ys,
        toTransport: bs
      })
    }

    function Eq(ss, Ms) {
      const qs = {
        ...(0, is.p)(ss),
        wasmBuild: Ms.wasm,
        clientVersion: Ms.client
      };
      return AM({
        kind: "disconnect",
        code: `reconnect-${ss.reason}`,
        site: us,
        fatal: !1,
        message: "Reconnect failed",
        details: qs
      })
    }

    function cq(ss) {
      return ss.error instanceof Is.e ? `MODEL-${ss.error.status}` : ss.error instanceof ks.j ? "MODEL-ring" : "MODEL-network"
    }

    function Sq(ss, Ms) {
      const qs = cq(ss),
        Ps = `model file ${ss.file} ${ss.startup?"(startup) ":""}could not load`,
        as = {
          file: String(ss.file),
          url: ss.url,
          wasmBuild: Ms.wasm,
          clientVersion: Ms.client
        };
      return AM({
        kind: ss.startup ? "model" : "modelLate",
        code: qs,
        site: ws,
        fatal: ss.startup,
        message: Ps,
        details: as,
        error: ss.error
      })
    }

    function pq(ss, Ms) {
      const qs = {
        wasmBuild: Ms.wasm,
        clientVersion: Ms.client
      };
      return AM({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: rs,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: qs,
        error: ss
      })
    }

    function Hq(ss, Ms, qs) {
      const Ps = {
        delayMs: String(Ms),
        wasmBuild: qs.wasm,
        clientVersion: qs.client
      };
      ss instanceof Is.e && (Ps.status = String(ss.status));
      return AM({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: rs,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Ps,
        error: ss
      })
    }

    function Kq(ss, Ms) {
      const qs = {
        wasmBuild: Ms.wasm,
        clientVersion: Ms.client
      };
      return AM({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Es.C,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: qs,
        error: ss
      })
    }

    function nq(ss, Ms) {
      const qs = {
        wasmBuild: Ms.wasm,
        clientVersion: Ms.client
      };
      return AM({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: aM,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: qs,
        error: ss
      })
    }

    function Iq(ss, Ms, qs, Ps) {
      const as = {
        wasmBuild: Ps.wasm,
        clientVersion: Ps.client
      };
      return AM({
        kind: "texturePackKeptOut",
        code: (0, Xs.e)("wasm", ss, Ms),
        site: YM,
        fatal: !1,
        message: Ms.detail,
        details: as,
        error: qs
      })
    }

    function kq(ss, Ms) {
      const {
        frames: qs,
        acks: Ps,
        mask: as,
        outcome: Ys
      } = ss, bs = {
        frames: String(qs),
        acks: String(Ps),
        mask: String(as),
        outcome: null !== Ys && void 0 !== Ys ? Ys : "resynced",
        wasmBuild: Ms.wasm,
        clientVersion: Ms.client
      };
      return AM({
        kind: "recovered",
        code: "rejoined" === Ys ? "CORE-eventOverflowRejoin" : "failed" === Ys ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: qM,
        fatal: !1,
        message: `the event buffer refused records in ${qs} frames`,
        details: bs
      })
    }

    function xq(ss, Ms, qs) {
      return AM({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker was lost`,
        details: {
          reason: Ms,
          wasmBuild: qs.wasm,
          clientVersion: qs.client
        }
      })
    }

    function Lq(ss, Ms, qs, Ps) {
      const as = {
          reason: ss,
          pageBuild: Ps.build,
          pageAgeMin: String(Math.floor(Ps.ageMs / 6e4)),
          wasmBuild: qs.wasm,
          clientVersion: qs.client
        },
        Ys = Ms ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return AM({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Es.C,
        fatal: !1,
        message: Ys,
        details: as
      })
    }

    function Tq(ss, Ms, qs) {
      const Ps = {
        wasmBuild: qs.wasm,
        clientVersion: qs.client
      };
      return AM({
        kind: "recovered",
        code: ss,
        site: Es.n,
        fatal: !1,
        message: Ms,
        details: Ps
      })
    }

    function lq(ss, Ms) {
      const qs = {
        lastReason: ss,
        wasmBuild: Ms.wasm,
        clientVersion: Ms.client
      };
      return AM({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Es.C,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: qs
      })
    }

    function Aq(ss, Ms, qs) {
      return AM({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Es.m,
        fatal: !1,
        message: `${(0,Ks.z)(ss)}: the session shed load`,
        details: {
          cause: ss,
          ...Ms,
          wasmBuild: qs.wasm,
          clientVersion: qs.client
        }
      })
    }

    function fq(ss, Ms, qs, Ps) {
      var as, Ys;
      return {
        game: ss,
        cause: Ms,
        census: null === qs ? "none" : JSON.stringify(qs),
        gpu: null !== (as = null === (Ys = (0, Zs.v)()) || void 0 === Ys ? void 0 : Ys.renderer) && void 0 !== as ? as : "",
        browser: (0, Bs.m)(),
        wasmBuild: Ps.wasm,
        clientVersion: Ps.client
      }
    }

    function Rq(ss, Ms, qs, Ps) {
      const as = (0, Bs.p)(),
        Ys = {
          ...fq(ss, Ms, qs, Ps),
          renderWarned: String(as)
        },
        bs = `first view drew no whole terrain in ${xs.i/1e3} s, ${Ms}${as?", render warned":""}`;
      return AM({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: bM,
        fatal: !1,
        message: bs,
        details: Ys
      })
    }

    function yq(ss, Ms, qs, Ps, as) {
      const Ys = {
          ...fq(ss, qs.cause, Ps, as),
          waitedMs: String(Math.round(Ms.waitedMs)),
          visibleMs: String(Math.round(Ms.visibleMs)),
          drawnMs: String(Math.round(Ms.drawnMs)),
          frames: String(Ms.frames),
          renderPending: String(qs.renderPending),
          viewWait: null === qs.wait ? "none" : qs.wait.slice(0, 6).join(",")
        },
        bs = (0, cs.h)(Ms, qs);
      return AM({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: bM,
        fatal: !1,
        message: bs,
        details: Ys
      })
    }

    function Cq(ss, Ms, qs, Ps, as) {
      const Ys = (0, Ds.f)(),
        bs = (0, Ds.c)(ss, Ms, qs, Ps, Ys),
        gs = {
          gpuModel: Ys,
          wasmBuild: as.wasm,
          clientVersion: as.client
        };
      return AM({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: gM,
        fatal: !1,
        message: bs,
        details: gs
      })
    }

    function eq(ss, Ms, qs) {
      return AM({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker did not start`,
        details: {
          waitedMs: String(Math.round(Ms)),
          wasmBuild: qs.wasm,
          clientVersion: qs.client
        }
      })
    }

    function hq(ss, Ms, qs) {
      return AM({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ss,
        fatal: !1,
        message: `the replay's ${ss} failed`,
        details: {
          wasmBuild: qs.wasm,
          clientVersion: qs.client
        },
        error: Ms
      })
    }

    function Nq(ss, Ms) {
      const qs = {
          wasmBuild: Ms.wasm,
          clientVersion: Ms.client
        },
        Ps = ss instanceof Error ? ss.message : String(ss);
      return AM({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: FM,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: qs,
        instance: Ps,
        error: ss
      })
    }
    const uq = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Vq(ss) {
      if (0 === ss) return "none";
      const Ms = [60, 600, 3600].find((Ms => ss < Ms));
      return void 0 === Ms ? "ge3600" : `lt${Ms}`
    }

    function wq(ss, Ms) {
      return null === ss ? "unbound" : (0, ts.l)(Ms - ss)
    }

    function rq(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (ss & os.Y.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ss & os.Y.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Os.b)(Vq(ss&os.Y.FRAMES))}`, `up ${(0,Os.b)(wq(Ms,qs))}`].filter(Boolean).join(", ")
    }

    function jq(ss, Ms, qs) {
      const Ps = "lost" === Ms && void 0 !== qs ? ` (${qs})` : "";
      return `the ${ss} ${uq[Ms]}${Ps}`
    }
    const mq = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function sP(ss, Ms, qs, Ps) {
      var as;
      let {
        restoreLost: Ys = !1,
        adapterRemembered: bs = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const vs = null === qs || void 0 === qs ? void 0 : qs.message,
        Fs = "pipeline_failed" === Ms ? Ms : qs instanceof Ws.f ? "timeout" : (0, ts.q)("frames_refused" === Ms, "string" === typeof vs ? vs : ""),
        zs = null === Ps.boundAtMs ? "unbound" : `up${(0,ts.h)(gs-Ps.boundAtMs)}`,
        Xs = null === Ps.adapter ? "no adapter" : (0, ts.p)(Ps.adapter),
        ds = `${!0===Ps.indirectHangs?" ih":""}${!0===Ps.restoresSkipped?" nr":""}${Ys?" rl":""}${bs?" ar":""}`,
        os = `${Fs} ${(0,Ws.i)()?"hidden":"visible"} ${zs}${ds} ${Xs}`;
      if ("webgpu" !== ss || "lost" !== Ms && "frames_refused" !== Ms) return {
        detail: os,
        count: void 0
      };
      return {
        detail: os,
        count: {
          errorKind: "render_lost",
          error: new Error(os),
          code: (0, ts.C)(Fs, null !== (as = Ps.boundAtMs) && void 0 !== as ? as : gs, gs).code,
          fields: {
            renderBackend: Cs.c.webgpu
          }
        }
      }
    }

    function MP(ss, Ms, qs) {
      const {
        count: Ps
      } = sP("webgpu", ss, Ms, qs);
      void 0 !== Ps && yM(Ps)
    }
    const qP = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function PP(ss) {
      var Ms;
      return null !== (Ms = ss instanceof Error ? ss.reason : void 0) && void 0 !== Ms ? Ms : ""
    }

    function aP(ss, Ms, Ps) {
      var as, Ys, bs, gs, vs;
      let {
        from: zs,
        cause: Xs = "lost",
        restoreLost: ds = !1,
        adapterRemembered: os = !1,
        error: is,
        context: Ds = mq,
        session: Zs = qP
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Us = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Qs,
        count: Ws
      } = sP(ss, Xs, is, Ds, {
        restoreLost: ds,
        adapterRemembered: os
      }, Us), Es = {
        reloadFrom: null !== zs && void 0 !== zs ? zs : "",
        losses: String(Ms),
        cause: Xs,
        detail: Qs,
        vendor: null !== (as = null === (Ys = Ds.adapter) || void 0 === Ys ? void 0 : Ys.vendor) && void 0 !== as ? as : "",
        architecture: null !== (bs = null === (gs = Ds.adapter) || void 0 === gs ? void 0 : gs.architecture) && void 0 !== bs ? bs : "",
        indirectHangs: String(Ds.indirectHangs),
        restoresSkipped: String(Ds.restoresSkipped),
        restoreLost: String(ds),
        adapterRemembered: String(os),
        lossReason: PP(is),
        samples: String(Zs.samples),
        sunShadows: String(Zs.sunShadows),
        renderDistance: String(Zs.renderDistance),
        gpuFamily: null !== (vs = (0, Fs.e)()) && void 0 !== vs ? vs : "",
        browser: (0, Bs.m)(),
        siteUsed: Gs.siteUsed,
        wasmBuild: Ps.wasm,
        clientVersion: Ps.client
      }, cs = "webgpu" !== ss && void 0 !== zs ? function(ss, Ms, qs, Ps) {
        return `: ${ss}, ${Ms?"restore lost":"not restored"}, up ${(0,Os.b)(wq(qs,Ps))}`
      }(zs, ds, Ds.boundAtMs, Us) : "", Ss = `${jq(ss,Xs)}${cs}`, ps = AM({
        kind: "recovered",
        code: "CORE-renderLost",
        site: sM,
        fatal: !1,
        message: Ss,
        details: Es,
        error: is,
        countAs: Ws
      });
      return hM("ga", (async () => {
        const {
          logError: Ms
        } = await Promise.resolve().then((() => qs(4604))), Ps = `${ts.e["webgpu"===ss?"WebGPU":"WebGL2"]}\n Error: ${Qs}`;
        Ms("warning", Ps), Ms("error", Ps)
      })), ps
    }

    function YP(ss, Ms) {
      var qs, Ps;
      const as = null === ss.name ? "TEXTURE-sources" : null === ss.url ? "TEXTURE-nourl" : ss.error instanceof Ls.b ? `TEXTURE-${ss.error.status}` : "TEXTURE-network",
        Ys = null === ss.name ? "terrain textures could not load" : `terrain texture ${ss.name} could not load`,
        bs = {
          texture: null !== (qs = ss.name) && void 0 !== qs ? qs : "",
          url: null !== (Ps = ss.url) && void 0 !== Ps ? Ps : "",
          wasmBuild: Ms.wasm,
          clientVersion: Ms.client
        };
      return AM({
        kind: "terrainTexture",
        code: as,
        site: Es.B,
        fatal: !1,
        message: Ys,
        details: bs,
        error: ss.error
      })
    }
    const bP = {
      previewAnimations: {
        site: MM,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: PM,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function gP(ss, Ms, qs, Ps) {
      const {
        site: as,
        prefix: Ys,
        name: bs
      } = bP[ss], {
        stage: gs,
        error: vs
      } = qs;
      return AM({
        kind: ss,
        code: "decode" === gs ? null === vs ? `${Ys}-decode` : `${Ys}-trap` : vs instanceof Is.e ? `${Ys}-${vs.status}` : `${Ys}-network`,
        site: as,
        fatal: !1,
        message: "decode" === gs ? `${bs} did not decode` : `${bs} could not load`,
        details: {
          url: Ms,
          wasmBuild: Ps.wasm,
          clientVersion: Ps.client
        },
        error: vs
      })
    }
    const vP = "staleBuild";

    function FP(ss, Ms, qs) {
      const Ps = {
          failedSite: ss.site,
          url: ss.url,
          from: ss.from,
          sameBuild: String(ss.from === Ms),
          reloadMs: String(Math.max(0, Date.now() - ss.at)),
          wasmBuild: qs.wasm,
          clientVersion: qs.client
        },
        as = `reloaded into a newer build after ${ss.site} failed to load: ${ss.error}`;
      return AM({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: vP,
        fatal: !1,
        message: as,
        details: Ps
      })
    }
  },
  38995: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => as,
      l: () => bs,
      m: () => vs
    });
    var Ps = qs(6512);
    const as = 3e4,
      Ys = 900;

    function bs(ss, Ms) {
      const qs = null === ss ? 0 : Ms - ss;
      return qs <= Ys ? qs : 0
    }
    class gs {
      constructor(ss) {
        this.mz = ss, this.waitedMs = 0, this.lastMs = null
      }
      frame(ss, Ms) {
        return !!Ms || (this.waitedMs += bs(this.lastMs, ss), this.lastMs = ss, !(this.waitedMs < as) && (this.mz(), !0))
      }
    }

    function vs(ss, Ms) {
      return 0 === (ss & Ps.V.ChunkRequested) ? "no_chunk_request" : 0 === (ss & Ps.V.ChunkStored) ? "chunk_not_stored" : 0 === (ss & Ps.V.MeshLanded) ? "not_meshed" : null === Ms ? "no_frame_drawn" : 0 === Ms.terrainParts ? "no_terrain_parts" : Ms.terrainCompiling > 0 ? "terrain_compiling" : Ms.terrainOpaque + Ms.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  38992: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      f: () => bs,
      h: () => zs
    });
    var Ps = qs(891),
      as = qs(38995);
    const Ys = ["view", "startup", "skipped"];

    function bs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      return 0 === ss.clientWidth || 0 === ss.clientHeight || 0 === Ms.width || 0 === Ms.height
    }

    function gs(ss) {
      if (null === ss) return "none";
      const [Ms, qs, Ps, as] = ss, Ys = [
        ["link", Ms],
        ["terrain", qs],
        ["fb", Ps],
        ["other", as]
      ];
      let bs = "none",
        gs = 0;
      for (const [vs, Fs] of Ys) Fs > gs && (bs = vs, gs = Fs);
      return bs
    }
    class vs {
      constructor(ss) {
        this.gap = ss, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ss, Ms) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ss, Ms || this.pageShown(ss))
      }
      pageShown(ss) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ss, this.gap.restart(ss))
      }
      animationFrame(ss, Ms, qs) {
        !this.open || null === this.visibleFromMs || ss <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Ms ? this.gap.paced() : "skipped" === Ms ? this.undrawn.skipped++ : "none" === Ms && this.undrawn[qs ? "startup" : "view"]++)
      }
      frame(ss) {
        this.open && (this.drawnMs += (0, as.l)(this.lastFrameMs, ss), this.lastFrameMs = ss, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ss, Ms) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const qs = null === this.visibleFromMs ? null : this.gap.words(!1, Ms);
        return this.gap.stop(), {
          end: ss,
          waitedMs: Math.max(Ms - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Ms - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: qs
        }
      }
    }

    function Fs(ss) {
      return ss < 5e3 ? "brief" : ss < 15e3 ? "short" : ss < 6e4 ? "long" : "very_long"
    }

    function zs(ss, Ms) {
      var qs, as;
      const bs = [...null === ss.page ? [] : ss.page.split(" "), ...Ys.filter((Ms => ss.undrawn[Ms] > 0)).map((ss => `undrawn:${ss}`)), ...Ms.canvasEmpty ? ["canvas:empty"] : []],
        vs = [
          ["", `first view unshown, ${Ms.cause}, ended ${ss.end}`],
          [", ", 0 === ss.visibleMs ? "visible none" : `visible ${Fs(ss.visibleMs)}`],
          [", ", 0 === ss.frames ? "no frames" : `drew ${Fs(ss.drawnMs)}`], ...bs.map(((ss, Ms) => [0 === Ms ? ", " : " ", ss])), [", ", `waited ${Fs(ss.waitedMs)}`],
          [", ", Ms.bound ? "bound" : "unbound"], ...Ms.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", Ms.startupLoaded ? "startup in" : "startup out"],
          [", ", Ms.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${gs(Ms.wait)}${(null!==(qs=null===(as=Ms.wait)||void 0===as?void 0:as[4])&&void 0!==qs?qs:0)>0?" gapped":""}`]
        ];
      let zs = "";
      for (const [Ys, gs] of vs) {
        const ss = zs + Ys + gs;
        if (ss.length > Ps.O) break;
        zs = ss
      }
      return zs
    }
  },
  38999: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      g: () => Ds,
      k: () => Os,
      n: () => is,
      o: () => ds,
      q: () => os,
      r: () => zs,
      u: () => Xs,
      w: () => Bs
    });
    class Ps extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let as = null,
      Ys = null,
      bs = null;
    const gs = [];
    let vs = null;

    function Fs(ss, Ms) {
      try {
        ss(Ms)
      } catch (qs) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", qs)
      }
    }

    function zs() {
      return vs
    }

    function Xs(ss) {
      gs.push(ss), null !== vs && Fs(ss, vs)
    }

    function ds(ss) {
      return as ??= Promise.all([qs.e(92), qs.e(123), qs.e(95), qs.e(176), qs.e(99), qs.e(242), qs.e(280), qs.e(122), qs.e(266), qs.e(140), qs.e(269), qs.e(102), qs.e(333), qs.e(241), qs.e(334), qs.e(101), qs.e(55), qs.e(191), qs.e(229), qs.e(114), qs.e(141), qs.e(306), qs.e(76)]).then((() => qs(45343))).then((Ms => {
        Ms.loadAudio(ss), vs = Ms;
        for (const ss of gs) Fs(ss, Ms);
        return Ms
      })).catch((ss => {
        throw as = null, ss
      })), as
    }
    async function os(ss, Ms) {
      try {
        const qs = await ds(ss);
        await qs.loadClientGame(Ms)
      } catch (qs) {
        throw new Ps(qs)
      }
    }

    function Bs(ss, Ms) {
      Ys = {
        running: ss,
        shell: Ms
      }
    }

    function Os() {
      return bs
    }
    async function is(ss) {
      const Ms = Ys;
      if ((null === Ms || void 0 === Ms ? void 0 : Ms.running) !== ss) throw new Error("the core's session has ended");
      const qs = await ds(Ms.shell.audio).catch((ss => {
        throw new Ps(ss)
      }));
      if (null !== bs) return bs;
      if (Ys !== Ms || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (bs = qs.startGameHost(ss, Ms.shell), null === bs) throw new Error("the core's shared tables didn't read, so the game can't start");
      return bs
    }

    function Ds() {
      null !== bs && (null !== vs ? vs.endGameHost(bs) : bs.closeGame()), bs = null, Ys = null
    }
  },
  38894: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    const Ps = {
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
  39003: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => gs,
      b: () => Fs,
      d: () => Ys,
      g: () => bs,
      j: () => as,
      m: () => os,
      n: () => zs,
      r: () => vs,
      t: () => ds,
      x: () => Xs
    });
    var Ps = qs(2220);
    const as = new Uint8Array([12]),
      Ys = 2e3,
      bs = 257;

    function gs(ss) {
      const Ms = new Uint8Array(4);
      return new DataView(Ms.buffer).setUint32(0, ss, !0), Ms
    }
    class vs extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Fs extends Error {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ss), this.stage = Ms, this.code = qs, this.serverText = Ps, this.socketOpened = as, this.name = "JoinError"
      }
    }
    class zs extends Error {
      constructor(ss) {
        super(ss), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Xs extends Error {
      constructor(ss) {
        super((0, Ps.g)(ss), {
          cause: ss
        }), this.name = "TrafficCheckError"
      }
    }
    class ds extends Error {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ss, {
          cause: qs
        }), this.networkLost = Ms, this.httpStatus = Ps, this.name = "SeatRequestError"
      }
    }
    class os extends Error {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.code = Ms, this.serverText = qs, this.name = "MatchmakeError"
      }
    }
  },
  39008: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => os,
      f: () => ds,
      j: () => Bs
    });
    var Ps = qs(4132),
      as = qs(2868),
      Ys = qs(39015),
      bs = qs(8188),
      gs = qs(39019),
      vs = qs(39003),
      Fs = qs(39026);
    const zs = "seat reservation expired.",
      Xs = "early_leave";

    function ds(ss) {
      if (ss instanceof bs.d) return "expected";
      if (ss instanceof vs.t) return ss.networkLost ? "expected" : "unrecognised";
      if (ss instanceof vs.b) {
        if ("closed" === ss.stage && (0 === ss.code || (0, as.e)(ss.code))) return "expected";
        if ("roomError" === ss.stage && (ss.serverText === zs || ss.serverText === Xs)) return "expected"
      }
      return ss instanceof vs.b || ss instanceof vs.m ? null === (0, gs.d)(ss.code).name ? "unrecognised" : "known" : (0, Ps.e)(ss) ? "expected" : ss instanceof vs.x || ss instanceof Fs.e ? "known" : "unrecognised"
    }

    function os(ss) {
      return ss instanceof bs.d ? "timedOut" : "expected" !== ds(ss) || (0, Ps.e)(ss) || ss instanceof vs.b && 1001 === ss.code ? void 0 : "failed"
    }

    function Bs(ss) {
      return ss instanceof vs.b && "attach" !== ss.stage ? (0, Ys.b)(ss, "closed" !== ss.stage || ss.socketOpened ? "socket" : "socket_unopened") : ss instanceof vs.t ? {
        at: "seat_lost",
        code: ss.httpStatus
      } : ss instanceof vs.m || ss instanceof bs.d ? (0, Ys.b)(ss, ss instanceof bs.d ? ss.leg : "seat") : void 0
    }
  },
  39032: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      h: () => ds,
      l: () => Xs
    });
    var Ps = qs(36);
    const as = "wasmJoinWarm",
      Ys = 8,
      bs = 64;

    function gs(ss) {
      return "number" === typeof ss && Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }

    function vs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        game: Ms,
        codes: qs
      } = ss;
      return "string" === typeof Ms && "" !== Ms && Array.isArray(qs) && qs.every(gs)
    }

    function Fs(ss) {
      const Ms = ss.getItem(as);
      return Array.isArray(Ms) ? Ms.filter(vs).slice(0, Ys) : []
    }

    function zs(ss) {
      var Ms;
      const qs = Fs(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.h),
        as = null === ss ? qs[0] : qs.find((Ms => Ms.game === ss));
      return Uint32Array.from(null !== (Ms = null === as || void 0 === as ? void 0 : as.codes.slice(0, bs)) && void 0 !== Ms ? Ms : [])
    }

    function Xs() {
      var ss, Ms;
      return null !== (ss = null === (Ms = Fs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.h)[0]) || void 0 === Ms ? void 0 : Ms.game) && void 0 !== ss ? ss : null
    }

    function ds(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps.h;
      const vs = Array.from(Ms).filter(gs).slice(0, bs);
      if ("" === ss || 0 === vs.length) return;
      const zs = Fs(qs).filter((Ms => Ms.game !== ss));
      qs.setItem(as, [{
        game: ss,
        codes: vs
      }, ...zs].slice(0, Ys))
    }
  },
  39039: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      g: () => Fs,
      i: () => os,
      j: () => Xs
    });
    var Ps = qs(2797),
      as = qs(6510),
      Ys = qs(39046),
      bs = qs(39049),
      gs = qs(38662);
    const vs = 395,
      Fs = 2147483648,
      zs = new Uint8Array(0);
    class Xs extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class ds extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class os {
      constructor(ss, Ms, qs) {
        var Ps, as, bs, gs;
        let vs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ss, this.build = Ms, this.onFailure = qs, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.uz = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (Ps = vs.fetchFile) && void 0 !== Ps ? Ps : ss => (0, Ys.h)(ss), this.onWritten = null !== (as = vs.onWritten) && void 0 !== as ? as : null, this.onTaken = null !== (bs = vs.onTaken) && void 0 !== bs ? bs : null, this.onPackFileFailed = null !== (gs = vs.onPackFileFailed) && void 0 !== gs ? gs : null, this.startupLeft = new Set(ss.startup);
        for (const Ys of ss.startup) this.request(Ys)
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
      drawnUrl(ss) {
        return this.drawn.get(ss)
      }
      request(ss) {
        const Ms = this.pending.get(ss);
        if (!0 === (null === Ms || void 0 === Ms ? void 0 : Ms.ask)) return;
        const qs = this.vX(ss, !0);
        qs.recheck = void 0 !== Ms;
        const Ps = this.drawn.get(ss);
        if (void 0 !== Ps) return qs.fb = !0, qs.recheck = !0, void this.fetch(ss, qs, Ps);
        this.fetchWanted(ss, qs)
      }
      async refresh() {
        const ss = ++this.refreshes,
          Ms = new Set;
        for (const bs of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ss of bs) 0 === (ss & Ys.d) && Ms.add(ss);
        const qs = [...Ms];
        let Ps;
        try {
          Ps = await Promise.all(qs.map((ss => this.wanted(ss))))
        } catch {
          return null
        }
        if (ss !== this.refreshes) return null;
        const as = {
          resent: 0,
          refetched: 0,
          delivered: qs.filter((ss => this.drawn.has(ss))).length
        };
        return qs.forEach(((ss, Ms) => {
          const {
            url: qs,
            inPlaceOf: Ys
          } = Ps[Ms], bs = this.pending.get(ss);
          if (void 0 !== bs) {
            if (bs.fb || void 0 === bs.url) return void(bs.recheck = !0);
            if (bs.url === qs) return;
            as.refetched++;
            const Ms = this.vX(ss, bs.ask);
            return Ms.recheck = bs.recheck, void this.fetch(ss, Ms, qs, Ys)
          }
          const gs = this.written.get(ss);
          void 0 === gs ? this.drawn.get(ss) !== (null !== qs && void 0 !== qs ? qs : void 0) && (as.resent++, this.fetch(ss, this.vX(ss, !1), qs, Ys)) : gs.url !== (null !== qs && void 0 !== qs ? qs : "") && (gs.attempt.recheck = !0)
        })), as
      }
      taken(ss, Ms) {
        const qs = new Set,
          Ps = new Set;
        for (const as of Array.from(Ms)) 0 === (as & Fs) ? qs.add(as) : Ps.add((as & ~Fs) >>> 0);
        for (const [as, Ys] of this.written) Ys.seq > ss || (this.written.delete(as), qs.has(Ys.seq) ? this.refusedFile(as, Ys) : this.takenFile(as, Ys, !Ys.empty && !Ps.has(Ys.seq)))
      }
      takenFile(ss, Ms, qs) {
        const {
          attempt: Ps
        } = Ms;
        if (qs) {
          var as;
          this.drawn.set(ss, Ms.url), this.undrawn.delete(ss), void 0 !== Ps.inPlaceOf ? this.refusedPack.set(ss, Ps.inPlaceOf) : Ps.fb || this.refusedPack.delete(ss), null === (as = this.onTaken) || void 0 === as || as.call(this, ss, !0);
          const qs = this.pending.get(ss);
          if (!0 === (null === qs || void 0 === qs ? void 0 : qs.fb) && qs.url !== Ms.url) {
            const qs = this.vX(ss, !0);
            qs.fb = !0, qs.recheck = !0, this.fetch(ss, qs, Ms.url)
          }
        } else {
          var Ys;
          this.drawn.has(ss) || this.undrawn.add(ss), null === (Ys = this.onTaken) || void 0 === Ys || Ys.call(this, ss, !1)
        }
        Ps.recheck && this.resendIfChanged(ss)
      }
      refusedFile(ss, Ms) {
        var qs, Ps;
        if (null === (qs = this.onTaken) || void 0 === qs || qs.call(this, ss, !1), this.refusedPack.set(ss, Ms.url), this.pending.has(ss)) return void(null === (Ps = this.onPackFileFailed) || void 0 === Ps || Ps.call(this, ss, Bs(Ms.url)));
        const as = this.vX(ss, Ms.attempt.ask);
        as.recheck = Ms.attempt.recheck, this.afterRefusal(ss, as, Ms.url)
      }
      async afterRefusal(ss, Ms, qs) {
        var Ps;
        let as;
        try {
          as = await this.wanted(ss)
        } catch (Ys) {
          return void(this.pending.get(ss) === Ms && this.giveUp(ss, Ms, qs, Ys))
        }
        this.pending.get(ss) === Ms && (as.inPlaceOf !== qs ? Ms.ask || (null !== (Ps = as.url) && void 0 !== Ps ? Ps : void 0) !== this.drawn.get(ss) ? this.fetch(ss, Ms, as.url, as.inPlaceOf) : this.pending.delete(ss) : this.fallBack(ss, Ms, qs, Bs(qs)))
      }
      vX(ss, Ms) {
        const qs = {
          url: void 0,
          ask: Ms,
          fb: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ss, qs);
        for (let Ps = this.ready.length - 1; Ps >= 0; Ps--) this.ready[Ps].file === ss && this.ready.splice(Ps, 1);
        return qs
      }
      async wanted(ss) {
        const Ms = await this.files.url(ss);
        return null !== Ms && this.refusedPack.get(ss) === Ms ? {
          url: await this.files.shippedUrl(ss),
          inPlaceOf: Ms
        } : {
          url: Ms,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ss, Ms) {
        const qs = this.files.url(ss);
        qs instanceof Promise ? qs.then((qs => {
          this.fetchFound(ss, Ms, qs)
        }), (qs => {
          this.pending.get(ss) === Ms && this.giveUp(ss, Ms, "", qs)
        })) : this.fetchFound(ss, Ms, qs)
      }
      fetchFound(ss, Ms, qs) {
        null !== qs && this.refusedPack.get(ss) === qs ? Promise.resolve(this.files.shippedUrl(ss)).then((Ps => {
          this.fetch(ss, Ms, Ps, qs)
        }), (Ps => {
          this.pending.get(ss) === Ms && this.giveUp(ss, Ms, qs, Ps)
        })) : this.fetch(ss, Ms, qs)
      }
      fetch(ss, Ms, qs, Ps) {
        this.pending.get(ss) === Ms && (Ms.url = qs, Ms.inPlaceOf = Ps, null !== qs ? this.load(ss, Ms, qs) : this.buildFile(ss, Ms, "", zs))
      }
      load(ss, Ms, qs) {
        const Ps = this.uz.get(ss);
        (null === Ps || void 0 === Ps ? void 0 : Ps.url) !== qs ? this.fetchFile(qs).then((Ps => {
          var as, Ys;
          this.pending.get(ss) === Ms && (this.keptTotal += Ps.byteLength - (null !== (as = null === (Ys = this.uz.get(ss)) || void 0 === Ys ? void 0 : Ys.glb.byteLength) && void 0 !== as ? as : 0), this.uz.set(ss, {
            url: qs,
            glb: Ps
          }), this.buildFile(ss, Ms, qs, Ps))
        }), (Ps => {
          this.pending.get(ss) === Ms && this.fallBack(ss, Ms, qs, Ps)
        })) : this.buildFile(ss, Ms, qs, Ps.glb)
      }
      buildFile(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const bs = Ps.byteLength > 0 && (0, Ys.k)(qs) ? (ss | Ys.b) >>> 0 : ss;
        this.queueRecord(ss, Ms, qs, Ps, this.build(bs, Ps), as)
      }
      queueRecord(ss, Ms, qs, Ps, Ys, gs) {
        Ys.then((Ys => {
          if (this.pending.get(ss) !== Ms) return;
          if (as.r + (0, as.Ne)(Ys.byteLength) > as._c) return void this.ringRefused(ss, Ms, qs, new Xs(`${Os(qs)}'s record is ${Ys.byteLength-bs.e} bytes, past the cmd ring's ${as._c}`), gs);
          const vs = {
            file: ss,
            url: qs,
            payload: Ys,
            glb: Ps,
            attempt: Ms
          };
          gs ? this.ready.unshift(vs) : this.ready.push(vs)
        }))
      }
      async fallBack(ss, Ms, qs, Ps) {
        var as;
        let Ys = null,
          bs = Ps;
        try {
          Ys = await this.files.shippedUrl(ss)
        } catch (gs) {
          bs = gs
        }
        this.pending.get(ss) === Ms && (null !== Ys && Ys !== qs ? (null === (as = this.onPackFileFailed) || void 0 === as || as.call(this, ss, Ps), Ms.ask || this.drawn.get(ss) !== Ys ? (Ms.url = Ys, Ms.inPlaceOf = qs, this.load(ss, Ms, Ys)) : this.pending.delete(ss)) : this.giveUp(ss, Ms, qs, bs))
      }
      ringRefused(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Ys.k)(qs) ? this.fallBack(ss, Ms, qs, Ps): this.giveUp(ss, Ms, qs, Ps, as)
      }
      giveUp(ss, Ms, qs, as) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ss,
          url: Os(qs),
          error: as,
          startup: this.startupLeft.has(ss)
        }), Ms.ask || !this.drawn.has(ss) ? (0, Ps.N)(as) ? this.queueRecord(ss, Ms, qs, zs, Promise.resolve((0, bs.j)(ss, (0, gs.l)(as))), Ys) : this.buildFile(ss, Ms, qs, zs, Ys) : this.pending.delete(ss)
      }
      async resendIfChanged(ss) {
        var Ms;
        if (0 !== (ss & Ys.d)) return;
        let qs;
        try {
          qs = await this.wanted(ss)
        } catch {
          return
        }(null !== (Ms = qs.url) && void 0 !== Ms ? Ms : void 0) === this.drawn.get(ss) || this.pending.has(ss) || this.written.has(ss) || this.fetch(ss, this.vX(ss, !1), qs.url, qs.inPlaceOf)
      }
      drain(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ss) return;
        let qs = 0,
          Ps = 0;
        for (; Ps < this.ready.length && qs < 262144;) {
          const gs = this.ready[Ps];
          if (this.written.has(gs.file)) {
            Ps++;
            continue
          }
          const zs = this.nextSeq;
          new DataView(gs.payload.buffer, gs.payload.byteOffset, gs.payload.byteLength).setUint32(bs.f, zs, !0);
          const ds = gs.attempt.fb && gs.glb.byteLength > 0 && this.drawn.get(gs.file) === gs.url;
          if (ss(vs, ds ? 1 : 0, gs.payload)) {
            if (this.nextSeq = zs >= Fs - 1 ? 1 : zs + 1, this.ready.splice(Ps, 1), qs += gs.payload.byteLength, this.pending.delete(gs.file), this.startupLeft.delete(gs.file), this.written.set(gs.file, {
                seq: zs,
                url: gs.url,
                empty: 0 === gs.glb.byteLength,
                attempt: gs.attempt
              }), gs.glb.byteLength > 0) try {
              var as;
              null === (as = this.onWritten) || void 0 === as || as.call(this, gs.file, gs.glb)
            } catch (Ys) {
              console.warn("ModelFeed: reading the file's images failed", Ys)
            }
          } else {
            if (null === Ms || 0 === gs.glb.byteLength || Ms(gs.payload.byteLength)) return;
            this.ready.splice(Ps, 1);
            const ss = new Xs(`${Os(gs.url)}'s record is ${gs.payload.byteLength-bs.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(gs.file, gs.attempt, gs.url, ss, !0)
          }
        }
      }
    }

    function Bs(ss) {
      return new ds(`presentation refused ${Os(ss)}`)
    }

    function Os(ss) {
      return ss.startsWith("data:") ? `${ss.slice(0,Math.min(Math.max(ss.indexOf(","),5),64))},...` : ss
    }
  },
  39046: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys,
      h: () => zs,
      k: () => gs,
      l: () => Fs,
      p: () => vs
    });
    var Ps = qs(2797),
      as = qs(5046);
    const Ys = 2147483648,
      bs = 1073741824;

    function gs(ss) {
      return ss.startsWith("data:")
    }

    function vs(ss) {
      let {
        onTableFailed: Ms,
        packUrl: qs
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ps = Fs();
      Ps.catch((ss => {
        null === Ms || void 0 === Ms || Ms(ss)
      }));
      const as = async Ms => (await Ps).fileUrl((Ms & ~Ys) >>> 0, ss);
      return {
        startup: [],
        url: async ss => {
          if (qs && 0 === (ss & Ys)) {
            const Ms = await Ps,
              as = Ms.filePackName(ss),
              Ys = null === as || "lifeform" === Ms.fileSource(ss) ? null : qs(as);
            if (null !== Ys) return Ys
          }
          return as(ss)
        },
        shippedUrl: as
      }
    }

    function Fs() {
      return qs.e(55).then((() => qs(45351)))
    }
    async function zs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ss.startsWith("data:") ? (0, as.c)(ss.slice(ss.indexOf(",") + 1), Ms) : (0, Ps.G)(ss, {
        spare: Ms
      })
    }
  },
  39049: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs,
      f: () => Fs,
      h: () => Bs,
      j: () => ds,
      m: () => Xs,
      o: () => os
    });
    const Ps = 826427981,
      as = 1,
      Ys = 2,
      bs = 44,
      gs = 58,
      vs = 8,
      Fs = 4;

    function zs(ss, Ms, qs) {
      const as = (new TextEncoder).encode(qs),
        Ys = vs + 4 * (Ms.length + 2),
        bs = new Uint8Array(Ys + (as.byteLength + 3 & -4)),
        gs = new DataView(bs.buffer);
      return gs.setUint32(0, ss, !0), gs.setUint32(vs, Ps, !0), Ms.forEach(((ss, Ms) => {
        gs.setUint32(vs + 4 * (Ms + 1), ss, !0)
      })), gs.setUint32(Ys - 4, as.byteLength, !0), bs.set(as, Ys), bs
    }

    function Xs(ss, Ms) {
      return zs(ss, [Ys], Ms)
    }

    function ds(ss, Ms) {
      return zs(ss, [as, gs], Ms)
    }

    function os(ss, Ms) {
      return zs(ss, [as, bs], Ms)
    }

    function Bs(ss) {
      const Ms = vs;
      if (ss.byteLength < Ms + 12) return !1;
      const qs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      return qs.getUint32(Ms, !0) === Ps && qs.getUint32(Ms + 4, !0) === as && qs.getUint32(Ms + 8, !0) === bs
    }
  },
  38896: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      h: () => zs,
      i: () => bs,
      m: () => vs
    });
    var Ps = qs(38662);
    class as extends Error {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ss}: the module trapped${qs?" in an earlier call":""}: ${String(Ms)}`, {
          cause: Ms
        }), this.site = ss, this.trap = Ms, this.earlier = qs, this.name = "ModuleTrapError", Ms instanceof Error && void 0 !== Ms.stack && (this.stack = `${this.name}: ${this.message}\n${Ms.stack}`)
      }
    }
    const Ys = new WeakMap;

    function bs(ss) {
      return Ys.has(ss)
    }

    function gs(ss, Ms) {
      Ys.has(ss) || Ys.set(ss, Ms)
    }

    function vs(ss, Ms) {
      return !!(0, Ps.h)(Ms) && (gs(ss, Ms), !0)
    }
    const Fs = [
      ["error", ss => ss.error],
      ["unhandledrejection", ss => ss.reason]
    ];

    function zs(ss, Ms, qs) {
      let bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Ys.has(ss) ? Promise.reject(new as(Ms, Ys.get(ss), !0)) : new Promise(((Ys, vs) => {
        const zs = qs => {
            gs(ss, qs), os(), vs(new as(Ms, qs))
          },
          Xs = ss => {
            ss instanceof WebAssembly.RuntimeError ? zs(ss) : (os(), vs(ss))
          },
          ds = Fs.map((ss => {
            let [Ms, qs] = ss;
            return [Ms, ss => {
              const Ms = qs(ss);
              (0, Ps.h)(Ms) && zs(Ms)
            }]
          })),
          os = () => {
            for (const [ss, Ms] of ds) null === bs || void 0 === bs || bs.removeEventListener(ss, Ms)
          };
        for (const [ss, Ms] of ds) null === bs || void 0 === bs || bs.addEventListener(ss, Ms);
        let Bs;
        try {
          Bs = qs()
        } catch (Os) {
          return void Xs(Os)
        }
        Bs.then((ss => {
          os(), Ys(ss)
        }), Xs)
      }))
    }
  },
  38888: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => As,
      f: () => Ls,
      i: () => sM,
      l: () => ws,
      p: () => xs,
      s: () => ls,
      t: () => Is,
      u: () => ys,
      x: () => es,
      y: () => bM,
      z: () => YM,
      D: () => Vs,
      F: () => fs,
      H: () => Ns,
      L: () => gM,
      P: () => us,
      T: () => MM,
      V: () => rs,
      X: () => hs,
      $: () => vM
    });
    var Ps = qs(110),
      as = qs(25),
      Ys = qs(5413),
      bs = qs(821),
      gs = qs(1014),
      vs = qs(36),
      Fs = qs(1105),
      zs = qs(1003),
      Xs = qs(38892),
      ds = qs(38905),
      os = qs(38915),
      Bs = qs(964),
      Os = qs(90);
    const is = 1,
      Ds = 2;

    function ts(ss) {
      return function(ss, Ms, qs, Ps) {
        if ("android" === Ms && !qs) return "flush" === Ps ? "webgl" === ss ? is : void 0 : "pause_compiles" !== Ps || "webgl" !== ss && "webgpu" !== ss ? void 0 : Ds
      }(ss, (0, Os.pageOperatingSystem)(), (0, Os.isMobileApp)(), Bs.e.android_held_frames_v1)
    }
    var Gs = qs(38928);
    const Zs = 1,
      Us = new Set(["intel_gen7_8", "intel_gen9"]);

    function Qs(ss) {
      return function(ss, Ms, qs) {
        if ("webgl" !== ss || "windows" !== Ms) return;
        const Ps = qs();
        return null !== Ps && Us.has(Ps) ? Zs : void 0
      }(ss.backend, (0, Os.pageOperatingSystem)(), (() => (0, Gs.c)(ss)))
    }
    var Ws = qs(38934),
      Es = (qs(38974), qs(39064)),
      cs = qs(38956),
      Ss = qs(38910);
    const ps = "wasmJoinBuild";
    let Hs = null,
      Ks = null,
      ns = null;

    function Is(ss) {
      ns = ss
    }
    let ks = !1;

    function xs() {
      ks = !0
    }

    function Ls() {
      return ks
    }
    let Ts = !1;

    function ls() {
      Ts = !0
    }

    function As() {
      return Ts
    }

    function fs() {
      return ns
    }
    let Rs = null;

    function ys(ss) {
      Rs = ss, (0, gs.e)(ss), Fs.d.noteOpened()
    }
    const Cs = "wasmClientRenderLost";

    function es() {
      vs.l.setItem(Cs, !0)
    }

    function hs() {
      return !0 === vs.l.getItem(Cs)
    }

    function Ns() {
      return Rs
    }

    function us() {
      if (null === Hs) {
        vs.h.removeItem("wasmLastPick"), vs.h.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, gs.l)(), Hs = (0, zs.r)().then((() => (0, Xs.D)(Ws.f))).then((ss => (Fs.d.notePick(ss), null === ss || (0, Xs.p)(ss) || (Ks = Es.c[ss.backend], as.d.followGameGpu("webgpu" === ss.backend ? ss.adapter : null), "webgpu" === ss.backend && (0, cs.e)()), ss)))
      }
      return Hs
    }

    function Vs() {
      return Ks
    }

    function ws(ss) {
      return ss ? ss.load() : Promise.resolve().then((function() {
        var ss = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ss.code = "MODULE_NOT_FOUND", ss
      })).then((ss => ss.bloxdWasmClient))
    }

    function rs(ss) {
      vs.h.setItem(ps, ss)
    }

    function ms(ss, Ms) {
      const qs = vs.h.getItem(ps);
      return null === qs ? function(ss) {
        if (void 0 !== (0, Ps.b)(ss, "webgpu") && (0, Xs.C)()) return "webgpu";
        return !1 === (0, bs.p)() ? "webgl1" : "webgl"
      }(ss) : "none" === qs ? null : "string" === typeof qs && void 0 !== (0, Ps.b)(ss, qs) ? qs : (Ms && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(qs)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function sM() {
      if (null === Ws.f) return ws(null);
      const ss = ms(Ws.f, !0);
      return null === ss ? null : Ws.f[ss]()
    }

    function MM() {
      null === Hs && null !== Ws.f && "webgl" === ms(Ws.f, !1) && (0, Ss.e)()
    }
    let qM = null,
      PM = null,
      aM = null;

    function YM() {
      return qM ??= us().then((async ss => {
        const Ms = null !== ss && !(0, Xs.p)(ss),
          qs = {
            indirectHangs: Ms && await (0, Xs.M)(ss, window.location.search),
            storagePullBreaks: Ms && (0, Xs.X)(ss, window.location.search),
            splitPassBreaks: Ms && (0, Xs.U)(ss, window.location.search),
            earlySky: Ms && (0, Xs.K)(ss, window.location.search),
            instancedTerrain: Ms ? (0, Xs.N)(ss, window.location.search) : null,
            cellLight: Ms && await (0, Ys.g)("cellLight"),
            framesAhead: (0, Xs.j)(window.location.search, Ms ? ss : null),
            webGpuRestores: !Ms || (0, Xs.Y)(ss, (0, os.c)()),
            bufferCopiesCrash: Ms && (0, Xs.J)(ss, window.location.search),
            firstVertex: Ms ? (0, ds.h)(ss.backend, window.location.search) : void 0,
            khrWarmLinks: Ms ? Qs(ss) : void 0,
            heldFrames: Ms ? ts(ss.backend) : void 0,
            lifeformFold: Ms ? (0, Xs.Q)(ss, window.location.search) : null
          };
        return PM = qs.indirectHangs, aM = !qs.webGpuRestores, qs
      })), qM
    }

    function bM() {
      return PM
    }

    function gM() {
      return aM
    }
    async function vM() {
      const ss = null === Hs ? null : await Hs;
      return null !== ss && (0, Xs.p)(ss) && (Hs = null, qM = null, PM = null, aM = null), us()
    }
  },
  38905: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      h: () => Ys
    });
    var Ps = qs(951);
    const as = "provokingVertex";

    function Ys(ss, Ms) {
      if ("webgl" !== ss) return;
      const qs = new URLSearchParams(Ms).get(as);
      return "first" === qs || "last" !== qs && null
    }
    const bs = new WeakSet;

    function gs(ss, Ms) {
      var qs, as;
      let Ys = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (qs = null === (as = globalThis.navigator) || void 0 === as ? void 0 : as.userAgent) && void 0 !== qs ? qs : "";
      try {
        !1 === Ms || bs.has(ss) || (bs.add(ss), ss.addEventListener("webglcontextrestored", (() => {
          gs(ss, Ms, Ys)
        })));
        const qs = ss.getContext("webgl2");
        if (null === qs || qs.isContextLost()) return !1;
        if (!(null !== Ms && void 0 !== Ms ? Ms : function(ss, Ms) {
            var qs, as;
            const Ys = ss.getExtension("WEBGL_debug_renderer_info");
            if (null === Ys) return !1;
            return function(ss, Ms, qs) {
              return qs.includes("Windows") && "adreno_6" === (0, Ps.h)(ss, Ms)
            }(String(null !== (qs = ss.getParameter(Ys.UNMASKED_VENDOR_WEBGL)) && void 0 !== qs ? qs : ""), String(null !== (as = ss.getParameter(Ys.UNMASKED_RENDERER_WEBGL)) && void 0 !== as ? as : ""), Ms)
          }(qs, Ys))) return !1;
        const as = qs.getExtension("WEBGL_provoking_vertex");
        return null !== as && (as.provokingVertexWEBGL(as.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (vs) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", vs), !1
      }
    }
  },
  38913: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs,
      i: () => gs,
      k: () => zs,
      l: () => bs
    });
    var Ps = qs(1018),
      as = qs(1031);
    let Ys;

    function bs(ss) {
      var Ms;
      const qs = Ys;
      return Ys = void 0, null !== (Ms = vs(ss)) && void 0 !== Ms ? Ms : qs
    }

    function gs(ss) {
      try {
        const Ms = vs(ss);
        void 0 !== Ms && (Ys = Ms, (0, as.h)((0, Ps.t)(Ms.reason, Ms.message)))
      } catch (Ms) {
        console.warn("Couldn't keep the WebGPU loss's cause", Ms)
      }
    }

    function vs(ss) {
      var Ms;
      const qs = null === ss || void 0 === ss || null === (Ms = ss.Xgs) || void 0 === Ms ? void 0 : Ms.call(ss),
        Ps = null === ss || void 0 === ss ? void 0 : ss.zgs();
      if (void 0 === Ps) return;
      const as = new Error(Ps);
      return void 0 !== qs && (as.reason = qs), as
    }

    function Fs(ss) {
      return ss instanceof Error ? ss : void 0
    }

    function zs(ss, Ms) {
      return "lost" !== ss && "frames_refused" !== ss ? {} : (0, Ps.t)("frames_refused" === ss ? ss : null === Ms || void 0 === Ms ? void 0 : Ms.reason, null === Ms || void 0 === Ms ? void 0 : Ms.message)
    }
  },
  38953: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ps,
      f: () => Ws,
      h: () => Qs,
      j: () => Us,
      m: () => Ss,
      p: () => Is,
      q: () => ns,
      s: () => ks
    });
    var Ps = qs(6512),
      as = qs(38956),
      Ys = qs(36251);
    const bs = 1,
      gs = 18,
      vs = 19,
      Fs = 20,
      zs = 21,
      Xs = 22,
      ds = 23,
      os = {
        [bs]: "link",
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
        [gs]: "retry linked",
        [vs]: "fallback linked",
        [Fs]: "fallback failed",
        [zs]: "link stalled",
        [Xs]: "link left pending",
        [ds]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Bs(ss, Ms, qs) {
      return ss === gs ? "program retry" : ss === bs ? "program link" : ss === zs ? "program link stall" : ss === Xs ? "program link pending" : ss === vs || ss === Fs || ss === ds ? `program ${Ms} ${qs}` : "program"
    }
    const Os = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      is = {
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
      Ds = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      ts = {
        11: "none read after view",
        12: "some read after view"
      },
      Gs = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...ts
      },
      Zs = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function Us(ss, Ms) {
      return ss === Ps.m.RenderSerialLinks && void 0 !== ts[Ms]
    }

    function Qs(ss, Ms) {
      return ss === Ps.m.RenderInternal && (Ms >>> 8 & 255) === Xs
    }

    function Ws(ss, Ms) {
      return ss === Ps.m.RenderSerialLinks && void 0 !== Zs[15 & Ms]
    }
    const Es = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function cs(ss, Ms) {
      var qs;
      return null !== (qs = ss[Ms]) && void 0 !== qs ? qs : (0, Ys.b)(Ms)
    }

    function Ss() {
      return (0, Ys.b)((0, as.c)())
    }

    function ps(ss, Ms) {
      switch (ss) {
        case Ps.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${cs(is,Ms)}`, instance: String(Ms), group: String(ss)
          };
        case Ps.m.RenderChunkMeshNotDrawn: {
          const qs = 0 === (128 & Ms) ? "" : " shortage",
            Ps = Ms >>> 8;
          return {
            words: ` ${cs(Ds,127&Ms)}${qs}${0===Ps?"":` kind ${(0,Ys.b)(Ps)}`}`,
            instance: String(Ms),
            group: String(ss)
          }
        }
        case Ps.m.RenderInternal: {
          const qs = cs(Os, 255 & Ms),
            Ps = Ms >>> 8 & 255;
          if (0 === Ps) return {
            words: ` ${qs}`,
            instance: String(Ms),
            group: String(ss)
          };
          const as = cs(os, Ps),
            bs = Ms >>> 16;
          return {
            words: ` ${qs} ${as} program ${(0,Ys.b)(bs)}`,
            instance: `${qs} ${as} ${bs}`,
            group: Bs(Ps, as, qs),
            gpuDetails: {
              programFailure: as,
              program: String(bs)
            }
          }
        }
        case Ps.m.RenderSerialLinks: {
          if (Ws(ss, Ms)) {
            const ss = function(ss) {
              const Ms = (Ms, qs) => (0, Ys.b)(ss >>> Ms & (1 << qs) - 1),
                qs = ss >>> 30 & 1 ? " restored" : "";
              return `link census ${Zs[15&ss]} linked ${Ms(22,8)} failed ${Ms(4,6)} retried ${Ms(10,6)} fallback ${Ms(16,6)}${qs}`
            }(Ms);
            return {
              words: ` ${ss}`,
              instance: String(15 & Ms),
              group: "link census",
              gpuDetails: {
                linkCensus: ss
              }
            }
          }
          const qs = cs(Gs, Ms);
          return {
            words: ` ${qs}`,
            instance: String(Ms),
            group: String(ss),
            gpuDetails: {
              serialLinks: qs
            }
          }
        }
        case Ps.m.RenderGlErrorAfterRestore: {
          const qs = cs(Es, 65535 & Ms),
            Ps = Ms >>> 16,
            as = 65535 !== Ps;
          return {
            words: ` ${qs}${as?` program ${(0,Ys.b)(Ps)}`:""}`,
            instance: String(Ms),
            group: String(ss),
            gpuDetails: as ? {
              glError: qs,
              program: String(Ps)
            } : {
              glError: qs
            }
          }
        }
        default:
          return null
      }
    }
    const Hs = 2,
      Ks = new Map;

    function ns(ss) {
      let {
        group: Ms,
        instance: qs
      } = ss, Ps = Ks.get(Ms);
      return void 0 === Ps && (Ps = [], Ks.set(Ms, Ps)), !Ps.includes(qs) && (Ps.length >= Hs || (Ps.push(qs), !1))
    }

    function Is() {
      return Ks.size > 0
    }

    function ks() {
      Ks.clear()
    }
  },
  38934: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      f: () => Ys
    });
    var Ps = qs(38943);
    const as = new WeakSet;
    const Ys = {
        webgpu: async () => (function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ss || as.has(ss.prototype)) return;
          as.add(ss.prototype);
          const Ms = ss.prototype.requestDevice;
          ss.prototype.requestDevice = function(ss) {
            var qs;
            const as = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.requiredLimits) && void 0 !== qs ? qs : {},
              Ys = Object.keys(as).filter((ss => !(ss in this.limits)));
            if (0 === Ys.length) return Ms.call(this, ss);
            const bs = Object.fromEntries(Object.entries(as).filter((ss => {
              let [Ms] = ss;
              return Ms in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Ys.join(", ")}`), (0, Ps.reportDroppedRequiredLimits)(Ys), Ms.call(this, {
              ...ss,
              requiredLimits: bs
            })
          }
        }(), (await qs.e(8).then((() => qs(45300)))).bloxdWasmWebgpu),
        webgl: async () => (await qs.e(6).then((() => qs(45311)))).bloxdWasmWebgl,
        webgl1: async () => (await qs.e(7).then((() => qs(45319)))).bloxdWasmWebgl1
      },
      bs = async () => (await qs.e(5).then((() => qs(45337)))).compileAnimationPackInWasm
  },
  38928: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs
    });
    var Ps = qs(951),
      as = qs(90),
      Ys = qs(821);
    const bs = new Set(["android", "ios"]);
    let gs = null;

    function vs() {
      return gs ??= function() {
        let ss = null;
        try {
          var Ms, qs, as;
          const bs = document.createElement("canvas"),
            gs = {
              powerPreference: Ys.c
            };
          if (ss = null !== (Ms = bs.getContext("webgl2", gs)) && void 0 !== Ms ? Ms : bs.getContext("webgl", gs), !ss) return null;
          const vs = ss.getExtension("WEBGL_debug_renderer_info");
          if (!vs) return "unknown";
          const Fs = String(null !== (qs = ss.getParameter(vs.UNMASKED_RENDERER_WEBGL)) && void 0 !== qs ? qs : "");
          return "" === Fs ? "unknown" : (0, Ps.h)(String(null !== (as = ss.getParameter(vs.UNMASKED_VENDOR_WEBGL)) && void 0 !== as ? as : ""), Fs)
        } catch {
          return null
        } finally {
          try {
            var bs, gs;
            null === (bs = ss) || void 0 === bs || null === (gs = bs.getExtension("WEBGL_lose_context")) || void 0 === gs || gs.loseContext()
          } catch {}
        }
      }(), gs
    }

    function Fs(ss) {
      const Ms = (0, as.pageOperatingSystem)();
      return null === Ms ? null : function(ss, Ms, qs) {
        const as = "software_adapter" === ss.reason ? null : ss.adapter,
          Ys = null === as || "" === as.vendor ? null : (0, Ps.f)(as.vendor, as.architecture);
        return null !== Ys && "other_intel" !== Ys ? Ys : bs.has(Ms) ? null : qs()
      }(ss, Ms, vs)
    }
  },
  39026: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => is,
      f: () => Us
    });
    var Ps = qs(8346),
      as = qs(28),
      Ys = qs(5556),
      bs = qs(6512),
      gs = qs(39032),
      vs = qs(8342),
      Fs = qs(39036);

    function zs(ss, Ms) {
      const qs = (0, vs.e)(Ms.variants);
      return ss.setShaderPack(qs.variantFlags, qs.hooks, qs.moduleCodes, (0, Fs.B)(Ms.layers), Fs.g[Ms.policy], Ms.keepCircleShadows)
    }
    const Xs = 0,
      ds = 1,
      os = 2,
      Bs = 4,
      Os = "shaderPack:failedToCompile";
    class is extends Error {
      constructor(ss) {
        super(`the shader pack can't run in this game: ${ss}`), this.messageKey = ss, this.name = "ShaderPackJoinError"
      }
    }
    const Ds = "strict";

    function ts(ss) {
      var Ms;
      return null !== (Ms = ss.harnessPolicy) && void 0 !== Ms ? Ms : Ds
    }
    class Gs {
      constructor(ss) {
        this.deps = ss, this.pagePack = void 0, this.loaded = null, this.policy = Ds, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ss.load().catch((Ms => (ss.warn("the shader pack could not load: the game draws without it", Ms), {
          status: "none"
        }))).then((async ss => (this.loaded = ss, "active" === ss.status && (this.handOverToPreviews(ss.pack, ts(ss)), this.policy = await this.homePolicy(ss), this.handOver()), ss)))
      }
      async join(ss) {
        this.leave();
        const Ms = this.game,
          [qs, as] = await Promise.all([this.pagePack, this.policyOf(ss)]);
        if (Ms !== this.game || "none" === qs.status) return null;
        const Ys = "active" === qs.status ? qs.pack.variants : qs.variants,
          bs = (0, Ps.n)(Ys, as);
        if (bs && "active" === qs.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (bs) {
          const ss = this.cantRun(qs, as);
          if (null !== ss) return ss
        } else if ("blocked" === qs.status || null === this.deps.core) return null;
        return this.policy = as, this.handOver(), bs && this.refused ? Os : (this.joined = !0, this.offInThisGame = !bs, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ss = await this.pagePack;
        if ("active" !== ss.status) return;
        const Ms = ts(ss);
        Ms !== this.policy && (this.policy = Ms, this.handOver())
      }
      async replay(ss) {
        const Ms = this.join(ss);
        this.replayGame = this.game;
        const qs = await Ms;
        null === qs ? this.playable() : this.deps.failInGame(qs, !1)
      }
      cantRun(ss, Ms) {
        const {
          core: qs,
          noWebGpu: Ps
        } = this.deps;
        if ("blocked" === ss.status) {
          return "shaderPack:failedUnchecked" === ss.messageKey && null === qs && Ps.noAdapter ? Ps.messageKey : ss.messageKey
        }
        return this.refused || this.failedPolicies.has(Ms) ? Os : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var ss;
        return this.runsInJoinedGame() && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) ? function(ss, Ms) {
          const qs = ss.filter((ss => (0, Ps.n)([ss], Ms))),
            as = ss => qs.some((Ms => Ms[ss]));
          return {
            sceneDepth: as("sceneDepth"),
            sunShadow: as("sunShadow"),
            airShadow: as("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Os);
          else {
            null !== this.couldntRun ? this.notify(Ys.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ss, Ms] of this.fallbackPolicies) Ms.has(this.policy) && this.notifyFallback(ss)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ss) {
        for (const {
            code: Ms,
            detail: qs
          }
          of ss) {
          if (Ms !== bs.m.RenderShaderPackNotRun) continue;
          const ss = 255 & qs;
          switch (ss) {
            case Xs:
              this.refused = !0, this.failed();
              break;
            case ds:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case os:
            case Bs: {
              const Ms = ss === Bs ? "sky" : "model";
              let qs = this.fallbackPolicies.get(Ms);
              qs || (qs = new Set, this.fallbackPolicies.set(Ms, qs)), qs.add(this.policy), this.playing && this.notifyFallback(Ms);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Os) : this.failedWhileJoining = !0)
      }
      fail(ss) {
        const Ms = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ss, Ms)
      }
      notifyFallback(ss) {
        this.notified.has(ss) || (this.notified.add(ss), this.notify(Ys.k[ss].notice))
      }
      notify(ss, Ms) {
        const qs = this.game;
        this.deps.notify(ss, (() => qs === this.game && this.joined), Ms)
      }
      handOver() {
        var ss;
        const {
          core: Ms
        } = this.deps;
        null !== Ms && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) && (zs(Ms, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ss, Ms) {
        const {
          previews: qs
        } = this.deps;
        null !== qs && zs(qs, {
          ...ss,
          policy: Ms
        })
      }
      homePolicy(ss) {
        const Ms = this.deps.likelyGame();
        return null !== ss.harnessPolicy || null === Ms ? Promise.resolve(ts(ss)) : this.policyOf(Ms)
      }
      policyOf(ss) {
        return this.deps.policyOf(ss).catch((ss => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ss), Ds)))
      }
    }
    const Zs = "wasmShaderPackNotice";

    function Us(ss, Ms, Ps, bs) {
      return Promise.resolve().then((() => qs(4490))).then((Ms => {
        let {
          noteShaderPackPresetRenderer: qs
        } = Ms;
        qs((() => Promise.resolve(null !== ss)))
      })).catch((ss => {
        bs("the shader pack preset test could not load", ss)
      })), as.l.subscribe(Zs, (ss => {
        let {
          translationKey: Ms,
          stillCurrent: qs,
          reasonKey: Ps
        } = ss;
        qs() && as.l.ez("chat", (0, Ys.n)(Ms, Ps))
      })), new Gs({
        load: Qs,
        policyOf: Ws,
        likelyGame: gs.l,
        core: ss,
        previews: Ms,
        noWebGpu: Ps,
        notify: (ss, Ms, qs) => {
          const Ps = {
            translationKey: ss,
            stillCurrent: Ms,
            reasonKey: qs
          };
          as.l.ez(Zs, Ps, !0)
        },
        failInGame: (ss, Ms) => {
          Ms && qs.e(282).then((() => qs(42345))).then((ss => {
            let {
              reportShaderPackFailedInGame: Ms
            } = ss;
            Ms()
          })).catch((ss => {
            bs("the shader pack's failure could not be reported", ss)
          })), as.l.ez(Ys.h, ss)
        },
        warn: bs
      })
    }
    async function Qs() {
      const [{
        shaderPackPage: ss,
        harnessShaderPackMode: Ms
      }, {
        shaderPackTextures: Ps
      }] = await Promise.all([Promise.resolve().then((() => qs(4441))), Promise.resolve().then((() => qs(4495)))]), as = await ss.load();
      return "active" !== as.status ? as : {
        status: "active",
        pack: {
          variants: as.pack.variants,
          layers: Ps().layers,
          keepCircleShadows: as.pack.keepCircleShadows
        },
        harnessPolicy: Ms()
      }
    }
    async function Ws(ss) {
      var Ms;
      const [{
        shaderPackPage: Ps,
        harnessShaderPackMode: as
      }, {
        getShaderPackPolicy: Ys
      }] = await Promise.all([Promise.resolve().then((() => qs(4441))), qs.e(118).then((() => qs(53989)))]);
      return await Ps.load(), null !== (Ms = as()) && void 0 !== Ms ? Ms : Ys(ss)
    }
  },
  39051: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      c: () => is,
      f: () => vs,
      h: () => Fs,
      l: () => zs,
      m: () => ds
    });
    var Ps = qs(38749),
      as = qs(39059);
    const Ys = "atlas:",
      bs = 3e4;
    class gs extends Error {
      constructor(ss, Ms) {
        super(`fetching ${ss} answered HTTP ${Ms}`), this.url = ss, this.status = Ms, this.name = "TerrainTextureFetchError"
      }
    }

    function vs(ss) {
      if (!ss.startsWith(Ys)) return null;
      const Ms = Number(ss.slice(Ys.length));
      return Number.isInteger(Ms) && Ms >= 0 ? Ms : null
    }
    async function Fs() {
      const ss = await qs.e(259).then((() => qs(36648)));
      return {
        atlasSheets: ss.blockAtlasUrls,
        texture: Ms => {
          var qs, Ps, Ys;
          return null !== (qs = null !== (Ps = null !== (Ys = ss.animatedBlockTextures[Ms]) && void 0 !== Ys ? Ys : ss.rotatedBlockTextures[Ms]) && void 0 !== Ps ? Ps : as.c[Ms]) && void 0 !== qs ? qs : null
        }
      }
    }
    async function zs(ss) {
      const Ms = new AbortController,
        qs = setTimeout((() => {
          Ms.abort(new DOMException(`${ss} took over ${bs} ms`, "TimeoutError"))
        }), bs);
      let Ps;
      try {
        const qs = await fetch(ss, {
          signal: Ms.signal
        });
        if (!qs.ok) throw new gs(ss, qs.status);
        Ps = await qs.blob()
      } finally {
        clearTimeout(qs)
      }
      const as = await createImageBitmap(Ps, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return ds(as)
      } finally {
        as.close()
      }
    }
    const Xs = 8192;

    function ds(ss) {
      const {
        width: Ms,
        height: qs
      } = ss, as = Math.max(1, Math.min(qs, Xs)), Ys = (0, Ps.d)(Ms, as, {
        willReadFrequently: !0
      });
      if (!Ys) throw new Error("no 2D context to read the texture back");
      Ys.globalCompositeOperation = "copy";
      const bs = new Uint8Array(Ms * qs * 4);
      for (let Ps = 0; Ps < qs; Ps += as) {
        const gs = Math.min(as, qs - Ps);
        Ys.drawImage(ss, 0, Ps, Ms, gs, 0, 0, Ms, gs), bs.set(Ys.getImageData(0, 0, Ms, gs).data, Ps * Ms * 4)
      }
      return {
        width: Ms,
        height: qs,
        pixels: bs
      }
    }
    async function os(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zs;
      const Ps = [],
        as = await Promise.all(ss.map((async ss => {
          var as, bs;
          const gs = null !== (as = null === (bs = Ms.decoded) || void 0 === bs ? void 0 : bs.call(Ms, ss)) && void 0 !== as ? as : null,
            Fs = null === gs ? function(ss, Ms) {
              if (ss.startsWith(Ys)) {
                var qs;
                const Ps = vs(ss);
                return null === Ps ? null : null !== (qs = Ms.atlasSheets[Ps]) && void 0 !== qs ? qs : null
              }
              return Ms.texture(ss)
            }(ss, Ms) : null,
            zs = null !== gs && void 0 !== gs ? gs : null === Fs ? null : qs(Fs);
          if (null === zs) return Ps.push({
            name: ss,
            url: Fs,
            error: new Error(`no URL for terrain texture ${ss}`)
          }), null;
          try {
            const Ms = await zs;
            if (Ms.pixels.byteLength !== Ms.width * Ms.height * 4) throw new Error(`decoded ${Ms.pixels.byteLength} bytes for ${Ms.width}x${Ms.height} texels`);
            return {
              name: ss,
              texture: Ms
            }
          } catch (Xs) {
            return Ps.push({
              name: ss,
              url: Fs,
              error: Xs
            }), null
          }
        }))),
        bs = as.filter((ss => null !== ss)),
        gs = new Uint32Array(2 * bs.length);
      bs.forEach(((ss, Ms) => {
        let {
          texture: qs
        } = ss;
        gs[2 * Ms] = qs.width, gs[2 * Ms + 1] = qs.height
      }));
      return {
        handOver: {
          names: bs.map((ss => {
            let {
              name: Ms
            } = ss;
            return Ms
          })),
          textures: bs.map((ss => {
            let {
              texture: Ms
            } = ss;
            return Ms.pixels
          })),
          sizes: gs
        },
        failures: Ps
      }
    }
    const Bs = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Os() {}
    class is {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ss, this.retryMs = Ms, this.keepBelow = qs, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fs,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Ps = ++this.started,
          as = {
            decode: qs.decode,
            wholeAtlas: qs.wholeAtlas
          };
        return this.loadAndHandOver(Ms, as, ss, (() => {
          var ss;
          return Ps < this.landed || !1 === (null === (ss = qs.wanted) || void 0 === ss ? void 0 : ss.call(qs))
        }), {
          onTaken: (ss, qs) => {
            this.landed = Ps, this.current = {
              mine: Ps,
              sources: Ms,
              load: as,
              uz: ss,
              failed: qs
            }
          }
        })
      }
      restore(ss) {
        var Ms;
        const qs = this.current;
        if (null === qs) return Promise.resolve(null);
        if ((null === (Ms = this.restoring) || void 0 === Ms ? void 0 : Ms.mine) === qs.mine) return this.restoring.done;
        const Ps = {
          mine: qs.mine,
          done: this.restoreLanded(qs, ss).finally((() => {
            this.restoring === Ps && (this.restoring = null)
          }))
        };
        return this.restoring = Ps, Ps.done
      }
      async restoreLanded(ss, Ms) {
        const qs = () => this.landed !== ss.mine,
          {
            uz: Ps
          } = ss;
        if (null !== Ps) return this.stopped() ? null : this.core.setTerrainTextures(Ps.names, Ps.textures, Ps.sizes);
        let as = Ms;
        for (let Ys = 0;; Ys++) {
          const Ms = this.retryMs.at(Ys),
            Ps = {
              allOrNothingExcept: void 0 === Ms ? void 0 : ss.failed
            },
            bs = await this.loadAndHandOver(ss.sources, ss.load, as, qs, Ps);
          if (!1 !== bs || void 0 === Ms || this.stopped()) return bs;
          if (as = Os, await new Promise((ss => {
              setTimeout(ss, Ms)
            })), qs()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Ys = this.core.terrainTextureNames();
        var bs;
        if (0 === Ys.length) return null === (bs = as.onTaken) || void 0 === bs || bs.call(as, null, new Set), !0;
        let gs, Fs;
        try {
          gs = await ss(), Fs = await os(Ys, gs, Ms.decode)
        } catch (is) {
          return Ps() ? null : (qs({
            name: null,
            url: null,
            error: is
          }), !1)
        }
        if (Ps() || this.stopped()) return null;
        for (const vs of Fs.failures) qs(vs);
        const zs = as.allOrNothingExcept;
        if (void 0 !== zs && Fs.failures.some((ss => {
            let {
              name: Ms
            } = ss;
            return null === Ms || !zs.has(Ms)
          })) || !0 === Ms.wholeAtlas && Fs.failures.some((ss => {
            let {
              name: Ms
            } = ss;
            return null === Ms || null !== vs(Ms)
          }))) return !1;
        const {
          handOver: Xs
        } = Fs, ds = function(ss) {
          return ss.textures.reduce(((ss, Ms) => ss + Ms.byteLength), 0)
        }(Xs) < this.keepBelow, Bs = this.core.setTerrainTextures(Xs.names, Xs.textures, Xs.sizes, ds ? void 0 : () => {
          !async function(ss, Ms) {
            await Ms;
            for (const {
                buffer: Ps
              }
              of ss) {
              const ss = Ps;
              var qs;
              if (!ss.detached) null === (qs = ss.transfer) || void 0 === qs || qs.call(ss, 0)
            }
          }(Xs.textures, gs.heldUntil)
        });
        if (Bs) {
          var Os;
          const ss = new Set(Fs.failures.flatMap((ss => {
            let {
              name: Ms
            } = ss;
            return null === Ms ? [] : [Ms]
          })));
          null === (Os = as.onTaken) || void 0 === Os || Os.call(as, ds ? Xs : null, ss)
        }
        return Bs
      }
    }
  },
  36361: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      f: () => zs,
      j: () => Fs
    });
    var Ps = qs(951),
      as = qs(90),
      Ys = qs(813),
      bs = qs(1037);
    const gs = new Set(["mali_bifrost"]);

    function vs() {
      if (bs.h) return;
      const ss = (0, as.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss) return;
      if ("windows" === ss) {
        if ((0, bs.e)("webgl_default")) return;
        return ss => "qualcomm" === (0, as.normaliseGpuVendor)((0, Ys.c)(ss).vendor)
      }
      const Ms = (0, Ps.m)();
      return null !== Ms && gs.has(Ms) && !(0, bs.e)("bifrost_webgl2") ? ss => (0, Ps.l)((0, Ys.c)(ss).vendor, Ms) : void 0
    }

    function Fs(ss, Ms) {
      return ss ? () => !0 : Ms()
    }
    async function zs(ss) {
      try {
        const Ms = Fs(ss, vs),
          qs = navigator.gpu;
        if (void 0 === Ms || void 0 === qs) return !1;
        const Ps = await (0, Ys.q)(qs, {
          seed: !1,
          compatibility: Ms
        });
        return "string" !== typeof Ps && Ps.compatibility && !(0, Ys.k)(Ps.adapter)
      } catch (Ms) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Ms), !1
      }
    }
  },
  38956: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs,
      e: () => Fs
    });
    var Ps = qs(90),
      as = qs(5737);
    const Ys = "webgpuPipeline";

    function bs(ss) {
      return ss.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let gs = null;

    function vs() {
      if (null === gs) try {
        ss = (0, Ps.getBrowserName)(), Ms = (0, Ps.getBrowserVersion)(), qs = (0, Ps.getOperatingSystem)(), as = (0, Ps.getOperatingSystemVersion)(), gs = `${ss.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Ms?"unknown":bs(Ms)}-${qs}${void 0===as?"":`_${bs(as)}`}`
      } catch (Ys) {
        console.warn("The user agent couldn't be read for its browser code", Ys), gs = "unknown"
      }
      var ss, Ms, qs, as;
      return gs
    }

    function Fs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Ms = `WGPU-${vs()}`,
        Ps = (ss, Ps) => {
          const {
            reason: bs,
            message: gs
          } = Ps, vs = String(gs);
          if ((0, as.y)(bs, vs)) return;
          const Fs = {
            pipeline: null !== ss && void 0 !== ss ? ss : "",
            reason: String(bs),
            browserMessage: vs
          };
          Promise.resolve().then((() => qs(38943))).then((ss => {
            let {
              reportCrash: qs
            } = ss;
            qs({
              kind: "coreError",
              code: Ms,
              site: Ys,
              fatal: !1,
              message: `${Fs.pipeline} ${Fs.reason}: ${Fs.browserMessage}`,
              details: Fs,
              error: Ps
            })
          })).catch((ss => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ss)
          }))
        },
        bs = ss.createRenderPipelineAsync;
      ss.createRenderPipelineAsync = function(ss) {
        return bs.call(this, ss).catch((Ms => {
          throw Ps(ss.label, Ms), Ms
        }))
      };
      const gs = ss.createComputePipelineAsync;
      ss.createComputePipelineAsync = function(ss) {
        return gs.call(this, ss).catch((Ms => {
          throw Ps(ss.label, Ms), Ms
        }))
      }
    }
  },
  38910: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      f: () => vs
    });
    var Ps = qs(821);
    let as = !1;

    function Ys() {
      let ss = null;
      try {
        return ss = document.createElement("canvas").getContext("webgl2"), null !== ss
      } catch {
        return !1
      } finally {
        try {
          var Ms, qs;
          null === (Ms = ss) || void 0 === Ms || null === (qs = Ms.getExtension("WEBGL_lose_context")) || void 0 === qs || qs.loseContext()
        } catch {}
      }
    }

    function bs() {
      "hidden" === document.visibilityState && (as = !1, document.removeEventListener("visibilitychange", bs))
    }

    function gs() {
      as || "visible" !== document.visibilityState || !(0, Ps.m)() && !Ys() || (as = !0, document.addEventListener("visibilitychange", bs))
    }

    function vs() {
      return as || Ys()
    }
  },
  8342: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ps,
      g: () => Hs,
      j: () => Es,
      l: () => Ws
    });
    var Ps = qs(8346);
    const as = 8,
      Ys = 3,
      bs = 1,
      gs = 2,
      vs = 4,
      Fs = 8,
      zs = 16,
      Xs = 32,
      ds = 64,
      os = 128,
      Bs = 256,
      Os = 512,
      is = 1024,
      Ds = 2048,
      ts = 16384,
      Gs = 32768,
      Zs = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Ps.f, Ps.e];

    function Us(ss) {
      if (!ss) return 0;
      const Ms = Zs.indexOf(ss);
      if (Ms <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Ms
    }

    function Qs(ss) {
      if (0 === ss) return null;
      const Ms = Zs[ss];
      if (void 0 === Ms) throw new Error(`${ss} is not a shader pack hook function id`);
      return Ms
    }

    function Ws(ss) {
      const Ms = Ps.b.length;
      return {
        strict: ss >= Ms,
        program: Ps.b[ss % Ms]
      }
    }

    function Es(ss) {
      return Number(ss.strict) * Ps.b.length + Ps.b.indexOf(ss.program)
    }

    function cs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ss(ss) {
      if (null === ss) return 0;
      if (ss === Ps.f) return Bs;
      if (ss === Ps.e) return Os;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function ps(ss) {
      const Ms = {
        variantFlags: new Uint16Array(as),
        hooks: new Uint8Array(as * Ys),
        moduleCodes: Array(as).fill(""),
        reads: Array(2 * as).fill("")
      };
      for (const qs of ss) {
        const ss = Es(qs.key),
          Ps = (ss, Ms) => null === qs.hooks.surface || qs.reads.fragment.includes(ss) ? 0 : Ms;
        Ms.variantFlags[ss] = (qs.sceneDepth ? bs : 0) | (qs.movesVertices ? gs : 0) | (qs.sunShadow ? vs : 0) | (qs.airShadow ? Fs : 0) | (qs.discards ? zs : 0) | Ps("localPosition", Xs) | Ps("enchantSpeed", ds) | Ps("enchantTier", os) | Ss(qs.sky) | (qs.noise ? is : 0) | (qs.stars ? Ds : 0) | (qs.texel ? ts : 0) | (qs.skyCells ? Gs : 0), Ms.hooks[ss * Ys] = Us(qs.hooks.vertex), Ms.hooks[ss * Ys + 1] = Us(qs.hooks.surface), Ms.hooks[ss * Ys + 2] = Us(qs.hooks.light), Ms.moduleCodes[ss] = qs.moduleCode, Ms.reads[2 * ss] = qs.reads.vertex.join(" "), Ms.reads[2 * ss + 1] = qs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const qs = Array(as).fill("");
        for (const Ms of ss) qs[Es(Ms.key)] = Ms.retryModuleCode ?? "";
        Ms.moduleCodes.push(...qs)
      }
      return Ms
    }

    function Hs(ss) {
      const {
        hooks: Ms,
        moduleCodes: qs,
        reads: Xs
      } = ss;
      return Array.from(ss.variantFlags, ((ss, ds) => {
        const os = ds * Ys,
          Zs = qs[as + ds];
        return {
          key: Ws(ds),
          hooks: {
            vertex: Qs(Ms[os]),
            surface: Qs(Ms[os + 1]),
            light: Qs(Ms[os + 2])
          },
          moduleCode: qs[ds],
          sceneDepth: 0 !== (ss & bs),
          sunShadow: 0 !== (ss & vs),
          airShadow: 0 !== (ss & Fs),
          movesVertices: 0 !== (ss & gs),
          discards: 0 !== (ss & zs),
          sky: 0 !== (ss & Bs) ? Ps.f : 0 !== (ss & Os) ? Ps.e : null,
          noise: 0 !== (ss & is),
          stars: 0 !== (ss & Ds),
          texel: 0 !== (ss & ts),
          skyCells: 0 !== (ss & Gs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(qs[ds]),
          reads: {
            vertex: cs(Xs[2 * ds]),
            fragment: cs(Xs[2 * ds + 1])
          },
          ...Zs ? {
            retryModuleCode: Zs
          } : {}
        }
      }))
    }
  },
  39036: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => Gs,
      C: () => is,
      E: () => Ds,
      I: () => ts,
      b: () => as,
      c: () => Ps,
      d: () => Os,
      f: () => os,
      g: () => Zs,
      h: () => zs,
      l: () => Xs,
      n: () => Ys,
      q: () => Fs,
      u: () => gs,
      v: () => vs,
      z: () => bs
    });
    const Ps = 3,
      as = 0,
      Ys = 1,
      bs = 2,
      gs = {
        uniform: 3,
        Vd: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      vs = 10,
      Fs = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      zs = {
        texture: 14,
        sampler: 15
      },
      Xs = 256,
      ds = "BloxdPackInputs",
      os = "bloxdPackInputs",
      Bs = [{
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
      Os = 80;

    function is() {
      const ss = Bs.map((ss => {
          let {
            name: Ms,
            type: qs
          } = ss;
          return `    ${Ms}: ${qs},\n`
        })).join(""),
        Ms = `@group(${Ps})`,
        qs = zs;
      return `struct ${ds} {\n${ss}}\n${Ms} @binding(${as}) var<uniform> ${os}: ${ds};\n${Ms} @binding(${qs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Ms} @binding(${qs.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Ds() {
      const ss = new Uint8Array(Xs * Xs * 4);
      for (let Ms = 0; Ms < ss.length; Ms++) {
        let qs = Ms ^ Ms >>> 16;
        qs = Math.imul(qs, 2146121005), qs ^= qs >>> 15, qs = Math.imul(qs, 2221713035), ss[Ms] = (qs ^ qs >>> 16) >>> 24
      }
      return ss
    }

    function ts(ss, Ms) {
      const qs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Os),
        [Ps, as, Ys, bs, gs, vs] = Bs;
      qs.setFloat32(Ps.offset, Ms.seconds, !0), qs.setUint32(as.offset, Ms.lit ? 1 : 0, !0);
      for (let Fs = 0; Fs < 3; Fs++) qs.setInt32(Ys.offset + 4 * Fs, Ms.renderOffset[Fs], !0), qs.setFloat32(bs.offset + 4 * Fs, Ms.sunDirection[Fs], !0), qs.setFloat32(gs.offset + 4 * Fs, Ms.eyePosition[Fs], !0), qs.setFloat32(vs.offset + 4 * Fs, Ms.shadowDirection[Fs], !0)
    }

    function Gs(ss) {
      const Ms = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, qs) => {
        let {
          id: Ps,
          rotation: as
        } = ss;
        Ms[qs] = 65535 & Ps | (3 & as) << 16
      })), Ms
    }
    const Zs = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8346: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => Ys,
      e: () => bs,
      f: () => as,
      j: () => Fs,
      n: () => zs,
      q: () => gs,
      s: () => vs
    });
    const Ps = ["terrain", "liquid", "model", "sky"],
      as = "bloxdSkyLight",
      Ys = "bloxdSky",
      bs = "bloxdDefaultSkyLight";

    function gs() {
      const ss = [];
      for (const Ms of [!1, !0])
        for (const qs of Ps) ss.push({
          strict: Ms,
          program: qs
        });
      return ss
    }

    function vs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Fs(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function zs(ss, Ms) {
      return "off" !== Ms && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Ms) && !Fs(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);