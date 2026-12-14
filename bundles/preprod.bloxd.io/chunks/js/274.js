export const id = 274;
export const ids = [274];
export const modules = {
  40615: (pp, op, gp) => {
    gp.d(op, {
      b: () => Rp,
      c: () => Fp,
      g: () => yp
    });
    var Zp = gp(40600),
      Tp = gp(6216),
      zp = gp(40619),
      Op = gp(6225);
    const Dp = new(gp(40621).d)(new URL(gp.p + gp.u(44), gp.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var ap = gp(1190),
      Bp = gp(106);
    const Ip = 3e4,
      lp = 1e4;
    let bp = null,
      jp = !1,
      qp = 0;
    const Cp = new Map;
    const ip = !1;

    function Up() {
      return !jp && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Bp.isWebKit)()
    }

    function rp(pp) {
      var op;
      jp || console.warn(`[loading-character] pictures are taken on the page, as their worker ${pp}`), jp = !0, null === (op = bp) || void 0 === op || op.then((pp => {
        pp.terminate()
      }), (() => {})), bp = null;
      for (const gp of Cp.values()) gp("failed");
      Cp.clear()
    }

    function dp() {
      return bp ??= (async () => {
        const pp = await async function() {
          return await Dp.ready(), Dp.start()
        }(), op = new Promise(((op, gp) => {
          pp.onmessage = gp => {
            var Zp;
            let {
              data: Tp
            } = gp;
            "started" !== Tp.type ? "failed" !== Tp.type ? (null === (Zp = Cp.get(Tp.id)) || void 0 === Zp || Zp(Tp.url), Cp.delete(Tp.id)) : rp(`failed a picture (${Tp.message})`) : op(pp)
          }, pp.onerror = pp => {
            pp.preventDefault();
            const op = pp.message || "its script did not load or run";
            rp(`stopped (${op})`), gp(new Error(op))
          }
        }));
        return (0, ap.m)(op, Ip, `did not start in ${Ip/1e3} s`).catch((op => {
          throw pp.terminate(), op
        }))
      })(), bp
    }
    const Vp = 480,
      vp = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Sp(pp, op) {
      try {
        performance.measure(pp, {
          start: op,
          end: performance.now()
        })
      } catch {}
    }

    function Rp(pp) {
      const op = Math.min(pp.width, Math.round(pp.height * Tp.g));
      return {
        canvas: pp,
        x: Math.round((pp.width - op) / 2),
        width: op,
        y: 0,
        height: pp.height
      }
    }

    function Fp(pp, op, gp, Tp) {
      return new Promise((zp => {
        let Dp = !1;
        const Ip = Tp => {
          (0, Zp.c)((() => {
            if (!op() || !pp.isConnected) return void zp();
            const Zp = Rp(pp),
              bp = Ap(Zp);
            if (null === bp) return void zp();
            if ("Ol" === gp.wanted(bp.height)) return gp.Ol(), void zp();
            const Vp = (0, Op.o)(),
              Fp = () => {
                Tp > 1 && op() ? Ip(Tp - 1) : zp()
              },
              sp = pp => {
                const op = performance.now();
                gp.taken(pp, bp.height, Vp), Sp(vp.keep, op)
              },
              Jp = performance.now(),
              Lp = !Dp && ip && Up() ? function(pp, op) {
                const {
                  canvas: gp,
                  x: Zp,
                  width: Tp
                } = pp;
                try {
                  if ((0, Bp.isBlink)()) {
                    const pp = {
                      resizeWidth: op.width,
                      resizeHeight: op.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(gp, Zp, 0, Tp, gp.height, pp).then((pp => ({
                      bitmap: pp,
                      crop: {
                        x: 0,
                        width: pp.width
                      }
                    })))
                  }
                  return createImageBitmap(gp).then((pp => ({
                    bitmap: pp,
                    crop: {
                      x: Zp,
                      width: Tp
                    }
                  })))
                } catch {
                  return null
                }
              }(Zp, bp) : null;
            if (null === Lp) {
              const pp = yp(Zp);
              return Sp(vp.page, Jp), null === pp ? void Fp() : (sp(pp), void zp())
            }
            Sp(vp.snapshot, Jp);
            (async () => {
              let pp;
              try {
                pp = await Lp
              } catch {
                return Dp = !0, void Fp()
              }
              const op = await async function(pp, op, gp, Zp) {
                let Tp = null;
                if (!jp) try {
                  Tp = await dp()
                } catch (Ip) {
                  rp(`did not start (${String(Ip)})`)
                }
                if (null === Tp || jp) return pp.close(), "failed";
                const zp = ++qp,
                  Op = new Promise((pp => {
                    Cp.set(zp, pp)
                  })),
                  Dp = {
                    type: "picture",
                    id: zp,
                    bitmap: pp,
                    crop: op,
                    width: gp,
                    height: Zp
                  };
                try {
                  Tp.postMessage(Dp, [pp])
                } catch (Ip) {
                  return Cp.delete(zp), pp.close(), rp(`refused a picture (${String(Ip)})`), "failed"
                }
                const Bp = `did not answer in ${lp/1e3} s`;
                return (0, ap.m)(Op, lp, Bp).catch((() => (rp(Bp), "failed")))
              }(pp.bitmap, pp.crop, bp.width, bp.height).catch((() => "failed"));
              Sp(vp.worker, Jp), null !== op && "failed" !== op ? (sp(op), zp()) : Fp()
            })()
          }))
        };
        Ip(Tp)
      }))
    }

    function Ap(pp) {
      let {
        width: op,
        height: gp
      } = pp;
      if (op <= 0 || gp <= 0) return null;
      const Zp = Math.min(1, Vp / gp);
      return {
        width: Math.max(1, Math.round(op * Zp)),
        height: Math.max(1, Math.round(gp * Zp))
      }
    }

    function yp(pp) {
      const op = Ap(pp);
      if (null === op) return null;
      const {
        canvas: gp,
        x: Zp,
        width: Tp,
        y: Op,
        height: Dp
      } = pp, ap = document.createElement("canvas");
      ap.width = op.width, ap.height = op.height;
      const Bp = ap.getContext("2d", {
        willReadFrequently: !0
      });
      return Bp ? (Bp.drawImage(gp, Zp, Op, Tp, Dp, 0, 0, ap.width, ap.height), (0, zp.b)(Bp.getImageData(0, 0, ap.width, ap.height).data) ? ap.toDataURL("image/webp", .85) : null) : null
    }
  },
  40619: (pp, op, gp) => {
    function Zp(pp) {
      for (let op = 3; op < pp.length; op += 4)
        if (0 !== pp[op]) return !0;
      return !1
    }
    gp.d(op, {
      b: () => Zp
    })
  },
  38399: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    const Zp = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Tp = {
        ...Zp,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zp = {
        player: Zp,
        store: Tp,
        showcase: {
          ...Tp,
          target: [0, 1.9, 0]
        }
      }
  },
  38390: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      f: () => Bp
    });
    var Zp = gp(2073),
      Tp = gp(38399);

    function zp(pp) {
      var op;
      return {
        ...Tp.c.store,
        yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
      }
    }

    function Op(pp, op) {
      pp instanceof Promise ? pp.then(op).catch((pp => {
        console.error("Couldn't open the preview", pp)
      })) : op(pp)
    }
    class Dp {
      constructor(pp) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
          this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
        }))
      }
      show(pp) {
        var op;
        this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
      }
      resize(pp, op) {
        var gp;
        this.size = {
          width: pp,
          height: op
        }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    class ap {
      constructor(pp) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
          if (this.closed) pp.close();
          else {
            this.opened = pp, null !== this.size && pp.resize(...this.size);
            for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
            null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var pp, op;
        return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
      }
      setCosmetic(pp, op) {
        var gp;
        this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
      }
      setNametag(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setNametag(pp)
      }
      playEmote(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.playEmote(pp)
      }
      setArmour(pp) {
        var op;
        this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
      }
      setParked(pp) {
        var op;
        this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
      }
      setStill(pp) {
        var op;
        this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
      }
      setOrbit(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
      }
      resetCamera() {
        var pp;
        null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
      }
      setZoom(pp) {
        var op;
        null === (op = this.opened) || void 0 === op || op.setZoom(pp)
      }
      async untilDrawn(pp) {
        var op;
        await this.ready, await (null === (op = this.opened) || void 0 === op ? void 0 : op.untilDrawn(pp))
      }
      resize() {
        for (var pp, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        this.size = gp, null === (pp = this.opened) || void 0 === pp || pp.resize(...gp)
      }
      close() {
        var pp;
        this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
      }
    }
    const Bp = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(pp) {
        this.host = pp
      }
      setDefaultHost(pp) {
        this.makeDefault = pp
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(pp) {
        return new Dp(this.current().openMob(pp))
      }
      openPet(pp) {
        return new Dp(this.current().openPet(pp))
      }
      openMobLineup(pp) {
        return new Dp(this.current().openMobLineup(pp))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(pp, op) {
        return new ap(this.current().openCharacter(pp, op))
      }
    }
  },
  38382: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp.d,
      f: () => Op,
      j: () => Zp.f
    });
    var Zp = gp(38390);
    class Tp {
      constructor(pp) {
        this.load = pp, this.loaded = null, this.loading = null
      }
      run(pp) {
        return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
          throw this.loading = null, pp
        })), this.loading.then(pp))
      }
    }
    class zp {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(130), gp.e(308), gp.e(247), gp.e(155), gp.e(208), gp.e(103), gp.e(343), gp.e(121), gp.e(298)]).then((() => gp(43549))))), this.characterScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(199), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(273), gp.e(130), gp.e(308), gp.e(125), gp.e(247), gp.e(155), gp.e(208), gp.e(103), gp.e(343), gp.e(121), gp.e(206)]).then((() => gp(44543)))))
      }
      openMob(pp) {
        return this.mobScene.run((op => op.openMobPreview(pp)))
      }
      openPet(pp) {
        return this.mobScene.run((op => op.openPetPreview(pp)))
      }
      openMobLineup(pp) {
        return this.mobScene.run((op => op.openMobLineupPreview(pp)))
      }
      openCharacter(pp, op) {
        return this.characterScene.run((gp => gp.openCharacterPreview(pp, op)))
      }
    }

    function Op(pp) {
      return Zp.f.openMobLineup(pp)
    }
    Zp.f.setDefaultHost((() => new zp))
  },
  40600: (pp, op, gp) => {
    gp.d(op, {
      c: () => dp,
      e: () => bp,
      i: () => ip,
      l: () => qp,
      n: () => jp,
      q: () => Vp,
      r: () => Up,
      t: () => rp,
      v: () => Cp
    });
    var Zp = gp(6827);
    const Tp = 30,
      zp = 4;
    let Op = 0,
      Dp = [],
      ap = !1,
      Bp = !1,
      Ip = Number.NEGATIVE_INFINITY,
      lp = [];

    function bp() {
      0 === Op && (ap = !1, Bp = !1), Op++;
      let pp = !1;
      return () => {
        pp || (pp = !0, Op--)
      }
    }

    function jp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp;
      Op + Dp.length === 0 && (ap = !1);
      const op = {
        fps: pp
      };
      return Dp.push(op), () => {
        const pp = Dp.indexOf(op);
        pp >= 0 && Dp.splice(pp, 1)
      }
    }

    function qp(pp) {
      pp && (Bp = !0)
    }

    function Cp() {
      return Bp
    }

    function ip(pp) {
      ap = pp
    }

    function Up() {
      return Op > 0
    }

    function rp(pp) {
      return (0, Zp.e)(pp), !(Op + Dp.length > 0 && (ap || pp - Ip < 1e3 / Math.min(Op > 0 ? Tp : 1 / 0, ...Dp.map((pp => pp.fps))) - zp)) && (Ip = pp, !0)
    }

    function dp(pp) {
      return lp.push(pp), () => {
        lp = lp.filter((op => op !== pp))
      }
    }

    function Vp() {
      if (0 === lp.length) return;
      const pp = lp;
      lp = [];
      for (const gp of pp) try {
        gp()
      } catch (op) {
        console.warn("[bloxd-previews] an after-draw callback threw", op)
      }
    }
  },
  40621: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    const Zp = {
      wait: function(pp) {
        return new Promise((op => {
          setTimeout(op, pp)
        }))
      },
      stallMs: 2e4
    };
    class Tp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp;
        this.url = pp, this.options = op, this.timing = gp, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = pp
      }
      ready() {
        if (null === this.fetched) {
          const pp = new AbortController;
          this.fetchAbort = pp, this.fetched = this.fetchWithRetries(pp.signal).then((op => (this.fetchAbort === pp && (this.fetchAbort = null), op)))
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
      async fetchWithRetries(pp) {
        for (let op = 0;; op++) {
          const gp = new URL(this.url);
          if (op > 0 && gp.searchParams.set("cache-bust", `${Date.now()}-${op}`), await this.fetchWhole(gp, pp)) return this.scriptUrl = gp, !0;
          if (op >= 3 || pp.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** op), pp.aborted) return !1
        }
      }
      async fetchWhole(pp, op) {
        const gp = new AbortController;
        let Zp;
        const Tp = () => {
            clearTimeout(Zp), Zp = setTimeout((() => {
              gp.abort()
            }), this.timing.stallMs)
          },
          zp = () => {
            gp.abort()
          };
        op.addEventListener("abort", zp, {
          once: !0
        }), Tp();
        try {
          var Op;
          const op = await fetch(pp, {
            signal: gp.signal
          });
          if (!op.ok) return !1;
          const Zp = null === (Op = op.body) || void 0 === Op ? void 0 : Op.getReader();
          if (!Zp) return !1;
          for (;;) {
            const {
              done: pp
            } = await Zp.read();
            if (pp) return !0;
            Tp()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Zp), op.removeEventListener("abort", zp)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);