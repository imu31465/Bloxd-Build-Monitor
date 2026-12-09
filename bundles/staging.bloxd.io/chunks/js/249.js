export const id = 249;
export const ids = [249, 273];
export const modules = {
  39435: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      h: () => Ye
    });
    var le = je(39422),
      Me = je(39420);
    const ae = 16,
      Re = 40;
    let ne = null;

    function Ye(ee) {
      const Qe = oe({
        canvas: ee,
        x: 0,
        width: ee.width
      }, Re);
      if (null === Qe || !(0, le.d)(Qe.pixels)) return null;
      const je = new Uint8Array(Qe.cols * Qe.rows);
      for (let le = 0; le < je.length; le++) je[le] = 0 !== Qe.pixels[4 * le + 3] ? 1 : 0;
      return {
        cols: Qe.cols,
        rows: Qe.rows,
        drawn: je
      }
    }

    function re(ee) {
      const Qe = oe((0, Me.c)(ee), ae);
      return null !== Qe && (0, le.d)(Qe.pixels)
    }

    function oe(ee, Qe) {
      let {
        canvas: je,
        x: le,
        width: Me
      } = ee;
      if (0 === Me || 0 === je.height) return null;
      if (ne ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === ne) return null;
      const ae = ne.canvas;
      ae.height = Math.min(je.height, Qe), ae.width = Math.max(1, Math.round(Me * ae.height / je.height));
      const Re = ne;
      return Re.imageSmoothingQuality = "high", Re.drawImage(je, le, 0, Me, je.height, 0, 0, ae.width, ae.height), {
        cols: ae.width,
        rows: ae.height,
        pixels: Re.getImageData(0, 0, ae.width, ae.height).data
      }
    }
  },
  39439: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => ne
    });
    var le = je(767),
      Me = je(4140);
    const ae = 30,
      Re = 1e4;

    function ne(ee, Qe, je) {
      for (const Re of le.v) {
        var ae;
        ee.setCosmetic(Re, null !== (ae = Qe.cosmetics[Re]) && void 0 !== ae ? ae : (0, Me.d)(Re))
      }
      const ne = Promise.all(le.v.map((Qe => ee.untilDrawn(Qe)))).then((() => !0)),
        Ye = new Promise((ee => {
          setTimeout((() => {
            je((() => {
              ee(!1)
            }))
          }), Re)
        }));
      return Promise.race([ne, Ye])
    }
  },
  39446: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      rasterNametag: () => Re
    });
    var le = je(39455),
      Me = je(39457),
      ae = je(39552);
    async function Re(ee) {
      var Qe;
      await ae.h.load();
      const je = {
          name: ee.name,
          info: null,
          colour: null !== (Qe = ee.nameColour) && void 0 !== Qe ? Qe : "default",
          ranks: ee.ranks,
          effects: [],
          health: null,
          gR: null,
          hideNameSeed: null,
          player: !ee.isYou && void 0 === ee.relation
        },
        Re = document.createElement("canvas");
      Re.getContext("2d", {
        willReadFrequently: !0
      });
      const [ne, Ye] = (0, Me.e)((0, Me.f)(le.c.Nametag, je), Re, !0);
      return 0 === ne || 0 === Ye ? null : {
        src: Re.toDataURL("image/png"),
        width: ne,
        height: Ye
      }
    }
  },
  39420: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => he,
      d: () => Ge,
      e: () => ge,
      g: () => Fe
    });
    var le = je(39413),
      Me = je(5608),
      ae = je(39422),
      Re = je(5616);
    const ne = new(je(39426).e)(new URL(je.p + je.u(43), je.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Ye = je(1162),
      re = je(117);
    const oe = 3e4,
      Ke = 1e4;
    let ie = null,
      Ae = !1,
      we = 0;
    const fe = new Map;
    const Ne = !1;

    function Pe() {
      return !Ae && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, re.isWebKit)()
    }

    function me(ee) {
      var Qe;
      Ae || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ee}`), Ae = !0, null === (Qe = ie) || void 0 === Qe || Qe.then((ee => {
        ee.terminate()
      }), (() => {})), ie = null;
      for (const je of fe.values()) je("failed");
      fe.clear()
    }

    function pe() {
      return ie ??= (async () => {
        const ee = await async function() {
          return await ne.ready(), ne.start()
        }(), Qe = new Promise(((Qe, je) => {
          ee.onmessage = je => {
            var le;
            let {
              data: Me
            } = je;
            "started" !== Me.type ? "failed" !== Me.type ? (null === (le = fe.get(Me.id)) || void 0 === le || le(Me.url), fe.delete(Me.id)) : me(`failed a picture (${Me.message})`) : Qe(ee)
          }, ee.onerror = ee => {
            ee.preventDefault();
            const Qe = ee.message || "its script did not load or run";
            me(`stopped (${Qe})`), je(new Error(Qe))
          }
        }));
        return (0, Ye.i)(Qe, oe, `did not start in ${oe/1e3} s`).catch((Qe => {
          throw ee.terminate(), Qe
        }))
      })(), ie
    }
    const ce = 480,
      ve = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Se(ee, Qe) {
      try {
        performance.measure(ee, {
          start: Qe,
          end: performance.now()
        })
      } catch {}
    }

    function he(ee) {
      const Qe = Math.min(ee.width, Math.round(ee.height * Me.f));
      return {
        canvas: ee,
        x: Math.round((ee.width - Qe) / 2),
        width: Qe
      }
    }

    function Ge(ee, Qe, je, Me) {
      return new Promise((ae => {
        let ne = !1;
        const oe = Me => {
          (0, le.c)((() => {
            if (!Qe() || !ee.isConnected) return void ae();
            const le = he(ee),
              ie = Fe(le);
            if (null === ie) return void ae();
            if ("fK" === je.wanted(ie.height)) return je.fK(), void ae();
            const ce = (0, Re.t)(),
              Ge = () => {
                Me > 1 && Qe() ? oe(Me - 1) : ae()
              },
              te = ee => {
                const Qe = performance.now();
                je.taken(ee, ie.height, ce), Se(ve.keep, Qe)
              },
              Be = performance.now(),
              ze = !ne && Ne && Pe() ? function(ee, Qe) {
                const {
                  canvas: je,
                  x: le,
                  width: Me
                } = ee;
                try {
                  if ((0, re.isBlink)()) {
                    const ee = {
                      resizeWidth: Qe.width,
                      resizeHeight: Qe.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(je, le, 0, Me, je.height, ee).then((ee => ({
                      bitmap: ee,
                      crop: {
                        x: 0,
                        width: ee.width
                      }
                    })))
                  }
                  return createImageBitmap(je).then((ee => ({
                    bitmap: ee,
                    crop: {
                      x: le,
                      width: Me
                    }
                  })))
                } catch {
                  return null
                }
              }(le, ie) : null;
            if (null === ze) {
              const ee = ge(le);
              return Se(ve.page, Be), null === ee ? void Ge() : (te(ee), void ae())
            }
            Se(ve.snapshot, Be);
            (async () => {
              let ee;
              try {
                ee = await ze
              } catch {
                return ne = !0, void Ge()
              }
              const Qe = await async function(ee, Qe, je, le) {
                let Me = null;
                if (!Ae) try {
                  Me = await pe()
                } catch (oe) {
                  me(`did not start (${String(oe)})`)
                }
                if (null === Me || Ae) return ee.close(), "failed";
                const ae = ++we,
                  Re = new Promise((ee => {
                    fe.set(ae, ee)
                  })),
                  ne = {
                    type: "picture",
                    id: ae,
                    bitmap: ee,
                    crop: Qe,
                    width: je,
                    height: le
                  };
                try {
                  Me.postMessage(ne, [ee])
                } catch (oe) {
                  return fe.delete(ae), ee.close(), me(`refused a picture (${String(oe)})`), "failed"
                }
                const re = `did not answer in ${Ke/1e3} s`;
                return (0, Ye.i)(Re, Ke, re).catch((() => (me(re), "failed")))
              }(ee.bitmap, ee.crop, ie.width, ie.height).catch((() => "failed"));
              Se(ve.worker, Be), null !== Qe && "failed" !== Qe ? (te(Qe), ae()) : Ge()
            })()
          }))
        };
        oe(Me)
      }))
    }

    function Fe(ee) {
      let {
        canvas: Qe,
        width: je
      } = ee;
      if (0 === je || 0 === Qe.height) return null;
      const le = Math.min(1, ce / Qe.height);
      return {
        width: Math.max(1, Math.round(je * le)),
        height: Math.max(1, Math.round(Qe.height * le))
      }
    }

    function ge(ee) {
      const Qe = Fe(ee);
      if (null === Qe) return null;
      const {
        canvas: je,
        x: le,
        width: Me
      } = ee, Re = document.createElement("canvas");
      Re.width = Qe.width, Re.height = Qe.height;
      const ne = Re.getContext("2d", {
        willReadFrequently: !0
      });
      return ne ? (ne.drawImage(je, le, 0, Me, je.height, 0, 0, Re.width, Re.height), (0, ae.d)(ne.getImageData(0, 0, Re.width, Re.height).data) ? Re.toDataURL("image/webp", .85) : null) : null
    }
  },
  39422: (ee, Qe, je) => {
    function le(ee) {
      for (let Qe = 3; Qe < ee.length; Qe += 4)
        if (0 !== ee[Qe]) return !0;
      return !1
    }
    je.d(Qe, {
      d: () => le
    })
  },
  37185: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    const le = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Me = {
        ...le,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ae = {
        player: le,
        store: Me,
        showcase: {
          ...Me,
          target: [0, 1.9, 0]
        }
      }
  },
  37182: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      f: () => re
    });
    var le = je(1902),
      Me = je(37185);

    function ae(ee) {
      var Qe;
      return {
        ...Me.d.store,
        yaw: Me.d.store.yaw + (null !== (Qe = le.d[ee].previewYaw) && void 0 !== Qe ? Qe : 0)
      }
    }

    function Re(ee, Qe) {
      ee instanceof Promise ? ee.then(Qe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Qe(ee)
    }
    class ne {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Re(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Qe;
        this.view = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.show(ee)
      }
      resize(ee, Qe) {
        var je;
        this.size = {
          width: ee,
          height: Qe
        }, null === (je = this.opened) || void 0 === je || je.resize(ee, Qe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class Ye {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Re(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Qe, je] of this.cosmetics) ee.setCosmetic(Qe, je);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.opened) || void 0 === Qe ? void 0 : Qe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Qe) {
        var je;
        this.cosmetics.set(ee, Qe), null === (je = this.opened) || void 0 === je || je.setCosmetic(ee, Qe)
      }
      setNametag(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.setNametag(ee)
      }
      playEmote(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.playEmote(ee)
      }
      setArmour(ee) {
        var Qe;
        this.armour = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setArmour(ee)
      }
      setParked(ee) {
        var Qe;
        this.parked = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setParked(ee)
      }
      setStill(ee) {
        var Qe;
        this.still = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setStill(ee)
      }
      setOrbit(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      async untilDrawn(ee) {
        var Qe;
        await this.ready, await (null === (Qe = this.opened) || void 0 === Qe ? void 0 : Qe.untilDrawn(ee))
      }
      resize() {
        for (var ee, Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        this.size = je, null === (ee = this.opened) || void 0 === ee || ee.resize(...je)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const re = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new ne(this.current().openMob(ee))
      }
      openPet(ee) {
        return new ne(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new ne(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Qe) {
        return new Ye(this.current().openCharacter(ee, Qe))
      }
    }
  },
  37179: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le.c,
      f: () => le.f
    });
    var le = je(37182);
    class Me {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class ae {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Me((() => Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(324), je.e(325), je.e(98), je.e(95), je.e(99), je.e(322), je.e(96), je.e(97), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(350), je.e(295), je.e(312), je.e(327), je.e(330), je.e(101), je.e(286), je.e(125), je.e(301), je.e(228), je.e(146), je.e(100), je.e(192)]).then((() => je(45497))))), this.characterScene = new Me((() => Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(324), je.e(325), je.e(98), je.e(95), je.e(99), je.e(322), je.e(96), je.e(97), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(181), je.e(350), je.e(295), je.e(312), je.e(327), je.e(330), je.e(101), je.e(286), je.e(125), je.e(301), je.e(228), je.e(274), je.e(146), je.e(100), je.e(313), je.e(190)]).then((() => je(45594)))))
      }
      openMob(ee) {
        return this.mobScene.run((Qe => Qe.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Qe => Qe.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Qe => Qe.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Qe) {
        return this.characterScene.run((je => je.openCharacterPreview(ee, Qe)))
      }
    }
    le.f.setDefaultHost((() => new ae))
  },
  39413: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => me,
      g: () => Ke,
      j: () => fe,
      n: () => Ae,
      o: () => ie,
      r: () => pe,
      s: () => Ne,
      t: () => Pe,
      u: () => we
    });
    const le = 30,
      Me = 4;
    let ae = 0,
      Re = [],
      ne = !1,
      Ye = !1,
      re = Number.NEGATIVE_INFINITY,
      oe = [];

    function Ke() {
      0 === ae && (ne = !1, Ye = !1), ae++;
      let ee = !1;
      return () => {
        ee || (ee = !0, ae--)
      }
    }

    function ie() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : le;
      ae + Re.length === 0 && (ne = !1);
      const Qe = {
        fps: ee
      };
      return Re.push(Qe), () => {
        const ee = Re.indexOf(Qe);
        ee >= 0 && Re.splice(ee, 1)
      }
    }

    function Ae(ee) {
      ee && (Ye = !0)
    }

    function we() {
      return Ye
    }

    function fe(ee) {
      ne = ee
    }

    function Ne() {
      return ae > 0
    }

    function Pe(ee) {
      return !(ae + Re.length > 0 && (ne || ee - re < 1e3 / Math.min(ae > 0 ? le : 1 / 0, ...Re.map((ee => ee.fps))) - Me)) && (re = ee, !0)
    }

    function me(ee) {
      return oe.push(ee), () => {
        oe = oe.filter((Qe => Qe !== ee))
      }
    }

    function pe() {
      if (0 === oe.length) return;
      const ee = oe;
      oe = [];
      for (const je of ee) try {
        je()
      } catch (Qe) {
        console.warn("[bloxd-previews] an after-draw callback threw", Qe)
      }
    }
  },
  39426: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    const le = {
      wait: function(ee) {
        return new Promise((Qe => {
          setTimeout(Qe, ee)
        }))
      },
      stallMs: 2e4
    };
    class Me {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : le;
        this.url = ee, this.options = Qe, this.timing = je, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Qe => (this.fetchAbort === ee && (this.fetchAbort = null), Qe)))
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
      async fetchWithRetries(ee) {
        for (let Qe = 0;; Qe++) {
          const je = new URL(this.url);
          if (Qe > 0 && je.searchParams.set("cache-bust", `${Date.now()}-${Qe}`), await this.fetchWhole(je, ee)) return this.scriptUrl = je, !0;
          if (Qe >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qe), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Qe) {
        const je = new AbortController;
        let le;
        const Me = () => {
            clearTimeout(le), le = setTimeout((() => {
              je.abort()
            }), this.timing.stallMs)
          },
          ae = () => {
            je.abort()
          };
        Qe.addEventListener("abort", ae, {
          once: !0
        }), Me();
        try {
          var Re;
          const Qe = await fetch(ee, {
            signal: je.signal
          });
          if (!Qe.ok) return !1;
          const le = null === (Re = Qe.body) || void 0 === Re ? void 0 : Re.getReader();
          if (!le) return !1;
          for (;;) {
            const {
              done: ee
            } = await le.read();
            if (ee) return !0;
            Me()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(le), Qe.removeEventListener("abort", ae)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);