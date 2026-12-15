export const id = 211;
export const ids = [211];
export const modules = {
  11954: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      f: () => dO
    });
    var kO = EO(803),
      LO = EO(2048);
    class zO {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(OO) || this.marks.set(OO, yO)
      }
      markAnswer(OO, yO) {
        this.mark("ahead" === OO ? "phase_ahead_answered" : "phase_own_answered", yO.at);
        const EO = "ahead" === OO ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === yO.askedAt || this.asks.has(EO) || this.asks.set(EO, {
          sentAtMs: yO.askedAt,
          readAtMs: yO.at
        })
      }
      arrivals() {
        return kO.U.flatMap((OO => {
          const yO = this.asks.get(OO),
            EO = void 0 === yO ? void 0 : (0, LO.g)(yO.sentAtMs, yO.readAtMs);
          return void 0 === EO ? [] : [
            [OO, EO]
          ]
        }))
      }
      marked() {
        return kO.U.flatMap((OO => {
          var yO;
          const EO = null !== (yO = this.marks.get(OO)) && void 0 !== yO ? yO : nO.marks.get(OO);
          return void 0 === EO ? [] : [
            [OO, EO]
          ]
        }))
      }
    }
    const nO = new zO;

    function dO(OO) {
      nO.mark(OO)
    }
  },
  11948: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      importClientLoad: () => hO,
      loadWasmPlay: () => gO,
      loadWasmPlayAhead: () => wO,
      loadWasmPreviews: () => bO
    });
    var kO = EO(5689),
      LO = EO(3026),
      zO = EO(2780),
      nO = EO(6704),
      dO = EO(4856),
      BO = EO(6738),
      HO = EO(11954);
    let QO = null;

    function hO() {
      return Promise.all([EO.e(104), EO.e(119), EO.e(292), EO.e(158), EO.e(179), EO.e(299), EO.e(271), EO.e(178), EO.e(297), EO.e(81)]).then((() => EO(42892)))
    }

    function VO() {
      return Promise.all([EO.e(100), EO.e(104), EO.e(119), EO.e(292), EO.e(158), EO.e(179), EO.e(270), EO.e(299), EO.e(271), EO.e(178), EO.e(103), EO.e(295), EO.e(304), EO.e(297), EO.e(123), EO.e(331), EO.e(88)]).then((() => EO(42952)))
    }

    function tO() {
      Promise.all([EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(119), EO.e(329), EO.e(330), EO.e(118), EO.e(311), EO.e(300), EO.e(123), EO.e(61)]).then((() => EO(43167))).catch((() => {}))
    }

    function gO() {
      return nO.b.cancelDownloadForJoin(), (0, dO.c)(), (0, LO.i)(), (0, BO.g)(), (0, zO.i)(), tO(), hO().then((OO => {
        let {
          startJoinLoad: yO
        } = OO;
        yO()
      }), (() => {})), QO ??= VO().then((OO => ((0, HO.f)("phase_chunk"), OO.startWasmPlay(), (0, HO.f)("phase_start"), OO.followPageUiPack((OO => {
        kO.c.showGamePack(OO)
      })), OO)), (OO => {
        throw QO = null, OO
      })), QO
    }

    function wO() {
      return tO(), EO.e(151).then((() => EO(43223))).catch((() => {})), VO().then((() => {
        (0, HO.f)("phase_chunk")
      }))
    }

    function bO() {
      return VO().then((OO => {
        OO.startWasmPreviews(), OO.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);