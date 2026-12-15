export const id = 312;
export const ids = [312];
export const modules = {
  41450: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => bD,
      h: () => OD,
      k: () => lD,
      m: () => PD,
      o: () => ND,
      p: () => vD,
      r: () => oD
    });
    var kD = FD(870),
      sD = FD(105),
      UD = FD(791),
      xD = FD(938),
      dD = FD(5759),
      uD = FD(6612),
      pD = FD(1183),
      zD = FD(1600),
      jD = FD(6615),
      tD = FD(3138),
      eD = FD(6623),
      yD = FD(41453),
      hD = FD(41458),
      rD = FD(41463);
    const GD = 1048576,
      BD = 1024 * GD,
      LD = 400 * GD,
      SD = 147456,
      fD = .5,
      nD = 2048,
      qD = 1.5 * BD,
      ID = 768 * GD,
      cD = 560 * GD;

    function CD(DD, JD) {
      const {
        os: FD,
        deviceMemory: kD
      } = DD;
      if (DD.oldIosLowMem) return {
        footprintBytes: cD,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === FD) switch ((0, xD.f)(DD)) {
        case "ipad_m":
          return {
            footprintBytes: VD(yD.c, JD), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: ID, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: qD, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: ID, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof kD && Number.isFinite(kD) && kD > 0 ? {
        footprintBytes: kD * BD * fD,
        basis: `memory-${kD}`,
        namesLimit: !0
      } : "android" === FD ? {
        footprintBytes: ID,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: VD(yD.l, JD),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function ZD(DD) {
      var JD;
      return LD + (0, hD.i)(null !== (JD = DD.jsFloor) && void 0 !== JD ? JD : null) - hD.e
    }

    function VD(DD) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD) + DD * SD
    }

    function bD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YD(),
        JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.siteUsed;
      if ("android" !== DD.os || "mobileAndroid" === JD) return !0;
      const {
        footprintBytes: FD,
        basis: kD
      } = CD(DD, ZD(DD));
      return "android" === kD || FD > 2 * BD
    }

    function TD(DD, JD) {
      const FD = Math.min(DD, VD(yD.c, JD));
      return JD + Math.max(0, FD - JD) / 2
    }

    function iD(DD, JD, FD) {
      var sD, UD, xD, uD, pD;
      let zD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const tD = ZD(DD);
      let {
        footprintBytes: hD,
        basis: rD,
        namesLimit: GD
      } = CD(DD, tD);
      FD && (hD = TD(hD, tD), rD += "+killed", GD = !0), null !== JD && VD(JD, tD) < hD && (hD = VD(JD, tD), rD += "+learned", GD = !0), rD += (0, eD.A)(null !== (sD = DD.x32) && void 0 !== sD ? sD : null) + (0, jD.d)(null !== (UD = DD.lowRam) && void 0 !== UD ? UD : null) + (0, dD.g)(null !== (xD = DD.jsFloor) && void 0 !== xD ? xD : null), "fix" === DD.x32 && VD(nD, tD) < hD && (hD = VD(nD, tD), GD = !0), zD && (hD = TD(hD, tD), rD += "+refused", GD = !0);
      const BD = function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD;
          const FD = Math.floor((DD - JD) / SD);
          return Math.min(yD.c, Math.max(yD.i, FD))
        }(hD, tD),
        fD = GD && BD < yD.c ? Math.min(BD, yD.e) : BD,
        qD = (0, yD.r)(fD);
      return {
        footprintBytes: hD,
        shedFootprintBytes: GD ? Math.max(hD, VD(fD, tD)) : null,
        chunkCap: fD,
        maxHorizDistance: null !== (uD = null === qD || void 0 === qD ? void 0 : qD.horizontal) && void 0 !== uD ? uD : kD.g.maxChunkHorizAddDistance,
        maxVertDistance: null !== (pD = null === qD || void 0 === qD ? void 0 : qD.vertical) && void 0 !== pD ? pD : kD.g.maxChunkVertAddDistance,
        basis: rD
      }
    }
    let mD = null,
      KD = null,
      ED = null;

    function YD() {
      var DD, JD, FD;
      return mD ??= {
        os: (0, sD.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, xD.g)(),
        oldIosLowMem: (0, tD.k)()
      }, {
        ...mD,
        x32: null !== (DD = (0, eD.z)()) && void 0 !== DD ? DD : void 0,
        lowRam: null !== (JD = (0, jD.c)()) && void 0 !== JD ? JD : void 0,
        jsFloor: null !== (FD = (0, dD.d)()) && void 0 !== FD ? FD : void 0
      }
    }

    function MD() {
      return iD(YD(), (0, uD.f)(), (0, pD.P)("wasm").length > 0, oD())
    }

    function ND() {
      return ED ??= (0, rD.m)(iD(YD(), null, !1, oD()).chunkCap), ED
    }
    const aD = "wasmMemoryRecord",
      RD = {
        halvedAt: null,
        reloadSpent: !1
      };

    function HD() {
      let DD = null;
      try {
        var JD;
        DD = JSON.parse(null !== (JD = (0, zD.j)((0, zD.n)(), aD)) && void 0 !== JD ? JD : "null")
      } catch {
        return RD
      }
      if ("object" !== typeof DD || null === DD) return RD;
      const {
        halvedAt: FD,
        reloadSpent: kD
      } = DD;
      return {
        halvedAt: "number" === typeof FD && Number.isFinite(FD) ? FD : null,
        reloadSpent: !0 === kD
      }
    }

    function oD() {
      return null !== HD().halvedAt
    }

    function gD(DD) {
      const JD = (0, zD.n)(),
        FD = JSON.stringify(DD);
      try {
        null === JD || void 0 === JD || JD.setItem(aD, FD)
      } catch {
        return !1
      }
      return (0, zD.j)(JD, aD) === FD
    }

    function vD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const FD = HD();
      return null === FD.halvedAt ? gD({
        halvedAt: DD,
        reloadSpent: JD
      }) ? (ED = null, KD = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : FD.reloadSpent ? "spent" : gD({
        ...FD,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function PD() {
      return KD ??= MD(), KD
    }

    function lD() {
      var DD;
      return (null !== (DD = KD) && void 0 !== DD ? DD : MD()).basis
    }

    function OD(DD, JD) {
      return DD.setChunkCap(JD.chunkCap)
    }
  },
  41458: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      e: () => xD,
      i: () => zD,
      j: () => pD
    });
    var kD = FD(41153);
    const sD = 216 * kD.f,
      UD = 92 * kD.c,
      xD = 64 * kD.f,
      dD = 136 * kD.f,
      uD = 16 * kD.f;

    function pD() {
      var DD, JD;
      return null !== (DD = null === (JD = performance.memory) || void 0 === JD ? void 0 : JD.uB) && void 0 !== DD ? DD : null
    }

    function zD(DD) {
      return "floor" === DD ? dD : xD
    }
    class jD {
      constructor(DD, JD) {
        this.budgetBytes = DD, this.reads = JD, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(DD) {
        var JD, FD;
        const kD = this.reads.storedChunks(),
          xD = this.reads.gpuBytes(),
          dD = Math.max(null !== (JD = this.reads.jsHeapBytes()) && void 0 !== JD ? JD : 0, this.reads.jsHeapFloorBytes),
          uD = sD + DD + dD + xD + kD * UD;
        this.estimate = {
          wasmBytes: DD,
          jsHeapBytes: dD,
          gpuBytes: xD,
          storedChunks: kD,
          totalBytes: uD
        }, this.peak = Math.max(null !== (FD = this.peak) && void 0 !== FD ? FD : 0, uD)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: DD,
          budgetBytes: JD,
          shedAt: FD
        } = this;
        return !(null === DD || null === JD || DD.totalBytes < JD || null !== FD && DD.totalBytes < FD + uD) && (this.shedAt = DD.totalBytes, !0)
      }
      describe() {
        const {
          estimate: DD,
          budgetBytes: JD
        } = this;
        return null === DD ? null : `estimate ${(0,kD.i)(DD.totalBytes)} MiB of budget ${null===JD?"none":(0,kD.i)(JD)}: wasm ${(0,kD.i)(DD.wasmBytes)} js ${(0,kD.i)(DD.jsHeapBytes)} gpu ${(0,kD.i)(DD.gpuBytes)} chunks ${DD.storedChunks}`
      }
      snapshot() {
        const {
          estimate: DD,
          budgetBytes: JD
        } = this;
        return {
          ...null === DD ? {} : {
            footprintMiB: Number((0, kD.i)(DD.totalBytes)),
            footprintJsMiB: Number((0, kD.i)(DD.jsHeapBytes)),
            gpuMiB: Number((0, kD.i)(DD.gpuBytes)),
            storedChunks: DD.storedChunks
          },
          footprintBudgetMiB: null === JD ? -1 : Number((0, kD.i)(JD))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);