export const id = 292;
export const ids = [292];
export const modules = {
  39792: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => eT,
      i: () => CT,
      l: () => OT,
      o: () => JT,
      q: () => qT,
      s: () => vT,
      w: () => pT
    });
    var dT = NT(884),
      yT = NT(120),
      rT = NT(792),
      xT = NT(949),
      YT = NT(5564),
      GT = NT(6365),
      oT = NT(1198),
      VT = NT(1574),
      hT = NT(6368),
      mT = NT(2961),
      WT = NT(6377),
      BT = NT(39801),
      FT = NT(39807),
      RT = NT(39811);
    const ST = 1048576,
      AT = 1024 * ST,
      DT = 400 * ST,
      MT = 147456,
      uT = .5,
      fT = 2048,
      kT = 1.5 * AT,
      XT = 768 * ST,
      UT = 560 * ST;

    function lT(TT, wT) {
      const {
        os: NT,
        deviceMemory: dT
      } = TT;
      if (TT.oldIosLowMem) return {
        footprintBytes: UT,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === NT) switch ((0, xT.d)(TT)) {
        case "ipad_m":
          return {
            footprintBytes: gT(BT.e, wT), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: XT, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: kT, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: XT, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof dT && Number.isFinite(dT) && dT > 0 ? {
        footprintBytes: dT * AT * uT,
        basis: `memory-${dT}`,
        namesLimit: !0
      } : "android" === NT ? {
        footprintBytes: XT,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: gT(BT.m, wT),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function bT(TT) {
      var wT;
      return DT + (0, FT.i)(null !== (wT = TT.jsFloor) && void 0 !== wT ? wT : null) - FT.e
    }

    function gT(TT) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT) + TT * MT
    }

    function eT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jT(),
        wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rT.siteUsed;
      if ("android" !== TT.os || "mobileAndroid" === wT) return !0;
      const {
        footprintBytes: NT,
        basis: dT
      } = lT(TT, bT(TT));
      return "android" === dT || NT > 2 * AT
    }

    function LT(TT, wT) {
      const NT = Math.min(TT, gT(BT.e, wT));
      return wT + Math.max(0, NT - wT) / 2
    }

    function ET(TT, wT, NT) {
      var yT, rT, xT, GT, oT;
      let VT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const mT = bT(TT);
      let {
        footprintBytes: FT,
        basis: RT,
        namesLimit: ST
      } = lT(TT, mT);
      NT && (FT = LT(FT, mT), RT += "+killed", ST = !0), null !== wT && gT(wT, mT) < FT && (FT = gT(wT, mT), RT += "+learned", ST = !0), RT += (0, WT.z)(null !== (yT = TT.x32) && void 0 !== yT ? yT : null) + (0, hT.h)(null !== (rT = TT.lowRam) && void 0 !== rT ? rT : null) + (0, YT.d)(null !== (xT = TT.jsFloor) && void 0 !== xT ? xT : null), "fix" === TT.x32 && gT(fT, mT) < FT && (FT = gT(fT, mT), ST = !0), VT && (FT = LT(FT, mT), RT += "+refused", ST = !0);
      const AT = function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT;
          const NT = Math.floor((TT - wT) / MT);
          return Math.min(BT.e, Math.max(BT.i, NT))
        }(FT, mT),
        uT = ST && AT < BT.e ? Math.min(AT, BT.g) : AT,
        kT = (0, BT.p)(uT);
      return {
        footprintBytes: FT,
        shedFootprintBytes: ST ? Math.max(FT, gT(uT, mT)) : null,
        chunkCap: uT,
        maxHorizDistance: null !== (GT = null === kT || void 0 === kT ? void 0 : kT.horizontal) && void 0 !== GT ? GT : dT.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (oT = null === kT || void 0 === kT ? void 0 : kT.vertical) && void 0 !== oT ? oT : dT.e.maxChunkVertAddDistance,
        basis: RT
      }
    }
    let iT = null,
      cT = null,
      KT = null;

    function jT() {
      var TT, wT, NT;
      return iT ??= {
        os: (0, yT.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, xT.f)(),
        oldIosLowMem: (0, mT.i)()
      }, {
        ...iT,
        x32: null !== (TT = (0, WT.v)()) && void 0 !== TT ? TT : void 0,
        lowRam: null !== (wT = (0, hT.e)()) && void 0 !== wT ? wT : void 0,
        jsFloor: null !== (NT = (0, YT.b)()) && void 0 !== NT ? NT : void 0
      }
    }

    function PT() {
      return ET(jT(), (0, GT.f)(), (0, oT.K)("wasm").length > 0, pT())
    }

    function qT() {
      return KT ??= (0, RT.n)(ET(jT(), null, !1, pT()).chunkCap), KT
    }
    const zT = "wasmMemoryRecord",
      sT = {
        halvedAt: null,
        reloadSpent: !1
      };

    function aT() {
      let TT = null;
      try {
        var wT;
        TT = JSON.parse(null !== (wT = (0, VT.p)((0, VT.t)(), zT)) && void 0 !== wT ? wT : "null")
      } catch {
        return sT
      }
      if ("object" !== typeof TT || null === TT) return sT;
      const {
        halvedAt: NT,
        reloadSpent: dT
      } = TT;
      return {
        halvedAt: "number" === typeof NT && Number.isFinite(NT) ? NT : null,
        reloadSpent: !0 === dT
      }
    }

    function pT() {
      return null !== aT().halvedAt
    }

    function nT(TT) {
      const wT = (0, VT.t)(),
        NT = JSON.stringify(TT);
      try {
        null === wT || void 0 === wT || wT.setItem(zT, NT)
      } catch {
        return !1
      }
      return (0, VT.p)(wT, zT) === NT
    }

    function vT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const NT = aT();
      return null === NT.halvedAt ? nT({
        halvedAt: TT,
        reloadSpent: wT
      }) ? (KT = null, cT = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : NT.reloadSpent ? "spent" : nT({
        ...NT,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function JT() {
      return cT ??= PT(), cT
    }

    function OT() {
      var TT;
      return (null !== (TT = cT) && void 0 !== TT ? TT : PT()).basis
    }

    function CT(TT, wT) {
      return TT.setChunkCap(wT.chunkCap)
    }
  },
  39807: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => hT,
      e: () => xT,
      i: () => VT,
      m: () => oT
    });
    var dT = NT(39539);
    const yT = 216 * dT.h,
      rT = 92 * dT.d,
      xT = 64 * dT.h,
      YT = 136 * dT.h,
      GT = 16 * dT.h;

    function oT() {
      var TT, wT;
      return null !== (TT = null === (wT = performance.memory) || void 0 === wT ? void 0 : wT.eD) && void 0 !== TT ? TT : null
    }

    function VT(TT) {
      return "floor" === TT ? YT : xT
    }
    class hT {
      constructor(TT, wT) {
        this.budgetBytes = TT, this.reads = wT, this.estimate = null, this.shedAt = null
      }
      read(TT) {
        var wT;
        const NT = this.reads.storedChunks(),
          dT = this.reads.gpuBytes(),
          xT = Math.max(null !== (wT = this.reads.jsHeapBytes()) && void 0 !== wT ? wT : 0, this.reads.jsHeapFloorBytes),
          YT = yT + TT + xT + dT + NT * rT;
        this.estimate = {
          wasmBytes: TT,
          jsHeapBytes: xT,
          gpuBytes: dT,
          storedChunks: NT,
          totalBytes: YT
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: TT,
          budgetBytes: wT,
          shedAt: NT
        } = this;
        return !(null === TT || null === wT || TT.totalBytes < wT || null !== NT && TT.totalBytes < NT + GT) && (this.shedAt = TT.totalBytes, !0)
      }
      describe() {
        const {
          estimate: TT,
          budgetBytes: wT
        } = this;
        return null === TT ? null : `estimate ${(0,dT.i)(TT.totalBytes)} MiB of budget ${null===wT?"none":(0,dT.i)(wT)}: wasm ${(0,dT.i)(TT.wasmBytes)} js ${(0,dT.i)(TT.jsHeapBytes)} gpu ${(0,dT.i)(TT.gpuBytes)} chunks ${TT.storedChunks}`
      }
      snapshot() {
        const {
          estimate: TT,
          budgetBytes: wT
        } = this;
        return {
          ...null === TT ? {} : {
            footprintMiB: Number((0, dT.i)(TT.totalBytes)),
            footprintJsMiB: Number((0, dT.i)(TT.jsHeapBytes)),
            gpuMiB: Number((0, dT.i)(TT.gpuBytes)),
            storedChunks: TT.storedChunks
          },
          footprintBudgetMiB: null === wT ? -1 : Number((0, dT.i)(wT))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);