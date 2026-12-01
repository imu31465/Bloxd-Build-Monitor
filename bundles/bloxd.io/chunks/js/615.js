export const id = 615;
export const ids = [615];
export const modules = {
  54638: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CharacterPreview: () => Xx
    });
    var rx = Ox(64),
      Kx = Ox(4104),
      hx = Ox(1419),
      cx = Ox(3807),
      Jx = Ox(36041),
      tx = Ox(5200),
      Sx = Ox(1484);
    let Dx = null;
    const ox = [],
      ix = .6 * Math.PI,
      Xx = (0, rx.memo)((0, rx.forwardRef)((function(xx, Hx) {
        let {
          onReady: Ox,
          onDrawn: Xx,
          onSetupFailed: Ix,
          owner: jx = "other",
          framing: Nx = "player",
          forcedCosmetics: Ax,
          Ic: fx,
          emotePlaySeq: Tx,
          turntableFromYaw: ax = null,
          nametag: Px
        } = xx;
        const zx = (0, rx.useRef)(null),
          {
            width: Wx,
            height: Yx
          } = (0, Kx.c)(zx),
          Fx = (0, rx.useRef)({
            width: Wx,
            height: Yx
          });
        Fx.current = {
          width: Wx,
          height: Yx
        };
        const ux = (0, rx.useRef)(null),
          dx = (0, rx.useRef)({}),
          Gx = (0, rx.useRef)({}),
          [bx, Mx] = (0, rx.useState)(!1),
          Qx = (0, rx.useRef)(Ox);
        Qx.current = Ox;
        const mx = (0, rx.useRef)(Xx);
        mx.current = Xx;
        const sx = (0, rx.useRef)(Ix);
        sx.current = Ix;
        const nx = (0, rx.useRef)(null),
          lx = (0, rx.useRef)(!1),
          ex = (0, rx.useRef)(Px);
        ex.current = Px;
        const px = (0, rx.useRef)(!0),
          Ex = (0, rx.useRef)(!1),
          Rx = (0, rx.useCallback)((() => {
            const xx = ux.current;
            if (!xx || !mx.current || lx.current || !Ex.current) return;
            const Hx = {};
            nx.current = Hx, queueMicrotask((() => {
              if (nx.current !== Hx) return;
              const Ox = Promise.all(hx.x.map((Hx => xx.untilDrawn(Hx)))).then((() => !0), (xx => (console.error("Failed to draw the character preview", xx), !1))),
                rx = new Promise((xx => {
                  setTimeout((() => {
                    xx(!1)
                  }), 1e4)
                }));
              Promise.race([Ox, rx]).then((Ox => {
                const rx = mx.current;
                ux.current === xx && nx.current === Hx && !lx.current && rx && (lx.current = !0, rx(Ox))
              }))
            }))
          }), []);
        return (0, rx.useImperativeHandle)(Hx, (() => {
          const xx = (xx, Hx) => {
            var Ox;
            (dx.current[xx] = Hx, null !== Ax && void 0 !== Ax && Ax[xx]) || (null === (Ox = ux.current) || void 0 === Ox || Ox.setCosmetic(xx, Hx), Rx())
          };
          return {
            updateCosmetic: xx,
            setAllCosmetics(Hx) {
              for (const rx of hx.x) {
                var Ox;
                xx(rx, null !== (Ox = Hx[rx]) && void 0 !== Ox ? Ox : (0, cx.d)(rx))
              }
            },
            isReady() {
              var xx, Hx;
              return null !== (xx = null === (Hx = ux.current) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
            },
            resetCamera() {
              var xx;
              null === (xx = ux.current) || void 0 === xx || xx.resetCamera()
            },
            setOrbit(xx) {
              var Hx;
              null === (Hx = ux.current) || void 0 === Hx || Hx.setOrbit(xx)
            },
            turnCamera(xx) {
              var Hx;
              const Ox = Jx.b[Nx];
              null === (Hx = ux.current) || void 0 === Hx || Hx.setOrbit({
                ...Ox,
                yaw: Ox.yaw + xx
              })
            },
            async ensureReadyForCapture(xx) {
              var Hx;
              await (null === (Hx = ux.current) || void 0 === Hx ? void 0 : Hx.untilDrawn(xx))
            },
            getDevTools() {
              var xx;
              return null !== (xx = ux.current) && void 0 !== xx && xx.isReady() ? ux.current.dev : null
            },
            setNametagShown(xx) {
              var Hx, Ox;
              px.current = xx, null === (Hx = ux.current) || void 0 === Hx || Hx.setNametag(xx && null !== (Ox = ex.current) && void 0 !== Ox ? Ox : null)
            }
          }
        }), [Ax, Nx, Rx]), (0, rx.useEffect)((() => {
          const xx = tx.b.register(jx);
          let Hx = !0;
          const Ox = xx => {
            const Ox = ux.current,
              rx = Jx.h.openCharacter(zx.current, Nx);
            if (ux.current = rx, Dx = rx, Ox) {
              Ox.close();
              const {
                width: xx,
                height: Hx
              } = Fx.current;
              xx > 0 && Hx > 0 && rx.resize(xx, Hx)
            }
            Gx.current = {}, Mx(!1), rx.ready.then((() => {
              if (Hx && ux.current === rx)
                if (Mx(!0), xx) {
                  rx.resetCamera();
                  for (const xx of hx.x) {
                    var Ox;
                    rx.setCosmetic(xx, null !== (Ox = dx.current[xx]) && void 0 !== Ox ? Ox : (0, cx.d)(xx))
                  }
                } else Qx.current()
            })).catch((xx => {
              var Ox;
              (console.error("Failed to set up the character preview", xx), Hx && ux.current === rx) && (null === (Ox = sx.current) || void 0 === Ox || Ox.call(sx))
            }))
          };
          Ox(!1);
          const rx = {
            reopen: () => {
              Ox(!0)
            }
          };
          return ox.push(rx), () => {
            Hx = !1, xx();
            const Ox = ux.current;
            Dx === Ox && (Ox.resetCamera(), Dx = null), Ox.close(), ux.current = null;
            const Kx = ox.indexOf(rx);
            if (ox.splice(Kx, 1), Kx === ox.length && Kx > 0) {
              const xx = ox[Kx - 1];
              queueMicrotask((() => {
                ox.at(-1) === xx && null === Dx && Jx.h.sharesCharacter() && xx.reopen()
              }))
            }
          }
        }), []), (0, rx.useEffect)((() => {
          Wx <= 0 || Yx <= 0 || ux.current.resize(Wx, Yx)
        }), [Wx, Yx]), (0, rx.useEffect)((() => {
          if (!bx) return;
          const xx = Gx.current;
          for (const Hx of hx.x) {
            const Ox = null === Ax || void 0 === Ax ? void 0 : Ax[Hx],
              rx = xx[Hx];
            Ox && Ox !== rx ? ux.current.setCosmetic(Hx, Ox) : !Ox && rx && dx.current[Hx] && ux.current.setCosmetic(Hx, dx.current[Hx])
          }
          Gx.current = {
            ...Ax
          }, Ex.current = !0, Rx()
        }), [Ax, bx, Rx]), (0, rx.useEffect)((() => {
          bx && ux.current.playEmote(null !== fx && void 0 !== fx ? fx : null)
        }), [fx, Tx, bx]), (0, rx.useEffect)((() => {
          bx && px.current && ux.current.setNametag(null !== Px && void 0 !== Px ? Px : null)
        }), [Px, bx]), (0, rx.useEffect)((() => {
          if (!bx || null === ax) return;
          const xx = ux.current,
            {
              pitch: Hx,
              radius: Ox
            } = Jx.b[Nx];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return xx.setOrbit({
            yaw: ax + ix,
            pitch: Hx,
            radius: Ox
          }), () => {
            Dx === xx && xx.resetCamera()
          };
          const rx = performance.now();
          let Kx = 0;
          const hx = cx => {
            ux.current === xx && (xx.setOrbit({
              yaw: ax + (cx - rx) / 6e3 * 2 * Math.PI,
              pitch: Hx,
              radius: Ox
            }), Kx = requestAnimationFrame(hx))
          };
          return Kx = requestAnimationFrame(hx), () => {
            cancelAnimationFrame(Kx), Dx === xx && xx.resetCamera()
          }
        }), [bx, ax]), (0, Sx.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: zx
        })
      })))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);