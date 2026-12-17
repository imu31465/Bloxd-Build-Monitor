export const id = 229;
export const ids = [229];
export const modules = {
  13213: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => KU
    });
    var nU = eU(926),
      FU = eU(2311);
    class OU {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(UU) || this.marks.set(UU, jU)
      }
      markAnswer(UU, jU) {
        this.mark("ahead" === UU ? "phase_ahead_answered" : "phase_own_answered", jU.at);
        const eU = "ahead" === UU ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === jU.askedAt || this.asks.has(eU) || this.asks.set(eU, {
          sentAtMs: jU.askedAt,
          readAtMs: jU.at
        })
      }
      arrivals() {
        return nU.N.flatMap((UU => {
          const jU = this.asks.get(UU),
            eU = void 0 === jU ? void 0 : (0, FU.f)(jU.sentAtMs, jU.readAtMs);
          return void 0 === eU ? [] : [
            [UU, eU]
          ]
        }))
      }
      marked() {
        return nU.N.flatMap((UU => {
          var jU;
          const eU = null !== (jU = this.marks.get(UU)) && void 0 !== jU ? jU : pU.marks.get(UU);
          return void 0 === eU ? [] : [
            [UU, eU]
          ]
        }))
      }
    }
    const pU = new OU;

    function KU(UU) {
      pU.mark(UU)
    }
  },
  13211: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      importClientLoad: () => lU,
      loadWasmPlay: () => tU,
      loadWasmPlayAhead: () => HU,
      loadWasmPreviews: () => DU
    });
    var nU = eU(6252),
      FU = eU(3332),
      OU = eU(3094),
      pU = eU(7363),
      KU = eU(5281),
      TU = eU(7406),
      wU = eU(13213),
      qU = eU(6075),
      uU = eU(22);
    let AU = null;

    function lU() {
      return Promise.all([eU.e(110), eU.e(125), eU.e(315), eU.e(200), eU.e(172), eU.e(295), eU.e(322), eU.e(199), eU.e(321), eU.e(86)]).then((() => eU(44210)))
    }

    function JU() {
      return Promise.all([eU.e(106), eU.e(110), eU.e(125), eU.e(315), eU.e(200), eU.e(172), eU.e(295), eU.e(322), eU.e(294), eU.e(199), eU.e(109), eU.e(337), eU.e(318), eU.e(352), eU.e(325), eU.e(321), eU.e(129), eU.e(353), eU.e(93)]).then((() => eU(44262)))
    }

    function WU() {
      Promise.all([eU.e(104), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(125), eU.e(350), eU.e(351), eU.e(115), eU.e(337), eU.e(323), eU.e(314), eU.e(129), eU.e(66)]).then((() => eU(44461))).catch((() => {}))
    }
    let aU = null,
      zU = !1;

    function fU() {
      eU.e(355).then((() => eU(44514))).then((UU => {
        UU.loadIconPack()
      }), (UU => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", UU)
      }))
    }

    function tU() {
      return pU.b.cancelDownloadForJoin(), (0, KU.e)(), (0, FU.g)(), (0, TU.e)(), (0, OU.h)(), aU = null, (0, qU.k)() && (0, OU.t)(fU), (0, qU.i)() && (zU || (zU = !0, uU.m.subscribe("gameJoined", (() => {
        aU = null
      })), uU.m.subscribe("gamePlayable", (() => {
        aU = performance.now()
      }))), eU.e(55).then((() => eU(44520))).then((UU => {
        let {
          startJsHeapCutReport: jU
        } = UU;
        jU(aU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", UU)
      }))), WU(), lU().then((UU => {
        let {
          startJoinLoad: jU
        } = UU;
        jU()
      }), (() => {})), AU ??= JU().then((UU => ((0, wU.f)("phase_chunk"), UU.startWasmPlay(), (0, wU.f)("phase_start"), UU.followPageUiPack((UU => {
        nU.e.showGamePack(UU)
      })), UU)), (UU => {
        throw AU = null, UU
      })), AU
    }

    function HU() {
      return WU(), eU.e(164).then((() => eU(44522))).catch((() => {})), JU().then((() => {
        (0, wU.f)("phase_chunk")
      }))
    }

    function DU() {
      return JU().then((UU => {
        UU.startWasmPreviews(), UU.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);