export const id = 8;
export const ids = [8];
export const modules = {
  46404: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_webgpu_bg.c8cf0f8790b69687b239.wasm"
  },
  46402: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      bloxdWasmWebgpu: () => CM
    });
    var TO = {};
    MO.r(TO), MO.d(TO, {
      eg: () => SO,
      fn: () => HO,
      Renderer: () => IO,
      pg: () => wM,
      ID: () => uO,
      default: () => pM,
      LJ: () => kO,
      initSync: () => XM,
      FD: () => aO,
      Py: () => QO,
      mJ: () => LO,
      ug: () => gO,
      kg: () => zO,
      ag: () => EO,
      Qg: () => PO,
      Lg: () => xO,
      gg: () => XO,
      zg: () => pO,
      K3: () => wO,
      cg: () => CO,
      Eg: () => ZO,
      J3: () => KO,
      B3: () => UO,
      i9: () => sO,
      G9: () => AO,
      Z2: () => RO,
      I5: () => jO,
      Y5: () => eO,
      xJ: () => yO,
      B5: () => iO,
      R7: () => YO,
      N7: () => WO,
      dJ: () => fO,
      Pg: () => NO,
      xg: () => lO,
      E1: () => dO
    });
    class SO {
      __destroy_into_raw() {
        this.__wbg_generation !== KD && sD("eg");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, AD.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== KD) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        EM.wKXH(OO, 0)
      }
      static iJ() {
        return EM.MSaS() >>> 0
      }
      Y1() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.JTPJ(this.__wbg_ptr)
      }
      K8() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.zf6L(this.__wbg_ptr) >>> 0
      }
      W8(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.eRqB(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      qE(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.jZnW(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      H0() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.bdOk(this.__wbg_ptr) >>> 0
      }
      H6(OO, DO, MO, TO, SO, HO, IO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.YCsi(this.__wbg_ptr, OO, DO, MO, TO, SO, HO, IO)
      }
      I6(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.gXMc(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      u6() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.XCMZ(this.__wbg_ptr) >>> 0
      }
      w6() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Lucc(this.__wbg_ptr) >>> 0
      }
      T_() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Ilsr(this.__wbg_ptr) >>> 0
      }
      craft(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Ca5e(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      S_(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.WPb2(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      k_() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.osFB(this.__wbg_ptr) >>> 0
      }
      L_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.zlJy(this.__wbg_ptr, OO) >>> 0
      }
      E_(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.NED1(this.__wbg_ptr, OO, DO, MO, TO, SO, HO) >>> 0
      }
      P_() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.YT3c(this.__wbg_ptr) >>> 0
      }
      p_() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.YCRm(this.__wbg_ptr) >>> 0
      }
      A_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Rnmd(this.__wbg_ptr, OO) >>> 0
      }
      R_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.ULzN(this.__wbg_ptr, OO) >>> 0
      }
      j_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.wERc(this.__wbg_ptr, OO) >>> 0
      }
      e_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.d0gX(this.__wbg_ptr, OO) >>> 0
      }
      y_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.mUh9(this.__wbg_ptr, OO) >>> 0
      }
      Y_() {
        this.__wbg_generation !== KD && sD("eg");
        const OO = EM.n4sf(this.__wbg_ptr);
        var DO = lD(OO[0], OO[1]).slice();
        return EM.ipyp(OO[0], 4 * OO[1], 4), DO
      }
      frame(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Jug7(this.__wbg_ptr, OO, DO, MO, TO, SO, HO) >>> 0
      }
      l_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return 0 !== EM.SIan(this.__wbg_ptr, OO)
      }
      hg() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.USpv(this.__wbg_ptr) >>> 0
      }
      h_(OO, DO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.WcgA(this.__wbg_ptr, OO, DO) >>> 0
      }
      r_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.RJqw(this.__wbg_ptr, OO) >>> 0
      }
      CP() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.YAaf(this.__wbg_ptr) >>> 0
      }
      J_() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Va38(this.__wbg_ptr) >>> 0
      }
      Ag() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.nzhB(this.__wbg_ptr) >>> 0
      }
      B_(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.H5BS(this.__wbg_ptr, OO, DO, MO, TO, SO) >>> 0
      }
      m_(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.tJZD(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      o_(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.MrXm(this.__wbg_ptr, OO, DO, MO, TO) >>> 0
      }
      v_(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.hFEs(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      b_(OO, DO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.a68J(this.__wbg_ptr, OO, DO) >>> 0
      }
      n_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.M02D(this.__wbg_ptr, OO) >>> 0
      }
      Wy() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.J8yX(this.__wbg_ptr) >>> 0
      }
      O4() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.lgzT(this.__wbg_ptr) >>> 0
      }
      Yg() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.lBmk(this.__wbg_ptr) >>> 0
      }
      K4(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.bOOp(this.__wbg_ptr, OO) >>> 0
      }
      q4() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.xlV5(this.__wbg_ptr) >>> 0
      }
      DOO() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.LiQ6(this.__wbg_ptr) >>> 0
      }
      constructor(OO, DO) {
        const MO = EM.rDr2(OO, DO);
        return this.__wbg_ptr = MO, this.__wbg_generation = KD, AD.register(this, this.__wbg_ptr, this), this
      }
      MOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.VxJF(this.__wbg_ptr, OO) >>> 0
      }
      Gg() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.BKnu(this.__wbg_ptr) >>> 0
      }
      SOO(OO, DO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.GKt7(this.__wbg_ptr, OO, DO) >>> 0
      }
      uOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.X7Vc(this.__wbg_ptr, OO) >>> 0
      }
      kOO(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.HClY(this.__wbg_ptr, OO, DO, MO, TO) >>> 0
      }
      HOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.L25L(this.__wbg_ptr, OO) >>> 0
      }
      aOO() {
        this.__wbg_generation !== KD && sD("eg"), EM.k9L6(this.__wbg_ptr)
      }
      QOO() {
        this.__wbg_generation !== KD && sD("eg"), EM.fJjU(this.__wbg_ptr)
      }
      ig(OO, DO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Osot(this.__wbg_ptr, OO, DO) >>> 0
      }
      LOO(OO) {
        this.__wbg_generation !== KD && sD("eg"), EM.MQHl(this.__wbg_ptr, OO)
      }
      zOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.GWQ0(this.__wbg_ptr, OO)
      }
      POO() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.ICYN(this.__wbg_ptr) >>> 0
      }
      Ng() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.iGv8(this.__wbg_ptr) >>> 0
      }
      XOO() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Vgbr(this.__wbg_ptr) >>> 0
      }
      M_(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.poDb(this.__wbg_ptr, OO) >>> 0
      }
      pOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.QtuP(this.__wbg_ptr, OO) >>> 0
      }
      wOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.QNxN(this.__wbg_ptr, OO) >>> 0
      }
      ZOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.aAlK(this.__wbg_ptr, OO) >>> 0
      }
      salvage(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.dszC(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      KOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.td2P(this.__wbg_ptr, OO) >>> 0
      }
      UOO() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Bi2r(this.__wbg_ptr) >>> 0
      }
      sOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Xw7w(this.__wbg_ptr, OO) >>> 0
      }
      AOO(OO) {
        this.__wbg_generation !== KD && sD("eg"), EM.BNIM(this.__wbg_ptr, OO)
      }
      ROO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return 0 !== EM.G5Gc(this.__wbg_ptr, eD(OO))
      }
      HP(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.eki7(this.__wbg_ptr, OO, DO, MO, TO) >>> 0
      }
      gJ(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        const TO = IM(OO, EM.alL0, EM.q7Ac),
          SO = PM,
          HO = MM(DO, EM.alL0),
          IO = PM,
          uO = SM(MO, EM.alL0),
          kO = PM;
        return 0 !== EM.luGK(this.__wbg_ptr, TO, SO, HO, IO, uO, kO)
      }
      jOO(OO) {
        this.__wbg_generation !== KD && sD("eg"), EM.iVuv(this.__wbg_ptr, OO)
      }
      eOO(OO, DO) {
        this.__wbg_generation !== KD && sD("eg");
        return 0 !== EM.soal(this.__wbg_ptr, OO, DO)
      }
      yOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Bam1(this.__wbg_ptr, OO) >>> 0
      }
      Wg(OO, DO) {
        this.__wbg_generation !== KD && sD("eg"), EM.i3n4(this.__wbg_ptr, OO, DO)
      }
      N_(OO) {
        this.__wbg_generation !== KD && sD("eg"), EM.swzk(this.__wbg_ptr, eD(OO))
      }
      iOO(OO) {
        this.__wbg_generation !== KD && sD("eg"), EM.E5fo(this.__wbg_ptr, OO)
      }
      YOO(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.x7gR(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      WOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.fbY6(this.__wbg_ptr, OO) >>> 0
      }
      fOO(OO) {
        this.__wbg_generation !== KD && sD("eg"), EM.kkae(this.__wbg_ptr, OO)
      }
      RJ(OO) {
        this.__wbg_generation !== KD && sD("eg"), EM.QBZm(this.__wbg_ptr, OO)
      }
      NOO(OO) {
        this.__wbg_generation !== KD && sD("eg"), yD(OO, IO), OO.__wbg_generation !== KD && sD("Renderer");
        var DO = OO.__destroy_into_raw();
        EM.xlLy(this.__wbg_ptr, DO)
      }
      lOO(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== KD && sD("eg");
        var IO = nD(OO) ? 0 : DM(OO, EM.alL0),
          uO = PM;
        const kO = TM(DO, EM.alL0),
          aO = PM,
          QO = HM(MO, EM.alL0),
          LO = PM,
          gO = MM(TO, EM.alL0),
          zO = PM;
        return 0 !== EM.DRet(this.__wbg_ptr, IO, uO, kO, aO, QO, LO, gO, zO, SO, HO)
      }
      iR(OO, DO) {
        this.__wbg_generation !== KD && sD("eg");
        return 0 !== EM.mUBx(this.__wbg_ptr, OO, DO)
      }
      dOO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== KD && sD("eg");
        var HO = nD(SO) ? 0 : TM(SO, EM.alL0),
          IO = PM;
        EM.gVO9(this.__wbg_ptr, OO, DO, MO, TO, HO, IO)
      }
      qOO(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("eg");
        const SO = HM(OO, EM.alL0),
          HO = PM,
          IO = MM(DO, EM.alL0),
          uO = PM,
          kO = HM(MO, EM.alL0),
          aO = PM;
        return 0 !== EM.yNCu(this.__wbg_ptr, SO, HO, IO, uO, kO, aO, nD(TO) ? 0 : eD(TO))
      }
      hOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        const DO = IM(OO, EM.alL0, EM.q7Ac),
          MO = PM;
        return 0 !== EM.YRR7(this.__wbg_ptr, DO, MO)
      }
      rOO() {
        this.__wbg_generation !== KD && sD("eg");
        const OO = EM.uw0O(this.__wbg_ptr);
        return OO === Number.MAX_SAFE_INTEGER ? void 0 : OO
      }
      cOO(OO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.YN7j(this.__wbg_ptr, OO) >>> 0
      }
      qJ() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Cufv(this.__wbg_ptr) >>> 0
      }
      BOO() {
        this.__wbg_generation !== KD && sD("eg");
        const OO = EM.BT6V(this.__wbg_ptr);
        var DO = lD(OO[0], OO[1]).slice();
        return EM.ipyp(OO[0], 4 * OO[1], 4), DO
      }
      mOO() {
        this.__wbg_generation !== KD && sD("eg");
        const OO = EM.hjT4(this.__wbg_ptr);
        return 16777215 === OO ? void 0 : 0 !== OO
      }
      fg(OO) {
        this.__wbg_generation !== KD && sD("eg");
        const DO = EM.aJO8(this.__wbg_ptr, OO);
        var MO = WD(DO[0], DO[1]).slice();
        return EM.ipyp(DO[0], 8 * DO[1], 8), MO
      }
      FOO() {
        this.__wbg_generation !== KD && sD("eg");
        const OO = EM.fcjK(this.__wbg_ptr);
        var DO = fD(OO[0], OO[1]);
        return EM.ipyp(OO[0], 4 * OO[1], 4), DO
      }
      tOO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== KD && sD("eg");
        return EM.bXaO(this.__wbg_ptr, OO, DO, MO, TO, SO) >>> 0
      }
      oOO() {
        this.__wbg_generation !== KD && sD("eg");
        const OO = EM.ZZRn(this.__wbg_ptr);
        var DO = fD(OO[0], OO[1]);
        return EM.ipyp(OO[0], 4 * OO[1], 4), DO
      }
      i_(OO, DO) {
        this.__wbg_generation !== KD && sD("eg");
        const MO = MM(OO, EM.alL0),
          TO = PM;
        EM.ny6Z(this.__wbg_ptr, MO, TO, DO)
      }
      vOO() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.vhvH(this.__wbg_ptr) >>> 0
      }
      VOO() {
        this.__wbg_generation !== KD && sD("eg");
        return EM.Uvel(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (SO.prototype[Symbol.dispose] = SO.prototype.free);
    class HO {
      __destroy_into_raw() {
        this.__wbg_generation !== KD && sD("fn");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, RD.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== KD) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        EM.NVAq(OO, 0)
      }
      attach(OO) {
        this.__wbg_generation !== KD && sD("fn"), yD(OO, SO), OO.__wbg_generation !== KD && sD("eg");
        return 0 !== EM.EFhI(this.__wbg_ptr, OO.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== KD && sD("fn");
        return 0 !== EM.jRMm(this.__wbg_ptr)
      }
      close(OO) {
        this.__wbg_generation !== KD && sD("fn");
        const DO = EM.EjTl(this.__wbg_ptr, OO);
        var MO = dD(DO[0], DO[1]).slice();
        return EM.ipyp(DO[0], 1 * DO[1], 1), MO
      }
      bOO() {
        this.__wbg_generation !== KD && sD("fn");
        return EM.fbs1(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== KD && sD("fn"), EM.j0EE(this.__wbg_ptr)
      }
      GOO() {
        this.__wbg_generation !== KD && sD("fn");
        return EM.ATZN(this.__wbg_ptr) >>> 0
      }
      nOO() {
        this.__wbg_generation !== KD && sD("fn");
        return EM.Xpws(this.__wbg_ptr) >>> 0
      }
      frame(OO) {
        this.__wbg_generation !== KD && sD("fn");
        return EM.P41g(this.__wbg_ptr, OO) >>> 0
      }
      DDO(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("fn");
        const SO = TM(TO, EM.alL0),
          HO = PM;
        return EM.CrAm(this.__wbg_ptr, OO, DO, MO, SO, HO)
      }
      MDO() {
        this.__wbg_generation !== KD && sD("fn");
        return 0 !== EM.Qvor(this.__wbg_ptr)
      }
      TDO(OO, DO) {
        this.__wbg_generation !== KD && sD("fn");
        const MO = TM(DO, EM.alL0),
          TO = PM;
        EM.ekON(this.__wbg_ptr, OO, MO, TO)
      }
      constructor() {
        const OO = EM.h1tM();
        return this.__wbg_ptr = OO, this.__wbg_generation = KD, RD.register(this, this.__wbg_ptr, this), this
      }
      open(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("fn");
        return 0 !== EM.cYmA(this.__wbg_ptr, OO, DO, MO, TO)
      }
      orbit(OO) {
        this.__wbg_generation !== KD && sD("fn");
        const DO = EM.NiLU(this.__wbg_ptr, OO);
        var MO = WD(DO[0], DO[1]).slice();
        return EM.ipyp(DO[0], 8 * DO[1], 8), MO
      }
      ODO() {
        this.__wbg_generation !== KD && sD("fn");
        const OO = EM.o4mw(this.__wbg_ptr);
        var DO = lD(OO[0], OO[1]).slice();
        return EM.ipyp(OO[0], 4 * OO[1], 4), DO
      }
      replay(OO) {
        this.__wbg_generation !== KD && sD("fn");
        return EM.BsZY(this.__wbg_ptr, OO) >>> 0
      }
      resize(OO, DO, MO) {
        this.__wbg_generation !== KD && sD("fn"), EM.ZN39(this.__wbg_ptr, OO, DO, MO)
      }
      SDO(OO) {
        this.__wbg_generation !== KD && sD("fn");
        const DO = TM(OO, EM.alL0),
          MO = PM;
        return 0 !== EM.btyE(this.__wbg_ptr, DO, MO)
      }
      HDO(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== KD && sD("fn");
        const IO = SM(MO, EM.alL0),
          uO = PM,
          kO = IM(TO, EM.alL0, EM.q7Ac),
          aO = PM,
          QO = IM(SO, EM.alL0, EM.q7Ac),
          LO = PM,
          gO = SM(HO, EM.alL0),
          zO = PM;
        EM.zcnh(this.__wbg_ptr, OO, DO, IO, uO, kO, aO, QO, LO, gO, zO)
      }
      uDO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== KD && sD("fn");
        const HO = IM(DO, EM.alL0, EM.q7Ac),
          IO = PM;
        return EM.acV3(this.__wbg_ptr, OO, HO, IO, MO, TO, SO) >>> 0
      }
      kDO(OO) {
        this.__wbg_generation !== KD && sD("fn"), EM.REb4(this.__wbg_ptr, OO)
      }
      aDO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== KD && sD("fn");
        const HO = IM(MO, EM.alL0, EM.q7Ac),
          IO = PM;
        return EM.zyKq(this.__wbg_ptr, OO, DO, HO, IO, TO, SO) >>> 0
      }
      QDO(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("fn");
        const SO = IM(DO, EM.alL0, EM.q7Ac),
          HO = PM,
          IO = IM(MO, EM.alL0, EM.q7Ac),
          uO = PM,
          kO = IM(TO, EM.alL0, EM.q7Ac),
          aO = PM;
        EM.x5ko(this.__wbg_ptr, OO, SO, HO, IO, uO, kO, aO)
      }
      LDO(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("fn"), EM.azRK(this.__wbg_ptr, OO, DO, MO, TO)
      }
      gDO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== KD && sD("fn");
        const HO = IM(MO, EM.alL0, EM.q7Ac),
          IO = PM,
          uO = IM(TO, EM.alL0, EM.q7Ac),
          kO = PM;
        return EM.jC8f(this.__wbg_ptr, OO, DO, HO, IO, uO, kO, SO) >>> 0
      }
      IDO(OO, DO, MO, TO) {
        this.__wbg_generation !== KD && sD("fn");
        const SO = IM(DO, EM.alL0, EM.q7Ac),
          HO = PM,
          IO = MM(MO, EM.alL0),
          uO = PM;
        return EM.WBpV(this.__wbg_ptr, OO, SO, HO, IO, uO, TO) >>> 0
      }
      NOO(OO) {
        this.__wbg_generation !== KD && sD("fn"), yD(OO, IO), OO.__wbg_generation !== KD && sD("Renderer");
        var DO = OO.__destroy_into_raw();
        return 0 !== EM.Nc8P(this.__wbg_ptr, DO)
      }
      lOO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== KD && sD("fn");
        var HO = nD(OO) ? 0 : DM(OO, EM.alL0),
          IO = PM;
        const uO = TM(DO, EM.alL0),
          kO = PM,
          aO = HM(MO, EM.alL0),
          QO = PM,
          LO = MM(TO, EM.alL0),
          gO = PM;
        return 0 !== EM.Jiy8(this.__wbg_ptr, HO, IO, uO, kO, aO, QO, LO, gO, SO)
      }
      iR(OO, DO) {
        this.__wbg_generation !== KD && sD("fn");
        return 0 !== EM.pFU0(this.__wbg_ptr, OO, DO)
      }
      zDO() {
        this.__wbg_generation !== KD && sD("fn");
        const OO = EM.J8so(this.__wbg_ptr);
        var DO = lD(OO[0], OO[1]).slice();
        return EM.ipyp(OO[0], 4 * OO[1], 4), DO
      }
      EDO(OO) {
        this.__wbg_generation !== KD && sD("fn");
        const DO = EM.pIs9(this.__wbg_ptr, OO);
        var MO = dD(DO[0], DO[1]).slice();
        return EM.ipyp(DO[0], 1 * DO[1], 1), MO
      }
      PDO(OO) {
        this.__wbg_generation !== KD && sD("fn");
        const DO = EM.BRnq(this.__wbg_ptr, OO);
        var MO = lD(DO[0], DO[1]).slice();
        return EM.ipyp(DO[0], 4 * DO[1], 4), MO
      }
    }
    Symbol.dispose && (HO.prototype[Symbol.dispose] = HO.prototype.free);
    class IO {
      static __wrap(OO) {
        const DO = Object.create(IO.prototype);
        return DO.__wbg_ptr = OO, DO.__wbg_generation = KD, jD.register(DO, DO.__wbg_ptr, DO), DO
      }
      __destroy_into_raw() {
        this.__wbg_generation !== KD && sD("Renderer");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, jD.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== KD) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        EM.Fja4(OO, 0)
      }
    }

    function uO(OO, DO) {
      const MO = IM(OO, EM.alL0, EM.q7Ac),
        TO = PM,
        SO = EM.VA8K(MO, TO, DO);
      if (SO[1]) throw uM(SO[0])
    }

    function kO() {
      return 0 !== EM.UosZ()
    }

    function aO() {
      EM.e5iD()
    }

    function QO(OO) {
      return EM.MSq6(OO)
    }

    function LO() {
      return EM.DVS4()
    }

    function gO() {
      return EM.O26y() >>> 0
    }

    function zO(OO) {
      return 0 !== EM.iyZ1(OO)
    }

    function EO(OO) {
      return 0 !== EM.qmZf(OO)
    }

    function PO(OO) {
      EM.vWux(OO)
    }

    function xO() {
      return EM.qYnU() >>> 0
    }

    function XO() {
      return EM.wAEk() >>> 0
    }

    function pO() {
      return 0 !== EM.kND6()
    }

    function wO(OO) {
      EM.oold(nD(OO) ? 0 : eD(OO))
    }

    function CO(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO, zO, EO, PO) {
      return uM(EM.ehCd(eD(OO), DO, eD(MO), TO, SO, HO, IO, nD(uO) ? 16777215 : uO ? 1 : 0, kO, nD(aO) ? Number.MAX_SAFE_INTEGER : aO >>> 0, QO, LO, nD(gO) ? Number.MAX_SAFE_INTEGER : gO >>> 0, nD(zO) ? Number.MAX_SAFE_INTEGER : zO >>> 0, nD(EO) ? 16777215 : EO ? 1 : 0, nD(PO) ? 16777215 : PO ? 1 : 0))
    }

    function ZO() {
      return EM.KOkT() >>> 0
    }

    function KO(OO, DO) {
      EM.LCbX(OO, eD(DO))
    }

    function UO(OO, DO) {
      EM.hB1D(OO, eD(DO))
    }

    function sO(OO, DO) {
      EM.oH3H(OO, eD(DO))
    }

    function AO(OO) {
      EM.YgWp(OO)
    }

    function RO(OO) {
      EM.RIfl(OO)
    }

    function jO(OO) {
      const DO = TM(OO, EM.alL0),
        MO = PM;
      return 0 !== EM.d8Vr(DO, MO)
    }

    function eO(OO) {
      EM.BLEg(OO)
    }

    function yO(OO) {
      var DO = nD(OO) ? 0 : TM(OO, EM.alL0),
        MO = PM;
      const TO = EM.NqT4(DO, MO);
      let SO;
      return 0 !== TO[0] && (SO = fD(TO[0], TO[1]), EM.ipyp(TO[0], 4 * TO[1], 4)), SO
    }

    function iO(OO) {
      EM.oM0Q(OO)
    }

    function YO() {
      const OO = EM.HUDV();
      let DO;
      return 0 !== OO[0] && (DO = JD(OO[0], OO[1]), EM.ipyp(OO[0], 1 * OO[1], 1)), DO
    }

    function WO() {
      const OO = EM.UgBJ();
      let DO;
      return 0 !== OO[0] && (DO = JD(OO[0], OO[1]), EM.ipyp(OO[0], 1 * OO[1], 1)), DO
    }

    function fO(OO, DO) {
      const MO = EM.vgiO(OO, DO);
      let TO;
      return 0 !== MO[0] && (TO = JD(MO[0], MO[1]), EM.ipyp(MO[0], 1 * MO[1], 1)), TO
    }

    function NO() {
      let OO, DO;
      try {
        const MO = EM.GskJ();
        return OO = MO[0], DO = MO[1], JD(MO[0], MO[1])
      } finally {
        EM.ipyp(OO, DO, 1)
      }
    }

    function lO(OO) {
      EM.KIzY(eD(OO))
    }

    function dO() {
      return 0 !== EM.zF5T()
    }

    function qO(OO) {
      const DO = {
        __proto__: null,
        j0vg: function(OO, DO) {
          return eD(Error(JD(OO, DO)))
        },
        lSmc: function(OO) {
          return eD(vD(OO).Window)
        },
        CXkR: function(OO) {
          return eD(vD(OO).WorkerGlobalScope)
        },
        H7HH: function(OO, DO) {
          const MO = IM(YD(vD(DO)), EM.alL0, EM.q7Ac),
            TO = PM;
          hD().setInt32(OO + 4, TO, !0), hD().setInt32(OO + 0, MO, !0)
        },
        wXII: function(OO) {
          return "function" === typeof vD(OO)
        },
        H3ui: function(OO) {
          return null === vD(OO)
        },
        vtsf: function(OO) {
          const DO = vD(OO);
          return "object" === typeof DO && null !== DO
        },
        eiU4: function(OO) {
          return "string" === typeof vD(OO)
        },
        Xiu5: function(OO) {
          return void 0 === vD(OO)
        },
        fnW5: function(OO, DO) {
          const MO = vD(DO),
            TO = "number" === typeof MO ? MO : void 0;
          hD().setFloat64(OO + 8, nD(TO) ? 0 : TO, !0), hD().setInt32(OO + 0, !nD(TO), !0)
        },
        TOHa: function(OO) {
          throw uM(OO)
        },
        yD3t: function(OO, DO) {
          const MO = vD(DO),
            TO = "string" === typeof MO ? MO : void 0;
          var SO = nD(TO) ? 0 : IM(TO, EM.alL0, EM.q7Ac),
            HO = PM;
          hD().setInt32(OO + 4, HO, !0), hD().setInt32(OO + 0, SO, !0)
        },
        DQ2p: function(OO, DO) {
          throw new Error(JD(OO, DO))
        },
        ndJP: function(OO) {
          vD(OO)._wbg_cb_unref()
        },
        Eu9X: function(OO, DO) {
          return eD(vD(OO).beginComputePass(vD(DO)))
        },
        LWJ6: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).beginRenderPass(vD(DO)))
          }), arguments)
        },
        cfKS: function() {
          return VD((function(OO, DO, MO, TO, SO, HO) {
            return eD(vD(OO).call(vD(DO), vD(MO), vD(TO), vD(SO), vD(HO)))
          }), arguments)
        },
        IPWb: function() {
          return VD((function(OO, DO, MO) {
            return eD(vD(OO).call(vD(DO), vD(MO)))
          }), arguments)
        },
        tnJ2: function(OO) {
          vD(OO).call()
        },
        SVgE: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).call(vD(DO)))
          }), arguments)
        },
        Alhx: function(OO) {
          vD(OO).close()
        },
        GeaM: function() {
          return VD((function(OO, DO) {
            vD(OO).configure(vD(DO))
          }), arguments)
        },
        HbFv: function() {
          return VD((function(OO, DO, MO, TO, SO, HO) {
            vD(OO).copyBufferToBuffer(vD(DO), MO, vD(TO), SO, HO)
          }), arguments)
        },
        Q7wn: function() {
          return VD((function(OO, DO, MO, TO) {
            vD(OO).copyExternalImageToTexture(vD(DO), vD(MO), vD(TO))
          }), arguments)
        },
        QY7w: function() {
          return VD((function(OO, DO, MO, TO) {
            vD(OO).copyTextureToTexture(vD(DO), vD(MO), vD(TO))
          }), arguments)
        },
        dbQB: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).createBindGroupLayout(vD(DO)))
          }), arguments)
        },
        V7xk: function(OO, DO) {
          return eD(vD(OO).createBindGroup(vD(DO)))
        },
        bF9r: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).createBuffer(vD(DO)))
          }), arguments)
        },
        Kghb: function(OO, DO) {
          return eD(vD(OO).createCommandEncoder(vD(DO)))
        },
        rSnS: function(OO, DO) {
          return eD(vD(OO).createComputePipeline(vD(DO)))
        },
        wNb9: function() {
          return VD((function(OO, DO, MO) {
            return eD(vD(OO).createElement(JD(DO, MO)))
          }), arguments)
        },
        o6NW: function(OO, DO) {
          return eD(vD(OO).createPipelineLayout(vD(DO)))
        },
        lCGK: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).createQuerySet(vD(DO)))
          }), arguments)
        },
        cCkY: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).createRenderBundleEncoder(vD(DO)))
          }), arguments)
        },
        PQ0c: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).createRenderPipeline(vD(DO)))
          }), arguments)
        },
        y5mp: function(OO, DO) {
          return eD(vD(OO).createSampler(vD(DO)))
        },
        BMZr: function(OO, DO) {
          return eD(vD(OO).createShaderModule(vD(DO)))
        },
        OnAv: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).createTexture(vD(DO)))
          }), arguments)
        },
        K9m4: function() {
          return VD((function(OO, DO) {
            return eD(vD(OO).createView(vD(DO)))
          }), arguments)
        },
        mYdP: function() {
          return VD((function(OO, DO) {
            return Reflect.deleteProperty(vD(OO), vD(DO))
          }), arguments)
        },
        xKmF: function(OO, DO) {
          const MO = IM(vD(DO).description, EM.alL0, EM.q7Ac),
            TO = PM;
          hD().setInt32(OO + 4, TO, !0), hD().setInt32(OO + 0, MO, !0)
        },
        CIBf: function(OO) {
          vD(OO).destroy()
        },
        HaP0: function(OO) {
          vD(OO).destroy()
        },
        AlcM: function(OO, DO, MO, TO) {
          vD(OO).dispatchWorkgroups(DO >>> 0, MO >>> 0, TO >>> 0)
        },
        epzi: function(OO) {
          const DO = vD(OO).document;
          return nD(DO) ? 0 : eD(DO)
        },
        s04Z: function(OO, DO, MO) {
          vD(OO).drawIndexedIndirect(vD(DO), MO)
        },
        gU3o: function(OO, DO, MO, TO, SO, HO) {
          vD(OO).drawIndexed(DO >>> 0, MO >>> 0, TO >>> 0, SO, HO >>> 0)
        },
        SiQl: function(OO, DO, MO, TO, SO) {
          vD(OO).draw(DO >>> 0, MO >>> 0, TO >>> 0, SO >>> 0)
        },
        gykY: function(OO) {
          vD(OO).end()
        },
        aTnG: function(OO) {
          vD(OO).end()
        },
        tSfh: function(OO, DO) {
          console.error(JD(OO, DO))
        },
        rvwd: function(OO, DO, MO) {
          vD(OO).executeBundles(ND(DO, MO))
        },
        Cfz6: function(OO) {
          return eD(vD(OO).features)
        },
        FCzo: function(OO) {
          return eD(vD(OO).features)
        },
        AhSC: function(OO) {
          return eD(vD(OO).finish())
        },
        s7c8: function(OO) {
          return eD(vD(OO).finish())
        },
        x8AE: function(OO, DO) {
          return eD(vD(OO).finish(vD(DO)))
        },
        SEO3: function() {
          return VD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
            return vD(OO).gameCall(DO >>> 0, MO, TO, SO, HO, IO, uO, kO, aO)
          }), arguments)
        },
        a4MV: function() {
          return VD((function(OO, DO, MO, TO) {
            const SO = vD(OO).getContext(JD(DO, MO), vD(TO));
            return nD(SO) ? 0 : eD(SO)
          }), arguments)
        },
        mPvi: function() {
          return VD((function(OO, DO, MO, TO) {
            const SO = vD(OO).getContext(JD(DO, MO), vD(TO));
            return nD(SO) ? 0 : eD(SO)
          }), arguments)
        },
        Lp3Y: function() {
          return VD((function(OO, DO, MO) {
            const TO = vD(OO).getContext(JD(DO, MO));
            return nD(TO) ? 0 : eD(TO)
          }), arguments)
        },
        V0nX: function() {
          return VD((function(OO, DO, MO) {
            const TO = vD(OO).getContext(JD(DO, MO));
            return nD(TO) ? 0 : eD(TO)
          }), arguments)
        },
        SuZ7: function() {
          return VD((function(OO) {
            return eD(vD(OO).getCurrentTexture())
          }), arguments)
        },
        lniV: function() {
          return VD((function(OO, DO, MO, TO) {
            const SO = vD(DO).getItem(JD(MO, TO));
            var HO = nD(SO) ? 0 : IM(SO, EM.alL0, EM.q7Ac),
              IO = PM;
            hD().setInt32(OO + 4, IO, !0), hD().setInt32(OO + 0, HO, !0)
          }), arguments)
        },
        sEdb: function() {
          return VD((function(OO, DO, MO) {
            return eD(vD(OO).getMappedRange(DO, MO))
          }), arguments)
        },
        IKOn: function(OO) {
          const DO = vD(OO).getPreferredCanvasFormat();
          return (XD.indexOf(DO) + 1 || 102) - 1
        },
        n2Qb: function() {
          return VD((function(OO, DO) {
            return eD(Reflect.get(vD(OO), vD(DO)))
          }), arguments)
        },
        hWAF: function(OO, DO) {
          return eD(vD(OO)[DO >>> 0])
        },
        Uiqo: function(OO, DO, MO, TO) {
          const SO = vD(DO).get(JD(MO, TO));
          var HO = nD(SO) ? 0 : IM(SO, EM.alL0, EM.q7Ac),
            IO = PM;
          hD().setInt32(OO + 4, IO, !0), hD().setInt32(OO + 0, HO, !0)
        },
        vG89: function(OO) {
          return eD(vD(OO).gpu)
        },
        fL4W: function() {
          return VD((function(OO, DO) {
            return Reflect.has(vD(OO), vD(DO))
          }), arguments)
        },
        FasD: function(OO, DO, MO) {
          return vD(OO).has(JD(DO, MO))
        },
        UXcg: function(OO) {
          return vD(OO).height
        },
        ry49: function(OO) {
          console.info(vD(OO))
        },
        w9c8: function(OO) {
          return eD(vD(OO).info)
        },
        M9v9: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof Error
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        I1X9: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof GPUOutOfMemoryError
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        H1bo: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof GPUValidationError
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        Kdjl: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof HTMLCanvasElement
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        upEZ: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof ImageBitmap
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        HeWi: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof OffscreenCanvas
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        PAlZ: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof Performance
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        iB58: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof Promise
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        lfjU: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof TypeError
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        erHc: function(OO) {
          let DO;
          try {
            DO = vD(OO) instanceof Window
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        M28o: function(OO) {
          return Array.isArray(vD(OO))
        },
        bd1O: function(OO) {
          return vD(OO).isFallbackAdapter
        },
        RMNP: function(OO, DO) {
          const MO = IM(vD(DO).label, EM.alL0, EM.q7Ac),
            TO = PM;
          hD().setInt32(OO + 4, TO, !0), hD().setInt32(OO + 0, MO, !0)
        },
        LsH6: function(OO) {
          return vD(OO).length
        },
        NDEM: function(OO) {
          return eD(vD(OO).limits)
        },
        KO1v: function(OO) {
          return eD(vD(OO).limits)
        },
        w06V: function() {
          return VD((function(OO) {
            const DO = vD(OO).localStorage;
            return nD(DO) ? 0 : eD(DO)
          }), arguments)
        },
        ljlC: function(OO) {
          return eD(vD(OO).location)
        },
        Nv1W: function(OO) {
          return eD(vD(OO).lost)
        },
        Ngvo: function(OO, DO, MO, TO) {
          return eD(vD(OO).mapAsync(DO >>> 0, MO, TO))
        },
        DVIu: function(OO) {
          return vD(OO).maxBindGroupsPlusVertexBuffers
        },
        YQ1B: function(OO) {
          return vD(OO).maxBindGroups
        },
        vI88: function(OO) {
          return vD(OO).maxBindingsPerBindGroup
        },
        gIoG: function(OO) {
          return vD(OO).maxBufferSize
        },
        nHsF: function(OO) {
          return vD(OO).maxColorAttachmentBytesPerSample
        },
        l05L: function(OO) {
          return vD(OO).maxColorAttachments
        },
        BPws: function(OO) {
          return vD(OO).maxComputeInvocationsPerWorkgroup
        },
        DWKB: function(OO) {
          return vD(OO).maxComputeWorkgroupSizeX
        },
        v2JT: function(OO) {
          return vD(OO).maxComputeWorkgroupSizeY
        },
        Xipi: function(OO) {
          return vD(OO).maxComputeWorkgroupSizeZ
        },
        KWjB: function(OO) {
          return vD(OO).maxComputeWorkgroupStorageSize
        },
        YDYt: function(OO) {
          return vD(OO).maxComputeWorkgroupsPerDimension
        },
        NBrK: function(OO) {
          return vD(OO).maxDynamicStorageBuffersPerPipelineLayout
        },
        Pt2B: function(OO) {
          return vD(OO).maxDynamicUniformBuffersPerPipelineLayout
        },
        Uh7E: function(OO) {
          return vD(OO).maxInterStageShaderVariables
        },
        al4w: function(OO) {
          return vD(OO).maxSampledTexturesPerShaderStage
        },
        jZ1o: function(OO) {
          return vD(OO).maxSamplersPerShaderStage
        },
        JhRt: function(OO) {
          return vD(OO).maxStorageBufferBindingSize
        },
        cQC7: function(OO) {
          return vD(OO).maxStorageBuffersPerShaderStage
        },
        Ls1E: function(OO) {
          return vD(OO).maxStorageTexturesPerShaderStage
        },
        oZjo: function(OO) {
          return vD(OO).maxTextureArrayLayers
        },
        gyo8: function(OO) {
          return vD(OO).maxTextureDimension1D
        },
        pqbR: function(OO) {
          return vD(OO).maxTextureDimension2D
        },
        BVUe: function(OO) {
          return vD(OO).maxTextureDimension3D
        },
        f9ZJ: function(OO) {
          return vD(OO).maxUniformBufferBindingSize
        },
        SckM: function(OO) {
          return vD(OO).maxUniformBuffersPerShaderStage
        },
        reUm: function(OO) {
          return vD(OO).maxVertexAttributes
        },
        s0s8: function(OO) {
          return vD(OO).maxVertexBufferArrayStride
        },
        F81L: function(OO) {
          return vD(OO).maxVertexBuffers
        },
        e9Gj: function(OO, DO) {
          const MO = IM(vD(DO).message, EM.alL0, EM.q7Ac),
            TO = PM;
          hD().setInt32(OO + 4, TO, !0), hD().setInt32(OO + 0, MO, !0)
        },
        iUDC: function(OO) {
          return eD(vD(OO).message)
        },
        mvf9: function(OO, DO) {
          const MO = IM(vD(DO).message, EM.alL0, EM.q7Ac),
            TO = PM;
          hD().setInt32(OO + 4, TO, !0), hD().setInt32(OO + 0, MO, !0)
        },
        e7PI: function(OO) {
          return vD(OO).minStorageBufferOffsetAlignment
        },
        kEVy: function(OO) {
          return vD(OO).minUniformBufferOffsetAlignment
        },
        JNQh: function(OO) {
          return eD(vD(OO).name)
        },
        ZVmx: function(OO) {
          return eD(vD(OO).navigator)
        },
        JtFQ: function(OO) {
          return eD(vD(OO).navigator)
        },
        NINK: function(OO, DO) {
          return eD(new Error(JD(OO, DO)))
        },
        LtXN: function() {
          return eD(new Object)
        },
        L5E4: function() {
          return VD((function(OO, DO) {
            return eD(new OffscreenCanvas(OO >>> 0, DO >>> 0))
          }), arguments)
        },
        vv09: function() {
          return eD(new Array)
        },
        WkCi: function(OO, DO) {
          return eD(new Uint8Array(dD(OO, DO)))
        },
        SA2v: function() {
          return eD(new Object)
        },
        DNwz: function(OO, DO) {
          try {
            var MO = {
              a: OO,
              b: DO
            };
            const TO = new Promise(((OO, DO) => {
              const TO = MO.a;
              MO.a = 0;
              try {
                return function(OO, DO, MO, TO) {
                  EM.HSim(OO, DO, eD(MO), eD(TO))
                }(TO, MO.b, OO, DO)
              } finally {
                MO.a = TO
              }
            }));
            return eD(TO)
          } finally {
            MO.a = 0
          }
        },
        E5UK: function(OO, DO, MO) {
          return eD(new Uint8Array(vD(OO), DO >>> 0, MO >>> 0))
        },
        pjoY: function() {
          return VD((function(OO, DO) {
            return eD(new URLSearchParams(JD(OO, DO)))
          }), arguments)
        },
        v8HX: function() {
          return performance.now()
        },
        IArP: function(OO) {
          return Performance.prototype.now.call(vD(OO))
        },
        dz2v: function() {
          return Date.now()
        },
        ed93: function() {
          return Date.now()
        },
        m3IK: function(OO) {
          return eD(vD(OO).onSubmittedWorkDone())
        },
        eyKC: function(OO) {
          return eD(vD(OO).popErrorScope())
        },
        tn1R: function(OO) {
          return eD(vD(OO).popErrorScope())
        },
        VEJp: function(OO, DO, MO, TO) {
          return vD(OO).probe(DO >>> 0, MO >>> 0, TO >>> 0)
        },
        Qwef: function(OO, DO, MO) {
          Uint8Array.prototype.set.call(dD(OO, DO), vD(MO))
        },
        an3d: function(OO, DO, MO) {
          vD(OO).pushErrorScope(JD(DO, MO))
        },
        rhrv: function(OO, DO) {
          vD(OO).pushErrorScope(MD[DO])
        },
        Drad: function(OO, DO) {
          return vD(OO).push(vD(DO))
        },
        U4q6: function(OO) {
          return eD(vD(OO).queueMicrotask)
        },
        ygB1: function(OO) {
          queueMicrotask(vD(OO))
        },
        tBaZ: function(OO) {
          return eD(vD(OO).queue)
        },
        tyAH: function(OO) {
          const DO = vD(OO).reason;
          return (DD.indexOf(DO) + 1 || 3) - 1
        },
        ooK7: function(OO) {
          return eD(Promise.reject(vD(OO)))
        },
        rW2f: function(OO) {
          return eD(IO.__wrap(OO))
        },
        qQw4: function(OO, DO) {
          return eD(vD(OO).requestAdapter(vD(DO)))
        },
        BSup: function(OO) {
          return eD(vD(OO).requestAdapter())
        },
        i3bm: function(OO, DO) {
          return eD(vD(OO).requestDevice(vD(DO)))
        },
        K1cs: function(OO, DO, MO, TO, SO, HO) {
          vD(OO).resolveQuerySet(vD(DO), MO >>> 0, TO >>> 0, vD(SO), HO >>> 0)
        },
        SJ05: function(OO) {
          return eD(Promise.resolve(vD(OO)))
        },
        l7mm: function() {
          return VD((function(OO, DO) {
            const MO = IM(vD(DO).search, EM.alL0, EM.q7Ac),
              TO = PM;
            hD().setInt32(OO + 4, TO, !0), hD().setInt32(OO + 0, MO, !0)
          }), arguments)
        },
        ncNc: function() {
          return VD((function(OO, DO, MO, TO, SO, HO, IO) {
            vD(OO).setBindGroup(DO >>> 0, vD(MO), lD(TO, SO), HO, IO >>> 0)
          }), arguments)
        },
        lmy5: function(OO, DO, MO) {
          vD(OO).setBindGroup(DO >>> 0, vD(MO))
        },
        nsgW: function(OO, DO, MO) {
          vD(OO).setBindGroup(DO >>> 0, vD(MO))
        },
        jVUB: function() {
          return VD((function(OO, DO, MO, TO, SO, HO, IO) {
            vD(OO).setBindGroup(DO >>> 0, vD(MO), lD(TO, SO), HO, IO >>> 0)
          }), arguments)
        },
        oh1Q: function(OO, DO, MO) {
          vD(OO).setBindGroup(DO >>> 0, vD(MO))
        },
        Quyo: function(OO, DO, MO, TO, SO) {
          vD(OO).setIndexBuffer(vD(DO), HD[MO], TO, SO)
        },
        AOr2: function(OO, DO, MO, TO, SO) {
          vD(OO).setIndexBuffer(vD(DO), HD[MO], TO, SO)
        },
        vqqe: function(OO, DO) {
          vD(OO).setPipeline(vD(DO))
        },
        HvU5: function(OO, DO) {
          vD(OO).setPipeline(vD(DO))
        },
        Bfz1: function(OO, DO) {
          vD(OO).setPipeline(vD(DO))
        },
        e9xt: function(OO, DO, MO, TO, SO) {
          vD(OO).setScissorRect(DO >>> 0, MO >>> 0, TO >>> 0, SO >>> 0)
        },
        ScKA: function(OO, DO, MO, TO, SO) {
          vD(OO).setVertexBuffer(DO >>> 0, vD(MO), TO, SO)
        },
        VkA9: function(OO, DO, MO, TO, SO) {
          vD(OO).setVertexBuffer(DO >>> 0, vD(MO), TO, SO)
        },
        qUqv: function(OO, DO, MO, TO, SO, HO, IO) {
          vD(OO).setViewport(DO, MO, TO, SO, HO, IO)
        },
        KidF: function() {
          return VD((function(OO, DO, MO) {
            return Reflect.set(vD(OO), vD(DO), vD(MO))
          }), arguments)
        },
        Hi8F: function(OO, DO, MO) {
          vD(OO).set(vD(DO), MO >>> 0)
        },
        BR6o: function(OO, DO) {
          vD(OO).a = DO
        },
        sk0j: function(OO, DO) {
          vD(OO).access = zD[DO]
        },
        aniv: function(OO, DO) {
          vD(OO).addressModeU = FO[DO]
        },
        k5hS: function(OO, DO) {
          vD(OO).addressModeV = FO[DO]
        },
        baSp: function(OO, DO) {
          vD(OO).addressModeW = FO[DO]
        },
        MIC0: function(OO, DO) {
          vD(OO).alpha = vD(DO)
        },
        WHyn: function(OO, DO) {
          vD(OO).alphaMode = bO[DO]
        },
        lvTs: function(OO, DO) {
          vD(OO).alphaToCoverageEnabled = 0 !== DO
        },
        d8qJ: function(OO, DO) {
          vD(OO).arrayLayerCount = DO >>> 0
        },
        s0r8: function(OO, DO) {
          vD(OO).arrayStride = DO
        },
        rhh9: function(OO, DO) {
          vD(OO).aspect = PD[DO]
        },
        Fp8Y: function(OO, DO) {
          vD(OO).aspect = PD[DO]
        },
        uLNb: function(OO, DO, MO) {
          vD(OO).attributes = ND(DO, MO)
        },
        chAd: function(OO, DO) {
          vD(OO).b = DO
        },
        WQeL: function(OO, DO) {
          vD(OO).baseArrayLayer = DO >>> 0
        },
        dKz9: function(OO, DO) {
          vD(OO).baseMipLevel = DO >>> 0
        },
        xqOY: function(OO, DO) {
          vD(OO).beginningOfPassWriteIndex = DO >>> 0
        },
        CeDz: function(OO, DO) {
          vD(OO).beginningOfPassWriteIndex = DO >>> 0
        },
        ZM76: function(OO, DO, MO) {
          vD(OO).bindGroupLayouts = ND(DO, MO)
        },
        WuWX: function(OO, DO) {
          vD(OO).binding = DO >>> 0
        },
        kPFO: function(OO, DO) {
          vD(OO).binding = DO >>> 0
        },
        girT: function(OO, DO) {
          vD(OO).blend = vD(DO)
        },
        ddPf: function(OO, DO) {
          vD(OO).buffer = vD(DO)
        },
        sj1N: function(OO, DO) {
          vD(OO).buffer = vD(DO)
        },
        n4h0: function(OO, DO, MO) {
          vD(OO).buffers = ND(DO, MO)
        },
        q7qF: function(OO, DO) {
          vD(OO).bytesPerRow = DO >>> 0
        },
        kbyD: function(OO, DO) {
          vD(OO).clearValue = vD(DO)
        },
        lx26: function(OO, DO, MO) {
          vD(OO).code = JD(DO, MO)
        },
        GKfW: function(OO, DO) {
          vD(OO).color = vD(DO)
        },
        gZiN: function(OO, DO, MO) {
          vD(OO).colorAttachments = ND(DO, MO)
        },
        ONLS: function(OO, DO, MO) {
          vD(OO).colorFormats = ND(DO, MO)
        },
        hXUI: function(OO, DO) {
          vD(OO).compare = nO[DO]
        },
        Muo1: function(OO, DO) {
          vD(OO).compute = vD(DO)
        },
        Blf3: function(OO, DO) {
          vD(OO).count = DO >>> 0
        },
        lekR: function(OO, DO) {
          vD(OO).count = DO >>> 0
        },
        zOMO: function(OO, DO) {
          vD(OO).cullMode = OD[DO]
        },
        aHCl: function(OO, DO) {
          vD(OO).depthBias = DO
        },
        fqD0: function(OO, DO) {
          vD(OO).depthBiasClamp = DO
        },
        tfo3: function(OO, DO) {
          vD(OO).depthBiasSlopeScale = DO
        },
        sFus: function(OO, DO) {
          vD(OO).depthClearValue = DO
        },
        WuFN: function(OO, DO) {
          vD(OO).depthCompare = nO[DO]
        },
        cCDT: function(OO, DO) {
          vD(OO).depthFailOp = gD[DO]
        },
        Dq40: function(OO, DO) {
          vD(OO).depthLoadOp = ID[DO]
        },
        RKEB: function(OO, DO) {
          vD(OO).depthOrArrayLayers = DO >>> 0
        },
        NHHy: function(OO, DO) {
          vD(OO).depthReadOnly = 0 !== DO
        },
        BOTs: function(OO, DO) {
          vD(OO).depthReadOnly = 0 !== DO
        },
        Z6vr: function(OO, DO) {
          vD(OO).depthStencilAttachment = vD(DO)
        },
        kb7W: function(OO, DO) {
          vD(OO).depthStencil = vD(DO)
        },
        xfu0: function(OO, DO) {
          vD(OO).depthStencilFormat = XD[DO]
        },
        Vvvz: function(OO, DO) {
          vD(OO).depthStoreOp = ED[DO]
        },
        GkHj: function(OO, DO) {
          vD(OO).depthWriteEnabled = 0 !== DO
        },
        D7Et: function(OO, DO) {
          vD(OO).device = vD(DO)
        },
        k9Zp: function(OO, DO) {
          vD(OO).dimension = xD[DO]
        },
        ss2l: function(OO, DO) {
          vD(OO).dimension = wD[DO]
        },
        dgi2: function(OO, DO) {
          vD(OO).dstFactor = oO[DO]
        },
        ymGW: function(OO, DO) {
          vD(OO).endOfPassWriteIndex = DO >>> 0
        },
        UWou: function(OO, DO) {
          vD(OO).endOfPassWriteIndex = DO >>> 0
        },
        Gq7H: function(OO, DO, MO) {
          vD(OO).entries = ND(DO, MO)
        },
        dm39: function(OO, DO, MO) {
          vD(OO).entries = ND(DO, MO)
        },
        b6wU: function(OO, DO, MO) {
          vD(OO).entryPoint = JD(DO, MO)
        },
        BsTC: function(OO, DO, MO) {
          vD(OO).entryPoint = JD(DO, MO)
        },
        sduv: function(OO, DO, MO) {
          vD(OO).entryPoint = JD(DO, MO)
        },
        DNif: function(OO, DO) {
          vD(OO).externalTexture = vD(DO)
        },
        ML3I: function(OO, DO) {
          vD(OO).failOp = gD[DO]
        },
        nhOf: function(OO, DO, MO) {
          vD(OO).featureLevel = JD(DO, MO)
        },
        cV3w: function(OO, DO) {
          vD(OO).format = XD[DO]
        },
        N1qx: function(OO, DO) {
          vD(OO).format = XD[DO]
        },
        MF8O: function(OO, DO) {
          vD(OO).format = CD[DO]
        },
        WBRl: function(OO, DO) {
          vD(OO).format = XD[DO]
        },
        ClkN: function(OO, DO) {
          vD(OO).format = XD[DO]
        },
        ODTk: function(OO, DO) {
          vD(OO).format = XD[DO]
        },
        EIKC: function(OO, DO) {
          vD(OO).format = XD[DO]
        },
        dFmP: function(OO, DO) {
          vD(OO).fragment = vD(DO)
        },
        c0Qe: function(OO, DO) {
          vD(OO).frontFace = SD[DO]
        },
        ZMBS: function(OO, DO) {
          vD(OO).g = DO
        },
        rrcJ: function(OO, DO) {
          vD(OO).hasDynamicOffset = 0 !== DO
        },
        Q74Q: function(OO, DO) {
          vD(OO).height = DO >>> 0
        },
        b6yH: function(OO, DO) {
          vD(OO).height = DO >>> 0
        },
        mGeH: function(OO, DO) {
          vD(OO).height = DO >>> 0
        },
        abA5: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        C5mg: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        uB9N: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        HRed: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        NS8f: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        RWSA: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        EgD0: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        nurp: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        xjz3: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        A5xY: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        c8DN: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        jH5h: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        UtLn: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        u1Z1: function(OO, DO, MO) {
          vD(OO).label = JD(DO, MO)
        },
        eMM9: function(OO, DO) {
          vD(OO).layout = vD(DO)
        },
        QVhH: function(OO, DO) {
          vD(OO).layout = vD(DO)
        },
        tAyz: function(OO, DO) {
          vD(OO).layout = vD(DO)
        },
        K8f8: function(OO, DO) {
          vD(OO).layout = tO[DO]
        },
        ND3V: function(OO, DO) {
          vD(OO).layout = tO[DO]
        },
        j6nH: function(OO, DO) {
          vD(OO).loadOp = ID[DO]
        },
        suBS: function(OO, DO) {
          vD(OO).lodMaxClamp = DO
        },
        OagX: function(OO, DO) {
          vD(OO).lodMinClamp = DO
        },
        WINb: function(OO, DO) {
          vD(OO).magFilter = TD[DO]
        },
        OR8c: function(OO, DO) {
          vD(OO).mappedAtCreation = 0 !== DO
        },
        D2m2: function(OO, DO) {
          vD(OO).mask = DO >>> 0
        },
        f4lh: function(OO, DO) {
          vD(OO).maxAnisotropy = DO
        },
        yOCP: function(OO, DO) {
          vD(OO).minBindingSize = DO
        },
        wYU7: function(OO, DO) {
          vD(OO).minFilter = TD[DO]
        },
        LkIx: function(OO, DO) {
          vD(OO).mipLevelCount = DO >>> 0
        },
        DMxr: function(OO, DO) {
          vD(OO).mipLevelCount = DO >>> 0
        },
        TRp3: function(OO, DO) {
          vD(OO).mipLevel = DO >>> 0
        },
        L8tp: function(OO, DO) {
          vD(OO).mipmapFilter = uD[DO]
        },
        Uau2: function(OO, DO) {
          vD(OO).mode = GO[DO]
        },
        PN3e: function(OO, DO) {
          vD(OO).module = vD(DO)
        },
        qw4Z: function(OO, DO) {
          vD(OO).module = vD(DO)
        },
        LLr6: function(OO, DO) {
          vD(OO).module = vD(DO)
        },
        v9MI: function(OO, DO) {
          vD(OO).multisample = vD(DO)
        },
        k0Of: function(OO, DO) {
          vD(OO).multisampled = 0 !== DO
        },
        UXWY: function(OO, DO) {
          vD(OO).offset = DO
        },
        CLh1: function(OO, DO) {
          vD(OO).offset = DO
        },
        uMp9: function(OO, DO) {
          vD(OO).offset = DO
        },
        CGQ1: function(OO, DO) {
          vD(OO).operation = vO[DO]
        },
        FzxJ: function(OO, DO) {
          vD(OO).origin = vD(DO)
        },
        aUUg: function(OO, DO) {
          vD(OO).passOp = gD[DO]
        },
        ZT5a: function(OO, DO) {
          vD(OO).powerPreference = kD[DO]
        },
        yyQ7: function(OO, DO) {
          vD(OO).primitive = vD(DO)
        },
        RwYv: function(OO, DO) {
          vD(OO).querySet = vD(DO)
        },
        NFVt: function(OO, DO) {
          vD(OO).querySet = vD(DO)
        },
        Q4iE: function(OO, DO) {
          vD(OO).r = DO
        },
        nl2Y: function(OO, DO, MO) {
          vD(OO).requiredFeatures = ND(DO, MO)
        },
        mEcV: function(OO, DO) {
          vD(OO).requiredLimits = vD(DO)
        },
        z2Dr: function(OO, DO) {
          vD(OO).resolveTarget = vD(DO)
        },
        UTMA: function(OO, DO) {
          vD(OO).resource = vD(DO)
        },
        PY8T: function(OO, DO) {
          vD(OO).resource = vD(DO)
        },
        jelo: function(OO, DO) {
          vD(OO).resource = vD(DO)
        },
        LHxG: function(OO, DO) {
          vD(OO).rowsPerImage = DO >>> 0
        },
        XhSD: function(OO, DO) {
          vD(OO).sampleCount = DO >>> 0
        },
        xPtV: function(OO, DO) {
          vD(OO).sampleCount = DO >>> 0
        },
        tqMt: function(OO, DO) {
          vD(OO).sampleType = pD[DO]
        },
        NR0G: function(OO, DO) {
          vD(OO).sampler = vD(DO)
        },
        hMwv: function(OO, DO) {
          vD(OO).shaderLocation = DO >>> 0
        },
        Dxle: function(OO, DO) {
          vD(OO).size = DO
        },
        eg9V: function(OO, DO) {
          vD(OO).size = DO
        },
        ffoq: function(OO, DO) {
          vD(OO).size = vD(DO)
        },
        MlRr: function(OO, DO) {
          vD(OO).srcFactor = oO[DO]
        },
        BTL4: function(OO, DO) {
          vD(OO).stencilBack = vD(DO)
        },
        nUYC: function(OO, DO) {
          vD(OO).stencilClearValue = DO >>> 0
        },
        QfeF: function(OO, DO) {
          vD(OO).stencilFront = vD(DO)
        },
        yhbq: function(OO, DO) {
          vD(OO).stencilLoadOp = ID[DO]
        },
        uVSq: function(OO, DO) {
          vD(OO).stencilReadMask = DO >>> 0
        },
        yGI3: function(OO, DO) {
          vD(OO).stencilReadOnly = 0 !== DO
        },
        k21K: function(OO, DO) {
          vD(OO).stencilReadOnly = 0 !== DO
        },
        FmjJ: function(OO, DO) {
          vD(OO).stencilStoreOp = ED[DO]
        },
        Y5SZ: function(OO, DO) {
          vD(OO).stencilWriteMask = DO >>> 0
        },
        RtSp: function(OO, DO) {
          vD(OO).stepMode = ZD[DO]
        },
        ewNC: function(OO, DO) {
          vD(OO).storageTexture = vD(DO)
        },
        jhv8: function(OO, DO) {
          vD(OO).storeOp = ED[DO]
        },
        osCm: function(OO, DO) {
          vD(OO).stripIndexFormat = HD[DO]
        },
        jDMR: function(OO, DO, MO) {
          vD(OO).targets = ND(DO, MO)
        },
        jIhg: function(OO, DO) {
          vD(OO).texture = vD(DO)
        },
        j2yY: function(OO, DO) {
          vD(OO).texture = vD(DO)
        },
        jxPD: function(OO, DO) {
          vD(OO).timestampWrites = vD(DO)
        },
        yPrv: function(OO, DO) {
          vD(OO).timestampWrites = vD(DO)
        },
        z4w4: function(OO, DO) {
          vD(OO).toneMapping = vD(DO)
        },
        ypr4: function(OO, DO) {
          vD(OO).topology = aD[DO]
        },
        OVY2: function(OO, DO) {
          vD(OO).type = LD[DO]
        },
        ybjL: function(OO, DO) {
          vD(OO).type = VO[DO]
        },
        lNsU: function(OO, DO) {
          vD(OO).type = QD[DO]
        },
        fIwb: function(OO, DO) {
          vD(OO).unclippedDepth = 0 !== DO
        },
        yVJC: function(OO, DO) {
          vD(OO).usage = DO >>> 0
        },
        ybl8: function(OO, DO) {
          vD(OO).usage = DO >>> 0
        },
        kUTJ: function(OO, DO) {
          vD(OO).usage = DO >>> 0
        },
        WEza: function(OO, DO) {
          vD(OO).usage = DO >>> 0
        },
        uZDf: function(OO, DO) {
          vD(OO).vertex = vD(DO)
        },
        zdQi: function(OO, DO) {
          vD(OO).viewDimension = wD[DO]
        },
        mGQT: function(OO, DO) {
          vD(OO).viewDimension = wD[DO]
        },
        YA1x: function(OO, DO, MO) {
          vD(OO).viewFormats = ND(DO, MO)
        },
        bRg4: function(OO, DO, MO) {
          vD(OO).viewFormats = ND(DO, MO)
        },
        vvmV: function(OO, DO) {
          vD(OO).view = vD(DO)
        },
        WidQ: function(OO, DO) {
          vD(OO).view = vD(DO)
        },
        EhWT: function(OO, DO) {
          vD(OO).visibility = DO >>> 0
        },
        DTBb: function(OO, DO) {
          vD(OO).width = DO >>> 0
        },
        yGTZ: function(OO, DO) {
          vD(OO).width = DO >>> 0
        },
        CQ8Q: function(OO, DO) {
          vD(OO).width = DO >>> 0
        },
        A7ve: function(OO, DO) {
          vD(OO).writeMask = DO >>> 0
        },
        FO94: function(OO, DO) {
          vD(OO).x = DO >>> 0
        },
        gYSC: function(OO, DO) {
          vD(OO).y = DO >>> 0
        },
        F95Y: function(OO, DO) {
          vD(OO).z = DO >>> 0
        },
        weBi: function() {
          const OO = "undefined" === typeof global ? null : global;
          return nD(OO) ? 0 : eD(OO)
        },
        ClD8: function() {
          const OO = "undefined" === typeof globalThis ? null : globalThis;
          return nD(OO) ? 0 : eD(OO)
        },
        QHss: function() {
          const OO = "undefined" === typeof self ? null : self;
          return nD(OO) ? 0 : eD(OO)
        },
        TDvM: function() {
          const OO = "undefined" === typeof window ? null : window;
          return nD(OO) ? 0 : eD(OO)
        },
        kryt: function(OO, DO, MO) {
          return eD(vD(OO).subarray(DO >>> 0, MO >>> 0))
        },
        l2bd: function(OO) {
          return vD(OO).subgroupMaxSize
        },
        ilB4: function(OO) {
          return vD(OO).subgroupMinSize
        },
        CBDU: function(OO, DO, MO) {
          vD(OO).submit(ND(DO, MO))
        },
        rp52: function(OO, DO) {
          return eD(vD(OO).then(vD(DO)))
        },
        pNzq: function(OO, DO, MO) {
          return eD(vD(OO).then(vD(DO), vD(MO)))
        },
        BN6g: function(OO, DO) {
          return eD(vD(OO).then(vD(DO)))
        },
        VMlW: function(OO) {
          vD(OO).unconfigure()
        },
        MQEX: function(OO) {
          vD(OO).unmap()
        },
        gwkc: function(OO) {
          console.warn(vD(OO))
        },
        J77I: function(OO, DO) {
          console.warn(JD(OO, DO))
        },
        t0Xo: function(OO) {
          return vD(OO).width
        },
        UA35: function() {
          return VD((function(OO, DO, MO, TO, SO, HO, IO) {
            vD(OO).writeBuffer(vD(DO), MO, dD(TO, SO), HO, IO)
          }), arguments)
        },
        yWhm: function() {
          return VD((function(OO, DO, MO, TO, SO, HO) {
            vD(OO).writeTexture(vD(DO), dD(MO, TO), vD(SO), vD(HO))
          }), arguments)
        },
        jalZ: function(OO, DO) {
          return eD(OM(OO, DO, rO))
        },
        C1Kh: function(OO, DO) {
          return eD(OM(OO, DO, cO))
        },
        YmPL: function(OO, DO) {
          return eD(OM(OO, DO, JO))
        },
        NPKV: function(OO, DO) {
          return eD(OM(OO, DO, hO))
        },
        lxud: function(OO, DO) {
          return eD(OM(OO, DO, BO))
        },
        BpjP: function(OO, DO) {
          return eD(OM(OO, DO, mO))
        },
        FnGz: function(OO) {
          return eD(OO)
        },
        gPVM: function(OO, DO) {
          return eD(dD(OO, DO))
        },
        PZF9: function(OO, DO) {
          return eD(JD(OO, DO))
        },
        Q7lt: function(OO) {
          return eD(vD(OO))
        },
        Gjpl: function(OO) {
          uM(OO)
        },
        U8Yn: OO || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        EHL0: DO
      }
    }

    function hO(OO, DO, MO) {
      EM.tfFG(OO, DO, eD(MO))
    }

    function rO(OO, DO, MO) {
      return uM(EM.qaw7(OO, DO, eD(MO)))
    }

    function cO(OO, DO, MO) {
      const TO = EM.Wjqp(OO, DO, eD(MO));
      if (TO[1]) throw uM(TO[0])
    }

    function JO(OO, DO, MO) {
      const TO = EM.Jagc(OO, DO, eD(MO));
      if (TO[1]) throw uM(TO[0])
    }

    function BO(OO, DO, MO) {
      const TO = EM.psFn(OO, DO, eD(MO));
      if (TO[1]) throw uM(TO[0])
    }

    function mO(OO, DO, MO) {
      const TO = EM.AWOB(OO, DO, eD(MO));
      if (TO[1]) throw uM(TO[0])
    }
    Symbol.dispose && (IO.prototype[Symbol.dispose] = IO.prototype.free);
    const FO = ["clamp-to-edge", "repeat", "mirror-repeat"],
      tO = ["auto"],
      oO = ["zero", "one", "src", "one-minus-src", "src-alpha", "one-minus-src-alpha", "dst", "one-minus-dst", "dst-alpha", "one-minus-dst-alpha", "src-alpha-saturated", "constant", "one-minus-constant", "src1", "one-minus-src1", "src1-alpha", "one-minus-src1-alpha"],
      vO = ["add", "subtract", "reverse-subtract", "min", "max"],
      VO = ["uniform", "storage", "read-only-storage"],
      bO = ["opaque", "premultiplied"],
      GO = ["standard", "extended"],
      nO = ["never", "less", "equal", "less-equal", "greater", "not-equal", "greater-equal", "always"],
      OD = ["none", "front", "back"],
      DD = ["unknown", "destroyed"],
      MD = ["validation", "out-of-memory", "internal"],
      TD = ["nearest", "linear"],
      SD = ["ccw", "cw"],
      HD = ["uint16", "uint32"],
      ID = ["load", "clear"],
      uD = ["nearest", "linear"],
      kD = ["low-power", "high-performance"],
      aD = ["point-list", "line-list", "line-strip", "triangle-list", "triangle-strip"],
      QD = ["occlusion", "timestamp"],
      LD = ["filtering", "non-filtering", "comparison"],
      gD = ["keep", "zero", "replace", "invert", "increment-clamp", "decrement-clamp", "increment-wrap", "decrement-wrap"],
      zD = ["write-only", "read-only", "read-write"],
      ED = ["store", "discard"],
      PD = ["all", "stencil-only", "depth-only"],
      xD = ["1d", "2d", "3d"],
      XD = ["r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32uint", "r32sint", "r32float", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb9e5ufloat", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rg32uint", "rg32sint", "rg32float", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32uint", "rgba32sint", "rgba32float", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"],
      pD = ["float", "unfilterable-float", "depth", "sint", "uint"],
      wD = ["1d", "2d", "2d-array", "cube", "cube-array", "3d"],
      CD = ["uint8", "uint8x2", "uint8x4", "sint8", "sint8x2", "sint8x4", "unorm8", "unorm8x2", "unorm8x4", "snorm8", "snorm8x2", "snorm8x4", "uint16", "uint16x2", "uint16x4", "sint16", "sint16x2", "sint16x4", "unorm16", "unorm16x2", "unorm16x4", "snorm16", "snorm16x2", "snorm16x4", "float16", "float16x2", "float16x4", "float32", "float32x2", "float32x3", "float32x4", "uint32", "uint32x2", "uint32x3", "uint32x4", "sint32", "sint32x2", "sint32x3", "sint32x4", "unorm10-10-10-2", "unorm8x4-bgra"],
      ZD = ["vertex", "instance"];
    let KD = 0;

    function UD(OO) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const DO = KD;
      return new FinalizationRegistry((MO => {
        DO === KD && void 0 !== EM && OO(MO)
      }))
    }

    function sD(OO) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgpu's ${OO} was used after its instance was recycled (__wbg_reset)`)
    }
    let AD = UD((OO => EM.wKXH(OO, 1))),
      RD = UD((OO => EM.NVAq(OO, 1))),
      jD = UD((OO => EM.Fja4(OO, 1)));

    function eD(OO) {
      GD === bD.length && bD.push(bD.length + 1);
      const DO = GD;
      return GD = bD[DO], bD[DO] = OO, DO
    }

    function yD(OO, DO) {
      if (!(OO instanceof DO)) throw new Error(`expected instance of ${DO.name}`)
    }
    let iD = UD((OO => EM.c6sW(OO.a, OO.b)));

    function YD(OO) {
      const DO = typeof OO;
      if ("number" == DO || "boolean" == DO || null == OO) return `${OO}`;
      if ("string" == DO) return `"${OO}"`;
      if ("symbol" == DO) {
        const DO = OO.description;
        return null == DO ? "Symbol" : `Symbol(${DO})`
      }
      if ("function" == DO) {
        const DO = OO.name;
        return "string" == typeof DO && DO.length > 0 ? `Function(${DO})` : "Function"
      }
      if (Array.isArray(OO)) {
        const DO = OO.length;
        let MO = "[";
        DO > 0 && (MO += YD(OO[0]));
        for (let TO = 1; TO < DO; TO++) MO += ", " + YD(OO[TO]);
        return MO += "]", MO
      }
      const MO = /\[object ([^\]]+)\]/.exec(toString.call(OO));
      let TO;
      if (!(MO && MO.length > 1)) return toString.call(OO);
      if (TO = MO[1], "Object" == TO) try {
        return "Object(" + JSON.stringify(OO) + ")"
      } catch (SO) {
        return "Object"
      }
      return OO instanceof Error ? `${OO.name}: ${OO.message}\n${OO.stack}` : TO
    }

    function WD(OO, DO) {
      return OO >>>= 0, cD().subarray(OO / 8, OO / 8 + DO)
    }

    function fD(OO, DO) {
      OO >>>= 0;
      const MO = hD(),
        TO = [];
      for (let SO = OO; SO < OO + 4 * DO; SO += 4) TO.push(uM(MO.getUint32(SO, !0)));
      return TO
    }

    function ND(OO, DO) {
      OO >>>= 0;
      const MO = hD(),
        TO = [];
      for (let SO = OO; SO < OO + 4 * DO; SO += 4) TO.push(vD(MO.getUint32(SO, !0)));
      return TO
    }

    function lD(OO, DO) {
      return OO >>>= 0, FD().subarray(OO / 4, OO / 4 + DO)
    }

    function dD(OO, DO) {
      return OO >>>= 0, oD().subarray(OO / 1, OO / 1 + DO)
    }
    let qD = null;

    function hD() {
      return null !== qD && qD.buffer === EM.memory.buffer || (qD = new DataView(EM.memory.buffer)), qD
    }
    let rD = null;

    function cD() {
      return null !== rD && 0 !== rD.byteLength || (rD = new Float64Array(EM.memory.buffer)), rD
    }

    function JD(OO, DO) {
      return function(OO, DO) {
        QM += DO, QM >= aM && (kM = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), kM.decode(), QM = DO);
        return kM.decode(oD().subarray(OO, OO + DO))
      }(OO >>> 0, DO)
    }
    let BD = null;
    let mD = null;

    function FD() {
      return null !== mD && 0 !== mD.byteLength || (mD = new Uint32Array(EM.memory.buffer)), mD
    }
    let tD = null;

    function oD() {
      return null !== tD && 0 !== tD.byteLength || (tD = new Uint8Array(EM.memory.buffer)), tD
    }

    function vD(OO) {
      return bD[OO]
    }

    function VD(OO, DO) {
      try {
        return OO.apply(this, DO)
      } catch (MO) {
        EM.LXS1(eD(MO))
      }
    }
    let bD = new Array(1024).fill(void 0);
    bD.push(void 0, null, !0, !1);
    let GD = bD.length;

    function nD(OO) {
      return void 0 === OO || null === OO
    }

    function OM(OO, DO, MO) {
      const TO = {
          a: OO,
          b: DO,
          cnt: 1
        },
        SO = KD,
        HO = function() {
          if (SO !== KD) return;
          TO.cnt++;
          const OO = TO.a;
          TO.a = 0;
          try {
            for (var DO = arguments.length, IO = new Array(DO), uO = 0; uO < DO; uO++) IO[uO] = arguments[uO];
            return MO(OO, TO.b, ...IO)
          } finally {
            TO.a = OO, HO._wbg_cb_unref()
          }
        };
      return HO._wbg_cb_unref = () => {
        SO === KD && 0 === --TO.cnt && (EM.c6sW(TO.a, TO.b), TO.a = 0, iD.unregister(TO))
      }, iD.register(HO, TO, TO), HO
    }

    function DM(OO, DO) {
      const MO = DO(2 * OO.length, 2) >>> 0;
      return (null !== BD && 0 !== BD.byteLength || (BD = new Uint16Array(EM.memory.buffer)), BD).set(OO, MO / 2), PM = OO.length, MO
    }

    function MM(OO, DO) {
      const MO = DO(4 * OO.length, 4) >>> 0;
      return FD().set(OO, MO / 4), PM = OO.length, MO
    }

    function TM(OO, DO) {
      const MO = DO(1 * OO.length, 1) >>> 0;
      return oD().set(OO, MO / 1), PM = OO.length, MO
    }

    function SM(OO, DO) {
      const MO = DO(8 * OO.length, 8) >>> 0;
      return cD().set(OO, MO / 8), PM = OO.length, MO
    }

    function HM(OO, DO) {
      const MO = DO(4 * OO.length, 4) >>> 0,
        TO = hD();
      for (let SO = 0; SO < OO.length; SO++) TO.setUint32(MO + 4 * SO, eD(OO[SO]), !0);
      return PM = OO.length, MO
    }

    function IM(OO, DO, MO) {
      if (void 0 === MO) {
        const MO = LM.encode(OO),
          TO = DO(MO.length, 1) >>> 0;
        return oD().subarray(TO, TO + MO.length).set(MO), PM = MO.length, TO
      }
      let TO = OO.length,
        SO = DO(TO, 1) >>> 0;
      const HO = oD();
      let IO = 0;
      for (; IO < TO; IO++) {
        const DO = OO.charCodeAt(IO);
        if (DO > 127) break;
        HO[SO + IO] = DO
      }
      if (IO !== TO) {
        0 !== IO && (OO = OO.slice(IO)), SO = MO(SO, TO, TO = IO + 3 * OO.length, 1) >>> 0;
        const DO = oD().subarray(SO + IO, SO + TO);
        IO += LM.encodeInto(OO, DO).written, SO = MO(SO, TO, IO, 1) >>> 0
      }
      return PM = IO, SO
    }

    function uM(OO) {
      const DO = vD(OO);
      return function(OO) {
        OO < 1028 || (bD[OO] = GD, GD = OO)
      }(OO), DO
    }
    let kM = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    kM.decode();
    const aM = 2146435072;
    let QM = 0;
    const LM = new TextEncoder;
    "encodeInto" in LM || (LM.encodeInto = function(OO, DO) {
      const MO = LM.encode(OO);
      return DO.set(MO), {
        read: OO.length,
        written: MO.length
      }
    });
    let gM, zM, EM, PM = 0;

    function xM(OO, DO) {
      return zM = OO, EM = OO.exports, gM = DO, qD = null, rD = null, BD = null, mD = null, tD = null, EM.PhBU(), EM
    }

    function XM(OO, DO) {
      if (void 0 !== EM) return EM;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO,
        memory: DO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const MO = qO(DO);
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return xM(new WebAssembly.Instance(OO, MO), OO)
    }
    async function pM(OO, DO) {
      if (void 0 !== EM) return EM;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module_or_path: OO,
        memory: DO
      } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const MO = qO(DO);
      ("string" === typeof OO || "function" === typeof Request && OO instanceof Request || "function" === typeof URL && OO instanceof URL) && (OO = fetch(OO));
      const {
        instance: TO,
        module: SO
      } = await async function(OO, DO) {
        if ("function" === typeof Response && OO instanceof Response) {
          if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(OO, DO)
          } catch (MO) {
            if (! function(OO) {
                switch (OO) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(OO.type) || "application/wasm" === OO.headers.get("Content-Type")) throw MO;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", MO)
          }
          const TO = await OO.arrayBuffer();
          return await WebAssembly.instantiate(TO, DO)
        } {
          const MO = await WebAssembly.instantiate(OO, DO);
          return MO instanceof WebAssembly.Instance ? {
            instance: MO,
            module: OO
          } : MO
        }
      }(await OO, MO);
      return xM(TO, SO)
    }

    function wM() {
      EM = void 0, zM = void 0, qD = null, rD = null, BD = null, mD = null, tD = null, bD = new Array(1024).fill(void 0), bD.push(void 0, null, !0, !1), GD = bD.length, KD++, AD = UD((OO => EM.wKXH(OO, 1))), RD = UD((OO => EM.NVAq(OO, 1))), jD = UD((OO => EM.Fja4(OO, 1))), iD = UD((OO => EM.c6sW(OO.a, OO.b)))
    }
    const CM = {
      name: "bloxd_wasm_webgpu",
      url: () => new MO.U(MO(46404)),
      init: pM,
      bindings: TO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);