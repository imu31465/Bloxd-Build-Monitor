export const id = 238;
export const ids = [238, 239];
export const modules = {
  36893: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      reportJsMainStall: () => ne,
      resetJsMainStallReport: () => Ye
    });
    var le = je(36900),
      Me = je(2174),
      ae = je(36908);
    let Re = !1;

    function ne(ee, Qe, je, ne) {
      Re || (Re = !0, (0, Me.reportClientError)("wasm_load", (0, ae.d)(ee, Qe, je, ne, (0, ae.g)()), "JS-mainStall", !0, le.CAPPED_COUNTS_VISIT_CAP))
    }

    function Ye() {
      Re = !1
    }
  },
  36908: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => Re
    });
    var le = je(909),
      Me = je(795),
      ae = je(36913);

    function Re() {
      var ee, Qe, je;
      return null !== (ee = (0, le.l)(null !== (Qe = null === (je = (0, Me.h)()) || void 0 === je ? void 0 : je.renderer) && void 0 !== Qe ? Qe : null, (0, Me.g)())) && void 0 !== ee ? ee : "unknown"
    }

    function ne(ee, Qe, je, le, Me) {
      const Re = null === Qe ? "untimed" : `${Math.round(Qe)} ms`;
      return `frames stalled, ${je}, gpu ${(0,ae.e)(Me)}, blocking ${Re}, drawn ${Math.round(ee)} ms apart, timers ${le.timers}, timer gap ${Math.round(le.longestGapMs)} ms`
    }
  },
  36900: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CAPPED_COUNTS_VISIT_CAP: () => ae,
      reportCappedWasmFailure: () => Ye,
      reportUncappedWasmFailure: () => ne,
      reportWasmCrash: () => Me,
      reportWasmFailure: () => Re
    });
    var le = je(2174);

    function Me(ee) {
      (0, le.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const ae = le.MAX_ERRORS_PER_VISIT - 4;

    function Re(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, le.MAX_ERRORS_PER_VISIT, {
        context: Me
      })
    }

    function ne(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, 1 / 0, {
        context: Me
      })
    }

    function Ye(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, ae, {
        context: Me
      })
    }
  },
  36913: (ee, Qe, je) => {
    function le(ee) {
      return String(ee).replace(/\d/g, (ee => String.fromCharCode(97 + Number(ee))))
    }
    je.d(Qe, {
      e: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);