export const id = 234;
export const ids = [234];
export const modules = {
  13905: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      i: () => ik
    });
    var Xk = Ck(891),
      Sk = Ck(2349);
    class Tk {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(kk) || this.marks.set(kk, ek)
      }
      markAnswer(kk, ek) {
        this.mark("ahead" === kk ? "phase_ahead_answered" : "phase_own_answered", ek.at);
        const Ck = "ahead" === kk ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ek.askedAt || this.asks.has(Ck) || this.asks.set(Ck, {
          sentAtMs: ek.askedAt,
          readAtMs: ek.at
        })
      }
      arrivals() {
        return Xk.hb.flatMap((kk => {
          const ek = this.asks.get(kk),
            Ck = void 0 === ek ? void 0 : (0, Sk.f)(ek.sentAtMs, ek.readAtMs);
          return void 0 === Ck ? [] : [
            [kk, Ck]
          ]
        }))
      }
      marked() {
        return Xk.hb.flatMap((kk => {
          var ek;
          const Ck = null !== (ek = this.marks.get(kk)) && void 0 !== ek ? ek : wk.marks.get(kk);
          return void 0 === Ck ? [] : [
            [kk, Ck]
          ]
        }))
      }
    }
    const wk = new Tk;

    function ik(kk) {
      wk.mark(kk)
    }
  },
  13898: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      importClientLoad: () => Kk,
      loadWasmPlay: () => Ak,
      loadWasmPlayAhead: () => yk,
      loadWasmPreviews: () => Uk
    });
    var Xk = Ck(6772),
      Sk = Ck(3448),
      Tk = Ck(3193),
      wk = Ck(7903),
      ik = Ck(5812),
      Gk = Ck(7929),
      Vk = Ck(13905),
      Yk = Ck(6550),
      dk = Ck(26);
    let uk = null;

    function Kk() {
      return Promise.all([Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(152), Ck.e(172), Ck.e(123), Ck.e(316), Ck.e(305), Ck.e(205), Ck.e(315), Ck.e(84)]).then((() => Ck(44735)))
    }

    function Qk() {
      return Promise.all([Ck.e(103), Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(166), Ck.e(152), Ck.e(172), Ck.e(123), Ck.e(316), Ck.e(305), Ck.e(312), Ck.e(290), Ck.e(205), Ck.e(349), Ck.e(335), Ck.e(311), Ck.e(322), Ck.e(315), Ck.e(126), Ck.e(91)]).then((() => Ck(44792)))
    }

    function Jk() {
      Promise.all([Ck.e(102), Ck.e(104), Ck.e(103), Ck.e(105), Ck.e(101), Ck.e(122), Ck.e(347), Ck.e(348), Ck.e(312), Ck.e(111), Ck.e(335), Ck.e(124), Ck.e(307), Ck.e(126), Ck.e(65)]).then((() => Ck(45058))).catch((() => {}))
    }
    let Pk = null,
      xk = !1;

    function ck() {
      Ck.e(351).then((() => Ck(45105))).then((kk => {
        kk.loadIconPack()
      }), (kk => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", kk)
      }))
    }

    function Ak() {
      return wk.b.cancelDownloadForJoin(), (0, ik.b)(), (0, Sk.e)(), (0, Gk.d)(), (0, Tk.m)(), Pk = null, (0, Yk.k)() && (0, Tk.y)(ck), (0, Yk.g)() && (xk || (xk = !0, dk.k.subscribe("gameJoined", (() => {
        Pk = null
      })), dk.k.subscribe("gamePlayable", (() => {
        Pk = performance.now()
      }))), Ck.e(54).then((() => Ck(45107))).then((kk => {
        let {
          startJsHeapCutReport: ek
        } = kk;
        ek(Pk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", kk)
      }))), Jk(), Kk().then((kk => {
        let {
          startJoinLoad: ek
        } = kk;
        ek()
      }), (() => {})), uk ??= Qk().then((kk => ((0, Vk.i)("phase_chunk"), kk.startWasmPlay(), (0, Vk.i)("phase_start"), kk.followPageUiPack((kk => {
        Xk.c.showGamePack(kk)
      })), kk)), (kk => {
        throw uk = null, kk
      })), uk
    }

    function yk() {
      return Jk(), Ck.e(161).then((() => Ck(45113))).catch((() => {})), Qk().then((() => {
        (0, Vk.i)("phase_chunk")
      }))
    }

    function Uk() {
      return Qk().then((kk => {
        kk.startWasmPreviews(), kk.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);