export const id = 245;
export const ids = [245, 271];
export const modules = {
  38950: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      capturePreviewPicture: () => UI,
      holdPreviewsLow: () => eI.i,
      openLiveFigure: () => YI,
      pageRenderBackend: () => iI.J,
      rasterNametag: () => aI
    });
    var WI = sI(1511),
      QI = sI(4055),
      TI = sI(36667),
      eI = sI(38959),
      gI = sI(38968),
      MI = sI(4380),
      OI = sI(38970),
      lI = sI(38975),
      AI = sI(39074),
      cI = sI(5413);
    var zI = sI(5433);
    var JI = sI(5422);
    const qI = new(sI(39111).b)(new URL(sI.p + sI.u(43), sI.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var XI = sI(928),
      wI = sI(117);
    const EI = 3e4,
      kI = 1e4;
    let bI = null,
      xI = !1,
      SI = 0;
    const HI = new Map;
    const pI = !1;

    function vI() {
      return !xI && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, wI.isWebKit)()
    }

    function KI(II) {
      var RI;
      xI || console.warn(`[loading-character] pictures are taken on the page, as their worker ${II}`), xI = !0, null === (RI = bI) || void 0 === RI || RI.then((II => {
        II.terminate()
      }), (() => {})), bI = null;
      for (const sI of HI.values()) sI("failed");
      HI.clear()
    }

    function rI() {
      return bI ??= (async () => {
        const II = await async function() {
          return await qI.ready(), qI.start()
        }(), RI = new Promise(((RI, sI) => {
          II.onmessage = sI => {
            var WI;
            let {
              data: QI
            } = sI;
            "started" !== QI.type ? "failed" !== QI.type ? (null === (WI = HI.get(QI.id)) || void 0 === WI || WI(QI.url), HI.delete(QI.id)) : KI(`failed a picture (${QI.message})`) : RI(II)
          }, II.onerror = II => {
            II.preventDefault();
            const RI = II.message || "its script did not load or run";
            KI(`stopped (${RI})`), sI(new Error(RI))
          }
        }));
        return (0, XI.o)(RI, EI, `did not start in ${EI/1e3} s`).catch((RI => {
          throw II.terminate(), RI
        }))
      })(), bI
    }
    const dI = 480,
      jI = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function nI(II, RI) {
      try {
        performance.measure(II, {
          start: RI,
          end: performance.now()
        })
      } catch {}
    }

    function ZI(II) {
      const RI = Math.min(II.width, Math.round(II.height * cI.e));
      return {
        canvas: II,
        x: Math.round((II.width - RI) / 2),
        width: RI
      }
    }

    function LI(II, RI, sI, WI) {
      return new Promise((QI => {
        let TI = !1;
        const gI = WI => {
          (0, eI.e)((() => {
            if (!RI() || !II.isConnected) return void QI();
            const eI = ZI(II),
              MI = CI(eI);
            if (null === MI) return void QI();
            const OI = sI.wanted(MI.height);
            if ("take" !== OI) return "gA" === OI && sI.gA(), void QI();
            const lI = (0, JI.m)(),
              AI = () => {
                WI > 1 && RI() ? gI(WI - 1) : QI()
              },
              cI = II => {
                const RI = performance.now();
                sI.taken(II, MI.height, lI), nI(jI.keep, RI)
              },
              zI = performance.now(),
              qI = !TI && sI.offThread() && pI && vI() ? function(II, RI) {
                const {
                  canvas: sI,
                  x: WI,
                  width: QI
                } = II;
                try {
                  if ((0, wI.isBlink)()) {
                    const II = {
                      resizeWidth: RI.width,
                      resizeHeight: RI.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(sI, WI, 0, QI, sI.height, II).then((II => ({
                      bitmap: II,
                      crop: {
                        x: 0,
                        width: II.width
                      }
                    })))
                  }
                  return createImageBitmap(sI).then((II => ({
                    bitmap: II,
                    crop: {
                      x: WI,
                      width: QI
                    }
                  })))
                } catch {
                  return null
                }
              }(eI, MI) : null;
            if (null === qI) {
              const II = FI(eI);
              return nI(jI.page, zI), null === II ? void AI() : (cI(II), void QI())
            }
            nI(jI.snapshot, zI);
            (async () => {
              let II;
              try {
                II = await qI
              } catch {
                return TI = !0, void AI()
              }
              const RI = await async function(II, RI, sI, WI) {
                let QI = null;
                if (!xI) try {
                  QI = await rI()
                } catch (OI) {
                  KI(`did not start (${String(OI)})`)
                }
                if (null === QI || xI) return II.close(), "failed";
                const TI = ++SI,
                  eI = new Promise((II => {
                    HI.set(TI, II)
                  })),
                  gI = {
                    type: "picture",
                    id: TI,
                    bitmap: II,
                    crop: RI,
                    width: sI,
                    height: WI
                  };
                try {
                  QI.postMessage(gI, [II])
                } catch (OI) {
                  return HI.delete(TI), II.close(), KI(`refused a picture (${String(OI)})`), "failed"
                }
                const MI = `did not answer in ${kI/1e3} s`;
                return (0, XI.o)(eI, kI, MI).catch((() => (KI(MI), "failed")))
              }(II.bitmap, II.crop, MI.width, MI.height).catch((() => "failed"));
              nI(jI.worker, zI), null !== RI && "failed" !== RI ? (cI(RI), QI()) : AI()
            })()
          }))
        };
        gI(WI)
      }))
    }

    function CI(II) {
      let {
        canvas: RI,
        width: sI
      } = II;
      if (0 === sI || 0 === RI.height) return null;
      const WI = Math.min(1, dI / RI.height);
      return {
        width: Math.max(1, Math.round(sI * WI)),
        height: Math.max(1, Math.round(RI.height * WI))
      }
    }

    function FI(II) {
      const RI = CI(II);
      if (null === RI) return null;
      const {
        canvas: sI,
        x: WI,
        width: QI
      } = II, TI = document.createElement("canvas");
      TI.width = RI.width, TI.height = RI.height;
      const eI = TI.getContext("2d", {
        willReadFrequently: !0
      });
      return eI ? (eI.drawImage(sI, WI, 0, QI, sI.height, 0, 0, TI.width, TI.height), function(II) {
        for (let RI = 3; RI < II.length; RI += 4)
          if (0 !== II[RI]) return !0;
        return !1
      }(eI.getImageData(0, 0, TI.width, TI.height).data) ? TI.toDataURL("image/webp", .85) : null) : null
    }
    var iI = sI(39115);
    const mI = 16,
      VI = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: eI.v
      },
      DI = 30,
      BI = 1e4,
      tI = gI.d * cI.e / cI.b,
      fI = 40;

    function YI(II, RI, sI, OI) {
      let lI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const AI = TI.i.openCharacter(II, "player");
      let cI = !1,
        JI = !1,
        qI = null;
      const XI = {
        alpha: TI.c.player.yaw,
        beta: TI.c.player.pitch
      };
      let wI = XI,
        EI = null;
      const kI = () => {
          var II;
          null === (II = EI) || void 0 === II || II(), EI = null
        },
        bI = (II, RI) => {
          wI = (0, MI.h)(wI, II, RI), AI.setOrbit({
            yaw: wI.alpha,
            pitch: wI.beta
          })
        };
      let xI = null,
        SI = null;
      const HI = (II, RI) => {
          (0, zI.n)((() => cI ? {
            dx: 0,
            dy: 0
          } : II()), ((II, RI) => {
            cI || bI(II, RI)
          }), eI.e, (() => {
            cI || RI()
          }))
        },
        pI = async () => {
          const II = AI.dev.canvas(),
            RI = await (WI = () => II.isConnected && function(II) {
              const RI = uI(ZI(II), mI);
              return null !== RI && NI(RI.pixels)
            }(II), QI = eI.e, TI = () => !cI && AI.isReady(), gI = VI, new Promise((II => {
              let RI = Number.NEGATIVE_INFINITY;
              const sI = () => {
                QI((() => {
                  try {
                    if (!TI()) return void II(!1);
                    if (gI.skip()) return void II(!0);
                    const QI = gI.now();
                    if (QI - RI >= gI.minGapMs && (RI = QI, WI())) return void II(!0);
                    sI()
                  } catch (QI) {
                    console.warn("[loading-character] couldn't read a figure's frame", QI), II(!1)
                  }
                }))
              };
              sI()
            })));
          var WI, QI, TI, gI;
          return !RI || cI || JI || (JI = !0, HI(lI, (() => {
            JI && sI(!0)
          }))), RI
        };
      return AI.ready.then((() => {
        if (cI) return !1;
        for (const eI of WI.s) {
          var II;
          AI.setCosmetic(eI, null !== (II = RI.cosmetics[eI]) && void 0 !== II ? II : (0, QI.c)(eI))
        }
        const sI = Promise.all(WI.s.map((II => AI.untilDrawn(II)))).then((() => !0)),
          TI = new Promise((II => {
            setTimeout((() => {
              (0, eI.e)((() => {
                II(!1)
              }))
            }), BI)
          }));
        return Promise.race([sI, TI])
      })).then((async II => {
        if (!cI && AI.isReady() && await pI() && II) return LI(AI.dev.canvas(), (() => !cI && AI.isReady()), OI, DI)
      })).catch((II => {
        console.warn("[loading-character] a figure couldn't draw", II)
      })), {
        resize: (II, RI) => {
          const WI = (0, gI.g)(II, RI, window.devicePixelRatio, void 0, tI),
            QI = null !== qI && (qI[0] !== WI[0] || qI[1] !== WI[1]);
          qI = WI, AI.resize(II, RI, tI), QI && JI && (JI = !1, sI(!1), pI())
        },
        turn: (II, RI) => {
          kI(), !cI && AI.isReady() && bI(II, RI)
        },
        settle: II => {
          if (kI(), cI || !AI.isReady()) return;
          const RI = wI,
            sI = {
              alpha: (0, zI.g)(wI.alpha, XI.alpha),
              beta: XI.beta
            },
            WI = performance.now();
          let QI = 0;
          const TI = () => {
            const eI = (performance.now() - WI) / II;
            wI = (0, zI.j)(RI, sI, eI), AI.setOrbit({
              yaw: wI.alpha,
              pitch: wI.beta
            }), QI = eI < 1 ? requestAnimationFrame(TI) : 0
          };
          QI = requestAnimationFrame(TI), EI = () => {
            cancelAnimationFrame(QI)
          }
        },
        stopSettle: kI,
        showTurned: HI,
        readHitMask: () => {
          var II;
          null === (II = SI) || void 0 === II || II();
          const RI = II => {
            SI = (0, eI.e)((() => {
              SI = null;
              const sI = AI.dev.canvas(),
                WI = !cI && AI.isReady() && sI.isConnected ? function(II) {
                  const RI = uI({
                    canvas: II,
                    x: 0,
                    width: II.width
                  }, fI);
                  if (null === RI || !NI(RI.pixels)) return null;
                  const sI = new Uint8Array(RI.cols * RI.rows);
                  for (let WI = 0; WI < sI.length; WI++) sI[WI] = 0 !== RI.pixels[4 * WI + 3] ? 1 : 0;
                  return {
                    cols: RI.cols,
                    rows: RI.rows,
                    drawn: sI
                  }
                }(sI) : null;
              null !== WI ? xI = WI : II > 1 && !cI && RI(II - 1)
            }))
          };
          RI(DI)
        },
        hitMask: () => xI,
        close: () => {
          var II;
          cI = !0, kI(), null === (II = SI) || void 0 === II || II(), AI.close()
        }
      }
    }

    function UI(II, RI) {
      return new Promise((sI => {
        const WI = QI => {
          (0, eI.e)((() => {
            if (!RI()) return void sI(null);
            const TI = II.isConnected ? FI(ZI(II)) : null;
            null !== TI || QI <= 1 || !II.isConnected ? sI(TI) : WI(QI - 1)
          }))
        };
        WI(DI)
      }))
    }
    let GI = null;

    function uI(II, RI) {
      let {
        canvas: sI,
        x: WI,
        width: QI
      } = II;
      if (0 === QI || 0 === sI.height) return null;
      if (GI ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === GI) return null;
      const TI = GI.canvas;
      TI.height = Math.min(sI.height, RI), TI.width = Math.max(1, Math.round(QI * TI.height / sI.height));
      const eI = GI;
      return eI.imageSmoothingQuality = "high", eI.drawImage(sI, WI, 0, QI, sI.height, 0, 0, TI.width, TI.height), {
        cols: TI.width,
        rows: TI.height,
        pixels: eI.getImageData(0, 0, TI.width, TI.height).data
      }
    }

    function NI(II) {
      for (let RI = 3; RI < II.length; RI += 4)
        if (0 !== II[RI]) return !0;
      return !1
    }
    async function aI(II) {
      var RI;
      await AI.k.load();
      const sI = {
          name: II.name,
          info: null,
          colour: null !== (RI = II.nameColour) && void 0 !== RI ? RI : "default",
          ranks: II.ranks,
          effects: [],
          health: null,
          Ge: null,
          hideNameSeed: null,
          player: !II.isYou && void 0 === II.relation
        },
        WI = document.createElement("canvas");
      WI.getContext("2d", {
        willReadFrequently: !0
      });
      const [QI, TI] = (0, lI.b)((0, lI.d)(OI.e.Nametag, sI), WI, !0);
      return 0 === QI || 0 === TI ? null : {
        src: WI.toDataURL("image/png"),
        width: QI,
        height: TI
      }
    }
  },
  36669: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      h: () => QI,
      j: () => AI
    });
    var WI = sI(1976);

    function QI(II) {
      var RI;
      return {
        ...gI.store,
        yaw: gI.store.yaw + (null !== (RI = WI.d[II].previewYaw) && void 0 !== RI ? RI : 0)
      }
    }
    const TI = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      eI = {
        ...TI,
        radius: 33,
        target: [0, 3.9, 0]
      },
      gI = {
        player: TI,
        store: eI,
        showcase: {
          ...eI,
          target: [0, 1.9, 0]
        }
      };

    function MI(II, RI) {
      II instanceof Promise ? II.then(RI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : RI(II)
    }
    class OI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var RI;
        this.view = II, null === (RI = this.opened) || void 0 === RI || RI.show(II)
      }
      resize(II, RI) {
        var sI;
        this.size = {
          width: II,
          height: RI
        }, null === (sI = this.opened) || void 0 === sI || sI.resize(II, RI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class lI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, RI;
        return null !== (II = null === (RI = this.opened) || void 0 === RI ? void 0 : RI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, RI) {
        var sI;
        null === (sI = this.opened) || void 0 === sI || sI.setCosmetic(II, RI)
      }
      setNametag(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setNametag(II)
      }
      playEmote(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.playEmote(II)
      }
      setOrbit(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      async untilDrawn(II) {
        var RI;
        await this.ready, await (null === (RI = this.opened) || void 0 === RI ? void 0 : RI.untilDrawn(II))
      }
      resize() {
        for (var II, RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        this.size = sI, null === (II = this.opened) || void 0 === II || II.resize(...sI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const AI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new OI(this.current().openMob(II))
      }
      openPet(II) {
        return new OI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new OI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, RI) {
        return new lI(this.current().openCharacter(II, RI))
      }
    }
  },
  36667: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.d,
      e: () => WI.h,
      i: () => WI.j
    });
    var WI = sI(36669);
    class QI {
      constructor(II) {
        this.load = II, this.loaded = null, this.loading = null
      }
      run(II) {
        return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
          throw this.loading = null, II
        })), this.loading.then(II))
      }
    }
    class TI {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new QI((() => Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(316), sI.e(123), sI.e(317), sI.e(96), sI.e(93), sI.e(97), sI.e(314), sI.e(94), sI.e(95), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(341), sI.e(288), sI.e(304), sI.e(319), sI.e(322), sI.e(99), sI.e(281), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(98), sI.e(186)]).then((() => sI(44679))))), this.characterScene = new QI((() => Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(316), sI.e(123), sI.e(317), sI.e(96), sI.e(93), sI.e(97), sI.e(314), sI.e(94), sI.e(95), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(341), sI.e(176), sI.e(288), sI.e(304), sI.e(319), sI.e(322), sI.e(99), sI.e(242), sI.e(281), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(269), sI.e(98), sI.e(305), sI.e(184)]).then((() => sI(44795)))))
      }
      openMob(II) {
        return this.mobScene.run((RI => RI.openMobPreview(II)))
      }
      openPet(II) {
        return this.mobScene.run((RI => RI.openPetPreview(II)))
      }
      openMobLineup(II) {
        return this.mobScene.run((RI => RI.openMobLineupPreview(II)))
      }
      openCharacter(II, RI) {
        return this.characterScene.run((sI => sI.openCharacterPreview(II, RI)))
      }
    }
    WI.j.setDefaultHost((() => new TI))
  },
  38968: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      g: () => TI
    });
    const WI = 4e5,
      QI = 2;

    function TI(II, RI, sI) {
      let [TI, eI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, RI], gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WI, MI = Math.min(Number.isFinite(sI) && sI > 0 ? sI : 1, QI);
      const OI = Math.max(0, TI, II) * Math.max(0, eI, RI) * MI * MI;
      return OI > gI && (MI *= Math.sqrt(gI / OI)), [Math.max(1, Math.floor(Math.max(0, II) * MI)), Math.max(1, Math.floor(Math.max(0, RI) * MI))]
    }
  },
  38959: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI,
      i: () => lI,
      k: () => zI,
      o: () => AI,
      p: () => wI,
      r: () => JI,
      u: () => qI,
      v: () => cI
    });
    const WI = 30,
      QI = 4;
    let TI = 0,
      eI = !1,
      gI = !1,
      MI = Number.NEGATIVE_INFINITY,
      OI = [];

    function lI() {
      0 === TI && (eI = !1, gI = !1), TI++;
      let II = !1;
      return () => {
        II || (II = !0, TI--)
      }
    }

    function AI(II) {
      II && (gI = !0)
    }

    function cI() {
      return gI
    }

    function zI(II) {
      eI = II
    }

    function JI() {
      return TI > 0
    }

    function qI(II) {
      return !(TI > 0 && (eI || II - MI < 1e3 / WI - QI)) && (MI = II, !0)
    }

    function XI(II) {
      return OI.push(II), () => {
        OI = OI.filter((RI => RI !== II))
      }
    }

    function wI() {
      if (0 === OI.length) return;
      const II = OI;
      OI = [];
      for (const sI of II) try {
        sI()
      } catch (RI) {
        console.warn("[bloxd-previews] an after-draw callback threw", RI)
      }
    }
  },
  39303: (II, RI, sI) => {
    function WI(II) {
      return "fetch" === II || "timeout" === II || "integrity" === II ? "download" : "browser"
    }
    sI.d(RI, {
      e: () => QI,
      h: () => MI,
      i: () => lI,
      k: () => gI,
      l: () => eI,
      n: () => OI,
      p: () => WI,
      s: () => TI
    });
    const QI = "https://discord.gg/playbloxd";

    function TI(II, RI) {
      return "download" === II ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === II || "noContext" === II || "graphicsLost" === II ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: `wasmUnsupported:${II}Help${RI?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: RI ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: RI ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === II ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function eI(II, RI) {
      return {
        ...TI(II, RI),
        help: RI ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${II}StillHelp`
      }
    }

    function gI(II) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function MI(II, RI) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: RI ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: II.code
        },
        discordLink: RI,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function OI() {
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

    function lI(II, RI, sI) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: sI ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: II.reason
        },
        discordLink: null === II.name,
        confirm: RI ? "general:reconnect" : II.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39111: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    const WI = {
      wait: function(II) {
        return new Promise((RI => {
          setTimeout(RI, II)
        }))
      },
      stallMs: 2e4
    };
    class QI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WI;
        this.url = II, this.options = RI, this.timing = sI, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = II
      }
      ready() {
        if (null === this.fetched) {
          const II = new AbortController;
          this.fetchAbort = II, this.fetched = this.fetchWithRetries(II.signal).then((RI => (this.fetchAbort === II && (this.fetchAbort = null), RI)))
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
      async fetchWithRetries(II) {
        for (let RI = 0;; RI++) {
          const sI = new URL(this.url);
          if (RI > 0 && sI.searchParams.set("cache-bust", `${Date.now()}-${RI}`), await this.fetchWhole(sI, II)) return this.scriptUrl = sI, !0;
          if (RI >= 3 || II.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** RI), II.aborted) return !1
        }
      }
      async fetchWhole(II, RI) {
        const sI = new AbortController;
        let WI;
        const QI = () => {
            clearTimeout(WI), WI = setTimeout((() => {
              sI.abort()
            }), this.timing.stallMs)
          },
          TI = () => {
            sI.abort()
          };
        RI.addEventListener("abort", TI, {
          once: !0
        }), QI();
        try {
          var eI;
          const RI = await fetch(II, {
            signal: sI.signal
          });
          if (!RI.ok) return !1;
          const WI = null === (eI = RI.body) || void 0 === eI ? void 0 : eI.getReader();
          if (!WI) return !1;
          for (;;) {
            const {
              done: II
            } = await WI.read();
            if (II) return !0;
            QI()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(WI), RI.removeEventListener("abort", TI)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);