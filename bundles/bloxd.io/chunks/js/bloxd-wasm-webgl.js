export const id = 6;
export const ids = [6];
export const modules = {
  45305: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bloxd_wasm_webgl_bg.7ba20aba8c57ddd9d7f3.wasm"
  },
  45301: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      bloxdWasmWebgl: () => Eo
    });
    var Zp = {};
    gp.r(Zp), gp.d(Zp, {
      yb: () => Tp,
      W4: () => zp,
      Renderer: () => Op,
      qb: () => Qo,
      To: () => Dp,
      default: () => xo,
      initSync: () => Yo,
      Do: () => ap,
      Gk: () => Bp,
      bY: () => Ip,
      Zb: () => lp,
      Tb: () => bp,
      zb: () => jp,
      Ob: () => qp,
      Db: () => Cp,
      ab: () => ip,
      Bb: () => Up,
      f4: () => rp,
      Gb: () => dp,
      Ib: () => Vp,
      K4: () => vp,
      R7: () => Sp,
      aop: () => Rp,
      N7: () => Fp,
      p_: () => Ap,
      o_: () => yp,
      T_: () => sp,
      B_: () => Jp,
      uH: () => Lp,
      l_: () => kp,
      b_: () => Mp,
      TY: () => np,
      lb: () => Xp,
      bb: () => mp
    });
    class Tp {
      __destroy_into_raw() {
        this.__wbg_generation !== Hp && xp("yb");
        const pp = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Qp.unregister(this), pp
      }
      free() {
        if (this.__wbg_generation !== Hp) return void(this.__wbg_ptr = 0);
        const pp = this.__destroy_into_raw();
        Po.Bmz8(pp, 0)
      }
      static ZY() {
        return Po.YIdc() >>> 0
      }
      j_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.Otf3(this.__wbg_ptr)
      }
      q_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.y4N8(this.__wbg_ptr) >>> 0
      }
      iH(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.RD36(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      Vq(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.e43T(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      i_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.uaaS(this.__wbg_ptr) >>> 0
      }
      U_(pp, op, gp, Zp, Tp, zp, Op) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.vRxd(this.__wbg_ptr, pp, op, gp, Zp, Tp, zp, Op)
      }
      r_(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.ID7e(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      v_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.pIUQ(this.__wbg_ptr) >>> 0
      }
      R_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.QqBi(this.__wbg_ptr) >>> 0
      }
      A_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.rQkR(this.__wbg_ptr) >>> 0
      }
      craft(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.Nnpu(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      y_(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.g9ZL(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      J_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.R74P(this.__wbg_ptr) >>> 0
      }
      L_(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.v4IL(this.__wbg_ptr, pp) >>> 0
      }
      k_(pp, op, gp, Zp, Tp, zp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.yoVU(this.__wbg_ptr, pp, op, gp, Zp, Tp, zp) >>> 0
      }
      M_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.Xb3i(this.__wbg_ptr) >>> 0
      }
      m_() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.XLaY(this.__wbg_ptr) >>> 0
      }
      P_(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.dCKo(this.__wbg_ptr, pp) >>> 0
      }
      Y_(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.iVvL(this.__wbg_ptr, pp) >>> 0
      }
      x_(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.p6rY(this.__wbg_ptr, pp) >>> 0
      }
      Q_(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.V4gJ(this.__wbg_ptr, pp) >>> 0
      }
      lH(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.uJwg(this.__wbg_ptr, pp) >>> 0
      }
      VY() {
        this.__wbg_generation !== Hp && xp("yb");
        const pp = Po.YzOf(this.__wbg_ptr);
        var op = go(pp[0], pp[1]).slice();
        return Po.TrpK(pp[0], 4 * pp[1], 4), op
      }
      frame(pp, op, gp, Zp, Tp, zp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.quIZ(this.__wbg_ptr, pp, op, gp, Zp, Tp, zp) >>> 0
      }
      f_(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return 0 !== Po.ne2G(this.__wbg_ptr, pp)
      }
      Wb() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.m004(this.__wbg_ptr) >>> 0
      }
      jH(pp, op) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.r73c(this.__wbg_ptr, pp, op) >>> 0
      }
      N_(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.s0XB(this.__wbg_ptr, pp) >>> 0
      }
      oC() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.nDKA(this.__wbg_ptr) >>> 0
      }
      o5() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.IR9S(this.__wbg_ptr) >>> 0
      }
      Rb() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.O2tU(this.__wbg_ptr) >>> 0
      }
      B5(pp, op, gp, Zp, Tp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.b7Cw(this.__wbg_ptr, pp, op, gp, Zp, Tp) >>> 0
      }
      Y5(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.Q350(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      J9(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.R0gM(this.__wbg_ptr, pp, op, gp, Zp) >>> 0
      }
      G9(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.EivA(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      B3(pp, op) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.fpWM(this.__wbg_ptr, pp, op) >>> 0
      }
      J3(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.Dnuu(this.__wbg_ptr, pp) >>> 0
      }
      Nk() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.MNgR(this.__wbg_ptr) >>> 0
      }
      K3() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.hyBY(this.__wbg_ptr) >>> 0
      }
      Lb() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.qiCe(this.__wbg_ptr) >>> 0
      }
      H0(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.mwzN(this.__wbg_ptr, pp) >>> 0
      }
      W8() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.AF6Z(this.__wbg_ptr) >>> 0
      }
      K8() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.QFA0(this.__wbg_ptr) >>> 0
      }
      constructor(pp, op) {
        const gp = Po.hNsn(pp, op);
        return this.__wbg_ptr = gp, this.__wbg_generation = Hp, Qp.register(this, this.__wbg_ptr, this), this
      }
      Z2(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.wdju(this.__wbg_ptr, pp) >>> 0
      }
      tb() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.eMVB(this.__wbg_ptr) >>> 0
      }
      H6(pp, op) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.xpY3(this.__wbg_ptr, pp, op) >>> 0
      }
      ppp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.LNwn(this.__wbg_ptr, pp) >>> 0
      }
      opp(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.UFOk(this.__wbg_ptr, pp, op, gp, Zp) >>> 0
      }
      E1(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.EIMo(this.__wbg_ptr, pp) >>> 0
      }
      gpp() {
        this.__wbg_generation !== Hp && xp("yb"), Po.T9ma(this.__wbg_ptr)
      }
      Zpp() {
        this.__wbg_generation !== Hp && xp("yb"), Po.fMUy(this.__wbg_ptr)
      }
      Jb(pp, op) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.XZ7K(this.__wbg_ptr, pp, op) >>> 0
      }
      Tpp(pp) {
        this.__wbg_generation !== Hp && xp("yb"), Po.Gar0(this.__wbg_ptr, pp)
      }
      zpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.c1VU(this.__wbg_ptr, pp)
      }
      Opp() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.wG6I(this.__wbg_ptr) >>> 0
      }
      nb() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.SGBG(this.__wbg_ptr) >>> 0
      }
      Bpp() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.oGET(this.__wbg_ptr) >>> 0
      }
      F_(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.fdVa(this.__wbg_ptr, pp) >>> 0
      }
      Ipp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.r7ve(this.__wbg_ptr, pp) >>> 0
      }
      lpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.iaLg(this.__wbg_ptr, pp) >>> 0
      }
      jpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.eb3r(this.__wbg_ptr, pp) >>> 0
      }
      salvage(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.vAJr(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      qpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.RgCV(this.__wbg_ptr, pp) >>> 0
      }
      Cpp() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.B4Ag(this.__wbg_ptr) >>> 0
      }
      ipp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.rbMr(this.__wbg_ptr, pp) >>> 0
      }
      Upp(pp) {
        this.__wbg_generation !== Hp && xp("yb"), Po.rjfr(this.__wbg_ptr, pp)
      }
      rpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return 0 !== Po.wyC7(this.__wbg_ptr, tp(pp))
      }
      Pq(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.e8QF(this.__wbg_ptr, pp, op, gp, Zp) >>> 0
      }
      WH(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        const Zp = Mo(pp, Po.Xwes, Po.x1wD),
          Tp = Ho,
          zp = so(op, Po.Xwes),
          Op = Ho,
          Dp = Lo(gp, Po.Xwes),
          ap = Ho;
        return 0 !== Po.Fiow(this.__wbg_ptr, Zp, Tp, zp, Op, Dp, ap)
      }
      dpp(pp) {
        this.__wbg_generation !== Hp && xp("yb"), Po.rhkC(this.__wbg_ptr, pp)
      }
      Vpp(pp, op) {
        this.__wbg_generation !== Hp && xp("yb");
        return 0 !== Po.F11f(this.__wbg_ptr, pp, op)
      }
      vpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.fIQH(this.__wbg_ptr, pp) >>> 0
      }
      kb(pp, op) {
        this.__wbg_generation !== Hp && xp("yb"), Po.kE0L(this.__wbg_ptr, pp, op)
      }
      h_(pp) {
        this.__wbg_generation !== Hp && xp("yb"), Po.xG01(this.__wbg_ptr, tp(pp))
      }
      Spp(pp) {
        this.__wbg_generation !== Hp && xp("yb"), Po.JMjG(this.__wbg_ptr, pp)
      }
      Rpp(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.FFgS(this.__wbg_ptr, pp, op, gp) >>> 0
      }
      Fpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.OL6H(this.__wbg_ptr, pp) >>> 0
      }
      ypp(pp) {
        this.__wbg_generation !== Hp && xp("yb"), Po.Rs0o(this.__wbg_ptr, pp)
      }
      pY(pp) {
        this.__wbg_generation !== Hp && xp("yb"), Po.keA3(this.__wbg_ptr, pp)
      }
      spp(pp) {
        this.__wbg_generation !== Hp && xp("yb"), ep(pp, Op), pp.__wbg_generation !== Hp && xp("Renderer");
        var op = pp.__destroy_into_raw();
        Po.uniR(this.__wbg_ptr, op)
      }
      FY(pp, op, gp, Zp, Tp, zp) {
        this.__wbg_generation !== Hp && xp("yb");
        var Op = Fo(pp) ? 0 : yo(pp, Po.Xwes),
          Dp = Ho;
        const ap = Jo(op, Po.Xwes),
          Bp = Ho,
          Ip = ko(gp, Po.Xwes),
          lp = Ho,
          bp = so(Zp, Po.Xwes),
          jp = Ho;
        return 0 !== Po.Dh49(this.__wbg_ptr, Op, Dp, ap, Bp, Ip, lp, bp, jp, Tp, zp)
      }
      iL(pp, op) {
        this.__wbg_generation !== Hp && xp("yb");
        return 0 !== Po.iSp2(this.__wbg_ptr, pp, op)
      }
      Jpp(pp, op, gp, Zp, Tp) {
        this.__wbg_generation !== Hp && xp("yb");
        var zp = Fo(Tp) ? 0 : Jo(Tp, Po.Xwes),
          Op = Ho;
        Po.De4K(this.__wbg_ptr, pp, op, gp, Zp, zp, Op)
      }
      vY(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("yb");
        const Tp = ko(pp, Po.Xwes),
          zp = Ho,
          Op = so(op, Po.Xwes),
          Dp = Ho,
          ap = ko(gp, Po.Xwes),
          Bp = Ho;
        return 0 !== Po.trjv(this.__wbg_ptr, Tp, zp, Op, Dp, ap, Bp, Fo(Zp) ? 0 : tp(Zp))
      }
      Lpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        const op = Mo(pp, Po.Xwes, Po.x1wD),
          gp = Ho;
        return 0 !== Po.ABnO(this.__wbg_ptr, op, gp)
      }
      kpp() {
        this.__wbg_generation !== Hp && xp("yb");
        const pp = Po.HzRC(this.__wbg_ptr);
        return pp === Number.MAX_SAFE_INTEGER ? void 0 : pp
      }
      Mpp(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.rRYr(this.__wbg_ptr, pp) >>> 0
      }
      aY() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.enkH(this.__wbg_ptr) >>> 0
      }
      npp() {
        this.__wbg_generation !== Hp && xp("yb");
        const pp = Po.MM8a(this.__wbg_ptr);
        var op = go(pp[0], pp[1]).slice();
        return Po.TrpK(pp[0], 4 * pp[1], 4), op
      }
      Xpp() {
        this.__wbg_generation !== Hp && xp("yb");
        const pp = Po.B4sa(this.__wbg_ptr);
        return 16777215 === pp ? void 0 : 0 !== pp
      }
      Mb(pp) {
        this.__wbg_generation !== Hp && xp("yb");
        const op = Po.eG37(this.__wbg_ptr, pp);
        var gp = Np(op[0], op[1]).slice();
        return Po.TrpK(op[0], 8 * op[1], 8), gp
      }
      mpp() {
        this.__wbg_generation !== Hp && xp("yb");
        const pp = Po.n5Fg(this.__wbg_ptr);
        var op = oo(pp[0], pp[1]);
        return Po.TrpK(pp[0], 4 * pp[1], 4), op
      }
      Wpp(pp, op, gp, Zp, Tp) {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.jx8O(this.__wbg_ptr, pp, op, gp, Zp, Tp) >>> 0
      }
      Gpp() {
        this.__wbg_generation !== Hp && xp("yb");
        const pp = Po.fV0U(this.__wbg_ptr);
        var op = oo(pp[0], pp[1]);
        return Po.TrpK(pp[0], 4 * pp[1], 4), op
      }
      E_(pp, op) {
        this.__wbg_generation !== Hp && xp("yb");
        const gp = so(pp, Po.Xwes),
          Zp = Ho;
        Po.zZ07(this.__wbg_ptr, gp, Zp, op)
      }
      wpp() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.ro6o(this.__wbg_ptr) >>> 0
      }
      Ppp() {
        this.__wbg_generation !== Hp && xp("yb");
        return Po.PW66(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (Tp.prototype[Symbol.dispose] = Tp.prototype.free);
    class zp {
      __destroy_into_raw() {
        this.__wbg_generation !== Hp && xp("W4");
        const pp = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ep.unregister(this), pp
      }
      free() {
        if (this.__wbg_generation !== Hp) return void(this.__wbg_ptr = 0);
        const pp = this.__destroy_into_raw();
        Po.SE1F(pp, 0)
      }
      attach(pp) {
        this.__wbg_generation !== Hp && xp("W4"), ep(pp, Tp), pp.__wbg_generation !== Hp && xp("yb");
        return 0 !== Po.OnBu(this.__wbg_ptr, pp.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== Hp && xp("W4");
        return 0 !== Po.jAsv(this.__wbg_ptr)
      }
      close(pp) {
        this.__wbg_generation !== Hp && xp("W4");
        const op = Po.xpOw(this.__wbg_ptr, pp);
        var gp = Zo(op[0], op[1]).slice();
        return Po.TrpK(op[0], 1 * op[1], 1), gp
      }
      detach() {
        this.__wbg_generation !== Hp && xp("W4"), Po.CdbK(this.__wbg_ptr)
      }
      Hpp() {
        this.__wbg_generation !== Hp && xp("W4");
        return Po.L8Tl(this.__wbg_ptr) >>> 0
      }
      upp() {
        this.__wbg_generation !== Hp && xp("W4");
        return Po.IM2k(this.__wbg_ptr) >>> 0
      }
      frame(pp) {
        this.__wbg_generation !== Hp && xp("W4");
        return Po.L56g(this.__wbg_ptr, pp) >>> 0
      }
      xpp(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("W4");
        const Tp = Jo(Zp, Po.Xwes),
          zp = Ho;
        return Po.Df0G(this.__wbg_ptr, pp, op, gp, Tp, zp)
      }
      Qpp() {
        this.__wbg_generation !== Hp && xp("W4");
        return 0 !== Po.MsFb(this.__wbg_ptr)
      }
      Epp(pp, op) {
        this.__wbg_generation !== Hp && xp("W4");
        const gp = Jo(op, Po.Xwes),
          Zp = Ho;
        Po.qUcO(this.__wbg_ptr, pp, gp, Zp)
      }
      constructor() {
        const pp = Po.YBxO();
        return this.__wbg_ptr = pp, this.__wbg_generation = Hp, Ep.register(this, this.__wbg_ptr, this), this
      }
      open(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("W4");
        return 0 !== Po.QGVq(this.__wbg_ptr, pp, op, gp, Zp)
      }
      orbit(pp) {
        this.__wbg_generation !== Hp && xp("W4");
        const op = Po.gp1K(this.__wbg_ptr, pp);
        var gp = Np(op[0], op[1]).slice();
        return Po.TrpK(op[0], 8 * op[1], 8), gp
      }
      Ypp() {
        this.__wbg_generation !== Hp && xp("W4");
        const pp = Po.w8Rv(this.__wbg_ptr);
        var op = go(pp[0], pp[1]).slice();
        return Po.TrpK(pp[0], 4 * pp[1], 4), op
      }
      replay(pp) {
        this.__wbg_generation !== Hp && xp("W4");
        return Po.OgsN(this.__wbg_ptr, pp) >>> 0
      }
      resize(pp, op, gp) {
        this.__wbg_generation !== Hp && xp("W4"), Po.zU1M(this.__wbg_ptr, pp, op, gp)
      }
      hpp(pp) {
        this.__wbg_generation !== Hp && xp("W4");
        const op = Jo(pp, Po.Xwes),
          gp = Ho;
        return 0 !== Po.FSA0(this.__wbg_ptr, op, gp)
      }
      tpp(pp, op, gp, Zp, Tp, zp) {
        this.__wbg_generation !== Hp && xp("W4");
        const Op = Lo(gp, Po.Xwes),
          Dp = Ho,
          ap = Mo(Zp, Po.Xwes, Po.x1wD),
          Bp = Ho,
          Ip = Mo(Tp, Po.Xwes, Po.x1wD),
          lp = Ho,
          bp = Lo(zp, Po.Xwes),
          jp = Ho;
        Po.fPeD(this.__wbg_ptr, pp, op, Op, Dp, ap, Bp, Ip, lp, bp, jp)
      }
      fpp(pp, op, gp, Zp, Tp) {
        this.__wbg_generation !== Hp && xp("W4");
        const zp = Mo(op, Po.Xwes, Po.x1wD),
          Op = Ho;
        return Po.ffCJ(this.__wbg_ptr, pp, zp, Op, gp, Zp, Tp) >>> 0
      }
      Kpp(pp) {
        this.__wbg_generation !== Hp && xp("W4"), Po.vNnW(this.__wbg_ptr, pp)
      }
      Npp(pp, op, gp, Zp, Tp) {
        this.__wbg_generation !== Hp && xp("W4");
        const zp = Mo(gp, Po.Xwes, Po.x1wD),
          Op = Ho;
        return Po.EstV(this.__wbg_ptr, pp, op, zp, Op, Zp, Tp) >>> 0
      }
      oop(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("W4");
        const Tp = Mo(op, Po.Xwes, Po.x1wD),
          zp = Ho,
          Op = Mo(gp, Po.Xwes, Po.x1wD),
          Dp = Ho,
          ap = Mo(Zp, Po.Xwes, Po.x1wD),
          Bp = Ho;
        Po.dIUV(this.__wbg_ptr, pp, Tp, zp, Op, Dp, ap, Bp)
      }
      gop(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("W4"), Po.sW5x(this.__wbg_ptr, pp, op, gp, Zp)
      }
      Zop(pp, op, gp, Zp, Tp) {
        this.__wbg_generation !== Hp && xp("W4");
        const zp = Mo(gp, Po.Xwes, Po.x1wD),
          Op = Ho,
          Dp = Mo(Zp, Po.Xwes, Po.x1wD),
          ap = Ho;
        return Po.E9LG(this.__wbg_ptr, pp, op, zp, Op, Dp, ap, Tp) >>> 0
      }
      epp(pp, op, gp, Zp) {
        this.__wbg_generation !== Hp && xp("W4");
        const Tp = Mo(op, Po.Xwes, Po.x1wD),
          zp = Ho,
          Op = so(gp, Po.Xwes),
          Dp = Ho;
        return Po.rSI0(this.__wbg_ptr, pp, Tp, zp, Op, Dp, Zp) >>> 0
      }
      spp(pp) {
        this.__wbg_generation !== Hp && xp("W4"), ep(pp, Op), pp.__wbg_generation !== Hp && xp("Renderer");
        var op = pp.__destroy_into_raw();
        return 0 !== Po.eR1R(this.__wbg_ptr, op)
      }
      FY(pp, op, gp, Zp, Tp) {
        this.__wbg_generation !== Hp && xp("W4");
        var zp = Fo(pp) ? 0 : yo(pp, Po.Xwes),
          Op = Ho;
        const Dp = Jo(op, Po.Xwes),
          ap = Ho,
          Bp = ko(gp, Po.Xwes),
          Ip = Ho,
          lp = so(Zp, Po.Xwes),
          bp = Ho;
        return 0 !== Po.LXtq(this.__wbg_ptr, zp, Op, Dp, ap, Bp, Ip, lp, bp, Tp)
      }
      iL(pp, op) {
        this.__wbg_generation !== Hp && xp("W4");
        return 0 !== Po.YKkH(this.__wbg_ptr, pp, op)
      }
      zop() {
        this.__wbg_generation !== Hp && xp("W4");
        const pp = Po.nghu(this.__wbg_ptr);
        var op = go(pp[0], pp[1]).slice();
        return Po.TrpK(pp[0], 4 * pp[1], 4), op
      }
      Oop(pp) {
        this.__wbg_generation !== Hp && xp("W4");
        const op = Po.bspE(this.__wbg_ptr, pp);
        var gp = Zo(op[0], op[1]).slice();
        return Po.TrpK(op[0], 1 * op[1], 1), gp
      }
      Dop(pp) {
        this.__wbg_generation !== Hp && xp("W4");
        const op = Po.zWLT(this.__wbg_ptr, pp);
        var gp = go(op[0], op[1]).slice();
        return Po.TrpK(op[0], 4 * op[1], 4), gp
      }
    }
    Symbol.dispose && (zp.prototype[Symbol.dispose] = zp.prototype.free);
    class Op {
      static __wrap(pp) {
        const op = Object.create(Op.prototype);
        return op.__wbg_ptr = pp, op.__wbg_generation = Hp, hp.register(op, op.__wbg_ptr, op), op
      }
      __destroy_into_raw() {
        this.__wbg_generation !== Hp && xp("Renderer");
        const pp = this.__wbg_ptr;
        return this.__wbg_ptr = 0, hp.unregister(this), pp
      }
      free() {
        if (this.__wbg_generation !== Hp) return void(this.__wbg_ptr = 0);
        const pp = this.__destroy_into_raw();
        Po.MZno(pp, 0)
      }
    }

    function Dp(pp, op) {
      const gp = Mo(pp, Po.Xwes, Po.x1wD),
        Zp = Ho,
        Tp = Po.OFHo(gp, Zp, op);
      if (Tp[1]) throw no(Tp[0])
    }

    function ap() {
      Po.NBKB()
    }

    function Bp(pp) {
      return Po.Pl3A(pp)
    }

    function Ip() {
      return Po.KUDp()
    }

    function lp() {
      return Po.CBa6() >>> 0
    }

    function bp(pp) {
      return 0 !== Po.lurw(pp)
    }

    function jp(pp) {
      return 0 !== Po.Shq5(pp)
    }

    function qp(pp) {
      Po.xcIp(pp)
    }

    function Cp() {
      return Po.gPvu() >>> 0
    }

    function ip() {
      return Po.ZEOl() >>> 0
    }

    function Up() {
      return 0 !== Po.cgV6()
    }

    function rp(pp) {
      Po.wSBL(Fo(pp) ? 0 : tp(pp))
    }

    function dp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up) {
      return no(Po.TqJx(tp(pp), op, tp(gp), Zp, Tp, zp, Op, Fo(Dp) ? 16777215 : Dp ? 1 : 0, ap, Fo(Bp) ? Number.MAX_SAFE_INTEGER : Bp >>> 0, Ip, lp, Fo(bp) ? Number.MAX_SAFE_INTEGER : bp >>> 0, Fo(jp) ? Number.MAX_SAFE_INTEGER : jp >>> 0, Fo(qp) ? 16777215 : qp ? 1 : 0, Fo(Cp) ? 16777215 : Cp ? 1 : 0, Fo(ip) ? 16777215 : ip ? 1 : 0, Fo(Up) ? 16777215 : Up ? 1 : 0))
    }

    function Vp() {
      return Po.Jhwh() >>> 0
    }

    function vp(pp, op) {
      Po.tqdQ(pp, tp(op))
    }

    function Sp(pp, op) {
      Po.gTpz(pp, tp(op))
    }

    function Rp(pp, op, gp, Zp) {
      Po.xBUS(pp, op, gp, tp(Zp))
    }

    function Fp(pp, op) {
      Po.IkUE(pp, tp(op))
    }

    function Ap(pp) {
      Po.qHyR(pp)
    }

    function yp(pp) {
      Po.lav2(pp)
    }

    function sp(pp) {
      const op = Jo(pp, Po.Xwes),
        gp = Ho;
      return 0 !== Po.rUY4(op, gp)
    }

    function Jp(pp) {
      Po.OXxT(pp)
    }

    function Lp(pp) {
      var op = Fo(pp) ? 0 : Jo(pp, Po.Xwes),
        gp = Ho;
      const Zp = Po.Kcp6(op, gp);
      let Tp;
      return 0 !== Zp[0] && (Tp = oo(Zp[0], Zp[1]), Po.TrpK(Zp[0], 4 * Zp[1], 4)), Tp
    }

    function kp() {
      const pp = Po.eIwT();
      let op;
      return 0 !== pp[0] && (op = bo(pp[0], pp[1]), Po.TrpK(pp[0], 1 * pp[1], 1)), op
    }

    function Mp() {
      const pp = Po.J7Jq();
      let op;
      return 0 !== pp[0] && (op = bo(pp[0], pp[1]), Po.TrpK(pp[0], 1 * pp[1], 1)), op
    }

    function np(pp, op) {
      const gp = Po.TZHl(pp, op);
      let Zp;
      return 0 !== gp[0] && (Zp = bo(gp[0], gp[1]), Po.TrpK(gp[0], 1 * gp[1], 1)), Zp
    }

    function Xp() {
      let pp, op;
      try {
        const gp = Po.U0A6();
        return pp = gp[0], op = gp[1], bo(gp[0], gp[1])
      } finally {
        Po.TrpK(pp, op, 1)
      }
    }

    function mp(pp) {
      Po.DXzT(tp(pp))
    }

    function Wp(pp) {
      const op = {
        __proto__: null,
        K2iv: function(pp, op) {
          return tp(Error(bo(pp, op)))
        },
        JK1a: function(pp) {
          const op = Vo(pp),
            gp = "boolean" === typeof op ? op : void 0;
          return Fo(gp) ? 16777215 : gp ? 1 : 0
        },
        qAFQ: function(pp, op) {
          const gp = Mo(Kp(Vo(op)), Po.Xwes, Po.x1wD),
            Zp = Ho;
          zo().setInt32(pp + 4, Zp, !0), zo().setInt32(pp + 0, gp, !0)
        },
        FwCV: function(pp) {
          return "function" === typeof Vo(pp)
        },
        U789: function(pp) {
          const op = Vo(pp);
          return "object" === typeof op && null !== op
        },
        Vl9x: function(pp) {
          return void 0 === Vo(pp)
        },
        p921: function(pp, op) {
          const gp = Vo(op),
            Zp = "number" === typeof gp ? gp : void 0;
          zo().setFloat64(pp + 8, Fo(Zp) ? 0 : Zp, !0), zo().setInt32(pp + 0, !Fo(Zp), !0)
        },
        VyZD: function(pp) {
          throw no(pp)
        },
        uBtb: function(pp, op) {
          const gp = Vo(op),
            Zp = "string" === typeof gp ? gp : void 0;
          var Tp = Fo(Zp) ? 0 : Mo(Zp, Po.Xwes, Po.x1wD),
            zp = Ho;
          zo().setInt32(pp + 4, zp, !0), zo().setInt32(pp + 0, Tp, !0)
        },
        ssXu: function(pp, op) {
          throw new Error(bo(pp, op))
        },
        SNFt: function(pp) {
          Vo(pp)._wbg_cb_unref()
        },
        XGHa: function(pp, op) {
          Vo(pp).activeTexture(op >>> 0)
        },
        raqf: function(pp, op) {
          Vo(pp).activeTexture(op >>> 0)
        },
        T8Sy: function() {
          return vo((function(pp, op, gp, Zp) {
            Vo(pp).addEventListener(bo(op, gp), Vo(Zp))
          }), arguments)
        },
        lDTK: function(pp, op, gp) {
          Vo(pp).attachShader(Vo(op), Vo(gp))
        },
        Df3y: function(pp, op, gp) {
          Vo(pp).attachShader(Vo(op), Vo(gp))
        },
        gomi: function(pp, op, gp) {
          Vo(pp).beginQuery(op >>> 0, Vo(gp))
        },
        qPCj: function(pp, op) {
          Vo(pp).beginTransformFeedback(op >>> 0)
        },
        TRnh: function(pp, op, gp, Zp) {
          Vo(pp).bindBufferBase(op >>> 0, gp >>> 0, Vo(Zp))
        },
        NFHm: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).bindBufferRange(op >>> 0, gp >>> 0, Vo(Zp), Tp, zp)
        },
        Z7hV: function(pp, op, gp) {
          Vo(pp).bindBuffer(op >>> 0, Vo(gp))
        },
        Miak: function(pp, op, gp) {
          Vo(pp).bindBuffer(op >>> 0, Vo(gp))
        },
        vWo4: function(pp, op, gp) {
          Vo(pp).bindFramebuffer(op >>> 0, Vo(gp))
        },
        F7cC: function(pp, op, gp) {
          Vo(pp).bindFramebuffer(op >>> 0, Vo(gp))
        },
        sqYq: function(pp, op, gp) {
          Vo(pp).bindRenderbuffer(op >>> 0, Vo(gp))
        },
        M4DT: function(pp, op, gp) {
          Vo(pp).bindRenderbuffer(op >>> 0, Vo(gp))
        },
        skEc: function(pp, op, gp) {
          Vo(pp).bindSampler(op >>> 0, Vo(gp))
        },
        Poxj: function(pp, op, gp) {
          Vo(pp).bindTexture(op >>> 0, Vo(gp))
        },
        tVMp: function(pp, op, gp) {
          Vo(pp).bindTexture(op >>> 0, Vo(gp))
        },
        BdUz: function(pp, op, gp) {
          Vo(pp).bindTransformFeedback(op >>> 0, Vo(gp))
        },
        Pi2y: function(pp, op) {
          Vo(pp).bindVertexArrayOES(Vo(op))
        },
        xQ9Y: function(pp, op) {
          Vo(pp).bindVertexArray(Vo(op))
        },
        wGCr: function(pp, op, gp) {
          Vo(pp).blendEquationSeparate(op >>> 0, gp >>> 0)
        },
        gMNH: function(pp, op, gp) {
          Vo(pp).blendEquationSeparate(op >>> 0, gp >>> 0)
        },
        DcR1: function(pp, op, gp, Zp, Tp) {
          Vo(pp).blendFuncSeparate(op >>> 0, gp >>> 0, Zp >>> 0, Tp >>> 0)
        },
        ckiA: function(pp, op, gp, Zp, Tp) {
          Vo(pp).blendFuncSeparate(op >>> 0, gp >>> 0, Zp >>> 0, Tp >>> 0)
        },
        mToK: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
          Vo(pp).blitFramebuffer(op, gp, Zp, Tp, zp, Op, Dp, ap, Bp >>> 0, Ip >>> 0)
        },
        VG4b: function(pp, op, gp, Zp) {
          Vo(pp).bufferData(op >>> 0, gp, Zp >>> 0)
        },
        OKrH: function(pp, op, gp, Zp) {
          Vo(pp).bufferData(op >>> 0, gp, Zp >>> 0)
        },
        oC8Z: function(pp, op, gp, Zp, Tp) {
          Vo(pp).bufferSubData(op >>> 0, gp, Zo(Zp, Tp))
        },
        cRYb: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp) {
            return tp(Vo(pp).call(Vo(op), Vo(gp), Vo(Zp), Vo(Tp), Vo(zp)))
          }), arguments)
        },
        OeMx: function() {
          return vo((function(pp, op, gp) {
            return tp(Vo(pp).call(Vo(op), Vo(gp)))
          }), arguments)
        },
        ULkU: function(pp) {
          Vo(pp).call()
        },
        hyif: function() {
          return vo((function(pp, op) {
            return tp(Vo(pp).call(Vo(op)))
          }), arguments)
        },
        Mz5F: function(pp, op, gp, Zp, Tp) {
          Vo(pp).clearColor(op, gp, Zp, Tp)
        },
        v9Pu: function(pp, op, gp, Zp, Tp) {
          Vo(pp).clearColor(op, gp, Zp, Tp)
        },
        xTjZ: function(pp, op) {
          Vo(pp).clearDepth(op)
        },
        SXvV: function(pp, op) {
          Vo(pp).clearDepth(op)
        },
        Q4rt: function(pp, op, gp, Zp, Tp) {
          Vo(pp).clearRect(op, gp, Zp, Tp)
        },
        nyx8: function(pp, op) {
          Vo(pp).clear(op >>> 0)
        },
        euJA: function(pp, op) {
          Vo(pp).clear(op >>> 0)
        },
        LYLy: function(pp) {
          Vo(pp).close()
        },
        QiRw: function(pp, op, gp, Zp, Tp) {
          Vo(pp).colorMask(0 !== op, 0 !== gp, 0 !== Zp, 0 !== Tp)
        },
        fdfD: function(pp, op, gp, Zp, Tp) {
          Vo(pp).colorMask(0 !== op, 0 !== gp, 0 !== Zp, 0 !== Tp)
        },
        SLk8: function(pp, op) {
          Vo(pp).compileShader(Vo(op))
        },
        XJyR: function(pp, op) {
          Vo(pp).compileShader(Vo(op))
        },
        uuvU: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).copyBufferSubData(op >>> 0, gp >>> 0, Zp, Tp, zp)
        },
        TVKK: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
          Vo(pp).copyTexSubImage2D(op >>> 0, gp, Zp, Tp, zp, Op, Dp, ap)
        },
        VSPh: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
          Vo(pp).copyTexSubImage2D(op >>> 0, gp, Zp, Tp, zp, Op, Dp, ap)
        },
        N1Ak: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
          Vo(pp).copyTexSubImage3D(op >>> 0, gp, Zp, Tp, zp, Op, Dp, ap, Bp)
        },
        KwmX: function(pp) {
          const op = Vo(pp).createBuffer();
          return Fo(op) ? 0 : tp(op)
        },
        LOtK: function(pp) {
          const op = Vo(pp).createBuffer();
          return Fo(op) ? 0 : tp(op)
        },
        Efpp: function() {
          return vo((function(pp, op, gp) {
            return tp(Vo(pp).createElement(bo(op, gp)))
          }), arguments)
        },
        OOiP: function(pp) {
          const op = Vo(pp).createFramebuffer();
          return Fo(op) ? 0 : tp(op)
        },
        f32z: function(pp) {
          const op = Vo(pp).createFramebuffer();
          return Fo(op) ? 0 : tp(op)
        },
        uEil: function(pp) {
          const op = Vo(pp).createProgram();
          return Fo(op) ? 0 : tp(op)
        },
        LMGQ: function(pp) {
          const op = Vo(pp).createProgram();
          return Fo(op) ? 0 : tp(op)
        },
        BYwG: function(pp) {
          const op = Vo(pp).createQuery();
          return Fo(op) ? 0 : tp(op)
        },
        L1Nz: function(pp) {
          const op = Vo(pp).createRenderbuffer();
          return Fo(op) ? 0 : tp(op)
        },
        l2V2: function(pp) {
          const op = Vo(pp).createRenderbuffer();
          return Fo(op) ? 0 : tp(op)
        },
        mMZO: function(pp) {
          const op = Vo(pp).createSampler();
          return Fo(op) ? 0 : tp(op)
        },
        WVSL: function(pp, op) {
          const gp = Vo(pp).createShader(op >>> 0);
          return Fo(gp) ? 0 : tp(gp)
        },
        N5BW: function(pp, op) {
          const gp = Vo(pp).createShader(op >>> 0);
          return Fo(gp) ? 0 : tp(gp)
        },
        ksEW: function(pp) {
          const op = Vo(pp).createTexture();
          return Fo(op) ? 0 : tp(op)
        },
        XiLI: function(pp) {
          const op = Vo(pp).createTexture();
          return Fo(op) ? 0 : tp(op)
        },
        XQ0s: function(pp) {
          const op = Vo(pp).createTransformFeedback();
          return Fo(op) ? 0 : tp(op)
        },
        L68u: function(pp) {
          const op = Vo(pp).createVertexArrayOES();
          return Fo(op) ? 0 : tp(op)
        },
        zppG: function(pp) {
          const op = Vo(pp).createVertexArray();
          return Fo(op) ? 0 : tp(op)
        },
        QkMz: function(pp, op) {
          Vo(pp).cullFace(op >>> 0)
        },
        XfUl: function(pp, op) {
          Vo(pp).cullFace(op >>> 0)
        },
        v44s: function(pp, op) {
          Vo(pp).deleteBuffer(Vo(op))
        },
        es7q: function(pp, op) {
          Vo(pp).deleteBuffer(Vo(op))
        },
        bfXO: function(pp, op) {
          Vo(pp).deleteFramebuffer(Vo(op))
        },
        VGHM: function(pp, op) {
          Vo(pp).deleteFramebuffer(Vo(op))
        },
        LeAl: function(pp, op) {
          Vo(pp).deleteProgram(Vo(op))
        },
        rOzL: function(pp, op) {
          Vo(pp).deleteProgram(Vo(op))
        },
        DnzO: function(pp, op) {
          Vo(pp).deleteQuery(Vo(op))
        },
        a842: function(pp, op) {
          Vo(pp).deleteRenderbuffer(Vo(op))
        },
        JShF: function(pp, op) {
          Vo(pp).deleteRenderbuffer(Vo(op))
        },
        TrYn: function(pp, op) {
          Vo(pp).deleteSampler(Vo(op))
        },
        VMD5: function(pp, op) {
          Vo(pp).deleteShader(Vo(op))
        },
        CRWg: function(pp, op) {
          Vo(pp).deleteShader(Vo(op))
        },
        ID0V: function(pp, op) {
          Vo(pp).deleteSync(Vo(op))
        },
        qvwY: function(pp, op) {
          Vo(pp).deleteTexture(Vo(op))
        },
        ACFB: function(pp, op) {
          Vo(pp).deleteTexture(Vo(op))
        },
        qCFv: function(pp, op) {
          Vo(pp).deleteTransformFeedback(Vo(op))
        },
        Srb2: function(pp, op) {
          Vo(pp).deleteVertexArrayOES(Vo(op))
        },
        AQAT: function(pp, op) {
          Vo(pp).deleteVertexArray(Vo(op))
        },
        NGCj: function(pp, op) {
          Vo(pp).depthFunc(op >>> 0)
        },
        grTJ: function(pp, op) {
          Vo(pp).depthFunc(op >>> 0)
        },
        Q5gU: function(pp, op) {
          Vo(pp).depthMask(0 !== op)
        },
        MK1w: function(pp, op) {
          Vo(pp).depthMask(0 !== op)
        },
        UYhO: function(pp, op, gp) {
          Vo(pp).depthRange(op, gp)
        },
        JIoR: function(pp, op, gp) {
          Vo(pp).depthRange(op, gp)
        },
        gn5K: function(pp, op, gp) {
          Vo(pp).detachShader(Vo(op), Vo(gp))
        },
        epTk: function(pp, op, gp) {
          Vo(pp).detachShader(Vo(op), Vo(gp))
        },
        E8Se: function(pp, op) {
          Vo(pp).disable(op >>> 0)
        },
        lpEa: function(pp, op) {
          Vo(pp).disable(op >>> 0)
        },
        c32e: function(pp) {
          const op = Vo(pp).document;
          return Fo(op) ? 0 : tp(op)
        },
        UWsb: function(pp, op, gp, Zp, Tp) {
          Vo(pp).drawArraysInstancedANGLE(op >>> 0, gp, Zp, Tp)
        },
        Zth7: function(pp, op, gp, Zp, Tp) {
          Vo(pp).drawArraysInstanced(op >>> 0, gp, Zp, Tp)
        },
        H0fo: function(pp, op, gp, Zp) {
          Vo(pp).drawArrays(op >>> 0, gp, Zp)
        },
        uUfe: function(pp, op, gp, Zp) {
          Vo(pp).drawArrays(op >>> 0, gp, Zp)
        },
        vrAA: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).drawElementsInstancedANGLE(op >>> 0, gp, Zp >>> 0, Tp, zp)
        },
        hfjy: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).drawElementsInstanced(op >>> 0, gp, Zp >>> 0, Tp, zp)
        },
        tuL9: function(pp, op, gp, Zp, Tp) {
          Vo(pp).drawElements(op >>> 0, gp, Zp >>> 0, Tp)
        },
        eSm0: function(pp, op, gp, Zp, Tp) {
          Vo(pp).drawElements(op >>> 0, gp, Zp >>> 0, Tp)
        },
        xw2p: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
            Vo(pp).drawImage(Vo(op), gp, Zp, Tp, zp, Op, Dp, ap, Bp)
          }), arguments)
        },
        HQKE: function(pp) {
          return Vo(pp).drawingBufferHeight
        },
        Qpcy: function(pp) {
          return Vo(pp).drawingBufferWidth
        },
        WqQO: function(pp, op) {
          Vo(pp).enableVertexAttribArray(op >>> 0)
        },
        Cwsz: function(pp, op) {
          Vo(pp).enableVertexAttribArray(op >>> 0)
        },
        Hj1q: function(pp, op) {
          Vo(pp).enable(op >>> 0)
        },
        EW7s: function(pp, op) {
          Vo(pp).enable(op >>> 0)
        },
        CmBK: function(pp, op) {
          Vo(pp).endQuery(op >>> 0)
        },
        Ghox: function(pp) {
          Vo(pp).endTransformFeedback()
        },
        r1aM: function(pp) {
          console.error(Vo(pp))
        },
        O6RY: function(pp, op) {
          console.error(bo(pp, op))
        },
        SlBh: function(pp, op, gp) {
          const Zp = Vo(pp).fenceSync(op >>> 0, gp >>> 0);
          return Fo(Zp) ? 0 : tp(Zp)
        },
        eYuS: function(pp) {
          Vo(pp).flush()
        },
        cJFz: function(pp) {
          Vo(pp).flush()
        },
        fQq7: function(pp, op, gp, Zp, Tp) {
          Vo(pp).framebufferRenderbuffer(op >>> 0, gp >>> 0, Zp >>> 0, Vo(Tp))
        },
        dPjL: function(pp, op, gp, Zp, Tp) {
          Vo(pp).framebufferRenderbuffer(op >>> 0, gp >>> 0, Zp >>> 0, Vo(Tp))
        },
        boIv: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).framebufferTexture2D(op >>> 0, gp >>> 0, Zp >>> 0, Vo(Tp), zp)
        },
        JoxP: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).framebufferTexture2D(op >>> 0, gp >>> 0, Zp >>> 0, Vo(Tp), zp)
        },
        PggH: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).framebufferTextureLayer(op >>> 0, gp >>> 0, Vo(Zp), Tp, zp)
        },
        M1YD: function(pp, op) {
          Vo(pp).frontFace(op >>> 0)
        },
        u2Gb: function(pp, op) {
          Vo(pp).frontFace(op >>> 0)
        },
        i8py: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
            return Vo(pp).gameCall(op >>> 0, gp, Zp, Tp, zp, Op, Dp, ap, Bp)
          }), arguments)
        },
        xRFK: function(pp, op) {
          Vo(pp).generateMipmap(op >>> 0)
        },
        BlHE: function(pp, op) {
          Vo(pp).generateMipmap(op >>> 0)
        },
        ukCj: function() {
          return vo((function(pp, op, gp, Zp) {
            return tp(Vo(pp).getActiveUniformBlockParameter(Vo(op), gp >>> 0, Zp >>> 0))
          }), arguments)
        },
        Qaj3: function(pp, op, gp, Zp) {
          Vo(pp).getBufferSubData(op >>> 0, gp, Vo(Zp))
        },
        fr84: function() {
          return vo((function(pp, op, gp, Zp) {
            const Tp = Vo(pp).getContext(bo(op, gp), Vo(Zp));
            return Fo(Tp) ? 0 : tp(Tp)
          }), arguments)
        },
        hqu0: function() {
          return vo((function(pp, op, gp, Zp) {
            const Tp = Vo(pp).getContext(bo(op, gp), Vo(Zp));
            return Fo(Tp) ? 0 : tp(Tp)
          }), arguments)
        },
        rR1I: function() {
          return vo((function(pp, op, gp) {
            const Zp = Vo(pp).getContext(bo(op, gp));
            return Fo(Zp) ? 0 : tp(Zp)
          }), arguments)
        },
        a2iH: function(pp) {
          return Vo(pp).getError()
        },
        VMIh: function(pp) {
          return Vo(pp).getError()
        },
        NyVg: function() {
          return vo((function(pp, op, gp) {
            const Zp = Vo(pp).getExtension(bo(op, gp));
            return Fo(Zp) ? 0 : tp(Zp)
          }), arguments)
        },
        urj5: function() {
          return vo((function(pp, op, gp, Zp) {
            const Tp = Vo(op).getItem(bo(gp, Zp));
            var zp = Fo(Tp) ? 0 : Mo(Tp, Po.Xwes, Po.x1wD),
              Op = Ho;
            zo().setInt32(pp + 4, Op, !0), zo().setInt32(pp + 0, zp, !0)
          }), arguments)
        },
        cJ0J: function() {
          return vo((function(pp, op) {
            return tp(Vo(pp).getParameter(op >>> 0))
          }), arguments)
        },
        UMtI: function() {
          return vo((function(pp, op) {
            return tp(Vo(pp).getParameter(op >>> 0))
          }), arguments)
        },
        l1FJ: function(pp, op, gp) {
          const Zp = Vo(op).getProgramInfoLog(Vo(gp));
          var Tp = Fo(Zp) ? 0 : Mo(Zp, Po.Xwes, Po.x1wD),
            zp = Ho;
          zo().setInt32(pp + 4, zp, !0), zo().setInt32(pp + 0, Tp, !0)
        },
        Irdt: function(pp, op, gp) {
          const Zp = Vo(op).getProgramInfoLog(Vo(gp));
          var Tp = Fo(Zp) ? 0 : Mo(Zp, Po.Xwes, Po.x1wD),
            zp = Ho;
          zo().setInt32(pp + 4, zp, !0), zo().setInt32(pp + 0, Tp, !0)
        },
        dlrx: function(pp, op, gp) {
          return tp(Vo(pp).getProgramParameter(Vo(op), gp >>> 0))
        },
        wf11: function(pp, op, gp) {
          return tp(Vo(pp).getProgramParameter(Vo(op), gp >>> 0))
        },
        YmG8: function() {
          return vo((function(pp, op, gp, Zp) {
            const Tp = Mo(Vo(op).getPropertyValue(bo(gp, Zp)), Po.Xwes, Po.x1wD),
              zp = Ho;
            zo().setInt32(pp + 4, zp, !0), zo().setInt32(pp + 0, Tp, !0)
          }), arguments)
        },
        SnpS: function(pp, op, gp) {
          return tp(Vo(pp).getQueryParameter(Vo(op), gp >>> 0))
        },
        CkNc: function(pp, op, gp) {
          const Zp = Vo(op).getShaderInfoLog(Vo(gp));
          var Tp = Fo(Zp) ? 0 : Mo(Zp, Po.Xwes, Po.x1wD),
            zp = Ho;
          zo().setInt32(pp + 4, zp, !0), zo().setInt32(pp + 0, Tp, !0)
        },
        qMYA: function(pp, op, gp) {
          const Zp = Vo(op).getShaderInfoLog(Vo(gp));
          var Tp = Fo(Zp) ? 0 : Mo(Zp, Po.Xwes, Po.x1wD),
            zp = Ho;
          zo().setInt32(pp + 4, zp, !0), zo().setInt32(pp + 0, Tp, !0)
        },
        r2ib: function(pp) {
          const op = Vo(pp).getSupportedExtensions();
          return Fo(op) ? 0 : tp(op)
        },
        g2LI: function(pp, op, gp) {
          return tp(Vo(pp).getSyncParameter(Vo(op), gp >>> 0))
        },
        XgkI: function(pp, op, gp, Zp) {
          return Vo(pp).getUniformBlockIndex(Vo(op), bo(gp, Zp))
        },
        eicG: function(pp, op, gp, Zp) {
          const Tp = Vo(pp).getUniformLocation(Vo(op), bo(gp, Zp));
          return Fo(Tp) ? 0 : tp(Tp)
        },
        xvFR: function(pp, op, gp, Zp) {
          const Tp = Vo(pp).getUniformLocation(Vo(op), bo(gp, Zp));
          return Fo(Tp) ? 0 : tp(Tp)
        },
        F2Jc: function() {
          return vo((function(pp, op) {
            return tp(Reflect.get(Vo(pp), Vo(op)))
          }), arguments)
        },
        yoqM: function(pp, op) {
          return tp(Vo(pp)[op >>> 0])
        },
        ieYO: function(pp, op, gp, Zp) {
          const Tp = Vo(op).get(bo(gp, Zp));
          var zp = Fo(Tp) ? 0 : Mo(Tp, Po.Xwes, Po.x1wD),
            Op = Ho;
          zo().setInt32(pp + 4, Op, !0), zo().setInt32(pp + 0, zp, !0)
        },
        FfU9: function(pp, op) {
          return tp(Vo(pp)[op >>> 0])
        },
        RLDB: function() {
          return vo((function(pp, op) {
            return Reflect.has(Vo(pp), Vo(op))
          }), arguments)
        },
        gRiI: function(pp) {
          return Vo(pp).height
        },
        C66x: function(pp) {
          return Vo(pp).height
        },
        O3q5: function(pp) {
          return Vo(pp).height
        },
        ldZW: function(pp) {
          console.info(Vo(pp))
        },
        nil2: function(pp) {
          let op;
          try {
            op = Vo(pp) instanceof CanvasRenderingContext2D
          } catch (gp) {
            op = !1
          }
          return op
        },
        Zj5J: function(pp) {
          let op;
          try {
            op = Vo(pp) instanceof Error
          } catch (gp) {
            op = !1
          }
          return op
        },
        LHft: function(pp) {
          let op;
          try {
            op = Vo(pp) instanceof HTMLCanvasElement
          } catch (gp) {
            op = !1
          }
          return op
        },
        sUM2: function(pp) {
          let op;
          try {
            op = Vo(pp) instanceof ImageBitmap
          } catch (gp) {
            op = !1
          }
          return op
        },
        eluX: function(pp) {
          let op;
          try {
            op = Vo(pp) instanceof OffscreenCanvas
          } catch (gp) {
            op = !1
          }
          return op
        },
        QhuJ: function(pp) {
          let op;
          try {
            op = Vo(pp) instanceof Performance
          } catch (gp) {
            op = !1
          }
          return op
        },
        Dy9Z: function(pp) {
          let op;
          try {
            op = Vo(pp) instanceof WebGL2RenderingContext
          } catch (gp) {
            op = !1
          }
          return op
        },
        uZwy: function(pp) {
          let op;
          try {
            op = Vo(pp) instanceof Window
          } catch (gp) {
            op = !1
          }
          return op
        },
        MMFN: function() {
          return vo((function(pp, op, gp) {
            Vo(pp).invalidateFramebuffer(op >>> 0, Vo(gp))
          }), arguments)
        },
        hvKG: function(pp) {
          return Array.isArray(Vo(pp))
        },
        xerS: function(pp) {
          return Vo(pp).isContextLost()
        },
        ask0: function(pp) {
          return Vo(pp).length
        },
        ZR4J: function(pp) {
          return Vo(pp).length
        },
        YoYw: function(pp, op) {
          Vo(pp).linkProgram(Vo(op))
        },
        V0te: function(pp, op) {
          Vo(pp).linkProgram(Vo(op))
        },
        T7tg: function() {
          return vo((function(pp) {
            const op = Vo(pp).localStorage;
            return Fo(op) ? 0 : tp(op)
          }), arguments)
        },
        B0ol: function(pp) {
          return tp(Vo(pp).location)
        },
        lgJS: function(pp) {
          Vo(pp).loseContext()
        },
        HqhD: function(pp) {
          return tp(Vo(pp).message)
        },
        oGIF: function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
          Vo(pp).multiDrawArraysWEBGL(op >>> 0, po(gp, Zp), Tp >>> 0, po(zp, Op), Dp >>> 0, ap)
        },
        Kn7U: function(pp) {
          return tp(Vo(pp).name)
        },
        kRP5: function(pp, op) {
          return tp(new Error(bo(pp, op)))
        },
        TXDW: function() {
          return tp(new Object)
        },
        OzHO: function() {
          return vo((function(pp, op) {
            return tp(new OffscreenCanvas(pp >>> 0, op >>> 0))
          }), arguments)
        },
        Jzf2: function() {
          return tp(new Array)
        },
        BVOv: function(pp, op) {
          return tp(new Uint8Array(Zo(pp, op)))
        },
        GVqp: function(pp, op) {
          try {
            var gp = {
              a: pp,
              b: op
            };
            const Zp = new Promise(((pp, op) => {
              const Zp = gp.a;
              gp.a = 0;
              try {
                return function(pp, op, gp, Zp) {
                  Po.etDW(pp, op, tp(gp), tp(Zp))
                }(Zp, gp.b, pp, op)
              } finally {
                gp.a = Zp
              }
            }));
            return tp(Zp)
          } finally {
            gp.a = 0
          }
        },
        i9B3: function() {
          return vo((function(pp, op) {
            return tp(new URLSearchParams(bo(pp, op)))
          }), arguments)
        },
        hdv1: function() {
          return performance.now()
        },
        d9vX: function(pp) {
          return Performance.prototype.now.call(Vo(pp))
        },
        qvKX: function() {
          return Date.now()
        },
        VlJA: function() {
          return Date.now()
        },
        UpJZ: function(pp, op, gp) {
          Vo(pp).pixelStorei(op >>> 0, gp)
        },
        qqN4: function(pp, op, gp) {
          Vo(pp).pixelStorei(op >>> 0, gp)
        },
        C8dd: function(pp, op, gp) {
          Vo(pp).polygonOffset(op, gp)
        },
        xpVQ: function(pp, op, gp) {
          Vo(pp).polygonOffset(op, gp)
        },
        vrnd: function(pp) {
          Vo(pp).preventDefault()
        },
        nja9: function(pp, op, gp, Zp) {
          return Vo(pp).probe(op >>> 0, gp >>> 0, Zp >>> 0)
        },
        Qh7M: function(pp, op, gp) {
          Uint8Array.prototype.set.call(Zo(pp, op), Vo(gp))
        },
        zfgi: function(pp, op) {
          return Vo(pp).push(Vo(op))
        },
        pBHe: function(pp) {
          return tp(Vo(pp).queueMicrotask)
        },
        gBCY: function(pp) {
          queueMicrotask(Vo(pp))
        },
        vHNH: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp) {
            Vo(pp).readPixels(op, gp, Zp, Tp, zp >>> 0, Op >>> 0, Vo(Dp))
          }), arguments)
        },
        aDDV: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp) {
            Vo(pp).readPixels(op, gp, Zp, Tp, zp >>> 0, Op >>> 0, Vo(Dp))
          }), arguments)
        },
        hVtG: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp) {
            Vo(pp).readPixels(op, gp, Zp, Tp, zp >>> 0, Op >>> 0, Dp)
          }), arguments)
        },
        SaW5: function() {
          return vo((function(pp, op, gp, Zp) {
            Vo(pp).removeEventListener(bo(op, gp), Vo(Zp))
          }), arguments)
        },
        m5Ye: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).renderbufferStorageMultisample(op >>> 0, gp, Zp >>> 0, Tp, zp)
        },
        OuVk: function(pp, op, gp, Zp, Tp) {
          Vo(pp).renderbufferStorage(op >>> 0, gp >>> 0, Zp, Tp)
        },
        Jcpn: function(pp, op, gp, Zp, Tp) {
          Vo(pp).renderbufferStorage(op >>> 0, gp >>> 0, Zp, Tp)
        },
        NSL6: function(pp) {
          return tp(Op.__wrap(pp))
        },
        K1gu: function(pp) {
          return tp(Promise.resolve(Vo(pp)))
        },
        eMvQ: function(pp) {
          Vo(pp).restoreContext()
        },
        whGR: function(pp, op, gp, Zp) {
          Vo(pp).samplerParameterf(Vo(op), gp >>> 0, Zp)
        },
        FLI0: function(pp, op, gp, Zp) {
          Vo(pp).samplerParameteri(Vo(op), gp >>> 0, Zp)
        },
        XBqF: function() {
          return vo((function(pp, op) {
            const gp = Mo(Vo(op).search, Po.Xwes, Po.x1wD),
              Zp = Ho;
            zo().setInt32(pp + 4, Zp, !0), zo().setInt32(pp + 0, gp, !0)
          }), arguments)
        },
        LlVA: function() {
          return vo((function(pp, op, gp) {
            return Vo(pp).setTimeout(Vo(op), gp)
          }), arguments)
        },
        u9En: function() {
          return vo((function(pp, op, gp) {
            return Reflect.set(Vo(pp), Vo(op), Vo(gp))
          }), arguments)
        },
        nETM: function(pp, op) {
          Vo(pp).alpha = 0 !== op
        },
        Du1e: function(pp, op) {
          Vo(pp).antialias = 0 !== op
        },
        bL6u: function(pp, op) {
          Vo(pp).depth = 0 !== op
        },
        xGcf: function(pp, op) {
          Vo(pp).height = op >>> 0
        },
        ZHO5: function(pp, op) {
          Vo(pp).height = op >>> 0
        },
        B3at: function(pp, op) {
          Vo(pp).powerPreference = Pp[op]
        },
        HeKa: function(pp, op) {
          Vo(pp).premultipliedAlpha = 0 !== op
        },
        kHmB: function(pp, op) {
          Vo(pp).preserveDrawingBuffer = 0 !== op
        },
        E7oN: function(pp, op) {
          Vo(pp).stencil = 0 !== op
        },
        AAdX: function(pp, op) {
          Vo(pp).width = op >>> 0
        },
        MEvP: function(pp, op) {
          Vo(pp).width = op >>> 0
        },
        muYn: function(pp, op, gp, Zp) {
          Vo(pp).shaderSource(Vo(op), bo(gp, Zp))
        },
        eaXj: function(pp, op, gp, Zp) {
          Vo(pp).shaderSource(Vo(op), bo(gp, Zp))
        },
        yZOh: function() {
          const pp = "undefined" === typeof global ? null : global;
          return Fo(pp) ? 0 : tp(pp)
        },
        LgxT: function() {
          const pp = "undefined" === typeof globalThis ? null : globalThis;
          return Fo(pp) ? 0 : tp(pp)
        },
        i8tt: function() {
          const pp = "undefined" === typeof self ? null : self;
          return Fo(pp) ? 0 : tp(pp)
        },
        STdl: function() {
          const pp = "undefined" === typeof window ? null : window;
          return Fo(pp) ? 0 : tp(pp)
        },
        VHE4: function(pp) {
          return tp(Vo(pp).style)
        },
        DpRv: function(pp, op, gp) {
          return tp(Vo(pp).subarray(op >>> 0, gp >>> 0))
        },
        Nk2r: function(pp, op, gp, Zp) {
          Vo(pp).texParameterf(op >>> 0, gp >>> 0, Zp)
        },
        X239: function(pp, op, gp, Zp) {
          Vo(pp).texParameterf(op >>> 0, gp >>> 0, Zp)
        },
        dTyw: function(pp, op, gp, Zp) {
          Vo(pp).texParameteri(op >>> 0, gp >>> 0, Zp)
        },
        AxPA: function(pp, op, gp, Zp) {
          Vo(pp).texParameteri(op >>> 0, gp >>> 0, Zp)
        },
        tmUW: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).texStorage2D(op >>> 0, gp, Zp >>> 0, Tp, zp)
        },
        xTtW: function(pp, op, gp, Zp, Tp, zp, Op) {
          Vo(pp).texStorage3D(op >>> 0, gp, Zp >>> 0, Tp, zp, Op)
        },
        ENHy: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
            Vo(pp).texSubImage2D(op >>> 0, gp, Zp, Tp, zp, Op, Dp >>> 0, ap >>> 0, Vo(Bp))
          }), arguments)
        },
        Kk15: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
            Vo(pp).texSubImage2D(op >>> 0, gp, Zp, Tp, zp, Op, Dp >>> 0, ap >>> 0, Vo(Bp))
          }), arguments)
        },
        yGJu: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
            Vo(pp).texSubImage2D(op >>> 0, gp, Zp, Tp, zp, Op, Dp >>> 0, ap >>> 0, Vo(Bp))
          }), arguments)
        },
        os5d: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
            Vo(pp).texSubImage2D(op >>> 0, gp, Zp, Tp, zp, Op, Dp >>> 0, ap >>> 0, Vo(Bp))
          }), arguments)
        },
        QWlF: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp) {
            Vo(pp).texSubImage3D(op >>> 0, gp, Zp, Tp, zp, Op, Dp, ap, Bp >>> 0, Ip >>> 0, Vo(lp))
          }), arguments)
        },
        v3gN: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp) {
            Vo(pp).texSubImage3D(op >>> 0, gp, Zp, Tp, zp, Op, Dp, ap, Bp >>> 0, Ip >>> 0, Vo(lp))
          }), arguments)
        },
        k3TQ: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp) {
            Vo(pp).texSubImage3D(op >>> 0, gp, Zp, Tp, zp, Op, Dp, ap, Bp >>> 0, Ip >>> 0, Vo(lp))
          }), arguments)
        },
        tZL8: function() {
          return vo((function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp) {
            Vo(pp).texSubImage3D(op >>> 0, gp, Zp, Tp, zp, Op, Dp, ap, Bp >>> 0, Ip >>> 0, Vo(lp))
          }), arguments)
        },
        jEzr: function(pp, op) {
          return tp(Vo(pp).then(Vo(op)))
        },
        okyd: function(pp, op, gp, Zp) {
          Vo(pp).transformFeedbackVaryings(Vo(op), Vo(gp), Zp >>> 0)
        },
        uAbe: function(pp, op, gp) {
          Vo(pp).uniform1f(Vo(op), gp)
        },
        pgxt: function(pp, op, gp) {
          Vo(pp).uniform1f(Vo(op), gp)
        },
        rKIi: function(pp, op, gp) {
          Vo(pp).uniform1i(Vo(op), gp)
        },
        XqIy: function(pp, op, gp) {
          Vo(pp).uniform1i(Vo(op), gp)
        },
        xLuK: function(pp, op, gp) {
          Vo(pp).uniform1ui(Vo(op), gp >>> 0)
        },
        njgX: function(pp, op, gp, Zp) {
          Vo(pp).uniform2f(Vo(op), gp, Zp)
        },
        fXge: function(pp, op, gp, Zp) {
          Vo(pp).uniform2f(Vo(op), gp, Zp)
        },
        jGsJ: function(pp, op, gp, Zp) {
          Vo(pp).uniformBlockBinding(Vo(op), gp >>> 0, Zp >>> 0)
        },
        SxWb: function(pp, op) {
          Vo(pp).useProgram(Vo(op))
        },
        qJlZ: function(pp, op) {
          Vo(pp).useProgram(Vo(op))
        },
        g17Q: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).vertexAttrib4f(op >>> 0, gp, Zp, Tp, zp)
        },
        QtR0: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).vertexAttrib4f(op >>> 0, gp, Zp, Tp, zp)
        },
        ZRPP: function(pp, op, gp) {
          Vo(pp).vertexAttribDivisorANGLE(op >>> 0, gp >>> 0)
        },
        e2VL: function(pp, op, gp) {
          Vo(pp).vertexAttribDivisor(op >>> 0, gp >>> 0)
        },
        Q8D2: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).vertexAttribI4i(op >>> 0, gp, Zp, Tp, zp)
        },
        ga4y: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).vertexAttribI4ui(op >>> 0, gp >>> 0, Zp >>> 0, Tp >>> 0, zp >>> 0)
        },
        VaSk: function(pp, op, gp, Zp, Tp, zp) {
          Vo(pp).vertexAttribIPointer(op >>> 0, gp, Zp >>> 0, Tp, zp)
        },
        H7oF: function(pp, op, gp, Zp, Tp, zp, Op) {
          Vo(pp).vertexAttribPointer(op >>> 0, gp, Zp >>> 0, 0 !== Tp, zp, Op)
        },
        Zt69: function(pp, op, gp, Zp, Tp, zp, Op) {
          Vo(pp).vertexAttribPointer(op >>> 0, gp, Zp >>> 0, 0 !== Tp, zp, Op)
        },
        PLoc: function(pp, op, gp, Zp, Tp) {
          Vo(pp).viewport(op, gp, Zp, Tp)
        },
        mgEC: function(pp, op, gp, Zp, Tp) {
          Vo(pp).viewport(op, gp, Zp, Tp)
        },
        yX7e: function(pp, op) {
          console.warn(bo(pp, op))
        },
        tlMv: function(pp) {
          return Vo(pp).width
        },
        HsWh: function(pp) {
          return Vo(pp).width
        },
        BvHP: function(pp) {
          return Vo(pp).width
        },
        a3Du: function(pp, op) {
          return tp(Ao(pp, op, wp))
        },
        IMOa: function(pp, op) {
          return tp(Ao(pp, op, Gp))
        },
        gUb0: function(pp, op) {
          return tp(Ao(pp, op, cp))
        },
        u4zG: function(pp) {
          return tp(pp)
        },
        Dlr6: function(pp, op) {
          var gp, Zp;
          return tp((gp = pp, Zp = op, gp >>>= 0, (null !== Oo && 0 !== Oo.byteLength || (Oo = new Float32Array(Po.memory.buffer)), Oo).subarray(gp / 4, gp / 4 + Zp)))
        },
        iCbC: function(pp, op) {
          var gp, Zp;
          return tp((gp = pp, Zp = op, gp >>>= 0, (null !== Bo && 0 !== Bo.byteLength || (Bo = new Int16Array(Po.memory.buffer)), Bo).subarray(gp / 2, gp / 2 + Zp)))
        },
        iR5c: function(pp, op) {
          return tp(po(pp, op))
        },
        nt2Q: function(pp, op) {
          var gp, Zp;
          return tp((gp = pp, Zp = op, gp >>>= 0, qo().subarray(gp / 2, gp / 2 + Zp)))
        },
        DIZp: function(pp, op) {
          return tp(go(pp, op))
        },
        crhr: function(pp, op) {
          return tp(Zo(pp, op))
        },
        gabb: function(pp, op) {
          return tp(bo(pp, op))
        },
        Vqnh: function(pp) {
          return tp(Vo(pp))
        },
        Ccuo: function(pp) {
          no(pp)
        },
        IPGH: pp || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        vCWV: op
      }
    }

    function cp(pp, op) {
      Po.CMhp(pp, op)
    }

    function Gp(pp, op, gp) {
      Po.AmLr(pp, op, tp(gp))
    }

    function wp(pp, op, gp) {
      const Zp = Po.XAOz(pp, op, tp(gp));
      if (Zp[1]) throw no(Zp[0])
    }
    Symbol.dispose && (Op.prototype[Symbol.dispose] = Op.prototype.free);
    const Pp = ["default", "low-power", "high-performance"];
    let Hp = 0;

    function Yp(pp) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const op = Hp;
      return new FinalizationRegistry((gp => {
        op === Hp && void 0 !== Po && pp(gp)
      }))
    }

    function xp(pp) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgl's ${pp} was used after its instance was recycled (__wbg_reset)`)
    }
    let Qp = Yp((pp => Po.Bmz8(pp, 1))),
      Ep = Yp((pp => Po.SE1F(pp, 1))),
      hp = Yp((pp => Po.MZno(pp, 1)));

    function tp(pp) {
      Ro === So.length && So.push(So.length + 1);
      const op = Ro;
      return Ro = So[op], So[op] = pp, op
    }

    function ep(pp, op) {
      if (!(pp instanceof op)) throw new Error(`expected instance of ${op.name}`)
    }
    let fp = Yp((pp => Po.dRf1(pp.a, pp.b)));

    function Kp(pp) {
      const op = typeof pp;
      if ("number" == op || "boolean" == op || null == pp) return `${pp}`;
      if ("string" == op) return `"${pp}"`;
      if ("symbol" == op) {
        const op = pp.description;
        return null == op ? "Symbol" : `Symbol(${op})`
      }
      if ("function" == op) {
        const op = pp.name;
        return "string" == typeof op && op.length > 0 ? `Function(${op})` : "Function"
      }
      if (Array.isArray(pp)) {
        const op = pp.length;
        let gp = "[";
        op > 0 && (gp += Kp(pp[0]));
        for (let Zp = 1; Zp < op; Zp++) gp += ", " + Kp(pp[Zp]);
        return gp += "]", gp
      }
      const gp = /\[object ([^\]]+)\]/.exec(toString.call(pp));
      let Zp;
      if (!(gp && gp.length > 1)) return toString.call(pp);
      if (Zp = gp[1], "Object" == Zp) try {
        return "Object(" + JSON.stringify(pp) + ")"
      } catch (Tp) {
        return "Object"
      }
      return pp instanceof Error ? `${pp.name}: ${pp.message}\n${pp.stack}` : Zp
    }

    function Np(pp, op) {
      return pp >>>= 0, ao().subarray(pp / 8, pp / 8 + op)
    }

    function po(pp, op) {
      return pp >>>= 0,
        function() {
          null !== Io && 0 !== Io.byteLength || (Io = new Int32Array(Po.memory.buffer));
          return Io
        }().subarray(pp / 4, pp / 4 + op)
    }

    function oo(pp, op) {
      pp >>>= 0;
      const gp = zo(),
        Zp = [];
      for (let Tp = pp; Tp < pp + 4 * op; Tp += 4) Zp.push(no(gp.getUint32(Tp, !0)));
      return Zp
    }

    function go(pp, op) {
      return pp >>>= 0, io().subarray(pp / 4, pp / 4 + op)
    }

    function Zo(pp, op) {
      return pp >>>= 0, ro().subarray(pp / 1, pp / 1 + op)
    }
    let To = null;

    function zo() {
      return null !== To && To.buffer === Po.memory.buffer || (To = new DataView(Po.memory.buffer)), To
    }
    let Oo = null;
    let Do = null;

    function ao() {
      return null !== Do && 0 !== Do.byteLength || (Do = new Float64Array(Po.memory.buffer)), Do
    }
    let Bo = null;
    let Io = null;

    function bo(pp, op) {
      return function(pp, op) {
        Wo += op, Wo >= mo && (Xo = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Xo.decode(), Wo = op);
        return Xo.decode(ro().subarray(pp, pp + op))
      }(pp >>> 0, op)
    }
    let jo = null;

    function qo() {
      return null !== jo && 0 !== jo.byteLength || (jo = new Uint16Array(Po.memory.buffer)), jo
    }
    let Co = null;

    function io() {
      return null !== Co && 0 !== Co.byteLength || (Co = new Uint32Array(Po.memory.buffer)), Co
    }
    let Uo = null;

    function ro() {
      return null !== Uo && 0 !== Uo.byteLength || (Uo = new Uint8Array(Po.memory.buffer)), Uo
    }

    function Vo(pp) {
      return So[pp]
    }

    function vo(pp, op) {
      try {
        return pp.apply(this, op)
      } catch (gp) {
        Po.LVN4(tp(gp))
      }
    }
    let So = new Array(1024).fill(void 0);
    So.push(void 0, null, !0, !1);
    let Ro = So.length;

    function Fo(pp) {
      return void 0 === pp || null === pp
    }

    function Ao(pp, op, gp) {
      const Zp = {
          a: pp,
          b: op,
          cnt: 1
        },
        Tp = Hp,
        zp = function() {
          if (Tp !== Hp) return;
          Zp.cnt++;
          const pp = Zp.a;
          Zp.a = 0;
          try {
            for (var op = arguments.length, Op = new Array(op), Dp = 0; Dp < op; Dp++) Op[Dp] = arguments[Dp];
            return gp(pp, Zp.b, ...Op)
          } finally {
            Zp.a = pp, zp._wbg_cb_unref()
          }
        };
      return zp._wbg_cb_unref = () => {
        Tp === Hp && 0 === --Zp.cnt && (Po.dRf1(Zp.a, Zp.b), Zp.a = 0, fp.unregister(Zp))
      }, fp.register(zp, Zp, Zp), zp
    }

    function yo(pp, op) {
      const gp = op(2 * pp.length, 2) >>> 0;
      return qo().set(pp, gp / 2), Ho = pp.length, gp
    }

    function so(pp, op) {
      const gp = op(4 * pp.length, 4) >>> 0;
      return io().set(pp, gp / 4), Ho = pp.length, gp
    }

    function Jo(pp, op) {
      const gp = op(1 * pp.length, 1) >>> 0;
      return ro().set(pp, gp / 1), Ho = pp.length, gp
    }

    function Lo(pp, op) {
      const gp = op(8 * pp.length, 8) >>> 0;
      return ao().set(pp, gp / 8), Ho = pp.length, gp
    }

    function ko(pp, op) {
      const gp = op(4 * pp.length, 4) >>> 0,
        Zp = zo();
      for (let Tp = 0; Tp < pp.length; Tp++) Zp.setUint32(gp + 4 * Tp, tp(pp[Tp]), !0);
      return Ho = pp.length, gp
    }

    function Mo(pp, op, gp) {
      if (void 0 === gp) {
        const gp = co.encode(pp),
          Zp = op(gp.length, 1) >>> 0;
        return ro().subarray(Zp, Zp + gp.length).set(gp), Ho = gp.length, Zp
      }
      let Zp = pp.length,
        Tp = op(Zp, 1) >>> 0;
      const zp = ro();
      let Op = 0;
      for (; Op < Zp; Op++) {
        const op = pp.charCodeAt(Op);
        if (op > 127) break;
        zp[Tp + Op] = op
      }
      if (Op !== Zp) {
        0 !== Op && (pp = pp.slice(Op)), Tp = gp(Tp, Zp, Zp = Op + 3 * pp.length, 1) >>> 0;
        const op = ro().subarray(Tp + Op, Tp + Zp);
        Op += co.encodeInto(pp, op).written, Tp = gp(Tp, Zp, Op, 1) >>> 0
      }
      return Ho = Op, Tp
    }

    function no(pp) {
      const op = Vo(pp);
      return function(pp) {
        pp < 1028 || (So[pp] = Ro, Ro = pp)
      }(pp), op
    }
    let Xo = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Xo.decode();
    const mo = 2146435072;
    let Wo = 0;
    const co = new TextEncoder;
    "encodeInto" in co || (co.encodeInto = function(pp, op) {
      const gp = co.encode(pp);
      return op.set(gp), {
        read: pp.length,
        written: gp.length
      }
    });
    let Go, wo, Po, Ho = 0;

    function uo(pp, op) {
      return wo = pp, Po = pp.exports, Go = op, To = null, Oo = null, Do = null, Bo = null, Io = null, jo = null, Co = null, Uo = null, Po.Wpka(), Po
    }

    function Yo(pp, op) {
      if (void 0 !== Po) return Po;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module: pp,
        memory: op
      } = pp) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const gp = Wp(op);
      pp instanceof WebAssembly.Module || (pp = new WebAssembly.Module(pp));
      return uo(new WebAssembly.Instance(pp, gp), pp)
    }
    async function xo(pp, op) {
      if (void 0 !== Po) return Po;
      void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
        module_or_path: pp,
        memory: op
      } = pp) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const gp = Wp(op);
      ("string" === typeof pp || "function" === typeof Request && pp instanceof Request || "function" === typeof URL && pp instanceof URL) && (pp = fetch(pp));
      const {
        instance: Zp,
        module: Tp
      } = await async function(pp, op) {
        if ("function" === typeof Response && pp instanceof Response) {
          if (!pp.ok) throw new Error(`failed to fetch Wasm: ${pp.status} ${pp.statusText} fetching '${pp.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(pp, op)
          } catch (gp) {
            if (! function(pp) {
                switch (pp) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(pp.type) || "application/wasm" === pp.headers.get("Content-Type")) throw gp;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", gp)
          }
          const Zp = await pp.arrayBuffer();
          return await WebAssembly.instantiate(Zp, op)
        } {
          const gp = await WebAssembly.instantiate(pp, op);
          return gp instanceof WebAssembly.Instance ? {
            instance: gp,
            module: pp
          } : gp
        }
      }(await pp, gp);
      return uo(Zp, Tp)
    }

    function Qo() {
      Po = void 0, wo = void 0, To = null, Oo = null, Do = null, Bo = null, Io = null, jo = null, Co = null, Uo = null, So = new Array(1024).fill(void 0), So.push(void 0, null, !0, !1), Ro = So.length, Hp++, Qp = Yp((pp => Po.Bmz8(pp, 1))), Ep = Yp((pp => Po.SE1F(pp, 1))), hp = Yp((pp => Po.MZno(pp, 1))), fp = Yp((pp => Po.dRf1(pp.a, pp.b)))
    }
    const Eo = {
      name: "bloxd_wasm_webgl",
      url: () => new gp.U(gp(45305)),
      init: xo,
      bindings: Zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);