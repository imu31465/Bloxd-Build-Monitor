export const id = 299;
export const ids = [299];
export const modules = {
  40693: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => mO,
      c: () => rO,
      g: () => PO,
      h: () => CO,
      l: () => qO,
      n: () => aO,
      r: () => YO
    });
    var kO = EO(809),
      LO = EO(92),
      zO = EO(741),
      nO = EO(874),
      dO = EO(5557),
      BO = EO(6356),
      HO = EO(1133),
      QO = EO(1497),
      hO = EO(6359),
      VO = EO(2908),
      tO = EO(6368),
      gO = EO(40699),
      wO = EO(40708),
      bO = EO(40714);
    const DO = 1048576,
      UO = 1024 * DO,
      RO = 400 * DO,
      KO = 147456,
      cO = .5,
      FO = 2048,
      fO = 1.5 * UO,
      GO = 768 * DO,
      ZO = 560 * DO;

    function vO(OO, yO) {
      const {
        os: EO,
        deviceMemory: kO
      } = OO;
      if (OO.oldIosLowMem) return {
        footprintBytes: ZO,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === EO) switch ((0, nO.f)(OO)) {
        case "ipad_m":
          return {
            footprintBytes: pO(gO.c, yO), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: GO, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: fO, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: GO, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof kO && Number.isFinite(kO) && kO > 0 ? {
        footprintBytes: kO * UO * cO,
        basis: `memory-${kO}`,
        namesLimit: !0
      } : "android" === EO ? {
        footprintBytes: GO,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: pO(gO.i, yO),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function JO(OO) {
      var yO;
      return RO + (0, wO.j)(null !== (yO = OO.jsFloor) && void 0 !== yO ? yO : null) - wO.f
    }

    function pO(OO) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO) + OO * KO
    }

    function mO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TO(),
        yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.siteUsed;
      if ("android" !== OO.os || "mobileAndroid" === yO) return !0;
      const {
        footprintBytes: EO,
        basis: kO
      } = vO(OO, JO(OO));
      return "android" === kO || EO > 2 * UO
    }

    function jO(OO, yO) {
      const EO = Math.min(OO, pO(gO.c, yO));
      return yO + Math.max(0, EO - yO) / 2
    }

    function sO(OO, yO, EO) {
      var LO, zO, nO, BO, HO;
      let QO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const VO = JO(OO);
      let {
        footprintBytes: wO,
        basis: bO,
        namesLimit: DO
      } = vO(OO, VO);
      EO && (wO = jO(wO, VO), bO += "+killed", DO = !0), null !== yO && pO(yO, VO) < wO && (wO = pO(yO, VO), bO += "+learned", DO = !0), bO += (0, tO.F)(null !== (LO = OO.x32) && void 0 !== LO ? LO : null) + (0, hO.j)(null !== (zO = OO.lowRam) && void 0 !== zO ? zO : null) + (0, dO.g)(null !== (nO = OO.jsFloor) && void 0 !== nO ? nO : null), "fix" === OO.x32 && pO(FO, VO) < wO && (wO = pO(FO, VO), DO = !0), QO && (wO = jO(wO, VO), bO += "+refused", DO = !0);
      const UO = function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO;
          const EO = Math.floor((OO - yO) / KO);
          return Math.min(gO.c, Math.max(gO.g, EO))
        }(wO, VO),
        cO = DO && UO < gO.c ? Math.min(UO, gO.e) : UO,
        fO = (0, gO.p)(cO);
      return {
        footprintBytes: wO,
        shedFootprintBytes: DO ? Math.max(wO, pO(cO, VO)) : null,
        chunkCap: cO,
        maxHorizDistance: null !== (BO = null === fO || void 0 === fO ? void 0 : fO.horizontal) && void 0 !== BO ? BO : kO.i.maxChunkHorizAddDistance,
        maxVertDistance: null !== (HO = null === fO || void 0 === fO ? void 0 : fO.vertical) && void 0 !== HO ? HO : kO.i.maxChunkVertAddDistance,
        basis: bO
      }
    }
    let oO = null,
      iO = null,
      lO = null;

    function TO() {
      var OO, yO, EO;
      return oO ??= {
        os: (0, LO.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, nO.h)(),
        oldIosLowMem: (0, VO.h)()
      }, {
        ...oO,
        x32: null !== (OO = (0, tO.D)()) && void 0 !== OO ? OO : void 0,
        lowRam: null !== (yO = (0, hO.f)()) && void 0 !== yO ? yO : void 0,
        jsFloor: null !== (EO = (0, dO.d)()) && void 0 !== EO ? EO : void 0
      }
    }

    function uO() {
      return sO(TO(), (0, BO.g)(), (0, HO.R)("wasm").length > 0, YO())
    }

    function qO() {
      return lO ??= (0, bO.h)(sO(TO(), null, !1, YO()).chunkCap), lO
    }
    const xO = "wasmMemoryRecord",
      NO = {
        halvedAt: null,
        reloadSpent: !1
      };

    function IO() {
      let OO = null;
      try {
        var yO;
        OO = JSON.parse(null !== (yO = (0, QO.k)((0, QO.q)(), xO)) && void 0 !== yO ? yO : "null")
      } catch {
        return NO
      }
      if ("object" !== typeof OO || null === OO) return NO;
      const {
        halvedAt: EO,
        reloadSpent: kO
      } = OO;
      return {
        halvedAt: "number" === typeof EO && Number.isFinite(EO) ? EO : null,
        reloadSpent: !0 === kO
      }
    }

    function YO() {
      return null !== IO().halvedAt
    }

    function XO(OO) {
      const yO = (0, QO.q)(),
        EO = JSON.stringify(OO);
      try {
        null === yO || void 0 === yO || yO.setItem(xO, EO)
      } catch {
        return !1
      }
      return (0, QO.k)(yO, xO) === EO
    }

    function aO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const EO = IO();
      return null === EO.halvedAt ? XO({
        halvedAt: OO,
        reloadSpent: yO
      }) ? (lO = null, iO = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : EO.reloadSpent ? "spent" : XO({
        ...EO,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function CO() {
      return iO ??= uO(), iO
    }

    function PO() {
      var OO;
      return (null !== (OO = iO) && void 0 !== OO ? OO : uO()).basis
    }

    function rO(OO, yO) {
      return OO.setChunkCap(yO.chunkCap)
    }
  },
  40708: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      f: () => nO,
      j: () => QO,
      k: () => HO
    });
    var kO = EO(40436);
    const LO = 216 * kO.i,
      zO = 92 * kO.e,
      nO = 64 * kO.i,
      dO = 136 * kO.i,
      BO = 16 * kO.i;

    function HO() {
      var OO, yO;
      return null !== (OO = null === (yO = performance.memory) || void 0 === yO ? void 0 : yO.gR) && void 0 !== OO ? OO : null
    }

    function QO(OO) {
      return "floor" === OO ? dO : nO
    }
    class hO {
      constructor(OO, yO) {
        this.budgetBytes = OO, this.reads = yO, this.estimate = null, this.shedAt = null
      }
      read(OO) {
        var yO;
        const EO = this.reads.storedChunks(),
          kO = this.reads.gpuBytes(),
          nO = Math.max(null !== (yO = this.reads.jsHeapBytes()) && void 0 !== yO ? yO : 0, this.reads.jsHeapFloorBytes),
          dO = LO + OO + nO + kO + EO * zO;
        this.estimate = {
          wasmBytes: OO,
          jsHeapBytes: nO,
          gpuBytes: kO,
          storedChunks: EO,
          totalBytes: dO
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: OO,
          budgetBytes: yO,
          shedAt: EO
        } = this;
        return !(null === OO || null === yO || OO.totalBytes < yO || null !== EO && OO.totalBytes < EO + BO) && (this.shedAt = OO.totalBytes, !0)
      }
      describe() {
        const {
          estimate: OO,
          budgetBytes: yO
        } = this;
        return null === OO ? null : `estimate ${(0,kO.m)(OO.totalBytes)} MiB of budget ${null===yO?"none":(0,kO.m)(yO)}: wasm ${(0,kO.m)(OO.wasmBytes)} js ${(0,kO.m)(OO.jsHeapBytes)} gpu ${(0,kO.m)(OO.gpuBytes)} chunks ${OO.storedChunks}`
      }
      snapshot() {
        const {
          estimate: OO,
          budgetBytes: yO
        } = this;
        return {
          ...null === OO ? {} : {
            footprintMiB: Number((0, kO.m)(OO.totalBytes)),
            footprintJsMiB: Number((0, kO.m)(OO.jsHeapBytes)),
            gpuMiB: Number((0, kO.m)(OO.gpuBytes)),
            storedChunks: OO.storedChunks
          },
          footprintBudgetMiB: null === yO ? -1 : Number((0, kO.m)(yO))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);