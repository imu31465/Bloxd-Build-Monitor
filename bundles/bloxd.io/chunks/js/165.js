export const id = 165;
export const ids = [165];
export const modules = {
  37105: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      h: () => Es
    });
    var us = Gs(884),
      ns = Gs(761),
      cs = Gs(37110);

    function Es() {
      var ss, ws, Gs;
      return null !== (ss = (0, us.m)(null !== (ws = null === (Gs = (0, ns.k)()) || void 0 === Gs ? void 0 : Gs.renderer) && void 0 !== ws ? ws : null, (0, ns.j)())) && void 0 !== ss ? ss : "unknown"
    }

    function Ks(ss, ws, Gs, us, ns) {
      const Es = null === ws ? "untimed" : `${Math.round(ws)} ms`;
      return `frames stalled, ${Gs}, gpu ${(0,cs.c)(ns)}, blocking ${Es}, drawn ${Math.round(ss)} ms apart, timers ${us.timers}, timer gap ${Math.round(us.longestGapMs)} ms`
    }
  },
  39975: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs
    });
    var us = Gs(11514),
      ns = Gs(8727),
      cs = Gs(39982);
    const Es = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Ks = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function bs(ss, ws) {
      if (ss instanceof ns.f) return {
        at: Es[ws],
        code: 0
      };
      const Gs = (0, us.i)(ss),
        bs = "number" === typeof Gs ? Gs : 0;
      return null !== (0, cs.d)(bs).name ? {
        at: "refused",
        code: bs
      } : {
        at: Ks[ws],
        code: bs
      }
    }
  },
  11514: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => bs,
      i: () => Es,
      k: () => Zs,
      m: () => Us,
      q: () => xs,
      u: () => Ps
    });
    var us = Gs(838),
      ns = Gs(6450);

    function cs(ss) {
      return Es(ss) === us.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Es(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Ks = new Set([us.e.failedConnectionArgs.code, us.e.failedConnectionArgs2.code, us.e.failedConnectionArgs4.code, us.e.failedConnectionArgs5.code]);

    function bs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Ks.has(ss.code)
    }
    let os = 0;

    function Zs() {
      return os++, 1 === os ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Us(ss) {
      var ws;
      return null !== (ws = Object.keys(ns.b).find((ws => ns.b[ws] === ss))) && void 0 !== ws ? ws : null
    }

    function Ps(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const xs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37110: (ss, ws, Gs) => {
    function us(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  39954: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      f: () => Es
    });
    var us = Gs(39939);
    const ns = ["boot", "core_ready", "joined"];
    class cs {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = ss, this.frames = ws, this.onOver = Gs, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = ss, this.step = Gs, this.stepAtMs = ss, ws || this.show(ss), !0)
      }
      reach(ss, ws) {
        !this.open || ns.indexOf(ss) <= ns.indexOf(this.step) || (this.step = ss, this.stepAtMs = ws, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(ws - this.visibleFromMs, 0), this.visibleFromMs = ws, this.gap.restart(ws)))
      }
      pageShown(ss) {
        this.open && null === this.visibleFromMs && this.show(ss)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(ss, ws) {
        var Gs, us, ns, cs;
        const Es = this.startMs;
        if (null === Es || this.over) return null;
        const Ks = null === this.visibleFromMs ? 0 : Math.max(ws - this.visibleFromMs, 0);
        if (this.visibleMs + Ks < 2e3) return "hidden" !== ss ? this.done() : null !== this.visibleFromMs && (this.hide(ws), this.hides++), null;
        const bs = null === this.visibleFromMs ? null : this.gap.seen(ws),
          os = {
            end: ss,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Ks,
            visibleMs: this.visibleMs + Ks,
            waitedMs: Math.max(ws - Es, 0),
            stepWaitedMs: Math.max(ws - this.stepAtMs, 0),
            hides: this.hides,
            page: null === bs ? "" : this.gap.words(!1, ws),
            seenMs: null !== (Gs = null === bs || void 0 === bs ? void 0 : bs.spanMs) && void 0 !== Gs ? Gs : 0,
            rafs: null !== (us = null === bs || void 0 === bs ? void 0 : bs.rafs) && void 0 !== us ? us : 0,
            timers: null !== (ns = null === bs || void 0 === bs ? void 0 : bs.timers) && void 0 !== ns ? ns : 0,
            timerGapMs: null !== (cs = null === bs || void 0 === bs ? void 0 : bs.longestGapMs) && void 0 !== cs ? cs : 0
          };
        return this.done(), os
      }
      show(ss) {
        this.visibleFromMs = ss, this.gap.restart(ss), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(ss) {
        if (null === this.visibleFromMs) return;
        const ws = Math.max(ss - this.visibleFromMs, 0);
        this.visibleMs += ws, this.stepVisibleMs += ws, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function Es(ss, ws) {
      const Gs = [
        ["", `boot unshown, ${ss.step}, ended ${ss.end}`], ...ws.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...ws.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === ws.videoAd ? [] : [
          [", ", `ad:${ws.videoAd}`]
        ],
        [", ", `step visible ${(0,us.o)(ss.stepVisibleMs)}`],
        [", ", `visible ${(0,us.o)(ss.visibleMs)}`], ...ss.page.split(" ").filter((ss => "" !== ss)).map(((ss, ws) => [0 === ws ? ", " : " ", ss])), [", ", `waited ${(0,us.o)(ss.waitedMs)}`], ...ss.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, us.j)(Gs)
    }
  },
  39982: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      d: () => os,
      h: () => Ks,
      l: () => cs
    });
    var us = Gs(838),
      ns = Gs(3084);

    function cs(ss) {
      const ws = ss.endsWith(us.n);
      return {
        text: (ws ? ss.slice(0, -us.n.length) : ss) || null,
        dropsCache: ws
      }
    }
    const Es = "Either your internet isn't working or this is a bug.";

    function Ks(ss, ws) {
      const Gs = os(ss);
      return null !== Gs.name && "" === us.e[Gs.name].text && null !== ws ? ws : Gs.reason
    }
    const bs = "You were removed from the game.";

    function os(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const cs = null !== (ws = Object.keys(us.e).find((ws => us.e[ws].code === ss))) && void 0 !== ws ? ws : null;
      if (null === cs) return {
        code: ss,
        name: cs,
        reason: null !== Gs && void 0 !== Gs ? Gs : `${Es}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ks,
        canReconnect: os = !1
      } = us.e[cs], Zs = ss === us.e.outdatedVersion.code || ss === us.e.loadRecaptchaError.code;
      return {
        code: ss,
        name: cs,
        reason: "" !== Ks ? Ks : null !== Gs && void 0 !== Gs ? Gs : ss === us.e.gameOrPluginKick.code ? bs : `Code: ${ss}`,
        canReconnect: os,
        automaticallyReconnect: (0, ns.m)(ss),
        requiresRefresh: Zs
      }
    }
  },
  39913: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      f: () => Zs,
      i: () => Es,
      m: () => ns,
      n: () => Ks,
      o: () => os
    });
    class us extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function ns(ss) {
      return ss instanceof RangeError && /call stack/i.test(ss.message) || ss instanceof Error && "InternalError" === ss.name && /recursion/i.test(ss.message)
    }
    const cs = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Es(ss) {
      var ws;
      return ss instanceof WebAssembly.RuntimeError || ss instanceof us || ns(ss) && cs.test(null !== (ws = ss.stack) && void 0 !== ws ? ws : "")
    }

    function Ks(ss, ws) {
      if (Es(ss)) throw ss;
      console.error(ws, ss)
    }

    function bs(ss, ws, Gs, ns, cs) {
      if (ws % ns !== 0 || ws + Gs > ss.byteLength) throw new us(`${cs}: ${Gs} bytes at ${ws}, ${ns}-aligned, outside ${ss.byteLength} bytes of memory`)
    }

    function os(ss, ws, Gs, us, ns) {
      return 0 === Gs ? null : (bs(ws, Gs, us * ss.BYTES_PER_ELEMENT, ss.BYTES_PER_ELEMENT, ns), new ss(ws, Gs, us))
    }

    function Zs(ss, ws, Gs, us, ns) {
      return 0 === ws ? null : (bs(ss, ws, Gs, us, ns), new DataView(ss, ws, Gs))
    }
  },
  39790: (ss, ws, Gs) => {
    Gs.d(ws, {
      $: () => hw,
      C: () => Ww,
      E: () => ow,
      G: () => Uw,
      K: () => Jw,
      O: () => kw,
      R: () => qw,
      U: () => Pw,
      V: () => Mw,
      Y: () => lw,
      ab: () => Cw,
      bb: () => Qw,
      e: () => Sw,
      eb: () => xw,
      fb: () => mw,
      h: () => Vw,
      hb: () => gw,
      j: () => Iw,
      jb: () => Ws,
      mb: () => zw,
      n: () => Tw,
      q: () => yw,
      qb: () => ew,
      u: () => Fw,
      ub: () => Vs,
      w: () => Hw,
      wb: () => Ls,
      y: () => Bw
    });
    var us = Gs(405),
      ns = Gs(879),
      cs = Gs(884),
      Es = Gs(22),
      Ks = Gs(2745),
      bs = Gs(1033),
      os = Gs(6322),
      Zs = Gs(5137),
      Us = Gs(5177),
      Ps = Gs(100),
      xs = Gs(763),
      qs = Gs(952),
      ks = Gs(41),
      Qs = Gs(950),
      Ms = Gs(752),
      ls = Gs(980),
      Cs = Gs(1083),
      ms = Gs(931),
      gs = Gs(943),
      rs = Gs(761),
      Ds = Gs(755),
      ys = Gs(7080),
      Fs = Gs(39798),
      zs = Gs(1145),
      Os = Gs(39804),
      Is = Gs(39813),
      es = Gs(39818),
      Bs = Gs(39827),
      Hs = Gs(37236),
      Ts = Gs(39832),
      hs = Gs(39839);
    const Ss = "bloxd-webgpuOffAfterLoss",
      ts = "context:webgl",
      Rs = "probe:threw";

    function Ws(ss) {
      return ss.includes("Web page caused context loss and was blocked")
    }

    function Vs() {
      const ss = document.createElement("canvas");
      let ws = "";
      ss.addEventListener("webglcontextcreationerror", (ss => {
        ws = ss.statusMessage
      }));
      try {
        var Gs, us;
        null === (Gs = ss.getContext("webgl")) || void 0 === Gs || null === (us = Gs.getExtension("WEBGL_lose_context")) || void 0 === us || us.loseContext()
      } catch (ns) {
        return String(ns)
      }
      return ws
    }

    function Ls(ss) {
      let ws;
      try {
        ws = ss.getContext("webgl", {
          powerPreference: rs.d
        })
      } catch {
        ws = null
      }
      if (null === ws) return null;
      let Gs = null;
      try {
        const ss = ws.getParameter(ws.MAX_TEXTURE_SIZE);
        Gs = "number" === typeof ss && ss > 0 ? ss : null
      } catch {
        Gs = null
      }
      try {
        var us;
        null === (us = ws.getExtension("WEBGL_lose_context")) || void 0 === us || us.loseContext()
      } catch {}
      return Gs
    }
    const ps = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function vs() {
      return "ios" === (0, Ps.getOperatingSystem)() ? "ios" : "other"
    }
    const Ys = "mali_valhall",
      as = "mali_bifrost",
      fs = "adreno_6",
      Ns = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const Xs = new Set(["nvidia_pre_turing"]),
      As = new Set(["intel_gen7_8"]),
      ds = new Set(["intel_gen11"]);
    const is = new Set(["powervr_rogue"]);

    function sw(ss, ws, Gs) {
      if ("android_qualcomm" === ss && ws === fs && "mobileAndroid" === Gs) return "adreno6_webgl2";
      if (!ps.has(ss)) return null;
      if ("android_arm" === ss && ws === as) return "bifrost_webgl2";
      const us = "windows_intel_low" === ss ? Ns.get(ws) : void 0;
      return void 0 !== us ? us : "android_arm" === ss && ws === Ys && "mobileAndroid" !== Gs ? "webgpu_default" : "webgl_default"
    }

    function ww(ss) {
      return function(ss) {
        try {
          return ss()
        } catch {
          return null
        }
      }((() => {
        var ws, Gs, us, Es;
        const Ks = null !== (ws = null === (Gs = ss.info) || void 0 === Gs ? void 0 : Gs.vendor) && void 0 !== ws ? ws : "";
        return "windows" === (0, Ps.getOperatingSystem)() && "" !== Ks && "intel" !== (0, Ps.normaliseGpuVendor)(Ks) ? null : ((0, Ps.seedGpuVendor)(Ks), (0, Cs.f)() ? "webgl_default" : sw((0, ns.h)(), function(ss, ws, Gs) {
          return Gs !== as || "" !== ss && !(0, cs.n)(ss, as) ? (0, cs.j)(ss, ws) : as
        }(Ks, null !== (us = null === (Es = ss.info) || void 0 === Es ? void 0 : Es.architecture) && void 0 !== us ? us : "", (0, cs.r)()), xs.siteUsed))
      }))
    }

    function Gw() {
      var ss;
      return {
        gpu: null !== (ss = navigator.gpu) && void 0 !== ss ? ss : null,
        webgl2: Ts.e,
        webgl1: () => function(ss) {
          let ws, Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fs.e;
          try {
            ws = ss.getContext("webgl")
          } catch {
            ws = null
          }
          if (null === ws) return [ts];
          const us = [];
          try {
            for (const ns of Gs.extensions) null === ws.getExtension(ns) && us.push(ns);
            for (const [ns, cs] of Object.entries(Gs.limits)) {
              const ss = ws[ns],
                Gs = "number" === typeof ss ? ws.getParameter(ss) : null;
              ("number" !== typeof Gs || Gs < cs) && us.push(`limit:${ns}`)
            }
            const ss = ws.getShaderPrecisionFormat(ws.VERTEX_SHADER, ws.HIGH_FLOAT);
            (null === ss || ss.precision < Gs.vertexHighFloatBits) && us.push("precision:vertex_high_float")
          } catch {
            us.push(Rs)
          }
          try {
            var ns;
            null === (ns = ws.getExtension("WEBGL_lose_context")) || void 0 === ns || ns.loseContext()
          } catch {}
          return us
        }(document.createElement("canvas")),
        webgl1First: () => nw((() => function(ss, ws) {
          if ("chrome_os" !== ss) return !1;
          const Gs = ws();
          return null !== Gs && is.has((0, cs.l)(Gs.vendor, Gs.renderer))
        }((0, Ps.getOperatingSystem)(), rs.z))),
        offAfterLoss: ss => nw((() => ss ? (0, Qs.F)() : Es.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: gs.h,
        firefox148: ms.c,
        oldIntelDriver: ss => nw((() => (0, Ms.k)(ss))),
        intelGen9: ss => nw((() => (0, Ms.y)(ss))),
        storeIntelGen9Verdict: ss => {
          ks.f.setItem(Ms.U, ss)
        },
        gpuClassWebGlArm: ww,
        storeGpuClassVerdict: ss => {
          ks.f.setItem(Ms.Q, ss)
        },
        gpuClassOnWebGl: ss => (0, ls.c)(ss),
        webGlDefaultFamily: ss => {
          var ws;
          const Gs = (0, cs.j)(ss.vendor, ss.architecture);
          return function(ss, ws) {
            return As.has(ws) || "chrome_os" === ss && ds.has(ws)
          }(null !== (ws = (0, Ps.pageOperatingSystem)()) && void 0 !== ws ? ws : "other", Gs)
        },
        storeWebGlDefaultFamilyVerdict: ss => {
          ks.f.setItem(Ms.ab, ss)
        },
        override: () => uw(),
        claimed: () => {
          const ss = Ew((0, bs.j)());
          return "webgpu" === ss && (0, Cs.f)() ? null : ss
        },
        webGpuSetting: () => {
          if ((0, Cs.f)()) return null;
          const ss = ks.f.getItem(us.kc);
          return "boolean" === typeof ss ? ss : null
        },
        heldBack: () => ls.g,
        storeHoldbackSpared: ss => {
          ks.f.setItem(Ms.M, ss)
        },
        intelGen9OnWebGl: () => ls.k,
        zP: () => nw((() => (0, Us.e)(Ps.featureFlags.settings.canUseShaderPacks))),
        windows: () => nw((() => "windows" === (0, Ps.getOperatingSystem)())),
        defaultCompatibility: Hs.e
      }
    }

    function uw() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Ks.p)("render") && "webgl1" === (0, Ks.m)("renderer")) return "webgl1";
      const ws = [() => new URLSearchParams(window.location.search).get(Zs.b), () => ks.f.getItem(Zs.f), () => {
        const ws = localStorage.getItem(Ss);
        return null !== ws && ss && localStorage.removeItem(Ss), "1" === ws ? "webgl2" : null
      }];
      for (const Gs of ws) {
        let ss = null;
        try {
          ss = Ew(Gs())
        } catch {}
        if (null !== ss) return ss
      }
      return null
    }

    function nw(ss) {
      try {
        return ss()
      } catch {
        return !1
      }
    }

    function Ew(ss) {
      return "lite" === ss ? "webgpu" : "webgl2" === ss || "babylon" === ss ? "webgl" : null
    }

    function Jw(ss) {
      return "none" === ss || "compatibility_mode" === ss
    }
    async function Kw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gw();
      const ws = await async function(ss) {
        const ws = bw(ss),
          {
            source: Gs
          } = ws,
          us = !ws.asked,
          ns = "gpu" in ws && ws.heldBack,
          Es = function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return ns && !Jw(ss) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: Gs
            } : {
              reason: ss,
              adapter: ws,
              source: Gs
            }
          };
        if (!("gpu" in ws)) return Es(ws.refused);
        let Ks;
        try {
          Ks = await (0, zs.l)((0, Ds.k)(ws.gpu, {
            compatibility: jw(ss, ws)
          }), tw, `requestAdapter didn't settle in ${tw/1e3} s`)
        } catch {
          return Es("adapter_error")
        }
        if ("string" === typeof Ks) return Es(Ks);
        const {
          adapter: bs,
          compatibility: os
        } = Ks, Zs = (0, Ds.c)(bs);
        if ((0, Ds.h)(bs)) return Es("software_adapter", Zs);
        const Us = ss.windows() && function(ss) {
          return Xs.has((0, cs.j)(ss.vendor, ss.architecture))
        }(Zs);
        if (ss.storeHoldbackSpared(Us), ns && !Us) return Es("webgl_holdback");
        const Ps = ss.intelGen9(bs);
        ss.storeIntelGen9Verdict(Ps);
        const xs = Ps ? null : ss.gpuClassWebGlArm(bs);
        ss.storeGpuClassVerdict(null !== xs && void 0 !== xs && xs);
        const qs = ss.webGlDefaultFamily(Zs);
        if (ss.storeWebGlDefaultFamilyVerdict(qs), us && ss.oldIntelDriver(bs)) return Es("old_intel_driver", Zs);
        if ("default" === Gs && Ps && ss.intelGen9OnWebGl()) return Es("intel_gen9", Zs);
        if ("default" === Gs && null !== xs && ss.gpuClassOnWebGl(xs)) return Es("gpu_class_webgl", Zs);
        if ("default" === Gs && qs) return Es("gpu_wasm_arm", Zs);
        return Es(os ? "compatibility_mode" : "none", Zs)
      }(ss);
      if (Jw(ws.reason)) return {
        backend: "webgpu",
        ...ws
      };
      const Gs = "webgl1" === ss.override(),
        us = "not_requested" === ws.reason && ("override" === ws.source || "claim" === ws.source),
        ns = !Gs && !us && ss.webgl1First();
      if (!Gs && !ns && ss.webgl2()) return {
        backend: "webgl",
        ...ws
      };
      const Es = ss.webgl1();
      return 0 === Es.length ? {
        backend: "webgl1",
        ...ws
      } : ns && ss.webgl2() ? {
        backend: "webgl",
        ...ws
      } : {
        missing: Es
      }
    }

    function jw(ss, ws) {
      let {
        source: Gs
      } = ws;
      return "pack" === Gs || "claim" === Gs ? void 0 : (0, Hs.k)(Gs, ss.defaultCompatibility)
    }

    function bw(ss) {
      const ws = ss.override(),
        Gs = ss.webGpuSetting(),
        us = null === ws && !0 !== Gs && ss.zP(),
        ns = null !== ws || null !== Gs || us ? null : ss.claimed(),
        cs = null !== ws ? "override" : !0 === Gs ? "setting" : us ? "pack" : !1 === Gs ? "setting" : null !== ns ? "claim" : "default",
        Es = function(ss) {
          return "override" === ss || "setting" === ss
        }(cs);
      if ("webgl" === ws || "webgl1" === ws || "webgl" === ns || "setting" === cs && !1 === Gs) return {
        source: cs,
        asked: Es,
        refused: "not_requested"
      };
      if (!ss.gpu) return {
        source: cs,
        asked: Es,
        refused: "no_webgpu_api"
      };
      const Ks = "default" === cs && ss.heldBack();
      if (Ks && !ss.windows()) return {
        source: cs,
        asked: Es,
        refused: "webgl_holdback"
      };
      const bs = Es ? null : function(ss, ws) {
        if (ss.offAfterLoss(ws)) return "off_after_loss";
        if (ss.fewWasmMemories()) return "few_wasm_memories";
        return ss.firefox148() ? "firefox_148" : null
      }(ss, "pack" === cs);
      return null !== bs ? {
        source: cs,
        asked: Es,
        refused: Ks ? "webgl_holdback" : bs
      } : {
        source: cs,
        asked: Es,
        heldBack: Ks,
        gpu: ss.gpu
      }
    }

    function ow() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...Gw(),
          override: () => uw(!1)
        },
        ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.isWebKit,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vs;
      try {
        if (!ws()) return !1;
        const us = bw(ss);
        if (!("gpu" in us) || us.heldBack) return !1;
        const ns = "default" === us.source ? sw(Gs(), "apple", xs.siteUsed) : null;
        return null === ns || !ss.gpuClassOnWebGl(ns)
      } catch (us) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", us), !1
      }
    }
    let Zw = !1;
    async function Uw(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gw();
      if (null === ss) return null;
      const Gs = await Kw(ws);
      return Zw = !("missing" in Gs) && "webgpu" === Gs.backend && "claim" === Gs.source, "missing" in Gs ? Gs : {
        ...Gs,
        load: ss[Gs.backend]
      }
    }
    async function Pw(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gw().gpu,
        us = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== ss.backend) return !1;
      const ns = Dw(ss, ws, "indirectDraws", "off", "on");
      if (null !== ns) return ns;
      if (null !== ss.adapter && (0, Ms.B)(ss.adapter, us)) return !0;
      if (null === Gs) return !1;
      try {
        var cs;
        const ss = await (0, zs.l)(Gs.requestAdapter({
          powerPreference: "low-power"
        }).then((async ss => (null !== ss && await (0, Ds.e)(ss), ss))), tw, `the low-power requestAdapter didn't settle in ${tw/1e3} s`);
        return (0, Ms.B)(null !== (cs = null === ss || void 0 === ss ? void 0 : ss.info) && void 0 !== cs ? cs : {}, us)
      } catch (Es) {
        return Es instanceof zs.g
      }
    }

    function xw(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ps.pageOperatingSystem)();
      if ("webgpu" !== ss.backend) return !1;
      const ns = Dw(ss, ws, "terrainFetch", "texture", "storage");
      return null !== ns ? ns : null !== ss.adapter && ((0, Ms.t)(ss.adapter, Gs) || (0, Ms.r)(ss.adapter, us))
    }

    function qw(ss, ws) {
      if ("webgpu" !== ss.backend) return !1;
      const Gs = Dw(ss, ws, "skyOrder", "early", "last");
      return null !== Gs ? Gs : null !== ss.adapter && (0, cs.j)(ss.adapter.vendor, ss.adapter.architecture) === Ys
    }

    function kw(ss, ws) {
      if ("webgpu" !== ss.backend) return !1;
      const Gs = Dw(ss, ws, "uploadCopies", "off", "on");
      return null !== Gs ? Gs : null !== ss.adapter && "powervr_rogue" === (0, cs.j)(ss.adapter.vendor, ss.adapter.architecture)
    }

    function Qw(ss, ws, Gs) {
      if ("webgpu" !== ss.backend) return !1;
      const us = Dw(ss, ws, "sceneDepth", "off", "on");
      return null !== us ? us : null !== ss.adapter && (0, Ms.x)(ss.adapter, Gs)
    }

    function Mw(ss, ws) {
      return "webgl" === ss.backend ? Dw(ss, ws, "instancedTerrain", "1", "0") : null
    }

    function lw(ss, ws) {
      return "webgl" === ss.backend ? Dw(ss, ws, "lifeformFold", "1", "0") : null
    }

    function Cw(ss, ws) {
      if ("webgl" === ss.backend) {
        const Gs = !0 === Dw(ss, ws, "glFenceTrim", "on", "off"),
          us = !0 === Dw(ss, ws, "constantArrays", "on", "off");
        return (Gs ? Bs.e : 0) | (us ? Bs.c : 0)
      }
      return "webgpu" === ss.backend && !0 === Dw(ss, ws, "gpuWorkDoneTrim", "on", "off") ? Bs.h : 0
    }

    function mw(ss, ws) {
      return "webgl" === ss.backend && !0 === Dw(ss, ws, "vaoPool", "1", "0") ? Bs.l : 0
    }

    function gw(ss, ws) {
      return "webgpu" !== ss.backend || ws && (null === ss.adapter || !(0, Qs.H)(ss.adapter))
    }

    function rw(ss, ws, Gs, us) {
      const ns = new URLSearchParams(ws).get(Gs),
        cs = null !== ns && void 0 !== ns ? ns : null === ss ? null : (0, bs.h)(Gs);
      return null !== cs && us(cs) ? (Zw ||= null === ns && "webgpu" === (null === ss || void 0 === ss ? void 0 : ss.backend), cs) : null
    }

    function Dw(ss, ws, Gs, us, ns) {
      const cs = rw(ss, ws, Gs, (ss => ss === us || ss === ns));
      return null === cs ? null : cs === us
    }

    function yw(ss) {
      return null !== ss && "missing" in ss
    }

    function Fw(ss) {
      return 1 === ss.missing.length && ss.missing[0] === ts
    }

    function zw(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !ew(),
        Gs = arguments.length > 2 ? arguments[2] : void 0;
      return ws ? function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.e,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const us = "start_failed" === ss || "pipeline_failed" === ss,
            ns = (0, hs.k)(ss, Gs),
            cs = ws.turnOffWebGpuAfterDeviceLoss(us ? "visible" : (0, Qs.m)((0, qs.h)()), us, ns);
          return Zw && (0, bs.q)("webgpuLoss"), ws.isWebGpuOffAfterLoss() && "webgpu" === Ew(ks.f.getItem(Zs.f)) && ks.f.removeItem(Zs.f), (0, Ks.p)("webgpuloss") && (0, os.c)((ws => {
            var Gs;
            ws.noteWebGpuLoss("wasm", cs ? ss : `${ss}, which storage didn't keep`, null !== (Gs = ns.message) && void 0 !== Gs ? Gs : null)
          })), cs
        } catch {
          return !1
        }
      }(ss, Es.e, Gs) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Ow = "framePacing";

    function Iw(ss, ws) {
      const Gs = rw("webgpu" === (null === ws || void 0 === ws ? void 0 : ws.backend) ? ws : null, ss, Ow, (ss => /^\d{1,9}$/.test(ss)));
      return null === Gs ? void 0 : Number(Gs)
    }

    function ew() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Ew(new URLSearchParams(ss).get(Zs.b))
      } catch {
        return !1
      }
    }

    function Bw(ss) {
      return !!Hw(ss) || ss instanceof Error && !(ss instanceof WebAssembly.RuntimeError) && ss.message.startsWith(`${ys.o.RenderSurfaceUnusable}:`)
    }

    function Hw(ss) {
      const {
        name: ws,
        message: Gs
      } = null !== ss && void 0 !== ss ? ss : {};
      return "InvalidStateError" === ws && "string" === typeof Gs && Gs.startsWith("GPUDevice.")
    }

    function Tw(ss) {
      const ws = ss;
      return "function" === typeof ws.gJs && "function" === typeof ws.yJs ? ws : null
    }

    function hw(ss) {
      return "function" === typeof ss.zk ? ss : null
    }
    const Sw = "openRenderer";
    const tw = 5e3,
      Rw = 15e3;
    async function Ww(ss, ws, Gs, us, ns, cs) {
      const Es = () => (0, zs.l)(function(ss, ws, Gs, us, ns, cs) {
          const Es = (0, Os.i)(ss, ws, (() => ss.zk(Gs, us, ns, cs.indirectHangs, cs.storagePullBreaks, cs.splitPassBreaks, cs.earlySky, cs.instancedTerrain, cs.cellLight, cs.framesAhead, cs.webGpuRestores, cs.bufferCopiesCrash, cs.khrWarmLinks, cs.heldFrames, cs.lifeformFold, cs.underwaterTwins, cs.khrWarmGate, cs.iosWebKit15))),
            {
              firstVertex: Ks
            } = cs;
          return void 0 === Ks ? Es : Es.then((ss => ((0, es.e)(Gs, Ks), ss)))
        }(ss, ws, Gs, us, ns, cs), Rw, `${ys.o.RenderSurfaceUnusable}: the renderer didn't open in ${Rw/1e3} s`, Lw),
        Ks = new Is.f(Gs);
      try {
        return await Es()
      } catch (bs) {
        if (!(0, Is.j)(bs)) throw bs;
        const ss = await Ks.waitForRestore();
        if ("restored" !== ss) throw bs.message += "not_restored" === ss ? `; not restored in ${Is.d/1e3} s` : "; no loss event", bs;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Es()
      } finally {
        Ks.stop()
      }
    }
    async function Vw(ss, ws, Gs, us, ns, cs) {
      if ("function" !== typeof ss.YKs) throw new Error("this core has no set_renderer");
      const Es = await Ww(ws, Sw, Gs, ns, us, cs);
      try {
        ss.YKs(Es)
      } catch (Ks) {
        throw Lw(Es), Ks
      }
    }

    function Lw(ss) {
      try {
        ss.free()
      } catch {}
    }
  },
  40037: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    const us = {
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
  39891: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => qs,
      f: () => ks,
      g: () => Ps,
      j: () => Us
    });
    const us = 2e3,
      ns = "unavailable";
    let cs = () => Promise.resolve().then((() => Gs(2135))),
      Es = null,
      Ks = null,
      bs = os();

    function os() {
      let ss = () => {};
      return {
        promise: new Promise((ws => {
          ss = () => {
            ws(null)
          }
        })),
        resolve: ss
      }
    }

    function Zs() {
      if (null === Es) {
        const ss = cs();
        Es = ss, ss.then((ws => {
          Es === ss && (Ks = ws)
        }), (() => {
          Es === ss && (Es = null)
        }))
      }
      return Es
    }

    function Us() {
      Zs().catch((() => {}))
    }

    function Ps() {
      bs.resolve()
    }

    function xs(ss, ws, Gs, us) {
      if (null === ss) return {
        errorKind: ws,
        fingerprint: ns,
        dedupe: `${ws}|${us}`
      };
      const {
        fingerprint: cs
      } = ss.clientErrorKey(ws, Gs, us);
      return {
        errorKind: ws,
        fingerprint: cs,
        dedupe: cs
      }
    }

    function qs(ss, ws, Gs, us) {
      return null === Ks ? us ? (Us(), xs(null, ss, ws, Gs)) : null : xs(Ks, ss, ws, Gs)
    }
    async function ks(ss, ws, Gs) {
      let ns;
      const cs = new Promise((ss => {
        ns = setTimeout((() => {
          ss(null)
        }), us)
      }));
      try {
        return xs(await Promise.race([Zs(), cs, bs.promise]), ss, ws, Gs)
      } catch {
        return xs(null, ss, ws, Gs)
      } finally {
        clearTimeout(ns)
      }
    }
  },
  39889: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      BUILT_IN_ANIMATIONS_SITE: () => uw,
      CAMERA_DIRECTOR_SITE: () => bw,
      CORE_ERRORS_SITE: () => as,
      EVENT_OVERFLOW_SITE: () => Gw,
      FIRST_VIEW_SITE: () => Jw,
      GraphicsLostError: () => KG,
      JOIN_SITE: () => Ns,
      LEAVE_SITE: () => Xs,
      MAIN_THREAD_SITE: () => Kw,
      MODEL_FEED_SITE: () => As,
      MODEL_POOL_SITE: () => ds,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Uw,
      NON_FATAL_REPORTS_PER_SESSION: () => Bw,
      PREVIEW_ANIMATIONS_SITE: () => ww,
      RENDER_RELOAD_SITE: () => sw,
      REQUEST_DEVICE_SITE: () => jw,
      TEXTURE_NAMES_SITE: () => is,
      TEXTURE_PACK_FEED_SITE: () => nw,
      TEXTURE_PACK_SWAP_SITE: () => Ew,
      TurnstilePageError: () => lG,
      WASM_LOAD_SITE: () => fs,
      countRenderLost: () => nu,
      crashError: () => Rw,
      crashReportsSettled: () => Xw,
      deviceLossFields: () => wG,
      deviceLossWords: () => su,
      flushCrashReports: () => fw,
      joinFailureCode: () => CG,
      loadRecoveryCode: () => UG,
      lokiTransport: () => qw,
      modelFailureCode: () => zG,
      readTrap: () => nG,
      renderLoss: () => uu,
      renderReloadMessage: () => wu,
      reportBootUnshown: () => YG,
      reportCameraDirectorFault: () => XG,
      reportCoreErrors: () => iw,
      reportCrash: () => Ww,
      reportDataLoadFailure: () => bu,
      reportDisconnect: () => yG,
      reportDroppedRequiredLimits: () => xG,
      reportEventOverflow: () => hG,
      reportFirstViewNoTerrain: () => pG,
      reportFirstViewUnshown: () => vG,
      reportGlOpenReload: () => qG,
      reportLightFault: () => RG,
      reportLoadRecovery: () => PG,
      reportLoadReload: () => QG,
      reportMainStall: () => aG,
      reportMemoryShed: () => VG,
      reportModelFailure: () => OG,
      reportModelPoolFailure: () => IG,
      reportModelsModuleRetry: () => eG,
      reportNoBackendRetry: () => oG,
      reportPageJoinFailure: () => gG,
      reportReconnectGaveUp: () => FG,
      reportRenderRecovery: () => vw,
      reportRenderReload: () => Ju,
      reportReplayFault: () => NG,
      reportStaleBuildReload: () => Zu,
      reportStoppedCore: () => EG,
      reportTerrainTextureFailure: () => Ku,
      reportTexturePackFeedLoadFailure: () => HG,
      reportTexturePackKeptOut: () => TG,
      reportUnstreamedCoreLoad: () => MG,
      reportUnusedSeat: () => DG,
      reportWorkerLost: () => SG,
      reportWorkerStartTimeout: () => fG,
      reportWorldgenGaveUp: () => WG,
      reportWorldgenLoadFailure: () => BG,
      reportWorldgenWorkerLost: () => tG,
      resetCrashReports: () => Aw,
      setCrashAdPreload: () => Dw,
      setCrashBackend: () => rw,
      setCrashScreen: () => Cw,
      setCrashTransport: () => Mw,
      showCrash: () => cG,
      showJoinFailure: () => mG,
      showUnsupported: () => jG,
      unknownSkyWords: () => dw,
      unsupportedCrashScreen: () => bG,
      warmCrashCounts: () => Lw
    });
    var us = Gs(716),
      ns = Gs(119),
      cs = Gs(820),
      Es = Gs(1593),
      Ks = Gs(1510),
      bs = Gs(2153),
      os = Gs(884),
      Zs = Gs(2150),
      Us = Gs(6013),
      Ps = Gs(39891),
      xs = Gs(7073),
      qs = Gs(39894),
      ks = Gs(37110),
      Qs = Gs(3084),
      Ms = Gs(37105),
      ls = Gs(6164),
      Cs = Gs(763),
      ms = Gs(761),
      gs = Gs(3092),
      rs = Gs(8727),
      Ds = Gs(1145),
      ys = Gs(39904),
      Fs = Gs(39939),
      zs = Gs(39954),
      Os = Gs(39956),
      Is = Gs(39965),
      es = Gs(39972),
      Bs = Gs(39868),
      Hs = Gs(3018),
      Ts = Gs(3021),
      hs = Gs(40011),
      Ss = Gs(39945),
      ts = Gs(40031),
      Rs = Gs(40043),
      Ws = Gs(5575),
      Vs = Gs(39489),
      Ls = Gs(39804),
      ps = Gs(39503),
      vs = Gs(40047);
    const Ys = "[bloxd-wasm-client]",
      as = "coreErrors",
      fs = "wasmLoad",
      Ns = "join",
      Xs = "leave",
      As = "modelFeed",
      ds = "modelWorkerPool",
      is = "textureNames",
      sw = "renderReload",
      ww = "previewAnimations",
      Gw = "eventOverflow",
      uw = "builtInAnimations",
      nw = "texturePackFeed",
      Ew = "texturePackSwap",
      Jw = "firstView",
      Kw = "mainThread",
      jw = "requestDevice",
      bw = "cameraDirector",
      ow = 300,
      Zw = 64,
      Uw = 8;
    let Pw = 0;
    const xw = new Set,
      qw = (ss, ws) => {
        const Gs = yw[ss.kind],
          us = {
            backend: mw,
            adPreload: gw
          };
        if (null === Gs) return void kw(ss, ws, us, null);
        const ns = (0, Ps.d)(Gs, ss.message, ss.code, ss.fatal);
        null === ns ? aw("Loki", (async () => {
          kw(ss, ws, us, await (0, Ps.f)(Gs, ss.message, ss.code))
        })) : kw(ss, ws, us, ns)
      };

    function kw(ss, ws, Gs, us) {
      let {
        backend: ns,
        adPreload: cs
      } = Gs;
      const {
        kind: Es,
        code: bs,
        site: os,
        fatal: Us,
        details: Ps
      } = ss;
      if (!Us)
        if (null === us || (0, Zs.b)(us.errorKind) || xw.has(us.dedupe)) {
          if (Pw >= Uw) return;
          Pw++
        } else xw.add(us.dedupe);
      const xs = {
        ...Ps,
        kind: Es,
        code: bs,
        site: os,
        fatal: String(Us),
        backend: ns
      };
      cs && (xs.adPreload = "true"), null !== us && (xs.errorKind = us.errorKind, xs.fingerprint = us.fingerprint), ws instanceof Error && "string" === typeof ws.stack && (xs.causeStack = ws.stack.slice(0, 2e3)), (0, Ks.Yx)(Rw(ss, ws), xs)
    }
    let Qw = qw;

    function Mw(ss) {
      const ws = Qw;
      return Qw = ss, ws
    }
    let lw = () => {};

    function Cw(ss) {
      const ws = lw;
      return lw = ss, ws
    }
    let mw = "unpicked",
      gw = !1;

    function rw(ss) {
      mw = ss
    }

    function Dw(ss) {
      gw = ss
    }
    const yw = {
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
        bootUnshown: null,
        mainStall: null,
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load"
      },
      Fw = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      zw = new Set(["unstreamedLoad"]),
      Ow = new Set(["linkCensus", "linksReadAfterView"]);

    function Iw(ss) {
      return Ow.has(ss) || zw.has(ss)
    }
    let ew = !1;
    const Bw = 20,
      Hw = new Map;
    let Tw = 0,
      hw = 0;
    const Sw = new Set,
      tw = new Set;

    function Rw(ss, ws) {
      const Gs = Object.assign(new Error(`${ss.code}: ${ss.message}`), {
        name: "WasmClientCrash",
        cause: null !== ws && void 0 !== ws ? ws : void 0
      });
      return ws instanceof Error && ws.stack && (Gs.stack = ws.stack), Gs
    }

    function Ww(ss) {
      var ws, us;
      const {
        kind: ns,
        code: cs,
        site: Es,
        fatal: Ks,
        message: os,
        error: Zs
      } = ss, Us = !1 !== ss.toTransport && !zw.has(ns), Ps = !Ks && Us && !Ow.has(ns), xs = {
        kind: ns,
        code: cs,
        site: Es,
        fatal: Ks,
        message: os,
        details: null !== (ws = ss.details) && void 0 !== ws ? ws : {}
      }, qs = `${cs}@${Es}${void 0===ss.instance?"":`#${ss.instance}`}${Ks?"!":""}`, ks = (null !== (us = Hw.get(qs)) && void 0 !== us ? us : 0) + 1;
      if (Hw.set(qs, ks), 1 === ks && (Iw(ns) || Yw((() => {
          const ws = ss.countAs;
          void 0 === ws || Sw.has(ws.errorKind) ? (0, bs.j)(ns, cs, os) : (0, bs.h)(ws.errorKind, ws.code, `${ws.error.name}: ${ws.error.message}`)
        }))), void 0 !== ss.countAs && 1 === ks && pw(ss.countAs), ks > 1 ? 0 === (ks & ks - 1) && Yw((() => {
          console.warn(`${Ys} ${cs} at ${Es} reported ${ks} times`)
        })) : Ps && Tw >= Bw ? Yw((() => {
          console.warn(`${Ys} ${ns} ${cs} at ${Es}: ${os} (not sent: the session's ${Bw} went)`, xs.details, null !== Zs && void 0 !== Zs ? Zs : "")
        })) : (Ps && Tw++, function(ss, ws, us, ns) {
          var cs, Es;
          const {
            kind: Ks,
            code: os,
            site: Zs,
            fatal: Us,
            message: Ps,
            details: xs
          } = ss;
          Yw((() => {
            (Us ? console.error : console.warn)(`${Ys} ${Ks} ${os} at ${Zs}: ${Ps}`, xs, null !== ws && void 0 !== ws ? ws : "")
          }));
          const qs = Fw[Ks],
            ks = null !== (cs = null !== (Es = yw[Ks]) && void 0 !== Es ? Es : qs) && void 0 !== cs ? cs : null;
          ns || null === ks || Vw((async () => {
            const {
              reportCappedWasmFailure: ws,
              reportUncappedWasmFailure: us,
              reportWasmFailure: ns
            } = await Gs.e(245).then((() => Gs(37098))), cs = Ow.has(Ks) ? us : void 0 === qs ? ns : ws, Es = function(ss) {
              let {
                kind: ws,
                site: Gs,
                fatal: us,
                details: ns
              } = ss;
              if ("crash" !== ws) return;
              return {
                ...ns,
                site: Gs,
                fatal: String(us)
              }
            }(ss), Zs = () => {
              void 0 === Es ? cs(ks, Ps, os) : cs(ks, Ps, os, Es)
            };
            Iw(Ks) ? (0, bs.b)(Zs) : Zs()
          }));
          us && Yw((() => {
            Qw(ss, ws)
          }))
        }(xs, Zs, Us, void 0 !== ss.countAs)), Ks) {
        var Qs;
        const ws = null !== (Qs = ss.screen) && void 0 !== Qs ? Qs : {
          text: (0, Rs.g)(xs, !0),
          reload: !0,
          stillBlocked: null
        };
        Yw((() => {
          lw(ws)
        }))
      }
      return xs
    }

    function Vw(ss) {
      aw("counts", (async () => {
        const {
          peekVisitSessionId: ws
        } = await Promise.resolve().then((() => Gs(1005)));
        null !== ws() && (await ss(), ew = !0)
      }))
    }

    function Lw() {
      Promise.all([Promise.resolve().then((() => Gs(1005))), Gs.e(245).then((() => Gs(37098)))]).catch((ss => {
        console.warn(`${Ys} the counts' modules didn't load ahead`, ss)
      }))
    }

    function pw(ss) {
      Sw.has(ss.errorKind) || (Sw.add(ss.errorKind), Vw((async () => {
        const {
          reportClientError: ws
        } = await Promise.resolve().then((() => Gs(2132)));
        ws(ss.errorKind, ss.error, ss.code, !0, void 0, ss.fields)
      })))
    }

    function vw(ss, ws) {
      aw("render_lost", (async () => {
        const [{
          reportClientError: us
        }, {
          CAPPED_COUNTS_VISIT_CAP: ns
        }] = await Promise.all([Promise.resolve().then((() => Gs(2132))), Gs.e(245).then((() => Gs(37098)))]);
        us("render_lost", ws, ss, !0, ns)
      }))
    }

    function Yw(ss) {
      try {
        ss()
      } catch (ws) {
        try {
          console.warn(`${Ys} could not send a report`, ws)
        } catch {}
      }
    }

    function aw(ss, ws) {
      try {
        const Gs = ws().catch((ws => {
          console.warn(`${Ys} could not send the report to ${ss}`, ws)
        })).finally((() => {
          tw.delete(Gs)
        }));
        tw.add(Gs)
      } catch (Gs) {
        console.warn(`${Ys} could not send the report to ${ss}`, Gs)
      }
    }
    async function fw(ss) {
      let ws;
      (0, Ps.g)();
      const Gs = new Promise((Gs => {
        ws = setTimeout(Gs, ss)
      }));
      await Promise.race([Nw(), Gs]), clearTimeout(ws)
    }
    async function Nw() {
      if (await Promise.allSettled([...tw]), ew) try {
        const {
          flushClientAnalyticsEvents: ss
        } = await Promise.resolve().then((() => Gs(1795)));
        await ss()
      } catch (ss) {
        console.warn(`${Ys} could not send the counts`, ss)
      }
    }
    async function Xw() {
      for (; tw.size > 0;) await Promise.allSettled([...tw])
    }

    function Aw() {
      Hw.clear(), Tw = 0, ew = !1, Pw = 0, xw.clear(), hw = 0, Sw.clear(), (0, qs.z)()
    }

    function dw(ss) {
      const ws = "object" === typeof ss && null !== ss ? ss.type : ss;
      return "string" !== typeof ws ? "sky not named" : `sky ${JSON.stringify(Array.from(ws).slice(0,Zw).join(""))}`
    }

    function iw(ss, ws, Gs, us) {
      hw += ws;
      for (const {
          code: Ks,
          detail: bs
        }
        of ss) {
        var ns, cs, Es;
        const ss = (0, xs.je)(Ks),
          ws = (0, qs.h)(Ks, bs),
          os = (0, qs.r)(Ks, bs),
          Zs = ws ? "CORE-RenderLinkPending" : null !== os ? (0, qs.o)(os) : `CORE-${ss}`,
          Us = (0, qs.c)(Ks, bs),
          Ps = null === us || void 0 === us ? void 0 : us(Ks, bs),
          Qs = void 0 !== (null === Us || void 0 === Us ? void 0 : Us.gpuDetails),
          Ms = Qs ? null === (ns = (0, ms.w)()) || void 0 === ns ? void 0 : ns.renderer : void 0,
          ls = Qs ? ` ${(0,qs.t)()}` : "",
          Cs = Array.from([Ms && `gpu ${(0,ks.c)(Ms)}`, Ps].filter(Boolean).join("; ")).slice(0, ow).join(""),
          gs = `core error ${ss}${null!==(cs=null===Us||void 0===Us?void 0:Us.words)&&void 0!==cs?cs:""}${ls}${Cs?`: ${Cs}`:""}`,
          rs = {
            errorCode: String(Ks),
            detail: String(bs),
            droppedBefore: String(hw),
            wasmBuild: Gs.wasm,
            clientVersion: Gs.client,
            ...null === Us || void 0 === Us ? void 0 : Us.gpuDetails,
            ...wG(Ks, bs)
          };
        (0, qs.k)(Ks, bs) ? Yw((() => {
          console.info(`${Ys} coreError ${Zs}: ${gs} (not sent: a session's underwater twins note, no failure)`, rs)
        })): null !== Us && (0, qs.w)(Us) ? Yw((() => {
          console.warn(`${Ys} coreError ${Zs}: ${gs} (not sent: the session's render warnings of its kind went)`, rs)
        })) : sG(Ks) ? Yw((() => {
          console.warn(`${Ys} coreError ${Zs}: ${gs} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, rs)
        })) : Ww({
          kind: ws || "recovered" === os ? "recovered" : uG(Ks, bs),
          code: Zs,
          site: as,
          fatal: !1,
          message: gs,
          details: rs,
          instance: null !== (Es = null === Us || void 0 === Us ? void 0 : Us.instance) && void 0 !== Es ? Es : GG(Ks, bs)
        })
      }
    }

    function sG(ss) {
      if (ss !== xs.M.AudioUnknownSound && ss !== xs.M.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: ws,
        lobbyName: Gs
      } = (0, Es.b)();
      return null !== ws && (!!(0, us.l)(ws) || ss === xs.M.AudioUnknownSound && (0, ns.j)(ws, Gs))
    }

    function wG(ss, ws) {
      if (ss !== xs.M.RenderDeviceLost) return;
      const Gs = ws >>> xs.W.LINKS_IN_FLIGHT_SHIFT & xs.W.LINKS_IN_FLIGHT_MAX,
        us = ws >>> xs.W.OLDEST_LINK_SHIFT & xs.W.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Gs),
        oldestLinkMs: String(us * xs.W.OLDEST_LINK_UNIT_MS)
      }
    }

    function GG(ss, ws) {
      return ss === xs.M.RenderDeviceLost && 0 !== (ws & xs.W.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function uG(ss, ws) {
      return ss === xs.M.JobsHeapGaveUp ? "meshHeap" : (0, qs.i)(ss, ws) ? "linksReadAfterView" : (0, qs.g)(ss, ws) ? "linkCensus" : "coreError"
    }

    function nG(ss) {
      return (0, Vs.m)(ss instanceof Ls.e ? ss.trap : ss, Hs.A, Hs.W)
    }

    function cG(ss, ws, Gs) {
      return JG(ss, ws, Gs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function EG(ss, ws, Gs) {
      return JG(ss, ws, Gs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function JG(ss, ws, Gs, us, ns) {
      let {
        memoryDetails: cs = {},
        memoryStep: Es
      } = us;
      const {
        code: Ks,
        details: bs,
        message: os
      } = (0, ys.J)(ss, ws), Zs = [];
      Object.assign(bs, (0, ps.f)(ss.error)), null !== Gs && (bs.trapKind = Gs.kind, null !== Gs.panic && (bs.panic = (0, Vs.j)(Gs.panic)), Gs.refusedBytes > 0 && (bs.refusedAllocation = String(Gs.refusedBytes)), Zs.push((0, Vs.n)(Gs.kind, Gs.refusedBytes))), void 0 !== Es && Zs.push(`memory=${Es}`);
      const Us = ss.error instanceof KG;
      return Ww({
        kind: "crash",
        code: Ks,
        site: ss.site,
        fatal: ns,
        message: [...Zs, os].join("; "),
        details: {
          ...bs,
          ...cs,
          ...void 0 === Es ? {} : {
            memoryStep: Es
          }
        },
        error: ss.error,
        screen: Us ? bG("graphicsLost") : void 0
      })
    }
    class KG extends Error {}

    function jG(ss, ws, Gs) {
      return Ww({
        kind: "unsupported",
        code: ws,
        site: fs,
        fatal: !0,
        message: Gs,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: ss,
          status: ws
        },
        screen: bG(ss)
      })
    }

    function bG(ss) {
      const ws = (0, cs.y)(Cs.siteUsed),
        Gs = (0, Rs.A)(ss, ws),
        us = "noContext" === ss || "graphicsLost" === ss ? (0, Rs.r)(ss, ws) : null;
      return {
        text: Gs,
        reload: "general:tryAgain" === Gs.confirm,
        stillBlocked: us
      }
    }

    function oG(ss, ws, Gs) {
      return Ww({
        kind: "recovered",
        code: "reprobed" === ss ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: fs,
        fatal: !1,
        message: Gs,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: ws,
          step: ss
        }
      })
    }
    const ZG = 9;

    function UG(ss) {
      const ws = "recovered" === ss.outcome ? "recovered" : "gave_up",
        Gs = "load" === ss.step ? `wasm_load_${ws}${ss.oom?"_oom":""}` : `no_context_${ws}`;
      return "recovered" === ss.outcome ? `${Gs}_t${Math.min(ss.tries,ZG)}` : "load" === ss.step ? `${Gs}_${ss.stage}` : Gs
    }

    function PG(ss) {
      const {
        step: ws,
        outcome: Gs,
        tries: us,
        detail: ns,
        details: cs = {}
      } = ss, Es = "load" === ss.step ? {
        stage: ss.stage,
        ...ss.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Ww({
        kind: "recovered",
        code: UG(ss),
        site: fs,
        fatal: !1,
        message: ns,
        details: {
          ...cs,
          step: ws,
          outcome: Gs,
          tries: String(us),
          ...Es
        }
      })
    }

    function xG(ss) {
      return Ww({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: jw,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ss.join(",")
        }
      })
    }

    function qG(ss) {
      return Ww({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: fs,
        fatal: !1,
        message: ss
      })
    }
    const kG = "reload=wasm";

    function QG(ss, ws, Gs) {
      return Ww({
        kind: "unsupported",
        code: ws,
        site: fs,
        fatal: !1,
        message: [kG, Gs].join("; "),
        details: {
          cause: ss,
          status: ws,
          fallback: "wasmReload"
        }
      })
    }

    function MG() {
      const {
        code: ss,
        message: ws
      } = Ws.b;
      return Ww({
        kind: "unstreamedLoad",
        code: ss,
        site: fs,
        fatal: !1,
        message: ws
      })
    }
    class lG extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function CG(ss) {
      return ss instanceof Is.s ? 0 === ss.code ? "JOIN-matchmake" : `JOIN-${ss.code}` : ss instanceof Is.e ? 0 === ss.code ? `JOIN-${ss.stage}` : `JOIN-${ss.stage}-${ss.code}` : ss instanceof Os.c ? "JOIN-gameCode" : ss instanceof lG ? "JOIN-turnstilePage" : ss instanceof Is.B ? "JOIN-trafficCheck" : ss instanceof rs.f ? "JOIN-timeout" : "JOIN-network"
    }

    function mG(ss, ws) {
      const Gs = (0, ps.k)(ss),
        us = {
          wasmBuild: ws.wasm,
          clientVersion: ws.client
        },
        ns = ss instanceof lG ? {
          text: (0, Rs.u)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        cs = (0, es.i)(ss),
        Es = "expected" !== cs;
      return Ww({
        kind: "join",
        code: CG(ss),
        site: Ns,
        fatal: !0,
        message: Gs,
        details: us,
        error: ss,
        screen: ns,
        toTransport: Es,
        instance: cs
      })
    }

    function gG(ss, ws, Gs) {
      var us;
      const ns = (0, es.i)(ss),
        cs = {
          cause: (ss instanceof Is.e || ss instanceof Is.s) && null !== (us = ss.serverText) && void 0 !== us ? us : "",
          sinceJoinStart: (0, gs.e)(Gs.sinceJoinStartMs),
          game: Gs.game,
          ...(0, gs.l)(),
          wasmBuild: ws.wasm,
          clientVersion: ws.client
        };
      return Ww({
        kind: "pageJoin",
        code: CG(ss),
        site: Ns,
        fatal: !1,
        message: (0, ps.k)(ss),
        details: cs,
        error: ss,
        toTransport: "unrecognised" === ns,
        instance: ns
      })
    }
    const rG = {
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

    function DG(ss, ws) {
      let {
        unused: Gs,
        answered: us,
        pL: ns
      } = ss;
      const {
        code: cs,
        message: Es
      } = rG[Gs], Ks = {
        unused: Gs,
        answered: String(us),
        pL: String(ns),
        wasmBuild: ws.wasm,
        clientVersion: ws.client
      };
      return Ww({
        kind: "seat",
        code: cs,
        site: Ns,
        fatal: !1,
        message: Es,
        details: Ks
      })
    }

    function yG(ss, ws, Gs) {
      var us;
      let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (us = ss.name) && void 0 !== us ? us : String(ss.code);
      const cs = {
          closeCode: String(ss.code),
          recognised: String(null !== ss.name),
          closeReason: Gs.closeReason,
          sinceJoined: (0, gs.e)(Gs.sinceJoinedMs),
          game: Gs.game,
          ...(0, gs.l)(),
          wasmBuild: ws.wasm,
          clientVersion: ws.client
        },
        Es = null === ss.name && !(0, gs.g)(ss.code);
      return Ww({
        kind: "disconnect",
        code: ns,
        site: Xs,
        fatal: !1,
        message: "Left room",
        details: cs,
        toTransport: Es
      })
    }

    function FG(ss, ws) {
      const Gs = {
        ...(0, Qs.s)(ss),
        wasmBuild: ws.wasm,
        clientVersion: ws.client
      };
      return Ww({
        kind: "disconnect",
        code: `reconnect-${(0,Qs.p)(ss)}`,
        site: Ns,
        fatal: !1,
        message: "Reconnect failed",
        details: Gs
      })
    }

    function zG(ss) {
      return ss.error instanceof Ts.d ? `MODEL-${ss.error.status}` : ss.error instanceof hs.j ? "MODEL-ring" : "MODEL-network"
    }

    function OG(ss, ws) {
      const Gs = zG(ss),
        us = `model file ${ss.file} ${ss.startup?"(startup) ":""}could not load`,
        ns = {
          file: String(ss.file),
          url: ss.url,
          wasmBuild: ws.wasm,
          clientVersion: ws.client
        };
      return Ww({
        kind: ss.startup ? "model" : "modelLate",
        code: Gs,
        site: As,
        fatal: ss.startup,
        message: us,
        details: ns,
        error: ss.error
      })
    }

    function IG(ss, ws) {
      const Gs = {
        wasmBuild: ws.wasm,
        clientVersion: ws.client
      };
      return Ww({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: ds,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Gs,
        error: ss
      })
    }

    function eG(ss, ws, Gs) {
      const us = {
        delayMs: String(ws),
        wasmBuild: Gs.wasm,
        clientVersion: Gs.client
      };
      ss instanceof Ts.d && (us.status = String(ss.status));
      return Ww({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: ds,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: us,
        error: ss
      })
    }

    function BG(ss, ws) {
      const Gs = {
        wasmBuild: ws.wasm,
        clientVersion: ws.client
      };
      return Ww({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: ys.G,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Gs,
        error: ss
      })
    }

    function HG(ss, ws) {
      const Gs = {
        wasmBuild: ws.wasm,
        clientVersion: ws.client
      };
      return Ww({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: nw,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Gs,
        error: ss
      })
    }

    function TG(ss, ws, Gs, us) {
      const ns = {
        wasmBuild: us.wasm,
        clientVersion: us.client
      };
      return Ww({
        kind: "texturePackKeptOut",
        code: (0, Us.f)("wasm", ss, ws),
        site: Ew,
        fatal: !1,
        message: ws.detail,
        details: ns,
        error: Gs
      })
    }

    function hG(ss, ws) {
      const {
        frames: Gs,
        acks: us,
        mask: ns,
        outcome: cs
      } = ss, Es = {
        frames: String(Gs),
        acks: String(us),
        mask: String(ns),
        outcome: null !== cs && void 0 !== cs ? cs : "resynced",
        wasmBuild: ws.wasm,
        clientVersion: ws.client
      };
      return Ww({
        kind: "recovered",
        code: "rejoined" === cs ? "CORE-eventOverflowRejoin" : "failed" === cs ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Gw,
        fatal: !1,
        message: `the event buffer refused records in ${Gs} frames`,
        details: Es
      })
    }

    function SG(ss, ws, Gs) {
      return Ww({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker was lost`,
        details: {
          reason: ws,
          wasmBuild: Gs.wasm,
          clientVersion: Gs.client
        }
      })
    }

    function tG(ss, ws, Gs, us) {
      const ns = {
          reason: ss,
          pageBuild: us.build,
          pageAgeMin: String(Math.floor(us.ageMs / 6e4)),
          wasmBuild: Gs.wasm,
          clientVersion: Gs.client
        },
        cs = ws ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Ww({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: ys.G,
        fatal: !1,
        message: cs,
        details: ns
      })
    }

    function RG(ss, ws, Gs) {
      const us = {
        wasmBuild: Gs.wasm,
        clientVersion: Gs.client
      };
      return Ww({
        kind: "recovered",
        code: ss,
        site: ys.r,
        fatal: !1,
        message: ws,
        details: us
      })
    }

    function WG(ss, ws) {
      const Gs = {
        lastReason: ss,
        wasmBuild: ws.wasm,
        clientVersion: ws.client
      };
      return Ww({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: ys.G,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Gs
      })
    }

    function VG(ss, ws, Gs) {
      return Ww({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: ys.p,
        fatal: !1,
        message: `${(0,Bs.u)(ss)}: the session shed load`,
        details: {
          cause: ss,
          ...ws,
          wasmBuild: Gs.wasm,
          clientVersion: Gs.client
        }
      })
    }

    function LG(ss, ws, Gs, us) {
      var ns, cs;
      return {
        game: ss,
        cause: ws,
        census: null === Gs ? "none" : JSON.stringify(Gs),
        gpu: null !== (ns = null === (cs = (0, ms.w)()) || void 0 === cs ? void 0 : cs.renderer) && void 0 !== ns ? ns : "",
        browser: (0, qs.t)(),
        wasmBuild: us.wasm,
        clientVersion: us.client
      }
    }

    function pG(ss, ws, Gs, us) {
      const ns = (0, qs.u)(),
        cs = {
          ...LG(ss, ws, Gs, us),
          renderWarned: String(ns)
        },
        Es = `first view drew no whole terrain in ${Ss.g/1e3} s, ${ws}${ns?", render warned":""}`;
      return Ww({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Jw,
        fatal: !1,
        message: Es,
        details: cs
      })
    }

    function vG(ss, ws, Gs, us, ns) {
      const cs = {
          ...LG(ss, Gs.cause, us, ns),
          waitedMs: String(Math.round(ws.waitedMs)),
          visibleMs: String(Math.round(ws.visibleMs)),
          drawnMs: String(Math.round(ws.drawnMs)),
          frames: String(ws.frames),
          renderPending: String(Gs.renderPending),
          viewWait: null === Gs.wait ? "none" : Gs.wait.slice(0, 6).join(",")
        },
        Es = (0, Fs.k)(ws, Gs);
      return Ww({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Jw,
        fatal: !1,
        message: Es,
        details: cs
      })
    }

    function YG(ss, ws, Gs, us) {
      var ns, cs;
      const Es = {
          game: ss,
          step: ws.step,
          end: ws.end,
          matchmaking: String(Gs.matchmaking),
          pack: String(Gs.pack),
          videoAd: Gs.videoAd,
          stepVisibleMs: String(Math.round(ws.stepVisibleMs)),
          visibleMs: String(Math.round(ws.visibleMs)),
          stepWaitedMs: String(Math.round(ws.stepWaitedMs)),
          waitedMs: String(Math.round(ws.waitedMs)),
          hides: String(ws.hides),
          seenMs: String(Math.round(ws.seenMs)),
          rafs: String(ws.rafs),
          timers: String(ws.timers),
          timerGapMs: String(Math.round(ws.timerGapMs)),
          gpu: null !== (ns = null === (cs = (0, ms.w)()) || void 0 === cs ? void 0 : cs.renderer) && void 0 !== ns ? ns : "",
          browser: (0, qs.t)(),
          wasmBuild: us.wasm,
          clientVersion: us.client
        },
        Ks = (0, zs.f)(ws, Gs);
      return Ww({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Jw,
        fatal: !1,
        message: Ks,
        details: Es
      })
    }

    function aG(ss, ws, Gs, us, ns) {
      const cs = (0, Ms.h)(),
        Es = (0, Ms.d)(ss, ws, Gs, us, cs),
        Ks = {
          gpuModel: cs,
          wasmBuild: ns.wasm,
          clientVersion: ns.client
        };
      return Ww({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Kw,
        fatal: !1,
        message: Es,
        details: Ks
      })
    }

    function fG(ss, ws, Gs) {
      return Ww({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ss,
        fatal: !1,
        message: `a ${ss} worker did not start`,
        details: {
          waitedMs: String(Math.round(ws)),
          wasmBuild: Gs.wasm,
          clientVersion: Gs.client
        }
      })
    }

    function NG(ss, ws, Gs) {
      return Ww({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ss,
        fatal: !1,
        message: `the replay's ${ss} failed`,
        details: {
          wasmBuild: Gs.wasm,
          clientVersion: Gs.client
        },
        error: ws
      })
    }

    function XG(ss, ws) {
      const Gs = {
          wasmBuild: ws.wasm,
          clientVersion: ws.client
        },
        us = ss instanceof Error ? ss.message : String(ss);
      return Ww({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: bw,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Gs,
        instance: us,
        error: ss
      })
    }
    const AG = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function dG(ss) {
      if (0 === ss) return "none";
      const ws = [60, 600, 3600].find((ws => ss < ws));
      return void 0 === ws ? "ge3600" : `lt${ws}`
    }

    function iG(ss, ws) {
      return null === ss ? "unbound" : (0, ls.g)(ws - ss)
    }

    function su(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (ss & xs.W.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ss & xs.W.LINKS_RUNNING) ? "links running" : "", `frames ${(0,ks.c)(dG(ss&xs.W.FRAMES))}`, `up ${(0,ks.c)(iG(ws,Gs))}`].filter(Boolean).join(", ")
    }

    function wu(ss, ws, Gs) {
      const us = "lost" === ws && void 0 !== Gs ? ` (${Gs})` : "";
      return `the ${ss} ${AG[ws]}${us}`
    }
    const Gu = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function uu(ss, ws, Gs, us) {
      var ns;
      let {
        restoreLost: cs = !1,
        adapterRemembered: Es = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const bs = null === Gs || void 0 === Gs ? void 0 : Gs.message,
        os = "pipeline_failed" === ws ? ws : Gs instanceof Ds.g ? "timeout" : (0, ls.n)("frames_refused" === ws, "string" === typeof bs ? bs : ""),
        Zs = null === us.boundAtMs ? "unbound" : `up${(0,ls.f)(Ks-us.boundAtMs)}`,
        Us = null === us.adapter ? "no adapter" : (0, ls.m)(us.adapter),
        Ps = `${!0===us.indirectHangs?" ih":""}${!0===us.restoresSkipped?" nr":""}${cs?" rl":""}${Es?" ar":""}`,
        xs = `${os} ${(0,Ds.h)()?"hidden":"visible"} ${Zs}${Ps} ${Us}`;
      if ("webgpu" !== ss || "lost" !== ws && "frames_refused" !== ws) return {
        detail: xs,
        count: void 0
      };
      return {
        detail: xs,
        count: {
          errorKind: "render_lost",
          error: new Error(xs),
          code: (0, ls.s)(os, null !== (ns = us.boundAtMs) && void 0 !== ns ? ns : Ks, Ks).code,
          fields: {
            renderBackend: vs.e.webgpu
          }
        }
      }
    }

    function nu(ss, ws, Gs) {
      const {
        count: us
      } = uu("webgpu", ss, ws, Gs);
      void 0 !== us && pw(us)
    }
    const cu = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Eu(ss) {
      var ws;
      return null !== (ws = ss instanceof Error ? ss.reason : void 0) && void 0 !== ws ? ws : ""
    }

    function Ju(ss, ws, us) {
      var ns, cs, Es, Ks, bs;
      let {
        from: Zs,
        cause: Us = "lost",
        restoreLost: Ps = !1,
        adapterRemembered: xs = !1,
        error: Qs,
        context: Ms = Gu,
        session: ms = cu
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: rs,
        count: Ds
      } = uu(ss, Us, Qs, Ms, {
        restoreLost: Ps,
        adapterRemembered: xs
      }, gs), ys = {
        reloadFrom: null !== Zs && void 0 !== Zs ? Zs : "",
        losses: String(ws),
        cause: Us,
        detail: rs,
        vendor: null !== (ns = null === (cs = Ms.adapter) || void 0 === cs ? void 0 : cs.vendor) && void 0 !== ns ? ns : "",
        architecture: null !== (Es = null === (Ks = Ms.adapter) || void 0 === Ks ? void 0 : Ks.architecture) && void 0 !== Es ? Es : "",
        indirectHangs: String(Ms.indirectHangs),
        restoresSkipped: String(Ms.restoresSkipped),
        restoreLost: String(Ps),
        adapterRemembered: String(xs),
        lossReason: Eu(Qs),
        samples: String(ms.samples),
        sunShadows: String(ms.sunShadows),
        renderDistance: String(ms.renderDistance),
        gpuFamily: null !== (bs = (0, os.f)()) && void 0 !== bs ? bs : "",
        browser: (0, qs.t)(),
        siteUsed: Cs.siteUsed,
        wasmBuild: us.wasm,
        clientVersion: us.client
      }, Fs = "webgpu" !== ss && void 0 !== Zs ? function(ss, ws, Gs, us) {
        return `: ${ss}, ${ws?"restore lost":"not restored"}, up ${(0,ks.c)(iG(Gs,us))}`
      }(Zs, Ps, Ms.boundAtMs, gs) : "", zs = `${wu(ss,Us)}${Fs}`, Os = Ww({
        kind: "recovered",
        code: "CORE-renderLost",
        site: sw,
        fatal: !1,
        message: zs,
        details: ys,
        error: Qs,
        countAs: Ds
      });
      return aw("ga", (async () => {
        const {
          logError: ws
        } = await Promise.resolve().then((() => Gs(5306))), us = `${ls.d["webgpu"===ss?"WebGPU":"WebGL2"]}\n Error: ${rs}`;
        ws("warning", us), ws("error", us)
      })), Os
    }

    function Ku(ss, ws) {
      var Gs, us;
      const ns = null === ss.name ? "TEXTURE-sources" : null === ss.url ? "TEXTURE-nourl" : ss.error instanceof ts.b ? `TEXTURE-${ss.error.status}` : "TEXTURE-network",
        cs = null === ss.name ? "terrain textures could not load" : `terrain texture ${ss.name} could not load`,
        Es = {
          texture: null !== (Gs = ss.name) && void 0 !== Gs ? Gs : "",
          url: null !== (us = ss.url) && void 0 !== us ? us : "",
          wasmBuild: ws.wasm,
          clientVersion: ws.client
        };
      return Ww({
        kind: "terrainTexture",
        code: ns,
        site: ys.D,
        fatal: !1,
        message: cs,
        details: Es,
        error: ss.error
      })
    }
    const ju = {
      previewAnimations: {
        site: ww,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: uw,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function bu(ss, ws, Gs, us) {
      const {
        site: ns,
        prefix: cs,
        name: Es
      } = ju[ss], {
        stage: Ks,
        error: bs
      } = Gs;
      return Ww({
        kind: ss,
        code: "decode" === Ks ? null === bs ? `${cs}-decode` : `${cs}-trap` : bs instanceof Ts.d ? `${cs}-${bs.status}` : `${cs}-network`,
        site: ns,
        fatal: !1,
        message: "decode" === Ks ? `${Es} did not decode` : `${Es} could not load`,
        details: {
          url: ws,
          wasmBuild: us.wasm,
          clientVersion: us.client
        },
        error: bs
      })
    }
    const ou = "staleBuild";

    function Zu(ss, ws, Gs) {
      const us = {
          failedSite: ss.site,
          url: ss.url,
          from: ss.from,
          sameBuild: String(ss.from === ws),
          reloadMs: String(Math.max(0, Date.now() - ss.at)),
          wasmBuild: Gs.wasm,
          clientVersion: Gs.client
        },
        ns = `reloaded into a newer build after ${ss.site} failed to load: ${ss.error}`;
      return Ww({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: ou,
        fatal: !1,
        message: ns,
        details: us
      })
    }
  },
  39945: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      g: () => ns,
      k: () => Es,
      l: () => bs
    });
    var us = Gs(7080);
    const ns = 3e4,
      cs = 900;

    function Es(ss, ws) {
      const Gs = null === ss ? 0 : ws - ss;
      return Gs <= cs ? Gs : 0
    }
    class Ks {
      constructor(ss) {
        this.Qo = ss, this.waitedMs = 0, this.lastMs = null
      }
      frame(ss, ws) {
        return !!ws || (this.waitedMs += Es(this.lastMs, ss), this.lastMs = ss, !(this.waitedMs < ns) && (this.Qo(), !0))
      }
    }

    function bs(ss, ws) {
      return 0 === (ss & us.Z.ChunkRequested) ? "no_chunk_request" : 0 === (ss & us.Z.ChunkStored) ? "chunk_not_stored" : 0 === (ss & us.Z.MeshLanded) ? "not_meshed" : null === ws ? "no_frame_drawn" : 0 === ws.terrainParts ? "no_terrain_parts" : ws.terrainCompiling > 0 ? "terrain_compiling" : ws.terrainOpaque + ws.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39939: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      g: () => Es,
      j: () => Us,
      k: () => Zs,
      o: () => os
    });
    var us = Gs(824),
      ns = Gs(39945);
    const cs = ["view", "startup", "skipped"];

    function Es(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      return 0 === ss.clientWidth || 0 === ss.clientHeight || 0 === ws.width || 0 === ws.height
    }

    function Ks(ss) {
      if (null === ss) return "none";
      const [ws, Gs, us, ns] = ss, cs = [
        ["link", ws],
        ["terrain", Gs],
        ["held", us],
        ["other", ns]
      ];
      let Es = "none",
        Ks = 0;
      for (const [bs, os] of cs) os > Ks && (Es = bs, Ks = os);
      return Es
    }
    class bs {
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
      playerChunk(ss, ws) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ss, ws || this.pageShown(ss))
      }
      pageShown(ss) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ss, this.gap.restart(ss))
      }
      animationFrame(ss, ws, Gs) {
        !this.open || null === this.visibleFromMs || ss <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === ws ? this.gap.paced() : "skipped" === ws ? this.undrawn.skipped++ : "none" === ws && this.undrawn[Gs ? "startup" : "view"]++)
      }
      frame(ss) {
        this.open && (this.drawnMs += (0, ns.k)(this.lastFrameMs, ss), this.lastFrameMs = ss, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ss, ws) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const Gs = null === this.visibleFromMs ? null : this.gap.words(!1, ws);
        return this.gap.stop(), {
          end: ss,
          waitedMs: Math.max(ws - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(ws - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Gs
        }
      }
    }

    function os(ss) {
      return ss < 5e3 ? "brief" : ss < 15e3 ? "short" : ss < 6e4 ? "long" : "very_long"
    }

    function Zs(ss, ws) {
      var Gs, us;
      const ns = [...null === ss.page ? [] : ss.page.split(" "), ...cs.filter((ws => ss.undrawn[ws] > 0)).map((ss => `undrawn:${ss}`)), ...ws.canvasEmpty ? ["canvas:empty"] : []];
      return Us([
        ["", `first view unshown, ${ws.cause}, ended ${ss.end}`],
        [", ", 0 === ss.visibleMs ? "visible none" : `visible ${os(ss.visibleMs)}`],
        [", ", 0 === ss.frames ? "no frames" : `drew ${os(ss.drawnMs)}`], ...ns.map(((ss, ws) => [0 === ws ? ", " : " ", ss])), [", ", `waited ${os(ss.waitedMs)}`],
        [", ", ws.bound ? "bound" : "unbound"], ...ws.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", ws.startupLoaded ? "startup in" : "startup out"],
        [", ", ws.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Ks(ws.wait)}${(null!==(Gs=null===(us=ws.wait)||void 0===us?void 0:us[4])&&void 0!==Gs?Gs:0)>0?" gapped":""}`]
      ])
    }

    function Us(ss) {
      let ws = "";
      for (const [Gs, ns] of ss) {
        const ss = ws + Gs + ns;
        if (ss.length > us.Y) break;
        ws = ss
      }
      return ws
    }
  },
  39956: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      g: () => Ms,
      h: () => ks,
      j: () => Qs,
      m: () => Ps,
      q: () => xs,
      r: () => Zs,
      u: () => Us,
      y: () => qs
    });
    class us extends Error {
      constructor(ss) {
        super(`the join's code did not load: ${ss instanceof Error?ss.message:String(ss)}`, {
          cause: ss
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ss || void 0 === ss ? void 0 : ss.request
      }
    }
    let ns = null,
      cs = null,
      Es = null;
    const Ks = [];
    let bs = null;

    function os(ss, ws) {
      try {
        ss(ws)
      } catch (Gs) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Gs)
      }
    }

    function Zs() {
      return bs
    }

    function Us(ss) {
      Ks.push(ss), null !== bs && os(ss, bs)
    }

    function Ps(ss) {
      return ns ??= Promise.all([Gs.e(94), Gs.e(127), Gs.e(97), Gs.e(180), Gs.e(101), Gs.e(251), Gs.e(289), Gs.e(280), Gs.e(125), Gs.e(105), Gs.e(104), Gs.e(146), Gs.e(346), Gs.e(275), Gs.e(347), Gs.e(250), Gs.e(55), Gs.e(188), Gs.e(118), Gs.e(232), Gs.e(147), Gs.e(348), Gs.e(78)]).then((() => Gs(46319))).then((ws => {
        ws.loadAudio(ss), bs = ws;
        for (const ss of Ks) os(ss, ws);
        return ws
      })).catch((ss => {
        throw ns = null, ss
      })), ns
    }
    async function xs(ss, ws) {
      try {
        const Gs = await Ps(ss);
        await Gs.loadClientGame(ws)
      } catch (Gs) {
        throw new us(Gs)
      }
    }

    function qs(ss, ws) {
      cs = {
        running: ss,
        shell: ws
      }
    }

    function ks() {
      return Es
    }
    async function Qs(ss) {
      const ws = cs;
      if ((null === ws || void 0 === ws ? void 0 : ws.running) !== ss) throw new Error("the core's session has ended");
      const Gs = await Ps(ws.shell.audio).catch((ss => {
        throw new us(ss)
      }));
      if (null !== Es) return Es;
      if (cs !== ws || ss.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Es = Gs.startGameHost(ss, ws.shell), null === Es) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Es
    }

    function Ms() {
      null !== Es && (null !== bs ? bs.endGameHost(Es) : Es.closeGame()), Es = null, cs = null
    }
  },
  39798: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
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
  39813: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us,
      f: () => Es,
      j: () => ns,
      l: () => cs
    });
    const us = 1e4;

    function ns(ss) {
      return ss instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ss.message)
    }

    function cs(ss) {
      return ss instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ss.message)
    }
    class Es {
      constructor(ss) {
        var ws, Gs;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ss => {
          var ws;
          ss.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (ws = this.wake) || void 0 === ws || ws.call(this)
        }, this.onRestored = () => {
          var ss;
          this.restoredSeen = !0, null === (ss = this.wake) || void 0 === ss || ss.call(this)
        };
        const us = ss;
        this.target = "function" === typeof(null === us || void 0 === us ? void 0 : us.addEventListener) && "function" === typeof us.removeEventListener ? us : null, null === (ws = this.target) || void 0 === ws || ws.addEventListener("webglcontextlost", this.onLost), null === (Gs = this.target) || void 0 === Gs || Gs.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const ss = Date.now();
        return new Promise((ws => {
          let Gs = null;
          const ns = ss => {
              this.wake = null, null !== Gs && clearTimeout(Gs), ws(ss)
            },
            cs = () => {
              if (this.restoredSeen) return void ns("restored");
              null !== Gs && clearTimeout(Gs);
              const ws = Date.now() - ss,
                Es = this.lossSeen ? us : 1e3;
              ws >= Es ? ns(this.lossSeen ? "not_restored" : "no_loss_event") : Gs = setTimeout(cs, Es - ws)
            };
          this.wake = cs, cs()
        }))
      }
      stop() {
        var ss, ws;
        this.wake = null, null === (ss = this.target) || void 0 === ss || ss.removeEventListener("webglcontextlost", this.onLost), null === (ws = this.target) || void 0 === ws || ws.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  39827: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      e: () => bs,
      h: () => os,
      l: () => Us,
      o: () => xs,
      r: () => Ps
    });
    var us = Gs(890),
      ns = Gs(100);
    const cs = 1,
      Es = 2,
      Ks = 3,
      bs = 4,
      os = 8,
      Zs = 16,
      Us = 32;

    function Ps(ss, ws) {
      return 0 === ws ? ss : (null !== ss && void 0 !== ss ? ss : 0) | ws
    }

    function xs(ss) {
      var ws;
      const Gs = (0, ns.pageOperatingSystem)();
      return null !== (ws = function(ss, ws, Gs, us) {
        if ("android" === ws && !Gs) return "flush" === us ? "webgl" === ss ? cs : void 0 : "pause_compiles" !== us || "webgl" !== ss && "webgpu" !== ss ? void 0 : Es
      }(ss, Gs, (0, ns.isMobileApp)(), us.b.android_held_frames_v1)) && void 0 !== ws ? ws : function(ss, ws, Gs) {
        return "windows" !== ws || "webgl" !== ss && "webgpu" !== ss || "capped" !== Gs ? void 0 : Ks
      }(ss, Gs, us.b.cpu_warm_links_v1)
    }
  },
  39965: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => Us,
      C: () => Ks,
      e: () => os,
      h: () => cs,
      l: () => Es,
      o: () => ns,
      s: () => xs,
      u: () => Zs,
      w: () => bs,
      y: () => Ps
    });
    var us = Gs(2175);
    const ns = new Uint8Array([12]),
      cs = 2e3,
      Es = 257;

    function Ks(ss) {
      const ws = new Uint8Array(4);
      return new DataView(ws.buffer).setUint32(0, ss, !0), ws
    }
    class bs extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class os extends Error {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ss), this.stage = ws, this.code = Gs, this.serverText = us, this.socketOpened = ns, this.name = "JoinError"
      }
    }
    class Zs extends Error {
      constructor(ss) {
        super(ss), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Us extends Error {
      constructor(ss) {
        super((0, us.g)(ss), {
          cause: ss
        }), this.name = "TrafficCheckError"
      }
    }
    class Ps extends Error {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ss, {
          cause: Gs
        }), this.networkLost = ws, this.httpStatus = us, this.name = "SeatRequestError"
      }
    }
    class xs extends Error {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.code = ws, this.serverText = Gs, this.name = "MatchmakeError"
      }
    }
  },
  39972: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => xs,
      i: () => Ps,
      k: () => qs
    });
    var us = Gs(4428),
      ns = Gs(3092),
      cs = Gs(39975),
      Es = Gs(8727),
      Ks = Gs(39982),
      bs = Gs(39965),
      os = Gs(39991);
    const Zs = "seat reservation expired.",
      Us = "early_leave";

    function Ps(ss) {
      if (ss instanceof Es.f) return "expected";
      if (ss instanceof bs.y) return ss.networkLost ? "expected" : "unrecognised";
      if (ss instanceof bs.e) {
        if ("closed" === ss.stage && (0 === ss.code || (0, ns.g)(ss.code))) return "expected";
        if ("roomError" === ss.stage && (ss.serverText === Zs || ss.serverText === Us)) return "expected"
      }
      return ss instanceof bs.e || ss instanceof bs.s ? null === (0, Ks.d)(ss.code).name ? "unrecognised" : "known" : (0, us.g)(ss) ? "expected" : ss instanceof bs.B || ss instanceof os.c ? "known" : "unrecognised"
    }

    function xs(ss) {
      return ss instanceof Es.f ? "timedOut" : "expected" !== Ps(ss) || (0, us.g)(ss) || ss instanceof bs.e && 1001 === ss.code ? void 0 : "failed"
    }

    function qs(ss) {
      return ss instanceof bs.e && "attach" !== ss.stage ? (0, cs.c)(ss, "closed" !== ss.stage || ss.socketOpened ? "socket" : "socket_unopened") : ss instanceof bs.y ? {
        at: "seat_lost",
        code: ss.httpStatus
      } : ss instanceof bs.s || ss instanceof Es.f ? (0, cs.c)(ss, ss instanceof Es.f ? ss.leg : "seat") : void 0
    }
  },
  4e4: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      d: () => Ps,
      g: () => Us
    });
    var us = Gs(41);
    const ns = "wasmJoinWarm",
      cs = 8,
      Es = 64;

    function Ks(ss) {
      return "number" === typeof ss && Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }

    function bs(ss) {
      if ("object" !== typeof ss || null === ss) return !1;
      const {
        game: ws,
        codes: Gs
      } = ss;
      return "string" === typeof ws && "" !== ws && Array.isArray(Gs) && Gs.every(Ks)
    }

    function os(ss) {
      const ws = ss.getItem(ns);
      return Array.isArray(ws) ? ws.filter(bs).slice(0, cs) : []
    }

    function Zs(ss) {
      var ws;
      const Gs = os(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.f),
        ns = null === ss ? Gs[0] : Gs.find((ws => ws.game === ss));
      return Uint32Array.from(null !== (ws = null === ns || void 0 === ns ? void 0 : ns.codes.slice(0, Es)) && void 0 !== ws ? ws : [])
    }

    function Us() {
      var ss, ws;
      return null !== (ss = null === (ws = os(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : us.f)[0]) || void 0 === ws ? void 0 : ws.game) && void 0 !== ss ? ss : null
    }

    function Ps(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us.f;
      const bs = Array.from(ws).filter(Ks).slice(0, Es);
      if ("" === ss || 0 === bs.length) return;
      const Zs = os(Gs).filter((ws => ws.game !== ss));
      Gs.setItem(ns, [{
        game: ss,
        codes: bs
      }, ...Zs].slice(0, cs))
    }
  },
  40011: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      f: () => os,
      g: () => xs,
      j: () => Us
    });
    var us = Gs(3021),
      ns = Gs(7073),
      cs = Gs(40019),
      Es = Gs(40022),
      Ks = Gs(39503);
    const bs = 395,
      os = 2147483648,
      Zs = new Uint8Array(0);
    class Us extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Ps extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class xs {
      constructor(ss, ws, Gs) {
        var us, ns, Es, Ks;
        let bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ss, this.build = ws, this.onFailure = Gs, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Uo = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (us = bs.fetchFile) && void 0 !== us ? us : ss => (0, cs.f)(ss), this.onWritten = null !== (ns = bs.onWritten) && void 0 !== ns ? ns : null, this.onTaken = null !== (Es = bs.onTaken) && void 0 !== Es ? Es : null, this.onPackFileFailed = null !== (Ks = bs.onPackFileFailed) && void 0 !== Ks ? Ks : null, this.startupLeft = new Set(ss.startup);
        for (const cs of ss.startup) this.request(cs)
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
        const ws = this.pending.get(ss);
        if (!0 === (null === ws || void 0 === ws ? void 0 : ws.ask)) return;
        const Gs = this.Io(ss, !0);
        Gs.recheck = void 0 !== ws;
        const us = this.drawn.get(ss);
        if (void 0 !== us) return Gs.held = !0, Gs.recheck = !0, void this.fetch(ss, Gs, us);
        this.fetchWanted(ss, Gs)
      }
      async refresh() {
        const ss = ++this.refreshes,
          ws = new Set;
        for (const Es of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ss of Es) 0 === (ss & cs.d) && ws.add(ss);
        const Gs = [...ws];
        let us;
        try {
          us = await Promise.all(Gs.map((ss => this.wanted(ss))))
        } catch {
          return null
        }
        if (ss !== this.refreshes) return null;
        const ns = {
          resent: 0,
          refetched: 0,
          delivered: Gs.filter((ss => this.drawn.has(ss))).length
        };
        return Gs.forEach(((ss, ws) => {
          const {
            url: Gs,
            inPlaceOf: cs
          } = us[ws], Es = this.pending.get(ss);
          if (void 0 !== Es) {
            if (Es.held || void 0 === Es.url) return void(Es.recheck = !0);
            if (Es.url === Gs) return;
            ns.refetched++;
            const ws = this.Io(ss, Es.ask);
            return ws.recheck = Es.recheck, void this.fetch(ss, ws, Gs, cs)
          }
          const Ks = this.written.get(ss);
          void 0 === Ks ? this.drawn.get(ss) !== (null !== Gs && void 0 !== Gs ? Gs : void 0) && (ns.resent++, this.fetch(ss, this.Io(ss, !1), Gs, cs)) : Ks.url !== (null !== Gs && void 0 !== Gs ? Gs : "") && (Ks.attempt.recheck = !0)
        })), ns
      }
      taken(ss, ws) {
        const Gs = new Set,
          us = new Set;
        for (const ns of Array.from(ws)) 0 === (ns & os) ? Gs.add(ns) : us.add((ns & ~os) >>> 0);
        for (const [ns, cs] of this.written) cs.seq > ss || (this.written.delete(ns), Gs.has(cs.seq) ? this.refusedFile(ns, cs) : this.takenFile(ns, cs, !cs.empty && !us.has(cs.seq)))
      }
      takenFile(ss, ws, Gs) {
        const {
          attempt: us
        } = ws;
        if (Gs) {
          var ns;
          this.drawn.set(ss, ws.url), this.undrawn.delete(ss), void 0 !== us.inPlaceOf ? this.refusedPack.set(ss, us.inPlaceOf) : us.held || this.refusedPack.delete(ss), null === (ns = this.onTaken) || void 0 === ns || ns.call(this, ss, !0);
          const Gs = this.pending.get(ss);
          if (!0 === (null === Gs || void 0 === Gs ? void 0 : Gs.held) && Gs.url !== ws.url) {
            const Gs = this.Io(ss, !0);
            Gs.held = !0, Gs.recheck = !0, this.fetch(ss, Gs, ws.url)
          }
        } else {
          var cs;
          this.drawn.has(ss) || this.undrawn.add(ss), null === (cs = this.onTaken) || void 0 === cs || cs.call(this, ss, !1)
        }
        us.recheck && this.resendIfChanged(ss)
      }
      refusedFile(ss, ws) {
        var Gs, us;
        if (null === (Gs = this.onTaken) || void 0 === Gs || Gs.call(this, ss, !1), this.refusedPack.set(ss, ws.url), this.pending.has(ss)) return void(null === (us = this.onPackFileFailed) || void 0 === us || us.call(this, ss, qs(ws.url)));
        const ns = this.Io(ss, ws.attempt.ask);
        ns.recheck = ws.attempt.recheck, this.afterRefusal(ss, ns, ws.url)
      }
      async afterRefusal(ss, ws, Gs) {
        var us;
        let ns;
        try {
          ns = await this.wanted(ss)
        } catch (cs) {
          return void(this.pending.get(ss) === ws && this.giveUp(ss, ws, Gs, cs))
        }
        this.pending.get(ss) === ws && (ns.inPlaceOf !== Gs ? ws.ask || (null !== (us = ns.url) && void 0 !== us ? us : void 0) !== this.drawn.get(ss) ? this.fetch(ss, ws, ns.url, ns.inPlaceOf) : this.pending.delete(ss) : this.fallBack(ss, ws, Gs, qs(Gs)))
      }
      Io(ss, ws) {
        const Gs = {
          url: void 0,
          ask: ws,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ss, Gs);
        for (let us = this.ready.length - 1; us >= 0; us--) this.ready[us].file === ss && this.ready.splice(us, 1);
        return Gs
      }
      async wanted(ss) {
        const ws = await this.files.url(ss);
        return null !== ws && this.refusedPack.get(ss) === ws ? {
          url: await this.files.shippedUrl(ss),
          inPlaceOf: ws
        } : {
          url: ws,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ss, ws) {
        const Gs = this.files.url(ss);
        Gs instanceof Promise ? Gs.then((Gs => {
          this.fetchFound(ss, ws, Gs)
        }), (Gs => {
          this.pending.get(ss) === ws && this.giveUp(ss, ws, "", Gs)
        })) : this.fetchFound(ss, ws, Gs)
      }
      fetchFound(ss, ws, Gs) {
        null !== Gs && this.refusedPack.get(ss) === Gs ? Promise.resolve(this.files.shippedUrl(ss)).then((us => {
          this.fetch(ss, ws, us, Gs)
        }), (us => {
          this.pending.get(ss) === ws && this.giveUp(ss, ws, Gs, us)
        })) : this.fetch(ss, ws, Gs)
      }
      fetch(ss, ws, Gs, us) {
        this.pending.get(ss) === ws && (ws.url = Gs, ws.inPlaceOf = us, null !== Gs ? this.load(ss, ws, Gs) : this.buildFile(ss, ws, "", Zs))
      }
      load(ss, ws, Gs) {
        const us = this.Uo.get(ss);
        (null === us || void 0 === us ? void 0 : us.url) !== Gs ? this.fetchFile(Gs).then((us => {
          var ns, cs;
          this.pending.get(ss) === ws && (this.keptTotal += us.byteLength - (null !== (ns = null === (cs = this.Uo.get(ss)) || void 0 === cs ? void 0 : cs.glb.byteLength) && void 0 !== ns ? ns : 0), this.Uo.set(ss, {
            url: Gs,
            glb: us
          }), this.buildFile(ss, ws, Gs, us))
        }), (us => {
          this.pending.get(ss) === ws && this.fallBack(ss, ws, Gs, us)
        })) : this.buildFile(ss, ws, Gs, us.glb)
      }
      buildFile(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Es = us.byteLength > 0 && (0, cs.g)(Gs) ? (ss | cs.b) >>> 0 : ss;
        this.queueRecord(ss, ws, Gs, us, this.build(Es, us), ns)
      }
      queueRecord(ss, ws, Gs, us, cs, Ks) {
        cs.then((cs => {
          if (this.pending.get(ss) !== ws) return;
          if (ns.t + (0, ns.Ge)(cs.byteLength) > ns.Sc) return void this.ringRefused(ss, ws, Gs, new Us(`${ks(Gs)}'s record is ${cs.byteLength-Es.e} bytes, past the cmd ring's ${ns.Sc}`), Ks);
          const bs = {
            file: ss,
            url: Gs,
            payload: cs,
            glb: us,
            attempt: ws
          };
          Ks ? this.ready.unshift(bs) : this.ready.push(bs)
        }))
      }
      async fallBack(ss, ws, Gs, us) {
        var ns;
        let cs = null,
          Es = us;
        try {
          cs = await this.files.shippedUrl(ss)
        } catch (Ks) {
          Es = Ks
        }
        this.pending.get(ss) === ws && (null !== cs && cs !== Gs ? (null === (ns = this.onPackFileFailed) || void 0 === ns || ns.call(this, ss, us), ws.ask || this.drawn.get(ss) !== cs ? (ws.url = cs, ws.inPlaceOf = Gs, this.load(ss, ws, cs)) : this.pending.delete(ss)) : this.giveUp(ss, ws, Gs, Es))
      }
      ringRefused(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, cs.g)(Gs) ? this.fallBack(ss, ws, Gs, us): this.giveUp(ss, ws, Gs, us, ns)
      }
      giveUp(ss, ws, Gs, ns) {
        let cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ss,
          url: ks(Gs),
          error: ns,
          startup: this.startupLeft.has(ss)
        }), ws.ask || !this.drawn.has(ss) ? (0, us.O)(ns) ? this.queueRecord(ss, ws, Gs, Zs, Promise.resolve((0, Es.k)(ss, (0, Ks.k)(ns))), cs) : this.buildFile(ss, ws, Gs, Zs, cs) : this.pending.delete(ss)
      }
      async resendIfChanged(ss) {
        var ws;
        if (0 !== (ss & cs.d)) return;
        let Gs;
        try {
          Gs = await this.wanted(ss)
        } catch {
          return
        }(null !== (ws = Gs.url) && void 0 !== ws ? ws : void 0) === this.drawn.get(ss) || this.pending.has(ss) || this.written.has(ss) || this.fetch(ss, this.Io(ss, !1), Gs.url, Gs.inPlaceOf)
      }
      drain(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ss) return;
        let Gs = 0,
          us = 0;
        for (; us < this.ready.length && Gs < 262144;) {
          const Ks = this.ready[us];
          if (this.written.has(Ks.file)) {
            us++;
            continue
          }
          const Zs = this.nextSeq;
          new DataView(Ks.payload.buffer, Ks.payload.byteOffset, Ks.payload.byteLength).setUint32(Es.h, Zs, !0);
          const Ps = Ks.attempt.held && Ks.glb.byteLength > 0 && this.drawn.get(Ks.file) === Ks.url;
          if (ss(bs, Ps ? 1 : 0, Ks.payload)) {
            if (this.nextSeq = Zs >= os - 1 ? 1 : Zs + 1, this.ready.splice(us, 1), Gs += Ks.payload.byteLength, this.pending.delete(Ks.file), this.startupLeft.delete(Ks.file), this.written.set(Ks.file, {
                seq: Zs,
                url: Ks.url,
                empty: 0 === Ks.glb.byteLength,
                attempt: Ks.attempt
              }), Ks.glb.byteLength > 0) try {
              var ns;
              null === (ns = this.onWritten) || void 0 === ns || ns.call(this, Ks.file, Ks.glb)
            } catch (cs) {
              console.warn("ModelFeed: reading the file's images failed", cs)
            }
          } else {
            if (null === ws || 0 === Ks.glb.byteLength || ws(Ks.payload.byteLength)) return;
            this.ready.splice(us, 1);
            const ss = new Us(`${ks(Ks.url)}'s record is ${Ks.payload.byteLength-Es.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Ks.file, Ks.attempt, Ks.url, ss, !0)
          }
        }
      }
    }

    function qs(ss) {
      return new Ps(`presentation refused ${ks(ss)}`)
    }

    function ks(ss) {
      return ss.startsWith("data:") ? `${ss.slice(0,Math.min(Math.max(ss.indexOf(","),5),64))},...` : ss
    }
  },
  40019: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      d: () => cs,
      f: () => Zs,
      g: () => Ks,
      h: () => os,
      i: () => bs
    });
    var us = Gs(3021),
      ns = Gs(5548);
    const cs = 2147483648,
      Es = 1073741824;

    function Ks(ss) {
      return ss.startsWith("data:")
    }

    function bs(ss) {
      let {
        onTableFailed: ws,
        packUrl: Gs
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const us = os();
      us.catch((ss => {
        null === ws || void 0 === ws || ws(ss)
      }));
      const ns = async ws => (await us).fileUrl((ws & ~cs) >>> 0, ss);
      return {
        startup: [],
        url: async ss => {
          if (Gs && 0 === (ss & cs)) {
            const ws = await us,
              ns = ws.filePackName(ss),
              cs = null === ns || "lifeform" === ws.fileSource(ss) ? null : Gs(ns);
            if (null !== cs) return cs
          }
          return ns(ss)
        },
        shippedUrl: ns
      }
    }

    function os() {
      return Gs.e(55).then((() => Gs(46322)))
    }
    async function Zs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ss.startsWith("data:") ? (0, ns.c)(ss.slice(ss.indexOf(",") + 1), ws) : (0, us.D)(ss, {
        spare: ws
      })
    }
  },
  40022: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      h: () => os,
      i: () => qs,
      k: () => Ps,
      m: () => Us,
      n: () => xs
    });
    const us = 826427981,
      ns = 1,
      cs = 2,
      Es = 44,
      Ks = 58,
      bs = 8,
      os = 4;

    function Zs(ss, ws, Gs) {
      const ns = (new TextEncoder).encode(Gs),
        cs = bs + 4 * (ws.length + 2),
        Es = new Uint8Array(cs + (ns.byteLength + 3 & -4)),
        Ks = new DataView(Es.buffer);
      return Ks.setUint32(0, ss, !0), Ks.setUint32(bs, us, !0), ws.forEach(((ss, ws) => {
        Ks.setUint32(bs + 4 * (ws + 1), ss, !0)
      })), Ks.setUint32(cs - 4, ns.byteLength, !0), Es.set(ns, cs), Es
    }

    function Us(ss, ws) {
      return Zs(ss, [cs], ws)
    }

    function Ps(ss, ws) {
      return Zs(ss, [ns, Ks], ws)
    }

    function xs(ss, ws) {
      return Zs(ss, [ns, Es], ws)
    }

    function qs(ss) {
      const ws = bs;
      if (ss.byteLength < ws + 12) return !1;
      const Gs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
      return Gs.getUint32(ws, !0) === us && Gs.getUint32(ws + 4, !0) === ns && Gs.getUint32(ws + 8, !0) === Es
    }
  },
  39804: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => Zs,
      m: () => Es,
      o: () => bs
    });
    var us = Gs(39503);
    class ns extends Error {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ss}: the module trapped${Gs?" in an earlier call":""}: ${String(ws)}`, {
          cause: ws
        }), this.site = ss, this.trap = ws, this.earlier = Gs, this.name = "ModuleTrapError", ws instanceof Error && void 0 !== ws.stack && (this.stack = `${this.name}: ${this.message}\n${ws.stack}`)
      }
    }
    const cs = new WeakMap;

    function Es(ss) {
      return cs.has(ss)
    }

    function Ks(ss, ws) {
      cs.has(ss) || cs.set(ss, ws)
    }

    function bs(ss, ws) {
      return !!(0, us.h)(ws) && (Ks(ss, ws), !0)
    }
    const os = [
      ["error", ss => ss.error],
      ["unhandledrejection", ss => ss.reason]
    ];

    function Zs(ss, ws, Gs) {
      let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return cs.has(ss) ? Promise.reject(new ns(ws, cs.get(ss), !0)) : new Promise(((cs, bs) => {
        const Zs = Gs => {
            Ks(ss, Gs), xs(), bs(new ns(ws, Gs))
          },
          Us = ss => {
            ss instanceof WebAssembly.RuntimeError ? Zs(ss) : (xs(), bs(ss))
          },
          Ps = os.map((ss => {
            let [ws, Gs] = ss;
            return [ws, ss => {
              const ws = Gs(ss);
              (0, us.h)(ws) && Zs(ws)
            }]
          })),
          xs = () => {
            for (const [ss, ws] of Ps) null === Es || void 0 === Es || Es.removeEventListener(ss, ws)
          };
        for (const [ss, ws] of Ps) null === Es || void 0 === Es || Es.addEventListener(ss, ws);
        let qs;
        try {
          qs = Gs()
        } catch (ks) {
          return void Us(ks)
        }
        qs.then((ss => {
          xs(), cs(ss)
        }), Us)
      }))
    }
  },
  39781: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ls,
      c: () => Rs,
      f: () => Gw,
      h: () => is,
      l: () => ts,
      p: () => Vs,
      r: () => hs,
      t: () => Ys,
      v: () => fs,
      y: () => jw,
      B: () => Kw,
      D: () => ds,
      F: () => ps,
      H: () => Xs,
      I: () => bw,
      K: () => As,
      L: () => uw,
      N: () => sw,
      R: () => Ns,
      V: () => ow
    });
    var us = Gs(129),
      ns = Gs(22),
      cs = Gs(5909),
      Es = Gs(761),
      Ks = Gs(1068),
      bs = Gs(952),
      os = Gs(41),
      Zs = Gs(1025),
      Us = Gs(943),
      Ps = Gs(39790),
      xs = Gs(39818),
      qs = Gs(39848),
      ks = Gs(39827),
      Qs = Gs(890),
      Ms = Gs(100),
      ls = Gs(39876);
    const Cs = 1,
      ms = new Set(["intel_gen7_8", "intel_gen9"]),
      gs = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      rs = ms;

    function Ds(ss) {
      return function(ss, ws, Gs, us) {
        if ("webgl" !== ss || "windows" !== ws) return;
        const ns = us();
        return null !== ns && (ms.has(ns) || gs.has(ns) && "capped" === Gs) ? Cs : void 0
      }(ss.backend, (0, Ms.pageOperatingSystem)(), Qs.b.khr_warm_links_v1, (() => (0, ls.e)(ss)))
    }

    function ys(ss) {
      return function(ss, ws, Gs) {
        if ("android" === ws) return !1;
        if ("webgl" !== ss || "windows" !== ws) return;
        const us = Gs();
        return (null === us || !rs.has(us)) && void 0
      }(ss.backend, (0, Ms.pageOperatingSystem)(), (() => (0, ls.e)(ss)))
    }
    var Fs = Gs(39882),
      zs = (Gs(39922), Gs(40047)),
      Os = Gs(39902),
      Is = Gs(39832);
    const es = "wasmJoinBuild";
    let Bs = null,
      Hs = null,
      Ts = null;

    function hs(ss) {
      Ts = ss
    }
    let Ss = !1;

    function ts() {
      Ss = !0
    }

    function Rs() {
      return Ss
    }
    let Ws = !1;

    function Vs() {
      Ws = !0
    }

    function Ls() {
      return Ws
    }

    function ps() {
      return Ts
    }
    let vs = null;

    function Ys(ss) {
      vs = ss, (0, bs.b)(ss), Zs.d.noteOpened()
    }
    const as = "wasmClientRenderLost";

    function fs() {
      os.h.setItem(as, !0)
    }

    function Ns() {
      return !0 === os.h.getItem(as)
    }

    function Xs() {
      return vs
    }

    function As() {
      if (null === Bs) {
        os.f.removeItem("wasmLastPick"), os.f.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, bs.k)(), Bs = (0, Us.o)().then((() => (0, Ps.G)(Fs.f))).then((ss => (Zs.d.notePick(ss), null === ss || (0, Ps.q)(ss) || (Hs = zs.e[ss.backend], ns.e.followGameGpu("webgpu" === ss.backend ? ss.adapter : null), "webgpu" === ss.backend && (0, Os.i)()), ss)))
      }
      return Bs
    }

    function ds() {
      return Hs
    }

    function is(ss) {
      return ss ? ss.load() : Promise.resolve().then((function() {
        var ss = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ss.code = "MODULE_NOT_FOUND", ss
      })).then((ss => ss.bloxdWasmClient))
    }

    function sw(ss) {
      os.f.setItem(es, ss)
    }

    function ww(ss, ws) {
      const Gs = os.f.getItem(es);
      return null === Gs ? function(ss) {
        if (void 0 !== (0, us.b)(ss, "webgpu") && (0, Ps.E)()) return "webgpu";
        return !1 === (0, Es.s)() ? "webgl1" : "webgl"
      }(ss) : "none" === Gs ? null : "string" === typeof Gs && void 0 !== (0, us.b)(ss, Gs) ? Gs : (ws && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Gs)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Gw() {
      if (null === Fs.f) return is(null);
      const ss = ww(Fs.f, !0);
      return null === ss ? null : Fs.f[ss]()
    }

    function uw() {
      null === Bs && null !== Fs.f && "webgl" === ww(Fs.f, !1) && (0, Is.b)()
    }
    let nw = null,
      Ew = null,
      Jw = null;

    function Kw() {
      return nw ??= As().then((async ss => {
        const ws = null !== ss && !(0, Ps.q)(ss),
          Gs = ws ? Ds(ss) : void 0,
          us = {
            indirectHangs: ws && await (0, Ps.U)(ss, window.location.search),
            storagePullBreaks: ws && (0, Ps.eb)(ss, window.location.search),
            splitPassBreaks: ws && (0, Ps.bb)(ss, window.location.search),
            earlySky: ws && (0, Ps.R)(ss, window.location.search),
            instancedTerrain: ws ? (0, Ps.V)(ss, window.location.search) : null,
            cellLight: ws && await (0, cs.h)("cellLight"),
            framesAhead: (0, Ps.j)(window.location.search, ws ? ss : null),
            webGpuRestores: !ws || (0, Ps.hb)(ss, (0, qs.b)()),
            bufferCopiesCrash: ws && (0, Ps.O)(ss, window.location.search),
            firstVertex: ws ? (0, xs.i)(ss.backend, window.location.search) : void 0,
            khrWarmLinks: Gs,
            khrWarmGate: (ns = Gs, function(ss, ws) {
              return (void 0 === ss || "gate_off" !== ws) && void 0
            }(ns, Qs.b.khr_warm_gate_v1)),
            underwaterTwins: ws ? ys(ss) : void 0,
            heldFrames: ws ? (0, ks.r)((0, ks.o)(ss.backend), (0, Ps.ab)(ss, window.location.search) | (0, Ps.fb)(ss, window.location.search)) : void 0,
            lifeformFold: ws ? (0, Ps.Y)(ss, window.location.search) : null,
            iosWebKit15: ws ? (0, Ks.c)() : void 0
          };
        var ns;
        return Ew = us.indirectHangs, Jw = !us.webGpuRestores, us
      })), nw
    }

    function jw() {
      return Ew
    }

    function bw() {
      return Jw
    }
    async function ow() {
      const ss = null === Bs ? null : await Bs;
      return null !== ss && (0, Ps.q)(ss) && (Bs = null, nw = null, Ew = null, Jw = null), As()
    }
  },
  39818: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      i: () => cs
    });
    var us = Gs(884);
    const ns = "provokingVertex";

    function cs(ss, ws) {
      if ("webgl" !== ss) return;
      const Gs = new URLSearchParams(ws).get(ns);
      return "first" === Gs || "last" !== Gs && null
    }
    const Es = new WeakSet;

    function Ks(ss, ws) {
      var Gs, ns;
      let cs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Gs = null === (ns = globalThis.navigator) || void 0 === ns ? void 0 : ns.userAgent) && void 0 !== Gs ? Gs : "";
      try {
        !1 === ws || Es.has(ss) || (Es.add(ss), ss.addEventListener("webglcontextrestored", (() => {
          Ks(ss, ws, cs)
        })));
        const Gs = ss.getContext("webgl2");
        if (null === Gs || Gs.isContextLost()) return !1;
        if (!(null !== ws && void 0 !== ws ? ws : function(ss, ws) {
            var Gs, ns;
            const cs = ss.getExtension("WEBGL_debug_renderer_info");
            if (null === cs) return !1;
            return function(ss, ws, Gs) {
              return Gs.includes("Windows") && "adreno_6" === (0, us.l)(ss, ws)
            }(String(null !== (Gs = ss.getParameter(cs.UNMASKED_VENDOR_WEBGL)) && void 0 !== Gs ? Gs : ""), String(null !== (ns = ss.getParameter(cs.UNMASKED_RENDERER_WEBGL)) && void 0 !== ns ? ns : ""), ws)
          }(Gs, cs))) return !1;
        const ns = Gs.getExtension("WEBGL_provoking_vertex");
        return null !== ns && (ns.provokingVertexWEBGL(ns.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (bs) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", bs), !1
      }
    }
  },
  39839: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      g: () => Ks,
      k: () => Zs,
      m: () => Es
    });
    var us = Gs(961),
      ns = Gs(974);
    let cs;

    function Es(ss) {
      var ws;
      const Gs = cs;
      return cs = void 0, null !== (ws = bs(ss)) && void 0 !== ws ? ws : Gs
    }

    function Ks(ss) {
      try {
        const ws = bs(ss);
        void 0 !== ws && (cs = ws, (0, ns.f)((0, us.l)(ws.reason, ws.message)))
      } catch (ws) {
        console.warn("Couldn't keep the WebGPU loss's cause", ws)
      }
    }

    function bs(ss) {
      var ws;
      const Gs = null === ss || void 0 === ss || null === (ws = ss.IJs) || void 0 === ws ? void 0 : ws.call(ss),
        us = null === ss || void 0 === ss ? void 0 : ss.OJs();
      if (void 0 === us) return;
      const ns = new Error(us);
      return void 0 !== Gs && (ns.reason = Gs), ns
    }

    function os(ss) {
      return ss instanceof Error ? ss : void 0
    }

    function Zs(ss, ws) {
      return "lost" !== ss && "frames_refused" !== ss ? {} : (0, us.l)("frames_refused" === ss ? ss : null === ws || void 0 === ws ? void 0 : ws.reason, null === ws || void 0 === ws ? void 0 : ws.message)
    }
  },
  39894: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ss,
      g: () => Bs,
      h: () => es,
      i: () => Is,
      k: () => zs,
      o: () => ms,
      r: () => Cs,
      t: () => hs,
      u: () => Vs,
      w: () => Ws,
      z: () => Ls
    });
    var us = Gs(7080),
      ns = Gs(39902),
      cs = Gs(37110);
    const Es = 1,
      Ks = 18,
      bs = 19,
      os = 20,
      Zs = 21,
      Us = 22,
      Ps = 23,
      xs = 24,
      qs = {
        [Es]: "link",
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
        17: "draw range past end",
        [Ks]: "retry linked",
        [bs]: "fallback linked",
        [os]: "fallback failed",
        [Zs]: "link stalled",
        [Us]: "link left pending",
        [Ps]: "moved to general",
        [xs]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function ks(ss, ws, Gs) {
      return ss === Ks ? "program retry" : ss === Es ? "program link" : ss === Zs ? "program link stall" : ss === Us ? "program link pending" : ss === bs || ss === os || ss === Ps || ss === xs ? `program ${ws} ${Gs}` : "program"
    }
    const Qs = 6,
      Ms = 7,
      ls = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Qs]: "meshes pack retry recovered",
        [Ms]: "meshes pack retry failed"
      };

    function Cs(ss, ws) {
      return ss !== us.o.RenderInternal ? null : ws === Qs ? "recovered" : ws === Ms ? "failed" : null
    }

    function ms(ss) {
      return "recovered" === ss ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const gs = {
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
      rs = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Ds = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      ys = {
        11: "none read after view",
        12: "some read after view"
      },
      Fs = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...ys,
        ...Ds,
        14: "underwater twins tripped"
      };

    function zs(ss, ws) {
      return ss === us.o.RenderSerialLinks && void 0 !== Ds[ws]
    }
    const Os = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Is(ss, ws) {
      return ss === us.o.RenderSerialLinks && void 0 !== ys[ws]
    }

    function es(ss, ws) {
      return ss === us.o.RenderInternal && (ws >>> 8 & 255) === Us
    }

    function Bs(ss, ws) {
      return ss === us.o.RenderSerialLinks && void 0 !== Os[15 & ws]
    }
    const Hs = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Ts(ss, ws) {
      var Gs;
      return null !== (Gs = ss[ws]) && void 0 !== Gs ? Gs : (0, cs.c)(ws)
    }

    function hs() {
      return (0, cs.c)((0, ns.e)())
    }

    function Ss(ss, ws) {
      switch (ss) {
        case us.o.RenderSceneRowNotDrawn:
          return {
            words: ` ${Ts(gs,ws)}`, instance: String(ws), group: String(ss)
          };
        case us.o.RenderChunkMeshNotDrawn: {
          const Gs = 0 === (128 & ws) ? "" : " shortage",
            us = ws >>> 8;
          return {
            words: ` ${Ts(rs,127&ws)}${Gs}${0===us?"":` kind ${(0,cs.c)(us)}`}`,
            instance: String(ws),
            group: String(ss)
          }
        }
        case us.o.RenderInternal: {
          const Gs = Ts(ls, 255 & ws),
            us = ws >>> 8 & 255;
          if (0 === us) {
            const us = Cs(ss, ws);
            return null !== us ? {
              words: ` ${Gs}`,
              instance: String(ws),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: us
              }
            } : {
              words: ` ${Gs}`,
              instance: String(ws),
              group: String(ss)
            }
          }
          const ns = Ts(qs, us),
            Es = ws >>> 16;
          return {
            words: ` ${Gs} ${ns} program ${(0,cs.c)(Es)}`,
            instance: `${Gs} ${ns} ${Es}`,
            group: ks(us, ns, Gs),
            gpuDetails: {
              programFailure: ns,
              program: String(Es)
            }
          }
        }
        case us.o.RenderSerialLinks: {
          if (Bs(ss, ws)) {
            const ss = function(ss) {
              const ws = (ws, Gs) => (0, cs.c)(ss >>> ws & (1 << Gs) - 1),
                Gs = ss >>> 30 & 1 ? " restored" : "";
              return `link census ${Os[15&ss]} linked ${ws(22,8)} failed ${ws(4,6)} retried ${ws(10,6)} fallback ${ws(16,6)}${Gs}`
            }(ws);
            return {
              words: ` ${ss}`,
              instance: String(15 & ws),
              group: "link census",
              gpuDetails: {
                linkCensus: ss
              }
            }
          }
          const Gs = Ts(Fs, ws);
          return {
            words: ` ${Gs}`,
            instance: String(ws),
            group: String(ss),
            gpuDetails: {
              serialLinks: Gs
            }
          }
        }
        case us.o.RenderGlErrorAfterRestore: {
          const Gs = Ts(Hs, 65535 & ws),
            us = ws >>> 16,
            ns = 65535 !== us;
          return {
            words: ` ${Gs}${ns?` program ${(0,cs.c)(us)}`:""}`,
            instance: String(ws),
            group: String(ss),
            gpuDetails: ns ? {
              glError: Gs,
              program: String(us)
            } : {
              glError: Gs
            }
          }
        }
        default:
          return null
      }
    }
    const ts = 2,
      Rs = new Map;

    function Ws(ss) {
      let {
        group: ws,
        instance: Gs
      } = ss, us = Rs.get(ws);
      return void 0 === us && (us = [], Rs.set(ws, us)), !us.includes(Gs) && (us.length >= ts || (us.push(Gs), !1))
    }

    function Vs() {
      return Rs.size > 0
    }

    function Ls() {
      Rs.clear()
    }
  },
  39882: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      f: () => cs
    });
    var us = Gs(39889);
    const ns = new WeakSet;
    const cs = {
        webgpu: async () => (function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ss || ns.has(ss.prototype)) return;
          ns.add(ss.prototype);
          const ws = ss.prototype.requestDevice;
          ss.prototype.requestDevice = function(ss) {
            var Gs;
            const ns = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.requiredLimits) && void 0 !== Gs ? Gs : {},
              cs = Object.keys(ns).filter((ss => !(ss in this.limits)));
            if (0 === cs.length) return ws.call(this, ss);
            const Es = Object.fromEntries(Object.entries(ns).filter((ss => {
              let [ws] = ss;
              return ws in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${cs.join(", ")}`), (0, us.reportDroppedRequiredLimits)(cs), ws.call(this, {
              ...ss,
              requiredLimits: Es
            })
          }
        }(), (await Gs.e(8).then((() => Gs(46274)))).bloxdWasmWebgpu),
        webgl: async () => (await Gs.e(6).then((() => Gs(46290)))).bloxdWasmWebgl,
        webgl1: async () => (await Gs.e(7).then((() => Gs(46299)))).bloxdWasmWebgl1
      },
      Es = async () => (await Gs.e(5).then((() => Gs(46308)))).compileAnimationPackInWasm
  },
  39876: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os
    });
    var us = Gs(884),
      ns = Gs(100),
      cs = Gs(761);
    const Es = new Set(["android", "ios"]);
    let Ks = null;

    function bs() {
      return Ks ??= function() {
        let ss = null;
        try {
          var ws, Gs, ns;
          const Es = document.createElement("canvas"),
            Ks = {
              powerPreference: cs.d
            };
          if (ss = null !== (ws = Es.getContext("webgl2", Ks)) && void 0 !== ws ? ws : Es.getContext("webgl", Ks), !ss) return null;
          const bs = ss.getExtension("WEBGL_debug_renderer_info");
          if (!bs) return "unknown";
          const os = String(null !== (Gs = ss.getParameter(bs.UNMASKED_RENDERER_WEBGL)) && void 0 !== Gs ? Gs : "");
          return "" === os ? "unknown" : (0, us.l)(String(null !== (ns = ss.getParameter(bs.UNMASKED_VENDOR_WEBGL)) && void 0 !== ns ? ns : ""), os)
        } catch {
          return null
        } finally {
          try {
            var Es, Ks;
            null === (Es = ss) || void 0 === Es || null === (Ks = Es.getExtension("WEBGL_lose_context")) || void 0 === Ks || Ks.loseContext()
          } catch {}
        }
      }(), Ks
    }

    function os(ss) {
      const ws = (0, ns.pageOperatingSystem)();
      return null === ws ? null : function(ss, ws, Gs) {
        const ns = "software_adapter" === ss.reason ? null : ss.adapter,
          cs = null === ns || "" === ns.vendor ? null : (0, us.j)(ns.vendor, ns.architecture);
        return null !== cs && "other_intel" !== cs ? cs : Es.has(ws) ? null : Gs()
      }(ss, ws, bs)
    }
  },
  39991: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Qs,
      e: () => gs
    });
    var us = Gs(8900),
      ns = Gs(25),
      cs = Gs(6002),
      Es = Gs(7080),
      Ks = Gs(4e4),
      bs = Gs(8892),
      os = Gs(40006);

    function Zs(ss, ws) {
      const Gs = (0, bs.e)(ws.variants);
      return ss.setShaderPack(Gs.variantFlags, Gs.hooks, Gs.moduleCodes, (0, os.J)(ws.layers), os.n[ws.policy], ws.keepCircleShadows)
    }
    const Us = 0,
      Ps = 1,
      xs = 2,
      qs = 4,
      ks = "shaderPack:failedToCompile";
    class Qs extends Error {
      constructor(ss) {
        super(`the shader pack can't run in this game: ${ss}`), this.messageKey = ss, this.name = "ShaderPackJoinError"
      }
    }
    const Ms = "strict";

    function ls(ss) {
      var ws;
      return null !== (ws = ss.harnessPolicy) && void 0 !== ws ? ws : Ms
    }
    class Cs {
      constructor(ss) {
        this.deps = ss, this.pagePack = void 0, this.loaded = null, this.policy = Ms, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ss.load().catch((ws => (ss.warn("the shader pack could not load: the game draws without it", ws), {
          status: "none"
        }))).then((async ss => (this.loaded = ss, "active" === ss.status && (this.handOverToPreviews(ss.pack, ls(ss)), this.policy = await this.homePolicy(ss), this.handOver()), ss)))
      }
      async join(ss) {
        this.leave();
        const ws = this.game,
          [Gs, ns] = await Promise.all([this.pagePack, this.policyOf(ss)]);
        if (ws !== this.game || "none" === Gs.status) return null;
        const cs = "active" === Gs.status ? Gs.pack.variants : Gs.variants,
          Es = (0, us.o)(cs, ns);
        if (Es && "active" === Gs.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Es) {
          const ss = this.cantRun(Gs, ns);
          if (null !== ss) return ss
        } else if ("blocked" === Gs.status || null === this.deps.core) return null;
        return this.policy = ns, this.handOver(), Es && this.refused ? ks : (this.joined = !0, this.offInThisGame = !Es, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ss = await this.pagePack;
        if ("active" !== ss.status) return;
        const ws = ls(ss);
        ws !== this.policy && (this.policy = ws, this.handOver())
      }
      async replay(ss) {
        const ws = this.join(ss);
        this.replayGame = this.game;
        const Gs = await ws;
        null === Gs ? this.playable() : this.deps.failInGame(Gs, !1)
      }
      cantRun(ss, ws) {
        const {
          core: Gs,
          noWebGpu: us
        } = this.deps;
        if ("blocked" === ss.status) {
          return "shaderPack:failedUnchecked" === ss.messageKey && null === Gs && us.noAdapter ? us.messageKey : ss.messageKey
        }
        return this.refused || this.failedPolicies.has(ws) ? ks : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var ss;
        return this.runsInJoinedGame() && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) ? function(ss, ws) {
          const Gs = ss.filter((ss => (0, us.o)([ss], ws))),
            ns = ss => Gs.some((ws => ws[ss]));
          return {
            sceneDepth: ns("sceneDepth"),
            sunShadow: ns("sunShadow"),
            airShadow: ns("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(ks);
          else {
            null !== this.couldntRun ? this.notify(cs.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ss, ws] of this.fallbackPolicies) ws.has(this.policy) && this.notifyFallback(ss)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ss) {
        for (const {
            code: ws,
            detail: Gs
          }
          of ss) {
          if (ws !== Es.o.RenderShaderPackNotRun) continue;
          const ss = 255 & Gs;
          switch (ss) {
            case Us:
              this.refused = !0, this.failed();
              break;
            case Ps:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case xs:
            case qs: {
              const ws = ss === qs ? "sky" : "model";
              let Gs = this.fallbackPolicies.get(ws);
              Gs || (Gs = new Set, this.fallbackPolicies.set(ws, Gs)), Gs.add(this.policy), this.playing && this.notifyFallback(ws);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(ks) : this.failedWhileJoining = !0)
      }
      fail(ss) {
        const ws = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ss, ws)
      }
      notifyFallback(ss) {
        this.notified.has(ss) || (this.notified.add(ss), this.notify(cs.f[ss].notice))
      }
      notify(ss, ws) {
        const Gs = this.game;
        this.deps.notify(ss, (() => Gs === this.game && this.joined), ws)
      }
      handOver() {
        var ss;
        const {
          core: ws
        } = this.deps;
        null !== ws && "active" === (null === (ss = this.loaded) || void 0 === ss ? void 0 : ss.status) && (Zs(ws, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ss, ws) {
        const {
          previews: Gs
        } = this.deps;
        null !== Gs && Zs(Gs, {
          ...ss,
          policy: ws
        })
      }
      homePolicy(ss) {
        const ws = this.deps.likelyGame();
        return null !== ss.harnessPolicy || null === ws ? Promise.resolve(ls(ss)) : this.policyOf(ws)
      }
      policyOf(ss) {
        return this.deps.policyOf(ss).catch((ss => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ss), Ms)))
      }
    }
    const ms = "wasmShaderPackNotice";

    function gs(ss, ws, us, Es) {
      return Promise.resolve().then((() => Gs(5185))).then((ws => {
        let {
          noteShaderPackPresetRenderer: Gs
        } = ws;
        Gs((() => Promise.resolve(null !== ss)))
      })).catch((ss => {
        Es("the shader pack preset test could not load", ss)
      })), ns.j.subscribe(ms, (ss => {
        let {
          translationKey: ws,
          stillCurrent: Gs,
          reasonKey: us
        } = ss;
        Gs() && ns.j.bo("chat", (0, cs.g)(ws, us))
      })), new Cs({
        load: rs,
        policyOf: Ds,
        likelyGame: Ks.g,
        core: ss,
        previews: ws,
        noWebGpu: us,
        notify: (ss, ws, Gs) => {
          const us = {
            translationKey: ss,
            stillCurrent: ws,
            reasonKey: Gs
          };
          ns.j.bo(ms, us, !0)
        },
        failInGame: (ss, ws) => {
          ws && Gs.e(294).then((() => Gs(43274))).then((ss => {
            let {
              reportShaderPackFailedInGame: ws
            } = ss;
            ws()
          })).catch((ss => {
            Es("the shader pack's failure could not be reported", ss)
          })), ns.j.bo(cs.d, ss)
        },
        warn: Es
      })
    }
    async function rs() {
      const [{
        shaderPackPage: ss,
        harnessShaderPackMode: ws
      }, {
        shaderPackTextures: us
      }] = await Promise.all([Promise.resolve().then((() => Gs(5141))), Promise.resolve().then((() => Gs(5187)))]), ns = await ss.load();
      return "active" !== ns.status ? ns : {
        status: "active",
        pack: {
          variants: ns.pack.variants,
          layers: us().layers,
          keepCircleShadows: ns.pack.keepCircleShadows
        },
        harnessPolicy: ws()
      }
    }
    async function Ds(ss) {
      var ws;
      const [{
        shaderPackPage: us,
        harnessShaderPackMode: ns
      }, {
        getShaderPackPolicy: cs
      }] = await Promise.all([Promise.resolve().then((() => Gs(5141))), Gs.e(122).then((() => Gs(55004)))]);
      return await us.load(), null !== (ws = ns()) && void 0 !== ws ? ws : cs(ss)
    }
  },
  40031: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      f: () => Qs,
      i: () => bs,
      k: () => os,
      m: () => Zs,
      q: () => Ps
    });
    var us = Gs(39644),
      ns = Gs(40037);
    const cs = "atlas:",
      Es = 3e4;
    class Ks extends Error {
      constructor(ss, ws) {
        super(`fetching ${ss} answered HTTP ${ws}`), this.url = ss, this.status = ws, this.name = "TerrainTextureFetchError"
      }
    }

    function bs(ss) {
      if (!ss.startsWith(cs)) return null;
      const ws = Number(ss.slice(cs.length));
      return Number.isInteger(ws) && ws >= 0 ? ws : null
    }
    async function os() {
      const ss = await Gs.e(268).then((() => Gs(37562)));
      return {
        atlasSheets: ss.blockAtlasUrls,
        texture: ws => {
          var Gs, us, cs;
          return null !== (Gs = null !== (us = null !== (cs = ss.animatedBlockTextures[ws]) && void 0 !== cs ? cs : ss.rotatedBlockTextures[ws]) && void 0 !== us ? us : ns.b[ws]) && void 0 !== Gs ? Gs : null
        }
      }
    }
    async function Zs(ss) {
      const ws = new AbortController,
        Gs = setTimeout((() => {
          ws.abort(new DOMException(`${ss} took over ${Es} ms`, "TimeoutError"))
        }), Es);
      let us;
      try {
        const Gs = await fetch(ss, {
          signal: ws.signal
        });
        if (!Gs.ok) throw new Ks(ss, Gs.status);
        us = await Gs.blob()
      } finally {
        clearTimeout(Gs)
      }
      const ns = await createImageBitmap(us, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Ps(ns)
      } finally {
        ns.close()
      }
    }
    const Us = 8192;

    function Ps(ss) {
      const {
        width: ws,
        height: Gs
      } = ss, ns = Math.max(1, Math.min(Gs, Us)), cs = (0, us.i)(ws, ns, {
        willReadFrequently: !0
      });
      if (!cs) throw new Error("no 2D context to read the texture back");
      cs.globalCompositeOperation = "copy";
      const Es = new Uint8Array(ws * Gs * 4);
      for (let us = 0; us < Gs; us += ns) {
        const Ks = Math.min(ns, Gs - us);
        cs.drawImage(ss, 0, us, ws, Ks, 0, 0, ws, Ks), Es.set(cs.getImageData(0, 0, ws, Ks).data, us * ws * 4)
      }
      return {
        width: ws,
        height: Gs,
        pixels: Es
      }
    }
    async function xs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zs;
      const us = [],
        ns = await Promise.all(ss.map((async ss => {
          var ns, Es;
          const Ks = null !== (ns = null === (Es = ws.decoded) || void 0 === Es ? void 0 : Es.call(ws, ss)) && void 0 !== ns ? ns : null,
            os = null === Ks ? function(ss, ws) {
              if (ss.startsWith(cs)) {
                var Gs;
                const us = bs(ss);
                return null === us ? null : null !== (Gs = ws.atlasSheets[us]) && void 0 !== Gs ? Gs : null
              }
              return ws.texture(ss)
            }(ss, ws) : null,
            Zs = null !== Ks && void 0 !== Ks ? Ks : null === os ? null : Gs(os);
          if (null === Zs) return us.push({
            name: ss,
            url: os,
            error: new Error(`no URL for terrain texture ${ss}`)
          }), null;
          try {
            const ws = await Zs;
            if (ws.pixels.byteLength !== ws.width * ws.height * 4) throw new Error(`decoded ${ws.pixels.byteLength} bytes for ${ws.width}x${ws.height} texels`);
            return {
              name: ss,
              texture: ws
            }
          } catch (Us) {
            return us.push({
              name: ss,
              url: os,
              error: Us
            }), null
          }
        }))),
        Es = ns.filter((ss => null !== ss)),
        Ks = new Uint32Array(2 * Es.length);
      Es.forEach(((ss, ws) => {
        let {
          texture: Gs
        } = ss;
        Ks[2 * ws] = Gs.width, Ks[2 * ws + 1] = Gs.height
      }));
      return {
        handOver: {
          names: Es.map((ss => {
            let {
              name: ws
            } = ss;
            return ws
          })),
          textures: Es.map((ss => {
            let {
              texture: ws
            } = ss;
            return ws.pixels
          })),
          sizes: Ks
        },
        failures: us
      }
    }
    const qs = [2e3, 1e4, 3e4, 6e4, 12e4];

    function ks() {}
    class Qs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qs,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ss, this.retryMs = ws, this.keepBelow = Gs, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const us = ++this.started,
          ns = {
            decode: Gs.decode,
            wholeAtlas: Gs.wholeAtlas
          };
        return this.loadAndHandOver(ws, ns, ss, (() => {
          var ss;
          return us < this.landed || !1 === (null === (ss = Gs.wanted) || void 0 === ss ? void 0 : ss.call(Gs))
        }), {
          onTaken: (ss, Gs) => {
            this.landed = us, this.current = {
              mine: us,
              sources: ws,
              load: ns,
              Uo: ss,
              failed: Gs
            }
          }
        })
      }
      restore(ss) {
        var ws;
        const Gs = this.current;
        if (null === Gs) return Promise.resolve(null);
        if ((null === (ws = this.restoring) || void 0 === ws ? void 0 : ws.mine) === Gs.mine) return this.restoring.done;
        const us = {
          mine: Gs.mine,
          done: this.restoreLanded(Gs, ss).finally((() => {
            this.restoring === us && (this.restoring = null)
          }))
        };
        return this.restoring = us, us.done
      }
      async restoreLanded(ss, ws) {
        const Gs = () => this.landed !== ss.mine,
          {
            Uo: us
          } = ss;
        if (null !== us) return this.stopped() ? null : this.core.setTerrainTextures(us.names, us.textures, us.sizes);
        let ns = ws;
        for (let cs = 0;; cs++) {
          const ws = this.retryMs.at(cs),
            us = {
              allOrNothingExcept: void 0 === ws ? void 0 : ss.failed
            },
            Es = await this.loadAndHandOver(ss.sources, ss.load, ns, Gs, us);
          if (!1 !== Es || void 0 === ws || this.stopped()) return Es;
          if (ns = ks, await new Promise((ss => {
              setTimeout(ss, ws)
            })), Gs()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const cs = this.core.terrainTextureNames();
        var Es;
        if (0 === cs.length) return null === (Es = ns.onTaken) || void 0 === Es || Es.call(ns, null, new Set), !0;
        let Ks, os;
        try {
          Ks = await ss(), os = await xs(cs, Ks, ws.decode)
        } catch (Qs) {
          return us() ? null : (Gs({
            name: null,
            url: null,
            error: Qs
          }), !1)
        }
        if (us() || this.stopped()) return null;
        for (const bs of os.failures) Gs(bs);
        const Zs = ns.allOrNothingExcept;
        if (void 0 !== Zs && os.failures.some((ss => {
            let {
              name: ws
            } = ss;
            return null === ws || !Zs.has(ws)
          })) || !0 === ws.wholeAtlas && os.failures.some((ss => {
            let {
              name: ws
            } = ss;
            return null === ws || null !== bs(ws)
          }))) return !1;
        const {
          handOver: Us
        } = os, Ps = function(ss) {
          return ss.textures.reduce(((ss, ws) => ss + ws.byteLength), 0)
        }(Us) < this.keepBelow, qs = this.core.setTerrainTextures(Us.names, Us.textures, Us.sizes, Ps ? void 0 : () => {
          !async function(ss, ws) {
            await ws;
            for (const {
                buffer: us
              }
              of ss) {
              const ss = us;
              var Gs;
              if (!ss.detached) null === (Gs = ss.transfer) || void 0 === Gs || Gs.call(ss, 0)
            }
          }(Us.textures, Ks.heldUntil)
        });
        if (qs) {
          var ks;
          const ss = new Set(os.failures.flatMap((ss => {
            let {
              name: ws
            } = ss;
            return null === ws ? [] : [ws]
          })));
          null === (ks = ns.onTaken) || void 0 === ks || ks.call(ns, Ps ? Us : null, ss)
        }
        return qs
      }
    }
  },
  37236: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      h: () => Ps,
      k: () => Zs
    });
    var us = Gs(884),
      ns = Gs(100),
      cs = Gs(755),
      Es = Gs(980);
    const Ks = new Set(["mali_bifrost"]);

    function bs() {
      return !1
    }

    function os() {
      if (Es.g) return;
      const ss = (0, ns.pageOperatingSystem)();
      if ("android" !== ss && "windows" !== ss) return;
      if ("windows" === ss) {
        if ((0, Es.c)("webgl_default")) return;
        return ss => "qualcomm" === (0, ns.normaliseGpuVendor)((0, cs.c)(ss).vendor)
      }
      const ws = (0, us.r)();
      return null !== ws && Ks.has(ws) ? (0, Es.c)("bifrost_webgl2") ? void 0 : ss => (0, us.n)((0, cs.c)(ss).vendor, ws) : (0, Es.c)("webgl_default") ? void 0 : bs
    }

    function Zs(ss, ws) {
      return "override" === ss ? () => !0 : "setting" === ss ? Us : ws()
    }

    function Us(ss) {
      const {
        vendor: ws,
        architecture: Gs
      } = (0, cs.c)(ss);
      return "powervr_rogue" !== (0, us.j)(ws, Gs) || "powervr_b_d" === (0, us.r)()
    }
    async function Ps(ss) {
      try {
        const ws = Zs(ss ? "setting" : "default", os),
          Gs = navigator.gpu;
        if (void 0 === ws || ws === bs || void 0 === Gs) return !1;
        const us = await (0, cs.k)(Gs, {
          seed: !1,
          compatibility: ws
        });
        return "string" !== typeof us && us.compatibility && !(0, cs.h)(us.adapter)
      } catch (ws) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ws), !1
      }
    }
  },
  39902: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      i: () => os
    });
    var us = Gs(100),
      ns = Gs(6164);
    const cs = "webgpuPipeline";

    function Es(ss) {
      return ss.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Ks = null;

    function bs() {
      if (null === Ks) try {
        ss = (0, us.getBrowserName)(), ws = (0, us.getBrowserVersion)(), Gs = (0, us.getOperatingSystem)(), ns = (0, us.getOperatingSystemVersion)(), Ks = `${ss.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===ws?"unknown":Es(ws)}-${Gs}${void 0===ns?"":`_${Es(ns)}`}`
      } catch (cs) {
        console.warn("The user agent couldn't be read for its browser code", cs), Ks = "unknown"
      }
      var ss, ws, Gs, ns;
      return Ks
    }

    function os() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const ws = `WGPU-${bs()}`,
        us = (ss, us) => {
          const {
            reason: Es,
            message: Ks
          } = us, bs = String(Ks);
          if ((0, ns.r)(Es, bs)) return;
          const os = {
            pipeline: null !== ss && void 0 !== ss ? ss : "",
            reason: String(Es),
            browserMessage: bs
          };
          Promise.resolve().then((() => Gs(39889))).then((ss => {
            let {
              reportCrash: Gs
            } = ss;
            Gs({
              kind: "coreError",
              code: ws,
              site: cs,
              fatal: !1,
              message: `${os.pipeline} ${os.reason}: ${os.browserMessage}`,
              details: os,
              error: us
            })
          })).catch((ss => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ss)
          }))
        },
        Es = ss.createRenderPipelineAsync;
      ss.createRenderPipelineAsync = function(ss) {
        return Es.call(this, ss).catch((ws => {
          throw us(ss.label, ws), ws
        }))
      };
      const Ks = ss.createComputePipelineAsync;
      ss.createComputePipelineAsync = function(ss) {
        return Ks.call(this, ss).catch((ws => {
          throw us(ss.label, ws), ws
        }))
      }
    }
  },
  39832: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      e: () => bs
    });
    var us = Gs(761);
    let ns = !1;

    function cs() {
      let ss = null;
      try {
        return ss = document.createElement("canvas").getContext("webgl2"), null !== ss
      } catch {
        return !1
      } finally {
        try {
          var ws, Gs;
          null === (ws = ss) || void 0 === ws || null === (Gs = ws.getExtension("WEBGL_lose_context")) || void 0 === Gs || Gs.loseContext()
        } catch {}
      }
    }

    function Es() {
      "hidden" === document.visibilityState && (ns = !1, document.removeEventListener("visibilitychange", Es))
    }

    function Ks() {
      ns || "visible" !== document.visibilityState || !(0, us.o)() && !cs() || (ns = !0, document.addEventListener("visibilitychange", Es))
    }

    function bs() {
      return ns || cs()
    }
  },
  8892: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Os,
      g: () => Is,
      j: () => ys,
      m: () => Ds
    });
    var us = Gs(8900);
    const ns = 8,
      cs = 3,
      Es = 1,
      Ks = 2,
      bs = 4,
      os = 8,
      Zs = 16,
      Us = 32,
      Ps = 64,
      xs = 128,
      qs = 256,
      ks = 512,
      Qs = 1024,
      Ms = 2048,
      ls = 16384,
      Cs = 32768,
      ms = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", us.j, us.h];

    function gs(ss) {
      if (!ss) return 0;
      const ws = ms.indexOf(ss);
      if (ws <= 0) throw new Error(`"${ss}" is not a shader pack hook function`);
      return ws
    }

    function rs(ss) {
      if (0 === ss) return null;
      const ws = ms[ss];
      if (void 0 === ws) throw new Error(`${ss} is not a shader pack hook function id`);
      return ws
    }

    function Ds(ss) {
      const ws = us.b.length;
      return {
        strict: ss >= ws,
        program: us.b[ss % ws]
      }
    }

    function ys(ss) {
      return Number(ss.strict) * us.b.length + us.b.indexOf(ss.program)
    }

    function Fs(ss) {
      return "" === ss ? [] : ss.split(" ")
    }

    function zs(ss) {
      if (null === ss) return 0;
      if (ss === us.j) return qs;
      if (ss === us.h) return ks;
      throw new Error(`"${ss}" is not what bloxdSky calls`)
    }

    function Os(ss) {
      const ws = {
        variantFlags: new Uint16Array(ns),
        hooks: new Uint8Array(ns * cs),
        moduleCodes: Array(ns).fill(""),
        reads: Array(2 * ns).fill("")
      };
      for (const Gs of ss) {
        const ss = ys(Gs.key),
          us = (ss, ws) => null === Gs.hooks.surface || Gs.reads.fragment.includes(ss) ? 0 : ws;
        ws.variantFlags[ss] = (Gs.sceneDepth ? Es : 0) | (Gs.movesVertices ? Ks : 0) | (Gs.sunShadow ? bs : 0) | (Gs.airShadow ? os : 0) | (Gs.discards ? Zs : 0) | us("localPosition", Us) | us("enchantSpeed", Ps) | us("enchantTier", xs) | zs(Gs.sky) | (Gs.noise ? Qs : 0) | (Gs.stars ? Ms : 0) | (Gs.texel ? ls : 0) | (Gs.skyCells ? Cs : 0), ws.hooks[ss * cs] = gs(Gs.hooks.vertex), ws.hooks[ss * cs + 1] = gs(Gs.hooks.surface), ws.hooks[ss * cs + 2] = gs(Gs.hooks.light), ws.moduleCodes[ss] = Gs.moduleCode, ws.reads[2 * ss] = Gs.reads.vertex.join(" "), ws.reads[2 * ss + 1] = Gs.reads.fragment.join(" ")
      }
      if (ss.some((ss => void 0 !== ss.retryModuleCode))) {
        const Gs = Array(ns).fill("");
        for (const ws of ss) Gs[ys(ws.key)] = ws.retryModuleCode ?? "";
        ws.moduleCodes.push(...Gs)
      }
      return ws
    }

    function Is(ss) {
      const {
        hooks: ws,
        moduleCodes: Gs,
        reads: Us
      } = ss;
      return Array.from(ss.variantFlags, ((ss, Ps) => {
        const xs = Ps * cs,
          ms = Gs[ns + Ps];
        return {
          key: Ds(Ps),
          hooks: {
            vertex: rs(ws[xs]),
            surface: rs(ws[xs + 1]),
            light: rs(ws[xs + 2])
          },
          moduleCode: Gs[Ps],
          sceneDepth: 0 !== (ss & Es),
          sunShadow: 0 !== (ss & bs),
          airShadow: 0 !== (ss & os),
          movesVertices: 0 !== (ss & Ks),
          discards: 0 !== (ss & Zs),
          sky: 0 !== (ss & qs) ? us.j : 0 !== (ss & ks) ? us.h : null,
          noise: 0 !== (ss & Qs),
          stars: 0 !== (ss & Ms),
          texel: 0 !== (ss & ls),
          skyCells: 0 !== (ss & Cs),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Gs[Ps]),
          reads: {
            vertex: Fs(Us[2 * Ps]),
            fragment: Fs(Us[2 * Ps + 1])
          },
          ...ms ? {
            retryModuleCode: ms
          } : {}
        }
      }))
    }
  },
  40006: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Ks,
      D: () => bs,
      H: () => Es,
      J: () => Cs,
      M: () => Qs,
      P: () => Ms,
      T: () => ls,
      c: () => ns,
      g: () => us,
      h: () => ks,
      l: () => xs,
      n: () => ms,
      q: () => Zs,
      t: () => Us,
      w: () => cs,
      y: () => os
    });
    const us = 3,
      ns = 0,
      cs = 1,
      Es = 2,
      Ks = {
        uniform: 3,
        UU: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      bs = 10,
      os = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Zs = {
        texture: 14,
        sampler: 15
      },
      Us = 256,
      Ps = "BloxdPackInputs",
      xs = "bloxdPackInputs",
      qs = [{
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
      ks = 80;

    function Qs() {
      const ss = qs.map((ss => {
          let {
            name: ws,
            type: Gs
          } = ss;
          return `    ${ws}: ${Gs},\n`
        })).join(""),
        ws = `@group(${us})`,
        Gs = Zs;
      return `struct ${Ps} {\n${ss}}\n${ws} @binding(${ns}) var<uniform> ${xs}: ${Ps};\n${ws} @binding(${Gs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ws} @binding(${Gs.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Ms() {
      const ss = new Uint8Array(Us * Us * 4);
      for (let ws = 0; ws < ss.length; ws++) {
        let Gs = ws ^ ws >>> 16;
        Gs = Math.imul(Gs, 2146121005), Gs ^= Gs >>> 15, Gs = Math.imul(Gs, 2221713035), ss[ws] = (Gs ^ Gs >>> 16) >>> 24
      }
      return ss
    }

    function ls(ss, ws) {
      const Gs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ks),
        [us, ns, cs, Es, Ks, bs] = qs;
      Gs.setFloat32(us.offset, ws.seconds, !0), Gs.setUint32(ns.offset, ws.lit ? 1 : 0, !0);
      for (let os = 0; os < 3; os++) Gs.setInt32(cs.offset + 4 * os, ws.renderOffset[os], !0), Gs.setFloat32(Es.offset + 4 * os, ws.sunDirection[os], !0), Gs.setFloat32(Ks.offset + 4 * os, ws.eyePosition[os], !0), Gs.setFloat32(bs.offset + 4 * os, ws.shadowDirection[os], !0)
    }

    function Cs(ss) {
      const ws = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, Gs) => {
        let {
          id: us,
          rotation: ns
        } = ss;
        ws[Gs] = 65535 & us | (3 & ns) << 16
      })), ws
    }
    const ms = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8900: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      e: () => cs,
      h: () => Es,
      j: () => ns,
      n: () => os,
      o: () => Zs,
      s: () => Ks,
      v: () => bs
    });
    const us = ["terrain", "liquid", "model", "sky"],
      ns = "bloxdSkyLight",
      cs = "bloxdSky",
      Es = "bloxdDefaultSkyLight";

    function Ks() {
      const ss = [];
      for (const ws of [!1, !0])
        for (const Gs of us) ss.push({
          strict: ws,
          program: Gs
        });
      return ss
    }

    function bs(ss) {
      return `${ss.strict?"strict":"allow"}.${ss.program}`
    }

    function os(ss) {
      return !ss.hooks.vertex && !ss.hooks.surface && !ss.hooks.light
    }

    function Zs(ss, ws) {
      return "off" !== ws && (null === ss || ss.some((ss => ss.key.strict === ("strict" === ws) && !os(ss))))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);