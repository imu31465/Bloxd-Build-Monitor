export const id = 292;
export const ids = [292];
export const modules = {
  42292: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => lk,
      d: () => pk,
      f: () => fk
    });
    var Xk = Ck(42283),
      Sk = Ck(7119),
      Tk = Ck(42296),
      wk = Ck(7126);
    const ik = new(Ck(42298).d)(new URL(Ck.p + Ck.u(43), Ck.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Gk = Ck(1152),
      Vk = Ck(116);
    const Yk = 3e4,
      dk = 1e4;
    let uk = null,
      Kk = !1,
      Qk = 0;
    const Jk = new Map;
    const Pk = !1;

    function xk() {
      return !Kk && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Vk.isWebKit)()
    }

    function ck(kk) {
      var ek;
      Kk || console.warn(`[loading-character] pictures are taken on the page, as their worker ${kk}`), Kk = !0, null === (ek = uk) || void 0 === ek || ek.then((kk => {
        kk.terminate()
      }), (() => {})), uk = null;
      for (const Ck of Jk.values()) Ck("failed");
      Jk.clear()
    }

    function Ak() {
      return uk ??= (async () => {
        const kk = await async function() {
          return await ik.ready(), ik.start()
        }(), ek = new Promise(((ek, Ck) => {
          kk.onmessage = Ck => {
            var Xk;
            let {
              data: Sk
            } = Ck;
            "started" !== Sk.type ? "failed" !== Sk.type ? (null === (Xk = Jk.get(Sk.id)) || void 0 === Xk || Xk(Sk.url), Jk.delete(Sk.id)) : ck(`failed a picture (${Sk.message})`) : ek(kk)
          }, kk.onerror = kk => {
            kk.preventDefault();
            const ek = kk.message || "its script did not load or run";
            ck(`stopped (${ek})`), Ck(new Error(ek))
          }
        }));
        return (0, Gk.g)(ek, Yk, `did not start in ${Yk/1e3} s`).catch((ek => {
          throw kk.terminate(), ek
        }))
      })(), uk
    }
    const yk = 480,
      Uk = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Rk(kk, ek) {
      try {
        performance.measure(kk, {
          start: ek,
          end: performance.now()
        })
      } catch {}
    }

    function lk(kk) {
      const ek = Math.min(kk.width, Math.round(kk.height * Sk.g));
      return {
        canvas: kk,
        x: Math.round((kk.width - ek) / 2),
        width: ek,
        y: 0,
        height: kk.height
      }
    }

    function pk(kk, ek, Ck, Sk) {
      let Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xk.e;
      return new Promise((Xk => {
        let ik = !1;
        const Yk = Sk => {
          Tk((() => {
            if (!ek() || !kk.isConnected) return void Xk();
            const Tk = lk(kk),
              uk = nk(Tk);
            if (null === uk) return void Xk();
            if ("od" === Ck.wanted(uk.height)) return Ck.od(), void Xk();
            const yk = (0, wk.o)(),
              pk = () => {
                Sk > 1 && ek() ? Yk(Sk - 1) : Xk()
              },
              Zk = kk => {
                const ek = performance.now();
                Ck.taken(kk, uk.height, yk), Rk(Uk.keep, ek)
              },
              ak = performance.now(),
              qk = !ik && Pk && xk() ? function(kk, ek) {
                const {
                  canvas: Ck,
                  x: Xk,
                  width: Sk
                } = kk;
                try {
                  if ((0, Vk.isBlink)()) {
                    const kk = {
                      resizeWidth: ek.width,
                      resizeHeight: ek.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Ck, Xk, 0, Sk, Ck.height, kk).then((kk => ({
                      bitmap: kk,
                      crop: {
                        x: 0,
                        width: kk.width
                      }
                    })))
                  }
                  return createImageBitmap(Ck).then((kk => ({
                    bitmap: kk,
                    crop: {
                      x: Xk,
                      width: Sk
                    }
                  })))
                } catch {
                  return null
                }
              }(Tk, uk) : null;
            if (null === qk) {
              const kk = fk(Tk);
              return Rk(Uk.page, ak), null === kk ? void pk() : (Zk(kk), void Xk())
            }
            Rk(Uk.snapshot, ak);
            (async () => {
              let kk;
              try {
                kk = await qk
              } catch {
                return ik = !0, void pk()
              }
              const ek = await async function(kk, ek, Ck, Xk) {
                let Sk = null;
                if (!Kk) try {
                  Sk = await Ak()
                } catch (Yk) {
                  ck(`did not start (${String(Yk)})`)
                }
                if (null === Sk || Kk) return kk.close(), "failed";
                const Tk = ++Qk,
                  wk = new Promise((kk => {
                    Jk.set(Tk, kk)
                  })),
                  ik = {
                    type: "picture",
                    id: Tk,
                    bitmap: kk,
                    crop: ek,
                    width: Ck,
                    height: Xk
                  };
                try {
                  Sk.postMessage(ik, [kk])
                } catch (Yk) {
                  return Jk.delete(Tk), kk.close(), ck(`refused a picture (${String(Yk)})`), "failed"
                }
                const Vk = `did not answer in ${dk/1e3} s`;
                return (0, Gk.g)(wk, dk, Vk).catch((() => (ck(Vk), "failed")))
              }(kk.bitmap, kk.crop, uk.width, uk.height).catch((() => "failed"));
              Rk(Uk.worker, ak), null !== ek && "failed" !== ek ? (Zk(ek), Xk()) : pk()
            })()
          }))
        };
        Yk(Sk)
      }))
    }

    function nk(kk) {
      let {
        width: ek,
        height: Ck
      } = kk;
      if (ek <= 0 || Ck <= 0) return null;
      const Xk = Math.min(1, yk / Ck);
      return {
        width: Math.max(1, Math.round(ek * Xk)),
        height: Math.max(1, Math.round(Ck * Xk))
      }
    }

    function fk(kk) {
      const ek = nk(kk);
      if (null === ek) return null;
      const {
        canvas: Ck,
        x: Xk,
        width: Sk,
        y: wk,
        height: ik
      } = kk, Gk = document.createElement("canvas");
      Gk.width = ek.width, Gk.height = ek.height;
      const Vk = Gk.getContext("2d", {
        willReadFrequently: !0
      });
      return Vk ? (Vk.drawImage(Ck, Xk, wk, Sk, ik, 0, 0, Gk.width, Gk.height), (0, Tk.c)(Vk.getImageData(0, 0, Gk.width, Gk.height).data) ? Gk.toDataURL("image/webp", .85) : null) : null
    }
  },
  42296: (kk, ek, Ck) => {
    function Xk(kk) {
      for (let ek = 3; ek < kk.length; ek += 4)
        if (0 !== kk[ek]) return !0;
      return !1
    }
    Ck.d(ek, {
      c: () => Xk
    })
  },
  40195: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      e: () => Vk
    });
    var Xk = Ck(2116),
      Sk = Ck(5027);

    function Tk(kk) {
      var ek;
      return {
        ...Sk.d.store,
        yaw: Sk.d.store.yaw + (null !== (ek = Xk.b[kk].previewYaw) && void 0 !== ek ? ek : 0)
      }
    }

    function wk(kk, ek) {
      kk instanceof Promise ? kk.then(ek).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : ek(kk)
    }
    class ik {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, wk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var ek;
        this.view = kk, null === (ek = this.opened) || void 0 === ek || ek.show(kk)
      }
      resize(kk, ek) {
        var Ck;
        this.size = {
          width: kk,
          height: ek
        }, null === (Ck = this.opened) || void 0 === Ck || Ck.resize(kk, ek)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Gk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), wk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [ek, Ck] of this.cosmetics) kk.setCosmetic(ek, Ck);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, ek) {
        var Ck;
        this.cosmetics.set(kk, ek), null === (Ck = this.opened) || void 0 === Ck || Ck.setCosmetic(kk, ek)
      }
      setNametag(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setNametag(kk)
      }
      playEmote(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.playEmote(kk)
      }
      setArmour(kk) {
        var ek;
        this.armour = kk, null === (ek = this.opened) || void 0 === ek || ek.setArmour(kk)
      }
      showScene(kk) {
        var ek;
        this.sceneShown = kk, null === (ek = this.opened) || void 0 === ek || ek.showScene(kk)
      }
      setParked(kk) {
        var ek;
        this.parked = kk, null === (ek = this.opened) || void 0 === ek || ek.setParked(kk)
      }
      setStill(kk) {
        var ek;
        this.still = kk, null === (ek = this.opened) || void 0 === ek || ek.setStill(kk)
      }
      setOrbit(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setZoom(kk)
      }
      async untilDrawn(kk) {
        var ek;
        await this.ready, await (null === (ek = this.opened) || void 0 === ek ? void 0 : ek.untilDrawn(kk))
      }
      async untilShown() {
        var kk, ek;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (ek = kk.untilShown) || void 0 === ek ? void 0 : ek.call(kk))
      }
      lastShown() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.lastShown()) && void 0 !== kk ? kk : null
      }
      drawWaitState() {
        var kk, ek, Ck;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (ek = (Ck = this.opened).drawWaitState) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, ek, Ck;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek || null === (Ck = ek.cantDraw) || void 0 === Ck ? void 0 : Ck.call(ek)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        this.size = Ck, null === (kk = this.opened) || void 0 === kk || kk.resize(...Ck)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Vk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ik(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ik(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ik(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, ek) {
        return new Gk(this.current().openCharacter(kk, ek))
      }
    }
  },
  40190: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk.b,
      f: () => Tk,
      h: () => Xk.e
    });
    var Xk = Ck(40195);
    class Sk {
      constructor() {
        this.client = "wasm"
      }
      open(kk) {
        return Ck.e(234).then((() => Ck(13898))).then((kk => kk.loadWasmPreviews())).then((() => {
          const ek = Xk.e.hostNow();
          if (ek === this) throw new Error("the wasm client's previews set no host");
          return kk(ek)
        }))
      }
      openMob(kk) {
        return this.open((ek => ek.openMob(kk)))
      }
      openPet(kk) {
        return this.open((ek => ek.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((ek => ek.openMobLineup(kk)))
      }
      openCharacter(kk, ek) {
        return this.open((Ck => Ck.openCharacter(kk, ek)))
      }
    }

    function Tk(kk) {
      return Xk.e.openMobLineup(kk)
    }
    Xk.e.setDefaultHost((() => new Sk))
  },
  42283: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => Zk,
      H: () => Rk,
      I: () => pk,
      e: () => rk,
      f: () => Ak,
      i: () => bk,
      m: () => nk,
      o: () => Uk,
      p: () => lk,
      s: () => yk,
      w: () => Mk,
      z: () => fk
    });
    var Xk = Ck(7862);
    const Sk = 30,
      Tk = 4,
      wk = 10,
      ik = 5,
      Gk = 3;
    let Vk = 0,
      Yk = [],
      dk = !1,
      uk = !1,
      Kk = null,
      Qk = !1,
      Jk = Number.NEGATIVE_INFINITY,
      Pk = [],
      xk = [],
      ck = [];

    function Ak() {
      0 === Vk && (dk = !1, uk = !1, Kk = null, Qk = !1), Vk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, Vk--)
      }
    }

    function yk() {
      var kk;
      let ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sk,
        Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Vk + Yk.length === 0 && (dk = !1);
      const Xk = {
        fps: ek,
        costAware: null !== (kk = Ck.costAware) && void 0 !== kk && kk
      };
      return Xk.costAware && !Yk.some(ak) && (xk = []), Yk.push(Xk), () => {
        const kk = Yk.indexOf(Xk);
        kk >= 0 && Yk.splice(kk, 1)
      }
    }

    function Uk(kk) {
      kk && !uk && (uk = !0, Kk = performance.now())
    }

    function Rk() {
      return Kk
    }

    function lk(kk) {
      Qk = kk
    }

    function pk() {
      return Qk
    }

    function nk(kk) {
      dk = kk
    }

    function fk() {
      return Vk > 0
    }

    function Zk(kk) {
      if ((0, Xk.e)(kk), Vk + Yk.length > 0) {
        const ek = qk() ? xk.length < Gk ? 0 : Math.min(...xk) : 0;
        if (dk || kk - Jk < function(kk, ek) {
            return Math.max(1e3 / kk, wk * ek)
          }(Math.min(Vk > 0 ? Sk : 1 / 0, ...Yk.map((kk => kk.fps))), ek) - Tk) return !1
      }
      return Jk = kk, !0
    }

    function ak(kk) {
      return kk.costAware
    }

    function qk() {
      return 0 === Vk && Yk.length > 0 && Yk.every(ak)
    }

    function bk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return ck.push(kk), () => (ck = ck.filter((ek => ek !== kk)), kk)
    }

    function rk(kk) {
      return Pk.push(kk), () => {
        Pk = Pk.filter((ek => ek !== kk))
      }
    }

    function Mk(kk) {
      qk() && (xk.push(kk), xk.length > ik && xk.shift());
      for (const Xk of ck) Xk.draws++, Xk.costMs += kk, Xk.maxMs = Math.max(Xk.maxMs, kk);
      if (0 === Pk.length) return;
      const ek = Pk;
      Pk = [];
      for (const Xk of ek) try {
        Xk()
      } catch (Ck) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ck)
      }
    }
  },
  42298: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    const Xk = {
      wait: function(kk) {
        return new Promise((ek => {
          setTimeout(ek, kk)
        }))
      },
      stallMs: 2e4
    };
    class Sk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk;
        this.url = kk, this.options = ek, this.timing = Ck, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
      }
      ready() {
        if (null === this.fetched) {
          const kk = new AbortController;
          this.fetchAbort = kk, this.fetched = this.fetchWithRetries(kk.signal).then((ek => (this.fetchAbort === kk && (this.fetchAbort = null), ek)))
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
        for (let ek = 0;; ek++) {
          const Ck = new URL(this.url);
          if (ek > 0 && Ck.searchParams.set("cache-bust", `${Date.now()}-${ek}`), await this.fetchWhole(Ck, kk)) return this.scriptUrl = Ck, !0;
          if (ek >= 3 || kk.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ek), kk.aborted) return !1
        }
      }
      async fetchWhole(kk, ek) {
        const Ck = new AbortController;
        let Xk;
        const Sk = () => {
            clearTimeout(Xk), Xk = setTimeout((() => {
              Ck.abort()
            }), this.timing.stallMs)
          },
          Tk = () => {
            Ck.abort()
          };
        ek.addEventListener("abort", Tk, {
          once: !0
        }), Sk();
        try {
          var wk;
          const ek = await fetch(kk, {
            signal: Ck.signal
          });
          if (!ek.ok) return !1;
          const Xk = null === (wk = ek.body) || void 0 === wk ? void 0 : wk.getReader();
          if (!Xk) return !1;
          for (;;) {
            const {
              done: kk
            } = await Xk.read();
            if (kk) return !0;
            Sk()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Xk), ek.removeEventListener("abort", Tk)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);