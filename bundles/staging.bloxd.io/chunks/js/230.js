export const id = 230;
export const ids = [230, 254];
export const modules = {
  38284: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      capturePreviewPicture: () => qx,
      holdPreviewsLow: () => cx.g,
      openLiveFigure: () => Ux,
      pageRenderBackend: () => sx.F,
      rasterNametag: () => Bx
    });
    var rx = Ox(1419),
      Kx = Ox(3807),
      hx = Ox(36041),
      cx = Ox(38292),
      Jx = Ox(38296),
      tx = Ox(36025),
      Sx = Ox(38302),
      Dx = Ox(38395),
      ox = Ox(5015);
    var ix = Ox(5032);
    var Xx = Ox(5026);
    const Ix = new(Ox(38441).c)(new URL(Ox.p + Ox.u(40), Ox.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var jx = Ox(1999),
      Nx = Ox(99);
    const Ax = 3e4,
      fx = 1e4;
    let Tx = null,
      ax = !1,
      Px = 0;
    const zx = new Map;

    function Wx() {
      return !ax && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Nx.isWebKit)()
    }

    function Yx(xx) {
      var Hx;
      ax || console.warn(`[loading-character] pictures are taken on the page, as their worker ${xx}`), ax = !0, null === (Hx = Tx) || void 0 === Hx || Hx.then((xx => {
        xx.terminate()
      }), (() => {})), Tx = null;
      for (const Ox of zx.values()) Ox("failed");
      zx.clear()
    }

    function Fx() {
      return Tx ??= (async () => {
        const xx = await async function() {
          return await Ix.ready(), Ix.start()
        }(), Hx = new Promise(((Hx, Ox) => {
          xx.onmessage = Ox => {
            var rx;
            let {
              data: Kx
            } = Ox;
            "started" !== Kx.type ? "failed" !== Kx.type ? (null === (rx = zx.get(Kx.id)) || void 0 === rx || rx(Kx.url), zx.delete(Kx.id)) : Yx(`failed a picture (${Kx.message})`) : Hx(xx)
          }, xx.onerror = xx => {
            xx.preventDefault();
            const Hx = xx.message || "its script did not load or run";
            Yx(`stopped (${Hx})`), Ox(new Error(Hx))
          }
        }));
        return (0, jx.j)(Hx, Ax, `did not start in ${Ax/1e3} s`).catch((Hx => {
          throw xx.terminate(), Hx
        }))
      })(), Tx
    }
    const ux = 480,
      dx = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Gx(xx, Hx) {
      try {
        performance.measure(xx, {
          start: Hx,
          end: performance.now()
        })
      } catch {}
    }

    function bx(xx) {
      const Hx = Math.min(xx.width, Math.round(xx.height * ox.g));
      return {
        canvas: xx,
        x: Math.round((xx.width - Hx) / 2),
        width: Hx
      }
    }

    function Mx(xx, Hx, Ox, rx) {
      return new Promise((Kx => {
        let hx = !1;
        const Jx = rx => {
          (0, cx.e)((() => {
            if (!Hx() || !xx.isConnected) return void Kx();
            const cx = bx(xx),
              tx = Qx(cx);
            if (null === tx) return void Kx();
            const Sx = Ox.wanted(tx.height);
            if ("take" !== Sx) return "Wo" === Sx && Ox.Wo(), void Kx();
            const Dx = (0, Xx.q)(),
              ox = () => {
                rx > 1 && Hx() ? Jx(rx - 1) : Kx()
              },
              ix = xx => {
                const Hx = performance.now();
                Ox.taken(xx, tx.height, Dx), Gx(dx.keep, Hx)
              },
              Ix = performance.now(),
              Ax = !hx && Ox.offThread() && Wx() ? function(xx, Hx) {
                const {
                  canvas: Ox,
                  x: rx,
                  width: Kx
                } = xx;
                try {
                  if ((0, Nx.isBlink)()) {
                    const xx = {
                      resizeWidth: Hx.width,
                      resizeHeight: Hx.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Ox, rx, 0, Kx, Ox.height, xx).then((xx => ({
                      bitmap: xx,
                      crop: {
                        x: 0,
                        width: xx.width
                      }
                    })))
                  }
                  return createImageBitmap(Ox).then((xx => ({
                    bitmap: xx,
                    crop: {
                      x: rx,
                      width: Kx
                    }
                  })))
                } catch {
                  return null
                }
              }(cx, tx) : null;
            if (null === Ax) {
              const xx = mx(cx);
              return Gx(dx.page, Ix), null === xx ? void ox() : (ix(xx), void Kx())
            }
            Gx(dx.snapshot, Ix);
            (async () => {
              let xx;
              try {
                xx = await Ax
              } catch {
                return hx = !0, void ox()
              }
              const Hx = await async function(xx, Hx, Ox, rx) {
                let Kx = null;
                if (!ax) try {
                  Kx = await Fx()
                } catch (Sx) {
                  Yx(`did not start (${String(Sx)})`)
                }
                if (null === Kx || ax) return xx.close(), "failed";
                const hx = ++Px,
                  cx = new Promise((xx => {
                    zx.set(hx, xx)
                  })),
                  Jx = {
                    type: "picture",
                    id: hx,
                    bitmap: xx,
                    crop: Hx,
                    width: Ox,
                    height: rx
                  };
                try {
                  Kx.postMessage(Jx, [xx])
                } catch (Sx) {
                  return zx.delete(hx), xx.close(), Yx(`refused a picture (${String(Sx)})`), "failed"
                }
                const tx = `did not answer in ${fx/1e3} s`;
                return (0, jx.j)(cx, fx, tx).catch((() => (Yx(tx), "failed")))
              }(xx.bitmap, xx.crop, tx.width, tx.height).catch((() => "failed"));
              Gx(dx.worker, Ix), null !== Hx && "failed" !== Hx ? (ix(Hx), Kx()) : ox()
            })()
          }))
        };
        Jx(rx)
      }))
    }

    function Qx(xx) {
      let {
        canvas: Hx,
        width: Ox
      } = xx;
      if (0 === Ox || 0 === Hx.height) return null;
      const rx = Math.min(1, ux / Hx.height);
      return {
        width: Math.max(1, Math.round(Ox * rx)),
        height: Math.max(1, Math.round(Hx.height * rx))
      }
    }

    function mx(xx) {
      const Hx = Qx(xx);
      if (null === Hx) return null;
      const {
        canvas: Ox,
        x: rx,
        width: Kx
      } = xx, hx = document.createElement("canvas");
      hx.width = Hx.width, hx.height = Hx.height;
      const cx = hx.getContext("2d", {
        willReadFrequently: !0
      });
      return cx ? (cx.drawImage(Ox, rx, 0, Kx, Ox.height, 0, 0, hx.width, hx.height), function(xx) {
        for (let Hx = 3; Hx < xx.length; Hx += 4)
          if (0 !== xx[Hx]) return !0;
        return !1
      }(cx.getImageData(0, 0, hx.width, hx.height).data) ? hx.toDataURL("image/webp", .85) : null) : null
    }
    var sx = Ox(38447);
    const nx = 16,
      lx = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: cx.u
      },
      ex = 30,
      px = 1e4,
      Ex = Jx.e * ox.g / ox.e,
      Rx = 40;

    function Ux(xx, Hx, Ox, Sx) {
      let Dx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const ox = hx.h.openCharacter(xx, "player");
      let Xx = !1,
        Ix = !1,
        jx = null;
      const Nx = {
        alpha: hx.b.player.yaw,
        beta: hx.b.player.pitch
      };
      let Ax = Nx,
        fx = null;
      const Tx = () => {
          var xx;
          null === (xx = fx) || void 0 === xx || xx(), fx = null
        },
        ax = (xx, Hx) => {
          Ax = (0, tx.i)(Ax, xx, Hx), ox.setOrbit({
            yaw: Ax.alpha,
            pitch: Ax.beta
          })
        };
      let Px = null,
        zx = null;
      const Wx = (xx, Hx) => {
          (0, ix.m)((() => Xx ? {
            dx: 0,
            dy: 0
          } : xx()), ((xx, Hx) => {
            Xx || ax(xx, Hx)
          }), cx.e, (() => {
            Xx || Hx()
          }))
        },
        Yx = async () => {
          const xx = ox.dev.canvas(),
            Hx = await (rx = () => xx.isConnected && function(xx) {
              const Hx = Vx(bx(xx), nx);
              return null !== Hx && wx(Hx.pixels)
            }(xx), Kx = cx.e, hx = () => !Xx && ox.isReady(), Jx = lx, new Promise((xx => {
              let Hx = Number.NEGATIVE_INFINITY;
              const Ox = () => {
                Kx((() => {
                  try {
                    if (!hx()) return void xx(!1);
                    if (Jx.skip()) return void xx(!0);
                    const Kx = Jx.now();
                    if (Kx - Hx >= Jx.minGapMs && (Hx = Kx, rx())) return void xx(!0);
                    Ox()
                  } catch (Kx) {
                    console.warn("[loading-character] couldn't read a figure's frame", Kx), xx(!1)
                  }
                }))
              };
              Ox()
            })));
          var rx, Kx, hx, Jx;
          return !Hx || Xx || Ix || (Ix = !0, Wx(Dx, (() => {
            Ix && Ox(!0)
          }))), Hx
        };
      return ox.ready.then((() => {
        if (Xx) return !1;
        for (const cx of rx.x) {
          var xx;
          ox.setCosmetic(cx, null !== (xx = Hx.cosmetics[cx]) && void 0 !== xx ? xx : (0, Kx.d)(cx))
        }
        const Ox = Promise.all(rx.x.map((xx => ox.untilDrawn(xx)))).then((() => !0)),
          hx = new Promise((xx => {
            setTimeout((() => {
              (0, cx.e)((() => {
                xx(!1)
              }))
            }), px)
          }));
        return Promise.race([Ox, hx])
      })).then((async xx => {
        if (!Xx && ox.isReady() && await Yx() && xx) return Mx(ox.dev.canvas(), (() => !Xx && ox.isReady()), Sx, ex)
      })).catch((xx => {
        console.warn("[loading-character] a figure couldn't draw", xx)
      })), {
        resize: (xx, Hx) => {
          const rx = (0, Jx.i)(xx, Hx, window.devicePixelRatio, void 0, Ex),
            Kx = null !== jx && (jx[0] !== rx[0] || jx[1] !== rx[1]);
          jx = rx, ox.resize(xx, Hx, Ex), Kx && Ix && (Ix = !1, Ox(!1), Yx())
        },
        turn: (xx, Hx) => {
          Tx(), !Xx && ox.isReady() && ax(xx, Hx)
        },
        settle: xx => {
          if (Tx(), Xx || !ox.isReady()) return;
          const Hx = Ax,
            Ox = {
              alpha: (0, ix.g)(Ax.alpha, Nx.alpha),
              beta: Nx.beta
            },
            rx = performance.now();
          let Kx = 0;
          const hx = () => {
            const cx = (performance.now() - rx) / xx;
            Ax = (0, ix.i)(Hx, Ox, cx), ox.setOrbit({
              yaw: Ax.alpha,
              pitch: Ax.beta
            }), Kx = cx < 1 ? requestAnimationFrame(hx) : 0
          };
          Kx = requestAnimationFrame(hx), fx = () => {
            cancelAnimationFrame(Kx)
          }
        },
        stopSettle: Tx,
        showTurned: Wx,
        readHitMask: () => {
          var xx;
          null === (xx = zx) || void 0 === xx || xx();
          const Hx = xx => {
            zx = (0, cx.e)((() => {
              zx = null;
              const Ox = ox.dev.canvas(),
                rx = !Xx && ox.isReady() && Ox.isConnected ? function(xx) {
                  const Hx = Vx({
                    canvas: xx,
                    x: 0,
                    width: xx.width
                  }, Rx);
                  if (null === Hx || !wx(Hx.pixels)) return null;
                  const Ox = new Uint8Array(Hx.cols * Hx.rows);
                  for (let rx = 0; rx < Ox.length; rx++) Ox[rx] = 0 !== Hx.pixels[4 * rx + 3] ? 1 : 0;
                  return {
                    cols: Hx.cols,
                    rows: Hx.rows,
                    drawn: Ox
                  }
                }(Ox) : null;
              null !== rx ? Px = rx : xx > 1 && !Xx && Hx(xx - 1)
            }))
          };
          Hx(ex)
        },
        hitMask: () => Px,
        close: () => {
          var xx;
          Xx = !0, Tx(), null === (xx = zx) || void 0 === xx || xx(), ox.close()
        }
      }
    }

    function qx(xx, Hx) {
      return new Promise((Ox => {
        const rx = Kx => {
          (0, cx.e)((() => {
            if (!Hx()) return void Ox(null);
            const hx = xx.isConnected ? mx(bx(xx)) : null;
            null !== hx || Kx <= 1 || !xx.isConnected ? Ox(hx) : rx(Kx - 1)
          }))
        };
        rx(ex)
      }))
    }
    let Lx = null;

    function Vx(xx, Hx) {
      let {
        canvas: Ox,
        x: rx,
        width: Kx
      } = xx;
      if (0 === Kx || 0 === Ox.height) return null;
      if (Lx ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Lx) return null;
      const hx = Lx.canvas;
      hx.height = Math.min(Ox.height, Hx), hx.width = Math.max(1, Math.round(Kx * hx.height / Ox.height));
      const cx = Lx;
      return cx.imageSmoothingQuality = "high", cx.drawImage(Ox, rx, 0, Kx, Ox.height, 0, 0, hx.width, hx.height), {
        cols: hx.width,
        rows: hx.height,
        pixels: cx.getImageData(0, 0, hx.width, hx.height).data
      }
    }

    function wx(xx) {
      for (let Hx = 3; Hx < xx.length; Hx += 4)
        if (0 !== xx[Hx]) return !0;
      return !1
    }
    async function Bx(xx) {
      var Hx;
      await Dx.n.load();
      const Ox = {
          name: xx.name,
          info: null,
          colour: null !== (Hx = xx.nameColour) && void 0 !== Hx ? Hx : "default",
          ranks: xx.ranks,
          effects: [],
          health: null,
          Wt: null,
          hideNameSeed: null,
          player: !xx.isYou && void 0 === xx.relation
        },
        rx = document.createElement("canvas");
      rx.getContext("2d", {
        willReadFrequently: !0
      });
      const [Kx, hx] = (0, Sx.g)((0, Sx.i)(Sx.c.Nametag, Ox), rx, !0);
      return 0 === Kx || 0 === hx ? null : {
        src: rx.toDataURL("image/png"),
        width: Kx,
        height: hx
      }
    }
  },
  36047: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => Kx,
      i: () => ox
    });
    var rx = Ox(1898);

    function Kx(xx) {
      var Hx;
      return {
        ...Jx.store,
        yaw: Jx.store.yaw + (null !== (Hx = rx.d[xx].previewYaw) && void 0 !== Hx ? Hx : 0)
      }
    }
    const hx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      cx = {
        ...hx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Jx = {
        player: hx,
        store: cx,
        showcase: {
          ...cx,
          target: [0, 1.9, 0]
        }
      };

    function tx(xx, Hx) {
      xx instanceof Promise ? xx.then(Hx).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Hx(xx)
    }
    class Sx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Hx;
        this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
      }
      resize(xx, Hx) {
        var Ox;
        this.size = {
          width: xx,
          height: Hx
        }, null === (Ox = this.opened) || void 0 === Ox || Ox.resize(xx, Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class Dx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Hx) {
        var Ox;
        null === (Ox = this.opened) || void 0 === Ox || Ox.setCosmetic(xx, Hx)
      }
      setNametag(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setNametag(xx)
      }
      playEmote(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.playEmote(xx)
      }
      setOrbit(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Hx;
        await this.ready, await (null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.untilDrawn(xx))
      }
      resize() {
        for (var xx, Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        this.size = Ox, null === (xx = this.opened) || void 0 === xx || xx.resize(...Ox)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const ox = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(xx) {
        this.host = xx
      }
      setDefaultHost(xx) {
        this.makeDefault = xx
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(xx) {
        return new Sx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Sx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Sx(this.current().openMobLineup(xx))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Hx) {
        return new Dx(this.current().openCharacter(xx, Hx))
      }
    }
  },
  36041: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx.e,
      d: () => rx.g,
      h: () => rx.i
    });
    var rx = Ox(36047);
    class Kx {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class hx {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(268), Ox.e(285), Ox.e(299), Ox.e(302), Ox.e(92), Ox.e(261), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(91), Ox.e(181)]).then((() => Ox(43679))))), this.characterScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(173), Ox.e(268), Ox.e(285), Ox.e(299), Ox.e(302), Ox.e(92), Ox.e(227), Ox.e(261), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(91), Ox.e(286), Ox.e(180)]).then((() => Ox(43778)))))
      }
      openMob(xx) {
        return this.mobScene.run((Hx => Hx.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((Hx => Hx.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((Hx => Hx.openMobLineupPreview(xx)))
      }
      openCharacter(xx, Hx) {
        return this.characterScene.run((Ox => Ox.openCharacterPreview(xx, Hx)))
      }
    }
    rx.i.setDefaultHost((() => new hx))
  },
  38296: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      i: () => hx
    });
    const rx = 4e5,
      Kx = 2;

    function hx(xx, Hx, Ox) {
      let [hx, cx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Hx], Jx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx, tx = Math.min(Number.isFinite(Ox) && Ox > 0 ? Ox : 1, Kx);
      const Sx = Math.max(0, hx, xx) * Math.max(0, cx, Hx) * tx * tx;
      return Sx > Jx && (tx *= Math.sqrt(Jx / Sx)), [Math.max(1, Math.floor(Math.max(0, xx) * tx)), Math.max(1, Math.floor(Math.max(0, Hx) * tx))]
    }
  },
  36025: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => ox,
      i: () => Dx
    });
    const rx = .01,
      Kx = .08,
      hx = .01,
      cx = 5,
      Jx = 100,
      tx = 40,
      Sx = 800;

    function Dx(xx, Hx, Ox) {
      return {
        ...xx,
        alpha: xx.alpha - Hx * rx,
        beta: Math.min(Math.PI - hx, Math.max(hx, xx.beta - Ox * rx))
      }
    }

    function ox(xx) {
      const {
        canvas: Hx
      } = xx;
      let Ox = null;
      const rx = xx => {
          var rx;
          Ox = {
            pointer: xx.pointerId,
            x: xx.clientX,
            y: xx.clientY
          }, null === (rx = Hx.setPointerCapture) || void 0 === rx || rx.call(Hx, xx.pointerId)
        },
        hx = Hx => {
          var rx;
          const Kx = xx.orbit;
          if ((null === (rx = Ox) || void 0 === rx ? void 0 : rx.pointer) !== Hx.pointerId || null === Kx) return;
          const hx = Hx.clientX - Ox.x,
            cx = Hx.clientY - Ox.y;
          Ox = {
            ...Ox,
            x: Hx.clientX,
            y: Hx.clientY
          }, xx.setOrbit({
            ...Dx(Kx, hx, cx),
            radius: Kx.radius
          })
        },
        ox = xx => {
          var Hx;
          (null === (Hx = Ox) || void 0 === Hx ? void 0 : Hx.pointer) === xx.pointerId && (Ox = null)
        },
        ix = Hx => {
          const Ox = xx.orbit;
          if (null === Ox) return;
          Hx.preventDefault();
          const rx = Hx.deltaY * (Hx.deltaMode === WheelEvent.DOM_DELTA_LINE ? tx : Hx.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Sx : 1),
            hx = Math.min(Jx, Math.max(cx, Ox.radius + rx * Kx));
          xx.setOrbit({
            ...Ox,
            radius: hx
          })
        };
      return Hx.style.touchAction = "none", Hx.addEventListener("pointerdown", rx), Hx.addEventListener("pointermove", hx), Hx.addEventListener("pointerup", ox), Hx.addEventListener("pointercancel", ox), Hx.addEventListener("wheel", ix, {
        passive: !1
      }), () => {
        Hx.removeEventListener("pointerdown", rx), Hx.removeEventListener("pointermove", hx), Hx.removeEventListener("pointerup", ox), Hx.removeEventListener("pointercancel", ox), Hx.removeEventListener("wheel", ix)
      }
    }
  },
  38292: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Nx,
      g: () => Dx,
      j: () => Xx,
      l: () => ox,
      m: () => Ax,
      p: () => Ix,
      r: () => jx,
      u: () => ix
    });
    const rx = 30,
      Kx = 4;
    let hx = 0,
      cx = !1,
      Jx = !1,
      tx = Number.NEGATIVE_INFINITY,
      Sx = [];

    function Dx() {
      0 === hx && (cx = !1, Jx = !1), hx++;
      let xx = !1;
      return () => {
        xx || (xx = !0, hx--)
      }
    }

    function ox(xx) {
      xx && (Jx = !0)
    }

    function ix() {
      return Jx
    }

    function Xx(xx) {
      cx = xx
    }

    function Ix() {
      return hx > 0
    }

    function jx(xx) {
      return !(hx > 0 && (cx || xx - tx < 1e3 / rx - Kx)) && (tx = xx, !0)
    }

    function Nx(xx) {
      return Sx.push(xx), () => {
        Sx = Sx.filter((Hx => Hx !== xx))
      }
    }

    function Ax() {
      if (0 === Sx.length) return;
      const xx = Sx;
      Sx = [];
      for (const Ox of xx) try {
        Ox()
      } catch (Hx) {
        console.warn("[bloxd-previews] an after-draw callback threw", Hx)
      }
    }
  },
  38668: (xx, Hx, Ox) => {
    function rx(xx) {
      return "fetch" === xx || "timeout" === xx || "integrity" === xx ? "download" : "browser"
    }
    Ox.d(Hx, {
      e: () => Kx,
      g: () => tx,
      h: () => Dx,
      k: () => Jx,
      n: () => cx,
      o: () => Sx,
      p: () => rx,
      s: () => hx
    });
    const Kx = "https://discord.gg/playbloxd";

    function hx(xx, Hx) {
      return "download" === xx ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === xx || "noContext" === xx || "graphicsLost" === xx ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${xx}Title`,
        help: `wasmUnsupported:${xx}Help${Hx?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Hx ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Hx ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === xx ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function cx(xx, Hx) {
      return {
        ...hx(xx, Hx),
        help: Hx ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${xx}StillHelp`
      }
    }

    function Jx(xx) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${xx}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function tx(xx, Hx) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Hx ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: xx.code
        },
        discordLink: Hx,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Sx() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Dx(xx, Hx, Ox) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Ox ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: xx.reason
        },
        discordLink: null === xx.name,
        confirm: Hx ? "general:reconnect" : xx.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38441: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    const rx = {
      wait: function(xx) {
        return new Promise((Hx => {
          setTimeout(Hx, xx)
        }))
      },
      stallMs: 2e4
    };
    class Kx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx;
        this.url = xx, this.options = Hx, this.timing = Ox, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Hx => (this.fetchAbort === xx && (this.fetchAbort = null), Hx)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(xx) {
        for (let Hx = 0;; Hx++) {
          const Ox = new URL(this.url);
          if (Hx > 0 && Ox.searchParams.set("cache-bust", `${Date.now()}-${Hx}`), await this.fetchWhole(Ox, xx)) return this.scriptUrl = Ox, !0;
          if (Hx >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Hx), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, Hx) {
        const Ox = new AbortController;
        let rx;
        const Kx = () => {
            clearTimeout(rx), rx = setTimeout((() => {
              Ox.abort()
            }), this.timing.stallMs)
          },
          hx = () => {
            Ox.abort()
          };
        Hx.addEventListener("abort", hx, {
          once: !0
        }), Kx();
        try {
          var cx;
          const Hx = await fetch(xx, {
            signal: Ox.signal
          });
          if (!Hx.ok) return !1;
          const rx = null === (cx = Hx.body) || void 0 === cx ? void 0 : cx.getReader();
          if (!rx) return !1;
          for (;;) {
            const {
              done: xx
            } = await rx.read();
            if (xx) return !0;
            Kx()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(rx), Hx.removeEventListener("abort", hx)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);