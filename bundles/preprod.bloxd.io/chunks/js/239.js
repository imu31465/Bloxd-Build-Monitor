export const id = 239;
export const ids = [239, 262];
export const modules = {
  38762: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      capturePreviewPicture: () => JV,
      holdPreviewsLow: () => IV.f,
      openLiveFigure: () => GV,
      pageRenderBackend: () => vV.y,
      rasterNametag: () => AV
    });
    var tV = PV(1400),
      pV = PV(3929),
      fV = PV(36497),
      IV = PV(38764),
      SV = PV(38769),
      gV = PV(4274),
      jV = PV(38776),
      ZV = PV(38781),
      cV = PV(38888),
      bV = PV(5280);
    var kV = PV(5302);
    var LV = PV(5290);
    const TV = new(PV(38920).b)(new URL(PV.p + PV.u(42), PV.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var wV = PV(873),
      nV = PV(112);
    const eV = 3e4,
      sV = 1e4;
    let YV = null,
      UV = !1,
      CV = 0;
    const lV = new Map;
    const EV = !1;

    function OV() {
      return !UV && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, nV.isWebKit)()
    }

    function FV(VV) {
      var XV;
      UV || console.warn(`[loading-character] pictures are taken on the page, as their worker ${VV}`), UV = !0, null === (XV = YV) || void 0 === XV || XV.then((VV => {
        VV.terminate()
      }), (() => {})), YV = null;
      for (const PV of lV.values()) PV("failed");
      lV.clear()
    }

    function KV() {
      return YV ??= (async () => {
        const VV = await async function() {
          return await TV.ready(), TV.start()
        }(), XV = new Promise(((XV, PV) => {
          VV.onmessage = PV => {
            var tV;
            let {
              data: pV
            } = PV;
            "started" !== pV.type ? "failed" !== pV.type ? (null === (tV = lV.get(pV.id)) || void 0 === tV || tV(pV.url), lV.delete(pV.id)) : FV(`failed a picture (${pV.message})`) : XV(VV)
          }, VV.onerror = VV => {
            VV.preventDefault();
            const XV = VV.message || "its script did not load or run";
            FV(`stopped (${XV})`), PV(new Error(XV))
          }
        }));
        return (0, wV.i)(XV, eV, `did not start in ${eV/1e3} s`).catch((XV => {
          throw VV.terminate(), XV
        }))
      })(), YV
    }
    const rV = 480,
      WV = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function dV(VV, XV) {
      try {
        performance.measure(VV, {
          start: XV,
          end: performance.now()
        })
      } catch {}
    }

    function aV(VV) {
      const XV = Math.min(VV.width, Math.round(VV.height * bV.e));
      return {
        canvas: VV,
        x: Math.round((VV.width - XV) / 2),
        width: XV
      }
    }

    function iV(VV, XV, PV, tV) {
      return new Promise((pV => {
        let fV = !1;
        const SV = tV => {
          (0, IV.b)((() => {
            if (!XV() || !VV.isConnected) return void pV();
            const IV = aV(VV),
              gV = zV(IV);
            if (null === gV) return void pV();
            const jV = PV.wanted(gV.height);
            if ("take" !== jV) return "Pc" === jV && PV.Pc(), void pV();
            const ZV = (0, LV.y)(),
              cV = () => {
                tV > 1 && XV() ? SV(tV - 1) : pV()
              },
              bV = VV => {
                const XV = performance.now();
                PV.taken(VV, gV.height, ZV), dV(WV.keep, XV)
              },
              kV = performance.now(),
              TV = !fV && PV.offThread() && EV && OV() ? function(VV, XV) {
                const {
                  canvas: PV,
                  x: tV,
                  width: pV
                } = VV;
                try {
                  if ((0, nV.isBlink)()) {
                    const VV = {
                      resizeWidth: XV.width,
                      resizeHeight: XV.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(PV, tV, 0, pV, PV.height, VV).then((VV => ({
                      bitmap: VV,
                      crop: {
                        x: 0,
                        width: VV.width
                      }
                    })))
                  }
                  return createImageBitmap(PV).then((VV => ({
                    bitmap: VV,
                    crop: {
                      x: tV,
                      width: pV
                    }
                  })))
                } catch {
                  return null
                }
              }(IV, gV) : null;
            if (null === TV) {
              const VV = uV(IV);
              return dV(WV.page, kV), null === VV ? void cV() : (bV(VV), void pV())
            }
            dV(WV.snapshot, kV);
            (async () => {
              let VV;
              try {
                VV = await TV
              } catch {
                return fV = !0, void cV()
              }
              const XV = await async function(VV, XV, PV, tV) {
                let pV = null;
                if (!UV) try {
                  pV = await KV()
                } catch (jV) {
                  FV(`did not start (${String(jV)})`)
                }
                if (null === pV || UV) return VV.close(), "failed";
                const fV = ++CV,
                  IV = new Promise((VV => {
                    lV.set(fV, VV)
                  })),
                  SV = {
                    type: "picture",
                    id: fV,
                    bitmap: VV,
                    crop: XV,
                    width: PV,
                    height: tV
                  };
                try {
                  pV.postMessage(SV, [VV])
                } catch (jV) {
                  return lV.delete(fV), VV.close(), FV(`refused a picture (${String(jV)})`), "failed"
                }
                const gV = `did not answer in ${sV/1e3} s`;
                return (0, wV.i)(IV, sV, gV).catch((() => (FV(gV), "failed")))
              }(VV.bitmap, VV.crop, gV.width, gV.height).catch((() => "failed"));
              dV(WV.worker, kV), null !== XV && "failed" !== XV ? (bV(XV), pV()) : cV()
            })()
          }))
        };
        SV(tV)
      }))
    }

    function zV(VV) {
      let {
        canvas: XV,
        width: PV
      } = VV;
      if (0 === PV || 0 === XV.height) return null;
      const tV = Math.min(1, rV / XV.height);
      return {
        width: Math.max(1, Math.round(PV * tV)),
        height: Math.max(1, Math.round(XV.height * tV))
      }
    }

    function uV(VV) {
      const XV = zV(VV);
      if (null === XV) return null;
      const {
        canvas: PV,
        x: tV,
        width: pV
      } = VV, fV = document.createElement("canvas");
      fV.width = XV.width, fV.height = XV.height;
      const IV = fV.getContext("2d", {
        willReadFrequently: !0
      });
      return IV ? (IV.drawImage(PV, tV, 0, pV, PV.height, 0, 0, fV.width, fV.height), function(VV) {
        for (let XV = 3; XV < VV.length; XV += 4)
          if (0 !== VV[XV]) return !0;
        return !1
      }(IV.getImageData(0, 0, fV.width, fV.height).data) ? fV.toDataURL("image/webp", .85) : null) : null
    }
    var vV = PV(38928);
    const DV = 16,
      BV = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: IV.q
      },
      QV = 30,
      oV = 1e4,
      hV = SV.d * bV.e / bV.b,
      qV = 40;

    function GV(VV, XV, PV, jV) {
      let ZV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const cV = fV.h.openCharacter(VV, "player");
      let bV = !1,
        LV = !1,
        TV = null;
      const wV = {
        alpha: fV.b.player.yaw,
        beta: fV.b.player.pitch
      };
      let nV = wV,
        eV = null;
      const sV = () => {
          var VV;
          null === (VV = eV) || void 0 === VV || VV(), eV = null
        },
        YV = (VV, XV) => {
          nV = (0, gV.g)(nV, VV, XV), cV.setOrbit({
            yaw: nV.alpha,
            pitch: nV.beta
          })
        };
      let UV = null,
        CV = null;
      const lV = (VV, XV) => {
          (0, kV.l)((() => bV ? {
            dx: 0,
            dy: 0
          } : VV()), ((VV, XV) => {
            bV || YV(VV, XV)
          }), IV.b, (() => {
            bV || XV()
          }))
        },
        EV = async () => {
          const VV = cV.dev.canvas(),
            XV = await (tV = () => VV.isConnected && function(VV) {
              const XV = RV(aV(VV), DV);
              return null !== XV && MV(XV.pixels)
            }(VV), pV = IV.b, fV = () => !bV && cV.isReady(), SV = BV, new Promise((VV => {
              let XV = Number.NEGATIVE_INFINITY;
              const PV = () => {
                pV((() => {
                  try {
                    if (!fV()) return void VV(!1);
                    if (SV.skip()) return void VV(!0);
                    const pV = SV.now();
                    if (pV - XV >= SV.minGapMs && (XV = pV, tV())) return void VV(!0);
                    PV()
                  } catch (pV) {
                    console.warn("[loading-character] couldn't read a figure's frame", pV), VV(!1)
                  }
                }))
              };
              PV()
            })));
          var tV, pV, fV, SV;
          return !XV || bV || LV || (LV = !0, lV(ZV, (() => {
            LV && PV(!0)
          }))), XV
        };
      return cV.ready.then((() => {
        if (bV) return !1;
        for (const IV of tV.y) {
          var VV;
          cV.setCosmetic(IV, null !== (VV = XV.cosmetics[IV]) && void 0 !== VV ? VV : (0, pV.c)(IV))
        }
        const PV = Promise.all(tV.y.map((VV => cV.untilDrawn(VV)))).then((() => !0)),
          fV = new Promise((VV => {
            setTimeout((() => {
              (0, IV.b)((() => {
                VV(!1)
              }))
            }), oV)
          }));
        return Promise.race([PV, fV])
      })).then((async VV => {
        if (!bV && cV.isReady() && await EV() && VV) return iV(cV.dev.canvas(), (() => !bV && cV.isReady()), jV, QV)
      })).catch((VV => {
        console.warn("[loading-character] a figure couldn't draw", VV)
      })), {
        resize: (VV, XV) => {
          const tV = (0, SV.e)(VV, XV, window.devicePixelRatio, void 0, hV),
            pV = null !== TV && (TV[0] !== tV[0] || TV[1] !== tV[1]);
          TV = tV, cV.resize(VV, XV, hV), pV && LV && (LV = !1, PV(!1), EV())
        },
        turn: (VV, XV) => {
          sV(), !bV && cV.isReady() && YV(VV, XV)
        },
        settle: VV => {
          if (sV(), bV || !cV.isReady()) return;
          const XV = nV,
            PV = {
              alpha: (0, kV.i)(nV.alpha, wV.alpha),
              beta: wV.beta
            },
            tV = performance.now();
          let pV = 0;
          const fV = () => {
            const IV = (performance.now() - tV) / VV;
            nV = (0, kV.k)(XV, PV, IV), cV.setOrbit({
              yaw: nV.alpha,
              pitch: nV.beta
            }), pV = IV < 1 ? requestAnimationFrame(fV) : 0
          };
          pV = requestAnimationFrame(fV), eV = () => {
            cancelAnimationFrame(pV)
          }
        },
        stopSettle: sV,
        showTurned: lV,
        readHitMask: () => {
          var VV;
          null === (VV = CV) || void 0 === VV || VV();
          const XV = VV => {
            CV = (0, IV.b)((() => {
              CV = null;
              const PV = cV.dev.canvas(),
                tV = !bV && cV.isReady() && PV.isConnected ? function(VV) {
                  const XV = RV({
                    canvas: VV,
                    x: 0,
                    width: VV.width
                  }, qV);
                  if (null === XV || !MV(XV.pixels)) return null;
                  const PV = new Uint8Array(XV.cols * XV.rows);
                  for (let tV = 0; tV < PV.length; tV++) PV[tV] = 0 !== XV.pixels[4 * tV + 3] ? 1 : 0;
                  return {
                    cols: XV.cols,
                    rows: XV.rows,
                    drawn: PV
                  }
                }(PV) : null;
              null !== tV ? UV = tV : VV > 1 && !bV && XV(VV - 1)
            }))
          };
          XV(QV)
        },
        hitMask: () => UV,
        close: () => {
          var VV;
          bV = !0, sV(), null === (VV = CV) || void 0 === VV || VV(), cV.close()
        }
      }
    }

    function JV(VV, XV) {
      return new Promise((PV => {
        const tV = pV => {
          (0, IV.b)((() => {
            if (!XV()) return void PV(null);
            const fV = VV.isConnected ? uV(aV(VV)) : null;
            null !== fV || pV <= 1 || !VV.isConnected ? PV(fV) : tV(pV - 1)
          }))
        };
        tV(QV)
      }))
    }
    let NV = null;

    function RV(VV, XV) {
      let {
        canvas: PV,
        x: tV,
        width: pV
      } = VV;
      if (0 === pV || 0 === PV.height) return null;
      if (NV ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === NV) return null;
      const fV = NV.canvas;
      fV.height = Math.min(PV.height, XV), fV.width = Math.max(1, Math.round(pV * fV.height / PV.height));
      const IV = NV;
      return IV.imageSmoothingQuality = "high", IV.drawImage(PV, tV, 0, pV, PV.height, 0, 0, fV.width, fV.height), {
        cols: fV.width,
        rows: fV.height,
        pixels: IV.getImageData(0, 0, fV.width, fV.height).data
      }
    }

    function MV(VV) {
      for (let XV = 3; XV < VV.length; XV += 4)
        if (0 !== VV[XV]) return !0;
      return !1
    }
    async function AV(VV) {
      var XV;
      await cV.l.load();
      const PV = {
          name: VV.name,
          info: null,
          colour: null !== (XV = VV.nameColour) && void 0 !== XV ? XV : "default",
          ranks: VV.ranks,
          effects: [],
          health: null,
          FI: null,
          hideNameSeed: null,
          player: !VV.isYou && void 0 === VV.relation
        },
        tV = document.createElement("canvas");
      tV.getContext("2d", {
        willReadFrequently: !0
      });
      const [pV, fV] = (0, ZV.b)((0, ZV.d)(jV.b.Nametag, PV), tV, !0);
      return 0 === pV || 0 === fV ? null : {
        src: tV.toDataURL("image/png"),
        width: pV,
        height: fV
      }
    }
  },
  36499: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => pV,
      j: () => cV
    });
    var tV = PV(1850);

    function pV(VV) {
      var XV;
      return {
        ...SV.store,
        yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
      }
    }
    const fV = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      IV = {
        ...fV,
        radius: 33,
        target: [0, 3.9, 0]
      },
      SV = {
        player: fV,
        store: IV,
        showcase: {
          ...IV,
          target: [0, 1.9, 0]
        }
      };

    function gV(VV, XV) {
      VV instanceof Promise ? VV.then(XV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : XV(VV)
    }
    class jV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var XV;
        this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
      }
      resize(VV, XV) {
        var PV;
        this.size = {
          width: VV,
          height: XV
        }, null === (PV = this.opened) || void 0 === PV || PV.resize(VV, XV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class ZV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), gV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, XV;
        return null !== (VV = null === (XV = this.opened) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, XV) {
        var PV;
        null === (PV = this.opened) || void 0 === PV || PV.setCosmetic(VV, XV)
      }
      setNametag(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setNametag(VV)
      }
      playEmote(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.playEmote(VV)
      }
      setOrbit(VV) {
        var XV;
        null === (XV = this.opened) || void 0 === XV || XV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      async untilDrawn(VV) {
        var XV;
        await this.ready, await (null === (XV = this.opened) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
      }
      resize() {
        for (var VV, XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        this.size = PV, null === (VV = this.opened) || void 0 === VV || VV.resize(...PV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const cV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(VV) {
        return new jV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new jV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new jV(this.current().openMobLineup(VV))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(VV, XV) {
        return new ZV(this.current().openCharacter(VV, XV))
      }
    }
  },
  36497: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV.e,
      f: () => tV.g,
      h: () => tV.j
    });
    var tV = PV(36499);
    class pV {
      constructor(VV) {
        this.load = VV, this.loaded = null, this.loading = null
      }
      run(VV) {
        return null !== this.loaded ? VV(this.loaded) : (this.loading ??= this.load().then((VV => (this.loaded = VV, VV)), (VV => {
          throw this.loading = null, VV
        })), this.loading.then(VV))
      }
    }
    class fV {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(275), PV.e(292), PV.e(308), PV.e(311), PV.e(95), PV.e(268), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(94), PV.e(182)]).then((() => PV(44177))))), this.characterScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(174), PV.e(275), PV.e(292), PV.e(308), PV.e(311), PV.e(95), PV.e(236), PV.e(268), PV.e(118), PV.e(281), PV.e(219), PV.e(272), PV.e(136), PV.e(259), PV.e(94), PV.e(293), PV.e(181)]).then((() => PV(44277)))))
      }
      openMob(VV) {
        return this.mobScene.run((XV => XV.openMobPreview(VV)))
      }
      openPet(VV) {
        return this.mobScene.run((XV => XV.openPetPreview(VV)))
      }
      openMobLineup(VV) {
        return this.mobScene.run((XV => XV.openMobLineupPreview(VV)))
      }
      openCharacter(VV, XV) {
        return this.characterScene.run((PV => PV.openCharacterPreview(VV, XV)))
      }
    }
    tV.j.setDefaultHost((() => new fV))
  },
  38769: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      e: () => fV
    });
    const tV = 4e5,
      pV = 2;

    function fV(VV, XV, PV) {
      let [fV, IV] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [VV, XV], SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tV, gV = Math.min(Number.isFinite(PV) && PV > 0 ? PV : 1, pV);
      const jV = Math.max(0, fV, VV) * Math.max(0, IV, XV) * gV * gV;
      return jV > SV && (gV *= Math.sqrt(SV / jV)), [Math.max(1, Math.floor(Math.max(0, VV) * gV)), Math.max(1, Math.floor(Math.max(0, XV) * gV))]
    }
  },
  38764: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => wV,
      f: () => ZV,
      i: () => kV,
      k: () => cV,
      l: () => nV,
      m: () => LV,
      n: () => TV,
      q: () => bV
    });
    const tV = 30,
      pV = 4;
    let fV = 0,
      IV = !1,
      SV = !1,
      gV = Number.NEGATIVE_INFINITY,
      jV = [];

    function ZV() {
      0 === fV && (IV = !1, SV = !1), fV++;
      let VV = !1;
      return () => {
        VV || (VV = !0, fV--)
      }
    }

    function cV(VV) {
      VV && (SV = !0)
    }

    function bV() {
      return SV
    }

    function kV(VV) {
      IV = VV
    }

    function LV() {
      return fV > 0
    }

    function TV(VV) {
      return !(fV > 0 && (IV || VV - gV < 1e3 / tV - pV)) && (gV = VV, !0)
    }

    function wV(VV) {
      return jV.push(VV), () => {
        jV = jV.filter((XV => XV !== VV))
      }
    }

    function nV() {
      if (0 === jV.length) return;
      const VV = jV;
      jV = [];
      for (const PV of VV) try {
        PV()
      } catch (XV) {
        console.warn("[bloxd-previews] an after-draw callback threw", XV)
      }
    }
  },
  39119: (VV, XV, PV) => {
    function tV(VV) {
      return "fetch" === VV || "timeout" === VV || "integrity" === VV ? "download" : "browser"
    }
    PV.d(XV, {
      b: () => pV,
      f: () => gV,
      i: () => ZV,
      j: () => SV,
      k: () => IV,
      n: () => jV,
      q: () => tV,
      s: () => fV
    });
    const pV = "https://discord.gg/playbloxd";

    function fV(VV, XV) {
      return "download" === VV ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === VV || "noContext" === VV || "graphicsLost" === VV ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${VV}Title`,
        help: `wasmUnsupported:${VV}Help${XV?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: XV ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: XV ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === VV ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function IV(VV, XV) {
      return {
        ...fV(VV, XV),
        help: XV ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${VV}StillHelp`
      }
    }

    function SV(VV) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${VV}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function gV(VV, XV) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: XV ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: VV.code
        },
        discordLink: XV,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function jV() {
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

    function ZV(VV, XV, PV) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: PV ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: VV.reason
        },
        discordLink: null === VV.name,
        confirm: XV ? "general:reconnect" : VV.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38920: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    const tV = {
      wait: function(VV) {
        return new Promise((XV => {
          setTimeout(XV, VV)
        }))
      },
      stallMs: 2e4
    };
    class pV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tV;
        this.url = VV, this.options = XV, this.timing = PV, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = VV
      }
      ready() {
        if (null === this.fetched) {
          const VV = new AbortController;
          this.fetchAbort = VV, this.fetched = this.fetchWithRetries(VV.signal).then((XV => (this.fetchAbort === VV && (this.fetchAbort = null), XV)))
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
      async fetchWithRetries(VV) {
        for (let XV = 0;; XV++) {
          const PV = new URL(this.url);
          if (XV > 0 && PV.searchParams.set("cache-bust", `${Date.now()}-${XV}`), await this.fetchWhole(PV, VV)) return this.scriptUrl = PV, !0;
          if (XV >= 3 || VV.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** XV), VV.aborted) return !1
        }
      }
      async fetchWhole(VV, XV) {
        const PV = new AbortController;
        let tV;
        const pV = () => {
            clearTimeout(tV), tV = setTimeout((() => {
              PV.abort()
            }), this.timing.stallMs)
          },
          fV = () => {
            PV.abort()
          };
        XV.addEventListener("abort", fV, {
          once: !0
        }), pV();
        try {
          var IV;
          const XV = await fetch(VV, {
            signal: PV.signal
          });
          if (!XV.ok) return !1;
          const tV = null === (IV = XV.body) || void 0 === IV ? void 0 : IV.getReader();
          if (!tV) return !1;
          for (;;) {
            const {
              done: VV
            } = await tV.read();
            if (VV) return !0;
            pV()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(tV), XV.removeEventListener("abort", fV)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);