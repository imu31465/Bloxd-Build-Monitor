export const id = 287;
export const ids = [287, 288];
export const modules = {
  38583: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      reportJsMainStall: () => te,
      resetJsMainStallReport: () => le
    });
    var Me = Ne(38589),
      qe = Ne(2429),
      ye = Ne(38596);
    let Ye = !1;

    function te(ee, Pe, Ne, te) {
      Ye || (Ye = !0, (0, qe.reportClientError)("wasm_load", (0, ye.e)(ee, Pe, Ne, te, (0, ye.f)()), "JS-mainStall", !0, Me.CAPPED_COUNTS_VISIT_CAP))
    }

    function le() {
      Ye = !1
    }
  },
  38596: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      f: () => ye
    });
    var Me = Ne(961),
      qe = Ne(38598);

    function ye() {
      var ee;
      return null !== (ee = (0, Me.A)()) && void 0 !== ee ? ee : "unknown"
    }

    function Ye(ee, Pe, Ne, Me, ye) {
      const Ye = null === Pe ? "untimed" : `${Math.round(Pe)} ms`;
      return `frames stalled, ${Ne}, gpu ${(0,qe.e)(ye)}, blocking ${Ye}, drawn ${Math.round(ee)} ms apart, timers ${Me.timers}, timer gap ${Math.round(Me.longestGapMs)} ms`
    }
  },
  38589: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      CAPPED_COUNTS_VISIT_CAP: () => ye,
      reportCappedWasmFailure: () => le,
      reportUncappedWasmFailure: () => te,
      reportWasmCrash: () => qe,
      reportWasmFailure: () => Ye
    });
    var Me = Ne(2429);

    function qe(ee) {
      (0, Me.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const ye = Me.MAX_ERRORS_PER_VISIT - 4;

    function Ye(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, Me.MAX_ERRORS_PER_VISIT, {
        context: qe
      })
    }

    function te(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, 1 / 0, {
        context: qe
      })
    }

    function le(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, ye, {
        context: qe
      })
    }
  },
  38598: (ee, Pe, Ne) => {
    function Me(ee) {
      return String(ee).replace(/\d/g, (ee => String.fromCharCode(97 + Number(ee))))
    }
    Ne.d(Pe, {
      e: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);