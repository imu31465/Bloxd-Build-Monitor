export const id = 628;
export const ids = [628];
export const modules = {
  55068: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CharacterPreview: () => LV
    });
    var tV = PV(70),
      pV = PV(4359),
      fV = PV(1400),
      IV = PV(3929),
      SV = PV(36497),
      gV = PV(4276),
      jV = PV(4910),
      ZV = PV(1452);
    let cV = null;
    const bV = [],
      kV = .6 * Math.PI,
      LV = (0, tV.memo)((0, tV.forwardRef)((function(VV, XV) {
        let {
          onReady: PV,
          onDrawn: LV,
          onSetupFailed: TV,
          owner: wV = "other",
          framing: nV = "player",
          forcedCosmetics: eV,
          og: sV,
          emotePlaySeq: YV,
          turntableFromYaw: UV = null,
          nametag: CV
        } = VV;
        const lV = (0, tV.useRef)(null),
          {
            width: EV,
            height: OV
          } = (0, pV.c)(lV),
          FV = (0, tV.useRef)({
            width: EV,
            height: OV
          });
        FV.current = {
          width: EV,
          height: OV
        };
        const KV = (0, tV.useRef)(null),
          rV = (0, tV.useRef)({}),
          WV = (0, tV.useRef)({}),
          [dV, aV] = (0, tV.useState)(!1),
          iV = (0, tV.useRef)(PV);
        iV.current = PV;
        const zV = (0, tV.useRef)(LV);
        zV.current = LV;
        const uV = (0, tV.useRef)(TV);
        uV.current = TV;
        const vV = (0, tV.useRef)(null),
          DV = (0, tV.useRef)(!1),
          BV = (0, tV.useRef)(CV);
        BV.current = CV;
        const QV = (0, tV.useRef)(!0),
          oV = (0, tV.useRef)(!1),
          hV = (0, tV.useCallback)((() => {
            const VV = KV.current;
            if (!VV || !zV.current || DV.current || !oV.current) return;
            const XV = {};
            vV.current = XV, queueMicrotask((() => {
              if (vV.current !== XV) return;
              const PV = Promise.all(fV.y.map((XV => VV.untilDrawn(XV)))).then((() => !0), (VV => (console.error("Failed to draw the character preview", VV), !1))),
                tV = new Promise((VV => {
                  setTimeout((() => {
                    VV(!1)
                  }), 1e4)
                }));
              Promise.race([PV, tV]).then((PV => {
                const tV = zV.current;
                KV.current === VV && vV.current === XV && !DV.current && tV && (DV.current = !0, tV(PV))
              }))
            }))
          }), []);
        return (0, tV.useImperativeHandle)(XV, (() => {
          const VV = (VV, XV) => {
            var PV;
            (rV.current[VV] = XV, null !== eV && void 0 !== eV && eV[VV]) || (null === (PV = KV.current) || void 0 === PV || PV.setCosmetic(VV, XV), hV())
          };
          return {
            updateCosmetic: VV,
            setAllCosmetics(XV) {
              for (const tV of fV.y) {
                var PV;
                VV(tV, null !== (PV = XV[tV]) && void 0 !== PV ? PV : (0, IV.c)(tV))
              }
            },
            isReady() {
              var VV, XV;
              return null !== (VV = null === (XV = KV.current) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
            },
            resetCamera() {
              var VV;
              null === (VV = KV.current) || void 0 === VV || VV.resetCamera()
            },
            setOrbit(VV) {
              var XV;
              null === (XV = KV.current) || void 0 === XV || XV.setOrbit(VV)
            },
            turnCamera(VV) {
              var XV;
              const PV = SV.b[nV];
              null === (XV = KV.current) || void 0 === XV || XV.setOrbit({
                ...PV,
                yaw: PV.yaw + VV
              })
            },
            async ensureReadyForCapture(VV) {
              var XV;
              await (null === (XV = KV.current) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
            },
            getDevTools() {
              var VV;
              return null !== (VV = KV.current) && void 0 !== VV && VV.isReady() ? KV.current.dev : null
            },
            setNametagShown(VV) {
              var XV, PV;
              QV.current = VV, null === (XV = KV.current) || void 0 === XV || XV.setNametag(VV && null !== (PV = BV.current) && void 0 !== PV ? PV : null)
            }
          }
        }), [eV, nV, hV]), (0, tV.useEffect)((() => {
          const VV = gV.c.register(wV);
          let XV = !0;
          const PV = VV => {
            const PV = KV.current,
              tV = SV.h.openCharacter(lV.current, nV);
            if (KV.current = tV, cV = tV, PV) {
              PV.close();
              const {
                width: VV,
                height: XV
              } = FV.current;
              VV > 0 && XV > 0 && tV.resize(VV, XV)
            }
            WV.current = {}, aV(!1), tV.ready.then((() => {
              if (XV && KV.current === tV)
                if (aV(!0), VV) {
                  tV.resetCamera();
                  for (const VV of fV.y) {
                    var PV;
                    tV.setCosmetic(VV, null !== (PV = rV.current[VV]) && void 0 !== PV ? PV : (0, IV.c)(VV))
                  }
                } else iV.current()
            })).catch((VV => {
              var PV;
              (console.error("Failed to set up the character preview", VV), XV && KV.current === tV) && (null === (PV = uV.current) || void 0 === PV || PV.call(uV))
            }))
          };
          PV(!1);
          const tV = {
            reopen: () => {
              PV(!0)
            }
          };
          return bV.push(tV), () => {
            XV = !1, VV();
            const PV = KV.current;
            cV === PV && (PV.resetCamera(), cV = null), PV.close(), KV.current = null;
            const pV = bV.indexOf(tV);
            if (bV.splice(pV, 1), pV === bV.length && pV > 0) {
              const VV = bV[pV - 1];
              queueMicrotask((() => {
                bV.at(-1) === VV && null === cV && SV.h.sharesCharacter() && VV.reopen()
              }))
            }
          }
        }), []), (0, tV.useEffect)((() => {
          EV <= 0 || OV <= 0 || KV.current.resize(EV, OV)
        }), [EV, OV]), (0, tV.useEffect)((() => {
          if (!dV) return;
          const VV = WV.current;
          for (const XV of fV.y) {
            const PV = null === eV || void 0 === eV ? void 0 : eV[XV],
              tV = VV[XV];
            PV && PV !== tV ? KV.current.setCosmetic(XV, PV) : !PV && tV && rV.current[XV] && KV.current.setCosmetic(XV, rV.current[XV])
          }
          WV.current = {
            ...eV
          }, oV.current = !0, hV()
        }), [eV, dV, hV]), (0, tV.useEffect)((() => {
          dV && KV.current.playEmote(null !== sV && void 0 !== sV ? sV : null)
        }), [sV, YV, dV]), (0, tV.useEffect)((() => {
          dV && QV.current && KV.current.setNametag(null !== CV && void 0 !== CV ? CV : null)
        }), [CV, dV]), (0, tV.useEffect)((() => {
          if (!dV || null === UV) return;
          const VV = KV.current,
            {
              pitch: XV,
              radius: PV
            } = SV.b[nV];
          if ((0, jV.b)()) return VV.setOrbit({
            yaw: UV + kV,
            pitch: XV,
            radius: PV
          }), () => {
            cV === VV && VV.resetCamera()
          };
          const tV = performance.now();
          let pV = 0;
          const fV = IV => {
            KV.current === VV && (VV.setOrbit({
              yaw: UV + (IV - tV) / 6e3 * 2 * Math.PI,
              pitch: XV,
              radius: PV
            }), pV = requestAnimationFrame(fV))
          };
          return pV = requestAnimationFrame(fV), () => {
            cancelAnimationFrame(pV), cV === VV && VV.resetCamera()
          }
        }), [dV, UV]), (0, ZV.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: lV
        })
      })))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);