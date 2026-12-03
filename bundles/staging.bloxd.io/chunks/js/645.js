export const id = 645;
export const ids = [645];
export const modules = {
  56184: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CharacterPreview: () => xU
    });
    var tU = FU(55),
      aU = FU(4527),
      gU = FU(1487),
      pU = FU(4089),
      nU = FU(36805),
      NU = FU(4448),
      dU = FU(5079),
      AU = FU(1548);
    let oU = null;
    const WU = [],
      KU = .6 * Math.PI,
      xU = (0, tU.memo)((0, tU.forwardRef)((function(UU, uU) {
        let {
          onReady: FU,
          onDrawn: xU,
          onSetupFailed: LU,
          owner: eU = "other",
          framing: bU = "player",
          forcedCosmetics: qU,
          hA: CU,
          emotePlaySeq: vU,
          turntableFromYaw: iU = null,
          nametag: sU
        } = UU;
        const GU = (0, tU.useRef)(null),
          {
            width: PU,
            height: hU
          } = (0, aU.b)(GU),
          EU = (0, tU.useRef)({
            width: PU,
            height: hU
          });
        EU.current = {
          width: PU,
          height: hU
        };
        const yU = (0, tU.useRef)(null),
          cU = (0, tU.useRef)({}),
          zU = (0, tU.useRef)({}),
          [JU, SU] = (0, tU.useState)(!1),
          ZU = (0, tU.useRef)(FU);
        ZU.current = FU;
        const jU = (0, tU.useRef)(xU);
        jU.current = xU;
        const QU = (0, tU.useRef)(LU);
        QU.current = LU;
        const rU = (0, tU.useRef)(null),
          IU = (0, tU.useRef)(!1),
          kU = (0, tU.useRef)(sU);
        kU.current = sU;
        const BU = (0, tU.useRef)(!0),
          MU = (0, tU.useRef)(!1),
          XU = (0, tU.useCallback)((() => {
            const UU = yU.current;
            if (!UU || !jU.current || IU.current || !MU.current) return;
            const uU = {};
            rU.current = uU, queueMicrotask((() => {
              if (rU.current !== uU) return;
              const FU = Promise.all(gU.r.map((uU => UU.untilDrawn(uU)))).then((() => !0), (UU => (console.error("Failed to draw the character preview", UU), !1))),
                tU = new Promise((UU => {
                  setTimeout((() => {
                    UU(!1)
                  }), 1e4)
                }));
              Promise.race([FU, tU]).then((FU => {
                const tU = jU.current;
                yU.current === UU && rU.current === uU && !IU.current && tU && (IU.current = !0, tU(FU))
              }))
            }))
          }), []);
        return (0, tU.useImperativeHandle)(uU, (() => {
          const UU = (UU, uU) => {
            var FU;
            (cU.current[UU] = uU, null !== qU && void 0 !== qU && qU[UU]) || (null === (FU = yU.current) || void 0 === FU || FU.setCosmetic(UU, uU), XU())
          };
          return {
            updateCosmetic: UU,
            setAllCosmetics(uU) {
              for (const tU of gU.r) {
                var FU;
                UU(tU, null !== (FU = uU[tU]) && void 0 !== FU ? FU : (0, pU.e)(tU))
              }
            },
            isReady() {
              var UU, uU;
              return null !== (UU = null === (uU = yU.current) || void 0 === uU ? void 0 : uU.isReady()) && void 0 !== UU && UU
            },
            resetCamera() {
              var UU;
              null === (UU = yU.current) || void 0 === UU || UU.resetCamera()
            },
            setOrbit(UU) {
              var uU;
              null === (uU = yU.current) || void 0 === uU || uU.setOrbit(UU)
            },
            turnCamera(UU) {
              var uU;
              const FU = nU.c[bU];
              null === (uU = yU.current) || void 0 === uU || uU.setOrbit({
                ...FU,
                yaw: FU.yaw + UU
              })
            },
            async ensureReadyForCapture(UU) {
              var uU;
              await (null === (uU = yU.current) || void 0 === uU ? void 0 : uU.untilDrawn(UU))
            },
            getDevTools() {
              var UU;
              return null !== (UU = yU.current) && void 0 !== UU && UU.isReady() ? yU.current.dev : null
            },
            setNametagShown(UU) {
              var uU, FU;
              BU.current = UU, null === (uU = yU.current) || void 0 === uU || uU.setNametag(UU && null !== (FU = kU.current) && void 0 !== FU ? FU : null)
            }
          }
        }), [qU, bU, XU]), (0, tU.useEffect)((() => {
          const UU = NU.e.register(eU);
          let uU = !0;
          const FU = UU => {
            const FU = yU.current,
              tU = nU.i.openCharacter(GU.current, bU);
            if (yU.current = tU, oU = tU, FU) {
              FU.close();
              const {
                width: UU,
                height: uU
              } = EU.current;
              UU > 0 && uU > 0 && tU.resize(UU, uU)
            }
            zU.current = {}, SU(!1), tU.ready.then((() => {
              if (uU && yU.current === tU)
                if (SU(!0), UU) {
                  tU.resetCamera();
                  for (const UU of gU.r) {
                    var FU;
                    tU.setCosmetic(UU, null !== (FU = cU.current[UU]) && void 0 !== FU ? FU : (0, pU.e)(UU))
                  }
                } else ZU.current()
            })).catch((UU => {
              var FU;
              (console.error("Failed to set up the character preview", UU), uU && yU.current === tU) && (null === (FU = QU.current) || void 0 === FU || FU.call(QU))
            }))
          };
          FU(!1);
          const tU = {
            reopen: () => {
              FU(!0)
            }
          };
          return WU.push(tU), () => {
            uU = !1, UU();
            const FU = yU.current;
            oU === FU && (FU.resetCamera(), oU = null), FU.close(), yU.current = null;
            const aU = WU.indexOf(tU);
            if (WU.splice(aU, 1), aU === WU.length && aU > 0) {
              const UU = WU[aU - 1];
              queueMicrotask((() => {
                WU.at(-1) === UU && null === oU && nU.i.sharesCharacter() && UU.reopen()
              }))
            }
          }
        }), []), (0, tU.useEffect)((() => {
          PU <= 0 || hU <= 0 || yU.current.resize(PU, hU)
        }), [PU, hU]), (0, tU.useEffect)((() => {
          if (!JU) return;
          const UU = zU.current;
          for (const uU of gU.r) {
            const FU = null === qU || void 0 === qU ? void 0 : qU[uU],
              tU = UU[uU];
            FU && FU !== tU ? yU.current.setCosmetic(uU, FU) : !FU && tU && cU.current[uU] && yU.current.setCosmetic(uU, cU.current[uU])
          }
          zU.current = {
            ...qU
          }, MU.current = !0, XU()
        }), [qU, JU, XU]), (0, tU.useEffect)((() => {
          JU && yU.current.playEmote(null !== CU && void 0 !== CU ? CU : null)
        }), [CU, vU, JU]), (0, tU.useEffect)((() => {
          JU && BU.current && yU.current.setNametag(null !== sU && void 0 !== sU ? sU : null)
        }), [sU, JU]), (0, tU.useEffect)((() => {
          if (!JU || null === iU) return;
          const UU = yU.current,
            {
              pitch: uU,
              radius: FU
            } = nU.c[bU];
          if ((0, dU.e)()) return UU.setOrbit({
            yaw: iU + KU,
            pitch: uU,
            radius: FU
          }), () => {
            oU === UU && UU.resetCamera()
          };
          const tU = performance.now();
          let aU = 0;
          const gU = pU => {
            yU.current === UU && (UU.setOrbit({
              yaw: iU + (pU - tU) / 6e3 * 2 * Math.PI,
              pitch: uU,
              radius: FU
            }), aU = requestAnimationFrame(gU))
          };
          return aU = requestAnimationFrame(gU), () => {
            cancelAnimationFrame(aU), oU === UU && UU.resetCamera()
          }
        }), [JU, iU]), (0, AU.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: GU
        })
      })))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);