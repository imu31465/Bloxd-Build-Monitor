export const id = 611;
export const ids = [611];
export const modules = {
  45487: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CharacterPreview: () => PX
    });
    var fX = CX(58),
      aX = CX(3886),
      nX = CX(1329),
      AX = CX(3643),
      oX = CX(35535),
      iX = CX(4841),
      LX = CX(1373);
    let cX = null;
    const dX = [],
      hX = .6 * Math.PI,
      PX = (0, fX.memo)((0, fX.forwardRef)((function(XX, RX) {
        let {
          onReady: CX,
          onDrawn: PX,
          onSetupFailed: GX,
          owner: NX = "other",
          framing: eX = "player",
          forcedCosmetics: bX,
          Qo: QX,
          emotePlaySeq: TX,
          turntableFromYaw: uX = null,
          nametag: jX
        } = XX;
        const SX = (0, fX.useRef)(null),
          {
            width: zX,
            height: WX
          } = (0, aX.c)(SX),
          ZX = (0, fX.useRef)({
            width: zX,
            height: WX
          });
        ZX.current = {
          width: zX,
          height: WX
        };
        const JX = (0, fX.useRef)(null),
          pX = (0, fX.useRef)({}),
          BX = (0, fX.useRef)({}),
          [VX, MX] = (0, fX.useState)(!1),
          UX = (0, fX.useRef)(CX);
        UX.current = CX;
        const FX = (0, fX.useRef)(PX);
        FX.current = PX;
        const xX = (0, fX.useRef)(GX);
        xX.current = GX;
        const yX = (0, fX.useRef)(null),
          kX = (0, fX.useRef)(!1),
          mX = (0, fX.useRef)(jX);
        mX.current = jX;
        const vX = (0, fX.useRef)(!0),
          KX = (0, fX.useRef)(!1),
          qX = (0, fX.useCallback)((() => {
            const XX = JX.current;
            if (!XX || !FX.current || kX.current || !KX.current) return;
            const RX = {};
            yX.current = RX, queueMicrotask((() => {
              if (yX.current !== RX) return;
              const CX = Promise.all(nX.w.map((RX => XX.untilDrawn(RX)))).then((() => !0), (XX => (console.error("Failed to draw the character preview", XX), !1))),
                fX = new Promise((XX => {
                  setTimeout((() => {
                    XX(!1)
                  }), 1e4)
                }));
              Promise.race([CX, fX]).then((CX => {
                const fX = FX.current;
                JX.current === XX && yX.current === RX && !kX.current && fX && (kX.current = !0, fX(CX))
              }))
            }))
          }), []);
        return (0, fX.useImperativeHandle)(RX, (() => {
          const XX = (XX, RX) => {
            var CX;
            (pX.current[XX] = RX, null !== bX && void 0 !== bX && bX[XX]) || (null === (CX = JX.current) || void 0 === CX || CX.setCosmetic(XX, RX), qX())
          };
          return {
            updateCosmetic: XX,
            setAllCosmetics(RX) {
              for (const fX of nX.w) {
                var CX;
                XX(fX, null !== (CX = RX[fX]) && void 0 !== CX ? CX : (0, AX.d)(fX))
              }
            },
            isReady() {
              var XX, RX;
              return null !== (XX = null === (RX = JX.current) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
            },
            resetCamera() {
              var XX;
              null === (XX = JX.current) || void 0 === XX || XX.resetCamera()
            },
            setOrbit(XX) {
              var RX;
              null === (RX = JX.current) || void 0 === RX || RX.setOrbit(XX)
            },
            turnCamera(XX) {
              var RX;
              const CX = oX.b[eX];
              null === (RX = JX.current) || void 0 === RX || RX.setOrbit({
                ...CX,
                yaw: CX.yaw + XX
              })
            },
            async ensureReadyForCapture(XX) {
              var RX;
              await (null === (RX = JX.current) || void 0 === RX ? void 0 : RX.untilDrawn(XX))
            },
            getDevTools() {
              var XX;
              return null !== (XX = JX.current) && void 0 !== XX && XX.isReady() ? JX.current.dev : null
            },
            setNametagShown(XX) {
              var RX, CX;
              vX.current = XX, null === (RX = JX.current) || void 0 === RX || RX.setNametag(XX && null !== (CX = mX.current) && void 0 !== CX ? CX : null)
            }
          }
        }), [bX, eX, qX]), (0, fX.useEffect)((() => {
          const XX = iX.d.register(NX);
          let RX = !0;
          const CX = XX => {
            const CX = JX.current,
              fX = oX.g.openCharacter(SX.current, eX);
            if (JX.current = fX, cX = fX, CX) {
              CX.close();
              const {
                width: XX,
                height: RX
              } = ZX.current;
              XX > 0 && RX > 0 && fX.resize(XX, RX)
            }
            BX.current = {}, MX(!1), fX.ready.then((() => {
              if (RX && JX.current === fX)
                if (MX(!0), XX) {
                  fX.resetCamera();
                  for (const XX of nX.w) {
                    var CX;
                    fX.setCosmetic(XX, null !== (CX = pX.current[XX]) && void 0 !== CX ? CX : (0, AX.d)(XX))
                  }
                } else UX.current()
            })).catch((XX => {
              var CX;
              (console.error("Failed to set up the character preview", XX), RX && JX.current === fX) && (null === (CX = xX.current) || void 0 === CX || CX.call(xX))
            }))
          };
          CX(!1);
          const fX = {
            reopen: () => {
              CX(!0)
            }
          };
          return dX.push(fX), () => {
            RX = !1, XX();
            const CX = JX.current;
            cX === CX && (CX.resetCamera(), cX = null), CX.close(), JX.current = null;
            const aX = dX.indexOf(fX);
            if (dX.splice(aX, 1), aX === dX.length && aX > 0) {
              const XX = dX[aX - 1];
              queueMicrotask((() => {
                dX.at(-1) === XX && null === cX && oX.g.sharesCharacter() && XX.reopen()
              }))
            }
          }
        }), []), (0, fX.useEffect)((() => {
          zX <= 0 || WX <= 0 || JX.current.resize(zX, WX)
        }), [zX, WX]), (0, fX.useEffect)((() => {
          if (!VX) return;
          const XX = BX.current;
          for (const RX of nX.w) {
            const CX = null === bX || void 0 === bX ? void 0 : bX[RX],
              fX = XX[RX];
            CX && CX !== fX ? JX.current.setCosmetic(RX, CX) : !CX && fX && pX.current[RX] && JX.current.setCosmetic(RX, pX.current[RX])
          }
          BX.current = {
            ...bX
          }, KX.current = !0, qX()
        }), [bX, VX, qX]), (0, fX.useEffect)((() => {
          VX && JX.current.playEmote(null !== QX && void 0 !== QX ? QX : null)
        }), [QX, TX, VX]), (0, fX.useEffect)((() => {
          VX && vX.current && JX.current.setNametag(null !== jX && void 0 !== jX ? jX : null)
        }), [jX, VX]), (0, fX.useEffect)((() => {
          if (!VX || null === uX) return;
          const XX = JX.current,
            {
              pitch: RX,
              radius: CX
            } = oX.b[eX];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return XX.setOrbit({
            yaw: uX + hX,
            pitch: RX,
            radius: CX
          }), () => {
            cX === XX && XX.resetCamera()
          };
          const fX = performance.now();
          let aX = 0;
          const nX = AX => {
            JX.current === XX && (XX.setOrbit({
              yaw: uX + (AX - fX) / 6e3 * 2 * Math.PI,
              pitch: RX,
              radius: CX
            }), aX = requestAnimationFrame(nX))
          };
          return aX = requestAnimationFrame(nX), () => {
            cancelAnimationFrame(aX), cX === XX && XX.resetCamera()
          }
        }), [VX, uX]), (0, LX.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: SX
        })
      })))
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);