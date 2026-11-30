export const id = 615;
export const ids = [615];
export const modules = {
  54087: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CharacterPreview: () => Bs
    });
    var Ts = fs(53),
      ws = fs(4012),
      Ds = fs(1319),
      Ks = fs(3734),
      ls = fs(35793),
      Fs = fs(5152),
      vs = fs(1357);
    let Us = null;
    const Hs = [],
      as = .6 * Math.PI,
      Bs = (0, Ts.memo)((0, Ts.forwardRef)((function(ss, Qs) {
        let {
          onReady: fs,
          onDrawn: Bs,
          onSetupFailed: Os,
          owner: As = "other",
          framing: Ms = "player",
          forcedCosmetics: ys,
          MK: es,
          emotePlaySeq: ns,
          turntableFromYaw: Ns = null,
          nametag: cs
        } = ss;
        const Gs = (0, Ts.useRef)(null),
          {
            width: Cs,
            height: ks
          } = (0, ws.d)(Gs),
          hs = (0, Ts.useRef)({
            width: Cs,
            height: ks
          });
        hs.current = {
          width: Cs,
          height: ks
        };
        const Zs = (0, Ts.useRef)(null),
          Ls = (0, Ts.useRef)({}),
          ds = (0, Ts.useRef)({}),
          [ts, rs] = (0, Ts.useState)(!1),
          us = (0, Ts.useRef)(fs);
        us.current = fs;
        const Is = (0, Ts.useRef)(Bs);
        Is.current = Bs;
        const ps = (0, Ts.useRef)(Os);
        ps.current = Os;
        const xs = (0, Ts.useRef)(null),
          qs = (0, Ts.useRef)(!1),
          ms = (0, Ts.useRef)(cs);
        ms.current = cs;
        const is = (0, Ts.useRef)(!0),
          Vs = (0, Ts.useRef)(!1),
          Es = (0, Ts.useCallback)((() => {
            const ss = Zs.current;
            if (!ss || !Is.current || qs.current || !Vs.current) return;
            const Qs = {};
            xs.current = Qs, queueMicrotask((() => {
              if (xs.current !== Qs) return;
              const fs = Promise.all(Ds.u.map((Qs => ss.untilDrawn(Qs)))).then((() => !0), (ss => (console.error("Failed to draw the character preview", ss), !1))),
                Ts = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([fs, Ts]).then((fs => {
                const Ts = Is.current;
                Zs.current === ss && xs.current === Qs && !qs.current && Ts && (qs.current = !0, Ts(fs))
              }))
            }))
          }), []);
        return (0, Ts.useImperativeHandle)(Qs, (() => {
          const ss = (ss, Qs) => {
            var fs;
            (Ls.current[ss] = Qs, null !== ys && void 0 !== ys && ys[ss]) || (null === (fs = Zs.current) || void 0 === fs || fs.setCosmetic(ss, Qs), Es())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(Qs) {
              for (const Ts of Ds.u) {
                var fs;
                ss(Ts, null !== (fs = Qs[Ts]) && void 0 !== fs ? fs : (0, Ks.e)(Ts))
              }
            },
            isReady() {
              var ss, Qs;
              return null !== (ss = null === (Qs = Zs.current) || void 0 === Qs ? void 0 : Qs.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = Zs.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var Qs;
              null === (Qs = Zs.current) || void 0 === Qs || Qs.setOrbit(ss)
            },
            turnCamera(ss) {
              var Qs;
              const fs = ls.b[Ms];
              null === (Qs = Zs.current) || void 0 === Qs || Qs.setOrbit({
                ...fs,
                yaw: fs.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var Qs;
              await (null === (Qs = Zs.current) || void 0 === Qs ? void 0 : Qs.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = Zs.current) && void 0 !== ss && ss.isReady() ? Zs.current.dev : null
            },
            setNametagShown(ss) {
              var Qs, fs;
              is.current = ss, null === (Qs = Zs.current) || void 0 === Qs || Qs.setNametag(ss && null !== (fs = ms.current) && void 0 !== fs ? fs : null)
            }
          }
        }), [ys, Ms, Es]), (0, Ts.useEffect)((() => {
          const ss = Fs.c.register(As);
          let Qs = !0;
          const fs = ss => {
            const fs = Zs.current,
              Ts = ls.f.openCharacter(Gs.current, Ms);
            if (Zs.current = Ts, Us = Ts, fs) {
              fs.close();
              const {
                width: ss,
                height: Qs
              } = hs.current;
              ss > 0 && Qs > 0 && Ts.resize(ss, Qs)
            }
            ds.current = {}, rs(!1), Ts.ready.then((() => {
              if (Qs && Zs.current === Ts)
                if (rs(!0), ss) {
                  Ts.resetCamera();
                  for (const ss of Ds.u) {
                    var fs;
                    Ts.setCosmetic(ss, null !== (fs = Ls.current[ss]) && void 0 !== fs ? fs : (0, Ks.e)(ss))
                  }
                } else us.current()
            })).catch((ss => {
              var fs;
              (console.error("Failed to set up the character preview", ss), Qs && Zs.current === Ts) && (null === (fs = ps.current) || void 0 === fs || fs.call(ps))
            }))
          };
          fs(!1);
          const Ts = {
            reopen: () => {
              fs(!0)
            }
          };
          return Hs.push(Ts), () => {
            Qs = !1, ss();
            const fs = Zs.current;
            Us === fs && (fs.resetCamera(), Us = null), fs.close(), Zs.current = null;
            const ws = Hs.indexOf(Ts);
            if (Hs.splice(ws, 1), ws === Hs.length && ws > 0) {
              const ss = Hs[ws - 1];
              queueMicrotask((() => {
                Hs.at(-1) === ss && null === Us && ls.f.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, Ts.useEffect)((() => {
          Cs <= 0 || ks <= 0 || Zs.current.resize(Cs, ks)
        }), [Cs, ks]), (0, Ts.useEffect)((() => {
          if (!ts) return;
          const ss = ds.current;
          for (const Qs of Ds.u) {
            const fs = null === ys || void 0 === ys ? void 0 : ys[Qs],
              Ts = ss[Qs];
            fs && fs !== Ts ? Zs.current.setCosmetic(Qs, fs) : !fs && Ts && Ls.current[Qs] && Zs.current.setCosmetic(Qs, Ls.current[Qs])
          }
          ds.current = {
            ...ys
          }, Vs.current = !0, Es()
        }), [ys, ts, Es]), (0, Ts.useEffect)((() => {
          ts && Zs.current.playEmote(null !== es && void 0 !== es ? es : null)
        }), [es, ns, ts]), (0, Ts.useEffect)((() => {
          ts && is.current && Zs.current.setNametag(null !== cs && void 0 !== cs ? cs : null)
        }), [cs, ts]), (0, Ts.useEffect)((() => {
          if (!ts || null === Ns) return;
          const ss = Zs.current,
            {
              pitch: Qs,
              radius: fs
            } = ls.b[Ms];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return ss.setOrbit({
            yaw: Ns + as,
            pitch: Qs,
            radius: fs
          }), () => {
            Us === ss && ss.resetCamera()
          };
          const Ts = performance.now();
          let ws = 0;
          const Ds = Ks => {
            Zs.current === ss && (ss.setOrbit({
              yaw: Ns + (Ks - Ts) / 6e3 * 2 * Math.PI,
              pitch: Qs,
              radius: fs
            }), ws = requestAnimationFrame(Ds))
          };
          return ws = requestAnimationFrame(Ds), () => {
            cancelAnimationFrame(ws), Us === ss && ss.resetCamera()
          }
        }), [ts, Ns]), (0, vs.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Gs
        })
      })))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);