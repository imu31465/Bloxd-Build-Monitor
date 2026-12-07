export const id = 248;
export const ids = [248, 272];
export const modules = {
  39177: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      h: () => fb
    });
    var Yb = Qb(39165),
      Vb = Qb(39157);
    const Hb = 16,
      Sb = 40;
    let rb = null;

    function fb(bb) {
      const Lb = Ab({
        canvas: bb,
        x: 0,
        width: bb.width
      }, Sb);
      if (null === Lb || !(0, Yb.c)(Lb.pixels)) return null;
      const Qb = new Uint8Array(Lb.cols * Lb.rows);
      for (let Yb = 0; Yb < Qb.length; Yb++) Qb[Yb] = 0 !== Lb.pixels[4 * Yb + 3] ? 1 : 0;
      return {
        cols: Lb.cols,
        rows: Lb.rows,
        drawn: Qb
      }
    }

    function mb(bb) {
      const Lb = Ab((0, Vb.d)(bb), Hb);
      return null !== Lb && (0, Yb.c)(Lb.pixels)
    }

    function Ab(bb, Lb) {
      let {
        canvas: Qb,
        x: Yb,
        width: Vb
      } = bb;
      if (0 === Vb || 0 === Qb.height) return null;
      if (rb ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === rb) return null;
      const Hb = rb.canvas;
      Hb.height = Math.min(Qb.height, Lb), Hb.width = Math.max(1, Math.round(Vb * Hb.height / Qb.height));
      const Sb = rb;
      return Sb.imageSmoothingQuality = "high", Sb.drawImage(Qb, Yb, 0, Vb, Qb.height, 0, 0, Hb.width, Hb.height), {
        cols: Hb.width,
        rows: Hb.height,
        pixels: Sb.getImageData(0, 0, Hb.width, Hb.height).data
      }
    }
  },
  39181: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      f: () => rb
    });
    var Yb = Qb(773),
      Vb = Qb(4084);
    const Hb = 30,
      Sb = 1e4;

    function rb(bb, Lb, Qb) {
      for (const Sb of Yb.x) {
        var Hb;
        bb.setCosmetic(Sb, null !== (Hb = Lb.cosmetics[Sb]) && void 0 !== Hb ? Hb : (0, Vb.d)(Sb))
      }
      const rb = Promise.all(Yb.x.map((Lb => bb.untilDrawn(Lb)))).then((() => !0)),
        fb = new Promise((bb => {
          setTimeout((() => {
            Qb((() => {
              bb(!1)
            }))
          }), Sb)
        }));
      return Promise.race([rb, fb])
    }
  },
  39186: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      rasterNametag: () => Sb
    });
    var Yb = Qb(39189),
      Vb = Qb(39195),
      Hb = Qb(39291);
    async function Sb(bb) {
      var Lb;
      await Hb.n.load();
      const Qb = {
          name: bb.name,
          info: null,
          colour: null !== (Lb = bb.nameColour) && void 0 !== Lb ? Lb : "default",
          ranks: bb.ranks,
          effects: [],
          health: null,
          CS: null,
          hideNameSeed: null,
          player: !bb.isYou && void 0 === bb.relation
        },
        Sb = document.createElement("canvas");
      Sb.getContext("2d", {
        willReadFrequently: !0
      });
      const [rb, fb] = (0, Vb.e)((0, Vb.h)(Yb.b.Nametag, Qb), Sb, !0);
      return 0 === rb || 0 === fb ? null : {
        src: Sb.toDataURL("image/png"),
        width: rb,
        height: fb
      }
    }
  },
  39157: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => zb,
      g: () => Pb,
      i: () => Jb,
      j: () => gb
    });
    var Yb = Qb(39147),
      Vb = Qb(5524),
      Hb = Qb(39165),
      Sb = Qb(5536);
    const rb = new(Qb(39168).e)(new URL(Qb.p + Qb.u(43), Qb.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var fb = Qb(1231),
      mb = Qb(111);
    const Ab = 3e4,
      Fb = 1e4;
    let wb = null,
      Xb = !1,
      Gb = 0;
    const Tb = new Map;
    const kb = !1;

    function ib() {
      return !Xb && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, mb.isWebKit)()
    }

    function ab(bb) {
      var Lb;
      Xb || console.warn(`[loading-character] pictures are taken on the page, as their worker ${bb}`), Xb = !0, null === (Lb = wb) || void 0 === Lb || Lb.then((bb => {
        bb.terminate()
      }), (() => {})), wb = null;
      for (const Qb of Tb.values()) Qb("failed");
      Tb.clear()
    }

    function lb() {
      return wb ??= (async () => {
        const bb = await async function() {
          return await rb.ready(), rb.start()
        }(), Lb = new Promise(((Lb, Qb) => {
          bb.onmessage = Qb => {
            var Yb;
            let {
              data: Vb
            } = Qb;
            "started" !== Vb.type ? "failed" !== Vb.type ? (null === (Yb = Tb.get(Vb.id)) || void 0 === Yb || Yb(Vb.url), Tb.delete(Vb.id)) : ab(`failed a picture (${Vb.message})`) : Lb(bb)
          }, bb.onerror = bb => {
            bb.preventDefault();
            const Lb = bb.message || "its script did not load or run";
            ab(`stopped (${Lb})`), Qb(new Error(Lb))
          }
        }));
        return (0, fb.m)(Lb, Ab, `did not start in ${Ab/1e3} s`).catch((Lb => {
          throw bb.terminate(), Lb
        }))
      })(), wb
    }
    const Nb = 480,
      sb = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function xb(bb, Lb) {
      try {
        performance.measure(bb, {
          start: Lb,
          end: performance.now()
        })
      } catch {}
    }

    function zb(bb) {
      const Lb = Math.min(bb.width, Math.round(bb.height * Vb.i));
      return {
        canvas: bb,
        x: Math.round((bb.width - Lb) / 2),
        width: Lb
      }
    }

    function Pb(bb, Lb, Qb, Vb) {
      return new Promise((Hb => {
        let rb = !1;
        const Ab = Vb => {
          (0, Yb.b)((() => {
            if (!Lb() || !bb.isConnected) return void Hb();
            const Yb = zb(bb),
              wb = gb(Yb);
            if (null === wb) return void Hb();
            if ("SF" === Qb.wanted(wb.height)) return Qb.SF(), void Hb();
            const Nb = (0, Sb.k)(),
              Pb = () => {
                Vb > 1 && Lb() ? Ab(Vb - 1) : Hb()
              },
              eb = bb => {
                const Lb = performance.now();
                Qb.taken(bb, wb.height, Nb), xb(sb.keep, Lb)
              },
              Kb = performance.now(),
              pb = !rb && kb && ib() ? function(bb, Lb) {
                const {
                  canvas: Qb,
                  x: Yb,
                  width: Vb
                } = bb;
                try {
                  if ((0, mb.isBlink)()) {
                    const bb = {
                      resizeWidth: Lb.width,
                      resizeHeight: Lb.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Qb, Yb, 0, Vb, Qb.height, bb).then((bb => ({
                      bitmap: bb,
                      crop: {
                        x: 0,
                        width: bb.width
                      }
                    })))
                  }
                  return createImageBitmap(Qb).then((bb => ({
                    bitmap: bb,
                    crop: {
                      x: Yb,
                      width: Vb
                    }
                  })))
                } catch {
                  return null
                }
              }(Yb, wb) : null;
            if (null === pb) {
              const bb = Jb(Yb);
              return xb(sb.page, Kb), null === bb ? void Pb() : (eb(bb), void Hb())
            }
            xb(sb.snapshot, Kb);
            (async () => {
              let bb;
              try {
                bb = await pb
              } catch {
                return rb = !0, void Pb()
              }
              const Lb = await async function(bb, Lb, Qb, Yb) {
                let Vb = null;
                if (!Xb) try {
                  Vb = await lb()
                } catch (Ab) {
                  ab(`did not start (${String(Ab)})`)
                }
                if (null === Vb || Xb) return bb.close(), "failed";
                const Hb = ++Gb,
                  Sb = new Promise((bb => {
                    Tb.set(Hb, bb)
                  })),
                  rb = {
                    type: "picture",
                    id: Hb,
                    bitmap: bb,
                    crop: Lb,
                    width: Qb,
                    height: Yb
                  };
                try {
                  Vb.postMessage(rb, [bb])
                } catch (Ab) {
                  return Tb.delete(Hb), bb.close(), ab(`refused a picture (${String(Ab)})`), "failed"
                }
                const mb = `did not answer in ${Fb/1e3} s`;
                return (0, fb.m)(Sb, Fb, mb).catch((() => (ab(mb), "failed")))
              }(bb.bitmap, bb.crop, wb.width, wb.height).catch((() => "failed"));
              xb(sb.worker, Kb), null !== Lb && "failed" !== Lb ? (eb(Lb), Hb()) : Pb()
            })()
          }))
        };
        Ab(Vb)
      }))
    }

    function gb(bb) {
      let {
        canvas: Lb,
        width: Qb
      } = bb;
      if (0 === Qb || 0 === Lb.height) return null;
      const Yb = Math.min(1, Nb / Lb.height);
      return {
        width: Math.max(1, Math.round(Qb * Yb)),
        height: Math.max(1, Math.round(Lb.height * Yb))
      }
    }

    function Jb(bb) {
      const Lb = gb(bb);
      if (null === Lb) return null;
      const {
        canvas: Qb,
        x: Yb,
        width: Vb
      } = bb, Sb = document.createElement("canvas");
      Sb.width = Lb.width, Sb.height = Lb.height;
      const rb = Sb.getContext("2d", {
        willReadFrequently: !0
      });
      return rb ? (rb.drawImage(Qb, Yb, 0, Vb, Qb.height, 0, 0, Sb.width, Sb.height), (0, Hb.c)(rb.getImageData(0, 0, Sb.width, Sb.height).data) ? Sb.toDataURL("image/webp", .85) : null) : null
    }
  },
  39165: (bb, Lb, Qb) => {
    function Yb(bb) {
      for (let Lb = 3; Lb < bb.length; Lb += 4)
        if (0 !== bb[Lb]) return !0;
      return !1
    }
    Qb.d(Lb, {
      c: () => Yb
    })
  },
  36893: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    const Yb = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Vb = {
        ...Yb,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Hb = {
        player: Yb,
        store: Vb,
        showcase: {
          ...Vb,
          target: [0, 1.9, 0]
        }
      }
  },
  36889: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      f: () => mb
    });
    var Yb = Qb(1933),
      Vb = Qb(36893);

    function Hb(bb) {
      var Lb;
      return {
        ...Vb.c.store,
        yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
      }
    }

    function Sb(bb, Lb) {
      bb instanceof Promise ? bb.then(Lb).catch((bb => {
        console.error("Couldn't open the preview", bb)
      })) : Lb(bb)
    }
    class rb {
      constructor(bb) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Sb(bb, (bb => {
          this.closed ? bb.close() : (this.opened = bb, null !== this.size && bb.resize(this.size.width, this.size.height), null !== this.view && bb.show(this.view))
        }))
      }
      show(bb) {
        var Lb;
        this.view = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.show(bb)
      }
      resize(bb, Lb) {
        var Qb;
        this.size = {
          width: bb,
          height: Lb
        }, null === (Qb = this.opened) || void 0 === Qb || Qb.resize(bb, Lb)
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
      }
    }
    class fb {
      constructor(bb) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
          if (this.closed) bb.close();
          else {
            this.opened = bb, null !== this.size && bb.resize(...this.size);
            for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
            null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
      }
      setCosmetic(bb, Lb) {
        var Qb;
        this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
      }
      setNametag(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.setNametag(bb)
      }
      playEmote(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.playEmote(bb)
      }
      setArmour(bb) {
        var Lb;
        this.armour = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setArmour(bb)
      }
      setParked(bb) {
        var Lb;
        this.parked = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setParked(bb)
      }
      setStill(bb) {
        var Lb;
        this.still = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setStill(bb)
      }
      setOrbit(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.setOrbit(bb)
      }
      resetCamera() {
        var bb;
        null === (bb = this.opened) || void 0 === bb || bb.resetCamera()
      }
      async untilDrawn(bb) {
        var Lb;
        await this.ready, await (null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.untilDrawn(bb))
      }
      resize() {
        for (var bb, Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        this.size = Qb, null === (bb = this.opened) || void 0 === bb || bb.resize(...Qb)
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
      }
    }
    const mb = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(bb) {
        this.host = bb
      }
      setDefaultHost(bb) {
        this.makeDefault = bb
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(bb) {
        return new rb(this.current().openMob(bb))
      }
      openPet(bb) {
        return new rb(this.current().openPet(bb))
      }
      openMobLineup(bb) {
        return new rb(this.current().openMobLineup(bb))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(bb, Lb) {
        return new fb(this.current().openCharacter(bb, Lb))
      }
    }
  },
  36881: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.e,
      e: () => Yb.f
    });
    var Yb = Qb(36889);
    class Vb {
      constructor(bb) {
        this.load = bb, this.loaded = null, this.loading = null
      }
      run(bb) {
        return null !== this.loaded ? bb(this.loaded) : (this.loading ??= this.load().then((bb => (this.loaded = bb, bb)), (bb => {
          throw this.loading = null, bb
        })), this.loading.then(bb))
      }
    }
    class Hb {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(348), Qb.e(294), Qb.e(311), Qb.e(325), Qb.e(328), Qb.e(100), Qb.e(285), Qb.e(124), Qb.e(300), Qb.e(227), Qb.e(145), Qb.e(99), Qb.e(191)]).then((() => Qb(45183))))), this.characterScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(180), Qb.e(348), Qb.e(294), Qb.e(311), Qb.e(325), Qb.e(328), Qb.e(100), Qb.e(285), Qb.e(124), Qb.e(300), Qb.e(227), Qb.e(273), Qb.e(145), Qb.e(99), Qb.e(312), Qb.e(189)]).then((() => Qb(45288)))))
      }
      openMob(bb) {
        return this.mobScene.run((Lb => Lb.openMobPreview(bb)))
      }
      openPet(bb) {
        return this.mobScene.run((Lb => Lb.openPetPreview(bb)))
      }
      openMobLineup(bb) {
        return this.mobScene.run((Lb => Lb.openMobLineupPreview(bb)))
      }
      openCharacter(bb, Lb) {
        return this.characterScene.run((Qb => Qb.openCharacterPreview(bb, Lb)))
      }
    }
    Yb.f.setDefaultHost((() => new Hb))
  },
  39147: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ab,
      d: () => Fb,
      e: () => Tb,
      h: () => Xb,
      j: () => wb,
      n: () => lb,
      p: () => kb,
      q: () => ib,
      s: () => Gb
    });
    const Yb = 30,
      Vb = 4;
    let Hb = 0,
      Sb = [],
      rb = !1,
      fb = !1,
      mb = Number.NEGATIVE_INFINITY,
      Ab = [];

    function Fb() {
      0 === Hb && (rb = !1, fb = !1), Hb++;
      let bb = !1;
      return () => {
        bb || (bb = !0, Hb--)
      }
    }

    function wb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb;
      Hb + Sb.length === 0 && (rb = !1);
      const Lb = {
        fps: bb
      };
      return Sb.push(Lb), () => {
        const bb = Sb.indexOf(Lb);
        bb >= 0 && Sb.splice(bb, 1)
      }
    }

    function Xb(bb) {
      bb && (fb = !0)
    }

    function Gb() {
      return fb
    }

    function Tb(bb) {
      rb = bb
    }

    function kb() {
      return Hb > 0
    }

    function ib(bb) {
      return !(Hb + Sb.length > 0 && (rb || bb - mb < 1e3 / Math.min(Hb > 0 ? Yb : 1 / 0, ...Sb.map((bb => bb.fps))) - Vb)) && (mb = bb, !0)
    }

    function ab(bb) {
      return Ab.push(bb), () => {
        Ab = Ab.filter((Lb => Lb !== bb))
      }
    }

    function lb() {
      if (0 === Ab.length) return;
      const bb = Ab;
      Ab = [];
      for (const Qb of bb) try {
        Qb()
      } catch (Lb) {
        console.warn("[bloxd-previews] an after-draw callback threw", Lb)
      }
    }
  },
  39168: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    const Yb = {
      wait: function(bb) {
        return new Promise((Lb => {
          setTimeout(Lb, bb)
        }))
      },
      stallMs: 2e4
    };
    class Vb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb;
        this.url = bb, this.options = Lb, this.timing = Qb, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = bb
      }
      ready() {
        if (null === this.fetched) {
          const bb = new AbortController;
          this.fetchAbort = bb, this.fetched = this.fetchWithRetries(bb.signal).then((Lb => (this.fetchAbort === bb && (this.fetchAbort = null), Lb)))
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
      async fetchWithRetries(bb) {
        for (let Lb = 0;; Lb++) {
          const Qb = new URL(this.url);
          if (Lb > 0 && Qb.searchParams.set("cache-bust", `${Date.now()}-${Lb}`), await this.fetchWhole(Qb, bb)) return this.scriptUrl = Qb, !0;
          if (Lb >= 3 || bb.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lb), bb.aborted) return !1
        }
      }
      async fetchWhole(bb, Lb) {
        const Qb = new AbortController;
        let Yb;
        const Vb = () => {
            clearTimeout(Yb), Yb = setTimeout((() => {
              Qb.abort()
            }), this.timing.stallMs)
          },
          Hb = () => {
            Qb.abort()
          };
        Lb.addEventListener("abort", Hb, {
          once: !0
        }), Vb();
        try {
          var Sb;
          const Lb = await fetch(bb, {
            signal: Qb.signal
          });
          if (!Lb.ok) return !1;
          const Yb = null === (Sb = Lb.body) || void 0 === Sb ? void 0 : Sb.getReader();
          if (!Yb) return !1;
          for (;;) {
            const {
              done: bb
            } = await Yb.read();
            if (bb) return !0;
            Vb()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Yb), Lb.removeEventListener("abort", Hb)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);