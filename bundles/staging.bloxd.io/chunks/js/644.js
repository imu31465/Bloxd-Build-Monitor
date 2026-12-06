export const id = 644;
export const ids = [644];
export const modules = {
  55973: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CharacterPreview: () => Ts
    });
    var ks = ts(49),
      os = ts(4499),
      Es = ts(727),
      Ps = ts(4059),
      Os = ts(36597),
      zs = ts(4408),
      hs = ts(5040),
      ps = ts(1544),
      xs = ts(1516);

    function Ds(ss, Cs, ts) {
      let {
        framing: ks,
        owner: os
      } = ts;
      try {
        (0, ps.logClientErrorFromEveryPage)(Cs, {
          site: "characterPreview",
          step: ss,
          framing: ks,
          owner: os,
          client: Os.g.client()
        })
      } catch (Es) {
        console.warn("Failed to log the character preview's failure", Es)
      }
    }
    let qs = null;
    const fs = [],
      Hs = .6 * Math.PI,
      Ts = (0, ks.memo)((0, ks.forwardRef)((function(ss, Cs) {
        let {
          onReady: ts,
          onDrawn: ps,
          onSetupFailed: Ts,
          owner: Ms = "other",
          framing: ws = "player",
          forcedCosmetics: Xs,
          iO: As,
          emotePlaySeq: Ss,
          turntableFromYaw: us = null,
          nametag: ns
        } = ss;
        const vs = (0, ks.useRef)(null),
          {
            width: ls,
            height: Vs
          } = (0, os.e)(vs),
          Gs = (0, ks.useRef)({
            width: ls,
            height: Vs
          });
        Gs.current = {
          width: ls,
          height: Vs
        };
        const as = (0, ks.useRef)(null),
          Fs = (0, ks.useRef)({}),
          Bs = (0, ks.useRef)({}),
          [bs, cs] = (0, ks.useState)(!1),
          Ks = (0, ks.useRef)(ts);
        Ks.current = ts;
        const Rs = (0, ks.useRef)(ps);
        Rs.current = ps;
        const Ls = (0, ks.useRef)(Ts);
        Ls.current = Ts;
        const gs = (0, ks.useRef)(null),
          Us = (0, ks.useRef)(!1),
          ys = (0, ks.useRef)(ns);
        ys.current = ns;
        const Ws = (0, ks.useRef)(!0),
          is = (0, ks.useRef)(!1),
          rs = (0, ks.useRef)({
            framing: ws,
            owner: Ms
          }),
          Zs = (0, ks.useCallback)((() => {
            const ss = as.current;
            if (!ss || !Rs.current || Us.current || !is.current) return;
            const Cs = {};
            gs.current = Cs, queueMicrotask((() => {
              if (gs.current !== Cs) return;
              const ts = Promise.all(Es.z.map((Cs => ss.untilDrawn(Cs)))).then((() => !0), (Cs => (console.error("Failed to draw the character preview", Cs), as.current === ss && ss.isReady() && Ds("draw", Cs, rs.current), !1))),
                ks = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([ts, ks]).then((ts => {
                const ks = Rs.current;
                as.current === ss && gs.current === Cs && !Us.current && ks && (Us.current = !0, ks(ts))
              }))
            }))
          }), []);
        return (0, ks.useImperativeHandle)(Cs, (() => {
          const ss = (ss, Cs) => {
            var ts;
            (Fs.current[ss] = Cs, null !== Xs && void 0 !== Xs && Xs[ss]) || (null === (ts = as.current) || void 0 === ts || ts.setCosmetic(ss, Cs), Zs())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(Cs) {
              for (const ks of Es.z) {
                var ts;
                ss(ks, null !== (ts = Cs[ks]) && void 0 !== ts ? ts : (0, Ps.e)(ks))
              }
            },
            isReady() {
              var ss, Cs;
              return null !== (ss = null === (Cs = as.current) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = as.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var Cs;
              null === (Cs = as.current) || void 0 === Cs || Cs.setOrbit(ss)
            },
            turnCamera(ss) {
              var Cs;
              const ts = Os.d[ws];
              null === (Cs = as.current) || void 0 === Cs || Cs.setOrbit({
                ...ts,
                yaw: ts.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var Cs;
              await (null === (Cs = as.current) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = as.current) && void 0 !== ss && ss.isReady() ? as.current.dev : null
            },
            setNametagShown(ss) {
              var Cs, ts;
              Ws.current = ss, null === (Cs = as.current) || void 0 === Cs || Cs.setNametag(ss && null !== (ts = ys.current) && void 0 !== ts ? ts : null)
            }
          }
        }), [Xs, ws, Zs]), (0, ks.useEffect)((() => {
          const ss = zs.d.register(Ms);
          let Cs = !0;
          const ts = ss => {
            const ts = as.current,
              ks = Os.g.openCharacter(vs.current, ws);
            if (as.current = ks, qs = ks, ts) {
              ts.close();
              const {
                width: ss,
                height: Cs
              } = Gs.current;
              ss > 0 && Cs > 0 && ks.resize(ss, Cs)
            }
            Bs.current = {}, cs(!1), ks.ready.then((() => {
              if (Cs && as.current === ks)
                if (cs(!0), ss) {
                  ks.resetCamera();
                  for (const ss of Es.z) {
                    var ts;
                    ks.setCosmetic(ss, null !== (ts = Fs.current[ss]) && void 0 !== ts ? ts : (0, Ps.e)(ss))
                  }
                } else Ks.current()
            })).catch((ss => {
              var ts;
              (console.error("Failed to set up the character preview", ss), Cs && as.current === ks) && (Ds("setup", ss, rs.current), null === (ts = Ls.current) || void 0 === ts || ts.call(Ls))
            }))
          };
          ts(!1);
          const ks = {
            reopen: () => {
              ts(!0)
            }
          };
          return fs.push(ks), () => {
            Cs = !1, ss();
            const ts = as.current;
            qs === ts && (ts.resetCamera(), qs = null), ts.close(), as.current = null;
            const os = fs.indexOf(ks);
            if (fs.splice(os, 1), os === fs.length && os > 0) {
              const ss = fs[os - 1];
              queueMicrotask((() => {
                fs.at(-1) === ss && null === qs && Os.g.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, ks.useEffect)((() => {
          ls <= 0 || Vs <= 0 || as.current.resize(ls, Vs)
        }), [ls, Vs]), (0, ks.useEffect)((() => {
          if (!bs) return;
          const ss = Bs.current;
          for (const Cs of Es.z) {
            const ts = null === Xs || void 0 === Xs ? void 0 : Xs[Cs],
              ks = ss[Cs];
            ts && ts !== ks ? as.current.setCosmetic(Cs, ts) : !ts && ks && Fs.current[Cs] && as.current.setCosmetic(Cs, Fs.current[Cs])
          }
          Bs.current = {
            ...Xs
          }, is.current = !0, Zs()
        }), [Xs, bs, Zs]), (0, ks.useEffect)((() => {
          bs && as.current.playEmote(null !== As && void 0 !== As ? As : null)
        }), [As, Ss, bs]), (0, ks.useEffect)((() => {
          bs && Ws.current && as.current.setNametag(null !== ns && void 0 !== ns ? ns : null)
        }), [ns, bs]), (0, ks.useEffect)((() => {
          if (!bs || null === us) return;
          const ss = as.current,
            {
              pitch: Cs,
              radius: ts
            } = Os.d[ws];
          if ((0, hs.b)()) return ss.setOrbit({
            yaw: us + Hs,
            pitch: Cs,
            radius: ts
          }), () => {
            qs === ss && ss.resetCamera()
          };
          const ks = performance.now();
          let os = 0;
          const Es = Ps => {
            as.current === ss && (ss.setOrbit({
              yaw: us + (Ps - ks) / 6e3 * 2 * Math.PI,
              pitch: Cs,
              radius: ts
            }), os = requestAnimationFrame(Es))
          };
          return os = requestAnimationFrame(Es), () => {
            cancelAnimationFrame(os), qs === ss && ss.resetCamera()
          }
        }), [bs, us]), (0, xs.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: vs
        })
      })))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);