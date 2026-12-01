export const id = 240;
export const ids = [240, 262];
export const modules = {
  38123: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      capturePreviewPicture: () => Ir,
      holdPreviewsLow: () => Cr.g,
      openLiveFigure: () => dr,
      pageRenderBackend: () => Tr.z,
      rasterNametag: () => mr
    });
    var pr = tr(1378),
      sr = tr(3846),
      Kr = tr(36010),
      Cr = tr(38125),
      br = tr(38127),
      kr = tr(35995),
      Sr = tr(38132),
      Rr = tr(38232),
      Nr = tr(5030);
    var yr = tr(5049);
    var qr = tr(5038);
    const Br = new(tr(38263).e)(new URL(tr.p + tr.u(42), tr.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var ar = tr(1894),
      er = tr(107);
    const Zr = 3e4,
      vr = 1e4;
    let wr = null,
      xr = !1,
      jr = 0;
    const gr = new Map;
    const cr = !1;

    function lr() {
      return !xr && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, er.isWebKit)()
    }

    function fr(rr) {
      var Lr;
      xr || console.warn(`[loading-character] pictures are taken on the page, as their worker ${rr}`), xr = !0, null === (Lr = wr) || void 0 === Lr || Lr.then((rr => {
        rr.terminate()
      }), (() => {})), wr = null;
      for (const tr of gr.values()) tr("failed");
      gr.clear()
    }

    function ur() {
      return wr ??= (async () => {
        const rr = await async function() {
          return await Br.ready(), Br.start()
        }(), Lr = new Promise(((Lr, tr) => {
          rr.onmessage = tr => {
            var pr;
            let {
              data: sr
            } = tr;
            "started" !== sr.type ? "failed" !== sr.type ? (null === (pr = gr.get(sr.id)) || void 0 === pr || pr(sr.url), gr.delete(sr.id)) : fr(`failed a picture (${sr.message})`) : Lr(rr)
          }, rr.onerror = rr => {
            rr.preventDefault();
            const Lr = rr.message || "its script did not load or run";
            fr(`stopped (${Lr})`), tr(new Error(Lr))
          }
        }));
        return (0, ar.h)(Lr, Zr, `did not start in ${Zr/1e3} s`).catch((Lr => {
          throw rr.terminate(), Lr
        }))
      })(), wr
    }
    const Hr = 480,
      Er = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Yr(rr, Lr) {
      try {
        performance.measure(rr, {
          start: Lr,
          end: performance.now()
        })
      } catch {}
    }

    function Fr(rr) {
      const Lr = Math.min(rr.width, Math.round(rr.height * Nr.h));
      return {
        canvas: rr,
        x: Math.round((rr.width - Lr) / 2),
        width: Lr
      }
    }

    function ir(rr, Lr, tr, pr) {
      return new Promise((sr => {
        let Kr = !1;
        const br = pr => {
          (0, Cr.d)((() => {
            if (!Lr() || !rr.isConnected) return void sr();
            const Cr = Fr(rr),
              kr = nr(Cr);
            if (null === kr) return void sr();
            const Sr = tr.wanted(kr.height);
            if ("take" !== Sr) return "eN" === Sr && tr.eN(), void sr();
            const Rr = (0, qr.q)(),
              Nr = () => {
                pr > 1 && Lr() ? br(pr - 1) : sr()
              },
              yr = rr => {
                const Lr = performance.now();
                tr.taken(rr, kr.height, Rr), Yr(Er.keep, Lr)
              },
              Br = performance.now(),
              Zr = !Kr && tr.offThread() && cr && lr() ? function(rr, Lr) {
                const {
                  canvas: tr,
                  x: pr,
                  width: sr
                } = rr;
                try {
                  if ((0, er.isBlink)()) {
                    const rr = {
                      resizeWidth: Lr.width,
                      resizeHeight: Lr.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(tr, pr, 0, sr, tr.height, rr).then((rr => ({
                      bitmap: rr,
                      crop: {
                        x: 0,
                        width: rr.width
                      }
                    })))
                  }
                  return createImageBitmap(tr).then((rr => ({
                    bitmap: rr,
                    crop: {
                      x: pr,
                      width: sr
                    }
                  })))
                } catch {
                  return null
                }
              }(Cr, kr) : null;
            if (null === Zr) {
              const rr = Dr(Cr);
              return Yr(Er.page, Br), null === rr ? void Nr() : (yr(rr), void sr())
            }
            Yr(Er.snapshot, Br);
            (async () => {
              let rr;
              try {
                rr = await Zr
              } catch {
                return Kr = !0, void Nr()
              }
              const Lr = await async function(rr, Lr, tr, pr) {
                let sr = null;
                if (!xr) try {
                  sr = await ur()
                } catch (Sr) {
                  fr(`did not start (${String(Sr)})`)
                }
                if (null === sr || xr) return rr.close(), "failed";
                const Kr = ++jr,
                  Cr = new Promise((rr => {
                    gr.set(Kr, rr)
                  })),
                  br = {
                    type: "picture",
                    id: Kr,
                    bitmap: rr,
                    crop: Lr,
                    width: tr,
                    height: pr
                  };
                try {
                  sr.postMessage(br, [rr])
                } catch (Sr) {
                  return gr.delete(Kr), rr.close(), fr(`refused a picture (${String(Sr)})`), "failed"
                }
                const kr = `did not answer in ${vr/1e3} s`;
                return (0, ar.h)(Cr, vr, kr).catch((() => (fr(kr), "failed")))
              }(rr.bitmap, rr.crop, kr.width, kr.height).catch((() => "failed"));
              Yr(Er.worker, Br), null !== Lr && "failed" !== Lr ? (yr(Lr), sr()) : Nr()
            })()
          }))
        };
        br(pr)
      }))
    }

    function nr(rr) {
      let {
        canvas: Lr,
        width: tr
      } = rr;
      if (0 === tr || 0 === Lr.height) return null;
      const pr = Math.min(1, Hr / Lr.height);
      return {
        width: Math.max(1, Math.round(tr * pr)),
        height: Math.max(1, Math.round(Lr.height * pr))
      }
    }

    function Dr(rr) {
      const Lr = nr(rr);
      if (null === Lr) return null;
      const {
        canvas: tr,
        x: pr,
        width: sr
      } = rr, Kr = document.createElement("canvas");
      Kr.width = Lr.width, Kr.height = Lr.height;
      const Cr = Kr.getContext("2d", {
        willReadFrequently: !0
      });
      return Cr ? (Cr.drawImage(tr, pr, 0, sr, tr.height, 0, 0, Kr.width, Kr.height), function(rr) {
        for (let Lr = 3; Lr < rr.length; Lr += 4)
          if (0 !== rr[Lr]) return !0;
        return !1
      }(Cr.getImageData(0, 0, Kr.width, Kr.height).data) ? Kr.toDataURL("image/webp", .85) : null) : null
    }
    var Tr = tr(38271);
    const Jr = 16,
      Wr = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Cr.w
      },
      Pr = 30,
      or = 1e4,
      Or = br.e * Nr.h / Nr.e,
      Ar = 40;

    function dr(rr, Lr, tr, Sr) {
      let Rr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const Nr = Kr.i.openCharacter(rr, "player");
      let qr = !1,
        Br = !1,
        ar = null;
      const er = {
        alpha: Kr.e.player.yaw,
        beta: Kr.e.player.pitch
      };
      let Zr = er,
        vr = null;
      const wr = () => {
          var rr;
          null === (rr = vr) || void 0 === rr || rr(), vr = null
        },
        xr = (rr, Lr) => {
          Zr = (0, kr.i)(Zr, rr, Lr), Nr.setOrbit({
            yaw: Zr.alpha,
            pitch: Zr.beta
          })
        };
      let jr = null,
        gr = null;
      const cr = (rr, Lr) => {
          (0, yr.j)((() => qr ? {
            dx: 0,
            dy: 0
          } : rr()), ((rr, Lr) => {
            qr || xr(rr, Lr)
          }), Cr.d, (() => {
            qr || Lr()
          }))
        },
        lr = async () => {
          const rr = Nr.dev.canvas(),
            Lr = await (pr = () => rr.isConnected && function(rr) {
              const Lr = Mr(Fr(rr), Jr);
              return null !== Lr && hr(Lr.pixels)
            }(rr), sr = Cr.d, Kr = () => !qr && Nr.isReady(), br = Wr, new Promise((rr => {
              let Lr = Number.NEGATIVE_INFINITY;
              const tr = () => {
                sr((() => {
                  try {
                    if (!Kr()) return void rr(!1);
                    if (br.skip()) return void rr(!0);
                    const sr = br.now();
                    if (sr - Lr >= br.minGapMs && (Lr = sr, pr())) return void rr(!0);
                    tr()
                  } catch (sr) {
                    console.warn("[loading-character] couldn't read a figure's frame", sr), rr(!1)
                  }
                }))
              };
              tr()
            })));
          var pr, sr, Kr, br;
          return !Lr || qr || Br || (Br = !0, cr(Rr, (() => {
            Br && tr(!0)
          }))), Lr
        };
      return Nr.ready.then((() => {
        if (qr) return !1;
        for (const Cr of pr.t) {
          var rr;
          Nr.setCosmetic(Cr, null !== (rr = Lr.cosmetics[Cr]) && void 0 !== rr ? rr : (0, sr.b)(Cr))
        }
        const tr = Promise.all(pr.t.map((rr => Nr.untilDrawn(rr)))).then((() => !0)),
          Kr = new Promise((rr => {
            setTimeout((() => {
              (0, Cr.d)((() => {
                rr(!1)
              }))
            }), or)
          }));
        return Promise.race([tr, Kr])
      })).then((async rr => {
        if (!qr && Nr.isReady() && await lr() && rr) return ir(Nr.dev.canvas(), (() => !qr && Nr.isReady()), Sr, Pr)
      })).catch((rr => {
        console.warn("[loading-character] a figure couldn't draw", rr)
      })), {
        resize: (rr, Lr) => {
          const pr = (0, br.g)(rr, Lr, window.devicePixelRatio, void 0, Or),
            sr = null !== ar && (ar[0] !== pr[0] || ar[1] !== pr[1]);
          ar = pr, Nr.resize(rr, Lr, Or), sr && Br && (Br = !1, tr(!1), lr())
        },
        turn: (rr, Lr) => {
          wr(), !qr && Nr.isReady() && xr(rr, Lr)
        },
        settle: rr => {
          if (wr(), qr || !Nr.isReady()) return;
          const Lr = Zr,
            tr = {
              alpha: (0, yr.f)(Zr.alpha, er.alpha),
              beta: er.beta
            },
            pr = performance.now();
          let sr = 0;
          const Kr = () => {
            const Cr = (performance.now() - pr) / rr;
            Zr = (0, yr.i)(Lr, tr, Cr), Nr.setOrbit({
              yaw: Zr.alpha,
              pitch: Zr.beta
            }), sr = Cr < 1 ? requestAnimationFrame(Kr) : 0
          };
          sr = requestAnimationFrame(Kr), vr = () => {
            cancelAnimationFrame(sr)
          }
        },
        stopSettle: wr,
        showTurned: cr,
        readHitMask: () => {
          var rr;
          null === (rr = gr) || void 0 === rr || rr();
          const Lr = rr => {
            gr = (0, Cr.d)((() => {
              gr = null;
              const tr = Nr.dev.canvas(),
                pr = !qr && Nr.isReady() && tr.isConnected ? function(rr) {
                  const Lr = Mr({
                    canvas: rr,
                    x: 0,
                    width: rr.width
                  }, Ar);
                  if (null === Lr || !hr(Lr.pixels)) return null;
                  const tr = new Uint8Array(Lr.cols * Lr.rows);
                  for (let pr = 0; pr < tr.length; pr++) tr[pr] = 0 !== Lr.pixels[4 * pr + 3] ? 1 : 0;
                  return {
                    cols: Lr.cols,
                    rows: Lr.rows,
                    drawn: tr
                  }
                }(tr) : null;
              null !== pr ? jr = pr : rr > 1 && !qr && Lr(rr - 1)
            }))
          };
          Lr(Pr)
        },
        hitMask: () => jr,
        close: () => {
          var rr;
          qr = !0, wr(), null === (rr = gr) || void 0 === rr || rr(), Nr.close()
        }
      }
    }

    function Ir(rr, Lr) {
      return new Promise((tr => {
        const pr = sr => {
          (0, Cr.d)((() => {
            if (!Lr()) return void tr(null);
            const Kr = rr.isConnected ? Dr(Fr(rr)) : null;
            null !== Kr || sr <= 1 || !rr.isConnected ? tr(Kr) : pr(sr - 1)
          }))
        };
        pr(Pr)
      }))
    }
    let Xr = null;

    function Mr(rr, Lr) {
      let {
        canvas: tr,
        x: pr,
        width: sr
      } = rr;
      if (0 === sr || 0 === tr.height) return null;
      if (Xr ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Xr) return null;
      const Kr = Xr.canvas;
      Kr.height = Math.min(tr.height, Lr), Kr.width = Math.max(1, Math.round(sr * Kr.height / tr.height));
      const Cr = Xr;
      return Cr.imageSmoothingQuality = "high", Cr.drawImage(tr, pr, 0, sr, tr.height, 0, 0, Kr.width, Kr.height), {
        cols: Kr.width,
        rows: Kr.height,
        pixels: Cr.getImageData(0, 0, Kr.width, Kr.height).data
      }
    }

    function hr(rr) {
      for (let Lr = 3; Lr < rr.length; Lr += 4)
        if (0 !== rr[Lr]) return !0;
      return !1
    }
    async function mr(rr) {
      var Lr;
      await Rr.n.load();
      const tr = {
          name: rr.name,
          info: null,
          colour: null !== (Lr = rr.nameColour) && void 0 !== Lr ? Lr : "default",
          ranks: rr.ranks,
          effects: [],
          health: null,
          gb: null,
          hideNameSeed: null,
          player: !rr.isYou && void 0 === rr.relation
        },
        pr = document.createElement("canvas");
      pr.getContext("2d", {
        willReadFrequently: !0
      });
      const [sr, Kr] = (0, Sr.e)((0, Sr.f)(Sr.c.Nametag, tr), pr, !0);
      return 0 === sr || 0 === Kr ? null : {
        src: pr.toDataURL("image/png"),
        width: sr,
        height: Kr
      }
    }
  },
  36017: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => sr,
      k: () => Nr
    });
    var pr = tr(1781);

    function sr(rr) {
      var Lr;
      return {
        ...br.store,
        yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
      }
    }
    const Kr = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Cr = {
        ...Kr,
        radius: 33,
        target: [0, 3.9, 0]
      },
      br = {
        player: Kr,
        store: Cr,
        showcase: {
          ...Cr,
          target: [0, 1.9, 0]
        }
      };

    function kr(rr, Lr) {
      rr instanceof Promise ? rr.then(Lr).catch((rr => {
        console.error("Couldn't open the preview", rr)
      })) : Lr(rr)
    }
    class Sr {
      constructor(rr) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
        }))
      }
      show(rr) {
        var Lr;
        this.view = rr, null === (Lr = this.opened) || void 0 === Lr || Lr.show(rr)
      }
      resize(rr, Lr) {
        var tr;
        this.size = {
          width: rr,
          height: Lr
        }, null === (tr = this.opened) || void 0 === tr || tr.resize(rr, Lr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    class Rr {
      constructor(rr) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(rr).then((rr => rr.ready)), kr(rr, (rr => {
          this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.isReady()) && void 0 !== rr && rr
      }
      setCosmetic(rr, Lr) {
        var tr;
        null === (tr = this.opened) || void 0 === tr || tr.setCosmetic(rr, Lr)
      }
      setNametag(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setNametag(rr)
      }
      playEmote(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.playEmote(rr)
      }
      setOrbit(rr) {
        var Lr;
        null === (Lr = this.opened) || void 0 === Lr || Lr.setOrbit(rr)
      }
      resetCamera() {
        var rr;
        null === (rr = this.opened) || void 0 === rr || rr.resetCamera()
      }
      async untilDrawn(rr) {
        var Lr;
        await this.ready, await (null === (Lr = this.opened) || void 0 === Lr ? void 0 : Lr.untilDrawn(rr))
      }
      resize() {
        for (var rr, Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        this.size = tr, null === (rr = this.opened) || void 0 === rr || rr.resize(...tr)
      }
      close() {
        var rr;
        this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
      }
    }
    const Nr = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(rr) {
        this.host = rr
      }
      setDefaultHost(rr) {
        this.makeDefault = rr
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(rr) {
        return new Sr(this.current().openMob(rr))
      }
      openPet(rr) {
        return new Sr(this.current().openPet(rr))
      }
      openMobLineup(rr) {
        return new Sr(this.current().openMobLineup(rr))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(rr, Lr) {
        return new Rr(this.current().openCharacter(rr, Lr))
      }
    }
  },
  36010: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.e,
      g: () => pr.g,
      i: () => pr.k
    });
    var pr = tr(36017);
    class sr {
      constructor(rr) {
        this.load = rr, this.loaded = null, this.loading = null
      }
      run(rr) {
        return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
          throw this.loading = null, rr
        })), this.loading.then(rr))
      }
    }
    class Kr {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291), tr.e(306), tr.e(309), tr.e(95), tr.e(268), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(94), tr.e(186)]).then((() => tr(43676))))), this.characterScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(177), tr.e(275), tr.e(291), tr.e(306), tr.e(309), tr.e(95), tr.e(236), tr.e(268), tr.e(118), tr.e(281), tr.e(219), tr.e(272), tr.e(136), tr.e(94), tr.e(292), tr.e(185)]).then((() => tr(43782)))))
      }
      openMob(rr) {
        return this.mobScene.run((Lr => Lr.openMobPreview(rr)))
      }
      openPet(rr) {
        return this.mobScene.run((Lr => Lr.openPetPreview(rr)))
      }
      openMobLineup(rr) {
        return this.mobScene.run((Lr => Lr.openMobLineupPreview(rr)))
      }
      openCharacter(rr, Lr) {
        return this.characterScene.run((tr => tr.openCharacterPreview(rr, Lr)))
      }
    }
    pr.k.setDefaultHost((() => new Kr))
  },
  38127: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      g: () => Kr
    });
    const pr = 4e5,
      sr = 2;

    function Kr(rr, Lr, tr) {
      let [Kr, Cr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Lr], br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pr, kr = Math.min(Number.isFinite(tr) && tr > 0 ? tr : 1, sr);
      const Sr = Math.max(0, Kr, rr) * Math.max(0, Cr, Lr) * kr * kr;
      return Sr > br && (kr *= Math.sqrt(br / Sr)), [Math.max(1, Math.floor(Math.max(0, rr) * kr)), Math.max(1, Math.floor(Math.max(0, Lr) * kr))]
    }
  },
  35995: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      f: () => Nr,
      i: () => Rr
    });
    const pr = .01,
      sr = .08,
      Kr = .01,
      Cr = 5,
      br = 100,
      kr = 40,
      Sr = 800;

    function Rr(rr, Lr, tr) {
      return {
        ...rr,
        alpha: rr.alpha - Lr * pr,
        beta: Math.min(Math.PI - Kr, Math.max(Kr, rr.beta - tr * pr))
      }
    }

    function Nr(rr) {
      const {
        canvas: Lr
      } = rr;
      let tr = null;
      const pr = rr => {
          var pr;
          tr = {
            pointer: rr.pointerId,
            x: rr.clientX,
            y: rr.clientY
          }, null === (pr = Lr.setPointerCapture) || void 0 === pr || pr.call(Lr, rr.pointerId)
        },
        Kr = Lr => {
          var pr;
          const sr = rr.orbit;
          if ((null === (pr = tr) || void 0 === pr ? void 0 : pr.pointer) !== Lr.pointerId || null === sr) return;
          const Kr = Lr.clientX - tr.x,
            Cr = Lr.clientY - tr.y;
          tr = {
            ...tr,
            x: Lr.clientX,
            y: Lr.clientY
          }, rr.setOrbit({
            ...Rr(sr, Kr, Cr),
            radius: sr.radius
          })
        },
        Nr = rr => {
          var Lr;
          (null === (Lr = tr) || void 0 === Lr ? void 0 : Lr.pointer) === rr.pointerId && (tr = null)
        },
        yr = Lr => {
          const tr = rr.orbit;
          if (null === tr) return;
          Lr.preventDefault();
          const pr = Lr.deltaY * (Lr.deltaMode === WheelEvent.DOM_DELTA_LINE ? kr : Lr.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Sr : 1),
            Kr = Math.min(br, Math.max(Cr, tr.radius + pr * sr));
          rr.setOrbit({
            ...tr,
            radius: Kr
          })
        };
      return Lr.style.touchAction = "none", Lr.addEventListener("pointerdown", pr), Lr.addEventListener("pointermove", Kr), Lr.addEventListener("pointerup", Nr), Lr.addEventListener("pointercancel", Nr), Lr.addEventListener("wheel", yr, {
        passive: !1
      }), () => {
        Lr.removeEventListener("pointerdown", pr), Lr.removeEventListener("pointermove", Kr), Lr.removeEventListener("pointerup", Nr), Lr.removeEventListener("pointercancel", Nr), Lr.removeEventListener("wheel", yr)
      }
    }
  },
  38125: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Rr,
      k: () => qr,
      l: () => Nr,
      p: () => Zr,
      q: () => Br,
      t: () => ar,
      w: () => yr
    });
    const pr = 30,
      sr = 4;
    let Kr = 0,
      Cr = !1,
      br = !1,
      kr = Number.NEGATIVE_INFINITY,
      Sr = [];

    function Rr() {
      0 === Kr && (Cr = !1, br = !1), Kr++;
      let rr = !1;
      return () => {
        rr || (rr = !0, Kr--)
      }
    }

    function Nr(rr) {
      rr && (br = !0)
    }

    function yr() {
      return br
    }

    function qr(rr) {
      Cr = rr
    }

    function Br() {
      return Kr > 0
    }

    function ar(rr) {
      return !(Kr > 0 && (Cr || rr - kr < 1e3 / pr - sr)) && (kr = rr, !0)
    }

    function er(rr) {
      return Sr.push(rr), () => {
        Sr = Sr.filter((Lr => Lr !== rr))
      }
    }

    function Zr() {
      if (0 === Sr.length) return;
      const rr = Sr;
      Sr = [];
      for (const tr of rr) try {
        tr()
      } catch (Lr) {
        console.warn("[bloxd-previews] an after-draw callback threw", Lr)
      }
    }
  },
  38487: (rr, Lr, tr) => {
    function pr(rr) {
      return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
    }
    tr.d(Lr, {
      e: () => sr,
      i: () => kr,
      k: () => Rr,
      o: () => br,
      r: () => Cr,
      t: () => Sr,
      u: () => pr,
      v: () => Kr
    });
    const sr = "https://discord.gg/playbloxd";

    function Kr(rr, Lr) {
      return "download" === rr ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === rr || "noContext" === rr || "graphicsLost" === rr ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${rr}Title`,
        help: `wasmUnsupported:${rr}Help${Lr?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Lr ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Lr ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === rr ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Cr(rr, Lr) {
      return {
        ...Kr(rr, Lr),
        help: Lr ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${rr}StillHelp`
      }
    }

    function br(rr) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${rr}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function kr(rr, Lr) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Lr ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: rr.code
        },
        discordLink: Lr,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Sr() {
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

    function Rr(rr, Lr, tr) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: tr ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: rr.reason
        },
        discordLink: null === rr.name,
        confirm: Lr ? "general:reconnect" : rr.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38263: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    const pr = {
      wait: function(rr) {
        return new Promise((Lr => {
          setTimeout(Lr, rr)
        }))
      },
      stallMs: 2e4
    };
    class sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pr;
        this.url = rr, this.options = Lr, this.timing = tr, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
      }
      ready() {
        if (null === this.fetched) {
          const rr = new AbortController;
          this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Lr => (this.fetchAbort === rr && (this.fetchAbort = null), Lr)))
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
      async fetchWithRetries(rr) {
        for (let Lr = 0;; Lr++) {
          const tr = new URL(this.url);
          if (Lr > 0 && tr.searchParams.set("cache-bust", `${Date.now()}-${Lr}`), await this.fetchWhole(tr, rr)) return this.scriptUrl = tr, !0;
          if (Lr >= 3 || rr.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lr), rr.aborted) return !1
        }
      }
      async fetchWhole(rr, Lr) {
        const tr = new AbortController;
        let pr;
        const sr = () => {
            clearTimeout(pr), pr = setTimeout((() => {
              tr.abort()
            }), this.timing.stallMs)
          },
          Kr = () => {
            tr.abort()
          };
        Lr.addEventListener("abort", Kr, {
          once: !0
        }), sr();
        try {
          var Cr;
          const Lr = await fetch(rr, {
            signal: tr.signal
          });
          if (!Lr.ok) return !1;
          const pr = null === (Cr = Lr.body) || void 0 === Cr ? void 0 : Cr.getReader();
          if (!pr) return !1;
          for (;;) {
            const {
              done: rr
            } = await pr.read();
            if (rr) return !0;
            sr()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pr), Lr.removeEventListener("abort", Kr)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);