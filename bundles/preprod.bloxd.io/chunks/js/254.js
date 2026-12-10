export const id = 254;
export const ids = [254];
export const modules = {
  39577: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Qr,
      h: () => Fr,
      i: () => Cr
    });
    var mr = or(39570),
      xr = or(5793),
      Vr = or(39586),
      Zr = or(5804);
    const dr = new(or(39592).e)(new URL(or.p + or.u(44), or.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Rr = or(1079),
      gr = or(103);
    const Xr = 3e4,
      nr = 1e4;
    let Sr = null,
      Er = !1,
      Br = 0;
    const Nr = new Map;
    const Ur = !1;

    function zr() {
      return !Er && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, gr.isWebKit)()
    }

    function Dr(rr) {
      var Wr;
      Er || console.warn(`[loading-character] pictures are taken on the page, as their worker ${rr}`), Er = !0, null === (Wr = Sr) || void 0 === Wr || Wr.then((rr => {
        rr.terminate()
      }), (() => {})), Sr = null;
      for (const or of Nr.values()) or("failed");
      Nr.clear()
    }

    function pr() {
      return Sr ??= (async () => {
        const rr = await async function() {
          return await dr.ready(), dr.start()
        }(), Wr = new Promise(((Wr, or) => {
          rr.onmessage = or => {
            var mr;
            let {
              data: xr
            } = or;
            "started" !== xr.type ? "failed" !== xr.type ? (null === (mr = Nr.get(xr.id)) || void 0 === mr || mr(xr.url), Nr.delete(xr.id)) : Dr(`failed a picture (${xr.message})`) : Wr(rr)
          }, rr.onerror = rr => {
            rr.preventDefault();
            const Wr = rr.message || "its script did not load or run";
            Dr(`stopped (${Wr})`), or(new Error(Wr))
          }
        }));
        return (0, Rr.k)(Wr, Xr, `did not start in ${Xr/1e3} s`).catch((Wr => {
          throw rr.terminate(), Wr
        }))
      })(), Sr
    }
    const Kr = 480,
      Lr = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function lr(rr, Wr) {
      try {
        performance.measure(rr, {
          start: Wr,
          end: performance.now()
        })
      } catch {}
    }

    function Qr(rr) {
      const Wr = Math.min(rr.width, Math.round(rr.height * xr.f));
      return {
        canvas: rr,
        x: Math.round((rr.width - Wr) / 2),
        width: Wr,
        y: 0,
        height: rr.height
      }
    }

    function Fr(rr, Wr, or, xr) {
      return new Promise((Vr => {
        let dr = !1;
        const Xr = xr => {
          (0, mr.b)((() => {
            if (!Wr() || !rr.isConnected) return void Vr();
            const mr = Qr(rr),
              Sr = ar(mr);
            if (null === Sr) return void Vr();
            if ("pn" === or.wanted(Sr.height)) return or.pn(), void Vr();
            const Kr = (0, Zr.o)(),
              Fr = () => {
                xr > 1 && Wr() ? Xr(xr - 1) : Vr()
              },
              Ar = rr => {
                const Wr = performance.now();
                or.taken(rr, Sr.height, Kr), lr(Lr.keep, Wr)
              },
              fr = performance.now(),
              wr = !dr && Ur && zr() ? function(rr, Wr) {
                const {
                  canvas: or,
                  x: mr,
                  width: xr
                } = rr;
                try {
                  if ((0, gr.isBlink)()) {
                    const rr = {
                      resizeWidth: Wr.width,
                      resizeHeight: Wr.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(or, mr, 0, xr, or.height, rr).then((rr => ({
                      bitmap: rr,
                      crop: {
                        x: 0,
                        width: rr.width
                      }
                    })))
                  }
                  return createImageBitmap(or).then((rr => ({
                    bitmap: rr,
                    crop: {
                      x: mr,
                      width: xr
                    }
                  })))
                } catch {
                  return null
                }
              }(mr, Sr) : null;
            if (null === wr) {
              const rr = Cr(mr);
              return lr(Lr.page, fr), null === rr ? void Fr() : (Ar(rr), void Vr())
            }
            lr(Lr.snapshot, fr);
            (async () => {
              let rr;
              try {
                rr = await wr
              } catch {
                return dr = !0, void Fr()
              }
              const Wr = await async function(rr, Wr, or, mr) {
                let xr = null;
                if (!Er) try {
                  xr = await pr()
                } catch (Xr) {
                  Dr(`did not start (${String(Xr)})`)
                }
                if (null === xr || Er) return rr.close(), "failed";
                const Vr = ++Br,
                  Zr = new Promise((rr => {
                    Nr.set(Vr, rr)
                  })),
                  dr = {
                    type: "picture",
                    id: Vr,
                    bitmap: rr,
                    crop: Wr,
                    width: or,
                    height: mr
                  };
                try {
                  xr.postMessage(dr, [rr])
                } catch (Xr) {
                  return Nr.delete(Vr), rr.close(), Dr(`refused a picture (${String(Xr)})`), "failed"
                }
                const gr = `did not answer in ${nr/1e3} s`;
                return (0, Rr.k)(Zr, nr, gr).catch((() => (Dr(gr), "failed")))
              }(rr.bitmap, rr.crop, Sr.width, Sr.height).catch((() => "failed"));
              lr(Lr.worker, fr), null !== Wr && "failed" !== Wr ? (Ar(Wr), Vr()) : Fr()
            })()
          }))
        };
        Xr(xr)
      }))
    }

    function ar(rr) {
      let {
        width: Wr,
        height: or
      } = rr;
      if (Wr <= 0 || or <= 0) return null;
      const mr = Math.min(1, Kr / or);
      return {
        width: Math.max(1, Math.round(Wr * mr)),
        height: Math.max(1, Math.round(or * mr))
      }
    }

    function Cr(rr) {
      const Wr = ar(rr);
      if (null === Wr) return null;
      const {
        canvas: or,
        x: mr,
        width: xr,
        y: Zr,
        height: dr
      } = rr, Rr = document.createElement("canvas");
      Rr.width = Wr.width, Rr.height = Wr.height;
      const gr = Rr.getContext("2d", {
        willReadFrequently: !0
      });
      return gr ? (gr.drawImage(or, mr, Zr, xr, dr, 0, 0, Rr.width, Rr.height), (0, Vr.c)(gr.getImageData(0, 0, Rr.width, Rr.height).data) ? Rr.toDataURL("image/webp", .85) : null) : null
    }
  },
  39586: (rr, Wr, or) => {
    function mr(rr) {
      for (let Wr = 3; Wr < rr.length; Wr += 4)
        if (0 !== rr[Wr]) return !0;
      return !1
    }
    or.d(Wr, {
      c: () => mr
    })
  },
  37486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    const mr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      xr = {
        ...mr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Vr = {
        player: mr,
        store: xr,
        showcase: {
          ...xr,
          target: [0, 1.9, 0]
        }
      }
  },
  37478: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => gr
    });
    var mr = or(1856),
      xr = or(37486);

    function Vr(rr) {
      var Wr;
      return {
        ...xr.c.store,
        yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
      }
    }

    function Zr(rr, Wr) {
      rr instanceof Promise ? rr.then(Wr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Wr(rr)
    }
    class dr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Zr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Wr;
        this.view = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.show(rr)
      }
      resize(rr, Wr) {
        var or;
        this.size = {
          width: rr,
          height: Wr
        }, null === (or = this.opened) || void 0 === or || or.resize(rr, Wr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), Zr(rr, (rr => {
          if (this.closed) rr.close();
          else {
            this.opened = rr, null !== this.size && rr.resize(...this.size);
            for (const [Wr, or] of this.cosmetics) rr.setCosmetic(Wr, or);
            null !== this.armour && rr.setArmour(this.armour), this.still && rr.setStill(!0), this.parked && rr.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Wr) {
        var or;
        this.cosmetics.set(rr, Wr), null === (or = this.opened) || void 0 === or || or.setCosmetic(rr, Wr)
      }
      setNametag(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setNametag(rr)
      }
      playEmote(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.playEmote(rr)
      }
      setArmour(rr) {
        var Wr;
        this.armour = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setArmour(rr)
      }
      setParked(rr) {
        var Wr;
        this.parked = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setParked(rr)
      }
      setStill(rr) {
        var Wr;
        this.still = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.setStill(rr)
      }
      setOrbit(rr) {
        var Wr;
        null === (Wr = this.opened) || void 0 === Wr || Wr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Wr;
        await this.ready, await (null === (Wr = this.opened) || void 0 === Wr ? void 0 : Wr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        this.size = or, null === (rr = this.opened) || void 0 === rr || rr.resize(...or)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const gr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new dr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new dr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new dr(this.current().openMobLineup(rr))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Wr) {
        return new Rr(this.current().openCharacter(rr, Wr))
      }
    }
  },
  37476: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr.c,
      f: () => Zr,
      j: () => mr.d
    });
    var mr = or(37478);
    class xr {
      constructor(rr) {
        this.load = rr, this.loaded = null, this.loading = null
      }
      run(rr) {
        return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
          throw this.loading = null, rr
        })), this.loading.then(rr))
      }
    }
    class Vr {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(319), or.e(299), or.e(298), or.e(104), or.e(284), or.e(129), or.e(287), or.e(233), or.e(153), or.e(198), or.e(103), or.e(318), or.e(121), or.e(277)]).then((() => or(42472))))), this.characterScene = new xr((() => Promise.all([or.e(97), or.e(131), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(190), or.e(319), or.e(299), or.e(298), or.e(104), or.e(253), or.e(284), or.e(129), or.e(287), or.e(125), or.e(233), or.e(153), or.e(198), or.e(103), or.e(318), or.e(121), or.e(197)]).then((() => or(43432)))))
      }
      openMob(rr) {
        return this.mobScene.run((Wr => Wr.openMobPreview(rr)))
      }
      openPet(rr) {
        return this.mobScene.run((Wr => Wr.openPetPreview(rr)))
      }
      openMobLineup(rr) {
        return this.mobScene.run((Wr => Wr.openMobLineupPreview(rr)))
      }
      openCharacter(rr, Wr) {
        return this.characterScene.run((or => or.openCharacterPreview(rr, Wr)))
      }
    }

    function Zr(rr) {
      return mr.d.openMobLineup(rr)
    }
    mr.d.setDefaultHost((() => new Vr))
  },
  39570: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Dr,
      d: () => nr,
      f: () => Nr,
      g: () => Er,
      k: () => Sr,
      n: () => pr,
      q: () => Ur,
      t: () => zr,
      x: () => Br
    });
    const mr = 30,
      xr = 4;
    let Vr = 0,
      Zr = [],
      dr = !1,
      Rr = !1,
      gr = Number.NEGATIVE_INFINITY,
      Xr = [];

    function nr() {
      0 === Vr && (dr = !1, Rr = !1), Vr++;
      let rr = !1;
      return () => {
        rr || (rr = !0, Vr--)
      }
    }

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mr;
      Vr + Zr.length === 0 && (dr = !1);
      const Wr = {
        fps: rr
      };
      return Zr.push(Wr), () => {
        const rr = Zr.indexOf(Wr);
        rr >= 0 && Zr.splice(rr, 1)
      }
    }

    function Er(rr) {
      rr && (Rr = !0)
    }

    function Br() {
      return Rr
    }

    function Nr(rr) {
      dr = rr
    }

    function Ur() {
      return Vr > 0
    }

    function zr(rr) {
      return !(Vr + Zr.length > 0 && (dr || rr - gr < 1e3 / Math.min(Vr > 0 ? mr : 1 / 0, ...Zr.map((rr => rr.fps))) - xr)) && (gr = rr, !0)
    }

    function Dr(rr) {
      return Xr.push(rr), () => {
        Xr = Xr.filter((Wr => Wr !== rr))
      }
    }

    function pr() {
      if (0 === Xr.length) return;
      const rr = Xr;
      Xr = [];
      for (const or of rr) try {
        or()
      } catch (Wr) {
        console.warn("[bloxd-previews] an after-draw callback threw", Wr)
      }
    }
  },
  39592: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    const mr = {
      wait: function(rr) {
        return new Promise((Wr => {
          setTimeout(Wr, rr)
        }))
      },
      stallMs: 2e4
    };
    class xr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr;
        this.url = rr, this.options = Wr, this.timing = or, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
      }
      ready() {
        if (null === this.fetched) {
          const rr = new AbortController;
          this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Wr => (this.fetchAbort === rr && (this.fetchAbort = null), Wr)))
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
      async fetchWithRetries(rr) {
        for (let Wr = 0;; Wr++) {
          const or = new URL(this.url);
          if (Wr > 0 && or.searchParams.set("cache-bust", `${Date.now()}-${Wr}`), await this.fetchWhole(or, rr)) return this.scriptUrl = or, !0;
          if (Wr >= 3 || rr.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Wr), rr.aborted) return !1
        }
      }
      async fetchWhole(rr, Wr) {
        const or = new AbortController;
        let mr;
        const xr = () => {
            clearTimeout(mr), mr = setTimeout((() => {
              or.abort()
            }), this.timing.stallMs)
          },
          Vr = () => {
            or.abort()
          };
        Wr.addEventListener("abort", Vr, {
          once: !0
        }), xr();
        try {
          var Zr;
          const Wr = await fetch(rr, {
            signal: or.signal
          });
          if (!Wr.ok) return !1;
          const mr = null === (Zr = Wr.body) || void 0 === Zr ? void 0 : Zr.getReader();
          if (!mr) return !1;
          for (;;) {
            const {
              done: rr
            } = await mr.read();
            if (rr) return !0;
            xr()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(mr), Wr.removeEventListener("abort", Vr)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);