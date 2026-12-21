export const id = 322;
export const ids = [322];
export const modules = {
  41620: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Fk,
      i: () => gk,
      j: () => hk,
      k: () => mk,
      l: () => vk,
      o: () => Pk,
      r: () => sk
    });
    var rk = jk(933),
      Yk = jk(117),
      Qk = jk(835),
      wk = jk(989),
      Tk = jk(5962),
      ck = jk(6863),
      yk = jk(1239),
      Uk = jk(1678),
      Ak = jk(6871),
      Ck = jk(3134),
      Ek = jk(6883),
      Gk = jk(41625),
      Lk = jk(41627),
      Dk = jk(41631);
    const bk = 1048576,
      Bk = 1024 * bk,
      Ik = 400 * bk,
      dk = 147456,
      lk = .5,
      Sk = 2048,
      qk = 1.5 * Bk,
      nk = 768 * bk,
      Kk = 560 * bk;

    function ak(kk, Rk) {
      const {
        os: jk,
        deviceMemory: rk
      } = kk;
      if (kk.oldIosLowMem) return {
        footprintBytes: Kk,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === jk) switch ((0, wk.d)(kk)) {
        case "ipad_m":
          return {
            footprintBytes: zk(Gk.e, Rk), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: nk, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: qk, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: nk, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof rk && Number.isFinite(rk) && rk > 0 ? {
        footprintBytes: rk * Bk * lk,
        basis: `memory-${rk}`,
        namesLimit: !0
      } : "android" === jk ? {
        footprintBytes: nk,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: zk(Gk.o, Rk),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function pk(kk) {
      var Rk;
      return Ik + (0, Lk.j)(null !== (Rk = kk.jsFloor) && void 0 !== Rk ? Rk : null) - Lk.g
    }

    function zk(kk) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik) + kk * dk
    }

    function Fk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jk(),
        Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.siteUsed;
      if ("android" !== kk.os || "mobileAndroid" === Rk) return !0;
      const {
        footprintBytes: jk,
        basis: rk
      } = ak(kk, pk(kk));
      return "android" === rk || jk > 2 * Bk
    }

    function Hk(kk, Rk) {
      const jk = Math.min(kk, zk(Gk.e, Rk));
      return Rk + Math.max(0, jk - Rk) / 2
    }

    function Zk(kk, Rk, jk) {
      var Yk, Qk, wk, ck, yk;
      let Uk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ck = pk(kk);
      let {
        footprintBytes: Lk,
        basis: Dk,
        namesLimit: bk
      } = ak(kk, Ck);
      jk && (Lk = Hk(Lk, Ck), Dk += "+killed", bk = !0), null !== Rk && zk(Rk, Ck) < Lk && (Lk = zk(Rk, Ck), Dk += "+learned", bk = !0), Dk += (0, Ek.D)(null !== (Yk = kk.x32) && void 0 !== Yk ? Yk : null) + (0, Ak.k)(null !== (Qk = kk.lowRam) && void 0 !== Qk ? Qk : null) + (0, Tk.g)(null !== (wk = kk.jsFloor) && void 0 !== wk ? wk : null), "fix" === kk.x32 && zk(Sk, Ck) < Lk && (Lk = zk(Sk, Ck), bk = !0), Uk && (Lk = Hk(Lk, Ck), Dk += "+refused", bk = !0);
      const Bk = function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik;
          const jk = Math.floor((kk - Rk) / dk);
          return Math.min(Gk.e, Math.max(Gk.k, jk))
        }(Lk, Ck),
        lk = bk && Bk < Gk.e ? Math.min(Bk, Gk.i) : Bk,
        qk = (0, Gk.t)(lk);
      return {
        footprintBytes: Lk,
        shedFootprintBytes: bk ? Math.max(Lk, zk(lk, Ck)) : null,
        chunkCap: lk,
        maxHorizDistance: null !== (ck = null === qk || void 0 === qk ? void 0 : qk.horizontal) && void 0 !== ck ? ck : rk.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (yk = null === qk || void 0 === qk ? void 0 : qk.vertical) && void 0 !== yk ? yk : rk.e.maxChunkVertAddDistance,
        basis: Dk
      }
    }
    let tk = null,
      Xk = null,
      xk = null;

    function Jk() {
      var kk, Rk, jk;
      return tk ??= {
        os: (0, Yk.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, wk.h)(),
        oldIosLowMem: (0, Ck.h)()
      }, {
        ...tk,
        x32: null !== (kk = (0, Ek.z)()) && void 0 !== kk ? kk : void 0,
        lowRam: null !== (Rk = (0, Ak.g)()) && void 0 !== Rk ? Rk : void 0,
        jsFloor: null !== (jk = (0, Tk.d)()) && void 0 !== jk ? jk : void 0
      }
    }

    function Nk() {
      return Zk(Jk(), (0, ck.i)(), (0, yk.W)("wasm").length > 0, sk())
    }

    function vk() {
      return xk ??= (0, Dk.l)(Zk(Jk(), null, !1, sk()).chunkCap), xk
    }
    const fk = "wasmMemoryRecord",
      ik = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Vk() {
      let kk = null;
      try {
        var Rk;
        kk = JSON.parse(null !== (Rk = (0, Uk.r)((0, Uk.y)(), fk)) && void 0 !== Rk ? Rk : "null")
      } catch {
        return ik
      }
      if ("object" !== typeof kk || null === kk) return ik;
      const {
        halvedAt: jk,
        reloadSpent: rk
      } = kk;
      return {
        halvedAt: "number" === typeof jk && Number.isFinite(jk) ? jk : null,
        reloadSpent: !0 === rk
      }
    }

    function sk() {
      return null !== Vk().halvedAt
    }

    function uk(kk) {
      const Rk = (0, Uk.y)(),
        jk = JSON.stringify(kk);
      try {
        null === Rk || void 0 === Rk || Rk.setItem(fk, jk)
      } catch {
        return !1
      }
      return (0, Uk.r)(Rk, fk) === jk
    }

    function Pk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const jk = Vk();
      return null === jk.halvedAt ? uk({
        halvedAt: kk,
        reloadSpent: Rk
      }) ? (xk = null, Xk = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : jk.reloadSpent ? "spent" : uk({
        ...jk,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function mk() {
      return Xk ??= Nk(), Xk
    }

    function hk() {
      var kk;
      return (null !== (kk = Xk) && void 0 !== kk ? kk : Nk()).basis
    }

    function gk(kk, Rk) {
      return kk.setChunkCap(Rk.chunkCap)
    }
  },
  41627: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      g: () => wk,
      j: () => Uk,
      m: () => yk
    });
    var rk = jk(41349);
    const Yk = 216 * rk.d,
      Qk = 92 * rk.b,
      wk = 64 * rk.d,
      Tk = 136 * rk.d,
      ck = 16 * rk.d;

    function yk() {
      var kk, Rk;
      return null !== (kk = null === (Rk = performance.memory) || void 0 === Rk ? void 0 : Rk.uB) && void 0 !== kk ? kk : null
    }

    function Uk(kk) {
      return "floor" === kk ? Tk : wk
    }
    class Ak {
      constructor(kk, Rk) {
        this.budgetBytes = kk, this.reads = Rk, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(kk) {
        var Rk, jk;
        const rk = this.reads.storedChunks(),
          wk = this.reads.gpuBytes(),
          Tk = Math.max(null !== (Rk = this.reads.jsHeapBytes()) && void 0 !== Rk ? Rk : 0, this.reads.jsHeapFloorBytes),
          ck = Yk + kk + Tk + wk + rk * Qk;
        this.estimate = {
          wasmBytes: kk,
          jsHeapBytes: Tk,
          gpuBytes: wk,
          storedChunks: rk,
          totalBytes: ck
        }, this.peak = Math.max(null !== (jk = this.peak) && void 0 !== jk ? jk : 0, ck)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: kk,
          budgetBytes: Rk,
          shedAt: jk
        } = this;
        return !(null === kk || null === Rk || kk.totalBytes < Rk || null !== jk && kk.totalBytes < jk + ck) && (this.shedAt = kk.totalBytes, !0)
      }
      describe() {
        const {
          estimate: kk,
          budgetBytes: Rk
        } = this;
        return null === kk ? null : `estimate ${(0,rk.f)(kk.totalBytes)} MiB of budget ${null===Rk?"none":(0,rk.f)(Rk)}: wasm ${(0,rk.f)(kk.wasmBytes)} js ${(0,rk.f)(kk.jsHeapBytes)} gpu ${(0,rk.f)(kk.gpuBytes)} chunks ${kk.storedChunks}`
      }
      snapshot() {
        const {
          estimate: kk,
          budgetBytes: Rk
        } = this;
        return {
          ...null === kk ? {} : {
            footprintMiB: Number((0, rk.f)(kk.totalBytes)),
            footprintJsMiB: Number((0, rk.f)(kk.jsHeapBytes)),
            gpuMiB: Number((0, rk.f)(kk.gpuBytes)),
            storedChunks: kk.storedChunks
          },
          footprintBudgetMiB: null === Rk ? -1 : Number((0, rk.f)(Rk))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);