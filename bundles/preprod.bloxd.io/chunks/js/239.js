export const id = 239;
export const ids = [239, 261];
export const modules = {
  38301: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      capturePreviewPicture: () => UF,
      holdPreviewsLow: () => WF.f,
      openLiveFigure: () => AF,
      pageRenderBackend: () => fF.D,
      rasterNametag: () => wF
    });
    var HF = pF(1371),
      oF = pF(3761),
      vF = pF(36104),
      WF = pF(38305),
      tF = pF(38307),
      KF = pF(36091),
      zF = pF(38309),
      CF = pF(38405),
      qF = pF(5060);
    var gF = pF(5085);
    var iF = pF(5072);
    const lF = new(pF(38446).e)(new URL(pF.p + pF.u(42), pF.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var sF = pF(1897),
      ZF = pF(84);
    const yF = 3e4,
      JF = 1e4;
    let RF = null,
      DF = !1,
      hF = 0;
    const bF = new Map;

    function OF() {
      return !DF && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, ZF.isWebKit)()
    }

    function YF(FF) {
      var jF;
      DF || console.warn(`[loading-character] pictures are taken on the page, as their worker ${FF}`), DF = !0, null === (jF = RF) || void 0 === jF || jF.then((FF => {
        FF.terminate()
      }), (() => {})), RF = null;
      for (const pF of bF.values()) pF("failed");
      bF.clear()
    }

    function XF() {
      return RF ??= (async () => {
        const FF = await async function() {
          return await lF.ready(), lF.start()
        }(), jF = new Promise(((jF, pF) => {
          FF.onmessage = pF => {
            var HF;
            let {
              data: oF
            } = pF;
            "started" !== oF.type ? "failed" !== oF.type ? (null === (HF = bF.get(oF.id)) || void 0 === HF || HF(oF.url), bF.delete(oF.id)) : YF(`failed a picture (${oF.message})`) : jF(FF)
          }, FF.onerror = FF => {
            FF.preventDefault();
            const jF = FF.message || "its script did not load or run";
            YF(`stopped (${jF})`), pF(new Error(jF))
          }
        }));
        return (0, sF.f)(jF, yF, `did not start in ${yF/1e3} s`).catch((jF => {
          throw FF.terminate(), jF
        }))
      })(), RF
    }
    const QF = 480,
      mF = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function IF(FF, jF) {
      try {
        performance.measure(FF, {
          start: jF,
          end: performance.now()
        })
      } catch {}
    }

    function MF(FF) {
      const jF = Math.min(FF.width, Math.round(FF.height * qF.g));
      return {
        canvas: FF,
        x: Math.round((FF.width - jF) / 2),
        width: jF
      }
    }

    function TF(FF, jF, pF, HF) {
      return new Promise((oF => {
        let vF = !1;
        const tF = HF => {
          (0, WF.d)((() => {
            if (!jF() || !FF.isConnected) return void oF();
            const WF = MF(FF),
              KF = LF(WF);
            if (null === KF) return void oF();
            const zF = pF.wanted(KF.height);
            if ("take" !== zF) return "Wq" === zF && pF.Wq(), void oF();
            const CF = (0, iF.s)(),
              qF = () => {
                HF > 1 && jF() ? tF(HF - 1) : oF()
              },
              gF = FF => {
                const jF = performance.now();
                pF.taken(FF, KF.height, CF), IF(mF.keep, jF)
              },
              lF = performance.now(),
              yF = !vF && pF.offThread() && OF() ? function(FF, jF) {
                const {
                  canvas: pF,
                  x: HF,
                  width: oF
                } = FF;
                try {
                  if ((0, ZF.isBlink)()) {
                    const FF = {
                      resizeWidth: jF.width,
                      resizeHeight: jF.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(pF, HF, 0, oF, pF.height, FF).then((FF => ({
                      bitmap: FF,
                      crop: {
                        x: 0,
                        width: FF.width
                      }
                    })))
                  }
                  return createImageBitmap(pF).then((FF => ({
                    bitmap: FF,
                    crop: {
                      x: HF,
                      width: oF
                    }
                  })))
                } catch {
                  return null
                }
              }(WF, KF) : null;
            if (null === yF) {
              const FF = xF(WF);
              return IF(mF.page, lF), null === FF ? void qF() : (gF(FF), void oF())
            }
            IF(mF.snapshot, lF);
            (async () => {
              let FF;
              try {
                FF = await yF
              } catch {
                return vF = !0, void qF()
              }
              const jF = await async function(FF, jF, pF, HF) {
                let oF = null;
                if (!DF) try {
                  oF = await XF()
                } catch (zF) {
                  YF(`did not start (${String(zF)})`)
                }
                if (null === oF || DF) return FF.close(), "failed";
                const vF = ++hF,
                  WF = new Promise((FF => {
                    bF.set(vF, FF)
                  })),
                  tF = {
                    type: "picture",
                    id: vF,
                    bitmap: FF,
                    crop: jF,
                    width: pF,
                    height: HF
                  };
                try {
                  oF.postMessage(tF, [FF])
                } catch (zF) {
                  return bF.delete(vF), FF.close(), YF(`refused a picture (${String(zF)})`), "failed"
                }
                const KF = `did not answer in ${JF/1e3} s`;
                return (0, sF.f)(WF, JF, KF).catch((() => (YF(KF), "failed")))
              }(FF.bitmap, FF.crop, KF.width, KF.height).catch((() => "failed"));
              IF(mF.worker, lF), null !== jF && "failed" !== jF ? (gF(jF), oF()) : qF()
            })()
          }))
        };
        tF(HF)
      }))
    }

    function LF(FF) {
      let {
        canvas: jF,
        width: pF
      } = FF;
      if (0 === pF || 0 === jF.height) return null;
      const HF = Math.min(1, QF / jF.height);
      return {
        width: Math.max(1, Math.round(pF * HF)),
        height: Math.max(1, Math.round(jF.height * HF))
      }
    }

    function xF(FF) {
      const jF = LF(FF);
      if (null === jF) return null;
      const {
        canvas: pF,
        x: HF,
        width: oF
      } = FF, vF = document.createElement("canvas");
      vF.width = jF.width, vF.height = jF.height;
      const WF = vF.getContext("2d", {
        willReadFrequently: !0
      });
      return WF ? (WF.drawImage(pF, HF, 0, oF, pF.height, 0, 0, vF.width, vF.height), function(FF) {
        for (let jF = 3; jF < FF.length; jF += 4)
          if (0 !== FF[jF]) return !0;
        return !1
      }(WF.getImageData(0, 0, vF.width, vF.height).data) ? vF.toDataURL("image/webp", .85) : null) : null
    }
    var fF = pF(38449);
    const aF = 16,
      VF = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: WF.s
      },
      EF = 30,
      dF = 1e4,
      nF = tF.b * qF.g / qF.d,
      BF = 40;

    function AF(FF, jF, pF, zF) {
      let CF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const qF = vF.f.openCharacter(FF, "player");
      let iF = !1,
        lF = !1,
        sF = null;
      const ZF = {
        alpha: vF.b.player.yaw,
        beta: vF.b.player.pitch
      };
      let yF = ZF,
        JF = null;
      const RF = () => {
          var FF;
          null === (FF = JF) || void 0 === FF || FF(), JF = null
        },
        DF = (FF, jF) => {
          yF = (0, KF.k)(yF, FF, jF), qF.setOrbit({
            yaw: yF.alpha,
            pitch: yF.beta
          })
        };
      let hF = null,
        bF = null;
      const OF = (FF, jF) => {
          (0, gF.j)((() => iF ? {
            dx: 0,
            dy: 0
          } : FF()), ((FF, jF) => {
            iF || DF(FF, jF)
          }), WF.d, (() => {
            iF || jF()
          }))
        },
        YF = async () => {
          const FF = qF.dev.canvas(),
            jF = await (HF = () => FF.isConnected && function(FF) {
              const jF = GF(MF(FF), aF);
              return null !== jF && SF(jF.pixels)
            }(FF), oF = WF.d, vF = () => !iF && qF.isReady(), tF = VF, new Promise((FF => {
              let jF = Number.NEGATIVE_INFINITY;
              const pF = () => {
                oF((() => {
                  try {
                    if (!vF()) return void FF(!1);
                    if (tF.skip()) return void FF(!0);
                    const oF = tF.now();
                    if (oF - jF >= tF.minGapMs && (jF = oF, HF())) return void FF(!0);
                    pF()
                  } catch (oF) {
                    console.warn("[loading-character] couldn't read a figure's frame", oF), FF(!1)
                  }
                }))
              };
              pF()
            })));
          var HF, oF, vF, tF;
          return !jF || iF || lF || (lF = !0, OF(CF, (() => {
            lF && pF(!0)
          }))), jF
        };
      return qF.ready.then((() => {
        if (iF) return !1;
        for (const WF of HF.r) {
          var FF;
          qF.setCosmetic(WF, null !== (FF = jF.cosmetics[WF]) && void 0 !== FF ? FF : (0, oF.b)(WF))
        }
        const pF = Promise.all(HF.r.map((FF => qF.untilDrawn(FF)))).then((() => !0)),
          vF = new Promise((FF => {
            setTimeout((() => {
              (0, WF.d)((() => {
                FF(!1)
              }))
            }), dF)
          }));
        return Promise.race([pF, vF])
      })).then((async FF => {
        if (!iF && qF.isReady() && await YF() && FF) return TF(qF.dev.canvas(), (() => !iF && qF.isReady()), zF, EF)
      })).catch((FF => {
        console.warn("[loading-character] a figure couldn't draw", FF)
      })), {
        resize: (FF, jF) => {
          const HF = (0, tF.d)(FF, jF, window.devicePixelRatio, void 0, nF),
            oF = null !== sF && (sF[0] !== HF[0] || sF[1] !== HF[1]);
          sF = HF, qF.resize(FF, jF, nF), oF && lF && (lF = !1, pF(!1), YF())
        },
        turn: (FF, jF) => {
          RF(), !iF && qF.isReady() && DF(FF, jF)
        },
        settle: FF => {
          if (RF(), iF || !qF.isReady()) return;
          const jF = yF,
            pF = {
              alpha: (0, gF.f)(yF.alpha, ZF.alpha),
              beta: ZF.beta
            },
            HF = performance.now();
          let oF = 0;
          const vF = () => {
            const WF = (performance.now() - HF) / FF;
            yF = (0, gF.g)(jF, pF, WF), qF.setOrbit({
              yaw: yF.alpha,
              pitch: yF.beta
            }), oF = WF < 1 ? requestAnimationFrame(vF) : 0
          };
          oF = requestAnimationFrame(vF), JF = () => {
            cancelAnimationFrame(oF)
          }
        },
        stopSettle: RF,
        showTurned: OF,
        readHitMask: () => {
          var FF;
          null === (FF = bF) || void 0 === FF || FF();
          const jF = FF => {
            bF = (0, WF.d)((() => {
              bF = null;
              const pF = qF.dev.canvas(),
                HF = !iF && qF.isReady() && pF.isConnected ? function(FF) {
                  const jF = GF({
                    canvas: FF,
                    x: 0,
                    width: FF.width
                  }, BF);
                  if (null === jF || !SF(jF.pixels)) return null;
                  const pF = new Uint8Array(jF.cols * jF.rows);
                  for (let HF = 0; HF < pF.length; HF++) pF[HF] = 0 !== jF.pixels[4 * HF + 3] ? 1 : 0;
                  return {
                    cols: jF.cols,
                    rows: jF.rows,
                    drawn: pF
                  }
                }(pF) : null;
              null !== HF ? hF = HF : FF > 1 && !iF && jF(FF - 1)
            }))
          };
          jF(EF)
        },
        hitMask: () => hF,
        close: () => {
          var FF;
          iF = !0, RF(), null === (FF = bF) || void 0 === FF || FF(), qF.close()
        }
      }
    }

    function UF(FF, jF) {
      return new Promise((pF => {
        const HF = oF => {
          (0, WF.d)((() => {
            if (!jF()) return void pF(null);
            const vF = FF.isConnected ? xF(MF(FF)) : null;
            null !== vF || oF <= 1 || !FF.isConnected ? pF(vF) : HF(oF - 1)
          }))
        };
        HF(EF)
      }))
    }
    let eF = null;

    function GF(FF, jF) {
      let {
        canvas: pF,
        x: HF,
        width: oF
      } = FF;
      if (0 === oF || 0 === pF.height) return null;
      if (eF ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === eF) return null;
      const vF = eF.canvas;
      vF.height = Math.min(pF.height, jF), vF.width = Math.max(1, Math.round(oF * vF.height / pF.height));
      const WF = eF;
      return WF.imageSmoothingQuality = "high", WF.drawImage(pF, HF, 0, oF, pF.height, 0, 0, vF.width, vF.height), {
        cols: vF.width,
        rows: vF.height,
        pixels: WF.getImageData(0, 0, vF.width, vF.height).data
      }
    }

    function SF(FF) {
      for (let jF = 3; jF < FF.length; jF += 4)
        if (0 !== FF[jF]) return !0;
      return !1
    }
    async function wF(FF) {
      var jF;
      await CF.o.load();
      const pF = {
          name: FF.name,
          info: null,
          colour: null !== (jF = FF.nameColour) && void 0 !== jF ? jF : "default",
          ranks: FF.ranks,
          effects: [],
          health: null,
          gt: null,
          hideNameSeed: null,
          player: !FF.isYou && void 0 === FF.relation
        },
        HF = document.createElement("canvas");
      HF.getContext("2d", {
        willReadFrequently: !0
      });
      const [oF, vF] = (0, zF.d)((0, zF.g)(zF.c.Nametag, pF), HF, !0);
      return 0 === oF || 0 === vF ? null : {
        src: HF.toDataURL("image/png"),
        width: oF,
        height: vF
      }
    }
  },
  36108: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      f: () => oF,
      i: () => qF
    });
    var HF = pF(1777);

    function oF(FF) {
      var jF;
      return {
        ...tF.store,
        yaw: tF.store.yaw + (null !== (jF = HF.c[FF].previewYaw) && void 0 !== jF ? jF : 0)
      }
    }
    const vF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WF = {
        ...vF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      tF = {
        player: vF,
        store: WF,
        showcase: {
          ...WF,
          target: [0, 1.9, 0]
        }
      };

    function KF(FF, jF) {
      FF instanceof Promise ? FF.then(jF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : jF(FF)
    }
    class zF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var jF;
        this.view = FF, null === (jF = this.opened) || void 0 === jF || jF.show(FF)
      }
      resize(FF, jF) {
        var pF;
        this.size = {
          width: FF,
          height: jF
        }, null === (pF = this.opened) || void 0 === pF || pF.resize(FF, jF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class CF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), KF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, jF;
        return null !== (FF = null === (jF = this.opened) || void 0 === jF ? void 0 : jF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, jF) {
        var pF;
        null === (pF = this.opened) || void 0 === pF || pF.setCosmetic(FF, jF)
      }
      setNametag(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setNametag(FF)
      }
      playEmote(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.playEmote(FF)
      }
      setOrbit(FF) {
        var jF;
        null === (jF = this.opened) || void 0 === jF || jF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var jF;
        await this.ready, await (null === (jF = this.opened) || void 0 === jF ? void 0 : jF.untilDrawn(FF))
      }
      resize() {
        for (var FF, jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        this.size = pF, null === (FF = this.opened) || void 0 === FF || FF.resize(...pF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const qF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new zF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new zF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new zF(this.current().openMobLineup(FF))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, jF) {
        return new CF(this.current().openCharacter(FF, jF))
      }
    }
  },
  36104: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.c,
      e: () => HF.f,
      f: () => HF.i
    });
    var HF = pF(36108);
    class oF {
      constructor(FF) {
        this.load = FF, this.loaded = null, this.loading = null
      }
      run(FF) {
        return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
          throw this.loading = null, FF
        })), this.loading.then(FF))
      }
    }
    class vF {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(274), pF.e(290), pF.e(305), pF.e(308), pF.e(95), pF.e(267), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(94), pF.e(186)]).then((() => pF(43693))))), this.characterScene = new oF((() => Promise.all([pF.e(89), pF.e(278), pF.e(277), pF.e(302), pF.e(119), pF.e(303), pF.e(93), pF.e(90), pF.e(300), pF.e(91), pF.e(92), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(322), pF.e(177), pF.e(274), pF.e(290), pF.e(305), pF.e(308), pF.e(95), pF.e(236), pF.e(267), pF.e(118), pF.e(280), pF.e(219), pF.e(271), pF.e(136), pF.e(94), pF.e(291), pF.e(185)]).then((() => pF(43790)))))
      }
      openMob(FF) {
        return this.mobScene.run((jF => jF.openMobPreview(FF)))
      }
      openPet(FF) {
        return this.mobScene.run((jF => jF.openPetPreview(FF)))
      }
      openMobLineup(FF) {
        return this.mobScene.run((jF => jF.openMobLineupPreview(FF)))
      }
      openCharacter(FF, jF) {
        return this.characterScene.run((pF => pF.openCharacterPreview(FF, jF)))
      }
    }
    HF.i.setDefaultHost((() => new vF))
  },
  38307: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      d: () => vF
    });
    const HF = 4e5,
      oF = 2;

    function vF(FF, jF, pF) {
      let [vF, WF] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [FF, jF], tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HF, KF = Math.min(Number.isFinite(pF) && pF > 0 ? pF : 1, oF);
      const zF = Math.max(0, vF, FF) * Math.max(0, WF, jF) * KF * KF;
      return zF > tF && (KF *= Math.sqrt(tF / zF)), [Math.max(1, Math.floor(Math.max(0, FF) * KF)), Math.max(1, Math.floor(Math.max(0, jF) * KF))]
    }
  },
  36091: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => qF,
      k: () => CF
    });
    const HF = .01,
      oF = .08,
      vF = .01,
      WF = 5,
      tF = 100,
      KF = 40,
      zF = 800;

    function CF(FF, jF, pF) {
      return {
        ...FF,
        alpha: FF.alpha - jF * HF,
        beta: Math.min(Math.PI - vF, Math.max(vF, FF.beta - pF * HF))
      }
    }

    function qF(FF) {
      const {
        canvas: jF
      } = FF;
      let pF = null;
      const HF = FF => {
          var HF;
          pF = {
            pointer: FF.pointerId,
            x: FF.clientX,
            y: FF.clientY
          }, null === (HF = jF.setPointerCapture) || void 0 === HF || HF.call(jF, FF.pointerId)
        },
        vF = jF => {
          var HF;
          const oF = FF.orbit;
          if ((null === (HF = pF) || void 0 === HF ? void 0 : HF.pointer) !== jF.pointerId || null === oF) return;
          const vF = jF.clientX - pF.x,
            WF = jF.clientY - pF.y;
          pF = {
            ...pF,
            x: jF.clientX,
            y: jF.clientY
          }, FF.setOrbit({
            ...CF(oF, vF, WF),
            radius: oF.radius
          })
        },
        qF = FF => {
          var jF;
          (null === (jF = pF) || void 0 === jF ? void 0 : jF.pointer) === FF.pointerId && (pF = null)
        },
        gF = jF => {
          const pF = FF.orbit;
          if (null === pF) return;
          jF.preventDefault();
          const HF = jF.deltaY * (jF.deltaMode === WheelEvent.DOM_DELTA_LINE ? KF : jF.deltaMode === WheelEvent.DOM_DELTA_PAGE ? zF : 1),
            vF = Math.min(tF, Math.max(WF, pF.radius + HF * oF));
          FF.setOrbit({
            ...pF,
            radius: vF
          })
        };
      return jF.style.touchAction = "none", jF.addEventListener("pointerdown", HF), jF.addEventListener("pointermove", vF), jF.addEventListener("pointerup", qF), jF.addEventListener("pointercancel", qF), jF.addEventListener("wheel", gF, {
        passive: !1
      }), () => {
        jF.removeEventListener("pointerdown", HF), jF.removeEventListener("pointermove", vF), jF.removeEventListener("pointerup", qF), jF.removeEventListener("pointercancel", qF), jF.removeEventListener("wheel", gF)
      }
    }
  },
  38305: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => ZF,
      f: () => CF,
      g: () => iF,
      i: () => qF,
      k: () => yF,
      o: () => lF,
      p: () => sF,
      s: () => gF
    });
    const HF = 30,
      oF = 4;
    let vF = 0,
      WF = !1,
      tF = !1,
      KF = Number.NEGATIVE_INFINITY,
      zF = [];

    function CF() {
      0 === vF && (WF = !1, tF = !1), vF++;
      let FF = !1;
      return () => {
        FF || (FF = !0, vF--)
      }
    }

    function qF(FF) {
      FF && (tF = !0)
    }

    function gF() {
      return tF
    }

    function iF(FF) {
      WF = FF
    }

    function lF() {
      return vF > 0
    }

    function sF(FF) {
      return !(vF > 0 && (WF || FF - KF < 1e3 / HF - oF)) && (KF = FF, !0)
    }

    function ZF(FF) {
      return zF.push(FF), () => {
        zF = zF.filter((jF => jF !== FF))
      }
    }

    function yF() {
      if (0 === zF.length) return;
      const FF = zF;
      zF = [];
      for (const pF of FF) try {
        pF()
      } catch (jF) {
        console.warn("[bloxd-previews] an after-draw callback threw", jF)
      }
    }
  },
  38655: (FF, jF, pF) => {
    function HF(FF) {
      return "fetch" === FF || "timeout" === FF || "integrity" === FF ? "download" : "browser"
    }
    pF.d(jF, {
      b: () => oF,
      c: () => KF,
      f: () => CF,
      h: () => tF,
      i: () => WF,
      l: () => zF,
      n: () => HF,
      q: () => vF
    });
    const oF = "https://discord.gg/playbloxd";

    function vF(FF, jF) {
      return "download" === FF ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === FF || "noContext" === FF || "graphicsLost" === FF ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${FF}Title`,
        help: `wasmUnsupported:${FF}Help${jF?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: jF ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: jF ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === FF ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function WF(FF, jF) {
      return {
        ...vF(FF, jF),
        help: jF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
      }
    }

    function tF(FF) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${FF}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function KF(FF, jF) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: jF ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: FF.code
        },
        discordLink: jF,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function zF() {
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

    function CF(FF, jF, pF) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: pF ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: FF.reason
        },
        discordLink: null === FF.name,
        confirm: jF ? "general:reconnect" : FF.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38446: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    const HF = {
      wait: function(FF) {
        return new Promise((jF => {
          setTimeout(jF, FF)
        }))
      },
      stallMs: 2e4
    };
    class oF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HF;
        this.url = FF, this.options = jF, this.timing = pF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((jF => (this.fetchAbort === FF && (this.fetchAbort = null), jF)))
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
      async fetchWithRetries(FF) {
        for (let jF = 0;; jF++) {
          const pF = new URL(this.url);
          if (jF > 0 && pF.searchParams.set("cache-bust", `${Date.now()}-${jF}`), await this.fetchWhole(pF, FF)) return this.scriptUrl = pF, !0;
          if (jF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, jF) {
        const pF = new AbortController;
        let HF;
        const oF = () => {
            clearTimeout(HF), HF = setTimeout((() => {
              pF.abort()
            }), this.timing.stallMs)
          },
          vF = () => {
            pF.abort()
          };
        jF.addEventListener("abort", vF, {
          once: !0
        }), oF();
        try {
          var WF;
          const jF = await fetch(FF, {
            signal: pF.signal
          });
          if (!jF.ok) return !1;
          const HF = null === (WF = jF.body) || void 0 === WF ? void 0 : WF.getReader();
          if (!HF) return !1;
          for (;;) {
            const {
              done: FF
            } = await HF.read();
            if (FF) return !0;
            oF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(HF), jF.removeEventListener("abort", vF)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);