export const id = 615;
export const ids = [615];
export const modules = {
  54157: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CharacterPreview: () => kC
    });
    var oC = lC(81),
      aC = lC(4038),
      PC = lC(1370),
      AC = lC(3766),
      KC = lC(35897),
      LC = lC(5157),
      vC = lC(1431);
    let bC = null;
    const cC = [],
      hC = .6 * Math.PI,
      kC = (0, oC.memo)((0, oC.forwardRef)((function(CC, DC) {
        let {
          onReady: lC,
          onDrawn: kC,
          onSetupFailed: QC,
          owner: rC = "other",
          framing: yC = "player",
          forcedCosmetics: iC,
          cA: XC,
          emotePlaySeq: RC,
          turntableFromYaw: EC = null,
          nametag: xC
        } = CC;
        const nC = (0, oC.useRef)(null),
          {
            width: wC,
            height: uC
          } = (0, aC.e)(nC),
          jC = (0, oC.useRef)({
            width: wC,
            height: uC
          });
        jC.current = {
          width: wC,
          height: uC
        };
        const SC = (0, oC.useRef)(null),
          BC = (0, oC.useRef)({}),
          sC = (0, oC.useRef)({}),
          [ZC, UC] = (0, oC.useState)(!1),
          TC = (0, oC.useRef)(lC);
        TC.current = lC;
        const dC = (0, oC.useRef)(kC);
        dC.current = kC;
        const MC = (0, oC.useRef)(QC);
        MC.current = QC;
        const IC = (0, oC.useRef)(null),
          eC = (0, oC.useRef)(!1),
          qC = (0, oC.useRef)(xC);
        qC.current = xC;
        const tC = (0, oC.useRef)(!0),
          FC = (0, oC.useRef)(!1),
          JC = (0, oC.useCallback)((() => {
            const CC = SC.current;
            if (!CC || !dC.current || eC.current || !FC.current) return;
            const DC = {};
            IC.current = DC, queueMicrotask((() => {
              if (IC.current !== DC) return;
              const lC = Promise.all(PC.v.map((DC => CC.untilDrawn(DC)))).then((() => !0), (CC => (console.error("Failed to draw the character preview", CC), !1))),
                oC = new Promise((CC => {
                  setTimeout((() => {
                    CC(!1)
                  }), 1e4)
                }));
              Promise.race([lC, oC]).then((lC => {
                const oC = dC.current;
                SC.current === CC && IC.current === DC && !eC.current && oC && (eC.current = !0, oC(lC))
              }))
            }))
          }), []);
        return (0, oC.useImperativeHandle)(DC, (() => {
          const CC = (CC, DC) => {
            var lC;
            (BC.current[CC] = DC, null !== iC && void 0 !== iC && iC[CC]) || (null === (lC = SC.current) || void 0 === lC || lC.setCosmetic(CC, DC), JC())
          };
          return {
            updateCosmetic: CC,
            setAllCosmetics(DC) {
              for (const oC of PC.v) {
                var lC;
                CC(oC, null !== (lC = DC[oC]) && void 0 !== lC ? lC : (0, AC.e)(oC))
              }
            },
            isReady() {
              var CC, DC;
              return null !== (CC = null === (DC = SC.current) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
            },
            resetCamera() {
              var CC;
              null === (CC = SC.current) || void 0 === CC || CC.resetCamera()
            },
            setOrbit(CC) {
              var DC;
              null === (DC = SC.current) || void 0 === DC || DC.setOrbit(CC)
            },
            turnCamera(CC) {
              var DC;
              const lC = KC.e[yC];
              null === (DC = SC.current) || void 0 === DC || DC.setOrbit({
                ...lC,
                yaw: lC.yaw + CC
              })
            },
            async ensureReadyForCapture(CC) {
              var DC;
              await (null === (DC = SC.current) || void 0 === DC ? void 0 : DC.untilDrawn(CC))
            },
            getDevTools() {
              var CC;
              return null !== (CC = SC.current) && void 0 !== CC && CC.isReady() ? SC.current.dev : null
            },
            setNametagShown(CC) {
              var DC, lC;
              tC.current = CC, null === (DC = SC.current) || void 0 === DC || DC.setNametag(CC && null !== (lC = qC.current) && void 0 !== lC ? lC : null)
            }
          }
        }), [iC, yC, JC]), (0, oC.useEffect)((() => {
          const CC = LC.d.register(rC);
          let DC = !0;
          const lC = CC => {
            const lC = SC.current,
              oC = KC.i.openCharacter(nC.current, yC);
            if (SC.current = oC, bC = oC, lC) {
              lC.close();
              const {
                width: CC,
                height: DC
              } = jC.current;
              CC > 0 && DC > 0 && oC.resize(CC, DC)
            }
            sC.current = {}, UC(!1), oC.ready.then((() => {
              if (DC && SC.current === oC)
                if (UC(!0), CC) {
                  oC.resetCamera();
                  for (const CC of PC.v) {
                    var lC;
                    oC.setCosmetic(CC, null !== (lC = BC.current[CC]) && void 0 !== lC ? lC : (0, AC.e)(CC))
                  }
                } else TC.current()
            })).catch((CC => {
              var lC;
              (console.error("Failed to set up the character preview", CC), DC && SC.current === oC) && (null === (lC = MC.current) || void 0 === lC || lC.call(MC))
            }))
          };
          lC(!1);
          const oC = {
            reopen: () => {
              lC(!0)
            }
          };
          return cC.push(oC), () => {
            DC = !1, CC();
            const lC = SC.current;
            bC === lC && (lC.resetCamera(), bC = null), lC.close(), SC.current = null;
            const aC = cC.indexOf(oC);
            if (cC.splice(aC, 1), aC === cC.length && aC > 0) {
              const CC = cC[aC - 1];
              queueMicrotask((() => {
                cC.at(-1) === CC && null === bC && KC.i.sharesCharacter() && CC.reopen()
              }))
            }
          }
        }), []), (0, oC.useEffect)((() => {
          wC <= 0 || uC <= 0 || SC.current.resize(wC, uC)
        }), [wC, uC]), (0, oC.useEffect)((() => {
          if (!ZC) return;
          const CC = sC.current;
          for (const DC of PC.v) {
            const lC = null === iC || void 0 === iC ? void 0 : iC[DC],
              oC = CC[DC];
            lC && lC !== oC ? SC.current.setCosmetic(DC, lC) : !lC && oC && BC.current[DC] && SC.current.setCosmetic(DC, BC.current[DC])
          }
          sC.current = {
            ...iC
          }, FC.current = !0, JC()
        }), [iC, ZC, JC]), (0, oC.useEffect)((() => {
          ZC && SC.current.playEmote(null !== XC && void 0 !== XC ? XC : null)
        }), [XC, RC, ZC]), (0, oC.useEffect)((() => {
          ZC && tC.current && SC.current.setNametag(null !== xC && void 0 !== xC ? xC : null)
        }), [xC, ZC]), (0, oC.useEffect)((() => {
          if (!ZC || null === EC) return;
          const CC = SC.current,
            {
              pitch: DC,
              radius: lC
            } = KC.e[yC];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return CC.setOrbit({
            yaw: EC + hC,
            pitch: DC,
            radius: lC
          }), () => {
            bC === CC && CC.resetCamera()
          };
          const oC = performance.now();
          let aC = 0;
          const PC = AC => {
            SC.current === CC && (CC.setOrbit({
              yaw: EC + (AC - oC) / 6e3 * 2 * Math.PI,
              pitch: DC,
              radius: lC
            }), aC = requestAnimationFrame(PC))
          };
          return aC = requestAnimationFrame(PC), () => {
            cancelAnimationFrame(aC), bC === CC && CC.resetCamera()
          }
        }), [ZC, EC]), (0, vC.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: nC
        })
      })))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);