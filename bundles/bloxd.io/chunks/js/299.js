export const id = 299;
export const ids = [299];
export const modules = {
  41393: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => qk,
      c: () => nk,
      f: () => ak
    });
    var rk = jk(41380),
      Yk = jk(6469),
      Qk = jk(41396),
      wk = jk(6480);
    const Tk = new(jk(41398).c)(new URL(jk.p + jk.u(44), jk.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var ck = jk(1163),
      yk = jk(117);
    const Uk = 3e4,
      Ak = 1e4;
    let Ck = null,
      Ek = !1,
      Gk = 0;
    const Lk = new Map;
    const Dk = !1;

    function bk() {
      return !Ek && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, yk.isWebKit)()
    }

    function Bk(kk) {
      var Rk;
      Ek || console.warn(`[loading-character] pictures are taken on the page, as their worker ${kk}`), Ek = !0, null === (Rk = Ck) || void 0 === Rk || Rk.then((kk => {
        kk.terminate()
      }), (() => {})), Ck = null;
      for (const jk of Lk.values()) jk("failed");
      Lk.clear()
    }

    function Ik() {
      return Ck ??= (async () => {
        const kk = await async function() {
          return await Tk.ready(), Tk.start()
        }(), Rk = new Promise(((Rk, jk) => {
          kk.onmessage = jk => {
            var rk;
            let {
              data: Yk
            } = jk;
            "started" !== Yk.type ? "failed" !== Yk.type ? (null === (rk = Lk.get(Yk.id)) || void 0 === rk || rk(Yk.url), Lk.delete(Yk.id)) : Bk(`failed a picture (${Yk.message})`) : Rk(kk)
          }, kk.onerror = kk => {
            kk.preventDefault();
            const Rk = kk.message || "its script did not load or run";
            Bk(`stopped (${Rk})`), jk(new Error(Rk))
          }
        }));
        return (0, ck.g)(Rk, Uk, `did not start in ${Uk/1e3} s`).catch((Rk => {
          throw kk.terminate(), Rk
        }))
      })(), Ck
    }
    const dk = 480,
      lk = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Sk(kk, Rk) {
      try {
        performance.measure(kk, {
          start: Rk,
          end: performance.now()
        })
      } catch {}
    }

    function qk(kk) {
      const Rk = Math.min(kk.width, Math.round(kk.height * Yk.e));
      return {
        canvas: kk,
        x: Math.round((kk.width - Rk) / 2),
        width: Rk,
        y: 0,
        height: kk.height
      }
    }

    function nk(kk, Rk, jk, Yk) {
      return new Promise((Qk => {
        let Tk = !1;
        const Uk = Yk => {
          (0, rk.e)((() => {
            if (!Rk() || !kk.isConnected) return void Qk();
            const rk = qk(kk),
              Ck = Kk(rk);
            if (null === Ck) return void Qk();
            if ("DA" === jk.wanted(Ck.height)) return jk.DA(), void Qk();
            const dk = (0, wk.u)(),
              nk = () => {
                Yk > 1 && Rk() ? Uk(Yk - 1) : Qk()
              },
              pk = kk => {
                const Rk = performance.now();
                jk.taken(kk, Ck.height, dk), Sk(lk.keep, Rk)
              },
              zk = performance.now(),
              Fk = !Tk && Dk && bk() ? function(kk, Rk) {
                const {
                  canvas: jk,
                  x: rk,
                  width: Yk
                } = kk;
                try {
                  if ((0, yk.isBlink)()) {
                    const kk = {
                      resizeWidth: Rk.width,
                      resizeHeight: Rk.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(jk, rk, 0, Yk, jk.height, kk).then((kk => ({
                      bitmap: kk,
                      crop: {
                        x: 0,
                        width: kk.width
                      }
                    })))
                  }
                  return createImageBitmap(jk).then((kk => ({
                    bitmap: kk,
                    crop: {
                      x: rk,
                      width: Yk
                    }
                  })))
                } catch {
                  return null
                }
              }(rk, Ck) : null;
            if (null === Fk) {
              const kk = ak(rk);
              return Sk(lk.page, zk), null === kk ? void nk() : (pk(kk), void Qk())
            }
            Sk(lk.snapshot, zk);
            (async () => {
              let kk;
              try {
                kk = await Fk
              } catch {
                return Tk = !0, void nk()
              }
              const Rk = await async function(kk, Rk, jk, rk) {
                let Yk = null;
                if (!Ek) try {
                  Yk = await Ik()
                } catch (Uk) {
                  Bk(`did not start (${String(Uk)})`)
                }
                if (null === Yk || Ek) return kk.close(), "failed";
                const Qk = ++Gk,
                  wk = new Promise((kk => {
                    Lk.set(Qk, kk)
                  })),
                  Tk = {
                    type: "picture",
                    id: Qk,
                    bitmap: kk,
                    crop: Rk,
                    width: jk,
                    height: rk
                  };
                try {
                  Yk.postMessage(Tk, [kk])
                } catch (Uk) {
                  return Lk.delete(Qk), kk.close(), Bk(`refused a picture (${String(Uk)})`), "failed"
                }
                const yk = `did not answer in ${Ak/1e3} s`;
                return (0, ck.g)(wk, Ak, yk).catch((() => (Bk(yk), "failed")))
              }(kk.bitmap, kk.crop, Ck.width, Ck.height).catch((() => "failed"));
              Sk(lk.worker, zk), null !== Rk && "failed" !== Rk ? (pk(Rk), Qk()) : nk()
            })()
          }))
        };
        Uk(Yk)
      }))
    }

    function Kk(kk) {
      let {
        width: Rk,
        height: jk
      } = kk;
      if (Rk <= 0 || jk <= 0) return null;
      const rk = Math.min(1, dk / jk);
      return {
        width: Math.max(1, Math.round(Rk * rk)),
        height: Math.max(1, Math.round(jk * rk))
      }
    }

    function ak(kk) {
      const Rk = Kk(kk);
      if (null === Rk) return null;
      const {
        canvas: jk,
        x: rk,
        width: Yk,
        y: wk,
        height: Tk
      } = kk, ck = document.createElement("canvas");
      ck.width = Rk.width, ck.height = Rk.height;
      const yk = ck.getContext("2d", {
        willReadFrequently: !0
      });
      return yk ? (yk.drawImage(jk, rk, wk, Yk, Tk, 0, 0, ck.width, ck.height), (0, Qk.d)(yk.getImageData(0, 0, ck.width, ck.height).data) ? ck.toDataURL("image/webp", .85) : null) : null
    }
  },
  41396: (kk, Rk, jk) => {
    function rk(kk) {
      for (let Rk = 3; Rk < kk.length; Rk += 4)
        if (0 !== kk[Rk]) return !0;
      return !1
    }
    jk.d(Rk, {
      d: () => rk
    })
  },
  39181: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Uk
    });
    var rk = jk(2082),
      Yk = jk(4904),
      Qk = jk(4921);

    function wk(kk) {
      var Rk;
      return {
        ...Yk.e.store,
        yaw: Yk.e.store.yaw + (null !== (Rk = rk.d[kk].previewYaw) && void 0 !== Rk ? Rk : 0)
      }
    }

    function Tk(kk, Rk) {
      kk instanceof Promise ? kk.then(Rk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : Rk(kk)
    }
    class ck {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Tk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var Rk;
        this.view = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.show(kk)
      }
      resize(kk, Rk) {
        var jk;
        this.size = {
          width: kk,
          height: Rk
        }, null === (jk = this.opened) || void 0 === jk || jk.resize(kk, Rk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class yk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), Tk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [Rk, jk] of this.cosmetics) kk.setCosmetic(Rk, jk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, Rk) {
        var jk;
        this.cosmetics.set(kk, Rk), null === (jk = this.opened) || void 0 === jk || jk.setCosmetic(kk, Rk)
      }
      setNametag(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setNametag(kk)
      }
      playEmote(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.playEmote(kk)
      }
      setArmour(kk) {
        var Rk;
        this.armour = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setArmour(kk)
      }
      showScene(kk) {
        var Rk;
        this.sceneShown = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.showScene(kk)
      }
      setParked(kk) {
        var Rk;
        this.parked = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setParked(kk)
      }
      setStill(kk) {
        var Rk;
        this.still = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setStill(kk)
      }
      setOrbit(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var Rk;
        await this.ready, await (null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.untilDrawn(kk))
      }
      drawWaitState() {
        var kk, Rk, jk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (Rk = (jk = this.opened).drawWaitState) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, Rk, jk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk || null === (jk = Rk.cantDraw) || void 0 === jk ? void 0 : jk.call(Rk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        this.size = jk, null === (kk = this.opened) || void 0 === kk || kk.resize(...jk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Uk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ck(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ck(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ck(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(kk, Rk) {
        return new yk(this.current().openCharacter(kk, Rk))
      }
    };
    (0, Qk.e)((() => Uk.client()))
  },
  39173: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk.e,
      e: () => wk,
      f: () => rk.g
    });
    var rk = jk(39181);
    class Yk {
      constructor(kk) {
        this.load = kk, this.loaded = null, this.loading = null
      }
      run(kk) {
        return null !== this.loaded ? kk(this.loaded) : (this.loading ??= this.load().then((kk => (this.loaded = kk, kk)), (kk => {
          throw this.loading = null, kk
        })), this.loading.then(kk))
      }
    }
    class Qk {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(137), jk.e(227), jk.e(328), jk.e(178), jk.e(169), jk.e(365), jk.e(363), jk.e(109), jk.e(364), jk.e(127), jk.e(177)]).then((() => jk(44757))))), this.characterScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(219), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(296), jk.e(137), jk.e(227), jk.e(328), jk.e(132), jk.e(178), jk.e(169), jk.e(365), jk.e(363), jk.e(109), jk.e(364), jk.e(127), jk.e(226)]).then((() => jk(45660)))))
      }
      openMob(kk) {
        return this.mobScene.run((Rk => Rk.openMobPreview(kk)))
      }
      openPet(kk) {
        return this.mobScene.run((Rk => Rk.openPetPreview(kk)))
      }
      openMobLineup(kk) {
        return this.mobScene.run((Rk => Rk.openMobLineupPreview(kk)))
      }
      openCharacter(kk, Rk) {
        return this.characterScene.run((jk => jk.openCharacterPreview(kk, Rk)))
      }
    }

    function wk(kk) {
      return rk.g.openMobLineup(kk)
    }
    rk.g.setDefaultHost((() => new Qk))
  },
  41380: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => nk,
      e: () => Zk,
      g: () => Ik,
      h: () => Hk,
      j: () => Kk,
      k: () => lk,
      n: () => qk,
      r: () => dk,
      s: () => tk,
      u: () => ak,
      w: () => pk,
      x: () => Sk
    });
    var rk = jk(7196);
    const Yk = 30,
      Qk = 4,
      wk = 10,
      Tk = 5,
      ck = 3;
    let yk = 0,
      Uk = [],
      Ak = !1,
      Ck = !1,
      Ek = null,
      Gk = !1,
      Lk = Number.NEGATIVE_INFINITY,
      Dk = [],
      bk = [],
      Bk = [];

    function Ik() {
      0 === yk && (Ak = !1, Ck = !1, Ek = null, Gk = !1), yk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, yk--)
      }
    }

    function dk() {
      var kk;
      let Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk,
        jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      yk + Uk.length === 0 && (Ak = !1);
      const rk = {
        fps: Rk,
        costAware: null !== (kk = jk.costAware) && void 0 !== kk && kk
      };
      return rk.costAware && !Uk.some(zk) && (bk = []), Uk.push(rk), () => {
        const kk = Uk.indexOf(rk);
        kk >= 0 && Uk.splice(kk, 1)
      }
    }

    function lk(kk) {
      kk && !Ck && (Ck = !0, Ek = performance.now())
    }

    function Sk() {
      return Ek
    }

    function qk(kk) {
      Gk = kk
    }

    function nk() {
      return Gk
    }

    function Kk(kk) {
      Ak = kk
    }

    function ak() {
      return yk > 0
    }

    function pk(kk) {
      if ((0, rk.b)(kk), yk + Uk.length > 0) {
        const Rk = Fk() ? bk.length < ck ? 0 : Math.min(...bk) : 0;
        if (Ak || kk - Lk < function(kk, Rk) {
            return Math.max(1e3 / kk, wk * Rk)
          }(Math.min(yk > 0 ? Yk : 1 / 0, ...Uk.map((kk => kk.fps))), Rk) - Qk) return !1
      }
      return Lk = kk, !0
    }

    function zk(kk) {
      return kk.costAware
    }

    function Fk() {
      return 0 === yk && Uk.length > 0 && Uk.every(zk)
    }

    function Hk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Bk.push(kk), () => (Bk = Bk.filter((Rk => Rk !== kk)), kk)
    }

    function Zk(kk) {
      return Dk.push(kk), () => {
        Dk = Dk.filter((Rk => Rk !== kk))
      }
    }

    function tk(kk) {
      Fk() && (bk.push(kk), bk.length > Tk && bk.shift());
      for (const rk of Bk) rk.draws++, rk.costMs += kk, rk.maxMs = Math.max(rk.maxMs, kk);
      if (0 === Dk.length) return;
      const Rk = Dk;
      Dk = [];
      for (const rk of Rk) try {
        rk()
      } catch (jk) {
        console.warn("[bloxd-previews] an after-draw callback threw", jk)
      }
    }
  },
  41398: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    const rk = {
      wait: function(kk) {
        return new Promise((Rk => {
          setTimeout(Rk, kk)
        }))
      },
      stallMs: 2e4
    };
    class Yk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk;
        this.url = kk, this.options = Rk, this.timing = jk, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
      }
      ready() {
        if (null === this.fetched) {
          const kk = new AbortController;
          this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((Rk => (this.fetchAbort === kk && (this.fetchAbort = null), Rk)))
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
      async fetchWithRetries(kk) {
        for (let Rk = 0;; Rk++) {
          const jk = new URL(this.url);
          if (Rk > 0 && jk.searchParams.set("cache-bust", `${Date.now()}-${Rk}`), await this.fetchWhole(jk, kk)) return this.scriptUrl = jk, !0;
          if (Rk >= 3 || kk.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Rk), kk.aborted) return !1
        }
      }
      async fetchWhole(kk, Rk) {
        const jk = new AbortController;
        let rk;
        const Yk = () => {
            clearTimeout(rk), rk = setTimeout((() => {
              jk.abort()
            }), this.timing.stallMs)
          },
          Qk = () => {
            jk.abort()
          };
        Rk.addEventListener("abort", Qk, {
          once: !0
        }), Yk();
        try {
          var wk;
          const Rk = await fetch(kk, {
            signal: jk.signal
          });
          if (!Rk.ok) return !1;
          const rk = null === (wk = Rk.body) || void 0 === wk ? void 0 : wk.getReader();
          if (!rk) return !1;
          for (;;) {
            const {
              done: kk
            } = await rk.read();
            if (kk) return !0;
            Yk()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(rk), Rk.removeEventListener("abort", Qk)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);