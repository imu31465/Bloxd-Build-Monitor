export const id = 185;
export const ids = [185];
export const modules = {
  10371: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      e: () => Ks
    });
    var Ts = fs(179);
    class ws {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Qs)
      }
      marked() {
        return Ts.Q.flatMap((ss => {
          var Qs;
          const fs = null !== (Qs = this.marks.get(ss)) && void 0 !== Qs ? Qs : Ds.marks.get(ss);
          return void 0 === fs ? [] : [
            [ss, fs]
          ]
        }))
      }
    }
    const Ds = new ws;

    function Ks(ss) {
      Ds.mark(ss)
    }
  },
  10368: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      importClientLoad: () => Hs,
      loadWasmPlay: () => Os,
      loadWasmPlayAhead: () => As,
      loadWasmPreviews: () => Ms
    });
    var Ts = fs(4600),
      ws = fs(3121),
      Ds = fs(2369),
      Ks = fs(5729),
      ls = fs(5045),
      Fs = fs(5746),
      vs = fs(10371);
    let Us = null;

    function Hs() {
      return Promise.all([fs.e(92), fs.e(106), fs.e(247), fs.e(246), fs.e(157), fs.e(154), fs.e(254), fs.e(72)]).then((() => fs(43069)))
    }

    function as() {
      return Promise.all([fs.e(89), fs.e(92), fs.e(106), fs.e(247), fs.e(246), fs.e(157), fs.e(154), fs.e(226), fs.e(182), fs.e(249), fs.e(104), fs.e(235), fs.e(254), fs.e(77)]).then((() => fs(43095)))
    }

    function Bs() {
      Promise.all([fs.e(86), fs.e(90), fs.e(87), fs.e(88), fs.e(89), fs.e(106), fs.e(103), fs.e(313), fs.e(216), fs.e(287), fs.e(252), fs.e(235), fs.e(56)]).then((() => fs(43237))).catch((() => {}))
    }

    function Os() {
      return Ks.e.cancelDownloadForJoin(), (0, ls.e)(), (0, ws.e)(), (0, Fs.f)(), (0, Ds.i)(), Bs(), Hs().then((ss => {
        let {
          startJoinLoad: Qs
        } = ss;
        Qs()
      }), (() => {})), Us ??= as().then((ss => ((0, vs.e)("phase_chunk"), ss.startWasmPlay(), (0, vs.e)("phase_start"), ss.followPageUiPack((ss => {
        Ts.d.showGamePack(ss)
      })), ss)), (ss => {
        throw Us = null, ss
      })), Us
    }

    function As() {
      return Bs(), fs.e(127).then((() => fs(43269))).catch((() => {})), as().then((() => {
        (0, vs.e)("phase_chunk")
      }))
    }

    function Ms() {
      return as().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);