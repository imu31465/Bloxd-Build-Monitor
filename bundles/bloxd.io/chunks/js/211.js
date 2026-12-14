export const id = 211;
export const ids = [211];
export const modules = {
  12207: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => BY
    });
    var lY = bY(898),
      HY = bY(2178);
    class vY {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(YY) || this.marks.set(YY, QY)
      }
      markAnswer(YY, QY) {
        this.mark("ahead" === YY ? "phase_ahead_answered" : "phase_own_answered", QY.at);
        const bY = "ahead" === YY ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === QY.askedAt || this.asks.has(bY) || this.asks.set(bY, {
          sentAtMs: QY.askedAt,
          readAtMs: QY.at
        })
      }
      arrivals() {
        return lY.O.flatMap((YY => {
          const QY = this.asks.get(YY),
            bY = void 0 === QY ? void 0 : (0, HY.d)(QY.sentAtMs, QY.readAtMs);
          return void 0 === bY ? [] : [
            [YY, bY]
          ]
        }))
      }
      marked() {
        return lY.O.flatMap((YY => {
          var QY;
          const bY = null !== (QY = this.marks.get(YY)) && void 0 !== QY ? QY : qY.marks.get(YY);
          return void 0 === bY ? [] : [
            [YY, bY]
          ]
        }))
      }
    }
    const qY = new vY;

    function BY(YY) {
      qY.mark(YY)
    }
  },
  12199: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      importClientLoad: () => ZY,
      loadWasmPlay: () => oY,
      loadWasmPlayAhead: () => FY,
      loadWasmPreviews: () => xY
    });
    var lY = bY(5796),
      HY = bY(3088),
      vY = bY(2879),
      qY = bY(6903),
      BY = bY(4969),
      VY = bY(6946),
      yY = bY(12207);
    let pY = null;

    function ZY() {
      return Promise.all([bY.e(104), bY.e(119), bY.e(292), bY.e(158), bY.e(179), bY.e(299), bY.e(271), bY.e(178), bY.e(297), bY.e(81)]).then((() => bY(43214)))
    }

    function fY() {
      return Promise.all([bY.e(100), bY.e(104), bY.e(119), bY.e(292), bY.e(158), bY.e(179), bY.e(270), bY.e(299), bY.e(271), bY.e(178), bY.e(103), bY.e(295), bY.e(304), bY.e(297), bY.e(123), bY.e(331), bY.e(88)]).then((() => bY(43266)))
    }

    function CY() {
      Promise.all([bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(119), bY.e(329), bY.e(330), bY.e(118), bY.e(311), bY.e(300), bY.e(123), bY.e(61)]).then((() => bY(43468))).catch((() => {}))
    }

    function oY() {
      return qY.b.cancelDownloadForJoin(), (0, BY.d)(), (0, HY.f)(), (0, VY.f)(), (0, vY.j)(), CY(), ZY().then((YY => {
        let {
          startJoinLoad: QY
        } = YY;
        QY()
      }), (() => {})), pY ??= fY().then((YY => ((0, yY.f)("phase_chunk"), YY.startWasmPlay(), (0, yY.f)("phase_start"), YY.followPageUiPack((YY => {
        lY.e.showGamePack(YY)
      })), YY)), (YY => {
        throw pY = null, YY
      })), pY
    }

    function FY() {
      return CY(), bY.e(151).then((() => bY(43523))).catch((() => {})), fY().then((() => {
        (0, yY.f)("phase_chunk")
      }))
    }

    function xY() {
      return fY().then((YY => {
        YY.startWasmPreviews(), YY.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);