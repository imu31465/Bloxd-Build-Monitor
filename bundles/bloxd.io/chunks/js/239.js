export const id = 239;
export const ids = [238, 239];
export const modules = {
  36737: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CAPPED_COUNTS_VISIT_CAP: () => Ux,
      reportCappedWasmFailure: () => fx,
      reportUncappedWasmFailure: () => Fx,
      reportWasmCrash: () => Px,
      reportWasmFailure: () => bx
    });
    var Zx = gx(2215);

    function Px(xx) {
      (0, Zx.reportClientError)("wasm_load", xx.message, xx.code)
    }
    const Ux = Zx.MAX_ERRORS_PER_VISIT - 4;

    function bx(xx, px, gx, Px) {
      (0, Zx.reportClientError)(xx, px, gx, !1, Zx.MAX_ERRORS_PER_VISIT, {
        context: Px
      })
    }

    function Fx(xx, px, gx, Px) {
      (0, Zx.reportClientError)(xx, px, gx, !1, 1 / 0, {
        context: Px
      })
    }

    function fx(xx, px, gx, Px) {
      (0, Zx.reportClientError)(xx, px, gx, !1, Ux, {
        context: Px
      })
    }
  },
  39169: (xx, px, gx) => {
    gx.d(px, {
      d: () => nx,
      f: () => Tx,
      j: () => Cx,
      m: () => ox
    });
    var Zx = gx(39193),
      Px = gx(3027),
      Ux = gx(39212),
      bx = gx(3032),
      Fx = gx(36737),
      fx = gx(2239),
      zx = gx(5025),
      kx = gx(5277),
      sx = gx(5271),
      ax = gx(39174),
      wx = gx(2215),
      Nx = gx(39179),
      lx = gx(39188),
      Ix = gx(3019);
    let cx = !1;
    const vx = 40;
    var dx = gx(1012),
      Yx = gx(5621);
    const qx = "bloxdWasmFailureReported";

    function hx() {
      return "undefined" === typeof WebAssembly
    }

    function nx() {
      return (0, Zx.g)()
    }

    function ox() {
      if (hx()) return "this browser has no WebAssembly";
      const xx = (0, Px.m)();
      return "compile" === xx || "instantiate" === xx ? `the core wasm didn't load here (${(0,Px.f)()})` : null
    }
    async function Lx(xx) {
      return await (0, dx.q)(), await (0, Ux.h)(Ux.e, void 0, xx)
    }

    function Tx() {
      hx() || (0, Yx.d)((() => {
        Lx()
      }))
    }

    function Cx() {
      if (hx()) return async () => ((0, zx.l)("unsupported", 0), Hx("unsupported", "This browser has no WebAssembly"), !1);
      const xx = {
        reloadFailedDownload: !0
      };
      return Lx(xx), async () => {
        var px;
        const gx = performance.now();
        await Lx(xx);
        const Zx = (performance.now() - gx) / 1e3;
        if ((0, Px.S)()) return (0, zx.l)("ready", Zx), cx || (cx = !0, (0, Px.W)((() => {
          if ("call" !== (0, Px.m)()) return;
          const xx = (0, Px.k)(),
            px = (0, ax.i)(xx, Px.C, Px.fb),
            gx = (0, Px.r)().buffer.byteLength,
            Zx = (0, ax.d)(px.kind, px.refusedBytes),
            Ux = Zx ? "alloc_failed" : px.kind,
            bx = (0, Nx.h)(gx),
            Fx = Zx ? `_r${Math.floor(Math.log2(px.refusedBytes))}` : "",
            fx = (0, Ix.e)();
          null === fx && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const zx = new Error((0, lx.d)(xx, gx, px));
          if (xx instanceof Error && void 0 !== xx.stack) {
            const px = xx.stack.split("\n"),
              gx = px.length > vx ? [...px.slice(0, vx / 2), ...px.slice(-vx / 2)] : px;
            zx.stack = gx.join("\n")
          }(0, wx.reportClientError)("wasm_load", zx, `wasm_call_${Ux}_${null!==fx&&void 0!==fx?fx:"unnamed"}_m${bx}${Fx}`)
        }))), (0, bx.V)(Ux.e.url()) && (0, fx.d)((() => {
          (0, Fx.reportCappedWasmFailure)("wasm_load", kx.d.message, kx.d.code)
        })), !0;
        const dx = sx.e[null !== (px = (0, Px.m)()) && void 0 !== px ? px : "call"];
        return (0, zx.l)(dx, Zx), Hx(dx, (0, Px.f)()), !1
      }
    }

    function Hx(xx, px) {
      (0, sx.j)(qx, `Bloxd wasm ${xx}, so the game can't start: ${px}`, px, xx)
    }
  },
  39188: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      g: () => zx,
      i: () => bx,
      m: () => sx
    });
    var Zx = gx(39174),
      Px = gx(12);
    const Ux = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function bx(xx) {
      if (xx instanceof WebAssembly.RuntimeError) return !0;
      const px = xx instanceof Error ? xx.stack : void 0;
      return "string" === typeof px && Ux.test(px)
    }

    function Fx(xx, px, gx) {
      var Px;
      const bx = xx instanceof Error ? xx.name : "thrown",
        Fx = (xx instanceof Error && null !== (Px = xx.stack) && void 0 !== Px ? Px : "").split("\n").filter((xx => Ux.test(xx))).slice(0, 8).map((xx => xx.trim())),
        fx = null === px ? "wasm memory unknown" : `wasm memory ${Math.round(px/2**20)} MB`,
        zx = null === gx.panic ? "" : `, panic: ${(0,Zx.h)(gx.panic)}`,
        kx = `${bx}: ${xx instanceof Error?xx.message:String(xx)}`;
      return `${(0,Zx.k)(gx.kind,gx.refusedBytes)} ${kx} (${fx})${zx}${Fx.length>0?` | ${Fx.join(" < ")}`:""}`
    }
    const fx = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function zx(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(xx instanceof Error) || !fx.test(xx.message)) return {};
      if (!("detached" in gx)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Px.R)(null === (px = (0, Px.L)(gx, "detached")) || void 0 === px ? void 0 : px.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const kx = 500;

    function sx(xx) {
      let px = "[object Object]";
      try {
        px = String(xx)
      } catch {}
      if ("[object Object]" !== px) return px;
      try {
        var gx, Zx;
        return null !== (gx = null === (Zx = JSON.stringify(xx)) || void 0 === Zx ? void 0 : Zx.slice(0, kx)) && void 0 !== gx ? gx : px
      } catch {
        return px
      }
    }
  },
  39239: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_bg.88e525fdec45ed00e8e7.wasm"
  },
  39208: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_textures_bg.0ef48f2da37245ebd552.wasm"
  },
  39219: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      sx: () => Zx,
      EnvelopeKind: () => Px,
      tx: () => Ux,
      PhysicsEngine: () => bx,
      ip: () => Fx,
      wg: () => fx,
      eg: () => zx,
      VP: () => kx,
      OF: () => sx,
      xf: () => ax,
      fs: () => wx,
      ns: () => Nx,
      Ds: () => lx,
      Qs: () => Ix,
      default: () => np,
      initSync: () => hp,
      Ks: () => cx,
      Ws: () => vx,
      Os: () => dx,
      Vs: () => Yx,
      Ms: () => qx,
      Gs: () => hx,
      Ss: () => nx,
      Es: () => ox,
      Rs: () => Lx,
      xa: () => Tx,
      ga: () => Cx,
      Za: () => Hx,
      Pa: () => Bx,
      Ua: () => ex,
      ba: () => Xx
    });
    class Zx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Dx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        dp.ViFz(xx, 0)
      }
      Fa() {
        const xx = dp.LzZo(this.__wbg_ptr);
        if (xx[2]) throw ap(xx[1]);
        return xx[0] >>> 0
      }
      capacity() {
        return dp.fXj2(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const xx = dp.LFV0();
        return this.__wbg_ptr = xx, Dx.register(this, this.__wbg_ptr, this), this
      }
      fa() {
        return dp.Nsmx(this.__wbg_ptr) >>> 0
      }
      za(xx) {
        const px = dp.HAv5(this.__wbg_ptr, xx);
        if (px[2]) throw ap(px[1]);
        return px[0] >>> 0
      }
      ka(xx) {
        const px = dp.OB2T(this.__wbg_ptr, xx);
        if (px[2]) throw ap(px[1]);
        return px[0] >>> 0
      }
    }
    Symbol.dispose && (Zx.prototype[Symbol.dispose] = Zx.prototype.free);
    const Px = Object.freeze({
      Js: 0,
      0: "Js",
      Error: 1,
      1: "Error",
      LeaveRoom: 2,
      2: "LeaveRoom",
      RoomState: 3,
      3: "RoomState",
      RoomStatePatch: 4,
      4: "RoomStatePatch",
      RoomDataNone: 5,
      5: "RoomDataNone",
      RoomDataBin: 6,
      6: "RoomDataBin",
      RoomDataBytes: 7,
      7: "RoomDataBytes",
      Ignored: 8,
      8: "Ignored",
      StringType: 16,
      16: "StringType"
    });
    class Ux {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Jx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        dp.bn7R(xx, 0)
      }
      Na(xx, px) {
        const gx = dp.n2Um(this.__wbg_ptr, xx, px);
        if (gx[2]) throw ap(gx[1]);
        return gx[0] >>> 0
      }
      la(xx) {
        const px = dp.wVEh(this.__wbg_ptr, xx);
        if (px[2]) throw ap(px[1]);
        return px[0] >>> 0
      }
      Ia() {
        dp.MW82(this.__wbg_ptr)
      }
      static ca() {
        return dp.mYuS() >>> 0
      }
      va() {
        return dp.TGts(this.__wbg_ptr) >>> 0
      }
      da() {
        const xx = dp.HU8E(this.__wbg_ptr);
        return 0 === xx[0] ? void 0 : xx[1]
      }
      Ya() {
        return dp.Vam2(this.__wbg_ptr) >>> 0
      }
      qa() {
        return dp.Rv3x(this.__wbg_ptr) >>> 0
      }
      static aa() {
        return dp.vljp() >>> 0
      }
      constructor() {
        const xx = dp.JZAQ();
        return this.__wbg_ptr = xx, Jx.register(this, this.__wbg_ptr, this), this
      }
      ha() {
        return dp.sNwg(this.__wbg_ptr) >>> 0
      }
      na() {
        return dp.JK0t(this.__wbg_ptr) >>> 0
      }
      oa() {
        return dp.EGvh(this.__wbg_ptr) >>> 0
      }
      sa(xx) {
        return dp.W5E4(this.__wbg_ptr, xx) >>> 0
      }
      reserve(xx, px) {
        const gx = dp.Ikv8(this.__wbg_ptr, xx, px);
        if (gx[1]) throw ap(gx[0])
      }
      Ca(xx, px) {
        const gx = fp(xx, dp.hKbz),
          Zx = Yp;
        dp.yKmp(this.__wbg_ptr, gx, Zx, px)
      }
      text() {
        let xx, px;
        try {
          const gx = dp.Tpuz(this.__wbg_ptr);
          return xx = gx[0], px = gx[1], jx(gx[0], gx[1])
        } finally {
          dp.wCuy(xx, px, 1)
        }
      }
    }
    Symbol.dispose && (Ux.prototype[Symbol.dispose] = Ux.prototype.free);
    class bx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Qx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        dp.LmVi(xx, 0)
      }
      Ba(xx, px) {
        Gx(px, Zx);
        const gx = dp.KxfU(this.__wbg_ptr, xx, px.__wbg_ptr);
        if (gx[2]) throw ap(gx[1]);
        return gx[0] >>> 0
      }
      ea() {
        const xx = dp.dCCx(this.__wbg_ptr);
        if (xx[1]) throw ap(xx[0])
      }
      Ja(xx, px, gx, Zx, Px, Ux, bx, fx, zx, kx, sx) {
        Gx(xx, Fx);
        const ax = dp.Eoo1(this.__wbg_ptr, xx.__wbg_ptr, px, gx, Zx, Px, Ux, bx, fx, zx, kx, sx);
        if (ax[2]) throw ap(ax[1]);
        return ax[0]
      }
      Qa() {
        const xx = dp.hNuI(this.__wbg_ptr);
        var px = Sx(xx[0], xx[1]).slice();
        return dp.wCuy(xx[0], 8 * xx[1], 8), px
      }
      Ka() {
        return dp.MPcH(this.__wbg_ptr) >>> 0
      }
      Wa() {
        return dp.Az4a(this.__wbg_ptr) >>> 0
      }
      Oa() {
        return dp.KmPu(this.__wbg_ptr) >>> 0
      }
      constructor(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        const fx = dp.vvyS(xx, px, gx, Zx, Px, Ux, bx, Fx);
        if (fx[2]) throw ap(fx[1]);
        return this.__wbg_ptr = fx[0], Qx.register(this, this.__wbg_ptr, this), this
      }
      Ga(xx) {
        Gx(xx, Zx);
        const px = dp.nPFt(this.__wbg_ptr, xx.__wbg_ptr);
        if (px[2]) throw ap(px[1]);
        return px[0] >>> 0
      }
      Sa(xx) {
        const px = dp.xCaD(this.__wbg_ptr, xx);
        if (px[1]) throw ap(px[0])
      }
      ua() {
        return dp.u8ly(this.__wbg_ptr) >>> 0
      }
      resume(xx, px) {
        Gx(xx, Fx), Gx(px, Zx);
        const gx = dp.DWzT(this.__wbg_ptr, xx.__wbg_ptr, px.__wbg_ptr);
        if (gx[2]) throw ap(gx[1]);
        return gx[0] >>> 0
      }
      ja(xx) {
        const px = dp.Rspl(this.__wbg_ptr, xx);
        if (px[1]) throw ap(px[0])
      }
      xw(xx, px) {
        Gx(px, Zx);
        const gx = dp.QW7q(this.__wbg_ptr, xx, px.__wbg_ptr);
        if (gx[1]) throw ap(gx[0])
      }
      Zw(xx) {
        const px = kp(xx, dp.hKbz),
          gx = Yp,
          Zx = dp.nhqj(this.__wbg_ptr, px, gx);
        if (Zx[1]) throw ap(Zx[0])
      }
      ya(xx, px, gx, Zx, Px, Ux) {
        const bx = dp.vT9u(this.__wbg_ptr, xx, px, gx, Zx, Px, Ux);
        if (bx[1]) throw ap(bx[0])
      }
      Da(xx, px, gx, Zx) {
        const Px = fp(xx, dp.hKbz),
          Ux = Yp,
          bx = kp(px, dp.hKbz),
          Fx = Yp,
          fx = kp(gx, dp.hKbz),
          zx = Yp,
          kx = kp(Zx, dp.hKbz),
          sx = Yp,
          ax = dp.WDgR(this.__wbg_ptr, Px, Ux, bx, Fx, fx, zx, kx, sx);
        if (ax[1]) throw ap(ax[0])
      }
      Uw(xx, px) {
        Gx(px, Zx);
        const gx = dp.jQlM(this.__wbg_ptr, xx, px.__wbg_ptr);
        if (gx[1]) throw ap(gx[0])
      }
      Ma(xx, px, gx) {
        const Zx = dp.rUkt(this.__wbg_ptr, xx, px, gx);
        if (Zx[1]) throw ap(Zx[0])
      }
      Fw(xx, px, gx, Zx, Px, Ux, bx, fx, zx, kx) {
        Gx(xx, Fx);
        return dp.kodS(this.__wbg_ptr, xx.__wbg_ptr, px, gx, Zx, Px, Ux, bx, fx, zx, kx)
      }
    }
    Symbol.dispose && (bx.prototype[Symbol.dispose] = bx.prototype.free);
    class Fx {
      static __wrap(xx) {
        const px = Object.create(Fx.prototype);
        return px.__wbg_ptr = xx, Kx.register(px, px.__wbg_ptr, px), px
      }
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Kx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        dp.BypT(xx, 0)
      }
      zw(xx) {
        const px = dp.hFyJ(this.__wbg_ptr, xx);
        if (px[2]) throw ap(px[1]);
        return px[0] >>> 0
      }
      kw(xx, px, gx) {
        return dp.Xuqr(this.__wbg_ptr, xx, px, gx)
      }
      sw(xx, px, gx) {
        return dp.iifV(this.__wbg_ptr, xx, px, gx) >>> 0
      }
      aw(xx, px, gx, Zx) {
        return 0 !== dp.ai4E(this.__wbg_ptr, xx, px, gx, Zx)
      }
      ww() {
        dp.ULb2(this.__wbg_ptr)
      }
      Nw(xx) {
        const px = dp.MXlO(this.__wbg_ptr, xx);
        if (px[3]) throw ap(px[2]);
        var gx = ix(px[0], px[1]).slice();
        return dp.wCuy(px[0], 1 * px[1], 1), gx
      }
      evict(xx, px) {
        return dp.eESv(this.__wbg_ptr, xx, px) >>> 0
      }
      lw() {
        dp.QBaW(this.__wbg_ptr)
      }
      Iw(xx, px, gx) {
        dp.uhdJ(this.__wbg_ptr, xx, px, gx)
      }
      dw(xx) {
        const px = dp.GzNP(this.__wbg_ptr, xx);
        if (px[1]) throw ap(px[0])
      }
      Yw() {
        return dp.oOi7(this.__wbg_ptr) >>> 0
      }
      qw() {
        return dp.pTQZ(this.__wbg_ptr) >>> 0
      }
      hw(xx, px, gx) {
        dp.Td2n(this.__wbg_ptr, xx, px, gx)
      }
      nw(xx, px, gx) {
        dp.fcCG(this.__wbg_ptr, xx, px, gx)
      }
      ow() {
        return dp.cI6g(this.__wbg_ptr) >>> 0
      }
      Lw() {
        return dp.ABAq(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const xx = dp.wsxw();
        return this.__wbg_ptr = xx, Kx.register(this, this.__wbg_ptr, this), this
      }
      static Tw() {
        const xx = dp.LAL5();
        return Fx.__wrap(xx)
      }
      Cw() {
        return dp.xW2P(this.__wbg_ptr) >>> 0
      }
      Hw() {
        return dp.JSlQ(this.__wbg_ptr) >>> 0
      }
      Bw(xx, px, gx, Zx) {
        const Px = dp.yucw(this.__wbg_ptr, xx, px, gx, Zx);
        if (Px[1]) throw ap(Px[0])
      }
      ew() {
        return dp.zCw8(this.__wbg_ptr) >>> 0
      }
      Xw() {
        return dp.taUq(this.__wbg_ptr) >>> 0
      }
      yw(xx, px, gx, Zx) {
        dp.u1EF(this.__wbg_ptr, xx, px, gx, Zx)
      }
      Dw(xx) {
        dp.E2fZ(this.__wbg_ptr, xx)
      }
      Qw(xx) {
        const px = zp(xx, dp.hKbz),
          gx = Yp;
        dp.c7OW(this.__wbg_ptr, px, gx)
      }
      Ww(xx, px, gx, Zx, Px) {
        const Ux = zp(px, dp.hKbz),
          bx = Yp,
          Fx = fp(gx, dp.hKbz),
          fx = Yp,
          zx = kp(Zx, dp.hKbz),
          kx = Yp,
          sx = dp.V2Kk(this.__wbg_ptr, xx, Ux, bx, Fx, fx, zx, kx, Px);
        if (sx[1]) throw ap(sx[0])
      }
      Kw(xx, px, gx, Zx) {
        const Px = zp(xx, dp.hKbz),
          Ux = Yp,
          bx = fp(px, dp.hKbz),
          Fx = Yp,
          fx = kp(gx, dp.hKbz),
          zx = Yp,
          kx = zp(Zx, dp.hKbz),
          sx = Yp,
          ax = dp.LpUm(this.__wbg_ptr, Px, Ux, bx, Fx, fx, zx, kx, sx);
        if (ax[1]) throw ap(ax[0])
      }
      Mw(xx) {
        const px = zp(xx, dp.hKbz),
          gx = Yp,
          Zx = dp.jZn2(this.__wbg_ptr, px, gx);
        if (Zx[1]) throw ap(Zx[0])
      }
      Gw() {
        return dp.khao(this.__wbg_ptr) >>> 0
      }
      Sw(xx) {
        const px = dp.CGjv(this.__wbg_ptr, xx);
        if (px[2]) throw ap(px[1]);
        return px[0] >>> 0
      }
      steer() {
        return dp.M5VT(this.__wbg_ptr) >>> 0
      }
      uw() {
        const xx = dp.vSBk(this.__wbg_ptr);
        var px = Sx(xx[0], xx[1]).slice();
        return dp.wCuy(xx[0], 8 * xx[1], 8), px
      }
      iw() {
        return dp.ENdX(this.__wbg_ptr) >>> 0
      }
      ra() {
        const xx = dp.oBYA(this.__wbg_ptr);
        var px, gx, Zx = (px = xx[0], gx = xx[1], px >>>= 0, (null !== Ex && 0 !== Ex.byteLength || (Ex = new Int32Array(dp.memory.buffer)), Ex).subarray(px / 4, px / 4 + gx)).slice();
        return dp.wCuy(xx[0], 4 * xx[1], 4), Zx
      }
    }
    Symbol.dispose && (Fx.prototype[Symbol.dispose] = Fx.prototype.free);
    class fx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Wx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        dp.utY2(xx, 0)
      }
      vs(xx) {
        const px = fp(xx, dp.hKbz),
          gx = Yp,
          Zx = dp.OsV6(this.__wbg_ptr, px, gx);
        if (Zx[1]) throw ap(Zx[0])
      }
      rw() {
        return dp.NfVJ(this.__wbg_ptr) >>> 0
      }
      mw() {
        return dp.EjL2(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const xx = dp.B8tm();
        return this.__wbg_ptr = xx, Wx.register(this, this.__wbg_ptr, this), this
      }
      run(xx, px) {
        Gx(xx, Fx);
        const gx = dp.LQx8(this.__wbg_ptr, xx.__wbg_ptr, px);
        if (gx[2]) throw ap(gx[1]);
        return gx[0] >>> 0
      }
      Ew(xx) {
        const px = fp(xx, dp.hKbz),
          gx = Yp;
        dp.vlWw(this.__wbg_ptr, px, gx)
      }
      jw(xx) {
        const px = fp(xx, dp.hKbz),
          gx = Yp;
        dp.b2U2(this.__wbg_ptr, px, gx)
      }
    }
    Symbol.dispose && (fx.prototype[Symbol.dispose] = fx.prototype.free);
    class zx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, tx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        dp.LJdT(xx, 0)
      }
      Aw(xx, px) {
        const gx = zp(xx, dp.hKbz),
          Zx = Yp;
        return dp.ezpp(this.__wbg_ptr, gx, Zx, px) >>> 0
      }
      xN(xx, px, gx) {
        Gx(xx, Fx);
        const Zx = zp(gx, dp.hKbz),
          Px = Yp,
          Ux = dp.GyD0(this.__wbg_ptr, xx.__wbg_ptr, px, Zx, Px);
        if (Ux[2]) throw ap(Ux[1]);
        return Ux[0] >>> 0
      }
      Rw(xx) {
        return dp.Iy90(this.__wbg_ptr, xx) >>> 0
      }
      constructor() {
        const xx = dp.tZxI();
        return this.__wbg_ptr = xx, tx.register(this, this.__wbg_ptr, this), this
      }
      scan(xx, px) {
        Gx(xx, Fx);
        const gx = dp.zDuS(this.__wbg_ptr, xx.__wbg_ptr, px);
        if (gx[2]) throw ap(gx[1]);
        return gx[0] >>> 0
      }
      ZN(xx) {
        const px = zp(xx, dp.hKbz),
          gx = Yp;
        dp.KbCe(this.__wbg_ptr, px, gx)
      }
      gN() {
        return dp.s1iI(this.__wbg_ptr) >>> 0
      }
      pN() {
        return dp.JOkg(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (zx.prototype[Symbol.dispose] = zx.prototype.free);
    class kx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ox.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        dp.BHg5(xx, 0)
      }
      UN(xx) {
        const px = dp.uhfc(this.__wbg_ptr, xx);
        if (px[2]) throw ap(px[1]);
        return px[0] >>> 0
      }
      compute(xx, px, gx, Zx) {
        var Px = bp(Zx) ? 0 : sp(Zx, dp.hKbz, dp.Bew3),
          Ux = Yp;
        const bx = dp.pOVW(this.__wbg_ptr, xx, bp(px) ? Number.MAX_SAFE_INTEGER : px | 0, gx, Px, Ux);
        if (bx[2]) throw ap(bx[1]);
        return bx[0] >>> 0
      }
      FN(xx) {
        const px = sp(xx, dp.hKbz, dp.Bew3),
          gx = Yp;
        dp.kyvZ(this.__wbg_ptr, px, gx)
      }
      fN() {
        return dp.bTQu(this.__wbg_ptr)
      }
      zN(xx) {
        return dp.Rovy(this.__wbg_ptr, xx) >>> 0
      }
      kN() {
        return dp.AYut(this.__wbg_ptr) >>> 0
      }
      sN() {
        return dp.qxfp(this.__wbg_ptr) >>> 0
      }
      aN(xx, px) {
        const gx = dp.Yqd9(this.__wbg_ptr, xx, px);
        if (gx[1]) throw ap(gx[0])
      }
      wN() {
        return dp.FOkC(this.__wbg_ptr) >>> 0
      }
      NN() {
        return dp.K4xh(this.__wbg_ptr) >>> 0
      }
      lN() {
        return dp.nkY3(this.__wbg_ptr) >>> 0
      }
      bN(xx, px, gx) {
        const Zx = fp(xx, dp.hKbz),
          Px = Yp,
          Ux = fp(px, dp.hKbz),
          bx = Yp,
          Fx = dp.tUl8(this.__wbg_ptr, Zx, Px, Ux, bx, gx);
        if (Fx[1]) throw ap(Fx[0])
      }
      cN() {
        return dp.x28r(this.__wbg_ptr) >>> 0
      }
      mesh(xx, px, gx, Zx, Px) {
        const Ux = dp.qxUA(this.__wbg_ptr, xx, px, gx, Zx, Px);
        if (Ux[2]) throw ap(Ux[1]);
        return Ux[0] >>> 0
      }
      constructor(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx) {
        const qx = Fp(xx, dp.hKbz),
          hx = Yp,
          nx = kp(px, dp.hKbz),
          ox = Yp,
          Lx = fp(gx, dp.hKbz),
          Tx = Yp,
          Cx = zp(Zx, dp.hKbz),
          Hx = Yp,
          Bx = zp(Px, dp.hKbz),
          ex = Yp,
          Xx = fp(Ux, dp.hKbz),
          yx = Yp,
          Dx = fp(bx, dp.hKbz),
          Jx = Yp,
          Qx = kp(Fx, dp.hKbz),
          Kx = Yp,
          Wx = kp(fx, dp.hKbz),
          tx = Yp,
          Vx = zp(zx, dp.hKbz),
          Mx = Yp;
        var Gx = bp(kx) ? 0 : Fp(kx, dp.hKbz),
          Sx = Yp;
        const ux = fp(sx, dp.hKbz),
          ix = Yp,
          rx = zp(ax, dp.hKbz),
          mx = Yp;
        var Ex = bp(wx) ? 0 : zp(wx, dp.hKbz),
          jx = Yp,
          Rx = bp(Nx) ? 0 : zp(Nx, dp.hKbz),
          Ax = Yp;
        const xp = kp(lx, dp.hKbz),
          pp = Yp,
          gp = dp.SO70(qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx, Qx, Kx, Wx, tx, Vx, Mx, Gx, Sx, ux, ix, rx, mx, Ex, jx, Rx, Ax, xp, pp, Ix, cx, vx, dx, Yx);
        if (gp[2]) throw ap(gp[1]);
        return this.__wbg_ptr = gp[0], Ox.register(this, this.__wbg_ptr, this), this
      }
      IN(xx, px) {
        const gx = fp(xx, dp.hKbz),
          Zx = Yp,
          Px = dp.CsCq(this.__wbg_ptr, gx, Zx, px);
        if (Px[3]) throw ap(Px[2]);
        var Ux = ix(Px[0], Px[1]).slice();
        return dp.wCuy(Px[0], 1 * Px[1], 1), Ux
      }
      vN(xx) {
        dp.h5wS(this.__wbg_ptr, bp(xx) ? 16777215 : xx)
      }
      dN(xx) {
        return dp.yjhI(this.__wbg_ptr, xx) >>> 0
      }
      qN() {
        return dp.gRCC(this.__wbg_ptr) >>> 0
      }
      YN() {
        const xx = dp.QG6N(this.__wbg_ptr);
        if (xx[2]) throw ap(xx[1]);
        return 0 !== xx[0]
      }
      hN() {
        return dp.sf9m(this.__wbg_ptr) >>> 0
      }
      nN() {
        return dp.iGl7(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (kx.prototype[Symbol.dispose] = kx.prototype.free);
    class sx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Vx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        dp.M8vT(xx, 0)
      }
      compute(xx, px, gx, Zx) {
        var Px = bp(Zx) ? 0 : sp(Zx, dp.hKbz, dp.Bew3),
          Ux = Yp;
        const bx = dp.Rq1c(this.__wbg_ptr, xx, bp(px) ? Number.MAX_SAFE_INTEGER : px | 0, gx, Px, Ux);
        if (bx[2]) throw ap(bx[1]);
        return bx[0] >>> 0
      }
      FN(xx) {
        const px = sp(xx, dp.hKbz, dp.Bew3),
          gx = Yp;
        dp.ze5K(this.__wbg_ptr, px, gx)
      }
      NN() {
        return dp.FQDs(this.__wbg_ptr) >>> 0
      }
      lN() {
        return dp.opHc(this.__wbg_ptr) >>> 0
      }
      oN(xx) {
        const px = dp.uYrD(this.__wbg_ptr, xx);
        if (px[2]) throw ap(px[1]);
        return px[0] >>> 0
      }
      constructor(xx, px, gx, Zx, Px, Ux) {
        const bx = Fp(xx, dp.hKbz),
          Fx = Yp,
          fx = kp(px, dp.hKbz),
          zx = Yp,
          kx = fp(gx, dp.hKbz),
          sx = Yp,
          ax = zp(Zx, dp.hKbz),
          wx = Yp,
          Nx = dp.oHSn(bx, Fx, fx, zx, kx, sx, ax, wx, Px, Ux);
        if (Nx[2]) throw ap(Nx[1]);
        return this.__wbg_ptr = Nx[0], Vx.register(this, this.__wbg_ptr, this), this
      }
      qN() {
        return dp.ePyg(this.__wbg_ptr) >>> 0
      }
      YN() {
        const xx = dp.MqKD(this.__wbg_ptr);
        if (xx[2]) throw ap(xx[1]);
        return 0 !== xx[0]
      }
      hN() {
        return dp.UsgR(this.__wbg_ptr) >>> 0
      }
    }

    function ax() {
      const xx = dp.oBUV();
      var px = ux(xx[0], xx[1]).slice();
      return dp.wCuy(xx[0], 4 * xx[1], 4), px
    }

    function wx(xx, px) {
      let gx, Zx;
      try {
        const Px = Fp(xx, dp.hKbz),
          Ux = Yp,
          bx = sp(px, dp.hKbz, dp.Bew3),
          Fx = Yp,
          fx = dp.KgSf(Px, Ux, bx, Fx);
        return gx = fx[0], Zx = fx[1], jx(fx[0], fx[1])
      } finally {
        dp.wCuy(gx, Zx, 1)
      }
    }

    function Nx() {
      const xx = dp.cyZa();
      var px = ux(xx[0], xx[1]).slice();
      return dp.wCuy(xx[0], 4 * xx[1], 4), px
    }

    function lx(xx) {
      return 0 !== dp.jzTe(xx)
    }

    function Ix(xx, px) {
      const gx = sp(xx, dp.hKbz, dp.Bew3),
        Zx = Yp,
        Px = dp.mrZq(gx, Zx, px);
      if (Px[1]) throw ap(Px[0])
    }

    function cx() {
      dp.W0IP()
    }

    function vx() {
      return dp.LXpa() >>> 0
    }

    function dx(xx) {
      return 0 !== dp.Lh8o(xx)
    }

    function Yx(xx) {
      return 0 !== dp.tSwh(xx)
    }

    function qx(xx) {
      dp.roFj(xx)
    }

    function hx() {
      return dp.KL3f() >>> 0
    }

    function nx() {
      return dp.SXRE() >>> 0
    }

    function ox() {
      return 0 !== dp.sKfo()
    }

    function Lx() {
      const xx = dp.L99f();
      var px = ux(xx[0], xx[1]).slice();
      return dp.wCuy(xx[0], 4 * xx[1], 4), px
    }

    function Tx() {
      const xx = dp.xz79();
      var px = ux(xx[0], xx[1]).slice();
      return dp.wCuy(xx[0], 4 * xx[1], 4), px
    }

    function Cx() {
      const xx = dp.MrbJ();
      var px = ux(xx[0], xx[1]).slice();
      return dp.wCuy(xx[0], 4 * xx[1], 4), px
    }

    function Hx() {
      return dp.f17L() >>> 0
    }

    function Bx() {
      dp.fw9U()
    }

    function ex() {
      let xx, px;
      try {
        const gx = dp.YUqb();
        return xx = gx[0], px = gx[1], jx(gx[0], gx[1])
      } finally {
        dp.wCuy(xx, px, 1)
      }
    }

    function Xx(xx) {
      dp.V1xf(Mx(xx))
    }

    function yx() {
      return {
        __proto__: null,
        fJuE: {
          __proto__: null,
          auU9: function(xx, px) {
            return Mx(Error(jx(xx, px)))
          },
          NfGe: function(xx, px) {
            throw new Error(jx(xx, px))
          },
          gD7M: function(xx) {
            Zp(xx).call()
          },
          AEHV: function(xx, px) {
            console.error(jx(xx, px))
          },
          Jjri: function() {
            return performance.now()
          },
          uWwE: function(xx) {
            ap(xx)
          }
        }
      }
    }
    Symbol.dispose && (sx.prototype[Symbol.dispose] = sx.prototype.free);
    const Dx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => dp.ViFz(xx, 1))),
      Jx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => dp.bn7R(xx, 1))),
      Qx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => dp.LmVi(xx, 1))),
      Kx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => dp.BypT(xx, 1))),
      Wx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => dp.utY2(xx, 1))),
      tx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => dp.LJdT(xx, 1))),
      Ox = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => dp.BHg5(xx, 1))),
      Vx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => dp.M8vT(xx, 1)));

    function Mx(xx) {
      Up === Pp.length && Pp.push(Pp.length + 1);
      const px = Up;
      return Up = Pp[px], Pp[px] = xx, px
    }

    function Gx(xx, px) {
      if (!(xx instanceof px)) throw new Error(`expected instance of ${px.name}`)
    }

    function Sx(xx, px) {
      return xx >>>= 0, mx().subarray(xx / 8, xx / 8 + px)
    }

    function ux(xx, px) {
      return xx >>>= 0, xp().subarray(xx / 4, xx / 4 + px)
    }

    function ix(xx, px) {
      return xx >>>= 0, gp().subarray(xx / 1, xx / 1 + px)
    }
    let rx = null;

    function mx() {
      return null !== rx && 0 !== rx.byteLength || (rx = new Float64Array(dp.memory.buffer)), rx
    }
    let Ex = null;

    function jx(xx, px) {
      return function(xx, px) {
        lp += px, lp >= Np && (wp = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wp.decode(), lp = px);
        return wp.decode(gp().subarray(xx, xx + px))
      }(xx >>> 0, px)
    }
    let Rx = null;
    let Ax = null;

    function xp() {
      return null !== Ax && 0 !== Ax.byteLength || (Ax = new Uint32Array(dp.memory.buffer)), Ax
    }
    let pp = null;

    function gp() {
      return null !== pp && 0 !== pp.byteLength || (pp = new Uint8Array(dp.memory.buffer)), pp
    }

    function Zp(xx) {
      return Pp[xx]
    }
    let Pp = new Array(1024).fill(void 0);
    Pp.push(void 0, null, !0, !1);
    let Up = Pp.length;

    function bp(xx) {
      return void 0 === xx || null === xx
    }

    function Fp(xx, px) {
      const gx = px(2 * xx.length, 2) >>> 0;
      return (null !== Rx && 0 !== Rx.byteLength || (Rx = new Uint16Array(dp.memory.buffer)), Rx).set(xx, gx / 2), Yp = xx.length, gx
    }

    function fp(xx, px) {
      const gx = px(4 * xx.length, 4) >>> 0;
      return xp().set(xx, gx / 4), Yp = xx.length, gx
    }

    function zp(xx, px) {
      const gx = px(1 * xx.length, 1) >>> 0;
      return gp().set(xx, gx / 1), Yp = xx.length, gx
    }

    function kp(xx, px) {
      const gx = px(8 * xx.length, 8) >>> 0;
      return mx().set(xx, gx / 8), Yp = xx.length, gx
    }

    function sp(xx, px, gx) {
      if (void 0 === gx) {
        const gx = Ip.encode(xx),
          Zx = px(gx.length, 1) >>> 0;
        return gp().subarray(Zx, Zx + gx.length).set(gx), Yp = gx.length, Zx
      }
      let Zx = xx.length,
        Px = px(Zx, 1) >>> 0;
      const Ux = gp();
      let bx = 0;
      for (; bx < Zx; bx++) {
        const px = xx.charCodeAt(bx);
        if (px > 127) break;
        Ux[Px + bx] = px
      }
      if (bx !== Zx) {
        0 !== bx && (xx = xx.slice(bx)), Px = gx(Px, Zx, Zx = bx + 3 * xx.length, 1) >>> 0;
        const px = gp().subarray(Px + bx, Px + Zx);
        bx += Ip.encodeInto(xx, px).written, Px = gx(Px, Zx, bx, 1) >>> 0
      }
      return Yp = bx, Px
    }

    function ap(xx) {
      const px = Zp(xx);
      return function(xx) {
        xx < 1028 || (Pp[xx] = Up, Up = xx)
      }(xx), px
    }
    let wp = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    wp.decode();
    const Np = 2146435072;
    let lp = 0;
    const Ip = new TextEncoder;
    "encodeInto" in Ip || (Ip.encodeInto = function(xx, px) {
      const gx = Ip.encode(xx);
      return px.set(gx), {
        read: xx.length,
        written: gx.length
      }
    });
    let cp, vp, dp, Yp = 0;

    function qp(xx, px) {
      return vp = xx, dp = xx.exports, cp = px, rx = null, Ex = null, Rx = null, Ax = null, pp = null, dp.qxEr(), dp
    }

    function hp(xx) {
      if (void 0 !== dp) return dp;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const px = yx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return qp(new WebAssembly.Instance(xx, px), xx)
    }
    async function np(xx) {
      if (void 0 !== dp) return dp;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const px = yx();
      ("string" === typeof xx || "function" === typeof Request && xx instanceof Request || "function" === typeof URL && xx instanceof URL) && (xx = fetch(xx));
      const {
        instance: gx,
        module: Zx
      } = await async function(xx, px) {
        if ("function" === typeof Response && xx instanceof Response) {
          if (!xx.ok) throw new Error(`failed to fetch Wasm: ${xx.status} ${xx.statusText} fetching '${xx.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(xx, px)
          } catch (gx) {
            if (! function(xx) {
                switch (xx) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(xx.type) || "application/wasm" === xx.headers.get("Content-Type")) throw gx;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", gx)
          }
          const Zx = await xx.arrayBuffer();
          return await WebAssembly.instantiate(Zx, px)
        } {
          const gx = await WebAssembly.instantiate(xx, px);
          return gx instanceof WebAssembly.Instance ? {
            instance: gx,
            module: xx
          } : gx
        }
      }(await xx, px);
      return qp(gx, Zx)
    }
  },
  39212: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      h: () => Fx,
      l: () => fx
    });
    var Zx = gx(39219),
      Px = gx(3027),
      Ux = gx(39226);
    const bx = {
      name: Px.b,
      url: () => new gx.U(gx(39239)),
      init: Zx.default,
      bindings: Zx
    };

    function Fx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx,
        px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bx,
        gx = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Ux.p)(xx, px, gx)
    }

    function fx(xx) {
      return (0, Px.I)((() => xx), Zx, bx)
    }
  },
  39199: (xx, px, gx) => {
    function Zx(xx, px) {
      return new Error(`${xx}: ${px instanceof Error?`${px.name}: ${px.message}`:String(px)}`, {
        cause: px
      })
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  39193: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => fx
    });
    var Zx = gx(3032),
      Px = gx(8700),
      Ux = gx(39199);

    function bx() {
      return new URL(new gx.U(gx(39208)).href, globalThis.location?.href).href
    }
    let Fx = null;

    function fx() {
      return Fx ??= (async () => (0, Zx.L)(new URL(bx()), (0, Px.b)("bloxd_wasm_textures", "optional")))().catch((xx => {
        throw (0, Ux.c)((0, Zx.Q)(xx), xx)
      })), Fx
    }
  },
  39174: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      d: () => Ux,
      h: () => fx,
      i: () => bx,
      k: () => Px
    });
    const Zx = /^alloc_failed (\d+) bytes$/;

    function Px(xx, px) {
      return Ux(xx, px) ? `trap=alloc_failed ${px} bytes` : `trap=${xx}`
    }

    function Ux(xx, px) {
      return "unreachable" === xx && px > 0
    }

    function bx(xx, px, gx) {
      const Zx = function(xx) {
        return xx instanceof WebAssembly.RuntimeError ? /unreachable/i.test(xx.message) ? "unreachable" : /out of bounds/i.test(xx.message) ? "out_of_bounds" : "runtime_error" : (xx instanceof RangeError || xx instanceof Error && "InternalError" === xx.name) && /call stack|recursion/i.test(xx.message) ? "stack_overflow" : "js_error"
      }(xx);
      if ("unreachable" !== Zx) return {
        kind: Zx,
        panic: null,
        refusedBytes: 0
      };
      const Px = px(),
        Ux = gx();
      return {
        kind: Zx,
        panic: Ux > 0 ? null : Px,
        refusedBytes: Ux
      }
    }
    const Fx = 300;

    function fx(xx) {
      return xx.replace(/\s*\n\s*/g, " / ").slice(0, Fx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);