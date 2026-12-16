export const id = 318;
export const ids = [318];
export const modules = {
  41358: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => fw,
      f: () => rw,
      h: () => Vw,
      l: () => Jw,
      p: () => Gw,
      q: () => Tw,
      s: () => Rw
    });
    var Fw = Uw(958),
      Dw = Uw(127),
      uw = Uw(868),
      jw = Uw(1002),
      pw = Uw(5915),
      ow = Uw(6826),
      Lw = Uw(1227),
      Kw = Uw(1659),
      tw = Uw(6829),
      ew = Uw(3142),
      Qw = Uw(6842),
      hw = Uw(41367),
      Ew = Uw(41372),
      Zw = Uw(41380);
    const gw = 1048576,
      Ww = 1024 * gw,
      nw = 400 * gw,
      sw = 147456,
      aw = .5,
      Aw = 2048,
      lw = 1.5 * Ww,
      dw = 768 * gw,
      Hw = 560 * gw;

    function qw(ww, Pw) {
      const {
        os: Uw,
        deviceMemory: Fw
      } = ww;
      if (ww.oldIosLowMem) return {
        footprintBytes: Hw,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Uw) switch ((0, jw.f)(ww)) {
        case "ipad_m":
          return {
            footprintBytes: mw(hw.b, Pw), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: dw, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: lw, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: dw, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Fw && Number.isFinite(Fw) && Fw > 0 ? {
        footprintBytes: Fw * Ww * aw,
        basis: `memory-${Fw}`,
        namesLimit: !0
      } : "android" === Uw ? {
        footprintBytes: dw,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: mw(hw.f, Pw),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Mw(ww) {
      var Pw;
      return nw + (0, Ew.i)(null !== (Pw = ww.jsFloor) && void 0 !== Pw ? Pw : null) - Ew.g
    }

    function mw(ww) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw) + ww * sw
    }

    function fw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kw(),
        Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uw.siteUsed;
      if ("android" !== ww.os || "mobileAndroid" === Pw) return !0;
      const {
        footprintBytes: Uw,
        basis: Fw
      } = qw(ww, Mw(ww));
      return "android" === Fw || Uw > 2 * Ww
    }

    function Bw(ww, Pw) {
      const Uw = Math.min(ww, mw(hw.b, Pw));
      return Pw + Math.max(0, Uw - Pw) / 2
    }

    function zw(ww, Pw, Uw) {
      var Dw, uw, jw, ow, Lw;
      let Kw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ew = Mw(ww);
      let {
        footprintBytes: Ew,
        basis: Zw,
        namesLimit: gw
      } = qw(ww, ew);
      Uw && (Ew = Bw(Ew, ew), Zw += "+killed", gw = !0), null !== Pw && mw(Pw, ew) < Ew && (Ew = mw(Pw, ew), Zw += "+learned", gw = !0), Zw += (0, Qw.y)(null !== (Dw = ww.x32) && void 0 !== Dw ? Dw : null) + (0, tw.g)(null !== (uw = ww.lowRam) && void 0 !== uw ? uw : null) + (0, pw.f)(null !== (jw = ww.jsFloor) && void 0 !== jw ? jw : null), "fix" === ww.x32 && mw(Aw, ew) < Ew && (Ew = mw(Aw, ew), gw = !0), Kw && (Ew = Bw(Ew, ew), Zw += "+refused", gw = !0);
      const Ww = function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw;
          const Uw = Math.floor((ww - Pw) / sw);
          return Math.min(hw.b, Math.max(hw.e, Uw))
        }(Ew, ew),
        aw = gw && Ww < hw.b ? Math.min(Ww, hw.c) : Ww,
        lw = (0, hw.i)(aw);
      return {
        footprintBytes: Ew,
        shedFootprintBytes: gw ? Math.max(Ew, mw(aw, ew)) : null,
        chunkCap: aw,
        maxHorizDistance: null !== (ow = null === lw || void 0 === lw ? void 0 : lw.horizontal) && void 0 !== ow ? ow : Fw.h.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Lw = null === lw || void 0 === lw ? void 0 : lw.vertical) && void 0 !== Lw ? Lw : Fw.h.maxChunkVertAddDistance,
        basis: Zw
      }
    }
    let Yw = null,
      Sw = null,
      iw = null;

    function kw() {
      var ww, Pw, Uw;
      return Yw ??= {
        os: (0, Dw.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, jw.j)(),
        oldIosLowMem: (0, ew.m)()
      }, {
        ...Yw,
        x32: null !== (ww = (0, Qw.w)()) && void 0 !== ww ? ww : void 0,
        lowRam: null !== (Pw = (0, tw.d)()) && void 0 !== Pw ? Pw : void 0,
        jsFloor: null !== (Uw = (0, pw.b)()) && void 0 !== Uw ? Uw : void 0
      }
    }

    function xw() {
      return zw(kw(), (0, ow.e)(), (0, Lw.U)("wasm").length > 0, Rw())
    }

    function Gw() {
      return iw ??= (0, Zw.k)(zw(kw(), null, !1, Rw()).chunkCap), iw
    }
    const vw = "wasmMemoryRecord",
      Cw = {
        halvedAt: null,
        reloadSpent: !1
      };

    function yw() {
      let ww = null;
      try {
        var Pw;
        ww = JSON.parse(null !== (Pw = (0, Kw.w)((0, Kw.A)(), vw)) && void 0 !== Pw ? Pw : "null")
      } catch {
        return Cw
      }
      if ("object" !== typeof ww || null === ww) return Cw;
      const {
        halvedAt: Uw,
        reloadSpent: Fw
      } = ww;
      return {
        halvedAt: "number" === typeof Uw && Number.isFinite(Uw) ? Uw : null,
        reloadSpent: !0 === Fw
      }
    }

    function Rw() {
      return null !== yw().halvedAt
    }

    function Ow(ww) {
      const Pw = (0, Kw.A)(),
        Uw = JSON.stringify(ww);
      try {
        null === Pw || void 0 === Pw || Pw.setItem(vw, Uw)
      } catch {
        return !1
      }
      return (0, Kw.w)(Pw, vw) === Uw
    }

    function Tw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Uw = yw();
      return null === Uw.halvedAt ? Ow({
        halvedAt: ww,
        reloadSpent: Pw
      }) ? (iw = null, Sw = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Uw.reloadSpent ? "spent" : Ow({
        ...Uw,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Jw() {
      return Sw ??= xw(), Sw
    }

    function Vw() {
      var ww;
      return (null !== (ww = Sw) && void 0 !== ww ? ww : xw()).basis
    }

    function rw(ww, Pw) {
      return ww.setChunkCap(Pw.chunkCap)
    }
  },
  41372: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      g: () => jw,
      i: () => Kw,
      j: () => Lw
    });
    var Fw = Uw(41112);
    const Dw = 216 * Fw.f,
      uw = 92 * Fw.e,
      jw = 64 * Fw.f,
      pw = 136 * Fw.f,
      ow = 16 * Fw.f;

    function Lw() {
      var ww, Pw;
      return null !== (ww = null === (Pw = performance.memory) || void 0 === Pw ? void 0 : Pw.iW) && void 0 !== ww ? ww : null
    }

    function Kw(ww) {
      return "floor" === ww ? pw : jw
    }
    class tw {
      constructor(ww, Pw) {
        this.budgetBytes = ww, this.reads = Pw, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(ww) {
        var Pw, Uw;
        const Fw = this.reads.storedChunks(),
          jw = this.reads.gpuBytes(),
          pw = Math.max(null !== (Pw = this.reads.jsHeapBytes()) && void 0 !== Pw ? Pw : 0, this.reads.jsHeapFloorBytes),
          ow = Dw + ww + pw + jw + Fw * uw;
        this.estimate = {
          wasmBytes: ww,
          jsHeapBytes: pw,
          gpuBytes: jw,
          storedChunks: Fw,
          totalBytes: ow
        }, this.peak = Math.max(null !== (Uw = this.peak) && void 0 !== Uw ? Uw : 0, ow)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ww,
          budgetBytes: Pw,
          shedAt: Uw
        } = this;
        return !(null === ww || null === Pw || ww.totalBytes < Pw || null !== Uw && ww.totalBytes < Uw + ow) && (this.shedAt = ww.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ww,
          budgetBytes: Pw
        } = this;
        return null === ww ? null : `estimate ${(0,Fw.g)(ww.totalBytes)} MiB of budget ${null===Pw?"none":(0,Fw.g)(Pw)}: wasm ${(0,Fw.g)(ww.wasmBytes)} js ${(0,Fw.g)(ww.jsHeapBytes)} gpu ${(0,Fw.g)(ww.gpuBytes)} chunks ${ww.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ww,
          budgetBytes: Pw
        } = this;
        return {
          ...null === ww ? {} : {
            footprintMiB: Number((0, Fw.g)(ww.totalBytes)),
            footprintJsMiB: Number((0, Fw.g)(ww.jsHeapBytes)),
            gpuMiB: Number((0, Fw.g)(ww.gpuBytes)),
            storedChunks: ww.storedChunks
          },
          footprintBudgetMiB: null === Pw ? -1 : Number((0, Fw.g)(Pw))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);