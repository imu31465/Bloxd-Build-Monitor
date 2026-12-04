export const id = 245;
export const ids = [245, 271];
export const modules = {
  38722: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      capturePreviewPicture: () => es,
      holdPreviewsLow: () => bs.g,
      openLiveFigure: () => Cs,
      pageRenderBackend: () => Ls.D,
      rasterNametag: () => Vs
    });
    var Ps = qs(789),
      as = qs(4016),
      Ys = qs(36498),
      bs = qs(38728),
      gs = qs(38730),
      vs = qs(4323),
      Fs = qs(38738),
      zs = qs(38740),
      Xs = qs(38841),
      ds = qs(5295);
    var os = qs(5311);
    const Bs = new(qs(38880).c)(new URL(qs.p + qs.u(43), qs.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Os = qs(1191),
      is = qs(90);
    const Ds = 3e4,
      ts = 1e4;
    let Gs = null,
      Zs = !1,
      Us = 0;
    const Qs = new Map;
    const Ws = !1;

    function Es() {
      return !Zs && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, is.isWebKit)()
    }

    function cs(ss) {
      var Ms;
      Zs || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ss}`), Zs = !0, null === (Ms = Gs) || void 0 === Ms || Ms.then((ss => {
        ss.terminate()
      }), (() => {})), Gs = null;
      for (const qs of Qs.values()) qs("failed");
      Qs.clear()
    }

    function Ss() {
      return Gs ??= (async () => {
        const ss = await async function() {
          return await Bs.ready(), Bs.start()
        }(), Ms = new Promise(((Ms, qs) => {
          ss.onmessage = qs => {
            var Ps;
            let {
              data: as
            } = qs;
            "started" !== as.type ? "failed" !== as.type ? (null === (Ps = Qs.get(as.id)) || void 0 === Ps || Ps(as.url), Qs.delete(as.id)) : cs(`failed a picture (${as.message})`) : Ms(ss)
          }, ss.onerror = ss => {
            ss.preventDefault();
            const Ms = ss.message || "its script did not load or run";
            cs(`stopped (${Ms})`), qs(new Error(Ms))
          }
        }));
        return (0, Os.l)(Ms, Ds, `did not start in ${Ds/1e3} s`).catch((Ms => {
          throw ss.terminate(), Ms
        }))
      })(), Gs
    }
    const ps = 480,
      Hs = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Ks(ss, Ms) {
      try {
        performance.measure(ss, {
          start: Ms,
          end: performance.now()
        })
      } catch {}
    }

    function ns(ss) {
      const Ms = Math.min(ss.width, Math.round(ss.height * ds.f));
      return {
        canvas: ss,
        x: Math.round((ss.width - Ms) / 2),
        width: Ms
      }
    }

    function Is(ss, Ms, qs, Ps) {
      return new Promise((as => {
        let Ys = !1;
        const gs = Ps => {
          (0, bs.c)((() => {
            if (!Ms() || !ss.isConnected) return void as();
            const bs = ns(ss),
              vs = ks(bs);
            if (null === vs) return void as();
            if ("uz" === qs.wanted(vs.height)) return qs.uz(), void as();
            const Fs = (0, os.n)(),
              zs = () => {
                Ps > 1 && Ms() ? gs(Ps - 1) : as()
              },
              Xs = ss => {
                const Ms = performance.now();
                qs.taken(ss, vs.height, Fs), Ks(Hs.keep, Ms)
              },
              ds = performance.now(),
              Bs = !Ys && Ws && Es() ? function(ss, Ms) {
                const {
                  canvas: qs,
                  x: Ps,
                  width: as
                } = ss;
                try {
                  if ((0, is.isBlink)()) {
                    const ss = {
                      resizeWidth: Ms.width,
                      resizeHeight: Ms.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(qs, Ps, 0, as, qs.height, ss).then((ss => ({
                      bitmap: ss,
                      crop: {
                        x: 0,
                        width: ss.width
                      }
                    })))
                  }
                  return createImageBitmap(qs).then((ss => ({
                    bitmap: ss,
                    crop: {
                      x: Ps,
                      width: as
                    }
                  })))
                } catch {
                  return null
                }
              }(bs, vs) : null;
            if (null === Bs) {
              const ss = xs(bs);
              return Ks(Hs.page, ds), null === ss ? void zs() : (Xs(ss), void as())
            }
            Ks(Hs.snapshot, ds);
            (async () => {
              let ss;
              try {
                ss = await Bs
              } catch {
                return Ys = !0, void zs()
              }
              const Ms = await async function(ss, Ms, qs, Ps) {
                let as = null;
                if (!Zs) try {
                  as = await Ss()
                } catch (Fs) {
                  cs(`did not start (${String(Fs)})`)
                }
                if (null === as || Zs) return ss.close(), "failed";
                const Ys = ++Us,
                  bs = new Promise((ss => {
                    Qs.set(Ys, ss)
                  })),
                  gs = {
                    type: "picture",
                    id: Ys,
                    bitmap: ss,
                    crop: Ms,
                    width: qs,
                    height: Ps
                  };
                try {
                  as.postMessage(gs, [ss])
                } catch (Fs) {
                  return Qs.delete(Ys), ss.close(), cs(`refused a picture (${String(Fs)})`), "failed"
                }
                const vs = `did not answer in ${ts/1e3} s`;
                return (0, Os.l)(bs, ts, vs).catch((() => (cs(vs), "failed")))
              }(ss.bitmap, ss.crop, vs.width, vs.height).catch((() => "failed"));
              Ks(Hs.worker, ds), null !== Ms && "failed" !== Ms ? (Xs(Ms), as()) : zs()
            })()
          }))
        };
        gs(Ps)
      }))
    }

    function ks(ss) {
      let {
        canvas: Ms,
        width: qs
      } = ss;
      if (0 === qs || 0 === Ms.height) return null;
      const Ps = Math.min(1, ps / Ms.height);
      return {
        width: Math.max(1, Math.round(qs * Ps)),
        height: Math.max(1, Math.round(Ms.height * Ps))
      }
    }

    function xs(ss) {
      const Ms = ks(ss);
      if (null === Ms) return null;
      const {
        canvas: qs,
        x: Ps,
        width: as
      } = ss, Ys = document.createElement("canvas");
      Ys.width = Ms.width, Ys.height = Ms.height;
      const bs = Ys.getContext("2d", {
        willReadFrequently: !0
      });
      return bs ? (bs.drawImage(qs, Ps, 0, as, qs.height, 0, 0, Ys.width, Ys.height), function(ss) {
        for (let Ms = 3; Ms < ss.length; Ms += 4)
          if (0 !== ss[Ms]) return !0;
        return !1
      }(bs.getImageData(0, 0, Ys.width, Ys.height).data) ? Ys.toDataURL("image/webp", .85) : null) : null
    }
    var Ls = qs(38888);
    const Ts = 16,
      ls = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: bs.y
      },
      As = 30,
      fs = 1e4,
      Rs = gs.e * ds.f / ds.b,
      ys = 40;

    function Cs(ss, Ms, qs, Fs) {
      const zs = Ys.h.openCharacter(ss, "player");
      let Xs = !1,
        ds = !1,
        os = null,
        Bs = {
          alpha: Ys.c.player.yaw,
          beta: Ys.c.player.pitch
        };
      let Os = null,
        is = null;
      const Ds = async () => {
        const ss = zs.dev.canvas(),
          Ms = await (Ps = () => ss.isConnected && function(ss) {
            const Ms = Ns(ns(ss), Ts);
            return null !== Ms && us(Ms.pixels)
          }(ss), as = bs.c, Ys = () => !Xs && zs.isReady(), gs = ls, new Promise((ss => {
            let Ms = Number.NEGATIVE_INFINITY;
            const qs = () => {
              as((() => {
                try {
                  if (!Ys()) return void ss(!1);
                  if (gs.skip()) return void ss(!0);
                  const as = gs.now();
                  if (as - Ms >= gs.minGapMs && (Ms = as, Ps())) return void ss(!0);
                  qs()
                } catch (as) {
                  console.warn("[loading-character] couldn't read a figure's frame", as), ss(!1)
                }
              }))
            };
            qs()
          })));
        var Ps, as, Ys, gs;
        return !Ms || Xs || ds || (ds = !0, qs(!0)), Ms
      };
      return zs.ready.then((() => {
        if (Xs) return !1;
        for (const bs of Ps.t) {
          var ss;
          zs.setCosmetic(bs, null !== (ss = Ms.cosmetics[bs]) && void 0 !== ss ? ss : (0, as.e)(bs))
        }
        const qs = Promise.all(Ps.t.map((ss => zs.untilDrawn(ss)))).then((() => !0)),
          Ys = new Promise((ss => {
            setTimeout((() => {
              (0, bs.c)((() => {
                ss(!1)
              }))
            }), fs)
          }));
        return Promise.race([qs, Ys])
      })).then((async ss => {
        if (!Xs && zs.isReady() && await Ds() && ss) return Is(zs.dev.canvas(), (() => !Xs && zs.isReady()), Fs, As)
      })).catch((ss => {
        console.warn("[loading-character] a figure couldn't draw", ss)
      })), {
        resize: (ss, Ms) => {
          const Ps = (0, gs.h)(ss, Ms, window.devicePixelRatio, void 0, Rs),
            as = null !== os && (os[0] !== Ps[0] || os[1] !== Ps[1]);
          os = Ps, zs.resize(ss, Ms, Rs), as && ds && (ds = !1, qs(!1), Ds())
        },
        turn: (ss, Ms) => {
          !Xs && zs.isReady() && ((ss, Ms) => {
            Bs = (0, vs.g)(Bs, ss, Ms), zs.setOrbit({
              yaw: Bs.alpha,
              pitch: Bs.beta
            })
          })(ss, Ms)
        },
        readHitMask: () => {
          var ss;
          null === (ss = is) || void 0 === ss || ss();
          const Ms = ss => {
            is = (0, bs.c)((() => {
              is = null;
              const qs = zs.dev.canvas(),
                Ps = !Xs && zs.isReady() && qs.isConnected ? function(ss) {
                  const Ms = Ns({
                    canvas: ss,
                    x: 0,
                    width: ss.width
                  }, ys);
                  if (null === Ms || !us(Ms.pixels)) return null;
                  const qs = new Uint8Array(Ms.cols * Ms.rows);
                  for (let Ps = 0; Ps < qs.length; Ps++) qs[Ps] = 0 !== Ms.pixels[4 * Ps + 3] ? 1 : 0;
                  return {
                    cols: Ms.cols,
                    rows: Ms.rows,
                    drawn: qs
                  }
                }(qs) : null;
              null !== Ps ? Os = Ps : ss > 1 && !Xs && Ms(ss - 1)
            }))
          };
          Ms(As)
        },
        hitMask: () => Os,
        close: () => {
          var ss;
          Xs = !0, null === (ss = is) || void 0 === ss || ss(), zs.close()
        }
      }
    }

    function es(ss, Ms) {
      return new Promise((qs => {
        const Ps = as => {
          (0, bs.c)((() => {
            if (!Ms()) return void qs(null);
            const Ys = ss.isConnected ? xs(ns(ss)) : null;
            null !== Ys || as <= 1 || !ss.isConnected ? qs(Ys) : Ps(as - 1)
          }))
        };
        Ps(As)
      }))
    }
    let hs = null;

    function Ns(ss, Ms) {
      let {
        canvas: qs,
        x: Ps,
        width: as
      } = ss;
      if (0 === as || 0 === qs.height) return null;
      if (hs ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === hs) return null;
      const Ys = hs.canvas;
      Ys.height = Math.min(qs.height, Ms), Ys.width = Math.max(1, Math.round(as * Ys.height / qs.height));
      const bs = hs;
      return bs.imageSmoothingQuality = "high", bs.drawImage(qs, Ps, 0, as, qs.height, 0, 0, Ys.width, Ys.height), {
        cols: Ys.width,
        rows: Ys.height,
        pixels: bs.getImageData(0, 0, Ys.width, Ys.height).data
      }
    }

    function us(ss) {
      for (let Ms = 3; Ms < ss.length; Ms += 4)
        if (0 !== ss[Ms]) return !0;
      return !1
    }
    async function Vs(ss) {
      var Ms;
      await Xs.l.load();
      const qs = {
          name: ss.name,
          info: null,
          colour: null !== (Ms = ss.nameColour) && void 0 !== Ms ? Ms : "default",
          ranks: ss.ranks,
          effects: [],
          health: null,
          Qz: null,
          hideNameSeed: null,
          player: !ss.isYou && void 0 === ss.relation
        },
        Ps = document.createElement("canvas");
      Ps.getContext("2d", {
        willReadFrequently: !0
      });
      const [as, Ys] = (0, zs.d)((0, zs.h)(Fs.b.Nametag, qs), Ps, !0);
      return 0 === as || 0 === Ys ? null : {
        src: Ps.toDataURL("image/png"),
        width: as,
        height: Ys
      }
    }
  },
  36511: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    const Ps = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      as = {
        ...Ps,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ys = {
        player: Ps,
        store: as,
        showcase: {
          ...as,
          target: [0, 1.9, 0]
        }
      }
  },
  36505: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as.b,
      e: () => Ys,
      g: () => Fs
    });
    var Ps = qs(1900),
      as = qs(36511);

    function Ys(ss) {
      var Ms;
      return {
        ...as.b.store,
        yaw: as.b.store.yaw + (null !== (Ms = Ps.b[ss].previewYaw) && void 0 !== Ms ? Ms : 0)
      }
    }

    function bs(ss, Ms) {
      ss instanceof Promise ? ss.then(Ms).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Ms(ss)
    }
    class gs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Ms;
        this.view = ss, null === (Ms = this.opened) || void 0 === Ms || Ms.show(ss)
      }
      resize(ss, Ms) {
        var qs;
        this.size = {
          width: ss,
          height: Ms
        }, null === (qs = this.opened) || void 0 === qs || qs.resize(ss, Ms)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class vs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Ms) {
        var qs;
        null === (qs = this.opened) || void 0 === qs || qs.setCosmetic(ss, Ms)
      }
      setNametag(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setNametag(ss)
      }
      playEmote(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.playEmote(ss)
      }
      setOrbit(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Ms;
        await this.ready, await (null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.untilDrawn(ss))
      }
      resize() {
        for (var ss, Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        this.size = qs, null === (ss = this.opened) || void 0 === ss || ss.resize(...qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Fs = new class {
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
        return new gs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new gs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new gs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Ms) {
        return new vs(this.current().openCharacter(ss, Ms))
      }
    }
  },
  36498: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps.c,
      e: () => Ps.e,
      h: () => Ps.g
    });
    var Ps = qs(36505);
    class as {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Ys {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new as((() => Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(315), qs.e(123), qs.e(316), qs.e(96), qs.e(93), qs.e(97), qs.e(313), qs.e(94), qs.e(95), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(340), qs.e(287), qs.e(303), qs.e(318), qs.e(321), qs.e(99), qs.e(280), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(98), qs.e(186)]).then((() => qs(44557))))), this.characterScene = new as((() => Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(315), qs.e(123), qs.e(316), qs.e(96), qs.e(93), qs.e(97), qs.e(313), qs.e(94), qs.e(95), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(340), qs.e(176), qs.e(287), qs.e(303), qs.e(318), qs.e(321), qs.e(99), qs.e(242), qs.e(280), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(269), qs.e(98), qs.e(304), qs.e(184)]).then((() => qs(44660)))))
      }
      openMob(ss) {
        return this.mobScene.run((Ms => Ms.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Ms => Ms.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Ms => Ms.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Ms) {
        return this.characterScene.run((qs => qs.openCharacterPreview(ss, Ms)))
      }
    }
    Ps.g.setDefaultHost((() => new Ys))
  },
  38730: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps,
      h: () => Ys
    });
    const Ps = 4e5,
      as = 2;

    function Ys(ss, Ms, qs) {
      let [Ys, bs] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Ms], gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ps, vs = Math.min(Number.isFinite(qs) && qs > 0 ? qs : 1, as);
      const Fs = Math.max(0, Ys, ss) * Math.max(0, bs, Ms) * vs * vs;
      return Fs > gs && (vs *= Math.sqrt(gs / Fs)), [Math.max(1, Math.floor(Math.max(0, ss) * vs)), Math.max(1, Math.floor(Math.max(0, Ms) * vs))]
    }
  },
  38728: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => zs,
      k: () => os,
      o: () => Xs,
      r: () => Ds,
      t: () => Bs,
      w: () => Os,
      y: () => ds
    });
    const Ps = 30,
      as = 4;
    let Ys = 0,
      bs = !1,
      gs = !1,
      vs = Number.NEGATIVE_INFINITY,
      Fs = [];

    function zs() {
      0 === Ys && (bs = !1, gs = !1), Ys++;
      let ss = !1;
      return () => {
        ss || (ss = !0, Ys--)
      }
    }

    function Xs(ss) {
      ss && (gs = !0)
    }

    function ds() {
      return gs
    }

    function os(ss) {
      bs = ss
    }

    function Bs() {
      return Ys > 0
    }

    function Os(ss) {
      return !(Ys > 0 && (bs || ss - vs < 1e3 / Ps - as)) && (vs = ss, !0)
    }

    function is(ss) {
      return Fs.push(ss), () => {
        Fs = Fs.filter((Ms => Ms !== ss))
      }
    }

    function Ds() {
      if (0 === Fs.length) return;
      const ss = Fs;
      Fs = [];
      for (const qs of ss) try {
        qs()
      } catch (Ms) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ms)
      }
    }
  },
  39062: (ss, Ms, qs) => {
    function Ps(ss) {
      return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
    }
    qs.d(Ms, {
      e: () => as,
      f: () => vs,
      h: () => zs,
      i: () => gs,
      k: () => bs,
      m: () => Fs,
      p: () => Ps,
      q: () => Ys
    });
    const as = "https://discord.gg/playbloxd";

    function Ys(ss, Ms) {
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
        help: `wasmUnsupported:${ss}Help${Ms?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Ms ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Ms ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ss ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function bs(ss, Ms) {
      return {
        ...Ys(ss, Ms),
        help: Ms ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
      }
    }

    function gs(ss) {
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

    function vs(ss, Ms) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Ms ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ss.code
        },
        discordLink: Ms,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Fs() {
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

    function zs(ss, Ms, qs) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: qs ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ss.reason
        },
        discordLink: null === ss.name,
        confirm: Ms ? "general:reconnect" : ss.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38880: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    const Ps = {
      wait: function(ss) {
        return new Promise((Ms => {
          setTimeout(Ms, ss)
        }))
      },
      stallMs: 2e4
    };
    class as {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps;
        this.url = ss, this.options = Ms, this.timing = qs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Ms => (this.fetchAbort === ss && (this.fetchAbort = null), Ms)))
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
        for (let Ms = 0;; Ms++) {
          const qs = new URL(this.url);
          if (Ms > 0 && qs.searchParams.set("cache-bust", `${Date.now()}-${Ms}`), await this.fetchWhole(qs, ss)) return this.scriptUrl = qs, !0;
          if (Ms >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Ms), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Ms) {
        const qs = new AbortController;
        let Ps;
        const as = () => {
            clearTimeout(Ps), Ps = setTimeout((() => {
              qs.abort()
            }), this.timing.stallMs)
          },
          Ys = () => {
            qs.abort()
          };
        Ms.addEventListener("abort", Ys, {
          once: !0
        }), as();
        try {
          var bs;
          const Ms = await fetch(ss, {
            signal: qs.signal
          });
          if (!Ms.ok) return !1;
          const Ps = null === (bs = Ms.body) || void 0 === bs ? void 0 : bs.getReader();
          if (!Ps) return !1;
          for (;;) {
            const {
              done: ss
            } = await Ps.read();
            if (ss) return !0;
            as()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Ps), Ms.removeEventListener("abort", Ys)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);