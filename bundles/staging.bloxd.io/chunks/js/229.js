export const id = 229;
export const ids = [229];
export const modules = {
  12909: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => uO
    });
    var TO = MO(854),
      SO = MO(2207);
    class HO {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(OO) || this.marks.set(OO, DO)
      }
      markAnswer(OO, DO) {
        this.mark("ahead" === OO ? "phase_ahead_answered" : "phase_own_answered", DO.at);
        const MO = "ahead" === OO ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === DO.askedAt || this.asks.has(MO) || this.asks.set(MO, {
          sentAtMs: DO.askedAt,
          readAtMs: DO.at
        })
      }
      arrivals() {
        return TO.eb.flatMap((OO => {
          const DO = this.asks.get(OO),
            MO = void 0 === DO ? void 0 : (0, SO.d)(DO.sentAtMs, DO.readAtMs);
          return void 0 === MO ? [] : [
            [OO, MO]
          ]
        }))
      }
      marked() {
        return TO.eb.flatMap((OO => {
          var DO;
          const MO = null !== (DO = this.marks.get(OO)) && void 0 !== DO ? DO : IO.marks.get(OO);
          return void 0 === MO ? [] : [
            [OO, MO]
          ]
        }))
      }
    }
    const IO = new HO;

    function uO(OO) {
      IO.mark(OO)
    }
  },
  12902: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      importClientLoad: () => zO,
      loadWasmPlay: () => wO,
      loadWasmPlayAhead: () => CO,
      loadWasmPreviews: () => ZO
    });
    var TO = MO(6065),
      SO = MO(3223),
      HO = MO(2978),
      IO = MO(7201),
      uO = MO(5102),
      kO = MO(7233),
      aO = MO(12909),
      QO = MO(5879),
      LO = MO(18);
    let gO = null;

    function zO() {
      return Promise.all([MO.e(110), MO.e(125), MO.e(315), MO.e(200), MO.e(172), MO.e(295), MO.e(322), MO.e(199), MO.e(321), MO.e(86)]).then((() => MO(43859)))
    }

    function EO() {
      return Promise.all([MO.e(106), MO.e(110), MO.e(125), MO.e(315), MO.e(200), MO.e(172), MO.e(295), MO.e(322), MO.e(294), MO.e(199), MO.e(109), MO.e(337), MO.e(318), MO.e(352), MO.e(325), MO.e(321), MO.e(129), MO.e(353), MO.e(93)]).then((() => MO(43914)))
    }

    function PO() {
      Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(125), MO.e(350), MO.e(351), MO.e(115), MO.e(337), MO.e(323), MO.e(314), MO.e(129), MO.e(66)]).then((() => MO(44130))).catch((() => {}))
    }
    let xO = null,
      XO = !1;

    function pO() {
      MO.e(355).then((() => MO(44206))).then((OO => {
        OO.loadIconPack()
      }), (OO => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", OO)
      }))
    }

    function wO() {
      return IO.d.cancelDownloadForJoin(), (0, uO.e)(), (0, SO.f)(), (0, kO.d)(), (0, HO.l)(), xO = null, (0, QO.h)() && (0, HO.v)(pO), (0, QO.e)() && (XO || (XO = !0, LO.k.subscribe("gameJoined", (() => {
        xO = null
      })), LO.k.subscribe("gamePlayable", (() => {
        xO = performance.now()
      }))), MO.e(55).then((() => MO(44212))).then((OO => {
        let {
          startJsHeapCutReport: DO
        } = OO;
        DO(xO)
      })).catch((OO => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", OO)
      }))), PO(), zO().then((OO => {
        let {
          startJoinLoad: DO
        } = OO;
        DO()
      }), (() => {})), gO ??= EO().then((OO => ((0, aO.f)("phase_chunk"), OO.startWasmPlay(), (0, aO.f)("phase_start"), OO.followPageUiPack((OO => {
        TO.b.showGamePack(OO)
      })), OO)), (OO => {
        throw gO = null, OO
      })), gO
    }

    function CO() {
      return PO(), MO.e(164).then((() => MO(44219))).catch((() => {})), EO().then((() => {
        (0, aO.f)("phase_chunk")
      }))
    }

    function ZO() {
      return EO().then((OO => {
        OO.startWasmPreviews(), OO.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);