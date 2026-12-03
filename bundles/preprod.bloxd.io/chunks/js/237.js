export const id = 237;
export const ids = [236, 237];
export const modules = {
  36396: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CAPPED_COUNTS_VISIT_CAP: () => TI,
      reportCappedWasmFailure: () => MI,
      reportUncappedWasmFailure: () => gI,
      reportWasmCrash: () => QI,
      reportWasmFailure: () => eI
    });
    var WI = sI(2254);

    function QI(II) {
      (0, WI.reportClientError)("wasm_load", II.message, II.code)
    }
    const TI = WI.MAX_ERRORS_PER_VISIT - 4;

    function eI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, WI.MAX_ERRORS_PER_VISIT, {
        context: QI
      })
    }

    function gI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, 1 / 0, {
        context: QI
      })
    }

    function MI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, TI, {
        context: QI
      })
    }
  },
  38872: (II, RI, sI) => {
    sI.d(RI, {
      e: () => HI,
      h: () => KI,
      l: () => rI,
      m: () => pI
    });
    var WI = sI(38893),
      QI = sI(2868),
      TI = sI(38917),
      eI = sI(2872),
      gI = sI(36396),
      MI = sI(2276),
      OI = sI(4667),
      lI = sI(5170),
      AI = sI(5167),
      cI = sI(38879),
      zI = sI(2254),
      JI = sI(38883),
      qI = sI(38888),
      XI = sI(2862);
    let wI = !1;
    const EI = 40;
    var kI = sI(389),
      bI = sI(5513);
    const xI = "bloxdWasmFailureReported";

    function SI() {
      return "undefined" === typeof WebAssembly
    }

    function HI() {
      return (0, WI.c)()
    }

    function pI() {
      if (SI()) return "this browser has no WebAssembly";
      const II = (0, QI.m)();
      return "compile" === II || "instantiate" === II ? `the core wasm didn't load here (${(0,QI.g)()})` : null
    }
    async function vI(II) {
      return await (0, kI.o)(), await (0, TI.g)(TI.e, void 0, II)
    }

    function KI() {
      SI() || (0, bI.g)((() => {
        vI()
      }))
    }

    function rI() {
      if (SI()) return async () => ((0, OI.k)("unsupported", 0), dI("unsupported", "This browser has no WebAssembly"), !1);
      const II = {
        reloadFailedDownload: !0
      };
      return vI(II), async () => {
        var RI;
        const sI = performance.now();
        await vI(II);
        const WI = (performance.now() - sI) / 1e3;
        if ((0, QI.H)()) return (0, OI.k)("ready", WI), wI || (wI = !0, (0, QI.M)((() => {
          if ("call" !== (0, QI.m)()) return;
          const II = (0, QI.j)(),
            RI = (0, cI.k)(II, QI.w, QI.W),
            sI = (0, QI.p)().buffer.byteLength,
            WI = (0, cI.e)(RI.kind, RI.refusedBytes),
            TI = WI ? "alloc_failed" : RI.kind,
            eI = (0, JI.f)(sI),
            gI = WI ? `_r${Math.floor(Math.log2(RI.refusedBytes))}` : "",
            MI = (0, XI.b)();
          null === MI && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const OI = new Error((0, qI.b)(II, sI, RI));
          if (II instanceof Error && void 0 !== II.stack) {
            const RI = II.stack.split("\n"),
              sI = RI.length > EI ? [...RI.slice(0, EI / 2), ...RI.slice(-EI / 2)] : RI;
            OI.stack = sI.join("\n")
          }(0, zI.reportClientError)("wasm_load", OI, `wasm_call_${TI}_${null!==MI&&void 0!==MI?MI:"unnamed"}_m${eI}${gI}`)
        }))), (0, eI.W)(TI.e.url()) && (0, MI.b)((() => {
          (0, gI.reportCappedWasmFailure)("wasm_load", lI.e.message, lI.e.code)
        })), !0;
        const kI = AI.d[null !== (RI = (0, QI.m)()) && void 0 !== RI ? RI : "call"];
        return (0, OI.k)(kI, WI), dI(kI, (0, QI.g)()), !1
      }
    }

    function dI(II, RI) {
      (0, AI.h)(xI, `Bloxd wasm ${II}, so the game can't start: ${RI}`, RI, II)
    }
  },
  38888: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      d: () => OI,
      g: () => eI,
      k: () => AI
    });
    var WI = sI(38879),
      QI = sI(16);
    const TI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function eI(II) {
      if (II instanceof WebAssembly.RuntimeError) return !0;
      const RI = II instanceof Error ? II.stack : void 0;
      return "string" === typeof RI && TI.test(RI)
    }

    function gI(II, RI, sI) {
      var QI;
      const eI = II instanceof Error ? II.name : "thrown",
        gI = (II instanceof Error && null !== (QI = II.stack) && void 0 !== QI ? QI : "").split("\n").filter((II => TI.test(II))).slice(0, 8).map((II => II.trim())),
        MI = null === RI ? "wasm memory unknown" : `wasm memory ${Math.round(RI/2**20)} MB`,
        OI = null === sI.panic ? "" : `, panic: ${(0,WI.h)(sI.panic)}`,
        lI = `${eI}: ${II instanceof Error?II.message:String(II)}`;
      return `${(0,WI.o)(sI.kind,sI.refusedBytes)} ${lI} (${MI})${OI}${gI.length>0?` | ${gI.join(" < ")}`:""}`
    }
    const MI = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function OI(II) {
      var RI;
      let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(II instanceof Error) || !MI.test(II.message)) return {};
      if (!("detached" in sI)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, QI.Y)(null === (RI = (0, QI.Q)(sI, "detached")) || void 0 === RI ? void 0 : RI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const lI = 500;

    function AI(II) {
      let RI = "[object Object]";
      try {
        RI = String(II)
      } catch {}
      if ("[object Object]" !== RI) return RI;
      try {
        var sI, WI;
        return null !== (sI = null === (WI = JSON.stringify(II)) || void 0 === WI ? void 0 : WI.slice(0, lI)) && void 0 !== sI ? sI : RI
      } catch {
        return RI
      }
    }
  },
  38940: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_bg.70a5d0613e9bc7c266bb.wasm"
  },
  38911: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_textures_bg.861aae2a2bd43b9cbb42.wasm"
  },
  38920: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      TR: () => WI,
      EnvelopeKind: () => QI,
      SR: () => TI,
      PhysicsEngine: () => eI,
      ns: () => gI,
      fs: () => MI,
      XQ: () => OI,
      HQ: () => lI,
      PQ: () => AI,
      LT: () => cI,
      BT: () => zI,
      le: () => JI,
      ve: () => qI,
      eg: () => XI,
      default: () => HR,
      initSync: () => SR,
      wg: () => wI,
      TO: () => EI,
      NO: () => kI,
      ll: () => bI,
      iA: () => xI,
      mA: () => SI,
      VA: () => HI,
      DA: () => pI,
      BA: () => vI,
      tA: () => KI,
      fA: () => rI,
      YA: () => dI,
      UA: () => jI,
      uA: () => nI,
      NA: () => ZI
    });
    class WI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, CI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        kR.oWJW(II, 0)
      }
      aA() {
        const II = kR.EPyp(this.__wbg_ptr);
        if (II[2]) throw cR(II[1]);
        return II[0] >>> 0
      }
      capacity() {
        return kR.LXUR(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const II = kR.ATbQ();
        return this.__wbg_ptr = II, CI.register(this, this.__wbg_ptr, this), this
      }
      oA() {
        return kR.tbtA(this.__wbg_ptr) >>> 0
      }
      PA(II) {
        const RI = kR.pgPM(this.__wbg_ptr, II);
        if (RI[2]) throw cR(RI[1]);
        return RI[0] >>> 0
      }
      yA(II) {
        const RI = kR.YWzp(this.__wbg_ptr, II);
        if (RI[2]) throw cR(RI[1]);
        return RI[0] >>> 0
      }
    }
    Symbol.dispose && (WI.prototype[Symbol.dispose] = WI.prototype.free);
    const QI = Object.freeze({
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
    class TI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, FI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        kR.Jiy0(II, 0)
      }
      Rc(II, RI) {
        const sI = kR.mu7b(this.__wbg_ptr, II, RI);
        if (sI[2]) throw cR(sI[1]);
        return sI[0] >>> 0
      }
      sc(II) {
        const RI = kR.Zxoy(this.__wbg_ptr, II);
        if (RI[2]) throw cR(RI[1]);
        return RI[0] >>> 0
      }
      Wc() {
        kR.US40(this.__wbg_ptr)
      }
      static Qc() {
        return kR.T3Gv() >>> 0
      }
      Tc() {
        return kR.LIgh(this.__wbg_ptr) >>> 0
      }
      ec() {
        const II = kR.ozlX(this.__wbg_ptr);
        return 0 === II[0] ? void 0 : II[1]
      }
      gc() {
        return kR.Scvi(this.__wbg_ptr) >>> 0
      }
      Mc() {
        return kR.R8Bp(this.__wbg_ptr) >>> 0
      }
      static Ic() {
        return kR.ih2x() >>> 0
      }
      constructor() {
        const II = kR.o43e();
        return this.__wbg_ptr = II, FI.register(this, this.__wbg_ptr, this), this
      }
      Oc() {
        return kR.acaz(this.__wbg_ptr) >>> 0
      }
      lc() {
        return kR.ciSR(this.__wbg_ptr) >>> 0
      }
      Ac() {
        return kR.xFCR(this.__wbg_ptr) >>> 0
      }
      hA(II) {
        return kR.mqfu(this.__wbg_ptr, II) >>> 0
      }
      reserve(II, RI) {
        const sI = kR.J3ft(this.__wbg_ptr, II, RI);
        if (sI[1]) throw cR(sI[0])
      }
      Jc(II, RI) {
        const sI = MR(II, kR.YGyZ),
          WI = bR;
        kR.FCHl(this.__wbg_ptr, sI, WI, RI)
      }
      text() {
        let II, RI;
        try {
          const sI = kR.ndON(this.__wbg_ptr);
          return II = sI[0], RI = sI[1], PI(sI[0], sI[1])
        } finally {
          kR.nrYm(II, RI, 1)
        }
      }
    }
    Symbol.dispose && (TI.prototype[Symbol.dispose] = TI.prototype.free);
    class eI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, iI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        kR.B0u7(II, 0)
      }
      Xc(II, RI) {
        YI(RI, WI);
        const sI = kR.EqnW(this.__wbg_ptr, II, RI.__wbg_ptr);
        if (sI[2]) throw cR(sI[1]);
        return sI[0] >>> 0
      }
      wc() {
        const II = kR.AH9D(this.__wbg_ptr);
        if (II[1]) throw cR(II[0])
      }
      xc(II, RI, sI, WI, QI, TI, eI, MI, OI, lI, AI) {
        YI(II, gI);
        const cI = kR.Rxcp(this.__wbg_ptr, II.__wbg_ptr, RI, sI, WI, QI, TI, eI, MI, OI, lI, AI);
        if (cI[2]) throw cR(cI[1]);
        return cI[0]
      }
      Sc() {
        const II = kR.a64P(this.__wbg_ptr);
        var RI = UI(II[0], II[1]).slice();
        return kR.nrYm(II[0], 8 * II[1], 8), RI
      }
      Hc() {
        return kR.Wuxq(this.__wbg_ptr) >>> 0
      }
      vc() {
        return kR.ngdF(this.__wbg_ptr) >>> 0
      }
      Kc() {
        return kR.onpV(this.__wbg_ptr) >>> 0
      }
      constructor(II, RI, sI, WI, QI, TI, eI, gI) {
        const MI = kR.pZv1(II, RI, sI, WI, QI, TI, eI, gI);
        if (MI[2]) throw cR(MI[1]);
        return this.__wbg_ptr = MI[0], iI.register(this, this.__wbg_ptr, this), this
      }
      nc(II) {
        YI(II, WI);
        const RI = kR.rWBj(this.__wbg_ptr, II.__wbg_ptr);
        if (RI[2]) throw cR(RI[1]);
        return RI[0] >>> 0
      }
      Zc(II) {
        const RI = kR.iBDM(this.__wbg_ptr, II);
        if (RI[1]) throw cR(RI[0])
      }
      Lc() {
        return kR.sEEo(this.__wbg_ptr) >>> 0
      }
      resume(II, RI) {
        YI(II, gI), YI(RI, WI);
        const sI = kR.Lmlo(this.__wbg_ptr, II.__wbg_ptr, RI.__wbg_ptr);
        if (sI[2]) throw cR(sI[1]);
        return sI[0] >>> 0
      }
      Dc(II) {
        const RI = kR.PKgg(this.__wbg_ptr, II);
        if (RI[1]) throw cR(RI[0])
      }
      fc(II, RI) {
        YI(RI, WI);
        const sI = kR.ap6b(this.__wbg_ptr, II, RI.__wbg_ptr);
        if (sI[1]) throw cR(sI[0])
      }
      Gc(II) {
        const RI = lR(II, kR.YGyZ),
          sI = bR,
          WI = kR.zIlx(this.__wbg_ptr, RI, sI);
        if (WI[1]) throw cR(WI[0])
      }
      kc(II, RI, sI, WI, QI, TI) {
        const eI = kR.tjwt(this.__wbg_ptr, II, RI, sI, WI, QI, TI);
        if (eI[1]) throw cR(eI[0])
      }
      bc(II, RI, sI, WI) {
        const QI = MR(II, kR.YGyZ),
          TI = bR,
          eI = lR(RI, kR.YGyZ),
          gI = bR,
          MI = lR(sI, kR.YGyZ),
          OI = bR,
          lI = lR(WI, kR.YGyZ),
          AI = bR,
          cI = kR.k85B(this.__wbg_ptr, QI, TI, eI, gI, MI, OI, lI, AI);
        if (cI[1]) throw cR(cI[0])
      }
      Nc(II, RI) {
        YI(RI, WI);
        const sI = kR.z049(this.__wbg_ptr, II, RI.__wbg_ptr);
        if (sI[1]) throw cR(sI[0])
      }
      jc(II, RI, sI) {
        const WI = kR.lYIF(this.__wbg_ptr, II, RI, sI);
        if (WI[1]) throw cR(WI[0])
      }
      oc(II, RI, sI, WI, QI, TI, eI, MI, OI, lI) {
        YI(II, gI);
        return kR.OEYU(this.__wbg_ptr, II.__wbg_ptr, RI, sI, WI, QI, TI, eI, MI, OI, lI)
      }
    }
    Symbol.dispose && (eI.prototype[Symbol.dispose] = eI.prototype.free);
    class gI {
      static __wrap(II) {
        const RI = Object.create(gI.prototype);
        return RI.__wbg_ptr = II, mI.register(RI, RI.__wbg_ptr, RI), RI
      }
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, mI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        kR.cKST(II, 0)
      }
      yc(II) {
        const RI = kR.DoII(this.__wbg_ptr, II);
        if (RI[2]) throw cR(RI[1]);
        return RI[0] >>> 0
      }
      hc(II, RI, sI) {
        return kR.iVyZ(this.__wbg_ptr, II, RI, sI)
      }
      Iz(II, RI, sI) {
        return kR.RC2K(this.__wbg_ptr, II, RI, sI) >>> 0
      }
      Rz(II, RI, sI, WI) {
        return 0 !== kR.pbVH(this.__wbg_ptr, II, RI, sI, WI)
      }
      sz() {
        kR.BnIs(this.__wbg_ptr)
      }
      Wz(II) {
        const RI = kR.EpZQ(this.__wbg_ptr, II);
        if (RI[3]) throw cR(RI[2]);
        var sI = uI(RI[0], RI[1]).slice();
        return kR.nrYm(RI[0], 1 * RI[1], 1), sI
      }
      evict(II, RI) {
        return kR.wL37(this.__wbg_ptr, II, RI) >>> 0
      }
      Qz() {
        kR.Eng7(this.__wbg_ptr)
      }
      Tz(II, RI, sI) {
        kR.JzhV(this.__wbg_ptr, II, RI, sI)
      }
      ez(II) {
        const RI = kR.NGac(this.__wbg_ptr, II);
        if (RI[1]) throw cR(RI[0])
      }
      gz() {
        return kR.Wq5y(this.__wbg_ptr) >>> 0
      }
      Mz() {
        return kR.C7A3(this.__wbg_ptr) >>> 0
      }
      Oz(II, RI, sI) {
        kR.XVwU(this.__wbg_ptr, II, RI, sI)
      }
      lz(II, RI, sI) {
        kR.cLDe(this.__wbg_ptr, II, RI, sI)
      }
      Az() {
        return kR.ye6L(this.__wbg_ptr) >>> 0
      }
      zz() {
        return kR.GuCV(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const II = kR.uJPg();
        return this.__wbg_ptr = II, mI.register(this, this.__wbg_ptr, this), this
      }
      static Jz() {
        const II = kR.nWty();
        return gI.__wrap(II)
      }
      qz() {
        return kR.SzRF(this.__wbg_ptr) >>> 0
      }
      Xz() {
        return kR.w8mg(this.__wbg_ptr) >>> 0
      }
      wz(II, RI, sI, WI) {
        const QI = kR.ETGj(this.__wbg_ptr, II, RI, sI, WI);
        if (QI[1]) throw cR(QI[0])
      }
      Ez() {
        return kR.R5rV(this.__wbg_ptr) >>> 0
      }
      kz() {
        return kR.c5hg(this.__wbg_ptr) >>> 0
      }
      bz(II, RI, sI, WI) {
        kR.ZE8N(this.__wbg_ptr, II, RI, sI, WI)
      }
      xz(II) {
        kR.qeEG(this.__wbg_ptr, II)
      }
      pz(II) {
        const RI = OR(II, kR.YGyZ),
          sI = bR;
        kR.cnC9(this.__wbg_ptr, RI, sI)
      }
      Kz(II, RI, sI, WI, QI) {
        const TI = OR(RI, kR.YGyZ),
          eI = bR,
          gI = MR(sI, kR.YGyZ),
          MI = bR,
          OI = lR(WI, kR.YGyZ),
          lI = bR,
          AI = kR.ruTG(this.__wbg_ptr, II, TI, eI, gI, MI, OI, lI, QI);
        if (AI[1]) throw cR(AI[0])
      }
      vz(II, RI, sI, WI) {
        const QI = OR(II, kR.YGyZ),
          TI = bR,
          eI = MR(RI, kR.YGyZ),
          gI = bR,
          MI = lR(sI, kR.YGyZ),
          OI = bR,
          lI = OR(WI, kR.YGyZ),
          AI = bR,
          cI = kR.vFG3(this.__wbg_ptr, QI, TI, eI, gI, MI, OI, lI, AI);
        if (cI[1]) throw cR(cI[0])
      }
      nz(II) {
        const RI = OR(II, kR.YGyZ),
          sI = bR,
          WI = kR.qw9m(this.__wbg_ptr, RI, sI);
        if (WI[1]) throw cR(WI[0])
      }
      Zz() {
        return kR.xQJp(this.__wbg_ptr) >>> 0
      }
      Lz(II) {
        const RI = kR.FuPg(this.__wbg_ptr, II);
        if (RI[2]) throw cR(RI[1]);
        return RI[0] >>> 0
      }
      steer() {
        return kR.qdgS(this.__wbg_ptr) >>> 0
      }
      Cz() {
        const II = kR.sV9c(this.__wbg_ptr);
        var RI = UI(II[0], II[1]).slice();
        return kR.nrYm(II[0], 8 * II[1], 8), RI
      }
      Fz() {
        return kR.LC5y(this.__wbg_ptr) >>> 0
      }
      Fc() {
        const II = kR.vuWC(this.__wbg_ptr);
        var RI, sI, WI = (RI = II[0], sI = II[1], RI >>>= 0, (null !== oI && 0 !== oI.byteLength || (oI = new Int32Array(kR.memory.buffer)), oI).subarray(RI / 4, RI / 4 + sI)).slice();
        return kR.nrYm(II[0], 4 * II[1], 4), WI
      }
    }
    Symbol.dispose && (gI.prototype[Symbol.dispose] = gI.prototype.free);
    class MI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, VI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        kR.oqsH(II, 0)
      }
      xA(II) {
        const RI = MR(II, kR.YGyZ),
          sI = bR,
          WI = kR.uUVS(this.__wbg_ptr, RI, sI);
        if (WI[1]) throw cR(WI[0])
      }
      iz() {
        return kR.KenX(this.__wbg_ptr) >>> 0
      }
      mz() {
        return kR.lW10(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const II = kR.wuh1();
        return this.__wbg_ptr = II, VI.register(this, this.__wbg_ptr, this), this
      }
      run(II, RI) {
        YI(II, gI);
        const sI = kR.ZnmV(this.__wbg_ptr, II.__wbg_ptr, RI);
        if (sI[2]) throw cR(sI[1]);
        return sI[0] >>> 0
      }
      Vz(II) {
        const RI = MR(II, kR.YGyZ),
          sI = bR;
        kR.n3oo(this.__wbg_ptr, RI, sI)
      }
      Dz(II) {
        const RI = MR(II, kR.YGyZ),
          sI = bR;
        kR.E75S(this.__wbg_ptr, RI, sI)
      }
    }
    Symbol.dispose && (MI.prototype[Symbol.dispose] = MI.prototype.free);
    class OI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, DI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        kR.rF77(II, 0)
      }
      tz(II, RI) {
        const sI = OR(II, kR.YGyZ),
          WI = bR;
        return kR.JaDk(this.__wbg_ptr, sI, WI, RI) >>> 0
      }
      fz(II, RI, sI) {
        YI(II, gI);
        const WI = OR(sI, kR.YGyZ),
          QI = bR,
          TI = kR.BObK(this.__wbg_ptr, II.__wbg_ptr, RI, WI, QI);
        if (TI[2]) throw cR(TI[1]);
        return TI[0] >>> 0
      }
      Bz(II) {
        return kR.VRBJ(this.__wbg_ptr, II) >>> 0
      }
      constructor() {
        const II = kR.A1OR();
        return this.__wbg_ptr = II, DI.register(this, this.__wbg_ptr, this), this
      }
      scan(II, RI) {
        YI(II, gI);
        const sI = kR.Z0Oa(this.__wbg_ptr, II.__wbg_ptr, RI);
        if (sI[2]) throw cR(sI[1]);
        return sI[0] >>> 0
      }
      Gz(II) {
        const RI = OR(II, kR.YGyZ),
          sI = bR;
        kR.e5Oh(this.__wbg_ptr, RI, sI)
      }
      Uz() {
        return kR.x5Md(this.__wbg_ptr) >>> 0
      }
      Yz() {
        return kR.y9MK(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (OI.prototype[Symbol.dispose] = OI.prototype.free);
    class lI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, BI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        kR.secJ(II, 0)
      }
      az(II) {
        const RI = kR.pP43(this.__wbg_ptr, II);
        if (RI[2]) throw cR(RI[1]);
        return RI[0] >>> 0
      }
      compute(II, RI, sI, WI) {
        var QI = eR(WI) ? 0 : AR(WI, kR.YGyZ, kR.w120),
          TI = bR;
        const eI = kR.LlUX(this.__wbg_ptr, II, eR(RI) ? Number.MAX_SAFE_INTEGER : RI | 0, sI, QI, TI);
        if (eI[2]) throw cR(eI[1]);
        return eI[0] >>> 0
      }
      yz(II) {
        const RI = AR(II, kR.YGyZ, kR.w120),
          sI = bR;
        kR.ykWF(this.__wbg_ptr, RI, sI)
      }
      hz() {
        return kR.Ck7q(this.__wbg_ptr)
      }
      IJ(II) {
        return kR.jKQB(this.__wbg_ptr, II) >>> 0
      }
      RJ() {
        return kR.YkZm(this.__wbg_ptr) >>> 0
      }
      sJ() {
        return kR.jdI5(this.__wbg_ptr) >>> 0
      }
      WJ(II, RI) {
        const sI = kR.d7QK(this.__wbg_ptr, II, RI);
        if (sI[1]) throw cR(sI[0])
      }
      QJ() {
        return kR.OCig(this.__wbg_ptr) >>> 0
      }
      TJ() {
        return kR.wDas(this.__wbg_ptr) >>> 0
      }
      eJ() {
        return kR.QXfg(this.__wbg_ptr) >>> 0
      }
      Pz(II, RI, sI) {
        const WI = MR(II, kR.YGyZ),
          QI = bR,
          TI = MR(RI, kR.YGyZ),
          eI = bR,
          gI = kR.jChz(this.__wbg_ptr, WI, QI, TI, eI, sI);
        if (gI[1]) throw cR(gI[0])
      }
      MJ() {
        return kR.oogO(this.__wbg_ptr) >>> 0
      }
      mesh(II, RI, sI, WI, QI) {
        const TI = kR.bEbv(this.__wbg_ptr, II, RI, sI, WI, QI);
        if (TI[2]) throw cR(TI[1]);
        return TI[0] >>> 0
      }
      constructor(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI) {
        const xI = gR(II, kR.YGyZ),
          SI = bR,
          HI = lR(RI, kR.YGyZ),
          pI = bR,
          vI = MR(sI, kR.YGyZ),
          KI = bR,
          rI = OR(WI, kR.YGyZ),
          dI = bR,
          jI = OR(QI, kR.YGyZ),
          nI = bR,
          ZI = MR(TI, kR.YGyZ),
          LI = bR,
          CI = MR(eI, kR.YGyZ),
          FI = bR,
          iI = lR(gI, kR.YGyZ),
          mI = bR,
          VI = lR(MI, kR.YGyZ),
          DI = bR,
          tI = OR(OI, kR.YGyZ),
          fI = bR;
        var YI = eR(lI) ? 0 : gR(lI, kR.YGyZ),
          UI = bR;
        const GI = MR(AI, kR.YGyZ),
          uI = bR,
          NI = OR(cI, kR.YGyZ),
          aI = bR;
        var oI = eR(zI) ? 0 : OR(zI, kR.YGyZ),
          PI = bR,
          yI = eR(JI) ? 0 : OR(JI, kR.YGyZ),
          hI = bR;
        const IR = lR(qI, kR.YGyZ),
          RR = bR,
          sR = kR.tGhH(xI, SI, HI, pI, vI, KI, rI, dI, jI, nI, ZI, LI, CI, FI, iI, mI, VI, DI, tI, fI, YI, UI, GI, uI, NI, aI, oI, PI, yI, hI, IR, RR, XI, wI, EI, kI, bI);
        if (sR[2]) throw cR(sR[1]);
        return this.__wbg_ptr = sR[0], BI.register(this, this.__wbg_ptr, this), this
      }
      gJ(II, RI) {
        const sI = MR(II, kR.YGyZ),
          WI = bR,
          QI = kR.InMp(this.__wbg_ptr, sI, WI, RI);
        if (QI[3]) throw cR(QI[2]);
        var TI = uI(QI[0], QI[1]).slice();
        return kR.nrYm(QI[0], 1 * QI[1], 1), TI
      }
      OJ(II) {
        kR.OSOI(this.__wbg_ptr, eR(II) ? 16777215 : II)
      }
      lJ(II) {
        return kR.Hdzr(this.__wbg_ptr, II) >>> 0
      }
      cJ() {
        return kR.es7M(this.__wbg_ptr) >>> 0
      }
      AJ() {
        const II = kR.AuQL(this.__wbg_ptr);
        if (II[2]) throw cR(II[1]);
        return 0 !== II[0]
      }
      zJ() {
        return kR.byXk(this.__wbg_ptr) >>> 0
      }
      JJ() {
        return kR.F3ey(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (lI.prototype[Symbol.dispose] = lI.prototype.free);
    class AI {
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, tI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        kR.wJCh(II, 0)
      }
      compute(II, RI, sI, WI) {
        var QI = eR(WI) ? 0 : AR(WI, kR.YGyZ, kR.w120),
          TI = bR;
        const eI = kR.BZ3y(this.__wbg_ptr, II, eR(RI) ? Number.MAX_SAFE_INTEGER : RI | 0, sI, QI, TI);
        if (eI[2]) throw cR(eI[1]);
        return eI[0] >>> 0
      }
      yz(II) {
        const RI = AR(II, kR.YGyZ, kR.w120),
          sI = bR;
        kR.ASJM(this.__wbg_ptr, RI, sI)
      }
      TJ() {
        return kR.wvf3(this.__wbg_ptr) >>> 0
      }
      eJ() {
        return kR.TuAi(this.__wbg_ptr) >>> 0
      }
      qJ(II) {
        const RI = kR.R24e(this.__wbg_ptr, II);
        if (RI[2]) throw cR(RI[1]);
        return RI[0] >>> 0
      }
      constructor(II, RI, sI, WI, QI, TI) {
        const eI = gR(II, kR.YGyZ),
          gI = bR,
          MI = lR(RI, kR.YGyZ),
          OI = bR,
          lI = MR(sI, kR.YGyZ),
          AI = bR,
          cI = OR(WI, kR.YGyZ),
          zI = bR,
          JI = kR.m240(eI, gI, MI, OI, lI, AI, cI, zI, QI, TI);
        if (JI[2]) throw cR(JI[1]);
        return this.__wbg_ptr = JI[0], tI.register(this, this.__wbg_ptr, this), this
      }
      cJ() {
        return kR.YXqU(this.__wbg_ptr) >>> 0
      }
      AJ() {
        const II = kR.kchZ(this.__wbg_ptr);
        if (II[2]) throw cR(II[1]);
        return 0 !== II[0]
      }
      zJ() {
        return kR.M28t(this.__wbg_ptr) >>> 0
      }
    }

    function cI() {
      const II = kR.FVcT();
      var RI = GI(II[0], II[1]).slice();
      return kR.nrYm(II[0], 4 * II[1], 4), RI
    }

    function zI(II, RI) {
      let sI, WI;
      try {
        const QI = gR(II, kR.YGyZ),
          TI = bR,
          eI = AR(RI, kR.YGyZ, kR.w120),
          gI = bR,
          MI = kR.IJHn(QI, TI, eI, gI);
        return sI = MI[0], WI = MI[1], PI(MI[0], MI[1])
      } finally {
        kR.nrYm(sI, WI, 1)
      }
    }

    function JI() {
      const II = kR.IHA1();
      var RI = GI(II[0], II[1]).slice();
      return kR.nrYm(II[0], 4 * II[1], 4), RI
    }

    function qI(II) {
      return 0 !== kR.WvWa(II)
    }

    function XI(II, RI) {
      const sI = AR(II, kR.YGyZ, kR.w120),
        WI = bR,
        QI = kR.Cmcl(sI, WI, RI);
      if (QI[1]) throw cR(QI[0])
    }

    function wI() {
      kR.Z9wW()
    }

    function EI() {
      return kR.QFYb() >>> 0
    }

    function kI(II) {
      return 0 !== kR.saWM(II)
    }

    function bI(II) {
      return 0 !== kR.Jkgs(II)
    }

    function xI(II) {
      kR.umkZ(II)
    }

    function SI() {
      return kR.EGTd() >>> 0
    }

    function HI() {
      return kR.UCCR() >>> 0
    }

    function pI() {
      return 0 !== kR.JktJ()
    }

    function vI() {
      const II = kR.GwiR();
      var RI = GI(II[0], II[1]).slice();
      return kR.nrYm(II[0], 4 * II[1], 4), RI
    }

    function KI() {
      const II = kR.Ug8F();
      var RI = GI(II[0], II[1]).slice();
      return kR.nrYm(II[0], 4 * II[1], 4), RI
    }

    function rI() {
      const II = kR.bxV6();
      var RI = GI(II[0], II[1]).slice();
      return kR.nrYm(II[0], 4 * II[1], 4), RI
    }

    function dI() {
      return kR.tohS() >>> 0
    }

    function jI() {
      kR.JFt2()
    }

    function nI() {
      let II, RI;
      try {
        const sI = kR.WCMs();
        return II = sI[0], RI = sI[1], PI(sI[0], sI[1])
      } finally {
        kR.nrYm(II, RI, 1)
      }
    }

    function ZI(II) {
      kR.xcBg(fI(II))
    }

    function LI() {
      return {
        __proto__: null,
        VTW2: {
          __proto__: null,
          Hmhm: function(II, RI) {
            return fI(Error(PI(II, RI)))
          },
          nAhm: function(II, RI) {
            throw new Error(PI(II, RI))
          },
          BxvK: function(II) {
            WR(II).call()
          },
          UuOc: function(II, RI) {
            console.error(PI(II, RI))
          },
          QnWt: function() {
            return performance.now()
          },
          u8MD: function(II) {
            cR(II)
          }
        }
      }
    }
    Symbol.dispose && (AI.prototype[Symbol.dispose] = AI.prototype.free);
    const CI = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((II => kR.oWJW(II, 1))),
      FI = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((II => kR.Jiy0(II, 1))),
      iI = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((II => kR.B0u7(II, 1))),
      mI = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((II => kR.cKST(II, 1))),
      VI = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((II => kR.oqsH(II, 1))),
      DI = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((II => kR.rF77(II, 1))),
      BI = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((II => kR.secJ(II, 1))),
      tI = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((II => kR.wJCh(II, 1)));

    function fI(II) {
      TR === QR.length && QR.push(QR.length + 1);
      const RI = TR;
      return TR = QR[RI], QR[RI] = II, RI
    }

    function YI(II, RI) {
      if (!(II instanceof RI)) throw new Error(`expected instance of ${RI.name}`)
    }

    function UI(II, RI) {
      return II >>>= 0, aI().subarray(II / 8, II / 8 + RI)
    }

    function GI(II, RI) {
      return II >>>= 0, IR().subarray(II / 4, II / 4 + RI)
    }

    function uI(II, RI) {
      return II >>>= 0, sR().subarray(II / 1, II / 1 + RI)
    }
    let NI = null;

    function aI() {
      return null !== NI && 0 !== NI.byteLength || (NI = new Float64Array(kR.memory.buffer)), NI
    }
    let oI = null;

    function PI(II, RI) {
      return function(II, RI) {
        qR += RI, qR >= JR && (zR = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), zR.decode(), qR = RI);
        return zR.decode(sR().subarray(II, II + RI))
      }(II >>> 0, RI)
    }
    let yI = null;
    let hI = null;

    function IR() {
      return null !== hI && 0 !== hI.byteLength || (hI = new Uint32Array(kR.memory.buffer)), hI
    }
    let RR = null;

    function sR() {
      return null !== RR && 0 !== RR.byteLength || (RR = new Uint8Array(kR.memory.buffer)), RR
    }

    function WR(II) {
      return QR[II]
    }
    let QR = new Array(1024).fill(void 0);
    QR.push(void 0, null, !0, !1);
    let TR = QR.length;

    function eR(II) {
      return void 0 === II || null === II
    }

    function gR(II, RI) {
      const sI = RI(2 * II.length, 2) >>> 0;
      return (null !== yI && 0 !== yI.byteLength || (yI = new Uint16Array(kR.memory.buffer)), yI).set(II, sI / 2), bR = II.length, sI
    }

    function MR(II, RI) {
      const sI = RI(4 * II.length, 4) >>> 0;
      return IR().set(II, sI / 4), bR = II.length, sI
    }

    function OR(II, RI) {
      const sI = RI(1 * II.length, 1) >>> 0;
      return sR().set(II, sI / 1), bR = II.length, sI
    }

    function lR(II, RI) {
      const sI = RI(8 * II.length, 8) >>> 0;
      return aI().set(II, sI / 8), bR = II.length, sI
    }

    function AR(II, RI, sI) {
      if (void 0 === sI) {
        const sI = XR.encode(II),
          WI = RI(sI.length, 1) >>> 0;
        return sR().subarray(WI, WI + sI.length).set(sI), bR = sI.length, WI
      }
      let WI = II.length,
        QI = RI(WI, 1) >>> 0;
      const TI = sR();
      let eI = 0;
      for (; eI < WI; eI++) {
        const RI = II.charCodeAt(eI);
        if (RI > 127) break;
        TI[QI + eI] = RI
      }
      if (eI !== WI) {
        0 !== eI && (II = II.slice(eI)), QI = sI(QI, WI, WI = eI + 3 * II.length, 1) >>> 0;
        const RI = sR().subarray(QI + eI, QI + WI);
        eI += XR.encodeInto(II, RI).written, QI = sI(QI, WI, eI, 1) >>> 0
      }
      return bR = eI, QI
    }

    function cR(II) {
      const RI = WR(II);
      return function(II) {
        II < 1028 || (QR[II] = TR, TR = II)
      }(II), RI
    }
    let zR = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    zR.decode();
    const JR = 2146435072;
    let qR = 0;
    const XR = new TextEncoder;
    "encodeInto" in XR || (XR.encodeInto = function(II, RI) {
      const sI = XR.encode(II);
      return RI.set(sI), {
        read: II.length,
        written: sI.length
      }
    });
    let wR, ER, kR, bR = 0;

    function xR(II, RI) {
      return ER = II, kR = II.exports, wR = RI, NI = null, oI = null, yI = null, hI = null, RR = null, kR.rbkS(), kR
    }

    function SR(II) {
      if (void 0 !== kR) return kR;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const RI = LI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return xR(new WebAssembly.Instance(II, RI), II)
    }
    async function HR(II) {
      if (void 0 !== kR) return kR;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const RI = LI();
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: sI,
        module: WI
      } = await async function(II, RI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, RI)
          } catch (sI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw sI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", sI)
          }
          const WI = await II.arrayBuffer();
          return await WebAssembly.instantiate(WI, RI)
        } {
          const sI = await WebAssembly.instantiate(II, RI);
          return sI instanceof WebAssembly.Instance ? {
            instance: sI,
            module: II
          } : sI
        }
      }(await II, RI);
      return xR(sI, WI)
    }
  },
  38917: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => gI,
      k: () => MI
    });
    var WI = sI(38920),
      QI = sI(2868),
      TI = sI(38924);
    const eI = {
      name: QI.d,
      url: () => new sI.U(sI(38940)),
      init: WI.default,
      bindings: WI
    };

    function gI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI,
        RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI,
        sI = arguments.length > 2 ? arguments[2] : void 0;
      return (0, TI.o)(II, RI, sI)
    }

    function MI(II) {
      return (0, QI.C)((() => II), WI, eI)
    }
  },
  38902: (II, RI, sI) => {
    function WI(II, RI) {
      return new Error(`${II}: ${RI instanceof Error?`${RI.name}: ${RI.message}`:String(RI)}`, {
        cause: RI
      })
    }
    sI.d(RI, {
      d: () => WI
    })
  },
  38893: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      c: () => MI
    });
    var WI = sI(2872),
      QI = sI(8390),
      TI = sI(38902);

    function eI() {
      return new URL(new sI.U(sI(38911)).href, globalThis.location?.href).href
    }
    let gI = null;

    function MI() {
      return gI ??= (async () => (0, WI.K)(new URL(eI()), (0, QI.e)("bloxd_wasm_textures")))().catch((II => {
        throw (0, TI.d)((0, WI.P)(II), II)
      })), gI
    }
  },
  38879: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      e: () => TI,
      h: () => MI,
      k: () => eI,
      o: () => QI
    });
    const WI = /^alloc_failed (\d+) bytes$/;

    function QI(II, RI) {
      return TI(II, RI) ? `trap=alloc_failed ${RI} bytes` : `trap=${II}`
    }

    function TI(II, RI) {
      return "unreachable" === II && RI > 0
    }

    function eI(II, RI, sI) {
      const WI = function(II) {
        return II instanceof WebAssembly.RuntimeError ? /unreachable/i.test(II.message) ? "unreachable" : /out of bounds/i.test(II.message) ? "out_of_bounds" : "runtime_error" : (II instanceof RangeError || II instanceof Error && "InternalError" === II.name) && /call stack|recursion/i.test(II.message) ? "stack_overflow" : "js_error"
      }(II);
      if ("unreachable" !== WI) return {
        kind: WI,
        panic: null,
        refusedBytes: 0
      };
      const QI = RI(),
        TI = sI();
      return {
        kind: WI,
        panic: TI > 0 ? null : QI,
        refusedBytes: TI
      }
    }
    const gI = 300;

    function MI(II) {
      return II.replace(/\s*\n\s*/g, " / ").slice(0, gI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);