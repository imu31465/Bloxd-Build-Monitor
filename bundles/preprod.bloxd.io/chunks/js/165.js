export const id = 165;
export const ids = [165];
export const modules = {
  37216: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      d: () => bt
    });
    var Lt = ht(900),
      Rt = ht(776),
      At = ht(37222);

    function bt() {
      var tt, pt, ht;
      return null !== (tt = (0, Lt.k)(null !== (pt = null === (ht = (0, Rt.n)()) || void 0 === ht ? void 0 : ht.renderer) && void 0 !== pt ? pt : null, (0, Rt.k)())) && void 0 !== tt ? tt : "unknown"
    }

    function Ut(tt, pt, ht, Lt, Rt) {
      const bt = null === pt ? "untimed" : `${Math.round(pt)} ms`;
      return `frames stalled, ${ht}, gpu ${(0,At.d)(Rt)}, blocking ${bt}, drawn ${Math.round(tt)} ms apart, timers ${Lt.timers}, timer gap ${Math.round(Lt.longestGapMs)} ms`
    }
  },
  40116: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt
    });
    var Lt = ht(11613),
      Rt = ht(8860),
      At = ht(40122);
    const bt = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Ut = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Gt(tt, pt) {
      if (tt instanceof Rt.i) return {
        at: bt[pt],
        code: 0
      };
      const ht = (0, Lt.f)(tt),
        Gt = "number" === typeof ht ? ht : 0;
      return null !== (0, At.e)(Gt).name ? {
        at: "refused",
        code: Gt
      } : {
        at: Ut[pt],
        code: Gt
      }
    }
  },
  11613: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Gt,
      f: () => bt,
      i: () => kt,
      j: () => mt,
      m: () => Ot,
      q: () => Tt
    });
    var Lt = ht(864),
      Rt = ht(6550);

    function At(tt) {
      return bt(tt) === Lt.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function bt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }
    const Ut = new Set([Lt.c.failedConnectionArgs.code, Lt.c.failedConnectionArgs2.code, Lt.c.failedConnectionArgs4.code, Lt.c.failedConnectionArgs5.code]);

    function Gt(tt) {
      return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Ut.has(tt.code)
    }
    let et = 0;

    function kt() {
      return et++, 1 === et ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function mt(tt) {
      var pt;
      return null !== (pt = Object.keys(Rt.c).find((pt => Rt.c[pt] === tt))) && void 0 !== pt ? pt : null
    }

    function Tt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ot = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37222: (tt, pt, ht) => {
    function Lt(tt) {
      return String(tt).replace(/\d/g, (tt => String.fromCharCode(97 + Number(tt))))
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  40085: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => bt
    });
    var Lt = ht(40072);
    const Rt = ["boot", "core_ready", "joined"];
    class At {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = tt, this.frames = pt, this.onOver = ht, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = tt, this.step = ht, this.stepAtMs = tt, pt || this.show(tt), !0)
      }
      reach(tt, pt) {
        !this.open || Rt.indexOf(tt) <= Rt.indexOf(this.step) || (this.step = tt, this.stepAtMs = pt, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(pt - this.visibleFromMs, 0), this.visibleFromMs = pt, this.gap.restart(pt)))
      }
      pageShown(tt) {
        this.open && null === this.visibleFromMs && this.show(tt)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(tt, pt) {
        var ht, Lt, Rt, At;
        const bt = this.startMs;
        if (null === bt || this.over) return null;
        const Ut = null === this.visibleFromMs ? 0 : Math.max(pt - this.visibleFromMs, 0);
        if (this.visibleMs + Ut < 2e3) return "hidden" !== tt ? this.done() : null !== this.visibleFromMs && (this.hide(pt), this.hides++), null;
        const Gt = null === this.visibleFromMs ? null : this.gap.seen(pt),
          et = {
            end: tt,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Ut,
            visibleMs: this.visibleMs + Ut,
            waitedMs: Math.max(pt - bt, 0),
            stepWaitedMs: Math.max(pt - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Gt ? "" : this.gap.words(!1, pt),
            seenMs: null !== (ht = null === Gt || void 0 === Gt ? void 0 : Gt.spanMs) && void 0 !== ht ? ht : 0,
            rafs: null !== (Lt = null === Gt || void 0 === Gt ? void 0 : Gt.rafs) && void 0 !== Lt ? Lt : 0,
            timers: null !== (Rt = null === Gt || void 0 === Gt ? void 0 : Gt.timers) && void 0 !== Rt ? Rt : 0,
            timerGapMs: null !== (At = null === Gt || void 0 === Gt ? void 0 : Gt.longestGapMs) && void 0 !== At ? At : 0
          };
        return this.done(), et
      }
      show(tt) {
        this.visibleFromMs = tt, this.gap.restart(tt), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(tt) {
        if (null === this.visibleFromMs) return;
        const pt = Math.max(tt - this.visibleFromMs, 0);
        this.visibleMs += pt, this.stepVisibleMs += pt, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function bt(tt, pt) {
      const ht = [
        ["", `boot unshown, ${tt.step}, ended ${tt.end}`], ...pt.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...pt.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === pt.videoAd ? [] : [
          [", ", `ad:${pt.videoAd}`]
        ],
        [", ", `step visible ${(0,Lt.k)(tt.stepVisibleMs)}`],
        [", ", `visible ${(0,Lt.k)(tt.visibleMs)}`], ...tt.page.split(" ").filter((tt => "" !== tt)).map(((tt, pt) => [0 === pt ? ", " : " ", tt])), [", ", `waited ${(0,Lt.k)(tt.waitedMs)}`], ...tt.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, Lt.g)(ht)
    }
  },
  40122: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      e: () => et,
      i: () => Ut,
      m: () => At
    });
    var Lt = ht(864),
      Rt = ht(3120);

    function At(tt) {
      const pt = tt.endsWith(Lt.j);
      return {
        text: (pt ? tt.slice(0, -Lt.j.length) : tt) || null,
        dropsCache: pt
      }
    }
    const bt = "Either your internet isn't working or this is a bug.";

    function Ut(tt, pt) {
      const ht = et(tt);
      return null !== ht.name && "" === Lt.c[ht.name].text && null !== pt ? pt : ht.reason
    }
    const Gt = "You were removed from the game.";

    function et(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const At = null !== (pt = Object.keys(Lt.c).find((pt => Lt.c[pt].code === tt))) && void 0 !== pt ? pt : null;
      if (null === At) return {
        code: tt,
        name: At,
        reason: null !== ht && void 0 !== ht ? ht : `${bt}\nCode: ${tt}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ut,
        canReconnect: et = !1
      } = Lt.c[At], kt = tt === Lt.c.outdatedVersion.code || tt === Lt.c.loadRecaptchaError.code;
      return {
        code: tt,
        name: At,
        reason: "" !== Ut ? Ut : null !== ht && void 0 !== ht ? ht : tt === Lt.c.gameOrPluginKick.code ? Gt : `Code: ${tt}`,
        canReconnect: et,
        automaticallyReconnect: (0, Rt.q)(tt),
        requiresRefresh: kt
      }
    }
  },
  40049: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      d: () => kt,
      g: () => bt,
      j: () => Rt,
      m: () => Ut,
      q: () => et
    });
    class Lt extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Rt(tt) {
      return tt instanceof RangeError && /call stack/i.test(tt.message) || tt instanceof Error && "InternalError" === tt.name && /recursion/i.test(tt.message)
    }
    const At = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function bt(tt) {
      var pt;
      return tt instanceof WebAssembly.RuntimeError || tt instanceof Lt || Rt(tt) && At.test(null !== (pt = tt.stack) && void 0 !== pt ? pt : "")
    }

    function Ut(tt, pt) {
      if (bt(tt)) throw tt;
      console.error(pt, tt)
    }

    function Gt(tt, pt, ht, Rt, At) {
      if (pt % Rt !== 0 || pt + ht > tt.byteLength) throw new Lt(`${At}: ${ht} bytes at ${pt}, ${Rt}-aligned, outside ${tt.byteLength} bytes of memory`)
    }

    function et(tt, pt, ht, Lt, Rt) {
      return 0 === ht ? null : (Gt(pt, ht, Lt * tt.BYTES_PER_ELEMENT, tt.BYTES_PER_ELEMENT, Rt), new tt(pt, ht, Lt))
    }

    function kt(tt, pt, ht, Lt, Rt) {
      return 0 === pt ? null : (Gt(tt, pt, ht, Lt, Rt), new DataView(tt, pt, ht))
    }
  },
  39943: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => mp,
      F: () => Ap,
      H: () => fp,
      K: () => rp,
      N: () => Tp,
      R: () => ip,
      S: () => qp,
      U: () => Pp,
      V: () => op,
      X: () => Kp,
      _: () => Op,
      ab: () => Ip,
      b: () => gp,
      bb: () => Qp,
      c: () => Zp,
      e: () => lp,
      fb: () => nt,
      gb: () => Cp,
      i: () => Wp,
      jb: () => Xp,
      kb: () => vt,
      m: () => Dp,
      ob: () => Zt,
      q: () => Mp,
      s: () => dp,
      v: () => sp,
      y: () => vp,
      z: () => ep
    });
    var Lt = ht(424),
      Rt = ht(893),
      At = ht(900),
      bt = ht(22),
      Ut = ht(2792),
      Gt = ht(1056),
      et = ht(6420),
      kt = ht(5181),
      mt = ht(5213),
      Tt = ht(97),
      Ot = ht(781),
      rt = ht(986),
      ft = ht(39),
      Kt = ht(983),
      it = ht(766),
      qt = ht(1015),
      ot = ht(1088),
      It = ht(959),
      Qt = ht(969),
      Yt = ht(776),
      Bt = ht(768),
      Dt = ht(7145),
      Mt = ht(39949),
      Ct = ht(1166),
      jt = ht(39952),
      lt = ht(39958),
      Xt = ht(39962),
      st = ht(39968),
      dt = ht(37369),
      Wt = ht(39977),
      ut = ht(39979);
    const Pt = "bloxd-webgpuOffAfterLoss",
      gt = "context:webgl",
      Ft = "probe:threw";

    function nt(tt) {
      return tt.includes("Web page caused context loss and was blocked")
    }

    function vt() {
      const tt = document.createElement("canvas");
      let pt = "";
      tt.addEventListener("webglcontextcreationerror", (tt => {
        pt = tt.statusMessage
      }));
      try {
        var ht, Lt;
        null === (ht = tt.getContext("webgl")) || void 0 === ht || null === (Lt = ht.getExtension("WEBGL_lose_context")) || void 0 === Lt || Lt.loseContext()
      } catch (Rt) {
        return String(Rt)
      }
      return pt
    }

    function Zt(tt) {
      let pt;
      try {
        pt = tt.getContext("webgl", {
          powerPreference: Yt.b
        })
      } catch {
        pt = null
      }
      if (null === pt) return null;
      let ht = null;
      try {
        const tt = pt.getParameter(pt.MAX_TEXTURE_SIZE);
        ht = "number" === typeof tt && tt > 0 ? tt : null
      } catch {
        ht = null
      }
      try {
        var Lt;
        null === (Lt = pt.getExtension("WEBGL_lose_context")) || void 0 === Lt || Lt.loseContext()
      } catch {}
      return ht
    }
    const yt = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function Nt() {
      return "ios" === (0, Tt.getOperatingSystem)() ? "ios" : "other"
    }
    const wt = "mali_valhall",
      xt = "mali_bifrost",
      Ht = "adreno_6",
      Vt = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const ct = new Set(["nvidia_pre_turing"]),
      zt = new Set(["intel_gen7_8"]),
      Et = new Set(["intel_gen11"]);
    const St = new Set(["powervr_rogue"]);

    function Jt(tt, pt, ht) {
      if ("android_qualcomm" === tt && pt === Ht && "mobileAndroid" === ht) return "adreno6_webgl2";
      if (!yt.has(tt)) return null;
      if ("android_arm" === tt && pt === xt) return "bifrost_webgl2";
      const Lt = "windows_intel_low" === tt ? Vt.get(pt) : void 0;
      return void 0 !== Lt ? Lt : "android_arm" === tt && pt === wt && "mobileAndroid" !== ht ? "webgpu_default" : "webgl_default"
    }

    function tp(tt) {
      return function(tt) {
        try {
          return tt()
        } catch {
          return null
        }
      }((() => {
        var pt, ht, Lt, bt;
        const Ut = null !== (pt = null === (ht = tt.info) || void 0 === ht ? void 0 : ht.vendor) && void 0 !== pt ? pt : "";
        return "windows" === (0, Tt.getOperatingSystem)() && "" !== Ut && "intel" !== (0, Tt.normaliseGpuVendor)(Ut) ? null : ((0, Tt.seedGpuVendor)(Ut), (0, ot.e)() ? "webgl_default" : Jt((0, Rt.i)(), function(tt, pt, ht) {
          return ht !== xt || "" !== tt && !(0, At.l)(tt, xt) ? (0, At.g)(tt, pt) : xt
        }(Ut, null !== (Lt = null === (bt = tt.info) || void 0 === bt ? void 0 : bt.architecture) && void 0 !== Lt ? Lt : "", (0, At.o)()), Ot.siteUsed))
      }))
    }

    function pp() {
      var tt;
      return {
        gpu: null !== (tt = navigator.gpu) && void 0 !== tt ? tt : null,
        webgl2: Wt.d,
        webgl1: () => function(tt) {
          let pt, ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mt.b;
          try {
            pt = tt.getContext("webgl")
          } catch {
            pt = null
          }
          if (null === pt) return [gt];
          const Lt = [];
          try {
            for (const Rt of ht.extensions) null === pt.getExtension(Rt) && Lt.push(Rt);
            for (const [Rt, At] of Object.entries(ht.limits)) {
              const tt = pt[Rt],
                ht = "number" === typeof tt ? pt.getParameter(tt) : null;
              ("number" !== typeof ht || ht < At) && Lt.push(`limit:${Rt}`)
            }
            const tt = pt.getShaderPrecisionFormat(pt.VERTEX_SHADER, pt.HIGH_FLOAT);
            (null === tt || tt.precision < ht.vertexHighFloatBits) && Lt.push("precision:vertex_high_float")
          } catch {
            Lt.push(Ft)
          }
          try {
            var Rt;
            null === (Rt = pt.getExtension("WEBGL_lose_context")) || void 0 === Rt || Rt.loseContext()
          } catch {}
          return Lt
        }(document.createElement("canvas")),
        webgl1First: () => Lp((() => function(tt, pt) {
          if ("chrome_os" !== tt) return !1;
          const ht = pt();
          return null !== ht && St.has((0, At.j)(ht.vendor, ht.renderer))
        }((0, Tt.getOperatingSystem)(), Yt.A))),
        offAfterLoss: tt => Lp((() => tt ? (0, Kt.C)() : bt.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: Qt.e,
        firefox148: It.c,
        oldIntelDriver: tt => Lp((() => (0, it.m)(tt))),
        intelGen9: tt => Lp((() => (0, it.C)(tt))),
        storeIntelGen9Verdict: tt => {
          ft.g.setItem(it.Z, tt)
        },
        gpuClassWebGlArm: tp,
        storeGpuClassVerdict: tt => {
          ft.g.setItem(it.X, tt)
        },
        gpuClassOnWebGl: tt => (0, qt.e)(tt),
        webGlDefaultFamily: tt => {
          var pt;
          const ht = (0, At.g)(tt.vendor, tt.architecture);
          return function(tt, pt) {
            return zt.has(pt) || "chrome_os" === tt && Et.has(pt)
          }(null !== (pt = (0, Tt.pageOperatingSystem)()) && void 0 !== pt ? pt : "other", ht)
        },
        storeWebGlDefaultFamilyVerdict: tt => {
          ft.g.setItem(it.db, tt)
        },
        override: () => hp(),
        claimed: () => {
          const tt = Rp((0, Gt.g)());
          return "webgpu" === tt && (0, ot.e)() ? null : tt
        },
        webGpuSetting: () => {
          if ((0, ot.e)()) return null;
          const tt = ft.g.getItem(Lt.qc);
          return "boolean" === typeof tt ? tt : null
        },
        heldBack: () => qt.g,
        storeHoldbackSpared: tt => {
          ft.g.setItem(it.Q, tt)
        },
        intelGen9OnWebGl: () => qt.h,
        Dr: () => Lp((() => (0, mt.g)(Tt.featureFlags.settings.canUseShaderPacks))),
        windows: () => Lp((() => "windows" === (0, Tt.getOperatingSystem)())),
        defaultCompatibility: dt.c
      }
    }

    function hp() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Ut.m)("render") && "webgl1" === (0, Ut.k)("renderer")) return "webgl1";
      const pt = [() => new URLSearchParams(window.location.search).get(kt.b), () => ft.g.getItem(kt.f), () => {
        const pt = localStorage.getItem(Pt);
        return null !== pt && tt && localStorage.removeItem(Pt), "1" === pt ? "webgl2" : null
      }];
      for (const ht of pt) {
        let tt = null;
        try {
          tt = Rp(ht())
        } catch {}
        if (null !== tt) return tt
      }
      return null
    }

    function Lp(tt) {
      try {
        return tt()
      } catch {
        return !1
      }
    }

    function Rp(tt) {
      return "lite" === tt ? "webgpu" : "webgl2" === tt || "babylon" === tt ? "webgl" : null
    }

    function Ap(tt) {
      return "none" === tt || "compatibility_mode" === tt
    }
    async function bp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pp();
      const pt = await async function(tt) {
        const pt = Gp(tt),
          {
            source: ht
          } = pt,
          Lt = !pt.asked,
          Rt = "gpu" in pt && pt.heldBack,
          bt = function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Rt && !Ap(tt) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: ht
            } : {
              reason: tt,
              adapter: pt,
              source: ht
            }
          };
        if (!("gpu" in pt)) return bt(pt.refused);
        let Ut;
        try {
          Ut = await (0, Ct.l)((0, Bt.l)(pt.gpu, {
            compatibility: Up(tt, pt)
          }), Fp, `requestAdapter didn't settle in ${Fp/1e3} s`)
        } catch {
          return bt("adapter_error")
        }
        if ("string" === typeof Ut) return bt(Ut);
        const {
          adapter: Gt,
          compatibility: et
        } = Ut, kt = (0, Bt.b)(Gt);
        if ((0, Bt.e)(Gt)) return bt("software_adapter", kt);
        const mt = tt.windows() && function(tt) {
          return ct.has((0, At.g)(tt.vendor, tt.architecture))
        }(kt);
        if (tt.storeHoldbackSpared(mt), Rt && !mt) return bt("webgl_holdback");
        const Tt = tt.intelGen9(Gt);
        tt.storeIntelGen9Verdict(Tt);
        const Ot = Tt ? null : tt.gpuClassWebGlArm(Gt);
        tt.storeGpuClassVerdict(null !== Ot && void 0 !== Ot && Ot);
        const rt = tt.webGlDefaultFamily(kt);
        if (tt.storeWebGlDefaultFamilyVerdict(rt), Lt && tt.oldIntelDriver(Gt)) return bt("old_intel_driver", kt);
        if ("default" === ht && Tt && tt.intelGen9OnWebGl()) return bt("intel_gen9", kt);
        if ("default" === ht && null !== Ot && tt.gpuClassOnWebGl(Ot)) return bt("gpu_class_webgl", kt);
        if ("default" === ht && rt) return bt("gpu_wasm_arm", kt);
        return bt(et ? "compatibility_mode" : "none", kt)
      }(tt);
      if (Ap(pt.reason)) return {
        backend: "webgpu",
        ...pt
      };
      const ht = "webgl1" === tt.override(),
        Lt = "not_requested" === pt.reason && ("override" === pt.source || "claim" === pt.source),
        Rt = !ht && !Lt && tt.webgl1First();
      if (!ht && !Rt && tt.webgl2()) return {
        backend: "webgl",
        ...pt
      };
      const bt = tt.webgl1();
      return 0 === bt.length ? {
        backend: "webgl1",
        ...pt
      } : Rt && tt.webgl2() ? {
        backend: "webgl",
        ...pt
      } : {
        missing: bt
      }
    }

    function Up(tt, pt) {
      let {
        source: ht
      } = pt;
      return "pack" === ht || "claim" === ht ? void 0 : (0, dt.j)(ht, tt.defaultCompatibility)
    }

    function Gp(tt) {
      const pt = tt.override(),
        ht = tt.webGpuSetting(),
        Lt = null === pt && !0 !== ht && tt.Dr(),
        Rt = null !== pt || null !== ht || Lt ? null : tt.claimed(),
        At = null !== pt ? "override" : !0 === ht ? "setting" : Lt ? "pack" : !1 === ht ? "setting" : null !== Rt ? "claim" : "default",
        bt = function(tt) {
          return "override" === tt || "setting" === tt
        }(At);
      if ("webgl" === pt || "webgl1" === pt || "webgl" === Rt || "setting" === At && !1 === ht) return {
        source: At,
        asked: bt,
        refused: "not_requested"
      };
      if (!tt.gpu) return {
        source: At,
        asked: bt,
        refused: "no_webgpu_api"
      };
      const Ut = "default" === At && tt.heldBack();
      if (Ut && !tt.windows()) return {
        source: At,
        asked: bt,
        refused: "webgl_holdback"
      };
      const Gt = bt ? null : function(tt, pt) {
        if (tt.offAfterLoss(pt)) return "off_after_loss";
        if (tt.fewWasmMemories()) return "few_wasm_memories";
        return tt.firefox148() ? "firefox_148" : null
      }(tt, "pack" === At);
      return null !== Gt ? {
        source: At,
        asked: bt,
        refused: Ut ? "webgl_holdback" : Gt
      } : {
        source: At,
        asked: bt,
        heldBack: Ut,
        gpu: tt.gpu
      }
    }

    function ep() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...pp(),
          override: () => hp(!1)
        },
        pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tt.isWebKit,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nt;
      try {
        if (!pt()) return !1;
        const Lt = Gp(tt);
        if (!("gpu" in Lt) || Lt.heldBack) return !1;
        const Rt = "default" === Lt.source ? Jt(ht(), "apple", Ot.siteUsed) : null;
        return null === Rt || !tt.gpuClassOnWebGl(Rt)
      } catch (Lt) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Lt), !1
      }
    }
    let kp = !1;
    async function mp(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp();
      if (null === tt) return null;
      const ht = await bp(pt);
      return kp = !("missing" in ht) && "webgpu" === ht.backend && "claim" === ht.source, "missing" in ht ? ht : {
        ...ht,
        load: tt[ht.backend]
      }
    }
    async function Tp(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pp().gpu,
        Lt = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== tt.backend) return !1;
      const Rt = Bp(tt, pt, "indirectDraws", "off", "on");
      if (null !== Rt) return Rt;
      if (null !== tt.adapter && (0, it.F)(tt.adapter, Lt)) return !0;
      if (null === ht) return !1;
      try {
        var At;
        const tt = await (0, Ct.l)(ht.requestAdapter({
          powerPreference: "low-power"
        }).then((async tt => (null !== tt && await (0, Bt.c)(tt), tt))), Fp, `the low-power requestAdapter didn't settle in ${Fp/1e3} s`);
        return (0, it.F)(null !== (At = null === tt || void 0 === tt ? void 0 : tt.info) && void 0 !== At ? At : {}, Lt)
      } catch (bt) {
        return bt instanceof Ct.g
      }
    }

    function Op(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tt.pageOperatingSystem)();
      if ("webgpu" !== tt.backend) return !1;
      const Rt = Bp(tt, pt, "terrainFetch", "texture", "storage");
      return null !== Rt ? Rt : null !== tt.adapter && ((0, it.x)(tt.adapter, ht) || (0, it.t)(tt.adapter, Lt))
    }

    function rp(tt, pt) {
      if ("webgpu" !== tt.backend) return !1;
      const ht = Bp(tt, pt, "skyOrder", "early", "last");
      return null !== ht ? ht : null !== tt.adapter && (0, At.g)(tt.adapter.vendor, tt.adapter.architecture) === wt
    }

    function fp(tt, pt) {
      if ("webgpu" !== tt.backend) return !1;
      const ht = Bp(tt, pt, "uploadCopies", "off", "on");
      return null !== ht ? ht : null !== tt.adapter && "powervr_rogue" === (0, At.g)(tt.adapter.vendor, tt.adapter.architecture)
    }

    function Kp(tt, pt, ht) {
      if ("webgpu" !== tt.backend) return !1;
      const Lt = Bp(tt, pt, "sceneDepth", "off", "on");
      return null !== Lt ? Lt : null !== tt.adapter && (0, it.A)(tt.adapter, ht)
    }

    function ip(tt, pt) {
      return "webgl" === tt.backend ? Bp(tt, pt, "instancedTerrain", "1", "0") : null
    }

    function qp(tt, pt) {
      return "webgl" === tt.backend ? Bp(tt, pt, "lifeformFold", "1", "0") : null
    }

    function op(tt, pt) {
      if ("webgl" === tt.backend) {
        const ht = !0 === Bp(tt, pt, "glFenceTrim", "on", "off"),
          Lt = !0 === Bp(tt, pt, "constantArrays", "on", "off");
        return (ht ? st.e : 0) | (Lt ? st.b : 0)
      }
      return "webgpu" === tt.backend && !0 === Bp(tt, pt, "gpuWorkDoneTrim", "on", "off") ? st.i : 0
    }

    function Ip(tt, pt) {
      return "webgl" === tt.backend && !0 === Bp(tt, pt, "vaoPool", "1", "0") ? st.k : 0
    }

    function Qp(tt, pt) {
      return "webgpu" !== tt.backend || pt && (null === tt.adapter || !(0, Kt.D)(tt.adapter))
    }

    function Yp(tt, pt, ht, Lt) {
      const Rt = new URLSearchParams(pt).get(ht),
        At = null !== Rt && void 0 !== Rt ? Rt : null === tt ? null : (0, Gt.f)(ht);
      return null !== At && Lt(At) ? (kp ||= null === Rt && "webgpu" === (null === tt || void 0 === tt ? void 0 : tt.backend), At) : null
    }

    function Bp(tt, pt, ht, Lt, Rt) {
      const At = Yp(tt, pt, ht, (tt => tt === Lt || tt === Rt));
      return null === At ? null : At === Lt
    }

    function Dp(tt) {
      return null !== tt && "missing" in tt
    }

    function Mp(tt) {
      return 1 === tt.missing.length && tt.missing[0] === gt
    }

    function Cp(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Xp(),
        ht = arguments.length > 2 ? arguments[2] : void 0;
      return pt ? function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.b,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Lt = "start_failed" === tt || "pipeline_failed" === tt,
            Rt = (0, ut.f)(tt, ht),
            At = pt.turnOffWebGpuAfterDeviceLoss(Lt ? "visible" : (0, Kt.m)((0, rt.h)()), Lt, Rt);
          return kp && (0, Gt.p)("webgpuLoss"), pt.isWebGpuOffAfterLoss() && "webgpu" === Rp(ft.g.getItem(kt.f)) && ft.g.removeItem(kt.f), (0, Ut.m)("webgpuloss") && (0, et.d)((pt => {
            var ht;
            pt.noteWebGpuLoss("wasm", At ? tt : `${tt}, which storage didn't keep`, null !== (ht = Rt.message) && void 0 !== ht ? ht : null)
          })), At
        } catch {
          return !1
        }
      }(tt, bt.b, ht) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const jp = "framePacing";

    function lp(tt, pt) {
      const ht = Yp("webgpu" === (null === pt || void 0 === pt ? void 0 : pt.backend) ? pt : null, tt, jp, (tt => /^\d{1,9}$/.test(tt)));
      return null === ht ? void 0 : Number(ht)
    }

    function Xp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Rp(new URLSearchParams(tt).get(kt.b))
      } catch {
        return !1
      }
    }

    function sp(tt) {
      return !!dp(tt) || tt instanceof Error && !(tt instanceof WebAssembly.RuntimeError) && tt.message.startsWith(`${Dt.m.RenderSurfaceUnusable}:`)
    }

    function dp(tt) {
      const {
        name: pt,
        message: ht
      } = null !== tt && void 0 !== tt ? tt : {};
      return "InvalidStateError" === pt && "string" === typeof ht && ht.startsWith("GPUDevice.")
    }

    function Wp(tt) {
      const pt = tt;
      return "function" === typeof pt.kUt && "function" === typeof pt.rUt ? pt : null
    }

    function Pp(tt) {
      return "function" === typeof tt.Yi ? tt : null
    }
    const gp = "openRenderer";
    const Fp = 5e3,
      np = 15e3;
    async function vp(tt, pt, ht, Lt, Rt, At) {
      const bt = () => (0, Ct.l)(function(tt, pt, ht, Lt, Rt, At) {
          const bt = (0, jt.h)(tt, pt, (() => tt.Yi(ht, Lt, Rt, At.indirectHangs, At.storagePullBreaks, At.splitPassBreaks, At.earlySky, At.instancedTerrain, At.cellLight, At.framesAhead, At.webGpuRestores, At.bufferCopiesCrash, At.khrWarmLinks, At.heldFrames, At.lifeformFold, At.underwaterTwins, At.khrWarmGate, At.iosWebKit15))),
            {
              firstVertex: Ut
            } = At;
          return void 0 === Ut ? bt : bt.then((tt => ((0, Xt.d)(ht, Ut), tt)))
        }(tt, pt, ht, Lt, Rt, At), np, `${Dt.m.RenderSurfaceUnusable}: the renderer didn't open in ${np/1e3} s`, yp),
        Ut = new lt.g(ht);
      try {
        return await bt()
      } catch (Gt) {
        if (!(0, lt.i)(Gt)) throw Gt;
        const tt = await Ut.waitForRestore();
        if ("restored" !== tt) throw Gt.message += "not_restored" === tt ? `; not restored in ${lt.d/1e3} s` : "; no loss event", Gt;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await bt()
      } finally {
        Ut.stop()
      }
    }
    async function Zp(tt, pt, ht, Lt, Rt, At) {
      if ("function" !== typeof tt.XGt) throw new Error("this core has no set_renderer");
      const bt = await vp(pt, gp, ht, Rt, Lt, At);
      try {
        tt.XGt(bt)
      } catch (Ut) {
        throw yp(bt), Ut
      }
    }

    function yp(tt) {
      try {
        tt.free()
      } catch {}
    }
  },
  40169: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    const Lt = {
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
  40022: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => rt,
      g: () => ft,
      i: () => Tt,
      k: () => mt
    });
    const Lt = 2e3,
      Rt = "unavailable";
    let At = () => Promise.resolve().then((() => ht(2222))),
      bt = null,
      Ut = null,
      Gt = et();

    function et() {
      let tt = () => {};
      return {
        promise: new Promise((pt => {
          tt = () => {
            pt(null)
          }
        })),
        resolve: tt
      }
    }

    function kt() {
      if (null === bt) {
        const tt = At();
        bt = tt, tt.then((pt => {
          bt === tt && (Ut = pt)
        }), (() => {
          bt === tt && (bt = null)
        }))
      }
      return bt
    }

    function mt() {
      kt().catch((() => {}))
    }

    function Tt() {
      Gt.resolve()
    }

    function Ot(tt, pt, ht, Lt) {
      if (null === tt) return {
        errorKind: pt,
        fingerprint: Rt,
        dedupe: `${pt}|${Lt}`
      };
      const {
        fingerprint: At
      } = tt.clientErrorKey(pt, ht, Lt);
      return {
        errorKind: pt,
        fingerprint: At,
        dedupe: At
      }
    }

    function rt(tt, pt, ht, Lt) {
      return null === Ut ? Lt ? (mt(), Ot(null, tt, pt, ht)) : null : Ot(Ut, tt, pt, ht)
    }
    async function ft(tt, pt, ht) {
      let Rt;
      const At = new Promise((tt => {
        Rt = setTimeout((() => {
          tt(null)
        }), Lt)
      }));
      try {
        return Ot(await Promise.race([kt(), At, Gt.promise]), tt, pt, ht)
      } catch {
        return Ot(null, tt, pt, ht)
      } finally {
        clearTimeout(Rt)
      }
    }
  },
  40017: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      BUILT_IN_ANIMATIONS_SITE: () => hp,
      CAMERA_DIRECTOR_SITE: () => Gp,
      CORE_ERRORS_SITE: () => xt,
      EVENT_OVERFLOW_SITE: () => pp,
      FIRST_VIEW_SITE: () => Ap,
      GraphicsLostError: () => Uh,
      JOIN_SITE: () => Vt,
      LEAVE_SITE: () => ct,
      MAIN_THREAD_SITE: () => bp,
      MODEL_FEED_SITE: () => zt,
      MODEL_POOL_SITE: () => Et,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => mp,
      NON_FATAL_REPORTS_PER_SESSION: () => sp,
      PREVIEW_ANIMATIONS_SITE: () => tp,
      RENDER_RELOAD_SITE: () => Jt,
      REQUEST_DEVICE_SITE: () => Up,
      TEXTURE_NAMES_SITE: () => St,
      TEXTURE_PACK_FEED_SITE: () => Lp,
      TEXTURE_PACK_SWAP_SITE: () => Rp,
      TurnstilePageError: () => oh,
      WASM_LOAD_SITE: () => Ht,
      countRenderLost: () => LL,
      crashError: () => np,
      crashReportsSettled: () => zp,
      deviceLossFields: () => th,
      deviceLossWords: () => Jh,
      flushCrashReports: () => Vp,
      joinFailureCode: () => Ih,
      loadRecoveryCode: () => Th,
      lokiTransport: () => rp,
      modelFailureCode: () => jh,
      readTrap: () => Lh,
      renderLoss: () => hL,
      renderReloadMessage: () => tL,
      reportBootUnshown: () => xh,
      reportCameraDirectorFault: () => zh,
      reportCoreErrors: () => Sp,
      reportCrash: () => vp,
      reportDataLoadFailure: () => eL,
      reportDisconnect: () => Mh,
      reportDroppedRequiredLimits: () => rh,
      reportEventOverflow: () => Ph,
      reportFirstViewNoTerrain: () => Nh,
      reportFirstViewUnshown: () => wh,
      reportGlOpenReload: () => fh,
      reportLightFault: () => nh,
      reportLoadRecovery: () => Oh,
      reportLoadReload: () => ih,
      reportMainStall: () => Hh,
      reportMemoryShed: () => Zh,
      reportModelFailure: () => lh,
      reportModelPoolFailure: () => Xh,
      reportModelsModuleRetry: () => sh,
      reportNoBackendRetry: () => kh,
      reportPageJoinFailure: () => Yh,
      reportReconnectGaveUp: () => Ch,
      reportRenderRecovery: () => wp,
      reportRenderReload: () => bL,
      reportReplayFault: () => ch,
      reportStaleBuildReload: () => mL,
      reportStoppedCore: () => Ah,
      reportTerrainTextureFailure: () => UL,
      reportTexturePackFeedLoadFailure: () => Wh,
      reportTexturePackKeptOut: () => uh,
      reportUnstreamedCoreLoad: () => qh,
      reportUnusedSeat: () => Dh,
      reportWorkerLost: () => gh,
      reportWorkerStartTimeout: () => Vh,
      reportWorldgenGaveUp: () => vh,
      reportWorldgenLoadFailure: () => dh,
      reportWorldgenWorkerLost: () => Fh,
      resetCrashReports: () => ap,
      setCrashAdPreload: () => Bp,
      setCrashBackend: () => Yp,
      setCrashScreen: () => op,
      setCrashTransport: () => ip,
      showCrash: () => Rh,
      showJoinFailure: () => Qh,
      showUnsupported: () => Gh,
      unknownSkyWords: () => Ep,
      unsupportedCrashScreen: () => eh,
      warmCrashCounts: () => yp
    });
    var Lt = ht(741),
      Rt = ht(118),
      At = ht(850),
      bt = ht(1613),
      Ut = ht(1532),
      Gt = ht(2230),
      et = ht(900),
      kt = ht(2227),
      mt = ht(6078),
      Tt = ht(40022),
      Ot = ht(7139),
      rt = ht(40027),
      ft = ht(37222),
      Kt = ht(3120),
      it = ht(37216),
      qt = ht(6247),
      ot = ht(781),
      It = ht(776),
      Qt = ht(3122),
      Yt = ht(8860),
      Bt = ht(1166),
      Dt = ht(40044),
      Mt = ht(40072),
      Ct = ht(40085),
      jt = ht(40094),
      lt = ht(40102),
      Xt = ht(40110),
      st = ht(40002),
      dt = ht(3042),
      Wt = ht(3050),
      ut = ht(40148),
      Pt = ht(40076),
      gt = ht(40167),
      Ft = ht(40175),
      nt = ht(5624),
      vt = ht(39662),
      Zt = ht(39952),
      yt = ht(39677),
      Nt = ht(40178);
    const wt = "[bloxd-wasm-client]",
      xt = "coreErrors",
      Ht = "wasmLoad",
      Vt = "join",
      ct = "leave",
      zt = "modelFeed",
      Et = "modelWorkerPool",
      St = "textureNames",
      Jt = "renderReload",
      tp = "previewAnimations",
      pp = "eventOverflow",
      hp = "builtInAnimations",
      Lp = "texturePackFeed",
      Rp = "texturePackSwap",
      Ap = "firstView",
      bp = "mainThread",
      Up = "requestDevice",
      Gp = "cameraDirector",
      ep = 300,
      kp = 64,
      mp = 8;
    let Tp = 0;
    const Op = new Set,
      rp = (tt, pt) => {
        const ht = Dp[tt.kind],
          Lt = {
            backend: Ip,
            adPreload: Qp
          };
        if (null === ht) return void fp(tt, pt, Lt, null);
        const Rt = (0, Tt.d)(ht, tt.message, tt.code, tt.fatal);
        null === Rt ? Hp("Loki", (async () => {
          fp(tt, pt, Lt, await (0, Tt.g)(ht, tt.message, tt.code))
        })) : fp(tt, pt, Lt, Rt)
      };

    function fp(tt, pt, ht, Lt) {
      let {
        backend: Rt,
        adPreload: At
      } = ht;
      const {
        kind: bt,
        code: Gt,
        site: et,
        fatal: mt,
        details: Tt
      } = tt;
      if (!mt)
        if (null === Lt || (0, kt.c)(Lt.errorKind) || Op.has(Lt.dedupe)) {
          if (Tp >= mp) return;
          Tp++
        } else Op.add(Lt.dedupe);
      const Ot = {
        ...Tt,
        kind: bt,
        code: Gt,
        site: et,
        fatal: String(mt),
        backend: Rt
      };
      At && (Ot.adPreload = "true"), null !== Lt && (Ot.errorKind = Lt.errorKind, Ot.fingerprint = Lt.fingerprint), pt instanceof Error && "string" === typeof pt.stack && (Ot.causeStack = pt.stack.slice(0, 2e3)), (0, Ut.Nf)(np(tt, pt), Ot)
    }
    let Kp = rp;

    function ip(tt) {
      const pt = Kp;
      return Kp = tt, pt
    }
    let qp = () => {};

    function op(tt) {
      const pt = qp;
      return qp = tt, pt
    }
    let Ip = "unpicked",
      Qp = !1;

    function Yp(tt) {
      Ip = tt
    }

    function Bp(tt) {
      Qp = tt
    }
    const Dp = {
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
      Mp = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Cp = new Set(["unstreamedLoad"]),
      jp = new Set(["linkCensus", "linksReadAfterView"]);

    function lp(tt) {
      return jp.has(tt) || Cp.has(tt)
    }
    let Xp = !1;
    const sp = 20,
      dp = new Map;
    let Wp = 0,
      Pp = 0;
    const gp = new Set,
      Fp = new Set;

    function np(tt, pt) {
      const ht = Object.assign(new Error(`${tt.code}: ${tt.message}`), {
        name: "WasmClientCrash",
        cause: null !== pt && void 0 !== pt ? pt : void 0
      });
      return pt instanceof Error && pt.stack && (ht.stack = pt.stack), ht
    }

    function vp(tt) {
      var pt, Lt;
      const {
        kind: Rt,
        code: At,
        site: bt,
        fatal: Ut,
        message: et,
        error: kt
      } = tt, mt = !1 !== tt.toTransport && !Cp.has(Rt), Tt = !Ut && mt && !jp.has(Rt), Ot = {
        kind: Rt,
        code: At,
        site: bt,
        fatal: Ut,
        message: et,
        details: null !== (pt = tt.details) && void 0 !== pt ? pt : {}
      }, rt = `${At}@${bt}${void 0===tt.instance?"":`#${tt.instance}`}${Ut?"!":""}`, ft = (null !== (Lt = dp.get(rt)) && void 0 !== Lt ? Lt : 0) + 1;
      if (dp.set(rt, ft), 1 === ft && (lp(Rt) || xp((() => {
          const pt = tt.countAs;
          void 0 === pt || gp.has(pt.errorKind) ? (0, Gt.j)(Rt, At, et) : (0, Gt.g)(pt.errorKind, pt.code, `${pt.error.name}: ${pt.error.message}`)
        }))), void 0 !== tt.countAs && 1 === ft && Np(tt.countAs), ft > 1 ? 0 === (ft & ft - 1) && xp((() => {
          console.warn(`${wt} ${At} at ${bt} reported ${ft} times`)
        })) : Tt && Wp >= sp ? xp((() => {
          console.warn(`${wt} ${Rt} ${At} at ${bt}: ${et} (not sent: the session's ${sp} went)`, Ot.details, null !== kt && void 0 !== kt ? kt : "")
        })) : (Tt && Wp++, function(tt, pt, Lt, Rt) {
          var At, bt;
          const {
            kind: Ut,
            code: et,
            site: kt,
            fatal: mt,
            message: Tt,
            details: Ot
          } = tt;
          xp((() => {
            (mt ? console.error : console.warn)(`${wt} ${Ut} ${et} at ${kt}: ${Tt}`, Ot, null !== pt && void 0 !== pt ? pt : "")
          }));
          const rt = Mp[Ut],
            ft = null !== (At = null !== (bt = Dp[Ut]) && void 0 !== bt ? bt : rt) && void 0 !== At ? At : null;
          Rt || null === ft || Zp((async () => {
            const {
              reportCappedWasmFailure: pt,
              reportUncappedWasmFailure: Lt,
              reportWasmFailure: Rt
            } = await ht.e(245).then((() => ht(37208))), At = jp.has(Ut) ? Lt : void 0 === rt ? Rt : pt, bt = function(tt) {
              let {
                kind: pt,
                site: ht,
                fatal: Lt,
                details: Rt
              } = tt;
              if ("crash" !== pt) return;
              return {
                ...Rt,
                site: ht,
                fatal: String(Lt)
              }
            }(tt), kt = () => {
              void 0 === bt ? At(ft, Tt, et) : At(ft, Tt, et, bt)
            };
            lp(Ut) ? (0, Gt.b)(kt) : kt()
          }));
          Lt && xp((() => {
            Kp(tt, pt)
          }))
        }(Ot, kt, mt, void 0 !== tt.countAs)), Ut) {
        var Kt;
        const pt = null !== (Kt = tt.screen) && void 0 !== Kt ? Kt : {
          text: (0, Ft.i)(Ot, !0),
          reload: !0,
          stillBlocked: null
        };
        xp((() => {
          qp(pt)
        }))
      }
      return Ot
    }

    function Zp(tt) {
      Hp("counts", (async () => {
        const {
          peekVisitSessionId: pt
        } = await Promise.resolve().then((() => ht(1036)));
        null !== pt() && (await tt(), Xp = !0)
      }))
    }

    function yp() {
      Promise.all([Promise.resolve().then((() => ht(1036))), ht.e(245).then((() => ht(37208)))]).catch((tt => {
        console.warn(`${wt} the counts' modules didn't load ahead`, tt)
      }))
    }

    function Np(tt) {
      gp.has(tt.errorKind) || (gp.add(tt.errorKind), Zp((async () => {
        const {
          reportClientError: pt
        } = await Promise.resolve().then((() => ht(2215)));
        pt(tt.errorKind, tt.error, tt.code, !0, void 0, tt.fields)
      })))
    }

    function wp(tt, pt) {
      Hp("render_lost", (async () => {
        const [{
          reportClientError: Lt
        }, {
          CAPPED_COUNTS_VISIT_CAP: Rt
        }] = await Promise.all([Promise.resolve().then((() => ht(2215))), ht.e(245).then((() => ht(37208)))]);
        Lt("render_lost", pt, tt, !0, Rt)
      }))
    }

    function xp(tt) {
      try {
        tt()
      } catch (pt) {
        try {
          console.warn(`${wt} could not send a report`, pt)
        } catch {}
      }
    }

    function Hp(tt, pt) {
      try {
        const ht = pt().catch((pt => {
          console.warn(`${wt} could not send the report to ${tt}`, pt)
        })).finally((() => {
          Fp.delete(ht)
        }));
        Fp.add(ht)
      } catch (ht) {
        console.warn(`${wt} could not send the report to ${tt}`, ht)
      }
    }
    async function Vp(tt) {
      let pt;
      (0, Tt.i)();
      const ht = new Promise((ht => {
        pt = setTimeout(ht, tt)
      }));
      await Promise.race([cp(), ht]), clearTimeout(pt)
    }
    async function cp() {
      if (await Promise.allSettled([...Fp]), Xp) try {
        const {
          flushClientAnalyticsEvents: tt
        } = await Promise.resolve().then((() => ht(1815)));
        await tt()
      } catch (tt) {
        console.warn(`${wt} could not send the counts`, tt)
      }
    }
    async function zp() {
      for (; Fp.size > 0;) await Promise.allSettled([...Fp])
    }

    function ap() {
      dp.clear(), Wp = 0, Xp = !1, Tp = 0, Op.clear(), Pp = 0, gp.clear(), (0, rt.y)()
    }

    function Ep(tt) {
      const pt = "object" === typeof tt && null !== tt ? tt.type : tt;
      return "string" !== typeof pt ? "sky not named" : `sky ${JSON.stringify(Array.from(pt).slice(0,kp).join(""))}`
    }

    function Sp(tt, pt, ht, Lt) {
      Pp += pt;
      for (const {
          code: Ut,
          detail: Gt
        }
        of tt) {
        var Rt, At, bt;
        const tt = (0, Ot.Zd)(Ut),
          pt = (0, rt.i)(Ut, Gt),
          et = (0, rt.p)(Ut, Gt),
          kt = pt ? "CORE-RenderLinkPending" : null !== et ? (0, rt.o)(et) : `CORE-${tt}`,
          mt = (0, rt.b)(Ut, Gt),
          Tt = null === Lt || void 0 === Lt ? void 0 : Lt(Ut, Gt),
          Kt = void 0 !== (null === mt || void 0 === mt ? void 0 : mt.gpuDetails),
          it = Kt ? null === (Rt = (0, It.x)()) || void 0 === Rt ? void 0 : Rt.renderer : void 0,
          qt = Kt ? ` ${(0,rt.q)()}` : "",
          ot = Array.from([it && `gpu ${(0,ft.d)(it)}`, Tt].filter(Boolean).join("; ")).slice(0, ep).join(""),
          Qt = `core error ${tt}${null!==(At=null===mt||void 0===mt?void 0:mt.words)&&void 0!==At?At:""}${qt}${ot?`: ${ot}`:""}`,
          Yt = {
            errorCode: String(Ut),
            detail: String(Gt),
            droppedBefore: String(Pp),
            wasmBuild: ht.wasm,
            clientVersion: ht.client,
            ...null === mt || void 0 === mt ? void 0 : mt.gpuDetails,
            ...th(Ut, Gt)
          };
        (0, rt.n)(Ut, Gt) ? xp((() => {
          console.info(`${wt} coreError ${kt}: ${Qt} (not sent: a session's underwater twins note, no failure)`, Yt)
        })): null !== mt && (0, rt.v)(mt) ? xp((() => {
          console.warn(`${wt} coreError ${kt}: ${Qt} (not sent: the session's render warnings of its kind went)`, Yt)
        })) : Jp(Ut) ? xp((() => {
          console.warn(`${wt} coreError ${kt}: ${Qt} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Yt)
        })) : vp({
          kind: pt || "recovered" === et ? "recovered" : hh(Ut, Gt),
          code: kt,
          site: xt,
          fatal: !1,
          message: Qt,
          details: Yt,
          instance: null !== (bt = null === mt || void 0 === mt ? void 0 : mt.instance) && void 0 !== bt ? bt : ph(Ut, Gt)
        })
      }
    }

    function Jp(tt) {
      if (tt !== Ot.F.AudioUnknownSound && tt !== Ot.F.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: pt,
        lobbyName: ht
      } = (0, bt.d)();
      return null !== pt && (!!(0, Lt.j)(pt) || tt === Ot.F.AudioUnknownSound && (0, Rt.k)(pt, ht))
    }

    function th(tt, pt) {
      if (tt !== Ot.F.RenderDeviceLost) return;
      const ht = pt >>> Ot.N.LINKS_IN_FLIGHT_SHIFT & Ot.N.LINKS_IN_FLIGHT_MAX,
        Lt = pt >>> Ot.N.OLDEST_LINK_SHIFT & Ot.N.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(ht),
        oldestLinkMs: String(Lt * Ot.N.OLDEST_LINK_UNIT_MS)
      }
    }

    function ph(tt, pt) {
      return tt === Ot.F.RenderDeviceLost && 0 !== (pt & Ot.N.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function hh(tt, pt) {
      return tt === Ot.F.JobsHeapGaveUp ? "meshHeap" : (0, rt.j)(tt, pt) ? "linksReadAfterView" : (0, rt.e)(tt, pt) ? "linkCensus" : "coreError"
    }

    function Lh(tt) {
      return (0, vt.o)(tt instanceof Zt.d ? tt.trap : tt, dt.A, dt._)
    }

    function Rh(tt, pt, ht) {
      return bh(tt, pt, ht, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Ah(tt, pt, ht) {
      return bh(tt, pt, ht, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function bh(tt, pt, ht, Lt, Rt) {
      let {
        memoryDetails: At = {},
        memoryStep: bt
      } = Lt;
      const {
        code: Ut,
        details: Gt,
        message: et
      } = (0, Dt.P)(tt, pt), kt = [];
      Object.assign(Gt, (0, yt.c)(tt.error)), null !== ht && (Gt.trapKind = ht.kind, null !== ht.panic && (Gt.panic = (0, vt.l)(ht.panic)), ht.refusedBytes > 0 && (Gt.refusedAllocation = String(ht.refusedBytes)), kt.push((0, vt.q)(ht.kind, ht.refusedBytes))), void 0 !== bt && kt.push(`memory=${bt}`);
      const mt = tt.error instanceof Uh;
      return vp({
        kind: "crash",
        code: Ut,
        site: tt.site,
        fatal: Rt,
        message: [...kt, et].join("; "),
        details: {
          ...Gt,
          ...At,
          ...void 0 === bt ? {} : {
            memoryStep: bt
          }
        },
        error: tt.error,
        screen: mt ? eh("graphicsLost") : void 0
      })
    }
    class Uh extends Error {}

    function Gh(tt, pt, ht) {
      return vp({
        kind: "unsupported",
        code: pt,
        site: Ht,
        fatal: !0,
        message: ht,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: tt,
          status: pt
        },
        screen: eh(tt)
      })
    }

    function eh(tt) {
      const pt = (0, At.t)(ot.siteUsed),
        ht = (0, Ft.t)(tt, pt),
        Lt = "noContext" === tt || "graphicsLost" === tt ? (0, Ft.n)(tt, pt) : null;
      return {
        text: ht,
        reload: "general:tryAgain" === ht.confirm,
        stillBlocked: Lt
      }
    }

    function kh(tt, pt, ht) {
      return vp({
        kind: "recovered",
        code: "reprobed" === tt ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Ht,
        fatal: !1,
        message: ht,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: pt,
          step: tt
        }
      })
    }
    const mh = 9;

    function Th(tt) {
      const pt = "recovered" === tt.outcome ? "recovered" : "gave_up",
        ht = "load" === tt.step ? `wasm_load_${pt}${tt.oom?"_oom":""}` : `no_context_${pt}`;
      return "recovered" === tt.outcome ? `${ht}_t${Math.min(tt.tries,mh)}` : "load" === tt.step ? `${ht}_${tt.stage}` : ht
    }

    function Oh(tt) {
      const {
        step: pt,
        outcome: ht,
        tries: Lt,
        detail: Rt,
        details: At = {}
      } = tt, bt = "load" === tt.step ? {
        stage: tt.stage,
        ...tt.oom ? {
          oom: "true"
        } : {}
      } : {};
      return vp({
        kind: "recovered",
        code: Th(tt),
        site: Ht,
        fatal: !1,
        message: Rt,
        details: {
          ...At,
          step: pt,
          outcome: ht,
          tries: String(Lt),
          ...bt
        }
      })
    }

    function rh(tt) {
      return vp({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Up,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: tt.join(",")
        }
      })
    }

    function fh(tt) {
      return vp({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Ht,
        fatal: !1,
        message: tt
      })
    }
    const Kh = "reload=wasm";

    function ih(tt, pt, ht) {
      return vp({
        kind: "unsupported",
        code: pt,
        site: Ht,
        fatal: !1,
        message: [Kh, ht].join("; "),
        details: {
          cause: tt,
          status: pt,
          fallback: "wasmReload"
        }
      })
    }

    function qh() {
      const {
        code: tt,
        message: pt
      } = nt.c;
      return vp({
        kind: "unstreamedLoad",
        code: tt,
        site: Ht,
        fatal: !1,
        message: pt
      })
    }
    class oh extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Ih(tt) {
      return tt instanceof lt.m ? 0 === tt.code ? "JOIN-matchmake" : `JOIN-${tt.code}` : tt instanceof lt.e ? 0 === tt.code ? `JOIN-${tt.stage}` : `JOIN-${tt.stage}-${tt.code}` : tt instanceof jt.d ? "JOIN-gameCode" : tt instanceof oh ? "JOIN-turnstilePage" : tt instanceof lt.x ? "JOIN-trafficCheck" : tt instanceof Yt.i ? "JOIN-timeout" : "JOIN-network"
    }

    function Qh(tt, pt) {
      const ht = (0, yt.i)(tt),
        Lt = {
          wasmBuild: pt.wasm,
          clientVersion: pt.client
        },
        Rt = tt instanceof oh ? {
          text: (0, Ft.p)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        At = (0, Xt.f)(tt),
        bt = "expected" !== At;
      return vp({
        kind: "join",
        code: Ih(tt),
        site: Vt,
        fatal: !0,
        message: ht,
        details: Lt,
        error: tt,
        screen: Rt,
        toTransport: bt,
        instance: At
      })
    }

    function Yh(tt, pt, ht) {
      var Lt;
      const Rt = (0, Xt.f)(tt),
        At = {
          cause: (tt instanceof lt.e || tt instanceof lt.m) && null !== (Lt = tt.serverText) && void 0 !== Lt ? Lt : "",
          sinceJoinStart: (0, Qt.e)(ht.sinceJoinStartMs),
          game: ht.game,
          ...(0, Qt.m)(),
          wasmBuild: pt.wasm,
          clientVersion: pt.client
        };
      return vp({
        kind: "pageJoin",
        code: Ih(tt),
        site: Vt,
        fatal: !1,
        message: (0, yt.i)(tt),
        details: At,
        error: tt,
        toTransport: "unrecognised" === Rt,
        instance: Rt
      })
    }
    const Bh = {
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

    function Dh(tt, pt) {
      let {
        unused: ht,
        answered: Lt,
        QV: Rt
      } = tt;
      const {
        code: At,
        message: bt
      } = Bh[ht], Ut = {
        unused: ht,
        answered: String(Lt),
        QV: String(Rt),
        wasmBuild: pt.wasm,
        clientVersion: pt.client
      };
      return vp({
        kind: "seat",
        code: At,
        site: Vt,
        fatal: !1,
        message: bt,
        details: Ut
      })
    }

    function Mh(tt, pt, ht) {
      var Lt;
      let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Lt = tt.name) && void 0 !== Lt ? Lt : String(tt.code);
      const At = {
          closeCode: String(tt.code),
          recognised: String(null !== tt.name),
          closeReason: ht.closeReason,
          sinceJoined: (0, Qt.e)(ht.sinceJoinedMs),
          game: ht.game,
          ...(0, Qt.m)(),
          wasmBuild: pt.wasm,
          clientVersion: pt.client
        },
        bt = null === tt.name && !(0, Qt.h)(tt.code);
      return vp({
        kind: "disconnect",
        code: Rt,
        site: ct,
        fatal: !1,
        message: "Left room",
        details: At,
        toTransport: bt
      })
    }

    function Ch(tt, pt) {
      const ht = {
        ...(0, Kt.s)(tt),
        wasmBuild: pt.wasm,
        clientVersion: pt.client
      };
      return vp({
        kind: "disconnect",
        code: `reconnect-${(0,Kt.r)(tt)}`,
        site: Vt,
        fatal: !1,
        message: "Reconnect failed",
        details: ht
      })
    }

    function jh(tt) {
      return tt.error instanceof Wt.h ? `MODEL-${tt.error.status}` : tt.error instanceof ut.q ? "MODEL-ring" : "MODEL-network"
    }

    function lh(tt, pt) {
      const ht = jh(tt),
        Lt = `model file ${tt.file} ${tt.startup?"(startup) ":""}could not load`,
        Rt = {
          file: String(tt.file),
          url: tt.url,
          wasmBuild: pt.wasm,
          clientVersion: pt.client
        };
      return vp({
        kind: tt.startup ? "model" : "modelLate",
        code: ht,
        site: zt,
        fatal: tt.startup,
        message: Lt,
        details: Rt,
        error: tt.error
      })
    }

    function Xh(tt, pt) {
      const ht = {
        wasmBuild: pt.wasm,
        clientVersion: pt.client
      };
      return vp({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Et,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: ht,
        error: tt
      })
    }

    function sh(tt, pt, ht) {
      const Lt = {
        delayMs: String(pt),
        wasmBuild: ht.wasm,
        clientVersion: ht.client
      };
      tt instanceof Wt.h && (Lt.status = String(tt.status));
      return vp({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Et,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Lt,
        error: tt
      })
    }

    function dh(tt, pt) {
      const ht = {
        wasmBuild: pt.wasm,
        clientVersion: pt.client
      };
      return vp({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Dt.H,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: ht,
        error: tt
      })
    }

    function Wh(tt, pt) {
      const ht = {
        wasmBuild: pt.wasm,
        clientVersion: pt.client
      };
      return vp({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: Lp,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: ht,
        error: tt
      })
    }

    function uh(tt, pt, ht, Lt) {
      const Rt = {
        wasmBuild: Lt.wasm,
        clientVersion: Lt.client
      };
      return vp({
        kind: "texturePackKeptOut",
        code: (0, mt.e)("wasm", tt, pt),
        site: Rp,
        fatal: !1,
        message: pt.detail,
        details: Rt,
        error: ht
      })
    }

    function Ph(tt, pt) {
      const {
        frames: ht,
        acks: Lt,
        mask: Rt,
        outcome: At
      } = tt, bt = {
        frames: String(ht),
        acks: String(Lt),
        mask: String(Rt),
        outcome: null !== At && void 0 !== At ? At : "resynced",
        wasmBuild: pt.wasm,
        clientVersion: pt.client
      };
      return vp({
        kind: "recovered",
        code: "rejoined" === At ? "CORE-eventOverflowRejoin" : "failed" === At ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: pp,
        fatal: !1,
        message: `the event buffer refused records in ${ht} frames`,
        details: bt
      })
    }

    function gh(tt, pt, ht) {
      return vp({
        kind: "recovered",
        code: "CORE-workerLost",
        site: tt,
        fatal: !1,
        message: `a ${tt} worker was lost`,
        details: {
          reason: pt,
          wasmBuild: ht.wasm,
          clientVersion: ht.client
        }
      })
    }

    function Fh(tt, pt, ht, Lt) {
      const Rt = {
          reason: tt,
          pageBuild: Lt.build,
          pageAgeMin: String(Math.floor(Lt.ageMs / 6e4)),
          wasmBuild: ht.wasm,
          clientVersion: ht.client
        },
        At = pt ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return vp({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Dt.H,
        fatal: !1,
        message: At,
        details: Rt
      })
    }

    function nh(tt, pt, ht) {
      const Lt = {
        wasmBuild: ht.wasm,
        clientVersion: ht.client
      };
      return vp({
        kind: "recovered",
        code: tt,
        site: Dt.p,
        fatal: !1,
        message: pt,
        details: Lt
      })
    }

    function vh(tt, pt) {
      const ht = {
        lastReason: tt,
        wasmBuild: pt.wasm,
        clientVersion: pt.client
      };
      return vp({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Dt.H,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: ht
      })
    }

    function Zh(tt, pt, ht) {
      return vp({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Dt.o,
        fatal: !1,
        message: `${(0,st.s)(tt)}: the session shed load`,
        details: {
          cause: tt,
          ...pt,
          wasmBuild: ht.wasm,
          clientVersion: ht.client
        }
      })
    }

    function yh(tt, pt, ht, Lt) {
      var Rt, At;
      return {
        game: tt,
        cause: pt,
        census: null === ht ? "none" : JSON.stringify(ht),
        gpu: null !== (Rt = null === (At = (0, It.x)()) || void 0 === At ? void 0 : At.renderer) && void 0 !== Rt ? Rt : "",
        browser: (0, rt.q)(),
        wasmBuild: Lt.wasm,
        clientVersion: Lt.client
      }
    }

    function Nh(tt, pt, ht, Lt) {
      const Rt = (0, rt.t)(),
        At = {
          ...yh(tt, pt, ht, Lt),
          renderWarned: String(Rt)
        },
        bt = `first view drew no whole terrain in ${Pt.i/1e3} s, ${pt}${Rt?", render warned":""}`;
      return vp({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Ap,
        fatal: !1,
        message: bt,
        details: At
      })
    }

    function wh(tt, pt, ht, Lt, Rt) {
      const At = {
          ...yh(tt, ht.cause, Lt, Rt),
          waitedMs: String(Math.round(pt.waitedMs)),
          visibleMs: String(Math.round(pt.visibleMs)),
          drawnMs: String(Math.round(pt.drawnMs)),
          frames: String(pt.frames),
          renderPending: String(ht.renderPending),
          viewWait: null === ht.wait ? "none" : ht.wait.slice(0, 6).join(",")
        },
        bt = (0, Mt.h)(pt, ht);
      return vp({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Ap,
        fatal: !1,
        message: bt,
        details: At
      })
    }

    function xh(tt, pt, ht, Lt) {
      var Rt, At;
      const bt = {
          game: tt,
          step: pt.step,
          end: pt.end,
          matchmaking: String(ht.matchmaking),
          pack: String(ht.pack),
          videoAd: ht.videoAd,
          stepVisibleMs: String(Math.round(pt.stepVisibleMs)),
          visibleMs: String(Math.round(pt.visibleMs)),
          stepWaitedMs: String(Math.round(pt.stepWaitedMs)),
          waitedMs: String(Math.round(pt.waitedMs)),
          hides: String(pt.hides),
          seenMs: String(Math.round(pt.seenMs)),
          rafs: String(pt.rafs),
          timers: String(pt.timers),
          timerGapMs: String(Math.round(pt.timerGapMs)),
          gpu: null !== (Rt = null === (At = (0, It.x)()) || void 0 === At ? void 0 : At.renderer) && void 0 !== Rt ? Rt : "",
          browser: (0, rt.q)(),
          wasmBuild: Lt.wasm,
          clientVersion: Lt.client
        },
        Ut = (0, Ct.d)(pt, ht);
      return vp({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: Ap,
        fatal: !1,
        message: Ut,
        details: bt
      })
    }

    function Hh(tt, pt, ht, Lt, Rt) {
      const At = (0, it.d)(),
        bt = (0, it.c)(tt, pt, ht, Lt, At),
        Ut = {
          gpuModel: At,
          wasmBuild: Rt.wasm,
          clientVersion: Rt.client
        };
      return vp({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: bp,
        fatal: !1,
        message: bt,
        details: Ut
      })
    }

    function Vh(tt, pt, ht) {
      return vp({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: tt,
        fatal: !1,
        message: `a ${tt} worker did not start`,
        details: {
          waitedMs: String(Math.round(pt)),
          wasmBuild: ht.wasm,
          clientVersion: ht.client
        }
      })
    }

    function ch(tt, pt, ht) {
      return vp({
        kind: "recovered",
        code: "CORE-replayFault",
        site: tt,
        fatal: !1,
        message: `the replay's ${tt} failed`,
        details: {
          wasmBuild: ht.wasm,
          clientVersion: ht.client
        },
        error: pt
      })
    }

    function zh(tt, pt) {
      const ht = {
          wasmBuild: pt.wasm,
          clientVersion: pt.client
        },
        Lt = tt instanceof Error ? tt.message : String(tt);
      return vp({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Gp,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: ht,
        instance: Lt,
        error: tt
      })
    }
    const ah = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Eh(tt) {
      if (0 === tt) return "none";
      const pt = [60, 600, 3600].find((pt => tt < pt));
      return void 0 === pt ? "ge3600" : `lt${pt}`
    }

    function Sh(tt, pt) {
      return null === tt ? "unbound" : (0, qt.g)(pt - tt)
    }

    function Jh(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (tt & Ot.N.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (tt & Ot.N.LINKS_RUNNING) ? "links running" : "", `frames ${(0,ft.d)(Eh(tt&Ot.N.FRAMES))}`, `up ${(0,ft.d)(Sh(pt,ht))}`].filter(Boolean).join(", ")
    }

    function tL(tt, pt, ht) {
      const Lt = "lost" === pt && void 0 !== ht ? ` (${ht})` : "";
      return `the ${tt} ${ah[pt]}${Lt}`
    }
    const pL = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function hL(tt, pt, ht, Lt) {
      var Rt;
      let {
        restoreLost: At = !1,
        adapterRemembered: bt = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Ut = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Gt = null === ht || void 0 === ht ? void 0 : ht.message,
        et = "pipeline_failed" === pt ? pt : ht instanceof Bt.g ? "timeout" : (0, qt.m)("frames_refused" === pt, "string" === typeof Gt ? Gt : ""),
        kt = null === Lt.boundAtMs ? "unbound" : `up${(0,qt.f)(Ut-Lt.boundAtMs)}`,
        mt = null === Lt.adapter ? "no adapter" : (0, qt.k)(Lt.adapter),
        Tt = `${!0===Lt.indirectHangs?" ih":""}${!0===Lt.restoresSkipped?" nr":""}${At?" rl":""}${bt?" ar":""}`,
        Ot = `${et} ${(0,Bt.h)()?"hidden":"visible"} ${kt}${Tt} ${mt}`;
      if ("webgpu" !== tt || "lost" !== pt && "frames_refused" !== pt) return {
        detail: Ot,
        count: void 0
      };
      return {
        detail: Ot,
        count: {
          errorKind: "render_lost",
          error: new Error(Ot),
          code: (0, qt.u)(et, null !== (Rt = Lt.boundAtMs) && void 0 !== Rt ? Rt : Ut, Ut).code,
          fields: {
            renderBackend: Nt.d.webgpu
          }
        }
      }
    }

    function LL(tt, pt, ht) {
      const {
        count: Lt
      } = hL("webgpu", tt, pt, ht);
      void 0 !== Lt && Np(Lt)
    }
    const RL = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function AL(tt) {
      var pt;
      return null !== (pt = tt instanceof Error ? tt.reason : void 0) && void 0 !== pt ? pt : ""
    }

    function bL(tt, pt, Lt) {
      var Rt, At, bt, Ut, Gt;
      let {
        from: kt,
        cause: mt = "lost",
        restoreLost: Tt = !1,
        adapterRemembered: Ot = !1,
        error: Kt,
        context: it = pL,
        session: It = RL
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Yt,
        count: Bt
      } = hL(tt, mt, Kt, it, {
        restoreLost: Tt,
        adapterRemembered: Ot
      }, Qt), Dt = {
        reloadFrom: null !== kt && void 0 !== kt ? kt : "",
        losses: String(pt),
        cause: mt,
        detail: Yt,
        vendor: null !== (Rt = null === (At = it.adapter) || void 0 === At ? void 0 : At.vendor) && void 0 !== Rt ? Rt : "",
        architecture: null !== (bt = null === (Ut = it.adapter) || void 0 === Ut ? void 0 : Ut.architecture) && void 0 !== bt ? bt : "",
        indirectHangs: String(it.indirectHangs),
        restoresSkipped: String(it.restoresSkipped),
        restoreLost: String(Tt),
        adapterRemembered: String(Ot),
        lossReason: AL(Kt),
        samples: String(It.samples),
        sunShadows: String(It.sunShadows),
        renderDistance: String(It.renderDistance),
        gpuFamily: null !== (Gt = (0, et.c)()) && void 0 !== Gt ? Gt : "",
        browser: (0, rt.q)(),
        siteUsed: ot.siteUsed,
        wasmBuild: Lt.wasm,
        clientVersion: Lt.client
      }, Mt = "webgpu" !== tt && void 0 !== kt ? function(tt, pt, ht, Lt) {
        return `: ${tt}, ${pt?"restore lost":"not restored"}, up ${(0,ft.d)(Sh(ht,Lt))}`
      }(kt, Tt, it.boundAtMs, Qt) : "", Ct = `${tL(tt,mt)}${Mt}`, jt = vp({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Jt,
        fatal: !1,
        message: Ct,
        details: Dt,
        error: Kt,
        countAs: Bt
      });
      return Hp("ga", (async () => {
        const {
          logError: pt
        } = await Promise.resolve().then((() => ht(5349))), Lt = `${qt.e["webgpu"===tt?"WebGPU":"WebGL2"]}\n Error: ${Yt}`;
        pt("warning", Lt), pt("error", Lt)
      })), jt
    }

    function UL(tt, pt) {
      var ht, Lt;
      const Rt = null === tt.name ? "TEXTURE-sources" : null === tt.url ? "TEXTURE-nourl" : tt.error instanceof gt.e ? `TEXTURE-${tt.error.status}` : "TEXTURE-network",
        At = null === tt.name ? "terrain textures could not load" : `terrain texture ${tt.name} could not load`,
        bt = {
          texture: null !== (ht = tt.name) && void 0 !== ht ? ht : "",
          url: null !== (Lt = tt.url) && void 0 !== Lt ? Lt : "",
          wasmBuild: pt.wasm,
          clientVersion: pt.client
        };
      return vp({
        kind: "terrainTexture",
        code: Rt,
        site: Dt.E,
        fatal: !1,
        message: At,
        details: bt,
        error: tt.error
      })
    }
    const GL = {
      previewAnimations: {
        site: tp,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: hp,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function eL(tt, pt, ht, Lt) {
      const {
        site: Rt,
        prefix: At,
        name: bt
      } = GL[tt], {
        stage: Ut,
        error: Gt
      } = ht;
      return vp({
        kind: tt,
        code: "decode" === Ut ? null === Gt ? `${At}-decode` : `${At}-trap` : Gt instanceof Wt.h ? `${At}-${Gt.status}` : `${At}-network`,
        site: Rt,
        fatal: !1,
        message: "decode" === Ut ? `${bt} did not decode` : `${bt} could not load`,
        details: {
          url: pt,
          wasmBuild: Lt.wasm,
          clientVersion: Lt.client
        },
        error: Gt
      })
    }
    const kL = "staleBuild";

    function mL(tt, pt, ht) {
      const Lt = {
          failedSite: tt.site,
          url: tt.url,
          from: tt.from,
          sameBuild: String(tt.from === pt),
          reloadMs: String(Math.max(0, Date.now() - tt.at)),
          wasmBuild: ht.wasm,
          clientVersion: ht.client
        },
        Rt = `reloaded into a newer build after ${tt.site} failed to load: ${tt.error}`;
      return vp({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: kL,
        fatal: !1,
        message: Rt,
        details: Lt
      })
    }
  },
  40076: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      i: () => Rt,
      l: () => bt,
      o: () => Gt
    });
    var Lt = ht(7145);
    const Rt = 3e4,
      At = 900;

    function bt(tt, pt) {
      const ht = null === tt ? 0 : pt - tt;
      return ht <= At ? ht : 0
    }
    class Ut {
      constructor(tt) {
        this.Km = tt, this.waitedMs = 0, this.lastMs = null
      }
      frame(tt, pt) {
        return !!pt || (this.waitedMs += bt(this.lastMs, tt), this.lastMs = tt, !(this.waitedMs < Rt) && (this.Km(), !0))
      }
    }

    function Gt(tt, pt) {
      return 0 === (tt & Lt.Z.ChunkRequested) ? "no_chunk_request" : 0 === (tt & Lt.Z.ChunkStored) ? "chunk_not_stored" : 0 === (tt & Lt.Z.MeshLanded) ? "not_meshed" : null === pt ? "no_frame_drawn" : 0 === pt.terrainParts ? "no_terrain_parts" : pt.terrainCompiling > 0 ? "terrain_compiling" : pt.terrainOpaque + pt.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  40072: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      f: () => bt,
      g: () => mt,
      h: () => kt,
      k: () => et
    });
    var Lt = ht(856),
      Rt = ht(40076);
    const At = ["view", "startup", "skipped"];

    function bt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
      return 0 === tt.clientWidth || 0 === tt.clientHeight || 0 === pt.width || 0 === pt.height
    }

    function Ut(tt) {
      if (null === tt) return "none";
      const [pt, ht, Lt, Rt] = tt, At = [
        ["link", pt],
        ["terrain", ht],
        ["held", Lt],
        ["other", Rt]
      ];
      let bt = "none",
        Ut = 0;
      for (const [Gt, et] of At) et > Ut && (bt = Gt, Ut = et);
      return bt
    }
    class Gt {
      constructor(tt) {
        this.gap = tt, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(tt, pt) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = tt, pt || this.pageShown(tt))
      }
      pageShown(tt) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = tt, this.gap.restart(tt))
      }
      animationFrame(tt, pt, ht) {
        !this.open || null === this.visibleFromMs || tt <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === pt ? this.gap.paced() : "skipped" === pt ? this.undrawn.skipped++ : "none" === pt && this.undrawn[ht ? "startup" : "view"]++)
      }
      frame(tt) {
        this.open && (this.drawnMs += (0, Rt.l)(this.lastFrameMs, tt), this.lastFrameMs = tt, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(tt, pt) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const ht = null === this.visibleFromMs ? null : this.gap.words(!1, pt);
        return this.gap.stop(), {
          end: tt,
          waitedMs: Math.max(pt - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(pt - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: ht
        }
      }
    }

    function et(tt) {
      return tt < 5e3 ? "brief" : tt < 15e3 ? "short" : tt < 6e4 ? "long" : "very_long"
    }

    function kt(tt, pt) {
      var ht, Lt;
      const Rt = [...null === tt.page ? [] : tt.page.split(" "), ...At.filter((pt => tt.undrawn[pt] > 0)).map((tt => `undrawn:${tt}`)), ...pt.canvasEmpty ? ["canvas:empty"] : []];
      return mt([
        ["", `first view unshown, ${pt.cause}, ended ${tt.end}`],
        [", ", 0 === tt.visibleMs ? "visible none" : `visible ${et(tt.visibleMs)}`],
        [", ", 0 === tt.frames ? "no frames" : `drew ${et(tt.drawnMs)}`], ...Rt.map(((tt, pt) => [0 === pt ? ", " : " ", tt])), [", ", `waited ${et(tt.waitedMs)}`],
        [", ", pt.bound ? "bound" : "unbound"], ...pt.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", pt.startupLoaded ? "startup in" : "startup out"],
        [", ", pt.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Ut(pt.wait)}${(null!==(ht=null===(Lt=pt.wait)||void 0===Lt?void 0:Lt[4])&&void 0!==ht?ht:0)>0?" gapped":""}`]
      ])
    }

    function mt(tt) {
      let pt = "";
      for (const [ht, Rt] of tt) {
        const tt = pt + ht + Rt;
        if (tt.length > Lt.X) break;
        pt = tt
      }
      return pt
    }
  },
  40094: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      h: () => it,
      k: () => ft,
      n: () => Kt,
      o: () => Tt,
      q: () => Ot,
      t: () => kt,
      v: () => mt,
      w: () => rt
    });
    class Lt extends Error {
      constructor(tt) {
        super(`the join's code did not load: ${tt instanceof Error?tt.message:String(tt)}`, {
          cause: tt
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === tt || void 0 === tt ? void 0 : tt.request
      }
    }
    let Rt = null,
      At = null,
      bt = null;
    const Ut = [];
    let Gt = null;

    function et(tt, pt) {
      try {
        tt(pt)
      } catch (ht) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", ht)
      }
    }

    function kt() {
      return Gt
    }

    function mt(tt) {
      Ut.push(tt), null !== Gt && et(tt, Gt)
    }

    function Tt(tt) {
      return Rt ??= Promise.all([ht.e(94), ht.e(127), ht.e(97), ht.e(180), ht.e(101), ht.e(251), ht.e(289), ht.e(280), ht.e(125), ht.e(105), ht.e(104), ht.e(146), ht.e(346), ht.e(275), ht.e(347), ht.e(250), ht.e(55), ht.e(188), ht.e(118), ht.e(232), ht.e(147), ht.e(348), ht.e(78)]).then((() => ht(46674))).then((pt => {
        pt.loadAudio(tt), Gt = pt;
        for (const tt of Ut) et(tt, pt);
        return pt
      })).catch((tt => {
        throw Rt = null, tt
      })), Rt
    }
    async function Ot(tt, pt) {
      try {
        const ht = await Tt(tt);
        await ht.loadClientGame(pt)
      } catch (ht) {
        throw new Lt(ht)
      }
    }

    function rt(tt, pt) {
      At = {
        running: tt,
        shell: pt
      }
    }

    function ft() {
      return bt
    }
    async function Kt(tt) {
      const pt = At;
      if ((null === pt || void 0 === pt ? void 0 : pt.running) !== tt) throw new Error("the core's session has ended");
      const ht = await Tt(pt.shell.audio).catch((tt => {
        throw new Lt(tt)
      }));
      if (null !== bt) return bt;
      if (At !== pt || tt.isStopped) throw new Error("the core stopped while the game code loaded");
      if (bt = ht.startGameHost(tt, pt.shell), null === bt) throw new Error("the core's shared tables didn't read, so the game can't start");
      return bt
    }

    function it() {
      null !== bt && (null !== Gt ? Gt.endGameHost(bt) : bt.closeGame()), bt = null, At = null
    }
  },
  39949: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    const Lt = {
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
  39958: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      g: () => bt,
      i: () => Rt,
      k: () => At
    });
    const Lt = 1e4;

    function Rt(tt) {
      return tt instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(tt.message)
    }

    function At(tt) {
      return tt instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(tt.message)
    }
    class bt {
      constructor(tt) {
        var pt, ht;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = tt => {
          var pt;
          tt.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (pt = this.wake) || void 0 === pt || pt.call(this)
        }, this.onRestored = () => {
          var tt;
          this.restoredSeen = !0, null === (tt = this.wake) || void 0 === tt || tt.call(this)
        };
        const Lt = tt;
        this.target = "function" === typeof(null === Lt || void 0 === Lt ? void 0 : Lt.addEventListener) && "function" === typeof Lt.removeEventListener ? Lt : null, null === (pt = this.target) || void 0 === pt || pt.addEventListener("webglcontextlost", this.onLost), null === (ht = this.target) || void 0 === ht || ht.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const tt = Date.now();
        return new Promise((pt => {
          let ht = null;
          const Rt = tt => {
              this.wake = null, null !== ht && clearTimeout(ht), pt(tt)
            },
            At = () => {
              if (this.restoredSeen) return void Rt("restored");
              null !== ht && clearTimeout(ht);
              const pt = Date.now() - tt,
                bt = this.lossSeen ? Lt : 1e3;
              pt >= bt ? Rt(this.lossSeen ? "not_restored" : "no_loss_event") : ht = setTimeout(At, bt - pt)
            };
          this.wake = At, At()
        }))
      }
      stop() {
        var tt, pt;
        this.wake = null, null === (tt = this.target) || void 0 === tt || tt.removeEventListener("webglcontextlost", this.onLost), null === (pt = this.target) || void 0 === pt || pt.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  39968: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      e: () => Gt,
      i: () => et,
      k: () => mt,
      n: () => Ot,
      p: () => Tt
    });
    var Lt = ht(914),
      Rt = ht(97);
    const At = 1,
      bt = 2,
      Ut = 3,
      Gt = 4,
      et = 8,
      kt = 16,
      mt = 32;

    function Tt(tt, pt) {
      return 0 === pt ? tt : (null !== tt && void 0 !== tt ? tt : 0) | pt
    }

    function Ot(tt) {
      var pt;
      const ht = (0, Rt.pageOperatingSystem)();
      return null !== (pt = function(tt, pt, ht, Lt) {
        if ("android" === pt && !ht) return "flush" === Lt ? "webgl" === tt ? At : void 0 : "pause_compiles" !== Lt || "webgl" !== tt && "webgpu" !== tt ? void 0 : bt
      }(tt, ht, (0, Rt.isMobileApp)(), Lt.c.android_held_frames_v1)) && void 0 !== pt ? pt : function(tt, pt, ht) {
        return "windows" !== pt || "webgl" !== tt && "webgpu" !== tt || "capped" !== ht ? void 0 : Ut
      }(tt, ht, Lt.c.cpu_warm_links_v1)
    }
  },
  40102: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => Ut,
      e: () => et,
      g: () => At,
      j: () => bt,
      l: () => Rt,
      m: () => Ot,
      p: () => kt,
      r: () => Gt,
      t: () => Tt,
      x: () => mt
    });
    var Lt = ht(2256);
    const Rt = new Uint8Array([12]),
      At = 2e3,
      bt = 257;

    function Ut(tt) {
      const pt = new Uint8Array(4);
      return new DataView(pt.buffer).setUint32(0, tt, !0), pt
    }
    class Gt extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class et extends Error {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(tt), this.stage = pt, this.code = ht, this.serverText = Lt, this.socketOpened = Rt, this.name = "JoinError"
      }
    }
    class kt extends Error {
      constructor(tt) {
        super(tt), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class mt extends Error {
      constructor(tt) {
        super((0, Lt.i)(tt), {
          cause: tt
        }), this.name = "TrafficCheckError"
      }
    }
    class Tt extends Error {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(tt, {
          cause: ht
        }), this.networkLost = pt, this.httpStatus = Lt, this.name = "SeatRequestError"
      }
    }
    class Ot extends Error {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(tt), this.code = pt, this.serverText = ht, this.name = "MatchmakeError"
      }
    }
  },
  40110: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ot,
      f: () => Tt,
      j: () => rt
    });
    var Lt = ht(4455),
      Rt = ht(3122),
      At = ht(40116),
      bt = ht(8860),
      Ut = ht(40122),
      Gt = ht(40102),
      et = ht(40127);
    const kt = "seat reservation expired.",
      mt = "early_leave";

    function Tt(tt) {
      if (tt instanceof bt.i) return "expected";
      if (tt instanceof Gt.t) return tt.networkLost ? "expected" : "unrecognised";
      if (tt instanceof Gt.e) {
        if ("closed" === tt.stage && (0 === tt.code || (0, Rt.h)(tt.code))) return "expected";
        if ("roomError" === tt.stage && (tt.serverText === kt || tt.serverText === mt)) return "expected"
      }
      return tt instanceof Gt.e || tt instanceof Gt.m ? null === (0, Ut.e)(tt.code).name ? "unrecognised" : "known" : (0, Lt.f)(tt) ? "expected" : tt instanceof Gt.x || tt instanceof et.e ? "known" : "unrecognised"
    }

    function Ot(tt) {
      return tt instanceof bt.i ? "timedOut" : "expected" !== Tt(tt) || (0, Lt.f)(tt) || tt instanceof Gt.e && 1001 === tt.code ? void 0 : "failed"
    }

    function rt(tt) {
      return tt instanceof Gt.e && "attach" !== tt.stage ? (0, At.c)(tt, "closed" !== tt.stage || tt.socketOpened ? "socket" : "socket_unopened") : tt instanceof Gt.t ? {
        at: "seat_lost",
        code: tt.httpStatus
      } : tt instanceof Gt.m || tt instanceof bt.i ? (0, At.c)(tt, tt instanceof bt.i ? tt.leg : "seat") : void 0
    }
  },
  40134: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      g: () => Tt,
      j: () => mt
    });
    var Lt = ht(39);
    const Rt = "wasmJoinWarm",
      At = 8,
      bt = 64;

    function Ut(tt) {
      return "number" === typeof tt && Number.isInteger(tt) && tt >= 0 && tt <= 4294967295
    }

    function Gt(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const {
        game: pt,
        codes: ht
      } = tt;
      return "string" === typeof pt && "" !== pt && Array.isArray(ht) && ht.every(Ut)
    }

    function et(tt) {
      const pt = tt.getItem(Rt);
      return Array.isArray(pt) ? pt.filter(Gt).slice(0, At) : []
    }

    function kt(tt) {
      var pt;
      const ht = et(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.g),
        Rt = null === tt ? ht[0] : ht.find((pt => pt.game === tt));
      return Uint32Array.from(null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.codes.slice(0, bt)) && void 0 !== pt ? pt : [])
    }

    function mt() {
      var tt, pt;
      return null !== (tt = null === (pt = et(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt.g)[0]) || void 0 === pt ? void 0 : pt.game) && void 0 !== tt ? tt : null
    }

    function Tt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt.g;
      const Gt = Array.from(pt).filter(Ut).slice(0, bt);
      if ("" === tt || 0 === Gt.length) return;
      const kt = et(ht).filter((pt => pt.game !== tt));
      ht.setItem(Rt, [{
        game: tt,
        codes: Gt
      }, ...kt].slice(0, At))
    }
  },
  40148: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      i: () => et,
      m: () => Ot,
      q: () => mt
    });
    var Lt = ht(3050),
      Rt = ht(7139),
      At = ht(40156),
      bt = ht(40161),
      Ut = ht(39677);
    const Gt = 395,
      et = 2147483648,
      kt = new Uint8Array(0);
    class mt extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Tt extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Ot {
      constructor(tt, pt, ht) {
        var Lt, Rt, bt, Ut;
        let Gt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = tt, this.build = pt, this.onFailure = ht, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.km = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (Lt = Gt.fetchFile) && void 0 !== Lt ? Lt : tt => (0, At.g)(tt), this.onWritten = null !== (Rt = Gt.onWritten) && void 0 !== Rt ? Rt : null, this.onTaken = null !== (bt = Gt.onTaken) && void 0 !== bt ? bt : null, this.onPackFileFailed = null !== (Ut = Gt.onPackFileFailed) && void 0 !== Ut ? Ut : null, this.startupLeft = new Set(tt.startup);
        for (const At of tt.startup) this.request(At)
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
      drawnUrl(tt) {
        return this.drawn.get(tt)
      }
      request(tt) {
        const pt = this.pending.get(tt);
        if (!0 === (null === pt || void 0 === pt ? void 0 : pt.ask)) return;
        const ht = this.Mm(tt, !0);
        ht.recheck = void 0 !== pt;
        const Lt = this.drawn.get(tt);
        if (void 0 !== Lt) return ht.held = !0, ht.recheck = !0, void this.fetch(tt, ht, Lt);
        this.fetchWanted(tt, ht)
      }
      async refresh() {
        const tt = ++this.refreshes,
          pt = new Set;
        for (const bt of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const tt of bt) 0 === (tt & At.f) && pt.add(tt);
        const ht = [...pt];
        let Lt;
        try {
          Lt = await Promise.all(ht.map((tt => this.wanted(tt))))
        } catch {
          return null
        }
        if (tt !== this.refreshes) return null;
        const Rt = {
          resent: 0,
          refetched: 0,
          delivered: ht.filter((tt => this.drawn.has(tt))).length
        };
        return ht.forEach(((tt, pt) => {
          const {
            url: ht,
            inPlaceOf: At
          } = Lt[pt], bt = this.pending.get(tt);
          if (void 0 !== bt) {
            if (bt.held || void 0 === bt.url) return void(bt.recheck = !0);
            if (bt.url === ht) return;
            Rt.refetched++;
            const pt = this.Mm(tt, bt.ask);
            return pt.recheck = bt.recheck, void this.fetch(tt, pt, ht, At)
          }
          const Ut = this.written.get(tt);
          void 0 === Ut ? this.drawn.get(tt) !== (null !== ht && void 0 !== ht ? ht : void 0) && (Rt.resent++, this.fetch(tt, this.Mm(tt, !1), ht, At)) : Ut.url !== (null !== ht && void 0 !== ht ? ht : "") && (Ut.attempt.recheck = !0)
        })), Rt
      }
      taken(tt, pt) {
        const ht = new Set,
          Lt = new Set;
        for (const Rt of Array.from(pt)) 0 === (Rt & et) ? ht.add(Rt) : Lt.add((Rt & ~et) >>> 0);
        for (const [Rt, At] of this.written) At.seq > tt || (this.written.delete(Rt), ht.has(At.seq) ? this.refusedFile(Rt, At) : this.takenFile(Rt, At, !At.empty && !Lt.has(At.seq)))
      }
      takenFile(tt, pt, ht) {
        const {
          attempt: Lt
        } = pt;
        if (ht) {
          var Rt;
          this.drawn.set(tt, pt.url), this.undrawn.delete(tt), void 0 !== Lt.inPlaceOf ? this.refusedPack.set(tt, Lt.inPlaceOf) : Lt.held || this.refusedPack.delete(tt), null === (Rt = this.onTaken) || void 0 === Rt || Rt.call(this, tt, !0);
          const ht = this.pending.get(tt);
          if (!0 === (null === ht || void 0 === ht ? void 0 : ht.held) && ht.url !== pt.url) {
            const ht = this.Mm(tt, !0);
            ht.held = !0, ht.recheck = !0, this.fetch(tt, ht, pt.url)
          }
        } else {
          var At;
          this.drawn.has(tt) || this.undrawn.add(tt), null === (At = this.onTaken) || void 0 === At || At.call(this, tt, !1)
        }
        Lt.recheck && this.resendIfChanged(tt)
      }
      refusedFile(tt, pt) {
        var ht, Lt;
        if (null === (ht = this.onTaken) || void 0 === ht || ht.call(this, tt, !1), this.refusedPack.set(tt, pt.url), this.pending.has(tt)) return void(null === (Lt = this.onPackFileFailed) || void 0 === Lt || Lt.call(this, tt, rt(pt.url)));
        const Rt = this.Mm(tt, pt.attempt.ask);
        Rt.recheck = pt.attempt.recheck, this.afterRefusal(tt, Rt, pt.url)
      }
      async afterRefusal(tt, pt, ht) {
        var Lt;
        let Rt;
        try {
          Rt = await this.wanted(tt)
        } catch (At) {
          return void(this.pending.get(tt) === pt && this.giveUp(tt, pt, ht, At))
        }
        this.pending.get(tt) === pt && (Rt.inPlaceOf !== ht ? pt.ask || (null !== (Lt = Rt.url) && void 0 !== Lt ? Lt : void 0) !== this.drawn.get(tt) ? this.fetch(tt, pt, Rt.url, Rt.inPlaceOf) : this.pending.delete(tt) : this.fallBack(tt, pt, ht, rt(ht)))
      }
      Mm(tt, pt) {
        const ht = {
          url: void 0,
          ask: pt,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(tt, ht);
        for (let Lt = this.ready.length - 1; Lt >= 0; Lt--) this.ready[Lt].file === tt && this.ready.splice(Lt, 1);
        return ht
      }
      async wanted(tt) {
        const pt = await this.files.url(tt);
        return null !== pt && this.refusedPack.get(tt) === pt ? {
          url: await this.files.shippedUrl(tt),
          inPlaceOf: pt
        } : {
          url: pt,
          inPlaceOf: void 0
        }
      }
      fetchWanted(tt, pt) {
        const ht = this.files.url(tt);
        ht instanceof Promise ? ht.then((ht => {
          this.fetchFound(tt, pt, ht)
        }), (ht => {
          this.pending.get(tt) === pt && this.giveUp(tt, pt, "", ht)
        })) : this.fetchFound(tt, pt, ht)
      }
      fetchFound(tt, pt, ht) {
        null !== ht && this.refusedPack.get(tt) === ht ? Promise.resolve(this.files.shippedUrl(tt)).then((Lt => {
          this.fetch(tt, pt, Lt, ht)
        }), (Lt => {
          this.pending.get(tt) === pt && this.giveUp(tt, pt, ht, Lt)
        })) : this.fetch(tt, pt, ht)
      }
      fetch(tt, pt, ht, Lt) {
        this.pending.get(tt) === pt && (pt.url = ht, pt.inPlaceOf = Lt, null !== ht ? this.load(tt, pt, ht) : this.buildFile(tt, pt, "", kt))
      }
      load(tt, pt, ht) {
        const Lt = this.km.get(tt);
        (null === Lt || void 0 === Lt ? void 0 : Lt.url) !== ht ? this.fetchFile(ht).then((Lt => {
          var Rt, At;
          this.pending.get(tt) === pt && (this.keptTotal += Lt.byteLength - (null !== (Rt = null === (At = this.km.get(tt)) || void 0 === At ? void 0 : At.glb.byteLength) && void 0 !== Rt ? Rt : 0), this.km.set(tt, {
            url: ht,
            glb: Lt
          }), this.buildFile(tt, pt, ht, Lt))
        }), (Lt => {
          this.pending.get(tt) === pt && this.fallBack(tt, pt, ht, Lt)
        })) : this.buildFile(tt, pt, ht, Lt.glb)
      }
      buildFile(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const bt = Lt.byteLength > 0 && (0, At.j)(ht) ? (tt | At.c) >>> 0 : tt;
        this.queueRecord(tt, pt, ht, Lt, this.build(bt, Lt), Rt)
      }
      queueRecord(tt, pt, ht, Lt, At, Ut) {
        At.then((At => {
          if (this.pending.get(tt) !== pt) return;
          if (Rt.t + (0, Rt.oe)(At.byteLength) > Rt.Kc) return void this.ringRefused(tt, pt, ht, new mt(`${ft(ht)}'s record is ${At.byteLength-bt.e} bytes, past the cmd ring's ${Rt.Kc}`), Ut);
          const Gt = {
            file: tt,
            url: ht,
            payload: At,
            glb: Lt,
            attempt: pt
          };
          Ut ? this.ready.unshift(Gt) : this.ready.push(Gt)
        }))
      }
      async fallBack(tt, pt, ht, Lt) {
        var Rt;
        let At = null,
          bt = Lt;
        try {
          At = await this.files.shippedUrl(tt)
        } catch (Ut) {
          bt = Ut
        }
        this.pending.get(tt) === pt && (null !== At && At !== ht ? (null === (Rt = this.onPackFileFailed) || void 0 === Rt || Rt.call(this, tt, Lt), pt.ask || this.drawn.get(tt) !== At ? (pt.url = At, pt.inPlaceOf = ht, this.load(tt, pt, At)) : this.pending.delete(tt)) : this.giveUp(tt, pt, ht, bt))
      }
      ringRefused(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, At.j)(ht) ? this.fallBack(tt, pt, ht, Lt): this.giveUp(tt, pt, ht, Lt, Rt)
      }
      giveUp(tt, pt, ht, Rt) {
        let At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: tt,
          url: ft(ht),
          error: Rt,
          startup: this.startupLeft.has(tt)
        }), pt.ask || !this.drawn.has(tt) ? (0, Lt.U)(Rt) ? this.queueRecord(tt, pt, ht, kt, Promise.resolve((0, bt.p)(tt, (0, Ut.i)(Rt))), At) : this.buildFile(tt, pt, ht, kt, At) : this.pending.delete(tt)
      }
      async resendIfChanged(tt) {
        var pt;
        if (0 !== (tt & At.f)) return;
        let ht;
        try {
          ht = await this.wanted(tt)
        } catch {
          return
        }(null !== (pt = ht.url) && void 0 !== pt ? pt : void 0) === this.drawn.get(tt) || this.pending.has(tt) || this.written.has(tt) || this.fetch(tt, this.Mm(tt, !1), ht.url, ht.inPlaceOf)
      }
      drain(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === tt) return;
        let ht = 0,
          Lt = 0;
        for (; Lt < this.ready.length && ht < 262144;) {
          const Ut = this.ready[Lt];
          if (this.written.has(Ut.file)) {
            Lt++;
            continue
          }
          const kt = this.nextSeq;
          new DataView(Ut.payload.buffer, Ut.payload.byteOffset, Ut.payload.byteLength).setUint32(bt.i, kt, !0);
          const Tt = Ut.attempt.held && Ut.glb.byteLength > 0 && this.drawn.get(Ut.file) === Ut.url;
          if (tt(Gt, Tt ? 1 : 0, Ut.payload)) {
            if (this.nextSeq = kt >= et - 1 ? 1 : kt + 1, this.ready.splice(Lt, 1), ht += Ut.payload.byteLength, this.pending.delete(Ut.file), this.startupLeft.delete(Ut.file), this.written.set(Ut.file, {
                seq: kt,
                url: Ut.url,
                empty: 0 === Ut.glb.byteLength,
                attempt: Ut.attempt
              }), Ut.glb.byteLength > 0) try {
              var Rt;
              null === (Rt = this.onWritten) || void 0 === Rt || Rt.call(this, Ut.file, Ut.glb)
            } catch (At) {
              console.warn("ModelFeed: reading the file's images failed", At)
            }
          } else {
            if (null === pt || 0 === Ut.glb.byteLength || pt(Ut.payload.byteLength)) return;
            this.ready.splice(Lt, 1);
            const tt = new mt(`${ft(Ut.url)}'s record is ${Ut.payload.byteLength-bt.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Ut.file, Ut.attempt, Ut.url, tt, !0)
          }
        }
      }
    }

    function rt(tt) {
      return new Tt(`presentation refused ${ft(tt)}`)
    }

    function ft(tt) {
      return tt.startsWith("data:") ? `${tt.slice(0,Math.min(Math.max(tt.indexOf(","),5),64))},...` : tt
    }
  },
  40156: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      f: () => At,
      g: () => kt,
      j: () => Ut,
      n: () => et,
      r: () => Gt
    });
    var Lt = ht(3050),
      Rt = ht(5600);
    const At = 2147483648,
      bt = 1073741824;

    function Ut(tt) {
      return tt.startsWith("data:")
    }

    function Gt(tt) {
      let {
        onTableFailed: pt,
        packUrl: ht
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Lt = et();
      Lt.catch((tt => {
        null === pt || void 0 === pt || pt(tt)
      }));
      const Rt = async pt => (await Lt).fileUrl((pt & ~At) >>> 0, tt);
      return {
        startup: [],
        url: async tt => {
          if (ht && 0 === (tt & At)) {
            const pt = await Lt,
              Rt = pt.filePackName(tt),
              At = null === Rt || "lifeform" === pt.fileSource(tt) ? null : ht(Rt);
            if (null !== At) return At
          }
          return Rt(tt)
        },
        shippedUrl: Rt
      }
    }

    function et() {
      return ht.e(55).then((() => ht(46676)))
    }
    async function kt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return tt.startsWith("data:") ? (0, Rt.e)(tt.slice(tt.indexOf(",") + 1), pt) : (0, Lt.J)(tt, {
        spare: pt
      })
    }
  },
  40161: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt,
      i: () => et,
      l: () => rt,
      p: () => Tt,
      t: () => mt,
      x: () => Ot
    });
    const Lt = 826427981,
      Rt = 1,
      At = 2,
      bt = 44,
      Ut = 58,
      Gt = 8,
      et = 4;

    function kt(tt, pt, ht) {
      const Rt = (new TextEncoder).encode(ht),
        At = Gt + 4 * (pt.length + 2),
        bt = new Uint8Array(At + (Rt.byteLength + 3 & -4)),
        Ut = new DataView(bt.buffer);
      return Ut.setUint32(0, tt, !0), Ut.setUint32(Gt, Lt, !0), pt.forEach(((tt, pt) => {
        Ut.setUint32(Gt + 4 * (pt + 1), tt, !0)
      })), Ut.setUint32(At - 4, Rt.byteLength, !0), bt.set(Rt, At), bt
    }

    function mt(tt, pt) {
      return kt(tt, [At], pt)
    }

    function Tt(tt, pt) {
      return kt(tt, [Rt, Ut], pt)
    }

    function Ot(tt, pt) {
      return kt(tt, [Rt, bt], pt)
    }

    function rt(tt) {
      const pt = Gt;
      if (tt.byteLength < pt + 12) return !1;
      const ht = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      return ht.getUint32(pt, !0) === Lt && ht.getUint32(pt + 4, !0) === Rt && ht.getUint32(pt + 8, !0) === bt
    }
  },
  39952: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => kt,
      j: () => bt,
      m: () => Gt
    });
    var Lt = ht(39677);
    class Rt extends Error {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${tt}: the module trapped${ht?" in an earlier call":""}: ${String(pt)}`, {
          cause: pt
        }), this.site = tt, this.trap = pt, this.earlier = ht, this.name = "ModuleTrapError", pt instanceof Error && void 0 !== pt.stack && (this.stack = `${this.name}: ${this.message}\n${pt.stack}`)
      }
    }
    const At = new WeakMap;

    function bt(tt) {
      return At.has(tt)
    }

    function Ut(tt, pt) {
      At.has(tt) || At.set(tt, pt)
    }

    function Gt(tt, pt) {
      return !!(0, Lt.f)(pt) && (Ut(tt, pt), !0)
    }
    const et = [
      ["error", tt => tt.error],
      ["unhandledrejection", tt => tt.reason]
    ];

    function kt(tt, pt, ht) {
      let bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return At.has(tt) ? Promise.reject(new Rt(pt, At.get(tt), !0)) : new Promise(((At, Gt) => {
        const kt = ht => {
            Ut(tt, ht), Ot(), Gt(new Rt(pt, ht))
          },
          mt = tt => {
            tt instanceof WebAssembly.RuntimeError ? kt(tt) : (Ot(), Gt(tt))
          },
          Tt = et.map((tt => {
            let [pt, ht] = tt;
            return [pt, tt => {
              const pt = ht(tt);
              (0, Lt.f)(pt) && kt(pt)
            }]
          })),
          Ot = () => {
            for (const [tt, pt] of Tt) null === bt || void 0 === bt || bt.removeEventListener(tt, pt)
          };
        for (const [tt, pt] of Tt) null === bt || void 0 === bt || bt.addEventListener(tt, pt);
        let rt;
        try {
          rt = ht()
        } catch (ft) {
          return void mt(ft)
        }
        rt.then((tt => {
          Ot(), At(tt)
        }), mt)
      }))
    }
  },
  39934: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Zt,
      h: () => Ft,
      j: () => pp,
      n: () => St,
      o: () => gt,
      q: () => vt,
      r: () => ut,
      s: () => wt,
      t: () => Ht,
      v: () => Up,
      y: () => bp,
      A: () => Et,
      C: () => yt,
      F: () => ct,
      H: () => Gp,
      I: () => zt,
      M: () => hp,
      Q: () => Jt,
      U: () => Vt,
      W: () => ep
    });
    var Lt = ht(131),
      Rt = ht(22),
      At = ht(5979),
      bt = ht(776),
      Ut = ht(1081),
      Gt = ht(986),
      et = ht(39),
      kt = ht(1051),
      mt = ht(969),
      Tt = ht(39943),
      Ot = ht(39962),
      rt = ht(39987),
      ft = ht(39968),
      Kt = ht(914),
      it = ht(97),
      qt = ht(40011);
    const ot = 1,
      It = new Set(["intel_gen7_8", "intel_gen9"]),
      Qt = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      Yt = It;

    function Bt(tt) {
      return function(tt, pt, ht, Lt) {
        if ("webgl" !== tt || "windows" !== pt) return;
        const Rt = Lt();
        return null !== Rt && (It.has(Rt) || Qt.has(Rt) && "capped" === ht) ? ot : void 0
      }(tt.backend, (0, it.pageOperatingSystem)(), Kt.c.khr_warm_links_v1, (() => (0, qt.e)(tt)))
    }

    function Dt(tt) {
      return function(tt, pt, ht) {
        if ("android" === pt) return !1;
        if ("webgl" !== tt || "windows" !== pt) return;
        const Lt = ht();
        return (null === Lt || !Yt.has(Lt)) && void 0
      }(tt.backend, (0, it.pageOperatingSystem)(), (() => (0, qt.e)(tt)))
    }
    var Mt = ht(40014),
      Ct = (ht(40052), ht(40178)),
      jt = ht(40036),
      lt = ht(39977);
    const Xt = "wasmJoinBuild";
    let st = null,
      dt = null,
      Wt = null;

    function ut(tt) {
      Wt = tt
    }
    let Pt = !1;

    function gt() {
      Pt = !0
    }

    function Ft() {
      return Pt
    }
    let nt = !1;

    function vt() {
      nt = !0
    }

    function Zt() {
      return nt
    }

    function yt() {
      return Wt
    }
    let Nt = null;

    function wt(tt) {
      Nt = tt, (0, Gt.e)(tt), kt.c.noteOpened()
    }
    const xt = "wasmClientRenderLost";

    function Ht() {
      et.h.setItem(xt, !0)
    }

    function Vt() {
      return !0 === et.h.getItem(xt)
    }

    function ct() {
      return Nt
    }

    function zt() {
      if (null === st) {
        et.g.removeItem("wasmLastPick"), et.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Gt.i)(), st = (0, mt.j)().then((() => (0, Tt.B)(Mt.d))).then((tt => (kt.c.notePick(tt), null === tt || (0, Tt.m)(tt) || (dt = Ct.d[tt.backend], Rt.b.followGameGpu("webgpu" === tt.backend ? tt.adapter : null), "webgpu" === tt.backend && (0, jt.e)()), tt)))
      }
      return st
    }

    function Et() {
      return dt
    }

    function St(tt) {
      return tt ? tt.load() : Promise.resolve().then((function() {
        var tt = new Error("Cannot find module '@bloxd/wasm/client'");
        throw tt.code = "MODULE_NOT_FOUND", tt
      })).then((tt => tt.bloxdWasmClient))
    }

    function Jt(tt) {
      et.g.setItem(Xt, tt)
    }

    function tp(tt, pt) {
      const ht = et.g.getItem(Xt);
      return null === ht ? function(tt) {
        if (void 0 !== (0, Lt.b)(tt, "webgpu") && (0, Tt.z)()) return "webgpu";
        return !1 === (0, bt.r)() ? "webgl1" : "webgl"
      }(tt) : "none" === ht ? null : "string" === typeof ht && void 0 !== (0, Lt.b)(tt, ht) ? ht : (pt && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(ht)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function pp() {
      if (null === Mt.d) return St(null);
      const tt = tp(Mt.d, !0);
      return null === tt ? null : Mt.d[tt]()
    }

    function hp() {
      null === st && null !== Mt.d && "webgl" === tp(Mt.d, !1) && (0, lt.c)()
    }
    let Lp = null,
      Rp = null,
      Ap = null;

    function bp() {
      return Lp ??= zt().then((async tt => {
        const pt = null !== tt && !(0, Tt.m)(tt),
          ht = pt ? Bt(tt) : void 0,
          Lt = {
            indirectHangs: pt && await (0, Tt.N)(tt, window.location.search),
            storagePullBreaks: pt && (0, Tt._)(tt, window.location.search),
            splitPassBreaks: pt && (0, Tt.X)(tt, window.location.search),
            earlySky: pt && (0, Tt.K)(tt, window.location.search),
            instancedTerrain: pt ? (0, Tt.R)(tt, window.location.search) : null,
            cellLight: pt && await (0, At.e)("cellLight"),
            framesAhead: (0, Tt.e)(window.location.search, pt ? tt : null),
            webGpuRestores: !pt || (0, Tt.bb)(tt, (0, rt.c)()),
            bufferCopiesCrash: pt && (0, Tt.H)(tt, window.location.search),
            firstVertex: pt ? (0, Ot.g)(tt.backend, window.location.search) : void 0,
            khrWarmLinks: ht,
            khrWarmGate: (Rt = ht, function(tt, pt) {
              return (void 0 === tt || "gate_off" !== pt) && void 0
            }(Rt, Kt.c.khr_warm_gate_v1)),
            underwaterTwins: pt ? Dt(tt) : void 0,
            heldFrames: pt ? (0, ft.p)((0, ft.n)(tt.backend), (0, Tt.V)(tt, window.location.search) | (0, Tt.ab)(tt, window.location.search)) : void 0,
            lifeformFold: pt ? (0, Tt.S)(tt, window.location.search) : null,
            iosWebKit15: pt ? (0, Ut.d)() : void 0
          };
        var Rt;
        return Rp = Lt.indirectHangs, Ap = !Lt.webGpuRestores, Lt
      })), Lp
    }

    function Up() {
      return Rp
    }

    function Gp() {
      return Ap
    }
    async function ep() {
      const tt = null === st ? null : await st;
      return null !== tt && (0, Tt.m)(tt) && (st = null, Lp = null, Rp = null, Ap = null), zt()
    }
  },
  39962: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      g: () => At
    });
    var Lt = ht(900);
    const Rt = "provokingVertex";

    function At(tt, pt) {
      if ("webgl" !== tt) return;
      const ht = new URLSearchParams(pt).get(Rt);
      return "first" === ht || "last" !== ht && null
    }
    const bt = new WeakSet;

    function Ut(tt, pt) {
      var ht, Rt;
      let At = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (ht = null === (Rt = globalThis.navigator) || void 0 === Rt ? void 0 : Rt.userAgent) && void 0 !== ht ? ht : "";
      try {
        !1 === pt || bt.has(tt) || (bt.add(tt), tt.addEventListener("webglcontextrestored", (() => {
          Ut(tt, pt, At)
        })));
        const ht = tt.getContext("webgl2");
        if (null === ht || ht.isContextLost()) return !1;
        if (!(null !== pt && void 0 !== pt ? pt : function(tt, pt) {
            var ht, Rt;
            const At = tt.getExtension("WEBGL_debug_renderer_info");
            if (null === At) return !1;
            return function(tt, pt, ht) {
              return ht.includes("Windows") && "adreno_6" === (0, Lt.j)(tt, pt)
            }(String(null !== (ht = tt.getParameter(At.UNMASKED_VENDOR_WEBGL)) && void 0 !== ht ? ht : ""), String(null !== (Rt = tt.getParameter(At.UNMASKED_RENDERER_WEBGL)) && void 0 !== Rt ? Rt : ""), pt)
          }(ht, At))) return !1;
        const Rt = ht.getExtension("WEBGL_provoking_vertex");
        return null !== Rt && (Rt.provokingVertexWEBGL(Rt.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Gt) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Gt), !1
      }
    }
  },
  39979: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => et,
      e: () => Ut,
      f: () => kt,
      h: () => bt
    });
    var Lt = ht(991),
      Rt = ht(1007);
    let At;

    function bt(tt) {
      var pt;
      const ht = At;
      return At = void 0, null !== (pt = Gt(tt)) && void 0 !== pt ? pt : ht
    }

    function Ut(tt) {
      try {
        const pt = Gt(tt);
        void 0 !== pt && (At = pt, (0, Rt.c)((0, Lt.o)(pt.reason, pt.message)))
      } catch (pt) {
        console.warn("Couldn't keep the WebGPU loss's cause", pt)
      }
    }

    function Gt(tt) {
      var pt;
      const ht = null === tt || void 0 === tt || null === (pt = tt.qUt) || void 0 === pt ? void 0 : pt.call(tt),
        Lt = null === tt || void 0 === tt ? void 0 : tt.iUt();
      if (void 0 === Lt) return;
      const Rt = new Error(Lt);
      return void 0 !== ht && (Rt.reason = ht), Rt
    }

    function et(tt) {
      return tt instanceof Error ? tt : void 0
    }

    function kt(tt, pt) {
      return "lost" !== tt && "frames_refused" !== tt ? {} : (0, Lt.o)("frames_refused" === tt ? tt : null === pt || void 0 === pt ? void 0 : pt.reason, null === pt || void 0 === pt ? void 0 : pt.message)
    }
  },
  40027: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Pt,
      e: () => st,
      i: () => Xt,
      j: () => lt,
      n: () => Ct,
      o: () => It,
      p: () => ot,
      q: () => ut,
      t: () => vt,
      v: () => nt,
      y: () => Zt
    });
    var Lt = ht(7145),
      Rt = ht(40036),
      At = ht(37222);
    const bt = 1,
      Ut = 18,
      Gt = 19,
      et = 20,
      kt = 21,
      mt = 22,
      Tt = 23,
      Ot = 24,
      rt = {
        [bt]: "link",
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
        [Ut]: "retry linked",
        [Gt]: "fallback linked",
        [et]: "fallback failed",
        [kt]: "link stalled",
        [mt]: "link left pending",
        [Tt]: "moved to general",
        [Ot]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function ft(tt, pt, ht) {
      return tt === Ut ? "program retry" : tt === bt ? "program link" : tt === kt ? "program link stall" : tt === mt ? "program link pending" : tt === Gt || tt === et || tt === Tt || tt === Ot ? `program ${pt} ${ht}` : "program"
    }
    const Kt = 6,
      it = 7,
      qt = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Kt]: "meshes pack retry recovered",
        [it]: "meshes pack retry failed"
      };

    function ot(tt, pt) {
      return tt !== Lt.m.RenderInternal ? null : pt === Kt ? "recovered" : pt === it ? "failed" : null
    }

    function It(tt) {
      return "recovered" === tt ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Qt = {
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
      Yt = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Bt = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      Dt = {
        11: "none read after view",
        12: "some read after view"
      },
      Mt = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Dt,
        ...Bt,
        14: "underwater twins tripped"
      };

    function Ct(tt, pt) {
      return tt === Lt.m.RenderSerialLinks && void 0 !== Bt[pt]
    }
    const jt = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function lt(tt, pt) {
      return tt === Lt.m.RenderSerialLinks && void 0 !== Dt[pt]
    }

    function Xt(tt, pt) {
      return tt === Lt.m.RenderInternal && (pt >>> 8 & 255) === mt
    }

    function st(tt, pt) {
      return tt === Lt.m.RenderSerialLinks && void 0 !== jt[15 & pt]
    }
    const dt = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Wt(tt, pt) {
      var ht;
      return null !== (ht = tt[pt]) && void 0 !== ht ? ht : (0, At.d)(pt)
    }

    function ut() {
      return (0, At.d)((0, Rt.c)())
    }

    function Pt(tt, pt) {
      switch (tt) {
        case Lt.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${Wt(Qt,pt)}`, instance: String(pt), group: String(tt)
          };
        case Lt.m.RenderChunkMeshNotDrawn: {
          const ht = 0 === (128 & pt) ? "" : " shortage",
            Lt = pt >>> 8;
          return {
            words: ` ${Wt(Yt,127&pt)}${ht}${0===Lt?"":` kind ${(0,At.d)(Lt)}`}`,
            instance: String(pt),
            group: String(tt)
          }
        }
        case Lt.m.RenderInternal: {
          const ht = Wt(qt, 255 & pt),
            Lt = pt >>> 8 & 255;
          if (0 === Lt) {
            const Lt = ot(tt, pt);
            return null !== Lt ? {
              words: ` ${ht}`,
              instance: String(pt),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Lt
              }
            } : {
              words: ` ${ht}`,
              instance: String(pt),
              group: String(tt)
            }
          }
          const Rt = Wt(rt, Lt),
            bt = pt >>> 16;
          return {
            words: ` ${ht} ${Rt} program ${(0,At.d)(bt)}`,
            instance: `${ht} ${Rt} ${bt}`,
            group: ft(Lt, Rt, ht),
            gpuDetails: {
              programFailure: Rt,
              program: String(bt)
            }
          }
        }
        case Lt.m.RenderSerialLinks: {
          if (st(tt, pt)) {
            const tt = function(tt) {
              const pt = (pt, ht) => (0, At.d)(tt >>> pt & (1 << ht) - 1),
                ht = tt >>> 30 & 1 ? " restored" : "";
              return `link census ${jt[15&tt]} linked ${pt(22,8)} failed ${pt(4,6)} retried ${pt(10,6)} fallback ${pt(16,6)}${ht}`
            }(pt);
            return {
              words: ` ${tt}`,
              instance: String(15 & pt),
              group: "link census",
              gpuDetails: {
                linkCensus: tt
              }
            }
          }
          const ht = Wt(Mt, pt);
          return {
            words: ` ${ht}`,
            instance: String(pt),
            group: String(tt),
            gpuDetails: {
              serialLinks: ht
            }
          }
        }
        case Lt.m.RenderGlErrorAfterRestore: {
          const ht = Wt(dt, 65535 & pt),
            Lt = pt >>> 16,
            Rt = 65535 !== Lt;
          return {
            words: ` ${ht}${Rt?` program ${(0,At.d)(Lt)}`:""}`,
            instance: String(pt),
            group: String(tt),
            gpuDetails: Rt ? {
              glError: ht,
              program: String(Lt)
            } : {
              glError: ht
            }
          }
        }
        default:
          return null
      }
    }
    const gt = 2,
      Ft = new Map;

    function nt(tt) {
      let {
        group: pt,
        instance: ht
      } = tt, Lt = Ft.get(pt);
      return void 0 === Lt && (Lt = [], Ft.set(pt, Lt)), !Lt.includes(ht) && (Lt.length >= gt || (Lt.push(ht), !1))
    }

    function vt() {
      return Ft.size > 0
    }

    function Zt() {
      Ft.clear()
    }
  },
  40014: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      d: () => At
    });
    var Lt = ht(40017);
    const Rt = new WeakSet;
    const At = {
        webgpu: async () => (function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === tt || Rt.has(tt.prototype)) return;
          Rt.add(tt.prototype);
          const pt = tt.prototype.requestDevice;
          tt.prototype.requestDevice = function(tt) {
            var ht;
            const Rt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.requiredLimits) && void 0 !== ht ? ht : {},
              At = Object.keys(Rt).filter((tt => !(tt in this.limits)));
            if (0 === At.length) return pt.call(this, tt);
            const bt = Object.fromEntries(Object.entries(Rt).filter((tt => {
              let [pt] = tt;
              return pt in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${At.join(", ")}`), (0, Lt.reportDroppedRequiredLimits)(At), pt.call(this, {
              ...tt,
              requiredLimits: bt
            })
          }
        }(), (await ht.e(8).then((() => ht(46632)))).bloxdWasmWebgpu),
        webgl: async () => (await ht.e(6).then((() => ht(46644)))).bloxdWasmWebgl,
        webgl1: async () => (await ht.e(7).then((() => ht(46659)))).bloxdWasmWebgl1
      },
      bt = async () => (await ht.e(5).then((() => ht(46668)))).compileAnimationPackInWasm
  },
  40011: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(900),
      Rt = ht(97),
      At = ht(776);
    const bt = new Set(["android", "ios"]);
    let Ut = null;

    function Gt() {
      return Ut ??= function() {
        let tt = null;
        try {
          var pt, ht, Rt;
          const bt = document.createElement("canvas"),
            Ut = {
              powerPreference: At.b
            };
          if (tt = null !== (pt = bt.getContext("webgl2", Ut)) && void 0 !== pt ? pt : bt.getContext("webgl", Ut), !tt) return null;
          const Gt = tt.getExtension("WEBGL_debug_renderer_info");
          if (!Gt) return "unknown";
          const et = String(null !== (ht = tt.getParameter(Gt.UNMASKED_RENDERER_WEBGL)) && void 0 !== ht ? ht : "");
          return "" === et ? "unknown" : (0, Lt.j)(String(null !== (Rt = tt.getParameter(Gt.UNMASKED_VENDOR_WEBGL)) && void 0 !== Rt ? Rt : ""), et)
        } catch {
          return null
        } finally {
          try {
            var bt, Ut;
            null === (bt = tt) || void 0 === bt || null === (Ut = bt.getExtension("WEBGL_lose_context")) || void 0 === Ut || Ut.loseContext()
          } catch {}
        }
      }(), Ut
    }

    function et(tt) {
      const pt = (0, Rt.pageOperatingSystem)();
      return null === pt ? null : function(tt, pt, ht) {
        const Rt = "software_adapter" === tt.reason ? null : tt.adapter,
          At = null === Rt || "" === Rt.vendor ? null : (0, Lt.g)(Rt.vendor, Rt.architecture);
        return null !== At && "other_intel" !== At ? At : bt.has(pt) ? null : ht()
      }(tt, pt, Gt)
    }
  },
  40127: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      h: () => Qt
    });
    var Lt = ht(9011),
      Rt = ht(26),
      At = ht(6073),
      bt = ht(7145),
      Ut = ht(40134),
      Gt = ht(9002),
      et = ht(40143);

    function kt(tt, pt) {
      const ht = (0, Gt.e)(pt.variants);
      return tt.setShaderPack(ht.variantFlags, ht.hooks, ht.moduleCodes, (0, et.J)(pt.layers), et.p[pt.policy], pt.keepCircleShadows)
    }
    const mt = 0,
      Tt = 1,
      Ot = 2,
      rt = 4,
      ft = "shaderPack:failedToCompile";
    class Kt extends Error {
      constructor(tt) {
        super(`the shader pack can't run in this game: ${tt}`), this.messageKey = tt, this.name = "ShaderPackJoinError"
      }
    }
    const it = "strict";

    function qt(tt) {
      var pt;
      return null !== (pt = tt.harnessPolicy) && void 0 !== pt ? pt : it
    }
    class ot {
      constructor(tt) {
        this.deps = tt, this.pagePack = void 0, this.loaded = null, this.policy = it, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = tt.load().catch((pt => (tt.warn("the shader pack could not load: the game draws without it", pt), {
          status: "none"
        }))).then((async tt => (this.loaded = tt, "active" === tt.status && (this.handOverToPreviews(tt.pack, qt(tt)), this.policy = await this.homePolicy(tt), this.handOver()), tt)))
      }
      async join(tt) {
        this.leave();
        const pt = this.game,
          [ht, Rt] = await Promise.all([this.pagePack, this.policyOf(tt)]);
        if (pt !== this.game || "none" === ht.status) return null;
        const At = "active" === ht.status ? ht.pack.variants : ht.variants,
          bt = (0, Lt.o)(At, Rt);
        if (bt && "active" === ht.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (bt) {
          const tt = this.cantRun(ht, Rt);
          if (null !== tt) return tt
        } else if ("blocked" === ht.status || null === this.deps.core) return null;
        return this.policy = Rt, this.handOver(), bt && this.refused ? ft : (this.joined = !0, this.offInThisGame = !bt, null)
      }
      async joinWithoutGame() {
        this.leave();
        const tt = await this.pagePack;
        if ("active" !== tt.status) return;
        const pt = qt(tt);
        pt !== this.policy && (this.policy = pt, this.handOver())
      }
      async replay(tt) {
        const pt = this.join(tt);
        this.replayGame = this.game;
        const ht = await pt;
        null === ht ? this.playable() : this.deps.failInGame(ht, !1)
      }
      cantRun(tt, pt) {
        const {
          core: ht,
          noWebGpu: Lt
        } = this.deps;
        if ("blocked" === tt.status) {
          return "shaderPack:failedUnchecked" === tt.messageKey && null === ht && Lt.noAdapter ? Lt.messageKey : tt.messageKey
        }
        return this.refused || this.failedPolicies.has(pt) ? ft : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var tt;
        return this.runsInJoinedGame() && "active" === (null === (tt = this.loaded) || void 0 === tt ? void 0 : tt.status) ? function(tt, pt) {
          const ht = tt.filter((tt => (0, Lt.o)([tt], pt))),
            Rt = tt => ht.some((pt => pt[tt]));
          return {
            sceneDepth: Rt("sceneDepth"),
            sunShadow: Rt("sunShadow"),
            airShadow: Rt("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(ft);
          else {
            null !== this.couldntRun ? this.notify(At.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [tt, pt] of this.fallbackPolicies) pt.has(this.policy) && this.notifyFallback(tt)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(tt) {
        for (const {
            code: pt,
            detail: ht
          }
          of tt) {
          if (pt !== bt.m.RenderShaderPackNotRun) continue;
          const tt = 255 & ht;
          switch (tt) {
            case mt:
              this.refused = !0, this.failed();
              break;
            case Tt:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Ot:
            case rt: {
              const pt = tt === rt ? "sky" : "model";
              let ht = this.fallbackPolicies.get(pt);
              ht || (ht = new Set, this.fallbackPolicies.set(pt, ht)), ht.add(this.policy), this.playing && this.notifyFallback(pt);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(ft) : this.failedWhileJoining = !0)
      }
      fail(tt) {
        const pt = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(tt, pt)
      }
      notifyFallback(tt) {
        this.notified.has(tt) || (this.notified.add(tt), this.notify(At.i[tt].notice))
      }
      notify(tt, pt) {
        const ht = this.game;
        this.deps.notify(tt, (() => ht === this.game && this.joined), pt)
      }
      handOver() {
        var tt;
        const {
          core: pt
        } = this.deps;
        null !== pt && "active" === (null === (tt = this.loaded) || void 0 === tt ? void 0 : tt.status) && (kt(pt, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(tt, pt) {
        const {
          previews: ht
        } = this.deps;
        null !== ht && kt(ht, {
          ...tt,
          policy: pt
        })
      }
      homePolicy(tt) {
        const pt = this.deps.likelyGame();
        return null !== tt.harnessPolicy || null === pt ? Promise.resolve(qt(tt)) : this.policyOf(pt)
      }
      policyOf(tt) {
        return this.deps.policyOf(tt).catch((tt => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", tt), it)))
      }
    }
    const It = "wasmShaderPackNotice";

    function Qt(tt, pt, Lt, bt) {
      return Promise.resolve().then((() => ht(5224))).then((pt => {
        let {
          noteShaderPackPresetRenderer: ht
        } = pt;
        ht((() => Promise.resolve(null !== tt)))
      })).catch((tt => {
        bt("the shader pack preset test could not load", tt)
      })), Rt.m.subscribe(It, (tt => {
        let {
          translationKey: pt,
          stillCurrent: ht,
          reasonKey: Lt
        } = tt;
        ht() && Rt.m.bm("chat", (0, At.j)(pt, Lt))
      })), new ot({
        load: Yt,
        policyOf: Bt,
        likelyGame: Ut.j,
        core: tt,
        previews: pt,
        noWebGpu: Lt,
        notify: (tt, pt, ht) => {
          const Lt = {
            translationKey: tt,
            stillCurrent: pt,
            reasonKey: ht
          };
          Rt.m.bm(It, Lt, !0)
        },
        failInGame: (tt, pt) => {
          pt && ht.e(294).then((() => ht(43588))).then((tt => {
            let {
              reportShaderPackFailedInGame: pt
            } = tt;
            pt()
          })).catch((tt => {
            bt("the shader pack's failure could not be reported", tt)
          })), Rt.m.bm(At.h, tt)
        },
        warn: bt
      })
    }
    async function Yt() {
      const [{
        shaderPackPage: tt,
        harnessShaderPackMode: pt
      }, {
        shaderPackTextures: Lt
      }] = await Promise.all([Promise.resolve().then((() => ht(5186))), Promise.resolve().then((() => ht(5227)))]), Rt = await tt.load();
      return "active" !== Rt.status ? Rt : {
        status: "active",
        pack: {
          variants: Rt.pack.variants,
          layers: Lt().layers,
          keepCircleShadows: Rt.pack.keepCircleShadows
        },
        harnessPolicy: pt()
      }
    }
    async function Bt(tt) {
      var pt;
      const [{
        shaderPackPage: Lt,
        harnessShaderPackMode: Rt
      }, {
        getShaderPackPolicy: At
      }] = await Promise.all([Promise.resolve().then((() => ht(5186))), ht.e(122).then((() => ht(55343)))]);
      return await Lt.load(), null !== (pt = Rt()) && void 0 !== pt ? pt : At(tt)
    }
  },
  40167: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      g: () => Kt,
      h: () => Gt,
      l: () => et,
      p: () => kt,
      r: () => Tt
    });
    var Lt = ht(39804),
      Rt = ht(40169);
    const At = "atlas:",
      bt = 3e4;
    class Ut extends Error {
      constructor(tt, pt) {
        super(`fetching ${tt} answered HTTP ${pt}`), this.url = tt, this.status = pt, this.name = "TerrainTextureFetchError"
      }
    }

    function Gt(tt) {
      if (!tt.startsWith(At)) return null;
      const pt = Number(tt.slice(At.length));
      return Number.isInteger(pt) && pt >= 0 ? pt : null
    }
    async function et() {
      const tt = await ht.e(268).then((() => ht(37657)));
      return {
        atlasSheets: tt.blockAtlasUrls,
        texture: pt => {
          var ht, Lt, At;
          return null !== (ht = null !== (Lt = null !== (At = tt.animatedBlockTextures[pt]) && void 0 !== At ? At : tt.rotatedBlockTextures[pt]) && void 0 !== Lt ? Lt : Rt.e[pt]) && void 0 !== ht ? ht : null
        }
      }
    }
    async function kt(tt) {
      const pt = new AbortController,
        ht = setTimeout((() => {
          pt.abort(new DOMException(`${tt} took over ${bt} ms`, "TimeoutError"))
        }), bt);
      let Lt;
      try {
        const ht = await fetch(tt, {
          signal: pt.signal
        });
        if (!ht.ok) throw new Ut(tt, ht.status);
        Lt = await ht.blob()
      } finally {
        clearTimeout(ht)
      }
      const Rt = await createImageBitmap(Lt, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Tt(Rt)
      } finally {
        Rt.close()
      }
    }
    const mt = 8192;

    function Tt(tt) {
      const {
        width: pt,
        height: ht
      } = tt, Rt = Math.max(1, Math.min(ht, mt)), At = (0, Lt.d)(pt, Rt, {
        willReadFrequently: !0
      });
      if (!At) throw new Error("no 2D context to read the texture back");
      At.globalCompositeOperation = "copy";
      const bt = new Uint8Array(pt * ht * 4);
      for (let Lt = 0; Lt < ht; Lt += Rt) {
        const Ut = Math.min(Rt, ht - Lt);
        At.drawImage(tt, 0, Lt, pt, Ut, 0, 0, pt, Ut), bt.set(At.getImageData(0, 0, pt, Ut).data, Lt * pt * 4)
      }
      return {
        width: pt,
        height: ht,
        pixels: bt
      }
    }
    async function Ot(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kt;
      const Lt = [],
        Rt = await Promise.all(tt.map((async tt => {
          var Rt, bt;
          const Ut = null !== (Rt = null === (bt = pt.decoded) || void 0 === bt ? void 0 : bt.call(pt, tt)) && void 0 !== Rt ? Rt : null,
            et = null === Ut ? function(tt, pt) {
              if (tt.startsWith(At)) {
                var ht;
                const Lt = Gt(tt);
                return null === Lt ? null : null !== (ht = pt.atlasSheets[Lt]) && void 0 !== ht ? ht : null
              }
              return pt.texture(tt)
            }(tt, pt) : null,
            kt = null !== Ut && void 0 !== Ut ? Ut : null === et ? null : ht(et);
          if (null === kt) return Lt.push({
            name: tt,
            url: et,
            error: new Error(`no URL for terrain texture ${tt}`)
          }), null;
          try {
            const pt = await kt;
            if (pt.pixels.byteLength !== pt.width * pt.height * 4) throw new Error(`decoded ${pt.pixels.byteLength} bytes for ${pt.width}x${pt.height} texels`);
            return {
              name: tt,
              texture: pt
            }
          } catch (mt) {
            return Lt.push({
              name: tt,
              url: et,
              error: mt
            }), null
          }
        }))),
        bt = Rt.filter((tt => null !== tt)),
        Ut = new Uint32Array(2 * bt.length);
      bt.forEach(((tt, pt) => {
        let {
          texture: ht
        } = tt;
        Ut[2 * pt] = ht.width, Ut[2 * pt + 1] = ht.height
      }));
      return {
        handOver: {
          names: bt.map((tt => {
            let {
              name: pt
            } = tt;
            return pt
          })),
          textures: bt.map((tt => {
            let {
              texture: pt
            } = tt;
            return pt.pixels
          })),
          sizes: Ut
        },
        failures: Lt
      }
    }
    const rt = [2e3, 1e4, 3e4, 6e4, 12e4];

    function ft() {}
    class Kt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rt,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = tt, this.retryMs = pt, this.keepBelow = ht, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Lt = ++this.started,
          Rt = {
            decode: ht.decode,
            wholeAtlas: ht.wholeAtlas
          };
        return this.loadAndHandOver(pt, Rt, tt, (() => {
          var tt;
          return Lt < this.landed || !1 === (null === (tt = ht.wanted) || void 0 === tt ? void 0 : tt.call(ht))
        }), {
          onTaken: (tt, ht) => {
            this.landed = Lt, this.current = {
              mine: Lt,
              sources: pt,
              load: Rt,
              km: tt,
              failed: ht
            }
          }
        })
      }
      restore(tt) {
        var pt;
        const ht = this.current;
        if (null === ht) return Promise.resolve(null);
        if ((null === (pt = this.restoring) || void 0 === pt ? void 0 : pt.mine) === ht.mine) return this.restoring.done;
        const Lt = {
          mine: ht.mine,
          done: this.restoreLanded(ht, tt).finally((() => {
            this.restoring === Lt && (this.restoring = null)
          }))
        };
        return this.restoring = Lt, Lt.done
      }
      async restoreLanded(tt, pt) {
        const ht = () => this.landed !== tt.mine,
          {
            km: Lt
          } = tt;
        if (null !== Lt) return this.stopped() ? null : this.core.setTerrainTextures(Lt.names, Lt.textures, Lt.sizes);
        let Rt = pt;
        for (let At = 0;; At++) {
          const pt = this.retryMs.at(At),
            Lt = {
              allOrNothingExcept: void 0 === pt ? void 0 : tt.failed
            },
            bt = await this.loadAndHandOver(tt.sources, tt.load, Rt, ht, Lt);
          if (!1 !== bt || void 0 === pt || this.stopped()) return bt;
          if (Rt = ft, await new Promise((tt => {
              setTimeout(tt, pt)
            })), ht()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const At = this.core.terrainTextureNames();
        var bt;
        if (0 === At.length) return null === (bt = Rt.onTaken) || void 0 === bt || bt.call(Rt, null, new Set), !0;
        let Ut, et;
        try {
          Ut = await tt(), et = await Ot(At, Ut, pt.decode)
        } catch (Kt) {
          return Lt() ? null : (ht({
            name: null,
            url: null,
            error: Kt
          }), !1)
        }
        if (Lt() || this.stopped()) return null;
        for (const Gt of et.failures) ht(Gt);
        const kt = Rt.allOrNothingExcept;
        if (void 0 !== kt && et.failures.some((tt => {
            let {
              name: pt
            } = tt;
            return null === pt || !kt.has(pt)
          })) || !0 === pt.wholeAtlas && et.failures.some((tt => {
            let {
              name: pt
            } = tt;
            return null === pt || null !== Gt(pt)
          }))) return !1;
        const {
          handOver: mt
        } = et, Tt = function(tt) {
          return tt.textures.reduce(((tt, pt) => tt + pt.byteLength), 0)
        }(mt) < this.keepBelow, rt = this.core.setTerrainTextures(mt.names, mt.textures, mt.sizes, Tt ? void 0 : () => {
          !async function(tt, pt) {
            await pt;
            for (const {
                buffer: Lt
              }
              of tt) {
              const tt = Lt;
              var ht;
              if (!tt.detached) null === (ht = tt.transfer) || void 0 === ht || ht.call(tt, 0)
            }
          }(mt.textures, Ut.heldUntil)
        });
        if (rt) {
          var ft;
          const tt = new Set(et.failures.flatMap((tt => {
            let {
              name: pt
            } = tt;
            return null === pt ? [] : [pt]
          })));
          null === (ft = Rt.onTaken) || void 0 === ft || ft.call(Rt, Tt ? mt : null, tt)
        }
        return rt
      }
    }
  },
  37369: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      f: () => Tt,
      j: () => kt
    });
    var Lt = ht(900),
      Rt = ht(97),
      At = ht(768),
      bt = ht(1015);
    const Ut = new Set(["mali_bifrost"]);

    function Gt() {
      return !1
    }

    function et() {
      if (bt.g) return;
      const tt = (0, Rt.pageOperatingSystem)();
      if ("android" !== tt && "windows" !== tt) return;
      if ("windows" === tt) {
        if ((0, bt.e)("webgl_default")) return;
        return tt => "qualcomm" === (0, Rt.normaliseGpuVendor)((0, At.b)(tt).vendor)
      }
      const pt = (0, Lt.o)();
      return null !== pt && Ut.has(pt) ? (0, bt.e)("bifrost_webgl2") ? void 0 : tt => (0, Lt.l)((0, At.b)(tt).vendor, pt) : (0, bt.e)("webgl_default") ? void 0 : Gt
    }

    function kt(tt, pt) {
      return "override" === tt ? () => !0 : "setting" === tt ? mt : pt()
    }

    function mt(tt) {
      const {
        vendor: pt,
        architecture: ht
      } = (0, At.b)(tt);
      return "powervr_rogue" !== (0, Lt.g)(pt, ht) || "powervr_b_d" === (0, Lt.o)()
    }
    async function Tt(tt) {
      try {
        const pt = kt(tt ? "setting" : "default", et),
          ht = navigator.gpu;
        if (void 0 === pt || pt === Gt || void 0 === ht) return !1;
        const Lt = await (0, At.l)(ht, {
          seed: !1,
          compatibility: pt
        });
        return "string" !== typeof Lt && Lt.compatibility && !(0, At.e)(Lt.adapter)
      } catch (pt) {
        return console.error("WebGPU compatibility-mode adapter request failed.", pt), !1
      }
    }
  },
  40036: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      e: () => et
    });
    var Lt = ht(97),
      Rt = ht(6247);
    const At = "webgpuPipeline";

    function bt(tt) {
      return tt.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Ut = null;

    function Gt() {
      if (null === Ut) try {
        tt = (0, Lt.getBrowserName)(), pt = (0, Lt.getBrowserVersion)(), ht = (0, Lt.getOperatingSystem)(), Rt = (0, Lt.getOperatingSystemVersion)(), Ut = `${tt.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===pt?"unknown":bt(pt)}-${ht}${void 0===Rt?"":`_${bt(Rt)}`}`
      } catch (At) {
        console.warn("The user agent couldn't be read for its browser code", At), Ut = "unknown"
      }
      var tt, pt, ht, Rt;
      return Ut
    }

    function et() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const pt = `WGPU-${Gt()}`,
        Lt = (tt, Lt) => {
          const {
            reason: bt,
            message: Ut
          } = Lt, Gt = String(Ut);
          if ((0, Rt.t)(bt, Gt)) return;
          const et = {
            pipeline: null !== tt && void 0 !== tt ? tt : "",
            reason: String(bt),
            browserMessage: Gt
          };
          Promise.resolve().then((() => ht(40017))).then((tt => {
            let {
              reportCrash: ht
            } = tt;
            ht({
              kind: "coreError",
              code: pt,
              site: At,
              fatal: !1,
              message: `${et.pipeline} ${et.reason}: ${et.browserMessage}`,
              details: et,
              error: Lt
            })
          })).catch((tt => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", tt)
          }))
        },
        bt = tt.createRenderPipelineAsync;
      tt.createRenderPipelineAsync = function(tt) {
        return bt.call(this, tt).catch((pt => {
          throw Lt(tt.label, pt), pt
        }))
      };
      const Ut = tt.createComputePipelineAsync;
      tt.createComputePipelineAsync = function(tt) {
        return Ut.call(this, tt).catch((pt => {
          throw Lt(tt.label, pt), pt
        }))
      }
    }
  },
  39977: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      d: () => Gt
    });
    var Lt = ht(776);
    let Rt = !1;

    function At() {
      let tt = null;
      try {
        return tt = document.createElement("canvas").getContext("webgl2"), null !== tt
      } catch {
        return !1
      } finally {
        try {
          var pt, ht;
          null === (pt = tt) || void 0 === pt || null === (ht = pt.getExtension("WEBGL_lose_context")) || void 0 === ht || ht.loseContext()
        } catch {}
      }
    }

    function bt() {
      "hidden" === document.visibilityState && (Rt = !1, document.removeEventListener("visibilitychange", bt))
    }

    function Ut() {
      Rt || "visible" !== document.visibilityState || !(0, Lt.q)() && !At() || (Rt = !0, document.addEventListener("visibilitychange", bt))
    }

    function Gt() {
      return Rt || At()
    }
  },
  9002: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => jt,
      i: () => lt,
      l: () => Dt,
      o: () => Bt
    });
    var Lt = ht(9011);
    const Rt = 8,
      At = 3,
      bt = 1,
      Ut = 2,
      Gt = 4,
      et = 8,
      kt = 16,
      mt = 32,
      Tt = 64,
      Ot = 128,
      rt = 256,
      ft = 512,
      Kt = 1024,
      it = 2048,
      qt = 16384,
      ot = 32768,
      It = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Lt.j, Lt.g];

    function Qt(tt) {
      if (!tt) return 0;
      const pt = It.indexOf(tt);
      if (pt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return pt
    }

    function Yt(tt) {
      if (0 === tt) return null;
      const pt = It[tt];
      if (void 0 === pt) throw new Error(`${tt} is not a shader pack hook function id`);
      return pt
    }

    function Bt(tt) {
      const pt = Lt.e.length;
      return {
        strict: tt >= pt,
        program: Lt.e[tt % pt]
      }
    }

    function Dt(tt) {
      return Number(tt.strict) * Lt.e.length + Lt.e.indexOf(tt.program)
    }

    function Mt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function Ct(tt) {
      if (null === tt) return 0;
      if (tt === Lt.j) return rt;
      if (tt === Lt.g) return ft;
      throw new Error(`"${tt}" is not what bloxdSky calls`)
    }

    function jt(tt) {
      const pt = {
        variantFlags: new Uint16Array(Rt),
        hooks: new Uint8Array(Rt * At),
        moduleCodes: Array(Rt).fill(""),
        reads: Array(2 * Rt).fill("")
      };
      for (const ht of tt) {
        const tt = Dt(ht.key),
          Lt = (tt, pt) => null === ht.hooks.surface || ht.reads.fragment.includes(tt) ? 0 : pt;
        pt.variantFlags[tt] = (ht.sceneDepth ? bt : 0) | (ht.movesVertices ? Ut : 0) | (ht.sunShadow ? Gt : 0) | (ht.airShadow ? et : 0) | (ht.discards ? kt : 0) | Lt("localPosition", mt) | Lt("enchantSpeed", Tt) | Lt("enchantTier", Ot) | Ct(ht.sky) | (ht.noise ? Kt : 0) | (ht.stars ? it : 0) | (ht.texel ? qt : 0) | (ht.skyCells ? ot : 0), pt.hooks[tt * At] = Qt(ht.hooks.vertex), pt.hooks[tt * At + 1] = Qt(ht.hooks.surface), pt.hooks[tt * At + 2] = Qt(ht.hooks.light), pt.moduleCodes[tt] = ht.moduleCode, pt.reads[2 * tt] = ht.reads.vertex.join(" "), pt.reads[2 * tt + 1] = ht.reads.fragment.join(" ")
      }
      if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
        const ht = Array(Rt).fill("");
        for (const pt of tt) ht[Dt(pt.key)] = pt.retryModuleCode ?? "";
        pt.moduleCodes.push(...ht)
      }
      return pt
    }

    function lt(tt) {
      const {
        hooks: pt,
        moduleCodes: ht,
        reads: mt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, Tt) => {
        const Ot = Tt * At,
          It = ht[Rt + Tt];
        return {
          key: Bt(Tt),
          hooks: {
            vertex: Yt(pt[Ot]),
            surface: Yt(pt[Ot + 1]),
            light: Yt(pt[Ot + 2])
          },
          moduleCode: ht[Tt],
          sceneDepth: 0 !== (tt & bt),
          sunShadow: 0 !== (tt & Gt),
          airShadow: 0 !== (tt & et),
          movesVertices: 0 !== (tt & Ut),
          discards: 0 !== (tt & kt),
          sky: 0 !== (tt & rt) ? Lt.j : 0 !== (tt & ft) ? Lt.g : null,
          noise: 0 !== (tt & Kt),
          stars: 0 !== (tt & it),
          texel: 0 !== (tt & qt),
          skyCells: 0 !== (tt & ot),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(ht[Tt]),
          reads: {
            vertex: Mt(mt[2 * Tt]),
            fragment: Mt(mt[2 * Tt + 1])
          },
          ...It ? {
            retryModuleCode: It
          } : {}
        }
      }))
    }
  },
  40143: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Ut,
      D: () => Gt,
      G: () => bt,
      J: () => ot,
      N: () => Kt,
      O: () => it,
      R: () => qt,
      b: () => Rt,
      d: () => Lt,
      h: () => ft,
      l: () => Ot,
      p: () => It,
      s: () => kt,
      t: () => mt,
      u: () => At,
      x: () => et
    });
    const Lt = 3,
      Rt = 0,
      At = 1,
      bt = 2,
      Ut = {
        uniform: 3,
        bO: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Gt = 10,
      et = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      kt = {
        texture: 14,
        sampler: 15
      },
      mt = 256,
      Tt = "BloxdPackInputs",
      Ot = "bloxdPackInputs",
      rt = [{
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
      ft = 80;

    function Kt() {
      const tt = rt.map((tt => {
          let {
            name: pt,
            type: ht
          } = tt;
          return `    ${pt}: ${ht},\n`
        })).join(""),
        pt = `@group(${Lt})`,
        ht = kt;
      return `struct ${Tt} {\n${tt}}\n${pt} @binding(${Rt}) var<uniform> ${Ot}: ${Tt};\n${pt} @binding(${ht.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pt} @binding(${ht.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function it() {
      const tt = new Uint8Array(mt * mt * 4);
      for (let pt = 0; pt < tt.length; pt++) {
        let ht = pt ^ pt >>> 16;
        ht = Math.imul(ht, 2146121005), ht ^= ht >>> 15, ht = Math.imul(ht, 2221713035), tt[pt] = (ht ^ ht >>> 16) >>> 24
      }
      return tt
    }

    function qt(tt, pt) {
      const ht = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ft),
        [Lt, Rt, At, bt, Ut, Gt] = rt;
      ht.setFloat32(Lt.offset, pt.seconds, !0), ht.setUint32(Rt.offset, pt.lit ? 1 : 0, !0);
      for (let et = 0; et < 3; et++) ht.setInt32(At.offset + 4 * et, pt.renderOffset[et], !0), ht.setFloat32(bt.offset + 4 * et, pt.sunDirection[et], !0), ht.setFloat32(Ut.offset + 4 * et, pt.eyePosition[et], !0), ht.setFloat32(Gt.offset + 4 * et, pt.shadowDirection[et], !0)
    }

    function ot(tt) {
      const pt = new Uint32Array(Math.max(1, tt.length));
      return tt.forEach(((tt, ht) => {
        let {
          id: Lt,
          rotation: Rt
        } = tt;
        pt[ht] = 65535 & Lt | (3 & Rt) << 16
      })), pt
    }
    const It = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  9011: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      f: () => At,
      g: () => bt,
      j: () => Rt,
      l: () => et,
      o: () => kt,
      r: () => Ut,
      t: () => Gt
    });
    const Lt = ["terrain", "liquid", "model", "sky"],
      Rt = "bloxdSkyLight",
      At = "bloxdSky",
      bt = "bloxdDefaultSkyLight";

    function Ut() {
      const tt = [];
      for (const pt of [!1, !0])
        for (const ht of Lt) tt.push({
          strict: pt,
          program: ht
        });
      return tt
    }

    function Gt(tt) {
      return `${tt.strict?"strict":"allow"}.${tt.program}`
    }

    function et(tt) {
      return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
    }

    function kt(tt, pt) {
      return "off" !== pt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === pt) && !et(tt))))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);