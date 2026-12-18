export const id = 229;
export const ids = [229];
export const modules = {
  13010: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => te
    });
    var Me = Ne(916),
      qe = Ne(2293);
    class ye {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ee) || this.marks.set(ee, Pe)
      }
      markAnswer(ee, Pe) {
        this.mark("ahead" === ee ? "phase_ahead_answered" : "phase_own_answered", Pe.at);
        const Ne = "ahead" === ee ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Pe.askedAt || this.asks.has(Ne) || this.asks.set(Ne, {
          sentAtMs: Pe.askedAt,
          readAtMs: Pe.at
        })
      }
      arrivals() {
        return Me.$.flatMap((ee => {
          const Pe = this.asks.get(ee),
            Ne = void 0 === Pe ? void 0 : (0, qe.h)(Pe.sentAtMs, Pe.readAtMs);
          return void 0 === Ne ? [] : [
            [ee, Ne]
          ]
        }))
      }
      marked() {
        return Me.$.flatMap((ee => {
          var Pe;
          const Ne = null !== (Pe = this.marks.get(ee)) && void 0 !== Pe ? Pe : Ye.marks.get(ee);
          return void 0 === Ne ? [] : [
            [ee, Ne]
          ]
        }))
      }
    }
    const Ye = new ye;

    function te(ee) {
      Ye.mark(ee)
    }
  },
  13003: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      importClientLoad: () => Le,
      loadWasmPlay: () => de,
      loadWasmPlayAhead: () => Ve,
      loadWasmPreviews: () => Fe
    });
    var Me = Ne(6197),
      qe = Ne(3258),
      ye = Ne(3053),
      Ye = Ne(7269),
      te = Ne(5186),
      le = Ne(7310),
      se = Ne(13010),
      Qe = Ne(6005),
      xe = Ne(29);
    let Re = null;

    function Le() {
      return Promise.all([Ne.e(110), Ne.e(125), Ne.e(315), Ne.e(200), Ne.e(172), Ne.e(295), Ne.e(322), Ne.e(199), Ne.e(321), Ne.e(86)]).then((() => Ne(43759)))
    }

    function me() {
      return Promise.all([Ne.e(106), Ne.e(110), Ne.e(125), Ne.e(315), Ne.e(200), Ne.e(172), Ne.e(295), Ne.e(322), Ne.e(294), Ne.e(199), Ne.e(109), Ne.e(337), Ne.e(318), Ne.e(354), Ne.e(353), Ne.e(325), Ne.e(321), Ne.e(129), Ne.e(355), Ne.e(93)]).then((() => Ne(43827)))
    }

    function he() {
      Promise.all([Ne.e(104), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(125), Ne.e(351), Ne.e(352), Ne.e(115), Ne.e(337), Ne.e(323), Ne.e(314), Ne.e(129), Ne.e(66)]).then((() => Ne(44045))).catch((() => {}))
    }
    let ue = null,
      He = !1;

    function Xe() {
      Ne.e(357).then((() => Ne(44098))).then((ee => {
        ee.loadIconPack()
      }), (ee => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ee)
      }))
    }

    function de() {
      return Ye.e.cancelDownloadForJoin(), (0, te.d)(), (0, qe.f)(), (0, le.g)(), (0, ye.j)(), ue = null, (0, Qe.m)() && (0, ye.s)(Xe), (0, Qe.l)() && (He || (He = !0, xe.l.subscribe("gameJoined", (() => {
        ue = null
      })), xe.l.subscribe("gamePlayable", (() => {
        ue = performance.now()
      }))), Ne.e(55).then((() => Ne(44106))).then((ee => {
        let {
          startJsHeapCutReport: Pe
        } = ee;
        Pe(ue)
      })).catch((ee => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ee)
      }))), he(), Le().then((ee => {
        let {
          startJoinLoad: Pe
        } = ee;
        Pe()
      }), (() => {})), Re ??= me().then((ee => ((0, se.d)("phase_chunk"), ee.startWasmPlay(), (0, se.d)("phase_start"), ee.followPageUiPack((ee => {
        Me.d.showGamePack(ee)
      })), ee)), (ee => {
        throw Re = null, ee
      })), Re
    }

    function Ve() {
      return he(), Ne.e(164).then((() => Ne(44108))).catch((() => {})), me().then((() => {
        (0, se.d)("phase_chunk")
      }))
    }

    function Fe() {
      return me().then((ee => {
        ee.startWasmPreviews(), ee.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);