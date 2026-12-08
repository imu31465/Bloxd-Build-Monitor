export const id = 197;
export const ids = [197];
export const modules = {
  11328: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => GP
    });
    var AP = RP(886),
      fP = RP(2052);
    class sP {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(PP) || this.marks.set(PP, JP)
      }
      markAnswer(PP, JP) {
        this.mark("ahead" === PP ? "phase_ahead_answered" : "phase_own_answered", JP.at);
        const RP = "ahead" === PP ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === JP.askedAt || this.asks.has(RP) || this.asks.set(RP, {
          sentAtMs: JP.askedAt,
          readAtMs: JP.at
        })
      }
      arrivals() {
        return AP.O.flatMap((PP => {
          const JP = this.asks.get(PP),
            RP = void 0 === JP ? void 0 : (0, fP.c)(JP.sentAtMs, JP.readAtMs);
          return void 0 === RP ? [] : [
            [PP, RP]
          ]
        }))
      }
      marked() {
        return AP.O.flatMap((PP => {
          var JP;
          const RP = null !== (JP = this.marks.get(PP)) && void 0 !== JP ? JP : SP.marks.get(PP);
          return void 0 === RP ? [] : [
            [PP, RP]
          ]
        }))
      }
    }
    const SP = new sP;

    function GP(PP) {
      SP.mark(PP)
    }
  },
  11324: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      importClientLoad: () => gP,
      loadWasmPlay: () => yP,
      loadWasmPlayAhead: () => zP,
      loadWasmPreviews: () => pP
    });
    var AP = RP(5319),
      fP = RP(2897),
      sP = RP(2772),
      SP = RP(6326),
      GP = RP(4639),
      lP = RP(6356),
      wP = RP(11328);
    let IP = null;

    function gP() {
      return Promise.all([RP.e(101), RP.e(120), RP.e(148), RP.e(270), RP.e(165), RP.e(166), RP.e(275), RP.e(80)]).then((() => RP(45198)))
    }

    function jP() {
      return Promise.all([RP.e(97), RP.e(101), RP.e(120), RP.e(148), RP.e(270), RP.e(165), RP.e(166), RP.e(245), RP.e(194), RP.e(308), RP.e(119), RP.e(275), RP.e(259), RP.e(344), RP.e(85)]).then((() => RP(45233)))
    }

    function vP() {
      Promise.all([RP.e(94), RP.e(98), RP.e(95), RP.e(99), RP.e(96), RP.e(97), RP.e(120), RP.e(342), RP.e(343), RP.e(116), RP.e(231), RP.e(276), RP.e(259), RP.e(60)]).then((() => RP(45383))).catch((() => {}))
    }

    function yP() {
      return SP.b.cancelDownloadForJoin(), (0, GP.b)(), (0, fP.f)(), (0, lP.f)(), (0, sP.i)(), vP(), gP().then((PP => {
        let {
          startJoinLoad: JP
        } = PP;
        JP()
      }), (() => {})), IP ??= jP().then((PP => ((0, wP.d)("phase_chunk"), PP.startWasmPlay(), (0, wP.d)("phase_start"), PP.followPageUiPack((PP => {
        AP.c.showGamePack(PP)
      })), PP)), (PP => {
        throw IP = null, PP
      })), IP
    }

    function zP() {
      return vP(), RP.e(140).then((() => RP(45425))).catch((() => {})), jP().then((() => {
        (0, wP.d)("phase_chunk")
      }))
    }

    function pP() {
      return jP().then((PP => {
        PP.startWasmPreviews(), PP.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);