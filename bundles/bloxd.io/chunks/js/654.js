export const id = 654;
export const ids = [654];
export const modules = {
  56896: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CharacterPreview: () => Pe
    });
    var le = je(69),
      Me = je(4941),
      ae = je(767),
      Re = je(4140),
      ne = je(37185),
      Ye = je(37179),
      re = je(4917),
      oe = je(4476),
      Ke = je(1539),
      ie = je(1515);

    function Ae(ee, Qe, je) {
      let {
        framing: le,
        owner: Me
      } = je;
      try {
        (0, Ke.logClientErrorFromEveryPage)(Qe, {
          site: "characterPreview",
          step: ee,
          framing: le,
          owner: Me,
          client: Ye.f.client()
        })
      } catch (ae) {
        console.warn("Failed to log the character preview's failure", ae)
      }
    }
    let we = null;
    const fe = [],
      Ne = .6 * Math.PI,
      Pe = (0, le.memo)((0, le.forwardRef)((function(ee, Qe) {
        let {
          onReady: je,
          onDrawn: Ke,
          onSetupFailed: Pe,
          owner: me = "other",
          framing: pe = "player",
          forcedCosmetics: ce,
          sR: ve,
          emotePlaySeq: Se,
          turntableFromYaw: he = null,
          nametag: Ge
        } = ee;
        const Fe = (0, le.useRef)(null),
          {
            width: ge,
            height: te
          } = (0, Me.e)(Fe),
          Be = (0, le.useRef)({
            width: ge,
            height: te
          });
        Be.current = {
          width: ge,
          height: te
        };
        const ze = (0, le.useRef)(null),
          Le = (0, le.useRef)({}),
          Te = (0, le.useRef)({}),
          [Ue, qe] = (0, le.useState)(!1),
          Je = (0, le.useRef)(je);
        Je.current = je;
        const We = (0, le.useRef)(Ke);
        We.current = Ke;
        const Ce = (0, le.useRef)(Pe);
        Ce.current = Pe;
        const ye = (0, le.useRef)(null),
          Ie = (0, le.useRef)(!1),
          He = (0, le.useRef)(Ge);
        He.current = Ge;
        const se = (0, le.useRef)(0),
          be = (0, le.useRef)(!1),
          de = (0, le.useRef)({
            framing: pe,
            owner: me
          }),
          ke = (0, le.useCallback)((() => {
            const ee = ze.current;
            if (!ee || !We.current || Ie.current || !be.current) return;
            const Qe = {};
            ye.current = Qe, queueMicrotask((() => {
              if (ye.current !== Qe) return;
              const je = Promise.all(ae.v.map((Qe => ee.untilDrawn(Qe)))).then((() => !0), (Qe => (console.error("Failed to draw the character preview", Qe), ze.current === ee && ee.isReady() && Ae("draw", Qe, de.current), !1))),
                le = new Promise((ee => {
                  setTimeout((() => {
                    ee(!1)
                  }), 1e4)
                }));
              Promise.race([je, le]).then((je => {
                const le = We.current;
                ze.current === ee && ye.current === Qe && !Ie.current && le && (Ie.current = !0, le(je))
              }))
            }))
          }), []);
        return (0, le.useImperativeHandle)(Qe, (() => {
          const ee = (ee, Qe) => {
            var je;
            (Le.current[ee] = Qe, null !== ce && void 0 !== ce && ce[ee]) || (null === (je = ze.current) || void 0 === je || je.setCosmetic(ee, Qe), ke())
          };
          return {
            updateCosmetic: ee,
            setAllCosmetics(Qe) {
              for (const le of ae.v) {
                var je;
                ee(le, null !== (je = Qe[le]) && void 0 !== je ? je : (0, Re.d)(le))
              }
            },
            isReady() {
              var ee, Qe;
              return null !== (ee = null === (Qe = ze.current) || void 0 === Qe ? void 0 : Qe.isReady()) && void 0 !== ee && ee
            },
            resetCamera() {
              var ee;
              null === (ee = ze.current) || void 0 === ee || ee.resetCamera()
            },
            setOrbit(ee) {
              var Qe;
              null === (Qe = ze.current) || void 0 === Qe || Qe.setOrbit(ee)
            },
            turnCamera(ee) {
              var Qe;
              const je = ne.d[pe];
              null === (Qe = ze.current) || void 0 === Qe || Qe.setOrbit({
                ...je,
                yaw: je.yaw + ee
              })
            },
            async ensureReadyForCapture(ee) {
              var Qe;
              await (null === (Qe = ze.current) || void 0 === Qe ? void 0 : Qe.untilDrawn(ee))
            },
            getDevTools() {
              var ee;
              return null !== (ee = ze.current) && void 0 !== ee && ee.isReady() ? ze.current.dev : null
            },
            hideNametag() {
              var ee;
              return se.current++, null === (ee = ze.current) || void 0 === ee || ee.setNametag(null), () => {
                var ee, Qe;
                (se.current--, 0 === se.current) && (null === (ee = ze.current) || void 0 === ee || ee.setNametag(null !== (Qe = He.current) && void 0 !== Qe ? Qe : null))
              }
            }
          }
        }), [ce, pe, ke]), (0, le.useEffect)((() => {
          const ee = re.b.register(me);
          let Qe = !0;
          const je = ee => {
            const je = ze.current,
              le = Ye.f.openCharacter(Fe.current, pe);
            if (ze.current = le, we = le, je) {
              je.close();
              const {
                width: ee,
                height: Qe
              } = Be.current;
              ee > 0 && Qe > 0 && le.resize(ee, Qe)
            }
            Te.current = {}, qe(!1), le.ready.then((() => {
              if (Qe && ze.current === le)
                if (qe(!0), ee) {
                  le.resetCamera();
                  for (const ee of ae.v) {
                    var je;
                    le.setCosmetic(ee, null !== (je = Le.current[ee]) && void 0 !== je ? je : (0, Re.d)(ee))
                  }
                } else Je.current()
            })).catch((ee => {
              var je;
              (console.error("Failed to set up the character preview", ee), Qe && ze.current === le) && (Ae("setup", ee, de.current), null === (je = Ce.current) || void 0 === je || je.call(Ce))
            }))
          };
          je(!1);
          const le = {
            reopen: () => {
              je(!0)
            }
          };
          return fe.push(le), () => {
            Qe = !1, ee();
            const je = ze.current;
            we === je && (je.resetCamera(), we = null), je.close(), ze.current = null;
            const Me = fe.indexOf(le);
            if (fe.splice(Me, 1), Me === fe.length && Me > 0) {
              const ee = fe[Me - 1];
              queueMicrotask((() => {
                fe.at(-1) === ee && null === we && Ye.f.sharesCharacter() && ee.reopen()
              }))
            }
          }
        }), []), (0, le.useEffect)((() => {
          ge <= 0 || te <= 0 || ze.current.resize(ge, te)
        }), [ge, te]), (0, le.useEffect)((() => {
          if (!Ue) return;
          const ee = Te.current;
          for (const Qe of ae.v) {
            const je = null === ce || void 0 === ce ? void 0 : ce[Qe],
              le = ee[Qe];
            je && je !== le ? ze.current.setCosmetic(Qe, je) : !je && le && Le.current[Qe] && ze.current.setCosmetic(Qe, Le.current[Qe])
          }
          Te.current = {
            ...ce
          }, be.current = !0, ke()
        }), [ce, Ue, ke]), (0, le.useEffect)((() => {
          Ue && ze.current.playEmote(null !== ve && void 0 !== ve ? ve : null)
        }), [ve, Se, Ue]), (0, le.useEffect)((() => {
          Ue && 0 === se.current && ze.current.setNametag(null !== Ge && void 0 !== Ge ? Ge : null)
        }), [Ge, Ue]), (0, le.useEffect)((() => {
          if (!Ue || null === he) return;
          const ee = ze.current,
            {
              pitch: Qe,
              radius: je
            } = ne.d[pe];
          if ((0, oe.b)()) return ee.setOrbit({
            yaw: he + Ne,
            pitch: Qe,
            radius: je
          }), () => {
            we === ee && ee.resetCamera()
          };
          const le = performance.now();
          let Me = 0;
          const ae = Re => {
            ze.current === ee && (ee.setOrbit({
              yaw: he + (Re - le) / 6e3 * 2 * Math.PI,
              pitch: Qe,
              radius: je
            }), Me = requestAnimationFrame(ae))
          };
          return Me = requestAnimationFrame(ae), () => {
            cancelAnimationFrame(Me), we === ee && ee.resetCamera()
          }
        }), [Ue, he]), (0, ie.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Fe
        })
      })))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);