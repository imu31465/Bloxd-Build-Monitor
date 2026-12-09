export const id = 246;
export const ids = [245, 246];
export const modules = {
  37208: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CAPPED_COUNTS_VISIT_CAP: () => At,
      reportCappedWasmFailure: () => Gt,
      reportUncappedWasmFailure: () => Ut,
      reportWasmCrash: () => Rt,
      reportWasmFailure: () => bt
    });
    var Lt = ht(2215);

    function Rt(tt) {
      (0, Lt.reportClientError)("wasm_load", tt.message, tt.code)
    }
    const At = Lt.MAX_ERRORS_PER_VISIT - 4;

    function bt(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, Lt.MAX_ERRORS_PER_VISIT, {
        context: Rt
      })
    }

    function Ut(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, 1 / 0, {
        context: Rt
      })
    }

    function Gt(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, At, {
        context: Rt
      })
    }
  },
  39658: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Bt,
      h: () => Ct,
      k: () => jt,
      n: () => Dt
    });
    var Lt = ht(39680),
      Rt = ht(3042),
      At = ht(39708),
      bt = ht(3050),
      Ut = ht(37208),
      Gt = ht(2230),
      et = ht(5371),
      kt = ht(5624),
      mt = ht(5619),
      Tt = ht(39662),
      Ot = ht(2215),
      rt = ht(39671),
      ft = ht(39677),
      Kt = ht(3038);
    let it = !1;
    const qt = 40;
    var ot = ht(969),
      It = ht(5959);
    const Qt = "bloxdWasmFailureReported";

    function Yt() {
      return "undefined" === typeof WebAssembly
    }

    function Bt() {
      return (0, Lt.e)()
    }

    function Dt() {
      if (Yt()) return "this browser has no WebAssembly";
      const tt = (0, Rt.k)();
      return "compile" === tt || "instantiate" === tt ? `the core wasm didn't load here (${(0,Rt.h)()})` : null
    }
    async function Mt(tt) {
      return await (0, ot.j)(), await (0, At.f)(At.e, void 0, tt)
    }

    function Ct() {
      Yt() || (0, It.g)((() => {
        Mt()
      }))
    }

    function jt() {
      if (Yt()) return async () => ((0, et.f)("unsupported", 0), lt("unsupported", "This browser has no WebAssembly"), !1);
      const tt = {
        reloadFailedDownload: !0
      };
      return Mt(tt), async () => {
        var pt;
        const ht = performance.now();
        await Mt(tt);
        const Lt = (performance.now() - ht) / 1e3;
        if ((0, Rt.R)()) return (0, et.f)("ready", Lt), it || (it = !0, (0, Rt.V)((() => {
          if ("call" !== (0, Rt.k)()) return;
          const tt = (0, Rt.j)(),
            pt = (0, Tt.o)(tt, Rt.A, Rt._),
            ht = (0, Rt.o)().buffer.byteLength,
            Lt = (0, Tt.h)(pt.kind, pt.refusedBytes),
            At = Lt ? "alloc_failed" : pt.kind,
            bt = (0, rt.h)(ht),
            Ut = Lt ? `_r${Math.floor(Math.log2(pt.refusedBytes))}` : "",
            Gt = (0, Kt.c)();
          null === Gt && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const et = new Error((0, ft.b)(tt, ht, pt));
          if (tt instanceof Error && void 0 !== tt.stack) {
            const pt = tt.stack.split("\n"),
              ht = pt.length > qt ? [...pt.slice(0, qt / 2), ...pt.slice(-qt / 2)] : pt;
            et.stack = ht.join("\n")
          }(0, Ot.reportClientError)("wasm_load", et, `wasm_call_${At}_${null!==Gt&&void 0!==Gt?Gt:"unnamed"}_m${bt}${Ut}`)
        }))), (0, bt.T)(At.e.url()) && (0, Gt.b)((() => {
          (0, Ut.reportCappedWasmFailure)("wasm_load", kt.c.message, kt.c.code)
        })), !0;
        const ot = mt.b[null !== (pt = (0, Rt.k)()) && void 0 !== pt ? pt : "call"];
        return (0, et.f)(ot, Lt), lt(ot, (0, Rt.h)()), !1
      }
    }

    function lt(tt, pt) {
      (0, mt.f)(Qt, `Bloxd wasm ${tt}, so the game can't start: ${pt}`, pt, tt)
    }
  },
  39677: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      c: () => et,
      f: () => bt,
      i: () => mt
    });
    var Lt = ht(39662),
      Rt = ht(9);
    const At = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function bt(tt) {
      if (tt instanceof WebAssembly.RuntimeError) return !0;
      const pt = tt instanceof Error ? tt.stack : void 0;
      return "string" === typeof pt && At.test(pt)
    }

    function Ut(tt, pt, ht) {
      var Rt;
      const bt = tt instanceof Error ? tt.name : "thrown",
        Ut = (tt instanceof Error && null !== (Rt = tt.stack) && void 0 !== Rt ? Rt : "").split("\n").filter((tt => At.test(tt))).slice(0, 8).map((tt => tt.trim())),
        Gt = null === pt ? "wasm memory unknown" : `wasm memory ${Math.round(pt/2**20)} MB`,
        et = null === ht.panic ? "" : `, panic: ${(0,Lt.l)(ht.panic)}`,
        kt = `${bt}: ${tt instanceof Error?tt.message:String(tt)}`;
      return `${(0,Lt.q)(ht.kind,ht.refusedBytes)} ${kt} (${Gt})${et}${Ut.length>0?` | ${Ut.join(" < ")}`:""}`
    }
    const Gt = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function et(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(tt instanceof Error) || !Gt.test(tt.message)) return {};
      if (!("detached" in ht)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Rt.R)(null === (pt = (0, Rt.N)(ht, "detached")) || void 0 === pt ? void 0 : pt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const kt = 500;

    function mt(tt) {
      let pt = "[object Object]";
      try {
        pt = String(tt)
      } catch {}
      if ("[object Object]" !== pt) return pt;
      try {
        var ht, Lt;
        return null !== (ht = null === (Lt = JSON.stringify(tt)) || void 0 === Lt ? void 0 : Lt.slice(0, kt)) && void 0 !== ht ? ht : pt
      } catch {
        return pt
      }
    }
  },
  39739: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_bg.4d33b17341ed45975e7b.wasm"
  },
  39699: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_textures_bg.90ad35b7f6fe7a5f4212.wasm"
  },
  39712: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      qt: () => Lt,
      EnvelopeKind: () => Rt,
      ip: () => At,
      PhysicsEngine: () => bt,
      oh: () => Ut,
      SL: () => Gt,
      TR: () => et,
      SR: () => kt,
      fA: () => mt,
      BG: () => Tt,
      EG: () => Ot,
      le: () => rt,
      ve: () => ft,
      ym: () => Kt,
      default: () => Dp,
      initSync: () => Bp,
      Nm: () => it,
      wm: () => qt,
      xm: () => ot,
      Hm: () => It,
      Vm: () => Qt,
      zm: () => Yt,
      am: () => Bt,
      Em: () => Dt,
      Sm: () => Mt,
      Jm: () => Ct,
      tT: () => jt,
      pT: () => lt,
      hT: () => Xt,
      LT: () => st,
      RT: () => dt
    });
    class Lt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ut.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Ip.UEno(tt, 0)
      }
      AT() {
        const tt = Ip.HCSB(this.__wbg_ptr);
        if (tt[2]) throw Op(tt[1]);
        return tt[0] >>> 0
      }
      capacity() {
        return Ip.ZIDe(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const tt = Ip.JeyI();
        return this.__wbg_ptr = tt, ut.register(this, this.__wbg_ptr, this), this
      }
      bT() {
        return Ip.CLYz(this.__wbg_ptr) >>> 0
      }
      UT(tt) {
        const pt = Ip.EzB3(this.__wbg_ptr, tt);
        if (pt[2]) throw Op(pt[1]);
        return pt[0] >>> 0
      }
      GT(tt) {
        const pt = Ip.Te1F(this.__wbg_ptr, tt);
        if (pt[2]) throw Op(pt[1]);
        return pt[0] >>> 0
      }
    }
    Symbol.dispose && (Lt.prototype[Symbol.dispose] = Lt.prototype.free);
    const Rt = Object.freeze({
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
    class At {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Pt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Ip.QJ1z(tt, 0)
      }
      mT(tt, pt) {
        const ht = Ip.X53d(this.__wbg_ptr, tt, pt);
        if (ht[2]) throw Op(ht[1]);
        return ht[0] >>> 0
      }
      TT(tt) {
        const pt = Ip.N9NY(this.__wbg_ptr, tt);
        if (pt[2]) throw Op(pt[1]);
        return pt[0] >>> 0
      }
      OT() {
        Ip.Wzvi(this.__wbg_ptr)
      }
      static rT() {
        return Ip.nkgB() >>> 0
      }
      fT() {
        return Ip.rvx5(this.__wbg_ptr) >>> 0
      }
      KT() {
        const tt = Ip.nqKp(this.__wbg_ptr);
        return 0 === tt[0] ? void 0 : tt[1]
      }
      iT() {
        return Ip.izRF(this.__wbg_ptr) >>> 0
      }
      qT() {
        return Ip.Witc(this.__wbg_ptr) >>> 0
      }
      static kT() {
        return Ip.yecZ() >>> 0
      }
      constructor() {
        const tt = Ip.HNOX();
        return this.__wbg_ptr = tt, Pt.register(this, this.__wbg_ptr, this), this
      }
      oT() {
        return Ip.QHWs(this.__wbg_ptr) >>> 0
      }
      IT() {
        return Ip.eo0p(this.__wbg_ptr) >>> 0
      }
      QT() {
        return Ip.PpRE(this.__wbg_ptr) >>> 0
      }
      eT(tt) {
        return Ip.kyie(this.__wbg_ptr, tt) >>> 0
      }
      reserve(tt, pt) {
        const ht = Ip.mv16(this.__wbg_ptr, tt, pt);
        if (ht[1]) throw Op(ht[0])
      }
      DT(tt, pt) {
        const ht = ep(tt, Ip.PgOQ),
          Lt = Qp;
        Ip.iKN5(this.__wbg_ptr, ht, Lt, pt)
      }
      text() {
        let tt, pt;
        try {
          const ht = Ip.PYcT(this.__wbg_ptr);
          return tt = ht[0], pt = ht[1], St(ht[0], ht[1])
        } finally {
          Ip.y7pL(tt, pt, 1)
        }
      }
    }
    Symbol.dispose && (At.prototype[Symbol.dispose] = At.prototype.free);
    class bt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, gt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Ip.tlbR(tt, 0)
      }
      CT(tt, pt) {
        wt(pt, Lt);
        const ht = Ip.f1hQ(this.__wbg_ptr, tt, pt.__wbg_ptr);
        if (ht[2]) throw Op(ht[1]);
        return ht[0] >>> 0
      }
      jT() {
        const tt = Ip.Xedh(this.__wbg_ptr);
        if (tt[1]) throw Op(tt[0])
      }
      dT(tt, pt, ht, Lt, Rt, At, bt, Gt, et, kt, mt) {
        wt(tt, Ut);
        const Tt = Ip.rn9m(this.__wbg_ptr, tt.__wbg_ptr, pt, ht, Lt, Rt, At, bt, Gt, et, kt, mt);
        if (Tt[2]) throw Op(Tt[1]);
        return Tt[0]
      }
      WT() {
        const tt = Ip.zGvz(this.__wbg_ptr);
        var pt = xt(tt[0], tt[1]).slice();
        return Ip.y7pL(tt[0], 8 * tt[1], 8), pt
      }
      uT() {
        return Ip.UbDk(this.__wbg_ptr) >>> 0
      }
      PT() {
        return Ip.XFFh(this.__wbg_ptr) >>> 0
      }
      gT() {
        return Ip.WSHb(this.__wbg_ptr) >>> 0
      }
      constructor(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        const Gt = Ip.Z836(tt, pt, ht, Lt, Rt, At, bt, Ut);
        if (Gt[2]) throw Op(Gt[1]);
        return this.__wbg_ptr = Gt[0], gt.register(this, this.__wbg_ptr, this), this
      }
      vT(tt) {
        wt(tt, Lt);
        const pt = Ip.rC7I(this.__wbg_ptr, tt.__wbg_ptr);
        if (pt[2]) throw Op(pt[1]);
        return pt[0] >>> 0
      }
      ZT(tt) {
        const pt = Ip.a8Oq(this.__wbg_ptr, tt);
        if (pt[1]) throw Op(pt[0])
      }
      yT() {
        return Ip.Fr6z(this.__wbg_ptr) >>> 0
      }
      resume(tt, pt) {
        wt(tt, Ut), wt(pt, Lt);
        const ht = Ip.mn8K(this.__wbg_ptr, tt.__wbg_ptr, pt.__wbg_ptr);
        if (ht[2]) throw Op(ht[1]);
        return ht[0] >>> 0
      }
      VT(tt) {
        const pt = Ip.Y9g2(this.__wbg_ptr, tt);
        if (pt[1]) throw Op(pt[0])
      }
      aT(tt, pt) {
        wt(pt, Lt);
        const ht = Ip.RVg3(this.__wbg_ptr, tt, pt.__wbg_ptr);
        if (ht[1]) throw Op(ht[0])
      }
      JT(tt) {
        const pt = mp(tt, Ip.PgOQ),
          ht = Qp,
          Lt = Ip.ejWp(this.__wbg_ptr, pt, ht);
        if (Lt[1]) throw Op(Lt[0])
      }
      XT(tt, pt, ht, Lt, Rt, At) {
        const bt = Ip.QzAn(this.__wbg_ptr, tt, pt, ht, Lt, Rt, At);
        if (bt[1]) throw Op(bt[0])
      }
      sT(tt, pt, ht, Lt) {
        const Rt = ep(tt, Ip.PgOQ),
          At = Qp,
          bt = mp(pt, Ip.PgOQ),
          Ut = Qp,
          Gt = mp(ht, Ip.PgOQ),
          et = Qp,
          kt = mp(Lt, Ip.PgOQ),
          mt = Qp,
          Tt = Ip.ACxj(this.__wbg_ptr, Rt, At, bt, Ut, Gt, et, kt, mt);
        if (Tt[1]) throw Op(Tt[0])
      }
      pO(tt, pt) {
        wt(pt, Lt);
        const ht = Ip.OQW9(this.__wbg_ptr, tt, pt.__wbg_ptr);
        if (ht[1]) throw Op(ht[0])
      }
      nT(tt, pt, ht) {
        const Lt = Ip.hdLS(this.__wbg_ptr, tt, pt, ht);
        if (Lt[1]) throw Op(Lt[0])
      }
      RO(tt, pt, ht, Lt, Rt, At, bt, Gt, et, kt) {
        wt(tt, Ut);
        return Ip.gyfr(this.__wbg_ptr, tt.__wbg_ptr, pt, ht, Lt, Rt, At, bt, Gt, et, kt)
      }
    }
    Symbol.dispose && (bt.prototype[Symbol.dispose] = bt.prototype.free);
    class Ut {
      static __wrap(tt) {
        const pt = Object.create(Ut.prototype);
        return pt.__wbg_ptr = tt, Ft.register(pt, pt.__wbg_ptr, pt), pt
      }
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ft.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Ip.RSPN(tt, 0)
      }
      UO(tt) {
        const pt = Ip.y0mt(this.__wbg_ptr, tt);
        if (pt[2]) throw Op(pt[1]);
        return pt[0] >>> 0
      }
      GO(tt, pt, ht) {
        return Ip.BIHu(this.__wbg_ptr, tt, pt, ht)
      }
      eO(tt, pt, ht) {
        return Ip.bO2Z(this.__wbg_ptr, tt, pt, ht) >>> 0
      }
      kO(tt, pt, ht, Lt) {
        return 0 !== Ip.G5cE(this.__wbg_ptr, tt, pt, ht, Lt)
      }
      mO() {
        Ip.cXsJ(this.__wbg_ptr)
      }
      TO(tt) {
        const pt = Ip.QkQa(this.__wbg_ptr, tt);
        if (pt[3]) throw Op(pt[2]);
        var ht = Vt(pt[0], pt[1]).slice();
        return Ip.y7pL(pt[0], 1 * pt[1], 1), ht
      }
      evict(tt, pt) {
        return Ip.Rcre(this.__wbg_ptr, tt, pt) >>> 0
      }
      OO() {
        Ip.qDma(this.__wbg_ptr)
      }
      rO(tt, pt, ht) {
        Ip.wwIo(this.__wbg_ptr, tt, pt, ht)
      }
      fO(tt) {
        const pt = Ip.Kokf(this.__wbg_ptr, tt);
        if (pt[1]) throw Op(pt[0])
      }
      KO() {
        return Ip.fch6(this.__wbg_ptr) >>> 0
      }
      iO() {
        return Ip.u98l(this.__wbg_ptr) >>> 0
      }
      qO(tt, pt, ht) {
        Ip.aURH(this.__wbg_ptr, tt, pt, ht)
      }
      oO(tt, pt, ht) {
        Ip.wpYQ(this.__wbg_ptr, tt, pt, ht)
      }
      IO() {
        return Ip.y4RV(this.__wbg_ptr) >>> 0
      }
      QO() {
        return Ip.Z73s(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const tt = Ip.MT9g();
        return this.__wbg_ptr = tt, Ft.register(this, this.__wbg_ptr, this), this
      }
      static YO() {
        const tt = Ip.W7QA();
        return Ut.__wrap(tt)
      }
      BO() {
        return Ip.C35s(this.__wbg_ptr) >>> 0
      }
      DO() {
        return Ip.LjNS(this.__wbg_ptr) >>> 0
      }
      MO(tt, pt, ht, Lt) {
        const Rt = Ip.a0OD(this.__wbg_ptr, tt, pt, ht, Lt);
        if (Rt[1]) throw Op(Rt[0])
      }
      CO() {
        return Ip.q8LA(this.__wbg_ptr) >>> 0
      }
      jO() {
        return Ip.mEcp(this.__wbg_ptr) >>> 0
      }
      lO(tt, pt, ht, Lt) {
        Ip.YYVK(this.__wbg_ptr, tt, pt, ht, Lt)
      }
      XO(tt) {
        Ip.nZXZ(this.__wbg_ptr, tt)
      }
      dO(tt) {
        const pt = kp(tt, Ip.PgOQ),
          ht = Qp;
        Ip.qE8C(this.__wbg_ptr, pt, ht)
      }
      uO(tt, pt, ht, Lt, Rt) {
        const At = kp(pt, Ip.PgOQ),
          bt = Qp,
          Ut = ep(ht, Ip.PgOQ),
          Gt = Qp,
          et = mp(Lt, Ip.PgOQ),
          kt = Qp,
          mt = Ip.Nz5W(this.__wbg_ptr, tt, At, bt, Ut, Gt, et, kt, Rt);
        if (mt[1]) throw Op(mt[0])
      }
      WO(tt, pt, ht, Lt) {
        const Rt = kp(tt, Ip.PgOQ),
          At = Qp,
          bt = ep(pt, Ip.PgOQ),
          Ut = Qp,
          Gt = mp(ht, Ip.PgOQ),
          et = Qp,
          kt = kp(Lt, Ip.PgOQ),
          mt = Qp,
          Tt = Ip.v5zg(this.__wbg_ptr, Rt, At, bt, Ut, Gt, et, kt, mt);
        if (Tt[1]) throw Op(Tt[0])
      }
      nO(tt) {
        const pt = kp(tt, Ip.PgOQ),
          ht = Qp,
          Lt = Ip.MLA3(this.__wbg_ptr, pt, ht);
        if (Lt[1]) throw Op(Lt[0])
      }
      vO() {
        return Ip.LQbA(this.__wbg_ptr) >>> 0
      }
      ZO(tt) {
        const pt = Ip.GaOX(this.__wbg_ptr, tt);
        if (pt[2]) throw Op(pt[1]);
        return pt[0] >>> 0
      }
      steer() {
        return Ip.ew4l(this.__wbg_ptr) >>> 0
      }
      yO() {
        const tt = Ip.MdPi(this.__wbg_ptr);
        var pt = xt(tt[0], tt[1]).slice();
        return Ip.y7pL(tt[0], 8 * tt[1], 8), pt
      }
      NO() {
        return Ip.ikSw(this.__wbg_ptr) >>> 0
      }
      wT() {
        const tt = Ip.t5A3(this.__wbg_ptr);
        var pt, ht, Lt = (pt = tt[0], ht = tt[1], pt >>>= 0, (null !== Et && 0 !== Et.byteLength || (Et = new Int32Array(Ip.memory.buffer)), Et).subarray(pt / 4, pt / 4 + ht)).slice();
        return Ip.y7pL(tt[0], 4 * tt[1], 4), Lt
      }
    }
    Symbol.dispose && (Ut.prototype[Symbol.dispose] = Ut.prototype.free);
    class Gt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Ip.fjPi(tt, 0)
      }
      Mm(tt) {
        const pt = ep(tt, Ip.PgOQ),
          ht = Qp,
          Lt = Ip.VkkS(this.__wbg_ptr, pt, ht);
        if (Lt[1]) throw Op(Lt[0])
      }
      wO() {
        return Ip.fcXg(this.__wbg_ptr) >>> 0
      }
      xO() {
        return Ip.hsdd(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const tt = Ip.Q0LI();
        return this.__wbg_ptr = tt, nt.register(this, this.__wbg_ptr, this), this
      }
      run(tt, pt) {
        wt(tt, Ut);
        const ht = Ip.hQuU(this.__wbg_ptr, tt.__wbg_ptr, pt);
        if (ht[2]) throw Op(ht[1]);
        return ht[0] >>> 0
      }
      HO(tt) {
        const pt = ep(tt, Ip.PgOQ),
          ht = Qp;
        Ip.R0gV(this.__wbg_ptr, pt, ht)
      }
      VO(tt) {
        const pt = ep(tt, Ip.PgOQ),
          ht = Qp;
        Ip.mW2j(this.__wbg_ptr, pt, ht)
      }
    }
    Symbol.dispose && (Gt.prototype[Symbol.dispose] = Gt.prototype.free);
    class et {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, vt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Ip.BGgV(tt, 0)
      }
      zO(tt, pt) {
        const ht = kp(tt, Ip.PgOQ),
          Lt = Qp;
        return Ip.Kcm5(this.__wbg_ptr, ht, Lt, pt) >>> 0
      }
      aO(tt, pt, ht) {
        wt(tt, Ut);
        const Lt = kp(ht, Ip.PgOQ),
          Rt = Qp,
          At = Ip.oK1W(this.__wbg_ptr, tt.__wbg_ptr, pt, Lt, Rt);
        if (At[2]) throw Op(At[1]);
        return At[0] >>> 0
      }
      cO(tt) {
        return Ip.Nvbj(this.__wbg_ptr, tt) >>> 0
      }
      constructor() {
        const tt = Ip.jAaG();
        return this.__wbg_ptr = tt, vt.register(this, this.__wbg_ptr, this), this
      }
      scan(tt, pt) {
        wt(tt, Ut);
        const ht = Ip.M85d(this.__wbg_ptr, tt.__wbg_ptr, pt);
        if (ht[2]) throw Op(ht[1]);
        return ht[0] >>> 0
      }
      JO(tt) {
        const pt = kp(tt, Ip.PgOQ),
          ht = Qp;
        Ip.i8Bc(this.__wbg_ptr, pt, ht)
      }
      SO() {
        return Ip.tcdq(this.__wbg_ptr) >>> 0
      }
      EO() {
        return Ip.dPHB(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (et.prototype[Symbol.dispose] = et.prototype.free);
    class kt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Zt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Ip.zC30(tt, 0)
      }
      hr(tt) {
        const pt = Ip.l5Vp(this.__wbg_ptr, tt);
        if (pt[2]) throw Op(pt[1]);
        return pt[0] >>> 0
      }
      compute(tt, pt, ht, Lt) {
        var Rt = Up(Lt) ? 0 : Tp(Lt, Ip.PgOQ, Ip.hHSO),
          At = Qp;
        const bt = Ip.O10V(this.__wbg_ptr, tt, Up(pt) ? Number.MAX_SAFE_INTEGER : pt | 0, ht, Rt, At);
        if (bt[2]) throw Op(bt[1]);
        return bt[0] >>> 0
      }
      Rr(tt) {
        const pt = Tp(tt, Ip.PgOQ, Ip.hHSO),
          ht = Qp;
        Ip.mJTM(this.__wbg_ptr, pt, ht)
      }
      Ar() {
        return Ip.Vj8a(this.__wbg_ptr)
      }
      br(tt) {
        return Ip.PhT0(this.__wbg_ptr, tt) >>> 0
      }
      Ur() {
        return Ip.ChLc(this.__wbg_ptr) >>> 0
      }
      Gr() {
        return Ip.uUT4(this.__wbg_ptr) >>> 0
      }
      er(tt, pt) {
        const ht = Ip.zyT1(this.__wbg_ptr, tt, pt);
        if (ht[1]) throw Op(ht[0])
      }
      kr() {
        return Ip.TNvO(this.__wbg_ptr) >>> 0
      }
      mr() {
        return Ip.trf5(this.__wbg_ptr) >>> 0
      }
      Tr() {
        return Ip.diwn(this.__wbg_ptr) >>> 0
      }
      Lr(tt, pt, ht) {
        const Lt = ep(tt, Ip.PgOQ),
          Rt = Qp,
          At = ep(pt, Ip.PgOQ),
          bt = Qp,
          Ut = Ip.ikv8(this.__wbg_ptr, Lt, Rt, At, bt, ht);
        if (Ut[1]) throw Op(Ut[0])
      }
      rr() {
        return Ip.yC0Z(this.__wbg_ptr) >>> 0
      }
      mesh(tt, pt, ht, Lt, Rt) {
        const At = Ip.R2u4(this.__wbg_ptr, tt, pt, ht, Lt, Rt);
        if (At[2]) throw Op(At[1]);
        return At[0] >>> 0
      }
      constructor(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It) {
        const Qt = Gp(tt, Ip.PgOQ),
          Yt = Qp,
          Bt = mp(pt, Ip.PgOQ),
          Dt = Qp,
          Mt = ep(ht, Ip.PgOQ),
          Ct = Qp,
          jt = kp(Lt, Ip.PgOQ),
          lt = Qp,
          Xt = kp(Rt, Ip.PgOQ),
          st = Qp,
          dt = ep(At, Ip.PgOQ),
          Wt = Qp,
          ut = ep(bt, Ip.PgOQ),
          Pt = Qp,
          gt = mp(Ut, Ip.PgOQ),
          Ft = Qp,
          nt = mp(Gt, Ip.PgOQ),
          vt = Qp,
          yt = kp(et, Ip.PgOQ),
          Nt = Qp;
        var wt = Up(kt) ? 0 : Gp(kt, Ip.PgOQ),
          xt = Qp;
        const Ht = ep(mt, Ip.PgOQ),
          Vt = Qp,
          ct = kp(Tt, Ip.PgOQ),
          zt = Qp;
        var Et = Up(Ot) ? 0 : kp(Ot, Ip.PgOQ),
          St = Qp,
          Jt = Up(rt) ? 0 : kp(rt, Ip.PgOQ),
          tp = Qp;
        const pp = mp(ft, Ip.PgOQ),
          hp = Qp,
          Lp = Ip.ffpX(Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, ut, Pt, gt, Ft, nt, vt, yt, Nt, wt, xt, Ht, Vt, ct, zt, Et, St, Jt, tp, pp, hp, Kt, it, qt, ot, It);
        if (Lp[2]) throw Op(Lp[1]);
        return this.__wbg_ptr = Lp[0], Zt.register(this, this.__wbg_ptr, this), this
      }
      Or(tt, pt) {
        const ht = ep(tt, Ip.PgOQ),
          Lt = Qp,
          Rt = Ip.Lr1s(this.__wbg_ptr, ht, Lt, pt);
        if (Rt[3]) throw Op(Rt[2]);
        var At = Vt(Rt[0], Rt[1]).slice();
        return Ip.y7pL(Rt[0], 1 * Rt[1], 1), At
      }
      Kr(tt) {
        Ip.L26J(this.__wbg_ptr, Up(tt) ? 16777215 : tt)
      }
      ir(tt) {
        return Ip.TqMM(this.__wbg_ptr, tt) >>> 0
      }
      Ir() {
        return Ip.GlXD(this.__wbg_ptr) >>> 0
      }
      qr() {
        const tt = Ip.R7UD(this.__wbg_ptr);
        if (tt[2]) throw Op(tt[1]);
        return 0 !== tt[0]
      }
      Qr() {
        return Ip.NOMg(this.__wbg_ptr) >>> 0
      }
      Yr() {
        return Ip.HoEr(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (kt.prototype[Symbol.dispose] = kt.prototype.free);
    class mt {
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, yt.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        Ip.DGY9(tt, 0)
      }
      compute(tt, pt, ht, Lt) {
        var Rt = Up(Lt) ? 0 : Tp(Lt, Ip.PgOQ, Ip.hHSO),
          At = Qp;
        const bt = Ip.fwQu(this.__wbg_ptr, tt, Up(pt) ? Number.MAX_SAFE_INTEGER : pt | 0, ht, Rt, At);
        if (bt[2]) throw Op(bt[1]);
        return bt[0] >>> 0
      }
      Rr(tt) {
        const pt = Tp(tt, Ip.PgOQ, Ip.hHSO),
          ht = Qp;
        Ip.jpxo(this.__wbg_ptr, pt, ht)
      }
      mr() {
        return Ip.ZlyJ(this.__wbg_ptr) >>> 0
      }
      Tr() {
        return Ip.bZns(this.__wbg_ptr) >>> 0
      }
      Br(tt) {
        const pt = Ip.Xo0A(this.__wbg_ptr, tt);
        if (pt[2]) throw Op(pt[1]);
        return pt[0] >>> 0
      }
      constructor(tt, pt, ht, Lt, Rt, At) {
        const bt = Gp(tt, Ip.PgOQ),
          Ut = Qp,
          Gt = mp(pt, Ip.PgOQ),
          et = Qp,
          kt = ep(ht, Ip.PgOQ),
          mt = Qp,
          Tt = kp(Lt, Ip.PgOQ),
          Ot = Qp,
          rt = Ip.HRhI(bt, Ut, Gt, et, kt, mt, Tt, Ot, Rt, At);
        if (rt[2]) throw Op(rt[1]);
        return this.__wbg_ptr = rt[0], yt.register(this, this.__wbg_ptr, this), this
      }
      Ir() {
        return Ip.mqrQ(this.__wbg_ptr) >>> 0
      }
      qr() {
        const tt = Ip.PE4P(this.__wbg_ptr);
        if (tt[2]) throw Op(tt[1]);
        return 0 !== tt[0]
      }
      Qr() {
        return Ip.U7Kz(this.__wbg_ptr) >>> 0
      }
    }

    function Tt() {
      const tt = Ip.zRyR();
      var pt = Ht(tt[0], tt[1]).slice();
      return Ip.y7pL(tt[0], 4 * tt[1], 4), pt
    }

    function Ot(tt, pt) {
      let ht, Lt;
      try {
        const Rt = Gp(tt, Ip.PgOQ),
          At = Qp,
          bt = Tp(pt, Ip.PgOQ, Ip.hHSO),
          Ut = Qp,
          Gt = Ip.ihW5(Rt, At, bt, Ut);
        return ht = Gt[0], Lt = Gt[1], St(Gt[0], Gt[1])
      } finally {
        Ip.y7pL(ht, Lt, 1)
      }
    }

    function rt() {
      const tt = Ip.m2hV();
      var pt = Ht(tt[0], tt[1]).slice();
      return Ip.y7pL(tt[0], 4 * tt[1], 4), pt
    }

    function ft(tt) {
      return 0 !== Ip.QcyN(tt)
    }

    function Kt(tt, pt) {
      const ht = Tp(tt, Ip.PgOQ, Ip.hHSO),
        Lt = Qp,
        Rt = Ip.FVmG(ht, Lt, pt);
      if (Rt[1]) throw Op(Rt[0])
    }

    function it() {
      Ip.JrCG()
    }

    function qt() {
      return Ip.JdEM() >>> 0
    }

    function ot(tt) {
      return 0 !== Ip.Ahrv(tt)
    }

    function It(tt) {
      return 0 !== Ip.BE8v(tt)
    }

    function Qt(tt) {
      Ip.rQvs(tt)
    }

    function Yt() {
      return Ip.oHlO() >>> 0
    }

    function Bt() {
      return Ip.aTgO() >>> 0
    }

    function Dt() {
      return 0 !== Ip.mXzr()
    }

    function Mt() {
      const tt = Ip.LI1T();
      var pt = Ht(tt[0], tt[1]).slice();
      return Ip.y7pL(tt[0], 4 * tt[1], 4), pt
    }

    function Ct() {
      const tt = Ip.Rpzs();
      var pt = Ht(tt[0], tt[1]).slice();
      return Ip.y7pL(tt[0], 4 * tt[1], 4), pt
    }

    function jt() {
      const tt = Ip.LQ33();
      var pt = Ht(tt[0], tt[1]).slice();
      return Ip.y7pL(tt[0], 4 * tt[1], 4), pt
    }

    function lt() {
      return Ip.MDMh() >>> 0
    }

    function Xt() {
      Ip.vQ1R()
    }

    function st() {
      let tt, pt;
      try {
        const ht = Ip.fzH9();
        return tt = ht[0], pt = ht[1], St(ht[0], ht[1])
      } finally {
        Ip.y7pL(tt, pt, 1)
      }
    }

    function dt(tt) {
      Ip.zjhA(Nt(tt))
    }

    function Wt() {
      return {
        __proto__: null,
        OOG2: {
          __proto__: null,
          fPuz: function(tt, pt) {
            return Nt(Error(St(tt, pt)))
          },
          xeu2: function(tt, pt) {
            throw new Error(St(tt, pt))
          },
          ZpQA: function(tt) {
            Rp(tt).call()
          },
          aow8: function(tt, pt) {
            console.error(St(tt, pt))
          },
          uW1F: function() {
            return performance.now()
          },
          xWB6: function(tt) {
            Op(tt)
          }
        }
      }
    }
    Symbol.dispose && (mt.prototype[Symbol.dispose] = mt.prototype.free);
    const ut = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Ip.UEno(tt, 1))),
      Pt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Ip.QJ1z(tt, 1))),
      gt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Ip.tlbR(tt, 1))),
      Ft = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Ip.RSPN(tt, 1))),
      nt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Ip.fjPi(tt, 1))),
      vt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Ip.BGgV(tt, 1))),
      Zt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Ip.zC30(tt, 1))),
      yt = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((tt => Ip.DGY9(tt, 1)));

    function Nt(tt) {
      bp === Ap.length && Ap.push(Ap.length + 1);
      const pt = bp;
      return bp = Ap[pt], Ap[pt] = tt, pt
    }

    function wt(tt, pt) {
      if (!(tt instanceof pt)) throw new Error(`expected instance of ${pt.name}`)
    }

    function xt(tt, pt) {
      return tt >>>= 0, zt().subarray(tt / 8, tt / 8 + pt)
    }

    function Ht(tt, pt) {
      return tt >>>= 0, pp().subarray(tt / 4, tt / 4 + pt)
    }

    function Vt(tt, pt) {
      return tt >>>= 0, Lp().subarray(tt / 1, tt / 1 + pt)
    }
    let ct = null;

    function zt() {
      return null !== ct && 0 !== ct.byteLength || (ct = new Float64Array(Ip.memory.buffer)), ct
    }
    let Et = null;

    function St(tt, pt) {
      return function(tt, pt) {
        Kp += pt, Kp >= fp && (rp = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), rp.decode(), Kp = pt);
        return rp.decode(Lp().subarray(tt, tt + pt))
      }(tt >>> 0, pt)
    }
    let Jt = null;
    let tp = null;

    function pp() {
      return null !== tp && 0 !== tp.byteLength || (tp = new Uint32Array(Ip.memory.buffer)), tp
    }
    let hp = null;

    function Lp() {
      return null !== hp && 0 !== hp.byteLength || (hp = new Uint8Array(Ip.memory.buffer)), hp
    }

    function Rp(tt) {
      return Ap[tt]
    }
    let Ap = new Array(1024).fill(void 0);
    Ap.push(void 0, null, !0, !1);
    let bp = Ap.length;

    function Up(tt) {
      return void 0 === tt || null === tt
    }

    function Gp(tt, pt) {
      const ht = pt(2 * tt.length, 2) >>> 0;
      return (null !== Jt && 0 !== Jt.byteLength || (Jt = new Uint16Array(Ip.memory.buffer)), Jt).set(tt, ht / 2), Qp = tt.length, ht
    }

    function ep(tt, pt) {
      const ht = pt(4 * tt.length, 4) >>> 0;
      return pp().set(tt, ht / 4), Qp = tt.length, ht
    }

    function kp(tt, pt) {
      const ht = pt(1 * tt.length, 1) >>> 0;
      return Lp().set(tt, ht / 1), Qp = tt.length, ht
    }

    function mp(tt, pt) {
      const ht = pt(8 * tt.length, 8) >>> 0;
      return zt().set(tt, ht / 8), Qp = tt.length, ht
    }

    function Tp(tt, pt, ht) {
      if (void 0 === ht) {
        const ht = ip.encode(tt),
          Lt = pt(ht.length, 1) >>> 0;
        return Lp().subarray(Lt, Lt + ht.length).set(ht), Qp = ht.length, Lt
      }
      let Lt = tt.length,
        Rt = pt(Lt, 1) >>> 0;
      const At = Lp();
      let bt = 0;
      for (; bt < Lt; bt++) {
        const pt = tt.charCodeAt(bt);
        if (pt > 127) break;
        At[Rt + bt] = pt
      }
      if (bt !== Lt) {
        0 !== bt && (tt = tt.slice(bt)), Rt = ht(Rt, Lt, Lt = bt + 3 * tt.length, 1) >>> 0;
        const pt = Lp().subarray(Rt + bt, Rt + Lt);
        bt += ip.encodeInto(tt, pt).written, Rt = ht(Rt, Lt, bt, 1) >>> 0
      }
      return Qp = bt, Rt
    }

    function Op(tt) {
      const pt = Rp(tt);
      return function(tt) {
        tt < 1028 || (Ap[tt] = bp, bp = tt)
      }(tt), pt
    }
    let rp = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    rp.decode();
    const fp = 2146435072;
    let Kp = 0;
    const ip = new TextEncoder;
    "encodeInto" in ip || (ip.encodeInto = function(tt, pt) {
      const ht = ip.encode(tt);
      return pt.set(ht), {
        read: tt.length,
        written: ht.length
      }
    });
    let qp, op, Ip, Qp = 0;

    function Yp(tt, pt) {
      return op = tt, Ip = tt.exports, qp = pt, ct = null, Et = null, Jt = null, tp = null, hp = null, Ip.Bfxe(), Ip
    }

    function Bp(tt) {
      if (void 0 !== Ip) return Ip;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pt = Wt();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return Yp(new WebAssembly.Instance(tt, pt), tt)
    }
    async function Dp(tt) {
      if (void 0 !== Ip) return Ip;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pt = Wt();
      ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
      const {
        instance: ht,
        module: Lt
      } = await async function(tt, pt) {
        if ("function" === typeof Response && tt instanceof Response) {
          if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(tt, pt)
          } catch (ht) {
            if (! function(tt) {
                switch (tt) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw ht;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", ht)
          }
          const Lt = await tt.arrayBuffer();
          return await WebAssembly.instantiate(Lt, pt)
        } {
          const ht = await WebAssembly.instantiate(tt, pt);
          return ht instanceof WebAssembly.Instance ? {
            instance: ht,
            module: tt
          } : ht
        }
      }(await tt, pt);
      return Yp(ht, Lt)
    }
  },
  39708: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      f: () => Ut,
      h: () => Gt
    });
    var Lt = ht(39712),
      Rt = ht(3042),
      At = ht(39718);
    const bt = {
      name: Rt.d,
      url: () => new ht.U(ht(39739)),
      init: Lt.default,
      bindings: Lt
    };

    function Ut() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt,
        pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt,
        ht = arguments.length > 2 ? arguments[2] : void 0;
      return (0, At.n)(tt, pt, ht)
    }

    function Gt(tt) {
      return (0, Rt.I)((() => tt), Lt, bt)
    }
  },
  39690: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return new Error(`${tt}: ${pt instanceof Error?`${pt.name}: ${pt.message}`:String(pt)}`, {
        cause: pt
      })
    }
    ht.d(pt, {
      c: () => Lt
    })
  },
  39680: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => et
    });
    var Lt = ht(3050),
      Rt = ht(39684),
      At = ht(8997),
      bt = ht(39690);

    function Ut() {
      return new URL(new ht.U(ht(39699)).href, globalThis.location?.href).href
    }
    let Gt = null;

    function et() {
      return Gt ??= (async () => (0, Rt.b)((() => (0, Lt.H)(new URL(Ut()), (0, At.c)("bloxd_wasm_textures", "optional")))))().catch((tt => {
        throw (0, bt.c)((0, Lt.L)(tt), tt)
      })), Gt
    }
  },
  39662: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      h: () => At,
      l: () => Gt,
      o: () => bt,
      q: () => Rt
    });
    const Lt = /^alloc_failed (\d+) bytes$/;

    function Rt(tt, pt) {
      return At(tt, pt) ? `trap=alloc_failed ${pt} bytes` : `trap=${tt}`
    }

    function At(tt, pt) {
      return "unreachable" === tt && pt > 0
    }

    function bt(tt, pt, ht) {
      const Lt = function(tt) {
        return tt instanceof WebAssembly.RuntimeError ? /unreachable/i.test(tt.message) ? "unreachable" : /out of bounds/i.test(tt.message) ? "out_of_bounds" : "runtime_error" : (tt instanceof RangeError || tt instanceof Error && "InternalError" === tt.name) && /call stack|recursion/i.test(tt.message) ? "stack_overflow" : "js_error"
      }(tt);
      if ("unreachable" !== Lt) return {
        kind: Lt,
        panic: null,
        refusedBytes: 0
      };
      const Rt = pt(),
        At = ht();
      return {
        kind: Lt,
        panic: At > 0 ? null : Rt,
        refusedBytes: At
      }
    }
    const Ut = 300;

    function Gt(tt) {
      return tt.replace(/\s*\n\s*/g, " / ").slice(0, Ut)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);