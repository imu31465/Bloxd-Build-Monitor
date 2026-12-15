export const id = 289;
export const ids = [289];
export const modules = {
  41208: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => qD,
      h: () => ID,
      j: () => CD
    });
    var kD = FD(41196),
      sD = FD(6220),
      UD = FD(41215),
      xD = FD(6234);
    const dD = new(FD(41221).b)(new URL(FD.p + FD.u(44), FD.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var uD = FD(1104),
      pD = FD(105);
    const zD = 3e4,
      jD = 1e4;
    let tD = null,
      eD = !1,
      yD = 0;
    const hD = new Map;
    const rD = !1;

    function GD() {
      return !eD && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, pD.isWebKit)()
    }

    function BD(DD) {
      var JD;
      eD || console.warn(`[loading-character] pictures are taken on the page, as their worker ${DD}`), eD = !0, null === (JD = tD) || void 0 === JD || JD.then((DD => {
        DD.terminate()
      }), (() => {})), tD = null;
      for (const FD of hD.values()) FD("failed");
      hD.clear()
    }

    function LD() {
      return tD ??= (async () => {
        const DD = await async function() {
          return await dD.ready(), dD.start()
        }(), JD = new Promise(((JD, FD) => {
          DD.onmessage = FD => {
            var kD;
            let {
              data: sD
            } = FD;
            "started" !== sD.type ? "failed" !== sD.type ? (null === (kD = hD.get(sD.id)) || void 0 === kD || kD(sD.url), hD.delete(sD.id)) : BD(`failed a picture (${sD.message})`) : JD(DD)
          }, DD.onerror = DD => {
            DD.preventDefault();
            const JD = DD.message || "its script did not load or run";
            BD(`stopped (${JD})`), FD(new Error(JD))
          }
        }));
        return (0, uD.i)(JD, zD, `did not start in ${zD/1e3} s`).catch((JD => {
          throw DD.terminate(), JD
        }))
      })(), tD
    }
    const SD = 480,
      fD = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function nD(DD, JD) {
      try {
        performance.measure(DD, {
          start: JD,
          end: performance.now()
        })
      } catch {}
    }

    function qD(DD) {
      const JD = Math.min(DD.width, Math.round(DD.height * sD.e));
      return {
        canvas: DD,
        x: Math.round((DD.width - JD) / 2),
        width: JD,
        y: 0,
        height: DD.height
      }
    }

    function ID(DD, JD, FD, sD) {
      return new Promise((UD => {
        let dD = !1;
        const zD = sD => {
          (0, kD.d)((() => {
            if (!JD() || !DD.isConnected) return void UD();
            const kD = qD(DD),
              tD = cD(kD);
            if (null === tD) return void UD();
            if ("ej" === FD.wanted(tD.height)) return FD.ej(), void UD();
            const SD = (0, xD.m)(),
              ID = () => {
                sD > 1 && JD() ? zD(sD - 1) : UD()
              },
              ZD = DD => {
                const JD = performance.now();
                FD.taken(DD, tD.height, SD), nD(fD.keep, JD)
              },
              VD = performance.now(),
              bD = !dD && rD && GD() ? function(DD, JD) {
                const {
                  canvas: FD,
                  x: kD,
                  width: sD
                } = DD;
                try {
                  if ((0, pD.isBlink)()) {
                    const DD = {
                      resizeWidth: JD.width,
                      resizeHeight: JD.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(FD, kD, 0, sD, FD.height, DD).then((DD => ({
                      bitmap: DD,
                      crop: {
                        x: 0,
                        width: DD.width
                      }
                    })))
                  }
                  return createImageBitmap(FD).then((DD => ({
                    bitmap: DD,
                    crop: {
                      x: kD,
                      width: sD
                    }
                  })))
                } catch {
                  return null
                }
              }(kD, tD) : null;
            if (null === bD) {
              const DD = CD(kD);
              return nD(fD.page, VD), null === DD ? void ID() : (ZD(DD), void UD())
            }
            nD(fD.snapshot, VD);
            (async () => {
              let DD;
              try {
                DD = await bD
              } catch {
                return dD = !0, void ID()
              }
              const JD = await async function(DD, JD, FD, kD) {
                let sD = null;
                if (!eD) try {
                  sD = await LD()
                } catch (zD) {
                  BD(`did not start (${String(zD)})`)
                }
                if (null === sD || eD) return DD.close(), "failed";
                const UD = ++yD,
                  xD = new Promise((DD => {
                    hD.set(UD, DD)
                  })),
                  dD = {
                    type: "picture",
                    id: UD,
                    bitmap: DD,
                    crop: JD,
                    width: FD,
                    height: kD
                  };
                try {
                  sD.postMessage(dD, [DD])
                } catch (zD) {
                  return hD.delete(UD), DD.close(), BD(`refused a picture (${String(zD)})`), "failed"
                }
                const pD = `did not answer in ${jD/1e3} s`;
                return (0, uD.i)(xD, jD, pD).catch((() => (BD(pD), "failed")))
              }(DD.bitmap, DD.crop, tD.width, tD.height).catch((() => "failed"));
              nD(fD.worker, VD), null !== JD && "failed" !== JD ? (ZD(JD), UD()) : ID()
            })()
          }))
        };
        zD(sD)
      }))
    }

    function cD(DD) {
      let {
        width: JD,
        height: FD
      } = DD;
      if (JD <= 0 || FD <= 0) return null;
      const kD = Math.min(1, SD / FD);
      return {
        width: Math.max(1, Math.round(JD * kD)),
        height: Math.max(1, Math.round(FD * kD))
      }
    }

    function CD(DD) {
      const JD = cD(DD);
      if (null === JD) return null;
      const {
        canvas: FD,
        x: kD,
        width: sD,
        y: xD,
        height: dD
      } = DD, uD = document.createElement("canvas");
      uD.width = JD.width, uD.height = JD.height;
      const pD = uD.getContext("2d", {
        willReadFrequently: !0
      });
      return pD ? (pD.drawImage(FD, kD, xD, sD, dD, 0, 0, uD.width, uD.height), (0, UD.b)(pD.getImageData(0, 0, uD.width, uD.height).data) ? uD.toDataURL("image/webp", .85) : null) : null
    }
  },
  41215: (DD, JD, FD) => {
    function kD(DD) {
      for (let JD = 3; JD < DD.length; JD += 4)
        if (0 !== DD[JD]) return !0;
      return !1
    }
    FD.d(JD, {
      b: () => kD
    })
  },
  38869: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      i: () => pD
    });
    var kD = FD(1984),
      sD = FD(4706);

    function UD(DD) {
      var JD;
      return {
        ...sD.c.store,
        yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
      }
    }

    function xD(DD, JD) {
      DD instanceof Promise ? DD.then(JD).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : JD(DD)
    }
    class dD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var JD;
        this.view = DD, null === (JD = this.opened) || void 0 === JD || JD.show(DD)
      }
      resize(DD, JD) {
        var FD;
        this.size = {
          width: DD,
          height: JD
        }, null === (FD = this.opened) || void 0 === FD || FD.resize(DD, JD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class uD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), xD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [JD, FD] of this.cosmetics) DD.setCosmetic(JD, FD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, JD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, JD) {
        var FD;
        this.cosmetics.set(DD, JD), null === (FD = this.opened) || void 0 === FD || FD.setCosmetic(DD, JD)
      }
      setNametag(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setNametag(DD)
      }
      playEmote(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.playEmote(DD)
      }
      setArmour(DD) {
        var JD;
        this.armour = DD, null === (JD = this.opened) || void 0 === JD || JD.setArmour(DD)
      }
      setParked(DD) {
        var JD;
        this.parked = DD, null === (JD = this.opened) || void 0 === JD || JD.setParked(DD)
      }
      setStill(DD) {
        var JD;
        this.still = DD, null === (JD = this.opened) || void 0 === JD || JD.setStill(DD)
      }
      setOrbit(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setZoom(DD)
      }
      async untilDrawn(DD) {
        var JD;
        await this.ready, await (null === (JD = this.opened) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
      }
      drawWaitState() {
        var DD, JD, FD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (JD = (FD = this.opened).drawWaitState) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, JD, FD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD || null === (FD = JD.cantDraw) || void 0 === FD ? void 0 : FD.call(JD)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const pD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(DD) {
        return new dD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new dD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new dD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(DD, JD) {
        return new uD(this.current().openCharacter(DD, JD))
      }
    }
  },
  38865: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD.e,
      g: () => xD,
      j: () => kD.i
    });
    var kD = FD(38869);
    class sD {
      constructor(DD) {
        this.load = DD, this.loaded = null, this.loading = null
      }
      run(DD) {
        return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
          throw this.loading = null, DD
        })), this.loading.then(DD))
      }
    }
    class UD {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(358), FD.e(214), FD.e(106), FD.e(357), FD.e(124), FD.e(311)]).then((() => FD(44802))))), this.characterScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(206), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(319), FD.e(127), FD.e(257), FD.e(164), FD.e(358), FD.e(214), FD.e(106), FD.e(357), FD.e(124), FD.e(213)]).then((() => FD(45759)))))
      }
      openMob(DD) {
        return this.mobScene.run((JD => JD.openMobPreview(DD)))
      }
      openPet(DD) {
        return this.mobScene.run((JD => JD.openPetPreview(DD)))
      }
      openMobLineup(DD) {
        return this.mobScene.run((JD => JD.openMobLineupPreview(DD)))
      }
      openCharacter(DD, JD) {
        return this.characterScene.run((FD => FD.openCharacterPreview(DD, JD)))
      }
    }

    function xD(DD) {
      return kD.i.openMobLineup(DD)
    }
    kD.i.setDefaultHost((() => new UD))
  },
  41196: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => BD,
      B: () => hD,
      d: () => LD,
      g: () => tD,
      j: () => rD,
      n: () => yD,
      r: () => eD,
      v: () => SD,
      x: () => GD
    });
    var kD = FD(6908);
    const sD = 30,
      UD = 4;
    let xD = 0,
      dD = [],
      uD = !1,
      pD = !1,
      zD = Number.NEGATIVE_INFINITY,
      jD = [];

    function tD() {
      0 === xD && (uD = !1, pD = !1), xD++;
      let DD = !1;
      return () => {
        DD || (DD = !0, xD--)
      }
    }

    function eD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
      xD + dD.length === 0 && (uD = !1);
      const JD = {
        fps: DD
      };
      return dD.push(JD), () => {
        const DD = dD.indexOf(JD);
        DD >= 0 && dD.splice(DD, 1)
      }
    }

    function yD(DD) {
      DD && (pD = !0)
    }

    function hD() {
      return pD
    }

    function rD(DD) {
      uD = DD
    }

    function GD() {
      return xD > 0
    }

    function BD(DD) {
      return (0, kD.d)(DD), !(xD + dD.length > 0 && (uD || DD - zD < 1e3 / Math.min(xD > 0 ? sD : 1 / 0, ...dD.map((DD => DD.fps))) - UD)) && (zD = DD, !0)
    }

    function LD(DD) {
      return jD.push(DD), () => {
        jD = jD.filter((JD => JD !== DD))
      }
    }

    function SD() {
      if (0 === jD.length) return;
      const DD = jD;
      jD = [];
      for (const FD of DD) try {
        FD()
      } catch (JD) {
        console.warn("[bloxd-previews] an after-draw callback threw", JD)
      }
    }
  },
  41221: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    const kD = {
      wait: function(DD) {
        return new Promise((JD => {
          setTimeout(JD, DD)
        }))
      },
      stallMs: 2e4
    };
    class sD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD;
        this.url = DD, this.options = JD, this.timing = FD, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = DD
      }
      ready() {
        if (null === this.fetched) {
          const DD = new AbortController;
          this.fetchAbort = DD, this.fetched = this.fetchWithRetries(DD.signal).then((JD => (this.fetchAbort === DD && (this.fetchAbort = null), JD)))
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
      async fetchWithRetries(DD) {
        for (let JD = 0;; JD++) {
          const FD = new URL(this.url);
          if (JD > 0 && FD.searchParams.set("cache-bust", `${Date.now()}-${JD}`), await this.fetchWhole(FD, DD)) return this.scriptUrl = FD, !0;
          if (JD >= 3 || DD.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JD), DD.aborted) return !1
        }
      }
      async fetchWhole(DD, JD) {
        const FD = new AbortController;
        let kD;
        const sD = () => {
            clearTimeout(kD), kD = setTimeout((() => {
              FD.abort()
            }), this.timing.stallMs)
          },
          UD = () => {
            FD.abort()
          };
        JD.addEventListener("abort", UD, {
          once: !0
        }), sD();
        try {
          var xD;
          const JD = await fetch(DD, {
            signal: FD.signal
          });
          if (!JD.ok) return !1;
          const kD = null === (xD = JD.body) || void 0 === xD ? void 0 : xD.getReader();
          if (!kD) return !1;
          for (;;) {
            const {
              done: DD
            } = await kD.read();
            if (DD) return !0;
            sD()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kD), JD.removeEventListener("abort", UD)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);