export const id = 644;
export const ids = [644];
export const modules = {
  56019: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CharacterPreview: () => is
    });
    var Ps = qs(60),
      as = qs(4409),
      Ys = qs(789),
      bs = qs(4016),
      gs = qs(36498),
      vs = qs(4332),
      Fs = qs(4925),
      zs = qs(1578),
      Xs = qs(1552);

    function ds(ss, Ms, qs) {
      let {
        framing: Ps,
        owner: as
      } = qs;
      try {
        (0, zs.logClientErrorFromEveryPage)(Ms, {
          site: "characterPreview",
          step: ss,
          framing: Ps,
          owner: as,
          client: gs.h.client()
        })
      } catch (Ys) {
        console.warn("Failed to log the character preview's failure", Ys)
      }
    }
    let os = null;
    const Bs = [],
      Os = .6 * Math.PI,
      is = (0, Ps.memo)((0, Ps.forwardRef)((function(ss, Ms) {
        let {
          onReady: qs,
          onDrawn: zs,
          onSetupFailed: is,
          owner: Ds = "other",
          framing: ts = "player",
          forcedCosmetics: Gs,
          ig: Zs,
          emotePlaySeq: Us,
          turntableFromYaw: Qs = null,
          nametag: Ws
        } = ss;
        const Es = (0, Ps.useRef)(null),
          {
            width: cs,
            height: Ss
          } = (0, as.d)(Es),
          ps = (0, Ps.useRef)({
            width: cs,
            height: Ss
          });
        ps.current = {
          width: cs,
          height: Ss
        };
        const Hs = (0, Ps.useRef)(null),
          Ks = (0, Ps.useRef)({}),
          ns = (0, Ps.useRef)({}),
          [Is, ks] = (0, Ps.useState)(!1),
          xs = (0, Ps.useRef)(qs);
        xs.current = qs;
        const Ls = (0, Ps.useRef)(zs);
        Ls.current = zs;
        const Ts = (0, Ps.useRef)(is);
        Ts.current = is;
        const ls = (0, Ps.useRef)(null),
          As = (0, Ps.useRef)(!1),
          fs = (0, Ps.useRef)(Ws);
        fs.current = Ws;
        const Rs = (0, Ps.useRef)(!0),
          ys = (0, Ps.useRef)(!1),
          Cs = (0, Ps.useRef)({
            framing: ts,
            owner: Ds
          }),
          es = (0, Ps.useCallback)((() => {
            const ss = Hs.current;
            if (!ss || !Ls.current || As.current || !ys.current) return;
            const Ms = {};
            ls.current = Ms, queueMicrotask((() => {
              if (ls.current !== Ms) return;
              const qs = Promise.all(Ys.t.map((Ms => ss.untilDrawn(Ms)))).then((() => !0), (Ms => (console.error("Failed to draw the character preview", Ms), Hs.current === ss && ss.isReady() && ds("draw", Ms, Cs.current), !1))),
                Ps = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([qs, Ps]).then((qs => {
                const Ps = Ls.current;
                Hs.current === ss && ls.current === Ms && !As.current && Ps && (As.current = !0, Ps(qs))
              }))
            }))
          }), []);
        return (0, Ps.useImperativeHandle)(Ms, (() => {
          const ss = (ss, Ms) => {
            var qs;
            (Ks.current[ss] = Ms, null !== Gs && void 0 !== Gs && Gs[ss]) || (null === (qs = Hs.current) || void 0 === qs || qs.setCosmetic(ss, Ms), es())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(Ms) {
              for (const Ps of Ys.t) {
                var qs;
                ss(Ps, null !== (qs = Ms[Ps]) && void 0 !== qs ? qs : (0, bs.e)(Ps))
              }
            },
            isReady() {
              var ss, Ms;
              return null !== (ss = null === (Ms = Hs.current) || void 0 === Ms ? void 0 : Ms.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = Hs.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var Ms;
              null === (Ms = Hs.current) || void 0 === Ms || Ms.setOrbit(ss)
            },
            turnCamera(ss) {
              var Ms;
              const qs = gs.c[ts];
              null === (Ms = Hs.current) || void 0 === Ms || Ms.setOrbit({
                ...qs,
                yaw: qs.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var Ms;
              await (null === (Ms = Hs.current) || void 0 === Ms ? void 0 : Ms.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = Hs.current) && void 0 !== ss && ss.isReady() ? Hs.current.dev : null
            },
            setNametagShown(ss) {
              var Ms, qs;
              Rs.current = ss, null === (Ms = Hs.current) || void 0 === Ms || Ms.setNametag(ss && null !== (qs = fs.current) && void 0 !== qs ? qs : null)
            }
          }
        }), [Gs, ts, es]), (0, Ps.useEffect)((() => {
          const ss = vs.c.register(Ds);
          let Ms = !0;
          const qs = ss => {
            const qs = Hs.current,
              Ps = gs.h.openCharacter(Es.current, ts);
            if (Hs.current = Ps, os = Ps, qs) {
              qs.close();
              const {
                width: ss,
                height: Ms
              } = ps.current;
              ss > 0 && Ms > 0 && Ps.resize(ss, Ms)
            }
            ns.current = {}, ks(!1), Ps.ready.then((() => {
              if (Ms && Hs.current === Ps)
                if (ks(!0), ss) {
                  Ps.resetCamera();
                  for (const ss of Ys.t) {
                    var qs;
                    Ps.setCosmetic(ss, null !== (qs = Ks.current[ss]) && void 0 !== qs ? qs : (0, bs.e)(ss))
                  }
                } else xs.current()
            })).catch((ss => {
              var qs;
              (console.error("Failed to set up the character preview", ss), Ms && Hs.current === Ps) && (ds("setup", ss, Cs.current), null === (qs = Ts.current) || void 0 === qs || qs.call(Ts))
            }))
          };
          qs(!1);
          const Ps = {
            reopen: () => {
              qs(!0)
            }
          };
          return Bs.push(Ps), () => {
            Ms = !1, ss();
            const qs = Hs.current;
            os === qs && (qs.resetCamera(), os = null), qs.close(), Hs.current = null;
            const as = Bs.indexOf(Ps);
            if (Bs.splice(as, 1), as === Bs.length && as > 0) {
              const ss = Bs[as - 1];
              queueMicrotask((() => {
                Bs.at(-1) === ss && null === os && gs.h.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, Ps.useEffect)((() => {
          cs <= 0 || Ss <= 0 || Hs.current.resize(cs, Ss)
        }), [cs, Ss]), (0, Ps.useEffect)((() => {
          if (!Is) return;
          const ss = ns.current;
          for (const Ms of Ys.t) {
            const qs = null === Gs || void 0 === Gs ? void 0 : Gs[Ms],
              Ps = ss[Ms];
            qs && qs !== Ps ? Hs.current.setCosmetic(Ms, qs) : !qs && Ps && Ks.current[Ms] && Hs.current.setCosmetic(Ms, Ks.current[Ms])
          }
          ns.current = {
            ...Gs
          }, ys.current = !0, es()
        }), [Gs, Is, es]), (0, Ps.useEffect)((() => {
          Is && Hs.current.playEmote(null !== Zs && void 0 !== Zs ? Zs : null)
        }), [Zs, Us, Is]), (0, Ps.useEffect)((() => {
          Is && Rs.current && Hs.current.setNametag(null !== Ws && void 0 !== Ws ? Ws : null)
        }), [Ws, Is]), (0, Ps.useEffect)((() => {
          if (!Is || null === Qs) return;
          const ss = Hs.current,
            {
              pitch: Ms,
              radius: qs
            } = gs.c[ts];
          if ((0, Fs.d)()) return ss.setOrbit({
            yaw: Qs + Os,
            pitch: Ms,
            radius: qs
          }), () => {
            os === ss && ss.resetCamera()
          };
          const Ps = performance.now();
          let as = 0;
          const Ys = bs => {
            Hs.current === ss && (ss.setOrbit({
              yaw: Qs + (bs - Ps) / 6e3 * 2 * Math.PI,
              pitch: Ms,
              radius: qs
            }), as = requestAnimationFrame(Ys))
          };
          return as = requestAnimationFrame(Ys), () => {
            cancelAnimationFrame(as), os === ss && ss.resetCamera()
          }
        }), [Is, Qs]), (0, Xs.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Es
        })
      })))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);