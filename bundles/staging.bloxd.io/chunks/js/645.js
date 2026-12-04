export const id = 645;
export const ids = [645];
export const modules = {
  56005: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CharacterPreview: () => Fs
    });
    var fs = xs(66),
      Bs = xs(4454),
      Gs = xs(776),
      Ys = xs(4029),
      Xs = xs(36740),
      rs = xs(4359),
      Es = xs(4989),
      qs = xs(1538),
      Ns = xs(1518);

    function Ks(ss, ds, xs) {
      let {
        framing: fs,
        owner: Bs
      } = xs;
      try {
        (0, qs.logClientErrorFromEveryPage)(ds, {
          site: "characterPreview",
          step: ss,
          framing: fs,
          owner: Bs,
          client: Xs.j.client()
        })
      } catch (Gs) {
        console.warn("Failed to log the character preview's failure", Gs)
      }
    }
    let ws = null;
    const Ls = [],
      Vs = .6 * Math.PI,
      Fs = (0, fs.memo)((0, fs.forwardRef)((function(ss, ds) {
        let {
          onReady: xs,
          onDrawn: qs,
          onSetupFailed: Fs,
          owner: is = "other",
          framing: Os = "player",
          forcedCosmetics: ps,
          CY: us,
          emotePlaySeq: gs,
          turntableFromYaw: es = null,
          nametag: Rs
        } = ss;
        const Ss = (0, fs.useRef)(null),
          {
            width: bs,
            height: Ws
          } = (0, Bs.b)(Ss),
          cs = (0, fs.useRef)({
            width: bs,
            height: Ws
          });
        cs.current = {
          width: bs,
          height: Ws
        };
        const Hs = (0, fs.useRef)(null),
          vs = (0, fs.useRef)({}),
          Us = (0, fs.useRef)({}),
          [Ts, ys] = (0, fs.useState)(!1),
          Zs = (0, fs.useRef)(xs);
        Zs.current = xs;
        const Cs = (0, fs.useRef)(qs);
        Cs.current = qs;
        const As = (0, fs.useRef)(Fs);
        As.current = Fs;
        const zs = (0, fs.useRef)(null),
          as = (0, fs.useRef)(!1),
          ls = (0, fs.useRef)(Rs);
        ls.current = Rs;
        const os = (0, fs.useRef)(!0),
          ms = (0, fs.useRef)(!1),
          Is = (0, fs.useRef)({
            framing: Os,
            owner: is
          }),
          Qs = (0, fs.useCallback)((() => {
            const ss = Hs.current;
            if (!ss || !Cs.current || as.current || !ms.current) return;
            const ds = {};
            zs.current = ds, queueMicrotask((() => {
              if (zs.current !== ds) return;
              const xs = Promise.all(Gs.v.map((ds => ss.untilDrawn(ds)))).then((() => !0), (ds => (console.error("Failed to draw the character preview", ds), Hs.current === ss && ss.isReady() && Ks("draw", ds, Is.current), !1))),
                fs = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([xs, fs]).then((xs => {
                const fs = Cs.current;
                Hs.current === ss && zs.current === ds && !as.current && fs && (as.current = !0, fs(xs))
              }))
            }))
          }), []);
        return (0, fs.useImperativeHandle)(ds, (() => {
          const ss = (ss, ds) => {
            var xs;
            (vs.current[ss] = ds, null !== ps && void 0 !== ps && ps[ss]) || (null === (xs = Hs.current) || void 0 === xs || xs.setCosmetic(ss, ds), Qs())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(ds) {
              for (const fs of Gs.v) {
                var xs;
                ss(fs, null !== (xs = ds[fs]) && void 0 !== xs ? xs : (0, Ys.b)(fs))
              }
            },
            isReady() {
              var ss, ds;
              return null !== (ss = null === (ds = Hs.current) || void 0 === ds ? void 0 : ds.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = Hs.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var ds;
              null === (ds = Hs.current) || void 0 === ds || ds.setOrbit(ss)
            },
            turnCamera(ss) {
              var ds;
              const xs = Xs.b[Os];
              null === (ds = Hs.current) || void 0 === ds || ds.setOrbit({
                ...xs,
                yaw: xs.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var ds;
              await (null === (ds = Hs.current) || void 0 === ds ? void 0 : ds.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = Hs.current) && void 0 !== ss && ss.isReady() ? Hs.current.dev : null
            },
            setNametagShown(ss) {
              var ds, xs;
              os.current = ss, null === (ds = Hs.current) || void 0 === ds || ds.setNametag(ss && null !== (xs = ls.current) && void 0 !== xs ? xs : null)
            }
          }
        }), [ps, Os, Qs]), (0, fs.useEffect)((() => {
          const ss = rs.e.register(is);
          let ds = !0;
          const xs = ss => {
            const xs = Hs.current,
              fs = Xs.j.openCharacter(Ss.current, Os);
            if (Hs.current = fs, ws = fs, xs) {
              xs.close();
              const {
                width: ss,
                height: ds
              } = cs.current;
              ss > 0 && ds > 0 && fs.resize(ss, ds)
            }
            Us.current = {}, ys(!1), fs.ready.then((() => {
              if (ds && Hs.current === fs)
                if (ys(!0), ss) {
                  fs.resetCamera();
                  for (const ss of Gs.v) {
                    var xs;
                    fs.setCosmetic(ss, null !== (xs = vs.current[ss]) && void 0 !== xs ? xs : (0, Ys.b)(ss))
                  }
                } else Zs.current()
            })).catch((ss => {
              var xs;
              (console.error("Failed to set up the character preview", ss), ds && Hs.current === fs) && (Ks("setup", ss, Is.current), null === (xs = As.current) || void 0 === xs || xs.call(As))
            }))
          };
          xs(!1);
          const fs = {
            reopen: () => {
              xs(!0)
            }
          };
          return Ls.push(fs), () => {
            ds = !1, ss();
            const xs = Hs.current;
            ws === xs && (xs.resetCamera(), ws = null), xs.close(), Hs.current = null;
            const Bs = Ls.indexOf(fs);
            if (Ls.splice(Bs, 1), Bs === Ls.length && Bs > 0) {
              const ss = Ls[Bs - 1];
              queueMicrotask((() => {
                Ls.at(-1) === ss && null === ws && Xs.j.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, fs.useEffect)((() => {
          bs <= 0 || Ws <= 0 || Hs.current.resize(bs, Ws)
        }), [bs, Ws]), (0, fs.useEffect)((() => {
          if (!Ts) return;
          const ss = Us.current;
          for (const ds of Gs.v) {
            const xs = null === ps || void 0 === ps ? void 0 : ps[ds],
              fs = ss[ds];
            xs && xs !== fs ? Hs.current.setCosmetic(ds, xs) : !xs && fs && vs.current[ds] && Hs.current.setCosmetic(ds, vs.current[ds])
          }
          Us.current = {
            ...ps
          }, ms.current = !0, Qs()
        }), [ps, Ts, Qs]), (0, fs.useEffect)((() => {
          Ts && Hs.current.playEmote(null !== us && void 0 !== us ? us : null)
        }), [us, gs, Ts]), (0, fs.useEffect)((() => {
          Ts && os.current && Hs.current.setNametag(null !== Rs && void 0 !== Rs ? Rs : null)
        }), [Rs, Ts]), (0, fs.useEffect)((() => {
          if (!Ts || null === es) return;
          const ss = Hs.current,
            {
              pitch: ds,
              radius: xs
            } = Xs.b[Os];
          if ((0, Es.c)()) return ss.setOrbit({
            yaw: es + Vs,
            pitch: ds,
            radius: xs
          }), () => {
            ws === ss && ss.resetCamera()
          };
          const fs = performance.now();
          let Bs = 0;
          const Gs = Ys => {
            Hs.current === ss && (ss.setOrbit({
              yaw: es + (Ys - fs) / 6e3 * 2 * Math.PI,
              pitch: ds,
              radius: xs
            }), Bs = requestAnimationFrame(Gs))
          };
          return Bs = requestAnimationFrame(Gs), () => {
            cancelAnimationFrame(Bs), ws === ss && ss.resetCamera()
          }
        }), [Ts, es]), (0, Ns.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Ss
        })
      })))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);