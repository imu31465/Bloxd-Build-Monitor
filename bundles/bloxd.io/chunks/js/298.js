export const id = 298;
export const ids = [298];
export const modules = {
  41639: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => LU,
      f: () => SU,
      i: () => NU
    });
    var nU = eU(41626),
      FU = eU(6614),
      OU = eU(41648),
      pU = eU(6624);
    const KU = new(eU(41657).c)(new URL(eU.p + eU.u(44), eU.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var TU = eU(1167),
      wU = eU(113);
    const qU = 3e4,
      uU = 1e4;
    let AU = null,
      lU = !1,
      JU = 0;
    const WU = new Map;
    const aU = !1;

    function zU() {
      return !lU && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, wU.isWebKit)()
    }

    function fU(UU) {
      var jU;
      lU || console.warn(`[loading-character] pictures are taken on the page, as their worker ${UU}`), lU = !0, null === (jU = AU) || void 0 === jU || jU.then((UU => {
        UU.terminate()
      }), (() => {})), AU = null;
      for (const eU of WU.values()) eU("failed");
      WU.clear()
    }

    function tU() {
      return AU ??= (async () => {
        const UU = await async function() {
          return await KU.ready(), KU.start()
        }(), jU = new Promise(((jU, eU) => {
          UU.onmessage = eU => {
            var nU;
            let {
              data: FU
            } = eU;
            "started" !== FU.type ? "failed" !== FU.type ? (null === (nU = WU.get(FU.id)) || void 0 === nU || nU(FU.url), WU.delete(FU.id)) : fU(`failed a picture (${FU.message})`) : jU(UU)
          }, UU.onerror = UU => {
            UU.preventDefault();
            const jU = UU.message || "its script did not load or run";
            fU(`stopped (${jU})`), eU(new Error(jU))
          }
        }));
        return (0, TU.j)(jU, qU, `did not start in ${qU/1e3} s`).catch((jU => {
          throw UU.terminate(), jU
        }))
      })(), AU
    }
    const HU = 480,
      DU = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function RU(UU, jU) {
      try {
        performance.measure(UU, {
          start: jU,
          end: performance.now()
        })
      } catch {}
    }

    function LU(UU) {
      const jU = Math.min(UU.width, Math.round(UU.height * FU.g));
      return {
        canvas: UU,
        x: Math.round((UU.width - jU) / 2),
        width: jU,
        y: 0,
        height: UU.height
      }
    }

    function SU(UU, jU, eU, FU) {
      return new Promise((OU => {
        let KU = !1;
        const qU = FU => {
          (0, nU.d)((() => {
            if (!jU() || !UU.isConnected) return void OU();
            const nU = LU(UU),
              AU = cU(nU);
            if (null === AU) return void OU();
            if ("Wu" === eU.wanted(AU.height)) return eU.Wu(), void OU();
            const HU = (0, pU.m)(),
              SU = () => {
                FU > 1 && jU() ? qU(FU - 1) : OU()
              },
              XU = UU => {
                const jU = performance.now();
                eU.taken(UU, AU.height, HU), RU(DU.keep, jU)
              },
              oU = performance.now(),
              EU = !KU && aU && zU() ? function(UU, jU) {
                const {
                  canvas: eU,
                  x: nU,
                  width: FU
                } = UU;
                try {
                  if ((0, wU.isBlink)()) {
                    const UU = {
                      resizeWidth: jU.width,
                      resizeHeight: jU.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(eU, nU, 0, FU, eU.height, UU).then((UU => ({
                      bitmap: UU,
                      crop: {
                        x: 0,
                        width: UU.width
                      }
                    })))
                  }
                  return createImageBitmap(eU).then((UU => ({
                    bitmap: UU,
                    crop: {
                      x: nU,
                      width: FU
                    }
                  })))
                } catch {
                  return null
                }
              }(nU, AU) : null;
            if (null === EU) {
              const UU = NU(nU);
              return RU(DU.page, oU), null === UU ? void SU() : (XU(UU), void OU())
            }
            RU(DU.snapshot, oU);
            (async () => {
              let UU;
              try {
                UU = await EU
              } catch {
                return KU = !0, void SU()
              }
              const jU = await async function(UU, jU, eU, nU) {
                let FU = null;
                if (!lU) try {
                  FU = await tU()
                } catch (qU) {
                  fU(`did not start (${String(qU)})`)
                }
                if (null === FU || lU) return UU.close(), "failed";
                const OU = ++JU,
                  pU = new Promise((UU => {
                    WU.set(OU, UU)
                  })),
                  KU = {
                    type: "picture",
                    id: OU,
                    bitmap: UU,
                    crop: jU,
                    width: eU,
                    height: nU
                  };
                try {
                  FU.postMessage(KU, [UU])
                } catch (qU) {
                  return WU.delete(OU), UU.close(), fU(`refused a picture (${String(qU)})`), "failed"
                }
                const wU = `did not answer in ${uU/1e3} s`;
                return (0, TU.j)(pU, uU, wU).catch((() => (fU(wU), "failed")))
              }(UU.bitmap, UU.crop, AU.width, AU.height).catch((() => "failed"));
              RU(DU.worker, oU), null !== jU && "failed" !== jU ? (XU(jU), OU()) : SU()
            })()
          }))
        };
        qU(FU)
      }))
    }

    function cU(UU) {
      let {
        width: jU,
        height: eU
      } = UU;
      if (jU <= 0 || eU <= 0) return null;
      const nU = Math.min(1, HU / eU);
      return {
        width: Math.max(1, Math.round(jU * nU)),
        height: Math.max(1, Math.round(eU * nU))
      }
    }

    function NU(UU) {
      const jU = cU(UU);
      if (null === jU) return null;
      const {
        canvas: eU,
        x: nU,
        width: FU,
        y: pU,
        height: KU
      } = UU, TU = document.createElement("canvas");
      TU.width = jU.width, TU.height = jU.height;
      const wU = TU.getContext("2d", {
        willReadFrequently: !0
      });
      return wU ? (wU.drawImage(eU, nU, pU, FU, KU, 0, 0, TU.width, TU.height), (0, OU.b)(wU.getImageData(0, 0, TU.width, TU.height).data) ? TU.toDataURL("image/webp", .85) : null) : null
    }
  },
  41648: (UU, jU, eU) => {
    function nU(UU) {
      for (let jU = 3; jU < UU.length; jU += 4)
        if (0 !== UU[jU]) return !0;
      return !1
    }
    eU.d(jU, {
      b: () => nU
    })
  },
  39477: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      i: () => qU
    });
    var nU = eU(2098),
      FU = eU(4964),
      OU = eU(4985);

    function pU(UU) {
      var jU;
      return {
        ...FU.b.store,
        yaw: FU.b.store.yaw + (null !== (jU = nU.e[UU].previewYaw) && void 0 !== jU ? jU : 0)
      }
    }

    function KU(UU, jU) {
      UU instanceof Promise ? UU.then(jU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : jU(UU)
    }
    class TU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var jU;
        this.view = UU, null === (jU = this.opened) || void 0 === jU || jU.show(UU)
      }
      resize(UU, jU) {
        var eU;
        this.size = {
          width: UU,
          height: jU
        }, null === (eU = this.opened) || void 0 === eU || eU.resize(UU, jU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class wU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), KU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [jU, eU] of this.cosmetics) UU.setCosmetic(jU, eU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, jU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU ? void 0 : jU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, jU) {
        var eU;
        this.cosmetics.set(UU, jU), null === (eU = this.opened) || void 0 === eU || eU.setCosmetic(UU, jU)
      }
      setNametag(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setNametag(UU)
      }
      playEmote(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.playEmote(UU)
      }
      setArmour(UU) {
        var jU;
        this.armour = UU, null === (jU = this.opened) || void 0 === jU || jU.setArmour(UU)
      }
      setParked(UU) {
        var jU;
        this.parked = UU, null === (jU = this.opened) || void 0 === jU || jU.setParked(UU)
      }
      setStill(UU) {
        var jU;
        this.still = UU, null === (jU = this.opened) || void 0 === jU || jU.setStill(UU)
      }
      setOrbit(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var jU;
        await this.ready, await (null === (jU = this.opened) || void 0 === jU ? void 0 : jU.untilDrawn(UU))
      }
      drawWaitState() {
        var UU, jU, eU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (jU = (eU = this.opened).drawWaitState) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, jU, eU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU || null === (eU = jU.cantDraw) || void 0 === eU ? void 0 : eU.call(jU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        this.size = eU, null === (UU = this.opened) || void 0 === UU || UU.resize(...eU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const qU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new TU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new TU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new TU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, jU) {
        return new wU(this.current().openCharacter(UU, jU))
      }
    };
    (0, OU.e)((() => qU.client()))
  },
  39472: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU.e,
      d: () => pU,
      g: () => nU.i
    });
    var nU = eU(39477);
    class FU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class OU {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new FU((() => Promise.all([eU.e(104), eU.e(139), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(364), eU.e(341), eU.e(340), eU.e(110), eU.e(262), eU.e(137), eU.e(328), eU.e(227), eU.e(178), eU.e(169), eU.e(363), eU.e(361), eU.e(109), eU.e(362), eU.e(127), eU.e(177)]).then((() => eU(45066))))), this.characterScene = new FU((() => Promise.all([eU.e(104), eU.e(139), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(219), eU.e(364), eU.e(341), eU.e(340), eU.e(110), eU.e(262), eU.e(296), eU.e(137), eU.e(328), eU.e(227), eU.e(132), eU.e(178), eU.e(169), eU.e(363), eU.e(361), eU.e(109), eU.e(362), eU.e(127), eU.e(226)]).then((() => eU(46021)))))
      }
      openMob(UU) {
        return this.mobScene.run((jU => jU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((jU => jU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((jU => jU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, jU) {
        return this.characterScene.run((eU => eU.openCharacterPreview(UU, jU)))
      }
    }

    function pU(UU) {
      return nU.i.openMobLineup(UU)
    }
    nU.i.setDefaultHost((() => new OU))
  },
  41626: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => RU,
      E: () => SU,
      d: () => ZU,
      e: () => tU,
      g: () => BU,
      h: () => cU,
      k: () => DU,
      o: () => LU,
      p: () => HU,
      t: () => rU,
      x: () => NU,
      z: () => XU
    });
    var nU = eU(7332);
    const FU = 30,
      OU = 4,
      pU = 10,
      KU = 5,
      TU = 3;
    let wU = 0,
      qU = [],
      uU = !1,
      AU = !1,
      lU = null,
      JU = !1,
      WU = Number.NEGATIVE_INFINITY,
      aU = [],
      zU = [],
      fU = [];

    function tU() {
      0 === wU && (uU = !1, AU = !1, lU = null, JU = !1), wU++;
      let UU = !1;
      return () => {
        UU || (UU = !0, wU--)
      }
    }

    function HU() {
      var UU;
      let jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FU,
        eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      wU + qU.length === 0 && (uU = !1);
      const nU = {
        fps: jU,
        costAware: null !== (UU = eU.costAware) && void 0 !== UU && UU
      };
      return nU.costAware && !qU.some(oU) && (zU = []), qU.push(nU), () => {
        const UU = qU.indexOf(nU);
        UU >= 0 && qU.splice(UU, 1)
      }
    }

    function DU(UU) {
      UU && !AU && (AU = !0, lU = performance.now())
    }

    function RU() {
      return lU
    }

    function LU(UU) {
      JU = UU
    }

    function SU() {
      return JU
    }

    function cU(UU) {
      uU = UU
    }

    function NU() {
      return wU > 0
    }

    function XU(UU) {
      if ((0, nU.d)(UU), wU + qU.length > 0) {
        const jU = EU() ? zU.length < TU ? 0 : Math.min(...zU) : 0;
        if (uU || UU - WU < function(UU, jU) {
            return Math.max(1e3 / UU, pU * jU)
          }(Math.min(wU > 0 ? FU : 1 / 0, ...qU.map((UU => UU.fps))), jU) - OU) return !1
      }
      return WU = UU, !0
    }

    function oU(UU) {
      return UU.costAware
    }

    function EU() {
      return 0 === wU && qU.length > 0 && qU.every(oU)
    }

    function BU() {
      const UU = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return fU.push(UU), () => (fU = fU.filter((jU => jU !== UU)), UU)
    }

    function ZU(UU) {
      return aU.push(UU), () => {
        aU = aU.filter((jU => jU !== UU))
      }
    }

    function rU(UU) {
      EU() && (zU.push(UU), zU.length > KU && zU.shift());
      for (const nU of fU) nU.draws++, nU.costMs += UU, nU.maxMs = Math.max(nU.maxMs, UU);
      if (0 === aU.length) return;
      const jU = aU;
      aU = [];
      for (const nU of jU) try {
        nU()
      } catch (eU) {
        console.warn("[bloxd-previews] an after-draw callback threw", eU)
      }
    }
  },
  41657: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    const nU = {
      wait: function(UU) {
        return new Promise((jU => {
          setTimeout(jU, UU)
        }))
      },
      stallMs: 2e4
    };
    class FU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU;
        this.url = UU, this.options = jU, this.timing = eU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((jU => (this.fetchAbort === UU && (this.fetchAbort = null), jU)))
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
      async fetchWithRetries(UU) {
        for (let jU = 0;; jU++) {
          const eU = new URL(this.url);
          if (jU > 0 && eU.searchParams.set("cache-bust", `${Date.now()}-${jU}`), await this.fetchWhole(eU, UU)) return this.scriptUrl = eU, !0;
          if (jU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, jU) {
        const eU = new AbortController;
        let nU;
        const FU = () => {
            clearTimeout(nU), nU = setTimeout((() => {
              eU.abort()
            }), this.timing.stallMs)
          },
          OU = () => {
            eU.abort()
          };
        jU.addEventListener("abort", OU, {
          once: !0
        }), FU();
        try {
          var pU;
          const jU = await fetch(UU, {
            signal: eU.signal
          });
          if (!jU.ok) return !1;
          const nU = null === (pU = jU.body) || void 0 === pU ? void 0 : pU.getReader();
          if (!nU) return !1;
          for (;;) {
            const {
              done: UU
            } = await nU.read();
            if (UU) return !0;
            FU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(nU), jU.removeEventListener("abort", OU)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);