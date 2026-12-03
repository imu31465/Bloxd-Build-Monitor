export const id = 237;
export const ids = [236, 237];
export const modules = {
  36544: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CAPPED_COUNTS_VISIT_CAP: () => gU,
      reportCappedWasmFailure: () => NU,
      reportUncappedWasmFailure: () => nU,
      reportWasmCrash: () => aU,
      reportWasmFailure: () => pU
    });
    var tU = FU(2204);

    function aU(UU) {
      (0, tU.reportClientError)("wasm_load", UU.message, UU.code)
    }
    const gU = tU.MAX_ERRORS_PER_VISIT - 4;

    function pU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, tU.MAX_ERRORS_PER_VISIT, {
        context: aU
      })
    }

    function nU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, 1 / 0, {
        context: aU
      })
    }

    function NU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, gU, {
        context: aU
      })
    }
  },
  39007: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => GU,
      f: () => EU,
      h: () => yU,
      k: () => PU
    });
    var tU = FU(39032),
      aU = FU(2863),
      gU = FU(39051),
      pU = FU(2869),
      nU = FU(36544),
      NU = FU(2218),
      dU = FU(4770),
      AU = FU(5226),
      oU = FU(5218),
      WU = FU(39012),
      KU = FU(2204),
      xU = FU(39021),
      LU = FU(39028),
      eU = FU(2857);
    let bU = !1;
    const qU = 40;
    var CU = FU(349),
      vU = FU(5589);
    const iU = "bloxdWasmFailureReported";

    function sU() {
      return "undefined" === typeof WebAssembly
    }

    function GU() {
      return (0, tU.f)()
    }

    function PU() {
      if (sU()) return "this browser has no WebAssembly";
      const UU = (0, aU.q)();
      return "compile" === UU || "instantiate" === UU ? `the core wasm didn't load here (${(0,aU.j)()})` : null
    }
    async function hU(UU) {
      return await (0, CU.n)(), await (0, gU.e)(gU.c, void 0, UU)
    }

    function EU() {
      sU() || (0, vU.g)((() => {
        hU()
      }))
    }

    function yU() {
      if (sU()) return async () => ((0, dU.f)("unsupported", 0), cU("unsupported", "This browser has no WebAssembly"), !1);
      const UU = {
        reloadFailedDownload: !0
      };
      return hU(UU), async () => {
        var uU;
        const FU = performance.now();
        await hU(UU);
        const tU = (performance.now() - FU) / 1e3;
        if ((0, aU.Q)()) return (0, dU.f)("ready", tU), bU || (bU = !0, (0, aU.W)((() => {
          if ("call" !== (0, aU.q)()) return;
          const UU = (0, aU.n)(),
            uU = (0, WU.h)(UU, aU.E, aU.fb),
            FU = (0, aU.v)().buffer.byteLength,
            tU = (0, WU.e)(uU.kind, uU.refusedBytes),
            gU = tU ? "alloc_failed" : uU.kind,
            pU = (0, xU.i)(FU),
            nU = tU ? `_r${Math.floor(Math.log2(uU.refusedBytes))}` : "",
            NU = (0, eU.c)();
          null === NU && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
          const dU = new Error((0, LU.e)(UU, FU, uU));
          if (UU instanceof Error && void 0 !== UU.stack) {
            const uU = UU.stack.split("\n"),
              FU = uU.length > qU ? [...uU.slice(0, qU / 2), ...uU.slice(-qU / 2)] : uU;
            dU.stack = FU.join("\n")
          }(0, KU.reportClientError)("wasm_load", dU, `wasm_call_${gU}_${null!==NU&&void 0!==NU?NU:"unnamed"}_m${pU}${nU}`)
        }))), (0, pU.T)(gU.c.url()) && (0, NU.b)((() => {
          (0, nU.reportCappedWasmFailure)("wasm_load", AU.b.message, AU.b.code)
        })), !0;
        const CU = oU.e[null !== (uU = (0, aU.q)()) && void 0 !== uU ? uU : "call"];
        return (0, dU.f)(CU, tU), cU(CU, (0, aU.j)()), !1
      }
    }

    function cU(UU, uU) {
      (0, oU.g)(iU, `Bloxd wasm ${UU}, so the game can't start: ${uU}`, uU, UU)
    }
  },
  39028: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      g: () => dU,
      j: () => pU,
      m: () => oU
    });
    var tU = FU(39012),
      aU = FU(10);
    const gU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function pU(UU) {
      if (UU instanceof WebAssembly.RuntimeError) return !0;
      const uU = UU instanceof Error ? UU.stack : void 0;
      return "string" === typeof uU && gU.test(uU)
    }

    function nU(UU, uU, FU) {
      var aU;
      const pU = UU instanceof Error ? UU.name : "thrown",
        nU = (UU instanceof Error && null !== (aU = UU.stack) && void 0 !== aU ? aU : "").split("\n").filter((UU => gU.test(UU))).slice(0, 8).map((UU => UU.trim())),
        NU = null === uU ? "wasm memory unknown" : `wasm memory ${Math.round(uU/2**20)} MB`,
        dU = null === FU.panic ? "" : `, panic: ${(0,tU.g)(FU.panic)}`,
        AU = `${pU}: ${UU instanceof Error?UU.message:String(UU)}`;
      return `${(0,tU.k)(FU.kind,FU.refusedBytes)} ${AU} (${NU})${dU}${nU.length>0?` | ${nU.join(" < ")}`:""}`
    }
    const NU = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dU(UU) {
      var uU;
      let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(UU instanceof Error) || !NU.test(UU.message)) return {};
      if (!("detached" in FU)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, aU.P)(null === (uU = (0, aU.L)(FU, "detached")) || void 0 === uU ? void 0 : uU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const AU = 500;

    function oU(UU) {
      let uU = "[object Object]";
      try {
        uU = String(UU)
      } catch {}
      if ("[object Object]" !== uU) return uU;
      try {
        var FU, tU;
        return null !== (FU = null === (tU = JSON.stringify(UU)) || void 0 === tU ? void 0 : tU.slice(0, AU)) && void 0 !== FU ? FU : uU
      } catch {
        return uU
      }
    }
  },
  39083: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_bg.55006735ff757b4e7e83.wasm"
  },
  39042: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_textures_bg.6a578ca724610693557d.wasm"
  },
  39057: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Nu: () => tU,
      EnvelopeKind: () => aU,
      OF: () => gU,
      PhysicsEngine: () => pU,
      qt: () => nU,
      Za: () => NU,
      eg: () => dU,
      wg: () => AU,
      ip: () => oU,
      en: () => WU,
      AN: () => KU,
      IN: () => xU,
      td: () => LU,
      fA: () => eU,
      default: () => Gu,
      initSync: () => su,
      Lo: () => bU,
      Oo: () => qU,
      Ho: () => CU,
      wo: () => vU,
      Yo: () => iU,
      Vo: () => sU,
      Do: () => GU,
      UW: () => PU,
      uW: () => hU,
      FW: () => EU,
      tW: () => yU,
      aW: () => cU,
      gW: () => zU,
      pW: () => JU,
      nW: () => SU
    });
    class tU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, jU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        Cu.wwsP(UU, 0)
      }
      NW() {
        const UU = Cu.Ui5C(this.__wbg_ptr);
        if (UU[2]) throw Wu(UU[1]);
        return UU[0] >>> 0
      }
      capacity() {
        return Cu.rGYh(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const UU = Cu.TuLi();
        return this.__wbg_ptr = UU, jU.register(this, this.__wbg_ptr, this), this
      }
      dW() {
        return Cu.D1ba(this.__wbg_ptr) >>> 0
      }
      AW(UU) {
        const uU = Cu.KSdy(this.__wbg_ptr, UU);
        if (uU[2]) throw Wu(uU[1]);
        return uU[0] >>> 0
      }
      oW(UU) {
        const uU = Cu.rodk(this.__wbg_ptr, UU);
        if (uU[2]) throw Wu(uU[1]);
        return uU[0] >>> 0
      }
    }
    Symbol.dispose && (tU.prototype[Symbol.dispose] = tU.prototype.free);
    const aU = Object.freeze({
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
    class gU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, QU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        Cu.bjWG(UU, 0)
      }
      xW(UU, uU) {
        const FU = Cu.uHZm(this.__wbg_ptr, UU, uU);
        if (FU[2]) throw Wu(FU[1]);
        return FU[0] >>> 0
      }
      LW(UU) {
        const uU = Cu.IUjr(this.__wbg_ptr, UU);
        if (uU[2]) throw Wu(uU[1]);
        return uU[0] >>> 0
      }
      eW() {
        Cu.IefX(this.__wbg_ptr)
      }
      static bW() {
        return Cu.BGFG() >>> 0
      }
      qW() {
        return Cu.fDws(this.__wbg_ptr) >>> 0
      }
      vW() {
        const UU = Cu.WFGz(this.__wbg_ptr);
        return 0 === UU[0] ? void 0 : UU[1]
      }
      iW() {
        return Cu.PrKT(this.__wbg_ptr) >>> 0
      }
      sW() {
        return Cu.FPHp(this.__wbg_ptr) >>> 0
      }
      static KW() {
        return Cu.HRUw() >>> 0
      }
      constructor() {
        const UU = Cu.GeAU();
        return this.__wbg_ptr = UU, QU.register(this, this.__wbg_ptr, this), this
      }
      GW() {
        return Cu.gBrW(this.__wbg_ptr) >>> 0
      }
      PW() {
        return Cu.kh2c(this.__wbg_ptr) >>> 0
      }
      hW() {
        return Cu.U0uF(this.__wbg_ptr) >>> 0
      }
      WW(UU) {
        return Cu.PYiD(this.__wbg_ptr, UU) >>> 0
      }
      reserve(UU, uU) {
        const FU = Cu.B60q(this.__wbg_ptr, UU, uU);
        if (FU[1]) throw Wu(FU[0])
      }
      cW(UU, uU) {
        const FU = Nu(UU, Cu.E2fa),
          tU = vu;
        Cu.Dwgd(this.__wbg_ptr, FU, tU, uU)
      }
      text() {
        let UU, uU;
        try {
          const FU = Cu.t13g(this.__wbg_ptr);
          return UU = FU[0], uU = FU[1], YU(FU[0], FU[1])
        } finally {
          Cu.TOsu(UU, uU, 1)
        }
      }
    }
    Symbol.dispose && (gU.prototype[Symbol.dispose] = gU.prototype.free);
    class pU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, rU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        Cu.lUOK(UU, 0)
      }
      JW(UU, uU) {
        fU(uU, tU);
        const FU = Cu.kA76(this.__wbg_ptr, UU, uU.__wbg_ptr);
        if (FU[2]) throw Wu(FU[1]);
        return FU[0] >>> 0
      }
      SW() {
        const UU = Cu.hd4D(this.__wbg_ptr);
        if (UU[1]) throw Wu(UU[0])
      }
      rW(UU, uU, FU, tU, aU, gU, pU, NU, dU, AU, oU) {
        fU(UU, nU);
        const WU = Cu.y4yR(this.__wbg_ptr, UU.__wbg_ptr, uU, FU, tU, aU, gU, pU, NU, dU, AU, oU);
        if (WU[2]) throw Wu(WU[1]);
        return WU[0]
      }
      IW() {
        const UU = Cu.BZnI(this.__wbg_ptr);
        var uU = lU(UU[0], UU[1]).slice();
        return Cu.TOsu(UU[0], 8 * UU[1], 8), uU
      }
      kW() {
        return Cu.GJLT(this.__wbg_ptr) >>> 0
      }
      BW() {
        return Cu.r01R(this.__wbg_ptr) >>> 0
      }
      MW() {
        return Cu.aar3(this.__wbg_ptr) >>> 0
      }
      constructor(UU, uU, FU, tU, aU, gU, pU, nU) {
        const NU = Cu.gqU8(UU, uU, FU, tU, aU, gU, pU, nU);
        if (NU[2]) throw Wu(NU[1]);
        return this.__wbg_ptr = NU[0], rU.register(this, this.__wbg_ptr, this), this
      }
      fW(UU) {
        fU(UU, tU);
        const uU = Cu.ZfPC(this.__wbg_ptr, UU.__wbg_ptr);
        if (uU[2]) throw Wu(uU[1]);
        return uU[0] >>> 0
      }
      lW(UU) {
        const uU = Cu.me5j(this.__wbg_ptr, UU);
        if (uU[1]) throw Wu(uU[0])
      }
      OW() {
        return Cu.cQkn(this.__wbg_ptr) >>> 0
      }
      resume(UU, uU) {
        fU(UU, nU), fU(uU, tU);
        const FU = Cu.isKS(this.__wbg_ptr, UU.__wbg_ptr, uU.__wbg_ptr);
        if (FU[2]) throw Wu(FU[1]);
        return FU[0] >>> 0
      }
      YW(UU) {
        const uU = Cu.fWSd(this.__wbg_ptr, UU);
        if (uU[1]) throw Wu(uU[0])
      }
      UK(UU, uU) {
        fU(uU, tU);
        const FU = Cu.r9VQ(this.__wbg_ptr, UU, uU.__wbg_ptr);
        if (FU[1]) throw Wu(FU[0])
      }
      tK(UU) {
        const uU = Au(UU, Cu.E2fa),
          FU = vu,
          tU = Cu.JPGn(this.__wbg_ptr, uU, FU);
        if (tU[1]) throw Wu(tU[0])
      }
      jW(UU, uU, FU, tU, aU, gU) {
        const pU = Cu.FOuv(this.__wbg_ptr, UU, uU, FU, tU, aU, gU);
        if (pU[1]) throw Wu(pU[0])
      }
      QW(UU, uU, FU, tU) {
        const aU = Nu(UU, Cu.E2fa),
          gU = vu,
          pU = Au(uU, Cu.E2fa),
          nU = vu,
          NU = Au(FU, Cu.E2fa),
          dU = vu,
          AU = Au(tU, Cu.E2fa),
          oU = vu,
          WU = Cu.UcON(this.__wbg_ptr, aU, gU, pU, nU, NU, dU, AU, oU);
        if (WU[1]) throw Wu(WU[0])
      }
      gK(UU, uU) {
        fU(uU, tU);
        const FU = Cu.y4Bm(this.__wbg_ptr, UU, uU.__wbg_ptr);
        if (FU[1]) throw Wu(FU[0])
      }
      RW(UU, uU, FU) {
        const tU = Cu.pTDr(this.__wbg_ptr, UU, uU, FU);
        if (tU[1]) throw Wu(tU[0])
      }
      nK(UU, uU, FU, tU, aU, gU, pU, NU, dU, AU) {
        fU(UU, nU);
        return Cu.CecL(this.__wbg_ptr, UU.__wbg_ptr, uU, FU, tU, aU, gU, pU, NU, dU, AU)
      }
    }
    Symbol.dispose && (pU.prototype[Symbol.dispose] = pU.prototype.free);
    class nU {
      static __wrap(UU) {
        const uU = Object.create(nU.prototype);
        return uU.__wbg_ptr = UU, IU.register(uU, uU.__wbg_ptr, uU), uU
      }
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, IU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        Cu.iBvI(UU, 0)
      }
      dK(UU) {
        const uU = Cu.Q5xq(this.__wbg_ptr, UU);
        if (uU[2]) throw Wu(uU[1]);
        return uU[0] >>> 0
      }
      AK(UU, uU, FU) {
        return Cu.rkKS(this.__wbg_ptr, UU, uU, FU)
      }
      oK(UU, uU, FU) {
        return Cu.cPPh(this.__wbg_ptr, UU, uU, FU) >>> 0
      }
      WK(UU, uU, FU, tU) {
        return 0 !== Cu.OtmR(this.__wbg_ptr, UU, uU, FU, tU)
      }
      KK() {
        Cu.Gzao(this.__wbg_ptr)
      }
      xK(UU) {
        const uU = Cu.hvax(this.__wbg_ptr, UU);
        if (uU[3]) throw Wu(uU[2]);
        var FU = TU(uU[0], uU[1]).slice();
        return Cu.TOsu(uU[0], 1 * uU[1], 1), FU
      }
      evict(UU, uU) {
        return Cu.KytO(this.__wbg_ptr, UU, uU) >>> 0
      }
      LK() {
        Cu.LyDJ(this.__wbg_ptr)
      }
      eK(UU, uU, FU) {
        Cu.CI3V(this.__wbg_ptr, UU, uU, FU)
      }
      bK(UU) {
        const uU = Cu.ZrE1(this.__wbg_ptr, UU);
        if (uU[1]) throw Wu(uU[0])
      }
      qK() {
        return Cu.dZFX(this.__wbg_ptr) >>> 0
      }
      CK() {
        return Cu.ms4A(this.__wbg_ptr) >>> 0
      }
      vK(UU, uU, FU) {
        Cu.HCRr(this.__wbg_ptr, UU, uU, FU)
      }
      iK(UU, uU, FU) {
        Cu.V3lk(this.__wbg_ptr, UU, uU, FU)
      }
      sK() {
        return Cu.ABsN(this.__wbg_ptr) >>> 0
      }
      GK() {
        return Cu.FpJo(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const UU = Cu.trKe();
        return this.__wbg_ptr = UU, IU.register(this, this.__wbg_ptr, this), this
      }
      static PK() {
        const UU = Cu.pVW8();
        return nU.__wrap(UU)
      }
      hK() {
        return Cu.Id8Q(this.__wbg_ptr) >>> 0
      }
      EK() {
        return Cu.fUtS(this.__wbg_ptr) >>> 0
      }
      yK(UU, uU, FU, tU) {
        const aU = Cu.xHEY(this.__wbg_ptr, UU, uU, FU, tU);
        if (aU[1]) throw Wu(aU[0])
      }
      cK() {
        return Cu.eOzW(this.__wbg_ptr) >>> 0
      }
      zK() {
        return Cu.vTNh(this.__wbg_ptr) >>> 0
      }
      JK(UU, uU, FU, tU) {
        Cu.c0sI(this.__wbg_ptr, UU, uU, FU, tU)
      }
      SK(UU) {
        Cu.Cbo3(this.__wbg_ptr, UU)
      }
      jK(UU) {
        const uU = du(UU, Cu.E2fa),
          FU = vu;
        Cu.BpMo(this.__wbg_ptr, uU, FU)
      }
      rK(UU, uU, FU, tU, aU) {
        const gU = du(uU, Cu.E2fa),
          pU = vu,
          nU = Nu(FU, Cu.E2fa),
          NU = vu,
          dU = Au(tU, Cu.E2fa),
          AU = vu,
          oU = Cu.kMCa(this.__wbg_ptr, UU, gU, pU, nU, NU, dU, AU, aU);
        if (oU[1]) throw Wu(oU[0])
      }
      QK(UU, uU, FU, tU) {
        const aU = du(UU, Cu.E2fa),
          gU = vu,
          pU = Nu(uU, Cu.E2fa),
          nU = vu,
          NU = Au(FU, Cu.E2fa),
          dU = vu,
          AU = du(tU, Cu.E2fa),
          oU = vu,
          WU = Cu.nIZv(this.__wbg_ptr, aU, gU, pU, nU, NU, dU, AU, oU);
        if (WU[1]) throw Wu(WU[0])
      }
      MK(UU) {
        const uU = du(UU, Cu.E2fa),
          FU = vu,
          tU = Cu.FIi8(this.__wbg_ptr, uU, FU);
        if (tU[1]) throw Wu(tU[0])
      }
      XK() {
        return Cu.QNr3(this.__wbg_ptr) >>> 0
      }
      RK(UU) {
        const uU = Cu.yP56(this.__wbg_ptr, UU);
        if (uU[2]) throw Wu(uU[1]);
        return uU[0] >>> 0
      }
      steer() {
        return Cu.k752(this.__wbg_ptr) >>> 0
      }
      fK() {
        const UU = Cu.Kxrz(this.__wbg_ptr);
        var uU = lU(UU[0], UU[1]).slice();
        return Cu.TOsu(UU[0], 8 * UU[1], 8), uU
      }
      lK() {
        return Cu.YphJ(this.__wbg_ptr) >>> 0
      }
      HW() {
        const UU = Cu.AB6H(this.__wbg_ptr);
        var uU, FU, tU = (uU = UU[0], FU = UU[1], uU >>>= 0, (null !== wU && 0 !== wU.byteLength || (wU = new Int32Array(Cu.memory.buffer)), wU).subarray(uU / 4, uU / 4 + FU)).slice();
        return Cu.TOsu(UU[0], 4 * UU[1], 4), tU
      }
    }
    Symbol.dispose && (nU.prototype[Symbol.dispose] = nU.prototype.free);
    class NU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, kU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        Cu.cR8K(UU, 0)
      }
      co(UU) {
        const uU = Nu(UU, Cu.E2fa),
          FU = vu,
          tU = Cu.YAf3(this.__wbg_ptr, uU, FU);
        if (tU[1]) throw Wu(tU[0])
      }
      TK() {
        return Cu.y25J(this.__wbg_ptr) >>> 0
      }
      HK() {
        return Cu.lv7t(this.__wbg_ptr) >>> 0
      }
      constructor() {
        const UU = Cu.XvsT();
        return this.__wbg_ptr = UU, kU.register(this, this.__wbg_ptr, this), this
      }
      run(UU, uU) {
        fU(UU, nU);
        const FU = Cu.Vfzq(this.__wbg_ptr, UU.__wbg_ptr, uU);
        if (FU[2]) throw Wu(FU[1]);
        return FU[0] >>> 0
      }
      mK(UU) {
        const uU = Nu(UU, Cu.E2fa),
          FU = vu;
        Cu.Qsg4(this.__wbg_ptr, uU, FU)
      }
      wK(UU) {
        const uU = Nu(UU, Cu.E2fa),
          FU = vu;
        Cu.h6Ly(this.__wbg_ptr, uU, FU)
      }
    }
    Symbol.dispose && (NU.prototype[Symbol.dispose] = NU.prototype.free);
    class dU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, BU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        Cu.a5QQ(UU, 0)
      }
      VK(UU, uU) {
        const FU = du(UU, Cu.E2fa),
          tU = vu;
        return Cu.oG3z(this.__wbg_ptr, FU, tU, uU) >>> 0
      }
      DK(UU, uU, FU) {
        fU(UU, nU);
        const tU = du(FU, Cu.E2fa),
          aU = vu,
          gU = Cu.pVUZ(this.__wbg_ptr, UU.__wbg_ptr, uU, tU, aU);
        if (gU[2]) throw Wu(gU[1]);
        return gU[0] >>> 0
      }
      YK(UU) {
        return Cu.vdJw(this.__wbg_ptr, UU) >>> 0
      }
      constructor() {
        const UU = Cu.OBtu();
        return this.__wbg_ptr = UU, BU.register(this, this.__wbg_ptr, this), this
      }
      scan(UU, uU) {
        fU(UU, nU);
        const FU = Cu.IbUw(this.__wbg_ptr, UU.__wbg_ptr, uU);
        if (FU[2]) throw Wu(FU[1]);
        return FU[0] >>> 0
      }
      tx(UU) {
        const uU = du(UU, Cu.E2fa),
          FU = vu;
        Cu.jJNp(this.__wbg_ptr, uU, FU)
      }
      Fx() {
        return Cu.pfpZ(this.__wbg_ptr) >>> 0
      }
      Ux() {
        return Cu.HEB3(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (dU.prototype[Symbol.dispose] = dU.prototype.free);
    class AU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, MU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        Cu.UTvh(UU, 0)
      }
      nx(UU) {
        const uU = Cu.hmPg(this.__wbg_ptr, UU);
        if (uU[2]) throw Wu(uU[1]);
        return uU[0] >>> 0
      }
      compute(UU, uU, FU, tU) {
        var aU = pu(tU) ? 0 : ou(tU, Cu.E2fa, Cu.wJNa),
          gU = vu;
        const pU = Cu.V7o8(this.__wbg_ptr, UU, pu(uU) ? Number.MAX_SAFE_INTEGER : uU | 0, FU, aU, gU);
        if (pU[2]) throw Wu(pU[1]);
        return pU[0] >>> 0
      }
      Ax(UU) {
        const uU = ou(UU, Cu.E2fa, Cu.wJNa),
          FU = vu;
        Cu.yMwA(this.__wbg_ptr, uU, FU)
      }
      Wx() {
        return Cu.LiHw(this.__wbg_ptr)
      }
      Kx(UU) {
        return Cu.PDOP(this.__wbg_ptr, UU) >>> 0
      }
      Lx() {
        return Cu.sJDH(this.__wbg_ptr) >>> 0
      }
      bx() {
        return Cu.VGBm(this.__wbg_ptr) >>> 0
      }
      qx(UU, uU) {
        const FU = Cu.IatB(this.__wbg_ptr, UU, uU);
        if (FU[1]) throw Wu(FU[0])
      }
      Cx() {
        return Cu.GVl2(this.__wbg_ptr) >>> 0
      }
      vx() {
        return Cu.xAab(this.__wbg_ptr) >>> 0
      }
      ix() {
        return Cu.iSq9(this.__wbg_ptr) >>> 0
      }
      Nx(UU, uU, FU) {
        const tU = Nu(UU, Cu.E2fa),
          aU = vu,
          gU = Nu(uU, Cu.E2fa),
          pU = vu,
          nU = Cu.aZ1U(this.__wbg_ptr, tU, aU, gU, pU, FU);
        if (nU[1]) throw Wu(nU[0])
      }
      Gx() {
        return Cu.Ma3x(this.__wbg_ptr) >>> 0
      }
      mesh(UU, uU, FU, tU, aU) {
        const gU = Cu.X6yW(this.__wbg_ptr, UU, uU, FU, tU, aU);
        if (gU[2]) throw Wu(gU[1]);
        return gU[0] >>> 0
      }
      constructor(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU) {
        const iU = nu(UU, Cu.E2fa),
          sU = vu,
          GU = Au(uU, Cu.E2fa),
          PU = vu,
          hU = Nu(FU, Cu.E2fa),
          EU = vu,
          yU = du(tU, Cu.E2fa),
          cU = vu,
          zU = du(aU, Cu.E2fa),
          JU = vu,
          SU = Nu(gU, Cu.E2fa),
          ZU = vu,
          jU = Nu(pU, Cu.E2fa),
          QU = vu,
          rU = Au(nU, Cu.E2fa),
          IU = vu,
          kU = Au(NU, Cu.E2fa),
          BU = vu,
          XU = du(dU, Cu.E2fa),
          RU = vu;
        var fU = pu(AU) ? 0 : nu(AU, Cu.E2fa),
          lU = vu;
        const OU = Nu(oU, Cu.E2fa),
          TU = vu,
          HU = du(WU, Cu.E2fa),
          mU = vu;
        var wU = pu(KU) ? 0 : du(KU, Cu.E2fa),
          YU = vu,
          VU = pu(xU) ? 0 : du(xU, Cu.E2fa),
          DU = vu;
        const Uu = Au(LU, Cu.E2fa),
          uu = vu,
          Fu = Cu.OMaR(iU, sU, GU, PU, hU, EU, yU, cU, zU, JU, SU, ZU, jU, QU, rU, IU, kU, BU, XU, RU, fU, lU, OU, TU, HU, mU, wU, YU, VU, DU, Uu, uu, eU, bU, qU, CU, vU);
        if (Fu[2]) throw Wu(Fu[1]);
        return this.__wbg_ptr = Fu[0], MU.register(this, this.__wbg_ptr, this), this
      }
      sx(UU, uU) {
        const FU = Nu(UU, Cu.E2fa),
          tU = vu,
          aU = Cu.hoBM(this.__wbg_ptr, FU, tU, uU);
        if (aU[3]) throw Wu(aU[2]);
        var gU = TU(aU[0], aU[1]).slice();
        return Cu.TOsu(aU[0], 1 * aU[1], 1), gU
      }
      Px(UU) {
        Cu.UZcH(this.__wbg_ptr, pu(UU) ? 16777215 : UU)
      }
      hx(UU) {
        return Cu.uktK(this.__wbg_ptr, UU) >>> 0
      }
      yx() {
        return Cu.A1xO(this.__wbg_ptr) >>> 0
      }
      Ex() {
        const UU = Cu.QKtF(this.__wbg_ptr);
        if (UU[2]) throw Wu(UU[1]);
        return 0 !== UU[0]
      }
      zx() {
        return Cu.jhEX(this.__wbg_ptr) >>> 0
      }
      Jx() {
        return Cu.OinG(this.__wbg_ptr) >>> 0
      }
    }
    Symbol.dispose && (AU.prototype[Symbol.dispose] = AU.prototype.free);
    class oU {
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, XU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        Cu.kEKa(UU, 0)
      }
      compute(UU, uU, FU, tU) {
        var aU = pu(tU) ? 0 : ou(tU, Cu.E2fa, Cu.wJNa),
          gU = vu;
        const pU = Cu.DkIw(this.__wbg_ptr, UU, pu(uU) ? Number.MAX_SAFE_INTEGER : uU | 0, FU, aU, gU);
        if (pU[2]) throw Wu(pU[1]);
        return pU[0] >>> 0
      }
      Ax(UU) {
        const uU = ou(UU, Cu.E2fa, Cu.wJNa),
          FU = vu;
        Cu.y6ie(this.__wbg_ptr, uU, FU)
      }
      vx() {
        return Cu.LljF(this.__wbg_ptr) >>> 0
      }
      ix() {
        return Cu.RWs2(this.__wbg_ptr) >>> 0
      }
      Sx(UU) {
        const uU = Cu.D1fS(this.__wbg_ptr, UU);
        if (uU[2]) throw Wu(uU[1]);
        return uU[0] >>> 0
      }
      constructor(UU, uU, FU, tU, aU, gU) {
        const pU = nu(UU, Cu.E2fa),
          nU = vu,
          NU = Au(uU, Cu.E2fa),
          dU = vu,
          AU = Nu(FU, Cu.E2fa),
          oU = vu,
          WU = du(tU, Cu.E2fa),
          KU = vu,
          xU = Cu.pfFw(pU, nU, NU, dU, AU, oU, WU, KU, aU, gU);
        if (xU[2]) throw Wu(xU[1]);
        return this.__wbg_ptr = xU[0], XU.register(this, this.__wbg_ptr, this), this
      }
      yx() {
        return Cu.kTSb(this.__wbg_ptr) >>> 0
      }
      Ex() {
        const UU = Cu.GTEL(this.__wbg_ptr);
        if (UU[2]) throw Wu(UU[1]);
        return 0 !== UU[0]
      }
      zx() {
        return Cu.oZDQ(this.__wbg_ptr) >>> 0
      }
    }

    function WU() {
      const UU = Cu.ew45();
      var uU = OU(UU[0], UU[1]).slice();
      return Cu.TOsu(UU[0], 4 * UU[1], 4), uU
    }

    function KU(UU, uU) {
      let FU, tU;
      try {
        const aU = nu(UU, Cu.E2fa),
          gU = vu,
          pU = ou(uU, Cu.E2fa, Cu.wJNa),
          nU = vu,
          NU = Cu.lGjZ(aU, gU, pU, nU);
        return FU = NU[0], tU = NU[1], YU(NU[0], NU[1])
      } finally {
        Cu.TOsu(FU, tU, 1)
      }
    }

    function xU() {
      const UU = Cu.EJ9t();
      var uU = OU(UU[0], UU[1]).slice();
      return Cu.TOsu(UU[0], 4 * UU[1], 4), uU
    }

    function LU(UU) {
      return 0 !== Cu.g3b8(UU)
    }

    function eU(UU, uU) {
      const FU = ou(UU, Cu.E2fa, Cu.wJNa),
        tU = vu,
        aU = Cu.qzGd(FU, tU, uU);
      if (aU[1]) throw Wu(aU[0])
    }

    function bU() {
      Cu.yJ4f()
    }

    function qU() {
      return Cu.v2eb() >>> 0
    }

    function CU(UU) {
      return 0 !== Cu.d6Nj(UU)
    }

    function vU(UU) {
      return 0 !== Cu.StPT(UU)
    }

    function iU(UU) {
      Cu.FpXy(UU)
    }

    function sU() {
      return Cu.xAGJ() >>> 0
    }

    function GU() {
      return Cu.uHxC() >>> 0
    }

    function PU() {
      return 0 !== Cu.lE58()
    }

    function hU() {
      const UU = Cu.LZOM();
      var uU = OU(UU[0], UU[1]).slice();
      return Cu.TOsu(UU[0], 4 * UU[1], 4), uU
    }

    function EU() {
      const UU = Cu.t6Cc();
      var uU = OU(UU[0], UU[1]).slice();
      return Cu.TOsu(UU[0], 4 * UU[1], 4), uU
    }

    function yU() {
      const UU = Cu.xZHN();
      var uU = OU(UU[0], UU[1]).slice();
      return Cu.TOsu(UU[0], 4 * UU[1], 4), uU
    }

    function cU() {
      return Cu.qa9g() >>> 0
    }

    function zU() {
      Cu.SulI()
    }

    function JU() {
      let UU, uU;
      try {
        const FU = Cu.HFyD();
        return UU = FU[0], uU = FU[1], YU(FU[0], FU[1])
      } finally {
        Cu.TOsu(UU, uU, 1)
      }
    }

    function SU(UU) {
      Cu.nLbO(RU(UU))
    }

    function ZU() {
      return {
        __proto__: null,
        LMb6: {
          __proto__: null,
          Rh7n: function(UU, uU) {
            return RU(Error(YU(UU, uU)))
          },
          dwLj: function(UU, uU) {
            throw new Error(YU(UU, uU))
          },
          tt1K: function(UU) {
            tu(UU).call()
          },
          RXkf: function(UU, uU) {
            console.error(YU(UU, uU))
          },
          sMn6: function() {
            return performance.now()
          },
          Xv7D: function(UU) {
            Wu(UU)
          }
        }
      }
    }
    Symbol.dispose && (oU.prototype[Symbol.dispose] = oU.prototype.free);
    const jU = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((UU => Cu.wwsP(UU, 1))),
      QU = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((UU => Cu.bjWG(UU, 1))),
      rU = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((UU => Cu.lUOK(UU, 1))),
      IU = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((UU => Cu.iBvI(UU, 1))),
      kU = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((UU => Cu.cR8K(UU, 1))),
      BU = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((UU => Cu.a5QQ(UU, 1))),
      MU = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((UU => Cu.UTvh(UU, 1))),
      XU = "undefined" === typeof FinalizationRegistry ? {
        register: () => {},
        unregister: () => {}
      } : new FinalizationRegistry((UU => Cu.kEKa(UU, 1)));

    function RU(UU) {
      gu === au.length && au.push(au.length + 1);
      const uU = gu;
      return gu = au[uU], au[uU] = UU, uU
    }

    function fU(UU, uU) {
      if (!(UU instanceof uU)) throw new Error(`expected instance of ${uU.name}`)
    }

    function lU(UU, uU) {
      return UU >>>= 0, mU().subarray(UU / 8, UU / 8 + uU)
    }

    function OU(UU, uU) {
      return UU >>>= 0, Uu().subarray(UU / 4, UU / 4 + uU)
    }

    function TU(UU, uU) {
      return UU >>>= 0, Fu().subarray(UU / 1, UU / 1 + uU)
    }
    let HU = null;

    function mU() {
      return null !== HU && 0 !== HU.byteLength || (HU = new Float64Array(Cu.memory.buffer)), HU
    }
    let wU = null;

    function YU(UU, uU) {
      return function(UU, uU) {
        Lu += uU, Lu >= xu && (Ku = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ku.decode(), Lu = uU);
        return Ku.decode(Fu().subarray(UU, UU + uU))
      }(UU >>> 0, uU)
    }
    let VU = null;
    let DU = null;

    function Uu() {
      return null !== DU && 0 !== DU.byteLength || (DU = new Uint32Array(Cu.memory.buffer)), DU
    }
    let uu = null;

    function Fu() {
      return null !== uu && 0 !== uu.byteLength || (uu = new Uint8Array(Cu.memory.buffer)), uu
    }

    function tu(UU) {
      return au[UU]
    }
    let au = new Array(1024).fill(void 0);
    au.push(void 0, null, !0, !1);
    let gu = au.length;

    function pu(UU) {
      return void 0 === UU || null === UU
    }

    function nu(UU, uU) {
      const FU = uU(2 * UU.length, 2) >>> 0;
      return (null !== VU && 0 !== VU.byteLength || (VU = new Uint16Array(Cu.memory.buffer)), VU).set(UU, FU / 2), vu = UU.length, FU
    }

    function Nu(UU, uU) {
      const FU = uU(4 * UU.length, 4) >>> 0;
      return Uu().set(UU, FU / 4), vu = UU.length, FU
    }

    function du(UU, uU) {
      const FU = uU(1 * UU.length, 1) >>> 0;
      return Fu().set(UU, FU / 1), vu = UU.length, FU
    }

    function Au(UU, uU) {
      const FU = uU(8 * UU.length, 8) >>> 0;
      return mU().set(UU, FU / 8), vu = UU.length, FU
    }

    function ou(UU, uU, FU) {
      if (void 0 === FU) {
        const FU = eu.encode(UU),
          tU = uU(FU.length, 1) >>> 0;
        return Fu().subarray(tU, tU + FU.length).set(FU), vu = FU.length, tU
      }
      let tU = UU.length,
        aU = uU(tU, 1) >>> 0;
      const gU = Fu();
      let pU = 0;
      for (; pU < tU; pU++) {
        const uU = UU.charCodeAt(pU);
        if (uU > 127) break;
        gU[aU + pU] = uU
      }
      if (pU !== tU) {
        0 !== pU && (UU = UU.slice(pU)), aU = FU(aU, tU, tU = pU + 3 * UU.length, 1) >>> 0;
        const uU = Fu().subarray(aU + pU, aU + tU);
        pU += eu.encodeInto(UU, uU).written, aU = FU(aU, tU, pU, 1) >>> 0
      }
      return vu = pU, aU
    }

    function Wu(UU) {
      const uU = tu(UU);
      return function(UU) {
        UU < 1028 || (au[UU] = gu, gu = UU)
      }(UU), uU
    }
    let Ku = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ku.decode();
    const xu = 2146435072;
    let Lu = 0;
    const eu = new TextEncoder;
    "encodeInto" in eu || (eu.encodeInto = function(UU, uU) {
      const FU = eu.encode(UU);
      return uU.set(FU), {
        read: UU.length,
        written: FU.length
      }
    });
    let bu, qu, Cu, vu = 0;

    function iu(UU, uU) {
      return qu = UU, Cu = UU.exports, bu = uU, HU = null, wU = null, VU = null, DU = null, uu = null, Cu.dW1B(), Cu
    }

    function su(UU) {
      if (void 0 !== Cu) return Cu;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const uU = ZU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return iu(new WebAssembly.Instance(UU, uU), UU)
    }
    async function Gu(UU) {
      if (void 0 !== Cu) return Cu;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const uU = ZU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: FU,
        module: tU
      } = await async function(UU, uU) {
        if ("function" === typeof Response && UU instanceof Response) {
          if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(UU, uU)
          } catch (FU) {
            if (! function(UU) {
                switch (UU) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw FU;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FU)
          }
          const tU = await UU.arrayBuffer();
          return await WebAssembly.instantiate(tU, uU)
        } {
          const FU = await WebAssembly.instantiate(UU, uU);
          return FU instanceof WebAssembly.Instance ? {
            instance: FU,
            module: UU
          } : FU
        }
      }(await UU, uU);
      return iu(FU, tU)
    }
  },
  39051: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      e: () => nU,
      h: () => NU
    });
    var tU = FU(39057),
      aU = FU(2863),
      gU = FU(39061);
    const pU = {
      name: aU.e,
      url: () => new FU.U(FU(39083)),
      init: tU.default,
      bindings: tU
    };

    function nU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU,
        uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU,
        FU = arguments.length > 2 ? arguments[2] : void 0;
      return (0, gU.n)(UU, uU, FU)
    }

    function NU(UU) {
      return (0, aU.H)((() => UU), tU, pU)
    }
  },
  39035: (UU, uU, FU) => {
    function tU(UU, uU) {
      return new Error(`${UU}: ${uU instanceof Error?`${uU.name}: ${uU.message}`:String(uU)}`, {
        cause: uU
      })
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  39032: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      f: () => NU
    });
    var tU = FU(2869),
      aU = FU(8294),
      gU = FU(39035);

    function pU() {
      return new URL(new FU.U(FU(39042)).href, globalThis.location?.href).href
    }
    let nU = null;

    function NU() {
      return nU ??= (async () => (0, tU.H)(new URL(pU()), (0, aU.d)("bloxd_wasm_textures")))().catch((UU => {
        throw (0, gU.e)((0, tU.L)(UU), UU)
      })), nU
    }
  },
  39012: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      e: () => gU,
      g: () => NU,
      h: () => pU,
      k: () => aU
    });
    const tU = /^alloc_failed (\d+) bytes$/;

    function aU(UU, uU) {
      return gU(UU, uU) ? `trap=alloc_failed ${uU} bytes` : `trap=${UU}`
    }

    function gU(UU, uU) {
      return "unreachable" === UU && uU > 0
    }

    function pU(UU, uU, FU) {
      const tU = function(UU) {
        return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recursion/i.test(UU.message) ? "stack_overflow" : "js_error"
      }(UU);
      if ("unreachable" !== tU) return {
        kind: tU,
        panic: null,
        refusedBytes: 0
      };
      const aU = uU(),
        gU = FU();
      return {
        kind: tU,
        panic: gU > 0 ? null : aU,
        refusedBytes: gU
      }
    }
    const nU = 300;

    function NU(UU) {
      return UU.replace(/\s*\n\s*/g, " / ").slice(0, nU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);