export const id = 198;
export const ids = [198];
export const modules = {
  11819: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      c: () => KN
    });
    var tN = eN(880),
      ON = eN(2070);
    class VN {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(NN) || this.marks.set(NN, nN)
      }
      markAnswer(NN, nN) {
        this.mark("ahead" === NN ? "phase_ahead_answered" : "phase_own_answered", nN.at);
        const eN = "ahead" === NN ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === nN.askedAt || this.asks.has(eN) || this.asks.set(eN, {
          sentAtMs: nN.askedAt,
          readAtMs: nN.at
        })
      }
      arrivals() {
        return tN.M.flatMap((NN => {
          const nN = this.asks.get(NN),
            eN = void 0 === nN ? void 0 : (0, ON.d)(nN.sentAtMs, nN.readAtMs);
          return void 0 === eN ? [] : [
            [NN, eN]
          ]
        }))
      }
      marked() {
        return tN.M.flatMap((NN => {
          var nN;
          const eN = null !== (nN = this.marks.get(NN)) && void 0 !== nN ? nN : uN.marks.get(NN);
          return void 0 === eN ? [] : [
            [NN, eN]
          ]
        }))
      }
    }
    const uN = new VN;

    function KN(NN) {
      uN.mark(NN)
    }
  },
  11817: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      importClientLoad: () => rN,
      loadWasmPlay: () => BN,
      loadWasmPlayAhead: () => jN,
      loadWasmPreviews: () => TN
    });
    var tN = eN(5629),
      ON = eN(3015),
      VN = eN(2768),
      uN = eN(6673),
      KN = eN(4788),
      HN = eN(6705),
      FN = eN(11819);
    let fN = null;

    function rN() {
      return Promise.all([eN.e(101), eN.e(120), eN.e(148), eN.e(275), eN.e(164), eN.e(165), eN.e(281), eN.e(80)]).then((() => eN(45411)))
    }

    function dN() {
      return Promise.all([eN.e(97), eN.e(101), eN.e(120), eN.e(148), eN.e(275), eN.e(164), eN.e(165), eN.e(250), eN.e(194), eN.e(313), eN.e(119), eN.e(281), eN.e(264), eN.e(348), eN.e(85)]).then((() => eN(45442)))
    }

    function LN() {
      Promise.all([eN.e(94), eN.e(98), eN.e(95), eN.e(99), eN.e(96), eN.e(97), eN.e(120), eN.e(346), eN.e(347), eN.e(116), eN.e(232), eN.e(282), eN.e(264), eN.e(60)]).then((() => eN(45579))).catch((() => {}))
    }

    function BN() {
      return uN.c.cancelDownloadForJoin(), (0, KN.e)(), (0, ON.e)(), (0, HN.i)(), (0, VN.g)(), LN(), rN().then((NN => {
        let {
          startJoinLoad: nN
        } = NN;
        nN()
      }), (() => {})), fN ??= dN().then((NN => ((0, FN.c)("phase_chunk"), NN.startWasmPlay(), (0, FN.c)("phase_start"), NN.followPageUiPack((NN => {
        tN.c.showGamePack(NN)
      })), NN)), (NN => {
        throw fN = null, NN
      })), fN
    }

    function jN() {
      return LN(), eN.e(140).then((() => eN(45617))).catch((() => {})), dN().then((() => {
        (0, FN.c)("phase_chunk")
      }))
    }

    function TN() {
      return dN().then((NN => {
        NN.startWasmPreviews(), NN.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);