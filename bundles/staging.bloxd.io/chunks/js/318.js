export const id = 318;
export const ids = [318];
export const modules = {
  41839: (II, JI, iI) => {
    iI.d(JI, {
      d: () => AI,
      e: () => QI,
      i: () => RI,
      l: () => YI,
      o: () => sI,
      q: () => OI,
      s: () => dI
    });
    var pI = iI(955),
      rI = iI(114),
      mI = iI(870),
      EI = iI(998),
      gI = iI(6012),
      wI = iI(6894),
      MI = iI(1257),
      uI = iI(1706),
      xI = iI(6903),
      kI = iI(3182),
      eI = iI(6911),
      PI = iI(41842),
      DI = iI(41849),
      LI = iI(41854);
    const XI = 1048576,
      HI = 1024 * XI,
      qI = 400 * XI,
      hI = 147456,
      ZI = .5,
      KI = 2048,
      yI = 1.5 * HI,
      cI = 768 * XI,
      nI = 560 * XI;

    function CI(II, JI) {
      const {
        os: iI,
        deviceMemory: pI
      } = II;
      if (II.oldIosLowMem) return {
        footprintBytes: nI,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === iI) switch ((0, EI.h)(II)) {
        case "ipad_m":
          return {
            footprintBytes: NI(PI.d, JI), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: cI, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: yI, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: cI, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof pI && Number.isFinite(pI) && pI > 0 ? {
        footprintBytes: pI * HI * ZI,
        basis: `memory-${pI}`,
        namesLimit: !0
      } : "android" === iI ? {
        footprintBytes: cI,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: NI(PI.j, JI),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function FI(II) {
      var JI;
      return qI + (0, DI.j)(null !== (JI = II.jsFloor) && void 0 !== JI ? JI : null) - DI.g
    }

    function NI(II) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI) + II * hI
    }

    function AI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oI(),
        JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI.siteUsed;
      if ("android" !== II.os || "mobileAndroid" === JI) return !0;
      const {
        footprintBytes: iI,
        basis: pI
      } = CI(II, FI(II));
      return "android" === pI || iI > 2 * HI
    }

    function VI(II, JI) {
      const iI = Math.min(II, NI(PI.d, JI));
      return JI + Math.max(0, iI - JI) / 2
    }

    function bI(II, JI, iI) {
      var rI, mI, EI, wI, MI;
      let uI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const kI = FI(II);
      let {
        footprintBytes: DI,
        basis: LI,
        namesLimit: XI
      } = CI(II, kI);
      iI && (DI = VI(DI, kI), LI += "+killed", XI = !0), null !== JI && NI(JI, kI) < DI && (DI = NI(JI, kI), LI += "+learned", XI = !0), LI += (0, eI.B)(null !== (rI = II.x32) && void 0 !== rI ? rI : null) + (0, xI.i)(null !== (mI = II.lowRam) && void 0 !== mI ? mI : null) + (0, gI.h)(null !== (EI = II.jsFloor) && void 0 !== EI ? EI : null), "fix" === II.x32 && NI(KI, kI) < DI && (DI = NI(KI, kI), XI = !0), uI && (DI = VI(DI, kI), LI += "+refused", XI = !0);
      const HI = function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI;
          const iI = Math.floor((II - JI) / hI);
          return Math.min(PI.d, Math.max(PI.i, iI))
        }(DI, kI),
        ZI = XI && HI < PI.d ? Math.min(HI, PI.h) : HI,
        yI = (0, PI.m)(ZI);
      return {
        footprintBytes: DI,
        shedFootprintBytes: XI ? Math.max(DI, NI(ZI, kI)) : null,
        chunkCap: ZI,
        maxHorizDistance: null !== (wI = null === yI || void 0 === yI ? void 0 : yI.horizontal) && void 0 !== wI ? wI : pI.g.maxChunkHorizAddDistance,
        maxVertDistance: null !== (MI = null === yI || void 0 === yI ? void 0 : yI.vertical) && void 0 !== MI ? MI : pI.g.maxChunkVertAddDistance,
        basis: LI
      }
    }
    let WI = null,
      GI = null,
      jI = null;

    function oI() {
      var II, JI, iI;
      return WI ??= {
        os: (0, rI.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, EI.l)(),
        oldIosLowMem: (0, kI.f)()
      }, {
        ...WI,
        x32: null !== (II = (0, eI.z)()) && void 0 !== II ? II : void 0,
        lowRam: null !== (JI = (0, xI.h)()) && void 0 !== JI ? JI : void 0,
        jsFloor: null !== (iI = (0, gI.d)()) && void 0 !== iI ? iI : void 0
      }
    }

    function fI() {
      return bI(oI(), (0, wI.g)(), (0, MI.T)("wasm").length > 0, dI())
    }

    function sI() {
      return jI ??= (0, LI.l)(bI(oI(), null, !1, dI()).chunkCap), jI
    }
    const tI = "wasmMemoryRecord",
      SI = {
        halvedAt: null,
        reloadSpent: !1
      };

    function TI() {
      let II = null;
      try {
        var JI;
        II = JSON.parse(null !== (JI = (0, uI.q)((0, uI.y)(), tI)) && void 0 !== JI ? JI : "null")
      } catch {
        return SI
      }
      if ("object" !== typeof II || null === II) return SI;
      const {
        halvedAt: iI,
        reloadSpent: pI
      } = II;
      return {
        halvedAt: "number" === typeof iI && Number.isFinite(iI) ? iI : null,
        reloadSpent: !0 === pI
      }
    }

    function dI() {
      return null !== TI().halvedAt
    }

    function aI(II) {
      const JI = (0, uI.y)(),
        iI = JSON.stringify(II);
      try {
        null === JI || void 0 === JI || JI.setItem(tI, iI)
      } catch {
        return !1
      }
      return (0, uI.q)(JI, tI) === iI
    }

    function OI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const iI = TI();
      return null === iI.halvedAt ? aI({
        halvedAt: II,
        reloadSpent: JI
      }) ? (jI = null, GI = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : iI.reloadSpent ? "spent" : aI({
        ...iI,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function YI() {
      return GI ??= fI(), GI
    }

    function RI() {
      var II;
      return (null !== (II = GI) && void 0 !== II ? II : fI()).basis
    }

    function QI(II, JI) {
      return II.setChunkCap(JI.chunkCap)
    }
  },
  41849: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      g: () => EI,
      j: () => uI,
      n: () => MI
    });
    var pI = iI(41565);
    const rI = 216 * pI.f,
      mI = 92 * pI.d,
      EI = 64 * pI.f,
      gI = 136 * pI.f,
      wI = 16 * pI.f;

    function MI() {
      var II, JI;
      return null !== (II = null === (JI = performance.memory) || void 0 === JI ? void 0 : JI.wq) && void 0 !== II ? II : null
    }

    function uI(II) {
      return "floor" === II ? gI : EI
    }
    class xI {
      constructor(II, JI) {
        this.budgetBytes = II, this.reads = JI, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(II) {
        var JI, iI;
        const pI = this.reads.storedChunks(),
          EI = this.reads.gpuBytes(),
          gI = Math.max(null !== (JI = this.reads.jsHeapBytes()) && void 0 !== JI ? JI : 0, this.reads.jsHeapFloorBytes),
          wI = rI + II + gI + EI + pI * mI;
        this.estimate = {
          wasmBytes: II,
          jsHeapBytes: gI,
          gpuBytes: EI,
          storedChunks: pI,
          totalBytes: wI
        }, this.peak = Math.max(null !== (iI = this.peak) && void 0 !== iI ? iI : 0, wI)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: II,
          budgetBytes: JI,
          shedAt: iI
        } = this;
        return !(null === II || null === JI || II.totalBytes < JI || null !== iI && II.totalBytes < iI + wI) && (this.shedAt = II.totalBytes, !0)
      }
      describe() {
        const {
          estimate: II,
          budgetBytes: JI
        } = this;
        return null === II ? null : `estimate ${(0,pI.j)(II.totalBytes)} MiB of budget ${null===JI?"none":(0,pI.j)(JI)}: wasm ${(0,pI.j)(II.wasmBytes)} js ${(0,pI.j)(II.jsHeapBytes)} gpu ${(0,pI.j)(II.gpuBytes)} chunks ${II.storedChunks}`
      }
      snapshot() {
        const {
          estimate: II,
          budgetBytes: JI
        } = this;
        return {
          ...null === II ? {} : {
            footprintMiB: Number((0, pI.j)(II.totalBytes)),
            footprintJsMiB: Number((0, pI.j)(II.jsHeapBytes)),
            gpuMiB: Number((0, pI.j)(II.gpuBytes)),
            storedChunks: II.storedChunks
          },
          footprintBudgetMiB: null === JI ? -1 : Number((0, pI.j)(JI))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);