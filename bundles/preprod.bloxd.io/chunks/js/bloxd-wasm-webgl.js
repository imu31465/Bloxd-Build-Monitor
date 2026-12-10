export const id = 6;
export const ids = [6];
export const modules = {
  44139: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/bloxd_wasm_webgl_bg.001496cea29840dfa03a.wasm"
  },
  44131: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      bloxdWasmWebgl: () => JW
    });
    var mr = {};
    or.r(mr), or.d(mr, {
      WE: () => xr,
      b_: () => Vr,
      Renderer: () => Zr,
      qS: () => MW,
      do: () => dr,
      default: () => vW,
      initSync: () => IW,
      So: () => Rr,
      JG: () => gr,
      Qy: () => Xr,
      CS: () => nr,
      fS: () => Sr,
      wS: () => Er,
      OS: () => Br,
      kS: () => Nr,
      hS: () => Ur,
      cS: () => zr,
      e_: () => Dr,
      pE: () => pr,
      bS: () => Kr,
      v_: () => Lr,
      M_: () => lr,
      J_: () => Qr,
      q_: () => Fr,
      Y_: () => ar,
      y_: () => Cr,
      i_: () => Ar,
      vY: () => fr,
      P_: () => wr,
      j_: () => Or,
      Ey: () => kr,
      tS: () => hr,
      eS: () => cr
    });
    class xr {
      __destroy_into_raw() {
        this.__wbg_generation !== vr && Jr("WE");
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qr.unregister(this), rr
      }
      free() {
        if (this.__wbg_generation !== vr) return void(this.__wbg_ptr = 0);
        const rr = this.__destroy_into_raw();
        GW.f9EJ(rr, 0)
      }
      static Sy() {
        return GW.p7GT() >>> 0
      }
      B3() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.dBqc(this.__wbg_ptr)
      }
      K3() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.p8br(this.__wbg_ptr) >>> 0
      }
      fY(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.mj7T(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      YB(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.y1LV(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      I3() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.wIPG(this.__wbg_ptr) >>> 0
      }
      Wrr(rr, Wr, or, mr, xr, Vr, Zr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.imn8(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr, Zr)
      }
      orr(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.rezh(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      mrr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.F2OA(this.__wbg_ptr) >>> 0
      }
      xrr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.OmZY(this.__wbg_ptr) >>> 0
      }
      Zrr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.U0z8(this.__wbg_ptr) >>> 0
      }
      craft(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.cJSB(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      drr(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.OMGZ(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      Rrr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.ZI7D(this.__wbg_ptr) >>> 0
      }
      grr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.iQh9(this.__wbg_ptr, rr) >>> 0
      }
      Xrr(rr, Wr, or, mr, xr, Vr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.rsBq(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr) >>> 0
      }
      nrr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.tLaw(this.__wbg_ptr) >>> 0
      }
      Srr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.KnAU(this.__wbg_ptr) >>> 0
      }
      Brr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.NscO(this.__wbg_ptr, rr) >>> 0
      }
      Nrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.k33C(this.__wbg_ptr, rr) >>> 0
      }
      Urr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.Te0L(this.__wbg_ptr, rr) >>> 0
      }
      zrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.cmDW(this.__wbg_ptr, rr) >>> 0
      }
      FY(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.MnCz(this.__wbg_ptr, rr) >>> 0
      }
      prr() {
        this.__wbg_generation !== vr && Jr("WE");
        const rr = GW.vgBf(this.__wbg_ptr);
        var Wr = rW(rr[0], rr[1]).slice();
        return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
      }
      frame(rr, Wr, or, mr, xr, Vr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.G1KN(this.__wbg_ptr, rr, Wr, or, mr, xr, Vr) >>> 0
      }
      Lrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return 0 !== GW.bEnQ(this.__wbg_ptr, rr)
      }
      UE() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.qqhJ(this.__wbg_ptr) >>> 0
      }
      aY(rr, Wr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.c0ie(this.__wbg_ptr, rr, Wr) >>> 0
      }
      lrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.a5cx(this.__wbg_ptr, rr) >>> 0
      }
      CN() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.lMzr(this.__wbg_ptr) >>> 0
      }
      Qrr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.bV8Q(this.__wbg_ptr) >>> 0
      }
      iS() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.xz9e(this.__wbg_ptr) >>> 0
      }
      Frr(rr, Wr, or, mr, xr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.etBc(this.__wbg_ptr, rr, Wr, or, mr, xr) >>> 0
      }
      arr(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.Z0ih(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      Crr(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.Fagy(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
      }
      frr(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.WLNx(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      wrr(rr, Wr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.aQ6R(this.__wbg_ptr, rr, Wr) >>> 0
      }
      Orr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.AEgj(this.__wbg_ptr, rr) >>> 0
      }
      uG() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.cY3U(this.__wbg_ptr) >>> 0
      }
      krr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.Jy9d(this.__wbg_ptr) >>> 0
      }
      xE() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.cmqE(this.__wbg_ptr) >>> 0
      }
      hrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.c2cN(this.__wbg_ptr, rr) >>> 0
      }
      Grr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.aX4j(this.__wbg_ptr) >>> 0
      }
      trr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.IMya(this.__wbg_ptr) >>> 0
      }
      constructor(rr, Wr) {
        const or = GW.GyMP(rr, Wr);
        return this.__wbg_ptr = or, this.__wbg_generation = vr, qr.register(this, this.__wbg_ptr, this), this
      }
      Irr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.IWWa(this.__wbg_ptr, rr) >>> 0
      }
      kE() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.xssO(this.__wbg_ptr) >>> 0
      }
      vrr(rr, Wr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.cZl3(this.__wbg_ptr, rr, Wr) >>> 0
      }
      Jrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.lAV2(this.__wbg_ptr, rr) >>> 0
      }
      qrr(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.OEpc(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
      }
      Mrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.oTiW(this.__wbg_ptr, rr) >>> 0
      }
      Hrr() {
        this.__wbg_generation !== vr && Jr("WE"), GW.C5m8(this.__wbg_ptr)
      }
      urr() {
        this.__wbg_generation !== vr && Jr("WE"), GW.mYq4(this.__wbg_ptr)
      }
      mE(rr, Wr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.WlUD(this.__wbg_ptr, rr, Wr) >>> 0
      }
      Trr(rr) {
        this.__wbg_generation !== vr && Jr("WE"), GW.TrTg(this.__wbg_ptr, rr)
      }
      Yrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.Gg2V(this.__wbg_ptr, rr)
      }
      srr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.OnOk(this.__wbg_ptr) >>> 0
      }
      gE() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.rnJy(this.__wbg_ptr) >>> 0
      }
      Prr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.aUt6(this.__wbg_ptr) >>> 0
      }
      Vrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.jxdZ(this.__wbg_ptr, rr) >>> 0
      }
      jrr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.jrnr(this.__wbg_ptr, rr) >>> 0
      }
      rWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.Cn0O(this.__wbg_ptr, rr) >>> 0
      }
      WWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.yKUm(this.__wbg_ptr, rr) >>> 0
      }
      salvage(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.f7JM(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      oWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.xqpb(this.__wbg_ptr, rr) >>> 0
      }
      mWr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.ZzfH(this.__wbg_ptr) >>> 0
      }
      xWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.HTL3(this.__wbg_ptr, rr) >>> 0
      }
      ZWr(rr) {
        this.__wbg_generation !== vr && Jr("WE"), GW.TZVK(this.__wbg_ptr, rr)
      }
      dWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return 0 !== GW.gHA5(this.__wbg_ptr, Tr(rr))
      }
      EN(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.wdtp(this.__wbg_ptr, rr, Wr, or, mr) >>> 0
      }
      bY(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        const mr = AW(rr, GW.RtB7, GW.Scib),
          xr = tW,
          Vr = QW(Wr, GW.RtB7),
          Zr = tW,
          dr = aW(or, GW.RtB7),
          Rr = tW;
        return 0 !== GW.aX5A(this.__wbg_ptr, mr, xr, Vr, Zr, dr, Rr)
      }
      RWr(rr) {
        this.__wbg_generation !== vr && Jr("WE"), GW.fDMi(this.__wbg_ptr, rr)
      }
      gWr(rr, Wr) {
        this.__wbg_generation !== vr && Jr("WE");
        return 0 !== GW.YCGo(this.__wbg_ptr, rr, Wr)
      }
      XWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.xkGt(this.__wbg_ptr, rr) >>> 0
      }
      ZE(rr, Wr) {
        this.__wbg_generation !== vr && Jr("WE"), GW.i1XT(this.__wbg_ptr, rr, Wr)
      }
      Krr(rr) {
        this.__wbg_generation !== vr && Jr("WE"), GW.AFsb(this.__wbg_ptr, Tr(rr))
      }
      nWr(rr) {
        this.__wbg_generation !== vr && Jr("WE"), GW.L4XW(this.__wbg_ptr, rr)
      }
      SWr(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.VAwf(this.__wbg_ptr, rr, Wr, or) >>> 0
      }
      EWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.ijCN(this.__wbg_ptr, rr) >>> 0
      }
      BWr(rr) {
        this.__wbg_generation !== vr && Jr("WE"), GW.ZLWE(this.__wbg_ptr, rr)
      }
      Wy(rr) {
        this.__wbg_generation !== vr && Jr("WE"), GW.iwJu(this.__wbg_ptr, rr)
      }
      NWr(rr) {
        this.__wbg_generation !== vr && Jr("WE"), Yr(rr, Zr), rr.__wbg_generation !== vr && Jr("Renderer");
        var Wr = rr.__destroy_into_raw();
        GW.Mc4S(this.__wbg_ptr, Wr)
      }
      UWr(rr, Wr, or, mr, xr, Vr) {
        this.__wbg_generation !== vr && Jr("WE");
        var Zr = KW(rr) ? 0 : lW(rr, GW.RtB7),
          dr = tW;
        const Rr = FW(Wr, GW.RtB7),
          gr = tW,
          Xr = CW(or, GW.RtB7),
          nr = tW,
          Sr = QW(mr, GW.RtB7),
          Er = tW;
        return 0 !== GW.g4UW(this.__wbg_ptr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, xr, Vr)
      }
      zWr(rr, Wr) {
        this.__wbg_generation !== vr && Jr("WE");
        return 0 !== GW.qe68(this.__wbg_ptr, rr, Wr)
      }
      DWr(rr, Wr, or, mr, xr) {
        this.__wbg_generation !== vr && Jr("WE");
        var Vr = KW(xr) ? 0 : FW(xr, GW.RtB7),
          Zr = tW;
        GW.Cnoq(this.__wbg_ptr, rr, Wr, or, mr, Vr, Zr)
      }
      pWr(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("WE");
        const xr = CW(rr, GW.RtB7),
          Vr = tW,
          Zr = QW(Wr, GW.RtB7),
          dr = tW,
          Rr = CW(or, GW.RtB7),
          gr = tW;
        return 0 !== GW.XoQy(this.__wbg_ptr, xr, Vr, Zr, dr, Rr, gr, KW(mr) ? 0 : Tr(mr))
      }
      KWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        const Wr = AW(rr, GW.RtB7, GW.Scib),
          or = tW;
        return 0 !== GW.awPV(this.__wbg_ptr, Wr, or)
      }
      LWr(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.gU5c(this.__wbg_ptr, rr) >>> 0
      }
      Uy() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.Stk7(this.__wbg_ptr) >>> 0
      }
      lWr() {
        this.__wbg_generation !== vr && Jr("WE");
        const rr = GW.B2Oa(this.__wbg_ptr);
        var Wr = rW(rr[0], rr[1]).slice();
        return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
      }
      QWr() {
        this.__wbg_generation !== vr && Jr("WE");
        const rr = GW.z0QO(this.__wbg_ptr);
        return 16777215 === rr ? void 0 : 0 !== rr
      }
      dE(rr) {
        this.__wbg_generation !== vr && Jr("WE");
        const Wr = GW.I54b(this.__wbg_ptr, rr);
        var or = ir(Wr[0], Wr[1]).slice();
        return GW.fPGc(Wr[0], 8 * Wr[1], 8), or
      }
      FWr() {
        this.__wbg_generation !== vr && Jr("WE");
        const rr = GW.jiWe(this.__wbg_ptr);
        var Wr = jr(rr[0], rr[1]);
        return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
      }
      aWr(rr, Wr, or, mr, xr) {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.Hpuu(this.__wbg_ptr, rr, Wr, or, mr, xr) >>> 0
      }
      CWr() {
        this.__wbg_generation !== vr && Jr("WE");
        const rr = GW.ERJN(this.__wbg_ptr);
        var Wr = jr(rr[0], rr[1]);
        return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
      }
      Drr(rr, Wr) {
        this.__wbg_generation !== vr && Jr("WE");
        const or = QW(rr, GW.RtB7),
          mr = tW;
        GW.jMdN(this.__wbg_ptr, or, mr, Wr)
      }
      AWr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.fE2T(this.__wbg_ptr) >>> 0
      }
      fWr() {
        this.__wbg_generation !== vr && Jr("WE");
        return GW.hMlR(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (xr.prototype[Symbol.dispose] = xr.prototype.free);
    class Vr {
      __destroy_into_raw() {
        this.__wbg_generation !== vr && Jr("b_");
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Hr.unregister(this), rr
      }
      free() {
        if (this.__wbg_generation !== vr) return void(this.__wbg_ptr = 0);
        const rr = this.__destroy_into_raw();
        GW.llX9(rr, 0)
      }
      attach(rr) {
        this.__wbg_generation !== vr && Jr("b_"), Yr(rr, xr), rr.__wbg_generation !== vr && Jr("WE");
        return 0 !== GW.y3h6(this.__wbg_ptr, rr.__wbg_ptr)
      }
      attached() {
        this.__wbg_generation !== vr && Jr("b_");
        return 0 !== GW.cSyN(this.__wbg_ptr)
      }
      close(rr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Wr = GW.xGt1(this.__wbg_ptr, rr);
        var or = WW(Wr[0], Wr[1]).slice();
        return GW.fPGc(Wr[0], 1 * Wr[1], 1), or
      }
      detach() {
        this.__wbg_generation !== vr && Jr("b_"), GW.YVBO(this.__wbg_ptr)
      }
      wWr() {
        this.__wbg_generation !== vr && Jr("b_");
        return GW.p0Mt(this.__wbg_ptr) >>> 0
      }
      OWr() {
        this.__wbg_generation !== vr && Jr("b_");
        return GW.LCcX(this.__wbg_ptr) >>> 0
      }
      frame(rr) {
        this.__wbg_generation !== vr && Jr("b_");
        return GW.Wb2c(this.__wbg_ptr, rr) >>> 0
      }
      cWr(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("b_");
        const xr = FW(mr, GW.RtB7),
          Vr = tW;
        return GW.d2NI(this.__wbg_ptr, rr, Wr, or, xr, Vr)
      }
      bWr() {
        this.__wbg_generation !== vr && Jr("b_");
        return 0 !== GW.Xwcy(this.__wbg_ptr)
      }
      GWr(rr, Wr) {
        this.__wbg_generation !== vr && Jr("b_");
        const or = FW(Wr, GW.RtB7),
          mr = tW;
        GW.GltV(this.__wbg_ptr, rr, or, mr)
      }
      constructor() {
        const rr = GW.EidI();
        return this.__wbg_ptr = rr, this.__wbg_generation = vr, Hr.register(this, this.__wbg_ptr, this), this
      }
      open(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("b_");
        return 0 !== GW.Kexe(this.__wbg_ptr, rr, Wr, or, mr)
      }
      orbit(rr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Wr = GW.cxdN(this.__wbg_ptr, rr);
        var or = ir(Wr[0], Wr[1]).slice();
        return GW.fPGc(Wr[0], 8 * Wr[1], 8), or
      }
      hWr() {
        this.__wbg_generation !== vr && Jr("b_");
        const rr = GW.TbDO(this.__wbg_ptr);
        var Wr = rW(rr[0], rr[1]).slice();
        return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
      }
      replay(rr) {
        this.__wbg_generation !== vr && Jr("b_");
        return GW.TUnO(this.__wbg_ptr, rr) >>> 0
      }
      resize(rr, Wr, or) {
        this.__wbg_generation !== vr && Jr("b_"), GW.tpOh(this.__wbg_ptr, rr, Wr, or)
      }
      tWr(rr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Wr = FW(rr, GW.RtB7),
          or = tW;
        return 0 !== GW.DNbU(this.__wbg_ptr, Wr, or)
      }
      eWr(rr, Wr, or, mr, xr, Vr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Zr = aW(or, GW.RtB7),
          dr = tW,
          Rr = AW(mr, GW.RtB7, GW.Scib),
          gr = tW,
          Xr = AW(xr, GW.RtB7, GW.Scib),
          nr = tW,
          Sr = aW(Vr, GW.RtB7),
          Er = tW;
        GW.TqtE(this.__wbg_ptr, rr, Wr, Zr, dr, Rr, gr, Xr, nr, Sr, Er)
      }
      vWr(rr, Wr, or, mr, xr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Vr = AW(Wr, GW.RtB7, GW.Scib),
          Zr = tW;
        return GW.i7JI(this.__wbg_ptr, rr, Vr, Zr, or, mr, xr) >>> 0
      }
      MWr(rr) {
        this.__wbg_generation !== vr && Jr("b_"), GW.xSp3(this.__wbg_ptr, rr)
      }
      qWr(rr, Wr, or, mr, xr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Vr = AW(or, GW.RtB7, GW.Scib),
          Zr = tW;
        return GW.mZpx(this.__wbg_ptr, rr, Wr, Vr, Zr, mr, xr) >>> 0
      }
      HWr(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("b_");
        const xr = AW(Wr, GW.RtB7, GW.Scib),
          Vr = tW,
          Zr = AW(or, GW.RtB7, GW.Scib),
          dr = tW,
          Rr = AW(mr, GW.RtB7, GW.Scib),
          gr = tW;
        GW.Bzeb(this.__wbg_ptr, rr, xr, Vr, Zr, dr, Rr, gr)
      }
      uWr(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("b_"), GW.avNb(this.__wbg_ptr, rr, Wr, or, mr)
      }
      TWr(rr, Wr, or, mr, xr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Vr = AW(or, GW.RtB7, GW.Scib),
          Zr = tW,
          dr = AW(mr, GW.RtB7, GW.Scib),
          Rr = tW;
        return GW.RbSB(this.__wbg_ptr, rr, Wr, Vr, Zr, dr, Rr, xr) >>> 0
      }
      IWr(rr, Wr, or, mr) {
        this.__wbg_generation !== vr && Jr("b_");
        const xr = AW(Wr, GW.RtB7, GW.Scib),
          Vr = tW,
          Zr = QW(or, GW.RtB7),
          dr = tW;
        return GW.Y6HS(this.__wbg_ptr, rr, xr, Vr, Zr, dr, mr) >>> 0
      }
      NWr(rr) {
        this.__wbg_generation !== vr && Jr("b_"), Yr(rr, Zr), rr.__wbg_generation !== vr && Jr("Renderer");
        var Wr = rr.__destroy_into_raw();
        return 0 !== GW.mRFF(this.__wbg_ptr, Wr)
      }
      UWr(rr, Wr, or, mr, xr) {
        this.__wbg_generation !== vr && Jr("b_");
        var Vr = KW(rr) ? 0 : lW(rr, GW.RtB7),
          Zr = tW;
        const dr = FW(Wr, GW.RtB7),
          Rr = tW,
          gr = CW(or, GW.RtB7),
          Xr = tW,
          nr = QW(mr, GW.RtB7),
          Sr = tW;
        return 0 !== GW.H16j(this.__wbg_ptr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, xr)
      }
      zWr(rr, Wr) {
        this.__wbg_generation !== vr && Jr("b_");
        return 0 !== GW.LDPF(this.__wbg_ptr, rr, Wr)
      }
      YWr() {
        this.__wbg_generation !== vr && Jr("b_");
        const rr = GW.utdX(this.__wbg_ptr);
        var Wr = rW(rr[0], rr[1]).slice();
        return GW.fPGc(rr[0], 4 * rr[1], 4), Wr
      }
      sWr(rr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Wr = GW.HBHp(this.__wbg_ptr, rr);
        var or = WW(Wr[0], Wr[1]).slice();
        return GW.fPGc(Wr[0], 1 * Wr[1], 1), or
      }
      yWr(rr) {
        this.__wbg_generation !== vr && Jr("b_");
        const Wr = GW.UUQX(this.__wbg_ptr, rr);
        var or = rW(Wr[0], Wr[1]).slice();
        return GW.fPGc(Wr[0], 4 * Wr[1], 4), or
      }
    }
    Symbol.dispose && (Vr.prototype[Symbol.dispose] = Vr.prototype.free);
    class Zr {
      static __wrap(rr) {
        const Wr = Object.create(Zr.prototype);
        return Wr.__wbg_ptr = rr, Wr.__wbg_generation = vr, ur.register(Wr, Wr.__wbg_ptr, Wr), Wr
      }
      __destroy_into_raw() {
        this.__wbg_generation !== vr && Jr("Renderer");
        const rr = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ur.unregister(this), rr
      }
      free() {
        if (this.__wbg_generation !== vr) return void(this.__wbg_ptr = 0);
        const rr = this.__destroy_into_raw();
        GW.apeh(rr, 0)
      }
    }

    function dr(rr, Wr) {
      const or = AW(rr, GW.RtB7, GW.Scib),
        mr = tW,
        xr = GW.FglH(or, mr, Wr);
      if (xr[1]) throw fW(xr[0])
    }

    function Rr() {
      GW.Npx1()
    }

    function gr(rr) {
      return GW.KIu0(rr)
    }

    function Xr() {
      return GW.QGK3()
    }

    function nr() {
      return GW.eR7N() >>> 0
    }

    function Sr(rr) {
      return 0 !== GW.X9PJ(rr)
    }

    function Er(rr) {
      return 0 !== GW.aJ3D(rr)
    }

    function Br(rr) {
      GW.P3bh(rr)
    }

    function Nr() {
      return GW.T1JM() >>> 0
    }

    function Ur() {
      return GW.lbtS() >>> 0
    }

    function zr() {
      return 0 !== GW.plNP()
    }

    function Dr(rr) {
      GW.nFaT(KW(rr) ? 0 : Tr(rr))
    }

    function pr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr) {
      return fW(GW.goFw(Tr(rr), Wr, Tr(or), mr, xr, Vr, Zr, KW(dr) ? 16777215 : dr ? 1 : 0, Rr, KW(gr) ? Number.MAX_SAFE_INTEGER : gr >>> 0, Xr, nr, KW(Sr) ? Number.MAX_SAFE_INTEGER : Sr >>> 0, KW(Er) ? Number.MAX_SAFE_INTEGER : Er >>> 0, KW(Br) ? 16777215 : Br ? 1 : 0, KW(Nr) ? 16777215 : Nr ? 1 : 0, KW(Ur) ? 16777215 : Ur ? 1 : 0, KW(zr) ? 16777215 : zr ? 1 : 0))
    }

    function Kr() {
      return GW.srk1() >>> 0
    }

    function Lr(rr, Wr) {
      GW.n5pZ(rr, Tr(Wr))
    }

    function lr(rr, Wr) {
      GW.VkgK(rr, Tr(Wr))
    }

    function Qr(rr, Wr) {
      GW.f6zC(rr, Tr(Wr))
    }

    function Fr(rr) {
      GW.eh2Q(rr)
    }

    function ar(rr) {
      GW.MvHF(rr)
    }

    function Cr(rr) {
      const Wr = FW(rr, GW.RtB7),
        or = tW;
      return 0 !== GW.yfDT(Wr, or)
    }

    function Ar(rr) {
      GW.WrRO(rr)
    }

    function fr(rr) {
      var Wr = KW(rr) ? 0 : FW(rr, GW.RtB7),
        or = tW;
      const mr = GW.nZdX(Wr, or);
      let xr;
      return 0 !== mr[0] && (xr = jr(mr[0], mr[1]), GW.fPGc(mr[0], 4 * mr[1], 4)), xr
    }

    function wr() {
      const rr = GW.M2fd();
      let Wr;
      return 0 !== rr[0] && (Wr = gW(rr[0], rr[1]), GW.fPGc(rr[0], 1 * rr[1], 1)), Wr
    }

    function Or() {
      const rr = GW.majZ();
      let Wr;
      return 0 !== rr[0] && (Wr = gW(rr[0], rr[1]), GW.fPGc(rr[0], 1 * rr[1], 1)), Wr
    }

    function kr(rr, Wr) {
      const or = GW.ZddL(rr, Wr);
      let mr;
      return 0 !== or[0] && (mr = gW(or[0], or[1]), GW.fPGc(or[0], 1 * or[1], 1)), mr
    }

    function hr() {
      let rr, Wr;
      try {
        const or = GW.QaUg();
        return rr = or[0], Wr = or[1], gW(or[0], or[1])
      } finally {
        GW.fPGc(rr, Wr, 1)
      }
    }

    function cr(rr) {
      GW.Rh3z(Tr(rr))
    }

    function br(rr) {
      const Wr = {
        __proto__: null,
        VABS: function(rr, Wr) {
          return Tr(Error(gW(rr, Wr)))
        },
        rEfj: function(rr) {
          const Wr = UW(rr),
            or = "boolean" === typeof Wr ? Wr : void 0;
          return KW(or) ? 16777215 : or ? 1 : 0
        },
        oh0V: function(rr, Wr) {
          const or = AW(yr(UW(Wr)), GW.RtB7, GW.Scib),
            mr = tW;
          mW().setInt32(rr + 4, mr, !0), mW().setInt32(rr + 0, or, !0)
        },
        RgbF: function(rr) {
          return "function" === typeof UW(rr)
        },
        vvyo: function(rr) {
          const Wr = UW(rr);
          return "object" === typeof Wr && null !== Wr
        },
        Eocz: function(rr) {
          return void 0 === UW(rr)
        },
        WaWd: function(rr, Wr) {
          const or = UW(Wr),
            mr = "number" === typeof or ? or : void 0;
          mW().setFloat64(rr + 8, KW(mr) ? 0 : mr, !0), mW().setInt32(rr + 0, !KW(mr), !0)
        },
        vQ3X: function(rr) {
          throw fW(rr)
        },
        kcE5: function(rr, Wr) {
          const or = UW(Wr),
            mr = "string" === typeof or ? or : void 0;
          var xr = KW(mr) ? 0 : AW(mr, GW.RtB7, GW.Scib),
            Vr = tW;
          mW().setInt32(rr + 4, Vr, !0), mW().setInt32(rr + 0, xr, !0)
        },
        lJ4O: function(rr, Wr) {
          throw new Error(gW(rr, Wr))
        },
        Dvxq: function(rr) {
          UW(rr)._wbg_cb_unref()
        },
        macB: function(rr, Wr) {
          UW(rr).activeTexture(Wr >>> 0)
        },
        S5Go: function(rr, Wr) {
          UW(rr).activeTexture(Wr >>> 0)
        },
        WqdL: function() {
          return zW((function(rr, Wr, or, mr) {
            UW(rr).addEventListener(gW(Wr, or), UW(mr))
          }), arguments)
        },
        IW13: function(rr, Wr, or) {
          UW(rr).attachShader(UW(Wr), UW(or))
        },
        vX5m: function(rr, Wr, or) {
          UW(rr).attachShader(UW(Wr), UW(or))
        },
        utLb: function(rr, Wr, or) {
          UW(rr).beginQuery(Wr >>> 0, UW(or))
        },
        OMIS: function(rr, Wr) {
          UW(rr).beginTransformFeedback(Wr >>> 0)
        },
        OA4f: function(rr, Wr, or, mr) {
          UW(rr).bindBufferBase(Wr >>> 0, or >>> 0, UW(mr))
        },
        AreC: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).bindBufferRange(Wr >>> 0, or >>> 0, UW(mr), xr, Vr)
        },
        KAsX: function(rr, Wr, or) {
          UW(rr).bindBuffer(Wr >>> 0, UW(or))
        },
        Rqlq: function(rr, Wr, or) {
          UW(rr).bindBuffer(Wr >>> 0, UW(or))
        },
        vOd7: function(rr, Wr, or) {
          UW(rr).bindFramebuffer(Wr >>> 0, UW(or))
        },
        TSVl: function(rr, Wr, or) {
          UW(rr).bindFramebuffer(Wr >>> 0, UW(or))
        },
        SK95: function(rr, Wr, or) {
          UW(rr).bindRenderbuffer(Wr >>> 0, UW(or))
        },
        obc0: function(rr, Wr, or) {
          UW(rr).bindRenderbuffer(Wr >>> 0, UW(or))
        },
        K3JI: function(rr, Wr, or) {
          UW(rr).bindSampler(Wr >>> 0, UW(or))
        },
        NsnB: function(rr, Wr, or) {
          UW(rr).bindTexture(Wr >>> 0, UW(or))
        },
        YUKC: function(rr, Wr, or) {
          UW(rr).bindTexture(Wr >>> 0, UW(or))
        },
        KFJU: function(rr, Wr, or) {
          UW(rr).bindTransformFeedback(Wr >>> 0, UW(or))
        },
        roFV: function(rr, Wr) {
          UW(rr).bindVertexArrayOES(UW(Wr))
        },
        GbP1: function(rr, Wr) {
          UW(rr).bindVertexArray(UW(Wr))
        },
        Up8U: function(rr, Wr, or) {
          UW(rr).blendEquationSeparate(Wr >>> 0, or >>> 0)
        },
        YiqW: function(rr, Wr, or) {
          UW(rr).blendEquationSeparate(Wr >>> 0, or >>> 0)
        },
        v8C8: function(rr, Wr, or, mr, xr) {
          UW(rr).blendFuncSeparate(Wr >>> 0, or >>> 0, mr >>> 0, xr >>> 0)
        },
        Poyf: function(rr, Wr, or, mr, xr) {
          UW(rr).blendFuncSeparate(Wr >>> 0, or >>> 0, mr >>> 0, xr >>> 0)
        },
        I4X2: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
          UW(rr).blitFramebuffer(Wr, or, mr, xr, Vr, Zr, dr, Rr, gr >>> 0, Xr >>> 0)
        },
        e8as: function(rr, Wr, or, mr) {
          UW(rr).bufferData(Wr >>> 0, or, mr >>> 0)
        },
        wHgt: function(rr, Wr, or, mr) {
          UW(rr).bufferData(Wr >>> 0, or, mr >>> 0)
        },
        Qhyd: function(rr, Wr, or, mr, xr) {
          UW(rr).bufferSubData(Wr >>> 0, or, WW(mr, xr))
        },
        gbou: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr) {
            return Tr(UW(rr).call(UW(Wr), UW(or), UW(mr), UW(xr), UW(Vr)))
          }), arguments)
        },
        Q0PW: function() {
          return zW((function(rr, Wr, or) {
            return Tr(UW(rr).call(UW(Wr), UW(or)))
          }), arguments)
        },
        LqFb: function(rr) {
          UW(rr).call()
        },
        bUcF: function() {
          return zW((function(rr, Wr) {
            return Tr(UW(rr).call(UW(Wr)))
          }), arguments)
        },
        hORt: function(rr, Wr, or, mr, xr) {
          UW(rr).clearColor(Wr, or, mr, xr)
        },
        wG8R: function(rr, Wr, or, mr, xr) {
          UW(rr).clearColor(Wr, or, mr, xr)
        },
        yl7Y: function(rr, Wr) {
          UW(rr).clearDepth(Wr)
        },
        AIzo: function(rr, Wr) {
          UW(rr).clearDepth(Wr)
        },
        b0Xv: function(rr, Wr, or, mr, xr) {
          UW(rr).clearRect(Wr, or, mr, xr)
        },
        V3d9: function(rr, Wr) {
          UW(rr).clear(Wr >>> 0)
        },
        OZey: function(rr, Wr) {
          UW(rr).clear(Wr >>> 0)
        },
        Ruep: function(rr) {
          UW(rr).close()
        },
        j6Sr: function(rr, Wr, or, mr, xr) {
          UW(rr).colorMask(0 !== Wr, 0 !== or, 0 !== mr, 0 !== xr)
        },
        cpI0: function(rr, Wr, or, mr, xr) {
          UW(rr).colorMask(0 !== Wr, 0 !== or, 0 !== mr, 0 !== xr)
        },
        GIio: function(rr, Wr) {
          UW(rr).compileShader(UW(Wr))
        },
        g8ck: function(rr, Wr) {
          UW(rr).compileShader(UW(Wr))
        },
        Bg19: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).copyBufferSubData(Wr >>> 0, or >>> 0, mr, xr, Vr)
        },
        rmC4: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
          UW(rr).copyTexSubImage2D(Wr >>> 0, or, mr, xr, Vr, Zr, dr, Rr)
        },
        H4CL: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
          UW(rr).copyTexSubImage2D(Wr >>> 0, or, mr, xr, Vr, Zr, dr, Rr)
        },
        Tktt: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
          UW(rr).copyTexSubImage3D(Wr >>> 0, or, mr, xr, Vr, Zr, dr, Rr, gr)
        },
        fdfL: function(rr) {
          const Wr = UW(rr).createBuffer();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        JGMt: function(rr) {
          const Wr = UW(rr).createBuffer();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        p5M9: function() {
          return zW((function(rr, Wr, or) {
            return Tr(UW(rr).createElement(gW(Wr, or)))
          }), arguments)
        },
        rYjM: function(rr) {
          const Wr = UW(rr).createFramebuffer();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        tyhN: function(rr) {
          const Wr = UW(rr).createFramebuffer();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        VA5a: function(rr) {
          const Wr = UW(rr).createProgram();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        BmNQ: function(rr) {
          const Wr = UW(rr).createProgram();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        W537: function(rr) {
          const Wr = UW(rr).createQuery();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        FdYQ: function(rr) {
          const Wr = UW(rr).createRenderbuffer();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        Ej7R: function(rr) {
          const Wr = UW(rr).createRenderbuffer();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        VETR: function(rr) {
          const Wr = UW(rr).createSampler();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        DXkU: function(rr, Wr) {
          const or = UW(rr).createShader(Wr >>> 0);
          return KW(or) ? 0 : Tr(or)
        },
        hYcw: function(rr, Wr) {
          const or = UW(rr).createShader(Wr >>> 0);
          return KW(or) ? 0 : Tr(or)
        },
        Lbql: function(rr) {
          const Wr = UW(rr).createTexture();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        igFg: function(rr) {
          const Wr = UW(rr).createTexture();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        sLvy: function(rr) {
          const Wr = UW(rr).createTransformFeedback();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        DKhI: function(rr) {
          const Wr = UW(rr).createVertexArrayOES();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        r34n: function(rr) {
          const Wr = UW(rr).createVertexArray();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        PmVX: function(rr, Wr) {
          UW(rr).cullFace(Wr >>> 0)
        },
        AJYN: function(rr, Wr) {
          UW(rr).cullFace(Wr >>> 0)
        },
        QZcP: function(rr, Wr) {
          UW(rr).deleteBuffer(UW(Wr))
        },
        btAw: function(rr, Wr) {
          UW(rr).deleteBuffer(UW(Wr))
        },
        CrYk: function(rr, Wr) {
          UW(rr).deleteFramebuffer(UW(Wr))
        },
        skpZ: function(rr, Wr) {
          UW(rr).deleteFramebuffer(UW(Wr))
        },
        udQ8: function(rr, Wr) {
          UW(rr).deleteProgram(UW(Wr))
        },
        oEAQ: function(rr, Wr) {
          UW(rr).deleteProgram(UW(Wr))
        },
        ho1J: function(rr, Wr) {
          UW(rr).deleteQuery(UW(Wr))
        },
        Kz8C: function(rr, Wr) {
          UW(rr).deleteRenderbuffer(UW(Wr))
        },
        B5rV: function(rr, Wr) {
          UW(rr).deleteRenderbuffer(UW(Wr))
        },
        OKvi: function(rr, Wr) {
          UW(rr).deleteSampler(UW(Wr))
        },
        jyBY: function(rr, Wr) {
          UW(rr).deleteShader(UW(Wr))
        },
        ordK: function(rr, Wr) {
          UW(rr).deleteShader(UW(Wr))
        },
        CsEb: function(rr, Wr) {
          UW(rr).deleteSync(UW(Wr))
        },
        eXK8: function(rr, Wr) {
          UW(rr).deleteTexture(UW(Wr))
        },
        XmAi: function(rr, Wr) {
          UW(rr).deleteTexture(UW(Wr))
        },
        SZjG: function(rr, Wr) {
          UW(rr).deleteTransformFeedback(UW(Wr))
        },
        zgTv: function(rr, Wr) {
          UW(rr).deleteVertexArrayOES(UW(Wr))
        },
        VwvA: function(rr, Wr) {
          UW(rr).deleteVertexArray(UW(Wr))
        },
        o4tP: function(rr, Wr) {
          UW(rr).depthFunc(Wr >>> 0)
        },
        tqDP: function(rr, Wr) {
          UW(rr).depthFunc(Wr >>> 0)
        },
        ae0Y: function(rr, Wr) {
          UW(rr).depthMask(0 !== Wr)
        },
        mniM: function(rr, Wr) {
          UW(rr).depthMask(0 !== Wr)
        },
        ozkw: function(rr, Wr, or) {
          UW(rr).depthRange(Wr, or)
        },
        WuqU: function(rr, Wr, or) {
          UW(rr).depthRange(Wr, or)
        },
        isJc: function(rr, Wr, or) {
          UW(rr).detachShader(UW(Wr), UW(or))
        },
        yAi3: function(rr, Wr, or) {
          UW(rr).detachShader(UW(Wr), UW(or))
        },
        edsU: function(rr, Wr) {
          UW(rr).disable(Wr >>> 0)
        },
        e9Di: function(rr, Wr) {
          UW(rr).disable(Wr >>> 0)
        },
        CEQd: function(rr) {
          const Wr = UW(rr).document;
          return KW(Wr) ? 0 : Tr(Wr)
        },
        AhJf: function(rr, Wr, or, mr, xr) {
          UW(rr).drawArraysInstancedANGLE(Wr >>> 0, or, mr, xr)
        },
        lDa5: function(rr, Wr, or, mr, xr) {
          UW(rr).drawArraysInstanced(Wr >>> 0, or, mr, xr)
        },
        mgOn: function(rr, Wr, or, mr) {
          UW(rr).drawArrays(Wr >>> 0, or, mr)
        },
        z9G0: function(rr, Wr, or, mr) {
          UW(rr).drawArrays(Wr >>> 0, or, mr)
        },
        a5WY: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).drawElementsInstancedANGLE(Wr >>> 0, or, mr >>> 0, xr, Vr)
        },
        Gqn7: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).drawElementsInstanced(Wr >>> 0, or, mr >>> 0, xr, Vr)
        },
        Ob8X: function(rr, Wr, or, mr, xr) {
          UW(rr).drawElements(Wr >>> 0, or, mr >>> 0, xr)
        },
        rNyr: function(rr, Wr, or, mr, xr) {
          UW(rr).drawElements(Wr >>> 0, or, mr >>> 0, xr)
        },
        y4gD: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
            UW(rr).drawImage(UW(Wr), or, mr, xr, Vr, Zr, dr, Rr, gr)
          }), arguments)
        },
        Fr9u: function(rr) {
          return UW(rr).drawingBufferHeight
        },
        Nscl: function(rr) {
          return UW(rr).drawingBufferWidth
        },
        JjN2: function(rr, Wr) {
          UW(rr).enableVertexAttribArray(Wr >>> 0)
        },
        SgXY: function(rr, Wr) {
          UW(rr).enableVertexAttribArray(Wr >>> 0)
        },
        OEzn: function(rr, Wr) {
          UW(rr).enable(Wr >>> 0)
        },
        gPl3: function(rr, Wr) {
          UW(rr).enable(Wr >>> 0)
        },
        jb5p: function(rr, Wr) {
          UW(rr).endQuery(Wr >>> 0)
        },
        W7uT: function(rr) {
          UW(rr).endTransformFeedback()
        },
        Ds8G: function(rr) {
          console.error(UW(rr))
        },
        J6H9: function(rr, Wr) {
          console.error(gW(rr, Wr))
        },
        xC4d: function(rr, Wr, or) {
          const mr = UW(rr).fenceSync(Wr >>> 0, or >>> 0);
          return KW(mr) ? 0 : Tr(mr)
        },
        qqkT: function(rr) {
          UW(rr).flush()
        },
        vnl6: function(rr) {
          UW(rr).flush()
        },
        l1Uh: function(rr, Wr, or, mr, xr) {
          UW(rr).framebufferRenderbuffer(Wr >>> 0, or >>> 0, mr >>> 0, UW(xr))
        },
        RipP: function(rr, Wr, or, mr, xr) {
          UW(rr).framebufferRenderbuffer(Wr >>> 0, or >>> 0, mr >>> 0, UW(xr))
        },
        Ed1o: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).framebufferTexture2D(Wr >>> 0, or >>> 0, mr >>> 0, UW(xr), Vr)
        },
        EQa8: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).framebufferTexture2D(Wr >>> 0, or >>> 0, mr >>> 0, UW(xr), Vr)
        },
        M7ch: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).framebufferTextureLayer(Wr >>> 0, or >>> 0, UW(mr), xr, Vr)
        },
        dd9L: function(rr, Wr) {
          UW(rr).frontFace(Wr >>> 0)
        },
        tSMc: function(rr, Wr) {
          UW(rr).frontFace(Wr >>> 0)
        },
        ptYk: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
            return UW(rr).gameCall(Wr >>> 0, or, mr, xr, Vr, Zr, dr, Rr, gr)
          }), arguments)
        },
        UZO9: function(rr, Wr) {
          UW(rr).generateMipmap(Wr >>> 0)
        },
        uaBu: function(rr, Wr) {
          UW(rr).generateMipmap(Wr >>> 0)
        },
        X27e: function() {
          return zW((function(rr, Wr, or, mr) {
            return Tr(UW(rr).getActiveUniformBlockParameter(UW(Wr), or >>> 0, mr >>> 0))
          }), arguments)
        },
        fl0G: function(rr, Wr, or, mr) {
          UW(rr).getBufferSubData(Wr >>> 0, or, UW(mr))
        },
        DJTx: function() {
          return zW((function(rr, Wr, or, mr) {
            const xr = UW(rr).getContext(gW(Wr, or), UW(mr));
            return KW(xr) ? 0 : Tr(xr)
          }), arguments)
        },
        oiAe: function() {
          return zW((function(rr, Wr, or, mr) {
            const xr = UW(rr).getContext(gW(Wr, or), UW(mr));
            return KW(xr) ? 0 : Tr(xr)
          }), arguments)
        },
        dfOS: function() {
          return zW((function(rr, Wr, or) {
            const mr = UW(rr).getContext(gW(Wr, or));
            return KW(mr) ? 0 : Tr(mr)
          }), arguments)
        },
        cYmJ: function(rr) {
          return UW(rr).getError()
        },
        zV6m: function(rr) {
          return UW(rr).getError()
        },
        CP61: function() {
          return zW((function(rr, Wr, or) {
            const mr = UW(rr).getExtension(gW(Wr, or));
            return KW(mr) ? 0 : Tr(mr)
          }), arguments)
        },
        NRc4: function() {
          return zW((function(rr, Wr, or, mr) {
            const xr = UW(Wr).getItem(gW(or, mr));
            var Vr = KW(xr) ? 0 : AW(xr, GW.RtB7, GW.Scib),
              Zr = tW;
            mW().setInt32(rr + 4, Zr, !0), mW().setInt32(rr + 0, Vr, !0)
          }), arguments)
        },
        tyOs: function() {
          return zW((function(rr, Wr) {
            return Tr(UW(rr).getParameter(Wr >>> 0))
          }), arguments)
        },
        xQdq: function() {
          return zW((function(rr, Wr) {
            return Tr(UW(rr).getParameter(Wr >>> 0))
          }), arguments)
        },
        rvq9: function(rr, Wr, or) {
          const mr = UW(Wr).getProgramInfoLog(UW(or));
          var xr = KW(mr) ? 0 : AW(mr, GW.RtB7, GW.Scib),
            Vr = tW;
          mW().setInt32(rr + 4, Vr, !0), mW().setInt32(rr + 0, xr, !0)
        },
        CajT: function(rr, Wr, or) {
          const mr = UW(Wr).getProgramInfoLog(UW(or));
          var xr = KW(mr) ? 0 : AW(mr, GW.RtB7, GW.Scib),
            Vr = tW;
          mW().setInt32(rr + 4, Vr, !0), mW().setInt32(rr + 0, xr, !0)
        },
        s4aQ: function(rr, Wr, or) {
          return Tr(UW(rr).getProgramParameter(UW(Wr), or >>> 0))
        },
        QhNA: function(rr, Wr, or) {
          return Tr(UW(rr).getProgramParameter(UW(Wr), or >>> 0))
        },
        EZjB: function() {
          return zW((function(rr, Wr, or, mr) {
            const xr = AW(UW(Wr).getPropertyValue(gW(or, mr)), GW.RtB7, GW.Scib),
              Vr = tW;
            mW().setInt32(rr + 4, Vr, !0), mW().setInt32(rr + 0, xr, !0)
          }), arguments)
        },
        K2xX: function(rr, Wr, or) {
          return Tr(UW(rr).getQueryParameter(UW(Wr), or >>> 0))
        },
        ZmZt: function(rr, Wr, or) {
          const mr = UW(Wr).getShaderInfoLog(UW(or));
          var xr = KW(mr) ? 0 : AW(mr, GW.RtB7, GW.Scib),
            Vr = tW;
          mW().setInt32(rr + 4, Vr, !0), mW().setInt32(rr + 0, xr, !0)
        },
        L0CT: function(rr, Wr, or) {
          const mr = UW(Wr).getShaderInfoLog(UW(or));
          var xr = KW(mr) ? 0 : AW(mr, GW.RtB7, GW.Scib),
            Vr = tW;
          mW().setInt32(rr + 4, Vr, !0), mW().setInt32(rr + 0, xr, !0)
        },
        fgXK: function(rr) {
          const Wr = UW(rr).getSupportedExtensions();
          return KW(Wr) ? 0 : Tr(Wr)
        },
        G8Wn: function(rr, Wr, or) {
          return Tr(UW(rr).getSyncParameter(UW(Wr), or >>> 0))
        },
        uKnP: function(rr, Wr, or, mr) {
          return UW(rr).getUniformBlockIndex(UW(Wr), gW(or, mr))
        },
        e5RN: function(rr, Wr, or, mr) {
          const xr = UW(rr).getUniformLocation(UW(Wr), gW(or, mr));
          return KW(xr) ? 0 : Tr(xr)
        },
        sepx: function(rr, Wr, or, mr) {
          const xr = UW(rr).getUniformLocation(UW(Wr), gW(or, mr));
          return KW(xr) ? 0 : Tr(xr)
        },
        scri: function() {
          return zW((function(rr, Wr) {
            return Tr(Reflect.get(UW(rr), UW(Wr)))
          }), arguments)
        },
        mJHb: function(rr, Wr) {
          return Tr(UW(rr)[Wr >>> 0])
        },
        DVzU: function(rr, Wr, or, mr) {
          const xr = UW(Wr).get(gW(or, mr));
          var Vr = KW(xr) ? 0 : AW(xr, GW.RtB7, GW.Scib),
            Zr = tW;
          mW().setInt32(rr + 4, Zr, !0), mW().setInt32(rr + 0, Vr, !0)
        },
        OeQ9: function(rr, Wr) {
          return Tr(UW(rr)[Wr >>> 0])
        },
        REZy: function() {
          return zW((function(rr, Wr) {
            return Reflect.has(UW(rr), UW(Wr))
          }), arguments)
        },
        H0i5: function(rr) {
          return UW(rr).height
        },
        pWVn: function(rr) {
          return UW(rr).height
        },
        Oep0: function(rr) {
          return UW(rr).height
        },
        z0Iw: function(rr) {
          console.info(UW(rr))
        },
        UFcy: function(rr) {
          let Wr;
          try {
            Wr = UW(rr) instanceof CanvasRenderingContext2D
          } catch (or) {
            Wr = !1
          }
          return Wr
        },
        owCH: function(rr) {
          let Wr;
          try {
            Wr = UW(rr) instanceof Error
          } catch (or) {
            Wr = !1
          }
          return Wr
        },
        E99O: function(rr) {
          let Wr;
          try {
            Wr = UW(rr) instanceof HTMLCanvasElement
          } catch (or) {
            Wr = !1
          }
          return Wr
        },
        hT9M: function(rr) {
          let Wr;
          try {
            Wr = UW(rr) instanceof ImageBitmap
          } catch (or) {
            Wr = !1
          }
          return Wr
        },
        K4fH: function(rr) {
          let Wr;
          try {
            Wr = UW(rr) instanceof OffscreenCanvas
          } catch (or) {
            Wr = !1
          }
          return Wr
        },
        gV6i: function(rr) {
          let Wr;
          try {
            Wr = UW(rr) instanceof Performance
          } catch (or) {
            Wr = !1
          }
          return Wr
        },
        lOZH: function(rr) {
          let Wr;
          try {
            Wr = UW(rr) instanceof WebGL2RenderingContext
          } catch (or) {
            Wr = !1
          }
          return Wr
        },
        iahw: function(rr) {
          let Wr;
          try {
            Wr = UW(rr) instanceof Window
          } catch (or) {
            Wr = !1
          }
          return Wr
        },
        rF88: function() {
          return zW((function(rr, Wr, or) {
            UW(rr).invalidateFramebuffer(Wr >>> 0, UW(or))
          }), arguments)
        },
        gziC: function(rr) {
          return Array.isArray(UW(rr))
        },
        KogW: function(rr) {
          return UW(rr).isContextLost()
        },
        DIGk: function(rr) {
          return UW(rr).length
        },
        bEP1: function(rr) {
          return UW(rr).length
        },
        mi7d: function(rr, Wr) {
          UW(rr).linkProgram(UW(Wr))
        },
        Yt7i: function(rr, Wr) {
          UW(rr).linkProgram(UW(Wr))
        },
        lGgt: function() {
          return zW((function(rr) {
            const Wr = UW(rr).localStorage;
            return KW(Wr) ? 0 : Tr(Wr)
          }), arguments)
        },
        v6GV: function(rr) {
          return Tr(UW(rr).location)
        },
        mWYj: function(rr) {
          UW(rr).loseContext()
        },
        yAow: function(rr) {
          return Tr(UW(rr).message)
        },
        mGTK: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
          UW(rr).multiDrawArraysWEBGL(Wr >>> 0, Pr(or, mr), xr >>> 0, Pr(Vr, Zr), dr >>> 0, Rr)
        },
        lKOE: function(rr) {
          return Tr(UW(rr).name)
        },
        D1qS: function(rr, Wr) {
          return Tr(new Error(gW(rr, Wr)))
        },
        WK0z: function() {
          return Tr(new Object)
        },
        MuYg: function() {
          return zW((function(rr, Wr) {
            return Tr(new OffscreenCanvas(rr >>> 0, Wr >>> 0))
          }), arguments)
        },
        K0IG: function() {
          return Tr(new Array)
        },
        a53S: function(rr, Wr) {
          return Tr(new Uint8Array(WW(rr, Wr)))
        },
        Sdtp: function(rr, Wr) {
          try {
            var or = {
              a: rr,
              b: Wr
            };
            const mr = new Promise(((rr, Wr) => {
              const mr = or.a;
              or.a = 0;
              try {
                return function(rr, Wr, or, mr) {
                  GW.vccc(rr, Wr, Tr(or), Tr(mr))
                }(mr, or.b, rr, Wr)
              } finally {
                or.a = mr
              }
            }));
            return Tr(mr)
          } finally {
            or.a = 0
          }
        },
        q8WF: function() {
          return zW((function(rr, Wr) {
            return Tr(new URLSearchParams(gW(rr, Wr)))
          }), arguments)
        },
        I4C4: function() {
          return performance.now()
        },
        uI3p: function(rr) {
          return Performance.prototype.now.call(UW(rr))
        },
        uQGL: function() {
          return Date.now()
        },
        ZKdA: function() {
          return Date.now()
        },
        mOfW: function(rr, Wr, or) {
          UW(rr).pixelStorei(Wr >>> 0, or)
        },
        fJm6: function(rr, Wr, or) {
          UW(rr).pixelStorei(Wr >>> 0, or)
        },
        N2om: function(rr, Wr, or) {
          UW(rr).polygonOffset(Wr, or)
        },
        h99C: function(rr, Wr, or) {
          UW(rr).polygonOffset(Wr, or)
        },
        lnH1: function(rr) {
          UW(rr).preventDefault()
        },
        Jec0: function(rr, Wr, or, mr) {
          return UW(rr).probe(Wr >>> 0, or >>> 0, mr >>> 0)
        },
        FamM: function(rr, Wr, or) {
          Uint8Array.prototype.set.call(WW(rr, Wr), UW(or))
        },
        Kqfs: function(rr, Wr) {
          return UW(rr).push(UW(Wr))
        },
        mZEL: function(rr) {
          return Tr(UW(rr).queueMicrotask)
        },
        ZsU8: function(rr) {
          queueMicrotask(UW(rr))
        },
        iGbw: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr) {
            UW(rr).readPixels(Wr, or, mr, xr, Vr >>> 0, Zr >>> 0, UW(dr))
          }), arguments)
        },
        SlmR: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr) {
            UW(rr).readPixels(Wr, or, mr, xr, Vr >>> 0, Zr >>> 0, UW(dr))
          }), arguments)
        },
        wsgE: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr) {
            UW(rr).readPixels(Wr, or, mr, xr, Vr >>> 0, Zr >>> 0, dr)
          }), arguments)
        },
        OzqY: function() {
          return zW((function(rr, Wr, or, mr) {
            UW(rr).removeEventListener(gW(Wr, or), UW(mr))
          }), arguments)
        },
        I69y: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).renderbufferStorageMultisample(Wr >>> 0, or, mr >>> 0, xr, Vr)
        },
        y5Rh: function(rr, Wr, or, mr, xr) {
          UW(rr).renderbufferStorage(Wr >>> 0, or >>> 0, mr, xr)
        },
        XtET: function(rr, Wr, or, mr, xr) {
          UW(rr).renderbufferStorage(Wr >>> 0, or >>> 0, mr, xr)
        },
        GXkp: function(rr) {
          return Tr(Zr.__wrap(rr))
        },
        xFmU: function(rr) {
          return Tr(Promise.resolve(UW(rr)))
        },
        yURT: function(rr) {
          UW(rr).restoreContext()
        },
        FktG: function(rr, Wr, or, mr) {
          UW(rr).samplerParameterf(UW(Wr), or >>> 0, mr)
        },
        kjcO: function(rr, Wr, or, mr) {
          UW(rr).samplerParameteri(UW(Wr), or >>> 0, mr)
        },
        rgPA: function() {
          return zW((function(rr, Wr) {
            const or = AW(UW(Wr).search, GW.RtB7, GW.Scib),
              mr = tW;
            mW().setInt32(rr + 4, mr, !0), mW().setInt32(rr + 0, or, !0)
          }), arguments)
        },
        VG6s: function() {
          return zW((function(rr, Wr, or) {
            return UW(rr).setTimeout(UW(Wr), or)
          }), arguments)
        },
        Fwqd: function() {
          return zW((function(rr, Wr, or) {
            return Reflect.set(UW(rr), UW(Wr), UW(or))
          }), arguments)
        },
        jHkZ: function(rr, Wr) {
          UW(rr).alpha = 0 !== Wr
        },
        mcjI: function(rr, Wr) {
          UW(rr).antialias = 0 !== Wr
        },
        Yjl2: function(rr, Wr) {
          UW(rr).depth = 0 !== Wr
        },
        AKF9: function(rr, Wr) {
          UW(rr).height = Wr >>> 0
        },
        v0Mv: function(rr, Wr) {
          UW(rr).height = Wr >>> 0
        },
        tbOC: function(rr, Wr) {
          UW(rr).powerPreference = Ir[Wr]
        },
        SYSf: function(rr, Wr) {
          UW(rr).premultipliedAlpha = 0 !== Wr
        },
        Gj73: function(rr, Wr) {
          UW(rr).preserveDrawingBuffer = 0 !== Wr
        },
        jR2x: function(rr, Wr) {
          UW(rr).stencil = 0 !== Wr
        },
        c0WO: function(rr, Wr) {
          UW(rr).width = Wr >>> 0
        },
        bNMy: function(rr, Wr) {
          UW(rr).width = Wr >>> 0
        },
        Cqx2: function(rr, Wr, or, mr) {
          UW(rr).shaderSource(UW(Wr), gW(or, mr))
        },
        Xt5c: function(rr, Wr, or, mr) {
          UW(rr).shaderSource(UW(Wr), gW(or, mr))
        },
        LRNI: function() {
          const rr = "undefined" === typeof global ? null : global;
          return KW(rr) ? 0 : Tr(rr)
        },
        B1LJ: function() {
          const rr = "undefined" === typeof globalThis ? null : globalThis;
          return KW(rr) ? 0 : Tr(rr)
        },
        MdJA: function() {
          const rr = "undefined" === typeof self ? null : self;
          return KW(rr) ? 0 : Tr(rr)
        },
        xmjC: function() {
          const rr = "undefined" === typeof window ? null : window;
          return KW(rr) ? 0 : Tr(rr)
        },
        avzV: function(rr) {
          return Tr(UW(rr).style)
        },
        HZjO: function(rr, Wr, or) {
          return Tr(UW(rr).subarray(Wr >>> 0, or >>> 0))
        },
        R2dk: function(rr, Wr, or, mr) {
          UW(rr).texParameterf(Wr >>> 0, or >>> 0, mr)
        },
        QU5H: function(rr, Wr, or, mr) {
          UW(rr).texParameterf(Wr >>> 0, or >>> 0, mr)
        },
        Go9M: function(rr, Wr, or, mr) {
          UW(rr).texParameteri(Wr >>> 0, or >>> 0, mr)
        },
        ovio: function(rr, Wr, or, mr) {
          UW(rr).texParameteri(Wr >>> 0, or >>> 0, mr)
        },
        FSX1: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).texStorage2D(Wr >>> 0, or, mr >>> 0, xr, Vr)
        },
        gdGf: function(rr, Wr, or, mr, xr, Vr, Zr) {
          UW(rr).texStorage3D(Wr >>> 0, or, mr >>> 0, xr, Vr, Zr)
        },
        K5gU: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
            UW(rr).texSubImage2D(Wr >>> 0, or, mr, xr, Vr, Zr, dr >>> 0, Rr >>> 0, UW(gr))
          }), arguments)
        },
        Sd99: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
            UW(rr).texSubImage2D(Wr >>> 0, or, mr, xr, Vr, Zr, dr >>> 0, Rr >>> 0, UW(gr))
          }), arguments)
        },
        F8si: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
            UW(rr).texSubImage2D(Wr >>> 0, or, mr, xr, Vr, Zr, dr >>> 0, Rr >>> 0, UW(gr))
          }), arguments)
        },
        ozbx: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
            UW(rr).texSubImage2D(Wr >>> 0, or, mr, xr, Vr, Zr, dr >>> 0, Rr >>> 0, UW(gr))
          }), arguments)
        },
        iocQ: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr) {
            UW(rr).texSubImage3D(Wr >>> 0, or, mr, xr, Vr, Zr, dr, Rr, gr >>> 0, Xr >>> 0, UW(nr))
          }), arguments)
        },
        UfCY: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr) {
            UW(rr).texSubImage3D(Wr >>> 0, or, mr, xr, Vr, Zr, dr, Rr, gr >>> 0, Xr >>> 0, UW(nr))
          }), arguments)
        },
        X27B: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr) {
            UW(rr).texSubImage3D(Wr >>> 0, or, mr, xr, Vr, Zr, dr, Rr, gr >>> 0, Xr >>> 0, UW(nr))
          }), arguments)
        },
        O9xc: function() {
          return zW((function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr) {
            UW(rr).texSubImage3D(Wr >>> 0, or, mr, xr, Vr, Zr, dr, Rr, gr >>> 0, Xr >>> 0, UW(nr))
          }), arguments)
        },
        axxQ: function(rr, Wr) {
          return Tr(UW(rr).then(UW(Wr)))
        },
        sRk6: function(rr, Wr, or, mr) {
          UW(rr).transformFeedbackVaryings(UW(Wr), UW(or), mr >>> 0)
        },
        ubhT: function(rr, Wr, or) {
          UW(rr).uniform1f(UW(Wr), or)
        },
        WZ9t: function(rr, Wr, or) {
          UW(rr).uniform1f(UW(Wr), or)
        },
        W8x0: function(rr, Wr, or) {
          UW(rr).uniform1i(UW(Wr), or)
        },
        gKly: function(rr, Wr, or) {
          UW(rr).uniform1i(UW(Wr), or)
        },
        c7dU: function(rr, Wr, or) {
          UW(rr).uniform1ui(UW(Wr), or >>> 0)
        },
        Azw1: function(rr, Wr, or, mr) {
          UW(rr).uniform2f(UW(Wr), or, mr)
        },
        O4Jc: function(rr, Wr, or, mr) {
          UW(rr).uniform2f(UW(Wr), or, mr)
        },
        pNfy: function(rr, Wr, or, mr) {
          UW(rr).uniformBlockBinding(UW(Wr), or >>> 0, mr >>> 0)
        },
        LzGM: function(rr, Wr) {
          UW(rr).useProgram(UW(Wr))
        },
        sbaw: function(rr, Wr) {
          UW(rr).useProgram(UW(Wr))
        },
        pzsB: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).vertexAttrib4f(Wr >>> 0, or, mr, xr, Vr)
        },
        Lv2Z: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).vertexAttrib4f(Wr >>> 0, or, mr, xr, Vr)
        },
        JtbC: function(rr, Wr, or) {
          UW(rr).vertexAttribDivisorANGLE(Wr >>> 0, or >>> 0)
        },
        ZeZ4: function(rr, Wr, or) {
          UW(rr).vertexAttribDivisor(Wr >>> 0, or >>> 0)
        },
        vIPO: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).vertexAttribI4i(Wr >>> 0, or, mr, xr, Vr)
        },
        KO1k: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).vertexAttribI4ui(Wr >>> 0, or >>> 0, mr >>> 0, xr >>> 0, Vr >>> 0)
        },
        fNA4: function(rr, Wr, or, mr, xr, Vr) {
          UW(rr).vertexAttribIPointer(Wr >>> 0, or, mr >>> 0, xr, Vr)
        },
        z6xo: function(rr, Wr, or, mr, xr, Vr, Zr) {
          UW(rr).vertexAttribPointer(Wr >>> 0, or, mr >>> 0, 0 !== xr, Vr, Zr)
        },
        roCa: function(rr, Wr, or, mr, xr, Vr, Zr) {
          UW(rr).vertexAttribPointer(Wr >>> 0, or, mr >>> 0, 0 !== xr, Vr, Zr)
        },
        cCNW: function(rr, Wr, or, mr, xr) {
          UW(rr).viewport(Wr, or, mr, xr)
        },
        F2CH: function(rr, Wr, or, mr, xr) {
          UW(rr).viewport(Wr, or, mr, xr)
        },
        IJi0: function(rr, Wr) {
          console.warn(gW(rr, Wr))
        },
        IRCN: function(rr) {
          return UW(rr).width
        },
        zOtz: function(rr) {
          return UW(rr).width
        },
        c5vF: function(rr) {
          return UW(rr).width
        },
        qiad: function(rr, Wr) {
          return Tr(LW(rr, Wr, er))
        },
        vtor: function(rr, Wr) {
          return Tr(LW(rr, Wr, tr))
        },
        BpoG: function(rr, Wr) {
          return Tr(LW(rr, Wr, Gr))
        },
        lA8z: function(rr) {
          return Tr(rr)
        },
        ZOML: function(rr, Wr) {
          var or, mr;
          return Tr((or = rr, mr = Wr, or >>>= 0, (null !== xW && 0 !== xW.byteLength || (xW = new Float32Array(GW.memory.buffer)), xW).subarray(or / 4, or / 4 + mr)))
        },
        IdvS: function(rr, Wr) {
          var or, mr;
          return Tr((or = rr, mr = Wr, or >>>= 0, (null !== dW && 0 !== dW.byteLength || (dW = new Int16Array(GW.memory.buffer)), dW).subarray(or / 2, or / 2 + mr)))
        },
        oFvF: function(rr, Wr) {
          return Tr(Pr(rr, Wr))
        },
        blmO: function(rr, Wr) {
          var or, mr;
          return Tr((or = rr, mr = Wr, or >>>= 0, nW().subarray(or / 2, or / 2 + mr)))
        },
        YnkX: function(rr, Wr) {
          return Tr(rW(rr, Wr))
        },
        rmB3: function(rr, Wr) {
          return Tr(WW(rr, Wr))
        },
        XoGc: function(rr, Wr) {
          return Tr(gW(rr, Wr))
        },
        RyZ2: function(rr) {
          return Tr(UW(rr))
        },
        kXLQ: function(rr) {
          fW(rr)
        },
        OAay: rr || new WebAssembly.Memory({
          initial: 128,
          maximum: 14648
        })
      };
      return {
        __proto__: null,
        aZxq: Wr
      }
    }

    function Gr(rr, Wr) {
      GW.UcLf(rr, Wr)
    }

    function tr(rr, Wr, or) {
      GW.x6i0(rr, Wr, Tr(or))
    }

    function er(rr, Wr, or) {
      const mr = GW.TylW(rr, Wr, Tr(or));
      if (mr[1]) throw fW(mr[0])
    }
    Symbol.dispose && (Zr.prototype[Symbol.dispose] = Zr.prototype.free);
    const Ir = ["default", "low-power", "high-performance"];
    let vr = 0;

    function Mr(rr) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const Wr = vr;
      return new FinalizationRegistry((or => {
        Wr === vr && void 0 !== GW && rr(or)
      }))
    }

    function Jr(rr) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_webgl's ${rr} was used after its instance was recycled (__wbg_reset)`)
    }
    let qr = Mr((rr => GW.f9EJ(rr, 1))),
      Hr = Mr((rr => GW.llX9(rr, 1))),
      ur = Mr((rr => GW.apeh(rr, 1)));

    function Tr(rr) {
      pW === DW.length && DW.push(DW.length + 1);
      const Wr = pW;
      return pW = DW[Wr], DW[Wr] = rr, Wr
    }

    function Yr(rr, Wr) {
      if (!(rr instanceof Wr)) throw new Error(`expected instance of ${Wr.name}`)
    }
    let sr = Mr((rr => GW.jui3(rr.a, rr.b)));

    function yr(rr) {
      const Wr = typeof rr;
      if ("number" == Wr || "boolean" == Wr || null == rr) return `${rr}`;
      if ("string" == Wr) return `"${rr}"`;
      if ("symbol" == Wr) {
        const Wr = rr.description;
        return null == Wr ? "Symbol" : `Symbol(${Wr})`
      }
      if ("function" == Wr) {
        const Wr = rr.name;
        return "string" == typeof Wr && Wr.length > 0 ? `Function(${Wr})` : "Function"
      }
      if (Array.isArray(rr)) {
        const Wr = rr.length;
        let or = "[";
        Wr > 0 && (or += yr(rr[0]));
        for (let mr = 1; mr < Wr; mr++) or += ", " + yr(rr[mr]);
        return or += "]", or
      }
      const or = /\[object ([^\]]+)\]/.exec(toString.call(rr));
      let mr;
      if (!(or && or.length > 1)) return toString.call(rr);
      if (mr = or[1], "Object" == mr) try {
        return "Object(" + JSON.stringify(rr) + ")"
      } catch (xr) {
        return "Object"
      }
      return rr instanceof Error ? `${rr.name}: ${rr.message}\n${rr.stack}` : mr
    }

    function ir(rr, Wr) {
      return rr >>>= 0, ZW().subarray(rr / 8, rr / 8 + Wr)
    }

    function Pr(rr, Wr) {
      return rr >>>= 0,
        function() {
          null !== RW && 0 !== RW.byteLength || (RW = new Int32Array(GW.memory.buffer));
          return RW
        }().subarray(rr / 4, rr / 4 + Wr)
    }

    function jr(rr, Wr) {
      rr >>>= 0;
      const or = mW(),
        mr = [];
      for (let xr = rr; xr < rr + 4 * Wr; xr += 4) mr.push(fW(or.getUint32(xr, !0)));
      return mr
    }

    function rW(rr, Wr) {
      return rr >>>= 0, EW().subarray(rr / 4, rr / 4 + Wr)
    }

    function WW(rr, Wr) {
      return rr >>>= 0, NW().subarray(rr / 1, rr / 1 + Wr)
    }
    let oW = null;

    function mW() {
      return null !== oW && oW.buffer === GW.memory.buffer || (oW = new DataView(GW.memory.buffer)), oW
    }
    let xW = null;
    let VW = null;

    function ZW() {
      return null !== VW && 0 !== VW.byteLength || (VW = new Float64Array(GW.memory.buffer)), VW
    }
    let dW = null;
    let RW = null;

    function gW(rr, Wr) {
      return function(rr, Wr) {
        kW += Wr, kW >= OW && (wW = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wW.decode(), kW = Wr);
        return wW.decode(NW().subarray(rr, rr + Wr))
      }(rr >>> 0, Wr)
    }
    let XW = null;

    function nW() {
      return null !== XW && 0 !== XW.byteLength || (XW = new Uint16Array(GW.memory.buffer)), XW
    }
    let SW = null;

    function EW() {
      return null !== SW && 0 !== SW.byteLength || (SW = new Uint32Array(GW.memory.buffer)), SW
    }
    let BW = null;

    function NW() {
      return null !== BW && 0 !== BW.byteLength || (BW = new Uint8Array(GW.memory.buffer)), BW
    }

    function UW(rr) {
      return DW[rr]
    }

    function zW(rr, Wr) {
      try {
        return rr.apply(this, Wr)
      } catch (or) {
        GW.ES6I(Tr(or))
      }
    }
    let DW = new Array(1024).fill(void 0);
    DW.push(void 0, null, !0, !1);
    let pW = DW.length;

    function KW(rr) {
      return void 0 === rr || null === rr
    }

    function LW(rr, Wr, or) {
      const mr = {
          a: rr,
          b: Wr,
          cnt: 1
        },
        xr = vr,
        Vr = function() {
          if (xr !== vr) return;
          mr.cnt++;
          const rr = mr.a;
          mr.a = 0;
          try {
            for (var Wr = arguments.length, Zr = new Array(Wr), dr = 0; dr < Wr; dr++) Zr[dr] = arguments[dr];
            return or(rr, mr.b, ...Zr)
          } finally {
            mr.a = rr, Vr._wbg_cb_unref()
          }
        };
      return Vr._wbg_cb_unref = () => {
        xr === vr && 0 === --mr.cnt && (GW.jui3(mr.a, mr.b), mr.a = 0, sr.unregister(mr))
      }, sr.register(Vr, mr, mr), Vr
    }

    function lW(rr, Wr) {
      const or = Wr(2 * rr.length, 2) >>> 0;
      return nW().set(rr, or / 2), tW = rr.length, or
    }

    function QW(rr, Wr) {
      const or = Wr(4 * rr.length, 4) >>> 0;
      return EW().set(rr, or / 4), tW = rr.length, or
    }

    function FW(rr, Wr) {
      const or = Wr(1 * rr.length, 1) >>> 0;
      return NW().set(rr, or / 1), tW = rr.length, or
    }

    function aW(rr, Wr) {
      const or = Wr(8 * rr.length, 8) >>> 0;
      return ZW().set(rr, or / 8), tW = rr.length, or
    }

    function CW(rr, Wr) {
      const or = Wr(4 * rr.length, 4) >>> 0,
        mr = mW();
      for (let xr = 0; xr < rr.length; xr++) mr.setUint32(or + 4 * xr, Tr(rr[xr]), !0);
      return tW = rr.length, or
    }

    function AW(rr, Wr, or) {
      if (void 0 === or) {
        const or = hW.encode(rr),
          mr = Wr(or.length, 1) >>> 0;
        return NW().subarray(mr, mr + or.length).set(or), tW = or.length, mr
      }
      let mr = rr.length,
        xr = Wr(mr, 1) >>> 0;
      const Vr = NW();
      let Zr = 0;
      for (; Zr < mr; Zr++) {
        const Wr = rr.charCodeAt(Zr);
        if (Wr > 127) break;
        Vr[xr + Zr] = Wr
      }
      if (Zr !== mr) {
        0 !== Zr && (rr = rr.slice(Zr)), xr = or(xr, mr, mr = Zr + 3 * rr.length, 1) >>> 0;
        const Wr = NW().subarray(xr + Zr, xr + mr);
        Zr += hW.encodeInto(rr, Wr).written, xr = or(xr, mr, Zr, 1) >>> 0
      }
      return tW = Zr, xr
    }

    function fW(rr) {
      const Wr = UW(rr);
      return function(rr) {
        rr < 1028 || (DW[rr] = pW, pW = rr)
      }(rr), Wr
    }
    let wW = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    wW.decode();
    const OW = 2146435072;
    let kW = 0;
    const hW = new TextEncoder;
    "encodeInto" in hW || (hW.encodeInto = function(rr, Wr) {
      const or = hW.encode(rr);
      return Wr.set(or), {
        read: rr.length,
        written: or.length
      }
    });
    let cW, bW, GW, tW = 0;

    function eW(rr, Wr) {
      return bW = rr, GW = rr.exports, cW = Wr, oW = null, xW = null, VW = null, dW = null, RW = null, XW = null, SW = null, BW = null, GW.wZDt(), GW
    }

    function IW(rr, Wr) {
      if (void 0 !== GW) return GW;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module: rr,
        memory: Wr
      } = rr) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const or = br(Wr);
      rr instanceof WebAssembly.Module || (rr = new WebAssembly.Module(rr));
      return eW(new WebAssembly.Instance(rr, or), rr)
    }
    async function vW(rr, Wr) {
      if (void 0 !== GW) return GW;
      void 0 !== rr && (Object.getPrototypeOf(rr) === Object.prototype ? ({
        module_or_path: rr,
        memory: Wr
      } = rr) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const or = br(Wr);
      ("string" === typeof rr || "function" === typeof Request && rr instanceof Request || "function" === typeof URL && rr instanceof URL) && (rr = fetch(rr));
      const {
        instance: mr,
        module: xr
      } = await async function(rr, Wr) {
        if ("function" === typeof Response && rr instanceof Response) {
          if (!rr.ok) throw new Error(`failed to fetch Wasm: ${rr.status} ${rr.statusText} fetching '${rr.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(rr, Wr)
          } catch (or) {
            if (! function(rr) {
                switch (rr) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(rr.type) || "application/wasm" === rr.headers.get("Content-Type")) throw or;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", or)
          }
          const mr = await rr.arrayBuffer();
          return await WebAssembly.instantiate(mr, Wr)
        } {
          const or = await WebAssembly.instantiate(rr, Wr);
          return or instanceof WebAssembly.Instance ? {
            instance: or,
            module: rr
          } : or
        }
      }(await rr, or);
      return eW(mr, xr)
    }

    function MW() {
      GW = void 0, bW = void 0, oW = null, xW = null, VW = null, dW = null, RW = null, XW = null, SW = null, BW = null, DW = new Array(1024).fill(void 0), DW.push(void 0, null, !0, !1), pW = DW.length, vr++, qr = Mr((rr => GW.f9EJ(rr, 1))), Hr = Mr((rr => GW.llX9(rr, 1))), ur = Mr((rr => GW.apeh(rr, 1))), sr = Mr((rr => GW.jui3(rr.a, rr.b)))
    }
    const JW = {
      name: "bloxd_wasm_webgl",
      url: () => new or.U(or(44139)),
      init: vW,
      bindings: mr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);