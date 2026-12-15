export const id = 217;
export const ids = [217];
export const modules = {
  12303: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      g: () => dD
    });
    var kD = FD(861),
      sD = FD(2176);
    class UD {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(DD) || this.marks.set(DD, JD)
      }
      markAnswer(DD, JD) {
        this.mark("ahead" === DD ? "phase_ahead_answered" : "phase_own_answered", JD.at);
        const FD = "ahead" === DD ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === JD.askedAt || this.asks.has(FD) || this.asks.set(FD, {
          sentAtMs: JD.askedAt,
          readAtMs: JD.at
        })
      }
      arrivals() {
        return kD.S.flatMap((DD => {
          const JD = this.asks.get(DD),
            FD = void 0 === JD ? void 0 : (0, sD.c)(JD.sentAtMs, JD.readAtMs);
          return void 0 === FD ? [] : [
            [DD, FD]
          ]
        }))
      }
      marked() {
        return kD.S.flatMap((DD => {
          var JD;
          const FD = null !== (JD = this.marks.get(DD)) && void 0 !== JD ? JD : xD.marks.get(DD);
          return void 0 === FD ? [] : [
            [DD, FD]
          ]
        }))
      }
    }
    const xD = new UD;

    function dD(DD) {
      xD.mark(DD)
    }
  },
  12295: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      importClientLoad: () => eD,
      loadWasmPlay: () => LD,
      loadWasmPlayAhead: () => SD,
      loadWasmPreviews: () => fD
    });
    var kD = FD(5913),
      sD = FD(2374),
      UD = FD(3034),
      xD = FD(6939),
      dD = FD(4987),
      uD = FD(6976),
      pD = FD(12303),
      zD = FD(5770),
      jD = FD(22);
    let tD = null;

    function eD() {
      return Promise.all([FD.e(107), FD.e(122), FD.e(305), FD.e(167), FD.e(185), FD.e(312), FD.e(285), FD.e(184), FD.e(310), FD.e(84)]).then((() => FD(43908)))
    }

    function yD() {
      return Promise.all([FD.e(103), FD.e(107), FD.e(122), FD.e(305), FD.e(284), FD.e(167), FD.e(185), FD.e(312), FD.e(285), FD.e(184), FD.e(106), FD.e(329), FD.e(308), FD.e(316), FD.e(310), FD.e(126), FD.e(345), FD.e(91)]).then((() => FD(43956)))
    }

    function hD() {
      Promise.all([FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(122), FD.e(343), FD.e(344), FD.e(121), FD.e(329), FD.e(313), FD.e(323), FD.e(126), FD.e(64)]).then((() => FD(44150))).catch((() => {}))
    }
    let rD = null,
      GD = !1;

    function BD() {
      FD.e(347).then((() => FD(44217))).then((DD => {
        DD.loadIconPack()
      }), (DD => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", DD)
      }))
    }

    function LD() {
      return xD.e.cancelDownloadForJoin(), (0, dD.d)(), (0, sD.d)(), (0, uD.c)(), (0, UD.l)(), rD = null, (0, zD.o)() && (0, UD.A)(BD), (0, zD.l)() && (GD || (GD = !0, jD.h.subscribe("gameJoined", (() => {
        rD = null
      })), jD.h.subscribe("gamePlayable", (() => {
        rD = performance.now()
      }))), FD.e(53).then((() => FD(44219))).then((DD => {
        let {
          startJsHeapCutReport: JD
        } = DD;
        JD(rD)
      })).catch((DD => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", DD)
      }))), hD(), eD().then((DD => {
        let {
          startJoinLoad: JD
        } = DD;
        JD()
      }), (() => {})), tD ??= yD().then((DD => ((0, pD.g)("phase_chunk"), DD.startWasmPlay(), (0, pD.g)("phase_start"), DD.followPageUiPack((DD => {
        kD.c.showGamePack(DD)
      })), DD)), (DD => {
        throw tD = null, DD
      })), tD
    }

    function SD() {
      return hD(), FD.e(159).then((() => FD(44226))).catch((() => {})), yD().then((() => {
        (0, pD.g)("phase_chunk")
      }))
    }

    function fD() {
      return yD().then((DD => {
        DD.startWasmPreviews(), DD.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);