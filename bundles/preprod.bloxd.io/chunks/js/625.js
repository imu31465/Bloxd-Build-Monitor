export const id = 625;
export const ids = [625];
export const modules = {
  54652: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CharacterPreview: () => lF
    });
    var HF = pF(51),
      oF = pF(4049),
      vF = pF(1371),
      WF = pF(3761),
      tF = pF(36104),
      KF = pF(5225),
      zF = pF(4612),
      CF = pF(1429);
    let qF = null;
    const gF = [],
      iF = .6 * Math.PI,
      lF = (0, HF.memo)((0, HF.forwardRef)((function(FF, jF) {
        let {
          onReady: pF,
          onDrawn: lF,
          onSetupFailed: sF,
          owner: ZF = "other",
          framing: yF = "player",
          forcedCosmetics: JF,
          dC: RF,
          emotePlaySeq: DF,
          turntableFromYaw: hF = null,
          nametag: bF
        } = FF;
        const OF = (0, HF.useRef)(null),
          {
            width: YF,
            height: XF
          } = (0, oF.d)(OF),
          QF = (0, HF.useRef)({
            width: YF,
            height: XF
          });
        QF.current = {
          width: YF,
          height: XF
        };
        const mF = (0, HF.useRef)(null),
          IF = (0, HF.useRef)({}),
          MF = (0, HF.useRef)({}),
          [TF, LF] = (0, HF.useState)(!1),
          xF = (0, HF.useRef)(pF);
        xF.current = pF;
        const fF = (0, HF.useRef)(lF);
        fF.current = lF;
        const aF = (0, HF.useRef)(sF);
        aF.current = sF;
        const VF = (0, HF.useRef)(null),
          EF = (0, HF.useRef)(!1),
          dF = (0, HF.useRef)(bF);
        dF.current = bF;
        const nF = (0, HF.useRef)(!0),
          BF = (0, HF.useRef)(!1),
          AF = (0, HF.useCallback)((() => {
            const FF = mF.current;
            if (!FF || !fF.current || EF.current || !BF.current) return;
            const jF = {};
            VF.current = jF, queueMicrotask((() => {
              if (VF.current !== jF) return;
              const pF = Promise.all(vF.r.map((jF => FF.untilDrawn(jF)))).then((() => !0), (FF => (console.error("Failed to draw the character preview", FF), !1))),
                HF = new Promise((FF => {
                  setTimeout((() => {
                    FF(!1)
                  }), 1e4)
                }));
              Promise.race([pF, HF]).then((pF => {
                const HF = fF.current;
                mF.current === FF && VF.current === jF && !EF.current && HF && (EF.current = !0, HF(pF))
              }))
            }))
          }), []);
        return (0, HF.useImperativeHandle)(jF, (() => {
          const FF = (FF, jF) => {
            var pF;
            (IF.current[FF] = jF, null !== JF && void 0 !== JF && JF[FF]) || (null === (pF = mF.current) || void 0 === pF || pF.setCosmetic(FF, jF), AF())
          };
          return {
            updateCosmetic: FF,
            setAllCosmetics(jF) {
              for (const HF of vF.r) {
                var pF;
                FF(HF, null !== (pF = jF[HF]) && void 0 !== pF ? pF : (0, WF.b)(HF))
              }
            },
            isReady() {
              var FF, jF;
              return null !== (FF = null === (jF = mF.current) || void 0 === jF ? void 0 : jF.isReady()) && void 0 !== FF && FF
            },
            resetCamera() {
              var FF;
              null === (FF = mF.current) || void 0 === FF || FF.resetCamera()
            },
            setOrbit(FF) {
              var jF;
              null === (jF = mF.current) || void 0 === jF || jF.setOrbit(FF)
            },
            turnCamera(FF) {
              var jF;
              const pF = tF.b[yF];
              null === (jF = mF.current) || void 0 === jF || jF.setOrbit({
                ...pF,
                yaw: pF.yaw + FF
              })
            },
            async ensureReadyForCapture(FF) {
              var jF;
              await (null === (jF = mF.current) || void 0 === jF ? void 0 : jF.untilDrawn(FF))
            },
            getDevTools() {
              var FF;
              return null !== (FF = mF.current) && void 0 !== FF && FF.isReady() ? mF.current.dev : null
            },
            setNametagShown(FF) {
              var jF, pF;
              nF.current = FF, null === (jF = mF.current) || void 0 === jF || jF.setNametag(FF && null !== (pF = dF.current) && void 0 !== pF ? pF : null)
            }
          }
        }), [JF, yF, AF]), (0, HF.useEffect)((() => {
          const FF = KF.c.register(ZF);
          let jF = !0;
          const pF = FF => {
            const pF = mF.current,
              HF = tF.f.openCharacter(OF.current, yF);
            if (mF.current = HF, qF = HF, pF) {
              pF.close();
              const {
                width: FF,
                height: jF
              } = QF.current;
              FF > 0 && jF > 0 && HF.resize(FF, jF)
            }
            MF.current = {}, LF(!1), HF.ready.then((() => {
              if (jF && mF.current === HF)
                if (LF(!0), FF) {
                  HF.resetCamera();
                  for (const FF of vF.r) {
                    var pF;
                    HF.setCosmetic(FF, null !== (pF = IF.current[FF]) && void 0 !== pF ? pF : (0, WF.b)(FF))
                  }
                } else xF.current()
            })).catch((FF => {
              var pF;
              (console.error("Failed to set up the character preview", FF), jF && mF.current === HF) && (null === (pF = aF.current) || void 0 === pF || pF.call(aF))
            }))
          };
          pF(!1);
          const HF = {
            reopen: () => {
              pF(!0)
            }
          };
          return gF.push(HF), () => {
            jF = !1, FF();
            const pF = mF.current;
            qF === pF && (pF.resetCamera(), qF = null), pF.close(), mF.current = null;
            const oF = gF.indexOf(HF);
            if (gF.splice(oF, 1), oF === gF.length && oF > 0) {
              const FF = gF[oF - 1];
              queueMicrotask((() => {
                gF.at(-1) === FF && null === qF && tF.f.sharesCharacter() && FF.reopen()
              }))
            }
          }
        }), []), (0, HF.useEffect)((() => {
          YF <= 0 || XF <= 0 || mF.current.resize(YF, XF)
        }), [YF, XF]), (0, HF.useEffect)((() => {
          if (!TF) return;
          const FF = MF.current;
          for (const jF of vF.r) {
            const pF = null === JF || void 0 === JF ? void 0 : JF[jF],
              HF = FF[jF];
            pF && pF !== HF ? mF.current.setCosmetic(jF, pF) : !pF && HF && IF.current[jF] && mF.current.setCosmetic(jF, IF.current[jF])
          }
          MF.current = {
            ...JF
          }, BF.current = !0, AF()
        }), [JF, TF, AF]), (0, HF.useEffect)((() => {
          TF && mF.current.playEmote(null !== RF && void 0 !== RF ? RF : null)
        }), [RF, DF, TF]), (0, HF.useEffect)((() => {
          TF && nF.current && mF.current.setNametag(null !== bF && void 0 !== bF ? bF : null)
        }), [bF, TF]), (0, HF.useEffect)((() => {
          if (!TF || null === hF) return;
          const FF = mF.current,
            {
              pitch: jF,
              radius: pF
            } = tF.b[yF];
          if ((0, zF.b)()) return FF.setOrbit({
            yaw: hF + iF,
            pitch: jF,
            radius: pF
          }), () => {
            qF === FF && FF.resetCamera()
          };
          const HF = performance.now();
          let oF = 0;
          const vF = WF => {
            mF.current === FF && (FF.setOrbit({
              yaw: hF + (WF - HF) / 6e3 * 2 * Math.PI,
              pitch: jF,
              radius: pF
            }), oF = requestAnimationFrame(vF))
          };
          return oF = requestAnimationFrame(vF), () => {
            cancelAnimationFrame(oF), qF === FF && FF.resetCamera()
          }
        }), [TF, hF]), (0, CF.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: OF
        })
      })))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);