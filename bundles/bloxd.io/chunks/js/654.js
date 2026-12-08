export const id = 654;
export const ids = [654];
export const modules = {
  57170: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CharacterPreview: () => xP
    });
    var AP = RP(71),
      fP = RP(4940),
      sP = RP(795),
      SP = RP(4154),
      GP = RP(37190),
      lP = RP(37184),
      wP = RP(4890),
      IP = RP(4500),
      gP = RP(1556),
      jP = RP(1536);

    function vP(PP, JP, RP) {
      let {
        framing: AP,
        owner: fP
      } = RP;
      try {
        (0, gP.logClientErrorFromEveryPage)(JP, {
          site: "characterPreview",
          step: PP,
          framing: AP,
          owner: fP,
          client: lP.i.client()
        })
      } catch (sP) {
        console.warn("Failed to log the character preview's failure", sP)
      }
    }
    let yP = null;
    const zP = [],
      pP = .6 * Math.PI,
      xP = (0, AP.memo)((0, AP.forwardRef)((function(PP, JP) {
        let {
          onReady: RP,
          onDrawn: gP,
          onSetupFailed: xP,
          owner: LP = "other",
          framing: HP = "player",
          forcedCosmetics: ZP,
          JG: nP,
          emotePlaySeq: DP,
          turntableFromYaw: TP = null,
          nametag: hP
        } = PP;
        const aP = (0, AP.useRef)(null),
          {
            width: YP,
            height: iP
          } = (0, fP.b)(aP),
          WP = (0, AP.useRef)({
            width: YP,
            height: iP
          });
        WP.current = {
          width: YP,
          height: iP
        };
        const mP = (0, AP.useRef)(null),
          OP = (0, AP.useRef)({}),
          rP = (0, AP.useRef)({}),
          [XP, oP] = (0, AP.useState)(!1),
          NP = (0, AP.useRef)(RP);
        NP.current = RP;
        const cP = (0, AP.useRef)(gP);
        cP.current = gP;
        const FP = (0, AP.useRef)(xP);
        FP.current = xP;
        const kP = (0, AP.useRef)(null),
          qP = (0, AP.useRef)(!1),
          eP = (0, AP.useRef)(hP);
        eP.current = hP;
        const dP = (0, AP.useRef)(0),
          KP = (0, AP.useRef)(!1),
          BP = (0, AP.useRef)({
            framing: HP,
            owner: LP
          }),
          QP = (0, AP.useCallback)((() => {
            const PP = mP.current;
            if (!PP || !cP.current || qP.current || !KP.current) return;
            const JP = {};
            kP.current = JP, queueMicrotask((() => {
              if (kP.current !== JP) return;
              const RP = Promise.all(sP.p.map((JP => PP.untilDrawn(JP)))).then((() => !0), (JP => (console.error("Failed to draw the character preview", JP), mP.current === PP && PP.isReady() && vP("draw", JP, BP.current), !1))),
                AP = new Promise((PP => {
                  setTimeout((() => {
                    PP(!1)
                  }), 1e4)
                }));
              Promise.race([RP, AP]).then((RP => {
                const AP = cP.current;
                mP.current === PP && kP.current === JP && !qP.current && AP && (qP.current = !0, AP(RP))
              }))
            }))
          }), []);
        return (0, AP.useImperativeHandle)(JP, (() => {
          const PP = (PP, JP) => {
            var RP;
            (OP.current[PP] = JP, null !== ZP && void 0 !== ZP && ZP[PP]) || (null === (RP = mP.current) || void 0 === RP || RP.setCosmetic(PP, JP), QP())
          };
          return {
            updateCosmetic: PP,
            setAllCosmetics(JP) {
              for (const AP of sP.p) {
                var RP;
                PP(AP, null !== (RP = JP[AP]) && void 0 !== RP ? RP : (0, SP.b)(AP))
              }
            },
            isReady() {
              var PP, JP;
              return null !== (PP = null === (JP = mP.current) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
            },
            resetCamera() {
              var PP;
              null === (PP = mP.current) || void 0 === PP || PP.resetCamera()
            },
            setOrbit(PP) {
              var JP;
              null === (JP = mP.current) || void 0 === JP || JP.setOrbit(PP)
            },
            turnCamera(PP) {
              var JP;
              const RP = GP.d[HP];
              null === (JP = mP.current) || void 0 === JP || JP.setOrbit({
                ...RP,
                yaw: RP.yaw + PP
              })
            },
            async ensureReadyForCapture(PP) {
              var JP;
              await (null === (JP = mP.current) || void 0 === JP ? void 0 : JP.untilDrawn(PP))
            },
            getDevTools() {
              var PP;
              return null !== (PP = mP.current) && void 0 !== PP && PP.isReady() ? mP.current.dev : null
            },
            hideNametag() {
              var PP;
              return dP.current++, null === (PP = mP.current) || void 0 === PP || PP.setNametag(null), () => {
                var PP, JP;
                (dP.current--, 0 === dP.current) && (null === (PP = mP.current) || void 0 === PP || PP.setNametag(null !== (JP = eP.current) && void 0 !== JP ? JP : null))
              }
            }
          }
        }), [ZP, HP, QP]), (0, AP.useEffect)((() => {
          const PP = wP.d.register(LP);
          let JP = !0;
          const RP = PP => {
            const RP = mP.current,
              AP = lP.i.openCharacter(aP.current, HP);
            if (mP.current = AP, yP = AP, RP) {
              RP.close();
              const {
                width: PP,
                height: JP
              } = WP.current;
              PP > 0 && JP > 0 && AP.resize(PP, JP)
            }
            rP.current = {}, oP(!1), AP.ready.then((() => {
              if (JP && mP.current === AP)
                if (oP(!0), PP) {
                  AP.resetCamera();
                  for (const PP of sP.p) {
                    var RP;
                    AP.setCosmetic(PP, null !== (RP = OP.current[PP]) && void 0 !== RP ? RP : (0, SP.b)(PP))
                  }
                } else NP.current()
            })).catch((PP => {
              var RP;
              (console.error("Failed to set up the character preview", PP), JP && mP.current === AP) && (vP("setup", PP, BP.current), null === (RP = FP.current) || void 0 === RP || RP.call(FP))
            }))
          };
          RP(!1);
          const AP = {
            reopen: () => {
              RP(!0)
            }
          };
          return zP.push(AP), () => {
            JP = !1, PP();
            const RP = mP.current;
            yP === RP && (RP.resetCamera(), yP = null), RP.close(), mP.current = null;
            const fP = zP.indexOf(AP);
            if (zP.splice(fP, 1), fP === zP.length && fP > 0) {
              const PP = zP[fP - 1];
              queueMicrotask((() => {
                zP.at(-1) === PP && null === yP && lP.i.sharesCharacter() && PP.reopen()
              }))
            }
          }
        }), []), (0, AP.useEffect)((() => {
          YP <= 0 || iP <= 0 || mP.current.resize(YP, iP)
        }), [YP, iP]), (0, AP.useEffect)((() => {
          if (!XP) return;
          const PP = rP.current;
          for (const JP of sP.p) {
            const RP = null === ZP || void 0 === ZP ? void 0 : ZP[JP],
              AP = PP[JP];
            RP && RP !== AP ? mP.current.setCosmetic(JP, RP) : !RP && AP && OP.current[JP] && mP.current.setCosmetic(JP, OP.current[JP])
          }
          rP.current = {
            ...ZP
          }, KP.current = !0, QP()
        }), [ZP, XP, QP]), (0, AP.useEffect)((() => {
          XP && mP.current.playEmote(null !== nP && void 0 !== nP ? nP : null)
        }), [nP, DP, XP]), (0, AP.useEffect)((() => {
          XP && 0 === dP.current && mP.current.setNametag(null !== hP && void 0 !== hP ? hP : null)
        }), [hP, XP]), (0, AP.useEffect)((() => {
          if (!XP || null === TP) return;
          const PP = mP.current,
            {
              pitch: JP,
              radius: RP
            } = GP.d[HP];
          if ((0, IP.b)()) return PP.setOrbit({
            yaw: TP + pP,
            pitch: JP,
            radius: RP
          }), () => {
            yP === PP && PP.resetCamera()
          };
          const AP = performance.now();
          let fP = 0;
          const sP = SP => {
            mP.current === PP && (PP.setOrbit({
              yaw: TP + (SP - AP) / 6e3 * 2 * Math.PI,
              pitch: JP,
              radius: RP
            }), fP = requestAnimationFrame(sP))
          };
          return fP = requestAnimationFrame(sP), () => {
            cancelAnimationFrame(fP), yP === PP && PP.resetCamera()
          }
        }), [XP, TP]), (0, jP.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: aP
        })
      })))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);