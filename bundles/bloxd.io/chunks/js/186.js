export const id = 186;
export const ids = [186];
export const modules = {
  10117: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      e: () => Wt
    });
    var dt = bt(175);
    class qt {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(tt) || this.marks.set(tt, jt)
      }
      marked() {
        return dt.P.flatMap((tt => {
          var jt;
          const bt = null !== (jt = this.marks.get(tt)) && void 0 !== jt ? jt : Kt.marks.get(tt);
          return void 0 === bt ? [] : [
            [tt, bt]
          ]
        }))
      }
    }
    const Kt = new qt;

    function Wt(tt) {
      Kt.mark(tt)
    }
  },
  10112: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      importClientLoad: () => Vt,
      loadWasmPlay: () => Tt,
      loadWasmPlayAhead: () => nt,
      loadWasmPreviews: () => ot
    });
    var dt = bt(4381),
      qt = bt(3169),
      Kt = bt(2293),
      Wt = bt(5387),
      Dt = bt(4763),
      Qt = bt(5405),
      Ct = bt(10117);
    let Jt = null;

    function Vt() {
      return Promise.all([bt.e(91), bt.e(105), bt.e(241), bt.e(158), bt.e(245), bt.e(161), bt.e(256), bt.e(71)]).then((() => bt(42523)))
    }

    function pt() {
      return Promise.all([bt.e(88), bt.e(91), bt.e(105), bt.e(241), bt.e(158), bt.e(245), bt.e(223), bt.e(161), bt.e(251), bt.e(243), bt.e(103), bt.e(247), bt.e(256), bt.e(76)]).then((() => bt(42699)))
    }

    function It() {
      Promise.all([bt.e(85), bt.e(89), bt.e(86), bt.e(87), bt.e(88), bt.e(105), bt.e(102), bt.e(307), bt.e(127), bt.e(281), bt.e(255), bt.e(247), bt.e(55)]).then((() => bt(42835))).catch((() => {}))
    }

    function Tt() {
      return Wt.b.cancelDownloadForJoin(), (0, Dt.c)(), (0, qt.e)(), (0, Qt.f)(), (0, Kt.e)(), It(), Vt().then((tt => {
        let {
          startJoinLoad: jt
        } = tt;
        jt()
      }), (() => {})), Jt ??= pt().then((tt => ((0, Ct.e)("phase_chunk"), tt.startWasmPlay(), (0, Ct.e)("phase_start"), tt.followPageUiPack((tt => {
        dt.e.showGamePack(tt)
      })), tt)), (tt => {
        throw Jt = null, tt
      })), Jt
    }

    function nt() {
      return It(), bt.e(132).then((() => bt(42875))).catch((() => {})), pt().then((() => {
        (0, Ct.e)("phase_chunk")
      }))
    }

    function ot() {
      return pt().then((tt => {
        tt.startWasmPreviews(), tt.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);