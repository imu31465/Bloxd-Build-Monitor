export const id = 254;
export const ids = [254];
export const modules = {
  39763: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Bt,
      e: () => Dt,
      h: () => Ct,
      k: () => Mt
    });
    var Lt = ht(39749),
      Rt = ht(5860),
      At = ht(39771),
      bt = ht(5873);
    const Ut = new(ht(39773).d)(new URL(ht.p + ht.u(43), ht.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Gt = ht(1166),
      et = ht(97);
    const kt = 3e4,
      mt = 1e4;
    let Tt = null,
      Ot = !1,
      rt = 0;
    const ft = new Map;
    const Kt = !1;

    function it() {
      return !Ot && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, et.isWebKit)()
    }

    function qt(tt) {
      var pt;
      Ot || console.warn(`[loading-character] pictures are taken on the page, as their worker ${tt}`), Ot = !0, null === (pt = Tt) || void 0 === pt || pt.then((tt => {
        tt.terminate()
      }), (() => {})), Tt = null;
      for (const ht of ft.values()) ht("failed");
      ft.clear()
    }

    function ot() {
      return Tt ??= (async () => {
        const tt = await async function() {
          return await Ut.ready(), Ut.start()
        }(), pt = new Promise(((pt, ht) => {
          tt.onmessage = ht => {
            var Lt;
            let {
              data: Rt
            } = ht;
            "started" !== Rt.type ? "failed" !== Rt.type ? (null === (Lt = ft.get(Rt.id)) || void 0 === Lt || Lt(Rt.url), ft.delete(Rt.id)) : qt(`failed a picture (${Rt.message})`) : pt(tt)
          }, tt.onerror = tt => {
            tt.preventDefault();
            const pt = tt.message || "its script did not load or run";
            qt(`stopped (${pt})`), ht(new Error(pt))
          }
        }));
        return (0, Gt.l)(pt, kt, `did not start in ${kt/1e3} s`).catch((pt => {
          throw tt.terminate(), pt
        }))
      })(), Tt
    }
    const It = 480,
      Qt = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Yt(tt, pt) {
      try {
        performance.measure(tt, {
          start: pt,
          end: performance.now()
        })
      } catch {}
    }

    function Bt(tt) {
      const pt = Math.min(tt.width, Math.round(tt.height * Rt.f));
      return {
        canvas: tt,
        x: Math.round((tt.width - pt) / 2),
        width: pt,
        y: 0,
        height: tt.height
      }
    }

    function Dt(tt, pt, ht, Rt) {
      return new Promise((At => {
        let Ut = !1;
        const kt = Rt => {
          (0, Lt.d)((() => {
            if (!pt() || !tt.isConnected) return void At();
            const Lt = Bt(tt),
              Tt = Mt(Lt);
            if (null === Tt) return void At();
            if ("km" === ht.wanted(Tt.height)) return ht.km(), void At();
            const It = (0, bt.o)(),
              Dt = () => {
                Rt > 1 && pt() ? kt(Rt - 1) : At()
              },
              jt = tt => {
                const pt = performance.now();
                ht.taken(tt, Tt.height, It), Yt(Qt.keep, pt)
              },
              lt = performance.now(),
              Xt = !Ut && Kt && it() ? function(tt, pt) {
                const {
                  canvas: ht,
                  x: Lt,
                  width: Rt
                } = tt;
                try {
                  if ((0, et.isBlink)()) {
                    const tt = {
                      resizeWidth: pt.width,
                      resizeHeight: pt.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(ht, Lt, 0, Rt, ht.height, tt).then((tt => ({
                      bitmap: tt,
                      crop: {
                        x: 0,
                        width: tt.width
                      }
                    })))
                  }
                  return createImageBitmap(ht).then((tt => ({
                    bitmap: tt,
                    crop: {
                      x: Lt,
                      width: Rt
                    }
                  })))
                } catch {
                  return null
                }
              }(Lt, Tt) : null;
            if (null === Xt) {
              const tt = Ct(Lt);
              return Yt(Qt.page, lt), null === tt ? void Dt() : (jt(tt), void At())
            }
            Yt(Qt.snapshot, lt);
            (async () => {
              let tt;
              try {
                tt = await Xt
              } catch {
                return Ut = !0, void Dt()
              }
              const pt = await async function(tt, pt, ht, Lt) {
                let Rt = null;
                if (!Ot) try {
                  Rt = await ot()
                } catch (kt) {
                  qt(`did not start (${String(kt)})`)
                }
                if (null === Rt || Ot) return tt.close(), "failed";
                const At = ++rt,
                  bt = new Promise((tt => {
                    ft.set(At, tt)
                  })),
                  Ut = {
                    type: "picture",
                    id: At,
                    bitmap: tt,
                    crop: pt,
                    width: ht,
                    height: Lt
                  };
                try {
                  Rt.postMessage(Ut, [tt])
                } catch (kt) {
                  return ft.delete(At), tt.close(), qt(`refused a picture (${String(kt)})`), "failed"
                }
                const et = `did not answer in ${mt/1e3} s`;
                return (0, Gt.l)(bt, mt, et).catch((() => (qt(et), "failed")))
              }(tt.bitmap, tt.crop, Tt.width, Tt.height).catch((() => "failed"));
              Yt(Qt.worker, lt), null !== pt && "failed" !== pt ? (jt(pt), At()) : Dt()
            })()
          }))
        };
        kt(Rt)
      }))
    }

    function Mt(tt) {
      let {
        width: pt,
        height: ht
      } = tt;
      if (pt <= 0 || ht <= 0) return null;
      const Lt = Math.min(1, It / ht);
      return {
        width: Math.max(1, Math.round(pt * Lt)),
        height: Math.max(1, Math.round(ht * Lt))
      }
    }

    function Ct(tt) {
      const pt = Mt(tt);
      if (null === pt) return null;
      const {
        canvas: ht,
        x: Lt,
        width: Rt,
        y: bt,
        height: Ut
      } = tt, Gt = document.createElement("canvas");
      Gt.width = pt.width, Gt.height = pt.height;
      const et = Gt.getContext("2d", {
        willReadFrequently: !0
      });
      return et ? (et.drawImage(ht, Lt, bt, Rt, Ut, 0, 0, Gt.width, Gt.height), (0, At.b)(et.getImageData(0, 0, Gt.width, Gt.height).data) ? Gt.toDataURL("image/webp", .85) : null) : null
    }
  },
  39771: (tt, pt, ht) => {
    function Lt(tt) {
      for (let pt = 3; pt < tt.length; pt += 4)
        if (0 !== tt[pt]) return !0;
      return !1
    }
    ht.d(pt, {
      b: () => Lt
    })
  },
  37510: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    const Lt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Rt = {
        ...Lt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      At = {
        player: Lt,
        store: Rt,
        showcase: {
          ...Rt,
          target: [0, 1.9, 0]
        }
      }
  },
  37503: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => et
    });
    var Lt = ht(1901),
      Rt = ht(37510);

    function At(tt) {
      var pt;
      return {
        ...Rt.e.store,
        yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
      }
    }

    function bt(tt, pt) {
      tt instanceof Promise ? tt.then(pt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : pt(tt)
    }
    class Ut {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var pt;
        this.view = tt, null === (pt = this.opened) || void 0 === pt || pt.show(tt)
      }
      resize(tt, pt) {
        var ht;
        this.size = {
          width: tt,
          height: pt
        }, null === (ht = this.opened) || void 0 === ht || ht.resize(tt, pt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Gt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), bt(tt, (tt => {
          if (this.closed) tt.close();
          else {
            this.opened = tt, null !== this.size && tt.resize(...this.size);
            for (const [pt, ht] of this.cosmetics) tt.setCosmetic(pt, ht);
            null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.parked && tt.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, pt;
        return null !== (tt = null === (pt = this.opened) || void 0 === pt ? void 0 : pt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, pt) {
        var ht;
        this.cosmetics.set(tt, pt), null === (ht = this.opened) || void 0 === ht || ht.setCosmetic(tt, pt)
      }
      setNametag(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.setNametag(tt)
      }
      playEmote(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.playEmote(tt)
      }
      setArmour(tt) {
        var pt;
        this.armour = tt, null === (pt = this.opened) || void 0 === pt || pt.setArmour(tt)
      }
      setParked(tt) {
        var pt;
        this.parked = tt, null === (pt = this.opened) || void 0 === pt || pt.setParked(tt)
      }
      setStill(tt) {
        var pt;
        this.still = tt, null === (pt = this.opened) || void 0 === pt || pt.setStill(tt)
      }
      setOrbit(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var pt;
        await this.ready, await (null === (pt = this.opened) || void 0 === pt ? void 0 : pt.untilDrawn(tt))
      }
      resize() {
        for (var tt, pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        this.size = ht, null === (tt = this.opened) || void 0 === tt || tt.resize(...ht)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const et = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Ut(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ut(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ut(this.current().openMobLineup(tt))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, pt) {
        return new Gt(this.current().openCharacter(tt, pt))
      }
    }
  },
  37499: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt.c,
      g: () => bt,
      j: () => Lt.g
    });
    var Lt = ht(37503);
    class Rt {
      constructor(tt) {
        this.load = tt, this.loaded = null, this.loading = null
      }
      run(tt) {
        return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
          throw this.loading = null, tt
        })), this.loading.then(tt))
      }
    }
    class At {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(354), ht.e(301), ht.e(316), ht.e(331), ht.e(334), ht.e(101), ht.e(289), ht.e(292), ht.e(125), ht.e(229), ht.e(146), ht.e(100), ht.e(191)]).then((() => ht(45871))))), this.characterScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(180), ht.e(325), ht.e(354), ht.e(301), ht.e(316), ht.e(331), ht.e(334), ht.e(101), ht.e(251), ht.e(289), ht.e(292), ht.e(280), ht.e(125), ht.e(229), ht.e(146), ht.e(100), ht.e(317), ht.e(190)]).then((() => ht(45990)))))
      }
      openMob(tt) {
        return this.mobScene.run((pt => pt.openMobPreview(tt)))
      }
      openPet(tt) {
        return this.mobScene.run((pt => pt.openPetPreview(tt)))
      }
      openMobLineup(tt) {
        return this.mobScene.run((pt => pt.openMobLineupPreview(tt)))
      }
      openCharacter(tt, pt) {
        return this.characterScene.run((ht => ht.openCharacterPreview(tt, pt)))
      }
    }

    function bt(tt) {
      return Lt.g.openMobLineup(tt)
    }
    Lt.g.setDefaultHost((() => new At))
  },
  39749: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => qt,
      g: () => mt,
      j: () => ft,
      m: () => Ot,
      n: () => Tt,
      q: () => ot,
      s: () => Kt,
      w: () => it,
      x: () => rt
    });
    const Lt = 30,
      Rt = 4;
    let At = 0,
      bt = [],
      Ut = !1,
      Gt = !1,
      et = Number.NEGATIVE_INFINITY,
      kt = [];

    function mt() {
      0 === At && (Ut = !1, Gt = !1), At++;
      let tt = !1;
      return () => {
        tt || (tt = !0, At--)
      }
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt;
      At + bt.length === 0 && (Ut = !1);
      const pt = {
        fps: tt
      };
      return bt.push(pt), () => {
        const tt = bt.indexOf(pt);
        tt >= 0 && bt.splice(tt, 1)
      }
    }

    function Ot(tt) {
      tt && (Gt = !0)
    }

    function rt() {
      return Gt
    }

    function ft(tt) {
      Ut = tt
    }

    function Kt() {
      return At > 0
    }

    function it(tt) {
      return !(At + bt.length > 0 && (Ut || tt - et < 1e3 / Math.min(At > 0 ? Lt : 1 / 0, ...bt.map((tt => tt.fps))) - Rt)) && (et = tt, !0)
    }

    function qt(tt) {
      return kt.push(tt), () => {
        kt = kt.filter((pt => pt !== tt))
      }
    }

    function ot() {
      if (0 === kt.length) return;
      const tt = kt;
      kt = [];
      for (const ht of tt) try {
        ht()
      } catch (pt) {
        console.warn("[bloxd-previews] an after-draw callback threw", pt)
      }
    }
  },
  39773: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    const Lt = {
      wait: function(tt) {
        return new Promise((pt => {
          setTimeout(pt, tt)
        }))
      },
      stallMs: 2e4
    };
    class Rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt;
        this.url = tt, this.options = pt, this.timing = ht, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((pt => (this.fetchAbort === tt && (this.fetchAbort = null), pt)))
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
      async fetchWithRetries(tt) {
        for (let pt = 0;; pt++) {
          const ht = new URL(this.url);
          if (pt > 0 && ht.searchParams.set("cache-bust", `${Date.now()}-${pt}`), await this.fetchWhole(ht, tt)) return this.scriptUrl = ht, !0;
          if (pt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** pt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, pt) {
        const ht = new AbortController;
        let Lt;
        const Rt = () => {
            clearTimeout(Lt), Lt = setTimeout((() => {
              ht.abort()
            }), this.timing.stallMs)
          },
          At = () => {
            ht.abort()
          };
        pt.addEventListener("abort", At, {
          once: !0
        }), Rt();
        try {
          var bt;
          const pt = await fetch(tt, {
            signal: ht.signal
          });
          if (!pt.ok) return !1;
          const Lt = null === (bt = pt.body) || void 0 === bt ? void 0 : bt.getReader();
          if (!Lt) return !1;
          for (;;) {
            const {
              done: tt
            } = await Lt.read();
            if (tt) return !0;
            Rt()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Lt), pt.removeEventListener("abort", At)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);