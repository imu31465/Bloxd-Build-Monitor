export const id = 160;
export const ids = [160];
export const modules = {
  36315: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      d: () => Ps
    });
    var ks = ts(870),
      os = ts(758),
      Es = ts(36321);

    function Ps() {
      var ss, Cs, ts;
      return null !== (ss = (0, ks.h)(null !== (Cs = null === (ts = (0, os.n)()) || void 0 === ts ? void 0 : ts.renderer) && void 0 !== Cs ? Cs : null, (0, os.k)())) && void 0 !== ss ? ss : "unknown"
    }

    function Os(ss, Cs, ts, ks, os) {
      const Ps = null === Cs ? "untimed" : `${Math.round(Cs)} ms`;
      return `frames stalled, ${ts}, gpu ${(0,Es.c)(os)}, blocking ${Ps}, drawn ${Math.round(ss)} ms apart, timers ${ks.timers}, timer gap ${Math.round(ks.longestGapMs)} ms`
    }
  },
  39173: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(11156),
      os = ts(8403),
      Es = ts(39182);
    const Ps = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Os = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function zs(ss, Cs) {
      if (ss instanceof os.d) return {
        at: Ps[Cs],
        code: 0
      };
      const ts = (0, ks.i)(ss),
        zs = "number" === typeof ts ? ts : 0;
      return null !== (0, Es.c)(zs).name ? {
        at: "refused",
        code: zs
      } : {
        at: Os[Cs],
        code: zs
      }
    }
  },
  11156: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      f: () => zs,
      i: () => Ps,
      m: () => ps,
      o: () => xs,
      s: () => qs,
      v: () => Ds
    });
    var ks = ts(831),
      os = ts(6071);

    function Es(ss) {
      return Ps(ss) === ks.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ps(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Os = new Set([ks.b.failedConnectionArgs.code, ks.b.failedConnectionArgs2.code, ks.b.failedConnectionArgs4.code, ks.b.failedConnectionArgs5.code]);

    function zs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Os.has(ss.code)
    }
    let hs = 0;

    function ps() {
      return hs++, 1 === hs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xs(ss) {
      var Cs;
      return null !== (Cs = Object.keys(os.e).find((Cs => os.e[Cs] === ss))) && void 0 !== Cs ? Cs : null
    }

    function Ds(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const qs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36321: (ss, Cs, ts) => {
    function ks(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  39182: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      c: () => zs,
      d: () => Ps,
      e: () => os
    });
    var ks = ts(831);

    function os(ss) {
      const Cs = ss.endsWith(ks.l);
      return {
        text: (Cs ? ss.slice(0, -ks.l.length) : ss) || null,
        dropsCache: Cs
      }
    }
    const Es = "Either your internet isn't working or this is a bug.";

    function Ps(ss, Cs) {
      const ts = zs(ss);
      return null !== ts.name && "" === ks.b[ts.name].text && null !== Cs ? Cs : ts.reason
    }
    const Os = "You were removed from the game.";

    function zs(ss) {
      var Cs;
      let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const os = null !== (Cs = Object.keys(ks.b).find((Cs => ks.b[Cs].code === ss))) && void 0 !== Cs ? Cs : null;
      if (null === os) return {
        code: ss,
        name: os,
        reason: null !== ts && void 0 !== ts ? ts : `${Es}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ps,
        canReconnect: zs = !1
      } = ks.b[os], hs = ss === ks.b.outdatedVersion.code || ss === ks.b.loadRecaptchaError.code;
      return {
        code: ss,
        name: os,
        reason: "" !== Ps ? Ps : null !== ts && void 0 !== ts ? ts : ss === ks.b.gameOrPluginKick.code ? Os : `Code: ${ss}`,
        canReconnect: zs,
        automaticallyReconnect: ss === ks.b.customGameUpdated.code || ss === ks.b.duplicateLobbyNameError.code,
        requiresRefresh: hs
      }
    }
  },
  39123: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      c: () => ps,
      g: () => Ps,
      k: () => os,
      n: () => Os,
      o: () => hs
    });
    class ks extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function os(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const Es = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ps(ss) {
      var Cs;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof ks || os(ss) && Es.test(null !== (Cs = ss.stack) && void 0 !== Cs ? Cs : "")
    }

    function Os(ss, Cs) {
      if (Ps(ss)) throw ss;
      console.error(Cs, ss)
    }

    function zs(ss, Cs, ts, os, Es) {
      if (Cs % os !== 0 || Cs + ts > ss.byteLength) throw new ks(`${Es}: ${ts} bytes at ${Cs}, ${os}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function hs(ss, Cs, ts, ks, os) {
      return 0 === ts ? null : (zs(Cs, ts, ks * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, os), new ss(Cs, ts, ks))
    }

    function ps(ss, Cs, ts, ks, os) {
      return 0 === Cs ? null : (zs(ss, Cs, ts, ks, os), new DataView(ss, Cs, ts))
    }
  },
  39044: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => xC,
      E: () => pC,
      H: () => zC,
      L: () => qC,
      N: () => fC,
      P: () => VC,
      S: () => DC,
      V: () => hC,
      W: () => HC,
      Y: () => Rs,
      _: () => XC,
      b: () => cs,
      cb: () => uC,
      d: () => GC,
      e: () => bC,
      g: () => SC,
      gb: () => Ls,
      j: () => lC,
      jb: () => gs,
      l: () => wC,
      m: () => vC,
      n: () => nC,
      r: () => BC,
      u: () => EC,
      v: () => OC,
      y: () => CC
    });
    var ks = ts(392),
      os = ts(866),
      Es = ts(870),
      Ps = ts(12),
      Os = ts(4391),
      zs = ts(1034),
      hs = ts(5955),
      ps = ts(4533),
      xs = ts(4562),
      Ds = ts(91),
      qs = ts(763),
      fs = ts(957),
      Hs = ts(21),
      Ts = ts(955),
      Ms = ts(746),
      ws = ts(978),
      Xs = ts(1101),
      As = ts(943),
      Ss = ts(758),
      us = ts(752),
      ns = ts(6665),
      vs = ts(39049),
      ls = ts(1170),
      Vs = ts(39055),
      Gs = ts(39062),
      as = ts(36444),
      Fs = ts(39064),
      Bs = ts(39070);
    const bs = "bloxd-webgpuOffAfterLoss",
      cs = "context:webgl",
      Ks = "probe:threw";

    function Rs(ss) {
      return ss.includes("Web page caused context loss and was blocked")
    }

    function Ls() {
      const ss = document.createElement("canvas");
      let Cs = "";
      ss.addEventListener("webglcontextcreationerror", (ss => {
        Cs = ss.statusMessage
      }));
      try {
        var ts, ks;
        null === (ts = ss.getContext("webgl")) || void 0 === ts || null === (ks = ts.getExtension("WEBGL_lose_context")) || void 0 === ks || ks.loseContext()
      } catch (os) {
        return String(os)
      }
      return Cs
    }

    function gs(ss) {
      let Cs;
      try {
        Cs = ss.getContext("webgl", {
          powerPreference: Ss.d
        })
      } catch {
        Cs = null
      }
      if (null === Cs) return null;
      let ts = null;
      try {
        const ss = Cs.getParameter(Cs.MAX_TEXTURE_SIZE);
        ts = "number" === typeof ss && ss > 0 ? ss : null
      } catch {
        ts = null
      }
      try {
        var ks;
        null === (ks = Cs.getExtension("WEBGL_lose_context")) || void 0 === ks || ks.loseContext()
      } catch {}
      return ts
    }
    const Us = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function ys() {
      return "ios" === (0, Ds.getOperatingSystem)() ? "ios" : "other"
    }
    const Ws = "mali_valhall",
      is = "mali_bifrost";
    const rs = new Set(["nvidia_pre_turing"]),
      Zs = new Set(["intel_gen7_8"]),
      Qs = new Set(["intel_gen11"]);
    const Is = new Set(["powervr_rogue"]);

    function Ys(ss, Cs, ts) {
      return Us.has(ss) ? "android_arm" === ss && Cs === is ? "bifrost_webgl2" : "android_arm" === ss && Cs === Ws && "mobileAndroid" !== ts ? "webgpu_default" : "webgl_default" : null
    }

    function ds(ss) {
      return function(ss) {
        try {
          return ss()
        } catch {
          return null
        }
      }((() => {
        var Cs, ts, ks, Ps;
        const Os = null !== (Cs = null === (ts = ss.info) || void 0 === ts ? void 0 : ts.vendor) && void 0 !== Cs ? Cs : "";
        return "windows" === (0, Ds.getOperatingSystem)() && "" !== Os && "intel" !== (0, Ds.normaliseGpuVendor)(Os) ? null : ((0, Ds.seedGpuVendor)(Os), (0, Xs.f)() ? "webgl_default" : Ys((0, os.f)(), function(ss, Cs, ts) {
          return ts !== is || "" !== ss && !(0, Es.k)(ss, is) ? (0, Es.d)(ss, Cs) : is
        }(Os, null !== (ks = null === (Ps = ss.info) || void 0 === Ps ? void 0 : Ps.architecture) && void 0 !== ks ? ks : "", (0, Es.o)()), qs.siteUsed))
      }))
    }

    function es() {
      var ss;
      return {
        gpu: null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null,
        webgl2: Fs.h,
        webgl1: () => function(ss) {
          let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vs.e;
          try {
            Cs = ss.getContext("webgl")
          } catch {
            Cs = null
          }
          if (null === Cs) return [cs];
          const ks = [];
          try {
            for (const os of ts.extensions) null === Cs.getExtension(os) && ks.push(os);
            for (const [os, Es] of Object.entries(ts.limits)) {
              const ss = Cs[os],
                ts = "number" === typeof ss ? Cs.getParameter(ss) : null;
              ("number" !== typeof ts || ts < Es) && ks.push(`limit:${os}`)
            }
            const ss = Cs.getShaderPrecisionFormat(Cs.VERTEX_SHADER, Cs.HIGH_FLOAT);
            (null === ss || ss.precision < ts.vertexHighFloatBits) && ks.push("precision:vertex_high_float")
          } catch {
            ks.push(Ks)
          }
          try {
            var os;
            null === (os = Cs.getExtension("WEBGL_lose_context")) || void 0 === os || os.loseContext()
          } catch {}
          return ks
        }(document.createElement("canvas")),
        webgl1First: () => ms((() => function(ss, Cs) {
          if ("chrome_os" !== ss) return !1;
          const ts = Cs();
          return null !== ts && Is.has((0, Es.e)(ts.vendor, ts.renderer))
        }((0, Ds.getOperatingSystem)(), Ss.A))),
        offAfterLoss: ss => ms((() => ss ? (0, Ts.N)() : Ps.c.isWebGpuOffAfterLoss())),
        fewWasmMemories: As.e,
        oldIntelDriver: ss => ms((() => (0, Ms.m)(ss))),
        intelGen9: ss => ms((() => (0, Ms.y)(ss))),
        storeIntelGen9Verdict: ss => {
          Hs.i.setItem(Ms.R, ss)
        },
        gpuClassWebGlArm: ds,
        storeGpuClassVerdict: ss => {
          Hs.i.setItem(Ms.N, ss)
        },
        gpuClassOnWebGl: ss => (0, ws.b)(ss),
        webGlDefaultFamily: ss => {
          var Cs;
          const ts = (0, Es.d)(ss.vendor, ss.architecture);
          return function(ss, Cs) {
            return Zs.has(Cs) || "chrome_os" === ss && Qs.has(Cs)
          }(null !== (Cs = (0, Ds.pageOperatingSystem)()) && void 0 !== Cs ? Cs : "other", ts)
        },
        storeWebGlDefaultFamilyVerdict: ss => {
          Hs.i.setItem(Ms.Y, ss)
        },
        override: () => Ns(),
        claimed: () => {
          const ss = sC((0, zs.n)());
          return "webgpu" === ss && (0, Xs.f)() ? null : ss
        },
        webGpuSetting: () => {
          if ((0, Xs.f)()) return null;
          const ss = Hs.i.getItem(ks.xc);
          return "boolean" === typeof ss ? ss : null
        },
        heldBack: () => ws.f,
        storeHoldbackSpared: ss => {
          Hs.i.setItem(Ms.I, ss)
        },
        intelGen9OnWebGl: () => ws.j,
        Wf: () => ms((() => (0, xs.f)(Ds.featureFlags.settings.canUseShaderPacks))),
        windows: () => ms((() => "windows" === (0, Ds.getOperatingSystem)())),
        defaultCompatibility: as.b
      }
    }

    function Ns() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Os.p)("render") && "webgl1" === (0, Os.l)("renderer")) return "webgl1";
      const Cs = [() => new URLSearchParams(window.location.search).get(ps.d), () => Hs.i.getItem(ps.e), () => {
        const Cs = localStorage.getItem(bs);
        return null !== Cs && ss && localStorage.removeItem(bs), "1" === Cs ? "webgl2" : null
      }];
      for (const ts of Cs) {
        let ss = null;
        try {
          ss = sC(ts())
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

    function sC(ss) {
      return "lite" === ss ? "webgpu" : "webgl2" === ss || "babylon" === ss ? "webgl" : null
    }

    function CC(ss) {
      return "none" === ss || "compatibility_mode" === ss
    }
    async function tC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : es();
      const Cs = await async function(ss) {
        const Cs = oC(ss),
          {
            source: ts
          } = Cs,
          ks = !Cs.asked,
          os = "gpu" in Cs && Cs.heldBack,
          Ps = function(ss) {
            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return os && !CC(ss) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: ts
            } : {
              reason: ss,
              adapter: Cs,
              source: ts
            }
          };
        if (!("gpu" in Cs)) return Ps(Cs.refused);
        let Os;
        try {
          Os = await (0, ls.k)((0, us.p)(Cs.gpu, {
            compatibility: kC(ss, Cs)
          }), aC, `requestAdapter didn't settle in ${aC/1e3} s`)
        } catch {
          return Ps("adapter_error")
        }
        if ("string" === typeof Os) return Ps(Os);
        const {
          adapter: zs,
          compatibility: hs
        } = Os, ps = (0, us.d)(zs);
        if ((0, us.k)(zs)) return Ps("software_adapter", ps);
        const xs = ss.windows() && function(ss) {
          return rs.has((0, Es.d)(ss.vendor, ss.architecture))
        }(ps);
        if (ss.storeHoldbackSpared(xs), os && !xs) return Ps("webgl_holdback");
        const Ds = ss.intelGen9(zs);
        ss.storeIntelGen9Verdict(Ds);
        const qs = Ds ? null : ss.gpuClassWebGlArm(zs);
        ss.storeGpuClassVerdict(null !== qs && void 0 !== qs && qs);
        const fs = ss.webGlDefaultFamily(ps);
        if (ss.storeWebGlDefaultFamilyVerdict(fs), ks && ss.oldIntelDriver(zs)) return Ps("old_intel_driver", ps);
        if ("default" === ts && Ds && ss.intelGen9OnWebGl()) return Ps("intel_gen9", ps);
        if ("default" === ts && null !== qs && ss.gpuClassOnWebGl(qs)) return Ps("gpu_class_webgl", ps);
        if ("default" === ts && fs) return Ps("gpu_wasm_arm", ps);
        return Ps(hs ? "compatibility_mode" : "none", ps)
      }(ss);
      if (CC(Cs.reason)) return {
        backend: "webgpu",
        ...Cs
      };
      const ts = "webgl1" === ss.override(),
        ks = "not_requested" === Cs.reason && ("override" === Cs.source || "claim" === Cs.source),
        os = !ts && !ks && ss.webgl1First();
      if (!ts && !os && ss.webgl2()) return {
        backend: "webgl",
        ...Cs
      };
      const Ps = ss.webgl1();
      return 0 === Ps.length ? {
        backend: "webgl1",
        ...Cs
      } : os && ss.webgl2() ? {
        backend: "webgl",
        ...Cs
      } : {
        missing: Ps
      }
    }

    function kC(ss, Cs) {
      let {
        source: ts,
        asked: ks
      } = Cs;
      return ks || "default" === ts ? (0, as.e)(ks, ss.defaultCompatibility) : void 0
    }

    function oC(ss) {
      const Cs = ss.override(),
        ts = ss.webGpuSetting(),
        ks = null === Cs && !0 !== ts && ss.Wf(),
        os = null !== Cs || null !== ts || ks ? null : ss.claimed(),
        Es = null !== Cs ? "override" : !0 === ts ? "setting" : ks ? "pack" : !1 === ts ? "setting" : null !== os ? "claim" : "default",
        Ps = function(ss) {
          return "override" === ss || "setting" === ss
        }(Es);
      if ("webgl" === Cs || "webgl1" === Cs || "webgl" === os || "setting" === Es && !1 === ts) return {
        source: Es,
        asked: Ps,
        refused: "not_requested"
      };
      if (!ss.gpu) return {
        source: Es,
        asked: Ps,
        refused: "no_webgpu_api"
      };
      const Os = "default" === Es && ss.heldBack();
      if (Os && !ss.windows()) return {
        source: Es,
        asked: Ps,
        refused: "webgl_holdback"
      };
      const zs = Ps ? null : ss.offAfterLoss("pack" === Es) ? "off_after_loss" : ss.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== zs ? {
        source: Es,
        asked: Ps,
        refused: Os ? "webgl_holdback" : zs
      } : {
        source: Es,
        asked: Ps,
        heldBack: Os,
        gpu: ss.gpu
      }
    }

    function EC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...es(),
          override: () => Ns(!1)
        },
        Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ds.isWebKit,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ys;
      try {
        if (!Cs()) return !1;
        const ks = oC(ss);
        if (!("gpu" in ks) || ks.heldBack) return !1;
        const os = "default" === ks.source ? Ys(ts(), "apple", qs.siteUsed) : null;
        return null === os || !ss.gpuClassOnWebGl(os)
      } catch (ks) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", ks), !1
      }
    }
    let PC = !1;
    async function OC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : es();
      if (null === ss) return null;
      const ts = await tC(Cs);
      return PC = !("missing" in ts) && "webgpu" === ts.backend && "claim" === ts.source, "missing" in ts ? ts : {
        ...ts,
        load: ss[ts.backend]
      }
    }
    async function zC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : es().gpu,
        ks = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== ss.backend) return !1;
      const os = MC(ss, Cs, "indirectDraws", "off", "on");
      if (null !== os) return os;
      if (null !== ss.adapter && (0, Ms.A)(ss.adapter, ks)) return !0;
      if (null === ts) return !1;
      try {
        var Es;
        const ss = await (0, ls.k)(ts.requestAdapter({
          powerPreference: "low-power"
        }).then((async ss => (null !== ss && await (0, us.h)(ss), ss))), aC, `the low-power requestAdapter didn't settle in ${aC/1e3} s`);
        return (0, Ms.A)(null !== (Es = null === ss || void 0 === ss ? void 0 : ss.info) && void 0 !== Es ? Es : {}, ks)
      } catch (Ps) {
        return Ps instanceof ls.f
      }
    }

    function hC(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ds.pageOperatingSystem)();
      if ("webgpu" !== ss.backend) return !1;
      const os = MC(ss, Cs, "terrainFetch", "texture", "storage");
      return null !== os ? os : null !== ss.adapter && ((0, Ms.t)(ss.adapter, ts) || (0, Ms.r)(ss.adapter, ks))
    }

    function pC(ss, Cs) {
      if ("webgpu" !== ss.backend) return !1;
      const ts = MC(ss, Cs, "skyOrder", "early", "last");
      return null !== ts ? ts : null !== ss.adapter && (0, Es.d)(ss.adapter.vendor, ss.adapter.architecture) === Ws
    }

    function xC(ss, Cs) {
      if ("webgpu" !== ss.backend) return !1;
      const ts = MC(ss, Cs, "uploadCopies", "off", "on");
      return null !== ts ? ts : null !== ss.adapter && "powervr_rogue" === (0, Es.d)(ss.adapter.vendor, ss.adapter.architecture)
    }

    function DC(ss, Cs, ts) {
      if ("webgpu" !== ss.backend) return !1;
      const ks = MC(ss, Cs, "sceneDepth", "off", "on");
      return null !== ks ? ks : null !== ss.adapter && (0, Ms.u)(ss.adapter, ts)
    }

    function qC(ss, Cs) {
      return "webgl" === ss.backend ? MC(ss, Cs, "instancedTerrain", "1", "0") : null
    }

    function fC(ss, Cs) {
      return "webgl" === ss.backend ? MC(ss, Cs, "lifeformFold", "1", "0") : null
    }

    function HC(ss, Cs) {
      return "webgpu" !== ss.backend || Cs && (null === ss.adapter || !(0, Ts.P)(ss.adapter))
    }

    function TC(ss, Cs, ts, ks) {
      const os = new URLSearchParams(Cs).get(ts),
        Es = null !== os && void 0 !== os ? os : null === ss ? null : (0, zs.g)(ts);
      return null !== Es && ks(Es) ? (PC ||= null === os && "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), Es) : null
    }

    function MC(ss, Cs, ts, ks, os) {
      const Es = TC(ss, Cs, ts, (ss => ss === ks || ss === os));
      return null === Es ? null : Es === ks
    }

    function wC(ss) {
      return null !== ss && "missing" in ss
    }

    function XC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !uC(),
        ts = arguments.length > 2 ? arguments[2] : void 0;
      return Cs ? function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.c,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const ks = "start_failed" === ss || "pipeline_failed" === ss,
            os = (0, Bs.h)(ss, ts),
            Es = Cs.turnOffWebGpuAfterDeviceLoss(ks ? "visible" : (0, Ts.q)((0, fs.f)()), ks, os);
          return PC && (0, zs.y)("webgpuLoss"), Cs.isWebGpuOffAfterLoss() && "webgpu" === sC(Hs.i.getItem(ps.e)) && Hs.i.removeItem(ps.e), (0, Os.p)("webgpuloss") && (0, hs.c)((Cs => {
            var ts;
            Cs.noteWebGpuLoss("wasm", Es ? ss : `${ss}, which storage didn't keep`, null !== (ts = os.message) && void 0 !== ts ? ts : null)
          })), Es
        } catch {
          return !1
        }
      }(ss, Ps.c, ts) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const AC = "framePacing";

    function SC(ss, Cs) {
      const ts = TC("webgpu" === (null === Cs || void 0 === Cs ? void 0 : Cs.backend) ? Cs : null, ss, AC, (ss => /^\d{1,9}$/.test(ss)));
      return null === ts ? void 0 : Number(ts)
    }

    function uC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === sC(new URLSearchParams(ss).get(ps.d))
      } catch {
        return !1
      }
    }

    function nC(ss) {
      return !!vC(ss) || ss instanceof Error && !(ss instanceof WebAssembly.RuntimeError) && ss.message.startsWith(`${ns.l.RenderSurfaceUnusable}:`)
    }

    function vC(ss) {
      const {
        name: Cs,
        message: ts
      } = null !== ss && void 0 !== ss ? ss : {};
      return "InvalidStateError" === Cs && "string" === typeof ts && ts.startsWith("GPUDevice.")
    }

    function lC(ss) {
      const Cs = ss;
      return "function" === typeof Cs.HOs && "function" === typeof Cs.XOs ? Cs : null
    }

    function VC(ss) {
      return "function" === typeof ss.LM ? ss : null
    }
    const GC = "openRenderer";
    const aC = 5e3,
      FC = 15e3;

    function BC(ss, Cs, ts, ks, os, Es) {
      return (0, ls.k)(function(ss, Cs, ts, ks, os, Es) {
        const Ps = (0, Vs.d)(ss, Cs, (() => ss.LM(ts, ks, os, Es.indirectHangs, Es.storagePullBreaks, Es.splitPassBreaks, Es.earlySky, Es.instancedTerrain, Es.cellLight, Es.framesAhead, Es.webGpuRestores, Es.bufferCopiesCrash, Es.khrWarmLinks, Es.heldFrames, Es.lifeformFold))),
          {
            firstVertex: Os
          } = Es;
        return void 0 === Os ? Ps : Ps.then((ss => ((0, Gs.c)(ts, Os), ss)))
      }(ss, Cs, ts, ks, os, Es), FC, `${ns.l.RenderSurfaceUnusable}: the renderer didn't open in ${FC/1e3} s`, cC)
    }
    async function bC(ss, Cs, ts, ks, os, Es) {
      if ("function" !== typeof ss.izs) throw new Error("this core has no set_renderer");
      const Ps = await BC(Cs, GC, ts, os, ks, Es);
      try {
        ss.izs(Ps)
      } catch (Os) {
        throw cC(Ps), Os
      }
    }

    function cC(ss) {
      try {
        ss.free()
      } catch {}
    }
  },
  39222: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    const ks = {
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
  39099: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => fs,
      e: () => Hs,
      g: () => Ds,
      i: () => xs
    });
    const ks = 2e3,
      os = "unavailable";
    let Es = () => Promise.resolve().then((() => ts(2133))),
      Ps = null,
      Os = null,
      zs = hs();

    function hs() {
      let ss = () => {};
      return {
        promise: new Promise((Cs => {
          ss = () => {
            Cs(null)
          }
        })),
        resolve: ss
      }
    }

    function ps() {
      if (null === Ps) {
        const ss = Es();
        Ps = ss, ss.then((Cs => {
          Ps === ss && (Os = Cs)
        }), (() => {
          Ps === ss && (Ps = null)
        }))
      }
      return Ps
    }

    function xs() {
      ps().catch((() => {}))
    }

    function Ds() {
      zs.resolve()
    }

    function qs(ss, Cs, ts, ks) {
      if (null === ss) return {
        errorKind: Cs,
        fingerprint: os,
        dedupe: `${Cs}|${ks}`
      };
      const {
        fingerprint: Es
      } = ss.clientErrorKey(Cs, ts, ks);
      return {
        errorKind: Cs,
        fingerprint: Es,
        dedupe: Es
      }
    }

    function fs(ss, Cs, ts, ks) {
      return null === Os ? ks ? (xs(), qs(null, ss, Cs, ts)) : null : qs(Os, ss, Cs, ts)
    }
    async function Hs(ss, Cs, ts) {
      let os;
      const Es = new Promise((ss => {
        os = setTimeout((() => {
          ss(null)
        }), ks)
      }));
      try {
        return qs(await Promise.race([ps(), Es, zs.promise]), ss, Cs, ts)
      } catch {
        return qs(null, ss, Cs, ts)
      } finally {
        clearTimeout(os)
      }
    }
  },
  39095: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      BUILT_IN_ANIMATIONS_SITE: () => kC,
      CAMERA_DIRECTOR_SITE: () => hC,
      CORE_ERRORS_SITE: () => Qs,
      EVENT_OVERFLOW_SITE: () => tC,
      FIRST_VIEW_SITE: () => PC,
      GraphicsLostError: () => Ot,
      JOIN_SITE: () => Ys,
      LEAVE_SITE: () => ds,
      MAIN_THREAD_SITE: () => OC,
      MODEL_FEED_SITE: () => es,
      MODEL_POOL_SITE: () => Ns,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => DC,
      NON_FATAL_REPORTS_PER_SESSION: () => bC,
      PREVIEW_ANIMATIONS_SITE: () => CC,
      RENDER_RELOAD_SITE: () => sC,
      REQUEST_DEVICE_SITE: () => zC,
      TEXTURE_NAMES_SITE: () => ms,
      TEXTURE_PACK_FEED_SITE: () => oC,
      TEXTURE_PACK_SWAP_SITE: () => EC,
      TurnstilePageError: () => wt,
      WASM_LOAD_SITE: () => Is,
      countRenderLost: () => tk,
      crashError: () => UC,
      crashReportsSettled: () => dC,
      deviceLossFields: () => st,
      deviceLossWords: () => mt,
      flushCrashReports: () => IC,
      joinFailureCode: () => Xt,
      loadRecoveryCode: () => Dt,
      lokiTransport: () => HC,
      modelFailureCode: () => Vt,
      readTrap: () => kt,
      renderLoss: () => Ck,
      renderReloadMessage: () => jt,
      reportCameraDirectorFault: () => Yt,
      reportCoreErrors: () => mC,
      reportCrash: () => yC,
      reportDataLoadFailure: () => hk,
      reportDisconnect: () => vt,
      reportDroppedRequiredLimits: () => ft,
      reportEventOverflow: () => Rt,
      reportFirstViewNoTerrain: () => rt,
      reportFirstViewUnshown: () => Zt,
      reportLightFault: () => Ut,
      reportLoadRecovery: () => qt,
      reportLoadReload: () => Tt,
      reportMainStall: () => Qt,
      reportMemoryShed: () => Wt,
      reportModelFailure: () => Gt,
      reportModelPoolFailure: () => Ft,
      reportModelsModuleRetry: () => Bt,
      reportNoBackendRetry: () => pt,
      reportPageJoinFailure: () => St,
      reportReconnectGaveUp: () => lt,
      reportRenderRecovery: () => ZC,
      reportRenderReload: () => Pk,
      reportReplayFault: () => It,
      reportStaleBuildReload: () => xk,
      reportStoppedCore: () => Et,
      reportTerrainTextureFailure: () => Ok,
      reportTexturePackFeedLoadFailure: () => ct,
      reportTexturePackKeptOut: () => Kt,
      reportUnstreamedCoreLoad: () => Mt,
      reportUnusedSeat: () => nt,
      reportWorkerLost: () => Lt,
      reportWorkerStartTimeout: () => Jt,
      reportWorldgenGaveUp: () => yt,
      reportWorldgenLoadFailure: () => bt,
      reportWorldgenWorkerLost: () => gt,
      resetCrashReports: () => eC,
      setCrashAdPreload: () => vC,
      setCrashBackend: () => nC,
      setCrashScreen: () => AC,
      setCrashTransport: () => wC,
      showCrash: () => ot,
      showJoinFailure: () => At,
      showUnsupported: () => zt,
      unknownSkyWords: () => NC,
      unsupportedCrashScreen: () => ht,
      warmCrashCounts: () => iC
    });
    var ks = ts(717),
      os = ts(103),
      Es = ts(816),
      Ps = ts(1619),
      Os = ts(1544),
      zs = ts(2149),
      hs = ts(870),
      ps = ts(2147),
      xs = ts(5645),
      Ds = ts(39099),
      qs = ts(6656),
      fs = ts(39104),
      Hs = ts(36321),
      Ts = ts(2887),
      Ms = ts(36315),
      ws = ts(5809),
      Xs = ts(763),
      As = ts(758),
      Ss = ts(2895),
      us = ts(8403),
      ns = ts(1170),
      vs = ts(39117),
      ls = ts(39148),
      Vs = ts(39159),
      Gs = ts(39163),
      as = ts(39166),
      Fs = ts(39081),
      Bs = ts(2822),
      bs = ts(2829),
      cs = ts(39198),
      Ks = ts(39156),
      Rs = ts(39214),
      Ls = ts(39225),
      gs = ts(994),
      Us = ts(5165),
      ys = ts(38802),
      Ws = ts(39055),
      is = ts(38812),
      rs = ts(39231);
    const Zs = "[bloxd-wasm-client]",
      Qs = "coreErrors",
      Is = "wasmLoad",
      Ys = "join",
      ds = "leave",
      es = "modelFeed",
      Ns = "modelWorkerPool",
      ms = "textureNames",
      sC = "renderReload",
      CC = "previewAnimations",
      tC = "eventOverflow",
      kC = "builtInAnimations",
      oC = "texturePackFeed",
      EC = "texturePackSwap",
      PC = "firstView",
      OC = "mainThread",
      zC = "requestDevice",
      hC = "cameraDirector",
      pC = 300,
      xC = 64,
      DC = 8;
    let qC = 0;
    const fC = new Set,
      HC = (ss, Cs) => {
        const ts = lC[ss.kind],
          ks = {
            backend: SC,
            adPreload: uC
          };
        if (null === ts) return void TC(ss, Cs, ks, null);
        const os = (0, Ds.b)(ts, ss.message, ss.code, ss.fatal);
        null === os ? JC("Loki", (async () => {
          TC(ss, Cs, ks, await (0, Ds.e)(ts, ss.message, ss.code))
        })) : TC(ss, Cs, ks, os)
      };

    function TC(ss, Cs, ts, ks) {
      let {
        backend: os,
        adPreload: Es
      } = ts;
      const {
        kind: Ps,
        code: zs,
        site: hs,
        fatal: xs,
        details: Ds
      } = ss;
      if (!xs)
        if (null === ks || (0, ps.e)(ks.errorKind) || fC.has(ks.dedupe)) {
          if (qC >= DC) return;
          qC++
        } else fC.add(ks.dedupe);
      const qs = {
        ...Ds,
        kind: Ps,
        code: zs,
        site: hs,
        fatal: String(xs),
        backend: os
      };
      Es && (qs.adPreload = "true"), null !== ks && (qs.errorKind = ks.errorKind, qs.fingerprint = ks.fingerprint), Cs instanceof Error && "string" === typeof Cs.stack && (qs.causeStack = Cs.stack.slice(0, 2e3)), (0, Os.mH)(UC(ss, Cs), qs)
    }
    let MC = HC;

    function wC(ss) {
      const Cs = MC;
      return MC = ss, Cs
    }
    let XC = () => {};

    function AC(ss) {
      const Cs = XC;
      return XC = ss, Cs
    }
    let SC = "unpicked",
      uC = !1;

    function nC(ss) {
      SC = ss
    }

    function vC(ss) {
      uC = ss
    }
    const lC = {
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
      VC = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      GC = new Set(["unstreamedLoad"]),
      aC = new Set(["linkCensus", "linksReadAfterView"]);

    function FC(ss) {
      return aC.has(ss) || GC.has(ss)
    }
    let BC = !1;
    const bC = 20,
      cC = new Map;
    let KC = 0,
      RC = 0;
    const LC = new Set,
      gC = new Set;

    function UC(ss, Cs) {
      const ts = Object.assign(new Error(`${ss.code}: ${ss.message}`), {
        name: "WasmClientCrash",
        cause: null !== Cs && void 0 !== Cs ? Cs : void 0
      });
      return Cs instanceof Error && Cs.stack && (ts.stack = Cs.stack), ts
    }

    function yC(ss) {
      var Cs, ks;
      const {
        kind: os,
        code: Es,
        site: Ps,
        fatal: Os,
        message: hs,
        error: ps
      } = ss, xs = !1 !== ss.toTransport && !GC.has(os), Ds = !Os && xs && !aC.has(os), qs = {
        kind: os,
        code: Es,
        site: Ps,
        fatal: Os,
        message: hs,
        details: null !== (Cs = ss.details) && void 0 !== Cs ? Cs : {}
      }, fs = `${Es}@${Ps}${void 0===ss.instance?"":`#${ss.instance}`}${Os?"!":""}`, Hs = (null !== (ks = cC.get(fs)) && void 0 !== ks ? ks : 0) + 1;
      if (cC.set(fs, Hs), 1 === Hs && (FC(os) || QC((() => {
          const Cs = ss.countAs;
          void 0 === Cs || LC.has(Cs.errorKind) ? (0, zs.i)(os, Es, hs) : (0, zs.h)(Cs.errorKind, Cs.code, `${Cs.error.name}: ${Cs.error.message}`)
        }))), void 0 !== ss.countAs && 1 === Hs && rC(ss.countAs), Hs > 1 ? 0 === (Hs & Hs - 1) && QC((() => {
          console.warn(`${Zs} ${Es} at ${Ps} reported ${Hs} times`)
        })) : Ds && KC >= bC ? QC((() => {
          console.warn(`${Zs} ${os} ${Es} at ${Ps}: ${hs} (not sent: the session's ${bC} went)`, qs.details, null !== ps && void 0 !== ps ? ps : "")
        })) : (Ds && KC++, function(ss, Cs, ks, os) {
          var Es, Ps;
          const {
            kind: Os,
            code: hs,
            site: ps,
            fatal: xs,
            message: Ds,
            details: qs
          } = ss;
          QC((() => {
            (xs ? console.error : console.warn)(`${Zs} ${Os} ${hs} at ${ps}: ${Ds}`, qs, null !== Cs && void 0 !== Cs ? Cs : "")
          }));
          const fs = VC[Os],
            Hs = null !== (Es = null !== (Ps = lC[Os]) && void 0 !== Ps ? Ps : fs) && void 0 !== Es ? Es : null;
          os || null === Hs || WC((async () => {
            const {
              reportCappedWasmFailure: Cs,
              reportUncappedWasmFailure: ks,
              reportWasmFailure: os
            } = await ts.e(236).then((() => ts(36312))), Es = aC.has(Os) ? ks : void 0 === fs ? os : Cs, Ps = function(ss) {
              let {
                kind: Cs,
                site: ts,
                fatal: ks,
                details: os
              } = ss;
              if ("crash" !== Cs) return;
              return {
                ...os,
                site: ts,
                fatal: String(ks)
              }
            }(ss), ps = () => {
              void 0 === Ps ? Es(Hs, Ds, hs) : Es(Hs, Ds, hs, Ps)
            };
            FC(Os) ? (0, zs.c)(ps) : ps()
          }));
          ks && QC((() => {
            MC(ss, Cs)
          }))
        }(qs, ps, xs, void 0 !== ss.countAs)), Os) {
        var Ts;
        const Cs = null !== (Ts = ss.screen) && void 0 !== Ts ? Ts : {
          text: (0, Ls.e)(qs, !0),
          reload: !0,
          stillBlocked: null
        };
        QC((() => {
          XC(Cs)
        }))
      }
      return qs
    }

    function WC(ss) {
      JC("counts", (async () => {
        const {
          peekVisitSessionId: Cs
        } = await Promise.resolve().then((() => ts(1016)));
        null !== Cs() && (await ss(), BC = !0)
      }))
    }

    function iC() {
      Promise.all([Promise.resolve().then((() => ts(1016))), ts.e(236).then((() => ts(36312)))]).catch((ss => {
        console.warn(`${Zs} the counts' modules didn't load ahead`, ss)
      }))
    }

    function rC(ss) {
      LC.has(ss.errorKind) || (LC.add(ss.errorKind), WC((async () => {
        const {
          reportClientError: Cs
        } = await Promise.resolve().then((() => ts(2126)));
        Cs(ss.errorKind, ss.error, ss.code, !0, void 0, ss.fields)
      })))
    }

    function ZC(ss, Cs) {
      JC("render_lost", (async () => {
        const [{
          reportClientError: ks
        }, {
          CAPPED_COUNTS_VISIT_CAP: os
        }] = await Promise.all([Promise.resolve().then((() => ts(2126))), ts.e(236).then((() => ts(36312)))]);
        ks("render_lost", Cs, ss, !0, os)
      }))
    }

    function QC(ss) {
      try {
        ss()
      } catch (Cs) {
        try {
          console.warn(`${Zs} could not send a report`, Cs)
        } catch {}
      }
    }

    function JC(ss, Cs) {
      try {
        const ts = Cs().catch((Cs => {
          console.warn(`${Zs} could not send the report to ${ss}`, Cs)
        })).finally((() => {
          gC.delete(ts)
        }));
        gC.add(ts)
      } catch (ts) {
        console.warn(`${Zs} could not send the report to ${ss}`, ts)
      }
    }
    async function IC(ss) {
      let Cs;
      (0, Ds.g)();
      const ts = new Promise((ts => {
        Cs = setTimeout(ts, ss)
      }));
      await Promise.race([YC(), ts]), clearTimeout(Cs)
    }
    async function YC() {
      if (await Promise.allSettled([...gC]), BC) try {
        const {
          flushClientAnalyticsEvents: ss
        } = await Promise.resolve().then((() => ts(1815)));
        await ss()
      } catch (ss) {
        console.warn(`${Zs} could not send the counts`, ss)
      }
    }
    async function dC() {
      for (; gC.size > 0;) await Promise.allSettled([...gC])
    }

    function eC() {
      cC.clear(), KC = 0, BC = !1, qC = 0, fC.clear(), RC = 0, LC.clear(), (0, fs.v)()
    }

    function NC(ss) {
      const Cs = "object" === typeof ss && null !== ss ? ss.type : ss;
      return "string" !== typeof Cs ? "sky not named" : `sky ${JSON.stringify(Array.from(Cs).slice(0,xC).join(""))}`
    }

    function mC(ss, Cs, ts, ks) {
      RC += Cs;
      for (const {
          code: Os,
          detail: zs
        }
        of ss) {
        var os, Es, Ps;
        const ss = (0, qs.le)(Os),
          Cs = (0, fs.j)(Os, zs),
          hs = Cs ? "CORE-RenderLinkPending" : `CORE-${ss}`,
          ps = (0, fs.d)(Os, zs),
          xs = null === ks || void 0 === ks ? void 0 : ks(Os, zs),
          Ds = void 0 !== (null === ps || void 0 === ps ? void 0 : ps.gpuDetails),
          Ts = Ds ? null === (os = (0, As.z)()) || void 0 === os ? void 0 : os.renderer : void 0,
          Ms = Ds ? ` ${(0,fs.p)()}` : "",
          ws = Array.from([Ts && `gpu ${(0,Hs.c)(Ts)}`, xs].filter(Boolean).join("; ")).slice(0, pC).join(""),
          Xs = `core error ${ss}${null!==(Es=null===ps||void 0===ps?void 0:ps.words)&&void 0!==Es?Es:""}${Ms}${ws?`: ${ws}`:""}`,
          Ss = {
            errorCode: String(Os),
            detail: String(zs),
            droppedBefore: String(RC),
            wasmBuild: ts.wasm,
            clientVersion: ts.client,
            ...null === ps || void 0 === ps ? void 0 : ps.gpuDetails,
            ...st(Os, zs)
          };
        null !== ps && (0, fs.s)(ps) ? QC((() => {
          console.warn(`${Zs} coreError ${hs}: ${Xs} (not sent: the session's render warnings of its kind went)`, Ss)
        })) : jC(Os) ? QC((() => {
          console.warn(`${Zs} coreError ${hs}: ${Xs} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Ss)
        })) : yC({
          kind: Cs ? "recovered" : tt(Os, zs),
          code: hs,
          site: Qs,
          fatal: !1,
          message: Xs,
          details: Ss,
          instance: null !== (Ps = null === ps || void 0 === ps ? void 0 : ps.instance) && void 0 !== Ps ? Ps : Ct(Os, zs)
        })
      }
    }

    function jC(ss) {
      if (ss !== qs.O.AudioUnknownSound && ss !== qs.O.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Cs,
        lobbyName: ts
      } = (0, Ps.b)();
      return null !== Cs && (!!(0, ks.j)(Cs) || ss === qs.O.AudioUnknownSound && (0, os.i)(Cs, ts))
    }

    function st(ss, Cs) {
      if (ss !== qs.O.RenderDeviceLost) return;
      const ts = Cs >>> qs.Y.LINKS_IN_FLIGHT_SHIFT & qs.Y.LINKS_IN_FLIGHT_MAX,
        ks = Cs >>> qs.Y.OLDEST_LINK_SHIFT & qs.Y.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(ts),
        oldestLinkMs: String(ks * qs.Y.OLDEST_LINK_UNIT_MS)
      }
    }

    function Ct(ss, Cs) {
      return ss === qs.O.RenderDeviceLost && 0 !== (Cs & qs.Y.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function tt(ss, Cs) {
      return ss === qs.O.JobsHeapGaveUp ? "meshHeap" : (0, fs.l)(ss, Cs) ? "linksReadAfterView" : (0, fs.h)(ss, Cs) ? "linkCensus" : "coreError"
    }

    function kt(ss) {
      return (0, ys.m)(ss instanceof Ws.b ? ss.trap : ss, Bs.D, Bs.eb)
    }

    function ot(ss, Cs, ts) {
      return Pt(ss, Cs, ts, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Et(ss, Cs, ts) {
      return Pt(ss, Cs, ts, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Pt(ss, Cs, ts, ks, os) {
      let {
        memoryDetails: Es = {},
        memoryStep: Ps
      } = ks;
      const {
        code: Os,
        details: zs,
        message: hs
      } = (0, vs.C)(ss, Cs), ps = [];
      Object.assign(zs, (0, is.g)(ss.error)), null !== ts && (zs.trapKind = ts.kind, null !== ts.panic && (zs.panic = (0, ys.k)(ts.panic)), ts.refusedBytes > 0 && (zs.refusedAllocation = String(ts.refusedBytes)), ps.push((0, ys.p)(ts.kind, ts.refusedBytes))), void 0 !== Ps && ps.push(`memory=${Ps}`);
      const xs = ss.error instanceof Ot;
      return xs && (0, gs.C)(), yC({
        kind: "crash",
        code: Os,
        site: ss.site,
        fatal: os,
        message: [...ps, hs].join("; "),
        details: {
          ...zs,
          ...Es,
          ...void 0 === Ps ? {} : {
            memoryStep: Ps
          }
        },
        error: ss.error,
        screen: xs ? ht("graphicsLost") : void 0
      })
    }
    class Ot extends Error {}

    function zt(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== ss && (0, gs.C)(), yC({
        kind: "unsupported",
        code: Cs,
        site: Is,
        fatal: !0,
        message: ts,
        details: {
          ...ks,
          cause: ss,
          status: Cs
        },
        screen: ht(ss)
      })
    }

    function ht(ss) {
      const Cs = (0, Es.w)(Xs.siteUsed),
        ts = (0, Ls.v)(ss, Cs),
        ks = "noContext" === ss || "graphicsLost" === ss ? (0, Ls.o)(ss, Cs) : null;
      return {
        text: ts,
        reload: "general:tryAgain" === ts.confirm,
        stillBlocked: ks
      }
    }

    function pt(ss, Cs, ts) {
      return yC({
        kind: "recovered",
        code: "reprobed" === ss ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Is,
        fatal: !1,
        message: ts,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Cs,
          step: ss
        }
      })
    }
    const xt = 9;

    function Dt(ss) {
      const Cs = "recovered" === ss.outcome ? "recovered" : "gave_up",
        ts = "load" === ss.step ? `wasm_load_${Cs}${ss.oom?"_oom":""}` : `no_context_${Cs}`;
      return "recovered" === ss.outcome ? `${ts}_t${Math.min(ss.tries,xt)}` : "load" === ss.step ? `${ts}_${ss.stage}` : ts
    }

    function qt(ss) {
      const {
        step: Cs,
        outcome: ts,
        tries: ks,
        detail: os,
        details: Es = {}
      } = ss, Ps = "load" === ss.step ? {
        stage: ss.stage,
        ...ss.oom ? {
          oom: "true"
        } : {}
      } : {};
      return yC({
        kind: "recovered",
        code: Dt(ss),
        site: Is,
        fatal: !1,
        message: os,
        details: {
          ...Es,
          step: Cs,
          outcome: ts,
          tries: String(ks),
          ...Ps
        }
      })
    }

    function ft(ss) {
      return yC({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: zC,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ss.join(",")
        }
      })
    }
    const Ht = "reload=wasm";

    function Tt(ss, Cs, ts) {
      return yC({
        kind: "unsupported",
        code: Cs,
        site: Is,
        fatal: !1,
        message: [Ht, ts].join("; "),
        details: {
          cause: ss,
          status: Cs,
          fallback: "wasmReload"
        }
      })
    }

    function Mt() {
      const {
        code: ss,
        message: Cs
      } = Us.b;
      return yC({
        kind: "unstreamedLoad",
        code: ss,
        site: Is,
        fatal: !1,
        message: Cs
      })
    }
    class wt extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Xt(ss) {
      return ss instanceof Gs.t ? 0 === ss.code ? "JOIN-matchmake" : `JOIN-${ss.code}` : ss instanceof Gs.e ? 0 === ss.code ? `JOIN-${ss.stage}` : `JOIN-${ss.stage}-${ss.code}` : ss instanceof Vs.d ? "JOIN-gameCode" : ss instanceof wt ? "JOIN-turnstilePage" : ss instanceof Gs.J ? "JOIN-trafficCheck" : ss instanceof us.d ? "JOIN-timeout" : "JOIN-network"
    }

    function At(ss, Cs) {
      const ts = (0, is.l)(ss),
        ks = {
          wasmBuild: Cs.wasm,
          clientVersion: Cs.client
        },
        os = ss instanceof wt ? {
          text: (0, Ls.p)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Es = (0, as.g)(ss),
        Ps = "expected" !== Es;
      return yC({
        kind: "join",
        code: Xt(ss),
        site: Ys,
        fatal: !0,
        message: ts,
        details: ks,
        error: ss,
        screen: os,
        toTransport: Ps,
        instance: Es
      })
    }

    function St(ss, Cs, ts) {
      var ks;
      const os = (0, as.g)(ss),
        Es = {
          cause: (ss instanceof Gs.e || ss instanceof Gs.t) && null !== (ks = ss.serverText) && void 0 !== ks ? ks : "",
          sinceJoinStart: (0, Ss.b)(ts.sinceJoinStartMs),
          game: ts.game,
          ...(0, Ss.l)(),
          wasmBuild: Cs.wasm,
          clientVersion: Cs.client
        };
      return yC({
        kind: "pageJoin",
        code: Xt(ss),
        site: Ys,
        fatal: !1,
        message: (0, is.l)(ss),
        details: Es,
        error: ss,
        toTransport: "unrecognised" === os,
        instance: os
      })
    }
    const ut = {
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

    function nt(ss, Cs) {
      let {
        unused: ts,
        answered: ks,
        ZJ: os
      } = ss;
      const {
        code: Es,
        message: Ps
      } = ut[ts], Os = {
        unused: ts,
        answered: String(ks),
        ZJ: String(os),
        wasmBuild: Cs.wasm,
        clientVersion: Cs.client
      };
      return yC({
        kind: "seat",
        code: Es,
        site: Ys,
        fatal: !1,
        message: Ps,
        details: Os
      })
    }

    function vt(ss, Cs, ts) {
      var ks;
      let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (ks = ss.name) && void 0 !== ks ? ks : String(ss.code);
      const Es = {
          closeCode: String(ss.code),
          recognised: String(null !== ss.name),
          closeReason: ts.closeReason,
          sinceJoined: (0, Ss.b)(ts.sinceJoinedMs),
          game: ts.game,
          ...(0, Ss.l)(),
          wasmBuild: Cs.wasm,
          clientVersion: Cs.client
        },
        Ps = null === ss.name && !(0, Ss.e)(ss.code);
      return yC({
        kind: "disconnect",
        code: os,
        site: ds,
        fatal: !1,
        message: "Left room",
        details: Es,
        toTransport: Ps
      })
    }

    function lt(ss, Cs) {
      const ts = {
        ...(0, Ts.m)(ss),
        wasmBuild: Cs.wasm,
        clientVersion: Cs.client
      };
      return yC({
        kind: "disconnect",
        code: `reconnect-${ss.reason}`,
        site: Ys,
        fatal: !1,
        message: "Reconnect failed",
        details: ts
      })
    }

    function Vt(ss) {
      return ss.error instanceof bs.h ? `MODEL-${ss.error.status}` : ss.error instanceof cs.n ? "MODEL-ring" : "MODEL-network"
    }

    function Gt(ss, Cs) {
      const ts = Vt(ss),
        ks = `model file ${ss.file} ${ss.startup?"(startup) ":""}could not load`,
        os = {
          file: String(ss.file),
          url: ss.url,
          wasmBuild: Cs.wasm,
          clientVersion: Cs.client
        };
      return yC({
        kind: ss.startup ? "model" : "modelLate",
        code: ts,
        site: es,
        fatal: ss.startup,
        message: ks,
        details: os,
        error: ss.error
      })
    }

    function Ft(ss, Cs) {
      const ts = {
        wasmBuild: Cs.wasm,
        clientVersion: Cs.client
      };
      return yC({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Ns,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: ts,
        error: ss
      })
    }

    function Bt(ss, Cs, ts) {
      const ks = {
        delayMs: String(Cs),
        wasmBuild: ts.wasm,
        clientVersion: ts.client
      };
      ss instanceof bs.h && (ks.status = String(ss.status));
      return yC({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Ns,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: ks,
        error: ss
      })
    }

    function bt(ss, Cs) {
      const ts = {
        wasmBuild: Cs.wasm,
        clientVersion: Cs.client
      };
      return yC({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: vs.y,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: ts,
        error: ss
      })
    }

    function ct(ss, Cs) {
      const ts = {
        wasmBuild: Cs.wasm,
        clientVersion: Cs.client
      };
      return yC({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: oC,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: ts,
        error: ss
      })
    }

    function Kt(ss, Cs, ts, ks) {
      const os = {
        wasmBuild: ks.wasm,
        clientVersion: ks.client
      };
      return yC({
        kind: "texturePackKeptOut",
        code: (0, xs.g)("wasm", ss, Cs),
        site: EC,
        fatal: !1,
        message: Cs.detail,
        details: os,
        error: ts
      })
    }

    function Rt(ss, Cs) {
      const {
        frames: ts,
        acks: ks,
        mask: os,
        outcome: Es
      } = ss, Ps = {
        frames: String(ts),
        acks: String(ks),
        mask: String(os),
        outcome: null !== Es && void 0 !== Es ? Es : "resynced",
        wasmBuild: Cs.wasm,
        clientVersion: Cs.client
      };
      return yC({
        kind: "recovered",
        code: "rejoined" === Es ? "CORE-eventOverflowRejoin" : "failed" === Es ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: tC,
        fatal: !1,
        message: `the event buffer refused records in ${ts} frames`,
        details: Ps
      })
    }

    function Lt(ss, Cs, ts) {
      return yC({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker was lost`,
        details: {
          reason: Cs,
          wasmBuild: ts.wasm,
          clientVersion: ts.client
        }
      })
    }

    function gt(ss, Cs, ts, ks) {
      const os = {
          reason: ss,
          pageBuild: ks.build,
          pageAgeMin: String(Math.floor(ks.ageMs / 6e4)),
          wasmBuild: ts.wasm,
          clientVersion: ts.client
        },
        Es = Cs ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return yC({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: vs.y,
        fatal: !1,
        message: Es,
        details: os
      })
    }

    function Ut(ss, Cs, ts) {
      const ks = {
        wasmBuild: ts.wasm,
        clientVersion: ts.client
      };
      return yC({
        kind: "recovered",
        code: ss,
        site: vs.n,
        fatal: !1,
        message: Cs,
        details: ks
      })
    }

    function yt(ss, Cs) {
      const ts = {
        lastReason: ss,
        wasmBuild: Cs.wasm,
        clientVersion: Cs.client
      };
      return yC({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: vs.y,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: ts
      })
    }

    function Wt(ss, Cs, ts) {
      return yC({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: vs.l,
        fatal: !1,
        message: `${(0,Fs.w)(ss)}: the session shed load`,
        details: {
          cause: ss,
          ...Cs,
          wasmBuild: ts.wasm,
          clientVersion: ts.client
        }
      })
    }

    function it(ss, Cs, ts, ks) {
      var os, Es;
      return {
        game: ss,
        cause: Cs,
        census: null === ts ? "none" : JSON.stringify(ts),
        gpu: null !== (os = null === (Es = (0, As.z)()) || void 0 === Es ? void 0 : Es.renderer) && void 0 !== os ? os : "",
        browser: (0, fs.p)(),
        wasmBuild: ks.wasm,
        clientVersion: ks.client
      }
    }

    function rt(ss, Cs, ts, ks) {
      const os = (0, fs.q)(),
        Es = {
          ...it(ss, Cs, ts, ks),
          renderWarned: String(os)
        },
        Ps = `first view drew no whole terrain in ${Ks.g/1e3} s, ${Cs}${os?", render warned":""}`;
      return yC({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: PC,
        fatal: !1,
        message: Ps,
        details: Es
      })
    }

    function Zt(ss, Cs, ts, ks, os) {
      const Es = {
          ...it(ss, ts.cause, ks, os),
          waitedMs: String(Math.round(Cs.waitedMs)),
          visibleMs: String(Math.round(Cs.visibleMs)),
          drawnMs: String(Math.round(Cs.drawnMs)),
          frames: String(Cs.frames),
          renderPending: String(ts.renderPending),
          viewWait: null === ts.wait ? "none" : ts.wait.slice(0, 6).join(",")
        },
        Ps = (0, ls.k)(Cs, ts);
      return yC({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: PC,
        fatal: !1,
        message: Ps,
        details: Es
      })
    }

    function Qt(ss, Cs, ts, ks, os) {
      const Es = (0, Ms.d)(),
        Ps = (0, Ms.b)(ss, Cs, ts, ks, Es),
        Os = {
          gpuModel: Es,
          wasmBuild: os.wasm,
          clientVersion: os.client
        };
      return yC({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: OC,
        fatal: !1,
        message: Ps,
        details: Os
      })
    }

    function Jt(ss, Cs, ts) {
      return yC({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker did not start`,
        details: {
          waitedMs: String(Math.round(Cs)),
          wasmBuild: ts.wasm,
          clientVersion: ts.client
        }
      })
    }

    function It(ss, Cs, ts) {
      return yC({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ss,
        fatal: !1,
        message: `the replay's ${ss} failed`,
        details: {
          wasmBuild: ts.wasm,
          clientVersion: ts.client
        },
        error: Cs
      })
    }

    function Yt(ss, Cs) {
      const ts = {
          wasmBuild: Cs.wasm,
          clientVersion: Cs.client
        },
        ks = ss instanceof Error ? ss.message : String(ss);
      return yC({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: hC,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: ts,
        instance: ks,
        error: ss
      })
    }
    const dt = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function et(ss) {
      if (0 === ss) return "none";
      const Cs = [60, 600, 3600].find((Cs => ss < Cs));
      return void 0 === Cs ? "ge3600" : `lt${Cs}`
    }

    function Nt(ss, Cs) {
      return null === ss ? "unbound" : (0, ws.e)(Cs - ss)
    }

    function mt(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (ss & qs.Y.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ss & qs.Y.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Hs.c)(et(ss&qs.Y.FRAMES))}`, `up ${(0,Hs.c)(Nt(Cs,ts))}`].filter(Boolean).join(", ")
    }

    function jt(ss, Cs, ts) {
      const ks = "lost" === Cs && void 0 !== ts ? ` (${ts})` : "";
      return `the ${ss} ${dt[Cs]}${ks}`
    }
    const sk = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Ck(ss, Cs, ts, ks) {
      var os;
      let {
        restoreLost: Es = !1,
        adapterRemembered: Ps = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Os = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const zs = null === ts || void 0 === ts ? void 0 : ts.message,
        hs = "pipeline_failed" === Cs ? Cs : ts instanceof ns.f ? "timeout" : (0, ws.o)("frames_refused" === Cs, "string" === typeof zs ? zs : ""),
        ps = null === ks.boundAtMs ? "unbound" : `up${(0,ws.d)(Os-ks.boundAtMs)}`,
        xs = null === ks.adapter ? "no adapter" : (0, ws.k)(ks.adapter),
        Ds = `${!0===ks.indirectHangs?" ih":""}${!0===ks.restoresSkipped?" nr":""}${Es?" rl":""}${Ps?" ar":""}`,
        qs = `${hs} ${(0,ns.g)()?"hidden":"visible"} ${ps}${Ds} ${xs}`;
      if ("webgpu" !== ss || "lost" !== Cs && "frames_refused" !== Cs) return {
        detail: qs,
        count: void 0
      };
      return {
        detail: qs,
        count: {
          errorKind: "render_lost",
          error: new Error(qs),
          code: (0, ws.v)(hs, null !== (os = ks.boundAtMs) && void 0 !== os ? os : Os, Os).code,
          fields: {
            renderBackend: rs.b.webgpu
          }
        }
      }
    }

    function tk(ss, Cs, ts) {
      const {
        count: ks
      } = Ck("webgpu", ss, Cs, ts);
      void 0 !== ks && rC(ks)
    }
    const kk = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Ek(ss) {
      var Cs;
      return null !== (Cs = ss instanceof Error ? ss.reason : void 0) && void 0 !== Cs ? Cs : ""
    }

    function Pk(ss, Cs, ks) {
      var os, Es, Ps, Os, zs;
      let {
        from: ps,
        cause: xs = "lost",
        restoreLost: Ds = !1,
        adapterRemembered: qs = !1,
        error: Ts,
        context: Ms = sk,
        session: As = kk
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Ss = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: us,
        count: ns
      } = Ck(ss, xs, Ts, Ms, {
        restoreLost: Ds,
        adapterRemembered: qs
      }, Ss), vs = {
        reloadFrom: null !== ps && void 0 !== ps ? ps : "",
        losses: String(Cs),
        cause: xs,
        detail: us,
        vendor: null !== (os = null === (Es = Ms.adapter) || void 0 === Es ? void 0 : Es.vendor) && void 0 !== os ? os : "",
        architecture: null !== (Ps = null === (Os = Ms.adapter) || void 0 === Os ? void 0 : Os.architecture) && void 0 !== Ps ? Ps : "",
        indirectHangs: String(Ms.indirectHangs),
        restoresSkipped: String(Ms.restoresSkipped),
        restoreLost: String(Ds),
        adapterRemembered: String(qs),
        lossReason: Ek(Ts),
        samples: String(As.samples),
        sunShadows: String(As.sunShadows),
        renderDistance: String(As.renderDistance),
        gpuFamily: null !== (zs = (0, hs.c)()) && void 0 !== zs ? zs : "",
        browser: (0, fs.p)(),
        siteUsed: Xs.siteUsed,
        wasmBuild: ks.wasm,
        clientVersion: ks.client
      }, ls = "webgpu" !== ss && void 0 !== ps ? function(ss, Cs, ts, ks) {
        return `: ${ss}, ${Cs?"restore lost":"not restored"}, up ${(0,Hs.c)(Nt(ts,ks))}`
      }(ps, Ds, Ms.boundAtMs, Ss) : "", Vs = `${jt(ss,xs)}${ls}`, Gs = yC({
        kind: "recovered",
        code: "CORE-renderLost",
        site: sC,
        fatal: !1,
        message: Vs,
        details: vs,
        error: Ts,
        countAs: ns
      });
      return JC("ga", (async () => {
        const {
          logError: Cs
        } = await Promise.resolve().then((() => ts(4686))), ks = `${ws.b["webgpu"===ss?"WebGPU":"WebGL2"]}\n Error: ${us}`;
        Cs("warning", ks), Cs("error", ks)
      })), Gs
    }

    function Ok(ss, Cs) {
      var ts, ks;
      const os = null === ss.name ? "TEXTURE-sources" : null === ss.url ? "TEXTURE-nourl" : ss.error instanceof Rs.d ? `TEXTURE-${ss.error.status}` : "TEXTURE-network",
        Es = null === ss.name ? "terrain textures could not load" : `terrain texture ${ss.name} could not load`,
        Ps = {
          texture: null !== (ts = ss.name) && void 0 !== ts ? ts : "",
          url: null !== (ks = ss.url) && void 0 !== ks ? ks : "",
          wasmBuild: Cs.wasm,
          clientVersion: Cs.client
        };
      return yC({
        kind: "terrainTexture",
        code: os,
        site: vs.w,
        fatal: !1,
        message: Es,
        details: Ps,
        error: ss.error
      })
    }
    const zk = {
      previewAnimations: {
        site: CC,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: kC,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function hk(ss, Cs, ts, ks) {
      const {
        site: os,
        prefix: Es,
        name: Ps
      } = zk[ss], {
        stage: Os,
        error: zs
      } = ts;
      return yC({
        kind: ss,
        code: "decode" === Os ? null === zs ? `${Es}-decode` : `${Es}-trap` : zs instanceof bs.h ? `${Es}-${zs.status}` : `${Es}-network`,
        site: os,
        fatal: !1,
        message: "decode" === Os ? `${Ps} did not decode` : `${Ps} could not load`,
        details: {
          url: Cs,
          wasmBuild: ks.wasm,
          clientVersion: ks.client
        },
        error: zs
      })
    }
    const pk = "staleBuild";

    function xk(ss, Cs, ts) {
      const ks = {
          failedSite: ss.site,
          url: ss.url,
          from: ss.from,
          sameBuild: String(ss.from === Cs),
          reloadMs: String(Math.max(0, Date.now() - ss.at)),
          wasmBuild: ts.wasm,
          clientVersion: ts.client
        },
        os = `reloaded into a newer build after ${ss.site} failed to load: ${ss.error}`;
      return yC({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: pk,
        fatal: !1,
        message: os,
        details: ks
      })
    }
  },
  39156: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      g: () => os,
      k: () => Ps,
      o: () => zs
    });
    var ks = ts(6665);
    const os = 3e4,
      Es = 900;

    function Ps(ss, Cs) {
      const ts = null === ss ? 0 : Cs - ss;
      return ts <= Es ? ts : 0
    }
    class Os {
      constructor(ss) {
        this.Rx = ss, this.waitedMs = 0, this.lastMs = null
      }
      frame(ss, Cs) {
        return !!Cs || (this.waitedMs += Ps(this.lastMs, ss), this.lastMs = ss, !(this.waitedMs < os) && (this.Rx(), !0))
      }
    }

    function zs(ss, Cs) {
      return 0 === (ss & ks.Q.ChunkRequested) ? "no_chunk_request" : 0 === (ss & ks.Q.ChunkStored) ? "chunk_not_stored" : 0 === (ss & ks.Q.MeshLanded) ? "not_meshed" : null === Cs ? "no_frame_drawn" : 0 === Cs.terrainParts ? "no_terrain_parts" : Cs.terrainCompiling > 0 ? "terrain_compiling" : Cs.terrainOpaque + Cs.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39148: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      g: () => Ps,
      k: () => ps
    });
    var ks = ts(818),
      os = ts(39156);
    const Es = ["view", "startup", "skipped"];

    function Ps(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      return 0 === ss.clientWidth || 0 === ss.clientHeight || 0 === Cs.width || 0 === Cs.height
    }

    function Os(ss) {
      if (null === ss) return "none";
      const [Cs, ts, ks, os] = ss, Es = [
        ["link", Cs],
        ["terrain", ts],
        ["hO", ks],
        ["other", os]
      ];
      let Ps = "none",
        Os = 0;
      for (const [zs, hs] of Es) hs > Os && (Ps = zs, Os = hs);
      return Ps
    }
    class zs {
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
      playerChunk(ss, Cs) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ss, Cs || this.pageShown(ss))
      }
      pageShown(ss) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ss, this.gap.restart(ss))
      }
      animationFrame(ss, Cs, ts) {
        !this.open || null === this.visibleFromMs || ss <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Cs ? this.gap.paced() : "skipped" === Cs ? this.undrawn.skipped++ : "none" === Cs && this.undrawn[ts ? "startup" : "view"]++)
      }
      frame(ss) {
        this.open && (this.drawnMs += (0, os.k)(this.lastFrameMs, ss), this.lastFrameMs = ss, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ss, Cs) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const ts = null === this.visibleFromMs ? null : this.gap.words(!1, Cs);
        return this.gap.stop(), {
          end: ss,
          waitedMs: Math.max(Cs - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Cs - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: ts
        }
      }
    }

    function hs(ss) {
      return ss < 5e3 ? "brief" : ss < 15e3 ? "short" : ss < 6e4 ? "long" : "very_long"
    }

    function ps(ss, Cs) {
      var ts, os;
      const Ps = [...null === ss.page ? [] : ss.page.split(" "), ...Es.filter((Cs => ss.undrawn[Cs] > 0)).map((ss => `undrawn:${ss}`)), ...Cs.canvasEmpty ? ["canvas:empty"] : []],
        zs = [
          ["", `first view unshown, ${Cs.cause}, ended ${ss.end}`],
          [", ", 0 === ss.visibleMs ? "visible none" : `visible ${hs(ss.visibleMs)}`],
          [", ", 0 === ss.frames ? "no frames" : `drew ${hs(ss.drawnMs)}`], ...Ps.map(((ss, Cs) => [0 === Cs ? ", " : " ", ss])), [", ", `waited ${hs(ss.waitedMs)}`],
          [", ", Cs.bound ? "bound" : "unbound"], ...Cs.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", Cs.startupLoaded ? "startup in" : "startup out"],
          [", ", Cs.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${Os(Cs.wait)}${(null!==(ts=null===(os=Cs.wait)||void 0===os?void 0:os[4])&&void 0!==ts?ts:0)>0?" gapped":""}`]
        ];
      let ps = "";
      for (const [Es, Os] of zs) {
        const ss = ps + Es + Os;
        if (ss.length > ks.ab) break;
        ps = ss
      }
      return ps
    }
  },
  39159: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      g: () => Ms,
      h: () => Hs,
      k: () => Ts,
      o: () => Ds,
      s: () => qs,
      v: () => ps,
      y: () => xs,
      z: () => fs
    });
    class ks extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let os = null,
      Es = null,
      Ps = null;
    const Os = [];
    let zs = null;

    function hs(ss, Cs) {
      try {
        ss(Cs)
      } catch (ts) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", ts)
      }
    }

    function ps() {
      return zs
    }

    function xs(ss) {
      Os.push(ss), null !== zs && hs(ss, zs)
    }

    function Ds(ss) {
      return os ??= Promise.all([ts.e(92), ts.e(123), ts.e(95), ts.e(176), ts.e(99), ts.e(242), ts.e(280), ts.e(122), ts.e(266), ts.e(140), ts.e(269), ts.e(102), ts.e(333), ts.e(241), ts.e(334), ts.e(101), ts.e(55), ts.e(191), ts.e(229), ts.e(114), ts.e(141), ts.e(306), ts.e(76)]).then((() => ts(45401))).then((Cs => {
        Cs.loadAudio(ss), zs = Cs;
        for (const ss of Os) hs(ss, Cs);
        return Cs
      })).catch((ss => {
        throw os = null, ss
      })), os
    }
    async function qs(ss, Cs) {
      try {
        const ts = await Ds(ss);
        await ts.loadClientGame(Cs)
      } catch (ts) {
        throw new ks(ts)
      }
    }

    function fs(ss, Cs) {
      Es = {
        running: ss,
        shell: Cs
      }
    }

    function Hs() {
      return Ps
    }
    async function Ts(ss) {
      const Cs = Es;
      if ((null === Cs || void 0 === Cs ? void 0 : Cs.running) !== ss) throw new Error("the core's session has ended");
      const ts = await Ds(Cs.shell.audio).catch((ss => {
        throw new ks(ss)
      }));
      if (null !== Ps) return Ps;
      if (Es !== Cs || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ps = ts.startGameHost(ss, Cs.shell), null === Ps) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ps
    }

    function Ms() {
      null !== Ps && (null !== zs ? zs.endGameHost(Ps) : Ps.closeGame()), Ps = null, Es = null
    }
  },
  39049: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = {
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
  39163: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => zs,
      F: () => Ds,
      J: () => xs,
      N: () => Os,
      e: () => hs,
      i: () => Es,
      m: () => Ps,
      q: () => os,
      t: () => qs,
      x: () => ps
    });
    var ks = ts(2190);
    const os = new Uint8Array([12]),
      Es = 2e3,
      Ps = 257;

    function Os(ss) {
      const Cs = new Uint8Array(4);
      return new DataView(Cs.buffer).setUint32(0, ss, !0), Cs
    }
    class zs extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class hs extends Error {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ss), this.stage = Cs, this.code = ts, this.serverText = ks, this.socketOpened = os, this.name = "JoinError"
      }
    }
    class ps extends Error {
      constructor(ss) {
        super(ss), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class xs extends Error {
      constructor(ss) {
        super((0, ks.i)(ss), {
          cause: ss
        }), this.name = "TrafficCheckError"
      }
    }
    class Ds extends Error {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ss, {
          cause: ts
        }), this.networkLost = Cs, this.httpStatus = ks, this.name = "SeatRequestError"
      }
    }
    class qs extends Error {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.code = Cs, this.serverText = ts, this.name = "MatchmakeError"
      }
    }
  },
  39166: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => qs,
      g: () => Ds,
      i: () => fs
    });
    var ks = ts(4191),
      os = ts(2895),
      Es = ts(39173),
      Ps = ts(8403),
      Os = ts(39182),
      zs = ts(39163),
      hs = ts(39188);
    const ps = "seat reservation expired.",
      xs = "early_leave";

    function Ds(ss) {
      if (ss instanceof Ps.d) return "expected";
      if (ss instanceof zs.F) return ss.networkLost ? "expected" : "unrecognised";
      if (ss instanceof zs.e) {
        if ("closed" === ss.stage && (0 === ss.code || (0, os.e)(ss.code))) return "expected";
        if ("roomError" === ss.stage && (ss.serverText === ps || ss.serverText === xs)) return "expected"
      }
      return ss instanceof zs.e || ss instanceof zs.t ? null === (0, Os.c)(ss.code).name ? "unrecognised" : "known" : (0, ks.f)(ss) ? "expected" : ss instanceof zs.J || ss instanceof hs.c ? "known" : "unrecognised"
    }

    function qs(ss) {
      return ss instanceof Ps.d ? "timedOut" : "expected" !== Ds(ss) || (0, ks.f)(ss) || ss instanceof zs.e && 1001 === ss.code ? void 0 : "failed"
    }

    function fs(ss) {
      return ss instanceof zs.e && "attach" !== ss.stage ? (0, Es.b)(ss, "closed" !== ss.stage || ss.socketOpened ? "socket" : "socket_unopened") : ss instanceof zs.F ? {
        at: "seat_lost",
        code: ss.httpStatus
      } : ss instanceof zs.t || ss instanceof Ps.d ? (0, Es.b)(ss, ss instanceof Ps.d ? ss.leg : "seat") : void 0
    }
  },
  39191: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      e: () => Ds,
      f: () => xs
    });
    var ks = ts(21);
    const os = "wasmJoinWarm",
      Es = 8,
      Ps = 64;

    function Os(ss) {
      return "number" === typeof ss && Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }

    function zs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        game: Cs,
        codes: ts
      } = ss;
      return "string" === typeof Cs && "" !== Cs && Array.isArray(ts) && ts.every(Os)
    }

    function hs(ss) {
      const Cs = ss.getItem(os);
      return Array.isArray(Cs) ? Cs.filter(zs).slice(0, Es) : []
    }

    function ps(ss) {
      var Cs;
      const ts = hs(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.i),
        os = null === ss ? ts[0] : ts.find((Cs => Cs.game === ss));
      return Uint32Array.from(null !== (Cs = null === os || void 0 === os ? void 0 : os.codes.slice(0, Ps)) && void 0 !== Cs ? Cs : [])
    }

    function xs() {
      var ss, Cs;
      return null !== (ss = null === (Cs = hs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ks.i)[0]) || void 0 === Cs ? void 0 : Cs.game) && void 0 !== ss ? ss : null
    }

    function Ds(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks.i;
      const zs = Array.from(Cs).filter(Os).slice(0, Ps);
      if ("" === ss || 0 === zs.length) return;
      const ps = hs(ts).filter((Cs => Cs.game !== ss));
      ts.setItem(os, [{
        game: ss,
        codes: zs
      }, ...ps].slice(0, Es))
    }
  },
  39198: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      g: () => hs,
      k: () => qs,
      n: () => xs
    });
    var ks = ts(2829),
      os = ts(6656),
      Es = ts(39203),
      Ps = ts(39206),
      Os = ts(38812);
    const zs = 395,
      hs = 2147483648,
      ps = new Uint8Array(0);
    class xs extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Ds extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class qs {
      constructor(ss, Cs, ts) {
        var ks, os, Ps, Os;
        let zs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ss, this.build = Cs, this.onFailure = ts, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Gx = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (ks = zs.fetchFile) && void 0 !== ks ? ks : ss => (0, Es.j)(ss), this.onWritten = null !== (os = zs.onWritten) && void 0 !== os ? os : null, this.onTaken = null !== (Ps = zs.onTaken) && void 0 !== Ps ? Ps : null, this.onPackFileFailed = null !== (Os = zs.onPackFileFailed) && void 0 !== Os ? Os : null, this.startupLeft = new Set(ss.startup);
        for (const Es of ss.startup) this.request(Es)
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
        const Cs = this.pending.get(ss);
        if (!0 === (null === Cs || void 0 === Cs ? void 0 : Cs.ask)) return;
        const ts = this.Jx(ss, !0);
        ts.recheck = void 0 !== Cs;
        const ks = this.drawn.get(ss);
        if (void 0 !== ks) return ts.hO = !0, ts.recheck = !0, void this.fetch(ss, ts, ks);
        this.fetchWanted(ss, ts)
      }
      async refresh() {
        const ss = ++this.refreshes,
          Cs = new Set;
        for (const Ps of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ss of Ps) 0 === (ss & Es.g) && Cs.add(ss);
        const ts = [...Cs];
        let ks;
        try {
          ks = await Promise.all(ts.map((ss => this.wanted(ss))))
        } catch {
          return null
        }
        if (ss !== this.refreshes) return null;
        const os = {
          resent: 0,
          refetched: 0,
          delivered: ts.filter((ss => this.drawn.has(ss))).length
        };
        return ts.forEach(((ss, Cs) => {
          const {
            url: ts,
            inPlaceOf: Es
          } = ks[Cs], Ps = this.pending.get(ss);
          if (void 0 !== Ps) {
            if (Ps.hO || void 0 === Ps.url) return void(Ps.recheck = !0);
            if (Ps.url === ts) return;
            os.refetched++;
            const Cs = this.Jx(ss, Ps.ask);
            return Cs.recheck = Ps.recheck, void this.fetch(ss, Cs, ts, Es)
          }
          const Os = this.written.get(ss);
          void 0 === Os ? this.drawn.get(ss) !== (null !== ts && void 0 !== ts ? ts : void 0) && (os.resent++, this.fetch(ss, this.Jx(ss, !1), ts, Es)) : Os.url !== (null !== ts && void 0 !== ts ? ts : "") && (Os.attempt.recheck = !0)
        })), os
      }
      taken(ss, Cs) {
        const ts = new Set,
          ks = new Set;
        for (const os of Array.from(Cs)) 0 === (os & hs) ? ts.add(os) : ks.add((os & ~hs) >>> 0);
        for (const [os, Es] of this.written) Es.seq > ss || (this.written.delete(os), ts.has(Es.seq) ? this.refusedFile(os, Es) : this.takenFile(os, Es, !Es.empty && !ks.has(Es.seq)))
      }
      takenFile(ss, Cs, ts) {
        const {
          attempt: ks
        } = Cs;
        if (ts) {
          var os;
          this.drawn.set(ss, Cs.url), this.undrawn.delete(ss), void 0 !== ks.inPlaceOf ? this.refusedPack.set(ss, ks.inPlaceOf) : ks.hO || this.refusedPack.delete(ss), null === (os = this.onTaken) || void 0 === os || os.call(this, ss, !0);
          const ts = this.pending.get(ss);
          if (!0 === (null === ts || void 0 === ts ? void 0 : ts.hO) && ts.url !== Cs.url) {
            const ts = this.Jx(ss, !0);
            ts.hO = !0, ts.recheck = !0, this.fetch(ss, ts, Cs.url)
          }
        } else {
          var Es;
          this.drawn.has(ss) || this.undrawn.add(ss), null === (Es = this.onTaken) || void 0 === Es || Es.call(this, ss, !1)
        }
        ks.recheck && this.resendIfChanged(ss)
      }
      refusedFile(ss, Cs) {
        var ts, ks;
        if (null === (ts = this.onTaken) || void 0 === ts || ts.call(this, ss, !1), this.refusedPack.set(ss, Cs.url), this.pending.has(ss)) return void(null === (ks = this.onPackFileFailed) || void 0 === ks || ks.call(this, ss, fs(Cs.url)));
        const os = this.Jx(ss, Cs.attempt.ask);
        os.recheck = Cs.attempt.recheck, this.afterRefusal(ss, os, Cs.url)
      }
      async afterRefusal(ss, Cs, ts) {
        var ks;
        let os;
        try {
          os = await this.wanted(ss)
        } catch (Es) {
          return void(this.pending.get(ss) === Cs && this.giveUp(ss, Cs, ts, Es))
        }
        this.pending.get(ss) === Cs && (os.inPlaceOf !== ts ? Cs.ask || (null !== (ks = os.url) && void 0 !== ks ? ks : void 0) !== this.drawn.get(ss) ? this.fetch(ss, Cs, os.url, os.inPlaceOf) : this.pending.delete(ss) : this.fallBack(ss, Cs, ts, fs(ts)))
      }
      Jx(ss, Cs) {
        const ts = {
          url: void 0,
          ask: Cs,
          hO: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ss, ts);
        for (let ks = this.ready.length - 1; ks >= 0; ks--) this.ready[ks].file === ss && this.ready.splice(ks, 1);
        return ts
      }
      async wanted(ss) {
        const Cs = await this.files.url(ss);
        return null !== Cs && this.refusedPack.get(ss) === Cs ? {
          url: await this.files.shippedUrl(ss),
          inPlaceOf: Cs
        } : {
          url: Cs,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ss, Cs) {
        const ts = this.files.url(ss);
        ts instanceof Promise ? ts.then((ts => {
          this.fetchFound(ss, Cs, ts)
        }), (ts => {
          this.pending.get(ss) === Cs && this.giveUp(ss, Cs, "", ts)
        })) : this.fetchFound(ss, Cs, ts)
      }
      fetchFound(ss, Cs, ts) {
        null !== ts && this.refusedPack.get(ss) === ts ? Promise.resolve(this.files.shippedUrl(ss)).then((ks => {
          this.fetch(ss, Cs, ks, ts)
        }), (ks => {
          this.pending.get(ss) === Cs && this.giveUp(ss, Cs, ts, ks)
        })) : this.fetch(ss, Cs, ts)
      }
      fetch(ss, Cs, ts, ks) {
        this.pending.get(ss) === Cs && (Cs.url = ts, Cs.inPlaceOf = ks, null !== ts ? this.load(ss, Cs, ts) : this.buildFile(ss, Cs, "", ps))
      }
      load(ss, Cs, ts) {
        const ks = this.Gx.get(ss);
        (null === ks || void 0 === ks ? void 0 : ks.url) !== ts ? this.fetchFile(ts).then((ks => {
          var os, Es;
          this.pending.get(ss) === Cs && (this.keptTotal += ks.byteLength - (null !== (os = null === (Es = this.Gx.get(ss)) || void 0 === Es ? void 0 : Es.glb.byteLength) && void 0 !== os ? os : 0), this.Gx.set(ss, {
            url: ts,
            glb: ks
          }), this.buildFile(ss, Cs, ts, ks))
        }), (ks => {
          this.pending.get(ss) === Cs && this.fallBack(ss, Cs, ts, ks)
        })) : this.buildFile(ss, Cs, ts, ks.glb)
      }
      buildFile(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ps = ks.byteLength > 0 && (0, Es.k)(ts) ? (ss | Es.e) >>> 0 : ss;
        this.queueRecord(ss, Cs, ts, ks, this.build(Ps, ks), os)
      }
      queueRecord(ss, Cs, ts, ks, Es, Os) {
        Es.then((Es => {
          if (this.pending.get(ss) !== Cs) return;
          if (os.y + (0, os.Ce)(Es.byteLength) > os.Wc) return void this.ringRefused(ss, Cs, ts, new xs(`${Hs(ts)}'s record is ${Es.byteLength-Ps.c} bytes, past the cmd ring's ${os.Wc}`), Os);
          const zs = {
            file: ss,
            url: ts,
            payload: Es,
            glb: ks,
            attempt: Cs
          };
          Os ? this.ready.unshift(zs) : this.ready.push(zs)
        }))
      }
      async fallBack(ss, Cs, ts, ks) {
        var os;
        let Es = null,
          Ps = ks;
        try {
          Es = await this.files.shippedUrl(ss)
        } catch (Os) {
          Ps = Os
        }
        this.pending.get(ss) === Cs && (null !== Es && Es !== ts ? (null === (os = this.onPackFileFailed) || void 0 === os || os.call(this, ss, ks), Cs.ask || this.drawn.get(ss) !== Es ? (Cs.url = Es, Cs.inPlaceOf = ts, this.load(ss, Cs, Es)) : this.pending.delete(ss)) : this.giveUp(ss, Cs, ts, Ps))
      }
      ringRefused(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Es.k)(ts) ? this.fallBack(ss, Cs, ts, ks): this.giveUp(ss, Cs, ts, ks, os)
      }
      giveUp(ss, Cs, ts, os) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ss,
          url: Hs(ts),
          error: os,
          startup: this.startupLeft.has(ss)
        }), Cs.ask || !this.drawn.has(ss) ? (0, ks.U)(os) ? this.queueRecord(ss, Cs, ts, ps, Promise.resolve((0, Ps.i)(ss, (0, Os.l)(os))), Es) : this.buildFile(ss, Cs, ts, ps, Es) : this.pending.delete(ss)
      }
      async resendIfChanged(ss) {
        var Cs;
        if (0 !== (ss & Es.g)) return;
        let ts;
        try {
          ts = await this.wanted(ss)
        } catch {
          return
        }(null !== (Cs = ts.url) && void 0 !== Cs ? Cs : void 0) === this.drawn.get(ss) || this.pending.has(ss) || this.written.has(ss) || this.fetch(ss, this.Jx(ss, !1), ts.url, ts.inPlaceOf)
      }
      drain(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ss) return;
        let ts = 0,
          ks = 0;
        for (; ks < this.ready.length && ts < 262144;) {
          const Os = this.ready[ks];
          if (this.written.has(Os.file)) {
            ks++;
            continue
          }
          const ps = this.nextSeq;
          new DataView(Os.payload.buffer, Os.payload.byteOffset, Os.payload.byteLength).setUint32(Ps.d, ps, !0);
          const Ds = Os.attempt.hO && Os.glb.byteLength > 0 && this.drawn.get(Os.file) === Os.url;
          if (ss(zs, Ds ? 1 : 0, Os.payload)) {
            if (this.nextSeq = ps >= hs - 1 ? 1 : ps + 1, this.ready.splice(ks, 1), ts += Os.payload.byteLength, this.pending.delete(Os.file), this.startupLeft.delete(Os.file), this.written.set(Os.file, {
                seq: ps,
                url: Os.url,
                empty: 0 === Os.glb.byteLength,
                attempt: Os.attempt
              }), Os.glb.byteLength > 0) try {
              var os;
              null === (os = this.onWritten) || void 0 === os || os.call(this, Os.file, Os.glb)
            } catch (Es) {
              console.warn("ModelFeed: reading the file's images failed", Es)
            }
          } else {
            if (null === Cs || 0 === Os.glb.byteLength || Cs(Os.payload.byteLength)) return;
            this.ready.splice(ks, 1);
            const ss = new xs(`${Hs(Os.url)}'s record is ${Os.payload.byteLength-Ps.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Os.file, Os.attempt, Os.url, ss, !0)
          }
        }
      }
    }

    function fs(ss) {
      return new Ds(`presentation refused ${Hs(ss)}`)
    }

    function Hs(ss) {
      return ss.startsWith("data:") ? `${ss.slice(0,Math.min(Math.max(ss.indexOf(","),5),64))},...` : ss
    }
  },
  39203: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      g: () => Es,
      j: () => ps,
      k: () => Os,
      l: () => hs,
      n: () => zs
    });
    var ks = ts(2829),
      os = ts(5144);
    const Es = 2147483648,
      Ps = 1073741824;

    function Os(ss) {
      return ss.startsWith("data:")
    }

    function zs(ss) {
      let {
        onTableFailed: Cs,
        packUrl: ts
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ks = hs();
      ks.catch((ss => {
        null === Cs || void 0 === Cs || Cs(ss)
      }));
      const os = async Cs => (await ks).fileUrl((Cs & ~Es) >>> 0, ss);
      return {
        startup: [],
        url: async ss => {
          if (ts && 0 === (ss & Es)) {
            const Cs = await ks,
              os = Cs.filePackName(ss),
              Es = null === os || "lifeform" === Cs.fileSource(ss) ? null : ts(os);
            if (null !== Es) return Es
          }
          return os(ss)
        },
        shippedUrl: os
      }
    }

    function hs() {
      return ts.e(55).then((() => ts(45409)))
    }
    async function ps(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ss.startsWith("data:") ? (0, os.b)(ss.slice(ss.indexOf(",") + 1), Cs) : (0, ks.J)(ss, {
        spare: Cs
      })
    }
  },
  39206: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      d: () => hs,
      e: () => fs,
      i: () => Ds,
      m: () => xs,
      n: () => qs
    });
    const ks = 826427981,
      os = 1,
      Es = 2,
      Ps = 44,
      Os = 58,
      zs = 8,
      hs = 4;

    function ps(ss, Cs, ts) {
      const os = (new TextEncoder).encode(ts),
        Es = zs + 4 * (Cs.length + 2),
        Ps = new Uint8Array(Es + (os.byteLength + 3 & -4)),
        Os = new DataView(Ps.buffer);
      return Os.setUint32(0, ss, !0), Os.setUint32(zs, ks, !0), Cs.forEach(((ss, Cs) => {
        Os.setUint32(zs + 4 * (Cs + 1), ss, !0)
      })), Os.setUint32(Es - 4, os.byteLength, !0), Ps.set(os, Es), Ps
    }

    function xs(ss, Cs) {
      return ps(ss, [Es], Cs)
    }

    function Ds(ss, Cs) {
      return ps(ss, [os, Os], Cs)
    }

    function qs(ss, Cs) {
      return ps(ss, [os, Ps], Cs)
    }

    function fs(ss) {
      const Cs = zs;
      if (ss.byteLength < Cs + 12) return !1;
      const ts = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      return ts.getUint32(Cs, !0) === ks && ts.getUint32(Cs + 4, !0) === os && ts.getUint32(Cs + 8, !0) === Ps
    }
  },
  39055: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      d: () => ps,
      e: () => Ps,
      f: () => zs
    });
    var ks = ts(38812);
    class os extends Error {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ss}: the module trapped${ts?" in an earlier call":""}: ${String(Cs)}`, {
          cause: Cs
        }), this.site = ss, this.trap = Cs, this.earlier = ts, this.name = "ModuleTrapError", Cs instanceof Error && void 0 !== Cs.stack && (this.stack = `${this.name}: ${this.message}\n${Cs.stack}`)
      }
    }
    const Es = new WeakMap;

    function Ps(ss) {
      return Es.has(ss)
    }

    function Os(ss, Cs) {
      Es.has(ss) || Es.set(ss, Cs)
    }

    function zs(ss, Cs) {
      return !!(0, ks.h)(Cs) && (Os(ss, Cs), !0)
    }
    const hs = [
      ["error", ss => ss.error],
      ["unhandledrejection", ss => ss.reason]
    ];

    function ps(ss, Cs, ts) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Es.has(ss) ? Promise.reject(new os(Cs, Es.get(ss), !0)) : new Promise(((Es, zs) => {
        const ps = ts => {
            Os(ss, ts), qs(), zs(new os(Cs, ts))
          },
          xs = ss => {
            ss instanceof WebAssembly.RuntimeError ? ps(ss) : (qs(), zs(ss))
          },
          Ds = hs.map((ss => {
            let [Cs, ts] = ss;
            return [Cs, ss => {
              const Cs = ts(ss);
              (0, ks.h)(Cs) && ps(Cs)
            }]
          })),
          qs = () => {
            for (const [ss, Cs] of Ds) null === Ps || void 0 === Ps || Ps.removeEventListener(ss, Cs)
          };
        for (const [ss, Cs] of Ds) null === Ps || void 0 === Ps || Ps.addEventListener(ss, Cs);
        let fs;
        try {
          fs = ts()
        } catch (Hs) {
          return void xs(Hs)
        }
        fs.then((ss => {
          qs(), Es(ss)
        }), xs)
      }))
    }
  },
  39042: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Us,
      f: () => Rs,
      i: () => sC,
      m: () => es,
      o: () => Ks,
      p: () => gs,
      q: () => bs,
      r: () => is,
      s: () => Zs,
      u: () => PC,
      y: () => EC,
      C: () => ds,
      G: () => ys,
      K: () => Is,
      O: () => OC,
      R: () => Ys,
      S: () => CC,
      T: () => Ns,
      X: () => Qs,
      $: () => zC
    });
    var ks = ts(110),
      os = ts(12),
      Es = ts(5500),
      Ps = ts(758),
      Os = ts(957),
      zs = ts(21),
      hs = ts(1061),
      ps = ts(943),
      xs = ts(39044),
      Ds = ts(39062),
      qs = ts(39072),
      fs = ts(881),
      Hs = ts(91);
    const Ts = 1,
      Ms = 2;

    function ws(ss) {
      return function(ss, Cs, ts, ks) {
        if ("android" === Cs && !ts) return "flush" === ks ? "webgl" === ss ? Ts : void 0 : "pause_compiles" !== ks || "webgl" !== ss && "webgpu" !== ss ? void 0 : Ms
      }(ss, (0, Hs.pageOperatingSystem)(), (0, Hs.isMobileApp)(), fs.b.android_held_frames_v1)
    }
    var Xs = ts(39083);
    const As = 1,
      Ss = new Set(["intel_gen7_8", "intel_gen9"]);

    function us(ss) {
      return function(ss, Cs, ts) {
        if ("webgl" !== ss || "windows" !== Cs) return;
        const ks = ts();
        return null !== ks && Ss.has(ks) ? As : void 0
      }(ss.backend, (0, Hs.pageOperatingSystem)(), (() => (0, Xs.b)(ss)))
    }
    var ns = ts(39087),
      vs = (ts(39128), ts(39231)),
      ls = ts(39110),
      Vs = ts(39064);
    const Gs = "wasmJoinBuild";
    let as = null,
      Fs = null,
      Bs = null;

    function bs(ss) {
      Bs = ss
    }
    let cs = !1;

    function Ks() {
      cs = !0
    }

    function Rs() {
      return cs
    }
    let Ls = !1;

    function gs() {
      Ls = !0
    }

    function Us() {
      return Ls
    }

    function ys() {
      return Bs
    }
    let Ws = null;

    function is(ss) {
      Ws = ss, (0, Os.c)(ss), hs.c.noteOpened()
    }
    const rs = "wasmClientRenderLost";

    function Zs() {
      zs.m.setItem(rs, !0)
    }

    function Qs() {
      return !0 === zs.m.getItem(rs)
    }

    function Is() {
      return Ws
    }

    function Ys() {
      if (null === as) {
        zs.i.removeItem("wasmLastPick"), zs.i.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Os.g)(), as = (0, ps.l)().then((() => (0, xs.v)(ns.g))).then((ss => (hs.c.notePick(ss), null === ss || (0, xs.l)(ss) || (Fs = vs.b[ss.backend], os.c.followGameGpu("webgpu" === ss.backend ? ss.adapter : null), "webgpu" === ss.backend && (0, ls.c)()), ss)))
      }
      return as
    }

    function ds() {
      return Fs
    }

    function es(ss) {
      return ss ? ss.load() : Promise.resolve().then((function() {
        var ss = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ss.code = "MODULE_NOT_FOUND", ss
      })).then((ss => ss.bloxdWasmClient))
    }

    function Ns(ss) {
      zs.i.setItem(Gs, ss)
    }

    function ms(ss, Cs) {
      const ts = zs.i.getItem(Gs);
      return null === ts ? function(ss) {
        if (void 0 !== (0, ks.b)(ss, "webgpu") && (0, xs.u)()) return "webgpu";
        return !1 === (0, Ps.s)() ? "webgl1" : "webgl"
      }(ss) : "none" === ts ? null : "string" === typeof ts && void 0 !== (0, ks.b)(ss, ts) ? ts : (Cs && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(ts)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function sC() {
      if (null === ns.g) return es(null);
      const ss = ms(ns.g, !0);
      return null === ss ? null : ns.g[ss]()
    }

    function CC() {
      null === as && null !== ns.g && "webgl" === ms(ns.g, !1) && (0, Vs.d)()
    }
    let tC = null,
      kC = null,
      oC = null;

    function EC() {
      return tC ??= Ys().then((async ss => {
        const Cs = null !== ss && !(0, xs.l)(ss),
          ts = {
            indirectHangs: Cs && await (0, xs.H)(ss, window.location.search),
            storagePullBreaks: Cs && (0, xs.V)(ss, window.location.search),
            splitPassBreaks: Cs && (0, xs.S)(ss, window.location.search),
            earlySky: Cs && (0, xs.E)(ss, window.location.search),
            instancedTerrain: Cs ? (0, xs.L)(ss, window.location.search) : null,
            cellLight: Cs && await (0, Es.k)("cellLight"),
            framesAhead: (0, xs.g)(window.location.search, Cs ? ss : null),
            webGpuRestores: !Cs || (0, xs.W)(ss, (0, qs.b)()),
            bufferCopiesCrash: Cs && (0, xs.A)(ss, window.location.search),
            firstVertex: Cs ? (0, Ds.f)(ss.backend, window.location.search) : void 0,
            khrWarmLinks: Cs ? us(ss) : void 0,
            heldFrames: Cs ? ws(ss.backend) : void 0,
            lifeformFold: Cs ? (0, xs.N)(ss, window.location.search) : null
          };
        return kC = ts.indirectHangs, oC = !ts.webGpuRestores, ts
      })), tC
    }

    function PC() {
      return kC
    }

    function OC() {
      return oC
    }
    async function zC() {
      const ss = null === as ? null : await as;
      return null !== ss && (0, xs.l)(ss) && (as = null, tC = null, kC = null, oC = null), Ys()
    }
  },
  39062: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      f: () => Es
    });
    var ks = ts(870);
    const os = "provokingVertex";

    function Es(ss, Cs) {
      if ("webgl" !== ss) return;
      const ts = new URLSearchParams(Cs).get(os);
      return "first" === ts || "last" !== ts && null
    }
    const Ps = new WeakSet;

    function Os(ss, Cs) {
      var ts, os;
      let Es = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (ts = null === (os = globalThis.navigator) || void 0 === os ? void 0 : os.userAgent) && void 0 !== ts ? ts : "";
      try {
        !1 === Cs || Ps.has(ss) || (Ps.add(ss), ss.addEventListener("webglcontextrestored", (() => {
          Os(ss, Cs, Es)
        })));
        const ts = ss.getContext("webgl2");
        if (null === ts || ts.isContextLost()) return !1;
        if (!(null !== Cs && void 0 !== Cs ? Cs : function(ss, Cs) {
            var ts, os;
            const Es = ss.getExtension("WEBGL_debug_renderer_info");
            if (null === Es) return !1;
            return function(ss, Cs, ts) {
              return ts.includes("Windows") && "adreno_6" === (0, ks.e)(ss, Cs)
            }(String(null !== (ts = ss.getParameter(Es.UNMASKED_VENDOR_WEBGL)) && void 0 !== ts ? ts : ""), String(null !== (os = ss.getParameter(Es.UNMASKED_RENDERER_WEBGL)) && void 0 !== os ? os : ""), Cs)
          }(ts, Es))) return !1;
        const os = ts.getExtension("WEBGL_provoking_vertex");
        return null !== os && (os.provokingVertexWEBGL(os.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (zs) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", zs), !1
      }
    }
  },
  39070: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs,
      e: () => Os,
      h: () => ps,
      k: () => Ps
    });
    var ks = ts(966),
      os = ts(972);
    let Es;

    function Ps(ss) {
      var Cs;
      const ts = Es;
      return Es = void 0, null !== (Cs = zs(ss)) && void 0 !== Cs ? Cs : ts
    }

    function Os(ss) {
      try {
        const Cs = zs(ss);
        void 0 !== Cs && (Es = Cs, (0, os.e)((0, ks.q)(Cs.reason, Cs.message)))
      } catch (Cs) {
        console.warn("Couldn't keep the WebGPU loss's cause", Cs)
      }
    }

    function zs(ss) {
      var Cs;
      const ts = null === ss || void 0 === ss || null === (Cs = ss.nOs) || void 0 === Cs ? void 0 : Cs.call(ss),
        ks = null === ss || void 0 === ss ? void 0 : ss.uOs();
      if (void 0 === ks) return;
      const os = new Error(ks);
      return void 0 !== ts && (os.reason = ts), os
    }

    function hs(ss) {
      return ss instanceof Error ? ss : void 0
    }

    function ps(ss, Cs) {
      return "lost" !== ss && "frames_refused" !== ss ? {} : (0, ks.q)("frames_refused" === ss ? ss : null === Cs || void 0 === Cs ? void 0 : Cs.reason, null === Cs || void 0 === Cs ? void 0 : Cs.message)
    }
  },
  39104: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Gs,
      h: () => ns,
      j: () => us,
      l: () => Ss,
      p: () => Vs,
      q: () => bs,
      s: () => Bs,
      v: () => cs
    });
    var ks = ts(6665),
      os = ts(39110),
      Es = ts(36321);
    const Ps = 1,
      Os = 18,
      zs = 19,
      hs = 20,
      ps = 21,
      xs = 22,
      Ds = 23,
      qs = {
        [Ps]: "link",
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
        [Os]: "retry linked",
        [zs]: "fallback linked",
        [hs]: "fallback failed",
        [ps]: "link stalled",
        [xs]: "link left pending",
        [Ds]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function fs(ss, Cs, ts) {
      return ss === Os ? "program retry" : ss === Ps ? "program link" : ss === ps ? "program link stall" : ss === xs ? "program link pending" : ss === zs || ss === hs || ss === Ds ? `program ${Cs} ${ts}` : "program"
    }
    const Hs = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      Ts = {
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
      Ms = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      ws = {
        11: "none read after view",
        12: "some read after view"
      },
      Xs = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...ws
      },
      As = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function Ss(ss, Cs) {
      return ss === ks.l.RenderSerialLinks && void 0 !== ws[Cs]
    }

    function us(ss, Cs) {
      return ss === ks.l.RenderInternal && (Cs >>> 8 & 255) === xs
    }

    function ns(ss, Cs) {
      return ss === ks.l.RenderSerialLinks && void 0 !== As[15 & Cs]
    }
    const vs = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function ls(ss, Cs) {
      var ts;
      return null !== (ts = ss[Cs]) && void 0 !== ts ? ts : (0, Es.c)(Cs)
    }

    function Vs() {
      return (0, Es.c)((0, os.b)())
    }

    function Gs(ss, Cs) {
      switch (ss) {
        case ks.l.RenderSceneRowNotDrawn:
          return {
            words: ` ${ls(Ts,Cs)}`, instance: String(Cs), group: String(ss)
          };
        case ks.l.RenderChunkMeshNotDrawn: {
          const ts = 0 === (128 & Cs) ? "" : " shortage",
            ks = Cs >>> 8;
          return {
            words: ` ${ls(Ms,127&Cs)}${ts}${0===ks?"":` kind ${(0,Es.c)(ks)}`}`,
            instance: String(Cs),
            group: String(ss)
          }
        }
        case ks.l.RenderInternal: {
          const ts = ls(Hs, 255 & Cs),
            ks = Cs >>> 8 & 255;
          if (0 === ks) return {
            words: ` ${ts}`,
            instance: String(Cs),
            group: String(ss)
          };
          const os = ls(qs, ks),
            Ps = Cs >>> 16;
          return {
            words: ` ${ts} ${os} program ${(0,Es.c)(Ps)}`,
            instance: `${ts} ${os} ${Ps}`,
            group: fs(ks, os, ts),
            gpuDetails: {
              programFailure: os,
              program: String(Ps)
            }
          }
        }
        case ks.l.RenderSerialLinks: {
          if (ns(ss, Cs)) {
            const ss = function(ss) {
              const Cs = (Cs, ts) => (0, Es.c)(ss >>> Cs & (1 << ts) - 1),
                ts = ss >>> 30 & 1 ? " restored" : "";
              return `link census ${As[15&ss]} linked ${Cs(22,8)} failed ${Cs(4,6)} retried ${Cs(10,6)} fallback ${Cs(16,6)}${ts}`
            }(Cs);
            return {
              words: ` ${ss}`,
              instance: String(15 & Cs),
              group: "link census",
              gpuDetails: {
                linkCensus: ss
              }
            }
          }
          const ts = ls(Xs, Cs);
          return {
            words: ` ${ts}`,
            instance: String(Cs),
            group: String(ss),
            gpuDetails: {
              serialLinks: ts
            }
          }
        }
        case ks.l.RenderGlErrorAfterRestore: {
          const ts = ls(vs, 65535 & Cs),
            ks = Cs >>> 16,
            os = 65535 !== ks;
          return {
            words: ` ${ts}${os?` program ${(0,Es.c)(ks)}`:""}`,
            instance: String(Cs),
            group: String(ss),
            gpuDetails: os ? {
              glError: ts,
              program: String(ks)
            } : {
              glError: ts
            }
          }
        }
        default:
          return null
      }
    }
    const as = 2,
      Fs = new Map;

    function Bs(ss) {
      let {
        group: Cs,
        instance: ts
      } = ss, ks = Fs.get(Cs);
      return void 0 === ks && (ks = [], Fs.set(Cs, ks)), !ks.includes(ts) && (ks.length >= as || (ks.push(ts), !1))
    }

    function bs() {
      return Fs.size > 0
    }

    function cs() {
      Fs.clear()
    }
  },
  39087: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      g: () => Es
    });
    var ks = ts(39095);
    const os = new WeakSet;
    const Es = {
        webgpu: async () => (function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ss || os.has(ss.prototype)) return;
          os.add(ss.prototype);
          const Cs = ss.prototype.requestDevice;
          ss.prototype.requestDevice = function(ss) {
            var ts;
            const os = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.requiredLimits) && void 0 !== ts ? ts : {},
              Es = Object.keys(os).filter((ss => !(ss in this.limits)));
            if (0 === Es.length) return Cs.call(this, ss);
            const Ps = Object.fromEntries(Object.entries(os).filter((ss => {
              let [Cs] = ss;
              return Cs in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Es.join(", ")}`), (0, ks.reportDroppedRequiredLimits)(Es), Cs.call(this, {
              ...ss,
              requiredLimits: Ps
            })
          }
        }(), (await ts.e(8).then((() => ts(45355)))).bloxdWasmWebgpu),
        webgl: async () => (await ts.e(6).then((() => ts(45366)))).bloxdWasmWebgl,
        webgl1: async () => (await ts.e(7).then((() => ts(45377)))).bloxdWasmWebgl1
      },
      Ps = async () => (await ts.e(5).then((() => ts(45387)))).compileAnimationPackInWasm
  },
  39083: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs
    });
    var ks = ts(870),
      os = ts(91),
      Es = ts(758);
    const Ps = new Set(["android", "ios"]);
    let Os = null;

    function zs() {
      return Os ??= function() {
        let ss = null;
        try {
          var Cs, ts, os;
          const Ps = document.createElement("canvas"),
            Os = {
              powerPreference: Es.d
            };
          if (ss = null !== (Cs = Ps.getContext("webgl2", Os)) && void 0 !== Cs ? Cs : Ps.getContext("webgl", Os), !ss) return null;
          const zs = ss.getExtension("WEBGL_debug_renderer_info");
          if (!zs) return "unknown";
          const hs = String(null !== (ts = ss.getParameter(zs.UNMASKED_RENDERER_WEBGL)) && void 0 !== ts ? ts : "");
          return "" === hs ? "unknown" : (0, ks.e)(String(null !== (os = ss.getParameter(zs.UNMASKED_VENDOR_WEBGL)) && void 0 !== os ? os : ""), hs)
        } catch {
          return null
        } finally {
          try {
            var Ps, Os;
            null === (Ps = ss) || void 0 === Ps || null === (Os = Ps.getExtension("WEBGL_lose_context")) || void 0 === Os || Os.loseContext()
          } catch {}
        }
      }(), Os
    }

    function hs(ss) {
      const Cs = (0, os.pageOperatingSystem)();
      return null === Cs ? null : function(ss, Cs, ts) {
        const os = "software_adapter" === ss.reason ? null : ss.adapter,
          Es = null === os || "" === os.vendor ? null : (0, ks.d)(os.vendor, os.architecture);
        return null !== Es && "other_intel" !== Es ? Es : Ps.has(Cs) ? null : ts()
      }(ss, Cs, zs)
    }
  },
  39188: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ts,
      g: () => Ss
    });
    var ks = ts(8576),
      os = ts(14),
      Es = ts(5629),
      Ps = ts(6665),
      Os = ts(39191),
      zs = ts(8570),
      hs = ts(39193);

    function ps(ss, Cs) {
      const ts = (0, zs.b)(Cs.variants);
      return ss.setShaderPack(ts.variantFlags, ts.hooks, ts.moduleCodes, (0, hs.w)(Cs.layers), hs.h[Cs.policy], Cs.keepCircleShadows)
    }
    const xs = 0,
      Ds = 1,
      qs = 2,
      fs = 4,
      Hs = "shaderPack:failedToCompile";
    class Ts extends Error {
      constructor(ss) {
        super(`the shader pack can't run in this game: ${ss}`), this.messageKey = ss, this.name = "ShaderPackJoinError"
      }
    }
    const Ms = "strict";

    function ws(ss) {
      var Cs;
      return null !== (Cs = ss.harnessPolicy) && void 0 !== Cs ? Cs : Ms
    }
    class Xs {
      constructor(ss) {
        this.deps = ss, this.pagePack = void 0, this.loaded = null, this.policy = Ms, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ss.load().catch((Cs => (ss.warn("the shader pack could not load: the game draws without it", Cs), {
          status: "none"
        }))).then((async ss => (this.loaded = ss, "active" === ss.status && (this.handOverToPreviews(ss.pack, ws(ss)), this.policy = await this.homePolicy(ss), this.handOver()), ss)))
      }
      async join(ss) {
        this.leave();
        const Cs = this.game,
          [ts, os] = await Promise.all([this.pagePack, this.policyOf(ss)]);
        if (Cs !== this.game || "none" === ts.status) return null;
        const Es = "active" === ts.status ? ts.pack.variants : ts.variants,
          Ps = (0, ks.p)(Es, os);
        if (Ps && "active" === ts.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Ps) {
          const ss = this.cantRun(ts, os);
          if (null !== ss) return ss
        } else if ("blocked" === ts.status || null === this.deps.core) return null;
        return this.policy = os, this.handOver(), Ps && this.refused ? Hs : (this.joined = !0, this.offInThisGame = !Ps, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ss = await this.pagePack;
        if ("active" !== ss.status) return;
        const Cs = ws(ss);
        Cs !== this.policy && (this.policy = Cs, this.handOver())
      }
      async replay(ss) {
        const Cs = this.join(ss);
        this.replayGame = this.game;
        const ts = await Cs;
        null === ts ? this.playable() : this.deps.failInGame(ts, !1)
      }
      cantRun(ss, Cs) {
        const {
          core: ts,
          noWebGpu: ks
        } = this.deps;
        if ("blocked" === ss.status) {
          return "shaderPack:failedUnchecked" === ss.messageKey && null === ts && ks.noAdapter ? ks.messageKey : ss.messageKey
        }
        return this.refused || this.failedPolicies.has(Cs) ? Hs : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var ss;
        return this.runsInJoinedGame() && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) ? function(ss, Cs) {
          const ts = ss.filter((ss => (0, ks.p)([ss], Cs))),
            os = ss => ts.some((Cs => Cs[ss]));
          return {
            sceneDepth: os("sceneDepth"),
            sunShadow: os("sunShadow"),
            airShadow: os("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Hs);
          else {
            null !== this.couldntRun ? this.notify(Es.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ss, Cs] of this.fallbackPolicies) Cs.has(this.policy) && this.notifyFallback(ss)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ss) {
        for (const {
            code: Cs,
            detail: ts
          }
          of ss) {
          if (Cs !== Ps.l.RenderShaderPackNotRun) continue;
          const ss = 255 & ts;
          switch (ss) {
            case xs:
              this.refused = !0, this.failed();
              break;
            case Ds:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case qs:
            case fs: {
              const Cs = ss === fs ? "sky" : "model";
              let ts = this.fallbackPolicies.get(Cs);
              ts || (ts = new Set, this.fallbackPolicies.set(Cs, ts)), ts.add(this.policy), this.playing && this.notifyFallback(Cs);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Hs) : this.failedWhileJoining = !0)
      }
      fail(ss) {
        const Cs = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ss, Cs)
      }
      notifyFallback(ss) {
        this.notified.has(ss) || (this.notified.add(ss), this.notify(Es.j[ss].notice))
      }
      notify(ss, Cs) {
        const ts = this.game;
        this.deps.notify(ss, (() => ts === this.game && this.joined), Cs)
      }
      handOver() {
        var ss;
        const {
          core: Cs
        } = this.deps;
        null !== Cs && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) && (ps(Cs, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ss, Cs) {
        const {
          previews: ts
        } = this.deps;
        null !== ts && ps(ts, {
          ...ss,
          policy: Cs
        })
      }
      homePolicy(ss) {
        const Cs = this.deps.likelyGame();
        return null !== ss.harnessPolicy || null === Cs ? Promise.resolve(ws(ss)) : this.policyOf(Cs)
      }
      policyOf(ss) {
        return this.deps.policyOf(ss).catch((ss => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ss), Ms)))
      }
    }
    const As = "wasmShaderPackNotice";

    function Ss(ss, Cs, ks, Ps) {
      return Promise.resolve().then((() => ts(4573))).then((Cs => {
        let {
          noteShaderPackPresetRenderer: ts
        } = Cs;
        ts((() => Promise.resolve(null !== ss)))
      })).catch((ss => {
        Ps("the shader pack preset test could not load", ss)
      })), os.j.subscribe(As, (ss => {
        let {
          translationKey: Cs,
          stillCurrent: ts,
          reasonKey: ks
        } = ss;
        ts() && os.j.vx("chat", (0, Es.m)(Cs, ks))
      })), new Xs({
        load: us,
        policyOf: ns,
        likelyGame: Os.f,
        core: ss,
        previews: Cs,
        noWebGpu: ks,
        notify: (ss, Cs, ts) => {
          const ks = {
            translationKey: ss,
            stillCurrent: Cs,
            reasonKey: ts
          };
          os.j.vx(As, ks, !0)
        },
        failInGame: (ss, Cs) => {
          Cs && ts.e(282).then((() => ts(42410))).then((ss => {
            let {
              reportShaderPackFailedInGame: Cs
            } = ss;
            Cs()
          })).catch((ss => {
            Ps("the shader pack's failure could not be reported", ss)
          })), os.j.vx(Es.g, ss)
        },
        warn: Ps
      })
    }
    async function us() {
      const [{
        shaderPackPage: ss,
        harnessShaderPackMode: Cs
      }, {
        shaderPackTextures: ks
      }] = await Promise.all([Promise.resolve().then((() => ts(4537))), Promise.resolve().then((() => ts(4579)))]), os = await ss.load();
      return "active" !== os.status ? os : {
        status: "active",
        pack: {
          variants: os.pack.variants,
          layers: ks().layers,
          keepCircleShadows: os.pack.keepCircleShadows
        },
        harnessPolicy: Cs()
      }
    }
    async function ns(ss) {
      var Cs;
      const [{
        shaderPackPage: ks,
        harnessShaderPackMode: os
      }, {
        getShaderPackPolicy: Es
      }] = await Promise.all([Promise.resolve().then((() => ts(4537))), ts.e(118).then((() => ts(53950)))]);
      return await ks.load(), null !== (Cs = os()) && void 0 !== Cs ? Cs : Es(ss)
    }
  },
  39214: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => Ts,
      i: () => zs,
      k: () => hs,
      m: () => ps,
      n: () => Ds
    });
    var ks = ts(38902),
      os = ts(39222);
    const Es = "atlas:",
      Ps = 3e4;
    class Os extends Error {
      constructor(ss, Cs) {
        super(`fetching ${ss} answered HTTP ${Cs}`), this.url = ss, this.status = Cs, this.name = "TerrainTextureFetchError"
      }
    }

    function zs(ss) {
      if (!ss.startsWith(Es)) return null;
      const Cs = Number(ss.slice(Es.length));
      return Number.isInteger(Cs) && Cs >= 0 ? Cs : null
    }
    async function hs() {
      const ss = await ts.e(259).then((() => ts(36749)));
      return {
        atlasSheets: ss.blockAtlasUrls,
        texture: Cs => {
          var ts, ks, Es;
          return null !== (ts = null !== (ks = null !== (Es = ss.animatedBlockTextures[Cs]) && void 0 !== Es ? Es : ss.rotatedBlockTextures[Cs]) && void 0 !== ks ? ks : os.d[Cs]) && void 0 !== ts ? ts : null
        }
      }
    }
    async function ps(ss) {
      const Cs = new AbortController,
        ts = setTimeout((() => {
          Cs.abort(new DOMException(`${ss} took over ${Ps} ms`, "TimeoutError"))
        }), Ps);
      let ks;
      try {
        const ts = await fetch(ss, {
          signal: Cs.signal
        });
        if (!ts.ok) throw new Os(ss, ts.status);
        ks = await ts.blob()
      } finally {
        clearTimeout(ts)
      }
      const os = await createImageBitmap(ks, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Ds(os)
      } finally {
        os.close()
      }
    }
    const xs = 8192;

    function Ds(ss) {
      const {
        width: Cs,
        height: ts
      } = ss, os = Math.max(1, Math.min(ts, xs)), Es = (0, ks.g)(Cs, os, {
        willReadFrequently: !0
      });
      if (!Es) throw new Error("no 2D context to read the texture back");
      Es.globalCompositeOperation = "copy";
      const Ps = new Uint8Array(Cs * ts * 4);
      for (let ks = 0; ks < ts; ks += os) {
        const Os = Math.min(os, ts - ks);
        Es.drawImage(ss, 0, ks, Cs, Os, 0, 0, Cs, Os), Ps.set(Es.getImageData(0, 0, Cs, Os).data, ks * Cs * 4)
      }
      return {
        width: Cs,
        height: ts,
        pixels: Ps
      }
    }
    async function qs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ps;
      const ks = [],
        os = await Promise.all(ss.map((async ss => {
          var os, Ps;
          const Os = null !== (os = null === (Ps = Cs.decoded) || void 0 === Ps ? void 0 : Ps.call(Cs, ss)) && void 0 !== os ? os : null,
            hs = null === Os ? function(ss, Cs) {
              if (ss.startsWith(Es)) {
                var ts;
                const ks = zs(ss);
                return null === ks ? null : null !== (ts = Cs.atlasSheets[ks]) && void 0 !== ts ? ts : null
              }
              return Cs.texture(ss)
            }(ss, Cs) : null,
            ps = null !== Os && void 0 !== Os ? Os : null === hs ? null : ts(hs);
          if (null === ps) return ks.push({
            name: ss,
            url: hs,
            error: new Error(`no URL for terrain texture ${ss}`)
          }), null;
          try {
            const Cs = await ps;
            if (Cs.pixels.byteLength !== Cs.width * Cs.height * 4) throw new Error(`decoded ${Cs.pixels.byteLength} bytes for ${Cs.width}x${Cs.height} texels`);
            return {
              name: ss,
              texture: Cs
            }
          } catch (xs) {
            return ks.push({
              name: ss,
              url: hs,
              error: xs
            }), null
          }
        }))),
        Ps = os.filter((ss => null !== ss)),
        Os = new Uint32Array(2 * Ps.length);
      Ps.forEach(((ss, Cs) => {
        let {
          texture: ts
        } = ss;
        Os[2 * Cs] = ts.width, Os[2 * Cs + 1] = ts.height
      }));
      return {
        handOver: {
          names: Ps.map((ss => {
            let {
              name: Cs
            } = ss;
            return Cs
          })),
          textures: Ps.map((ss => {
            let {
              texture: Cs
            } = ss;
            return Cs.pixels
          })),
          sizes: Os
        },
        failures: ks
      }
    }
    const fs = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Hs() {}
    class Ts {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ss, this.retryMs = Cs, this.keepBelow = ts, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hs,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const ks = ++this.started,
          os = {
            decode: ts.decode,
            wholeAtlas: ts.wholeAtlas
          };
        return this.loadAndHandOver(Cs, os, ss, (() => {
          var ss;
          return ks < this.landed || !1 === (null === (ss = ts.wanted) || void 0 === ss ? void 0 : ss.call(ts))
        }), {
          onTaken: (ss, ts) => {
            this.landed = ks, this.current = {
              mine: ks,
              sources: Cs,
              load: os,
              Gx: ss,
              failed: ts
            }
          }
        })
      }
      restore(ss) {
        var Cs;
        const ts = this.current;
        if (null === ts) return Promise.resolve(null);
        if ((null === (Cs = this.restoring) || void 0 === Cs ? void 0 : Cs.mine) === ts.mine) return this.restoring.done;
        const ks = {
          mine: ts.mine,
          done: this.restoreLanded(ts, ss).finally((() => {
            this.restoring === ks && (this.restoring = null)
          }))
        };
        return this.restoring = ks, ks.done
      }
      async restoreLanded(ss, Cs) {
        const ts = () => this.landed !== ss.mine,
          {
            Gx: ks
          } = ss;
        if (null !== ks) return this.stopped() ? null : this.core.setTerrainTextures(ks.names, ks.textures, ks.sizes);
        let os = Cs;
        for (let Es = 0;; Es++) {
          const Cs = this.retryMs.at(Es),
            ks = {
              allOrNothingExcept: void 0 === Cs ? void 0 : ss.failed
            },
            Ps = await this.loadAndHandOver(ss.sources, ss.load, os, ts, ks);
          if (!1 !== Ps || void 0 === Cs || this.stopped()) return Ps;
          if (os = Hs, await new Promise((ss => {
              setTimeout(ss, Cs)
            })), ts()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Es = this.core.terrainTextureNames();
        var Ps;
        if (0 === Es.length) return null === (Ps = os.onTaken) || void 0 === Ps || Ps.call(os, null, new Set), !0;
        let Os, hs;
        try {
          Os = await ss(), hs = await qs(Es, Os, Cs.decode)
        } catch (Ts) {
          return ks() ? null : (ts({
            name: null,
            url: null,
            error: Ts
          }), !1)
        }
        if (ks() || this.stopped()) return null;
        for (const zs of hs.failures) ts(zs);
        const ps = os.allOrNothingExcept;
        if (void 0 !== ps && hs.failures.some((ss => {
            let {
              name: Cs
            } = ss;
            return null === Cs || !ps.has(Cs)
          })) || !0 === Cs.wholeAtlas && hs.failures.some((ss => {
            let {
              name: Cs
            } = ss;
            return null === Cs || null !== zs(Cs)
          }))) return !1;
        const {
          handOver: xs
        } = hs, Ds = function(ss) {
          return ss.textures.reduce(((ss, Cs) => ss + Cs.byteLength), 0)
        }(xs) < this.keepBelow, fs = this.core.setTerrainTextures(xs.names, xs.textures, xs.sizes, Ds ? void 0 : () => {
          !async function(ss, Cs) {
            await Cs;
            for (const {
                buffer: ks
              }
              of ss) {
              const ss = ks;
              var ts;
              if (!ss.detached) null === (ts = ss.transfer) || void 0 === ts || ts.call(ss, 0)
            }
          }(xs.textures, Os.heldUntil)
        });
        if (fs) {
          var Hs;
          const ss = new Set(hs.failures.flatMap((ss => {
            let {
              name: Cs
            } = ss;
            return null === Cs ? [] : [Cs]
          })));
          null === (Hs = os.onTaken) || void 0 === Hs || Hs.call(os, Ds ? xs : null, ss)
        }
        return fs
      }
    }
  },
  36444: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      d: () => ps,
      e: () => hs
    });
    var ks = ts(870),
      os = ts(91),
      Es = ts(752),
      Ps = ts(978);
    const Os = new Set(["mali_bifrost"]);

    function zs() {
      if (Ps.f) return;
      const ss = (0, os.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss) return;
      if ("windows" === ss) {
        if ((0, Ps.b)("webgl_default")) return;
        return ss => "qualcomm" === (0, os.normaliseGpuVendor)((0, Es.d)(ss).vendor)
      }
      const Cs = (0, ks.o)();
      return null !== Cs && Os.has(Cs) && !(0, Ps.b)("bifrost_webgl2") ? ss => (0, ks.k)((0, Es.d)(ss).vendor, Cs) : void 0
    }

    function hs(ss, Cs) {
      return ss ? () => !0 : Cs()
    }
    async function ps(ss) {
      try {
        const Cs = hs(ss, zs),
          ts = navigator.gpu;
        if (void 0 === Cs || void 0 === ts) return !1;
        const ks = await (0, Es.p)(ts, {
          seed: !1,
          compatibility: Cs
        });
        return "string" !== typeof ks && ks.compatibility && !(0, Es.k)(ks.adapter)
      } catch (Cs) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Cs), !1
      }
    }
  },
  39110: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      c: () => hs
    });
    var ks = ts(91),
      os = ts(5809);
    const Es = "webgpuPipeline";

    function Ps(ss) {
      return ss.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Os = null;

    function zs() {
      if (null === Os) try {
        ss = (0, ks.getBrowserName)(), Cs = (0, ks.getBrowserVersion)(), ts = (0, ks.getOperatingSystem)(), os = (0, ks.getOperatingSystemVersion)(), Os = `${ss.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Cs?"unknown":Ps(Cs)}-${ts}${void 0===os?"":`_${Ps(os)}`}`
      } catch (Es) {
        console.warn("The user agent couldn't be read for its browser code", Es), Os = "unknown"
      }
      var ss, Cs, ts, os;
      return Os
    }

    function hs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Cs = `WGPU-${zs()}`,
        ks = (ss, ks) => {
          const {
            reason: Ps,
            message: Os
          } = ks, zs = String(Os);
          if ((0, os.s)(Ps, zs)) return;
          const hs = {
            pipeline: null !== ss && void 0 !== ss ? ss : "",
            reason: String(Ps),
            browserMessage: zs
          };
          Promise.resolve().then((() => ts(39095))).then((ss => {
            let {
              reportCrash: ts
            } = ss;
            ts({
              kind: "coreError",
              code: Cs,
              site: Es,
              fatal: !1,
              message: `${hs.pipeline} ${hs.reason}: ${hs.browserMessage}`,
              details: hs,
              error: ks
            })
          })).catch((ss => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ss)
          }))
        },
        Ps = ss.createRenderPipelineAsync;
      ss.createRenderPipelineAsync = function(ss) {
        return Ps.call(this, ss).catch((Cs => {
          throw ks(ss.label, Cs), Cs
        }))
      };
      const Os = ss.createComputePipelineAsync;
      ss.createComputePipelineAsync = function(ss) {
        return Os.call(this, ss).catch((Cs => {
          throw ks(ss.label, Cs), Cs
        }))
      }
    }
  },
  39064: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => zs
    });
    var ks = ts(758);
    let os = !1;

    function Es() {
      let ss = null;
      try {
        return ss = document.createElement("canvas").getContext("webgl2"), null !== ss
      } catch {
        return !1
      } finally {
        try {
          var Cs, ts;
          null === (Cs = ss) || void 0 === Cs || null === (ts = Cs.getExtension("WEBGL_lose_context")) || void 0 === ts || ts.loseContext()
        } catch {}
      }
    }

    function Ps() {
      "hidden" === document.visibilityState && (os = !1, document.removeEventListener("visibilitychange", Ps))
    }

    function Os() {
      os || "visible" !== document.visibilityState || !(0, ks.p)() && !Es() || (os = !0, document.addEventListener("visibilitychange", Ps))
    }

    function zs() {
      return os || Es()
    }
  },
  8570: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Gs,
      d: () => as,
      e: () => vs,
      i: () => ns
    });
    var ks = ts(8576);
    const os = 8,
      Es = 3,
      Ps = 1,
      Os = 2,
      zs = 4,
      hs = 8,
      ps = 16,
      xs = 32,
      Ds = 64,
      qs = 128,
      fs = 256,
      Hs = 512,
      Ts = 1024,
      Ms = 2048,
      ws = 16384,
      Xs = 32768,
      As = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", ks.m, ks.l];

    function Ss(ss) {
      if (!ss) return 0;
      const Cs = As.indexOf(ss);
      if (Cs <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return Cs
    }

    function us(ss) {
      if (0 === ss) return null;
      const Cs = As[ss];
      if (void 0 === Cs) throw new Error(`${ss} is not a shader pack hook function id`);
      return Cs
    }

    function ns(ss) {
      const Cs = ks.e.length;
      return {
        strict: ss >= Cs,
        program: ks.e[ss % Cs]
      }
    }

    function vs(ss) {
      return Number(ss.strict) * ks.e.length + ks.e.indexOf(ss.program)
    }

    function ls(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function Vs(ss) {
      if (null === ss) return 0;
      if (ss === ks.m) return fs;
      if (ss === ks.l) return Hs;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function Gs(ss) {
      const Cs = {
        variantFlags: new Uint16Array(os),
        hooks: new Uint8Array(os * Es),
        moduleCodes: Array(os).fill(""),
        reads: Array(2 * os).fill("")
      };
      for (const ts of ss) {
        const ss = vs(ts.key),
          ks = (ss, Cs) => null === ts.hooks.surface || ts.reads.fragment.includes(ss) ? 0 : Cs;
        Cs.variantFlags[ss] = (ts.sceneDepth ? Ps : 0) | (ts.movesVertices ? Os : 0) | (ts.sunShadow ? zs : 0) | (ts.airShadow ? hs : 0) | (ts.discards ? ps : 0) | ks("localPosition", xs) | ks("enchantSpeed", Ds) | ks("enchantTier", qs) | Vs(ts.sky) | (ts.noise ? Ts : 0) | (ts.stars ? Ms : 0) | (ts.texel ? ws : 0) | (ts.skyCells ? Xs : 0), Cs.hooks[ss * Es] = Ss(ts.hooks.vertex), Cs.hooks[ss * Es + 1] = Ss(ts.hooks.surface), Cs.hooks[ss * Es + 2] = Ss(ts.hooks.light), Cs.moduleCodes[ss] = ts.moduleCode, Cs.reads[2 * ss] = ts.reads.vertex.join(" "), Cs.reads[2 * ss + 1] = ts.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const ts = Array(os).fill("");
        for (const Cs of ss) ts[vs(Cs.key)] = Cs.retryModuleCode ?? "";
        Cs.moduleCodes.push(...ts)
      }
      return Cs
    }

    function as(ss) {
      const {
        hooks: Cs,
        moduleCodes: ts,
        reads: xs
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ds) => {
        const qs = Ds * Es,
          As = ts[os + Ds];
        return {
          key: ns(Ds),
          hooks: {
            vertex: us(Cs[qs]),
            surface: us(Cs[qs + 1]),
            light: us(Cs[qs + 2])
          },
          moduleCode: ts[Ds],
          sceneDepth: 0 !== (ss & Ps),
          sunShadow: 0 !== (ss & zs),
          airShadow: 0 !== (ss & hs),
          movesVertices: 0 !== (ss & Os),
          discards: 0 !== (ss & ps),
          sky: 0 !== (ss & fs) ? ks.m : 0 !== (ss & Hs) ? ks.l : null,
          noise: 0 !== (ss & Ts),
          stars: 0 !== (ss & Ms),
          texel: 0 !== (ss & ws),
          skyCells: 0 !== (ss & Xs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(ts[Ds]),
          reads: {
            vertex: ls(xs[2 * Ds]),
            fragment: ls(xs[2 * Ds + 1])
          },
          ...As ? {
            retryModuleCode: As
          } : {}
        }
      }))
    }
  },
  39193: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => Ts,
      E: () => Ms,
      I: () => ws,
      b: () => os,
      e: () => ks,
      f: () => Hs,
      g: () => qs,
      h: () => As,
      i: () => ps,
      k: () => xs,
      n: () => Es,
      p: () => hs,
      q: () => Os,
      s: () => zs,
      t: () => Ps,
      w: () => Xs
    });
    const ks = 3,
      os = 0,
      Es = 1,
      Ps = 2,
      Os = {
        uniform: 3,
        Xq: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      zs = 10,
      hs = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      ps = {
        texture: 14,
        sampler: 15
      },
      xs = 256,
      Ds = "BloxdPackInputs",
      qs = "bloxdPackInputs",
      fs = [{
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
      Hs = 80;

    function Ts() {
      const ss = fs.map((ss => {
          let {
            name: Cs,
            type: ts
          } = ss;
          return `    ${Cs}: ${ts},\n`
        })).join(""),
        Cs = `@group(${ks})`,
        ts = ps;
      return `struct ${Ds} {\n${ss}}\n${Cs} @binding(${os}) var<uniform> ${qs}: ${Ds};\n${Cs} @binding(${ts.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Cs} @binding(${ts.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Ms() {
      const ss = new Uint8Array(xs * xs * 4);
      for (let Cs = 0; Cs < ss.length; Cs++) {
        let ts = Cs ^ Cs >>> 16;
        ts = Math.imul(ts, 2146121005), ts ^= ts >>> 15, ts = Math.imul(ts, 2221713035), ss[Cs] = (ts ^ ts >>> 16) >>> 24
      }
      return ss
    }

    function ws(ss, Cs) {
      const ts = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Hs),
        [ks, os, Es, Ps, Os, zs] = fs;
      ts.setFloat32(ks.offset, Cs.seconds, !0), ts.setUint32(os.offset, Cs.lit ? 1 : 0, !0);
      for (let hs = 0; hs < 3; hs++) ts.setInt32(Es.offset + 4 * hs, Cs.renderOffset[hs], !0), ts.setFloat32(Ps.offset + 4 * hs, Cs.sunDirection[hs], !0), ts.setFloat32(Os.offset + 4 * hs, Cs.eyePosition[hs], !0), ts.setFloat32(zs.offset + 4 * hs, Cs.shadowDirection[hs], !0)
    }

    function Xs(ss) {
      const Cs = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, ts) => {
        let {
          id: ks,
          rotation: os
        } = ss;
        Cs[ts] = 65535 & ks | (3 & os) << 16
      })), Cs
    }
    const As = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8576: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => Es,
      l: () => Ps,
      m: () => os,
      o: () => hs,
      p: () => ps,
      t: () => Os,
      x: () => zs
    });
    const ks = ["terrain", "liquid", "model", "sky"],
      os = "bloxdSkyLight",
      Es = "bloxdSky",
      Ps = "bloxdDefaultSkyLight";

    function Os() {
      const ss = [];
      for (const Cs of [!1, !0])
        for (const ts of ks) ss.push({
          strict: Cs,
          program: ts
        });
      return ss
    }

    function zs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function hs(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function ps(ss, Cs) {
      return "off" !== Cs && (null === ss || ss.some((ss => ss.key.strict === ("strict" === Cs) && !hs(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);