export const id = 229;
export const ids = [229, 230];
export const modules = {
  35918: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      reportJsMainStall: () => Qe,
      resetJsMainStallReport: () => Fe
    });
    var Be = Pe(35920),
      fe = Pe(2070),
      Ee = Pe(35929);
    let Ne = !1;

    function Qe(ee, Me, Pe, Qe) {
      Ne || (Ne = !0, (0, fe.reportClientError)("wasm_load", (0, Ee.d)(ee, Me, Pe, Qe, (0, Ee.f)()), "JS-mainStall", !0, Be.CAPPED_COUNTS_VISIT_CAP))
    }

    function Fe() {
      Ne = !1
    }
  },
  35929: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      f: () => Ne
    });
    var Be = Pe(270),
      fe = Pe(143),
      Ee = Pe(35932);

    function Ne() {
      var ee, Me, Pe;
      return null !== (ee = (0, Be.f)(null !== (Me = null === (Pe = (0, fe.s)()) || void 0 === Pe ? void 0 : Pe.renderer) && void 0 !== Me ? Me : null, (0, fe.o)())) && void 0 !== ee ? ee : "unknown"
    }

    function Qe(ee, Me, Pe, Be, fe) {
      const Ne = null === Me ? "untimed" : `${Math.round(Me)} ms`;
      return `frames stalled, ${Pe}, gpu ${(0,Ee.e)(fe)}, blocking ${Ne}, drawn ${Math.round(ee)} ms apart, timers ${Be.timers}, timer gap ${Math.round(Be.longestGapMs)} ms`
    }
  },
  35920: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CAPPED_COUNTS_VISIT_CAP: () => Ee,
      reportCappedWasmFailure: () => Fe,
      reportUncappedWasmFailure: () => Qe,
      reportWasmCrash: () => fe,
      reportWasmFailure: () => Ne
    });
    var Be = Pe(2070);

    function fe(ee) {
      (0, Be.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const Ee = Be.MAX_ERRORS_PER_VISIT - 4;

    function Ne(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, Be.MAX_ERRORS_PER_VISIT, {
        context: fe
      })
    }

    function Qe(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, 1 / 0, {
        context: fe
      })
    }

    function Fe(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, Ee, {
        context: fe
      })
    }
  },
  35932: (ee, Me, Pe) => {
    function Be(ee) {
      return String(ee).replace(/\d/g, (ee => String.fromCharCode(97 + Number(ee))))
    }
    Pe.d(Me, {
      e: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);