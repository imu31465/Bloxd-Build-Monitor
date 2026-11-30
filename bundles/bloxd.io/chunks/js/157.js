export const id = 157;
export const ids = [157];
export const modules = {
  35540: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      g: () => Ks
    });
    var Ts = fs(257),
      ws = fs(125),
      Ds = fs(35546);

    function Ks() {
      var ss, Qs, fs;
      return null !== (ss = (0, Ts.k)(null !== (Qs = null === (fs = (0, ws.l)()) || void 0 === fs ? void 0 : fs.renderer) && void 0 !== Qs ? Qs : null, (0, ws.k)())) && void 0 !== ss ? ss : "unknown"
    }

    function ls(ss, Qs, fs, Ts, ws) {
      const Ks = null === Qs ? "untimed" : `${Math.round(Qs)} ms`;
      return `frames stalled, ${fs}, gpu ${(0,Ds.c)(ws)}, blocking ${Ks}, drawn ${Math.round(ss)} ms apart, timers ${Ts.timers}, timer gap ${Math.round(Ts.longestGapMs)} ms`
    }
  },
  38279: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs
    });
    var Ts = fs(10348),
      ws = fs(38223),
      Ds = fs(38287);
    const Ks = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      ls = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Fs(ss, Qs) {
      if (ss instanceof ws.g) return {
        at: Ks[Qs],
        code: 0
      };
      const fs = (0, Ts.h)(ss),
        Fs = "number" === typeof fs ? fs : 0;
      return null !== (0, Ds.e)(Fs).name ? {
        at: "refused",
        code: Fs
      } : {
        at: ls[Qs],
        code: Fs
      }
    }
  },
  10348: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => Ks,
      j: () => ls,
      n: () => vs,
      o: () => Fs
    });
    var Ts = fs(192),
      ws = fs(5674);

    function Ds(ss) {
      return Ks(ss) === Ts.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ks(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }

    function ls(ss) {
      var Qs;
      return null !== (Qs = Object.keys(ws.c).find((Qs => ws.c[Qs] === ss))) && void 0 !== Qs ? Qs : null
    }

    function Fs(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35546: (ss, Qs, fs) => {
    function Ts(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  38287: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      e: () => Fs,
      g: () => Ks,
      h: () => ws
    });
    var Ts = fs(192);

    function ws(ss) {
      const Qs = ss.endsWith(Ts.p);
      return {
        text: (Qs ? ss.slice(0, -Ts.p.length) : ss) || null,
        dropsCache: Qs
      }
    }
    const Ds = "Either your internet isn't working or this is a bug.";

    function Ks(ss, Qs) {
      const fs = Fs(ss);
      return null !== fs.name && "" === Ts.e[fs.name].text && null !== Qs ? Qs : fs.reason
    }
    const ls = "You were removed from the game.";

    function Fs(ss) {
      var Qs;
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ws = null !== (Qs = Object.keys(Ts.e).find((Qs => Ts.e[Qs].code === ss))) && void 0 !== Qs ? Qs : null;
      if (null === ws) return {
        code: ss,
        name: ws,
        reason: null !== fs && void 0 !== fs ? fs : `${Ds}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ks,
        canReconnect: Fs = !1
      } = Ts.e[ws], vs = ss === Ts.e.outdatedVersion.code || ss === Ts.e.loadRecaptchaError.code;
      return {
        code: ss,
        name: ws,
        reason: "" !== Ks ? Ks : null !== fs && void 0 !== fs ? fs : ss === Ts.e.gameOrPluginKick.code ? ls : `Code: ${ss}`,
        canReconnect: Fs,
        automaticallyReconnect: ss === Ts.e.customGameUpdated.code || ss === Ts.e.duplicateLobbyNameError.code,
        requiresRefresh: vs
      }
    }
  },
  38240: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      g: () => Us,
      k: () => Ks,
      m: () => ws,
      p: () => ls,
      t: () => vs
    });
    class Ts extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function ws(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const Ds = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ks(ss) {
      var Qs;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof Ts || ws(ss) && Ds.test(null !== (Qs = ss.stack) && void 0 !== Qs ? Qs : "")
    }

    function ls(ss, Qs) {
      if (Ks(ss)) throw ss;
      console.error(Qs, ss)
    }

    function Fs(ss, Qs, fs, ws, Ds) {
      if (Qs % ws !== 0 || Qs + fs > ss.byteLength) throw new Ts(`${Ds}: ${fs} bytes at ${Qs}, ${ws}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function vs(ss, Qs, fs, Ts, ws) {
      return 0 === fs ? null : (Fs(Qs, fs, Ts * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, ws), new ss(Qs, fs, Ts))
    }

    function Us(ss, Qs, fs, Ts, ws) {
      return 0 === Qs ? null : (Fs(ss, Qs, fs, Ts, ws), new DataView(ss, Qs, fs))
    }
  },
  38133: (ss, Qs, fs) => {
    fs.d(Qs, {
      $: () => ps,
      D: () => os,
      G: () => FQ,
      I: () => lQ,
      J: () => DQ,
      N: () => UQ,
      P: () => GQ,
      R: () => vQ,
      U: () => KQ,
      X: () => HQ,
      bb: () => AQ,
      c: () => us,
      f: () => jQ,
      fb: () => eQ,
      g: () => ZQ,
      i: () => yQ,
      ib: () => xs,
      k: () => cQ,
      lb: () => qs,
      m: () => OQ,
      o: () => NQ,
      p: () => nQ,
      t: () => hQ,
      v: () => fQ,
      z: () => wQ
    });
    var Ts = fs(340),
      ws = fs(252),
      Ds = fs(257),
      Ks = fs(20),
      ls = fs(4071),
      Fs = fs(722),
      vs = fs(5572),
      Us = fs(4046),
      Hs = fs(4952),
      as = fs(101),
      Bs = fs(128),
      Os = fs(338),
      As = fs(34),
      Ms = fs(329),
      ys = fs(115),
      es = fs(667),
      ns = fs(322),
      Ns = fs(125),
      cs = fs(117),
      Gs = fs(5932),
      Cs = fs(38137),
      ks = fs(1814),
      hs = fs(38139),
      Zs = fs(38143),
      Ls = fs(35659),
      ds = fs(38152),
      ts = fs(38160);
    const rs = "bloxd-webgpuOffAfterLoss",
      us = "context:webgl",
      Is = "probe:threw";

    function ps(ss) {
      return ss.includes("Web page caused context loss and was blocked")
    }

    function xs() {
      const ss = document.createElement("canvas");
      let Qs = "";
      ss.addEventListener("webglcontextcreationerror", (ss => {
        Qs = ss.statusMessage
      }));
      try {
        var fs, Ts;
        null === (fs = ss.getContext("webgl")) || void 0 === fs || null === (Ts = fs.getExtension("WEBGL_lose_context")) || void 0 === Ts || Ts.loseContext()
      } catch (ws) {
        return String(ws)
      }
      return Qs
    }

    function qs(ss) {
      let Qs;
      try {
        Qs = ss.getContext("webgl", {
          powerPreference: Ns.d
        })
      } catch {
        Qs = null
      }
      if (null === Qs) return null;
      let fs = null;
      try {
        const ss = Qs.getParameter(Qs.MAX_TEXTURE_SIZE);
        fs = "number" === typeof ss && ss > 0 ? ss : null
      } catch {
        fs = null
      }
      try {
        var Ts;
        null === (Ts = Qs.getExtension("WEBGL_lose_context")) || void 0 === Ts || Ts.loseContext()
      } catch {}
      return fs
    }
    const ms = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function is() {
      return "ios" === (0, as.getOperatingSystem)() ? "ios" : "other"
    }
    const Vs = "mali_valhall",
      Es = new Set(["nvidia_pre_turing"]),
      zs = new Set(["intel_gen7_8"]),
      Ys = new Set(["powervr_rogue"]);

    function gs(ss, Qs, fs) {
      return ms.has(ss) ? "android_arm" === ss && Qs === Vs && "mobileAndroid" !== fs ? "webgpu_default" : "webgl_default" : null
    }

    function bs(ss) {
      return function(ss) {
        try {
          return ss()
        } catch {
          return null
        }
      }((() => {
        var Qs, fs, Ts, Ks;
        const ls = null !== (Qs = null === (fs = ss.info) || void 0 === fs ? void 0 : fs.vendor) && void 0 !== Qs ? Qs : "";
        return "windows" === (0, as.getOperatingSystem)() && "" !== ls && "intel" !== (0, as.normaliseGpuVendor)(ls) ? null : ((0, as.seedGpuVendor)(ls), gs((0, ws.k)(), (0, Ds.e)(ls, null !== (Ts = null === (Ks = ss.info) || void 0 === Ks ? void 0 : Ks.architecture) && void 0 !== Ts ? Ts : ""), Bs.siteUsed))
      }))
    }

    function Ws() {
      var ss;
      return {
        gpu: null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null,
        webgl2: ds.h,
        webgl1: () => function(ss) {
          let Qs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cs.e;
          try {
            Qs = ss.getContext("webgl")
          } catch {
            Qs = null
          }
          if (null === Qs) return [us];
          const Ts = [];
          try {
            for (const ws of fs.extensions) null === Qs.getExtension(ws) && Ts.push(ws);
            for (const [ws, Ds] of Object.entries(fs.limits)) {
              const ss = Qs[ws],
                fs = "number" === typeof ss ? Qs.getParameter(ss) : null;
              ("number" !== typeof fs || fs < Ds) && Ts.push(`limit:${ws}`)
            }
            const ss = Qs.getShaderPrecisionFormat(Qs.VERTEX_SHADER, Qs.HIGH_FLOAT);
            (null === ss || ss.precision < fs.vertexHighFloatBits) && Ts.push("precision:vertex_high_float")
          } catch {
            Ts.push(Is)
          }
          try {
            var ws;
            null === (ws = Qs.getExtension("WEBGL_lose_context")) || void 0 === ws || ws.loseContext()
          } catch {}
          return Ts
        }(document.createElement("canvas")),
        webgl1First: () => Rs((() => function(ss, Qs) {
          if ("chrome_os" !== ss) return !1;
          const fs = Qs();
          return null !== fs && Ys.has((0, Ds.g)(fs.vendor, fs.renderer))
        }((0, as.getOperatingSystem)(), Ns.z))),
        offAfterLoss: ss => Rs((() => ss ? (0, Ms.R)() : Ks.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: ns.f,
        oldIntelDriver: ss => Rs((() => (0, ys.d)(ss))),
        intelGen9: ss => Rs((() => (0, ys.o)(ss))),
        storeIntelGen9Verdict: ss => {
          As.k.setItem(ys.F, ss)
        },
        gpuClassWebGlArm: bs,
        storeGpuClassVerdict: ss => {
          As.k.setItem(ys.D, ss)
        },
        gpuClassOnWebGl: ss => (0, es.c)(ss),
        webGlDefaultFamily: ss => zs.has((0, Ds.e)(ss.vendor, ss.architecture)),
        storeWebGlDefaultFamilyVerdict: ss => {
          As.k.setItem(ys.O, ss)
        },
        override: () => Xs(),
        claimed: () => Ps((0, Fs.p)()),
        webGpuSetting: () => {
          const ss = As.k.getItem(Ts.wc);
          return "boolean" === typeof ss ? ss : null
        },
        heldBack: () => es.g,
        storeHoldbackSpared: ss => {
          As.k.setItem(ys.A, ss)
        },
        intelGen9OnWebGl: () => es.i,
        UO: () => Rs((() => (0, Hs.g)(as.featureFlags.settings.canUseShaderPacks))),
        windows: () => Rs((() => "windows" === (0, as.getOperatingSystem)())),
        defaultCompatibility: Ls.c
      }
    }

    function Xs() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, ls.o)("render") && "webgl1" === (0, ls.n)("renderer")) return "webgl1";
      const Qs = [() => new URLSearchParams(window.location.search).get(Us.c), () => As.k.getItem(Us.d), () => {
        const Qs = localStorage.getItem(rs);
        return null !== Qs && ss && localStorage.removeItem(rs), "1" === Qs ? "webgl2" : null
      }];
      for (const fs of Qs) {
        let ss = null;
        try {
          ss = Ps(fs())
        } catch {}
        if (null !== ss) return ss
      }
      return null
    }

    function Rs(ss) {
      try {
        return ss()
      } catch {
        return !1
      }
    }

    function Ps(ss) {
      return "lite" === ss ? "webgpu" : "webgl2" === ss || "babylon" === ss ? "webgl" : null
    }

    function os(ss) {
      return "none" === ss || "compatibility_mode" === ss
    }
    async function Ss() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ws();
      const Qs = await async function(ss) {
        const Qs = QQ(ss),
          {
            source: fs
          } = Qs,
          Ts = !Qs.asked,
          ws = "gpu" in Qs && Qs.heldBack,
          Ks = function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return ws && !os(ss) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: fs
            } : {
              reason: ss,
              adapter: Qs,
              source: fs
            }
          };
        if (!("gpu" in Qs)) return Ks(Qs.refused);
        let ls;
        try {
          ls = await (0, ks.l)((0, cs.j)(Qs.gpu, {
            compatibility: sQ(ss, Qs)
          }), CQ, `requestAdapter didn't settle in ${CQ/1e3} s`)
        } catch {
          return Ks("adapter_error")
        }
        if ("string" === typeof ls) return Ks(ls);
        const {
          adapter: Fs,
          compatibility: vs
        } = ls, Us = (0, cs.b)(Fs);
        if ((0, cs.g)(Fs)) return Ks("software_adapter", Us);
        const Hs = ss.windows() && function(ss) {
          return Es.has((0, Ds.e)(ss.vendor, ss.architecture))
        }(Us);
        if (ss.storeHoldbackSpared(Hs), ws && !Hs) return Ks("webgl_holdback");
        const as = ss.intelGen9(Fs);
        ss.storeIntelGen9Verdict(as);
        const Bs = as ? null : ss.gpuClassWebGlArm(Fs);
        ss.storeGpuClassVerdict(null !== Bs && void 0 !== Bs && Bs);
        const Os = ss.webGlDefaultFamily(Us);
        if (ss.storeWebGlDefaultFamilyVerdict(Os), Ts && ss.oldIntelDriver(Fs)) return Ks("old_intel_driver", Us);
        if ("default" === fs && as && ss.intelGen9OnWebGl()) return Ks("intel_gen9", Us);
        if ("default" === fs && null !== Bs && ss.gpuClassOnWebGl(Bs)) return Ks("gpu_class_webgl", Us);
        if ("default" === fs && Os) return Ks("gpu_wasm_arm", Us);
        return Ks(vs ? "compatibility_mode" : "none", Us)
      }(ss);
      if (os(Qs.reason)) return {
        backend: "webgpu",
        ...Qs
      };
      const fs = "webgl1" === ss.override(),
        Ts = "not_requested" === Qs.reason && ("override" === Qs.source || "claim" === Qs.source),
        ws = !fs && !Ts && ss.webgl1First();
      if (!fs && !ws && ss.webgl2()) return {
        backend: "webgl",
        ...Qs
      };
      const Ks = ss.webgl1();
      return 0 === Ks.length ? {
        backend: "webgl1",
        ...Qs
      } : ws && ss.webgl2() ? {
        backend: "webgl",
        ...Qs
      } : {
        missing: Ks
      }
    }

    function sQ(ss, Qs) {
      let {
        source: fs,
        asked: Ts
      } = Qs;
      return Ts || "default" === fs ? (0, Ls.h)(Ts, ss.defaultCompatibility) : void 0
    }

    function QQ(ss) {
      const Qs = ss.override(),
        fs = ss.webGpuSetting(),
        Ts = null === Qs && !0 !== fs && ss.UO(),
        ws = null !== Qs || null !== fs || Ts ? null : ss.claimed(),
        Ds = null !== Qs ? "override" : !0 === fs ? "setting" : Ts ? "pack" : !1 === fs ? "setting" : null !== ws ? "claim" : "default",
        Ks = function(ss) {
          return "override" === ss || "setting" === ss
        }(Ds);
      if ("webgl" === Qs || "webgl1" === Qs || "webgl" === ws || "setting" === Ds && !1 === fs) return {
        source: Ds,
        asked: Ks,
        refused: "not_requested"
      };
      if (!ss.gpu) return {
        source: Ds,
        asked: Ks,
        refused: "no_webgpu_api"
      };
      const ls = "default" === Ds && ss.heldBack();
      if (ls && !ss.windows()) return {
        source: Ds,
        asked: Ks,
        refused: "webgl_holdback"
      };
      const Fs = Ks ? null : ss.offAfterLoss("pack" === Ds) ? "off_after_loss" : ss.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== Fs ? {
        source: Ds,
        asked: Ks,
        refused: ls ? "webgl_holdback" : Fs
      } : {
        source: Ds,
        asked: Ks,
        heldBack: ls,
        gpu: ss.gpu
      }
    }

    function fQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...Ws(),
          override: () => Xs(!1)
        },
        Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as.isWebKit,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : is;
      try {
        if (!Qs()) return !1;
        const Ts = QQ(ss);
        if (!("gpu" in Ts) || Ts.heldBack) return !1;
        const ws = "default" === Ts.source ? gs(fs(), "apple", Bs.siteUsed) : null;
        return null === ws || !ss.gpuClassOnWebGl(ws)
      } catch (Ts) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Ts), !1
      }
    }
    let TQ = !1;
    async function wQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ws();
      if (null === ss) return null;
      const fs = await Ss(Qs);
      return TQ = !("missing" in fs) && "webgpu" === fs.backend && "claim" === fs.source, "missing" in fs ? fs : {
        ...fs,
        load: ss[fs.backend]
      }
    }
    async function DQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ws().gpu,
        Ts = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== ss.backend) return !1;
      const ws = BQ(ss, Qs, "indirectDraws", "off", "on");
      if (null !== ws) return ws;
      if (null !== ss.adapter && (0, ys.r)(ss.adapter, Ts)) return !0;
      if (null === fs) return !1;
      try {
        var Ds;
        const ss = await (0, ks.l)(fs.requestAdapter({
          powerPreference: "low-power"
        }).then((async ss => (null !== ss && await (0, cs.e)(ss), ss))), CQ, `the low-power requestAdapter didn't settle in ${CQ/1e3} s`);
        return (0, ys.r)(null !== (Ds = null === ss || void 0 === ss ? void 0 : ss.info) && void 0 !== Ds ? Ds : {}, Ts)
      } catch (Ks) {
        return Ks instanceof ks.h
      }
    }

    function KQ(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, as.pageOperatingSystem)();
      if ("webgpu" !== ss.backend) return !1;
      const ws = BQ(ss, Qs, "terrainFetch", "texture", "storage");
      return null !== ws ? ws : null !== ss.adapter && ((0, ys.h)(ss.adapter, fs) || (0, ys.e)(ss.adapter, Ts))
    }

    function lQ(ss, Qs) {
      if ("webgpu" !== ss.backend) return !1;
      const fs = BQ(ss, Qs, "skyOrder", "early", "last");
      return null !== fs ? fs : null !== ss.adapter && (0, Ds.e)(ss.adapter.vendor, ss.adapter.architecture) === Vs
    }

    function FQ(ss, Qs) {
      if ("webgpu" !== ss.backend) return !1;
      const fs = BQ(ss, Qs, "uploadCopies", "off", "on");
      return null !== fs ? fs : null !== ss.adapter && "powervr_rogue" === (0, Ds.e)(ss.adapter.vendor, ss.adapter.architecture)
    }

    function vQ(ss, Qs, fs) {
      if ("webgpu" !== ss.backend) return !1;
      const Ts = BQ(ss, Qs, "sceneDepth", "off", "on");
      return null !== Ts ? Ts : null !== ss.adapter && (0, ys.l)(ss.adapter, fs)
    }

    function UQ(ss, Qs) {
      return "webgl" === ss.backend ? BQ(ss, Qs, "instancedTerrain", "1", "0") : null
    }

    function HQ(ss, Qs) {
      return "webgpu" !== ss.backend || Qs && (null === ss.adapter || !(0, Ms.V)(ss.adapter))
    }

    function aQ(ss, Qs, fs, Ts) {
      const ws = new URLSearchParams(Qs).get(fs),
        Ds = null !== ws && void 0 !== ws ? ws : null === ss ? null : (0, Fs.h)(fs);
      return null !== Ds && Ts(Ds) ? (TQ ||= null === ws && "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Ds) : null
    }

    function BQ(ss, Qs, fs, Ts, ws) {
      const Ds = aQ(ss, Qs, fs, (ss => ss === Ts || ss === ws));
      return null === Ds ? null : Ds === Ts
    }

    function OQ(ss) {
      return null !== ss && "missing" in ss
    }

    function AQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !eQ(),
        fs = arguments.length > 2 ? arguments[2] : void 0;
      return Qs ? function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.d,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Ts = "start_failed" === ss || "pipeline_failed" === ss,
            ws = (0, ts.f)(ss, fs),
            Ds = Qs.turnOffWebGpuAfterDeviceLoss(Ts ? "visible" : (0, Ms.q)((0, Os.g)()), Ts, ws);
          return TQ && (0, Fs.z)("webgpuLoss"), Qs.isWebGpuOffAfterLoss() && "webgpu" === Ps(As.k.getItem(Us.d)) && As.k.removeItem(Us.d), (0, ls.o)("webgpuloss") && (0, vs.c)((Qs => {
            var fs;
            Qs.noteWebGpuLoss("wasm", Ds ? ss : `${ss}, which storage didn't keep`, null !== (fs = ws.message) && void 0 !== fs ? fs : null)
          })), Ds
        } catch {
          return !1
        }
      }(ss, Ks.d, fs) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const MQ = "framePacing";

    function yQ(ss, Qs) {
      const fs = aQ("webgpu" === (null === Qs || void 0 === Qs ? void 0 : Qs.backend) ? Qs : null, ss, MQ, (ss => /^\d{1,9}$/.test(ss)));
      return null === fs ? void 0 : Number(fs)
    }

    function eQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Ps(new URLSearchParams(ss).get(Us.c))
      } catch {
        return !1
      }
    }

    function nQ(ss) {
      return !!NQ(ss) || ss instanceof Error && !(ss instanceof WebAssembly.RuntimeError) && ss.message.startsWith(`${Gs.s.RenderSurfaceUnusable}:`)
    }

    function NQ(ss) {
      const {
        name: Qs,
        message: fs
      } = null !== ss && void 0 !== ss ? ss : {};
      return "InvalidStateError" === Qs && "string" === typeof fs && fs.startsWith("GPUDevice.")
    }

    function cQ(ss) {
      const Qs = ss;
      return "function" === typeof Qs.yDs && "function" === typeof Qs.NDs ? Qs : null
    }

    function GQ(ss) {
      return "function" === typeof ss.Ty ? ss : null
    }
    const jQ = "openRenderer";
    const CQ = 5e3,
      kQ = 15e3;

    function hQ(ss, Qs, fs, Ts, ws, Ds) {
      return (0, ks.l)(function(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = (0, hs.f)(ss, Qs, (() => ss.Ty(fs, Ts, ws, Ds.indirectHangs, Ds.storagePullBreaks, Ds.splitPassBreaks, Ds.earlySky, Ds.instancedTerrain, Ds.cellLight, Ds.framesAhead, Ds.webGpuRestores, Ds.bufferCopiesCrash, Ds.khrWarmLinks, Ds.heldFrames))),
          {
            firstVertex: ls
          } = Ds;
        return void 0 === ls ? Ks : Ks.then((ss => ((0, Zs.c)(fs, ls), ss)))
      }(ss, Qs, fs, Ts, ws, Ds), kQ, `${Gs.s.RenderSurfaceUnusable}: the renderer didn't open in ${kQ/1e3} s`, LQ)
    }
    async function ZQ(ss, Qs, fs, Ts, ws, Ds) {
      if ("function" !== typeof ss.mKs) throw new Error("this core has no set_renderer");
      const Ks = await hQ(Qs, jQ, fs, ws, Ts, Ds);
      try {
        ss.mKs(Ks)
      } catch (ls) {
        throw LQ(Ks), ls
      }
    }

    function LQ(ss) {
      try {
        ss.free()
      } catch {}
    }
  },
  38323: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    const Ts = {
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
  38205: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Os,
      g: () => As,
      h: () => as,
      j: () => Hs
    });
    const Ts = 2e3,
      ws = "unavailable";
    let Ds = () => Promise.resolve().then((() => fs(1956))),
      Ks = null,
      ls = null,
      Fs = vs();

    function vs() {
      let ss = () => {};
      return {
        promise: new Promise((Qs => {
          ss = () => {
            Qs(null)
          }
        })),
        resolve: ss
      }
    }

    function Us() {
      if (null === Ks) {
        const ss = Ds();
        Ks = ss, ss.then((Qs => {
          Ks === ss && (ls = Qs)
        }), (() => {
          Ks === ss && (Ks = null)
        }))
      }
      return Ks
    }

    function Hs() {
      Us().catch((() => {}))
    }

    function as() {
      Fs.resolve()
    }

    function Bs(ss, Qs, fs, Ts) {
      if (null === ss) return {
        errorKind: Qs,
        fingerprint: ws,
        dedupe: `${Qs}|${Ts}`
      };
      const {
        fingerprint: Ds
      } = ss.clientErrorKey(Qs, fs, Ts);
      return {
        errorKind: Qs,
        fingerprint: Ds,
        dedupe: Ds
      }
    }

    function Os(ss, Qs, fs, Ts) {
      return null === ls ? Ts ? (Hs(), Bs(null, ss, Qs, fs)) : null : Bs(ls, ss, Qs, fs)
    }
    async function As(ss, Qs, fs) {
      let ws;
      const Ds = new Promise((ss => {
        ws = setTimeout((() => {
          ss(null)
        }), Ts)
      }));
      try {
        return Bs(await Promise.race([Us(), Ds, Fs.promise]), ss, Qs, fs)
      } catch {
        return Bs(null, ss, Qs, fs)
      } finally {
        clearTimeout(ws)
      }
    }
  },
  38202: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      BUILT_IN_ANIMATIONS_SITE: () => TQ,
      CAMERA_DIRECTOR_SITE: () => vQ,
      CORE_ERRORS_SITE: () => bs,
      EVENT_OVERFLOW_SITE: () => fQ,
      FIRST_VIEW_SITE: () => KQ,
      GraphicsLostError: () => lf,
      JOIN_SITE: () => Xs,
      LEAVE_SITE: () => Rs,
      MAIN_THREAD_SITE: () => lQ,
      MODEL_FEED_SITE: () => Ps,
      MODEL_POOL_SITE: () => os,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => aQ,
      NON_FATAL_REPORTS_PER_SESSION: () => JQ,
      PREVIEW_ANIMATIONS_SITE: () => QQ,
      RENDER_RELOAD_SITE: () => sQ,
      REQUEST_DEVICE_SITE: () => FQ,
      TEXTURE_NAMES_SITE: () => Ss,
      TEXTURE_PACK_FEED_SITE: () => wQ,
      TEXTURE_PACK_SWAP_SITE: () => DQ,
      TurnstilePageError: () => ef,
      WASM_LOAD_SITE: () => Ws,
      countRenderLost: () => TT,
      crashError: () => qQ,
      crashReportsSettled: () => XQ,
      deviceLossFields: () => sf,
      deviceLossWords: () => Sf,
      flushCrashReports: () => bQ,
      joinFailureCode: () => nf,
      loadRecoveryCode: () => af,
      lokiTransport: () => AQ,
      modelFailureCode: () => Zf,
      readTrap: () => Tf,
      renderLoss: () => fT,
      renderReloadMessage: () => sT,
      reportCameraDirectorFault: () => Xf,
      reportCoreErrors: () => oQ,
      reportCrash: () => mQ,
      reportDataLoadFailure: () => vT,
      reportDisconnect: () => kf,
      reportDroppedRequiredLimits: () => Of,
      reportEventOverflow: () => If,
      reportFirstViewNoTerrain: () => zf,
      reportFirstViewUnshown: () => Yf,
      reportLightFault: () => qf,
      reportLoadRecovery: () => Bf,
      reportLoadReload: () => Mf,
      reportMainStall: () => gf,
      reportMemoryShed: () => Vf,
      reportModelFailure: () => Lf,
      reportModelPoolFailure: () => df,
      reportModelsModuleRetry: () => tf,
      reportNoBackendRetry: () => Uf,
      reportPageJoinFailure: () => Gf,
      reportReconnectGaveUp: () => hf,
      reportRenderRecovery: () => zQ,
      reportRenderReload: () => KT,
      reportReplayFault: () => Wf,
      reportStaleBuildReload: () => HT,
      reportStoppedCore: () => Df,
      reportTerrainTextureFailure: () => lT,
      reportTexturePackFeedLoadFailure: () => rf,
      reportTexturePackKeptOut: () => uf,
      reportUnstreamedCoreLoad: () => yf,
      reportUnusedSeat: () => Cf,
      reportWorkerLost: () => pf,
      reportWorkerStartTimeout: () => bf,
      reportWorldgenGaveUp: () => mf,
      reportWorldgenLoadFailure: () => Jf,
      reportWorldgenWorkerLost: () => xf,
      resetCrashReports: () => RQ,
      setCrashAdPreload: () => CQ,
      setCrashBackend: () => jQ,
      setCrashScreen: () => NQ,
      setCrashTransport: () => eQ,
      showCrash: () => wf,
      showJoinFailure: () => Nf,
      showUnsupported: () => Ff,
      unknownSkyWords: () => PQ,
      unsupportedCrashScreen: () => vf,
      warmCrashCounts: () => VQ
    });
    var Ts = fs(1132),
      ws = fs(1481),
      Ds = fs(176),
      Ks = fs(1461),
      ls = fs(1384),
      Fs = fs(1974),
      vs = fs(257),
      Us = fs(1971),
      Hs = fs(5289),
      as = fs(38205),
      Bs = fs(5926),
      Os = fs(38214),
      As = fs(35546),
      Ms = fs(2526),
      ys = fs(35540),
      es = fs(5436),
      ns = fs(128),
      Ns = fs(125),
      cs = fs(2528),
      Gs = fs(38223),
      Cs = fs(1814),
      ks = fs(38232),
      hs = fs(38256),
      Zs = fs(38266),
      Ls = fs(38270),
      ds = fs(38276),
      ts = fs(38186),
      rs = fs(2454),
      us = fs(2457),
      Is = fs(38303),
      ps = fs(38262),
      xs = fs(38319),
      qs = fs(38332),
      ms = fs(676),
      is = fs(4689),
      Vs = fs(37898),
      Es = fs(38139),
      zs = fs(37912),
      Ys = fs(38334);
    const gs = "[bloxd-wasm-client]",
      bs = "coreErrors",
      Ws = "wasmLoad",
      Xs = "join",
      Rs = "leave",
      Ps = "modelFeed",
      os = "modelWorkerPool",
      Ss = "textureNames",
      sQ = "renderReload",
      QQ = "previewAnimations",
      fQ = "eventOverflow",
      TQ = "builtInAnimations",
      wQ = "texturePackFeed",
      DQ = "texturePackSwap",
      KQ = "firstView",
      lQ = "mainThread",
      FQ = "requestDevice",
      vQ = "cameraDirector",
      UQ = 300,
      HQ = 64,
      aQ = 8;
    let BQ = 0;
    const OQ = new Set,
      AQ = (ss, Qs) => {
        const fs = kQ[ss.kind],
          Ts = {
            backend: cQ,
            adPreload: GQ
          };
        if (null === fs) return void MQ(ss, Qs, Ts, null);
        const ws = (0, as.c)(fs, ss.message, ss.code, ss.fatal);
        null === ws ? gQ("Loki", (async () => {
          MQ(ss, Qs, Ts, await (0, as.g)(fs, ss.message, ss.code))
        })) : MQ(ss, Qs, Ts, ws)
      };

    function MQ(ss, Qs, fs, Ts) {
      let {
        backend: ws,
        adPreload: Ds
      } = fs;
      const {
        kind: Ks,
        code: Fs,
        site: vs,
        fatal: Hs,
        details: as
      } = ss;
      if (!Hs)
        if (null === Ts || (0, Us.b)(Ts.errorKind) || OQ.has(Ts.dedupe)) {
          if (BQ >= aQ) return;
          BQ++
        } else OQ.add(Ts.dedupe);
      const Bs = {
        ...as,
        kind: Ks,
        code: Fs,
        site: vs,
        fatal: String(Hs),
        backend: ws
      };
      Ds && (Bs.adPreload = "true"), null !== Ts && (Bs.errorKind = Ts.errorKind, Bs.fingerprint = Ts.fingerprint), Qs instanceof Error && "string" === typeof Qs.stack && (Bs.causeStack = Qs.stack.slice(0, 2e3)), (0, ls.NA)(qQ(ss, Qs), Bs)
    }
    let yQ = AQ;

    function eQ(ss) {
      const Qs = yQ;
      return yQ = ss, Qs
    }
    let nQ = () => {};

    function NQ(ss) {
      const Qs = nQ;
      return nQ = ss, Qs
    }
    let cQ = "unpicked",
      GQ = !1;

    function jQ(ss) {
      cQ = ss
    }

    function CQ(ss) {
      GQ = ss
    }
    const kQ = {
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
      hQ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      ZQ = new Set(["unstreamedLoad"]),
      LQ = new Set(["linkCensus", "linksReadAfterView"]);

    function dQ(ss) {
      return LQ.has(ss) || ZQ.has(ss)
    }
    let tQ = !1;
    const JQ = 20,
      rQ = new Map;
    let uQ = 0,
      IQ = 0;
    const pQ = new Set,
      xQ = new Set;

    function qQ(ss, Qs) {
      const fs = Object.assign(new Error(`${ss.code}: ${ss.message}`), {
        name: "WasmClientCrash",
        cause: null !== Qs && void 0 !== Qs ? Qs : void 0
      });
      return Qs instanceof Error && Qs.stack && (fs.stack = Qs.stack), fs
    }

    function mQ(ss) {
      var Qs, Ts;
      const {
        kind: ws,
        code: Ds,
        site: Ks,
        fatal: ls,
        message: vs,
        error: Us
      } = ss, Hs = !1 !== ss.toTransport && !ZQ.has(ws), as = !ls && Hs && !LQ.has(ws), Bs = {
        kind: ws,
        code: Ds,
        site: Ks,
        fatal: ls,
        message: vs,
        details: null !== (Qs = ss.details) && void 0 !== Qs ? Qs : {}
      }, Os = `${Ds}@${Ks}${void 0===ss.instance?"":`#${ss.instance}`}${ls?"!":""}`, As = (null !== (Ts = rQ.get(Os)) && void 0 !== Ts ? Ts : 0) + 1;
      if (rQ.set(Os, As), 1 === As && (dQ(ws) || YQ((() => {
          const Qs = ss.countAs;
          void 0 === Qs || pQ.has(Qs.errorKind) ? (0, Fs.g)(ws, Ds, vs) : (0, Fs.e)(Qs.errorKind, Qs.code, `${Qs.error.name}: ${Qs.error.message}`)
        }))), void 0 !== ss.countAs && 1 === As && EQ(ss.countAs), As > 1 ? 0 === (As & As - 1) && YQ((() => {
          console.warn(`${gs} ${Ds} at ${Ks} reported ${As} times`)
        })) : as && uQ >= JQ ? YQ((() => {
          console.warn(`${gs} ${ws} ${Ds} at ${Ks}: ${vs} (not sent: the session's ${JQ} went)`, Bs.details, null !== Us && void 0 !== Us ? Us : "")
        })) : (as && uQ++, function(ss, Qs, Ts, ws) {
          var Ds, Ks;
          const {
            kind: ls,
            code: vs,
            site: Us,
            fatal: Hs,
            message: as,
            details: Bs
          } = ss;
          YQ((() => {
            (Hs ? console.error : console.warn)(`${gs} ${ls} ${vs} at ${Us}: ${as}`, Bs, null !== Qs && void 0 !== Qs ? Qs : "")
          }));
          const Os = hQ[ls],
            As = null !== (Ds = null !== (Ks = kQ[ls]) && void 0 !== Ks ? Ks : Os) && void 0 !== Ds ? Ds : null;
          ws || null === As || iQ((async () => {
            const {
              reportCappedWasmFailure: Qs,
              reportUncappedWasmFailure: Ts,
              reportWasmFailure: ws
            } = await fs.e(221).then((() => fs(35538))), Ds = LQ.has(ls) ? Ts : void 0 === Os ? ws : Qs, Ks = function(ss) {
              let {
                kind: Qs,
                site: fs,
                fatal: Ts,
                details: ws
              } = ss;
              if ("crash" !== Qs) return;
              return {
                ...ws,
                site: fs,
                fatal: String(Ts)
              }
            }(ss), Us = () => {
              void 0 === Ks ? Ds(As, as, vs) : Ds(As, as, vs, Ks)
            };
            dQ(ls) ? (0, Fs.b)(Us) : Us()
          }));
          Ts && YQ((() => {
            yQ(ss, Qs)
          }))
        }(Bs, Us, Hs, void 0 !== ss.countAs)), ls) {
        var Ms;
        const Qs = null !== (Ms = ss.screen) && void 0 !== Ms ? Ms : {
          text: (0, qs.h)(Bs, !0),
          reload: !0,
          stillBlocked: null
        };
        YQ((() => {
          nQ(Qs)
        }))
      }
      return Bs
    }

    function iQ(ss) {
      gQ("counts", (async () => {
        const {
          peekVisitSessionId: Qs
        } = await Promise.resolve().then((() => fs(701)));
        null !== Qs() && (await ss(), tQ = !0)
      }))
    }

    function VQ() {
      Promise.all([Promise.resolve().then((() => fs(701))), fs.e(221).then((() => fs(35538)))]).catch((ss => {
        console.warn(`${gs} the counts' modules didn't load ahead`, ss)
      }))
    }

    function EQ(ss) {
      pQ.has(ss.errorKind) || (pQ.add(ss.errorKind), iQ((async () => {
        const {
          reportClientError: Qs
        } = await Promise.resolve().then((() => fs(1949)));
        Qs(ss.errorKind, ss.error, ss.code, !0, void 0, ss.fields)
      })))
    }

    function zQ(ss, Qs) {
      gQ("render_lost", (async () => {
        const [{
          reportClientError: Ts
        }, {
          CAPPED_COUNTS_VISIT_CAP: ws
        }] = await Promise.all([Promise.resolve().then((() => fs(1949))), fs.e(221).then((() => fs(35538)))]);
        Ts("render_lost", Qs, ss, !0, ws)
      }))
    }

    function YQ(ss) {
      try {
        ss()
      } catch (Qs) {
        try {
          console.warn(`${gs} could not send a report`, Qs)
        } catch {}
      }
    }

    function gQ(ss, Qs) {
      try {
        const fs = Qs().catch((Qs => {
          console.warn(`${gs} could not send the report to ${ss}`, Qs)
        })).finally((() => {
          xQ.delete(fs)
        }));
        xQ.add(fs)
      } catch (fs) {
        console.warn(`${gs} could not send the report to ${ss}`, fs)
      }
    }
    async function bQ(ss) {
      let Qs;
      (0, as.h)();
      const fs = new Promise((fs => {
        Qs = setTimeout(fs, ss)
      }));
      await Promise.race([WQ(), fs]), clearTimeout(Qs)
    }
    async function WQ() {
      if (await Promise.allSettled([...xQ]), tQ) try {
        const {
          flushClientAnalyticsEvents: ss
        } = await Promise.resolve().then((() => fs(1650)));
        await ss()
      } catch (ss) {
        console.warn(`${gs} could not send the counts`, ss)
      }
    }
    async function XQ() {
      for (; xQ.size > 0;) await Promise.allSettled([...xQ])
    }

    function RQ() {
      rQ.clear(), uQ = 0, tQ = !1, BQ = 0, OQ.clear(), IQ = 0, pQ.clear(), (0, Os.u)()
    }

    function PQ(ss) {
      const Qs = "object" === typeof ss && null !== ss ? ss.type : ss;
      return "string" !== typeof Qs ? "sky not named" : `sky ${JSON.stringify(Array.from(Qs).slice(0,HQ).join(""))}`
    }

    function oQ(ss, Qs, fs, Ts) {
      IQ += Qs;
      for (const {
          code: ls,
          detail: Fs
        }
        of ss) {
        var ws, Ds, Ks;
        const ss = (0, Bs.ve)(ls),
          Qs = (0, Os.i)(ls, Fs),
          vs = Qs ? "CORE-RenderLinkPending" : `CORE-${ss}`,
          Us = (0, Os.c)(ls, Fs),
          Hs = null === Ts || void 0 === Ts ? void 0 : Ts(ls, Fs),
          as = void 0 !== (null === Us || void 0 === Us ? void 0 : Us.gpuDetails),
          Ms = as ? null === (ws = (0, Ns.w)()) || void 0 === ws ? void 0 : ws.renderer : void 0,
          ys = as ? ` ${(0,Os.l)()}` : "",
          es = Array.from([Ms && `gpu ${(0,As.c)(Ms)}`, Hs].filter(Boolean).join("; ")).slice(0, UQ).join(""),
          ns = `core error ${ss}${null!==(Ds=null===Us||void 0===Us?void 0:Us.words)&&void 0!==Ds?Ds:""}${ys}${es?`: ${es}`:""}`,
          cs = {
            errorCode: String(ls),
            detail: String(Fs),
            droppedBefore: String(IQ),
            wasmBuild: fs.wasm,
            clientVersion: fs.client,
            ...null === Us || void 0 === Us ? void 0 : Us.gpuDetails,
            ...sf(ls, Fs)
          };
        null !== Us && (0, Os.r)(Us) ? YQ((() => {
          console.warn(`${gs} coreError ${vs}: ${ns} (not sent: the session's render warnings of its kind went)`, cs)
        })) : SQ(ls) ? YQ((() => {
          console.warn(`${gs} coreError ${vs}: ${ns} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, cs)
        })) : mQ({
          kind: Qs ? "recovered" : ff(ls, Fs),
          code: vs,
          site: bs,
          fatal: !1,
          message: ns,
          details: cs,
          instance: null !== (Ks = null === Us || void 0 === Us ? void 0 : Us.instance) && void 0 !== Ks ? Ks : Qf(ls, Fs)
        })
      }
    }

    function SQ(ss) {
      if (ss !== Bs.B.AudioUnknownSound && ss !== Bs.B.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Qs,
        lobbyName: fs
      } = (0, Ks.e)();
      return null !== Qs && (!!(0, Ts.i)(Qs) || ss === Bs.B.AudioUnknownSound && (0, ws.j)(Qs, fs))
    }

    function sf(ss, Qs) {
      if (ss !== Bs.B.RenderDeviceLost) return;
      const fs = Qs >>> Bs.J.LINKS_IN_FLIGHT_SHIFT & Bs.J.LINKS_IN_FLIGHT_MAX,
        Ts = Qs >>> Bs.J.OLDEST_LINK_SHIFT & Bs.J.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(fs),
        oldestLinkMs: String(Ts * Bs.J.OLDEST_LINK_UNIT_MS)
      }
    }

    function Qf(ss, Qs) {
      return ss === Bs.B.RenderDeviceLost && 0 !== (Qs & Bs.J.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function ff(ss, Qs) {
      return ss === Bs.B.JobsHeapGaveUp ? "meshHeap" : (0, Os.j)(ss, Qs) ? "linksReadAfterView" : (0, Os.g)(ss, Qs) ? "linkCensus" : "coreError"
    }

    function Tf(ss) {
      return (0, Vs.k)(ss instanceof Es.e ? ss.trap : ss, rs.H, rs.mb)
    }

    function wf(ss, Qs, fs) {
      return Kf(ss, Qs, fs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Df(ss, Qs, fs) {
      return Kf(ss, Qs, fs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Kf(ss, Qs, fs, Ts, ws) {
      let {
        memoryDetails: Ds = {},
        memoryStep: Ks
      } = Ts;
      const {
        code: ls,
        details: Fs,
        message: vs
      } = (0, ks.I)(ss, Qs), Us = [];
      Object.assign(Fs, (0, zs.d)(ss.error)), null !== fs && (Fs.trapKind = fs.kind, null !== fs.panic && (Fs.panic = (0, Vs.g)(fs.panic)), fs.refusedBytes > 0 && (Fs.refusedAllocation = String(fs.refusedBytes)), Us.push((0, Vs.n)(fs.kind, fs.refusedBytes))), void 0 !== Ks && Us.push(`memory=${Ks}`);
      const Hs = ss.error instanceof lf;
      return Hs && (0, ms.D)(), mQ({
        kind: "crash",
        code: ls,
        site: ss.site,
        fatal: ws,
        message: [...Us, vs].join("; "),
        details: {
          ...Fs,
          ...Ds,
          ...void 0 === Ks ? {} : {
            memoryStep: Ks
          }
        },
        error: ss.error,
        screen: Hs ? vf("graphicsLost") : void 0
      })
    }
    class lf extends Error {}

    function Ff(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== ss && (0, ms.D)(), mQ({
        kind: "unsupported",
        code: Qs,
        site: Ws,
        fatal: !0,
        message: fs,
        details: {
          ...Ts,
          cause: ss,
          status: Qs
        },
        screen: vf(ss)
      })
    }

    function vf(ss) {
      const Qs = (0, Ds.t)(ns.siteUsed),
        fs = (0, qs.p)(ss, Qs),
        Ts = "noContext" === ss || "graphicsLost" === ss ? (0, qs.l)(ss, Qs) : null;
      return {
        text: fs,
        reload: "general:tryAgain" === fs.confirm,
        stillBlocked: Ts
      }
    }

    function Uf(ss, Qs, fs) {
      return mQ({
        kind: "recovered",
        code: "reprobed" === ss ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Ws,
        fatal: !1,
        message: fs,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Qs,
          step: ss
        }
      })
    }
    const Hf = 9;

    function af(ss) {
      const Qs = "recovered" === ss.outcome ? "recovered" : "gave_up",
        fs = "load" === ss.step ? `wasm_load_${Qs}${ss.oom?"_oom":""}` : `no_context_${Qs}`;
      return "recovered" === ss.outcome ? `${fs}_t${Math.min(ss.tries,Hf)}` : "load" === ss.step ? `${fs}_${ss.stage}` : fs
    }

    function Bf(ss) {
      const {
        step: Qs,
        outcome: fs,
        tries: Ts,
        detail: ws,
        details: Ds = {}
      } = ss, Ks = "load" === ss.step ? {
        stage: ss.stage,
        ...ss.oom ? {
          oom: "true"
        } : {}
      } : {};
      return mQ({
        kind: "recovered",
        code: af(ss),
        site: Ws,
        fatal: !1,
        message: ws,
        details: {
          ...Ds,
          step: Qs,
          outcome: fs,
          tries: String(Ts),
          ...Ks
        }
      })
    }

    function Of(ss) {
      return mQ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: FQ,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ss.join(",")
        }
      })
    }
    const Af = "reload=wasm";

    function Mf(ss, Qs, fs) {
      return mQ({
        kind: "unsupported",
        code: Qs,
        site: Ws,
        fatal: !1,
        message: [Af, fs].join("; "),
        details: {
          cause: ss,
          status: Qs,
          fallback: "wasmReload"
        }
      })
    }

    function yf() {
      const {
        code: ss,
        message: Qs
      } = is.b;
      return mQ({
        kind: "unstreamedLoad",
        code: ss,
        site: Ws,
        fatal: !1,
        message: Qs
      })
    }
    class ef extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function nf(ss) {
      return ss instanceof Ls.j ? 0 === ss.code ? "JOIN-matchmake" : `JOIN-${ss.code}` : ss instanceof Ls.d ? 0 === ss.code ? `JOIN-${ss.stage}` : `JOIN-${ss.stage}-${ss.code}` : ss instanceof Zs.d ? "JOIN-gameCode" : ss instanceof ef ? "JOIN-turnstilePage" : ss instanceof Ls.r ? "JOIN-trafficCheck" : ss instanceof Gs.g ? "JOIN-timeout" : "JOIN-network"
    }

    function Nf(ss, Qs) {
      const fs = (0, zs.j)(ss),
        Ts = {
          wasmBuild: Qs.wasm,
          clientVersion: Qs.client
        },
        ws = ss instanceof ef ? {
          text: (0, qs.n)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Ds = (0, ds.g)(ss),
        Ks = "expected" !== Ds;
      return mQ({
        kind: "join",
        code: nf(ss),
        site: Xs,
        fatal: !0,
        message: fs,
        details: Ts,
        error: ss,
        screen: ws,
        toTransport: Ks,
        instance: Ds
      })
    }

    function Gf(ss, Qs, fs) {
      var Ts;
      const ws = (0, ds.g)(ss),
        Ds = {
          cause: (ss instanceof Ls.d || ss instanceof Ls.j) && null !== (Ts = ss.serverText) && void 0 !== Ts ? Ts : "",
          sinceJoinStart: (0, cs.e)(fs.sinceJoinStartMs),
          game: fs.game,
          ...(0, cs.l)(),
          wasmBuild: Qs.wasm,
          clientVersion: Qs.client
        };
      return mQ({
        kind: "pageJoin",
        code: nf(ss),
        site: Xs,
        fatal: !1,
        message: (0, zs.j)(ss),
        details: Ds,
        error: ss,
        toTransport: "unrecognised" === ws,
        instance: ws
      })
    }
    const jf = {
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

    function Cf(ss, Qs) {
      let {
        unused: fs,
        answered: Ts,
        lq: ws
      } = ss;
      const {
        code: Ds,
        message: Ks
      } = jf[fs], ls = {
        unused: fs,
        answered: String(Ts),
        lq: String(ws),
        wasmBuild: Qs.wasm,
        clientVersion: Qs.client
      };
      return mQ({
        kind: "seat",
        code: Ds,
        site: Xs,
        fatal: !1,
        message: Ks,
        details: ls
      })
    }

    function kf(ss, Qs, fs) {
      var Ts;
      let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Ts = ss.name) && void 0 !== Ts ? Ts : String(ss.code);
      const Ds = {
          closeCode: String(ss.code),
          recognised: String(null !== ss.name),
          closeReason: fs.closeReason,
          sinceJoined: (0, cs.e)(fs.sinceJoinedMs),
          game: fs.game,
          ...(0, cs.l)(),
          wasmBuild: Qs.wasm,
          clientVersion: Qs.client
        },
        Ks = null === ss.name && !(0, cs.g)(ss.code);
      return mQ({
        kind: "disconnect",
        code: ws,
        site: Rs,
        fatal: !1,
        message: "Left room",
        details: Ds,
        toTransport: Ks
      })
    }

    function hf(ss, Qs) {
      const fs = {
        ...(0, Ms.q)(ss),
        wasmBuild: Qs.wasm,
        clientVersion: Qs.client
      };
      return mQ({
        kind: "disconnect",
        code: `reconnect-${ss.reason}`,
        site: Xs,
        fatal: !1,
        message: "Reconnect failed",
        details: fs
      })
    }

    function Zf(ss) {
      return ss.error instanceof us.e ? `MODEL-${ss.error.status}` : ss.error instanceof Is.i ? "MODEL-ring" : "MODEL-network"
    }

    function Lf(ss, Qs) {
      const fs = Zf(ss),
        Ts = `model file ${ss.file} ${ss.startup?"(startup) ":""}could not load`,
        ws = {
          file: String(ss.file),
          url: ss.url,
          wasmBuild: Qs.wasm,
          clientVersion: Qs.client
        };
      return mQ({
        kind: ss.startup ? "model" : "modelLate",
        code: fs,
        site: Ps,
        fatal: ss.startup,
        message: Ts,
        details: ws,
        error: ss.error
      })
    }

    function df(ss, Qs) {
      const fs = {
        wasmBuild: Qs.wasm,
        clientVersion: Qs.client
      };
      return mQ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: os,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: fs,
        error: ss
      })
    }

    function tf(ss, Qs, fs) {
      const Ts = {
        delayMs: String(Qs),
        wasmBuild: fs.wasm,
        clientVersion: fs.client
      };
      ss instanceof us.e && (Ts.status = String(ss.status));
      return mQ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: os,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Ts,
        error: ss
      })
    }

    function Jf(ss, Qs) {
      const fs = {
        wasmBuild: Qs.wasm,
        clientVersion: Qs.client
      };
      return mQ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: ks.D,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: fs,
        error: ss
      })
    }

    function rf(ss, Qs) {
      const fs = {
        wasmBuild: Qs.wasm,
        clientVersion: Qs.client
      };
      return mQ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: wQ,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: fs,
        error: ss
      })
    }

    function uf(ss, Qs, fs, Ts) {
      const ws = {
        wasmBuild: Ts.wasm,
        clientVersion: Ts.client
      };
      return mQ({
        kind: "texturePackKeptOut",
        code: (0, Hs.d)("wasm", ss, Qs),
        site: DQ,
        fatal: !1,
        message: Qs.detail,
        details: ws,
        error: fs
      })
    }

    function If(ss, Qs) {
      const {
        frames: fs,
        acks: Ts,
        mask: ws,
        outcome: Ds
      } = ss, Ks = {
        frames: String(fs),
        acks: String(Ts),
        mask: String(ws),
        outcome: null !== Ds && void 0 !== Ds ? Ds : "resynced",
        wasmBuild: Qs.wasm,
        clientVersion: Qs.client
      };
      return mQ({
        kind: "recovered",
        code: "rejoined" === Ds ? "CORE-eventOverflowRejoin" : "failed" === Ds ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: fQ,
        fatal: !1,
        message: `the event buffer refused records in ${fs} frames`,
        details: Ks
      })
    }

    function pf(ss, Qs, fs) {
      return mQ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker was lost`,
        details: {
          reason: Qs,
          wasmBuild: fs.wasm,
          clientVersion: fs.client
        }
      })
    }

    function xf(ss, Qs, fs, Ts) {
      const ws = {
          reason: ss,
          pageBuild: Ts.build,
          pageAgeMin: String(Math.floor(Ts.ageMs / 6e4)),
          wasmBuild: fs.wasm,
          clientVersion: fs.client
        },
        Ds = Qs ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return mQ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: ks.D,
        fatal: !1,
        message: Ds,
        details: ws
      })
    }

    function qf(ss, Qs, fs) {
      const Ts = {
        wasmBuild: fs.wasm,
        clientVersion: fs.client
      };
      return mQ({
        kind: "recovered",
        code: ss,
        site: ks.p,
        fatal: !1,
        message: Qs,
        details: Ts
      })
    }

    function mf(ss, Qs) {
      const fs = {
        lastReason: ss,
        wasmBuild: Qs.wasm,
        clientVersion: Qs.client
      };
      return mQ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: ks.D,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: fs
      })
    }

    function Vf(ss, Qs, fs) {
      return mQ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: ks.m,
        fatal: !1,
        message: `${(0,ts.x)(ss)}: the session shed load`,
        details: {
          cause: ss,
          ...Qs,
          wasmBuild: fs.wasm,
          clientVersion: fs.client
        }
      })
    }

    function Ef(ss, Qs, fs, Ts) {
      var ws, Ds;
      return {
        game: ss,
        cause: Qs,
        census: null === fs ? "none" : JSON.stringify(fs),
        gpu: null !== (ws = null === (Ds = (0, Ns.w)()) || void 0 === Ds ? void 0 : Ds.renderer) && void 0 !== ws ? ws : "",
        browser: (0, Os.l)(),
        wasmBuild: Ts.wasm,
        clientVersion: Ts.client
      }
    }

    function zf(ss, Qs, fs, Ts) {
      const ws = (0, Os.p)(),
        Ds = {
          ...Ef(ss, Qs, fs, Ts),
          renderWarned: String(ws)
        },
        Ks = `first view drew no whole terrain in ${ps.i/1e3} s, ${Qs}${ws?", render warned":""}`;
      return mQ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: KQ,
        fatal: !1,
        message: Ks,
        details: Ds
      })
    }

    function Yf(ss, Qs, fs, Ts, ws) {
      const Ds = {
          ...Ef(ss, fs.cause, Ts, ws),
          waitedMs: String(Math.round(Qs.waitedMs)),
          visibleMs: String(Math.round(Qs.visibleMs)),
          drawnMs: String(Math.round(Qs.drawnMs)),
          frames: String(Qs.frames),
          renderPending: String(fs.renderPending),
          viewWait: null === fs.wait ? "none" : fs.wait.slice(0, 6).join(",")
        },
        Ks = (0, hs.l)(Qs, fs);
      return mQ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: KQ,
        fatal: !1,
        message: Ks,
        details: Ds
      })
    }

    function gf(ss, Qs, fs, Ts, ws) {
      const Ds = (0, ys.g)(),
        Ks = (0, ys.d)(ss, Qs, fs, Ts, Ds),
        ls = {
          gpuModel: Ds,
          wasmBuild: ws.wasm,
          clientVersion: ws.client
        };
      return mQ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: lQ,
        fatal: !1,
        message: Ks,
        details: ls
      })
    }

    function bf(ss, Qs, fs) {
      return mQ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker did not start`,
        details: {
          waitedMs: String(Math.round(Qs)),
          wasmBuild: fs.wasm,
          clientVersion: fs.client
        }
      })
    }

    function Wf(ss, Qs, fs) {
      return mQ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ss,
        fatal: !1,
        message: `the replay's ${ss} failed`,
        details: {
          wasmBuild: fs.wasm,
          clientVersion: fs.client
        },
        error: Qs
      })
    }

    function Xf(ss, Qs) {
      const fs = {
          wasmBuild: Qs.wasm,
          clientVersion: Qs.client
        },
        Ts = ss instanceof Error ? ss.message : String(ss);
      return mQ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: vQ,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: fs,
        instance: Ts,
        error: ss
      })
    }
    const Rf = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Pf(ss) {
      if (0 === ss) return "none";
      const Qs = [60, 600, 3600].find((Qs => ss < Qs));
      return void 0 === Qs ? "ge3600" : `lt${Qs}`
    }

    function of(ss, Qs) {
      return null === ss ? "unbound" : (0, es.j)(Qs - ss)
    }

    function Sf(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (ss & Bs.J.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ss & Bs.J.LINKS_RUNNING) ? "links running" : "", `frames ${(0,As.c)(Pf(ss&Bs.J.FRAMES))}`, `up ${(0,As.c)(of(Qs,fs))}`].filter(Boolean).join(", ")
    }

    function sT(ss, Qs, fs) {
      const Ts = "lost" === Qs && void 0 !== fs ? ` (${fs})` : "";
      return `the ${ss} ${Rf[Qs]}${Ts}`
    }
    const QT = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function fT(ss, Qs, fs, Ts) {
      var ws;
      let {
        restoreLost: Ds = !1,
        adapterRemembered: Ks = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, ls = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Fs = null === fs || void 0 === fs ? void 0 : fs.message,
        vs = "pipeline_failed" === Qs ? Qs : fs instanceof Cs.h ? "timeout" : (0, es.q)("frames_refused" === Qs, "string" === typeof Fs ? Fs : ""),
        Us = null === Ts.boundAtMs ? "unbound" : `up${(0,es.g)(ls-Ts.boundAtMs)}`,
        Hs = null === Ts.adapter ? "no adapter" : (0, es.n)(Ts.adapter),
        as = `${!0===Ts.indirectHangs?" ih":""}${!0===Ts.restoresSkipped?" nr":""}${Ds?" rl":""}${Ks?" ar":""}`,
        Bs = `${vs} ${(0,Cs.i)()?"hidden":"visible"} ${Us}${as} ${Hs}`;
      if ("webgpu" !== ss || "lost" !== Qs && "frames_refused" !== Qs) return {
        detail: Bs,
        count: void 0
      };
      return {
        detail: Bs,
        count: {
          errorKind: "render_lost",
          error: new Error(Bs),
          code: (0, es.C)(vs, null !== (ws = Ts.boundAtMs) && void 0 !== ws ? ws : ls, ls).code,
          fields: {
            renderBackend: Ys.c.webgpu
          }
        }
      }
    }

    function TT(ss, Qs, fs) {
      const {
        count: Ts
      } = fT("webgpu", ss, Qs, fs);
      void 0 !== Ts && EQ(Ts)
    }
    const wT = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function DT(ss) {
      var Qs;
      return null !== (Qs = ss instanceof Error ? ss.reason : void 0) && void 0 !== Qs ? Qs : ""
    }

    function KT(ss, Qs, Ts) {
      var ws, Ds, Ks, ls, Fs;
      let {
        from: Us,
        cause: Hs = "lost",
        restoreLost: as = !1,
        adapterRemembered: Bs = !1,
        error: Ms,
        context: ys = QT,
        session: Ns = wT
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Gs,
        count: Cs
      } = fT(ss, Hs, Ms, ys, {
        restoreLost: as,
        adapterRemembered: Bs
      }, cs), ks = {
        reloadFrom: null !== Us && void 0 !== Us ? Us : "",
        losses: String(Qs),
        cause: Hs,
        detail: Gs,
        vendor: null !== (ws = null === (Ds = ys.adapter) || void 0 === Ds ? void 0 : Ds.vendor) && void 0 !== ws ? ws : "",
        architecture: null !== (Ks = null === (ls = ys.adapter) || void 0 === ls ? void 0 : ls.architecture) && void 0 !== Ks ? Ks : "",
        indirectHangs: String(ys.indirectHangs),
        restoresSkipped: String(ys.restoresSkipped),
        restoreLost: String(as),
        adapterRemembered: String(Bs),
        lossReason: DT(Ms),
        samples: String(Ns.samples),
        sunShadows: String(Ns.sunShadows),
        renderDistance: String(Ns.renderDistance),
        gpuFamily: null !== (Fs = (0, vs.b)()) && void 0 !== Fs ? Fs : "",
        browser: (0, Os.l)(),
        siteUsed: ns.siteUsed,
        wasmBuild: Ts.wasm,
        clientVersion: Ts.client
      }, hs = "webgpu" !== ss && void 0 !== Us ? function(ss, Qs, fs, Ts) {
        return `: ${ss}, ${Qs?"restore lost":"not restored"}, up ${(0,As.c)(of(fs,Ts))}`
      }(Us, as, ys.boundAtMs, cs) : "", Zs = `${sT(ss,Hs)}${hs}`, Ls = mQ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: sQ,
        fatal: !1,
        message: Zs,
        details: ks,
        error: Ms,
        countAs: Cs
      });
      return gQ("ga", (async () => {
        const {
          logError: Qs
        } = await Promise.resolve().then((() => fs(4183))), Ts = `${es.e["webgpu"===ss?"WebGPU":"WebGL2"]}\n Error: ${Gs}`;
        Qs("warning", Ts), Qs("error", Ts)
      })), Ls
    }

    function lT(ss, Qs) {
      var fs, Ts;
      const ws = null === ss.name ? "TEXTURE-sources" : null === ss.url ? "TEXTURE-nourl" : ss.error instanceof xs.b ? `TEXTURE-${ss.error.status}` : "TEXTURE-network",
        Ds = null === ss.name ? "terrain textures could not load" : `terrain texture ${ss.name} could not load`,
        Ks = {
          texture: null !== (fs = ss.name) && void 0 !== fs ? fs : "",
          url: null !== (Ts = ss.url) && void 0 !== Ts ? Ts : "",
          wasmBuild: Qs.wasm,
          clientVersion: Qs.client
        };
      return mQ({
        kind: "terrainTexture",
        code: ws,
        site: ks.C,
        fatal: !1,
        message: Ds,
        details: Ks,
        error: ss.error
      })
    }
    const FT = {
      previewAnimations: {
        site: QQ,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: TQ,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function vT(ss, Qs, fs, Ts) {
      const {
        site: ws,
        prefix: Ds,
        name: Ks
      } = FT[ss], {
        stage: ls,
        error: Fs
      } = fs;
      return mQ({
        kind: ss,
        code: "decode" === ls ? null === Fs ? `${Ds}-decode` : `${Ds}-trap` : Fs instanceof us.e ? `${Ds}-${Fs.status}` : `${Ds}-network`,
        site: ws,
        fatal: !1,
        message: "decode" === ls ? `${Ks} did not decode` : `${Ks} could not load`,
        details: {
          url: Qs,
          wasmBuild: Ts.wasm,
          clientVersion: Ts.client
        },
        error: Fs
      })
    }
    const UT = "staleBuild";

    function HT(ss, Qs, fs) {
      const Ts = {
          failedSite: ss.site,
          url: ss.url,
          from: ss.from,
          sameBuild: String(ss.from === Qs),
          reloadMs: String(Math.max(0, Date.now() - ss.at)),
          wasmBuild: fs.wasm,
          clientVersion: fs.client
        },
        ws = `reloaded into a newer build after ${ss.site} failed to load: ${ss.error}`;
      return mQ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: UT,
        fatal: !1,
        message: ws,
        details: Ts
      })
    }
  },
  38262: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => ws,
      j: () => Ks,
      k: () => Fs
    });
    var Ts = fs(5932);
    const ws = 3e4,
      Ds = 900;

    function Ks(ss, Qs) {
      const fs = null === ss ? 0 : Qs - ss;
      return fs <= Ds ? fs : 0
    }
    class ls {
      constructor(ss) {
        this.KH = ss, this.waitedMs = 0, this.lastMs = null
      }
      frame(ss, Qs) {
        return !!Qs || (this.waitedMs += Ks(this.lastMs, ss), this.lastMs = ss, !(this.waitedMs < ws) && (this.KH(), !0))
      }
    }

    function Fs(ss, Qs) {
      return 0 === (ss & Ts.cb.ChunkRequested) ? "no_chunk_request" : 0 === (ss & Ts.cb.ChunkStored) ? "chunk_not_stored" : 0 === (ss & Ts.cb.MeshLanded) ? "not_meshed" : null === Qs ? "no_frame_drawn" : 0 === Qs.terrainParts ? "no_terrain_parts" : Qs.terrainCompiling > 0 ? "terrain_compiling" : Qs.terrainOpaque + Qs.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  38256: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs,
      i: () => Ks,
      l: () => Us
    });
    var Ts = fs(179),
      ws = fs(38262);
    const Ds = ["view", "startup", "skipped"];

    function Ks(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      return 0 === ss.clientWidth || 0 === ss.clientHeight || 0 === Qs.width || 0 === Qs.height
    }

    function ls(ss) {
      if (null === ss) return "none";
      const [Qs, fs, Ts, ws] = ss, Ds = [
        ["link", Qs],
        ["terrain", fs],
        ["Vl", Ts],
        ["other", ws]
      ];
      let Ks = "none",
        ls = 0;
      for (const [Fs, vs] of Ds) vs > ls && (Ks = Fs, ls = vs);
      return Ks
    }
    class Fs {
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
      playerChunk(ss, Qs) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ss, Qs || this.pageShown(ss))
      }
      pageShown(ss) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ss, this.gap.restart(ss))
      }
      animationFrame(ss, Qs, fs) {
        !this.open || null === this.visibleFromMs || ss <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Qs ? this.gap.paced() : "skipped" === Qs ? this.undrawn.skipped++ : "none" === Qs && this.undrawn[fs ? "startup" : "view"]++)
      }
      frame(ss) {
        this.open && (this.drawnMs += (0, ws.j)(this.lastFrameMs, ss), this.lastFrameMs = ss, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ss, Qs) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const fs = null === this.visibleFromMs ? null : this.gap.words(!1, Qs);
        return this.gap.stop(), {
          end: ss,
          waitedMs: Math.max(Qs - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Qs - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: fs
        }
      }
    }

    function vs(ss) {
      return ss < 5e3 ? "brief" : ss < 15e3 ? "short" : ss < 6e4 ? "long" : "very_long"
    }

    function Us(ss, Qs) {
      var fs, ws;
      const Ks = [...null === ss.page ? [] : ss.page.split(" "), ...Ds.filter((Qs => ss.undrawn[Qs] > 0)).map((ss => `undrawn:${ss}`)), ...Qs.canvasEmpty ? ["canvas:empty"] : []],
        Fs = [
          ["", `first view unshown, ${Qs.cause}, ended ${ss.end}`],
          [", ", 0 === ss.visibleMs ? "visible none" : `visible ${vs(ss.visibleMs)}`],
          [", ", 0 === ss.frames ? "no frames" : `drew ${vs(ss.drawnMs)}`], ...Ks.map(((ss, Qs) => [0 === Qs ? ", " : " ", ss])), [", ", `waited ${vs(ss.waitedMs)}`],
          [", ", Qs.bound ? "bound" : "unbound"], ...Qs.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", Qs.startupLoaded ? "startup in" : "startup out"],
          [", ", Qs.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${ls(Qs.wait)}${(null!==(fs=null===(ws=Qs.wait)||void 0===ws?void 0:ws[4])&&void 0!==fs?fs:0)>0?" gapped":""}`]
        ];
      let Us = "";
      for (const [Ds, ls] of Fs) {
        const ss = Us + Ds + ls;
        if (ss.length > Ts.gb) break;
        Us = ss
      }
      return Us
    }
  },
  38266: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      e: () => ys,
      i: () => As,
      l: () => Ms,
      m: () => as,
      o: () => Bs,
      s: () => Us,
      u: () => Hs,
      x: () => Os
    });
    class Ts extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let ws = null,
      Ds = null,
      Ks = null;
    const ls = [];
    let Fs = null;

    function vs(ss, Qs) {
      try {
        ss(Qs)
      } catch (fs) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", fs)
      }
    }

    function Us() {
      return Fs
    }

    function Hs(ss) {
      ls.push(ss), null !== Fs && vs(ss, Fs)
    }

    function as(ss) {
      return ws ??= Promise.all([fs.e(86), fs.e(114), fs.e(89), fs.e(173), fs.e(92), fs.e(227), fs.e(261), fs.e(113), fs.e(246), fs.e(137), fs.e(251), fs.e(313), fs.e(250), fs.e(226), fs.e(51), fs.e(184), fs.e(216), fs.e(217), fs.e(287), fs.e(138), fs.e(104), fs.e(70)]).then((() => fs(44087))).then((Qs => {
        Qs.loadAudio(ss), Fs = Qs;
        for (const ss of ls) vs(ss, Qs);
        return Qs
      })).catch((ss => {
        throw ws = null, ss
      })), ws
    }
    async function Bs(ss, Qs) {
      try {
        const fs = await as(ss);
        await fs.loadClientGame(Qs)
      } catch (fs) {
        throw new Ts(fs)
      }
    }

    function Os(ss, Qs) {
      Ds = {
        running: ss,
        shell: Qs
      }
    }

    function As() {
      return Ks
    }
    async function Ms(ss) {
      const Qs = Ds;
      if ((null === Qs || void 0 === Qs ? void 0 : Qs.running) !== ss) throw new Error("the core's session has ended");
      const fs = await as(Qs.shell.audio).catch((ss => {
        throw new Ts(ss)
      }));
      if (null !== Ks) return Ks;
      if (Ds !== Qs || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ks = fs.startGameHost(ss, Qs.shell), null === Ks) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ks
    }

    function ys() {
      null !== Ks && (null !== Fs ? Fs.endGameHost(Ks) : Ks.closeGame()), Ks = null, Ds = null
    }
  },
  38137: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    const Ts = {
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
  38270: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      e: () => Ds,
      h: () => Ks,
      i: () => ws,
      j: () => Bs,
      k: () => Us,
      m: () => Fs,
      o: () => as,
      r: () => Hs,
      u: () => ls
    });
    var Ts = fs(2002);
    const ws = new Uint8Array([12]),
      Ds = 2e3,
      Ks = 257;

    function ls(ss) {
      const Qs = new Uint8Array(4);
      return new DataView(Qs.buffer).setUint32(0, ss, !0), Qs
    }
    class Fs extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class vs extends Error {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ss), this.stage = Qs, this.code = fs, this.serverText = Ts, this.socketOpened = ws, this.name = "JoinError"
      }
    }
    class Us extends Error {
      constructor(ss) {
        super(ss), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Hs extends Error {
      constructor(ss) {
        super((0, Ts.f)(ss), {
          cause: ss
        }), this.name = "TrafficCheckError"
      }
    }
    class as extends Error {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ss, {
          cause: fs
        }), this.networkLost = Qs, this.httpStatus = Ts, this.name = "SeatRequestError"
      }
    }
    class Bs extends Error {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.code = Qs, this.serverText = fs, this.name = "MatchmakeError"
      }
    }
  },
  38276: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Bs,
      g: () => as,
      i: () => Os
    });
    var Ts = fs(3847),
      ws = fs(2528),
      Ds = fs(38279),
      Ks = fs(38223),
      ls = fs(38287),
      Fs = fs(38270),
      vs = fs(38294);
    const Us = "seat reservation expired.",
      Hs = "early_leave";

    function as(ss) {
      if (ss instanceof Ks.g) return "expected";
      if (ss instanceof Fs.o) return ss.networkLost ? "expected" : "unrecognised";
      if (ss instanceof Fs.d) {
        if ("closed" === ss.stage && (0 === ss.code || (0, ws.g)(ss.code))) return "expected";
        if ("roomError" === ss.stage && (ss.serverText === Us || ss.serverText === Hs)) return "expected"
      }
      return ss instanceof Fs.d || ss instanceof Fs.j ? null === (0, ls.e)(ss.code).name ? "unrecognised" : "known" : (0, Ts.i)(ss) ? "expected" : ss instanceof Fs.r || ss instanceof vs.d ? "known" : "unrecognised"
    }

    function Bs(ss) {
      return ss instanceof Ks.g ? "timedOut" : "expected" !== as(ss) || (0, Ts.i)(ss) || ss instanceof Fs.d && 1001 === ss.code ? void 0 : "failed"
    }

    function Os(ss) {
      return ss instanceof Fs.d && "attach" !== ss.stage ? (0, Ds.d)(ss, "closed" !== ss.stage || ss.socketOpened ? "socket" : "socket_unopened") : ss instanceof Fs.o ? {
        at: "seat_lost",
        code: ss.httpStatus
      } : ss instanceof Fs.j || ss instanceof Ks.g ? (0, Ds.d)(ss, ss instanceof Ks.g ? ss.leg : "seat") : void 0
    }
  },
  38303: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      g: () => vs,
      h: () => Bs,
      i: () => Hs
    });
    var Ts = fs(2457),
      ws = fs(5926),
      Ds = fs(38307),
      Ks = fs(38312),
      ls = fs(37912);
    const Fs = 395,
      vs = 2147483648,
      Us = new Uint8Array(0);
    class Hs extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class as extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Bs {
      constructor(ss, Qs, fs) {
        var Ts, ws, Ks, ls;
        let Fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ss, this.build = Qs, this.onFailure = fs, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.QH = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (Ts = Fs.fetchFile) && void 0 !== Ts ? Ts : ss => (0, Ds.g)(ss), this.onWritten = null !== (ws = Fs.onWritten) && void 0 !== ws ? ws : null, this.onTaken = null !== (Ks = Fs.onTaken) && void 0 !== Ks ? Ks : null, this.onPackFileFailed = null !== (ls = Fs.onPackFileFailed) && void 0 !== ls ? ls : null, this.startupLeft = new Set(ss.startup);
        for (const Ds of ss.startup) this.request(Ds)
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
        const Qs = this.pending.get(ss);
        if (!0 === (null === Qs || void 0 === Qs ? void 0 : Qs.ask)) return;
        const fs = this.AH(ss, !0);
        fs.recheck = void 0 !== Qs;
        const Ts = this.drawn.get(ss);
        if (void 0 !== Ts) return fs.Vl = !0, fs.recheck = !0, void this.fetch(ss, fs, Ts);
        this.fetchWanted(ss, fs)
      }
      async refresh() {
        const ss = ++this.refreshes,
          Qs = new Set;
        for (const Ks of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ss of Ks) 0 === (ss & Ds.f) && Qs.add(ss);
        const fs = [...Qs];
        let Ts;
        try {
          Ts = await Promise.all(fs.map((ss => this.wanted(ss))))
        } catch {
          return null
        }
        if (ss !== this.refreshes) return null;
        const ws = {
          resent: 0,
          refetched: 0,
          delivered: fs.filter((ss => this.drawn.has(ss))).length
        };
        return fs.forEach(((ss, Qs) => {
          const {
            url: fs,
            inPlaceOf: Ds
          } = Ts[Qs], Ks = this.pending.get(ss);
          if (void 0 !== Ks) {
            if (Ks.Vl || void 0 === Ks.url) return void(Ks.recheck = !0);
            if (Ks.url === fs) return;
            ws.refetched++;
            const Qs = this.AH(ss, Ks.ask);
            return Qs.recheck = Ks.recheck, void this.fetch(ss, Qs, fs, Ds)
          }
          const ls = this.written.get(ss);
          void 0 === ls ? this.drawn.get(ss) !== (null !== fs && void 0 !== fs ? fs : void 0) && (ws.resent++, this.fetch(ss, this.AH(ss, !1), fs, Ds)) : ls.url !== (null !== fs && void 0 !== fs ? fs : "") && (ls.attempt.recheck = !0)
        })), ws
      }
      taken(ss, Qs) {
        const fs = new Set,
          Ts = new Set;
        for (const ws of Array.from(Qs)) 0 === (ws & vs) ? fs.add(ws) : Ts.add((ws & ~vs) >>> 0);
        for (const [ws, Ds] of this.written) Ds.seq > ss || (this.written.delete(ws), fs.has(Ds.seq) ? this.refusedFile(ws, Ds) : this.takenFile(ws, Ds, !Ds.empty && !Ts.has(Ds.seq)))
      }
      takenFile(ss, Qs, fs) {
        const {
          attempt: Ts
        } = Qs;
        if (fs) {
          var ws;
          this.drawn.set(ss, Qs.url), this.undrawn.delete(ss), void 0 !== Ts.inPlaceOf ? this.refusedPack.set(ss, Ts.inPlaceOf) : Ts.Vl || this.refusedPack.delete(ss), null === (ws = this.onTaken) || void 0 === ws || ws.call(this, ss, !0);
          const fs = this.pending.get(ss);
          if (!0 === (null === fs || void 0 === fs ? void 0 : fs.Vl) && fs.url !== Qs.url) {
            const fs = this.AH(ss, !0);
            fs.Vl = !0, fs.recheck = !0, this.fetch(ss, fs, Qs.url)
          }
        } else {
          var Ds;
          this.drawn.has(ss) || this.undrawn.add(ss), null === (Ds = this.onTaken) || void 0 === Ds || Ds.call(this, ss, !1)
        }
        Ts.recheck && this.resendIfChanged(ss)
      }
      refusedFile(ss, Qs) {
        var fs, Ts;
        if (null === (fs = this.onTaken) || void 0 === fs || fs.call(this, ss, !1), this.refusedPack.set(ss, Qs.url), this.pending.has(ss)) return void(null === (Ts = this.onPackFileFailed) || void 0 === Ts || Ts.call(this, ss, Os(Qs.url)));
        const ws = this.AH(ss, Qs.attempt.ask);
        ws.recheck = Qs.attempt.recheck, this.afterRefusal(ss, ws, Qs.url)
      }
      async afterRefusal(ss, Qs, fs) {
        var Ts;
        let ws;
        try {
          ws = await this.wanted(ss)
        } catch (Ds) {
          return void(this.pending.get(ss) === Qs && this.giveUp(ss, Qs, fs, Ds))
        }
        this.pending.get(ss) === Qs && (ws.inPlaceOf !== fs ? Qs.ask || (null !== (Ts = ws.url) && void 0 !== Ts ? Ts : void 0) !== this.drawn.get(ss) ? this.fetch(ss, Qs, ws.url, ws.inPlaceOf) : this.pending.delete(ss) : this.fallBack(ss, Qs, fs, Os(fs)))
      }
      AH(ss, Qs) {
        const fs = {
          url: void 0,
          ask: Qs,
          Vl: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ss, fs);
        for (let Ts = this.ready.length - 1; Ts >= 0; Ts--) this.ready[Ts].file === ss && this.ready.splice(Ts, 1);
        return fs
      }
      async wanted(ss) {
        const Qs = await this.files.url(ss);
        return null !== Qs && this.refusedPack.get(ss) === Qs ? {
          url: await this.files.shippedUrl(ss),
          inPlaceOf: Qs
        } : {
          url: Qs,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ss, Qs) {
        const fs = this.files.url(ss);
        fs instanceof Promise ? fs.then((fs => {
          this.fetchFound(ss, Qs, fs)
        }), (fs => {
          this.pending.get(ss) === Qs && this.giveUp(ss, Qs, "", fs)
        })) : this.fetchFound(ss, Qs, fs)
      }
      fetchFound(ss, Qs, fs) {
        null !== fs && this.refusedPack.get(ss) === fs ? Promise.resolve(this.files.shippedUrl(ss)).then((Ts => {
          this.fetch(ss, Qs, Ts, fs)
        }), (Ts => {
          this.pending.get(ss) === Qs && this.giveUp(ss, Qs, fs, Ts)
        })) : this.fetch(ss, Qs, fs)
      }
      fetch(ss, Qs, fs, Ts) {
        this.pending.get(ss) === Qs && (Qs.url = fs, Qs.inPlaceOf = Ts, null !== fs ? this.load(ss, Qs, fs) : this.buildFile(ss, Qs, "", Us))
      }
      load(ss, Qs, fs) {
        const Ts = this.QH.get(ss);
        (null === Ts || void 0 === Ts ? void 0 : Ts.url) !== fs ? this.fetchFile(fs).then((Ts => {
          var ws, Ds;
          this.pending.get(ss) === Qs && (this.keptTotal += Ts.byteLength - (null !== (ws = null === (Ds = this.QH.get(ss)) || void 0 === Ds ? void 0 : Ds.glb.byteLength) && void 0 !== ws ? ws : 0), this.QH.set(ss, {
            url: fs,
            glb: Ts
          }), this.buildFile(ss, Qs, fs, Ts))
        }), (Ts => {
          this.pending.get(ss) === Qs && this.fallBack(ss, Qs, fs, Ts)
        })) : this.buildFile(ss, Qs, fs, Ts.glb)
      }
      buildFile(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ks = Ts.byteLength > 0 && (0, Ds.k)(fs) ? (ss | Ds.c) >>> 0 : ss;
        this.queueRecord(ss, Qs, fs, Ts, this.build(Ks, Ts), ws)
      }
      queueRecord(ss, Qs, fs, Ts, Ds, ls) {
        Ds.then((Ds => {
          if (this.pending.get(ss) !== Qs) return;
          if (ws.p + (0, ws.Ne)(Ds.byteLength) > ws.Uc) return void this.ringRefused(ss, Qs, fs, new Hs(`${As(fs)}'s record is ${Ds.byteLength-Ks.d} bytes, past the cmd ring's ${ws.Uc}`), ls);
          const Fs = {
            file: ss,
            url: fs,
            payload: Ds,
            glb: Ts,
            attempt: Qs
          };
          ls ? this.ready.unshift(Fs) : this.ready.push(Fs)
        }))
      }
      async fallBack(ss, Qs, fs, Ts) {
        var ws;
        let Ds = null,
          Ks = Ts;
        try {
          Ds = await this.files.shippedUrl(ss)
        } catch (ls) {
          Ks = ls
        }
        this.pending.get(ss) === Qs && (null !== Ds && Ds !== fs ? (null === (ws = this.onPackFileFailed) || void 0 === ws || ws.call(this, ss, Ts), Qs.ask || this.drawn.get(ss) !== Ds ? (Qs.url = Ds, Qs.inPlaceOf = fs, this.load(ss, Qs, Ds)) : this.pending.delete(ss)) : this.giveUp(ss, Qs, fs, Ks))
      }
      ringRefused(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Ds.k)(fs) ? this.fallBack(ss, Qs, fs, Ts): this.giveUp(ss, Qs, fs, Ts, ws)
      }
      giveUp(ss, Qs, fs, ws) {
        let Ds = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ss,
          url: As(fs),
          error: ws,
          startup: this.startupLeft.has(ss)
        }), Qs.ask || !this.drawn.has(ss) ? (0, Ts.X)(ws) ? this.queueRecord(ss, Qs, fs, Us, Promise.resolve((0, Ks.g)(ss, (0, ls.j)(ws))), Ds) : this.buildFile(ss, Qs, fs, Us, Ds) : this.pending.delete(ss)
      }
      async resendIfChanged(ss) {
        var Qs;
        if (0 !== (ss & Ds.f)) return;
        let fs;
        try {
          fs = await this.wanted(ss)
        } catch {
          return
        }(null !== (Qs = fs.url) && void 0 !== Qs ? Qs : void 0) === this.drawn.get(ss) || this.pending.has(ss) || this.written.has(ss) || this.fetch(ss, this.AH(ss, !1), fs.url, fs.inPlaceOf)
      }
      drain(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ss) return;
        let fs = 0,
          Ts = 0;
        for (; Ts < this.ready.length && fs < 262144;) {
          const ls = this.ready[Ts];
          if (this.written.has(ls.file)) {
            Ts++;
            continue
          }
          const Us = this.nextSeq;
          new DataView(ls.payload.buffer, ls.payload.byteOffset, ls.payload.byteLength).setUint32(Ks.e, Us, !0);
          const as = ls.attempt.Vl && ls.glb.byteLength > 0 && this.drawn.get(ls.file) === ls.url;
          if (ss(Fs, as ? 1 : 0, ls.payload)) {
            if (this.nextSeq = Us >= vs - 1 ? 1 : Us + 1, this.ready.splice(Ts, 1), fs += ls.payload.byteLength, this.pending.delete(ls.file), this.startupLeft.delete(ls.file), this.written.set(ls.file, {
                seq: Us,
                url: ls.url,
                empty: 0 === ls.glb.byteLength,
                attempt: ls.attempt
              }), ls.glb.byteLength > 0) try {
              var ws;
              null === (ws = this.onWritten) || void 0 === ws || ws.call(this, ls.file, ls.glb)
            } catch (Ds) {
              console.warn("ModelFeed: reading the file's images failed", Ds)
            }
          } else {
            if (null === Qs || 0 === ls.glb.byteLength || Qs(ls.payload.byteLength)) return;
            this.ready.splice(Ts, 1);
            const ss = new Hs(`${As(ls.url)}'s record is ${ls.payload.byteLength-Ks.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(ls.file, ls.attempt, ls.url, ss, !0)
          }
        }
      }
    }

    function Os(ss) {
      return new as(`presentation refused ${As(ss)}`)
    }

    function As(ss) {
      return ss.startsWith("data:") ? `${ss.slice(0,Math.min(Math.max(ss.indexOf(","),5),64))},...` : ss
    }
  },
  38307: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => Ds,
      g: () => Us,
      k: () => ls,
      o: () => vs,
      p: () => Fs
    });
    var Ts = fs(2457),
      ws = fs(4663);
    const Ds = 2147483648,
      Ks = 1073741824;

    function ls(ss) {
      return ss.startsWith("data:")
    }

    function Fs(ss) {
      let {
        onTableFailed: Qs,
        packUrl: fs
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ts = vs();
      Ts.catch((ss => {
        null === Qs || void 0 === Qs || Qs(ss)
      }));
      const ws = async Qs => (await Ts).fileUrl((Qs & ~Ds) >>> 0, ss);
      return {
        startup: [],
        url: async ss => {
          if (fs && 0 === (ss & Ds)) {
            const Qs = await Ts,
              ws = Qs.filePackName(ss),
              Ds = null === ws || "lifeform" === Qs.fileSource(ss) ? null : fs(ws);
            if (null !== Ds) return Ds
          }
          return ws(ss)
        },
        shippedUrl: ws
      }
    }

    function vs() {
      return fs.e(51).then((() => fs(44096)))
    }
    async function Us(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ss.startsWith("data:") ? (0, ws.e)(ss.slice(ss.indexOf(",") + 1), Qs) : (0, Ts.J)(ss, {
        spare: Qs
      })
    }
  },
  38312: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs,
      e: () => vs,
      f: () => Os,
      g: () => as,
      i: () => Hs,
      l: () => Bs
    });
    const Ts = 826427981,
      ws = 1,
      Ds = 2,
      Ks = 44,
      ls = 58,
      Fs = 8,
      vs = 4;

    function Us(ss, Qs, fs) {
      const ws = (new TextEncoder).encode(fs),
        Ds = Fs + 4 * (Qs.length + 2),
        Ks = new Uint8Array(Ds + (ws.byteLength + 3 & -4)),
        ls = new DataView(Ks.buffer);
      return ls.setUint32(0, ss, !0), ls.setUint32(Fs, Ts, !0), Qs.forEach(((ss, Qs) => {
        ls.setUint32(Fs + 4 * (Qs + 1), ss, !0)
      })), ls.setUint32(Ds - 4, ws.byteLength, !0), Ks.set(ws, Ds), Ks
    }

    function Hs(ss, Qs) {
      return Us(ss, [Ds], Qs)
    }

    function as(ss, Qs) {
      return Us(ss, [ws, ls], Qs)
    }

    function Bs(ss, Qs) {
      return Us(ss, [ws, Ks], Qs)
    }

    function Os(ss) {
      const Qs = Fs;
      if (ss.byteLength < Qs + 12) return !1;
      const fs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      return fs.getUint32(Qs, !0) === Ts && fs.getUint32(Qs + 4, !0) === ws && fs.getUint32(Qs + 8, !0) === Ks
    }
  },
  38139: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      f: () => Us,
      j: () => Ks,
      l: () => Fs
    });
    var Ts = fs(37912);
    class ws extends Error {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ss}: the module trapped${fs?" in an earlier call":""}: ${String(Qs)}`, {
          cause: Qs
        }), this.site = ss, this.trap = Qs, this.earlier = fs, this.name = "ModuleTrapError", Qs instanceof Error && void 0 !== Qs.stack && (this.stack = `${this.name}: ${this.message}\n${Qs.stack}`)
      }
    }
    const Ds = new WeakMap;

    function Ks(ss) {
      return Ds.has(ss)
    }

    function ls(ss, Qs) {
      Ds.has(ss) || Ds.set(ss, Qs)
    }

    function Fs(ss, Qs) {
      return !!(0, Ts.h)(Qs) && (ls(ss, Qs), !0)
    }
    const vs = [
      ["error", ss => ss.error],
      ["unhandledrejection", ss => ss.reason]
    ];

    function Us(ss, Qs, fs) {
      let Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Ds.has(ss) ? Promise.reject(new ws(Qs, Ds.get(ss), !0)) : new Promise(((Ds, Fs) => {
        const Us = fs => {
            ls(ss, fs), Bs(), Fs(new ws(Qs, fs))
          },
          Hs = ss => {
            ss instanceof WebAssembly.RuntimeError ? Us(ss) : (Bs(), Fs(ss))
          },
          as = vs.map((ss => {
            let [Qs, fs] = ss;
            return [Qs, ss => {
              const Qs = fs(ss);
              (0, Ts.h)(Qs) && Us(Qs)
            }]
          })),
          Bs = () => {
            for (const [ss, Qs] of as) null === Ks || void 0 === Ks || Ks.removeEventListener(ss, Qs)
          };
        for (const [ss, Qs] of as) null === Ks || void 0 === Ks || Ks.addEventListener(ss, Qs);
        let Os;
        try {
          Os = fs()
        } catch (As) {
          return void Hs(As)
        }
        Os.then((ss => {
          Bs(), Ds(ss)
        }), Hs)
      }))
    }
  },
  38130: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ms,
      g: () => ps,
      j: () => Ss,
      l: () => Rs,
      o: () => Is,
      s: () => qs,
      v: () => rs,
      x: () => Es,
      y: () => Ys,
      C: () => DQ,
      G: () => wQ,
      H: () => Xs,
      K: () => is,
      O: () => bs,
      R: () => KQ,
      T: () => Ws,
      X: () => sQ,
      $: () => Ps,
      ab: () => gs,
      db: () => lQ
    });
    var Ts = fs(202),
      ws = fs(20),
      Ds = fs(5116),
      Ks = fs(125),
      ls = fs(338),
      Fs = fs(34),
      vs = fs(322),
      Us = fs(38133),
      Hs = fs(38143),
      as = fs(38164),
      Bs = fs(272),
      Os = fs(101);
    const As = 1,
      Ms = 2;

    function ys(ss) {
      return function(ss, Qs, fs, Ts) {
        if ("android" === Qs && !fs) return "flush" === Ts ? "webgl" === ss ? As : void 0 : "pause_compiles" !== Ts || "webgl" !== ss && "webgpu" !== ss ? void 0 : Ms
      }(ss, (0, Os.pageOperatingSystem)(), (0, Os.isMobileApp)(), Bs.d.android_held_frames_v1)
    }
    var es = fs(38192);
    const ns = 1,
      Ns = new Set(["intel_gen7_8", "intel_gen9"]);

    function cs(ss) {
      return function(ss, Qs, fs, Ts) {
        if ("capped" !== fs || "webgl" !== ss || "windows" !== Qs) return;
        const ws = Ts();
        return null !== ws && Ns.has(ws) ? ns : void 0
      }(ss.backend, (0, Os.pageOperatingSystem)(), Bs.d.khr_warm_links_v1, (() => (0, es.b)(ss)))
    }
    var Gs = fs(38194),
      Cs = (fs(38243), fs(38334)),
      ks = fs(38220),
      hs = fs(38152);
    const Zs = "wasmJoinBuild";
    let Ls = null,
      ds = null,
      ts = null;

    function rs(ss) {
      ts = ss
    }
    let us = !1;

    function Is() {
      us = !0
    }

    function ps() {
      return us
    }
    let xs = !1;

    function qs() {
      xs = !0
    }

    function ms() {
      return xs
    }

    function is() {
      return ts
    }
    let Vs = null;

    function Es(ss) {
      Vs = ss, (0, ls.d)(ss)
    }
    const zs = "wasmClientRenderLost";

    function Ys() {
      Fs.o.setItem(zs, !0)
    }

    function gs() {
      return !0 === Fs.o.getItem(zs)
    }

    function bs() {
      return Vs
    }

    function Ws() {
      if (null === Ls) {
        Fs.k.removeItem("wasmLastPick"), Fs.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, ls.i)(), Ls = (0, vs.o)().then((() => (0, Us.z)(Gs.i))).then((ss => (null === ss || (0, Us.m)(ss) || (ds = Cs.c[ss.backend], ws.d.followGameGpu("webgpu" === ss.backend ? ss.adapter : null), "webgpu" === ss.backend && (0, ks.d)()), ss)))
      }
      return Ls
    }

    function Xs() {
      return ds
    }

    function Rs(ss) {
      return ss ? ss.load() : Promise.resolve().then((function() {
        var ss = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ss.code = "MODULE_NOT_FOUND", ss
      })).then((ss => ss.bloxdWasmClient))
    }

    function Ps(ss) {
      Fs.k.setItem(Zs, ss)
    }

    function os(ss, Qs) {
      const fs = Fs.k.getItem(Zs);
      return null === fs ? function(ss) {
        if (void 0 !== (0, Ts.b)(ss, "webgpu") && (0, Us.v)()) return "webgpu";
        return !1 === (0, Ks.s)() ? "webgl1" : "webgl"
      }(ss) : "none" === fs ? null : "string" === typeof fs && void 0 !== (0, Ts.b)(ss, fs) ? fs : (Qs && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(fs)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Ss() {
      if (null === Gs.i) return Rs(null);
      const ss = os(Gs.i, !0);
      return null === ss ? null : Gs.i[ss]()
    }

    function sQ() {
      null === Ls && null !== Gs.i && "webgl" === os(Gs.i, !1) && (0, hs.d)()
    }
    let QQ = null,
      fQ = null,
      TQ = null;

    function wQ() {
      return QQ ??= Ws().then((async ss => {
        const Qs = null !== ss && !(0, Us.m)(ss),
          fs = {
            indirectHangs: Qs && await (0, Us.J)(ss, window.location.search),
            storagePullBreaks: Qs && (0, Us.U)(ss, window.location.search),
            splitPassBreaks: Qs && (0, Us.R)(ss, window.location.search),
            earlySky: Qs && (0, Us.I)(ss, window.location.search),
            instancedTerrain: Qs ? (0, Us.N)(ss, window.location.search) : null,
            cellLight: Qs && await (0, Ds.i)("cellLight"),
            framesAhead: (0, Us.i)(window.location.search, Qs ? ss : null),
            webGpuRestores: !Qs || (0, Us.X)(ss, (0, as.d)()),
            bufferCopiesCrash: Qs && (0, Us.G)(ss, window.location.search),
            firstVertex: Qs ? (0, Hs.f)(ss.backend, window.location.search) : void 0,
            khrWarmLinks: Qs ? cs(ss) : void 0,
            heldFrames: Qs ? ys(ss.backend) : void 0
          };
        return fQ = fs.indirectHangs, TQ = !fs.webGpuRestores, fs
      })), QQ
    }

    function DQ() {
      return fQ
    }

    function KQ() {
      return TQ
    }
    async function lQ() {
      const ss = null === Ls ? null : await Ls;
      return null !== ss && (0, Us.m)(ss) && (Ls = null, QQ = null, fQ = null, TQ = null), Ws()
    }
  },
  38143: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      f: () => Ds
    });
    var Ts = fs(257);
    const ws = "provokingVertex";

    function Ds(ss, Qs) {
      if ("webgl" !== ss) return;
      const fs = new URLSearchParams(Qs).get(ws);
      return "first" === fs || "last" !== fs && null
    }
    const Ks = new WeakSet;

    function ls(ss, Qs) {
      var fs, ws;
      let Ds = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (fs = null === (ws = globalThis.navigator) || void 0 === ws ? void 0 : ws.userAgent) && void 0 !== fs ? fs : "";
      try {
        !1 === Qs || Ks.has(ss) || (Ks.add(ss), ss.addEventListener("webglcontextrestored", (() => {
          ls(ss, Qs, Ds)
        })));
        const fs = ss.getContext("webgl2");
        if (null === fs || fs.isContextLost()) return !1;
        if (!(null !== Qs && void 0 !== Qs ? Qs : function(ss, Qs) {
            var fs, ws;
            const Ds = ss.getExtension("WEBGL_debug_renderer_info");
            if (null === Ds) return !1;
            return function(ss, Qs, fs) {
              return fs.includes("Windows") && "adreno_6" === (0, Ts.g)(ss, Qs)
            }(String(null !== (fs = ss.getParameter(Ds.UNMASKED_VENDOR_WEBGL)) && void 0 !== fs ? fs : ""), String(null !== (ws = ss.getParameter(Ds.UNMASKED_RENDERER_WEBGL)) && void 0 !== ws ? ws : ""), Qs)
          }(fs, Ds))) return !1;
        const ws = fs.getExtension("WEBGL_provoking_vertex");
        return null !== ws && (ws.provokingVertexWEBGL(ws.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Fs) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Fs), !1
      }
    }
  },
  38160: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs,
      e: () => ls,
      f: () => Us,
      h: () => Ks
    });
    var Ts = fs(349),
      ws = fs(664);
    let Ds;

    function Ks(ss) {
      var Qs;
      const fs = Ds;
      return Ds = void 0, null !== (Qs = Fs(ss)) && void 0 !== Qs ? Qs : fs
    }

    function ls(ss) {
      try {
        const Qs = Fs(ss);
        void 0 !== Qs && (Ds = Qs, (0, ws.g)((0, Ts.u)(Qs.reason, Qs.message)))
      } catch (Qs) {
        console.warn("Couldn't keep the WebGPU loss's cause", Qs)
      }
    }

    function Fs(ss) {
      var Qs;
      const fs = null === ss || void 0 === ss || null === (Qs = ss.CDs) || void 0 === Qs ? void 0 : Qs.call(ss),
        Ts = null === ss || void 0 === ss ? void 0 : ss.jDs();
      if (void 0 === Ts) return;
      const ws = new Error(Ts);
      return void 0 !== fs && (ws.reason = fs), ws
    }

    function vs(ss) {
      return ss instanceof Error ? ss : void 0
    }

    function Us(ss, Qs) {
      return "lost" !== ss && "frames_refused" !== ss ? {} : (0, Ts.u)("frames_refused" === ss ? ss : null === Qs || void 0 === Qs ? void 0 : Qs.reason, null === Qs || void 0 === Qs ? void 0 : Qs.message)
    }
  },
  38214: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ls,
      g: () => Cs,
      i: () => Gs,
      j: () => cs,
      l: () => Zs,
      p: () => us,
      r: () => rs,
      u: () => Is
    });
    var Ts = fs(5932),
      ws = fs(38220),
      Ds = fs(35546);
    const Ks = 1,
      ls = 18,
      Fs = 19,
      vs = 20,
      Us = 21,
      Hs = 22,
      as = 23,
      Bs = {
        [Ks]: "link",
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
        [ls]: "retry linked",
        [Fs]: "fallback linked",
        [vs]: "fallback failed",
        [Us]: "link stalled",
        [Hs]: "link left pending",
        [as]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Os(ss, Qs, fs) {
      return ss === ls ? "program retry" : ss === Ks ? "program link" : ss === Us ? "program link stall" : ss === Hs ? "program link pending" : ss === Fs || ss === vs || ss === as ? `program ${Qs} ${fs}` : "program"
    }
    const As = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      Ms = {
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
      ys = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      es = {
        11: "none read after view",
        12: "some read after view"
      },
      ns = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...es
      },
      Ns = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function cs(ss, Qs) {
      return ss === Ts.s.RenderSerialLinks && void 0 !== es[Qs]
    }

    function Gs(ss, Qs) {
      return ss === Ts.s.RenderInternal && (Qs >>> 8 & 255) === Hs
    }

    function Cs(ss, Qs) {
      return ss === Ts.s.RenderSerialLinks && void 0 !== Ns[15 & Qs]
    }
    const ks = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function hs(ss, Qs) {
      var fs;
      return null !== (fs = ss[Qs]) && void 0 !== fs ? fs : (0, Ds.c)(Qs)
    }

    function Zs() {
      return (0, Ds.c)((0, ws.c)())
    }

    function Ls(ss, Qs) {
      switch (ss) {
        case Ts.s.RenderSceneRowNotDrawn:
          return {
            words: ` ${hs(Ms,Qs)}`, instance: String(Qs), group: String(ss)
          };
        case Ts.s.RenderChunkMeshNotDrawn: {
          const fs = 0 === (128 & Qs) ? "" : " shortage",
            Ts = Qs >>> 8;
          return {
            words: ` ${hs(ys,127&Qs)}${fs}${0===Ts?"":` kind ${(0,Ds.c)(Ts)}`}`,
            instance: String(Qs),
            group: String(ss)
          }
        }
        case Ts.s.RenderInternal: {
          const fs = hs(As, 255 & Qs),
            Ts = Qs >>> 8 & 255;
          if (0 === Ts) return {
            words: ` ${fs}`,
            instance: String(Qs),
            group: String(ss)
          };
          const ws = hs(Bs, Ts),
            Ks = Qs >>> 16;
          return {
            words: ` ${fs} ${ws} program ${(0,Ds.c)(Ks)}`,
            instance: `${fs} ${ws} ${Ks}`,
            group: Os(Ts, ws, fs),
            gpuDetails: {
              programFailure: ws,
              program: String(Ks)
            }
          }
        }
        case Ts.s.RenderSerialLinks: {
          if (Cs(ss, Qs)) {
            const ss = function(ss) {
              const Qs = (Qs, fs) => (0, Ds.c)(ss >>> Qs & (1 << fs) - 1),
                fs = ss >>> 30 & 1 ? " restored" : "";
              return `link census ${Ns[15&ss]} linked ${Qs(22,8)} failed ${Qs(4,6)} retried ${Qs(10,6)} fallback ${Qs(16,6)}${fs}`
            }(Qs);
            return {
              words: ` ${ss}`,
              instance: String(15 & Qs),
              group: "link census",
              gpuDetails: {
                linkCensus: ss
              }
            }
          }
          const fs = hs(ns, Qs);
          return {
            words: ` ${fs}`,
            instance: String(Qs),
            group: String(ss),
            gpuDetails: {
              serialLinks: fs
            }
          }
        }
        case Ts.s.RenderGlErrorAfterRestore: {
          const fs = hs(ks, 65535 & Qs),
            Ts = Qs >>> 16,
            ws = 65535 !== Ts;
          return {
            words: ` ${fs}${ws?` program ${(0,Ds.c)(Ts)}`:""}`,
            instance: String(Qs),
            group: String(ss),
            gpuDetails: ws ? {
              glError: fs,
              program: String(Ts)
            } : {
              glError: fs
            }
          }
        }
        default:
          return null
      }
    }
    const ds = 2,
      ts = new Map;

    function rs(ss) {
      let {
        group: Qs,
        instance: fs
      } = ss, Ts = ts.get(Qs);
      return void 0 === Ts && (Ts = [], ts.set(Qs, Ts)), !Ts.includes(fs) && (Ts.length >= ds || (Ts.push(fs), !1))
    }

    function us() {
      return ts.size > 0
    }

    function Is() {
      ts.clear()
    }
  },
  38194: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      i: () => Ds
    });
    var Ts = fs(38202);
    const ws = new WeakSet;
    const Ds = {
        webgpu: async () => (function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ss || ws.has(ss.prototype)) return;
          ws.add(ss.prototype);
          const Qs = ss.prototype.requestDevice;
          ss.prototype.requestDevice = function(ss) {
            var fs;
            const ws = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.requiredLimits) && void 0 !== fs ? fs : {},
              Ds = Object.keys(ws).filter((ss => !(ss in this.limits)));
            if (0 === Ds.length) return Qs.call(this, ss);
            const Ks = Object.fromEntries(Object.entries(ws).filter((ss => {
              let [Qs] = ss;
              return Qs in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Ds.join(", ")}`), (0, Ts.reportDroppedRequiredLimits)(Ds), Qs.call(this, {
              ...ss,
              requiredLimits: Ks
            })
          }
        }(), (await fs.e(8).then((() => fs(44039)))).bloxdWasmWebgpu),
        webgl: async () => (await fs.e(6).then((() => fs(44049)))).bloxdWasmWebgl,
        webgl1: async () => (await fs.e(7).then((() => fs(44062)))).bloxdWasmWebgl1
      },
      Ks = async () => (await fs.e(5).then((() => fs(44076)))).compileAnimationPackInWasm
  },
  38192: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs
    });
    var Ts = fs(257),
      ws = fs(101),
      Ds = fs(125);
    const Ks = new Set(["android", "ios"]);
    let ls = null;

    function Fs() {
      return ls ??= function() {
        let ss = null;
        try {
          var Qs, fs, ws;
          const Ks = document.createElement("canvas"),
            ls = {
              powerPreference: Ds.d
            };
          if (ss = null !== (Qs = Ks.getContext("webgl2", ls)) && void 0 !== Qs ? Qs : Ks.getContext("webgl", ls), !ss) return null;
          const Fs = ss.getExtension("WEBGL_debug_renderer_info");
          if (!Fs) return "unknown";
          const vs = String(null !== (fs = ss.getParameter(Fs.UNMASKED_RENDERER_WEBGL)) && void 0 !== fs ? fs : "");
          return "" === vs ? "unknown" : (0, Ts.g)(String(null !== (ws = ss.getParameter(Fs.UNMASKED_VENDOR_WEBGL)) && void 0 !== ws ? ws : ""), vs)
        } catch {
          return null
        } finally {
          try {
            var Ks, ls;
            null === (Ks = ss) || void 0 === Ks || null === (ls = Ks.getExtension("WEBGL_lose_context")) || void 0 === ls || ls.loseContext()
          } catch {}
        }
      }(), ls
    }

    function vs(ss) {
      const Qs = (0, ws.pageOperatingSystem)();
      return null === Qs ? null : function(ss, Qs, fs) {
        const ws = "software_adapter" === ss.reason ? null : ss.adapter,
          Ds = null === ws || "" === ws.vendor ? null : (0, Ts.e)(ws.vendor, ws.architecture);
        return null !== Ds && "other_intel" !== Ds ? Ds : Ks.has(Qs) ? null : fs()
      }(ss, Qs, Fs)
    }
  },
  38294: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ys,
      h: () => Ms,
      k: () => cs
    });
    var Ts = fs(7812),
      ws = fs(28),
      Ds = fs(5275),
      Ks = fs(5932),
      ls = fs(7806),
      Fs = fs(38297);

    function vs(ss, Qs) {
      const fs = (0, ls.d)(Qs.variants);
      return ss.setShaderPack(fs.variantFlags, fs.hooks, fs.moduleCodes, (0, Fs.z)(Qs.layers), Fs.o[Qs.policy], Qs.keepCircleShadows)
    }
    const Us = 0,
      Hs = 1,
      as = 2,
      Bs = "shaderPack:failedToCompile",
      Os = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      As = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function Ms(ss, Qs, fs) {
      var Ts;
      const ws = null !== (Ts = null === ss || void 0 === ss ? void 0 : ss.reason) && void 0 !== Ts ? Ts : "none";
      return Os.has(ws) ? {
        messageKey: Qs ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === ws && "override" === (null === ss || void 0 === ss ? void 0 : ss.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: As.has(ws) && !fs ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class ys extends Error {
      constructor(ss) {
        super(`the shader pack can't run in this game: ${ss}`), this.messageKey = ss, this.name = "ShaderPackJoinError"
      }
    }
    const es = "strict";
    class ns {
      constructor(ss) {
        this.deps = ss, this.pagePack = void 0, this.loaded = null, this.policy = es, this.failedPolicies = new Set, this.failedModelPolicies = new Set, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1, this.pagePack = ss.load().catch((Qs => (ss.warn("the shader pack could not load: the game draws without it", Qs), {
          status: "none"
        }))).then((ss => (this.loaded = ss, "active" === ss.status && (this.handOverToPreviews(ss), null !== ss.harnessPolicy && (this.policy = ss.harnessPolicy, this.handOver())), ss)))
      }
      async join(ss) {
        this.leave();
        const Qs = this.game,
          [fs, ws] = await Promise.all([this.pagePack, this.policyOf(ss)]);
        if (Qs !== this.game || "none" === fs.status) return null;
        const Ds = "active" === fs.status ? fs.pack.variants : fs.variants,
          Ks = (0, Ts.g)(Ds, ws);
        if (Ks && "active" === fs.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Ks) {
          const ss = this.cantRun(fs, ws);
          if (null !== ss) return ss
        } else if ("blocked" === fs.status || null === this.deps.core) return null;
        return this.policy = ws, this.handOver(), Ks && this.refused ? Bs : (this.joined = !0, this.offInThisGame = !Ks, null)
      }
      async replay(ss) {
        const Qs = await this.join(ss);
        null === Qs ? this.playable() : this.deps.failInGame(Qs)
      }
      cantRun(ss, Qs) {
        const {
          core: fs,
          noWebGpu: Ts
        } = this.deps;
        if ("blocked" === ss.status) {
          return "shaderPack:failedUnchecked" === ss.messageKey && null === fs && Ts.noAdapter ? Ts.messageKey : ss.messageKey
        }
        return this.refused || this.failedPolicies.has(Qs) ? Bs : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var ss;
        return this.runsInJoinedGame() && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) ? function(ss, Qs) {
          const fs = ss.filter((ss => (0, Ts.g)([ss], Qs))),
            ws = ss => fs.some((Qs => Qs[ss]));
          return {
            sceneDepth: ws("sceneDepth"),
            sunShadow: ws("sunShadow"),
            airShadow: ws("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        this.joined && !this.playing && (this.playing = !0, this.failedWhileJoining ? this.fail(Bs) : (null !== this.couldntRun ? this.notify(Ds.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame"), this.failedModelPolicies.has(this.policy) && this.notifyModelFallback()))
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1
      }
      coreErrors(ss) {
        for (const {
            code: Qs,
            detail: fs
          }
          of ss)
          if (Qs === Ks.s.RenderShaderPackNotRun) switch (255 & fs) {
            case Us:
              this.refused = !0, this.failed();
              break;
            case Hs:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case as:
              this.failedModelPolicies.add(this.policy), this.playing && this.notifyModelFallback()
          }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Bs) : this.failedWhileJoining = !0)
      }
      fail(ss) {
        this.leave(), this.deps.failInGame(ss)
      }
      notifyModelFallback() {
        this.modelsNotified || (this.modelsNotified = !0, this.notify("shaderPack:modelsWithoutPack"))
      }
      notify(ss, Qs) {
        const fs = this.game;
        this.deps.notify(ss, (() => fs === this.game && this.joined), Qs)
      }
      handOver() {
        var ss;
        const {
          core: Qs
        } = this.deps;
        null !== Qs && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) && (vs(Qs, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ss) {
        let {
          pack: Qs,
          harnessPolicy: fs
        } = ss;
        const {
          previews: Ts
        } = this.deps;
        null !== Ts && vs(Ts, {
          ...Qs,
          policy: null !== fs && void 0 !== fs ? fs : es
        })
      }
      policyOf(ss) {
        return this.deps.policyOf(ss).catch((ss => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ss), es)))
      }
    }
    const Ns = "wasmShaderPackNotice";

    function cs(ss, Qs, fs, Ts) {
      return ws.k.subscribe(Ns, (ss => {
        let {
          translationKey: Qs,
          stillCurrent: fs,
          reasonKey: Ts
        } = ss;
        fs() && ws.k.oU("chat", (0, Ds.g)(Qs, Ts))
      })), new ns({
        load: Gs,
        policyOf: Cs,
        core: ss,
        previews: Qs,
        noWebGpu: fs,
        notify: (ss, Qs, fs) => {
          const Ts = {
            translationKey: ss,
            stillCurrent: Qs,
            reasonKey: fs
          };
          ws.k.oU(Ns, Ts, !0)
        },
        failInGame: ss => {
          ws.k.oU(Ds.f, ss)
        },
        warn: Ts
      })
    }
    async function Gs() {
      const [{
        shaderPackPage: ss,
        harnessShaderPackMode: Qs
      }, {
        shaderPackTextures: Ts
      }] = await Promise.all([fs.e(133).then((() => fs(41284))), fs.e(134).then((() => fs(7797)))]), ws = await ss.load();
      return "active" !== ws.status ? ws : {
        status: "active",
        pack: {
          variants: ws.pack.variants,
          layers: Ts().layers,
          keepCircleShadows: ws.pack.keepCircleShadows
        },
        harnessPolicy: Qs()
      }
    }
    async function Cs(ss) {
      var Qs;
      const [{
        shaderPackPage: Ts,
        harnessShaderPackMode: ws
      }, {
        getShaderPackPolicy: Ds
      }] = await Promise.all([fs.e(133).then((() => fs(41284))), fs.e(109).then((() => fs(52451)))]);
      return await Ts.load(), null !== (Qs = ws()) && void 0 !== Qs ? Qs : Ds(ss)
    }
  },
  38319: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ls,
      c: () => Ms,
      e: () => Fs,
      h: () => vs,
      j: () => Us,
      m: () => as
    });
    var Ts = fs(37989),
      ws = fs(38323);
    const Ds = "atlas:",
      Ks = 3e4;
    class ls extends Error {
      constructor(ss, Qs) {
        super(`fetching ${ss} answered HTTP ${Qs}`), this.url = ss, this.status = Qs, this.name = "TerrainTextureFetchError"
      }
    }

    function Fs(ss) {
      if (!ss.startsWith(Ds)) return null;
      const Qs = Number(ss.slice(Ds.length));
      return Number.isInteger(Qs) && Qs >= 0 ? Qs : null
    }
    async function vs() {
      const ss = await fs.e(239).then((() => fs(35896)));
      return {
        atlasSheets: ss.blockAtlasUrls,
        texture: Qs => {
          var fs, Ts, Ds;
          return null !== (fs = null !== (Ts = null !== (Ds = ss.animatedBlockTextures[Qs]) && void 0 !== Ds ? Ds : ss.rotatedBlockTextures[Qs]) && void 0 !== Ts ? Ts : ws.d[Qs]) && void 0 !== fs ? fs : null
        }
      }
    }
    async function Us(ss) {
      const Qs = new AbortController,
        fs = setTimeout((() => {
          Qs.abort(new DOMException(`${ss} took over ${Ks} ms`, "TimeoutError"))
        }), Ks);
      let Ts;
      try {
        const fs = await fetch(ss, {
          signal: Qs.signal
        });
        if (!fs.ok) throw new ls(ss, fs.status);
        Ts = await fs.blob()
      } finally {
        clearTimeout(fs)
      }
      const ws = await createImageBitmap(Ts, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return as(ws)
      } finally {
        ws.close()
      }
    }
    const Hs = 8192;

    function as(ss) {
      const {
        width: Qs,
        height: fs
      } = ss, ws = Math.max(1, Math.min(fs, Hs)), Ds = (0, Ts.d)(Qs, ws, {
        willReadFrequently: !0
      });
      if (!Ds) throw new Error("no 2D context to read the texture back");
      Ds.globalCompositeOperation = "copy";
      const Ks = new Uint8Array(Qs * fs * 4);
      for (let Ts = 0; Ts < fs; Ts += ws) {
        const ls = Math.min(ws, fs - Ts);
        Ds.drawImage(ss, 0, Ts, Qs, ls, 0, 0, Qs, ls), Ks.set(Ds.getImageData(0, 0, Qs, ls).data, Ts * Qs * 4)
      }
      return {
        width: Qs,
        height: fs,
        pixels: Ks
      }
    }
    async function Bs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Us;
      const Ts = [],
        ws = await Promise.all(ss.map((async ss => {
          var ws, Ks;
          const ls = null !== (ws = null === (Ks = Qs.decoded) || void 0 === Ks ? void 0 : Ks.call(Qs, ss)) && void 0 !== ws ? ws : null,
            vs = null === ls ? function(ss, Qs) {
              if (ss.startsWith(Ds)) {
                var fs;
                const Ts = Fs(ss);
                return null === Ts ? null : null !== (fs = Qs.atlasSheets[Ts]) && void 0 !== fs ? fs : null
              }
              return Qs.texture(ss)
            }(ss, Qs) : null,
            Us = null !== ls && void 0 !== ls ? ls : null === vs ? null : fs(vs);
          if (null === Us) return Ts.push({
            name: ss,
            url: vs,
            error: new Error(`no URL for terrain texture ${ss}`)
          }), null;
          try {
            const Qs = await Us;
            if (Qs.pixels.byteLength !== Qs.width * Qs.height * 4) throw new Error(`decoded ${Qs.pixels.byteLength} bytes for ${Qs.width}x${Qs.height} texels`);
            return {
              name: ss,
              texture: Qs
            }
          } catch (Hs) {
            return Ts.push({
              name: ss,
              url: vs,
              error: Hs
            }), null
          }
        }))),
        Ks = ws.filter((ss => null !== ss)),
        ls = new Uint32Array(2 * Ks.length);
      Ks.forEach(((ss, Qs) => {
        let {
          texture: fs
        } = ss;
        ls[2 * Qs] = fs.width, ls[2 * Qs + 1] = fs.height
      }));
      return {
        handOver: {
          names: Ks.map((ss => {
            let {
              name: Qs
            } = ss;
            return Qs
          })),
          textures: Ks.map((ss => {
            let {
              texture: Qs
            } = ss;
            return Qs.pixels
          })),
          sizes: ls
        },
        failures: Ts
      }
    }
    const Os = [2e3, 1e4, 3e4, 6e4, 12e4];

    function As() {}
    class Ms {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ss, this.retryMs = Qs, this.keepBelow = fs, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vs,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Ts = ++this.started,
          ws = {
            decode: fs.decode,
            wholeAtlas: fs.wholeAtlas
          };
        return this.loadAndHandOver(Qs, ws, ss, (() => {
          var ss;
          return Ts < this.landed || !1 === (null === (ss = fs.wanted) || void 0 === ss ? void 0 : ss.call(fs))
        }), {
          onTaken: (ss, fs) => {
            this.landed = Ts, this.current = {
              mine: Ts,
              sources: Qs,
              load: ws,
              QH: ss,
              failed: fs
            }
          }
        })
      }
      restore(ss) {
        var Qs;
        const fs = this.current;
        if (null === fs) return Promise.resolve(null);
        if ((null === (Qs = this.restoring) || void 0 === Qs ? void 0 : Qs.mine) === fs.mine) return this.restoring.done;
        const Ts = {
          mine: fs.mine,
          done: this.restoreLanded(fs, ss).finally((() => {
            this.restoring === Ts && (this.restoring = null)
          }))
        };
        return this.restoring = Ts, Ts.done
      }
      async restoreLanded(ss, Qs) {
        const fs = () => this.landed !== ss.mine,
          {
            QH: Ts
          } = ss;
        if (null !== Ts) return this.stopped() ? null : this.core.setTerrainTextures(Ts.names, Ts.textures, Ts.sizes);
        let ws = Qs;
        for (let Ds = 0;; Ds++) {
          const Qs = this.retryMs.at(Ds),
            Ts = {
              allOrNothingExcept: void 0 === Qs ? void 0 : ss.failed
            },
            Ks = await this.loadAndHandOver(ss.sources, ss.load, ws, fs, Ts);
          if (!1 !== Ks || void 0 === Qs || this.stopped()) return Ks;
          if (ws = As, await new Promise((ss => {
              setTimeout(ss, Qs)
            })), fs()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Ds = this.core.terrainTextureNames();
        var Ks;
        if (0 === Ds.length) return null === (Ks = ws.onTaken) || void 0 === Ks || Ks.call(ws, null, new Set), !0;
        let ls, vs;
        try {
          ls = await ss(), vs = await Bs(Ds, ls, Qs.decode)
        } catch (Ms) {
          return Ts() ? null : (fs({
            name: null,
            url: null,
            error: Ms
          }), !1)
        }
        if (Ts() || this.stopped()) return null;
        for (const Fs of vs.failures) fs(Fs);
        const Us = ws.allOrNothingExcept;
        if (void 0 !== Us && vs.failures.some((ss => {
            let {
              name: Qs
            } = ss;
            return null === Qs || !Us.has(Qs)
          })) || !0 === Qs.wholeAtlas && vs.failures.some((ss => {
            let {
              name: Qs
            } = ss;
            return null === Qs || null !== Fs(Qs)
          }))) return !1;
        const {
          handOver: Hs
        } = vs, as = function(ss) {
          return ss.textures.reduce(((ss, Qs) => ss + Qs.byteLength), 0)
        }(Hs) < this.keepBelow, Os = this.core.setTerrainTextures(Hs.names, Hs.textures, Hs.sizes, as ? void 0 : () => {
          !async function(ss, Qs) {
            await Qs;
            for (const {
                buffer: Ts
              }
              of ss) {
              const ss = Ts;
              var fs;
              if (!ss.detached) null === (fs = ss.transfer) || void 0 === fs || fs.call(ss, 0)
            }
          }(Hs.textures, ls.heldUntil)
        });
        if (Os) {
          var As;
          const ss = new Set(vs.failures.flatMap((ss => {
            let {
              name: Qs
            } = ss;
            return null === Qs ? [] : [Qs]
          })));
          null === (As = ws.onTaken) || void 0 === As || As.call(ws, as ? Hs : null, ss)
        }
        return Os
      }
    }
  },
  35659: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vs,
      f: () => Hs,
      h: () => Us
    });
    var Ts = fs(257),
      ws = fs(101),
      Ds = fs(125),
      Ks = fs(117),
      ls = fs(667);
    const Fs = new Set(["mali_bifrost"]);

    function vs() {
      if (ls.g) return;
      const ss = (0, ws.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss || (0, ls.c)("webgl_default")) return;
      if ("windows" === ss) return ss => "qualcomm" === (0, ws.normaliseGpuVendor)((0, Ks.b)(ss).vendor);
      const Qs = (0, Ds.l)(),
        fs = null === Qs ? (0, Ts.p)() : (0, Ts.g)(Qs.vendor, Qs.renderer);
      return null !== fs && Fs.has(fs) ? ss => (0, Ts.m)((0, Ks.b)(ss).vendor, fs) : void 0
    }

    function Us(ss, Qs) {
      return ss ? () => !0 : Qs()
    }
    async function Hs(ss) {
      try {
        const Qs = Us(ss, vs),
          fs = navigator.gpu;
        if (void 0 === Qs || void 0 === fs) return !1;
        const Ts = await (0, Ks.j)(fs, {
          seed: !1,
          compatibility: Qs
        });
        return "string" !== typeof Ts && Ts.compatibility && !(0, Ks.g)(Ts.adapter)
      } catch (Qs) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Qs), !1
      }
    }
  },
  38220: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      d: () => vs
    });
    var Ts = fs(101),
      ws = fs(5436);
    const Ds = "webgpuPipeline";

    function Ks(ss) {
      return ss.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let ls = null;

    function Fs() {
      if (null === ls) try {
        ss = (0, Ts.getBrowserName)(), Qs = (0, Ts.getBrowserVersion)(), fs = (0, Ts.getOperatingSystem)(), ws = (0, Ts.getOperatingSystemVersion)(), ls = `${ss.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Qs?"unknown":Ks(Qs)}-${fs}${void 0===ws?"":`_${Ks(ws)}`}`
      } catch (Ds) {
        console.warn("The user agent couldn't be read for its browser code", Ds), ls = "unknown"
      }
      var ss, Qs, fs, ws;
      return ls
    }

    function vs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Qs = `WGPU-${Fs()}`,
        Ts = (ss, Ts) => {
          const {
            reason: Ks,
            message: ls
          } = Ts, Fs = String(ls);
          if ((0, ws.y)(Ks, Fs)) return;
          const vs = {
            pipeline: null !== ss && void 0 !== ss ? ss : "",
            reason: String(Ks),
            browserMessage: Fs
          };
          Promise.resolve().then((() => fs(38202))).then((ss => {
            let {
              reportCrash: fs
            } = ss;
            fs({
              kind: "coreError",
              code: Qs,
              site: Ds,
              fatal: !1,
              message: `${vs.pipeline} ${vs.reason}: ${vs.browserMessage}`,
              details: vs,
              error: Ts
            })
          })).catch((ss => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ss)
          }))
        },
        Ks = ss.createRenderPipelineAsync;
      ss.createRenderPipelineAsync = function(ss) {
        return Ks.call(this, ss).catch((Qs => {
          throw Ts(ss.label, Qs), Qs
        }))
      };
      const ls = ss.createComputePipelineAsync;
      ss.createComputePipelineAsync = function(ss) {
        return ls.call(this, ss).catch((Qs => {
          throw Ts(ss.label, Qs), Qs
        }))
      }
    }
  },
  38152: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      h: () => Fs
    });
    var Ts = fs(125);
    let ws = !1;

    function Ds() {
      let ss = null;
      try {
        return ss = document.createElement("canvas").getContext("webgl2"), null !== ss
      } catch {
        return !1
      } finally {
        try {
          var Qs, fs;
          null === (Qs = ss) || void 0 === Qs || null === (fs = Qs.getExtension("WEBGL_lose_context")) || void 0 === fs || fs.loseContext()
        } catch {}
      }
    }

    function Ks() {
      "hidden" === document.visibilityState && (ws = !1, document.removeEventListener("visibilitychange", Ks))
    }

    function ls() {
      ws || "visible" !== document.visibilityState || !(0, Ts.p)() && !Ds() || (ws = !0, document.addEventListener("visibilitychange", Ks))
    }

    function Fs() {
      return ws || Ds()
    }
  },
  7806: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ns,
      f: () => cs,
      h: () => es,
      j: () => ys
    });
    var Ts = fs(7812);
    const ws = 6,
      Ds = 3,
      Ks = 1,
      ls = 2,
      Fs = 4,
      vs = 8,
      Us = 16,
      Hs = 32,
      as = 64,
      Bs = 128,
      Os = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function As(ss) {
      if (!ss) return 0;
      const Qs = Os.indexOf(ss);
      if (Qs <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Qs
    }

    function Ms(ss) {
      if (0 === ss) return null;
      const Qs = Os[ss];
      if (void 0 === Qs) throw new Error(`${ss} is not a shader pack hook function id`);
      return Qs
    }

    function ys(ss) {
      const Qs = Ts.b.length;
      return {
        strict: ss >= Qs,
        program: Ts.b[ss % Qs]
      }
    }

    function es(ss) {
      return Number(ss.strict) * Ts.b.length + Ts.b.indexOf(ss.program)
    }

    function ns(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ns(ss) {
      const Qs = {
        variantFlags: new Uint8Array(ws),
        hooks: new Uint8Array(ws * Ds),
        moduleCodes: Array(ws).fill(""),
        reads: Array(2 * ws).fill("")
      };
      for (const fs of ss) {
        const ss = es(fs.key),
          Ts = (ss, Qs) => null === fs.hooks.surface || fs.reads.fragment.includes(ss) ? 0 : Qs;
        Qs.variantFlags[ss] = (fs.sceneDepth ? Ks : 0) | (fs.movesVertices ? ls : 0) | (fs.sunShadow ? Fs : 0) | (fs.airShadow ? vs : 0) | (fs.discards ? Us : 0) | Ts("localPosition", Hs) | Ts("enchantSpeed", as) | Ts("enchantTier", Bs), Qs.hooks[ss * Ds] = As(fs.hooks.vertex), Qs.hooks[ss * Ds + 1] = As(fs.hooks.surface), Qs.hooks[ss * Ds + 2] = As(fs.hooks.light), Qs.moduleCodes[ss] = fs.moduleCode, Qs.reads[2 * ss] = fs.reads.vertex.join(" "), Qs.reads[2 * ss + 1] = fs.reads.fragment.join(" ")
      }
      return Qs
    }

    function cs(ss) {
      const {
        hooks: Qs,
        moduleCodes: fs,
        reads: Ts
      } = ss;
      return Array.from(ss.variantFlags, ((ss, ws) => {
        const Hs = ws * Ds;
        return {
          key: ys(ws),
          hooks: {
            vertex: Ms(Qs[Hs]),
            surface: Ms(Qs[Hs + 1]),
            light: Ms(Qs[Hs + 2])
          },
          moduleCode: fs[ws],
          sceneDepth: 0 !== (ss & Ks),
          sunShadow: 0 !== (ss & Fs),
          airShadow: 0 !== (ss & vs),
          movesVertices: 0 !== (ss & ls),
          discards: 0 !== (ss & Us),
          reads: {
            vertex: ns(Ts[2 * ws]),
            fragment: ns(Ts[2 * ws + 1])
          }
        }
      }))
    }
  },
  38297: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => Bs,
      C: () => Os,
      d: () => ws,
      f: () => Ts,
      g: () => as,
      k: () => Us,
      o: () => Ms,
      q: () => Ds,
      s: () => ls,
      v: () => Fs,
      y: () => Ks,
      z: () => As
    });
    const Ts = 3,
      ws = 0,
      Ds = 1,
      Ks = 2,
      ls = {
        uniform: 3,
        Wa: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Fs = 10,
      vs = "BloxdPackInputs",
      Us = "bloxdPackInputs",
      Hs = [{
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
      as = 80;

    function Bs() {
      const ss = Hs.map((ss => {
        let {
          name: Qs,
          type: fs
        } = ss;
        return `    ${Qs}: ${fs},\n`
      })).join("");
      return `struct ${vs} {\n${ss}}\n@group(${Ts}) @binding(${ws}) var<uniform> ${Us}: ${vs};\n`
    }

    function Os(ss, Qs) {
      const fs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, as),
        [Ts, ws, Ds, Ks, ls, Fs] = Hs;
      fs.setFloat32(Ts.offset, Qs.seconds, !0), fs.setUint32(ws.offset, Qs.lit ? 1 : 0, !0);
      for (let vs = 0; vs < 3; vs++) fs.setInt32(Ds.offset + 4 * vs, Qs.renderOffset[vs], !0), fs.setFloat32(Ks.offset + 4 * vs, Qs.wfs[vs], !0), fs.setFloat32(ls.offset + 4 * vs, Qs.eyePosition[vs], !0), fs.setFloat32(Fs.offset + 4 * vs, Qs.shadowDirection[vs], !0)
    }

    function As(ss) {
      const Qs = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, fs) => {
        let {
          id: Ts,
          rotation: ws
        } = ss;
        Qs[fs] = 65535 & Ts | (3 & ws) << 16
      })), Qs
    }
    const Ms = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7812: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      d: () => Ks,
      g: () => ls,
      k: () => ws,
      n: () => Ds
    });
    const Ts = ["terrain", "liquid", "model"];

    function ws() {
      const ss = [];
      for (const Qs of [!1, !0])
        for (const fs of Ts) ss.push({
          strict: Qs,
          program: fs
        });
      return ss
    }

    function Ds(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Ks(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function ls(ss, Qs) {
      return "off" !== Qs && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Qs) && !Ks(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);