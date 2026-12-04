export const id = 160;
export const ids = [160];
export const modules = {
  36463: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      e: () => Ys
    });
    var fs = xs(898),
      Bs = xs(801),
      Gs = xs(36472);

    function Ys() {
      var ss, ds, xs;
      return null !== (ss = (0, fs.j)(null !== (ds = null === (xs = (0, Bs.o)()) || void 0 === xs ? void 0 : xs.renderer) && void 0 !== ds ? ds : null, (0, Bs.m)())) && void 0 !== ss ? ss : "unknown"
    }

    function Xs(ss, ds, xs, fs, Bs) {
      const Ys = null === ds ? "untimed" : `${Math.round(ds)} ms`;
      return `frames stalled, ${xs}, gpu ${(0,Gs.e)(Bs)}, blocking ${Ys}, drawn ${Math.round(ss)} ms apart, timers ${fs.timers}, timer gap ${Math.round(fs.longestGapMs)} ms`
    }
  },
  39238: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs
    });
    var fs = xs(10988),
      Bs = xs(8247),
      Gs = xs(39244);
    const Ys = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Xs = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function rs(ss, ds) {
      if (ss instanceof Bs.i) return {
        at: Ys[ds],
        code: 0
      };
      const xs = (0, fs.i)(ss),
        rs = "number" === typeof xs ? xs : 0;
      return null !== (0, Gs.d)(rs).name ? {
        at: "refused",
        code: rs
      } : {
        at: Xs[ds],
        code: rs
      }
    }
  },
  10988: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => rs,
      i: () => Ys,
      m: () => qs,
      p: () => Ns,
      t: () => ws,
      u: () => Ks
    });
    var fs = xs(856),
      Bs = xs(6034);

    function Gs(ss) {
      return Ys(ss) === fs.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ys(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Xs = new Set([fs.d.failedConnectionArgs.code, fs.d.failedConnectionArgs2.code, fs.d.failedConnectionArgs4.code, fs.d.failedConnectionArgs5.code]);

    function rs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Xs.has(ss.code)
    }
    let Es = 0;

    function qs() {
      return Es++, 1 === Es ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ns(ss) {
      var ds;
      return null !== (ds = Object.keys(Bs.b).find((ds => Bs.b[ds] === ss))) && void 0 !== ds ? ds : null
    }

    function Ks(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const ws = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36472: (ss, ds, xs) => {
    function fs(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    xs.d(ds, {
      e: () => fs
    })
  },
  39244: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => rs,
      f: () => Ys,
      j: () => Bs
    });
    var fs = xs(856);

    function Bs(ss) {
      const ds = ss.endsWith(fs.l);
      return {
        text: (ds ? ss.slice(0, -fs.l.length) : ss) || null,
        dropsCache: ds
      }
    }
    const Gs = "Either your internet isn't working or this is a bug.";

    function Ys(ss, ds) {
      const xs = rs(ss);
      return null !== xs.name && "" === fs.d[xs.name].text && null !== ds ? ds : xs.reason
    }
    const Xs = "You were removed from the game.";

    function rs(ss) {
      var ds;
      let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Bs = null !== (ds = Object.keys(fs.d).find((ds => fs.d[ds].code === ss))) && void 0 !== ds ? ds : null;
      if (null === Bs) return {
        code: ss,
        name: Bs,
        reason: null !== xs && void 0 !== xs ? xs : `${Gs}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ys,
        canReconnect: rs = !1
      } = fs.d[Bs], Es = ss === fs.d.outdatedVersion.code || ss === fs.d.loadRecaptchaError.code;
      return {
        code: ss,
        name: Bs,
        reason: "" !== Ys ? Ys : null !== xs && void 0 !== xs ? xs : ss === fs.d.gameOrPluginKick.code ? Xs : `Code: ${ss}`,
        canReconnect: rs,
        automaticallyReconnect: ss === fs.d.customGameUpdated.code || ss === fs.d.duplicateLobbyNameError.code,
        requiresRefresh: Es
      }
    }
  },
  39200: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      f: () => qs,
      h: () => Ys,
      l: () => Bs,
      m: () => Xs,
      n: () => Es
    });
    class fs extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Bs(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const Gs = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ys(ss) {
      var ds;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof fs || Bs(ss) && Gs.test(null !== (ds = ss.stack) && void 0 !== ds ? ds : "")
    }

    function Xs(ss, ds) {
      if (Ys(ss)) throw ss;
      console.error(ds, ss)
    }

    function rs(ss, ds, xs, Bs, Gs) {
      if (ds % Bs !== 0 || ds + xs > ss.byteLength) throw new fs(`${Gs}: ${xs} bytes at ${ds}, ${Bs}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function Es(ss, ds, xs, fs, Bs) {
      return 0 === xs ? null : (rs(ds, xs, fs * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, Bs), new ss(ds, xs, fs))
    }

    function qs(ss, ds, xs, fs, Bs) {
      return 0 === ds ? null : (rs(ss, ds, xs, fs, Bs), new DataView(ss, ds, xs))
    }
  },
  39103: (ss, ds, xs) => {
    xs.d(ds, {
      $: () => qj,
      A: () => Jj,
      C: () => Gj,
      E: () => jj,
      H: () => Ej,
      L: () => rj,
      O: () => Yj,
      S: () => Nj,
      W: () => Kj,
      Z: () => Sj,
      db: () => Xj,
      e: () => ys,
      g: () => bj,
      hb: () => wj,
      i: () => vj,
      jb: () => Cs,
      l: () => pj,
      lb: () => ij,
      n: () => Rj,
      ob: () => uj,
      p: () => Fj,
      pb: () => As,
      s: () => ej,
      sb: () => zs,
      u: () => gj,
      y: () => Hj
    });
    var fs = xs(447),
      Bs = xs(892),
      Gs = xs(898),
      Ys = xs(16),
      Xs = xs(4348),
      rs = xs(1052),
      Es = xs(5924),
      qs = xs(4489),
      Ns = xs(4519),
      Ks = xs(117),
      ws = xs(803),
      Ls = xs(980),
      Vs = xs(31),
      Fs = xs(976),
      is = xs(791),
      Os = xs(1008),
      ps = xs(1108),
      us = xs(970),
      gs = xs(801),
      es = xs(793),
      Rs = xs(6612),
      Ss = xs(39108),
      bs = xs(1176),
      Ws = xs(39117),
      cs = xs(39125),
      Hs = xs(36589),
      vs = xs(39129),
      Us = xs(39136);
    const Ts = "bloxd-webgpuOffAfterLoss",
      ys = "context:webgl",
      Zs = "probe:threw";

    function Cs(ss) {
      return ss.includes("Web page caused context loss and was blocked")
    }

    function As() {
      const ss = document.createElement("canvas");
      let ds = "";
      ss.addEventListener("webglcontextcreationerror", (ss => {
        ds = ss.statusMessage
      }));
      try {
        var xs, fs;
        null === (xs = ss.getContext("webgl")) || void 0 === xs || null === (fs = xs.getExtension("WEBGL_lose_context")) || void 0 === fs || fs.loseContext()
      } catch (Bs) {
        return String(Bs)
      }
      return ds
    }

    function zs(ss) {
      let ds;
      try {
        ds = ss.getContext("webgl", {
          powerPreference: gs.c
        })
      } catch {
        ds = null
      }
      if (null === ds) return null;
      let xs = null;
      try {
        const ss = ds.getParameter(ds.MAX_TEXTURE_SIZE);
        xs = "number" === typeof ss && ss > 0 ? ss : null
      } catch {
        xs = null
      }
      try {
        var fs;
        null === (fs = ds.getExtension("WEBGL_lose_context")) || void 0 === fs || fs.loseContext()
      } catch {}
      return xs
    }
    const as = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function ls() {
      return "ios" === (0, Ks.getOperatingSystem)() ? "ios" : "other"
    }
    const os = "mali_valhall",
      ms = "mali_bifrost";
    const Is = new Set(["nvidia_pre_turing"]),
      Qs = new Set(["intel_gen7_8"]),
      ks = new Set(["intel_gen11"]);
    const Ps = new Set(["powervr_rogue"]);

    function ns(ss, ds, xs) {
      return as.has(ss) ? "android_arm" === ss && ds === ms ? "bifrost_webgl2" : "android_arm" === ss && ds === os && "mobileAndroid" !== xs ? "webgpu_default" : "webgl_default" : null
    }

    function Ms(ss) {
      return function(ss) {
        try {
          return ss()
        } catch {
          return null
        }
      }((() => {
        var ds, xs, fs, Ys;
        const Xs = null !== (ds = null === (xs = ss.info) || void 0 === xs ? void 0 : xs.vendor) && void 0 !== ds ? ds : "";
        return "windows" === (0, Ks.getOperatingSystem)() && "" !== Xs && "intel" !== (0, Ks.normaliseGpuVendor)(Xs) ? null : ((0, Ks.seedGpuVendor)(Xs), (0, ps.f)() ? "webgl_default" : ns((0, Bs.i)(), function(ss, ds, xs) {
          return xs !== ms || "" !== ss && !(0, Gs.n)(ss, ms) ? (0, Gs.e)(ss, ds) : ms
        }(Xs, null !== (fs = null === (Ys = ss.info) || void 0 === Ys ? void 0 : Ys.architecture) && void 0 !== fs ? fs : "", (0, Gs.o)()), ws.siteUsed))
      }))
    }

    function ts() {
      var ss;
      return {
        gpu: null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null,
        webgl2: vs.g,
        webgl1: () => function(ss) {
          let ds, xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ss.b;
          try {
            ds = ss.getContext("webgl")
          } catch {
            ds = null
          }
          if (null === ds) return [ys];
          const fs = [];
          try {
            for (const Bs of xs.extensions) null === ds.getExtension(Bs) && fs.push(Bs);
            for (const [Bs, Gs] of Object.entries(xs.limits)) {
              const ss = ds[Bs],
                xs = "number" === typeof ss ? ds.getParameter(ss) : null;
              ("number" !== typeof xs || xs < Gs) && fs.push(`limit:${Bs}`)
            }
            const ss = ds.getShaderPrecisionFormat(ds.VERTEX_SHADER, ds.HIGH_FLOAT);
            (null === ss || ss.precision < xs.vertexHighFloatBits) && fs.push("precision:vertex_high_float")
          } catch {
            fs.push(Zs)
          }
          try {
            var Bs;
            null === (Bs = ds.getExtension("WEBGL_lose_context")) || void 0 === Bs || Bs.loseContext()
          } catch {}
          return fs
        }(document.createElement("canvas")),
        webgl1First: () => Ds((() => function(ss, ds) {
          if ("chrome_os" !== ss) return !1;
          const xs = ds();
          return null !== xs && Ps.has((0, Gs.g)(xs.vendor, xs.renderer))
        }((0, Ks.getOperatingSystem)(), gs.z))),
        offAfterLoss: ss => Ds((() => ss ? (0, Fs.H)() : Ys.c.isWebGpuOffAfterLoss())),
        fewWasmMemories: us.d,
        oldIntelDriver: ss => Ds((() => (0, is.o)(ss))),
        intelGen9: ss => Ds((() => (0, is.C)(ss))),
        storeIntelGen9Verdict: ss => {
          Vs.i.setItem(is.S, ss)
        },
        gpuClassWebGlArm: Ms,
        storeGpuClassVerdict: ss => {
          Vs.i.setItem(is.P, ss)
        },
        gpuClassOnWebGl: ss => (0, Os.d)(ss),
        webGlDefaultFamily: ss => {
          var ds;
          const xs = (0, Gs.e)(ss.vendor, ss.architecture);
          return function(ss, ds) {
            return Qs.has(ds) || "chrome_os" === ss && ks.has(ds)
          }(null !== (ds = (0, Ks.pageOperatingSystem)()) && void 0 !== ds ? ds : "other", xs)
        },
        storeWebGlDefaultFamilyVerdict: ss => {
          Vs.i.setItem(is.$, ss)
        },
        override: () => hs(),
        claimed: () => {
          const ss = sj((0, rs.l)());
          return "webgpu" === ss && (0, ps.f)() ? null : ss
        },
        webGpuSetting: () => {
          if ((0, ps.f)()) return null;
          const ss = Vs.i.getItem(fs.Kc);
          return "boolean" === typeof ss ? ss : null
        },
        heldBack: () => Os.h,
        storeHoldbackSpared: ss => {
          Vs.i.setItem(is.M, ss)
        },
        intelGen9OnWebGl: () => Os.k,
        eK: () => Ds((() => (0, Ns.f)(Ks.featureFlags.settings.canUseShaderPacks))),
        windows: () => Ds((() => "windows" === (0, Ks.getOperatingSystem)())),
        defaultCompatibility: Hs.e
      }
    }

    function hs() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Xs.p)("render") && "webgl1" === (0, Xs.l)("renderer")) return "webgl1";
      const ds = [() => new URLSearchParams(window.location.search).get(qs.d), () => Vs.i.getItem(qs.h), () => {
        const ds = localStorage.getItem(Ts);
        return null !== ds && ss && localStorage.removeItem(Ts), "1" === ds ? "webgl2" : null
      }];
      for (const xs of ds) {
        let ss = null;
        try {
          ss = sj(xs())
        } catch {}
        if (null !== ss) return ss
      }
      return null
    }

    function Ds(ss) {
      try {
        return ss()
      } catch {
        return !1
      }
    }

    function sj(ss) {
      return "lite" === ss ? "webgpu" : "webgl2" === ss || "babylon" === ss ? "webgl" : null
    }

    function jj(ss) {
      return "none" === ss || "compatibility_mode" === ss
    }
    async function dj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ts();
      const ds = await async function(ss) {
        const ds = fj(ss),
          {
            source: xs
          } = ds,
          fs = !ds.asked,
          Bs = "gpu" in ds && ds.heldBack,
          Ys = function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Bs && !jj(ss) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: xs
            } : {
              reason: ss,
              adapter: ds,
              source: xs
            }
          };
        if (!("gpu" in ds)) return Ys(ds.refused);
        let Xs;
        try {
          Xs = await (0, bs.j)((0, es.q)(ds.gpu, {
            compatibility: xj(ss, ds)
          }), Wj, `requestAdapter didn't settle in ${Wj/1e3} s`)
        } catch {
          return Ys("adapter_error")
        }
        if ("string" === typeof Xs) return Ys(Xs);
        const {
          adapter: rs,
          compatibility: Es
        } = Xs, qs = (0, es.e)(rs);
        if ((0, es.k)(rs)) return Ys("software_adapter", qs);
        const Ns = ss.windows() && function(ss) {
          return Is.has((0, Gs.e)(ss.vendor, ss.architecture))
        }(qs);
        if (ss.storeHoldbackSpared(Ns), Bs && !Ns) return Ys("webgl_holdback");
        const Ks = ss.intelGen9(rs);
        ss.storeIntelGen9Verdict(Ks);
        const ws = Ks ? null : ss.gpuClassWebGlArm(rs);
        ss.storeGpuClassVerdict(null !== ws && void 0 !== ws && ws);
        const Ls = ss.webGlDefaultFamily(qs);
        if (ss.storeWebGlDefaultFamilyVerdict(Ls), fs && ss.oldIntelDriver(rs)) return Ys("old_intel_driver", qs);
        if ("default" === xs && Ks && ss.intelGen9OnWebGl()) return Ys("intel_gen9", qs);
        if ("default" === xs && null !== ws && ss.gpuClassOnWebGl(ws)) return Ys("gpu_class_webgl", qs);
        if ("default" === xs && Ls) return Ys("gpu_wasm_arm", qs);
        return Ys(Es ? "compatibility_mode" : "none", qs)
      }(ss);
      if (jj(ds.reason)) return {
        backend: "webgpu",
        ...ds
      };
      const xs = "webgl1" === ss.override(),
        fs = "not_requested" === ds.reason && ("override" === ds.source || "claim" === ds.source),
        Bs = !xs && !fs && ss.webgl1First();
      if (!xs && !Bs && ss.webgl2()) return {
        backend: "webgl",
        ...ds
      };
      const Ys = ss.webgl1();
      return 0 === Ys.length ? {
        backend: "webgl1",
        ...ds
      } : Bs && ss.webgl2() ? {
        backend: "webgl",
        ...ds
      } : {
        missing: Ys
      }
    }

    function xj(ss, ds) {
      let {
        source: xs,
        asked: fs
      } = ds;
      return fs || "default" === xs ? (0, Hs.j)(fs, ss.defaultCompatibility) : void 0
    }

    function fj(ss) {
      const ds = ss.override(),
        xs = ss.webGpuSetting(),
        fs = null === ds && !0 !== xs && ss.eK(),
        Bs = null !== ds || null !== xs || fs ? null : ss.claimed(),
        Gs = null !== ds ? "override" : !0 === xs ? "setting" : fs ? "pack" : !1 === xs ? "setting" : null !== Bs ? "claim" : "default",
        Ys = function(ss) {
          return "override" === ss || "setting" === ss
        }(Gs);
      if ("webgl" === ds || "webgl1" === ds || "webgl" === Bs || "setting" === Gs && !1 === xs) return {
        source: Gs,
        asked: Ys,
        refused: "not_requested"
      };
      if (!ss.gpu) return {
        source: Gs,
        asked: Ys,
        refused: "no_webgpu_api"
      };
      const Xs = "default" === Gs && ss.heldBack();
      if (Xs && !ss.windows()) return {
        source: Gs,
        asked: Ys,
        refused: "webgl_holdback"
      };
      const rs = Ys ? null : ss.offAfterLoss("pack" === Gs) ? "off_after_loss" : ss.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== rs ? {
        source: Gs,
        asked: Ys,
        refused: Xs ? "webgl_holdback" : rs
      } : {
        source: Gs,
        asked: Ys,
        heldBack: Xs,
        gpu: ss.gpu
      }
    }

    function Jj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...ts(),
          override: () => hs(!1)
        },
        ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks.isWebKit,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ls;
      try {
        if (!ds()) return !1;
        const fs = fj(ss);
        if (!("gpu" in fs) || fs.heldBack) return !1;
        const Bs = "default" === fs.source ? ns(xs(), "apple", ws.siteUsed) : null;
        return null === Bs || !ss.gpuClassOnWebGl(Bs)
      } catch (fs) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", fs), !1
      }
    }
    let Bj = !1;
    async function Gj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ts();
      if (null === ss) return null;
      const xs = await dj(ds);
      return Bj = !("missing" in xs) && "webgpu" === xs.backend && "claim" === xs.source, "missing" in xs ? xs : {
        ...xs,
        load: ss[xs.backend]
      }
    }
    async function Yj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ts().gpu,
        fs = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== ss.backend) return !1;
      const Bs = Vj(ss, ds, "indirectDraws", "off", "on");
      if (null !== Bs) return Bs;
      if (null !== ss.adapter && (0, is.E)(ss.adapter, fs)) return !0;
      if (null === xs) return !1;
      try {
        var Gs;
        const ss = await (0, bs.j)(xs.requestAdapter({
          powerPreference: "low-power"
        }).then((async ss => (null !== ss && await (0, es.h)(ss), ss))), Wj, `the low-power requestAdapter didn't settle in ${Wj/1e3} s`);
        return (0, is.E)(null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.info) && void 0 !== Gs ? Gs : {}, fs)
      } catch (Ys) {
        return Ys instanceof bs.e
      }
    }

    function Xj(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ks.pageOperatingSystem)();
      if ("webgpu" !== ss.backend) return !1;
      const Bs = Vj(ss, ds, "terrainFetch", "texture", "storage");
      return null !== Bs ? Bs : null !== ss.adapter && ((0, is.u)(ss.adapter, xs) || (0, is.t)(ss.adapter, fs))
    }

    function rj(ss, ds) {
      if ("webgpu" !== ss.backend) return !1;
      const xs = Vj(ss, ds, "skyOrder", "early", "last");
      return null !== xs ? xs : null !== ss.adapter && (0, Gs.e)(ss.adapter.vendor, ss.adapter.architecture) === os
    }

    function Ej(ss, ds) {
      if ("webgpu" !== ss.backend) return !1;
      const xs = Vj(ss, ds, "uploadCopies", "off", "on");
      return null !== xs ? xs : null !== ss.adapter && "powervr_rogue" === (0, Gs.e)(ss.adapter.vendor, ss.adapter.architecture)
    }

    function qj(ss, ds, xs) {
      if ("webgpu" !== ss.backend) return !1;
      const fs = Vj(ss, ds, "sceneDepth", "off", "on");
      return null !== fs ? fs : null !== ss.adapter && (0, is.y)(ss.adapter, xs)
    }

    function Nj(ss, ds) {
      return "webgl" === ss.backend ? Vj(ss, ds, "instancedTerrain", "1", "0") : null
    }

    function Kj(ss, ds) {
      return "webgl" === ss.backend ? Vj(ss, ds, "lifeformFold", "1", "0") : null
    }

    function wj(ss, ds) {
      return "webgpu" !== ss.backend || ds && (null === ss.adapter || !(0, Fs.K)(ss.adapter))
    }

    function Lj(ss, ds, xs, fs) {
      const Bs = new URLSearchParams(ds).get(xs),
        Gs = null !== Bs && void 0 !== Bs ? Bs : null === ss ? null : (0, rs.i)(xs);
      return null !== Gs && fs(Gs) ? (Bj ||= null === Bs && "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Gs) : null
    }

    function Vj(ss, ds, xs, fs, Bs) {
      const Gs = Lj(ss, ds, xs, (ss => ss === fs || ss === Bs));
      return null === Gs ? null : Gs === fs
    }

    function Fj(ss) {
      return null !== ss && "missing" in ss
    }

    function ij(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !uj(),
        xs = arguments.length > 2 ? arguments[2] : void 0;
      return ds ? function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.c,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const fs = "start_failed" === ss || "pipeline_failed" === ss,
            Bs = (0, Us.i)(ss, xs),
            Gs = ds.turnOffWebGpuAfterDeviceLoss(fs ? "visible" : (0, Fs.k)((0, Ls.j)()), fs, Bs);
          return Bj && (0, rs.w)("webgpuLoss"), ds.isWebGpuOffAfterLoss() && "webgpu" === sj(Vs.i.getItem(qs.h)) && Vs.i.removeItem(qs.h), (0, Xs.p)("webgpuloss") && (0, Es.c)((ds => {
            var xs;
            ds.noteWebGpuLoss("wasm", Gs ? ss : `${ss}, which storage didn't keep`, null !== (xs = Bs.message) && void 0 !== xs ? xs : null)
          })), Gs
        } catch {
          return !1
        }
      }(ss, Ys.c, xs) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Oj = "framePacing";

    function pj(ss, ds) {
      const xs = Lj("webgpu" === (null === ds || void 0 === ds ? void 0 : ds.backend) ? ds : null, ss, Oj, (ss => /^\d{1,9}$/.test(ss)));
      return null === xs ? void 0 : Number(xs)
    }

    function uj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === sj(new URLSearchParams(ss).get(qs.d))
      } catch {
        return !1
      }
    }

    function gj(ss) {
      return !!ej(ss) || ss instanceof Error && !(ss instanceof WebAssembly.RuntimeError) && ss.message.startsWith(`${Rs.n.RenderSurfaceUnusable}:`)
    }

    function ej(ss) {
      const {
        name: ds,
        message: xs
      } = null !== ss && void 0 !== ss ? ss : {};
      return "InvalidStateError" === ds && "string" === typeof xs && xs.startsWith("GPUDevice.")
    }

    function Rj(ss) {
      const ds = ss;
      return "function" === typeof ds.TGs && "function" === typeof ds.CGs ? ds : null
    }

    function Sj(ss) {
      return "function" === typeof ss.pV ? ss : null
    }
    const bj = "openRenderer";
    const Wj = 5e3,
      cj = 15e3;

    function Hj(ss, ds, xs, fs, Bs, Gs) {
      return (0, bs.j)(function(ss, ds, xs, fs, Bs, Gs) {
        const Ys = (0, Ws.g)(ss, ds, (() => ss.pV(xs, fs, Bs, Gs.indirectHangs, Gs.storagePullBreaks, Gs.splitPassBreaks, Gs.earlySky, Gs.instancedTerrain, Gs.cellLight, Gs.framesAhead, Gs.webGpuRestores, Gs.bufferCopiesCrash, Gs.khrWarmLinks, Gs.heldFrames, Gs.lifeformFold))),
          {
            firstVertex: Xs
          } = Gs;
        return void 0 === Xs ? Ys : Ys.then((ss => ((0, cs.d)(xs, Xs), ss)))
      }(ss, ds, xs, fs, Bs, Gs), cj, `${Rs.n.RenderSurfaceUnusable}: the renderer didn't open in ${cj/1e3} s`, Uj)
    }
    async function vj(ss, ds, xs, fs, Bs, Gs) {
      if ("function" !== typeof ss.fXs) throw new Error("this core has no set_renderer");
      const Ys = await Hj(ds, bj, xs, Bs, fs, Gs);
      try {
        ss.fXs(Ys)
      } catch (Xs) {
        throw Uj(Ys), Xs
      }
    }

    function Uj(ss) {
      try {
        ss.free()
      } catch {}
    }
  },
  39291: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    const fs = {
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
  39178: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls,
      e: () => Vs,
      h: () => Ks,
      k: () => Ns
    });
    const fs = 2e3,
      Bs = "unavailable";
    let Gs = () => Promise.resolve().then((() => xs(2162))),
      Ys = null,
      Xs = null,
      rs = Es();

    function Es() {
      let ss = () => {};
      return {
        promise: new Promise((ds => {
          ss = () => {
            ds(null)
          }
        })),
        resolve: ss
      }
    }

    function qs() {
      if (null === Ys) {
        const ss = Gs();
        Ys = ss, ss.then((ds => {
          Ys === ss && (Xs = ds)
        }), (() => {
          Ys === ss && (Ys = null)
        }))
      }
      return Ys
    }

    function Ns() {
      qs().catch((() => {}))
    }

    function Ks() {
      rs.resolve()
    }

    function ws(ss, ds, xs, fs) {
      if (null === ss) return {
        errorKind: ds,
        fingerprint: Bs,
        dedupe: `${ds}|${fs}`
      };
      const {
        fingerprint: Gs
      } = ss.clientErrorKey(ds, xs, fs);
      return {
        errorKind: ds,
        fingerprint: Gs,
        dedupe: Gs
      }
    }

    function Ls(ss, ds, xs, fs) {
      return null === Xs ? fs ? (Ns(), ws(null, ss, ds, xs)) : null : ws(Xs, ss, ds, xs)
    }
    async function Vs(ss, ds, xs) {
      let Bs;
      const Gs = new Promise((ss => {
        Bs = setTimeout((() => {
          ss(null)
        }), fs)
      }));
      try {
        return ws(await Promise.race([qs(), Gs, rs.promise]), ss, ds, xs)
      } catch {
        return ws(null, ss, ds, xs)
      } finally {
        clearTimeout(Bs)
      }
    }
  },
  39171: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      BUILT_IN_ANIMATIONS_SITE: () => xj,
      CAMERA_DIRECTOR_SITE: () => Xj,
      CORE_ERRORS_SITE: () => ks,
      EVENT_OVERFLOW_SITE: () => dj,
      FIRST_VIEW_SITE: () => Bj,
      GraphicsLostError: () => Gd,
      JOIN_SITE: () => ns,
      LEAVE_SITE: () => Ms,
      MAIN_THREAD_SITE: () => Gj,
      MODEL_FEED_SITE: () => ts,
      MODEL_POOL_SITE: () => hs,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => qj,
      NON_FATAL_REPORTS_PER_SESSION: () => vj,
      PREVIEW_ANIMATIONS_SITE: () => jj,
      RENDER_RELOAD_SITE: () => sj,
      REQUEST_DEVICE_SITE: () => Yj,
      TEXTURE_NAMES_SITE: () => Ds,
      TEXTURE_PACK_FEED_SITE: () => fj,
      TEXTURE_PACK_SWAP_SITE: () => Jj,
      TurnstilePageError: () => Fd,
      WASM_LOAD_SITE: () => Ps,
      countRenderLost: () => xx,
      crashError: () => Aj,
      crashReportsSettled: () => nj,
      deviceLossFields: () => sd,
      deviceLossWords: () => Dd,
      flushCrashReports: () => kj,
      joinFailureCode: () => Od,
      loadRecoveryCode: () => qd,
      lokiTransport: () => wj,
      modelFailureCode: () => bd,
      readTrap: () => xd,
      renderLoss: () => dx,
      renderReloadMessage: () => sx,
      reportCameraDirectorFault: () => nd,
      reportCoreErrors: () => hj,
      reportCrash: () => zj,
      reportDataLoadFailure: () => Xx,
      reportDisconnect: () => Rd,
      reportDroppedRequiredLimits: () => Kd,
      reportEventOverflow: () => yd,
      reportFirstViewNoTerrain: () => md,
      reportFirstViewUnshown: () => Id,
      reportLightFault: () => Ad,
      reportLoadRecovery: () => Nd,
      reportLoadReload: () => Ld,
      reportMainStall: () => Qd,
      reportMemoryShed: () => ld,
      reportModelFailure: () => Wd,
      reportModelPoolFailure: () => cd,
      reportModelsModuleRetry: () => Hd,
      reportNoBackendRetry: () => rd,
      reportPageJoinFailure: () => ud,
      reportReconnectGaveUp: () => Sd,
      reportRenderRecovery: () => mj,
      reportRenderReload: () => Bx,
      reportReplayFault: () => Pd,
      reportStaleBuildReload: () => Ex,
      reportStoppedCore: () => Jd,
      reportTerrainTextureFailure: () => Gx,
      reportTexturePackFeedLoadFailure: () => Ud,
      reportTexturePackKeptOut: () => Td,
      reportUnstreamedCoreLoad: () => Vd,
      reportUnusedSeat: () => ed,
      reportWorkerLost: () => Zd,
      reportWorkerStartTimeout: () => kd,
      reportWorldgenGaveUp: () => zd,
      reportWorldgenLoadFailure: () => vd,
      reportWorldgenWorkerLost: () => Cd,
      resetCrashReports: () => Mj,
      setCrashAdPreload: () => ej,
      setCrashBackend: () => gj,
      setCrashScreen: () => Oj,
      setCrashTransport: () => Fj,
      showCrash: () => fd,
      showJoinFailure: () => pd,
      showUnsupported: () => Yd,
      unknownSkyWords: () => tj,
      unsupportedCrashScreen: () => Xd,
      warmCrashCounts: () => lj
    });
    var fs = xs(755),
      Bs = xs(133),
      Gs = xs(846),
      Ys = xs(1621),
      Xs = xs(1538),
      rs = xs(2176),
      Es = xs(898),
      qs = xs(2174),
      Ns = xs(5594),
      Ks = xs(39178),
      ws = xs(6603),
      Ls = xs(39184),
      Vs = xs(36472),
      Fs = xs(2893),
      is = xs(36463),
      Os = xs(5770),
      ps = xs(803),
      us = xs(801),
      gs = xs(2899),
      es = xs(8247),
      Rs = xs(1176),
      Ss = xs(39193),
      bs = xs(39219),
      Ws = xs(39226),
      cs = xs(39231),
      Hs = xs(39236),
      vs = xs(39150),
      Us = xs(2822),
      Ts = xs(2827),
      ys = xs(39272),
      Zs = xs(39223),
      Cs = xs(39286),
      As = xs(39299),
      zs = xs(1015),
      as = xs(5115),
      ls = xs(38865),
      os = xs(39117),
      ms = xs(38875),
      Is = xs(39303);
    const Qs = "[bloxd-wasm-client]",
      ks = "coreErrors",
      Ps = "wasmLoad",
      ns = "join",
      Ms = "leave",
      ts = "modelFeed",
      hs = "modelWorkerPool",
      Ds = "textureNames",
      sj = "renderReload",
      jj = "previewAnimations",
      dj = "eventOverflow",
      xj = "builtInAnimations",
      fj = "texturePackFeed",
      Jj = "texturePackSwap",
      Bj = "firstView",
      Gj = "mainThread",
      Yj = "requestDevice",
      Xj = "cameraDirector",
      rj = 300,
      Ej = 64,
      qj = 8;
    let Nj = 0;
    const Kj = new Set,
      wj = (ss, ds) => {
        const xs = Rj[ss.kind],
          fs = {
            backend: pj,
            adPreload: uj
          };
        if (null === xs) return void Lj(ss, ds, fs, null);
        const Bs = (0, Ks.c)(xs, ss.message, ss.code, ss.fatal);
        null === Bs ? Qj("Loki", (async () => {
          Lj(ss, ds, fs, await (0, Ks.e)(xs, ss.message, ss.code))
        })) : Lj(ss, ds, fs, Bs)
      };

    function Lj(ss, ds, xs, fs) {
      let {
        backend: Bs,
        adPreload: Gs
      } = xs;
      const {
        kind: Ys,
        code: rs,
        site: Es,
        fatal: Ns,
        details: Ks
      } = ss;
      if (!Ns)
        if (null === fs || (0, qs.d)(fs.errorKind) || Kj.has(fs.dedupe)) {
          if (Nj >= qj) return;
          Nj++
        } else Kj.add(fs.dedupe);
      const ws = {
        ...Ks,
        kind: Ys,
        code: rs,
        site: Es,
        fatal: String(Ns),
        backend: Bs
      };
      Gs && (ws.adPreload = "true"), null !== fs && (ws.errorKind = fs.errorKind, ws.fingerprint = fs.fingerprint), ds instanceof Error && "string" === typeof ds.stack && (ws.causeStack = ds.stack.slice(0, 2e3)), (0, Xs.Zw)(Aj(ss, ds), ws)
    }
    let Vj = wj;

    function Fj(ss) {
      const ds = Vj;
      return Vj = ss, ds
    }
    let ij = () => {};

    function Oj(ss) {
      const ds = ij;
      return ij = ss, ds
    }
    let pj = "unpicked",
      uj = !1;

    function gj(ss) {
      pj = ss
    }

    function ej(ss) {
      uj = ss
    }
    const Rj = {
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
      Sj = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      bj = new Set(["unstreamedLoad"]),
      Wj = new Set(["linkCensus", "linksReadAfterView"]);

    function cj(ss) {
      return Wj.has(ss) || bj.has(ss)
    }
    let Hj = !1;
    const vj = 20,
      Uj = new Map;
    let Tj = 0,
      yj = 0;
    const Zj = new Set,
      Cj = new Set;

    function Aj(ss, ds) {
      const xs = Object.assign(new Error(`${ss.code}: ${ss.message}`), {
        name: "WasmClientCrash",
        cause: null !== ds && void 0 !== ds ? ds : void 0
      });
      return ds instanceof Error && ds.stack && (xs.stack = ds.stack), xs
    }

    function zj(ss) {
      var ds, fs;
      const {
        kind: Bs,
        code: Gs,
        site: Ys,
        fatal: Xs,
        message: Es,
        error: qs
      } = ss, Ns = !1 !== ss.toTransport && !bj.has(Bs), Ks = !Xs && Ns && !Wj.has(Bs), ws = {
        kind: Bs,
        code: Gs,
        site: Ys,
        fatal: Xs,
        message: Es,
        details: null !== (ds = ss.details) && void 0 !== ds ? ds : {}
      }, Ls = `${Gs}@${Ys}${void 0===ss.instance?"":`#${ss.instance}`}${Xs?"!":""}`, Vs = (null !== (fs = Uj.get(Ls)) && void 0 !== fs ? fs : 0) + 1;
      if (Uj.set(Ls, Vs), 1 === Vs && (cj(Bs) || Ij((() => {
          const ds = ss.countAs;
          void 0 === ds || Zj.has(ds.errorKind) ? (0, rs.m)(Bs, Gs, Es) : (0, rs.i)(ds.errorKind, ds.code, `${ds.error.name}: ${ds.error.message}`)
        }))), void 0 !== ss.countAs && 1 === Vs && oj(ss.countAs), Vs > 1 ? 0 === (Vs & Vs - 1) && Ij((() => {
          console.warn(`${Qs} ${Gs} at ${Ys} reported ${Vs} times`)
        })) : Ks && Tj >= vj ? Ij((() => {
          console.warn(`${Qs} ${Bs} ${Gs} at ${Ys}: ${Es} (not sent: the session's ${vj} went)`, ws.details, null !== qs && void 0 !== qs ? qs : "")
        })) : (Ks && Tj++, function(ss, ds, fs, Bs) {
          var Gs, Ys;
          const {
            kind: Xs,
            code: Es,
            site: qs,
            fatal: Ns,
            message: Ks,
            details: ws
          } = ss;
          Ij((() => {
            (Ns ? console.error : console.warn)(`${Qs} ${Xs} ${Es} at ${qs}: ${Ks}`, ws, null !== ds && void 0 !== ds ? ds : "")
          }));
          const Ls = Sj[Xs],
            Vs = null !== (Gs = null !== (Ys = Rj[Xs]) && void 0 !== Ys ? Ys : Ls) && void 0 !== Gs ? Gs : null;
          Bs || null === Vs || aj((async () => {
            const {
              reportCappedWasmFailure: ds,
              reportUncappedWasmFailure: fs,
              reportWasmFailure: Bs
            } = await xs.e(236).then((() => xs(36458))), Gs = Wj.has(Xs) ? fs : void 0 === Ls ? Bs : ds, Ys = function(ss) {
              let {
                kind: ds,
                site: xs,
                fatal: fs,
                details: Bs
              } = ss;
              if ("crash" !== ds) return;
              return {
                ...Bs,
                site: xs,
                fatal: String(fs)
              }
            }(ss), qs = () => {
              void 0 === Ys ? Gs(Vs, Ks, Es) : Gs(Vs, Ks, Es, Ys)
            };
            cj(Xs) ? (0, rs.e)(qs) : qs()
          }));
          fs && Ij((() => {
            Vj(ss, ds)
          }))
        }(ws, qs, Ns, void 0 !== ss.countAs)), Xs) {
        var Fs;
        const ds = null !== (Fs = ss.screen) && void 0 !== Fs ? Fs : {
          text: (0, As.f)(ws, !0),
          reload: !0,
          stillBlocked: null
        };
        Ij((() => {
          ij(ds)
        }))
      }
      return ws
    }

    function aj(ss) {
      Qj("counts", (async () => {
        const {
          peekVisitSessionId: ds
        } = await Promise.resolve().then((() => xs(1034)));
        null !== ds() && (await ss(), Hj = !0)
      }))
    }

    function lj() {
      Promise.all([Promise.resolve().then((() => xs(1034))), xs.e(236).then((() => xs(36458)))]).catch((ss => {
        console.warn(`${Qs} the counts' modules didn't load ahead`, ss)
      }))
    }

    function oj(ss) {
      Zj.has(ss.errorKind) || (Zj.add(ss.errorKind), aj((async () => {
        const {
          reportClientError: ds
        } = await Promise.resolve().then((() => xs(2156)));
        ds(ss.errorKind, ss.error, ss.code, !0, void 0, ss.fields)
      })))
    }

    function mj(ss, ds) {
      Qj("render_lost", (async () => {
        const [{
          reportClientError: fs
        }, {
          CAPPED_COUNTS_VISIT_CAP: Bs
        }] = await Promise.all([Promise.resolve().then((() => xs(2156))), xs.e(236).then((() => xs(36458)))]);
        fs("render_lost", ds, ss, !0, Bs)
      }))
    }

    function Ij(ss) {
      try {
        ss()
      } catch (ds) {
        try {
          console.warn(`${Qs} could not send a report`, ds)
        } catch {}
      }
    }

    function Qj(ss, ds) {
      try {
        const xs = ds().catch((ds => {
          console.warn(`${Qs} could not send the report to ${ss}`, ds)
        })).finally((() => {
          Cj.delete(xs)
        }));
        Cj.add(xs)
      } catch (xs) {
        console.warn(`${Qs} could not send the report to ${ss}`, xs)
      }
    }
    async function kj(ss) {
      let ds;
      (0, Ks.h)();
      const xs = new Promise((xs => {
        ds = setTimeout(xs, ss)
      }));
      await Promise.race([Pj(), xs]), clearTimeout(ds)
    }
    async function Pj() {
      if (await Promise.allSettled([...Cj]), Hj) try {
        const {
          flushClientAnalyticsEvents: ss
        } = await Promise.resolve().then((() => xs(1826)));
        await ss()
      } catch (ss) {
        console.warn(`${Qs} could not send the counts`, ss)
      }
    }
    async function nj() {
      for (; Cj.size > 0;) await Promise.allSettled([...Cj])
    }

    function Mj() {
      Uj.clear(), Tj = 0, Hj = !1, Nj = 0, Kj.clear(), yj = 0, Zj.clear(), (0, Ls.x)()
    }

    function tj(ss) {
      const ds = "object" === typeof ss && null !== ss ? ss.type : ss;
      return "string" !== typeof ds ? "sky not named" : `sky ${JSON.stringify(Array.from(ds).slice(0,Ej).join(""))}`
    }

    function hj(ss, ds, xs, fs) {
      yj += ds;
      for (const {
          code: Xs,
          detail: rs
        }
        of ss) {
        var Bs, Gs, Ys;
        const ss = (0, ws.ne)(Xs),
          ds = (0, Ls.i)(Xs, rs),
          Es = ds ? "CORE-RenderLinkPending" : `CORE-${ss}`,
          qs = (0, Ls.c)(Xs, rs),
          Ns = null === fs || void 0 === fs ? void 0 : fs(Xs, rs),
          Ks = void 0 !== (null === qs || void 0 === qs ? void 0 : qs.gpuDetails),
          Fs = Ks ? null === (Bs = (0, us.x)()) || void 0 === Bs ? void 0 : Bs.renderer : void 0,
          is = Ks ? ` ${(0,Ls.n)()}` : "",
          Os = Array.from([Fs && `gpu ${(0,Vs.e)(Fs)}`, Ns].filter(Boolean).join("; ")).slice(0, rj).join(""),
          ps = `core error ${ss}${null!==(Gs=null===qs||void 0===qs?void 0:qs.words)&&void 0!==Gs?Gs:""}${is}${Os?`: ${Os}`:""}`,
          gs = {
            errorCode: String(Xs),
            detail: String(rs),
            droppedBefore: String(yj),
            wasmBuild: xs.wasm,
            clientVersion: xs.client,
            ...null === qs || void 0 === qs ? void 0 : qs.gpuDetails,
            ...sd(Xs, rs)
          };
        null !== qs && (0, Ls.t)(qs) ? Ij((() => {
          console.warn(`${Qs} coreError ${Es}: ${ps} (not sent: the session's render warnings of its kind went)`, gs)
        })) : Dj(Xs) ? Ij((() => {
          console.warn(`${Qs} coreError ${Es}: ${ps} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, gs)
        })) : zj({
          kind: ds ? "recovered" : dd(Xs, rs),
          code: Es,
          site: ks,
          fatal: !1,
          message: ps,
          details: gs,
          instance: null !== (Ys = null === qs || void 0 === qs ? void 0 : qs.instance) && void 0 !== Ys ? Ys : jd(Xs, rs)
        })
      }
    }

    function Dj(ss) {
      if (ss !== ws.M.AudioUnknownSound && ss !== ws.M.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: ds,
        lobbyName: xs
      } = (0, Ys.d)();
      return null !== ds && (!!(0, fs.l)(ds) || ss === ws.M.AudioUnknownSound && (0, Bs.i)(ds, xs))
    }

    function sd(ss, ds) {
      if (ss !== ws.M.RenderDeviceLost) return;
      const xs = ds >>> ws.T.LINKS_IN_FLIGHT_SHIFT & ws.T.LINKS_IN_FLIGHT_MAX,
        fs = ds >>> ws.T.OLDEST_LINK_SHIFT & ws.T.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(xs),
        oldestLinkMs: String(fs * ws.T.OLDEST_LINK_UNIT_MS)
      }
    }

    function jd(ss, ds) {
      return ss === ws.M.RenderDeviceLost && 0 !== (ds & ws.T.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function dd(ss, ds) {
      return ss === ws.M.JobsHeapGaveUp ? "meshHeap" : (0, Ls.m)(ss, ds) ? "linksReadAfterView" : (0, Ls.g)(ss, ds) ? "linkCensus" : "coreError"
    }

    function xd(ss) {
      return (0, ls.k)(ss instanceof os.e ? ss.trap : ss, Us.F, Us.kb)
    }

    function fd(ss, ds, xs) {
      return Bd(ss, ds, xs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Jd(ss, ds, xs) {
      return Bd(ss, ds, xs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Bd(ss, ds, xs, fs, Bs) {
      let {
        memoryDetails: Gs = {},
        memoryStep: Ys
      } = fs;
      const {
        code: Xs,
        details: rs,
        message: Es
      } = (0, Ss.M)(ss, ds), qs = [];
      Object.assign(rs, (0, ms.e)(ss.error)), null !== xs && (rs.trapKind = xs.kind, null !== xs.panic && (rs.panic = (0, ls.j)(xs.panic)), xs.refusedBytes > 0 && (rs.refusedAllocation = String(xs.refusedBytes)), qs.push((0, ls.n)(xs.kind, xs.refusedBytes))), void 0 !== Ys && qs.push(`memory=${Ys}`);
      const Ns = ss.error instanceof Gd;
      return Ns && (0, zs.z)(), zj({
        kind: "crash",
        code: Xs,
        site: ss.site,
        fatal: Bs,
        message: [...qs, Es].join("; "),
        details: {
          ...rs,
          ...Gs,
          ...void 0 === Ys ? {} : {
            memoryStep: Ys
          }
        },
        error: ss.error,
        screen: Ns ? Xd("graphicsLost") : void 0
      })
    }
    class Gd extends Error {}

    function Yd(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== ss && (0, zs.z)(), zj({
        kind: "unsupported",
        code: ds,
        site: Ps,
        fatal: !0,
        message: xs,
        details: {
          ...fs,
          cause: ss,
          status: ds
        },
        screen: Xd(ss)
      })
    }

    function Xd(ss) {
      const ds = (0, Gs.s)(ps.siteUsed),
        xs = (0, As.p)(ss, ds),
        fs = "noContext" === ss || "graphicsLost" === ss ? (0, As.l)(ss, ds) : null;
      return {
        text: xs,
        reload: "general:tryAgain" === xs.confirm,
        stillBlocked: fs
      }
    }

    function rd(ss, ds, xs) {
      return zj({
        kind: "recovered",
        code: "reprobed" === ss ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Ps,
        fatal: !1,
        message: xs,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: ds,
          step: ss
        }
      })
    }
    const Ed = 9;

    function qd(ss) {
      const ds = "recovered" === ss.outcome ? "recovered" : "gave_up",
        xs = "load" === ss.step ? `wasm_load_${ds}${ss.oom?"_oom":""}` : `no_context_${ds}`;
      return "recovered" === ss.outcome ? `${xs}_t${Math.min(ss.tries,Ed)}` : "load" === ss.step ? `${xs}_${ss.stage}` : xs
    }

    function Nd(ss) {
      const {
        step: ds,
        outcome: xs,
        tries: fs,
        detail: Bs,
        details: Gs = {}
      } = ss, Ys = "load" === ss.step ? {
        stage: ss.stage,
        ...ss.oom ? {
          oom: "true"
        } : {}
      } : {};
      return zj({
        kind: "recovered",
        code: qd(ss),
        site: Ps,
        fatal: !1,
        message: Bs,
        details: {
          ...Gs,
          step: ds,
          outcome: xs,
          tries: String(fs),
          ...Ys
        }
      })
    }

    function Kd(ss) {
      return zj({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Yj,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ss.join(",")
        }
      })
    }
    const wd = "reload=wasm";

    function Ld(ss, ds, xs) {
      return zj({
        kind: "unsupported",
        code: ds,
        site: Ps,
        fatal: !1,
        message: [wd, xs].join("; "),
        details: {
          cause: ss,
          status: ds,
          fallback: "wasmReload"
        }
      })
    }

    function Vd() {
      const {
        code: ss,
        message: ds
      } = as.b;
      return zj({
        kind: "unstreamedLoad",
        code: ss,
        site: Ps,
        fatal: !1,
        message: ds
      })
    }
    class Fd extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Od(ss) {
      return ss instanceof cs.o ? 0 === ss.code ? "JOIN-matchmake" : `JOIN-${ss.code}` : ss instanceof cs.d ? 0 === ss.code ? `JOIN-${ss.stage}` : `JOIN-${ss.stage}-${ss.code}` : ss instanceof Ws.d ? "JOIN-gameCode" : ss instanceof Fd ? "JOIN-turnstilePage" : ss instanceof cs.D ? "JOIN-trafficCheck" : ss instanceof es.i ? "JOIN-timeout" : "JOIN-network"
    }

    function pd(ss, ds) {
      const xs = (0, ms.k)(ss),
        fs = {
          wasmBuild: ds.wasm,
          clientVersion: ds.client
        },
        Bs = ss instanceof Fd ? {
          text: (0, As.m)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Gs = (0, Hs.c)(ss),
        Ys = "expected" !== Gs;
      return zj({
        kind: "join",
        code: Od(ss),
        site: ns,
        fatal: !0,
        message: xs,
        details: fs,
        error: ss,
        screen: Bs,
        toTransport: Ys,
        instance: Gs
      })
    }

    function ud(ss, ds, xs) {
      var fs;
      const Bs = (0, Hs.c)(ss),
        Gs = {
          cause: (ss instanceof cs.d || ss instanceof cs.o) && null !== (fs = ss.serverText) && void 0 !== fs ? fs : "",
          sinceJoinStart: (0, gs.d)(xs.sinceJoinStartMs),
          game: xs.game,
          ...(0, gs.n)(),
          wasmBuild: ds.wasm,
          clientVersion: ds.client
        };
      return zj({
        kind: "pageJoin",
        code: Od(ss),
        site: ns,
        fatal: !1,
        message: (0, ms.k)(ss),
        details: Gs,
        error: ss,
        toTransport: "unrecognised" === Bs,
        instance: Bs
      })
    }
    const gd = {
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

    function ed(ss, ds) {
      let {
        unused: xs,
        answered: fs,
        mD: Bs
      } = ss;
      const {
        code: Gs,
        message: Ys
      } = gd[xs], Xs = {
        unused: xs,
        answered: String(fs),
        mD: String(Bs),
        wasmBuild: ds.wasm,
        clientVersion: ds.client
      };
      return zj({
        kind: "seat",
        code: Gs,
        site: ns,
        fatal: !1,
        message: Ys,
        details: Xs
      })
    }

    function Rd(ss, ds, xs) {
      var fs;
      let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (fs = ss.name) && void 0 !== fs ? fs : String(ss.code);
      const Gs = {
          closeCode: String(ss.code),
          recognised: String(null !== ss.name),
          closeReason: xs.closeReason,
          sinceJoined: (0, gs.d)(xs.sinceJoinedMs),
          game: xs.game,
          ...(0, gs.n)(),
          wasmBuild: ds.wasm,
          clientVersion: ds.client
        },
        Ys = null === ss.name && !(0, gs.g)(ss.code);
      return zj({
        kind: "disconnect",
        code: Bs,
        site: Ms,
        fatal: !1,
        message: "Left room",
        details: Gs,
        toTransport: Ys
      })
    }

    function Sd(ss, ds) {
      const xs = {
        ...(0, Fs.r)(ss),
        wasmBuild: ds.wasm,
        clientVersion: ds.client
      };
      return zj({
        kind: "disconnect",
        code: `reconnect-${ss.reason}`,
        site: ns,
        fatal: !1,
        message: "Reconnect failed",
        details: xs
      })
    }

    function bd(ss) {
      return ss.error instanceof Ts.g ? `MODEL-${ss.error.status}` : ss.error instanceof ys.k ? "MODEL-ring" : "MODEL-network"
    }

    function Wd(ss, ds) {
      const xs = bd(ss),
        fs = `model file ${ss.file} ${ss.startup?"(startup) ":""}could not load`,
        Bs = {
          file: String(ss.file),
          url: ss.url,
          wasmBuild: ds.wasm,
          clientVersion: ds.client
        };
      return zj({
        kind: ss.startup ? "model" : "modelLate",
        code: xs,
        site: ts,
        fatal: ss.startup,
        message: fs,
        details: Bs,
        error: ss.error
      })
    }

    function cd(ss, ds) {
      const xs = {
        wasmBuild: ds.wasm,
        clientVersion: ds.client
      };
      return zj({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: hs,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: xs,
        error: ss
      })
    }

    function Hd(ss, ds, xs) {
      const fs = {
        delayMs: String(ds),
        wasmBuild: xs.wasm,
        clientVersion: xs.client
      };
      ss instanceof Ts.g && (fs.status = String(ss.status));
      return zj({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: hs,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: fs,
        error: ss
      })
    }

    function vd(ss, ds) {
      const xs = {
        wasmBuild: ds.wasm,
        clientVersion: ds.client
      };
      return zj({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Ss.F,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: xs,
        error: ss
      })
    }

    function Ud(ss, ds) {
      const xs = {
        wasmBuild: ds.wasm,
        clientVersion: ds.client
      };
      return zj({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: fj,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: xs,
        error: ss
      })
    }

    function Td(ss, ds, xs, fs) {
      const Bs = {
        wasmBuild: fs.wasm,
        clientVersion: fs.client
      };
      return zj({
        kind: "texturePackKeptOut",
        code: (0, Ns.g)("wasm", ss, ds),
        site: Jj,
        fatal: !1,
        message: ds.detail,
        details: Bs,
        error: xs
      })
    }

    function yd(ss, ds) {
      const {
        frames: xs,
        acks: fs,
        mask: Bs,
        outcome: Gs
      } = ss, Ys = {
        frames: String(xs),
        acks: String(fs),
        mask: String(Bs),
        outcome: null !== Gs && void 0 !== Gs ? Gs : "resynced",
        wasmBuild: ds.wasm,
        clientVersion: ds.client
      };
      return zj({
        kind: "recovered",
        code: "rejoined" === Gs ? "CORE-eventOverflowRejoin" : "failed" === Gs ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: dj,
        fatal: !1,
        message: `the event buffer refused records in ${xs} frames`,
        details: Ys
      })
    }

    function Zd(ss, ds, xs) {
      return zj({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker was lost`,
        details: {
          reason: ds,
          wasmBuild: xs.wasm,
          clientVersion: xs.client
        }
      })
    }

    function Cd(ss, ds, xs, fs) {
      const Bs = {
          reason: ss,
          pageBuild: fs.build,
          pageAgeMin: String(Math.floor(fs.ageMs / 6e4)),
          wasmBuild: xs.wasm,
          clientVersion: xs.client
        },
        Gs = ds ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return zj({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Ss.F,
        fatal: !1,
        message: Gs,
        details: Bs
      })
    }

    function Ad(ss, ds, xs) {
      const fs = {
        wasmBuild: xs.wasm,
        clientVersion: xs.client
      };
      return zj({
        kind: "recovered",
        code: ss,
        site: Ss.w,
        fatal: !1,
        message: ds,
        details: fs
      })
    }

    function zd(ss, ds) {
      const xs = {
        lastReason: ss,
        wasmBuild: ds.wasm,
        clientVersion: ds.client
      };
      return zj({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Ss.F,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: xs
      })
    }

    function ld(ss, ds, xs) {
      return zj({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Ss.t,
        fatal: !1,
        message: `${(0,vs.A)(ss)}: the session shed load`,
        details: {
          cause: ss,
          ...ds,
          wasmBuild: xs.wasm,
          clientVersion: xs.client
        }
      })
    }

    function od(ss, ds, xs, fs) {
      var Bs, Gs;
      return {
        game: ss,
        cause: ds,
        census: null === xs ? "none" : JSON.stringify(xs),
        gpu: null !== (Bs = null === (Gs = (0, us.x)()) || void 0 === Gs ? void 0 : Gs.renderer) && void 0 !== Bs ? Bs : "",
        browser: (0, Ls.n)(),
        wasmBuild: fs.wasm,
        clientVersion: fs.client
      }
    }

    function md(ss, ds, xs, fs) {
      const Bs = (0, Ls.q)(),
        Gs = {
          ...od(ss, ds, xs, fs),
          renderWarned: String(Bs)
        },
        Ys = `first view drew no whole terrain in ${Zs.d/1e3} s, ${ds}${Bs?", render warned":""}`;
      return zj({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Bj,
        fatal: !1,
        message: Ys,
        details: Gs
      })
    }

    function Id(ss, ds, xs, fs, Bs) {
      const Gs = {
          ...od(ss, xs.cause, fs, Bs),
          waitedMs: String(Math.round(ds.waitedMs)),
          visibleMs: String(Math.round(ds.visibleMs)),
          drawnMs: String(Math.round(ds.drawnMs)),
          frames: String(ds.frames),
          renderPending: String(xs.renderPending),
          viewWait: null === xs.wait ? "none" : xs.wait.slice(0, 6).join(",")
        },
        Ys = (0, bs.h)(ds, xs);
      return zj({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Bj,
        fatal: !1,
        message: Ys,
        details: Gs
      })
    }

    function Qd(ss, ds, xs, fs, Bs) {
      const Gs = (0, is.e)(),
        Ys = (0, is.d)(ss, ds, xs, fs, Gs),
        Xs = {
          gpuModel: Gs,
          wasmBuild: Bs.wasm,
          clientVersion: Bs.client
        };
      return zj({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Gj,
        fatal: !1,
        message: Ys,
        details: Xs
      })
    }

    function kd(ss, ds, xs) {
      return zj({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker did not start`,
        details: {
          waitedMs: String(Math.round(ds)),
          wasmBuild: xs.wasm,
          clientVersion: xs.client
        }
      })
    }

    function Pd(ss, ds, xs) {
      return zj({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ss,
        fatal: !1,
        message: `the replay's ${ss} failed`,
        details: {
          wasmBuild: xs.wasm,
          clientVersion: xs.client
        },
        error: ds
      })
    }

    function nd(ss, ds) {
      const xs = {
          wasmBuild: ds.wasm,
          clientVersion: ds.client
        },
        fs = ss instanceof Error ? ss.message : String(ss);
      return zj({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Xj,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: xs,
        instance: fs,
        error: ss
      })
    }
    const Md = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function td(ss) {
      if (0 === ss) return "none";
      const ds = [60, 600, 3600].find((ds => ss < ds));
      return void 0 === ds ? "ge3600" : `lt${ds}`
    }

    function hd(ss, ds) {
      return null === ss ? "unbound" : (0, Os.j)(ds - ss)
    }

    function Dd(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (ss & ws.T.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ss & ws.T.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Vs.e)(td(ss&ws.T.FRAMES))}`, `up ${(0,Vs.e)(hd(ds,xs))}`].filter(Boolean).join(", ")
    }

    function sx(ss, ds, xs) {
      const fs = "lost" === ds && void 0 !== xs ? ` (${xs})` : "";
      return `the ${ss} ${Md[ds]}${fs}`
    }
    const jx = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function dx(ss, ds, xs, fs) {
      var Bs;
      let {
        restoreLost: Gs = !1,
        adapterRemembered: Ys = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const rs = null === xs || void 0 === xs ? void 0 : xs.message,
        Es = "pipeline_failed" === ds ? ds : xs instanceof Rs.e ? "timeout" : (0, Os.r)("frames_refused" === ds, "string" === typeof rs ? rs : ""),
        qs = null === fs.boundAtMs ? "unbound" : `up${(0,Os.g)(Xs-fs.boundAtMs)}`,
        Ns = null === fs.adapter ? "no adapter" : (0, Os.n)(fs.adapter),
        Ks = `${!0===fs.indirectHangs?" ih":""}${!0===fs.restoresSkipped?" nr":""}${Gs?" rl":""}${Ys?" ar":""}`,
        ws = `${Es} ${(0,Rs.h)()?"hidden":"visible"} ${qs}${Ks} ${Ns}`;
      if ("webgpu" !== ss || "lost" !== ds && "frames_refused" !== ds) return {
        detail: ws,
        count: void 0
      };
      return {
        detail: ws,
        count: {
          errorKind: "render_lost",
          error: new Error(ws),
          code: (0, Os.A)(Es, null !== (Bs = fs.boundAtMs) && void 0 !== Bs ? Bs : Xs, Xs).code,
          fields: {
            renderBackend: Is.d.webgpu
          }
        }
      }
    }

    function xx(ss, ds, xs) {
      const {
        count: fs
      } = dx("webgpu", ss, ds, xs);
      void 0 !== fs && oj(fs)
    }
    const fx = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Jx(ss) {
      var ds;
      return null !== (ds = ss instanceof Error ? ss.reason : void 0) && void 0 !== ds ? ds : ""
    }

    function Bx(ss, ds, fs) {
      var Bs, Gs, Ys, Xs, rs;
      let {
        from: qs,
        cause: Ns = "lost",
        restoreLost: Ks = !1,
        adapterRemembered: ws = !1,
        error: Fs,
        context: is = jx,
        session: us = fx
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: es,
        count: Rs
      } = dx(ss, Ns, Fs, is, {
        restoreLost: Ks,
        adapterRemembered: ws
      }, gs), Ss = {
        reloadFrom: null !== qs && void 0 !== qs ? qs : "",
        losses: String(ds),
        cause: Ns,
        detail: es,
        vendor: null !== (Bs = null === (Gs = is.adapter) || void 0 === Gs ? void 0 : Gs.vendor) && void 0 !== Bs ? Bs : "",
        architecture: null !== (Ys = null === (Xs = is.adapter) || void 0 === Xs ? void 0 : Xs.architecture) && void 0 !== Ys ? Ys : "",
        indirectHangs: String(is.indirectHangs),
        restoresSkipped: String(is.restoresSkipped),
        restoreLost: String(Ks),
        adapterRemembered: String(ws),
        lossReason: Jx(Fs),
        samples: String(us.samples),
        sunShadows: String(us.sunShadows),
        renderDistance: String(us.renderDistance),
        gpuFamily: null !== (rs = (0, Es.d)()) && void 0 !== rs ? rs : "",
        browser: (0, Ls.n)(),
        siteUsed: ps.siteUsed,
        wasmBuild: fs.wasm,
        clientVersion: fs.client
      }, bs = "webgpu" !== ss && void 0 !== qs ? function(ss, ds, xs, fs) {
        return `: ${ss}, ${ds?"restore lost":"not restored"}, up ${(0,Vs.e)(hd(xs,fs))}`
      }(qs, Ks, is.boundAtMs, gs) : "", Ws = `${sx(ss,Ns)}${bs}`, cs = zj({
        kind: "recovered",
        code: "CORE-renderLost",
        site: sj,
        fatal: !1,
        message: Ws,
        details: Ss,
        error: Fs,
        countAs: Rs
      });
      return Qj("ga", (async () => {
        const {
          logError: ds
        } = await Promise.resolve().then((() => xs(4644))), fs = `${Os.e["webgpu"===ss?"WebGPU":"WebGL2"]}\n Error: ${es}`;
        ds("warning", fs), ds("error", fs)
      })), cs
    }

    function Gx(ss, ds) {
      var xs, fs;
      const Bs = null === ss.name ? "TEXTURE-sources" : null === ss.url ? "TEXTURE-nourl" : ss.error instanceof Cs.d ? `TEXTURE-${ss.error.status}` : "TEXTURE-network",
        Gs = null === ss.name ? "terrain textures could not load" : `terrain texture ${ss.name} could not load`,
        Ys = {
          texture: null !== (xs = ss.name) && void 0 !== xs ? xs : "",
          url: null !== (fs = ss.url) && void 0 !== fs ? fs : "",
          wasmBuild: ds.wasm,
          clientVersion: ds.client
        };
      return zj({
        kind: "terrainTexture",
        code: Bs,
        site: Ss.E,
        fatal: !1,
        message: Gs,
        details: Ys,
        error: ss.error
      })
    }
    const Yx = {
      previewAnimations: {
        site: jj,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: xj,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Xx(ss, ds, xs, fs) {
      const {
        site: Bs,
        prefix: Gs,
        name: Ys
      } = Yx[ss], {
        stage: Xs,
        error: rs
      } = xs;
      return zj({
        kind: ss,
        code: "decode" === Xs ? null === rs ? `${Gs}-decode` : `${Gs}-trap` : rs instanceof Ts.g ? `${Gs}-${rs.status}` : `${Gs}-network`,
        site: Bs,
        fatal: !1,
        message: "decode" === Xs ? `${Ys} did not decode` : `${Ys} could not load`,
        details: {
          url: ds,
          wasmBuild: fs.wasm,
          clientVersion: fs.client
        },
        error: rs
      })
    }
    const rx = "staleBuild";

    function Ex(ss, ds, xs) {
      const fs = {
          failedSite: ss.site,
          url: ss.url,
          from: ss.from,
          sameBuild: String(ss.from === ds),
          reloadMs: String(Math.max(0, Date.now() - ss.at)),
          wasmBuild: xs.wasm,
          clientVersion: xs.client
        },
        Bs = `reloaded into a newer build after ${ss.site} failed to load: ${ss.error}`;
      return zj({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: rx,
        fatal: !1,
        message: Bs,
        details: fs
      })
    }
  },
  39223: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => Bs,
      f: () => Ys,
      j: () => rs
    });
    var fs = xs(6612);
    const Bs = 3e4,
      Gs = 900;

    function Ys(ss, ds) {
      const xs = null === ss ? 0 : ds - ss;
      return xs <= Gs ? xs : 0
    }
    class Xs {
      constructor(ss) {
        this.iE = ss, this.waitedMs = 0, this.lastMs = null
      }
      frame(ss, ds) {
        return !!ds || (this.waitedMs += Ys(this.lastMs, ss), this.lastMs = ss, !(this.waitedMs < Bs) && (this.iE(), !0))
      }
    }

    function rs(ss, ds) {
      return 0 === (ss & fs.bb.ChunkRequested) ? "no_chunk_request" : 0 === (ss & fs.bb.ChunkStored) ? "chunk_not_stored" : 0 === (ss & fs.bb.MeshLanded) ? "not_meshed" : null === ds ? "no_frame_drawn" : 0 === ds.terrainParts ? "no_terrain_parts" : ds.terrainCompiling > 0 ? "terrain_compiling" : ds.terrainOpaque + ds.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39219: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs,
      e: () => Ys,
      h: () => qs
    });
    var fs = xs(849),
      Bs = xs(39223);
    const Gs = ["view", "startup", "skipped"];

    function Ys(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      return 0 === ss.clientWidth || 0 === ss.clientHeight || 0 === ds.width || 0 === ds.height
    }

    function Xs(ss) {
      if (null === ss) return "none";
      const [ds, xs, fs, Bs] = ss, Gs = [
        ["link", ds],
        ["terrain", xs],
        ["er", fs],
        ["other", Bs]
      ];
      let Ys = "none",
        Xs = 0;
      for (const [rs, Es] of Gs) Es > Xs && (Ys = rs, Xs = Es);
      return Ys
    }
    class rs {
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
      playerChunk(ss, ds) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ss, ds || this.pageShown(ss))
      }
      pageShown(ss) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ss, this.gap.restart(ss))
      }
      animationFrame(ss, ds, xs) {
        !this.open || null === this.visibleFromMs || ss <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === ds ? this.gap.paced() : "skipped" === ds ? this.undrawn.skipped++ : "none" === ds && this.undrawn[xs ? "startup" : "view"]++)
      }
      frame(ss) {
        this.open && (this.drawnMs += (0, Bs.f)(this.lastFrameMs, ss), this.lastFrameMs = ss, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ss, ds) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const xs = null === this.visibleFromMs ? null : this.gap.words(!1, ds);
        return this.gap.stop(), {
          end: ss,
          waitedMs: Math.max(ds - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(ds - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: xs
        }
      }
    }

    function Es(ss) {
      return ss < 5e3 ? "brief" : ss < 15e3 ? "short" : ss < 6e4 ? "long" : "very_long"
    }

    function qs(ss, ds) {
      var xs, Bs;
      const Ys = [...null === ss.page ? [] : ss.page.split(" "), ...Gs.filter((ds => ss.undrawn[ds] > 0)).map((ss => `undrawn:${ss}`)), ...ds.canvasEmpty ? ["canvas:empty"] : []],
        rs = [
          ["", `first view unshown, ${ds.cause}, ended ${ss.end}`],
          [", ", 0 === ss.visibleMs ? "visible none" : `visible ${Es(ss.visibleMs)}`],
          [", ", 0 === ss.frames ? "no frames" : `drew ${Es(ss.drawnMs)}`], ...Ys.map(((ss, ds) => [0 === ds ? ", " : " ", ss])), [", ", `waited ${Es(ss.waitedMs)}`],
          [", ", ds.bound ? "bound" : "unbound"], ...ds.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", ds.startupLoaded ? "startup in" : "startup out"],
          [", ", ds.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${Xs(ds.wait)}${(null!==(xs=null===(Bs=ds.wait)||void 0===Bs?void 0:Bs[4])&&void 0!==xs?xs:0)>0?" gapped":""}`]
        ];
      let qs = "";
      for (const [Gs, Xs] of rs) {
        const ss = qs + Gs + Xs;
        if (ss.length > fs.eb) break;
        qs = ss
      }
      return qs
    }
  },
  39226: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      e: () => is,
      g: () => Vs,
      j: () => Fs,
      n: () => Ks,
      q: () => ws,
      r: () => qs,
      t: () => Ns,
      u: () => Ls
    });
    class fs extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let Bs = null,
      Gs = null,
      Ys = null;
    const Xs = [];
    let rs = null;

    function Es(ss, ds) {
      try {
        ss(ds)
      } catch (xs) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", xs)
      }
    }

    function qs() {
      return rs
    }

    function Ns(ss) {
      Xs.push(ss), null !== rs && Es(ss, rs)
    }

    function Ks(ss) {
      return Bs ??= Promise.all([xs.e(92), xs.e(123), xs.e(95), xs.e(176), xs.e(99), xs.e(242), xs.e(281), xs.e(122), xs.e(266), xs.e(140), xs.e(269), xs.e(102), xs.e(334), xs.e(241), xs.e(335), xs.e(101), xs.e(55), xs.e(191), xs.e(229), xs.e(114), xs.e(141), xs.e(307), xs.e(76)]).then((() => xs(45591))).then((ds => {
        ds.loadAudio(ss), rs = ds;
        for (const ss of Xs) Es(ss, ds);
        return ds
      })).catch((ss => {
        throw Bs = null, ss
      })), Bs
    }
    async function ws(ss, ds) {
      try {
        const xs = await Ks(ss);
        await xs.loadClientGame(ds)
      } catch (xs) {
        throw new fs(xs)
      }
    }

    function Ls(ss, ds) {
      Gs = {
        running: ss,
        shell: ds
      }
    }

    function Vs() {
      return Ys
    }
    async function Fs(ss) {
      const ds = Gs;
      if ((null === ds || void 0 === ds ? void 0 : ds.running) !== ss) throw new Error("the core's session has ended");
      const xs = await Ks(ds.shell.audio).catch((ss => {
        throw new fs(ss)
      }));
      if (null !== Ys) return Ys;
      if (Gs !== ds || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ys = xs.startGameHost(ss, ds.shell), null === Ys) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ys
    }

    function is() {
      null !== Ys && (null !== rs ? rs.endGameHost(Ys) : Ys.closeGame()), Ys = null, Gs = null
    }
  },
  39108: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    const fs = {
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
  39231: (ss, ds, xs) => {
    xs.d(ds, {
      D: () => Ns,
      F: () => Xs,
      d: () => Es,
      h: () => Gs,
      j: () => Ys,
      l: () => Bs,
      o: () => ws,
      r: () => qs,
      v: () => rs,
      z: () => Ks
    });
    var fs = xs(2203);
    const Bs = new Uint8Array([12]),
      Gs = 2e3,
      Ys = 257;

    function Xs(ss) {
      const ds = new Uint8Array(4);
      return new DataView(ds.buffer).setUint32(0, ss, !0), ds
    }
    class rs extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Es extends Error {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ss), this.stage = ds, this.code = xs, this.serverText = fs, this.socketOpened = Bs, this.name = "JoinError"
      }
    }
    class qs extends Error {
      constructor(ss) {
        super(ss), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Ns extends Error {
      constructor(ss) {
        super((0, fs.d)(ss), {
          cause: ss
        }), this.name = "TrafficCheckError"
      }
    }
    class Ks extends Error {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ss, {
          cause: xs
        }), this.networkLost = ds, this.httpStatus = fs, this.name = "SeatRequestError"
      }
    }
    class ws extends Error {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.code = ds, this.serverText = xs, this.name = "MatchmakeError"
      }
    }
  },
  39236: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ws,
      c: () => Ks,
      d: () => Ls
    });
    var fs = xs(4154),
      Bs = xs(2899),
      Gs = xs(39238),
      Ys = xs(8247),
      Xs = xs(39244),
      rs = xs(39231),
      Es = xs(39250);
    const qs = "seat reservation expired.",
      Ns = "early_leave";

    function Ks(ss) {
      if (ss instanceof Ys.i) return "expected";
      if (ss instanceof rs.z) return ss.networkLost ? "expected" : "unrecognised";
      if (ss instanceof rs.d) {
        if ("closed" === ss.stage && (0 === ss.code || (0, Bs.g)(ss.code))) return "expected";
        if ("roomError" === ss.stage && (ss.serverText === qs || ss.serverText === Ns)) return "expected"
      }
      return ss instanceof rs.d || ss instanceof rs.o ? null === (0, Xs.d)(ss.code).name ? "unrecognised" : "known" : (0, fs.g)(ss) ? "expected" : ss instanceof rs.D || ss instanceof Es.d ? "known" : "unrecognised"
    }

    function ws(ss) {
      return ss instanceof Ys.i ? "timedOut" : "expected" !== Ks(ss) || (0, fs.g)(ss) || ss instanceof rs.d && 1001 === ss.code ? void 0 : "failed"
    }

    function Ls(ss) {
      return ss instanceof rs.d && "attach" !== ss.stage ? (0, Gs.c)(ss, "closed" !== ss.stage || ss.socketOpened ? "socket" : "socket_unopened") : ss instanceof rs.z ? {
        at: "seat_lost",
        code: ss.httpStatus
      } : ss instanceof rs.o || ss instanceof Ys.i ? (0, Gs.c)(ss, ss instanceof Ys.i ? ss.leg : "seat") : void 0
    }
  },
  39257: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => qs,
      g: () => Ks,
      k: () => Ns
    });
    var fs = xs(31);
    const Bs = "wasmJoinWarm",
      Gs = 8,
      Ys = 64;

    function Xs(ss) {
      return "number" === typeof ss && Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }

    function rs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        game: ds,
        codes: xs
      } = ss;
      return "string" === typeof ds && "" !== ds && Array.isArray(xs) && xs.every(Xs)
    }

    function Es(ss) {
      const ds = ss.getItem(Bs);
      return Array.isArray(ds) ? ds.filter(rs).slice(0, Gs) : []
    }

    function qs(ss) {
      var ds;
      const xs = Es(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.i),
        Bs = null === ss ? xs[0] : xs.find((ds => ds.game === ss));
      return Uint32Array.from(null !== (ds = null === Bs || void 0 === Bs ? void 0 : Bs.codes.slice(0, Ys)) && void 0 !== ds ? ds : [])
    }

    function Ns() {
      var ss, ds;
      return null !== (ss = null === (ds = Es(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fs.i)[0]) || void 0 === ds ? void 0 : ds.game) && void 0 !== ss ? ss : null
    }

    function Ks(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs.i;
      const rs = Array.from(ds).filter(Xs).slice(0, Ys);
      if ("" === ss || 0 === rs.length) return;
      const qs = Es(xs).filter((ds => ds.game !== ss));
      xs.setItem(Bs, [{
        game: ss,
        codes: rs
      }, ...qs].slice(0, Gs))
    }
  },
  39272: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      e: () => Es,
      g: () => ws,
      k: () => Ns
    });
    var fs = xs(2827),
      Bs = xs(6603),
      Gs = xs(39277),
      Ys = xs(39280),
      Xs = xs(38875);
    const rs = 395,
      Es = 2147483648,
      qs = new Uint8Array(0);
    class Ns extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Ks extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class ws {
      constructor(ss, ds, xs) {
        var fs, Bs, Ys, Xs;
        let rs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ss, this.build = ds, this.onFailure = xs, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.KE = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (fs = rs.fetchFile) && void 0 !== fs ? fs : ss => (0, Gs.m)(ss), this.onWritten = null !== (Bs = rs.onWritten) && void 0 !== Bs ? Bs : null, this.onTaken = null !== (Ys = rs.onTaken) && void 0 !== Ys ? Ys : null, this.onPackFileFailed = null !== (Xs = rs.onPackFileFailed) && void 0 !== Xs ? Xs : null, this.startupLeft = new Set(ss.startup);
        for (const Gs of ss.startup) this.request(Gs)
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
        const ds = this.pending.get(ss);
        if (!0 === (null === ds || void 0 === ds ? void 0 : ds.ask)) return;
        const xs = this.WE(ss, !0);
        xs.recheck = void 0 !== ds;
        const fs = this.drawn.get(ss);
        if (void 0 !== fs) return xs.er = !0, xs.recheck = !0, void this.fetch(ss, xs, fs);
        this.fetchWanted(ss, xs)
      }
      async refresh() {
        const ss = ++this.refreshes,
          ds = new Set;
        for (const Ys of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ss of Ys) 0 === (ss & Gs.i) && ds.add(ss);
        const xs = [...ds];
        let fs;
        try {
          fs = await Promise.all(xs.map((ss => this.wanted(ss))))
        } catch {
          return null
        }
        if (ss !== this.refreshes) return null;
        const Bs = {
          resent: 0,
          refetched: 0,
          delivered: xs.filter((ss => this.drawn.has(ss))).length
        };
        return xs.forEach(((ss, ds) => {
          const {
            url: xs,
            inPlaceOf: Gs
          } = fs[ds], Ys = this.pending.get(ss);
          if (void 0 !== Ys) {
            if (Ys.er || void 0 === Ys.url) return void(Ys.recheck = !0);
            if (Ys.url === xs) return;
            Bs.refetched++;
            const ds = this.WE(ss, Ys.ask);
            return ds.recheck = Ys.recheck, void this.fetch(ss, ds, xs, Gs)
          }
          const Xs = this.written.get(ss);
          void 0 === Xs ? this.drawn.get(ss) !== (null !== xs && void 0 !== xs ? xs : void 0) && (Bs.resent++, this.fetch(ss, this.WE(ss, !1), xs, Gs)) : Xs.url !== (null !== xs && void 0 !== xs ? xs : "") && (Xs.attempt.recheck = !0)
        })), Bs
      }
      taken(ss, ds) {
        const xs = new Set,
          fs = new Set;
        for (const Bs of Array.from(ds)) 0 === (Bs & Es) ? xs.add(Bs) : fs.add((Bs & ~Es) >>> 0);
        for (const [Bs, Gs] of this.written) Gs.seq > ss || (this.written.delete(Bs), xs.has(Gs.seq) ? this.refusedFile(Bs, Gs) : this.takenFile(Bs, Gs, !Gs.empty && !fs.has(Gs.seq)))
      }
      takenFile(ss, ds, xs) {
        const {
          attempt: fs
        } = ds;
        if (xs) {
          var Bs;
          this.drawn.set(ss, ds.url), this.undrawn.delete(ss), void 0 !== fs.inPlaceOf ? this.refusedPack.set(ss, fs.inPlaceOf) : fs.er || this.refusedPack.delete(ss), null === (Bs = this.onTaken) || void 0 === Bs || Bs.call(this, ss, !0);
          const xs = this.pending.get(ss);
          if (!0 === (null === xs || void 0 === xs ? void 0 : xs.er) && xs.url !== ds.url) {
            const xs = this.WE(ss, !0);
            xs.er = !0, xs.recheck = !0, this.fetch(ss, xs, ds.url)
          }
        } else {
          var Gs;
          this.drawn.has(ss) || this.undrawn.add(ss), null === (Gs = this.onTaken) || void 0 === Gs || Gs.call(this, ss, !1)
        }
        fs.recheck && this.resendIfChanged(ss)
      }
      refusedFile(ss, ds) {
        var xs, fs;
        if (null === (xs = this.onTaken) || void 0 === xs || xs.call(this, ss, !1), this.refusedPack.set(ss, ds.url), this.pending.has(ss)) return void(null === (fs = this.onPackFileFailed) || void 0 === fs || fs.call(this, ss, Ls(ds.url)));
        const Bs = this.WE(ss, ds.attempt.ask);
        Bs.recheck = ds.attempt.recheck, this.afterRefusal(ss, Bs, ds.url)
      }
      async afterRefusal(ss, ds, xs) {
        var fs;
        let Bs;
        try {
          Bs = await this.wanted(ss)
        } catch (Gs) {
          return void(this.pending.get(ss) === ds && this.giveUp(ss, ds, xs, Gs))
        }
        this.pending.get(ss) === ds && (Bs.inPlaceOf !== xs ? ds.ask || (null !== (fs = Bs.url) && void 0 !== fs ? fs : void 0) !== this.drawn.get(ss) ? this.fetch(ss, ds, Bs.url, Bs.inPlaceOf) : this.pending.delete(ss) : this.fallBack(ss, ds, xs, Ls(xs)))
      }
      WE(ss, ds) {
        const xs = {
          url: void 0,
          ask: ds,
          er: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ss, xs);
        for (let fs = this.ready.length - 1; fs >= 0; fs--) this.ready[fs].file === ss && this.ready.splice(fs, 1);
        return xs
      }
      async wanted(ss) {
        const ds = await this.files.url(ss);
        return null !== ds && this.refusedPack.get(ss) === ds ? {
          url: await this.files.shippedUrl(ss),
          inPlaceOf: ds
        } : {
          url: ds,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ss, ds) {
        const xs = this.files.url(ss);
        xs instanceof Promise ? xs.then((xs => {
          this.fetchFound(ss, ds, xs)
        }), (xs => {
          this.pending.get(ss) === ds && this.giveUp(ss, ds, "", xs)
        })) : this.fetchFound(ss, ds, xs)
      }
      fetchFound(ss, ds, xs) {
        null !== xs && this.refusedPack.get(ss) === xs ? Promise.resolve(this.files.shippedUrl(ss)).then((fs => {
          this.fetch(ss, ds, fs, xs)
        }), (fs => {
          this.pending.get(ss) === ds && this.giveUp(ss, ds, xs, fs)
        })) : this.fetch(ss, ds, xs)
      }
      fetch(ss, ds, xs, fs) {
        this.pending.get(ss) === ds && (ds.url = xs, ds.inPlaceOf = fs, null !== xs ? this.load(ss, ds, xs) : this.buildFile(ss, ds, "", qs))
      }
      load(ss, ds, xs) {
        const fs = this.KE.get(ss);
        (null === fs || void 0 === fs ? void 0 : fs.url) !== xs ? this.fetchFile(xs).then((fs => {
          var Bs, Gs;
          this.pending.get(ss) === ds && (this.keptTotal += fs.byteLength - (null !== (Bs = null === (Gs = this.KE.get(ss)) || void 0 === Gs ? void 0 : Gs.glb.byteLength) && void 0 !== Bs ? Bs : 0), this.KE.set(ss, {
            url: xs,
            glb: fs
          }), this.buildFile(ss, ds, xs, fs))
        }), (fs => {
          this.pending.get(ss) === ds && this.fallBack(ss, ds, xs, fs)
        })) : this.buildFile(ss, ds, xs, fs.glb)
      }
      buildFile(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ys = fs.byteLength > 0 && (0, Gs.p)(xs) ? (ss | Gs.e) >>> 0 : ss;
        this.queueRecord(ss, ds, xs, fs, this.build(Ys, fs), Bs)
      }
      queueRecord(ss, ds, xs, fs, Gs, Xs) {
        Gs.then((Gs => {
          if (this.pending.get(ss) !== ds) return;
          if (Bs.u + (0, Bs.Fe)(Gs.byteLength) > Bs.Sc) return void this.ringRefused(ss, ds, xs, new Ns(`${Vs(xs)}'s record is ${Gs.byteLength-Ys.b} bytes, past the cmd ring's ${Bs.Sc}`), Xs);
          const rs = {
            file: ss,
            url: xs,
            payload: Gs,
            glb: fs,
            attempt: ds
          };
          Xs ? this.ready.unshift(rs) : this.ready.push(rs)
        }))
      }
      async fallBack(ss, ds, xs, fs) {
        var Bs;
        let Gs = null,
          Ys = fs;
        try {
          Gs = await this.files.shippedUrl(ss)
        } catch (Xs) {
          Ys = Xs
        }
        this.pending.get(ss) === ds && (null !== Gs && Gs !== xs ? (null === (Bs = this.onPackFileFailed) || void 0 === Bs || Bs.call(this, ss, fs), ds.ask || this.drawn.get(ss) !== Gs ? (ds.url = Gs, ds.inPlaceOf = xs, this.load(ss, ds, Gs)) : this.pending.delete(ss)) : this.giveUp(ss, ds, xs, Ys))
      }
      ringRefused(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Gs.p)(xs) ? this.fallBack(ss, ds, xs, fs): this.giveUp(ss, ds, xs, fs, Bs)
      }
      giveUp(ss, ds, xs, Bs) {
        let Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ss,
          url: Vs(xs),
          error: Bs,
          startup: this.startupLeft.has(ss)
        }), ds.ask || !this.drawn.has(ss) ? (0, fs.V)(Bs) ? this.queueRecord(ss, ds, xs, qs, Promise.resolve((0, Ys.l)(ss, (0, Xs.k)(Bs))), Gs) : this.buildFile(ss, ds, xs, qs, Gs) : this.pending.delete(ss)
      }
      async resendIfChanged(ss) {
        var ds;
        if (0 !== (ss & Gs.i)) return;
        let xs;
        try {
          xs = await this.wanted(ss)
        } catch {
          return
        }(null !== (ds = xs.url) && void 0 !== ds ? ds : void 0) === this.drawn.get(ss) || this.pending.has(ss) || this.written.has(ss) || this.fetch(ss, this.WE(ss, !1), xs.url, xs.inPlaceOf)
      }
      drain(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ss) return;
        let xs = 0,
          fs = 0;
        for (; fs < this.ready.length && xs < 262144;) {
          const Xs = this.ready[fs];
          if (this.written.has(Xs.file)) {
            fs++;
            continue
          }
          const qs = this.nextSeq;
          new DataView(Xs.payload.buffer, Xs.payload.byteOffset, Xs.payload.byteLength).setUint32(Ys.f, qs, !0);
          const Ks = Xs.attempt.er && Xs.glb.byteLength > 0 && this.drawn.get(Xs.file) === Xs.url;
          if (ss(rs, Ks ? 1 : 0, Xs.payload)) {
            if (this.nextSeq = qs >= Es - 1 ? 1 : qs + 1, this.ready.splice(fs, 1), xs += Xs.payload.byteLength, this.pending.delete(Xs.file), this.startupLeft.delete(Xs.file), this.written.set(Xs.file, {
                seq: qs,
                url: Xs.url,
                empty: 0 === Xs.glb.byteLength,
                attempt: Xs.attempt
              }), Xs.glb.byteLength > 0) try {
              var Bs;
              null === (Bs = this.onWritten) || void 0 === Bs || Bs.call(this, Xs.file, Xs.glb)
            } catch (Gs) {
              console.warn("ModelFeed: reading the file's images failed", Gs)
            }
          } else {
            if (null === ds || 0 === Xs.glb.byteLength || ds(Xs.payload.byteLength)) return;
            this.ready.splice(fs, 1);
            const ss = new Ns(`${Vs(Xs.url)}'s record is ${Xs.payload.byteLength-Ys.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Xs.file, Xs.attempt, Xs.url, ss, !0)
          }
        }
      }
    }

    function Ls(ss) {
      return new Ks(`presentation refused ${Vs(ss)}`)
    }

    function Vs(ss) {
      return ss.startsWith("data:") ? `${ss.slice(0,Math.min(Math.max(ss.indexOf(","),5),64))},...` : ss
    }
  },
  39277: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      i: () => Gs,
      m: () => qs,
      p: () => Xs,
      t: () => Es,
      v: () => rs
    });
    var fs = xs(2827),
      Bs = xs(5090);
    const Gs = 2147483648,
      Ys = 1073741824;

    function Xs(ss) {
      return ss.startsWith("data:")
    }

    function rs(ss) {
      let {
        onTableFailed: ds,
        packUrl: xs
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const fs = Es();
      fs.catch((ss => {
        null === ds || void 0 === ds || ds(ss)
      }));
      const Bs = async ds => (await fs).fileUrl((ds & ~Gs) >>> 0, ss);
      return {
        startup: [],
        url: async ss => {
          if (xs && 0 === (ss & Gs)) {
            const ds = await fs,
              Bs = ds.filePackName(ss),
              Gs = null === Bs || "lifeform" === ds.fileSource(ss) ? null : xs(Bs);
            if (null !== Gs) return Gs
          }
          return Bs(ss)
        },
        shippedUrl: Bs
      }
    }

    function Es() {
      return xs.e(55).then((() => xs(45600)))
    }
    async function qs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ss.startsWith("data:") ? (0, Bs.d)(ss.slice(ss.indexOf(",") + 1), ds) : (0, fs.M)(ss, {
        spare: ds
      })
    }
  },
  39280: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      f: () => Es,
      h: () => Ls,
      l: () => Ks,
      m: () => Ns,
      o: () => ws
    });
    const fs = 826427981,
      Bs = 1,
      Gs = 2,
      Ys = 44,
      Xs = 58,
      rs = 8,
      Es = 4;

    function qs(ss, ds, xs) {
      const Bs = (new TextEncoder).encode(xs),
        Gs = rs + 4 * (ds.length + 2),
        Ys = new Uint8Array(Gs + (Bs.byteLength + 3 & -4)),
        Xs = new DataView(Ys.buffer);
      return Xs.setUint32(0, ss, !0), Xs.setUint32(rs, fs, !0), ds.forEach(((ss, ds) => {
        Xs.setUint32(rs + 4 * (ds + 1), ss, !0)
      })), Xs.setUint32(Gs - 4, Bs.byteLength, !0), Ys.set(Bs, Gs), Ys
    }

    function Ns(ss, ds) {
      return qs(ss, [Gs], ds)
    }

    function Ks(ss, ds) {
      return qs(ss, [Bs, Xs], ds)
    }

    function ws(ss, ds) {
      return qs(ss, [Bs, Ys], ds)
    }

    function Ls(ss) {
      const ds = rs;
      if (ss.byteLength < ds + 12) return !1;
      const xs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      return xs.getUint32(ds, !0) === fs && xs.getUint32(ds + 4, !0) === Bs && xs.getUint32(ds + 8, !0) === Ys
    }
  },
  39117: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs,
      g: () => qs,
      k: () => Ys,
      n: () => rs
    });
    var fs = xs(38875);
    class Bs extends Error {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ss}: the module trapped${xs?" in an earlier call":""}: ${String(ds)}`, {
          cause: ds
        }), this.site = ss, this.trap = ds, this.earlier = xs, this.name = "ModuleTrapError", ds instanceof Error && void 0 !== ds.stack && (this.stack = `${this.name}: ${this.message}\n${ds.stack}`)
      }
    }
    const Gs = new WeakMap;

    function Ys(ss) {
      return Gs.has(ss)
    }

    function Xs(ss, ds) {
      Gs.has(ss) || Gs.set(ss, ds)
    }

    function rs(ss, ds) {
      return !!(0, fs.h)(ds) && (Xs(ss, ds), !0)
    }
    const Es = [
      ["error", ss => ss.error],
      ["unhandledrejection", ss => ss.reason]
    ];

    function qs(ss, ds, xs) {
      let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Gs.has(ss) ? Promise.reject(new Bs(ds, Gs.get(ss), !0)) : new Promise(((Gs, rs) => {
        const qs = xs => {
            Xs(ss, xs), ws(), rs(new Bs(ds, xs))
          },
          Ns = ss => {
            ss instanceof WebAssembly.RuntimeError ? qs(ss) : (ws(), rs(ss))
          },
          Ks = Es.map((ss => {
            let [ds, xs] = ss;
            return [ds, ss => {
              const ds = xs(ss);
              (0, fs.h)(ds) && qs(ds)
            }]
          })),
          ws = () => {
            for (const [ss, ds] of Ks) null === Ys || void 0 === Ys || Ys.removeEventListener(ss, ds)
          };
        for (const [ss, ds] of Ks) null === Ys || void 0 === Ys || Ys.addEventListener(ss, ds);
        let Ls;
        try {
          Ls = xs()
        } catch (Vs) {
          return void Ns(Vs)
        }
        Ls.then((ss => {
          ws(), Gs(ss)
        }), Ns)
      }))
    }
  },
  39097: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => as,
      e: () => Cs,
      i: () => sj,
      m: () => ts,
      n: () => Zs,
      r: () => zs,
      v: () => Ts,
      w: () => ms,
      z: () => Qs,
      B: () => Bj,
      C: () => Jj,
      F: () => Ms,
      J: () => ls,
      M: () => Ps,
      O: () => Gj,
      S: () => ns,
      U: () => jj,
      X: () => hs,
      $: () => ks,
      db: () => Yj
    });
    var fs = xs(139),
      Bs = xs(16),
      Gs = xs(5461),
      Ys = xs(801),
      Xs = xs(980),
      rs = xs(31),
      Es = xs(1071),
      qs = xs(970),
      Ns = xs(39103),
      Ks = xs(39125),
      ws = xs(39141),
      Ls = xs(910),
      Vs = xs(117);
    const Fs = 1,
      is = 2;

    function Os(ss) {
      return function(ss, ds, xs, fs) {
        if ("android" === ds && !xs) return "flush" === fs ? "webgl" === ss ? Fs : void 0 : "pause_compiles" !== fs || "webgl" !== ss && "webgpu" !== ss ? void 0 : is
      }(ss, (0, Vs.pageOperatingSystem)(), (0, Vs.isMobileApp)(), Ls.d.android_held_frames_v1)
    }
    var ps = xs(39158);
    const us = 1,
      gs = new Set(["intel_gen7_8", "intel_gen9"]);

    function es(ss) {
      return function(ss, ds, xs) {
        if ("webgl" !== ss || "windows" !== ds) return;
        const fs = xs();
        return null !== fs && gs.has(fs) ? us : void 0
      }(ss.backend, (0, Vs.pageOperatingSystem)(), (() => (0, ps.b)(ss)))
    }
    var Rs = xs(39167),
      Ss = (xs(39203), xs(39303)),
      bs = xs(39186),
      Ws = xs(39129);
    const cs = "wasmJoinBuild";
    let Hs = null,
      vs = null,
      Us = null;

    function Ts(ss) {
      Us = ss
    }
    let ys = !1;

    function Zs() {
      ys = !0
    }

    function Cs() {
      return ys
    }
    let As = !1;

    function zs() {
      As = !0
    }

    function as() {
      return As
    }

    function ls() {
      return Us
    }
    let os = null;

    function ms(ss) {
      os = ss, (0, Xs.e)(ss), Es.c.noteOpened()
    }
    const Is = "wasmClientRenderLost";

    function Qs() {
      rs.m.setItem(Is, !0)
    }

    function ks() {
      return !0 === rs.m.getItem(Is)
    }

    function Ps() {
      return os
    }

    function ns() {
      if (null === Hs) {
        rs.i.removeItem("wasmLastPick"), rs.i.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Xs.m)(), Hs = (0, qs.i)().then((() => (0, Ns.C)(Rs.h))).then((ss => (Es.c.notePick(ss), null === ss || (0, Ns.p)(ss) || (vs = Ss.d[ss.backend], Bs.c.followGameGpu("webgpu" === ss.backend ? ss.adapter : null), "webgpu" === ss.backend && (0, bs.d)()), ss)))
      }
      return Hs
    }

    function Ms() {
      return vs
    }

    function ts(ss) {
      return ss ? ss.load() : Promise.resolve().then((function() {
        var ss = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ss.code = "MODULE_NOT_FOUND", ss
      })).then((ss => ss.bloxdWasmClient))
    }

    function hs(ss) {
      rs.i.setItem(cs, ss)
    }

    function Ds(ss, ds) {
      const xs = rs.i.getItem(cs);
      return null === xs ? function(ss) {
        if (void 0 !== (0, fs.b)(ss, "webgpu") && (0, Ns.A)()) return "webgpu";
        return !1 === (0, Ys.u)() ? "webgl1" : "webgl"
      }(ss) : "none" === xs ? null : "string" === typeof xs && void 0 !== (0, fs.b)(ss, xs) ? xs : (ds && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(xs)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function sj() {
      if (null === Rs.h) return ts(null);
      const ss = Ds(Rs.h, !0);
      return null === ss ? null : Rs.h[ss]()
    }

    function jj() {
      null === Hs && null !== Rs.h && "webgl" === Ds(Rs.h, !1) && (0, Ws.c)()
    }
    let dj = null,
      xj = null,
      fj = null;

    function Jj() {
      return dj ??= ns().then((async ss => {
        const ds = null !== ss && !(0, Ns.p)(ss),
          xs = {
            indirectHangs: ds && await (0, Ns.O)(ss, window.location.search),
            storagePullBreaks: ds && (0, Ns.db)(ss, window.location.search),
            splitPassBreaks: ds && (0, Ns.$)(ss, window.location.search),
            earlySky: ds && (0, Ns.L)(ss, window.location.search),
            instancedTerrain: ds ? (0, Ns.S)(ss, window.location.search) : null,
            cellLight: ds && await (0, Gs.l)("cellLight"),
            framesAhead: (0, Ns.l)(window.location.search, ds ? ss : null),
            webGpuRestores: !ds || (0, Ns.hb)(ss, (0, ws.b)()),
            bufferCopiesCrash: ds && (0, Ns.H)(ss, window.location.search),
            firstVertex: ds ? (0, Ks.h)(ss.backend, window.location.search) : void 0,
            khrWarmLinks: ds ? es(ss) : void 0,
            heldFrames: ds ? Os(ss.backend) : void 0,
            lifeformFold: ds ? (0, Ns.W)(ss, window.location.search) : null
          };
        return xj = xs.indirectHangs, fj = !xs.webGpuRestores, xs
      })), dj
    }

    function Bj() {
      return xj
    }

    function Gj() {
      return fj
    }
    async function Yj() {
      const ss = null === Hs ? null : await Hs;
      return null !== ss && (0, Ns.p)(ss) && (Hs = null, dj = null, xj = null, fj = null), ns()
    }
  },
  39125: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      h: () => Gs
    });
    var fs = xs(898);
    const Bs = "provokingVertex";

    function Gs(ss, ds) {
      if ("webgl" !== ss) return;
      const xs = new URLSearchParams(ds).get(Bs);
      return "first" === xs || "last" !== xs && null
    }
    const Ys = new WeakSet;

    function Xs(ss, ds) {
      var xs, Bs;
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (xs = null === (Bs = globalThis.navigator) || void 0 === Bs ? void 0 : Bs.userAgent) && void 0 !== xs ? xs : "";
      try {
        !1 === ds || Ys.has(ss) || (Ys.add(ss), ss.addEventListener("webglcontextrestored", (() => {
          Xs(ss, ds, Gs)
        })));
        const xs = ss.getContext("webgl2");
        if (null === xs || xs.isContextLost()) return !1;
        if (!(null !== ds && void 0 !== ds ? ds : function(ss, ds) {
            var xs, Bs;
            const Gs = ss.getExtension("WEBGL_debug_renderer_info");
            if (null === Gs) return !1;
            return function(ss, ds, xs) {
              return xs.includes("Windows") && "adreno_6" === (0, fs.g)(ss, ds)
            }(String(null !== (xs = ss.getParameter(Gs.UNMASKED_VENDOR_WEBGL)) && void 0 !== xs ? xs : ""), String(null !== (Bs = ss.getParameter(Gs.UNMASKED_RENDERER_WEBGL)) && void 0 !== Bs ? Bs : ""), ds)
          }(xs, Gs))) return !1;
        const Bs = xs.getExtension("WEBGL_provoking_vertex");
        return null !== Bs && (Bs.provokingVertexWEBGL(Bs.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (rs) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", rs), !1
      }
    }
  },
  39136: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es,
      f: () => Xs,
      i: () => qs,
      k: () => Ys
    });
    var fs = xs(989),
      Bs = xs(1003);
    let Gs;

    function Ys(ss) {
      var ds;
      const xs = Gs;
      return Gs = void 0, null !== (ds = rs(ss)) && void 0 !== ds ? ds : xs
    }

    function Xs(ss) {
      try {
        const ds = rs(ss);
        void 0 !== ds && (Gs = ds, (0, Bs.c)((0, fs.o)(ds.reason, ds.message)))
      } catch (ds) {
        console.warn("Couldn't keep the WebGPU loss's cause", ds)
      }
    }

    function rs(ss) {
      var ds;
      const xs = null === ss || void 0 === ss || null === (ds = ss.lGs) || void 0 === ds ? void 0 : ds.call(ss),
        fs = null === ss || void 0 === ss ? void 0 : ss.aGs();
      if (void 0 === fs) return;
      const Bs = new Error(fs);
      return void 0 !== xs && (Bs.reason = xs), Bs
    }

    function Es(ss) {
      return ss instanceof Error ? ss : void 0
    }

    function qs(ss, ds) {
      return "lost" !== ss && "frames_refused" !== ss ? {} : (0, fs.o)("frames_refused" === ss ? ss : null === ds || void 0 === ds ? void 0 : ds.reason, null === ds || void 0 === ds ? void 0 : ds.message)
    }
  },
  39184: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => cs,
      g: () => Rs,
      i: () => es,
      m: () => gs,
      n: () => Ws,
      q: () => Ts,
      t: () => Us,
      x: () => ys
    });
    var fs = xs(6612),
      Bs = xs(39186),
      Gs = xs(36472);
    const Ys = 1,
      Xs = 18,
      rs = 19,
      Es = 20,
      qs = 21,
      Ns = 22,
      Ks = 23,
      ws = {
        [Ys]: "link",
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
        [Xs]: "retry linked",
        [rs]: "fallback linked",
        [Es]: "fallback failed",
        [qs]: "link stalled",
        [Ns]: "link left pending",
        [Ks]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Ls(ss, ds, xs) {
      return ss === Xs ? "program retry" : ss === Ys ? "program link" : ss === qs ? "program link stall" : ss === Ns ? "program link pending" : ss === rs || ss === Es || ss === Ks ? `program ${ds} ${xs}` : "program"
    }
    const Vs = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      Fs = {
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
      is = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Os = {
        11: "none read after view",
        12: "some read after view"
      },
      ps = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Os
      },
      us = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function gs(ss, ds) {
      return ss === fs.n.RenderSerialLinks && void 0 !== Os[ds]
    }

    function es(ss, ds) {
      return ss === fs.n.RenderInternal && (ds >>> 8 & 255) === Ns
    }

    function Rs(ss, ds) {
      return ss === fs.n.RenderSerialLinks && void 0 !== us[15 & ds]
    }
    const Ss = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function bs(ss, ds) {
      var xs;
      return null !== (xs = ss[ds]) && void 0 !== xs ? xs : (0, Gs.e)(ds)
    }

    function Ws() {
      return (0, Gs.e)((0, Bs.c)())
    }

    function cs(ss, ds) {
      switch (ss) {
        case fs.n.RenderSceneRowNotDrawn:
          return {
            words: ` ${bs(Fs,ds)}`, instance: String(ds), group: String(ss)
          };
        case fs.n.RenderChunkMeshNotDrawn: {
          const xs = 0 === (128 & ds) ? "" : " shortage",
            fs = ds >>> 8;
          return {
            words: ` ${bs(is,127&ds)}${xs}${0===fs?"":` kind ${(0,Gs.e)(fs)}`}`,
            instance: String(ds),
            group: String(ss)
          }
        }
        case fs.n.RenderInternal: {
          const xs = bs(Vs, 255 & ds),
            fs = ds >>> 8 & 255;
          if (0 === fs) return {
            words: ` ${xs}`,
            instance: String(ds),
            group: String(ss)
          };
          const Bs = bs(ws, fs),
            Ys = ds >>> 16;
          return {
            words: ` ${xs} ${Bs} program ${(0,Gs.e)(Ys)}`,
            instance: `${xs} ${Bs} ${Ys}`,
            group: Ls(fs, Bs, xs),
            gpuDetails: {
              programFailure: Bs,
              program: String(Ys)
            }
          }
        }
        case fs.n.RenderSerialLinks: {
          if (Rs(ss, ds)) {
            const ss = function(ss) {
              const ds = (ds, xs) => (0, Gs.e)(ss >>> ds & (1 << xs) - 1),
                xs = ss >>> 30 & 1 ? " restored" : "";
              return `link census ${us[15&ss]} linked ${ds(22,8)} failed ${ds(4,6)} retried ${ds(10,6)} fallback ${ds(16,6)}${xs}`
            }(ds);
            return {
              words: ` ${ss}`,
              instance: String(15 & ds),
              group: "link census",
              gpuDetails: {
                linkCensus: ss
              }
            }
          }
          const xs = bs(ps, ds);
          return {
            words: ` ${xs}`,
            instance: String(ds),
            group: String(ss),
            gpuDetails: {
              serialLinks: xs
            }
          }
        }
        case fs.n.RenderGlErrorAfterRestore: {
          const xs = bs(Ss, 65535 & ds),
            fs = ds >>> 16,
            Bs = 65535 !== fs;
          return {
            words: ` ${xs}${Bs?` program ${(0,Gs.e)(fs)}`:""}`,
            instance: String(ds),
            group: String(ss),
            gpuDetails: Bs ? {
              glError: xs,
              program: String(fs)
            } : {
              glError: xs
            }
          }
        }
        default:
          return null
      }
    }
    const Hs = 2,
      vs = new Map;

    function Us(ss) {
      let {
        group: ds,
        instance: xs
      } = ss, fs = vs.get(ds);
      return void 0 === fs && (fs = [], vs.set(ds, fs)), !fs.includes(xs) && (fs.length >= Hs || (fs.push(xs), !1))
    }

    function Ts() {
      return vs.size > 0
    }

    function ys() {
      vs.clear()
    }
  },
  39167: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Gs
    });
    var fs = xs(39171);
    const Bs = new WeakSet;
    const Gs = {
        webgpu: async () => (function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ss || Bs.has(ss.prototype)) return;
          Bs.add(ss.prototype);
          const ds = ss.prototype.requestDevice;
          ss.prototype.requestDevice = function(ss) {
            var xs;
            const Bs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.requiredLimits) && void 0 !== xs ? xs : {},
              Gs = Object.keys(Bs).filter((ss => !(ss in this.limits)));
            if (0 === Gs.length) return ds.call(this, ss);
            const Ys = Object.fromEntries(Object.entries(Bs).filter((ss => {
              let [ds] = ss;
              return ds in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Gs.join(", ")}`), (0, fs.reportDroppedRequiredLimits)(Gs), ds.call(this, {
              ...ss,
              requiredLimits: Ys
            })
          }
        }(), (await xs.e(8).then((() => xs(45556)))).bloxdWasmWebgpu),
        webgl: async () => (await xs.e(6).then((() => xs(45562)))).bloxdWasmWebgl,
        webgl1: async () => (await xs.e(7).then((() => xs(45574)))).bloxdWasmWebgl1
      },
      Ys = async () => (await xs.e(5).then((() => xs(45584)))).compileAnimationPackInWasm
  },
  39158: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(898),
      Bs = xs(117),
      Gs = xs(801);
    const Ys = new Set(["android", "ios"]);
    let Xs = null;

    function rs() {
      return Xs ??= function() {
        let ss = null;
        try {
          var ds, xs, Bs;
          const Ys = document.createElement("canvas"),
            Xs = {
              powerPreference: Gs.c
            };
          if (ss = null !== (ds = Ys.getContext("webgl2", Xs)) && void 0 !== ds ? ds : Ys.getContext("webgl", Xs), !ss) return null;
          const rs = ss.getExtension("WEBGL_debug_renderer_info");
          if (!rs) return "unknown";
          const Es = String(null !== (xs = ss.getParameter(rs.UNMASKED_RENDERER_WEBGL)) && void 0 !== xs ? xs : "");
          return "" === Es ? "unknown" : (0, fs.g)(String(null !== (Bs = ss.getParameter(rs.UNMASKED_VENDOR_WEBGL)) && void 0 !== Bs ? Bs : ""), Es)
        } catch {
          return null
        } finally {
          try {
            var Ys, Xs;
            null === (Ys = ss) || void 0 === Ys || null === (Xs = Ys.getExtension("WEBGL_lose_context")) || void 0 === Xs || Xs.loseContext()
          } catch {}
        }
      }(), Xs
    }

    function Es(ss) {
      const ds = (0, Bs.pageOperatingSystem)();
      return null === ds ? null : function(ss, ds, xs) {
        const Bs = "software_adapter" === ss.reason ? null : ss.adapter,
          Gs = null === Bs || "" === Bs.vendor ? null : (0, fs.e)(Bs.vendor, Bs.architecture);
        return null !== Gs && "other_intel" !== Gs ? Gs : Ys.has(ds) ? null : xs()
      }(ss, ds, rs)
    }
  },
  39250: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Fs,
      f: () => gs
    });
    var fs = xs(8411),
      Bs = xs(19),
      Gs = xs(5577),
      Ys = xs(6612),
      Xs = xs(39257),
      rs = xs(8408),
      Es = xs(39265);

    function qs(ss, ds) {
      const xs = (0, rs.e)(ds.variants);
      return ss.setShaderPack(xs.variantFlags, xs.hooks, xs.moduleCodes, (0, Es.H)(ds.layers), Es.m[ds.policy], ds.keepCircleShadows)
    }
    const Ns = 0,
      Ks = 1,
      ws = 2,
      Ls = 4,
      Vs = "shaderPack:failedToCompile";
    class Fs extends Error {
      constructor(ss) {
        super(`the shader pack can't run in this game: ${ss}`), this.messageKey = ss, this.name = "ShaderPackJoinError"
      }
    }
    const is = "strict";

    function Os(ss) {
      var ds;
      return null !== (ds = ss.harnessPolicy) && void 0 !== ds ? ds : is
    }
    class ps {
      constructor(ss) {
        this.deps = ss, this.pagePack = void 0, this.loaded = null, this.policy = is, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ss.load().catch((ds => (ss.warn("the shader pack could not load: the game draws without it", ds), {
          status: "none"
        }))).then((async ss => (this.loaded = ss, "active" === ss.status && (this.handOverToPreviews(ss.pack, Os(ss)), this.policy = await this.homePolicy(ss), this.handOver()), ss)))
      }
      async join(ss) {
        this.leave();
        const ds = this.game,
          [xs, Bs] = await Promise.all([this.pagePack, this.policyOf(ss)]);
        if (ds !== this.game || "none" === xs.status) return null;
        const Gs = "active" === xs.status ? xs.pack.variants : xs.variants,
          Ys = (0, fs.q)(Gs, Bs);
        if (Ys && "active" === xs.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Ys) {
          const ss = this.cantRun(xs, Bs);
          if (null !== ss) return ss
        } else if ("blocked" === xs.status || null === this.deps.core) return null;
        return this.policy = Bs, this.handOver(), Ys && this.refused ? Vs : (this.joined = !0, this.offInThisGame = !Ys, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ss = await this.pagePack;
        if ("active" !== ss.status) return;
        const ds = Os(ss);
        ds !== this.policy && (this.policy = ds, this.handOver())
      }
      async replay(ss) {
        const ds = this.join(ss);
        this.replayGame = this.game;
        const xs = await ds;
        null === xs ? this.playable() : this.deps.failInGame(xs, !1)
      }
      cantRun(ss, ds) {
        const {
          core: xs,
          noWebGpu: fs
        } = this.deps;
        if ("blocked" === ss.status) {
          return "shaderPack:failedUnchecked" === ss.messageKey && null === xs && fs.noAdapter ? fs.messageKey : ss.messageKey
        }
        return this.refused || this.failedPolicies.has(ds) ? Vs : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var ss;
        return this.runsInJoinedGame() && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) ? function(ss, ds) {
          const xs = ss.filter((ss => (0, fs.q)([ss], ds))),
            Bs = ss => xs.some((ds => ds[ss]));
          return {
            sceneDepth: Bs("sceneDepth"),
            sunShadow: Bs("sunShadow"),
            airShadow: Bs("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Vs);
          else {
            null !== this.couldntRun ? this.notify(Gs.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ss, ds] of this.fallbackPolicies) ds.has(this.policy) && this.notifyFallback(ss)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ss) {
        for (const {
            code: ds,
            detail: xs
          }
          of ss) {
          if (ds !== Ys.n.RenderShaderPackNotRun) continue;
          const ss = 255 & xs;
          switch (ss) {
            case Ns:
              this.refused = !0, this.failed();
              break;
            case Ks:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case ws:
            case Ls: {
              const ds = ss === Ls ? "sky" : "model";
              let xs = this.fallbackPolicies.get(ds);
              xs || (xs = new Set, this.fallbackPolicies.set(ds, xs)), xs.add(this.policy), this.playing && this.notifyFallback(ds);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Vs) : this.failedWhileJoining = !0)
      }
      fail(ss) {
        const ds = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ss, ds)
      }
      notifyFallback(ss) {
        this.notified.has(ss) || (this.notified.add(ss), this.notify(Gs.h[ss].notice))
      }
      notify(ss, ds) {
        const xs = this.game;
        this.deps.notify(ss, (() => xs === this.game && this.joined), ds)
      }
      handOver() {
        var ss;
        const {
          core: ds
        } = this.deps;
        null !== ds && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) && (qs(ds, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ss, ds) {
        const {
          previews: xs
        } = this.deps;
        null !== xs && qs(xs, {
          ...ss,
          policy: ds
        })
      }
      homePolicy(ss) {
        const ds = this.deps.likelyGame();
        return null !== ss.harnessPolicy || null === ds ? Promise.resolve(Os(ss)) : this.policyOf(ds)
      }
      policyOf(ss) {
        return this.deps.policyOf(ss).catch((ss => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ss), is)))
      }
    }
    const us = "wasmShaderPackNotice";

    function gs(ss, ds, fs, Ys) {
      return Promise.resolve().then((() => xs(4530))).then((ds => {
        let {
          noteShaderPackPresetRenderer: xs
        } = ds;
        xs((() => Promise.resolve(null !== ss)))
      })).catch((ss => {
        Ys("the shader pack preset test could not load", ss)
      })), Bs.k.subscribe(us, (ss => {
        let {
          translationKey: ds,
          stillCurrent: xs,
          reasonKey: fs
        } = ss;
        xs() && Bs.k.EE("chat", (0, Gs.j)(ds, fs))
      })), new ps({
        load: es,
        policyOf: Rs,
        likelyGame: Xs.k,
        core: ss,
        previews: ds,
        noWebGpu: fs,
        notify: (ss, ds, xs) => {
          const fs = {
            translationKey: ss,
            stillCurrent: ds,
            reasonKey: xs
          };
          Bs.k.EE(us, fs, !0)
        },
        failInGame: (ss, ds) => {
          ds && xs.e(283).then((() => xs(42548))).then((ss => {
            let {
              reportShaderPackFailedInGame: ds
            } = ss;
            ds()
          })).catch((ss => {
            Ys("the shader pack's failure could not be reported", ss)
          })), Bs.k.EE(Gs.e, ss)
        },
        warn: Ys
      })
    }
    async function es() {
      const [{
        shaderPackPage: ss,
        harnessShaderPackMode: ds
      }, {
        shaderPackTextures: fs
      }] = await Promise.all([Promise.resolve().then((() => xs(4495))), Promise.resolve().then((() => xs(4532)))]), Bs = await ss.load();
      return "active" !== Bs.status ? Bs : {
        status: "active",
        pack: {
          variants: Bs.pack.variants,
          layers: fs().layers,
          keepCircleShadows: Bs.pack.keepCircleShadows
        },
        harnessPolicy: ds()
      }
    }
    async function Rs(ss) {
      var ds;
      const [{
        shaderPackPage: fs,
        harnessShaderPackMode: Bs
      }, {
        getShaderPackPolicy: Gs
      }] = await Promise.all([Promise.resolve().then((() => xs(4495))), xs.e(118).then((() => xs(53956)))]);
      return await fs.load(), null !== (ds = Bs()) && void 0 !== ds ? ds : Gs(ss)
    }
  },
  39286: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      e: () => Fs,
      g: () => rs,
      k: () => Es,
      m: () => qs,
      p: () => Ks
    });
    var fs = xs(38959),
      Bs = xs(39291);
    const Gs = "atlas:",
      Ys = 3e4;
    class Xs extends Error {
      constructor(ss, ds) {
        super(`fetching ${ss} answered HTTP ${ds}`), this.url = ss, this.status = ds, this.name = "TerrainTextureFetchError"
      }
    }

    function rs(ss) {
      if (!ss.startsWith(Gs)) return null;
      const ds = Number(ss.slice(Gs.length));
      return Number.isInteger(ds) && ds >= 0 ? ds : null
    }
    async function Es() {
      const ss = await xs.e(259).then((() => xs(36915)));
      return {
        atlasSheets: ss.blockAtlasUrls,
        texture: ds => {
          var xs, fs, Gs;
          return null !== (xs = null !== (fs = null !== (Gs = ss.animatedBlockTextures[ds]) && void 0 !== Gs ? Gs : ss.rotatedBlockTextures[ds]) && void 0 !== fs ? fs : Bs.b[ds]) && void 0 !== xs ? xs : null
        }
      }
    }
    async function qs(ss) {
      const ds = new AbortController,
        xs = setTimeout((() => {
          ds.abort(new DOMException(`${ss} took over ${Ys} ms`, "TimeoutError"))
        }), Ys);
      let fs;
      try {
        const xs = await fetch(ss, {
          signal: ds.signal
        });
        if (!xs.ok) throw new Xs(ss, xs.status);
        fs = await xs.blob()
      } finally {
        clearTimeout(xs)
      }
      const Bs = await createImageBitmap(fs, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Ks(Bs)
      } finally {
        Bs.close()
      }
    }
    const Ns = 8192;

    function Ks(ss) {
      const {
        width: ds,
        height: xs
      } = ss, Bs = Math.max(1, Math.min(xs, Ns)), Gs = (0, fs.f)(ds, Bs, {
        willReadFrequently: !0
      });
      if (!Gs) throw new Error("no 2D context to read the texture back");
      Gs.globalCompositeOperation = "copy";
      const Ys = new Uint8Array(ds * xs * 4);
      for (let fs = 0; fs < xs; fs += Bs) {
        const Xs = Math.min(Bs, xs - fs);
        Gs.drawImage(ss, 0, fs, ds, Xs, 0, 0, ds, Xs), Ys.set(Gs.getImageData(0, 0, ds, Xs).data, fs * ds * 4)
      }
      return {
        width: ds,
        height: xs,
        pixels: Ys
      }
    }
    async function ws(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qs;
      const fs = [],
        Bs = await Promise.all(ss.map((async ss => {
          var Bs, Ys;
          const Xs = null !== (Bs = null === (Ys = ds.decoded) || void 0 === Ys ? void 0 : Ys.call(ds, ss)) && void 0 !== Bs ? Bs : null,
            Es = null === Xs ? function(ss, ds) {
              if (ss.startsWith(Gs)) {
                var xs;
                const fs = rs(ss);
                return null === fs ? null : null !== (xs = ds.atlasSheets[fs]) && void 0 !== xs ? xs : null
              }
              return ds.texture(ss)
            }(ss, ds) : null,
            qs = null !== Xs && void 0 !== Xs ? Xs : null === Es ? null : xs(Es);
          if (null === qs) return fs.push({
            name: ss,
            url: Es,
            error: new Error(`no URL for terrain texture ${ss}`)
          }), null;
          try {
            const ds = await qs;
            if (ds.pixels.byteLength !== ds.width * ds.height * 4) throw new Error(`decoded ${ds.pixels.byteLength} bytes for ${ds.width}x${ds.height} texels`);
            return {
              name: ss,
              texture: ds
            }
          } catch (Ns) {
            return fs.push({
              name: ss,
              url: Es,
              error: Ns
            }), null
          }
        }))),
        Ys = Bs.filter((ss => null !== ss)),
        Xs = new Uint32Array(2 * Ys.length);
      Ys.forEach(((ss, ds) => {
        let {
          texture: xs
        } = ss;
        Xs[2 * ds] = xs.width, Xs[2 * ds + 1] = xs.height
      }));
      return {
        handOver: {
          names: Ys.map((ss => {
            let {
              name: ds
            } = ss;
            return ds
          })),
          textures: Ys.map((ss => {
            let {
              texture: ds
            } = ss;
            return ds.pixels
          })),
          sizes: Xs
        },
        failures: fs
      }
    }
    const Ls = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Vs() {}
    class Fs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ls,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ss, this.retryMs = ds, this.keepBelow = xs, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const fs = ++this.started,
          Bs = {
            decode: xs.decode,
            wholeAtlas: xs.wholeAtlas
          };
        return this.loadAndHandOver(ds, Bs, ss, (() => {
          var ss;
          return fs < this.landed || !1 === (null === (ss = xs.wanted) || void 0 === ss ? void 0 : ss.call(xs))
        }), {
          onTaken: (ss, xs) => {
            this.landed = fs, this.current = {
              mine: fs,
              sources: ds,
              load: Bs,
              KE: ss,
              failed: xs
            }
          }
        })
      }
      restore(ss) {
        var ds;
        const xs = this.current;
        if (null === xs) return Promise.resolve(null);
        if ((null === (ds = this.restoring) || void 0 === ds ? void 0 : ds.mine) === xs.mine) return this.restoring.done;
        const fs = {
          mine: xs.mine,
          done: this.restoreLanded(xs, ss).finally((() => {
            this.restoring === fs && (this.restoring = null)
          }))
        };
        return this.restoring = fs, fs.done
      }
      async restoreLanded(ss, ds) {
        const xs = () => this.landed !== ss.mine,
          {
            KE: fs
          } = ss;
        if (null !== fs) return this.stopped() ? null : this.core.setTerrainTextures(fs.names, fs.textures, fs.sizes);
        let Bs = ds;
        for (let Gs = 0;; Gs++) {
          const ds = this.retryMs.at(Gs),
            fs = {
              allOrNothingExcept: void 0 === ds ? void 0 : ss.failed
            },
            Ys = await this.loadAndHandOver(ss.sources, ss.load, Bs, xs, fs);
          if (!1 !== Ys || void 0 === ds || this.stopped()) return Ys;
          if (Bs = Vs, await new Promise((ss => {
              setTimeout(ss, ds)
            })), xs()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Gs = this.core.terrainTextureNames();
        var Ys;
        if (0 === Gs.length) return null === (Ys = Bs.onTaken) || void 0 === Ys || Ys.call(Bs, null, new Set), !0;
        let Xs, Es;
        try {
          Xs = await ss(), Es = await ws(Gs, Xs, ds.decode)
        } catch (Fs) {
          return fs() ? null : (xs({
            name: null,
            url: null,
            error: Fs
          }), !1)
        }
        if (fs() || this.stopped()) return null;
        for (const rs of Es.failures) xs(rs);
        const qs = Bs.allOrNothingExcept;
        if (void 0 !== qs && Es.failures.some((ss => {
            let {
              name: ds
            } = ss;
            return null === ds || !qs.has(ds)
          })) || !0 === ds.wholeAtlas && Es.failures.some((ss => {
            let {
              name: ds
            } = ss;
            return null === ds || null !== rs(ds)
          }))) return !1;
        const {
          handOver: Ns
        } = Es, Ks = function(ss) {
          return ss.textures.reduce(((ss, ds) => ss + ds.byteLength), 0)
        }(Ns) < this.keepBelow, Ls = this.core.setTerrainTextures(Ns.names, Ns.textures, Ns.sizes, Ks ? void 0 : () => {
          !async function(ss, ds) {
            await ds;
            for (const {
                buffer: fs
              }
              of ss) {
              const ss = fs;
              var xs;
              if (!ss.detached) null === (xs = ss.transfer) || void 0 === xs || xs.call(ss, 0)
            }
          }(Ns.textures, Xs.heldUntil)
        });
        if (Ls) {
          var Vs;
          const ss = new Set(Es.failures.flatMap((ss => {
            let {
              name: ds
            } = ss;
            return null === ds ? [] : [ds]
          })));
          null === (Vs = Bs.onTaken) || void 0 === Vs || Vs.call(Bs, Ks ? Ns : null, ss)
        }
        return Ls
      }
    }
  },
  36589: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs,
      f: () => qs,
      j: () => Es
    });
    var fs = xs(898),
      Bs = xs(117),
      Gs = xs(793),
      Ys = xs(1008);
    const Xs = new Set(["mali_bifrost"]);

    function rs() {
      if (Ys.h) return;
      const ss = (0, Bs.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss) return;
      if ("windows" === ss) {
        if ((0, Ys.d)("webgl_default")) return;
        return ss => "qualcomm" === (0, Bs.normaliseGpuVendor)((0, Gs.e)(ss).vendor)
      }
      const ds = (0, fs.o)();
      return null !== ds && Xs.has(ds) && !(0, Ys.d)("bifrost_webgl2") ? ss => (0, fs.n)((0, Gs.e)(ss).vendor, ds) : void 0
    }

    function Es(ss, ds) {
      return ss ? () => !0 : ds()
    }
    async function qs(ss) {
      try {
        const ds = Es(ss, rs),
          xs = navigator.gpu;
        if (void 0 === ds || void 0 === xs) return !1;
        const fs = await (0, Gs.q)(xs, {
          seed: !1,
          compatibility: ds
        });
        return "string" !== typeof fs && fs.compatibility && !(0, Gs.k)(fs.adapter)
      } catch (ds) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ds), !1
      }
    }
  },
  39186: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs,
      d: () => Es
    });
    var fs = xs(117),
      Bs = xs(5770);
    const Gs = "webgpuPipeline";

    function Ys(ss) {
      return ss.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Xs = null;

    function rs() {
      if (null === Xs) try {
        ss = (0, fs.getBrowserName)(), ds = (0, fs.getBrowserVersion)(), xs = (0, fs.getOperatingSystem)(), Bs = (0, fs.getOperatingSystemVersion)(), Xs = `${ss.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===ds?"unknown":Ys(ds)}-${xs}${void 0===Bs?"":`_${Ys(Bs)}`}`
      } catch (Gs) {
        console.warn("The user agent couldn't be read for its browser code", Gs), Xs = "unknown"
      }
      var ss, ds, xs, Bs;
      return Xs
    }

    function Es() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const ds = `WGPU-${rs()}`,
        fs = (ss, fs) => {
          const {
            reason: Ys,
            message: Xs
          } = fs, rs = String(Xs);
          if ((0, Bs.y)(Ys, rs)) return;
          const Es = {
            pipeline: null !== ss && void 0 !== ss ? ss : "",
            reason: String(Ys),
            browserMessage: rs
          };
          Promise.resolve().then((() => xs(39171))).then((ss => {
            let {
              reportCrash: xs
            } = ss;
            xs({
              kind: "coreError",
              code: ds,
              site: Gs,
              fatal: !1,
              message: `${Es.pipeline} ${Es.reason}: ${Es.browserMessage}`,
              details: Es,
              error: fs
            })
          })).catch((ss => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ss)
          }))
        },
        Ys = ss.createRenderPipelineAsync;
      ss.createRenderPipelineAsync = function(ss) {
        return Ys.call(this, ss).catch((ds => {
          throw fs(ss.label, ds), ds
        }))
      };
      const Xs = ss.createComputePipelineAsync;
      ss.createComputePipelineAsync = function(ss) {
        return Xs.call(this, ss).catch((ds => {
          throw fs(ss.label, ds), ds
        }))
      }
    }
  },
  39129: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      g: () => rs
    });
    var fs = xs(801);
    let Bs = !1;

    function Gs() {
      let ss = null;
      try {
        return ss = document.createElement("canvas").getContext("webgl2"), null !== ss
      } catch {
        return !1
      } finally {
        try {
          var ds, xs;
          null === (ds = ss) || void 0 === ds || null === (xs = ds.getExtension("WEBGL_lose_context")) || void 0 === xs || xs.loseContext()
        } catch {}
      }
    }

    function Ys() {
      "hidden" === document.visibilityState && (Bs = !1, document.removeEventListener("visibilitychange", Ys))
    }

    function Xs() {
      Bs || "visible" !== document.visibilityState || !(0, fs.q)() && !Gs() || (Bs = !0, document.addEventListener("visibilitychange", Ys))
    }

    function rs() {
      return Bs || Gs()
    }
  },
  8408: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => cs,
      h: () => Hs,
      l: () => Ss,
      o: () => Rs
    });
    var fs = xs(8411);
    const Bs = 8,
      Gs = 3,
      Ys = 1,
      Xs = 2,
      rs = 4,
      Es = 8,
      qs = 16,
      Ns = 32,
      Ks = 64,
      ws = 128,
      Ls = 256,
      Vs = 512,
      Fs = 1024,
      is = 2048,
      Os = 16384,
      ps = 32768,
      us = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", fs.k, fs.i];

    function gs(ss) {
      if (!ss) return 0;
      const ds = us.indexOf(ss);
      if (ds <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return ds
    }

    function es(ss) {
      if (0 === ss) return null;
      const ds = us[ss];
      if (void 0 === ds) throw new Error(`${ss} is not a shader pack hook function id`);
      return ds
    }

    function Rs(ss) {
      const ds = fs.e.length;
      return {
        strict: ss >= ds,
        program: fs.e[ss % ds]
      }
    }

    function Ss(ss) {
      return Number(ss.strict) * fs.e.length + fs.e.indexOf(ss.program)
    }

    function bs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Ws(ss) {
      if (null === ss) return 0;
      if (ss === fs.k) return Ls;
      if (ss === fs.i) return Vs;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function cs(ss) {
      const ds = {
        variantFlags: new Uint16Array(Bs),
        hooks: new Uint8Array(Bs * Gs),
        moduleCodes: Array(Bs).fill(""),
        reads: Array(2 * Bs).fill("")
      };
      for (const xs of ss) {
        const ss = Ss(xs.key),
          fs = (ss, ds) => null === xs.hooks.surface || xs.reads.fragment.includes(ss) ? 0 : ds;
        ds.variantFlags[ss] = (xs.sceneDepth ? Ys : 0) | (xs.movesVertices ? Xs : 0) | (xs.sunShadow ? rs : 0) | (xs.airShadow ? Es : 0) | (xs.discards ? qs : 0) | fs("localPosition", Ns) | fs("enchantSpeed", Ks) | fs("enchantTier", ws) | Ws(xs.sky) | (xs.noise ? Fs : 0) | (xs.stars ? is : 0) | (xs.texel ? Os : 0) | (xs.skyCells ? ps : 0), ds.hooks[ss * Gs] = gs(xs.hooks.vertex), ds.hooks[ss * Gs + 1] = gs(xs.hooks.surface), ds.hooks[ss * Gs + 2] = gs(xs.hooks.light), ds.moduleCodes[ss] = xs.moduleCode, ds.reads[2 * ss] = xs.reads.vertex.join(" "), ds.reads[2 * ss + 1] = xs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const xs = Array(Bs).fill("");
        for (const ds of ss) xs[Ss(ds.key)] = ds.retryModuleCode ?? "";
        ds.moduleCodes.push(...xs)
      }
      return ds
    }

    function Hs(ss) {
      const {
        hooks: ds,
        moduleCodes: xs,
        reads: Ns
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ks) => {
        const ws = Ks * Gs,
          us = xs[Bs + Ks];
        return {
          key: Rs(Ks),
          hooks: {
            vertex: es(ds[ws]),
            surface: es(ds[ws + 1]),
            light: es(ds[ws + 2])
          },
          moduleCode: xs[Ks],
          sceneDepth: 0 !== (ss & Ys),
          sunShadow: 0 !== (ss & rs),
          airShadow: 0 !== (ss & Es),
          movesVertices: 0 !== (ss & Xs),
          discards: 0 !== (ss & qs),
          sky: 0 !== (ss & Ls) ? fs.k : 0 !== (ss & Vs) ? fs.i : null,
          noise: 0 !== (ss & Fs),
          stars: 0 !== (ss & is),
          texel: 0 !== (ss & Os),
          skyCells: 0 !== (ss & ps),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(xs[Ks]),
          reads: {
            vertex: bs(Ns[2 * Ks]),
            fragment: bs(Ns[2 * Ks + 1])
          },
          ...us ? {
            retryModuleCode: us
          } : {}
        }
      }))
    }
  },
  39265: (ss, ds, xs) => {
    xs.d(ds, {
      D: () => rs,
      G: () => Ys,
      H: () => ps,
      L: () => Fs,
      N: () => is,
      R: () => Os,
      b: () => Bs,
      d: () => fs,
      e: () => Vs,
      i: () => ws,
      m: () => us,
      o: () => qs,
      r: () => Ns,
      s: () => Gs,
      w: () => Es,
      z: () => Xs
    });
    const fs = 3,
      Bs = 0,
      Gs = 1,
      Ys = 2,
      Xs = {
        uniform: 3,
        YN: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      rs = 10,
      Es = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      qs = {
        texture: 14,
        sampler: 15
      },
      Ns = 256,
      Ks = "BloxdPackInputs",
      ws = "bloxdPackInputs",
      Ls = [{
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
      Vs = 80;

    function Fs() {
      const ss = Ls.map((ss => {
          let {
            name: ds,
            type: xs
          } = ss;
          return `    ${ds}: ${xs},\n`
        })).join(""),
        ds = `@group(${fs})`,
        xs = qs;
      return `struct ${Ks} {\n${ss}}\n${ds} @binding(${Bs}) var<uniform> ${ws}: ${Ks};\n${ds} @binding(${xs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ds} @binding(${xs.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function is() {
      const ss = new Uint8Array(Ns * Ns * 4);
      for (let ds = 0; ds < ss.length; ds++) {
        let xs = ds ^ ds >>> 16;
        xs = Math.imul(xs, 2146121005), xs ^= xs >>> 15, xs = Math.imul(xs, 2221713035), ss[ds] = (xs ^ xs >>> 16) >>> 24
      }
      return ss
    }

    function Os(ss, ds) {
      const xs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Vs),
        [fs, Bs, Gs, Ys, Xs, rs] = Ls;
      xs.setFloat32(fs.offset, ds.seconds, !0), xs.setUint32(Bs.offset, ds.lit ? 1 : 0, !0);
      for (let Es = 0; Es < 3; Es++) xs.setInt32(Gs.offset + 4 * Es, ds.renderOffset[Es], !0), xs.setFloat32(Ys.offset + 4 * Es, ds.sunDirection[Es], !0), xs.setFloat32(Xs.offset + 4 * Es, ds.eyePosition[Es], !0), xs.setFloat32(rs.offset + 4 * Es, ds.shadowDirection[Es], !0)
    }

    function ps(ss) {
      const ds = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, xs) => {
        let {
          id: fs,
          rotation: Bs
        } = ss;
        ds[xs] = 65535 & fs | (3 & Bs) << 16
      })), ds
    }
    const us = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8411: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      h: () => Gs,
      i: () => Ys,
      k: () => Bs,
      n: () => Es,
      q: () => qs,
      u: () => Xs,
      x: () => rs
    });
    const fs = ["terrain", "liquid", "model", "sky"],
      Bs = "bloxdSkyLight",
      Gs = "bloxdSky",
      Ys = "bloxdDefaultSkyLight";

    function Xs() {
      const ss = [];
      for (const ds of [!1, !0])
        for (const xs of fs) ss.push({
          strict: ds,
          program: xs
        });
      return ss
    }

    function rs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function Es(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function qs(ss, ds) {
      return "off" !== ds && (null === ss || ss.some((ss => ss.key.strict === ("strict" === ds) && !Es(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);