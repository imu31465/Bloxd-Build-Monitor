export const id = 652;
export const ids = [652];
export const modules = {
  56731: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CharacterPreview: () => ib
    });
    var Yb = Qb(73),
      Vb = Qb(4805),
      Hb = Qb(773),
      Sb = Qb(4084),
      rb = Qb(36893),
      fb = Qb(36881),
      mb = Qb(4777),
      Ab = Qb(4423),
      Fb = Qb(1594),
      wb = Qb(1569);

    function Xb(bb, Lb, Qb) {
      let {
        framing: Yb,
        owner: Vb
      } = Qb;
      try {
        (0, Fb.logClientErrorFromEveryPage)(Lb, {
          site: "characterPreview",
          step: bb,
          framing: Yb,
          owner: Vb,
          client: fb.e.client()
        })
      } catch (Hb) {
        console.warn("Failed to log the character preview's failure", Hb)
      }
    }
    let Gb = null;
    const Tb = [],
      kb = .6 * Math.PI,
      ib = (0, Yb.memo)((0, Yb.forwardRef)((function(bb, Lb) {
        let {
          onReady: Qb,
          onDrawn: Fb,
          onSetupFailed: ib,
          owner: ab = "other",
          framing: lb = "player",
          forcedCosmetics: Nb,
          PA: sb,
          emotePlaySeq: xb,
          turntableFromYaw: zb = null,
          nametag: Pb
        } = bb;
        const gb = (0, Yb.useRef)(null),
          {
            width: Jb,
            height: eb
          } = (0, Vb.c)(gb),
          Kb = (0, Yb.useRef)({
            width: Jb,
            height: eb
          });
        Kb.current = {
          width: Jb,
          height: eb
        };
        const pb = (0, Yb.useRef)(null),
          Mb = (0, Yb.useRef)({}),
          ob = (0, Yb.useRef)({}),
          [jb, Ib] = (0, Yb.useState)(!1),
          Eb = (0, Yb.useRef)(Qb);
        Eb.current = Qb;
        const Ob = (0, Yb.useRef)(Fb);
        Ob.current = Fb;
        const Bb = (0, Yb.useRef)(ib);
        Bb.current = ib;
        const hb = (0, Yb.useRef)(null),
          tb = (0, Yb.useRef)(!1),
          Cb = (0, Yb.useRef)(Pb);
        Cb.current = Pb;
        const qb = (0, Yb.useRef)(0),
          ub = (0, Yb.useRef)(!1),
          cb = (0, Yb.useRef)({
            framing: lb,
            owner: ab
          }),
          yb = (0, Yb.useCallback)((() => {
            const bb = pb.current;
            if (!bb || !Ob.current || tb.current || !ub.current) return;
            const Lb = {};
            hb.current = Lb, queueMicrotask((() => {
              if (hb.current !== Lb) return;
              const Qb = Promise.all(Hb.x.map((Lb => bb.untilDrawn(Lb)))).then((() => !0), (Lb => (console.error("Failed to draw the character preview", Lb), pb.current === bb && bb.isReady() && Xb("draw", Lb, cb.current), !1))),
                Yb = new Promise((bb => {
                  setTimeout((() => {
                    bb(!1)
                  }), 1e4)
                }));
              Promise.race([Qb, Yb]).then((Qb => {
                const Yb = Ob.current;
                pb.current === bb && hb.current === Lb && !tb.current && Yb && (tb.current = !0, Yb(Qb))
              }))
            }))
          }), []);
        return (0, Yb.useImperativeHandle)(Lb, (() => {
          const bb = (bb, Lb) => {
            var Qb;
            (Mb.current[bb] = Lb, null !== Nb && void 0 !== Nb && Nb[bb]) || (null === (Qb = pb.current) || void 0 === Qb || Qb.setCosmetic(bb, Lb), yb())
          };
          return {
            updateCosmetic: bb,
            setAllCosmetics(Lb) {
              for (const Yb of Hb.x) {
                var Qb;
                bb(Yb, null !== (Qb = Lb[Yb]) && void 0 !== Qb ? Qb : (0, Sb.d)(Yb))
              }
            },
            isReady() {
              var bb, Lb;
              return null !== (bb = null === (Lb = pb.current) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
            },
            resetCamera() {
              var bb;
              null === (bb = pb.current) || void 0 === bb || bb.resetCamera()
            },
            setOrbit(bb) {
              var Lb;
              null === (Lb = pb.current) || void 0 === Lb || Lb.setOrbit(bb)
            },
            turnCamera(bb) {
              var Lb;
              const Qb = rb.c[lb];
              null === (Lb = pb.current) || void 0 === Lb || Lb.setOrbit({
                ...Qb,
                yaw: Qb.yaw + bb
              })
            },
            async ensureReadyForCapture(bb) {
              var Lb;
              await (null === (Lb = pb.current) || void 0 === Lb ? void 0 : Lb.untilDrawn(bb))
            },
            getDevTools() {
              var bb;
              return null !== (bb = pb.current) && void 0 !== bb && bb.isReady() ? pb.current.dev : null
            },
            hideNametag() {
              var bb;
              return qb.current++, null === (bb = pb.current) || void 0 === bb || bb.setNametag(null), () => {
                var bb, Lb;
                (qb.current--, 0 === qb.current) && (null === (bb = pb.current) || void 0 === bb || bb.setNametag(null !== (Lb = Cb.current) && void 0 !== Lb ? Lb : null))
              }
            }
          }
        }), [Nb, lb, yb]), (0, Yb.useEffect)((() => {
          const bb = mb.c.register(ab);
          let Lb = !0;
          const Qb = bb => {
            const Qb = pb.current,
              Yb = fb.e.openCharacter(gb.current, lb);
            if (pb.current = Yb, Gb = Yb, Qb) {
              Qb.close();
              const {
                width: bb,
                height: Lb
              } = Kb.current;
              bb > 0 && Lb > 0 && Yb.resize(bb, Lb)
            }
            ob.current = {}, Ib(!1), Yb.ready.then((() => {
              if (Lb && pb.current === Yb)
                if (Ib(!0), bb) {
                  Yb.resetCamera();
                  for (const bb of Hb.x) {
                    var Qb;
                    Yb.setCosmetic(bb, null !== (Qb = Mb.current[bb]) && void 0 !== Qb ? Qb : (0, Sb.d)(bb))
                  }
                } else Eb.current()
            })).catch((bb => {
              var Qb;
              (console.error("Failed to set up the character preview", bb), Lb && pb.current === Yb) && (Xb("setup", bb, cb.current), null === (Qb = Bb.current) || void 0 === Qb || Qb.call(Bb))
            }))
          };
          Qb(!1);
          const Yb = {
            reopen: () => {
              Qb(!0)
            }
          };
          return Tb.push(Yb), () => {
            Lb = !1, bb();
            const Qb = pb.current;
            Gb === Qb && (Qb.resetCamera(), Gb = null), Qb.close(), pb.current = null;
            const Vb = Tb.indexOf(Yb);
            if (Tb.splice(Vb, 1), Vb === Tb.length && Vb > 0) {
              const bb = Tb[Vb - 1];
              queueMicrotask((() => {
                Tb.at(-1) === bb && null === Gb && fb.e.sharesCharacter() && bb.reopen()
              }))
            }
          }
        }), []), (0, Yb.useEffect)((() => {
          Jb <= 0 || eb <= 0 || pb.current.resize(Jb, eb)
        }), [Jb, eb]), (0, Yb.useEffect)((() => {
          if (!jb) return;
          const bb = ob.current;
          for (const Lb of Hb.x) {
            const Qb = null === Nb || void 0 === Nb ? void 0 : Nb[Lb],
              Yb = bb[Lb];
            Qb && Qb !== Yb ? pb.current.setCosmetic(Lb, Qb) : !Qb && Yb && Mb.current[Lb] && pb.current.setCosmetic(Lb, Mb.current[Lb])
          }
          ob.current = {
            ...Nb
          }, ub.current = !0, yb()
        }), [Nb, jb, yb]), (0, Yb.useEffect)((() => {
          jb && pb.current.playEmote(null !== sb && void 0 !== sb ? sb : null)
        }), [sb, xb, jb]), (0, Yb.useEffect)((() => {
          jb && 0 === qb.current && pb.current.setNametag(null !== Pb && void 0 !== Pb ? Pb : null)
        }), [Pb, jb]), (0, Yb.useEffect)((() => {
          if (!jb || null === zb) return;
          const bb = pb.current,
            {
              pitch: Lb,
              radius: Qb
            } = rb.c[lb];
          if ((0, Ab.d)()) return bb.setOrbit({
            yaw: zb + kb,
            pitch: Lb,
            radius: Qb
          }), () => {
            Gb === bb && bb.resetCamera()
          };
          const Yb = performance.now();
          let Vb = 0;
          const Hb = Sb => {
            pb.current === bb && (bb.setOrbit({
              yaw: zb + (Sb - Yb) / 6e3 * 2 * Math.PI,
              pitch: Lb,
              radius: Qb
            }), Vb = requestAnimationFrame(Hb))
          };
          return Vb = requestAnimationFrame(Hb), () => {
            cancelAnimationFrame(Vb), Gb === bb && bb.resetCamera()
          }
        }), [jb, zb]), (0, wb.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: gb
        })
      })))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);