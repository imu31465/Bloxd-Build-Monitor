export const id = 305;
export const ids = [305];
export const modules = {
  42255: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk,
      j: () => Tk
    });
    const Xk = 1024,
      Sk = 1024 * Xk;

    function Tk(kk) {
      return (kk / Sk).toFixed(1)
    }
  },
  42488: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => qk,
      e: () => Ok,
      f: () => mk,
      i: () => vk,
      l: () => Dk,
      n: () => Hk,
      o: () => tk
    });
    var Xk = Ck(900),
      Sk = Ck(116),
      Tk = Ck(814),
      wk = Ck(959),
      ik = Ck(6544),
      Gk = Ck(7549),
      Vk = Ck(1218),
      Yk = Ck(1653),
      dk = Ck(7556),
      uk = Ck(3296),
      Kk = Ck(7563),
      Qk = Ck(42493),
      Jk = Ck(42502),
      Pk = Ck(42508);
    const xk = 1048576,
      ck = 1024 * xk,
      Ak = 400 * xk,
      yk = 147456,
      Uk = .5,
      Rk = 2048,
      lk = 1.5 * ck,
      pk = 768 * xk,
      nk = 560 * xk;

    function fk(kk, ek) {
      const {
        os: Ck,
        deviceMemory: Xk
      } = kk;
      if (kk.oldIosLowMem) return {
        footprintBytes: nk,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Ck) switch ((0, wk.f)(kk)) {
        case "ipad_m":
          return {
            footprintBytes: ak(Qk.d, ek), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: pk, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: lk, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: pk, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Xk && Number.isFinite(Xk) && Xk > 0 ? {
        footprintBytes: Xk * ck * Uk,
        basis: `memory-${Xk}`,
        namesLimit: !0
      } : "android" === Ck ? {
        footprintBytes: pk,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: ak(Qk.n, ek),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Zk(kk) {
      var ek;
      return Ak + (0, Jk.j)(null !== (ek = kk.jsFloor) && void 0 !== ek ? ek : null) - Jk.g
    }

    function ak(kk) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ak) + kk * yk
    }

    function qk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zk(),
        ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.siteUsed;
      if ("android" !== kk.os || "mobileAndroid" === ek) return !0;
      const {
        footprintBytes: Ck,
        basis: Xk
      } = fk(kk, Zk(kk));
      return "android" === Xk || Ck > 2 * ck
    }

    function bk(kk, ek) {
      const Ck = Math.min(kk, ak(Qk.d, ek));
      return ek + Math.max(0, Ck - ek) / 2
    }

    function rk(kk, ek, Ck) {
      var Sk, Tk, wk, Gk, Vk;
      let Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const uk = Zk(kk);
      let {
        footprintBytes: Jk,
        basis: Pk,
        namesLimit: xk
      } = fk(kk, uk);
      Ck && (Jk = bk(Jk, uk), Pk += "+killed", xk = !0), null !== ek && ak(ek, uk) < Jk && (Jk = ak(ek, uk), Pk += "+learned", xk = !0), Pk += (0, Kk.x)(null !== (Sk = kk.x32) && void 0 !== Sk ? Sk : null) + (0, dk.k)(null !== (Tk = kk.lowRam) && void 0 !== Tk ? Tk : null) + (0, ik.f)(null !== (wk = kk.jsFloor) && void 0 !== wk ? wk : null), "fix" === kk.x32 && ak(Rk, uk) < Jk && (Jk = ak(Rk, uk), xk = !0), Yk && (Jk = bk(Jk, uk), Pk += "+refused", xk = !0);
      const ck = function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ak;
          const Ck = Math.floor((kk - ek) / yk);
          return Math.min(Qk.d, Math.max(Qk.j, Ck))
        }(Jk, uk),
        Uk = xk && ck < Qk.d ? Math.min(ck, Qk.h) : ck,
        lk = (0, Qk.u)(Uk);
      return {
        footprintBytes: Jk,
        shedFootprintBytes: xk ? Math.max(Jk, ak(Uk, uk)) : null,
        chunkCap: Uk,
        maxHorizDistance: null !== (Gk = null === lk || void 0 === lk ? void 0 : lk.horizontal) && void 0 !== Gk ? Gk : Xk.k.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Vk = null === lk || void 0 === lk ? void 0 : lk.vertical) && void 0 !== Vk ? Vk : Xk.k.maxChunkVertAddDistance,
        basis: Pk
      }
    }
    let Mk = null,
      jk = null,
      Lk = null;

    function zk() {
      var kk, ek, Ck;
      return Mk ??= {
        os: (0, Sk.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, wk.j)(),
        oldIosLowMem: (0, uk.f)()
      }, {
        ...Mk,
        x32: null !== (kk = (0, Kk.v)()) && void 0 !== kk ? kk : void 0,
        lowRam: null !== (ek = (0, dk.h)()) && void 0 !== ek ? ek : void 0,
        jsFloor: null !== (Ck = (0, ik.b)()) && void 0 !== Ck ? Ck : void 0
      }
    }

    function hk() {
      return rk(zk(), (0, Gk.e)(), (0, Vk.W)("wasm").length > 0, tk())
    }

    function Dk() {
      return Lk ??= (0, Pk.j)(rk(zk(), null, !1, tk()).chunkCap), Lk
    }
    const Ek = "wasmMemoryRecord",
      sk = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Ik() {
      let kk = null;
      try {
        var ek;
        kk = JSON.parse(null !== (ek = (0, Yk.o)((0, Yk.z)(), Ek)) && void 0 !== ek ? ek : "null")
      } catch {
        return sk
      }
      if ("object" !== typeof kk || null === kk) return sk;
      const {
        halvedAt: Ck,
        reloadSpent: Xk
      } = kk;
      return {
        halvedAt: "number" === typeof Ck && Number.isFinite(Ck) ? Ck : null,
        reloadSpent: !0 === Xk
      }
    }

    function tk() {
      return null !== Ik().halvedAt
    }

    function Wk(kk) {
      const ek = (0, Yk.z)(),
        Ck = JSON.stringify(kk);
      try {
        null === ek || void 0 === ek || ek.setItem(Ek, Ck)
      } catch {
        return !1
      }
      return (0, Yk.o)(ek, Ek) === Ck
    }

    function Hk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ck = Ik();
      return null === Ck.halvedAt ? Wk({
        halvedAt: kk,
        reloadSpent: ek
      }) ? (Lk = null, jk = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Ck.reloadSpent ? "spent" : Wk({
        ...Ck,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function vk() {
      return jk ??= hk(), jk
    }

    function mk() {
      var kk;
      return (null !== (kk = jk) && void 0 !== kk ? kk : hk()).basis
    }

    function Ok(kk, ek) {
      return kk.setChunkCap(ek.chunkCap)
    }
  },
  42502: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk,
      g: () => wk,
      j: () => Yk,
      l: () => Vk
    });
    var Xk = Ck(42255);
    const Sk = 216 * Xk.g,
      Tk = 92 * Xk.d,
      wk = 64 * Xk.g,
      ik = 136 * Xk.g,
      Gk = 16 * Xk.g;

    function Vk() {
      var kk, ek;
      return null !== (kk = null === (ek = performance.memory) || void 0 === ek ? void 0 : ek.Sy) && void 0 !== kk ? kk : null
    }

    function Yk(kk) {
      return "floor" === kk ? ik : wk
    }
    class dk {
      constructor(kk, ek) {
        this.budgetBytes = kk, this.reads = ek, this.estimate = null, this.shedAt = null
      }
      read(kk) {
        var ek;
        const Ck = this.reads.storedChunks(),
          Xk = this.reads.gpuBytes(),
          wk = Math.max(null !== (ek = this.reads.jsHeapBytes()) && void 0 !== ek ? ek : 0, this.reads.jsHeapFloorBytes),
          ik = Sk + kk + wk + Xk + Ck * Tk;
        this.estimate = {
          wasmBytes: kk,
          jsHeapBytes: wk,
          gpuBytes: Xk,
          storedChunks: Ck,
          totalBytes: ik
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: kk,
          budgetBytes: ek,
          shedAt: Ck
        } = this;
        return !(null === kk || null === ek || kk.totalBytes < ek || null !== Ck && kk.totalBytes < Ck + Gk) && (this.shedAt = kk.totalBytes, !0)
      }
      describe() {
        const {
          estimate: kk,
          budgetBytes: ek
        } = this;
        return null === kk ? null : `estimate ${(0,Xk.j)(kk.totalBytes)} MiB of budget ${null===ek?"none":(0,Xk.j)(ek)}: wasm ${(0,Xk.j)(kk.wasmBytes)} js ${(0,Xk.j)(kk.jsHeapBytes)} gpu ${(0,Xk.j)(kk.gpuBytes)} chunks ${kk.storedChunks}`
      }
      snapshot() {
        const {
          estimate: kk,
          budgetBytes: ek
        } = this;
        return {
          ...null === kk ? {} : {
            footprintMiB: Number((0, Xk.j)(kk.totalBytes)),
            footprintJsMiB: Number((0, Xk.j)(kk.jsHeapBytes)),
            gpuMiB: Number((0, Xk.j)(kk.gpuBytes)),
            storedChunks: kk.storedChunks
          },
          footprintBudgetMiB: null === ek ? -1 : Number((0, Xk.j)(ek))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);