export const id = 28;
export const ids = [28];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  40769: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => hP,
      f: () => DP,
      g: () => TP,
      i: () => yP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(71),
      SP = RP(93),
      GP = RP(1681),
      lP = RP(1784),
      wP = RP(1673),
      IP = RP(1521),
      gP = RP(1442),
      jP = RP(40771),
      vP = RP(1536);

    function yP(PP) {
      const [JP, RP] = (0, sP.useState)((() => (0, jP.o)(PP)));
      return (0, sP.useEffect)((() => (RP((0, jP.o)(PP)), (0, jP.J)((() => {
        RP((0, jP.o)(PP))
      })))), [PP]), JP
    }

    function zP(PP, JP) {
      "function" === typeof PP ? PP(JP) : PP && (PP.current = JP)
    }

    function pP(PP) {
      let {
        tutorial: JP,
        step: RP,
        enabled: AP = !0
      } = PP;
      const fP = yP(JP);
      return AP && fP === RP
    }

    function xP(PP, JP) {
      const RP = (0, jP.q)(PP),
        AP = RP.indexOf(JP);
      return !RP.slice(AP + 1).some((JP => (0, jP.x)(PP, JP)))
    }

    function LP(PP, JP, RP, AP) {
      let {
        tutorial: fP,
        step: sP,
        waitForClick: SP = !1,
        onPrevious: GP
      } = PP;
      const lP = JP && (0, jP.v)(fP, sP),
        wP = JP && !xP(fP, sP),
        gP = SP ? AP : RP;
      let vP = null;
      lP ? vP = () => {
        null === GP || void 0 === GP || GP(), (0, jP.s)(fP, sP)
      } : wP && (vP = () => {
        (0, jP.k)(fP)
      }), (0, IP.t)("popup", null !== gP && void 0 !== gP ? gP : RP, vP, JP && null !== gP, null, lP ? void 0 : "controller:menusSkipTutorial")
    }

    function HP(PP) {
      let {
        tutorial: JP,
        step: RP,
        text: AP,
        waitForClick: fP = !1,
        onPrevious: sP
      } = PP;
      const {
        t: SP
      } = (0, gP.A)(), GP = xP(JP, RP);
      return (0, vP.jsxs)(vP.Fragment, {
        children: [(0, vP.jsx)("div", {
          className: "TutorialStepText",
          children: AP
        }), (0, vP.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, jP.v)(JP, RP) && (0, vP.jsx)(lP.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === sP || void 0 === sP || sP(), (0, jP.s)(JP, RP)
            },
            children: SP("tutorial:back")
          }), !fP && (0, vP.jsx)(lP.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, jP.e)(RP)
            },
            padDefaultFocus: !0,
            children: SP(GP ? "tutorial:done" : "tutorial:next")
          }), !GP && (0, vP.jsx)(lP.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, jP.k)(JP)
            },
            children: SP("tutorial:skip")
          })]
        })]
      })
    }
    const ZP = 6;

    function nP(PP) {
      let {
        rect: JP,
        margin: RP
      } = PP;
      const AP = Math.max(0, JP.top - RP),
        fP = JP.bottom + RP,
        sP = Math.max(0, JP.left - RP),
        SP = JP.right + RP;
      return (0, vP.jsxs)(vP.Fragment, {
        children: [(0, vP.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: AP
          }
        }), (0, vP.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fP,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, vP.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AP,
            left: 0,
            width: sP,
            height: fP - AP
          }
        }), (0, vP.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AP,
            left: SP,
            right: 0,
            height: fP - AP
          }
        })]
      })
    }

    function DP(PP) {
      let {
        target: JP,
        placement: RP,
        boxRef: AP,
        className: lP,
        spotlight: IP = !0,
        spotlightMargin: gP = ZP,
        children: jP
      } = PP;
      const {
        getArrowProps: yP,
        getTooltipProps: zP,
        setTooltipRef: pP,
        setTriggerRef: xP,
        update: LP
      } = (0, GP.d)({
        placement: RP,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, gP]
      });
      (0, sP.useLayoutEffect)((() => {
        xP(JP)
      }), [JP, xP]);
      const HP = function(PP, JP) {
        const [RP, AP] = (0, sP.useState)(null);
        return (0, sP.useEffect)((() => {
          if (!JP || !PP) return void AP(null);
          let RP = 0,
            fP = null;
          const sP = () => {
            const JP = PP.getBoundingClientRect();
            fP && JP.left === fP.left && JP.top === fP.top && JP.width === fP.width && JP.height === fP.height || (fP = JP, AP(JP)), RP = requestAnimationFrame(sP)
          };
          return sP(), () => {
            cancelAnimationFrame(RP)
          }
        }), [PP, JP]), RP
      }(JP, IP);
      (0, sP.useEffect)((() => {
        null === LP || void 0 === LP || LP()
      }), [HP, LP]), (0, sP.useEffect)((() => {
        if (IP || !JP || !LP) return;
        const PP = new ResizeObserver((() => {
          LP()
        }));
        return PP.observe(JP), JP.parentElement && PP.observe(JP.parentElement), () => {
          PP.disconnect()
        }
      }), [JP, IP, LP]), (0, sP.useEffect)((() => {
        IP && (null === JP || void 0 === JP || JP.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JP, IP]);
      const DP = (0, sP.useCallback)((PP => {
        pP(PP), AP && (AP.current = PP)
      }), [pP, AP]);
      return (0, SP.createPortal)((0, vP.jsxs)(vP.Fragment, {
        children: [HP && (0, vP.jsx)(nP, {
          rect: HP,
          margin: gP
        }), (0, vP.jsxs)("div", {
          ref: DP,
          ...zP({
            className: fP()("tooltip-container SmallTextLight TutorialStep", lP)
          }),
          children: [jP, (0, vP.jsx)("div", {
            ...yP({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, wP.o)())
    }
    const TP = (0, sP.forwardRef)((function(PP, JP) {
      let {
        placement: RP = "right",
        children: AP,
        ...fP
      } = PP;
      const SP = pP(fP),
        GP = (0, sP.useRef)(null),
        lP = (0, sP.useRef)(null);
      LP(fP, SP, GP, lP);
      const [wP, IP] = (0, sP.useState)(null), gP = AP.ref, jP = (0, sP.useCallback)((PP => {
        lP.current = PP, IP(PP), zP(JP, PP), zP(gP, PP)
      }), [JP, gP]);
      return (0, vP.jsxs)(vP.Fragment, {
        children: [(0, sP.cloneElement)(AP, {
          ref: jP
        }), SP && (0, vP.jsx)(DP, {
          target: wP,
          placement: RP,
          boxRef: GP,
          children: (0, vP.jsx)(HP, {
            ...fP
          })
        })]
      })
    }));

    function hP(PP) {
      const JP = pP(PP),
        RP = (0, sP.useRef)(null);
      return LP(PP, JP, RP, null), JP ? (0, SP.createPortal)((0, vP.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, vP.jsx)("div", {
          ref: RP,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, vP.jsx)(HP, {
            ...PP
          })
        })
      }), (0, wP.o)()) : null
    }
  },
  37305: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP,
      l: () => IP,
      o: () => gP,
      r: () => jP,
      s: () => HP
    });
    var AP = RP(71),
      fP = RP(4486),
      sP = RP(4003),
      SP = RP(23),
      GP = RP(5817);
    const lP = 8,
      wP = "InGameHeaderContainer",
      IP = "TopRightElements",
      gP = "TopRightAlerts";

    function jP(PP) {
      const [JP] = (0, fP.d)(), [RP, sP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const JP = document.querySelector(`.${wP}`),
          RP = document.querySelector(`.${IP}`),
          AP = () => {
            const AP = PP.getBoundingClientRect(),
              fP = JP ? JP.getBoundingClientRect().right : 0,
              SP = RP ? RP.getBoundingClientRect().left : window.innerWidth,
              GP = AP.left < fP + lP,
              wP = AP.right > SP - lP;
            sP(GP || wP)
          };
        AP();
        const fP = new ResizeObserver(AP);
        return fP.observe(PP), JP && fP.observe(JP), RP && fP.observe(RP), () => {
          fP.disconnect()
        }
      }), [PP, JP]), RP
    }
    const vP = `.InGameUi .${wP}`,
      yP = [vP, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zP = `.InGameUi .${IP}`,
      pP = `${zP} .${GP.c}`,
      xP = 1e3,
      LP = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function HP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP,
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [GP, wP] = (0, AP.useState)(LP), IP = (0, AP.useRef)(null);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const AP = new ResizeObserver((() => {
          ZP()
        }));
        AP.observe(PP), JP && JP !== PP && AP.observe(JP);
        let GP = [],
          jP = null;

        function LP(PP, JP, RP) {
          wP((AP => AP.top === PP && AP.bottom === JP && AP.belowToasts === RP ? AP : {
            top: PP,
            bottom: JP,
            belowToasts: RP
          }))
        }

        function HP(PP) {
          var RP, AP;
          const fP = null !== (RP = null === JP || void 0 === JP || null === (AP = JP.offsetParent) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : 0;
          return Math.ceil(PP + lP / 2) - Math.round(fP)
        }

        function ZP() {
          var JP;
          const sP = PP.getBoundingClientRect(),
            SP = Math.ceil(sP.bottom),
            wP = function() {
              var PP, JP;
              const RP = yP.map((PP => document.querySelector(PP))).filter((PP => null !== PP));
              jP = fP ? document.querySelector(pP) : null;
              const sP = null === (PP = jP) || void 0 === PP ? void 0 : PP.closest(zP),
                SP = null === (JP = jP) || void 0 === JP ? void 0 : JP.closest(`.${gP}`),
                lP = jP && sP && SP ? [...RP, jP, sP, SP] : RP;
              for (const fP of lP) GP.includes(fP) || AP.observe(fP);
              for (const fP of GP) lP.includes(fP) || AP.unobserve(fP);
              return GP = lP, RP
            }(),
            IP = function(PP) {
              if (!jP) return null;
              const JP = jP.getBoundingClientRect();
              return JP.height <= 0 ? null : Array.from(jP.querySelectorAll(".NotificationToast")).some((JP => {
                const RP = JP.getBoundingClientRect();
                return RP.width > 0 && PP.left < RP.right + lP && PP.right > RP.left - lP
              })) ? HP(JP.bottom) : null
            }(sP),
            xP = wP.filter((PP => {
              const JP = PP.getBoundingClientRect();
              return JP.width > 0 && JP.height > 0 && sP.left < JP.right + lP && sP.right > JP.left - lP
            }));
          if (0 === xP.length && !RP) return void LP(null, SP, IP);
          const ZP = wP.find((PP => PP.matches(vP)));
          LP(HP(Math.max(null !== (JP = null === ZP || void 0 === ZP ? void 0 : ZP.getBoundingClientRect().bottom) && void 0 !== JP ? JP : 0, ...xP.map((PP => PP.getBoundingClientRect().bottom)))), SP, IP)
        }
        IP.current = ZP;
        const nP = setInterval(ZP, xP);
        ZP(), window.addEventListener("resize", ZP);
        const DP = (0, SP.o)(sP.f, ZP);
        return () => {
          IP.current = null, AP.disconnect(), clearInterval(nP), window.removeEventListener("resize", ZP), DP()
        }
      }), [PP, JP, RP, fP]), (0, AP.useLayoutEffect)((() => {
        var PP;
        null === (PP = IP.current) || void 0 === PP || PP.call(IP)
      }), [GP.top, GP.belowToasts]), GP
    }
  },
  11286: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    var AP = RP(71);

    function fP(PP, JP) {
      (0, AP.useEffect)((() => {
        var RP;
        null === (RP = PP.current) || void 0 === RP || RP.toggleAttribute("inert", JP)
      }), [PP, JP])
    }
  },
  41995: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      c: () => AP,
      g: () => IP,
      j: () => fP,
      n: () => SP,
      p: () => GP,
      q: () => lP,
      u: () => wP,
      x: () => sP
    });
    const AP = 1.001,
      fP = .501,
      sP = .025,
      SP = .75,
      GP = .375,
      lP = 1 - (1 - SP) / (1 - GP);

    function wP(PP) {
      return PP * (1 - GP) / (1 - GP * PP)
    }
    const IP = .08,
      gP = 4;

    function jP() {
      const PP = fP,
        JP = sP,
        RP = PP - JP / 2,
        AP = (2 * PP - 2 * JP) / (2 * gP - 1),
        SP = [];
      for (const fP of [-RP, RP])
        for (const sP of [-RP, RP])
          for (let RP = 0; RP < gP; RP++) {
            const GP = -PP + JP + AP * (2 * RP + .5);
            SP.push([AP, JP, JP, GP, fP, sP]), SP.push([JP, AP, JP, fP, GP, sP]), SP.push([JP, JP, AP, fP, sP, GP])
          }
      for (const fP of [-RP, RP])
        for (const PP of [-RP, RP])
          for (const AP of [-RP, RP]) SP.push([JP, JP, JP, fP, PP, AP]);
      return SP
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  42461: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      f: () => SP,
      i: () => GP,
      k: () => wP,
      m: () => gP,
      o: () => jP,
      r: () => IP
    });
    const AP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      fP = [0, 1, 2, 0, 2, 3],
      sP = [4, 5];

    function SP(PP, JP, RP, AP, fP) {
      for (let SP = 0; SP < 6; SP++) sP.includes(SP) === fP && vP(PP, JP, RP, AP, SP)
    }

    function GP(PP, JP, RP, AP) {
      for (let fP = 0; fP < 6; fP++) vP(PP, JP, RP, AP, fP)
    }

    function lP(PP, JP, RP, AP, fP) {
      for (let sP = 0; sP < 3; sP++) {
        const [SP, lP] = [(sP + 1) % 3, (sP + 2) % 3];
        for (const wP of [-1, 1])
          for (const IP of [-1, 1]) {
            const gP = [RP[0], RP[1], RP[2]];
            gP[SP] += wP * AP[SP] / 2, gP[lP] += IP * AP[lP] / 2;
            const jP = [fP, fP, fP];
            jP[sP] = AP[sP] + fP, GP(PP, JP, gP, jP)
          }
      }
    }

    function wP(PP, JP, RP, sP, SP) {
      for (let GP = 0; GP < 6; GP++)
        for (const lP of [0, 1]) {
          const [wP, IP, gP] = [lP + 2, lP + 1, (lP + 3) % 4], jP = PP.length / 3;
          for (const [JP, fP] of [
              [lP, IP],
              [wP, IP],
              [wP, gP],
              [lP, gP]
            ])
            for (let lP = 0; lP < 3; lP++) {
              const wP = AP[3 * (4 * GP + JP) + lP],
                IP = AP[3 * (4 * GP + fP) + lP];
              PP.push((wP + (IP - wP) * SP) * sP / 2 + RP[lP])
            }
          for (const PP of fP) JP.push(jP + PP)
        }
    }

    function IP(PP, JP, RP) {
      const AP = [JP[0] - PP[0], JP[1] - PP[1], JP[2] - PP[2]],
        fP = [(PP[0] + JP[0]) / 2, (PP[1] + JP[1]) / 2, (PP[2] + JP[2]) / 2],
        sP = [];
      for (let SP = 0; SP < 3; SP++) {
        const GP = (SP + 1) % 3,
          lP = (SP + 2) % 3;
        for (const wP of [PP[GP], JP[GP]])
          for (const IP of [PP[lP], JP[lP]]) {
            const PP = [0, 0, 0],
              JP = [RP, RP, RP];
            PP[SP] = fP[SP], JP[SP] = AP[SP] + RP, PP[GP] = wP, PP[lP] = IP, sP.push([PP, JP])
          }
      }
      return sP
    }

    function gP(PP, JP, RP) {
      const AP = JP[0][0],
        fP = [],
        sP = [];
      for (const [SP, lP] of JP) GP(fP, sP, [SP[0] - AP[0], SP[1] - AP[1], SP[2] - AP[2]], lP);
      return PP.createGameMesh({
        positions: fP,
        indices: sP
      }, RP, AP)
    }

    function jP(PP, JP, RP, AP) {
      const fP = [],
        sP = [];
      for (const [SP, lP, wP, IP, gP, jP] of JP) GP(fP, sP, [IP + .5, gP + .5, jP + .5], [SP, lP, wP]);
      return PP.createGameMesh({
        positions: fP,
        indices: sP
      }, RP, AP)
    }

    function vP(PP, JP, RP, sP, SP) {
      let [GP, lP, wP] = RP, [IP, gP, jP] = sP;
      const vP = PP.length / 3;
      for (let fP = 4 * SP; fP < 4 * SP + 4; fP++) PP.push(AP[3 * fP] * IP / 2 + GP, AP[3 * fP + 1] * gP / 2 + lP, AP[3 * fP + 2] * jP / 2 + wP);
      for (const AP of fP) JP.push(vP + AP)
    }
  },
  43696: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => lP,
      k: () => SP,
      n: () => wP,
      r: () => IP
    });
    var AP = RP(43702),
      fP = RP(42461);
    const sP = .35,
      SP = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      GP = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      lP = [.95, .2, .15];
    class wP {
      constructor() {
        this.groups = []
      }
      add(PP, JP, RP, fP, sP) {
        let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : AP.e;
        for (const AP of this.groups)
          if (jP(AP, fP, sP)) return AP.cells.push(PP, JP, RP), void AP.boxes.push(SP);
        this.groups.push({
          rgb: fP,
          look: sP,
          cells: [PP, JP, RP],
          boxes: [SP]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class IP {
      constructor(PP) {
        this.api = PP, this.shown = []
      }
      show(PP) {
        const JP = [];
        for (const RP of PP) {
          const PP = this.shown.findIndex((PP => {
            let {
              group: JP
            } = PP;
            return jP(JP, RP.rgb, RP.look) && vP(JP, RP)
          })); - 1 === PP ? JP.push(this.build(RP)) : (JP.push(this.shown[PP]), this.shown.splice(PP, 1))
        }
        this.dispose(), this.shown = JP
      }
      dispose() {
        for (const {
            meshes: PP
          }
          of this.shown)
          for (const JP of PP) this.api.disposeGameMesh(JP);
        this.shown = []
      }
      build(PP) {
        const {
          rgb: JP,
          look: RP,
          boxes: AP
        } = PP, SP = [JP[0] + (1 - JP[0]) * sP, JP[1] + (1 - JP[1]) * sP, JP[2] + (1 - JP[2]) * sP], GP = [this.buildMesh(PP.cells, JP, RP.alpha, ((PP, JP, fP, sP) => {
          gP(PP, JP, fP, AP[sP], RP.size, !1)
        })), this.buildMesh(PP.cells, SP, RP.alpha, ((PP, JP, fP, sP) => {
          gP(PP, JP, fP, AP[sP], RP.size, !0)
        }))];
        return RP.crossed && GP.push(this.buildMesh(PP.cells, JP, .9, ((PP, JP, AP) => {
          (0, fP.k)(PP, JP, AP, RP.size + .01, .12)
        }))), {
          group: PP,
          meshes: GP
        }
      }
      buildMesh(PP, JP, RP, AP) {
        const fP = [PP[0], PP[1], PP[2]],
          sP = [],
          SP = [];
        for (let GP = 0; GP < PP.length; GP += 3) AP(sP, SP, [PP[GP] - fP[0] + .5, PP[GP + 1] - fP[1] + .5, PP[GP + 2] - fP[2] + .5], GP / 3);
        return this.api.createGameMesh({
          positions: sP,
          indices: SP
        }, {
          rgb: [JP[0], JP[1], JP[2]],
          alpha: RP
        }, fP)
      }
    }

    function gP(PP, JP, RP, AP, sP, SP) {
      for (let GP = 0; GP < AP.length; GP += 6) {
        const lP = [0, 0, 0],
          wP = [0, 0, 0];
        for (let PP = 0; PP < 3; PP++) lP[PP] = RP[PP] + ((AP[GP + PP] + AP[GP + PP + 3]) / 2 - .5) * sP, wP[PP] = (AP[GP + PP + 3] - AP[GP + PP]) * sP;
        (0, fP.f)(PP, JP, lP, wP, SP)
      }
    }

    function jP(PP, JP, RP) {
      return PP.rgb[0] === JP[0] && PP.rgb[1] === JP[1] && PP.rgb[2] === JP[2] && PP.look === RP
    }

    function vP(PP, JP) {
      if (PP.cells.length !== JP.cells.length) return !1;
      for (let RP = 0; RP < PP.cells.length; RP++)
        if (PP.cells[RP] !== JP.cells[RP]) return !1;
      return PP.boxes.every(((PP, RP) => PP === JP.boxes[RP]))
    }
  },
  43708: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => yA
    });
    const AP = [0, 90, 180, 270],
      fP = "plotsBlueprintRequest";
    var sP = RP(71),
      SP = RP(3902),
      GP = RP(16),
      lP = RP(1781),
      wP = RP(2378),
      IP = RP(1442),
      gP = RP(1337),
      jP = RP.n(gP),
      vP = RP(1993),
      yP = RP(43710),
      zP = RP(40473),
      pP = RP(1706),
      xP = RP(2537),
      LP = RP(2367),
      HP = RP(5576),
      ZP = RP(2160);

    function nP() {}
    const DP = (0, sP.createContext)({
      hint: null,
      journalRef: nP,
      placementCardRef: nP,
      buildRef: nP
    });
    var TP = RP(23);
    const hP = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      aP = {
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
      YP = ["small", "medium", "large"].flatMap((PP => hP.flat().filter((JP => aP[JP].tier === PP))));

    function iP(PP) {
      return aP[PP]
    }
    const WP = new Map(hP.flatMap((PP => PP.slice(1).map(((JP, RP) => [JP, PP[RP]])))));

    function mP(PP) {
      var JP;
      return null !== (JP = WP.get(PP)) && void 0 !== JP ? JP : null
    }
    const OP = {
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

    function rP(PP, JP) {
      const RP = new Set(PP),
        AP = function(PP) {
          const JP = new Set(PP);
          return new Set(YP.filter((PP => {
            const RP = mP(PP);
            return null === RP || JP.has(RP)
          })))
        }(RP);
      return YP.map((PP => {
        const fP = PP === JP;
        if (RP.has(PP)) return {
          id: PP,
          active: fP,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const sP = OP[PP],
          SP = void 0 === sP || sP.firstBuild && RP.size > 0 ? null : sP.key;
        return AP.has(PP) ? {
          id: PP,
          active: fP,
          note: SP,
          state: "open",
          unlockedBy: null
        } : {
          id: PP,
          active: fP,
          note: SP,
          state: "locked",
          unlockedBy: mP(PP)
        }
      }))
    }
    const XP = "plotsJournalChanged";
    class oP {
      constructor(PP, JP) {
        this.api = PP, this.placement = JP, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.xg(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = PP => {
          this.placement.start(PP), (0, SP.q)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(fP, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Xg(PP) {
        let [, JP, RP] = PP;
        this.pages = rP(JP, RP), TP.m.lg(XP, this.pages, !0)
      }
      openFromServer(PP) {
        let [, JP] = PP;
        this.openRequested = JP, this.cg()
      }
      cg() {
        const PP = this.openRequested;
        null === PP || GP.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, vP.n)() || (0, ZP.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = PP, (0, SP.E)()))
      }
      xg(PP) {
        this.reported.has(PP) || (this.reported.add(PP), this.api.sendMessageToServer(fP, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: PP
        }))
      }
    }
    var NP = RP(1536);
    const cP = "KeyJ";

    function FP(PP) {
      let {
        journal: JP
      } = PP;
      const RP = (0, lP.l)(XP, JP.getPages()),
        {
          isTouchScreen: AP
        } = (0, GP.q)(["isTouchScreen"]),
        {
          t: fP
        } = (0, IP.A)(),
        wP = (0, sP.useContext)(DP),
        gP = null !== RP;
      return (0, sP.useEffect)((() => gP ? (0, yP.c)(cP) : void 0), [gP]), (0, HP.e)((PP => gP && PP.code === cP && !PP.repeat && !(0, ZP.isTypingInInput)()), (PP => {
        (0, vP.M)(PP, !0, SP.E)
      })), null === RP ? null : (0, NP.jsx)(zP.f, {
        placement: "topRight",
        children: (0, NP.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, NP.jsxs)("button", {
            ref: wP.journalRef,
            type: "button",
            className: jP()("PlotsJournalButton SmallTextBold", {
              Touch: AP
            }),
            onClick: SP.E,
            children: [(0, NP.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, NP.jsx)(xP.d, {
                itemName: "Book",
                amount: 0
              })
            }), fP("plotsGame:journalButton"), !AP && (0, NP.jsx)(LP.b, {
              className: "PlotsJournalButtonKey",
              keyCode: cP
            }), "openJournal" === wP.hint && (0, NP.jsx)(pP.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var kP = RP(11649);
    const qP = [0, 90, 180, 270],
      eP = /^(meta\|rot\d)\|([lrud]+)$/,
      dP = "nesw",
      KP = /^meta\|([nesw]*)\|?(Stacked)?$/,
      BP = function(PP) {
        const JP = new WeakMap;
        return (RP, AP) => {
          let fP = JP.get(RP);
          return void 0 === fP && (fP = PP(RP, AP), JP.set(RP, fP)), fP
        }
      }((PP => new QP(PP)));
    class QP {
      constructor(PP) {
        this.blockMetadata = PP, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const JP = new Set(Object.keys(PP).map((JP => PP[JP].id)));
        JP.add(0), this.maxBlockId = Math.max(...JP)
      }
      static
      for (PP) {
        return BP(PP)
      }
      getBlockIdMapping(PP, JP) {
        const RP = this.getBlockIdMappingKey(PP, JP);
        let AP = this.blockIdMappings.get(RP);
        return void 0 === AP && qP.includes(PP) && (AP = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, PP, JP), this.blockIdMappings.set(RP, AP)), AP
      }
      turnBlockId(PP, JP, RP) {
        return this.mapBlockId(this.blockMetadata[PP], JP, this.getRotationMapping(JP, RP), RP)
      }
      getBlockIdMappingKey(PP, JP) {
        return `r${PP}|m${Number(JP)}`
      }
      createBlockIdMapping(PP, JP, RP, AP) {
        const fP = new Uint16Array(JP + 1),
          sP = this.getRotationMapping(RP, AP);
        for (const SP in PP) {
          const JP = PP[SP];
          fP[JP.id] = this.mapBlockId(JP, RP, sP, AP)
        }
        return fP
      }
      getRotationMapping(PP, JP) {
        const RP = Math.round(PP / 90),
          AP = new Uint8Array(4);
        for (let fP = 0; fP < 4; fP++) AP[fP] = (4 + fP - RP) % 4;
        if (JP) {
          let PP = AP[0];
          AP[0] = AP[1], AP[1] = PP, PP = AP[2], AP[2] = AP[3], AP[3] = PP
        }
        return AP
      }
      mapBlockId(PP, JP, RP, AP) {
        var fP;
        const {
          blockMetadata: sP
        } = this, SP = Math.round(JP / 90), {
          id: GP,
          meta: lP
        } = PP, {
          rot: wP,
          rootName: IP,
          metaStr: gP
        } = lP;
        let jP;
        const [, vP, yP] = null !== (fP = KP.exec(gP)) && void 0 !== fP ? fP : [];
        if (void 0 !== vP) {
          var zP, pP;
          jP = null !== (zP = null === (pP = sP[`${IP}|meta|${[dP.split("").filter(((PP,JP)=>vP.split("").some((PP=>{const RP=dP.indexOf(PP);return((AP?3-RP:RP)+SP)%4===JP})))).join(""),yP].filter(Boolean).join("|")}`]) || void 0 === pP ? void 0 : pP.id) && void 0 !== zP ? zP : GP
        } else if (null === wP) jP = GP;
        else {
          var xP, LP;
          const PP = RP[wP - 1] + 1;
          let JP = gP.replace(`rot${wP}`, `rot${PP}`);
          AP && lP.stairsCorner && (JP = JP.replace(/(Left|Right)$/, (PP => "Left" === PP ? "Right" : "Left"))), AP && "Chest" === IP && (JP = JP.replace(/\|(left|right)$/, ((PP, JP) => "left" === JP ? "|right" : "|left")));
          const fP = eP.exec(JP);
          if (AP && null !== fP) {
            const PP = "lrud".split("").filter((PP => fP[2].includes("l" === PP ? "r" : "r" === PP ? "l" : PP)));
            JP = `${fP[1]}|${PP.join("")}`
          }
          const SP = `${IP}|${JP}`;
          if (jP = null !== (xP = null === (LP = sP[SP]) || void 0 === LP ? void 0 : LP.id) && void 0 !== xP ? xP : null, null === jP) {
            const PP = sP[IP];
            jP = PP.rootMetaDesc === SP ? PP.id : GP
          }
        }
        return jP
      }
    }

    function CP(PP, JP, RP) {
      let {
        xRotationMappedOrigin: AP,
        shouldSwapXZ: fP
      } = RP;
      const sP = fP ? JP : PP;
      return null === AP ? sP : AP - sP
    }

    function MP(PP, JP, RP) {
      let {
        zRotationMappedOrigin: AP,
        shouldSwapXZ: fP
      } = RP;
      const sP = fP ? PP : JP;
      return null === AP ? sP : AP - sP
    }
    const UP = {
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
      tP = new Map;

    function bP(PP, JP) {
      const RP = `${PP}|${JP}`;
      let AP = tP.get(RP);
      if (void 0 === AP) {
        const {
          size: fP,
          palette: sP,
          layers: SP
        } = UP[PP], GP = 90 === JP || 270 === JP, [lP, wP] = GP ? [fP[2], fP[0]] : [fP[0], fP[2]], IP = function(PP, JP, RP) {
          let AP = null,
            fP = null,
            sP = !1;
          switch (PP) {
            case 0:
              break;
            case 90:
              AP = JP - 1, sP = !0;
              break;
            case 180:
              AP = JP - 1, fP = RP - 1;
              break;
            case 270:
              fP = RP - 1, sP = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${PP}`)
          }
          return {
            xRotationMappedOrigin: AP,
            zRotationMappedOrigin: fP,
            shouldSwapXZ: sP
          }
        }(JP, lP, wP), gP = QP.for(kP.f), jP = sP.map((PP => (0, kP.d)(gP.turnBlockId((0, kP.h)(PP), JP, !1)))), vP = [];
        SP.forEach(((PP, JP) => {
          PP.split(" ").forEach(((PP, RP) => {
            for (let AP = 0; AP < PP.length; AP++)
              if ("." !== PP[AP]) {
                const fP = [CP(AP, RP, IP), JP, MP(AP, RP, IP)];
                vP.push({
                  offset: fP,
                  block: jP[PP.charCodeAt(AP) - "a".charCodeAt(0)]
                })
              }
          }))
        })), AP = {
          size: [lP, fP[1], wP],
          cells: vP
        }, tP.set(RP, AP)
      }
      return AP
    }
    const VP = "plotsBuildProgressChanged",
      EP = new Map;

    function uP(PP, JP, RP) {
      let AP = 0,
        fP = 0;
      return function(PP) {
        let JP = EP.get(PP);
        if (void 0 === JP) {
          const AP = [];
          for (const {
              offset: JP
            }
            of bP(PP, 0).cells) {
            var RP;
            AP[JP[1]] = (null !== (RP = AP[JP[1]]) && void 0 !== RP ? RP : 0) + 1
          }
          JP = AP, EP.set(PP, JP)
        }
        return JP
      }(PP).forEach(((PP, RP) => {
        AP += PP, RP > JP && (fP += PP)
      })), {
        id: PP,
        filled: AP - fP - RP,
        total: AP
      }
    }
    class PJ {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(PP) {
        this.shown = PP, this.topOpen = 0, null === PP && this.lg(null)
      }
      update(PP, JP, RP) {
        const AP = this.shown;
        null !== AP && (PP >= JP && (this.topOpen = RP), this.lg(uP(AP.id, JP - AP.y, PP >= JP ? RP : this.topOpen + RP)))
      }
      lg(PP) {
        const JP = this.progress;
        (null === PP || void 0 === PP ? void 0 : PP.id) === (null === JP || void 0 === JP ? void 0 : JP.id) && (null === PP || void 0 === PP ? void 0 : PP.filled) === (null === JP || void 0 === JP ? void 0 : JP.filled) && (null === PP || void 0 === PP ? void 0 : PP.total) === (null === JP || void 0 === JP ? void 0 : JP.total) || (this.progress = PP, TP.m.lg(VP, PP, !0))
      }
    }
    const JJ = "plotsPlotChanged",
      RJ = "plotsGuideChanged",
      AJ = "plotsGuideDone";
    class fJ {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(PP) {
        this.plot = PP, TP.m.lg(JJ, PP, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(PP) {
        this.guide = PP, TP.m.lg(RJ, PP, !0)
      }
      receiveGuideDone() {
        TP.m.lg(AJ, void 0, !0)
      }
    }
    var sJ = RP(1521),
      SJ = RP(42520),
      GJ = RP(40769),
      lJ = RP(1817);

    function wJ(PP) {
      let {
        onSkip: JP,
        className: RP
      } = PP;
      const {
        t: AP
      } = (0, IP.A)();
      return (0, NP.jsx)("button", {
        type: "button",
        className: jP()("PlotsGuideSkipButton", RP),
        ...(0, lJ.f)(JP, "pointerup"),
        children: AP("tutorial:skip")
      })
    }

    function IJ(PP) {
      let {
        target: JP,
        placement: RP,
        spotlight: AP = null,
        children: fP
      } = PP;
      const {
        t: SP
      } = (0, IP.A)(), GP = (0, sP.useRef)(JP);
      return GP.current = JP, (0, sJ.t)("popup", GP, null === AP ? null : AP.onSkip, null !== AP, null, "controller:menusSkipTutorial"), (0, NP.jsxs)(GJ.f, {
        target: JP,
        placement: RP,
        className: jP()("PlotsGuideBubble", {
          Passive: null === AP
        }),
        spotlight: null !== AP,
        spotlightMargin: 30,
        children: [(0, NP.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, NP.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: SJ,
            alt: "",
            draggable: !1
          }), (0, NP.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: SP("plotsGame:maverickName")
          }), null !== AP && (0, NP.jsx)(wJ, {
            onSkip: AP.onSkip
          })]
        }), (0, NP.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: fP
        })]
      })
    }

    function gJ(PP) {
      let {
        className: JP,
        icon: RP,
        title: AP,
        children: fP
      } = PP;
      return (0, NP.jsxs)("div", {
        className: jP()("PlotsCard", JP),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, NP.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, NP.jsx)(pP.b, {
            name: RP
          })
        }), (0, NP.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, NP.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: AP
          }), fP]
        })]
      })
    }

    function jJ(PP) {
      let {
        progress: JP,
        goal: RP
      } = PP;
      const AP = Math.min(JP, RP);
      return (0, NP.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, NP.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": RP,
          "aria-valuenow": AP,
          children: (0, NP.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${AP/RP})`
            }
          })
        }), (0, NP.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [AP, "/", RP]
        })]
      })
    }

    function vJ(PP) {
      let {
        progress: JP,
        guide: RP
      } = PP;
      const {
        t: AP
      } = (0, IP.A)(), {
        isTouchScreen: fP
      } = (0, GP.q)(["isTouchScreen"]), sP = JP.filled < 5;
      return (0, NP.jsxs)(NP.Fragment, {
        children: [(sP || JP.total - JP.filled <= 5) && (0, NP.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, NP.jsx)("div", {
            ref: RP.bindHand,
            className: "PlotsGuideHand",
            children: (0, NP.jsx)(pP.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, NP.jsx)(zP.f, {
          placement: "bottom",
          children: (0, NP.jsxs)(gJ, {
            icon: "hammer",
            title: AP(iP(JP.id).displayName.translationKey),
            children: [sP && (0, NP.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: fP ? AP("plotsGame:guideBuildTouch") : yJ(AP)
            }), (0, NP.jsx)(jJ, {
              progress: JP.filled,
              goal: JP.total
            })]
          })
        })]
      })
    }

    function yJ(PP) {
      const JP = wP.s["alt-fire"][0];
      return "Mouse3" === JP ? PP("plotsGame:guideBuildRightClick") : PP("plotsGame:guideBuildKeys", {
        key: (0, wP.m)(JP)
      })
    }

    function zJ() {
      return (0, NP.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, NP.jsx)(pP.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var pJ = RP(1548),
      xJ = RP(4739),
      LJ = RP(42420),
      HJ = RP(42346),
      ZJ = RP(42110),
      nJ = RP(40810),
      DJ = RP(11681),
      TJ = RP(11696),
      hJ = RP(457),
      aJ = RP(41751);
    const YJ = new Map([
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
      iJ = [...nJ.c.blockRemoveActionRoots, ...ZJ.b, ...DJ.h, "Board", "Code Block", "Custom Lobby Block"],
      WJ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let mJ = null;

    function OJ() {
      return mJ ??= function() {
        const PP = rJ(),
          JP = Math.max(...PP.map((PP => kP.f[PP].id))) + 1,
          RP = new Int32Array(JP),
          AP = new Int32Array(JP),
          fP = new Uint8Array(JP).fill(1),
          sP = new Uint8Array(JP),
          SP = new Uint8Array(JP),
          GP = new Array(JP).fill("Air"),
          lP = new Map,
          wP = PP => {
            let JP = lP.get(PP);
            return void 0 === JP && (JP = lP.size + 1, lP.set(PP, JP)), JP
          },
          IP = new Set(iJ);
        for (const jP of PP) {
          var gP;
          const {
            id: PP,
            meta: JP,
            altActionable: lP,
            canBePlacedOver: vP
          } = kP.f[jP];
          RP[PP] = wP(XJ(jP));
          const yP = JP.stairsCorner;
          if (null === yP) AP[PP] = RP[PP];
          else {
            const RP = yP.endsWith("Right");
            AP[PP] = wP(`${JP.rootName}|rot${RP?JP.rot%4+1:JP.rot}|${JP.halfblockPlacement}|${yP.replace("Right","Left")}`)
          }
          fP[PP] = vP ? 1 : 0, sP[PP] = lP || null !== JP.open || jP in aJ.d || IP.has(JP.rootName) || void 0 !== (0, ZJ.e)(JP.rootName) ? 1 : 0;
          const {
            rootName: zP
          } = JP;
          SP[PP] = null !== JP.open || ZJ.b.includes(zP) || zP.includes("Bookshelf") || zP.includes("Mailbox") ? 1 : 0, GP[PP] = null !== (gP = (0, HJ.e)(PP)) && void 0 !== gP ? gP : zP
        }
        return {
          kinds: RP,
          shapes: AP,
          empty: fP,
          inUse: sP,
          ownAltActionMessage: SP,
          placingItems: GP
        }
      }(), mJ
    }

    function rJ() {
      return Object.keys(kP.f).filter((PP => kP.f[PP].name === PP))
    }

    function XJ(PP) {
      var JP;
      const RP = kP.f[PP],
        {
          rootName: AP,
          rot: fP
        } = RP.meta,
        [, ...sP] = (null !== (JP = RP.rootMetaDesc) && void 0 !== JP ? JP : PP).split("|"),
        SP = sP.filter((PP => !("meta" === PP || WJ.test(PP) || (0, TJ.D)(RP) && /^[nesw]+$/.test(PP) || "single" === PP && !0 === kP.f[AP].connectedTexture || DJ.h.includes(AP) && /^[lrud]+$/.test(PP) || hJ.I.includes(AP) && /^(left|right)$/.test(PP))));
      return [AP, ...SP].map((PP => "fenceGate" === RP.model && PP === `rot${fP}` ? "rot" + ((fP - 1) % 2 + 1) : PP)).join("|")
    }

    function oJ(PP, JP) {
      const {
        kinds: RP,
        shapes: AP
      } = OJ();
      return RP[PP] === RP[JP] || AP[PP] === AP[JP]
    }

    function NJ(PP) {
      return 1 === OJ().empty[PP]
    }

    function cJ(PP) {
      return OJ().placingItems[PP]
    }

    function FJ(PP) {
      return YJ.get(kP.f[PP].meta.rootName)
    }
    var kJ = RP(43702),
      qJ = RP(898);
    class eJ {
      constructor(PP) {
        this.api = PP, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(PP) {
        const JP = qJ.d.hg;
        this.chunks = [];
        for (let RP = 0; RP < PP.length; RP += 3) {
          const AP = Math.floor(PP[RP] / JP),
            fP = Math.floor(PP[RP + 1] / JP),
            sP = Math.floor(PP[RP + 2] / JP);
          this.watches(AP, fP, sP) || this.chunks.push(AP, fP, sP)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const PP = performance.now();
        if (PP - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = PP;
        let JP = !1;
        for (let RP = 0; RP < this.chunks.length; RP += 3) {
          const PP = this.api.getChunkVersion(this.chunks[RP], this.chunks[RP + 1], this.chunks[RP + 2]);
          this.versions[RP / 3] !== PP && (this.versions[RP / 3] = PP, JP = !0)
        }
        return JP
      }
      watches(PP, JP, RP) {
        for (let AP = 0; AP < this.chunks.length; AP += 3)
          if (this.chunks[AP] === PP && this.chunks[AP + 1] === JP && this.chunks[AP + 2] === RP) return !0;
        return !1
      }
    }
    var dJ = RP(43696);

    function KJ(PP, JP, RP, AP, fP) {
      if (!PP.isBlockInLoadedChunk(JP, AP - 6, RP) || !PP.isBlockInLoadedChunk(JP, AP + 6 + fP, RP) || !PP.canModifyBlockAt(JP, AP, RP)) return NaN;
      let sP = AP - 1;
      if (0 !== PP.getBlockId(JP, sP, RP)) {
        for (; sP < AP + 6 && 0 !== PP.getBlockId(JP, sP + 1, RP);) sP++;
        return sP
      }
      for (; sP > AP - 6;)
        if (sP--, 0 !== PP.getBlockId(JP, sP, RP)) return sP;
      return NaN
    }

    function BJ(PP, JP, RP, AP, fP) {
      let sP = 0;
      for (let SP = AP + 1; SP <= AP + fP; SP++) 0 !== PP.getBlockId(JP, SP, RP) && sP++;
      return sP
    }

    function QJ(PP) {
      const JP = new Map;
      for (const SP of PP) {
        var RP;
        if (Number.isNaN(SP)) return null;
        JP.set(SP, (null !== (RP = JP.get(SP)) && void 0 !== RP ? RP : 0) + 1)
      }
      let AP = NaN,
        fP = 0;
      for (const [SP, GP] of JP)(GP > fP || GP === fP && SP < AP) && (AP = SP, fP = GP);
      let sP = 0;
      for (const SP of PP) sP += Math.abs(SP - AP);
      return sP
    }

    function CJ(PP, JP, RP, AP) {
      const {
        eye: fP,
        forward: sP,
        tanHalfFovX: SP,
        tanHalfFovY: GP
      } = PP, [lP, wP] = function(PP) {
        let [JP, RP, AP] = PP;
        const fP = Math.hypot(JP, AP),
          [sP, SP] = [AP / fP, -JP / fP];
        return [
          [sP, 0, SP],
          [RP * SP, AP * sP - JP * SP, -RP * sP]
        ]
      }(sP), [IP, gP] = [JP * SP, RP * GP], jP = sP[0] + IP * lP[0] + gP * wP[0], vP = sP[1] + gP * wP[1], yP = sP[2] + IP * lP[2] + gP * wP[2], zP = (AP - fP[1]) / vP;
      return zP > 0 && zP < 1 / 0 ? [fP[0] + zP * jP, fP[2] + zP * yP] : null
    }
    const MJ = "plotsBlueprintPlacementChanged",
      UJ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class tJ {
      constructor(PP, JP) {
        this.api = PP, this.localPlayerId = JP, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = PP => {
          var JP, RP, AP, sP;
          const SP = null !== (JP = null === (RP = this.placing) || void 0 === RP ? void 0 : RP.rotation) && void 0 !== JP ? JP : 0,
            {
              size: GP
            } = bP(PP, SP),
            lP = this.api.YH(this.localPlayerId),
            [wP, IP] = null !== (AP = null !== (sP = function(PP, JP, RP, AP) {
              const [fP, sP, SP] = JP, [GP, lP, wP] = [Math.floor(RP[0]), Math.floor(RP[1]), Math.floor(RP[2])], IP = 6 + Math.max(fP, SP) / 2, [gP, jP] = [Math.ceil(IP + fP / 2), Math.ceil(IP + SP / 2)], [vP, yP] = [GP - gP, wP - jP], [zP, pP] = [2 * gP + 1, 2 * jP + 1], xP = new Float64Array(zP * pP), LP = new Uint16Array(zP * pP);
              for (let TP = 0; TP < zP; TP++)
                for (let JP = 0; JP < pP; JP++) {
                  const RP = KJ(PP, vP + TP, yP + JP, lP, sP);
                  xP[TP * pP + JP] = RP, Number.isNaN(RP) || (LP[TP * pP + JP] = BJ(PP, vP + TP, yP + JP, RP, sP))
                }
              const HP = Math.hypot(AP[0], AP[2]),
                ZP = [];
              let nP = null,
                DP = 1 / 0;
              for (let TP = 0; TP + fP <= zP; TP++)
                for (let PP = 0; PP + SP <= pP; PP++) {
                  const [JP, sP] = [vP + TP, yP + PP], [lP, gP] = [JP + fP / 2 - RP[0], sP + SP / 2 - RP[2]], jP = Math.hypot(lP, gP);
                  if (jP > IP || GP >= JP - 2 && GP < JP + fP + 2 && wP >= sP - 2 && wP < sP + SP + 2) continue;
                  ZP.length = 0;
                  let zP = 0;
                  for (let RP = 0; RP < fP; RP++)
                    for (let JP = 0; JP < SP; JP++) ZP.push(xP[(TP + RP) * pP + PP + JP]), zP += LP[(TP + RP) * pP + PP + JP];
                  const hP = QJ(ZP);
                  if (null === hP) continue;
                  const aP = jP + 3 * (hP + zP) + (1 - (0 === HP ? 1 : (lP * AP[0] + gP * AP[2]) / (jP * HP))) / 2 * 6;
                  aP < DP && (DP = aP, nP = [JP, sP])
                }
              return nP
            }(this.api, GP, lP, this.camera.forward)) && void 0 !== sP ? sP : this.cornerOnTarget(GP)) && void 0 !== AP ? AP : [Math.floor(lP[0]) + 2, Math.floor(lP[2])];
          this.placing = {
            id: PP,
            rotation: SP,
            corner: [wP, this.playerLevel(), IP],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(fP, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: PP,
            rotation: JP,
            corner: RP
          } = this.placing, fP = AP[(AP.indexOf(JP) + 1) % AP.length], [sP, , SP] = bP(PP, JP).size, [GP, , lP] = bP(PP, fP).size;
          this.moveTo(RP[0] + Math.floor(sP / 2) - Math.floor(GP / 2), RP[2] + Math.floor(SP / 2) - Math.floor(lP / 2), fP)
        }, this.hoverAt = (PP, JP) => {
          this.placing.hover = [PP, JP], this.moveCentreTo(this.camera, PP, JP)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (PP, JP) => {
          const RP = this.placing,
            {
              eye: AP,
              forward: fP,
              tanHalfFovX: sP,
              tanHalfFovY: SP
            } = this.camera,
            GP = {
              eye: [AP[0], AP[1], AP[2]],
              forward: [fP[0], fP[1], fP[2]],
              tanHalfFovX: sP,
              tanHalfFovY: SP
            },
            lP = RP.corner[1],
            wP = CJ(GP, PP, JP, lP);
          RP.hover = null, RP.drag = wP && {
            view: GP,
            ground: wP,
            corner: [RP.corner[0], RP.corner[2]],
            level: lP
          }
        }, this.dragTo = (PP, JP) => {
          const RP = this.placing.drag,
            AP = RP && CJ(RP.view, PP, JP, RP.level);
          null !== RP && null !== AP && this.moveTo(RP.corner[0] + Math.round(AP[0] - RP.ground[0]), RP.corner[1] + Math.round(AP[1] - RP.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const PP = this.view;
          PP.waiting || (PP.blocked ? this.lg({
            ...PP,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const PP = this.placing,
            {
              id: JP,
              rotation: RP,
              corner: AP
            } = PP;
          this.api.sendMessageToServer(fP, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: JP,
            plotsCornerX: AP[0],
            plotsCornerY: AP[1],
            plotsCornerZ: AP[2],
            plotsRotation: RP
          }), PP.sent = {
            atMs: performance.now(),
            corner: [...AP],
            rotation: RP,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(fP, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new eJ(PP), this.meshes = new dJ.r(PP)
      }
      getView() {
        return this.view
      }
      cg() {
        const PP = this.placing;
        null !== PP && (null !== PP.sent && !PP.sent.timedOut && performance.now() - PP.sent.atMs > LJ.b ? (PP.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(PP) || this.chunkWatch.changed() || this.view.settled !== bJ(PP, this.view.blocked)) && this.update())
      }
      afterRender(PP) {
        ! function(PP, JP) {
          for (let RP = 0; RP < 3; RP++) JP.eye[RP] = PP.cameraPosition[RP], JP.forward[RP] = PP.cameraDirection[RP];
          JP.tanHalfFovX = PP.tanHalfFovX, JP.tanHalfFovY = PP.tanHalfFovY
        }(PP, this.camera);
        const JP = this.placing;
        null !== JP && null !== JP.hover && this.moveCentreTo(this.camera, JP.hover[0], JP.hover[1])
      }
      Xg(PP) {
        const JP = this.placing;
        if (null === JP || null === JP.sent || "active" !== PP[0]) return;
        const {
          sent: RP
        } = JP, [, AP, fP, sP, SP, GP, lP] = PP;
        fP && AP === JP.id && lP === RP.rotation && sP === RP.corner[0] && SP === RP.corner[1] && GP === RP.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(PP) {
        let [JP, , RP] = PP;
        const AP = this.api.getTargetedBlock();
        if (null === AP) return null;
        const [fP, , sP] = AP.position;
        return [fP - Math.floor(JP / 2), sP - Math.floor(RP / 2)]
      }
      playerLevel() {
        var PP;
        const [JP, RP, AP] = this.api.YH(this.localPlayerId);
        if (null !== (PP = this.api.getLocalPlayerMovement()) && void 0 !== PP && PP.onGround) return Math.ceil(RP - .01);
        const [fP, sP, SP] = [Math.floor(JP), Math.floor(RP), Math.floor(AP)];
        for (let GP = sP; GP >= sP - 2; GP--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(fP, GP, SP))) return GP + 1;
        return sP
      }
      followPlayerLevel(PP) {
        if (VJ(PP)) return !1;
        const JP = this.playerLevel();
        return JP !== PP.corner[1] && (PP.corner[1] = JP, !0)
      }
      moveCentreTo(PP, JP, RP) {
        const AP = this.placing,
          fP = CJ(PP, JP, RP, AP.corner[1]);
        if (null !== fP) {
          const [PP, , JP] = bP(AP.id, AP.rotation).size;
          this.moveTo(Math.round(fP[0] - PP / 2), Math.round(fP[1] - JP / 2))
        }
      }
      moveTo(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const AP = this.placing;
        if (VJ(AP)) return;
        const [fP, sP, SP] = AP.corner;
        if (this.centreOnPlot(fP, SP) && !this.centreOnPlot(PP, JP, RP))
          if (this.centreOnPlot(PP, SP, RP)) JP = SP;
          else {
            if (!this.centreOnPlot(fP, JP, RP)) return;
            PP = fP
          } PP === fP && JP === SP && RP === AP.rotation || (AP.rotation = RP, AP.corner = [PP, sP, JP], AP.moved = !0, AP.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: AP,
          corner: fP
        } = this.placing, [sP, , SP] = bP(AP, RP).size;
        return this.api.canModifyBlockAt(PP + Math.floor(sP / 2), fP[1], JP + Math.floor(SP / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.lg(null)
      }
      update() {
        const {
          id: PP,
          rotation: JP,
          corner: RP,
          refusals: AP
        } = this.placing, fP = new dJ.n, sP = [];
        let SP = !1,
          GP = 0;
        for (const {
            offset: gP,
            block: jP
          }
          of bP(PP, JP).cells) {
          const [PP, JP, AP] = [RP[0] + gP[0], RP[1] + gP[1], RP[2] + gP[2]];
          sP.push(PP, JP, AP);
          const lP = !this.api.canModifyBlockAt(PP, JP, AP),
            wP = this.api.getBlockId(PP, JP, AP),
            IP = !NJ(wP) && !oJ(this.api.blockNameToBlockId(jP), wP);
          SP ||= lP, GP += IP ? 1 : 0, lP || IP ? fP.add(PP, JP, AP, dJ.g, dJ.c) : fP.add(PP, JP, AP, FJ(jP), UJ, (0, kJ.f)(jP))
        }
        this.chunkWatch.watch(sP), this.meshes.show(fP.toArray());
        const lP = this.view,
          wP = VJ(this.placing),
          IP = bJ(this.placing, SP);
        (null === lP || void 0 === lP ? void 0 : lP.id) === PP && lP.blocked === SP && lP.toClear === GP && lP.waiting === wP && lP.refusals === AP && lP.settled === IP || this.lg({
          id: PP,
          blocked: SP,
          toClear: GP,
          waiting: wP,
          refusals: AP,
          settled: IP
        })
      }
      lg(PP) {
        this.view = PP, TP.m.lg(MJ, PP, !0)
      }
    }

    function bJ(PP, JP) {
      let {
        moved: RP,
        stillSinceMs: AP
      } = PP;
      return !JP && performance.now() - AP >= (RP ? 1500 : 6e3)
    }

    function VJ(PP) {
      let {
        sent: JP
      } = PP;
      return null !== JP && !JP.timedOut
    }
    var EJ = RP(6177);
    class uJ {
      constructor(PP) {
        this.placement = PP, this.press = null
      }
      down(PP) {
        if (null !== this.press) return !1;
        const {
          id: JP,
          mouse: RP,
          x: AP,
          y: fP,
          atMs: sP
        } = PP;
        return this.press = {
          id: JP,
          mouse: RP,
          x: AP,
          y: fP,
          atMs: sP,
          moved: !1
        }, RP || this.placement.beginDrag(PP.ndcX, PP.ndcY), !0
      }
      move(PP) {
        const JP = this.press;
        null !== JP && JP.id === PP.id && (JP.moved ||= Math.hypot(PP.x - JP.x, PP.y - JP.y) > 8), PP.mouse ? this.placement.hoverAt(PP.ndcX, PP.ndcY) : (null === JP || void 0 === JP ? void 0 : JP.id) === PP.id && this.placement.dragTo(PP.ndcX, PP.ndcY)
      }
      up(PP) {
        const JP = this.press;
        (null === JP || void 0 === JP ? void 0 : JP.id) === PP.id && (this.move(PP), this.end(), !JP.moved && (JP.mouse || PP.atMs - JP.atMs <= 250) && this.placement.tap())
      }
      cancel(PP) {
        var JP;
        (null === (JP = this.press) || void 0 === JP ? void 0 : JP.id) === PP && this.end()
      }
      leave(PP) {
        let {
          id: JP,
          mouse: RP
        } = PP;
        RP && this.placement.endHover(), this.cancel(JP)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const PR = "PlotsPlacementLayer";

    function JR(PP) {
      let {
        placement: JP
      } = PP;
      return null === (0, lP.l)(MJ, JP.getView()) ? null : (0, NP.jsx)(RR, {
        placement: JP
      })
    }

    function RR(PP) {
      let {
        placement: JP
      } = PP;
      (0, EJ.e)(!0, !0, PR);
      const RP = (0, sP.useMemo)((() => new uJ(JP)), [JP]);
      return (0, NP.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: PP => {
          "mouse" === PP.pointerType && 0 !== PP.button || !RP.down(AR(PP)) || PP.currentTarget.setPointerCapture(PP.pointerId)
        },
        onPointerMove: PP => {
          RP.move(AR(PP))
        },
        onPointerUp: PP => {
          RP.up(AR(PP))
        },
        onPointerCancel: PP => {
          RP.cancel(PP.pointerId)
        },
        onLostPointerCapture: PP => {
          RP.cancel(PP.pointerId)
        },
        onPointerLeave: PP => {
          RP.leave(AR(PP))
        },
        "aria-hidden": !0
      })
    }

    function AR(PP) {
      const {
        left: JP,
        top: RP,
        width: AP,
        height: fP
      } = PP.currentTarget.getBoundingClientRect();
      return {
        id: PP.pointerId,
        mouse: "mouse" === PP.pointerType,
        x: PP.clientX,
        y: PP.clientY,
        ndcX: (PP.clientX - JP) / AP * 2 - 1,
        ndcY: 1 - (PP.clientY - RP) / fP * 2,
        atMs: PP.timeStamp
      }
    }

    function fR() {
      return (0, pJ.o)().some((PP => PP !== pJ.d && PP !== PR))
    }
    const sR = 2500;

    function SR(PP) {
      let {
        hud: JP,
        guide: RP,
        tracker: AP,
        placement: fP,
        children: SP
      } = PP;
      const {
        t: gP
      } = (0, IP.A)(), {
        isTouchScreen: jP
      } = (0, GP.q)(["isTouchScreen"]), vP = (0, lP.l)(RJ, JP.getGuide()), yP = (0, lP.l)(JJ, JP.getPlot()), zP = (0, lP.l)(VP, AP.get()), pP = function(PP) {
        const {
          openInGameMenuName: JP,
          openEverythingMenuName: RP,
          loadingOverlayVisible: AP
        } = (0, GP.q)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), fP = (0, xJ.d)(), [SP, wP] = (0, sP.useState)(fR);
        (0, sP.useEffect)((() => {
          const PP = () => {
            wP(fR())
          };
          PP();
          const JP = (0, pJ.m)(PP),
            RP = (0, pJ.l)(PP);
          return () => {
            JP(), RP()
          }
        }), []);
        const IP = (0, lP.l)(MJ, PP.getView()),
          gP = "clientGame" === JP;
        return {
          hudHidden: fP || AP,
          journalOpen: gP,
          covered: SP || null !== RP || null !== JP && !gP,
          placing: null === IP ? null : IP.settled ? "placeBuild" : "placeSpot"
        }
      }(fP), xP = function(PP, JP, RP) {
        return "none" === PP[0] || RP.hudHidden || RP.journalOpen || RP.covered ? null : null !== RP.placing ? RP.placing : null !== JP ? "build" : "choose" === PP[1] ? "openJournal" : null
      }(vP, null === zP ? null : zP.id, pP), LP = function() {
        const [PP, JP] = (0, sP.useState)(null), [RP, AP] = (0, sP.useState)(!1);
        return (0, lP.h)(AJ, (() => {
          JP(performance.now())
        })), (0, sP.useEffect)((() => {
          if (null === PP) return;
          const JP = window.setTimeout((() => {
              AP(!0)
            }), sR),
            RP = window.setTimeout((() => {
              AP(!1)
            }), 7500);
          return () => {
            window.clearTimeout(JP), window.clearTimeout(RP)
          }
        }), [PP]), RP
      }() && !pP.hudHidden && !pP.covered && !pP.journalOpen && null === pP.placing, [HP, ZP] = (0, sP.useState)(!1);
      (0, sP.useEffect)((() => {
        pP.journalOpen && ZP(!0)
      }), [pP.journalOpen]);
      const [nP, TP] = (0, sP.useState)(null), [hP, aP] = (0, sP.useState)(null), [YP, iP] = (0, sP.useState)(null), WP = (0, sP.useMemo)((() => ({
        hint: xP,
        journalRef: TP,
        placementCardRef: aP,
        buildRef: iP
      })), [xP]), mP = "plot" === yP[0] && "own" === yP[5], OP = jP && !HP && mP ? {
        onSkip: RP.skip
      } : null;
      return (0, NP.jsxs)(DP.Provider, {
        value: WP,
        children: [SP, "openJournal" === xP && null !== nP && (0, NP.jsx)(IJ, {
          target: nP,
          placement: "left",
          spotlight: OP,
          children: jP ? gP("plotsGame:guideOpenJournal") : gP("plotsGame:guideOpenJournalKeys", {
            key: (0, wP.m)(cP)
          })
        }), "placeSpot" === xP && null !== hP && (0, NP.jsxs)(NP.Fragment, {
          children: [jP && (0, NP.jsx)(zJ, {}), (0, NP.jsx)(IJ, {
            target: hP,
            placement: "top",
            children: gP(jP ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === xP && null !== YP && null !== hP && (0, NP.jsx)(IJ, {
          target: jP ? YP : hP,
          placement: "top",
          children: gP(jP ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === xP && null !== zP && (0, NP.jsx)(vJ, {
          progress: zP,
          guide: RP
        }), LP && null !== nP && (0, NP.jsx)(IJ, {
          target: nP,
          placement: "left",
          children: gP("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var GR = RP(42437),
      lR = RP(42439);
    class wR {
      constructor(PP, JP, RP) {
        this.api = PP, this.localPlayerId = JP, this.nextCell = RP, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = PP => {
          this.hand = PP
        }
      }
      afterRender(PP) {
        const JP = this.hand;
        if (null === JP) return;
        const RP = this.nextCell.get();
        if (null === RP) return void(0, GR.e)(JP, !0);
        const AP = (0, lR.b)(JP, PP, this.api.getPositionView(this.localPlayerId), RP, 1, 40);
        null !== AP && (0, GR.b)(JP, Math.round(100 * AP.x) / 100, Math.round(100 * AP.y) / 100)
      }
    }
    var IR = RP(1784),
      gR = RP(6166),
      jR = RP(1219);
    const vR = {
        farm_hut: RP.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: RP.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: RP.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: RP.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: RP.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: RP.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: RP.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: RP.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: RP.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: RP.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: RP.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: RP.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      yR = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      zR = ["market_stand", "rusticHome_tent", "farm_hut"].map((PP => ({
        id: PP,
        blocks: bP(PP, 0).cells.length
      }))).sort(((PP, JP) => PP.blocks - JP.blocks)).map(((PP, JP) => ({
        ...PP,
        effortKey: yR[JP]
      })));

    function pR(PP) {
      let {
        onBuild: JP
      } = PP;
      const {
        t: RP
      } = (0, IP.A)();
      return (0, NP.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, NP.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, NP.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: RP("plotsGame:guidePickTitle")
          }), (0, NP.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, NP.jsx)("img", {
              src: SJ,
              alt: "",
              draggable: !1
            }), RP("plotsGame:guidePickNote")]
          }), (0, NP.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: zR.map((PP => {
              let {
                id: AP,
                blocks: fP,
                effortKey: sP
              } = PP;
              return (0, NP.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, NP.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    JP(AP)
                  },
                  children: (0, NP.jsx)("img", {
                    src: vR[AP],
                    alt: "",
                    draggable: !1
                  })
                }), (0, NP.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, NP.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, NP.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: RP(iP(AP).displayName.translationKey)
                    }), (0, NP.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: RP(sP)
                    }), (0, NP.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: RP("plotsGame:journalBlocks", {
                        blocks: String(fP)
                      })
                    })]
                  }), (0, NP.jsx)(IR.j, {
                    onClick: () => {
                      JP(AP)
                    },
                    children: RP("plotsGame:placementBuild")
                  })]
                })]
              }, AP)
            }))
          })]
        })
      })
    }

    function xR(PP) {
      let {
        direction: JP,
        disabled: RP,
        onTurn: AP
      } = PP;
      const {
        t: fP
      } = (0, IP.A)();
      return (0, NP.jsx)("div", {
        className: jP()("PlotsJournalArrow", JP),
        children: (0, NP.jsx)(IR.c, {
          disabled: RP,
          ariaLabel: fP("Forward" === JP ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            AP(JP)
          },
          children: (0, NP.jsx)(pP.b, {
            name: "angle-up"
          })
        })
      })
    }
    var LR = RP(11286);
    const HR = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function ZR(PP) {
      let {
        page: JP,
        building: RP,
        onBuild: AP,
        onPutAway: fP
      } = PP;
      const {
        t: sP
      } = (0, IP.A)(), {
        displayName: SP,
        tier: GP
      } = iP(JP.id), lP = bP(JP.id, 0).cells.length, wP = "locked" === JP.state, gP = RP ? IR.c : IR.j;
      return (0, NP.jsxs)("article", {
        className: jP()("PlotsJournalPage", {
          Locked: wP
        }),
        children: [(0, NP.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: sP(SP.translationKey)
        }), (0, NP.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [sP(HR[GP]), " \xb7 ", sP("plotsGame:journalBlocks", {
            blocks: String(lP)
          })]
        }), (0, NP.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [YP.map((PP => (0, NP.jsx)("img", {
            className: jP()({
              Shown: PP === JP.id
            }),
            src: vR[PP],
            alt: "",
            draggable: !1
          }, PP))), "completed" === JP.state && (0, NP.jsx)("span", {
            className: "PlotsJournalStamp",
            children: sP("plotsGame:journalBuilt")
          }), wP && (0, NP.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, NP.jsx)(pP.b, {
              name: "lock"
            })
          })]
        }), null !== JP.note && (0, NP.jsx)("p", {
          className: "PlotsJournalNote",
          children: sP(JP.note)
        }), (0, NP.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === JP.state && (0, NP.jsx)("p", {
            className: "PlotsJournalHint",
            children: sP("plotsGame:journalLocked", {
              name: sP(iP(JP.unlockedBy).displayName.translationKey)
            })
          }), JP.active && (0, NP.jsxs)(NP.Fragment, {
            children: [(0, NP.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: sP("plotsGame:journalBuilding")
            }), (0, NP.jsx)(IR.f, {
              onClick: fP,
              children: sP("plotsGame:journalPutAway")
            })]
          }), !wP && !JP.active && (0, NP.jsx)(gP, {
            onClick: () => {
              AP(JP.id)
            },
            children: sP("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function nR(PP) {
      let {
        className: JP,
        page: RP,
        hidden: AP,
        building: fP,
        journal: SP
      } = PP;
      const GP = (0, sP.useRef)(null);
      return (0, LR.c)(GP, AP), (0, NP.jsxs)("div", {
        ref: GP,
        className: jP()("PlotsJournalSide", JP),
        children: [void 0 !== RP && (0, NP.jsx)(ZR, {
          page: RP,
          building: fP,
          onBuild: SP.build,
          onPutAway: SP.putAway
        }), void 0 === RP && (0, NP.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var DR = RP(2356);

    function TR(PP) {
      return Math.cos((0, DR.l)(PP))
    }

    function hR(PP) {
      return (0, DR.I)(Math.acos(hJ.b.clamp(PP, -1, 1)))
    }

    function aR(PP, JP, RP, AP, fP) {
      const sP = Math.abs(JP - PP),
        SP = (0, DR.I)(fP / (RP * Math.abs(Math.sin((0, DR.l)(PP))))),
        GP = 450 * Math.min(1, sP / AP),
        lP = SP > 0 ? 3 * sP / SP : 1 / 0;
      return Math.round(Math.max(120, Math.min(GP, lP)))
    }
    class YR {
      constructor() {
        this.samples = []
      }
      add(PP, JP) {
        for (this.samples.push({
            x: PP,
            at: JP
          }); JP - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const PP = this.samples[0],
          JP = this.samples[this.samples.length - 1];
        return JP.at > PP.at ? (JP.x - PP.x) / (JP.at - PP.at) : 0
      }
    }
    var iR = RP(4500);

    function WR(PP) {
      return hR(new DOMMatrixReadOnly(getComputedStyle(PP).transform).m11)
    }

    function mR(PP, JP) {
      PP.style.transform = `rotateY(${-JP}deg)`, PP.classList.add("Turning")
    }

    function OR(PP, JP, RP) {
      const [AP, fP] = (0, sP.useState)(RP), SP = (0, sP.useRef)(null), GP = (0, sP.useRef)(null), lP = (0, sP.useRef)({
        Forward: null,
        Back: null
      }), wP = JP ? 2 : 1, IP = JP ? 180 : 90, gP = AP - AP % wP, jP = gP > 0, vP = gP + wP < PP, yP = (0, sP.useCallback)((() => {
        const PP = GP.current;
        return null === PP ? gP : (GP.current = null, PP.animation.cancel(), (JP = lP.current[PP.direction]).style.transform = "", JP.classList.remove("Turning"), null === PP.next ? gP : (fP(PP.next), PP.next));
        var JP
      }), [gP]), zP = (0, sP.useCallback)(((PP, JP, RP, AP) => {
        const fP = lP.current[PP],
          sP = WR(fP),
          SP = JP === ("Forward" === PP) ? IP : 0;
        mR(fP, SP);
        const gP = fP.animate([{
          transform: `rotateY(${-sP}deg)`
        }, {
          transform: `rotateY(${-SP}deg)`
        }], {
          duration: (0, iR.b)() ? 0 : aR(sP, SP, fP.offsetWidth, IP, SP > sP ? -RP : RP),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        GP.current = {
          direction: PP,
          animation: gP,
          next: JP ? AP + ("Forward" === PP ? wP : -wP) : null
        }, gP.onfinish = () => {
          var PP;
          (null === (PP = GP.current) || void 0 === PP ? void 0 : PP.animation) === gP && yP()
        }
      }), [wP, IP, yP]), pP = (0, sP.useCallback)((JP => {
        if (null !== SP.current) return;
        const RP = yP();
        ("Forward" === JP ? RP + wP < PP : RP > 0) && zP(JP, !0, 0, RP)
      }), [yP, zP, wP, PP]);
      (0, sP.useEffect)((() => () => {
        var PP;
        null === (PP = GP.current) || void 0 === PP || PP.animation.cancel()
      }), []), (0, sP.useEffect)((() => {
        const PP = PP => {
          var JP;
          PP.pointerId !== (null === (JP = SP.current) || void 0 === JP ? void 0 : JP.pointerId) || SP.current.following || (SP.current = null)
        };
        return window.addEventListener("pointerup", PP), () => {
          window.removeEventListener("pointerup", PP)
        }
      }), []);
      const xP = (PP, JP, RP) => {
          const AP = function(PP, JP, RP, AP) {
            return (PP < 0 ? RP : AP) ? hJ.b.clampAbs(PP, JP) : Math.sign(PP) * JP * (1 - 1 / (.55 * Math.abs(PP) / JP + 1))
          }(PP.base + RP, wP * PP.width, vP, jP);
          return "Forward" === JP ? Math.min(AP, 0) : Math.max(AP, 0)
        },
        LP = (PP, JP) => {
          const RP = SP.current;
          if (SP.current = null, null === RP.direction) return;
          RP.speed.add(PP, JP);
          const AP = RP.speed.get(),
            fP = xP(RP, RP.direction, PP - RP.x);
          zP(RP.direction, null !== function(PP, JP, RP, AP, fP) {
            if (Math.abs(JP) >= .3 ? Math.sign(JP) !== Math.sign(PP) : Math.abs(PP) < .5 * RP) return null;
            const sP = PP < 0 ? "Forward" : "Back";
            return ("Forward" === sP ? AP : fP) ? sP : null
          }(fP, AP, wP * RP.width, vP, jP), AP, gP)
        },
        HP = {
          onPointerDown: PP => {
            var JP;
            if (!PP.isPrimary || 0 !== PP.button || null !== GP.current && null !== PP.target.closest("button")) return;
            const RP = new YR;
            RP.add(PP.clientX, PP.timeStamp);
            const AP = lP.current.Forward.offsetWidth,
              fP = GP.current;
            GP.current = null;
            let sP = 0;
            if (null !== fP) {
              const JP = lP.current[fP.direction],
                RP = WR(JP);
              fP.animation.cancel(), mR(JP, RP), sP = function(PP, JP, RP, AP) {
                return (PP < 0 ? RP : AP) ? PP : Math.sign(PP) * JP * (1 / (1 - Math.min(Math.abs(PP) / JP, .99)) - 1) / .55
              }(function(PP, JP, RP, AP) {
                return RP * (TR(JP) - TR("Forward" === PP ? 0 : AP))
              }(fP.direction, RP, AP, IP), wP * AP, vP, jP), PP.currentTarget.setPointerCapture(PP.pointerId)
            }
            SP.current = {
              pointerId: PP.pointerId,
              x: PP.clientX,
              y: PP.clientY,
              base: sP,
              width: AP,
              following: null !== fP,
              direction: null !== (JP = null === fP || void 0 === fP ? void 0 : fP.direction) && void 0 !== JP ? JP : null,
              speed: RP
            }
          },
          onPointerMove: PP => {
            const JP = SP.current;
            if (null === JP || PP.pointerId !== JP.pointerId) return;
            if (0 === PP.buttons) return void LP(PP.clientX, PP.timeStamp);
            const RP = PP.clientX - JP.x;
            !JP.following && function(PP, JP) {
              return Math.abs(PP) > 8 && Math.abs(PP) > Math.abs(JP)
            }(RP, PP.clientY - JP.y) && (JP.following = !0, JP.direction = RP < 0 ? "Forward" : "Back", PP.currentTarget.setPointerCapture(PP.pointerId)), null !== JP.direction && (JP.speed.add(PP.clientX, PP.timeStamp), mR(lP.current[JP.direction], function(PP, JP, RP, AP) {
              const fP = RP * TR("Forward" === PP ? 0 : AP) + JP;
              return hJ.b.clamp(hR(fP / RP), 0, AP)
            }(JP.direction, xP(JP, JP.direction, RP), JP.width, IP)))
          },
          onPointerUp: PP => {
            var JP;
            PP.pointerId === (null === (JP = SP.current) || void 0 === JP ? void 0 : JP.pointerId) && LP(PP.clientX, PP.timeStamp)
          },
          onPointerCancel: PP => {
            const JP = SP.current;
            PP.pointerId === (null === JP || void 0 === JP ? void 0 : JP.pointerId) && (SP.current = null, null !== JP.direction && zP(JP.direction, !1, 0, gP))
          }
        };
      return {
        first: gP,
        step: wP,
        canGoBack: jP,
        canGoForward: vP,
        turnPage: pP,
        leaves: lP,
        pagesHandlers: HP
      }
    }

    function rR(PP, JP) {
      return PP > JP && PP >= 600
    }

    function XR(PP) {
      let {
        journal: JP,
        hud: RP,
        guide: AP
      } = PP;
      const {
        t: fP
      } = (0, IP.A)(), GP = (0, lP.l)(XP, JP.getPages()), wP = (0, lP.l)(RJ, RP.getGuide()), gP = GP.find((PP => PP.active)), vP = (yP = wP, zP = void 0 === gP ? null : gP.id, "active" === yP[0] && null === zP);
      var yP, zP;
      const pP = (0, jR.n)(rR),
        {
          first: xP,
          step: LP,
          canGoBack: nP,
          canGoForward: DP,
          turnPage: TP,
          leaves: hP,
          pagesHandlers: aP
        } = OR(GP.length, pP, (() => function(PP) {
          const JP = PP.findIndex((PP => PP.active));
          return -1 !== JP ? JP : Math.max(0, PP.findIndex((PP => "open" === PP.state)))
        }(GP)));
      (0, sP.useEffect)((() => {
        JP.onOpened()
      }), [JP]), (0, HP.e)((PP => !vP && ("ArrowLeft" === PP.code || "ArrowRight" === PP.code) && !(0, ZP.isTypingInInput)()), (PP => {
        PP.stopPropagation(), TP("ArrowLeft" === PP.code ? "Back" : "Forward")
      }));
      const YP = void 0 !== gP,
        iP = (PP, RP, AP) => (0, NP.jsx)(nR, {
          className: PP,
          page: RP >= 0 && RP < GP.length ? GP[RP] : void 0,
          hidden: AP,
          building: YP,
          journal: JP
        });
      return (0, NP.jsx)(gR.e, {
        close: SP.s,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, NP.jsxs)("section", {
          className: jP()("PlotsJournal", {
            Spread: pP
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": fP("plotsGame:journalTitle"),
          children: [(0, NP.jsx)(IR.g, {
            className: "PlotsJournalClose",
            onClick: SP.s
          }), "active" === wP[0] && (0, NP.jsx)(wJ, {
            className: "PlotsJournalGuideSkip",
            onSkip: AP.skip
          }), vP && (0, NP.jsx)(pR, {
            onBuild: JP.build
          }), !vP && (0, NP.jsx)(xR, {
            direction: "Back",
            disabled: !nP,
            onTurn: TP
          }), (0, NP.jsx)("div", {
            hidden: vP,
            className: "PlotsJournalBookPages",
            ...aP,
            children: (0, NP.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [pP && iP("Left", xP - 2, !0), iP("Right", xP + 2 * LP - 1, !0), (0, NP.jsxs)("div", {
                ref: PP => {
                  hP.current.Back = PP
                },
                className: "PlotsJournalLeaf Back",
                children: [iP("Recto", xP - 1, !0), pP && iP("Verso", xP, !1)]
              }), (0, NP.jsxs)("div", {
                ref: PP => {
                  hP.current.Forward = PP
                },
                className: "PlotsJournalLeaf Forward",
                children: [iP("Recto", xP + LP - 1, !1), pP && iP("Verso", xP + LP, !0)]
              })]
            })
          }), !vP && (0, NP.jsx)(xR, {
            direction: "Forward",
            disabled: !DP,
            onTurn: TP
          })]
        })
      })
    }

    function oR(PP, JP, RP, AP, fP) {
      const sP = Math.hypot(...JP.dir);
      if (!Number.isFinite(sP) || 0 === sP) return -1;
      const {
        from: SP,
        reach: GP,
        solid: lP
      } = JP, wP = [JP.dir[0] / sP, JP.dir[1] / sP, JP.dir[2] / sP], IP = null === lP ? GP : Math.min(GP, function(PP, JP, RP) {
        const AP = NR(PP, JP, RP);
        if (AP !== 1 / 0) return AP;
        return (RP[0] + .5 - PP[0]) * JP[0] + (RP[1] + .5 - PP[1]) * JP[1] + (RP[2] + .5 - PP[2]) * JP[2]
      }(SP, wP, lP) + .75);
      let gP = -1,
        jP = 1 / 0,
        vP = 1 / 0;
      for (let yP = 0; yP < PP.length; yP += 4) {
        const JP = [PP[yP], PP[yP + 1], PP[yP + 2]],
          sP = fP(yP) ? GP : IP;
        let lP = -1,
          zP = NR(SP, wP, JP);
        if (zP > sP) {
          const PP = [JP[0] + .5 - SP[0], JP[1] + .5 - SP[1], JP[2] + .5 - SP[2]];
          if (zP = PP[0] * wP[0] + PP[1] * wP[1] + PP[2] * wP[2], zP <= 0 || zP > sP) continue;
          if (lP = Math.hypot(PP[0] - zP * wP[0], PP[1] - zP * wP[1], PP[2] - zP * wP[2]), lP > .7 || !AP(yP)) continue
        }(lP < jP || lP === jP && zP < vP) && RP(yP) && (gP = yP, jP = lP, vP = zP)
      }
      return gP
    }

    function NR(PP, JP, RP) {
      let AP = 0,
        fP = 1 / 0;
      for (let sP = 0; sP < 3; sP++) {
        const SP = RP[sP] - PP[sP];
        if (0 === JP[sP]) {
          if (SP > 0 || SP + 1 < 0) return 1 / 0;
          continue
        }
        const GP = SP / JP[sP],
          lP = (SP + 1) / JP[sP];
        AP = Math.max(AP, Math.min(GP, lP)), fP = Math.min(fP, Math.max(GP, lP))
      }
      return AP <= fP ? AP : 1 / 0
    }
    var cR = RP(40778),
      FR = RP(41995),
      kR = RP(42461);
    const qR = [1, 1, 1];
    class eR {
      constructor(PP) {
        this.api = PP, this.meshes = null, this.shown = null
      }
      show(PP) {
        if (!(0, cR.e)(PP, this.shown))
          if (this.shown = null === PP ? null : [PP[0], PP[1], PP[2]], null !== this.meshes)
            for (const JP of this.meshes) this.api.setGameMesh(JP, null === PP ? {
              visible: !1
            } : {
              anchor: PP,
              visible: !0
            });
          else if (null !== PP) {
          const JP = [FR.c, FR.c, FR.c, 0, 0, 0];
          this.meshes = [this.build([JP], FR.g, PP), this.build((0, FR.b)(), FR.n, PP)]
        }
      }
      dispose() {
        for (const JP of null !== (PP = this.meshes) && void 0 !== PP ? PP : []) {
          var PP;
          this.api.disposeGameMesh(JP)
        }
        this.meshes = null, this.shown = null
      }
      build(PP, JP, RP) {
        return (0, kR.o)(this.api, PP, {
          rgb: qR,
          alpha: JP,
          onTop: !0
        }, RP)
      }
    }

    function dR(PP, JP) {
      const RP = qJ.d.Zx / 2;
      return PP[0] < JP[0] + RP && PP[0] + 1 > JP[0] - RP && PP[1] < JP[1] + qJ.d.nx && PP[1] + 1 > JP[1] && PP[2] < JP[2] + RP && PP[2] + 1 > JP[2] - RP
    }

    function KR(PP, JP) {
      return PP.getClientOption(JP, "blockReach") + 1
    }
    class BR {
      constructor(PP, JP, RP) {
        this.api = PP, this.localPlayerId = JP, this.foreseen = RP, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(PP) {
        this.cells = PP
      }
      playerMoved() {
        return QR(this.api.getPositionView(this.localPlayerId)).some(((PP, JP) => PP !== this.playerCells[JP]))
      }
      pv(PP) {
        const JP = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...QR(JP)), this.next = this.pickFrom(null === PP ? [JP[0], JP[1] + 1, JP[2]] : (0, cR.d)(PP), (() => !1)), this.next
      }
      pickFrom(PP, JP) {
        const RP = this.api.getPositionView(this.localPlayerId),
          AP = [RP[0], RP[1] + qJ.d.nx * qJ.d.playerEyeToHeightRatio, RP[2]],
          fP = KR(this.api, this.localPlayerId),
          {
            cells: sP
          } = this,
          SP = PP => [sP[PP], sP[PP + 1], sP[PP + 2]],
          GP = function(PP, JP, RP, AP, fP, sP) {
            let SP = -1,
              GP = -1,
              lP = 1 / 0;
            for (let wP = 0; wP < PP.length; wP += JP) {
              const JP = (sP(wP) ? 2 : 0) + (AP(wP) ? 1 : 0);
              if (JP < GP || fP(wP)) continue;
              const IP = (PP[wP] + .5 - RP[0]) ** 2 + (PP[wP + 1] + .5 - RP[1]) ** 2 + (PP[wP + 2] + .5 - RP[2]) ** 2;
              (JP > GP || IP < lP) && (SP = wP, GP = JP, lP = IP)
            }
            return SP
          }(sP, 4, PP, (PP => 1 === sP[PP + 3]), (PP => {
            const AP = SP(PP);
            return dR(AP, RP) || this.foreseen.has(AP.join()) || JP(AP)
          }), (PP => function(PP, JP, RP) {
            return (JP[0] + .5 - PP[0]) ** 2 + (JP[1] + .5 - PP[1]) ** 2 + (JP[2] + .5 - PP[2]) ** 2 <= RP ** 2
          }(AP, SP(PP), fP)));
        return -1 === GP ? null : SP(GP)
      }
    }

    function QR(PP) {
      let [JP, RP, AP] = PP;
      const fP = qJ.d.Zx / 2;
      return [Math.floor(JP), Math.floor(RP), Math.floor(AP), Math.floor(JP - fP), Math.floor(JP + fP), Math.floor(RP + qJ.d.nx), Math.floor(AP - fP), Math.floor(AP + fP)]
    }
    class CR {
      constructor(PP, JP, RP) {
        this.api = PP, this.localPlayerId = JP, this.pickNext = RP, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(PP) {
        const [JP, , RP] = PP.cameraDirection, AP = Math.hypot(JP, RP);
        AP > .001 && (this.heading = [JP / AP, RP / AP])
      }
      tapped(PP, JP, RP) {
        const AP = KR(this.api, this.localPlayerId),
          {
            origin: fP,
            direction: sP
          } = this.api.getActionRay(),
          SP = [...fP],
          GP = [
            [SP, [SP[0] + sP[0] * AP, SP[1] + sP[1] * AP, SP[2] + sP[2] * AP]]
          ];
        null !== PP && GP.push([SP, (0, cR.d)(PP)]), this.tap = {
          lines: GP,
          next: JP,
          ms: RP
        }
      }
      filled(PP, JP) {
        this.tap = null, this.turnFrom(PP, JP), this.retry(JP)
      }
      arrived(PP, JP) {
        const {
          tap: RP
        } = this;
        if (null === RP || JP - RP.ms > 1500) return null;
        const AP = (0, cR.d)(PP);
        return (0, cR.e)(RP.next, PP) || RP.lines.some((PP => {
          let [JP, RP] = PP;
          return function(PP, JP, RP) {
            const AP = [RP[0] - JP[0], RP[1] - JP[1], RP[2] - JP[2]],
              fP = [PP[0] - JP[0], PP[1] - JP[1], PP[2] - JP[2]],
              sP = AP[0] ** 2 + AP[1] ** 2 + AP[2] ** 2,
              SP = 0 === sP ? 0 : Math.min(1, Math.max(0, (fP[0] * AP[0] + fP[1] * AP[1] + fP[2] * AP[2]) / sP));
            return Math.hypot(fP[0] - AP[0] * SP, fP[1] - AP[1] * SP, fP[2] - AP[2] * SP)
          }(AP, JP, RP) <= .9
        })) ? (this.tap = null, this.turnFrom(PP, JP), RP.ms) : null
      }
      turnFrom(PP, JP) {
        this.pending = {
          from: PP,
          ms: JP,
          turnMs: Math.max(50, Math.min(250, JP - this.lastFillMs))
        }, this.lastFillMs = JP
      }
      retry(PP) {
        const {
          pending: JP
        } = this;
        if (null === JP) return;
        if (PP - JP.ms > 1500) return void(this.pending = null);
        const RP = this.pickNext((0, cR.d)(JP.from), (PP => (0, cR.e)(PP, JP.from)));
        if (null === RP) return;
        this.pending = null;
        const {
          turning: AP
        } = this;
        if (null !== AP && PP < AP.endMs && (0, cR.e)(AP.to, RP)) return;
        const fP = this.api.getActionRay().origin,
          sP = [RP[0] + .5 - fP[0], RP[1] + .5 - fP[1], RP[2] + .5 - fP[2]],
          SP = Math.hypot(sP[0], sP[2]);
        if (SP < .3) {
          const PP = Math.max(SP, .001);
          sP[0] = this.heading[0] * PP, sP[2] = this.heading[1] * PP
        }
        this.api.turnCamera(sP, JP.turnMs), this.turning = {
          to: RP,
          endMs: PP + JP.turnMs
        }
      }
    }
    class MR {
      constructor(PP, JP, RP, AP) {
        this.api = PP, this.localPlayerId = JP, this.juice = RP, this.tracker = AP, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new eJ(PP), this.meshes = new dJ.r(PP), this.outline = new eR(PP), this.nextCell = new BR(PP, JP, this.foreseen), this.turn = new CR(PP, JP, ((PP, JP) => this.nextCell.pickFrom(PP, JP)))
      }
      Xg(PP) {
        const JP = "active" === PP[0] ? `${PP[1]}|${PP[3]}|${PP[4]}|${PP[5]}|${PP[6]}` : "";
        if ("active" !== PP[0]) "built" === PP[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , RP, AP, fP, sP] = PP;
          JP !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = RP) : RP === this.layerY ? this.burstUnlisted(AP) : RP > this.layerY && this.finishLayer(RP), this.layerY = RP, this.layerCells.has(RP) || this.layerCells.set(RP, AP.filter(UR)), this.ghostCells = AP, this.palette = fP, this.occupiedCells = sP
        }
        JP !== this.blueprint && (this.tracker.show("active" === PP[0] && PP[2] ? {
          id: PP[1],
          y: PP[4]
        } : null), this.blueprint = JP, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((PP => this.api.blockNameToBlockId(PP))), this.chunkWatch.watch([...this.ghostCells.filter(UR), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(PP) {
        this.burstUnlisted([]), PP > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = PP)
      }
      cg() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const PP = performance.now();
        let JP = !1;
        for (const [AP, fP] of this.foreseen) {
          var RP;
          if (PP - fP > 1e3) this.foreseen.delete(AP), JP = !0, (null === (RP = this.lastFilled) || void 0 === RP ? void 0 : RP.join()) === AP && (this.lastFilled = this.lastSeenFilled)
        }(JP || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(PP) {
        const JP = new Set;
        for (let fP = 0; fP < PP.length; fP += 4) JP.add(`${PP[fP]},${PP[fP+1]},${PP[fP+2]}`);
        const RP = [],
          {
            ghostCells: AP
          } = this;
        for (let fP = 0; fP < AP.length; fP += 4) {
          const PP = `${AP[fP]},${AP[fP+1]},${AP[fP+2]}`;
          !JP.has(PP) && this.open.delete(PP) && RP.push(this.filledCell(fP))
        }
        this.burst(RP)
      }
      refresh() {
        const {
          ghostCells: PP,
          palette: JP,
          occupiedCells: RP
        } = this, AP = new dJ.n, fP = new Set, sP = [], SP = [];
        let GP = 0;
        for (let lP = 0; lP < PP.length; lP += 4) {
          const [RP, wP, IP, gP] = [PP[lP], PP[lP + 1], PP[lP + 2], PP[lP + 3]], jP = this.api.getBlockId(RP, wP, IP), vP = `${RP},${wP},${IP}`, yP = oJ(this.blockIds[gP], jP);
          !yP && NJ(jP) ? AP.add(RP, wP, IP, FJ(JP[gP]), dJ.k, (0, kJ.f)(JP[gP])) : yP ? this.open.has(vP) && sP.push(this.filledCell(lP)) : AP.add(RP, wP, IP, dJ.g, dJ.c), yP || GP++, !yP && this.api.isBlockInLoadedChunk(RP, wP, IP) && (fP.add(vP), SP.push(RP, wP, IP, NJ(jP) ? 0 : 1))
        }
        this.open = fP, this.nextCell.setCells(SP), this.tracker.update(this.layerY, this.topLayerY, GP);
        for (let lP = 0; lP < RP.length; lP += 3) {
          const [PP, JP, fP] = [RP[lP], RP[lP + 1], RP[lP + 2]];
          NJ(this.api.getBlockId(PP, JP, fP)) || AP.add(PP, JP, fP, dJ.g, dJ.c)
        }
        this.meshes.show(AP.toArray()), this.burst(sP), this.showNext(), this.turn.retry(performance.now())
      }
      burst(PP) {
        const JP = performance.now(),
          RP = [];
        for (const [fP, sP, SP] of PP) {
          const PP = [fP, sP, SP];
          this.lastSeenFilled = PP, this.foreseen.delete(PP.join()) || RP.push(PP)
        }
        const AP = this.isHolding(JP);
        for (const fP of RP) {
          if (this.lastFilled = fP, AP && this.pressFilled) {
            this.turn.filled(fP, JP);
            continue
          }
          const PP = this.turn.arrived(fP, JP);
          if (null !== PP) {
            this.pressFilled = AP;
            for (const [JP, RP] of this.foreseen) RP <= PP && this.foreseen.delete(JP)
          }
        }
        this.juice.filled(PP)
      }
      showNext() {
        var PP;
        this.outline.show(null !== (PP = this.aimed) && void 0 !== PP ? PP : this.nextCell.pv(this.lastFilled))
      }
      afterRender(PP) {
        var JP;
        this.turn.look(PP);
        const RP = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === RP ? null : RP.position), this.outline.show(null !== (JP = this.aimed) && void 0 !== JP ? JP : this.nextCell.get())
      }
      isHolding(PP) {
        return null !== this.altMs && PP - this.altMs <= 500
      }
      attemptAltAction(PP) {
        const JP = performance.now();
        if (this.isHolding(JP) || (this.pressFilled = !1), this.altMs = JP, this.pressFilled) return "preventPlacement";
        const RP = this.findAimed(PP);
        if (null !== RP) return this.foreseen.set(RP.join(), JP), this.lastFilled = RP, this.aimed = null, this.showNext(), this.turn.filled(RP, JP), this.pressFilled = !0, "preventPlacement";
        {
          const RP = this.nextCell.get();
          null !== RP && this.turn.tapped(PP, RP, JP)
        }
      }
      holdPressOnEntity() {
        const PP = performance.now();
        this.pressFilled && this.isHolding(PP) && (this.altMs = PP)
      }
      findAimed(PP) {
        return function(PP, JP, RP, AP, fP, sP, SP) {
          const GP = PP.hsP(JP),
            lP = null === GP || null === PP.blockNameToBlockId(GP.name, !0) ? null : GP.name,
            wP = PP.getPositionView(JP),
            {
              origin: IP,
              direction: gP
            } = PP.getActionRay(),
            jP = oR(AP, {
              from: IP,
              dir: gP,
              reach: KR(PP, JP),
              solid: RP
            }, (JP => {
              const RP = [AP[JP], AP[JP + 1], AP[JP + 2]];
              return !oJ(fP[AP[JP + 3]], PP.getBlockId(...RP)) && !SP.has(RP.join()) && PP.isBlockInLoadedChunk(...RP) && !dR(RP, wP)
            }), (PP => null === lP || lP === cJ(fP[AP[PP + 3]])), (PP => null !== sP && AP[PP] === sP[0] && AP[PP + 1] === sP[1] && AP[PP + 2] === sP[2]));
          return -1 === jP ? null : [AP[jP], AP[jP + 1], AP[jP + 2]]
        }(this.api, this.localPlayerId, PP, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(PP) {
        const {
          ghostCells: JP
        } = this, [RP, AP, fP] = FJ(this.palette[JP[PP + 3]]);
        return [JP[PP], JP[PP + 1], JP[PP + 2], RP, AP, fP]
      }
    }

    function UR(PP, JP) {
      return JP % 4 !== 3
    }
    class tR {
      constructor(PP) {
        this.api = PP, this.sent = !1
      }
      cg() {
        this.sent || GP.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var bR = RP(3587),
      VR = RP(42490);

    function ER(PP, JP, RP) {
      const AP = [255 * PP, 255 * JP, 255 * RP],
        [fP, sP, SP] = AP.map((PP => PP + .4 * (255 - PP)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / VR.e,
        maxLifeTime: .55 / VR.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * VR.e * VR.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...AP, 1],
          maxColor: [fP, sP, SP, 1]
        }, {
          timeFraction: 1,
          minColor: [...AP, 0],
          maxColor: [fP, sP, SP, 0]
        }],
        blendMode: bR.g.Standard
      }
    }
    const uR = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / VR.e,
      maxLifeTime: .9 / VR.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * VR.e * VR.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: bR.g.OneOne
    };
    class PA {
      constructor(PP, JP) {
        this.api = PP, this.localPlayerId = JP, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(PP) {
        if (this.api.particlesEnabled())
          for (const [JP, RP, AP, fP, sP, SP] of PP.slice(0, 3)) {
            const PP = `${fP},${sP},${SP}`;
            let GP = this.chips.get(PP);
            void 0 === GP && (GP = this.api.createParticles(ER(fP, sP, SP), {
              pos: [JP + .5, RP + .5, AP + .5]
            }), this.chips.set(PP, GP));
            for (let JP = 0; JP < 8; JP++) this.setPoint(JP, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            GP.emitPoints([JP + .5, RP + .5, AP + .5], this.points, 8)
          }
      }
      layerDone(PP) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const JP = PP.length / 3;
        if (0 === JP || !this.api.particlesEnabled()) return;
        const RP = Math.min(JP, 48),
          [AP, fP, sP] = [PP[0] + .5, PP[1] + 1, PP[2] + .5];
        let SP = 0;
        for (let GP = 0; GP < RP; GP++) {
          const lP = 3 * Math.floor(GP * JP / RP);
          for (let JP = 0; JP < 2; JP++) this.setPoint(SP++, PP[lP] + Math.random() - AP, PP[lP + 1] + 1 - fP, PP[lP + 2] + Math.random() - sP, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(uR, {
          pos: [AP, fP, sP]
        }), this.sparkles.emitPoints([AP, fP, sP], this.points, SP)
      }
      dispose() {
        var PP;
        for (const JP of this.chips.values()) JP.stop();
        this.chips.clear(), null === (PP = this.sparkles) || void 0 === PP || PP.stop(), this.sparkles = null
      }
      setPoint(PP, JP, RP, AP, fP) {
        const sP = 4 * PP;
        this.points[sP] = JP, this.points[sP + 1] = RP, this.points[sP + 2] = AP, this.points[sP + 3] = fP
      }
    }
    const JA = "SpecialAction1",
      RA = "KeyY",
      AA = "KeyX";

    function fA(PP) {
      let {
        placement: JP
      } = PP;
      const RP = (0, lP.l)(MJ, JP.getView()),
        {
          t: AP
        } = (0, IP.A)(),
        {
          isTouchScreen: fP
        } = (0, GP.q)(["isTouchScreen"]),
        SP = (0, sP.useContext)(DP),
        gP = null !== RP,
        yP = gP && !RP.blocked && !RP.waiting;
      if ((0, HP.e)((PP => gP && !PP.repeat && !(0, ZP.isTypingInInput)() && !(0, vP.n)() && !fP), (PP => {
          const RP = function(PP, JP, RP) {
            if (PP === AA) return JP.stop;
            if (PP === RA) return RP ? JP.build : SA;
            return wP.s[JA].includes(PP) ? JP.rotate : null
          }(PP.code, JP, yP);
          null !== RP && (PP.stopPropagation(), RP())
        })), !gP) return null;
      let pP = fP ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return RP.blocked ? pP = "plotsGame:placementOffPlot" : RP.toClear > 0 ? pP = "plotsGame:placementClear" : "placeSpot" !== SP.hint && "placeBuild" !== SP.hint || (pP = null), (0, NP.jsx)(zP.f, {
        placement: "bottom",
        children: (0, NP.jsxs)("div", {
          ref: SP.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, NP.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: AP(iP(RP.id).displayName.translationKey)
          }), null !== pP && (0, NP.jsx)("div", {
            className: jP()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: RP.refusals > 0
            }),
            children: AP(pP)
          }, RP.refusals), (0, NP.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, NP.jsxs)(IR.c, {
              onClick: JP.rotate,
              children: [(0, NP.jsx)(sA, {
                noaAction: JA
              }), AP("plotsGame:placementRotate")]
            }), (0, NP.jsxs)(IR.J, {
              onClick: JP.stop,
              children: [(0, NP.jsx)(sA, {
                keyCode: AA
              }), AP("general:cancel")]
            }), (0, NP.jsx)("span", {
              ref: SP.buildRef,
              className: jP()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === SP.hint && yP && fP
              }),
              children: (0, NP.jsxs)(IR.j, {
                disabled: !yP,
                onClick: JP.build,
                children: [(0, NP.jsx)(sA, {
                  keyCode: RA
                }), AP("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function sA(PP) {
      return (0, NP.jsx)(LP.b, {
        className: "PlotsPlacementKey",
        ...PP
      })
    }

    function SA() {}
    var GA = RP(3816),
      lA = RP(37305),
      wA = RP(2460),
      IA = RP(1500);
    const gA = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function jA(PP) {
      let {
        hud: JP
      } = PP;
      const RP = (0, lP.l)(JJ, JP.getPlot()),
        [AP, fP] = (0, sP.useState)(null),
        SP = (0, lA.r)(AP);
      if ("none" === RP[0]) return null;
      const [, GP, wP, IP, gP, vP] = RP;
      return (0, NP.jsx)("div", {
        className: jP()("PlotsPlotBannerContainer", {
          Below: SP
        }),
        children: (0, NP.jsx)(vA, {
          plotX: GP,
          plotZ: wP,
          ownerName: IP,
          ownerId: gP,
          relation: vP,
          plaqueRef: fP
        }, `${GP},${wP}`)
      })
    }

    function vA(PP) {
      var JP, RP;
      let {
        plotX: AP,
        plotZ: fP,
        ownerName: sP,
        ownerId: SP,
        relation: GP,
        plaqueRef: lP
      } = PP;
      const {
        t: wP
      } = (0, IP.A)(), gP = (0, wA.l)("hiddenPlayerNames"), vP = (0, wA.l)("players"), yP = null === SP ? null : null !== (JP = null === (RP = vP.byId[SP]) || void 0 === RP ? void 0 : RP.cosmetics) && void 0 !== JP ? JP : null, zP = wP("plotsGame:plotBannerCoords", {
        x: AP,
        z: fP
      }), xP = "own" === GP || null !== sP;
      return (0, NP.jsxs)("div", {
        ref: lP,
        className: jP()("PlotsPlotBanner", {
          Own: "own" === GP,
          Shared: "shared" === GP
        }),
        role: "status",
        children: [(0, NP.jsxs)("span", {
          className: jP()("PlotsPlotBannerSeal", {
            Face: null !== yP
          }),
          children: [null !== yP && (0, NP.jsx)(GA.b, {
            cosmetics: yP
          }), null === yP && (0, NP.jsx)(pP.b, {
            name: gA[GP]
          })]
        }), (0, NP.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, NP.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === GP && wP("plotsGame:plotBannerYours"), "own" !== GP && null !== sP && wP("plotsGame:plotBannerOwner", {
              name: (0, IA.h)(sP, gP)
            }), !xP && zP]
          }), xP && (0, NP.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [zP, "shared" === GP && (0, NP.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: wP("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const yA = function(PP, JP, RP, AP) {
      let {
        localPlayerId: fP
      } = AP;
      const GP = new fJ;
      let lP = null,
        wP = null,
        IP = null,
        gP = null,
        jP = null,
        vP = null;
      const yP = [];
      return {
        onCreate: PP => {
          lP = new PA(PP, fP);
          const JP = new PJ;
          wP = new MR(PP, fP, lP, JP), IP = new tJ(PP, fP), gP = new oP(PP, IP), jP = new wR(PP, fP, wP.nextCell), vP = new tR(PP), yP.push((0, SP.R)((0, sP.createElement)(SR, {
            hud: GP,
            guide: jP,
            tracker: JP,
            placement: IP
          }, (0, sP.createElement)(jA, {
            hud: GP
          }), (0, sP.createElement)(FP, {
            journal: gP
          }), (0, sP.createElement)(JR, {
            placement: IP
          }), (0, sP.createElement)(fA, {
            placement: IP
          })), {
            content: (0, sP.createElement)(XR, {
              journal: gP,
              hud: GP,
              guide: jP
            })
          }))
        },
        cg: () => {
          vP.cg(), wP.cg(), IP.cg(), gP.cg()
        },
        onPlayerAttemptAltAction: (PP, JP, RP, AP, fP, sP) => {
          if (null !== sP) return void wP.holdPressOnEntity();
          const SP = void 0 === JP ? null : [JP, RP, AP];
          return wP.attemptAltAction(SP)
        },
        onPlayerClickUp: () => {
          wP.endPress()
        },
        onAfterRender: (PP, JP) => {
          IP.afterRender(JP), wP.afterRender(JP), jP.afterRender(JP)
        },
        onClose: () => {
          for (const PP of yP) PP();
          lP.dispose(), wP.dispose(), IP.dispose(), lP = null, wP = null, IP = null, gP = null, jP = null, vP = null
        },
        onReceivedMessageFromServer: (PP, JP) => {
          if ("plotsPlot" === PP) GP.receivePlot(JP);
          else if ("plotsBlueprint" === PP) {
            const PP = JP;
            wP.Xg(PP), IP.Xg(PP)
          } else "plotsJournal" === PP ? gP.Xg(JP) : "plotsJournalOpen" === PP ? gP.openFromServer(JP) : "plotsPreviewEnd" === PP ? IP.endFromServer() : "plotsGuide" === PP ? GP.receiveGuide(JP) : "plotsGuideDone" === PP && GP.receiveGuideDone()
        }
      }
    }
  },
  42439: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP
    });
    var AP = RP(42437);
    const fP = 5,
      sP = [0, 0, 0],
      SP = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function GP(PP, JP, RP, GP, lP, wP) {
      let [IP, gP, jP] = GP;
      const vP = (IP + .5 - RP[0]) ** 2 + (gP - RP[1]) ** 2 + (jP + .5 - RP[2]) ** 2;
      let yP = null;
      vP <= wP ** 2 && (sP[0] = IP + .5, sP[1] = gP + lP, sP[2] = jP + .5, yP = JP.projectWorldPosToViewport(sP));
      const zP = null !== yP && yP.x > -fP && yP.x < 100 + fP && yP.y > -fP && yP.y < 100 + fP;
      return (0, AP.e)(PP, !zP), zP ? (SP.x = yP.x, SP.y = yP.y, SP.distSq = vP, SP) : null
    }
  },
  42490: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      i: () => sP
    });
    const AP = 1 / .6,
      fP = {
        kind: "smokePuff"
      };
    class sP {
      constructor(PP, JP, RP) {
        this.style = PP, this.capacity = JP, this.half = RP, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(PP, JP, RP) {
        var AP;
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (RP === this.lastFrame) return !1;
        if (this.lastFrame = RP, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const sP = null !== (AP = this.particles) && void 0 !== AP ? AP : this.make(PP, JP, RP);
        return sP && (sP.moveTo(JP, this.half), sP.emit(fP)), !0
      }
      make(PP, JP, RP) {
        if (RP - this.failedFrame < this.retryFrames && RP >= this.failedFrame) return null;
        const sP = PP.createParticles(function(PP, JP) {
          var RP;
          const [
            [sP, SP, GP],
            [lP, wP, IP]
          ] = PP.colours, [gP, jP] = "number" === typeof PP.alpha ? [PP.alpha, PP.alpha] : PP.alpha;
          return {
            texture: null !== (RP = PP.texture) && void 0 !== RP ? RP : PP.soft ? fP : "square_particle",
            capacity: JP,
            minLifeTime: PP.life[0] / AP,
            maxLifeTime: PP.life[1] / AP,
            minEmitPower: PP.power[0] * AP,
            maxEmitPower: PP.power[1] * AP,
            minSize: PP.size[0],
            maxSize: PP.size[1],
            emitRate: 0,
            gravity: [0, PP.lift * AP * AP, 0],
            dir1: [-PP.spread, 1, -PP.spread],
            dir2: [PP.spread, 1, PP.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [sP, SP, GP, gP],
              maxColor: [lP, wP, IP, jP]
            }, {
              timeFraction: 1,
              minColor: [sP, SP, GP, 0],
              maxColor: [lP, wP, IP, 0]
            }],
            blendMode: PP.blendMode
          }
        }(this.style, this.capacity), {
          pos: JP,
          half: this.half
        });
        return sP.isLive() ? (this.retryFrames = 0, this.particles = sP, sP) : (sP.dispose(), this.failedFrame = RP, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var PP;
        null === (PP = this.particles) || void 0 === PP || PP.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43710: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      d: () => GP,
      h: () => lP
    });
    const AP = new Map,
      fP = [];

    function sP() {
      for (const PP of fP) PP()
    }

    function SP(PP) {
      var JP;
      return AP.set(PP, (null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : 0) + 1), sP(), () => {
        const JP = AP.get(PP) - 1;
        0 === JP ? AP.delete(PP) : AP.set(PP, JP), sP()
      }
    }

    function GP() {
      return [...AP.keys()]
    }

    function lP(PP) {
      fP.push(PP)
    }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  40771: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => NP,
      C: () => cP,
      D: () => FP,
      H: () => oP,
      J: () => kP,
      c: () => lP,
      e: () => WP,
      i: () => GP,
      k: () => XP,
      o: () => YP,
      q: () => DP,
      s: () => rP,
      v: () => OP,
      x: () => aP
    });
    var AP = RP(36);
    const fP = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      sP = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      SP = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      GP = sP.filter((PP => "docsButton" !== PP)),
      lP = SP.filter((PP => "aiHelperButton" !== PP)),
      wP = "codeEditorTutorials",
      IP = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      gP = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let jP = null,
      vP = null;
    const yP = new Set,
      zP = new Set;
    let pP = null;
    const xP = new Set,
      LP = new Set;

    function HP() {
      LP.forEach((PP => {
        PP()
      }))
    }

    function ZP() {
      if (!jP) {
        const PP = AP.h.getItem(wP);
        jP = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof PP && null !== PP ? PP : {}
        }
      }
      return jP
    }

    function nP(PP) {
      const JP = ZP();
      JP[PP] || (jP = {
        ...JP,
        [PP]: !0
      }, AP.h.setItem(wP, jP))
    }

    function DP(PP) {
      return "docsOverview" === PP ? sP : "aiHelperOverview" === PP ? SP : vP ? fP[vP] : []
    }

    function TP(PP) {
      return ("worldCodeButton" !== PP || !ZP().worldCodeIntroShown) && !xP.has(PP)
    }

    function hP(PP) {
      var JP;
      return (null === (JP = pP) || void 0 === JP ? void 0 : JP.name) === PP ? pP.stepsDone : yP
    }

    function aP(PP, JP) {
      if (! function(PP) {
          return pP ? pP.name === PP : "welcome" === PP
        }(PP) || !TP(JP) || hP(PP).has(JP)) return !1;
      if (pP) return !0;
      const RP = IP[JP];
      return RP ? !ZP()[RP] || zP.has(JP) : !ZP()[gP[PP]]
    }

    function YP(PP) {
      var JP;
      return null !== (JP = DP(PP).find((JP => aP(PP, JP)))) && void 0 !== JP ? JP : null
    }

    function iP(PP) {
      var JP;
      nP(gP[PP]), (null === (JP = pP) || void 0 === JP ? void 0 : JP.name) === PP && (pP = null)
    }

    function WP(PP) {
      const JP = (pP ? [pP.name] : ["welcome", "docsOverview"]).find((JP => YP(JP) === PP));
      if (!JP) return;
      hP(JP).add(PP);
      const RP = IP[PP];
      RP && (nP(RP), pP || zP.add(PP)), null === YP(JP) && iP(JP), HP()
    }

    function mP(PP, JP) {
      const RP = DP(PP),
        AP = hP(PP);
      for (let fP = RP.indexOf(JP) - 1; fP >= 0; fP--)
        if (AP.has(RP[fP]) && TP(RP[fP])) return RP[fP];
      return null
    }

    function OP(PP, JP) {
      return null !== mP(PP, JP)
    }

    function rP(PP, JP) {
      const RP = mP(PP, JP);
      RP && (hP(PP).delete(RP), HP())
    }

    function XP(PP) {
      iP(PP), "welcome" === PP && DP("welcome").forEach((PP => {
        const JP = IP[PP];
        JP && nP(JP)
      })), HP()
    }

    function oP(PP) {
      pP = {
        name: PP,
        stepsDone: new Set
      }, HP()
    }

    function NP() {
      (pP || 0 !== yP.size || 0 !== zP.size) && (pP = null, yP.clear(), zP.clear(), HP())
    }

    function cP(PP, JP) {
      const RP = JP ? PP : vP === PP ? null : vP;
      RP !== vP && (vP = RP, HP())
    }

    function FP(PP, JP) {
      xP.has(PP) === JP && (JP ? xP.delete(PP) : xP.add(PP), HP())
    }

    function kP(PP) {
      return LP.add(PP), () => {
        LP.delete(PP)
      }
    }
  },
  42437: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP) {
      let JP = AP.get(PP);
      return JP || (JP = {
        hidden: PP.hidden,
        x: NaN,
        y: NaN
      }, AP.set(PP, JP)), JP
    }

    function sP(PP, JP) {
      const RP = fP(PP);
      RP.hidden !== JP && (RP.hidden = JP, PP.hidden = JP)
    }

    function SP(PP, JP, RP) {
      const AP = fP(PP);
      AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
    }
  },
  42355: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => DP,
      D: () => TP,
      G: () => nP,
      I: () => ZP,
      M: () => jP,
      N: () => zP,
      Q: () => xP,
      T: () => fP,
      c: () => IP,
      e: () => lP,
      i: () => HP,
      l: () => wP,
      p: () => GP,
      t: () => SP,
      x: () => sP,
      y: () => vP
    });
    var AP = RP(11728);

    function fP(PP) {
      return Math.floor(PP).toLocaleString("en-US")
    }
    const sP = 2e3,
      SP = .005,
      GP = .001,
      lP = 2,
      wP = "Fluid Tank",
      IP = "Coolant Mixer",
      gP = 144;

    function jP(PP) {
      const JP = PP.split("|")[0];
      return (0, AP.o)(JP) ? JP === AP.e ? "cryo" : "water" : null
    }
    const vP = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      yP = 63;

    function zP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const RP = JP ? function(PP, JP, RP) {
        const AP = vP.findIndex((AP => {
          let [fP, sP, SP] = AP;
          return fP === PP && sP === JP && SP === RP
        }));
        return AP < 0 ? 0 : 1 << AP
      }(JP[0], JP[1], JP[2]) : 0;
      return "maker" === PP ? {
        kind: PP,
        faces: RP
      } : "user" === PP ? {
        kind: PP,
        faces: yP & ~RP
      } : {
        kind: PP,
        faces: yP
      }
    }

    function pP(PP) {
      return "pipe" === PP || "tank" === PP || "maker" === PP
    }

    function xP(PP, JP, RP) {
      return 0 !== (PP.faces & 1 << RP) && 0 !== (JP.faces & 1 << (1 ^ RP)) && (pP(PP.kind) || pP(JP.kind))
    }
    const LP = (PP, JP, RP, AP) => ({
        input: PP,
        inputAmount: AP,
        output: JP,
        outputAmount: RP
      }),
      HP = {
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
          recipes: [LP("Uranium Grit", "Uranium Pellet", 1, 12), LP("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [LP("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: gP,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ZP(PP, JP) {
      return 1e3 * (null !== JP && void 0 !== JP ? JP : 0) / PP.opMs
    }

    function nP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const RP = ZP(HP["Coolant Mixer"], gP) * JP;
      return PP <= 0 ? 0 : Math.ceil(PP / RP - 1e-9)
    }
    const DP = "baf2Water",
      TP = "baf2WaterRequest"
  },
  43702: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      f: () => gP
    });
    var AP = RP(11649),
      fP = RP(11675),
      sP = RP(11693);
    const SP = [0, 0, 0, 1, 1, 1],
      GP = (0, fP.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      lP = (0, fP.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      wP = (0, fP.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      IP = [0, 1, 2, 3].map((PP => (0, fP.b)((0, fP.j)([
        [3, 2, 0, 5, 7, 3]
      ], PP))));

    function gP(PP) {
      const {
        Tp: JP,
        model: RP,
        blockModel: fP,
        meta: gP
      } = AP.f[PP];
      return void 0 !== JP ? JP : "CentreCross" === RP ? GP : null !== fP && void 0 !== fP && fP.startsWith("torch") ? gP.halfblockPlacement === sP.e.side ? IP[gP.rot - 1] : gP.halfblockPlacement === sP.e.top ? wP : lP : SP
    }
  },
  42346: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => NP,
      e: () => cP
    });
    var AP = RP(11649),
      fP = RP(11681);
    const sP = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var SP = RP(11696),
      GP = RP(42157),
      lP = RP(11693);
    const wP = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function IP(PP) {
      let [JP, RP] = PP;
      return [-RP, JP]
    }

    function gP(PP, JP) {
      return PP[0] === JP[0] && PP[1] === JP[1]
    }

    function jP(PP, JP) {
      return PP[0] * JP[0] + PP[1] * JP[1] === 0
    }
    const vP = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var yP = RP(11724);

    function zP(PP, JP, RP, AP, fP) {
      return JP < yP.s || JP >= yP.s + yP.v || Math.floor(PP / yP.z) === Math.floor(AP / yP.z) && Math.floor(RP / yP.z) === Math.floor(fP / yP.z)
    }
    const pP = "Splitter",
      xP = "Sorting Gate",
      LP = new Set(yP.H),
      HP = new Set([...yP.H, "Belt Loader", "Fast Loader", xP]),
      ZP = new Set(yP.y),
      nP = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function DP(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = AP.f[PP]) || void 0 === RP ? void 0 : RP.meta.rootName) && void 0 !== JP ? JP : ""
    }

    function TP(PP) {
      return DP(PP) === yP.k && (0, yP.P)(AP.f[PP].name)
    }
    var hP = RP(11690),
      aP = RP(11708);
    const YP = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function iP(PP) {
      var JP, RP;
      const fP = null === (JP = AP.f[PP]) || void 0 === JP ? void 0 : JP.meta;
      return (null === fP || void 0 === fP ? void 0 : fP.rootName) !== aP.n ? null : {
        rot: null !== (RP = fP.rot) && void 0 !== RP ? RP : 1,
        half: (0, aP.h)(fP.rootName, fP.metaStr)
      }
    }

    function WP(PP, JP, RP, AP) {
      return iP(PP(JP, RP, AP))
    }

    function mP(PP, JP) {
      return null !== JP ? (0, aP.e)(aP.n, PP, JP) : 1 === PP ? aP.n : `${aP.n}|meta|rot${PP}`
    }

    function OP(PP, JP, RP, AP, fP) {
      let {
        rot: sP,
        half: SP
      } = fP;
      const [GP, lP] = (0, aP.j)(sP, SP), wP = WP(PP, JP + GP, RP, AP + lP);
      return null !== wP && wP.rot === sP && wP.half === aP.q[SP]
    }
    var rP = RP(11755);
    var XP = RP(42349);
    const oP = [new class {
      constructor() {
        this.reshapeOffsets = vP
      }
      handles(PP) {
        var JP;
        return "Stairs" === (null === (JP = AP.f[PP]) || void 0 === JP ? void 0 : JP.model)
      }
      affects(PP) {
        return this.handles(PP)
      }
      shape(PP, JP, RP, fP, sP) {
        const SP = this.stairsOf(sP),
          GP = this.cornerAt(PP, JP, RP, fP, SP),
          wP = SP.half === lP.e.top ? "top" : "bot";
        return (0, AP.h)(`${AP.f[sP].meta.rootName}|meta|rot${SP.rot}|${wP}${null===GP?"":`|${GP}`}`)
      }
      stairsOf(PP) {
        const {
          rot: JP,
          halfblockPlacement: RP
        } = AP.f[PP].meta;
        return {
          rot: JP,
          half: RP
        }
      }
      stairsAt(PP, JP, RP, AP) {
        const fP = PP(JP, RP, AP);
        return this.handles(fP) ? this.stairsOf(fP) : null
      }
      cornerAt(PP, JP, RP, AP, fP) {
        let {
          rot: sP,
          half: SP
        } = fP;
        const GP = wP[sP],
          lP = fP => {
            let [GP, lP] = fP;
            const wP = this.stairsAt(PP, JP + GP, RP, AP + lP);
            return null !== wP && wP.rot === sP && wP.half === SP
          },
          vP = this.stairsAt(PP, JP + GP[0], RP, AP + GP[1]);
        if (null !== vP && vP.half === SP) {
          const PP = wP[vP.rot];
          if (jP(GP, PP) && !lP([-PP[0], -PP[1]])) return gP(PP, IP(GP)) ? "outerLeft" : "outerRight"
        }
        const yP = this.stairsAt(PP, JP - GP[0], RP, AP - GP[1]);
        if (null !== yP && yP.half === SP) {
          const PP = wP[yP.rot];
          if (jP(GP, PP) && !lP(PP)) return gP(PP, IP(GP)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = sP, this.rootIds = new Set(fP.h.map((PP => (0, AP.h)(PP))))
      }
      handles(PP) {
        var JP;
        const RP = null === (JP = AP.f[PP]) || void 0 === JP ? void 0 : JP.meta;
        return void 0 !== RP && this.rootIds.has(RP.rootId)
      }
      affects(PP) {
        return this.handles(PP)
      }
      placedBy(PP) {
        return AP.f[PP].meta.rootName === fP.o ? null : fP.o
      }
      shape(PP, JP, RP, sP, SP) {
        const {
          rootId: GP,
          rootName: lP,
          rot: wP
        } = AP.f[SP].meta;
        let IP = 0;
        return fP.u[wP].forEach(((fP, SP) => {
          var lP;
          let [gP, jP, vP] = fP;
          const yP = null === (lP = AP.f[PP(JP + gP, RP + jP, sP + vP)]) || void 0 === lP ? void 0 : lP.meta;
          (null === yP || void 0 === yP ? void 0 : yP.rootId) === GP && yP.rot === wP && (IP |= 1 << SP)
        })), (0, AP.h)((0, fP.e)(lP, wP, IP))
      }
    }, ...SP.e.map((PP => new GP.d(PP))), new class {
      constructor() {
        this.reshapeOffsets = nP
      }
      handles(PP) {
        const JP = DP(PP);
        return LP.has(JP) || JP === yP.k
      }
      affects(PP) {
        const JP = DP(PP);
        return HP.has(JP) || ZP.has(JP) || JP === pP || JP === yP.k || void 0 !== yP.e[JP]
      }
      shape(PP, JP, RP, fP, sP, SP) {
        const {
          rootName: GP,
          rot: lP
        } = AP.f[sP].meta;
        return GP === yP.k ? SP ? sP : function(PP, JP, RP, fP, sP) {
          const [SP, GP] = yP.i[sP - 1];
          for (let lP = 1; lP <= yP.G; lP++) {
            const [wP, IP] = [JP - SP * lP, fP - GP * lP], gP = PP(wP, RP, IP);
            if (DP(gP) === yP.k && AP.f[gP].meta.rot === sP && zP(JP, RP, fP, wP, IP)) return (0, AP.h)((0, yP.X)(sP, !TP(gP)))
          }
          return (0, AP.h)((0, yP.X)(sP, !1))
        }(PP, JP, RP, fP, lP) : (0, AP.h)((0, yP.I)(GP, lP, function(PP, JP, RP, fP, sP) {
          const [SP, GP] = yP.i[sP - 1], lP = (sP, SP) => function(PP, JP, RP) {
            var fP;
            const sP = null === (fP = AP.f[PP]) || void 0 === fP ? void 0 : fP.meta;
            if (!sP) return !1;
            const SP = sP.rootName,
              GP = HP.has(SP) || TP(PP);
            if (!GP && !ZP.has(SP) && SP !== pP) return !1;
            const [lP, wP] = yP.i[sP.rot - 1];
            if (GP && lP === -JP && wP === -RP) return !0;
            if (ZP.has(SP)) return lP === JP && wP === RP;
            const IP = AP.f[PP].name;
            return (SP === pP ? (0, yP.V)(IP, lP, wP) : SP === xP ? [(0, yP.K)(IP, lP, wP)] : []).some((PP => {
              let [AP, fP] = PP;
              return AP === -JP && fP === -RP
            }))
          }(PP(JP + sP, RP, fP + SP), sP, SP), wP = PP(JP - SP, RP, fP - GP), IP = DP(wP) === pP && AP.f[wP].meta.rot === sP, gP = 1 === yP.e[DP(PP(JP, RP - 1, fP))] || -1 === yP.e[DP(PP(JP, RP + 1, fP))];
          if (gP || IP || lP(-SP, -GP)) return null;
          const jP = lP(-GP, SP),
            vP = lP(GP, -SP);
          if (jP === vP) return null;
          return jP ? "turnLeft" : "turnRight"
        }(PP, JP, RP, fP, lP)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = YP, this.rootId = (0, AP.h)(aP.n)
      }
      handles(PP) {
        var JP;
        return (null === (JP = AP.f[PP]) || void 0 === JP ? void 0 : JP.meta.rootId) === this.rootId
      }
      affects(PP) {
        return this.handles(PP)
      }
      shape(PP, JP, RP, fP, sP, SP, GP) {
        const lP = iP(sP);
        return SP ? (0, AP.h)(mP(lP.rot, this.reshapedHalf(PP, JP, RP, fP, lP))) : (0, AP.h)(mP(lP.rot, GP ? null : this.placedHalf(PP, JP, RP, fP, lP.rot)))
      }
      placedHalf(PP, JP, RP, AP, fP) {
        const [sP, SP] = hP.e[fP];
        for (const [GP, lP] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const wP = JP + lP * sP,
            IP = AP + lP * SP,
            gP = WP(PP, wP, RP, IP);
          if (null !== gP && gP.rot === fP && (null === gP.half || !OP(PP, wP, RP, IP, gP))) return GP
        }
        return null
      }
      reshapedHalf(PP, JP, RP, AP, fP) {
        if (null !== fP.half && OP(PP, JP, RP, AP, fP)) return fP.half;
        for (const sP of ["right", "left"]) {
          const [SP, GP] = (0, aP.j)(fP.rot, sP), lP = WP(PP, JP + SP, RP, AP + GP);
          if (null !== lP && lP.rot === fP.rot && lP.half === aP.q[sP]) return sP
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(PP) {
        var JP;
        const RP = null === (JP = AP.f[PP]) || void 0 === JP ? void 0 : JP.meta.rootId;
        return void 0 !== RP && !0 === AP.f[RP].connectedTexture
      }
      affects() {
        return !1
      }
      shape(PP, JP, RP, fP, sP, SP, GP) {
        if (SP) return sP;
        const {
          rootId: lP,
          rootName: wP
        } = AP.f[sP].meta;
        return GP ? (0, AP.h)((0, rP.f)(wP)) : lP
      }
    }, new XP.c];

    function NP(PP, JP, RP, AP, fP) {
      let sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const GP of oP)
        if (GP.handles(fP)) return GP.shape(PP, JP, RP, AP, fP, sP, SP);
      return fP
    }

    function cP(PP) {
      for (const AP of oP) {
        var JP, RP;
        if (AP.handles(PP)) return null !== (JP = null === (RP = AP.placedBy) || void 0 === RP ? void 0 : RP.call(AP, PP)) && void 0 !== JP ? JP : null
      }
      return null
    }
  },
  42349: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => aP,
      g: () => ZP,
      h: () => HP
    });
    var AP = RP(11649),
      fP = RP(11667),
      sP = RP(11728),
      SP = RP(42355),
      GP = RP(11724);
    const lP = (0, SP.N)("pipe"),
      wP = (0, SP.N)("tank"),
      IP = (0, SP.N)("port"),
      gP = "Reactor Port";

    function jP(PP, JP, RP) {
      const AP = new Set([sP.g, sP.e, gP, ...JP, ...RP, ...PP ? [SP.l] : []]);
      return {
        makers: new Set(JP),
        roots: AP
      }
    }
    const vP = {
        water: jP(!0, ["Condenser"], ["Centrifuge", "Synthesizer", SP.c]),
        cryo: jP(!1, [SP.c], [])
      },
      yP = new Set([...vP.water.roots, ...vP.cryo.roots]),
      zP = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      pP = fP.f.map((PP => zP[PP])),
      xP = pP.map((PP => {
        let [JP, RP, AP] = PP;
        return SP.y.findIndex((PP => {
          let [fP, sP, SP] = PP;
          return fP === JP && sP === RP && SP === AP
        }))
      }));

    function LP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const RP = AP.f[PP],
        fP = null === RP || void 0 === RP ? void 0 : RP.meta.rootName,
        jP = vP[JP];
      if (!fP || !jP.roots.has(fP)) return null;
      if ((0, sP.o)(fP)) return (0, SP.M)(RP.name) === JP ? lP : null;
      if (fP === SP.l) return wP;
      if (fP === gP) return RP.name.endsWith("|Water") ? IP : null;
      const [yP, zP] = GP.i[(RP.meta.rot || 1) - 1];
      return (0, SP.N)(jP.makers.has(fP) ? "maker" : "user", [-yP, 0, -zP])
    }

    function HP(PP, JP, RP, fP) {
      let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: GP
      } = vP[sP];
      return pP.some(((wP, IP) => {
        var gP, jP;
        let [vP, yP, zP] = wP;
        const pP = PP(JP + vP, RP + yP, fP + zP),
          HP = LP(pP, sP);
        return null !== HP && GP.has(null !== (gP = null === (jP = AP.f[pP]) || void 0 === jP ? void 0 : jP.meta.rootName) && void 0 !== gP ? gP : "") && !(0, SP.Q)(lP, HP, xP[IP])
      }))
    }

    function ZP(PP) {
      const JP = AP.f[PP];
      return JP ? (0, SP.M)(JP.name) : null
    }
    let nP = null;

    function DP(PP) {
      if (!nP) {
        nP = new Map;
        for (const PP of ["water", "cryo"])
          for (let JP = 0; JP < 64; JP++)
            for (const RP of [!1, !0]) nP.set((0, sP.q)(PP, JP, RP), {
              Tv: PP,
              mask: JP,
              full: RP
            })
      }
      return nP.get(PP)
    }
    const TP = new Map(Array.from({
      length: sP.k + 1
    }, ((PP, JP) => [(0, sP.u)(JP), JP])));

    function hP(PP, JP, RP, fP, sP, SP) {
      return pP.some(((GP, lP) => {
        var wP, IP, gP;
        let [jP, vP, yP] = GP;
        if (0 === (SP >> lP & 1)) return !1;
        const zP = null !== (wP = null === (IP = AP.f[PP(JP + jP, RP + vP, fP + yP)]) || void 0 === IP ? void 0 : IP.name) && void 0 !== wP ? wP : "",
          pP = DP(zP);
        return pP ? pP.Tv === sP && pP.full : (null !== (gP = function(PP) {
          var JP;
          return null !== (JP = TP.get(PP)) && void 0 !== JP ? JP : null
        }(zP)) && void 0 !== gP ? gP : 0) > 0
      }))
    }
    class aP {
      constructor() {
        this.reshapeOffsets = pP
      }
      handles(PP) {
        return null !== ZP(PP)
      }
      affects(PP) {
        var JP, RP;
        return yP.has(null !== (JP = null === (RP = AP.f[PP]) || void 0 === RP ? void 0 : RP.meta.rootName) && void 0 !== JP ? JP : "")
      }
      placedBy(PP) {
        var JP;
        return (null === (JP = AP.f[PP]) || void 0 === JP ? void 0 : JP.meta.rootName) === sP.e ? sP.g : null
      }
      shape(PP, JP, RP, fP, GP, wP) {
        var IP, gP, jP;
        const vP = null !== (IP = null === (gP = AP.f[GP]) || void 0 === gP ? void 0 : gP.name) && void 0 !== IP ? IP : "",
          yP = wP || vP !== sP.g ? null !== (jP = (0, SP.M)(vP)) && void 0 !== jP ? jP : "water" : function(PP, JP, RP, AP) {
            return pP.some(((fP, sP) => {
              let [GP, wP, IP] = fP;
              const gP = LP(PP(JP + GP, RP + wP, AP + IP), "cryo");
              return null !== gP && "port" !== gP.kind && (0, SP.Q)(lP, gP, xP[sP])
            })) ? "cryo" : "water"
          }(PP, JP, RP, fP),
          zP = function(PP, JP, RP, AP) {
            let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              sP = 0;
            return pP.forEach(((GP, wP) => {
              let [IP, gP, jP] = GP;
              const vP = LP(PP(JP + IP, RP + gP, AP + jP), fP);
              vP && (0, SP.Q)(lP, vP, xP[wP]) && (sP |= 1 << wP)
            })), sP
          }(PP, JP, RP, fP, yP),
          HP = wP ? function(PP) {
            var JP;
            return !0 === (null === (JP = DP(PP)) || void 0 === JP ? void 0 : JP.full)
          }(vP) : hP(PP, JP, RP, fP, yP, zP);
        return (0, AP.h)((0, sP.q)(yP, zP, HP))
      }
    }
  },
  40778: (PP, JP, RP) => {
    function AP(PP, JP) {
      return null === PP || null === JP ? PP === JP : PP[0] === JP[0] && PP[1] === JP[1] && PP[2] === JP[2]
    }

    function fP(PP) {
      return [PP[0] + .5, PP[1] + .5, PP[2] + .5]
    }
    RP.d(JP, {
      d: () => fP,
      e: () => AP
    })
  },
  42110: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      e: () => sP
    });
    const AP = ["Chest", "Loot Chest", "Moonstone Chest"],
      fP = [{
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

    function sP(PP) {
      return fP.find((JP => JP.exactMatch ? PP === JP.name : PP.includes(JP.name)))
    }
  },
  40815: (PP, JP, RP) => {
    function AP(PP) {
      return PP.includes("Leaf Bed")
    }

    function fP(PP) {
      return / Bed(?: Head)?(?:\||$)/.test(PP) && !AP(PP)
    }

    function sP(PP) {
      return PP.includes(" Strongbed")
    }

    function SP(PP) {
      return AP(PP) || fP(PP) || sP(PP)
    }
    RP.d(JP, {
      d: () => SP,
      g: () => AP,
      h: () => sP,
      j: () => fP
    })
  },
  40810: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP
    });
    var AP = RP(40815),
      fP = RP(11649);
    const sP = [],
      SP = [],
      GP = [],
      lP = [];
    for (const IP of Object.keys(fP.k))(0, AP.g)(IP) ? sP.push(IP) : (0, AP.j)(IP) && SP.push(IP), (0, AP.h)(IP) && GP.push(IP), (IP.includes(" Bed Head") || IP.includes(" Strongbed Head")) && lP.push(IP);
    const wP = {
      leafBeds: sP,
      woolBeds: SP,
      strongBeds: GP,
      beds: [...sP, ...SP, ...GP],
      bedHeads: lP,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42520: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);