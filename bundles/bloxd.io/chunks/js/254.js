export const id = 254;
export const ids = [254];
export const modules = {
  39601: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ds,
      f: () => ys,
      i: () => zs,
      m: () => Fs
    });
    var us = Gs(39585),
      ns = Gs(5800),
      cs = Gs(39604),
      Es = Gs(5810);
    const Ks = new(Gs(39607).d)(new URL(Gs.p + Gs.u(43), Gs.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var bs = Gs(1145),
      os = Gs(100);
    const Zs = 3e4,
      Us = 1e4;
    let Ps = null,
      xs = !1,
      qs = 0;
    const ks = new Map;
    const Qs = !1;

    function Ms() {
      return !xs && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, os.isWebKit)()
    }

    function ls(ss) {
      var ws;
      xs || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ss}`), xs = !0, null === (ws = Ps) || void 0 === ws || ws.then((ss => {
        ss.terminate()
      }), (() => {})), Ps = null;
      for (const Gs of ks.values()) Gs("failed");
      ks.clear()
    }

    function Cs() {
      return Ps ??= (async () => {
        const ss = await async function() {
          return await Ks.ready(), Ks.start()
        }(), ws = new Promise(((ws, Gs) => {
          ss.onmessage = Gs => {
            var us;
            let {
              data: ns
            } = Gs;
            "started" !== ns.type ? "failed" !== ns.type ? (null === (us = ks.get(ns.id)) || void 0 === us || us(ns.url), ks.delete(ns.id)) : ls(`failed a picture (${ns.message})`) : ws(ss)
          }, ss.onerror = ss => {
            ss.preventDefault();
            const ws = ss.message || "its script did not load or run";
            ls(`stopped (${ws})`), Gs(new Error(ws))
          }
        }));
        return (0, bs.l)(ws, Zs, `did not start in ${Zs/1e3} s`).catch((ws => {
          throw ss.terminate(), ws
        }))
      })(), Ps
    }
    const ms = 480,
      gs = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function rs(ss, ws) {
      try {
        performance.measure(ss, {
          start: ws,
          end: performance.now()
        })
      } catch {}
    }

    function Ds(ss) {
      const ws = Math.min(ss.width, Math.round(ss.height * ns.d));
      return {
        canvas: ss,
        x: Math.round((ss.width - ws) / 2),
        width: ws,
        y: 0,
        height: ss.height
      }
    }

    function ys(ss, ws, Gs, ns) {
      return new Promise((cs => {
        let Ks = !1;
        const Zs = ns => {
          (0, us.c)((() => {
            if (!ws() || !ss.isConnected) return void cs();
            const us = Ds(ss),
              Ps = Fs(us);
            if (null === Ps) return void cs();
            if ("Uo" === Gs.wanted(Ps.height)) return Gs.Uo(), void cs();
            const ms = (0, Es.n)(),
              ys = () => {
                ns > 1 && ws() ? Zs(ns - 1) : cs()
              },
              Os = ss => {
                const ws = performance.now();
                Gs.taken(ss, Ps.height, ms), rs(gs.keep, ws)
              },
              Is = performance.now(),
              es = !Ks && Qs && Ms() ? function(ss, ws) {
                const {
                  canvas: Gs,
                  x: us,
                  width: ns
                } = ss;
                try {
                  if ((0, os.isBlink)()) {
                    const ss = {
                      resizeWidth: ws.width,
                      resizeHeight: ws.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Gs, us, 0, ns, Gs.height, ss).then((ss => ({
                      bitmap: ss,
                      crop: {
                        x: 0,
                        width: ss.width
                      }
                    })))
                  }
                  return createImageBitmap(Gs).then((ss => ({
                    bitmap: ss,
                    crop: {
                      x: us,
                      width: ns
                    }
                  })))
                } catch {
                  return null
                }
              }(us, Ps) : null;
            if (null === es) {
              const ss = zs(us);
              return rs(gs.page, Is), null === ss ? void ys() : (Os(ss), void cs())
            }
            rs(gs.snapshot, Is);
            (async () => {
              let ss;
              try {
                ss = await es
              } catch {
                return Ks = !0, void ys()
              }
              const ws = await async function(ss, ws, Gs, us) {
                let ns = null;
                if (!xs) try {
                  ns = await Cs()
                } catch (Zs) {
                  ls(`did not start (${String(Zs)})`)
                }
                if (null === ns || xs) return ss.close(), "failed";
                const cs = ++qs,
                  Es = new Promise((ss => {
                    ks.set(cs, ss)
                  })),
                  Ks = {
                    type: "picture",
                    id: cs,
                    bitmap: ss,
                    crop: ws,
                    width: Gs,
                    height: us
                  };
                try {
                  ns.postMessage(Ks, [ss])
                } catch (Zs) {
                  return ks.delete(cs), ss.close(), ls(`refused a picture (${String(Zs)})`), "failed"
                }
                const os = `did not answer in ${Us/1e3} s`;
                return (0, bs.l)(Es, Us, os).catch((() => (ls(os), "failed")))
              }(ss.bitmap, ss.crop, Ps.width, Ps.height).catch((() => "failed"));
              rs(gs.worker, Is), null !== ws && "failed" !== ws ? (Os(ws), cs()) : ys()
            })()
          }))
        };
        Zs(ns)
      }))
    }

    function Fs(ss) {
      let {
        width: ws,
        height: Gs
      } = ss;
      if (ws <= 0 || Gs <= 0) return null;
      const us = Math.min(1, ms / Gs);
      return {
        width: Math.max(1, Math.round(ws * us)),
        height: Math.max(1, Math.round(Gs * us))
      }
    }

    function zs(ss) {
      const ws = Fs(ss);
      if (null === ws) return null;
      const {
        canvas: Gs,
        x: us,
        width: ns,
        y: Es,
        height: Ks
      } = ss, bs = document.createElement("canvas");
      bs.width = ws.width, bs.height = ws.height;
      const os = bs.getContext("2d", {
        willReadFrequently: !0
      });
      return os ? (os.drawImage(Gs, us, Es, ns, Ks, 0, 0, bs.width, bs.height), (0, cs.c)(os.getImageData(0, 0, bs.width, bs.height).data) ? bs.toDataURL("image/webp", .85) : null) : null
    }
  },
  39604: (ss, ws, Gs) => {
    function us(ss) {
      for (let ws = 3; ws < ss.length; ws += 4)
        if (0 !== ss[ws]) return !0;
      return !1
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  37408: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    const us = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ns = {
        ...us,
        radius: 33,
        target: [0, 3.9, 0]
      },
      cs = {
        player: us,
        store: ns,
        showcase: {
          ...ns,
          target: [0, 1.9, 0]
        }
      }
  },
  37401: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => os
    });
    var us = Gs(1860),
      ns = Gs(37408);

    function cs(ss) {
      var ws;
      return {
        ...ns.e.store,
        yaw: ns.e.store.yaw + (null !== (ws = us.d[ss].previewYaw) && void 0 !== ws ? ws : 0)
      }
    }

    function Es(ss, ws) {
      ss instanceof Promise ? ss.then(ws).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ws(ss)
    }
    class Ks {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Es(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ws;
        this.view = ss, null === (ws = this.opened) || void 0 === ws || ws.show(ss)
      }
      resize(ss, ws) {
        var Gs;
        this.size = {
          width: ss,
          height: ws
        }, null === (Gs = this.opened) || void 0 === Gs || Gs.resize(ss, ws)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class bs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Es(ss, (ss => {
          if (this.closed) ss.close();
          else {
            this.opened = ss, null !== this.size && ss.resize(...this.size);
            for (const [ws, Gs] of this.cosmetics) ss.setCosmetic(ws, Gs);
            null !== this.armour && ss.setArmour(this.armour), this.still && ss.setStill(!0), this.parked && ss.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ws;
        return null !== (ss = null === (ws = this.opened) || void 0 === ws ? void 0 : ws.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ws) {
        var Gs;
        this.cosmetics.set(ss, ws), null === (Gs = this.opened) || void 0 === Gs || Gs.setCosmetic(ss, ws)
      }
      setNametag(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.setNametag(ss)
      }
      playEmote(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.playEmote(ss)
      }
      setArmour(ss) {
        var ws;
        this.armour = ss, null === (ws = this.opened) || void 0 === ws || ws.setArmour(ss)
      }
      setParked(ss) {
        var ws;
        this.parked = ss, null === (ws = this.opened) || void 0 === ws || ws.setParked(ss)
      }
      setStill(ss) {
        var ws;
        this.still = ss, null === (ws = this.opened) || void 0 === ws || ws.setStill(ss)
      }
      setOrbit(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ws;
        await this.ready, await (null === (ws = this.opened) || void 0 === ws ? void 0 : ws.untilDrawn(ss))
      }
      resize() {
        for (var ss, ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        this.size = Gs, null === (ss = this.opened) || void 0 === ss || ss.resize(...Gs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const os = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ss) {
        this.host = ss
      }
      setDefaultHost(ss) {
        this.makeDefault = ss
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ss) {
        return new Ks(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Ks(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Ks(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ws) {
        return new bs(this.current().openCharacter(ss, ws))
      }
    }
  },
  37396: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us.c,
      f: () => Es,
      i: () => us.d
    });
    var us = Gs(37401);
    class ns {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class cs {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ns((() => Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(326), Gs.e(96), Gs.e(97), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), Gs.e(354), Gs.e(301), Gs.e(316), Gs.e(331), Gs.e(334), Gs.e(101), Gs.e(289), Gs.e(292), Gs.e(125), Gs.e(229), Gs.e(146), Gs.e(100), Gs.e(191)]).then((() => Gs(45521))))), this.characterScene = new ns((() => Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(326), Gs.e(96), Gs.e(97), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(180), Gs.e(325), Gs.e(354), Gs.e(301), Gs.e(316), Gs.e(331), Gs.e(334), Gs.e(101), Gs.e(251), Gs.e(289), Gs.e(292), Gs.e(280), Gs.e(125), Gs.e(229), Gs.e(146), Gs.e(100), Gs.e(317), Gs.e(190)]).then((() => Gs(45625)))))
      }
      openMob(ss) {
        return this.mobScene.run((ws => ws.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((ws => ws.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((ws => ws.openMobLineupPreview(ss)))
      }
      openCharacter(ss, ws) {
        return this.characterScene.run((Gs => Gs.openCharacterPreview(ss, ws)))
      }
    }

    function Es(ss) {
      return us.d.openMobLineup(ss)
    }
    us.d.setDefaultHost((() => new cs))
  },
  39585: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ls,
      g: () => Us,
      i: () => ks,
      m: () => xs,
      n: () => Ps,
      r: () => Cs,
      s: () => Qs,
      u: () => Ms,
      x: () => qs
    });
    const us = 30,
      ns = 4;
    let cs = 0,
      Es = [],
      Ks = !1,
      bs = !1,
      os = Number.NEGATIVE_INFINITY,
      Zs = [];

    function Us() {
      0 === cs && (Ks = !1, bs = !1), cs++;
      let ss = !1;
      return () => {
        ss || (ss = !0, cs--)
      }
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : us;
      cs + Es.length === 0 && (Ks = !1);
      const ws = {
        fps: ss
      };
      return Es.push(ws), () => {
        const ss = Es.indexOf(ws);
        ss >= 0 && Es.splice(ss, 1)
      }
    }

    function xs(ss) {
      ss && (bs = !0)
    }

    function qs() {
      return bs
    }

    function ks(ss) {
      Ks = ss
    }

    function Qs() {
      return cs > 0
    }

    function Ms(ss) {
      return !(cs + Es.length > 0 && (Ks || ss - os < 1e3 / Math.min(cs > 0 ? us : 1 / 0, ...Es.map((ss => ss.fps))) - ns)) && (os = ss, !0)
    }

    function ls(ss) {
      return Zs.push(ss), () => {
        Zs = Zs.filter((ws => ws !== ss))
      }
    }

    function Cs() {
      if (0 === Zs.length) return;
      const ss = Zs;
      Zs = [];
      for (const Gs of ss) try {
        Gs()
      } catch (ws) {
        console.warn("[bloxd-previews] an after-draw callback threw", ws)
      }
    }
  },
  39607: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    const us = {
      wait: function(ss) {
        return new Promise((ws => {
          setTimeout(ws, ss)
        }))
      },
      stallMs: 2e4
    };
    class ns {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us;
        this.url = ss, this.options = ws, this.timing = Gs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((ws => (this.fetchAbort === ss && (this.fetchAbort = null), ws)))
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
      async fetchWithRetries(ss) {
        for (let ws = 0;; ws++) {
          const Gs = new URL(this.url);
          if (ws > 0 && Gs.searchParams.set("cache-bust", `${Date.now()}-${ws}`), await this.fetchWhole(Gs, ss)) return this.scriptUrl = Gs, !0;
          if (ws >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ws), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, ws) {
        const Gs = new AbortController;
        let us;
        const ns = () => {
            clearTimeout(us), us = setTimeout((() => {
              Gs.abort()
            }), this.timing.stallMs)
          },
          cs = () => {
            Gs.abort()
          };
        ws.addEventListener("abort", cs, {
          once: !0
        }), ns();
        try {
          var Es;
          const ws = await fetch(ss, {
            signal: Gs.signal
          });
          if (!ws.ok) return !1;
          const us = null === (Es = ws.body) || void 0 === Es ? void 0 : Es.getReader();
          if (!us) return !1;
          for (;;) {
            const {
              done: ss
            } = await us.read();
            if (ss) return !0;
            ns()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(us), ws.removeEventListener("abort", cs)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);