export const id = 294;
export const ids = [294];
export const modules = {
  41613: (II, JI, iI) => {
    iI.d(JI, {
      c: () => yI,
      d: () => cI,
      f: () => CI
    });
    var pI = iI(41604),
      rI = iI(6500),
      mI = iI(41619),
      EI = iI(6513);
    const gI = new(iI(41625).d)(new URL(iI.p + iI.u(44), iI.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var wI = iI(1169),
      MI = iI(114);
    const uI = 3e4,
      xI = 1e4;
    let kI = null,
      eI = !1,
      PI = 0;
    const DI = new Map;
    const LI = !1;

    function XI() {
      return !eI && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, MI.isWebKit)()
    }

    function HI(II) {
      var JI;
      eI || console.warn(`[loading-character] pictures are taken on the page, as their worker ${II}`), eI = !0, null === (JI = kI) || void 0 === JI || JI.then((II => {
        II.terminate()
      }), (() => {})), kI = null;
      for (const iI of DI.values()) iI("failed");
      DI.clear()
    }

    function qI() {
      return kI ??= (async () => {
        const II = await async function() {
          return await gI.ready(), gI.start()
        }(), JI = new Promise(((JI, iI) => {
          II.onmessage = iI => {
            var pI;
            let {
              data: rI
            } = iI;
            "started" !== rI.type ? "failed" !== rI.type ? (null === (pI = DI.get(rI.id)) || void 0 === pI || pI(rI.url), DI.delete(rI.id)) : HI(`failed a picture (${rI.message})`) : JI(II)
          }, II.onerror = II => {
            II.preventDefault();
            const JI = II.message || "its script did not load or run";
            HI(`stopped (${JI})`), iI(new Error(JI))
          }
        }));
        return (0, wI.i)(JI, uI, `did not start in ${uI/1e3} s`).catch((JI => {
          throw II.terminate(), JI
        }))
      })(), kI
    }
    const hI = 480,
      ZI = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function KI(II, JI) {
      try {
        performance.measure(II, {
          start: JI,
          end: performance.now()
        })
      } catch {}
    }

    function yI(II) {
      const JI = Math.min(II.width, Math.round(II.height * rI.g));
      return {
        canvas: II,
        x: Math.round((II.width - JI) / 2),
        width: JI,
        y: 0,
        height: II.height
      }
    }

    function cI(II, JI, iI, rI) {
      return new Promise((mI => {
        let gI = !1;
        const uI = rI => {
          (0, pI.e)((() => {
            if (!JI() || !II.isConnected) return void mI();
            const pI = yI(II),
              kI = nI(pI);
            if (null === kI) return void mI();
            if ("Px" === iI.wanted(kI.height)) return iI.Px(), void mI();
            const hI = (0, EI.k)(),
              cI = () => {
                rI > 1 && JI() ? uI(rI - 1) : mI()
              },
              FI = II => {
                const JI = performance.now();
                iI.taken(II, kI.height, hI), KI(ZI.keep, JI)
              },
              NI = performance.now(),
              AI = !gI && LI && XI() ? function(II, JI) {
                const {
                  canvas: iI,
                  x: pI,
                  width: rI
                } = II;
                try {
                  if ((0, MI.isBlink)()) {
                    const II = {
                      resizeWidth: JI.width,
                      resizeHeight: JI.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(iI, pI, 0, rI, iI.height, II).then((II => ({
                      bitmap: II,
                      crop: {
                        x: 0,
                        width: II.width
                      }
                    })))
                  }
                  return createImageBitmap(iI).then((II => ({
                    bitmap: II,
                    crop: {
                      x: pI,
                      width: rI
                    }
                  })))
                } catch {
                  return null
                }
              }(pI, kI) : null;
            if (null === AI) {
              const II = CI(pI);
              return KI(ZI.page, NI), null === II ? void cI() : (FI(II), void mI())
            }
            KI(ZI.snapshot, NI);
            (async () => {
              let II;
              try {
                II = await AI
              } catch {
                return gI = !0, void cI()
              }
              const JI = await async function(II, JI, iI, pI) {
                let rI = null;
                if (!eI) try {
                  rI = await qI()
                } catch (uI) {
                  HI(`did not start (${String(uI)})`)
                }
                if (null === rI || eI) return II.close(), "failed";
                const mI = ++PI,
                  EI = new Promise((II => {
                    DI.set(mI, II)
                  })),
                  gI = {
                    type: "picture",
                    id: mI,
                    bitmap: II,
                    crop: JI,
                    width: iI,
                    height: pI
                  };
                try {
                  rI.postMessage(gI, [II])
                } catch (uI) {
                  return DI.delete(mI), II.close(), HI(`refused a picture (${String(uI)})`), "failed"
                }
                const MI = `did not answer in ${xI/1e3} s`;
                return (0, wI.i)(EI, xI, MI).catch((() => (HI(MI), "failed")))
              }(II.bitmap, II.crop, kI.width, kI.height).catch((() => "failed"));
              KI(ZI.worker, NI), null !== JI && "failed" !== JI ? (FI(JI), mI()) : cI()
            })()
          }))
        };
        uI(rI)
      }))
    }

    function nI(II) {
      let {
        width: JI,
        height: iI
      } = II;
      if (JI <= 0 || iI <= 0) return null;
      const pI = Math.min(1, hI / iI);
      return {
        width: Math.max(1, Math.round(JI * pI)),
        height: Math.max(1, Math.round(iI * pI))
      }
    }

    function CI(II) {
      const JI = nI(II);
      if (null === JI) return null;
      const {
        canvas: iI,
        x: pI,
        width: rI,
        y: EI,
        height: gI
      } = II, wI = document.createElement("canvas");
      wI.width = JI.width, wI.height = JI.height;
      const MI = wI.getContext("2d", {
        willReadFrequently: !0
      });
      return MI ? (MI.drawImage(iI, pI, EI, rI, gI, 0, 0, wI.width, wI.height), (0, mI.e)(MI.getImageData(0, 0, wI.width, wI.height).data) ? wI.toDataURL("image/webp", .85) : null) : null
    }
  },
  41619: (II, JI, iI) => {
    function pI(II) {
      for (let JI = 3; JI < II.length; JI += 4)
        if (0 !== II[JI]) return !0;
      return !1
    }
    iI.d(JI, {
      e: () => pI
    })
  },
  39205: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      f: () => uI
    });
    var pI = iI(2129),
      rI = iI(4984),
      mI = iI(5007);

    function EI(II) {
      var JI;
      return {
        ...rI.e.store,
        yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
      }
    }

    function gI(II, JI) {
      II instanceof Promise ? II.then(JI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : JI(II)
    }
    class wI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var JI;
        this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
      }
      resize(II, JI) {
        var iI;
        this.size = {
          width: II,
          height: JI
        }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class MI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, JI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, JI) {
        var iI;
        this.cosmetics.set(II, JI), null === (iI = this.opened) || void 0 === iI || iI.setCosmetic(II, JI)
      }
      setNametag(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setNametag(II)
      }
      playEmote(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.playEmote(II)
      }
      setArmour(II) {
        var JI;
        this.armour = II, null === (JI = this.opened) || void 0 === JI || JI.setArmour(II)
      }
      setParked(II) {
        var JI;
        this.parked = II, null === (JI = this.opened) || void 0 === JI || JI.setParked(II)
      }
      setStill(II) {
        var JI;
        this.still = II, null === (JI = this.opened) || void 0 === JI || JI.setStill(II)
      }
      setOrbit(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setZoom(II)
      }
      async untilDrawn(II) {
        var JI;
        await this.ready, await (null === (JI = this.opened) || void 0 === JI ? void 0 : JI.untilDrawn(II))
      }
      drawWaitState() {
        var II, JI, iI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (JI = (iI = this.opened).drawWaitState) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, JI, iI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI || null === (iI = JI.cantDraw) || void 0 === iI ? void 0 : iI.call(JI)) && void 0 !== II && II
      }
      resize() {
        for (var II, JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        this.size = iI, null === (II = this.opened) || void 0 === II || II.resize(...iI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const uI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new wI(this.current().openMob(II))
      }
      openPet(II) {
        return new wI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new wI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, JI) {
        return new MI(this.current().openCharacter(II, JI))
      }
    };
    (0, mI.e)((() => uI.client()))
  },
  39196: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI.c,
      c: () => EI,
      g: () => pI.f
    });
    var pI = iI(39205);
    class rI {
      constructor(II) {
        this.load = II, this.loaded = null, this.loading = null
      }
      run(II) {
        return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
          throw this.loading = null, II
        })), this.loading.then(II))
      }
    }
    class mI {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(135), iI.e(325), iI.e(259), iI.e(167), iI.e(364), iI.e(220), iI.e(109), iI.e(363), iI.e(127), iI.e(317)]).then((() => iI(45225))))), this.characterScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(211), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(292), iI.e(135), iI.e(325), iI.e(130), iI.e(259), iI.e(167), iI.e(364), iI.e(220), iI.e(109), iI.e(363), iI.e(127), iI.e(219)]).then((() => iI(46239)))))
      }
      openMob(II) {
        return this.mobScene.run((JI => JI.openMobPreview(II)))
      }
      openPet(II) {
        return this.mobScene.run((JI => JI.openPetPreview(II)))
      }
      openMobLineup(II) {
        return this.mobScene.run((JI => JI.openMobLineupPreview(II)))
      }
      openCharacter(II, JI) {
        return this.characterScene.run((iI => iI.openCharacterPreview(II, JI)))
      }
    }

    function EI(II) {
      return pI.f.openMobLineup(II)
    }
    pI.f.setDefaultHost((() => new mI))
  },
  41604: (II, JI, iI) => {
    iI.d(JI, {
      A: () => KI,
      B: () => XI,
      C: () => qI,
      e: () => yI,
      h: () => PI,
      j: () => hI,
      n: () => LI,
      r: () => HI,
      t: () => DI,
      u: () => cI,
      w: () => ZI
    });
    var pI = iI(7244);
    const rI = 30,
      mI = 4;
    let EI = 0,
      gI = [],
      wI = !1,
      MI = !1,
      uI = null,
      xI = !1,
      kI = Number.NEGATIVE_INFINITY,
      eI = [];

    function PI() {
      0 === EI && (wI = !1, MI = !1, uI = null, xI = !1), EI++;
      let II = !1;
      return () => {
        II || (II = !0, EI--)
      }
    }

    function DI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
      EI + gI.length === 0 && (wI = !1);
      const JI = {
        fps: II
      };
      return gI.push(JI), () => {
        const II = gI.indexOf(JI);
        II >= 0 && gI.splice(II, 1)
      }
    }

    function LI(II) {
      II && !MI && (MI = !0, uI = performance.now())
    }

    function XI() {
      return uI
    }

    function HI(II) {
      xI = II
    }

    function qI() {
      return xI
    }

    function hI(II) {
      wI = II
    }

    function ZI() {
      return EI > 0
    }

    function KI(II) {
      return (0, pI.d)(II), !(EI + gI.length > 0 && (wI || II - kI < 1e3 / Math.min(EI > 0 ? rI : 1 / 0, ...gI.map((II => II.fps))) - mI)) && (kI = II, !0)
    }

    function yI(II) {
      return eI.push(II), () => {
        eI = eI.filter((JI => JI !== II))
      }
    }

    function cI() {
      if (0 === eI.length) return;
      const II = eI;
      eI = [];
      for (const iI of II) try {
        iI()
      } catch (JI) {
        console.warn("[bloxd-previews] an after-draw callback threw", JI)
      }
    }
  },
  41625: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    const pI = {
      wait: function(II) {
        return new Promise((JI => {
          setTimeout(JI, II)
        }))
      },
      stallMs: 2e4
    };
    class rI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI;
        this.url = II, this.options = JI, this.timing = iI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((JI => (this.fetchAbort === II && (this.fetchAbort = null), JI)))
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
      async fetchWithRetries(II) {
        for (let JI = 0;; JI++) {
          const iI = new URL(this.url);
          if (JI > 0 && iI.searchParams.set("cache-bust", `${Date.now()}-${JI}`), await this.fetchWhole(iI, II)) return this.scriptUrl = iI, !0;
          if (JI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JI), II.aborted) return !1
        }
      }
      async fetchWhole(II, JI) {
        const iI = new AbortController;
        let pI;
        const rI = () => {
            clearTimeout(pI), pI = setTimeout((() => {
              iI.abort()
            }), this.timing.stallMs)
          },
          mI = () => {
            iI.abort()
          };
        JI.addEventListener("abort", mI, {
          once: !0
        }), rI();
        try {
          var EI;
          const JI = await fetch(II, {
            signal: iI.signal
          });
          if (!JI.ok) return !1;
          const pI = null === (EI = JI.body) || void 0 === EI ? void 0 : EI.getReader();
          if (!pI) return !1;
          for (;;) {
            const {
              done: II
            } = await pI.read();
            if (II) return !0;
            rI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pI), JI.removeEventListener("abort", mI)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);