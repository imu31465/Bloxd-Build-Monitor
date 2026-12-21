export const id = 229;
export const ids = [229];
export const modules = {
  12928: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => Tk
    });
    var rk = jk(920),
      Yk = jk(2271);
    class Qk {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(kk) || this.marks.set(kk, Rk)
      }
      markAnswer(kk, Rk) {
        this.mark("ahead" === kk ? "phase_ahead_answered" : "phase_own_answered", Rk.at);
        const jk = "ahead" === kk ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Rk.askedAt || this.asks.has(jk) || this.asks.set(jk, {
          sentAtMs: Rk.askedAt,
          readAtMs: Rk.at
        })
      }
      arrivals() {
        return rk.U.flatMap((kk => {
          const Rk = this.asks.get(kk),
            jk = void 0 === Rk ? void 0 : (0, Yk.c)(Rk.sentAtMs, Rk.readAtMs);
          return void 0 === jk ? [] : [
            [kk, jk]
          ]
        }))
      }
      marked() {
        return rk.U.flatMap((kk => {
          var Rk;
          const jk = null !== (Rk = this.marks.get(kk)) && void 0 !== Rk ? Rk : wk.marks.get(kk);
          return void 0 === jk ? [] : [
            [kk, jk]
          ]
        }))
      }
    }
    const wk = new Qk;

    function Tk(kk) {
      wk.mark(kk)
    }
  },
  12925: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      importClientLoad: () => Ek,
      loadWasmPlay: () => Ik,
      loadWasmPlayAhead: () => dk,
      loadWasmPreviews: () => lk
    });
    var rk = jk(6164),
      Yk = jk(3242),
      Qk = jk(3031),
      wk = jk(7244),
      Tk = jk(5161),
      ck = jk(7286),
      yk = jk(12928),
      Uk = jk(5975),
      Ak = jk(29);
    let Ck = null;

    function Ek() {
      return Promise.all([jk.e(110), jk.e(125), jk.e(315), jk.e(200), jk.e(172), jk.e(295), jk.e(322), jk.e(199), jk.e(321), jk.e(86)]).then((() => jk(43947)))
    }

    function Gk() {
      return Promise.all([jk.e(106), jk.e(110), jk.e(125), jk.e(315), jk.e(200), jk.e(172), jk.e(295), jk.e(322), jk.e(294), jk.e(199), jk.e(109), jk.e(337), jk.e(318), jk.e(354), jk.e(353), jk.e(325), jk.e(321), jk.e(129), jk.e(355), jk.e(93)]).then((() => jk(44012)))
    }

    function Lk() {
      Promise.all([jk.e(104), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(125), jk.e(351), jk.e(352), jk.e(115), jk.e(337), jk.e(323), jk.e(314), jk.e(129), jk.e(66)]).then((() => jk(44226))).catch((() => {}))
    }
    let Dk = null,
      bk = !1;

    function Bk() {
      jk.e(357).then((() => jk(44292))).then((kk => {
        kk.loadIconPack()
      }), (kk => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", kk)
      }))
    }

    function Ik() {
      return wk.b.cancelDownloadForJoin(), (0, Tk.e)(), (0, Yk.f)(), (0, ck.e)(), (0, Qk.j)(), Dk = null, (0, Uk.k)() && (0, Qk.w)(Bk), (0, Uk.g)() && (bk || (bk = !0, Ak.l.subscribe("gameJoined", (() => {
        Dk = null
      })), Ak.l.subscribe("gamePlayable", (() => {
        Dk = performance.now()
      }))), jk.e(55).then((() => jk(44298))).then((kk => {
        let {
          startJsHeapCutReport: Rk
        } = kk;
        Rk(Dk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", kk)
      }))), Lk(), Ek().then((kk => {
        let {
          startJoinLoad: Rk
        } = kk;
        Rk()
      }), (() => {})), Ck ??= Gk().then((kk => ((0, yk.c)("phase_chunk"), kk.startWasmPlay(), (0, yk.c)("phase_start"), kk.followPageUiPack((kk => {
        rk.c.showGamePack(kk)
      })), kk)), (kk => {
        throw Ck = null, kk
      })), Ck
    }

    function dk() {
      return Lk(), jk.e(164).then((() => jk(44307))).catch((() => {})), Gk().then((() => {
        (0, yk.c)("phase_chunk")
      }))
    }

    function lk() {
      return Gk().then((kk => {
        kk.startWasmPreviews(), kk.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);