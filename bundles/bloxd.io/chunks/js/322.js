export const id = 322;
export const ids = [322];
export const modules = {
  41868: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => EU,
      h: () => bU,
      l: () => sU,
      n: () => kU,
      p: () => VU,
      r: () => mU,
      v: () => QU
    });
    var nU = eU(938),
      FU = eU(113),
      OU = eU(858),
      pU = eU(986),
      KU = eU(6061),
      TU = eU(7003),
      wU = eU(1243),
      qU = eU(1694),
      uU = eU(7007),
      AU = eU(3220),
      lU = eU(7017),
      JU = eU(41872),
      WU = eU(41879),
      aU = eU(41884);
    const zU = 1048576,
      fU = 1024 * zU,
      tU = 400 * zU,
      HU = 147456,
      DU = .5,
      RU = 2048,
      LU = 1.5 * fU,
      SU = 768 * zU,
      cU = 560 * zU;

    function NU(UU, jU) {
      const {
        os: eU,
        deviceMemory: nU
      } = UU;
      if (UU.oldIosLowMem) return {
        footprintBytes: cU,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === eU) switch ((0, pU.g)(UU)) {
        case "ipad_m":
          return {
            footprintBytes: oU(JU.b, jU), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: SU, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: LU, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: SU, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof nU && Number.isFinite(nU) && nU > 0 ? {
        footprintBytes: nU * fU * DU,
        basis: `memory-${nU}`,
        namesLimit: !0
      } : "android" === eU ? {
        footprintBytes: SU,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: oU(JU.k, jU),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function XU(UU) {
      var jU;
      return tU + (0, WU.j)(null !== (jU = UU.jsFloor) && void 0 !== jU ? jU : null) - WU.g
    }

    function oU(UU) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU) + UU * HU
    }

    function EU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GU(),
        jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OU.siteUsed;
      if ("android" !== UU.os || "mobileAndroid" === jU) return !0;
      const {
        footprintBytes: eU,
        basis: nU
      } = NU(UU, XU(UU));
      return "android" === nU || eU > 2 * fU
    }

    function BU(UU, jU) {
      const eU = Math.min(UU, oU(JU.b, jU));
      return jU + Math.max(0, eU - jU) / 2
    }

    function ZU(UU, jU, eU) {
      var FU, OU, pU, TU, wU;
      let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const AU = XU(UU);
      let {
        footprintBytes: WU,
        basis: aU,
        namesLimit: zU
      } = NU(UU, AU);
      eU && (WU = BU(WU, AU), aU += "+killed", zU = !0), null !== jU && oU(jU, AU) < WU && (WU = oU(jU, AU), aU += "+learned", zU = !0), aU += (0, lU.z)(null !== (FU = UU.x32) && void 0 !== FU ? FU : null) + (0, uU.i)(null !== (OU = UU.lowRam) && void 0 !== OU ? OU : null) + (0, KU.f)(null !== (pU = UU.jsFloor) && void 0 !== pU ? pU : null), "fix" === UU.x32 && oU(RU, AU) < WU && (WU = oU(RU, AU), zU = !0), qU && (WU = BU(WU, AU), aU += "+refused", zU = !0);
      const fU = function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU;
          const eU = Math.floor((UU - jU) / HU);
          return Math.min(JU.b, Math.max(JU.h, eU))
        }(WU, AU),
        DU = zU && fU < JU.b ? Math.min(fU, JU.f) : fU,
        LU = (0, JU.q)(DU);
      return {
        footprintBytes: WU,
        shedFootprintBytes: zU ? Math.max(WU, oU(DU, AU)) : null,
        chunkCap: DU,
        maxHorizDistance: null !== (TU = null === LU || void 0 === LU ? void 0 : LU.horizontal) && void 0 !== TU ? TU : nU.g.maxChunkHorizAddDistance,
        maxVertDistance: null !== (wU = null === LU || void 0 === LU ? void 0 : LU.vertical) && void 0 !== wU ? wU : nU.g.maxChunkVertAddDistance,
        basis: aU
      }
    }
    let rU = null,
      YU = null,
      IU = null;

    function GU() {
      var UU, jU, eU;
      return rU ??= {
        os: (0, FU.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, pU.j)(),
        oldIosLowMem: (0, AU.k)()
      }, {
        ...rU,
        x32: null !== (UU = (0, lU.x)()) && void 0 !== UU ? UU : void 0,
        lowRam: null !== (jU = (0, uU.f)()) && void 0 !== jU ? jU : void 0,
        jsFloor: null !== (eU = (0, KU.b)()) && void 0 !== eU ? eU : void 0
      }
    }

    function hU() {
      return ZU(GU(), (0, TU.g)(), (0, wU.T)("wasm").length > 0, QU())
    }

    function VU() {
      return IU ??= (0, aU.i)(ZU(GU(), null, !1, QU()).chunkCap), IU
    }
    const yU = "wasmMemoryRecord",
      iU = {
        halvedAt: null,
        reloadSpent: !1
      };

    function gU() {
      let UU = null;
      try {
        var jU;
        UU = JSON.parse(null !== (jU = (0, qU.p)((0, qU.s)(), yU)) && void 0 !== jU ? jU : "null")
      } catch {
        return iU
      }
      if ("object" !== typeof UU || null === UU) return iU;
      const {
        halvedAt: eU,
        reloadSpent: nU
      } = UU;
      return {
        halvedAt: "number" === typeof eU && Number.isFinite(eU) ? eU : null,
        reloadSpent: !0 === nU
      }
    }

    function QU() {
      return null !== gU().halvedAt
    }

    function CU(UU) {
      const jU = (0, qU.s)(),
        eU = JSON.stringify(UU);
      try {
        null === jU || void 0 === jU || jU.setItem(yU, eU)
      } catch {
        return !1
      }
      return (0, qU.p)(jU, yU) === eU
    }

    function mU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const eU = gU();
      return null === eU.halvedAt ? CU({
        halvedAt: UU,
        reloadSpent: jU
      }) ? (IU = null, YU = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : eU.reloadSpent ? "spent" : CU({
        ...eU,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function kU() {
      return YU ??= hU(), YU
    }

    function sU() {
      var UU;
      return (null !== (UU = YU) && void 0 !== UU ? UU : hU()).basis
    }

    function bU(UU, jU) {
      return UU.setChunkCap(jU.chunkCap)
    }
  },
  41879: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      g: () => pU,
      j: () => qU,
      n: () => wU
    });
    var nU = eU(41587);
    const FU = 216 * nU.g,
      OU = 92 * nU.e,
      pU = 64 * nU.g,
      KU = 136 * nU.g,
      TU = 16 * nU.g;

    function wU() {
      var UU, jU;
      return null !== (UU = null === (jU = performance.memory) || void 0 === jU ? void 0 : jU.pD) && void 0 !== UU ? UU : null
    }

    function qU(UU) {
      return "floor" === UU ? KU : pU
    }
    class uU {
      constructor(UU, jU) {
        this.budgetBytes = UU, this.reads = jU, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(UU) {
        var jU, eU;
        const nU = this.reads.storedChunks(),
          pU = this.reads.gpuBytes(),
          KU = Math.max(null !== (jU = this.reads.jsHeapBytes()) && void 0 !== jU ? jU : 0, this.reads.jsHeapFloorBytes),
          TU = FU + UU + KU + pU + nU * OU;
        this.estimate = {
          wasmBytes: UU,
          jsHeapBytes: KU,
          gpuBytes: pU,
          storedChunks: nU,
          totalBytes: TU
        }, this.peak = Math.max(null !== (eU = this.peak) && void 0 !== eU ? eU : 0, TU)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: UU,
          budgetBytes: jU,
          shedAt: eU
        } = this;
        return !(null === UU || null === jU || UU.totalBytes < jU || null !== eU && UU.totalBytes < eU + TU) && (this.shedAt = UU.totalBytes, !0)
      }
      describe() {
        const {
          estimate: UU,
          budgetBytes: jU
        } = this;
        return null === UU ? null : `estimate ${(0,nU.i)(UU.totalBytes)} MiB of budget ${null===jU?"none":(0,nU.i)(jU)}: wasm ${(0,nU.i)(UU.wasmBytes)} js ${(0,nU.i)(UU.jsHeapBytes)} gpu ${(0,nU.i)(UU.gpuBytes)} chunks ${UU.storedChunks}`
      }
      snapshot() {
        const {
          estimate: UU,
          budgetBytes: jU
        } = this;
        return {
          ...null === UU ? {} : {
            footprintMiB: Number((0, nU.i)(UU.totalBytes)),
            footprintJsMiB: Number((0, nU.i)(UU.jsHeapBytes)),
            gpuMiB: Number((0, nU.i)(UU.gpuBytes)),
            storedChunks: UU.storedChunks
          },
          footprintBudgetMiB: null === jU ? -1 : Number((0, nU.i)(jU))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);