export const id = 20;
export const ids = [20];
export const modules = {
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  38770: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      e: () => aC,
      i: () => PC
    });
    var oC = lC(81);

    function aC(CC) {
      return KC(CC, LC)
    }

    function PC(CC) {
      return KC(CC, vC)
    }

    function AC(CC) {
      return `${Math.floor(CC/60)}:${String(CC%60).padStart(2,"0")}`
    }

    function KC(CC, DC) {
      const [, lC] = (0, oC.useState)(null);
      return (0, oC.useEffect)((() => {
        if (0 === CC) return;
        const oC = window.setInterval((() => {
          const oC = DC(CC);
          lC((DC => (null === DC || void 0 === DC ? void 0 : DC.endsAt) === CC && DC.value === oC ? DC : {
            endsAt: CC,
            value: oC
          }))
        }), 250);
        return () => {
          window.clearInterval(oC)
        }
      }), [CC, DC]), DC(CC)
    }

    function LC(CC) {
      return (CC - performance.now()) / 1e3
    }

    function vC(CC) {
      return Math.max(0, Math.ceil(LC(CC)))
    }
  },
  38808: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    const oC = [{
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

    function aC(CC, DC, lC) {
      const aC = Math.abs(CC - DC),
        PC = Date.now() - lC;
      for (const AC of oC)
        if (CC < AC.maxDist) return aC >= AC.hardUpdateDist || PC > AC.timeBetweenSoftChecks && aC >= AC.softUpdateDist;
      return !1
    }
  },
  40557: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      h: () => KC
    });
    var oC = lC(382),
      aC = lC(35846),
      PC = lC(4738);

    function AC(CC) {
      const DC = (0, PC.c)(CC);
      return (0, oC.ac)(CC, void 0 === DC ? void 0 : (0, aC.displayNameOf)(DC))
    }

    function KC(CC, DC) {
      return CC(AC(DC))
    }
  },
  40566: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      h: () => KC,
      k: () => AC
    });
    var oC = lC(850);
    const aC = "(max-height: 420px), (max-width: 650px)";

    function PC() {
      return (0, oC.b)(aC)
    }

    function AC(CC) {
      return (0, oC.h)(aC, CC)
    }

    function KC() {
      return (0, oC.f)(aC)
    }
  },
  40568: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      f: () => PC
    });
    const oC = new WeakMap;

    function aC(CC) {
      let DC = oC.get(CC);
      return DC || (DC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, oC.set(CC, DC)), DC
    }

    function PC(CC, DC) {
      const lC = aC(CC);
      lC.hidden !== DC && (lC.hidden = DC, CC.hidden = DC)
    }

    function AC(CC, DC, lC) {
      const oC = aC(CC);
      oC.x === DC && oC.y === lC || (oC.x = DC, oC.y = lC, CC.style.translate = `${DC}vw ${lC}vh`)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);