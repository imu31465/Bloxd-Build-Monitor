export const id = 219;
export const ids = [218, 219];
export const modules = {
  35302: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CAPPED_COUNTS_VISIT_CAP: () => nJ,
      reportCappedWasmFailure: () => xJ,
      reportUncappedWasmFailure: () => PJ,
      reportWasmCrash: () => sJ,
      reportWasmFailure: () => WJ
    });
    var eJ = cJ(1911);

    function sJ(JJ) {
      (0, eJ.reportClientError)("wasm_load", JJ.message, JJ.code)
    }
    const nJ = eJ.MAX_ERRORS_PER_VISIT - 4;

    function WJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, eJ.MAX_ERRORS_PER_VISIT, {
        context: sJ
      })
    }

    function PJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, 1 / 0, {
        context: sJ
      })
    }

    function xJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, nJ, {
        context: sJ
      })
    }
  },
  37572: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => LJ,
      e: () => EJ,
      f: () => HJ,
      h: () => AJ
    });
    var eJ = cJ(37592),
      sJ = cJ(2407),
      nJ = cJ(37605),
      WJ = cJ(2414),
      PJ = cJ(35302),
      xJ = cJ(4119),
      FJ = cJ(4531),
      iJ = cJ(4528),
      hJ = cJ(37577),
      SJ = cJ(1911),
      RJ = cJ(37585),
      CJ = cJ(37587),
      tJ = cJ(2404);
    let gJ = !1;
    const pJ = 40;
    var qJ = cJ(336),
      jJ = cJ(4897);
    const IJ = "bloxdWasmFailureReported";

    function wJ() {
      return "undefined" === typeof WebAssembly
    }

    function LJ() {
      return (0, eJ.f)()
    }

    function AJ() {
      if (wJ()) return "this browser has no WebAssembly";
      const JJ = (0, sJ.o)();
      return "compile" === JJ || "instantiate" === JJ ? `the core wasm didn't load here (${(0,sJ.g)()})` : null
    }
    async function bJ(JJ) {
      return await (0, qJ.p)(), await (0, nJ.g)(nJ.d, void 0, JJ)
    }

    function EJ() {
      wJ() || (0, jJ.g)((() => {
        bJ()
      }))
    }

    function HJ() {
      if (wJ()) return async () => ((0, xJ.j)("unsupported", 0), aJ("unsupported", "This browser has no WebAssembly"), !1);
      const JJ = {
        reloadFailedDownload: !0
      };
      return bJ(JJ), async () => {
        var ZJ;
        const cJ = performance.now();
        await bJ(JJ);
        const eJ = (performance.now() - cJ) / 1e3;
        if ((0, sJ.P)()) return (0, xJ.j)("ready", eJ), gJ || (gJ = !0, (0, sJ.U)((() => {
          if ("call" !== (0, sJ.o)()) return;
          const JJ = (0, sJ.k)(),
            ZJ = (0, hJ.n)(JJ, sJ.G, sJ.db),
            cJ = (0, sJ.t)().buffer.byteLength,
            eJ = (0, hJ.g)(ZJ.kind, ZJ.refusedBytes),
            nJ = eJ ? "alloc_failed" : ZJ.kind,
            WJ = (0, RJ.i)(cJ),
            PJ = eJ ? `_r${Math.floor(Math.log2(ZJ.refusedBytes))}` : "",
            xJ = (0, tJ.d)();
          null === xJ && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const FJ = new Error((0, CJ.d)(JJ, cJ, ZJ));
          if (JJ instanceof Error && void 0 !== JJ.stack) {
            const ZJ = JJ.stack.split("\n"),
              cJ = ZJ.length > pJ ? [...ZJ.slice(0, pJ / 2), ...ZJ.slice(-pJ / 2)] : ZJ;
            FJ.stack = cJ.join("\n")
          }(0, SJ.reportClientError)("wasm_load", FJ, `wasm_call_${nJ}_${null!==xJ&&void 0!==xJ?xJ:"unnamed"}_m${WJ}${PJ}`)
        }))), (0, WJ.P)(nJ.d.url()) && (0, PJ.reportCappedWasmFailure)("wasm_load", FJ.d.message, FJ.d.code), !0;
        const qJ = iJ.c[null !== (ZJ = (0, sJ.o)()) && void 0 !== ZJ ? ZJ : "call"];
        return (0, xJ.j)(qJ, eJ), aJ(qJ, (0, sJ.g)()), !1
      }
    }

    function aJ(JJ, ZJ) {
      (0, iJ.g)(IJ, `Bloxd wasm ${JJ}, so the game can't start: ${ZJ}`, ZJ, JJ)
    }
  },
  37627: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bloxd_wasm_bg.ddbbbfdeeeda4a3b975f.wasm"
  },
  37599: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bloxd_wasm_textures_bg.e3ab7b9bff6eb022ea29.wasm"
  },
  37611: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      cc: () => eJ,
      EnvelopeKind: () => sJ,
      ec: () => nJ,
      PhysicsEngine: () => WJ,
      ac: () => PJ,
      ve: () => xJ,
      le: () => FJ,
      ns: () => iJ,
      fs: () => hJ,
      en: () => SJ,
      VP: () => RJ,
      sx: () => CJ,
      tx: () => tJ,
      OF: () => gJ,
      default: () => AZ,
      initSync: () => LZ,
      Th: () => pJ,
      oh: () => qJ,
      ZS: () => jJ,
      cS: () => IJ,
      eS: () => wJ,
      sS: () => LJ,
      nS: () => AJ,
      WS: () => bJ,
      PS: () => EJ,
      xS: () => HJ,
      FS: () => aJ,
      iS: () => vJ,
      hS: () => zJ,
      SS: () => QJ,
      RS: () => VJ
    });
    class eJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        jZ.mLXL(JJ, 0)
      }
      CS() {
        const JJ = jZ.hPXq(this.__wbg_ptr);
        if (JJ[2]) throw SZ(JJ[1]);
        return JJ[0] >>> 0
      }
      tS() {
        return jZ.qfSm(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const JJ = jZ.OVRP();
        return this.__wbg_ptr = JJ, kJ.register(this, this.__wbg_ptr, this), this
      }
      gS() {
        return jZ.xuTP(this.__wbg_ptr) >>> 0
      }
      pS(JJ) {
        const ZJ = jZ.otHO(this.__wbg_ptr, JJ);
        if (ZJ[2]) throw SZ(ZJ[1]);
        return ZJ[0] >>> 0
      }
      qS(JJ) {
        const ZJ = jZ.sAHW(this.__wbg_ptr, JJ);
        if (ZJ[2]) throw SZ(ZJ[1]);
        return ZJ[0] >>> 0
      }
    }
    Symbol.dispose && (eJ.prototype[Symbol.dispose] = eJ.prototype.free);
    const sJ = Object.freeze({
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
    class nJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, dJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        jZ.nKcH(JJ, 0)
      }
      wS(JJ, ZJ) {
        const cJ = jZ.MPB1(this.__wbg_ptr, JJ, ZJ);
        if (cJ[2]) throw SZ(cJ[1]);
        return cJ[0] >>> 0
      }
      LS(JJ) {
        const ZJ = jZ.UlbZ(this.__wbg_ptr, JJ);
        if (ZJ[2]) throw SZ(ZJ[1]);
        return ZJ[0] >>> 0
      }
      AS() {
        jZ.K5EG(this.__wbg_ptr)
      }
      static bS() {
        return jZ.n7on() >>> 0
      }
      ES() {
        return jZ.fKWV(this.__wbg_ptr) >>> 0
      }
      HS() {
        const JJ = jZ.Z8qW(this.__wbg_ptr);
        return 0 === JJ[0] ? void 0 : JJ[1]
      }
      aS() {
        return jZ.ZOt7(this.__wbg_ptr) >>> 0
      }
      vS() {
        return jZ.F9ji(this.__wbg_ptr) >>> 0
      }
      static IS() {
        return jZ.MRK9() >>> 0
      }
      constructor() {
        const JJ = jZ.FJSO();
        return this.__wbg_ptr = JJ, dJ.register(this, this.__wbg_ptr, this), this
      }
      zS() {
        return jZ.OKM5(this.__wbg_ptr) >>> 0
      }
      QS() {
        return jZ.HaXB(this.__wbg_ptr) >>> 0
      }
      VS() {
        return jZ.UccP(this.__wbg_ptr) >>> 0
      }
      jS(JJ) {
        return jZ.wCLE(this.__wbg_ptr, JJ) >>> 0
      }
      reserve(JJ, ZJ) {
        const cJ = jZ.Ilmv(this.__wbg_ptr, JJ, ZJ);
        if (cJ[1]) throw SZ(cJ[0])
      }
      dS(JJ, ZJ) {
        const cJ = xZ(JJ, jZ.MrUE),
          eJ = IZ;
        jZ.UXtg(this.__wbg_ptr, cJ, eJ, ZJ)
      }
      text() {
        let JJ, ZJ;
        try {
          const cJ = jZ.Remn(this.__wbg_ptr);
          return JJ = cJ[0], ZJ = cJ[1], UJ(cJ[0], cJ[1])
        } finally {
          jZ.aGcu(JJ, ZJ, 1)
        }
      }
    }
    Symbol.dispose && (nJ.prototype[Symbol.dispose] = nJ.prototype.free);
    class WJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, MJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        jZ.IpsK(JJ, 0)
      }
      YS(JJ, ZJ) {
        yJ(ZJ, eJ);
        const cJ = jZ.rdfB(this.__wbg_ptr, JJ, ZJ.__wbg_ptr);
        if (cJ[2]) throw SZ(cJ[1]);
        return cJ[0] >>> 0
      }
      uS() {
        const JJ = jZ.bpja(this.__wbg_ptr);
        if (JJ[1]) throw SZ(JJ[0])
      }
      NS(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, xJ, FJ, iJ, hJ) {
        yJ(JJ, PJ);
        const SJ = jZ.Nt9Y(this.__wbg_ptr, JJ.__wbg_ptr, ZJ, cJ, eJ, sJ, nJ, WJ, xJ, FJ, iJ, hJ);
        if (SJ[2]) throw SZ(SJ[1]);
        return SJ[0]
      }
      yS() {
        const JJ = jZ.LbHi(this.__wbg_ptr);
        var ZJ = DJ(JJ[0], JJ[1]).slice();
        return jZ.aGcu(JJ[0], 8 * JJ[1], 8), ZJ
      }
      DS() {
        return jZ.xne0(this.__wbg_ptr) >>> 0
      }
      BS() {
        return jZ.kY22(this.__wbg_ptr) >>> 0
      }
      rS() {
        return jZ.nfYq(this.__wbg_ptr) >>> 0
      }
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        const xJ = jZ.RyHR(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ);
        if (xJ[2]) throw SZ(xJ[1]);
        return this.__wbg_ptr = xJ[0], MJ.register(this, this.__wbg_ptr, this), this
      }
      XS(JJ) {
        yJ(JJ, eJ);
        const ZJ = jZ.rBQ8(this.__wbg_ptr, JJ.__wbg_ptr);
        if (ZJ[2]) throw SZ(ZJ[1]);
        return ZJ[0] >>> 0
      }
      US(JJ) {
        const ZJ = jZ.Y4x8(this.__wbg_ptr, JJ);
        if (ZJ[1]) throw SZ(ZJ[0])
      }
      oS() {
        return jZ.hu3F(this.__wbg_ptr) >>> 0
      }
      resume(JJ, ZJ) {
        yJ(JJ, PJ), yJ(ZJ, eJ);
        const cJ = jZ.OqUb(this.__wbg_ptr, JJ.__wbg_ptr, ZJ.__wbg_ptr);
        if (cJ[2]) throw SZ(cJ[1]);
        return cJ[0] >>> 0
      }
      sR(JJ) {
        const ZJ = jZ.kDMB(this.__wbg_ptr, JJ);
        if (ZJ[1]) throw SZ(ZJ[0])
      }
      PR(JJ, ZJ) {
        yJ(ZJ, eJ);
        const cJ = jZ.PvfP(this.__wbg_ptr, JJ, ZJ.__wbg_ptr);
        if (cJ[1]) throw SZ(cJ[0])
      }
      iR(JJ) {
        const ZJ = iZ(JJ, jZ.MrUE),
          cJ = IZ,
          eJ = jZ.jdmw(this.__wbg_ptr, ZJ, cJ);
        if (eJ[1]) throw SZ(eJ[0])
      }
      KS(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = jZ.DsWP(this.__wbg_ptr, JJ, ZJ, cJ, eJ, sJ, nJ);
        if (WJ[1]) throw SZ(WJ[0])
      }
      lS(JJ, ZJ, cJ, eJ) {
        const sJ = xZ(JJ, jZ.MrUE),
          nJ = IZ,
          WJ = iZ(ZJ, jZ.MrUE),
          PJ = IZ,
          xJ = iZ(cJ, jZ.MrUE),
          FJ = IZ,
          iJ = iZ(eJ, jZ.MrUE),
          hJ = IZ,
          SJ = jZ.K1vM(this.__wbg_ptr, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ);
        if (SJ[1]) throw SZ(SJ[0])
      }
      SR(JJ, ZJ) {
        yJ(ZJ, eJ);
        const cJ = jZ.bGjB(this.__wbg_ptr, JJ, ZJ.__wbg_ptr);
        if (cJ[1]) throw SZ(cJ[0])
      }
      fS(JJ, ZJ, cJ) {
        const eJ = jZ.rjXA(this.__wbg_ptr, JJ, ZJ, cJ);
        if (eJ[1]) throw SZ(eJ[0])
      }
      CR(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, xJ, FJ, iJ) {
        yJ(JJ, PJ);
        return jZ.mRR8(this.__wbg_ptr, JJ.__wbg_ptr, ZJ, cJ, eJ, sJ, nJ, WJ, xJ, FJ, iJ)
      }
    }
    Symbol.dispose && (WJ.prototype[Symbol.dispose] = WJ.prototype.free);
    class PJ {
      static __wrap(JJ) {
        const ZJ = Object.create(PJ.prototype);
        return ZJ.__wbg_ptr = JJ, YJ.register(ZJ, ZJ.__wbg_ptr, ZJ), ZJ
      }
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, YJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        jZ.w3Wm(JJ, 0)
      }
      gR(JJ) {
        const ZJ = jZ.cmnl(this.__wbg_ptr, JJ);
        if (ZJ[2]) throw SZ(ZJ[1]);
        return ZJ[0] >>> 0
      }
      pR(JJ, ZJ, cJ) {
        return jZ.gaU7(this.__wbg_ptr, JJ, ZJ, cJ)
      }
      qR(JJ, ZJ, cJ) {
        return jZ.rGG4(this.__wbg_ptr, JJ, ZJ, cJ) >>> 0
      }
      jR(JJ, ZJ, cJ, eJ) {
        return 0 !== jZ.Xywf(this.__wbg_ptr, JJ, ZJ, cJ, eJ)
      }
      IR() {
        jZ.j8Lj(this.__wbg_ptr)
      }
      wR(JJ) {
        const ZJ = jZ.gQ6O(this.__wbg_ptr, JJ);
        if (ZJ[3]) throw SZ(ZJ[2]);
        var cJ = rJ(ZJ[0], ZJ[1]).slice();
        return jZ.aGcu(ZJ[0], 1 * ZJ[1], 1), cJ
      }
      evict(JJ, ZJ) {
        return jZ.Ma2E(this.__wbg_ptr, JJ, ZJ) >>> 0
      }
      LR() {
        jZ.FTk6(this.__wbg_ptr)
      }
      AR(JJ, ZJ, cJ) {
        jZ.qF5E(this.__wbg_ptr, JJ, ZJ, cJ)
      }
      bR(JJ) {
        const ZJ = jZ.Y562(this.__wbg_ptr, JJ);
        if (ZJ[1]) throw SZ(ZJ[0])
      }
      ER() {
        return jZ.fDaK(this.__wbg_ptr) >>> 0
      }
      HR() {
        return jZ.rpTj(this.__wbg_ptr) >>> 0
      }
      aR(JJ, ZJ, cJ) {
        jZ.cw75(this.__wbg_ptr, JJ, ZJ, cJ)
      }
      vR(JJ, ZJ, cJ) {
        jZ.jgN7(this.__wbg_ptr, JJ, ZJ, cJ)
      }
      zR() {
        return jZ.qh7r(this.__wbg_ptr) >>> 0
      }
      QR() {
        return jZ.WBBN(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const JJ = jZ.Pnhg();
        return this.__wbg_ptr = JJ, YJ.register(this, this.__wbg_ptr, this), this
      }
      static VR() {
        const JJ = jZ.WlEd();
        return PJ.__wrap(JJ)
      }
      GR() {
        return jZ.XlET(this.__wbg_ptr) >>> 0
      }
      kR() {
        return jZ.HEcs(this.__wbg_ptr) >>> 0
      }
      dR(JJ, ZJ, cJ, eJ) {
        const sJ = jZ.DvtZ(this.__wbg_ptr, JJ, ZJ, cJ, eJ);
        if (sJ[1]) throw SZ(sJ[0])
      }
      MR() {
        return jZ.kBC6(this.__wbg_ptr) >>> 0
      }
      YR() {
        return jZ.GqGf(this.__wbg_ptr) >>> 0
      }
      uR(JJ, ZJ, cJ, eJ) {
        jZ.wuhr(this.__wbg_ptr, JJ, ZJ, cJ, eJ)
      }
      KR(JJ) {
        jZ.EEMT(this.__wbg_ptr, JJ)
      }
      NR(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = FZ(ZJ, jZ.MrUE),
          WJ = IZ,
          PJ = xZ(cJ, jZ.MrUE),
          xJ = IZ,
          FJ = iZ(eJ, jZ.MrUE),
          iJ = IZ,
          hJ = jZ.Bjks(this.__wbg_ptr, JJ, nJ, WJ, PJ, xJ, FJ, iJ, sJ);
        if (hJ[1]) throw SZ(hJ[0])
      }
      lR(JJ, ZJ, cJ, eJ) {
        const sJ = FZ(JJ, jZ.MrUE),
          nJ = IZ,
          WJ = xZ(ZJ, jZ.MrUE),
          PJ = IZ,
          xJ = iZ(cJ, jZ.MrUE),
          FJ = IZ,
          iJ = FZ(eJ, jZ.MrUE),
          hJ = IZ,
          SJ = jZ.lti5(this.__wbg_ptr, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ);
        if (SJ[1]) throw SZ(SJ[0])
      }
      mR(JJ) {
        const ZJ = FZ(JJ, jZ.MrUE),
          cJ = IZ,
          eJ = jZ.dBzq(this.__wbg_ptr, ZJ, cJ);
        if (eJ[1]) throw SZ(eJ[0])
      }
      fR() {
        return jZ.QLkp(this.__wbg_ptr) >>> 0
      }
      XR(JJ) {
        const ZJ = jZ.ucPi(this.__wbg_ptr, JJ);
        if (ZJ[2]) throw SZ(ZJ[1]);
        return ZJ[0] >>> 0
      }
      steer() {
        return jZ.rq1N(this.__wbg_ptr) >>> 0
      }
      UR() {
        const JJ = jZ.JJGR(this.__wbg_ptr);
        var ZJ = DJ(JJ[0], JJ[1]).slice();
        return jZ.aGcu(JJ[0], 8 * JJ[1], 8), ZJ
      }
      TR() {
        return jZ.vivm(this.__wbg_ptr) >>> 0
      }
      ZR() {
        const JJ = jZ.LOAG(this.__wbg_ptr);
        var ZJ, cJ, eJ = (ZJ = JJ[0], cJ = JJ[1], ZJ >>>= 0, (null !== XJ && 0 !== XJ.byteLength || (XJ = new Int32Array(jZ.memory.buffer)), XJ).subarray(ZJ / 4, ZJ / 4 + cJ)).slice();
        return jZ.aGcu(JJ[0], 4 * JJ[1], 4), eJ
      }
    }
    Symbol.dispose && (PJ.prototype[Symbol.dispose] = PJ.prototype.free);
    class xJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, uJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        jZ.lsm6(JJ, 0)
      }
      Mh(JJ) {
        const ZJ = xZ(JJ, jZ.MrUE),
          cJ = IZ,
          eJ = jZ.Ek3J(this.__wbg_ptr, ZJ, cJ);
        if (eJ[1]) throw SZ(eJ[0])
      }
      oR() {
        return jZ.fDpv(this.__wbg_ptr) >>> 0
      }
      JC() {
        return jZ.CP1D(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const JJ = jZ.fCzf();
        return this.__wbg_ptr = JJ, uJ.register(this, this.__wbg_ptr, this), this
      }
      run(JJ, ZJ) {
        yJ(JJ, PJ);
        const cJ = jZ.kams(this.__wbg_ptr, JJ.__wbg_ptr, ZJ);
        if (cJ[2]) throw SZ(cJ[1]);
        return cJ[0] >>> 0
      }
      ZC(JJ) {
        const ZJ = xZ(JJ, jZ.MrUE),
          cJ = IZ;
        jZ.ihVJ(this.__wbg_ptr, ZJ, cJ)
      }
      cC(JJ) {
        const ZJ = xZ(JJ, jZ.MrUE),
          cJ = IZ;
        jZ.ByJn(this.__wbg_ptr, ZJ, cJ)
      }
    }
    Symbol.dispose && (xJ.prototype[Symbol.dispose] = xJ.prototype.free);
    class FJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, OJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        jZ.YD9c(JJ, 0)
      }
      sC(JJ, ZJ) {
        const cJ = FZ(JJ, jZ.MrUE),
          eJ = IZ;
        return jZ.mNBC(this.__wbg_ptr, cJ, eJ, ZJ) >>> 0
      }
      nC(JJ, ZJ, cJ) {
        yJ(JJ, PJ);
        const eJ = FZ(cJ, jZ.MrUE),
          sJ = IZ,
          nJ = jZ.YUF4(this.__wbg_ptr, JJ.__wbg_ptr, ZJ, eJ, sJ);
        if (nJ[2]) throw SZ(nJ[1]);
        return nJ[0] >>> 0
      }
      eC(JJ) {
        return jZ.kj7z(this.__wbg_ptr, JJ) >>> 0
      }
      constructor() {
        const JJ = jZ.ERxh();
        return this.__wbg_ptr = JJ, OJ.register(this, this.__wbg_ptr, this), this
      }
      scan(JJ, ZJ) {
        yJ(JJ, PJ);
        const cJ = jZ.IW6O(this.__wbg_ptr, JJ.__wbg_ptr, ZJ);
        if (cJ[2]) throw SZ(cJ[1]);
        return cJ[0] >>> 0
      }
      xC(JJ) {
        const ZJ = FZ(JJ, jZ.MrUE),
          cJ = IZ;
        jZ.uoam(this.__wbg_ptr, ZJ, cJ)
      }
      PC() {
        return jZ.zuY2(this.__wbg_ptr) >>> 0
      }
      WC() {
        return jZ.NtTQ(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (FJ.prototype[Symbol.dispose] = FJ.prototype.free);
    class iJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, KJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        jZ.gvdJ(JJ, 0)
      }
      iC(JJ) {
        const ZJ = jZ.wCPA(this.__wbg_ptr, JJ);
        if (ZJ[2]) throw SZ(ZJ[1]);
        return ZJ[0] >>> 0
      }
      compute(JJ, ZJ, cJ, eJ) {
        var sJ = WZ(eJ) ? 0 : hZ(eJ, jZ.MrUE, jZ.bDrj),
          nJ = IZ;
        const WJ = jZ.Mz8e(this.__wbg_ptr, JJ, WZ(ZJ) ? Number.MAX_SAFE_INTEGER : ZJ | 0, cJ, sJ, nJ);
        if (WJ[2]) throw SZ(WJ[1]);
        return WJ[0] >>> 0
      }
      SC(JJ) {
        const ZJ = hZ(JJ, jZ.MrUE, jZ.bDrj),
          cJ = IZ;
        jZ.HzD7(this.__wbg_ptr, ZJ, cJ)
      }
      RC() {
        return jZ.zHYg(this.__wbg_ptr)
      }
      CC(JJ) {
        return jZ.NIKI(this.__wbg_ptr, JJ) >>> 0
      }
      tC() {
        return jZ.rvgP(this.__wbg_ptr) >>> 0
      }
      gC() {
        return jZ.MWsa(this.__wbg_ptr) >>> 0
      }
      pC(JJ, ZJ) {
        const cJ = jZ.VkaC(this.__wbg_ptr, JJ, ZJ);
        if (cJ[1]) throw SZ(cJ[0])
      }
      qC() {
        return jZ.FqT8(this.__wbg_ptr) >>> 0
      }
      jC() {
        return jZ.JbP1(this.__wbg_ptr) >>> 0
      }
      IC() {
        return jZ.JsZc(this.__wbg_ptr) >>> 0
      }
      hC(JJ, ZJ, cJ) {
        const eJ = xZ(JJ, jZ.MrUE),
          sJ = IZ,
          nJ = xZ(ZJ, jZ.MrUE),
          WJ = IZ,
          PJ = jZ.nInB(this.__wbg_ptr, eJ, sJ, nJ, WJ, cJ);
        if (PJ[1]) throw SZ(PJ[0])
      }
      LC() {
        return jZ.RmhM(this.__wbg_ptr) >>> 0
      }
      mesh(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = jZ.idaz(this.__wbg_ptr, JJ, ZJ, cJ, eJ, sJ);
        if (nJ[2]) throw SZ(nJ[1]);
        return nJ[0] >>> 0
      }
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ) {
        const wJ = PZ(JJ, jZ.MrUE),
          LJ = IZ,
          AJ = iZ(ZJ, jZ.MrUE),
          bJ = IZ,
          EJ = xZ(cJ, jZ.MrUE),
          HJ = IZ,
          aJ = FZ(eJ, jZ.MrUE),
          vJ = IZ,
          zJ = FZ(sJ, jZ.MrUE),
          QJ = IZ,
          VJ = xZ(nJ, jZ.MrUE),
          GJ = IZ,
          kJ = xZ(WJ, jZ.MrUE),
          dJ = IZ,
          MJ = iZ(PJ, jZ.MrUE),
          YJ = IZ,
          uJ = iZ(xJ, jZ.MrUE),
          OJ = IZ,
          lJ = FZ(FJ, jZ.MrUE),
          NJ = IZ;
        var yJ = WZ(iJ) ? 0 : PZ(iJ, jZ.MrUE),
          DJ = IZ;
        const BJ = xZ(hJ, jZ.MrUE),
          rJ = IZ,
          mJ = FZ(SJ, jZ.MrUE),
          fJ = IZ;
        var XJ = WZ(RJ) ? 0 : FZ(RJ, jZ.MrUE),
          UJ = IZ,
          TJ = WZ(CJ) ? 0 : FZ(CJ, jZ.MrUE),
          oJ = IZ;
        const JZ = iZ(tJ, jZ.MrUE),
          ZZ = IZ,
          cZ = jZ.WAM7(wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ, MJ, YJ, uJ, OJ, lJ, NJ, yJ, DJ, BJ, rJ, mJ, fJ, XJ, UJ, TJ, oJ, JZ, ZZ, gJ, pJ, qJ, jJ, IJ);
        if (cZ[2]) throw SZ(cZ[1]);
        return this.__wbg_ptr = cZ[0], KJ.register(this, this.__wbg_ptr, this), this
      }
      wC(JJ, ZJ) {
        const cJ = xZ(JJ, jZ.MrUE),
          eJ = IZ,
          sJ = jZ.unZc(this.__wbg_ptr, cJ, eJ, ZJ);
        if (sJ[3]) throw SZ(sJ[2]);
        var nJ = rJ(sJ[0], sJ[1]).slice();
        return jZ.aGcu(sJ[0], 1 * sJ[1], 1), nJ
      }
      AC(JJ) {
        jZ.BVRi(this.__wbg_ptr, WZ(JJ) ? 16777215 : JJ)
      }
      bC(JJ) {
        return jZ.vCa9(this.__wbg_ptr, JJ) >>> 0
      }
      HC() {
        return jZ.rKTX(this.__wbg_ptr) >>> 0
      }
      EC() {
        const JJ = jZ.UU3e(this.__wbg_ptr);
        if (JJ[2]) throw SZ(JJ[1]);
        return 0 !== JJ[0]
      }
      aC() {
        return jZ.NBhL(this.__wbg_ptr) >>> 0
      }
      vC() {
        return jZ.KhCm(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (iJ.prototype[Symbol.dispose] = iJ.prototype.free);
    class hJ {
      __destroy_into_raw() {
        const JJ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, lJ.unregister(this), JJ
      }
      free() {
        const JJ = this.__destroy_into_raw();
        jZ.Aq2z(JJ, 0)
      }
      compute(JJ, ZJ, cJ, eJ) {
        var sJ = WZ(eJ) ? 0 : hZ(eJ, jZ.MrUE, jZ.bDrj),
          nJ = IZ;
        const WJ = jZ.wF3a(this.__wbg_ptr, JJ, WZ(ZJ) ? Number.MAX_SAFE_INTEGER : ZJ | 0, cJ, sJ, nJ);
        if (WJ[2]) throw SZ(WJ[1]);
        return WJ[0] >>> 0
      }
      SC(JJ) {
        const ZJ = hZ(JJ, jZ.MrUE, jZ.bDrj),
          cJ = IZ;
        jZ.wl5K(this.__wbg_ptr, ZJ, cJ)
      }
      jC() {
        return jZ.rMAj(this.__wbg_ptr) >>> 0
      }
      IC() {
        return jZ.TfKn(this.__wbg_ptr) >>> 0
      }
      zC(JJ) {
        const ZJ = jZ.mjqy(this.__wbg_ptr, JJ);
        if (ZJ[2]) throw SZ(ZJ[1]);
        return ZJ[0] >>> 0
      }
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = PZ(JJ, jZ.MrUE),
          PJ = IZ,
          xJ = iZ(ZJ, jZ.MrUE),
          FJ = IZ,
          iJ = xZ(cJ, jZ.MrUE),
          hJ = IZ,
          SJ = FZ(eJ, jZ.MrUE),
          RJ = IZ,
          CJ = jZ.Yyv8(WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, sJ, nJ);
        if (CJ[2]) throw SZ(CJ[1]);
        return this.__wbg_ptr = CJ[0], lJ.register(this, this.__wbg_ptr, this), this
      }
      HC() {
        return jZ.ug0A(this.__wbg_ptr) >>> 0
      }
      EC() {
        const JJ = jZ.RdYw(this.__wbg_ptr);
        if (JJ[2]) throw SZ(JJ[1]);
        return 0 !== JJ[0]
      }
      aC() {
        return jZ.P82P(this.__wbg_ptr) >>> 0
      }
    }

    function SJ() {
      const JJ = jZ.Yl3D();
      var ZJ = BJ(JJ[0], JJ[1]).slice();
      return jZ.aGcu(JJ[0], 4 * JJ[1], 4), ZJ
    }

    function RJ(JJ, ZJ) {
      let cJ, eJ;
      try {
        const sJ = PZ(JJ, jZ.MrUE),
          nJ = IZ,
          WJ = hZ(ZJ, jZ.MrUE, jZ.bDrj),
          PJ = IZ,
          xJ = jZ.ZmyK(sJ, nJ, WJ, PJ);
        return cJ = xJ[0], eJ = xJ[1], UJ(xJ[0], xJ[1])
      } finally {
        jZ.aGcu(cJ, eJ, 1)
      }
    }

    function CJ() {
      const JJ = jZ.zbvj();
      var ZJ = BJ(JJ[0], JJ[1]).slice();
      return jZ.aGcu(JJ[0], 4 * JJ[1], 4), ZJ
    }

    function tJ(JJ) {
      return 0 !== jZ.H8m5(JJ)
    }

    function gJ(JJ, ZJ) {
      const cJ = hZ(JJ, jZ.MrUE, jZ.bDrj),
        eJ = IZ,
        sJ = jZ.nGFD(cJ, eJ, ZJ);
      if (sJ[1]) throw SZ(sJ[0])
    }

    function pJ() {
      jZ.dRwA()
    }

    function qJ() {
      return jZ.zAja() >>> 0
    }

    function jJ(JJ) {
      return 0 !== jZ.CQzH(JJ)
    }

    function IJ(JJ) {
      return 0 !== jZ.DsTb(JJ)
    }

    function wJ(JJ) {
      jZ.LEhS(JJ)
    }

    function LJ() {
      return jZ.nkxO() >>> 0
    }

    function AJ() {
      return jZ.Pj6E() >>> 0
    }

    function bJ() {
      return 0 !== jZ.UNKk()
    }

    function EJ() {
      const JJ = jZ.ePrj();
      var ZJ = BJ(JJ[0], JJ[1]).slice();
      return jZ.aGcu(JJ[0], 4 * JJ[1], 4), ZJ
    }

    function HJ() {
      const JJ = jZ.ARgx();
      var ZJ = BJ(JJ[0], JJ[1]).slice();
      return jZ.aGcu(JJ[0], 4 * JJ[1], 4), ZJ
    }

    function aJ() {
      const JJ = jZ.CBBR();
      var ZJ = BJ(JJ[0], JJ[1]).slice();
      return jZ.aGcu(JJ[0], 4 * JJ[1], 4), ZJ
    }

    function vJ() {
      return jZ.An5Z() >>> 0
    }

    function zJ() {
      jZ.HAX3()
    }

    function QJ() {
      let JJ, ZJ;
      try {
        const cJ = jZ.VdsH();
        return JJ = cJ[0], ZJ = cJ[1], UJ(cJ[0], cJ[1])
      } finally {
        jZ.aGcu(JJ, ZJ, 1)
      }
    }

    function VJ(JJ) {
      jZ.XJ65(NJ(JJ))
    }

    function GJ() {
      return {
        __proto__: null,
        Zmuf: {
          __proto__: null,
          syW2: function(JJ, ZJ) {
            return NJ(Error(UJ(JJ, ZJ)))
          },
          WgaG: function(JJ, ZJ) {
            throw new Error(UJ(JJ, ZJ))
          },
          aqZH: function(JJ) {
            eZ(JJ).call()
          },
          wxj4: function(JJ, ZJ) {
            console.error(UJ(JJ, ZJ))
          },
          UYjW: function() {
            return performance.now()
          },
          K6Xr: function(JJ) {
            SZ(JJ)
          }
        }
      }
    }
    Symbol.dispose && (hJ.prototype[Symbol.dispose] = hJ.prototype.free);
    const kJ = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((JJ => jZ.mLXL(JJ, 1))),
      dJ = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((JJ => jZ.nKcH(JJ, 1))),
      MJ = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((JJ => jZ.IpsK(JJ, 1))),
      YJ = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((JJ => jZ.w3Wm(JJ, 1))),
      uJ = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((JJ => jZ.lsm6(JJ, 1))),
      OJ = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((JJ => jZ.YD9c(JJ, 1))),
      KJ = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((JJ => jZ.gvdJ(JJ, 1))),
      lJ = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((JJ => jZ.Aq2z(JJ, 1)));

    function NJ(JJ) {
      nZ === sZ.length && sZ.push(sZ.length + 1);
      const ZJ = nZ;
      return nZ = sZ[ZJ], sZ[ZJ] = JJ, ZJ
    }

    function yJ(JJ, ZJ) {
      if (!(JJ instanceof ZJ)) throw new Error(`expected instance of ${ZJ.name}`)
    }

    function DJ(JJ, ZJ) {
      return JJ >>>= 0, fJ().subarray(JJ / 8, JJ / 8 + ZJ)
    }

    function BJ(JJ, ZJ) {
      return JJ >>>= 0, JZ().subarray(JJ / 4, JJ / 4 + ZJ)
    }

    function rJ(JJ, ZJ) {
      return JJ >>>= 0, cZ().subarray(JJ / 1, JJ / 1 + ZJ)
    }
    let mJ = null;

    function fJ() {
      return null !== mJ && 0 !== mJ.byteLength || (mJ = new Float64Array(jZ.memory.buffer)), mJ
    }
    let XJ = null;

    function UJ(JJ, ZJ) {
      return function(JJ, ZJ) {
        tZ += ZJ, tZ >= CZ && (RZ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), RZ.decode(), tZ = ZJ);
        return RZ.decode(cZ().subarray(JJ, JJ + ZJ))
      }(JJ >>> 0, ZJ)
    }
    let TJ = null;
    let oJ = null;

    function JZ() {
      return null !== oJ && 0 !== oJ.byteLength || (oJ = new Uint32Array(jZ.memory.buffer)), oJ
    }
    let ZZ = null;

    function cZ() {
      return null !== ZZ && 0 !== ZZ.byteLength || (ZZ = new Uint8Array(jZ.memory.buffer)), ZZ
    }

    function eZ(JJ) {
      return sZ[JJ]
    }
    let sZ = new Array(1024).fill(void 0);
    sZ.push(void 0, null, !0, !1);
    let nZ = sZ.length;

    function WZ(JJ) {
      return void 0 === JJ || null === JJ
    }

    function PZ(JJ, ZJ) {
      const cJ = ZJ(2 * JJ.length, 2) >>> 0;
      return (null !== TJ && 0 !== TJ.byteLength || (TJ = new Uint16Array(jZ.memory.buffer)), TJ).set(JJ, cJ / 2), IZ = JJ.length, cJ
    }

    function xZ(JJ, ZJ) {
      const cJ = ZJ(4 * JJ.length, 4) >>> 0;
      return JZ().set(JJ, cJ / 4), IZ = JJ.length, cJ
    }

    function FZ(JJ, ZJ) {
      const cJ = ZJ(1 * JJ.length, 1) >>> 0;
      return cZ().set(JJ, cJ / 1), IZ = JJ.length, cJ
    }

    function iZ(JJ, ZJ) {
      const cJ = ZJ(8 * JJ.length, 8) >>> 0;
      return fJ().set(JJ, cJ / 8), IZ = JJ.length, cJ
    }

    function hZ(JJ, ZJ, cJ) {
      if (void 0 === cJ) {
        const cJ = gZ.encode(JJ),
          eJ = ZJ(cJ.length, 1) >>> 0;
        return cZ().subarray(eJ, eJ + cJ.length).set(cJ), IZ = cJ.length, eJ
      }
      let eJ = JJ.length,
        sJ = ZJ(eJ, 1) >>> 0;
      const nJ = cZ();
      let WJ = 0;
      for (; WJ < eJ; WJ++) {
        const ZJ = JJ.charCodeAt(WJ);
        if (ZJ > 127) break;
        nJ[sJ + WJ] = ZJ
      }
      if (WJ !== eJ) {
        0 !== WJ && (JJ = JJ.slice(WJ)), sJ = cJ(sJ, eJ, eJ = WJ + 3 * JJ.length, 1) >>> 0;
        const ZJ = cZ().subarray(sJ + WJ, sJ + eJ);
        WJ += gZ.encodeInto(JJ, ZJ).written, sJ = cJ(sJ, eJ, WJ, 1) >>> 0
      }
      return IZ = WJ, sJ
    }

    function SZ(JJ) {
      const ZJ = eZ(JJ);
      return function(JJ) {
        JJ < 1028 || (sZ[JJ] = nZ, nZ = JJ)
      }(JJ), ZJ
    }
    let RZ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    RZ.decode();
    const CZ = 2146435072;
    let tZ = 0;
    const gZ = new TextEncoder;
    "encodeInto" in gZ || (gZ.encodeInto = function(JJ, ZJ) {
      const cJ = gZ.encode(JJ);
      return ZJ.set(cJ), {
        read: JJ.length,
        written: cJ.length
      }
    });
    let pZ, qZ, jZ, IZ = 0;

    function wZ(JJ, ZJ) {
      return qZ = JJ, jZ = JJ.exports, pZ = ZJ, mJ = null, XJ = null, TJ = null, oJ = null, ZZ = null, jZ.YZKl(), jZ
    }

    function LZ(JJ) {
      if (void 0 !== jZ) return jZ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module: JJ
      } = JJ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ZJ = GJ();
      JJ instanceof WebAssembly.Module || (JJ = new WebAssembly.Module(JJ));
      return wZ(new WebAssembly.Instance(JJ, ZJ), JJ)
    }
    async function AZ(JJ) {
      if (void 0 !== jZ) return jZ;
      void 0 !== JJ && (Object.getPrototypeOf(JJ) === Object.prototype ? ({
        module_or_path: JJ
      } = JJ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ZJ = GJ();
      ("string" === typeof JJ || "function" === typeof Request && JJ instanceof Request || "function" === typeof URL && JJ instanceof URL) && (JJ = fetch(JJ));
      const {
        instance: cJ,
        module: eJ
      } = await async function(JJ, ZJ) {
        if ("function" === typeof Response && JJ instanceof Response) {
          if (!JJ.ok) throw new Error(`failed to fetch Wasm: ${JJ.status} ${JJ.statusText} fetching '${JJ.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(JJ, ZJ)
          } catch (cJ) {
            if (! function(JJ) {
                switch (JJ) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(JJ.type) || "application/wasm" === JJ.headers.get("Content-Type")) throw cJ;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", cJ)
          }
          const eJ = await JJ.arrayBuffer();
          return await WebAssembly.instantiate(eJ, ZJ)
        } {
          const cJ = await WebAssembly.instantiate(JJ, ZJ);
          return cJ instanceof WebAssembly.Instance ? {
            instance: cJ,
            module: JJ
          } : cJ
        }
      }(await JJ, ZJ);
      return wZ(cJ, eJ)
    }
  },
  37605: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      g: () => PJ,
      h: () => xJ
    });
    var eJ = cJ(37611),
      sJ = cJ(2407),
      nJ = cJ(37619);
    const WJ = {
      name: sJ.e,
      url: () => new cJ.U(cJ(37627)),
      init: eJ.default,
      bindings: eJ
    };

    function PJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ,
        ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WJ,
        cJ = arguments.length > 2 ? arguments[2] : void 0;
      return (0, nJ.l)(JJ, ZJ, cJ)
    }

    function xJ(JJ) {
      return (0, sJ.I)((() => JJ), eJ, WJ)
    }
  },
  37596: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return new Error(`${JJ}: ${ZJ instanceof Error?`${ZJ.name}: ${ZJ.message}`:String(ZJ)}`, {
        cause: ZJ
      })
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  37592: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      f: () => xJ
    });
    var eJ = cJ(2414),
      sJ = cJ(7686),
      nJ = cJ(37596);

    function WJ() {
      return new URL(new cJ.U(cJ(37599)).href, globalThis.location?.href).href
    }
    let PJ = null;

    function xJ() {
      return PJ ??= (async () => (0, eJ.E)(new URL(WJ()), (0, sJ.c)("bloxd_wasm_textures")))().catch((JJ => {
        throw (0, nJ.e)((0, eJ.J)(JJ), JJ)
      })), PJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);