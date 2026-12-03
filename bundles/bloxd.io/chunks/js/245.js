export const id = 245;
export const ids = [245, 271];
export const modules = {
  39089: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      capturePreviewPicture: () => lU,
      holdPreviewsLow: () => pU.g,
      openLiveFigure: () => fU,
      pageRenderBackend: () => rU.z,
      rasterNametag: () => mU
    });
    var tU = FU(1487),
      aU = FU(4089),
      gU = FU(36805),
      pU = FU(39097),
      nU = FU(39100),
      NU = FU(4445),
      dU = FU(39105),
      AU = FU(39114),
      oU = FU(39200),
      WU = FU(5475);
    var KU = FU(5501);
    var xU = FU(5492);
    const LU = new(FU(39243).d)(new URL(FU.p + FU.u(43), FU.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var eU = FU(888),
      bU = FU(101);
    const qU = 3e4,
      CU = 1e4;
    let vU = null,
      iU = !1,
      sU = 0;
    const GU = new Map;
    const PU = !1;

    function hU() {
      return !iU && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, bU.isWebKit)()
    }

    function EU(UU) {
      var uU;
      iU || console.warn(`[loading-character] pictures are taken on the page, as their worker ${UU}`), iU = !0, null === (uU = vU) || void 0 === uU || uU.then((UU => {
        UU.terminate()
      }), (() => {})), vU = null;
      for (const FU of GU.values()) FU("failed");
      GU.clear()
    }

    function yU() {
      return vU ??= (async () => {
        const UU = await async function() {
          return await LU.ready(), LU.start()
        }(), uU = new Promise(((uU, FU) => {
          UU.onmessage = FU => {
            var tU;
            let {
              data: aU
            } = FU;
            "started" !== aU.type ? "failed" !== aU.type ? (null === (tU = GU.get(aU.id)) || void 0 === tU || tU(aU.url), GU.delete(aU.id)) : EU(`failed a picture (${aU.message})`) : uU(UU)
          }, UU.onerror = UU => {
            UU.preventDefault();
            const uU = UU.message || "its script did not load or run";
            EU(`stopped (${uU})`), FU(new Error(uU))
          }
        }));
        return (0, eU.h)(uU, qU, `did not start in ${qU/1e3} s`).catch((uU => {
          throw UU.terminate(), uU
        }))
      })(), vU
    }
    const cU = 480,
      zU = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function JU(UU, uU) {
      try {
        performance.measure(UU, {
          start: uU,
          end: performance.now()
        })
      } catch {}
    }

    function SU(UU) {
      const uU = Math.min(UU.width, Math.round(UU.height * WU.f));
      return {
        canvas: UU,
        x: Math.round((UU.width - uU) / 2),
        width: uU
      }
    }

    function ZU(UU, uU, FU, tU) {
      return new Promise((aU => {
        let gU = !1;
        const nU = tU => {
          (0, pU.d)((() => {
            if (!uU() || !UU.isConnected) return void aU();
            const pU = SU(UU),
              NU = jU(pU);
            if (null === NU) return void aU();
            const dU = FU.wanted(NU.height);
            if ("take" !== dU) return "oo" === dU && FU.oo(), void aU();
            const AU = (0, xU.t)(),
              oU = () => {
                tU > 1 && uU() ? nU(tU - 1) : aU()
              },
              WU = UU => {
                const uU = performance.now();
                FU.taken(UU, NU.height, AU), JU(zU.keep, uU)
              },
              KU = performance.now(),
              LU = !gU && FU.offThread() && PU && hU() ? function(UU, uU) {
                const {
                  canvas: FU,
                  x: tU,
                  width: aU
                } = UU;
                try {
                  if ((0, bU.isBlink)()) {
                    const UU = {
                      resizeWidth: uU.width,
                      resizeHeight: uU.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(FU, tU, 0, aU, FU.height, UU).then((UU => ({
                      bitmap: UU,
                      crop: {
                        x: 0,
                        width: UU.width
                      }
                    })))
                  }
                  return createImageBitmap(FU).then((UU => ({
                    bitmap: UU,
                    crop: {
                      x: tU,
                      width: aU
                    }
                  })))
                } catch {
                  return null
                }
              }(pU, NU) : null;
            if (null === LU) {
              const UU = QU(pU);
              return JU(zU.page, KU), null === UU ? void oU() : (WU(UU), void aU())
            }
            JU(zU.snapshot, KU);
            (async () => {
              let UU;
              try {
                UU = await LU
              } catch {
                return gU = !0, void oU()
              }
              const uU = await async function(UU, uU, FU, tU) {
                let aU = null;
                if (!iU) try {
                  aU = await yU()
                } catch (dU) {
                  EU(`did not start (${String(dU)})`)
                }
                if (null === aU || iU) return UU.close(), "failed";
                const gU = ++sU,
                  pU = new Promise((UU => {
                    GU.set(gU, UU)
                  })),
                  nU = {
                    type: "picture",
                    id: gU,
                    bitmap: UU,
                    crop: uU,
                    width: FU,
                    height: tU
                  };
                try {
                  aU.postMessage(nU, [UU])
                } catch (dU) {
                  return GU.delete(gU), UU.close(), EU(`refused a picture (${String(dU)})`), "failed"
                }
                const NU = `did not answer in ${CU/1e3} s`;
                return (0, eU.h)(pU, CU, NU).catch((() => (EU(NU), "failed")))
              }(UU.bitmap, UU.crop, NU.width, NU.height).catch((() => "failed"));
              JU(zU.worker, KU), null !== uU && "failed" !== uU ? (WU(uU), aU()) : oU()
            })()
          }))
        };
        nU(tU)
      }))
    }

    function jU(UU) {
      let {
        canvas: uU,
        width: FU
      } = UU;
      if (0 === FU || 0 === uU.height) return null;
      const tU = Math.min(1, cU / uU.height);
      return {
        width: Math.max(1, Math.round(FU * tU)),
        height: Math.max(1, Math.round(uU.height * tU))
      }
    }

    function QU(UU) {
      const uU = jU(UU);
      if (null === uU) return null;
      const {
        canvas: FU,
        x: tU,
        width: aU
      } = UU, gU = document.createElement("canvas");
      gU.width = uU.width, gU.height = uU.height;
      const pU = gU.getContext("2d", {
        willReadFrequently: !0
      });
      return pU ? (pU.drawImage(FU, tU, 0, aU, FU.height, 0, 0, gU.width, gU.height), function(UU) {
        for (let uU = 3; uU < UU.length; uU += 4)
          if (0 !== UU[uU]) return !0;
        return !1
      }(pU.getImageData(0, 0, gU.width, gU.height).data) ? gU.toDataURL("image/webp", .85) : null) : null
    }
    var rU = FU(39249);
    const IU = 16,
      kU = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: pU.s
      },
      BU = 30,
      MU = 1e4,
      XU = nU.e * WU.f / WU.d,
      RU = 40;

    function fU(UU, uU, FU, dU) {
      let AU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const oU = gU.i.openCharacter(UU, "player");
      let WU = !1,
        xU = !1,
        LU = null;
      const eU = {
        alpha: gU.c.player.yaw,
        beta: gU.c.player.pitch
      };
      let bU = eU,
        qU = null;
      const CU = () => {
          var UU;
          null === (UU = qU) || void 0 === UU || UU(), qU = null
        },
        vU = (UU, uU) => {
          bU = (0, NU.i)(bU, UU, uU), oU.setOrbit({
            yaw: bU.alpha,
            pitch: bU.beta
          })
        };
      let iU = null,
        sU = null;
      const GU = (UU, uU) => {
          (0, KU.n)((() => WU ? {
            dx: 0,
            dy: 0
          } : UU()), ((UU, uU) => {
            WU || vU(UU, uU)
          }), pU.d, (() => {
            WU || uU()
          }))
        },
        PU = async () => {
          const UU = oU.dev.canvas(),
            uU = await (tU = () => UU.isConnected && function(UU) {
              const uU = TU(SU(UU), IU);
              return null !== uU && HU(uU.pixels)
            }(UU), aU = pU.d, gU = () => !WU && oU.isReady(), nU = kU, new Promise((UU => {
              let uU = Number.NEGATIVE_INFINITY;
              const FU = () => {
                aU((() => {
                  try {
                    if (!gU()) return void UU(!1);
                    if (nU.skip()) return void UU(!0);
                    const aU = nU.now();
                    if (aU - uU >= nU.minGapMs && (uU = aU, tU())) return void UU(!0);
                    FU()
                  } catch (aU) {
                    console.warn("[loading-character] couldn't read a figure's frame", aU), UU(!1)
                  }
                }))
              };
              FU()
            })));
          var tU, aU, gU, nU;
          return !uU || WU || xU || (xU = !0, GU(AU, (() => {
            xU && FU(!0)
          }))), uU
        };
      return oU.ready.then((() => {
        if (WU) return !1;
        for (const pU of tU.r) {
          var UU;
          oU.setCosmetic(pU, null !== (UU = uU.cosmetics[pU]) && void 0 !== UU ? UU : (0, aU.e)(pU))
        }
        const FU = Promise.all(tU.r.map((UU => oU.untilDrawn(UU)))).then((() => !0)),
          gU = new Promise((UU => {
            setTimeout((() => {
              (0, pU.d)((() => {
                UU(!1)
              }))
            }), MU)
          }));
        return Promise.race([FU, gU])
      })).then((async UU => {
        if (!WU && oU.isReady() && await PU() && UU) return ZU(oU.dev.canvas(), (() => !WU && oU.isReady()), dU, BU)
      })).catch((UU => {
        console.warn("[loading-character] a figure couldn't draw", UU)
      })), {
        resize: (UU, uU) => {
          const tU = (0, nU.f)(UU, uU, window.devicePixelRatio, void 0, XU),
            aU = null !== LU && (LU[0] !== tU[0] || LU[1] !== tU[1]);
          LU = tU, oU.resize(UU, uU, XU), aU && xU && (xU = !1, FU(!1), PU())
        },
        turn: (UU, uU) => {
          CU(), !WU && oU.isReady() && vU(UU, uU)
        },
        settle: UU => {
          if (CU(), WU || !oU.isReady()) return;
          const uU = bU,
            FU = {
              alpha: (0, KU.h)(bU.alpha, eU.alpha),
              beta: eU.beta
            },
            tU = performance.now();
          let aU = 0;
          const gU = () => {
            const pU = (performance.now() - tU) / UU;
            bU = (0, KU.k)(uU, FU, pU), oU.setOrbit({
              yaw: bU.alpha,
              pitch: bU.beta
            }), aU = pU < 1 ? requestAnimationFrame(gU) : 0
          };
          aU = requestAnimationFrame(gU), qU = () => {
            cancelAnimationFrame(aU)
          }
        },
        stopSettle: CU,
        showTurned: GU,
        readHitMask: () => {
          var UU;
          null === (UU = sU) || void 0 === UU || UU();
          const uU = UU => {
            sU = (0, pU.d)((() => {
              sU = null;
              const FU = oU.dev.canvas(),
                tU = !WU && oU.isReady() && FU.isConnected ? function(UU) {
                  const uU = TU({
                    canvas: UU,
                    x: 0,
                    width: UU.width
                  }, RU);
                  if (null === uU || !HU(uU.pixels)) return null;
                  const FU = new Uint8Array(uU.cols * uU.rows);
                  for (let tU = 0; tU < FU.length; tU++) FU[tU] = 0 !== uU.pixels[4 * tU + 3] ? 1 : 0;
                  return {
                    cols: uU.cols,
                    rows: uU.rows,
                    drawn: FU
                  }
                }(FU) : null;
              null !== tU ? iU = tU : UU > 1 && !WU && uU(UU - 1)
            }))
          };
          uU(BU)
        },
        hitMask: () => iU,
        close: () => {
          var UU;
          WU = !0, CU(), null === (UU = sU) || void 0 === UU || UU(), oU.close()
        }
      }
    }

    function lU(UU, uU) {
      return new Promise((FU => {
        const tU = aU => {
          (0, pU.d)((() => {
            if (!uU()) return void FU(null);
            const gU = UU.isConnected ? QU(SU(UU)) : null;
            null !== gU || aU <= 1 || !UU.isConnected ? FU(gU) : tU(aU - 1)
          }))
        };
        tU(BU)
      }))
    }
    let OU = null;

    function TU(UU, uU) {
      let {
        canvas: FU,
        x: tU,
        width: aU
      } = UU;
      if (0 === aU || 0 === FU.height) return null;
      if (OU ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === OU) return null;
      const gU = OU.canvas;
      gU.height = Math.min(FU.height, uU), gU.width = Math.max(1, Math.round(aU * gU.height / FU.height));
      const pU = OU;
      return pU.imageSmoothingQuality = "high", pU.drawImage(FU, tU, 0, aU, FU.height, 0, 0, gU.width, gU.height), {
        cols: gU.width,
        rows: gU.height,
        pixels: pU.getImageData(0, 0, gU.width, gU.height).data
      }
    }

    function HU(UU) {
      for (let uU = 3; uU < UU.length; uU += 4)
        if (0 !== UU[uU]) return !0;
      return !1
    }
    async function mU(UU) {
      var uU;
      await oU.j.load();
      const FU = {
          name: UU.name,
          info: null,
          colour: null !== (uU = UU.nameColour) && void 0 !== uU ? uU : "default",
          ranks: UU.ranks,
          effects: [],
          health: null,
          Zp: null,
          hideNameSeed: null,
          player: !UU.isYou && void 0 === UU.relation
        },
        tU = document.createElement("canvas");
      tU.getContext("2d", {
        willReadFrequently: !0
      });
      const [aU, gU] = (0, AU.b)((0, AU.f)(dU.e.Nametag, FU), tU, !0);
      return 0 === aU || 0 === gU ? null : {
        src: tU.toDataURL("image/png"),
        width: aU,
        height: gU
      }
    }
  },
  36814: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => aU,
      i: () => oU
    });
    var tU = FU(1906);

    function aU(UU) {
      var uU;
      return {
        ...nU.store,
        yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
      }
    }
    const gU = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      pU = {
        ...gU,
        radius: 33,
        target: [0, 3.9, 0]
      },
      nU = {
        player: gU,
        store: pU,
        showcase: {
          ...pU,
          target: [0, 1.9, 0]
        }
      };

    function NU(UU, uU) {
      UU instanceof Promise ? UU.then(uU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : uU(UU)
    }
    class dU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var uU;
        this.view = UU, null === (uU = this.opened) || void 0 === uU || uU.show(UU)
      }
      resize(UU, uU) {
        var FU;
        this.size = {
          width: UU,
          height: uU
        }, null === (FU = this.opened) || void 0 === FU || FU.resize(UU, uU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class AU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, uU;
        return null !== (UU = null === (uU = this.opened) || void 0 === uU ? void 0 : uU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, uU) {
        var FU;
        null === (FU = this.opened) || void 0 === FU || FU.setCosmetic(UU, uU)
      }
      setNametag(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setNametag(UU)
      }
      playEmote(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.playEmote(UU)
      }
      setOrbit(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      async untilDrawn(UU) {
        var uU;
        await this.ready, await (null === (uU = this.opened) || void 0 === uU ? void 0 : uU.untilDrawn(UU))
      }
      resize() {
        for (var UU, uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        this.size = FU, null === (UU = this.opened) || void 0 === UU || UU.resize(...FU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const oU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new dU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new dU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new dU(this.current().openMobLineup(UU))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, uU) {
        return new AU(this.current().openCharacter(UU, uU))
      }
    }
  },
  36805: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU.e,
      g: () => tU.h,
      i: () => tU.i
    });
    var tU = FU(36814);
    class aU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class gU {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(288), FU.e(304), FU.e(319), FU.e(322), FU.e(99), FU.e(281), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(98), FU.e(186)]).then((() => FU(44853))))), this.characterScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(176), FU.e(288), FU.e(304), FU.e(319), FU.e(322), FU.e(99), FU.e(242), FU.e(281), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(269), FU.e(98), FU.e(305), FU.e(184)]).then((() => FU(44934)))))
      }
      openMob(UU) {
        return this.mobScene.run((uU => uU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((uU => uU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((uU => uU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, uU) {
        return this.characterScene.run((FU => FU.openCharacterPreview(UU, uU)))
      }
    }
    tU.i.setDefaultHost((() => new gU))
  },
  39100: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => gU
    });
    const tU = 4e5,
      aU = 2;

    function gU(UU, uU, FU) {
      let [gU, pU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, uU], nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tU, NU = Math.min(Number.isFinite(FU) && FU > 0 ? FU : 1, aU);
      const dU = Math.max(0, gU, UU) * Math.max(0, pU, uU) * NU * NU;
      return dU > nU && (NU *= Math.sqrt(nU / dU)), [Math.max(1, Math.floor(Math.max(0, UU) * NU)), Math.max(1, Math.floor(Math.max(0, uU) * NU))]
    }
  },
  39097: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => AU,
      h: () => KU,
      i: () => oU,
      j: () => bU,
      m: () => xU,
      p: () => LU,
      s: () => WU
    });
    const tU = 30,
      aU = 4;
    let gU = 0,
      pU = !1,
      nU = !1,
      NU = Number.NEGATIVE_INFINITY,
      dU = [];

    function AU() {
      0 === gU && (pU = !1, nU = !1), gU++;
      let UU = !1;
      return () => {
        UU || (UU = !0, gU--)
      }
    }

    function oU(UU) {
      UU && (nU = !0)
    }

    function WU() {
      return nU
    }

    function KU(UU) {
      pU = UU
    }

    function xU() {
      return gU > 0
    }

    function LU(UU) {
      return !(gU > 0 && (pU || UU - NU < 1e3 / tU - aU)) && (NU = UU, !0)
    }

    function eU(UU) {
      return dU.push(UU), () => {
        dU = dU.filter((uU => uU !== UU))
      }
    }

    function bU() {
      if (0 === dU.length) return;
      const UU = dU;
      dU = [];
      for (const FU of UU) try {
        FU()
      } catch (uU) {
        console.warn("[bloxd-previews] an after-draw callback threw", uU)
      }
    }
  },
  39446: (UU, uU, FU) => {
    function tU(UU) {
      return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
    }
    FU.d(uU, {
      b: () => aU,
      d: () => NU,
      e: () => AU,
      g: () => nU,
      k: () => pU,
      n: () => dU,
      q: () => tU,
      t: () => gU
    });
    const aU = "https://discord.gg/playbloxd";

    function gU(UU, uU) {
      return "download" === UU ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${UU}Title`,
        help: `wasmUnsupported:${UU}Help${uU?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: uU ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: uU ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === UU ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function pU(UU, uU) {
      return {
        ...gU(UU, uU),
        help: uU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
      }
    }

    function nU(UU) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${UU}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function NU(UU, uU) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: uU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: UU.code
        },
        discordLink: uU,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function dU() {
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

    function AU(UU, uU, FU) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: FU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: UU.reason
        },
        discordLink: null === UU.name,
        confirm: uU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39243: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    const tU = {
      wait: function(UU) {
        return new Promise((uU => {
          setTimeout(uU, UU)
        }))
      },
      stallMs: 2e4
    };
    class aU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU;
        this.url = UU, this.options = uU, this.timing = FU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
      }
      ready() {
        if (null === this.fetched) {
          const UU = new AbortController;
          this.fetchAbort = UU, this.fetched = this.fetchWithRetries(UU.signal).then((uU => (this.fetchAbort === UU && (this.fetchAbort = null), uU)))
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
      async fetchWithRetries(UU) {
        for (let uU = 0;; uU++) {
          const FU = new URL(this.url);
          if (uU > 0 && FU.searchParams.set("cache-bust", `${Date.now()}-${uU}`), await this.fetchWhole(FU, UU)) return this.scriptUrl = FU, !0;
          if (uU >= 3 || UU.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** uU), UU.aborted) return !1
        }
      }
      async fetchWhole(UU, uU) {
        const FU = new AbortController;
        let tU;
        const aU = () => {
            clearTimeout(tU), tU = setTimeout((() => {
              FU.abort()
            }), this.timing.stallMs)
          },
          gU = () => {
            FU.abort()
          };
        uU.addEventListener("abort", gU, {
          once: !0
        }), aU();
        try {
          var pU;
          const uU = await fetch(UU, {
            signal: FU.signal
          });
          if (!uU.ok) return !1;
          const tU = null === (pU = uU.body) || void 0 === pU ? void 0 : pU.getReader();
          if (!tU) return !1;
          for (;;) {
            const {
              done: UU
            } = await tU.read();
            if (UU) return !0;
            aU()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tU), uU.removeEventListener("abort", gU)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);