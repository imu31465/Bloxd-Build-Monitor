export const id = 21;
export const ids = [21];
export const modules = {
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  39165: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => fe,
      g: () => Ee
    });
    var Be = Pe(59);

    function fe(ee) {
      return Qe(ee, Fe)
    }

    function Ee(ee) {
      return Qe(ee, ge)
    }

    function Ne(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function Qe(ee, Me) {
      const [, Pe] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        if (0 === ee) return;
        const Be = window.setInterval((() => {
          const Be = Me(ee);
          Pe((Me => (null === Me || void 0 === Me ? void 0 : Me.endsAt) === ee && Me.value === Be ? Me : {
            endsAt: ee,
            value: Be
          }))
        }), 250);
        return () => {
          window.clearInterval(Be)
        }
      }), [ee, Me]), Me(ee)
    }

    function Fe(ee) {
      return (ee - performance.now()) / 1e3
    }

    function ge(ee) {
      return Math.max(0, Math.ceil(Fe(ee)))
    }
  },
  39206: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    const Be = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function fe(ee, Me, Pe) {
      const fe = Math.abs(ee - Me),
        Ee = Date.now() - Pe;
      for (const Ne of Be)
        if (ee < Ne.maxDist) return fe >= Ne.hardUpdateDist || Ee > Ne.timeBetweenSoftChecks && fe >= Ne.softUpdateDist;
      return !1
    }
  },
  41036: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => Qe
    });
    var Be = Pe(349),
      fe = Pe(36133),
      Ee = Pe(4737);

    function Ne(ee) {
      const Me = (0, Ee.e)(ee);
      return (0, Be.Vb)(ee, void 0 === Me ? void 0 : (0, fe.displayNameOf)(Me))
    }

    function Qe(ee, Me) {
      return ee(Ne(Me))
    }
  },
  41041: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => Qe,
      l: () => Ne
    });
    var Be = Pe(869);
    const fe = "(max-height: 420px), (max-width: 650px)";

    function Ee() {
      return (0, Be.d)(fe)
    }

    function Ne(ee) {
      return (0, Be.l)(fe, ee)
    }

    function Qe() {
      return (0, Be.h)(fe)
    }
  },
  41046: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      g: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee) {
      let Me = Be.get(ee);
      return Me || (Me = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Be.set(ee, Me)), Me
    }

    function Ee(ee, Me) {
      const Pe = fe(ee);
      Pe.hidden !== Me && (Pe.hidden = Me, ee.hidden = Me)
    }

    function Ne(ee, Me, Pe) {
      const Be = fe(ee);
      Be.x === Me && Be.y === Pe || (Be.x = Me, Be.y = Pe, ee.style.translate = `${Me}vw ${Pe}vh`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);