export const id = 611;
export const ids = [611];
export const modules = {
  45266: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CharacterPreview: () => It
    });
    var dt = bt(44),
      qt = bt(3886),
      Kt = bt(1261),
      Wt = bt(3611),
      Dt = bt(35503),
      Qt = bt(4876),
      Ct = bt(1317);
    let Jt = null;
    const Vt = [],
      pt = .6 * Math.PI,
      It = (0, dt.memo)((0, dt.forwardRef)((function(tt, jt) {
        let {
          onReady: bt,
          onDrawn: It,
          onSetupFailed: Tt,
          owner: nt = "other",
          framing: ot = "player",
          forcedCosmetics: rt,
          aD: it,
          emotePlaySeq: Rt,
          turntableFromYaw: zt = null,
          nametag: lt
        } = tt;
        const Bt = (0, dt.useRef)(null),
          {
            width: Yt,
            height: Nt
          } = (0, qt.c)(Bt),
          vt = (0, dt.useRef)({
            width: Yt,
            height: Nt
          });
        vt.current = {
          width: Yt,
          height: Nt
        };
        const Ot = (0, dt.useRef)(null),
          St = (0, dt.useRef)({}),
          Mt = (0, dt.useRef)({}),
          [Ht, ct] = (0, dt.useState)(!1),
          st = (0, dt.useRef)(bt);
        st.current = bt;
        const mt = (0, dt.useRef)(It);
        mt.current = It;
        const et = (0, dt.useRef)(Tt);
        et.current = Tt;
        const Ut = (0, dt.useRef)(null),
          Gt = (0, dt.useRef)(!1),
          xt = (0, dt.useRef)(lt);
        xt.current = lt;
        const ht = (0, dt.useRef)(!0),
          Zt = (0, dt.useRef)(!1),
          Pt = (0, dt.useCallback)((() => {
            const tt = Ot.current;
            if (!tt || !mt.current || Gt.current || !Zt.current) return;
            const jt = {};
            Ut.current = jt, queueMicrotask((() => {
              if (Ut.current !== jt) return;
              const bt = Promise.all(Kt.t.map((jt => tt.untilDrawn(jt)))).then((() => !0), (tt => (console.error("Failed to draw the character preview", tt), !1))),
                dt = new Promise((tt => {
                  setTimeout((() => {
                    tt(!1)
                  }), 1e4)
                }));
              Promise.race([bt, dt]).then((bt => {
                const dt = mt.current;
                Ot.current === tt && Ut.current === jt && !Gt.current && dt && (Gt.current = !0, dt(bt))
              }))
            }))
          }), []);
        return (0, dt.useImperativeHandle)(jt, (() => {
          const tt = (tt, jt) => {
            var bt;
            (St.current[tt] = jt, null !== rt && void 0 !== rt && rt[tt]) || (null === (bt = Ot.current) || void 0 === bt || bt.setCosmetic(tt, jt), Pt())
          };
          return {
            updateCosmetic: tt,
            setAllCosmetics(jt) {
              for (const dt of Kt.t) {
                var bt;
                tt(dt, null !== (bt = jt[dt]) && void 0 !== bt ? bt : (0, Wt.e)(dt))
              }
            },
            isReady() {
              var tt, jt;
              return null !== (tt = null === (jt = Ot.current) || void 0 === jt ? void 0 : jt.isReady()) && void 0 !== tt && tt
            },
            resetCamera() {
              var tt;
              null === (tt = Ot.current) || void 0 === tt || tt.resetCamera()
            },
            setOrbit(tt) {
              var jt;
              null === (jt = Ot.current) || void 0 === jt || jt.setOrbit(tt)
            },
            turnCamera(tt) {
              var jt;
              const bt = Dt.b[ot];
              null === (jt = Ot.current) || void 0 === jt || jt.setOrbit({
                ...bt,
                yaw: bt.yaw + tt
              })
            },
            async ensureReadyForCapture(tt) {
              var jt;
              await (null === (jt = Ot.current) || void 0 === jt ? void 0 : jt.untilDrawn(tt))
            },
            getDevTools() {
              var tt;
              return null !== (tt = Ot.current) && void 0 !== tt && tt.isReady() ? Ot.current.dev : null
            },
            setNametagShown(tt) {
              var jt, bt;
              ht.current = tt, null === (jt = Ot.current) || void 0 === jt || jt.setNametag(tt && null !== (bt = xt.current) && void 0 !== bt ? bt : null)
            }
          }
        }), [rt, ot, Pt]), (0, dt.useEffect)((() => {
          const tt = Qt.d.register(nt);
          let jt = !0;
          const bt = tt => {
            const bt = Ot.current,
              dt = Dt.g.openCharacter(Bt.current, ot);
            if (Ot.current = dt, Jt = dt, bt) {
              bt.close();
              const {
                width: tt,
                height: jt
              } = vt.current;
              tt > 0 && jt > 0 && dt.resize(tt, jt)
            }
            Mt.current = {}, ct(!1), dt.ready.then((() => {
              if (jt && Ot.current === dt)
                if (ct(!0), tt) {
                  dt.resetCamera();
                  for (const tt of Kt.t) {
                    var bt;
                    dt.setCosmetic(tt, null !== (bt = St.current[tt]) && void 0 !== bt ? bt : (0, Wt.e)(tt))
                  }
                } else st.current()
            })).catch((tt => {
              var bt;
              (console.error("Failed to set up the character preview", tt), jt && Ot.current === dt) && (null === (bt = et.current) || void 0 === bt || bt.call(et))
            }))
          };
          bt(!1);
          const dt = {
            reopen: () => {
              bt(!0)
            }
          };
          return Vt.push(dt), () => {
            jt = !1, tt();
            const bt = Ot.current;
            Jt === bt && (bt.resetCamera(), Jt = null), bt.close(), Ot.current = null;
            const qt = Vt.indexOf(dt);
            if (Vt.splice(qt, 1), qt === Vt.length && qt > 0) {
              const tt = Vt[qt - 1];
              queueMicrotask((() => {
                Vt.at(-1) === tt && null === Jt && Dt.g.sharesCharacter() && tt.reopen()
              }))
            }
          }
        }), []), (0, dt.useEffect)((() => {
          Yt <= 0 || Nt <= 0 || Ot.current.resize(Yt, Nt)
        }), [Yt, Nt]), (0, dt.useEffect)((() => {
          if (!Ht) return;
          const tt = Mt.current;
          for (const jt of Kt.t) {
            const bt = null === rt || void 0 === rt ? void 0 : rt[jt],
              dt = tt[jt];
            bt && bt !== dt ? Ot.current.setCosmetic(jt, bt) : !bt && dt && St.current[jt] && Ot.current.setCosmetic(jt, St.current[jt])
          }
          Mt.current = {
            ...rt
          }, Zt.current = !0, Pt()
        }), [rt, Ht, Pt]), (0, dt.useEffect)((() => {
          Ht && Ot.current.playEmote(null !== it && void 0 !== it ? it : null)
        }), [it, Rt, Ht]), (0, dt.useEffect)((() => {
          Ht && ht.current && Ot.current.setNametag(null !== lt && void 0 !== lt ? lt : null)
        }), [lt, Ht]), (0, dt.useEffect)((() => {
          if (!Ht || null === zt) return;
          const tt = Ot.current,
            {
              pitch: jt,
              radius: bt
            } = Dt.b[ot];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return tt.setOrbit({
            yaw: zt + pt,
            pitch: jt,
            radius: bt
          }), () => {
            Jt === tt && tt.resetCamera()
          };
          const dt = performance.now();
          let qt = 0;
          const Kt = Wt => {
            Ot.current === tt && (tt.setOrbit({
              yaw: zt + (Wt - dt) / 6e3 * 2 * Math.PI,
              pitch: jt,
              radius: bt
            }), qt = requestAnimationFrame(Kt))
          };
          return qt = requestAnimationFrame(Kt), () => {
            cancelAnimationFrame(qt), Jt === tt && tt.resetCamera()
          }
        }), [Ht, zt]), (0, Ct.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Bt
        })
      })))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);