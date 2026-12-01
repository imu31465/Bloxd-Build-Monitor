export const id = 191;
export const ids = [191];
export const modules = {
  10378: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => Cr
    });
    var pr = tr(183);
    class sr {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(rr) || this.marks.set(rr, Lr)
      }
      marked() {
        return pr.L.flatMap((rr => {
          var Lr;
          const tr = null !== (Lr = this.marks.get(rr)) && void 0 !== Lr ? Lr : Kr.marks.get(rr);
          return void 0 === tr ? [] : [
            [rr, tr]
          ]
        }))
      }
    }
    const Kr = new sr;

    function Cr(rr) {
      Kr.mark(rr)
    }
  },
  10376: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      importClientLoad: () => Nr,
      loadWasmPlay: () => Br,
      loadWasmPlayAhead: () => ar,
      loadWasmPreviews: () => er
    });
    var pr = tr(4712),
      sr = tr(3247),
      Kr = tr(2520),
      Cr = tr(5829),
      br = tr(5098),
      kr = tr(5850),
      Sr = tr(10378);
    let Rr = null;

    function Nr() {
      return Promise.all([tr.e(95), tr.e(112), tr.e(138), tr.e(257), tr.e(160), tr.e(159), tr.e(262), tr.e(75)]).then((() => tr(43440)))
    }

    function yr() {
      return Promise.all([tr.e(92), tr.e(95), tr.e(112), tr.e(138), tr.e(257), tr.e(160), tr.e(159), tr.e(235), tr.e(187), tr.e(259), tr.e(110), tr.e(246), tr.e(262), tr.e(80)]).then((() => tr(43469)))
    }

    function qr() {
      Promise.all([tr.e(89), tr.e(93), tr.e(90), tr.e(91), tr.e(92), tr.e(112), tr.e(109), tr.e(320), tr.e(222), tr.e(293), tr.e(260), tr.e(246), tr.e(58)]).then((() => tr(43611))).catch((() => {}))
    }

    function Br() {
      return Cr.d.cancelDownloadForJoin(), (0, br.c)(), (0, sr.f)(), (0, kr.f)(), (0, Kr.g)(), qr(), Nr().then((rr => {
        let {
          startJoinLoad: Lr
        } = rr;
        Lr()
      }), (() => {})), Rr ??= yr().then((rr => ((0, Sr.c)("phase_chunk"), rr.startWasmPlay(), (0, Sr.c)("phase_start"), rr.followPageUiPack((rr => {
        pr.c.showGamePack(rr)
      })), rr)), (rr => {
        throw Rr = null, rr
      })), Rr
    }

    function ar() {
      return qr(), tr.e(131).then((() => tr(43646))).catch((() => {})), yr().then((() => {
        (0, Sr.c)("phase_chunk")
      }))
    }

    function er() {
      return yr().then((rr => {
        rr.startWasmPreviews(), rr.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);