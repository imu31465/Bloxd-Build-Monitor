export const id = 239;
export const ids = [238, 239];
export const modules = {
  36587: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CAPPED_COUNTS_VISIT_CAP: () => Hb,
      reportCappedWasmFailure: () => fb,
      reportUncappedWasmFailure: () => rb,
      reportWasmCrash: () => Vb,
      reportWasmFailure: () => Sb
    });
    var Yb = Qb(2219);

    function Vb(bb) {
      (0, Yb.reportClientError)("wasm_load", bb.message, bb.code)
    }
    const Hb = Yb.MAX_ERRORS_PER_VISIT - 4;

    function Sb(bb, Lb, Qb, Vb) {
      (0, Yb.reportClientError)(bb, Lb, Qb, !1, Yb.MAX_ERRORS_PER_VISIT, {
        context: Vb
      })
    }

    function rb(bb, Lb, Qb, Vb) {
      (0, Yb.reportClientError)(bb, Lb, Qb, !1, 1 / 0, {
        context: Vb
      })
    }

    function fb(bb, Lb, Qb, Vb) {
      (0, Yb.reportClientError)(bb, Lb, Qb, !1, Hb, {
        context: Vb
      })
    }
  },
  39095: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => zb,
      f: () => Jb,
      i: () => eb,
      m: () => Pb
    });
    var Yb = Qb(39112),
      Vb = Qb(2975),
      Hb = Qb(39122),
      Sb = Qb(2979),
      rb = Qb(36587),
      fb = Qb(2242),
      mb = Qb(5026),
      Ab = Qb(5305),
      Fb = Qb(5298),
      wb = Qb(39099),
      Xb = Qb(2219),
      Gb = Qb(39103),
      Tb = Qb(39109),
      kb = Qb(2972);
    let ib = !1;
    const ab = 40;
    var lb = Qb(1005),
      Nb = Qb(5622);
    const sb = "bloxdWasmFailureReported";

    function xb() {
      return "undefined" === typeof WebAssembly
    }

    function zb() {
      return (0, Yb.e)()
    }

    function Pb() {
      if (xb()) return "this browser has no WebAssembly";
      const bb = (0, Vb.p)();
      return "compile" === bb || "instantiate" === bb ? `the core wasm didn't load here (${(0,Vb.h)()})` : null
    }
    async function gb(bb) {
      return await (0, lb.l)(), await (0, Hb.e)(Hb.c, void 0, bb)
    }

    function Jb() {
      xb() || (0, Nb.g)((() => {
        gb()
      }))
    }

    function eb() {
      if (xb()) return async () => ((0, mb.i)("unsupported", 0), Kb("unsupported", "This browser has no WebAssembly"), !1);
      const bb = {
        reloadFailedDownload: !0
      };
      return gb(bb), async () => {
        var Lb;
        const Qb = performance.now();
        await gb(bb);
        const Yb = (performance.now() - Qb) / 1e3;
        if ((0, Vb.R)()) return (0, mb.i)("ready", Yb), ib || (ib = !0, (0, Vb.Y)((() => {
          if ("call" !== (0, Vb.p)()) return;
          const bb = (0, Vb.n)(),
            Lb = (0, wb.j)(bb, Vb.E, Vb.gb),
            Qb = (0, Vb.w)().buffer.byteLength,
            Yb = (0, wb.d)(Lb.kind, Lb.refusedBytes),
            Hb = Yb ? "alloc_failed" : Lb.kind,
            Sb = (0, Gb.l)(Qb),
            rb = Yb ? `_r${Math.floor(Math.log2(Lb.refusedBytes))}` : "",
            fb = (0, kb.b)();
          null === fb && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const mb = new Error((0, Tb.d)(bb, Qb, Lb));
          if (bb instanceof Error && void 0 !== bb.stack) {
            const Lb = bb.stack.split("\n"),
              Qb = Lb.length > ab ? [...Lb.slice(0, ab / 2), ...Lb.slice(-ab / 2)] : Lb;
            mb.stack = Qb.join("\n")
          }(0, Xb.reportClientError)("wasm_load", mb, `wasm_call_${Hb}_${null!==fb&&void 0!==fb?fb:"unnamed"}_m${Sb}${rb}`)
        }))), (0, Sb.Q)(Hb.c.url()) && (0, fb.c)((() => {
          (0, rb.reportCappedWasmFailure)("wasm_load", Ab.e.message, Ab.e.code)
        })), !0;
        const lb = Fb.b[null !== (Lb = (0, Vb.p)()) && void 0 !== Lb ? Lb : "call"];
        return (0, mb.i)(lb, Yb), Kb(lb, (0, Vb.h)()), !1
      }
    }

    function Kb(bb, Lb) {
      (0, Fb.h)(sb, `Bloxd wasm ${bb}, so the game can't start: ${Lb}`, Lb, bb)
    }
  },
  39109: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      e: () => mb,
      g: () => Sb,
      i: () => Fb
    });
    var Yb = Qb(39099),
      Vb = Qb(7);
    const Hb = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Sb(bb) {
      if (bb instanceof WebAssembly.RuntimeError) return !0;
      const Lb = bb instanceof Error ? bb.stack : void 0;
      return "string" === typeof Lb && Hb.test(Lb)
    }

    function rb(bb, Lb, Qb) {
      var Vb;
      const Sb = bb instanceof Error ? bb.name : "thrown",
        rb = (bb instanceof Error && null !== (Vb = bb.stack) && void 0 !== Vb ? Vb : "").split("\n").filter((bb => Hb.test(bb))).slice(0, 8).map((bb => bb.trim())),
        fb = null === Lb ? "wasm memory unknown" : `wasm memory ${Math.round(Lb/2**20)} MB`,
        mb = null === Qb.panic ? "" : `, panic: ${(0,Yb.f)(Qb.panic)}`,
        Ab = `${Sb}: ${bb instanceof Error?bb.message:String(bb)}`;
      return `${(0,Yb.l)(Qb.kind,Qb.refusedBytes)} ${Ab} (${fb})${mb}${rb.length>0?` | ${rb.join(" < ")}`:""}`
    }
    const fb = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function mb(bb) {
      var Lb;
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(bb instanceof Error) || !fb.test(bb.message)) return {};
      if (!("detached" in Qb)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Vb.V)(null === (Lb = (0, Vb.O)(Qb, "detached")) || void 0 === Lb ? void 0 : Lb.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Ab = 500;

    function Fb(bb) {
      let Lb = "[object Object]";
      try {
        Lb = String(bb)
      } catch {}
      if ("[object Object]" !== Lb) return Lb;
      try {
        var Qb, Yb;
        return null !== (Qb = null === (Yb = JSON.stringify(bb)) || void 0 === Yb ? void 0 : Yb.slice(0, Ab)) && void 0 !== Qb ? Qb : Lb
      } catch {
        return Lb
      }
    }
  },
  39137: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_bg.f79e172d7f70f1472379.wasm"
  },
  39116: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_textures_bg.3a1d080c53eb1007c983.wasm"
  },
  39124: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      SL: () => Yb,
      EnvelopeKind: () => Vb,
      HQ: () => Hb,
      PhysicsEngine: () => Sb,
      XQ: () => rb,
      PQ: () => fb,
      UV: () => mb,
      LH: () => Ab,
      MH: () => Fb,
      AS: () => wb,
      PS: () => Xb,
      IS: () => Gb,
      ES: () => Tb,
      US: () => kb,
      default: () => zL,
      initSync: () => xL,
      Or: () => ib,
      xf: () => ab,
      fA: () => lb,
      EF: () => Nb,
      OF: () => sb,
      BF: () => xb,
      hF: () => zb,
      tF: () => Pb,
      CF: () => gb,
      qF: () => Jb,
      uF: () => eb,
      cF: () => Kb,
      yF: () => pb,
      WF: () => Mb,
      DF: () => ob
    });
    class Yb {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ib.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        lL.tbzr(bb, 0)
      }
      UF() {
        const bb = lL.bpHt(this.__wbg_ptr);
        if (bb[2]) throw wL(bb[1]);
        return bb[0] >>> 0
      }
      capacity() {
        return lL.aSA1(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const bb = lL.NEU8();
        return this.__wbg_ptr = bb, Ib.register(this, this.__wbg_ptr, this), this
      }
      ZF() {
        return lL.huMF(this.__wbg_ptr) >>> 0
      }
      nF(bb) {
        const Lb = lL.GlA2(this.__wbg_ptr, bb);
        if (Lb[2]) throw wL(Lb[1]);
        return Lb[0] >>> 0
      }
      vF(bb) {
        const Lb = lL.rFr0(this.__wbg_ptr, bb);
        if (Lb[2]) throw wL(Lb[1]);
        return Lb[0] >>> 0
      }
    }
    Symbol.dispose && (Yb.prototype[Symbol.dispose] = Yb.prototype.free);
    const Vb = Object.freeze({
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
    class Hb {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Eb.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        lL.MDdx(bb, 0)
      }
      bw(bb, Lb) {
        const Qb = lL.QtxB(this.__wbg_ptr, bb, Lb);
        if (Qb[2]) throw wL(Qb[1]);
        return Qb[0] >>> 0
      }
      Lw(bb) {
        const Lb = lL.qsLO(this.__wbg_ptr, bb);
        if (Lb[2]) throw wL(Lb[1]);
        return Lb[0] >>> 0
      }
      Qw() {
        lL.PVSn(this.__wbg_ptr)
      }
      static Yw() {
        return lL.dsqB() >>> 0
      }
      Vw() {
        return lL.WOLw(this.__wbg_ptr) >>> 0
      }
      Hw() {
        const bb = lL.ofZT(this.__wbg_ptr);
        return 0 === bb[0] ? void 0 : bb[1]
      }
      Sw() {
        return lL.Kfpq(this.__wbg_ptr) >>> 0
      }
      rw() {
        return lL.iTrt(this.__wbg_ptr) >>> 0
      }
      static dF() {
        return lL.xfnM() >>> 0
      }
      constructor() {
        const bb = lL.lc6a();
        return this.__wbg_ptr = bb, Eb.register(this, this.__wbg_ptr, this), this
      }
      fw() {
        return lL.FW14(this.__wbg_ptr) >>> 0
      }
      mw() {
        return lL.P3CK(this.__wbg_ptr) >>> 0
      }
      Aw() {
        return lL.PpMY(this.__wbg_ptr) >>> 0
      }
      RF(bb) {
        return lL.LNip(this.__wbg_ptr, bb) >>> 0
      }
      reserve(bb, Lb) {
        const Qb = lL.o4Fz(this.__wbg_ptr, bb, Lb);
        if (Qb[1]) throw wL(Qb[0])
      }
      Xw(bb, Lb) {
        const Qb = fL(bb, lL.LVf4),
          Yb = NL;
        lL.Ap6o(this.__wbg_ptr, Qb, Yb, Lb)
      }
      text() {
        let bb, Lb;
        try {
          const Qb = lL.M8lS(this.__wbg_ptr);
          return bb = Qb[0], Lb = Qb[1], vb(Qb[0], Qb[1])
        } finally {
          lL.yAuU(bb, Lb, 1)
        }
      }
    }
    Symbol.dispose && (Hb.prototype[Symbol.dispose] = Hb.prototype.free);
    class Sb {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ob.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        lL.fsxg(bb, 0)
      }
      Tw(bb, Lb) {
        cb(Lb, Yb);
        const Qb = lL.G1U9(this.__wbg_ptr, bb, Lb.__wbg_ptr);
        if (Qb[2]) throw wL(Qb[1]);
        return Qb[0] >>> 0
      }
      kw() {
        const bb = lL.uAWQ(this.__wbg_ptr);
        if (bb[1]) throw wL(bb[0])
      }
      Nw(bb, Lb, Qb, Yb, Vb, Hb, Sb, fb, mb, Ab, Fb) {
        cb(bb, rb);
        const wb = lL.Fwbe(this.__wbg_ptr, bb.__wbg_ptr, Lb, Qb, Yb, Vb, Hb, Sb, fb, mb, Ab, Fb);
        if (wb[2]) throw wL(wb[1]);
        return wb[0]
      }
      sw() {
        const bb = lL.c4Nt(this.__wbg_ptr);
        var Lb = yb(bb[0], bb[1]).slice();
        return lL.yAuU(bb[0], 8 * bb[1], 8), Lb
      }
      xw() {
        return lL.UEAJ(this.__wbg_ptr) >>> 0
      }
      zw() {
        return lL.aJOl(this.__wbg_ptr) >>> 0
      }
      Pw() {
        return lL.HTJt(this.__wbg_ptr) >>> 0
      }
      constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        const fb = lL.CPfO(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb);
        if (fb[2]) throw wL(fb[1]);
        return this.__wbg_ptr = fb[0], Ob.register(this, this.__wbg_ptr, this), this
      }
      ew(bb) {
        cb(bb, Yb);
        const Lb = lL.p2Tn(this.__wbg_ptr, bb.__wbg_ptr);
        if (Lb[2]) throw wL(Lb[1]);
        return Lb[0] >>> 0
      }
      Kw(bb) {
        const Lb = lL.wHx3(this.__wbg_ptr, bb);
        if (Lb[1]) throw wL(Lb[0])
      }
      pw() {
        return lL.tMgp(this.__wbg_ptr) >>> 0
      }
      resume(bb, Lb) {
        cb(bb, rb), cb(Lb, Yb);
        const Qb = lL.jPgO(this.__wbg_ptr, bb.__wbg_ptr, Lb.__wbg_ptr);
        if (Qb[2]) throw wL(Qb[1]);
        return Qb[0] >>> 0
      }
      Ew(bb) {
        const Lb = lL.S6J7(this.__wbg_ptr, bb);
        if (Lb[1]) throw wL(Lb[0])
      }
      hw(bb, Lb) {
        cb(Lb, Yb);
        const Qb = lL.jYfL(this.__wbg_ptr, bb, Lb.__wbg_ptr);
        if (Qb[1]) throw wL(Qb[0])
      }
      qw(bb) {
        const Lb = AL(bb, lL.LVf4),
          Qb = NL,
          Yb = lL.RgkG(this.__wbg_ptr, Lb, Qb);
        if (Yb[1]) throw wL(Yb[0])
      }
      aw(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = lL.iDVy(this.__wbg_ptr, bb, Lb, Qb, Yb, Vb, Hb);
        if (Sb[1]) throw wL(Sb[0])
      }
      lw(bb, Lb, Qb, Yb) {
        const Vb = fL(bb, lL.LVf4),
          Hb = NL,
          Sb = AL(Lb, lL.LVf4),
          rb = NL,
          fb = AL(Qb, lL.LVf4),
          mb = NL,
          Ab = AL(Yb, lL.LVf4),
          Fb = NL,
          wb = lL.DXMz(this.__wbg_ptr, Vb, Hb, Sb, rb, fb, mb, Ab, Fb);
        if (wb[1]) throw wL(wb[0])
      }
      yw(bb, Lb) {
        cb(Lb, Yb);
        const Qb = lL.uHV6(this.__wbg_ptr, bb, Lb.__wbg_ptr);
        if (Qb[1]) throw wL(Qb[0])
      }
      Jw(bb, Lb, Qb) {
        const Yb = lL.WEtl(this.__wbg_ptr, bb, Lb, Qb);
        if (Yb[1]) throw wL(Yb[0])
      }
      Dw(bb, Lb, Qb, Yb, Vb, Hb, Sb, fb, mb, Ab) {
        cb(bb, rb);
        return lL.cCBP(this.__wbg_ptr, bb.__wbg_ptr, Lb, Qb, Yb, Vb, Hb, Sb, fb, mb, Ab)
      }
    }
    Symbol.dispose && (Sb.prototype[Symbol.dispose] = Sb.prototype.free);
    class rb {
      static __wrap(bb) {
        const Lb = Object.create(rb.prototype);
        return Lb.__wbg_ptr = bb, Bb.register(Lb, Lb.__wbg_ptr, Lb), Lb
      }
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Bb.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        lL.Hnvn(bb, 0)
      }
      Zw(bb) {
        const Lb = lL.NYSU(this.__wbg_ptr, bb);
        if (Lb[2]) throw wL(Lb[1]);
        return Lb[0] >>> 0
      }
      nw(bb, Lb, Qb) {
        return lL.eDAK(this.__wbg_ptr, bb, Lb, Qb)
      }
      Rw(bb, Lb, Qb) {
        return lL.MRpw(this.__wbg_ptr, bb, Lb, Qb) >>> 0
      }
      dw(bb, Lb, Qb, Yb) {
        return 0 !== lL.y92Z(this.__wbg_ptr, bb, Lb, Qb, Yb)
      }
      bX() {
        lL.NQ3n(this.__wbg_ptr)
      }
      LX(bb) {
        const Lb = lL.Gbcw(this.__wbg_ptr, bb);
        if (Lb[3]) throw wL(Lb[2]);
        var Qb = Db(Lb[0], Lb[1]).slice();
        return lL.yAuU(Lb[0], 1 * Lb[1], 1), Qb
      }
      evict(bb, Lb) {
        return lL.qlKh(this.__wbg_ptr, bb, Lb) >>> 0
      }
      QX() {
        lL.zoHC(this.__wbg_ptr)
      }
      YX(bb, Lb, Qb) {
        lL.NJfZ(this.__wbg_ptr, bb, Lb, Qb)
      }
      VX(bb) {
        const Lb = lL.gaAd(this.__wbg_ptr, bb);
        if (Lb[1]) throw wL(Lb[0])
      }
      HX() {
        return lL.iJBo(this.__wbg_ptr) >>> 0
      }
      SX() {
        return lL.Dbyg(this.__wbg_ptr) >>> 0
      }
      rX(bb, Lb, Qb) {
        lL.nOPr(this.__wbg_ptr, bb, Lb, Qb)
      }
      fX(bb, Lb, Qb) {
        lL.owKj(this.__wbg_ptr, bb, Lb, Qb)
      }
      mX() {
        return lL.gaNn(this.__wbg_ptr) >>> 0
      }
      AX() {
        return lL.BmSR(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const bb = lL.M2TV();
        return this.__wbg_ptr = bb, Bb.register(this, this.__wbg_ptr, this), this
      }
      static FX() {
        const bb = lL.DDHV();
        return rb.__wrap(bb)
      }
      wX() {
        return lL.p9Wu(this.__wbg_ptr) >>> 0
      }
      XX() {
        return lL.RDOI(this.__wbg_ptr) >>> 0
      }
      GX(bb, Lb, Qb, Yb) {
        const Vb = lL.ju7E(this.__wbg_ptr, bb, Lb, Qb, Yb);
        if (Vb[1]) throw wL(Vb[0])
      }
      TX() {
        return lL.JBq2(this.__wbg_ptr) >>> 0
      }
      kX() {
        return lL.RXzF(this.__wbg_ptr) >>> 0
      }
      iX(bb, Lb, Qb, Yb) {
        lL.hbhr(this.__wbg_ptr, bb, Lb, Qb, Yb)
      }
      aX(bb) {
        lL.vyLw(this.__wbg_ptr, bb)
      }
      NX(bb) {
        const Lb = mL(bb, lL.LVf4),
          Qb = NL;
        lL.OjmB(this.__wbg_ptr, Lb, Qb)
      }
      xX(bb, Lb, Qb, Yb, Vb) {
        const Hb = mL(Lb, lL.LVf4),
          Sb = NL,
          rb = fL(Qb, lL.LVf4),
          fb = NL,
          mb = AL(Yb, lL.LVf4),
          Ab = NL,
          Fb = lL.gqI2(this.__wbg_ptr, bb, Hb, Sb, rb, fb, mb, Ab, Vb);
        if (Fb[1]) throw wL(Fb[0])
      }
      sX(bb, Lb, Qb, Yb) {
        const Vb = mL(bb, lL.LVf4),
          Hb = NL,
          Sb = fL(Lb, lL.LVf4),
          rb = NL,
          fb = AL(Qb, lL.LVf4),
          mb = NL,
          Ab = mL(Yb, lL.LVf4),
          Fb = NL,
          wb = lL.jgWX(this.__wbg_ptr, Vb, Hb, Sb, rb, fb, mb, Ab, Fb);
        if (wb[1]) throw wL(wb[0])
      }
      JX(bb) {
        const Lb = mL(bb, lL.LVf4),
          Qb = NL,
          Yb = lL.L2Ve(this.__wbg_ptr, Lb, Qb);
        if (Yb[1]) throw wL(Yb[0])
      }
      eX() {
        return lL.joQs(this.__wbg_ptr) >>> 0
      }
      KX(bb) {
        const Lb = lL.dcAy(this.__wbg_ptr, bb);
        if (Lb[2]) throw wL(Lb[1]);
        return Lb[0] >>> 0
      }
      steer() {
        return lL.sEjQ(this.__wbg_ptr) >>> 0
      }
      pX() {
        const bb = lL.MTog(this.__wbg_ptr);
        var Lb = yb(bb[0], bb[1]).slice();
        return lL.yAuU(bb[0], 8 * bb[1], 8), Lb
      }
      MX() {
        return lL.KvLP(this.__wbg_ptr) >>> 0
      }
      ow() {
        const bb = lL.YgLy(this.__wbg_ptr);
        var Lb, Qb, Yb = (Lb = bb[0], Qb = bb[1], Lb >>>= 0, (null !== nb && 0 !== nb.byteLength || (nb = new Int32Array(lL.memory.buffer)), nb).subarray(Lb / 4, Lb / 4 + Qb)).slice();
        return lL.yAuU(bb[0], 4 * bb[1], 4), Yb
      }
    }
    Symbol.dispose && (rb.prototype[Symbol.dispose] = rb.prototype.free);
    class fb {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, hb.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        lL.oMQ4(bb, 0)
      }
      NF(bb) {
        const Lb = fL(bb, lL.LVf4),
          Qb = NL,
          Yb = lL.jGzG(this.__wbg_ptr, Lb, Qb);
        if (Yb[1]) throw wL(Yb[0])
      }
      oX() {
        return lL.m7nd(this.__wbg_ptr) >>> 0
      }
      jX() {
        return lL.MdFC(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const bb = lL.zdNV();
        return this.__wbg_ptr = bb, hb.register(this, this.__wbg_ptr, this), this
      }
      run(bb, Lb) {
        cb(bb, rb);
        const Qb = lL.IlNZ(this.__wbg_ptr, bb.__wbg_ptr, Lb);
        if (Qb[2]) throw wL(Qb[1]);
        return Qb[0] >>> 0
      }
      IX(bb) {
        const Lb = fL(bb, lL.LVf4),
          Qb = NL;
        lL.BOTG(this.__wbg_ptr, Lb, Qb)
      }
      EX(bb) {
        const Lb = fL(bb, lL.LVf4),
          Qb = NL;
        lL.tF8o(this.__wbg_ptr, Lb, Qb)
      }
    }
    Symbol.dispose && (fb.prototype[Symbol.dispose] = fb.prototype.free);
    class mb {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, tb.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        lL.oHNU(bb, 0)
      }
      BX(bb, Lb) {
        const Qb = mL(bb, lL.LVf4),
          Yb = NL;
        return lL.M8ts(this.__wbg_ptr, Qb, Yb, Lb) >>> 0
      }
      hX(bb, Lb, Qb) {
        cb(bb, rb);
        const Yb = mL(Qb, lL.LVf4),
          Vb = NL,
          Hb = lL.H1KJ(this.__wbg_ptr, bb.__wbg_ptr, Lb, Yb, Vb);
        if (Hb[2]) throw wL(Hb[1]);
        return Hb[0] >>> 0
      }
      OX(bb) {
        return lL.slic(this.__wbg_ptr, bb) >>> 0
      }
      constructor() {
        const bb = lL.bWlQ();
        return this.__wbg_ptr = bb, tb.register(this, this.__wbg_ptr, this), this
      }
      scan(bb, Lb) {
        cb(bb, rb);
        const Qb = lL.mT4V(this.__wbg_ptr, bb.__wbg_ptr, Lb);
        if (Qb[2]) throw wL(Qb[1]);
        return Qb[0] >>> 0
      }
      qX(bb) {
        const Lb = mL(bb, lL.LVf4),
          Qb = NL;
        lL.CfKP(this.__wbg_ptr, Lb, Qb)
      }
      CX() {
        return lL.NkrW(this.__wbg_ptr) >>> 0
      }
      tX() {
        return lL.zLaG(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (mb.prototype[Symbol.dispose] = mb.prototype.free);
    class Ab {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Cb.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        lL.UK8M(bb, 0)
      }
      cX(bb) {
        const Lb = lL.wRDy(this.__wbg_ptr, bb);
        if (Lb[2]) throw wL(Lb[1]);
        return Lb[0] >>> 0
      }
      compute(bb, Lb, Qb, Yb) {
        var Vb = SL(Yb) ? 0 : FL(Yb, lL.LVf4, lL.cjrB),
          Hb = NL;
        const Sb = lL.Ecf0(this.__wbg_ptr, bb, SL(Lb) ? Number.MAX_SAFE_INTEGER : Lb | 0, Qb, Vb, Hb);
        if (Sb[2]) throw wL(Sb[1]);
        return Sb[0] >>> 0
      }
      WX(bb) {
        const Lb = FL(bb, lL.LVf4, lL.cjrB),
          Qb = NL;
        lL.MGJu(this.__wbg_ptr, Lb, Qb)
      }
      DX() {
        return lL.CCCZ(this.__wbg_ptr)
      }
      UX(bb) {
        return lL.ZYS4(this.__wbg_ptr, bb) >>> 0
      }
      ZX() {
        return lL.lIjj(this.__wbg_ptr) >>> 0
      }
      vX() {
        return lL.eHiZ(this.__wbg_ptr) >>> 0
      }
      RX(bb, Lb) {
        const Qb = lL.HkCf(this.__wbg_ptr, bb, Lb);
        if (Qb[1]) throw wL(Qb[0])
      }
      dX() {
        return lL.QrX5(this.__wbg_ptr) >>> 0
      }
      bG() {
        return lL.pIUc(this.__wbg_ptr) >>> 0
      }
      LG() {
        return lL.g41u(this.__wbg_ptr) >>> 0
      }
      yX(bb, Lb, Qb) {
        const Yb = fL(bb, lL.LVf4),
          Vb = NL,
          Hb = fL(Lb, lL.LVf4),
          Sb = NL,
          rb = lL.fKmX(this.__wbg_ptr, Yb, Vb, Hb, Sb, Qb);
        if (rb[1]) throw wL(rb[0])
      }
      YG() {
        return lL.gVuL(this.__wbg_ptr) >>> 0
      }
      mesh(bb, Lb, Qb, Yb, Vb) {
        const Hb = lL.VnKx(this.__wbg_ptr, bb, Lb, Qb, Yb, Vb);
        if (Hb[2]) throw wL(Hb[1]);
        return Hb[0] >>> 0
      }
      constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb) {
        const sb = rL(bb, lL.LVf4),
          xb = NL,
          zb = AL(Lb, lL.LVf4),
          Pb = NL,
          gb = fL(Qb, lL.LVf4),
          Jb = NL,
          eb = mL(Yb, lL.LVf4),
          Kb = NL,
          pb = mL(Vb, lL.LVf4),
          Mb = NL,
          ob = fL(Hb, lL.LVf4),
          jb = NL,
          Ib = fL(Sb, lL.LVf4),
          Eb = NL,
          Ob = AL(rb, lL.LVf4),
          Bb = NL,
          hb = AL(fb, lL.LVf4),
          tb = NL,
          qb = mL(mb, lL.LVf4),
          ub = NL;
        var cb = SL(Ab) ? 0 : rL(Ab, lL.LVf4),
          yb = NL;
        const Wb = fL(Fb, lL.LVf4),
          Db = NL,
          Ub = mL(wb, lL.LVf4),
          Zb = NL;
        var nb = SL(Xb) ? 0 : mL(Xb, lL.LVf4),
          vb = NL,
          Rb = SL(Gb) ? 0 : mL(Gb, lL.LVf4),
          db = NL;
        const bL = AL(Tb, lL.LVf4),
          LL = NL,
          QL = lL.LSZw(sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, qb, ub, cb, yb, Wb, Db, Ub, Zb, nb, vb, Rb, db, bL, LL, kb, ib, ab, lb, Nb);
        if (QL[2]) throw wL(QL[1]);
        return this.__wbg_ptr = QL[0], Cb.register(this, this.__wbg_ptr, this), this
      }
      QG(bb, Lb) {
        const Qb = fL(bb, lL.LVf4),
          Yb = NL,
          Vb = lL.askY(this.__wbg_ptr, Qb, Yb, Lb);
        if (Vb[3]) throw wL(Vb[2]);
        var Hb = Db(Vb[0], Vb[1]).slice();
        return lL.yAuU(Vb[0], 1 * Vb[1], 1), Hb
      }
      VG(bb) {
        lL.xwBE(this.__wbg_ptr, SL(bb) ? 16777215 : bb)
      }
      HG(bb) {
        return lL.OOqt(this.__wbg_ptr, bb) >>> 0
      }
      rG() {
        return lL.Ym0i(this.__wbg_ptr) >>> 0
      }
      SG() {
        const bb = lL.Y0hr(this.__wbg_ptr);
        if (bb[2]) throw wL(bb[1]);
        return 0 !== bb[0]
      }
      fG() {
        return lL.k4z0(this.__wbg_ptr) >>> 0
      }
      mG() {
        return lL.Ohrg(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Ab.prototype[Symbol.dispose] = Ab.prototype.free);
    class Fb {
      __destroy_into_raw() {
        const bb = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qb.unregister(this), bb
      }
      free() {
        const bb = this.__destroy_into_raw();
        lL.zrZX(bb, 0)
      }
      compute(bb, Lb, Qb, Yb) {
        var Vb = SL(Yb) ? 0 : FL(Yb, lL.LVf4, lL.cjrB),
          Hb = NL;
        const Sb = lL.raVl(this.__wbg_ptr, bb, SL(Lb) ? Number.MAX_SAFE_INTEGER : Lb | 0, Qb, Vb, Hb);
        if (Sb[2]) throw wL(Sb[1]);
        return Sb[0] >>> 0
      }
      WX(bb) {
        const Lb = FL(bb, lL.LVf4, lL.cjrB),
          Qb = NL;
        lL.Ijl6(this.__wbg_ptr, Lb, Qb)
      }
      bG() {
        return lL.I8f8(this.__wbg_ptr) >>> 0
      }
      LG() {
        return lL.MqIg(this.__wbg_ptr) >>> 0
      }
      AG(bb) {
        const Lb = lL.zCub(this.__wbg_ptr, bb);
        if (Lb[2]) throw wL(Lb[1]);
        return Lb[0] >>> 0
      }
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = rL(bb, lL.LVf4),
          rb = NL,
          fb = AL(Lb, lL.LVf4),
          mb = NL,
          Ab = fL(Qb, lL.LVf4),
          Fb = NL,
          wb = mL(Yb, lL.LVf4),
          Xb = NL,
          Gb = lL.sE6O(Sb, rb, fb, mb, Ab, Fb, wb, Xb, Vb, Hb);
        if (Gb[2]) throw wL(Gb[1]);
        return this.__wbg_ptr = Gb[0], qb.register(this, this.__wbg_ptr, this), this
      }
      rG() {
        return lL.IrEO(this.__wbg_ptr) >>> 0
      }
      SG() {
        const bb = lL.Gf1m(this.__wbg_ptr);
        if (bb[2]) throw wL(bb[1]);
        return 0 !== bb[0]
      }
      fG() {
        return lL.kFFx(this.__wbg_ptr) >>> 0
      }
    }

    function wb() {
      const bb = lL.Ynn7();
      var Lb = Wb(bb[0], bb[1]).slice();
      return lL.yAuU(bb[0], 4 * bb[1], 4), Lb
    }

    function Xb(bb, Lb) {
      let Qb, Yb;
      try {
        const Vb = rL(bb, lL.LVf4),
          Hb = NL,
          Sb = FL(Lb, lL.LVf4, lL.cjrB),
          rb = NL,
          fb = lL.Sr8n(Vb, Hb, Sb, rb);
        return Qb = fb[0], Yb = fb[1], vb(fb[0], fb[1])
      } finally {
        lL.yAuU(Qb, Yb, 1)
      }
    }

    function Gb() {
      const bb = lL.oWl2();
      var Lb = Wb(bb[0], bb[1]).slice();
      return lL.yAuU(bb[0], 4 * bb[1], 4), Lb
    }

    function Tb(bb) {
      return 0 !== lL.iRtn(bb)
    }

    function kb(bb, Lb) {
      const Qb = FL(bb, lL.LVf4, lL.cjrB),
        Yb = NL,
        Vb = lL.ca0t(Qb, Yb, Lb);
      if (Vb[1]) throw wL(Vb[0])
    }

    function ib() {
      lL.FDrr()
    }

    function ab() {
      return lL.am28() >>> 0
    }

    function lb(bb) {
      return 0 !== lL.CNQK(bb)
    }

    function Nb(bb) {
      return 0 !== lL.WtKT(bb)
    }

    function sb(bb) {
      lL.wTaU(bb)
    }

    function xb() {
      return lL.wkcv() >>> 0
    }

    function zb() {
      return lL.HACA() >>> 0
    }

    function Pb() {
      return 0 !== lL.TZTd()
    }

    function gb() {
      const bb = lL.UNS4();
      var Lb = Wb(bb[0], bb[1]).slice();
      return lL.yAuU(bb[0], 4 * bb[1], 4), Lb
    }

    function Jb() {
      const bb = lL.LK6G();
      var Lb = Wb(bb[0], bb[1]).slice();
      return lL.yAuU(bb[0], 4 * bb[1], 4), Lb
    }

    function eb() {
      const bb = lL.SYLH();
      var Lb = Wb(bb[0], bb[1]).slice();
      return lL.yAuU(bb[0], 4 * bb[1], 4), Lb
    }

    function Kb() {
      return lL.Ah12() >>> 0
    }

    function pb() {
      lL.lSlN()
    }

    function Mb() {
      let bb, Lb;
      try {
        const Qb = lL.LYUu();
        return bb = Qb[0], Lb = Qb[1], vb(Qb[0], Qb[1])
      } finally {
        lL.yAuU(bb, Lb, 1)
      }
    }

    function ob(bb) {
      lL.eKat(ub(bb))
    }

    function jb() {
      return {
        __proto__: null,
        nolJ: {
          __proto__: null,
          pRBG: function(bb, Lb) {
            return ub(Error(vb(bb, Lb)))
          },
          IiFZ: function(bb, Lb) {
            throw new Error(vb(bb, Lb))
          },
          ifkH: function(bb) {
            YL(bb).call()
          },
          cyDt: function(bb, Lb) {
            console.error(vb(bb, Lb))
          },
          S8wa: function() {
            return performance.now()
          },
          UqZE: function(bb) {
            wL(bb)
          }
        }
      }
    }
    Symbol.dispose && (Fb.prototype[Symbol.dispose] = Fb.prototype.free);
    const Ib = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((bb => lL.tbzr(bb, 1))),
      Eb = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((bb => lL.MDdx(bb, 1))),
      Ob = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((bb => lL.fsxg(bb, 1))),
      Bb = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((bb => lL.Hnvn(bb, 1))),
      hb = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((bb => lL.oMQ4(bb, 1))),
      tb = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((bb => lL.oHNU(bb, 1))),
      Cb = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((bb => lL.UK8M(bb, 1))),
      qb = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((bb => lL.zrZX(bb, 1)));

    function ub(bb) {
      HL === VL.length && VL.push(VL.length + 1);
      const Lb = HL;
      return HL = VL[Lb], VL[Lb] = bb, Lb
    }

    function cb(bb, Lb) {
      if (!(bb instanceof Lb)) throw new Error(`expected instance of ${Lb.name}`)
    }

    function yb(bb, Lb) {
      return bb >>>= 0, Zb().subarray(bb / 8, bb / 8 + Lb)
    }

    function Wb(bb, Lb) {
      return bb >>>= 0, bL().subarray(bb / 4, bb / 4 + Lb)
    }

    function Db(bb, Lb) {
      return bb >>>= 0, QL().subarray(bb / 1, bb / 1 + Lb)
    }
    let Ub = null;

    function Zb() {
      return null !== Ub && 0 !== Ub.byteLength || (Ub = new Float64Array(lL.memory.buffer)), Ub
    }
    let nb = null;

    function vb(bb, Lb) {
      return function(bb, Lb) {
        TL += Lb, TL >= GL && (XL = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), XL.decode(), TL = Lb);
        return XL.decode(QL().subarray(bb, bb + Lb))
      }(bb >>> 0, Lb)
    }
    let Rb = null;
    let db = null;

    function bL() {
      return null !== db && 0 !== db.byteLength || (db = new Uint32Array(lL.memory.buffer)), db
    }
    let LL = null;

    function QL() {
      return null !== LL && 0 !== LL.byteLength || (LL = new Uint8Array(lL.memory.buffer)), LL
    }

    function YL(bb) {
      return VL[bb]
    }
    let VL = new Array(1024).fill(void 0);
    VL.push(void 0, null, !0, !1);
    let HL = VL.length;

    function SL(bb) {
      return void 0 === bb || null === bb
    }

    function rL(bb, Lb) {
      const Qb = Lb(2 * bb.length, 2) >>> 0;
      return (null !== Rb && 0 !== Rb.byteLength || (Rb = new Uint16Array(lL.memory.buffer)), Rb).set(bb, Qb / 2), NL = bb.length, Qb
    }

    function fL(bb, Lb) {
      const Qb = Lb(4 * bb.length, 4) >>> 0;
      return bL().set(bb, Qb / 4), NL = bb.length, Qb
    }

    function mL(bb, Lb) {
      const Qb = Lb(1 * bb.length, 1) >>> 0;
      return QL().set(bb, Qb / 1), NL = bb.length, Qb
    }

    function AL(bb, Lb) {
      const Qb = Lb(8 * bb.length, 8) >>> 0;
      return Zb().set(bb, Qb / 8), NL = bb.length, Qb
    }

    function FL(bb, Lb, Qb) {
      if (void 0 === Qb) {
        const Qb = kL.encode(bb),
          Yb = Lb(Qb.length, 1) >>> 0;
        return QL().subarray(Yb, Yb + Qb.length).set(Qb), NL = Qb.length, Yb
      }
      let Yb = bb.length,
        Vb = Lb(Yb, 1) >>> 0;
      const Hb = QL();
      let Sb = 0;
      for (; Sb < Yb; Sb++) {
        const Lb = bb.charCodeAt(Sb);
        if (Lb > 127) break;
        Hb[Vb + Sb] = Lb
      }
      if (Sb !== Yb) {
        0 !== Sb && (bb = bb.slice(Sb)), Vb = Qb(Vb, Yb, Yb = Sb + 3 * bb.length, 1) >>> 0;
        const Lb = QL().subarray(Vb + Sb, Vb + Yb);
        Sb += kL.encodeInto(bb, Lb).written, Vb = Qb(Vb, Yb, Sb, 1) >>> 0
      }
      return NL = Sb, Vb
    }

    function wL(bb) {
      const Lb = YL(bb);
      return function(bb) {
        bb < 1028 || (VL[bb] = HL, HL = bb)
      }(bb), Lb
    }
    let XL = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    XL.decode();
    const GL = 2146435072;
    let TL = 0;
    const kL = new TextEncoder;
    "encodeInto" in kL || (kL.encodeInto = function(bb, Lb) {
      const Qb = kL.encode(bb);
      return Lb.set(Qb), {
        read: bb.length,
        written: Qb.length
      }
    });
    let iL, aL, lL, NL = 0;

    function sL(bb, Lb) {
      return aL = bb, lL = bb.exports, iL = Lb, Ub = null, nb = null, Rb = null, db = null, LL = null, lL.DVkd(), lL
    }

    function xL(bb) {
      if (void 0 !== lL) return lL;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module: bb
      } = bb) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Lb = jb();
      bb instanceof WebAssembly.Module || (bb = new WebAssembly.Module(bb));
      return sL(new WebAssembly.Instance(bb, Lb), bb)
    }
    async function zL(bb) {
      if (void 0 !== lL) return lL;
      void 0 !== bb && (Object.getPrototypeOf(bb) === Object.prototype ? ({
        module_or_path: bb
      } = bb) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Lb = jb();
      ("string" === typeof bb || "function" === typeof Request && bb instanceof Request || "function" === typeof URL && bb instanceof URL) && (bb = fetch(bb));
      const {
        instance: Qb,
        module: Yb
      } = await async function(bb, Lb) {
        if ("function" === typeof Response && bb instanceof Response) {
          if (!bb.ok) throw new Error(`failed to fetch Wasm: ${bb.status} ${bb.statusText} fetching '${bb.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(bb, Lb)
          } catch (Qb) {
            if (! function(bb) {
                switch (bb) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(bb.type) || "application/wasm" === bb.headers.get("Content-Type")) throw Qb;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Qb)
          }
          const Yb = await bb.arrayBuffer();
          return await WebAssembly.instantiate(Yb, Lb)
        } {
          const Qb = await WebAssembly.instantiate(bb, Lb);
          return Qb instanceof WebAssembly.Instance ? {
            instance: Qb,
            module: bb
          } : Qb
        }
      }(await bb, Lb);
      return sL(Qb, Yb)
    }
  },
  39122: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      e: () => rb,
      h: () => fb
    });
    var Yb = Qb(39124),
      Vb = Qb(2975),
      Hb = Qb(39127);
    const Sb = {
      name: Vb.c,
      url: () => new Qb.U(Qb(39137)),
      init: Yb.default,
      bindings: Yb
    };

    function rb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb,
        Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb,
        Qb = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Hb.s)(bb, Lb, Qb)
    }

    function fb(bb) {
      return (0, Vb.L)((() => bb), Yb, Sb)
    }
  },
  39114: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return new Error(`${bb}: ${Lb instanceof Error?`${Lb.name}: ${Lb.message}`:String(Lb)}`, {
        cause: Lb
      })
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  39112: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      e: () => fb
    });
    var Yb = Qb(2979),
      Vb = Qb(8640),
      Hb = Qb(39114);

    function Sb() {
      return new URL(new Qb.U(Qb(39116)).href, globalThis.location?.href).href
    }
    let rb = null;

    function fb() {
      return rb ??= (async () => (0, Yb.F)(new URL(Sb()), (0, Vb.c)("bloxd_wasm_textures", "optional")))().catch((bb => {
        throw (0, Hb.d)((0, Yb.J)(bb), bb)
      })), rb
    }
  },
  39099: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Hb,
      f: () => fb,
      j: () => Sb,
      l: () => Vb
    });
    const Yb = /^alloc_failed (\d+) bytes$/;

    function Vb(bb, Lb) {
      return Hb(bb, Lb) ? `trap=alloc_failed ${Lb} bytes` : `trap=${bb}`
    }

    function Hb(bb, Lb) {
      return "unreachable" === bb && Lb > 0
    }

    function Sb(bb, Lb, Qb) {
      const Yb = function(bb) {
        return bb instanceof WebAssembly.RuntimeError ? /unreachable/i.test(bb.message) ? "unreachable" : /out of bounds/i.test(bb.message) ? "out_of_bounds" : "runtime_error" : (bb instanceof RangeError || bb instanceof Error && "InternalError" === bb.name) && /call stack|recursion/i.test(bb.message) ? "stack_overflow" : "js_error"
      }(bb);
      if ("unreachable" !== Yb) return {
        kind: Yb,
        panic: null,
        refusedBytes: 0
      };
      const Vb = Lb(),
        Hb = Qb();
      return {
        kind: Yb,
        panic: Hb > 0 ? null : Vb,
        refusedBytes: Hb
      }
    }
    const rb = 300;

    function fb(bb) {
      return bb.replace(/\s*\n\s*/g, " / ").slice(0, rb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);