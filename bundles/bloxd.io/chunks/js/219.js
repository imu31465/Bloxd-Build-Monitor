export const id = 219;
export const ids = [218, 219];
export const modules = {
  35327: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CAPPED_COUNTS_VISIT_CAP: () => nX,
      reportCappedWasmFailure: () => iX,
      reportUncappedWasmFailure: () => oX,
      reportWasmCrash: () => aX,
      reportWasmFailure: () => AX
    });
    var fX = CX(1961);

    function aX(XX) {
      (0, fX.reportClientError)("wasm_load", XX.message, XX.code)
    }
    const nX = fX.MAX_ERRORS_PER_VISIT - 4;

    function AX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, fX.MAX_ERRORS_PER_VISIT, {
        context: aX
      })
    }

    function oX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, 1 / 0, {
        context: aX
      })
    }

    function iX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, nX, {
        context: aX
      })
    }
  },
  37543: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => SX,
      g: () => ZX,
      k: () => JX,
      m: () => zX
    });
    var fX = CX(37569),
      aX = CX(2471),
      nX = CX(37585),
      AX = CX(2480),
      oX = CX(35327),
      iX = CX(4052),
      LX = CX(4450),
      cX = CX(4444),
      dX = CX(37550),
      hX = CX(1961),
      PX = CX(37558),
      GX = CX(37566),
      NX = CX(2467);
    let eX = !1;
    const bX = 40;
    var QX = CX(355),
      TX = CX(4814);
    const uX = "bloxdWasmFailureReported";

    function jX() {
      return "undefined" === typeof WebAssembly
    }

    function SX() {
      return (0, fX.f)()
    }

    function zX() {
      if (jX()) return "this browser has no WebAssembly";
      const XX = (0, aX.s)();
      return "compile" === XX || "instantiate" === XX ? `the core wasm didn't load here (${(0,aX.k)()})` : null
    }
    async function WX(XX) {
      return await (0, QX.j)(), await (0, nX.g)(nX.e, void 0, XX)
    }

    function ZX() {
      jX() || (0, TX.e)((() => {
        WX()
      }))
    }

    function JX() {
      if (jX()) return async () => ((0, iX.j)("unsupported", 0), pX("unsupported", "This browser has no WebAssembly"), !1);
      const XX = {
        reloadFailedDownload: !0
      };
      return WX(XX), async () => {
        var RX;
        const CX = performance.now();
        await WX(XX);
        const fX = (performance.now() - CX) / 1e3;
        if ((0, aX.P)()) return (0, iX.j)("ready", fX), eX || (eX = !0, (0, aX.T)((() => {
          if ("call" !== (0, aX.s)()) return;
          const XX = (0, aX.p)(),
            RX = (0, dX.k)(XX, aX.E, aX.cb),
            CX = (0, aX.y)().buffer.byteLength,
            fX = (0, dX.f)(RX.kind, RX.refusedBytes),
            nX = fX ? "alloc_failed" : RX.kind,
            AX = (0, PX.l)(CX),
            oX = fX ? `_r${Math.floor(Math.log2(RX.refusedBytes))}` : "",
            iX = (0, NX.d)();
          null === iX && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const LX = new Error((0, GX.d)(XX, CX, RX));
          if (XX instanceof Error && void 0 !== XX.stack) {
            const RX = XX.stack.split("\n"),
              CX = RX.length > bX ? [...RX.slice(0, bX / 2), ...RX.slice(-bX / 2)] : RX;
            LX.stack = CX.join("\n")
          }(0, hX.reportClientError)("wasm_load", LX, `wasm_call_${nX}_${null!==iX&&void 0!==iX?iX:"unnamed"}_m${AX}${oX}`)
        }))), (0, AX.N)(nX.e.url()) && (0, oX.reportCappedWasmFailure)("wasm_load", LX.c.message, LX.c.code), !0;
        const QX = cX.d[null !== (RX = (0, aX.s)()) && void 0 !== RX ? RX : "call"];
        return (0, iX.j)(QX, fX), pX(QX, (0, aX.k)()), !1
      }
    }

    function pX(XX, RX) {
      (0, cX.f)(uX, `Bloxd wasm ${XX}, so the game can't start: ${RX}`, RX, XX)
    }
  },
  37607: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bloxd_wasm_bg.b7b12f5e9b3ee34532a8.wasm"
  },
  37576: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bloxd_wasm_textures_bg.9776f8574392ade22b05.wasm"
  },
  37594: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      TR: () => fX,
      EnvelopeKind: () => aX,
      SR: () => nX,
      PhysicsEngine: () => AX,
      AC: () => oX,
      LC: () => iX,
      EC: () => LX,
      xf: () => cX,
      Za: () => dX,
      en: () => hX,
      fA: () => PX,
      Lo: () => GX,
      Do: () => NX,
      SL: () => eX,
      default: () => zR,
      initSync: () => SR,
      ac: () => bX,
      cc: () => QX,
      ec: () => TX,
      Ed: () => uX,
      td: () => jX,
      rd: () => SX,
      Xh: () => zX,
      Rh: () => WX,
      Ch: () => ZX,
      fh: () => JX,
      ah: () => pX,
      nh: () => BX,
      Ah: () => VX,
      oh: () => MX,
      ih: () => UX
    });
    class fX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, xX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        TR.snBc(XX, 0)
      }
      Lh() {
        const XX = TR.OxoQ(this.__wbg_ptr);
        if (XX[2]) throw hR(XX[1]);
        return XX[0] >>> 0
      }
      dh() {
        return TR.vjKJ(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const XX = TR.xozX();
        return this.__wbg_ptr = XX, xX.register(this, this.__wbg_ptr, this), this
      }
      hh() {
        return TR.nr8h(this.__wbg_ptr) >>> 0
      }
      Ph(XX) {
        const RX = TR.zBCL(this.__wbg_ptr, XX);
        if (RX[2]) throw hR(RX[1]);
        return RX[0] >>> 0
      }
      Gh(XX) {
        const RX = TR.C8bq(this.__wbg_ptr, XX);
        if (RX[2]) throw hR(RX[1]);
        return RX[0] >>> 0
      }
    }
    Symbol.dispose && (fX.prototype[Symbol.dispose] = fX.prototype.free);
    const aX = Object.freeze({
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
    class nX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, yX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        TR.E7mw(XX, 0)
      }
      bh(XX, RX) {
        const CX = TR.Ynnu(this.__wbg_ptr, XX, RX);
        if (CX[2]) throw hR(CX[1]);
        return CX[0] >>> 0
      }
      Qh(XX) {
        const RX = TR.OihG(this.__wbg_ptr, XX);
        if (RX[2]) throw hR(RX[1]);
        return RX[0] >>> 0
      }
      Th() {
        TR.HGwa(this.__wbg_ptr)
      }
      static uh() {
        return TR.weuN() >>> 0
      }
      jh() {
        return TR.I7zT(this.__wbg_ptr) >>> 0
      }
      Sh() {
        const XX = TR.b5Qw(this.__wbg_ptr);
        return 0 === XX[0] ? void 0 : XX[1]
      }
      zh() {
        return TR.EBHs(this.__wbg_ptr) >>> 0
      }
      Wh() {
        return TR.MbBK(this.__wbg_ptr) >>> 0
      }
      static eh() {
        return TR.Jwkw() >>> 0
      }
      constructor() {
        const XX = TR.wLjF();
        return this.__wbg_ptr = XX, yX.register(this, this.__wbg_ptr, this), this
      }
      Zh() {
        return TR.EPNQ(this.__wbg_ptr) >>> 0
      }
      Jh() {
        return TR.AFFq(this.__wbg_ptr) >>> 0
      }
      ph() {
        return TR.Z19A(this.__wbg_ptr) >>> 0
      }
      Nh(XX) {
        return TR.hC4A(this.__wbg_ptr, XX) >>> 0
      }
      reserve(XX, RX) {
        const CX = TR.WmGB(this.__wbg_ptr, XX, RX);
        if (CX[1]) throw hR(CX[0])
      }
      Mh(XX, RX) {
        const CX = iR(XX, TR.bEeV),
          fX = uR;
        TR.Nyou(this.__wbg_ptr, CX, fX, RX)
      }
      text() {
        let XX, RX;
        try {
          const CX = TR.MeTa(this.__wbg_ptr);
          return XX = CX[0], RX = CX[1], EX(CX[0], CX[1])
        } finally {
          TR.wMBv(XX, RX, 1)
        }
      }
    }
    Symbol.dispose && (nX.prototype[Symbol.dispose] = nX.prototype.free);
    class AX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        TR.SwA0(XX, 0)
      }
      Fh(XX, RX) {
        DX(RX, fX);
        const CX = TR.zIf7(this.__wbg_ptr, XX, RX.__wbg_ptr);
        if (CX[2]) throw hR(CX[1]);
        return CX[0] >>> 0
      }
      xh() {
        const XX = TR.lUcc(this.__wbg_ptr);
        if (XX[1]) throw hR(XX[0])
      }
      Kh(XX, RX, CX, fX, aX, nX, AX, iX, LX, cX, dX) {
        DX(XX, oX);
        const hX = TR.Z2Z4(this.__wbg_ptr, XX.__wbg_ptr, RX, CX, fX, aX, nX, AX, iX, LX, cX, dX);
        if (hX[2]) throw hR(hX[1]);
        return hX[0]
      }
      qh() {
        const XX = TR.ArJy(this.__wbg_ptr);
        var RX = IX(XX[0], XX[1]).slice();
        return TR.wMBv(XX[0], 8 * XX[1], 8), RX
      }
      Yh() {
        return TR.Af1l(this.__wbg_ptr) >>> 0
      }
      Dh() {
        return TR.PZ2r(this.__wbg_ptr) >>> 0
      }
      Ih() {
        return TR.Pxqk(this.__wbg_ptr) >>> 0
      }
      constructor(XX, RX, CX, fX, aX, nX, AX, oX) {
        const iX = TR.pi4U(XX, RX, CX, fX, aX, nX, AX, oX);
        if (iX[2]) throw hR(iX[1]);
        return this.__wbg_ptr = iX[0], kX.register(this, this.__wbg_ptr, this), this
      }
      Oh(XX) {
        DX(XX, fX);
        const RX = TR.Gvd5(this.__wbg_ptr, XX.__wbg_ptr);
        if (RX[2]) throw hR(RX[1]);
        return RX[0] >>> 0
      }
      gh(XX) {
        const RX = TR.gwku(this.__wbg_ptr, XX);
        if (RX[1]) throw hR(RX[0])
      }
      Eh() {
        return TR.kfv0(this.__wbg_ptr) >>> 0
      }
      resume(XX, RX) {
        DX(XX, oX), DX(RX, fX);
        const CX = TR.ovMn(this.__wbg_ptr, XX.__wbg_ptr, RX.__wbg_ptr);
        if (CX[2]) throw hR(CX[1]);
        return CX[0] >>> 0
      }
      fP(XX) {
        const RX = TR.Kq8k(this.__wbg_ptr, XX);
        if (RX[1]) throw hR(RX[0])
      }
      AP(XX, RX) {
        DX(RX, fX);
        const CX = TR.mLrQ(this.__wbg_ptr, XX, RX.__wbg_ptr);
        if (CX[1]) throw hR(CX[0])
      }
      LP(XX) {
        const RX = cR(XX, TR.bEeV),
          CX = uR,
          fX = TR.iICm(this.__wbg_ptr, RX, CX);
        if (fX[1]) throw hR(fX[0])
      }
      kh(XX, RX, CX, fX, aX, nX) {
        const AX = TR.ecmH(this.__wbg_ptr, XX, RX, CX, fX, aX, nX);
        if (AX[1]) throw hR(AX[0])
      }
      mh(XX, RX, CX, fX) {
        const aX = iR(XX, TR.bEeV),
          nX = uR,
          AX = cR(RX, TR.bEeV),
          oX = uR,
          iX = cR(CX, TR.bEeV),
          LX = uR,
          cX = cR(fX, TR.bEeV),
          dX = uR,
          hX = TR.P8gZ(this.__wbg_ptr, aX, nX, AX, oX, iX, LX, cX, dX);
        if (hX[1]) throw hR(hX[0])
      }
      dP(XX, RX) {
        DX(RX, fX);
        const CX = TR.dH1i(this.__wbg_ptr, XX, RX.__wbg_ptr);
        if (CX[1]) throw hR(CX[0])
      }
      sh(XX, RX, CX) {
        const fX = TR.wONe(this.__wbg_ptr, XX, RX, CX);
        if (fX[1]) throw hR(fX[0])
      }
      PP(XX, RX, CX, fX, aX, nX, AX, iX, LX, cX) {
        DX(XX, oX);
        return TR.YqT2(this.__wbg_ptr, XX.__wbg_ptr, RX, CX, fX, aX, nX, AX, iX, LX, cX)
      }
    }
    Symbol.dispose && (AX.prototype[Symbol.dispose] = AX.prototype.free);
    class oX {
      static __wrap(XX) {
        const RX = Object.create(oX.prototype);
        return RX.__wbg_ptr = XX, mX.register(RX, RX.__wbg_ptr, RX), RX
      }
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, mX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        TR.TTXo(XX, 0)
      }
      NP(XX) {
        const RX = TR.t2xs(this.__wbg_ptr, XX);
        if (RX[2]) throw hR(RX[1]);
        return RX[0] >>> 0
      }
      eP(XX, RX, CX) {
        return TR.cC3d(this.__wbg_ptr, XX, RX, CX)
      }
      bP(XX, RX, CX) {
        return TR.To3S(this.__wbg_ptr, XX, RX, CX) >>> 0
      }
      QP(XX, RX, CX, fX) {
        return 0 !== TR.FYnt(this.__wbg_ptr, XX, RX, CX, fX)
      }
      TP() {
        TR.f7le(this.__wbg_ptr)
      }
      uP(XX) {
        const RX = TR.MJYz(this.__wbg_ptr, XX);
        if (RX[3]) throw hR(RX[2]);
        var CX = HX(RX[0], RX[1]).slice();
        return TR.wMBv(RX[0], 1 * RX[1], 1), CX
      }
      evict(XX, RX) {
        return TR.ksPc(this.__wbg_ptr, XX, RX) >>> 0
      }
      jP() {
        TR.Mqf0(this.__wbg_ptr)
      }
      SP(XX, RX, CX) {
        TR.ZJ5z(this.__wbg_ptr, XX, RX, CX)
      }
      zP(XX) {
        const RX = TR.mbt2(this.__wbg_ptr, XX);
        if (RX[1]) throw hR(RX[0])
      }
      WP() {
        return TR.E7Ka(this.__wbg_ptr) >>> 0
      }
      ZP() {
        return TR.zC7z(this.__wbg_ptr) >>> 0
      }
      JP(XX, RX, CX) {
        TR.PMZP(this.__wbg_ptr, XX, RX, CX)
      }
      pP(XX, RX, CX) {
        TR.zuuA(this.__wbg_ptr, XX, RX, CX)
      }
      BP() {
        return TR.KXAa(this.__wbg_ptr) >>> 0
      }
      VP() {
        return TR.RbUj(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const XX = TR.RTqj();
        return this.__wbg_ptr = XX, mX.register(this, this.__wbg_ptr, this), this
      }
      static MP() {
        const XX = TR.SyRt();
        return oX.__wrap(XX)
      }
      UP() {
        return TR.jS9P(this.__wbg_ptr) >>> 0
      }
      FP() {
        return TR.IdGs(this.__wbg_ptr) >>> 0
      }
      xP(XX, RX, CX, fX) {
        const aX = TR.ExMC(this.__wbg_ptr, XX, RX, CX, fX);
        if (aX[1]) throw hR(aX[0])
      }
      yP() {
        return TR.CwZo(this.__wbg_ptr) >>> 0
      }
      kP() {
        return TR.wCZL(this.__wbg_ptr) >>> 0
      }
      mP(XX, RX, CX, fX) {
        TR.MwjO(this.__wbg_ptr, XX, RX, CX, fX)
      }
      vP(XX) {
        TR.W2WS(this.__wbg_ptr, XX)
      }
      qP(XX, RX, CX, fX, aX) {
        const nX = LR(RX, TR.bEeV),
          AX = uR,
          oX = iR(CX, TR.bEeV),
          iX = uR,
          LX = cR(fX, TR.bEeV),
          cX = uR,
          dX = TR.xSMt(this.__wbg_ptr, XX, nX, AX, oX, iX, LX, cX, aX);
        if (dX[1]) throw hR(dX[0])
      }
      KP(XX, RX, CX, fX) {
        const aX = LR(XX, TR.bEeV),
          nX = uR,
          AX = iR(RX, TR.bEeV),
          oX = uR,
          iX = cR(CX, TR.bEeV),
          LX = uR,
          cX = LR(fX, TR.bEeV),
          dX = uR,
          hX = TR.EO9z(this.__wbg_ptr, aX, nX, AX, oX, iX, LX, cX, dX);
        if (hX[1]) throw hR(hX[0])
      }
      wP(XX) {
        const RX = LR(XX, TR.bEeV),
          CX = uR,
          fX = TR.yMvD(this.__wbg_ptr, RX, CX);
        if (fX[1]) throw hR(fX[0])
      }
      HP() {
        return TR.ZzSI(this.__wbg_ptr) >>> 0
      }
      sP(XX) {
        const RX = TR.TpCW(this.__wbg_ptr, XX);
        if (RX[2]) throw hR(RX[1]);
        return RX[0] >>> 0
      }
      steer() {
        return TR.CZnM(this.__wbg_ptr) >>> 0
      }
      OP() {
        const XX = TR.Mrpf(this.__wbg_ptr);
        var RX = IX(XX[0], XX[1]).slice();
        return TR.wMBv(XX[0], 8 * XX[1], 8), RX
      }
      gP() {
        return TR.bWSt(this.__wbg_ptr) >>> 0
      }
      XP() {
        const XX = TR.XOrr(this.__wbg_ptr);
        var RX, CX, fX = (RX = XX[0], CX = XX[1], RX >>>= 0, (null !== gX && 0 !== gX.byteLength || (gX = new Int32Array(TR.memory.buffer)), gX).subarray(RX / 4, RX / 4 + CX)).slice();
        return TR.wMBv(XX[0], 4 * XX[1], 4), fX
      }
    }
    Symbol.dispose && (oX.prototype[Symbol.dispose] = oX.prototype.free);
    class iX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, vX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        TR.gZOF(XX, 0)
      }
      xd(XX) {
        const RX = iR(XX, TR.bEeV),
          CX = uR,
          fX = TR.wy6L(this.__wbg_ptr, RX, CX);
        if (fX[1]) throw hR(fX[0])
      }
      EP() {
        return TR.F0wP(this.__wbg_ptr) >>> 0
      }
      tP() {
        return TR.FLWM(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const XX = TR.ePMz();
        return this.__wbg_ptr = XX, vX.register(this, this.__wbg_ptr, this), this
      }
      run(XX, RX) {
        DX(XX, oX);
        const CX = TR.Zqpz(this.__wbg_ptr, XX.__wbg_ptr, RX);
        if (CX[2]) throw hR(CX[1]);
        return CX[0] >>> 0
      }
      rP(XX) {
        const RX = iR(XX, TR.bEeV),
          CX = uR;
        TR.lc7M(this.__wbg_ptr, RX, CX)
      }
      XG(XX) {
        const RX = iR(XX, TR.bEeV),
          CX = uR;
        TR.KKXW(this.__wbg_ptr, RX, CX)
      }
    }
    Symbol.dispose && (iX.prototype[Symbol.dispose] = iX.prototype.free);
    class LX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, KX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        TR.sKfu(XX, 0)
      }
      fG(XX, RX) {
        const CX = LR(XX, TR.bEeV),
          fX = uR;
        return TR.rzeh(this.__wbg_ptr, CX, fX, RX) >>> 0
      }
      aG(XX, RX, CX) {
        DX(XX, oX);
        const fX = LR(CX, TR.bEeV),
          aX = uR,
          nX = TR.QLZ9(this.__wbg_ptr, XX.__wbg_ptr, RX, fX, aX);
        if (nX[2]) throw hR(nX[1]);
        return nX[0] >>> 0
      }
      CG(XX) {
        return TR.f0Ls(this.__wbg_ptr, XX) >>> 0
      }
      constructor() {
        const XX = TR.oN3Y();
        return this.__wbg_ptr = XX, KX.register(this, this.__wbg_ptr, this), this
      }
      scan(XX, RX) {
        DX(XX, oX);
        const CX = TR.cZ8X(this.__wbg_ptr, XX.__wbg_ptr, RX);
        if (CX[2]) throw hR(CX[1]);
        return CX[0] >>> 0
      }
      oG(XX) {
        const RX = LR(XX, TR.bEeV),
          CX = uR;
        TR.l9Vw(this.__wbg_ptr, RX, CX)
      }
      AG() {
        return TR.Gr5L(this.__wbg_ptr) >>> 0
      }
      nG() {
        return TR.Kn9b(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (LX.prototype[Symbol.dispose] = LX.prototype.free);
    class cX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, qX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        TR.qL5Z(XX, 0)
      }
      LG(XX) {
        const RX = TR.fpKM(this.__wbg_ptr, XX);
        if (RX[2]) throw hR(RX[1]);
        return RX[0] >>> 0
      }
      compute(XX, RX, CX, fX) {
        var aX = AR(fX) ? 0 : dR(fX, TR.bEeV, TR.nA0p),
          nX = uR;
        const AX = TR.M3WM(this.__wbg_ptr, XX, AR(RX) ? Number.MAX_SAFE_INTEGER : RX | 0, CX, aX, nX);
        if (AX[2]) throw hR(AX[1]);
        return AX[0] >>> 0
      }
      dG(XX) {
        const RX = dR(XX, TR.bEeV, TR.nA0p),
          CX = uR;
        TR.wO2q(this.__wbg_ptr, RX, CX)
      }
      hG() {
        return TR.O225(this.__wbg_ptr)
      }
      PG(XX) {
        return TR.pbF1(this.__wbg_ptr, XX) >>> 0
      }
      GG() {
        return TR.GYq9(this.__wbg_ptr) >>> 0
      }
      NG() {
        return TR.AuaS(this.__wbg_ptr) >>> 0
      }
      eG(XX, RX) {
        const CX = TR.nTgj(this.__wbg_ptr, XX, RX);
        if (CX[1]) throw hR(CX[0])
      }
      bG() {
        return TR.e0Kd(this.__wbg_ptr) >>> 0
      }
      QG() {
        return TR.JN8N(this.__wbg_ptr) >>> 0
      }
      TG() {
        return TR.CHb2(this.__wbg_ptr) >>> 0
      }
      cG(XX, RX, CX) {
        const fX = iR(XX, TR.bEeV),
          aX = uR,
          nX = iR(RX, TR.bEeV),
          AX = uR,
          oX = TR.aYfn(this.__wbg_ptr, fX, aX, nX, AX, CX);
        if (oX[1]) throw hR(oX[0])
      }
      jG() {
        return TR.KGzL(this.__wbg_ptr) >>> 0
      }
      mesh(XX, RX, CX, fX, aX) {
        const nX = TR.Hva3(this.__wbg_ptr, XX, RX, CX, fX, aX);
        if (nX[2]) throw hR(nX[1]);
        return nX[0] >>> 0
      }
      constructor(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX) {
        const jX = oR(XX, TR.bEeV),
          SX = uR,
          zX = cR(RX, TR.bEeV),
          WX = uR,
          ZX = iR(CX, TR.bEeV),
          JX = uR,
          pX = LR(fX, TR.bEeV),
          BX = uR,
          VX = LR(aX, TR.bEeV),
          MX = uR,
          UX = iR(nX, TR.bEeV),
          FX = uR,
          xX = iR(AX, TR.bEeV),
          yX = uR,
          kX = cR(oX, TR.bEeV),
          mX = uR,
          vX = cR(iX, TR.bEeV),
          KX = uR,
          lX = LR(LX, TR.bEeV),
          YX = uR;
        var DX = AR(cX) ? 0 : oR(cX, TR.bEeV),
          IX = uR;
        const wX = iR(dX, TR.bEeV),
          HX = uR,
          sX = LR(hX, TR.bEeV),
          OX = uR;
        var gX = AR(PX) ? 0 : LR(PX, TR.bEeV),
          EX = uR,
          tX = AR(GX) ? 0 : LR(GX, TR.bEeV),
          rX = uR;
        const XR = cR(NX, TR.bEeV),
          RR = uR,
          CR = TR.v3FL(jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX, FX, xX, yX, kX, mX, vX, KX, lX, YX, DX, IX, wX, HX, sX, OX, gX, EX, tX, rX, XR, RR, eX, bX, QX, TX, uX);
        if (CR[2]) throw hR(CR[1]);
        return this.__wbg_ptr = CR[0], qX.register(this, this.__wbg_ptr, this), this
      }
      uG(XX, RX) {
        const CX = iR(XX, TR.bEeV),
          fX = uR,
          aX = TR.TzqS(this.__wbg_ptr, CX, fX, RX);
        if (aX[3]) throw hR(aX[2]);
        var nX = HX(aX[0], aX[1]).slice();
        return TR.wMBv(aX[0], 1 * aX[1], 1), nX
      }
      SG(XX) {
        TR.qB6D(this.__wbg_ptr, AR(XX) ? 16777215 : XX)
      }
      zG(XX) {
        return TR.pJrr(this.__wbg_ptr, XX) >>> 0
      }
      ZG() {
        return TR.jiZO(this.__wbg_ptr) >>> 0
      }
      WG() {
        const XX = TR.UmAi(this.__wbg_ptr);
        if (XX[2]) throw hR(XX[1]);
        return 0 !== XX[0]
      }
      JG() {
        return TR.yrG3(this.__wbg_ptr) >>> 0
      }
      pG() {
        return TR.gFDi(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (cX.prototype[Symbol.dispose] = cX.prototype.free);
    class dX {
      __destroy_into_raw() {
        const XX = this.__wbg_ptr;
        return this.__wbg_ptr = 0, lX.unregister(this), XX
      }
      free() {
        const XX = this.__destroy_into_raw();
        TR.V5pJ(XX, 0)
      }
      compute(XX, RX, CX, fX) {
        var aX = AR(fX) ? 0 : dR(fX, TR.bEeV, TR.nA0p),
          nX = uR;
        const AX = TR.PNgC(this.__wbg_ptr, XX, AR(RX) ? Number.MAX_SAFE_INTEGER : RX | 0, CX, aX, nX);
        if (AX[2]) throw hR(AX[1]);
        return AX[0] >>> 0
      }
      dG(XX) {
        const RX = dR(XX, TR.bEeV, TR.nA0p),
          CX = uR;
        TR.AFxz(this.__wbg_ptr, RX, CX)
      }
      QG() {
        return TR.SIyV(this.__wbg_ptr) >>> 0
      }
      TG() {
        return TR.z135(this.__wbg_ptr) >>> 0
      }
      BG(XX) {
        const RX = TR.qlcn(this.__wbg_ptr, XX);
        if (RX[2]) throw hR(RX[1]);
        return RX[0] >>> 0
      }
      constructor(XX, RX, CX, fX, aX, nX) {
        const AX = oR(XX, TR.bEeV),
          oX = uR,
          iX = cR(RX, TR.bEeV),
          LX = uR,
          cX = iR(CX, TR.bEeV),
          dX = uR,
          hX = LR(fX, TR.bEeV),
          PX = uR,
          GX = TR.x2L5(AX, oX, iX, LX, cX, dX, hX, PX, aX, nX);
        if (GX[2]) throw hR(GX[1]);
        return this.__wbg_ptr = GX[0], lX.register(this, this.__wbg_ptr, this), this
      }
      ZG() {
        return TR.w7zX(this.__wbg_ptr) >>> 0
      }
      WG() {
        const XX = TR.QjUx(this.__wbg_ptr);
        if (XX[2]) throw hR(XX[1]);
        return 0 !== XX[0]
      }
      JG() {
        return TR.GHHB(this.__wbg_ptr) >>> 0
      }
    }

    function hX() {
      const XX = TR.OjmG();
      var RX = wX(XX[0], XX[1]).slice();
      return TR.wMBv(XX[0], 4 * XX[1], 4), RX
    }

    function PX(XX, RX) {
      let CX, fX;
      try {
        const aX = oR(XX, TR.bEeV),
          nX = uR,
          AX = dR(RX, TR.bEeV, TR.nA0p),
          oX = uR,
          iX = TR.Qx1y(aX, nX, AX, oX);
        return CX = iX[0], fX = iX[1], EX(iX[0], iX[1])
      } finally {
        TR.wMBv(CX, fX, 1)
      }
    }

    function GX() {
      const XX = TR.sgwc();
      var RX = wX(XX[0], XX[1]).slice();
      return TR.wMBv(XX[0], 4 * XX[1], 4), RX
    }

    function NX(XX) {
      return 0 !== TR.qxxl(XX)
    }

    function eX(XX, RX) {
      const CX = dR(XX, TR.bEeV, TR.nA0p),
        fX = uR,
        aX = TR.X3Qf(CX, fX, RX);
      if (aX[1]) throw hR(aX[0])
    }

    function bX() {
      TR.B1Gl()
    }

    function QX() {
      return TR.Tutc() >>> 0
    }

    function TX(XX) {
      return 0 !== TR.lk6F(XX)
    }

    function uX(XX) {
      return 0 !== TR.q99A(XX)
    }

    function jX(XX) {
      TR.opBM(XX)
    }

    function SX() {
      return TR.lKSw() >>> 0
    }

    function zX() {
      return TR.viGG() >>> 0
    }

    function WX() {
      return 0 !== TR.kPcl()
    }

    function ZX() {
      const XX = TR.HcYG();
      var RX = wX(XX[0], XX[1]).slice();
      return TR.wMBv(XX[0], 4 * XX[1], 4), RX
    }

    function JX() {
      const XX = TR.toTe();
      var RX = wX(XX[0], XX[1]).slice();
      return TR.wMBv(XX[0], 4 * XX[1], 4), RX
    }

    function pX() {
      const XX = TR.OYuX();
      var RX = wX(XX[0], XX[1]).slice();
      return TR.wMBv(XX[0], 4 * XX[1], 4), RX
    }

    function BX() {
      return TR.pOjf() >>> 0
    }

    function VX() {
      TR.yCDx()
    }

    function MX() {
      let XX, RX;
      try {
        const CX = TR.jpeq();
        return XX = CX[0], RX = CX[1], EX(CX[0], CX[1])
      } finally {
        TR.wMBv(XX, RX, 1)
      }
    }

    function UX(XX) {
      TR.acSj(YX(XX))
    }

    function FX() {
      return {
        __proto__: null,
        PkEQ: {
          __proto__: null,
          U2Gx: function(XX, RX) {
            return YX(Error(EX(XX, RX)))
          },
          y5WC: function(XX, RX) {
            throw new Error(EX(XX, RX))
          },
          WDjT: function(XX) {
            fR(XX).call()
          },
          ePN3: function(XX, RX) {
            console.error(EX(XX, RX))
          },
          fy56: function() {
            return performance.now()
          },
          eR5v: function(XX) {
            hR(XX)
          }
        }
      }
    }
    Symbol.dispose && (dX.prototype[Symbol.dispose] = dX.prototype.free);
    const xX = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((XX => TR.snBc(XX, 1))),
      yX = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((XX => TR.E7mw(XX, 1))),
      kX = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((XX => TR.SwA0(XX, 1))),
      mX = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((XX => TR.TTXo(XX, 1))),
      vX = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((XX => TR.gZOF(XX, 1))),
      KX = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((XX => TR.sKfu(XX, 1))),
      qX = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((XX => TR.qL5Z(XX, 1))),
      lX = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((XX => TR.V5pJ(XX, 1)));

    function YX(XX) {
      nR === aR.length && aR.push(aR.length + 1);
      const RX = nR;
      return nR = aR[RX], aR[RX] = XX, RX
    }

    function DX(XX, RX) {
      if (!(XX instanceof RX)) throw new Error(`expected instance of ${RX.name}`)
    }

    function IX(XX, RX) {
      return XX >>>= 0, OX().subarray(XX / 8, XX / 8 + RX)
    }

    function wX(XX, RX) {
      return XX >>>= 0, XR().subarray(XX / 4, XX / 4 + RX)
    }

    function HX(XX, RX) {
      return XX >>>= 0, CR().subarray(XX / 1, XX / 1 + RX)
    }
    let sX = null;

    function OX() {
      return null !== sX && 0 !== sX.byteLength || (sX = new Float64Array(TR.memory.buffer)), sX
    }
    let gX = null;

    function EX(XX, RX) {
      return function(XX, RX) {
        NR += RX, NR >= GR && (PR = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), PR.decode(), NR = RX);
        return PR.decode(CR().subarray(XX, XX + RX))
      }(XX >>> 0, RX)
    }
    let tX = null;
    let rX = null;

    function XR() {
      return null !== rX && 0 !== rX.byteLength || (rX = new Uint32Array(TR.memory.buffer)), rX
    }
    let RR = null;

    function CR() {
      return null !== RR && 0 !== RR.byteLength || (RR = new Uint8Array(TR.memory.buffer)), RR
    }

    function fR(XX) {
      return aR[XX]
    }
    let aR = new Array(1024).fill(void 0);
    aR.push(void 0, null, !0, !1);
    let nR = aR.length;

    function AR(XX) {
      return void 0 === XX || null === XX
    }

    function oR(XX, RX) {
      const CX = RX(2 * XX.length, 2) >>> 0;
      return (null !== tX && 0 !== tX.byteLength || (tX = new Uint16Array(TR.memory.buffer)), tX).set(XX, CX / 2), uR = XX.length, CX
    }

    function iR(XX, RX) {
      const CX = RX(4 * XX.length, 4) >>> 0;
      return XR().set(XX, CX / 4), uR = XX.length, CX
    }

    function LR(XX, RX) {
      const CX = RX(1 * XX.length, 1) >>> 0;
      return CR().set(XX, CX / 1), uR = XX.length, CX
    }

    function cR(XX, RX) {
      const CX = RX(8 * XX.length, 8) >>> 0;
      return OX().set(XX, CX / 8), uR = XX.length, CX
    }

    function dR(XX, RX, CX) {
      if (void 0 === CX) {
        const CX = eR.encode(XX),
          fX = RX(CX.length, 1) >>> 0;
        return CR().subarray(fX, fX + CX.length).set(CX), uR = CX.length, fX
      }
      let fX = XX.length,
        aX = RX(fX, 1) >>> 0;
      const nX = CR();
      let AX = 0;
      for (; AX < fX; AX++) {
        const RX = XX.charCodeAt(AX);
        if (RX > 127) break;
        nX[aX + AX] = RX
      }
      if (AX !== fX) {
        0 !== AX && (XX = XX.slice(AX)), aX = CX(aX, fX, fX = AX + 3 * XX.length, 1) >>> 0;
        const RX = CR().subarray(aX + AX, aX + fX);
        AX += eR.encodeInto(XX, RX).written, aX = CX(aX, fX, AX, 1) >>> 0
      }
      return uR = AX, aX
    }

    function hR(XX) {
      const RX = fR(XX);
      return function(XX) {
        XX < 1028 || (aR[XX] = nR, nR = XX)
      }(XX), RX
    }
    let PR = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    PR.decode();
    const GR = 2146435072;
    let NR = 0;
    const eR = new TextEncoder;
    "encodeInto" in eR || (eR.encodeInto = function(XX, RX) {
      const CX = eR.encode(XX);
      return RX.set(CX), {
        read: XX.length,
        written: CX.length
      }
    });
    let bR, QR, TR, uR = 0;

    function jR(XX, RX) {
      return QR = XX, TR = XX.exports, bR = RX, sX = null, gX = null, tX = null, rX = null, RR = null, TR.YJ7m(), TR
    }

    function SR(XX) {
      if (void 0 !== TR) return TR;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module: XX
      } = XX) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RX = FX();
      XX instanceof WebAssembly.Module || (XX = new WebAssembly.Module(XX));
      return jR(new WebAssembly.Instance(XX, RX), XX)
    }
    async function zR(XX) {
      if (void 0 !== TR) return TR;
      void 0 !== XX && (Object.getPrototypeOf(XX) === Object.prototype ? ({
        module_or_path: XX
      } = XX) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RX = FX();
      ("string" === typeof XX || "function" === typeof Request && XX instanceof Request || "function" === typeof URL && XX instanceof URL) && (XX = fetch(XX));
      const {
        instance: CX,
        module: fX
      } = await async function(XX, RX) {
        if ("function" === typeof Response && XX instanceof Response) {
          if (!XX.ok) throw new Error(`failed to fetch Wasm: ${XX.status} ${XX.statusText} fetching '${XX.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(XX, RX)
          } catch (CX) {
            if (! function(XX) {
                switch (XX) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(XX.type) || "application/wasm" === XX.headers.get("Content-Type")) throw CX;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", CX)
          }
          const fX = await XX.arrayBuffer();
          return await WebAssembly.instantiate(fX, RX)
        } {
          const CX = await WebAssembly.instantiate(XX, RX);
          return CX instanceof WebAssembly.Instance ? {
            instance: CX,
            module: XX
          } : CX
        }
      }(await XX, RX);
      return jR(CX, fX)
    }
  },
  37585: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      g: () => oX,
      j: () => iX
    });
    var fX = CX(37594),
      aX = CX(2471),
      nX = CX(37600);
    const AX = {
      name: aX.e,
      url: () => new CX.U(CX(37607)),
      init: fX.default,
      bindings: fX
    };

    function oX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX,
        RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AX,
        CX = arguments.length > 2 ? arguments[2] : void 0;
      return (0, nX.l)(XX, RX, CX)
    }

    function iX(XX) {
      return (0, aX.J)((() => XX), fX, AX)
    }
  },
  37573: (XX, RX, CX) => {
    function fX(XX, RX) {
      return new Error(`${XX}: ${RX instanceof Error?`${RX.name}: ${RX.message}`:String(RX)}`, {
        cause: RX
      })
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  37569: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      f: () => iX
    });
    var fX = CX(2480),
      aX = CX(7590),
      nX = CX(37573);

    function AX() {
      return new URL(new CX.U(CX(37576)).href, globalThis.location?.href).href
    }
    let oX = null;

    function iX() {
      return oX ??= (async () => (0, fX.G)(new URL(AX()), (0, aX.c)("bloxd_wasm_textures")))().catch((XX => {
        throw (0, nX.e)((0, fX.J)(XX), XX)
      })), oX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);