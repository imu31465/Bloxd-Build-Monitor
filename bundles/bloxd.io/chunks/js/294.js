export const id = 294;
export const ids = [294];
export const modules = {
  41149: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => lw,
      h: () => dw,
      j: () => qw
    });
    var Fw = Uw(41143),
      Dw = Uw(6376),
      uw = Uw(41157),
      jw = Uw(6389);
    const pw = new(Uw(41160).e)(new URL(Uw.p + Uw.u(44), Uw.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var ow = Uw(1161),
      Lw = Uw(127);
    const Kw = 3e4,
      tw = 1e4;
    let ew = null,
      Qw = !1,
      hw = 0;
    const Ew = new Map;
    const Zw = !1;

    function gw() {
      return !Qw && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Lw.isWebKit)()
    }

    function Ww(ww) {
      var Pw;
      Qw || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ww}`), Qw = !0, null === (Pw = ew) || void 0 === Pw || Pw.then((ww => {
        ww.terminate()
      }), (() => {})), ew = null;
      for (const Uw of Ew.values()) Uw("failed");
      Ew.clear()
    }

    function nw() {
      return ew ??= (async () => {
        const ww = await async function() {
          return await pw.ready(), pw.start()
        }(), Pw = new Promise(((Pw, Uw) => {
          ww.onmessage = Uw => {
            var Fw;
            let {
              data: Dw
            } = Uw;
            "started" !== Dw.type ? "failed" !== Dw.type ? (null === (Fw = Ew.get(Dw.id)) || void 0 === Fw || Fw(Dw.url), Ew.delete(Dw.id)) : Ww(`failed a picture (${Dw.message})`) : Pw(ww)
          }, ww.onerror = ww => {
            ww.preventDefault();
            const Pw = ww.message || "its script did not load or run";
            Ww(`stopped (${Pw})`), Uw(new Error(Pw))
          }
        }));
        return (0, ow.n)(Pw, Kw, `did not start in ${Kw/1e3} s`).catch((Pw => {
          throw ww.terminate(), Pw
        }))
      })(), ew
    }
    const sw = 480,
      aw = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Aw(ww, Pw) {
      try {
        performance.measure(ww, {
          start: Pw,
          end: performance.now()
        })
      } catch {}
    }

    function lw(ww) {
      const Pw = Math.min(ww.width, Math.round(ww.height * Dw.e));
      return {
        canvas: ww,
        x: Math.round((ww.width - Pw) / 2),
        width: Pw,
        y: 0,
        height: ww.height
      }
    }

    function dw(ww, Pw, Uw, Dw) {
      return new Promise((uw => {
        let pw = !1;
        const Kw = Dw => {
          (0, Fw.e)((() => {
            if (!Pw() || !ww.isConnected) return void uw();
            const Fw = lw(ww),
              ew = Hw(Fw);
            if (null === ew) return void uw();
            if ("Qt" === Uw.wanted(ew.height)) return Uw.Qt(), void uw();
            const sw = (0, jw.r)(),
              dw = () => {
                Dw > 1 && Pw() ? Kw(Dw - 1) : uw()
              },
              Mw = ww => {
                const Pw = performance.now();
                Uw.taken(ww, ew.height, sw), Aw(aw.keep, Pw)
              },
              mw = performance.now(),
              fw = !pw && Zw && gw() ? function(ww, Pw) {
                const {
                  canvas: Uw,
                  x: Fw,
                  width: Dw
                } = ww;
                try {
                  if ((0, Lw.isBlink)()) {
                    const ww = {
                      resizeWidth: Pw.width,
                      resizeHeight: Pw.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Uw, Fw, 0, Dw, Uw.height, ww).then((ww => ({
                      bitmap: ww,
                      crop: {
                        x: 0,
                        width: ww.width
                      }
                    })))
                  }
                  return createImageBitmap(Uw).then((ww => ({
                    bitmap: ww,
                    crop: {
                      x: Fw,
                      width: Dw
                    }
                  })))
                } catch {
                  return null
                }
              }(Fw, ew) : null;
            if (null === fw) {
              const ww = qw(Fw);
              return Aw(aw.page, mw), null === ww ? void dw() : (Mw(ww), void uw())
            }
            Aw(aw.snapshot, mw);
            (async () => {
              let ww;
              try {
                ww = await fw
              } catch {
                return pw = !0, void dw()
              }
              const Pw = await async function(ww, Pw, Uw, Fw) {
                let Dw = null;
                if (!Qw) try {
                  Dw = await nw()
                } catch (Kw) {
                  Ww(`did not start (${String(Kw)})`)
                }
                if (null === Dw || Qw) return ww.close(), "failed";
                const uw = ++hw,
                  jw = new Promise((ww => {
                    Ew.set(uw, ww)
                  })),
                  pw = {
                    type: "picture",
                    id: uw,
                    bitmap: ww,
                    crop: Pw,
                    width: Uw,
                    height: Fw
                  };
                try {
                  Dw.postMessage(pw, [ww])
                } catch (Kw) {
                  return Ew.delete(uw), ww.close(), Ww(`refused a picture (${String(Kw)})`), "failed"
                }
                const Lw = `did not answer in ${tw/1e3} s`;
                return (0, ow.n)(jw, tw, Lw).catch((() => (Ww(Lw), "failed")))
              }(ww.bitmap, ww.crop, ew.width, ew.height).catch((() => "failed"));
              Aw(aw.worker, mw), null !== Pw && "failed" !== Pw ? (Mw(Pw), uw()) : dw()
            })()
          }))
        };
        Kw(Dw)
      }))
    }

    function Hw(ww) {
      let {
        width: Pw,
        height: Uw
      } = ww;
      if (Pw <= 0 || Uw <= 0) return null;
      const Fw = Math.min(1, sw / Uw);
      return {
        width: Math.max(1, Math.round(Pw * Fw)),
        height: Math.max(1, Math.round(Uw * Fw))
      }
    }

    function qw(ww) {
      const Pw = Hw(ww);
      if (null === Pw) return null;
      const {
        canvas: Uw,
        x: Fw,
        width: Dw,
        y: jw,
        height: pw
      } = ww, ow = document.createElement("canvas");
      ow.width = Pw.width, ow.height = Pw.height;
      const Lw = ow.getContext("2d", {
        willReadFrequently: !0
      });
      return Lw ? (Lw.drawImage(Uw, Fw, jw, Dw, pw, 0, 0, ow.width, ow.height), (0, uw.b)(Lw.getImageData(0, 0, ow.width, ow.height).data) ? ow.toDataURL("image/webp", .85) : null) : null
    }
  },
  41157: (ww, Pw, Uw) => {
    function Fw(ww) {
      for (let Pw = 3; Pw < ww.length; Pw += 4)
        if (0 !== ww[Pw]) return !0;
      return !1
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  },
  38838: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => Kw
    });
    var Fw = Uw(2069),
      Dw = Uw(4905),
      uw = Uw(4920);

    function jw(ww) {
      var Pw;
      return {
        ...Dw.c.store,
        yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
      }
    }

    function pw(ww, Pw) {
      ww instanceof Promise ? ww.then(Pw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : Pw(ww)
    }
    class ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var Pw;
        this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
      }
      resize(ww, Pw) {
        var Uw;
        this.size = {
          width: ww,
          height: Pw
        }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Lw {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, Pw) {
        var Uw;
        this.cosmetics.set(ww, Pw), null === (Uw = this.opened) || void 0 === Uw || Uw.setCosmetic(ww, Pw)
      }
      setNametag(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setNametag(ww)
      }
      playEmote(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.playEmote(ww)
      }
      setArmour(ww) {
        var Pw;
        this.armour = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setArmour(ww)
      }
      setParked(ww) {
        var Pw;
        this.parked = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setParked(ww)
      }
      setStill(ww) {
        var Pw;
        this.still = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setStill(ww)
      }
      setOrbit(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var Pw;
        await this.ready, await (null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
      }
      drawWaitState() {
        var ww, Pw, Uw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (Pw = (Uw = this.opened).drawWaitState) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, Pw, Uw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw || null === (Uw = Pw.cantDraw) || void 0 === Uw ? void 0 : Uw.call(Pw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        this.size = Uw, null === (ww = this.opened) || void 0 === ww || ww.resize(...Uw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Kw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ww) {
        return new ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ww, Pw) {
        return new Lw(this.current().openCharacter(ww, Pw))
      }
    };
    (0, uw.e)((() => Kw.client()))
  },
  38831: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw.e,
      d: () => jw,
      e: () => Fw.f
    });
    var Fw = Uw(38838);
    class Dw {
      constructor(ww) {
        this.load = ww, this.loaded = null, this.loading = null
      }
      run(ww) {
        return null !== this.loaded ? ww(this.loaded) : (this.loading ??= this.load().then((ww => (this.loaded = ww, ww)), (ww => {
          throw this.loading = null, ww
        })), this.loading.then(ww))
      }
    }
    class uw {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(364), Uw.e(220), Uw.e(109), Uw.e(363), Uw.e(127), Uw.e(317)]).then((() => Uw(44683))))), this.characterScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(211), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(292), Uw.e(135), Uw.e(325), Uw.e(130), Uw.e(259), Uw.e(167), Uw.e(364), Uw.e(220), Uw.e(109), Uw.e(363), Uw.e(127), Uw.e(219)]).then((() => Uw(45661)))))
      }
      openMob(ww) {
        return this.mobScene.run((Pw => Pw.openMobPreview(ww)))
      }
      openPet(ww) {
        return this.mobScene.run((Pw => Pw.openPetPreview(ww)))
      }
      openMobLineup(ww) {
        return this.mobScene.run((Pw => Pw.openMobLineupPreview(ww)))
      }
      openCharacter(ww, Pw) {
        return this.characterScene.run((Uw => Uw.openCharacterPreview(ww, Pw)))
      }
    }

    function jw(ww) {
      return Fw.f.openMobLineup(ww)
    }
    Fw.f.setDefaultHost((() => new uw))
  },
  41143: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => nw,
      e: () => lw,
      h: () => hw,
      l: () => sw,
      m: () => Zw,
      q: () => Ww,
      r: () => Ew,
      u: () => dw,
      v: () => aw,
      x: () => Aw,
      y: () => gw
    });
    var Fw = Uw(7176);
    const Dw = 30,
      uw = 4;
    let jw = 0,
      pw = [],
      ow = !1,
      Lw = !1,
      Kw = null,
      tw = !1,
      ew = Number.NEGATIVE_INFINITY,
      Qw = [];

    function hw() {
      0 === jw && (ow = !1, Lw = !1, Kw = null, tw = !1), jw++;
      let ww = !1;
      return () => {
        ww || (ww = !0, jw--)
      }
    }

    function Ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
      jw + pw.length === 0 && (ow = !1);
      const Pw = {
        fps: ww
      };
      return pw.push(Pw), () => {
        const ww = pw.indexOf(Pw);
        ww >= 0 && pw.splice(ww, 1)
      }
    }

    function Zw(ww) {
      ww && !Lw && (Lw = !0, Kw = performance.now())
    }

    function gw() {
      return Kw
    }

    function Ww(ww) {
      tw = ww
    }

    function nw() {
      return tw
    }

    function sw(ww) {
      ow = ww
    }

    function aw() {
      return jw > 0
    }

    function Aw(ww) {
      return (0, Fw.e)(ww), !(jw + pw.length > 0 && (ow || ww - ew < 1e3 / Math.min(jw > 0 ? Dw : 1 / 0, ...pw.map((ww => ww.fps))) - uw)) && (ew = ww, !0)
    }

    function lw(ww) {
      return Qw.push(ww), () => {
        Qw = Qw.filter((Pw => Pw !== ww))
      }
    }

    function dw() {
      if (0 === Qw.length) return;
      const ww = Qw;
      Qw = [];
      for (const Uw of ww) try {
        Uw()
      } catch (Pw) {
        console.warn("[bloxd-previews] an after-draw callback threw", Pw)
      }
    }
  },
  41160: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw
    });
    const Fw = {
      wait: function(ww) {
        return new Promise((Pw => {
          setTimeout(Pw, ww)
        }))
      },
      stallMs: 2e4
    };
    class Dw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw;
        this.url = ww, this.options = Pw, this.timing = Uw, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ww
      }
      ready() {
        if (null === this.fetched) {
          const ww = new AbortController;
          this.fetchAbort = ww, this.fetched = this.fetchWithRetries(ww.signal).then((Pw => (this.fetchAbort === ww && (this.fetchAbort = null), Pw)))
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
      async fetchWithRetries(ww) {
        for (let Pw = 0;; Pw++) {
          const Uw = new URL(this.url);
          if (Pw > 0 && Uw.searchParams.set("cache-bust", `${Date.now()}-${Pw}`), await this.fetchWhole(Uw, ww)) return this.scriptUrl = Uw, !0;
          if (Pw >= 3 || ww.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Pw), ww.aborted) return !1
        }
      }
      async fetchWhole(ww, Pw) {
        const Uw = new AbortController;
        let Fw;
        const Dw = () => {
            clearTimeout(Fw), Fw = setTimeout((() => {
              Uw.abort()
            }), this.timing.stallMs)
          },
          uw = () => {
            Uw.abort()
          };
        Pw.addEventListener("abort", uw, {
          once: !0
        }), Dw();
        try {
          var jw;
          const Pw = await fetch(ww, {
            signal: Uw.signal
          });
          if (!Pw.ok) return !1;
          const Fw = null === (jw = Pw.body) || void 0 === jw ? void 0 : jw.getReader();
          if (!Fw) return !1;
          for (;;) {
            const {
              done: ww
            } = await Fw.read();
            if (ww) return !0;
            Dw()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Fw), Pw.removeEventListener("abort", uw)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);