export const id = 248;
export const ids = [248, 272];
export const modules = {
  39277: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      f: () => fx
    });
    var Zx = gx(39266),
      Px = gx(39262);
    const Ux = 16,
      bx = 40;
    let Fx = null;

    function fx(xx) {
      const px = kx({
        canvas: xx,
        x: 0,
        width: xx.width
      }, bx);
      if (null === px || !(0, Zx.c)(px.pixels)) return null;
      const gx = new Uint8Array(px.cols * px.rows);
      for (let Zx = 0; Zx < gx.length; Zx++) gx[Zx] = 0 !== px.pixels[4 * Zx + 3] ? 1 : 0;
      return {
        cols: px.cols,
        rows: px.rows,
        drawn: gx
      }
    }

    function zx(xx) {
      const px = kx((0, Px.c)(xx), Ux);
      return null !== px && (0, Zx.c)(px.pixels)
    }

    function kx(xx, px) {
      let {
        canvas: gx,
        x: Zx,
        width: Px
      } = xx;
      if (0 === Px || 0 === gx.height) return null;
      if (Fx ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Fx) return null;
      const Ux = Fx.canvas;
      Ux.height = Math.min(gx.height, px), Ux.width = Math.max(1, Math.round(Px * Ux.height / gx.height));
      const bx = Fx;
      return bx.imageSmoothingQuality = "high", bx.drawImage(gx, Zx, 0, Px, gx.height, 0, 0, Ux.width, Ux.height), {
        cols: Ux.width,
        rows: Ux.height,
        pixels: bx.getImageData(0, 0, Ux.width, Ux.height).data
      }
    }
  },
  39280: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Fx
    });
    var Zx = gx(792),
      Px = gx(4117);
    const Ux = 30,
      bx = 1e4;

    function Fx(xx, px, gx) {
      for (const bx of Zx.n) {
        var Ux;
        xx.setCosmetic(bx, null !== (Ux = px.cosmetics[bx]) && void 0 !== Ux ? Ux : (0, Px.e)(bx))
      }
      const Fx = Promise.all(Zx.n.map((px => xx.untilDrawn(px)))).then((() => !0)),
        fx = new Promise((xx => {
          setTimeout((() => {
            gx((() => {
              xx(!1)
            }))
          }), bx)
        }));
      return Promise.race([Fx, fx])
    }
  },
  39283: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      rasterNametag: () => bx
    });
    var Zx = gx(39289),
      Px = gx(39293),
      Ux = gx(39391);
    async function bx(xx) {
      var px;
      await Ux.l.load();
      const gx = {
          name: xx.name,
          info: null,
          colour: null !== (px = xx.nameColour) && void 0 !== px ? px : "default",
          ranks: xx.ranks,
          effects: [],
          health: null,
          Gb: null,
          hideNameSeed: null,
          player: !xx.isYou && void 0 === xx.relation
        },
        bx = document.createElement("canvas");
      bx.getContext("2d", {
        willReadFrequently: !0
      });
      const [Fx, fx] = (0, Px.e)((0, Px.f)(Zx.d.Nametag, gx), bx, !0);
      return 0 === Fx || 0 === fx ? null : {
        src: bx.toDataURL("image/png"),
        width: Fx,
        height: fx
      }
    }
  },
  39262: (xx, px, gx) => {
    gx.d(px, {
      c: () => nx,
      g: () => ox,
      k: () => Tx,
      o: () => Lx
    });
    var Zx = gx(39250),
      Px = gx(5530),
      Ux = gx(39266),
      bx = gx(5544);
    const Fx = new(gx(39271).d)(new URL(gx.p + gx.u(43), gx.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var fx = gx(1233),
      zx = gx(110);
    const kx = 3e4,
      sx = 1e4;
    let ax = null,
      wx = !1,
      Nx = 0;
    const lx = new Map;
    const Ix = !1;

    function cx() {
      return !wx && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, zx.isWebKit)()
    }

    function vx(xx) {
      var px;
      wx || console.warn(`[loading-character] pictures are taken on the page, as their worker ${xx}`), wx = !0, null === (px = ax) || void 0 === px || px.then((xx => {
        xx.terminate()
      }), (() => {})), ax = null;
      for (const gx of lx.values()) gx("failed");
      lx.clear()
    }

    function dx() {
      return ax ??= (async () => {
        const xx = await async function() {
          return await Fx.ready(), Fx.start()
        }(), px = new Promise(((px, gx) => {
          xx.onmessage = gx => {
            var Zx;
            let {
              data: Px
            } = gx;
            "started" !== Px.type ? "failed" !== Px.type ? (null === (Zx = lx.get(Px.id)) || void 0 === Zx || Zx(Px.url), lx.delete(Px.id)) : vx(`failed a picture (${Px.message})`) : px(xx)
          }, xx.onerror = xx => {
            xx.preventDefault();
            const px = xx.message || "its script did not load or run";
            vx(`stopped (${px})`), gx(new Error(px))
          }
        }));
        return (0, fx.k)(px, kx, `did not start in ${kx/1e3} s`).catch((px => {
          throw xx.terminate(), px
        }))
      })(), ax
    }
    const Yx = 480,
      qx = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function hx(xx, px) {
      try {
        performance.measure(xx, {
          start: px,
          end: performance.now()
        })
      } catch {}
    }

    function nx(xx) {
      const px = Math.min(xx.width, Math.round(xx.height * Px.e));
      return {
        canvas: xx,
        x: Math.round((xx.width - px) / 2),
        width: px
      }
    }

    function ox(xx, px, gx, Px) {
      return new Promise((Ux => {
        let Fx = !1;
        const kx = Px => {
          (0, Zx.b)((() => {
            if (!px() || !xx.isConnected) return void Ux();
            const Zx = nx(xx),
              ax = Lx(Zx);
            if (null === ax) return void Ux();
            if ("gs" === gx.wanted(ax.height)) return gx.gs(), void Ux();
            const Yx = (0, bx.s)(),
              ox = () => {
                Px > 1 && px() ? kx(Px - 1) : Ux()
              },
              Cx = xx => {
                const px = performance.now();
                gx.taken(xx, ax.height, Yx), hx(qx.keep, px)
              },
              Hx = performance.now(),
              Bx = !Fx && Ix && cx() ? function(xx, px) {
                const {
                  canvas: gx,
                  x: Zx,
                  width: Px
                } = xx;
                try {
                  if ((0, zx.isBlink)()) {
                    const xx = {
                      resizeWidth: px.width,
                      resizeHeight: px.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(gx, Zx, 0, Px, gx.height, xx).then((xx => ({
                      bitmap: xx,
                      crop: {
                        x: 0,
                        width: xx.width
                      }
                    })))
                  }
                  return createImageBitmap(gx).then((xx => ({
                    bitmap: xx,
                    crop: {
                      x: Zx,
                      width: Px
                    }
                  })))
                } catch {
                  return null
                }
              }(Zx, ax) : null;
            if (null === Bx) {
              const xx = Tx(Zx);
              return hx(qx.page, Hx), null === xx ? void ox() : (Cx(xx), void Ux())
            }
            hx(qx.snapshot, Hx);
            (async () => {
              let xx;
              try {
                xx = await Bx
              } catch {
                return Fx = !0, void ox()
              }
              const px = await async function(xx, px, gx, Zx) {
                let Px = null;
                if (!wx) try {
                  Px = await dx()
                } catch (kx) {
                  vx(`did not start (${String(kx)})`)
                }
                if (null === Px || wx) return xx.close(), "failed";
                const Ux = ++Nx,
                  bx = new Promise((xx => {
                    lx.set(Ux, xx)
                  })),
                  Fx = {
                    type: "picture",
                    id: Ux,
                    bitmap: xx,
                    crop: px,
                    width: gx,
                    height: Zx
                  };
                try {
                  Px.postMessage(Fx, [xx])
                } catch (kx) {
                  return lx.delete(Ux), xx.close(), vx(`refused a picture (${String(kx)})`), "failed"
                }
                const zx = `did not answer in ${sx/1e3} s`;
                return (0, fx.k)(bx, sx, zx).catch((() => (vx(zx), "failed")))
              }(xx.bitmap, xx.crop, ax.width, ax.height).catch((() => "failed"));
              hx(qx.worker, Hx), null !== px && "failed" !== px ? (Cx(px), Ux()) : ox()
            })()
          }))
        };
        kx(Px)
      }))
    }

    function Lx(xx) {
      let {
        canvas: px,
        width: gx
      } = xx;
      if (0 === gx || 0 === px.height) return null;
      const Zx = Math.min(1, Yx / px.height);
      return {
        width: Math.max(1, Math.round(gx * Zx)),
        height: Math.max(1, Math.round(px.height * Zx))
      }
    }

    function Tx(xx) {
      const px = Lx(xx);
      if (null === px) return null;
      const {
        canvas: gx,
        x: Zx,
        width: Px
      } = xx, bx = document.createElement("canvas");
      bx.width = px.width, bx.height = px.height;
      const Fx = bx.getContext("2d", {
        willReadFrequently: !0
      });
      return Fx ? (Fx.drawImage(gx, Zx, 0, Px, gx.height, 0, 0, bx.width, bx.height), (0, Ux.c)(Fx.getImageData(0, 0, bx.width, bx.height).data) ? bx.toDataURL("image/webp", .85) : null) : null
    }
  },
  39266: (xx, px, gx) => {
    function Zx(xx) {
      for (let px = 3; px < xx.length; px += 4)
        if (0 !== xx[px]) return !0;
      return !1
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  37019: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    const Zx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Px = {
        ...Zx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ux = {
        player: Zx,
        store: Px,
        showcase: {
          ...Px,
          target: [0, 1.9, 0]
        }
      }
  },
  37012: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      e: () => zx
    });
    var Zx = gx(1887),
      Px = gx(37019);

    function Ux(xx) {
      var px;
      return {
        ...Px.d.store,
        yaw: Px.d.store.yaw + (null !== (px = Zx.d[xx].previewYaw) && void 0 !== px ? px : 0)
      }
    }

    function bx(xx, px) {
      xx instanceof Promise ? xx.then(px).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : px(xx)
    }
    class Fx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var px;
        this.view = xx, null === (px = this.opened) || void 0 === px || px.show(xx)
      }
      resize(xx, px) {
        var gx;
        this.size = {
          width: xx,
          height: px
        }, null === (gx = this.opened) || void 0 === gx || gx.resize(xx, px)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class fx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), bx(xx, (xx => {
          if (this.closed) xx.close();
          else {
            this.opened = xx, null !== this.size && xx.resize(...this.size);
            for (const [px, gx] of this.cosmetics) xx.setCosmetic(px, gx);
            null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, px;
        return null !== (xx = null === (px = this.opened) || void 0 === px ? void 0 : px.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, px) {
        var gx;
        this.cosmetics.set(xx, px), null === (gx = this.opened) || void 0 === gx || gx.setCosmetic(xx, px)
      }
      setNametag(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.setNametag(xx)
      }
      playEmote(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.playEmote(xx)
      }
      setArmour(xx) {
        var px;
        this.armour = xx, null === (px = this.opened) || void 0 === px || px.setArmour(xx)
      }
      setParked(xx) {
        var px;
        this.parked = xx, null === (px = this.opened) || void 0 === px || px.setParked(xx)
      }
      setStill(xx) {
        var px;
        this.still = xx, null === (px = this.opened) || void 0 === px || px.setStill(xx)
      }
      setOrbit(xx) {
        var px;
        null === (px = this.opened) || void 0 === px || px.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var px;
        await this.ready, await (null === (px = this.opened) || void 0 === px ? void 0 : px.untilDrawn(xx))
      }
      resize() {
        for (var xx, px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        this.size = gx, null === (xx = this.opened) || void 0 === xx || xx.resize(...gx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const zx = new class {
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
        return new Fx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Fx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Fx(this.current().openMobLineup(xx))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, px) {
        return new fx(this.current().openCharacter(xx, px))
      }
    }
  },
  37004: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.b,
      g: () => Zx.e
    });
    var Zx = gx(37012);
    class Px {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class Ux {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(348), gx.e(294), gx.e(311), gx.e(325), gx.e(328), gx.e(100), gx.e(285), gx.e(124), gx.e(300), gx.e(227), gx.e(145), gx.e(99), gx.e(191)]).then((() => gx(45152))))), this.characterScene = new Px((() => Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(97), gx.e(94), gx.e(98), gx.e(320), gx.e(95), gx.e(96), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(180), gx.e(348), gx.e(294), gx.e(311), gx.e(325), gx.e(328), gx.e(100), gx.e(285), gx.e(124), gx.e(300), gx.e(227), gx.e(273), gx.e(145), gx.e(99), gx.e(312), gx.e(189)]).then((() => gx(45266)))))
      }
      openMob(xx) {
        return this.mobScene.run((px => px.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((px => px.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((px => px.openMobLineupPreview(xx)))
      }
      openCharacter(xx, px) {
        return this.characterScene.run((gx => gx.openCharacterPreview(xx, px)))
      }
    }
    Zx.e.setDefaultHost((() => new Ux))
  },
  39250: (xx, px, gx) => {
    gx.d(px, {
      b: () => vx,
      f: () => sx,
      h: () => lx,
      k: () => wx,
      n: () => ax,
      r: () => dx,
      t: () => Ix,
      v: () => cx,
      x: () => Nx
    });
    const Zx = 30,
      Px = 4;
    let Ux = 0,
      bx = [],
      Fx = !1,
      fx = !1,
      zx = Number.NEGATIVE_INFINITY,
      kx = [];

    function sx() {
      0 === Ux && (Fx = !1, fx = !1), Ux++;
      let xx = !1;
      return () => {
        xx || (xx = !0, Ux--)
      }
    }

    function ax() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zx;
      Ux + bx.length === 0 && (Fx = !1);
      const px = {
        fps: xx
      };
      return bx.push(px), () => {
        const xx = bx.indexOf(px);
        xx >= 0 && bx.splice(xx, 1)
      }
    }

    function wx(xx) {
      xx && (fx = !0)
    }

    function Nx() {
      return fx
    }

    function lx(xx) {
      Fx = xx
    }

    function Ix() {
      return Ux > 0
    }

    function cx(xx) {
      return !(Ux + bx.length > 0 && (Fx || xx - zx < 1e3 / Math.min(Ux > 0 ? Zx : 1 / 0, ...bx.map((xx => xx.fps))) - Px)) && (zx = xx, !0)
    }

    function vx(xx) {
      return kx.push(xx), () => {
        kx = kx.filter((px => px !== xx))
      }
    }

    function dx() {
      if (0 === kx.length) return;
      const xx = kx;
      kx = [];
      for (const gx of xx) try {
        gx()
      } catch (px) {
        console.warn("[bloxd-previews] an after-draw callback threw", px)
      }
    }
  },
  39271: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    const Zx = {
      wait: function(xx) {
        return new Promise((px => {
          setTimeout(px, xx)
        }))
      },
      stallMs: 2e4
    };
    class Px {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx;
        this.url = xx, this.options = px, this.timing = gx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((px => (this.fetchAbort === xx && (this.fetchAbort = null), px)))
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
        for (let px = 0;; px++) {
          const gx = new URL(this.url);
          if (px > 0 && gx.searchParams.set("cache-bust", `${Date.now()}-${px}`), await this.fetchWhole(gx, xx)) return this.scriptUrl = gx, !0;
          if (px >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** px), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, px) {
        const gx = new AbortController;
        let Zx;
        const Px = () => {
            clearTimeout(Zx), Zx = setTimeout((() => {
              gx.abort()
            }), this.timing.stallMs)
          },
          Ux = () => {
            gx.abort()
          };
        px.addEventListener("abort", Ux, {
          once: !0
        }), Px();
        try {
          var bx;
          const px = await fetch(xx, {
            signal: gx.signal
          });
          if (!px.ok) return !1;
          const Zx = null === (bx = px.body) || void 0 === bx ? void 0 : bx.getReader();
          if (!Zx) return !1;
          for (;;) {
            const {
              done: xx
            } = await Zx.read();
            if (xx) return !0;
            Px()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Zx), px.removeEventListener("abort", Ux)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);