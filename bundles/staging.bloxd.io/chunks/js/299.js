export const id = 299;
export const ids = [299];
export const modules = {
  40831: (pp, op, gp) => {
    gp.d(op, {
      d: () => Lp,
      g: () => tp,
      j: () => hp,
      m: () => Ep,
      p: () => Gp,
      t: () => Qp,
      v: () => Yp
    });
    var Zp = gp(937),
      Tp = gp(106),
      zp = gp(848),
      Op = gp(1008),
      Dp = gp(5778),
      ap = gp(6543),
      Bp = gp(1259),
      Ip = gp(1697),
      lp = gp(6546),
      bp = gp(3084),
      jp = gp(6558),
      qp = gp(40835),
      Cp = gp(40839),
      ip = gp(40843);
    const Up = 1048576,
      rp = 1024 * Up,
      dp = 400 * Up,
      Vp = 147456,
      vp = .5,
      Sp = 2048,
      Rp = 1.5 * rp,
      Fp = 768 * Up,
      Ap = 560 * Up;

    function yp(pp, op) {
      const {
        os: gp,
        deviceMemory: Zp
      } = pp;
      if (pp.oldIosLowMem) return {
        footprintBytes: Ap,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === gp) switch ((0, Op.f)(pp)) {
        case "ipad_m":
          return {
            footprintBytes: Jp(qp.e, op), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Fp, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Rp, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Fp, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Zp && Number.isFinite(Zp) && Zp > 0 ? {
        footprintBytes: Zp * rp * vp,
        basis: `memory-${Zp}`,
        namesLimit: !0
      } : "android" === gp ? {
        footprintBytes: Fp,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Jp(qp.h, op),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function sp(pp) {
      var op;
      return dp + (0, Cp.h)(null !== (op = pp.jsFloor) && void 0 !== op ? op : null) - Cp.d
    }

    function Jp(pp) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp) + pp * Vp
    }

    function Lp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wp(),
        op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.siteUsed;
      if ("android" !== pp.os || "mobileAndroid" === op) return !0;
      const {
        footprintBytes: gp,
        basis: Zp
      } = yp(pp, sp(pp));
      return "android" === Zp || gp > 2 * rp
    }

    function kp(pp, op) {
      const gp = Math.min(pp, Jp(qp.e, op));
      return op + Math.max(0, gp - op) / 2
    }

    function Mp(pp, op, gp) {
      var Tp, zp, Op, ap, Bp;
      let Ip = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const bp = sp(pp);
      let {
        footprintBytes: Cp,
        basis: ip,
        namesLimit: Up
      } = yp(pp, bp);
      gp && (Cp = kp(Cp, bp), ip += "+killed", Up = !0), null !== op && Jp(op, bp) < Cp && (Cp = Jp(op, bp), ip += "+learned", Up = !0), ip += (0, jp.A)(null !== (Tp = pp.x32) && void 0 !== Tp ? Tp : null) + (0, lp.m)(null !== (zp = pp.lowRam) && void 0 !== zp ? zp : null) + (0, Dp.e)(null !== (Op = pp.jsFloor) && void 0 !== Op ? Op : null), "fix" === pp.x32 && Jp(Sp, bp) < Cp && (Cp = Jp(Sp, bp), Up = !0), Ip && (Cp = kp(Cp, bp), ip += "+refused", Up = !0);
      const rp = function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp;
          const gp = Math.floor((pp - op) / Vp);
          return Math.min(qp.e, Math.max(qp.g, gp))
        }(Cp, bp),
        vp = Up && rp < qp.e ? Math.min(rp, qp.f) : rp,
        Rp = (0, qp.m)(vp);
      return {
        footprintBytes: Cp,
        shedFootprintBytes: Up ? Math.max(Cp, Jp(vp, bp)) : null,
        chunkCap: vp,
        maxHorizDistance: null !== (ap = null === Rp || void 0 === Rp ? void 0 : Rp.horizontal) && void 0 !== ap ? ap : Zp.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Bp = null === Rp || void 0 === Rp ? void 0 : Rp.vertical) && void 0 !== Bp ? Bp : Zp.e.maxChunkVertAddDistance,
        basis: ip
      }
    }
    let np = null,
      Xp = null,
      mp = null;

    function Wp() {
      var pp, op, gp;
      return np ??= {
        os: (0, Tp.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Op.j)(),
        oldIosLowMem: (0, bp.i)()
      }, {
        ...np,
        x32: null !== (pp = (0, jp.z)()) && void 0 !== pp ? pp : void 0,
        lowRam: null !== (op = (0, lp.i)()) && void 0 !== op ? op : void 0,
        jsFloor: null !== (gp = (0, Dp.c)()) && void 0 !== gp ? gp : void 0
      }
    }

    function cp() {
      return Mp(Wp(), (0, ap.g)(), (0, Bp.V)("wasm").length > 0, Yp())
    }

    function Gp() {
      return mp ??= (0, ip.n)(Mp(Wp(), null, !1, Yp()).chunkCap), mp
    }
    const wp = "wasmMemoryRecord",
      Pp = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Hp() {
      let pp = null;
      try {
        var op;
        pp = JSON.parse(null !== (op = (0, Ip.k)((0, Ip.p)(), wp)) && void 0 !== op ? op : "null")
      } catch {
        return Pp
      }
      if ("object" !== typeof pp || null === pp) return Pp;
      const {
        halvedAt: gp,
        reloadSpent: Zp
      } = pp;
      return {
        halvedAt: "number" === typeof gp && Number.isFinite(gp) ? gp : null,
        reloadSpent: !0 === Zp
      }
    }

    function Yp() {
      return null !== Hp().halvedAt
    }

    function xp(pp) {
      const op = (0, Ip.p)(),
        gp = JSON.stringify(pp);
      try {
        null === op || void 0 === op || op.setItem(wp, gp)
      } catch {
        return !1
      }
      return (0, Ip.k)(op, wp) === gp
    }

    function Qp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const gp = Hp();
      return null === gp.halvedAt ? xp({
        halvedAt: pp,
        reloadSpent: op
      }) ? (mp = null, Xp = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : gp.reloadSpent ? "spent" : xp({
        ...gp,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Ep() {
      return Xp ??= cp(), Xp
    }

    function hp() {
      var pp;
      return (null !== (pp = Xp) && void 0 !== pp ? pp : cp()).basis
    }

    function tp(pp, op) {
      return pp.setChunkCap(op.chunkCap)
    }
  },
  40839: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      d: () => Op,
      h: () => Ip,
      j: () => Bp
    });
    var Zp = gp(40561);
    const Tp = 216 * Zp.f,
      zp = 92 * Zp.c,
      Op = 64 * Zp.f,
      Dp = 136 * Zp.f,
      ap = 16 * Zp.f;

    function Bp() {
      var pp, op;
      return null !== (pp = null === (op = performance.memory) || void 0 === op ? void 0 : op.cV) && void 0 !== pp ? pp : null
    }

    function Ip(pp) {
      return "floor" === pp ? Dp : Op
    }
    class lp {
      constructor(pp, op) {
        this.budgetBytes = pp, this.reads = op, this.estimate = null, this.shedAt = null
      }
      read(pp) {
        var op;
        const gp = this.reads.storedChunks(),
          Zp = this.reads.gpuBytes(),
          Op = Math.max(null !== (op = this.reads.jsHeapBytes()) && void 0 !== op ? op : 0, this.reads.jsHeapFloorBytes),
          Dp = Tp + pp + Op + Zp + gp * zp;
        this.estimate = {
          wasmBytes: pp,
          jsHeapBytes: Op,
          gpuBytes: Zp,
          storedChunks: gp,
          totalBytes: Dp
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: pp,
          budgetBytes: op,
          shedAt: gp
        } = this;
        return !(null === pp || null === op || pp.totalBytes < op || null !== gp && pp.totalBytes < gp + ap) && (this.shedAt = pp.totalBytes, !0)
      }
      describe() {
        const {
          estimate: pp,
          budgetBytes: op
        } = this;
        return null === pp ? null : `estimate ${(0,Zp.j)(pp.totalBytes)} MiB of budget ${null===op?"none":(0,Zp.j)(op)}: wasm ${(0,Zp.j)(pp.wasmBytes)} js ${(0,Zp.j)(pp.jsHeapBytes)} gpu ${(0,Zp.j)(pp.gpuBytes)} chunks ${pp.storedChunks}`
      }
      snapshot() {
        const {
          estimate: pp,
          budgetBytes: op
        } = this;
        return {
          ...null === pp ? {} : {
            footprintMiB: Number((0, Zp.j)(pp.totalBytes)),
            footprintJsMiB: Number((0, Zp.j)(pp.jsHeapBytes)),
            gpuMiB: Number((0, Zp.j)(pp.gpuBytes)),
            storedChunks: pp.storedChunks
          },
          footprintBudgetMiB: null === op ? -1 : Number((0, Zp.j)(op))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);