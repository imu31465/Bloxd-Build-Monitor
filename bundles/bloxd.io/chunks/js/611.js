export const id = 611;
export const ids = [611];
export const modules = {
  45428: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CharacterPreview: () => RJ
    });
    var eJ = cJ(45),
      sJ = cJ(3940),
      nJ = cJ(1266),
      WJ = cJ(3696),
      PJ = cJ(35509),
      xJ = cJ(4940),
      FJ = cJ(1317);
    let iJ = null;
    const hJ = [],
      SJ = .6 * Math.PI,
      RJ = (0, eJ.memo)((0, eJ.forwardRef)((function(JJ, ZJ) {
        let {
          onReady: cJ,
          onDrawn: RJ,
          onSetupFailed: CJ,
          owner: tJ = "other",
          framing: gJ = "player",
          forcedCosmetics: pJ,
          LP: qJ,
          emotePlaySeq: jJ,
          turntableFromYaw: IJ = null,
          nametag: wJ
        } = JJ;
        const LJ = (0, eJ.useRef)(null),
          {
            width: AJ,
            height: bJ
          } = (0, sJ.b)(LJ),
          EJ = (0, eJ.useRef)({
            width: AJ,
            height: bJ
          });
        EJ.current = {
          width: AJ,
          height: bJ
        };
        const HJ = (0, eJ.useRef)(null),
          aJ = (0, eJ.useRef)({}),
          vJ = (0, eJ.useRef)({}),
          [zJ, QJ] = (0, eJ.useState)(!1),
          VJ = (0, eJ.useRef)(cJ);
        VJ.current = cJ;
        const GJ = (0, eJ.useRef)(RJ);
        GJ.current = RJ;
        const kJ = (0, eJ.useRef)(CJ);
        kJ.current = CJ;
        const dJ = (0, eJ.useRef)(null),
          MJ = (0, eJ.useRef)(!1),
          YJ = (0, eJ.useRef)(wJ);
        YJ.current = wJ;
        const uJ = (0, eJ.useRef)(!0),
          OJ = (0, eJ.useRef)(!1),
          KJ = (0, eJ.useCallback)((() => {
            const JJ = HJ.current;
            if (!JJ || !GJ.current || MJ.current || !OJ.current) return;
            const ZJ = {};
            dJ.current = ZJ, queueMicrotask((() => {
              if (dJ.current !== ZJ) return;
              const cJ = Promise.all(nJ.p.map((ZJ => JJ.untilDrawn(ZJ)))).then((() => !0), (JJ => (console.error("Failed to draw the character preview", JJ), !1))),
                eJ = new Promise((JJ => {
                  setTimeout((() => {
                    JJ(!1)
                  }), 1e4)
                }));
              Promise.race([cJ, eJ]).then((cJ => {
                const eJ = GJ.current;
                HJ.current === JJ && dJ.current === ZJ && !MJ.current && eJ && (MJ.current = !0, eJ(cJ))
              }))
            }))
          }), []);
        return (0, eJ.useImperativeHandle)(ZJ, (() => {
          const JJ = (JJ, ZJ) => {
            var cJ;
            (aJ.current[JJ] = ZJ, null !== pJ && void 0 !== pJ && pJ[JJ]) || (null === (cJ = HJ.current) || void 0 === cJ || cJ.setCosmetic(JJ, ZJ), KJ())
          };
          return {
            updateCosmetic: JJ,
            setAllCosmetics(ZJ) {
              for (const eJ of nJ.p) {
                var cJ;
                JJ(eJ, null !== (cJ = ZJ[eJ]) && void 0 !== cJ ? cJ : (0, WJ.b)(eJ))
              }
            },
            isReady() {
              var JJ, ZJ;
              return null !== (JJ = null === (ZJ = HJ.current) || void 0 === ZJ ? void 0 : ZJ.isReady()) && void 0 !== JJ && JJ
            },
            resetCamera() {
              var JJ;
              null === (JJ = HJ.current) || void 0 === JJ || JJ.resetCamera()
            },
            setOrbit(JJ) {
              var ZJ;
              null === (ZJ = HJ.current) || void 0 === ZJ || ZJ.setOrbit(JJ)
            },
            turnCamera(JJ) {
              var ZJ;
              const cJ = PJ.b[gJ];
              null === (ZJ = HJ.current) || void 0 === ZJ || ZJ.setOrbit({
                ...cJ,
                yaw: cJ.yaw + JJ
              })
            },
            async ensureReadyForCapture(JJ) {
              var ZJ;
              await (null === (ZJ = HJ.current) || void 0 === ZJ ? void 0 : ZJ.untilDrawn(JJ))
            },
            getDevTools() {
              var JJ;
              return null !== (JJ = HJ.current) && void 0 !== JJ && JJ.isReady() ? HJ.current.dev : null
            },
            setNametagShown(JJ) {
              var ZJ, cJ;
              uJ.current = JJ, null === (ZJ = HJ.current) || void 0 === ZJ || ZJ.setNametag(JJ && null !== (cJ = YJ.current) && void 0 !== cJ ? cJ : null)
            }
          }
        }), [pJ, gJ, KJ]), (0, eJ.useEffect)((() => {
          const JJ = xJ.c.register(tJ);
          let ZJ = !0;
          const cJ = JJ => {
            const cJ = HJ.current,
              eJ = PJ.f.openCharacter(LJ.current, gJ);
            if (HJ.current = eJ, iJ = eJ, cJ) {
              cJ.close();
              const {
                width: JJ,
                height: ZJ
              } = EJ.current;
              JJ > 0 && ZJ > 0 && eJ.resize(JJ, ZJ)
            }
            vJ.current = {}, QJ(!1), eJ.ready.then((() => {
              if (ZJ && HJ.current === eJ)
                if (QJ(!0), JJ) {
                  eJ.resetCamera();
                  for (const JJ of nJ.p) {
                    var cJ;
                    eJ.setCosmetic(JJ, null !== (cJ = aJ.current[JJ]) && void 0 !== cJ ? cJ : (0, WJ.b)(JJ))
                  }
                } else VJ.current()
            })).catch((JJ => {
              var cJ;
              (console.error("Failed to set up the character preview", JJ), ZJ && HJ.current === eJ) && (null === (cJ = kJ.current) || void 0 === cJ || cJ.call(kJ))
            }))
          };
          cJ(!1);
          const eJ = {
            reopen: () => {
              cJ(!0)
            }
          };
          return hJ.push(eJ), () => {
            ZJ = !1, JJ();
            const cJ = HJ.current;
            iJ === cJ && (cJ.resetCamera(), iJ = null), cJ.close(), HJ.current = null;
            const sJ = hJ.indexOf(eJ);
            if (hJ.splice(sJ, 1), sJ === hJ.length && sJ > 0) {
              const JJ = hJ[sJ - 1];
              queueMicrotask((() => {
                hJ.at(-1) === JJ && null === iJ && PJ.f.sharesCharacter() && JJ.reopen()
              }))
            }
          }
        }), []), (0, eJ.useEffect)((() => {
          AJ <= 0 || bJ <= 0 || HJ.current.resize(AJ, bJ)
        }), [AJ, bJ]), (0, eJ.useEffect)((() => {
          if (!zJ) return;
          const JJ = vJ.current;
          for (const ZJ of nJ.p) {
            const cJ = null === pJ || void 0 === pJ ? void 0 : pJ[ZJ],
              eJ = JJ[ZJ];
            cJ && cJ !== eJ ? HJ.current.setCosmetic(ZJ, cJ) : !cJ && eJ && aJ.current[ZJ] && HJ.current.setCosmetic(ZJ, aJ.current[ZJ])
          }
          vJ.current = {
            ...pJ
          }, OJ.current = !0, KJ()
        }), [pJ, zJ, KJ]), (0, eJ.useEffect)((() => {
          zJ && HJ.current.playEmote(null !== qJ && void 0 !== qJ ? qJ : null)
        }), [qJ, jJ, zJ]), (0, eJ.useEffect)((() => {
          zJ && uJ.current && HJ.current.setNametag(null !== wJ && void 0 !== wJ ? wJ : null)
        }), [wJ, zJ]), (0, eJ.useEffect)((() => {
          if (!zJ || null === IJ) return;
          const JJ = HJ.current,
            {
              pitch: ZJ,
              radius: cJ
            } = PJ.b[gJ];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return JJ.setOrbit({
            yaw: IJ + SJ,
            pitch: ZJ,
            radius: cJ
          }), () => {
            iJ === JJ && JJ.resetCamera()
          };
          const eJ = performance.now();
          let sJ = 0;
          const nJ = WJ => {
            HJ.current === JJ && (JJ.setOrbit({
              yaw: IJ + (WJ - eJ) / 6e3 * 2 * Math.PI,
              pitch: ZJ,
              radius: cJ
            }), sJ = requestAnimationFrame(nJ))
          };
          return sJ = requestAnimationFrame(nJ), () => {
            cancelAnimationFrame(sJ), iJ === JJ && JJ.resetCamera()
          }
        }), [zJ, IJ]), (0, FJ.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: LJ
        })
      })))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);