export const id = 625;
export const ids = [625];
export const modules = {
  54912: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CharacterPreview: () => de
    });
    var Be = Pe(59),
      fe = Pe(4009),
      Ee = Pe(1408),
      Ne = Pe(3738),
      Qe = Pe(36198),
      Fe = Pe(5074),
      ge = Pe(4545),
      Ue = Pe(1456);
    let Ke = null;
    const ke = [],
      ie = .6 * Math.PI,
      de = (0, Be.memo)((0, Be.forwardRef)((function(ee, Me) {
        let {
          onReady: Pe,
          onDrawn: de,
          onSetupFailed: me,
          owner: Oe = "other",
          framing: Re = "player",
          forcedCosmetics: ue,
          XU: Ze,
          emotePlaySeq: Se,
          turntableFromYaw: re = null,
          nametag: Ie
        } = ee;
        const De = (0, Be.useRef)(null),
          {
            width: be,
            height: ve
          } = (0, fe.b)(De),
          ne = (0, Be.useRef)({
            width: be,
            height: ve
          });
        ne.current = {
          width: be,
          height: ve
        };
        const Ae = (0, Be.useRef)(null),
          ae = (0, Be.useRef)({}),
          oe = (0, Be.useRef)({}),
          [we, Je] = (0, Be.useState)(!1),
          Xe = (0, Be.useRef)(Pe);
        Xe.current = Pe;
        const le = (0, Be.useRef)(de);
        le.current = de;
        const Ge = (0, Be.useRef)(me);
        Ge.current = me;
        const Ve = (0, Be.useRef)(null),
          ye = (0, Be.useRef)(!1),
          Le = (0, Be.useRef)(Ie);
        Le.current = Ie;
        const Ce = (0, Be.useRef)(!0),
          We = (0, Be.useRef)(!1),
          Ye = (0, Be.useCallback)((() => {
            const ee = Ae.current;
            if (!ee || !le.current || ye.current || !We.current) return;
            const Me = {};
            Ve.current = Me, queueMicrotask((() => {
              if (Ve.current !== Me) return;
              const Pe = Promise.all(Ee.u.map((Me => ee.untilDrawn(Me)))).then((() => !0), (ee => (console.error("Failed to draw the character preview", ee), !1))),
                Be = new Promise((ee => {
                  setTimeout((() => {
                    ee(!1)
                  }), 1e4)
                }));
              Promise.race([Pe, Be]).then((Pe => {
                const Be = le.current;
                Ae.current === ee && Ve.current === Me && !ye.current && Be && (ye.current = !0, Be(Pe))
              }))
            }))
          }), []);
        return (0, Be.useImperativeHandle)(Me, (() => {
          const ee = (ee, Me) => {
            var Pe;
            (ae.current[ee] = Me, null !== ue && void 0 !== ue && ue[ee]) || (null === (Pe = Ae.current) || void 0 === Pe || Pe.setCosmetic(ee, Me), Ye())
          };
          return {
            updateCosmetic: ee,
            setAllCosmetics(Me) {
              for (const Be of Ee.u) {
                var Pe;
                ee(Be, null !== (Pe = Me[Be]) && void 0 !== Pe ? Pe : (0, Ne.b)(Be))
              }
            },
            isReady() {
              var ee, Me;
              return null !== (ee = null === (Me = Ae.current) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
            },
            resetCamera() {
              var ee;
              null === (ee = Ae.current) || void 0 === ee || ee.resetCamera()
            },
            setOrbit(ee) {
              var Me;
              null === (Me = Ae.current) || void 0 === Me || Me.setOrbit(ee)
            },
            turnCamera(ee) {
              var Me;
              const Pe = Qe.d[Re];
              null === (Me = Ae.current) || void 0 === Me || Me.setOrbit({
                ...Pe,
                yaw: Pe.yaw + ee
              })
            },
            async ensureReadyForCapture(ee) {
              var Me;
              await (null === (Me = Ae.current) || void 0 === Me ? void 0 : Me.untilDrawn(ee))
            },
            getDevTools() {
              var ee;
              return null !== (ee = Ae.current) && void 0 !== ee && ee.isReady() ? Ae.current.dev : null
            },
            setNametagShown(ee) {
              var Me, Pe;
              Ce.current = ee, null === (Me = Ae.current) || void 0 === Me || Me.setNametag(ee && null !== (Pe = Le.current) && void 0 !== Pe ? Pe : null)
            }
          }
        }), [ue, Re, Ye]), (0, Be.useEffect)((() => {
          const ee = Fe.e.register(Oe);
          let Me = !0;
          const Pe = ee => {
            const Pe = Ae.current,
              Be = Qe.i.openCharacter(De.current, Re);
            if (Ae.current = Be, Ke = Be, Pe) {
              Pe.close();
              const {
                width: ee,
                height: Me
              } = ne.current;
              ee > 0 && Me > 0 && Be.resize(ee, Me)
            }
            oe.current = {}, Je(!1), Be.ready.then((() => {
              if (Me && Ae.current === Be)
                if (Je(!0), ee) {
                  Be.resetCamera();
                  for (const ee of Ee.u) {
                    var Pe;
                    Be.setCosmetic(ee, null !== (Pe = ae.current[ee]) && void 0 !== Pe ? Pe : (0, Ne.b)(ee))
                  }
                } else Xe.current()
            })).catch((ee => {
              var Pe;
              (console.error("Failed to set up the character preview", ee), Me && Ae.current === Be) && (null === (Pe = Ge.current) || void 0 === Pe || Pe.call(Ge))
            }))
          };
          Pe(!1);
          const Be = {
            reopen: () => {
              Pe(!0)
            }
          };
          return ke.push(Be), () => {
            Me = !1, ee();
            const Pe = Ae.current;
            Ke === Pe && (Pe.resetCamera(), Ke = null), Pe.close(), Ae.current = null;
            const fe = ke.indexOf(Be);
            if (ke.splice(fe, 1), fe === ke.length && fe > 0) {
              const ee = ke[fe - 1];
              queueMicrotask((() => {
                ke.at(-1) === ee && null === Ke && Qe.i.sharesCharacter() && ee.reopen()
              }))
            }
          }
        }), []), (0, Be.useEffect)((() => {
          be <= 0 || ve <= 0 || Ae.current.resize(be, ve)
        }), [be, ve]), (0, Be.useEffect)((() => {
          if (!we) return;
          const ee = oe.current;
          for (const Me of Ee.u) {
            const Pe = null === ue || void 0 === ue ? void 0 : ue[Me],
              Be = ee[Me];
            Pe && Pe !== Be ? Ae.current.setCosmetic(Me, Pe) : !Pe && Be && ae.current[Me] && Ae.current.setCosmetic(Me, ae.current[Me])
          }
          oe.current = {
            ...ue
          }, We.current = !0, Ye()
        }), [ue, we, Ye]), (0, Be.useEffect)((() => {
          we && Ae.current.playEmote(null !== Ze && void 0 !== Ze ? Ze : null)
        }), [Ze, Se, we]), (0, Be.useEffect)((() => {
          we && Ce.current && Ae.current.setNametag(null !== Ie && void 0 !== Ie ? Ie : null)
        }), [Ie, we]), (0, Be.useEffect)((() => {
          if (!we || null === re) return;
          const ee = Ae.current,
            {
              pitch: Me,
              radius: Pe
            } = Qe.d[Re];
          if ((0, ge.d)()) return ee.setOrbit({
            yaw: re + ie,
            pitch: Me,
            radius: Pe
          }), () => {
            Ke === ee && ee.resetCamera()
          };
          const Be = performance.now();
          let fe = 0;
          const Ee = Ne => {
            Ae.current === ee && (ee.setOrbit({
              yaw: re + (Ne - Be) / 6e3 * 2 * Math.PI,
              pitch: Me,
              radius: Pe
            }), fe = requestAnimationFrame(Ee))
          };
          return fe = requestAnimationFrame(Ee), () => {
            cancelAnimationFrame(fe), Ke === ee && ee.resetCamera()
          }
        }), [we, re]), (0, Ue.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: De
        })
      })))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);