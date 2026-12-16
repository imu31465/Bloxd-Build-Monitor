export const id = 223;
export const ids = [223];
export const modules = {
  12656: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => gI
    });
    var pI = iI(946),
      rI = iI(2315);
    class mI {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(II) || this.marks.set(II, JI)
      }
      markAnswer(II, JI) {
        this.mark("ahead" === II ? "phase_ahead_answered" : "phase_own_answered", JI.at);
        const iI = "ahead" === II ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === JI.askedAt || this.asks.has(iI) || this.asks.set(iI, {
          sentAtMs: JI.askedAt,
          readAtMs: JI.at
        })
      }
      arrivals() {
        return pI.Y.flatMap((II => {
          const JI = this.asks.get(II),
            iI = void 0 === JI ? void 0 : (0, rI.e)(JI.sentAtMs, JI.readAtMs);
          return void 0 === iI ? [] : [
            [II, iI]
          ]
        }))
      }
      marked() {
        return pI.Y.flatMap((II => {
          var JI;
          const iI = null !== (JI = this.marks.get(II)) && void 0 !== JI ? JI : EI.marks.get(II);
          return void 0 === iI ? [] : [
            [II, iI]
          ]
        }))
      }
    }
    const EI = new mI;

    function gI(II) {
      EI.mark(II)
    }
  },
  12653: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      importClientLoad: () => eI,
      loadWasmPlay: () => qI,
      loadWasmPlayAhead: () => hI,
      loadWasmPreviews: () => ZI
    });
    var pI = iI(6171),
      rI = iI(3302),
      mI = iI(3053),
      EI = iI(7273),
      gI = iI(5288),
      wI = iI(7319),
      MI = iI(12656),
      uI = iI(6030),
      xI = iI(19);
    let kI = null;

    function eI() {
      return Promise.all([iI.e(110), iI.e(125), iI.e(310), iI.e(170), iI.e(190), iI.e(318), iI.e(291), iI.e(189), iI.e(316), iI.e(86)]).then((() => iI(44265)))
    }

    function PI() {
      return Promise.all([iI.e(106), iI.e(110), iI.e(125), iI.e(310), iI.e(290), iI.e(170), iI.e(190), iI.e(318), iI.e(291), iI.e(189), iI.e(109), iI.e(335), iI.e(313), iI.e(322), iI.e(316), iI.e(129), iI.e(351), iI.e(93)]).then((() => iI(44337)))
    }

    function DI() {
      Promise.all([iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(125), iI.e(349), iI.e(350), iI.e(114), iI.e(335), iI.e(319), iI.e(329), iI.e(129), iI.e(66)]).then((() => iI(44521))).catch((() => {}))
    }
    let LI = null,
      XI = !1;

    function HI() {
      iI.e(353).then((() => iI(44597))).then((II => {
        II.loadIconPack()
      }), (II => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", II)
      }))
    }

    function qI() {
      return EI.b.cancelDownloadForJoin(), (0, gI.b)(), (0, rI.h)(), (0, wI.e)(), (0, mI.j)(), LI = null, (0, uI.k)() && (0, mI.y)(HI), (0, uI.h)() && (XI || (XI = !0, xI.p.subscribe("gameJoined", (() => {
        LI = null
      })), xI.p.subscribe("gamePlayable", (() => {
        LI = performance.now()
      }))), iI.e(55).then((() => iI(44601))).then((II => {
        let {
          startJsHeapCutReport: JI
        } = II;
        JI(LI)
      })).catch((II => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", II)
      }))), DI(), eI().then((II => {
        let {
          startJoinLoad: JI
        } = II;
        JI()
      }), (() => {})), kI ??= PI().then((II => ((0, MI.h)("phase_chunk"), II.startWasmPlay(), (0, MI.h)("phase_start"), II.followPageUiPack((II => {
        pI.c.showGamePack(II)
      })), II)), (II => {
        throw kI = null, II
      })), kI
    }

    function hI() {
      return DI(), iI.e(162).then((() => iI(44609))).catch((() => {})), PI().then((() => {
        (0, MI.h)("phase_chunk")
      }))
    }

    function ZI() {
      return PI().then((II => {
        II.startWasmPreviews(), II.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);