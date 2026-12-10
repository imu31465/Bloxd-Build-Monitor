export const id = 658;
export const ids = [658];
export const modules = {
  57356: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CharacterPreview: () => hN
    });
    var tN = eN(77),
      ON = eN(5229),
      VN = eN(772),
      uN = eN(4275),
      KN = eN(37495),
      HN = eN(37488),
      FN = eN(5181),
      fN = eN(4658),
      rN = eN(1546),
      dN = eN(1521);

    function LN(NN, nN, eN) {
      let {
        framing: tN,
        owner: ON
      } = eN;
      try {
        (0, rN.logClientErrorFromEveryPage)(nN, {
          site: "characterPreview",
          step: NN,
          framing: tN,
          owner: ON,
          client: HN.g.client()
        })
      } catch (VN) {
        console.warn("Failed to log the character preview's failure", VN)
      }
    }
    let BN = null;
    const jN = [],
      TN = .6 * Math.PI,
      hN = (0, tN.memo)((0, tN.forwardRef)((function(NN, nN) {
        let {
          onReady: eN,
          onDrawn: rN,
          onSetupFailed: hN,
          owner: RN = "other",
          framing: XN = "player",
          forcedCosmetics: YN,
          Nr: gN,
          emotePlaySeq: JN,
          turntableFromYaw: iN = null,
          nametag: wN
        } = NN;
        const ZN = (0, tN.useRef)(null),
          {
            width: bN,
            height: GN
          } = (0, ON.e)(ZN),
          sN = (0, tN.useRef)({
            width: bN,
            height: GN
          });
        sN.current = {
          width: bN,
          height: GN
        };
        const cN = (0, tN.useRef)(null),
          oN = (0, tN.useRef)({}),
          yN = (0, tN.useRef)({}),
          [CN, MN] = (0, tN.useState)(!1),
          DN = (0, tN.useRef)(eN);
        DN.current = eN;
        const pN = (0, tN.useRef)(rN);
        pN.current = rN;
        const vN = (0, tN.useRef)(hN);
        vN.current = hN;
        const IN = (0, tN.useRef)(null),
          SN = (0, tN.useRef)(!1),
          kN = (0, tN.useRef)(wN);
        kN.current = wN;
        const UN = (0, tN.useRef)(0),
          QN = (0, tN.useRef)(!1),
          lN = (0, tN.useRef)({
            framing: XN,
            owner: RN
          }),
          xN = (0, tN.useCallback)((() => {
            const NN = cN.current;
            if (!NN || !pN.current || SN.current || !QN.current) return;
            const nN = {};
            IN.current = nN, queueMicrotask((() => {
              if (IN.current !== nN) return;
              const eN = Promise.all(VN.t.map((nN => NN.untilDrawn(nN)))).then((() => !0), (nN => (console.error("Failed to draw the character preview", nN), cN.current === NN && NN.isReady() && LN("draw", nN, lN.current), !1))),
                tN = new Promise((NN => {
                  setTimeout((() => {
                    NN(!1)
                  }), 1e4)
                }));
              Promise.race([eN, tN]).then((eN => {
                const tN = pN.current;
                cN.current === NN && IN.current === nN && !SN.current && tN && (SN.current = !0, tN(eN))
              }))
            }))
          }), []);
        return (0, tN.useImperativeHandle)(nN, (() => {
          const NN = (NN, nN) => {
            var eN;
            (oN.current[NN] = nN, null !== YN && void 0 !== YN && YN[NN]) || (null === (eN = cN.current) || void 0 === eN || eN.setCosmetic(NN, nN), xN())
          };
          return {
            updateCosmetic: NN,
            setAllCosmetics(nN) {
              for (const tN of VN.t) {
                var eN;
                NN(tN, null !== (eN = nN[tN]) && void 0 !== eN ? eN : (0, uN.c)(tN))
              }
            },
            isReady() {
              var NN, nN;
              return null !== (NN = null === (nN = cN.current) || void 0 === nN ? void 0 : nN.isReady()) && void 0 !== NN && NN
            },
            resetCamera() {
              var NN;
              null === (NN = cN.current) || void 0 === NN || NN.resetCamera()
            },
            setOrbit(NN) {
              var nN;
              null === (nN = cN.current) || void 0 === nN || nN.setOrbit(NN)
            },
            turnCamera(NN) {
              var nN;
              const eN = KN.e[XN];
              null === (nN = cN.current) || void 0 === nN || nN.setOrbit({
                ...eN,
                yaw: eN.yaw + NN
              })
            },
            async ensureReadyForCapture(NN) {
              var nN;
              await (null === (nN = cN.current) || void 0 === nN ? void 0 : nN.untilDrawn(NN))
            },
            getDevTools() {
              var NN;
              return null !== (NN = cN.current) && void 0 !== NN && NN.isReady() ? cN.current.dev : null
            },
            hideNametag() {
              var NN;
              return UN.current++, null === (NN = cN.current) || void 0 === NN || NN.setNametag(null), () => {
                var NN, nN;
                (UN.current--, 0 === UN.current) && (null === (NN = cN.current) || void 0 === NN || NN.setNametag(null !== (nN = kN.current) && void 0 !== nN ? nN : null))
              }
            }
          }
        }), [YN, XN, xN]), (0, tN.useEffect)((() => {
          const NN = FN.b.register(RN);
          let nN = !0;
          const eN = NN => {
            const eN = cN.current,
              tN = HN.g.openCharacter(ZN.current, XN);
            if (cN.current = tN, BN = tN, eN) {
              eN.close();
              const {
                width: NN,
                height: nN
              } = sN.current;
              NN > 0 && nN > 0 && tN.resize(NN, nN)
            }
            yN.current = {}, MN(!1), tN.ready.then((() => {
              if (nN && cN.current === tN)
                if (MN(!0), NN) {
                  tN.resetCamera();
                  for (const NN of VN.t) {
                    var eN;
                    tN.setCosmetic(NN, null !== (eN = oN.current[NN]) && void 0 !== eN ? eN : (0, uN.c)(NN))
                  }
                } else DN.current()
            })).catch((NN => {
              var eN;
              (console.error("Failed to set up the character preview", NN), nN && cN.current === tN) && (LN("setup", NN, lN.current), null === (eN = vN.current) || void 0 === eN || eN.call(vN))
            }))
          };
          eN(!1);
          const tN = {
            reopen: () => {
              eN(!0)
            }
          };
          return jN.push(tN), () => {
            nN = !1, NN();
            const eN = cN.current;
            BN === eN && (eN.resetCamera(), BN = null), eN.close(), cN.current = null;
            const ON = jN.indexOf(tN);
            if (jN.splice(ON, 1), ON === jN.length && ON > 0) {
              const NN = jN[ON - 1];
              queueMicrotask((() => {
                jN.at(-1) === NN && null === BN && HN.g.sharesCharacter() && NN.reopen()
              }))
            }
          }
        }), []), (0, tN.useEffect)((() => {
          bN <= 0 || GN <= 0 || cN.current.resize(bN, GN)
        }), [bN, GN]), (0, tN.useEffect)((() => {
          if (!CN) return;
          const NN = yN.current;
          for (const nN of VN.t) {
            const eN = null === YN || void 0 === YN ? void 0 : YN[nN],
              tN = NN[nN];
            eN && eN !== tN ? cN.current.setCosmetic(nN, eN) : !eN && tN && oN.current[nN] && cN.current.setCosmetic(nN, oN.current[nN])
          }
          yN.current = {
            ...YN
          }, QN.current = !0, xN()
        }), [YN, CN, xN]), (0, tN.useEffect)((() => {
          CN && cN.current.playEmote(null !== gN && void 0 !== gN ? gN : null)
        }), [gN, JN, CN]), (0, tN.useEffect)((() => {
          CN && 0 === UN.current && cN.current.setNametag(null !== wN && void 0 !== wN ? wN : null)
        }), [wN, CN]), (0, tN.useEffect)((() => {
          if (!CN || null === iN) return;
          const NN = cN.current,
            {
              pitch: nN,
              radius: eN
            } = KN.e[XN];
          if ((0, fN.b)()) return NN.setOrbit({
            yaw: iN + TN,
            pitch: nN,
            radius: eN
          }), () => {
            BN === NN && NN.resetCamera()
          };
          const tN = performance.now();
          let ON = 0;
          const VN = uN => {
            cN.current === NN && (NN.setOrbit({
              yaw: iN + (uN - tN) / 6e3 * 2 * Math.PI,
              pitch: nN,
              radius: eN
            }), ON = requestAnimationFrame(VN))
          };
          return ON = requestAnimationFrame(VN), () => {
            cancelAnimationFrame(ON), BN === NN && NN.resetCamera()
          }
        }), [CN, iN]), (0, dN.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: ZN
        })
      })))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);