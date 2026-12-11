export const id = 261;
export const ids = [261];
export const modules = {
  39781: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => tx,
      c: () => Ax,
      e: () => Qx
    });
    var Kx = Hx(39773),
      rx = Hx(5938),
      vx = Hx(39790),
      Bx = Hx(5947);
    const ox = new(Hx(39793).c)(new URL(Hx.p + Hx.u(44), Hx.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var fx = Hx(1107),
      cx = Hx(113);
    const Tx = 3e4,
      px = 1e4;
    let hx = null,
      Px = !1,
      Zx = 0;
    const jx = new Map;
    const Yx = !1;

    function Sx() {
      return !Px && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, cx.isWebKit)()
    }

    function dx(xx) {
      var Ex;
      Px || console.warn(`[loading-character] pictures are taken on the page, as their worker ${xx}`), Px = !0, null === (Ex = hx) || void 0 === Ex || Ex.then((xx => {
        xx.terminate()
      }), (() => {})), hx = null;
      for (const Hx of jx.values()) Hx("failed");
      jx.clear()
    }

    function Gx() {
      return hx ??= (async () => {
        const xx = await async function() {
          return await ox.ready(), ox.start()
        }(), Ex = new Promise(((Ex, Hx) => {
          xx.onmessage = Hx => {
            var Kx;
            let {
              data: rx
            } = Hx;
            "started" !== rx.type ? "failed" !== rx.type ? (null === (Kx = jx.get(rx.id)) || void 0 === Kx || Kx(rx.url), jx.delete(rx.id)) : dx(`failed a picture (${rx.message})`) : Ex(xx)
          }, xx.onerror = xx => {
            xx.preventDefault();
            const Ex = xx.message || "its script did not load or run";
            dx(`stopped (${Ex})`), Hx(new Error(Ex))
          }
        }));
        return (0, fx.i)(Ex, Tx, `did not start in ${Tx/1e3} s`).catch((Ex => {
          throw xx.terminate(), Ex
        }))
      })(), hx
    }
    const ux = 480,
      ax = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Rx(xx, Ex) {
      try {
        performance.measure(xx, {
          start: Ex,
          end: performance.now()
        })
      } catch {}
    }

    function tx(xx) {
      const Ex = Math.min(xx.width, Math.round(xx.height * rx.g));
      return {
        canvas: xx,
        x: Math.round((xx.width - Ex) / 2),
        width: Ex,
        y: 0,
        height: xx.height
      }
    }

    function Ax(xx, Ex, Hx, rx) {
      return new Promise((vx => {
        let ox = !1;
        const Tx = rx => {
          (0, Kx.d)((() => {
            if (!Ex() || !xx.isConnected) return void vx();
            const Kx = tx(xx),
              hx = bx(Kx);
            if (null === hx) return void vx();
            if ("Ap" === Hx.wanted(hx.height)) return Hx.Ap(), void vx();
            const ux = (0, Bx.q)(),
              Ax = () => {
                rx > 1 && Ex() ? Tx(rx - 1) : vx()
              },
              nx = xx => {
                const Ex = performance.now();
                Hx.taken(xx, hx.height, ux), Rx(ax.keep, Ex)
              },
              wx = performance.now(),
              Dx = !ox && Yx && Sx() ? function(xx, Ex) {
                const {
                  canvas: Hx,
                  x: Kx,
                  width: rx
                } = xx;
                try {
                  if ((0, cx.isBlink)()) {
                    const xx = {
                      resizeWidth: Ex.width,
                      resizeHeight: Ex.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Hx, Kx, 0, rx, Hx.height, xx).then((xx => ({
                      bitmap: xx,
                      crop: {
                        x: 0,
                        width: xx.width
                      }
                    })))
                  }
                  return createImageBitmap(Hx).then((xx => ({
                    bitmap: xx,
                    crop: {
                      x: Kx,
                      width: rx
                    }
                  })))
                } catch {
                  return null
                }
              }(Kx, hx) : null;
            if (null === Dx) {
              const xx = Qx(Kx);
              return Rx(ax.page, wx), null === xx ? void Ax() : (nx(xx), void vx())
            }
            Rx(ax.snapshot, wx);
            (async () => {
              let xx;
              try {
                xx = await Dx
              } catch {
                return ox = !0, void Ax()
              }
              const Ex = await async function(xx, Ex, Hx, Kx) {
                let rx = null;
                if (!Px) try {
                  rx = await Gx()
                } catch (Tx) {
                  dx(`did not start (${String(Tx)})`)
                }
                if (null === rx || Px) return xx.close(), "failed";
                const vx = ++Zx,
                  Bx = new Promise((xx => {
                    jx.set(vx, xx)
                  })),
                  ox = {
                    type: "picture",
                    id: vx,
                    bitmap: xx,
                    crop: Ex,
                    width: Hx,
                    height: Kx
                  };
                try {
                  rx.postMessage(ox, [xx])
                } catch (Tx) {
                  return jx.delete(vx), xx.close(), dx(`refused a picture (${String(Tx)})`), "failed"
                }
                const cx = `did not answer in ${px/1e3} s`;
                return (0, fx.i)(Bx, px, cx).catch((() => (dx(cx), "failed")))
              }(xx.bitmap, xx.crop, hx.width, hx.height).catch((() => "failed"));
              Rx(ax.worker, wx), null !== Ex && "failed" !== Ex ? (nx(Ex), vx()) : Ax()
            })()
          }))
        };
        Tx(rx)
      }))
    }

    function bx(xx) {
      let {
        width: Ex,
        height: Hx
      } = xx;
      if (Ex <= 0 || Hx <= 0) return null;
      const Kx = Math.min(1, ux / Hx);
      return {
        width: Math.max(1, Math.round(Ex * Kx)),
        height: Math.max(1, Math.round(Hx * Kx))
      }
    }

    function Qx(xx) {
      const Ex = bx(xx);
      if (null === Ex) return null;
      const {
        canvas: Hx,
        x: Kx,
        width: rx,
        y: Bx,
        height: ox
      } = xx, fx = document.createElement("canvas");
      fx.width = Ex.width, fx.height = Ex.height;
      const cx = fx.getContext("2d", {
        willReadFrequently: !0
      });
      return cx ? (cx.drawImage(Hx, Kx, Bx, rx, ox, 0, 0, fx.width, fx.height), (0, vx.e)(cx.getImageData(0, 0, fx.width, fx.height).data) ? fx.toDataURL("image/webp", .85) : null) : null
    }
  },
  39790: (xx, Ex, Hx) => {
    function Kx(xx) {
      for (let Ex = 3; Ex < xx.length; Ex += 4)
        if (0 !== xx[Ex]) return !0;
      return !1
    }
    Hx.d(Ex, {
      e: () => Kx
    })
  },
  37567: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    const Kx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      rx = {
        ...Kx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vx = {
        player: Kx,
        store: rx,
        showcase: {
          ...rx,
          target: [0, 1.9, 0]
        }
      }
  },
  37564: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => cx
    });
    var Kx = Hx(1891),
      rx = Hx(37567);

    function vx(xx) {
      var Ex;
      return {
        ...rx.c.store,
        yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
      }
    }

    function Bx(xx, Ex) {
      xx instanceof Promise ? xx.then(Ex).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Ex(xx)
    }
    class ox {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Ex;
        this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
      }
      resize(xx, Ex) {
        var Hx;
        this.size = {
          width: xx,
          height: Ex
        }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class fx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
          if (this.closed) xx.close();
          else {
            this.opened = xx, null !== this.size && xx.resize(...this.size);
            for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
            null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Ex) {
        var Hx;
        this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
      }
      setNametag(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
      }
      playEmote(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
      }
      setArmour(xx) {
        var Ex;
        this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
      }
      setParked(xx) {
        var Ex;
        this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
      }
      setStill(xx) {
        var Ex;
        this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
      }
      setOrbit(xx) {
        var Ex;
        null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Ex;
        await this.ready, await (null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.untilDrawn(xx))
      }
      resize() {
        for (var xx, Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        this.size = Hx, null === (xx = this.opened) || void 0 === xx || xx.resize(...Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const cx = new class {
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
        return new ox(this.current().openMob(xx))
      }
      openPet(xx) {
        return new ox(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new ox(this.current().openMobLineup(xx))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Ex) {
        return new fx(this.current().openCharacter(xx, Ex))
      }
    }
  },
  37555: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx.c,
      g: () => Bx,
      k: () => Kx.f
    });
    var Kx = Hx(37564);
    class rx {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class vx {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204), Hx.e(103), Hx.e(323), Hx.e(121), Hx.e(284)]).then((() => Hx(42630))))), this.characterScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(196), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(260), Hx.e(130), Hx.e(293), Hx.e(125), Hx.e(241), Hx.e(154), Hx.e(204), Hx.e(103), Hx.e(323), Hx.e(121), Hx.e(203)]).then((() => Hx(43617)))))
      }
      openMob(xx) {
        return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
      }
      openCharacter(xx, Ex) {
        return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
      }
    }

    function Bx(xx) {
      return Kx.f.openMobLineup(xx)
    }
    Kx.f.setDefaultHost((() => new vx))
  },
  39773: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Gx,
      e: () => hx,
      h: () => Yx,
      l: () => Zx,
      p: () => Px,
      s: () => ux,
      t: () => Sx,
      w: () => dx,
      y: () => jx
    });
    var Kx = Hx(6579);
    const rx = 30,
      vx = 4;
    let Bx = 0,
      ox = [],
      fx = !1,
      cx = !1,
      Tx = Number.NEGATIVE_INFINITY,
      px = [];

    function hx() {
      0 === Bx && (fx = !1, cx = !1), Bx++;
      let xx = !1;
      return () => {
        xx || (xx = !0, Bx--)
      }
    }

    function Px() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx;
      Bx + ox.length === 0 && (fx = !1);
      const Ex = {
        fps: xx
      };
      return ox.push(Ex), () => {
        const xx = ox.indexOf(Ex);
        xx >= 0 && ox.splice(xx, 1)
      }
    }

    function Zx(xx) {
      xx && (cx = !0)
    }

    function jx() {
      return cx
    }

    function Yx(xx) {
      fx = xx
    }

    function Sx() {
      return Bx > 0
    }

    function dx(xx) {
      return (0, Kx.b)(xx), !(Bx + ox.length > 0 && (fx || xx - Tx < 1e3 / Math.min(Bx > 0 ? rx : 1 / 0, ...ox.map((xx => xx.fps))) - vx)) && (Tx = xx, !0)
    }

    function Gx(xx) {
      return px.push(xx), () => {
        px = px.filter((Ex => Ex !== xx))
      }
    }

    function ux() {
      if (0 === px.length) return;
      const xx = px;
      px = [];
      for (const Hx of xx) try {
        Hx()
      } catch (Ex) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ex)
      }
    }
  },
  39793: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx
    });
    const Kx = {
      wait: function(xx) {
        return new Promise((Ex => {
          setTimeout(Ex, xx)
        }))
      },
      stallMs: 2e4
    };
    class rx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
        this.url = xx, this.options = Ex, this.timing = Hx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Ex => (this.fetchAbort === xx && (this.fetchAbort = null), Ex)))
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
        for (let Ex = 0;; Ex++) {
          const Hx = new URL(this.url);
          if (Ex > 0 && Hx.searchParams.set("cache-bust", `${Date.now()}-${Ex}`), await this.fetchWhole(Hx, xx)) return this.scriptUrl = Hx, !0;
          if (Ex >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Ex), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, Ex) {
        const Hx = new AbortController;
        let Kx;
        const rx = () => {
            clearTimeout(Kx), Kx = setTimeout((() => {
              Hx.abort()
            }), this.timing.stallMs)
          },
          vx = () => {
            Hx.abort()
          };
        Ex.addEventListener("abort", vx, {
          once: !0
        }), rx();
        try {
          var Bx;
          const Ex = await fetch(xx, {
            signal: Hx.signal
          });
          if (!Ex.ok) return !1;
          const Kx = null === (Bx = Ex.body) || void 0 === Bx ? void 0 : Bx.getReader();
          if (!Kx) return !1;
          for (;;) {
            const {
              done: xx
            } = await Kx.read();
            if (xx) return !0;
            rx()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Kx), Ex.removeEventListener("abort", vx)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);