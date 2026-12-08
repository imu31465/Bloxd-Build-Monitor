export const id = 22;
export const ids = [22];
export const modules = {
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
  40511: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => fP,
      g: () => sP
    });
    var AP = RP(71);

    function fP(PP) {
      return GP(PP, lP)
    }

    function sP(PP) {
      return GP(PP, wP)
    }

    function SP(PP) {
      return `${Math.floor(PP/60)}:${String(PP%60).padStart(2,"0")}`
    }

    function GP(PP, JP) {
      const [, RP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (0 === PP) return;
        const AP = window.setInterval((() => {
          const AP = JP(PP);
          RP((JP => (null === JP || void 0 === JP ? void 0 : JP.endsAt) === PP && JP.value === AP ? JP : {
            endsAt: PP,
            value: AP
          }))
        }), 250);
        return () => {
          window.clearInterval(AP)
        }
      }), [PP, JP]), JP(PP)
    }

    function lP(PP) {
      return (PP - performance.now()) / 1e3
    }

    function wP(PP) {
      return Math.max(0, Math.ceil(lP(PP)))
    }
  },
  40554: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    const AP = [{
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

    function fP(PP, JP, RP) {
      const fP = Math.abs(PP - JP),
        sP = Date.now() - RP;
      for (const SP of AP)
        if (PP < SP.maxDist) return fP >= SP.hardUpdateDist || sP > SP.timeBetweenSoftChecks && fP >= SP.softUpdateDist;
      return !1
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
  42423: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      f: () => GP
    });
    var AP = RP(457),
      fP = RP(37124),
      sP = RP(5441);

    function SP(PP) {
      const JP = (0, sP.b)(PP);
      return (0, AP.gc)(PP, void 0 === JP ? void 0 : (0, fP.displayNameOf)(JP))
    }

    function GP(PP, JP) {
      return PP(SP(JP))
    }
  },
  42428: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => GP,
      h: () => SP
    });
    var AP = RP(1227);
    const fP = "(max-height: 420px), (max-width: 650px)";

    function sP() {
      return (0, AP.d)(fP)
    }

    function SP(PP) {
      return (0, AP.i)(fP, PP)
    }

    function GP() {
      return (0, AP.g)(fP)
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
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);