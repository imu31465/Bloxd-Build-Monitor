export const id = 246;
export const ids = [245, 246];
export const modules = {
  37233: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CAPPED_COUNTS_VISIT_CAP: () => VN,
      reportCappedWasmFailure: () => HN,
      reportUncappedWasmFailure: () => KN,
      reportWasmCrash: () => ON,
      reportWasmFailure: () => uN
    });
    var tN = eN(2196);

    function ON(NN) {
      (0, tN.reportClientError)("wasm_load", NN.message, NN.code)
    }
    const VN = tN.MAX_ERRORS_PER_VISIT - 4;

    function uN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, tN.MAX_ERRORS_PER_VISIT, {
        context: ON
      })
    }

    function KN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, 1 / 0, {
        context: ON
      })
    }

    function HN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, VN, {
        context: ON
      })
    }
  },
  39634: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => iN,
      f: () => bN,
      j: () => GN,
      k: () => wN
    });
    var tN = eN(39655),
      ON = eN(3143),
      VN = eN(39674),
      uN = eN(3145),
      KN = eN(37233),
      HN = eN(2228),
      FN = eN(5440),
      fN = eN(5702),
      rN = eN(5695),
      dN = eN(39641),
      LN = eN(2196),
      BN = eN(39648),
      jN = eN(39653),
      TN = eN(3140);
    let hN = !1;
    const RN = 40;
    var XN = eN(997),
      YN = eN(6060);
    const gN = "bloxdWasmFailureReported";

    function JN() {
      return "undefined" === typeof WebAssembly
    }

    function iN() {
      return (0, tN.g)()
    }

    function wN() {
      if (JN()) return "this browser has no WebAssembly";
      const NN = (0, ON.m)();
      return "compile" === NN || "instantiate" === NN ? `the core wasm didn't load here (${(0,ON.g)()})` : null
    }
    async function ZN(NN) {
      return await (0, XN.o)(), await (0, VN.e)(VN.d, void 0, NN)
    }

    function bN() {
      JN() || (0, YN.c)((() => {
        ZN()
      }))
    }

    function GN() {
      if (JN()) return async () => ((0, FN.i)("unsupported", 0), sN("unsupported", "This browser has no WebAssembly"), !1);
      const NN = {
        reloadFailedDownload: !0
      };
      return ZN(NN), async () => {
        var nN;
        const eN = performance.now();
        await ZN(NN);
        const tN = (performance.now() - eN) / 1e3;
        if ((0, ON.K)()) return (0, FN.i)("ready", tN), hN || (hN = !0, (0, ON.R)((() => {
          if ("call" !== (0, ON.m)()) return;
          const NN = (0, ON.l)(),
            nN = (0, dN.m)(NN, ON.B, ON.Z),
            eN = (0, ON.p)().buffer.byteLength,
            tN = (0, dN.f)(nN.kind, nN.refusedBytes),
            VN = tN ? "alloc_failed" : nN.kind,
            uN = (0, BN.g)(eN),
            KN = tN ? `_r${Math.floor(Math.log2(nN.refusedBytes))}` : "",
            HN = (0, TN.e)();
          null === HN && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const FN = new Error((0, jN.e)(NN, eN, nN));
          if (NN instanceof Error && void 0 !== NN.stack) {
            const nN = NN.stack.split("\n"),
              eN = nN.length > RN ? [...nN.slice(0, RN / 2), ...nN.slice(-RN / 2)] : nN;
            FN.stack = eN.join("\n")
          }(0, LN.reportClientError)("wasm_load", FN, `wasm_call_${VN}_${null!==HN&&void 0!==HN?HN:"unnamed"}_m${uN}${KN}`)
        }))), (0, uN.V)(VN.d.url()) && (0, HN.d)((() => {
          (0, KN.reportCappedWasmFailure)("wasm_load", fN.b.message, fN.b.code)
        })), !0;
        const XN = rN.e[null !== (nN = (0, ON.m)()) && void 0 !== nN ? nN : "call"];
        return (0, FN.i)(XN, tN), sN(XN, (0, ON.g)()), !1
      }
    }

    function sN(NN, nN) {
      (0, rN.k)(gN, `Bloxd wasm ${NN}, so the game can't start: ${nN}`, nN, NN)
    }
  },
  39653: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      h: () => FN,
      k: () => uN,
      o: () => rN
    });
    var tN = eN(39641),
      ON = eN(12);
    const VN = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function uN(NN) {
      if (NN instanceof WebAssembly.RuntimeError) return !0;
      const nN = NN instanceof Error ? NN.stack : void 0;
      return "string" === typeof nN && VN.test(nN)
    }

    function KN(NN, nN, eN) {
      var ON;
      const uN = NN instanceof Error ? NN.name : "thrown",
        KN = (NN instanceof Error && null !== (ON = NN.stack) && void 0 !== ON ? ON : "").split("\n").filter((NN => VN.test(NN))).slice(0, 8).map((NN => NN.trim())),
        HN = null === nN ? "wasm memory unknown" : `wasm memory ${Math.round(nN/2**20)} MB`,
        FN = null === eN.panic ? "" : `, panic: ${(0,tN.j)(eN.panic)}`,
        fN = `${uN}: ${NN instanceof Error?NN.message:String(NN)}`;
      return `${(0,tN.p)(eN.kind,eN.refusedBytes)} ${fN} (${HN})${FN}${KN.length>0?` | ${KN.join(" < ")}`:""}`
    }
    const HN = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function FN(NN) {
      var nN;
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(NN instanceof Error) || !HN.test(NN.message)) return {};
      if (!("detached" in eN)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, ON.O)(null === (nN = (0, ON.I)(eN, "detached")) || void 0 === nN ? void 0 : nN.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const fN = 500;

    function rN(NN) {
      let nN = "[object Object]";
      try {
        nN = String(NN)
      } catch {}
      if ("[object Object]" !== nN) return nN;
      try {
        var eN, tN;
        return null !== (eN = null === (tN = JSON.stringify(NN)) || void 0 === tN ? void 0 : tN.slice(0, fN)) && void 0 !== eN ? eN : nN
      } catch {
        return nN
      }
    }
  },
  39706: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_bg.b642dee216a55e2a5cc0.wasm"
  },
  39672: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_textures_bg.e482fd22278b390dd32f.wasm"
  },
  39680: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      IN: () => tN,
      EnvelopeKind: () => ON,
      AN: () => VN,
      PhysicsEngine: () => uN,
      en: () => KN,
      ve: () => HN,
      le: () => FN,
      qt: () => fN,
      NO: () => rN,
      TO: () => dN,
      UV: () => LN,
      Nu: () => BN,
      LH: () => jN,
      MH: () => TN,
      default: () => wn,
      initSync: () => Jn,
      OF: () => hN,
      xf: () => RN,
      Or: () => XN,
      Pr: () => YN,
      Er: () => gN,
      mr: () => JN,
      Wr: () => iN,
      zr: () => wN,
      qr: () => ZN,
      Ar: () => bN,
      Nd: () => GN,
      td: () => sN,
      Od: () => cN,
      Vd: () => oN,
      ud: () => yN
    });
    class tN {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, MN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        Xn.tcbN(NN, 0)
      }
      Kd() {
        const NN = Xn.ieGX(this.__wbg_ptr);
        if (NN[2]) throw dn(NN[1]);
        return NN[0] >>> 0
      }
      capacity() {
        return Xn.bPTr(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const NN = Xn.dDww();
        return this.__wbg_ptr = NN, MN.register(this, this.__wbg_ptr, this), this
      }
      Hd() {
        return Xn.C470(this.__wbg_ptr) >>> 0
      }
      Fd(NN) {
        const nN = Xn.KMV7(this.__wbg_ptr, NN);
        if (nN[2]) throw dn(nN[1]);
        return nN[0] >>> 0
      }
      fd(NN) {
        const nN = Xn.PesM(this.__wbg_ptr, NN);
        if (nN[2]) throw dn(nN[1]);
        return nN[0] >>> 0
      }
    }
    Symbol.dispose && (tN.prototype[Symbol.dispose] = tN.prototype.free);
    const ON = Object.freeze({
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
    class VN {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, DN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        Xn.sHEW(NN, 0)
      }
      Ld(NN, nN) {
        const eN = Xn.FRs0(this.__wbg_ptr, NN, nN);
        if (eN[2]) throw dn(eN[1]);
        return eN[0] >>> 0
      }
      Bd(NN) {
        const nN = Xn.I2ii(this.__wbg_ptr, NN);
        if (nN[2]) throw dn(nN[1]);
        return nN[0] >>> 0
      }
      jd() {
        Xn.ZZUw(this.__wbg_ptr)
      }
      static Td() {
        return Xn.DuKc() >>> 0
      }
      hd() {
        return Xn.JpIs(this.__wbg_ptr) >>> 0
      }
      Rd() {
        const NN = Xn.Z4yJ(this.__wbg_ptr);
        return 0 === NN[0] ? void 0 : NN[1]
      }
      Xd() {
        return Xn.wYSE(this.__wbg_ptr) >>> 0
      }
      Yd() {
        return Xn.fTdm(this.__wbg_ptr) >>> 0
      }
      static dd() {
        return Xn.ohLF() >>> 0
      }
      constructor() {
        const NN = Xn.Tjln();
        return this.__wbg_ptr = NN, DN.register(this, this.__wbg_ptr, this), this
      }
      Jd() {
        return Xn.Pe7V(this.__wbg_ptr) >>> 0
      }
      wd() {
        return Xn.ayzQ(this.__wbg_ptr) >>> 0
      }
      Zd() {
        return Xn.aPIz(this.__wbg_ptr) >>> 0
      }
      rd(NN) {
        return Xn.jsP9(this.__wbg_ptr, NN) >>> 0
      }
      reserve(NN, nN) {
        const eN = Xn.sTpq(this.__wbg_ptr, NN, nN);
        if (eN[1]) throw dn(eN[0])
      }
      sd(NN, nN) {
        const eN = Hn(NN, Xn.iBIx),
          tN = Yn;
        Xn.C55V(this.__wbg_ptr, eN, tN, nN)
      }
      text() {
        let NN, nN;
        try {
          const eN = Xn.Tg9P(this.__wbg_ptr);
          return NN = eN[0], nN = eN[1], zN(eN[0], eN[1])
        } finally {
          Xn.ojlu(NN, nN, 1)
        }
      }
    }
    Symbol.dispose && (VN.prototype[Symbol.dispose] = VN.prototype.free);
    class uN {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, pN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        Xn.NJTI(NN, 0)
      }
      yd(NN, nN) {
        lN(nN, tN);
        const eN = Xn.i1lb(this.__wbg_ptr, NN, nN.__wbg_ptr);
        if (eN[2]) throw dn(eN[1]);
        return eN[0] >>> 0
      }
      Cd() {
        const NN = Xn.pmOW(this.__wbg_ptr);
        if (NN[1]) throw dn(NN[0])
      }
      vd(NN, nN, eN, tN, ON, VN, uN, HN, FN, fN, rN) {
        lN(NN, KN);
        const dN = Xn.kkje(this.__wbg_ptr, NN.__wbg_ptr, nN, eN, tN, ON, VN, uN, HN, FN, fN, rN);
        if (dN[2]) throw dn(dN[1]);
        return dN[0]
      }
      Id() {
        const NN = Xn.bGWE(this.__wbg_ptr);
        var nN = xN(NN[0], NN[1]).slice();
        return Xn.ojlu(NN[0], 8 * NN[1], 8), nN
      }
      Sd() {
        return Xn.nwsC(this.__wbg_ptr) >>> 0
      }
      kd() {
        return Xn.xinB(this.__wbg_ptr) >>> 0
      }
      Ud() {
        return Xn.WhI1(this.__wbg_ptr) >>> 0
      }
      constructor(NN, nN, eN, tN, ON, VN, uN, KN) {
        const HN = Xn.ns6F(NN, nN, eN, tN, ON, VN, uN, KN);
        if (HN[2]) throw dn(HN[1]);
        return this.__wbg_ptr = HN[0], pN.register(this, this.__wbg_ptr, this), this
      }
      xd(NN) {
        lN(NN, tN);
        const nN = Xn.Y34k(this.__wbg_ptr, NN.__wbg_ptr);
        if (nN[2]) throw dn(nN[1]);
        return nN[0] >>> 0
      }
      Pd(NN) {
        const nN = Xn.KiuB(this.__wbg_ptr, NN);
        if (nN[1]) throw dn(nN[0])
      }
      Ed() {
        return Xn.mRxd(this.__wbg_ptr) >>> 0
      }
      resume(NN, nN) {
        lN(NN, KN), lN(nN, tN);
        const eN = Xn.juz2(this.__wbg_ptr, NN.__wbg_ptr, nN.__wbg_ptr);
        if (eN[2]) throw dn(eN[1]);
        return eN[0] >>> 0
      }
      NL(NN) {
        const nN = Xn.XJAp(this.__wbg_ptr, NN);
        if (nN[1]) throw dn(nN[0])
      }
      tL(NN, nN) {
        lN(nN, tN);
        const eN = Xn.Fo5Q(this.__wbg_ptr, NN, nN.__wbg_ptr);
        if (eN[1]) throw dn(eN[0])
      }
      uL(NN) {
        const nN = fn(NN, Xn.iBIx),
          eN = Yn,
          tN = Xn.tb7b(this.__wbg_ptr, nN, eN);
        if (tN[1]) throw dn(tN[0])
      }
      Dd(NN, nN, eN, tN, ON, VN) {
        const uN = Xn.hcmx(this.__wbg_ptr, NN, nN, eN, tN, ON, VN);
        if (uN[1]) throw dn(uN[0])
      }
      pd(NN, nN, eN, tN) {
        const ON = Hn(NN, Xn.iBIx),
          VN = Yn,
          uN = fn(nN, Xn.iBIx),
          KN = Yn,
          HN = fn(eN, Xn.iBIx),
          FN = Yn,
          fN = fn(tN, Xn.iBIx),
          rN = Yn,
          dN = Xn.WzYF(this.__wbg_ptr, ON, VN, uN, KN, HN, FN, fN, rN);
        if (dN[1]) throw dn(dN[0])
      }
      HL(NN, nN) {
        lN(nN, tN);
        const eN = Xn.RL17(this.__wbg_ptr, NN, nN.__wbg_ptr);
        if (eN[1]) throw dn(eN[0])
      }
      ld(NN, nN, eN) {
        const tN = Xn.pSt3(this.__wbg_ptr, NN, nN, eN);
        if (tN[1]) throw dn(tN[0])
      }
      rL(NN, nN, eN, tN, ON, VN, uN, HN, FN, fN) {
        lN(NN, KN);
        return Xn.RqTY(this.__wbg_ptr, NN.__wbg_ptr, nN, eN, tN, ON, VN, uN, HN, FN, fN)
      }
    }
    Symbol.dispose && (uN.prototype[Symbol.dispose] = uN.prototype.free);
    class KN {
      static __wrap(NN) {
        const nN = Object.create(KN.prototype);
        return nN.__wbg_ptr = NN, vN.register(nN, nN.__wbg_ptr, nN), nN
      }
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, vN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        Xn.Hsrl(NN, 0)
      }
      LL(NN) {
        const nN = Xn.fnr8(this.__wbg_ptr, NN);
        if (nN[2]) throw dn(nN[1]);
        return nN[0] >>> 0
      }
      BL(NN, nN, eN) {
        return Xn.bhXV(this.__wbg_ptr, NN, nN, eN)
      }
      jL(NN, nN, eN) {
        return Xn.xgft(this.__wbg_ptr, NN, nN, eN) >>> 0
      }
      TL(NN, nN, eN, tN) {
        return 0 !== Xn.oHhI(this.__wbg_ptr, NN, nN, eN, tN)
      }
      hL() {
        Xn.pMeL(this.__wbg_ptr)
      }
      RL(NN) {
        const nN = Xn.qKIc(this.__wbg_ptr, NN);
        if (nN[3]) throw dn(nN[2]);
        var eN = PN(nN[0], nN[1]).slice();
        return Xn.ojlu(nN[0], 1 * nN[1], 1), eN
      }
      evict(NN, nN) {
        return Xn.tFsi(this.__wbg_ptr, NN, nN) >>> 0
      }
      XL() {
        Xn.nRft(this.__wbg_ptr)
      }
      YL(NN, nN, eN) {
        Xn.oxaW(this.__wbg_ptr, NN, nN, eN)
      }
      gL(NN) {
        const nN = Xn.WkFz(this.__wbg_ptr, NN);
        if (nN[1]) throw dn(nN[0])
      }
      JL() {
        return Xn.O9Bs(this.__wbg_ptr) >>> 0
      }
      iL() {
        return Xn.A6cc(this.__wbg_ptr) >>> 0
      }
      wL(NN, nN, eN) {
        Xn.Vj1E(this.__wbg_ptr, NN, nN, eN)
      }
      ZL(NN, nN, eN) {
        Xn.fLvr(this.__wbg_ptr, NN, nN, eN)
      }
      bL() {
        return Xn.ysAn(this.__wbg_ptr) >>> 0
      }
      sL() {
        return Xn.U91P(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const NN = Xn.hZf3();
        return this.__wbg_ptr = NN, vN.register(this, this.__wbg_ptr, this), this
      }
      static cL() {
        const NN = Xn.It10();
        return KN.__wrap(NN)
      }
      oL() {
        return Xn.WcN5(this.__wbg_ptr) >>> 0
      }
      yL() {
        return Xn.y2uz(this.__wbg_ptr) >>> 0
      }
      CL(NN, nN, eN, tN) {
        const ON = Xn.VHLR(this.__wbg_ptr, NN, nN, eN, tN);
        if (ON[1]) throw dn(ON[0])
      }
      ML() {
        return Xn.xCN9(this.__wbg_ptr) >>> 0
      }
      DL() {
        return Xn.KAzd(this.__wbg_ptr) >>> 0
      }
      pL(NN, nN, eN, tN) {
        Xn.GViZ(this.__wbg_ptr, NN, nN, eN, tN)
      }
      vL(NN) {
        Xn.GDOB(this.__wbg_ptr, NN)
      }
      SL(NN) {
        const nN = Fn(NN, Xn.iBIx),
          eN = Yn;
        Xn.KdY3(this.__wbg_ptr, nN, eN)
      }
      UL(NN, nN, eN, tN, ON) {
        const VN = Fn(nN, Xn.iBIx),
          uN = Yn,
          KN = Hn(eN, Xn.iBIx),
          HN = Yn,
          FN = fn(tN, Xn.iBIx),
          fN = Yn,
          rN = Xn.jk9d(this.__wbg_ptr, NN, VN, uN, KN, HN, FN, fN, ON);
        if (rN[1]) throw dn(rN[0])
      }
      kL(NN, nN, eN, tN) {
        const ON = Fn(NN, Xn.iBIx),
          VN = Yn,
          uN = Hn(nN, Xn.iBIx),
          KN = Yn,
          HN = fn(eN, Xn.iBIx),
          FN = Yn,
          fN = Fn(tN, Xn.iBIx),
          rN = Yn,
          dN = Xn.zjWb(this.__wbg_ptr, ON, VN, uN, KN, HN, FN, fN, rN);
        if (dN[1]) throw dn(dN[0])
      }
      aL(NN) {
        const nN = Fn(NN, Xn.iBIx),
          eN = Yn,
          tN = Xn.TQii(this.__wbg_ptr, nN, eN);
        if (tN[1]) throw dn(tN[0])
      }
      PL() {
        return Xn.vS5b(this.__wbg_ptr) >>> 0
      }
      EL(NN) {
        const nN = Xn.oZGF(this.__wbg_ptr, NN);
        if (nN[2]) throw dn(nN[1]);
        return nN[0] >>> 0
      }
      steer() {
        return Xn.tu6K(this.__wbg_ptr) >>> 0
      }
      mL() {
        const NN = Xn.IYO4(this.__wbg_ptr);
        var nN = xN(NN[0], NN[1]).slice();
        return Xn.ojlu(NN[0], 8 * NN[1], 8), nN
      }
      WL() {
        return Xn.r21i(this.__wbg_ptr) >>> 0
      }
      zd() {
        const NN = Xn.cM6n(this.__wbg_ptr);
        var nN, eN, tN = (nN = NN[0], eN = NN[1], nN >>>= 0, (null !== WN && 0 !== WN.byteLength || (WN = new Int32Array(Xn.memory.buffer)), WN).subarray(nN / 4, nN / 4 + eN)).slice();
        return Xn.ojlu(NN[0], 4 * NN[1], 4), tN
      }
    }
    Symbol.dispose && (KN.prototype[Symbol.dispose] = KN.prototype.free);
    class HN {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, IN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        Xn.Aa0a(NN, 0)
      }
      cr(NN) {
        const nN = Hn(NN, Xn.iBIx),
          eN = Yn,
          tN = Xn.xxCP(this.__wbg_ptr, nN, eN);
        if (tN[1]) throw dn(tN[0])
      }
      zL() {
        return Xn.Znat(this.__wbg_ptr) >>> 0
      }
      qL() {
        return Xn.vHie(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const NN = Xn.QcDl();
        return this.__wbg_ptr = NN, IN.register(this, this.__wbg_ptr, this), this
      }
      run(NN, nN) {
        lN(NN, KN);
        const eN = Xn.fPjj(this.__wbg_ptr, NN.__wbg_ptr, nN);
        if (eN[2]) throw dn(eN[1]);
        return eN[0] >>> 0
      }
      AL(NN) {
        const nN = Hn(NN, Xn.iBIx),
          eN = Yn;
        Xn.URAU(this.__wbg_ptr, nN, eN)
      }
      NB(NN) {
        const nN = Hn(NN, Xn.iBIx),
          eN = Yn;
        Xn.p6hG(this.__wbg_ptr, nN, eN)
      }
    }
    Symbol.dispose && (HN.prototype[Symbol.dispose] = HN.prototype.free);
    class FN {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, SN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        Xn.tRrL(NN, 0)
      }
      eB(NN, nN) {
        const eN = Fn(NN, Xn.iBIx),
          tN = Yn;
        return Xn.WnoT(this.__wbg_ptr, eN, tN, nN) >>> 0
      }
      tB(NN, nN, eN) {
        lN(NN, KN);
        const tN = Fn(eN, Xn.iBIx),
          ON = Yn,
          VN = Xn.jLUZ(this.__wbg_ptr, NN.__wbg_ptr, nN, tN, ON);
        if (VN[2]) throw dn(VN[1]);
        return VN[0] >>> 0
      }
      nB(NN) {
        return Xn.yRg3(this.__wbg_ptr, NN) >>> 0
      }
      constructor() {
        const NN = Xn.GoIZ();
        return this.__wbg_ptr = NN, SN.register(this, this.__wbg_ptr, this), this
      }
      scan(NN, nN) {
        lN(NN, KN);
        const eN = Xn.p3RL(this.__wbg_ptr, NN.__wbg_ptr, nN);
        if (eN[2]) throw dn(eN[1]);
        return eN[0] >>> 0
      }
      uB(NN) {
        const nN = Fn(NN, Xn.iBIx),
          eN = Yn;
        Xn.VXUX(this.__wbg_ptr, nN, eN)
      }
      VB() {
        return Xn.zVgU(this.__wbg_ptr) >>> 0
      }
      OB() {
        return Xn.W0qr(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (FN.prototype[Symbol.dispose] = FN.prototype.free);
    class fN {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        Xn.if8k(NN, 0)
      }
      FB(NN) {
        const nN = Xn.RxLh(this.__wbg_ptr, NN);
        if (nN[2]) throw dn(nN[1]);
        return nN[0] >>> 0
      }
      compute(NN, nN, eN, tN) {
        var ON = un(tN) ? 0 : rn(tN, Xn.iBIx, Xn.Vjcy),
          VN = Yn;
        const uN = Xn.KCvm(this.__wbg_ptr, NN, un(nN) ? Number.MAX_SAFE_INTEGER : nN | 0, eN, ON, VN);
        if (uN[2]) throw dn(uN[1]);
        return uN[0] >>> 0
      }
      rB(NN) {
        const nN = rn(NN, Xn.iBIx, Xn.Vjcy),
          eN = Yn;
        Xn.XZnR(this.__wbg_ptr, nN, eN)
      }
      dB() {
        return Xn.UJ2Y(this.__wbg_ptr)
      }
      LB(NN) {
        return Xn.c12k(this.__wbg_ptr, NN) >>> 0
      }
      BB() {
        return Xn.ser5(this.__wbg_ptr) >>> 0
      }
      jB() {
        return Xn.D0gw(this.__wbg_ptr) >>> 0
      }
      TB(NN, nN) {
        const eN = Xn.L9ec(this.__wbg_ptr, NN, nN);
        if (eN[1]) throw dn(eN[0])
      }
      hB() {
        return Xn.Wf0x(this.__wbg_ptr) >>> 0
      }
      RB() {
        return Xn.H747(this.__wbg_ptr) >>> 0
      }
      XB() {
        return Xn.VTqr(this.__wbg_ptr) >>> 0
      }
      fB(NN, nN, eN) {
        const tN = Hn(NN, Xn.iBIx),
          ON = Yn,
          VN = Hn(nN, Xn.iBIx),
          uN = Yn,
          KN = Xn.MxVK(this.__wbg_ptr, tN, ON, VN, uN, eN);
        if (KN[1]) throw dn(KN[0])
      }
      gB() {
        return Xn.zwYg(this.__wbg_ptr) >>> 0
      }
      mesh(NN, nN, eN, tN, ON) {
        const VN = Xn.sBSx(this.__wbg_ptr, NN, nN, eN, tN, ON);
        if (VN[2]) throw dn(VN[1]);
        return VN[0] >>> 0
      }
      constructor(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN, RN, XN, YN) {
        const gN = Kn(NN, Xn.iBIx),
          JN = Yn,
          iN = fn(nN, Xn.iBIx),
          wN = Yn,
          ZN = Hn(eN, Xn.iBIx),
          bN = Yn,
          GN = Fn(tN, Xn.iBIx),
          sN = Yn,
          cN = Fn(ON, Xn.iBIx),
          oN = Yn,
          yN = Hn(VN, Xn.iBIx),
          CN = Yn,
          MN = Hn(uN, Xn.iBIx),
          DN = Yn,
          pN = fn(KN, Xn.iBIx),
          vN = Yn,
          IN = fn(HN, Xn.iBIx),
          SN = Yn,
          UN = Fn(FN, Xn.iBIx),
          QN = Yn;
        var lN = un(fN) ? 0 : Kn(fN, Xn.iBIx),
          xN = Yn;
        const aN = Hn(rN, Xn.iBIx),
          PN = Yn,
          EN = Fn(dN, Xn.iBIx),
          mN = Yn;
        var WN = un(LN) ? 0 : Fn(LN, Xn.iBIx),
          zN = Yn,
          qN = un(BN) ? 0 : Fn(BN, Xn.iBIx),
          AN = Yn;
        const Nn = fn(jN, Xn.iBIx),
          nn = Yn,
          en = Xn.pNhr(gN, JN, iN, wN, ZN, bN, GN, sN, cN, oN, yN, CN, MN, DN, pN, vN, IN, SN, UN, QN, lN, xN, aN, PN, EN, mN, WN, zN, qN, AN, Nn, nn, TN, hN, RN, XN, YN);
        if (en[2]) throw dn(en[1]);
        return this.__wbg_ptr = en[0], kN.register(this, this.__wbg_ptr, this), this
      }
      YB(NN, nN) {
        const eN = Hn(NN, Xn.iBIx),
          tN = Yn,
          ON = Xn.v7no(this.__wbg_ptr, eN, tN, nN);
        if (ON[3]) throw dn(ON[2]);
        var VN = PN(ON[0], ON[1]).slice();
        return Xn.ojlu(ON[0], 1 * ON[1], 1), VN
      }
      JB(NN) {
        Xn.Kld9(this.__wbg_ptr, un(NN) ? 16777215 : NN)
      }
      iB(NN) {
        return Xn.gWqD(this.__wbg_ptr, NN) >>> 0
      }
      ZB() {
        return Xn.nPlj(this.__wbg_ptr) >>> 0
      }
      wB() {
        const NN = Xn.BOXJ(this.__wbg_ptr);
        if (NN[2]) throw dn(NN[1]);
        return 0 !== NN[0]
      }
      bB() {
        return Xn.yhE1(this.__wbg_ptr) >>> 0
      }
      GB() {
        return Xn.ATmf(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (fN.prototype[Symbol.dispose] = fN.prototype.free);
    class rN {
      __destroy_into_raw() {
        const NN = this.__wbg_ptr;
        return this.__wbg_ptr = 0, UN.unregister(this), NN
      }
      free() {
        const NN = this.__destroy_into_raw();
        Xn.VxZD(NN, 0)
      }
      compute(NN, nN, eN, tN) {
        var ON = un(tN) ? 0 : rn(tN, Xn.iBIx, Xn.Vjcy),
          VN = Yn;
        const uN = Xn.OpZT(this.__wbg_ptr, NN, un(nN) ? Number.MAX_SAFE_INTEGER : nN | 0, eN, ON, VN);
        if (uN[2]) throw dn(uN[1]);
        return uN[0] >>> 0
      }
      rB(NN) {
        const nN = rn(NN, Xn.iBIx, Xn.Vjcy),
          eN = Yn;
        Xn.o3rV(this.__wbg_ptr, nN, eN)
      }
      RB() {
        return Xn.eF2z(this.__wbg_ptr) >>> 0
      }
      XB() {
        return Xn.yG11(this.__wbg_ptr) >>> 0
      }
      sB(NN) {
        const nN = Xn.N0Jv(this.__wbg_ptr, NN);
        if (nN[2]) throw dn(nN[1]);
        return nN[0] >>> 0
      }
      constructor(NN, nN, eN, tN, ON, VN) {
        const uN = Kn(NN, Xn.iBIx),
          KN = Yn,
          HN = fn(nN, Xn.iBIx),
          FN = Yn,
          fN = Hn(eN, Xn.iBIx),
          rN = Yn,
          dN = Fn(tN, Xn.iBIx),
          LN = Yn,
          BN = Xn.rRrC(uN, KN, HN, FN, fN, rN, dN, LN, ON, VN);
        if (BN[2]) throw dn(BN[1]);
        return this.__wbg_ptr = BN[0], UN.register(this, this.__wbg_ptr, this), this
      }
      ZB() {
        return Xn.L8uO(this.__wbg_ptr) >>> 0
      }
      wB() {
        const NN = Xn.BnmK(this.__wbg_ptr);
        if (NN[2]) throw dn(NN[1]);
        return 0 !== NN[0]
      }
      bB() {
        return Xn.w9FD(this.__wbg_ptr) >>> 0
      }
    }

    function dN() {
      const NN = Xn.wagn();
      var nN = aN(NN[0], NN[1]).slice();
      return Xn.ojlu(NN[0], 4 * NN[1], 4), nN
    }

    function LN(NN, nN) {
      let eN, tN;
      try {
        const ON = Kn(NN, Xn.iBIx),
          VN = Yn,
          uN = rn(nN, Xn.iBIx, Xn.Vjcy),
          KN = Yn,
          HN = Xn.dn8O(ON, VN, uN, KN);
        return eN = HN[0], tN = HN[1], zN(HN[0], HN[1])
      } finally {
        Xn.ojlu(eN, tN, 1)
      }
    }

    function BN() {
      const NN = Xn.ceIO();
      var nN = aN(NN[0], NN[1]).slice();
      return Xn.ojlu(NN[0], 4 * NN[1], 4), nN
    }

    function jN(NN) {
      return 0 !== Xn.eiI8(NN)
    }

    function TN(NN, nN) {
      const eN = rn(NN, Xn.iBIx, Xn.Vjcy),
        tN = Yn,
        ON = Xn.o8jR(eN, tN, nN);
      if (ON[1]) throw dn(ON[0])
    }

    function hN() {
      Xn.TkrT()
    }

    function RN() {
      return Xn.Ppom() >>> 0
    }

    function XN(NN) {
      return 0 !== Xn.tHnZ(NN)
    }

    function YN(NN) {
      return 0 !== Xn.t6wY(NN)
    }

    function gN(NN) {
      Xn.jB0M(NN)
    }

    function JN() {
      return Xn.G0yQ() >>> 0
    }

    function iN() {
      return Xn.vN8b() >>> 0
    }

    function wN() {
      return 0 !== Xn.msXm()
    }

    function ZN() {
      const NN = Xn.HmoI();
      var nN = aN(NN[0], NN[1]).slice();
      return Xn.ojlu(NN[0], 4 * NN[1], 4), nN
    }

    function bN() {
      const NN = Xn.j5Mt();
      var nN = aN(NN[0], NN[1]).slice();
      return Xn.ojlu(NN[0], 4 * NN[1], 4), nN
    }

    function GN() {
      const NN = Xn.SJpA();
      var nN = aN(NN[0], NN[1]).slice();
      return Xn.ojlu(NN[0], 4 * NN[1], 4), nN
    }

    function sN() {
      return Xn.jQHp() >>> 0
    }

    function cN() {
      Xn.feDI()
    }

    function oN() {
      let NN, nN;
      try {
        const eN = Xn.yyvh();
        return NN = eN[0], nN = eN[1], zN(eN[0], eN[1])
      } finally {
        Xn.ojlu(NN, nN, 1)
      }
    }

    function yN(NN) {
      Xn.cFNX(QN(NN))
    }

    function CN() {
      return {
        __proto__: null,
        uCO3: {
          __proto__: null,
          cgAy: function(NN, nN) {
            return QN(Error(zN(NN, nN)))
          },
          qzci: function(NN, nN) {
            throw new Error(zN(NN, nN))
          },
          x9vh: function(NN) {
            tn(NN).call()
          },
          IzXJ: function(NN, nN) {
            console.error(zN(NN, nN))
          },
          MFSN: function() {
            return performance.now()
          },
          Yo2H: function(NN) {
            dn(NN)
          }
        }
      }
    }
    Symbol.dispose && (rN.prototype[Symbol.dispose] = rN.prototype.free);
    const MN = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((NN => Xn.tcbN(NN, 1))),
      DN = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((NN => Xn.sHEW(NN, 1))),
      pN = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((NN => Xn.NJTI(NN, 1))),
      vN = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((NN => Xn.Hsrl(NN, 1))),
      IN = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((NN => Xn.Aa0a(NN, 1))),
      SN = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((NN => Xn.tRrL(NN, 1))),
      kN = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((NN => Xn.if8k(NN, 1))),
      UN = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((NN => Xn.VxZD(NN, 1)));

    function QN(NN) {
      Vn === On.length && On.push(On.length + 1);
      const nN = Vn;
      return Vn = On[nN], On[nN] = NN, nN
    }

    function lN(NN, nN) {
      if (!(NN instanceof nN)) throw new Error(`expected instance of ${nN.name}`)
    }

    function xN(NN, nN) {
      return NN >>>= 0, mN().subarray(NN / 8, NN / 8 + nN)
    }

    function aN(NN, nN) {
      return NN >>>= 0, Nn().subarray(NN / 4, NN / 4 + nN)
    }

    function PN(NN, nN) {
      return NN >>>= 0, en().subarray(NN / 1, NN / 1 + nN)
    }
    let EN = null;

    function mN() {
      return null !== EN && 0 !== EN.byteLength || (EN = new Float64Array(Xn.memory.buffer)), EN
    }
    let WN = null;

    function zN(NN, nN) {
      return function(NN, nN) {
        jn += nN, jn >= Bn && (Ln = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ln.decode(), jn = nN);
        return Ln.decode(en().subarray(NN, NN + nN))
      }(NN >>> 0, nN)
    }
    let qN = null;
    let AN = null;

    function Nn() {
      return null !== AN && 0 !== AN.byteLength || (AN = new Uint32Array(Xn.memory.buffer)), AN
    }
    let nn = null;

    function en() {
      return null !== nn && 0 !== nn.byteLength || (nn = new Uint8Array(Xn.memory.buffer)), nn
    }

    function tn(NN) {
      return On[NN]
    }
    let On = new Array(1024).fill(void 0);
    On.push(void 0, null, !0, !1);
    let Vn = On.length;

    function un(NN) {
      return void 0 === NN || null === NN
    }

    function Kn(NN, nN) {
      const eN = nN(2 * NN.length, 2) >>> 0;
      return (null !== qN && 0 !== qN.byteLength || (qN = new Uint16Array(Xn.memory.buffer)), qN).set(NN, eN / 2), Yn = NN.length, eN
    }

    function Hn(NN, nN) {
      const eN = nN(4 * NN.length, 4) >>> 0;
      return Nn().set(NN, eN / 4), Yn = NN.length, eN
    }

    function Fn(NN, nN) {
      const eN = nN(1 * NN.length, 1) >>> 0;
      return en().set(NN, eN / 1), Yn = NN.length, eN
    }

    function fn(NN, nN) {
      const eN = nN(8 * NN.length, 8) >>> 0;
      return mN().set(NN, eN / 8), Yn = NN.length, eN
    }

    function rn(NN, nN, eN) {
      if (void 0 === eN) {
        const eN = Tn.encode(NN),
          tN = nN(eN.length, 1) >>> 0;
        return en().subarray(tN, tN + eN.length).set(eN), Yn = eN.length, tN
      }
      let tN = NN.length,
        ON = nN(tN, 1) >>> 0;
      const VN = en();
      let uN = 0;
      for (; uN < tN; uN++) {
        const nN = NN.charCodeAt(uN);
        if (nN > 127) break;
        VN[ON + uN] = nN
      }
      if (uN !== tN) {
        0 !== uN && (NN = NN.slice(uN)), ON = eN(ON, tN, tN = uN + 3 * NN.length, 1) >>> 0;
        const nN = en().subarray(ON + uN, ON + tN);
        uN += Tn.encodeInto(NN, nN).written, ON = eN(ON, tN, uN, 1) >>> 0
      }
      return Yn = uN, ON
    }

    function dn(NN) {
      const nN = tn(NN);
      return function(NN) {
        NN < 1028 || (On[NN] = Vn, Vn = NN)
      }(NN), nN
    }
    let Ln = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ln.decode();
    const Bn = 2146435072;
    let jn = 0;
    const Tn = new TextEncoder;
    "encodeInto" in Tn || (Tn.encodeInto = function(NN, nN) {
      const eN = Tn.encode(NN);
      return nN.set(eN), {
        read: NN.length,
        written: eN.length
      }
    });
    let hn, Rn, Xn, Yn = 0;

    function gn(NN, nN) {
      return Rn = NN, Xn = NN.exports, hn = nN, EN = null, WN = null, qN = null, AN = null, nn = null, Xn.iRoc(), Xn
    }

    function Jn(NN) {
      if (void 0 !== Xn) return Xn;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module: NN
      } = NN) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const nN = CN();
      NN instanceof WebAssembly.Module || (NN = new WebAssembly.Module(NN));
      return gn(new WebAssembly.Instance(NN, nN), NN)
    }
    async function wn(NN) {
      if (void 0 !== Xn) return Xn;
      void 0 !== NN && (Object.getPrototypeOf(NN) === Object.prototype ? ({
        module_or_path: NN
      } = NN) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const nN = CN();
      ("string" === typeof NN || "function" === typeof Request && NN instanceof Request || "function" === typeof URL && NN instanceof URL) && (NN = fetch(NN));
      const {
        instance: eN,
        module: tN
      } = await async function(NN, nN) {
        if ("function" === typeof Response && NN instanceof Response) {
          if (!NN.ok) throw new Error(`failed to fetch Wasm: ${NN.status} ${NN.statusText} fetching '${NN.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(NN, nN)
          } catch (eN) {
            if (! function(NN) {
                switch (NN) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(NN.type) || "application/wasm" === NN.headers.get("Content-Type")) throw eN;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eN)
          }
          const tN = await NN.arrayBuffer();
          return await WebAssembly.instantiate(tN, nN)
        } {
          const eN = await WebAssembly.instantiate(NN, nN);
          return eN instanceof WebAssembly.Instance ? {
            instance: eN,
            module: NN
          } : eN
        }
      }(await NN, nN);
      return gn(eN, tN)
    }
  },
  39674: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      e: () => KN,
      f: () => HN
    });
    var tN = eN(39680),
      ON = eN(3143),
      VN = eN(39685);
    const uN = {
      name: ON.c,
      url: () => new eN.U(eN(39706)),
      init: tN.default,
      bindings: tN
    };

    function KN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN,
        nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN,
        eN = arguments.length > 2 ? arguments[2] : void 0;
      return (0, VN.j)(NN, nN, eN)
    }

    function HN(NN) {
      return (0, ON.E)((() => NN), tN, uN)
    }
  },
  39668: (NN, nN, eN) => {
    function tN(NN, nN) {
      return new Error(`${NN}: ${nN instanceof Error?`${nN.name}: ${nN.message}`:String(nN)}`, {
        cause: nN
      })
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  39655: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      g: () => FN
    });
    var tN = eN(3145),
      ON = eN(39662),
      VN = eN(9102),
      uN = eN(39668);

    function KN() {
      return new URL(new eN.U(eN(39672)).href, globalThis.location?.href).href
    }
    let HN = null;

    function FN() {
      return HN ??= (async () => (0, ON.d)((() => (0, tN.J)(new URL(KN()), (0, VN.c)("bloxd_wasm_textures", "optional")))))().catch((NN => {
        throw (0, uN.c)((0, tN.O)(NN), NN)
      })), HN
    }
  },
  39641: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN,
      f: () => VN,
      j: () => HN,
      m: () => uN,
      p: () => ON
    });
    const tN = /^alloc_failed (\d+) bytes$/;

    function ON(NN, nN) {
      return VN(NN, nN) ? `trap=alloc_failed ${nN} bytes` : `trap=${NN}`
    }

    function VN(NN, nN) {
      return "unreachable" === NN && nN > 0
    }

    function uN(NN, nN, eN) {
      const tN = function(NN) {
        return NN instanceof WebAssembly.RuntimeError ? /unreachable/i.test(NN.message) ? "unreachable" : /out of bounds/i.test(NN.message) ? "out_of_bounds" : "runtime_error" : (NN instanceof RangeError || NN instanceof Error && "InternalError" === NN.name) && /call stack|recursion/i.test(NN.message) ? "stack_overflow" : "js_error"
      }(NN);
      if ("unreachable" !== tN) return {
        kind: tN,
        panic: null,
        refusedBytes: 0
      };
      const ON = nN(),
        VN = eN();
      return {
        kind: tN,
        panic: VN > 0 ? null : ON,
        refusedBytes: VN
      }
    }
    const KN = 300;

    function HN(NN) {
      return NN.replace(/\s*\n\s*/g, " / ").slice(0, KN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);