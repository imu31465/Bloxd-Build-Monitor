export const id = 249;
export const ids = [249, 273];
export const modules = {
  39503: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      h: () => lP
    });
    var AP = RP(39491),
      fP = RP(39487);
    const sP = 16,
      SP = 40;
    let GP = null;

    function lP(PP) {
      const JP = IP({
        canvas: PP,
        x: 0,
        width: PP.width
      }, SP);
      if (null === JP || !(0, AP.b)(JP.pixels)) return null;
      const RP = new Uint8Array(JP.cols * JP.rows);
      for (let AP = 0; AP < RP.length; AP++) RP[AP] = 0 !== JP.pixels[4 * AP + 3] ? 1 : 0;
      return {
        cols: JP.cols,
        rows: JP.rows,
        drawn: RP
      }
    }

    function wP(PP) {
      const JP = IP((0, fP.b)(PP), sP);
      return null !== JP && (0, AP.b)(JP.pixels)
    }

    function IP(PP, JP) {
      let {
        canvas: RP,
        x: AP,
        width: fP
      } = PP;
      if (0 === fP || 0 === RP.height) return null;
      if (GP ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === GP) return null;
      const sP = GP.canvas;
      sP.height = Math.min(RP.height, JP), sP.width = Math.max(1, Math.round(fP * sP.height / RP.height));
      const SP = GP;
      return SP.imageSmoothingQuality = "high", SP.drawImage(RP, AP, 0, fP, RP.height, 0, 0, sP.width, sP.height), {
        cols: sP.width,
        rows: sP.height,
        pixels: SP.getImageData(0, 0, sP.width, sP.height).data
      }
    }
  },
  39507: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      d: () => GP
    });
    var AP = RP(795),
      fP = RP(4154);
    const sP = 30,
      SP = 1e4;

    function GP(PP, JP, RP) {
      for (const SP of AP.p) {
        var sP;
        PP.setCosmetic(SP, null !== (sP = JP.cosmetics[SP]) && void 0 !== sP ? sP : (0, fP.b)(SP))
      }
      const GP = Promise.all(AP.p.map((JP => PP.untilDrawn(JP)))).then((() => !0)),
        lP = new Promise((PP => {
          setTimeout((() => {
            RP((() => {
              PP(!1)
            }))
          }), SP)
        }));
      return Promise.race([GP, lP])
    }
  },
  39513: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      rasterNametag: () => SP
    });
    var AP = RP(39520),
      fP = RP(39524),
      sP = RP(39608);
    async function SP(PP) {
      var JP;
      await sP.l.load();
      const RP = {
          name: PP.name,
          info: null,
          colour: null !== (JP = PP.nameColour) && void 0 !== JP ? JP : "default",
          ranks: PP.ranks,
          effects: [],
          health: null,
          qS: null,
          hideNameSeed: null,
          player: !PP.isYou && void 0 === PP.relation
        },
        SP = document.createElement("canvas");
      SP.getContext("2d", {
        willReadFrequently: !0
      });
      const [GP, lP] = (0, fP.d)((0, fP.f)(AP.e.Nametag, RP), SP, !0);
      return 0 === GP || 0 === lP ? null : {
        src: SP.toDataURL("image/png"),
        width: GP,
        height: lP
      }
    }
  },
  39487: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => TP,
      f: () => hP,
      g: () => YP,
      j: () => aP
    });
    var AP = RP(39476),
      fP = RP(5626),
      sP = RP(39491),
      SP = RP(5640);
    const GP = new(RP(39496).d)(new URL(RP.p + RP.u(43), RP.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var lP = RP(1205),
      wP = RP(115);
    const IP = 3e4,
      gP = 1e4;
    let jP = null,
      vP = !1,
      yP = 0;
    const zP = new Map;
    const pP = !1;

    function xP() {
      return !vP && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, wP.isWebKit)()
    }

    function LP(PP) {
      var JP;
      vP || console.warn(`[loading-character] pictures are taken on the page, as their worker ${PP}`), vP = !0, null === (JP = jP) || void 0 === JP || JP.then((PP => {
        PP.terminate()
      }), (() => {})), jP = null;
      for (const RP of zP.values()) RP("failed");
      zP.clear()
    }

    function HP() {
      return jP ??= (async () => {
        const PP = await async function() {
          return await GP.ready(), GP.start()
        }(), JP = new Promise(((JP, RP) => {
          PP.onmessage = RP => {
            var AP;
            let {
              data: fP
            } = RP;
            "started" !== fP.type ? "failed" !== fP.type ? (null === (AP = zP.get(fP.id)) || void 0 === AP || AP(fP.url), zP.delete(fP.id)) : LP(`failed a picture (${fP.message})`) : JP(PP)
          }, PP.onerror = PP => {
            PP.preventDefault();
            const JP = PP.message || "its script did not load or run";
            LP(`stopped (${JP})`), RP(new Error(JP))
          }
        }));
        return (0, lP.k)(JP, IP, `did not start in ${IP/1e3} s`).catch((JP => {
          throw PP.terminate(), JP
        }))
      })(), jP
    }
    const ZP = 480,
      nP = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function DP(PP, JP) {
      try {
        performance.measure(PP, {
          start: JP,
          end: performance.now()
        })
      } catch {}
    }

    function TP(PP) {
      const JP = Math.min(PP.width, Math.round(PP.height * fP.i));
      return {
        canvas: PP,
        x: Math.round((PP.width - JP) / 2),
        width: JP
      }
    }

    function hP(PP, JP, RP, fP) {
      return new Promise((sP => {
        let GP = !1;
        const IP = fP => {
          (0, AP.e)((() => {
            if (!JP() || !PP.isConnected) return void sP();
            const AP = TP(PP),
              jP = aP(AP);
            if (null === jP) return void sP();
            if ("jg" === RP.wanted(jP.height)) return RP.jg(), void sP();
            const ZP = (0, SP.q)(),
              hP = () => {
                fP > 1 && JP() ? IP(fP - 1) : sP()
              },
              iP = PP => {
                const JP = performance.now();
                RP.taken(PP, jP.height, ZP), DP(nP.keep, JP)
              },
              WP = performance.now(),
              mP = !GP && pP && xP() ? function(PP, JP) {
                const {
                  canvas: RP,
                  x: AP,
                  width: fP
                } = PP;
                try {
                  if ((0, wP.isBlink)()) {
                    const PP = {
                      resizeWidth: JP.width,
                      resizeHeight: JP.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(RP, AP, 0, fP, RP.height, PP).then((PP => ({
                      bitmap: PP,
                      crop: {
                        x: 0,
                        width: PP.width
                      }
                    })))
                  }
                  return createImageBitmap(RP).then((PP => ({
                    bitmap: PP,
                    crop: {
                      x: AP,
                      width: fP
                    }
                  })))
                } catch {
                  return null
                }
              }(AP, jP) : null;
            if (null === mP) {
              const PP = YP(AP);
              return DP(nP.page, WP), null === PP ? void hP() : (iP(PP), void sP())
            }
            DP(nP.snapshot, WP);
            (async () => {
              let PP;
              try {
                PP = await mP
              } catch {
                return GP = !0, void hP()
              }
              const JP = await async function(PP, JP, RP, AP) {
                let fP = null;
                if (!vP) try {
                  fP = await HP()
                } catch (IP) {
                  LP(`did not start (${String(IP)})`)
                }
                if (null === fP || vP) return PP.close(), "failed";
                const sP = ++yP,
                  SP = new Promise((PP => {
                    zP.set(sP, PP)
                  })),
                  GP = {
                    type: "picture",
                    id: sP,
                    bitmap: PP,
                    crop: JP,
                    width: RP,
                    height: AP
                  };
                try {
                  fP.postMessage(GP, [PP])
                } catch (IP) {
                  return zP.delete(sP), PP.close(), LP(`refused a picture (${String(IP)})`), "failed"
                }
                const wP = `did not answer in ${gP/1e3} s`;
                return (0, lP.k)(SP, gP, wP).catch((() => (LP(wP), "failed")))
              }(PP.bitmap, PP.crop, jP.width, jP.height).catch((() => "failed"));
              DP(nP.worker, WP), null !== JP && "failed" !== JP ? (iP(JP), sP()) : hP()
            })()
          }))
        };
        IP(fP)
      }))
    }

    function aP(PP) {
      let {
        canvas: JP,
        width: RP
      } = PP;
      if (0 === RP || 0 === JP.height) return null;
      const AP = Math.min(1, ZP / JP.height);
      return {
        width: Math.max(1, Math.round(RP * AP)),
        height: Math.max(1, Math.round(JP.height * AP))
      }
    }

    function YP(PP) {
      const JP = aP(PP);
      if (null === JP) return null;
      const {
        canvas: RP,
        x: AP,
        width: fP
      } = PP, SP = document.createElement("canvas");
      SP.width = JP.width, SP.height = JP.height;
      const GP = SP.getContext("2d", {
        willReadFrequently: !0
      });
      return GP ? (GP.drawImage(RP, AP, 0, fP, RP.height, 0, 0, SP.width, SP.height), (0, sP.b)(GP.getImageData(0, 0, SP.width, SP.height).data) ? SP.toDataURL("image/webp", .85) : null) : null
    }
  },
  39491: (PP, JP, RP) => {
    function AP(PP) {
      for (let JP = 3; JP < PP.length; JP += 4)
        if (0 !== PP[JP]) return !0;
      return !1
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  37190: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    const AP = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      fP = {
        ...AP,
        radius: 33,
        target: [0, 3.9, 0]
      },
      sP = {
        player: AP,
        store: fP,
        showcase: {
          ...fP,
          target: [0, 1.9, 0]
        }
      }
  },
  37188: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => wP
    });
    var AP = RP(1918),
      fP = RP(37190);

    function sP(PP) {
      var JP;
      return {
        ...fP.d.store,
        yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
      }
    }

    function SP(PP, JP) {
      PP instanceof Promise ? PP.then(JP).catch((PP => {
        console.error("Couldn't open the preview", PP)
      })) : JP(PP)
    }
    class GP {
      constructor(PP) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
          this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
        }))
      }
      show(PP) {
        var JP;
        this.view = PP, null === (JP = this.opened) || void 0 === JP || JP.show(PP)
      }
      resize(PP, JP) {
        var RP;
        this.size = {
          width: PP,
          height: JP
        }, null === (RP = this.opened) || void 0 === RP || RP.resize(PP, JP)
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
      }
    }
    class lP {
      constructor(PP) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
          if (this.closed) PP.close();
          else {
            this.opened = PP, null !== this.size && PP.resize(...this.size);
            for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
            null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var PP, JP;
        return null !== (PP = null === (JP = this.opened) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
      }
      setCosmetic(PP, JP) {
        var RP;
        this.cosmetics.set(PP, JP), null === (RP = this.opened) || void 0 === RP || RP.setCosmetic(PP, JP)
      }
      setNametag(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.setNametag(PP)
      }
      playEmote(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.playEmote(PP)
      }
      setArmour(PP) {
        var JP;
        this.armour = PP, null === (JP = this.opened) || void 0 === JP || JP.setArmour(PP)
      }
      setParked(PP) {
        var JP;
        this.parked = PP, null === (JP = this.opened) || void 0 === JP || JP.setParked(PP)
      }
      setStill(PP) {
        var JP;
        this.still = PP, null === (JP = this.opened) || void 0 === JP || JP.setStill(PP)
      }
      setOrbit(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.setOrbit(PP)
      }
      resetCamera() {
        var PP;
        null === (PP = this.opened) || void 0 === PP || PP.resetCamera()
      }
      async untilDrawn(PP) {
        var JP;
        await this.ready, await (null === (JP = this.opened) || void 0 === JP ? void 0 : JP.untilDrawn(PP))
      }
      resize() {
        for (var PP, JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        this.size = RP, null === (PP = this.opened) || void 0 === PP || PP.resize(...RP)
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
      }
    }
    const wP = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(PP) {
        this.host = PP
      }
      setDefaultHost(PP) {
        this.makeDefault = PP
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(PP) {
        return new GP(this.current().openMob(PP))
      }
      openPet(PP) {
        return new GP(this.current().openPet(PP))
      }
      openMobLineup(PP) {
        return new GP(this.current().openMobLineup(PP))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(PP, JP) {
        return new lP(this.current().openCharacter(PP, JP))
      }
    }
  },
  37184: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP.d,
      i: () => AP.e
    });
    var AP = RP(37188);
    class fP {
      constructor(PP) {
        this.load = PP, this.loaded = null, this.loading = null
      }
      run(PP) {
        return null !== this.loaded ? PP(this.loaded) : (this.loading ??= this.load().then((PP => (this.loaded = PP, PP)), (PP => {
          throw this.loading = null, PP
        })), this.loading.then(PP))
      }
    }
    class sP {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(350), RP.e(295), RP.e(312), RP.e(327), RP.e(330), RP.e(101), RP.e(286), RP.e(125), RP.e(301), RP.e(228), RP.e(146), RP.e(100), RP.e(192)]).then((() => RP(45590))))), this.characterScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(181), RP.e(350), RP.e(295), RP.e(312), RP.e(327), RP.e(330), RP.e(101), RP.e(286), RP.e(125), RP.e(301), RP.e(228), RP.e(274), RP.e(146), RP.e(100), RP.e(313), RP.e(190)]).then((() => RP(45700)))))
      }
      openMob(PP) {
        return this.mobScene.run((JP => JP.openMobPreview(PP)))
      }
      openPet(PP) {
        return this.mobScene.run((JP => JP.openPetPreview(PP)))
      }
      openMobLineup(PP) {
        return this.mobScene.run((JP => JP.openMobLineupPreview(PP)))
      }
      openCharacter(PP, JP) {
        return this.characterScene.run((RP => RP.openCharacterPreview(PP, JP)))
      }
    }
    AP.e.setDefaultHost((() => new sP))
  },
  39476: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => LP,
      i: () => gP,
      j: () => zP,
      k: () => vP,
      l: () => jP,
      o: () => HP,
      p: () => pP,
      q: () => xP,
      s: () => yP
    });
    const AP = 30,
      fP = 4;
    let sP = 0,
      SP = [],
      GP = !1,
      lP = !1,
      wP = Number.NEGATIVE_INFINITY,
      IP = [];

    function gP() {
      0 === sP && (GP = !1, lP = !1), sP++;
      let PP = !1;
      return () => {
        PP || (PP = !0, sP--)
      }
    }

    function jP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AP;
      sP + SP.length === 0 && (GP = !1);
      const JP = {
        fps: PP
      };
      return SP.push(JP), () => {
        const PP = SP.indexOf(JP);
        PP >= 0 && SP.splice(PP, 1)
      }
    }

    function vP(PP) {
      PP && (lP = !0)
    }

    function yP() {
      return lP
    }

    function zP(PP) {
      GP = PP
    }

    function pP() {
      return sP > 0
    }

    function xP(PP) {
      return !(sP + SP.length > 0 && (GP || PP - wP < 1e3 / Math.min(sP > 0 ? AP : 1 / 0, ...SP.map((PP => PP.fps))) - fP)) && (wP = PP, !0)
    }

    function LP(PP) {
      return IP.push(PP), () => {
        IP = IP.filter((JP => JP !== PP))
      }
    }

    function HP() {
      if (0 === IP.length) return;
      const PP = IP;
      IP = [];
      for (const RP of PP) try {
        RP()
      } catch (JP) {
        console.warn("[bloxd-previews] an after-draw callback threw", JP)
      }
    }
  },
  39496: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    const AP = {
      wait: function(PP) {
        return new Promise((JP => {
          setTimeout(JP, PP)
        }))
      },
      stallMs: 2e4
    };
    class fP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP;
        this.url = PP, this.options = JP, this.timing = RP, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = PP
      }
      ready() {
        if (null === this.fetched) {
          const PP = new AbortController;
          this.fetchAbort = PP, this.fetched = this.fetchWithRetries(PP.signal).then((JP => (this.fetchAbort === PP && (this.fetchAbort = null), JP)))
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
      async fetchWithRetries(PP) {
        for (let JP = 0;; JP++) {
          const RP = new URL(this.url);
          if (JP > 0 && RP.searchParams.set("cache-bust", `${Date.now()}-${JP}`), await this.fetchWhole(RP, PP)) return this.scriptUrl = RP, !0;
          if (JP >= 3 || PP.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** JP), PP.aborted) return !1
        }
      }
      async fetchWhole(PP, JP) {
        const RP = new AbortController;
        let AP;
        const fP = () => {
            clearTimeout(AP), AP = setTimeout((() => {
              RP.abort()
            }), this.timing.stallMs)
          },
          sP = () => {
            RP.abort()
          };
        JP.addEventListener("abort", sP, {
          once: !0
        }), fP();
        try {
          var SP;
          const JP = await fetch(PP, {
            signal: RP.signal
          });
          if (!JP.ok) return !1;
          const AP = null === (SP = JP.body) || void 0 === SP ? void 0 : SP.getReader();
          if (!AP) return !1;
          for (;;) {
            const {
              done: PP
            } = await AP.read();
            if (PP) return !0;
            fP()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(AP), JP.removeEventListener("abort", sP)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);