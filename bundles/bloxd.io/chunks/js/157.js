export const id = 157;
export const ids = [157];
export const modules = {
  35794: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      f: () => cx
    });
    var rx = Ox(295),
      Kx = Ox(136),
      hx = Ox(35802);

    function cx() {
      var xx, Hx, Ox;
      return null !== (xx = (0, rx.k)(null !== (Hx = null === (Ox = (0, Kx.m)()) || void 0 === Ox ? void 0 : Ox.renderer) && void 0 !== Hx ? Hx : null, (0, Kx.l)())) && void 0 !== xx ? xx : "unknown"
    }

    function Jx(xx, Hx, Ox, rx, Kx) {
      const cx = null === Hx ? "untimed" : `${Math.round(Hx)} ms`;
      return `frames stalled, ${Ox}, gpu ${(0,hx.d)(Kx)}, blocking ${cx}, drawn ${Math.round(xx)} ms apart, timers ${rx.timers}, timer gap ${Math.round(rx.longestGapMs)} ms`
    }
  },
  38617: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx
    });
    var rx = Ox(10444),
      Kx = Ox(38547),
      hx = Ox(38622);
    const cx = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Jx = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function tx(xx, Hx) {
      if (xx instanceof Kx.e) return {
        at: cx[Hx],
        code: 0
      };
      const Ox = (0, rx.i)(xx),
        tx = "number" === typeof Ox ? Ox : 0;
      return null !== (0, hx.e)(tx).name ? {
        at: "refused",
        code: tx
      } : {
        at: Jx[Hx],
        code: tx
      }
    }
  },
  10444: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => cx,
      j: () => Jx,
      m: () => Sx,
      p: () => tx
    });
    var rx = Ox(212),
      Kx = Ox(5712);

    function hx(xx) {
      return cx(xx) === rx.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function cx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }

    function Jx(xx) {
      var Hx;
      return null !== (Hx = Object.keys(Kx.d).find((Hx => Kx.d[Hx] === xx))) && void 0 !== Hx ? Hx : null
    }

    function tx(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Sx = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35802: (xx, Hx, Ox) => {
    function rx(xx) {
      return String(xx).replace(/\d/g, (xx => String.fromCharCode(97 + Number(xx))))
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  38622: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      e: () => tx,
      i: () => cx,
      l: () => Kx
    });
    var rx = Ox(212);

    function Kx(xx) {
      const Hx = xx.endsWith(rx.n);
      return {
        text: (Hx ? xx.slice(0, -rx.n.length) : xx) || null,
        dropsCache: Hx
      }
    }
    const hx = "Either your internet isn't working or this is a bug.";

    function cx(xx, Hx) {
      const Ox = tx(xx);
      return null !== Ox.name && "" === rx.e[Ox.name].text && null !== Hx ? Hx : Ox.reason
    }
    const Jx = "You were removed from the game.";

    function tx(xx) {
      var Hx;
      let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Kx = null !== (Hx = Object.keys(rx.e).find((Hx => rx.e[Hx].code === xx))) && void 0 !== Hx ? Hx : null;
      if (null === Kx) return {
        code: xx,
        name: Kx,
        reason: null !== Ox && void 0 !== Ox ? Ox : `${hx}\nCode: ${xx}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: cx,
        canReconnect: tx = !1
      } = rx.e[Kx], Sx = xx === rx.e.outdatedVersion.code || xx === rx.e.loadRecaptchaError.code;
      return {
        code: xx,
        name: Kx,
        reason: "" !== cx ? cx : null !== Ox && void 0 !== Ox ? Ox : xx === rx.e.gameOrPluginKick.code ? Jx : `Code: ${xx}`,
        canReconnect: tx,
        automaticallyReconnect: xx === rx.e.customGameUpdated.code || xx === rx.e.duplicateLobbyNameError.code,
        requiresRefresh: Sx
      }
    }
  },
  38560: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      f: () => Dx,
      j: () => cx,
      l: () => Kx,
      p: () => Jx,
      s: () => Sx
    });
    class rx extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Kx(xx) {
      return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
    }
    const hx = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function cx(xx) {
      var Hx;
      return xx instanceof WebAssembly.RuntimeError || xx instanceof rx || Kx(xx) && hx.test(null !== (Hx = xx.stack) && void 0 !== Hx ? Hx : "")
    }

    function Jx(xx, Hx) {
      if (cx(xx)) throw xx;
      console.error(Hx, xx)
    }

    function tx(xx, Hx, Ox, Kx, hx) {
      if (Hx % Kx !== 0 || Hx + Ox > xx.byteLength) throw new rx(`${hx}: ${Ox} bytes at ${Hx}, ${Kx}-aligned, outside ${xx.byteLength} bytes of memory`)
    }

    function Sx(xx, Hx, Ox, rx, Kx) {
      return 0 === Ox ? null : (tx(Hx, Ox, rx * xx.BYTES_PER_ELEMENT, xx.BYTES_PER_ELEMENT, Kx), new xx(Hx, Ox, rx))
    }

    function Dx(xx, Hx, Ox, rx, Kx) {
      return 0 === Hx ? null : (tx(xx, Hx, Ox, rx, Kx), new DataView(xx, Hx, Ox))
    }
  },
  38455: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => HH,
      B: () => rH,
      E: () => kx,
      G: () => JH,
      K: () => cH,
      N: () => KH,
      O: () => SH,
      Q: () => PH,
      S: () => tH,
      W: () => hH,
      _: () => DH,
      cb: () => nx,
      d: () => mx,
      eb: () => IH,
      fb: () => AH,
      g: () => zH,
      h: () => uH,
      i: () => NH,
      ib: () => lx,
      jb: () => ex,
      l: () => aH,
      m: () => XH,
      q: () => TH,
      u: () => fH,
      x: () => FH
    });
    var rx = Ox(390),
      Kx = Ox(289),
      hx = Ox(295),
      cx = Ox(17),
      Jx = Ox(4160),
      tx = Ox(812),
      Sx = Ox(5612),
      Dx = Ox(4128),
      ox = Ox(5005),
      ix = Ox(99),
      Xx = Ox(142),
      Ix = Ox(385),
      jx = Ox(29),
      Nx = Ox(381),
      Ax = Ox(120),
      fx = Ox(757),
      Tx = Ox(835),
      ax = Ox(369),
      Px = Ox(136),
      zx = Ox(128),
      Wx = Ox(5964),
      Yx = Ox(38463),
      Fx = Ox(1999),
      ux = Ox(38466),
      dx = Ox(38475),
      Gx = Ox(35905),
      bx = Ox(38482),
      Mx = Ox(38488);
    const Qx = "bloxd-webgpuOffAfterLoss",
      mx = "context:webgl",
      sx = "probe:threw";

    function nx(xx) {
      return xx.includes("Web page caused context loss and was blocked")
    }

    function lx() {
      const xx = document.createElement("canvas");
      let Hx = "";
      xx.addEventListener("webglcontextcreationerror", (xx => {
        Hx = xx.statusMessage
      }));
      try {
        var Ox, rx;
        null === (Ox = xx.getContext("webgl")) || void 0 === Ox || null === (rx = Ox.getExtension("WEBGL_lose_context")) || void 0 === rx || rx.loseContext()
      } catch (Kx) {
        return String(Kx)
      }
      return Hx
    }

    function ex(xx) {
      let Hx;
      try {
        Hx = xx.getContext("webgl", {
          powerPreference: Px.c
        })
      } catch {
        Hx = null
      }
      if (null === Hx) return null;
      let Ox = null;
      try {
        const xx = Hx.getParameter(Hx.MAX_TEXTURE_SIZE);
        Ox = "number" === typeof xx && xx > 0 ? xx : null
      } catch {
        Ox = null
      }
      try {
        var rx;
        null === (rx = Hx.getExtension("WEBGL_lose_context")) || void 0 === rx || rx.loseContext()
      } catch {}
      return Ox
    }
    const px = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function Ex() {
      return "ios" === (0, ix.getOperatingSystem)() ? "ios" : "other"
    }
    const Rx = "mali_valhall",
      Ux = new Set(["nvidia_pre_turing"]),
      qx = new Set(["intel_gen7_8"]),
      Lx = new Set(["powervr_rogue"]);

    function Vx(xx, Hx, Ox) {
      return px.has(xx) ? "android_arm" === xx && Hx === Rx && "mobileAndroid" !== Ox ? "webgpu_default" : "webgl_default" : null
    }

    function wx(xx) {
      return function(xx) {
        try {
          return xx()
        } catch {
          return null
        }
      }((() => {
        var Hx, Ox, rx, cx;
        const Jx = null !== (Hx = null === (Ox = xx.info) || void 0 === Ox ? void 0 : Ox.vendor) && void 0 !== Hx ? Hx : "";
        return "windows" === (0, ix.getOperatingSystem)() && "" !== Jx && "intel" !== (0, ix.normaliseGpuVendor)(Jx) ? null : ((0, ix.seedGpuVendor)(Jx), (0, Tx.g)() ? "webgl_default" : Vx((0, Kx.j)(), (0, hx.d)(Jx, null !== (rx = null === (cx = xx.info) || void 0 === cx ? void 0 : cx.architecture) && void 0 !== rx ? rx : ""), Xx.siteUsed))
      }))
    }

    function Bx() {
      var xx;
      return {
        gpu: null !== (xx = navigator.gpu) && void 0 !== xx ? xx : null,
        webgl2: bx.d,
        webgl1: () => function(xx) {
          let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yx.e;
          try {
            Hx = xx.getContext("webgl")
          } catch {
            Hx = null
          }
          if (null === Hx) return [mx];
          const rx = [];
          try {
            for (const Kx of Ox.extensions) null === Hx.getExtension(Kx) && rx.push(Kx);
            for (const [Kx, hx] of Object.entries(Ox.limits)) {
              const xx = Hx[Kx],
                Ox = "number" === typeof xx ? Hx.getParameter(xx) : null;
              ("number" !== typeof Ox || Ox < hx) && rx.push(`limit:${Kx}`)
            }
            const xx = Hx.getShaderPrecisionFormat(Hx.VERTEX_SHADER, Hx.HIGH_FLOAT);
            (null === xx || xx.precision < Ox.vertexHighFloatBits) && rx.push("precision:vertex_high_float")
          } catch {
            rx.push(sx)
          }
          try {
            var Kx;
            null === (Kx = Hx.getExtension("WEBGL_lose_context")) || void 0 === Kx || Kx.loseContext()
          } catch {}
          return rx
        }(document.createElement("canvas")),
        webgl1First: () => gx((() => function(xx, Hx) {
          if ("chrome_os" !== xx) return !1;
          const Ox = Hx();
          return null !== Ox && Lx.has((0, hx.g)(Ox.vendor, Ox.renderer))
        }((0, ix.getOperatingSystem)(), Px.y))),
        offAfterLoss: xx => gx((() => xx ? (0, Nx.O)() : cx.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: ax.i,
        oldIntelDriver: xx => gx((() => (0, Ax.h)(xx))),
        intelGen9: xx => gx((() => (0, Ax.p)(xx))),
        storeIntelGen9Verdict: xx => {
          jx.g.setItem(Ax.B, xx)
        },
        gpuClassWebGlArm: wx,
        storeGpuClassVerdict: xx => {
          jx.g.setItem(Ax.A, xx)
        },
        gpuClassOnWebGl: xx => (0, fx.c)(xx),
        webGlDefaultFamily: xx => qx.has((0, hx.d)(xx.vendor, xx.architecture)),
        storeWebGlDefaultFamilyVerdict: xx => {
          jx.g.setItem(Ax.H, xx)
        },
        override: () => Zx(),
        claimed: () => {
          const xx = Cx((0, tx.n)());
          return "webgpu" === xx && (0, Tx.g)() ? null : xx
        },
        webGpuSetting: () => {
          const xx = jx.g.getItem(rx.bc);
          return "boolean" === typeof xx ? xx : null
        },
        heldBack: () => fx.g,
        storeHoldbackSpared: xx => {
          jx.g.setItem(Ax.z, xx)
        },
        intelGen9OnWebGl: () => fx.i,
        eI: () => gx((() => (0, ox.c)(ix.featureFlags.settings.canUseShaderPacks))),
        windows: () => gx((() => "windows" === (0, ix.getOperatingSystem)())),
        defaultCompatibility: Gx.c
      }
    }

    function Zx() {
      let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Jx.o)("render") && "webgl1" === (0, Jx.l)("renderer")) return "webgl1";
      const Hx = [() => new URLSearchParams(window.location.search).get(Dx.e), () => jx.g.getItem(Dx.h), () => {
        const Hx = localStorage.getItem(Qx);
        return null !== Hx && xx && localStorage.removeItem(Qx), "1" === Hx ? "webgl2" : null
      }];
      for (const Ox of Hx) {
        let xx = null;
        try {
          xx = Cx(Ox())
        } catch {}
        if (null !== xx) return xx
      }
      return null
    }

    function gx(xx) {
      try {
        return xx()
      } catch {
        return !1
      }
    }

    function Cx(xx) {
      return "lite" === xx ? "webgpu" : "webgl2" === xx || "babylon" === xx ? "webgl" : null
    }

    function kx(xx) {
      return "none" === xx || "compatibility_mode" === xx
    }
    async function yx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx();
      const Hx = await async function(xx) {
        const Hx = xH(xx),
          {
            source: Ox
          } = Hx,
          rx = !Hx.asked,
          Kx = "gpu" in Hx && Hx.heldBack,
          cx = function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Kx && !kx(xx) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: Ox
            } : {
              reason: xx,
              adapter: Hx,
              source: Ox
            }
          };
        if (!("gpu" in Hx)) return cx(Hx.refused);
        let Jx;
        try {
          Jx = await (0, Fx.j)((0, zx.j)(Hx.gpu, {
            compatibility: vx(xx, Hx)
          }), WH, `requestAdapter didn't settle in ${WH/1e3} s`)
        } catch {
          return cx("adapter_error")
        }
        if ("string" === typeof Jx) return cx(Jx);
        const {
          adapter: tx,
          compatibility: Sx
        } = Jx, Dx = (0, zx.c)(tx);
        if ((0, zx.h)(tx)) return cx("software_adapter", Dx);
        const ox = xx.windows() && function(xx) {
          return Ux.has((0, hx.d)(xx.vendor, xx.architecture))
        }(Dx);
        if (xx.storeHoldbackSpared(ox), Kx && !ox) return cx("webgl_holdback");
        const ix = xx.intelGen9(tx);
        xx.storeIntelGen9Verdict(ix);
        const Xx = ix ? null : xx.gpuClassWebGlArm(tx);
        xx.storeGpuClassVerdict(null !== Xx && void 0 !== Xx && Xx);
        const Ix = xx.webGlDefaultFamily(Dx);
        if (xx.storeWebGlDefaultFamilyVerdict(Ix), rx && xx.oldIntelDriver(tx)) return cx("old_intel_driver", Dx);
        if ("default" === Ox && ix && xx.intelGen9OnWebGl()) return cx("intel_gen9", Dx);
        if ("default" === Ox && null !== Xx && xx.gpuClassOnWebGl(Xx)) return cx("gpu_class_webgl", Dx);
        if ("default" === Ox && Ix) return cx("gpu_wasm_arm", Dx);
        return cx(Sx ? "compatibility_mode" : "none", Dx)
      }(xx);
      if (kx(Hx.reason)) return {
        backend: "webgpu",
        ...Hx
      };
      const Ox = "webgl1" === xx.override(),
        rx = "not_requested" === Hx.reason && ("override" === Hx.source || "claim" === Hx.source),
        Kx = !Ox && !rx && xx.webgl1First();
      if (!Ox && !Kx && xx.webgl2()) return {
        backend: "webgl",
        ...Hx
      };
      const cx = xx.webgl1();
      return 0 === cx.length ? {
        backend: "webgl1",
        ...Hx
      } : Kx && xx.webgl2() ? {
        backend: "webgl",
        ...Hx
      } : {
        missing: cx
      }
    }

    function vx(xx, Hx) {
      let {
        source: Ox,
        asked: rx
      } = Hx;
      return rx || "default" === Ox ? (0, Gx.g)(rx, xx.defaultCompatibility) : void 0
    }

    function xH(xx) {
      const Hx = xx.override(),
        Ox = xx.webGpuSetting(),
        rx = null === Hx && !0 !== Ox && xx.eI(),
        Kx = null !== Hx || null !== Ox || rx ? null : xx.claimed(),
        hx = null !== Hx ? "override" : !0 === Ox ? "setting" : rx ? "pack" : !1 === Ox ? "setting" : null !== Kx ? "claim" : "default",
        cx = function(xx) {
          return "override" === xx || "setting" === xx
        }(hx);
      if ("webgl" === Hx || "webgl1" === Hx || "webgl" === Kx || "setting" === hx && !1 === Ox) return {
        source: hx,
        asked: cx,
        refused: "not_requested"
      };
      if (!xx.gpu) return {
        source: hx,
        asked: cx,
        refused: "no_webgpu_api"
      };
      const Jx = "default" === hx && xx.heldBack();
      if (Jx && !xx.windows()) return {
        source: hx,
        asked: cx,
        refused: "webgl_holdback"
      };
      const tx = cx ? null : xx.offAfterLoss("pack" === hx) ? "off_after_loss" : xx.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== tx ? {
        source: hx,
        asked: cx,
        refused: Jx ? "webgl_holdback" : tx
      } : {
        source: hx,
        asked: cx,
        heldBack: Jx,
        gpu: xx.gpu
      }
    }

    function HH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...Bx(),
          override: () => Zx(!1)
        },
        Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ix.isWebKit,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex;
      try {
        if (!Hx()) return !1;
        const rx = xH(xx);
        if (!("gpu" in rx) || rx.heldBack) return !1;
        const Kx = "default" === rx.source ? Vx(Ox(), "apple", Xx.siteUsed) : null;
        return null === Kx || !xx.gpuClassOnWebGl(Kx)
      } catch (rx) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", rx), !1
      }
    }
    let OH = !1;
    async function rH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx();
      if (null === xx) return null;
      const Ox = await yx(Hx);
      return OH = !("missing" in Ox) && "webgpu" === Ox.backend && "claim" === Ox.source, "missing" in Ox ? Ox : {
        ...Ox,
        load: xx[Ox.backend]
      }
    }
    async function KH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bx().gpu,
        rx = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== xx.backend) return !1;
      const Kx = iH(xx, Hx, "indirectDraws", "off", "on");
      if (null !== Kx) return Kx;
      if (null !== xx.adapter && (0, Ax.q)(xx.adapter, rx)) return !0;
      if (null === Ox) return !1;
      try {
        var hx;
        const xx = await (0, Fx.j)(Ox.requestAdapter({
          powerPreference: "low-power"
        }).then((async xx => (null !== xx && await (0, zx.f)(xx), xx))), WH, `the low-power requestAdapter didn't settle in ${WH/1e3} s`);
        return (0, Ax.q)(null !== (hx = null === xx || void 0 === xx ? void 0 : xx.info) && void 0 !== hx ? hx : {}, rx)
      } catch (cx) {
        return cx instanceof Fx.e
      }
    }

    function hH(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ix.pageOperatingSystem)();
      if ("webgpu" !== xx.backend) return !1;
      const Kx = iH(xx, Hx, "terrainFetch", "texture", "storage");
      return null !== Kx ? Kx : null !== xx.adapter && ((0, Ax.m)(xx.adapter, Ox) || (0, Ax.l)(xx.adapter, rx))
    }

    function cH(xx, Hx) {
      if ("webgpu" !== xx.backend) return !1;
      const Ox = iH(xx, Hx, "skyOrder", "early", "last");
      return null !== Ox ? Ox : null !== xx.adapter && (0, hx.d)(xx.adapter.vendor, xx.adapter.architecture) === Rx
    }

    function JH(xx, Hx) {
      if ("webgpu" !== xx.backend) return !1;
      const Ox = iH(xx, Hx, "uploadCopies", "off", "on");
      return null !== Ox ? Ox : null !== xx.adapter && "powervr_rogue" === (0, hx.d)(xx.adapter.vendor, xx.adapter.architecture)
    }

    function tH(xx, Hx, Ox) {
      if ("webgpu" !== xx.backend) return !1;
      const rx = iH(xx, Hx, "sceneDepth", "off", "on");
      return null !== rx ? rx : null !== xx.adapter && (0, Ax.n)(xx.adapter, Ox)
    }

    function SH(xx, Hx) {
      return "webgl" === xx.backend ? iH(xx, Hx, "instancedTerrain", "1", "0") : null
    }

    function DH(xx, Hx) {
      return "webgpu" !== xx.backend || Hx && (null === xx.adapter || !(0, Nx.P)(xx.adapter))
    }

    function oH(xx, Hx, Ox, rx) {
      const Kx = new URLSearchParams(Hx).get(Ox),
        hx = null !== Kx && void 0 !== Kx ? Kx : null === xx ? null : (0, tx.g)(Ox);
      return null !== hx && rx(hx) ? (OH ||= null === Kx && "webgpu" === (null === xx || void 0 === xx ? void 0 : xx.backend), hx) : null
    }

    function iH(xx, Hx, Ox, rx, Kx) {
      const hx = oH(xx, Hx, Ox, (xx => xx === rx || xx === Kx));
      return null === hx ? null : hx === rx
    }

    function XH(xx) {
      return null !== xx && "missing" in xx
    }

    function IH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !AH(),
        Ox = arguments.length > 2 ? arguments[2] : void 0;
      return Hx ? function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx.b,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const rx = "start_failed" === xx || "pipeline_failed" === xx,
            Kx = (0, Mx.j)(xx, Ox),
            hx = Hx.turnOffWebGpuAfterDeviceLoss(rx ? "visible" : (0, Nx.p)((0, Ix.l)()), rx, Kx);
          return OH && (0, tx.w)("webgpuLoss"), Hx.isWebGpuOffAfterLoss() && "webgpu" === Cx(jx.g.getItem(Dx.h)) && jx.g.removeItem(Dx.h), (0, Jx.o)("webgpuloss") && (0, Sx.c)((Hx => {
            var Ox;
            Hx.noteWebGpuLoss("wasm", hx ? xx : `${xx}, which storage didn't keep`, null !== (Ox = Kx.message) && void 0 !== Ox ? Ox : null)
          })), hx
        } catch {
          return !1
        }
      }(xx, cx.b, Ox) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const jH = "framePacing";

    function NH(xx, Hx) {
      const Ox = oH("webgpu" === (null === Hx || void 0 === Hx ? void 0 : Hx.backend) ? Hx : null, xx, jH, (xx => /^\d{1,9}$/.test(xx)));
      return null === Ox ? void 0 : Number(Ox)
    }

    function AH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Cx(new URLSearchParams(xx).get(Dx.e))
      } catch {
        return !1
      }
    }

    function fH(xx) {
      return !!TH(xx) || xx instanceof Error && !(xx instanceof WebAssembly.RuntimeError) && xx.message.startsWith(`${Wx.l.RenderSurfaceUnusable}:`)
    }

    function TH(xx) {
      const {
        name: Hx,
        message: Ox
      } = null !== xx && void 0 !== xx ? xx : {};
      return "InvalidStateError" === Hx && "string" === typeof Ox && Ox.startsWith("GPUDevice.")
    }

    function aH(xx) {
      const Hx = xx;
      return "function" === typeof Hx.ohx && "function" === typeof Hx.Ihx ? Hx : null
    }

    function PH(xx) {
      return "function" === typeof xx.PA ? xx : null
    }
    const zH = "openRenderer";
    const WH = 5e3,
      YH = 15e3;

    function FH(xx, Hx, Ox, rx, Kx, hx) {
      return (0, Fx.j)(function(xx, Hx, Ox, rx, Kx, hx) {
        const cx = (0, ux.c)(xx, Hx, (() => xx.PA(Ox, rx, Kx, hx.indirectHangs, hx.storagePullBreaks, hx.splitPassBreaks, hx.earlySky, hx.instancedTerrain, hx.cellLight, hx.framesAhead, hx.webGpuRestores, hx.bufferCopiesCrash, hx.khrWarmLinks, hx.heldFrames))),
          {
            firstVertex: Jx
          } = hx;
        return void 0 === Jx ? cx : cx.then((xx => ((0, dx.e)(Ox, Jx), xx)))
      }(xx, Hx, Ox, rx, Kx, hx), YH, `${Wx.l.RenderSurfaceUnusable}: the renderer didn't open in ${YH/1e3} s`, dH)
    }
    async function uH(xx, Hx, Ox, rx, Kx, hx) {
      if ("function" !== typeof xx.mcx) throw new Error("this core has no set_renderer");
      const cx = await FH(Hx, zH, Ox, Kx, rx, hx);
      try {
        xx.mcx(cx)
      } catch (Jx) {
        throw dH(cx), Jx
      }
    }

    function dH(xx) {
      try {
        xx.free()
      } catch {}
    }
  },
  38661: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    const rx = {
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
  38530: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Ix,
      h: () => jx,
      l: () => ix,
      o: () => ox
    });
    const rx = 2e3,
      Kx = "unavailable";
    let hx = () => Promise.resolve().then((() => Ox(2124))),
      cx = null,
      Jx = null,
      tx = Sx();

    function Sx() {
      let xx = () => {};
      return {
        promise: new Promise((Hx => {
          xx = () => {
            Hx(null)
          }
        })),
        resolve: xx
      }
    }

    function Dx() {
      if (null === cx) {
        const xx = hx();
        cx = xx, xx.then((Hx => {
          cx === xx && (Jx = Hx)
        }), (() => {
          cx === xx && (cx = null)
        }))
      }
      return cx
    }

    function ox() {
      Dx().catch((() => {}))
    }

    function ix() {
      tx.resolve()
    }

    function Xx(xx, Hx, Ox, rx) {
      if (null === xx) return {
        errorKind: Hx,
        fingerprint: Kx,
        dedupe: `${Hx}|${rx}`
      };
      const {
        fingerprint: hx
      } = xx.clientErrorKey(Hx, Ox, rx);
      return {
        errorKind: Hx,
        fingerprint: hx,
        dedupe: hx
      }
    }

    function Ix(xx, Hx, Ox, rx) {
      return null === Jx ? rx ? (ox(), Xx(null, xx, Hx, Ox)) : null : Xx(Jx, xx, Hx, Ox)
    }
    async function jx(xx, Hx, Ox) {
      let Kx;
      const hx = new Promise((xx => {
        Kx = setTimeout((() => {
          xx(null)
        }), rx)
      }));
      try {
        return Xx(await Promise.race([Dx(), hx, tx.promise]), xx, Hx, Ox)
      } catch {
        return Xx(null, xx, Hx, Ox)
      } finally {
        clearTimeout(Kx)
      }
    }
  },
  38528: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BUILT_IN_ANIMATIONS_SITE: () => HH,
      CAMERA_DIRECTOR_SITE: () => JH,
      CORE_ERRORS_SITE: () => Vx,
      EVENT_OVERFLOW_SITE: () => xH,
      FIRST_VIEW_SITE: () => KH,
      GraphicsLostError: () => hO,
      JOIN_SITE: () => Bx,
      LEAVE_SITE: () => Zx,
      MAIN_THREAD_SITE: () => hH,
      MODEL_FEED_SITE: () => gx,
      MODEL_POOL_SITE: () => Cx,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => DH,
      NON_FATAL_REPORTS_PER_SESSION: () => bH,
      PREVIEW_ANIMATIONS_SITE: () => vx,
      RENDER_RELOAD_SITE: () => yx,
      REQUEST_DEVICE_SITE: () => cH,
      TEXTURE_NAMES_SITE: () => kx,
      TEXTURE_PACK_FEED_SITE: () => OH,
      TEXTURE_PACK_SWAP_SITE: () => rH,
      TurnstilePageError: () => NO,
      WASM_LOAD_SITE: () => wx,
      countRenderLost: () => vO,
      crashError: () => lH,
      crashReportsSettled: () => BH,
      deviceLossFields: () => yH,
      deviceLossWords: () => gO,
      flushCrashReports: () => VH,
      joinFailureCode: () => AO,
      loadRecoveryCode: () => DO,
      lokiTransport: () => XH,
      modelFailureCode: () => YO,
      readTrap: () => HO,
      renderLoss: () => yO,
      renderReloadMessage: () => CO,
      reportCameraDirectorFault: () => VO,
      reportCoreErrors: () => CH,
      reportCrash: () => eH,
      reportDataLoadFailure: () => hr,
      reportDisconnect: () => zO,
      reportDroppedRequiredLimits: () => iO,
      reportEventOverflow: () => QO,
      reportFirstViewNoTerrain: () => EO,
      reportFirstViewUnshown: () => RO,
      reportLightFault: () => nO,
      reportLoadRecovery: () => oO,
      reportLoadReload: () => IO,
      reportMainStall: () => UO,
      reportMemoryShed: () => eO,
      reportModelFailure: () => FO,
      reportModelPoolFailure: () => uO,
      reportModelsModuleRetry: () => dO,
      reportNoBackendRetry: () => tO,
      reportPageJoinFailure: () => TO,
      reportReconnectGaveUp: () => WO,
      reportRenderRecovery: () => UH,
      reportRenderReload: () => Or,
      reportReplayFault: () => LO,
      reportStaleBuildReload: () => Jr,
      reportStoppedCore: () => rO,
      reportTerrainTextureFailure: () => rr,
      reportTexturePackFeedLoadFailure: () => bO,
      reportTexturePackKeptOut: () => MO,
      reportUnstreamedCoreLoad: () => jO,
      reportUnusedSeat: () => PO,
      reportWorkerLost: () => mO,
      reportWorkerStartTimeout: () => qO,
      reportWorldgenGaveUp: () => lO,
      reportWorldgenLoadFailure: () => GO,
      reportWorldgenWorkerLost: () => sO,
      resetCrashReports: () => ZH,
      setCrashAdPreload: () => zH,
      setCrashBackend: () => PH,
      setCrashScreen: () => fH,
      setCrashTransport: () => NH,
      showCrash: () => OO,
      showJoinFailure: () => fO,
      showUnsupported: () => cO,
      unknownSkyWords: () => gH,
      unsupportedCrashScreen: () => JO,
      warmCrashCounts: () => EH
    });
    var rx = Ox(1235),
      Kx = Ox(1622),
      hx = Ox(187),
      cx = Ox(1602),
      Jx = Ox(1518),
      tx = Ox(2146),
      Sx = Ox(295),
      Dx = Ox(2137),
      ox = Ox(5339),
      ix = Ox(38530),
      Xx = Ox(5956),
      Ix = Ox(38535),
      jx = Ox(35802),
      Nx = Ox(2738),
      Ax = Ox(35794),
      fx = Ox(5477),
      Tx = Ox(142),
      ax = Ox(136),
      Px = Ox(2744),
      zx = Ox(38547),
      Wx = Ox(1999),
      Yx = Ox(38551),
      Fx = Ox(38584),
      ux = Ox(38598),
      dx = Ox(38603),
      Gx = Ox(38611),
      bx = Ox(38509),
      Mx = Ox(2671),
      Qx = Ox(2677),
      mx = Ox(38633),
      sx = Ox(38592),
      nx = Ox(38657),
      lx = Ox(38668),
      ex = Ox(769),
      px = Ox(4741),
      Ex = Ox(38225),
      Rx = Ox(38466),
      Ux = Ox(38236),
      qx = Ox(38676);
    const Lx = "[bloxd-wasm-client]",
      Vx = "coreErrors",
      wx = "wasmLoad",
      Bx = "join",
      Zx = "leave",
      gx = "modelFeed",
      Cx = "modelWorkerPool",
      kx = "textureNames",
      yx = "renderReload",
      vx = "previewAnimations",
      xH = "eventOverflow",
      HH = "builtInAnimations",
      OH = "texturePackFeed",
      rH = "texturePackSwap",
      KH = "firstView",
      hH = "mainThread",
      cH = "requestDevice",
      JH = "cameraDirector",
      tH = 300,
      SH = 64,
      DH = 8;
    let oH = 0;
    const iH = new Set,
      XH = (xx, Hx) => {
        const Ox = WH[xx.kind],
          rx = {
            backend: TH,
            adPreload: aH
          };
        if (null === Ox) return void IH(xx, Hx, rx, null);
        const Kx = (0, ix.e)(Ox, xx.message, xx.code, xx.fatal);
        null === Kx ? LH("Loki", (async () => {
          IH(xx, Hx, rx, await (0, ix.h)(Ox, xx.message, xx.code))
        })) : IH(xx, Hx, rx, Kx)
      };

    function IH(xx, Hx, Ox, rx) {
      let {
        backend: Kx,
        adPreload: hx
      } = Ox;
      const {
        kind: cx,
        code: tx,
        site: Sx,
        fatal: ox,
        details: ix
      } = xx;
      if (!ox)
        if (null === rx || (0, Dx.e)(rx.errorKind) || iH.has(rx.dedupe)) {
          if (oH >= DH) return;
          oH++
        } else iH.add(rx.dedupe);
      const Xx = {
        ...ix,
        kind: cx,
        code: tx,
        site: Sx,
        fatal: String(ox),
        backend: Kx
      };
      hx && (Xx.adPreload = "true"), null !== rx && (Xx.errorKind = rx.errorKind, Xx.fingerprint = rx.fingerprint), Hx instanceof Error && "string" === typeof Hx.stack && (Xx.causeStack = Hx.stack.slice(0, 2e3)), (0, Jx.gj)(lH(xx, Hx), Xx)
    }
    let jH = XH;

    function NH(xx) {
      const Hx = jH;
      return jH = xx, Hx
    }
    let AH = () => {};

    function fH(xx) {
      const Hx = AH;
      return AH = xx, Hx
    }
    let TH = "unpicked",
      aH = !1;

    function PH(xx) {
      TH = xx
    }

    function zH(xx) {
      aH = xx
    }
    const WH = {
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
      YH = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      FH = new Set(["unstreamedLoad"]),
      uH = new Set(["linkCensus", "linksReadAfterView"]);

    function dH(xx) {
      return uH.has(xx) || FH.has(xx)
    }
    let GH = !1;
    const bH = 20,
      MH = new Map;
    let QH = 0,
      mH = 0;
    const sH = new Set,
      nH = new Set;

    function lH(xx, Hx) {
      const Ox = Object.assign(new Error(`${xx.code}: ${xx.message}`), {
        name: "WasmClientCrash",
        cause: null !== Hx && void 0 !== Hx ? Hx : void 0
      });
      return Hx instanceof Error && Hx.stack && (Ox.stack = Hx.stack), Ox
    }

    function eH(xx) {
      var Hx, rx;
      const {
        kind: Kx,
        code: hx,
        site: cx,
        fatal: Jx,
        message: Sx,
        error: Dx
      } = xx, ox = !1 !== xx.toTransport && !FH.has(Kx), ix = !Jx && ox && !uH.has(Kx), Xx = {
        kind: Kx,
        code: hx,
        site: cx,
        fatal: Jx,
        message: Sx,
        details: null !== (Hx = xx.details) && void 0 !== Hx ? Hx : {}
      }, Ix = `${hx}@${cx}${void 0===xx.instance?"":`#${xx.instance}`}${Jx?"!":""}`, jx = (null !== (rx = MH.get(Ix)) && void 0 !== rx ? rx : 0) + 1;
      if (MH.set(Ix, jx), 1 === jx && (dH(Kx) || qH((() => {
          const Hx = xx.countAs;
          void 0 === Hx || sH.has(Hx.errorKind) ? (0, tx.l)(Kx, hx, Sx) : (0, tx.h)(Hx.errorKind, Hx.code, `${Hx.error.name}: ${Hx.error.message}`)
        }))), void 0 !== xx.countAs && 1 === jx && RH(xx.countAs), jx > 1 ? 0 === (jx & jx - 1) && qH((() => {
          console.warn(`${Lx} ${hx} at ${cx} reported ${jx} times`)
        })) : ix && QH >= bH ? qH((() => {
          console.warn(`${Lx} ${Kx} ${hx} at ${cx}: ${Sx} (not sent: the session's ${bH} went)`, Xx.details, null !== Dx && void 0 !== Dx ? Dx : "")
        })) : (ix && QH++, function(xx, Hx, rx, Kx) {
          var hx, cx;
          const {
            kind: Jx,
            code: Sx,
            site: Dx,
            fatal: ox,
            message: ix,
            details: Xx
          } = xx;
          qH((() => {
            (ox ? console.error : console.warn)(`${Lx} ${Jx} ${Sx} at ${Dx}: ${ix}`, Xx, null !== Hx && void 0 !== Hx ? Hx : "")
          }));
          const Ix = YH[Jx],
            jx = null !== (hx = null !== (cx = WH[Jx]) && void 0 !== cx ? cx : Ix) && void 0 !== hx ? hx : null;
          Kx || null === jx || pH((async () => {
            const {
              reportCappedWasmFailure: Hx,
              reportUncappedWasmFailure: rx,
              reportWasmFailure: Kx
            } = await Ox.e(221).then((() => Ox(35785))), hx = uH.has(Jx) ? rx : void 0 === Ix ? Kx : Hx, cx = function(xx) {
              let {
                kind: Hx,
                site: Ox,
                fatal: rx,
                details: Kx
              } = xx;
              if ("crash" !== Hx) return;
              return {
                ...Kx,
                site: Ox,
                fatal: String(rx)
              }
            }(xx), Dx = () => {
              void 0 === cx ? hx(jx, ix, Sx) : hx(jx, ix, Sx, cx)
            };
            dH(Jx) ? (0, tx.b)(Dx) : Dx()
          }));
          rx && qH((() => {
            jH(xx, Hx)
          }))
        }(Xx, Dx, ox, void 0 !== xx.countAs)), Jx) {
        var Nx;
        const Hx = null !== (Nx = xx.screen) && void 0 !== Nx ? Nx : {
          text: (0, lx.g)(Xx, !0),
          reload: !0,
          stillBlocked: null
        };
        qH((() => {
          AH(Hx)
        }))
      }
      return Xx
    }

    function pH(xx) {
      LH("counts", (async () => {
        const {
          peekVisitSessionId: Hx
        } = await Promise.resolve().then((() => Ox(786)));
        null !== Hx() && (await xx(), GH = !0)
      }))
    }

    function EH() {
      Promise.all([Promise.resolve().then((() => Ox(786))), Ox.e(221).then((() => Ox(35785)))]).catch((xx => {
        console.warn(`${Lx} the counts' modules didn't load ahead`, xx)
      }))
    }

    function RH(xx) {
      sH.has(xx.errorKind) || (sH.add(xx.errorKind), pH((async () => {
        const {
          reportClientError: Hx
        } = await Promise.resolve().then((() => Ox(2119)));
        Hx(xx.errorKind, xx.error, xx.code, !0, void 0, xx.fields)
      })))
    }

    function UH(xx, Hx) {
      LH("render_lost", (async () => {
        const [{
          reportClientError: rx
        }, {
          CAPPED_COUNTS_VISIT_CAP: Kx
        }] = await Promise.all([Promise.resolve().then((() => Ox(2119))), Ox.e(221).then((() => Ox(35785)))]);
        rx("render_lost", Hx, xx, !0, Kx)
      }))
    }

    function qH(xx) {
      try {
        xx()
      } catch (Hx) {
        try {
          console.warn(`${Lx} could not send a report`, Hx)
        } catch {}
      }
    }

    function LH(xx, Hx) {
      try {
        const Ox = Hx().catch((Hx => {
          console.warn(`${Lx} could not send the report to ${xx}`, Hx)
        })).finally((() => {
          nH.delete(Ox)
        }));
        nH.add(Ox)
      } catch (Ox) {
        console.warn(`${Lx} could not send the report to ${xx}`, Ox)
      }
    }
    async function VH(xx) {
      let Hx;
      (0, ix.l)();
      const Ox = new Promise((Ox => {
        Hx = setTimeout(Ox, xx)
      }));
      await Promise.race([wH(), Ox]), clearTimeout(Hx)
    }
    async function wH() {
      if (await Promise.allSettled([...nH]), GH) try {
        const {
          flushClientAnalyticsEvents: xx
        } = await Promise.resolve().then((() => Ox(1816)));
        await xx()
      } catch (xx) {
        console.warn(`${Lx} could not send the counts`, xx)
      }
    }
    async function BH() {
      for (; nH.size > 0;) await Promise.allSettled([...nH])
    }

    function ZH() {
      MH.clear(), QH = 0, GH = !1, oH = 0, iH.clear(), mH = 0, sH.clear(), (0, Ix.A)()
    }

    function gH(xx) {
      const Hx = "object" === typeof xx && null !== xx ? xx.type : xx;
      return "string" !== typeof Hx ? "sky not named" : `sky ${JSON.stringify(Array.from(Hx).slice(0,SH).join(""))}`
    }

    function CH(xx, Hx, Ox, rx) {
      mH += Hx;
      for (const {
          code: Jx,
          detail: tx
        }
        of xx) {
        var Kx, hx, cx;
        const xx = (0, Xx.Pd)(Jx),
          Hx = (0, Ix.k)(Jx, tx),
          Sx = Hx ? "CORE-RenderLinkPending" : `CORE-${xx}`,
          Dx = (0, Ix.e)(Jx, tx),
          ox = null === rx || void 0 === rx ? void 0 : rx(Jx, tx),
          ix = void 0 !== (null === Dx || void 0 === Dx ? void 0 : Dx.gpuDetails),
          Nx = ix ? null === (Kx = (0, ax.u)()) || void 0 === Kx ? void 0 : Kx.renderer : void 0,
          Ax = ix ? ` ${(0,Ix.q)()}` : "",
          fx = Array.from([Nx && `gpu ${(0,jx.d)(Nx)}`, ox].filter(Boolean).join("; ")).slice(0, tH).join(""),
          Tx = `core error ${xx}${null!==(hx=null===Dx||void 0===Dx?void 0:Dx.words)&&void 0!==hx?hx:""}${Ax}${fx?`: ${fx}`:""}`,
          Px = {
            errorCode: String(Jx),
            detail: String(tx),
            droppedBefore: String(mH),
            wasmBuild: Ox.wasm,
            clientVersion: Ox.client,
            ...null === Dx || void 0 === Dx ? void 0 : Dx.gpuDetails,
            ...yH(Jx, tx)
          };
        null !== Dx && (0, Ix.w)(Dx) ? qH((() => {
          console.warn(`${Lx} coreError ${Sx}: ${Tx} (not sent: the session's render warnings of its kind went)`, Px)
        })) : kH(Jx) ? qH((() => {
          console.warn(`${Lx} coreError ${Sx}: ${Tx} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Px)
        })) : eH({
          kind: Hx ? "recovered" : xO(Jx, tx),
          code: Sx,
          site: Vx,
          fatal: !1,
          message: Tx,
          details: Px,
          instance: null !== (cx = null === Dx || void 0 === Dx ? void 0 : Dx.instance) && void 0 !== cx ? cx : vH(Jx, tx)
        })
      }
    }

    function kH(xx) {
      if (xx !== Xx.D.AudioUnknownSound && xx !== Xx.D.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Hx,
        lobbyName: Ox
      } = (0, cx.c)();
      return null !== Hx && (!!(0, rx.l)(Hx) || xx === Xx.D.AudioUnknownSound && (0, Kx.k)(Hx, Ox))
    }

    function yH(xx, Hx) {
      if (xx !== Xx.D.RenderDeviceLost) return;
      const Ox = Hx >>> Xx.H.LINKS_IN_FLIGHT_SHIFT & Xx.H.LINKS_IN_FLIGHT_MAX,
        rx = Hx >>> Xx.H.OLDEST_LINK_SHIFT & Xx.H.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Ox),
        oldestLinkMs: String(rx * Xx.H.OLDEST_LINK_UNIT_MS)
      }
    }

    function vH(xx, Hx) {
      return xx === Xx.D.RenderDeviceLost && 0 !== (Hx & Xx.H.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function xO(xx, Hx) {
      return xx === Xx.D.JobsHeapGaveUp ? "meshHeap" : (0, Ix.n)(xx, Hx) ? "linksReadAfterView" : (0, Ix.i)(xx, Hx) ? "linkCensus" : "coreError"
    }

    function HO(xx) {
      return (0, Ex.l)(xx instanceof Rx.b ? xx.trap : xx, Mx.E, Mx.fb)
    }

    function OO(xx, Hx, Ox) {
      return KO(xx, Hx, Ox, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function rO(xx, Hx, Ox) {
      return KO(xx, Hx, Ox, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function KO(xx, Hx, Ox, rx, Kx) {
      let {
        memoryDetails: hx = {},
        memoryStep: cx
      } = rx;
      const {
        code: Jx,
        details: tx,
        message: Sx
      } = (0, Yx.N)(xx, Hx), Dx = [];
      Object.assign(tx, (0, Ux.e)(xx.error)), null !== Ox && (tx.trapKind = Ox.kind, null !== Ox.panic && (tx.panic = (0, Ex.i)(Ox.panic)), Ox.refusedBytes > 0 && (tx.refusedAllocation = String(Ox.refusedBytes)), Dx.push((0, Ex.n)(Ox.kind, Ox.refusedBytes))), void 0 !== cx && Dx.push(`memory=${cx}`);
      const ox = xx.error instanceof hO;
      return ox && (0, ex.F)(), eH({
        kind: "crash",
        code: Jx,
        site: xx.site,
        fatal: Kx,
        message: [...Dx, Sx].join("; "),
        details: {
          ...tx,
          ...hx,
          ...void 0 === cx ? {} : {
            memoryStep: cx
          }
        },
        error: xx.error,
        screen: ox ? JO("graphicsLost") : void 0
      })
    }
    class hO extends Error {}

    function cO(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== xx && (0, ex.F)(), eH({
        kind: "unsupported",
        code: Hx,
        site: wx,
        fatal: !0,
        message: Ox,
        details: {
          ...rx,
          cause: xx,
          status: Hx
        },
        screen: JO(xx)
      })
    }

    function JO(xx) {
      const Hx = (0, hx.s)(Tx.siteUsed),
        Ox = (0, lx.s)(xx, Hx),
        rx = "noContext" === xx || "graphicsLost" === xx ? (0, lx.n)(xx, Hx) : null;
      return {
        text: Ox,
        reload: "general:tryAgain" === Ox.confirm,
        stillBlocked: rx
      }
    }

    function tO(xx, Hx, Ox) {
      return eH({
        kind: "recovered",
        code: "reprobed" === xx ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: wx,
        fatal: !1,
        message: Ox,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Hx,
          step: xx
        }
      })
    }
    const SO = 9;

    function DO(xx) {
      const Hx = "recovered" === xx.outcome ? "recovered" : "gave_up",
        Ox = "load" === xx.step ? `wasm_load_${Hx}${xx.oom?"_oom":""}` : `no_context_${Hx}`;
      return "recovered" === xx.outcome ? `${Ox}_t${Math.min(xx.tries,SO)}` : "load" === xx.step ? `${Ox}_${xx.stage}` : Ox
    }

    function oO(xx) {
      const {
        step: Hx,
        outcome: Ox,
        tries: rx,
        detail: Kx,
        details: hx = {}
      } = xx, cx = "load" === xx.step ? {
        stage: xx.stage,
        ...xx.oom ? {
          oom: "true"
        } : {}
      } : {};
      return eH({
        kind: "recovered",
        code: DO(xx),
        site: wx,
        fatal: !1,
        message: Kx,
        details: {
          ...hx,
          step: Hx,
          outcome: Ox,
          tries: String(rx),
          ...cx
        }
      })
    }

    function iO(xx) {
      return eH({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: cH,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: xx.join(",")
        }
      })
    }
    const XO = "reload=wasm";

    function IO(xx, Hx, Ox) {
      return eH({
        kind: "unsupported",
        code: Hx,
        site: wx,
        fatal: !1,
        message: [XO, Ox].join("; "),
        details: {
          cause: xx,
          status: Hx,
          fallback: "wasmReload"
        }
      })
    }

    function jO() {
      const {
        code: xx,
        message: Hx
      } = px.c;
      return eH({
        kind: "unstreamedLoad",
        code: xx,
        site: wx,
        fatal: !1,
        message: Hx
      })
    }
    class NO extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function AO(xx) {
      return xx instanceof dx.m ? 0 === xx.code ? "JOIN-matchmake" : `JOIN-${xx.code}` : xx instanceof dx.d ? 0 === xx.code ? `JOIN-${xx.stage}` : `JOIN-${xx.stage}-${xx.code}` : xx instanceof ux.c ? "JOIN-gameCode" : xx instanceof NO ? "JOIN-turnstilePage" : xx instanceof dx.u ? "JOIN-trafficCheck" : xx instanceof zx.e ? "JOIN-timeout" : "JOIN-network"
    }

    function fO(xx, Hx) {
      const Ox = (0, Ux.h)(xx),
        rx = {
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        },
        Kx = xx instanceof NO ? {
          text: (0, lx.o)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        hx = (0, Gx.e)(xx),
        cx = "expected" !== hx;
      return eH({
        kind: "join",
        code: AO(xx),
        site: Bx,
        fatal: !0,
        message: Ox,
        details: rx,
        error: xx,
        screen: Kx,
        toTransport: cx,
        instance: hx
      })
    }

    function TO(xx, Hx, Ox) {
      var rx;
      const Kx = (0, Gx.e)(xx),
        hx = {
          cause: (xx instanceof dx.d || xx instanceof dx.m) && null !== (rx = xx.serverText) && void 0 !== rx ? rx : "",
          sinceJoinStart: (0, Px.c)(Ox.sinceJoinStartMs),
          game: Ox.game,
          ...(0, Px.i)(),
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        };
      return eH({
        kind: "pageJoin",
        code: AO(xx),
        site: Bx,
        fatal: !1,
        message: (0, Ux.h)(xx),
        details: hx,
        error: xx,
        toTransport: "unrecognised" === Kx,
        instance: Kx
      })
    }
    const aO = {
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

    function PO(xx, Hx) {
      let {
        unused: Ox,
        answered: rx,
        oq: Kx
      } = xx;
      const {
        code: hx,
        message: cx
      } = aO[Ox], Jx = {
        unused: Ox,
        answered: String(rx),
        oq: String(Kx),
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return eH({
        kind: "seat",
        code: hx,
        site: Bx,
        fatal: !1,
        message: cx,
        details: Jx
      })
    }

    function zO(xx, Hx, Ox) {
      var rx;
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (rx = xx.name) && void 0 !== rx ? rx : String(xx.code);
      const hx = {
          closeCode: String(xx.code),
          recognised: String(null !== xx.name),
          closeReason: Ox.closeReason,
          sinceJoined: (0, Px.c)(Ox.sinceJoinedMs),
          game: Ox.game,
          ...(0, Px.i)(),
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        },
        cx = null === xx.name && !(0, Px.e)(xx.code);
      return eH({
        kind: "disconnect",
        code: Kx,
        site: Zx,
        fatal: !1,
        message: "Left room",
        details: hx,
        toTransport: cx
      })
    }

    function WO(xx, Hx) {
      const Ox = {
        ...(0, Nx.t)(xx),
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return eH({
        kind: "disconnect",
        code: `reconnect-${xx.reason}`,
        site: Bx,
        fatal: !1,
        message: "Reconnect failed",
        details: Ox
      })
    }

    function YO(xx) {
      return xx.error instanceof Qx.d ? `MODEL-${xx.error.status}` : xx.error instanceof mx.h ? "MODEL-ring" : "MODEL-network"
    }

    function FO(xx, Hx) {
      const Ox = YO(xx),
        rx = `model file ${xx.file} ${xx.startup?"(startup) ":""}could not load`,
        Kx = {
          file: String(xx.file),
          url: xx.url,
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        };
      return eH({
        kind: xx.startup ? "model" : "modelLate",
        code: Ox,
        site: gx,
        fatal: xx.startup,
        message: rx,
        details: Kx,
        error: xx.error
      })
    }

    function uO(xx, Hx) {
      const Ox = {
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return eH({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Cx,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Ox,
        error: xx
      })
    }

    function dO(xx, Hx, Ox) {
      const rx = {
        delayMs: String(Hx),
        wasmBuild: Ox.wasm,
        clientVersion: Ox.client
      };
      xx instanceof Qx.d && (rx.status = String(xx.status));
      return eH({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Cx,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: rx,
        error: xx
      })
    }

    function GO(xx, Hx) {
      const Ox = {
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return eH({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Yx.I,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Ox,
        error: xx
      })
    }

    function bO(xx, Hx) {
      const Ox = {
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return eH({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: OH,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Ox,
        error: xx
      })
    }

    function MO(xx, Hx, Ox, rx) {
      const Kx = {
        wasmBuild: rx.wasm,
        clientVersion: rx.client
      };
      return eH({
        kind: "texturePackKeptOut",
        code: (0, ox.g)("wasm", xx, Hx),
        site: rH,
        fatal: !1,
        message: Hx.detail,
        details: Kx,
        error: Ox
      })
    }

    function QO(xx, Hx) {
      const {
        frames: Ox,
        acks: rx,
        mask: Kx,
        outcome: hx
      } = xx, cx = {
        frames: String(Ox),
        acks: String(rx),
        mask: String(Kx),
        outcome: null !== hx && void 0 !== hx ? hx : "resynced",
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return eH({
        kind: "recovered",
        code: "rejoined" === hx ? "CORE-eventOverflowRejoin" : "failed" === hx ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: xH,
        fatal: !1,
        message: `the event buffer refused records in ${Ox} frames`,
        details: cx
      })
    }

    function mO(xx, Hx, Ox) {
      return eH({
        kind: "recovered",
        code: "CORE-workerLost",
        site: xx,
        fatal: !1,
        message: `a ${xx} worker was lost`,
        details: {
          reason: Hx,
          wasmBuild: Ox.wasm,
          clientVersion: Ox.client
        }
      })
    }

    function sO(xx, Hx, Ox, rx) {
      const Kx = {
          reason: xx,
          pageBuild: rx.build,
          pageAgeMin: String(Math.floor(rx.ageMs / 6e4)),
          wasmBuild: Ox.wasm,
          clientVersion: Ox.client
        },
        hx = Hx ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return eH({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Yx.I,
        fatal: !1,
        message: hx,
        details: Kx
      })
    }

    function nO(xx, Hx, Ox) {
      const rx = {
        wasmBuild: Ox.wasm,
        clientVersion: Ox.client
      };
      return eH({
        kind: "recovered",
        code: xx,
        site: Yx.t,
        fatal: !1,
        message: Hx,
        details: rx
      })
    }

    function lO(xx, Hx) {
      const Ox = {
        lastReason: xx,
        wasmBuild: Hx.wasm,
        clientVersion: Hx.client
      };
      return eH({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Yx.I,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Ox
      })
    }

    function eO(xx, Hx, Ox) {
      return eH({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Yx.q,
        fatal: !1,
        message: `${(0,bx.w)(xx)}: the session shed load`,
        details: {
          cause: xx,
          ...Hx,
          wasmBuild: Ox.wasm,
          clientVersion: Ox.client
        }
      })
    }

    function pO(xx, Hx, Ox, rx) {
      var Kx, hx;
      return {
        game: xx,
        cause: Hx,
        census: null === Ox ? "none" : JSON.stringify(Ox),
        gpu: null !== (Kx = null === (hx = (0, ax.u)()) || void 0 === hx ? void 0 : hx.renderer) && void 0 !== Kx ? Kx : "",
        browser: (0, Ix.q)(),
        wasmBuild: rx.wasm,
        clientVersion: rx.client
      }
    }

    function EO(xx, Hx, Ox, rx) {
      const Kx = (0, Ix.s)(),
        hx = {
          ...pO(xx, Hx, Ox, rx),
          renderWarned: String(Kx)
        },
        cx = `first view drew no whole terrain in ${sx.i/1e3} s, ${Hx}${Kx?", render warned":""}`;
      return eH({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: KH,
        fatal: !1,
        message: cx,
        details: hx
      })
    }

    function RO(xx, Hx, Ox, rx, Kx) {
      const hx = {
          ...pO(xx, Ox.cause, rx, Kx),
          waitedMs: String(Math.round(Hx.waitedMs)),
          visibleMs: String(Math.round(Hx.visibleMs)),
          drawnMs: String(Math.round(Hx.drawnMs)),
          frames: String(Hx.frames),
          renderPending: String(Ox.renderPending),
          viewWait: null === Ox.wait ? "none" : Ox.wait.slice(0, 6).join(",")
        },
        cx = (0, Fx.f)(Hx, Ox);
      return eH({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: KH,
        fatal: !1,
        message: cx,
        details: hx
      })
    }

    function UO(xx, Hx, Ox, rx, Kx) {
      const hx = (0, Ax.f)(),
        cx = (0, Ax.c)(xx, Hx, Ox, rx, hx),
        Jx = {
          gpuModel: hx,
          wasmBuild: Kx.wasm,
          clientVersion: Kx.client
        };
      return eH({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: hH,
        fatal: !1,
        message: cx,
        details: Jx
      })
    }

    function qO(xx, Hx, Ox) {
      return eH({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: xx,
        fatal: !1,
        message: `a ${xx} worker did not start`,
        details: {
          waitedMs: String(Math.round(Hx)),
          wasmBuild: Ox.wasm,
          clientVersion: Ox.client
        }
      })
    }

    function LO(xx, Hx, Ox) {
      return eH({
        kind: "recovered",
        code: "CORE-replayFault",
        site: xx,
        fatal: !1,
        message: `the replay's ${xx} failed`,
        details: {
          wasmBuild: Ox.wasm,
          clientVersion: Ox.client
        },
        error: Hx
      })
    }

    function VO(xx, Hx) {
      const Ox = {
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        },
        rx = xx instanceof Error ? xx.message : String(xx);
      return eH({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: JH,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Ox,
        instance: rx,
        error: xx
      })
    }
    const wO = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function BO(xx) {
      if (0 === xx) return "none";
      const Hx = [60, 600, 3600].find((Hx => xx < Hx));
      return void 0 === Hx ? "ge3600" : `lt${Hx}`
    }

    function ZO(xx, Hx) {
      return null === xx ? "unbound" : (0, fx.j)(Hx - xx)
    }

    function gO(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (xx & Xx.H.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (xx & Xx.H.LINKS_RUNNING) ? "links running" : "", `frames ${(0,jx.d)(BO(xx&Xx.H.FRAMES))}`, `up ${(0,jx.d)(ZO(Hx,Ox))}`].filter(Boolean).join(", ")
    }

    function CO(xx, Hx, Ox) {
      const rx = "lost" === Hx && void 0 !== Ox ? ` (${Ox})` : "";
      return `the ${xx} ${wO[Hx]}${rx}`
    }
    const kO = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function yO(xx, Hx, Ox, rx) {
      var Kx;
      let {
        restoreLost: hx = !1,
        adapterRemembered: cx = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Jx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const tx = null === Ox || void 0 === Ox ? void 0 : Ox.message,
        Sx = "pipeline_failed" === Hx ? Hx : Ox instanceof Wx.e ? "timeout" : (0, fx.q)("frames_refused" === Hx, "string" === typeof tx ? tx : ""),
        Dx = null === rx.boundAtMs ? "unbound" : `up${(0,fx.f)(Jx-rx.boundAtMs)}`,
        ox = null === rx.adapter ? "no adapter" : (0, fx.m)(rx.adapter),
        ix = `${!0===rx.indirectHangs?" ih":""}${!0===rx.restoresSkipped?" nr":""}${hx?" rl":""}${cx?" ar":""}`,
        Xx = `${Sx} ${(0,Wx.h)()?"hidden":"visible"} ${Dx}${ix} ${ox}`;
      if ("webgpu" !== xx || "lost" !== Hx && "frames_refused" !== Hx) return {
        detail: Xx,
        count: void 0
      };
      return {
        detail: Xx,
        count: {
          errorKind: "render_lost",
          error: new Error(Xx),
          code: (0, fx.z)(Sx, null !== (Kx = rx.boundAtMs) && void 0 !== Kx ? Kx : Jx, Jx).code,
          fields: {
            renderBackend: qx.c.webgpu
          }
        }
      }
    }

    function vO(xx, Hx, Ox) {
      const {
        count: rx
      } = yO("webgpu", xx, Hx, Ox);
      void 0 !== rx && RH(rx)
    }
    const xr = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Hr(xx) {
      var Hx;
      return null !== (Hx = xx instanceof Error ? xx.reason : void 0) && void 0 !== Hx ? Hx : ""
    }

    function Or(xx, Hx, rx) {
      var Kx, hx, cx, Jx, tx;
      let {
        from: Dx,
        cause: ox = "lost",
        restoreLost: ix = !1,
        adapterRemembered: Xx = !1,
        error: Nx,
        context: Ax = kO,
        session: ax = xr
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: zx,
        count: Wx
      } = yO(xx, ox, Nx, Ax, {
        restoreLost: ix,
        adapterRemembered: Xx
      }, Px), Yx = {
        reloadFrom: null !== Dx && void 0 !== Dx ? Dx : "",
        losses: String(Hx),
        cause: ox,
        detail: zx,
        vendor: null !== (Kx = null === (hx = Ax.adapter) || void 0 === hx ? void 0 : hx.vendor) && void 0 !== Kx ? Kx : "",
        architecture: null !== (cx = null === (Jx = Ax.adapter) || void 0 === Jx ? void 0 : Jx.architecture) && void 0 !== cx ? cx : "",
        indirectHangs: String(Ax.indirectHangs),
        restoresSkipped: String(Ax.restoresSkipped),
        restoreLost: String(ix),
        adapterRemembered: String(Xx),
        lossReason: Hr(Nx),
        samples: String(ax.samples),
        sunShadows: String(ax.sunShadows),
        renderDistance: String(ax.renderDistance),
        gpuFamily: null !== (tx = (0, Sx.b)()) && void 0 !== tx ? tx : "",
        browser: (0, Ix.q)(),
        siteUsed: Tx.siteUsed,
        wasmBuild: rx.wasm,
        clientVersion: rx.client
      }, Fx = "webgpu" !== xx && void 0 !== Dx ? function(xx, Hx, Ox, rx) {
        return `: ${xx}, ${Hx?"restore lost":"not restored"}, up ${(0,jx.d)(ZO(Ox,rx))}`
      }(Dx, ix, Ax.boundAtMs, Px) : "", ux = `${CO(xx,ox)}${Fx}`, dx = eH({
        kind: "recovered",
        code: "CORE-renderLost",
        site: yx,
        fatal: !1,
        message: ux,
        details: Yx,
        error: Nx,
        countAs: Wx
      });
      return LH("ga", (async () => {
        const {
          logError: Hx
        } = await Promise.resolve().then((() => Ox(4259))), rx = `${fx.d["webgpu"===xx?"WebGPU":"WebGL2"]}\n Error: ${zx}`;
        Hx("warning", rx), Hx("error", rx)
      })), dx
    }

    function rr(xx, Hx) {
      var Ox, rx;
      const Kx = null === xx.name ? "TEXTURE-sources" : null === xx.url ? "TEXTURE-nourl" : xx.error instanceof nx.b ? `TEXTURE-${xx.error.status}` : "TEXTURE-network",
        hx = null === xx.name ? "terrain textures could not load" : `terrain texture ${xx.name} could not load`,
        cx = {
          texture: null !== (Ox = xx.name) && void 0 !== Ox ? Ox : "",
          url: null !== (rx = xx.url) && void 0 !== rx ? rx : "",
          wasmBuild: Hx.wasm,
          clientVersion: Hx.client
        };
      return eH({
        kind: "terrainTexture",
        code: Kx,
        site: Yx.F,
        fatal: !1,
        message: hx,
        details: cx,
        error: xx.error
      })
    }
    const Kr = {
      previewAnimations: {
        site: vx,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: HH,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function hr(xx, Hx, Ox, rx) {
      const {
        site: Kx,
        prefix: hx,
        name: cx
      } = Kr[xx], {
        stage: Jx,
        error: tx
      } = Ox;
      return eH({
        kind: xx,
        code: "decode" === Jx ? null === tx ? `${hx}-decode` : `${hx}-trap` : tx instanceof Qx.d ? `${hx}-${tx.status}` : `${hx}-network`,
        site: Kx,
        fatal: !1,
        message: "decode" === Jx ? `${cx} did not decode` : `${cx} could not load`,
        details: {
          url: Hx,
          wasmBuild: rx.wasm,
          clientVersion: rx.client
        },
        error: tx
      })
    }
    const cr = "staleBuild";

    function Jr(xx, Hx, Ox) {
      const rx = {
          failedSite: xx.site,
          url: xx.url,
          from: xx.from,
          sameBuild: String(xx.from === Hx),
          reloadMs: String(Math.max(0, Date.now() - xx.at)),
          wasmBuild: Ox.wasm,
          clientVersion: Ox.client
        },
        Kx = `reloaded into a newer build after ${xx.site} failed to load: ${xx.error}`;
      return eH({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: cr,
        fatal: !1,
        message: Kx,
        details: rx
      })
    }
  },
  38592: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      i: () => Kx,
      j: () => cx,
      m: () => tx
    });
    var rx = Ox(5964);
    const Kx = 3e4,
      hx = 900;

    function cx(xx, Hx) {
      const Ox = null === xx ? 0 : Hx - xx;
      return Ox <= hx ? Ox : 0
    }
    class Jx {
      constructor(xx) {
        this.bo = xx, this.waitedMs = 0, this.lastMs = null
      }
      frame(xx, Hx) {
        return !!Hx || (this.waitedMs += cx(this.lastMs, xx), this.lastMs = xx, !(this.waitedMs < Kx) && (this.bo(), !0))
      }
    }

    function tx(xx, Hx) {
      return 0 === (xx & rx.P.ChunkRequested) ? "no_chunk_request" : 0 === (xx & rx.P.ChunkStored) ? "chunk_not_stored" : 0 === (xx & rx.P.MeshLanded) ? "not_meshed" : null === Hx ? "no_frame_drawn" : 0 === Hx.terrainParts ? "no_terrain_parts" : Hx.terrainCompiling > 0 ? "terrain_compiling" : Hx.terrainOpaque + Hx.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  38584: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      d: () => cx,
      f: () => Dx
    });
    var rx = Ox(195),
      Kx = Ox(38592);
    const hx = ["view", "startup", "skipped"];

    function cx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
      return 0 === xx.clientWidth || 0 === xx.clientHeight || 0 === Hx.width || 0 === Hx.height
    }

    function Jx(xx) {
      if (null === xx) return "none";
      const [Hx, Ox, rx, Kx] = xx, hx = [
        ["link", Hx],
        ["terrain", Ox],
        ["UJ", rx],
        ["other", Kx]
      ];
      let cx = "none",
        Jx = 0;
      for (const [tx, Sx] of hx) Sx > Jx && (cx = tx, Jx = Sx);
      return cx
    }
    class tx {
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
      playerChunk(xx, Hx) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = xx, Hx || this.pageShown(xx))
      }
      pageShown(xx) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = xx, this.gap.restart(xx))
      }
      animationFrame(xx, Hx, Ox) {
        !this.open || null === this.visibleFromMs || xx <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Hx ? this.gap.paced() : "skipped" === Hx ? this.undrawn.skipped++ : "none" === Hx && this.undrawn[Ox ? "startup" : "view"]++)
      }
      frame(xx) {
        this.open && (this.drawnMs += (0, Kx.j)(this.lastFrameMs, xx), this.lastFrameMs = xx, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(xx, Hx) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const Ox = null === this.visibleFromMs ? null : this.gap.words(!1, Hx);
        return this.gap.stop(), {
          end: xx,
          waitedMs: Math.max(Hx - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Hx - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Ox
        }
      }
    }

    function Sx(xx) {
      return xx < 5e3 ? "brief" : xx < 15e3 ? "short" : xx < 6e4 ? "long" : "very_long"
    }

    function Dx(xx, Hx) {
      var Ox, Kx;
      const cx = [...null === xx.page ? [] : xx.page.split(" "), ...hx.filter((Hx => xx.undrawn[Hx] > 0)).map((xx => `undrawn:${xx}`)), ...Hx.canvasEmpty ? ["canvas:empty"] : []],
        tx = [
          ["", `first view unshown, ${Hx.cause}, ended ${xx.end}`],
          [", ", 0 === xx.visibleMs ? "visible none" : `visible ${Sx(xx.visibleMs)}`],
          [", ", 0 === xx.frames ? "no frames" : `drew ${Sx(xx.drawnMs)}`], ...cx.map(((xx, Hx) => [0 === Hx ? ", " : " ", xx])), [", ", `waited ${Sx(xx.waitedMs)}`],
          [", ", Hx.bound ? "bound" : "unbound"], ...Hx.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", Hx.startupLoaded ? "startup in" : "startup out"],
          [", ", Hx.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${Jx(Hx.wait)}${(null!==(Ox=null===(Kx=Hx.wait)||void 0===Kx?void 0:Kx[4])&&void 0!==Ox?Ox:0)>0?" gapped":""}`]
        ];
      let Dx = "";
      for (const [hx, Jx] of tx) {
        const xx = Dx + hx + Jx;
        if (xx.length > rx.Z) break;
        Dx = xx
      }
      return Dx
    }
  },
  38598: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => Ax,
      g: () => jx,
      k: () => Nx,
      n: () => ix,
      o: () => Xx,
      q: () => Dx,
      u: () => ox,
      v: () => Ix
    });
    class rx extends Error {
      constructor(xx) {
        super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
          cause: xx
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
      }
    }
    let Kx = null,
      hx = null,
      cx = null;
    const Jx = [];
    let tx = null;

    function Sx(xx, Hx) {
      try {
        xx(Hx)
      } catch (Ox) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ox)
      }
    }

    function Dx() {
      return tx
    }

    function ox(xx) {
      Jx.push(xx), null !== tx && Sx(xx, tx)
    }

    function ix(xx) {
      return Kx ??= Promise.all([Ox.e(86), Ox.e(114), Ox.e(89), Ox.e(173), Ox.e(92), Ox.e(227), Ox.e(261), Ox.e(113), Ox.e(246), Ox.e(137), Ox.e(251), Ox.e(313), Ox.e(250), Ox.e(226), Ox.e(51), Ox.e(184), Ox.e(216), Ox.e(217), Ox.e(287), Ox.e(138), Ox.e(104), Ox.e(70)]).then((() => Ox(44500))).then((Hx => {
        Hx.loadAudio(xx), tx = Hx;
        for (const xx of Jx) Sx(xx, Hx);
        return Hx
      })).catch((xx => {
        throw Kx = null, xx
      })), Kx
    }
    async function Xx(xx, Hx) {
      try {
        const Ox = await ix(xx);
        await Ox.loadClientGame(Hx)
      } catch (Ox) {
        throw new rx(Ox)
      }
    }

    function Ix(xx, Hx) {
      hx = {
        running: xx,
        shell: Hx
      }
    }

    function jx() {
      return cx
    }
    async function Nx(xx) {
      const Hx = hx;
      if ((null === Hx || void 0 === Hx ? void 0 : Hx.running) !== xx) throw new Error("the core's session has ended");
      const Ox = await ix(Hx.shell.audio).catch((xx => {
        throw new rx(xx)
      }));
      if (null !== cx) return cx;
      if (hx !== Hx || xx.isStopped) throw new Error("the core stopped while the game code loaded");
      if (cx = Ox.startGameHost(xx, Hx.shell), null === cx) throw new Error("the core's shared tables didn't read, so the game can't start");
      return cx
    }

    function Ax() {
      null !== cx && (null !== tx ? tx.endGameHost(cx) : cx.closeGame()), cx = null, hx = null
    }
  },
  38463: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    const rx = {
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
  38603: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx,
      f: () => hx,
      j: () => cx,
      k: () => Kx,
      m: () => Xx,
      o: () => Dx,
      s: () => tx,
      t: () => ix,
      u: () => ox,
      w: () => Jx
    });
    var rx = Ox(2172);
    const Kx = new Uint8Array([12]),
      hx = 2e3,
      cx = 257;

    function Jx(xx) {
      const Hx = new Uint8Array(4);
      return new DataView(Hx.buffer).setUint32(0, xx, !0), Hx
    }
    class tx extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Sx extends Error {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(xx), this.stage = Hx, this.code = Ox, this.serverText = rx, this.socketOpened = Kx, this.name = "JoinError"
      }
    }
    class Dx extends Error {
      constructor(xx) {
        super(xx), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class ox extends Error {
      constructor(xx) {
        super((0, rx.f)(xx), {
          cause: xx
        }), this.name = "TrafficCheckError"
      }
    }
    class ix extends Error {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(xx, {
          cause: Ox
        }), this.networkLost = Hx, this.httpStatus = rx, this.name = "SeatRequestError"
      }
    }
    class Xx extends Error {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(xx), this.code = Hx, this.serverText = Ox, this.name = "MatchmakeError"
      }
    }
  },
  38611: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Xx,
      e: () => ix,
      f: () => Ix
    });
    var rx = Ox(3938),
      Kx = Ox(2744),
      hx = Ox(38617),
      cx = Ox(38547),
      Jx = Ox(38622),
      tx = Ox(38603),
      Sx = Ox(38624);
    const Dx = "seat reservation expired.",
      ox = "early_leave";

    function ix(xx) {
      if (xx instanceof cx.e) return "expected";
      if (xx instanceof tx.t) return xx.networkLost ? "expected" : "unrecognised";
      if (xx instanceof tx.d) {
        if ("closed" === xx.stage && (0 === xx.code || (0, Kx.e)(xx.code))) return "expected";
        if ("roomError" === xx.stage && (xx.serverText === Dx || xx.serverText === ox)) return "expected"
      }
      return xx instanceof tx.d || xx instanceof tx.m ? null === (0, Jx.e)(xx.code).name ? "unrecognised" : "known" : (0, rx.f)(xx) ? "expected" : xx instanceof tx.u || xx instanceof Sx.c ? "known" : "unrecognised"
    }

    function Xx(xx) {
      return xx instanceof cx.e ? "timedOut" : "expected" !== ix(xx) || (0, rx.f)(xx) || xx instanceof tx.d && 1001 === xx.code ? void 0 : "failed"
    }

    function Ix(xx) {
      return xx instanceof tx.d && "attach" !== xx.stage ? (0, hx.d)(xx, "closed" !== xx.stage || xx.socketOpened ? "socket" : "socket_unopened") : xx instanceof tx.t ? {
        at: "seat_lost",
        code: xx.httpStatus
      } : xx instanceof tx.m || xx instanceof cx.e ? (0, hx.d)(xx, xx instanceof cx.e ? xx.leg : "seat") : void 0
    }
  },
  38633: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx,
      d: () => Sx,
      e: () => Xx,
      h: () => ox
    });
    var rx = Ox(2677),
      Kx = Ox(5956),
      hx = Ox(38642),
      cx = Ox(38648),
      Jx = Ox(38236);
    const tx = 395,
      Sx = 2147483648,
      Dx = new Uint8Array(0);
    class ox extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class ix extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Xx {
      constructor(xx, Hx, Ox) {
        var rx, Kx, cx, Jx;
        let tx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = xx, this.build = Hx, this.onFailure = Ox, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.Wo = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (rx = tx.fetchFile) && void 0 !== rx ? rx : xx => (0, hx.g)(xx), this.onWritten = null !== (Kx = tx.onWritten) && void 0 !== Kx ? Kx : null, this.onTaken = null !== (cx = tx.onTaken) && void 0 !== cx ? cx : null, this.onPackFileFailed = null !== (Jx = tx.onPackFileFailed) && void 0 !== Jx ? Jx : null, this.startupLeft = new Set(xx.startup);
        for (const hx of xx.startup) this.request(hx)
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
        const Hx = this.pending.get(xx);
        if (!0 === (null === Hx || void 0 === Hx ? void 0 : Hx.ask)) return;
        const Ox = this.qo(xx, !0);
        Ox.recheck = void 0 !== Hx;
        const rx = this.drawn.get(xx);
        if (void 0 !== rx) return Ox.UJ = !0, Ox.recheck = !0, void this.fetch(xx, Ox, rx);
        this.fetchWanted(xx, Ox)
      }
      async refresh() {
        const xx = ++this.refreshes,
          Hx = new Set;
        for (const cx of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const xx of cx) 0 === (xx & hx.f) && Hx.add(xx);
        const Ox = [...Hx];
        let rx;
        try {
          rx = await Promise.all(Ox.map((xx => this.wanted(xx))))
        } catch {
          return null
        }
        if (xx !== this.refreshes) return null;
        const Kx = {
          resent: 0,
          refetched: 0,
          delivered: Ox.filter((xx => this.drawn.has(xx))).length
        };
        return Ox.forEach(((xx, Hx) => {
          const {
            url: Ox,
            inPlaceOf: hx
          } = rx[Hx], cx = this.pending.get(xx);
          if (void 0 !== cx) {
            if (cx.UJ || void 0 === cx.url) return void(cx.recheck = !0);
            if (cx.url === Ox) return;
            Kx.refetched++;
            const Hx = this.qo(xx, cx.ask);
            return Hx.recheck = cx.recheck, void this.fetch(xx, Hx, Ox, hx)
          }
          const Jx = this.written.get(xx);
          void 0 === Jx ? this.drawn.get(xx) !== (null !== Ox && void 0 !== Ox ? Ox : void 0) && (Kx.resent++, this.fetch(xx, this.qo(xx, !1), Ox, hx)) : Jx.url !== (null !== Ox && void 0 !== Ox ? Ox : "") && (Jx.attempt.recheck = !0)
        })), Kx
      }
      taken(xx, Hx) {
        const Ox = new Set,
          rx = new Set;
        for (const Kx of Array.from(Hx)) 0 === (Kx & Sx) ? Ox.add(Kx) : rx.add((Kx & ~Sx) >>> 0);
        for (const [Kx, hx] of this.written) hx.seq > xx || (this.written.delete(Kx), Ox.has(hx.seq) ? this.refusedFile(Kx, hx) : this.takenFile(Kx, hx, !hx.empty && !rx.has(hx.seq)))
      }
      takenFile(xx, Hx, Ox) {
        const {
          attempt: rx
        } = Hx;
        if (Ox) {
          var Kx;
          this.drawn.set(xx, Hx.url), this.undrawn.delete(xx), void 0 !== rx.inPlaceOf ? this.refusedPack.set(xx, rx.inPlaceOf) : rx.UJ || this.refusedPack.delete(xx), null === (Kx = this.onTaken) || void 0 === Kx || Kx.call(this, xx, !0);
          const Ox = this.pending.get(xx);
          if (!0 === (null === Ox || void 0 === Ox ? void 0 : Ox.UJ) && Ox.url !== Hx.url) {
            const Ox = this.qo(xx, !0);
            Ox.UJ = !0, Ox.recheck = !0, this.fetch(xx, Ox, Hx.url)
          }
        } else {
          var hx;
          this.drawn.has(xx) || this.undrawn.add(xx), null === (hx = this.onTaken) || void 0 === hx || hx.call(this, xx, !1)
        }
        rx.recheck && this.resendIfChanged(xx)
      }
      refusedFile(xx, Hx) {
        var Ox, rx;
        if (null === (Ox = this.onTaken) || void 0 === Ox || Ox.call(this, xx, !1), this.refusedPack.set(xx, Hx.url), this.pending.has(xx)) return void(null === (rx = this.onPackFileFailed) || void 0 === rx || rx.call(this, xx, Ix(Hx.url)));
        const Kx = this.qo(xx, Hx.attempt.ask);
        Kx.recheck = Hx.attempt.recheck, this.afterRefusal(xx, Kx, Hx.url)
      }
      async afterRefusal(xx, Hx, Ox) {
        var rx;
        let Kx;
        try {
          Kx = await this.wanted(xx)
        } catch (hx) {
          return void(this.pending.get(xx) === Hx && this.giveUp(xx, Hx, Ox, hx))
        }
        this.pending.get(xx) === Hx && (Kx.inPlaceOf !== Ox ? Hx.ask || (null !== (rx = Kx.url) && void 0 !== rx ? rx : void 0) !== this.drawn.get(xx) ? this.fetch(xx, Hx, Kx.url, Kx.inPlaceOf) : this.pending.delete(xx) : this.fallBack(xx, Hx, Ox, Ix(Ox)))
      }
      qo(xx, Hx) {
        const Ox = {
          url: void 0,
          ask: Hx,
          UJ: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(xx, Ox);
        for (let rx = this.ready.length - 1; rx >= 0; rx--) this.ready[rx].file === xx && this.ready.splice(rx, 1);
        return Ox
      }
      async wanted(xx) {
        const Hx = await this.files.url(xx);
        return null !== Hx && this.refusedPack.get(xx) === Hx ? {
          url: await this.files.shippedUrl(xx),
          inPlaceOf: Hx
        } : {
          url: Hx,
          inPlaceOf: void 0
        }
      }
      fetchWanted(xx, Hx) {
        const Ox = this.files.url(xx);
        Ox instanceof Promise ? Ox.then((Ox => {
          this.fetchFound(xx, Hx, Ox)
        }), (Ox => {
          this.pending.get(xx) === Hx && this.giveUp(xx, Hx, "", Ox)
        })) : this.fetchFound(xx, Hx, Ox)
      }
      fetchFound(xx, Hx, Ox) {
        null !== Ox && this.refusedPack.get(xx) === Ox ? Promise.resolve(this.files.shippedUrl(xx)).then((rx => {
          this.fetch(xx, Hx, rx, Ox)
        }), (rx => {
          this.pending.get(xx) === Hx && this.giveUp(xx, Hx, Ox, rx)
        })) : this.fetch(xx, Hx, Ox)
      }
      fetch(xx, Hx, Ox, rx) {
        this.pending.get(xx) === Hx && (Hx.url = Ox, Hx.inPlaceOf = rx, null !== Ox ? this.load(xx, Hx, Ox) : this.buildFile(xx, Hx, "", Dx))
      }
      load(xx, Hx, Ox) {
        const rx = this.Wo.get(xx);
        (null === rx || void 0 === rx ? void 0 : rx.url) !== Ox ? this.fetchFile(Ox).then((rx => {
          var Kx, hx;
          this.pending.get(xx) === Hx && (this.keptTotal += rx.byteLength - (null !== (Kx = null === (hx = this.Wo.get(xx)) || void 0 === hx ? void 0 : hx.glb.byteLength) && void 0 !== Kx ? Kx : 0), this.Wo.set(xx, {
            url: Ox,
            glb: rx
          }), this.buildFile(xx, Hx, Ox, rx))
        }), (rx => {
          this.pending.get(xx) === Hx && this.fallBack(xx, Hx, Ox, rx)
        })) : this.buildFile(xx, Hx, Ox, rx.glb)
      }
      buildFile(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const cx = rx.byteLength > 0 && (0, hx.j)(Ox) ? (xx | hx.e) >>> 0 : xx;
        this.queueRecord(xx, Hx, Ox, rx, this.build(cx, rx), Kx)
      }
      queueRecord(xx, Hx, Ox, rx, hx, Jx) {
        hx.then((hx => {
          if (this.pending.get(xx) !== Hx) return;
          if (Kx.l + (0, Kx.le)(hx.byteLength) > Kx.vc) return void this.ringRefused(xx, Hx, Ox, new ox(`${jx(Ox)}'s record is ${hx.byteLength-cx.d} bytes, past the cmd ring's ${Kx.vc}`), Jx);
          const tx = {
            file: xx,
            url: Ox,
            payload: hx,
            glb: rx,
            attempt: Hx
          };
          Jx ? this.ready.unshift(tx) : this.ready.push(tx)
        }))
      }
      async fallBack(xx, Hx, Ox, rx) {
        var Kx;
        let hx = null,
          cx = rx;
        try {
          hx = await this.files.shippedUrl(xx)
        } catch (Jx) {
          cx = Jx
        }
        this.pending.get(xx) === Hx && (null !== hx && hx !== Ox ? (null === (Kx = this.onPackFileFailed) || void 0 === Kx || Kx.call(this, xx, rx), Hx.ask || this.drawn.get(xx) !== hx ? (Hx.url = hx, Hx.inPlaceOf = Ox, this.load(xx, Hx, hx)) : this.pending.delete(xx)) : this.giveUp(xx, Hx, Ox, cx))
      }
      ringRefused(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, hx.j)(Ox) ? this.fallBack(xx, Hx, Ox, rx): this.giveUp(xx, Hx, Ox, rx, Kx)
      }
      giveUp(xx, Hx, Ox, Kx) {
        let hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: xx,
          url: jx(Ox),
          error: Kx,
          startup: this.startupLeft.has(xx)
        }), Hx.ask || !this.drawn.has(xx) ? (0, rx.J)(Kx) ? this.queueRecord(xx, Hx, Ox, Dx, Promise.resolve((0, cx.m)(xx, (0, Jx.h)(Kx))), hx) : this.buildFile(xx, Hx, Ox, Dx, hx) : this.pending.delete(xx)
      }
      async resendIfChanged(xx) {
        var Hx;
        if (0 !== (xx & hx.f)) return;
        let Ox;
        try {
          Ox = await this.wanted(xx)
        } catch {
          return
        }(null !== (Hx = Ox.url) && void 0 !== Hx ? Hx : void 0) === this.drawn.get(xx) || this.pending.has(xx) || this.written.has(xx) || this.fetch(xx, this.qo(xx, !1), Ox.url, Ox.inPlaceOf)
      }
      drain(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === xx) return;
        let Ox = 0,
          rx = 0;
        for (; rx < this.ready.length && Ox < 262144;) {
          const Jx = this.ready[rx];
          if (this.written.has(Jx.file)) {
            rx++;
            continue
          }
          const Dx = this.nextSeq;
          new DataView(Jx.payload.buffer, Jx.payload.byteOffset, Jx.payload.byteLength).setUint32(cx.e, Dx, !0);
          const ix = Jx.attempt.UJ && Jx.glb.byteLength > 0 && this.drawn.get(Jx.file) === Jx.url;
          if (xx(tx, ix ? 1 : 0, Jx.payload)) {
            if (this.nextSeq = Dx >= Sx - 1 ? 1 : Dx + 1, this.ready.splice(rx, 1), Ox += Jx.payload.byteLength, this.pending.delete(Jx.file), this.startupLeft.delete(Jx.file), this.written.set(Jx.file, {
                seq: Dx,
                url: Jx.url,
                empty: 0 === Jx.glb.byteLength,
                attempt: Jx.attempt
              }), Jx.glb.byteLength > 0) try {
              var Kx;
              null === (Kx = this.onWritten) || void 0 === Kx || Kx.call(this, Jx.file, Jx.glb)
            } catch (hx) {
              console.warn("ModelFeed: reading the file's images failed", hx)
            }
          } else {
            if (null === Hx || 0 === Jx.glb.byteLength || Hx(Jx.payload.byteLength)) return;
            this.ready.splice(rx, 1);
            const xx = new ox(`${jx(Jx.url)}'s record is ${Jx.payload.byteLength-cx.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Jx.file, Jx.attempt, Jx.url, xx, !0)
          }
        }
      }
    }

    function Ix(xx) {
      return new ix(`presentation refused ${jx(xx)}`)
    }

    function jx(xx) {
      return xx.startsWith("data:") ? `${xx.slice(0,Math.min(Math.max(xx.indexOf(","),5),64))},...` : xx
    }
  },
  38642: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      f: () => hx,
      g: () => Dx,
      j: () => Jx,
      k: () => Sx,
      l: () => tx
    });
    var rx = Ox(2677),
      Kx = Ox(4718);
    const hx = 2147483648,
      cx = 1073741824;

    function Jx(xx) {
      return xx.startsWith("data:")
    }

    function tx(xx) {
      let {
        onTableFailed: Hx,
        packUrl: Ox
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const rx = Sx();
      rx.catch((xx => {
        null === Hx || void 0 === Hx || Hx(xx)
      }));
      const Kx = async Hx => (await rx).fileUrl((Hx & ~hx) >>> 0, xx);
      return {
        startup: [],
        url: async xx => {
          if (Ox && 0 === (xx & hx)) {
            const Hx = await rx,
              Kx = Hx.filePackName(xx),
              hx = null === Kx || "lifeform" === Hx.fileSource(xx) ? null : Ox(Kx);
            if (null !== hx) return hx
          }
          return Kx(xx)
        },
        shippedUrl: Kx
      }
    }

    function Sx() {
      return Ox.e(51).then((() => Ox(44509)))
    }
    async function Dx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return xx.startsWith("data:") ? (0, Kx.c)(xx.slice(xx.indexOf(",") + 1), Hx) : (0, rx.B)(xx, {
        spare: Hx
      })
    }
  },
  38648: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      e: () => Sx,
      i: () => Ix,
      m: () => ix,
      o: () => ox,
      p: () => Xx
    });
    const rx = 826427981,
      Kx = 1,
      hx = 2,
      cx = 44,
      Jx = 58,
      tx = 8,
      Sx = 4;

    function Dx(xx, Hx, Ox) {
      const Kx = (new TextEncoder).encode(Ox),
        hx = tx + 4 * (Hx.length + 2),
        cx = new Uint8Array(hx + (Kx.byteLength + 3 & -4)),
        Jx = new DataView(cx.buffer);
      return Jx.setUint32(0, xx, !0), Jx.setUint32(tx, rx, !0), Hx.forEach(((xx, Hx) => {
        Jx.setUint32(tx + 4 * (Hx + 1), xx, !0)
      })), Jx.setUint32(hx - 4, Kx.byteLength, !0), cx.set(Kx, hx), cx
    }

    function ox(xx, Hx) {
      return Dx(xx, [hx], Hx)
    }

    function ix(xx, Hx) {
      return Dx(xx, [Kx, Jx], Hx)
    }

    function Xx(xx, Hx) {
      return Dx(xx, [Kx, cx], Hx)
    }

    function Ix(xx) {
      const Hx = tx;
      if (xx.byteLength < Hx + 12) return !1;
      const Ox = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
      return Ox.getUint32(Hx, !0) === rx && Ox.getUint32(Hx + 4, !0) === Kx && Ox.getUint32(Hx + 8, !0) === cx
    }
  },
  38466: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      c: () => Dx,
      e: () => cx,
      g: () => tx
    });
    var rx = Ox(38236);
    class Kx extends Error {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${xx}: the module trapped${Ox?" in an earlier call":""}: ${String(Hx)}`, {
          cause: Hx
        }), this.site = xx, this.trap = Hx, this.earlier = Ox, this.name = "ModuleTrapError", Hx instanceof Error && void 0 !== Hx.stack && (this.stack = `${this.name}: ${this.message}\n${Hx.stack}`)
      }
    }
    const hx = new WeakMap;

    function cx(xx) {
      return hx.has(xx)
    }

    function Jx(xx, Hx) {
      hx.has(xx) || hx.set(xx, Hx)
    }

    function tx(xx, Hx) {
      return !!(0, rx.g)(Hx) && (Jx(xx, Hx), !0)
    }
    const Sx = [
      ["error", xx => xx.error],
      ["unhandledrejection", xx => xx.reason]
    ];

    function Dx(xx, Hx, Ox) {
      let cx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return hx.has(xx) ? Promise.reject(new Kx(Hx, hx.get(xx), !0)) : new Promise(((hx, tx) => {
        const Dx = Ox => {
            Jx(xx, Ox), Xx(), tx(new Kx(Hx, Ox))
          },
          ox = xx => {
            xx instanceof WebAssembly.RuntimeError ? Dx(xx) : (Xx(), tx(xx))
          },
          ix = Sx.map((xx => {
            let [Hx, Ox] = xx;
            return [Hx, xx => {
              const Hx = Ox(xx);
              (0, rx.g)(Hx) && Dx(Hx)
            }]
          })),
          Xx = () => {
            for (const [xx, Hx] of ix) null === cx || void 0 === cx || cx.removeEventListener(xx, Hx)
          };
        for (const [xx, Hx] of ix) null === cx || void 0 === cx || cx.addEventListener(xx, Hx);
        let Ix;
        try {
          Ix = Ox()
        } catch (jx) {
          return void ox(jx)
        }
        Ix.then((xx => {
          Xx(), hx(xx)
        }), ox)
      }))
    }
  },
  38447: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ex,
      f: () => sx,
      h: () => kx,
      i: () => Zx,
      l: () => mx,
      n: () => lx,
      o: () => Mx,
      s: () => Rx,
      v: () => qx,
      z: () => rH,
      B: () => OH,
      F: () => Bx,
      I: () => px,
      J: () => Vx,
      K: () => KH,
      M: () => wx,
      Q: () => yx,
      R: () => gx,
      T: () => Lx,
      U: () => hH
    });
    var rx = Ox(224),
      Kx = Ox(17),
      hx = Ox(5157),
      cx = Ox(136),
      Jx = Ox(385),
      tx = Ox(29),
      Sx = Ox(369),
      Dx = Ox(38455),
      ox = Ox(38475),
      ix = Ox(38496),
      Xx = Ox(308),
      Ix = Ox(99);
    const jx = 1,
      Nx = 2;

    function Ax(xx) {
      return function(xx, Hx, Ox, rx) {
        if ("android" === Hx && !Ox) return "flush" === rx ? "webgl" === xx ? jx : void 0 : "pause_compiles" !== rx || "webgl" !== xx && "webgpu" !== xx ? void 0 : Nx
      }(xx, (0, Ix.pageOperatingSystem)(), (0, Ix.isMobileApp)(), Xx.e.android_held_frames_v1)
    }
    var fx = Ox(38513);
    const Tx = 1,
      ax = new Set(["intel_gen7_8", "intel_gen9"]);

    function Px(xx) {
      return function(xx, Hx, Ox, rx) {
        if ("capped" !== Ox || "webgl" !== xx || "windows" !== Hx) return;
        const Kx = rx();
        return null !== Kx && ax.has(Kx) ? Tx : void 0
      }(xx.backend, (0, Ix.pageOperatingSystem)(), Xx.e.khr_warm_links_v1, (() => (0, fx.d)(xx)))
    }
    var zx = Ox(38519),
      Wx = (Ox(38567), Ox(38676)),
      Yx = Ox(38544),
      Fx = Ox(38482);
    const ux = "wasmJoinBuild";
    let dx = null,
      Gx = null,
      bx = null;

    function Mx(xx) {
      bx = xx
    }
    let Qx = !1;

    function mx() {
      Qx = !0
    }

    function sx() {
      return Qx
    }
    let nx = !1;

    function lx() {
      nx = !0
    }

    function ex() {
      return nx
    }

    function px() {
      return bx
    }
    let Ex = null;

    function Rx(xx) {
      Ex = xx, (0, Jx.d)(xx)
    }
    const Ux = "wasmClientRenderLost";

    function qx() {
      tx.j.setItem(Ux, !0)
    }

    function Lx() {
      return !0 === tx.j.getItem(Ux)
    }

    function Vx() {
      return Ex
    }

    function wx() {
      if (null === dx) {
        tx.g.removeItem("wasmLastPick"), tx.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Jx.p)(), dx = (0, Sx.o)().then((() => (0, Dx.B)(zx.i))).then((xx => (null === xx || (0, Dx.m)(xx) || (Gx = Wx.c[xx.backend], Kx.b.followGameGpu("webgpu" === xx.backend ? xx.adapter : null), "webgpu" === xx.backend && (0, Yx.g)()), xx)))
      }
      return dx
    }

    function Bx() {
      return Gx
    }

    function Zx(xx) {
      return xx ? xx.load() : Promise.resolve().then((function() {
        var xx = new Error("Cannot find module '@bloxd/wasm/client'");
        throw xx.code = "MODULE_NOT_FOUND", xx
      })).then((xx => xx.bloxdWasmClient))
    }

    function gx(xx) {
      tx.g.setItem(ux, xx)
    }

    function Cx(xx, Hx) {
      const Ox = tx.g.getItem(ux);
      return null === Ox ? function(xx) {
        if (void 0 !== (0, rx.b)(xx, "webgpu") && (0, Dx.A)()) return "webgpu";
        return !1 === (0, cx.r)() ? "webgl1" : "webgl"
      }(xx) : "none" === Ox ? null : "string" === typeof Ox && void 0 !== (0, rx.b)(xx, Ox) ? Ox : (Hx && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Ox)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function kx() {
      if (null === zx.i) return Zx(null);
      const xx = Cx(zx.i, !0);
      return null === xx ? null : zx.i[xx]()
    }

    function yx() {
      null === dx && null !== zx.i && "webgl" === Cx(zx.i, !1) && (0, Fx.b)()
    }
    let vx = null,
      xH = null,
      HH = null;

    function OH() {
      return vx ??= wx().then((async xx => {
        const Hx = null !== xx && !(0, Dx.m)(xx),
          Ox = {
            indirectHangs: Hx && await (0, Dx.N)(xx, window.location.search),
            storagePullBreaks: Hx && (0, Dx.W)(xx, window.location.search),
            splitPassBreaks: Hx && (0, Dx.S)(xx, window.location.search),
            earlySky: Hx && (0, Dx.K)(xx, window.location.search),
            instancedTerrain: Hx ? (0, Dx.O)(xx, window.location.search) : null,
            cellLight: Hx && await (0, hx.j)("cellLight"),
            framesAhead: (0, Dx.i)(window.location.search, Hx ? xx : null),
            webGpuRestores: !Hx || (0, Dx._)(xx, (0, ix.b)()),
            bufferCopiesCrash: Hx && (0, Dx.G)(xx, window.location.search),
            firstVertex: Hx ? (0, ox.h)(xx.backend, window.location.search) : void 0,
            khrWarmLinks: Hx ? Px(xx) : void 0,
            heldFrames: Hx ? Ax(xx.backend) : void 0
          };
        return xH = Ox.indirectHangs, HH = !Ox.webGpuRestores, Ox
      })), vx
    }

    function rH() {
      return xH
    }

    function KH() {
      return HH
    }
    async function hH() {
      const xx = null === dx ? null : await dx;
      return null !== xx && (0, Dx.m)(xx) && (dx = null, vx = null, xH = null, HH = null), wx()
    }
  },
  38475: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      h: () => hx
    });
    var rx = Ox(295);
    const Kx = "provokingVertex";

    function hx(xx, Hx) {
      if ("webgl" !== xx) return;
      const Ox = new URLSearchParams(Hx).get(Kx);
      return "first" === Ox || "last" !== Ox && null
    }
    const cx = new WeakSet;

    function Jx(xx, Hx) {
      var Ox, Kx;
      let hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ox = null === (Kx = globalThis.navigator) || void 0 === Kx ? void 0 : Kx.userAgent) && void 0 !== Ox ? Ox : "";
      try {
        !1 === Hx || cx.has(xx) || (cx.add(xx), xx.addEventListener("webglcontextrestored", (() => {
          Jx(xx, Hx, hx)
        })));
        const Ox = xx.getContext("webgl2");
        if (null === Ox || Ox.isContextLost()) return !1;
        if (!(null !== Hx && void 0 !== Hx ? Hx : function(xx, Hx) {
            var Ox, Kx;
            const hx = xx.getExtension("WEBGL_debug_renderer_info");
            if (null === hx) return !1;
            return function(xx, Hx, Ox) {
              return Ox.includes("Windows") && "adreno_6" === (0, rx.g)(xx, Hx)
            }(String(null !== (Ox = xx.getParameter(hx.UNMASKED_VENDOR_WEBGL)) && void 0 !== Ox ? Ox : ""), String(null !== (Kx = xx.getParameter(hx.UNMASKED_RENDERER_WEBGL)) && void 0 !== Kx ? Kx : ""), Hx)
          }(Ox, hx))) return !1;
        const Kx = Ox.getExtension("WEBGL_provoking_vertex");
        return null !== Kx && (Kx.provokingVertexWEBGL(Kx.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (tx) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", tx), !1
      }
    }
  },
  38488: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx,
      h: () => Jx,
      j: () => Dx,
      k: () => cx
    });
    var rx = Ox(401),
      Kx = Ox(748);
    let hx;

    function cx(xx) {
      var Hx;
      const Ox = hx;
      return hx = void 0, null !== (Hx = tx(xx)) && void 0 !== Hx ? Hx : Ox
    }

    function Jx(xx) {
      try {
        const Hx = tx(xx);
        void 0 !== Hx && (hx = Hx, (0, Kx.d)((0, rx.v)(Hx.reason, Hx.message)))
      } catch (Hx) {
        console.warn("Couldn't keep the WebGPU loss's cause", Hx)
      }
    }

    function tx(xx) {
      var Hx;
      const Ox = null === xx || void 0 === xx || null === (Hx = xx.fhx) || void 0 === Hx ? void 0 : Hx.call(xx),
        rx = null === xx || void 0 === xx ? void 0 : xx.Ahx();
      if (void 0 === rx) return;
      const Kx = new Error(rx);
      return void 0 !== Ox && (Kx.reason = Ox), Kx
    }

    function Sx(xx) {
      return xx instanceof Error ? xx : void 0
    }

    function Dx(xx, Hx) {
      return "lost" !== xx && "frames_refused" !== xx ? {} : (0, rx.v)("frames_refused" === xx ? xx : null === Hx || void 0 === Hx ? void 0 : Hx.reason, null === Hx || void 0 === Hx ? void 0 : Hx.message)
    }
  },
  38535: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => mx,
      e: () => dx,
      i: () => Wx,
      k: () => zx,
      n: () => Px,
      q: () => ux,
      s: () => Qx,
      w: () => Mx
    });
    var rx = Ox(5964),
      Kx = Ox(38544),
      hx = Ox(35802);
    const cx = 1,
      Jx = 18,
      tx = 19,
      Sx = 20,
      Dx = 21,
      ox = 22,
      ix = 23,
      Xx = {
        [cx]: "link",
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
        [Jx]: "retry linked",
        [tx]: "fallback linked",
        [Sx]: "fallback failed",
        [Dx]: "link stalled",
        [ox]: "link left pending",
        [ix]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Ix(xx, Hx, Ox) {
      return xx === Jx ? "program retry" : xx === cx ? "program link" : xx === Dx ? "program link stall" : xx === ox ? "program link pending" : xx === tx || xx === Sx || xx === ix ? `program ${Hx} ${Ox}` : "program"
    }
    const jx = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      Nx = {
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
      Ax = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      fx = {
        11: "none read after view",
        12: "some read after view"
      },
      Tx = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...fx
      },
      ax = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function Px(xx, Hx) {
      return xx === rx.l.RenderSerialLinks && void 0 !== fx[Hx]
    }

    function zx(xx, Hx) {
      return xx === rx.l.RenderInternal && (Hx >>> 8 & 255) === ox
    }

    function Wx(xx, Hx) {
      return xx === rx.l.RenderSerialLinks && void 0 !== ax[15 & Hx]
    }
    const Yx = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Fx(xx, Hx) {
      var Ox;
      return null !== (Ox = xx[Hx]) && void 0 !== Ox ? Ox : (0, hx.d)(Hx)
    }

    function ux() {
      return (0, hx.d)((0, Kx.d)())
    }

    function dx(xx, Hx) {
      switch (xx) {
        case rx.l.RenderSceneRowNotDrawn:
          return {
            words: ` ${Fx(Nx,Hx)}`, instance: String(Hx), group: String(xx)
          };
        case rx.l.RenderChunkMeshNotDrawn: {
          const Ox = 0 === (128 & Hx) ? "" : " shortage",
            rx = Hx >>> 8;
          return {
            words: ` ${Fx(Ax,127&Hx)}${Ox}${0===rx?"":` kind ${(0,hx.d)(rx)}`}`,
            instance: String(Hx),
            group: String(xx)
          }
        }
        case rx.l.RenderInternal: {
          const Ox = Fx(jx, 255 & Hx),
            rx = Hx >>> 8 & 255;
          if (0 === rx) return {
            words: ` ${Ox}`,
            instance: String(Hx),
            group: String(xx)
          };
          const Kx = Fx(Xx, rx),
            cx = Hx >>> 16;
          return {
            words: ` ${Ox} ${Kx} program ${(0,hx.d)(cx)}`,
            instance: `${Ox} ${Kx} ${cx}`,
            group: Ix(rx, Kx, Ox),
            gpuDetails: {
              programFailure: Kx,
              program: String(cx)
            }
          }
        }
        case rx.l.RenderSerialLinks: {
          if (Wx(xx, Hx)) {
            const xx = function(xx) {
              const Hx = (Hx, Ox) => (0, hx.d)(xx >>> Hx & (1 << Ox) - 1),
                Ox = xx >>> 30 & 1 ? " restored" : "";
              return `link census ${ax[15&xx]} linked ${Hx(22,8)} failed ${Hx(4,6)} retried ${Hx(10,6)} fallback ${Hx(16,6)}${Ox}`
            }(Hx);
            return {
              words: ` ${xx}`,
              instance: String(15 & Hx),
              group: "link census",
              gpuDetails: {
                linkCensus: xx
              }
            }
          }
          const Ox = Fx(Tx, Hx);
          return {
            words: ` ${Ox}`,
            instance: String(Hx),
            group: String(xx),
            gpuDetails: {
              serialLinks: Ox
            }
          }
        }
        case rx.l.RenderGlErrorAfterRestore: {
          const Ox = Fx(Yx, 65535 & Hx),
            rx = Hx >>> 16,
            Kx = 65535 !== rx;
          return {
            words: ` ${Ox}${Kx?` program ${(0,hx.d)(rx)}`:""}`,
            instance: String(Hx),
            group: String(xx),
            gpuDetails: Kx ? {
              glError: Ox,
              program: String(rx)
            } : {
              glError: Ox
            }
          }
        }
        default:
          return null
      }
    }
    const Gx = 2,
      bx = new Map;

    function Mx(xx) {
      let {
        group: Hx,
        instance: Ox
      } = xx, rx = bx.get(Hx);
      return void 0 === rx && (rx = [], bx.set(Hx, rx)), !rx.includes(Ox) && (rx.length >= Gx || (rx.push(Ox), !1))
    }

    function Qx() {
      return bx.size > 0
    }

    function mx() {
      bx.clear()
    }
  },
  38519: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      i: () => hx
    });
    var rx = Ox(38528);
    const Kx = new WeakSet;
    const hx = {
        webgpu: async () => (function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === xx || Kx.has(xx.prototype)) return;
          Kx.add(xx.prototype);
          const Hx = xx.prototype.requestDevice;
          xx.prototype.requestDevice = function(xx) {
            var Ox;
            const Kx = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.requiredLimits) && void 0 !== Ox ? Ox : {},
              hx = Object.keys(Kx).filter((xx => !(xx in this.limits)));
            if (0 === hx.length) return Hx.call(this, xx);
            const cx = Object.fromEntries(Object.entries(Kx).filter((xx => {
              let [Hx] = xx;
              return Hx in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${hx.join(", ")}`), (0, rx.reportDroppedRequiredLimits)(hx), Hx.call(this, {
              ...xx,
              requiredLimits: cx
            })
          }
        }(), (await Ox.e(8).then((() => Ox(44449)))).bloxdWasmWebgpu),
        webgl: async () => (await Ox.e(6).then((() => Ox(44462)))).bloxdWasmWebgl,
        webgl1: async () => (await Ox.e(7).then((() => Ox(44477)))).bloxdWasmWebgl1
      },
      cx = async () => (await Ox.e(5).then((() => Ox(44488)))).compileAnimationPackInWasm
  },
  38513: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx
    });
    var rx = Ox(295),
      Kx = Ox(99),
      hx = Ox(136);
    const cx = new Set(["android", "ios"]);
    let Jx = null;

    function tx() {
      return Jx ??= function() {
        let xx = null;
        try {
          var Hx, Ox, Kx;
          const cx = document.createElement("canvas"),
            Jx = {
              powerPreference: hx.c
            };
          if (xx = null !== (Hx = cx.getContext("webgl2", Jx)) && void 0 !== Hx ? Hx : cx.getContext("webgl", Jx), !xx) return null;
          const tx = xx.getExtension("WEBGL_debug_renderer_info");
          if (!tx) return "unknown";
          const Sx = String(null !== (Ox = xx.getParameter(tx.UNMASKED_RENDERER_WEBGL)) && void 0 !== Ox ? Ox : "");
          return "" === Sx ? "unknown" : (0, rx.g)(String(null !== (Kx = xx.getParameter(tx.UNMASKED_VENDOR_WEBGL)) && void 0 !== Kx ? Kx : ""), Sx)
        } catch {
          return null
        } finally {
          try {
            var cx, Jx;
            null === (cx = xx) || void 0 === cx || null === (Jx = cx.getExtension("WEBGL_lose_context")) || void 0 === Jx || Jx.loseContext()
          } catch {}
        }
      }(), Jx
    }

    function Sx(xx) {
      const Hx = (0, Kx.pageOperatingSystem)();
      return null === Hx ? null : function(xx, Hx, Ox) {
        const Kx = "software_adapter" === xx.reason ? null : xx.adapter,
          hx = null === Kx || "" === Kx.vendor ? null : (0, rx.d)(Kx.vendor, Kx.architecture);
        return null !== hx && "other_intel" !== hx ? hx : cx.has(Hx) ? null : Ox()
      }(xx, Hx, tx)
    }
  },
  38624: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Ax,
      e: () => Nx,
      g: () => Px
    });
    var rx = Ox(7967),
      Kx = Ox(21),
      hx = Ox(5329),
      cx = Ox(5964),
      Jx = Ox(7961),
      tx = Ox(38629);

    function Sx(xx, Hx) {
      const Ox = (0, Jx.c)(Hx.variants);
      return xx.setShaderPack(Ox.variantFlags, Ox.hooks, Ox.moduleCodes, (0, tx.z)(Hx.layers), tx.m[Hx.policy], Hx.keepCircleShadows)
    }
    const Dx = 0,
      ox = 1,
      ix = 2,
      Xx = "shaderPack:failedToCompile",
      Ix = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      jx = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function Nx(xx, Hx, Ox) {
      var rx;
      const Kx = null !== (rx = null === xx || void 0 === xx ? void 0 : xx.reason) && void 0 !== rx ? rx : "none";
      return Ix.has(Kx) ? {
        messageKey: Hx ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === Kx && "override" === (null === xx || void 0 === xx ? void 0 : xx.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: jx.has(Kx) && !Ox ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class Ax extends Error {
      constructor(xx) {
        super(`the shader pack can't run in this game: ${xx}`), this.messageKey = xx, this.name = "ShaderPackJoinError"
      }
    }
    const fx = "strict";
    class Tx {
      constructor(xx) {
        this.deps = xx, this.pagePack = void 0, this.loaded = null, this.policy = fx, this.failedPolicies = new Set, this.failedModelPolicies = new Set, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1, this.pagePack = xx.load().catch((Hx => (xx.warn("the shader pack could not load: the game draws without it", Hx), {
          status: "none"
        }))).then((xx => (this.loaded = xx, "active" === xx.status && (this.handOverToPreviews(xx), null !== xx.harnessPolicy && (this.policy = xx.harnessPolicy, this.handOver())), xx)))
      }
      async join(xx) {
        this.leave();
        const Hx = this.game,
          [Ox, Kx] = await Promise.all([this.pagePack, this.policyOf(xx)]);
        if (Hx !== this.game || "none" === Ox.status) return null;
        const hx = "active" === Ox.status ? Ox.pack.variants : Ox.variants,
          cx = (0, rx.i)(hx, Kx);
        if (cx && "active" === Ox.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (cx) {
          const xx = this.cantRun(Ox, Kx);
          if (null !== xx) return xx
        } else if ("blocked" === Ox.status || null === this.deps.core) return null;
        return this.policy = Kx, this.handOver(), cx && this.refused ? Xx : (this.joined = !0, this.offInThisGame = !cx, null)
      }
      async replay(xx) {
        const Hx = await this.join(xx);
        null === Hx ? this.playable() : this.deps.failInGame(Hx)
      }
      cantRun(xx, Hx) {
        const {
          core: Ox,
          noWebGpu: rx
        } = this.deps;
        if ("blocked" === xx.status) {
          return "shaderPack:failedUnchecked" === xx.messageKey && null === Ox && rx.noAdapter ? rx.messageKey : xx.messageKey
        }
        return this.refused || this.failedPolicies.has(Hx) ? Xx : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var xx;
        return this.runsInJoinedGame() && "active" === (null === (xx = this.loaded) || void 0 === xx ? void 0 : xx.status) ? function(xx, Hx) {
          const Ox = xx.filter((xx => (0, rx.i)([xx], Hx))),
            Kx = xx => Ox.some((Hx => Hx[xx]));
          return {
            sceneDepth: Kx("sceneDepth"),
            sunShadow: Kx("sunShadow"),
            airShadow: Kx("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        this.joined && !this.playing && (this.playing = !0, this.failedWhileJoining ? this.fail(Xx) : (null !== this.couldntRun ? this.notify(hx.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame"), this.failedModelPolicies.has(this.policy) && this.notifyModelFallback()))
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1
      }
      coreErrors(xx) {
        for (const {
            code: Hx,
            detail: Ox
          }
          of xx)
          if (Hx === cx.l.RenderShaderPackNotRun) switch (255 & Ox) {
            case Dx:
              this.refused = !0, this.failed();
              break;
            case ox:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case ix:
              this.failedModelPolicies.add(this.policy), this.playing && this.notifyModelFallback()
          }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Xx) : this.failedWhileJoining = !0)
      }
      fail(xx) {
        this.leave(), this.deps.failInGame(xx)
      }
      notifyModelFallback() {
        this.modelsNotified || (this.modelsNotified = !0, this.notify("shaderPack:modelsWithoutPack"))
      }
      notify(xx, Hx) {
        const Ox = this.game;
        this.deps.notify(xx, (() => Ox === this.game && this.joined), Hx)
      }
      handOver() {
        var xx;
        const {
          core: Hx
        } = this.deps;
        null !== Hx && "active" === (null === (xx = this.loaded) || void 0 === xx ? void 0 : xx.status) && (Sx(Hx, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(xx) {
        let {
          pack: Hx,
          harnessPolicy: Ox
        } = xx;
        const {
          previews: rx
        } = this.deps;
        null !== rx && Sx(rx, {
          ...Hx,
          policy: null !== Ox && void 0 !== Ox ? Ox : fx
        })
      }
      policyOf(xx) {
        return this.deps.policyOf(xx).catch((xx => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", xx), fx)))
      }
    }
    const ax = "wasmShaderPackNotice";

    function Px(xx, Hx, Ox, rx) {
      return Kx.j.subscribe(ax, (xx => {
        let {
          translationKey: Hx,
          stillCurrent: Ox,
          reasonKey: rx
        } = xx;
        Ox() && Kx.j.ao("chat", (0, hx.i)(Hx, rx))
      })), new Tx({
        load: zx,
        policyOf: Wx,
        core: xx,
        previews: Hx,
        noWebGpu: Ox,
        notify: (xx, Hx, Ox) => {
          const rx = {
            translationKey: xx,
            stillCurrent: Hx,
            reasonKey: Ox
          };
          Kx.j.ao(ax, rx, !0)
        },
        failInGame: xx => {
          Kx.j.ao(hx.e, xx)
        },
        warn: rx
      })
    }
    async function zx() {
      const [{
        shaderPackPage: xx,
        harnessShaderPackMode: Hx
      }, {
        shaderPackTextures: rx
      }] = await Promise.all([Ox.e(133).then((() => Ox(41609))), Ox.e(134).then((() => Ox(7953)))]), Kx = await xx.load();
      return "active" !== Kx.status ? Kx : {
        status: "active",
        pack: {
          variants: Kx.pack.variants,
          layers: rx().layers,
          keepCircleShadows: Kx.pack.keepCircleShadows
        },
        harnessPolicy: Hx()
      }
    }
    async function Wx(xx) {
      var Hx;
      const [{
        shaderPackPage: rx,
        harnessShaderPackMode: Kx
      }, {
        getShaderPackPolicy: hx
      }] = await Promise.all([Ox.e(133).then((() => Ox(41609))), Ox.e(109).then((() => Ox(52973)))]);
      return await rx.load(), null !== (Hx = Kx()) && void 0 !== Hx ? Hx : hx(xx)
    }
  },
  38657: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      c: () => Nx,
      g: () => tx,
      h: () => Sx,
      i: () => Dx,
      l: () => ix
    });
    var rx = Ox(38304),
      Kx = Ox(38661);
    const hx = "atlas:",
      cx = 3e4;
    class Jx extends Error {
      constructor(xx, Hx) {
        super(`fetching ${xx} answered HTTP ${Hx}`), this.url = xx, this.status = Hx, this.name = "TerrainTextureFetchError"
      }
    }

    function tx(xx) {
      if (!xx.startsWith(hx)) return null;
      const Hx = Number(xx.slice(hx.length));
      return Number.isInteger(Hx) && Hx >= 0 ? Hx : null
    }
    async function Sx() {
      const xx = await Ox.e(239).then((() => Ox(36166)));
      return {
        atlasSheets: xx.blockAtlasUrls,
        texture: Hx => {
          var Ox, rx, hx;
          return null !== (Ox = null !== (rx = null !== (hx = xx.animatedBlockTextures[Hx]) && void 0 !== hx ? hx : xx.rotatedBlockTextures[Hx]) && void 0 !== rx ? rx : Kx.c[Hx]) && void 0 !== Ox ? Ox : null
        }
      }
    }
    async function Dx(xx) {
      const Hx = new AbortController,
        Ox = setTimeout((() => {
          Hx.abort(new DOMException(`${xx} took over ${cx} ms`, "TimeoutError"))
        }), cx);
      let rx;
      try {
        const Ox = await fetch(xx, {
          signal: Hx.signal
        });
        if (!Ox.ok) throw new Jx(xx, Ox.status);
        rx = await Ox.blob()
      } finally {
        clearTimeout(Ox)
      }
      const Kx = await createImageBitmap(rx, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return ix(Kx)
      } finally {
        Kx.close()
      }
    }
    const ox = 8192;

    function ix(xx) {
      const {
        width: Hx,
        height: Ox
      } = xx, Kx = Math.max(1, Math.min(Ox, ox)), hx = (0, rx.f)(Hx, Kx, {
        willReadFrequently: !0
      });
      if (!hx) throw new Error("no 2D context to read the texture back");
      hx.globalCompositeOperation = "copy";
      const cx = new Uint8Array(Hx * Ox * 4);
      for (let rx = 0; rx < Ox; rx += Kx) {
        const Jx = Math.min(Kx, Ox - rx);
        hx.drawImage(xx, 0, rx, Hx, Jx, 0, 0, Hx, Jx), cx.set(hx.getImageData(0, 0, Hx, Jx).data, rx * Hx * 4)
      }
      return {
        width: Hx,
        height: Ox,
        pixels: cx
      }
    }
    async function Xx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dx;
      const rx = [],
        Kx = await Promise.all(xx.map((async xx => {
          var Kx, cx;
          const Jx = null !== (Kx = null === (cx = Hx.decoded) || void 0 === cx ? void 0 : cx.call(Hx, xx)) && void 0 !== Kx ? Kx : null,
            Sx = null === Jx ? function(xx, Hx) {
              if (xx.startsWith(hx)) {
                var Ox;
                const rx = tx(xx);
                return null === rx ? null : null !== (Ox = Hx.atlasSheets[rx]) && void 0 !== Ox ? Ox : null
              }
              return Hx.texture(xx)
            }(xx, Hx) : null,
            Dx = null !== Jx && void 0 !== Jx ? Jx : null === Sx ? null : Ox(Sx);
          if (null === Dx) return rx.push({
            name: xx,
            url: Sx,
            error: new Error(`no URL for terrain texture ${xx}`)
          }), null;
          try {
            const Hx = await Dx;
            if (Hx.pixels.byteLength !== Hx.width * Hx.height * 4) throw new Error(`decoded ${Hx.pixels.byteLength} bytes for ${Hx.width}x${Hx.height} texels`);
            return {
              name: xx,
              texture: Hx
            }
          } catch (ox) {
            return rx.push({
              name: xx,
              url: Sx,
              error: ox
            }), null
          }
        }))),
        cx = Kx.filter((xx => null !== xx)),
        Jx = new Uint32Array(2 * cx.length);
      cx.forEach(((xx, Hx) => {
        let {
          texture: Ox
        } = xx;
        Jx[2 * Hx] = Ox.width, Jx[2 * Hx + 1] = Ox.height
      }));
      return {
        handOver: {
          names: cx.map((xx => {
            let {
              name: Hx
            } = xx;
            return Hx
          })),
          textures: cx.map((xx => {
            let {
              texture: Hx
            } = xx;
            return Hx.pixels
          })),
          sizes: Jx
        },
        failures: rx
      }
    }
    const Ix = [2e3, 1e4, 3e4, 6e4, 12e4];

    function jx() {}
    class Nx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ix,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = xx, this.retryMs = Hx, this.keepBelow = Ox, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sx,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const rx = ++this.started,
          Kx = {
            decode: Ox.decode,
            wholeAtlas: Ox.wholeAtlas
          };
        return this.loadAndHandOver(Hx, Kx, xx, (() => {
          var xx;
          return rx < this.landed || !1 === (null === (xx = Ox.wanted) || void 0 === xx ? void 0 : xx.call(Ox))
        }), {
          onTaken: (xx, Ox) => {
            this.landed = rx, this.current = {
              mine: rx,
              sources: Hx,
              load: Kx,
              Wo: xx,
              failed: Ox
            }
          }
        })
      }
      restore(xx) {
        var Hx;
        const Ox = this.current;
        if (null === Ox) return Promise.resolve(null);
        if ((null === (Hx = this.restoring) || void 0 === Hx ? void 0 : Hx.mine) === Ox.mine) return this.restoring.done;
        const rx = {
          mine: Ox.mine,
          done: this.restoreLanded(Ox, xx).finally((() => {
            this.restoring === rx && (this.restoring = null)
          }))
        };
        return this.restoring = rx, rx.done
      }
      async restoreLanded(xx, Hx) {
        const Ox = () => this.landed !== xx.mine,
          {
            Wo: rx
          } = xx;
        if (null !== rx) return this.stopped() ? null : this.core.setTerrainTextures(rx.names, rx.textures, rx.sizes);
        let Kx = Hx;
        for (let hx = 0;; hx++) {
          const Hx = this.retryMs.at(hx),
            rx = {
              allOrNothingExcept: void 0 === Hx ? void 0 : xx.failed
            },
            cx = await this.loadAndHandOver(xx.sources, xx.load, Kx, Ox, rx);
          if (!1 !== cx || void 0 === Hx || this.stopped()) return cx;
          if (Kx = jx, await new Promise((xx => {
              setTimeout(xx, Hx)
            })), Ox()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const hx = this.core.terrainTextureNames();
        var cx;
        if (0 === hx.length) return null === (cx = Kx.onTaken) || void 0 === cx || cx.call(Kx, null, new Set), !0;
        let Jx, Sx;
        try {
          Jx = await xx(), Sx = await Xx(hx, Jx, Hx.decode)
        } catch (Nx) {
          return rx() ? null : (Ox({
            name: null,
            url: null,
            error: Nx
          }), !1)
        }
        if (rx() || this.stopped()) return null;
        for (const tx of Sx.failures) Ox(tx);
        const Dx = Kx.allOrNothingExcept;
        if (void 0 !== Dx && Sx.failures.some((xx => {
            let {
              name: Hx
            } = xx;
            return null === Hx || !Dx.has(Hx)
          })) || !0 === Hx.wholeAtlas && Sx.failures.some((xx => {
            let {
              name: Hx
            } = xx;
            return null === Hx || null !== tx(Hx)
          }))) return !1;
        const {
          handOver: ox
        } = Sx, ix = function(xx) {
          return xx.textures.reduce(((xx, Hx) => xx + Hx.byteLength), 0)
        }(ox) < this.keepBelow, Ix = this.core.setTerrainTextures(ox.names, ox.textures, ox.sizes, ix ? void 0 : () => {
          !async function(xx, Hx) {
            await Hx;
            for (const {
                buffer: rx
              }
              of xx) {
              const xx = rx;
              var Ox;
              if (!xx.detached) null === (Ox = xx.transfer) || void 0 === Ox || Ox.call(xx, 0)
            }
          }(ox.textures, Jx.heldUntil)
        });
        if (Ix) {
          var jx;
          const xx = new Set(Sx.failures.flatMap((xx => {
            let {
              name: Hx
            } = xx;
            return null === Hx ? [] : [Hx]
          })));
          null === (jx = Kx.onTaken) || void 0 === jx || jx.call(Kx, ix ? ox : null, xx)
        }
        return Ix
      }
    }
  },
  35905: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      e: () => ox,
      g: () => Dx
    });
    var rx = Ox(295),
      Kx = Ox(99),
      hx = Ox(136),
      cx = Ox(128),
      Jx = Ox(757);
    const tx = new Set(["mali_bifrost"]);

    function Sx() {
      if (Jx.g) return;
      const xx = (0, Kx.pageOperatingSystem)();
      if ("android" !== xx && "windows" !== xx || (0, Jx.c)("webgl_default")) return;
      if ("windows" === xx) return xx => "qualcomm" === (0, Kx.normaliseGpuVendor)((0, cx.c)(xx).vendor);
      const Hx = (0, hx.m)(),
        Ox = null === Hx ? (0, rx.p)() : (0, rx.g)(Hx.vendor, Hx.renderer);
      return null !== Ox && tx.has(Ox) ? xx => (0, rx.m)((0, cx.c)(xx).vendor, Ox) : void 0
    }

    function Dx(xx, Hx) {
      return xx ? () => !0 : Hx()
    }
    async function ox(xx) {
      try {
        const Hx = Dx(xx, Sx),
          Ox = navigator.gpu;
        if (void 0 === Hx || void 0 === Ox) return !1;
        const rx = await (0, cx.j)(Ox, {
          seed: !1,
          compatibility: Hx
        });
        return "string" !== typeof rx && rx.compatibility && !(0, cx.h)(rx.adapter)
      } catch (Hx) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Hx), !1
      }
    }
  },
  38544: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      g: () => Sx
    });
    var rx = Ox(99),
      Kx = Ox(5477);
    const hx = "webgpuPipeline";

    function cx(xx) {
      return xx.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Jx = null;

    function tx() {
      if (null === Jx) try {
        xx = (0, rx.getBrowserName)(), Hx = (0, rx.getBrowserVersion)(), Ox = (0, rx.getOperatingSystem)(), Kx = (0, rx.getOperatingSystemVersion)(), Jx = `${xx.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Hx?"unknown":cx(Hx)}-${Ox}${void 0===Kx?"":`_${cx(Kx)}`}`
      } catch (hx) {
        console.warn("The user agent couldn't be read for its browser code", hx), Jx = "unknown"
      }
      var xx, Hx, Ox, Kx;
      return Jx
    }

    function Sx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Hx = `WGPU-${tx()}`,
        rx = (xx, rx) => {
          const {
            reason: cx,
            message: Jx
          } = rx, tx = String(Jx);
          if ((0, Kx.w)(cx, tx)) return;
          const Sx = {
            pipeline: null !== xx && void 0 !== xx ? xx : "",
            reason: String(cx),
            browserMessage: tx
          };
          Promise.resolve().then((() => Ox(38528))).then((xx => {
            let {
              reportCrash: Ox
            } = xx;
            Ox({
              kind: "coreError",
              code: Hx,
              site: hx,
              fatal: !1,
              message: `${Sx.pipeline} ${Sx.reason}: ${Sx.browserMessage}`,
              details: Sx,
              error: rx
            })
          })).catch((xx => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", xx)
          }))
        },
        cx = xx.createRenderPipelineAsync;
      xx.createRenderPipelineAsync = function(xx) {
        return cx.call(this, xx).catch((Hx => {
          throw rx(xx.label, Hx), Hx
        }))
      };
      const Jx = xx.createComputePipelineAsync;
      xx.createComputePipelineAsync = function(xx) {
        return Jx.call(this, xx).catch((Hx => {
          throw rx(xx.label, Hx), Hx
        }))
      }
    }
  },
  38482: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      d: () => tx
    });
    var rx = Ox(136);
    let Kx = !1;

    function hx() {
      let xx = null;
      try {
        return xx = document.createElement("canvas").getContext("webgl2"), null !== xx
      } catch {
        return !1
      } finally {
        try {
          var Hx, Ox;
          null === (Hx = xx) || void 0 === Hx || null === (Ox = Hx.getExtension("WEBGL_lose_context")) || void 0 === Ox || Ox.loseContext()
        } catch {}
      }
    }

    function cx() {
      "hidden" === document.visibilityState && (Kx = !1, document.removeEventListener("visibilitychange", cx))
    }

    function Jx() {
      Kx || "visible" !== document.visibilityState || !(0, rx.p)() && !hx() || (Kx = !0, document.addEventListener("visibilitychange", cx))
    }

    function tx() {
      return Kx || hx()
    }
  },
  7961: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ax,
      f: () => Px,
      h: () => fx,
      j: () => Ax
    });
    var rx = Ox(7967);
    const Kx = 6,
      hx = 3,
      cx = 1,
      Jx = 2,
      tx = 4,
      Sx = 8,
      Dx = 16,
      ox = 32,
      ix = 64,
      Xx = 128,
      Ix = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function jx(xx) {
      if (!xx) return 0;
      const Hx = Ix.indexOf(xx);
      if (Hx <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
      return Hx
    }

    function Nx(xx) {
      if (0 === xx) return null;
      const Hx = Ix[xx];
      if (void 0 === Hx) throw new Error(`${xx} is not a shader pack hook function id`);
      return Hx
    }

    function Ax(xx) {
      const Hx = rx.c.length;
      return {
        strict: xx >= Hx,
        program: rx.c[xx % Hx]
      }
    }

    function fx(xx) {
      return Number(xx.strict) * rx.c.length + rx.c.indexOf(xx.program)
    }

    function Tx(xx) {
      return "" === xx ? [] : xx.split(" ")
    }

    function ax(xx) {
      const Hx = {
        variantFlags: new Uint8Array(Kx),
        hooks: new Uint8Array(Kx * hx),
        moduleCodes: Array(Kx).fill(""),
        reads: Array(2 * Kx).fill("")
      };
      for (const Ox of xx) {
        const xx = fx(Ox.key),
          rx = (xx, Hx) => null === Ox.hooks.surface || Ox.reads.fragment.includes(xx) ? 0 : Hx;
        Hx.variantFlags[xx] = (Ox.sceneDepth ? cx : 0) | (Ox.movesVertices ? Jx : 0) | (Ox.sunShadow ? tx : 0) | (Ox.airShadow ? Sx : 0) | (Ox.discards ? Dx : 0) | rx("localPosition", ox) | rx("enchantSpeed", ix) | rx("enchantTier", Xx), Hx.hooks[xx * hx] = jx(Ox.hooks.vertex), Hx.hooks[xx * hx + 1] = jx(Ox.hooks.surface), Hx.hooks[xx * hx + 2] = jx(Ox.hooks.light), Hx.moduleCodes[xx] = Ox.moduleCode, Hx.reads[2 * xx] = Ox.reads.vertex.join(" "), Hx.reads[2 * xx + 1] = Ox.reads.fragment.join(" ")
      }
      return Hx
    }

    function Px(xx) {
      const {
        hooks: Hx,
        moduleCodes: Ox,
        reads: rx
      } = xx;
      return Array.from(xx.variantFlags, ((xx, Kx) => {
        const ox = Kx * hx;
        return {
          key: Ax(Kx),
          hooks: {
            vertex: Nx(Hx[ox]),
            surface: Nx(Hx[ox + 1]),
            light: Nx(Hx[ox + 2])
          },
          moduleCode: Ox[Kx],
          sceneDepth: 0 !== (xx & cx),
          sunShadow: 0 !== (xx & tx),
          airShadow: 0 !== (xx & Sx),
          movesVertices: 0 !== (xx & Jx),
          discards: 0 !== (xx & Dx),
          reads: {
            vertex: Tx(rx[2 * Kx]),
            fragment: Tx(rx[2 * Kx + 1])
          }
        }
      }))
    }
  },
  38629: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Xx,
      D: () => Ix,
      d: () => Kx,
      g: () => rx,
      h: () => ix,
      j: () => Dx,
      m: () => Nx,
      q: () => hx,
      r: () => Jx,
      t: () => tx,
      x: () => cx,
      z: () => jx
    });
    const rx = 3,
      Kx = 0,
      hx = 1,
      cx = 2,
      Jx = {
        uniform: 3,
        aX: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      tx = 10,
      Sx = "BloxdPackInputs",
      Dx = "bloxdPackInputs",
      ox = [{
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
      ix = 80;

    function Xx() {
      const xx = ox.map((xx => {
        let {
          name: Hx,
          type: Ox
        } = xx;
        return `    ${Hx}: ${Ox},\n`
      })).join("");
      return `struct ${Sx} {\n${xx}}\n@group(${rx}) @binding(${Kx}) var<uniform> ${Dx}: ${Sx};\n`
    }

    function Ix(xx, Hx) {
      const Ox = new DataView(xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ix),
        [rx, Kx, hx, cx, Jx, tx] = ox;
      Ox.setFloat32(rx.offset, Hx.seconds, !0), Ox.setUint32(Kx.offset, Hx.lit ? 1 : 0, !0);
      for (let Sx = 0; Sx < 3; Sx++) Ox.setInt32(hx.offset + 4 * Sx, Hx.renderOffset[Sx], !0), Ox.setFloat32(cx.offset + 4 * Sx, Hx.rOx[Sx], !0), Ox.setFloat32(Jx.offset + 4 * Sx, Hx.eyePosition[Sx], !0), Ox.setFloat32(tx.offset + 4 * Sx, Hx.shadowDirection[Sx], !0)
    }

    function jx(xx) {
      const Hx = new Uint32Array(Math.max(1, xx.length));
      return xx.forEach(((xx, Ox) => {
        let {
          id: rx,
          rotation: Kx
        } = xx;
        Hx[Ox] = 65535 & rx | (3 & Kx) << 16
      })), Hx
    }
    const Nx = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7967: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => cx,
      i: () => Jx,
      l: () => Kx,
      o: () => hx
    });
    const rx = ["terrain", "liquid", "model"];

    function Kx() {
      const xx = [];
      for (const Hx of [!1, !0])
        for (const Ox of rx) xx.push({
          strict: Hx,
          program: Ox
        });
      return xx
    }

    function hx(xx) {
      return `${xx.strict?"strict":"allow"}.${xx.program}`
    }

    function cx(xx) {
      return !xx.hooks.vertex && !xx.hooks.surface && !xx.hooks.light
    }

    function Jx(xx, Hx) {
      return "off" !== Hx && (null === xx || xx.some((xx => xx.key.strict === ("strict" === Hx) && !cx(xx))))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);