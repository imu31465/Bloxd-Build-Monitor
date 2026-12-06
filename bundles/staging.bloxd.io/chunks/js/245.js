export const id = 245;
export const ids = [245, 271];
export const modules = {
  38876: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      capturePreviewPicture: () => Zs,
      holdPreviewsLow: () => Ps.d,
      openLiveFigure: () => rs,
      pageRenderBackend: () => Rs.C,
      rasterNametag: () => ds
    });
    var ks = ts(727),
      os = ts(4059),
      Es = ts(36597),
      Ps = ts(38883),
      Os = ts(38885),
      zs = ts(4400),
      hs = ts(38888),
      ps = ts(38896),
      xs = ts(38998),
      Ds = ts(5396);
    var qs = ts(5403);
    const fs = new(ts(39039).d)(new URL(ts.p + ts.u(43), ts.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Hs = ts(1170),
      Ts = ts(91);
    const Ms = 3e4,
      ws = 1e4;
    let Xs = null,
      As = !1,
      Ss = 0;
    const us = new Map;
    const ns = !1;

    function vs() {
      return !As && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Ts.isWebKit)()
    }

    function ls(ss) {
      var Cs;
      As || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ss}`), As = !0, null === (Cs = Xs) || void 0 === Cs || Cs.then((ss => {
        ss.terminate()
      }), (() => {})), Xs = null;
      for (const ts of us.values()) ts("failed");
      us.clear()
    }

    function Vs() {
      return Xs ??= (async () => {
        const ss = await async function() {
          return await fs.ready(), fs.start()
        }(), Cs = new Promise(((Cs, ts) => {
          ss.onmessage = ts => {
            var ks;
            let {
              data: os
            } = ts;
            "started" !== os.type ? "failed" !== os.type ? (null === (ks = us.get(os.id)) || void 0 === ks || ks(os.url), us.delete(os.id)) : ls(`failed a picture (${os.message})`) : Cs(ss)
          }, ss.onerror = ss => {
            ss.preventDefault();
            const Cs = ss.message || "its script did not load or run";
            ls(`stopped (${Cs})`), ts(new Error(Cs))
          }
        }));
        return (0, Hs.k)(Cs, Ms, `did not start in ${Ms/1e3} s`).catch((Cs => {
          throw ss.terminate(), Cs
        }))
      })(), Xs
    }
    const Gs = 480,
      as = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Fs(ss, Cs) {
      try {
        performance.measure(ss, {
          start: Cs,
          end: performance.now()
        })
      } catch {}
    }

    function Bs(ss) {
      const Cs = Math.min(ss.width, Math.round(ss.height * Ds.g));
      return {
        canvas: ss,
        x: Math.round((ss.width - Cs) / 2),
        width: Cs
      }
    }

    function bs(ss, Cs, ts, ks) {
      return new Promise((os => {
        let Es = !1;
        const Os = ks => {
          (0, Ps.b)((() => {
            if (!Cs() || !ss.isConnected) return void os();
            const Ps = Bs(ss),
              zs = cs(Ps);
            if (null === zs) return void os();
            if ("Gx" === ts.wanted(zs.height)) return ts.Gx(), void os();
            const hs = (0, qs.r)(),
              ps = () => {
                ks > 1 && Cs() ? Os(ks - 1) : os()
              },
              xs = ss => {
                const Cs = performance.now();
                ts.taken(ss, zs.height, hs), Fs(as.keep, Cs)
              },
              Ds = performance.now(),
              fs = !Es && ns && vs() ? function(ss, Cs) {
                const {
                  canvas: ts,
                  x: ks,
                  width: os
                } = ss;
                try {
                  if ((0, Ts.isBlink)()) {
                    const ss = {
                      resizeWidth: Cs.width,
                      resizeHeight: Cs.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(ts, ks, 0, os, ts.height, ss).then((ss => ({
                      bitmap: ss,
                      crop: {
                        x: 0,
                        width: ss.width
                      }
                    })))
                  }
                  return createImageBitmap(ts).then((ss => ({
                    bitmap: ss,
                    crop: {
                      x: ks,
                      width: os
                    }
                  })))
                } catch {
                  return null
                }
              }(Ps, zs) : null;
            if (null === fs) {
              const ss = Ks(Ps);
              return Fs(as.page, Ds), null === ss ? void ps() : (xs(ss), void os())
            }
            Fs(as.snapshot, Ds);
            (async () => {
              let ss;
              try {
                ss = await fs
              } catch {
                return Es = !0, void ps()
              }
              const Cs = await async function(ss, Cs, ts, ks) {
                let os = null;
                if (!As) try {
                  os = await Vs()
                } catch (hs) {
                  ls(`did not start (${String(hs)})`)
                }
                if (null === os || As) return ss.close(), "failed";
                const Es = ++Ss,
                  Ps = new Promise((ss => {
                    us.set(Es, ss)
                  })),
                  Os = {
                    type: "picture",
                    id: Es,
                    bitmap: ss,
                    crop: Cs,
                    width: ts,
                    height: ks
                  };
                try {
                  os.postMessage(Os, [ss])
                } catch (hs) {
                  return us.delete(Es), ss.close(), ls(`refused a picture (${String(hs)})`), "failed"
                }
                const zs = `did not answer in ${ws/1e3} s`;
                return (0, Hs.k)(Ps, ws, zs).catch((() => (ls(zs), "failed")))
              }(ss.bitmap, ss.crop, zs.width, zs.height).catch((() => "failed"));
              Fs(as.worker, Ds), null !== Cs && "failed" !== Cs ? (xs(Cs), os()) : ps()
            })()
          }))
        };
        Os(ks)
      }))
    }

    function cs(ss) {
      let {
        canvas: Cs,
        width: ts
      } = ss;
      if (0 === ts || 0 === Cs.height) return null;
      const ks = Math.min(1, Gs / Cs.height);
      return {
        width: Math.max(1, Math.round(ts * ks)),
        height: Math.max(1, Math.round(Cs.height * ks))
      }
    }

    function Ks(ss) {
      const Cs = cs(ss);
      if (null === Cs) return null;
      const {
        canvas: ts,
        x: ks,
        width: os
      } = ss, Es = document.createElement("canvas");
      Es.width = Cs.width, Es.height = Cs.height;
      const Ps = Es.getContext("2d", {
        willReadFrequently: !0
      });
      return Ps ? (Ps.drawImage(ts, ks, 0, os, ts.height, 0, 0, Es.width, Es.height), function(ss) {
        for (let Cs = 3; Cs < ss.length; Cs += 4)
          if (0 !== ss[Cs]) return !0;
        return !1
      }(Ps.getImageData(0, 0, Es.width, Es.height).data) ? Es.toDataURL("image/webp", .85) : null) : null
    }
    var Rs = ts(39042);
    const Ls = 16,
      gs = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Ps.x
      },
      Us = 30,
      ys = 1e4,
      Ws = Os.e * Ds.g / Ds.d,
      is = 40;

    function rs(ss, Cs, ts, hs) {
      const ps = Es.g.openCharacter(ss, "player");
      let xs = !1,
        Ds = !1,
        qs = null,
        fs = {
          alpha: Es.d.player.yaw,
          beta: Es.d.player.pitch
        };
      let Hs = null,
        Ts = null;
      const Ms = async () => {
        const ss = ps.dev.canvas(),
          Cs = await (ks = () => ss.isConnected && function(ss) {
            const Cs = Is(Bs(ss), Ls);
            return null !== Cs && Ys(Cs.pixels)
          }(ss), os = Ps.b, Es = () => !xs && ps.isReady(), Os = gs, new Promise((ss => {
            let Cs = Number.NEGATIVE_INFINITY;
            const ts = () => {
              os((() => {
                try {
                  if (!Es()) return void ss(!1);
                  if (Os.skip()) return void ss(!0);
                  const os = Os.now();
                  if (os - Cs >= Os.minGapMs && (Cs = os, ks())) return void ss(!0);
                  ts()
                } catch (os) {
                  console.warn("[loading-character] couldn't read a figure's frame", os), ss(!1)
                }
              }))
            };
            ts()
          })));
        var ks, os, Es, Os;
        return !Cs || xs || Ds || (Ds = !0, ts(!0)), Cs
      };
      return ps.ready.then((() => {
        if (xs) return !1;
        for (const Ps of ks.z) {
          var ss;
          ps.setCosmetic(Ps, null !== (ss = Cs.cosmetics[Ps]) && void 0 !== ss ? ss : (0, os.e)(Ps))
        }
        const ts = Promise.all(ks.z.map((ss => ps.untilDrawn(ss)))).then((() => !0)),
          Es = new Promise((ss => {
            setTimeout((() => {
              (0, Ps.b)((() => {
                ss(!1)
              }))
            }), ys)
          }));
        return Promise.race([ts, Es])
      })).then((async ss => {
        if (!xs && ps.isReady() && await Ms() && ss) return bs(ps.dev.canvas(), (() => !xs && ps.isReady()), hs, Us)
      })).catch((ss => {
        console.warn("[loading-character] a figure couldn't draw", ss)
      })), {
        resize: (ss, Cs) => {
          const ks = (0, Os.g)(ss, Cs, window.devicePixelRatio, void 0, Ws),
            os = null !== qs && (qs[0] !== ks[0] || qs[1] !== ks[1]);
          qs = ks, ps.resize(ss, Cs, Ws), os && Ds && (Ds = !1, ts(!1), Ms())
        },
        turn: (ss, Cs) => {
          !xs && ps.isReady() && ((ss, Cs) => {
            fs = (0, zs.h)(fs, ss, Cs), ps.setOrbit({
              yaw: fs.alpha,
              pitch: fs.beta
            })
          })(ss, Cs)
        },
        readHitMask: () => {
          var ss;
          null === (ss = Ts) || void 0 === ss || ss();
          const Cs = ss => {
            Ts = (0, Ps.b)((() => {
              Ts = null;
              const ts = ps.dev.canvas(),
                ks = !xs && ps.isReady() && ts.isConnected ? function(ss) {
                  const Cs = Is({
                    canvas: ss,
                    x: 0,
                    width: ss.width
                  }, is);
                  if (null === Cs || !Ys(Cs.pixels)) return null;
                  const ts = new Uint8Array(Cs.cols * Cs.rows);
                  for (let ks = 0; ks < ts.length; ks++) ts[ks] = 0 !== Cs.pixels[4 * ks + 3] ? 1 : 0;
                  return {
                    cols: Cs.cols,
                    rows: Cs.rows,
                    drawn: ts
                  }
                }(ts) : null;
              null !== ks ? Hs = ks : ss > 1 && !xs && Cs(ss - 1)
            }))
          };
          Cs(Us)
        },
        hitMask: () => Hs,
        close: () => {
          var ss;
          xs = !0, null === (ss = Ts) || void 0 === ss || ss(), ps.close()
        }
      }
    }

    function Zs(ss, Cs) {
      return new Promise((ts => {
        const ks = os => {
          (0, Ps.b)((() => {
            if (!Cs()) return void ts(null);
            const Es = ss.isConnected ? Ks(Bs(ss)) : null;
            null !== Es || os <= 1 || !ss.isConnected ? ts(Es) : ks(os - 1)
          }))
        };
        ks(Us)
      }))
    }
    let Qs = null;

    function Is(ss, Cs) {
      let {
        canvas: ts,
        x: ks,
        width: os
      } = ss;
      if (0 === os || 0 === ts.height) return null;
      if (Qs ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Qs) return null;
      const Es = Qs.canvas;
      Es.height = Math.min(ts.height, Cs), Es.width = Math.max(1, Math.round(os * Es.height / ts.height));
      const Ps = Qs;
      return Ps.imageSmoothingQuality = "high", Ps.drawImage(ts, ks, 0, os, ts.height, 0, 0, Es.width, Es.height), {
        cols: Es.width,
        rows: Es.height,
        pixels: Ps.getImageData(0, 0, Es.width, Es.height).data
      }
    }

    function Ys(ss) {
      for (let Cs = 3; Cs < ss.length; Cs += 4)
        if (0 !== ss[Cs]) return !0;
      return !1
    }
    async function ds(ss) {
      var Cs;
      await xs.k.load();
      const ts = {
          name: ss.name,
          info: null,
          colour: null !== (Cs = ss.nameColour) && void 0 !== Cs ? Cs : "default",
          ranks: ss.ranks,
          effects: [],
          health: null,
          kx: null,
          hideNameSeed: null,
          player: !ss.isYou && void 0 === ss.relation
        },
        ks = document.createElement("canvas");
      ks.getContext("2d", {
        willReadFrequently: !0
      });
      const [os, Es] = (0, ps.b)((0, ps.e)(hs.c.Nametag, ts), ks, !0);
      return 0 === os || 0 === Es ? null : {
        src: ks.toDataURL("image/png"),
        width: os,
        height: Es
      }
    }
  },
  36610: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    const ks = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      os = {
        ...ks,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Es = {
        player: ks,
        store: os,
        showcase: {
          ...os,
          target: [0, 1.9, 0]
        }
      }
  },
  36605: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os.d,
      d: () => Es,
      e: () => hs
    });
    var ks = ts(1902),
      os = ts(36610);

    function Es(ss) {
      var Cs;
      return {
        ...os.d.store,
        yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
      }
    }

    function Ps(ss, Cs) {
      ss instanceof Promise ? ss.then(Cs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Cs(ss)
    }
    class Os {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Cs;
        this.view = ss, null === (Cs = this.opened) || void 0 === Cs || Cs.show(ss)
      }
      resize(ss, Cs) {
        var ts;
        this.size = {
          width: ss,
          height: Cs
        }, null === (ts = this.opened) || void 0 === ts || ts.resize(ss, Cs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class zs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Cs) {
        var ts;
        null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
      }
      setNametag(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setNametag(ss)
      }
      playEmote(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.playEmote(ss)
      }
      setOrbit(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Cs;
        await this.ready, await (null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        this.size = ts, null === (ss = this.opened) || void 0 === ss || ss.resize(...ts)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const hs = new class {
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
        return new Os(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Os(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Os(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Cs) {
        return new zs(this.current().openCharacter(ss, Cs))
      }
    }
  },
  36597: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks.b,
      f: () => ks.d,
      g: () => ks.e
    });
    var ks = ts(36605);
    class os {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Es {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(340), ts.e(287), ts.e(303), ts.e(318), ts.e(321), ts.e(99), ts.e(280), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(98), ts.e(186)]).then((() => ts(44609))))), this.characterScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(340), ts.e(176), ts.e(287), ts.e(303), ts.e(318), ts.e(321), ts.e(99), ts.e(242), ts.e(280), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(269), ts.e(98), ts.e(304), ts.e(184)]).then((() => ts(44712)))))
      }
      openMob(ss) {
        return this.mobScene.run((Cs => Cs.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Cs => Cs.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Cs => Cs.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Cs) {
        return this.characterScene.run((ts => ts.openCharacterPreview(ss, Cs)))
      }
    }
    ks.e.setDefaultHost((() => new Es))
  },
  38885: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      g: () => Es
    });
    const ks = 4e5,
      os = 2;

    function Es(ss, Cs, ts) {
      let [Es, Ps] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Cs], Os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ks, zs = Math.min(Number.isFinite(ts) && ts > 0 ? ts : 1, os);
      const hs = Math.max(0, Es, ss) * Math.max(0, Ps, Cs) * zs * zs;
      return hs > Os && (zs *= Math.sqrt(Os / hs)), [Math.max(1, Math.floor(Math.max(0, ss) * zs)), Math.max(1, Math.floor(Math.max(0, Cs) * zs))]
    }
  },
  38883: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ps,
      h: () => qs,
      l: () => xs,
      n: () => Ms,
      r: () => fs,
      t: () => Hs,
      x: () => Ds
    });
    const ks = 30,
      os = 4;
    let Es = 0,
      Ps = !1,
      Os = !1,
      zs = Number.NEGATIVE_INFINITY,
      hs = [];

    function ps() {
      0 === Es && (Ps = !1, Os = !1), Es++;
      let ss = !1;
      return () => {
        ss || (ss = !0, Es--)
      }
    }

    function xs(ss) {
      ss && (Os = !0)
    }

    function Ds() {
      return Os
    }

    function qs(ss) {
      Ps = ss
    }

    function fs() {
      return Es > 0
    }

    function Hs(ss) {
      return !(Es > 0 && (Ps || ss - zs < 1e3 / ks - os)) && (zs = ss, !0)
    }

    function Ts(ss) {
      return hs.push(ss), () => {
        hs = hs.filter((Cs => Cs !== ss))
      }
    }

    function Ms() {
      if (0 === hs.length) return;
      const ss = hs;
      hs = [];
      for (const ts of ss) try {
        ts()
      } catch (Cs) {
        console.warn("[bloxd-previews] an after-draw callback threw", Cs)
      }
    }
  },
  39225: (ss, Cs, ts) => {
    function ks(ss) {
      return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
    }
    ts.d(Cs, {
      b: () => os,
      e: () => zs,
      i: () => ps,
      k: () => Os,
      o: () => Ps,
      p: () => hs,
      s: () => ks,
      v: () => Es
    });
    const os = "https://discord.gg/playbloxd";

    function Es(ss, Cs) {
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
        help: `wasmUnsupported:${ss}Help${Cs?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Cs ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Cs ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ss ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Ps(ss, Cs) {
      return {
        ...Es(ss, Cs),
        help: Cs ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
      }
    }

    function Os(ss) {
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

    function zs(ss, Cs) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Cs ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ss.code
        },
        discordLink: Cs,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function hs() {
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

    function ps(ss, Cs, ts) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: ts ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ss.reason
        },
        discordLink: null === ss.name,
        confirm: Cs ? "general:reconnect" : ss.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39039: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    const ks = {
      wait: function(ss) {
        return new Promise((Cs => {
          setTimeout(Cs, ss)
        }))
      },
      stallMs: 2e4
    };
    class os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks;
        this.url = ss, this.options = Cs, this.timing = ts, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Cs => (this.fetchAbort === ss && (this.fetchAbort = null), Cs)))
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
        for (let Cs = 0;; Cs++) {
          const ts = new URL(this.url);
          if (Cs > 0 && ts.searchParams.set("cache-bust", `${Date.now()}-${Cs}`), await this.fetchWhole(ts, ss)) return this.scriptUrl = ts, !0;
          if (Cs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Cs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Cs) {
        const ts = new AbortController;
        let ks;
        const os = () => {
            clearTimeout(ks), ks = setTimeout((() => {
              ts.abort()
            }), this.timing.stallMs)
          },
          Es = () => {
            ts.abort()
          };
        Cs.addEventListener("abort", Es, {
          once: !0
        }), os();
        try {
          var Ps;
          const Cs = await fetch(ss, {
            signal: ts.signal
          });
          if (!Cs.ok) return !1;
          const ks = null === (Ps = Cs.body) || void 0 === Ps ? void 0 : Ps.getReader();
          if (!ks) return !1;
          for (;;) {
            const {
              done: ss
            } = await ks.read();
            if (ss) return !0;
            os()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(ks), Cs.removeEventListener("abort", Es)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);