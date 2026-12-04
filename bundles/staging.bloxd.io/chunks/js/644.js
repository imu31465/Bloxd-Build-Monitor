export const id = 644;
export const ids = [644];
export const modules = {
  55878: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CharacterPreview: () => BF
    });
    var KF = IF(83),
      sF = IF(4390),
      AF = IF(771),
      uF = IF(3961),
      iF = IF(36535),
      bF = IF(4303),
      oF = IF(4913),
      rF = IF(1516),
      GF = IF(1490);

    function kF(FF, cF, IF) {
      let {
        framing: KF,
        owner: sF
      } = IF;
      try {
        (0, rF.logClientErrorFromEveryPage)(cF, {
          site: "characterPreview",
          step: FF,
          framing: KF,
          owner: sF,
          client: iF.i.client()
        })
      } catch (AF) {
        console.warn("Failed to log the character preview's failure", AF)
      }
    }
    let QF = null;
    const YF = [],
      zF = .6 * Math.PI,
      BF = (0, KF.memo)((0, KF.forwardRef)((function(FF, cF) {
        let {
          onReady: IF,
          onDrawn: rF,
          onSetupFailed: BF,
          owner: JF = "other",
          framing: SF = "player",
          forcedCosmetics: VF,
          Mi: tF,
          emotePlaySeq: RF,
          turntableFromYaw: pF = null,
          nametag: fF
        } = FF;
        const MF = (0, KF.useRef)(null),
          {
            width: eF,
            height: DF
          } = (0, sF.b)(MF),
          LF = (0, KF.useRef)({
            width: eF,
            height: DF
          });
        LF.current = {
          width: eF,
          height: DF
        };
        const CF = (0, KF.useRef)(null),
          xF = (0, KF.useRef)({}),
          aF = (0, KF.useRef)({}),
          [qF, PF] = (0, KF.useState)(!1),
          TF = (0, KF.useRef)(IF);
        TF.current = IF;
        const dF = (0, KF.useRef)(rF);
        dF.current = rF;
        const XF = (0, KF.useRef)(BF);
        XF.current = BF;
        const yF = (0, KF.useRef)(null),
          lF = (0, KF.useRef)(!1),
          HF = (0, KF.useRef)(fF);
        HF.current = fF;
        const OF = (0, KF.useRef)(!0),
          UF = (0, KF.useRef)(!1),
          hF = (0, KF.useRef)({
            framing: SF,
            owner: JF
          }),
          mF = (0, KF.useCallback)((() => {
            const FF = CF.current;
            if (!FF || !dF.current || lF.current || !UF.current) return;
            const cF = {};
            yF.current = cF, queueMicrotask((() => {
              if (yF.current !== cF) return;
              const IF = Promise.all(AF.w.map((cF => FF.untilDrawn(cF)))).then((() => !0), (cF => (console.error("Failed to draw the character preview", cF), CF.current === FF && FF.isReady() && kF("draw", cF, hF.current), !1))),
                KF = new Promise((FF => {
                  setTimeout((() => {
                    FF(!1)
                  }), 1e4)
                }));
              Promise.race([IF, KF]).then((IF => {
                const KF = dF.current;
                CF.current === FF && yF.current === cF && !lF.current && KF && (lF.current = !0, KF(IF))
              }))
            }))
          }), []);
        return (0, KF.useImperativeHandle)(cF, (() => {
          const FF = (FF, cF) => {
            var IF;
            (xF.current[FF] = cF, null !== VF && void 0 !== VF && VF[FF]) || (null === (IF = CF.current) || void 0 === IF || IF.setCosmetic(FF, cF), mF())
          };
          return {
            updateCosmetic: FF,
            setAllCosmetics(cF) {
              for (const KF of AF.w) {
                var IF;
                FF(KF, null !== (IF = cF[KF]) && void 0 !== IF ? IF : (0, uF.d)(KF))
              }
            },
            isReady() {
              var FF, cF;
              return null !== (FF = null === (cF = CF.current) || void 0 === cF ? void 0 : cF.isReady()) && void 0 !== FF && FF
            },
            resetCamera() {
              var FF;
              null === (FF = CF.current) || void 0 === FF || FF.resetCamera()
            },
            setOrbit(FF) {
              var cF;
              null === (cF = CF.current) || void 0 === cF || cF.setOrbit(FF)
            },
            turnCamera(FF) {
              var cF;
              const IF = iF.e[SF];
              null === (cF = CF.current) || void 0 === cF || cF.setOrbit({
                ...IF,
                yaw: IF.yaw + FF
              })
            },
            async ensureReadyForCapture(FF) {
              var cF;
              await (null === (cF = CF.current) || void 0 === cF ? void 0 : cF.untilDrawn(FF))
            },
            getDevTools() {
              var FF;
              return null !== (FF = CF.current) && void 0 !== FF && FF.isReady() ? CF.current.dev : null
            },
            setNametagShown(FF) {
              var cF, IF;
              OF.current = FF, null === (cF = CF.current) || void 0 === cF || cF.setNametag(FF && null !== (IF = HF.current) && void 0 !== IF ? IF : null)
            }
          }
        }), [VF, SF, mF]), (0, KF.useEffect)((() => {
          const FF = bF.b.register(JF);
          let cF = !0;
          const IF = FF => {
            const IF = CF.current,
              KF = iF.i.openCharacter(MF.current, SF);
            if (CF.current = KF, QF = KF, IF) {
              IF.close();
              const {
                width: FF,
                height: cF
              } = LF.current;
              FF > 0 && cF > 0 && KF.resize(FF, cF)
            }
            aF.current = {}, PF(!1), KF.ready.then((() => {
              if (cF && CF.current === KF)
                if (PF(!0), FF) {
                  KF.resetCamera();
                  for (const FF of AF.w) {
                    var IF;
                    KF.setCosmetic(FF, null !== (IF = xF.current[FF]) && void 0 !== IF ? IF : (0, uF.d)(FF))
                  }
                } else TF.current()
            })).catch((FF => {
              var IF;
              (console.error("Failed to set up the character preview", FF), cF && CF.current === KF) && (kF("setup", FF, hF.current), null === (IF = XF.current) || void 0 === IF || IF.call(XF))
            }))
          };
          IF(!1);
          const KF = {
            reopen: () => {
              IF(!0)
            }
          };
          return YF.push(KF), () => {
            cF = !1, FF();
            const IF = CF.current;
            QF === IF && (IF.resetCamera(), QF = null), IF.close(), CF.current = null;
            const sF = YF.indexOf(KF);
            if (YF.splice(sF, 1), sF === YF.length && sF > 0) {
              const FF = YF[sF - 1];
              queueMicrotask((() => {
                YF.at(-1) === FF && null === QF && iF.i.sharesCharacter() && FF.reopen()
              }))
            }
          }
        }), []), (0, KF.useEffect)((() => {
          eF <= 0 || DF <= 0 || CF.current.resize(eF, DF)
        }), [eF, DF]), (0, KF.useEffect)((() => {
          if (!qF) return;
          const FF = aF.current;
          for (const cF of AF.w) {
            const IF = null === VF || void 0 === VF ? void 0 : VF[cF],
              KF = FF[cF];
            IF && IF !== KF ? CF.current.setCosmetic(cF, IF) : !IF && KF && xF.current[cF] && CF.current.setCosmetic(cF, xF.current[cF])
          }
          aF.current = {
            ...VF
          }, UF.current = !0, mF()
        }), [VF, qF, mF]), (0, KF.useEffect)((() => {
          qF && CF.current.playEmote(null !== tF && void 0 !== tF ? tF : null)
        }), [tF, RF, qF]), (0, KF.useEffect)((() => {
          qF && OF.current && CF.current.setNametag(null !== fF && void 0 !== fF ? fF : null)
        }), [fF, qF]), (0, KF.useEffect)((() => {
          if (!qF || null === pF) return;
          const FF = CF.current,
            {
              pitch: cF,
              radius: IF
            } = iF.e[SF];
          if ((0, oF.b)()) return FF.setOrbit({
            yaw: pF + zF,
            pitch: cF,
            radius: IF
          }), () => {
            QF === FF && FF.resetCamera()
          };
          const KF = performance.now();
          let sF = 0;
          const AF = uF => {
            CF.current === FF && (FF.setOrbit({
              yaw: pF + (uF - KF) / 6e3 * 2 * Math.PI,
              pitch: cF,
              radius: IF
            }), sF = requestAnimationFrame(AF))
          };
          return sF = requestAnimationFrame(AF), () => {
            cancelAnimationFrame(sF), QF === FF && FF.resetCamera()
          }
        }), [qF, pF]), (0, GF.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: MF
        })
      })))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);