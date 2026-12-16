export const id = 223;
export const ids = [223];
export const modules = {
  12459: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      g: () => pw
    });
    var Fw = Uw(943),
      Dw = Uw(2253);
    class uw {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ww) || this.marks.set(ww, Pw)
      }
      markAnswer(ww, Pw) {
        this.mark("ahead" === ww ? "phase_ahead_answered" : "phase_own_answered", Pw.at);
        const Uw = "ahead" === ww ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Pw.askedAt || this.asks.has(Uw) || this.asks.set(Uw, {
          sentAtMs: Pw.askedAt,
          readAtMs: Pw.at
        })
      }
      arrivals() {
        return Fw.O.flatMap((ww => {
          const Pw = this.asks.get(ww),
            Uw = void 0 === Pw ? void 0 : (0, Dw.g)(Pw.sentAtMs, Pw.readAtMs);
          return void 0 === Uw ? [] : [
            [ww, Uw]
          ]
        }))
      }
      marked() {
        return Fw.O.flatMap((ww => {
          var Pw;
          const Uw = null !== (Pw = this.marks.get(ww)) && void 0 !== Pw ? Pw : jw.marks.get(ww);
          return void 0 === Uw ? [] : [
            [ww, Uw]
          ]
        }))
      }
    }
    const jw = new uw;

    function pw(ww) {
      jw.mark(ww)
    }
  },
  12452: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      importClientLoad: () => Qw,
      loadWasmPlay: () => nw,
      loadWasmPlayAhead: () => sw,
      loadWasmPreviews: () => aw
    });
    var Fw = Uw(6061),
      Dw = Uw(3264),
      uw = Uw(3022),
      jw = Uw(7200),
      pw = Uw(5190),
      ow = Uw(7241),
      Lw = Uw(12459),
      Kw = Uw(5926),
      tw = Uw(25);
    let ew = null;

    function Qw() {
      return Promise.all([Uw.e(110), Uw.e(125), Uw.e(310), Uw.e(170), Uw.e(190), Uw.e(318), Uw.e(291), Uw.e(189), Uw.e(316), Uw.e(86)]).then((() => Uw(43740)))
    }

    function hw() {
      return Promise.all([Uw.e(106), Uw.e(110), Uw.e(125), Uw.e(310), Uw.e(290), Uw.e(170), Uw.e(190), Uw.e(318), Uw.e(291), Uw.e(189), Uw.e(109), Uw.e(335), Uw.e(313), Uw.e(322), Uw.e(316), Uw.e(129), Uw.e(351), Uw.e(93)]).then((() => Uw(43802)))
    }

    function Ew() {
      Promise.all([Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(125), Uw.e(349), Uw.e(350), Uw.e(114), Uw.e(335), Uw.e(319), Uw.e(329), Uw.e(129), Uw.e(66)]).then((() => Uw(44025))).catch((() => {}))
    }
    let Zw = null,
      gw = !1;

    function Ww() {
      Uw.e(353).then((() => Uw(44086))).then((ww => {
        ww.loadIconPack()
      }), (ww => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ww)
      }))
    }

    function nw() {
      return jw.c.cancelDownloadForJoin(), (0, pw.d)(), (0, Dw.g)(), (0, ow.h)(), (0, uw.n)(), Zw = null, (0, Kw.f)() && (0, uw.v)(Ww), (0, Kw.e)() && (gw || (gw = !0, tw.l.subscribe("gameJoined", (() => {
        Zw = null
      })), tw.l.subscribe("gamePlayable", (() => {
        Zw = performance.now()
      }))), Uw.e(55).then((() => Uw(44092))).then((ww => {
        let {
          startJsHeapCutReport: Pw
        } = ww;
        Pw(Zw)
      })).catch((ww => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ww)
      }))), Ew(), Qw().then((ww => {
        let {
          startJoinLoad: Pw
        } = ww;
        Pw()
      }), (() => {})), ew ??= hw().then((ww => ((0, Lw.g)("phase_chunk"), ww.startWasmPlay(), (0, Lw.g)("phase_start"), ww.followPageUiPack((ww => {
        Fw.c.showGamePack(ww)
      })), ww)), (ww => {
        throw ew = null, ww
      })), ew
    }

    function sw() {
      return Ew(), Uw.e(162).then((() => Uw(44098))).catch((() => {})), hw().then((() => {
        (0, Lw.g)("phase_chunk")
      }))
    }

    function aw() {
      return hw().then((ww => {
        ww.startWasmPreviews(), ww.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);