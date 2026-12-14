export const id = 267;
export const ids = [267];
export const modules = {
  39597: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => kT,
      f: () => XT,
      j: () => lT
    });
    var dT = NT(39583),
      yT = NT(5993),
      rT = NT(39604),
      xT = NT(5997);
    const YT = new(NT(39611).d)(new URL(NT.p + NT.u(44), NT.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var GT = NT(1118),
      oT = NT(120);
    const VT = 3e4,
      hT = 1e4;
    let mT = null,
      WT = !1,
      BT = 0;
    const FT = new Map;
    const RT = !1;

    function ST() {
      return !WT && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, oT.isWebKit)()
    }

    function AT(TT) {
      var wT;
      WT || console.warn(`[loading-character] pictures are taken on the page, as their worker ${TT}`), WT = !0, null === (wT = mT) || void 0 === wT || wT.then((TT => {
        TT.terminate()
      }), (() => {})), mT = null;
      for (const NT of FT.values()) NT("failed");
      FT.clear()
    }

    function DT() {
      return mT ??= (async () => {
        const TT = await async function() {
          return await YT.ready(), YT.start()
        }(), wT = new Promise(((wT, NT) => {
          TT.onmessage = NT => {
            var dT;
            let {
              data: yT
            } = NT;
            "started" !== yT.type ? "failed" !== yT.type ? (null === (dT = FT.get(yT.id)) || void 0 === dT || dT(yT.url), FT.delete(yT.id)) : AT(`failed a picture (${yT.message})`) : wT(TT)
          }, TT.onerror = TT => {
            TT.preventDefault();
            const wT = TT.message || "its script did not load or run";
            AT(`stopped (${wT})`), NT(new Error(wT))
          }
        }));
        return (0, GT.m)(wT, VT, `did not start in ${VT/1e3} s`).catch((wT => {
          throw TT.terminate(), wT
        }))
      })(), mT
    }
    const MT = 480,
      uT = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function fT(TT, wT) {
      try {
        performance.measure(TT, {
          start: wT,
          end: performance.now()
        })
      } catch {}
    }

    function kT(TT) {
      const wT = Math.min(TT.width, Math.round(TT.height * yT.g));
      return {
        canvas: TT,
        x: Math.round((TT.width - wT) / 2),
        width: wT,
        y: 0,
        height: TT.height
      }
    }

    function XT(TT, wT, NT, yT) {
      return new Promise((rT => {
        let YT = !1;
        const VT = yT => {
          (0, dT.e)((() => {
            if (!wT() || !TT.isConnected) return void rT();
            const dT = kT(TT),
              mT = UT(dT);
            if (null === mT) return void rT();
            if ("gh" === NT.wanted(mT.height)) return NT.gh(), void rT();
            const MT = (0, xT.p)(),
              XT = () => {
                yT > 1 && wT() ? VT(yT - 1) : rT()
              },
              bT = TT => {
                const wT = performance.now();
                NT.taken(TT, mT.height, MT), fT(uT.keep, wT)
              },
              gT = performance.now(),
              eT = !YT && RT && ST() ? function(TT, wT) {
                const {
                  canvas: NT,
                  x: dT,
                  width: yT
                } = TT;
                try {
                  if ((0, oT.isBlink)()) {
                    const TT = {
                      resizeWidth: wT.width,
                      resizeHeight: wT.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(NT, dT, 0, yT, NT.height, TT).then((TT => ({
                      bitmap: TT,
                      crop: {
                        x: 0,
                        width: TT.width
                      }
                    })))
                  }
                  return createImageBitmap(NT).then((TT => ({
                    bitmap: TT,
                    crop: {
                      x: dT,
                      width: yT
                    }
                  })))
                } catch {
                  return null
                }
              }(dT, mT) : null;
            if (null === eT) {
              const TT = lT(dT);
              return fT(uT.page, gT), null === TT ? void XT() : (bT(TT), void rT())
            }
            fT(uT.snapshot, gT);
            (async () => {
              let TT;
              try {
                TT = await eT
              } catch {
                return YT = !0, void XT()
              }
              const wT = await async function(TT, wT, NT, dT) {
                let yT = null;
                if (!WT) try {
                  yT = await DT()
                } catch (VT) {
                  AT(`did not start (${String(VT)})`)
                }
                if (null === yT || WT) return TT.close(), "failed";
                const rT = ++BT,
                  xT = new Promise((TT => {
                    FT.set(rT, TT)
                  })),
                  YT = {
                    type: "picture",
                    id: rT,
                    bitmap: TT,
                    crop: wT,
                    width: NT,
                    height: dT
                  };
                try {
                  yT.postMessage(YT, [TT])
                } catch (VT) {
                  return FT.delete(rT), TT.close(), AT(`refused a picture (${String(VT)})`), "failed"
                }
                const oT = `did not answer in ${hT/1e3} s`;
                return (0, GT.m)(xT, hT, oT).catch((() => (AT(oT), "failed")))
              }(TT.bitmap, TT.crop, mT.width, mT.height).catch((() => "failed"));
              fT(uT.worker, gT), null !== wT && "failed" !== wT ? (bT(wT), rT()) : XT()
            })()
          }))
        };
        VT(yT)
      }))
    }

    function UT(TT) {
      let {
        width: wT,
        height: NT
      } = TT;
      if (wT <= 0 || NT <= 0) return null;
      const dT = Math.min(1, MT / NT);
      return {
        width: Math.max(1, Math.round(wT * dT)),
        height: Math.max(1, Math.round(NT * dT))
      }
    }

    function lT(TT) {
      const wT = UT(TT);
      if (null === wT) return null;
      const {
        canvas: NT,
        x: dT,
        width: yT,
        y: xT,
        height: YT
      } = TT, GT = document.createElement("canvas");
      GT.width = wT.width, GT.height = wT.height;
      const oT = GT.getContext("2d", {
        willReadFrequently: !0
      });
      return oT ? (oT.drawImage(NT, dT, xT, yT, YT, 0, 0, GT.width, GT.height), (0, rT.d)(oT.getImageData(0, 0, GT.width, GT.height).data) ? GT.toDataURL("image/webp", .85) : null) : null
    }
  },
  39604: (TT, wT, NT) => {
    function dT(TT) {
      for (let wT = 3; wT < TT.length; wT += 4)
        if (0 !== TT[wT]) return !0;
      return !1
    }
    NT.d(wT, {
      d: () => dT
    })
  },
  37431: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    const dT = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      yT = {
        ...dT,
        radius: 33,
        target: [0, 3.9, 0]
      },
      rT = {
        player: dT,
        store: yT,
        showcase: {
          ...yT,
          target: [0, 1.9, 0]
        }
      }
  },
  37422: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      g: () => oT
    });
    var dT = NT(1944),
      yT = NT(37431);

    function rT(TT) {
      var wT;
      return {
        ...yT.c.store,
        yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
      }
    }

    function xT(TT, wT) {
      TT instanceof Promise ? TT.then(wT).catch((TT => {
        console.error("Couldn't open the preview", TT)
      })) : wT(TT)
    }
    class YT {
      constructor(TT) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xT(TT, (TT => {
          this.closed ? TT.close() : (this.opened = TT, null !== this.size && TT.resize(this.size.width, this.size.height), null !== this.view && TT.show(this.view))
        }))
      }
      show(TT) {
        var wT;
        this.view = TT, null === (wT = this.opened) || void 0 === wT || wT.show(TT)
      }
      resize(TT, wT) {
        var NT;
        this.size = {
          width: TT,
          height: wT
        }, null === (NT = this.opened) || void 0 === NT || NT.resize(TT, wT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    class GT {
      constructor(TT) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(TT).then((TT => TT.ready)), xT(TT, (TT => {
          if (this.closed) TT.close();
          else {
            this.opened = TT, null !== this.size && TT.resize(...this.size);
            for (const [wT, NT] of this.cosmetics) TT.setCosmetic(wT, NT);
            null !== this.armour && TT.setArmour(this.armour), this.still && TT.setStill(!0), this.parked && TT.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var TT, wT;
        return null !== (TT = null === (wT = this.opened) || void 0 === wT ? void 0 : wT.isReady()) && void 0 !== TT && TT
      }
      setCosmetic(TT, wT) {
        var NT;
        this.cosmetics.set(TT, wT), null === (NT = this.opened) || void 0 === NT || NT.setCosmetic(TT, wT)
      }
      setNametag(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setNametag(TT)
      }
      playEmote(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.playEmote(TT)
      }
      setArmour(TT) {
        var wT;
        this.armour = TT, null === (wT = this.opened) || void 0 === wT || wT.setArmour(TT)
      }
      setParked(TT) {
        var wT;
        this.parked = TT, null === (wT = this.opened) || void 0 === wT || wT.setParked(TT)
      }
      setStill(TT) {
        var wT;
        this.still = TT, null === (wT = this.opened) || void 0 === wT || wT.setStill(TT)
      }
      setOrbit(TT) {
        var wT;
        null === (wT = this.opened) || void 0 === wT || wT.setOrbit(TT)
      }
      resetCamera() {
        var TT;
        null === (TT = this.opened) || void 0 === TT || TT.resetCamera()
      }
      async untilDrawn(TT) {
        var wT;
        await this.ready, await (null === (wT = this.opened) || void 0 === wT ? void 0 : wT.untilDrawn(TT))
      }
      resize() {
        for (var TT, wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        this.size = NT, null === (TT = this.opened) || void 0 === TT || TT.resize(...NT)
      }
      close() {
        var TT;
        this.closed = !0, null === (TT = this.opened) || void 0 === TT || TT.close(), this.opened = null
      }
    }
    const oT = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(TT) {
        this.host = TT
      }
      setDefaultHost(TT) {
        this.makeDefault = TT
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(TT) {
        return new YT(this.current().openMob(TT))
      }
      openPet(TT) {
        return new YT(this.current().openPet(TT))
      }
      openMobLineup(TT) {
        return new YT(this.current().openMobLineup(TT))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(TT, wT) {
        return new GT(this.current().openCharacter(TT, wT))
      }
    }
  },
  37413: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT.c,
      f: () => xT,
      j: () => dT.g
    });
    var dT = NT(37422);
    class yT {
      constructor(TT) {
        this.load = TT, this.loaded = null, this.loading = null
      }
      run(TT) {
        return null !== this.loaded ? TT(this.loaded) : (this.loading ??= this.load().then((TT => (this.loaded = TT, TT)), (TT => {
          throw this.loading = null, TT
        })), this.loading.then(TT))
      }
    }
    class rT {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(130), NT.e(301), NT.e(242), NT.e(154), NT.e(205), NT.e(103), NT.e(332), NT.e(121), NT.e(291)]).then((() => NT(42392))))), this.characterScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(196), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(266), NT.e(130), NT.e(301), NT.e(125), NT.e(242), NT.e(154), NT.e(205), NT.e(103), NT.e(332), NT.e(121), NT.e(203)]).then((() => NT(43332)))))
      }
      openMob(TT) {
        return this.mobScene.run((wT => wT.openMobPreview(TT)))
      }
      openPet(TT) {
        return this.mobScene.run((wT => wT.openPetPreview(TT)))
      }
      openMobLineup(TT) {
        return this.mobScene.run((wT => wT.openMobLineupPreview(TT)))
      }
      openCharacter(TT, wT) {
        return this.characterScene.run((NT => NT.openCharacterPreview(TT, wT)))
      }
    }

    function xT(TT) {
      return dT.g.openMobLineup(TT)
    }
    dT.g.setDefaultHost((() => new rT))
  },
  39583: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => DT,
      f: () => mT,
      g: () => RT,
      j: () => BT,
      l: () => WT,
      p: () => MT,
      s: () => ST,
      u: () => AT,
      y: () => FT
    });
    var dT = NT(6667);
    const yT = 30,
      rT = 4;
    let xT = 0,
      YT = [],
      GT = !1,
      oT = !1,
      VT = Number.NEGATIVE_INFINITY,
      hT = [];

    function mT() {
      0 === xT && (GT = !1, oT = !1), xT++;
      let TT = !1;
      return () => {
        TT || (TT = !0, xT--)
      }
    }

    function WT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yT;
      xT + YT.length === 0 && (GT = !1);
      const wT = {
        fps: TT
      };
      return YT.push(wT), () => {
        const TT = YT.indexOf(wT);
        TT >= 0 && YT.splice(TT, 1)
      }
    }

    function BT(TT) {
      TT && (oT = !0)
    }

    function FT() {
      return oT
    }

    function RT(TT) {
      GT = TT
    }

    function ST() {
      return xT > 0
    }

    function AT(TT) {
      return (0, dT.c)(TT), !(xT + YT.length > 0 && (GT || TT - VT < 1e3 / Math.min(xT > 0 ? yT : 1 / 0, ...YT.map((TT => TT.fps))) - rT)) && (VT = TT, !0)
    }

    function DT(TT) {
      return hT.push(TT), () => {
        hT = hT.filter((wT => wT !== TT))
      }
    }

    function MT() {
      if (0 === hT.length) return;
      const TT = hT;
      hT = [];
      for (const NT of TT) try {
        NT()
      } catch (wT) {
        console.warn("[bloxd-previews] an after-draw callback threw", wT)
      }
    }
  },
  39611: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    const dT = {
      wait: function(TT) {
        return new Promise((wT => {
          setTimeout(wT, TT)
        }))
      },
      stallMs: 2e4
    };
    class yT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dT;
        this.url = TT, this.options = wT, this.timing = NT, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = TT
      }
      ready() {
        if (null === this.fetched) {
          const TT = new AbortController;
          this.fetchAbort = TT, this.fetched = this.fetchWithRetries(TT.signal).then((wT => (this.fetchAbort === TT && (this.fetchAbort = null), wT)))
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
      async fetchWithRetries(TT) {
        for (let wT = 0;; wT++) {
          const NT = new URL(this.url);
          if (wT > 0 && NT.searchParams.set("cache-bust", `${Date.now()}-${wT}`), await this.fetchWhole(NT, TT)) return this.scriptUrl = NT, !0;
          if (wT >= 3 || TT.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** wT), TT.aborted) return !1
        }
      }
      async fetchWhole(TT, wT) {
        const NT = new AbortController;
        let dT;
        const yT = () => {
            clearTimeout(dT), dT = setTimeout((() => {
              NT.abort()
            }), this.timing.stallMs)
          },
          rT = () => {
            NT.abort()
          };
        wT.addEventListener("abort", rT, {
          once: !0
        }), yT();
        try {
          var xT;
          const wT = await fetch(TT, {
            signal: NT.signal
          });
          if (!wT.ok) return !1;
          const dT = null === (xT = wT.body) || void 0 === xT ? void 0 : xT.getReader();
          if (!dT) return !1;
          for (;;) {
            const {
              done: TT
            } = await dT.read();
            if (TT) return !0;
            yT()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dT), wT.removeEventListener("abort", rT)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);