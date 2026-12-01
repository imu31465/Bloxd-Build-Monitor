export const id = 191;
export const ids = [191];
export const modules = {
  10425: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      c: () => Ne
    });
    var Be = Pe(207);
    class fe {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ee) || this.marks.set(ee, Me)
      }
      marked() {
        return Be.T.flatMap((ee => {
          var Me;
          const Pe = null !== (Me = this.marks.get(ee)) && void 0 !== Me ? Me : Ee.marks.get(ee);
          return void 0 === Pe ? [] : [
            [ee, Pe]
          ]
        }))
      }
    }
    const Ee = new fe;

    function Ne(ee) {
      Ee.mark(ee)
    }
  },
  10419: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      importClientLoad: () => Ke,
      loadWasmPlay: () => de,
      loadWasmPlayAhead: () => me,
      loadWasmPreviews: () => Oe
    });
    var Be = Pe(4601),
      fe = Pe(3206),
      Ee = Pe(2518),
      Ne = Pe(5659),
      Qe = Pe(4969),
      Fe = Pe(5685),
      ge = Pe(10425);
    let Ue = null;

    function Ke() {
      return Promise.all([Pe.e(95), Pe.e(112), Pe.e(138), Pe.e(256), Pe.e(160), Pe.e(159), Pe.e(261), Pe.e(75)]).then((() => Pe(43647)))
    }

    function ke() {
      return Promise.all([Pe.e(92), Pe.e(95), Pe.e(112), Pe.e(138), Pe.e(256), Pe.e(160), Pe.e(159), Pe.e(235), Pe.e(187), Pe.e(258), Pe.e(110), Pe.e(245), Pe.e(261), Pe.e(80)]).then((() => Pe(43680)))
    }

    function ie() {
      Promise.all([Pe.e(89), Pe.e(93), Pe.e(90), Pe.e(91), Pe.e(92), Pe.e(112), Pe.e(109), Pe.e(319), Pe.e(222), Pe.e(292), Pe.e(259), Pe.e(245), Pe.e(58)]).then((() => Pe(43820))).catch((() => {}))
    }

    function de() {
      return Ne.d.cancelDownloadForJoin(), (0, Qe.d)(), (0, fe.f)(), (0, Fe.f)(), (0, Ee.g)(), ie(), Ke().then((ee => {
        let {
          startJoinLoad: Me
        } = ee;
        Me()
      }), (() => {})), Ue ??= ke().then((ee => ((0, ge.c)("phase_chunk"), ee.startWasmPlay(), (0, ge.c)("phase_start"), ee.followPageUiPack((ee => {
        Be.e.showGamePack(ee)
      })), ee)), (ee => {
        throw Ue = null, ee
      })), Ue
    }

    function me() {
      return ie(), Pe.e(131).then((() => Pe(43853))).catch((() => {})), ke().then((() => {
        (0, ge.c)("phase_chunk")
      }))
    }

    function Oe() {
      return ke().then((ee => {
        ee.startWasmPreviews(), ee.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);