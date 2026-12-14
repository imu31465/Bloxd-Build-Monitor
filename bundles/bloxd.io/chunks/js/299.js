export const id = 299;
export const ids = [299];
export const modules = {
  41041: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => wY,
      g: () => XY,
      j: () => aY,
      l: () => MY,
      n: () => tY,
      o: () => nY,
      s: () => IY
    });
    var lY = bY(912),
      HY = bY(105),
      vY = bY(802),
      qY = bY(991),
      BY = bY(5674),
      VY = bY(6531),
      yY = bY(1254),
      pY = bY(1651),
      ZY = bY(6534),
      fY = bY(2993),
      CY = bY(6546),
      oY = bY(41043),
      FY = bY(41045),
      xY = bY(41053);
    const KY = 1048576,
      eY = 1024 * KY,
      DY = 400 * KY,
      GY = 147456,
      AY = .5,
      LY = 2048,
      mY = 1.5 * eY,
      PY = 768 * KY,
      rY = 560 * KY;

    function jY(YY, QY) {
      const {
        os: bY,
        deviceMemory: lY
      } = YY;
      if (YY.oldIosLowMem) return {
        footprintBytes: rY,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === bY) switch ((0, qY.d)(YY)) {
        case "ipad_m":
          return {
            footprintBytes: hY(oY.c, QY), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: PY, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: mY, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: PY, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof lY && Number.isFinite(lY) && lY > 0 ? {
        footprintBytes: lY * eY * AY,
        basis: `memory-${lY}`,
        namesLimit: !0
      } : "android" === bY ? {
        footprintBytes: PY,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: hY(oY.m, QY),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function cY(YY) {
      var QY;
      return DY + (0, FY.h)(null !== (QY = YY.jsFloor) && void 0 !== QY ? QY : null) - FY.f
    }

    function hY(YY) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DY) + YY * GY
    }

    function wY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OY(),
        QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vY.siteUsed;
      if ("android" !== YY.os || "mobileAndroid" === QY) return !0;
      const {
        footprintBytes: bY,
        basis: lY
      } = jY(YY, cY(YY));
      return "android" === lY || bY > 2 * eY
    }

    function dY(YY, QY) {
      const bY = Math.min(YY, hY(oY.c, QY));
      return QY + Math.max(0, bY - QY) / 2
    }

    function gY(YY, QY, bY) {
      var HY, vY, qY, VY, yY;
      let pY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fY = cY(YY);
      let {
        footprintBytes: FY,
        basis: xY,
        namesLimit: KY
      } = jY(YY, fY);
      bY && (FY = dY(FY, fY), xY += "+killed", KY = !0), null !== QY && hY(QY, fY) < FY && (FY = hY(QY, fY), xY += "+learned", KY = !0), xY += (0, CY.F)(null !== (HY = YY.x32) && void 0 !== HY ? HY : null) + (0, ZY.g)(null !== (vY = YY.lowRam) && void 0 !== vY ? vY : null) + (0, BY.h)(null !== (qY = YY.jsFloor) && void 0 !== qY ? qY : null), "fix" === YY.x32 && hY(LY, fY) < FY && (FY = hY(LY, fY), KY = !0), pY && (FY = dY(FY, fY), xY += "+refused", KY = !0);
      const eY = function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DY;
          const bY = Math.floor((YY - QY) / GY);
          return Math.min(oY.c, Math.max(oY.k, bY))
        }(FY, fY),
        AY = KY && eY < oY.c ? Math.min(eY, oY.g) : eY,
        mY = (0, oY.o)(AY);
      return {
        footprintBytes: FY,
        shedFootprintBytes: KY ? Math.max(FY, hY(AY, fY)) : null,
        chunkCap: AY,
        maxHorizDistance: null !== (VY = null === mY || void 0 === mY ? void 0 : mY.horizontal) && void 0 !== VY ? VY : lY.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (yY = null === mY || void 0 === mY ? void 0 : mY.vertical) && void 0 !== yY ? yY : lY.f.maxChunkVertAddDistance,
        basis: xY
      }
    }
    let zY = null,
      iY = null,
      uY = null;

    function OY() {
      var YY, QY, bY;
      return zY ??= {
        os: (0, HY.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, qY.h)(),
        oldIosLowMem: (0, fY.h)()
      }, {
        ...zY,
        x32: null !== (YY = (0, CY.C)()) && void 0 !== YY ? YY : void 0,
        lowRam: null !== (QY = (0, ZY.f)()) && void 0 !== QY ? QY : void 0,
        jsFloor: null !== (bY = (0, BY.e)()) && void 0 !== bY ? bY : void 0
      }
    }

    function WY() {
      return gY(OY(), (0, VY.c)(), (0, yY.W)("wasm").length > 0, IY())
    }

    function tY() {
      return uY ??= (0, xY.h)(gY(OY(), null, !1, IY()).chunkCap), uY
    }
    const EY = "wasmMemoryRecord",
      UY = {
        halvedAt: null,
        reloadSpent: !1
      };

    function NY() {
      let YY = null;
      try {
        var QY;
        YY = JSON.parse(null !== (QY = (0, pY.n)((0, pY.y)(), EY)) && void 0 !== QY ? QY : "null")
      } catch {
        return UY
      }
      if ("object" !== typeof YY || null === YY) return UY;
      const {
        halvedAt: bY,
        reloadSpent: lY
      } = YY;
      return {
        halvedAt: "number" === typeof bY && Number.isFinite(bY) ? bY : null,
        reloadSpent: !0 === lY
      }
    }

    function IY() {
      return null !== NY().halvedAt
    }

    function sY(YY) {
      const QY = (0, pY.y)(),
        bY = JSON.stringify(YY);
      try {
        null === QY || void 0 === QY || QY.setItem(EY, bY)
      } catch {
        return !1
      }
      return (0, pY.n)(QY, EY) === bY
    }

    function nY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const bY = NY();
      return null === bY.halvedAt ? sY({
        halvedAt: YY,
        reloadSpent: QY
      }) ? (uY = null, iY = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : bY.reloadSpent ? "spent" : sY({
        ...bY,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function MY() {
      return iY ??= WY(), iY
    }

    function aY() {
      var YY;
      return (null !== (YY = iY) && void 0 !== YY ? YY : WY()).basis
    }

    function XY(YY, QY) {
      return YY.setChunkCap(QY.chunkCap)
    }
  },
  41045: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      f: () => qY,
      h: () => pY,
      l: () => yY
    });
    var lY = bY(40804);
    const HY = 216 * lY.e,
      vY = 92 * lY.c,
      qY = 64 * lY.e,
      BY = 136 * lY.e,
      VY = 16 * lY.e;

    function yY() {
      var YY, QY;
      return null !== (YY = null === (QY = performance.memory) || void 0 === QY ? void 0 : QY.NK) && void 0 !== YY ? YY : null
    }

    function pY(YY) {
      return "floor" === YY ? BY : qY
    }
    class ZY {
      constructor(YY, QY) {
        this.budgetBytes = YY, this.reads = QY, this.estimate = null, this.shedAt = null
      }
      read(YY) {
        var QY;
        const bY = this.reads.storedChunks(),
          lY = this.reads.gpuBytes(),
          qY = Math.max(null !== (QY = this.reads.jsHeapBytes()) && void 0 !== QY ? QY : 0, this.reads.jsHeapFloorBytes),
          BY = HY + YY + qY + lY + bY * vY;
        this.estimate = {
          wasmBytes: YY,
          jsHeapBytes: qY,
          gpuBytes: lY,
          storedChunks: bY,
          totalBytes: BY
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: YY,
          budgetBytes: QY,
          shedAt: bY
        } = this;
        return !(null === YY || null === QY || YY.totalBytes < QY || null !== bY && YY.totalBytes < bY + VY) && (this.shedAt = YY.totalBytes, !0)
      }
      describe() {
        const {
          estimate: YY,
          budgetBytes: QY
        } = this;
        return null === YY ? null : `estimate ${(0,lY.f)(YY.totalBytes)} MiB of budget ${null===QY?"none":(0,lY.f)(QY)}: wasm ${(0,lY.f)(YY.wasmBytes)} js ${(0,lY.f)(YY.jsHeapBytes)} gpu ${(0,lY.f)(YY.gpuBytes)} chunks ${YY.storedChunks}`
      }
      snapshot() {
        const {
          estimate: YY,
          budgetBytes: QY
        } = this;
        return {
          ...null === YY ? {} : {
            footprintMiB: Number((0, lY.f)(YY.totalBytes)),
            footprintJsMiB: Number((0, lY.f)(YY.jsHeapBytes)),
            gpuMiB: Number((0, lY.f)(YY.gpuBytes)),
            storedChunks: YY.storedChunks
          },
          footprintBudgetMiB: null === QY ? -1 : Number((0, lY.f)(QY))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);