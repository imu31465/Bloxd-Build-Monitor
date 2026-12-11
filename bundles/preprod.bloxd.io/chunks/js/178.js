export const id = 178;
export const ids = [178];
export const modules = {
  37257: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      e: () => Bx
    });
    var Kx = Hx(911),
      rx = Hx(792),
      vx = Hx(37263);

    function Bx() {
      var xx, Ex, Hx;
      return null !== (xx = (0, Kx.m)(null !== (Ex = null === (Hx = (0, rx.k)()) || void 0 === Hx ? void 0 : Hx.renderer) && void 0 !== Ex ? Ex : null, (0, rx.i)())) && void 0 !== xx ? xx : "unknown"
    }

    function ox(xx, Ex, Hx, Kx, rx) {
      const Bx = null === Ex ? "untimed" : `${Math.round(Ex)} ms`;
      return `frames stalled, ${Hx}, gpu ${(0,vx.d)(rx)}, blocking ${Bx}, drawn ${Math.round(xx)} ms apart, timers ${Kx.timers}, timer gap ${Math.round(Kx.longestGapMs)} ms`
    }
  },
  11689: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      f: () => fx,
      j: () => Bx,
      m: () => Tx,
      q: () => px,
      t: () => Px,
      v: () => hx
    });
    var Kx = Hx(873),
      rx = Hx(6524);

    function vx(xx) {
      return Bx(xx) === Kx.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Bx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }
    const ox = new Set([Kx.e.failedConnectionArgs.code, Kx.e.failedConnectionArgs2.code, Kx.e.failedConnectionArgs4.code, Kx.e.failedConnectionArgs5.code]);

    function fx(xx) {
      return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && ox.has(xx.code)
    }
    let cx = 0;

    function Tx() {
      return cx++, 1 === cx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function px(xx) {
      var Ex;
      return null !== (Ex = Object.keys(rx.c).find((Ex => rx.c[Ex] === xx))) && void 0 !== Ex ? Ex : null
    }

    function hx(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Px = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39946: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      g: () => rx
    });
    const Kx = "renderer",
      rx = "bloxdRenderer"
  },
  37263: (xx, Ex, Hx) => {
    function Kx(xx) {
      return String(xx).replace(/\d/g, (xx => String.fromCharCode(97 + Number(xx))))
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  40084: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      f: () => Bx
    });
    var Kx = Hx(40070);
    const rx = ["boot", "core_ready", "joined"];
    class vx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = xx, this.frames = Ex, this.onOver = Hx, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = xx, this.step = Hx, this.stepAtMs = xx, Ex || this.show(xx), !0)
      }
      reach(xx, Ex) {
        !this.open || rx.indexOf(xx) <= rx.indexOf(this.step) || (this.step = xx, this.stepAtMs = Ex, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Ex - this.visibleFromMs, 0), this.visibleFromMs = Ex, this.gap.restart(Ex)))
      }
      pageShown(xx) {
        this.open && null === this.visibleFromMs && this.show(xx)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(xx, Ex) {
        var Hx, Kx, rx, vx;
        const Bx = this.startMs;
        if (null === Bx || this.over) return null;
        const ox = null === this.visibleFromMs ? 0 : Math.max(Ex - this.visibleFromMs, 0);
        if (this.visibleMs + ox < 2e3) return "hidden" !== xx ? this.done() : null !== this.visibleFromMs && (this.hide(Ex), this.hides++), null;
        const fx = null === this.visibleFromMs ? null : this.gap.seen(Ex),
          cx = {
            end: xx,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + ox,
            visibleMs: this.visibleMs + ox,
            waitedMs: Math.max(Ex - Bx, 0),
            stepWaitedMs: Math.max(Ex - this.stepAtMs, 0),
            hides: this.hides,
            page: null === fx ? "" : this.gap.words(!1, Ex),
            seenMs: null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.spanMs) && void 0 !== Hx ? Hx : 0,
            rafs: null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.rafs) && void 0 !== Kx ? Kx : 0,
            timers: null !== (rx = null === fx || void 0 === fx ? void 0 : fx.timers) && void 0 !== rx ? rx : 0,
            timerGapMs: null !== (vx = null === fx || void 0 === fx ? void 0 : fx.longestGapMs) && void 0 !== vx ? vx : 0
          };
        return this.done(), cx
      }
      show(xx) {
        this.visibleFromMs = xx, this.gap.restart(xx), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(xx) {
        if (null === this.visibleFromMs) return;
        const Ex = Math.max(xx - this.visibleFromMs, 0);
        this.visibleMs += Ex, this.stepVisibleMs += Ex, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function Bx(xx, Ex) {
      const Hx = [
        ["", `boot unshown, ${xx.step}, ended ${xx.end}`], ...Ex.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...Ex.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === Ex.videoAd ? [] : [
          [", ", `ad:${Ex.videoAd}`]
        ],
        [", ", `step visible ${(0,Kx.h)(xx.stepVisibleMs)}`],
        [", ", `visible ${(0,Kx.h)(xx.visibleMs)}`], ...xx.page.split(" ").filter((xx => "" !== xx)).map(((xx, Ex) => [0 === Ex ? ", " : " ", xx])), [", ", `waited ${(0,Kx.h)(xx.waitedMs)}`], ...xx.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, Kx.f)(Hx)
    }
  },
  40104: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      d: () => cx,
      g: () => ox,
      k: () => vx
    });
    var Kx = Hx(873),
      rx = Hx(3197);

    function vx(xx) {
      const Ex = xx.endsWith(Kx.k);
      return {
        text: (Ex ? xx.slice(0, -Kx.k.length) : xx) || null,
        dropsCache: Ex
      }
    }
    const Bx = "Either your internet isn't working or this is a bug.";

    function ox(xx, Ex) {
      const Hx = cx(xx);
      return null !== Hx.name && "" === Kx.e[Hx.name].text && null !== Ex ? Ex : Hx.reason
    }
    const fx = "You were removed from the game.";

    function cx(xx) {
      var Ex;
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const vx = null !== (Ex = Object.keys(Kx.e).find((Ex => Kx.e[Ex].code === xx))) && void 0 !== Ex ? Ex : null;
      if (null === vx) return {
        code: xx,
        name: vx,
        reason: null !== Hx && void 0 !== Hx ? Hx : `${Bx}\nCode: ${xx}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: ox,
        canReconnect: cx = !1
      } = Kx.e[vx], Tx = xx === Kx.e.outdatedVersion.code || xx === Kx.e.loadRecaptchaError.code;
      return {
        code: xx,
        name: vx,
        reason: "" !== ox ? ox : null !== Hx && void 0 !== Hx ? Hx : xx === Kx.e.gameOrPluginKick.code ? fx : `Code: ${xx}`,
        canReconnect: cx,
        automaticallyReconnect: (0, rx.l)(xx),
        requiresRefresh: Tx
      }
    }
  },
  40052: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx,
      g: () => Tx,
      i: () => Bx,
      j: () => rx,
      k: () => ox,
      o: () => cx
    });
    class Kx extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function rx(xx) {
      return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
    }
    const vx = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Bx(xx) {
      var Ex;
      return xx instanceof WebAssembly.RuntimeError || xx instanceof Kx || rx(xx) && vx.test(null !== (Ex = xx.stack) && void 0 !== Ex ? Ex : "")
    }

    function ox(xx, Ex) {
      if (Bx(xx)) throw xx;
      console.error(Ex, xx)
    }

    function fx(xx, Ex, Hx, rx, vx) {
      if (Ex % rx !== 0 || Ex + Hx > xx.byteLength) throw new Kx(`${vx}: ${Hx} bytes at ${Ex}, ${rx}-aligned, outside ${xx.byteLength} bytes of memory`)
    }

    function cx(xx, Ex, Hx, Kx, rx) {
      return 0 === Hx ? null : (fx(Ex, Hx, Kx * xx.BYTES_PER_ELEMENT, xx.BYTES_PER_ELEMENT, rx), new xx(Ex, Hx, Kx))
    }

    function Tx(xx, Ex, Hx, Kx, rx) {
      return 0 === Ex ? null : (fx(xx, Ex, Hx, Kx, rx), new DataView(xx, Ex, Hx))
    }
  },
  39939: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => XE,
      D: () => qE,
      Db: () => Cx,
      G: () => UE,
      Gb: () => HE,
      H: () => yE,
      Ib: () => lE,
      Jb: () => YE,
      K: () => LE,
      Kb: () => Mx,
      Mb: () => Jx,
      N: () => dE,
      P: () => hE,
      S: () => fE,
      W: () => RE,
      Z: () => aE,
      ab: () => GE,
      bb: () => AE,
      d: () => JE,
      f: () => OE,
      fb: () => bE,
      h: () => oE,
      ib: () => ME,
      j: () => jE,
      jb: () => QE,
      kb: () => tE,
      lb: () => uE,
      n: () => ZE,
      o: () => IE,
      ob: () => nE,
      p: () => rE,
      sb: () => wE,
      t: () => KE,
      wb: () => kx,
      x: () => kE,
      zb: () => gE
    });
    var Kx = Hx(931),
      rx = Hx(452),
      vx = Hx(908),
      Bx = Hx(911),
      ox = Hx(25),
      fx = Hx(2888),
      cx = Hx(1530),
      Tx = Hx(6385),
      px = Hx(39946),
      hx = Hx(5322),
      Px = Hx(113),
      Zx = Hx(917),
      jx = Hx(799),
      Yx = Hx(986),
      Sx = Hx(42),
      dx = Hx(982),
      Gx = Hx(776),
      ux = Hx(1015),
      ax = Hx(1035),
      Rx = Hx(964),
      tx = Hx(971),
      Ax = Hx(792),
      bx = Hx(784),
      Qx = Hx(7158),
      nx = Hx(39953),
      wx = Hx(1107),
      Dx = Hx(39962),
      Fx = Hx(39968),
      Xx = Hx(39973),
      qx = Hx(39979),
      gx = Hx(37402),
      Vx = Hx(39985),
      Ix = Hx(39988);
    const lx = "bloxd-webgpuOffAfterLoss",
      yx = "context:webgl",
      Ux = "probe:threw";

    function kx(xx) {
      return xx.includes("Web page caused context loss and was blocked")
    }

    function Mx() {
      const xx = document.createElement("canvas");
      let Ex = "";
      xx.addEventListener("webglcontextcreationerror", (xx => {
        Ex = xx.statusMessage
      }));
      try {
        var Hx, Kx;
        null === (Hx = xx.getContext("webgl")) || void 0 === Hx || null === (Kx = Hx.getExtension("WEBGL_lose_context")) || void 0 === Kx || Kx.loseContext()
      } catch (rx) {
        return String(rx)
      }
      return Ex
    }

    function Jx(xx) {
      let Ex;
      try {
        Ex = xx.getContext("webgl", {
          powerPreference: Ax.c
        })
      } catch {
        Ex = null
      }
      if (null === Ex) return null;
      let Hx = null;
      try {
        const xx = Ex.getParameter(Ex.MAX_TEXTURE_SIZE);
        Hx = "number" === typeof xx && xx > 0 ? xx : null
      } catch {
        Hx = null
      }
      try {
        var Kx;
        null === (Kx = Ex.getExtension("WEBGL_lose_context")) || void 0 === Kx || Kx.loseContext()
      } catch {}
      return Hx
    }
    const ex = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      mx = "mali_valhall",
      Lx = "mali_bifrost",
      Ox = "adreno_6",
      Wx = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const ix = new Set(["nvidia_pre_turing"]),
      zx = new Set(["intel_gen7_8"]),
      Nx = new Set(["intel_gen11"]);

    function Cx(xx, Ex) {
      return zx.has(Ex) || "chrome_os" === xx && Nx.has(Ex)
    }
    const sx = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const xE = 2,
      EE = new Set(["powervr_rogue"]);

    function HE(xx, Ex) {
      if ("chrome_os" !== xx) return !1;
      const Hx = Ex();
      return null !== Hx && EE.has((0, Bx.k)(Hx.vendor, Hx.renderer))
    }

    function KE(xx) {
      return ix.has(xx)
    }

    function rE(xx, Ex, Hx) {
      if ("android_qualcomm" === xx && Ex === Ox && "mobileAndroid" === Hx) return "adreno6_webgl2";
      if (!ex.has(xx)) return null;
      if ("android_arm" === xx && Ex === Lx) return "bifrost_webgl2";
      const Kx = "windows_intel_low" === xx ? Wx.get(Ex) : void 0;
      return void 0 !== Kx ? Kx : "android_arm" === xx && Ex === mx && "mobileAndroid" !== Hx ? "webgpu_default" : "webgl_default"
    }

    function vE(xx) {
      return cE((() => {
        var Ex, Hx, Kx, rx;
        const ox = null !== (Ex = null === (Hx = xx.info) || void 0 === Hx ? void 0 : Hx.vendor) && void 0 !== Ex ? Ex : "";
        return "windows" === (0, Px.getOperatingSystem)() && "" !== ox && "intel" !== (0, Px.normaliseGpuVendor)(ox) ? null : ((0, Px.seedGpuVendor)(ox), (0, ax.g)() ? "webgl_default" : rE((0, vx.h)(), function(xx, Ex, Hx) {
          return Hx !== Lx || "" !== xx && !(0, Bx.q)(xx, Lx) ? (0, Bx.h)(xx, Ex) : Lx
        }(ox, null !== (Kx = null === (rx = xx.info) || void 0 === rx ? void 0 : rx.architecture) && void 0 !== Kx ? Kx : "", (0, Bx.s)()), jx.siteUsed))
      }))
    }

    function BE(xx) {
      return cE((() => {
        var Ex;
        const Hx = function(xx, Ex, Hx) {
          const Kx = Ex.architecture.toLowerCase(),
            rx = xx => "" === Kx || xx.includes(Kx);
          if ("windows" !== xx || "amd" !== (0, Px.normaliseGpuVendor)(Ex.vendor) || ![...sx.values()].some(rx)) return !1;
          const Bx = Hx(),
            ox = null === Bx ? void 0 : (0, vx.p)(Bx.renderer),
            fx = void 0 === ox ? void 0 : sx.get(ox);
          return void 0 !== fx && rx(fx)
        }(null !== (Ex = (0, Px.pageOperatingSystem)()) && void 0 !== Ex ? Ex : "other", xx, (() => {
          var xx;
          return null !== (xx = (0, Ax.k)()) && void 0 !== xx ? xx : (0, Ax.w)()
        }));
        if (!Hx) return null;
        const rx = Zx.d.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== rx && Kx._.has(rx) ? "vega_webgl2" : rx
      }))
    }

    function oE() {
      var xx;
      return {
        gpu: null !== (xx = navigator.gpu) && void 0 !== xx ? xx : null,
        webgl2: Vx.d,
        webgl1: () => function(xx) {
          let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nx.b;
          try {
            Ex = xx.getContext("webgl")
          } catch {
            Ex = null
          }
          if (null === Ex) return [yx];
          const Kx = [];
          try {
            for (const rx of Hx.extensions) null === Ex.getExtension(rx) && Kx.push(rx);
            for (const [rx, vx] of Object.entries(Hx.limits)) {
              const xx = Ex[rx],
                Hx = "number" === typeof xx ? Ex.getParameter(xx) : null;
              ("number" !== typeof Hx || Hx < vx) && Kx.push(`limit:${rx}`)
            }
            const xx = Ex.getShaderPrecisionFormat(Ex.VERTEX_SHADER, Ex.HIGH_FLOAT);
            (null === xx || xx.precision < Hx.vertexHighFloatBits) && Kx.push("precision:vertex_high_float")
          } catch {
            Kx.push(Ux)
          }
          try {
            var rx;
            null === (rx = Ex.getExtension("WEBGL_lose_context")) || void 0 === rx || rx.loseContext()
          } catch {}
          return Kx
        }(document.createElement("canvas")),
        webgl1First: () => TE((() => HE((0, Px.getOperatingSystem)(), Ax.w))),
        offAfterLoss: xx => TE((() => xx ? (0, dx.I)() : ox.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: tx.d,
        firefox148: Rx.b,
        oldIntelDriver: xx => TE((() => (0, Gx.i)(xx))),
        intelGen9: xx => TE((() => (0, Gx.u)(xx))),
        storeIntelGen9Verdict: xx => {
          Sx.j.setItem(Gx.I, xx)
        },
        gpuClassWebGlArm: vE,
        storeGpuClassVerdict: xx => {
          Sx.j.setItem(Gx.E, xx)
        },
        gpuClassOnWebGl: xx => (0, ux.d)(xx),
        webGlDefaultFamily: xx => {
          var Ex;
          const Hx = (0, Bx.h)(xx.vendor, xx.architecture);
          return Cx(null !== (Ex = (0, Px.pageOperatingSystem)()) && void 0 !== Ex ? Ex : "other", Hx) || "vega_webgl2" === BE(xx)
        },
        storeWebGlDefaultFamilyVerdict: xx => {
          Sx.j.setItem(Gx.R, xx)
        },
        vegaWebGpuArm: BE,
        override: () => fE(),
        claimed: () => {
          const xx = pE((0, cx.j)());
          return "webgpu" === xx && (0, ax.g)() ? null : xx
        },
        webGpuSetting: () => {
          if ((0, ax.g)()) return null;
          const xx = Sx.j.getItem(rx.nc);
          return "boolean" === typeof xx ? xx : null
        },
        heldBack: () => ux.f,
        storeHoldbackSpared: xx => {
          Sx.j.setItem(Gx.C, xx)
        },
        intelGen9OnWebGl: () => ux.h,
        qh: () => TE((() => (0, hx.f)(Px.featureFlags.settings.canUseShaderPacks))),
        windows: () => TE((() => "windows" === (0, Px.getOperatingSystem)())),
        defaultCompatibility: gx.d
      }
    }

    function fE() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, fx.q)("render") && "webgl1" === (0, fx.p)("renderer")) return "webgl1";
      const Ex = [() => new URLSearchParams(window.location.search).get(px.e), () => Sx.j.getItem(px.g), () => {
        const Ex = localStorage.getItem(lx);
        return null !== Ex && xx && localStorage.removeItem(lx), "1" === Ex ? "webgl2" : null
      }];
      for (const Hx of Ex) {
        let xx = null;
        try {
          xx = pE(Hx())
        } catch {}
        if (null !== xx) return xx
      }
      return null
    }

    function cE(xx) {
      try {
        return xx()
      } catch {
        return null
      }
    }

    function TE(xx) {
      try {
        return xx()
      } catch {
        return !1
      }
    }

    function pE(xx) {
      return "lite" === xx ? "webgpu" : "webgl2" === xx || "babylon" === xx ? "webgl" : null
    }

    function hE(xx) {
      return "none" === xx || "compatibility_mode" === xx
    }
    async function PE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oE();
      const Ex = await async function(xx) {
        var Ex, Hx, Kx;
        const rx = YE(xx),
          {
            source: vx
          } = rx,
          ox = !rx.asked,
          fx = "gpu" in rx && rx.heldBack,
          cx = function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return fx && !hE(xx) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: vx
            } : {
              reason: xx,
              adapter: Ex,
              source: vx
            }
          };
        if (!("gpu" in rx)) return cx(rx.refused);
        let Tx;
        try {
          Tx = await (0, wx.i)((0, bx.n)(rx.gpu, {
            compatibility: jE(xx, rx)
          }), eE, `requestAdapter didn't settle in ${eE/1e3} s`)
        } catch {
          return cx("adapter_error")
        }
        if ("string" === typeof Tx) return cx(Tx);
        const {
          adapter: px,
          compatibility: hx
        } = Tx, Px = (0, bx.c)(px);
        if ((0, bx.f)(px)) return cx("software_adapter", Px);
        const Zx = xx.windows() && KE((0, Bx.h)(Px.vendor, Px.architecture));
        if (xx.storeHoldbackSpared(Zx), fx && !Zx) return cx("webgl_holdback");
        const jx = xx.intelGen9(px);
        xx.storeIntelGen9Verdict(jx);
        const Yx = jx ? null : xx.gpuClassWebGlArm(px);
        xx.storeGpuClassVerdict(null !== Yx && void 0 !== Yx && Yx);
        const Sx = xx.webGlDefaultFamily(Px);
        if (xx.storeWebGlDefaultFamilyVerdict(Sx), ox && xx.oldIntelDriver(px)) return cx("old_intel_driver", Px);
        const dx = cx(null !== (Ex = ZE(vx, {
            intelGen9: jx,
            webGlArm: Yx,
            webGlDefaultFamily: Sx
          }, xx)) && void 0 !== Ex ? Ex : hx ? "compatibility_mode" : "none", Px),
          Gx = hE(dx.reason) && null !== (Hx = null === (Kx = xx.vegaWebGpuArm) || void 0 === Kx ? void 0 : Kx.call(xx, Px)) && void 0 !== Hx ? Hx : null;
        return null === Gx || "vega_webgl2" === Gx ? dx : {
          ...dx,
          vegaArm: Gx
        }
      }(xx);
      if (hE(Ex.reason)) return {
        backend: "webgpu",
        ...Ex
      };
      const Hx = "webgl1" === xx.override(),
        Kx = "not_requested" === Ex.reason && ("override" === Ex.source || "claim" === Ex.source),
        rx = !Hx && !Kx && xx.webgl1First();
      if (!Hx && !rx && xx.webgl2()) return {
        backend: "webgl",
        ...Ex
      };
      const vx = xx.webgl1();
      return 0 === vx.length ? {
        backend: "webgl1",
        ...Ex
      } : rx && xx.webgl2() ? {
        backend: "webgl",
        ...Ex
      } : {
        missing: vx
      }
    }

    function ZE(xx, Ex, Hx) {
      let {
        intelGen9: Kx,
        webGlArm: rx,
        webGlDefaultFamily: vx
      } = Ex;
      return "default" !== xx ? null : Kx && Hx.intelGen9OnWebGl() ? "intel_gen9" : null !== rx && Hx.gpuClassOnWebGl(rx) ? "gpu_class_webgl" : vx ? "gpu_wasm_arm" : null
    }

    function jE(xx, Ex) {
      let {
        source: Hx
      } = Ex;
      return "pack" === Hx || "claim" === Hx ? void 0 : (0, gx.g)(Hx, xx.defaultCompatibility)
    }

    function YE(xx) {
      const Ex = xx.override(),
        Hx = xx.webGpuSetting(),
        Kx = null === Ex && !0 !== Hx && xx.qh(),
        rx = null !== Ex || null !== Hx || Kx ? null : xx.claimed(),
        vx = null !== Ex ? "override" : !0 === Hx ? "setting" : Kx ? "pack" : !1 === Hx ? "setting" : null !== rx ? "claim" : "default",
        Bx = function(xx) {
          return "override" === xx || "setting" === xx
        }(vx);
      if ("webgl" === Ex || "webgl1" === Ex || "webgl" === rx || "setting" === vx && !1 === Hx) return {
        source: vx,
        asked: Bx,
        refused: "not_requested"
      };
      if (!xx.gpu) return {
        source: vx,
        asked: Bx,
        refused: "no_webgpu_api"
      };
      const ox = "default" === vx && xx.heldBack();
      if (ox && !xx.windows()) return {
        source: vx,
        asked: Bx,
        refused: "webgl_holdback"
      };
      const fx = Bx ? null : function(xx, Ex) {
        if (xx.offAfterLoss(Ex)) return "off_after_loss";
        if (xx.fewWasmMemories()) return "few_wasm_memories";
        return xx.firefox148() ? "firefox_148" : null
      }(xx, "pack" === vx);
      return null !== fx ? {
        source: vx,
        asked: Bx,
        refused: ox ? "webgl_holdback" : fx
      } : {
        source: vx,
        asked: Bx,
        heldBack: ox,
        gpu: xx.gpu
      }
    }
    let SE = !1;
    async function dE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oE();
      if (null === xx) return null;
      const Hx = await PE(Ex);
      return SE = !("missing" in Hx) && "webgpu" === Hx.backend && "claim" === Hx.source, "missing" in Hx ? Hx : {
        ...Hx,
        load: xx[Hx.backend]
      }
    }
    async function GE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oE().gpu,
        Kx = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== xx.backend) return !1;
      const rx = FE(xx, Ex, "indirectDraws", "off", "on");
      if (null !== rx) return rx;
      if ("vega_webgpu_no_indirect" === xx.vegaArm) return !0;
      if (null !== xx.adapter && (0, Gx.y)(xx.adapter, Kx)) return !0;
      if (null === Hx) return !1;
      try {
        var vx;
        const xx = await (0, wx.i)(Hx.requestAdapter({
          powerPreference: "low-power"
        }).then((async xx => (null !== xx && await (0, bx.e)(xx), xx))), eE, `the low-power requestAdapter didn't settle in ${eE/1e3} s`);
        return (0, Gx.y)(null !== (vx = null === xx || void 0 === xx ? void 0 : xx.info) && void 0 !== vx ? vx : {}, Kx)
      } catch (Bx) {
        return Bx instanceof wx.e
      }
    }

    function uE(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Px.pageOperatingSystem)();
      if ("webgpu" !== xx.backend) return !1;
      const rx = FE(xx, Ex, "terrainFetch", "texture", "storage");
      return null !== rx ? rx : null !== xx.adapter && ((0, Gx.q)(xx.adapter, Hx) || (0, Gx.p)(xx.adapter, Kx))
    }

    function aE(xx, Ex) {
      if ("webgpu" !== xx.backend) return !1;
      const Hx = FE(xx, Ex, "skyOrder", "early", "last");
      return null !== Hx ? Hx : null !== xx.adapter && (0, Bx.h)(xx.adapter.vendor, xx.adapter.architecture) === mx
    }

    function RE(xx, Ex) {
      if ("webgpu" !== xx.backend) return !1;
      const Hx = FE(xx, Ex, "uploadCopies", "off", "on");
      return null !== Hx ? Hx : null !== xx.adapter && "powervr_rogue" === (0, Bx.h)(xx.adapter.vendor, xx.adapter.architecture)
    }

    function tE(xx, Ex, Hx) {
      if ("webgpu" !== xx.backend) return !1;
      const Kx = FE(xx, Ex, "sceneDepth", "off", "on");
      return null !== Kx ? Kx : null !== xx.adapter && (0, Gx.t)(xx.adapter, Hx)
    }

    function AE(xx, Ex) {
      return "webgl" === xx.backend ? FE(xx, Ex, "instancedTerrain", "1", "0") : null
    }

    function bE(xx, Ex) {
      return "webgl" === xx.backend ? FE(xx, Ex, "lifeformFold", "1", "0") : null
    }

    function QE(xx, Ex) {
      if ("webgl" === xx.backend) {
        const Hx = !0 === FE(xx, Ex, "glFenceTrim", "on", "off"),
          Kx = !0 === FE(xx, Ex, "constantArrays", "on", "off");
        return (Hx ? qx.h : 0) | (Kx ? qx.d : 0)
      }
      if ("webgpu" === xx.backend) {
        return (!0 === FE(xx, Ex, "gpuWorkDoneTrim", "on", "off") ? qx.j : 0) | ("vega_webgpu_pacing" === xx.vegaArm ? qx.n : 0)
      }
      return 0
    }

    function nE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Px.pageOperatingSystem)();
      if ("webgl" !== xx.backend) return 0;
      const Kx = FE(xx, Ex, "vaoPool", "1", "0");
      if (!(null !== Kx && void 0 !== Kx ? Kx : "ios" === Hx)) return 0;
      const rx = !0 === FE(xx, Ex, "vaoPoolSize", "256", "64");
      return qx.s | (rx ? qx.o : 0)
    }

    function wE(xx, Ex) {
      return "webgpu" !== xx.backend || Ex && (null === xx.adapter || !(0, dx.J)(xx.adapter))
    }

    function DE(xx, Ex, Hx, Kx) {
      const rx = new URLSearchParams(Ex).get(Hx),
        vx = null !== rx && void 0 !== rx ? rx : null === xx ? null : (0, cx.h)(Hx);
      return null !== vx && Kx(vx) ? (SE ||= null === rx && "webgpu" === (null === xx || void 0 === xx ? void 0 : xx.backend), vx) : null
    }

    function FE(xx, Ex, Hx, Kx, rx) {
      const vx = DE(xx, Ex, Hx, (xx => xx === Kx || xx === rx));
      return null === vx ? null : vx === Kx
    }

    function XE(xx) {
      return null !== xx && "missing" in xx
    }

    function qE(xx) {
      return 1 === xx.missing.length && xx.missing[0] === yx
    }

    function gE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !lE(),
        Hx = arguments.length > 2 ? arguments[2] : void 0;
      return Ex ? function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox.d,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Kx = "start_failed" === xx || "pipeline_failed" === xx,
            rx = (0, Ix.e)(xx, Hx),
            vx = Ex.turnOffWebGpuAfterDeviceLoss(Kx ? "visible" : (0, dx.m)((0, Yx.e)()), Kx, rx);
          return SE && (0, cx.u)("webgpuLoss"), Ex.isWebGpuOffAfterLoss() && "webgpu" === pE(Sx.j.getItem(px.g)) && Sx.j.removeItem(px.g), (0, fx.q)("webgpuloss") && (0, Tx.b)((Ex => {
            var Hx;
            Ex.noteWebGpuLoss("wasm", vx ? xx : `${xx}, which storage didn't keep`, null !== (Hx = rx.message) && void 0 !== Hx ? Hx : null)
          })), vx
        } catch {
          return !1
        }
      }(xx, ox.d, Hx) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const VE = "framePacing";

    function IE(xx, Ex) {
      const Hx = DE("webgpu" === (null === Ex || void 0 === Ex ? void 0 : Ex.backend) ? Ex : null, xx, VE, (xx => /^\d{1,9}$/.test(xx)));
      return null !== Hx ? Number(Hx) : "webgpu" === (null === Ex || void 0 === Ex ? void 0 : Ex.backend) && "vega_webgpu_pacing" === Ex.vegaArm ? xE : void 0
    }

    function lE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === pE(new URLSearchParams(xx).get(px.e))
      } catch {
        return !1
      }
    }

    function yE(xx) {
      return !!UE(xx) || xx instanceof Error && !(xx instanceof WebAssembly.RuntimeError) && xx.message.startsWith(`${Qx.m.RenderSurfaceUnusable}:`)
    }

    function UE(xx) {
      const {
        name: Ex,
        message: Hx
      } = null !== xx && void 0 !== xx ? xx : {};
      return "InvalidStateError" === Ex && "string" === typeof Hx && Hx.startsWith("GPUDevice.")
    }

    function kE(xx) {
      const Ex = xx;
      return "function" === typeof Ex.S_ && "function" === typeof Ex.b_ ? Ex : null
    }

    function ME(xx) {
      return "function" === typeof xx.rP ? xx : null
    }
    const JE = "openRenderer";
    const eE = 5e3,
      mE = 15e3;
    async function LE(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = () => (0, wx.i)(function(xx, Ex, Hx, Kx, rx, vx) {
          const Bx = (0, Dx.h)(xx, Ex, (() => xx.rP(Hx, Kx, rx, vx.indirectHangs, vx.storagePullBreaks, vx.splitPassBreaks, vx.earlySky, vx.instancedTerrain, vx.cellLight, vx.framesAhead, vx.webGpuRestores, vx.bufferCopiesCrash, vx.khrWarmLinks, vx.heldFrames, vx.lifeformFold, vx.underwaterTwins, vx.khrWarmGate, vx.iosWebKit15))),
            {
              firstVertex: ox
            } = vx;
          return void 0 === ox ? Bx : Bx.then((xx => ((0, Xx.c)(Hx, ox), xx)))
        }(xx, Ex, Hx, Kx, rx, vx), mE, `${Qx.m.RenderSurfaceUnusable}: the renderer didn't open in ${mE/1e3} s`, WE),
        ox = new Fx.f(Hx);
      try {
        return await Bx()
      } catch (fx) {
        if (!(0, Fx.j)(fx)) throw fx;
        const xx = await ox.waitForRestore();
        if ("restored" !== xx) throw fx.message += "not_restored" === xx ? `; not restored in ${Fx.c/1e3} s` : "; no loss event", fx;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Bx()
      } finally {
        ox.stop()
      }
    }
    async function OE(xx, Ex, Hx, Kx, rx, vx) {
      if ("function" !== typeof xx.exx) throw new Error("this core has no set_renderer");
      const Bx = await LE(Ex, JE, Hx, rx, Kx, vx);
      try {
        xx.exx(Bx)
      } catch (ox) {
        throw WE(Bx), ox
      }
    }

    function WE(xx) {
      try {
        xx.free()
      } catch {}
    }
  },
  40152: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = {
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
  40036: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Zx,
      g: () => jx,
      h: () => hx,
      i: () => px
    });
    const Kx = 2e3,
      rx = "unavailable";
    let vx = () => Promise.resolve().then((() => Hx(2233))),
      Bx = null,
      ox = null,
      fx = cx();

    function cx() {
      let xx = () => {};
      return {
        promise: new Promise((Ex => {
          xx = () => {
            Ex(null)
          }
        })),
        resolve: xx
      }
    }

    function Tx() {
      if (null === Bx) {
        const xx = vx();
        Bx = xx, xx.then((Ex => {
          Bx === xx && (ox = Ex)
        }), (() => {
          Bx === xx && (Bx = null)
        }))
      }
      return Bx
    }

    function px() {
      Tx().catch((() => {}))
    }

    function hx() {
      fx.resolve()
    }

    function Px(xx, Ex, Hx, Kx) {
      if (null === xx) return {
        errorKind: Ex,
        fingerprint: rx,
        dedupe: `${Ex}|${Kx}`
      };
      const {
        fingerprint: vx
      } = xx.clientErrorKey(Ex, Hx, Kx);
      return {
        errorKind: Ex,
        fingerprint: vx,
        dedupe: vx
      }
    }

    function Zx(xx, Ex, Hx, Kx) {
      return null === ox ? Kx ? (px(), Px(null, xx, Ex, Hx)) : null : Px(ox, xx, Ex, Hx)
    }
    async function jx(xx, Ex, Hx) {
      let rx;
      const vx = new Promise((xx => {
        rx = setTimeout((() => {
          xx(null)
        }), Kx)
      }));
      try {
        return Px(await Promise.race([Tx(), vx, fx.promise]), xx, Ex, Hx)
      } catch {
        return Px(null, xx, Ex, Hx)
      } finally {
        clearTimeout(rx)
      }
    }
  },
  40032: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BUILT_IN_ANIMATIONS_SITE: () => EE,
      CAMERA_DIRECTOR_SITE: () => oE,
      CORE_ERRORS_SITE: () => mx,
      EVENT_OVERFLOW_SITE: () => xE,
      FIRST_VIEW_SITE: () => rE,
      GraphicsLostError: () => oH,
      JOIN_SITE: () => Ox,
      LEAVE_SITE: () => Wx,
      MAIN_THREAD_SITE: () => vE,
      MODEL_FEED_SITE: () => ix,
      MODEL_POOL_SITE: () => zx,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => TE,
      NON_FATAL_REPORTS_PER_SESSION: () => XE,
      PREVIEW_ANIMATIONS_SITE: () => sx,
      RENDER_RELOAD_SITE: () => Cx,
      REQUEST_DEVICE_SITE: () => BE,
      TEXTURE_NAMES_SITE: () => Nx,
      TEXTURE_PACK_FEED_SITE: () => HE,
      TEXTURE_PACK_SWAP_SITE: () => KE,
      TurnstilePageError: () => GH,
      WASM_LOAD_SITE: () => Lx,
      countRenderLost: () => KK,
      crashError: () => yE,
      crashReportsSettled: () => iE,
      deviceLossFields: () => xH,
      deviceLossWords: () => sH,
      flushCrashReports: () => OE,
      joinFailureCode: () => uH,
      loadRecoveryCode: () => hH,
      lokiTransport: () => PE,
      modelFailureCode: () => nH,
      readTrap: () => KH,
      renderLoss: () => HK,
      renderReloadMessage: () => xK,
      reportBootUnshown: () => mH,
      reportCameraDirectorFault: () => iH,
      reportCoreErrors: () => CE,
      reportCrash: () => UE,
      reportDataLoadFailure: () => cK,
      reportDisconnect: () => bH,
      reportDroppedRequiredLimits: () => ZH,
      reportEventOverflow: () => VH,
      reportFirstViewNoTerrain: () => JH,
      reportFirstViewUnshown: () => eH,
      reportGlOpenReload: () => jH,
      reportLightFault: () => yH,
      reportLoadRecovery: () => PH,
      reportLoadReload: () => SH,
      reportMainStall: () => LH,
      reportMemoryShed: () => kH,
      reportModelFailure: () => wH,
      reportModelPoolFailure: () => DH,
      reportModelsModuleRetry: () => FH,
      reportNoBackendRetry: () => TH,
      reportPageJoinFailure: () => RH,
      reportReconnectGaveUp: () => QH,
      reportRenderRecovery: () => eE,
      reportRenderReload: () => BK,
      reportReplayFault: () => WH,
      reportStaleBuildReload: () => pK,
      reportStoppedCore: () => vH,
      reportTerrainTextureFailure: () => oK,
      reportTexturePackFeedLoadFailure: () => qH,
      reportTexturePackKeptOut: () => gH,
      reportUnstreamedCoreLoad: () => dH,
      reportUnusedSeat: () => AH,
      reportWorkerLost: () => IH,
      reportWorkerStartTimeout: () => OH,
      reportWorldgenGaveUp: () => UH,
      reportWorldgenLoadFailure: () => XH,
      reportWorldgenWorkerLost: () => lH,
      resetCrashReports: () => zE,
      setCrashAdPreload: () => tE,
      setCrashBackend: () => RE,
      setCrashCoreRecycles: () => AE,
      setCrashScreen: () => dE,
      setCrashTransport: () => YE,
      showCrash: () => rH,
      showJoinFailure: () => aH,
      showUnsupported: () => fH,
      unknownSkyWords: () => NE,
      unsupportedCrashScreen: () => cH,
      warmCrashCounts: () => ME
    });
    var Kx = Hx(742),
      rx = Hx(136),
      vx = Hx(862),
      Bx = Hx(1646),
      ox = Hx(1524),
      fx = Hx(2246),
      cx = Hx(911),
      Tx = Hx(2243),
      px = Hx(6159),
      hx = Hx(40036),
      Px = Hx(7155),
      Zx = Hx(40040),
      jx = Hx(37263),
      Yx = Hx(3197),
      Sx = Hx(37257),
      dx = Hx(6321),
      Gx = Hx(799),
      ux = Hx(792),
      ax = Hx(3204),
      Rx = Hx(8868),
      tx = Hx(1107),
      Ax = Hx(40050),
      bx = Hx(40070),
      Qx = Hx(40084),
      nx = Hx(40091),
      wx = Hx(40094),
      Dx = Hx(40097),
      Fx = Hx(40015),
      Xx = Hx(3139),
      qx = Hx(3148),
      gx = Hx(40128),
      Vx = Hx(40079),
      Ix = Hx(40150),
      lx = Hx(40159),
      yx = Hx(5680),
      Ux = Hx(40161),
      kx = Hx(39962),
      Mx = Hx(39744),
      Jx = Hx(40166);
    const ex = "[bloxd-wasm-client]",
      mx = "coreErrors",
      Lx = "wasmLoad",
      Ox = "join",
      Wx = "leave",
      ix = "modelFeed",
      zx = "modelWorkerPool",
      Nx = "textureNames",
      Cx = "renderReload",
      sx = "previewAnimations",
      xE = "eventOverflow",
      EE = "builtInAnimations",
      HE = "texturePackFeed",
      KE = "texturePackSwap",
      rE = "firstView",
      vE = "mainThread",
      BE = "requestDevice",
      oE = "cameraDirector",
      fE = 300,
      cE = 64,
      TE = 8;
    let pE = 0;
    const hE = new Set,
      PE = (xx, Ex) => {
        const Hx = bE[xx.kind],
          Kx = {
            backend: GE,
            adPreload: uE,
            coreRecycles: aE
          };
        if (null === Hx) return void ZE(xx, Ex, Kx, null);
        const rx = (0, hx.e)(Hx, xx.message, xx.code, xx.fatal);
        null === rx ? LE("Loki", (async () => {
          ZE(xx, Ex, Kx, await (0, hx.g)(Hx, xx.message, xx.code))
        })) : ZE(xx, Ex, Kx, rx)
      };

    function ZE(xx, Ex, Hx, Kx) {
      let {
        backend: rx,
        adPreload: vx,
        coreRecycles: Bx
      } = Hx;
      const {
        kind: fx,
        code: cx,
        site: px,
        fatal: hx,
        details: Px
      } = xx;
      if (!hx)
        if (null === Kx || (0, Tx.b)(Kx.errorKind) || hE.has(Kx.dedupe)) {
          if (pE >= TE) return;
          pE++
        } else hE.add(Kx.dedupe);
      const Zx = {
        ...Px,
        kind: fx,
        code: cx,
        site: px,
        fatal: String(hx),
        backend: rx
      };
      vx && (Zx.adPreload = "true"), Bx > 0 && (Zx.coreRecycles = String(Bx)), null !== Kx && (Zx.errorKind = Kx.errorKind, Zx.fingerprint = Kx.fingerprint), Ex instanceof Error && "string" === typeof Ex.stack && (Zx.causeStack = Ex.stack.slice(0, 2e3)), (0, ox.QG)(yE(xx, Ex), Zx)
    }
    let jE = PE;

    function YE(xx) {
      const Ex = jE;
      return jE = xx, Ex
    }
    let SE = () => {};

    function dE(xx) {
      const Ex = SE;
      return SE = xx, Ex
    }
    let GE = "unpicked",
      uE = !1,
      aE = 0;

    function RE(xx) {
      GE = xx
    }

    function tE(xx) {
      uE = xx
    }

    function AE(xx) {
      aE = xx
    }
    const bE = {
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
      QE = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      nE = new Set(["unstreamedLoad"]),
      wE = new Set(["linkCensus", "linksReadAfterView"]);

    function DE(xx) {
      return wE.has(xx) || nE.has(xx)
    }
    let FE = !1;
    const XE = 20,
      qE = new Map;
    let gE = 0,
      VE = 0;
    const IE = new Set,
      lE = new Set;

    function yE(xx, Ex) {
      const Hx = Object.assign(new Error(`${xx.code}: ${xx.message}`), {
        name: "WasmClientCrash",
        cause: null !== Ex && void 0 !== Ex ? Ex : void 0
      });
      return Ex instanceof Error && Ex.stack && (Hx.stack = Ex.stack), Hx
    }

    function UE(xx) {
      var Ex, Kx;
      const {
        kind: rx,
        code: vx,
        site: Bx,
        fatal: ox,
        message: cx,
        error: Tx
      } = xx, px = !1 !== xx.toTransport && !nE.has(rx), hx = !ox && px && !wE.has(rx), Px = {
        kind: rx,
        code: vx,
        site: Bx,
        fatal: ox,
        message: cx,
        details: null !== (Ex = xx.details) && void 0 !== Ex ? Ex : {}
      }, Zx = `${vx}@${Bx}${void 0===xx.instance?"":`#${xx.instance}`}${ox?"!":""}`, jx = (null !== (Kx = qE.get(Zx)) && void 0 !== Kx ? Kx : 0) + 1;
      if (qE.set(Zx, jx), 1 === jx && (DE(rx) || mE((() => {
          const Ex = xx.countAs;
          void 0 === Ex || IE.has(Ex.errorKind) ? (0, fx.m)(rx, vx, cx) : (0, fx.i)(Ex.errorKind, Ex.code, `${Ex.error.name}: ${Ex.error.message}`)
        }))), void 0 !== xx.countAs && 1 === jx && JE(xx.countAs), jx > 1 ? 0 === (jx & jx - 1) && mE((() => {
          console.warn(`${ex} ${vx} at ${Bx} reported ${jx} times`)
        })) : hx && gE >= XE ? mE((() => {
          console.warn(`${ex} ${rx} ${vx} at ${Bx}: ${cx} (not sent: the session's ${XE} went)`, Px.details, null !== Tx && void 0 !== Tx ? Tx : "")
        })) : (hx && gE++, function(xx, Ex, Kx, rx) {
          var vx, Bx;
          const {
            kind: ox,
            code: cx,
            site: Tx,
            fatal: px,
            message: hx,
            details: Px
          } = xx;
          mE((() => {
            (px ? console.error : console.warn)(`${ex} ${ox} ${cx} at ${Tx}: ${hx}`, Px, null !== Ex && void 0 !== Ex ? Ex : "")
          }));
          const Zx = QE[ox],
            jx = null !== (vx = null !== (Bx = bE[ox]) && void 0 !== Bx ? Bx : Zx) && void 0 !== vx ? vx : null;
          rx || null === jx || kE((async () => {
            const {
              reportCappedWasmFailure: Ex,
              reportUncappedWasmFailure: Kx,
              reportWasmFailure: rx
            } = await Hx.e(254).then((() => Hx(37249))), vx = wE.has(ox) ? Kx : void 0 === Zx ? rx : Ex, Bx = function(xx) {
              let {
                kind: Ex,
                site: Hx,
                fatal: Kx,
                details: rx
              } = xx;
              if ("crash" !== Ex) return;
              return {
                ...rx,
                site: Hx,
                fatal: String(Kx)
              }
            }(xx), Tx = () => {
              void 0 === Bx ? vx(jx, hx, cx) : vx(jx, hx, cx, Bx)
            };
            DE(ox) ? (0, fx.b)(Tx) : Tx()
          }));
          Kx && mE((() => {
            jE(xx, Ex)
          }))
        }(Px, Tx, px, void 0 !== xx.countAs)), ox) {
        var Yx;
        const Ex = null !== (Yx = xx.screen) && void 0 !== Yx ? Yx : {
          text: (0, lx.h)(Px, !0),
          reload: !0,
          stillBlocked: null
        };
        mE((() => {
          SE(Ex)
        }))
      }
      return Px
    }

    function kE(xx) {
      LE("counts", (async () => {
        const {
          peekVisitSessionId: Ex
        } = await Promise.resolve().then((() => Hx(1171)));
        null !== Ex() && (await xx(), FE = !0)
      }))
    }

    function ME() {
      Promise.all([Promise.resolve().then((() => Hx(1171))), Hx.e(254).then((() => Hx(37249)))]).catch((xx => {
        console.warn(`${ex} the counts' modules didn't load ahead`, xx)
      }))
    }

    function JE(xx) {
      IE.has(xx.errorKind) || (IE.add(xx.errorKind), kE((async () => {
        const {
          reportClientError: Ex
        } = await Promise.resolve().then((() => Hx(2225)));
        Ex(xx.errorKind, xx.error, xx.code, !0, void 0, xx.fields)
      })))
    }

    function eE(xx, Ex) {
      LE("render_lost", (async () => {
        const [{
          reportClientError: Kx
        }, {
          CAPPED_COUNTS_VISIT_CAP: rx
        }] = await Promise.all([Promise.resolve().then((() => Hx(2225))), Hx.e(254).then((() => Hx(37249)))]);
        Kx("render_lost", Ex, xx, !0, rx)
      }))
    }

    function mE(xx) {
      try {
        xx()
      } catch (Ex) {
        try {
          console.warn(`${ex} could not send a report`, Ex)
        } catch {}
      }
    }

    function LE(xx, Ex) {
      try {
        const Hx = Ex().catch((Ex => {
          console.warn(`${ex} could not send the report to ${xx}`, Ex)
        })).finally((() => {
          lE.delete(Hx)
        }));
        lE.add(Hx)
      } catch (Hx) {
        console.warn(`${ex} could not send the report to ${xx}`, Hx)
      }
    }
    async function OE(xx) {
      let Ex;
      (0, hx.h)();
      const Hx = new Promise((Hx => {
        Ex = setTimeout(Hx, xx)
      }));
      await Promise.race([WE(), Hx]), clearTimeout(Ex)
    }
    async function WE() {
      if (await Promise.allSettled([...lE]), FE) try {
        const {
          flushClientAnalyticsEvents: xx
        } = await Promise.resolve().then((() => Hx(1830)));
        await xx()
      } catch (xx) {
        console.warn(`${ex} could not send the counts`, xx)
      }
    }
    async function iE() {
      for (; lE.size > 0;) await Promise.allSettled([...lE])
    }

    function zE() {
      qE.clear(), gE = 0, FE = !1, pE = 0, hE.clear(), VE = 0, IE.clear(), (0, Zx.C)()
    }

    function NE(xx) {
      const Ex = "object" === typeof xx && null !== xx ? xx.type : xx;
      return "string" !== typeof Ex ? "sky not named" : `sky ${JSON.stringify(Array.from(Ex).slice(0,cE).join(""))}`
    }

    function CE(xx, Ex, Hx, Kx) {
      VE += Ex;
      for (const {
          code: ox,
          detail: fx
        }
        of xx) {
        var rx, vx, Bx;
        const xx = (0, Px.re)(ox),
          Ex = (0, Zx.i)(ox, fx),
          cx = (0, Zx.s)(ox, fx),
          Tx = Ex ? "CORE-RenderLinkPending" : null !== cx ? (0, Zx.q)(cx) : `CORE-${xx}`,
          px = (0, Zx.e)(ox, fx),
          hx = null === Kx || void 0 === Kx ? void 0 : Kx(ox, fx),
          Yx = void 0 !== (null === px || void 0 === px ? void 0 : px.gpuDetails),
          Sx = Yx ? null === (rx = (0, ux.t)()) || void 0 === rx ? void 0 : rx.renderer : void 0,
          dx = Yx ? ` ${(0,Zx.y)()}` : "",
          Gx = Array.from([Sx && `gpu ${(0,jx.d)(Sx)}`, hx].filter(Boolean).join("; ")).slice(0, fE).join(""),
          ax = `core error ${xx}${null!==(vx=null===px||void 0===px?void 0:px.words)&&void 0!==vx?vx:""}${dx}${Gx?`: ${Gx}`:""}`,
          Rx = {
            errorCode: String(ox),
            detail: String(fx),
            droppedBefore: String(VE),
            wasmBuild: Hx.wasm,
            clientVersion: Hx.client,
            ...null === px || void 0 === px ? void 0 : px.gpuDetails,
            ...xH(ox, fx)
          };
        (0, Zx.m)(ox, fx) ? mE((() => {
          console.info(`${ex} coreError ${Tx}: ${ax} (not sent: a session's underwater twins note, no failure)`, Rx)
        })): null !== px && (0, Zx.B)(px) ? mE((() => {
          console.warn(`${ex} coreError ${Tx}: ${ax} (not sent: the session's render warnings of its kind went)`, Rx)
        })) : sE(ox) ? mE((() => {
          console.warn(`${ex} coreError ${Tx}: ${ax} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Rx)
        })) : UE({
          kind: Ex || "recovered" === cx ? "recovered" : HH(ox, fx),
          code: Tx,
          site: mx,
          fatal: !1,
          message: ax,
          details: Rx,
          instance: null !== (Bx = null === px || void 0 === px ? void 0 : px.instance) && void 0 !== Bx ? Bx : EH(ox, fx)
        })
      }
    }

    function sE(xx) {
      if (xx !== Px.J.AudioUnknownSound && xx !== Px.J.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Ex,
        lobbyName: Hx
      } = (0, Bx.c)();
      return null !== Ex && (!!(0, Kx.l)(Ex) || xx === Px.J.AudioUnknownSound && (0, rx.f)(Ex, Hx))
    }

    function xH(xx, Ex) {
      if (xx !== Px.J.RenderDeviceLost) return;
      const Hx = Ex >>> Px.V.LINKS_IN_FLIGHT_SHIFT & Px.V.LINKS_IN_FLIGHT_MAX,
        Kx = Ex >>> Px.V.OLDEST_LINK_SHIFT & Px.V.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Hx),
        oldestLinkMs: String(Kx * Px.V.OLDEST_LINK_UNIT_MS)
      }
    }

    function EH(xx, Ex) {
      return xx === Px.J.RenderDeviceLost && 0 !== (Ex & Px.V.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function HH(xx, Ex) {
      return xx === Px.J.JobsHeapGaveUp ? "meshHeap" : (0, Zx.k)(xx, Ex) ? "linksReadAfterView" : (0, Zx.h)(xx, Ex) ? "linkCensus" : "coreError"
    }

    function KH(xx) {
      return (0, Ux.l)(xx instanceof kx.d ? xx.trap : xx, Xx.G, Xx.ib)
    }

    function rH(xx, Ex, Hx) {
      return BH(xx, Ex, Hx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function vH(xx, Ex, Hx) {
      return BH(xx, Ex, Hx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function BH(xx, Ex, Hx, Kx, rx) {
      let {
        memoryDetails: vx = {},
        memoryStep: Bx
      } = Kx;
      const {
        code: ox,
        details: fx,
        message: cx
      } = (0, Ax.E)(xx, Ex), Tx = [];
      Object.assign(fx, (0, Mx.e)(xx.error)), null !== Hx && (fx.trapKind = Hx.kind, null !== Hx.panic && (fx.panic = (0, Ux.h)(Hx.panic)), Hx.refusedBytes > 0 && (fx.refusedAllocation = String(Hx.refusedBytes)), Tx.push((0, Ux.n)(Hx.kind, Hx.refusedBytes))), void 0 !== Bx && Tx.push(`memory=${Bx}`);
      const px = xx.error instanceof oH;
      return UE({
        kind: "crash",
        code: ox,
        site: xx.site,
        fatal: rx,
        message: [...Tx, cx].join("; "),
        details: {
          ...fx,
          ...vx,
          ...void 0 === Bx ? {} : {
            memoryStep: Bx
          }
        },
        error: xx.error,
        screen: px ? cH("graphicsLost") : void 0
      })
    }
    class oH extends Error {}

    function fH(xx, Ex, Hx) {
      return UE({
        kind: "unsupported",
        code: Ex,
        site: Lx,
        fatal: !0,
        message: Hx,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: xx,
          status: Ex
        },
        screen: cH(xx)
      })
    }

    function cH(xx) {
      const Ex = (0, vx.A)(Gx.siteUsed),
        Hx = (0, lx.w)(xx, Ex),
        Kx = "noContext" === xx || "graphicsLost" === xx ? (0, lx.m)(xx, Ex) : null;
      return {
        text: Hx,
        reload: "general:tryAgain" === Hx.confirm,
        stillBlocked: Kx
      }
    }

    function TH(xx, Ex, Hx) {
      return UE({
        kind: "recovered",
        code: "reprobed" === xx ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Lx,
        fatal: !1,
        message: Hx,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Ex,
          step: xx
        }
      })
    }
    const pH = 9;

    function hH(xx) {
      const Ex = "recovered" === xx.outcome ? "recovered" : "gave_up",
        Hx = "load" === xx.step ? `wasm_load_${Ex}${xx.oom?"_oom":""}` : `no_context_${Ex}`;
      return "recovered" === xx.outcome ? `${Hx}_t${Math.min(xx.tries,pH)}` : "load" === xx.step ? `${Hx}_${xx.stage}` : Hx
    }

    function PH(xx) {
      const {
        step: Ex,
        outcome: Hx,
        tries: Kx,
        detail: rx,
        details: vx = {}
      } = xx, Bx = "load" === xx.step ? {
        stage: xx.stage,
        ...xx.oom ? {
          oom: "true"
        } : {}
      } : {};
      return UE({
        kind: "recovered",
        code: hH(xx),
        site: Lx,
        fatal: !1,
        message: rx,
        details: {
          ...vx,
          step: Ex,
          outcome: Hx,
          tries: String(Kx),
          ...Bx
        }
      })
    }

    function ZH(xx) {
      return UE({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: BE,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: xx.join(",")
        }
      })
    }

    function jH(xx) {
      return UE({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: Lx,
        fatal: !1,
        message: xx
      })
    }
    const YH = "reload=wasm";

    function SH(xx, Ex, Hx) {
      return UE({
        kind: "unsupported",
        code: Ex,
        site: Lx,
        fatal: !1,
        message: [YH, Hx].join("; "),
        details: {
          cause: xx,
          status: Ex,
          fallback: "wasmReload"
        }
      })
    }

    function dH() {
      const {
        code: xx,
        message: Ex
      } = yx.e;
      return UE({
        kind: "unstreamedLoad",
        code: xx,
        site: Lx,
        fatal: !1,
        message: Ex
      })
    }
    class GH extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function uH(xx) {
      return xx instanceof wx.o ? 0 === xx.code ? "JOIN-matchmake" : `JOIN-${xx.code}` : xx instanceof wx.e ? 0 === xx.code ? `JOIN-${xx.stage}` : `JOIN-${xx.stage}-${xx.code}` : xx instanceof nx.e ? "JOIN-gameCode" : xx instanceof GH ? "JOIN-turnstilePage" : xx instanceof wx.x ? "JOIN-trafficCheck" : xx instanceof Rx.d ? "JOIN-timeout" : "JOIN-network"
    }

    function aH(xx, Ex) {
      const Hx = (0, Mx.j)(xx),
        Kx = {
          wasmBuild: Ex.wasm,
          clientVersion: Ex.client
        },
        rx = xx instanceof GH ? {
          text: (0, lx.o)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        vx = (0, Dx.h)(xx),
        Bx = "expected" !== vx;
      return UE({
        kind: "join",
        code: uH(xx),
        site: Ox,
        fatal: !0,
        message: Hx,
        details: Kx,
        error: xx,
        screen: rx,
        toTransport: Bx,
        instance: vx
      })
    }

    function RH(xx, Ex, Hx) {
      var Kx;
      const rx = (0, Dx.h)(xx),
        vx = {
          cause: (xx instanceof wx.e || xx instanceof wx.o) && null !== (Kx = xx.serverText) && void 0 !== Kx ? Kx : "",
          sinceJoinStart: (0, ax.e)(Hx.sinceJoinStartMs),
          game: Hx.game,
          ...(0, ax.j)(),
          wasmBuild: Ex.wasm,
          clientVersion: Ex.client
        };
      return UE({
        kind: "pageJoin",
        code: uH(xx),
        site: Ox,
        fatal: !1,
        message: (0, Mx.j)(xx),
        details: vx,
        error: xx,
        toTransport: "unrecognised" === rx,
        instance: rx
      })
    }
    const tH = {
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

    function AH(xx, Ex) {
      let {
        unused: Hx,
        answered: Kx,
        Iy: rx
      } = xx;
      const {
        code: vx,
        message: Bx
      } = tH[Hx], ox = {
        unused: Hx,
        answered: String(Kx),
        Iy: String(rx),
        wasmBuild: Ex.wasm,
        clientVersion: Ex.client
      };
      return UE({
        kind: "seat",
        code: vx,
        site: Ox,
        fatal: !1,
        message: Bx,
        details: ox
      })
    }

    function bH(xx, Ex, Hx) {
      var Kx;
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Kx = xx.name) && void 0 !== Kx ? Kx : String(xx.code);
      const vx = {
          closeCode: String(xx.code),
          recognised: String(null !== xx.name),
          closeReason: Hx.closeReason,
          sinceJoined: (0, ax.e)(Hx.sinceJoinedMs),
          game: Hx.game,
          ...(0, ax.j)(),
          wasmBuild: Ex.wasm,
          clientVersion: Ex.client
        },
        Bx = null === xx.name && !(0, ax.f)(xx.code);
      return UE({
        kind: "disconnect",
        code: rx,
        site: Wx,
        fatal: !1,
        message: "Left room",
        details: vx,
        toTransport: Bx
      })
    }

    function QH(xx, Ex) {
      const Hx = {
        ...(0, Yx.p)(xx),
        wasmBuild: Ex.wasm,
        clientVersion: Ex.client
      };
      return UE({
        kind: "disconnect",
        code: `reconnect-${(0,Yx.n)(xx)}`,
        site: Ox,
        fatal: !1,
        message: "Reconnect failed",
        details: Hx
      })
    }

    function nH(xx) {
      return xx.error instanceof qx.g ? `MODEL-${xx.error.status}` : xx.error instanceof gx.o ? "MODEL-ring" : "MODEL-network"
    }

    function wH(xx, Ex) {
      const Hx = nH(xx),
        Kx = `model file ${xx.file} ${xx.startup?"(startup) ":""}could not load`,
        rx = {
          file: String(xx.file),
          url: xx.url,
          wasmBuild: Ex.wasm,
          clientVersion: Ex.client
        };
      return UE({
        kind: xx.startup ? "model" : "modelLate",
        code: Hx,
        site: ix,
        fatal: xx.startup,
        message: Kx,
        details: rx,
        error: xx.error
      })
    }

    function DH(xx, Ex) {
      const Hx = {
        wasmBuild: Ex.wasm,
        clientVersion: Ex.client
      };
      return UE({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: zx,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Hx,
        error: xx
      })
    }

    function FH(xx, Ex, Hx) {
      const Kx = {
        delayMs: String(Ex),
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      xx instanceof qx.g && (Kx.status = String(xx.status));
      return UE({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: zx,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Kx,
        error: xx
      })
    }

    function XH(xx, Ex) {
      const Hx = {
        wasmBuild: Ex.wasm,
        clientVersion: Ex.client
      };
      return UE({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Ax.z,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Hx,
        error: xx
      })
    }

    function qH(xx, Ex) {
      const Hx = {
        wasmBuild: Ex.wasm,
        clientVersion: Ex.client
      };
      return UE({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: HE,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Hx,
        error: xx
      })
    }

    function gH(xx, Ex, Hx, Kx) {
      const rx = {
        wasmBuild: Kx.wasm,
        clientVersion: Kx.client
      };
      return UE({
        kind: "texturePackKeptOut",
        code: (0, px.f)("wasm", xx, Ex),
        site: KE,
        fatal: !1,
        message: Ex.detail,
        details: rx,
        error: Hx
      })
    }

    function VH(xx, Ex) {
      const {
        frames: Hx,
        acks: Kx,
        mask: rx,
        outcome: vx
      } = xx, Bx = {
        frames: String(Hx),
        acks: String(Kx),
        mask: String(rx),
        outcome: null !== vx && void 0 !== vx ? vx : "resynced",
        wasmBuild: Ex.wasm,
        clientVersion: Ex.client
      };
      return UE({
        kind: "recovered",
        code: "rejoined" === vx ? "CORE-eventOverflowRejoin" : "failed" === vx ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: xE,
        fatal: !1,
        message: `the event buffer refused records in ${Hx} frames`,
        details: Bx
      })
    }

    function IH(xx, Ex, Hx) {
      return UE({
        kind: "recovered",
        code: "CORE-workerLost",
        site: xx,
        fatal: !1,
        message: `a ${xx} worker was lost`,
        details: {
          reason: Ex,
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        }
      })
    }

    function lH(xx, Ex, Hx, Kx) {
      const rx = {
          reason: xx,
          pageBuild: Kx.build,
          pageAgeMin: String(Math.floor(Kx.ageMs / 6e4)),
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        },
        vx = Ex ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return UE({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Ax.z,
        fatal: !1,
        message: vx,
        details: rx
      })
    }

    function yH(xx, Ex, Hx) {
      const Kx = {
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return UE({
        kind: "recovered",
        code: xx,
        site: Ax.o,
        fatal: !1,
        message: Ex,
        details: Kx
      })
    }

    function UH(xx, Ex) {
      const Hx = {
        lastReason: xx,
        wasmBuild: Ex.wasm,
        clientVersion: Ex.client
      };
      return UE({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Ax.z,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Hx
      })
    }

    function kH(xx, Ex, Hx) {
      return UE({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Ax.m,
        fatal: !1,
        message: `${(0,Fx.u)(xx)}: the session shed load`,
        details: {
          cause: xx,
          ...Ex,
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        }
      })
    }

    function MH(xx, Ex, Hx, Kx) {
      var rx, vx;
      return {
        game: xx,
        cause: Ex,
        census: null === Hx ? "none" : JSON.stringify(Hx),
        gpu: null !== (rx = null === (vx = (0, ux.t)()) || void 0 === vx ? void 0 : vx.renderer) && void 0 !== rx ? rx : "",
        browser: (0, Zx.y)(),
        wasmBuild: Kx.wasm,
        clientVersion: Kx.client
      }
    }

    function JH(xx, Ex, Hx, Kx) {
      const rx = (0, Zx.z)(),
        vx = {
          ...MH(xx, Ex, Hx, Kx),
          renderWarned: String(rx)
        },
        Bx = `first view drew no whole terrain in ${Vx.g/1e3} s, ${Ex}${rx?", render warned":""}`;
      return UE({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: rE,
        fatal: !1,
        message: Bx,
        details: vx
      })
    }

    function eH(xx, Ex, Hx, Kx, rx) {
      const vx = {
          ...MH(xx, Hx.cause, Kx, rx),
          waitedMs: String(Math.round(Ex.waitedMs)),
          visibleMs: String(Math.round(Ex.visibleMs)),
          drawnMs: String(Math.round(Ex.drawnMs)),
          frames: String(Ex.frames),
          renderPending: String(Hx.renderPending),
          viewWait: null === Hx.wait ? "none" : Hx.wait.slice(0, 6).join(",")
        },
        Bx = (0, bx.g)(Ex, Hx);
      return UE({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: rE,
        fatal: !1,
        message: Bx,
        details: vx
      })
    }

    function mH(xx, Ex, Hx, Kx) {
      var rx, vx;
      const Bx = {
          game: xx,
          step: Ex.step,
          end: Ex.end,
          matchmaking: String(Hx.matchmaking),
          pack: String(Hx.pack),
          videoAd: Hx.videoAd,
          stepVisibleMs: String(Math.round(Ex.stepVisibleMs)),
          visibleMs: String(Math.round(Ex.visibleMs)),
          stepWaitedMs: String(Math.round(Ex.stepWaitedMs)),
          waitedMs: String(Math.round(Ex.waitedMs)),
          hides: String(Ex.hides),
          seenMs: String(Math.round(Ex.seenMs)),
          rafs: String(Ex.rafs),
          timers: String(Ex.timers),
          timerGapMs: String(Math.round(Ex.timerGapMs)),
          gpu: null !== (rx = null === (vx = (0, ux.t)()) || void 0 === vx ? void 0 : vx.renderer) && void 0 !== rx ? rx : "",
          browser: (0, Zx.y)(),
          wasmBuild: Kx.wasm,
          clientVersion: Kx.client
        },
        ox = (0, Qx.f)(Ex, Hx);
      return UE({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: rE,
        fatal: !1,
        message: ox,
        details: Bx
      })
    }

    function LH(xx, Ex, Hx, Kx, rx) {
      const vx = (0, Sx.e)(),
        Bx = (0, Sx.d)(xx, Ex, Hx, Kx, vx),
        ox = {
          gpuModel: vx,
          wasmBuild: rx.wasm,
          clientVersion: rx.client
        };
      return UE({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: vE,
        fatal: !1,
        message: Bx,
        details: ox
      })
    }

    function OH(xx, Ex, Hx) {
      return UE({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: xx,
        fatal: !1,
        message: `a ${xx} worker did not start`,
        details: {
          waitedMs: String(Math.round(Ex)),
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        }
      })
    }

    function WH(xx, Ex, Hx) {
      return UE({
        kind: "recovered",
        code: "CORE-replayFault",
        site: xx,
        fatal: !1,
        message: `the replay's ${xx} failed`,
        details: {
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        },
        error: Ex
      })
    }

    function iH(xx, Ex) {
      const Hx = {
          wasmBuild: Ex.wasm,
          clientVersion: Ex.client
        },
        Kx = xx instanceof Error ? xx.message : String(xx);
      return UE({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: oE,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Hx,
        instance: Kx,
        error: xx
      })
    }
    const zH = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function NH(xx) {
      if (0 === xx) return "none";
      const Ex = [60, 600, 3600].find((Ex => xx < Ex));
      return void 0 === Ex ? "ge3600" : `lt${Ex}`
    }

    function CH(xx, Ex) {
      return null === xx ? "unbound" : (0, dx.d)(Ex - xx)
    }

    function sH(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (xx & Px.V.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (xx & Px.V.LINKS_RUNNING) ? "links running" : "", `frames ${(0,jx.d)(NH(xx&Px.V.FRAMES))}`, `up ${(0,jx.d)(CH(Ex,Hx))}`].filter(Boolean).join(", ")
    }

    function xK(xx, Ex, Hx) {
      const Kx = "lost" === Ex && void 0 !== Hx ? ` (${Hx})` : "";
      return `the ${xx} ${zH[Ex]}${Kx}`
    }
    const EK = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function HK(xx, Ex, Hx, Kx) {
      var rx;
      let {
        restoreLost: vx = !1,
        adapterRemembered: Bx = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, ox = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const fx = null === Hx || void 0 === Hx ? void 0 : Hx.message,
        cx = "pipeline_failed" === Ex ? Ex : Hx instanceof tx.e ? "timeout" : (0, dx.m)("frames_refused" === Ex, "string" === typeof fx ? fx : ""),
        Tx = null === Kx.boundAtMs ? "unbound" : `up${(0,dx.c)(ox-Kx.boundAtMs)}`,
        px = null === Kx.adapter ? "no adapter" : (0, dx.i)(Kx.adapter),
        hx = `${!0===Kx.indirectHangs?" ih":""}${!0===Kx.restoresSkipped?" nr":""}${vx?" rl":""}${Bx?" ar":""}`,
        Px = `${cx} ${(0,tx.f)()?"hidden":"visible"} ${Tx}${hx} ${px}`;
      if ("webgpu" !== xx || "lost" !== Ex && "frames_refused" !== Ex) return {
        detail: Px,
        count: void 0
      };
      return {
        detail: Px,
        count: {
          errorKind: "render_lost",
          error: new Error(Px),
          code: (0, dx.t)(cx, null !== (rx = Kx.boundAtMs) && void 0 !== rx ? rx : ox, ox).code,
          fields: {
            renderBackend: Jx.d.webgpu
          }
        }
      }
    }

    function KK(xx, Ex, Hx) {
      const {
        count: Kx
      } = HK("webgpu", xx, Ex, Hx);
      void 0 !== Kx && JE(Kx)
    }
    const rK = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function vK(xx) {
      var Ex;
      return null !== (Ex = xx instanceof Error ? xx.reason : void 0) && void 0 !== Ex ? Ex : ""
    }

    function BK(xx, Ex, Kx) {
      var rx, vx, Bx, ox, fx;
      let {
        from: Tx,
        cause: px = "lost",
        restoreLost: hx = !1,
        adapterRemembered: Px = !1,
        error: Yx,
        context: Sx = EK,
        session: ux = rK
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, ax = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Rx,
        count: tx
      } = HK(xx, px, Yx, Sx, {
        restoreLost: hx,
        adapterRemembered: Px
      }, ax), Ax = {
        reloadFrom: null !== Tx && void 0 !== Tx ? Tx : "",
        losses: String(Ex),
        cause: px,
        detail: Rx,
        vendor: null !== (rx = null === (vx = Sx.adapter) || void 0 === vx ? void 0 : vx.vendor) && void 0 !== rx ? rx : "",
        architecture: null !== (Bx = null === (ox = Sx.adapter) || void 0 === ox ? void 0 : ox.architecture) && void 0 !== Bx ? Bx : "",
        indirectHangs: String(Sx.indirectHangs),
        restoresSkipped: String(Sx.restoresSkipped),
        restoreLost: String(hx),
        adapterRemembered: String(Px),
        lossReason: vK(Yx),
        samples: String(ux.samples),
        sunShadows: String(ux.sunShadows),
        renderDistance: String(ux.renderDistance),
        gpuFamily: null !== (fx = (0, cx.e)()) && void 0 !== fx ? fx : "",
        browser: (0, Zx.y)(),
        siteUsed: Gx.siteUsed,
        wasmBuild: Kx.wasm,
        clientVersion: Kx.client
      }, bx = "webgpu" !== xx && void 0 !== Tx ? function(xx, Ex, Hx, Kx) {
        return `: ${xx}, ${Ex?"restore lost":"not restored"}, up ${(0,jx.d)(CH(Hx,Kx))}`
      }(Tx, hx, Sx.boundAtMs, ax) : "", Qx = `${xK(xx,px)}${bx}`, nx = UE({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Cx,
        fatal: !1,
        message: Qx,
        details: Ax,
        error: Yx,
        countAs: tx
      });
      return LE("ga", (async () => {
        const {
          logError: Ex
        } = await Promise.resolve().then((() => Hx(5417))), Kx = `${dx.b["webgpu"===xx?"WebGPU":"WebGL2"]}\n Error: ${Rx}`;
        Ex("warning", Kx), Ex("error", Kx)
      })), nx
    }

    function oK(xx, Ex) {
      var Hx, Kx;
      const rx = null === xx.name ? "TEXTURE-sources" : null === xx.url ? "TEXTURE-nourl" : xx.error instanceof Ix.d ? `TEXTURE-${xx.error.status}` : "TEXTURE-network",
        vx = null === xx.name ? "terrain textures could not load" : `terrain texture ${xx.name} could not load`,
        Bx = {
          texture: null !== (Hx = xx.name) && void 0 !== Hx ? Hx : "",
          url: null !== (Kx = xx.url) && void 0 !== Kx ? Kx : "",
          wasmBuild: Ex.wasm,
          clientVersion: Ex.client
        };
      return UE({
        kind: "terrainTexture",
        code: rx,
        site: Ax.y,
        fatal: !1,
        message: vx,
        details: Bx,
        error: xx.error
      })
    }
    const fK = {
      previewAnimations: {
        site: sx,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: EE,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function cK(xx, Ex, Hx, Kx) {
      const {
        site: rx,
        prefix: vx,
        name: Bx
      } = fK[xx], {
        stage: ox,
        error: fx
      } = Hx;
      return UE({
        kind: xx,
        code: "decode" === ox ? null === fx ? `${vx}-decode` : `${vx}-trap` : fx instanceof qx.g ? `${vx}-${fx.status}` : `${vx}-network`,
        site: rx,
        fatal: !1,
        message: "decode" === ox ? `${Bx} did not decode` : `${Bx} could not load`,
        details: {
          url: Ex,
          wasmBuild: Kx.wasm,
          clientVersion: Kx.client
        },
        error: fx
      })
    }
    const TK = "staleBuild";

    function pK(xx, Ex, Hx) {
      const Kx = {
          failedSite: xx.site,
          url: xx.url,
          from: xx.from,
          sameBuild: String(xx.from === Ex),
          reloadMs: String(Math.max(0, Date.now() - xx.at)),
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        },
        rx = `reloaded into a newer build after ${xx.site} failed to load: ${xx.error}`;
      return UE({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: TK,
        fatal: !1,
        message: rx,
        details: Kx
      })
    }
  },
  40131: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      e: () => vx,
      f: () => Bx
    });
    var Kx = Hx(39739);
    const rx = {
      horizontal: 2,
      vertical: 2
    };

    function vx(xx) {
      return xx()
    }

    function Bx(xx, Ex) {
      return null === Ex ? xx : {
        horizontal: Math.min(xx.horizontal, Ex.horizontal),
        vertical: Math.min(xx.vertical, Ex.vertical)
      }
    }
    class ox {
      constructor(xx, Ex, Hx, Kx) {
        let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = xx, this.signals = Ex, this.clock = Hx, this.onCeiling = Kx, this.log = vx, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = xx => this.pacing() || this.held ? new Promise(((Ex, Hx) => {
          this.queue.push((() => {
            let Kx;
            try {
              Kx = xx()
            } catch (rx) {
              Kx = Promise.reject(rx)
            }
            return Kx.then(Ex, Hx)
          })), this.pump()
        })) : xx(), this.ceiling = xx ? {
          ...rx
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const xx = this.reachableTarget();
        this.setCeiling(null !== xx && fx(rx, xx) ? null : {
          ...rx
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (xx ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(xx) {
        this.target = {
          ...xx
        }
      }
      distanceCeiling() {
        return null === this.ceiling ? null : {
          ...this.ceiling
        }
      }
      pacing() {
        return null !== this.joinedAt && this.viewed && !this.loadsReleased
      }
      get waiting() {
        return this.queue.length
      }
      sessionStopped() {
        this.queue.length > 0 && this.log(`${this.queue.length} waiting loads dropped: the session stopped`), this.queue.length = 0, this.held = !1, this.generation++, this.running = 0, this.draining = !1, this.pressureSince = null, this.cancelPump(), null !== this.joinedAt && this.endPacing()
      }
      sessionPace() {
        const {
          generation: xx
        } = this;
        return Ex => xx !== this.generation ? new Promise((() => {})) : this.pace(Ex)
      }
      check() {
        if (null === this.joinedAt) return;
        const xx = this.clock.now(),
          Ex = xx - this.joinedAt,
          Hx = Ex >= 36e4,
          Kx = Hx ? !this.gcHigh() : this.calm();
        Ex >= 3e4 && this.signals.markBaseline(), xx - this.lastLogAt >= 3e4 && (this.lastLogAt = xx, this.logState(Ex)), !this.loadsReleased && Ex >= 18e4 && Kx && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Ex/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: rx
        } = this, vx = this.reachableTarget(), Bx = this.signals.sheds() > this.shedsAtJoin;
        if (Bx && null !== rx && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Ex/1e3)} s after the join`)), null !== rx && null !== vx && !Bx && Kx && Ex >= 9e4 && xx - this.lastStepAt >= 3e4) {
          var ox;
          const Kx = function(xx, Ex) {
            return xx.horizontal < Ex.horizontal ? {
              horizontal: xx.horizontal + 1,
              vertical: xx.vertical
            } : xx.vertical < Ex.vertical ? {
              horizontal: xx.horizontal,
              vertical: xx.vertical + 1
            } : null
          }(rx, vx);
          null === Kx ? (this.lastStepAt = xx, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Ex/1e3)} s after the join`)) : (Hx || (null !== (ox = this.signals.headroomBytes()) && void 0 !== ox ? ox : 1) > 0) && (this.lastStepAt = xx, this.rings++, this.setCeiling(fx(Kx, vx) ? null : Kx), this.log(`ring ${this.rings} up: render distance [${Kx.horizontal}, ${Kx.vertical}] of [${vx.horizontal}, ${vx.vertical}], ${Math.round(Ex/1e3)} s after the join${Hx?" (backstop)":""}`))
        }
        var cx;
        if (this.loadsReleased && (null === this.ceiling || Bx)) return this.log(`done ${Math.round(Ex/1e3)} s after the join: rings ${this.rings}`), null === (cx = this.stopCheck) || void 0 === cx || cx.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var xx;
        null === (xx = this.stopCheck) || void 0 === xx || xx.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(xx) {
        const Ex = this.signals.gc(),
          Hx = this.signals.headroomBytes(),
          rx = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(xx/1e3)} s: rings ${this.rings}, ceiling ${rx}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Ex?"-":Ex.full30s}${!0===(null===Ex||void 0===Ex?void 0:Ex.high)?" high":""}, headroom ` + (null === Hx ? "-" : `${Math.round(Hx/Kx.e)} MiB`))
      }
      snapshot() {
        var xx, Ex;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (xx = null === (Ex = this.ceiling) || void 0 === Ex ? void 0 : Ex.horizontal) && void 0 !== xx ? xx : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const xx = this.signals.gc();
        return null === xx || xx.full30s <= 1 && !xx.high
      }
      gcHigh() {
        var xx;
        return !0 === (null === (xx = this.signals.gc()) || void 0 === xx ? void 0 : xx.high)
      }
      setCeiling(xx) {
        this.ceiling = xx, this.onCeiling(null === xx ? null : {
          ...xx
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var xx, Ex, Hx;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (xx = this.stopCheck) || void 0 === xx || xx.call(this), this.stopCheck = null, null !== this.ceiling && (Ex = this.ceiling, Hx = rx, Ex.horizontal === Hx.horizontal && Ex.vertical === Hx.vertical) || this.setCeiling({
          ...rx
        })
      }
      drainBacklog() {
        this.held = !1, this.draining = this.queue.length > 0, this.pump()
      }
      reachableTarget() {
        return null === this.target ? null : this.signals.reachable(this.target)
      }
      pump() {
        if (this.cancelPump(), this.held) return;
        const xx = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!xx || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const xx = this.clock.now();
            if (this.pressureSince ??= xx, xx - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const xx = this.queue.shift();
          if (void 0 === xx) return;
          this.start(xx)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var xx;
        null === (xx = this.stopPump) || void 0 === xx || xx.call(this), this.stopPump = null
      }
      start(xx) {
        this.running++;
        const {
          generation: Ex
        } = this;
        let Hx = !1,
          Kx = null;
        const rx = () => {
          var xx;
          Hx || (Hx = !0, null === (xx = Kx) || void 0 === xx || xx(), Ex === this.generation && (this.running--, this.pump()))
        };
        Kx = this.clock.after(1e4, rx), xx().finally(rx)
      }
    }

    function fx(xx, Ex) {
      return Ex.horizontal <= xx.horizontal && Ex.vertical <= xx.vertical
    }
  },
  40079: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      g: () => rx,
      h: () => Bx,
      l: () => fx
    });
    var Kx = Hx(7158);
    const rx = 3e4,
      vx = 900;

    function Bx(xx, Ex) {
      const Hx = null === xx ? 0 : Ex - xx;
      return Hx <= vx ? Hx : 0
    }
    class ox {
      constructor(xx) {
        this.Dp = xx, this.waitedMs = 0, this.lastMs = null
      }
      frame(xx, Ex) {
        return !!Ex || (this.waitedMs += Bx(this.lastMs, xx), this.lastMs = xx, !(this.waitedMs < rx) && (this.Dp(), !0))
      }
    }

    function fx(xx, Ex) {
      return 0 === (xx & Kx.X.ChunkRequested) ? "no_chunk_request" : 0 === (xx & Kx.X.ChunkStored) ? "chunk_not_stored" : 0 === (xx & Kx.X.MeshLanded) ? "not_meshed" : null === Ex ? "no_frame_drawn" : 0 === Ex.terrainParts ? "no_terrain_parts" : Ex.terrainCompiling > 0 ? "terrain_compiling" : Ex.terrainOpaque + Ex.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  40070: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx,
      d: () => Bx,
      f: () => px,
      g: () => Tx,
      h: () => cx
    });
    var Kx = Hx(864),
      rx = Hx(40079);
    const vx = ["view", "startup", "skipped"];

    function Bx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
      return 0 === xx.clientWidth || 0 === xx.clientHeight || 0 === Ex.width || 0 === Ex.height
    }

    function ox(xx) {
      if (null === xx) return "none";
      const [Ex, Hx, Kx, rx] = xx, vx = [
        ["link", Ex],
        ["terrain", Hx],
        ["held", Kx],
        ["other", rx]
      ];
      let Bx = "none",
        ox = 0;
      for (const [fx, cx] of vx) cx > ox && (Bx = fx, ox = cx);
      return Bx
    }
    class fx {
      constructor(xx) {
        this.gap = xx, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(xx, Ex) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = xx, Ex || this.pageShown(xx))
      }
      pageShown(xx) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = xx, this.gap.restart(xx))
      }
      animationFrame(xx, Ex, Hx) {
        !this.open || null === this.visibleFromMs || xx <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Ex ? this.gap.paced() : "skipped" === Ex ? this.undrawn.skipped++ : "none" === Ex && this.undrawn[Hx ? "startup" : "view"]++)
      }
      frame(xx) {
        this.open && (this.drawnMs += (0, rx.h)(this.lastFrameMs, xx), this.lastFrameMs = xx, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(xx, Ex) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const Hx = null === this.visibleFromMs ? null : this.gap.words(!1, Ex);
        return this.gap.stop(), {
          end: xx,
          waitedMs: Math.max(Ex - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Ex - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Hx
        }
      }
    }

    function cx(xx) {
      return xx < 5e3 ? "brief" : xx < 15e3 ? "short" : xx < 6e4 ? "long" : "very_long"
    }

    function Tx(xx, Ex) {
      var Hx, Kx;
      const rx = [...null === xx.page ? [] : xx.page.split(" "), ...vx.filter((Ex => xx.undrawn[Ex] > 0)).map((xx => `undrawn:${xx}`)), ...Ex.canvasEmpty ? ["canvas:empty"] : []];
      return px([
        ["", `first view unshown, ${Ex.cause}, ended ${xx.end}`],
        [", ", 0 === xx.visibleMs ? "visible none" : `visible ${cx(xx.visibleMs)}`],
        [", ", 0 === xx.frames ? "no frames" : `drew ${cx(xx.drawnMs)}`], ...rx.map(((xx, Ex) => [0 === Ex ? ", " : " ", xx])), [", ", `waited ${cx(xx.waitedMs)}`],
        [", ", Ex.bound ? "bound" : "unbound"], ...Ex.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", Ex.startupLoaded ? "startup in" : "startup out"],
        [", ", Ex.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${ox(Ex.wait)}${(null!==(Hx=null===(Kx=Ex.wait)||void 0===Kx?void 0:Kx[4])&&void 0!==Hx?Hx:0)>0?" gapped":""}`]
      ])
    }

    function px(xx) {
      let Ex = "";
      for (const [Hx, rx] of xx) {
        const xx = Ex + Hx + rx;
        if (xx.length > Kx.X) break;
        Ex = xx
      }
      return Ex
    }
  },
  40091: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      g: () => Sx,
      i: () => jx,
      j: () => Yx,
      l: () => hx,
      m: () => Px,
      p: () => Tx,
      r: () => px,
      v: () => Zx
    });
    class Kx extends Error {
      constructor(xx) {
        super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
          cause: xx
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
      }
    }
    let rx = null,
      vx = null,
      Bx = null;
    const ox = [];
    let fx = null;

    function cx(xx, Ex) {
      try {
        xx(Ex)
      } catch (Hx) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Hx)
      }
    }

    function Tx() {
      return fx
    }

    function px(xx) {
      null === fx ? ox.push(xx) : cx(xx, fx)
    }

    function hx(xx) {
      return rx ??= Promise.all([Hx.e(97), Hx.e(132), Hx.e(196), Hx.e(104), Hx.e(238), Hx.e(260), Hx.e(130), Hx.e(279), Hx.e(313), Hx.e(125), Hx.e(314), Hx.e(118), Hx.e(258), Hx.e(107), Hx.e(56), Hx.e(122), Hx.e(204), Hx.e(296), Hx.e(153), Hx.e(315), Hx.e(79)]).then((() => Hx(44380))).then((Ex => {
        Ex.loadAudio(xx), fx = Ex;
        for (const xx of ox.splice(0)) cx(xx, Ex);
        return Ex
      })).catch((xx => {
        throw rx = null, xx
      })), rx
    }
    async function Px(xx, Ex) {
      try {
        const Hx = await hx(xx);
        await Hx.loadClientGame(Ex)
      } catch (Hx) {
        throw new Kx(Hx)
      }
    }

    function Zx(xx, Ex) {
      vx = {
        running: xx,
        shell: Ex
      }
    }

    function jx() {
      return Bx
    }
    async function Yx(xx) {
      const Ex = vx;
      if ((null === Ex || void 0 === Ex ? void 0 : Ex.running) !== xx) throw new Error("the core's session has ended");
      const Hx = await hx(Ex.shell.audio).catch((xx => {
        throw new Kx(xx)
      }));
      if (null !== Bx) return Bx;
      if (vx !== Ex || xx.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Bx = Hx.startGameHost(xx, Ex.shell), null === Bx) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Bx
    }

    function Sx() {
      null !== Bx && (null !== fx ? fx.endGameHost(Bx) : Bx.closeGame()), Bx = null, vx = null
    }
  },
  39953: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    const Kx = {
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
  39968: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx,
      f: () => Bx,
      j: () => rx,
      k: () => vx
    });
    const Kx = 1e4;

    function rx(xx) {
      return xx instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(xx.message)
    }

    function vx(xx) {
      return xx instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(xx.message)
    }
    class Bx {
      constructor(xx) {
        var Ex, Hx;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = xx => {
          var Ex;
          xx.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Ex = this.wake) || void 0 === Ex || Ex.call(this)
        }, this.onRestored = () => {
          var xx;
          this.restoredSeen = !0, null === (xx = this.wake) || void 0 === xx || xx.call(this)
        };
        const Kx = xx;
        this.target = "function" === typeof(null === Kx || void 0 === Kx ? void 0 : Kx.addEventListener) && "function" === typeof Kx.removeEventListener ? Kx : null, null === (Ex = this.target) || void 0 === Ex || Ex.addEventListener("webglcontextlost", this.onLost), null === (Hx = this.target) || void 0 === Hx || Hx.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const xx = Date.now();
        return new Promise((Ex => {
          let Hx = null;
          const rx = xx => {
              this.wake = null, null !== Hx && clearTimeout(Hx), Ex(xx)
            },
            vx = () => {
              if (this.restoredSeen) return void rx("restored");
              null !== Hx && clearTimeout(Hx);
              const Ex = Date.now() - xx,
                Bx = this.lossSeen ? Kx : 1e3;
              Ex >= Bx ? rx(this.lossSeen ? "not_restored" : "no_loss_event") : Hx = setTimeout(vx, Bx - Ex)
            };
          this.wake = vx, vx()
        }))
      }
      stop() {
        var xx, Ex;
        this.wake = null, null === (xx = this.target) || void 0 === xx || xx.removeEventListener("webglcontextlost", this.onLost), null === (Ex = this.target) || void 0 === Ex || Ex.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  39979: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      h: () => fx,
      j: () => cx,
      n: () => Px,
      o: () => hx,
      s: () => px,
      w: () => jx,
      x: () => Zx
    });
    var Kx = Hx(917),
      rx = Hx(113);
    const vx = 1,
      Bx = 2,
      ox = 3,
      fx = 4,
      cx = 8,
      Tx = 16,
      px = 32,
      hx = 64,
      Px = 128;

    function Zx(xx, Ex) {
      return 0 === Ex ? xx : (null !== xx && void 0 !== xx ? xx : 0) | Ex
    }

    function jx(xx) {
      var Ex;
      const Hx = (0, rx.pageOperatingSystem)();
      return null !== (Ex = function(xx, Ex, Hx, Kx) {
        if ("android" === Ex && !Hx) return "flush" === Kx ? "webgl" === xx ? vx : void 0 : "pause_compiles" !== Kx || "webgl" !== xx && "webgpu" !== xx ? void 0 : Bx
      }(xx, Hx, (0, rx.isMobileApp)(), Kx.d.android_held_frames_v1)) && void 0 !== Ex ? Ex : function(xx, Ex, Hx) {
        return "windows" !== Ex || "webgl" !== xx && "webgpu" !== xx || "capped" !== Hx ? void 0 : ox
      }(xx, Hx, Kx.d.cpu_warm_links_v1)
    }
  },
  40094: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => ox,
      e: () => cx,
      g: () => vx,
      j: () => Bx,
      l: () => rx,
      o: () => Px,
      r: () => Tx,
      v: () => fx,
      w: () => hx,
      x: () => px
    });
    var Kx = Hx(2283);
    const rx = new Uint8Array([12]),
      vx = 2e3,
      Bx = 257;

    function ox(xx) {
      const Ex = new Uint8Array(4);
      return new DataView(Ex.buffer).setUint32(0, xx, !0), Ex
    }
    class fx extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class cx extends Error {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(xx), this.stage = Ex, this.code = Hx, this.serverText = Kx, this.socketOpened = rx, this.name = "JoinError"
      }
    }
    class Tx extends Error {
      constructor(xx) {
        super(xx), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class px extends Error {
      constructor(xx) {
        super((0, Kx.f)(xx), {
          cause: xx
        }), this.name = "TrafficCheckError"
      }
    }
    class hx extends Error {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(xx, {
          cause: Hx
        }), this.networkLost = Ex, this.httpStatus = Kx, this.name = "SeatRequestError"
      }
    }
    class Px extends Error {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(xx), this.code = Ex, this.serverText = Hx, this.name = "MatchmakeError"
      }
    }
  },
  40097: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Yx,
      l: () => Sx,
      h: () => jx
    });
    var Kx = Hx(4548),
      rx = Hx(3204),
      vx = Hx(11689),
      Bx = Hx(8868),
      ox = Hx(40104);
    const fx = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      cx = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Tx(xx, Ex) {
      if (xx instanceof Bx.d) return {
        at: fx[Ex],
        code: 0
      };
      const Hx = (0, vx.j)(xx),
        Kx = "number" === typeof Hx ? Hx : 0;
      return null !== (0, ox.d)(Kx).name ? {
        at: "refused",
        code: Kx
      } : {
        at: cx[Ex],
        code: Kx
      }
    }
    var px = Hx(40094),
      hx = Hx(40112);
    const Px = "seat reservation expired.",
      Zx = "early_leave";

    function jx(xx) {
      if (xx instanceof Bx.d) return "expected";
      if (xx instanceof px.w) return xx.networkLost ? "expected" : "unrecognised";
      if (xx instanceof px.e) {
        if ("closed" === xx.stage && (0 === xx.code || (0, rx.f)(xx.code))) return "expected";
        if ("roomError" === xx.stage && (xx.serverText === Px || xx.serverText === Zx)) return "expected"
      }
      return xx instanceof px.e || xx instanceof px.o ? null === (0, ox.d)(xx.code).name ? "unrecognised" : "known" : (0, Kx.h)(xx) ? "expected" : xx instanceof px.x || xx instanceof hx.b ? "known" : "unrecognised"
    }

    function Yx(xx) {
      return xx instanceof Bx.d ? "timedOut" : "expected" !== jx(xx) || (0, Kx.h)(xx) || xx instanceof px.e && 1001 === xx.code ? void 0 : "failed"
    }

    function Sx(xx) {
      return xx instanceof px.e && "attach" !== xx.stage ? Tx(xx, "closed" !== xx.stage || xx.socketOpened ? "socket" : "socket_unopened") : xx instanceof px.w ? {
        at: "seat_lost",
        code: xx.httpStatus
      } : xx instanceof px.o || xx instanceof Bx.d ? Tx(xx, xx instanceof Bx.d ? xx.leg : "seat") : void 0
    }
  },
  40120: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      e: () => hx,
      f: () => px
    });
    var Kx = Hx(42);
    const rx = "wasmJoinWarm",
      vx = 8,
      Bx = 64;

    function ox(xx) {
      return "number" === typeof xx && Number.isInteger(xx) && xx >= 0 && xx <= 4294967295
    }

    function fx(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const {
        game: Ex,
        codes: Hx
      } = xx;
      return "string" === typeof Ex && "" !== Ex && Array.isArray(Hx) && Hx.every(ox)
    }

    function cx(xx) {
      const Ex = xx.getItem(rx);
      return Array.isArray(Ex) ? Ex.filter(fx).slice(0, vx) : []
    }

    function Tx(xx) {
      var Ex;
      const Hx = cx(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.j),
        rx = null === xx ? Hx[0] : Hx.find((Ex => Ex.game === xx));
      return Uint32Array.from(null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.codes.slice(0, Bx)) && void 0 !== Ex ? Ex : [])
    }

    function px() {
      var xx, Ex;
      return null !== (xx = null === (Ex = cx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kx.j)[0]) || void 0 === Ex ? void 0 : Ex.game) && void 0 !== xx ? xx : null
    }

    function hx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.j;
      const fx = Array.from(Ex).filter(ox).slice(0, Bx);
      if ("" === xx || 0 === fx.length) return;
      const Tx = cx(Hx).filter((Ex => Ex.game !== xx));
      Hx.setItem(rx, [{
        game: xx,
        codes: fx
      }, ...Tx].slice(0, vx))
    }
  },
  40128: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx,
      h: () => Tx,
      k: () => Zx,
      o: () => hx
    });
    var Kx = Hx(3148),
      rx = Hx(7155),
      vx = Hx(40131),
      Bx = Hx(40137),
      ox = Hx(40142),
      fx = Hx(39744);
    const cx = 395,
      Tx = 2147483648,
      px = new Uint8Array(0);
    class hx extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Px extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Zx {
      constructor(xx, Ex, Hx) {
        var Kx, rx, ox, fx, cx;
        let Tx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = xx, this.onFailure = Hx, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Ap = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.build = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1;
        const px = null !== (Kx = Tx.pace) && void 0 !== Kx ? Kx : vx.e,
          hx = null !== (rx = Tx.fetchFile) && void 0 !== rx ? rx : xx => (0, Bx.k)(xx);
        this.fetchFile = xx => px((() => hx(xx))), this.build = (xx, Hx) => px((() => Ex(xx, Hx))), this.onWritten = null !== (ox = Tx.onWritten) && void 0 !== ox ? ox : null, this.onTaken = null !== (fx = Tx.onTaken) && void 0 !== fx ? fx : null, this.onPackFileFailed = null !== (cx = Tx.onPackFileFailed) && void 0 !== cx ? cx : null, this.startupLeft = new Set(xx.startup);
        for (const vx of xx.startup) this.request(vx)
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
      drawnUrl(xx) {
        return this.drawn.get(xx)
      }
      request(xx) {
        const Ex = this.pending.get(xx);
        if (!0 === (null === Ex || void 0 === Ex ? void 0 : Ex.ask)) return;
        const Hx = this.Up(xx, !0);
        Hx.recheck = void 0 !== Ex;
        const Kx = this.drawn.get(xx);
        if (void 0 !== Kx) return Hx.held = !0, Hx.recheck = !0, void this.fetch(xx, Hx, Kx);
        this.fetchWanted(xx, Hx)
      }
      async refresh() {
        const xx = ++this.refreshes,
          Ex = new Set;
        for (const vx of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const xx of vx) 0 === (xx & Bx.h) && Ex.add(xx);
        const Hx = [...Ex];
        let Kx;
        try {
          Kx = await Promise.all(Hx.map((xx => this.wanted(xx))))
        } catch {
          return null
        }
        if (xx !== this.refreshes) return null;
        const rx = {
          resent: 0,
          refetched: 0,
          delivered: Hx.filter((xx => this.drawn.has(xx))).length
        };
        return Hx.forEach(((xx, Ex) => {
          const {
            url: Hx,
            inPlaceOf: vx
          } = Kx[Ex], Bx = this.pending.get(xx);
          if (void 0 !== Bx) {
            if (Bx.held || void 0 === Bx.url) return void(Bx.recheck = !0);
            if (Bx.url === Hx) return;
            rx.refetched++;
            const Ex = this.Up(xx, Bx.ask);
            return Ex.recheck = Bx.recheck, void this.fetch(xx, Ex, Hx, vx)
          }
          const ox = this.written.get(xx);
          void 0 === ox ? this.drawn.get(xx) !== (null !== Hx && void 0 !== Hx ? Hx : void 0) && (rx.resent++, this.fetch(xx, this.Up(xx, !1), Hx, vx)) : ox.url !== (null !== Hx && void 0 !== Hx ? Hx : "") && (ox.attempt.recheck = !0)
        })), rx
      }
      taken(xx, Ex) {
        const Hx = new Set,
          Kx = new Set;
        for (const rx of Array.from(Ex)) 0 === (rx & Tx) ? Hx.add(rx) : Kx.add((rx & ~Tx) >>> 0);
        for (const [rx, vx] of this.written) vx.seq > xx || (this.written.delete(rx), Hx.has(vx.seq) ? this.refusedFile(rx, vx) : this.takenFile(rx, vx, !vx.empty && !Kx.has(vx.seq)))
      }
      takenFile(xx, Ex, Hx) {
        const {
          attempt: Kx
        } = Ex;
        if (Hx) {
          var rx;
          this.drawn.set(xx, Ex.url), this.undrawn.delete(xx), void 0 !== Kx.inPlaceOf ? this.refusedPack.set(xx, Kx.inPlaceOf) : Kx.held || this.refusedPack.delete(xx), null === (rx = this.onTaken) || void 0 === rx || rx.call(this, xx, !0);
          const Hx = this.pending.get(xx);
          if (!0 === (null === Hx || void 0 === Hx ? void 0 : Hx.held) && Hx.url !== Ex.url) {
            const Hx = this.Up(xx, !0);
            Hx.held = !0, Hx.recheck = !0, this.fetch(xx, Hx, Ex.url)
          }
        } else {
          var vx;
          this.drawn.has(xx) || this.undrawn.add(xx), null === (vx = this.onTaken) || void 0 === vx || vx.call(this, xx, !1)
        }
        Kx.recheck && this.resendIfChanged(xx)
      }
      refusedFile(xx, Ex) {
        var Hx, Kx;
        if (null === (Hx = this.onTaken) || void 0 === Hx || Hx.call(this, xx, !1), this.refusedPack.set(xx, Ex.url), this.pending.has(xx)) return void(null === (Kx = this.onPackFileFailed) || void 0 === Kx || Kx.call(this, xx, jx(Ex.url)));
        const rx = this.Up(xx, Ex.attempt.ask);
        rx.recheck = Ex.attempt.recheck, this.afterRefusal(xx, rx, Ex.url)
      }
      async afterRefusal(xx, Ex, Hx) {
        var Kx;
        let rx;
        try {
          rx = await this.wanted(xx)
        } catch (vx) {
          return void(this.pending.get(xx) === Ex && this.giveUp(xx, Ex, Hx, vx))
        }
        this.pending.get(xx) === Ex && (rx.inPlaceOf !== Hx ? Ex.ask || (null !== (Kx = rx.url) && void 0 !== Kx ? Kx : void 0) !== this.drawn.get(xx) ? this.fetch(xx, Ex, rx.url, rx.inPlaceOf) : this.pending.delete(xx) : this.fallBack(xx, Ex, Hx, jx(Hx)))
      }
      Up(xx, Ex) {
        const Hx = {
          url: void 0,
          ask: Ex,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(xx, Hx);
        for (let Kx = this.ready.length - 1; Kx >= 0; Kx--) this.ready[Kx].file === xx && this.ready.splice(Kx, 1);
        return Hx
      }
      async wanted(xx) {
        const Ex = await this.files.url(xx);
        return null !== Ex && this.refusedPack.get(xx) === Ex ? {
          url: await this.files.shippedUrl(xx),
          inPlaceOf: Ex
        } : {
          url: Ex,
          inPlaceOf: void 0
        }
      }
      fetchWanted(xx, Ex) {
        const Hx = this.files.url(xx);
        Hx instanceof Promise ? Hx.then((Hx => {
          this.fetchFound(xx, Ex, Hx)
        }), (Hx => {
          this.pending.get(xx) === Ex && this.giveUp(xx, Ex, "", Hx)
        })) : this.fetchFound(xx, Ex, Hx)
      }
      fetchFound(xx, Ex, Hx) {
        null !== Hx && this.refusedPack.get(xx) === Hx ? Promise.resolve(this.files.shippedUrl(xx)).then((Kx => {
          this.fetch(xx, Ex, Kx, Hx)
        }), (Kx => {
          this.pending.get(xx) === Ex && this.giveUp(xx, Ex, Hx, Kx)
        })) : this.fetch(xx, Ex, Hx)
      }
      fetch(xx, Ex, Hx, Kx) {
        this.pending.get(xx) === Ex && (Ex.url = Hx, Ex.inPlaceOf = Kx, null !== Hx ? this.load(xx, Ex, Hx) : this.buildFile(xx, Ex, "", px))
      }
      load(xx, Ex, Hx) {
        const Kx = this.Ap.get(xx);
        (null === Kx || void 0 === Kx ? void 0 : Kx.url) !== Hx ? this.fetchFile(Hx).then((Kx => {
          var rx, vx;
          this.pending.get(xx) === Ex && (this.keptTotal += Kx.byteLength - (null !== (rx = null === (vx = this.Ap.get(xx)) || void 0 === vx ? void 0 : vx.glb.byteLength) && void 0 !== rx ? rx : 0), this.Ap.set(xx, {
            url: Hx,
            glb: Kx
          }), this.buildFile(xx, Ex, Hx, Kx))
        }), (Kx => {
          this.pending.get(xx) === Ex && this.fallBack(xx, Ex, Hx, Kx)
        })) : this.buildFile(xx, Ex, Hx, Kx.glb)
      }
      buildFile(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const vx = Kx.byteLength > 0 && (0, Bx.l)(Hx) ? (xx | Bx.d) >>> 0 : xx;
        this.queueRecord(xx, Ex, Hx, Kx, this.build(vx, Kx), rx)
      }
      queueRecord(xx, Ex, Hx, Kx, vx, Bx) {
        vx.then((vx => {
          if (this.pending.get(xx) !== Ex) return;
          if (rx.s + (0, rx.Ie)(vx.byteLength) > rx.Tc) return void this.ringRefused(xx, Ex, Hx, new hx(`${Yx(Hx)}'s record is ${vx.byteLength-ox.e} bytes, past the cmd ring's ${rx.Tc}`), Bx);
          const fx = {
            file: xx,
            url: Hx,
            payload: vx,
            glb: Kx,
            attempt: Ex
          };
          Bx ? this.ready.unshift(fx) : this.ready.push(fx)
        }))
      }
      async fallBack(xx, Ex, Hx, Kx) {
        var rx;
        let vx = null,
          Bx = Kx;
        try {
          vx = await this.files.shippedUrl(xx)
        } catch (ox) {
          Bx = ox
        }
        this.pending.get(xx) === Ex && (null !== vx && vx !== Hx ? (null === (rx = this.onPackFileFailed) || void 0 === rx || rx.call(this, xx, Kx), Ex.ask || this.drawn.get(xx) !== vx ? (Ex.url = vx, Ex.inPlaceOf = Hx, this.load(xx, Ex, vx)) : this.pending.delete(xx)) : this.giveUp(xx, Ex, Hx, Bx))
      }
      ringRefused(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Bx.l)(Hx) ? this.fallBack(xx, Ex, Hx, Kx): this.giveUp(xx, Ex, Hx, Kx, rx)
      }
      giveUp(xx, Ex, Hx, rx) {
        let vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: xx,
          url: Yx(Hx),
          error: rx,
          startup: this.startupLeft.has(xx)
        }), Ex.ask || !this.drawn.has(xx) ? (0, Kx.P)(rx) ? this.queueRecord(xx, Ex, Hx, px, Promise.resolve((0, ox.n)(xx, (0, fx.j)(rx))), vx) : this.buildFile(xx, Ex, Hx, px, vx) : this.pending.delete(xx)
      }
      async resendIfChanged(xx) {
        var Ex;
        if (0 !== (xx & Bx.h)) return;
        let Hx;
        try {
          Hx = await this.wanted(xx)
        } catch {
          return
        }(null !== (Ex = Hx.url) && void 0 !== Ex ? Ex : void 0) === this.drawn.get(xx) || this.pending.has(xx) || this.written.has(xx) || this.fetch(xx, this.Up(xx, !1), Hx.url, Hx.inPlaceOf)
      }
      drain(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === xx) return;
        let Hx = 0,
          Kx = 0;
        for (; Kx < this.ready.length && Hx < 262144;) {
          const Bx = this.ready[Kx];
          if (this.written.has(Bx.file)) {
            Kx++;
            continue
          }
          const fx = this.nextSeq;
          new DataView(Bx.payload.buffer, Bx.payload.byteOffset, Bx.payload.byteLength).setUint32(ox.i, fx, !0);
          const px = Bx.attempt.held && Bx.glb.byteLength > 0 && this.drawn.get(Bx.file) === Bx.url;
          if (xx(cx, px ? 1 : 0, Bx.payload)) {
            if (this.nextSeq = fx >= Tx - 1 ? 1 : fx + 1, this.ready.splice(Kx, 1), Hx += Bx.payload.byteLength, this.pending.delete(Bx.file), this.startupLeft.delete(Bx.file), this.written.set(Bx.file, {
                seq: fx,
                url: Bx.url,
                empty: 0 === Bx.glb.byteLength,
                attempt: Bx.attempt
              }), Bx.glb.byteLength > 0) try {
              var rx;
              null === (rx = this.onWritten) || void 0 === rx || rx.call(this, Bx.file, Bx.glb)
            } catch (vx) {
              console.warn("ModelFeed: reading the file's images failed", vx)
            }
          } else {
            if (null === Ex || 0 === Bx.glb.byteLength || Ex(Bx.payload.byteLength)) return;
            this.ready.splice(Kx, 1);
            const xx = new hx(`${Yx(Bx.url)}'s record is ${Bx.payload.byteLength-ox.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Bx.file, Bx.attempt, Bx.url, xx, !0)
          }
        }
      }
    }

    function jx(xx) {
      return new Px(`presentation refused ${Yx(xx)}`)
    }

    function Yx(xx) {
      return xx.startsWith("data:") ? `${xx.slice(0,Math.min(Math.max(xx.indexOf(","),5),64))},...` : xx
    }
  },
  40137: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      h: () => vx,
      k: () => Tx,
      l: () => ox,
      m: () => cx,
      o: () => fx
    });
    var Kx = Hx(3148),
      rx = Hx(5664);
    const vx = 2147483648,
      Bx = 1073741824;

    function ox(xx) {
      return xx.startsWith("data:")
    }

    function fx(xx) {
      let {
        onTableFailed: Ex,
        packUrl: Hx
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Kx = cx();
      Kx.catch((xx => {
        null === Ex || void 0 === Ex || Ex(xx)
      }));
      const rx = async Ex => (await Kx).fileUrl((Ex & ~vx) >>> 0, xx);
      return {
        startup: [],
        url: async xx => {
          if (Hx && 0 === (xx & vx)) {
            const Ex = await Kx,
              rx = Ex.filePackName(xx),
              vx = null === rx || "lifeform" === Ex.fileSource(xx) ? null : Hx(rx);
            if (null !== vx) return vx
          }
          return rx(xx)
        },
        shippedUrl: rx
      }
    }

    function cx() {
      return Hx.e(56).then((() => Hx(44400)))
    }
    async function Tx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return xx.startsWith("data:") ? (0, rx.e)(xx.slice(xx.indexOf(",") + 1), Ex) : (0, Kx.F)(xx, {
        spare: Ex
      })
    }
  },
  40142: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx,
      i: () => cx,
      l: () => Zx,
      n: () => hx,
      p: () => px,
      t: () => Px
    });
    const Kx = 826427981,
      rx = 1,
      vx = 2,
      Bx = 44,
      ox = 58,
      fx = 8,
      cx = 4;

    function Tx(xx, Ex, Hx) {
      const rx = (new TextEncoder).encode(Hx),
        vx = fx + 4 * (Ex.length + 2),
        Bx = new Uint8Array(vx + (rx.byteLength + 3 & -4)),
        ox = new DataView(Bx.buffer);
      return ox.setUint32(0, xx, !0), ox.setUint32(fx, Kx, !0), Ex.forEach(((xx, Ex) => {
        ox.setUint32(fx + 4 * (Ex + 1), xx, !0)
      })), ox.setUint32(vx - 4, rx.byteLength, !0), Bx.set(rx, vx), Bx
    }

    function px(xx, Ex) {
      return Tx(xx, [vx], Ex)
    }

    function hx(xx, Ex) {
      return Tx(xx, [rx, ox], Ex)
    }

    function Px(xx, Ex) {
      return Tx(xx, [rx, Bx], Ex)
    }

    function Zx(xx) {
      const Ex = fx;
      if (xx.byteLength < Ex + 12) return !1;
      const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      return Hx.getUint32(Ex, !0) === Kx && Hx.getUint32(Ex + 4, !0) === rx && Hx.getUint32(Ex + 8, !0) === Bx
    }
  },
  39962: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      h: () => Tx,
      i: () => Bx,
      k: () => fx
    });
    var Kx = Hx(39744);
    class rx extends Error {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${xx}: the module trapped${Hx?" in an earlier call":""}: ${String(Ex)}`, {
          cause: Ex
        }), this.site = xx, this.trap = Ex, this.earlier = Hx, this.name = "ModuleTrapError", Ex instanceof Error && void 0 !== Ex.stack && (this.stack = `${this.name}: ${this.message}\n${Ex.stack}`)
      }
    }
    const vx = new WeakMap;

    function Bx(xx) {
      return vx.has(xx)
    }

    function ox(xx, Ex) {
      vx.has(xx) || vx.set(xx, Ex)
    }

    function fx(xx, Ex) {
      return !!(0, Kx.g)(Ex) && (ox(xx, Ex), !0)
    }
    const cx = [
      ["error", xx => xx.error],
      ["unhandledrejection", xx => xx.reason]
    ];

    function Tx(xx, Ex, Hx) {
      let Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return vx.has(xx) ? Promise.reject(new rx(Ex, vx.get(xx), !0)) : new Promise(((vx, fx) => {
        const Tx = Hx => {
            ox(xx, Hx), Px(), fx(new rx(Ex, Hx))
          },
          px = xx => {
            xx instanceof WebAssembly.RuntimeError ? Tx(xx) : (Px(), fx(xx))
          },
          hx = cx.map((xx => {
            let [Ex, Hx] = xx;
            return [Ex, xx => {
              const Ex = Hx(xx);
              (0, Kx.g)(Ex) && Tx(Ex)
            }]
          })),
          Px = () => {
            for (const [xx, Ex] of hx) null === Bx || void 0 === Bx || Bx.removeEventListener(xx, Ex)
          };
        for (const [xx, Ex] of hx) null === Bx || void 0 === Bx || Bx.addEventListener(xx, Ex);
        let Zx;
        try {
          Zx = Hx()
        } catch (jx) {
          return void px(jx)
        }
        Zx.then((xx => {
          Px(), vx(xx)
        }), px)
      }))
    }
  },
  39933: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => EE,
      e: () => Wx,
      h: () => oE,
      i: () => mx,
      j: () => cE,
      n: () => vE,
      o: () => ex,
      r: () => Ox,
      s: () => Mx,
      u: () => Nx,
      y: () => sx,
      B: () => jE,
      F: () => ZE,
      G: () => rE,
      J: () => ix,
      L: () => HE,
      O: () => YE,
      Q: () => KE,
      R: () => TE,
      S: () => BE,
      V: () => xE,
      Z: () => SE
    });
    var Kx = Hx(142),
      rx = Hx(25),
      vx = Hx(6044),
      Bx = Hx(113),
      ox = Hx(792),
      fx = Hx(2281),
      cx = Hx(986),
      Tx = Hx(42),
      px = Hx(2279),
      hx = Hx(971),
      Px = Hx(39939),
      Zx = Hx(39973),
      jx = Hx(39996),
      Yx = Hx(39979),
      Sx = Hx(917),
      dx = Hx(40021);
    const Gx = 1,
      ux = new Set(["intel_gen7_8", "intel_gen9"]),
      ax = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      Rx = ux;

    function tx(xx) {
      return function(xx, Ex, Hx, Kx) {
        if ("webgl" !== xx || "windows" !== Ex) return;
        const rx = Kx();
        return null !== rx && (ux.has(rx) || ax.has(rx) && "capped" === Hx) ? Gx : void 0
      }(xx.backend, (0, Bx.pageOperatingSystem)(), Sx.d.khr_warm_links_v1, (() => (0, dx.c)(xx)))
    }

    function Ax(xx) {
      return function(xx, Ex, Hx) {
        if ("android" === Ex) return !1;
        if ("webgl" !== xx || "windows" !== Ex) return;
        const Kx = Hx();
        return (null === Kx || !Rx.has(Kx)) && void 0
      }(xx.backend, (0, Bx.pageOperatingSystem)(), (() => (0, dx.c)(xx)))
    }
    var bx = Hx(40025),
      Qx = (Hx(40059), Hx(40166)),
      nx = Hx(908),
      wx = Hx(911),
      Dx = Hx(799),
      Fx = Hx(849);
    const Xx = new Set(["windows", "macos", "chrome_os"]);

    function qx() {
      const xx = (0, Bx.getOperatingSystem)();
      if ((0, Bx.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === xx ? "ios" : "other",
        os: xx
      };
      if (!(0, Bx.isBlink)() || !Xx.has(xx)) return null;
      const Ex = (0, ox.q)();
      if (!Ex || "none" !== (0, Fx.e)(Ex)) return null;
      const Hx = (0, wx.k)(Ex.vendor, Ex.renderer),
        Kx = (0, nx.t)("");
      return "unknown" === Hx || "other" === Hx || null === Kx ? null : {
        vendor: (0, Bx.normaliseGpuVendor)(Ex.vendor),
        family: Hx,
        gpuClass: Kx,
        os: xx
      }
    }

    function gx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Px.h)(),
          override: () => (0, Px.S)(!1)
        },
        Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qx;
      try {
        const Hx = Ex();
        if (null === Hx) return !1;
        const Kx = (0, Px.Jb)(xx);
        if (!("gpu" in Kx) || Kx.heldBack && (!xx.windows() || !(0, Px.t)(Hx.family))) return !1;
        if ("windows" === Hx.os && "qualcomm" === Hx.vendor && void 0 === (0, Px.j)(xx, Kx)) return !1;
        const rx = "windows" === Hx.os && "intel_gen9" === Hx.family,
          vx = {
            intelGen9: rx,
            webGlArm: rx ? null : (0, Px.p)(Hx.gpuClass, Hx.family, Dx.siteUsed),
            webGlDefaultFamily: (0, Px.Db)(Hx.os, Hx.family)
          };
        return null === (0, Px.n)(Kx.source, vx, xx)
      } catch (Hx) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Hx), !1
      }
    }
    var Vx = Hx(40043),
      Ix = Hx(39985);
    const lx = "wasmJoinBuild";
    let yx = null,
      Ux = null,
      kx = null;

    function Mx(xx) {
      kx = xx
    }
    let Jx = !1;

    function ex() {
      Jx = !0
    }

    function mx() {
      return Jx
    }
    let Lx = !1;

    function Ox() {
      Lx = !0
    }

    function Wx() {
      return Lx
    }

    function ix() {
      return kx
    }
    let zx = null;

    function Nx(xx) {
      zx = xx, (0, cx.b)(xx), px.c.noteOpened()
    }
    const Cx = "wasmClientRenderLost";

    function sx() {
      Tx.m.setItem(Cx, !0)
    }

    function xE() {
      return !0 === Tx.m.getItem(Cx)
    }

    function EE() {
      zx = null
    }

    function HE() {
      return zx
    }

    function KE() {
      if (null === yx) {
        Tx.j.removeItem("wasmLastPick"), Tx.j.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, cx.g)(), yx = (0, hx.k)().then((() => (0, Px.N)(bx.e))).then((xx => (px.c.notePick(xx, (0, Bx.pageOperatingSystem)()), null === xx || (0, Px.B)(xx) || (Ux = Qx.d[xx.backend], rx.d.followGameGpu("webgpu" === xx.backend ? xx.adapter : null), "webgpu" === xx.backend && (0, Vx.h)()), xx)))
      }
      return yx
    }

    function rE() {
      return Ux
    }

    function vE(xx) {
      return xx ? xx.load() : Promise.resolve().then((function() {
        var xx = new Error("Cannot find module '@bloxd/wasm/client'");
        throw xx.code = "MODULE_NOT_FOUND", xx
      })).then((xx => xx.bloxdWasmClient))
    }

    function BE(xx) {
      Tx.j.setItem(lx, xx)
    }

    function oE() {
      return null !== Tx.j.getItem(lx)
    }

    function fE(xx, Ex) {
      const Hx = Tx.j.getItem(lx);
      return null === Hx ? function(xx) {
        if (!1 === (0, ox.n)()) return "webgl1";
        if (void 0 !== (0, Kx.b)(xx, "webgpu") && gx()) return "webgpu";
        return function() {
          try {
            return (0, Px.Gb)((0, Bx.getOperatingSystem)(), ox.k)
          } catch (xx) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", xx), !1
          }
        }() ? "webgl1" : "webgl"
      }(xx) : "none" === Hx ? null : "string" === typeof Hx && void 0 !== (0, Kx.b)(xx, Hx) ? Hx : (Ex && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Hx)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function cE() {
      if (null === bx.e) return vE(null);
      const xx = fE(bx.e, !0);
      return null === xx ? null : bx.e[xx]()
    }

    function TE() {
      if (null !== yx || null === bx.e) return;
      const xx = fE(bx.e, !1);
      ("webgl" === xx || "webgpu" === xx && (0, ox.m)()) && (0, Ix.b)()
    }
    let pE = null,
      hE = null,
      PE = null;

    function ZE() {
      return pE ??= KE().then((async xx => {
        const Ex = null !== xx && !(0, Px.B)(xx),
          Hx = Ex ? tx(xx) : void 0,
          Kx = {
            indirectHangs: Ex && await (0, Px.ab)(xx, window.location.search),
            storagePullBreaks: Ex && (0, Px.lb)(xx, window.location.search),
            splitPassBreaks: Ex && (0, Px.kb)(xx, window.location.search),
            earlySky: Ex && (0, Px.Z)(xx, window.location.search),
            instancedTerrain: Ex ? (0, Px.bb)(xx, window.location.search) : null,
            cellLight: Ex && await (0, vx.l)("cellLight"),
            framesAhead: (0, Px.o)(window.location.search, Ex ? xx : null),
            webGpuRestores: !Ex || (0, Px.sb)(xx, (0, jx.d)()),
            bufferCopiesCrash: Ex && (0, Px.W)(xx, window.location.search),
            firstVertex: Ex ? (0, Zx.d)(xx.backend, window.location.search) : void 0,
            khrWarmLinks: Hx,
            khrWarmGate: (rx = Hx, function(xx, Ex) {
              return (void 0 === xx || "gate_off" !== Ex) && void 0
            }(rx, Sx.d.khr_warm_gate_v1)),
            underwaterTwins: Ex ? Ax(xx) : void 0,
            heldFrames: Ex ? (0, Yx.x)((0, Yx.w)(xx.backend), (0, Px.jb)(xx, window.location.search) | (0, Px.ob)(xx, window.location.search)) : void 0,
            lifeformFold: Ex ? (0, Px.fb)(xx, window.location.search) : null,
            iosWebKit15: Ex ? (0, fx.e)() : void 0
          };
        var rx;
        return hE = Kx.indirectHangs, PE = !Kx.webGpuRestores, Kx
      })), pE
    }

    function jE() {
      return hE
    }

    function YE() {
      return PE
    }
    async function SE() {
      const xx = null === yx ? null : await yx;
      return null !== xx && (0, Px.B)(xx) && (yx = null, pE = null, hE = null, PE = null), KE()
    }
  },
  39973: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      d: () => vx
    });
    var Kx = Hx(911);
    const rx = "provokingVertex";

    function vx(xx, Ex) {
      if ("webgl" !== xx) return;
      const Hx = new URLSearchParams(Ex).get(rx);
      return "first" === Hx || "last" !== Hx && null
    }
    const Bx = new WeakSet;

    function ox(xx, Ex) {
      var Hx, rx;
      let vx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Hx = null === (rx = globalThis.navigator) || void 0 === rx ? void 0 : rx.userAgent) && void 0 !== Hx ? Hx : "";
      try {
        !1 === Ex || Bx.has(xx) || (Bx.add(xx), xx.addEventListener("webglcontextrestored", (() => {
          ox(xx, Ex, vx)
        })));
        const Hx = xx.getContext("webgl2");
        if (null === Hx || Hx.isContextLost()) return !1;
        if (!(null !== Ex && void 0 !== Ex ? Ex : function(xx, Ex) {
            var Hx, rx;
            const vx = xx.getExtension("WEBGL_debug_renderer_info");
            if (null === vx) return !1;
            return function(xx, Ex, Hx) {
              return Hx.includes("Windows") && "adreno_6" === (0, Kx.k)(xx, Ex)
            }(String(null !== (Hx = xx.getParameter(vx.UNMASKED_VENDOR_WEBGL)) && void 0 !== Hx ? Hx : ""), String(null !== (rx = xx.getParameter(vx.UNMASKED_RENDERER_WEBGL)) && void 0 !== rx ? rx : ""), Ex)
          }(Hx, vx))) return !1;
        const rx = Hx.getExtension("WEBGL_provoking_vertex");
        return null !== rx && (rx.provokingVertexWEBGL(rx.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (fx) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", fx), !1
      }
    }
  },
  39988: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx,
      d: () => ox,
      e: () => Tx,
      f: () => Bx
    });
    var Kx = Hx(992),
      rx = Hx(1009);
    let vx;

    function Bx(xx) {
      var Ex;
      const Hx = vx;
      return vx = void 0, null !== (Ex = fx(xx)) && void 0 !== Ex ? Ex : Hx
    }

    function ox(xx) {
      try {
        const Ex = fx(xx);
        void 0 !== Ex && (vx = Ex, (0, rx.c)((0, Kx.o)(Ex.reason, Ex.message)))
      } catch (Ex) {
        console.warn("Couldn't keep the WebGPU loss's cause", Ex)
      }
    }

    function fx(xx) {
      var Ex;
      const Hx = null === xx || void 0 === xx || null === (Ex = xx.l_) || void 0 === Ex ? void 0 : Ex.call(xx),
        Kx = null === xx || void 0 === xx ? void 0 : xx.q_();
      if (void 0 === Kx) return;
      const rx = new Error(Kx);
      return void 0 !== Hx && (rx.reason = Hx), rx
    }

    function cx(xx) {
      return xx instanceof Error ? xx : void 0
    }

    function Tx(xx, Ex) {
      return "lost" !== xx && "frames_refused" !== xx ? {} : (0, Kx.o)("frames_refused" === xx ? xx : null === Ex || void 0 === Ex ? void 0 : Ex.reason, null === Ex || void 0 === Ex ? void 0 : Ex.message)
    }
  },
  40040: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => Ux,
      C: () => Mx,
      e: () => Ix,
      h: () => Xx,
      i: () => Fx,
      k: () => Dx,
      m: () => nx,
      q: () => ax,
      s: () => Gx,
      u: () => ux,
      y: () => Vx,
      z: () => kx
    });
    var Kx = Hx(7158),
      rx = Hx(40043),
      vx = Hx(37263);
    const Bx = 1,
      ox = 18,
      fx = 19,
      cx = 20,
      Tx = 21,
      px = 22,
      hx = 23,
      Px = 24,
      Zx = {
        [Bx]: "link",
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
        [ox]: "retry linked",
        [fx]: "fallback linked",
        [cx]: "fallback failed",
        [Tx]: "link stalled",
        [px]: "link left pending",
        [hx]: "moved to general",
        [Px]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function jx(xx, Ex, Hx) {
      return xx === ox ? "program retry" : xx === Bx ? "program link" : xx === Tx ? "program link stall" : xx === px ? "program link pending" : xx === fx || xx === cx || xx === hx || xx === Px ? `program ${Ex} ${Hx}` : "program"
    }
    const Yx = 6,
      Sx = 7,
      dx = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Yx]: "meshes pack retry recovered",
        [Sx]: "meshes pack retry failed"
      };

    function Gx(xx, Ex) {
      return xx !== Kx.m.RenderInternal ? null : Ex === Yx ? "recovered" : Ex === Sx ? "failed" : null
    }

    function ux(xx, Ex) {
      return void 0 !== xx && null !== Ex && xx.includes("model code") ? `${Ex} pack: ${xx}` : xx
    }

    function ax(xx) {
      return "recovered" === xx ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Rx = {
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
      tx = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Ax = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      bx = {
        11: "none read after view",
        12: "some read after view"
      },
      Qx = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...bx,
        ...Ax,
        14: "underwater twins tripped"
      };

    function nx(xx, Ex) {
      return xx === Kx.m.RenderSerialLinks && void 0 !== Ax[Ex]
    }
    const wx = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function Dx(xx, Ex) {
      return xx === Kx.m.RenderSerialLinks && void 0 !== bx[Ex]
    }

    function Fx(xx, Ex) {
      return xx === Kx.m.RenderInternal && (Ex >>> 8 & 255) === px
    }

    function Xx(xx, Ex) {
      return xx === Kx.m.RenderSerialLinks && void 0 !== wx[15 & Ex]
    }
    const qx = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function gx(xx, Ex) {
      var Hx;
      return null !== (Hx = xx[Ex]) && void 0 !== Hx ? Hx : (0, vx.d)(Ex)
    }

    function Vx() {
      return (0, vx.d)((0, rx.d)())
    }

    function Ix(xx, Ex) {
      switch (xx) {
        case Kx.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${gx(Rx,Ex)}`, instance: String(Ex), group: String(xx)
          };
        case Kx.m.RenderChunkMeshNotDrawn: {
          const Hx = 0 === (128 & Ex) ? "" : " shortage",
            Kx = Ex >>> 8;
          return {
            words: ` ${gx(tx,127&Ex)}${Hx}${0===Kx?"":` kind ${(0,vx.d)(Kx)}`}`,
            instance: String(Ex),
            group: String(xx)
          }
        }
        case Kx.m.RenderInternal: {
          const Hx = gx(dx, 255 & Ex),
            Kx = Ex >>> 8 & 255;
          if (0 === Kx) {
            const Kx = Gx(xx, Ex);
            return null !== Kx ? {
              words: ` ${Hx}`,
              instance: String(Ex),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Kx
              }
            } : {
              words: ` ${Hx}`,
              instance: String(Ex),
              group: String(xx)
            }
          }
          const rx = gx(Zx, Kx),
            Bx = Ex >>> 16;
          return {
            words: ` ${Hx} ${rx} program ${(0,vx.d)(Bx)}`,
            instance: `${Hx} ${rx} ${Bx}`,
            group: jx(Kx, rx, Hx),
            gpuDetails: {
              programFailure: rx,
              program: String(Bx)
            }
          }
        }
        case Kx.m.RenderSerialLinks: {
          if (Xx(xx, Ex)) {
            const xx = function(xx) {
              const Ex = (Ex, Hx) => (0, vx.d)(xx >>> Ex & (1 << Hx) - 1),
                Hx = xx >>> 30 & 1 ? " restored" : "";
              return `link census ${wx[15&xx]} linked ${Ex(22,8)} failed ${Ex(4,6)} retried ${Ex(10,6)} fallback ${Ex(16,6)}${Hx}`
            }(Ex);
            return {
              words: ` ${xx}`,
              instance: String(15 & Ex),
              group: "link census",
              gpuDetails: {
                linkCensus: xx
              }
            }
          }
          const Hx = gx(Qx, Ex);
          return {
            words: ` ${Hx}`,
            instance: String(Ex),
            group: String(xx),
            gpuDetails: {
              serialLinks: Hx
            }
          }
        }
        case Kx.m.RenderGlErrorAfterRestore: {
          const Hx = gx(qx, 65535 & Ex),
            Kx = Ex >>> 16,
            rx = 65535 !== Kx;
          return {
            words: ` ${Hx}${rx?` program ${(0,vx.d)(Kx)}`:""}`,
            instance: String(Ex),
            group: String(xx),
            gpuDetails: rx ? {
              glError: Hx,
              program: String(Kx)
            } : {
              glError: Hx
            }
          }
        }
        default:
          return null
      }
    }
    const lx = 2,
      yx = new Map;

    function Ux(xx) {
      let {
        group: Ex,
        instance: Hx
      } = xx, Kx = yx.get(Ex);
      return void 0 === Kx && (Kx = [], yx.set(Ex, Kx)), !Kx.includes(Hx) && (Kx.length >= lx || (Kx.push(Hx), !1))
    }

    function kx() {
      return yx.size > 0
    }

    function Mx() {
      yx.clear()
    }
  },
  40025: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => vx
    });
    var Kx = Hx(40032);
    const rx = new WeakSet;
    const vx = {
        webgpu: async () => (function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === xx || rx.has(xx.prototype)) return;
          rx.add(xx.prototype);
          const Ex = xx.prototype.requestDevice;
          xx.prototype.requestDevice = function(xx) {
            var Hx;
            const rx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.requiredLimits) && void 0 !== Hx ? Hx : {},
              vx = Object.keys(rx).filter((xx => !(xx in this.limits)));
            if (0 === vx.length) return Ex.call(this, xx);
            const Bx = Object.fromEntries(Object.entries(rx).filter((xx => {
              let [Ex] = xx;
              return Ex in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${vx.join(", ")}`), (0, Kx.reportDroppedRequiredLimits)(vx), Ex.call(this, {
              ...xx,
              requiredLimits: Bx
            })
          }
        }(), (await Hx.e(8).then((() => Hx(44332)))).bloxdWasmWebgpu),
        webgl: async () => (await Hx.e(6).then((() => Hx(44340)))).bloxdWasmWebgl,
        webgl1: async () => (await Hx.e(7).then((() => Hx(44354)))).bloxdWasmWebgl1
      },
      Bx = async () => (await Hx.e(5).then((() => Hx(44370)))).compileAnimationPackInWasm
  },
  40021: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx
    });
    var Kx = Hx(911),
      rx = Hx(113),
      vx = Hx(792);
    const Bx = new Set(["android", "ios"]);
    let ox = null;

    function fx() {
      return ox ??= function() {
        let xx = null;
        try {
          var Ex, Hx, rx;
          const Bx = document.createElement("canvas"),
            ox = {
              powerPreference: vx.c
            };
          if (xx = null !== (Ex = Bx.getContext("webgl2", ox)) && void 0 !== Ex ? Ex : Bx.getContext("webgl", ox), !xx) return null;
          const fx = xx.getExtension("WEBGL_debug_renderer_info");
          if (!fx) return "unknown";
          const cx = String(null !== (Hx = xx.getParameter(fx.UNMASKED_RENDERER_WEBGL)) && void 0 !== Hx ? Hx : "");
          return "" === cx ? "unknown" : (0, Kx.k)(String(null !== (rx = xx.getParameter(fx.UNMASKED_VENDOR_WEBGL)) && void 0 !== rx ? rx : ""), cx)
        } catch {
          return null
        } finally {
          try {
            var Bx, ox;
            null === (Bx = xx) || void 0 === Bx || null === (ox = Bx.getExtension("WEBGL_lose_context")) || void 0 === ox || ox.loseContext()
          } catch {}
        }
      }(), ox
    }

    function cx(xx) {
      const Ex = (0, rx.pageOperatingSystem)();
      return null === Ex ? null : function(xx, Ex, Hx) {
        const rx = "software_adapter" === xx.reason ? null : xx.adapter,
          vx = null === rx || "" === rx.vendor ? null : (0, Kx.h)(rx.vendor, rx.architecture);
        return null !== vx && "other_intel" !== vx ? vx : Bx.has(Ex) ? null : Hx()
      }(xx, Ex, fx)
    }
  },
  40112: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => tx,
      d: () => Dx
    });
    var Kx = Hx(5295),
      rx = Hx(5298),
      vx = Hx(30),
      Bx = Hx(6148),
      ox = Hx(911),
      fx = Hx(42);
    Hx(5277);
    const cx = {
        adreno_6: 1,
        adreno_7: .1
      },
      Tx = "lowFullModelDraw";

    function px() {
      const xx = (0, ox.u)(),
        Ex = null === xx ? void 0 : cx[xx];
      return void 0 !== Ex && function() {
        const xx = fx.j.getItem(Tx);
        if ("number" === typeof xx && xx >= 0 && xx < 1) return xx;
        const Ex = Math.random();
        return fx.j.setItem(Tx, Ex), Ex
      }() >= Ex
    }
    var hx = Hx(7158),
      Px = Hx(40120),
      Zx = Hx(40124),
      jx = Hx(9058);

    function Yx(xx, Ex) {
      const Hx = Zx.r[Ex.policy];
      if (void 0 !== Ex.builtIn) return xx.setShaderPackPreset((0, Kx.f)(Ex.builtIn, Ex.plantless), Hx);
      const rx = (0, jx.c)(Ex.variants);
      return xx.setShaderPack(rx.variantFlags, rx.hooks, rx.moduleCodes, (0, Zx.M)(Ex.layers), Hx, Ex.keepCircleShadows)
    }

    function Sx(xx, Ex) {
      if (void 0 === xx.builtIn) return function(xx, Ex) {
        const Hx = xx.filter((xx => (0, rx.r)([xx], Ex))),
          Kx = xx => Hx.some((Ex => Ex[xx]));
        return {
          sceneDepth: Kx("sceneDepth"),
          sunShadow: Kx("sunShadow"),
          airShadow: Kx("airShadow")
        }
      }(xx.variants, Ex);
      return {
        sceneDepth: (0, Kx.j)(Ex) && Kx.c[xx.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }
    const dx = 0,
      Gx = 1,
      ux = 2,
      ax = 4,
      Rx = "shaderPack:failedToCompile";
    class tx extends Error {
      constructor(xx) {
        super(`the shader pack can't run in this game: ${xx}`), this.messageKey = xx, this.name = "ShaderPackJoinError"
      }
    }
    const Ax = "strict";

    function bx(xx) {
      var Ex;
      return null !== (Ex = xx.harnessPolicy) && void 0 !== Ex ? Ex : Ax
    }
    class Qx {
      constructor(xx) {
        this.deps = xx, this.pagePack = void 0, this.loaded = null, this.policy = Ax, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = xx.load().catch((Ex => (xx.warn("the shader pack could not load: the game draws without it", Ex), {
          status: "none"
        }))).then((async xx => (this.loaded = xx, "active" === xx.status && (this.handOverToPreviews(xx.pack, bx(xx)), this.policy = await this.homePolicy(xx), this.handOver()), xx)))
      }
      async join(xx) {
        this.leave();
        const Ex = this.game,
          [Hx, vx] = await Promise.all([this.pagePack, this.policyOf(xx)]);
        if (Ex !== this.game || "none" === Hx.status) return null;
        const Bx = "active" === Hx.status ? (0, Kx.q)(Hx.pack, vx) : (0, rx.r)(Hx.variants, vx);
        if (Bx && "active" === Hx.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Bx) {
          const xx = this.cantRun(Hx, vx);
          if (null !== xx) return xx
        } else if ("blocked" === Hx.status || null === this.deps.core) return null;
        return this.policy = vx, this.handOver(), Bx && this.refused ? Rx : (this.joined = !0, this.offInThisGame = !Bx, null)
      }
      async joinWithoutGame() {
        this.leave();
        const xx = await this.pagePack;
        if ("active" !== xx.status) return;
        const Ex = bx(xx);
        Ex !== this.policy && (this.policy = Ex, this.handOver())
      }
      async replay(xx) {
        const Ex = this.join(xx);
        this.replayGame = this.game;
        const Hx = await Ex;
        null === Hx ? this.playable() : this.deps.failInGame(Hx, !1)
      }
      cantRun(xx, Ex) {
        const {
          core: Hx,
          noWebGpu: Kx
        } = this.deps;
        if ("blocked" === xx.status) {
          return "shaderPack:failedUnchecked" === xx.messageKey && null === Hx && Kx.noAdapter ? Kx.messageKey : xx.messageKey
        }
        return this.refused || this.failedPolicies.has(Ex) ? Rx : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        const xx = this.codeInJoinedGame();
        return null === xx ? null : Sx(xx, this.policy)
      }
      implInJoinedGame() {
        const xx = this.codeInJoinedGame();
        return null === xx ? null : function(xx) {
          return void 0 === xx.builtIn ? "compiled" : xx.plantless ? "builtin_plantless" : "builtin"
        }(xx)
      }
      codeInJoinedGame() {
        var xx;
        return this.runsInJoinedGame() && "active" === (null === (xx = this.loaded) || void 0 === xx ? void 0 : xx.status) ? this.loaded.pack : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Rx);
          else {
            null !== this.couldntRun ? this.notify(Bx.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [xx, Ex] of this.fallbackPolicies) Ex.has(this.policy) && this.notifyFallback(xx)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(xx) {
        for (const {
            code: Ex,
            detail: Hx
          }
          of xx) {
          if (Ex !== hx.m.RenderShaderPackNotRun) continue;
          const xx = 255 & Hx;
          switch (xx) {
            case dx:
              this.refused = !0, this.failed();
              break;
            case Gx:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case ux:
            case ax: {
              const Ex = xx === ax ? "sky" : "model";
              let Hx = this.fallbackPolicies.get(Ex);
              Hx || (Hx = new Set, this.fallbackPolicies.set(Ex, Hx)), Hx.add(this.policy), this.playing && this.notifyFallback(Ex);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Rx) : this.failedWhileJoining = !0)
      }
      fail(xx) {
        const Ex = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(xx, Ex)
      }
      notifyFallback(xx) {
        this.notified.has(xx) || (this.notified.add(xx), this.notify(Bx.h[xx].notice))
      }
      notify(xx, Ex) {
        const Hx = this.game;
        this.deps.notify(xx, (() => Hx === this.game && this.joined), Ex)
      }
      handOver() {
        var xx;
        const {
          core: Ex
        } = this.deps;
        null !== Ex && "active" === (null === (xx = this.loaded) || void 0 === xx ? void 0 : xx.status) && (Yx(Ex, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(xx, Ex) {
        const {
          previews: Hx
        } = this.deps;
        null !== Hx && Yx(Hx, {
          ...xx,
          policy: Ex
        })
      }
      homePolicy(xx) {
        const Ex = this.deps.likelyGame();
        return null !== xx.harnessPolicy || null === Ex ? Promise.resolve(bx(xx)) : this.policyOf(Ex)
      }
      policyOf(xx) {
        return this.deps.policyOf(xx).catch((xx => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", xx), Ax)))
      }
    }
    const nx = "wasmShaderPackNotice";
    let wx = !1;

    function Dx(xx, Ex, Kx, rx) {
      return Promise.resolve().then((() => Hx(5337))).then((Ex => {
        let {
          noteShaderPackPresetRenderer: Hx
        } = Ex;
        Hx((() => Promise.resolve(null !== xx)))
      })).catch((xx => {
        rx("the shader pack preset test could not load", xx)
      })), wx || (wx = !0, vx.l.subscribe(nx, (xx => {
        let {
          translationKey: Ex,
          stillCurrent: Hx,
          reasonKey: Kx
        } = xx;
        Hx() && vx.l.ap("chat", (0, Bx.j)(Ex, Kx))
      }))), new Qx({
        load: Fx,
        policyOf: Xx,
        likelyGame: Px.f,
        core: xx,
        previews: Ex,
        noWebGpu: Kx,
        notify: (xx, Ex, Hx) => {
          const Kx = {
            translationKey: xx,
            stillCurrent: Ex,
            reasonKey: Hx
          };
          vx.l.ap(nx, Kx, !0)
        },
        failInGame: (xx, Ex) => {
          Ex && Hx.e(295).then((() => Hx(42223))).then((xx => {
            let {
              reportShaderPackFailedInGame: Ex
            } = xx;
            Ex()
          })).catch((xx => {
            rx("the shader pack's failure could not be reported", xx)
          })), vx.l.ap(Bx.f, xx)
        },
        warn: rx
      })
    }
    async function Fx() {
      const {
        shaderPackPage: xx,
        harnessShaderPackMode: Ex
      } = await Promise.resolve().then((() => Hx(5269))), rx = await xx.load();
      if ("active" !== rx.status) return rx;
      const {
        pack: vx
      } = rx;
      if (void 0 !== vx.builtIn) {
        const xx = (0, Kx.l)(vx.builtIn) && px();
        return {
          status: "active",
          pack: {
            builtIn: vx.builtIn,
            plantless: xx
          },
          harnessPolicy: Ex()
        }
      }
      const {
        shaderPackTextures: Bx
      } = await Promise.resolve().then((() => Hx(5339)));
      return {
        status: "active",
        pack: {
          variants: vx.variants,
          layers: Bx().layers,
          keepCircleShadows: vx.keepCircleShadows
        },
        harnessPolicy: Ex()
      }
    }
    async function Xx(xx) {
      var Ex;
      const [{
        shaderPackPage: Kx,
        harnessShaderPackMode: rx
      }, {
        getShaderPackPolicy: vx
      }] = await Promise.all([Promise.resolve().then((() => Hx(5269))), Hx.e(124).then((() => Hx(53025)))]);
      return await Kx.load(), null !== (Ex = rx()) && void 0 !== Ex ? Ex : vx(xx)
    }
  },
  40150: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      f: () => Yx,
      i: () => fx,
      k: () => cx,
      l: () => Tx,
      m: () => hx
    });
    var Kx = Hx(39819),
      rx = Hx(40152);
    const vx = "atlas:",
      Bx = 3e4;
    class ox extends Error {
      constructor(xx, Ex) {
        super(`fetching ${xx} answered HTTP ${Ex}`), this.url = xx, this.status = Ex, this.name = "TerrainTextureFetchError"
      }
    }

    function fx(xx) {
      if (!xx.startsWith(vx)) return null;
      const Ex = Number(xx.slice(vx.length));
      return Number.isInteger(Ex) && Ex >= 0 ? Ex : null
    }
    async function cx() {
      const xx = await Hx.e(10).then((() => Hx(37714)));
      return {
        atlasSheets: xx.blockAtlasUrls,
        texture: Ex => {
          var Hx, Kx, vx;
          return null !== (Hx = null !== (Kx = null !== (vx = xx.animatedBlockTextures[Ex]) && void 0 !== vx ? vx : xx.rotatedBlockTextures[Ex]) && void 0 !== Kx ? Kx : rx.e[Ex]) && void 0 !== Hx ? Hx : null
        }
      }
    }
    async function Tx(xx) {
      const Ex = new AbortController,
        Hx = setTimeout((() => {
          Ex.abort(new DOMException(`${xx} took over ${Bx} ms`, "TimeoutError"))
        }), Bx);
      let Kx;
      try {
        const Hx = await fetch(xx, {
          signal: Ex.signal
        });
        if (!Hx.ok) throw new ox(xx, Hx.status);
        Kx = await Hx.blob()
      } finally {
        clearTimeout(Hx)
      }
      const rx = await createImageBitmap(Kx, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return hx(rx)
      } finally {
        rx.close()
      }
    }
    const px = 8192;

    function hx(xx) {
      const {
        width: Ex,
        height: Hx
      } = xx, rx = Math.max(1, Math.min(Hx, px)), vx = (0, Kx.h)(Ex, rx, {
        willReadFrequently: !0
      });
      if (!vx) throw new Error("no 2D context to read the texture back");
      vx.globalCompositeOperation = "copy";
      const Bx = new Uint8Array(Ex * Hx * 4);
      for (let Kx = 0; Kx < Hx; Kx += rx) {
        const ox = Math.min(rx, Hx - Kx);
        vx.drawImage(xx, 0, Kx, Ex, ox, 0, 0, Ex, ox), Bx.set(vx.getImageData(0, 0, Ex, ox).data, Kx * Ex * 4)
      }
      return {
        width: Ex,
        height: Hx,
        pixels: Bx
      }
    }
    async function Px(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tx;
      const Kx = [],
        rx = await Promise.all(xx.map((async xx => {
          var rx, Bx;
          const ox = null !== (rx = null === (Bx = Ex.decoded) || void 0 === Bx ? void 0 : Bx.call(Ex, xx)) && void 0 !== rx ? rx : null,
            cx = null === ox ? function(xx, Ex) {
              if (xx.startsWith(vx)) {
                var Hx;
                const Kx = fx(xx);
                return null === Kx ? null : null !== (Hx = Ex.atlasSheets[Kx]) && void 0 !== Hx ? Hx : null
              }
              return Ex.texture(xx)
            }(xx, Ex) : null,
            Tx = null !== ox && void 0 !== ox ? ox : null === cx ? null : Hx(cx);
          if (null === Tx) return Kx.push({
            name: xx,
            url: cx,
            error: new Error(`no URL for terrain texture ${xx}`)
          }), null;
          try {
            const Ex = await Tx;
            if (Ex.pixels.byteLength !== Ex.width * Ex.height * 4) throw new Error(`decoded ${Ex.pixels.byteLength} bytes for ${Ex.width}x${Ex.height} texels`);
            return {
              name: xx,
              texture: Ex
            }
          } catch (px) {
            return Kx.push({
              name: xx,
              url: cx,
              error: px
            }), null
          }
        }))),
        Bx = rx.filter((xx => null !== xx)),
        ox = new Uint32Array(2 * Bx.length);
      Bx.forEach(((xx, Ex) => {
        let {
          texture: Hx
        } = xx;
        ox[2 * Ex] = Hx.width, ox[2 * Ex + 1] = Hx.height
      }));
      return {
        handOver: {
          names: Bx.map((xx => {
            let {
              name: Ex
            } = xx;
            return Ex
          })),
          textures: Bx.map((xx => {
            let {
              texture: Ex
            } = xx;
            return Ex.pixels
          })),
          sizes: ox
        },
        failures: Kx
      }
    }
    const Zx = [2e3, 1e4, 3e4, 6e4, 12e4];

    function jx() {}
    class Yx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = xx, this.retryMs = Ex, this.keepBelow = Hx, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Kx = ++this.started,
          rx = {
            decode: Hx.decode,
            wholeAtlas: Hx.wholeAtlas
          };
        return this.loadAndHandOver(Ex, rx, xx, (() => {
          var xx;
          return Kx < this.landed || !1 === (null === (xx = Hx.wanted) || void 0 === xx ? void 0 : xx.call(Hx))
        }), {
          onTaken: (xx, Hx) => {
            this.landed = Kx, this.current = {
              mine: Kx,
              sources: Ex,
              load: rx,
              Ap: xx,
              failed: Hx
            }
          }
        })
      }
      restore(xx) {
        var Ex;
        const Hx = this.current;
        if (null === Hx) return Promise.resolve(null);
        if ((null === (Ex = this.restoring) || void 0 === Ex ? void 0 : Ex.mine) === Hx.mine) return this.restoring.done;
        const Kx = {
          mine: Hx.mine,
          done: this.restoreLanded(Hx, xx).finally((() => {
            this.restoring === Kx && (this.restoring = null)
          }))
        };
        return this.restoring = Kx, Kx.done
      }
      async restoreLanded(xx, Ex) {
        const Hx = () => this.landed !== xx.mine,
          {
            Ap: Kx
          } = xx;
        if (null !== Kx) return this.stopped() ? null : this.core.setTerrainTextures(Kx.names, Kx.textures, Kx.sizes);
        let rx = Ex;
        for (let vx = 0;; vx++) {
          const Ex = this.retryMs.at(vx),
            Kx = {
              allOrNothingExcept: void 0 === Ex ? void 0 : xx.failed
            },
            Bx = await this.loadAndHandOver(xx.sources, xx.load, rx, Hx, Kx);
          if (!1 !== Bx || void 0 === Ex || this.stopped()) return Bx;
          if (rx = jx, await new Promise((xx => {
              setTimeout(xx, Ex)
            })), Hx()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const vx = this.core.terrainTextureNames();
        var Bx;
        if (0 === vx.length) return null === (Bx = rx.onTaken) || void 0 === Bx || Bx.call(rx, null, new Set), !0;
        let ox, cx;
        try {
          ox = await xx(), cx = await Px(vx, ox, Ex.decode)
        } catch (Yx) {
          return Kx() ? null : (Hx({
            name: null,
            url: null,
            error: Yx
          }), !1)
        }
        if (Kx() || this.stopped()) return null;
        for (const fx of cx.failures) Hx(fx);
        const Tx = rx.allOrNothingExcept;
        if (void 0 !== Tx && cx.failures.some((xx => {
            let {
              name: Ex
            } = xx;
            return null === Ex || !Tx.has(Ex)
          })) || !0 === Ex.wholeAtlas && cx.failures.some((xx => {
            let {
              name: Ex
            } = xx;
            return null === Ex || null !== fx(Ex)
          }))) return !1;
        const {
          handOver: px
        } = cx, hx = function(xx) {
          return xx.textures.reduce(((xx, Ex) => xx + Ex.byteLength), 0)
        }(px) < this.keepBelow, Zx = this.core.setTerrainTextures(px.names, px.textures, px.sizes, hx ? void 0 : () => {
          !async function(xx, Ex) {
            await Ex;
            for (const {
                buffer: Kx
              }
              of xx) {
              const xx = Kx;
              var Hx;
              if (!xx.detached) null === (Hx = xx.transfer) || void 0 === Hx || Hx.call(xx, 0)
            }
          }(px.textures, ox.heldUntil)
        });
        if (Zx) {
          var jx;
          const xx = new Set(cx.failures.flatMap((xx => {
            let {
              name: Ex
            } = xx;
            return null === Ex ? [] : [Ex]
          })));
          null === (jx = rx.onTaken) || void 0 === jx || jx.call(rx, hx ? px : null, xx)
        }
        return Zx
      }
    }
  },
  40159: (xx, Ex, Hx) => {
    function Kx(xx) {
      return "fetch" === xx || "timeout" === xx || "integrity" === xx ? "download" : "browser"
    }
    Hx.d(Ex, {
      d: () => rx,
      h: () => fx,
      i: () => Tx,
      l: () => ox,
      m: () => Bx,
      o: () => cx,
      s: () => Kx,
      w: () => vx
    });
    const rx = "https://discord.gg/playbloxd";

    function vx(xx, Ex) {
      return "download" === xx ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === xx || "noContext" === xx || "graphicsLost" === xx ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${xx}Title`,
        help: `wasmUnsupported:${xx}Help${Ex?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Ex ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Ex ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === xx ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Bx(xx, Ex) {
      return {
        ...vx(xx, Ex),
        help: Ex ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${xx}StillHelp`
      }
    }

    function ox(xx) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${xx}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function fx(xx, Ex) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Ex ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: xx.code
        },
        discordLink: Ex,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function cx() {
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

    function Tx(xx, Ex, Hx) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Hx ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: xx.reason
        },
        discordLink: null === xx.name,
        confirm: Ex ? "general:reconnect" : xx.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  37402: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx,
      f: () => px,
      g: () => Tx
    });
    var Kx = Hx(911),
      rx = Hx(113),
      vx = Hx(784),
      Bx = Hx(1015);
    const ox = new Set(["mali_bifrost"]);

    function fx() {
      return !1
    }

    function cx() {
      if (Bx.f) return;
      const xx = (0, rx.pageOperatingSystem)();
      if ("android" !== xx && "windows" !== xx) return;
      if ("windows" === xx) {
        if ((0, Bx.d)("webgl_default")) return;
        return xx => "qualcomm" === (0, rx.normaliseGpuVendor)((0, vx.c)(xx).vendor)
      }
      const Ex = (0, Kx.s)();
      return null !== Ex && ox.has(Ex) ? (0, Bx.d)("bifrost_webgl2") ? void 0 : xx => (0, Kx.q)((0, vx.c)(xx).vendor, Ex) : (0, Bx.d)("webgl_default") ? void 0 : fx
    }

    function Tx(xx, Ex) {
      if ("override" === xx) return () => !0;
      const Hx = Ex();
      return "setting" === xx && Hx === fx ? void 0 : Hx
    }
    async function px() {
      try {
        const xx = cx(),
          Ex = navigator.gpu;
        if (void 0 === xx || xx === fx || void 0 === Ex) return !1;
        const Hx = await (0, vx.n)(Ex, {
          seed: !1,
          compatibility: xx
        });
        return "string" !== typeof Hx && Hx.compatibility && !(0, vx.f)(Hx.adapter)
      } catch (xx) {
        return console.error("WebGPU compatibility-mode adapter request failed.", xx), !1
      }
    }
  },
  40043: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      h: () => cx
    });
    var Kx = Hx(113),
      rx = Hx(6321);
    const vx = "webgpuPipeline";

    function Bx(xx) {
      return xx.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let ox = null;

    function fx() {
      if (null === ox) try {
        xx = (0, Kx.getBrowserName)(), Ex = (0, Kx.getBrowserVersion)(), Hx = (0, Kx.getOperatingSystem)(), rx = (0, Kx.getOperatingSystemVersion)(), ox = `${xx.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Ex?"unknown":Bx(Ex)}-${Hx}${void 0===rx?"":`_${Bx(rx)}`}`
      } catch (vx) {
        console.warn("The user agent couldn't be read for its browser code", vx), ox = "unknown"
      }
      var xx, Ex, Hx, rx;
      return ox
    }

    function cx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Ex = `WGPU-${fx()}`,
        Kx = (xx, Kx) => {
          const {
            reason: Bx,
            message: ox
          } = Kx, fx = String(ox);
          if ((0, rx.q)(Bx, fx)) return;
          const cx = {
            pipeline: null !== xx && void 0 !== xx ? xx : "",
            reason: String(Bx),
            browserMessage: fx
          };
          Promise.resolve().then((() => Hx(40032))).then((xx => {
            let {
              reportCrash: Hx
            } = xx;
            Hx({
              kind: "coreError",
              code: Ex,
              site: vx,
              fatal: !1,
              message: `${cx.pipeline} ${cx.reason}: ${cx.browserMessage}`,
              details: cx,
              error: Kx
            })
          })).catch((xx => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", xx)
          }))
        },
        Bx = xx.createRenderPipelineAsync;
      xx.createRenderPipelineAsync = function(xx) {
        return Bx.call(this, xx).catch((Ex => {
          throw Kx(xx.label, Ex), Ex
        }))
      };
      const ox = xx.createComputePipelineAsync;
      xx.createComputePipelineAsync = function(xx) {
        return ox.call(this, xx).catch((Ex => {
          throw Kx(xx.label, Ex), Ex
        }))
      }
    }
  },
  39985: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      d: () => fx
    });
    var Kx = Hx(792);
    let rx = !1;

    function vx() {
      let xx = null;
      try {
        return xx = document.createElement("canvas").getContext("webgl2"), null !== xx
      } catch {
        return !1
      } finally {
        try {
          var Ex, Hx;
          null === (Ex = xx) || void 0 === Ex || null === (Hx = Ex.getExtension("WEBGL_lose_context")) || void 0 === Hx || Hx.loseContext()
        } catch {}
      }
    }

    function Bx() {
      "hidden" === document.visibilityState && (rx = !1, document.removeEventListener("visibilitychange", Bx))
    }

    function ox() {
      rx || "visible" !== document.visibilityState || !(0, Kx.m)() && !vx() || (rx = !0, document.addEventListener("visibilitychange", Bx))
    }

    function fx() {
      return rx || vx()
    }
  },
  9058: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => nx,
      d: () => wx,
      h: () => Ax,
      j: () => tx
    });
    var Kx = Hx(5298);
    const rx = 8,
      vx = 3,
      Bx = 1,
      ox = 2,
      fx = 4,
      cx = 8,
      Tx = 16,
      px = 32,
      hx = 64,
      Px = 128,
      Zx = 256,
      jx = 512,
      Yx = 1024,
      Sx = 2048,
      dx = 16384,
      Gx = 32768,
      ux = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Kx.l, Kx.j];

    function ax(xx) {
      if (!xx) return 0;
      const Ex = ux.indexOf(xx);
      if (Ex <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return Ex
    }

    function Rx(xx) {
      if (0 === xx) return null;
      const Ex = ux[xx];
      if (void 0 === Ex) throw new Error(`${xx} is not a shader pack hook function id`);
      return Ex
    }

    function tx(xx) {
      const Ex = Kx.e.length;
      return {
        strict: xx >= Ex,
        program: Kx.e[xx % Ex]
      }
    }

    function Ax(xx) {
      return Number(xx.strict) * Kx.e.length + Kx.e.indexOf(xx.program)
    }

    function bx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function Qx(xx) {
      if (null === xx) return 0;
      if (xx === Kx.l) return Zx;
      if (xx === Kx.j) return jx;
      throw new Error(`"${xx}" is not what bloxdSky calls`)
    }

    function nx(xx) {
      const Ex = {
        variantFlags: new Uint16Array(rx),
        hooks: new Uint8Array(rx * vx),
        moduleCodes: Array(rx).fill(""),
        reads: Array(2 * rx).fill("")
      };
      for (const Hx of xx) {
        const xx = Ax(Hx.key),
          Kx = (xx, Ex) => null === Hx.hooks.surface || Hx.reads.fragment.includes(xx) ? 0 : Ex;
        Ex.variantFlags[xx] = (Hx.sceneDepth ? Bx : 0) | (Hx.movesVertices ? ox : 0) | (Hx.sunShadow ? fx : 0) | (Hx.airShadow ? cx : 0) | (Hx.discards ? Tx : 0) | Kx("localPosition", px) | Kx("enchantSpeed", hx) | Kx("enchantTier", Px) | Qx(Hx.sky) | (Hx.noise ? Yx : 0) | (Hx.stars ? Sx : 0) | (Hx.texel ? dx : 0) | (Hx.skyCells ? Gx : 0), Ex.hooks[xx * vx] = ax(Hx.hooks.vertex), Ex.hooks[xx * vx + 1] = ax(Hx.hooks.surface), Ex.hooks[xx * vx + 2] = ax(Hx.hooks.light), Ex.moduleCodes[xx] = Hx.moduleCode, Ex.reads[2 * xx] = Hx.reads.vertex.join(" "), Ex.reads[2 * xx + 1] = Hx.reads.fragment.join(" ")
      }
      if (xx.some((xx => void 0 !== xx.retryModuleCode))) {
        const Hx = Array(rx).fill("");
        for (const Ex of xx) Hx[Ax(Ex.key)] = Ex.retryModuleCode ?? "";
        Ex.moduleCodes.push(...Hx)
      }
      return Ex
    }

    function wx(xx) {
      const {
        hooks: Ex,
        moduleCodes: Hx,
        reads: px
      } = xx;
      return Array.from(xx.variantFlags, ((xx, hx) => {
        const Px = hx * vx,
          ux = Hx[rx + hx];
        return {
          key: tx(hx),
          hooks: {
            vertex: Rx(Ex[Px]),
            surface: Rx(Ex[Px + 1]),
            light: Rx(Ex[Px + 2])
          },
          moduleCode: Hx[hx],
          sceneDepth: 0 !== (xx & Bx),
          sunShadow: 0 !== (xx & fx),
          airShadow: 0 !== (xx & cx),
          movesVertices: 0 !== (xx & ox),
          discards: 0 !== (xx & Tx),
          sky: 0 !== (xx & Zx) ? Kx.l : 0 !== (xx & jx) ? Kx.j : null,
          noise: 0 !== (xx & Yx),
          stars: 0 !== (xx & Sx),
          texel: 0 !== (xx & dx),
          skyCells: 0 !== (xx & Gx),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Hx[hx]),
          reads: {
            vertex: bx(px[2 * hx]),
            fragment: bx(px[2 * hx + 1])
          },
          ...ux ? {
            retryModuleCode: ux
          } : {}
        }
      }))
    }
  },
  40124: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => cx,
      E: () => ox,
      I: () => fx,
      J: () => Bx,
      M: () => Gx,
      Q: () => Yx,
      R: () => Sx,
      S: () => dx,
      b: () => rx,
      f: () => Kx,
      j: () => jx,
      n: () => Px,
      r: () => ux,
      s: () => Tx,
      u: () => px,
      x: () => vx
    });
    const Kx = 3,
      rx = 0,
      vx = 1,
      Bx = 2,
      ox = {
        uniform: 3,
        Vh: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      fx = 10,
      cx = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Tx = {
        texture: 14,
        sampler: 15
      },
      px = 256,
      hx = "BloxdPackInputs",
      Px = "bloxdPackInputs",
      Zx = [{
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
      jx = 80;

    function Yx() {
      const xx = Zx.map((xx => {
          let {
            name: Ex,
            type: Hx
          } = xx;
          return `    ${Ex}: ${Hx},\n`
        })).join(""),
        Ex = `@group(${Kx})`,
        Hx = Tx;
      return `struct ${hx} {\n${xx}}\n${Ex} @binding(${rx}) var<uniform> ${Px}: ${hx};\n${Ex} @binding(${Hx.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Ex} @binding(${Hx.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Sx() {
      const xx = new Uint8Array(px * px * 4);
      for (let Ex = 0; Ex < xx.length; Ex++) {
        let Hx = Ex ^ Ex >>> 16;
        Hx = Math.imul(Hx, 2146121005), Hx ^= Hx >>> 15, Hx = Math.imul(Hx, 2221713035), xx[Ex] = (Hx ^ Hx >>> 16) >>> 24
      }
      return xx
    }

    function dx(xx, Ex) {
      const Hx = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, jx),
        [Kx, rx, vx, Bx, ox, fx] = Zx;
      Hx.setFloat32(Kx.offset, Ex.seconds, !0), Hx.setUint32(rx.offset, Ex.lit ? 1 : 0, !0);
      for (let cx = 0; cx < 3; cx++) Hx.setInt32(vx.offset + 4 * cx, Ex.renderOffset[cx], !0), Hx.setFloat32(Bx.offset + 4 * cx, Ex.sunDirection[cx], !0), Hx.setFloat32(ox.offset + 4 * cx, Ex.eyePosition[cx], !0), Hx.setFloat32(fx.offset + 4 * cx, Ex.shadowDirection[cx], !0)
    }

    function Gx(xx) {
      const Ex = new Uint32Array(Math.max(1, xx.length));
      return xx.forEach(((xx, Hx) => {
        let {
          id: Kx,
          rotation: rx
        } = xx;
        Ex[Hx] = 65535 & Kx | (3 & rx) << 16
      })), Ex
    }
    const ux = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  40161: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      f: () => vx,
      h: () => fx,
      l: () => Bx,
      n: () => rx
    });
    const Kx = /^alloc_failed (\d+) bytes$/;

    function rx(xx, Ex) {
      return vx(xx, Ex) ? `trap=alloc_failed ${Ex} bytes` : `trap=${xx}`
    }

    function vx(xx, Ex) {
      return "unreachable" === xx && Ex > 0
    }

    function Bx(xx, Ex, Hx) {
      const Kx = function(xx) {
        return xx instanceof WebAssembly.RuntimeError ? /unreachable/i.test(xx.message) ? "unreachable" : /out of bounds/i.test(xx.message) ? "out_of_bounds" : "runtime_error" : (xx instanceof RangeError || xx instanceof Error && "InternalError" === xx.name) && /call stack|recursion/i.test(xx.message) ? "stack_overflow" : "js_error"
      }(xx);
      if ("unreachable" !== Kx) return {
        kind: Kx,
        panic: null,
        refusedBytes: 0
      };
      const rx = Ex(),
        vx = Hx();
      return {
        kind: Kx,
        panic: vx > 0 ? null : rx,
        refusedBytes: vx
      }
    }
    const ox = 300;

    function fx(xx) {
      return xx.replace(/\s*\n\s*/g, " / ").slice(0, ox)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);