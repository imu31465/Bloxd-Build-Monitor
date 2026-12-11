export const id = 281;
export const ids = [281];
export const modules = {
  39798: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      rasterNametag: () => Bx
    });
    var Kx = Hx(39806),
      rx = Hx(39810),
      vx = Hx(39893);
    async function Bx(xx) {
      var Ex;
      await vx.j.load();
      const Hx = {
          name: xx.name,
          info: null,
          colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
          ranks: xx.ranks,
          effects: [],
          health: null,
          aB: null,
          hideNameSeed: null,
          player: !xx.isYou && void 0 === xx.relation
        },
        Bx = document.createElement("canvas");
      Bx.getContext("2d", {
        willReadFrequently: !0
      });
      const [ox, fx] = (0, rx.e)((0, rx.i)(Kx.d.Nametag, Hx), Bx, !0);
      return 0 === ox || 0 === fx ? null : {
        src: Bx.toDataURL("image/png"),
        width: ox,
        height: fx
      }
    }
  },
  39769: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      capturePreviewPicture: () => bx,
      holdPreviewsLow: () => vx.e,
      openLiveFigure: () => Ax,
      pageRenderBackend: () => ux.G,
      rasterNametag: () => Gx.rasterNametag,
      yoursOnly: () => ax
    });
    var Kx = Hx(37567),
      rx = Hx(37555),
      vx = Hx(39773),
      Bx = Hx(39775),
      ox = Hx(5187),
      fx = Hx(5938);
    var cx = Hx(39781),
      Tx = Hx(39790);
    const px = 16,
      hx = 40;
    let Px = null;

    function Zx(xx, Ex) {
      let {
        canvas: Hx,
        x: Kx,
        width: rx
      } = xx;
      if (0 === rx || 0 === Hx.height) return null;
      if (Px ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Px) return null;
      const vx = Px.canvas;
      vx.height = Math.min(Hx.height, Ex), vx.width = Math.max(1, Math.round(rx * vx.height / Hx.height));
      const Bx = Px;
      return Bx.imageSmoothingQuality = "high", Bx.drawImage(Hx, Kx, 0, rx, Hx.height, 0, 0, vx.width, vx.height), {
        cols: vx.width,
        rows: vx.height,
        pixels: Bx.getImageData(0, 0, vx.width, vx.height).data
      }
    }
    var jx = Hx(759),
      Yx = Hx(4293);
    const Sx = 30,
      dx = 1e4;
    var Gx = Hx(39798),
      ux = Hx(39933);
    const ax = !1,
      Rx = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: vx.y
      },
      tx = Bx.b * fx.g / fx.d;

    function Ax(xx, Ex, Hx, fx) {
      const Px = rx.k.openCharacter(xx, "player");
      let Gx = !1,
        ux = !1,
        ax = null,
        Ax = {
          alpha: Kx.c.player.yaw,
          beta: Kx.c.player.pitch
        };
      let bx = null,
        Qx = null;
      const nx = async () => {
        const xx = Px.dev.canvas(),
          Ex = await (Kx = () => xx.isConnected && function(xx) {
            const Ex = Zx((0, cx.b)(xx), px);
            return null !== Ex && (0, Tx.e)(Ex.pixels)
          }(xx), rx = vx.d, Bx = () => !Gx && Px.isReady(), ox = Rx, new Promise((xx => {
            let Ex = Number.NEGATIVE_INFINITY;
            const Hx = () => {
              rx((() => {
                try {
                  if (!Bx()) return void xx(!1);
                  if (ox.skip()) return void xx(!0);
                  const rx = ox.now();
                  if (rx - Ex >= ox.minGapMs && (Ex = rx, Kx())) return void xx(!0);
                  Hx()
                } catch (rx) {
                  console.warn("[loading-character] couldn't read a figure's frame", rx), xx(!1)
                }
              }))
            };
            Hx()
          })));
        var Kx, rx, Bx, ox;
        return !Ex || Gx || ux || (ux = !0, Hx(!0)), Ex
      };
      return Px.ready.then((() => !Gx && function(xx, Ex, Hx) {
        for (const Bx of jx.p) {
          var Kx;
          xx.setCosmetic(Bx, null !== (Kx = Ex.cosmetics[Bx]) && void 0 !== Kx ? Kx : (0, Yx.d)(Bx))
        }
        const rx = Promise.all(jx.p.map((Ex => xx.untilDrawn(Ex)))).then((() => !0)),
          vx = new Promise((xx => {
            setTimeout((() => {
              Hx((() => {
                xx(!1)
              }))
            }), dx)
          }));
        return Promise.race([rx, vx])
      }(Px, Ex, vx.d))).then((async xx => {
        if (!Gx && Px.isReady() && await nx() && xx) return (0, cx.c)(Px.dev.canvas(), (() => !Gx && Px.isReady()), fx, Sx)
      })).catch((xx => {
        console.warn("[loading-character] a figure couldn't draw", xx)
      })), {
        resize: (xx, Ex) => {
          const Kx = (0, Bx.f)(xx, Ex, window.devicePixelRatio, void 0, tx),
            rx = null !== ax && (ax[0] !== Kx[0] || ax[1] !== Kx[1]);
          ax = Kx, Px.resize(xx, Ex, tx), rx && ux && (ux = !1, Hx(!1), nx())
        },
        turn: (xx, Ex) => {
          !Gx && Px.isReady() && ((xx, Ex) => {
            Ax = (0, ox.i)(Ax, xx, Ex), Px.setOrbit({
              yaw: Ax.alpha,
              pitch: Ax.beta
            })
          })(xx, Ex)
        },
        readHitMask: () => {
          var xx;
          null === (xx = Qx) || void 0 === xx || xx();
          const Ex = xx => {
            Qx = (0, vx.d)((() => {
              Qx = null;
              const Hx = Px.dev.canvas(),
                Kx = !Gx && Px.isReady() && Hx.isConnected ? function(xx) {
                  const Ex = Zx({
                    canvas: xx,
                    x: 0,
                    width: xx.width
                  }, hx);
                  if (null === Ex || !(0, Tx.e)(Ex.pixels)) return null;
                  const Hx = new Uint8Array(Ex.cols * Ex.rows);
                  for (let Kx = 0; Kx < Hx.length; Kx++) Hx[Kx] = 0 !== Ex.pixels[4 * Kx + 3] ? 1 : 0;
                  return {
                    cols: Ex.cols,
                    rows: Ex.rows,
                    drawn: Hx
                  }
                }(Hx) : null;
              null !== Kx ? bx = Kx : xx > 1 && !Gx && Ex(xx - 1)
            }))
          };
          Ex(Sx)
        },
        hitMask: () => bx,
        close: () => {
          var xx;
          Gx = !0, null === (xx = Qx) || void 0 === xx || xx(), Px.close()
        }
      }
    }

    function bx(xx, Ex) {
      return new Promise((Hx => {
        const Kx = rx => {
          (0, vx.d)((() => {
            if (!Ex()) return void Hx(null);
            const vx = xx.isConnected ? (0, cx.e)((0, cx.b)(xx)) : null;
            null !== vx || rx <= 1 || !xx.isConnected ? Hx(vx) : Kx(rx - 1)
          }))
        };
        Kx(Sx)
      }))
    }
  },
  39775: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      f: () => vx
    });
    const Kx = 4e5,
      rx = 2;

    function vx(xx, Ex, Hx) {
      let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
      const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
      return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);