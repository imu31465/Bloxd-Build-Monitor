export const id = 274;
export const ids = [274];
export const modules = {
  39599: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      rasterNametag: () => Zr
    });
    var mr = or(39603),
      xr = or(39607),
      Vr = or(39682);
    async function Zr(rr) {
      var Wr;
      await Vr.m.load();
      const or = {
          name: rr.name,
          info: null,
          colour: null !== (Wr = rr.nameColour) && void 0 !== Wr ? Wr : "default",
          ranks: rr.ranks,
          effects: [],
          health: null,
          Cg: null,
          hideNameSeed: null,
          player: !rr.isYou && void 0 === rr.relation
        },
        Zr = document.createElement("canvas");
      Zr.getContext("2d", {
        willReadFrequently: !0
      });
      const [dr, Rr] = (0, xr.b)((0, xr.d)(mr.e.Nametag, or), Zr, !0);
      return 0 === dr || 0 === Rr ? null : {
        src: Zr.toDataURL("image/png"),
        width: dr,
        height: Rr
      }
    }
  },
  39563: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      capturePreviewPicture: () => ar,
      holdPreviewsLow: () => Vr.d,
      openLiveFigure: () => Fr,
      pageRenderBackend: () => Kr.L,
      rasterNametag: () => pr.rasterNametag,
      yoursOnly: () => Lr
    });
    var mr = or(37486),
      xr = or(37476),
      Vr = or(39570),
      Zr = or(39574),
      dr = or(5110),
      Rr = or(5793);
    var gr = or(39577),
      Xr = or(39586);
    const nr = 16,
      Sr = 40;
    let Er = null;

    function Br(rr, Wr) {
      let {
        canvas: or,
        x: mr,
        width: xr
      } = rr;
      if (0 === xr || 0 === or.height) return null;
      if (Er ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Er) return null;
      const Vr = Er.canvas;
      Vr.height = Math.min(or.height, Wr), Vr.width = Math.max(1, Math.round(xr * Vr.height / or.height));
      const Zr = Er;
      return Zr.imageSmoothingQuality = "high", Zr.drawImage(or, mr, 0, xr, or.height, 0, 0, Vr.width, Vr.height), {
        cols: Vr.width,
        rows: Vr.height,
        pixels: Zr.getImageData(0, 0, Vr.width, Vr.height).data
      }
    }
    var Nr = or(727),
      Ur = or(4217);
    const zr = 30,
      Dr = 1e4;
    var pr = or(39599),
      Kr = or(39726);
    const Lr = !1,
      lr = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Vr.x
      },
      Qr = Zr.e * Rr.f / Rr.e;

    function Fr(rr, Wr, or, Rr) {
      const Er = xr.j.openCharacter(rr, "player");
      let pr = !1,
        Kr = !1,
        Lr = null,
        Fr = {
          alpha: mr.c.player.yaw,
          beta: mr.c.player.pitch
        };
      let ar = null,
        Cr = null;
      const Ar = async () => {
        const rr = Er.dev.canvas(),
          Wr = await (mr = () => rr.isConnected && function(rr) {
            const Wr = Br((0, gr.e)(rr), nr);
            return null !== Wr && (0, Xr.c)(Wr.pixels)
          }(rr), xr = Vr.b, Zr = () => !pr && Er.isReady(), dr = lr, new Promise((rr => {
            let Wr = Number.NEGATIVE_INFINITY;
            const or = () => {
              xr((() => {
                try {
                  if (!Zr()) return void rr(!1);
                  if (dr.skip()) return void rr(!0);
                  const xr = dr.now();
                  if (xr - Wr >= dr.minGapMs && (Wr = xr, mr())) return void rr(!0);
                  or()
                } catch (xr) {
                  console.warn("[loading-character] couldn't read a figure's frame", xr), rr(!1)
                }
              }))
            };
            or()
          })));
        var mr, xr, Zr, dr;
        return !Wr || pr || Kr || (Kr = !0, or(!0)), Wr
      };
      return Er.ready.then((() => !pr && function(rr, Wr, or) {
        for (const Zr of Nr.p) {
          var mr;
          rr.setCosmetic(Zr, null !== (mr = Wr.cosmetics[Zr]) && void 0 !== mr ? mr : (0, Ur.b)(Zr))
        }
        const xr = Promise.all(Nr.p.map((Wr => rr.untilDrawn(Wr)))).then((() => !0)),
          Vr = new Promise((rr => {
            setTimeout((() => {
              or((() => {
                rr(!1)
              }))
            }), Dr)
          }));
        return Promise.race([xr, Vr])
      }(Er, Wr, Vr.b))).then((async rr => {
        if (!pr && Er.isReady() && await Ar() && rr) return (0, gr.h)(Er.dev.canvas(), (() => !pr && Er.isReady()), Rr, zr)
      })).catch((rr => {
        console.warn("[loading-character] a figure couldn't draw", rr)
      })), {
        resize: (rr, Wr) => {
          const mr = (0, Zr.h)(rr, Wr, window.devicePixelRatio, void 0, Qr),
            xr = null !== Lr && (Lr[0] !== mr[0] || Lr[1] !== mr[1]);
          Lr = mr, Er.resize(rr, Wr, Qr), xr && Kr && (Kr = !1, or(!1), Ar())
        },
        turn: (rr, Wr) => {
          !pr && Er.isReady() && ((rr, Wr) => {
            Fr = (0, dr.j)(Fr, rr, Wr), Er.setOrbit({
              yaw: Fr.alpha,
              pitch: Fr.beta
            })
          })(rr, Wr)
        },
        readHitMask: () => {
          var rr;
          null === (rr = Cr) || void 0 === rr || rr();
          const Wr = rr => {
            Cr = (0, Vr.b)((() => {
              Cr = null;
              const or = Er.dev.canvas(),
                mr = !pr && Er.isReady() && or.isConnected ? function(rr) {
                  const Wr = Br({
                    canvas: rr,
                    x: 0,
                    width: rr.width
                  }, Sr);
                  if (null === Wr || !(0, Xr.c)(Wr.pixels)) return null;
                  const or = new Uint8Array(Wr.cols * Wr.rows);
                  for (let mr = 0; mr < or.length; mr++) or[mr] = 0 !== Wr.pixels[4 * mr + 3] ? 1 : 0;
                  return {
                    cols: Wr.cols,
                    rows: Wr.rows,
                    drawn: or
                  }
                }(or) : null;
              null !== mr ? ar = mr : rr > 1 && !pr && Wr(rr - 1)
            }))
          };
          Wr(zr)
        },
        hitMask: () => ar,
        close: () => {
          var rr;
          pr = !0, null === (rr = Cr) || void 0 === rr || rr(), Er.close()
        }
      }
    }

    function ar(rr, Wr) {
      return new Promise((or => {
        const mr = xr => {
          (0, Vr.b)((() => {
            if (!Wr()) return void or(null);
            const Vr = rr.isConnected ? (0, gr.i)((0, gr.e)(rr)) : null;
            null !== Vr || xr <= 1 || !rr.isConnected ? or(Vr) : mr(xr - 1)
          }))
        };
        mr(zr)
      }))
    }
  },
  39574: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      h: () => Vr
    });
    const mr = 4e5,
      xr = 2;

    function Vr(rr, Wr, or) {
      let [Vr, Zr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Wr], dr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mr, Rr = Math.min(Number.isFinite(or) && or > 0 ? or : 1, xr);
      const gr = Math.max(0, Vr, rr) * Math.max(0, Zr, Wr) * Rr * Rr;
      return gr > dr && (Rr *= Math.sqrt(dr / gr)), [Math.max(1, Math.floor(Math.max(0, rr) * Rr)), Math.max(1, Math.floor(Math.max(0, Wr) * Rr))]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);