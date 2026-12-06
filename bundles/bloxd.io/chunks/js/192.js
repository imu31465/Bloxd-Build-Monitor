export const id = 192;
export const ids = [192];
export const modules = {
  11178: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      f: () => Ps
    });
    var ks = ts(818);
    class os {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Cs)
      }
      marked() {
        return ks.T.flatMap((ss => {
          var Cs;
          const ts = null !== (Cs = this.marks.get(ss)) && void 0 !== Cs ? Cs : Es.marks.get(ss);
          return void 0 === ts ? [] : [
            [ss, ts]
          ]
        }))
      }
    }
    const Es = new os;

    function Ps(ss) {
      Es.mark(ss)
    }
  },
  11171: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      importClientLoad: () => xs,
      loadWasmPlay: () => fs,
      loadWasmPlayAhead: () => Hs,
      loadWasmPreviews: () => Ts
    });
    var ks = ts(5092),
      os = ts(3455),
      Es = ts(2708),
      Ps = ts(6137),
      Os = ts(5448),
      zs = ts(6157),
      hs = ts(11178);
    let ps = null;

    function xs() {
      return Promise.all([ts.e(99), ts.e(116), ts.e(142), ts.e(266), ts.e(160), ts.e(159), ts.e(271), ts.e(78)]).then((() => ts(44226)))
    }

    function Ds() {
      return Promise.all([ts.e(95), ts.e(99), ts.e(116), ts.e(142), ts.e(266), ts.e(160), ts.e(159), ts.e(241), ts.e(188), ts.e(268), ts.e(114), ts.e(255), ts.e(271), ts.e(83)]).then((() => ts(44257)))
    }

    function qs() {
      Promise.all([ts.e(92), ts.e(96), ts.e(93), ts.e(97), ts.e(94), ts.e(95), ts.e(116), ts.e(113), ts.e(333), ts.e(334), ts.e(226), ts.e(306), ts.e(255), ts.e(60)]).then((() => ts(44401))).catch((() => {}))
    }

    function fs() {
      return Ps.d.cancelDownloadForJoin(), (0, Os.d)(), (0, os.d)(), (0, zs.c)(), (0, Es.h)(), qs(), xs().then((ss => {
        let {
          startJoinLoad: Cs
        } = ss;
        Cs()
      }), (() => {})), ps ??= Ds().then((ss => ((0, hs.f)("phase_chunk"), ss.startWasmPlay(), (0, hs.f)("phase_start"), ss.followPageUiPack((ss => {
        ks.d.showGamePack(ss)
      })), ss)), (ss => {
        throw ps = null, ss
      })), ps
    }

    function Hs() {
      return qs(), ts.e(135).then((() => ts(44445))).catch((() => {})), Ds().then((() => {
        (0, hs.f)("phase_chunk")
      }))
    }

    function Ts() {
      return Ds().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);