export const id = 174;
export const ids = [174];
export const modules = {
  37173: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      d: () => nf
    });
    var bf = If(929),
      ef = If(791),
      Lf = If(37179);

    function nf() {
      var ff, tf, If;
      return null !== (ff = (0, bf.h)(null !== (tf = null === (If = (0, ef.o)()) || void 0 === If ? void 0 : If.renderer) && void 0 !== tf ? tf : null, (0, ef.k)())) && void 0 !== ff ? ff : "unknown"
    }

    function Ef(ff, tf, If, bf, ef) {
      const nf = null === tf ? "untimed" : `${Math.round(tf)} ms`;
      return `frames stalled, ${If}, gpu ${(0,Lf.d)(ef)}, blocking ${nf}, drawn ${Math.round(ff)} ms apart, timers ${bf.timers}, timer gap ${Math.round(bf.longestGapMs)} ms`
    }
  },
  11489: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      d: () => af,
      f: () => nf,
      g: () => sf,
      h: () => Df,
      l: () => uf,
      p: () => zf
    });
    var bf = If(876),
      ef = If(6368);

    function Lf(ff) {
      return nf(ff) === bf.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function nf(ff) {
      return "object" === typeof ff && null !== ff ? ff.code : void 0
    }
    const Ef = new Set([bf.c.failedConnectionArgs.code, bf.c.failedConnectionArgs2.code, bf.c.failedConnectionArgs4.code, bf.c.failedConnectionArgs5.code]);

    function af(ff) {
      return "refused" === (null === ff || void 0 === ff ? void 0 : ff.at) && Ef.has(ff.code)
    }
    let df = 0;

    function sf() {
      return df++, 1 === df ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Df(ff) {
      var tf;
      return null !== (tf = Object.keys(ef.b).find((tf => ef.b[tf] === ff))) && void 0 !== tf ? tf : null
    }

    function zf(ff) {
      return "notWhitelisted" === ff ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const uf = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39754: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      e: () => ef
    });
    const bf = "renderer",
      ef = "bloxdRenderer"
  },
  37179: (ff, tf, If) => {
    function bf(ff) {
      return String(ff).replace(/\d/g, (ff => String.fromCharCode(97 + Number(ff))))
    }
    If.d(tf, {
      d: () => bf
    })
  },
  39898: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      d: () => nf
    });
    var bf = If(39887);
    const ef = ["boot", "core_ready", "joined"];
    class Lf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = ff, this.frames = tf, this.onOver = If, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = ff, this.step = If, this.stepAtMs = ff, tf || this.show(ff), !0)
      }
      reach(ff, tf) {
        !this.open || ef.indexOf(ff) <= ef.indexOf(this.step) || (this.step = ff, this.stepAtMs = tf, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(tf - this.visibleFromMs, 0), this.visibleFromMs = tf, this.gap.restart(tf)))
      }
      pageShown(ff) {
        this.open && null === this.visibleFromMs && this.show(ff)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(ff, tf) {
        var If, bf, ef, Lf;
        const nf = this.startMs;
        if (null === nf || this.over) return null;
        const Ef = null === this.visibleFromMs ? 0 : Math.max(tf - this.visibleFromMs, 0);
        if (this.visibleMs + Ef < 2e3) return "hidden" !== ff ? this.done() : null !== this.visibleFromMs && (this.hide(tf), this.hides++), null;
        const af = null === this.visibleFromMs ? null : this.gap.seen(tf),
          df = {
            end: ff,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + Ef,
            visibleMs: this.visibleMs + Ef,
            waitedMs: Math.max(tf - nf, 0),
            stepWaitedMs: Math.max(tf - this.stepAtMs, 0),
            hides: this.hides,
            page: null === af ? "" : this.gap.words(!1, tf),
            seenMs: null !== (If = null === af || void 0 === af ? void 0 : af.spanMs) && void 0 !== If ? If : 0,
            rafs: null !== (bf = null === af || void 0 === af ? void 0 : af.rafs) && void 0 !== bf ? bf : 0,
            timers: null !== (ef = null === af || void 0 === af ? void 0 : af.timers) && void 0 !== ef ? ef : 0,
            timerGapMs: null !== (Lf = null === af || void 0 === af ? void 0 : af.longestGapMs) && void 0 !== Lf ? Lf : 0
          };
        return this.done(), df
      }
      show(ff) {
        this.visibleFromMs = ff, this.gap.restart(ff), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(ff) {
        if (null === this.visibleFromMs) return;
        const tf = Math.max(ff - this.visibleFromMs, 0);
        this.visibleMs += tf, this.stepVisibleMs += tf, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function nf(ff, tf) {
      const If = [
        ["", `boot unshown, ${ff.step}, ended ${ff.end}`], ...tf.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...tf.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === tf.videoAd ? [] : [
          [", ", `ad:${tf.videoAd}`]
        ],
        [", ", `step visible ${(0,bf.k)(ff.stepVisibleMs)}`],
        [", ", `visible ${(0,bf.k)(ff.visibleMs)}`], ...ff.page.split(" ").filter((ff => "" !== ff)).map(((ff, tf) => [0 === tf ? ", " : " ", ff])), [", ", `waited ${(0,bf.k)(ff.waitedMs)}`], ...ff.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, bf.i)(If)
    }
  },
  39915: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      f: () => df,
      h: () => Ef,
      l: () => Lf
    });
    var bf = If(876),
      ef = If(3130);

    function Lf(ff) {
      const tf = ff.endsWith(bf.h);
      return {
        text: (tf ? ff.slice(0, -bf.h.length) : ff) || null,
        dropsCache: tf
      }
    }
    const nf = "Either your internet isn't working or this is a bug.";

    function Ef(ff, tf) {
      const If = df(ff);
      return null !== If.name && "" === bf.c[If.name].text && null !== tf ? tf : If.reason
    }
    const af = "You were removed from the game.";

    function df(ff) {
      var tf;
      let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Lf = null !== (tf = Object.keys(bf.c).find((tf => bf.c[tf].code === ff))) && void 0 !== tf ? tf : null;
      if (null === Lf) return {
        code: ff,
        name: Lf,
        reason: null !== If && void 0 !== If ? If : `${nf}\nCode: ${ff}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ef,
        canReconnect: df = !1
      } = bf.c[Lf], sf = ff === bf.c.outdatedVersion.code || ff === bf.c.loadRecaptchaError.code;
      return {
        code: ff,
        name: Lf,
        reason: "" !== Ef ? Ef : null !== If && void 0 !== If ? If : ff === bf.c.gameOrPluginKick.code ? af : `Code: ${ff}`,
        canReconnect: df,
        automaticallyReconnect: (0, ef.x)(ff),
        requiresRefresh: sf
      }
    }
  },
  39865: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf,
      f: () => sf,
      h: () => nf,
      k: () => ef,
      m: () => Ef,
      o: () => df
    });
    class bf extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function ef(ff) {
      return ff instanceof RangeError && /call stack/i.test(ff.message) || ff instanceof Error && "InternalError" === ff.name && /recursion/i.test(ff.message)
    }
    const Lf = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function nf(ff) {
      var tf;
      return ff instanceof WebAssembly.RuntimeError || ff instanceof bf || ef(ff) && Lf.test(null !== (tf = ff.stack) && void 0 !== tf ? tf : "")
    }

    function Ef(ff, tf) {
      if (nf(ff)) throw ff;
      console.error(tf, ff)
    }

    function af(ff, tf, If, ef, Lf) {
      if (tf % ef !== 0 || tf + If > ff.byteLength) throw new bf(`${Lf}: ${If} bytes at ${tf}, ${ef}-aligned, outside ${ff.byteLength} bytes of memory`)
    }

    function df(ff, tf, If, bf, ef) {
      return 0 === If ? null : (af(tf, If, bf * ff.BYTES_PER_ELEMENT, ff.BYTES_PER_ELEMENT, ef), new ff(tf, If, bf))
    }

    function sf(ff, tf, If, bf, ef) {
      return 0 === tf ? null : (af(ff, tf, If, bf, ef), new DataView(ff, tf, If))
    }
  },
  39749: (ff, tf, If) => {
    If.d(tf, {
      $: () => Ot,
      Ab: () => vf,
      B: () => At,
      C: () => yt,
      Cb: () => Nf,
      D: () => Pt,
      F: () => Zt,
      I: () => ot,
      K: () => ct,
      M: () => nt,
      P: () => Jt,
      S: () => Ut,
      V: () => Ct,
      Y: () => Tt,
      ab: () => ht,
      bb: () => kt,
      c: () => vt,
      f: () => xt,
      fb: () => rt,
      h: () => Lt,
      ib: () => wt,
      j: () => zt,
      lb: () => Kt,
      mb: () => lt,
      n: () => Dt,
      o: () => jt,
      p: () => bt,
      pb: () => hf,
      r: () => It,
      tb: () => St,
      ub: () => Ff,
      v: () => mt,
      wb: () => tt,
      yb: () => Rt,
      z: () => Yt,
      zb: () => ut
    });
    var bf = If(440),
      ef = If(922),
      Lf = If(929),
      nf = If(22),
      Ef = If(2847),
      af = If(1503),
      df = If(6254),
      sf = If(39754),
      Df = If(5190),
      zf = If(99),
      uf = If(799),
      Xf = If(1004),
      of = If(36),
      Cf = If(998),
      wf = If(775),
      Uf = If(1026),
      Jf = If(1038),
      rf = If(979),
      Tf = If(987),
      Of = If(791),
      kf = If(784),
      Kf = If(6964),
      lf = If(39759),
      Bf = If(1128),
      Qf = If(39767),
      Yf = If(39773),
      Af = If(39776),
      Sf = If(39784),
      Vf = If(37314),
      jf = If(39791),
      Rf = If(39794);
    const Pf = "bloxd-webgpuOffAfterLoss",
      yf = "context:webgl",
      mf = "probe:threw";

    function hf(ff) {
      return ff.includes("Web page caused context loss and was blocked")
    }

    function vf() {
      const ff = document.createElement("canvas");
      let tf = "";
      ff.addEventListener("webglcontextcreationerror", (ff => {
        tf = ff.statusMessage
      }));
      try {
        var If, bf;
        null === (If = ff.getContext("webgl")) || void 0 === If || null === (bf = If.getExtension("WEBGL_lose_context")) || void 0 === bf || bf.loseContext()
      } catch (ef) {
        return String(ef)
      }
      return tf
    }

    function Nf(ff) {
      let tf;
      try {
        tf = ff.getContext("webgl", {
          powerPreference: Of.c
        })
      } catch {
        tf = null
      }
      if (null === tf) return null;
      let If = null;
      try {
        const ff = tf.getParameter(tf.MAX_TEXTURE_SIZE);
        If = "number" === typeof ff && ff > 0 ? ff : null
      } catch {
        If = null
      }
      try {
        var bf;
        null === (bf = tf.getExtension("WEBGL_lose_context")) || void 0 === bf || bf.loseContext()
      } catch {}
      return If
    }
    const Gf = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Zf = "mali_valhall",
      xf = "mali_bifrost",
      Mf = "adreno_6",
      Wf = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const qf = new Set(["nvidia_pre_turing"]),
      gf = new Set(["intel_gen7_8"]),
      pf = new Set(["intel_gen11"]);

    function Ff(ff, tf) {
      return gf.has(tf) || "chrome_os" === ff && pf.has(tf)
    }
    const Hf = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const ft = new Set(["powervr_rogue"]);

    function tt(ff, tf) {
      if ("chrome_os" !== ff) return !1;
      const If = tf();
      return null !== If && ft.has((0, Lf.f)(If.vendor, If.renderer))
    }

    function It(ff) {
      return qf.has(ff)
    }

    function bt(ff, tf, If) {
      if ("android_qualcomm" === ff && tf === Mf && "mobileAndroid" === If) return "adreno6_webgl2";
      if (!Gf.has(ff)) return null;
      if ("android_arm" === ff && tf === xf) return "bifrost_webgl2";
      const bf = "windows_intel_low" === ff ? Wf.get(tf) : void 0;
      return void 0 !== bf ? bf : "android_arm" === ff && tf === Zf && "mobileAndroid" !== If ? "webgpu_default" : "webgl_default"
    }

    function et(ff) {
      return function(ff) {
        try {
          return ff()
        } catch {
          return null
        }
      }((() => {
        var tf, If, bf, nf;
        const Ef = null !== (tf = null === (If = ff.info) || void 0 === If ? void 0 : If.vendor) && void 0 !== tf ? tf : "";
        return "windows" === (0, zf.getOperatingSystem)() && "" !== Ef && "intel" !== (0, zf.normaliseGpuVendor)(Ef) ? null : ((0, zf.seedGpuVendor)(Ef), (0, Jf.g)() ? "webgl_default" : bt((0, ef.h)(), function(ff, tf, If) {
          return If !== xf || "" !== ff && !(0, Lf.j)(ff, xf) ? (0, Lf.e)(ff, tf) : xf
        }(Ef, null !== (bf = null === (nf = ff.info) || void 0 === nf ? void 0 : nf.architecture) && void 0 !== bf ? bf : "", (0, Lf.m)()), uf.siteUsed))
      }))
    }

    function Lt() {
      var ff;
      return {
        gpu: null !== (ff = navigator.gpu) && void 0 !== ff ? ff : null,
        webgl2: jf.g,
        webgl1: () => function(ff) {
          let tf, If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lf.e;
          try {
            tf = ff.getContext("webgl")
          } catch {
            tf = null
          }
          if (null === tf) return [yf];
          const bf = [];
          try {
            for (const ef of If.extensions) null === tf.getExtension(ef) && bf.push(ef);
            for (const [ef, Lf] of Object.entries(If.limits)) {
              const ff = tf[ef],
                If = "number" === typeof ff ? tf.getParameter(ff) : null;
              ("number" !== typeof If || If < Lf) && bf.push(`limit:${ef}`)
            }
            const ff = tf.getShaderPrecisionFormat(tf.VERTEX_SHADER, tf.HIGH_FLOAT);
            (null === ff || ff.precision < If.vertexHighFloatBits) && bf.push("precision:vertex_high_float")
          } catch {
            bf.push(mf)
          }
          try {
            var ef;
            null === (ef = tf.getExtension("WEBGL_lose_context")) || void 0 === ef || ef.loseContext()
          } catch {}
          return bf
        }(document.createElement("canvas")),
        webgl1First: () => Et((() => tt((0, zf.getOperatingSystem)(), Of.B))),
        offAfterLoss: ff => Et((() => ff ? (0, Cf.E)() : nf.c.isWebGpuOffAfterLoss())),
        fewWasmMemories: Tf.d,
        firefox148: rf.d,
        oldIntelDriver: ff => Et((() => (0, wf.e)(ff))),
        intelGen9: ff => Et((() => (0, wf.m)(ff))),
        storeIntelGen9Verdict: ff => {
          of.l.setItem(wf.z, ff)
        },
        gpuClassWebGlArm: et,
        storeGpuClassVerdict: ff => {
          of.l.setItem(wf.w, ff)
        },
        gpuClassOnWebGl: ff => (0, Uf.c)(ff),
        webGlDefaultFamily: ff => {
          var tf;
          const If = (0, Lf.e)(ff.vendor, ff.architecture),
            bf = null !== (tf = (0, zf.pageOperatingSystem)()) && void 0 !== tf ? tf : "other";
          return Ff(bf, If) || Et((() => function(ff, tf, If) {
            const bf = tf.architecture.toLowerCase(),
              Lf = ff => "" === bf || ff.includes(bf);
            if ("windows" !== ff || "amd" !== (0, zf.normaliseGpuVendor)(tf.vendor) || ![...Hf.values()].some(Lf)) return !1;
            const nf = If(),
              Ef = null === nf ? void 0 : (0, ef.l)(nf.renderer),
              af = void 0 === Ef ? void 0 : Hf.get(Ef);
            return void 0 !== af && Lf(af)
          }(bf, ff, (() => {
            var ff;
            return null !== (ff = (0, Of.o)()) && void 0 !== ff ? ff : (0, Of.B)()
          }))))
        },
        storeWebGlDefaultFamilyVerdict: ff => {
          of.l.setItem(wf.E, ff)
        },
        override: () => nt(),
        claimed: () => {
          const ff = dt((0, af.i)());
          return "webgpu" === ff && (0, Jf.g)() ? null : ff
        },
        webGpuSetting: () => {
          if ((0, Jf.g)()) return null;
          const ff = of.l.getItem(bf.vc);
          return "boolean" === typeof ff ? ff : null
        },
        heldBack: () => Uf.f,
        storeHoldbackSpared: ff => {
          of.l.setItem(wf.t, ff)
        },
        intelGen9OnWebGl: () => Uf.i,
        yD: () => Et((() => (0, Df.g)(zf.featureFlags.settings.canUseShaderPacks))),
        windows: () => Et((() => "windows" === (0, zf.getOperatingSystem)())),
        defaultCompatibility: Vf.b
      }
    }

    function nt() {
      let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Ef.n)("render") && "webgl1" === (0, Ef.k)("renderer")) return "webgl1";
      const tf = [() => new URLSearchParams(window.location.search).get(sf.c), () => of.l.getItem(sf.e), () => {
        const tf = localStorage.getItem(Pf);
        return null !== tf && ff && localStorage.removeItem(Pf), "1" === tf ? "webgl2" : null
      }];
      for (const If of tf) {
        let ff = null;
        try {
          ff = dt(If())
        } catch {}
        if (null !== ff) return ff
      }
      return null
    }

    function Et(ff) {
      try {
        return ff()
      } catch {
        return !1
      }
    }

    function dt(ff) {
      return "lite" === ff ? "webgpu" : "webgl2" === ff || "babylon" === ff ? "webgl" : null
    }

    function ct(ff) {
      return "none" === ff || "compatibility_mode" === ff
    }
    async function st() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt();
      const tf = await async function(ff) {
        var tf;
        const If = ut(ff),
          {
            source: bf
          } = If,
          ef = !If.asked,
          nf = "gpu" in If && If.heldBack,
          Ef = function(ff) {
            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return nf && !ct(ff) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: bf
            } : {
              reason: ff,
              adapter: tf,
              source: bf
            }
          };
        if (!("gpu" in If)) return Ef(If.refused);
        let af;
        try {
          af = await (0, Bf.j)((0, kf.n)(If.gpu, {
            compatibility: zt(ff, If)
          }), Nt, `requestAdapter didn't settle in ${Nt/1e3} s`)
        } catch {
          return Ef("adapter_error")
        }
        if ("string" === typeof af) return Ef(af);
        const {
          adapter: df,
          compatibility: sf
        } = af, Df = (0, kf.c)(df);
        if ((0, kf.i)(df)) return Ef("software_adapter", Df);
        const zf = ff.windows() && It((0, Lf.e)(Df.vendor, Df.architecture));
        if (ff.storeHoldbackSpared(zf), nf && !zf) return Ef("webgl_holdback");
        const uf = ff.intelGen9(df);
        ff.storeIntelGen9Verdict(uf);
        const Xf = uf ? null : ff.gpuClassWebGlArm(df);
        ff.storeGpuClassVerdict(null !== Xf && void 0 !== Xf && Xf);
        const of = ff.webGlDefaultFamily(Df);
        if (ff.storeWebGlDefaultFamilyVerdict(of), ef && ff.oldIntelDriver(df)) return Ef("old_intel_driver", Df);
        return Ef(null !== (tf = Dt(bf, {
          intelGen9: uf,
          webGlArm: Xf,
          webGlDefaultFamily: of
        }, ff)) && void 0 !== tf ? tf : sf ? "compatibility_mode" : "none", Df)
      }(ff);
      if (ct(tf.reason)) return {
        backend: "webgpu",
        ...tf
      };
      const If = "webgl1" === ff.override(),
        bf = "not_requested" === tf.reason && ("override" === tf.source || "claim" === tf.source),
        ef = !If && !bf && ff.webgl1First();
      if (!If && !ef && ff.webgl2()) return {
        backend: "webgl",
        ...tf
      };
      const nf = ff.webgl1();
      return 0 === nf.length ? {
        backend: "webgl1",
        ...tf
      } : ef && ff.webgl2() ? {
        backend: "webgl",
        ...tf
      } : {
        missing: nf
      }
    }

    function Dt(ff, tf, If) {
      let {
        intelGen9: bf,
        webGlArm: ef,
        webGlDefaultFamily: Lf
      } = tf;
      return "default" !== ff ? null : bf && If.intelGen9OnWebGl() ? "intel_gen9" : null !== ef && If.gpuClassOnWebGl(ef) ? "gpu_class_webgl" : Lf ? "gpu_wasm_arm" : null
    }

    function zt(ff, tf) {
      let {
        source: If
      } = tf;
      return "pack" === If || "claim" === If ? void 0 : (0, Vf.j)(If, ff.defaultCompatibility)
    }

    function ut(ff) {
      const tf = ff.override(),
        If = ff.webGpuSetting(),
        bf = null === tf && !0 !== If && ff.yD(),
        ef = null !== tf || null !== If || bf ? null : ff.claimed(),
        Lf = null !== tf ? "override" : !0 === If ? "setting" : bf ? "pack" : !1 === If ? "setting" : null !== ef ? "claim" : "default",
        nf = function(ff) {
          return "override" === ff || "setting" === ff
        }(Lf);
      if ("webgl" === tf || "webgl1" === tf || "webgl" === ef || "setting" === Lf && !1 === If) return {
        source: Lf,
        asked: nf,
        refused: "not_requested"
      };
      if (!ff.gpu) return {
        source: Lf,
        asked: nf,
        refused: "no_webgpu_api"
      };
      const Ef = "default" === Lf && ff.heldBack();
      if (Ef && !ff.windows()) return {
        source: Lf,
        asked: nf,
        refused: "webgl_holdback"
      };
      const af = nf ? null : function(ff, tf) {
        if (ff.offAfterLoss(tf)) return "off_after_loss";
        if (ff.fewWasmMemories()) return "few_wasm_memories";
        return ff.firefox148() ? "firefox_148" : null
      }(ff, "pack" === Lf);
      return null !== af ? {
        source: Lf,
        asked: nf,
        refused: Ef ? "webgl_holdback" : af
      } : {
        source: Lf,
        asked: nf,
        heldBack: Ef,
        gpu: ff.gpu
      }
    }
    let Xt = !1;
    async function ot(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt();
      if (null === ff) return null;
      const If = await st(tf);
      return Xt = !("missing" in If) && "webgpu" === If.backend && "claim" === If.source, "missing" in If ? If : {
        ...If,
        load: ff[If.backend]
      }
    }
    async function Ct(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt().gpu,
        bf = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== ff.backend) return !1;
      const ef = Qt(ff, tf, "indirectDraws", "off", "on");
      if (null !== ef) return ef;
      if (null !== ff.adapter && (0, wf.o)(ff.adapter, bf)) return !0;
      if (null === If) return !1;
      try {
        var Lf;
        const ff = await (0, Bf.j)(If.requestAdapter({
          powerPreference: "low-power"
        }).then((async ff => (null !== ff && await (0, kf.f)(ff), ff))), Nt, `the low-power requestAdapter didn't settle in ${Nt/1e3} s`);
        return (0, wf.o)(null !== (Lf = null === ff || void 0 === ff ? void 0 : ff.info) && void 0 !== Lf ? Lf : {}, bf)
      } catch (nf) {
        return nf instanceof Bf.e
      }
    }

    function wt(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, zf.pageOperatingSystem)();
      if ("webgpu" !== ff.backend) return !1;
      const ef = Qt(ff, tf, "terrainFetch", "texture", "storage");
      return null !== ef ? ef : null !== ff.adapter && ((0, wf.k)(ff.adapter, If) || (0, wf.g)(ff.adapter, bf))
    }

    function Ut(ff, tf) {
      if ("webgpu" !== ff.backend) return !1;
      const If = Qt(ff, tf, "skyOrder", "early", "last");
      return null !== If ? If : null !== ff.adapter && (0, Lf.e)(ff.adapter.vendor, ff.adapter.architecture) === Zf
    }

    function Jt(ff, tf) {
      if ("webgpu" !== ff.backend) return !1;
      const If = Qt(ff, tf, "uploadCopies", "off", "on");
      return null !== If ? If : null !== ff.adapter && "powervr_rogue" === (0, Lf.e)(ff.adapter.vendor, ff.adapter.architecture)
    }

    function rt(ff, tf, If) {
      if ("webgpu" !== ff.backend) return !1;
      const bf = Qt(ff, tf, "sceneDepth", "off", "on");
      return null !== bf ? bf : null !== ff.adapter && (0, wf.l)(ff.adapter, If)
    }

    function Tt(ff, tf) {
      return "webgl" === ff.backend ? Qt(ff, tf, "instancedTerrain", "1", "0") : null
    }

    function Ot(ff, tf) {
      return "webgl" === ff.backend ? Qt(ff, tf, "lifeformFold", "1", "0") : null
    }

    function kt(ff, tf) {
      if ("webgl" === ff.backend) {
        const If = !0 === Qt(ff, tf, "glFenceTrim", "on", "off"),
          bf = !0 === Qt(ff, tf, "constantArrays", "on", "off");
        return (If ? Sf.g : 0) | (bf ? Sf.d : 0)
      }
      return "webgpu" === ff.backend && !0 === Qt(ff, tf, "gpuWorkDoneTrim", "on", "off") ? Sf.k : 0
    }

    function Kt(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, zf.pageOperatingSystem)();
      if ("webgl" !== ff.backend) return 0;
      const bf = Qt(ff, tf, "vaoPool", "1", "0");
      if (!(null !== bf && void 0 !== bf ? bf : "ios" === If)) return 0;
      const ef = !0 === Qt(ff, tf, "vaoPoolSize", "256", "64");
      return Sf.o | (ef ? Sf.l : 0)
    }

    function lt(ff, tf) {
      return "webgpu" !== ff.backend || tf && (null === ff.adapter || !(0, Cf.F)(ff.adapter))
    }

    function Bt(ff, tf, If, bf) {
      const ef = new URLSearchParams(tf).get(If),
        Lf = null !== ef && void 0 !== ef ? ef : null === ff ? null : (0, af.e)(If);
      return null !== Lf && bf(Lf) ? (Xt ||= null === ef && "webgpu" === (null === ff || void 0 === ff ? void 0 : ff.backend), Lf) : null
    }

    function Qt(ff, tf, If, bf, ef) {
      const Lf = Bt(ff, tf, If, (ff => ff === bf || ff === ef));
      return null === Lf ? null : Lf === bf
    }

    function Yt(ff) {
      return null !== ff && "missing" in ff
    }

    function At(ff) {
      return 1 === ff.missing.length && ff.missing[0] === yf
    }

    function St(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Rt(),
        If = arguments.length > 2 ? arguments[2] : void 0;
      return tf ? function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nf.c,
          If = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const bf = "start_failed" === ff || "pipeline_failed" === ff,
            ef = (0, Rf.h)(ff, If),
            Lf = tf.turnOffWebGpuAfterDeviceLoss(bf ? "visible" : (0, Cf.m)((0, Xf.k)()), bf, ef);
          return Xt && (0, af.q)("webgpuLoss"), tf.isWebGpuOffAfterLoss() && "webgpu" === dt(of.l.getItem(sf.e)) && of.l.removeItem(sf.e), (0, Ef.n)("webgpuloss") && (0, df.e)((tf => {
            var If;
            tf.noteWebGpuLoss("wasm", Lf ? ff : `${ff}, which storage didn't keep`, null !== (If = ef.message) && void 0 !== If ? If : null)
          })), Lf
        } catch {
          return !1
        }
      }(ff, nf.c, If) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Vt = "framePacing";

    function jt(ff, tf) {
      const If = Bt("webgpu" === (null === tf || void 0 === tf ? void 0 : tf.backend) ? tf : null, ff, Vt, (ff => /^\d{1,9}$/.test(ff)));
      return null === If ? void 0 : Number(If)
    }

    function Rt() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === dt(new URLSearchParams(ff).get(sf.c))
      } catch {
        return !1
      }
    }

    function Pt(ff) {
      return !!yt(ff) || ff instanceof Error && !(ff instanceof WebAssembly.RuntimeError) && ff.message.startsWith(`${Kf.p.RenderSurfaceUnusable}:`)
    }

    function yt(ff) {
      const {
        name: tf,
        message: If
      } = null !== ff && void 0 !== ff ? ff : {};
      return "InvalidStateError" === tf && "string" === typeof If && If.startsWith("GPUDevice.")
    }

    function mt(ff) {
      const tf = ff;
      return "function" === typeof tf.Xp && "function" === typeof tf.Qp ? tf : null
    }

    function ht(ff) {
      return "function" === typeof ff.dz ? ff : null
    }
    const vt = "openRenderer";
    const Nt = 5e3,
      Gt = 15e3;
    async function Zt(ff, tf, If, bf, ef, Lf) {
      const nf = () => (0, Bf.j)(function(ff, tf, If, bf, ef, Lf) {
          const nf = (0, Qf.h)(ff, tf, (() => ff.dz(If, bf, ef, Lf.indirectHangs, Lf.storagePullBreaks, Lf.splitPassBreaks, Lf.earlySky, Lf.instancedTerrain, Lf.cellLight, Lf.framesAhead, Lf.webGpuRestores, Lf.bufferCopiesCrash, Lf.khrWarmLinks, Lf.heldFrames, Lf.lifeformFold, Lf.underwaterTwins, Lf.khrWarmGate, Lf.iosWebKit15))),
            {
              firstVertex: Ef
            } = Lf;
          return void 0 === Ef ? nf : nf.then((ff => ((0, Af.d)(If, Ef), ff)))
        }(ff, tf, If, bf, ef, Lf), Gt, `${Kf.p.RenderSurfaceUnusable}: the renderer didn't open in ${Gt/1e3} s`, it),
        Ef = new Yf.g(If);
      try {
        return await nf()
      } catch (af) {
        if (!(0, Yf.j)(af)) throw af;
        const ff = await Ef.waitForRestore();
        if ("restored" !== ff) throw af.message += "not_restored" === ff ? `; not restored in ${Yf.c/1e3} s` : "; no loss event", af;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await nf()
      } finally {
        Ef.stop()
      }
    }
    async function xt(ff, tf, If, bf, ef, Lf) {
      if ("function" !== typeof ff.o5) throw new Error("this core has no set_renderer");
      const nf = await Zt(tf, vt, If, ef, bf, Lf);
      try {
        ff.o5(nf)
      } catch (Ef) {
        throw it(nf), Ef
      }
    }

    function it(ff) {
      try {
        ff.free()
      } catch {}
    }
  },
  39948: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf
    });
    const bf = {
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
  39845: (ff, tf, If) => {
    If.d(tf, {
      e: () => Xf,
      g: () => of,
      h: () => zf,
      l: () => Df
    });
    const bf = 2e3,
      ef = "unavailable";
    let Lf = () => Promise.resolve().then((() => If(2205))),
      nf = null,
      Ef = null,
      af = df();

    function df() {
      let ff = () => {};
      return {
        promise: new Promise((tf => {
          ff = () => {
            tf(null)
          }
        })),
        resolve: ff
      }
    }

    function sf() {
      if (null === nf) {
        const ff = Lf();
        nf = ff, ff.then((tf => {
          nf === ff && (Ef = tf)
        }), (() => {
          nf === ff && (nf = null)
        }))
      }
      return nf
    }

    function Df() {
      sf().catch((() => {}))
    }

    function zf() {
      af.resolve()
    }

    function uf(ff, tf, If, bf) {
      if (null === ff) return {
        errorKind: tf,
        fingerprint: ef,
        dedupe: `${tf}|${bf}`
      };
      const {
        fingerprint: Lf
      } = ff.clientErrorKey(tf, If, bf);
      return {
        errorKind: tf,
        fingerprint: Lf,
        dedupe: Lf
      }
    }

    function Xf(ff, tf, If, bf) {
      return null === Ef ? bf ? (Df(), uf(null, ff, tf, If)) : null : uf(Ef, ff, tf, If)
    }
    async function of(ff, tf, If) {
      let ef;
      const Lf = new Promise((ff => {
        ef = setTimeout((() => {
          ff(null)
        }), bf)
      }));
      try {
        return uf(await Promise.race([sf(), Lf, af.promise]), ff, tf, If)
      } catch {
        return uf(null, ff, tf, If)
      } finally {
        clearTimeout(ef)
      }
    }
  },
  39841: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BUILT_IN_ANIMATIONS_SITE: () => bt,
      CAMERA_DIRECTOR_SITE: () => ct,
      CORE_ERRORS_SITE: () => Mf,
      EVENT_OVERFLOW_SITE: () => It,
      FIRST_VIEW_SITE: () => nt,
      GraphicsLostError: () => cI,
      JOIN_SITE: () => qf,
      LEAVE_SITE: () => gf,
      MAIN_THREAD_SITE: () => Et,
      MODEL_FEED_SITE: () => pf,
      MODEL_POOL_SITE: () => Ff,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => zt,
      NON_FATAL_REPORTS_PER_SESSION: () => Rt,
      PREVIEW_ANIMATIONS_SITE: () => tt,
      RENDER_RELOAD_SITE: () => ft,
      REQUEST_DEVICE_SITE: () => dt,
      TEXTURE_NAMES_SITE: () => Hf,
      TEXTURE_PACK_FEED_SITE: () => et,
      TEXTURE_PACK_SWAP_SITE: () => Lt,
      TurnstilePageError: () => TI,
      WASM_LOAD_SITE: () => Wf,
      countRenderLost: () => nb,
      crashError: () => Nt,
      crashReportsSettled: () => Ft,
      deviceLossFields: () => bI,
      deviceLossWords: () => Ib,
      flushCrashReports: () => gt,
      joinFailureCode: () => OI,
      loadRecoveryCode: () => XI,
      lokiTransport: () => ot,
      modelFailureCode: () => AI,
      readTrap: () => nI,
      renderLoss: () => Lb,
      renderReloadMessage: () => bb,
      reportBootUnshown: () => WI,
      reportCameraDirectorFault: () => FI,
      reportCoreErrors: () => tI,
      reportCrash: () => Gt,
      reportDataLoadFailure: () => Db,
      reportDisconnect: () => QI,
      reportDroppedRequiredLimits: () => CI,
      reportEventOverflow: () => mI,
      reportFirstViewNoTerrain: () => iI,
      reportFirstViewUnshown: () => MI,
      reportGlOpenReload: () => wI,
      reportLightFault: () => NI,
      reportLoadRecovery: () => oI,
      reportLoadReload: () => JI,
      reportMainStall: () => qI,
      reportMemoryShed: () => ZI,
      reportModelFailure: () => SI,
      reportModelPoolFailure: () => VI,
      reportModelsModuleRetry: () => jI,
      reportNoBackendRetry: () => zI,
      reportPageJoinFailure: () => KI,
      reportReconnectGaveUp: () => YI,
      reportRenderRecovery: () => Mt,
      reportRenderReload: () => db,
      reportReplayFault: () => pI,
      reportStaleBuildReload: () => ub,
      reportStoppedCore: () => aI,
      reportTerrainTextureFailure: () => cb,
      reportTexturePackFeedLoadFailure: () => PI,
      reportTexturePackKeptOut: () => yI,
      reportUnstreamedCoreLoad: () => rI,
      reportUnusedSeat: () => BI,
      reportWorkerLost: () => hI,
      reportWorkerStartTimeout: () => gI,
      reportWorldgenGaveUp: () => GI,
      reportWorldgenLoadFailure: () => RI,
      reportWorldgenWorkerLost: () => vI,
      resetCrashReports: () => Ht,
      setCrashAdPreload: () => lt,
      setCrashBackend: () => Kt,
      setCrashCoreRecycles: () => Bt,
      setCrashScreen: () => rt,
      setCrashTransport: () => Ut,
      showCrash: () => EI,
      showJoinFailure: () => kI,
      showUnsupported: () => sI,
      unknownSkyWords: () => fI,
      unsupportedCrashScreen: () => DI,
      warmCrashCounts: () => xt
    });
    var bf = If(743),
      ef = If(111),
      Lf = If(856),
      nf = If(1628),
      Ef = If(1494),
      af = If(2222),
      df = If(929),
      sf = If(2213),
      Df = If(6007),
      zf = If(39845),
      uf = If(6959),
      Xf = If(39848),
      of = If(37179),
      Cf = If(3130),
      wf = If(37173),
      Uf = If(6181),
      Jf = If(799),
      rf = If(791),
      Tf = If(3138),
      Of = If(8601),
      kf = If(1128),
      Kf = If(39859),
      lf = If(39887),
      Bf = If(39898),
      Qf = If(39900),
      Yf = If(39904),
      Af = If(39907),
      Sf = If(39826),
      Vf = If(3087),
      jf = If(3091),
      Rf = If(39929),
      Pf = If(39896),
      yf = If(39944),
      mf = If(39957),
      hf = If(5523),
      vf = If(39961),
      Nf = If(39767),
      Gf = If(39544),
      Zf = If(39963);
    const xf = "[bloxd-wasm-client]",
      Mf = "coreErrors",
      Wf = "wasmLoad",
      qf = "join",
      gf = "leave",
      pf = "modelFeed",
      Ff = "modelWorkerPool",
      Hf = "textureNames",
      ft = "renderReload",
      tt = "previewAnimations",
      It = "eventOverflow",
      bt = "builtInAnimations",
      et = "texturePackFeed",
      Lt = "texturePackSwap",
      nt = "firstView",
      Et = "mainThread",
      dt = "requestDevice",
      ct = "cameraDirector",
      st = 300,
      Dt = 64,
      zt = 8;
    let ut = 0;
    const Xt = new Set,
      ot = (ff, tf) => {
        const If = Qt[ff.kind],
          bf = {
            backend: Tt,
            adPreload: Ot,
            coreRecycles: kt
          };
        if (null === If) return void Ct(ff, tf, bf, null);
        const ef = (0, zf.e)(If, ff.message, ff.code, ff.fatal);
        null === ef ? qt("Loki", (async () => {
          Ct(ff, tf, bf, await (0, zf.g)(If, ff.message, ff.code))
        })) : Ct(ff, tf, bf, ef)
      };

    function Ct(ff, tf, If, bf) {
      let {
        backend: ef,
        adPreload: Lf,
        coreRecycles: nf
      } = If;
      const {
        kind: af,
        code: df,
        site: Df,
        fatal: zf,
        details: uf
      } = ff;
      if (!zf)
        if (null === bf || (0, sf.e)(bf.errorKind) || Xt.has(bf.dedupe)) {
          if (ut >= zt) return;
          ut++
        } else Xt.add(bf.dedupe);
      const Xf = {
        ...uf,
        kind: af,
        code: df,
        site: Df,
        fatal: String(zf),
        backend: ef
      };
      Lf && (Xf.adPreload = "true"), nf > 0 && (Xf.coreRecycles = String(nf)), null !== bf && (Xf.errorKind = bf.errorKind, Xf.fingerprint = bf.fingerprint), tf instanceof Error && "string" === typeof tf.stack && (Xf.causeStack = tf.stack.slice(0, 2e3)), (0, Ef.mw)(Nt(ff, tf), Xf)
    }
    let wt = ot;

    function Ut(ff) {
      const tf = wt;
      return wt = ff, tf
    }
    let Jt = () => {};

    function rt(ff) {
      const tf = Jt;
      return Jt = ff, tf
    }
    let Tt = "unpicked",
      Ot = !1,
      kt = 0;

    function Kt(ff) {
      Tt = ff
    }

    function lt(ff) {
      Ot = ff
    }

    function Bt(ff) {
      kt = ff
    }
    const Qt = {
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
      Yt = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      At = new Set(["unstreamedLoad"]),
      St = new Set(["linkCensus", "linksReadAfterView"]);

    function Vt(ff) {
      return St.has(ff) || At.has(ff)
    }
    let jt = !1;
    const Rt = 20,
      Pt = new Map;
    let yt = 0,
      mt = 0;
    const ht = new Set,
      vt = new Set;

    function Nt(ff, tf) {
      const If = Object.assign(new Error(`${ff.code}: ${ff.message}`), {
        name: "WasmClientCrash",
        cause: null !== tf && void 0 !== tf ? tf : void 0
      });
      return tf instanceof Error && tf.stack && (If.stack = tf.stack), If
    }

    function Gt(ff) {
      var tf, bf;
      const {
        kind: ef,
        code: Lf,
        site: nf,
        fatal: Ef,
        message: df,
        error: sf
      } = ff, Df = !1 !== ff.toTransport && !At.has(ef), zf = !Ef && Df && !St.has(ef), uf = {
        kind: ef,
        code: Lf,
        site: nf,
        fatal: Ef,
        message: df,
        details: null !== (tf = ff.details) && void 0 !== tf ? tf : {}
      }, Xf = `${Lf}@${nf}${void 0===ff.instance?"":`#${ff.instance}`}${Ef?"!":""}`, of = (null !== (bf = Pt.get(Xf)) && void 0 !== bf ? bf : 0) + 1;
      if (Pt.set(Xf, of), 1 === of && (Vt(ef) || Wt((() => {
          const tf = ff.countAs;
          void 0 === tf || ht.has(tf.errorKind) ? (0, af.j)(ef, Lf, df) : (0, af.h)(tf.errorKind, tf.code, `${tf.error.name}: ${tf.error.message}`)
        }))), void 0 !== ff.countAs && 1 === of && it(ff.countAs), of > 1 ? 0 === (of & of - 1) && Wt((() => {
          console.warn(`${xf} ${Lf} at ${nf} reported ${of} times`)
        })) : zf && yt >= Rt ? Wt((() => {
          console.warn(`${xf} ${ef} ${Lf} at ${nf}: ${df} (not sent: the session's ${Rt} went)`, uf.details, null !== sf && void 0 !== sf ? sf : "")
        })) : (zf && yt++, function(ff, tf, bf, ef) {
          var Lf, nf;
          const {
            kind: Ef,
            code: df,
            site: sf,
            fatal: Df,
            message: zf,
            details: uf
          } = ff;
          Wt((() => {
            (Df ? console.error : console.warn)(`${xf} ${Ef} ${df} at ${sf}: ${zf}`, uf, null !== tf && void 0 !== tf ? tf : "")
          }));
          const Xf = Yt[Ef],
            of = null !== (Lf = null !== (nf = Qt[Ef]) && void 0 !== nf ? nf : Xf) && void 0 !== Lf ? Lf : null;
          ef || null === of || Zt((async () => {
            const {
              reportCappedWasmFailure: tf,
              reportUncappedWasmFailure: bf,
              reportWasmFailure: ef
            } = await If.e(247).then((() => If(37167))), Lf = St.has(Ef) ? bf : void 0 === Xf ? ef : tf, nf = function(ff) {
              let {
                kind: tf,
                site: If,
                fatal: bf,
                details: ef
              } = ff;
              if ("crash" !== tf) return;
              return {
                ...ef,
                site: If,
                fatal: String(bf)
              }
            }(ff), sf = () => {
              void 0 === nf ? Lf(of, zf, df) : Lf(of, zf, df, nf)
            };
            Vt(Ef) ? (0, af.e)(sf) : sf()
          }));
          bf && Wt((() => {
            wt(ff, tf)
          }))
        }(uf, sf, Df, void 0 !== ff.countAs)), Ef) {
        var Cf;
        const tf = null !== (Cf = ff.screen) && void 0 !== Cf ? Cf : {
          text: (0, mf.d)(uf, !0),
          reload: !0,
          stillBlocked: null
        };
        Wt((() => {
          Jt(tf)
        }))
      }
      return uf
    }

    function Zt(ff) {
      qt("counts", (async () => {
        const {
          peekVisitSessionId: tf
        } = await Promise.resolve().then((() => If(1198)));
        null !== tf() && (await ff(), jt = !0)
      }))
    }

    function xt() {
      Promise.all([Promise.resolve().then((() => If(1198))), If.e(247).then((() => If(37167)))]).catch((ff => {
        console.warn(`${xf} the counts' modules didn't load ahead`, ff)
      }))
    }

    function it(ff) {
      ht.has(ff.errorKind) || (ht.add(ff.errorKind), Zt((async () => {
        const {
          reportClientError: tf
        } = await Promise.resolve().then((() => If(2200)));
        tf(ff.errorKind, ff.error, ff.code, !0, void 0, ff.fields)
      })))
    }

    function Mt(ff, tf) {
      qt("render_lost", (async () => {
        const [{
          reportClientError: bf
        }, {
          CAPPED_COUNTS_VISIT_CAP: ef
        }] = await Promise.all([Promise.resolve().then((() => If(2200))), If.e(247).then((() => If(37167)))]);
        bf("render_lost", tf, ff, !0, ef)
      }))
    }

    function Wt(ff) {
      try {
        ff()
      } catch (tf) {
        try {
          console.warn(`${xf} could not send a report`, tf)
        } catch {}
      }
    }

    function qt(ff, tf) {
      try {
        const If = tf().catch((tf => {
          console.warn(`${xf} could not send the report to ${ff}`, tf)
        })).finally((() => {
          vt.delete(If)
        }));
        vt.add(If)
      } catch (If) {
        console.warn(`${xf} could not send the report to ${ff}`, If)
      }
    }
    async function gt(ff) {
      let tf;
      (0, zf.h)();
      const If = new Promise((If => {
        tf = setTimeout(If, ff)
      }));
      await Promise.race([pt(), If]), clearTimeout(tf)
    }
    async function pt() {
      if (await Promise.allSettled([...vt]), jt) try {
        const {
          flushClientAnalyticsEvents: ff
        } = await Promise.resolve().then((() => If(1820)));
        await ff()
      } catch (ff) {
        console.warn(`${xf} could not send the counts`, ff)
      }
    }
    async function Ft() {
      for (; vt.size > 0;) await Promise.allSettled([...vt])
    }

    function Ht() {
      Pt.clear(), yt = 0, jt = !1, ut = 0, Xt.clear(), mt = 0, ht.clear(), (0, Xf.C)()
    }

    function fI(ff) {
      const tf = "object" === typeof ff && null !== ff ? ff.type : ff;
      return "string" !== typeof tf ? "sky not named" : `sky ${JSON.stringify(Array.from(tf).slice(0,Dt).join(""))}`
    }

    function tI(ff, tf, If, bf) {
      mt += tf;
      for (const {
          code: Ef,
          detail: af
        }
        of ff) {
        var ef, Lf, nf;
        const ff = (0, uf.Td)(Ef),
          tf = (0, Xf.f)(Ef, af),
          df = (0, Xf.r)(Ef, af),
          sf = tf ? "CORE-RenderLinkPending" : null !== df ? (0, Xf.p)(df) : `CORE-${ff}`,
          Df = (0, Xf.b)(Ef, af),
          zf = null === bf || void 0 === bf ? void 0 : bf(Ef, af),
          Cf = void 0 !== (null === Df || void 0 === Df ? void 0 : Df.gpuDetails),
          wf = Cf ? null === (ef = (0, rf.y)()) || void 0 === ef ? void 0 : ef.renderer : void 0,
          Uf = Cf ? ` ${(0,Xf.t)()}` : "",
          Jf = Array.from([wf && `gpu ${(0,of.d)(wf)}`, zf].filter(Boolean).join("; ")).slice(0, st).join(""),
          Tf = `core error ${ff}${null!==(Lf=null===Df||void 0===Df?void 0:Df.words)&&void 0!==Lf?Lf:""}${Uf}${Jf?`: ${Jf}`:""}`,
          Of = {
            errorCode: String(Ef),
            detail: String(af),
            droppedBefore: String(mt),
            wasmBuild: If.wasm,
            clientVersion: If.client,
            ...null === Df || void 0 === Df ? void 0 : Df.gpuDetails,
            ...bI(Ef, af)
          };
        (0, Xf.l)(Ef, af) ? Wt((() => {
          console.info(`${xf} coreError ${sf}: ${Tf} (not sent: a session's underwater twins note, no failure)`, Of)
        })): null !== Df && (0, Xf.z)(Df) ? Wt((() => {
          console.warn(`${xf} coreError ${sf}: ${Tf} (not sent: the session's render warnings of its kind went)`, Of)
        })) : II(Ef) ? Wt((() => {
          console.warn(`${xf} coreError ${sf}: ${Tf} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Of)
        })) : Gt({
          kind: tf || "recovered" === df ? "recovered" : LI(Ef, af),
          code: sf,
          site: Mf,
          fatal: !1,
          message: Tf,
          details: Of,
          instance: null !== (nf = null === Df || void 0 === Df ? void 0 : Df.instance) && void 0 !== nf ? nf : eI(Ef, af)
        })
      }
    }

    function II(ff) {
      if (ff !== uf.Q.AudioUnknownSound && ff !== uf.Q.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: tf,
        lobbyName: If
      } = (0, nf.c)();
      return null !== tf && (!!(0, bf.l)(tf) || ff === uf.Q.AudioUnknownSound && (0, ef.h)(tf, If))
    }

    function bI(ff, tf) {
      if (ff !== uf.Q.RenderDeviceLost) return;
      const If = tf >>> uf.Z.LINKS_IN_FLIGHT_SHIFT & uf.Z.LINKS_IN_FLIGHT_MAX,
        bf = tf >>> uf.Z.OLDEST_LINK_SHIFT & uf.Z.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(If),
        oldestLinkMs: String(bf * uf.Z.OLDEST_LINK_UNIT_MS)
      }
    }

    function eI(ff, tf) {
      return ff === uf.Q.RenderDeviceLost && 0 !== (tf & uf.Z.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function LI(ff, tf) {
      return ff === uf.Q.JobsHeapGaveUp ? "meshHeap" : (0, Xf.h)(ff, tf) ? "linksReadAfterView" : (0, Xf.e)(ff, tf) ? "linkCensus" : "coreError"
    }

    function nI(ff) {
      return (0, vf.k)(ff instanceof Nf.e ? ff.trap : ff, Vf.A, Vf.Y)
    }

    function EI(ff, tf, If) {
      return dI(ff, tf, If, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function aI(ff, tf, If) {
      return dI(ff, tf, If, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function dI(ff, tf, If, bf, ef) {
      let {
        memoryDetails: Lf = {},
        memoryStep: nf
      } = bf;
      const {
        code: Ef,
        details: af,
        message: df
      } = (0, Kf.Q)(ff, tf), sf = [];
      Object.assign(af, (0, Gf.c)(ff.error)), null !== If && (af.trapKind = If.kind, null !== If.panic && (af.panic = (0, vf.j)(If.panic)), If.refusedBytes > 0 && (af.refusedAllocation = String(If.refusedBytes)), sf.push((0, vf.m)(If.kind, If.refusedBytes))), void 0 !== nf && sf.push(`memory=${nf}`);
      const Df = ff.error instanceof cI;
      return Gt({
        kind: "crash",
        code: Ef,
        site: ff.site,
        fatal: ef,
        message: [...sf, df].join("; "),
        details: {
          ...af,
          ...Lf,
          ...void 0 === nf ? {} : {
            memoryStep: nf
          }
        },
        error: ff.error,
        screen: Df ? DI("graphicsLost") : void 0
      })
    }
    class cI extends Error {}

    function sI(ff, tf, If) {
      return Gt({
        kind: "unsupported",
        code: tf,
        site: Wf,
        fatal: !0,
        message: If,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: ff,
          status: tf
        },
        screen: DI(ff)
      })
    }

    function DI(ff) {
      const tf = (0, Lf.x)(Jf.siteUsed),
        If = (0, mf.s)(ff, tf),
        bf = "noContext" === ff || "graphicsLost" === ff ? (0, mf.l)(ff, tf) : null;
      return {
        text: If,
        reload: "general:tryAgain" === If.confirm,
        stillBlocked: bf
      }
    }

    function zI(ff, tf, If) {
      return Gt({
        kind: "recovered",
        code: "reprobed" === ff ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Wf,
        fatal: !1,
        message: If,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: tf,
          step: ff
        }
      })
    }
    const uI = 9;

    function XI(ff) {
      const tf = "recovered" === ff.outcome ? "recovered" : "gave_up",
        If = "load" === ff.step ? `wasm_load_${tf}${ff.oom?"_oom":""}` : `no_context_${tf}`;
      return "recovered" === ff.outcome ? `${If}_t${Math.min(ff.tries,uI)}` : "load" === ff.step ? `${If}_${ff.stage}` : If
    }

    function oI(ff) {
      const {
        step: tf,
        outcome: If,
        tries: bf,
        detail: ef,
        details: Lf = {}
      } = ff, nf = "load" === ff.step ? {
        stage: ff.stage,
        ...ff.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Gt({
        kind: "recovered",
        code: XI(ff),
        site: Wf,
        fatal: !1,
        message: ef,
        details: {
          ...Lf,
          step: tf,
          outcome: If,
          tries: String(bf),
          ...nf
        }
      })
    }

    function CI(ff) {
      return Gt({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: dt,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ff.join(",")
        }
      })
    }

    function wI(ff) {
      return Gt({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Wf,
        fatal: !1,
        message: ff
      })
    }
    const UI = "reload=wasm";

    function JI(ff, tf, If) {
      return Gt({
        kind: "unsupported",
        code: tf,
        site: Wf,
        fatal: !1,
        message: [UI, If].join("; "),
        details: {
          cause: ff,
          status: tf,
          fallback: "wasmReload"
        }
      })
    }

    function rI() {
      const {
        code: ff,
        message: tf
      } = hf.d;
      return Gt({
        kind: "unstreamedLoad",
        code: ff,
        site: Wf,
        fatal: !1,
        message: tf
      })
    }
    class TI extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function OI(ff) {
      return ff instanceof Yf.m ? 0 === ff.code ? "JOIN-matchmake" : `JOIN-${ff.code}` : ff instanceof Yf.d ? 0 === ff.code ? `JOIN-${ff.stage}` : `JOIN-${ff.stage}-${ff.code}` : ff instanceof Qf.d ? "JOIN-gameCode" : ff instanceof TI ? "JOIN-turnstilePage" : ff instanceof Yf.t ? "JOIN-trafficCheck" : ff instanceof Of.d ? "JOIN-timeout" : "JOIN-network"
    }

    function kI(ff, tf) {
      const If = (0, Gf.f)(ff),
        bf = {
          wasmBuild: tf.wasm,
          clientVersion: tf.client
        },
        ef = ff instanceof TI ? {
          text: (0, mf.n)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Lf = (0, Af.f)(ff),
        nf = "expected" !== Lf;
      return Gt({
        kind: "join",
        code: OI(ff),
        site: qf,
        fatal: !0,
        message: If,
        details: bf,
        error: ff,
        screen: ef,
        toTransport: nf,
        instance: Lf
      })
    }

    function KI(ff, tf, If) {
      var bf;
      const ef = (0, Af.f)(ff),
        Lf = {
          cause: (ff instanceof Yf.d || ff instanceof Yf.m) && null !== (bf = ff.serverText) && void 0 !== bf ? bf : "",
          sinceJoinStart: (0, Tf.d)(If.sinceJoinStartMs),
          game: If.game,
          ...(0, Tf.i)(),
          wasmBuild: tf.wasm,
          clientVersion: tf.client
        };
      return Gt({
        kind: "pageJoin",
        code: OI(ff),
        site: qf,
        fatal: !1,
        message: (0, Gf.f)(ff),
        details: Lf,
        error: ff,
        toTransport: "unrecognised" === ef,
        instance: ef
      })
    }
    const lI = {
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

    function BI(ff, tf) {
      let {
        unused: If,
        answered: bf,
        yV: ef
      } = ff;
      const {
        code: Lf,
        message: nf
      } = lI[If], Ef = {
        unused: If,
        answered: String(bf),
        yV: String(ef),
        wasmBuild: tf.wasm,
        clientVersion: tf.client
      };
      return Gt({
        kind: "seat",
        code: Lf,
        site: qf,
        fatal: !1,
        message: nf,
        details: Ef
      })
    }

    function QI(ff, tf, If) {
      var bf;
      let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (bf = ff.name) && void 0 !== bf ? bf : String(ff.code);
      const Lf = {
          closeCode: String(ff.code),
          recognised: String(null !== ff.name),
          closeReason: If.closeReason,
          sinceJoined: (0, Tf.d)(If.sinceJoinedMs),
          game: If.game,
          ...(0, Tf.i)(),
          wasmBuild: tf.wasm,
          clientVersion: tf.client
        },
        nf = null === ff.name && !(0, Tf.g)(ff.code);
      return Gt({
        kind: "disconnect",
        code: ef,
        site: gf,
        fatal: !1,
        message: "Left room",
        details: Lf,
        toTransport: nf
      })
    }

    function YI(ff, tf) {
      const If = {
        ...(0, Cf.A)(ff),
        wasmBuild: tf.wasm,
        clientVersion: tf.client
      };
      return Gt({
        kind: "disconnect",
        code: `reconnect-${(0,Cf.y)(ff)}`,
        site: qf,
        fatal: !1,
        message: "Reconnect failed",
        details: If
      })
    }

    function AI(ff) {
      return ff.error instanceof jf.g ? `MODEL-${ff.error.status}` : ff.error instanceof Rf.m ? "MODEL-ring" : "MODEL-network"
    }

    function SI(ff, tf) {
      const If = AI(ff),
        bf = `model file ${ff.file} ${ff.startup?"(startup) ":""}could not load`,
        ef = {
          file: String(ff.file),
          url: ff.url,
          wasmBuild: tf.wasm,
          clientVersion: tf.client
        };
      return Gt({
        kind: ff.startup ? "model" : "modelLate",
        code: If,
        site: pf,
        fatal: ff.startup,
        message: bf,
        details: ef,
        error: ff.error
      })
    }

    function VI(ff, tf) {
      const If = {
        wasmBuild: tf.wasm,
        clientVersion: tf.client
      };
      return Gt({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Ff,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: If,
        error: ff
      })
    }

    function jI(ff, tf, If) {
      const bf = {
        delayMs: String(tf),
        wasmBuild: If.wasm,
        clientVersion: If.client
      };
      ff instanceof jf.g && (bf.status = String(ff.status));
      return Gt({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Ff,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: bf,
        error: ff
      })
    }

    function RI(ff, tf) {
      const If = {
        wasmBuild: tf.wasm,
        clientVersion: tf.client
      };
      return Gt({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Kf.L,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: If,
        error: ff
      })
    }

    function PI(ff, tf) {
      const If = {
        wasmBuild: tf.wasm,
        clientVersion: tf.client
      };
      return Gt({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: et,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: If,
        error: ff
      })
    }

    function yI(ff, tf, If, bf) {
      const ef = {
        wasmBuild: bf.wasm,
        clientVersion: bf.client
      };
      return Gt({
        kind: "texturePackKeptOut",
        code: (0, Df.h)("wasm", ff, tf),
        site: Lt,
        fatal: !1,
        message: tf.detail,
        details: ef,
        error: If
      })
    }

    function mI(ff, tf) {
      const {
        frames: If,
        acks: bf,
        mask: ef,
        outcome: Lf
      } = ff, nf = {
        frames: String(If),
        acks: String(bf),
        mask: String(ef),
        outcome: null !== Lf && void 0 !== Lf ? Lf : "resynced",
        wasmBuild: tf.wasm,
        clientVersion: tf.client
      };
      return Gt({
        kind: "recovered",
        code: "rejoined" === Lf ? "CORE-eventOverflowRejoin" : "failed" === Lf ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: It,
        fatal: !1,
        message: `the event buffer refused records in ${If} frames`,
        details: nf
      })
    }

    function hI(ff, tf, If) {
      return Gt({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ff,
        fatal: !1,
        message: `a ${ff} worker was lost`,
        details: {
          reason: tf,
          wasmBuild: If.wasm,
          clientVersion: If.client
        }
      })
    }

    function vI(ff, tf, If, bf) {
      const ef = {
          reason: ff,
          pageBuild: bf.build,
          pageAgeMin: String(Math.floor(bf.ageMs / 6e4)),
          wasmBuild: If.wasm,
          clientVersion: If.client
        },
        Lf = tf ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Gt({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Kf.L,
        fatal: !1,
        message: Lf,
        details: ef
      })
    }

    function NI(ff, tf, If) {
      const bf = {
        wasmBuild: If.wasm,
        clientVersion: If.client
      };
      return Gt({
        kind: "recovered",
        code: ff,
        site: Kf.v,
        fatal: !1,
        message: tf,
        details: bf
      })
    }

    function GI(ff, tf) {
      const If = {
        lastReason: ff,
        wasmBuild: tf.wasm,
        clientVersion: tf.client
      };
      return Gt({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Kf.L,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: If
      })
    }

    function ZI(ff, tf, If) {
      return Gt({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Kf.s,
        fatal: !1,
        message: `${(0,Sf.p)(ff)}: the session shed load`,
        details: {
          cause: ff,
          ...tf,
          wasmBuild: If.wasm,
          clientVersion: If.client
        }
      })
    }

    function xI(ff, tf, If, bf) {
      var ef, Lf;
      return {
        game: ff,
        cause: tf,
        census: null === If ? "none" : JSON.stringify(If),
        gpu: null !== (ef = null === (Lf = (0, rf.y)()) || void 0 === Lf ? void 0 : Lf.renderer) && void 0 !== ef ? ef : "",
        browser: (0, Xf.t)(),
        wasmBuild: bf.wasm,
        clientVersion: bf.client
      }
    }

    function iI(ff, tf, If, bf) {
      const ef = (0, Xf.w)(),
        Lf = {
          ...xI(ff, tf, If, bf),
          renderWarned: String(ef)
        },
        nf = `first view drew no whole terrain in ${Pf.f/1e3} s, ${tf}${ef?", render warned":""}`;
      return Gt({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: nt,
        fatal: !1,
        message: nf,
        details: Lf
      })
    }

    function MI(ff, tf, If, bf, ef) {
      const Lf = {
          ...xI(ff, If.cause, bf, ef),
          waitedMs: String(Math.round(tf.waitedMs)),
          visibleMs: String(Math.round(tf.visibleMs)),
          drawnMs: String(Math.round(tf.drawnMs)),
          frames: String(tf.frames),
          renderPending: String(If.renderPending),
          viewWait: null === If.wait ? "none" : If.wait.slice(0, 6).join(",")
        },
        nf = (0, lf.j)(tf, If);
      return Gt({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: nt,
        fatal: !1,
        message: nf,
        details: Lf
      })
    }

    function WI(ff, tf, If, bf) {
      var ef, Lf;
      const nf = {
          game: ff,
          step: tf.step,
          end: tf.end,
          matchmaking: String(If.matchmaking),
          pack: String(If.pack),
          videoAd: If.videoAd,
          stepVisibleMs: String(Math.round(tf.stepVisibleMs)),
          visibleMs: String(Math.round(tf.visibleMs)),
          stepWaitedMs: String(Math.round(tf.stepWaitedMs)),
          waitedMs: String(Math.round(tf.waitedMs)),
          hides: String(tf.hides),
          seenMs: String(Math.round(tf.seenMs)),
          rafs: String(tf.rafs),
          timers: String(tf.timers),
          timerGapMs: String(Math.round(tf.timerGapMs)),
          gpu: null !== (ef = null === (Lf = (0, rf.y)()) || void 0 === Lf ? void 0 : Lf.renderer) && void 0 !== ef ? ef : "",
          browser: (0, Xf.t)(),
          wasmBuild: bf.wasm,
          clientVersion: bf.client
        },
        Ef = (0, Bf.d)(tf, If);
      return Gt({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: nt,
        fatal: !1,
        message: Ef,
        details: nf
      })
    }

    function qI(ff, tf, If, bf, ef) {
      const Lf = (0, wf.d)(),
        nf = (0, wf.c)(ff, tf, If, bf, Lf),
        Ef = {
          gpuModel: Lf,
          wasmBuild: ef.wasm,
          clientVersion: ef.client
        };
      return Gt({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Et,
        fatal: !1,
        message: nf,
        details: Ef
      })
    }

    function gI(ff, tf, If) {
      return Gt({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ff,
        fatal: !1,
        message: `a ${ff} worker did not start`,
        details: {
          waitedMs: String(Math.round(tf)),
          wasmBuild: If.wasm,
          clientVersion: If.client
        }
      })
    }

    function pI(ff, tf, If) {
      return Gt({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ff,
        fatal: !1,
        message: `the replay's ${ff} failed`,
        details: {
          wasmBuild: If.wasm,
          clientVersion: If.client
        },
        error: tf
      })
    }

    function FI(ff, tf) {
      const If = {
          wasmBuild: tf.wasm,
          clientVersion: tf.client
        },
        bf = ff instanceof Error ? ff.message : String(ff);
      return Gt({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: ct,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: If,
        instance: bf,
        error: ff
      })
    }
    const HI = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function fb(ff) {
      if (0 === ff) return "none";
      const tf = [60, 600, 3600].find((tf => ff < tf));
      return void 0 === tf ? "ge3600" : `lt${tf}`
    }

    function tb(ff, tf) {
      return null === ff ? "unbound" : (0, Uf.g)(tf - ff)
    }

    function Ib(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (ff & uf.Z.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ff & uf.Z.LINKS_RUNNING) ? "links running" : "", `frames ${(0,of.d)(fb(ff&uf.Z.FRAMES))}`, `up ${(0,of.d)(tb(tf,If))}`].filter(Boolean).join(", ")
    }

    function bb(ff, tf, If) {
      const bf = "lost" === tf && void 0 !== If ? ` (${If})` : "";
      return `the ${ff} ${HI[tf]}${bf}`
    }
    const eb = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Lb(ff, tf, If, bf) {
      var ef;
      let {
        restoreLost: Lf = !1,
        adapterRemembered: nf = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Ef = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const af = null === If || void 0 === If ? void 0 : If.message,
        df = "pipeline_failed" === tf ? tf : If instanceof kf.e ? "timeout" : (0, Uf.r)("frames_refused" === tf, "string" === typeof af ? af : ""),
        sf = null === bf.boundAtMs ? "unbound" : `up${(0,Uf.e)(Ef-bf.boundAtMs)}`,
        Df = null === bf.adapter ? "no adapter" : (0, Uf.n)(bf.adapter),
        zf = `${!0===bf.indirectHangs?" ih":""}${!0===bf.restoresSkipped?" nr":""}${Lf?" rl":""}${nf?" ar":""}`,
        uf = `${df} ${(0,kf.f)()?"hidden":"visible"} ${sf}${zf} ${Df}`;
      if ("webgpu" !== ff || "lost" !== tf && "frames_refused" !== tf) return {
        detail: uf,
        count: void 0
      };
      return {
        detail: uf,
        count: {
          errorKind: "render_lost",
          error: new Error(uf),
          code: (0, Uf.z)(df, null !== (ef = bf.boundAtMs) && void 0 !== ef ? ef : Ef, Ef).code,
          fields: {
            renderBackend: Zf.e.webgpu
          }
        }
      }
    }

    function nb(ff, tf, If) {
      const {
        count: bf
      } = Lb("webgpu", ff, tf, If);
      void 0 !== bf && it(bf)
    }
    const Eb = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function ab(ff) {
      var tf;
      return null !== (tf = ff instanceof Error ? ff.reason : void 0) && void 0 !== tf ? tf : ""
    }

    function db(ff, tf, bf) {
      var ef, Lf, nf, Ef, af;
      let {
        from: sf,
        cause: Df = "lost",
        restoreLost: zf = !1,
        adapterRemembered: uf = !1,
        error: Cf,
        context: wf = eb,
        session: rf = Eb
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Tf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Of,
        count: kf
      } = Lb(ff, Df, Cf, wf, {
        restoreLost: zf,
        adapterRemembered: uf
      }, Tf), Kf = {
        reloadFrom: null !== sf && void 0 !== sf ? sf : "",
        losses: String(tf),
        cause: Df,
        detail: Of,
        vendor: null !== (ef = null === (Lf = wf.adapter) || void 0 === Lf ? void 0 : Lf.vendor) && void 0 !== ef ? ef : "",
        architecture: null !== (nf = null === (Ef = wf.adapter) || void 0 === Ef ? void 0 : Ef.architecture) && void 0 !== nf ? nf : "",
        indirectHangs: String(wf.indirectHangs),
        restoresSkipped: String(wf.restoresSkipped),
        restoreLost: String(zf),
        adapterRemembered: String(uf),
        lossReason: ab(Cf),
        samples: String(rf.samples),
        sunShadows: String(rf.sunShadows),
        renderDistance: String(rf.renderDistance),
        gpuFamily: null !== (af = (0, df.d)()) && void 0 !== af ? af : "",
        browser: (0, Xf.t)(),
        siteUsed: Jf.siteUsed,
        wasmBuild: bf.wasm,
        clientVersion: bf.client
      }, lf = "webgpu" !== ff && void 0 !== sf ? function(ff, tf, If, bf) {
        return `: ${ff}, ${tf?"restore lost":"not restored"}, up ${(0,of.d)(tb(If,bf))}`
      }(sf, zf, wf.boundAtMs, Tf) : "", Bf = `${bb(ff,Df)}${lf}`, Qf = Gt({
        kind: "recovered",
        code: "CORE-renderLost",
        site: ft,
        fatal: !1,
        message: Bf,
        details: Kf,
        error: Cf,
        countAs: kf
      });
      return qt("ga", (async () => {
        const {
          logError: tf
        } = await Promise.resolve().then((() => If(5273))), bf = `${Uf.c["webgpu"===ff?"WebGPU":"WebGL2"]}\n Error: ${Of}`;
        tf("warning", bf), tf("error", bf)
      })), Qf
    }

    function cb(ff, tf) {
      var If, bf;
      const ef = null === ff.name ? "TEXTURE-sources" : null === ff.url ? "TEXTURE-nourl" : ff.error instanceof yf.d ? `TEXTURE-${ff.error.status}` : "TEXTURE-network",
        Lf = null === ff.name ? "terrain textures could not load" : `terrain texture ${ff.name} could not load`,
        nf = {
          texture: null !== (If = ff.name) && void 0 !== If ? If : "",
          url: null !== (bf = ff.url) && void 0 !== bf ? bf : "",
          wasmBuild: tf.wasm,
          clientVersion: tf.client
        };
      return Gt({
        kind: "terrainTexture",
        code: ef,
        site: Kf.I,
        fatal: !1,
        message: Lf,
        details: nf,
        error: ff.error
      })
    }
    const sb = {
      previewAnimations: {
        site: tt,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: bt,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Db(ff, tf, If, bf) {
      const {
        site: ef,
        prefix: Lf,
        name: nf
      } = sb[ff], {
        stage: Ef,
        error: af
      } = If;
      return Gt({
        kind: ff,
        code: "decode" === Ef ? null === af ? `${Lf}-decode` : `${Lf}-trap` : af instanceof jf.g ? `${Lf}-${af.status}` : `${Lf}-network`,
        site: ef,
        fatal: !1,
        message: "decode" === Ef ? `${nf} did not decode` : `${nf} could not load`,
        details: {
          url: tf,
          wasmBuild: bf.wasm,
          clientVersion: bf.client
        },
        error: af
      })
    }
    const zb = "staleBuild";

    function ub(ff, tf, If) {
      const bf = {
          failedSite: ff.site,
          url: ff.url,
          from: ff.from,
          sameBuild: String(ff.from === tf),
          reloadMs: String(Math.max(0, Date.now() - ff.at)),
          wasmBuild: If.wasm,
          clientVersion: If.client
        },
        ef = `reloaded into a newer build after ${ff.site} failed to load: ${ff.error}`;
      return Gt({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: zb,
        fatal: !1,
        message: ef,
        details: bf
      })
    }
  },
  39896: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      f: () => ef,
      g: () => nf,
      i: () => af
    });
    var bf = If(6964);
    const ef = 3e4,
      Lf = 900;

    function nf(ff, tf) {
      const If = null === ff ? 0 : tf - ff;
      return If <= Lf ? If : 0
    }
    class Ef {
      constructor(ff) {
        this.Vs = ff, this.waitedMs = 0, this.lastMs = null
      }
      frame(ff, tf) {
        return !!tf || (this.waitedMs += nf(this.lastMs, ff), this.lastMs = ff, !(this.waitedMs < ef) && (this.Vs(), !0))
      }
    }

    function af(ff, tf) {
      return 0 === (ff & bf.$.ChunkRequested) ? "no_chunk_request" : 0 === (ff & bf.$.ChunkStored) ? "chunk_not_stored" : 0 === (ff & bf.$.MeshLanded) ? "not_meshed" : null === tf ? "no_frame_drawn" : 0 === tf.terrainParts ? "no_terrain_parts" : tf.terrainCompiling > 0 ? "terrain_compiling" : tf.terrainOpaque + tf.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39887: (ff, tf, If) => {
    If.d(tf, {
      c: () => af,
      e: () => nf,
      i: () => Df,
      j: () => sf,
      k: () => df
    });
    var bf = If(861),
      ef = If(39896);
    const Lf = ["view", "startup", "skipped"];

    function nf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
      return 0 === ff.clientWidth || 0 === ff.clientHeight || 0 === tf.width || 0 === tf.height
    }

    function Ef(ff) {
      if (null === ff) return "none";
      const [tf, If, bf, ef] = ff, Lf = [
        ["link", tf],
        ["terrain", If],
        ["held", bf],
        ["other", ef]
      ];
      let nf = "none",
        Ef = 0;
      for (const [af, df] of Lf) df > Ef && (nf = af, Ef = df);
      return nf
    }
    class af {
      constructor(ff) {
        this.gap = ff, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ff, tf) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ff, tf || this.pageShown(ff))
      }
      pageShown(ff) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ff, this.gap.restart(ff))
      }
      animationFrame(ff, tf, If) {
        !this.open || null === this.visibleFromMs || ff <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === tf ? this.gap.paced() : "skipped" === tf ? this.undrawn.skipped++ : "none" === tf && this.undrawn[If ? "startup" : "view"]++)
      }
      frame(ff) {
        this.open && (this.drawnMs += (0, ef.g)(this.lastFrameMs, ff), this.lastFrameMs = ff, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ff, tf) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const If = null === this.visibleFromMs ? null : this.gap.words(!1, tf);
        return this.gap.stop(), {
          end: ff,
          waitedMs: Math.max(tf - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(tf - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: If
        }
      }
    }

    function df(ff) {
      return ff < 5e3 ? "brief" : ff < 15e3 ? "short" : ff < 6e4 ? "long" : "very_long"
    }

    function sf(ff, tf) {
      var If, bf;
      const ef = [...null === ff.page ? [] : ff.page.split(" "), ...Lf.filter((tf => ff.undrawn[tf] > 0)).map((ff => `undrawn:${ff}`)), ...tf.canvasEmpty ? ["canvas:empty"] : []];
      return Df([
        ["", `first view unshown, ${tf.cause}, ended ${ff.end}`],
        [", ", 0 === ff.visibleMs ? "visible none" : `visible ${df(ff.visibleMs)}`],
        [", ", 0 === ff.frames ? "no frames" : `drew ${df(ff.drawnMs)}`], ...ef.map(((ff, tf) => [0 === tf ? ", " : " ", ff])), [", ", `waited ${df(ff.waitedMs)}`],
        [", ", tf.bound ? "bound" : "unbound"], ...tf.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", tf.startupLoaded ? "startup in" : "startup out"],
        [", ", tf.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${Ef(tf.wait)}${(null!==(If=null===(bf=tf.wait)||void 0===bf?void 0:bf[4])&&void 0!==If?If:0)>0?" gapped":""}`]
      ])
    }

    function Df(ff) {
      let tf = "";
      for (const [If, ef] of ff) {
        const ff = tf + If + ef;
        if (ff.length > bf.bb) break;
        tf = ff
      }
      return tf
    }
  },
  39900: (ff, tf, If) => {
    If.d(tf, {
      A: () => Xf,
      d: () => bf,
      f: () => wf,
      i: () => of,
      m: () => Cf,
      p: () => zf,
      r: () => uf,
      u: () => sf,
      w: () => Df
    });
    class bf extends Error {
      constructor(ff) {
        super(`the join's code did not load: ${ff instanceof Error?ff.message:String(ff)}`, {
          cause: ff
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ff || void 0 === ff ? void 0 : ff.request
      }
    }
    let ef = null,
      Lf = null,
      nf = null;
    const Ef = [];
    let af = null;

    function df(ff, tf) {
      try {
        ff(tf)
      } catch (If) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", If)
      }
    }

    function sf() {
      return af
    }

    function Df(ff) {
      null === af ? Ef.push(ff) : df(ff, af)
    }

    function zf(ff) {
      return ef ??= Promise.all([If.e(97), If.e(131), If.e(190), If.e(104), If.e(253), If.e(284), If.e(129), If.e(272), If.e(308), If.e(125), If.e(309), If.e(118), If.e(251), If.e(107), If.e(56), If.e(122), If.e(198), If.e(290), If.e(152), If.e(310), If.e(79)]).then((() => If(44191))).then((tf => {
        tf.loadAudio(ff), af = tf;
        for (const ff of Ef.splice(0)) df(ff, tf);
        return tf
      })).catch((ff => {
        throw ef = null, ff
      })), ef
    }
    async function uf(ff, tf) {
      try {
        const If = await zf(ff);
        await If.loadClientGame(tf)
      } catch (If) {
        throw new bf(If)
      }
    }

    function Xf(ff, tf) {
      Lf = {
        running: ff,
        shell: tf
      }
    }

    function of() {
      return nf
    }
    async function Cf(ff) {
      const tf = Lf;
      if ((null === tf || void 0 === tf ? void 0 : tf.running) !== ff) throw new Error("the core's session has ended");
      const If = await zf(tf.shell.audio).catch((ff => {
        throw new bf(ff)
      }));
      if (null !== nf) return nf;
      if (Lf !== tf || ff.isStopped) throw new Error("the core stopped while the game code loaded");
      if (nf = If.startGameHost(ff, tf.shell), null === nf) throw new Error("the core's shared tables didn't read, so the game can't start");
      return nf
    }

    function wf() {
      null !== nf && (null !== af ? af.endGameHost(nf) : nf.closeGame()), nf = null, Lf = null
    }
  },
  39759: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = {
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
  39773: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      g: () => nf,
      j: () => ef,
      l: () => Lf
    });
    const bf = 1e4;

    function ef(ff) {
      return ff instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ff.message)
    }

    function Lf(ff) {
      return ff instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ff.message)
    }
    class nf {
      constructor(ff) {
        var tf, If;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ff => {
          var tf;
          ff.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (tf = this.wake) || void 0 === tf || tf.call(this)
        }, this.onRestored = () => {
          var ff;
          this.restoredSeen = !0, null === (ff = this.wake) || void 0 === ff || ff.call(this)
        };
        const bf = ff;
        this.target = "function" === typeof(null === bf || void 0 === bf ? void 0 : bf.addEventListener) && "function" === typeof bf.removeEventListener ? bf : null, null === (tf = this.target) || void 0 === tf || tf.addEventListener("webglcontextlost", this.onLost), null === (If = this.target) || void 0 === If || If.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const ff = Date.now();
        return new Promise((tf => {
          let If = null;
          const ef = ff => {
              this.wake = null, null !== If && clearTimeout(If), tf(ff)
            },
            Lf = () => {
              if (this.restoredSeen) return void ef("restored");
              null !== If && clearTimeout(If);
              const tf = Date.now() - ff,
                nf = this.lossSeen ? bf : 1e3;
              tf >= nf ? ef(this.lossSeen ? "not_restored" : "no_loss_event") : If = setTimeout(Lf, nf - tf)
            };
          this.wake = Lf, Lf()
        }))
      }
      stop() {
        var ff, tf;
        this.wake = null, null === (ff = this.target) || void 0 === ff || ff.removeEventListener("webglcontextlost", this.onLost), null === (tf = this.target) || void 0 === tf || tf.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  39784: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      g: () => af,
      k: () => df,
      l: () => zf,
      o: () => Df,
      p: () => Xf,
      s: () => uf
    });
    var bf = If(944),
      ef = If(99);
    const Lf = 1,
      nf = 2,
      Ef = 3,
      af = 4,
      df = 8,
      sf = 16,
      Df = 32,
      zf = 64;

    function uf(ff, tf) {
      return 0 === tf ? ff : (null !== ff && void 0 !== ff ? ff : 0) | tf
    }

    function Xf(ff) {
      var tf;
      const If = (0, ef.pageOperatingSystem)();
      return null !== (tf = function(ff, tf, If, bf) {
        if ("android" === tf && !If) return "flush" === bf ? "webgl" === ff ? Lf : void 0 : "pause_compiles" !== bf || "webgl" !== ff && "webgpu" !== ff ? void 0 : nf
      }(ff, If, (0, ef.isMobileApp)(), bf.d.android_held_frames_v1)) && void 0 !== tf ? tf : function(ff, tf, If) {
        return "windows" !== tf || "webgl" !== ff && "webgpu" !== ff || "capped" !== If ? void 0 : Ef
      }(ff, If, bf.d.cpu_warm_links_v1)
    }
  },
  39904: (ff, tf, If) => {
    If.d(tf, {
      d: () => df,
      g: () => Lf,
      i: () => nf,
      l: () => ef,
      m: () => uf,
      o: () => sf,
      p: () => af,
      r: () => zf,
      t: () => Df,
      u: () => Ef
    });
    var bf = If(2275);
    const ef = new Uint8Array([12]),
      Lf = 2e3,
      nf = 257;

    function Ef(ff) {
      const tf = new Uint8Array(4);
      return new DataView(tf.buffer).setUint32(0, ff, !0), tf
    }
    class af extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class df extends Error {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ff), this.stage = tf, this.code = If, this.serverText = bf, this.socketOpened = ef, this.name = "JoinError"
      }
    }
    class sf extends Error {
      constructor(ff) {
        super(ff), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Df extends Error {
      constructor(ff) {
        super((0, bf.g)(ff), {
          cause: ff
        }), this.name = "TrafficCheckError"
      }
    }
    class zf extends Error {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ff, {
          cause: If
        }), this.networkLost = tf, this.httpStatus = bf, this.name = "SeatRequestError"
      }
    }
    class uf extends Error {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ff), this.code = tf, this.serverText = If, this.name = "MatchmakeError"
      }
    }
  },
  39907: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf,
      h: () => wf,
      f: () => of
    });
    var bf = If(4465),
      ef = If(3138),
      Lf = If(11489),
      nf = If(8601),
      Ef = If(39915);
    const af = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      df = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function sf(ff, tf) {
      if (ff instanceof nf.d) return {
        at: af[tf],
        code: 0
      };
      const If = (0, Lf.f)(ff),
        bf = "number" === typeof If ? If : 0;
      return null !== (0, Ef.f)(bf).name ? {
        at: "refused",
        code: bf
      } : {
        at: df[tf],
        code: bf
      }
    }
    var Df = If(39904),
      zf = If(39917);
    const uf = "seat reservation expired.",
      Xf = "early_leave";

    function of(ff) {
      if (ff instanceof nf.d) return "expected";
      if (ff instanceof Df.r) return ff.networkLost ? "expected" : "unrecognised";
      if (ff instanceof Df.d) {
        if ("closed" === ff.stage && (0 === ff.code || (0, ef.g)(ff.code))) return "expected";
        if ("roomError" === ff.stage && (ff.serverText === uf || ff.serverText === Xf)) return "expected"
      }
      return ff instanceof Df.d || ff instanceof Df.m ? null === (0, Ef.f)(ff.code).name ? "unrecognised" : "known" : (0, bf.f)(ff) ? "expected" : ff instanceof Df.t || ff instanceof zf.e ? "known" : "unrecognised"
    }

    function Cf(ff) {
      return ff instanceof nf.d ? "timedOut" : "expected" !== of(ff) || (0, bf.f)(ff) || ff instanceof Df.d && 1001 === ff.code ? void 0 : "failed"
    }

    function wf(ff) {
      return ff instanceof Df.d && "attach" !== ff.stage ? sf(ff, "closed" !== ff.stage || ff.socketOpened ? "socket" : "socket_unopened") : ff instanceof Df.r ? {
        at: "seat_lost",
        code: ff.httpStatus
      } : ff instanceof Df.m || ff instanceof nf.d ? sf(ff, ff instanceof nf.d ? ff.leg : "seat") : void 0
    }
  },
  39919: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      c: () => zf,
      e: () => Df
    });
    var bf = If(36);
    const ef = "wasmJoinWarm",
      Lf = 8,
      nf = 64;

    function Ef(ff) {
      return "number" === typeof ff && Number.isInteger(ff) && ff >= 0 && ff <= 4294967295
    }

    function af(ff) {
      if ("object" !== typeof ff || null === ff) return !1;
      const {
        game: tf,
        codes: If
      } = ff;
      return "string" === typeof tf && "" !== tf && Array.isArray(If) && If.every(Ef)
    }

    function df(ff) {
      const tf = ff.getItem(ef);
      return Array.isArray(tf) ? tf.filter(af).slice(0, Lf) : []
    }

    function sf(ff) {
      var tf;
      const If = df(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bf.l),
        ef = null === ff ? If[0] : If.find((tf => tf.game === ff));
      return Uint32Array.from(null !== (tf = null === ef || void 0 === ef ? void 0 : ef.codes.slice(0, nf)) && void 0 !== tf ? tf : [])
    }

    function Df() {
      var ff, tf;
      return null !== (ff = null === (tf = df(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bf.l)[0]) || void 0 === tf ? void 0 : tf.game) && void 0 !== ff ? ff : null
    }

    function zf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bf.l;
      const af = Array.from(tf).filter(Ef).slice(0, nf);
      if ("" === ff || 0 === af.length) return;
      const sf = df(If).filter((tf => tf.game !== ff));
      If.setItem(ef, [{
        game: ff,
        codes: af
      }, ...sf].slice(0, Lf))
    }
  },
  39929: (ff, tf, If) => {
    If.d(tf, {
      d: () => af,
      g: () => df,
      i: () => uf,
      m: () => Df
    });
    var bf = If(3091),
      ef = If(6959),
      Lf = If(39934),
      nf = If(39941),
      Ef = If(39544);
    const af = 395,
      df = 2147483648,
      sf = new Uint8Array(0);
    class Df extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class zf extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class uf {
      constructor(ff, tf, If) {
        var bf, ef, nf, Ef;
        let af = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ff, this.build = tf, this.onFailure = If, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.ls = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (bf = af.fetchFile) && void 0 !== bf ? bf : ff => (0, Lf.g)(ff), this.onWritten = null !== (ef = af.onWritten) && void 0 !== ef ? ef : null, this.onTaken = null !== (nf = af.onTaken) && void 0 !== nf ? nf : null, this.onPackFileFailed = null !== (Ef = af.onPackFileFailed) && void 0 !== Ef ? Ef : null, this.startupLeft = new Set(ff.startup);
        for (const Lf of ff.startup) this.request(Lf)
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
      drawnUrl(ff) {
        return this.drawn.get(ff)
      }
      request(ff) {
        const tf = this.pending.get(ff);
        if (!0 === (null === tf || void 0 === tf ? void 0 : tf.ask)) return;
        const If = this.xs(ff, !0);
        If.recheck = void 0 !== tf;
        const bf = this.drawn.get(ff);
        if (void 0 !== bf) return If.held = !0, If.recheck = !0, void this.fetch(ff, If, bf);
        this.fetchWanted(ff, If)
      }
      async refresh() {
        const ff = ++this.refreshes,
          tf = new Set;
        for (const nf of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ff of nf) 0 === (ff & Lf.f) && tf.add(ff);
        const If = [...tf];
        let bf;
        try {
          bf = await Promise.all(If.map((ff => this.wanted(ff))))
        } catch {
          return null
        }
        if (ff !== this.refreshes) return null;
        const ef = {
          resent: 0,
          refetched: 0,
          delivered: If.filter((ff => this.drawn.has(ff))).length
        };
        return If.forEach(((ff, tf) => {
          const {
            url: If,
            inPlaceOf: Lf
          } = bf[tf], nf = this.pending.get(ff);
          if (void 0 !== nf) {
            if (nf.held || void 0 === nf.url) return void(nf.recheck = !0);
            if (nf.url === If) return;
            ef.refetched++;
            const tf = this.xs(ff, nf.ask);
            return tf.recheck = nf.recheck, void this.fetch(ff, tf, If, Lf)
          }
          const Ef = this.written.get(ff);
          void 0 === Ef ? this.drawn.get(ff) !== (null !== If && void 0 !== If ? If : void 0) && (ef.resent++, this.fetch(ff, this.xs(ff, !1), If, Lf)) : Ef.url !== (null !== If && void 0 !== If ? If : "") && (Ef.attempt.recheck = !0)
        })), ef
      }
      taken(ff, tf) {
        const If = new Set,
          bf = new Set;
        for (const ef of Array.from(tf)) 0 === (ef & df) ? If.add(ef) : bf.add((ef & ~df) >>> 0);
        for (const [ef, Lf] of this.written) Lf.seq > ff || (this.written.delete(ef), If.has(Lf.seq) ? this.refusedFile(ef, Lf) : this.takenFile(ef, Lf, !Lf.empty && !bf.has(Lf.seq)))
      }
      takenFile(ff, tf, If) {
        const {
          attempt: bf
        } = tf;
        if (If) {
          var ef;
          this.drawn.set(ff, tf.url), this.undrawn.delete(ff), void 0 !== bf.inPlaceOf ? this.refusedPack.set(ff, bf.inPlaceOf) : bf.held || this.refusedPack.delete(ff), null === (ef = this.onTaken) || void 0 === ef || ef.call(this, ff, !0);
          const If = this.pending.get(ff);
          if (!0 === (null === If || void 0 === If ? void 0 : If.held) && If.url !== tf.url) {
            const If = this.xs(ff, !0);
            If.held = !0, If.recheck = !0, this.fetch(ff, If, tf.url)
          }
        } else {
          var Lf;
          this.drawn.has(ff) || this.undrawn.add(ff), null === (Lf = this.onTaken) || void 0 === Lf || Lf.call(this, ff, !1)
        }
        bf.recheck && this.resendIfChanged(ff)
      }
      refusedFile(ff, tf) {
        var If, bf;
        if (null === (If = this.onTaken) || void 0 === If || If.call(this, ff, !1), this.refusedPack.set(ff, tf.url), this.pending.has(ff)) return void(null === (bf = this.onPackFileFailed) || void 0 === bf || bf.call(this, ff, Xf(tf.url)));
        const ef = this.xs(ff, tf.attempt.ask);
        ef.recheck = tf.attempt.recheck, this.afterRefusal(ff, ef, tf.url)
      }
      async afterRefusal(ff, tf, If) {
        var bf;
        let ef;
        try {
          ef = await this.wanted(ff)
        } catch (Lf) {
          return void(this.pending.get(ff) === tf && this.giveUp(ff, tf, If, Lf))
        }
        this.pending.get(ff) === tf && (ef.inPlaceOf !== If ? tf.ask || (null !== (bf = ef.url) && void 0 !== bf ? bf : void 0) !== this.drawn.get(ff) ? this.fetch(ff, tf, ef.url, ef.inPlaceOf) : this.pending.delete(ff) : this.fallBack(ff, tf, If, Xf(If)))
      }
      xs(ff, tf) {
        const If = {
          url: void 0,
          ask: tf,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ff, If);
        for (let bf = this.ready.length - 1; bf >= 0; bf--) this.ready[bf].file === ff && this.ready.splice(bf, 1);
        return If
      }
      async wanted(ff) {
        const tf = await this.files.url(ff);
        return null !== tf && this.refusedPack.get(ff) === tf ? {
          url: await this.files.shippedUrl(ff),
          inPlaceOf: tf
        } : {
          url: tf,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ff, tf) {
        const If = this.files.url(ff);
        If instanceof Promise ? If.then((If => {
          this.fetchFound(ff, tf, If)
        }), (If => {
          this.pending.get(ff) === tf && this.giveUp(ff, tf, "", If)
        })) : this.fetchFound(ff, tf, If)
      }
      fetchFound(ff, tf, If) {
        null !== If && this.refusedPack.get(ff) === If ? Promise.resolve(this.files.shippedUrl(ff)).then((bf => {
          this.fetch(ff, tf, bf, If)
        }), (bf => {
          this.pending.get(ff) === tf && this.giveUp(ff, tf, If, bf)
        })) : this.fetch(ff, tf, If)
      }
      fetch(ff, tf, If, bf) {
        this.pending.get(ff) === tf && (tf.url = If, tf.inPlaceOf = bf, null !== If ? this.load(ff, tf, If) : this.buildFile(ff, tf, "", sf))
      }
      load(ff, tf, If) {
        const bf = this.ls.get(ff);
        (null === bf || void 0 === bf ? void 0 : bf.url) !== If ? this.fetchFile(If).then((bf => {
          var ef, Lf;
          this.pending.get(ff) === tf && (this.keptTotal += bf.byteLength - (null !== (ef = null === (Lf = this.ls.get(ff)) || void 0 === Lf ? void 0 : Lf.glb.byteLength) && void 0 !== ef ? ef : 0), this.ls.set(ff, {
            url: If,
            glb: bf
          }), this.buildFile(ff, tf, If, bf))
        }), (bf => {
          this.pending.get(ff) === tf && this.fallBack(ff, tf, If, bf)
        })) : this.buildFile(ff, tf, If, bf.glb)
      }
      buildFile(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nf = bf.byteLength > 0 && (0, Lf.i)(If) ? (ff | Lf.c) >>> 0 : ff;
        this.queueRecord(ff, tf, If, bf, this.build(nf, bf), ef)
      }
      queueRecord(ff, tf, If, bf, Lf, Ef) {
        Lf.then((Lf => {
          if (this.pending.get(ff) !== tf) return;
          if (ef.t + (0, ef.le)(Lf.byteLength) > ef.Jc) return void this.ringRefused(ff, tf, If, new Df(`${of(If)}'s record is ${Lf.byteLength-nf.b} bytes, past the cmd ring's ${ef.Jc}`), Ef);
          const af = {
            file: ff,
            url: If,
            payload: Lf,
            glb: bf,
            attempt: tf
          };
          Ef ? this.ready.unshift(af) : this.ready.push(af)
        }))
      }
      async fallBack(ff, tf, If, bf) {
        var ef;
        let Lf = null,
          nf = bf;
        try {
          Lf = await this.files.shippedUrl(ff)
        } catch (Ef) {
          nf = Ef
        }
        this.pending.get(ff) === tf && (null !== Lf && Lf !== If ? (null === (ef = this.onPackFileFailed) || void 0 === ef || ef.call(this, ff, bf), tf.ask || this.drawn.get(ff) !== Lf ? (tf.url = Lf, tf.inPlaceOf = If, this.load(ff, tf, Lf)) : this.pending.delete(ff)) : this.giveUp(ff, tf, If, nf))
      }
      ringRefused(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Lf.i)(If) ? this.fallBack(ff, tf, If, bf): this.giveUp(ff, tf, If, bf, ef)
      }
      giveUp(ff, tf, If, ef) {
        let Lf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ff,
          url: of(If),
          error: ef,
          startup: this.startupLeft.has(ff)
        }), tf.ask || !this.drawn.has(ff) ? (0, bf.N)(ef) ? this.queueRecord(ff, tf, If, sf, Promise.resolve((0, nf.f)(ff, (0, Ef.f)(ef))), Lf) : this.buildFile(ff, tf, If, sf, Lf) : this.pending.delete(ff)
      }
      async resendIfChanged(ff) {
        var tf;
        if (0 !== (ff & Lf.f)) return;
        let If;
        try {
          If = await this.wanted(ff)
        } catch {
          return
        }(null !== (tf = If.url) && void 0 !== tf ? tf : void 0) === this.drawn.get(ff) || this.pending.has(ff) || this.written.has(ff) || this.fetch(ff, this.xs(ff, !1), If.url, If.inPlaceOf)
      }
      drain(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ff) return;
        let If = 0,
          bf = 0;
        for (; bf < this.ready.length && If < 262144;) {
          const Ef = this.ready[bf];
          if (this.written.has(Ef.file)) {
            bf++;
            continue
          }
          const sf = this.nextSeq;
          new DataView(Ef.payload.buffer, Ef.payload.byteOffset, Ef.payload.byteLength).setUint32(nf.d, sf, !0);
          const zf = Ef.attempt.held && Ef.glb.byteLength > 0 && this.drawn.get(Ef.file) === Ef.url;
          if (ff(af, zf ? 1 : 0, Ef.payload)) {
            if (this.nextSeq = sf >= df - 1 ? 1 : sf + 1, this.ready.splice(bf, 1), If += Ef.payload.byteLength, this.pending.delete(Ef.file), this.startupLeft.delete(Ef.file), this.written.set(Ef.file, {
                seq: sf,
                url: Ef.url,
                empty: 0 === Ef.glb.byteLength,
                attempt: Ef.attempt
              }), Ef.glb.byteLength > 0) try {
              var ef;
              null === (ef = this.onWritten) || void 0 === ef || ef.call(this, Ef.file, Ef.glb)
            } catch (Lf) {
              console.warn("ModelFeed: reading the file's images failed", Lf)
            }
          } else {
            if (null === tf || 0 === Ef.glb.byteLength || tf(Ef.payload.byteLength)) return;
            this.ready.splice(bf, 1);
            const ff = new Df(`${of(Ef.url)}'s record is ${Ef.payload.byteLength-nf.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Ef.file, Ef.attempt, Ef.url, ff, !0)
          }
        }
      }
    }

    function Xf(ff) {
      return new zf(`presentation refused ${of(ff)}`)
    }

    function of(ff) {
      return ff.startsWith("data:") ? `${ff.slice(0,Math.min(Math.max(ff.indexOf(","),5),64))},...` : ff
    }
  },
  39934: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      f: () => Lf,
      g: () => sf,
      i: () => Ef,
      m: () => df,
      q: () => af
    });
    var bf = If(3091),
      ef = If(5509);
    const Lf = 2147483648,
      nf = 1073741824;

    function Ef(ff) {
      return ff.startsWith("data:")
    }

    function af(ff) {
      let {
        onTableFailed: tf,
        packUrl: If
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const bf = df();
      bf.catch((ff => {
        null === tf || void 0 === tf || tf(ff)
      }));
      const ef = async tf => (await bf).fileUrl((tf & ~Lf) >>> 0, ff);
      return {
        startup: [],
        url: async ff => {
          if (If && 0 === (ff & Lf)) {
            const tf = await bf,
              ef = tf.filePackName(ff),
              Lf = null === ef || "lifeform" === tf.fileSource(ff) ? null : If(ef);
            if (null !== Lf) return Lf
          }
          return ef(ff)
        },
        shippedUrl: ef
      }
    }

    function df() {
      return If.e(56).then((() => If(44213)))
    }
    async function sf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ff.startsWith("data:") ? (0, ef.e)(ff.slice(ff.indexOf(",") + 1), tf) : (0, bf.D)(ff, {
        spare: tf
      })
    }
  },
  39941: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      d: () => df,
      e: () => Xf,
      f: () => zf,
      j: () => Df,
      n: () => uf
    });
    const bf = 826427981,
      ef = 1,
      Lf = 2,
      nf = 44,
      Ef = 58,
      af = 8,
      df = 4;

    function sf(ff, tf, If) {
      const ef = (new TextEncoder).encode(If),
        Lf = af + 4 * (tf.length + 2),
        nf = new Uint8Array(Lf + (ef.byteLength + 3 & -4)),
        Ef = new DataView(nf.buffer);
      return Ef.setUint32(0, ff, !0), Ef.setUint32(af, bf, !0), tf.forEach(((ff, tf) => {
        Ef.setUint32(af + 4 * (tf + 1), ff, !0)
      })), Ef.setUint32(Lf - 4, ef.byteLength, !0), nf.set(ef, Lf), nf
    }

    function Df(ff, tf) {
      return sf(ff, [Lf], tf)
    }

    function zf(ff, tf) {
      return sf(ff, [ef, Ef], tf)
    }

    function uf(ff, tf) {
      return sf(ff, [ef, nf], tf)
    }

    function Xf(ff) {
      const tf = af;
      if (ff.byteLength < tf + 12) return !1;
      const If = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
      return If.getUint32(tf, !0) === bf && If.getUint32(tf + 4, !0) === ef && If.getUint32(tf + 8, !0) === nf
    }
  },
  39767: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      h: () => sf,
      j: () => nf,
      l: () => af
    });
    var bf = If(39544);
    class ef extends Error {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ff}: the module trapped${If?" in an earlier call":""}: ${String(tf)}`, {
          cause: tf
        }), this.site = ff, this.trap = tf, this.earlier = If, this.name = "ModuleTrapError", tf instanceof Error && void 0 !== tf.stack && (this.stack = `${this.name}: ${this.message}\n${tf.stack}`)
      }
    }
    const Lf = new WeakMap;

    function nf(ff) {
      return Lf.has(ff)
    }

    function Ef(ff, tf) {
      Lf.has(ff) || Lf.set(ff, tf)
    }

    function af(ff, tf) {
      return !!(0, bf.d)(tf) && (Ef(ff, tf), !0)
    }
    const df = [
      ["error", ff => ff.error],
      ["unhandledrejection", ff => ff.reason]
    ];

    function sf(ff, tf, If) {
      let nf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Lf.has(ff) ? Promise.reject(new ef(tf, Lf.get(ff), !0)) : new Promise(((Lf, af) => {
        const sf = If => {
            Ef(ff, If), uf(), af(new ef(tf, If))
          },
          Df = ff => {
            ff instanceof WebAssembly.RuntimeError ? sf(ff) : (uf(), af(ff))
          },
          zf = df.map((ff => {
            let [tf, If] = ff;
            return [tf, ff => {
              const tf = If(ff);
              (0, bf.d)(tf) && sf(tf)
            }]
          })),
          uf = () => {
            for (const [ff, tf] of zf) null === nf || void 0 === nf || nf.removeEventListener(ff, tf)
          };
        for (const [ff, tf] of zf) null === nf || void 0 === nf || nf.addEventListener(ff, tf);
        let Xf;
        try {
          Xf = If()
        } catch (of) {
          return void Df(of)
        }
        Xf.then((ff => {
          uf(), Lf(ff)
        }), Df)
      }))
    }
  },
  39740: (ff, tf, If) => {
    If.d(tf, {
      c: () => bt,
      f: () => gf,
      j: () => ct,
      n: () => Mf,
      q: () => Dt,
      t: () => Et,
      v: () => xf,
      z: () => qf,
      A: () => Gf,
      E: () => Hf,
      I: () => tt,
      M: () => wt,
      Q: () => Ct,
      S: () => nt,
      U: () => pf,
      Y: () => et,
      _: () => Ut,
      ab: () => Lt,
      eb: () => zt,
      ib: () => dt,
      mb: () => It,
      qb: () => Jt
    });
    var bf = If(125),
      ef = If(22),
      Lf = If(5894),
      nf = If(99),
      Ef = If(791),
      af = If(2267),
      df = If(1004),
      sf = If(36),
      Df = If(2265),
      zf = If(987),
      uf = If(39749),
      Xf = If(39776),
      of = If(39803),
      Cf = If(39784),
      wf = If(944),
      Uf = If(39829);
    const Jf = 1,
      rf = new Set(["intel_gen7_8", "intel_gen9"]),
      Tf = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      Of = rf;

    function kf(ff) {
      return function(ff, tf, If, bf) {
        if ("webgl" !== ff || "windows" !== tf) return;
        const ef = bf();
        return null !== ef && (rf.has(ef) || Tf.has(ef) && "capped" === If) ? Jf : void 0
      }(ff.backend, (0, nf.pageOperatingSystem)(), wf.d.khr_warm_links_v1, (() => (0, Uf.e)(ff)))
    }

    function Kf(ff) {
      return function(ff, tf, If) {
        if ("android" === tf) return !1;
        if ("webgl" !== ff || "windows" !== tf) return;
        const bf = If();
        return (null === bf || !Of.has(bf)) && void 0
      }(ff.backend, (0, nf.pageOperatingSystem)(), (() => (0, Uf.e)(ff)))
    }
    var lf = If(39832),
      Bf = (If(39873), If(39963)),
      Qf = If(922),
      Yf = If(929),
      Af = If(799),
      Sf = If(839);
    const Vf = new Set(["windows", "macos", "chrome_os"]);

    function jf() {
      const ff = (0, nf.getOperatingSystem)();
      if ((0, nf.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === ff ? "ios" : "other",
        os: ff
      };
      if (!(0, nf.isBlink)() || !Vf.has(ff)) return null;
      const tf = (0, Ef.w)();
      if (!tf || "none" !== (0, Sf.d)(tf)) return null;
      const If = (0, Yf.f)(tf.vendor, tf.renderer),
        bf = (0, Qf.m)("");
      return "unknown" === If || "other" === If || null === bf ? null : {
        vendor: (0, nf.normaliseGpuVendor)(tf.vendor),
        family: If,
        gpuClass: bf,
        os: ff
      }
    }

    function Rf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, uf.h)(),
          override: () => (0, uf.M)(!1)
        },
        tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jf;
      try {
        const If = tf();
        if (null === If) return !1;
        const bf = (0, uf.zb)(ff);
        if (!("gpu" in bf) || bf.heldBack && (!ff.windows() || !(0, uf.r)(If.family))) return !1;
        if ("windows" === If.os && "qualcomm" === If.vendor && void 0 === (0, uf.j)(ff, bf)) return !1;
        const ef = "windows" === If.os && "intel_gen9" === If.family,
          Lf = {
            intelGen9: ef,
            webGlArm: ef ? null : (0, uf.p)(If.gpuClass, If.family, Af.siteUsed),
            webGlDefaultFamily: (0, uf.ub)(If.os, If.family)
          };
        return null === (0, uf.n)(bf.source, Lf, ff)
      } catch (If) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", If), !1
      }
    }
    var Pf = If(39854),
      yf = If(39791);
    const mf = "wasmJoinBuild";
    let hf = null,
      vf = null,
      Nf = null;

    function Gf(ff) {
      Nf = ff
    }
    let Zf = !1;

    function xf() {
      Zf = !0
    }

    function Mf() {
      return Zf
    }
    let Wf = !1;

    function qf() {
      Wf = !0
    }

    function gf() {
      return Wf
    }

    function pf() {
      return Nf
    }
    let Ff = null;

    function Hf(ff) {
      Ff = ff, (0, df.d)(ff), Df.d.noteOpened()
    }
    const ft = "wasmClientRenderLost";

    function tt() {
      sf.m.setItem(ft, !0)
    }

    function It() {
      return !0 === sf.m.getItem(ft)
    }

    function bt() {
      Ff = null
    }

    function et() {
      return Ff
    }

    function Lt() {
      if (null === hf) {
        sf.l.removeItem("wasmLastPick"), sf.l.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, df.l)(), hf = (0, zf.l)().then((() => (0, uf.I)(lf.g))).then((ff => (Df.d.notePick(ff, (0, nf.pageOperatingSystem)()), null === ff || (0, uf.z)(ff) || (vf = Bf.e[ff.backend], ef.c.followGameGpu("webgpu" === ff.backend ? ff.adapter : null), "webgpu" === ff.backend && (0, Pf.f)()), ff)))
      }
      return hf
    }

    function nt() {
      return vf
    }

    function Et(ff) {
      return ff ? ff.load() : Promise.resolve().then((function() {
        var ff = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ff.code = "MODULE_NOT_FOUND", ff
      })).then((ff => ff.bloxdWasmClient))
    }

    function dt(ff) {
      sf.l.setItem(mf, ff)
    }

    function ct() {
      return null !== sf.l.getItem(mf)
    }

    function st(ff, tf) {
      const If = sf.l.getItem(mf);
      return null === If ? function(ff) {
        if (!1 === (0, Ef.u)()) return "webgl1";
        if (void 0 !== (0, bf.c)(ff, "webgpu") && Rf()) return "webgpu";
        return function() {
          try {
            return (0, uf.wb)((0, nf.getOperatingSystem)(), Ef.o)
          } catch (ff) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ff), !1
          }
        }() ? "webgl1" : "webgl"
      }(ff) : "none" === If ? null : "string" === typeof If && void 0 !== (0, bf.c)(ff, If) ? If : (tf && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(If)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Dt() {
      if (null === lf.g) return Et(null);
      const ff = st(lf.g, !0);
      return null === ff ? null : lf.g[ff]()
    }

    function zt() {
      if (null !== hf || null === lf.g) return;
      const ff = st(lf.g, !1);
      ("webgl" === ff || "webgpu" === ff && (0, Ef.s)()) && (0, yf.c)()
    }
    let ut = null,
      Xt = null,
      ot = null;

    function Ct() {
      return ut ??= Lt().then((async ff => {
        const tf = null !== ff && !(0, uf.z)(ff),
          If = tf ? kf(ff) : void 0,
          bf = {
            indirectHangs: tf && await (0, uf.V)(ff, window.location.search),
            storagePullBreaks: tf && (0, uf.ib)(ff, window.location.search),
            splitPassBreaks: tf && (0, uf.fb)(ff, window.location.search),
            earlySky: tf && (0, uf.S)(ff, window.location.search),
            instancedTerrain: tf ? (0, uf.Y)(ff, window.location.search) : null,
            cellLight: tf && await (0, Lf.k)("cellLight"),
            framesAhead: (0, uf.o)(window.location.search, tf ? ff : null),
            webGpuRestores: !tf || (0, uf.mb)(ff, (0, of.c)()),
            bufferCopiesCrash: tf && (0, uf.P)(ff, window.location.search),
            firstVertex: tf ? (0, Xf.e)(ff.backend, window.location.search) : void 0,
            khrWarmLinks: If,
            khrWarmGate: (ef = If, function(ff, tf) {
              return (void 0 === ff || "gate_off" !== tf) && void 0
            }(ef, wf.d.khr_warm_gate_v1)),
            underwaterTwins: tf ? Kf(ff) : void 0,
            heldFrames: tf ? (0, Cf.s)((0, Cf.p)(ff.backend), (0, uf.bb)(ff, window.location.search) | (0, uf.lb)(ff, window.location.search)) : void 0,
            lifeformFold: tf ? (0, uf.$)(ff, window.location.search) : null,
            iosWebKit15: tf ? (0, af.b)() : void 0
          };
        var ef;
        return Xt = bf.indirectHangs, ot = !bf.webGpuRestores, bf
      })), ut
    }

    function wt() {
      return Xt
    }

    function Ut() {
      return ot
    }
    async function Jt() {
      const ff = null === hf ? null : await hf;
      return null !== ff && (0, uf.z)(ff) && (hf = null, ut = null, Xt = null, ot = null), Lt()
    }
  },
  39776: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      e: () => Lf
    });
    var bf = If(929);
    const ef = "provokingVertex";

    function Lf(ff, tf) {
      if ("webgl" !== ff) return;
      const If = new URLSearchParams(tf).get(ef);
      return "first" === If || "last" !== If && null
    }
    const nf = new WeakSet;

    function Ef(ff, tf) {
      var If, ef;
      let Lf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (If = null === (ef = globalThis.navigator) || void 0 === ef ? void 0 : ef.userAgent) && void 0 !== If ? If : "";
      try {
        !1 === tf || nf.has(ff) || (nf.add(ff), ff.addEventListener("webglcontextrestored", (() => {
          Ef(ff, tf, Lf)
        })));
        const If = ff.getContext("webgl2");
        if (null === If || If.isContextLost()) return !1;
        if (!(null !== tf && void 0 !== tf ? tf : function(ff, tf) {
            var If, ef;
            const Lf = ff.getExtension("WEBGL_debug_renderer_info");
            if (null === Lf) return !1;
            return function(ff, tf, If) {
              return If.includes("Windows") && "adreno_6" === (0, bf.f)(ff, tf)
            }(String(null !== (If = ff.getParameter(Lf.UNMASKED_VENDOR_WEBGL)) && void 0 !== If ? If : ""), String(null !== (ef = ff.getParameter(Lf.UNMASKED_RENDERER_WEBGL)) && void 0 !== ef ? ef : ""), tf)
          }(If, Lf))) return !1;
        const ef = If.getExtension("WEBGL_provoking_vertex");
        return null !== ef && (ef.provokingVertexWEBGL(ef.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (af) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", af), !1
      }
    }
  },
  39794: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      d: () => Ef,
      h: () => sf,
      i: () => nf
    });
    var bf = If(1012),
      ef = If(1018);
    let Lf;

    function nf(ff) {
      var tf;
      const If = Lf;
      return Lf = void 0, null !== (tf = af(ff)) && void 0 !== tf ? tf : If
    }

    function Ef(ff) {
      try {
        const tf = af(ff);
        void 0 !== tf && (Lf = tf, (0, ef.c)((0, bf.q)(tf.reason, tf.message)))
      } catch (tf) {
        console.warn("Couldn't keep the WebGPU loss's cause", tf)
      }
    }

    function af(ff) {
      var tf;
      const If = null === ff || void 0 === ff || null === (tf = ff.YF) || void 0 === tf ? void 0 : tf.call(ff),
        bf = null === ff || void 0 === ff ? void 0 : ff.lF();
      if (void 0 === bf) return;
      const ef = new Error(bf);
      return void 0 !== If && (ef.reason = If), ef
    }

    function df(ff) {
      return ff instanceof Error ? ff : void 0
    }

    function sf(ff, tf) {
      return "lost" !== ff && "frames_refused" !== ff ? {} : (0, bf.q)("frames_refused" === ff ? ff : null === tf || void 0 === tf ? void 0 : tf.reason, null === tf || void 0 === tf ? void 0 : tf.message)
    }
  },
  39848: (ff, tf, If) => {
    If.d(tf, {
      C: () => Nf,
      b: () => Pf,
      e: () => Sf,
      f: () => Af,
      h: () => Yf,
      l: () => Bf,
      p: () => rf,
      r: () => Jf,
      t: () => Rf,
      w: () => vf,
      z: () => hf
    });
    var bf = If(6964),
      ef = If(39854),
      Lf = If(37179);
    const nf = 1,
      Ef = 18,
      af = 19,
      df = 20,
      sf = 21,
      Df = 22,
      zf = 23,
      uf = 24,
      Xf = {
        [nf]: "link",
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
        [Ef]: "retry linked",
        [af]: "fallback linked",
        [df]: "fallback failed",
        [sf]: "link stalled",
        [Df]: "link left pending",
        [zf]: "moved to general",
        [uf]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function of(ff, tf, If) {
      return ff === Ef ? "program retry" : ff === nf ? "program link" : ff === sf ? "program link stall" : ff === Df ? "program link pending" : ff === af || ff === df || ff === zf || ff === uf ? `program ${tf} ${If}` : "program"
    }
    const Cf = 6,
      wf = 7,
      Uf = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Cf]: "meshes pack retry recovered",
        [wf]: "meshes pack retry failed"
      };

    function Jf(ff, tf) {
      return ff !== bf.p.RenderInternal ? null : tf === Cf ? "recovered" : tf === wf ? "failed" : null
    }

    function rf(ff) {
      return "recovered" === ff ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Tf = {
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
      Of = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      kf = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      Kf = {
        11: "none read after view",
        12: "some read after view"
      },
      lf = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Kf,
        ...kf,
        14: "underwater twins tripped"
      };

    function Bf(ff, tf) {
      return ff === bf.p.RenderSerialLinks && void 0 !== kf[tf]
    }
    const Qf = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Yf(ff, tf) {
      return ff === bf.p.RenderSerialLinks && void 0 !== Kf[tf]
    }

    function Af(ff, tf) {
      return ff === bf.p.RenderInternal && (tf >>> 8 & 255) === Df
    }

    function Sf(ff, tf) {
      return ff === bf.p.RenderSerialLinks && void 0 !== Qf[15 & tf]
    }
    const Vf = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function jf(ff, tf) {
      var If;
      return null !== (If = ff[tf]) && void 0 !== If ? If : (0, Lf.d)(tf)
    }

    function Rf() {
      return (0, Lf.d)((0, ef.c)())
    }

    function Pf(ff, tf) {
      switch (ff) {
        case bf.p.RenderSceneRowNotDrawn:
          return {
            words: ` ${jf(Tf,tf)}`, instance: String(tf), group: String(ff)
          };
        case bf.p.RenderChunkMeshNotDrawn: {
          const If = 0 === (128 & tf) ? "" : " shortage",
            bf = tf >>> 8;
          return {
            words: ` ${jf(Of,127&tf)}${If}${0===bf?"":` kind ${(0,Lf.d)(bf)}`}`,
            instance: String(tf),
            group: String(ff)
          }
        }
        case bf.p.RenderInternal: {
          const If = jf(Uf, 255 & tf),
            bf = tf >>> 8 & 255;
          if (0 === bf) {
            const bf = Jf(ff, tf);
            return null !== bf ? {
              words: ` ${If}`,
              instance: String(tf),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: bf
              }
            } : {
              words: ` ${If}`,
              instance: String(tf),
              group: String(ff)
            }
          }
          const ef = jf(Xf, bf),
            nf = tf >>> 16;
          return {
            words: ` ${If} ${ef} program ${(0,Lf.d)(nf)}`,
            instance: `${If} ${ef} ${nf}`,
            group: of(bf, ef, If),
            gpuDetails: {
              programFailure: ef,
              program: String(nf)
            }
          }
        }
        case bf.p.RenderSerialLinks: {
          if (Sf(ff, tf)) {
            const ff = function(ff) {
              const tf = (tf, If) => (0, Lf.d)(ff >>> tf & (1 << If) - 1),
                If = ff >>> 30 & 1 ? " restored" : "";
              return `link census ${Qf[15&ff]} linked ${tf(22,8)} failed ${tf(4,6)} retried ${tf(10,6)} fallback ${tf(16,6)}${If}`
            }(tf);
            return {
              words: ` ${ff}`,
              instance: String(15 & tf),
              group: "link census",
              gpuDetails: {
                linkCensus: ff
              }
            }
          }
          const If = jf(lf, tf);
          return {
            words: ` ${If}`,
            instance: String(tf),
            group: String(ff),
            gpuDetails: {
              serialLinks: If
            }
          }
        }
        case bf.p.RenderGlErrorAfterRestore: {
          const If = jf(Vf, 65535 & tf),
            bf = tf >>> 16,
            ef = 65535 !== bf;
          return {
            words: ` ${If}${ef?` program ${(0,Lf.d)(bf)}`:""}`,
            instance: String(tf),
            group: String(ff),
            gpuDetails: ef ? {
              glError: If,
              program: String(bf)
            } : {
              glError: If
            }
          }
        }
        default:
          return null
      }
    }
    const yf = 2,
      mf = new Map;

    function hf(ff) {
      let {
        group: tf,
        instance: If
      } = ff, bf = mf.get(tf);
      return void 0 === bf && (bf = [], mf.set(tf, bf)), !bf.includes(If) && (bf.length >= yf || (bf.push(If), !1))
    }

    function vf() {
      return mf.size > 0
    }

    function Nf() {
      mf.clear()
    }
  },
  39832: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      g: () => Lf
    });
    var bf = If(39841);
    const ef = new WeakSet;
    const Lf = {
        webgpu: async () => (function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ff || ef.has(ff.prototype)) return;
          ef.add(ff.prototype);
          const tf = ff.prototype.requestDevice;
          ff.prototype.requestDevice = function(ff) {
            var If;
            const ef = null !== (If = null === ff || void 0 === ff ? void 0 : ff.requiredLimits) && void 0 !== If ? If : {},
              Lf = Object.keys(ef).filter((ff => !(ff in this.limits)));
            if (0 === Lf.length) return tf.call(this, ff);
            const nf = Object.fromEntries(Object.entries(ef).filter((ff => {
              let [tf] = ff;
              return tf in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Lf.join(", ")}`), (0, bf.reportDroppedRequiredLimits)(Lf), tf.call(this, {
              ...ff,
              requiredLimits: nf
            })
          }
        }(), (await If.e(8).then((() => If(44141)))).bloxdWasmWebgpu),
        webgl: async () => (await If.e(6).then((() => If(44152)))).bloxdWasmWebgl,
        webgl1: async () => (await If.e(7).then((() => If(44163)))).bloxdWasmWebgl1
      },
      nf = async () => (await If.e(5).then((() => If(44174)))).compileAnimationPackInWasm
  },
  39829: (ff, tf, If) => {
    If.d(tf, {
      e: () => df
    });
    var bf = If(929),
      ef = If(99),
      Lf = If(791);
    const nf = new Set(["android", "ios"]);
    let Ef = null;

    function af() {
      return Ef ??= function() {
        let ff = null;
        try {
          var tf, If, ef;
          const nf = document.createElement("canvas"),
            Ef = {
              powerPreference: Lf.c
            };
          if (ff = null !== (tf = nf.getContext("webgl2", Ef)) && void 0 !== tf ? tf : nf.getContext("webgl", Ef), !ff) return null;
          const af = ff.getExtension("WEBGL_debug_renderer_info");
          if (!af) return "unknown";
          const df = String(null !== (If = ff.getParameter(af.UNMASKED_RENDERER_WEBGL)) && void 0 !== If ? If : "");
          return "" === df ? "unknown" : (0, bf.f)(String(null !== (ef = ff.getParameter(af.UNMASKED_VENDOR_WEBGL)) && void 0 !== ef ? ef : ""), df)
        } catch {
          return null
        } finally {
          try {
            var nf, Ef;
            null === (nf = ff) || void 0 === nf || null === (Ef = nf.getExtension("WEBGL_lose_context")) || void 0 === Ef || Ef.loseContext()
          } catch {}
        }
      }(), Ef
    }

    function df(ff) {
      const tf = (0, ef.pageOperatingSystem)();
      return null === tf ? null : function(ff, tf, If) {
        const ef = "software_adapter" === ff.reason ? null : ff.adapter,
          Lf = null === ef || "" === ef.vendor ? null : (0, bf.e)(ef.vendor, ef.architecture);
        return null !== Lf && "other_intel" !== Lf ? Lf : nf.has(tf) ? null : If()
      }(ff, tf, af)
    }
  },
  39917: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf,
      g: () => Of
    });
    var bf = If(8776),
      ef = If(28),
      Lf = If(5996),
      nf = If(6964),
      Ef = If(39919),
      af = If(8767),
      df = If(39922);

    function sf(ff, tf) {
      const If = (0, af.b)(tf.variants);
      return ff.setShaderPack(If.variantFlags, If.hooks, If.moduleCodes, (0, df.K)(tf.layers), df.o[tf.policy], tf.keepCircleShadows)
    }
    const Df = 0,
      zf = 1,
      uf = 2,
      Xf = 4,
      of = "shaderPack:failedToCompile";
    class Cf extends Error {
      constructor(ff) {
        super(`the shader pack can't run in this game: ${ff}`), this.messageKey = ff, this.name = "ShaderPackJoinError"
      }
    }
    const wf = "strict";

    function Uf(ff) {
      var tf;
      return null !== (tf = ff.harnessPolicy) && void 0 !== tf ? tf : wf
    }
    class Jf {
      constructor(ff) {
        this.deps = ff, this.pagePack = void 0, this.loaded = null, this.policy = wf, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ff.load().catch((tf => (ff.warn("the shader pack could not load: the game draws without it", tf), {
          status: "none"
        }))).then((async ff => (this.loaded = ff, "active" === ff.status && (this.handOverToPreviews(ff.pack, Uf(ff)), this.policy = await this.homePolicy(ff), this.handOver()), ff)))
      }
      async join(ff) {
        this.leave();
        const tf = this.game,
          [If, ef] = await Promise.all([this.pagePack, this.policyOf(ff)]);
        if (tf !== this.game || "none" === If.status) return null;
        const Lf = "active" === If.status ? If.pack.variants : If.variants,
          nf = (0, bf.p)(Lf, ef);
        if (nf && "active" === If.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (nf) {
          const ff = this.cantRun(If, ef);
          if (null !== ff) return ff
        } else if ("blocked" === If.status || null === this.deps.core) return null;
        return this.policy = ef, this.handOver(), nf && this.refused ? of : (this.joined = !0, this.offInThisGame = !nf, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ff = await this.pagePack;
        if ("active" !== ff.status) return;
        const tf = Uf(ff);
        tf !== this.policy && (this.policy = tf, this.handOver())
      }
      async replay(ff) {
        const tf = this.join(ff);
        this.replayGame = this.game;
        const If = await tf;
        null === If ? this.playable() : this.deps.failInGame(If, !1)
      }
      cantRun(ff, tf) {
        const {
          core: If,
          noWebGpu: bf
        } = this.deps;
        if ("blocked" === ff.status) {
          return "shaderPack:failedUnchecked" === ff.messageKey && null === If && bf.noAdapter ? bf.messageKey : ff.messageKey
        }
        return this.refused || this.failedPolicies.has(tf) ? of : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var ff;
        return this.runsInJoinedGame() && "active" === (null === (ff = this.loaded) || void 0 === ff ? void 0 : ff.status) ? function(ff, tf) {
          const If = ff.filter((ff => (0, bf.p)([ff], tf))),
            ef = ff => If.some((tf => tf[ff]));
          return {
            sceneDepth: ef("sceneDepth"),
            sunShadow: ef("sunShadow"),
            airShadow: ef("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(of);
          else {
            null !== this.couldntRun ? this.notify(Lf.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ff, tf] of this.fallbackPolicies) tf.has(this.policy) && this.notifyFallback(ff)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ff) {
        for (const {
            code: tf,
            detail: If
          }
          of ff) {
          if (tf !== nf.p.RenderShaderPackNotRun) continue;
          const ff = 255 & If;
          switch (ff) {
            case Df:
              this.refused = !0, this.failed();
              break;
            case zf:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case uf:
            case Xf: {
              const tf = ff === Xf ? "sky" : "model";
              let If = this.fallbackPolicies.get(tf);
              If || (If = new Set, this.fallbackPolicies.set(tf, If)), If.add(this.policy), this.playing && this.notifyFallback(tf);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(of) : this.failedWhileJoining = !0)
      }
      fail(ff) {
        const tf = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ff, tf)
      }
      notifyFallback(ff) {
        this.notified.has(ff) || (this.notified.add(ff), this.notify(Lf.h[ff].notice))
      }
      notify(ff, tf) {
        const If = this.game;
        this.deps.notify(ff, (() => If === this.game && this.joined), tf)
      }
      handOver() {
        var ff;
        const {
          core: tf
        } = this.deps;
        null !== tf && "active" === (null === (ff = this.loaded) || void 0 === ff ? void 0 : ff.status) && (sf(tf, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ff, tf) {
        const {
          previews: If
        } = this.deps;
        null !== If && sf(If, {
          ...ff,
          policy: tf
        })
      }
      homePolicy(ff) {
        const tf = this.deps.likelyGame();
        return null !== ff.harnessPolicy || null === tf ? Promise.resolve(Uf(ff)) : this.policyOf(tf)
      }
      policyOf(ff) {
        return this.deps.policyOf(ff).catch((ff => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ff), wf)))
      }
    }
    const rf = "wasmShaderPackNotice";
    let Tf = !1;

    function Of(ff, tf, bf, nf) {
      return Promise.resolve().then((() => If(5201))).then((tf => {
        let {
          noteShaderPackPresetRenderer: If
        } = tf;
        If((() => Promise.resolve(null !== ff)))
      })).catch((ff => {
        nf("the shader pack preset test could not load", ff)
      })), Tf || (Tf = !0, ef.f.subscribe(rf, (ff => {
        let {
          translationKey: tf,
          stillCurrent: If,
          reasonKey: bf
        } = ff;
        If() && ef.f.Os("chat", (0, Lf.j)(tf, bf))
      }))), new Jf({
        load: kf,
        policyOf: Kf,
        likelyGame: Ef.e,
        core: ff,
        previews: tf,
        noWebGpu: bf,
        notify: (ff, tf, If) => {
          const bf = {
            translationKey: ff,
            stillCurrent: tf,
            reasonKey: If
          };
          ef.f.Os(rf, bf, !0)
        },
        failInGame: (ff, tf) => {
          tf && If.e(289).then((() => If(42028))).then((ff => {
            let {
              reportShaderPackFailedInGame: tf
            } = ff;
            tf()
          })).catch((ff => {
            nf("the shader pack's failure could not be reported", ff)
          })), ef.f.Os(Lf.f, ff)
        },
        warn: nf
      })
    }
    async function kf() {
      const [{
        shaderPackPage: ff,
        harnessShaderPackMode: tf
      }, {
        shaderPackTextures: bf
      }] = await Promise.all([Promise.resolve().then((() => If(5163))), Promise.resolve().then((() => If(5205)))]), ef = await ff.load();
      return "active" !== ef.status ? ef : {
        status: "active",
        pack: {
          variants: ef.pack.variants,
          layers: bf().layers,
          keepCircleShadows: ef.pack.keepCircleShadows
        },
        harnessPolicy: tf()
      }
    }
    async function Kf(ff) {
      var tf;
      const [{
        shaderPackPage: bf,
        harnessShaderPackMode: ef
      }, {
        getShaderPackPolicy: Lf
      }] = await Promise.all([Promise.resolve().then((() => If(5163))), If.e(124).then((() => If(52850)))]);
      return await bf.load(), null !== (tf = ef()) && void 0 !== tf ? tf : Lf(ff)
    }
  },
  39944: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      g: () => Cf,
      k: () => af,
      m: () => df,
      q: () => sf,
      s: () => zf
    });
    var bf = If(39628),
      ef = If(39948);
    const Lf = "atlas:",
      nf = 3e4;
    class Ef extends Error {
      constructor(ff, tf) {
        super(`fetching ${ff} answered HTTP ${tf}`), this.url = ff, this.status = tf, this.name = "TerrainTextureFetchError"
      }
    }

    function af(ff) {
      if (!ff.startsWith(Lf)) return null;
      const tf = Number(ff.slice(Lf.length));
      return Number.isInteger(tf) && tf >= 0 ? tf : null
    }
    async function df() {
      const ff = await If.e(10).then((() => If(37617)));
      return {
        atlasSheets: ff.blockAtlasUrls,
        texture: tf => {
          var If, bf, Lf;
          return null !== (If = null !== (bf = null !== (Lf = ff.animatedBlockTextures[tf]) && void 0 !== Lf ? Lf : ff.rotatedBlockTextures[tf]) && void 0 !== bf ? bf : ef.b[tf]) && void 0 !== If ? If : null
        }
      }
    }
    async function sf(ff) {
      const tf = new AbortController,
        If = setTimeout((() => {
          tf.abort(new DOMException(`${ff} took over ${nf} ms`, "TimeoutError"))
        }), nf);
      let bf;
      try {
        const If = await fetch(ff, {
          signal: tf.signal
        });
        if (!If.ok) throw new Ef(ff, If.status);
        bf = await If.blob()
      } finally {
        clearTimeout(If)
      }
      const ef = await createImageBitmap(bf, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return zf(ef)
      } finally {
        ef.close()
      }
    }
    const Df = 8192;

    function zf(ff) {
      const {
        width: tf,
        height: If
      } = ff, ef = Math.max(1, Math.min(If, Df)), Lf = (0, bf.f)(tf, ef, {
        willReadFrequently: !0
      });
      if (!Lf) throw new Error("no 2D context to read the texture back");
      Lf.globalCompositeOperation = "copy";
      const nf = new Uint8Array(tf * If * 4);
      for (let bf = 0; bf < If; bf += ef) {
        const Ef = Math.min(ef, If - bf);
        Lf.drawImage(ff, 0, bf, tf, Ef, 0, 0, tf, Ef), nf.set(Lf.getImageData(0, 0, tf, Ef).data, bf * tf * 4)
      }
      return {
        width: tf,
        height: If,
        pixels: nf
      }
    }
    async function uf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sf;
      const bf = [],
        ef = await Promise.all(ff.map((async ff => {
          var ef, nf;
          const Ef = null !== (ef = null === (nf = tf.decoded) || void 0 === nf ? void 0 : nf.call(tf, ff)) && void 0 !== ef ? ef : null,
            df = null === Ef ? function(ff, tf) {
              if (ff.startsWith(Lf)) {
                var If;
                const bf = af(ff);
                return null === bf ? null : null !== (If = tf.atlasSheets[bf]) && void 0 !== If ? If : null
              }
              return tf.texture(ff)
            }(ff, tf) : null,
            sf = null !== Ef && void 0 !== Ef ? Ef : null === df ? null : If(df);
          if (null === sf) return bf.push({
            name: ff,
            url: df,
            error: new Error(`no URL for terrain texture ${ff}`)
          }), null;
          try {
            const tf = await sf;
            if (tf.pixels.byteLength !== tf.width * tf.height * 4) throw new Error(`decoded ${tf.pixels.byteLength} bytes for ${tf.width}x${tf.height} texels`);
            return {
              name: ff,
              texture: tf
            }
          } catch (Df) {
            return bf.push({
              name: ff,
              url: df,
              error: Df
            }), null
          }
        }))),
        nf = ef.filter((ff => null !== ff)),
        Ef = new Uint32Array(2 * nf.length);
      nf.forEach(((ff, tf) => {
        let {
          texture: If
        } = ff;
        Ef[2 * tf] = If.width, Ef[2 * tf + 1] = If.height
      }));
      return {
        handOver: {
          names: nf.map((ff => {
            let {
              name: tf
            } = ff;
            return tf
          })),
          textures: nf.map((ff => {
            let {
              texture: tf
            } = ff;
            return tf.pixels
          })),
          sizes: Ef
        },
        failures: bf
      }
    }
    const Xf = [2e3, 1e4, 3e4, 6e4, 12e4];

    function of() {}
    class Cf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xf,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ff, this.retryMs = tf, this.keepBelow = If, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const bf = ++this.started,
          ef = {
            decode: If.decode,
            wholeAtlas: If.wholeAtlas
          };
        return this.loadAndHandOver(tf, ef, ff, (() => {
          var ff;
          return bf < this.landed || !1 === (null === (ff = If.wanted) || void 0 === ff ? void 0 : ff.call(If))
        }), {
          onTaken: (ff, If) => {
            this.landed = bf, this.current = {
              mine: bf,
              sources: tf,
              load: ef,
              ls: ff,
              failed: If
            }
          }
        })
      }
      restore(ff) {
        var tf;
        const If = this.current;
        if (null === If) return Promise.resolve(null);
        if ((null === (tf = this.restoring) || void 0 === tf ? void 0 : tf.mine) === If.mine) return this.restoring.done;
        const bf = {
          mine: If.mine,
          done: this.restoreLanded(If, ff).finally((() => {
            this.restoring === bf && (this.restoring = null)
          }))
        };
        return this.restoring = bf, bf.done
      }
      async restoreLanded(ff, tf) {
        const If = () => this.landed !== ff.mine,
          {
            ls: bf
          } = ff;
        if (null !== bf) return this.stopped() ? null : this.core.setTerrainTextures(bf.names, bf.textures, bf.sizes);
        let ef = tf;
        for (let Lf = 0;; Lf++) {
          const tf = this.retryMs.at(Lf),
            bf = {
              allOrNothingExcept: void 0 === tf ? void 0 : ff.failed
            },
            nf = await this.loadAndHandOver(ff.sources, ff.load, ef, If, bf);
          if (!1 !== nf || void 0 === tf || this.stopped()) return nf;
          if (ef = of, await new Promise((ff => {
              setTimeout(ff, tf)
            })), If()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Lf = this.core.terrainTextureNames();
        var nf;
        if (0 === Lf.length) return null === (nf = ef.onTaken) || void 0 === nf || nf.call(ef, null, new Set), !0;
        let Ef, df;
        try {
          Ef = await ff(), df = await uf(Lf, Ef, tf.decode)
        } catch (Cf) {
          return bf() ? null : (If({
            name: null,
            url: null,
            error: Cf
          }), !1)
        }
        if (bf() || this.stopped()) return null;
        for (const af of df.failures) If(af);
        const sf = ef.allOrNothingExcept;
        if (void 0 !== sf && df.failures.some((ff => {
            let {
              name: tf
            } = ff;
            return null === tf || !sf.has(tf)
          })) || !0 === tf.wholeAtlas && df.failures.some((ff => {
            let {
              name: tf
            } = ff;
            return null === tf || null !== af(tf)
          }))) return !1;
        const {
          handOver: Df
        } = df, zf = function(ff) {
          return ff.textures.reduce(((ff, tf) => ff + tf.byteLength), 0)
        }(Df) < this.keepBelow, Xf = this.core.setTerrainTextures(Df.names, Df.textures, Df.sizes, zf ? void 0 : () => {
          !async function(ff, tf) {
            await tf;
            for (const {
                buffer: bf
              }
              of ff) {
              const ff = bf;
              var If;
              if (!ff.detached) null === (If = ff.transfer) || void 0 === If || If.call(ff, 0)
            }
          }(Df.textures, Ef.heldUntil)
        });
        if (Xf) {
          var of;
          const ff = new Set(df.failures.flatMap((ff => {
            let {
              name: tf
            } = ff;
            return null === tf ? [] : [tf]
          })));
          null === (of = ef.onTaken) || void 0 === of || of.call(ef, zf ? Df : null, ff)
        }
        return Xf
      }
    }
  },
  39957: (ff, tf, If) => {
    function bf(ff) {
      return "fetch" === ff || "timeout" === ff || "integrity" === ff ? "download" : "browser"
    }
    If.d(tf, {
      b: () => ef,
      d: () => af,
      h: () => sf,
      j: () => Ef,
      l: () => nf,
      n: () => df,
      r: () => bf,
      s: () => Lf
    });
    const ef = "https://discord.gg/playbloxd";

    function Lf(ff, tf) {
      return "download" === ff ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ff || "noContext" === ff || "graphicsLost" === ff ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ff}Title`,
        help: `wasmUnsupported:${ff}Help${tf?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: tf ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: tf ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ff ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function nf(ff, tf) {
      return {
        ...Lf(ff, tf),
        help: tf ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ff}StillHelp`
      }
    }

    function Ef(ff) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ff}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function af(ff, tf) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: tf ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ff.code
        },
        discordLink: tf,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function df() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function sf(ff, tf, If) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: If ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ff.reason
        },
        discordLink: null === ff.name,
        confirm: tf ? "general:reconnect" : ff.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  37314: (ff, tf, If) => {
    If.d(tf, {
      b: () => df,
      f: () => Df,
      j: () => sf
    });
    var bf = If(929),
      ef = If(99),
      Lf = If(784),
      nf = If(1026);
    const Ef = new Set(["mali_bifrost"]);

    function af() {
      return !1
    }

    function df() {
      if (nf.f) return;
      const ff = (0, ef.pageOperatingSystem)();
      if ("android" !== ff && "windows" !== ff) return;
      if ("windows" === ff) {
        if ((0, nf.c)("webgl_default")) return;
        return ff => "qualcomm" === (0, ef.normaliseGpuVendor)((0, Lf.c)(ff).vendor)
      }
      const tf = (0, bf.m)();
      return null !== tf && Ef.has(tf) ? (0, nf.c)("bifrost_webgl2") ? void 0 : ff => (0, bf.j)((0, Lf.c)(ff).vendor, tf) : (0, nf.c)("webgl_default") ? void 0 : af
    }

    function sf(ff, tf) {
      if ("override" === ff) return () => !0;
      const If = tf();
      return "setting" === ff && If === af ? void 0 : If
    }
    async function Df() {
      try {
        const ff = df(),
          tf = navigator.gpu;
        if (void 0 === ff || ff === af || void 0 === tf) return !1;
        const If = await (0, Lf.n)(tf, {
          seed: !1,
          compatibility: ff
        });
        return "string" !== typeof If && If.compatibility && !(0, Lf.i)(If.adapter)
      } catch (ff) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ff), !1
      }
    }
  },
  39854: (ff, tf, If) => {
    If.d(tf, {
      c: () => af,
      f: () => df
    });
    var bf = If(99),
      ef = If(6181);
    const Lf = "webgpuPipeline";

    function nf(ff) {
      return ff.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Ef = null;

    function af() {
      if (null === Ef) try {
        ff = (0, bf.getBrowserName)(), tf = (0, bf.getBrowserVersion)(), If = (0, bf.getOperatingSystem)(), ef = (0, bf.getOperatingSystemVersion)(), Ef = `${ff.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===tf?"unknown":nf(tf)}-${If}${void 0===ef?"":`_${nf(ef)}`}`
      } catch (Lf) {
        console.warn("The user agent couldn't be read for its browser code", Lf), Ef = "unknown"
      }
      var ff, tf, If, ef;
      return Ef
    }

    function df() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const tf = `WGPU-${af()}`,
        bf = (ff, bf) => {
          const {
            reason: nf,
            message: Ef
          } = bf, af = String(Ef);
          if ((0, ef.w)(nf, af)) return;
          const df = {
            pipeline: null !== ff && void 0 !== ff ? ff : "",
            reason: String(nf),
            browserMessage: af
          };
          Promise.resolve().then((() => If(39841))).then((ff => {
            let {
              reportCrash: If
            } = ff;
            If({
              kind: "coreError",
              code: tf,
              site: Lf,
              fatal: !1,
              message: `${df.pipeline} ${df.reason}: ${df.browserMessage}`,
              details: df,
              error: bf
            })
          })).catch((ff => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ff)
          }))
        },
        nf = ff.createRenderPipelineAsync;
      ff.createRenderPipelineAsync = function(ff) {
        return nf.call(this, ff).catch((tf => {
          throw bf(ff.label, tf), tf
        }))
      };
      const Ef = ff.createComputePipelineAsync;
      ff.createComputePipelineAsync = function(ff) {
        return Ef.call(this, ff).catch((tf => {
          throw bf(ff.label, tf), tf
        }))
      }
    }
  },
  39791: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      g: () => af
    });
    var bf = If(791);
    let ef = !1;

    function Lf() {
      let ff = null;
      try {
        return ff = document.createElement("canvas").getContext("webgl2"), null !== ff
      } catch {
        return !1
      } finally {
        try {
          var tf, If;
          null === (tf = ff) || void 0 === tf || null === (If = tf.getExtension("WEBGL_lose_context")) || void 0 === If || If.loseContext()
        } catch {}
      }
    }

    function nf() {
      "hidden" === document.visibilityState && (ef = !1, document.removeEventListener("visibilitychange", nf))
    }

    function Ef() {
      ef || "visible" !== document.visibilityState || !(0, bf.s)() && !Lf() || (ef = !0, document.addEventListener("visibilitychange", nf))
    }

    function af() {
      return ef || Lf()
    }
  },
  8767: (ff, tf, If) => {
    If.d(tf, {
      b: () => Qf,
      d: () => Yf,
      g: () => Kf,
      k: () => kf
    });
    var bf = If(8776);
    const ef = 8,
      Lf = 3,
      nf = 1,
      Ef = 2,
      af = 4,
      df = 8,
      sf = 16,
      Df = 32,
      zf = 64,
      uf = 128,
      Xf = 256,
      of = 512,
      Cf = 1024,
      wf = 2048,
      Uf = 16384,
      Jf = 32768,
      rf = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", bf.k, bf.i];

    function Tf(ff) {
      if (!ff) return 0;
      const tf = rf.indexOf(ff);
      if (tf <= 0) throw new Error(`"${ff}" is not a shader pack hook function`);
      return tf
    }

    function Of(ff) {
      if (0 === ff) return null;
      const tf = rf[ff];
      if (void 0 === tf) throw new Error(`${ff} is not a shader pack hook function id`);
      return tf
    }

    function kf(ff) {
      const tf = bf.c.length;
      return {
        strict: ff >= tf,
        program: bf.c[ff % tf]
      }
    }

    function Kf(ff) {
      return Number(ff.strict) * bf.c.length + bf.c.indexOf(ff.program)
    }

    function lf(ff) {
      return "" === ff ? [] : ff.split(" ")
    }

    function Bf(ff) {
      if (null === ff) return 0;
      if (ff === bf.k) return Xf;
      if (ff === bf.i) return of;
      throw new Error(`"${ff}" is not what bloxdSky calls`)
    }

    function Qf(ff) {
      const tf = {
        variantFlags: new Uint16Array(ef),
        hooks: new Uint8Array(ef * Lf),
        moduleCodes: Array(ef).fill(""),
        reads: Array(2 * ef).fill("")
      };
      for (const If of ff) {
        const ff = Kf(If.key),
          bf = (ff, tf) => null === If.hooks.surface || If.reads.fragment.includes(ff) ? 0 : tf;
        tf.variantFlags[ff] = (If.sceneDepth ? nf : 0) | (If.movesVertices ? Ef : 0) | (If.sunShadow ? af : 0) | (If.airShadow ? df : 0) | (If.discards ? sf : 0) | bf("localPosition", Df) | bf("enchantSpeed", zf) | bf("enchantTier", uf) | Bf(If.sky) | (If.noise ? Cf : 0) | (If.stars ? wf : 0) | (If.texel ? Uf : 0) | (If.skyCells ? Jf : 0), tf.hooks[ff * Lf] = Tf(If.hooks.vertex), tf.hooks[ff * Lf + 1] = Tf(If.hooks.surface), tf.hooks[ff * Lf + 2] = Tf(If.hooks.light), tf.moduleCodes[ff] = If.moduleCode, tf.reads[2 * ff] = If.reads.vertex.join(" "), tf.reads[2 * ff + 1] = If.reads.fragment.join(" ")
      }
      if (ff.some((ff => void 0 !== ff.retryModuleCode))) {
        const If = Array(ef).fill("");
        for (const tf of ff) If[Kf(tf.key)] = tf.retryModuleCode ?? "";
        tf.moduleCodes.push(...If)
      }
      return tf
    }

    function Yf(ff) {
      const {
        hooks: tf,
        moduleCodes: If,
        reads: Df
      } = ff;
      return Array.from(ff.variantFlags, ((ff, zf) => {
        const uf = zf * Lf,
          rf = If[ef + zf];
        return {
          key: kf(zf),
          hooks: {
            vertex: Of(tf[uf]),
            surface: Of(tf[uf + 1]),
            light: Of(tf[uf + 2])
          },
          moduleCode: If[zf],
          sceneDepth: 0 !== (ff & nf),
          sunShadow: 0 !== (ff & af),
          airShadow: 0 !== (ff & df),
          movesVertices: 0 !== (ff & Ef),
          discards: 0 !== (ff & sf),
          sky: 0 !== (ff & Xf) ? bf.k : 0 !== (ff & of) ? bf.i : null,
          noise: 0 !== (ff & Cf),
          stars: 0 !== (ff & wf),
          texel: 0 !== (ff & Uf),
          skyCells: 0 !== (ff & Jf),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(If[zf]),
          reads: {
            vertex: lf(Df[2 * zf]),
            fragment: lf(Df[2 * zf + 1])
          },
          ...rf ? {
            retryModuleCode: rf
          } : {}
        }
      }))
    }
  },
  39922: (ff, tf, If) => {
    If.d(tf, {
      B: () => Ef,
      E: () => af,
      H: () => nf,
      K: () => Jf,
      N: () => Cf,
      O: () => wf,
      R: () => Uf,
      d: () => ef,
      e: () => bf,
      g: () => of,
      k: () => uf,
      o: () => rf,
      p: () => sf,
      q: () => Df,
      t: () => Lf,
      x: () => df
    });
    const bf = 3,
      ef = 0,
      Lf = 1,
      nf = 2,
      Ef = {
        uniform: 3,
        hD: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      af = 10,
      df = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      sf = {
        texture: 14,
        sampler: 15
      },
      Df = 256,
      zf = "BloxdPackInputs",
      uf = "bloxdPackInputs",
      Xf = [{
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
      of = 80;

    function Cf() {
      const ff = Xf.map((ff => {
          let {
            name: tf,
            type: If
          } = ff;
          return `    ${tf}: ${If},\n`
        })).join(""),
        tf = `@group(${bf})`,
        If = sf;
      return `struct ${zf} {\n${ff}}\n${tf} @binding(${ef}) var<uniform> ${uf}: ${zf};\n${tf} @binding(${If.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${tf} @binding(${If.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function wf() {
      const ff = new Uint8Array(Df * Df * 4);
      for (let tf = 0; tf < ff.length; tf++) {
        let If = tf ^ tf >>> 16;
        If = Math.imul(If, 2146121005), If ^= If >>> 15, If = Math.imul(If, 2221713035), ff[tf] = (If ^ If >>> 16) >>> 24
      }
      return ff
    }

    function Uf(ff, tf) {
      const If = new DataView(ff, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, of),
        [bf, ef, Lf, nf, Ef, af] = Xf;
      If.setFloat32(bf.offset, tf.seconds, !0), If.setUint32(ef.offset, tf.lit ? 1 : 0, !0);
      for (let df = 0; df < 3; df++) If.setInt32(Lf.offset + 4 * df, tf.renderOffset[df], !0), If.setFloat32(nf.offset + 4 * df, tf.sunDirection[df], !0), If.setFloat32(Ef.offset + 4 * df, tf.eyePosition[df], !0), If.setFloat32(af.offset + 4 * df, tf.shadowDirection[df], !0)
    }

    function Jf(ff) {
      const tf = new Uint32Array(Math.max(1, ff.length));
      return ff.forEach(((ff, If) => {
        let {
          id: bf,
          rotation: ef
        } = ff;
        tf[If] = 65535 & bf | (3 & ef) << 16
      })), tf
    }
    const rf = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8776: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      e: () => Lf,
      i: () => nf,
      k: () => ef,
      n: () => df,
      p: () => sf,
      t: () => Ef,
      w: () => af
    });
    const bf = ["terrain", "liquid", "model", "sky"],
      ef = "bloxdSkyLight",
      Lf = "bloxdSky",
      nf = "bloxdDefaultSkyLight";

    function Ef() {
      const ff = [];
      for (const tf of [!1, !0])
        for (const If of bf) ff.push({
          strict: tf,
          program: If
        });
      return ff
    }

    function af(ff) {
      return `${ff.strict?"strict":"allow"}.${ff.program}`
    }

    function df(ff) {
      return !ff.hooks.vertex && !ff.hooks.surface && !ff.hooks.light
    }

    function sf(ff, tf) {
      return "off" !== tf && (null === ff || ff.some((ff => ff.key.strict === ("strict" === tf) && !df(ff))))
    }
  },
  39961: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      g: () => Lf,
      j: () => af,
      k: () => nf,
      m: () => ef
    });
    const bf = /^alloc_failed (\d+) bytes$/;

    function ef(ff, tf) {
      return Lf(ff, tf) ? `trap=alloc_failed ${tf} bytes` : `trap=${ff}`
    }

    function Lf(ff, tf) {
      return "unreachable" === ff && tf > 0
    }

    function nf(ff, tf, If) {
      const bf = function(ff) {
        return ff instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ff.message) ? "unreachable" : /out of bounds/i.test(ff.message) ? "out_of_bounds" : "runtime_error" : (ff instanceof RangeError || ff instanceof Error && "InternalError" === ff.name) && /call stack|recursion/i.test(ff.message) ? "stack_overflow" : "js_error"
      }(ff);
      if ("unreachable" !== bf) return {
        kind: bf,
        panic: null,
        refusedBytes: 0
      };
      const ef = tf(),
        Lf = If();
      return {
        kind: bf,
        panic: Lf > 0 ? null : ef,
        refusedBytes: Lf
      }
    }
    const Ef = 300;

    function af(ff) {
      return ff.replace(/\s*\n\s*/g, " / ").slice(0, Ef)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);