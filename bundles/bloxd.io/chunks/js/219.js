export const id = 219;
export const ids = [218, 219];
export const modules = {
  35284: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CAPPED_COUNTS_VISIT_CAP: () => Kt,
      reportCappedWasmFailure: () => Qt,
      reportUncappedWasmFailure: () => Dt,
      reportWasmCrash: () => qt,
      reportWasmFailure: () => Wt
    });
    var dt = bt(1908);

    function qt(tt) {
      (0, dt.reportClientError)("wasm_load", tt.message, tt.code)
    }
    const Kt = dt.MAX_ERRORS_PER_VISIT - 4;

    function Wt(tt, jt, bt, qt) {
      (0, dt.reportClientError)(tt, jt, bt, !1, dt.MAX_ERRORS_PER_VISIT, {
        context: qt
      })
    }

    function Dt(tt, jt, bt, qt) {
      (0, dt.reportClientError)(tt, jt, bt, !1, 1 / 0, {
        context: qt
      })
    }

    function Qt(tt, jt, bt, qt) {
      (0, dt.reportClientError)(tt, jt, bt, !1, Kt, {
        context: qt
      })
    }
  },
  37532: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Bt,
      e: () => vt,
      g: () => Ot,
      i: () => Yt
    });
    var dt = bt(37552),
      qt = bt(2395),
      Kt = bt(37564),
      Wt = bt(2404),
      Dt = bt(35284),
      Qt = bt(4035),
      Ct = bt(4451),
      Jt = bt(4448),
      Vt = bt(37536),
      pt = bt(1908),
      It = bt(37544),
      Tt = bt(37546),
      nt = bt(2390);
    let ot = !1;
    const rt = 40;
    var it = bt(307),
      Rt = bt(4841);
    const zt = "bloxdWasmFailureReported";

    function lt() {
      return "undefined" === typeof WebAssembly
    }

    function Bt() {
      return (0, dt.h)()
    }

    function Yt() {
      if (lt()) return "this browser has no WebAssembly";
      const tt = (0, qt.s)();
      return "compile" === tt || "instantiate" === tt ? `the core wasm didn't load here (${(0,qt.l)()})` : null
    }
    async function Nt(tt) {
      return await (0, it.n)(), await (0, Kt.f)(Kt.d, void 0, tt)
    }

    function vt() {
      lt() || (0, Rt.f)((() => {
        Nt()
      }))
    }

    function Ot() {
      if (lt()) return async () => ((0, Qt.g)("unsupported", 0), St("unsupported", "This browser has no WebAssembly"), !1);
      const tt = {
        reloadFailedDownload: !0
      };
      return Nt(tt), async () => {
        var jt;
        const bt = performance.now();
        await Nt(tt);
        const dt = (performance.now() - bt) / 1e3;
        if ((0, qt.S)()) return (0, Qt.g)("ready", dt), ot || (ot = !0, (0, qt.X)((() => {
          if ("call" !== (0, qt.s)()) return;
          const tt = (0, qt.p)(),
            jt = (0, Vt.j)(tt, qt.I, qt.ib),
            bt = (0, qt.x)().buffer.byteLength,
            dt = (0, Vt.f)(jt.kind, jt.refusedBytes),
            Kt = dt ? "alloc_failed" : jt.kind,
            Wt = (0, It.k)(bt),
            Dt = dt ? `_r${Math.floor(Math.log2(jt.refusedBytes))}` : "",
            Qt = (0, nt.b)();
          null === Qt && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const Ct = new Error((0, Tt.d)(tt, bt, jt));
          if (tt instanceof Error && void 0 !== tt.stack) {
            const jt = tt.stack.split("\n"),
              bt = jt.length > rt ? [...jt.slice(0, rt / 2), ...jt.slice(-rt / 2)] : jt;
            Ct.stack = bt.join("\n")
          }(0, pt.reportClientError)("wasm_load", Ct, `wasm_call_${Kt}_${null!==Qt&&void 0!==Qt?Qt:"unnamed"}_m${Wt}${Dt}`)
        }))), (0, Wt.Q)(Kt.d.url()) && (0, Dt.reportCappedWasmFailure)("wasm_load", Ct.b.message, Ct.b.code), !0;
        const it = Jt.d[null !== (jt = (0, qt.s)()) && void 0 !== jt ? jt : "call"];
        return (0, Qt.g)(it, dt), St(it, (0, qt.l)()), !1
      }
    }

    function St(tt, jt) {
      (0, Jt.l)(zt, `Bloxd wasm ${tt}, so the game can't start: ${jt}`, jt, tt)
    }
  },
  37581: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bloxd_wasm_bg.435ee98d1c3dd8a5a730.wasm"
  },
  37561: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bloxd_wasm_textures_bg.583021d0c459b59f02ed.wasm"
  },
  37571: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      qt: () => dt,
      EnvelopeKind: () => qt,
      td: () => Kt,
      PhysicsEngine: () => Wt,
      pq: () => Dt,
      HD: () => Qt,
      FD: () => Ct,
      Za: () => Jt,
      HQ: () => Vt,
      PQ: () => pt,
      XQ: () => It,
      EC: () => Tt,
      LC: () => nt,
      AC: () => ot,
      default: () => Yj,
      initSync: () => Bj,
      SJ: () => rt,
      MJ: () => it,
      HJ: () => Rt,
      cJ: () => zt,
      sJ: () => lt,
      mJ: () => Bt,
      eJ: () => Yt,
      UJ: () => Nt,
      GJ: () => vt,
      xJ: () => Ot,
      hJ: () => St,
      ZJ: () => Mt,
      PJ: () => Ht,
      uJ: () => ct,
      gJ: () => st
    });
    class dt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, et.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Rj.Ww4y(tt, 0)
      }
      XJ() {
        const tt = Rj.CmnR(this.__wbg_ptr);
        if (tt[2]) throw pj(tt[1]);
        return tt[0] >>> 0
      }
      EJ() {
        return Rj.IdCD(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const tt = Rj.GDBO();
        return this.__wbg_ptr = tt, et.register(this, this.__wbg_ptr, this), this
      }
      FJ() {
        return Rj.vqQD(this.__wbg_ptr) >>> 0
      }
      yJ(tt) {
        const jt = Rj.drtT(this.__wbg_ptr, tt);
        if (jt[2]) throw pj(jt[1]);
        return jt[0] >>> 0
      }
      LJ(tt) {
        const jt = Rj.B0l8(this.__wbg_ptr, tt);
        if (jt[2]) throw pj(jt[1]);
        return jt[0] >>> 0
      }
    }
    Symbol.dispose && (dt.prototype[Symbol.dispose] = dt.prototype.free);
    const qt = Object.freeze({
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
    class Kt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ut.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Rj.M9lq(tt, 0)
      }
      wJ(tt, jt) {
        const bt = Rj.MKTg(this.__wbg_ptr, tt, jt);
        if (bt[2]) throw pj(bt[1]);
        return bt[0] >>> 0
      }
      AJ(tt) {
        const jt = Rj.rYMV(this.__wbg_ptr, tt);
        if (jt[2]) throw pj(jt[1]);
        return jt[0] >>> 0
      }
      tV() {
        Rj.Bs45(this.__wbg_ptr)
      }
      static jV() {
        return Rj.jBBi() >>> 0
      }
      bV() {
        return Rj.zqZX(this.__wbg_ptr) >>> 0
      }
      dV() {
        const tt = Rj.CczS(this.__wbg_ptr);
        return 0 === tt[0] ? void 0 : tt[1]
      }
      qV() {
        return Rj.FCiC(this.__wbg_ptr) >>> 0
      }
      KV() {
        return Rj.F75z(this.__wbg_ptr) >>> 0
      }
      static fJ() {
        return Rj.O6LI() >>> 0
      }
      constructor() {
        const tt = Rj.iIWK();
        return this.__wbg_ptr = tt, Ut.register(this, this.__wbg_ptr, this), this
      }
      WV() {
        return Rj.RRlV(this.__wbg_ptr) >>> 0
      }
      DV() {
        return Rj.r9FS(this.__wbg_ptr) >>> 0
      }
      aV() {
        return Rj.atpE(this.__wbg_ptr) >>> 0
      }
      kJ(tt) {
        return Rj.NnB5(this.__wbg_ptr, tt) >>> 0
      }
      reserve(tt, jt) {
        const bt = Rj.VEDM(this.__wbg_ptr, tt, jt);
        if (bt[1]) throw pj(bt[0])
      }
      JV(tt, jt) {
        const bt = Qj(tt, Rj.m3Yt),
          dt = zj;
        Rj.mreE(this.__wbg_ptr, bt, dt, jt)
      }
      text() {
        let tt, jt;
        try {
          const bt = Rj.DENX(this.__wbg_ptr);
          return tt = bt[0], jt = bt[1], wt(bt[0], bt[1])
        } finally {
          Rj.ieDv(tt, jt, 1)
        }
      }
    }
    Symbol.dispose && (Kt.prototype[Symbol.dispose] = Kt.prototype.free);
    class Wt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Gt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Rj.izlD(tt, 0)
      }
      pV(tt, jt) {
        Xt(jt, dt);
        const bt = Rj.rAje(this.__wbg_ptr, tt, jt.__wbg_ptr);
        if (bt[2]) throw pj(bt[1]);
        return bt[0] >>> 0
      }
      IV() {
        const tt = Rj.KGlJ(this.__wbg_ptr);
        if (tt[1]) throw pj(tt[0])
      }
      rV(tt, jt, bt, dt, qt, Kt, Wt, Qt, Ct, Jt, Vt) {
        Xt(tt, Dt);
        const pt = Rj.TfLh(this.__wbg_ptr, tt.__wbg_ptr, jt, bt, dt, qt, Kt, Wt, Qt, Ct, Jt, Vt);
        if (pt[2]) throw pj(pt[1]);
        return pt[0]
      }
      iV() {
        const tt = Rj.FQCY(this.__wbg_ptr);
        var jt = Et(tt[0], tt[1]).slice();
        return Rj.ieDv(tt[0], 8 * tt[1], 8), jt
      }
      RV() {
        return Rj.bJ9k(this.__wbg_ptr) >>> 0
      }
      zV() {
        return Rj.hY0a(this.__wbg_ptr) >>> 0
      }
      lV() {
        return Rj.KgXx(this.__wbg_ptr) >>> 0
      }
      constructor(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        const Qt = Rj.MSYL(tt, jt, bt, dt, qt, Kt, Wt, Dt);
        if (Qt[2]) throw pj(Qt[1]);
        return this.__wbg_ptr = Qt[0], Gt.register(this, this.__wbg_ptr, this), this
      }
      NV(tt) {
        Xt(tt, dt);
        const jt = Rj.xut4(this.__wbg_ptr, tt.__wbg_ptr);
        if (jt[2]) throw pj(jt[1]);
        return jt[0] >>> 0
      }
      vV(tt) {
        const jt = Rj.w3RW(this.__wbg_ptr, tt);
        if (jt[1]) throw pj(jt[0])
      }
      OV() {
        return Rj.yAvh(this.__wbg_ptr) >>> 0
      }
      resume(tt, jt) {
        Xt(tt, Dt), Xt(jt, dt);
        const bt = Rj.vPJb(this.__wbg_ptr, tt.__wbg_ptr, jt.__wbg_ptr);
        if (bt[2]) throw pj(bt[1]);
        return bt[0] >>> 0
      }
      sV(tt) {
        const jt = Rj.jn38(this.__wbg_ptr, tt);
        if (jt[1]) throw pj(jt[0])
      }
      UV(tt, jt) {
        Xt(jt, dt);
        const bt = Rj.sYOU(this.__wbg_ptr, tt, jt.__wbg_ptr);
        if (bt[1]) throw pj(bt[0])
      }
      hV(tt) {
        const jt = Jj(tt, Rj.m3Yt),
          bt = zj,
          dt = Rj.EHqX(this.__wbg_ptr, jt, bt);
        if (dt[1]) throw pj(dt[0])
      }
      nV(tt, jt, bt, dt, qt, Kt) {
        const Wt = Rj.aCgM(this.__wbg_ptr, tt, jt, bt, dt, qt, Kt);
        if (Wt[1]) throw pj(Wt[0])
      }
      oV(tt, jt, bt, dt) {
        const qt = Qj(tt, Rj.m3Yt),
          Kt = zj,
          Wt = Jj(jt, Rj.m3Yt),
          Dt = zj,
          Qt = Jj(bt, Rj.m3Yt),
          Ct = zj,
          Jt = Jj(dt, Rj.m3Yt),
          Vt = zj,
          pt = Rj.l9Cd(this.__wbg_ptr, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt);
        if (pt[1]) throw pj(pt[0])
      }
      PV(tt, jt) {
        Xt(jt, dt);
        const bt = Rj.Ycxw(this.__wbg_ptr, tt, jt.__wbg_ptr);
        if (bt[1]) throw pj(bt[0])
      }
      YV(tt, jt, bt) {
        const dt = Rj.MMCO(this.__wbg_ptr, tt, jt, bt);
        if (dt[1]) throw pj(dt[0])
      }
      gV(tt, jt, bt, dt, qt, Kt, Wt, Qt, Ct, Jt) {
        Xt(tt, Dt);
        return Rj.YpPO(this.__wbg_ptr, tt.__wbg_ptr, jt, bt, dt, qt, Kt, Wt, Qt, Ct, Jt)
      }
    }
    Symbol.dispose && (Wt.prototype[Symbol.dispose] = Wt.prototype.free);
    class Dt {
      static __wrap(tt) {
        const jt = Object.create(Dt.prototype);
        return jt.__wbg_ptr = tt, xt.register(jt, jt.__wbg_ptr, jt), jt
      }
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, xt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Rj.gOab(tt, 0)
      }
      EV(tt) {
        const jt = Rj.nih1(this.__wbg_ptr, tt);
        if (jt[2]) throw pj(jt[1]);
        return jt[0] >>> 0
      }
      FV(tt, jt, bt) {
        return Rj.bu8z(this.__wbg_ptr, tt, jt, bt)
      }
      yV(tt, jt, bt) {
        return Rj.CaoM(this.__wbg_ptr, tt, jt, bt) >>> 0
      }
      LV(tt, jt, bt, dt) {
        return 0 !== Rj.hfAg(this.__wbg_ptr, tt, jt, bt, dt)
      }
      kV() {
        Rj.CZV3(this.__wbg_ptr)
      }
      fV(tt) {
        const jt = Rj.aTqP(this.__wbg_ptr, tt);
        if (jt[3]) throw pj(jt[2]);
        var bt = yt(jt[0], jt[1]).slice();
        return Rj.ieDv(jt[0], 1 * jt[1], 1), bt
      }
      evict(tt, jt) {
        return Rj.a3nB(this.__wbg_ptr, tt, jt) >>> 0
      }
      wV() {
        Rj.iKCH(this.__wbg_ptr)
      }
      AV(tt, jt, bt) {
        Rj.ZFGi(this.__wbg_ptr, tt, jt, bt)
      }
      tp(tt) {
        const jt = Rj.O4CM(this.__wbg_ptr, tt);
        if (jt[1]) throw pj(jt[0])
      }
      jp() {
        return Rj.fJK2(this.__wbg_ptr) >>> 0
      }
      bp() {
        return Rj.yttX(this.__wbg_ptr) >>> 0
      }
      dp(tt, jt, bt) {
        Rj.Kc9e(this.__wbg_ptr, tt, jt, bt)
      }
      qp(tt, jt, bt) {
        Rj.n3vR(this.__wbg_ptr, tt, jt, bt)
      }
      Kp() {
        return Rj.iCXt(this.__wbg_ptr) >>> 0
      }
      Wp() {
        return Rj.IqQ6(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const tt = Rj.nW4R();
        return this.__wbg_ptr = tt, xt.register(this, this.__wbg_ptr, this), this
      }
      static Dp() {
        const tt = Rj.siK8();
        return Dt.__wrap(tt)
      }
      ap() {
        return Rj.sVIx(this.__wbg_ptr) >>> 0
      }
      Qp() {
        return Rj.eRsv(this.__wbg_ptr) >>> 0
      }
      Cp(tt, jt, bt, dt) {
        const qt = Rj.fq0B(this.__wbg_ptr, tt, jt, bt, dt);
        if (qt[1]) throw pj(qt[0])
      }
      Jp() {
        return Rj.DQzL(this.__wbg_ptr) >>> 0
      }
      Vp() {
        return Rj.qa0P(this.__wbg_ptr) >>> 0
      }
      Ip(tt, jt, bt, dt) {
        Rj.jKwp(this.__wbg_ptr, tt, jt, bt, dt)
      }
      Tp(tt) {
        Rj.dhAr(this.__wbg_ptr, tt)
      }
      rp(tt, jt, bt, dt, qt) {
        const Kt = Cj(jt, Rj.m3Yt),
          Wt = zj,
          Dt = Qj(bt, Rj.m3Yt),
          Qt = zj,
          Ct = Jj(dt, Rj.m3Yt),
          Jt = zj,
          Vt = Rj.CVnP(this.__wbg_ptr, tt, Kt, Wt, Dt, Qt, Ct, Jt, qt);
        if (Vt[1]) throw pj(Vt[0])
      }
      np(tt, jt, bt, dt) {
        const qt = Cj(tt, Rj.m3Yt),
          Kt = zj,
          Wt = Qj(jt, Rj.m3Yt),
          Dt = zj,
          Qt = Jj(bt, Rj.m3Yt),
          Ct = zj,
          Jt = Cj(dt, Rj.m3Yt),
          Vt = zj,
          pt = Rj.GhVq(this.__wbg_ptr, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt);
        if (pt[1]) throw pj(pt[0])
      }
      Bp(tt) {
        const jt = Cj(tt, Rj.m3Yt),
          bt = zj,
          dt = Rj.oEo2(this.__wbg_ptr, jt, bt);
        if (dt[1]) throw pj(dt[0])
      }
      Yp() {
        return Rj.OQvS(this.__wbg_ptr) >>> 0
      }
      Np(tt) {
        const jt = Rj.VxWr(this.__wbg_ptr, tt);
        if (jt[2]) throw pj(jt[1]);
        return jt[0] >>> 0
      }
      steer() {
        return Rj.tJ4r(this.__wbg_ptr) >>> 0
      }
      vp() {
        const tt = Rj.MiYh(this.__wbg_ptr);
        var jt = Et(tt[0], tt[1]).slice();
        return Rj.ieDv(tt[0], 8 * tt[1], 8), jt
      }
      Op() {
        return Rj.O3gv(this.__wbg_ptr) >>> 0
      }
      MV() {
        const tt = Rj.ZVCM(this.__wbg_ptr);
        var jt, bt, dt = (jt = tt[0], bt = tt[1], jt >>>= 0, (null !== ft && 0 !== ft.byteLength || (ft = new Int32Array(Rj.memory.buffer)), ft).subarray(jt / 4, jt / 4 + bt)).slice();
        return Rj.ieDv(tt[0], 4 * tt[1], 4), dt
      }
    }
    Symbol.dispose && (Dt.prototype[Symbol.dispose] = Dt.prototype.free);
    class Qt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ht.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Rj.cxbF(tt, 0)
      }
      IJ(tt) {
        const jt = Qj(tt, Rj.m3Yt),
          bt = zj,
          dt = Rj.qbZ9(this.__wbg_ptr, jt, bt);
        if (dt[1]) throw pj(dt[0])
      }
      Sp() {
        return Rj.v15c(this.__wbg_ptr) >>> 0
      }
      Mp() {
        return Rj.xpnH(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const tt = Rj.fkn0();
        return this.__wbg_ptr = tt, ht.register(this, this.__wbg_ptr, this), this
      }
      run(tt, jt) {
        Xt(tt, Dt);
        const bt = Rj.KmrZ(this.__wbg_ptr, tt.__wbg_ptr, jt);
        if (bt[2]) throw pj(bt[1]);
        return bt[0] >>> 0
      }
      Hp(tt) {
        const jt = Qj(tt, Rj.m3Yt),
          bt = zj;
        Rj.zPV6(this.__wbg_ptr, jt, bt)
      }
      cp(tt) {
        const jt = Qj(tt, Rj.m3Yt),
          bt = zj;
        Rj.AC44(this.__wbg_ptr, jt, bt)
      }
    }
    Symbol.dispose && (Qt.prototype[Symbol.dispose] = Qt.prototype.free);
    class Ct {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Zt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Rj.EDA0(tt, 0)
      }
      mp(tt, jt) {
        const bt = Cj(tt, Rj.m3Yt),
          dt = zj;
        return Rj.IyG0(this.__wbg_ptr, bt, dt, jt) >>> 0
      }
      Up(tt, jt, bt) {
        Xt(tt, Dt);
        const dt = Cj(bt, Rj.m3Yt),
          qt = zj,
          Kt = Rj.IOA4(this.__wbg_ptr, tt.__wbg_ptr, jt, dt, qt);
        if (Kt[2]) throw pj(Kt[1]);
        return Kt[0] >>> 0
      }
      sp(tt) {
        return Rj.O4Fp(this.__wbg_ptr, tt) >>> 0
      }
      constructor() {
        const tt = Rj.mCLu();
        return this.__wbg_ptr = tt, Zt.register(this, this.__wbg_ptr, this), this
      }
      scan(tt, jt) {
        Xt(tt, Dt);
        const bt = Rj.wNly(this.__wbg_ptr, tt.__wbg_ptr, jt);
        if (bt[2]) throw pj(bt[1]);
        return bt[0] >>> 0
      }
      hp(tt) {
        const jt = Cj(tt, Rj.m3Yt),
          bt = zj;
        Rj.Yy0A(this.__wbg_ptr, jt, bt)
      }
      xp() {
        return Rj.ifWQ(this.__wbg_ptr) >>> 0
      }
      Gp() {
        return Rj.QfbA(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Ct.prototype[Symbol.dispose] = Ct.prototype.free);
    class Jt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Pt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Rj.d8at(tt, 0)
      }
      Pp(tt) {
        const jt = Rj.f4wO(this.__wbg_ptr, tt);
        if (jt[2]) throw pj(jt[1]);
        return jt[0] >>> 0
      }
      compute(tt, jt, bt, dt) {
        var qt = Dj(dt) ? 0 : Vj(dt, Rj.m3Yt, Rj.rDMb),
          Kt = zj;
        const Wt = Rj.laMl(this.__wbg_ptr, tt, Dj(jt) ? Number.MAX_SAFE_INTEGER : jt | 0, bt, qt, Kt);
        if (Wt[2]) throw pj(Wt[1]);
        return Wt[0] >>> 0
      }
      Ep(tt) {
        const jt = Vj(tt, Rj.m3Yt, Rj.rDMb),
          bt = zj;
        Rj.dlCE(this.__wbg_ptr, jt, bt)
      }
      Fp() {
        return Rj.EDSV(this.__wbg_ptr)
      }
      yp(tt) {
        return Rj.XQCd(this.__wbg_ptr, tt) >>> 0
      }
      Lp() {
        return Rj.H6UY(this.__wbg_ptr) >>> 0
      }
      kp() {
        return Rj.iauT(this.__wbg_ptr) >>> 0
      }
      wp(tt, jt) {
        const bt = Rj.CWuY(this.__wbg_ptr, tt, jt);
        if (bt[1]) throw pj(bt[0])
      }
      Ap() {
        return Rj.zjxe(this.__wbg_ptr) >>> 0
      }
      tI() {
        return Rj.ta9v(this.__wbg_ptr) >>> 0
      }
      jI() {
        return Rj.p3oi(this.__wbg_ptr) >>> 0
      }
      Xp(tt, jt, bt) {
        const dt = Qj(tt, Rj.m3Yt),
          qt = zj,
          Kt = Qj(jt, Rj.m3Yt),
          Wt = zj,
          Dt = Rj.S5Qs(this.__wbg_ptr, dt, qt, Kt, Wt, bt);
        if (Dt[1]) throw pj(Dt[0])
      }
      dI() {
        return Rj.IfRC(this.__wbg_ptr) >>> 0
      }
      mesh(tt, jt, bt, dt, qt) {
        const Kt = Rj.pxN7(this.__wbg_ptr, tt, jt, bt, dt, qt);
        if (Kt[2]) throw pj(Kt[1]);
        return Kt[0] >>> 0
      }
      constructor(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt) {
        const lt = aj(tt, Rj.m3Yt),
          Bt = zj,
          Yt = Jj(jt, Rj.m3Yt),
          Nt = zj,
          vt = Qj(bt, Rj.m3Yt),
          Ot = zj,
          St = Cj(dt, Rj.m3Yt),
          Mt = zj,
          Ht = Cj(qt, Rj.m3Yt),
          ct = zj,
          st = Qj(Kt, Rj.m3Yt),
          mt = zj,
          et = Qj(Wt, Rj.m3Yt),
          Ut = zj,
          Gt = Jj(Dt, Rj.m3Yt),
          xt = zj,
          ht = Jj(Qt, Rj.m3Yt),
          Zt = zj,
          ut = Cj(Ct, Rj.m3Yt),
          gt = zj;
        var Xt = Dj(Jt) ? 0 : aj(Jt, Rj.m3Yt),
          Et = zj;
        const Ft = Qj(Vt, Rj.m3Yt),
          yt = zj,
          Lt = Cj(pt, Rj.m3Yt),
          kt = zj;
        var ft = Dj(It) ? 0 : Cj(It, Rj.m3Yt),
          wt = zj,
          At = Dj(Tt) ? 0 : Cj(Tt, Rj.m3Yt),
          tj = zj;
        const jj = Jj(nt, Rj.m3Yt),
          bj = zj,
          dj = Rj.SEDc(lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht, ct, st, mt, et, Ut, Gt, xt, ht, Zt, ut, gt, Xt, Et, Ft, yt, Lt, kt, ft, wt, At, tj, jj, bj, ot, rt, it, Rt, zt);
        if (dj[2]) throw pj(dj[1]);
        return this.__wbg_ptr = dj[0], Pt.register(this, this.__wbg_ptr, this), this
      }
      bI(tt, jt) {
        const bt = Qj(tt, Rj.m3Yt),
          dt = zj,
          qt = Rj.UCsR(this.__wbg_ptr, bt, dt, jt);
        if (qt[3]) throw pj(qt[2]);
        var Kt = yt(qt[0], qt[1]).slice();
        return Rj.ieDv(qt[0], 1 * qt[1], 1), Kt
      }
      qI(tt) {
        Rj.Qpeg(this.__wbg_ptr, Dj(tt) ? 16777215 : tt)
      }
      KI(tt) {
        return Rj.zpxi(this.__wbg_ptr, tt) >>> 0
      }
      DI() {
        return Rj.oYif(this.__wbg_ptr) >>> 0
      }
      WI() {
        const tt = Rj.Ei2p(this.__wbg_ptr);
        if (tt[2]) throw pj(tt[1]);
        return 0 !== tt[0]
      }
      aI() {
        return Rj.YVwe(this.__wbg_ptr) >>> 0
      }
      QI() {
        return Rj.uptD(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Jt.prototype[Symbol.dispose] = Jt.prototype.free);
    class Vt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ut.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Rj.rsVl(tt, 0)
      }
      compute(tt, jt, bt, dt) {
        var qt = Dj(dt) ? 0 : Vj(dt, Rj.m3Yt, Rj.rDMb),
          Kt = zj;
        const Wt = Rj.u8kK(this.__wbg_ptr, tt, Dj(jt) ? Number.MAX_SAFE_INTEGER : jt | 0, bt, qt, Kt);
        if (Wt[2]) throw pj(Wt[1]);
        return Wt[0] >>> 0
      }
      Ep(tt) {
        const jt = Vj(tt, Rj.m3Yt, Rj.rDMb),
          bt = zj;
        Rj.zEdD(this.__wbg_ptr, jt, bt)
      }
      tI() {
        return Rj.UByk(this.__wbg_ptr) >>> 0
      }
      jI() {
        return Rj.bUYf(this.__wbg_ptr) >>> 0
      }
      CI(tt) {
        const jt = Rj.vo2u(this.__wbg_ptr, tt);
        if (jt[2]) throw pj(jt[1]);
        return jt[0] >>> 0
      }
      constructor(tt, jt, bt, dt, qt, Kt) {
        const Wt = aj(tt, Rj.m3Yt),
          Dt = zj,
          Qt = Jj(jt, Rj.m3Yt),
          Ct = zj,
          Jt = Qj(bt, Rj.m3Yt),
          Vt = zj,
          pt = Cj(dt, Rj.m3Yt),
          It = zj,
          Tt = Rj.KidU(Wt, Dt, Qt, Ct, Jt, Vt, pt, It, qt, Kt);
        if (Tt[2]) throw pj(Tt[1]);
        return this.__wbg_ptr = Tt[0], ut.register(this, this.__wbg_ptr, this), this
      }
      DI() {
        return Rj.oO84(this.__wbg_ptr) >>> 0
      }
      WI() {
        const tt = Rj.UBuJ(this.__wbg_ptr);
        if (tt[2]) throw pj(tt[1]);
        return 0 !== tt[0]
      }
      aI() {
        return Rj.WBkv(this.__wbg_ptr) >>> 0
      }
    }

    function pt() {
      const tt = Rj.vKHY();
      var jt = Ft(tt[0], tt[1]).slice();
      return Rj.ieDv(tt[0], 4 * tt[1], 4), jt
    }

    function It(tt, jt) {
      let bt, dt;
      try {
        const qt = aj(tt, Rj.m3Yt),
          Kt = zj,
          Wt = Vj(jt, Rj.m3Yt, Rj.rDMb),
          Dt = zj,
          Qt = Rj.qcun(qt, Kt, Wt, Dt);
        return bt = Qt[0], dt = Qt[1], wt(Qt[0], Qt[1])
      } finally {
        Rj.ieDv(bt, dt, 1)
      }
    }

    function Tt() {
      const tt = Rj.sMHk();
      var jt = Ft(tt[0], tt[1]).slice();
      return Rj.ieDv(tt[0], 4 * tt[1], 4), jt
    }

    function nt(tt) {
      return 0 !== Rj.BesI(tt)
    }

    function ot(tt, jt) {
      const bt = Vj(tt, Rj.m3Yt, Rj.rDMb),
        dt = zj,
        qt = Rj.D0m5(bt, dt, jt);
      if (qt[1]) throw pj(qt[0])
    }

    function rt() {
      Rj.qapG()
    }

    function it() {
      return Rj.XgNA() >>> 0
    }

    function Rt(tt) {
      return 0 !== Rj.s5HJ(tt)
    }

    function zt(tt) {
      return 0 !== Rj.jiVi(tt)
    }

    function lt(tt) {
      Rj.temS(tt)
    }

    function Bt() {
      return Rj.ijYj() >>> 0
    }

    function Yt() {
      return Rj.Kn3z() >>> 0
    }

    function Nt() {
      return 0 !== Rj.lDwn()
    }

    function vt() {
      const tt = Rj.FNaa();
      var jt = Ft(tt[0], tt[1]).slice();
      return Rj.ieDv(tt[0], 4 * tt[1], 4), jt
    }

    function Ot() {
      const tt = Rj.KNR2();
      var jt = Ft(tt[0], tt[1]).slice();
      return Rj.ieDv(tt[0], 4 * tt[1], 4), jt
    }

    function St() {
      const tt = Rj.RRX9();
      var jt = Ft(tt[0], tt[1]).slice();
      return Rj.ieDv(tt[0], 4 * tt[1], 4), jt
    }

    function Mt() {
      return Rj.tjlx() >>> 0
    }

    function Ht() {
      Rj.B6hR()
    }

    function ct() {
      let tt, jt;
      try {
        const bt = Rj.d77T();
        return tt = bt[0], jt = bt[1], wt(bt[0], bt[1])
      } finally {
        Rj.ieDv(tt, jt, 1)
      }
    }

    function st(tt) {
      Rj.DnaM(gt(tt))
    }

    function mt() {
      return {
        __proto__: null,
        OPLA: {
          __proto__: null,
          Hsdm: function(tt, jt) {
            return gt(Error(wt(tt, jt)))
          },
          XWUR: function(tt, jt) {
            throw new Error(wt(tt, jt))
          },
          LcDp: function(tt) {
            qj(tt).call()
          },
          h6AC: function(tt, jt) {
            console.error(wt(tt, jt))
          },
          Zgit: function() {
            return performance.now()
          },
          GqO9: function(tt) {
            pj(tt)
          }
        }
      }
    }
    Symbol.dispose && (Vt.prototype[Symbol.dispose] = Vt.prototype.free);
    const et = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Rj.Ww4y(tt, 1))),
      Ut = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Rj.M9lq(tt, 1))),
      Gt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Rj.izlD(tt, 1))),
      xt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Rj.gOab(tt, 1))),
      ht = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Rj.cxbF(tt, 1))),
      Zt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Rj.EDA0(tt, 1))),
      Pt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Rj.d8at(tt, 1))),
      ut = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Rj.rsVl(tt, 1)));

    function gt(tt) {
      Wj === Kj.length && Kj.push(Kj.length + 1);
      const jt = Wj;
      return Wj = Kj[jt], Kj[jt] = tt, jt
    }

    function Xt(tt, jt) {
      if (!(tt instanceof jt)) throw new Error(`expected instance of ${jt.name}`)
    }

    function Et(tt, jt) {
      return tt >>>= 0, kt().subarray(tt / 8, tt / 8 + jt)
    }

    function Ft(tt, jt) {
      return tt >>>= 0, jj().subarray(tt / 4, tt / 4 + jt)
    }

    function yt(tt, jt) {
      return tt >>>= 0, dj().subarray(tt / 1, tt / 1 + jt)
    }
    let Lt = null;

    function kt() {
      return null !== Lt && 0 !== Lt.byteLength || (Lt = new Float64Array(Rj.memory.buffer)), Lt
    }
    let ft = null;

    function wt(tt, jt) {
      return function(tt, jt) {
        nj += jt, nj >= Tj && (Ij = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ij.decode(), nj = jt);
        return Ij.decode(dj().subarray(tt, tt + jt))
      }(tt >>> 0, jt)
    }
    let At = null;
    let tj = null;

    function jj() {
      return null !== tj && 0 !== tj.byteLength || (tj = new Uint32Array(Rj.memory.buffer)), tj
    }
    let bj = null;

    function dj() {
      return null !== bj && 0 !== bj.byteLength || (bj = new Uint8Array(Rj.memory.buffer)), bj
    }

    function qj(tt) {
      return Kj[tt]
    }
    let Kj = new Array(1024).fill(void 0);
    Kj.push(void 0, null, !0, !1);
    let Wj = Kj.length;

    function Dj(tt) {
      return void 0 === tt || null === tt
    }

    function aj(tt, jt) {
      const bt = jt(2 * tt.length, 2) >>> 0;
      return (null !== At && 0 !== At.byteLength || (At = new Uint16Array(Rj.memory.buffer)), At).set(tt, bt / 2), zj = tt.length, bt
    }

    function Qj(tt, jt) {
      const bt = jt(4 * tt.length, 4) >>> 0;
      return jj().set(tt, bt / 4), zj = tt.length, bt
    }

    function Cj(tt, jt) {
      const bt = jt(1 * tt.length, 1) >>> 0;
      return dj().set(tt, bt / 1), zj = tt.length, bt
    }

    function Jj(tt, jt) {
      const bt = jt(8 * tt.length, 8) >>> 0;
      return kt().set(tt, bt / 8), zj = tt.length, bt
    }

    function Vj(tt, jt, bt) {
      if (void 0 === bt) {
        const bt = oj.encode(tt),
          dt = jt(bt.length, 1) >>> 0;
        return dj().subarray(dt, dt + bt.length).set(bt), zj = bt.length, dt
      }
      let dt = tt.length,
        qt = jt(dt, 1) >>> 0;
      const Kt = dj();
      let Wt = 0;
      for (; Wt < dt; Wt++) {
        const jt = tt.charCodeAt(Wt);
        if (jt > 127) break;
        Kt[qt + Wt] = jt
      }
      if (Wt !== dt) {
        0 !== Wt && (tt = tt.slice(Wt)), qt = bt(qt, dt, dt = Wt + 3 * tt.length, 1) >>> 0;
        const jt = dj().subarray(qt + Wt, qt + dt);
        Wt += oj.encodeInto(tt, jt).written, qt = bt(qt, dt, Wt, 1) >>> 0
      }
      return zj = Wt, qt
    }

    function pj(tt) {
      const jt = qj(tt);
      return function(tt) {
        tt < 1028 || (Kj[tt] = Wj, Wj = tt)
      }(tt), jt
    }
    let Ij = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ij.decode();
    const Tj = 2146435072;
    let nj = 0;
    const oj = new TextEncoder;
    "encodeInto" in oj || (oj.encodeInto = function(tt, jt) {
      const bt = oj.encode(tt);
      return jt.set(bt), {
        read: tt.length,
        written: bt.length
      }
    });
    let rj, ij, Rj, zj = 0;

    function lj(tt, jt) {
      return ij = tt, Rj = tt.exports, rj = jt, Lt = null, ft = null, At = null, tj = null, bj = null, Rj.YS3a(), Rj
    }

    function Bj(tt) {
      if (void 0 !== Rj) return Rj;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const jt = mt();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return lj(new WebAssembly.Instance(tt, jt), tt)
    }
    async function Yj(tt) {
      if (void 0 !== Rj) return Rj;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const jt = mt();
      ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
      const {
        instance: bt,
        module: dt
      } = await async function(tt, jt) {
        if ("function" === typeof Response && tt instanceof Response) {
          if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(tt, jt)
          } catch (bt) {
            if (! function(tt) {
                switch (tt) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw bt;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", bt)
          }
          const dt = await tt.arrayBuffer();
          return await WebAssembly.instantiate(dt, jt)
        } {
          const bt = await WebAssembly.instantiate(tt, jt);
          return bt instanceof WebAssembly.Instance ? {
            instance: bt,
            module: tt
          } : bt
        }
      }(await tt, jt);
      return lj(bt, dt)
    }
  },
  37564: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      f: () => Dt,
      g: () => Qt
    });
    var dt = bt(37571),
      qt = bt(2395),
      Kt = bt(37577);
    const Wt = {
      name: qt.d,
      url: () => new bt.U(bt(37581)),
      init: dt.default,
      bindings: dt
    };

    function Dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt,
        jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt,
        bt = arguments.length > 2 ? arguments[2] : void 0;
      return (0, Kt.m)(tt, jt, bt)
    }

    function Qt(tt) {
      return (0, qt.M)((() => tt), dt, Wt)
    }
  },
  37557: (tt, jt, bt) => {
    function dt(tt, jt) {
      return new Error(`${tt}: ${jt instanceof Error?`${jt.name}: ${jt.message}`:String(jt)}`, {
        cause: jt
      })
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  37552: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      h: () => Qt
    });
    var dt = bt(2404),
      qt = bt(7578),
      Kt = bt(37557);

    function Wt() {
      return new URL(new bt.U(bt(37561)).href, globalThis.location?.href).href
    }
    let Dt = null;

    function Qt() {
      return Dt ??= (async () => (0, dt.F)(new URL(Wt()), (0, qt.b)("bloxd_wasm_textures")))().catch((tt => {
        throw (0, Kt.d)((0, dt.K)(tt), tt)
      })), Dt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);