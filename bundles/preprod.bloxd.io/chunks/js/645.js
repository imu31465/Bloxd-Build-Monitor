export const id = 645;
export const ids = [645];
export const modules = {
  56e3: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CharacterPreview: () => XI
    });
    var WI = sI(73),
      QI = sI(4472),
      TI = sI(1511),
      eI = sI(4055),
      gI = sI(36667),
      MI = sI(4387),
      OI = sI(5038),
      lI = sI(1611),
      AI = sI(1575);

    function cI(II, RI, sI) {
      let {
        framing: WI,
        owner: QI
      } = sI;
      try {
        (0, lI.logClientErrorFromEveryPage)(RI, {
          site: "characterPreview",
          step: II,
          framing: WI,
          owner: QI,
          client: gI.i.client()
        })
      } catch (TI) {
        console.warn("Failed to log the character preview's failure", TI)
      }
    }
    let zI = null;
    const JI = [],
      qI = .6 * Math.PI,
      XI = (0, WI.memo)((0, WI.forwardRef)((function(II, RI) {
        let {
          onReady: sI,
          onDrawn: lI,
          onSetupFailed: XI,
          owner: wI = "other",
          framing: EI = "player",
          forcedCosmetics: kI,
          rl: bI,
          emotePlaySeq: xI,
          turntableFromYaw: SI = null,
          nametag: HI
        } = II;
        const pI = (0, WI.useRef)(null),
          {
            width: vI,
            height: KI
          } = (0, QI.b)(pI),
          rI = (0, WI.useRef)({
            width: vI,
            height: KI
          });
        rI.current = {
          width: vI,
          height: KI
        };
        const dI = (0, WI.useRef)(null),
          jI = (0, WI.useRef)({}),
          nI = (0, WI.useRef)({}),
          [ZI, LI] = (0, WI.useState)(!1),
          CI = (0, WI.useRef)(sI);
        CI.current = sI;
        const FI = (0, WI.useRef)(lI);
        FI.current = lI;
        const iI = (0, WI.useRef)(XI);
        iI.current = XI;
        const mI = (0, WI.useRef)(null),
          VI = (0, WI.useRef)(!1),
          DI = (0, WI.useRef)(HI);
        DI.current = HI;
        const BI = (0, WI.useRef)(!0),
          tI = (0, WI.useRef)(!1),
          fI = (0, WI.useRef)({
            framing: EI,
            owner: wI
          }),
          YI = (0, WI.useCallback)((() => {
            const II = dI.current;
            if (!II || !FI.current || VI.current || !tI.current) return;
            const RI = {};
            mI.current = RI, queueMicrotask((() => {
              if (mI.current !== RI) return;
              const sI = Promise.all(TI.s.map((RI => II.untilDrawn(RI)))).then((() => !0), (RI => (console.error("Failed to draw the character preview", RI), dI.current === II && II.isReady() && cI("draw", RI, fI.current), !1))),
                WI = new Promise((II => {
                  setTimeout((() => {
                    II(!1)
                  }), 1e4)
                }));
              Promise.race([sI, WI]).then((sI => {
                const WI = FI.current;
                dI.current === II && mI.current === RI && !VI.current && WI && (VI.current = !0, WI(sI))
              }))
            }))
          }), []);
        return (0, WI.useImperativeHandle)(RI, (() => {
          const II = (II, RI) => {
            var sI;
            (jI.current[II] = RI, null !== kI && void 0 !== kI && kI[II]) || (null === (sI = dI.current) || void 0 === sI || sI.setCosmetic(II, RI), YI())
          };
          return {
            updateCosmetic: II,
            setAllCosmetics(RI) {
              for (const WI of TI.s) {
                var sI;
                II(WI, null !== (sI = RI[WI]) && void 0 !== sI ? sI : (0, eI.c)(WI))
              }
            },
            isReady() {
              var II, RI;
              return null !== (II = null === (RI = dI.current) || void 0 === RI ? void 0 : RI.isReady()) && void 0 !== II && II
            },
            resetCamera() {
              var II;
              null === (II = dI.current) || void 0 === II || II.resetCamera()
            },
            setOrbit(II) {
              var RI;
              null === (RI = dI.current) || void 0 === RI || RI.setOrbit(II)
            },
            turnCamera(II) {
              var RI;
              const sI = gI.c[EI];
              null === (RI = dI.current) || void 0 === RI || RI.setOrbit({
                ...sI,
                yaw: sI.yaw + II
              })
            },
            async ensureReadyForCapture(II) {
              var RI;
              await (null === (RI = dI.current) || void 0 === RI ? void 0 : RI.untilDrawn(II))
            },
            getDevTools() {
              var II;
              return null !== (II = dI.current) && void 0 !== II && II.isReady() ? dI.current.dev : null
            },
            setNametagShown(II) {
              var RI, sI;
              BI.current = II, null === (RI = dI.current) || void 0 === RI || RI.setNametag(II && null !== (sI = DI.current) && void 0 !== sI ? sI : null)
            }
          }
        }), [kI, EI, YI]), (0, WI.useEffect)((() => {
          const II = MI.d.register(wI);
          let RI = !0;
          const sI = II => {
            const sI = dI.current,
              WI = gI.i.openCharacter(pI.current, EI);
            if (dI.current = WI, zI = WI, sI) {
              sI.close();
              const {
                width: II,
                height: RI
              } = rI.current;
              II > 0 && RI > 0 && WI.resize(II, RI)
            }
            nI.current = {}, LI(!1), WI.ready.then((() => {
              if (RI && dI.current === WI)
                if (LI(!0), II) {
                  WI.resetCamera();
                  for (const II of TI.s) {
                    var sI;
                    WI.setCosmetic(II, null !== (sI = jI.current[II]) && void 0 !== sI ? sI : (0, eI.c)(II))
                  }
                } else CI.current()
            })).catch((II => {
              var sI;
              (console.error("Failed to set up the character preview", II), RI && dI.current === WI) && (cI("setup", II, fI.current), null === (sI = iI.current) || void 0 === sI || sI.call(iI))
            }))
          };
          sI(!1);
          const WI = {
            reopen: () => {
              sI(!0)
            }
          };
          return JI.push(WI), () => {
            RI = !1, II();
            const sI = dI.current;
            zI === sI && (sI.resetCamera(), zI = null), sI.close(), dI.current = null;
            const QI = JI.indexOf(WI);
            if (JI.splice(QI, 1), QI === JI.length && QI > 0) {
              const II = JI[QI - 1];
              queueMicrotask((() => {
                JI.at(-1) === II && null === zI && gI.i.sharesCharacter() && II.reopen()
              }))
            }
          }
        }), []), (0, WI.useEffect)((() => {
          vI <= 0 || KI <= 0 || dI.current.resize(vI, KI)
        }), [vI, KI]), (0, WI.useEffect)((() => {
          if (!ZI) return;
          const II = nI.current;
          for (const RI of TI.s) {
            const sI = null === kI || void 0 === kI ? void 0 : kI[RI],
              WI = II[RI];
            sI && sI !== WI ? dI.current.setCosmetic(RI, sI) : !sI && WI && jI.current[RI] && dI.current.setCosmetic(RI, jI.current[RI])
          }
          nI.current = {
            ...kI
          }, tI.current = !0, YI()
        }), [kI, ZI, YI]), (0, WI.useEffect)((() => {
          ZI && dI.current.playEmote(null !== bI && void 0 !== bI ? bI : null)
        }), [bI, xI, ZI]), (0, WI.useEffect)((() => {
          ZI && BI.current && dI.current.setNametag(null !== HI && void 0 !== HI ? HI : null)
        }), [HI, ZI]), (0, WI.useEffect)((() => {
          if (!ZI || null === SI) return;
          const II = dI.current,
            {
              pitch: RI,
              radius: sI
            } = gI.c[EI];
          if ((0, OI.e)()) return II.setOrbit({
            yaw: SI + qI,
            pitch: RI,
            radius: sI
          }), () => {
            zI === II && II.resetCamera()
          };
          const WI = performance.now();
          let QI = 0;
          const TI = eI => {
            dI.current === II && (II.setOrbit({
              yaw: SI + (eI - WI) / 6e3 * 2 * Math.PI,
              pitch: RI,
              radius: sI
            }), QI = requestAnimationFrame(TI))
          };
          return QI = requestAnimationFrame(TI), () => {
            cancelAnimationFrame(QI), zI === II && II.resetCamera()
          }
        }), [ZI, SI]), (0, AI.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: pI
        })
      })))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);