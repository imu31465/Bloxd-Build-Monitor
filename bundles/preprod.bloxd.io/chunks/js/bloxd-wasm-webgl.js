export const id = 6;
export const ids = [6];
export const modules = {
  46412: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bloxd_wasm_webgl_bg.2ec77c52c78e47afd07c.wasm"
  },
  46406: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      bloxdWasmWebgl: () => VD
    });
    var TO = {};
    MO.r(TO), MO.d(TO, {
      eg: () => SO,
      fn: () => HO,
      Renderer: () => IO,
      pg: () => vD,
      ID: () => uO,
      default: () => oD,
      LJ: () => kO,
      xDO: () => aO,
      initSync: () => tD,
      FD: () => QO,
      Py: () => LO,
      XDO: () => gO,
      Bp: () => zO,
      mJ: () => EO,
      ug: () => PO,
      kg: () => xO,
      ag: () => XO,
      Qg: () => pO,
      Lg: () => wO,
      gg: () => CO,
      zg: () => ZO,
      K3: () => KO,
      cg: () => UO,
      Eg: () => sO,
      J3: () => AO,
      B3: () => RO,
      pDO: () => jO,
      i9: () => eO,
      G9: () => yO,
      Z2: () => iO,
      I5: () => YO,
      Y5: () => WO,
      xJ: () => fO,
      B5: () => NO,
      R7: () => lO,
      N7: () => dO,
      dJ: () => qO,
      Pg: () => hO,
      xg: () => rO,
      E1: () => cO
    });
    class SO {
      __destroy_into_raw() {
        this.__wbg_generation !== oO && VO("eg");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bO.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== oO) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        BD.tusW(OO, 0)
      }
      static iJ() {
        return BD.rWVM() >>> 0
      }
      Y1() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.AGVG(this.__wbg_ptr)
      }
      K8() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.fUfD(this.__wbg_ptr) >>> 0
      }
      W8(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.rraw(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      qE(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.OTH8(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      H0() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.SFTD(this.__wbg_ptr) >>> 0
      }
      H6(OO, DO, MO, TO, SO, HO, IO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.eH1l(this.__wbg_ptr, OO, DO, MO, TO, SO, HO, IO)
      }
      I6(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.kkmn(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      u6() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.jArm(this.__wbg_ptr) >>> 0
      }
      w6() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.c9vO(this.__wbg_ptr) >>> 0
      }
      T_() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.FgbK(this.__wbg_ptr) >>> 0
      }
      craft(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.NtT5(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      S_(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.tCuv(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      k_() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.F3eQ(this.__wbg_ptr) >>> 0
      }
      L_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.xoz6(this.__wbg_ptr, OO) >>> 0
      }
      E_(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.q3B4(this.__wbg_ptr, OO, DO, MO, TO, SO, HO) >>> 0
      }
      P_() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.GGn6(this.__wbg_ptr) >>> 0
      }
      p_() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.Od8s(this.__wbg_ptr) >>> 0
      }
      A_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.YHiL(this.__wbg_ptr, OO) >>> 0
      }
      R_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.NWjA(this.__wbg_ptr, OO) >>> 0
      }
      j_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.DH2j(this.__wbg_ptr, OO) >>> 0
      }
      e_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.Lsi8(this.__wbg_ptr, OO) >>> 0
      }
      y_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.XhTC(this.__wbg_ptr, OO) >>> 0
      }
      Y_() {
        this.__wbg_generation !== oO && VO("eg");
        const OO = BD.MvS8(this.__wbg_ptr);
        var DO = uD(OO[0], OO[1]).slice();
        return BD.Pb3m(OO[0], 4 * OO[1], 4), DO
      }
      frame(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.OEir(this.__wbg_ptr, OO, DO, MO, TO, SO, HO) >>> 0
      }
      l_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return 0 !== BD.zCV4(this.__wbg_ptr, OO)
      }
      hg() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.FmKU(this.__wbg_ptr) >>> 0
      }
      h_(OO, DO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.Ltdb(this.__wbg_ptr, OO, DO) >>> 0
      }
      r_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.HgXL(this.__wbg_ptr, OO) >>> 0
      }
      CP() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.eRg0(this.__wbg_ptr) >>> 0
      }
      J_() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.cDnS(this.__wbg_ptr) >>> 0
      }
      Ag() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.B2PB(this.__wbg_ptr) >>> 0
      }
      B_(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.mHvz(this.__wbg_ptr, OO, DO, MO, TO, SO) >>> 0
      }
      m_(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.QF4V(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      o_(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.TbAC(this.__wbg_ptr, OO, DO, MO, TO) >>> 0
      }
      v_(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.X4wx(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      b_(OO, DO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.vcOy(this.__wbg_ptr, OO, DO) >>> 0
      }
      n_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.bfif(this.__wbg_ptr, OO) >>> 0
      }
      Wy() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.sfKz(this.__wbg_ptr) >>> 0
      }
      O4() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.QjXF(this.__wbg_ptr) >>> 0
      }
      Yg() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.pF7d(this.__wbg_ptr) >>> 0
      }
      K4(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.L6lM(this.__wbg_ptr, OO) >>> 0
      }
      q4() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.flYY(this.__wbg_ptr) >>> 0
      }
      DOO() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.W4s6(this.__wbg_ptr) >>> 0
      }
      constructor(OO, DO) {
        const MO = BD.tTng(OO, DO);
        return this.__wbg_ptr = MO, this.__wbg_generation = oO, bO.register(this, this.__wbg_ptr, this), this
      }
      MOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.iALF(this.__wbg_ptr, OO) >>> 0
      }
      Gg() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.nGPL(this.__wbg_ptr) >>> 0
      }
      SOO(OO, DO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.tPjX(this.__wbg_ptr, OO, DO) >>> 0
      }
      uOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.zctB(this.__wbg_ptr, OO) >>> 0
      }
      kOO(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.Rkyx(this.__wbg_ptr, OO, DO, MO, TO) >>> 0
      }
      HOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.bv2U(this.__wbg_ptr, OO) >>> 0
      }
      aOO() {
        this.__wbg_generation !== oO && VO("eg"), BD.XpgJ(this.__wbg_ptr)
      }
      QOO() {
        this.__wbg_generation !== oO && VO("eg"), BD.DezI(this.__wbg_ptr)
      }
      ig(OO, DO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.pAM9(this.__wbg_ptr, OO, DO) >>> 0
      }
      LOO(OO) {
        this.__wbg_generation !== oO && VO("eg"), BD.T3jI(this.__wbg_ptr, OO)
      }
      zOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.MO36(this.__wbg_ptr, OO)
      }
      POO() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.uAOS(this.__wbg_ptr) >>> 0
      }
      Ng() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.cFi3(this.__wbg_ptr) >>> 0
      }
      XOO() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.EPWg(this.__wbg_ptr) >>> 0
      }
      M_(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.cciU(this.__wbg_ptr, OO) >>> 0
      }
      pOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.LUcm(this.__wbg_ptr, OO) >>> 0
      }
      wOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.scnk(this.__wbg_ptr, OO) >>> 0
      }
      ZOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.gip4(this.__wbg_ptr, OO) >>> 0
      }
      salvage(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.NPMl(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      KOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.ezTb(this.__wbg_ptr, OO) >>> 0
      }
      UOO() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.dKU6(this.__wbg_ptr) >>> 0
      }
      sOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.Ooyu(this.__wbg_ptr, OO) >>> 0
      }
      AOO(OO) {
        this.__wbg_generation !== oO && VO("eg"), BD.RfQ3(this.__wbg_ptr, OO)
      }
      ROO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return 0 !== BD.SgIT(this.__wbg_ptr, OD(OO))
      }
      HP(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.pDsS(this.__wbg_ptr, OO, DO, MO, TO) >>> 0
      }
      gJ(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        const TO = ND(OO, BD.P0GA, BD.gMD1),
          SO = mD,
          HO = iD(DO, BD.P0GA),
          IO = mD,
          uO = WD(MO, BD.P0GA),
          kO = mD;
        return 0 !== BD.ZEKJ(this.__wbg_ptr, TO, SO, HO, IO, uO, kO)
      }
      jOO(OO) {
        this.__wbg_generation !== oO && VO("eg"), BD.olit(this.__wbg_ptr, OO)
      }
      eOO(OO, DO) {
        this.__wbg_generation !== oO && VO("eg");
        return 0 !== BD.DxyQ(this.__wbg_ptr, OO, DO)
      }
      yOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.KuT0(this.__wbg_ptr, OO) >>> 0
      }
      Wg(OO, DO) {
        this.__wbg_generation !== oO && VO("eg"), BD.Iq3W(this.__wbg_ptr, OO, DO)
      }
      N_(OO) {
        this.__wbg_generation !== oO && VO("eg"), BD.Vgiz(this.__wbg_ptr, OD(OO))
      }
      iOO(OO) {
        this.__wbg_generation !== oO && VO("eg"), BD.vR6w(this.__wbg_ptr, OO)
      }
      YOO(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.sOvs(this.__wbg_ptr, OO, DO, MO) >>> 0
      }
      WOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.zKAE(this.__wbg_ptr, OO) >>> 0
      }
      fOO(OO) {
        this.__wbg_generation !== oO && VO("eg"), BD.DC0M(this.__wbg_ptr, OO)
      }
      RJ(OO) {
        this.__wbg_generation !== oO && VO("eg"), BD.Qas8(this.__wbg_ptr, OO)
      }
      NOO(OO) {
        this.__wbg_generation !== oO && VO("eg"), DD(OO, IO), OO.__wbg_generation !== oO && VO("Renderer");
        var DO = OO.__destroy_into_raw();
        BD.vzpc(this.__wbg_ptr, DO)
      }
      lOO(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== oO && VO("eg");
        var IO = jD(OO) ? 0 : yD(OO, BD.P0GA),
          uO = mD;
        const kO = YD(DO, BD.P0GA),
          aO = mD,
          QO = fD(MO, BD.P0GA),
          LO = mD,
          gO = iD(TO, BD.P0GA),
          zO = mD;
        return 0 !== BD.RHAX(this.__wbg_ptr, IO, uO, kO, aO, QO, LO, gO, zO, SO, HO)
      }
      iR(OO, DO) {
        this.__wbg_generation !== oO && VO("eg");
        return 0 !== BD.TkzJ(this.__wbg_ptr, OO, DO)
      }
      dOO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== oO && VO("eg");
        var HO = jD(SO) ? 0 : YD(SO, BD.P0GA),
          IO = mD;
        BD.iLsp(this.__wbg_ptr, OO, DO, MO, TO, HO, IO)
      }
      qOO(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("eg");
        const SO = fD(OO, BD.P0GA),
          HO = mD,
          IO = iD(DO, BD.P0GA),
          uO = mD,
          kO = fD(MO, BD.P0GA),
          aO = mD;
        return 0 !== BD.D3q8(this.__wbg_ptr, SO, HO, IO, uO, kO, aO, jD(TO) ? 0 : OD(TO))
      }
      hOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        const DO = ND(OO, BD.P0GA, BD.gMD1),
          MO = mD;
        return 0 !== BD.LJOo(this.__wbg_ptr, DO, MO)
      }
      rOO() {
        this.__wbg_generation !== oO && VO("eg");
        const OO = BD.AwEX(this.__wbg_ptr);
        return OO === Number.MAX_SAFE_INTEGER ? void 0 : OO
      }
      cOO(OO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.Qyo0(this.__wbg_ptr, OO) >>> 0
      }
      qJ() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.kzJ9(this.__wbg_ptr) >>> 0
      }
      BOO() {
        this.__wbg_generation !== oO && VO("eg");
        const OO = BD.iWeC(this.__wbg_ptr);
        var DO = uD(OO[0], OO[1]).slice();
        return BD.Pb3m(OO[0], 4 * OO[1], 4), DO
      }
      mOO() {
        this.__wbg_generation !== oO && VO("eg");
        const OO = BD.aH8k(this.__wbg_ptr);
        return 16777215 === OO ? void 0 : 0 !== OO
      }
      fg(OO) {
        this.__wbg_generation !== oO && VO("eg");
        const DO = BD.eEBG(this.__wbg_ptr, OO);
        var MO = SD(DO[0], DO[1]).slice();
        return BD.Pb3m(DO[0], 8 * DO[1], 8), MO
      }
      FOO() {
        this.__wbg_generation !== oO && VO("eg");
        const OO = BD.unSM(this.__wbg_ptr);
        var DO = ID(OO[0], OO[1]);
        return BD.Pb3m(OO[0], 4 * OO[1], 4), DO
      }
      tOO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== oO && VO("eg");
        return BD.GvCY(this.__wbg_ptr, OO, DO, MO, TO, SO) >>> 0
      }
      oOO() {
        this.__wbg_generation !== oO && VO("eg");
        const OO = BD.cWBs(this.__wbg_ptr);
        var DO = ID(OO[0], OO[1]);
        return BD.Pb3m(OO[0], 4 * OO[1], 4), DO
      }
      i_(OO, DO) {
        this.__wbg_generation !== oO && VO("eg");
        const MO = iD(OO, BD.P0GA),
          TO = mD;
        BD.ozfo(this.__wbg_ptr, MO, TO, DO)
      }
      vOO() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.HhgY(this.__wbg_ptr) >>> 0
      }
      VOO() {
        this.__wbg_generation !== oO && VO("eg");
        return BD.OfDk(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (SO.prototype[Symbol.dispose] = SO.prototype.free);
    class HO {
      __destroy_into_raw() {
        this.__wbg_generation !== oO && VO("fn");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, GO.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== oO) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        BD.r5KZ(OO, 0)
      }
      attach(OO) {
        this.__wbg_generation !== oO && VO("fn"), DD(OO, SO), OO.__wbg_generation !== oO && VO("eg");
        return 0 !== BD.hS8M(this.__wbg_ptr, OO.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== oO && VO("fn");
        return 0 !== BD.ysaD(this.__wbg_ptr)
      }
      close(OO) {
        this.__wbg_generation !== oO && VO("fn");
        const DO = BD.Y4NE(this.__wbg_ptr, OO);
        var MO = kD(DO[0], DO[1]).slice();
        return BD.Pb3m(DO[0], 1 * DO[1], 1), MO
      }
      bOO() {
        this.__wbg_generation !== oO && VO("fn");
        return BD.wYy3(this.__wbg_ptr)
      }
      detach() {
        this.__wbg_generation !== oO && VO("fn"), BD.vXAB(this.__wbg_ptr)
      }
      GOO() {
        this.__wbg_generation !== oO && VO("fn");
        return BD.jO1J(this.__wbg_ptr) >>> 0
      }
      nOO() {
        this.__wbg_generation !== oO && VO("fn");
        return BD.B0ep(this.__wbg_ptr) >>> 0
      }
      frame(OO) {
        this.__wbg_generation !== oO && VO("fn");
        return BD.OLCI(this.__wbg_ptr, OO) >>> 0
      }
      DDO(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("fn");
        const SO = YD(TO, BD.P0GA),
          HO = mD;
        return BD.xolL(this.__wbg_ptr, OO, DO, MO, SO, HO)
      }
      MDO() {
        this.__wbg_generation !== oO && VO("fn");
        return 0 !== BD.Kd1s(this.__wbg_ptr)
      }
      TDO(OO, DO) {
        this.__wbg_generation !== oO && VO("fn");
        const MO = YD(DO, BD.P0GA),
          TO = mD;
        BD.HmwI(this.__wbg_ptr, OO, MO, TO)
      }
      constructor() {
        const OO = BD.B8Uk();
        return this.__wbg_ptr = OO, this.__wbg_generation = oO, GO.register(this, this.__wbg_ptr, this), this
      }
      open(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("fn");
        return 0 !== BD.Jl1t(this.__wbg_ptr, OO, DO, MO, TO)
      }
      orbit(OO) {
        this.__wbg_generation !== oO && VO("fn");
        const DO = BD.RzFv(this.__wbg_ptr, OO);
        var MO = SD(DO[0], DO[1]).slice();
        return BD.Pb3m(DO[0], 8 * DO[1], 8), MO
      }
      ODO() {
        this.__wbg_generation !== oO && VO("fn");
        const OO = BD.aP1W(this.__wbg_ptr);
        var DO = uD(OO[0], OO[1]).slice();
        return BD.Pb3m(OO[0], 4 * OO[1], 4), DO
      }
      replay(OO) {
        this.__wbg_generation !== oO && VO("fn");
        return BD.Z9Rg(this.__wbg_ptr, OO) >>> 0
      }
      resize(OO, DO, MO) {
        this.__wbg_generation !== oO && VO("fn"), BD.Jf73(this.__wbg_ptr, OO, DO, MO)
      }
      SDO(OO) {
        this.__wbg_generation !== oO && VO("fn");
        const DO = YD(OO, BD.P0GA),
          MO = mD;
        return 0 !== BD.Ih3s(this.__wbg_ptr, DO, MO)
      }
      HDO(OO, DO, MO, TO, SO, HO) {
        this.__wbg_generation !== oO && VO("fn");
        const IO = WD(MO, BD.P0GA),
          uO = mD,
          kO = ND(TO, BD.P0GA, BD.gMD1),
          aO = mD,
          QO = ND(SO, BD.P0GA, BD.gMD1),
          LO = mD,
          gO = WD(HO, BD.P0GA),
          zO = mD;
        BD.tjFq(this.__wbg_ptr, OO, DO, IO, uO, kO, aO, QO, LO, gO, zO)
      }
      uDO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== oO && VO("fn");
        const HO = ND(DO, BD.P0GA, BD.gMD1),
          IO = mD;
        return BD.HWXL(this.__wbg_ptr, OO, HO, IO, MO, TO, SO) >>> 0
      }
      kDO(OO) {
        this.__wbg_generation !== oO && VO("fn"), BD.aziY(this.__wbg_ptr, OO)
      }
      aDO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== oO && VO("fn");
        const HO = ND(MO, BD.P0GA, BD.gMD1),
          IO = mD;
        return BD.ieoS(this.__wbg_ptr, OO, DO, HO, IO, TO, SO) >>> 0
      }
      QDO(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("fn");
        const SO = ND(DO, BD.P0GA, BD.gMD1),
          HO = mD,
          IO = ND(MO, BD.P0GA, BD.gMD1),
          uO = mD,
          kO = ND(TO, BD.P0GA, BD.gMD1),
          aO = mD;
        BD.bORa(this.__wbg_ptr, OO, SO, HO, IO, uO, kO, aO)
      }
      LDO(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("fn"), BD.vz7N(this.__wbg_ptr, OO, DO, MO, TO)
      }
      gDO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== oO && VO("fn");
        const HO = ND(MO, BD.P0GA, BD.gMD1),
          IO = mD,
          uO = ND(TO, BD.P0GA, BD.gMD1),
          kO = mD;
        return BD.xJdZ(this.__wbg_ptr, OO, DO, HO, IO, uO, kO, SO) >>> 0
      }
      IDO(OO, DO, MO, TO) {
        this.__wbg_generation !== oO && VO("fn");
        const SO = ND(DO, BD.P0GA, BD.gMD1),
          HO = mD,
          IO = iD(MO, BD.P0GA),
          uO = mD;
        return BD.cCHZ(this.__wbg_ptr, OO, SO, HO, IO, uO, TO) >>> 0
      }
      NOO(OO) {
        this.__wbg_generation !== oO && VO("fn"), DD(OO, IO), OO.__wbg_generation !== oO && VO("Renderer");
        var DO = OO.__destroy_into_raw();
        return 0 !== BD.lilh(this.__wbg_ptr, DO)
      }
      lOO(OO, DO, MO, TO, SO) {
        this.__wbg_generation !== oO && VO("fn");
        var HO = jD(OO) ? 0 : yD(OO, BD.P0GA),
          IO = mD;
        const uO = YD(DO, BD.P0GA),
          kO = mD,
          aO = fD(MO, BD.P0GA),
          QO = mD,
          LO = iD(TO, BD.P0GA),
          gO = mD;
        return 0 !== BD.m2tx(this.__wbg_ptr, HO, IO, uO, kO, aO, QO, LO, gO, SO)
      }
      iR(OO, DO) {
        this.__wbg_generation !== oO && VO("fn");
        return 0 !== BD.RDlj(this.__wbg_ptr, OO, DO)
      }
      zDO() {
        this.__wbg_generation !== oO && VO("fn");
        const OO = BD.wUhM(this.__wbg_ptr);
        var DO = uD(OO[0], OO[1]).slice();
        return BD.Pb3m(OO[0], 4 * OO[1], 4), DO
      }
      EDO(OO) {
        this.__wbg_generation !== oO && VO("fn");
        const DO = BD.M9Wd(this.__wbg_ptr, OO);
        var MO = kD(DO[0], DO[1]).slice();
        return BD.Pb3m(DO[0], 1 * DO[1], 1), MO
      }
      PDO(OO) {
        this.__wbg_generation !== oO && VO("fn");
        const DO = BD.v4zn(this.__wbg_ptr, OO);
        var MO = uD(DO[0], DO[1]).slice();
        return BD.Pb3m(DO[0], 4 * DO[1], 4), MO
      }
    }
    Symbol.dispose && (HO.prototype[Symbol.dispose] = HO.prototype.free);
    class IO {
      static __wrap(OO) {
        const DO = Object.create(IO.prototype);
        return DO.__wbg_ptr = OO, DO.__wbg_generation = oO, nO.register(DO, DO.__wbg_ptr, DO), DO
      }
      __destroy_into_raw() {
        this.__wbg_generation !== oO && VO("Renderer");
        const OO = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nO.unregister(this), OO
      }
      free() {
        if (this.__wbg_generation !== oO) return void(this.__wbg_ptr = 0);
        const OO = this.__destroy_into_raw();
        BD.M81K(OO, 0)
      }
    }

    function uO(OO, DO) {
      const MO = ND(OO, BD.P0GA, BD.gMD1),
        TO = mD,
        SO = BD.euEl(MO, TO, DO);
      if (SO[1]) throw lD(SO[0])
    }

    function kO() {
      return 0 !== BD.Upsj()
    }

    function aO(OO) {
      return 0 !== BD.Hr2j(OO)
    }

    function QO() {
      BD.ZiOT()
    }

    function LO(OO) {
      return BD.mIjb(OO)
    }

    function gO(OO, DO) {
      const MO = ND(DO, BD.P0GA, BD.gMD1),
        TO = mD,
        SO = BD.llzz(OO, MO, TO);
      if (SO[2]) throw lD(SO[1]);
      return SO[0]
    }

    function zO() {
      const OO = BD.qez0();
      var DO = uD(OO[0], OO[1]).slice();
      return BD.Pb3m(OO[0], 4 * OO[1], 4), DO
    }

    function EO() {
      return BD.gpkR()
    }

    function PO() {
      return BD.gWfz() >>> 0
    }

    function xO(OO) {
      return 0 !== BD.IgYP(OO)
    }

    function XO(OO) {
      return 0 !== BD.NgWb(OO)
    }

    function pO(OO) {
      BD.REeV(OO)
    }

    function wO() {
      return BD.bgM9() >>> 0
    }

    function CO() {
      return BD.UgEk() >>> 0
    }

    function ZO() {
      return 0 !== BD.vgbY()
    }

    function KO(OO) {
      BD.IzOU(jD(OO) ? 0 : OD(OO))
    }

    function UO(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO, zO, EO, PO, xO, XO) {
      return lD(BD.VRan(OD(OO), DO, OD(MO), TO, SO, HO, IO, jD(uO) ? 16777215 : uO ? 1 : 0, kO, jD(aO) ? Number.MAX_SAFE_INTEGER : aO >>> 0, QO, LO, jD(gO) ? Number.MAX_SAFE_INTEGER : gO >>> 0, jD(zO) ? Number.MAX_SAFE_INTEGER : zO >>> 0, jD(EO) ? 16777215 : EO ? 1 : 0, jD(PO) ? 16777215 : PO ? 1 : 0, jD(xO) ? 16777215 : xO ? 1 : 0, jD(XO) ? 16777215 : XO ? 1 : 0))
    }

    function sO() {
      return BD.iiuT() >>> 0
    }

    function AO(OO, DO) {
      BD.pNiV(OO, OD(DO))
    }

    function RO(OO, DO) {
      BD.WX5r(OO, OD(DO))
    }

    function jO(OO, DO, MO, TO) {
      BD.VCz3(OO, DO, MO, OD(TO))
    }

    function eO(OO, DO) {
      BD.pdzc(OO, OD(DO))
    }

    function yO(OO) {
      BD.TrDa(OO)
    }

    function iO(OO) {
      BD.kzpq(OO)
    }

    function YO(OO) {
      const DO = YD(OO, BD.P0GA),
        MO = mD;
      return 0 !== BD.qdHN(DO, MO)
    }

    function WO(OO) {
      BD.l8Ic(OO)
    }

    function fO(OO) {
      var DO = jD(OO) ? 0 : YD(OO, BD.P0GA),
        MO = mD;
      const TO = BD.jYXb(DO, MO);
      let SO;
      return 0 !== TO[0] && (SO = ID(TO[0], TO[1]), BD.Pb3m(TO[0], 4 * TO[1], 4)), SO
    }

    function NO(OO) {
      BD.jGLc(OO)
    }

    function lO() {
      const OO = BD.lw05();
      let DO;
      return 0 !== OO[0] && (DO = xD(OO[0], OO[1]), BD.Pb3m(OO[0], 1 * OO[1], 1)), DO
    }

    function dO() {
      const OO = BD.T9OP();
      let DO;
      return 0 !== OO[0] && (DO = xD(OO[0], OO[1]), BD.Pb3m(OO[0], 1 * OO[1], 1)), DO
    }

    function qO(OO, DO) {
      const MO = BD.NzXT(OO, DO);
      let TO;
      return 0 !== MO[0] && (TO = xD(MO[0], MO[1]), BD.Pb3m(MO[0], 1 * MO[1], 1)), TO
    }

    function hO() {
      let OO, DO;
      try {
        const MO = BD.Nid2();
        return OO = MO[0], DO = MO[1], xD(MO[0], MO[1])
      } finally {
        BD.Pb3m(OO, DO, 1)
      }
    }

    function rO(OO) {
      BD.GtLn(OD(OO))
    }

    function cO() {
      return 0 !== BD.Z4Wu()
    }

    function JO(OO) {
      const DO = {
        __proto__: null,
        JATx: function(OO, DO) {
          return OD(Error(xD(OO, DO)))
        },
        BeIV: function(OO) {
          const DO = UD(OO),
            MO = "boolean" === typeof DO ? DO : void 0;
          return jD(MO) ? 16777215 : MO ? 1 : 0
        },
        gEjz: function(OO, DO) {
          const MO = ND(TD(UD(DO)), BD.P0GA, BD.gMD1),
            TO = mD;
          QD().setInt32(OO + 4, TO, !0), QD().setInt32(OO + 0, MO, !0)
        },
        q0q8: function(OO) {
          return "function" === typeof UD(OO)
        },
        W13d: function(OO) {
          const DO = UD(OO);
          return "object" === typeof DO && null !== DO
        },
        YZvk: function(OO) {
          return void 0 === UD(OO)
        },
        Dtuc: function(OO, DO) {
          const MO = UD(DO),
            TO = "number" === typeof MO ? MO : void 0;
          QD().setFloat64(OO + 8, jD(TO) ? 0 : TO, !0), QD().setInt32(OO + 0, !jD(TO), !0)
        },
        o7K3: function(OO) {
          throw lD(OO)
        },
        ROxk: function(OO, DO) {
          const MO = UD(DO),
            TO = "string" === typeof MO ? MO : void 0;
          var SO = jD(TO) ? 0 : ND(TO, BD.P0GA, BD.gMD1),
            HO = mD;
          QD().setInt32(OO + 4, HO, !0), QD().setInt32(OO + 0, SO, !0)
        },
        MyNh: function(OO, DO) {
          throw new Error(xD(OO, DO))
        },
        U3Jq: function(OO) {
          UD(OO)._wbg_cb_unref()
        },
        Fo0x: function(OO, DO) {
          UD(OO).activeTexture(DO >>> 0)
        },
        VJGG: function(OO, DO) {
          UD(OO).activeTexture(DO >>> 0)
        },
        ytSr: function() {
          return sD((function(OO, DO, MO, TO) {
            UD(OO).addEventListener(xD(DO, MO), UD(TO))
          }), arguments)
        },
        KKY4: function(OO, DO, MO) {
          UD(OO).attachShader(UD(DO), UD(MO))
        },
        f7Cy: function(OO, DO, MO) {
          UD(OO).attachShader(UD(DO), UD(MO))
        },
        cFsG: function(OO, DO, MO) {
          UD(OO).beginQuery(DO >>> 0, UD(MO))
        },
        QX3L: function(OO, DO) {
          UD(OO).beginTransformFeedback(DO >>> 0)
        },
        SLL9: function(OO, DO, MO, TO) {
          UD(OO).bindBufferBase(DO >>> 0, MO >>> 0, UD(TO))
        },
        xpL5: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).bindBufferRange(DO >>> 0, MO >>> 0, UD(TO), SO, HO)
        },
        gGYL: function(OO, DO, MO) {
          UD(OO).bindBuffer(DO >>> 0, UD(MO))
        },
        E1VV: function(OO, DO, MO) {
          UD(OO).bindBuffer(DO >>> 0, UD(MO))
        },
        bL21: function(OO, DO, MO) {
          UD(OO).bindFramebuffer(DO >>> 0, UD(MO))
        },
        A3YL: function(OO, DO, MO) {
          UD(OO).bindFramebuffer(DO >>> 0, UD(MO))
        },
        GV2t: function(OO, DO, MO) {
          UD(OO).bindRenderbuffer(DO >>> 0, UD(MO))
        },
        XQZD: function(OO, DO, MO) {
          UD(OO).bindRenderbuffer(DO >>> 0, UD(MO))
        },
        yM0Y: function(OO, DO, MO) {
          UD(OO).bindSampler(DO >>> 0, UD(MO))
        },
        FF3i: function(OO, DO, MO) {
          UD(OO).bindTexture(DO >>> 0, UD(MO))
        },
        F9Bk: function(OO, DO, MO) {
          UD(OO).bindTexture(DO >>> 0, UD(MO))
        },
        NOpE: function(OO, DO, MO) {
          UD(OO).bindTransformFeedback(DO >>> 0, UD(MO))
        },
        qNj0: function(OO, DO) {
          UD(OO).bindVertexArrayOES(UD(DO))
        },
        mfs9: function(OO, DO) {
          UD(OO).bindVertexArray(UD(DO))
        },
        HXci: function(OO, DO, MO) {
          UD(OO).blendEquationSeparate(DO >>> 0, MO >>> 0)
        },
        mAMv: function(OO, DO, MO) {
          UD(OO).blendEquationSeparate(DO >>> 0, MO >>> 0)
        },
        cydI: function(OO, DO, MO, TO, SO) {
          UD(OO).blendFuncSeparate(DO >>> 0, MO >>> 0, TO >>> 0, SO >>> 0)
        },
        fe0Z: function(OO, DO, MO, TO, SO) {
          UD(OO).blendFuncSeparate(DO >>> 0, MO >>> 0, TO >>> 0, SO >>> 0)
        },
        VLeR: function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO) {
          UD(OO).blitFramebuffer(DO, MO, TO, SO, HO, IO, uO, kO, aO >>> 0, QO >>> 0)
        },
        oHhc: function(OO, DO, MO, TO) {
          UD(OO).bufferData(DO >>> 0, MO, TO >>> 0)
        },
        pABi: function(OO, DO, MO, TO) {
          UD(OO).bufferData(DO >>> 0, MO, TO >>> 0)
        },
        TkzV: function(OO, DO, MO, TO, SO) {
          UD(OO).bufferSubData(DO >>> 0, MO, kD(TO, SO))
        },
        NpzL: function() {
          return sD((function(OO, DO, MO, TO, SO, HO) {
            return OD(UD(OO).call(UD(DO), UD(MO), UD(TO), UD(SO), UD(HO)))
          }), arguments)
        },
        zC9J: function() {
          return sD((function(OO, DO, MO) {
            return OD(UD(OO).call(UD(DO), UD(MO)))
          }), arguments)
        },
        kf9T: function(OO) {
          UD(OO).call()
        },
        K2jQ: function() {
          return sD((function(OO, DO) {
            return OD(UD(OO).call(UD(DO)))
          }), arguments)
        },
        FVgv: function(OO, DO, MO, TO, SO) {
          UD(OO).clearColor(DO, MO, TO, SO)
        },
        RlPa: function(OO, DO, MO, TO, SO) {
          UD(OO).clearColor(DO, MO, TO, SO)
        },
        dhr6: function(OO, DO) {
          UD(OO).clearDepth(DO)
        },
        MEcU: function(OO, DO) {
          UD(OO).clearDepth(DO)
        },
        J3w2: function(OO, DO, MO, TO, SO) {
          UD(OO).clearRect(DO, MO, TO, SO)
        },
        tvXA: function(OO, DO) {
          UD(OO).clear(DO >>> 0)
        },
        OCWc: function(OO, DO) {
          UD(OO).clear(DO >>> 0)
        },
        CvBg: function(OO) {
          UD(OO).close()
        },
        Scza: function(OO, DO, MO, TO, SO) {
          UD(OO).colorMask(0 !== DO, 0 !== MO, 0 !== TO, 0 !== SO)
        },
        wDS0: function(OO, DO, MO, TO, SO) {
          UD(OO).colorMask(0 !== DO, 0 !== MO, 0 !== TO, 0 !== SO)
        },
        AxDR: function(OO, DO) {
          UD(OO).compileShader(UD(DO))
        },
        DOR5: function(OO, DO) {
          UD(OO).compileShader(UD(DO))
        },
        lsNw: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).copyBufferSubData(DO >>> 0, MO >>> 0, TO, SO, HO)
        },
        xBVQ: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
          UD(OO).copyTexSubImage2D(DO >>> 0, MO, TO, SO, HO, IO, uO, kO)
        },
        s3u3: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
          UD(OO).copyTexSubImage2D(DO >>> 0, MO, TO, SO, HO, IO, uO, kO)
        },
        vPwr: function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
          UD(OO).copyTexSubImage3D(DO >>> 0, MO, TO, SO, HO, IO, uO, kO, aO)
        },
        Olz1: function(OO) {
          const DO = UD(OO).createBuffer();
          return jD(DO) ? 0 : OD(DO)
        },
        p5Kj: function(OO) {
          const DO = UD(OO).createBuffer();
          return jD(DO) ? 0 : OD(DO)
        },
        b3p9: function() {
          return sD((function(OO, DO, MO) {
            return OD(UD(OO).createElement(xD(DO, MO)))
          }), arguments)
        },
        EOaJ: function(OO) {
          const DO = UD(OO).createFramebuffer();
          return jD(DO) ? 0 : OD(DO)
        },
        FXsf: function(OO) {
          const DO = UD(OO).createFramebuffer();
          return jD(DO) ? 0 : OD(DO)
        },
        RttM: function(OO) {
          const DO = UD(OO).createProgram();
          return jD(DO) ? 0 : OD(DO)
        },
        fb7a: function(OO) {
          const DO = UD(OO).createProgram();
          return jD(DO) ? 0 : OD(DO)
        },
        FIuW: function(OO) {
          const DO = UD(OO).createQuery();
          return jD(DO) ? 0 : OD(DO)
        },
        BYIv: function(OO) {
          const DO = UD(OO).createRenderbuffer();
          return jD(DO) ? 0 : OD(DO)
        },
        sKjs: function(OO) {
          const DO = UD(OO).createRenderbuffer();
          return jD(DO) ? 0 : OD(DO)
        },
        umwq: function(OO) {
          const DO = UD(OO).createSampler();
          return jD(DO) ? 0 : OD(DO)
        },
        lVfs: function(OO, DO) {
          const MO = UD(OO).createShader(DO >>> 0);
          return jD(MO) ? 0 : OD(MO)
        },
        AOKs: function(OO, DO) {
          const MO = UD(OO).createShader(DO >>> 0);
          return jD(MO) ? 0 : OD(MO)
        },
        jvUQ: function(OO) {
          const DO = UD(OO).createTexture();
          return jD(DO) ? 0 : OD(DO)
        },
        SE52: function(OO) {
          const DO = UD(OO).createTexture();
          return jD(DO) ? 0 : OD(DO)
        },
        nszy: function(OO) {
          const DO = UD(OO).createTransformFeedback();
          return jD(DO) ? 0 : OD(DO)
        },
        RmMW: function(OO) {
          const DO = UD(OO).createVertexArrayOES();
          return jD(DO) ? 0 : OD(DO)
        },
        IskV: function(OO) {
          const DO = UD(OO).createVertexArray();
          return jD(DO) ? 0 : OD(DO)
        },
        J4mq: function(OO, DO) {
          UD(OO).cullFace(DO >>> 0)
        },
        THFA: function(OO, DO) {
          UD(OO).cullFace(DO >>> 0)
        },
        tcP0: function(OO, DO) {
          UD(OO).deleteBuffer(UD(DO))
        },
        c9XW: function(OO, DO) {
          UD(OO).deleteBuffer(UD(DO))
        },
        eJrH: function(OO, DO) {
          UD(OO).deleteFramebuffer(UD(DO))
        },
        pXbx: function(OO, DO) {
          UD(OO).deleteFramebuffer(UD(DO))
        },
        NL5N: function(OO, DO) {
          UD(OO).deleteProgram(UD(DO))
        },
        wVm6: function(OO, DO) {
          UD(OO).deleteProgram(UD(DO))
        },
        Ct42: function(OO, DO) {
          UD(OO).deleteQuery(UD(DO))
        },
        mDJ6: function(OO, DO) {
          UD(OO).deleteRenderbuffer(UD(DO))
        },
        hGE6: function(OO, DO) {
          UD(OO).deleteRenderbuffer(UD(DO))
        },
        Wo9w: function(OO, DO) {
          UD(OO).deleteSampler(UD(DO))
        },
        B7Sb: function(OO, DO) {
          UD(OO).deleteShader(UD(DO))
        },
        VE6e: function(OO, DO) {
          UD(OO).deleteShader(UD(DO))
        },
        Uvph: function(OO, DO) {
          UD(OO).deleteSync(UD(DO))
        },
        w5Dq: function(OO, DO) {
          UD(OO).deleteTexture(UD(DO))
        },
        wDp3: function(OO, DO) {
          UD(OO).deleteTexture(UD(DO))
        },
        J4Ry: function(OO, DO) {
          UD(OO).deleteTransformFeedback(UD(DO))
        },
        qKH3: function(OO, DO) {
          UD(OO).deleteVertexArrayOES(UD(DO))
        },
        ELvh: function(OO, DO) {
          UD(OO).deleteVertexArray(UD(DO))
        },
        isTQ: function(OO, DO) {
          UD(OO).depthFunc(DO >>> 0)
        },
        Vjb9: function(OO, DO) {
          UD(OO).depthFunc(DO >>> 0)
        },
        uGbk: function(OO, DO) {
          UD(OO).depthMask(0 !== DO)
        },
        xHHg: function(OO, DO) {
          UD(OO).depthMask(0 !== DO)
        },
        AvnU: function(OO, DO, MO) {
          UD(OO).depthRange(DO, MO)
        },
        KYLs: function(OO, DO, MO) {
          UD(OO).depthRange(DO, MO)
        },
        SCz9: function(OO, DO, MO) {
          UD(OO).detachShader(UD(DO), UD(MO))
        },
        WwUH: function(OO, DO, MO) {
          UD(OO).detachShader(UD(DO), UD(MO))
        },
        pLQj: function(OO, DO) {
          UD(OO).disable(DO >>> 0)
        },
        J8RP: function(OO, DO) {
          UD(OO).disable(DO >>> 0)
        },
        Fmd9: function(OO) {
          const DO = UD(OO).document;
          return jD(DO) ? 0 : OD(DO)
        },
        NGzS: function(OO, DO, MO, TO, SO) {
          UD(OO).drawArraysInstancedANGLE(DO >>> 0, MO, TO, SO)
        },
        uDPC: function(OO, DO, MO, TO, SO) {
          UD(OO).drawArraysInstanced(DO >>> 0, MO, TO, SO)
        },
        Q0gU: function(OO, DO, MO, TO) {
          UD(OO).drawArrays(DO >>> 0, MO, TO)
        },
        gjBR: function(OO, DO, MO, TO) {
          UD(OO).drawArrays(DO >>> 0, MO, TO)
        },
        LRrZ: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).drawElementsInstancedANGLE(DO >>> 0, MO, TO >>> 0, SO, HO)
        },
        Xnx1: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).drawElementsInstanced(DO >>> 0, MO, TO >>> 0, SO, HO)
        },
        tbZl: function(OO, DO, MO, TO, SO) {
          UD(OO).drawElements(DO >>> 0, MO, TO >>> 0, SO)
        },
        AVJM: function(OO, DO, MO, TO, SO) {
          UD(OO).drawElements(DO >>> 0, MO, TO >>> 0, SO)
        },
        qmvH: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
            UD(OO).drawImage(UD(DO), MO, TO, SO, HO, IO, uO, kO, aO)
          }), arguments)
        },
        hD6Z: function(OO) {
          return UD(OO).drawingBufferHeight
        },
        BHwF: function(OO) {
          return UD(OO).drawingBufferWidth
        },
        F6rM: function(OO, DO) {
          UD(OO).enableVertexAttribArray(DO >>> 0)
        },
        gAOW: function(OO, DO) {
          UD(OO).enableVertexAttribArray(DO >>> 0)
        },
        b1iG: function(OO, DO) {
          UD(OO).enable(DO >>> 0)
        },
        jCht: function(OO, DO) {
          UD(OO).enable(DO >>> 0)
        },
        ArPe: function(OO, DO) {
          UD(OO).endQuery(DO >>> 0)
        },
        DIz4: function(OO) {
          UD(OO).endTransformFeedback()
        },
        W2vC: function(OO) {
          console.error(UD(OO))
        },
        Fopa: function(OO, DO) {
          console.error(xD(OO, DO))
        },
        Nwfm: function(OO, DO, MO) {
          const TO = UD(OO).fenceSync(DO >>> 0, MO >>> 0);
          return jD(TO) ? 0 : OD(TO)
        },
        nqXQ: function(OO) {
          UD(OO).flush()
        },
        YsET: function(OO) {
          UD(OO).flush()
        },
        KnF9: function(OO, DO, MO, TO, SO) {
          UD(OO).framebufferRenderbuffer(DO >>> 0, MO >>> 0, TO >>> 0, UD(SO))
        },
        aevV: function(OO, DO, MO, TO, SO) {
          UD(OO).framebufferRenderbuffer(DO >>> 0, MO >>> 0, TO >>> 0, UD(SO))
        },
        yw1n: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).framebufferTexture2D(DO >>> 0, MO >>> 0, TO >>> 0, UD(SO), HO)
        },
        NH2m: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).framebufferTexture2D(DO >>> 0, MO >>> 0, TO >>> 0, UD(SO), HO)
        },
        bAkK: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).framebufferTextureLayer(DO >>> 0, MO >>> 0, UD(TO), SO, HO)
        },
        NFYI: function(OO, DO) {
          UD(OO).frontFace(DO >>> 0)
        },
        LPZP: function(OO, DO) {
          UD(OO).frontFace(DO >>> 0)
        },
        Bxh4: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
            return UD(OO).gameCall(DO >>> 0, MO, TO, SO, HO, IO, uO, kO, aO)
          }), arguments)
        },
        kKHZ: function(OO, DO) {
          UD(OO).generateMipmap(DO >>> 0)
        },
        BD1E: function(OO, DO) {
          UD(OO).generateMipmap(DO >>> 0)
        },
        Kslz: function() {
          return sD((function(OO, DO, MO, TO) {
            return OD(UD(OO).getActiveUniformBlockParameter(UD(DO), MO >>> 0, TO >>> 0))
          }), arguments)
        },
        a3Qh: function(OO, DO, MO, TO) {
          UD(OO).getBufferSubData(DO >>> 0, MO, UD(TO))
        },
        ckxC: function() {
          return sD((function(OO, DO, MO, TO) {
            const SO = UD(OO).getContext(xD(DO, MO), UD(TO));
            return jD(SO) ? 0 : OD(SO)
          }), arguments)
        },
        SOgZ: function() {
          return sD((function(OO, DO, MO, TO) {
            const SO = UD(OO).getContext(xD(DO, MO), UD(TO));
            return jD(SO) ? 0 : OD(SO)
          }), arguments)
        },
        IOUT: function() {
          return sD((function(OO, DO, MO) {
            const TO = UD(OO).getContext(xD(DO, MO));
            return jD(TO) ? 0 : OD(TO)
          }), arguments)
        },
        Sv1j: function(OO) {
          return UD(OO).getError()
        },
        PoHM: function(OO) {
          return UD(OO).getError()
        },
        IVSW: function() {
          return sD((function(OO, DO, MO) {
            const TO = UD(OO).getExtension(xD(DO, MO));
            return jD(TO) ? 0 : OD(TO)
          }), arguments)
        },
        GNxi: function() {
          return sD((function(OO, DO, MO, TO) {
            const SO = UD(DO).getItem(xD(MO, TO));
            var HO = jD(SO) ? 0 : ND(SO, BD.P0GA, BD.gMD1),
              IO = mD;
            QD().setInt32(OO + 4, IO, !0), QD().setInt32(OO + 0, HO, !0)
          }), arguments)
        },
        jNfw: function() {
          return sD((function(OO, DO) {
            return OD(UD(OO).getParameter(DO >>> 0))
          }), arguments)
        },
        jxPO: function() {
          return sD((function(OO, DO) {
            return OD(UD(OO).getParameter(DO >>> 0))
          }), arguments)
        },
        pklX: function(OO, DO, MO) {
          const TO = UD(DO).getProgramInfoLog(UD(MO));
          var SO = jD(TO) ? 0 : ND(TO, BD.P0GA, BD.gMD1),
            HO = mD;
          QD().setInt32(OO + 4, HO, !0), QD().setInt32(OO + 0, SO, !0)
        },
        iCgU: function(OO, DO, MO) {
          const TO = UD(DO).getProgramInfoLog(UD(MO));
          var SO = jD(TO) ? 0 : ND(TO, BD.P0GA, BD.gMD1),
            HO = mD;
          QD().setInt32(OO + 4, HO, !0), QD().setInt32(OO + 0, SO, !0)
        },
        eIYc: function(OO, DO, MO) {
          return OD(UD(OO).getProgramParameter(UD(DO), MO >>> 0))
        },
        rFK1: function(OO, DO, MO) {
          return OD(UD(OO).getProgramParameter(UD(DO), MO >>> 0))
        },
        I4qS: function() {
          return sD((function(OO, DO, MO, TO) {
            const SO = ND(UD(DO).getPropertyValue(xD(MO, TO)), BD.P0GA, BD.gMD1),
              HO = mD;
            QD().setInt32(OO + 4, HO, !0), QD().setInt32(OO + 0, SO, !0)
          }), arguments)
        },
        kyRO: function(OO, DO, MO) {
          return OD(UD(OO).getQueryParameter(UD(DO), MO >>> 0))
        },
        XCBR: function(OO, DO, MO) {
          const TO = UD(DO).getShaderInfoLog(UD(MO));
          var SO = jD(TO) ? 0 : ND(TO, BD.P0GA, BD.gMD1),
            HO = mD;
          QD().setInt32(OO + 4, HO, !0), QD().setInt32(OO + 0, SO, !0)
        },
        uRkr: function(OO, DO, MO) {
          const TO = UD(DO).getShaderInfoLog(UD(MO));
          var SO = jD(TO) ? 0 : ND(TO, BD.P0GA, BD.gMD1),
            HO = mD;
          QD().setInt32(OO + 4, HO, !0), QD().setInt32(OO + 0, SO, !0)
        },
        Y7kS: function(OO) {
          const DO = UD(OO).getSupportedExtensions();
          return jD(DO) ? 0 : OD(DO)
        },
        x8GE: function(OO, DO, MO) {
          return OD(UD(OO).getSyncParameter(UD(DO), MO >>> 0))
        },
        oMn2: function(OO, DO, MO, TO) {
          return UD(OO).getUniformBlockIndex(UD(DO), xD(MO, TO))
        },
        YC98: function(OO, DO, MO, TO) {
          const SO = UD(OO).getUniformLocation(UD(DO), xD(MO, TO));
          return jD(SO) ? 0 : OD(SO)
        },
        VL46: function(OO, DO, MO, TO) {
          const SO = UD(OO).getUniformLocation(UD(DO), xD(MO, TO));
          return jD(SO) ? 0 : OD(SO)
        },
        IJvR: function() {
          return sD((function(OO, DO) {
            return OD(Reflect.get(UD(OO), UD(DO)))
          }), arguments)
        },
        ANch: function(OO, DO) {
          return OD(UD(OO)[DO >>> 0])
        },
        f7m2: function(OO, DO, MO, TO) {
          const SO = UD(DO).get(xD(MO, TO));
          var HO = jD(SO) ? 0 : ND(SO, BD.P0GA, BD.gMD1),
            IO = mD;
          QD().setInt32(OO + 4, IO, !0), QD().setInt32(OO + 0, HO, !0)
        },
        J0bo: function(OO, DO) {
          return OD(UD(OO)[DO >>> 0])
        },
        uzwx: function() {
          return sD((function(OO, DO) {
            return Reflect.has(UD(OO), UD(DO))
          }), arguments)
        },
        uG6Q: function(OO) {
          return UD(OO).height
        },
        TBlr: function(OO) {
          return UD(OO).height
        },
        NLia: function(OO) {
          return UD(OO).height
        },
        vrsE: function(OO) {
          console.info(UD(OO))
        },
        v31Z: function(OO) {
          let DO;
          try {
            DO = UD(OO) instanceof CanvasRenderingContext2D
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        jF8G: function(OO) {
          let DO;
          try {
            DO = UD(OO) instanceof Error
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        Kf9e: function(OO) {
          let DO;
          try {
            DO = UD(OO) instanceof HTMLCanvasElement
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        VEu8: function(OO) {
          let DO;
          try {
            DO = UD(OO) instanceof ImageBitmap
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        e5Q1: function(OO) {
          let DO;
          try {
            DO = UD(OO) instanceof OffscreenCanvas
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        pB5q: function(OO) {
          let DO;
          try {
            DO = UD(OO) instanceof Performance
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        RZdf: function(OO) {
          let DO;
          try {
            DO = UD(OO) instanceof WebGL2RenderingContext
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        E4Ej: function(OO) {
          let DO;
          try {
            DO = UD(OO) instanceof Window
          } catch (MO) {
            DO = !1
          }
          return DO
        },
        InRr: function() {
          return sD((function(OO, DO, MO) {
            UD(OO).invalidateFramebuffer(DO >>> 0, UD(MO))
          }), arguments)
        },
        kDcy: function(OO) {
          return Array.isArray(UD(OO))
        },
        maVQ: function(OO) {
          return UD(OO).isContextLost()
        },
        bJnZ: function(OO) {
          return UD(OO).length
        },
        U4by: function(OO) {
          return UD(OO).length
        },
        O2Qr: function(OO, DO) {
          UD(OO).linkProgram(UD(DO))
        },
        Op2U: function(OO, DO) {
          UD(OO).linkProgram(UD(DO))
        },
        GOiO: function() {
          return sD((function(OO) {
            const DO = UD(OO).localStorage;
            return jD(DO) ? 0 : OD(DO)
          }), arguments)
        },
        lguR: function(OO) {
          return OD(UD(OO).location)
        },
        IxbP: function(OO) {
          UD(OO).loseContext()
        },
        XinT: function(OO) {
          return OD(UD(OO).message)
        },
        aU2p: function(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
          UD(OO).multiDrawArraysWEBGL(DO >>> 0, HD(MO, TO), SO >>> 0, HD(HO, IO), uO >>> 0, kO)
        },
        Xqku: function(OO) {
          return OD(UD(OO).name)
        },
        hrgz: function(OO, DO) {
          return OD(new Error(xD(OO, DO)))
        },
        Odk4: function() {
          return OD(new Object)
        },
        Ql38: function() {
          return sD((function(OO, DO) {
            return OD(new OffscreenCanvas(OO >>> 0, DO >>> 0))
          }), arguments)
        },
        UoS3: function() {
          return OD(new Array)
        },
        GVtm: function(OO, DO) {
          return OD(new Uint8Array(kD(OO, DO)))
        },
        IwUe: function(OO, DO) {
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
                  BD.iSEu(OO, DO, OD(MO), OD(TO))
                }(TO, MO.b, OO, DO)
              } finally {
                MO.a = TO
              }
            }));
            return OD(TO)
          } finally {
            MO.a = 0
          }
        },
        RVz6: function() {
          return sD((function(OO, DO) {
            return OD(new URLSearchParams(xD(OO, DO)))
          }), arguments)
        },
        opRE: function() {
          return performance.now()
        },
        h4PD: function(OO) {
          return Performance.prototype.now.call(UD(OO))
        },
        m2tO: function() {
          return Date.now()
        },
        HvVt: function() {
          return Date.now()
        },
        BRGB: function(OO, DO, MO) {
          UD(OO).pixelStorei(DO >>> 0, MO)
        },
        I17g: function(OO, DO, MO) {
          UD(OO).pixelStorei(DO >>> 0, MO)
        },
        oYzd: function(OO, DO, MO) {
          UD(OO).polygonOffset(DO, MO)
        },
        fOwM: function(OO, DO, MO) {
          UD(OO).polygonOffset(DO, MO)
        },
        AtjL: function(OO) {
          UD(OO).preventDefault()
        },
        dLiI: function(OO, DO, MO, TO) {
          return UD(OO).probe(DO >>> 0, MO >>> 0, TO >>> 0)
        },
        YIcs: function(OO, DO, MO) {
          Uint8Array.prototype.set.call(kD(OO, DO), UD(MO))
        },
        Z09d: function(OO, DO) {
          return UD(OO).push(UD(DO))
        },
        Np1s: function(OO) {
          return OD(UD(OO).queueMicrotask)
        },
        AT1c: function(OO) {
          queueMicrotask(UD(OO))
        },
        m8aX: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO) {
            UD(OO).readPixels(DO, MO, TO, SO, HO >>> 0, IO >>> 0, UD(uO))
          }), arguments)
        },
        F1ML: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO) {
            UD(OO).readPixels(DO, MO, TO, SO, HO >>> 0, IO >>> 0, UD(uO))
          }), arguments)
        },
        iAwo: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO) {
            UD(OO).readPixels(DO, MO, TO, SO, HO >>> 0, IO >>> 0, uO)
          }), arguments)
        },
        BUgJ: function() {
          return sD((function(OO, DO, MO, TO) {
            UD(OO).removeEventListener(xD(DO, MO), UD(TO))
          }), arguments)
        },
        uEa4: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).renderbufferStorageMultisample(DO >>> 0, MO, TO >>> 0, SO, HO)
        },
        TWTD: function(OO, DO, MO, TO, SO) {
          UD(OO).renderbufferStorage(DO >>> 0, MO >>> 0, TO, SO)
        },
        xPI5: function(OO, DO, MO, TO, SO) {
          UD(OO).renderbufferStorage(DO >>> 0, MO >>> 0, TO, SO)
        },
        Htjm: function(OO) {
          return OD(IO.__wrap(OO))
        },
        coZ6: function(OO) {
          return OD(Promise.resolve(UD(OO)))
        },
        oxsp: function(OO) {
          UD(OO).restoreContext()
        },
        h1xH: function(OO, DO, MO, TO) {
          UD(OO).samplerParameterf(UD(DO), MO >>> 0, TO)
        },
        sfaf: function(OO, DO, MO, TO) {
          UD(OO).samplerParameteri(UD(DO), MO >>> 0, TO)
        },
        jajc: function() {
          return sD((function(OO, DO) {
            const MO = ND(UD(DO).search, BD.P0GA, BD.gMD1),
              TO = mD;
            QD().setInt32(OO + 4, TO, !0), QD().setInt32(OO + 0, MO, !0)
          }), arguments)
        },
        iG2N: function() {
          return sD((function(OO, DO, MO) {
            return UD(OO).setTimeout(UD(DO), MO)
          }), arguments)
        },
        YdfE: function() {
          return sD((function(OO, DO, MO) {
            return Reflect.set(UD(OO), UD(DO), UD(MO))
          }), arguments)
        },
        hDb3: function(OO, DO) {
          UD(OO).alpha = 0 !== DO
        },
        hL31: function(OO, DO) {
          UD(OO).antialias = 0 !== DO
        },
        FDjP: function(OO, DO) {
          UD(OO).depth = 0 !== DO
        },
        io3B: function(OO, DO) {
          UD(OO).height = DO >>> 0
        },
        GC8L: function(OO, DO) {
          UD(OO).height = DO >>> 0
        },
        XymE: function(OO, DO) {
          UD(OO).powerPreference = tO[DO]
        },
        eQxn: function(OO, DO) {
          UD(OO).premultipliedAlpha = 0 !== DO
        },
        AupL: function(OO, DO) {
          UD(OO).preserveDrawingBuffer = 0 !== DO
        },
        rOvs: function(OO, DO) {
          UD(OO).stencil = 0 !== DO
        },
        uypg: function(OO, DO) {
          UD(OO).width = DO >>> 0
        },
        K898: function(OO, DO) {
          UD(OO).width = DO >>> 0
        },
        Weyj: function(OO, DO, MO, TO) {
          UD(OO).shaderSource(UD(DO), xD(MO, TO))
        },
        SDWD: function(OO, DO, MO, TO) {
          UD(OO).shaderSource(UD(DO), xD(MO, TO))
        },
        JBYa: function() {
          const OO = "undefined" === typeof global ? null : global;
          return jD(OO) ? 0 : OD(OO)
        },
        jEbc: function() {
          const OO = "undefined" === typeof globalThis ? null : globalThis;
          return jD(OO) ? 0 : OD(OO)
        },
        yeah: function() {
          const OO = "undefined" === typeof self ? null : self;
          return jD(OO) ? 0 : OD(OO)
        },
        hw74: function() {
          const OO = "undefined" === typeof window ? null : window;
          return jD(OO) ? 0 : OD(OO)
        },
        VWbX: function(OO) {
          return OD(UD(OO).style)
        },
        JO0n: function(OO, DO, MO) {
          return OD(UD(OO).subarray(DO >>> 0, MO >>> 0))
        },
        r5iz: function(OO, DO, MO, TO) {
          UD(OO).texParameterf(DO >>> 0, MO >>> 0, TO)
        },
        BxFl: function(OO, DO, MO, TO) {
          UD(OO).texParameterf(DO >>> 0, MO >>> 0, TO)
        },
        pKxx: function(OO, DO, MO, TO) {
          UD(OO).texParameteri(DO >>> 0, MO >>> 0, TO)
        },
        cJIm: function(OO, DO, MO, TO) {
          UD(OO).texParameteri(DO >>> 0, MO >>> 0, TO)
        },
        VAif: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).texStorage2D(DO >>> 0, MO, TO >>> 0, SO, HO)
        },
        LOdb: function(OO, DO, MO, TO, SO, HO, IO) {
          UD(OO).texStorage3D(DO >>> 0, MO, TO >>> 0, SO, HO, IO)
        },
        aVrf: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
            UD(OO).texSubImage2D(DO >>> 0, MO, TO, SO, HO, IO, uO >>> 0, kO >>> 0, UD(aO))
          }), arguments)
        },
        DcKw: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
            UD(OO).texSubImage2D(DO >>> 0, MO, TO, SO, HO, IO, uO >>> 0, kO >>> 0, UD(aO))
          }), arguments)
        },
        Kgfc: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
            UD(OO).texSubImage2D(DO >>> 0, MO, TO, SO, HO, IO, uO >>> 0, kO >>> 0, UD(aO))
          }), arguments)
        },
        Cppm: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
            UD(OO).texSubImage2D(DO >>> 0, MO, TO, SO, HO, IO, uO >>> 0, kO >>> 0, UD(aO))
          }), arguments)
        },
        Pen2: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO) {
            UD(OO).texSubImage3D(DO >>> 0, MO, TO, SO, HO, IO, uO, kO, aO >>> 0, QO >>> 0, UD(LO))
          }), arguments)
        },
        AMJ1: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO) {
            UD(OO).texSubImage3D(DO >>> 0, MO, TO, SO, HO, IO, uO, kO, aO >>> 0, QO >>> 0, UD(LO))
          }), arguments)
        },
        Gk16: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO) {
            UD(OO).texSubImage3D(DO >>> 0, MO, TO, SO, HO, IO, uO, kO, aO >>> 0, QO >>> 0, UD(LO))
          }), arguments)
        },
        SeOZ: function() {
          return sD((function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO) {
            UD(OO).texSubImage3D(DO >>> 0, MO, TO, SO, HO, IO, uO, kO, aO >>> 0, QO >>> 0, UD(LO))
          }), arguments)
        },
        MRZS: function(OO, DO) {
          return OD(UD(OO).then(UD(DO)))
        },
        gSJk: function(OO, DO, MO, TO) {
          UD(OO).transformFeedbackVaryings(UD(DO), UD(MO), TO >>> 0)
        },
        u69A: function(OO, DO, MO) {
          UD(OO).uniform1f(UD(DO), MO)
        },
        T424: function(OO, DO, MO) {
          UD(OO).uniform1f(UD(DO), MO)
        },
        I5od: function(OO, DO, MO) {
          UD(OO).uniform1i(UD(DO), MO)
        },
        JiAk: function(OO, DO, MO) {
          UD(OO).uniform1i(UD(DO), MO)
        },
        RmiQ: function(OO, DO, MO) {
          UD(OO).uniform1ui(UD(DO), MO >>> 0)
        },
        y8Ax: function(OO, DO, MO, TO) {
          UD(OO).uniform2f(UD(DO), MO, TO)
        },
        Hh3C: function(OO, DO, MO, TO) {
          UD(OO).uniform2f(UD(DO), MO, TO)
        },
        WaZI: function(OO, DO, MO, TO) {
          UD(OO).uniformBlockBinding(UD(DO), MO >>> 0, TO >>> 0)
        },
        dZqw: function(OO, DO) {
          UD(OO).useProgram(UD(DO))
        },
        N0na: function(OO, DO) {
          UD(OO).useProgram(UD(DO))
        },
        E2Xj: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).vertexAttrib4f(DO >>> 0, MO, TO, SO, HO)
        },
        YriN: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).vertexAttrib4f(DO >>> 0, MO, TO, SO, HO)
        },
        J1oc: function(OO, DO, MO) {
          UD(OO).vertexAttribDivisorANGLE(DO >>> 0, MO >>> 0)
        },
        DU2M: function(OO, DO, MO) {
          UD(OO).vertexAttribDivisor(DO >>> 0, MO >>> 0)
        },
        lENR: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).vertexAttribI4i(DO >>> 0, MO, TO, SO, HO)
        },
        R9va: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).vertexAttribI4ui(DO >>> 0, MO >>> 0, TO >>> 0, SO >>> 0, HO >>> 0)
        },
        pqDu: function(OO, DO, MO, TO, SO, HO) {
          UD(OO).vertexAttribIPointer(DO >>> 0, MO, TO >>> 0, SO, HO)
        },
        scFU: function(OO, DO, MO, TO, SO, HO, IO) {
          UD(OO).vertexAttribPointer(DO >>> 0, MO, TO >>> 0, 0 !== SO, HO, IO)
        },
        PKk7: function(OO, DO, MO, TO, SO, HO, IO) {
          UD(OO).vertexAttribPointer(DO >>> 0, MO, TO >>> 0, 0 !== SO, HO, IO)
        },
        HatS: function(OO, DO, MO, TO, SO) {
          UD(OO).viewport(DO, MO, TO, SO)
        },
        XXLj: function(OO, DO, MO, TO, SO) {
          UD(OO).viewport(DO, MO, TO, SO)
        },
        sa3W: function(OO, DO) {
          console.warn(xD(OO, DO))
        },
        jIvl: function(OO) {
          return UD(OO).width
        },
        t92g: function(OO) {
          return UD(OO).width
        },
        nA99: function(OO) {
          return UD(OO).width
        },
        VwTA: function(OO, DO) {
          return OD(eD(OO, DO, FO))
        },
        gkn7: function(OO, DO) {
          return OD(eD(OO, DO, mO))
        },
        i3et: function(OO, DO) {
          return OD(eD(OO, DO, BO))
        },
        Zp5G: function(OO) {
          return OD(OO)
        },
        leqC: function(OO, DO) {
          var MO, TO;
          return OD((MO = OO, TO = DO, MO >>>= 0, (null !== LD && 0 !== LD.byteLength || (LD = new Float32Array(BD.memory.buffer)), LD).subarray(MO / 4, MO / 4 + TO)))
        },
        Xe6L: function(OO, DO) {
          var MO, TO;
          return OD((MO = OO, TO = DO, MO >>>= 0, (null !== ED && 0 !== ED.byteLength || (ED = new Int16Array(BD.memory.buffer)), ED).subarray(MO / 2, MO / 2 + TO)))
        },
        eZcv: function(OO, DO) {
          return OD(HD(OO, DO))
        },
        E07p: function(OO, DO) {
          var MO, TO;
          return OD((MO = OO, TO = DO, MO >>>= 0, pD().subarray(MO / 2, MO / 2 + TO)))
        },
        J05c: function(OO, DO) {
          return OD(uD(OO, DO))
        },
        ChHp: function(OO, DO) {
          return OD(kD(OO, DO))
        },
        uwwR: function(OO, DO) {
          return OD(xD(OO, DO))
        },
        rXCB: function(OO) {
          return OD(UD(OO))
        },
        p9qa: function(OO) {
          lD(OO)
        },
        bnAP: OO || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        vZ3n: DO
      }
    }

    function BO(OO, DO) {
      BD.l2ll(OO, DO)
    }

    function mO(OO, DO, MO) {
      BD.Faa3(OO, DO, OD(MO))
    }

    function FO(OO, DO, MO) {
      const TO = BD.ZcA5(OO, DO, OD(MO));
      if (TO[1]) throw lD(TO[0])
    }
    Symbol.dispose && (IO.prototype[Symbol.dispose] = IO.prototype.free);
    const tO = ["default", "low-power", "high-performance"];
    let oO = 0;

    function vO(OO) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const DO = oO;
      return new FinalizationRegistry((MO => {
        DO === oO && void 0 !== BD && OO(MO)
      }))
    }

    function VO(OO) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgl's ${OO} was used after its instance was recycled (__wbg_reset)`)
    }
    let bO = vO((OO => BD.tusW(OO, 1))),
      GO = vO((OO => BD.r5KZ(OO, 1))),
      nO = vO((OO => BD.M81K(OO, 1)));

    function OD(OO) {
      RD === AD.length && AD.push(AD.length + 1);
      const DO = RD;
      return RD = AD[DO], AD[DO] = OO, DO
    }

    function DD(OO, DO) {
      if (!(OO instanceof DO)) throw new Error(`expected instance of ${DO.name}`)
    }
    let MD = vO((OO => BD.w84K(OO.a, OO.b)));

    function TD(OO) {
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
        DO > 0 && (MO += TD(OO[0]));
        for (let TO = 1; TO < DO; TO++) MO += ", " + TD(OO[TO]);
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

    function SD(OO, DO) {
      return OO >>>= 0, zD().subarray(OO / 8, OO / 8 + DO)
    }

    function HD(OO, DO) {
      return OO >>>= 0,
        function() {
          null !== PD && 0 !== PD.byteLength || (PD = new Int32Array(BD.memory.buffer));
          return PD
        }().subarray(OO / 4, OO / 4 + DO)
    }

    function ID(OO, DO) {
      OO >>>= 0;
      const MO = QD(),
        TO = [];
      for (let SO = OO; SO < OO + 4 * DO; SO += 4) TO.push(lD(MO.getUint32(SO, !0)));
      return TO
    }

    function uD(OO, DO) {
      return OO >>>= 0, CD().subarray(OO / 4, OO / 4 + DO)
    }

    function kD(OO, DO) {
      return OO >>>= 0, KD().subarray(OO / 1, OO / 1 + DO)
    }
    let aD = null;

    function QD() {
      return null !== aD && aD.buffer === BD.memory.buffer || (aD = new DataView(BD.memory.buffer)), aD
    }
    let LD = null;
    let gD = null;

    function zD() {
      return null !== gD && 0 !== gD.byteLength || (gD = new Float64Array(BD.memory.buffer)), gD
    }
    let ED = null;
    let PD = null;

    function xD(OO, DO) {
      return function(OO, DO) {
        hD += DO, hD >= qD && (dD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), dD.decode(), hD = DO);
        return dD.decode(KD().subarray(OO, OO + DO))
      }(OO >>> 0, DO)
    }
    let XD = null;

    function pD() {
      return null !== XD && 0 !== XD.byteLength || (XD = new Uint16Array(BD.memory.buffer)), XD
    }
    let wD = null;

    function CD() {
      return null !== wD && 0 !== wD.byteLength || (wD = new Uint32Array(BD.memory.buffer)), wD
    }
    let ZD = null;

    function KD() {
      return null !== ZD && 0 !== ZD.byteLength || (ZD = new Uint8Array(BD.memory.buffer)), ZD
    }

    function UD(OO) {
      return AD[OO]
    }

    function sD(OO, DO) {
      try {
        return OO.apply(this, DO)
      } catch (MO) {
        BD.BVuE(OD(MO))
      }
    }
    let AD = new Array(1024).fill(void 0);
    AD.push(void 0, null, !0, !1);
    let RD = AD.length;

    function jD(OO) {
      return void 0 === OO || null === OO
    }

    function eD(OO, DO, MO) {
      const TO = {
          a: OO,
          b: DO,
          cnt: 1
        },
        SO = oO,
        HO = function() {
          if (SO !== oO) return;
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
        SO === oO && 0 === --TO.cnt && (BD.w84K(TO.a, TO.b), TO.a = 0, MD.unregister(TO))
      }, MD.register(HO, TO, TO), HO
    }

    function yD(OO, DO) {
      const MO = DO(2 * OO.length, 2) >>> 0;
      return pD().set(OO, MO / 2), mD = OO.length, MO
    }

    function iD(OO, DO) {
      const MO = DO(4 * OO.length, 4) >>> 0;
      return CD().set(OO, MO / 4), mD = OO.length, MO
    }

    function YD(OO, DO) {
      const MO = DO(1 * OO.length, 1) >>> 0;
      return KD().set(OO, MO / 1), mD = OO.length, MO
    }

    function WD(OO, DO) {
      const MO = DO(8 * OO.length, 8) >>> 0;
      return zD().set(OO, MO / 8), mD = OO.length, MO
    }

    function fD(OO, DO) {
      const MO = DO(4 * OO.length, 4) >>> 0,
        TO = QD();
      for (let SO = 0; SO < OO.length; SO++) TO.setUint32(MO + 4 * SO, OD(OO[SO]), !0);
      return mD = OO.length, MO
    }

    function ND(OO, DO, MO) {
      if (void 0 === MO) {
        const MO = rD.encode(OO),
          TO = DO(MO.length, 1) >>> 0;
        return KD().subarray(TO, TO + MO.length).set(MO), mD = MO.length, TO
      }
      let TO = OO.length,
        SO = DO(TO, 1) >>> 0;
      const HO = KD();
      let IO = 0;
      for (; IO < TO; IO++) {
        const DO = OO.charCodeAt(IO);
        if (DO > 127) break;
        HO[SO + IO] = DO
      }
      if (IO !== TO) {
        0 !== IO && (OO = OO.slice(IO)), SO = MO(SO, TO, TO = IO + 3 * OO.length, 1) >>> 0;
        const DO = KD().subarray(SO + IO, SO + TO);
        IO += rD.encodeInto(OO, DO).written, SO = MO(SO, TO, IO, 1) >>> 0
      }
      return mD = IO, SO
    }

    function lD(OO) {
      const DO = UD(OO);
      return function(OO) {
        OO < 1028 || (AD[OO] = RD, RD = OO)
      }(OO), DO
    }
    let dD = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    dD.decode();
    const qD = 2146435072;
    let hD = 0;
    const rD = new TextEncoder;
    "encodeInto" in rD || (rD.encodeInto = function(OO, DO) {
      const MO = rD.encode(OO);
      return DO.set(MO), {
        read: OO.length,
        written: MO.length
      }
    });
    let cD, JD, BD, mD = 0;

    function FD(OO, DO) {
      return JD = OO, BD = OO.exports, cD = DO, aD = null, LD = null, gD = null, ED = null, PD = null, XD = null, wD = null, ZD = null, BD.E51a(), BD
    }

    function tD(OO, DO) {
      if (void 0 !== BD) return BD;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module: OO,
        memory: DO
      } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const MO = JO(DO);
      OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
      return FD(new WebAssembly.Instance(OO, MO), OO)
    }
    async function oD(OO, DO) {
      if (void 0 !== BD) return BD;
      void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
        module_or_path: OO,
        memory: DO
      } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const MO = JO(DO);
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
      return FD(TO, SO)
    }

    function vD() {
      BD = void 0, JD = void 0, aD = null, LD = null, gD = null, ED = null, PD = null, XD = null, wD = null, ZD = null, AD = new Array(1024).fill(void 0), AD.push(void 0, null, !0, !1), RD = AD.length, oO++, bO = vO((OO => BD.tusW(OO, 1))), GO = vO((OO => BD.r5KZ(OO, 1))), nO = vO((OO => BD.M81K(OO, 1))), MD = vO((OO => BD.w84K(OO.a, OO.b)))
    }
    const VD = {
      name: "bloxd_wasm_webgl",
      url: () => new MO.U(MO(46412)),
      init: oD,
      bindings: TO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);