export const id = 192;
export const ids = [192];
export const modules = {
  10942: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      f: () => bs
    });
    var Ps = qs(891);
    class as {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Ms)
      }
      marked() {
        return Ps.F.flatMap((ss => {
          var Ms;
          const qs = null !== (Ms = this.marks.get(ss)) && void 0 !== Ms ? Ms : Ys.marks.get(ss);
          return void 0 === qs ? [] : [
            [ss, qs]
          ]
        }))
      }
    }
    const Ys = new as;

    function bs(ss) {
      Ys.mark(ss)
    }
  },
  10937: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      importClientLoad: () => Xs,
      loadWasmPlay: () => Bs,
      loadWasmPlayAhead: () => Os,
      loadWasmPreviews: () => is
    });
    var Ps = qs(4989),
      as = qs(3427),
      Ys = qs(2694),
      bs = qs(6013),
      gs = qs(5353),
      vs = qs(6038),
      Fs = qs(10942);
    let zs = null;

    function Xs() {
      return Promise.all([qs.e(99), qs.e(116), qs.e(142), qs.e(266), qs.e(160), qs.e(159), qs.e(271), qs.e(78)]).then((() => qs(44195)))
    }

    function ds() {
      return Promise.all([qs.e(95), qs.e(99), qs.e(116), qs.e(142), qs.e(266), qs.e(160), qs.e(159), qs.e(241), qs.e(188), qs.e(268), qs.e(114), qs.e(255), qs.e(271), qs.e(83)]).then((() => qs(44217)))
    }

    function os() {
      Promise.all([qs.e(92), qs.e(96), qs.e(93), qs.e(97), qs.e(94), qs.e(95), qs.e(116), qs.e(113), qs.e(333), qs.e(334), qs.e(226), qs.e(306), qs.e(255), qs.e(60)]).then((() => qs(44345))).catch((() => {}))
    }

    function Bs() {
      return bs.b.cancelDownloadForJoin(), (0, gs.c)(), (0, as.e)(), (0, vs.g)(), (0, Ys.h)(), os(), Xs().then((ss => {
        let {
          startJoinLoad: Ms
        } = ss;
        Ms()
      }), (() => {})), zs ??= ds().then((ss => ((0, Fs.f)("phase_chunk"), ss.startWasmPlay(), (0, Fs.f)("phase_start"), ss.followPageUiPack((ss => {
        Ps.b.showGamePack(ss)
      })), ss)), (ss => {
        throw zs = null, ss
      })), zs
    }

    function Os() {
      return os(), qs.e(135).then((() => qs(44394))).catch((() => {})), ds().then((() => {
        (0, Fs.f)("phase_chunk")
      }))
    }

    function is() {
      return ds().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);