export const id = 652;
export const ids = [652];
export const modules = {
  56534: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CharacterPreview: () => cx
    });
    var Zx = gx(74),
      Px = gx(4833),
      Ux = gx(792),
      bx = gx(4117),
      Fx = gx(37019),
      fx = gx(37004),
      zx = gx(4811),
      kx = gx(4473),
      sx = gx(1551),
      ax = gx(1526);

    function wx(xx, px, gx) {
      let {
        framing: Zx,
        owner: Px
      } = gx;
      try {
        (0, sx.logClientErrorFromEveryPage)(px, {
          site: "characterPreview",
          step: xx,
          framing: Zx,
          owner: Px,
          client: fx.g.client()
        })
      } catch (Ux) {
        console.warn("Failed to log the character preview's failure", Ux)
      }
    }
    let Nx = null;
    const lx = [],
      Ix = .6 * Math.PI,
      cx = (0, Zx.memo)((0, Zx.forwardRef)((function(xx, px) {
        let {
          onReady: gx,
          onDrawn: sx,
          onSetupFailed: cx,
          owner: vx = "other",
          framing: dx = "player",
          forcedCosmetics: Yx,
          dk: qx,
          emotePlaySeq: hx,
          turntableFromYaw: nx = null,
          nametag: ox
        } = xx;
        const Lx = (0, Zx.useRef)(null),
          {
            width: Tx,
            height: Cx
          } = (0, Px.c)(Lx),
          Hx = (0, Zx.useRef)({
            width: Tx,
            height: Cx
          });
        Hx.current = {
          width: Tx,
          height: Cx
        };
        const Bx = (0, Zx.useRef)(null),
          ex = (0, Zx.useRef)({}),
          Xx = (0, Zx.useRef)({}),
          [yx, Dx] = (0, Zx.useState)(!1),
          Jx = (0, Zx.useRef)(gx);
        Jx.current = gx;
        const Qx = (0, Zx.useRef)(sx);
        Qx.current = sx;
        const Kx = (0, Zx.useRef)(cx);
        Kx.current = cx;
        const Wx = (0, Zx.useRef)(null),
          tx = (0, Zx.useRef)(!1),
          Ox = (0, Zx.useRef)(ox);
        Ox.current = ox;
        const Vx = (0, Zx.useRef)(0),
          Mx = (0, Zx.useRef)(!1),
          Gx = (0, Zx.useRef)({
            framing: dx,
            owner: vx
          }),
          Sx = (0, Zx.useCallback)((() => {
            const xx = Bx.current;
            if (!xx || !Qx.current || tx.current || !Mx.current) return;
            const px = {};
            Wx.current = px, queueMicrotask((() => {
              if (Wx.current !== px) return;
              const gx = Promise.all(Ux.n.map((px => xx.untilDrawn(px)))).then((() => !0), (px => (console.error("Failed to draw the character preview", px), Bx.current === xx && xx.isReady() && wx("draw", px, Gx.current), !1))),
                Zx = new Promise((xx => {
                  setTimeout((() => {
                    xx(!1)
                  }), 1e4)
                }));
              Promise.race([gx, Zx]).then((gx => {
                const Zx = Qx.current;
                Bx.current === xx && Wx.current === px && !tx.current && Zx && (tx.current = !0, Zx(gx))
              }))
            }))
          }), []);
        return (0, Zx.useImperativeHandle)(px, (() => {
          const xx = (xx, px) => {
            var gx;
            (ex.current[xx] = px, null !== Yx && void 0 !== Yx && Yx[xx]) || (null === (gx = Bx.current) || void 0 === gx || gx.setCosmetic(xx, px), Sx())
          };
          return {
            updateCosmetic: xx,
            setAllCosmetics(px) {
              for (const Zx of Ux.n) {
                var gx;
                xx(Zx, null !== (gx = px[Zx]) && void 0 !== gx ? gx : (0, bx.e)(Zx))
              }
            },
            isReady() {
              var xx, px;
              return null !== (xx = null === (px = Bx.current) || void 0 === px ? void 0 : px.isReady()) && void 0 !== xx && xx
            },
            resetCamera() {
              var xx;
              null === (xx = Bx.current) || void 0 === xx || xx.resetCamera()
            },
            setOrbit(xx) {
              var px;
              null === (px = Bx.current) || void 0 === px || px.setOrbit(xx)
            },
            turnCamera(xx) {
              var px;
              const gx = Fx.d[dx];
              null === (px = Bx.current) || void 0 === px || px.setOrbit({
                ...gx,
                yaw: gx.yaw + xx
              })
            },
            async ensureReadyForCapture(xx) {
              var px;
              await (null === (px = Bx.current) || void 0 === px ? void 0 : px.untilDrawn(xx))
            },
            getDevTools() {
              var xx;
              return null !== (xx = Bx.current) && void 0 !== xx && xx.isReady() ? Bx.current.dev : null
            },
            hideNametag() {
              var xx;
              return Vx.current++, null === (xx = Bx.current) || void 0 === xx || xx.setNametag(null), () => {
                var xx, px;
                (Vx.current--, 0 === Vx.current) && (null === (xx = Bx.current) || void 0 === xx || xx.setNametag(null !== (px = Ox.current) && void 0 !== px ? px : null))
              }
            }
          }
        }), [Yx, dx, Sx]), (0, Zx.useEffect)((() => {
          const xx = zx.e.register(vx);
          let px = !0;
          const gx = xx => {
            const gx = Bx.current,
              Zx = fx.g.openCharacter(Lx.current, dx);
            if (Bx.current = Zx, Nx = Zx, gx) {
              gx.close();
              const {
                width: xx,
                height: px
              } = Hx.current;
              xx > 0 && px > 0 && Zx.resize(xx, px)
            }
            Xx.current = {}, Dx(!1), Zx.ready.then((() => {
              if (px && Bx.current === Zx)
                if (Dx(!0), xx) {
                  Zx.resetCamera();
                  for (const xx of Ux.n) {
                    var gx;
                    Zx.setCosmetic(xx, null !== (gx = ex.current[xx]) && void 0 !== gx ? gx : (0, bx.e)(xx))
                  }
                } else Jx.current()
            })).catch((xx => {
              var gx;
              (console.error("Failed to set up the character preview", xx), px && Bx.current === Zx) && (wx("setup", xx, Gx.current), null === (gx = Kx.current) || void 0 === gx || gx.call(Kx))
            }))
          };
          gx(!1);
          const Zx = {
            reopen: () => {
              gx(!0)
            }
          };
          return lx.push(Zx), () => {
            px = !1, xx();
            const gx = Bx.current;
            Nx === gx && (gx.resetCamera(), Nx = null), gx.close(), Bx.current = null;
            const Px = lx.indexOf(Zx);
            if (lx.splice(Px, 1), Px === lx.length && Px > 0) {
              const xx = lx[Px - 1];
              queueMicrotask((() => {
                lx.at(-1) === xx && null === Nx && fx.g.sharesCharacter() && xx.reopen()
              }))
            }
          }
        }), []), (0, Zx.useEffect)((() => {
          Tx <= 0 || Cx <= 0 || Bx.current.resize(Tx, Cx)
        }), [Tx, Cx]), (0, Zx.useEffect)((() => {
          if (!yx) return;
          const xx = Xx.current;
          for (const px of Ux.n) {
            const gx = null === Yx || void 0 === Yx ? void 0 : Yx[px],
              Zx = xx[px];
            gx && gx !== Zx ? Bx.current.setCosmetic(px, gx) : !gx && Zx && ex.current[px] && Bx.current.setCosmetic(px, ex.current[px])
          }
          Xx.current = {
            ...Yx
          }, Mx.current = !0, Sx()
        }), [Yx, yx, Sx]), (0, Zx.useEffect)((() => {
          yx && Bx.current.playEmote(null !== qx && void 0 !== qx ? qx : null)
        }), [qx, hx, yx]), (0, Zx.useEffect)((() => {
          yx && 0 === Vx.current && Bx.current.setNametag(null !== ox && void 0 !== ox ? ox : null)
        }), [ox, yx]), (0, Zx.useEffect)((() => {
          if (!yx || null === nx) return;
          const xx = Bx.current,
            {
              pitch: px,
              radius: gx
            } = Fx.d[dx];
          if ((0, kx.e)()) return xx.setOrbit({
            yaw: nx + Ix,
            pitch: px,
            radius: gx
          }), () => {
            Nx === xx && xx.resetCamera()
          };
          const Zx = performance.now();
          let Px = 0;
          const Ux = bx => {
            Bx.current === xx && (xx.setOrbit({
              yaw: nx + (bx - Zx) / 6e3 * 2 * Math.PI,
              pitch: px,
              radius: gx
            }), Px = requestAnimationFrame(Ux))
          };
          return Px = requestAnimationFrame(Ux), () => {
            cancelAnimationFrame(Px), Nx === xx && xx.resetCamera()
          }
        }), [yx, nx]), (0, ax.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Lx
        })
      })))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);