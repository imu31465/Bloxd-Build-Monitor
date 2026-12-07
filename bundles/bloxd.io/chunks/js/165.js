export const id = 165;
export const ids = [165];
export const modules = {
  36745: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      d: () => bx
    });
    var Zx = gx(959),
      Px = gx(819),
      Ux = gx(36750);

    function bx() {
      var xx, px, gx;
      return null !== (xx = (0, Zx.s)(null !== (px = null === (gx = (0, Px.q)()) || void 0 === gx ? void 0 : gx.renderer) && void 0 !== px ? px : null, (0, Px.m)())) && void 0 !== xx ? xx : "unknown"
    }

    function Fx(xx, px, gx, Zx, Px) {
      const bx = null === px ? "untimed" : `${Math.round(px)} ms`;
      return `frames stalled, ${gx}, gpu ${(0,Ux.b)(Px)}, blocking ${bx}, drawn ${Math.round(xx)} ms apart, timers ${Zx.timers}, timer gap ${Math.round(Zx.longestGapMs)} ms`
    }
  },
  39569: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx
    });
    var Zx = gx(11321),
      Px = gx(8568),
      Ux = gx(39577);
    const bx = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Fx = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function fx(xx, px) {
      if (xx instanceof Px.f) return {
        at: bx[px],
        code: 0
      };
      const gx = (0, Zx.h)(xx),
        fx = "number" === typeof gx ? gx : 0;
      return null !== (0, Ux.f)(fx).name ? {
        at: "refused",
        code: fx
      } : {
        at: Fx[px],
        code: fx
      }
    }
  },
  11321: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => fx,
      h: () => bx,
      i: () => kx,
      l: () => sx,
      o: () => wx,
      p: () => ax
    });
    var Zx = gx(909),
      Px = gx(6198);

    function Ux(xx) {
      return bx(xx) === Zx.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function bx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }
    const Fx = new Set([Zx.d.failedConnectionArgs.code, Zx.d.failedConnectionArgs2.code, Zx.d.failedConnectionArgs4.code, Zx.d.failedConnectionArgs5.code]);

    function fx(xx) {
      return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && Fx.has(xx.code)
    }
    let zx = 0;

    function kx() {
      return zx++, 1 === zx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function sx(xx) {
      var px;
      return null !== (px = Object.keys(Px.e).find((px => Px.e[px] === xx))) && void 0 !== px ? px : null
    }

    function ax(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const wx = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36750: (xx, px, gx) => {
    function Zx(xx) {
      return String(xx).replace(/\d/g, (xx => String.fromCharCode(97 + Number(xx))))
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  39577: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      f: () => zx,
      j: () => Fx,
      n: () => Ux
    });
    var Zx = gx(909),
      Px = gx(3085);

    function Ux(xx) {
      const px = xx.endsWith(Zx.l);
      return {
        text: (px ? xx.slice(0, -Zx.l.length) : xx) || null,
        dropsCache: px
      }
    }
    const bx = "Either your internet isn't working or this is a bug.";

    function Fx(xx, px) {
      const gx = zx(xx);
      return null !== gx.name && "" === Zx.d[gx.name].text && null !== px ? px : gx.reason
    }
    const fx = "You were removed from the game.";

    function zx(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ux = null !== (px = Object.keys(Zx.d).find((px => Zx.d[px].code === xx))) && void 0 !== px ? px : null;
      if (null === Ux) return {
        code: xx,
        name: Ux,
        reason: null !== gx && void 0 !== gx ? gx : `${bx}\nCode: ${xx}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Fx,
        canReconnect: zx = !1
      } = Zx.d[Ux], kx = xx === Zx.d.outdatedVersion.code || xx === Zx.d.loadRecaptchaError.code;
      return {
        code: xx,
        name: Ux,
        reason: "" !== Fx ? Fx : null !== gx && void 0 !== gx ? gx : xx === Zx.d.gameOrPluginKick.code ? fx : `Code: ${xx}`,
        canReconnect: zx,
        automaticallyReconnect: (0, Px.p)(xx),
        requiresRefresh: kx
      }
    }
  },
  39519: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      d: () => kx,
      f: () => bx,
      j: () => Px,
      l: () => Fx,
      n: () => zx
    });
    class Zx extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Px(xx) {
      return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
    }
    const Ux = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function bx(xx) {
      var px;
      return xx instanceof WebAssembly.RuntimeError || xx instanceof Zx || Px(xx) && Ux.test(null !== (px = xx.stack) && void 0 !== px ? px : "")
    }

    function Fx(xx, px) {
      if (bx(xx)) throw xx;
      console.error(px, xx)
    }

    function fx(xx, px, gx, Px, Ux) {
      if (px % Px !== 0 || px + gx > xx.byteLength) throw new Zx(`${Ux}: ${gx} bytes at ${px}, ${Px}-aligned, outside ${xx.byteLength} bytes of memory`)
    }

    function zx(xx, px, gx, Zx, Px) {
      return 0 === gx ? null : (fx(px, gx, Zx * xx.BYTES_PER_ELEMENT, xx.BYTES_PER_ELEMENT, Px), new xx(px, gx, Zx))
    }

    function kx(xx, px, gx, Zx, Px) {
      return 0 === px ? null : (fx(xx, px, gx, Zx, Px), new DataView(xx, px, gx))
    }
  },
  39438: (xx, px, gx) => {
    gx.d(px, {
      b: () => Bp,
      d: () => Dp,
      f: () => np,
      i: () => Cp,
      m: () => dp,
      q: () => Yp,
      t: () => Tp,
      x: () => Lp,
      y: () => yp,
      C: () => bp,
      F: () => fp,
      I: () => gp,
      J: () => ap,
      M: () => sp,
      P: () => zp,
      R: () => Np,
      S: () => lp,
      U: () => Hp,
      W: () => wp,
      Y: () => kp,
      $: () => Ip,
      db: () => Kx,
      eb: () => qp,
      fb: () => op,
      mb: () => tx,
      ib: () => Wx
    });
    var Zx = gx(475),
      Px = gx(954),
      Ux = gx(959),
      bx = gx(24),
      Fx = gx(4468),
      fx = gx(1085),
      zx = gx(6082),
      kx = gx(4866),
      sx = gx(4899),
      ax = gx(110),
      wx = gx(825),
      Nx = gx(1025),
      lx = gx(47),
      Ix = gx(1018),
      cx = gx(808),
      vx = gx(1040),
      dx = gx(1163),
      Yx = gx(1012),
      qx = gx(819),
      hx = gx(816),
      nx = gx(6830),
      ox = gx(39445),
      Lx = gx(1233),
      Tx = gx(39452);
    const Cx = 1e4;
    class Hx {
      constructor(xx) {
        var px, gx;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = xx => {
          var px;
          xx.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (px = this.wake) || void 0 === px || px.call(this)
        }, this.onRestored = () => {
          var xx;
          this.restoredSeen = !0, null === (xx = this.wake) || void 0 === xx || xx.call(this)
        };
        const Zx = xx;
        this.target = "function" === typeof(null === Zx || void 0 === Zx ? void 0 : Zx.addEventListener) && "function" === typeof Zx.removeEventListener ? Zx : null, null === (px = this.target) || void 0 === px || px.addEventListener("webglcontextlost", this.onLost), null === (gx = this.target) || void 0 === gx || gx.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const xx = Date.now();
        return new Promise((px => {
          let gx = null;
          const Zx = xx => {
              this.wake = null, null !== gx && clearTimeout(gx), px(xx)
            },
            Px = () => {
              if (this.restoredSeen) return void Zx("restored");
              null !== gx && clearTimeout(gx);
              const px = Date.now() - xx,
                Ux = this.lossSeen ? Cx : 1e3;
              px >= Ux ? Zx(this.lossSeen ? "not_restored" : "no_loss_event") : gx = setTimeout(Px, Ux - px)
            };
          this.wake = Px, Px()
        }))
      }
      stop() {
        var xx, px;
        this.wake = null, null === (xx = this.target) || void 0 === xx || xx.removeEventListener("webglcontextlost", this.onLost), null === (px = this.target) || void 0 === px || px.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
    var Bx = gx(39458),
      ex = gx(36871),
      Xx = gx(39460),
      yx = gx(39469);
    const Dx = "bloxd-webgpuOffAfterLoss",
      Jx = "context:webgl",
      Qx = "probe:threw";

    function Kx(xx) {
      return xx.includes("Web page caused context loss and was blocked")
    }

    function Wx() {
      const xx = document.createElement("canvas");
      let px = "";
      xx.addEventListener("webglcontextcreationerror", (xx => {
        px = xx.statusMessage
      }));
      try {
        var gx, Zx;
        null === (gx = xx.getContext("webgl")) || void 0 === gx || null === (Zx = gx.getExtension("WEBGL_lose_context")) || void 0 === Zx || Zx.loseContext()
      } catch (Px) {
        return String(Px)
      }
      return px
    }

    function tx(xx) {
      let px;
      try {
        px = xx.getContext("webgl", {
          powerPreference: qx.e
        })
      } catch {
        px = null
      }
      if (null === px) return null;
      let gx = null;
      try {
        const xx = px.getParameter(px.MAX_TEXTURE_SIZE);
        gx = "number" === typeof xx && xx > 0 ? xx : null
      } catch {
        gx = null
      }
      try {
        var Zx;
        null === (Zx = px.getExtension("WEBGL_lose_context")) || void 0 === Zx || Zx.loseContext()
      } catch {}
      return gx
    }
    const Ox = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function Vx() {
      return "ios" === (0, ax.getOperatingSystem)() ? "ios" : "other"
    }
    const Mx = "mali_valhall",
      Gx = "mali_bifrost",
      Sx = "adreno_6";
    const ux = new Set(["nvidia_pre_turing"]),
      ix = new Set(["intel_gen7_8"]),
      rx = new Set(["intel_gen11"]);
    const mx = new Set(["powervr_rogue"]);

    function Ex(xx, px, gx) {
      return "android_qualcomm" === xx && px === Sx && "mobileAndroid" === gx ? "adreno6_webgl2" : Ox.has(xx) ? "android_arm" === xx && px === Gx ? "bifrost_webgl2" : "android_arm" === xx && px === Mx && "mobileAndroid" !== gx ? "webgpu_default" : "webgl_default" : null
    }

    function jx(xx) {
      return function(xx) {
        try {
          return xx()
        } catch {
          return null
        }
      }((() => {
        var px, gx, Zx, bx;
        const Fx = null !== (px = null === (gx = xx.info) || void 0 === gx ? void 0 : gx.vendor) && void 0 !== px ? px : "";
        return "windows" === (0, ax.getOperatingSystem)() && "" !== Fx && "intel" !== (0, ax.normaliseGpuVendor)(Fx) ? null : ((0, ax.seedGpuVendor)(Fx), (0, dx.h)() ? "webgl_default" : Ex((0, Px.i)(), function(xx, px, gx) {
          return gx !== Gx || "" !== xx && !(0, Ux.w)(xx, Gx) ? (0, Ux.k)(xx, px) : Gx
        }(Fx, null !== (Zx = null === (bx = xx.info) || void 0 === bx ? void 0 : bx.architecture) && void 0 !== Zx ? Zx : "", (0, Ux.y)()), wx.siteUsed))
      }))
    }

    function Rx() {
      var xx;
      return {
        gpu: null !== (xx = navigator.gpu) && void 0 !== xx ? xx : null,
        webgl2: Xx.e,
        webgl1: () => function(xx) {
          let px, gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox.c;
          try {
            px = xx.getContext("webgl")
          } catch {
            px = null
          }
          if (null === px) return [Jx];
          const Zx = [];
          try {
            for (const Px of gx.extensions) null === px.getExtension(Px) && Zx.push(Px);
            for (const [Px, Ux] of Object.entries(gx.limits)) {
              const xx = px[Px],
                gx = "number" === typeof xx ? px.getParameter(xx) : null;
              ("number" !== typeof gx || gx < Ux) && Zx.push(`limit:${Px}`)
            }
            const xx = px.getShaderPrecisionFormat(px.VERTEX_SHADER, px.HIGH_FLOAT);
            (null === xx || xx.precision < gx.vertexHighFloatBits) && Zx.push("precision:vertex_high_float")
          } catch {
            Zx.push(Qx)
          }
          try {
            var Px;
            null === (Px = px.getExtension("WEBGL_lose_context")) || void 0 === Px || Px.loseContext()
          } catch {}
          return Zx
        }(document.createElement("canvas")),
        webgl1First: () => xp((() => function(xx, px) {
          if ("chrome_os" !== xx) return !1;
          const gx = px();
          return null !== gx && mx.has((0, Ux.o)(gx.vendor, gx.renderer))
        }((0, ax.getOperatingSystem)(), qx.G))),
        offAfterLoss: xx => xp((() => xx ? (0, Ix.E)() : bx.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: Yx.e,
        oldIntelDriver: xx => xp((() => (0, cx.j)(xx))),
        intelGen9: xx => xp((() => (0, cx.w)(xx))),
        storeIntelGen9Verdict: xx => {
          lx.e.setItem(cx.M, xx)
        },
        gpuClassWebGlArm: jx,
        storeGpuClassVerdict: xx => {
          lx.e.setItem(cx.K, xx)
        },
        gpuClassOnWebGl: xx => (0, vx.c)(xx),
        webGlDefaultFamily: xx => {
          var px;
          const gx = (0, Ux.k)(xx.vendor, xx.architecture);
          return function(xx, px) {
            return ix.has(px) || "chrome_os" === xx && rx.has(px)
          }(null !== (px = (0, ax.pageOperatingSystem)()) && void 0 !== px ? px : "other", gx)
        },
        storeWebGlDefaultFamilyVerdict: xx => {
          lx.e.setItem(cx.V, xx)
        },
        override: () => Ax(),
        claimed: () => {
          const xx = pp((0, fx.i)());
          return "webgpu" === xx && (0, dx.h)() ? null : xx
        },
        webGpuSetting: () => {
          if ((0, dx.h)()) return null;
          const xx = lx.e.getItem(Zx.ic);
          return "boolean" === typeof xx ? xx : null
        },
        heldBack: () => vx.e,
        storeHoldbackSpared: xx => {
          lx.e.setItem(cx.H, xx)
        },
        intelGen9OnWebGl: () => vx.f,
        LN: () => xp((() => (0, sx.f)(ax.featureFlags.settings.canUseShaderPacks))),
        windows: () => xp((() => "windows" === (0, ax.getOperatingSystem)())),
        defaultCompatibility: ex.e
      }
    }

    function Ax() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Fx.k)("render") && "webgl1" === (0, Fx.j)("renderer")) return "webgl1";
      const px = [() => new URLSearchParams(window.location.search).get(kx.c), () => lx.e.getItem(kx.g), () => {
        const px = localStorage.getItem(Dx);
        return null !== px && xx && localStorage.removeItem(Dx), "1" === px ? "webgl2" : null
      }];
      for (const gx of px) {
        let xx = null;
        try {
          xx = pp(gx())
        } catch {}
        if (null !== xx) return xx
      }
      return null
    }

    function xp(xx) {
      try {
        return xx()
      } catch {
        return !1
      }
    }

    function pp(xx) {
      return "lite" === xx ? "webgpu" : "webgl2" === xx || "babylon" === xx ? "webgl" : null
    }

    function gp(xx) {
      return "none" === xx || "compatibility_mode" === xx
    }
    async function Zp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rx();
      const px = await async function(xx) {
        const px = Up(xx),
          {
            source: gx
          } = px,
          Zx = !px.asked,
          Px = "gpu" in px && px.heldBack,
          bx = function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Px && !gp(xx) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: gx
            } : {
              reason: xx,
              adapter: px,
              source: gx
            }
          };
        if (!("gpu" in px)) return bx(px.refused);
        let Fx;
        try {
          Fx = await (0, Lx.k)((0, hx.q)(px.gpu, {
            compatibility: Pp(xx, px)
          }), ep, `requestAdapter didn't settle in ${ep/1e3} s`)
        } catch {
          return bx("adapter_error")
        }
        if ("string" === typeof Fx) return bx(Fx);
        const {
          adapter: fx,
          compatibility: zx
        } = Fx, kx = (0, hx.c)(fx);
        if ((0, hx.k)(fx)) return bx("software_adapter", kx);
        const sx = xx.windows() && function(xx) {
          return ux.has((0, Ux.k)(xx.vendor, xx.architecture))
        }(kx);
        if (xx.storeHoldbackSpared(sx), Px && !sx) return bx("webgl_holdback");
        const ax = xx.intelGen9(fx);
        xx.storeIntelGen9Verdict(ax);
        const wx = ax ? null : xx.gpuClassWebGlArm(fx);
        xx.storeGpuClassVerdict(null !== wx && void 0 !== wx && wx);
        const Nx = xx.webGlDefaultFamily(kx);
        if (xx.storeWebGlDefaultFamilyVerdict(Nx), Zx && xx.oldIntelDriver(fx)) return bx("old_intel_driver", kx);
        if ("default" === gx && ax && xx.intelGen9OnWebGl()) return bx("intel_gen9", kx);
        if ("default" === gx && null !== wx && xx.gpuClassOnWebGl(wx)) return bx("gpu_class_webgl", kx);
        if ("default" === gx && Nx) return bx("gpu_wasm_arm", kx);
        return bx(zx ? "compatibility_mode" : "none", kx)
      }(xx);
      if (gp(px.reason)) return {
        backend: "webgpu",
        ...px
      };
      const gx = "webgl1" === xx.override(),
        Zx = "not_requested" === px.reason && ("override" === px.source || "claim" === px.source),
        Px = !gx && !Zx && xx.webgl1First();
      if (!gx && !Px && xx.webgl2()) return {
        backend: "webgl",
        ...px
      };
      const bx = xx.webgl1();
      return 0 === bx.length ? {
        backend: "webgl1",
        ...px
      } : Px && xx.webgl2() ? {
        backend: "webgl",
        ...px
      } : {
        missing: bx
      }
    }

    function Pp(xx, px) {
      let {
        source: gx
      } = px;
      return "pack" === gx || "claim" === gx ? void 0 : (0, ex.k)(gx, xx.defaultCompatibility)
    }

    function Up(xx) {
      const px = xx.override(),
        gx = xx.webGpuSetting(),
        Zx = null === px && !0 !== gx && xx.LN(),
        Px = null !== px || null !== gx || Zx ? null : xx.claimed(),
        Ux = null !== px ? "override" : !0 === gx ? "setting" : Zx ? "pack" : !1 === gx ? "setting" : null !== Px ? "claim" : "default",
        bx = function(xx) {
          return "override" === xx || "setting" === xx
        }(Ux);
      if ("webgl" === px || "webgl1" === px || "webgl" === Px || "setting" === Ux && !1 === gx) return {
        source: Ux,
        asked: bx,
        refused: "not_requested"
      };
      if (!xx.gpu) return {
        source: Ux,
        asked: bx,
        refused: "no_webgpu_api"
      };
      const Fx = "default" === Ux && xx.heldBack();
      if (Fx && !xx.windows()) return {
        source: Ux,
        asked: bx,
        refused: "webgl_holdback"
      };
      const fx = bx ? null : xx.offAfterLoss("pack" === Ux) ? "off_after_loss" : xx.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== fx ? {
        source: Ux,
        asked: bx,
        refused: Fx ? "webgl_holdback" : fx
      } : {
        source: Ux,
        asked: bx,
        heldBack: Fx,
        gpu: xx.gpu
      }
    }

    function bp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...Rx(),
          override: () => Ax(!1)
        },
        px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ax.isWebKit,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vx;
      try {
        if (!px()) return !1;
        const Zx = Up(xx);
        if (!("gpu" in Zx) || Zx.heldBack) return !1;
        const Px = "default" === Zx.source ? Ex(gx(), "apple", wx.siteUsed) : null;
        return null === Px || !xx.gpuClassOnWebGl(Px)
      } catch (Zx) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Zx), !1
      }
    }
    let Fp = !1;
    async function fp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rx();
      if (null === xx) return null;
      const gx = await Zp(px);
      return Fp = !("missing" in gx) && "webgpu" === gx.backend && "claim" === gx.source, "missing" in gx ? gx : {
        ...gx,
        load: xx[gx.backend]
      }
    }
    async function zp(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rx().gpu,
        Zx = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== xx.backend) return !1;
      const Px = vp(xx, px, "indirectDraws", "off", "on");
      if (null !== Px) return Px;
      if (null !== xx.adapter && (0, cx.z)(xx.adapter, Zx)) return !0;
      if (null === gx) return !1;
      try {
        var Ux;
        const xx = await (0, Lx.k)(gx.requestAdapter({
          powerPreference: "low-power"
        }).then((async xx => (null !== xx && await (0, hx.g)(xx), xx))), ep, `the low-power requestAdapter didn't settle in ${ep/1e3} s`);
        return (0, cx.z)(null !== (Ux = null === xx || void 0 === xx ? void 0 : xx.info) && void 0 !== Ux ? Ux : {}, Zx)
      } catch (bx) {
        return bx instanceof Lx.c
      }
    }

    function kp(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ax.pageOperatingSystem)();
      if ("webgpu" !== xx.backend) return !1;
      const Px = vp(xx, px, "terrainFetch", "texture", "storage");
      return null !== Px ? Px : null !== xx.adapter && ((0, cx.r)(xx.adapter, gx) || (0, cx.q)(xx.adapter, Zx))
    }

    function sp(xx, px) {
      if ("webgpu" !== xx.backend) return !1;
      const gx = vp(xx, px, "skyOrder", "early", "last");
      return null !== gx ? gx : null !== xx.adapter && (0, Ux.k)(xx.adapter.vendor, xx.adapter.architecture) === Mx
    }

    function ap(xx, px) {
      if ("webgpu" !== xx.backend) return !1;
      const gx = vp(xx, px, "uploadCopies", "off", "on");
      return null !== gx ? gx : null !== xx.adapter && "powervr_rogue" === (0, Ux.k)(xx.adapter.vendor, xx.adapter.architecture)
    }

    function wp(xx, px, gx) {
      if ("webgpu" !== xx.backend) return !1;
      const Zx = vp(xx, px, "sceneDepth", "off", "on");
      return null !== Zx ? Zx : null !== xx.adapter && (0, cx.v)(xx.adapter, gx)
    }

    function Np(xx, px) {
      return "webgl" === xx.backend ? vp(xx, px, "instancedTerrain", "1", "0") : null
    }

    function lp(xx, px) {
      return "webgl" === xx.backend ? vp(xx, px, "lifeformFold", "1", "0") : null
    }

    function Ip(xx, px) {
      return "webgpu" !== xx.backend || px && (null === xx.adapter || !(0, Ix.G)(xx.adapter))
    }

    function cp(xx, px, gx, Zx) {
      const Px = new URLSearchParams(px).get(gx),
        Ux = null !== Px && void 0 !== Px ? Px : null === xx ? null : (0, fx.f)(gx);
      return null !== Ux && Zx(Ux) ? (Fp ||= null === Px && "webgpu" === (null === xx || void 0 === xx ? void 0 : xx.backend), Ux) : null
    }

    function vp(xx, px, gx, Zx, Px) {
      const Ux = cp(xx, px, gx, (xx => xx === Zx || xx === Px));
      return null === Ux ? null : Ux === Zx
    }

    function dp(xx) {
      return null !== xx && "missing" in xx
    }

    function Yp(xx) {
      return 1 === xx.missing.length && xx.missing[0] === Jx
    }

    function qp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !op(),
        gx = arguments.length > 2 ? arguments[2] : void 0;
      return px ? function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bx.e,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Zx = "start_failed" === xx || "pipeline_failed" === xx,
            Px = (0, yx.k)(xx, gx),
            Ux = px.turnOffWebGpuAfterDeviceLoss(Zx ? "visible" : (0, Ix.m)((0, Nx.k)()), Zx, Px);
          return Fp && (0, fx.s)("webgpuLoss"), px.isWebGpuOffAfterLoss() && "webgpu" === pp(lx.e.getItem(kx.g)) && lx.e.removeItem(kx.g), (0, Fx.k)("webgpuloss") && (0, zx.b)((px => {
            var gx;
            px.noteWebGpuLoss("wasm", Ux ? xx : `${xx}, which storage didn't keep`, null !== (gx = Px.message) && void 0 !== gx ? gx : null)
          })), Ux
        } catch {
          return !1
        }
      }(xx, bx.e, gx) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const hp = "framePacing";

    function np(xx, px) {
      const gx = cp("webgpu" === (null === px || void 0 === px ? void 0 : px.backend) ? px : null, xx, hp, (xx => /^\d{1,9}$/.test(xx)));
      return null === gx ? void 0 : Number(gx)
    }

    function op() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === pp(new URLSearchParams(xx).get(kx.c))
      } catch {
        return !1
      }
    }

    function Lp(xx) {
      return !!Tp(xx) || xx instanceof Error && !(xx instanceof WebAssembly.RuntimeError) && xx.message.startsWith(`${nx.p.RenderSurfaceUnusable}:`)
    }

    function Tp(xx) {
      const {
        name: px,
        message: gx
      } = null !== xx && void 0 !== xx ? xx : {};
      return "InvalidStateError" === px && "string" === typeof gx && gx.startsWith("GPUDevice.")
    }

    function Cp(xx) {
      const px = xx;
      return "function" === typeof px.obx && "function" === typeof px.Cbx ? px : null
    }

    function Hp(xx) {
      return "function" === typeof xx.Yc ? xx : null
    }
    const Bp = "openRenderer";
    const ep = 5e3,
      Xp = 15e3;
    async function yp(xx, px, gx, Zx, Px, Ux) {
      const bx = () => (0, Lx.k)(function(xx, px, gx, Zx, Px, Ux) {
          const bx = (0, Tx.g)(xx, px, (() => xx.Yc(gx, Zx, Px, Ux.indirectHangs, Ux.storagePullBreaks, Ux.splitPassBreaks, Ux.earlySky, Ux.instancedTerrain, Ux.cellLight, Ux.framesAhead, Ux.webGpuRestores, Ux.bufferCopiesCrash, Ux.khrWarmLinks, Ux.heldFrames, Ux.lifeformFold, Ux.underwaterTwins))),
            {
              firstVertex: Fx
            } = Ux;
          return void 0 === Fx ? bx : bx.then((xx => ((0, Bx.b)(gx, Fx), xx)))
        }(xx, px, gx, Zx, Px, Ux), Xp, `${nx.p.RenderSurfaceUnusable}: the renderer didn't open in ${Xp/1e3} s`, Jp),
        Fx = new Hx(gx);
      try {
        return await bx()
      } catch (fx) {
        if (! function(xx) {
            return xx instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(xx.message)
          }(fx)) throw fx;
        const xx = await Fx.waitForRestore();
        if ("restored" !== xx) throw fx.message += "not_restored" === xx ? `; not restored in ${Cx/1e3} s` : "; no loss event", fx;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await bx()
      } finally {
        Fx.stop()
      }
    }
    async function Dp(xx, px, gx, Zx, Px, Ux) {
      if ("function" !== typeof xx.SFx) throw new Error("this core has no set_renderer");
      const bx = await yp(px, Bp, gx, Px, Zx, Ux);
      try {
        xx.SFx(bx)
      } catch (Fx) {
        throw Jp(bx), Fx
      }
    }

    function Jp(xx) {
      try {
        xx.free()
      } catch {}
    }
  },
  39628: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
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
  39507: (xx, px, gx) => {
    gx.d(px, {
      c: () => Nx,
      d: () => lx,
      f: () => ax,
      i: () => sx
    });
    const Zx = 2e3,
      Px = "unavailable";
    let Ux = () => Promise.resolve().then((() => gx(2219))),
      bx = null,
      Fx = null,
      fx = zx();

    function zx() {
      let xx = () => {};
      return {
        promise: new Promise((px => {
          xx = () => {
            px(null)
          }
        })),
        resolve: xx
      }
    }

    function kx() {
      if (null === bx) {
        const xx = Ux();
        bx = xx, xx.then((px => {
          bx === xx && (Fx = px)
        }), (() => {
          bx === xx && (bx = null)
        }))
      }
      return bx
    }

    function sx() {
      kx().catch((() => {}))
    }

    function ax() {
      fx.resolve()
    }

    function wx(xx, px, gx, Zx) {
      if (null === xx) return {
        errorKind: px,
        fingerprint: Px,
        dedupe: `${px}|${Zx}`
      };
      const {
        fingerprint: Ux
      } = xx.clientErrorKey(px, gx, Zx);
      return {
        errorKind: px,
        fingerprint: Ux,
        dedupe: Ux
      }
    }

    function Nx(xx, px, gx, Zx) {
      return null === Fx ? Zx ? (sx(), wx(null, xx, px, gx)) : null : wx(Fx, xx, px, gx)
    }
    async function lx(xx, px, gx) {
      let Px;
      const Ux = new Promise((xx => {
        Px = setTimeout((() => {
          xx(null)
        }), Zx)
      }));
      try {
        return wx(await Promise.race([kx(), Ux, fx.promise]), xx, px, gx)
      } catch {
        return wx(null, xx, px, gx)
      } finally {
        clearTimeout(Px)
      }
    }
  },
  39504: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BUILT_IN_ANIMATIONS_SITE: () => pp,
      CAMERA_DIRECTOR_SITE: () => Fp,
      CORE_ERRORS_SITE: () => Sx,
      EVENT_OVERFLOW_SITE: () => xp,
      FIRST_VIEW_SITE: () => Pp,
      GraphicsLostError: () => bg,
      JOIN_SITE: () => ix,
      LEAVE_SITE: () => rx,
      MAIN_THREAD_SITE: () => Up,
      MODEL_FEED_SITE: () => mx,
      MODEL_POOL_SITE: () => Ex,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => kp,
      NON_FATAL_REPORTS_PER_SESSION: () => Bp,
      PREVIEW_ANIMATIONS_SITE: () => Ax,
      RENDER_RELOAD_SITE: () => Rx,
      REQUEST_DEVICE_SITE: () => bp,
      TEXTURE_NAMES_SITE: () => jx,
      TEXTURE_PACK_FEED_SITE: () => gp,
      TEXTURE_PACK_SWAP_SITE: () => Zp,
      TurnstilePageError: () => cg,
      WASM_LOAD_SITE: () => ux,
      countRenderLost: () => xZ,
      crashError: () => Qp,
      crashReportsSettled: () => rp,
      deviceLossFields: () => Ap,
      deviceLossWords: () => Eg,
      flushCrashReports: () => Sp,
      joinFailureCode: () => vg,
      loadRecoveryCode: () => sg,
      lokiTransport: () => wp,
      modelFailureCode: () => Lg,
      readTrap: () => gg,
      renderLoss: () => Ag,
      renderReloadMessage: () => jg,
      reportCameraDirectorFault: () => ug,
      reportCoreErrors: () => jp,
      reportCrash: () => Kp,
      reportDataLoadFailure: () => bZ,
      reportDisconnect: () => ng,
      reportDroppedRequiredLimits: () => wg,
      reportEventOverflow: () => yg,
      reportFirstViewNoTerrain: () => Og,
      reportFirstViewUnshown: () => Vg,
      reportLightFault: () => Qg,
      reportLoadRecovery: () => ag,
      reportLoadReload: () => lg,
      reportMainStall: () => Mg,
      reportMemoryShed: () => Wg,
      reportModelFailure: () => Tg,
      reportModelPoolFailure: () => Cg,
      reportModelsModuleRetry: () => Hg,
      reportNoBackendRetry: () => zg,
      reportPageJoinFailure: () => Yg,
      reportReconnectGaveUp: () => og,
      reportRenderRecovery: () => Vp,
      reportRenderReload: () => ZZ,
      reportReplayFault: () => Sg,
      reportStaleBuildReload: () => fZ,
      reportStoppedCore: () => Pg,
      reportTerrainTextureFailure: () => PZ,
      reportTexturePackFeedLoadFailure: () => eg,
      reportTexturePackKeptOut: () => Xg,
      reportUnstreamedCoreLoad: () => Ig,
      reportUnusedSeat: () => hg,
      reportWorkerLost: () => Dg,
      reportWorkerStartTimeout: () => Gg,
      reportWorldgenGaveUp: () => Kg,
      reportWorldgenLoadFailure: () => Bg,
      reportWorldgenWorkerLost: () => Jg,
      resetCrashReports: () => mp,
      setCrashAdPreload: () => hp,
      setCrashBackend: () => qp,
      setCrashScreen: () => vp,
      setCrashTransport: () => Ip,
      showCrash: () => Zg,
      showJoinFailure: () => dg,
      showUnsupported: () => Fg,
      unknownSkyWords: () => Ep,
      unsupportedCrashScreen: () => fg,
      warmCrashCounts: () => tp
    });
    var Zx = gx(775),
      Px = gx(133),
      Ux = gx(888),
      bx = gx(1626),
      Fx = gx(1551),
      fx = gx(2239),
      zx = gx(959),
      kx = gx(2237),
      sx = gx(5787),
      ax = gx(39507),
      wx = gx(6824),
      Nx = gx(39509),
      lx = gx(36750),
      Ix = gx(3085),
      cx = gx(36745),
      vx = gx(5950),
      dx = gx(825),
      Yx = gx(819),
      qx = gx(3093),
      hx = gx(8568),
      nx = gx(1233),
      ox = gx(39516),
      Lx = gx(39539),
      Tx = gx(39550),
      Cx = gx(39558),
      Hx = gx(39561),
      Bx = gx(39492),
      ex = gx(3027),
      Xx = gx(3032),
      yx = gx(39601),
      Dx = gx(39546),
      Jx = gx(39619),
      Qx = gx(39630),
      Kx = gx(1046),
      Wx = gx(5277),
      tx = gx(39174),
      Ox = gx(39452),
      Vx = gx(39188),
      Mx = gx(39633);
    const Gx = "[bloxd-wasm-client]",
      Sx = "coreErrors",
      ux = "wasmLoad",
      ix = "join",
      rx = "leave",
      mx = "modelFeed",
      Ex = "modelWorkerPool",
      jx = "textureNames",
      Rx = "renderReload",
      Ax = "previewAnimations",
      xp = "eventOverflow",
      pp = "builtInAnimations",
      gp = "texturePackFeed",
      Zp = "texturePackSwap",
      Pp = "firstView",
      Up = "mainThread",
      bp = "requestDevice",
      Fp = "cameraDirector",
      fp = 300,
      zp = 64,
      kp = 8;
    let sp = 0;
    const ap = new Set,
      wp = (xx, px) => {
        const gx = np[xx.kind],
          Zx = {
            backend: dp,
            adPreload: Yp
          };
        if (null === gx) return void Np(xx, px, Zx, null);
        const Px = (0, ax.c)(gx, xx.message, xx.code, xx.fatal);
        null === Px ? Gp("Loki", (async () => {
          Np(xx, px, Zx, await (0, ax.d)(gx, xx.message, xx.code))
        })) : Np(xx, px, Zx, Px)
      };

    function Np(xx, px, gx, Zx) {
      let {
        backend: Px,
        adPreload: Ux
      } = gx;
      const {
        kind: bx,
        code: fx,
        site: zx,
        fatal: sx,
        details: ax
      } = xx;
      if (!sx)
        if (null === Zx || (0, kx.b)(Zx.errorKind) || ap.has(Zx.dedupe)) {
          if (sp >= kp) return;
          sp++
        } else ap.add(Zx.dedupe);
      const wx = {
        ...ax,
        kind: bx,
        code: fx,
        site: zx,
        fatal: String(sx),
        backend: Px
      };
      Ux && (wx.adPreload = "true"), null !== Zx && (wx.errorKind = Zx.errorKind, wx.fingerprint = Zx.fingerprint), px instanceof Error && "string" === typeof px.stack && (wx.causeStack = px.stack.slice(0, 2e3)), (0, Fx.Jl)(Qp(xx, px), wx)
    }
    let lp = wp;

    function Ip(xx) {
      const px = lp;
      return lp = xx, px
    }
    let cp = () => {};

    function vp(xx) {
      const px = cp;
      return cp = xx, px
    }
    let dp = "unpicked",
      Yp = !1;

    function qp(xx) {
      dp = xx
    }

    function hp(xx) {
      Yp = xx
    }
    const np = {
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
      op = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Lp = new Set(["unstreamedLoad"]),
      Tp = new Set(["linkCensus", "linksReadAfterView"]);

    function Cp(xx) {
      return Tp.has(xx) || Lp.has(xx)
    }
    let Hp = !1;
    const Bp = 20,
      ep = new Map;
    let Xp = 0,
      yp = 0;
    const Dp = new Set,
      Jp = new Set;

    function Qp(xx, px) {
      const gx = Object.assign(new Error(`${xx.code}: ${xx.message}`), {
        name: "WasmClientCrash",
        cause: null !== px && void 0 !== px ? px : void 0
      });
      return px instanceof Error && px.stack && (gx.stack = px.stack), gx
    }

    function Kp(xx) {
      var px, Zx;
      const {
        kind: Px,
        code: Ux,
        site: bx,
        fatal: Fx,
        message: zx,
        error: kx
      } = xx, sx = !1 !== xx.toTransport && !Lp.has(Px), ax = !Fx && sx && !Tp.has(Px), wx = {
        kind: Px,
        code: Ux,
        site: bx,
        fatal: Fx,
        message: zx,
        details: null !== (px = xx.details) && void 0 !== px ? px : {}
      }, Nx = `${Ux}@${bx}${void 0===xx.instance?"":`#${xx.instance}`}${Fx?"!":""}`, lx = (null !== (Zx = ep.get(Nx)) && void 0 !== Zx ? Zx : 0) + 1;
      if (ep.set(Nx, lx), 1 === lx && (Cp(Px) || Mp((() => {
          const px = xx.countAs;
          void 0 === px || Dp.has(px.errorKind) ? (0, fx.m)(Px, Ux, zx) : (0, fx.i)(px.errorKind, px.code, `${px.error.name}: ${px.error.message}`)
        }))), void 0 !== xx.countAs && 1 === lx && Op(xx.countAs), lx > 1 ? 0 === (lx & lx - 1) && Mp((() => {
          console.warn(`${Gx} ${Ux} at ${bx} reported ${lx} times`)
        })) : ax && Xp >= Bp ? Mp((() => {
          console.warn(`${Gx} ${Px} ${Ux} at ${bx}: ${zx} (not sent: the session's ${Bp} went)`, wx.details, null !== kx && void 0 !== kx ? kx : "")
        })) : (ax && Xp++, function(xx, px, Zx, Px) {
          var Ux, bx;
          const {
            kind: Fx,
            code: zx,
            site: kx,
            fatal: sx,
            message: ax,
            details: wx
          } = xx;
          Mp((() => {
            (sx ? console.error : console.warn)(`${Gx} ${Fx} ${zx} at ${kx}: ${ax}`, wx, null !== px && void 0 !== px ? px : "")
          }));
          const Nx = op[Fx],
            lx = null !== (Ux = null !== (bx = np[Fx]) && void 0 !== bx ? bx : Nx) && void 0 !== Ux ? Ux : null;
          Px || null === lx || Wp((async () => {
            const {
              reportCappedWasmFailure: px,
              reportUncappedWasmFailure: Zx,
              reportWasmFailure: Px
            } = await gx.e(238).then((() => gx(36737))), Ux = Tp.has(Fx) ? Zx : void 0 === Nx ? Px : px, bx = function(xx) {
              let {
                kind: px,
                site: gx,
                fatal: Zx,
                details: Px
              } = xx;
              if ("crash" !== px) return;
              return {
                ...Px,
                site: gx,
                fatal: String(Zx)
              }
            }(xx), kx = () => {
              void 0 === bx ? Ux(lx, ax, zx) : Ux(lx, ax, zx, bx)
            };
            Cp(Fx) ? (0, fx.d)(kx) : kx()
          }));
          Zx && Mp((() => {
            lp(xx, px)
          }))
        }(wx, kx, sx, void 0 !== xx.countAs)), Fx) {
        var Ix;
        const px = null !== (Ix = xx.screen) && void 0 !== Ix ? Ix : {
          text: (0, Qx.f)(wx, !0),
          reload: !0,
          stillBlocked: null
        };
        Mp((() => {
          cp(px)
        }))
      }
      return wx
    }

    function Wp(xx) {
      Gp("counts", (async () => {
        const {
          peekVisitSessionId: px
        } = await Promise.resolve().then((() => gx(1061)));
        null !== px() && (await xx(), Hp = !0)
      }))
    }

    function tp() {
      Promise.all([Promise.resolve().then((() => gx(1061))), gx.e(238).then((() => gx(36737)))]).catch((xx => {
        console.warn(`${Gx} the counts' modules didn't load ahead`, xx)
      }))
    }

    function Op(xx) {
      Dp.has(xx.errorKind) || (Dp.add(xx.errorKind), Wp((async () => {
        const {
          reportClientError: px
        } = await Promise.resolve().then((() => gx(2215)));
        px(xx.errorKind, xx.error, xx.code, !0, void 0, xx.fields)
      })))
    }

    function Vp(xx, px) {
      Gp("render_lost", (async () => {
        const [{
          reportClientError: Zx
        }, {
          CAPPED_COUNTS_VISIT_CAP: Px
        }] = await Promise.all([Promise.resolve().then((() => gx(2215))), gx.e(238).then((() => gx(36737)))]);
        Zx("render_lost", px, xx, !0, Px)
      }))
    }

    function Mp(xx) {
      try {
        xx()
      } catch (px) {
        try {
          console.warn(`${Gx} could not send a report`, px)
        } catch {}
      }
    }

    function Gp(xx, px) {
      try {
        const gx = px().catch((px => {
          console.warn(`${Gx} could not send the report to ${xx}`, px)
        })).finally((() => {
          Jp.delete(gx)
        }));
        Jp.add(gx)
      } catch (gx) {
        console.warn(`${Gx} could not send the report to ${xx}`, gx)
      }
    }
    async function Sp(xx) {
      let px;
      (0, ax.f)();
      const gx = new Promise((gx => {
        px = setTimeout(gx, xx)
      }));
      await Promise.race([ip(), gx]), clearTimeout(px)
    }
    async function ip() {
      if (await Promise.allSettled([...Jp]), Hp) try {
        const {
          flushClientAnalyticsEvents: xx
        } = await Promise.resolve().then((() => gx(1829)));
        await xx()
      } catch (xx) {
        console.warn(`${Gx} could not send the counts`, xx)
      }
    }
    async function rp() {
      for (; Jp.size > 0;) await Promise.allSettled([...Jp])
    }

    function mp() {
      ep.clear(), Xp = 0, Hp = !1, sp = 0, ap.clear(), yp = 0, Dp.clear(), (0, Nx.x)()
    }

    function Ep(xx) {
      const px = "object" === typeof xx && null !== xx ? xx.type : xx;
      return "string" !== typeof px ? "sky not named" : `sky ${JSON.stringify(Array.from(px).slice(0,zp).join(""))}`
    }

    function jp(xx, px, gx, Zx) {
      yp += px;
      for (const {
          code: Fx,
          detail: fx
        }
        of xx) {
        var Px, Ux, bx;
        const xx = (0, wx.me)(Fx),
          px = (0, Nx.k)(Fx, fx),
          zx = (0, Nx.o)(Fx, fx),
          kx = px ? "CORE-RenderLinkPending" : null !== zx ? (0, Nx.m)(zx) : `CORE-${xx}`,
          sx = (0, Nx.d)(Fx, fx),
          ax = null === Zx || void 0 === Zx ? void 0 : Zx(Fx, fx),
          Ix = void 0 !== (null === sx || void 0 === sx ? void 0 : sx.gpuDetails),
          cx = Ix ? null === (Px = (0, Yx.C)()) || void 0 === Px ? void 0 : Px.renderer : void 0,
          vx = Ix ? ` ${(0,Nx.s)()}` : "",
          dx = Array.from([cx && `gpu ${(0,lx.b)(cx)}`, ax].filter(Boolean).join("; ")).slice(0, fp).join(""),
          qx = `core error ${xx}${null!==(Ux=null===sx||void 0===sx?void 0:sx.words)&&void 0!==Ux?Ux:""}${vx}${dx?`: ${dx}`:""}`,
          hx = {
            errorCode: String(Fx),
            detail: String(fx),
            droppedBefore: String(yp),
            wasmBuild: gx.wasm,
            clientVersion: gx.client,
            ...null === sx || void 0 === sx ? void 0 : sx.gpuDetails,
            ...Ap(Fx, fx)
          };
        null !== sx && (0, Nx.v)(sx) ? Mp((() => {
          console.warn(`${Gx} coreError ${kx}: ${qx} (not sent: the session's render warnings of its kind went)`, hx)
        })) : Rp(Fx) ? Mp((() => {
          console.warn(`${Gx} coreError ${kx}: ${qx} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, hx)
        })) : Kp({
          kind: px || "recovered" === zx ? "recovered" : pg(Fx, fx),
          code: kx,
          site: Sx,
          fatal: !1,
          message: qx,
          details: hx,
          instance: null !== (bx = null === sx || void 0 === sx ? void 0 : sx.instance) && void 0 !== bx ? bx : xg(Fx, fx)
        })
      }
    }

    function Rp(xx) {
      if (xx !== wx.P.AudioUnknownSound && xx !== wx.P.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: px,
        lobbyName: gx
      } = (0, bx.c)();
      return null !== px && (!!(0, Zx.l)(px) || xx === wx.P.AudioUnknownSound && (0, Px.f)(px, gx))
    }

    function Ap(xx, px) {
      if (xx !== wx.P.RenderDeviceLost) return;
      const gx = px >>> wx.T.LINKS_IN_FLIGHT_SHIFT & wx.T.LINKS_IN_FLIGHT_MAX,
        Zx = px >>> wx.T.OLDEST_LINK_SHIFT & wx.T.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(gx),
        oldestLinkMs: String(Zx * wx.T.OLDEST_LINK_UNIT_MS)
      }
    }

    function xg(xx, px) {
      return xx === wx.P.RenderDeviceLost && 0 !== (px & wx.T.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function pg(xx, px) {
      return xx === wx.P.JobsHeapGaveUp ? "meshHeap" : (0, Nx.l)(xx, px) ? "linksReadAfterView" : (0, Nx.g)(xx, px) ? "linkCensus" : "coreError"
    }

    function gg(xx) {
      return (0, tx.i)(xx instanceof Ox.e ? xx.trap : xx, ex.C, ex.fb)
    }

    function Zg(xx, px, gx) {
      return Ug(xx, px, gx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Pg(xx, px, gx) {
      return Ug(xx, px, gx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Ug(xx, px, gx, Zx, Px) {
      let {
        memoryDetails: Ux = {},
        memoryStep: bx
      } = Zx;
      const {
        code: Fx,
        details: fx,
        message: zx
      } = (0, ox.M)(xx, px), kx = [];
      Object.assign(fx, (0, Vx.g)(xx.error)), null !== gx && (fx.trapKind = gx.kind, null !== gx.panic && (fx.panic = (0, tx.h)(gx.panic)), gx.refusedBytes > 0 && (fx.refusedAllocation = String(gx.refusedBytes)), kx.push((0, tx.k)(gx.kind, gx.refusedBytes))), void 0 !== bx && kx.push(`memory=${bx}`);
      const sx = xx.error instanceof bg;
      return sx && (0, Kx.A)(), Kp({
        kind: "crash",
        code: Fx,
        site: xx.site,
        fatal: Px,
        message: [...kx, zx].join("; "),
        details: {
          ...fx,
          ...Ux,
          ...void 0 === bx ? {} : {
            memoryStep: bx
          }
        },
        error: xx.error,
        screen: sx ? fg("graphicsLost") : void 0
      })
    }
    class bg extends Error {}

    function Fg(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== xx && (0, Kx.A)(), Kp({
        kind: "unsupported",
        code: px,
        site: ux,
        fatal: !0,
        message: gx,
        details: {
          ...Zx,
          cause: xx,
          status: px
        },
        screen: fg(xx)
      })
    }

    function fg(xx) {
      const px = (0, Ux.q)(dx.siteUsed),
        gx = (0, Qx.r)(xx, px),
        Zx = "noContext" === xx || "graphicsLost" === xx ? (0, Qx.o)(xx, px) : null;
      return {
        text: gx,
        reload: "general:tryAgain" === gx.confirm,
        stillBlocked: Zx
      }
    }

    function zg(xx, px, gx) {
      return Kp({
        kind: "recovered",
        code: "reprobed" === xx ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: ux,
        fatal: !1,
        message: gx,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: px,
          step: xx
        }
      })
    }
    const kg = 9;

    function sg(xx) {
      const px = "recovered" === xx.outcome ? "recovered" : "gave_up",
        gx = "load" === xx.step ? `wasm_load_${px}${xx.oom?"_oom":""}` : `no_context_${px}`;
      return "recovered" === xx.outcome ? `${gx}_t${Math.min(xx.tries,kg)}` : "load" === xx.step ? `${gx}_${xx.stage}` : gx
    }

    function ag(xx) {
      const {
        step: px,
        outcome: gx,
        tries: Zx,
        detail: Px,
        details: Ux = {}
      } = xx, bx = "load" === xx.step ? {
        stage: xx.stage,
        ...xx.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Kp({
        kind: "recovered",
        code: sg(xx),
        site: ux,
        fatal: !1,
        message: Px,
        details: {
          ...Ux,
          step: px,
          outcome: gx,
          tries: String(Zx),
          ...bx
        }
      })
    }

    function wg(xx) {
      return Kp({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: bp,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: xx.join(",")
        }
      })
    }
    const Ng = "reload=wasm";

    function lg(xx, px, gx) {
      return Kp({
        kind: "unsupported",
        code: px,
        site: ux,
        fatal: !1,
        message: [Ng, gx].join("; "),
        details: {
          cause: xx,
          status: px,
          fallback: "wasmReload"
        }
      })
    }

    function Ig() {
      const {
        code: xx,
        message: px
      } = Wx.d;
      return Kp({
        kind: "unstreamedLoad",
        code: xx,
        site: ux,
        fatal: !1,
        message: px
      })
    }
    class cg extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function vg(xx) {
      return xx instanceof Cx.q ? 0 === xx.code ? "JOIN-matchmake" : `JOIN-${xx.code}` : xx instanceof Cx.e ? 0 === xx.code ? `JOIN-${xx.stage}` : `JOIN-${xx.stage}-${xx.code}` : xx instanceof Tx.c ? "JOIN-gameCode" : xx instanceof cg ? "JOIN-turnstilePage" : xx instanceof Cx.B ? "JOIN-trafficCheck" : xx instanceof hx.f ? "JOIN-timeout" : "JOIN-network"
    }

    function dg(xx, px) {
      const gx = (0, Vx.m)(xx),
        Zx = {
          wasmBuild: px.wasm,
          clientVersion: px.client
        },
        Px = xx instanceof cg ? {
          text: (0, Qx.p)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Ux = (0, Hx.c)(xx),
        bx = "expected" !== Ux;
      return Kp({
        kind: "join",
        code: vg(xx),
        site: ix,
        fatal: !0,
        message: gx,
        details: Zx,
        error: xx,
        screen: Px,
        toTransport: bx,
        instance: Ux
      })
    }

    function Yg(xx, px, gx) {
      var Zx;
      const Px = (0, Hx.c)(xx),
        Ux = {
          cause: (xx instanceof Cx.e || xx instanceof Cx.q) && null !== (Zx = xx.serverText) && void 0 !== Zx ? Zx : "",
          sinceJoinStart: (0, qx.e)(gx.sinceJoinStartMs),
          game: gx.game,
          ...(0, qx.l)(),
          wasmBuild: px.wasm,
          clientVersion: px.client
        };
      return Kp({
        kind: "pageJoin",
        code: vg(xx),
        site: ix,
        fatal: !1,
        message: (0, Vx.m)(xx),
        details: Ux,
        error: xx,
        toTransport: "unrecognised" === Px,
        instance: Px
      })
    }
    const qg = {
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

    function hg(xx, px) {
      let {
        unused: gx,
        answered: Zx,
        iW: Px
      } = xx;
      const {
        code: Ux,
        message: bx
      } = qg[gx], Fx = {
        unused: gx,
        answered: String(Zx),
        iW: String(Px),
        wasmBuild: px.wasm,
        clientVersion: px.client
      };
      return Kp({
        kind: "seat",
        code: Ux,
        site: ix,
        fatal: !1,
        message: bx,
        details: Fx
      })
    }

    function ng(xx, px, gx) {
      var Zx;
      let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Zx = xx.name) && void 0 !== Zx ? Zx : String(xx.code);
      const Ux = {
          closeCode: String(xx.code),
          recognised: String(null !== xx.name),
          closeReason: gx.closeReason,
          sinceJoined: (0, qx.e)(gx.sinceJoinedMs),
          game: gx.game,
          ...(0, qx.l)(),
          wasmBuild: px.wasm,
          clientVersion: px.client
        },
        bx = null === xx.name && !(0, qx.h)(xx.code);
      return Kp({
        kind: "disconnect",
        code: Px,
        site: rx,
        fatal: !1,
        message: "Left room",
        details: Ux,
        toTransport: bx
      })
    }

    function og(xx, px) {
      const gx = {
        ...(0, Ix.t)(xx),
        wasmBuild: px.wasm,
        clientVersion: px.client
      };
      return Kp({
        kind: "disconnect",
        code: `reconnect-${xx.reason}`,
        site: ix,
        fatal: !1,
        message: "Reconnect failed",
        details: gx
      })
    }

    function Lg(xx) {
      return xx.error instanceof Xx.g ? `MODEL-${xx.error.status}` : xx.error instanceof yx.l ? "MODEL-ring" : "MODEL-network"
    }

    function Tg(xx, px) {
      const gx = Lg(xx),
        Zx = `model file ${xx.file} ${xx.startup?"(startup) ":""}could not load`,
        Px = {
          file: String(xx.file),
          url: xx.url,
          wasmBuild: px.wasm,
          clientVersion: px.client
        };
      return Kp({
        kind: xx.startup ? "model" : "modelLate",
        code: gx,
        site: mx,
        fatal: xx.startup,
        message: Zx,
        details: Px,
        error: xx.error
      })
    }

    function Cg(xx, px) {
      const gx = {
        wasmBuild: px.wasm,
        clientVersion: px.client
      };
      return Kp({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Ex,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: gx,
        error: xx
      })
    }

    function Hg(xx, px, gx) {
      const Zx = {
        delayMs: String(px),
        wasmBuild: gx.wasm,
        clientVersion: gx.client
      };
      xx instanceof Xx.g && (Zx.status = String(xx.status));
      return Kp({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Ex,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Zx,
        error: xx
      })
    }

    function Bg(xx, px) {
      const gx = {
        wasmBuild: px.wasm,
        clientVersion: px.client
      };
      return Kp({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: ox.H,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: gx,
        error: xx
      })
    }

    function eg(xx, px) {
      const gx = {
        wasmBuild: px.wasm,
        clientVersion: px.client
      };
      return Kp({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: gp,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: gx,
        error: xx
      })
    }

    function Xg(xx, px, gx, Zx) {
      const Px = {
        wasmBuild: Zx.wasm,
        clientVersion: Zx.client
      };
      return Kp({
        kind: "texturePackKeptOut",
        code: (0, sx.h)("wasm", xx, px),
        site: Zp,
        fatal: !1,
        message: px.detail,
        details: Px,
        error: gx
      })
    }

    function yg(xx, px) {
      const {
        frames: gx,
        acks: Zx,
        mask: Px,
        outcome: Ux
      } = xx, bx = {
        frames: String(gx),
        acks: String(Zx),
        mask: String(Px),
        outcome: null !== Ux && void 0 !== Ux ? Ux : "resynced",
        wasmBuild: px.wasm,
        clientVersion: px.client
      };
      return Kp({
        kind: "recovered",
        code: "rejoined" === Ux ? "CORE-eventOverflowRejoin" : "failed" === Ux ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: xp,
        fatal: !1,
        message: `the event buffer refused records in ${gx} frames`,
        details: bx
      })
    }

    function Dg(xx, px, gx) {
      return Kp({
        kind: "recovered",
        code: "CORE-workerLost",
        site: xx,
        fatal: !1,
        message: `a ${xx} worker was lost`,
        details: {
          reason: px,
          wasmBuild: gx.wasm,
          clientVersion: gx.client
        }
      })
    }

    function Jg(xx, px, gx, Zx) {
      const Px = {
          reason: xx,
          pageBuild: Zx.build,
          pageAgeMin: String(Math.floor(Zx.ageMs / 6e4)),
          wasmBuild: gx.wasm,
          clientVersion: gx.client
        },
        Ux = px ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Kp({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: ox.H,
        fatal: !1,
        message: Ux,
        details: Px
      })
    }

    function Qg(xx, px, gx) {
      const Zx = {
        wasmBuild: gx.wasm,
        clientVersion: gx.client
      };
      return Kp({
        kind: "recovered",
        code: xx,
        site: ox.r,
        fatal: !1,
        message: px,
        details: Zx
      })
    }

    function Kg(xx, px) {
      const gx = {
        lastReason: xx,
        wasmBuild: px.wasm,
        clientVersion: px.client
      };
      return Kp({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: ox.H,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: gx
      })
    }

    function Wg(xx, px, gx) {
      return Kp({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: ox.q,
        fatal: !1,
        message: `${(0,Bx.u)(xx)}: the session shed load`,
        details: {
          cause: xx,
          ...px,
          wasmBuild: gx.wasm,
          clientVersion: gx.client
        }
      })
    }

    function tg(xx, px, gx, Zx) {
      var Px, Ux;
      return {
        game: xx,
        cause: px,
        census: null === gx ? "none" : JSON.stringify(gx),
        gpu: null !== (Px = null === (Ux = (0, Yx.C)()) || void 0 === Ux ? void 0 : Ux.renderer) && void 0 !== Px ? Px : "",
        browser: (0, Nx.s)(),
        wasmBuild: Zx.wasm,
        clientVersion: Zx.client
      }
    }

    function Og(xx, px, gx, Zx) {
      const Px = (0, Nx.t)(),
        Ux = {
          ...tg(xx, px, gx, Zx),
          renderWarned: String(Px)
        },
        bx = `first view drew no whole terrain in ${Dx.c/1e3} s, ${px}${Px?", render warned":""}`;
      return Kp({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: Pp,
        fatal: !1,
        message: bx,
        details: Ux
      })
    }

    function Vg(xx, px, gx, Zx, Px) {
      const Ux = {
          ...tg(xx, gx.cause, Zx, Px),
          waitedMs: String(Math.round(px.waitedMs)),
          visibleMs: String(Math.round(px.visibleMs)),
          drawnMs: String(Math.round(px.drawnMs)),
          frames: String(px.frames),
          renderPending: String(gx.renderPending),
          viewWait: null === gx.wait ? "none" : gx.wait.slice(0, 6).join(",")
        },
        bx = (0, Lx.i)(px, gx);
      return Kp({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: Pp,
        fatal: !1,
        message: bx,
        details: Ux
      })
    }

    function Mg(xx, px, gx, Zx, Px) {
      const Ux = (0, cx.d)(),
        bx = (0, cx.b)(xx, px, gx, Zx, Ux),
        Fx = {
          gpuModel: Ux,
          wasmBuild: Px.wasm,
          clientVersion: Px.client
        };
      return Kp({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Up,
        fatal: !1,
        message: bx,
        details: Fx
      })
    }

    function Gg(xx, px, gx) {
      return Kp({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: xx,
        fatal: !1,
        message: `a ${xx} worker did not start`,
        details: {
          waitedMs: String(Math.round(px)),
          wasmBuild: gx.wasm,
          clientVersion: gx.client
        }
      })
    }

    function Sg(xx, px, gx) {
      return Kp({
        kind: "recovered",
        code: "CORE-replayFault",
        site: xx,
        fatal: !1,
        message: `the replay's ${xx} failed`,
        details: {
          wasmBuild: gx.wasm,
          clientVersion: gx.client
        },
        error: px
      })
    }

    function ug(xx, px) {
      const gx = {
          wasmBuild: px.wasm,
          clientVersion: px.client
        },
        Zx = xx instanceof Error ? xx.message : String(xx);
      return Kp({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Fp,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: gx,
        instance: Zx,
        error: xx
      })
    }
    const ig = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function rg(xx) {
      if (0 === xx) return "none";
      const px = [60, 600, 3600].find((px => xx < px));
      return void 0 === px ? "ge3600" : `lt${px}`
    }

    function mg(xx, px) {
      return null === xx ? "unbound" : (0, vx.k)(px - xx)
    }

    function Eg(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (xx & wx.T.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (xx & wx.T.LINKS_RUNNING) ? "links running" : "", `frames ${(0,lx.b)(rg(xx&wx.T.FRAMES))}`, `up ${(0,lx.b)(mg(px,gx))}`].filter(Boolean).join(", ")
    }

    function jg(xx, px, gx) {
      const Zx = "lost" === px && void 0 !== gx ? ` (${gx})` : "";
      return `the ${xx} ${ig[px]}${Zx}`
    }
    const Rg = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Ag(xx, px, gx, Zx) {
      var Px;
      let {
        restoreLost: Ux = !1,
        adapterRemembered: bx = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Fx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const fx = null === gx || void 0 === gx ? void 0 : gx.message,
        zx = "pipeline_failed" === px ? px : gx instanceof nx.c ? "timeout" : (0, vx.s)("frames_refused" === px, "string" === typeof fx ? fx : ""),
        kx = null === Zx.boundAtMs ? "unbound" : `up${(0,vx.g)(Fx-Zx.boundAtMs)}`,
        sx = null === Zx.adapter ? "no adapter" : (0, vx.p)(Zx.adapter),
        ax = `${!0===Zx.indirectHangs?" ih":""}${!0===Zx.restoresSkipped?" nr":""}${Ux?" rl":""}${bx?" ar":""}`,
        wx = `${zx} ${(0,nx.g)()?"hidden":"visible"} ${kx}${ax} ${sx}`;
      if ("webgpu" !== xx || "lost" !== px && "frames_refused" !== px) return {
        detail: wx,
        count: void 0
      };
      return {
        detail: wx,
        count: {
          errorKind: "render_lost",
          error: new Error(wx),
          code: (0, vx.B)(zx, null !== (Px = Zx.boundAtMs) && void 0 !== Px ? Px : Fx, Fx).code,
          fields: {
            renderBackend: Mx.c.webgpu
          }
        }
      }
    }

    function xZ(xx, px, gx) {
      const {
        count: Zx
      } = Ag("webgpu", xx, px, gx);
      void 0 !== Zx && Op(Zx)
    }
    const pZ = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function gZ(xx) {
      var px;
      return null !== (px = xx instanceof Error ? xx.reason : void 0) && void 0 !== px ? px : ""
    }

    function ZZ(xx, px, Zx) {
      var Px, Ux, bx, Fx, fx;
      let {
        from: kx,
        cause: sx = "lost",
        restoreLost: ax = !1,
        adapterRemembered: wx = !1,
        error: Ix,
        context: cx = Rg,
        session: Yx = pZ
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, qx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: hx,
        count: nx
      } = Ag(xx, sx, Ix, cx, {
        restoreLost: ax,
        adapterRemembered: wx
      }, qx), ox = {
        reloadFrom: null !== kx && void 0 !== kx ? kx : "",
        losses: String(px),
        cause: sx,
        detail: hx,
        vendor: null !== (Px = null === (Ux = cx.adapter) || void 0 === Ux ? void 0 : Ux.vendor) && void 0 !== Px ? Px : "",
        architecture: null !== (bx = null === (Fx = cx.adapter) || void 0 === Fx ? void 0 : Fx.architecture) && void 0 !== bx ? bx : "",
        indirectHangs: String(cx.indirectHangs),
        restoresSkipped: String(cx.restoresSkipped),
        restoreLost: String(ax),
        adapterRemembered: String(wx),
        lossReason: gZ(Ix),
        samples: String(Yx.samples),
        sunShadows: String(Yx.sunShadows),
        renderDistance: String(Yx.renderDistance),
        gpuFamily: null !== (fx = (0, zx.h)()) && void 0 !== fx ? fx : "",
        browser: (0, Nx.s)(),
        siteUsed: dx.siteUsed,
        wasmBuild: Zx.wasm,
        clientVersion: Zx.client
      }, Lx = "webgpu" !== xx && void 0 !== kx ? function(xx, px, gx, Zx) {
        return `: ${xx}, ${px?"restore lost":"not restored"}, up ${(0,lx.b)(mg(gx,Zx))}`
      }(kx, ax, cx.boundAtMs, qx) : "", Tx = `${jg(xx,sx)}${Lx}`, Cx = Kp({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Rx,
        fatal: !1,
        message: Tx,
        details: ox,
        error: Ix,
        countAs: nx
      });
      return Gp("ga", (async () => {
        const {
          logError: px
        } = await Promise.resolve().then((() => gx(5011))), Zx = `${vx.e["webgpu"===xx?"WebGPU":"WebGL2"]}\n Error: ${hx}`;
        px("warning", Zx), px("error", Zx)
      })), Cx
    }

    function PZ(xx, px) {
      var gx, Zx;
      const Px = null === xx.name ? "TEXTURE-sources" : null === xx.url ? "TEXTURE-nourl" : xx.error instanceof Jx.d ? `TEXTURE-${xx.error.status}` : "TEXTURE-network",
        Ux = null === xx.name ? "terrain textures could not load" : `terrain texture ${xx.name} could not load`,
        bx = {
          texture: null !== (gx = xx.name) && void 0 !== gx ? gx : "",
          url: null !== (Zx = xx.url) && void 0 !== Zx ? Zx : "",
          wasmBuild: px.wasm,
          clientVersion: px.client
        };
      return Kp({
        kind: "terrainTexture",
        code: Px,
        site: ox.E,
        fatal: !1,
        message: Ux,
        details: bx,
        error: xx.error
      })
    }
    const UZ = {
      previewAnimations: {
        site: Ax,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: pp,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function bZ(xx, px, gx, Zx) {
      const {
        site: Px,
        prefix: Ux,
        name: bx
      } = UZ[xx], {
        stage: Fx,
        error: fx
      } = gx;
      return Kp({
        kind: xx,
        code: "decode" === Fx ? null === fx ? `${Ux}-decode` : `${Ux}-trap` : fx instanceof Xx.g ? `${Ux}-${fx.status}` : `${Ux}-network`,
        site: Px,
        fatal: !1,
        message: "decode" === Fx ? `${bx} did not decode` : `${bx} could not load`,
        details: {
          url: px,
          wasmBuild: Zx.wasm,
          clientVersion: Zx.client
        },
        error: fx
      })
    }
    const FZ = "staleBuild";

    function fZ(xx, px, gx) {
      const Zx = {
          failedSite: xx.site,
          url: xx.url,
          from: xx.from,
          sameBuild: String(xx.from === px),
          reloadMs: String(Math.max(0, Date.now() - xx.at)),
          wasmBuild: gx.wasm,
          clientVersion: gx.client
        },
        Px = `reloaded into a newer build after ${xx.site} failed to load: ${xx.error}`;
      return Kp({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: FZ,
        fatal: !1,
        message: Px,
        details: Zx
      })
    }
  },
  39546: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      c: () => Px,
      g: () => bx,
      h: () => fx
    });
    var Zx = gx(6830);
    const Px = 3e4,
      Ux = 900;

    function bx(xx, px) {
      const gx = null === xx ? 0 : px - xx;
      return gx <= Ux ? gx : 0
    }
    class Fx {
      constructor(xx) {
        this.Fs = xx, this.waitedMs = 0, this.lastMs = null
      }
      frame(xx, px) {
        return !!px || (this.waitedMs += bx(this.lastMs, xx), this.lastMs = xx, !(this.waitedMs < Px) && (this.Fs(), !0))
      }
    }

    function fx(xx, px) {
      return 0 === (xx & Zx.W.ChunkRequested) ? "no_chunk_request" : 0 === (xx & Zx.W.ChunkStored) ? "chunk_not_stored" : 0 === (xx & Zx.W.MeshLanded) ? "not_meshed" : null === px ? "no_frame_drawn" : 0 === px.terrainParts ? "no_terrain_parts" : px.terrainCompiling > 0 ? "terrain_compiling" : px.terrainOpaque + px.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39539: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      h: () => bx,
      i: () => kx
    });
    var Zx = gx(897),
      Px = gx(39546);
    const Ux = ["view", "startup", "skipped"];

    function bx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
      return 0 === xx.clientWidth || 0 === xx.clientHeight || 0 === px.width || 0 === px.height
    }

    function Fx(xx) {
      if (null === xx) return "none";
      const [px, gx, Zx, Px] = xx, Ux = [
        ["link", px],
        ["terrain", gx],
        ["vk", Zx],
        ["other", Px]
      ];
      let bx = "none",
        Fx = 0;
      for (const [fx, zx] of Ux) zx > Fx && (bx = fx, Fx = zx);
      return bx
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
      playerChunk(xx, px) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = xx, px || this.pageShown(xx))
      }
      pageShown(xx) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = xx, this.gap.restart(xx))
      }
      animationFrame(xx, px, gx) {
        !this.open || null === this.visibleFromMs || xx <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === px ? this.gap.paced() : "skipped" === px ? this.undrawn.skipped++ : "none" === px && this.undrawn[gx ? "startup" : "view"]++)
      }
      frame(xx) {
        this.open && (this.drawnMs += (0, Px.g)(this.lastFrameMs, xx), this.lastFrameMs = xx, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(xx, px) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const gx = null === this.visibleFromMs ? null : this.gap.words(!1, px);
        return this.gap.stop(), {
          end: xx,
          waitedMs: Math.max(px - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(px - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: gx
        }
      }
    }

    function zx(xx) {
      return xx < 5e3 ? "brief" : xx < 15e3 ? "short" : xx < 6e4 ? "long" : "very_long"
    }

    function kx(xx, px) {
      var gx, Px;
      const bx = [...null === xx.page ? [] : xx.page.split(" "), ...Ux.filter((px => xx.undrawn[px] > 0)).map((xx => `undrawn:${xx}`)), ...px.canvasEmpty ? ["canvas:empty"] : []],
        fx = [
          ["", `first view unshown, ${px.cause}, ended ${xx.end}`],
          [", ", 0 === xx.visibleMs ? "visible none" : `visible ${zx(xx.visibleMs)}`],
          [", ", 0 === xx.frames ? "no frames" : `drew ${zx(xx.drawnMs)}`], ...bx.map(((xx, px) => [0 === px ? ", " : " ", xx])), [", ", `waited ${zx(xx.waitedMs)}`],
          [", ", px.bound ? "bound" : "unbound"], ...px.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", px.startupLoaded ? "startup in" : "startup out"],
          [", ", px.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${Fx(px.wait)}${(null!==(gx=null===(Px=px.wait)||void 0===Px?void 0:Px[4])&&void 0!==gx?gx:0)>0?" gapped":""}`]
        ];
      let kx = "";
      for (const [Ux, Fx] of fx) {
        const xx = kx + Ux + Fx;
        if (xx.length > Zx.Y) break;
        kx = xx
      }
      return kx
    }
  },
  39550: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      e: () => cx,
      f: () => lx,
      g: () => Ix,
      k: () => ax,
      o: () => wx,
      p: () => kx,
      q: () => sx,
      u: () => Nx
    });
    class Zx extends Error {
      constructor(xx) {
        super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
          cause: xx
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
      }
    }
    let Px = null,
      Ux = null,
      bx = null;
    const Fx = [];
    let fx = null;

    function zx(xx, px) {
      try {
        xx(px)
      } catch (gx) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", gx)
      }
    }

    function kx() {
      return fx
    }

    function sx(xx) {
      Fx.push(xx), null !== fx && zx(xx, fx)
    }

    function ax(xx) {
      return Px ??= Promise.all([gx.e(93), gx.e(126), gx.e(96), gx.e(180), gx.e(100), gx.e(245), gx.e(285), gx.e(124), gx.e(273), gx.e(104), gx.e(145), gx.e(269), gx.e(103), gx.e(340), gx.e(244), gx.e(341), gx.e(55), gx.e(187), gx.e(117), gx.e(230), gx.e(146), gx.e(342), gx.e(77)]).then((() => gx(45943))).then((px => {
        px.loadAudio(xx), fx = px;
        for (const xx of Fx) zx(xx, px);
        return px
      })).catch((xx => {
        throw Px = null, xx
      })), Px
    }
    async function wx(xx, px) {
      try {
        const gx = await ax(xx);
        await gx.loadClientGame(px)
      } catch (gx) {
        throw new Zx(gx)
      }
    }

    function Nx(xx, px) {
      Ux = {
        running: xx,
        shell: px
      }
    }

    function lx() {
      return bx
    }
    async function Ix(xx) {
      const px = Ux;
      if ((null === px || void 0 === px ? void 0 : px.running) !== xx) throw new Error("the core's session has ended");
      const gx = await ax(px.shell.audio).catch((xx => {
        throw new Zx(xx)
      }));
      if (null !== bx) return bx;
      if (Ux !== px || xx.isStopped) throw new Error("the core stopped while the game code loaded");
      if (bx = gx.startGameHost(xx, px.shell), null === bx) throw new Error("the core's shared tables didn't read, so the game can't start");
      return bx
    }

    function cx() {
      null !== bx && (null !== fx ? fx.endGameHost(bx) : bx.closeGame()), bx = null, Ux = null
    }
  },
  39445: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    const Zx = {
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
  39558: (xx, px, gx) => {
    gx.d(px, {
      B: () => sx,
      C: () => Fx,
      e: () => zx,
      g: () => Ux,
      j: () => bx,
      n: () => Px,
      q: () => wx,
      t: () => kx,
      v: () => fx,
      z: () => ax
    });
    var Zx = gx(2261);
    const Px = new Uint8Array([12]),
      Ux = 2e3,
      bx = 257;

    function Fx(xx) {
      const px = new Uint8Array(4);
      return new DataView(px.buffer).setUint32(0, xx, !0), px
    }
    class fx extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class zx extends Error {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(xx), this.stage = px, this.code = gx, this.serverText = Zx, this.socketOpened = Px, this.name = "JoinError"
      }
    }
    class kx extends Error {
      constructor(xx) {
        super(xx), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class sx extends Error {
      constructor(xx) {
        super((0, Zx.f)(xx), {
          cause: xx
        }), this.name = "TrafficCheckError"
      }
    }
    class ax extends Error {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(xx, {
          cause: gx
        }), this.networkLost = px, this.httpStatus = Zx, this.name = "SeatRequestError"
      }
    }
    class wx extends Error {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(xx), this.code = px, this.serverText = gx, this.name = "MatchmakeError"
      }
    }
  },
  39561: (xx, px, gx) => {
    gx.d(px, {
      b: () => wx,
      c: () => ax,
      f: () => Nx
    });
    var Zx = gx(4371),
      Px = gx(3093),
      Ux = gx(39569),
      bx = gx(8568),
      Fx = gx(39577),
      fx = gx(39558),
      zx = gx(39585);
    const kx = "seat reservation expired.",
      sx = "early_leave";

    function ax(xx) {
      if (xx instanceof bx.f) return "expected";
      if (xx instanceof fx.z) return xx.networkLost ? "expected" : "unrecognised";
      if (xx instanceof fx.e) {
        if ("closed" === xx.stage && (0 === xx.code || (0, Px.h)(xx.code))) return "expected";
        if ("roomError" === xx.stage && (xx.serverText === kx || xx.serverText === sx)) return "expected"
      }
      return xx instanceof fx.e || xx instanceof fx.q ? null === (0, Fx.f)(xx.code).name ? "unrecognised" : "known" : (0, Zx.f)(xx) ? "expected" : xx instanceof fx.B || xx instanceof zx.c ? "known" : "unrecognised"
    }

    function wx(xx) {
      return xx instanceof bx.f ? "timedOut" : "expected" !== ax(xx) || (0, Zx.f)(xx) || xx instanceof fx.e && 1001 === xx.code ? void 0 : "failed"
    }

    function Nx(xx) {
      return xx instanceof fx.e && "attach" !== xx.stage ? (0, Ux.e)(xx, "closed" !== xx.stage || xx.socketOpened ? "socket" : "socket_unopened") : xx instanceof fx.z ? {
        at: "seat_lost",
        code: xx.httpStatus
      } : xx instanceof fx.q || xx instanceof bx.f ? (0, Ux.e)(xx, xx instanceof bx.f ? xx.leg : "seat") : void 0
    }
  },
  39588: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      h: () => ax,
      i: () => sx
    });
    var Zx = gx(47);
    const Px = "wasmJoinWarm",
      Ux = 8,
      bx = 64;

    function Fx(xx) {
      return "number" === typeof xx && Number.isInteger(xx) && xx >= 0 && xx <= 4294967295
    }

    function fx(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const {
        game: px,
        codes: gx
      } = xx;
      return "string" === typeof px && "" !== px && Array.isArray(gx) && gx.every(Fx)
    }

    function zx(xx) {
      const px = xx.getItem(Px);
      return Array.isArray(px) ? px.filter(fx).slice(0, Ux) : []
    }

    function kx(xx) {
      var px;
      const gx = zx(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e),
        Px = null === xx ? gx[0] : gx.find((px => px.game === xx));
      return Uint32Array.from(null !== (px = null === Px || void 0 === Px ? void 0 : Px.codes.slice(0, bx)) && void 0 !== px ? px : [])
    }

    function sx() {
      var xx, px;
      return null !== (xx = null === (px = zx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zx.e)[0]) || void 0 === px ? void 0 : px.game) && void 0 !== xx ? xx : null
    }

    function ax(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx.e;
      const fx = Array.from(px).filter(Fx).slice(0, bx);
      if ("" === xx || 0 === fx.length) return;
      const kx = zx(gx).filter((px => px.game !== xx));
      gx.setItem(Px, [{
        game: xx,
        codes: fx
      }, ...kx].slice(0, Ux))
    }
  },
  39601: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      e: () => zx,
      h: () => wx,
      l: () => sx
    });
    var Zx = gx(3032),
      Px = gx(6824),
      Ux = gx(39609),
      bx = gx(39614),
      Fx = gx(39188);
    const fx = 395,
      zx = 2147483648,
      kx = new Uint8Array(0);
    class sx extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class ax extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class wx {
      constructor(xx, px, gx) {
        var Zx, Px, bx, Fx;
        let fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = xx, this.build = px, this.onFailure = gx, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.gs = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (Zx = fx.fetchFile) && void 0 !== Zx ? Zx : xx => (0, Ux.i)(xx), this.onWritten = null !== (Px = fx.onWritten) && void 0 !== Px ? Px : null, this.onTaken = null !== (bx = fx.onTaken) && void 0 !== bx ? bx : null, this.onPackFileFailed = null !== (Fx = fx.onPackFileFailed) && void 0 !== Fx ? Fx : null, this.startupLeft = new Set(xx.startup);
        for (const Ux of xx.startup) this.request(Ux)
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
        const px = this.pending.get(xx);
        if (!0 === (null === px || void 0 === px ? void 0 : px.ask)) return;
        const gx = this.vs(xx, !0);
        gx.recheck = void 0 !== px;
        const Zx = this.drawn.get(xx);
        if (void 0 !== Zx) return gx.vk = !0, gx.recheck = !0, void this.fetch(xx, gx, Zx);
        this.fetchWanted(xx, gx)
      }
      async refresh() {
        const xx = ++this.refreshes,
          px = new Set;
        for (const bx of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const xx of bx) 0 === (xx & Ux.f) && px.add(xx);
        const gx = [...px];
        let Zx;
        try {
          Zx = await Promise.all(gx.map((xx => this.wanted(xx))))
        } catch {
          return null
        }
        if (xx !== this.refreshes) return null;
        const Px = {
          resent: 0,
          refetched: 0,
          delivered: gx.filter((xx => this.drawn.has(xx))).length
        };
        return gx.forEach(((xx, px) => {
          const {
            url: gx,
            inPlaceOf: Ux
          } = Zx[px], bx = this.pending.get(xx);
          if (void 0 !== bx) {
            if (bx.vk || void 0 === bx.url) return void(bx.recheck = !0);
            if (bx.url === gx) return;
            Px.refetched++;
            const px = this.vs(xx, bx.ask);
            return px.recheck = bx.recheck, void this.fetch(xx, px, gx, Ux)
          }
          const Fx = this.written.get(xx);
          void 0 === Fx ? this.drawn.get(xx) !== (null !== gx && void 0 !== gx ? gx : void 0) && (Px.resent++, this.fetch(xx, this.vs(xx, !1), gx, Ux)) : Fx.url !== (null !== gx && void 0 !== gx ? gx : "") && (Fx.attempt.recheck = !0)
        })), Px
      }
      taken(xx, px) {
        const gx = new Set,
          Zx = new Set;
        for (const Px of Array.from(px)) 0 === (Px & zx) ? gx.add(Px) : Zx.add((Px & ~zx) >>> 0);
        for (const [Px, Ux] of this.written) Ux.seq > xx || (this.written.delete(Px), gx.has(Ux.seq) ? this.refusedFile(Px, Ux) : this.takenFile(Px, Ux, !Ux.empty && !Zx.has(Ux.seq)))
      }
      takenFile(xx, px, gx) {
        const {
          attempt: Zx
        } = px;
        if (gx) {
          var Px;
          this.drawn.set(xx, px.url), this.undrawn.delete(xx), void 0 !== Zx.inPlaceOf ? this.refusedPack.set(xx, Zx.inPlaceOf) : Zx.vk || this.refusedPack.delete(xx), null === (Px = this.onTaken) || void 0 === Px || Px.call(this, xx, !0);
          const gx = this.pending.get(xx);
          if (!0 === (null === gx || void 0 === gx ? void 0 : gx.vk) && gx.url !== px.url) {
            const gx = this.vs(xx, !0);
            gx.vk = !0, gx.recheck = !0, this.fetch(xx, gx, px.url)
          }
        } else {
          var Ux;
          this.drawn.has(xx) || this.undrawn.add(xx), null === (Ux = this.onTaken) || void 0 === Ux || Ux.call(this, xx, !1)
        }
        Zx.recheck && this.resendIfChanged(xx)
      }
      refusedFile(xx, px) {
        var gx, Zx;
        if (null === (gx = this.onTaken) || void 0 === gx || gx.call(this, xx, !1), this.refusedPack.set(xx, px.url), this.pending.has(xx)) return void(null === (Zx = this.onPackFileFailed) || void 0 === Zx || Zx.call(this, xx, Nx(px.url)));
        const Px = this.vs(xx, px.attempt.ask);
        Px.recheck = px.attempt.recheck, this.afterRefusal(xx, Px, px.url)
      }
      async afterRefusal(xx, px, gx) {
        var Zx;
        let Px;
        try {
          Px = await this.wanted(xx)
        } catch (Ux) {
          return void(this.pending.get(xx) === px && this.giveUp(xx, px, gx, Ux))
        }
        this.pending.get(xx) === px && (Px.inPlaceOf !== gx ? px.ask || (null !== (Zx = Px.url) && void 0 !== Zx ? Zx : void 0) !== this.drawn.get(xx) ? this.fetch(xx, px, Px.url, Px.inPlaceOf) : this.pending.delete(xx) : this.fallBack(xx, px, gx, Nx(gx)))
      }
      vs(xx, px) {
        const gx = {
          url: void 0,
          ask: px,
          vk: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(xx, gx);
        for (let Zx = this.ready.length - 1; Zx >= 0; Zx--) this.ready[Zx].file === xx && this.ready.splice(Zx, 1);
        return gx
      }
      async wanted(xx) {
        const px = await this.files.url(xx);
        return null !== px && this.refusedPack.get(xx) === px ? {
          url: await this.files.shippedUrl(xx),
          inPlaceOf: px
        } : {
          url: px,
          inPlaceOf: void 0
        }
      }
      fetchWanted(xx, px) {
        const gx = this.files.url(xx);
        gx instanceof Promise ? gx.then((gx => {
          this.fetchFound(xx, px, gx)
        }), (gx => {
          this.pending.get(xx) === px && this.giveUp(xx, px, "", gx)
        })) : this.fetchFound(xx, px, gx)
      }
      fetchFound(xx, px, gx) {
        null !== gx && this.refusedPack.get(xx) === gx ? Promise.resolve(this.files.shippedUrl(xx)).then((Zx => {
          this.fetch(xx, px, Zx, gx)
        }), (Zx => {
          this.pending.get(xx) === px && this.giveUp(xx, px, gx, Zx)
        })) : this.fetch(xx, px, gx)
      }
      fetch(xx, px, gx, Zx) {
        this.pending.get(xx) === px && (px.url = gx, px.inPlaceOf = Zx, null !== gx ? this.load(xx, px, gx) : this.buildFile(xx, px, "", kx))
      }
      load(xx, px, gx) {
        const Zx = this.gs.get(xx);
        (null === Zx || void 0 === Zx ? void 0 : Zx.url) !== gx ? this.fetchFile(gx).then((Zx => {
          var Px, Ux;
          this.pending.get(xx) === px && (this.keptTotal += Zx.byteLength - (null !== (Px = null === (Ux = this.gs.get(xx)) || void 0 === Ux ? void 0 : Ux.glb.byteLength) && void 0 !== Px ? Px : 0), this.gs.set(xx, {
            url: gx,
            glb: Zx
          }), this.buildFile(xx, px, gx, Zx))
        }), (Zx => {
          this.pending.get(xx) === px && this.fallBack(xx, px, gx, Zx)
        })) : this.buildFile(xx, px, gx, Zx.glb)
      }
      buildFile(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const bx = Zx.byteLength > 0 && (0, Ux.m)(gx) ? (xx | Ux.d) >>> 0 : xx;
        this.queueRecord(xx, px, gx, Zx, this.build(bx, Zx), Px)
      }
      queueRecord(xx, px, gx, Zx, Ux, Fx) {
        Ux.then((Ux => {
          if (this.pending.get(xx) !== px) return;
          if (Px.u + (0, Px.Ee)(Ux.byteLength) > Px.Qc) return void this.ringRefused(xx, px, gx, new sx(`${lx(gx)}'s record is ${Ux.byteLength-bx.e} bytes, past the cmd ring's ${Px.Qc}`), Fx);
          const fx = {
            file: xx,
            url: gx,
            payload: Ux,
            glb: Zx,
            attempt: px
          };
          Fx ? this.ready.unshift(fx) : this.ready.push(fx)
        }))
      }
      async fallBack(xx, px, gx, Zx) {
        var Px;
        let Ux = null,
          bx = Zx;
        try {
          Ux = await this.files.shippedUrl(xx)
        } catch (Fx) {
          bx = Fx
        }
        this.pending.get(xx) === px && (null !== Ux && Ux !== gx ? (null === (Px = this.onPackFileFailed) || void 0 === Px || Px.call(this, xx, Zx), px.ask || this.drawn.get(xx) !== Ux ? (px.url = Ux, px.inPlaceOf = gx, this.load(xx, px, Ux)) : this.pending.delete(xx)) : this.giveUp(xx, px, gx, bx))
      }
      ringRefused(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Ux.m)(gx) ? this.fallBack(xx, px, gx, Zx): this.giveUp(xx, px, gx, Zx, Px)
      }
      giveUp(xx, px, gx, Px) {
        let Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: xx,
          url: lx(gx),
          error: Px,
          startup: this.startupLeft.has(xx)
        }), px.ask || !this.drawn.has(xx) ? (0, Zx.Z)(Px) ? this.queueRecord(xx, px, gx, kx, Promise.resolve((0, bx.k)(xx, (0, Fx.m)(Px))), Ux) : this.buildFile(xx, px, gx, kx, Ux) : this.pending.delete(xx)
      }
      async resendIfChanged(xx) {
        var px;
        if (0 !== (xx & Ux.f)) return;
        let gx;
        try {
          gx = await this.wanted(xx)
        } catch {
          return
        }(null !== (px = gx.url) && void 0 !== px ? px : void 0) === this.drawn.get(xx) || this.pending.has(xx) || this.written.has(xx) || this.fetch(xx, this.vs(xx, !1), gx.url, gx.inPlaceOf)
      }
      drain(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === xx) return;
        let gx = 0,
          Zx = 0;
        for (; Zx < this.ready.length && gx < 262144;) {
          const Fx = this.ready[Zx];
          if (this.written.has(Fx.file)) {
            Zx++;
            continue
          }
          const kx = this.nextSeq;
          new DataView(Fx.payload.buffer, Fx.payload.byteOffset, Fx.payload.byteLength).setUint32(bx.f, kx, !0);
          const ax = Fx.attempt.vk && Fx.glb.byteLength > 0 && this.drawn.get(Fx.file) === Fx.url;
          if (xx(fx, ax ? 1 : 0, Fx.payload)) {
            if (this.nextSeq = kx >= zx - 1 ? 1 : kx + 1, this.ready.splice(Zx, 1), gx += Fx.payload.byteLength, this.pending.delete(Fx.file), this.startupLeft.delete(Fx.file), this.written.set(Fx.file, {
                seq: kx,
                url: Fx.url,
                empty: 0 === Fx.glb.byteLength,
                attempt: Fx.attempt
              }), Fx.glb.byteLength > 0) try {
              var Px;
              null === (Px = this.onWritten) || void 0 === Px || Px.call(this, Fx.file, Fx.glb)
            } catch (Ux) {
              console.warn("ModelFeed: reading the file's images failed", Ux)
            }
          } else {
            if (null === px || 0 === Fx.glb.byteLength || px(Fx.payload.byteLength)) return;
            this.ready.splice(Zx, 1);
            const xx = new sx(`${lx(Fx.url)}'s record is ${Fx.payload.byteLength-bx.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Fx.file, Fx.attempt, Fx.url, xx, !0)
          }
        }
      }
    }

    function Nx(xx) {
      return new ax(`presentation refused ${lx(xx)}`)
    }

    function lx(xx) {
      return xx.startsWith("data:") ? `${xx.slice(0,Math.min(Math.max(xx.indexOf(","),5),64))},...` : xx
    }
  },
  39609: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      f: () => Ux,
      i: () => kx,
      m: () => Fx,
      q: () => zx,
      s: () => fx
    });
    var Zx = gx(3032),
      Px = gx(5253);
    const Ux = 2147483648,
      bx = 1073741824;

    function Fx(xx) {
      return xx.startsWith("data:")
    }

    function fx(xx) {
      let {
        onTableFailed: px,
        packUrl: gx
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Zx = zx();
      Zx.catch((xx => {
        null === px || void 0 === px || px(xx)
      }));
      const Px = async px => (await Zx).fileUrl((px & ~Ux) >>> 0, xx);
      return {
        startup: [],
        url: async xx => {
          if (gx && 0 === (xx & Ux)) {
            const px = await Zx,
              Px = px.filePackName(xx),
              Ux = null === Px || "lifeform" === px.fileSource(xx) ? null : gx(Px);
            if (null !== Ux) return Ux
          }
          return Px(xx)
        },
        shippedUrl: Px
      }
    }

    function zx() {
      return gx.e(55).then((() => gx(45948)))
    }
    async function kx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return xx.startsWith("data:") ? (0, Px.d)(xx.slice(xx.indexOf(",") + 1), px) : (0, Zx.M)(xx, {
        spare: px
      })
    }
  },
  39614: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx,
      f: () => zx,
      j: () => Nx,
      k: () => ax,
      n: () => sx,
      p: () => wx
    });
    const Zx = 826427981,
      Px = 1,
      Ux = 2,
      bx = 44,
      Fx = 58,
      fx = 8,
      zx = 4;

    function kx(xx, px, gx) {
      const Px = (new TextEncoder).encode(gx),
        Ux = fx + 4 * (px.length + 2),
        bx = new Uint8Array(Ux + (Px.byteLength + 3 & -4)),
        Fx = new DataView(bx.buffer);
      return Fx.setUint32(0, xx, !0), Fx.setUint32(fx, Zx, !0), px.forEach(((xx, px) => {
        Fx.setUint32(fx + 4 * (px + 1), xx, !0)
      })), Fx.setUint32(Ux - 4, Px.byteLength, !0), bx.set(Px, Ux), bx
    }

    function sx(xx, px) {
      return kx(xx, [Ux], px)
    }

    function ax(xx, px) {
      return kx(xx, [Px, Fx], px)
    }

    function wx(xx, px) {
      return kx(xx, [Px, bx], px)
    }

    function Nx(xx) {
      const px = fx;
      if (xx.byteLength < px + 12) return !1;
      const gx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      return gx.getUint32(px, !0) === Zx && gx.getUint32(px + 4, !0) === Px && gx.getUint32(px + 8, !0) === bx
    }
  },
  39452: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => kx,
      j: () => bx,
      l: () => fx
    });
    var Zx = gx(39188);
    class Px extends Error {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${xx}: the module trapped${gx?" in an earlier call":""}: ${String(px)}`, {
          cause: px
        }), this.site = xx, this.trap = px, this.earlier = gx, this.name = "ModuleTrapError", px instanceof Error && void 0 !== px.stack && (this.stack = `${this.name}: ${this.message}\n${px.stack}`)
      }
    }
    const Ux = new WeakMap;

    function bx(xx) {
      return Ux.has(xx)
    }

    function Fx(xx, px) {
      Ux.has(xx) || Ux.set(xx, px)
    }

    function fx(xx, px) {
      return !!(0, Zx.i)(px) && (Fx(xx, px), !0)
    }
    const zx = [
      ["error", xx => xx.error],
      ["unhandledrejection", xx => xx.reason]
    ];

    function kx(xx, px, gx) {
      let bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Ux.has(xx) ? Promise.reject(new Px(px, Ux.get(xx), !0)) : new Promise(((Ux, fx) => {
        const kx = gx => {
            Fx(xx, gx), wx(), fx(new Px(px, gx))
          },
          sx = xx => {
            xx instanceof WebAssembly.RuntimeError ? kx(xx) : (wx(), fx(xx))
          },
          ax = zx.map((xx => {
            let [px, gx] = xx;
            return [px, xx => {
              const px = gx(xx);
              (0, Zx.i)(px) && kx(px)
            }]
          })),
          wx = () => {
            for (const [xx, px] of ax) null === bx || void 0 === bx || bx.removeEventListener(xx, px)
          };
        for (const [xx, px] of ax) null === bx || void 0 === bx || bx.addEventListener(xx, px);
        let Nx;
        try {
          Nx = gx()
        } catch (lx) {
          return void sx(lx)
        }
        Nx.then((xx => {
          wx(), Ux(xx)
        }), sx)
      }))
    }
  },
  39433: (xx, px, gx) => {
    gx.d(px, {
      b: () => tx,
      c: () => Qx,
      g: () => Ax,
      i: () => Ex,
      m: () => Jx,
      o: () => Wx,
      p: () => yx,
      q: () => Mx,
      t: () => Sx,
      x: () => Up,
      A: () => Pp,
      D: () => mx,
      E: () => Ox,
      F: () => ix,
      J: () => bp,
      M: () => rx,
      P: () => xp,
      T: () => jx,
      X: () => ux,
      _: () => Fp
    });
    var Zx = gx(142),
      Px = gx(24),
      Ux = gx(5646),
      bx = gx(819),
      Fx = gx(1025),
      fx = gx(47),
      zx = gx(1111),
      kx = gx(1012),
      sx = gx(39438),
      ax = gx(39458),
      wx = gx(39475),
      Nx = gx(967),
      lx = gx(110);
    const Ix = 1,
      cx = 2;

    function vx(xx) {
      return function(xx, px, gx, Zx) {
        if ("android" === px && !gx) return "flush" === Zx ? "webgl" === xx ? Ix : void 0 : "pause_compiles" !== Zx || "webgl" !== xx && "webgpu" !== xx ? void 0 : cx
      }(xx, (0, lx.pageOperatingSystem)(), (0, lx.isMobileApp)(), Nx.e.android_held_frames_v1)
    }
    var dx = gx(39497);
    const Yx = 1,
      qx = new Set(["intel_gen7_8", "intel_gen9"]);

    function hx(xx) {
      return function(xx, px, gx) {
        if ("webgl" !== xx || "windows" !== px) return;
        const Zx = gx();
        return null !== Zx && qx.has(Zx) ? Yx : void 0
      }(xx.backend, (0, lx.pageOperatingSystem)(), (() => (0, dx.d)(xx)))
    }

    function nx(xx) {
      return function(xx, px, gx) {
        if ("webgl" !== xx || "windows" !== px) return;
        const Zx = gx();
        return (null === Zx || !qx.has(Zx)) && void 0
      }(xx.backend, (0, lx.pageOperatingSystem)(), (() => (0, dx.d)(xx)))
    }
    var ox = gx(39500),
      Lx = (gx(39524), gx(39633)),
      Tx = gx(39513),
      Cx = gx(39460);
    const Hx = "wasmJoinBuild";
    let Bx = null,
      ex = null,
      Xx = null;

    function yx(xx) {
      Xx = xx
    }
    let Dx = !1;

    function Jx() {
      Dx = !0
    }

    function Qx() {
      return Dx
    }
    let Kx = !1;

    function Wx() {
      Kx = !0
    }

    function tx() {
      return Kx
    }

    function Ox() {
      return Xx
    }
    let Vx = null;

    function Mx(xx) {
      Vx = xx, (0, Fx.e)(xx), zx.c.noteOpened()
    }
    const Gx = "wasmClientRenderLost";

    function Sx() {
      fx.g.setItem(Gx, !0)
    }

    function ux() {
      return !0 === fx.g.getItem(Gx)
    }

    function ix() {
      return Vx
    }

    function rx() {
      if (null === Bx) {
        fx.e.removeItem("wasmLastPick"), fx.e.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Fx.m)(), Bx = (0, kx.q)().then((() => (0, sx.F)(ox.d))).then((xx => (zx.c.notePick(xx), null === xx || (0, sx.m)(xx) || (ex = Lx.c[xx.backend], Px.e.followGameGpu("webgpu" === xx.backend ? xx.adapter : null), "webgpu" === xx.backend && (0, Tx.e)()), xx)))
      }
      return Bx
    }

    function mx() {
      return ex
    }

    function Ex(xx) {
      return xx ? xx.load() : Promise.resolve().then((function() {
        var xx = new Error("Cannot find module '@bloxd/wasm/client'");
        throw xx.code = "MODULE_NOT_FOUND", xx
      })).then((xx => xx.bloxdWasmClient))
    }

    function jx(xx) {
      fx.e.setItem(Hx, xx)
    }

    function Rx(xx, px) {
      const gx = fx.e.getItem(Hx);
      return null === gx ? function(xx) {
        if (void 0 !== (0, Zx.d)(xx, "webgpu") && (0, sx.C)()) return "webgpu";
        return !1 === (0, bx.w)() ? "webgl1" : "webgl"
      }(xx) : "none" === gx ? null : "string" === typeof gx && void 0 !== (0, Zx.d)(xx, gx) ? gx : (px && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(gx)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Ax() {
      if (null === ox.d) return Ex(null);
      const xx = Rx(ox.d, !0);
      return null === xx ? null : ox.d[xx]()
    }

    function xp() {
      null === Bx && null !== ox.d && "webgl" === Rx(ox.d, !1) && (0, Cx.c)()
    }
    let pp = null,
      gp = null,
      Zp = null;

    function Pp() {
      return pp ??= rx().then((async xx => {
        const px = null !== xx && !(0, sx.m)(xx),
          gx = {
            indirectHangs: px && await (0, sx.P)(xx, window.location.search),
            storagePullBreaks: px && (0, sx.Y)(xx, window.location.search),
            splitPassBreaks: px && (0, sx.W)(xx, window.location.search),
            earlySky: px && (0, sx.M)(xx, window.location.search),
            instancedTerrain: px ? (0, sx.R)(xx, window.location.search) : null,
            cellLight: px && await (0, Ux.j)("cellLight"),
            framesAhead: (0, sx.f)(window.location.search, px ? xx : null),
            webGpuRestores: !px || (0, sx.$)(xx, (0, wx.d)()),
            bufferCopiesCrash: px && (0, sx.J)(xx, window.location.search),
            firstVertex: px ? (0, ax.c)(xx.backend, window.location.search) : void 0,
            khrWarmLinks: px ? hx(xx) : void 0,
            underwaterTwins: px ? nx(xx) : void 0,
            heldFrames: px ? vx(xx.backend) : void 0,
            lifeformFold: px ? (0, sx.S)(xx, window.location.search) : null
          };
        return gp = gx.indirectHangs, Zp = !gx.webGpuRestores, gx
      })), pp
    }

    function Up() {
      return gp
    }

    function bp() {
      return Zp
    }
    async function Fp() {
      const xx = null === Bx ? null : await Bx;
      return null !== xx && (0, sx.m)(xx) && (Bx = null, pp = null, gp = null, Zp = null), rx()
    }
  },
  39458: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      c: () => Ux
    });
    var Zx = gx(959);
    const Px = "provokingVertex";

    function Ux(xx, px) {
      if ("webgl" !== xx) return;
      const gx = new URLSearchParams(px).get(Px);
      return "first" === gx || "last" !== gx && null
    }
    const bx = new WeakSet;

    function Fx(xx, px) {
      var gx, Px;
      let Ux = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (gx = null === (Px = globalThis.navigator) || void 0 === Px ? void 0 : Px.userAgent) && void 0 !== gx ? gx : "";
      try {
        !1 === px || bx.has(xx) || (bx.add(xx), xx.addEventListener("webglcontextrestored", (() => {
          Fx(xx, px, Ux)
        })));
        const gx = xx.getContext("webgl2");
        if (null === gx || gx.isContextLost()) return !1;
        if (!(null !== px && void 0 !== px ? px : function(xx, px) {
            var gx, Px;
            const Ux = xx.getExtension("WEBGL_debug_renderer_info");
            if (null === Ux) return !1;
            return function(xx, px, gx) {
              return gx.includes("Windows") && "adreno_6" === (0, Zx.o)(xx, px)
            }(String(null !== (gx = xx.getParameter(Ux.UNMASKED_VENDOR_WEBGL)) && void 0 !== gx ? gx : ""), String(null !== (Px = xx.getParameter(Ux.UNMASKED_RENDERER_WEBGL)) && void 0 !== Px ? Px : ""), px)
          }(gx, Ux))) return !1;
        const Px = gx.getExtension("WEBGL_provoking_vertex");
        return null !== Px && (Px.provokingVertexWEBGL(Px.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (fx) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", fx), !1
      }
    }
  },
  39469: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      g: () => Fx,
      k: () => kx,
      l: () => bx
    });
    var Zx = gx(1031),
      Px = gx(1036);
    let Ux;

    function bx(xx) {
      var px;
      const gx = Ux;
      return Ux = void 0, null !== (px = fx(xx)) && void 0 !== px ? px : gx
    }

    function Fx(xx) {
      try {
        const px = fx(xx);
        void 0 !== px && (Ux = px, (0, Px.h)((0, Zx.r)(px.reason, px.message)))
      } catch (px) {
        console.warn("Couldn't keep the WebGPU loss's cause", px)
      }
    }

    function fx(xx) {
      var px;
      const gx = null === xx || void 0 === xx || null === (px = xx.Xbx) || void 0 === px ? void 0 : px.call(xx),
        Zx = null === xx || void 0 === xx ? void 0 : xx.ebx();
      if (void 0 === Zx) return;
      const Px = new Error(Zx);
      return void 0 !== gx && (Px.reason = gx), Px
    }

    function zx(xx) {
      return xx instanceof Error ? xx : void 0
    }

    function kx(xx, px) {
      return "lost" !== xx && "frames_refused" !== xx ? {} : (0, Zx.r)("frames_refused" === xx ? xx : null === px || void 0 === px ? void 0 : px.reason, null === px || void 0 === px ? void 0 : px.message)
    }
  },
  39509: (xx, px, gx) => {
    gx.d(px, {
      d: () => Xx,
      g: () => Cx,
      k: () => Tx,
      l: () => Lx,
      m: () => dx,
      o: () => vx,
      s: () => ex,
      t: () => Qx,
      v: () => Jx,
      x: () => Kx
    });
    var Zx = gx(6830),
      Px = gx(39513),
      Ux = gx(36750);
    const bx = 1,
      Fx = 18,
      fx = 19,
      zx = 20,
      kx = 21,
      sx = 22,
      ax = 23,
      wx = {
        [bx]: "link",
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
        [Fx]: "retry linked",
        [fx]: "fallback linked",
        [zx]: "fallback failed",
        [kx]: "link stalled",
        [sx]: "link left pending",
        [ax]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Nx(xx, px, gx) {
      return xx === Fx ? "program retry" : xx === bx ? "program link" : xx === kx ? "program link stall" : xx === sx ? "program link pending" : xx === fx || xx === zx || xx === ax ? `program ${px} ${gx}` : "program"
    }
    const lx = 6,
      Ix = 7,
      cx = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [lx]: "meshes pack retry recovered",
        [Ix]: "meshes pack retry failed"
      };

    function vx(xx, px) {
      return xx !== Zx.p.RenderInternal ? null : px === lx ? "recovered" : px === Ix ? "failed" : null
    }

    function dx(xx) {
      return "recovered" === xx ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Yx = {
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
      qx = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      hx = {
        11: "none read after view",
        12: "some read after view"
      },
      nx = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...hx,
        13: "underwater twins path",
        14: "underwater twins tripped",
        15: "underwater twins built"
      },
      ox = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function Lx(xx, px) {
      return xx === Zx.p.RenderSerialLinks && void 0 !== hx[px]
    }

    function Tx(xx, px) {
      return xx === Zx.p.RenderInternal && (px >>> 8 & 255) === sx
    }

    function Cx(xx, px) {
      return xx === Zx.p.RenderSerialLinks && void 0 !== ox[15 & px]
    }
    const Hx = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Bx(xx, px) {
      var gx;
      return null !== (gx = xx[px]) && void 0 !== gx ? gx : (0, Ux.b)(px)
    }

    function ex() {
      return (0, Ux.b)((0, Px.c)())
    }

    function Xx(xx, px) {
      switch (xx) {
        case Zx.p.RenderSceneRowNotDrawn:
          return {
            words: ` ${Bx(Yx,px)}`, instance: String(px), group: String(xx)
          };
        case Zx.p.RenderChunkMeshNotDrawn: {
          const gx = 0 === (128 & px) ? "" : " shortage",
            Zx = px >>> 8;
          return {
            words: ` ${Bx(qx,127&px)}${gx}${0===Zx?"":` kind ${(0,Ux.b)(Zx)}`}`,
            instance: String(px),
            group: String(xx)
          }
        }
        case Zx.p.RenderInternal: {
          const gx = Bx(cx, 255 & px),
            Zx = px >>> 8 & 255;
          if (0 === Zx) {
            const Zx = vx(xx, px);
            return null !== Zx ? {
              words: ` ${gx}`,
              instance: String(px),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Zx
              }
            } : {
              words: ` ${gx}`,
              instance: String(px),
              group: String(xx)
            }
          }
          const Px = Bx(wx, Zx),
            bx = px >>> 16;
          return {
            words: ` ${gx} ${Px} program ${(0,Ux.b)(bx)}`,
            instance: `${gx} ${Px} ${bx}`,
            group: Nx(Zx, Px, gx),
            gpuDetails: {
              programFailure: Px,
              program: String(bx)
            }
          }
        }
        case Zx.p.RenderSerialLinks: {
          if (Cx(xx, px)) {
            const xx = function(xx) {
              const px = (px, gx) => (0, Ux.b)(xx >>> px & (1 << gx) - 1),
                gx = xx >>> 30 & 1 ? " restored" : "";
              return `link census ${ox[15&xx]} linked ${px(22,8)} failed ${px(4,6)} retried ${px(10,6)} fallback ${px(16,6)}${gx}`
            }(px);
            return {
              words: ` ${xx}`,
              instance: String(15 & px),
              group: "link census",
              gpuDetails: {
                linkCensus: xx
              }
            }
          }
          const gx = Bx(nx, px);
          return {
            words: ` ${gx}`,
            instance: String(px),
            group: String(xx),
            gpuDetails: {
              serialLinks: gx
            }
          }
        }
        case Zx.p.RenderGlErrorAfterRestore: {
          const gx = Bx(Hx, 65535 & px),
            Zx = px >>> 16,
            Px = 65535 !== Zx;
          return {
            words: ` ${gx}${Px?` program ${(0,Ux.b)(Zx)}`:""}`,
            instance: String(px),
            group: String(xx),
            gpuDetails: Px ? {
              glError: gx,
              program: String(Zx)
            } : {
              glError: gx
            }
          }
        }
        default:
          return null
      }
    }
    const yx = 2,
      Dx = new Map;

    function Jx(xx) {
      let {
        group: px,
        instance: gx
      } = xx, Zx = Dx.get(px);
      return void 0 === Zx && (Zx = [], Dx.set(px, Zx)), !Zx.includes(gx) && (Zx.length >= yx || (Zx.push(gx), !1))
    }

    function Qx() {
      return Dx.size > 0
    }

    function Kx() {
      Dx.clear()
    }
  },
  39500: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      d: () => Ux
    });
    var Zx = gx(39504);
    const Px = new WeakSet;
    const Ux = {
        webgpu: async () => (function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === xx || Px.has(xx.prototype)) return;
          Px.add(xx.prototype);
          const px = xx.prototype.requestDevice;
          xx.prototype.requestDevice = function(xx) {
            var gx;
            const Px = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.requiredLimits) && void 0 !== gx ? gx : {},
              Ux = Object.keys(Px).filter((xx => !(xx in this.limits)));
            if (0 === Ux.length) return px.call(this, xx);
            const bx = Object.fromEntries(Object.entries(Px).filter((xx => {
              let [px] = xx;
              return px in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Ux.join(", ")}`), (0, Zx.reportDroppedRequiredLimits)(Ux), px.call(this, {
              ...xx,
              requiredLimits: bx
            })
          }
        }(), (await gx.e(8).then((() => gx(45896)))).bloxdWasmWebgpu),
        webgl: async () => (await gx.e(6).then((() => gx(45905)))).bloxdWasmWebgl,
        webgl1: async () => (await gx.e(7).then((() => gx(45919)))).bloxdWasmWebgl1
      },
      bx = async () => (await gx.e(5).then((() => gx(45929)))).compileAnimationPackInWasm
  },
  39497: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx
    });
    var Zx = gx(959),
      Px = gx(110),
      Ux = gx(819);
    const bx = new Set(["android", "ios"]);
    let Fx = null;

    function fx() {
      return Fx ??= function() {
        let xx = null;
        try {
          var px, gx, Px;
          const bx = document.createElement("canvas"),
            Fx = {
              powerPreference: Ux.e
            };
          if (xx = null !== (px = bx.getContext("webgl2", Fx)) && void 0 !== px ? px : bx.getContext("webgl", Fx), !xx) return null;
          const fx = xx.getExtension("WEBGL_debug_renderer_info");
          if (!fx) return "unknown";
          const zx = String(null !== (gx = xx.getParameter(fx.UNMASKED_RENDERER_WEBGL)) && void 0 !== gx ? gx : "");
          return "" === zx ? "unknown" : (0, Zx.o)(String(null !== (Px = xx.getParameter(fx.UNMASKED_VENDOR_WEBGL)) && void 0 !== Px ? Px : ""), zx)
        } catch {
          return null
        } finally {
          try {
            var bx, Fx;
            null === (bx = xx) || void 0 === bx || null === (Fx = bx.getExtension("WEBGL_lose_context")) || void 0 === Fx || Fx.loseContext()
          } catch {}
        }
      }(), Fx
    }

    function zx(xx) {
      const px = (0, Px.pageOperatingSystem)();
      return null === px ? null : function(xx, px, gx) {
        const Px = "software_adapter" === xx.reason ? null : xx.adapter,
          Ux = null === Px || "" === Px.vendor ? null : (0, Zx.k)(Px.vendor, Px.architecture);
        return null !== Ux && "other_intel" !== Ux ? Ux : bx.has(px) ? null : gx()
      }(xx, px, fx)
    }
  },
  39585: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ix,
      d: () => qx
    });
    var Zx = gx(8713),
      Px = gx(32),
      Ux = gx(5770),
      bx = gx(6830),
      Fx = gx(39588),
      fx = gx(8708),
      zx = gx(39596);

    function kx(xx, px) {
      const gx = (0, fx.c)(px.variants);
      return xx.setShaderPack(gx.variantFlags, gx.hooks, gx.moduleCodes, (0, zx.J)(px.layers), zx.k[px.policy], px.keepCircleShadows)
    }
    const sx = 0,
      ax = 1,
      wx = 2,
      Nx = 4,
      lx = "shaderPack:failedToCompile";
    class Ix extends Error {
      constructor(xx) {
        super(`the shader pack can't run in this game: ${xx}`), this.messageKey = xx, this.name = "ShaderPackJoinError"
      }
    }
    const cx = "strict";

    function vx(xx) {
      var px;
      return null !== (px = xx.harnessPolicy) && void 0 !== px ? px : cx
    }
    class dx {
      constructor(xx) {
        this.deps = xx, this.pagePack = void 0, this.loaded = null, this.policy = cx, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = xx.load().catch((px => (xx.warn("the shader pack could not load: the game draws without it", px), {
          status: "none"
        }))).then((async xx => (this.loaded = xx, "active" === xx.status && (this.handOverToPreviews(xx.pack, vx(xx)), this.policy = await this.homePolicy(xx), this.handOver()), xx)))
      }
      async join(xx) {
        this.leave();
        const px = this.game,
          [gx, Px] = await Promise.all([this.pagePack, this.policyOf(xx)]);
        if (px !== this.game || "none" === gx.status) return null;
        const Ux = "active" === gx.status ? gx.pack.variants : gx.variants,
          bx = (0, Zx.r)(Ux, Px);
        if (bx && "active" === gx.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (bx) {
          const xx = this.cantRun(gx, Px);
          if (null !== xx) return xx
        } else if ("blocked" === gx.status || null === this.deps.core) return null;
        return this.policy = Px, this.handOver(), bx && this.refused ? lx : (this.joined = !0, this.offInThisGame = !bx, null)
      }
      async joinWithoutGame() {
        this.leave();
        const xx = await this.pagePack;
        if ("active" !== xx.status) return;
        const px = vx(xx);
        px !== this.policy && (this.policy = px, this.handOver())
      }
      async replay(xx) {
        const px = this.join(xx);
        this.replayGame = this.game;
        const gx = await px;
        null === gx ? this.playable() : this.deps.failInGame(gx, !1)
      }
      cantRun(xx, px) {
        const {
          core: gx,
          noWebGpu: Zx
        } = this.deps;
        if ("blocked" === xx.status) {
          return "shaderPack:failedUnchecked" === xx.messageKey && null === gx && Zx.noAdapter ? Zx.messageKey : xx.messageKey
        }
        return this.refused || this.failedPolicies.has(px) ? lx : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var xx;
        return this.runsInJoinedGame() && "active" === (null === (xx = this.loaded) || void 0 === xx ? void 0 : xx.status) ? function(xx, px) {
          const gx = xx.filter((xx => (0, Zx.r)([xx], px))),
            Px = xx => gx.some((px => px[xx]));
          return {
            sceneDepth: Px("sceneDepth"),
            sunShadow: Px("sunShadow"),
            airShadow: Px("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(lx);
          else {
            null !== this.couldntRun ? this.notify(Ux.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [xx, px] of this.fallbackPolicies) px.has(this.policy) && this.notifyFallback(xx)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(xx) {
        for (const {
            code: px,
            detail: gx
          }
          of xx) {
          if (px !== bx.p.RenderShaderPackNotRun) continue;
          const xx = 255 & gx;
          switch (xx) {
            case sx:
              this.refused = !0, this.failed();
              break;
            case ax:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case wx:
            case Nx: {
              const px = xx === Nx ? "sky" : "model";
              let gx = this.fallbackPolicies.get(px);
              gx || (gx = new Set, this.fallbackPolicies.set(px, gx)), gx.add(this.policy), this.playing && this.notifyFallback(px);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(lx) : this.failedWhileJoining = !0)
      }
      fail(xx) {
        const px = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(xx, px)
      }
      notifyFallback(xx) {
        this.notified.has(xx) || (this.notified.add(xx), this.notify(Ux.i[xx].notice))
      }
      notify(xx, px) {
        const gx = this.game;
        this.deps.notify(xx, (() => gx === this.game && this.joined), px)
      }
      handOver() {
        var xx;
        const {
          core: px
        } = this.deps;
        null !== px && "active" === (null === (xx = this.loaded) || void 0 === xx ? void 0 : xx.status) && (kx(px, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(xx, px) {
        const {
          previews: gx
        } = this.deps;
        null !== gx && kx(gx, {
          ...xx,
          policy: px
        })
      }
      homePolicy(xx) {
        const px = this.deps.likelyGame();
        return null !== xx.harnessPolicy || null === px ? Promise.resolve(vx(xx)) : this.policyOf(px)
      }
      policyOf(xx) {
        return this.deps.policyOf(xx).catch((xx => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", xx), cx)))
      }
    }
    const Yx = "wasmShaderPackNotice";

    function qx(xx, px, Zx, bx) {
      return Promise.resolve().then((() => gx(4909))).then((px => {
        let {
          noteShaderPackPresetRenderer: gx
        } = px;
        gx((() => Promise.resolve(null !== xx)))
      })).catch((xx => {
        bx("the shader pack preset test could not load", xx)
      })), Px.m.subscribe(Yx, (xx => {
        let {
          translationKey: px,
          stillCurrent: gx,
          reasonKey: Zx
        } = xx;
        gx() && Px.m.Ak("chat", (0, Ux.l)(px, Zx))
      })), new dx({
        load: hx,
        policyOf: nx,
        likelyGame: Fx.i,
        core: xx,
        previews: px,
        noWebGpu: Zx,
        notify: (xx, px, gx) => {
          const Zx = {
            translationKey: xx,
            stillCurrent: px,
            reasonKey: gx
          };
          Px.m.Ak(Yx, Zx, !0)
        },
        failInGame: (xx, px) => {
          px && gx.e(287).then((() => gx(42954))).then((xx => {
            let {
              reportShaderPackFailedInGame: px
            } = xx;
            px()
          })).catch((xx => {
            bx("the shader pack's failure could not be reported", xx)
          })), Px.m.Ak(Ux.f, xx)
        },
        warn: bx
      })
    }
    async function hx() {
      const [{
        shaderPackPage: xx,
        harnessShaderPackMode: px
      }, {
        shaderPackTextures: Zx
      }] = await Promise.all([Promise.resolve().then((() => gx(4873))), Promise.resolve().then((() => gx(4916)))]), Px = await xx.load();
      return "active" !== Px.status ? Px : {
        status: "active",
        pack: {
          variants: Px.pack.variants,
          layers: Zx().layers,
          keepCircleShadows: Px.pack.keepCircleShadows
        },
        harnessPolicy: px()
      }
    }
    async function nx(xx) {
      var px;
      const [{
        shaderPackPage: Zx,
        harnessShaderPackMode: Px
      }, {
        getShaderPackPolicy: Ux
      }] = await Promise.all([Promise.resolve().then((() => gx(4873))), gx.e(121).then((() => gx(54524)))]);
      return await Zx.load(), null !== (px = Px()) && void 0 !== px ? px : Ux(xx)
    }
  },
  39619: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      f: () => Ix,
      j: () => fx,
      l: () => zx,
      o: () => kx,
      r: () => ax
    });
    var Zx = gx(39295),
      Px = gx(39628);
    const Ux = "atlas:",
      bx = 3e4;
    class Fx extends Error {
      constructor(xx, px) {
        super(`fetching ${xx} answered HTTP ${px}`), this.url = xx, this.status = px, this.name = "TerrainTextureFetchError"
      }
    }

    function fx(xx) {
      if (!xx.startsWith(Ux)) return null;
      const px = Number(xx.slice(Ux.length));
      return Number.isInteger(px) && px >= 0 ? px : null
    }
    async function zx() {
      const xx = await gx.e(262).then((() => gx(37166)));
      return {
        atlasSheets: xx.blockAtlasUrls,
        texture: px => {
          var gx, Zx, Ux;
          return null !== (gx = null !== (Zx = null !== (Ux = xx.animatedBlockTextures[px]) && void 0 !== Ux ? Ux : xx.rotatedBlockTextures[px]) && void 0 !== Zx ? Zx : Px.b[px]) && void 0 !== gx ? gx : null
        }
      }
    }
    async function kx(xx) {
      const px = new AbortController,
        gx = setTimeout((() => {
          px.abort(new DOMException(`${xx} took over ${bx} ms`, "TimeoutError"))
        }), bx);
      let Zx;
      try {
        const gx = await fetch(xx, {
          signal: px.signal
        });
        if (!gx.ok) throw new Fx(xx, gx.status);
        Zx = await gx.blob()
      } finally {
        clearTimeout(gx)
      }
      const Px = await createImageBitmap(Zx, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return ax(Px)
      } finally {
        Px.close()
      }
    }
    const sx = 8192;

    function ax(xx) {
      const {
        width: px,
        height: gx
      } = xx, Px = Math.max(1, Math.min(gx, sx)), Ux = (0, Zx.h)(px, Px, {
        willReadFrequently: !0
      });
      if (!Ux) throw new Error("no 2D context to read the texture back");
      Ux.globalCompositeOperation = "copy";
      const bx = new Uint8Array(px * gx * 4);
      for (let Zx = 0; Zx < gx; Zx += Px) {
        const Fx = Math.min(Px, gx - Zx);
        Ux.drawImage(xx, 0, Zx, px, Fx, 0, 0, px, Fx), bx.set(Ux.getImageData(0, 0, px, Fx).data, Zx * px * 4)
      }
      return {
        width: px,
        height: gx,
        pixels: bx
      }
    }
    async function wx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kx;
      const Zx = [],
        Px = await Promise.all(xx.map((async xx => {
          var Px, bx;
          const Fx = null !== (Px = null === (bx = px.decoded) || void 0 === bx ? void 0 : bx.call(px, xx)) && void 0 !== Px ? Px : null,
            zx = null === Fx ? function(xx, px) {
              if (xx.startsWith(Ux)) {
                var gx;
                const Zx = fx(xx);
                return null === Zx ? null : null !== (gx = px.atlasSheets[Zx]) && void 0 !== gx ? gx : null
              }
              return px.texture(xx)
            }(xx, px) : null,
            kx = null !== Fx && void 0 !== Fx ? Fx : null === zx ? null : gx(zx);
          if (null === kx) return Zx.push({
            name: xx,
            url: zx,
            error: new Error(`no URL for terrain texture ${xx}`)
          }), null;
          try {
            const px = await kx;
            if (px.pixels.byteLength !== px.width * px.height * 4) throw new Error(`decoded ${px.pixels.byteLength} bytes for ${px.width}x${px.height} texels`);
            return {
              name: xx,
              texture: px
            }
          } catch (sx) {
            return Zx.push({
              name: xx,
              url: zx,
              error: sx
            }), null
          }
        }))),
        bx = Px.filter((xx => null !== xx)),
        Fx = new Uint32Array(2 * bx.length);
      bx.forEach(((xx, px) => {
        let {
          texture: gx
        } = xx;
        Fx[2 * px] = gx.width, Fx[2 * px + 1] = gx.height
      }));
      return {
        handOver: {
          names: bx.map((xx => {
            let {
              name: px
            } = xx;
            return px
          })),
          textures: bx.map((xx => {
            let {
              texture: px
            } = xx;
            return px.pixels
          })),
          sizes: Fx
        },
        failures: Zx
      }
    }
    const Nx = [2e3, 1e4, 3e4, 6e4, 12e4];

    function lx() {}
    class Ix {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nx,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = xx, this.retryMs = px, this.keepBelow = gx, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zx,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Zx = ++this.started,
          Px = {
            decode: gx.decode,
            wholeAtlas: gx.wholeAtlas
          };
        return this.loadAndHandOver(px, Px, xx, (() => {
          var xx;
          return Zx < this.landed || !1 === (null === (xx = gx.wanted) || void 0 === xx ? void 0 : xx.call(gx))
        }), {
          onTaken: (xx, gx) => {
            this.landed = Zx, this.current = {
              mine: Zx,
              sources: px,
              load: Px,
              gs: xx,
              failed: gx
            }
          }
        })
      }
      restore(xx) {
        var px;
        const gx = this.current;
        if (null === gx) return Promise.resolve(null);
        if ((null === (px = this.restoring) || void 0 === px ? void 0 : px.mine) === gx.mine) return this.restoring.done;
        const Zx = {
          mine: gx.mine,
          done: this.restoreLanded(gx, xx).finally((() => {
            this.restoring === Zx && (this.restoring = null)
          }))
        };
        return this.restoring = Zx, Zx.done
      }
      async restoreLanded(xx, px) {
        const gx = () => this.landed !== xx.mine,
          {
            gs: Zx
          } = xx;
        if (null !== Zx) return this.stopped() ? null : this.core.setTerrainTextures(Zx.names, Zx.textures, Zx.sizes);
        let Px = px;
        for (let Ux = 0;; Ux++) {
          const px = this.retryMs.at(Ux),
            Zx = {
              allOrNothingExcept: void 0 === px ? void 0 : xx.failed
            },
            bx = await this.loadAndHandOver(xx.sources, xx.load, Px, gx, Zx);
          if (!1 !== bx || void 0 === px || this.stopped()) return bx;
          if (Px = lx, await new Promise((xx => {
              setTimeout(xx, px)
            })), gx()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Ux = this.core.terrainTextureNames();
        var bx;
        if (0 === Ux.length) return null === (bx = Px.onTaken) || void 0 === bx || bx.call(Px, null, new Set), !0;
        let Fx, zx;
        try {
          Fx = await xx(), zx = await wx(Ux, Fx, px.decode)
        } catch (Ix) {
          return Zx() ? null : (gx({
            name: null,
            url: null,
            error: Ix
          }), !1)
        }
        if (Zx() || this.stopped()) return null;
        for (const fx of zx.failures) gx(fx);
        const kx = Px.allOrNothingExcept;
        if (void 0 !== kx && zx.failures.some((xx => {
            let {
              name: px
            } = xx;
            return null === px || !kx.has(px)
          })) || !0 === px.wholeAtlas && zx.failures.some((xx => {
            let {
              name: px
            } = xx;
            return null === px || null !== fx(px)
          }))) return !1;
        const {
          handOver: sx
        } = zx, ax = function(xx) {
          return xx.textures.reduce(((xx, px) => xx + px.byteLength), 0)
        }(sx) < this.keepBelow, Nx = this.core.setTerrainTextures(sx.names, sx.textures, sx.sizes, ax ? void 0 : () => {
          !async function(xx, px) {
            await px;
            for (const {
                buffer: Zx
              }
              of xx) {
              const xx = Zx;
              var gx;
              if (!xx.detached) null === (gx = xx.transfer) || void 0 === gx || gx.call(xx, 0)
            }
          }(sx.textures, Fx.heldUntil)
        });
        if (Nx) {
          var lx;
          const xx = new Set(zx.failures.flatMap((xx => {
            let {
              name: px
            } = xx;
            return null === px ? [] : [px]
          })));
          null === (lx = Px.onTaken) || void 0 === lx || lx.call(Px, ax ? sx : null, xx)
        }
        return Nx
      }
    }
  },
  36871: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      i: () => ax,
      k: () => kx
    });
    var Zx = gx(959),
      Px = gx(110),
      Ux = gx(816),
      bx = gx(1040);
    const Fx = new Set(["mali_bifrost"]);

    function fx() {
      return !1
    }

    function zx() {
      if (bx.e) return;
      const xx = (0, Px.pageOperatingSystem)();
      if ("android" !== xx && "windows" !== xx) return;
      if ("windows" === xx) {
        if ((0, bx.c)("webgl_default")) return;
        return xx => "qualcomm" === (0, Px.normaliseGpuVendor)((0, Ux.c)(xx).vendor)
      }
      const px = (0, Zx.y)();
      return null !== px && Fx.has(px) ? (0, bx.c)("bifrost_webgl2") ? void 0 : xx => (0, Zx.w)((0, Ux.c)(xx).vendor, px) : (0, bx.c)("webgl_default") ? void 0 : fx
    }

    function kx(xx, px) {
      return "override" === xx ? () => !0 : "setting" === xx ? sx : px()
    }

    function sx(xx) {
      const {
        vendor: px,
        architecture: gx
      } = (0, Ux.c)(xx);
      return "powervr_rogue" !== (0, Zx.k)(px, gx) || "powervr_b_d" === (0, Zx.y)()
    }
    async function ax(xx) {
      try {
        const px = kx(xx ? "setting" : "default", zx),
          gx = navigator.gpu;
        if (void 0 === px || px === fx || void 0 === gx) return !1;
        const Zx = await (0, Ux.q)(gx, {
          seed: !1,
          compatibility: px
        });
        return "string" !== typeof Zx && Zx.compatibility && !(0, Ux.k)(Zx.adapter)
      } catch (px) {
        return console.error("WebGPU compatibility-mode adapter request failed.", px), !1
      }
    }
  },
  39513: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      e: () => zx
    });
    var Zx = gx(110),
      Px = gx(5950);
    const Ux = "webgpuPipeline";

    function bx(xx) {
      return xx.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Fx = null;

    function fx() {
      if (null === Fx) try {
        xx = (0, Zx.getBrowserName)(), px = (0, Zx.getBrowserVersion)(), gx = (0, Zx.getOperatingSystem)(), Px = (0, Zx.getOperatingSystemVersion)(), Fx = `${xx.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===px?"unknown":bx(px)}-${gx}${void 0===Px?"":`_${bx(Px)}`}`
      } catch (Ux) {
        console.warn("The user agent couldn't be read for its browser code", Ux), Fx = "unknown"
      }
      var xx, px, gx, Px;
      return Fx
    }

    function zx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const px = `WGPU-${fx()}`,
        Zx = (xx, Zx) => {
          const {
            reason: bx,
            message: Fx
          } = Zx, fx = String(Fx);
          if ((0, Px.x)(bx, fx)) return;
          const zx = {
            pipeline: null !== xx && void 0 !== xx ? xx : "",
            reason: String(bx),
            browserMessage: fx
          };
          Promise.resolve().then((() => gx(39504))).then((xx => {
            let {
              reportCrash: gx
            } = xx;
            gx({
              kind: "coreError",
              code: px,
              site: Ux,
              fatal: !1,
              message: `${zx.pipeline} ${zx.reason}: ${zx.browserMessage}`,
              details: zx,
              error: Zx
            })
          })).catch((xx => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", xx)
          }))
        },
        bx = xx.createRenderPipelineAsync;
      xx.createRenderPipelineAsync = function(xx) {
        return bx.call(this, xx).catch((px => {
          throw Zx(xx.label, px), px
        }))
      };
      const Fx = xx.createComputePipelineAsync;
      xx.createComputePipelineAsync = function(xx) {
        return Fx.call(this, xx).catch((px => {
          throw Zx(xx.label, px), px
        }))
      }
    }
  },
  39460: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      e: () => fx
    });
    var Zx = gx(819);
    let Px = !1;

    function Ux() {
      let xx = null;
      try {
        return xx = document.createElement("canvas").getContext("webgl2"), null !== xx
      } catch {
        return !1
      } finally {
        try {
          var px, gx;
          null === (px = xx) || void 0 === px || null === (gx = px.getExtension("WEBGL_lose_context")) || void 0 === gx || gx.loseContext()
        } catch {}
      }
    }

    function bx() {
      "hidden" === document.visibilityState && (Px = !1, document.removeEventListener("visibilitychange", bx))
    }

    function Fx() {
      Px || "visible" !== document.visibilityState || !(0, Zx.u)() && !Ux() || (Px = !0, document.addEventListener("visibilitychange", bx))
    }

    function fx() {
      return Px || Ux()
    }
  },
  8708: (xx, px, gx) => {
    gx.d(px, {
      c: () => Cx,
      f: () => Hx,
      h: () => ox,
      k: () => nx
    });
    var Zx = gx(8713);
    const Px = 8,
      Ux = 3,
      bx = 1,
      Fx = 2,
      fx = 4,
      zx = 8,
      kx = 16,
      sx = 32,
      ax = 64,
      wx = 128,
      Nx = 256,
      lx = 512,
      Ix = 1024,
      cx = 2048,
      vx = 16384,
      dx = 32768,
      Yx = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Zx.l, Zx.h];

    function qx(xx) {
      if (!xx) return 0;
      const px = Yx.indexOf(xx);
      if (px <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return px
    }

    function hx(xx) {
      if (0 === xx) return null;
      const px = Yx[xx];
      if (void 0 === px) throw new Error(`${xx} is not a shader pack hook function id`);
      return px
    }

    function nx(xx) {
      const px = Zx.e.length;
      return {
        strict: xx >= px,
        program: Zx.e[xx % px]
      }
    }

    function ox(xx) {
      return Number(xx.strict) * Zx.e.length + Zx.e.indexOf(xx.program)
    }

    function Lx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function Tx(xx) {
      if (null === xx) return 0;
      if (xx === Zx.l) return Nx;
      if (xx === Zx.h) return lx;
      throw new Error(`"${xx}" is not what bloxdSky calls`)
    }

    function Cx(xx) {
      const px = {
        variantFlags: new Uint16Array(Px),
        hooks: new Uint8Array(Px * Ux),
        moduleCodes: Array(Px).fill(""),
        reads: Array(2 * Px).fill("")
      };
      for (const gx of xx) {
        const xx = ox(gx.key),
          Zx = (xx, px) => null === gx.hooks.surface || gx.reads.fragment.includes(xx) ? 0 : px;
        px.variantFlags[xx] = (gx.sceneDepth ? bx : 0) | (gx.movesVertices ? Fx : 0) | (gx.sunShadow ? fx : 0) | (gx.airShadow ? zx : 0) | (gx.discards ? kx : 0) | Zx("localPosition", sx) | Zx("enchantSpeed", ax) | Zx("enchantTier", wx) | Tx(gx.sky) | (gx.noise ? Ix : 0) | (gx.stars ? cx : 0) | (gx.texel ? vx : 0) | (gx.skyCells ? dx : 0), px.hooks[xx * Ux] = qx(gx.hooks.vertex), px.hooks[xx * Ux + 1] = qx(gx.hooks.surface), px.hooks[xx * Ux + 2] = qx(gx.hooks.light), px.moduleCodes[xx] = gx.moduleCode, px.reads[2 * xx] = gx.reads.vertex.join(" "), px.reads[2 * xx + 1] = gx.reads.fragment.join(" ")
      }
      if (xx.some((xx => void 0 !== xx.retryModuleCode))) {
        const gx = Array(Px).fill("");
        for (const px of xx) gx[ox(px.key)] = px.retryModuleCode ?? "";
        px.moduleCodes.push(...gx)
      }
      return px
    }

    function Hx(xx) {
      const {
        hooks: px,
        moduleCodes: gx,
        reads: sx
      } = xx;
      return Array.from(xx.variantFlags, ((xx, ax) => {
        const wx = ax * Ux,
          Yx = gx[Px + ax];
        return {
          key: nx(ax),
          hooks: {
            vertex: hx(px[wx]),
            surface: hx(px[wx + 1]),
            light: hx(px[wx + 2])
          },
          moduleCode: gx[ax],
          sceneDepth: 0 !== (xx & bx),
          sunShadow: 0 !== (xx & fx),
          airShadow: 0 !== (xx & zx),
          movesVertices: 0 !== (xx & Fx),
          discards: 0 !== (xx & kx),
          sky: 0 !== (xx & Nx) ? Zx.l : 0 !== (xx & lx) ? Zx.h : null,
          noise: 0 !== (xx & Ix),
          stars: 0 !== (xx & cx),
          texel: 0 !== (xx & vx),
          skyCells: 0 !== (xx & dx),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(gx[ax]),
          reads: {
            vertex: Lx(sx[2 * ax]),
            fragment: Lx(sx[2 * ax + 1])
          },
          ...Yx ? {
            retryModuleCode: Yx
          } : {}
        }
      }))
    }
  },
  39596: (xx, px, gx) => {
    gx.d(px, {
      A: () => Fx,
      D: () => fx,
      G: () => bx,
      J: () => dx,
      K: () => Ix,
      L: () => cx,
      M: () => vx,
      c: () => Px,
      d: () => Zx,
      f: () => lx,
      h: () => wx,
      k: () => Yx,
      n: () => kx,
      p: () => sx,
      s: () => Ux,
      w: () => zx
    });
    const Zx = 3,
      Px = 0,
      Ux = 1,
      bx = 2,
      Fx = {
        uniform: 3,
        fw: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      fx = 10,
      zx = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      kx = {
        texture: 14,
        sampler: 15
      },
      sx = 256,
      ax = "BloxdPackInputs",
      wx = "bloxdPackInputs",
      Nx = [{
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
      lx = 80;

    function Ix() {
      const xx = Nx.map((xx => {
          let {
            name: px,
            type: gx
          } = xx;
          return `    ${px}: ${gx},\n`
        })).join(""),
        px = `@group(${Zx})`,
        gx = kx;
      return `struct ${ax} {\n${xx}}\n${px} @binding(${Px}) var<uniform> ${wx}: ${ax};\n${px} @binding(${gx.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${px} @binding(${gx.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function cx() {
      const xx = new Uint8Array(sx * sx * 4);
      for (let px = 0; px < xx.length; px++) {
        let gx = px ^ px >>> 16;
        gx = Math.imul(gx, 2146121005), gx ^= gx >>> 15, gx = Math.imul(gx, 2221713035), xx[px] = (gx ^ gx >>> 16) >>> 24
      }
      return xx
    }

    function vx(xx, px) {
      const gx = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, lx),
        [Zx, Px, Ux, bx, Fx, fx] = Nx;
      gx.setFloat32(Zx.offset, px.seconds, !0), gx.setUint32(Px.offset, px.lit ? 1 : 0, !0);
      for (let zx = 0; zx < 3; zx++) gx.setInt32(Ux.offset + 4 * zx, px.renderOffset[zx], !0), gx.setFloat32(bx.offset + 4 * zx, px.sunDirection[zx], !0), gx.setFloat32(Fx.offset + 4 * zx, px.eyePosition[zx], !0), gx.setFloat32(fx.offset + 4 * zx, px.shadowDirection[zx], !0)
    }

    function dx(xx) {
      const px = new Uint32Array(Math.max(1, xx.length));
      return xx.forEach(((xx, gx) => {
        let {
          id: Zx,
          rotation: Px
        } = xx;
        px[gx] = 65535 & Zx | (3 & Px) << 16
      })), px
    }
    const Yx = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8713: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      g: () => Ux,
      h: () => bx,
      l: () => Px,
      o: () => zx,
      r: () => kx,
      s: () => Fx,
      t: () => fx
    });
    const Zx = ["terrain", "liquid", "model", "sky"],
      Px = "bloxdSkyLight",
      Ux = "bloxdSky",
      bx = "bloxdDefaultSkyLight";

    function Fx() {
      const xx = [];
      for (const px of [!1, !0])
        for (const gx of Zx) xx.push({
          strict: px,
          program: gx
        });
      return xx
    }

    function fx(xx) {
      return `${xx.strict?"strict":"allow"}.${xx.program}`
    }

    function zx(xx) {
      return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
    }

    function kx(xx, px) {
      return "off" !== px && (null === xx || xx.some((xx => xx.key.strict === ("strict" === px) && !zx(xx))))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);