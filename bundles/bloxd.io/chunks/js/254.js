export const id = 254;
export const ids = [254];
export const modules = {
  39595: (ff, tf, If) => {
    If.d(tf, {
      c: () => kf,
      e: () => Kf,
      g: () => Bf
    });
    var bf = If(39580),
      ef = If(5785),
      Lf = If(39602),
      nf = If(5793);
    const Ef = new(If(39610).d)(new URL(If.p + If.u(44), If.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var af = If(1128),
      df = If(99);
    const sf = 3e4,
      Df = 1e4;
    let zf = null,
      uf = !1,
      Xf = 0;
    const of = new Map;
    const Cf = !1;

    function wf() {
      return !uf && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, df.isWebKit)()
    }

    function Uf(ff) {
      var tf;
      uf || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ff}`), uf = !0, null === (tf = zf) || void 0 === tf || tf.then((ff => {
        ff.terminate()
      }), (() => {})), zf = null;
      for (const If of of.values()) If("failed");
      of.clear()
    }

    function Jf() {
      return zf ??= (async () => {
        const ff = await async function() {
          return await Ef.ready(), Ef.start()
        }(), tf = new Promise(((tf, If) => {
          ff.onmessage = If => {
            var bf;
            let {
              data: ef
            } = If;
            "started" !== ef.type ? "failed" !== ef.type ? (null === (bf = of.get(ef.id)) || void 0 === bf || bf(ef.url), of.delete(ef.id)) : Uf(`failed a picture (${ef.message})`) : tf(ff)
          }, ff.onerror = ff => {
            ff.preventDefault();
            const tf = ff.message || "its script did not load or run";
            Uf(`stopped (${tf})`), If(new Error(tf))
          }
        }));
        return (0, af.j)(tf, sf, `did not start in ${sf/1e3} s`).catch((tf => {
          throw ff.terminate(), tf
        }))
      })(), zf
    }
    const rf = 480,
      Tf = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Of(ff, tf) {
      try {
        performance.measure(ff, {
          start: tf,
          end: performance.now()
        })
      } catch {}
    }

    function kf(ff) {
      const tf = Math.min(ff.width, Math.round(ff.height * ef.g));
      return {
        canvas: ff,
        x: Math.round((ff.width - tf) / 2),
        width: tf,
        y: 0,
        height: ff.height
      }
    }

    function Kf(ff, tf, If, ef) {
      return new Promise((Lf => {
        let Ef = !1;
        const sf = ef => {
          (0, bf.c)((() => {
            if (!tf() || !ff.isConnected) return void Lf();
            const bf = kf(ff),
              zf = lf(bf);
            if (null === zf) return void Lf();
            if ("ls" === If.wanted(zf.height)) return If.ls(), void Lf();
            const rf = (0, nf.n)(),
              Kf = () => {
                ef > 1 && tf() ? sf(ef - 1) : Lf()
              },
              Qf = ff => {
                const tf = performance.now();
                If.taken(ff, zf.height, rf), Of(Tf.keep, tf)
              },
              Yf = performance.now(),
              Af = !Ef && Cf && wf() ? function(ff, tf) {
                const {
                  canvas: If,
                  x: bf,
                  width: ef
                } = ff;
                try {
                  if ((0, df.isBlink)()) {
                    const ff = {
                      resizeWidth: tf.width,
                      resizeHeight: tf.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(If, bf, 0, ef, If.height, ff).then((ff => ({
                      bitmap: ff,
                      crop: {
                        x: 0,
                        width: ff.width
                      }
                    })))
                  }
                  return createImageBitmap(If).then((ff => ({
                    bitmap: ff,
                    crop: {
                      x: bf,
                      width: ef
                    }
                  })))
                } catch {
                  return null
                }
              }(bf, zf) : null;
            if (null === Af) {
              const ff = Bf(bf);
              return Of(Tf.page, Yf), null === ff ? void Kf() : (Qf(ff), void Lf())
            }
            Of(Tf.snapshot, Yf);
            (async () => {
              let ff;
              try {
                ff = await Af
              } catch {
                return Ef = !0, void Kf()
              }
              const tf = await async function(ff, tf, If, bf) {
                let ef = null;
                if (!uf) try {
                  ef = await Jf()
                } catch (sf) {
                  Uf(`did not start (${String(sf)})`)
                }
                if (null === ef || uf) return ff.close(), "failed";
                const Lf = ++Xf,
                  nf = new Promise((ff => {
                    of.set(Lf, ff)
                  })),
                  Ef = {
                    type: "picture",
                    id: Lf,
                    bitmap: ff,
                    crop: tf,
                    width: If,
                    height: bf
                  };
                try {
                  ef.postMessage(Ef, [ff])
                } catch (sf) {
                  return of.delete(Lf), ff.close(), Uf(`refused a picture (${String(sf)})`), "failed"
                }
                const df = `did not answer in ${Df/1e3} s`;
                return (0, af.j)(nf, Df, df).catch((() => (Uf(df), "failed")))
              }(ff.bitmap, ff.crop, zf.width, zf.height).catch((() => "failed"));
              Of(Tf.worker, Yf), null !== tf && "failed" !== tf ? (Qf(tf), Lf()) : Kf()
            })()
          }))
        };
        sf(ef)
      }))
    }

    function lf(ff) {
      let {
        width: tf,
        height: If
      } = ff;
      if (tf <= 0 || If <= 0) return null;
      const bf = Math.min(1, rf / If);
      return {
        width: Math.max(1, Math.round(tf * bf)),
        height: Math.max(1, Math.round(If * bf))
      }
    }

    function Bf(ff) {
      const tf = lf(ff);
      if (null === tf) return null;
      const {
        canvas: If,
        x: bf,
        width: ef,
        y: nf,
        height: Ef
      } = ff, af = document.createElement("canvas");
      af.width = tf.width, af.height = tf.height;
      const df = af.getContext("2d", {
        willReadFrequently: !0
      });
      return df ? (df.drawImage(If, bf, nf, ef, Ef, 0, 0, af.width, af.height), (0, Lf.b)(df.getImageData(0, 0, af.width, af.height).data) ? af.toDataURL("image/webp", .85) : null) : null
    }
  },
  39602: (ff, tf, If) => {
    function bf(ff) {
      for (let tf = 3; tf < ff.length; tf += 4)
        if (0 !== ff[tf]) return !0;
      return !1
    }
    If.d(tf, {
      b: () => bf
    })
  },
  37471: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    const bf = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ef = {
        ...bf,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Lf = {
        player: bf,
        store: ef,
        showcase: {
          ...ef,
          target: [0, 1.9, 0]
        }
      }
  },
  37467: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      d: () => df
    });
    var bf = If(1903),
      ef = If(37471);

    function Lf(ff) {
      var tf;
      return {
        ...ef.e.store,
        yaw: ef.e.store.yaw + (null !== (tf = bf.b[ff].previewYaw) && void 0 !== tf ? tf : 0)
      }
    }

    function nf(ff, tf) {
      ff instanceof Promise ? ff.then(tf).catch((ff => {
        console.error("Couldn't open the preview", ff)
      })) : tf(ff)
    }
    class Ef {
      constructor(ff) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nf(ff, (ff => {
          this.closed ? ff.close() : (this.opened = ff, null !== this.size && ff.resize(this.size.width, this.size.height), null !== this.view && ff.show(this.view))
        }))
      }
      show(ff) {
        var tf;
        this.view = ff, null === (tf = this.opened) || void 0 === tf || tf.show(ff)
      }
      resize(ff, tf) {
        var If;
        this.size = {
          width: ff,
          height: tf
        }, null === (If = this.opened) || void 0 === If || If.resize(ff, tf)
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
      }
    }
    class af {
      constructor(ff) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ff).then((ff => ff.ready)), nf(ff, (ff => {
          if (this.closed) ff.close();
          else {
            this.opened = ff, null !== this.size && ff.resize(...this.size);
            for (const [tf, If] of this.cosmetics) ff.setCosmetic(tf, If);
            null !== this.armour && ff.setArmour(this.armour), this.still && ff.setStill(!0), this.parked && ff.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ff, tf;
        return null !== (ff = null === (tf = this.opened) || void 0 === tf ? void 0 : tf.isReady()) && void 0 !== ff && ff
      }
      setCosmetic(ff, tf) {
        var If;
        this.cosmetics.set(ff, tf), null === (If = this.opened) || void 0 === If || If.setCosmetic(ff, tf)
      }
      setNametag(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.setNametag(ff)
      }
      playEmote(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.playEmote(ff)
      }
      setArmour(ff) {
        var tf;
        this.armour = ff, null === (tf = this.opened) || void 0 === tf || tf.setArmour(ff)
      }
      setParked(ff) {
        var tf;
        this.parked = ff, null === (tf = this.opened) || void 0 === tf || tf.setParked(ff)
      }
      setStill(ff) {
        var tf;
        this.still = ff, null === (tf = this.opened) || void 0 === tf || tf.setStill(ff)
      }
      setOrbit(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.setOrbit(ff)
      }
      resetCamera() {
        var ff;
        null === (ff = this.opened) || void 0 === ff || ff.resetCamera()
      }
      async untilDrawn(ff) {
        var tf;
        await this.ready, await (null === (tf = this.opened) || void 0 === tf ? void 0 : tf.untilDrawn(ff))
      }
      resize() {
        for (var ff, tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        this.size = If, null === (ff = this.opened) || void 0 === ff || ff.resize(...If)
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
      }
    }
    const df = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ff) {
        this.host = ff
      }
      setDefaultHost(ff) {
        this.makeDefault = ff
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ff) {
        return new Ef(this.current().openMob(ff))
      }
      openPet(ff) {
        return new Ef(this.current().openPet(ff))
      }
      openMobLineup(ff) {
        return new Ef(this.current().openMobLineup(ff))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ff, tf) {
        return new af(this.current().openCharacter(ff, tf))
      }
    }
  },
  37459: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf.b,
      c: () => nf,
      e: () => bf.d
    });
    var bf = If(37467);
    class ef {
      constructor(ff) {
        this.load = ff, this.loaded = null, this.loading = null
      }
      run(ff) {
        return null !== this.loaded ? ff(this.loaded) : (this.loading ??= this.load().then((ff => (this.loaded = ff, ff)), (ff => {
          throw this.loading = null, ff
        })), this.loading.then(ff))
      }
    }
    class Lf {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ef((() => Promise.all([If.e(97), If.e(131), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(319), If.e(299), If.e(298), If.e(104), If.e(284), If.e(129), If.e(287), If.e(233), If.e(153), If.e(198), If.e(103), If.e(318), If.e(121), If.e(277)]).then((() => If(42441))))), this.characterScene = new ef((() => Promise.all([If.e(97), If.e(131), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(190), If.e(319), If.e(299), If.e(298), If.e(104), If.e(253), If.e(284), If.e(129), If.e(287), If.e(125), If.e(233), If.e(153), If.e(198), If.e(103), If.e(318), If.e(121), If.e(197)]).then((() => If(43457)))))
      }
      openMob(ff) {
        return this.mobScene.run((tf => tf.openMobPreview(ff)))
      }
      openPet(ff) {
        return this.mobScene.run((tf => tf.openPetPreview(ff)))
      }
      openMobLineup(ff) {
        return this.mobScene.run((tf => tf.openMobLineupPreview(ff)))
      }
      openCharacter(ff, tf) {
        return this.characterScene.run((If => If.openCharacterPreview(ff, tf)))
      }
    }

    function nf(ff) {
      return bf.d.openMobLineup(ff)
    }
    bf.d.setDefaultHost((() => new Lf))
  },
  39580: (ff, tf, If) => {
    If.d(tf, {
      c: () => Uf,
      f: () => Df,
      j: () => of,
      m: () => uf,
      q: () => zf,
      r: () => Jf,
      t: () => Cf,
      w: () => wf,
      x: () => Xf
    });
    const bf = 30,
      ef = 4;
    let Lf = 0,
      nf = [],
      Ef = !1,
      af = !1,
      df = Number.NEGATIVE_INFINITY,
      sf = [];

    function Df() {
      0 === Lf && (Ef = !1, af = !1), Lf++;
      let ff = !1;
      return () => {
        ff || (ff = !0, Lf--)
      }
    }

    function zf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bf;
      Lf + nf.length === 0 && (Ef = !1);
      const tf = {
        fps: ff
      };
      return nf.push(tf), () => {
        const ff = nf.indexOf(tf);
        ff >= 0 && nf.splice(ff, 1)
      }
    }

    function uf(ff) {
      ff && (af = !0)
    }

    function Xf() {
      return af
    }

    function of(ff) {
      Ef = ff
    }

    function Cf() {
      return Lf > 0
    }

    function wf(ff) {
      return !(Lf + nf.length > 0 && (Ef || ff - df < 1e3 / Math.min(Lf > 0 ? bf : 1 / 0, ...nf.map((ff => ff.fps))) - ef)) && (df = ff, !0)
    }

    function Uf(ff) {
      return sf.push(ff), () => {
        sf = sf.filter((tf => tf !== ff))
      }
    }

    function Jf() {
      if (0 === sf.length) return;
      const ff = sf;
      sf = [];
      for (const If of ff) try {
        If()
      } catch (tf) {
        console.warn("[bloxd-previews] an after-draw callback threw", tf)
      }
    }
  },
  39610: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    const bf = {
      wait: function(ff) {
        return new Promise((tf => {
          setTimeout(tf, ff)
        }))
      },
      stallMs: 2e4
    };
    class ef {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bf;
        this.url = ff, this.options = tf, this.timing = If, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ff
      }
      ready() {
        if (null === this.fetched) {
          const ff = new AbortController;
          this.fetchAbort = ff, this.fetched = this.fetchWithRetries(ff.signal).then((tf => (this.fetchAbort === ff && (this.fetchAbort = null), tf)))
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
      async fetchWithRetries(ff) {
        for (let tf = 0;; tf++) {
          const If = new URL(this.url);
          if (tf > 0 && If.searchParams.set("cache-bust", `${Date.now()}-${tf}`), await this.fetchWhole(If, ff)) return this.scriptUrl = If, !0;
          if (tf >= 3 || ff.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** tf), ff.aborted) return !1
        }
      }
      async fetchWhole(ff, tf) {
        const If = new AbortController;
        let bf;
        const ef = () => {
            clearTimeout(bf), bf = setTimeout((() => {
              If.abort()
            }), this.timing.stallMs)
          },
          Lf = () => {
            If.abort()
          };
        tf.addEventListener("abort", Lf, {
          once: !0
        }), ef();
        try {
          var nf;
          const tf = await fetch(ff, {
            signal: If.signal
          });
          if (!tf.ok) return !1;
          const bf = null === (nf = tf.body) || void 0 === nf ? void 0 : nf.getReader();
          if (!bf) return !1;
          for (;;) {
            const {
              done: ff
            } = await bf.read();
            if (ff) return !0;
            ef()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(bf), tf.removeEventListener("abort", Lf)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);