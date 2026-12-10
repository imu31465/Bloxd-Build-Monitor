export const id = 254;
export const ids = [254];
export const modules = {
  39736: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => iN,
      f: () => wN,
      h: () => bN,
      i: () => ZN
    });
    var tN = eN(39726),
      ON = eN(5949),
      VN = eN(39742),
      uN = eN(5967);
    const KN = new(eN(39745).c)(new URL(eN.p + eN.u(43), eN.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var HN = eN(1211),
      FN = eN(125);
    const fN = 3e4,
      rN = 1e4;
    let dN = null,
      LN = !1,
      BN = 0;
    const jN = new Map;
    const TN = !1;

    function hN() {
      return !LN && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, FN.isWebKit)()
    }

    function RN(NN) {
      var nN;
      LN || console.warn(`[loading-character] pictures are taken on the page, as their worker ${NN}`), LN = !0, null === (nN = dN) || void 0 === nN || nN.then((NN => {
        NN.terminate()
      }), (() => {})), dN = null;
      for (const eN of jN.values()) eN("failed");
      jN.clear()
    }

    function XN() {
      return dN ??= (async () => {
        const NN = await async function() {
          return await KN.ready(), KN.start()
        }(), nN = new Promise(((nN, eN) => {
          NN.onmessage = eN => {
            var tN;
            let {
              data: ON
            } = eN;
            "started" !== ON.type ? "failed" !== ON.type ? (null === (tN = jN.get(ON.id)) || void 0 === tN || tN(ON.url), jN.delete(ON.id)) : RN(`failed a picture (${ON.message})`) : nN(NN)
          }, NN.onerror = NN => {
            NN.preventDefault();
            const nN = NN.message || "its script did not load or run";
            RN(`stopped (${nN})`), eN(new Error(nN))
          }
        }));
        return (0, HN.k)(nN, fN, `did not start in ${fN/1e3} s`).catch((nN => {
          throw NN.terminate(), nN
        }))
      })(), dN
    }
    const YN = 480,
      gN = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function JN(NN, nN) {
      try {
        performance.measure(NN, {
          start: nN,
          end: performance.now()
        })
      } catch {}
    }

    function iN(NN) {
      const nN = Math.min(NN.width, Math.round(NN.height * ON.e));
      return {
        canvas: NN,
        x: Math.round((NN.width - nN) / 2),
        width: nN,
        y: 0,
        height: NN.height
      }
    }

    function wN(NN, nN, eN, ON) {
      return new Promise((VN => {
        let KN = !1;
        const fN = ON => {
          (0, tN.b)((() => {
            if (!nN() || !NN.isConnected) return void VN();
            const tN = iN(NN),
              dN = ZN(tN);
            if (null === dN) return void VN();
            if ("jr" === eN.wanted(dN.height)) return eN.jr(), void VN();
            const YN = (0, uN.o)(),
              wN = () => {
                ON > 1 && nN() ? fN(ON - 1) : VN()
              },
              GN = NN => {
                const nN = performance.now();
                eN.taken(NN, dN.height, YN), JN(gN.keep, nN)
              },
              sN = performance.now(),
              cN = !KN && TN && hN() ? function(NN, nN) {
                const {
                  canvas: eN,
                  x: tN,
                  width: ON
                } = NN;
                try {
                  if ((0, FN.isBlink)()) {
                    const NN = {
                      resizeWidth: nN.width,
                      resizeHeight: nN.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(eN, tN, 0, ON, eN.height, NN).then((NN => ({
                      bitmap: NN,
                      crop: {
                        x: 0,
                        width: NN.width
                      }
                    })))
                  }
                  return createImageBitmap(eN).then((NN => ({
                    bitmap: NN,
                    crop: {
                      x: tN,
                      width: ON
                    }
                  })))
                } catch {
                  return null
                }
              }(tN, dN) : null;
            if (null === cN) {
              const NN = bN(tN);
              return JN(gN.page, sN), null === NN ? void wN() : (GN(NN), void VN())
            }
            JN(gN.snapshot, sN);
            (async () => {
              let NN;
              try {
                NN = await cN
              } catch {
                return KN = !0, void wN()
              }
              const nN = await async function(NN, nN, eN, tN) {
                let ON = null;
                if (!LN) try {
                  ON = await XN()
                } catch (fN) {
                  RN(`did not start (${String(fN)})`)
                }
                if (null === ON || LN) return NN.close(), "failed";
                const VN = ++BN,
                  uN = new Promise((NN => {
                    jN.set(VN, NN)
                  })),
                  KN = {
                    type: "picture",
                    id: VN,
                    bitmap: NN,
                    crop: nN,
                    width: eN,
                    height: tN
                  };
                try {
                  ON.postMessage(KN, [NN])
                } catch (fN) {
                  return jN.delete(VN), NN.close(), RN(`refused a picture (${String(fN)})`), "failed"
                }
                const FN = `did not answer in ${rN/1e3} s`;
                return (0, HN.k)(uN, rN, FN).catch((() => (RN(FN), "failed")))
              }(NN.bitmap, NN.crop, dN.width, dN.height).catch((() => "failed"));
              JN(gN.worker, sN), null !== nN && "failed" !== nN ? (GN(nN), VN()) : wN()
            })()
          }))
        };
        fN(ON)
      }))
    }

    function ZN(NN) {
      let {
        width: nN,
        height: eN
      } = NN;
      if (nN <= 0 || eN <= 0) return null;
      const tN = Math.min(1, YN / eN);
      return {
        width: Math.max(1, Math.round(nN * tN)),
        height: Math.max(1, Math.round(eN * tN))
      }
    }

    function bN(NN) {
      const nN = ZN(NN);
      if (null === nN) return null;
      const {
        canvas: eN,
        x: tN,
        width: ON,
        y: uN,
        height: KN
      } = NN, HN = document.createElement("canvas");
      HN.width = nN.width, HN.height = nN.height;
      const FN = HN.getContext("2d", {
        willReadFrequently: !0
      });
      return FN ? (FN.drawImage(eN, tN, uN, ON, KN, 0, 0, HN.width, HN.height), (0, VN.d)(FN.getImageData(0, 0, HN.width, HN.height).data) ? HN.toDataURL("image/webp", .85) : null) : null
    }
  },
  39742: (NN, nN, eN) => {
    function tN(NN) {
      for (let nN = 3; nN < NN.length; nN += 4)
        if (0 !== NN[nN]) return !0;
      return !1
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  37495: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    const tN = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ON = {
        ...tN,
        radius: 33,
        target: [0, 3.9, 0]
      },
      VN = {
        player: tN,
        store: ON,
        showcase: {
          ...ON,
          target: [0, 1.9, 0]
        }
      }
  },
  37491: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => FN
    });
    var tN = eN(1918),
      ON = eN(37495);

    function VN(NN) {
      var nN;
      return {
        ...ON.e.store,
        yaw: ON.e.store.yaw + (null !== (nN = tN.c[NN].previewYaw) && void 0 !== nN ? nN : 0)
      }
    }

    function uN(NN, nN) {
      NN instanceof Promise ? NN.then(nN).catch((NN => {
        console.error("Couldn't open the preview", NN)
      })) : nN(NN)
    }
    class KN {
      constructor(NN) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uN(NN, (NN => {
          this.closed ? NN.close() : (this.opened = NN, null !== this.size && NN.resize(this.size.width, this.size.height), null !== this.view && NN.show(this.view))
        }))
      }
      show(NN) {
        var nN;
        this.view = NN, null === (nN = this.opened) || void 0 === nN || nN.show(NN)
      }
      resize(NN, nN) {
        var eN;
        this.size = {
          width: NN,
          height: nN
        }, null === (eN = this.opened) || void 0 === eN || eN.resize(NN, nN)
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.opened) || void 0 === NN || NN.close(), this.opened = null
      }
    }
    class HN {
      constructor(NN) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(NN).then((NN => NN.ready)), uN(NN, (NN => {
          if (this.closed) NN.close();
          else {
            this.opened = NN, null !== this.size && NN.resize(...this.size);
            for (const [nN, eN] of this.cosmetics) NN.setCosmetic(nN, eN);
            null !== this.armour && NN.setArmour(this.armour), this.still && NN.setStill(!0), this.parked && NN.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var NN, nN;
        return null !== (NN = null === (nN = this.opened) || void 0 === nN ? void 0 : nN.isReady()) && void 0 !== NN && NN
      }
      setCosmetic(NN, nN) {
        var eN;
        this.cosmetics.set(NN, nN), null === (eN = this.opened) || void 0 === eN || eN.setCosmetic(NN, nN)
      }
      setNametag(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.setNametag(NN)
      }
      playEmote(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.playEmote(NN)
      }
      setArmour(NN) {
        var nN;
        this.armour = NN, null === (nN = this.opened) || void 0 === nN || nN.setArmour(NN)
      }
      setParked(NN) {
        var nN;
        this.parked = NN, null === (nN = this.opened) || void 0 === nN || nN.setParked(NN)
      }
      setStill(NN) {
        var nN;
        this.still = NN, null === (nN = this.opened) || void 0 === nN || nN.setStill(NN)
      }
      setOrbit(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.setOrbit(NN)
      }
      resetCamera() {
        var NN;
        null === (NN = this.opened) || void 0 === NN || NN.resetCamera()
      }
      async untilDrawn(NN) {
        var nN;
        await this.ready, await (null === (nN = this.opened) || void 0 === nN ? void 0 : nN.untilDrawn(NN))
      }
      resize() {
        for (var NN, nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        this.size = eN, null === (NN = this.opened) || void 0 === NN || NN.resize(...eN)
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.opened) || void 0 === NN || NN.close(), this.opened = null
      }
    }
    const FN = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(NN) {
        this.host = NN
      }
      setDefaultHost(NN) {
        this.makeDefault = NN
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(NN) {
        return new KN(this.current().openMob(NN))
      }
      openPet(NN) {
        return new KN(this.current().openPet(NN))
      }
      openMobLineup(NN) {
        return new KN(this.current().openMobLineup(NN))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(NN, nN) {
        return new HN(this.current().openCharacter(NN, nN))
      }
    }
  },
  37488: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN.d,
      c: () => uN,
      g: () => tN.f
    });
    var tN = eN(37491);
    class ON {
      constructor(NN) {
        this.load = NN, this.loaded = null, this.loading = null
      }
      run(NN) {
        return null !== this.loaded ? NN(this.loaded) : (this.loading ??= this.load().then((NN => (this.loaded = NN, NN)), (NN => {
          throw this.loading = null, NN
        })), this.loading.then(NN))
      }
    }
    class VN {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ON((() => Promise.all([eN.e(94), eN.e(127), eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(98), eN.e(95), eN.e(99), eN.e(326), eN.e(96), eN.e(97), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(325), eN.e(354), eN.e(301), eN.e(316), eN.e(331), eN.e(334), eN.e(101), eN.e(289), eN.e(292), eN.e(125), eN.e(229), eN.e(146), eN.e(100), eN.e(191)]).then((() => eN(45799))))), this.characterScene = new ON((() => Promise.all([eN.e(94), eN.e(127), eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(98), eN.e(95), eN.e(99), eN.e(326), eN.e(96), eN.e(97), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(180), eN.e(325), eN.e(354), eN.e(301), eN.e(316), eN.e(331), eN.e(334), eN.e(101), eN.e(251), eN.e(289), eN.e(292), eN.e(280), eN.e(125), eN.e(229), eN.e(146), eN.e(100), eN.e(317), eN.e(190)]).then((() => eN(45903)))))
      }
      openMob(NN) {
        return this.mobScene.run((nN => nN.openMobPreview(NN)))
      }
      openPet(NN) {
        return this.mobScene.run((nN => nN.openPetPreview(NN)))
      }
      openMobLineup(NN) {
        return this.mobScene.run((nN => nN.openMobLineupPreview(NN)))
      }
      openCharacter(NN, nN) {
        return this.characterScene.run((eN => eN.openCharacterPreview(NN, nN)))
      }
    }

    function uN(NN) {
      return tN.f.openMobLineup(NN)
    }
    tN.f.setDefaultHost((() => new VN))
  },
  39726: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => RN,
      d: () => rN,
      f: () => jN,
      j: () => LN,
      m: () => dN,
      n: () => XN,
      o: () => TN,
      q: () => hN,
      t: () => BN
    });
    const tN = 30,
      ON = 4;
    let VN = 0,
      uN = [],
      KN = !1,
      HN = !1,
      FN = Number.NEGATIVE_INFINITY,
      fN = [];

    function rN() {
      0 === VN && (KN = !1, HN = !1), VN++;
      let NN = !1;
      return () => {
        NN || (NN = !0, VN--)
      }
    }

    function dN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tN;
      VN + uN.length === 0 && (KN = !1);
      const nN = {
        fps: NN
      };
      return uN.push(nN), () => {
        const NN = uN.indexOf(nN);
        NN >= 0 && uN.splice(NN, 1)
      }
    }

    function LN(NN) {
      NN && (HN = !0)
    }

    function BN() {
      return HN
    }

    function jN(NN) {
      KN = NN
    }

    function TN() {
      return VN > 0
    }

    function hN(NN) {
      return !(VN + uN.length > 0 && (KN || NN - FN < 1e3 / Math.min(VN > 0 ? tN : 1 / 0, ...uN.map((NN => NN.fps))) - ON)) && (FN = NN, !0)
    }

    function RN(NN) {
      return fN.push(NN), () => {
        fN = fN.filter((nN => nN !== NN))
      }
    }

    function XN() {
      if (0 === fN.length) return;
      const NN = fN;
      fN = [];
      for (const eN of NN) try {
        eN()
      } catch (nN) {
        console.warn("[bloxd-previews] an after-draw callback threw", nN)
      }
    }
  },
  39745: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    const tN = {
      wait: function(NN) {
        return new Promise((nN => {
          setTimeout(nN, NN)
        }))
      },
      stallMs: 2e4
    };
    class ON {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN;
        this.url = NN, this.options = nN, this.timing = eN, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = NN
      }
      ready() {
        if (null === this.fetched) {
          const NN = new AbortController;
          this.fetchAbort = NN, this.fetched = this.fetchWithRetries(NN.signal).then((nN => (this.fetchAbort === NN && (this.fetchAbort = null), nN)))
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
      async fetchWithRetries(NN) {
        for (let nN = 0;; nN++) {
          const eN = new URL(this.url);
          if (nN > 0 && eN.searchParams.set("cache-bust", `${Date.now()}-${nN}`), await this.fetchWhole(eN, NN)) return this.scriptUrl = eN, !0;
          if (nN >= 3 || NN.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** nN), NN.aborted) return !1
        }
      }
      async fetchWhole(NN, nN) {
        const eN = new AbortController;
        let tN;
        const ON = () => {
            clearTimeout(tN), tN = setTimeout((() => {
              eN.abort()
            }), this.timing.stallMs)
          },
          VN = () => {
            eN.abort()
          };
        nN.addEventListener("abort", VN, {
          once: !0
        }), ON();
        try {
          var uN;
          const nN = await fetch(NN, {
            signal: eN.signal
          });
          if (!nN.ok) return !1;
          const tN = null === (uN = nN.body) || void 0 === uN ? void 0 : uN.getReader();
          if (!tN) return !1;
          for (;;) {
            const {
              done: NN
            } = await tN.read();
            if (NN) return !0;
            ON()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tN), nN.removeEventListener("abort", VN)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);