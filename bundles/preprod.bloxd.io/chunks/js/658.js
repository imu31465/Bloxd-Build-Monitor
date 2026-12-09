export const id = 658;
export const ids = [658];
export const modules = {
  57269: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CharacterPreview: () => it
    });
    var Lt = ht(64),
      Rt = ht(5143),
      At = ht(752),
      bt = ht(4218),
      Ut = ht(37510),
      Gt = ht(37499),
      et = ht(5101),
      kt = ht(4554),
      mt = ht(1532),
      Tt = ht(1504);

    function Ot(tt, pt, ht) {
      let {
        framing: Lt,
        owner: Rt
      } = ht;
      try {
        (0, mt.logClientErrorFromEveryPage)(pt, {
          site: "characterPreview",
          step: tt,
          framing: Lt,
          owner: Rt,
          client: Gt.j.client()
        })
      } catch (At) {
        console.warn("Failed to log the character preview's failure", At)
      }
    }
    let rt = null;
    const ft = [],
      Kt = .6 * Math.PI,
      it = (0, Lt.memo)((0, Lt.forwardRef)((function(tt, pt) {
        let {
          onReady: ht,
          onDrawn: mt,
          onSetupFailed: it,
          owner: qt = "other",
          framing: ot = "player",
          forcedCosmetics: It,
          ak: Qt,
          emotePlaySeq: Yt,
          turntableFromYaw: Bt = null,
          nametag: Dt
        } = tt;
        const Mt = (0, Lt.useRef)(null),
          {
            width: Ct,
            height: jt
          } = (0, Rt.e)(Mt),
          lt = (0, Lt.useRef)({
            width: Ct,
            height: jt
          });
        lt.current = {
          width: Ct,
          height: jt
        };
        const Xt = (0, Lt.useRef)(null),
          st = (0, Lt.useRef)({}),
          dt = (0, Lt.useRef)({}),
          [Wt, ut] = (0, Lt.useState)(!1),
          Pt = (0, Lt.useRef)(ht);
        Pt.current = ht;
        const gt = (0, Lt.useRef)(mt);
        gt.current = mt;
        const Ft = (0, Lt.useRef)(it);
        Ft.current = it;
        const nt = (0, Lt.useRef)(null),
          vt = (0, Lt.useRef)(!1),
          Zt = (0, Lt.useRef)(Dt);
        Zt.current = Dt;
        const yt = (0, Lt.useRef)(0),
          Nt = (0, Lt.useRef)(!1),
          wt = (0, Lt.useRef)({
            framing: ot,
            owner: qt
          }),
          xt = (0, Lt.useCallback)((() => {
            const tt = Xt.current;
            if (!tt || !gt.current || vt.current || !Nt.current) return;
            const pt = {};
            nt.current = pt, queueMicrotask((() => {
              if (nt.current !== pt) return;
              const ht = Promise.all(At.y.map((pt => tt.untilDrawn(pt)))).then((() => !0), (pt => (console.error("Failed to draw the character preview", pt), Xt.current === tt && tt.isReady() && Ot("draw", pt, wt.current), !1))),
                Lt = new Promise((tt => {
                  setTimeout((() => {
                    tt(!1)
                  }), 1e4)
                }));
              Promise.race([ht, Lt]).then((ht => {
                const Lt = gt.current;
                Xt.current === tt && nt.current === pt && !vt.current && Lt && (vt.current = !0, Lt(ht))
              }))
            }))
          }), []);
        return (0, Lt.useImperativeHandle)(pt, (() => {
          const tt = (tt, pt) => {
            var ht;
            (st.current[tt] = pt, null !== It && void 0 !== It && It[tt]) || (null === (ht = Xt.current) || void 0 === ht || ht.setCosmetic(tt, pt), xt())
          };
          return {
            updateCosmetic: tt,
            setAllCosmetics(pt) {
              for (const Lt of At.y) {
                var ht;
                tt(Lt, null !== (ht = pt[Lt]) && void 0 !== ht ? ht : (0, bt.d)(Lt))
              }
            },
            isReady() {
              var tt, pt;
              return null !== (tt = null === (pt = Xt.current) || void 0 === pt ? void 0 : pt.isReady()) && void 0 !== tt && tt
            },
            resetCamera() {
              var tt;
              null === (tt = Xt.current) || void 0 === tt || tt.resetCamera()
            },
            setOrbit(tt) {
              var pt;
              null === (pt = Xt.current) || void 0 === pt || pt.setOrbit(tt)
            },
            turnCamera(tt) {
              var pt;
              const ht = Ut.e[ot];
              null === (pt = Xt.current) || void 0 === pt || pt.setOrbit({
                ...ht,
                yaw: ht.yaw + tt
              })
            },
            async ensureReadyForCapture(tt) {
              var pt;
              await (null === (pt = Xt.current) || void 0 === pt ? void 0 : pt.untilDrawn(tt))
            },
            getDevTools() {
              var tt;
              return null !== (tt = Xt.current) && void 0 !== tt && tt.isReady() ? Xt.current.dev : null
            },
            hideNametag() {
              var tt;
              return yt.current++, null === (tt = Xt.current) || void 0 === tt || tt.setNametag(null), () => {
                var tt, pt;
                (yt.current--, 0 === yt.current) && (null === (tt = Xt.current) || void 0 === tt || tt.setNametag(null !== (pt = Zt.current) && void 0 !== pt ? pt : null))
              }
            }
          }
        }), [It, ot, xt]), (0, Lt.useEffect)((() => {
          const tt = et.d.register(qt);
          let pt = !0;
          const ht = tt => {
            const ht = Xt.current,
              Lt = Gt.j.openCharacter(Mt.current, ot);
            if (Xt.current = Lt, rt = Lt, ht) {
              ht.close();
              const {
                width: tt,
                height: pt
              } = lt.current;
              tt > 0 && pt > 0 && Lt.resize(tt, pt)
            }
            dt.current = {}, ut(!1), Lt.ready.then((() => {
              if (pt && Xt.current === Lt)
                if (ut(!0), tt) {
                  Lt.resetCamera();
                  for (const tt of At.y) {
                    var ht;
                    Lt.setCosmetic(tt, null !== (ht = st.current[tt]) && void 0 !== ht ? ht : (0, bt.d)(tt))
                  }
                } else Pt.current()
            })).catch((tt => {
              var ht;
              (console.error("Failed to set up the character preview", tt), pt && Xt.current === Lt) && (Ot("setup", tt, wt.current), null === (ht = Ft.current) || void 0 === ht || ht.call(Ft))
            }))
          };
          ht(!1);
          const Lt = {
            reopen: () => {
              ht(!0)
            }
          };
          return ft.push(Lt), () => {
            pt = !1, tt();
            const ht = Xt.current;
            rt === ht && (ht.resetCamera(), rt = null), ht.close(), Xt.current = null;
            const Rt = ft.indexOf(Lt);
            if (ft.splice(Rt, 1), Rt === ft.length && Rt > 0) {
              const tt = ft[Rt - 1];
              queueMicrotask((() => {
                ft.at(-1) === tt && null === rt && Gt.j.sharesCharacter() && tt.reopen()
              }))
            }
          }
        }), []), (0, Lt.useEffect)((() => {
          Ct <= 0 || jt <= 0 || Xt.current.resize(Ct, jt)
        }), [Ct, jt]), (0, Lt.useEffect)((() => {
          if (!Wt) return;
          const tt = dt.current;
          for (const pt of At.y) {
            const ht = null === It || void 0 === It ? void 0 : It[pt],
              Lt = tt[pt];
            ht && ht !== Lt ? Xt.current.setCosmetic(pt, ht) : !ht && Lt && st.current[pt] && Xt.current.setCosmetic(pt, st.current[pt])
          }
          dt.current = {
            ...It
          }, Nt.current = !0, xt()
        }), [It, Wt, xt]), (0, Lt.useEffect)((() => {
          Wt && Xt.current.playEmote(null !== Qt && void 0 !== Qt ? Qt : null)
        }), [Qt, Yt, Wt]), (0, Lt.useEffect)((() => {
          Wt && 0 === yt.current && Xt.current.setNametag(null !== Dt && void 0 !== Dt ? Dt : null)
        }), [Dt, Wt]), (0, Lt.useEffect)((() => {
          if (!Wt || null === Bt) return;
          const tt = Xt.current,
            {
              pitch: pt,
              radius: ht
            } = Ut.e[ot];
          if ((0, kt.c)()) return tt.setOrbit({
            yaw: Bt + Kt,
            pitch: pt,
            radius: ht
          }), () => {
            rt === tt && tt.resetCamera()
          };
          const Lt = performance.now();
          let Rt = 0;
          const At = bt => {
            Xt.current === tt && (tt.setOrbit({
              yaw: Bt + (bt - Lt) / 6e3 * 2 * Math.PI,
              pitch: pt,
              radius: ht
            }), Rt = requestAnimationFrame(At))
          };
          return Rt = requestAnimationFrame(At), () => {
            cancelAnimationFrame(Rt), rt === tt && tt.resetCamera()
          }
        }), [Wt, Bt]), (0, Tt.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Mt
        })
      })))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);