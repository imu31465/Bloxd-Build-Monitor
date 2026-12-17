export const id = 322;
export const ids = [322];
export const modules = {
  41428: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => yO,
      f: () => oO,
      g: () => tO,
      i: () => FO,
      l: () => qO,
      p: () => mO,
      r: () => JO
    });
    var TO = MO(861),
      SO = MO(96),
      HO = MO(761),
      IO = MO(915),
      uO = MO(5870),
      kO = MO(6837),
      aO = MO(1170),
      QO = MO(1638),
      LO = MO(6846),
      gO = MO(3099),
      zO = MO(6857),
      EO = MO(41434),
      PO = MO(41442),
      xO = MO(41446);
    const XO = 1048576,
      pO = 1024 * XO,
      wO = 400 * XO,
      CO = 147456,
      ZO = .5,
      KO = 2048,
      UO = 1.5 * pO,
      sO = 768 * XO,
      AO = 560 * XO;

    function RO(OO, DO) {
      const {
        os: MO,
        deviceMemory: TO
      } = OO;
      if (OO.oldIosLowMem) return {
        footprintBytes: AO,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === MO) switch ((0, IO.e)(OO)) {
        case "ipad_m":
          return {
            footprintBytes: eO(EO.d, DO), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: sO, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: UO, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: sO, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof TO && Number.isFinite(TO) && TO > 0 ? {
        footprintBytes: TO * pO * ZO,
        basis: `memory-${TO}`,
        namesLimit: !0
      } : "android" === MO ? {
        footprintBytes: sO,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: eO(EO.k, DO),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function jO(OO) {
      var DO;
      return wO + (0, PO.g)(null !== (DO = OO.jsFloor) && void 0 !== DO ? DO : null) - PO.e
    }

    function eO(OO) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO) + OO * CO
    }

    function yO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lO(),
        DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO.siteUsed;
      if ("android" !== OO.os || "mobileAndroid" === DO) return !0;
      const {
        footprintBytes: MO,
        basis: TO
      } = RO(OO, jO(OO));
      return "android" === TO || MO > 2 * pO
    }

    function iO(OO, DO) {
      const MO = Math.min(OO, eO(EO.d, DO));
      return DO + Math.max(0, MO - DO) / 2
    }

    function YO(OO, DO, MO) {
      var SO, HO, IO, kO, aO;
      let QO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const gO = jO(OO);
      let {
        footprintBytes: PO,
        basis: xO,
        namesLimit: XO
      } = RO(OO, gO);
      MO && (PO = iO(PO, gO), xO += "+killed", XO = !0), null !== DO && eO(DO, gO) < PO && (PO = eO(DO, gO), xO += "+learned", XO = !0), xO += (0, zO.D)(null !== (SO = OO.x32) && void 0 !== SO ? SO : null) + (0, LO.j)(null !== (HO = OO.lowRam) && void 0 !== HO ? HO : null) + (0, uO.g)(null !== (IO = OO.jsFloor) && void 0 !== IO ? IO : null), "fix" === OO.x32 && eO(KO, gO) < PO && (PO = eO(KO, gO), XO = !0), QO && (PO = iO(PO, gO), xO += "+refused", XO = !0);
      const pO = function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO;
          const MO = Math.floor((OO - DO) / CO);
          return Math.min(EO.d, Math.max(EO.h, MO))
        }(PO, gO),
        ZO = XO && pO < EO.d ? Math.min(pO, EO.e) : pO,
        UO = (0, EO.q)(ZO);
      return {
        footprintBytes: PO,
        shedFootprintBytes: XO ? Math.max(PO, eO(ZO, gO)) : null,
        chunkCap: ZO,
        maxHorizDistance: null !== (kO = null === UO || void 0 === UO ? void 0 : UO.horizontal) && void 0 !== kO ? kO : TO.g.maxChunkHorizAddDistance,
        maxVertDistance: null !== (aO = null === UO || void 0 === UO ? void 0 : UO.vertical) && void 0 !== aO ? aO : TO.g.maxChunkVertAddDistance,
        basis: xO
      }
    }
    let WO = null,
      fO = null,
      NO = null;

    function lO() {
      var OO, DO, MO;
      return WO ??= {
        os: (0, SO.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, IO.i)(),
        oldIosLowMem: (0, gO.k)()
      }, {
        ...WO,
        x32: null !== (OO = (0, zO.C)()) && void 0 !== OO ? OO : void 0,
        lowRam: null !== (DO = (0, LO.i)()) && void 0 !== DO ? DO : void 0,
        jsFloor: null !== (MO = (0, uO.c)()) && void 0 !== MO ? MO : void 0
      }
    }

    function dO() {
      return YO(lO(), (0, kO.f)(), (0, aO.X)("wasm").length > 0, JO())
    }

    function qO() {
      return NO ??= (0, xO.g)(YO(lO(), null, !1, JO()).chunkCap), NO
    }
    const hO = "wasmMemoryRecord",
      rO = {
        halvedAt: null,
        reloadSpent: !1
      };

    function cO() {
      let OO = null;
      try {
        var DO;
        OO = JSON.parse(null !== (DO = (0, QO.m)((0, QO.w)(), hO)) && void 0 !== DO ? DO : "null")
      } catch {
        return rO
      }
      if ("object" !== typeof OO || null === OO) return rO;
      const {
        halvedAt: MO,
        reloadSpent: TO
      } = OO;
      return {
        halvedAt: "number" === typeof MO && Number.isFinite(MO) ? MO : null,
        reloadSpent: !0 === TO
      }
    }

    function JO() {
      return null !== cO().halvedAt
    }

    function BO(OO) {
      const DO = (0, QO.w)(),
        MO = JSON.stringify(OO);
      try {
        null === DO || void 0 === DO || DO.setItem(hO, MO)
      } catch {
        return !1
      }
      return (0, QO.m)(DO, hO) === MO
    }

    function mO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const MO = cO();
      return null === MO.halvedAt ? BO({
        halvedAt: OO,
        reloadSpent: DO
      }) ? (NO = null, fO = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : MO.reloadSpent ? "spent" : BO({
        ...MO,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function FO() {
      return fO ??= dO(), fO
    }

    function tO() {
      var OO;
      return (null !== (OO = fO) && void 0 !== OO ? OO : dO()).basis
    }

    function oO(OO, DO) {
      return OO.setChunkCap(DO.chunkCap)
    }
  },
  41442: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => LO,
      e: () => IO,
      g: () => QO,
      i: () => aO
    });
    var TO = MO(41160);
    const SO = 216 * TO.d,
      HO = 92 * TO.c,
      IO = 64 * TO.d,
      uO = 136 * TO.d,
      kO = 16 * TO.d;

    function aO() {
      var OO, DO;
      return null !== (OO = null === (DO = performance.memory) || void 0 === DO ? void 0 : DO.Iw) && void 0 !== OO ? OO : null
    }

    function QO(OO) {
      return "floor" === OO ? uO : IO
    }
    class LO {
      constructor(OO, DO) {
        this.budgetBytes = OO, this.reads = DO, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(OO) {
        var DO, MO;
        const TO = this.reads.storedChunks(),
          IO = this.reads.gpuBytes(),
          uO = Math.max(null !== (DO = this.reads.jsHeapBytes()) && void 0 !== DO ? DO : 0, this.reads.jsHeapFloorBytes),
          kO = SO + OO + uO + IO + TO * HO;
        this.estimate = {
          wasmBytes: OO,
          jsHeapBytes: uO,
          gpuBytes: IO,
          storedChunks: TO,
          totalBytes: kO
        }, this.peak = Math.max(null !== (MO = this.peak) && void 0 !== MO ? MO : 0, kO)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: OO,
          budgetBytes: DO,
          shedAt: MO
        } = this;
        return !(null === OO || null === DO || OO.totalBytes < DO || null !== MO && OO.totalBytes < MO + kO) && (this.shedAt = OO.totalBytes, !0)
      }
      describe() {
        const {
          estimate: OO,
          budgetBytes: DO
        } = this;
        return null === OO ? null : `estimate ${(0,TO.f)(OO.totalBytes)} MiB of budget ${null===DO?"none":(0,TO.f)(DO)}: wasm ${(0,TO.f)(OO.wasmBytes)} js ${(0,TO.f)(OO.jsHeapBytes)} gpu ${(0,TO.f)(OO.gpuBytes)} chunks ${OO.storedChunks}`
      }
      snapshot() {
        const {
          estimate: OO,
          budgetBytes: DO
        } = this;
        return {
          ...null === OO ? {} : {
            footprintMiB: Number((0, TO.f)(OO.totalBytes)),
            footprintJsMiB: Number((0, TO.f)(OO.jsHeapBytes)),
            gpuMiB: Number((0, TO.f)(OO.gpuBytes)),
            storedChunks: OO.storedChunks
          },
          footprintBudgetMiB: null === DO ? -1 : Number((0, TO.f)(DO))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);