export const id = 222;
export const ids = [221, 222];
export const modules = {
  35785: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CAPPED_COUNTS_VISIT_CAP: () => hx,
      reportCappedWasmFailure: () => tx,
      reportUncappedWasmFailure: () => Jx,
      reportWasmCrash: () => Kx,
      reportWasmFailure: () => cx
    });
    var rx = Ox(2119);

    function Kx(xx) {
      (0, rx.reportClientError)("wasm_load", xx.message, xx.code)
    }
    const hx = rx.MAX_ERRORS_PER_VISIT - 4;

    function cx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, rx.MAX_ERRORS_PER_VISIT, {
        context: Kx
      })
    }

    function Jx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, 1 / 0, {
        context: Kx
      })
    }

    function tx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, hx, {
        context: Kx
      })
    }
  },
  38222: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Wx,
      e: () => ux,
      i: () => dx,
      k: () => Yx
    });
    var rx = Ox(38240),
      Kx = Ox(2671),
      hx = Ox(38266),
      cx = Ox(2677),
      Jx = Ox(35785),
      tx = Ox(2146),
      Sx = Ox(4277),
      Dx = Ox(4741),
      ox = Ox(4737),
      ix = Ox(38225),
      Xx = Ox(2119),
      Ix = Ox(38234),
      jx = Ox(38236),
      Nx = Ox(2667);
    let Ax = !1;
    const fx = 40;
    var Tx = Ox(369),
      ax = Ox(5125);
    const Px = "bloxdWasmFailureReported";

    function zx() {
      return "undefined" === typeof WebAssembly
    }

    function Wx() {
      return (0, rx.e)()
    }

    function Yx() {
      if (zx()) return "this browser has no WebAssembly";
      const xx = (0, Kx.p)();
      return "compile" === xx || "instantiate" === xx ? `the core wasm didn't load here (${(0,Kx.g)()})` : null
    }
    async function Fx(xx) {
      return await (0, Tx.o)(), await (0, hx.d)(hx.b, void 0, xx)
    }

    function ux() {
      zx() || (0, ax.g)((() => {
        Fx()
      }))
    }

    function dx() {
      if (zx()) return async () => ((0, Sx.h)("unsupported", 0), Gx("unsupported", "This browser has no WebAssembly"), !1);
      const xx = {
        reloadFailedDownload: !0
      };
      return Fx(xx), async () => {
        var Hx;
        const Ox = performance.now();
        await Fx(xx);
        const rx = (performance.now() - Ox) / 1e3;
        if ((0, Kx.T)()) return (0, Sx.h)("ready", rx), Ax || (Ax = !0, (0, Kx.X)((() => {
          if ("call" !== (0, Kx.p)()) return;
          const xx = (0, Kx.l)(),
            Hx = (0, ix.l)(xx, Kx.E, Kx.fb),
            Ox = (0, Kx.t)().buffer.byteLength,
            rx = (0, ix.e)(Hx.kind, Hx.refusedBytes),
            hx = rx ? "alloc_failed" : Hx.kind,
            cx = (0, Ix.h)(Ox),
            Jx = rx ? `_r${Math.floor(Math.log2(Hx.refusedBytes))}` : "",
            tx = (0, Nx.d)();
          null === tx && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const Sx = new Error((0, jx.b)(xx, Ox, Hx));
          if (xx instanceof Error && void 0 !== xx.stack) {
            const Hx = xx.stack.split("\n"),
              Ox = Hx.length > fx ? [...Hx.slice(0, fx / 2), ...Hx.slice(-fx / 2)] : Hx;
            Sx.stack = Ox.join("\n")
          }(0, Xx.reportClientError)("wasm_load", Sx, `wasm_call_${hx}_${null!==tx&&void 0!==tx?tx:"unnamed"}_m${cx}${Jx}`)
        }))), (0, cx.F)(hx.b.url()) && (0, tx.b)((() => {
          (0, Jx.reportCappedWasmFailure)("wasm_load", Dx.c.message, Dx.c.code)
        })), !0;
        const Tx = ox.d[null !== (Hx = (0, Kx.p)()) && void 0 !== Hx ? Hx : "call"];
        return (0, Sx.h)(Tx, rx), Gx(Tx, (0, Kx.g)()), !1
      }
    }

    function Gx(xx, Hx) {
      (0, ox.j)(Px, `Bloxd wasm ${xx}, so the game can't start: ${Hx}`, Hx, xx)
    }
  },
  38236: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      e: () => Sx,
      g: () => cx,
      h: () => ox
    });
    var rx = Ox(38225),
      Kx = Ox(8);
    const hx = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function cx(xx) {
      if (xx instanceof WebAssembly.RuntimeError) return !0;
      const Hx = xx instanceof Error ? xx.stack : void 0;
      return "string" === typeof Hx && hx.test(Hx)
    }

    function Jx(xx, Hx, Ox) {
      var Kx;
      const cx = xx instanceof Error ? xx.name : "thrown",
        Jx = (xx instanceof Error && null !== (Kx = xx.stack) && void 0 !== Kx ? Kx : "").split("\n").filter((xx => hx.test(xx))).slice(0, 8).map((xx => xx.trim())),
        tx = null === Hx ? "wasm memory unknown" : `wasm memory ${Math.round(Hx/2**20)} MB`,
        Sx = null === Ox.panic ? "" : `, panic: ${(0,rx.i)(Ox.panic)}`,
        Dx = `${cx}: ${xx instanceof Error?xx.message:String(xx)}`;
      return `${(0,rx.n)(Ox.kind,Ox.refusedBytes)} ${Dx} (${tx})${Sx}${Jx.length>0?` | ${Jx.join(" < ")}`:""}`
    }
    const tx = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Sx(xx) {
      var Hx;
      let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(xx instanceof Error) || !tx.test(xx.message)) return {};
      if (!("detached" in Ox)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Kx.X)(null === (Hx = (0, Kx.Q)(Ox, "detached")) || void 0 === Hx ? void 0 : Hx.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Dx = 500;

    function ox(xx) {
      let Hx = "[object Object]";
      try {
        Hx = String(xx)
      } catch {}
      if ("[object Object]" !== Hx) return Hx;
      try {
        var Ox, rx;
        return null !== (Ox = null === (rx = JSON.stringify(xx)) || void 0 === rx ? void 0 : rx.slice(0, Dx)) && void 0 !== Ox ? Ox : Hx
      } catch {
        return Hx
      }
    }
  },
  38272: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_bg.58a912fdc54c5eedbba2.wasm"
  },
  38257: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_textures_bg.257fb71af715ceb98a55.wasm"
  },
  38268: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      tx: () => rx,
      EnvelopeKind: () => Kx,
      sx: () => hx,
      PhysicsEngine: () => cx,
      MH: () => Jx,
      LH: () => tx,
      NO: () => Sx,
      TO: () => Dx,
      Or: () => ox,
      oh: () => ix,
      cc: () => Xx,
      ac: () => Ix,
      ec: () => jx,
      qt: () => Nx,
      default: () => WH,
      initSync: () => zH,
      IS: () => Ax,
      AS: () => fx,
      PS: () => Tx,
      ES: () => ax,
      US: () => Px,
      HD: () => zx,
      FD: () => Wx,
      Do: () => Yx,
      Lo: () => Fx,
      Ji: () => ux,
      Si: () => dx,
      Di: () => Gx,
      oi: () => bx,
      ii: () => Mx,
      Xi: () => Qx
    });
    class rx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, sx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        TH.GWl0(xx, 0)
      }
      Ii() {
        const xx = TH.jAPc(this.__wbg_ptr);
        if (xx[2]) throw iH(xx[1]);
        return xx[0] >>> 0
      }
      ji() {
        return TH.LKlD(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const xx = TH.yZL3();
        return this.__wbg_ptr = xx, sx.register(this, this.__wbg_ptr, this), this
      }
      Ni() {
        return TH.Suzb(this.__wbg_ptr) >>> 0
      }
      Ai(xx) {
        const Hx = TH.sBSw(this.__wbg_ptr, xx);
        if (Hx[2]) throw iH(Hx[1]);
        return Hx[0] >>> 0
      }
      Ti(xx) {
        const Hx = TH.hNDI(this.__wbg_ptr, xx);
        if (Hx[2]) throw iH(Hx[1]);
        return Hx[0] >>> 0
      }
    }
    Symbol.dispose && (rx.prototype[Symbol.dispose] = rx.prototype.free);
    const Kx = Object.freeze({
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
    class hx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        TH.T4Rt(xx, 0)
      }
      zi(xx, Hx) {
        const Ox = TH.H0dQ(this.__wbg_ptr, xx, Hx);
        if (Ox[2]) throw iH(Ox[1]);
        return Ox[0] >>> 0
      }
      Wi(xx) {
        const Hx = TH.EYXP(this.__wbg_ptr, xx);
        if (Hx[2]) throw iH(Hx[1]);
        return Hx[0] >>> 0
      }
      Yi() {
        TH.dQks(this.__wbg_ptr)
      }
      static Fi() {
        return TH.x2Mo() >>> 0
      }
      ui() {
        return TH.Ny3l(this.__wbg_ptr) >>> 0
      }
      Gi() {
        const xx = TH.qYkP(this.__wbg_ptr);
        return 0 === xx[0] ? void 0 : xx[1]
      }
      bi() {
        return TH.PSIa(this.__wbg_ptr) >>> 0
      }
      Mi() {
        return TH.pULv(this.__wbg_ptr) >>> 0
      }
      static Pi() {
        return TH.NOa7() >>> 0
      }
      constructor() {
        const xx = TH.ucaW();
        return this.__wbg_ptr = xx, nx.register(this, this.__wbg_ptr, this), this
      }
      Qi() {
        return TH.jOE8(this.__wbg_ptr) >>> 0
      }
      mi() {
        return TH.jcsK(this.__wbg_ptr) >>> 0
      }
      si() {
        return TH.WTsf(this.__wbg_ptr) >>> 0
      }
      ai(xx) {
        return TH.cVSy(this.__wbg_ptr, xx) >>> 0
      }
      reserve(xx, Hx) {
        const Ox = TH.nRAr(this.__wbg_ptr, xx, Hx);
        if (Ox[1]) throw iH(Ox[0])
      }
      Ei(xx, Hx) {
        const Ox = tH(xx, TH.pUd1),
          rx = aH;
        TH.nfEU(this.__wbg_ptr, Ox, rx, Hx)
      }
      text() {
        let xx, Hx;
        try {
          const Ox = TH.vNZ1(this.__wbg_ptr);
          return xx = Ox[0], Hx = Ox[1], kx(Ox[0], Ox[1])
        } finally {
          TH.uDwg(xx, Hx, 1)
        }
      }
    }
    Symbol.dispose && (hx.prototype[Symbol.dispose] = hx.prototype.free);
    class cx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, lx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        TH.QUvt(xx, 0)
      }
      Ui(xx, Hx) {
        Lx(Hx, rx);
        const Ox = TH.aeJt(this.__wbg_ptr, xx, Hx.__wbg_ptr);
        if (Ox[2]) throw iH(Ox[1]);
        return Ox[0] >>> 0
      }
      qi() {
        const xx = TH.igvH(this.__wbg_ptr);
        if (xx[1]) throw iH(xx[0])
      }
      Zi(xx, Hx, Ox, rx, Kx, hx, cx, tx, Sx, Dx, ox) {
        Lx(xx, Jx);
        const ix = TH.NI99(this.__wbg_ptr, xx.__wbg_ptr, Hx, Ox, rx, Kx, hx, cx, tx, Sx, Dx, ox);
        if (ix[2]) throw iH(ix[1]);
        return ix[0]
      }
      gi() {
        const xx = TH.N2Fh(this.__wbg_ptr);
        var Hx = Vx(xx[0], xx[1]).slice();
        return TH.uDwg(xx[0], 8 * xx[1], 8), Hx
      }
      Ci() {
        return TH.GZNQ(this.__wbg_ptr) >>> 0
      }
      ki() {
        return TH.T9R7(this.__wbg_ptr) >>> 0
      }
      yi() {
        return TH.oQR5(this.__wbg_ptr) >>> 0
      }
      constructor(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        const tx = TH.YPhE(xx, Hx, Ox, rx, Kx, hx, cx, Jx);
        if (tx[2]) throw iH(tx[1]);
        return this.__wbg_ptr = tx[0], lx.register(this, this.__wbg_ptr, this), this
      }
      OX(xx) {
        Lx(xx, rx);
        const Hx = TH.UXN1(this.__wbg_ptr, xx.__wbg_ptr);
        if (Hx[2]) throw iH(Hx[1]);
        return Hx[0] >>> 0
      }
      rX(xx) {
        const Hx = TH.VnVl(this.__wbg_ptr, xx);
        if (Hx[1]) throw iH(Hx[0])
      }
      KX() {
        return TH.yTHf(this.__wbg_ptr) >>> 0
      }
      resume(xx, Hx) {
        Lx(xx, Jx), Lx(Hx, rx);
        const Ox = TH.fklj(this.__wbg_ptr, xx.__wbg_ptr, Hx.__wbg_ptr);
        if (Ox[2]) throw iH(Ox[1]);
        return Ox[0] >>> 0
      }
      SX(xx) {
        const Hx = TH.HgZa(this.__wbg_ptr, xx);
        if (Hx[1]) throw iH(Hx[0])
      }
      iX(xx, Hx) {
        Lx(Hx, rx);
        const Ox = TH.fcwr(this.__wbg_ptr, xx, Hx.__wbg_ptr);
        if (Ox[1]) throw iH(Ox[0])
      }
      jX(xx) {
        const Hx = DH(xx, TH.pUd1),
          Ox = aH,
          rx = TH.kEz0(this.__wbg_ptr, Hx, Ox);
        if (rx[1]) throw iH(rx[0])
      }
      Vi(xx, Hx, Ox, rx, Kx, hx) {
        const cx = TH.g9HJ(this.__wbg_ptr, xx, Hx, Ox, rx, Kx, hx);
        if (cx[1]) throw iH(cx[0])
      }
      Bi(xx, Hx, Ox, rx) {
        const Kx = tH(xx, TH.pUd1),
          hx = aH,
          cx = DH(Hx, TH.pUd1),
          Jx = aH,
          tx = DH(Ox, TH.pUd1),
          Sx = aH,
          Dx = DH(rx, TH.pUd1),
          ox = aH,
          ix = TH.bNGg(this.__wbg_ptr, Kx, hx, cx, Jx, tx, Sx, Dx, ox);
        if (ix[1]) throw iH(ix[0])
      }
      AX(xx, Hx) {
        Lx(Hx, rx);
        const Ox = TH.tSIf(this.__wbg_ptr, xx, Hx.__wbg_ptr);
        if (Ox[1]) throw iH(Ox[0])
      }
      HX(xx, Hx, Ox) {
        const rx = TH.I8Tk(this.__wbg_ptr, xx, Hx, Ox);
        if (rx[1]) throw iH(rx[0])
      }
      TX(xx, Hx, Ox, rx, Kx, hx, cx, tx, Sx, Dx) {
        Lx(xx, Jx);
        return TH.Qge0(this.__wbg_ptr, xx.__wbg_ptr, Hx, Ox, rx, Kx, hx, cx, tx, Sx, Dx)
      }
    }
    Symbol.dispose && (cx.prototype[Symbol.dispose] = cx.prototype.free);
    class Jx {
      static __wrap(xx) {
        const Hx = Object.create(Jx.prototype);
        return Hx.__wbg_ptr = xx, ex.register(Hx, Hx.__wbg_ptr, Hx), Hx
      }
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ex.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        TH.IvNU(xx, 0)
      }
      PX(xx) {
        const Hx = TH.u6Kq(this.__wbg_ptr, xx);
        if (Hx[2]) throw iH(Hx[1]);
        return Hx[0] >>> 0
      }
      zX(xx, Hx, Ox) {
        return TH.T7eI(this.__wbg_ptr, xx, Hx, Ox)
      }
      WX(xx, Hx, Ox) {
        return TH.mGdA(this.__wbg_ptr, xx, Hx, Ox) >>> 0
      }
      YX(xx, Hx, Ox, rx) {
        return 0 !== TH.LZCA(this.__wbg_ptr, xx, Hx, Ox, rx)
      }
      FX() {
        TH.ejSt(this.__wbg_ptr)
      }
      uX(xx) {
        const Hx = TH.IbgP(this.__wbg_ptr, xx);
        if (Hx[3]) throw iH(Hx[2]);
        var Ox = Bx(Hx[0], Hx[1]).slice();
        return TH.uDwg(Hx[0], 1 * Hx[1], 1), Ox
      }
      evict(xx, Hx) {
        return TH.ZYJS(this.__wbg_ptr, xx, Hx) >>> 0
      }
      dX() {
        TH.UaQZ(this.__wbg_ptr)
      }
      GX(xx, Hx, Ox) {
        TH.UJ2j(this.__wbg_ptr, xx, Hx, Ox)
      }
      bX(xx) {
        const Hx = TH.X67j(this.__wbg_ptr, xx);
        if (Hx[1]) throw iH(Hx[0])
      }
      MX() {
        return TH.ujfX(this.__wbg_ptr) >>> 0
      }
      QX() {
        return TH.dlfJ(this.__wbg_ptr) >>> 0
      }
      mX(xx, Hx, Ox) {
        TH.VQGJ(this.__wbg_ptr, xx, Hx, Ox)
      }
      sX(xx, Hx, Ox) {
        TH.uKqO(this.__wbg_ptr, xx, Hx, Ox)
      }
      lX() {
        return TH.dODl(this.__wbg_ptr) >>> 0
      }
      eX() {
        return TH.qcHI(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const xx = TH.IYJ9();
        return this.__wbg_ptr = xx, ex.register(this, this.__wbg_ptr, this), this
      }
      static pX() {
        const xx = TH.dAwP();
        return Jx.__wrap(xx)
      }
      EX() {
        return TH.sYQ8(this.__wbg_ptr) >>> 0
      }
      RX() {
        return TH.ssIi(this.__wbg_ptr) >>> 0
      }
      UX(xx, Hx, Ox, rx) {
        const Kx = TH.vLn3(this.__wbg_ptr, xx, Hx, Ox, rx);
        if (Kx[1]) throw iH(Kx[0])
      }
      qX() {
        return TH.mbN2(this.__wbg_ptr) >>> 0
      }
      LX() {
        return TH.wIDZ(this.__wbg_ptr) >>> 0
      }
      VX(xx, Hx, Ox, rx) {
        TH.Iwg5(this.__wbg_ptr, xx, Hx, Ox, rx)
      }
      wX(xx) {
        TH.b02i(this.__wbg_ptr, xx)
      }
      ZX(xx, Hx, Ox, rx, Kx) {
        const hx = SH(Hx, TH.pUd1),
          cx = aH,
          Jx = tH(Ox, TH.pUd1),
          tx = aH,
          Sx = DH(rx, TH.pUd1),
          Dx = aH,
          ox = TH.SS0L(this.__wbg_ptr, xx, hx, cx, Jx, tx, Sx, Dx, Kx);
        if (ox[1]) throw iH(ox[0])
      }
      BX(xx, Hx, Ox, rx) {
        const Kx = SH(xx, TH.pUd1),
          hx = aH,
          cx = tH(Hx, TH.pUd1),
          Jx = aH,
          tx = DH(Ox, TH.pUd1),
          Sx = aH,
          Dx = SH(rx, TH.pUd1),
          ox = aH,
          ix = TH.N1jw(this.__wbg_ptr, Kx, hx, cx, Jx, tx, Sx, Dx, ox);
        if (ix[1]) throw iH(ix[0])
      }
      vX(xx) {
        const Hx = SH(xx, TH.pUd1),
          Ox = aH,
          rx = TH.nfuB(this.__wbg_ptr, Hx, Ox);
        if (rx[1]) throw iH(rx[0])
      }
      xI() {
        return TH.cYVi(this.__wbg_ptr) >>> 0
      }
      HI(xx) {
        const Hx = TH.d90N(this.__wbg_ptr, xx);
        if (Hx[2]) throw iH(Hx[1]);
        return Hx[0] >>> 0
      }
      steer() {
        return TH.s3u6(this.__wbg_ptr) >>> 0
      }
      OI() {
        const xx = TH.ydjf(this.__wbg_ptr);
        var Hx = Vx(xx[0], xx[1]).slice();
        return TH.uDwg(xx[0], 8 * xx[1], 8), Hx
      }
      rI() {
        return TH.ZKHn(this.__wbg_ptr) >>> 0
      }
      cX() {
        const xx = TH.J1tA(this.__wbg_ptr);
        var Hx, Ox, rx = (Hx = xx[0], Ox = xx[1], Hx >>>= 0, (null !== Cx && 0 !== Cx.byteLength || (Cx = new Int32Array(TH.memory.buffer)), Cx).subarray(Hx / 4, Hx / 4 + Ox)).slice();
        return TH.uDwg(xx[0], 4 * xx[1], 4), rx
      }
    }
    Symbol.dispose && (Jx.prototype[Symbol.dispose] = Jx.prototype.free);
    class tx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, px.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        TH.k3HK(xx, 0)
      }
      qo(xx) {
        const Hx = tH(xx, TH.pUd1),
          Ox = aH,
          rx = TH.EjjN(this.__wbg_ptr, Hx, Ox);
        if (rx[1]) throw iH(rx[0])
      }
      KI() {
        return TH.dlrq(this.__wbg_ptr) >>> 0
      }
      hI() {
        return TH.JwXv(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const xx = TH.IAg9();
        return this.__wbg_ptr = xx, px.register(this, this.__wbg_ptr, this), this
      }
      run(xx, Hx) {
        Lx(xx, Jx);
        const Ox = TH.kY7C(this.__wbg_ptr, xx.__wbg_ptr, Hx);
        if (Ox[2]) throw iH(Ox[1]);
        return Ox[0] >>> 0
      }
      cI(xx) {
        const Hx = tH(xx, TH.pUd1),
          Ox = aH;
        TH.MQvX(this.__wbg_ptr, Hx, Ox)
      }
      JI(xx) {
        const Hx = tH(xx, TH.pUd1),
          Ox = aH;
        TH.nxHd(this.__wbg_ptr, Hx, Ox)
      }
    }
    Symbol.dispose && (tx.prototype[Symbol.dispose] = tx.prototype.free);
    class Sx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ex.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        TH.ZUWp(xx, 0)
      }
      SI(xx, Hx) {
        const Ox = SH(xx, TH.pUd1),
          rx = aH;
        return TH.oeJe(this.__wbg_ptr, Ox, rx, Hx) >>> 0
      }
      DI(xx, Hx, Ox) {
        Lx(xx, Jx);
        const rx = SH(Ox, TH.pUd1),
          Kx = aH,
          hx = TH.cYTV(this.__wbg_ptr, xx.__wbg_ptr, Hx, rx, Kx);
        if (hx[2]) throw iH(hx[1]);
        return hx[0] >>> 0
      }
      tI(xx) {
        return TH.qXjg(this.__wbg_ptr, xx) >>> 0
      }
      constructor() {
        const xx = TH.XGGE();
        return this.__wbg_ptr = xx, Ex.register(this, this.__wbg_ptr, this), this
      }
      scan(xx, Hx) {
        Lx(xx, Jx);
        const Ox = TH.J4bQ(this.__wbg_ptr, xx.__wbg_ptr, Hx);
        if (Ox[2]) throw iH(Ox[1]);
        return Ox[0] >>> 0
      }
      XI(xx) {
        const Hx = SH(xx, TH.pUd1),
          Ox = aH;
        TH.Ljbu(this.__wbg_ptr, Hx, Ox)
      }
      iI() {
        return TH.My35(this.__wbg_ptr) >>> 0
      }
      oI() {
        return TH.gUJD(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Sx.prototype[Symbol.dispose] = Sx.prototype.free);
    class Dx {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Rx.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        TH.wEkr(xx, 0)
      }
      jI(xx) {
        const Hx = TH.XJpB(this.__wbg_ptr, xx);
        if (Hx[2]) throw iH(Hx[1]);
        return Hx[0] >>> 0
      }
      compute(xx, Hx, Ox, rx) {
        var Kx = cH(rx) ? 0 : oH(rx, TH.pUd1, TH.i6CO),
          hx = aH;
        const cx = TH.ysbg(this.__wbg_ptr, xx, cH(Hx) ? Number.MAX_SAFE_INTEGER : Hx | 0, Ox, Kx, hx);
        if (cx[2]) throw iH(cx[1]);
        return cx[0] >>> 0
      }
      AI(xx) {
        const Hx = oH(xx, TH.pUd1, TH.i6CO),
          Ox = aH;
        TH.hFdh(this.__wbg_ptr, Hx, Ox)
      }
      fI() {
        return TH.FUpK(this.__wbg_ptr)
      }
      TI(xx) {
        return TH.D81V(this.__wbg_ptr, xx) >>> 0
      }
      aI() {
        return TH.GKua(this.__wbg_ptr) >>> 0
      }
      zI() {
        return TH.ZMAi(this.__wbg_ptr) >>> 0
      }
      WI(xx, Hx) {
        const Ox = TH.Z94Y(this.__wbg_ptr, xx, Hx);
        if (Ox[1]) throw iH(Ox[0])
      }
      YI() {
        return TH.S7Wx(this.__wbg_ptr) >>> 0
      }
      FI() {
        return TH.Mki0(this.__wbg_ptr) >>> 0
      }
      uI() {
        return TH.dKO7(this.__wbg_ptr) >>> 0
      }
      NI(xx, Hx, Ox) {
        const rx = tH(xx, TH.pUd1),
          Kx = aH,
          hx = tH(Hx, TH.pUd1),
          cx = aH,
          Jx = TH.zTwj(this.__wbg_ptr, rx, Kx, hx, cx, Ox);
        if (Jx[1]) throw iH(Jx[0])
      }
      GI() {
        return TH.jNdf(this.__wbg_ptr) >>> 0
      }
      mesh(xx, Hx, Ox, rx, Kx) {
        const hx = TH.lMa9(this.__wbg_ptr, xx, Hx, Ox, rx, Kx);
        if (hx[2]) throw iH(hx[1]);
        return hx[0] >>> 0
      }
      constructor(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax) {
        const Px = JH(xx, TH.pUd1),
          zx = aH,
          Wx = DH(Hx, TH.pUd1),
          Yx = aH,
          Fx = tH(Ox, TH.pUd1),
          ux = aH,
          dx = SH(rx, TH.pUd1),
          Gx = aH,
          bx = SH(Kx, TH.pUd1),
          Mx = aH,
          Qx = tH(hx, TH.pUd1),
          mx = aH,
          sx = tH(cx, TH.pUd1),
          nx = aH,
          lx = DH(Jx, TH.pUd1),
          ex = aH,
          px = DH(tx, TH.pUd1),
          Ex = aH,
          Ux = SH(Sx, TH.pUd1),
          qx = aH;
        var Lx = cH(Dx) ? 0 : JH(Dx, TH.pUd1),
          Vx = aH;
        const wx = tH(ox, TH.pUd1),
          Bx = aH,
          Zx = SH(ix, TH.pUd1),
          gx = aH;
        var Cx = cH(Xx) ? 0 : SH(Xx, TH.pUd1),
          kx = aH,
          yx = cH(Ix) ? 0 : SH(Ix, TH.pUd1),
          vx = aH;
        const xH = DH(jx, TH.pUd1),
          HH = aH,
          OH = TH.YpZq(Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, sx, nx, lx, ex, px, Ex, Ux, qx, Lx, Vx, wx, Bx, Zx, gx, Cx, kx, yx, vx, xH, HH, Nx, Ax, fx, Tx, ax);
        if (OH[2]) throw iH(OH[1]);
        return this.__wbg_ptr = OH[0], Rx.register(this, this.__wbg_ptr, this), this
      }
      dI(xx, Hx) {
        const Ox = tH(xx, TH.pUd1),
          rx = aH,
          Kx = TH.jhHM(this.__wbg_ptr, Ox, rx, Hx);
        if (Kx[3]) throw iH(Kx[2]);
        var hx = Bx(Kx[0], Kx[1]).slice();
        return TH.uDwg(Kx[0], 1 * Kx[1], 1), hx
      }
      bI(xx) {
        TH.ON0s(this.__wbg_ptr, cH(xx) ? 16777215 : xx)
      }
      MI(xx) {
        return TH.FT22(this.__wbg_ptr, xx) >>> 0
      }
      mI() {
        return TH.dIys(this.__wbg_ptr) >>> 0
      }
      QI() {
        const xx = TH.W3jX(this.__wbg_ptr);
        if (xx[2]) throw iH(xx[1]);
        return 0 !== xx[0]
      }
      sI() {
        return TH.USV6(this.__wbg_ptr) >>> 0
      }
      nI() {
        return TH.r6AS(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Dx.prototype[Symbol.dispose] = Dx.prototype.free);
    class ox {
      __destroy_into_raw() {
        const xx = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ux.unregister(this), xx
      }
      free() {
        const xx = this.__destroy_into_raw();
        TH.QfWy(xx, 0)
      }
      compute(xx, Hx, Ox, rx) {
        var Kx = cH(rx) ? 0 : oH(rx, TH.pUd1, TH.i6CO),
          hx = aH;
        const cx = TH.Gdrq(this.__wbg_ptr, xx, cH(Hx) ? Number.MAX_SAFE_INTEGER : Hx | 0, Ox, Kx, hx);
        if (cx[2]) throw iH(cx[1]);
        return cx[0] >>> 0
      }
      AI(xx) {
        const Hx = oH(xx, TH.pUd1, TH.i6CO),
          Ox = aH;
        TH.aoof(this.__wbg_ptr, Hx, Ox)
      }
      FI() {
        return TH.XmcW(this.__wbg_ptr) >>> 0
      }
      uI() {
        return TH.WDM2(this.__wbg_ptr) >>> 0
      }
      lI(xx) {
        const Hx = TH.VVYE(this.__wbg_ptr, xx);
        if (Hx[2]) throw iH(Hx[1]);
        return Hx[0] >>> 0
      }
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        const cx = JH(xx, TH.pUd1),
          Jx = aH,
          tx = DH(Hx, TH.pUd1),
          Sx = aH,
          Dx = tH(Ox, TH.pUd1),
          ox = aH,
          ix = SH(rx, TH.pUd1),
          Xx = aH,
          Ix = TH.np5n(cx, Jx, tx, Sx, Dx, ox, ix, Xx, Kx, hx);
        if (Ix[2]) throw iH(Ix[1]);
        return this.__wbg_ptr = Ix[0], Ux.register(this, this.__wbg_ptr, this), this
      }
      mI() {
        return TH.dzKk(this.__wbg_ptr) >>> 0
      }
      QI() {
        const xx = TH.btC9(this.__wbg_ptr);
        if (xx[2]) throw iH(xx[1]);
        return 0 !== xx[0]
      }
      sI() {
        return TH.Hg4d(this.__wbg_ptr) >>> 0
      }
    }

    function ix() {
      const xx = TH.dijk();
      var Hx = wx(xx[0], xx[1]).slice();
      return TH.uDwg(xx[0], 4 * xx[1], 4), Hx
    }

    function Xx(xx, Hx) {
      let Ox, rx;
      try {
        const Kx = JH(xx, TH.pUd1),
          hx = aH,
          cx = oH(Hx, TH.pUd1, TH.i6CO),
          Jx = aH,
          tx = TH.DK5K(Kx, hx, cx, Jx);
        return Ox = tx[0], rx = tx[1], kx(tx[0], tx[1])
      } finally {
        TH.uDwg(Ox, rx, 1)
      }
    }

    function Ix() {
      const xx = TH.oTBU();
      var Hx = wx(xx[0], xx[1]).slice();
      return TH.uDwg(xx[0], 4 * xx[1], 4), Hx
    }

    function jx(xx) {
      return 0 !== TH.Ehgp(xx)
    }

    function Nx(xx, Hx) {
      const Ox = oH(xx, TH.pUd1, TH.i6CO),
        rx = aH,
        Kx = TH.lreP(Ox, rx, Hx);
      if (Kx[1]) throw iH(Kx[0])
    }

    function Ax() {
      TH.R3Bo()
    }

    function fx() {
      return TH.YizX() >>> 0
    }

    function Tx(xx) {
      return 0 !== TH.syNx(xx)
    }

    function ax(xx) {
      return 0 !== TH.rmJ7(xx)
    }

    function Px(xx) {
      TH.t8TP(xx)
    }

    function zx() {
      return TH.iIv8() >>> 0
    }

    function Wx() {
      return TH.bgul() >>> 0
    }

    function Yx() {
      return 0 !== TH.OqoO()
    }

    function Fx() {
      const xx = TH.bTnI();
      var Hx = wx(xx[0], xx[1]).slice();
      return TH.uDwg(xx[0], 4 * xx[1], 4), Hx
    }

    function ux() {
      const xx = TH.zIzV();
      var Hx = wx(xx[0], xx[1]).slice();
      return TH.uDwg(xx[0], 4 * xx[1], 4), Hx
    }

    function dx() {
      const xx = TH.HsmS();
      var Hx = wx(xx[0], xx[1]).slice();
      return TH.uDwg(xx[0], 4 * xx[1], 4), Hx
    }

    function Gx() {
      return TH.S9Vs() >>> 0
    }

    function bx() {
      TH.f34G()
    }

    function Mx() {
      let xx, Hx;
      try {
        const Ox = TH.vjuC();
        return xx = Ox[0], Hx = Ox[1], kx(Ox[0], Ox[1])
      } finally {
        TH.uDwg(xx, Hx, 1)
      }
    }

    function Qx(xx) {
      TH.JIeA(qx(xx))
    }

    function mx() {
      return {
        __proto__: null,
        z3Jb: {
          __proto__: null,
          kUYk: function(xx, Hx) {
            return qx(Error(kx(xx, Hx)))
          },
          cD3a: function(xx, Hx) {
            throw new Error(kx(xx, Hx))
          },
          GbBu: function(xx) {
            rH(xx).call()
          },
          YIPz: function(xx, Hx) {
            console.error(kx(xx, Hx))
          },
          EaoD: function() {
            return performance.now()
          },
          n3p5: function(xx) {
            iH(xx)
          }
        }
      }
    }
    Symbol.dispose && (ox.prototype[Symbol.dispose] = ox.prototype.free);
    const sx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => TH.GWl0(xx, 1))),
      nx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => TH.T4Rt(xx, 1))),
      lx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => TH.QUvt(xx, 1))),
      ex = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => TH.IvNU(xx, 1))),
      px = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => TH.k3HK(xx, 1))),
      Ex = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => TH.ZUWp(xx, 1))),
      Rx = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => TH.wEkr(xx, 1))),
      Ux = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((xx => TH.QfWy(xx, 1)));

    function qx(xx) {
      hH === KH.length && KH.push(KH.length + 1);
      const Hx = hH;
      return hH = KH[Hx], KH[Hx] = xx, Hx
    }

    function Lx(xx, Hx) {
      if (!(xx instanceof Hx)) throw new Error(`expected instance of ${Hx.name}`)
    }

    function Vx(xx, Hx) {
      return xx >>>= 0, gx().subarray(xx / 8, xx / 8 + Hx)
    }

    function wx(xx, Hx) {
      return xx >>>= 0, xH().subarray(xx / 4, xx / 4 + Hx)
    }

    function Bx(xx, Hx) {
      return xx >>>= 0, OH().subarray(xx / 1, xx / 1 + Hx)
    }
    let Zx = null;

    function gx() {
      return null !== Zx && 0 !== Zx.byteLength || (Zx = new Float64Array(TH.memory.buffer)), Zx
    }
    let Cx = null;

    function kx(xx, Hx) {
      return function(xx, Hx) {
        jH += Hx, jH >= IH && (XH = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), XH.decode(), jH = Hx);
        return XH.decode(OH().subarray(xx, xx + Hx))
      }(xx >>> 0, Hx)
    }
    let yx = null;
    let vx = null;

    function xH() {
      return null !== vx && 0 !== vx.byteLength || (vx = new Uint32Array(TH.memory.buffer)), vx
    }
    let HH = null;

    function OH() {
      return null !== HH && 0 !== HH.byteLength || (HH = new Uint8Array(TH.memory.buffer)), HH
    }

    function rH(xx) {
      return KH[xx]
    }
    let KH = new Array(1024).fill(void 0);
    KH.push(void 0, null, !0, !1);
    let hH = KH.length;

    function cH(xx) {
      return void 0 === xx || null === xx
    }

    function JH(xx, Hx) {
      const Ox = Hx(2 * xx.length, 2) >>> 0;
      return (null !== yx && 0 !== yx.byteLength || (yx = new Uint16Array(TH.memory.buffer)), yx).set(xx, Ox / 2), aH = xx.length, Ox
    }

    function tH(xx, Hx) {
      const Ox = Hx(4 * xx.length, 4) >>> 0;
      return xH().set(xx, Ox / 4), aH = xx.length, Ox
    }

    function SH(xx, Hx) {
      const Ox = Hx(1 * xx.length, 1) >>> 0;
      return OH().set(xx, Ox / 1), aH = xx.length, Ox
    }

    function DH(xx, Hx) {
      const Ox = Hx(8 * xx.length, 8) >>> 0;
      return gx().set(xx, Ox / 8), aH = xx.length, Ox
    }

    function oH(xx, Hx, Ox) {
      if (void 0 === Ox) {
        const Ox = NH.encode(xx),
          rx = Hx(Ox.length, 1) >>> 0;
        return OH().subarray(rx, rx + Ox.length).set(Ox), aH = Ox.length, rx
      }
      let rx = xx.length,
        Kx = Hx(rx, 1) >>> 0;
      const hx = OH();
      let cx = 0;
      for (; cx < rx; cx++) {
        const Hx = xx.charCodeAt(cx);
        if (Hx > 127) break;
        hx[Kx + cx] = Hx
      }
      if (cx !== rx) {
        0 !== cx && (xx = xx.slice(cx)), Kx = Ox(Kx, rx, rx = cx + 3 * xx.length, 1) >>> 0;
        const Hx = OH().subarray(Kx + cx, Kx + rx);
        cx += NH.encodeInto(xx, Hx).written, Kx = Ox(Kx, rx, cx, 1) >>> 0
      }
      return aH = cx, Kx
    }

    function iH(xx) {
      const Hx = rH(xx);
      return function(xx) {
        xx < 1028 || (KH[xx] = hH, hH = xx)
      }(xx), Hx
    }
    let XH = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    XH.decode();
    const IH = 2146435072;
    let jH = 0;
    const NH = new TextEncoder;
    "encodeInto" in NH || (NH.encodeInto = function(xx, Hx) {
      const Ox = NH.encode(xx);
      return Hx.set(Ox), {
        read: xx.length,
        written: Ox.length
      }
    });
    let AH, fH, TH, aH = 0;

    function PH(xx, Hx) {
      return fH = xx, TH = xx.exports, AH = Hx, Zx = null, Cx = null, yx = null, vx = null, HH = null, TH.MM69(), TH
    }

    function zH(xx) {
      if (void 0 !== TH) return TH;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module: xx
      } = xx) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hx = mx();
      xx instanceof WebAssembly.Module || (xx = new WebAssembly.Module(xx));
      return PH(new WebAssembly.Instance(xx, Hx), xx)
    }
    async function WH(xx) {
      if (void 0 !== TH) return TH;
      void 0 !== xx && (Object.getPrototypeOf(xx) === Object.prototype ? ({
        module_or_path: xx
      } = xx) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Hx = mx();
      ("string" === typeof xx || "function" === typeof Request && xx instanceof Request || "function" === typeof URL && xx instanceof URL) && (xx = fetch(xx));
      const {
        instance: Ox,
        module: rx
      } = await async function(xx, Hx) {
        if ("function" === typeof Response && xx instanceof Response) {
          if (!xx.ok) throw new Error(`failed to fetch Wasm: ${xx.status} ${xx.statusText} fetching '${xx.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(xx, Hx)
          } catch (Ox) {
            if (! function(xx) {
                switch (xx) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(xx.type) || "application/wasm" === xx.headers.get("Content-Type")) throw Ox;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ox)
          }
          const rx = await xx.arrayBuffer();
          return await WebAssembly.instantiate(rx, Hx)
        } {
          const Ox = await WebAssembly.instantiate(xx, Hx);
          return Ox instanceof WebAssembly.Instance ? {
            instance: Ox,
            module: xx
          } : Ox
        }
      }(await xx, Hx);
      return PH(Ox, rx)
    }
  },
  38266: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      d: () => Jx,
      f: () => tx
    });
    var rx = Ox(38268),
      Kx = Ox(2671),
      hx = Ox(38270);
    const cx = {
      name: Kx.c,
      url: () => new Ox.U(Ox(38272)),
      init: rx.default,
      bindings: rx
    };

    function Jx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cx,
        Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx,
        Ox = arguments.length > 2 ? arguments[2] : void 0;
      return (0, hx.p)(xx, Hx, Ox)
    }

    function tx(xx) {
      return (0, Kx.L)((() => xx), rx, cx)
    }
  },
  38248: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return new Error(`${xx}: ${Hx instanceof Error?`${Hx.name}: ${Hx.message}`:String(Hx)}`, {
        cause: Hx
      })
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  38240: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => tx
    });
    var rx = Ox(2677),
      Kx = Ox(7941),
      hx = Ox(38248);

    function cx() {
      return new URL(new Ox.U(Ox(38257)).href, globalThis.location?.href).href
    }
    let Jx = null;

    function tx() {
      return Jx ??= (async () => (0, rx.A)(new URL(cx()), (0, Kx.d)("bloxd_wasm_textures")))().catch((xx => {
        throw (0, hx.d)((0, rx.D)(xx), xx)
      })), Jx
    }
  },
  38225: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      e: () => hx,
      i: () => tx,
      l: () => cx,
      n: () => Kx
    });
    const rx = /^alloc_failed (\d+) bytes$/;

    function Kx(xx, Hx) {
      return hx(xx, Hx) ? `trap=alloc_failed ${Hx} bytes` : `trap=${xx}`
    }

    function hx(xx, Hx) {
      return "unreachable" === xx && Hx > 0
    }

    function cx(xx, Hx, Ox) {
      const rx = function(xx) {
        return xx instanceof WebAssembly.RuntimeError ? /unreachable/i.test(xx.message) ? "unreachable" : /out of bounds/i.test(xx.message) ? "out_of_bounds" : "runtime_error" : (xx instanceof RangeError || xx instanceof Error && "InternalError" === xx.name) && /call stack|recursion/i.test(xx.message) ? "stack_overflow" : "js_error"
      }(xx);
      if ("unreachable" !== rx) return {
        kind: rx,
        panic: null,
        refusedBytes: 0
      };
      const Kx = Hx(),
        hx = Ox();
      return {
        kind: rx,
        panic: hx > 0 ? null : Kx,
        refusedBytes: hx
      }
    }
    const Jx = 300;

    function tx(xx) {
      return xx.replace(/\s*\n\s*/g, " / ").slice(0, Jx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);