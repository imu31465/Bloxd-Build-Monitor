export const id = 245;
export const ids = [245, 271];
export const modules = {
  38926: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      capturePreviewPicture: () => Qs,
      holdPreviewsLow: () => Ys.g,
      openLiveFigure: () => Is,
      pageRenderBackend: () => Cs.F,
      rasterNametag: () => Ms
    });
    var fs = xs(776),
      Bs = xs(4029),
      Gs = xs(36740),
      Ys = xs(38935),
      Xs = xs(38941),
      rs = xs(4357),
      Es = xs(38950),
      qs = xs(38952),
      Ns = xs(39059),
      Ks = xs(5348);
    var ws = xs(5354);
    const Ls = new(xs(39095).e)(new URL(xs.p + xs.u(43), xs.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Vs = xs(1176),
      Fs = xs(117);
    const is = 3e4,
      Os = 1e4;
    let ps = null,
      us = !1,
      gs = 0;
    const es = new Map;
    const Rs = !1;

    function Ss() {
      return !us && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Fs.isWebKit)()
    }

    function bs(ss) {
      var ds;
      us || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ss}`), us = !0, null === (ds = ps) || void 0 === ds || ds.then((ss => {
        ss.terminate()
      }), (() => {})), ps = null;
      for (const xs of es.values()) xs("failed");
      es.clear()
    }

    function Ws() {
      return ps ??= (async () => {
        const ss = await async function() {
          return await Ls.ready(), Ls.start()
        }(), ds = new Promise(((ds, xs) => {
          ss.onmessage = xs => {
            var fs;
            let {
              data: Bs
            } = xs;
            "started" !== Bs.type ? "failed" !== Bs.type ? (null === (fs = es.get(Bs.id)) || void 0 === fs || fs(Bs.url), es.delete(Bs.id)) : bs(`failed a picture (${Bs.message})`) : ds(ss)
          }, ss.onerror = ss => {
            ss.preventDefault();
            const ds = ss.message || "its script did not load or run";
            bs(`stopped (${ds})`), xs(new Error(ds))
          }
        }));
        return (0, Vs.j)(ds, is, `did not start in ${is/1e3} s`).catch((ds => {
          throw ss.terminate(), ds
        }))
      })(), ps
    }
    const cs = 480,
      Hs = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function vs(ss, ds) {
      try {
        performance.measure(ss, {
          start: ds,
          end: performance.now()
        })
      } catch {}
    }

    function Us(ss) {
      const ds = Math.min(ss.width, Math.round(ss.height * Ks.i));
      return {
        canvas: ss,
        x: Math.round((ss.width - ds) / 2),
        width: ds
      }
    }

    function Ts(ss, ds, xs, fs) {
      return new Promise((Bs => {
        let Gs = !1;
        const Xs = fs => {
          (0, Ys.c)((() => {
            if (!ds() || !ss.isConnected) return void Bs();
            const Ys = Us(ss),
              rs = ys(Ys);
            if (null === rs) return void Bs();
            if ("KE" === xs.wanted(rs.height)) return xs.KE(), void Bs();
            const Es = (0, ws.p)(),
              qs = () => {
                fs > 1 && ds() ? Xs(fs - 1) : Bs()
              },
              Ns = ss => {
                const ds = performance.now();
                xs.taken(ss, rs.height, Es), vs(Hs.keep, ds)
              },
              Ks = performance.now(),
              Ls = !Gs && Rs && Ss() ? function(ss, ds) {
                const {
                  canvas: xs,
                  x: fs,
                  width: Bs
                } = ss;
                try {
                  if ((0, Fs.isBlink)()) {
                    const ss = {
                      resizeWidth: ds.width,
                      resizeHeight: ds.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(xs, fs, 0, Bs, xs.height, ss).then((ss => ({
                      bitmap: ss,
                      crop: {
                        x: 0,
                        width: ss.width
                      }
                    })))
                  }
                  return createImageBitmap(xs).then((ss => ({
                    bitmap: ss,
                    crop: {
                      x: fs,
                      width: Bs
                    }
                  })))
                } catch {
                  return null
                }
              }(Ys, rs) : null;
            if (null === Ls) {
              const ss = Zs(Ys);
              return vs(Hs.page, Ks), null === ss ? void qs() : (Ns(ss), void Bs())
            }
            vs(Hs.snapshot, Ks);
            (async () => {
              let ss;
              try {
                ss = await Ls
              } catch {
                return Gs = !0, void qs()
              }
              const ds = await async function(ss, ds, xs, fs) {
                let Bs = null;
                if (!us) try {
                  Bs = await Ws()
                } catch (Es) {
                  bs(`did not start (${String(Es)})`)
                }
                if (null === Bs || us) return ss.close(), "failed";
                const Gs = ++gs,
                  Ys = new Promise((ss => {
                    es.set(Gs, ss)
                  })),
                  Xs = {
                    type: "picture",
                    id: Gs,
                    bitmap: ss,
                    crop: ds,
                    width: xs,
                    height: fs
                  };
                try {
                  Bs.postMessage(Xs, [ss])
                } catch (Es) {
                  return es.delete(Gs), ss.close(), bs(`refused a picture (${String(Es)})`), "failed"
                }
                const rs = `did not answer in ${Os/1e3} s`;
                return (0, Vs.j)(Ys, Os, rs).catch((() => (bs(rs), "failed")))
              }(ss.bitmap, ss.crop, rs.width, rs.height).catch((() => "failed"));
              vs(Hs.worker, Ks), null !== ds && "failed" !== ds ? (Ns(ds), Bs()) : qs()
            })()
          }))
        };
        Xs(fs)
      }))
    }

    function ys(ss) {
      let {
        canvas: ds,
        width: xs
      } = ss;
      if (0 === xs || 0 === ds.height) return null;
      const fs = Math.min(1, cs / ds.height);
      return {
        width: Math.max(1, Math.round(xs * fs)),
        height: Math.max(1, Math.round(ds.height * fs))
      }
    }

    function Zs(ss) {
      const ds = ys(ss);
      if (null === ds) return null;
      const {
        canvas: xs,
        x: fs,
        width: Bs
      } = ss, Gs = document.createElement("canvas");
      Gs.width = ds.width, Gs.height = ds.height;
      const Ys = Gs.getContext("2d", {
        willReadFrequently: !0
      });
      return Ys ? (Ys.drawImage(xs, fs, 0, Bs, xs.height, 0, 0, Gs.width, Gs.height), function(ss) {
        for (let ds = 3; ds < ss.length; ds += 4)
          if (0 !== ss[ds]) return !0;
        return !1
      }(Ys.getImageData(0, 0, Gs.width, Gs.height).data) ? Gs.toDataURL("image/webp", .85) : null) : null
    }
    var Cs = xs(39097);
    const As = 16,
      zs = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Ys.q
      },
      as = 30,
      ls = 1e4,
      os = Xs.e * Ks.i / Ks.e,
      ms = 40;

    function Is(ss, ds, xs, Es) {
      const qs = Gs.j.openCharacter(ss, "player");
      let Ns = !1,
        Ks = !1,
        ws = null,
        Ls = {
          alpha: Gs.b.player.yaw,
          beta: Gs.b.player.pitch
        };
      let Vs = null,
        Fs = null;
      const is = async () => {
        const ss = qs.dev.canvas(),
          ds = await (fs = () => ss.isConnected && function(ss) {
            const ds = Ps(Us(ss), As);
            return null !== ds && ns(ds.pixels)
          }(ss), Bs = Ys.c, Gs = () => !Ns && qs.isReady(), Xs = zs, new Promise((ss => {
            let ds = Number.NEGATIVE_INFINITY;
            const xs = () => {
              Bs((() => {
                try {
                  if (!Gs()) return void ss(!1);
                  if (Xs.skip()) return void ss(!0);
                  const Bs = Xs.now();
                  if (Bs - ds >= Xs.minGapMs && (ds = Bs, fs())) return void ss(!0);
                  xs()
                } catch (Bs) {
                  console.warn("[loading-character] couldn't read a figure's frame", Bs), ss(!1)
                }
              }))
            };
            xs()
          })));
        var fs, Bs, Gs, Xs;
        return !ds || Ns || Ks || (Ks = !0, xs(!0)), ds
      };
      return qs.ready.then((() => {
        if (Ns) return !1;
        for (const Ys of fs.v) {
          var ss;
          qs.setCosmetic(Ys, null !== (ss = ds.cosmetics[Ys]) && void 0 !== ss ? ss : (0, Bs.b)(Ys))
        }
        const xs = Promise.all(fs.v.map((ss => qs.untilDrawn(ss)))).then((() => !0)),
          Gs = new Promise((ss => {
            setTimeout((() => {
              (0, Ys.c)((() => {
                ss(!1)
              }))
            }), ls)
          }));
        return Promise.race([xs, Gs])
      })).then((async ss => {
        if (!Ns && qs.isReady() && await is() && ss) return Ts(qs.dev.canvas(), (() => !Ns && qs.isReady()), Es, as)
      })).catch((ss => {
        console.warn("[loading-character] a figure couldn't draw", ss)
      })), {
        resize: (ss, ds) => {
          const fs = (0, Xs.i)(ss, ds, window.devicePixelRatio, void 0, os),
            Bs = null !== ws && (ws[0] !== fs[0] || ws[1] !== fs[1]);
          ws = fs, qs.resize(ss, ds, os), Bs && Ks && (Ks = !1, xs(!1), is())
        },
        turn: (ss, ds) => {
          !Ns && qs.isReady() && ((ss, ds) => {
            Ls = (0, rs.i)(Ls, ss, ds), qs.setOrbit({
              yaw: Ls.alpha,
              pitch: Ls.beta
            })
          })(ss, ds)
        },
        readHitMask: () => {
          var ss;
          null === (ss = Fs) || void 0 === ss || ss();
          const ds = ss => {
            Fs = (0, Ys.c)((() => {
              Fs = null;
              const xs = qs.dev.canvas(),
                fs = !Ns && qs.isReady() && xs.isConnected ? function(ss) {
                  const ds = Ps({
                    canvas: ss,
                    x: 0,
                    width: ss.width
                  }, ms);
                  if (null === ds || !ns(ds.pixels)) return null;
                  const xs = new Uint8Array(ds.cols * ds.rows);
                  for (let fs = 0; fs < xs.length; fs++) xs[fs] = 0 !== ds.pixels[4 * fs + 3] ? 1 : 0;
                  return {
                    cols: ds.cols,
                    rows: ds.rows,
                    drawn: xs
                  }
                }(xs) : null;
              null !== fs ? Vs = fs : ss > 1 && !Ns && ds(ss - 1)
            }))
          };
          ds(as)
        },
        hitMask: () => Vs,
        close: () => {
          var ss;
          Ns = !0, null === (ss = Fs) || void 0 === ss || ss(), qs.close()
        }
      }
    }

    function Qs(ss, ds) {
      return new Promise((xs => {
        const fs = Bs => {
          (0, Ys.c)((() => {
            if (!ds()) return void xs(null);
            const Gs = ss.isConnected ? Zs(Us(ss)) : null;
            null !== Gs || Bs <= 1 || !ss.isConnected ? xs(Gs) : fs(Bs - 1)
          }))
        };
        fs(as)
      }))
    }
    let ks = null;

    function Ps(ss, ds) {
      let {
        canvas: xs,
        x: fs,
        width: Bs
      } = ss;
      if (0 === Bs || 0 === xs.height) return null;
      if (ks ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === ks) return null;
      const Gs = ks.canvas;
      Gs.height = Math.min(xs.height, ds), Gs.width = Math.max(1, Math.round(Bs * Gs.height / xs.height));
      const Ys = ks;
      return Ys.imageSmoothingQuality = "high", Ys.drawImage(xs, fs, 0, Bs, xs.height, 0, 0, Gs.width, Gs.height), {
        cols: Gs.width,
        rows: Gs.height,
        pixels: Ys.getImageData(0, 0, Gs.width, Gs.height).data
      }
    }

    function ns(ss) {
      for (let ds = 3; ds < ss.length; ds += 4)
        if (0 !== ss[ds]) return !0;
      return !1
    }
    async function Ms(ss) {
      var ds;
      await Ns.h.load();
      const xs = {
          name: ss.name,
          info: null,
          colour: null !== (ds = ss.nameColour) && void 0 !== ds ? ds : "default",
          ranks: ss.ranks,
          effects: [],
          health: null,
          FX: null,
          hideNameSeed: null,
          player: !ss.isYou && void 0 === ss.relation
        },
        fs = document.createElement("canvas");
      fs.getContext("2d", {
        willReadFrequently: !0
      });
      const [Bs, Gs] = (0, qs.b)((0, qs.f)(Es.c.Nametag, xs), fs, !0);
      return 0 === Bs || 0 === Gs ? null : {
        src: fs.toDataURL("image/png"),
        width: Bs,
        height: Gs
      }
    }
  },
  36745: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    const fs = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Bs = {
        ...fs,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Gs = {
        player: fs,
        store: Bs,
        showcase: {
          ...Bs,
          target: [0, 1.9, 0]
        }
      }
  },
  36742: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs.d,
      f: () => Gs,
      h: () => Es
    });
    var fs = xs(1890),
      Bs = xs(36745);

    function Gs(ss) {
      var ds;
      return {
        ...Bs.d.store,
        yaw: Bs.d.store.yaw + (null !== (ds = fs.d[ss].previewYaw) && void 0 !== ds ? ds : 0)
      }
    }

    function Ys(ss, ds) {
      ss instanceof Promise ? ss.then(ds).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ds(ss)
    }
    class Xs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ds;
        this.view = ss, null === (ds = this.opened) || void 0 === ds || ds.show(ss)
      }
      resize(ss, ds) {
        var xs;
        this.size = {
          width: ss,
          height: ds
        }, null === (xs = this.opened) || void 0 === xs || xs.resize(ss, ds)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class rs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ds;
        return null !== (ss = null === (ds = this.opened) || void 0 === ds ? void 0 : ds.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ds) {
        var xs;
        null === (xs = this.opened) || void 0 === xs || xs.setCosmetic(ss, ds)
      }
      setNametag(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setNametag(ss)
      }
      playEmote(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.playEmote(ss)
      }
      setOrbit(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ds;
        await this.ready, await (null === (ds = this.opened) || void 0 === ds ? void 0 : ds.untilDrawn(ss))
      }
      resize() {
        for (var ss, ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        this.size = xs, null === (ss = this.opened) || void 0 === ss || ss.resize(...xs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Es = new class {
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
        return new Xs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Xs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Xs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ds) {
        return new rs(this.current().openCharacter(ss, ds))
      }
    }
  },
  36740: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs.e,
      f: () => fs.f,
      j: () => fs.h
    });
    var fs = xs(36742);
    class Bs {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Gs {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Bs((() => Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(316), xs.e(123), xs.e(317), xs.e(96), xs.e(93), xs.e(97), xs.e(314), xs.e(94), xs.e(95), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(341), xs.e(288), xs.e(304), xs.e(319), xs.e(322), xs.e(99), xs.e(281), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(98), xs.e(186)]).then((() => xs(44802))))), this.characterScene = new Bs((() => Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(316), xs.e(123), xs.e(317), xs.e(96), xs.e(93), xs.e(97), xs.e(314), xs.e(94), xs.e(95), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(341), xs.e(176), xs.e(288), xs.e(304), xs.e(319), xs.e(322), xs.e(99), xs.e(242), xs.e(281), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(269), xs.e(98), xs.e(305), xs.e(184)]).then((() => xs(44916)))))
      }
      openMob(ss) {
        return this.mobScene.run((ds => ds.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((ds => ds.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((ds => ds.openMobLineupPreview(ss)))
      }
      openCharacter(ss, ds) {
        return this.characterScene.run((xs => xs.openCharacterPreview(ss, ds)))
      }
    }
    fs.h.setDefaultHost((() => new Gs))
  },
  38941: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs,
      i: () => Gs
    });
    const fs = 4e5,
      Bs = 2;

    function Gs(ss, ds, xs) {
      let [Gs, Ys] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ds], Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fs, rs = Math.min(Number.isFinite(xs) && xs > 0 ? xs : 1, Bs);
      const Es = Math.max(0, Gs, ss) * Math.max(0, Ys, ds) * rs * rs;
      return Es > Xs && (rs *= Math.sqrt(Xs / Es)), [Math.max(1, Math.floor(Math.max(0, ss) * rs)), Math.max(1, Math.floor(Math.max(0, ds) * rs))]
    }
  },
  38935: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Fs,
      g: () => qs,
      h: () => ws,
      i: () => Ns,
      j: () => is,
      k: () => Ls,
      o: () => Vs,
      q: () => Ks
    });
    const fs = 30,
      Bs = 4;
    let Gs = 0,
      Ys = !1,
      Xs = !1,
      rs = Number.NEGATIVE_INFINITY,
      Es = [];

    function qs() {
      0 === Gs && (Ys = !1, Xs = !1), Gs++;
      let ss = !1;
      return () => {
        ss || (ss = !0, Gs--)
      }
    }

    function Ns(ss) {
      ss && (Xs = !0)
    }

    function Ks() {
      return Xs
    }

    function ws(ss) {
      Ys = ss
    }

    function Ls() {
      return Gs > 0
    }

    function Vs(ss) {
      return !(Gs > 0 && (Ys || ss - rs < 1e3 / fs - Bs)) && (rs = ss, !0)
    }

    function Fs(ss) {
      return Es.push(ss), () => {
        Es = Es.filter((ds => ds !== ss))
      }
    }

    function is() {
      if (0 === Es.length) return;
      const ss = Es;
      Es = [];
      for (const xs of ss) try {
        xs()
      } catch (ds) {
        console.warn("[bloxd-previews] an after-draw callback threw", ds)
      }
    }
  },
  39299: (ss, ds, xs) => {
    function fs(ss) {
      return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
    }
    xs.d(ds, {
      d: () => Bs,
      f: () => rs,
      h: () => qs,
      k: () => Xs,
      l: () => Ys,
      m: () => Es,
      n: () => fs,
      p: () => Gs
    });
    const Bs = "https://discord.gg/playbloxd";

    function Gs(ss, ds) {
      return "download" === ss ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ss || "noContext" === ss || "graphicsLost" === ss ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ss}Title`,
        help: `wasmUnsupported:${ss}Help${ds?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: ds ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: ds ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ss ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Ys(ss, ds) {
      return {
        ...Gs(ss, ds),
        help: ds ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
      }
    }

    function Xs(ss) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ss}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function rs(ss, ds) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: ds ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ss.code
        },
        discordLink: ds,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Es() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function qs(ss, ds, xs) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: xs ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ss.reason
        },
        discordLink: null === ss.name,
        confirm: ds ? "general:reconnect" : ss.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39095: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    const fs = {
      wait: function(ss) {
        return new Promise((ds => {
          setTimeout(ds, ss)
        }))
      },
      stallMs: 2e4
    };
    class Bs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs;
        this.url = ss, this.options = ds, this.timing = xs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((ds => (this.fetchAbort === ss && (this.fetchAbort = null), ds)))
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
        for (let ds = 0;; ds++) {
          const xs = new URL(this.url);
          if (ds > 0 && xs.searchParams.set("cache-bust", `${Date.now()}-${ds}`), await this.fetchWhole(xs, ss)) return this.scriptUrl = xs, !0;
          if (ds >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ds), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, ds) {
        const xs = new AbortController;
        let fs;
        const Bs = () => {
            clearTimeout(fs), fs = setTimeout((() => {
              xs.abort()
            }), this.timing.stallMs)
          },
          Gs = () => {
            xs.abort()
          };
        ds.addEventListener("abort", Gs, {
          once: !0
        }), Bs();
        try {
          var Ys;
          const ds = await fetch(ss, {
            signal: xs.signal
          });
          if (!ds.ok) return !1;
          const fs = null === (Ys = ds.body) || void 0 === Ys ? void 0 : Ys.getReader();
          if (!fs) return !1;
          for (;;) {
            const {
              done: ss
            } = await fs.read();
            if (ss) return !0;
            Bs()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(fs), ds.removeEventListener("abort", Gs)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);