export const id = 230;
export const ids = [230, 254];
export const modules = {
  37970: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      capturePreviewPicture: () => Ys,
      holdPreviewsLow: () => Ks.f,
      openLiveFigure: () => zs,
      pageRenderBackend: () => ps.H,
      rasterNametag: () => Xs
    });
    var Ts = fs(1319),
      ws = fs(3734),
      Ds = fs(35793),
      Ks = fs(37975),
      ls = fs(37980),
      Fs = fs(35770),
      vs = fs(37984),
      Us = fs(38085),
      Hs = fs(4965);
    var as = fs(4991);
    var Bs = fs(4979);
    const Os = new(fs(38127).b)(new URL(fs.p + fs.u(40), fs.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var As = fs(1814),
      Ms = fs(101);
    const ys = 3e4,
      es = 1e4;
    let ns = null,
      Ns = !1,
      cs = 0;
    const Gs = new Map;

    function Cs() {
      return !Ns && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Ms.isWebKit)()
    }

    function ks(ss) {
      var Qs;
      Ns || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ss}`), Ns = !0, null === (Qs = ns) || void 0 === Qs || Qs.then((ss => {
        ss.terminate()
      }), (() => {})), ns = null;
      for (const fs of Gs.values()) fs("failed");
      Gs.clear()
    }

    function hs() {
      return ns ??= (async () => {
        const ss = await async function() {
          return await Os.ready(), Os.start()
        }(), Qs = new Promise(((Qs, fs) => {
          ss.onmessage = fs => {
            var Ts;
            let {
              data: ws
            } = fs;
            "started" !== ws.type ? "failed" !== ws.type ? (null === (Ts = Gs.get(ws.id)) || void 0 === Ts || Ts(ws.url), Gs.delete(ws.id)) : ks(`failed a picture (${ws.message})`) : Qs(ss)
          }, ss.onerror = ss => {
            ss.preventDefault();
            const Qs = ss.message || "its script did not load or run";
            ks(`stopped (${Qs})`), fs(new Error(Qs))
          }
        }));
        return (0, As.l)(Qs, ys, `did not start in ${ys/1e3} s`).catch((Qs => {
          throw ss.terminate(), Qs
        }))
      })(), ns
    }
    const Zs = 480,
      Ls = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function ds(ss, Qs) {
      try {
        performance.measure(ss, {
          start: Qs,
          end: performance.now()
        })
      } catch {}
    }

    function ts(ss) {
      const Qs = Math.min(ss.width, Math.round(ss.height * Hs.g));
      return {
        canvas: ss,
        x: Math.round((ss.width - Qs) / 2),
        width: Qs
      }
    }

    function rs(ss, Qs, fs, Ts) {
      return new Promise((ws => {
        let Ds = !1;
        const ls = Ts => {
          (0, Ks.e)((() => {
            if (!Qs() || !ss.isConnected) return void ws();
            const Ks = ts(ss),
              Fs = us(Ks);
            if (null === Fs) return void ws();
            const vs = fs.wanted(Fs.height);
            if ("take" !== vs) return "QH" === vs && fs.QH(), void ws();
            const Us = (0, Bs.r)(),
              Hs = () => {
                Ts > 1 && Qs() ? ls(Ts - 1) : ws()
              },
              as = ss => {
                const Qs = performance.now();
                fs.taken(ss, Fs.height, Us), ds(Ls.keep, Qs)
              },
              Os = performance.now(),
              ys = !Ds && fs.offThread() && Cs() ? function(ss, Qs) {
                const {
                  canvas: fs,
                  x: Ts,
                  width: ws
                } = ss;
                try {
                  if ((0, Ms.isBlink)()) {
                    const ss = {
                      resizeWidth: Qs.width,
                      resizeHeight: Qs.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(fs, Ts, 0, ws, fs.height, ss).then((ss => ({
                      bitmap: ss,
                      crop: {
                        x: 0,
                        width: ss.width
                      }
                    })))
                  }
                  return createImageBitmap(fs).then((ss => ({
                    bitmap: ss,
                    crop: {
                      x: Ts,
                      width: ws
                    }
                  })))
                } catch {
                  return null
                }
              }(Ks, Fs) : null;
            if (null === ys) {
              const ss = Is(Ks);
              return ds(Ls.page, Os), null === ss ? void Hs() : (as(ss), void ws())
            }
            ds(Ls.snapshot, Os);
            (async () => {
              let ss;
              try {
                ss = await ys
              } catch {
                return Ds = !0, void Hs()
              }
              const Qs = await async function(ss, Qs, fs, Ts) {
                let ws = null;
                if (!Ns) try {
                  ws = await hs()
                } catch (vs) {
                  ks(`did not start (${String(vs)})`)
                }
                if (null === ws || Ns) return ss.close(), "failed";
                const Ds = ++cs,
                  Ks = new Promise((ss => {
                    Gs.set(Ds, ss)
                  })),
                  ls = {
                    type: "picture",
                    id: Ds,
                    bitmap: ss,
                    crop: Qs,
                    width: fs,
                    height: Ts
                  };
                try {
                  ws.postMessage(ls, [ss])
                } catch (vs) {
                  return Gs.delete(Ds), ss.close(), ks(`refused a picture (${String(vs)})`), "failed"
                }
                const Fs = `did not answer in ${es/1e3} s`;
                return (0, As.l)(Ks, es, Fs).catch((() => (ks(Fs), "failed")))
              }(ss.bitmap, ss.crop, Fs.width, Fs.height).catch((() => "failed"));
              ds(Ls.worker, Os), null !== Qs && "failed" !== Qs ? (as(Qs), ws()) : Hs()
            })()
          }))
        };
        ls(Ts)
      }))
    }

    function us(ss) {
      let {
        canvas: Qs,
        width: fs
      } = ss;
      if (0 === fs || 0 === Qs.height) return null;
      const Ts = Math.min(1, Zs / Qs.height);
      return {
        width: Math.max(1, Math.round(fs * Ts)),
        height: Math.max(1, Math.round(Qs.height * Ts))
      }
    }

    function Is(ss) {
      const Qs = us(ss);
      if (null === Qs) return null;
      const {
        canvas: fs,
        x: Ts,
        width: ws
      } = ss, Ds = document.createElement("canvas");
      Ds.width = Qs.width, Ds.height = Qs.height;
      const Ks = Ds.getContext("2d", {
        willReadFrequently: !0
      });
      return Ks ? (Ks.drawImage(fs, Ts, 0, ws, fs.height, 0, 0, Ds.width, Ds.height), function(ss) {
        for (let Qs = 3; Qs < ss.length; Qs += 4)
          if (0 !== ss[Qs]) return !0;
        return !1
      }(Ks.getImageData(0, 0, Ds.width, Ds.height).data) ? Ds.toDataURL("image/webp", .85) : null) : null
    }
    var ps = fs(38130);
    const xs = 16,
      qs = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Ks.t
      },
      ms = 30,
      is = 1e4,
      Vs = ls.e * Hs.g / Hs.e,
      Es = 40;

    function zs(ss, Qs, fs, vs) {
      let Us = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const Hs = Ds.f.openCharacter(ss, "player");
      let Bs = !1,
        Os = !1,
        As = null;
      const Ms = {
        alpha: Ds.b.player.yaw,
        beta: Ds.b.player.pitch
      };
      let ys = Ms,
        es = null;
      const ns = () => {
          var ss;
          null === (ss = es) || void 0 === ss || ss(), es = null
        },
        Ns = (ss, Qs) => {
          ys = (0, Fs.i)(ys, ss, Qs), Hs.setOrbit({
            yaw: ys.alpha,
            pitch: ys.beta
          })
        };
      let cs = null,
        Gs = null;
      const Cs = (ss, Qs) => {
          (0, as.i)((() => Bs ? {
            dx: 0,
            dy: 0
          } : ss()), ((ss, Qs) => {
            Bs || Ns(ss, Qs)
          }), Ks.e, (() => {
            Bs || Qs()
          }))
        },
        ks = async () => {
          const ss = Hs.dev.canvas(),
            Qs = await (Ts = () => ss.isConnected && function(ss) {
              const Qs = bs(ts(ss), xs);
              return null !== Qs && Ws(Qs.pixels)
            }(ss), ws = Ks.e, Ds = () => !Bs && Hs.isReady(), ls = qs, new Promise((ss => {
              let Qs = Number.NEGATIVE_INFINITY;
              const fs = () => {
                ws((() => {
                  try {
                    if (!Ds()) return void ss(!1);
                    if (ls.skip()) return void ss(!0);
                    const ws = ls.now();
                    if (ws - Qs >= ls.minGapMs && (Qs = ws, Ts())) return void ss(!0);
                    fs()
                  } catch (ws) {
                    console.warn("[loading-character] couldn't read a figure's frame", ws), ss(!1)
                  }
                }))
              };
              fs()
            })));
          var Ts, ws, Ds, ls;
          return !Qs || Bs || Os || (Os = !0, Cs(Us, (() => {
            Os && fs(!0)
          }))), Qs
        };
      return Hs.ready.then((() => {
        if (Bs) return !1;
        for (const Ks of Ts.u) {
          var ss;
          Hs.setCosmetic(Ks, null !== (ss = Qs.cosmetics[Ks]) && void 0 !== ss ? ss : (0, ws.e)(Ks))
        }
        const fs = Promise.all(Ts.u.map((ss => Hs.untilDrawn(ss)))).then((() => !0)),
          Ds = new Promise((ss => {
            setTimeout((() => {
              (0, Ks.e)((() => {
                ss(!1)
              }))
            }), is)
          }));
        return Promise.race([fs, Ds])
      })).then((async ss => {
        if (!Bs && Hs.isReady() && await ks() && ss) return rs(Hs.dev.canvas(), (() => !Bs && Hs.isReady()), vs, ms)
      })).catch((ss => {
        console.warn("[loading-character] a figure couldn't draw", ss)
      })), {
        resize: (ss, Qs) => {
          const Ts = (0, ls.f)(ss, Qs, window.devicePixelRatio, void 0, Vs),
            ws = null !== As && (As[0] !== Ts[0] || As[1] !== Ts[1]);
          As = Ts, Hs.resize(ss, Qs, Vs), ws && Os && (Os = !1, fs(!1), ks())
        },
        turn: (ss, Qs) => {
          ns(), !Bs && Hs.isReady() && Ns(ss, Qs)
        },
        settle: ss => {
          if (ns(), Bs || !Hs.isReady()) return;
          const Qs = ys,
            fs = {
              alpha: (0, as.f)(ys.alpha, Ms.alpha),
              beta: Ms.beta
            },
            Ts = performance.now();
          let ws = 0;
          const Ds = () => {
            const Ks = (performance.now() - Ts) / ss;
            ys = (0, as.h)(Qs, fs, Ks), Hs.setOrbit({
              yaw: ys.alpha,
              pitch: ys.beta
            }), ws = Ks < 1 ? requestAnimationFrame(Ds) : 0
          };
          ws = requestAnimationFrame(Ds), es = () => {
            cancelAnimationFrame(ws)
          }
        },
        stopSettle: ns,
        showTurned: Cs,
        readHitMask: () => {
          var ss;
          null === (ss = Gs) || void 0 === ss || ss();
          const Qs = ss => {
            Gs = (0, Ks.e)((() => {
              Gs = null;
              const fs = Hs.dev.canvas(),
                Ts = !Bs && Hs.isReady() && fs.isConnected ? function(ss) {
                  const Qs = bs({
                    canvas: ss,
                    x: 0,
                    width: ss.width
                  }, Es);
                  if (null === Qs || !Ws(Qs.pixels)) return null;
                  const fs = new Uint8Array(Qs.cols * Qs.rows);
                  for (let Ts = 0; Ts < fs.length; Ts++) fs[Ts] = 0 !== Qs.pixels[4 * Ts + 3] ? 1 : 0;
                  return {
                    cols: Qs.cols,
                    rows: Qs.rows,
                    drawn: fs
                  }
                }(fs) : null;
              null !== Ts ? cs = Ts : ss > 1 && !Bs && Qs(ss - 1)
            }))
          };
          Qs(ms)
        },
        hitMask: () => cs,
        close: () => {
          var ss;
          Bs = !0, ns(), null === (ss = Gs) || void 0 === ss || ss(), Hs.close()
        }
      }
    }

    function Ys(ss, Qs) {
      return new Promise((fs => {
        const Ts = ws => {
          (0, Ks.e)((() => {
            if (!Qs()) return void fs(null);
            const Ds = ss.isConnected ? Is(ts(ss)) : null;
            null !== Ds || ws <= 1 || !ss.isConnected ? fs(Ds) : Ts(ws - 1)
          }))
        };
        Ts(ms)
      }))
    }
    let gs = null;

    function bs(ss, Qs) {
      let {
        canvas: fs,
        x: Ts,
        width: ws
      } = ss;
      if (0 === ws || 0 === fs.height) return null;
      if (gs ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === gs) return null;
      const Ds = gs.canvas;
      Ds.height = Math.min(fs.height, Qs), Ds.width = Math.max(1, Math.round(ws * Ds.height / fs.height));
      const Ks = gs;
      return Ks.imageSmoothingQuality = "high", Ks.drawImage(fs, Ts, 0, ws, fs.height, 0, 0, Ds.width, Ds.height), {
        cols: Ds.width,
        rows: Ds.height,
        pixels: Ks.getImageData(0, 0, Ds.width, Ds.height).data
      }
    }

    function Ws(ss) {
      for (let Qs = 3; Qs < ss.length; Qs += 4)
        if (0 !== ss[Qs]) return !0;
      return !1
    }
    async function Xs(ss) {
      var Qs;
      await Us.h.load();
      const fs = {
          name: ss.name,
          info: null,
          colour: null !== (Qs = ss.nameColour) && void 0 !== Qs ? Qs : "default",
          ranks: ss.ranks,
          effects: [],
          health: null,
          NF: null,
          hideNameSeed: null,
          player: !ss.isYou && void 0 === ss.relation
        },
        Ts = document.createElement("canvas");
      Ts.getContext("2d", {
        willReadFrequently: !0
      });
      const [ws, Ds] = (0, vs.g)((0, vs.h)(vs.e.Nametag, fs), Ts, !0);
      return 0 === ws || 0 === Ds ? null : {
        src: Ts.toDataURL("image/png"),
        width: ws,
        height: Ds
      }
    }
  },
  35797: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      h: () => ws,
      i: () => Hs
    });
    var Ts = fs(1721);

    function ws(ss) {
      var Qs;
      return {
        ...ls.store,
        yaw: ls.store.yaw + (null !== (Qs = Ts.e[ss].previewYaw) && void 0 !== Qs ? Qs : 0)
      }
    }
    const Ds = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ks = {
        ...Ds,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ls = {
        player: Ds,
        store: Ks,
        showcase: {
          ...Ks,
          target: [0, 1.9, 0]
        }
      };

    function Fs(ss, Qs) {
      ss instanceof Promise ? ss.then(Qs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Qs(ss)
    }
    class vs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Qs;
        this.view = ss, null === (Qs = this.opened) || void 0 === Qs || Qs.show(ss)
      }
      resize(ss, Qs) {
        var fs;
        this.size = {
          width: ss,
          height: Qs
        }, null === (fs = this.opened) || void 0 === fs || fs.resize(ss, Qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class Us {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Qs) {
        var fs;
        null === (fs = this.opened) || void 0 === fs || fs.setCosmetic(ss, Qs)
      }
      setNametag(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setNametag(ss)
      }
      playEmote(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.playEmote(ss)
      }
      setOrbit(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Qs;
        await this.ready, await (null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        this.size = fs, null === (ss = this.opened) || void 0 === ss || ss.resize(...fs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Hs = new class {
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
        return new vs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new vs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new vs(this.current().openMobLineup(ss))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Qs) {
        return new Us(this.current().openCharacter(ss, Qs))
      }
    }
  },
  35793: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.e,
      e: () => Ts.h,
      f: () => Ts.i
    });
    var Ts = fs(35797);
    class ws {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Ds {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new ws((() => Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(296), fs.e(114), fs.e(297), fs.e(90), fs.e(87), fs.e(294), fs.e(88), fs.e(89), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(316), fs.e(268), fs.e(285), fs.e(299), fs.e(302), fs.e(92), fs.e(261), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(91), fs.e(181)]).then((() => fs(43307))))), this.characterScene = new ws((() => Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(296), fs.e(114), fs.e(297), fs.e(90), fs.e(87), fs.e(294), fs.e(88), fs.e(89), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(316), fs.e(173), fs.e(268), fs.e(285), fs.e(299), fs.e(302), fs.e(92), fs.e(227), fs.e(261), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(91), fs.e(286), fs.e(180)]).then((() => fs(43391)))))
      }
      openMob(ss) {
        return this.mobScene.run((Qs => Qs.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Qs => Qs.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Qs => Qs.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Qs) {
        return this.characterScene.run((fs => fs.openCharacterPreview(ss, Qs)))
      }
    }
    Ts.i.setDefaultHost((() => new Ds))
  },
  37980: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      f: () => Ds
    });
    const Ts = 4e5,
      ws = 2;

    function Ds(ss, Qs, fs) {
      let [Ds, Ks] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, Qs], ls = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ts, Fs = Math.min(Number.isFinite(fs) && fs > 0 ? fs : 1, ws);
      const vs = Math.max(0, Ds, ss) * Math.max(0, Ks, Qs) * Fs * Fs;
      return vs > ls && (Fs *= Math.sqrt(ls / vs)), [Math.max(1, Math.floor(Math.max(0, ss) * Fs)), Math.max(1, Math.floor(Math.max(0, Qs) * Fs))]
    }
  },
  35770: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      f: () => Hs,
      i: () => Us
    });
    const Ts = .01,
      ws = .08,
      Ds = .01,
      Ks = 5,
      ls = 100,
      Fs = 40,
      vs = 800;

    function Us(ss, Qs, fs) {
      return {
        ...ss,
        alpha: ss.alpha - Qs * Ts,
        beta: Math.min(Math.PI - Ds, Math.max(Ds, ss.beta - fs * Ts))
      }
    }

    function Hs(ss) {
      const {
        canvas: Qs
      } = ss;
      let fs = null;
      const Ts = ss => {
          var Ts;
          fs = {
            pointer: ss.pointerId,
            x: ss.clientX,
            y: ss.clientY
          }, null === (Ts = Qs.setPointerCapture) || void 0 === Ts || Ts.call(Qs, ss.pointerId)
        },
        Ds = Qs => {
          var Ts;
          const ws = ss.orbit;
          if ((null === (Ts = fs) || void 0 === Ts ? void 0 : Ts.pointer) !== Qs.pointerId || null === ws) return;
          const Ds = Qs.clientX - fs.x,
            Ks = Qs.clientY - fs.y;
          fs = {
            ...fs,
            x: Qs.clientX,
            y: Qs.clientY
          }, ss.setOrbit({
            ...Us(ws, Ds, Ks),
            radius: ws.radius
          })
        },
        Hs = ss => {
          var Qs;
          (null === (Qs = fs) || void 0 === Qs ? void 0 : Qs.pointer) === ss.pointerId && (fs = null)
        },
        as = Qs => {
          const fs = ss.orbit;
          if (null === fs) return;
          Qs.preventDefault();
          const Ts = Qs.deltaY * (Qs.deltaMode === WheelEvent.DOM_DELTA_LINE ? Fs : Qs.deltaMode === WheelEvent.DOM_DELTA_PAGE ? vs : 1),
            Ds = Math.min(ls, Math.max(Ks, fs.radius + Ts * ws));
          ss.setOrbit({
            ...fs,
            radius: Ds
          })
        };
      return Qs.style.touchAction = "none", Qs.addEventListener("pointerdown", Ts), Qs.addEventListener("pointermove", Ds), Qs.addEventListener("pointerup", Hs), Qs.addEventListener("pointercancel", Hs), Qs.addEventListener("wheel", as, {
        passive: !1
      }), () => {
        Qs.removeEventListener("pointerdown", Ts), Qs.removeEventListener("pointermove", Ds), Qs.removeEventListener("pointerup", Hs), Qs.removeEventListener("pointercancel", Hs), Qs.removeEventListener("wheel", as)
      }
    }
  },
  37975: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ms,
      f: () => Us,
      i: () => Bs,
      j: () => Hs,
      m: () => ys,
      o: () => Os,
      p: () => As,
      t: () => as
    });
    const Ts = 30,
      ws = 4;
    let Ds = 0,
      Ks = !1,
      ls = !1,
      Fs = Number.NEGATIVE_INFINITY,
      vs = [];

    function Us() {
      0 === Ds && (Ks = !1, ls = !1), Ds++;
      let ss = !1;
      return () => {
        ss || (ss = !0, Ds--)
      }
    }

    function Hs(ss) {
      ss && (ls = !0)
    }

    function as() {
      return ls
    }

    function Bs(ss) {
      Ks = ss
    }

    function Os() {
      return Ds > 0
    }

    function As(ss) {
      return !(Ds > 0 && (Ks || ss - Fs < 1e3 / Ts - ws)) && (Fs = ss, !0)
    }

    function Ms(ss) {
      return vs.push(ss), () => {
        vs = vs.filter((Qs => Qs !== ss))
      }
    }

    function ys() {
      if (0 === vs.length) return;
      const ss = vs;
      vs = [];
      for (const fs of ss) try {
        fs()
      } catch (Qs) {
        console.warn("[bloxd-previews] an after-draw callback threw", Qs)
      }
    }
  },
  38332: (ss, Qs, fs) => {
    function Ts(ss) {
      return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
    }
    fs.d(Qs, {
      e: () => ws,
      h: () => Fs,
      j: () => Us,
      k: () => ls,
      l: () => Ks,
      n: () => vs,
      o: () => Ts,
      p: () => Ds
    });
    const ws = "https://discord.gg/playbloxd";

    function Ds(ss, Qs) {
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
        help: `wasmUnsupported:${ss}Help${Qs?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Qs ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Qs ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ss ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Ks(ss, Qs) {
      return {
        ...Ds(ss, Qs),
        help: Qs ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
      }
    }

    function ls(ss) {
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

    function Fs(ss, Qs) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Qs ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ss.code
        },
        discordLink: Qs,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function vs() {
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

    function Us(ss, Qs, fs) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: fs ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ss.reason
        },
        discordLink: null === ss.name,
        confirm: Qs ? "general:reconnect" : ss.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38127: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    const Ts = {
      wait: function(ss) {
        return new Promise((Qs => {
          setTimeout(Qs, ss)
        }))
      },
      stallMs: 2e4
    };
    class ws {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ts;
        this.url = ss, this.options = Qs, this.timing = fs, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Qs => (this.fetchAbort === ss && (this.fetchAbort = null), Qs)))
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
        for (let Qs = 0;; Qs++) {
          const fs = new URL(this.url);
          if (Qs > 0 && fs.searchParams.set("cache-bust", `${Date.now()}-${Qs}`), await this.fetchWhole(fs, ss)) return this.scriptUrl = fs, !0;
          if (Qs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Qs) {
        const fs = new AbortController;
        let Ts;
        const ws = () => {
            clearTimeout(Ts), Ts = setTimeout((() => {
              fs.abort()
            }), this.timing.stallMs)
          },
          Ds = () => {
            fs.abort()
          };
        Qs.addEventListener("abort", Ds, {
          once: !0
        }), ws();
        try {
          var Ks;
          const Qs = await fetch(ss, {
            signal: fs.signal
          });
          if (!Qs.ok) return !1;
          const Ts = null === (Ks = Qs.body) || void 0 === Ks ? void 0 : Ks.getReader();
          if (!Ts) return !1;
          for (;;) {
            const {
              done: ss
            } = await Ts.read();
            if (ss) return !0;
            ws()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Ts), Qs.removeEventListener("abort", Ds)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);