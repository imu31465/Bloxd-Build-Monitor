export const id = 192;
export const ids = [192];
export const modules = {
  11008: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Ys
    });
    var fs = xs(849);
    class Bs {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, ds)
      }
      marked() {
        return fs.S.flatMap((ss => {
          var ds;
          const xs = null !== (ds = this.marks.get(ss)) && void 0 !== ds ? ds : Gs.marks.get(ss);
          return void 0 === xs ? [] : [
            [ss, xs]
          ]
        }))
      }
    }
    const Gs = new Bs;

    function Ys(ss) {
      Gs.mark(ss)
    }
  },
  11001: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      importClientLoad: () => Ns,
      loadWasmPlay: () => Ls,
      loadWasmPlayAhead: () => Vs,
      loadWasmPreviews: () => Fs
    });
    var fs = xs(5046),
      Bs = xs(3449),
      Gs = xs(2713),
      Ys = xs(6091),
      Xs = xs(5402),
      rs = xs(6121),
      Es = xs(11008);
    let qs = null;

    function Ns() {
      return Promise.all([xs.e(99), xs.e(116), xs.e(142), xs.e(266), xs.e(160), xs.e(159), xs.e(271), xs.e(78)]).then((() => xs(44432)))
    }

    function Ks() {
      return Promise.all([xs.e(95), xs.e(99), xs.e(116), xs.e(142), xs.e(266), xs.e(160), xs.e(159), xs.e(241), xs.e(188), xs.e(268), xs.e(114), xs.e(255), xs.e(271), xs.e(83)]).then((() => xs(44468)))
    }

    function ws() {
      Promise.all([xs.e(92), xs.e(96), xs.e(93), xs.e(97), xs.e(94), xs.e(95), xs.e(116), xs.e(113), xs.e(334), xs.e(335), xs.e(226), xs.e(307), xs.e(255), xs.e(60)]).then((() => xs(44611))).catch((() => {}))
    }

    function Ls() {
      return Ys.b.cancelDownloadForJoin(), (0, Xs.c)(), (0, Bs.g)(), (0, rs.i)(), (0, Gs.f)(), ws(), Ns().then((ss => {
        let {
          startJoinLoad: ds
        } = ss;
        ds()
      }), (() => {})), qs ??= Ks().then((ss => ((0, Es.e)("phase_chunk"), ss.startWasmPlay(), (0, Es.e)("phase_start"), ss.followPageUiPack((ss => {
        fs.c.showGamePack(ss)
      })), ss)), (ss => {
        throw qs = null, ss
      })), qs
    }

    function Vs() {
      return ws(), xs.e(135).then((() => xs(44637))).catch((() => {})), Ks().then((() => {
        (0, Es.e)("phase_chunk")
      }))
    }

    function Fs() {
      return Ks().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);