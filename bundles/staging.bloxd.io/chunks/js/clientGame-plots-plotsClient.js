export const id = 26;
export const ids = [26];
export const modules = {
  38756: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => iC,
      j: () => hC,
      m: () => cC
    });
    var oC = lC(35823),
      aC = lC(3597),
      PC = lC(3603),
      AC = lC(10116),
      KC = lC(1692),
      LC = lC(81),
      vC = lC(100),
      bC = lC(1431);

    function cC() {
      var CC;
      return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
        children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function hC(CC) {
      var DC;
      let {
        show: lC
      } = CC;
      (0, KC.k)(aC.g, (0, aC.w)());
      const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
      return (0, LC.useEffect)((() => {
        var CC;
        lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
      }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
        showing: lC,
        globallyUniqueKey: "clientGameMenu",
        children: null === vC || void 0 === vC ? void 0 : vC.content
      })
    }
    const kC = new Map,
      QC = new Set;

    function rC(CC, DC) {
      DC ? kC.set(CC, DC) : kC.delete(CC);
      for (const lC of QC) lC()
    }

    function yC(CC) {
      let {
        placement: DC = "bottom"
      } = CC;
      const lC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const CC = lC.current;
        return rC(DC, CC), () => {
          kC.get(DC) === CC && rC(DC, null)
        }
      }), [DC]), (0, bC.jsx)("div", {
        ref: lC,
        id: `clientGameHud-${DC}`,
        style: {
          display: "contents"
        }
      })
    }

    function iC(CC) {
      let {
        children: DC,
        placement: lC = "bottom"
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => {
        var CC;
        return null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null
      }));
      return (0, LC.useEffect)((() => {
        const CC = () => {
          var CC;
          aC(null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null)
        };
        return QC.add(CC), CC(), () => {
          QC.delete(CC)
        }
      }), [lC]), oC ? (0, vC.createPortal)(DC, oC) : null
    }
  },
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
  38939: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => uC,
      e: () => nC,
      i: () => wC,
      k: () => QC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(81),
      AC = lC(100),
      KC = lC(1627),
      LC = lC(1700),
      vC = lC(1621),
      bC = lC(1413),
      cC = lC(1312),
      hC = lC(38943),
      kC = lC(1431);

    function QC(CC) {
      const [DC, lC] = (0, PC.useState)((() => (0, hC.j)(CC)));
      return (0, PC.useEffect)((() => (lC((0, hC.j)(CC)), (0, hC.J)((() => {
        lC((0, hC.j)(CC))
      })))), [CC]), DC
    }

    function rC(CC, DC) {
      "function" === typeof CC ? CC(DC) : CC && (CC.current = DC)
    }

    function yC(CC) {
      let {
        tutorial: DC,
        step: lC,
        enabled: oC = !0
      } = CC;
      const aC = QC(DC);
      return oC && aC === lC
    }

    function iC(CC, DC) {
      const lC = (0, hC.m)(CC),
        oC = lC.indexOf(DC);
      return !lC.slice(oC + 1).some((DC => (0, hC.u)(CC, DC)))
    }

    function XC(CC, DC, lC, oC) {
      let {
        tutorial: aC,
        step: PC,
        waitForClick: AC = !1,
        onPrevious: KC
      } = CC;
      const LC = DC && (0, hC.r)(aC, PC),
        vC = DC && !iC(aC, PC),
        cC = AC ? oC : lC;
      let kC = null;
      LC ? kC = () => {
        null === KC || void 0 === KC || KC(), (0, hC.n)(aC, PC)
      } : vC && (kC = () => {
        (0, hC.h)(aC)
      }), (0, bC.r)("popup", null !== cC && void 0 !== cC ? cC : lC, kC, DC && null !== cC, null, LC ? void 0 : "controller:menusSkipTutorial")
    }

    function RC(CC) {
      let {
        tutorial: DC,
        step: lC,
        text: oC,
        waitForClick: aC = !1,
        onPrevious: PC
      } = CC;
      const {
        t: AC
      } = (0, cC.E)(), KC = iC(DC, lC);
      return (0, kC.jsxs)(kC.Fragment, {
        children: [(0, kC.jsx)("div", {
          className: "TutorialStepText",
          children: oC
        }), (0, kC.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, hC.r)(DC, lC) && (0, kC.jsx)(LC.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === PC || void 0 === PC || PC(), (0, hC.n)(DC, lC)
            },
            children: AC("tutorial:back")
          }), !aC && (0, kC.jsx)(LC.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hC.d)(lC)
            },
            padDefaultFocus: !0,
            children: AC(KC ? "tutorial:done" : "tutorial:next")
          }), !KC && (0, kC.jsx)(LC.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hC.h)(DC)
            },
            children: AC("tutorial:skip")
          })]
        })]
      })
    }
    const EC = 6;

    function xC(CC) {
      let {
        rect: DC,
        margin: lC
      } = CC;
      const oC = Math.max(0, DC.top - lC),
        aC = DC.bottom + lC,
        PC = Math.max(0, DC.left - lC),
        AC = DC.right + lC;
      return (0, kC.jsxs)(kC.Fragment, {
        children: [(0, kC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: oC
          }
        }), (0, kC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aC,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, kC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: oC,
            left: 0,
            width: PC,
            height: aC - oC
          }
        }), (0, kC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: oC,
            left: AC,
            right: 0,
            height: aC - oC
          }
        })]
      })
    }

    function nC(CC) {
      let {
        target: DC,
        placement: lC,
        boxRef: oC,
        className: LC,
        spotlight: bC = !0,
        spotlightMargin: cC = EC,
        children: hC
      } = CC;
      const {
        getArrowProps: QC,
        getTooltipProps: rC,
        setTooltipRef: yC,
        setTriggerRef: iC,
        update: XC
      } = (0, KC.b)({
        placement: lC,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, cC]
      });
      (0, PC.useLayoutEffect)((() => {
        iC(DC)
      }), [DC, iC]);
      const RC = function(CC, DC) {
        const [lC, oC] = (0, PC.useState)(null);
        return (0, PC.useEffect)((() => {
          if (!DC || !CC) return void oC(null);
          let lC = 0,
            aC = null;
          const PC = () => {
            const DC = CC.getBoundingClientRect();
            aC && DC.left === aC.left && DC.top === aC.top && DC.width === aC.width && DC.height === aC.height || (aC = DC, oC(DC)), lC = requestAnimationFrame(PC)
          };
          return PC(), () => {
            cancelAnimationFrame(lC)
          }
        }), [CC, DC]), lC
      }(DC, bC);
      (0, PC.useEffect)((() => {
        null === XC || void 0 === XC || XC()
      }), [RC, XC]), (0, PC.useEffect)((() => {
        if (bC || !DC || !XC) return;
        const CC = new ResizeObserver((() => {
          XC()
        }));
        return CC.observe(DC), DC.parentElement && CC.observe(DC.parentElement), () => {
          CC.disconnect()
        }
      }), [DC, bC, XC]), (0, PC.useEffect)((() => {
        bC && (null === DC || void 0 === DC || DC.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [DC, bC]);
      const nC = (0, PC.useCallback)((CC => {
        yC(CC), oC && (oC.current = CC)
      }), [yC, oC]);
      return (0, AC.createPortal)((0, kC.jsxs)(kC.Fragment, {
        children: [RC && (0, kC.jsx)(xC, {
          rect: RC,
          margin: cC
        }), (0, kC.jsxs)("div", {
          ref: nC,
          ...rC({
            className: aC()("tooltip-container SmallTextLight TutorialStep", LC)
          }),
          children: [hC, (0, kC.jsx)("div", {
            ...QC({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, vC.g)())
    }
    const wC = (0, PC.forwardRef)((function(CC, DC) {
      let {
        placement: lC = "right",
        children: oC,
        ...aC
      } = CC;
      const AC = yC(aC),
        KC = (0, PC.useRef)(null),
        LC = (0, PC.useRef)(null);
      XC(aC, AC, KC, LC);
      const [vC, bC] = (0, PC.useState)(null), cC = oC.ref, hC = (0, PC.useCallback)((CC => {
        LC.current = CC, bC(CC), rC(DC, CC), rC(cC, CC)
      }), [DC, cC]);
      return (0, kC.jsxs)(kC.Fragment, {
        children: [(0, PC.cloneElement)(oC, {
          ref: hC
        }), AC && (0, kC.jsx)(nC, {
          target: vC,
          placement: lC,
          boxRef: KC,
          children: (0, kC.jsx)(RC, {
            ...aC
          })
        })]
      })
    }));

    function uC(CC) {
      const DC = yC(CC),
        lC = (0, PC.useRef)(null);
      return XC(CC, DC, lC, null), DC ? (0, AC.createPortal)((0, kC.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, kC.jsx)("div", {
          ref: lC,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, kC.jsx)(RC, {
            ...CC
          })
        })
      }), (0, vC.g)()) : null
    }
  },
  35967: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => LC,
      j: () => vC,
      k: () => bC,
      o: () => QC
    });
    var oC = lC(81),
      aC = lC(4542),
      PC = lC(3691),
      AC = lC(29);
    const KC = 8,
      LC = "InGameHeaderContainer",
      vC = "TopRightElements";

    function bC(CC) {
      const [DC] = (0, aC.b)(), [lC, PC] = (0, oC.useState)(!1);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const DC = document.querySelector(`.${LC}`),
          lC = document.querySelector(`.${vC}`),
          oC = () => {
            const oC = CC.getBoundingClientRect(),
              aC = DC ? DC.getBoundingClientRect().right : 0,
              AC = lC ? lC.getBoundingClientRect().left : window.innerWidth,
              LC = oC.left < aC + KC,
              vC = oC.right > AC - KC;
            PC(LC || vC)
          };
        oC();
        const aC = new ResizeObserver(oC);
        return aC.observe(CC), DC && aC.observe(DC), lC && aC.observe(lC), () => {
          aC.disconnect()
        }
      }), [CC, DC]), lC
    }
    const cC = `.InGameUi .${LC}`,
      hC = [cC, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kC = 1e3;

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aC, LC] = (0, oC.useState)(null);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const oC = new ResizeObserver((() => {
          vC()
        }));
        oC.observe(CC), DC && DC !== CC && oC.observe(DC);
        let aC = [];

        function vC() {
          var PC, AC, vC;
          const bC = CC.getBoundingClientRect(),
            kC = function() {
              const CC = hC.map((CC => document.querySelector(CC))).filter((CC => null !== CC));
              for (const DC of CC) aC.includes(DC) || oC.observe(DC);
              for (const DC of aC) CC.includes(DC) || oC.unobserve(DC);
              return aC = CC, CC
            }(),
            QC = kC.filter((CC => {
              const DC = CC.getBoundingClientRect();
              return DC.width > 0 && DC.height > 0 && bC.left < DC.right + KC && bC.right > DC.left - KC
            }));
          if (0 === QC.length && !lC) return void LC(null);
          const rC = kC.find((CC => CC.matches(cC))),
            yC = Math.max(null !== (PC = null === rC || void 0 === rC ? void 0 : rC.getBoundingClientRect().bottom) && void 0 !== PC ? PC : 0, ...QC.map((CC => CC.getBoundingClientRect().bottom))),
            iC = null !== (AC = null === DC || void 0 === DC || null === (vC = DC.offsetParent) || void 0 === vC ? void 0 : vC.getBoundingClientRect().top) && void 0 !== AC ? AC : 0;
          LC(Math.ceil(yC + KC / 2) - Math.round(iC))
        }
        const bC = setInterval(vC, kC);
        vC(), window.addEventListener("resize", vC);
        const QC = (0, AC.j)(PC.f, vC);
        return () => {
          oC.disconnect(), clearInterval(bC), window.removeEventListener("resize", vC), QC()
        }
      }), [CC, DC, lC]), aC
    }
  },
  40152: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC,
      f: () => oC,
      i: () => KC,
      j: () => aC,
      m: () => AC,
      q: () => PC
    });
    const oC = 1.001,
      aC = .501,
      PC = .025,
      AC = .75,
      KC = .08,
      LC = 4;

    function vC() {
      const CC = aC,
        DC = PC,
        lC = CC - DC / 2,
        oC = (2 * CC - 2 * DC) / (2 * LC - 1),
        AC = [];
      for (const aC of [-lC, lC])
        for (const PC of [-lC, lC])
          for (let lC = 0; lC < LC; lC++) {
            const KC = -CC + DC + oC * (2 * lC + .5);
            AC.push([oC, DC, DC, KC, aC, PC]), AC.push([DC, oC, DC, aC, KC, PC]), AC.push([DC, DC, oC, aC, PC, KC])
          }
      for (const aC of [-lC, lC])
        for (const CC of [-lC, lC])
          for (const oC of [-lC, lC]) AC.push([DC, DC, DC, aC, CC, oC]);
      return AC
    }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  40598: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      g: () => KC,
      k: () => LC
    });
    const oC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aC = [0, 1, 2, 0, 2, 3],
      PC = [4, 5];

    function AC(CC, DC, lC, oC, aC) {
      for (let AC = 0; AC < 6; AC++) PC.includes(AC) === aC && vC(CC, DC, lC, oC, AC)
    }

    function KC(CC, DC, lC, oC) {
      for (let aC = 0; aC < 6; aC++) vC(CC, DC, lC, oC, aC)
    }

    function LC(CC, DC, lC, PC, AC) {
      for (let KC = 0; KC < 6; KC++)
        for (const LC of [0, 1]) {
          const [vC, bC, cC] = [LC + 2, LC + 1, (LC + 3) % 4], hC = CC.length / 3;
          for (const [DC, aC] of [
              [LC, bC],
              [vC, bC],
              [vC, cC],
              [LC, cC]
            ])
            for (let LC = 0; LC < 3; LC++) {
              const vC = oC[3 * (4 * KC + DC) + LC],
                bC = oC[3 * (4 * KC + aC) + LC];
              CC.push((vC + (bC - vC) * AC) * PC / 2 + lC[LC])
            }
          for (const CC of aC) DC.push(hC + CC)
        }
    }

    function vC(CC, DC, lC, PC, AC) {
      let [KC, LC, vC] = lC, [bC, cC, hC] = PC;
      const kC = CC.length / 3;
      for (let aC = 4 * AC; aC < 4 * AC + 4; aC++) CC.push(oC[3 * aC] * bC / 2 + KC, oC[3 * aC + 1] * cC / 2 + LC, oC[3 * aC + 2] * hC / 2 + vC);
      for (const oC of aC) DC.push(kC + oC)
    }
  },
  41722: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      h: () => LC,
      l: () => AC,
      m: () => vC,
      q: () => bC
    });
    var oC = lC(41730),
      aC = lC(40598);
    const PC = .35,
      AC = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      KC = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      LC = [.95, .2, .15];
    class vC {
      constructor() {
        this.groups = []
      }
      add(CC, DC, lC, aC, PC) {
        let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : oC.e;
        for (const oC of this.groups)
          if (hC(oC, aC, PC)) return oC.cells.push(CC, DC, lC), void oC.boxes.push(AC);
        this.groups.push({
          rgb: aC,
          look: PC,
          cells: [CC, DC, lC],
          boxes: [AC]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class bC {
      constructor(CC) {
        this.api = CC, this.shown = []
      }
      show(CC) {
        const DC = [];
        for (const lC of CC) {
          const CC = this.shown.findIndex((CC => {
            let {
              group: DC
            } = CC;
            return hC(DC, lC.rgb, lC.look) && kC(DC, lC)
          })); - 1 === CC ? DC.push(this.build(lC)) : (DC.push(this.shown[CC]), this.shown.splice(CC, 1))
        }
        this.dispose(), this.shown = DC
      }
      dispose() {
        for (const {
            meshes: CC
          }
          of this.shown)
          for (const DC of CC) this.api.disposeGameMesh(DC);
        this.shown = []
      }
      build(CC) {
        const {
          rgb: DC,
          look: lC,
          boxes: oC
        } = CC, AC = [DC[0] + (1 - DC[0]) * PC, DC[1] + (1 - DC[1]) * PC, DC[2] + (1 - DC[2]) * PC], KC = [this.buildMesh(CC.cells, DC, lC.alpha, ((CC, DC, aC, PC) => {
          cC(CC, DC, aC, oC[PC], lC.size, !1)
        })), this.buildMesh(CC.cells, AC, lC.alpha, ((CC, DC, aC, PC) => {
          cC(CC, DC, aC, oC[PC], lC.size, !0)
        }))];
        return lC.crossed && KC.push(this.buildMesh(CC.cells, DC, .9, ((CC, DC, oC) => {
          (0, aC.k)(CC, DC, oC, lC.size + .01, .12)
        }))), {
          group: CC,
          meshes: KC
        }
      }
      buildMesh(CC, DC, lC, oC) {
        const aC = [CC[0], CC[1], CC[2]],
          PC = [],
          AC = [];
        for (let KC = 0; KC < CC.length; KC += 3) oC(PC, AC, [CC[KC] - aC[0] + .5, CC[KC + 1] - aC[1] + .5, CC[KC + 2] - aC[2] + .5], KC / 3);
        return this.api.createGameMesh({
          positions: PC,
          indices: AC
        }, {
          rgb: [DC[0], DC[1], DC[2]],
          alpha: lC
        }, aC)
      }
    }

    function cC(CC, DC, lC, oC, PC, AC) {
      for (let KC = 0; KC < oC.length; KC += 6) {
        const LC = [0, 0, 0],
          vC = [0, 0, 0];
        for (let CC = 0; CC < 3; CC++) LC[CC] = lC[CC] + ((oC[KC + CC] + oC[KC + CC + 3]) / 2 - .5) * PC, vC[CC] = (oC[KC + CC + 3] - oC[KC + CC]) * PC;
        (0, aC.d)(CC, DC, LC, vC, AC)
      }
    }

    function hC(CC, DC, lC) {
      return CC.rgb[0] === DC[0] && CC.rgb[1] === DC[1] && CC.rgb[2] === DC[2] && CC.look === lC
    }

    function kC(CC, DC) {
      if (CC.cells.length !== DC.cells.length) return !1;
      for (let lC = 0; lC < CC.cells.length; lC++)
        if (CC.cells[lC] !== DC.cells[lC]) return !1;
      return CC.boxes.every(((CC, lC) => CC === DC.boxes[lC]))
    }
  },
  41734: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => ho
    });
    const oC = [0, 90, 180, 270],
      aC = "plotsblueprint";
    var PC = lC(81),
      AC = lC(3597),
      KC = lC(22),
      LC = lC(1692),
      vC = lC(2282),
      bC = lC(1312),
      cC = lC(1214),
      hC = lC.n(cC),
      kC = lC(1885),
      QC = lC(41740),
      rC = lC(38756),
      yC = lC(1581),
      iC = lC(2203),
      XC = lC(2267),
      RC = lC(4890),
      EC = lC(2004);

    function xC() {}
    const nC = (0, PC.createContext)({
      hint: null,
      journalRef: xC,
      placementCardRef: xC,
      buildRef: xC
    });
    var wC = lC(29);
    const uC = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      jC = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      SC = ["small", "medium", "large"].flatMap((CC => uC.flat().filter((DC => jC[DC].tier === CC))));

    function BC(CC) {
      return jC[CC]
    }
    const sC = new Map(uC.flatMap((CC => CC.slice(1).map(((DC, lC) => [DC, CC[lC]])))));

    function ZC(CC) {
      var DC;
      return null !== (DC = sC.get(CC)) && void 0 !== DC ? DC : null
    }
    const UC = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function TC(CC, DC) {
      const lC = new Set(CC),
        oC = function(CC) {
          const DC = new Set(CC);
          return new Set(SC.filter((CC => {
            const lC = ZC(CC);
            return null === lC || DC.has(lC)
          })))
        }(lC);
      return SC.map((CC => {
        const aC = CC === DC;
        if (lC.has(CC)) return {
          id: CC,
          active: aC,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const PC = UC[CC],
          AC = void 0 === PC || PC.firstBuild && lC.size > 0 ? null : PC.key;
        return oC.has(CC) ? {
          id: CC,
          active: aC,
          note: AC,
          state: "open",
          unlockedBy: null
        } : {
          id: CC,
          active: aC,
          note: AC,
          state: "locked",
          unlockedBy: ZC(CC)
        }
      }))
    }
    const dC = "plotsJournalChanged";
    class MC {
      constructor(CC, DC) {
        this.api = CC, this.placement = DC, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Pc(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = CC => {
          this.placement.start(CC), (0, AC.k)()
        }, this.putAway = () => {
          this.api.sendCommand(`${aC} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      nc(CC) {
        let [, DC, lC] = CC;
        this.pages = TC(DC, lC), wC.h.zb(dC, this.pages, !0)
      }
      openFromServer(CC) {
        let [, DC] = CC;
        this.openRequested = DC, this.jc()
      }
      jc() {
        const CC = this.openRequested;
        null === CC || KC.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, kC.p)() || (0, EC.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = CC, (0, AC.x)()))
      }
      Pc(CC) {
        this.reported.has(CC) || (this.reported.add(CC), this.api.sendCommand(`${aC} report ${CC}`))
      }
    }
    var IC = lC(1431);
    const eC = "KeyJ";

    function qC(CC) {
      let {
        journal: DC
      } = CC;
      const lC = (0, LC.k)(dC, DC.getPages()),
        {
          isTouchScreen: oC
        } = (0, KC.n)(["isTouchScreen"]),
        {
          t: aC
        } = (0, bC.E)(),
        vC = (0, PC.useContext)(nC),
        cC = null !== lC;
      return (0, PC.useEffect)((() => cC ? (0, QC.d)(eC) : void 0), [cC]), (0, RC.e)((CC => cC && CC.code === eC && !CC.repeat && !(0, EC.isTypingInInput)()), (CC => {
        (0, kC.O)(CC, !0, AC.x)
      })), null === lC ? null : (0, IC.jsx)(rC.f, {
        placement: "topRight",
        children: (0, IC.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, IC.jsxs)("button", {
            ref: vC.journalRef,
            type: "button",
            className: hC()("PlotsJournalButton SmallTextBold", {
              Touch: oC
            }),
            onClick: AC.x,
            children: [(0, IC.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, IC.jsx)(iC.c, {
                itemName: "Book",
                amount: 0
              })
            }), aC("plotsGame:journalButton"), !oC && (0, IC.jsx)(XC.d, {
              className: "PlotsJournalButtonKey",
              keyCode: eC
            }), "openJournal" === vC.hint && (0, IC.jsx)(yC.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var tC = lC(10709);
    const FC = [0, 90, 180, 270],
      JC = /^(meta\|rot\d)\|([lrud]+)$/,
      OC = "nesw",
      VC = /^meta\|([nesw]*)\|?(Stacked)?$/,
      HC = function(CC) {
        const DC = new WeakMap;
        return (lC, oC) => {
          let aC = DC.get(lC);
          return void 0 === aC && (aC = CC(lC, oC), DC.set(lC, aC)), aC
        }
      }((CC => new WC(CC)));
    class WC {
      constructor(CC) {
        this.blockMetadata = CC, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const DC = new Set(Object.keys(CC).map((DC => CC[DC].id)));
        DC.add(0), this.maxBlockId = Math.max(...DC)
      }
      static
      for (CC) {
        return HC(CC)
      }
      getBlockIdMapping(CC, DC) {
        const lC = this.getBlockIdMappingKey(CC, DC);
        let oC = this.blockIdMappings.get(lC);
        return void 0 === oC && FC.includes(CC) && (oC = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, CC, DC), this.blockIdMappings.set(lC, oC)), oC
      }
      turnBlockId(CC, DC, lC) {
        return this.mapBlockId(this.blockMetadata[CC], DC, this.getRotationMapping(DC, lC), lC)
      }
      getBlockIdMappingKey(CC, DC) {
        return `r${CC}|m${Number(DC)}`
      }
      createBlockIdMapping(CC, DC, lC, oC) {
        const aC = new Uint16Array(DC + 1),
          PC = this.getRotationMapping(lC, oC);
        for (const AC in CC) {
          const DC = CC[AC];
          aC[DC.id] = this.mapBlockId(DC, lC, PC, oC)
        }
        return aC
      }
      getRotationMapping(CC, DC) {
        const lC = Math.round(CC / 90),
          oC = new Uint8Array(4);
        for (let aC = 0; aC < 4; aC++) oC[aC] = (4 + aC - lC) % 4;
        if (DC) {
          let CC = oC[0];
          oC[0] = oC[1], oC[1] = CC, CC = oC[2], oC[2] = oC[3], oC[3] = CC
        }
        return oC
      }
      mapBlockId(CC, DC, lC, oC) {
        var aC;
        const {
          blockMetadata: PC
        } = this, AC = Math.round(DC / 90), {
          id: KC,
          meta: LC
        } = CC, {
          rot: vC,
          rootName: bC,
          metaStr: cC
        } = LC;
        let hC;
        const [, kC, QC] = null !== (aC = VC.exec(cC)) && void 0 !== aC ? aC : [];
        if (void 0 !== kC) {
          var rC, yC;
          hC = null !== (rC = null === (yC = PC[`${bC}|meta|${[OC.split("").filter(((CC,DC)=>kC.split("").some((CC=>{const lC=OC.indexOf(CC);return((oC?3-lC:lC)+AC)%4===DC})))).join(""),QC].filter(Boolean).join("|")}`]) || void 0 === yC ? void 0 : yC.id) && void 0 !== rC ? rC : KC
        } else if (null === vC) hC = KC;
        else {
          var iC, XC;
          const CC = lC[vC - 1] + 1;
          let DC = cC.replace(`rot${vC}`, `rot${CC}`);
          oC && LC.stairsCorner && (DC = DC.replace(/(Left|Right)$/, (CC => "Left" === CC ? "Right" : "Left"))), oC && "Chest" === bC && (DC = DC.replace(/\|(left|right)$/, ((CC, DC) => "left" === DC ? "|right" : "|left")));
          const aC = JC.exec(DC);
          if (oC && null !== aC) {
            const CC = "lrud".split("").filter((CC => aC[2].includes("l" === CC ? "r" : "r" === CC ? "l" : CC)));
            DC = `${aC[1]}|${CC.join("")}`
          }
          const AC = `${bC}|${DC}`;
          if (hC = null !== (iC = null === (XC = PC[AC]) || void 0 === XC ? void 0 : XC.id) && void 0 !== iC ? iC : null, null === hC) {
            const CC = PC[bC];
            hC = CC.rootMetaDesc === AC ? CC.id : KC
          }
        }
        return hC
      }
    }

    function mC(CC, DC, lC) {
      let {
        xRotationMappedOrigin: oC,
        shouldSwapXZ: aC
      } = lC;
      const PC = aC ? DC : CC;
      return null === oC ? PC : oC - PC
    }

    function fC(CC, DC, lC) {
      let {
        zRotationMappedOrigin: oC,
        shouldSwapXZ: aC
      } = lC;
      const PC = aC ? CC : DC;
      return null === oC ? PC : oC - PC
    }
    const GC = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      gC = new Map;

    function zC(CC, DC) {
      const lC = `${CC}|${DC}`;
      let oC = gC.get(lC);
      if (void 0 === oC) {
        const {
          size: aC,
          palette: PC,
          layers: AC
        } = GC[CC], KC = 90 === DC || 270 === DC, [LC, vC] = KC ? [aC[2], aC[0]] : [aC[0], aC[2]], bC = function(CC, DC, lC) {
          let oC = null,
            aC = null,
            PC = !1;
          switch (CC) {
            case 0:
              break;
            case 90:
              oC = DC - 1, PC = !0;
              break;
            case 180:
              oC = DC - 1, aC = lC - 1;
              break;
            case 270:
              aC = lC - 1, PC = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${CC}`)
          }
          return {
            xRotationMappedOrigin: oC,
            zRotationMappedOrigin: aC,
            shouldSwapXZ: PC
          }
        }(DC, LC, vC), cC = WC.for(tC.j), hC = PC.map((CC => (0, tC.h)(cC.turnBlockId((0, tC.m)(CC), DC, !1)))), kC = [];
        AC.forEach(((CC, DC) => {
          CC.split(" ").forEach(((CC, lC) => {
            for (let oC = 0; oC < CC.length; oC++)
              if ("." !== CC[oC]) {
                const aC = [mC(oC, lC, bC), DC, fC(oC, lC, bC)];
                kC.push({
                  offset: aC,
                  block: hC[CC.charCodeAt(oC) - "a".charCodeAt(0)]
                })
              }
          }))
        })), oC = {
          size: [LC, aC[1], vC],
          cells: kC
        }, gC.set(lC, oC)
      }
      return oC
    }
    const YC = "plotsBuildProgressChanged",
      NC = new Map;

    function pC(CC, DC, lC) {
      let oC = 0,
        aC = 0;
      return function(CC) {
        let DC = NC.get(CC);
        if (void 0 === DC) {
          const oC = [];
          for (const {
              offset: DC
            }
            of zC(CC, 0).cells) {
            var lC;
            oC[DC[1]] = (null !== (lC = oC[DC[1]]) && void 0 !== lC ? lC : 0) + 1
          }
          DC = oC, NC.set(CC, DC)
        }
        return DC
      }(CC).forEach(((CC, lC) => {
        oC += CC, lC > DC && (aC += CC)
      })), {
        id: CC,
        filled: oC - aC - lC,
        total: oC
      }
    }
    class CD {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(CC) {
        this.shown = CC, this.topOpen = 0, null === CC && this.zb(null)
      }
      update(CC, DC, lC) {
        const oC = this.shown;
        null !== oC && (CC >= DC && (this.topOpen = lC), this.zb(pC(oC.id, DC - oC.y, CC >= DC ? lC : this.topOpen + lC)))
      }
      zb(CC) {
        const DC = this.progress;
        (null === CC || void 0 === CC ? void 0 : CC.id) === (null === DC || void 0 === DC ? void 0 : DC.id) && (null === CC || void 0 === CC ? void 0 : CC.filled) === (null === DC || void 0 === DC ? void 0 : DC.filled) && (null === CC || void 0 === CC ? void 0 : CC.total) === (null === DC || void 0 === DC ? void 0 : DC.total) || (this.progress = CC, wC.h.zb(YC, CC, !0))
      }
    }
    const DD = "plotsPlotChanged",
      lD = "plotsGuideChanged",
      oD = "plotsGuideDone";
    class aD {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(CC) {
        this.plot = CC, wC.h.zb(DD, CC, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(CC) {
        this.guide = CC, wC.h.zb(lD, CC, !0)
      }
      receiveGuideDone() {
        wC.h.zb(oD, void 0, !0)
      }
    }
    var PD = lC(1413),
      AD = lC(40638),
      KD = lC(38939),
      LD = lC(1721);

    function vD(CC) {
      let {
        onSkip: DC,
        className: lC
      } = CC;
      const {
        t: oC
      } = (0, bC.E)();
      return (0, IC.jsx)("button", {
        type: "button",
        className: hC()("PlotsGuideSkipButton", lC),
        ...(0, LD.f)(DC, "pointerup"),
        children: oC("tutorial:skip")
      })
    }

    function bD(CC) {
      let {
        target: DC,
        placement: lC,
        spotlight: oC = null,
        children: aC
      } = CC;
      const {
        t: AC
      } = (0, bC.E)(), KC = (0, PC.useRef)(DC);
      return KC.current = DC, (0, PD.r)("popup", KC, null === oC ? null : oC.onSkip, null !== oC, null, "controller:menusSkipTutorial"), (0, IC.jsxs)(KD.e, {
        target: DC,
        placement: lC,
        className: hC()("PlotsGuideBubble", {
          Passive: null === oC
        }),
        spotlight: null !== oC,
        spotlightMargin: 30,
        children: [(0, IC.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, IC.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: AD,
            alt: "",
            draggable: !1
          }), (0, IC.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: AC("plotsGame:maverickName")
          }), null !== oC && (0, IC.jsx)(vD, {
            onSkip: oC.onSkip
          })]
        }), (0, IC.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: aC
        })]
      })
    }

    function cD(CC) {
      let {
        className: DC,
        icon: lC,
        title: oC,
        children: aC
      } = CC;
      return (0, IC.jsxs)("div", {
        className: hC()("PlotsCard", DC),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, IC.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, IC.jsx)(yC.b, {
            name: lC
          })
        }), (0, IC.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, IC.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: oC
          }), aC]
        })]
      })
    }

    function hD(CC) {
      let {
        progress: DC,
        goal: lC
      } = CC;
      const oC = Math.min(DC, lC);
      return (0, IC.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, IC.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": lC,
          "aria-valuenow": oC,
          children: (0, IC.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${oC/lC})`
            }
          })
        }), (0, IC.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [oC, "/", lC]
        })]
      })
    }

    function kD(CC) {
      let {
        progress: DC,
        guide: lC
      } = CC;
      const {
        t: oC
      } = (0, bC.E)(), {
        isTouchScreen: aC
      } = (0, KC.n)(["isTouchScreen"]), PC = DC.filled < 5;
      return (0, IC.jsxs)(IC.Fragment, {
        children: [(PC || DC.total - DC.filled <= 5) && (0, IC.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, IC.jsx)("div", {
            ref: lC.bindHand,
            className: "PlotsGuideHand",
            children: (0, IC.jsx)(yC.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, IC.jsx)(rC.f, {
          placement: "bottom",
          children: (0, IC.jsxs)(cD, {
            icon: "hammer",
            title: oC(BC(DC.id).displayName.translationKey),
            children: [PC && (0, IC.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: aC ? oC("plotsGame:guideBuildTouch") : QD(oC)
            }), (0, IC.jsx)(hD, {
              progress: DC.filled,
              goal: DC.total
            })]
          })
        })]
      })
    }

    function QD(CC) {
      const DC = vC.x["alt-fire"][0];
      return "Mouse3" === DC ? CC("plotsGame:guideBuildRightClick") : CC("plotsGame:guideBuildKeys", {
        key: (0, vC.n)(DC)
      })
    }

    function rD() {
      return (0, IC.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, IC.jsx)(yC.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var yD = lC(1438),
      iD = lC(3875),
      XD = lC(40480),
      RD = lC(40251),
      ED = lC(38991),
      xD = lC(10737),
      nD = lC(10756),
      wD = lC(382),
      uD = lC(39914);
    const jD = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      SD = [...ED.c.blockRemoveActionRoots, ...RD.e, ...xD.h, "Board", "Code Block", "Custom Lobby Block"],
      BD = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let sD = null;

    function ZD() {
      return sD ??= function() {
        const CC = UD(),
          DC = Math.max(...CC.map((CC => tC.j[CC].id))) + 1,
          lC = new Int32Array(DC),
          oC = new Int32Array(DC),
          aC = new Uint8Array(DC).fill(1),
          PC = new Uint8Array(DC),
          AC = new Uint8Array(DC),
          KC = new Array(DC).fill("Air"),
          LC = new Map,
          vC = CC => {
            let DC = LC.get(CC);
            return void 0 === DC && (DC = LC.size + 1, LC.set(CC, DC)), DC
          },
          bC = new Set(SD);
        for (const hC of CC) {
          var cC;
          const {
            id: CC,
            meta: DC,
            altActionable: LC,
            canBePlacedOver: kC
          } = tC.j[hC];
          lC[CC] = vC(TD(hC));
          const QC = DC.stairsCorner;
          if (null === QC) oC[CC] = lC[CC];
          else {
            const lC = QC.endsWith("Right");
            oC[CC] = vC(`${DC.rootName}|rot${lC?DC.rot%4+1:DC.rot}|${DC.halfblockPlacement}|${QC.replace("Right","Left")}`)
          }
          aC[CC] = kC ? 1 : 0, PC[CC] = LC || null !== DC.open || hC in uD.e || bC.has(DC.rootName) || void 0 !== (0, RD.f)(DC.rootName) ? 1 : 0;
          const {
            rootName: rC
          } = DC;
          AC[CC] = null !== DC.open || RD.e.includes(rC) || rC.includes("Bookshelf") || rC.includes("Mailbox") ? 1 : 0, KC[CC] = null !== (cC = (0, XD.i)(CC)) && void 0 !== cC ? cC : rC
        }
        return {
          kinds: lC,
          shapes: oC,
          empty: aC,
          inUse: PC,
          ownAltActionMessage: AC,
          placingItems: KC
        }
      }(), sD
    }

    function UD() {
      return Object.keys(tC.j).filter((CC => tC.j[CC].name === CC))
    }

    function TD(CC) {
      var DC;
      const lC = tC.j[CC],
        {
          rootName: oC,
          rot: aC
        } = lC.meta,
        [, ...PC] = (null !== (DC = lC.rootMetaDesc) && void 0 !== DC ? DC : CC).split("|"),
        AC = PC.filter((CC => !("meta" === CC || BD.test(CC) || (0, nD.v)(lC) && /^[nesw]+$/.test(CC) || xD.h.includes(oC) && /^[lrud]+$/.test(CC) || wD.G.includes(oC) && /^(left|right)$/.test(CC))));
      return [oC, ...AC].map((CC => "fenceGate" === lC.model && CC === `rot${aC}` ? "rot" + ((aC - 1) % 2 + 1) : CC)).join("|")
    }

    function dD(CC, DC) {
      const {
        kinds: lC,
        shapes: oC
      } = ZD();
      return lC[CC] === lC[DC] || oC[CC] === oC[DC]
    }

    function MD(CC) {
      return 1 === ZD().empty[CC]
    }

    function ID(CC) {
      return ZD().placingItems[CC]
    }

    function eD(CC) {
      return jD.get(tC.j[CC].meta.rootName)
    }
    var qD = lC(41730),
      tD = lC(226);
    class FD {
      constructor(CC) {
        this.api = CC, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(CC) {
        const DC = tD.c.kc;
        this.chunks = [];
        for (let lC = 0; lC < CC.length; lC += 3) {
          const oC = Math.floor(CC[lC] / DC),
            aC = Math.floor(CC[lC + 1] / DC),
            PC = Math.floor(CC[lC + 2] / DC);
          this.watches(oC, aC, PC) || this.chunks.push(oC, aC, PC)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const CC = performance.now();
        if (CC - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = CC;
        let DC = !1;
        for (let lC = 0; lC < this.chunks.length; lC += 3) {
          const CC = this.api.getChunkVersion(this.chunks[lC], this.chunks[lC + 1], this.chunks[lC + 2]);
          this.versions[lC / 3] !== CC && (this.versions[lC / 3] = CC, DC = !0)
        }
        return DC
      }
      watches(CC, DC, lC) {
        for (let oC = 0; oC < this.chunks.length; oC += 3)
          if (this.chunks[oC] === CC && this.chunks[oC + 1] === DC && this.chunks[oC + 2] === lC) return !0;
        return !1
      }
    }
    var JD = lC(41722);

    function OD(CC, DC, lC, oC, aC) {
      if (!CC.isBlockInLoadedChunk(DC, oC - 6, lC) || !CC.isBlockInLoadedChunk(DC, oC + 6 + aC, lC) || !CC.canModifyBlockAt(DC, oC, lC)) return NaN;
      let PC = oC - 1;
      if (0 !== CC.getBlockId(DC, PC, lC)) {
        for (; PC < oC + 6 && 0 !== CC.getBlockId(DC, PC + 1, lC);) PC++;
        return PC
      }
      for (; PC > oC - 6;)
        if (PC--, 0 !== CC.getBlockId(DC, PC, lC)) return PC;
      return NaN
    }

    function VD(CC, DC, lC, oC, aC) {
      let PC = 0;
      for (let AC = oC + 1; AC <= oC + aC; AC++) 0 !== CC.getBlockId(DC, AC, lC) && PC++;
      return PC
    }

    function HD(CC) {
      const DC = new Map;
      for (const AC of CC) {
        var lC;
        if (Number.isNaN(AC)) return null;
        DC.set(AC, (null !== (lC = DC.get(AC)) && void 0 !== lC ? lC : 0) + 1)
      }
      let oC = NaN,
        aC = 0;
      for (const [AC, KC] of DC)(KC > aC || KC === aC && AC < oC) && (oC = AC, aC = KC);
      let PC = 0;
      for (const AC of CC) PC += Math.abs(AC - oC);
      return PC
    }

    function WD(CC, DC, lC, oC) {
      const {
        eye: aC,
        forward: PC,
        tanHalfFovX: AC,
        tanHalfFovY: KC
      } = CC, [LC, vC] = function(CC) {
        let [DC, lC, oC] = CC;
        const aC = Math.hypot(DC, oC),
          [PC, AC] = [oC / aC, -DC / aC];
        return [
          [PC, 0, AC],
          [lC * AC, oC * PC - DC * AC, -lC * PC]
        ]
      }(PC), [bC, cC] = [DC * AC, lC * KC], hC = PC[0] + bC * LC[0] + cC * vC[0], kC = PC[1] + cC * vC[1], QC = PC[2] + bC * LC[2] + cC * vC[2], rC = (oC - aC[1]) / kC;
      return rC > 0 && rC < 1 / 0 ? [aC[0] + rC * hC, aC[2] + rC * QC] : null
    }
    const mD = "plotsBlueprintPlacementChanged",
      fD = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class GD {
      constructor(CC, DC) {
        this.api = CC, this.localPlayerId = DC, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = CC => {
          var DC, lC, oC, PC;
          const AC = null !== (DC = null === (lC = this.placing) || void 0 === lC ? void 0 : lC.rotation) && void 0 !== DC ? DC : 0,
            {
              size: KC
            } = zC(CC, AC),
            LC = this.api.ZE(this.localPlayerId),
            [vC, bC] = null !== (oC = null !== (PC = function(CC, DC, lC, oC) {
              const [aC, PC, AC] = DC, [KC, LC, vC] = [Math.floor(lC[0]), Math.floor(lC[1]), Math.floor(lC[2])], bC = 6 + Math.max(aC, AC) / 2, [cC, hC] = [Math.ceil(bC + aC / 2), Math.ceil(bC + AC / 2)], [kC, QC] = [KC - cC, vC - hC], [rC, yC] = [2 * cC + 1, 2 * hC + 1], iC = new Float64Array(rC * yC), XC = new Uint16Array(rC * yC);
              for (let wC = 0; wC < rC; wC++)
                for (let DC = 0; DC < yC; DC++) {
                  const lC = OD(CC, kC + wC, QC + DC, LC, PC);
                  iC[wC * yC + DC] = lC, Number.isNaN(lC) || (XC[wC * yC + DC] = VD(CC, kC + wC, QC + DC, lC, PC))
                }
              const RC = Math.hypot(oC[0], oC[2]),
                EC = [];
              let xC = null,
                nC = 1 / 0;
              for (let wC = 0; wC + aC <= rC; wC++)
                for (let CC = 0; CC + AC <= yC; CC++) {
                  const [DC, PC] = [kC + wC, QC + CC], [LC, cC] = [DC + aC / 2 - lC[0], PC + AC / 2 - lC[2]], hC = Math.hypot(LC, cC);
                  if (hC > bC || KC >= DC - 2 && KC < DC + aC + 2 && vC >= PC - 2 && vC < PC + AC + 2) continue;
                  EC.length = 0;
                  let rC = 0;
                  for (let lC = 0; lC < aC; lC++)
                    for (let DC = 0; DC < AC; DC++) EC.push(iC[(wC + lC) * yC + CC + DC]), rC += XC[(wC + lC) * yC + CC + DC];
                  const uC = HD(EC);
                  if (null === uC) continue;
                  const jC = hC + 3 * (uC + rC) + (1 - (0 === RC ? 1 : (LC * oC[0] + cC * oC[2]) / (hC * RC))) / 2 * 6;
                  jC < nC && (nC = jC, xC = [DC, PC])
                }
              return xC
            }(this.api, KC, LC, this.camera.forward)) && void 0 !== PC ? PC : this.cornerOnTarget(KC)) && void 0 !== oC ? oC : [Math.floor(LC[0]) + 2, Math.floor(LC[2])];
          this.placing = {
            id: CC,
            rotation: AC,
            corner: [vC, this.playerLevel(), bC],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${aC} preview`)
        }, this.rotate = () => {
          const {
            id: CC,
            rotation: DC,
            corner: lC
          } = this.placing, aC = oC[(oC.indexOf(DC) + 1) % oC.length], [PC, , AC] = zC(CC, DC).size, [KC, , LC] = zC(CC, aC).size;
          this.moveTo(lC[0] + Math.floor(PC / 2) - Math.floor(KC / 2), lC[2] + Math.floor(AC / 2) - Math.floor(LC / 2), aC)
        }, this.hoverAt = (CC, DC) => {
          this.placing.hover = [CC, DC], this.moveCentreTo(this.camera, CC, DC)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (CC, DC) => {
          const lC = this.placing,
            {
              eye: oC,
              forward: aC,
              tanHalfFovX: PC,
              tanHalfFovY: AC
            } = this.camera,
            KC = {
              eye: [oC[0], oC[1], oC[2]],
              forward: [aC[0], aC[1], aC[2]],
              tanHalfFovX: PC,
              tanHalfFovY: AC
            },
            LC = lC.corner[1],
            vC = WD(KC, CC, DC, LC);
          lC.hover = null, lC.drag = vC && {
            view: KC,
            ground: vC,
            corner: [lC.corner[0], lC.corner[2]],
            level: LC
          }
        }, this.dragTo = (CC, DC) => {
          const lC = this.placing.drag,
            oC = lC && WD(lC.view, CC, DC, lC.level);
          null !== lC && null !== oC && this.moveTo(lC.corner[0] + Math.round(oC[0] - lC.ground[0]), lC.corner[1] + Math.round(oC[1] - lC.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const CC = this.view;
          CC.waiting || (CC.blocked ? this.zb({
            ...CC,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const CC = this.placing,
            {
              id: DC,
              rotation: lC,
              corner: oC
            } = CC;
          this.api.sendCommand(`${aC} place ${DC} ${oC.join(" ")} ${lC}`), CC.sent = {
            atMs: performance.now(),
            corner: [...oC],
            rotation: lC,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${aC} preview off`))
        }, this.chunkWatch = new FD(CC), this.meshes = new JD.q(CC)
      }
      getView() {
        return this.view
      }
      jc() {
        const CC = this.placing;
        null !== CC && (null !== CC.sent && !CC.sent.timedOut && performance.now() - CC.sent.atMs > 3e3 ? (CC.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(CC) || this.chunkWatch.changed() || this.view.settled !== gD(CC, this.view.blocked)) && this.update())
      }
      afterRender(CC) {
        ! function(CC, DC) {
          for (let lC = 0; lC < 3; lC++) DC.eye[lC] = CC.cameraPosition[lC], DC.forward[lC] = CC.cameraDirection[lC];
          DC.tanHalfFovX = CC.tanHalfFovX, DC.tanHalfFovY = CC.tanHalfFovY
        }(CC, this.camera);
        const DC = this.placing;
        null !== DC && null !== DC.hover && this.moveCentreTo(this.camera, DC.hover[0], DC.hover[1])
      }
      nc(CC) {
        const DC = this.placing;
        if (null === DC || null === DC.sent || "active" !== CC[0]) return;
        const {
          sent: lC
        } = DC, [, oC, aC, PC, AC, KC, LC] = CC;
        aC && oC === DC.id && LC === lC.rotation && PC === lC.corner[0] && AC === lC.corner[1] && KC === lC.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(CC) {
        let [DC, , lC] = CC;
        const oC = this.api.getTargetedBlock();
        if (null === oC) return null;
        const [aC, , PC] = oC.position;
        return [aC - Math.floor(DC / 2), PC - Math.floor(lC / 2)]
      }
      playerLevel() {
        var CC;
        const [DC, lC, oC] = this.api.ZE(this.localPlayerId);
        if (null !== (CC = this.api.getLocalPlayerMovement()) && void 0 !== CC && CC.onGround) return Math.ceil(lC - .01);
        const [aC, PC, AC] = [Math.floor(DC), Math.floor(lC), Math.floor(oC)];
        for (let KC = PC; KC >= PC - 2; KC--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(aC, KC, AC))) return KC + 1;
        return PC
      }
      followPlayerLevel(CC) {
        if (zD(CC)) return !1;
        const DC = this.playerLevel();
        return DC !== CC.corner[1] && (CC.corner[1] = DC, !0)
      }
      moveCentreTo(CC, DC, lC) {
        const oC = this.placing,
          aC = WD(CC, DC, lC, oC.corner[1]);
        if (null !== aC) {
          const [CC, , DC] = zC(oC.id, oC.rotation).size;
          this.moveTo(Math.round(aC[0] - CC / 2), Math.round(aC[1] - DC / 2))
        }
      }
      moveTo(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const oC = this.placing;
        if (zD(oC)) return;
        const [aC, PC, AC] = oC.corner;
        if (this.centreOnPlot(aC, AC) && !this.centreOnPlot(CC, DC, lC))
          if (this.centreOnPlot(CC, AC, lC)) DC = AC;
          else {
            if (!this.centreOnPlot(aC, DC, lC)) return;
            CC = aC
          } CC === aC && DC === AC && lC === oC.rotation || (oC.rotation = lC, oC.corner = [CC, PC, DC], oC.moved = !0, oC.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: oC,
          corner: aC
        } = this.placing, [PC, , AC] = zC(oC, lC).size;
        return this.api.canModifyBlockAt(CC + Math.floor(PC / 2), aC[1], DC + Math.floor(AC / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.zb(null)
      }
      update() {
        const {
          id: CC,
          rotation: DC,
          corner: lC,
          refusals: oC
        } = this.placing, aC = new JD.m, PC = [];
        let AC = !1,
          KC = 0;
        for (const {
            offset: cC,
            block: hC
          }
          of zC(CC, DC).cells) {
          const [CC, DC, oC] = [lC[0] + cC[0], lC[1] + cC[1], lC[2] + cC[2]];
          PC.push(CC, DC, oC);
          const LC = !this.api.canModifyBlockAt(CC, DC, oC),
            vC = this.api.getBlockId(CC, DC, oC),
            bC = !MD(vC) && !dD(this.api.blockNameToBlockId(hC), vC);
          AC ||= LC, KC += bC ? 1 : 0, LC || bC ? aC.add(CC, DC, oC, JD.h, JD.d) : aC.add(CC, DC, oC, eD(hC), fD, (0, qD.h)(hC))
        }
        this.chunkWatch.watch(PC), this.meshes.show(aC.toArray());
        const LC = this.view,
          vC = zD(this.placing),
          bC = gD(this.placing, AC);
        (null === LC || void 0 === LC ? void 0 : LC.id) === CC && LC.blocked === AC && LC.toClear === KC && LC.waiting === vC && LC.refusals === oC && LC.settled === bC || this.zb({
          id: CC,
          blocked: AC,
          toClear: KC,
          waiting: vC,
          refusals: oC,
          settled: bC
        })
      }
      zb(CC) {
        this.view = CC, wC.h.zb(mD, CC, !0)
      }
    }

    function gD(CC, DC) {
      let {
        moved: lC,
        stillSinceMs: oC
      } = CC;
      return !DC && performance.now() - oC >= (lC ? 1500 : 6e3)
    }

    function zD(CC) {
      let {
        sent: DC
      } = CC;
      return null !== DC && !DC.timedOut
    }
    var YD = lC(5593);
    class ND {
      constructor(CC) {
        this.placement = CC, this.press = null
      }
      down(CC) {
        if (null !== this.press) return !1;
        const {
          id: DC,
          mouse: lC,
          x: oC,
          y: aC,
          atMs: PC
        } = CC;
        return this.press = {
          id: DC,
          mouse: lC,
          x: oC,
          y: aC,
          atMs: PC,
          moved: !1
        }, lC || this.placement.beginDrag(CC.ndcX, CC.ndcY), !0
      }
      move(CC) {
        const DC = this.press;
        null !== DC && DC.id === CC.id && (DC.moved ||= Math.hypot(CC.x - DC.x, CC.y - DC.y) > 8), CC.mouse ? this.placement.hoverAt(CC.ndcX, CC.ndcY) : (null === DC || void 0 === DC ? void 0 : DC.id) === CC.id && this.placement.dragTo(CC.ndcX, CC.ndcY)
      }
      up(CC) {
        const DC = this.press;
        (null === DC || void 0 === DC ? void 0 : DC.id) === CC.id && (this.move(CC), this.end(), !DC.moved && (DC.mouse || CC.atMs - DC.atMs <= 250) && this.placement.tap())
      }
      cancel(CC) {
        var DC;
        (null === (DC = this.press) || void 0 === DC ? void 0 : DC.id) === CC && this.end()
      }
      leave(CC) {
        let {
          id: DC,
          mouse: lC
        } = CC;
        lC && this.placement.endHover(), this.cancel(DC)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const pD = "PlotsPlacementLayer";

    function Cl(CC) {
      let {
        placement: DC
      } = CC;
      return null === (0, LC.k)(mD, DC.getView()) ? null : (0, IC.jsx)(Dl, {
        placement: DC
      })
    }

    function Dl(CC) {
      let {
        placement: DC
      } = CC;
      (0, YD.c)(!0, !0, pD);
      const lC = (0, PC.useMemo)((() => new ND(DC)), [DC]);
      return (0, IC.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: CC => {
          "mouse" === CC.pointerType && 0 !== CC.button || !lC.down(ll(CC)) || CC.currentTarget.setPointerCapture(CC.pointerId)
        },
        onPointerMove: CC => {
          lC.move(ll(CC))
        },
        onPointerUp: CC => {
          lC.up(ll(CC))
        },
        onPointerCancel: CC => {
          lC.cancel(CC.pointerId)
        },
        onLostPointerCapture: CC => {
          lC.cancel(CC.pointerId)
        },
        onPointerLeave: CC => {
          lC.leave(ll(CC))
        },
        "aria-hidden": !0
      })
    }

    function ll(CC) {
      const {
        left: DC,
        top: lC,
        width: oC,
        height: aC
      } = CC.currentTarget.getBoundingClientRect();
      return {
        id: CC.pointerId,
        mouse: "mouse" === CC.pointerType,
        x: CC.clientX,
        y: CC.clientY,
        ndcX: (CC.clientX - DC) / oC * 2 - 1,
        ndcY: 1 - (CC.clientY - lC) / aC * 2,
        atMs: CC.timeStamp
      }
    }

    function ol() {
      return (0, yD.r)().some((CC => CC !== yD.d && CC !== pD))
    }
    const al = 2500;

    function Pl(CC) {
      let {
        hud: DC,
        guide: lC,
        tracker: oC,
        placement: aC,
        children: AC
      } = CC;
      const {
        t: cC
      } = (0, bC.E)(), {
        isTouchScreen: hC
      } = (0, KC.n)(["isTouchScreen"]), kC = (0, LC.k)(lD, DC.getGuide()), QC = (0, LC.k)(DD, DC.getPlot()), rC = (0, LC.k)(YC, oC.get()), yC = function(CC) {
        const {
          openInGameMenuName: DC,
          openEverythingMenuName: lC,
          loadingOverlayVisible: oC
        } = (0, KC.n)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), aC = (0, iD.c)(), [AC, vC] = (0, PC.useState)(ol);
        (0, PC.useEffect)((() => {
          const CC = () => {
            vC(ol())
          };
          CC();
          const DC = (0, yD.p)(CC),
            lC = (0, yD.l)(CC);
          return () => {
            DC(), lC()
          }
        }), []);
        const bC = (0, LC.k)(mD, CC.getView()),
          cC = "clientGame" === DC;
        return {
          hudHidden: aC || oC,
          journalOpen: cC,
          covered: AC || null !== lC || null !== DC && !cC,
          placing: null === bC ? null : bC.settled ? "placeBuild" : "placeSpot"
        }
      }(aC), iC = function(CC, DC, lC) {
        return "none" === CC[0] || lC.hudHidden || lC.journalOpen || lC.covered ? null : null !== lC.placing ? lC.placing : null !== DC ? "build" : "choose" === CC[1] ? "openJournal" : null
      }(kC, null === rC ? null : rC.id, yC), XC = function() {
        const [CC, DC] = (0, PC.useState)(null), [lC, oC] = (0, PC.useState)(!1);
        return (0, LC.h)(oD, (() => {
          DC(performance.now())
        })), (0, PC.useEffect)((() => {
          if (null === CC) return;
          const DC = window.setTimeout((() => {
              oC(!0)
            }), al),
            lC = window.setTimeout((() => {
              oC(!1)
            }), 7500);
          return () => {
            window.clearTimeout(DC), window.clearTimeout(lC)
          }
        }), [CC]), lC
      }() && !yC.hudHidden && !yC.covered && !yC.journalOpen && null === yC.placing, [RC, EC] = (0, PC.useState)(!1);
      (0, PC.useEffect)((() => {
        yC.journalOpen && EC(!0)
      }), [yC.journalOpen]);
      const [xC, wC] = (0, PC.useState)(null), [uC, jC] = (0, PC.useState)(null), [SC, BC] = (0, PC.useState)(null), sC = (0, PC.useMemo)((() => ({
        hint: iC,
        journalRef: wC,
        placementCardRef: jC,
        buildRef: BC
      })), [iC]), ZC = "plot" === QC[0] && "own" === QC[5], UC = hC && !RC && ZC ? {
        onSkip: lC.skip
      } : null;
      return (0, IC.jsxs)(nC.Provider, {
        value: sC,
        children: [AC, "openJournal" === iC && null !== xC && (0, IC.jsx)(bD, {
          target: xC,
          placement: "left",
          spotlight: UC,
          children: hC ? cC("plotsGame:guideOpenJournal") : cC("plotsGame:guideOpenJournalKeys", {
            key: (0, vC.n)(eC)
          })
        }), "placeSpot" === iC && null !== uC && (0, IC.jsxs)(IC.Fragment, {
          children: [hC && (0, IC.jsx)(rD, {}), (0, IC.jsx)(bD, {
            target: uC,
            placement: "top",
            children: cC(hC ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === iC && null !== SC && null !== uC && (0, IC.jsx)(bD, {
          target: hC ? SC : uC,
          placement: "top",
          children: cC(hC ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === iC && null !== rC && (0, IC.jsx)(kD, {
          progress: rC,
          guide: lC
        }), XC && null !== xC && (0, IC.jsx)(bD, {
          target: xC,
          placement: "left",
          children: cC("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Al = lC(40568),
      Kl = lC(40575);
    class Ll {
      constructor(CC, DC, lC) {
        this.api = CC, this.localPlayerId = DC, this.nextCell = lC, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = CC => {
          this.hand = CC
        }
      }
      afterRender(CC) {
        const DC = this.hand;
        if (null === DC) return;
        const lC = this.nextCell.get();
        if (null === lC) return void(0, Al.f)(DC, !0);
        const oC = (0, Kl.c)(DC, CC, this.api.getPositionView(this.localPlayerId), lC, 1, 40);
        null !== oC && (0, Al.e)(DC, Math.round(100 * oC.x) / 100, Math.round(100 * oC.y) / 100)
      }
    }
    var vl = lC(1700),
      bl = lC(5584),
      cl = lC(845);
    const hl = {
        farm_hut: lC.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: lC.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: lC.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: lC.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: lC.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: lC.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: lC.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: lC.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: lC.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: lC.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: lC.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: lC.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      kl = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Ql = ["market_stand", "rusticHome_tent", "farm_hut"].map((CC => ({
        id: CC,
        blocks: zC(CC, 0).cells.length
      }))).sort(((CC, DC) => CC.blocks - DC.blocks)).map(((CC, DC) => ({
        ...CC,
        effortKey: kl[DC]
      })));

    function rl(CC) {
      let {
        onBuild: DC
      } = CC;
      const {
        t: lC
      } = (0, bC.E)();
      return (0, IC.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, IC.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, IC.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: lC("plotsGame:guidePickTitle")
          }), (0, IC.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, IC.jsx)("img", {
              src: AD,
              alt: "",
              draggable: !1
            }), lC("plotsGame:guidePickNote")]
          }), (0, IC.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Ql.map((CC => {
              let {
                id: oC,
                blocks: aC,
                effortKey: PC
              } = CC;
              return (0, IC.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, IC.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    DC(oC)
                  },
                  children: (0, IC.jsx)("img", {
                    src: hl[oC],
                    alt: "",
                    draggable: !1
                  })
                }), (0, IC.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, IC.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, IC.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: lC(BC(oC).displayName.translationKey)
                    }), (0, IC.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: lC(PC)
                    }), (0, IC.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: lC("plotsGame:journalBlocks", {
                        blocks: String(aC)
                      })
                    })]
                  }), (0, IC.jsx)(vl.k, {
                    onClick: () => {
                      DC(oC)
                    },
                    children: lC("plotsGame:placementBuild")
                  })]
                })]
              }, oC)
            }))
          })]
        })
      })
    }

    function yl(CC) {
      let {
        direction: DC,
        disabled: lC,
        onTurn: oC
      } = CC;
      const {
        t: aC
      } = (0, bC.E)();
      return (0, IC.jsx)("div", {
        className: hC()("PlotsJournalArrow", DC),
        children: (0, IC.jsx)(vl.f, {
          disabled: lC,
          ariaLabel: aC("Forward" === DC ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            oC(DC)
          },
          children: (0, IC.jsx)(yC.b, {
            name: "angle-up"
          })
        })
      })
    }
    const il = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Xl(CC) {
      let {
        page: DC,
        building: lC,
        onBuild: oC,
        onPutAway: aC
      } = CC;
      const {
        t: PC
      } = (0, bC.E)(), {
        displayName: AC,
        tier: KC
      } = BC(DC.id), LC = zC(DC.id, 0).cells.length, vC = "locked" === DC.state, cC = lC ? vl.f : vl.k;
      return (0, IC.jsxs)("article", {
        className: hC()("PlotsJournalPage", {
          Locked: vC
        }),
        children: [(0, IC.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: PC(AC.translationKey)
        }), (0, IC.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [PC(il[KC]), " \xb7 ", PC("plotsGame:journalBlocks", {
            blocks: String(LC)
          })]
        }), (0, IC.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [SC.map((CC => (0, IC.jsx)("img", {
            className: hC()({
              Shown: CC === DC.id
            }),
            src: hl[CC],
            alt: "",
            draggable: !1
          }, CC))), "completed" === DC.state && (0, IC.jsx)("span", {
            className: "PlotsJournalStamp",
            children: PC("plotsGame:journalBuilt")
          }), vC && (0, IC.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, IC.jsx)(yC.b, {
              name: "lock"
            })
          })]
        }), null !== DC.note && (0, IC.jsx)("p", {
          className: "PlotsJournalNote",
          children: PC(DC.note)
        }), (0, IC.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === DC.state && (0, IC.jsx)("p", {
            className: "PlotsJournalHint",
            children: PC("plotsGame:journalLocked", {
              name: PC(BC(DC.unlockedBy).displayName.translationKey)
            })
          }), DC.active && (0, IC.jsxs)(IC.Fragment, {
            children: [(0, IC.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: PC("plotsGame:journalBuilding")
            }), (0, IC.jsx)(vl.h, {
              onClick: aC,
              children: PC("plotsGame:journalPutAway")
            })]
          }), !vC && !DC.active && (0, IC.jsx)(cC, {
            onClick: () => {
              oC(DC.id)
            },
            children: PC("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Rl(CC) {
      let {
        className: DC,
        page: lC,
        hidden: oC,
        building: aC,
        journal: PC
      } = CC;
      return (0, IC.jsxs)("div", {
        ref: CC => {
          null !== CC && (CC.inert = oC)
        },
        className: hC()("PlotsJournalSide", DC),
        children: [void 0 !== lC && (0, IC.jsx)(Xl, {
          page: lC,
          building: aC,
          onBuild: PC.build,
          onPutAway: PC.putAway
        }), void 0 === lC && (0, IC.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var El = lC(2178);

    function xl(CC) {
      return Math.cos((0, El.o)(CC))
    }

    function nl(CC) {
      return (0, El.H)(Math.acos(wD.d.clamp(CC, -1, 1)))
    }

    function wl(CC, DC, lC, oC, aC) {
      const PC = Math.abs(DC - CC),
        AC = (0, El.H)(aC / (lC * Math.abs(Math.sin((0, El.o)(CC))))),
        KC = 450 * Math.min(1, PC / oC),
        LC = AC > 0 ? 3 * PC / AC : 1 / 0;
      return Math.round(Math.max(120, Math.min(KC, LC)))
    }
    class ul {
      constructor() {
        this.samples = []
      }
      add(CC, DC) {
        for (this.samples.push({
            x: CC,
            at: DC
          }); DC - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const CC = this.samples[0],
          DC = this.samples[this.samples.length - 1];
        return DC.at > CC.at ? (DC.x - CC.x) / (DC.at - CC.at) : 0
      }
    }

    function jl(CC) {
      return nl(new DOMMatrixReadOnly(getComputedStyle(CC).transform).m11)
    }

    function Sl(CC, DC) {
      CC.style.transform = `rotateY(${-DC}deg)`, CC.classList.add("Turning")
    }

    function Bl(CC, DC, lC) {
      const [oC, aC] = (0, PC.useState)(lC), AC = (0, PC.useRef)(null), KC = (0, PC.useRef)(null), LC = (0, PC.useRef)({
        Forward: null,
        Back: null
      }), vC = DC ? 2 : 1, bC = DC ? 180 : 90, cC = oC - oC % vC, hC = cC > 0, kC = cC + vC < CC, QC = (0, PC.useCallback)((() => {
        const CC = KC.current;
        return null === CC ? cC : (KC.current = null, CC.animation.cancel(), (DC = LC.current[CC.direction]).style.transform = "", DC.classList.remove("Turning"), null === CC.next ? cC : (aC(CC.next), CC.next));
        var DC
      }), [cC]), rC = (0, PC.useCallback)(((CC, DC, lC, oC) => {
        const aC = LC.current[CC],
          PC = jl(aC),
          AC = DC === ("Forward" === CC) ? bC : 0;
        Sl(aC, AC);
        const cC = aC.animate([{
          transform: `rotateY(${-PC}deg)`
        }, {
          transform: `rotateY(${-AC}deg)`
        }], {
          duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : wl(PC, AC, aC.offsetWidth, bC, AC > PC ? -lC : lC),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        KC.current = {
          direction: CC,
          animation: cC,
          next: DC ? oC + ("Forward" === CC ? vC : -vC) : null
        }, cC.onfinish = () => {
          var CC;
          (null === (CC = KC.current) || void 0 === CC ? void 0 : CC.animation) === cC && QC()
        }
      }), [vC, bC, QC]), yC = (0, PC.useCallback)((DC => {
        if (null !== AC.current) return;
        const lC = QC();
        ("Forward" === DC ? lC + vC < CC : lC > 0) && rC(DC, !0, 0, lC)
      }), [QC, rC, vC, CC]);
      (0, PC.useEffect)((() => () => {
        var CC;
        null === (CC = KC.current) || void 0 === CC || CC.animation.cancel()
      }), []), (0, PC.useEffect)((() => {
        const CC = CC => {
          var DC;
          CC.pointerId !== (null === (DC = AC.current) || void 0 === DC ? void 0 : DC.pointerId) || AC.current.following || (AC.current = null)
        };
        return window.addEventListener("pointerup", CC), () => {
          window.removeEventListener("pointerup", CC)
        }
      }), []);
      const iC = (CC, DC, lC) => {
          const oC = function(CC, DC, lC, oC) {
            return (CC < 0 ? lC : oC) ? wD.d.clampAbs(CC, DC) : Math.sign(CC) * DC * (1 - 1 / (.55 * Math.abs(CC) / DC + 1))
          }(CC.base + lC, vC * CC.width, kC, hC);
          return "Forward" === DC ? Math.min(oC, 0) : Math.max(oC, 0)
        },
        XC = (CC, DC) => {
          const lC = AC.current;
          if (AC.current = null, null === lC.direction) return;
          lC.speed.add(CC, DC);
          const oC = lC.speed.get(),
            aC = iC(lC, lC.direction, CC - lC.x);
          rC(lC.direction, null !== function(CC, DC, lC, oC, aC) {
            if (Math.abs(DC) >= .3 ? Math.sign(DC) !== Math.sign(CC) : Math.abs(CC) < .5 * lC) return null;
            const PC = CC < 0 ? "Forward" : "Back";
            return ("Forward" === PC ? oC : aC) ? PC : null
          }(aC, oC, vC * lC.width, kC, hC), oC, cC)
        },
        RC = {
          onPointerDown: CC => {
            var DC;
            if (!CC.isPrimary || 0 !== CC.button || null !== KC.current && null !== CC.target.closest("button")) return;
            const lC = new ul;
            lC.add(CC.clientX, CC.timeStamp);
            const oC = LC.current.Forward.offsetWidth,
              aC = KC.current;
            KC.current = null;
            let PC = 0;
            if (null !== aC) {
              const DC = LC.current[aC.direction],
                lC = jl(DC);
              aC.animation.cancel(), Sl(DC, lC), PC = function(CC, DC, lC, oC) {
                return (CC < 0 ? lC : oC) ? CC : Math.sign(CC) * DC * (1 / (1 - Math.min(Math.abs(CC) / DC, .99)) - 1) / .55
              }(function(CC, DC, lC, oC) {
                return lC * (xl(DC) - xl("Forward" === CC ? 0 : oC))
              }(aC.direction, lC, oC, bC), vC * oC, kC, hC), CC.currentTarget.setPointerCapture(CC.pointerId)
            }
            AC.current = {
              pointerId: CC.pointerId,
              x: CC.clientX,
              y: CC.clientY,
              base: PC,
              width: oC,
              following: null !== aC,
              direction: null !== (DC = null === aC || void 0 === aC ? void 0 : aC.direction) && void 0 !== DC ? DC : null,
              speed: lC
            }
          },
          onPointerMove: CC => {
            const DC = AC.current;
            if (null === DC || CC.pointerId !== DC.pointerId) return;
            if (0 === CC.buttons) return void XC(CC.clientX, CC.timeStamp);
            const lC = CC.clientX - DC.x;
            !DC.following && function(CC, DC) {
              return Math.abs(CC) > 8 && Math.abs(CC) > Math.abs(DC)
            }(lC, CC.clientY - DC.y) && (DC.following = !0, DC.direction = lC < 0 ? "Forward" : "Back", CC.currentTarget.setPointerCapture(CC.pointerId)), null !== DC.direction && (DC.speed.add(CC.clientX, CC.timeStamp), Sl(LC.current[DC.direction], function(CC, DC, lC, oC) {
              const aC = lC * xl("Forward" === CC ? 0 : oC) + DC;
              return wD.d.clamp(nl(aC / lC), 0, oC)
            }(DC.direction, iC(DC, DC.direction, lC), DC.width, bC)))
          },
          onPointerUp: CC => {
            var DC;
            CC.pointerId === (null === (DC = AC.current) || void 0 === DC ? void 0 : DC.pointerId) && XC(CC.clientX, CC.timeStamp)
          },
          onPointerCancel: CC => {
            const DC = AC.current;
            CC.pointerId === (null === DC || void 0 === DC ? void 0 : DC.pointerId) && (AC.current = null, null !== DC.direction && rC(DC.direction, !1, 0, cC))
          }
        };
      return {
        first: cC,
        step: vC,
        canGoBack: hC,
        canGoForward: kC,
        turnPage: yC,
        leaves: LC,
        pagesHandlers: RC
      }
    }

    function sl(CC, DC) {
      return CC > DC && CC >= 600
    }

    function Zl(CC) {
      let {
        journal: DC,
        hud: lC,
        guide: oC
      } = CC;
      const {
        t: aC
      } = (0, bC.E)(), KC = (0, LC.k)(dC, DC.getPages()), vC = (0, LC.k)(lD, lC.getGuide()), cC = KC.find((CC => CC.active)), kC = (QC = vC, rC = void 0 === cC ? null : cC.id, "active" === QC[0] && null === rC);
      var QC, rC;
      const yC = (0, cl.k)(sl),
        {
          first: iC,
          step: XC,
          canGoBack: xC,
          canGoForward: nC,
          turnPage: wC,
          leaves: uC,
          pagesHandlers: jC
        } = Bl(KC.length, yC, (() => function(CC) {
          const DC = CC.findIndex((CC => CC.active));
          return -1 !== DC ? DC : Math.max(0, CC.findIndex((CC => "open" === CC.state)))
        }(KC)));
      (0, PC.useEffect)((() => {
        DC.onOpened()
      }), [DC]), (0, RC.e)((CC => !kC && ("ArrowLeft" === CC.code || "ArrowRight" === CC.code) && !(0, EC.isTypingInInput)()), (CC => {
        CC.stopPropagation(), wC("ArrowLeft" === CC.code ? "Back" : "Forward")
      }));
      const SC = void 0 !== cC,
        BC = (CC, lC, oC) => (0, IC.jsx)(Rl, {
          className: CC,
          page: lC >= 0 && lC < KC.length ? KC[lC] : void 0,
          hidden: oC,
          building: SC,
          journal: DC
        });
      return (0, IC.jsx)(bl.e, {
        close: AC.l,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, IC.jsxs)("section", {
          className: hC()("PlotsJournal", {
            Spread: yC
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": aC("plotsGame:journalTitle"),
          children: [(0, IC.jsx)(vl.i, {
            className: "PlotsJournalClose",
            onClick: AC.l
          }), "active" === vC[0] && (0, IC.jsx)(vD, {
            className: "PlotsJournalGuideSkip",
            onSkip: oC.skip
          }), kC && (0, IC.jsx)(rl, {
            onBuild: DC.build
          }), !kC && (0, IC.jsx)(yl, {
            direction: "Back",
            disabled: !xC,
            onTurn: wC
          }), (0, IC.jsx)("div", {
            hidden: kC,
            className: "PlotsJournalBookPages",
            ...jC,
            children: (0, IC.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [yC && BC("Left", iC - 2, !0), BC("Right", iC + 2 * XC - 1, !0), (0, IC.jsxs)("div", {
                ref: CC => {
                  uC.current.Back = CC
                },
                className: "PlotsJournalLeaf Back",
                children: [BC("Recto", iC - 1, !0), yC && BC("Verso", iC, !1)]
              }), (0, IC.jsxs)("div", {
                ref: CC => {
                  uC.current.Forward = CC
                },
                className: "PlotsJournalLeaf Forward",
                children: [BC("Recto", iC + XC - 1, !1), yC && BC("Verso", iC + XC, !0)]
              })]
            })
          }), !kC && (0, IC.jsx)(yl, {
            direction: "Forward",
            disabled: !nC,
            onTurn: wC
          })]
        })
      })
    }

    function Ul(CC, DC, lC, oC, aC) {
      const PC = Math.hypot(...DC.dir);
      if (!Number.isFinite(PC) || 0 === PC) return -1;
      const {
        from: AC,
        reach: KC,
        solid: LC
      } = DC, vC = [DC.dir[0] / PC, DC.dir[1] / PC, DC.dir[2] / PC], bC = null === LC ? KC : Math.min(KC, function(CC, DC, lC) {
        const oC = Tl(CC, DC, lC);
        if (oC !== 1 / 0) return oC;
        return (lC[0] + .5 - CC[0]) * DC[0] + (lC[1] + .5 - CC[1]) * DC[1] + (lC[2] + .5 - CC[2]) * DC[2]
      }(AC, vC, LC) + .75);
      let cC = -1,
        hC = 1 / 0,
        kC = 1 / 0;
      for (let QC = 0; QC < CC.length; QC += 4) {
        const DC = [CC[QC], CC[QC + 1], CC[QC + 2]],
          PC = aC(QC) ? KC : bC;
        let LC = -1,
          rC = Tl(AC, vC, DC);
        if (rC > PC) {
          const CC = [DC[0] + .5 - AC[0], DC[1] + .5 - AC[1], DC[2] + .5 - AC[2]];
          if (rC = CC[0] * vC[0] + CC[1] * vC[1] + CC[2] * vC[2], rC <= 0 || rC > PC) continue;
          if (LC = Math.hypot(CC[0] - rC * vC[0], CC[1] - rC * vC[1], CC[2] - rC * vC[2]), LC > .7 || !oC(QC)) continue
        }(LC < hC || LC === hC && rC < kC) && lC(QC) && (cC = QC, hC = LC, kC = rC)
      }
      return cC
    }

    function Tl(CC, DC, lC) {
      let oC = 0,
        aC = 1 / 0;
      for (let PC = 0; PC < 3; PC++) {
        const AC = lC[PC] - CC[PC];
        if (0 === DC[PC]) {
          if (AC > 0 || AC + 1 < 0) return 1 / 0;
          continue
        }
        const KC = AC / DC[PC],
          LC = (AC + 1) / DC[PC];
        oC = Math.max(oC, Math.min(KC, LC)), aC = Math.min(aC, Math.max(KC, LC))
      }
      return oC <= aC ? oC : 1 / 0
    }
    var dl = lC(38960),
      Ml = lC(40152),
      Il = lC(40598);
    const el = [1, 1, 1];
    class ql {
      constructor(CC) {
        this.api = CC, this.meshes = null, this.shown = null
      }
      show(CC) {
        if (!(0, dl.c)(CC, this.shown))
          if (this.shown = null === CC ? null : [CC[0], CC[1], CC[2]], null !== this.meshes)
            for (const DC of this.meshes) this.api.setGameMesh(DC, null === CC ? {
              visible: !1
            } : {
              anchor: CC,
              visible: !0
            });
          else if (null !== CC) {
          const DC = [Ml.f, Ml.f, Ml.f, 0, 0, 0];
          this.meshes = [this.build([DC], Ml.i, CC), this.build((0, Ml.d)(), Ml.m, CC)]
        }
      }
      dispose() {
        for (const DC of null !== (CC = this.meshes) && void 0 !== CC ? CC : []) {
          var CC;
          this.api.disposeGameMesh(DC)
        }
        this.meshes = null, this.shown = null
      }
      build(CC, DC, lC) {
        const oC = [],
          aC = [];
        for (const [PC, AC, KC, LC, vC, bC] of CC)(0, Il.g)(oC, aC, [LC + .5, vC + .5, bC + .5], [PC, AC, KC]);
        return this.api.createGameMesh({
          positions: oC,
          indices: aC
        }, {
          rgb: el,
          alpha: DC,
          onTop: !0
        }, lC)
      }
    }

    function tl(CC, DC) {
      const lC = tD.c.ii / 2;
      return CC[0] < DC[0] + lC && CC[0] + 1 > DC[0] - lC && CC[1] < DC[1] + tD.c.Xi && CC[1] + 1 > DC[1] && CC[2] < DC[2] + lC && CC[2] + 1 > DC[2] - lC
    }

    function Fl(CC, DC) {
      return CC.getClientOption(DC, "blockReach") + 1
    }
    class Jl {
      constructor(CC, DC, lC) {
        this.api = CC, this.localPlayerId = DC, this.foreseen = lC, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(CC) {
        this.cells = CC
      }
      playerMoved() {
        return Ol(this.api.getPositionView(this.localPlayerId)).some(((CC, DC) => CC !== this.playerCells[DC]))
      }
      yk(CC) {
        const DC = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Ol(DC)), this.next = this.pickFrom(null === CC ? [DC[0], DC[1] + 1, DC[2]] : (0, dl.b)(CC), (() => !1)), this.next
      }
      pickFrom(CC, DC) {
        const lC = this.api.getPositionView(this.localPlayerId),
          oC = [lC[0], lC[1] + tD.c.Xi * tD.c.playerEyeToHeightRatio, lC[2]],
          aC = Fl(this.api, this.localPlayerId),
          {
            cells: PC
          } = this,
          AC = CC => [PC[CC], PC[CC + 1], PC[CC + 2]],
          KC = function(CC, DC, lC, oC, aC, PC) {
            let AC = -1,
              KC = -1,
              LC = 1 / 0;
            for (let vC = 0; vC < CC.length; vC += DC) {
              const DC = (PC(vC) ? 2 : 0) + (oC(vC) ? 1 : 0);
              if (DC < KC || aC(vC)) continue;
              const bC = (CC[vC] + .5 - lC[0]) ** 2 + (CC[vC + 1] + .5 - lC[1]) ** 2 + (CC[vC + 2] + .5 - lC[2]) ** 2;
              (DC > KC || bC < LC) && (AC = vC, KC = DC, LC = bC)
            }
            return AC
          }(PC, 4, CC, (CC => 1 === PC[CC + 3]), (CC => {
            const oC = AC(CC);
            return tl(oC, lC) || this.foreseen.has(oC.join()) || DC(oC)
          }), (CC => function(CC, DC, lC) {
            return (DC[0] + .5 - CC[0]) ** 2 + (DC[1] + .5 - CC[1]) ** 2 + (DC[2] + .5 - CC[2]) ** 2 <= lC ** 2
          }(oC, AC(CC), aC)));
        return -1 === KC ? null : AC(KC)
      }
    }

    function Ol(CC) {
      let [DC, lC, oC] = CC;
      const aC = tD.c.ii / 2;
      return [Math.floor(DC), Math.floor(lC), Math.floor(oC), Math.floor(DC - aC), Math.floor(DC + aC), Math.floor(lC + tD.c.Xi), Math.floor(oC - aC), Math.floor(oC + aC)]
    }
    class Vl {
      constructor(CC, DC, lC) {
        this.api = CC, this.localPlayerId = DC, this.pickNext = lC, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(CC) {
        const [DC, , lC] = CC.cameraDirection, oC = Math.hypot(DC, lC);
        oC > .001 && (this.heading = [DC / oC, lC / oC])
      }
      tapped(CC, DC, lC) {
        const oC = Fl(this.api, this.localPlayerId),
          {
            origin: aC,
            direction: PC
          } = this.api.getActionRay(),
          AC = [...aC],
          KC = [
            [AC, [AC[0] + PC[0] * oC, AC[1] + PC[1] * oC, AC[2] + PC[2] * oC]]
          ];
        null !== CC && KC.push([AC, (0, dl.b)(CC)]), this.tap = {
          lines: KC,
          next: DC,
          ms: lC
        }
      }
      filled(CC, DC) {
        this.tap = null, this.turnFrom(CC, DC), this.retry(DC)
      }
      arrived(CC, DC) {
        const {
          tap: lC
        } = this;
        if (null === lC || DC - lC.ms > 1500) return null;
        const oC = (0, dl.b)(CC);
        return (0, dl.c)(lC.next, CC) || lC.lines.some((CC => {
          let [DC, lC] = CC;
          return function(CC, DC, lC) {
            const oC = [lC[0] - DC[0], lC[1] - DC[1], lC[2] - DC[2]],
              aC = [CC[0] - DC[0], CC[1] - DC[1], CC[2] - DC[2]],
              PC = oC[0] ** 2 + oC[1] ** 2 + oC[2] ** 2,
              AC = 0 === PC ? 0 : Math.min(1, Math.max(0, (aC[0] * oC[0] + aC[1] * oC[1] + aC[2] * oC[2]) / PC));
            return Math.hypot(aC[0] - oC[0] * AC, aC[1] - oC[1] * AC, aC[2] - oC[2] * AC)
          }(oC, DC, lC) <= .9
        })) ? (this.tap = null, this.turnFrom(CC, DC), lC.ms) : null
      }
      turnFrom(CC, DC) {
        this.pending = {
          from: CC,
          ms: DC,
          turnMs: Math.max(50, Math.min(250, DC - this.lastFillMs))
        }, this.lastFillMs = DC
      }
      retry(CC) {
        const {
          pending: DC
        } = this;
        if (null === DC) return;
        if (CC - DC.ms > 1500) return void(this.pending = null);
        const lC = this.pickNext((0, dl.b)(DC.from), (CC => (0, dl.c)(CC, DC.from)));
        if (null === lC) return;
        this.pending = null;
        const {
          turning: oC
        } = this;
        if (null !== oC && CC < oC.endMs && (0, dl.c)(oC.to, lC)) return;
        const aC = this.api.getActionRay().origin,
          PC = [lC[0] + .5 - aC[0], lC[1] + .5 - aC[1], lC[2] + .5 - aC[2]],
          AC = Math.hypot(PC[0], PC[2]);
        if (AC < .3) {
          const CC = Math.max(AC, .001);
          PC[0] = this.heading[0] * CC, PC[2] = this.heading[1] * CC
        }
        this.api.turnCamera(PC, DC.turnMs), this.turning = {
          to: lC,
          endMs: CC + DC.turnMs
        }
      }
    }
    class Hl {
      constructor(CC, DC, lC, oC) {
        this.api = CC, this.localPlayerId = DC, this.juice = lC, this.tracker = oC, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new FD(CC), this.meshes = new JD.q(CC), this.outline = new ql(CC), this.nextCell = new Jl(CC, DC, this.foreseen), this.turn = new Vl(CC, DC, ((CC, DC) => this.nextCell.pickFrom(CC, DC)))
      }
      nc(CC) {
        const DC = "active" === CC[0] ? `${CC[1]}|${CC[3]}|${CC[4]}|${CC[5]}|${CC[6]}` : "";
        if ("active" !== CC[0]) "built" === CC[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , lC, oC, aC, PC] = CC;
          DC !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = lC) : lC === this.layerY ? this.burstUnlisted(oC) : lC > this.layerY && this.finishLayer(lC), this.layerY = lC, this.layerCells.has(lC) || this.layerCells.set(lC, oC.filter(Wl)), this.ghostCells = oC, this.palette = aC, this.occupiedCells = PC
        }
        DC !== this.blueprint && (this.tracker.show("active" === CC[0] && CC[2] ? {
          id: CC[1],
          y: CC[4]
        } : null), this.blueprint = DC, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((CC => this.api.blockNameToBlockId(CC))), this.chunkWatch.watch([...this.ghostCells.filter(Wl), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(CC) {
        this.burstUnlisted([]), CC > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = CC)
      }
      jc() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const CC = performance.now();
        let DC = !1;
        for (const [oC, aC] of this.foreseen) {
          var lC;
          if (CC - aC > 1e3) this.foreseen.delete(oC), DC = !0, (null === (lC = this.lastFilled) || void 0 === lC ? void 0 : lC.join()) === oC && (this.lastFilled = this.lastSeenFilled)
        }(DC || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(CC) {
        const DC = new Set;
        for (let aC = 0; aC < CC.length; aC += 4) DC.add(`${CC[aC]},${CC[aC+1]},${CC[aC+2]}`);
        const lC = [],
          {
            ghostCells: oC
          } = this;
        for (let aC = 0; aC < oC.length; aC += 4) {
          const CC = `${oC[aC]},${oC[aC+1]},${oC[aC+2]}`;
          !DC.has(CC) && this.open.delete(CC) && lC.push(this.filledCell(aC))
        }
        this.burst(lC)
      }
      refresh() {
        const {
          ghostCells: CC,
          palette: DC,
          occupiedCells: lC
        } = this, oC = new JD.m, aC = new Set, PC = [], AC = [];
        let KC = 0;
        for (let LC = 0; LC < CC.length; LC += 4) {
          const [lC, vC, bC, cC] = [CC[LC], CC[LC + 1], CC[LC + 2], CC[LC + 3]], hC = this.api.getBlockId(lC, vC, bC), kC = `${lC},${vC},${bC}`, QC = dD(this.blockIds[cC], hC);
          !QC && MD(hC) ? oC.add(lC, vC, bC, eD(DC[cC]), JD.l, (0, qD.h)(DC[cC])) : QC ? this.open.has(kC) && PC.push(this.filledCell(LC)) : oC.add(lC, vC, bC, JD.h, JD.d), QC || KC++, !QC && this.api.isBlockInLoadedChunk(lC, vC, bC) && (aC.add(kC), AC.push(lC, vC, bC, MD(hC) ? 0 : 1))
        }
        this.open = aC, this.nextCell.setCells(AC), this.tracker.update(this.layerY, this.topLayerY, KC);
        for (let LC = 0; LC < lC.length; LC += 3) {
          const [CC, DC, aC] = [lC[LC], lC[LC + 1], lC[LC + 2]];
          MD(this.api.getBlockId(CC, DC, aC)) || oC.add(CC, DC, aC, JD.h, JD.d)
        }
        this.meshes.show(oC.toArray()), this.burst(PC), this.showNext(), this.turn.retry(performance.now())
      }
      burst(CC) {
        const DC = performance.now(),
          lC = [];
        for (const [aC, PC, AC] of CC) {
          const CC = [aC, PC, AC];
          this.lastSeenFilled = CC, this.foreseen.delete(CC.join()) || lC.push(CC)
        }
        const oC = this.isHolding(DC);
        for (const aC of lC) {
          if (this.lastFilled = aC, oC && this.pressFilled) {
            this.turn.filled(aC, DC);
            continue
          }
          const CC = this.turn.arrived(aC, DC);
          if (null !== CC) {
            this.pressFilled = oC;
            for (const [DC, lC] of this.foreseen) lC <= CC && this.foreseen.delete(DC)
          }
        }
        this.juice.filled(CC)
      }
      showNext() {
        var CC;
        this.outline.show(null !== (CC = this.aimed) && void 0 !== CC ? CC : this.nextCell.yk(this.lastFilled))
      }
      afterRender(CC) {
        var DC;
        this.turn.look(CC);
        const lC = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === lC ? null : lC.position), this.outline.show(null !== (DC = this.aimed) && void 0 !== DC ? DC : this.nextCell.get())
      }
      isHolding(CC) {
        return null !== this.altMs && CC - this.altMs <= 500
      }
      attemptAltAction(CC) {
        const DC = performance.now();
        if (this.isHolding(DC) || (this.pressFilled = !1), this.altMs = DC, this.pressFilled) return "preventPlacement";
        const lC = this.findAimed(CC);
        if (null !== lC) return this.foreseen.set(lC.join(), DC), this.lastFilled = lC, this.aimed = null, this.showNext(), this.turn.filled(lC, DC), this.pressFilled = !0, "preventPlacement";
        {
          const lC = this.nextCell.get();
          null !== lC && this.turn.tapped(CC, lC, DC)
        }
      }
      holdPressOnEntity() {
        const CC = performance.now();
        this.pressFilled && this.isHolding(CC) && (this.altMs = CC)
      }
      findAimed(CC) {
        return function(CC, DC, lC, oC, aC, PC, AC) {
          const KC = CC.joC(DC),
            LC = null === KC || null === CC.blockNameToBlockId(KC.name, !0) ? null : KC.name,
            vC = CC.getPositionView(DC),
            {
              origin: bC,
              direction: cC
            } = CC.getActionRay(),
            hC = Ul(oC, {
              from: bC,
              dir: cC,
              reach: Fl(CC, DC),
              solid: lC
            }, (DC => {
              const lC = [oC[DC], oC[DC + 1], oC[DC + 2]];
              return !dD(aC[oC[DC + 3]], CC.getBlockId(...lC)) && !AC.has(lC.join()) && CC.isBlockInLoadedChunk(...lC) && !tl(lC, vC)
            }), (CC => null === LC || LC === ID(aC[oC[CC + 3]])), (CC => null !== PC && oC[CC] === PC[0] && oC[CC + 1] === PC[1] && oC[CC + 2] === PC[2]));
          return -1 === hC ? null : [oC[hC], oC[hC + 1], oC[hC + 2]]
        }(this.api, this.localPlayerId, CC, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(CC) {
        const {
          ghostCells: DC
        } = this, [lC, oC, aC] = eD(this.palette[DC[CC + 3]]);
        return [DC[CC], DC[CC + 1], DC[CC + 2], lC, oC, aC]
      }
    }

    function Wl(CC, DC) {
      return DC % 4 !== 3
    }
    class ml {
      constructor(CC) {
        this.api = CC, this.sent = !1
      }
      jc() {
        this.sent || KC.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var fl = lC(3176),
      Gl = lC(41255);

    function gl(CC, DC, lC) {
      const oC = [255 * CC, 255 * DC, 255 * lC],
        [aC, PC, AC] = oC.map((CC => CC + .4 * (255 - CC)));
      return {
        texture: "square_particle",
        mc: 48,
        minLifeTime: .3 / Gl.b,
        maxLifeTime: .55 / Gl.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Gl.b * Gl.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...oC, 1],
          maxColor: [aC, PC, AC, 1]
        }, {
          timeFraction: 1,
          minColor: [...oC, 0],
          maxColor: [aC, PC, AC, 0]
        }],
        blendMode: fl.g.Standard
      }
    }
    const zl = {
      texture: "glint",
      mipmaps: !1,
      mc: 96,
      minLifeTime: .5 / Gl.b,
      maxLifeTime: .9 / Gl.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Gl.b * Gl.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: fl.g.OneOne
    };
    class Yl {
      constructor(CC, DC) {
        this.api = CC, this.localPlayerId = DC, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(CC) {
        if (this.api.particlesEnabled())
          for (const [DC, lC, oC, aC, PC, AC] of CC.slice(0, 3)) {
            const CC = `${aC},${PC},${AC}`;
            let KC = this.chips.get(CC);
            void 0 === KC && (KC = this.api.createParticles(gl(aC, PC, AC), {
              pos: [DC + .5, lC + .5, oC + .5]
            }), this.chips.set(CC, KC));
            for (let DC = 0; DC < 8; DC++) this.setPoint(DC, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            KC.emitPoints([DC + .5, lC + .5, oC + .5], this.points, 8)
          }
      }
      layerDone(CC) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const DC = CC.length / 3;
        if (0 === DC || !this.api.particlesEnabled()) return;
        const lC = Math.min(DC, 48),
          [oC, aC, PC] = [CC[0] + .5, CC[1] + 1, CC[2] + .5];
        let AC = 0;
        for (let KC = 0; KC < lC; KC++) {
          const LC = 3 * Math.floor(KC * DC / lC);
          for (let DC = 0; DC < 2; DC++) this.setPoint(AC++, CC[LC] + Math.random() - oC, CC[LC + 1] + 1 - aC, CC[LC + 2] + Math.random() - PC, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(zl, {
          pos: [oC, aC, PC]
        }), this.sparkles.emitPoints([oC, aC, PC], this.points, AC)
      }
      dispose() {
        var CC;
        for (const DC of this.chips.values()) DC.stop();
        this.chips.clear(), null === (CC = this.sparkles) || void 0 === CC || CC.stop(), this.sparkles = null
      }
      setPoint(CC, DC, lC, oC, aC) {
        const PC = 4 * CC;
        this.points[PC] = DC, this.points[PC + 1] = lC, this.points[PC + 2] = oC, this.points[PC + 3] = aC
      }
    }
    const Nl = "SpecialAction1",
      pl = "KeyY",
      Co = "KeyX";

    function Do(CC) {
      let {
        placement: DC
      } = CC;
      const lC = (0, LC.k)(mD, DC.getView()),
        {
          t: oC
        } = (0, bC.E)(),
        {
          isTouchScreen: aC
        } = (0, KC.n)(["isTouchScreen"]),
        AC = (0, PC.useContext)(nC),
        cC = null !== lC,
        QC = cC && !lC.blocked && !lC.waiting;
      if ((0, RC.e)((CC => cC && !CC.repeat && !(0, EC.isTypingInInput)() && !(0, kC.p)() && !aC), (CC => {
          const lC = function(CC, DC, lC) {
            if (CC === Co) return DC.stop;
            if (CC === pl) return lC ? DC.build : ao;
            return vC.x[Nl].includes(CC) ? DC.rotate : null
          }(CC.code, DC, QC);
          null !== lC && (CC.stopPropagation(), lC())
        })), !cC) return null;
      let yC = aC ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return lC.blocked ? yC = "plotsGame:placementOffPlot" : lC.toClear > 0 ? yC = "plotsGame:placementClear" : "placeSpot" !== AC.hint && "placeBuild" !== AC.hint || (yC = null), (0, IC.jsx)(rC.f, {
        placement: "bottom",
        children: (0, IC.jsxs)("div", {
          ref: AC.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, IC.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: oC(BC(lC.id).displayName.translationKey)
          }), null !== yC && (0, IC.jsx)("div", {
            className: hC()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: lC.refusals > 0
            }),
            children: oC(yC)
          }, lC.refusals), (0, IC.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, IC.jsxs)(vl.f, {
              onClick: DC.rotate,
              children: [(0, IC.jsx)(oo, {
                noaAction: Nl
              }), oC("plotsGame:placementRotate")]
            }), (0, IC.jsxs)(vl.J, {
              onClick: DC.stop,
              children: [(0, IC.jsx)(oo, {
                keyCode: Co
              }), oC("general:cancel")]
            }), (0, IC.jsx)("span", {
              ref: AC.buildRef,
              className: hC()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === AC.hint && QC && aC
              }),
              children: (0, IC.jsxs)(vl.k, {
                disabled: !QC,
                onClick: DC.build,
                children: [(0, IC.jsx)(oo, {
                  keyCode: pl
                }), oC("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function oo(CC) {
      return (0, IC.jsx)(XC.d, {
        className: "PlotsPlacementKey",
        ...CC
      })
    }

    function ao() {}
    var Po = lC(3468),
      Ao = lC(35967),
      Ko = lC(2256),
      Lo = lC(1396);
    const vo = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function bo(CC) {
      let {
        hud: DC
      } = CC;
      const lC = (0, LC.k)(DD, DC.getPlot()),
        [oC, aC] = (0, PC.useState)(null),
        AC = (0, Ao.k)(oC);
      if ("none" === lC[0]) return null;
      const [, KC, vC, bC, cC, kC] = lC;
      return (0, IC.jsx)("div", {
        className: hC()("PlotsPlotBannerContainer", {
          Below: AC
        }),
        children: (0, IC.jsx)(co, {
          plotX: KC,
          plotZ: vC,
          ownerName: bC,
          ownerId: cC,
          relation: kC,
          plaqueRef: aC
        }, `${KC},${vC}`)
      })
    }

    function co(CC) {
      var DC, lC;
      let {
        plotX: oC,
        plotZ: aC,
        ownerName: PC,
        ownerId: AC,
        relation: KC,
        plaqueRef: LC
      } = CC;
      const {
        t: vC
      } = (0, bC.E)(), cC = (0, Ko.g)("hiddenPlayerNames"), kC = (0, Ko.g)("players"), QC = null === AC ? null : null !== (DC = null === (lC = kC.byId[AC]) || void 0 === lC ? void 0 : lC.cosmetics) && void 0 !== DC ? DC : null, rC = vC("plotsGame:plotBannerCoords", {
        x: oC,
        z: aC
      }), iC = "own" === KC || null !== PC;
      return (0, IC.jsxs)("div", {
        ref: LC,
        className: hC()("PlotsPlotBanner", {
          Own: "own" === KC,
          Shared: "shared" === KC
        }),
        role: "status",
        children: [(0, IC.jsxs)("span", {
          className: hC()("PlotsPlotBannerSeal", {
            Face: null !== QC
          }),
          children: [null !== QC && (0, IC.jsx)(Po.c, {
            cosmetics: QC
          }), null === QC && (0, IC.jsx)(yC.b, {
            name: vo[KC]
          })]
        }), (0, IC.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, IC.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === KC && vC("plotsGame:plotBannerYours"), "own" !== KC && null !== PC && vC("plotsGame:plotBannerOwner", {
              name: (0, Lo.f)(PC, cC)
            }), !iC && rC]
          }), iC && (0, IC.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [rC, "shared" === KC && (0, IC.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: vC("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const ho = function(CC, DC, lC, oC) {
      let {
        localPlayerId: aC
      } = oC;
      const KC = new aD;
      let LC = null,
        vC = null,
        bC = null,
        cC = null,
        hC = null,
        kC = null;
      const QC = [];
      return {
        onCreate: CC => {
          LC = new Yl(CC, aC);
          const DC = new CD;
          vC = new Hl(CC, aC, LC, DC), bC = new GD(CC, aC), cC = new MC(CC, bC), hC = new Ll(CC, aC, vC.nextCell), kC = new ml(CC), QC.push((0, AC.I)((0, PC.createElement)(Pl, {
            hud: KC,
            guide: hC,
            tracker: DC,
            placement: bC
          }, (0, PC.createElement)(bo, {
            hud: KC
          }), (0, PC.createElement)(qC, {
            journal: cC
          }), (0, PC.createElement)(Cl, {
            placement: bC
          }), (0, PC.createElement)(Do, {
            placement: bC
          })), {
            content: (0, PC.createElement)(Zl, {
              journal: cC,
              hud: KC,
              guide: hC
            })
          }))
        },
        jc: () => {
          kC.jc(), vC.jc(), bC.jc(), cC.jc()
        },
        onPlayerAttemptAltAction: (CC, DC, lC, oC, aC, PC) => {
          if (null !== PC) return void vC.holdPressOnEntity();
          const AC = void 0 === DC ? null : [DC, lC, oC];
          return vC.attemptAltAction(AC)
        },
        onPlayerClickUp: () => {
          vC.endPress()
        },
        onAfterRender: (CC, DC) => {
          bC.afterRender(DC), vC.afterRender(DC), hC.afterRender(DC)
        },
        onClose: () => {
          for (const CC of QC) CC();
          LC.dispose(), vC.dispose(), bC.dispose(), LC = null, vC = null, bC = null, cC = null, hC = null, kC = null
        },
        onReceivedMessageFromServer: (CC, DC) => {
          if ("plotsPlot" === CC) KC.receivePlot(DC);
          else if ("plotsBlueprint" === CC) {
            const CC = DC;
            vC.nc(CC), bC.nc(CC)
          } else "plotsJournal" === CC ? cC.nc(DC) : "plotsJournalOpen" === CC ? cC.openFromServer(DC) : "plotsPreviewEnd" === CC ? bC.endFromServer() : "plotsGuide" === CC ? KC.receiveGuide(DC) : "plotsGuideDone" === CC && KC.receiveGuideDone()
        }
      }
    }
  },
  40575: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC
    });
    var oC = lC(40568);
    const aC = 5,
      PC = [0, 0, 0],
      AC = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function KC(CC, DC, lC, KC, LC, vC) {
      let [bC, cC, hC] = KC;
      const kC = (bC + .5 - lC[0]) ** 2 + (cC - lC[1]) ** 2 + (hC + .5 - lC[2]) ** 2;
      let QC = null;
      kC <= vC ** 2 && (PC[0] = bC + .5, PC[1] = cC + LC, PC[2] = hC + .5, QC = DC.projectWorldPosToViewport(PC));
      const rC = null !== QC && QC.x > -aC && QC.x < 100 + aC && QC.y > -aC && QC.y < 100 + aC;
      return (0, oC.f)(CC, !rC), rC ? (AC.x = QC.x, AC.y = QC.y, AC.distSq = kC, AC) : null
    }
  },
  41255: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      d: () => PC
    });
    const oC = 1 / .6,
      aC = {
        kind: "smokePuff"
      };
    class PC {
      constructor(CC, DC, lC) {
        this.style = CC, this.mc = DC, this.half = lC, this.particles = null, this.lastFrame = -1
      }
      emit(CC, DC, lC) {
        let PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return lC !== this.lastFrame && (this.lastFrame = lC, this.particles || (this.particles = CC.createParticles(function(CC, DC) {
          const [
            [lC, PC, AC],
            [KC, LC, vC]
          ] = CC.colours;
          return {
            texture: CC.soft ? aC : "square_particle",
            mc: DC,
            minLifeTime: CC.life[0] / oC,
            maxLifeTime: CC.life[1] / oC,
            minEmitPower: CC.power[0] * oC,
            maxEmitPower: CC.power[1] * oC,
            minSize: CC.size[0],
            maxSize: CC.size[1],
            emitRate: 0,
            gravity: [0, CC.lift * oC * oC, 0],
            dir1: [-CC.spread, 1, -CC.spread],
            dir2: [CC.spread, 1, CC.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [lC, PC, AC, CC.alpha],
              maxColor: [KC, LC, vC, CC.alpha]
            }, {
              timeFraction: 1,
              minColor: [lC, PC, AC, 0],
              maxColor: [KC, LC, vC, 0]
            }],
            blendMode: CC.blendMode
          }
        }(this.style, this.mc), {
          pos: DC,
          half: this.half
        })), this.particles.moveTo(DC, this.half), this.particles.emit(PC), !0)
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null
      }
    }
  },
  41740: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      e: () => KC,
      f: () => LC
    });
    const oC = new Map,
      aC = [];

    function PC() {
      for (const CC of aC) CC()
    }

    function AC(CC) {
      var DC;
      return oC.set(CC, (null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : 0) + 1), PC(), () => {
        const DC = oC.get(CC) - 1;
        0 === DC ? oC.delete(CC) : oC.set(CC, DC), PC()
      }
    }

    function KC() {
      return [...oC.keys()]
    }

    function LC(CC) {
      aC.push(CC)
    }
  },
  38943: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => eC,
      E: () => qC,
      G: () => MC,
      J: () => tC,
      b: () => LC,
      d: () => sC,
      f: () => KC,
      h: () => dC,
      j: () => SC,
      m: () => nC,
      n: () => TC,
      r: () => UC,
      u: () => jC,
      y: () => IC
    });
    var oC = lC(46);
    const aC = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      PC = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      AC = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KC = PC.filter((CC => "docsButton" !== CC)),
      LC = AC.filter((CC => "aiHelperButton" !== CC)),
      vC = "codeEditorTutorials",
      bC = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      cC = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let hC = null,
      kC = null;
    const QC = new Set,
      rC = new Set;
    let yC = null;
    const iC = new Set,
      XC = new Set;

    function RC() {
      XC.forEach((CC => {
        CC()
      }))
    }

    function EC() {
      if (!hC) {
        const CC = oC.i.getItem(vC);
        hC = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof CC && null !== CC ? CC : {}
        }
      }
      return hC
    }

    function xC(CC) {
      const DC = EC();
      DC[CC] || (hC = {
        ...DC,
        [CC]: !0
      }, oC.i.setItem(vC, hC))
    }

    function nC(CC) {
      return "docsOverview" === CC ? PC : "aiHelperOverview" === CC ? AC : kC ? aC[kC] : []
    }

    function wC(CC) {
      return ("worldCodeButton" !== CC || !EC().worldCodeIntroShown) && !iC.has(CC)
    }

    function uC(CC) {
      var DC;
      return (null === (DC = yC) || void 0 === DC ? void 0 : DC.name) === CC ? yC.stepsDone : QC
    }

    function jC(CC, DC) {
      if (! function(CC) {
          return yC ? yC.name === CC : "welcome" === CC
        }(CC) || !wC(DC) || uC(CC).has(DC)) return !1;
      if (yC) return !0;
      const lC = bC[DC];
      return lC ? !EC()[lC] || rC.has(DC) : !EC()[cC[CC]]
    }

    function SC(CC) {
      var DC;
      return null !== (DC = nC(CC).find((DC => jC(CC, DC)))) && void 0 !== DC ? DC : null
    }

    function BC(CC) {
      var DC;
      xC(cC[CC]), (null === (DC = yC) || void 0 === DC ? void 0 : DC.name) === CC && (yC = null)
    }

    function sC(CC) {
      const DC = (yC ? [yC.name] : ["welcome", "docsOverview"]).find((DC => SC(DC) === CC));
      if (!DC) return;
      uC(DC).add(CC);
      const lC = bC[CC];
      lC && (xC(lC), yC || rC.add(CC)), null === SC(DC) && BC(DC), RC()
    }

    function ZC(CC, DC) {
      const lC = nC(CC),
        oC = uC(CC);
      for (let aC = lC.indexOf(DC) - 1; aC >= 0; aC--)
        if (oC.has(lC[aC]) && wC(lC[aC])) return lC[aC];
      return null
    }

    function UC(CC, DC) {
      return null !== ZC(CC, DC)
    }

    function TC(CC, DC) {
      const lC = ZC(CC, DC);
      lC && (uC(CC).delete(lC), RC())
    }

    function dC(CC) {
      BC(CC), "welcome" === CC && nC("welcome").forEach((CC => {
        const DC = bC[CC];
        DC && xC(DC)
      })), RC()
    }

    function MC(CC) {
      yC = {
        name: CC,
        stepsDone: new Set
      }, RC()
    }

    function IC() {
      (yC || 0 !== QC.size || 0 !== rC.size) && (yC = null, QC.clear(), rC.clear(), RC())
    }

    function eC(CC, DC) {
      const lC = DC ? CC : kC === CC ? null : kC;
      lC !== kC && (kC = lC, RC())
    }

    function qC(CC, DC) {
      iC.has(CC) === DC && (DC ? iC.delete(CC) : iC.add(CC), RC())
    }

    function tC(CC) {
      return XC.add(CC), () => {
        XC.delete(CC)
      }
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
  },
  40497: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => uC,
      D: () => xC,
      F: () => EC,
      I: () => hC,
      L: () => rC,
      M: () => iC,
      O: () => aC,
      c: () => bC,
      e: () => LC,
      i: () => RC,
      j: () => vC,
      n: () => KC,
      o: () => AC,
      s: () => PC,
      u: () => wC,
      w: () => kC,
      x: () => nC
    });
    var oC = lC(10796);

    function aC(CC) {
      return Math.floor(CC).toLocaleString("en-US")
    }
    const PC = 2e3,
      AC = .005,
      KC = .001,
      LC = 2,
      vC = "Fluid Tank",
      bC = "Coolant Mixer",
      cC = 144;

    function hC(CC) {
      const DC = CC.split("|")[0];
      return (0, oC.g)(DC) ? DC === oC.c ? "cryo" : "water" : null
    }
    const kC = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      QC = 63;

    function rC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const lC = DC ? function(CC, DC, lC) {
        const oC = kC.findIndex((oC => {
          let [aC, PC, AC] = oC;
          return aC === CC && PC === DC && AC === lC
        }));
        return oC < 0 ? 0 : 1 << oC
      }(DC[0], DC[1], DC[2]) : 0;
      return "maker" === CC ? {
        kind: CC,
        faces: lC
      } : "user" === CC ? {
        kind: CC,
        faces: QC & ~lC
      } : {
        kind: CC,
        faces: QC
      }
    }

    function yC(CC) {
      return "pipe" === CC || "tank" === CC || "maker" === CC
    }

    function iC(CC, DC, lC) {
      return 0 !== (CC.faces & 1 << lC) && 0 !== (DC.faces & 1 << (1 ^ lC)) && (yC(CC.kind) || yC(DC.kind))
    }
    const XC = (CC, DC, lC, oC) => ({
        input: CC,
        inputAmount: oC,
        output: DC,
        outputAmount: lC
      }),
      RC = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [XC("Uranium Grit", "Uranium Pellet", 1, 12), XC("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [XC("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: cC,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function EC(CC, DC) {
      return 1e3 * (null !== DC && void 0 !== DC ? DC : 0) / CC.opMs
    }

    function xC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const lC = EC(RC["Coolant Mixer"], cC) * DC;
      return CC <= 0 ? 0 : Math.ceil(CC / lC - 1e-9)
    }
    const nC = "baf2Water",
      wC = "baf2waterclose",
      uC = "baf2wateropen"
  },
  41730: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      h: () => cC
    });
    var oC = lC(10709),
      aC = lC(10729),
      PC = lC(10749);
    const AC = [0, 0, 0, 1, 1, 1],
      KC = (0, aC.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      LC = (0, aC.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      vC = (0, aC.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      bC = [0, 1, 2, 3].map((CC => (0, aC.e)((0, aC.o)([
        [3, 2, 0, 5, 7, 3]
      ], CC))));

    function cC(CC) {
      const {
        jy: DC,
        model: lC,
        blockModel: aC,
        meta: cC
      } = oC.j[CC];
      return void 0 !== DC ? DC : "CentreCross" === lC ? KC : null !== aC && void 0 !== aC && aC.startsWith("torch") ? cC.halfblockPlacement === PC.b.side ? bC[cC.rot - 1] : cC.halfblockPlacement === PC.b.top ? vC : LC : AC
    }
  },
  40480: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => dC,
      i: () => MC
    });
    var oC = lC(10709),
      aC = lC(10737);
    const PC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var AC = lC(10756),
      KC = lC(40292),
      LC = lC(10749);
    const vC = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function bC(CC) {
      let [DC, lC] = CC;
      return [-lC, DC]
    }

    function cC(CC, DC) {
      return CC[0] === DC[0] && CC[1] === DC[1]
    }

    function hC(CC, DC) {
      return CC[0] * DC[0] + CC[1] * DC[1] === 0
    }
    const kC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var QC = lC(10787);

    function rC(CC, DC, lC, oC, aC) {
      return DC < QC.q || DC >= QC.q + QC.t || Math.floor(CC / QC.z) === Math.floor(oC / QC.z) && Math.floor(lC / QC.z) === Math.floor(aC / QC.z)
    }
    const yC = "Splitter",
      iC = "Sorting Gate",
      XC = new Set(QC.N),
      RC = new Set([...QC.N, "Belt Loader", "Fast Loader", iC]),
      EC = new Set(QC.x),
      xC = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function nC(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = oC.j[CC]) || void 0 === lC ? void 0 : lC.meta.rootName) && void 0 !== DC ? DC : ""
    }

    function wC(CC) {
      return nC(CC) === QC.g && (0, QC.$)(oC.j[CC].name)
    }
    var uC = lC(10745),
      jC = lC(10765);
    const SC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function BC(CC) {
      var DC, lC;
      const aC = null === (DC = oC.j[CC]) || void 0 === DC ? void 0 : DC.meta;
      return (null === aC || void 0 === aC ? void 0 : aC.rootName) !== jC.o ? null : {
        rot: null !== (lC = aC.rot) && void 0 !== lC ? lC : 1,
        half: (0, jC.f)(aC.rootName, aC.metaStr)
      }
    }

    function sC(CC, DC, lC, oC) {
      return BC(CC(DC, lC, oC))
    }

    function ZC(CC, DC, lC, oC, aC) {
      let {
        rot: PC,
        half: AC
      } = aC;
      const [KC, LC] = (0, jC.m)(PC, AC), vC = sC(CC, DC + KC, lC, oC + LC);
      return null !== vC && vC.rot === PC && vC.half === jC.s[AC]
    }
    var UC = lC(40489);
    const TC = [new class {
      constructor() {
        this.reshapeOffsets = kC
      }
      handles(CC) {
        var DC;
        return "Stairs" === (null === (DC = oC.j[CC]) || void 0 === DC ? void 0 : DC.model)
      }
      affects(CC) {
        return this.handles(CC)
      }
      shape(CC, DC, lC, aC, PC) {
        const AC = this.stairsOf(PC),
          KC = this.cornerAt(CC, DC, lC, aC, AC),
          vC = AC.half === LC.b.top ? "top" : "bot";
        return (0, oC.m)(`${oC.j[PC].meta.rootName}|meta|rot${AC.rot}|${vC}${null===KC?"":`|${KC}`}`)
      }
      stairsOf(CC) {
        const {
          rot: DC,
          halfblockPlacement: lC
        } = oC.j[CC].meta;
        return {
          rot: DC,
          half: lC
        }
      }
      stairsAt(CC, DC, lC, oC) {
        const aC = CC(DC, lC, oC);
        return this.handles(aC) ? this.stairsOf(aC) : null
      }
      cornerAt(CC, DC, lC, oC, aC) {
        let {
          rot: PC,
          half: AC
        } = aC;
        const KC = vC[PC],
          LC = aC => {
            let [KC, LC] = aC;
            const vC = this.stairsAt(CC, DC + KC, lC, oC + LC);
            return null !== vC && vC.rot === PC && vC.half === AC
          },
          kC = this.stairsAt(CC, DC + KC[0], lC, oC + KC[1]);
        if (null !== kC && kC.half === AC) {
          const CC = vC[kC.rot];
          if (hC(KC, CC) && !LC([-CC[0], -CC[1]])) return cC(CC, bC(KC)) ? "outerLeft" : "outerRight"
        }
        const QC = this.stairsAt(CC, DC - KC[0], lC, oC - KC[1]);
        if (null !== QC && QC.half === AC) {
          const CC = vC[QC.rot];
          if (hC(KC, CC) && !LC(CC)) return cC(CC, bC(KC)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = PC, this.rootIds = new Set(aC.h.map((CC => (0, oC.m)(CC))))
      }
      handles(CC) {
        var DC;
        const lC = null === (DC = oC.j[CC]) || void 0 === DC ? void 0 : DC.meta;
        return void 0 !== lC && this.rootIds.has(lC.rootId)
      }
      affects(CC) {
        return this.handles(CC)
      }
      placedBy(CC) {
        return oC.j[CC].meta.rootName === aC.m ? null : aC.m
      }
      shape(CC, DC, lC, PC, AC) {
        const {
          rootId: KC,
          rootName: LC,
          rot: vC
        } = oC.j[AC].meta;
        let bC = 0;
        return aC.x[vC].forEach(((aC, AC) => {
          var LC;
          let [cC, hC, kC] = aC;
          const QC = null === (LC = oC.j[CC(DC + cC, lC + hC, PC + kC)]) || void 0 === LC ? void 0 : LC.meta;
          (null === QC || void 0 === QC ? void 0 : QC.rootId) === KC && QC.rot === vC && (bC |= 1 << AC)
        })), (0, oC.m)((0, aC.f)(LC, vC, bC))
      }
    }, ...AC.d.map((CC => new KC.e(CC))), new class {
      constructor() {
        this.reshapeOffsets = xC
      }
      handles(CC) {
        const DC = nC(CC);
        return XC.has(DC) || DC === QC.g
      }
      affects(CC) {
        const DC = nC(CC);
        return RC.has(DC) || EC.has(DC) || DC === yC || DC === QC.g || void 0 !== QC.d[DC]
      }
      shape(CC, DC, lC, aC, PC, AC) {
        const {
          rootName: KC,
          rot: LC
        } = oC.j[PC].meta;
        return KC === QC.g ? AC ? PC : function(CC, DC, lC, aC, PC) {
          const [AC, KC] = QC.e[PC - 1];
          for (let LC = 1; LC <= QC.K; LC++) {
            const [vC, bC] = [DC - AC * LC, aC - KC * LC], cC = CC(vC, lC, bC);
            if (nC(cC) === QC.g && oC.j[cC].meta.rot === PC && rC(DC, lC, aC, vC, bC)) return (0, oC.m)((0, QC.gb)(PC, !wC(cC)))
          }
          return (0, oC.m)((0, QC.gb)(PC, !1))
        }(CC, DC, lC, aC, LC) : (0, oC.m)((0, QC.R)(KC, LC, function(CC, DC, lC, aC, PC) {
          const [AC, KC] = QC.e[PC - 1], LC = (PC, AC) => function(CC, DC, lC) {
            var aC;
            const PC = null === (aC = oC.j[CC]) || void 0 === aC ? void 0 : aC.meta;
            if (!PC) return !1;
            const AC = PC.rootName,
              KC = RC.has(AC) || wC(CC);
            if (!KC && !EC.has(AC) && AC !== yC) return !1;
            const [LC, vC] = QC.e[PC.rot - 1];
            if (KC && LC === -DC && vC === -lC) return !0;
            if (EC.has(AC)) return LC === DC && vC === lC;
            const bC = oC.j[CC].name;
            return (AC === yC ? (0, QC.fb)(bC, LC, vC) : AC === iC ? [(0, QC.V)(bC, LC, vC)] : []).some((CC => {
              let [oC, aC] = CC;
              return oC === -DC && aC === -lC
            }))
          }(CC(DC + PC, lC, aC + AC), PC, AC), vC = CC(DC - AC, lC, aC - KC), bC = nC(vC) === yC && oC.j[vC].meta.rot === PC, cC = 1 === QC.d[nC(CC(DC, lC - 1, aC))] || -1 === QC.d[nC(CC(DC, lC + 1, aC))];
          if (cC || bC || LC(-AC, -KC)) return null;
          const hC = LC(-KC, AC),
            kC = LC(KC, -AC);
          if (hC === kC) return null;
          return hC ? "turnLeft" : "turnRight"
        }(CC, DC, lC, aC, LC)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = SC, this.rootId = (0, oC.m)(jC.o)
      }
      handles(CC) {
        var DC;
        return (null === (DC = oC.j[CC]) || void 0 === DC ? void 0 : DC.meta.rootId) === this.rootId
      }
      affects(CC) {
        return this.handles(CC)
      }
      shape(CC, DC, lC, aC, PC, AC) {
        const KC = BC(PC);
        return (0, oC.m)((LC = KC.rot, null !== (vC = AC ? this.reshapedHalf(CC, DC, lC, aC, KC) : this.placedHalf(CC, DC, lC, aC, KC.rot)) ? (0, jC.c)(jC.o, LC, vC) : 1 === LC ? jC.o : `${jC.o}|meta|rot${LC}`));
        var LC, vC
      }
      placedHalf(CC, DC, lC, oC, aC) {
        const [PC, AC] = uC.c[aC];
        for (const [KC, LC] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const vC = DC + LC * PC,
            bC = oC + LC * AC,
            cC = sC(CC, vC, lC, bC);
          if (null !== cC && cC.rot === aC && (null === cC.half || !ZC(CC, vC, lC, bC, cC))) return KC
        }
        return null
      }
      reshapedHalf(CC, DC, lC, oC, aC) {
        if (null !== aC.half && ZC(CC, DC, lC, oC, aC)) return aC.half;
        for (const PC of ["right", "left"]) {
          const [AC, KC] = (0, jC.m)(aC.rot, PC), LC = sC(CC, DC + AC, lC, oC + KC);
          if (null !== LC && LC.rot === aC.rot && LC.half === jC.s[PC]) return PC
        }
        return null
      }
    }, new UC.b];

    function dC(CC, DC, lC, oC, aC) {
      let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const AC of TC)
        if (AC.handles(aC)) return AC.shape(CC, DC, lC, oC, aC, PC);
      return aC
    }

    function MC(CC) {
      for (const oC of TC) {
        var DC, lC;
        if (oC.handles(CC)) return null !== (DC = null === (lC = oC.placedBy) || void 0 === lC ? void 0 : lC.call(oC, CC)) && void 0 !== DC ? DC : null
      }
      return null
    }
  },
  40489: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => jC,
      f: () => EC,
      g: () => RC
    });
    var oC = lC(10709),
      aC = lC(10727),
      PC = lC(10796),
      AC = lC(40497),
      KC = lC(10787);
    const LC = (0, AC.L)("pipe"),
      vC = (0, AC.L)("tank"),
      bC = (0, AC.L)("port"),
      cC = "Reactor Port";

    function hC(CC, DC, lC) {
      const oC = new Set([PC.e, PC.c, cC, ...DC, ...lC, ...CC ? [AC.j] : []]);
      return {
        makers: new Set(DC),
        roots: oC
      }
    }
    const kC = {
        water: hC(!0, ["Condenser"], ["Centrifuge", "Synthesizer", AC.c]),
        cryo: hC(!1, [AC.c], [])
      },
      QC = new Set([...kC.water.roots, ...kC.cryo.roots]),
      rC = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      yC = aC.d.map((CC => rC[CC])),
      iC = yC.map((CC => {
        let [DC, lC, oC] = CC;
        return AC.w.findIndex((CC => {
          let [aC, PC, AC] = CC;
          return aC === DC && PC === lC && AC === oC
        }))
      }));

    function XC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const lC = oC.j[CC],
        aC = null === lC || void 0 === lC ? void 0 : lC.meta.rootName,
        hC = kC[DC];
      if (!aC || !hC.roots.has(aC)) return null;
      if ((0, PC.g)(aC)) return (0, AC.I)(lC.name) === DC ? LC : null;
      if (aC === AC.j) return vC;
      if (aC === cC) return lC.name.endsWith("|Water") ? bC : null;
      const [QC, rC] = KC.e[(lC.meta.rot || 1) - 1];
      return (0, AC.L)(hC.makers.has(aC) ? "maker" : "user", [-QC, 0, -rC])
    }

    function RC(CC, DC, lC, aC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: KC
      } = kC[PC];
      return yC.some(((vC, bC) => {
        var cC, hC;
        let [kC, QC, rC] = vC;
        const yC = CC(DC + kC, lC + QC, aC + rC),
          RC = XC(yC, PC);
        return null !== RC && KC.has(null !== (cC = null === (hC = oC.j[yC]) || void 0 === hC ? void 0 : hC.meta.rootName) && void 0 !== cC ? cC : "") && !(0, AC.M)(LC, RC, iC[bC])
      }))
    }

    function EC(CC) {
      const DC = oC.j[CC];
      return DC ? (0, AC.I)(DC.name) : null
    }
    let xC = null;

    function nC(CC) {
      if (!xC) {
        xC = new Map;
        for (const CC of ["water", "cryo"])
          for (let DC = 0; DC < 64; DC++)
            for (const lC of [!1, !0]) xC.set((0, PC.k)(CC, DC, lC), {
              Bk: CC,
              mask: DC,
              full: lC
            })
      }
      return xC.get(CC)
    }
    const wC = new Map(Array.from({
      length: PC.f + 1
    }, ((CC, DC) => [(0, PC.n)(DC), DC])));

    function uC(CC, DC, lC, aC, PC, AC) {
      return yC.some(((KC, LC) => {
        var vC, bC, cC;
        let [hC, kC, QC] = KC;
        if (0 === (AC >> LC & 1)) return !1;
        const rC = null !== (vC = null === (bC = oC.j[CC(DC + hC, lC + kC, aC + QC)]) || void 0 === bC ? void 0 : bC.name) && void 0 !== vC ? vC : "",
          yC = nC(rC);
        return yC ? yC.Bk === PC && yC.full : (null !== (cC = function(CC) {
          var DC;
          return null !== (DC = wC.get(CC)) && void 0 !== DC ? DC : null
        }(rC)) && void 0 !== cC ? cC : 0) > 0
      }))
    }
    class jC {
      constructor() {
        this.reshapeOffsets = yC
      }
      handles(CC) {
        return null !== EC(CC)
      }
      affects(CC) {
        var DC, lC;
        return QC.has(null !== (DC = null === (lC = oC.j[CC]) || void 0 === lC ? void 0 : lC.meta.rootName) && void 0 !== DC ? DC : "")
      }
      placedBy(CC) {
        var DC;
        return (null === (DC = oC.j[CC]) || void 0 === DC ? void 0 : DC.meta.rootName) === PC.c ? PC.e : null
      }
      shape(CC, DC, lC, aC, KC, vC) {
        var bC, cC, hC;
        const kC = null !== (bC = null === (cC = oC.j[KC]) || void 0 === cC ? void 0 : cC.name) && void 0 !== bC ? bC : "",
          QC = vC || kC !== PC.e ? null !== (hC = (0, AC.I)(kC)) && void 0 !== hC ? hC : "water" : function(CC, DC, lC, oC) {
            return yC.some(((aC, PC) => {
              let [KC, vC, bC] = aC;
              const cC = XC(CC(DC + KC, lC + vC, oC + bC), "cryo");
              return null !== cC && "port" !== cC.kind && (0, AC.M)(LC, cC, iC[PC])
            })) ? "cryo" : "water"
          }(CC, DC, lC, aC),
          rC = function(CC, DC, lC, oC) {
            let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              PC = 0;
            return yC.forEach(((KC, vC) => {
              let [bC, cC, hC] = KC;
              const kC = XC(CC(DC + bC, lC + cC, oC + hC), aC);
              kC && (0, AC.M)(LC, kC, iC[vC]) && (PC |= 1 << vC)
            })), PC
          }(CC, DC, lC, aC, QC),
          RC = vC ? function(CC) {
            var DC;
            return !0 === (null === (DC = nC(CC)) || void 0 === DC ? void 0 : DC.full)
          }(kC) : uC(CC, DC, lC, aC, QC, rC);
        return (0, oC.m)((0, PC.k)(QC, rC, RC))
      }
    }
  },
  38960: (CC, DC, lC) => {
    function oC(CC, DC) {
      return null === CC || null === DC ? CC === DC : CC[0] === DC[0] && CC[1] === DC[1] && CC[2] === DC[2]
    }

    function aC(CC) {
      return [CC[0] + .5, CC[1] + .5, CC[2] + .5]
    }
    lC.d(DC, {
      b: () => aC,
      c: () => oC
    })
  },
  40251: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      f: () => PC
    });
    const oC = ["Chest", "Loot Chest", "Moonstone Chest"],
      aC = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function PC(CC) {
      return aC.find((DC => DC.exactMatch ? CC === DC.name : CC.includes(DC.name)))
    }
  },
  38996: (CC, DC, lC) => {
    function oC(CC) {
      return CC.includes("Leaf Bed")
    }

    function aC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !oC(CC)
    }

    function PC(CC) {
      return CC.includes(" Strongbed")
    }

    function AC(CC) {
      return oC(CC) || aC(CC) || PC(CC)
    }
    lC.d(DC, {
      c: () => AC,
      f: () => oC,
      g: () => PC,
      k: () => aC
    })
  },
  38991: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC
    });
    var oC = lC(38996),
      aC = lC(10709);
    const PC = [],
      AC = [],
      KC = [],
      LC = [];
    for (const bC of Object.keys(aC.n))(0, oC.f)(bC) ? PC.push(bC) : (0, oC.k)(bC) && AC.push(bC), (0, oC.g)(bC) && KC.push(bC), (bC.includes(" Bed Head") || bC.includes(" Strongbed Head")) && LC.push(bC);
    const vC = {
      leafBeds: PC,
      woolBeds: AC,
      strongBeds: KC,
      beds: [...PC, ...AC, ...KC],
      bedHeads: LC,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40638: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);