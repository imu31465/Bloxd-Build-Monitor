export const id = 658;
export const ids = [658];
export const modules = {
  56997: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CharacterPreview: () => Ms
    });
    var us = Gs(67),
      ns = Gs(5103),
      cs = Gs(743),
      Es = Gs(4176),
      Ks = Gs(37408),
      bs = Gs(37396),
      os = Gs(5058),
      Zs = Gs(4507),
      Us = Gs(1510),
      Ps = Gs(1481);

    function xs(ss, ws, Gs) {
      let {
        framing: us,
        owner: ns
      } = Gs;
      try {
        (0, Us.logClientErrorFromEveryPage)(ws, {
          site: "characterPreview",
          step: ss,
          framing: us,
          owner: ns,
          client: bs.i.client()
        })
      } catch (cs) {
        console.warn("Failed to log the character preview's failure", cs)
      }
    }
    let qs = null;
    const ks = [],
      Qs = .6 * Math.PI,
      Ms = (0, us.memo)((0, us.forwardRef)((function(ss, ws) {
        let {
          onReady: Gs,
          onDrawn: Us,
          onSetupFailed: Ms,
          owner: ls = "other",
          framing: Cs = "player",
          forcedCosmetics: ms,
          Ab: gs,
          emotePlaySeq: rs,
          turntableFromYaw: Ds = null,
          nametag: ys
        } = ss;
        const Fs = (0, us.useRef)(null),
          {
            width: zs,
            height: Os
          } = (0, ns.e)(Fs),
          Is = (0, us.useRef)({
            width: zs,
            height: Os
          });
        Is.current = {
          width: zs,
          height: Os
        };
        const es = (0, us.useRef)(null),
          Bs = (0, us.useRef)({}),
          Hs = (0, us.useRef)({}),
          [Ts, hs] = (0, us.useState)(!1),
          Ss = (0, us.useRef)(Gs);
        Ss.current = Gs;
        const ts = (0, us.useRef)(Us);
        ts.current = Us;
        const Rs = (0, us.useRef)(Ms);
        Rs.current = Ms;
        const Ws = (0, us.useRef)(null),
          Vs = (0, us.useRef)(!1),
          Ls = (0, us.useRef)(ys);
        Ls.current = ys;
        const ps = (0, us.useRef)(0),
          vs = (0, us.useRef)(!1),
          Ys = (0, us.useRef)({
            framing: Cs,
            owner: ls
          }),
          as = (0, us.useCallback)((() => {
            const ss = es.current;
            if (!ss || !ts.current || Vs.current || !vs.current) return;
            const ws = {};
            Ws.current = ws, queueMicrotask((() => {
              if (Ws.current !== ws) return;
              const Gs = Promise.all(cs.r.map((ws => ss.untilDrawn(ws)))).then((() => !0), (ws => (console.error("Failed to draw the character preview", ws), es.current === ss && ss.isReady() && xs("draw", ws, Ys.current), !1))),
                us = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([Gs, us]).then((Gs => {
                const us = ts.current;
                es.current === ss && Ws.current === ws && !Vs.current && us && (Vs.current = !0, us(Gs))
              }))
            }))
          }), []);
        return (0, us.useImperativeHandle)(ws, (() => {
          const ss = (ss, ws) => {
            var Gs;
            (Bs.current[ss] = ws, null !== ms && void 0 !== ms && ms[ss]) || (null === (Gs = es.current) || void 0 === Gs || Gs.setCosmetic(ss, ws), as())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(ws) {
              for (const us of cs.r) {
                var Gs;
                ss(us, null !== (Gs = ws[us]) && void 0 !== Gs ? Gs : (0, Es.c)(us))
              }
            },
            isReady() {
              var ss, ws;
              return null !== (ss = null === (ws = es.current) || void 0 === ws ? void 0 : ws.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = es.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var ws;
              null === (ws = es.current) || void 0 === ws || ws.setOrbit(ss)
            },
            turnCamera(ss) {
              var ws;
              const Gs = Ks.e[Cs];
              null === (ws = es.current) || void 0 === ws || ws.setOrbit({
                ...Gs,
                yaw: Gs.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var ws;
              await (null === (ws = es.current) || void 0 === ws ? void 0 : ws.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = es.current) && void 0 !== ss && ss.isReady() ? es.current.dev : null
            },
            hideNametag() {
              var ss;
              return ps.current++, null === (ss = es.current) || void 0 === ss || ss.setNametag(null), () => {
                var ss, ws;
                (ps.current--, 0 === ps.current) && (null === (ss = es.current) || void 0 === ss || ss.setNametag(null !== (ws = Ls.current) && void 0 !== ws ? ws : null))
              }
            }
          }
        }), [ms, Cs, as]), (0, us.useEffect)((() => {
          const ss = os.b.register(ls);
          let ws = !0;
          const Gs = ss => {
            const Gs = es.current,
              us = bs.i.openCharacter(Fs.current, Cs);
            if (es.current = us, qs = us, Gs) {
              Gs.close();
              const {
                width: ss,
                height: ws
              } = Is.current;
              ss > 0 && ws > 0 && us.resize(ss, ws)
            }
            Hs.current = {}, hs(!1), us.ready.then((() => {
              if (ws && es.current === us)
                if (hs(!0), ss) {
                  us.resetCamera();
                  for (const ss of cs.r) {
                    var Gs;
                    us.setCosmetic(ss, null !== (Gs = Bs.current[ss]) && void 0 !== Gs ? Gs : (0, Es.c)(ss))
                  }
                } else Ss.current()
            })).catch((ss => {
              var Gs;
              (console.error("Failed to set up the character preview", ss), ws && es.current === us) && (xs("setup", ss, Ys.current), null === (Gs = Rs.current) || void 0 === Gs || Gs.call(Rs))
            }))
          };
          Gs(!1);
          const us = {
            reopen: () => {
              Gs(!0)
            }
          };
          return ks.push(us), () => {
            ws = !1, ss();
            const Gs = es.current;
            qs === Gs && (Gs.resetCamera(), qs = null), Gs.close(), es.current = null;
            const ns = ks.indexOf(us);
            if (ks.splice(ns, 1), ns === ks.length && ns > 0) {
              const ss = ks[ns - 1];
              queueMicrotask((() => {
                ks.at(-1) === ss && null === qs && bs.i.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, us.useEffect)((() => {
          zs <= 0 || Os <= 0 || es.current.resize(zs, Os)
        }), [zs, Os]), (0, us.useEffect)((() => {
          if (!Ts) return;
          const ss = Hs.current;
          for (const ws of cs.r) {
            const Gs = null === ms || void 0 === ms ? void 0 : ms[ws],
              us = ss[ws];
            Gs && Gs !== us ? es.current.setCosmetic(ws, Gs) : !Gs && us && Bs.current[ws] && es.current.setCosmetic(ws, Bs.current[ws])
          }
          Hs.current = {
            ...ms
          }, vs.current = !0, as()
        }), [ms, Ts, as]), (0, us.useEffect)((() => {
          Ts && es.current.playEmote(null !== gs && void 0 !== gs ? gs : null)
        }), [gs, rs, Ts]), (0, us.useEffect)((() => {
          Ts && 0 === ps.current && es.current.setNametag(null !== ys && void 0 !== ys ? ys : null)
        }), [ys, Ts]), (0, us.useEffect)((() => {
          if (!Ts || null === Ds) return;
          const ss = es.current,
            {
              pitch: ws,
              radius: Gs
            } = Ks.e[Cs];
          if ((0, Zs.b)()) return ss.setOrbit({
            yaw: Ds + Qs,
            pitch: ws,
            radius: Gs
          }), () => {
            qs === ss && ss.resetCamera()
          };
          const us = performance.now();
          let ns = 0;
          const cs = Es => {
            es.current === ss && (ss.setOrbit({
              yaw: Ds + (Es - us) / 6e3 * 2 * Math.PI,
              pitch: ws,
              radius: Gs
            }), ns = requestAnimationFrame(cs))
          };
          return ns = requestAnimationFrame(cs), () => {
            cancelAnimationFrame(ns), qs === ss && ss.resetCamera()
          }
        }), [Ts, Ds]), (0, Ps.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Fs
        })
      })))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);