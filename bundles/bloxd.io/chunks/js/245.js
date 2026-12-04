export const id = 245;
export const ids = [245, 271];
export const modules = {
  38788: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      capturePreviewPicture: () => mF,
      holdPreviewsLow: () => uF.f,
      openLiveFigure: () => hF,
      pageRenderBackend: () => dF.E,
      rasterNametag: () => NF
    });
    var KF = IF(771),
      sF = IF(3961),
      AF = IF(36535),
      uF = IF(38795),
      iF = IF(38800),
      bF = IF(4295),
      oF = IF(38803),
      rF = IF(38807),
      GF = IF(38910),
      kF = IF(5251);
    var QF = IF(5265);
    const YF = new(IF(38945).b)(new URL(IF.p + IF.u(43), IF.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var zF = IF(1180),
      BF = IF(120);
    const JF = 3e4,
      SF = 1e4;
    let VF = null,
      tF = !1,
      RF = 0;
    const pF = new Map;
    const fF = !1;

    function MF() {
      return !tF && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, BF.isWebKit)()
    }

    function eF(FF) {
      var cF;
      tF || console.warn(`[loading-character] pictures are taken on the page, as their worker ${FF}`), tF = !0, null === (cF = VF) || void 0 === cF || cF.then((FF => {
        FF.terminate()
      }), (() => {})), VF = null;
      for (const IF of pF.values()) IF("failed");
      pF.clear()
    }

    function DF() {
      return VF ??= (async () => {
        const FF = await async function() {
          return await YF.ready(), YF.start()
        }(), cF = new Promise(((cF, IF) => {
          FF.onmessage = IF => {
            var KF;
            let {
              data: sF
            } = IF;
            "started" !== sF.type ? "failed" !== sF.type ? (null === (KF = pF.get(sF.id)) || void 0 === KF || KF(sF.url), pF.delete(sF.id)) : eF(`failed a picture (${sF.message})`) : cF(FF)
          }, FF.onerror = FF => {
            FF.preventDefault();
            const cF = FF.message || "its script did not load or run";
            eF(`stopped (${cF})`), IF(new Error(cF))
          }
        }));
        return (0, zF.i)(cF, JF, `did not start in ${JF/1e3} s`).catch((cF => {
          throw FF.terminate(), cF
        }))
      })(), VF
    }
    const LF = 480,
      CF = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function xF(FF, cF) {
      try {
        performance.measure(FF, {
          start: cF,
          end: performance.now()
        })
      } catch {}
    }

    function aF(FF) {
      const cF = Math.min(FF.width, Math.round(FF.height * kF.g));
      return {
        canvas: FF,
        x: Math.round((FF.width - cF) / 2),
        width: cF
      }
    }

    function qF(FF, cF, IF, KF) {
      return new Promise((sF => {
        let AF = !1;
        const iF = KF => {
          (0, uF.c)((() => {
            if (!cF() || !FF.isConnected) return void sF();
            const uF = aF(FF),
              bF = PF(uF);
            if (null === bF) return void sF();
            if ("SG" === IF.wanted(bF.height)) return IF.SG(), void sF();
            const oF = (0, QF.j)(),
              rF = () => {
                KF > 1 && cF() ? iF(KF - 1) : sF()
              },
              GF = FF => {
                const cF = performance.now();
                IF.taken(FF, bF.height, oF), xF(CF.keep, cF)
              },
              kF = performance.now(),
              YF = !AF && fF && MF() ? function(FF, cF) {
                const {
                  canvas: IF,
                  x: KF,
                  width: sF
                } = FF;
                try {
                  if ((0, BF.isBlink)()) {
                    const FF = {
                      resizeWidth: cF.width,
                      resizeHeight: cF.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(IF, KF, 0, sF, IF.height, FF).then((FF => ({
                      bitmap: FF,
                      crop: {
                        x: 0,
                        width: FF.width
                      }
                    })))
                  }
                  return createImageBitmap(IF).then((FF => ({
                    bitmap: FF,
                    crop: {
                      x: KF,
                      width: sF
                    }
                  })))
                } catch {
                  return null
                }
              }(uF, bF) : null;
            if (null === YF) {
              const FF = TF(uF);
              return xF(CF.page, kF), null === FF ? void rF() : (GF(FF), void sF())
            }
            xF(CF.snapshot, kF);
            (async () => {
              let FF;
              try {
                FF = await YF
              } catch {
                return AF = !0, void rF()
              }
              const cF = await async function(FF, cF, IF, KF) {
                let sF = null;
                if (!tF) try {
                  sF = await DF()
                } catch (oF) {
                  eF(`did not start (${String(oF)})`)
                }
                if (null === sF || tF) return FF.close(), "failed";
                const AF = ++RF,
                  uF = new Promise((FF => {
                    pF.set(AF, FF)
                  })),
                  iF = {
                    type: "picture",
                    id: AF,
                    bitmap: FF,
                    crop: cF,
                    width: IF,
                    height: KF
                  };
                try {
                  sF.postMessage(iF, [FF])
                } catch (oF) {
                  return pF.delete(AF), FF.close(), eF(`refused a picture (${String(oF)})`), "failed"
                }
                const bF = `did not answer in ${SF/1e3} s`;
                return (0, zF.i)(uF, SF, bF).catch((() => (eF(bF), "failed")))
              }(FF.bitmap, FF.crop, bF.width, bF.height).catch((() => "failed"));
              xF(CF.worker, kF), null !== cF && "failed" !== cF ? (GF(cF), sF()) : rF()
            })()
          }))
        };
        iF(KF)
      }))
    }

    function PF(FF) {
      let {
        canvas: cF,
        width: IF
      } = FF;
      if (0 === IF || 0 === cF.height) return null;
      const KF = Math.min(1, LF / cF.height);
      return {
        width: Math.max(1, Math.round(IF * KF)),
        height: Math.max(1, Math.round(cF.height * KF))
      }
    }

    function TF(FF) {
      const cF = PF(FF);
      if (null === cF) return null;
      const {
        canvas: IF,
        x: KF,
        width: sF
      } = FF, AF = document.createElement("canvas");
      AF.width = cF.width, AF.height = cF.height;
      const uF = AF.getContext("2d", {
        willReadFrequently: !0
      });
      return uF ? (uF.drawImage(IF, KF, 0, sF, IF.height, 0, 0, AF.width, AF.height), function(FF) {
        for (let cF = 3; cF < FF.length; cF += 4)
          if (0 !== FF[cF]) return !0;
        return !1
      }(uF.getImageData(0, 0, AF.width, AF.height).data) ? AF.toDataURL("image/webp", .85) : null) : null
    }
    var dF = IF(38953);
    const XF = 16,
      yF = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: uF.z
      },
      lF = 30,
      HF = 1e4,
      OF = iF.d * kF.g / kF.d,
      UF = 40;

    function hF(FF, cF, IF, oF) {
      const rF = AF.i.openCharacter(FF, "player");
      let GF = !1,
        kF = !1,
        QF = null,
        YF = {
          alpha: AF.e.player.yaw,
          beta: AF.e.player.pitch
        };
      let zF = null,
        BF = null;
      const JF = async () => {
        const FF = rF.dev.canvas(),
          cF = await (KF = () => FF.isConnected && function(FF) {
            const cF = ZF(aF(FF), XF);
            return null !== cF && jF(cF.pixels)
          }(FF), sF = uF.c, AF = () => !GF && rF.isReady(), iF = yF, new Promise((FF => {
            let cF = Number.NEGATIVE_INFINITY;
            const IF = () => {
              sF((() => {
                try {
                  if (!AF()) return void FF(!1);
                  if (iF.skip()) return void FF(!0);
                  const sF = iF.now();
                  if (sF - cF >= iF.minGapMs && (cF = sF, KF())) return void FF(!0);
                  IF()
                } catch (sF) {
                  console.warn("[loading-character] couldn't read a figure's frame", sF), FF(!1)
                }
              }))
            };
            IF()
          })));
        var KF, sF, AF, iF;
        return !cF || GF || kF || (kF = !0, IF(!0)), cF
      };
      return rF.ready.then((() => {
        if (GF) return !1;
        for (const uF of KF.w) {
          var FF;
          rF.setCosmetic(uF, null !== (FF = cF.cosmetics[uF]) && void 0 !== FF ? FF : (0, sF.d)(uF))
        }
        const IF = Promise.all(KF.w.map((FF => rF.untilDrawn(FF)))).then((() => !0)),
          AF = new Promise((FF => {
            setTimeout((() => {
              (0, uF.c)((() => {
                FF(!1)
              }))
            }), HF)
          }));
        return Promise.race([IF, AF])
      })).then((async FF => {
        if (!GF && rF.isReady() && await JF() && FF) return qF(rF.dev.canvas(), (() => !GF && rF.isReady()), oF, lF)
      })).catch((FF => {
        console.warn("[loading-character] a figure couldn't draw", FF)
      })), {
        resize: (FF, cF) => {
          const KF = (0, iF.g)(FF, cF, window.devicePixelRatio, void 0, OF),
            sF = null !== QF && (QF[0] !== KF[0] || QF[1] !== KF[1]);
          QF = KF, rF.resize(FF, cF, OF), sF && kF && (kF = !1, IF(!1), JF())
        },
        turn: (FF, cF) => {
          !GF && rF.isReady() && ((FF, cF) => {
            YF = (0, bF.i)(YF, FF, cF), rF.setOrbit({
              yaw: YF.alpha,
              pitch: YF.beta
            })
          })(FF, cF)
        },
        readHitMask: () => {
          var FF;
          null === (FF = BF) || void 0 === FF || FF();
          const cF = FF => {
            BF = (0, uF.c)((() => {
              BF = null;
              const IF = rF.dev.canvas(),
                KF = !GF && rF.isReady() && IF.isConnected ? function(FF) {
                  const cF = ZF({
                    canvas: FF,
                    x: 0,
                    width: FF.width
                  }, UF);
                  if (null === cF || !jF(cF.pixels)) return null;
                  const IF = new Uint8Array(cF.cols * cF.rows);
                  for (let KF = 0; KF < IF.length; KF++) IF[KF] = 0 !== cF.pixels[4 * KF + 3] ? 1 : 0;
                  return {
                    cols: cF.cols,
                    rows: cF.rows,
                    drawn: IF
                  }
                }(IF) : null;
              null !== KF ? zF = KF : FF > 1 && !GF && cF(FF - 1)
            }))
          };
          cF(lF)
        },
        hitMask: () => zF,
        close: () => {
          var FF;
          GF = !0, null === (FF = BF) || void 0 === FF || FF(), rF.close()
        }
      }
    }

    function mF(FF, cF) {
      return new Promise((IF => {
        const KF = sF => {
          (0, uF.c)((() => {
            if (!cF()) return void IF(null);
            const AF = FF.isConnected ? TF(aF(FF)) : null;
            null !== AF || sF <= 1 || !FF.isConnected ? IF(AF) : KF(sF - 1)
          }))
        };
        KF(lF)
      }))
    }
    let nF = null;

    function ZF(FF, cF) {
      let {
        canvas: IF,
        x: KF,
        width: sF
      } = FF;
      if (0 === sF || 0 === IF.height) return null;
      if (nF ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === nF) return null;
      const AF = nF.canvas;
      AF.height = Math.min(IF.height, cF), AF.width = Math.max(1, Math.round(sF * AF.height / IF.height));
      const uF = nF;
      return uF.imageSmoothingQuality = "high", uF.drawImage(IF, KF, 0, sF, IF.height, 0, 0, AF.width, AF.height), {
        cols: AF.width,
        rows: AF.height,
        pixels: uF.getImageData(0, 0, AF.width, AF.height).data
      }
    }

    function jF(FF) {
      for (let cF = 3; cF < FF.length; cF += 4)
        if (0 !== FF[cF]) return !0;
      return !1
    }
    async function NF(FF) {
      var cF;
      await GF.f.load();
      const IF = {
          name: FF.name,
          info: null,
          colour: null !== (cF = FF.nameColour) && void 0 !== cF ? cF : "default",
          ranks: FF.ranks,
          effects: [],
          health: null,
          wr: null,
          hideNameSeed: null,
          player: !FF.isYou && void 0 === FF.relation
        },
        KF = document.createElement("canvas");
      KF.getContext("2d", {
        willReadFrequently: !0
      });
      const [sF, AF] = (0, rF.b)((0, rF.f)(oF.d.Nametag, IF), KF, !0);
      return 0 === sF || 0 === AF ? null : {
        src: KF.toDataURL("image/png"),
        width: sF,
        height: AF
      }
    }
  },
  36544: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    const KF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      sF = {
        ...KF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      AF = {
        player: KF,
        store: sF,
        showcase: {
          ...sF,
          target: [0, 1.9, 0]
        }
      }
  },
  36538: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF.d,
      g: () => AF,
      j: () => oF
    });
    var KF = IF(1826),
      sF = IF(36544);

    function AF(FF) {
      var cF;
      return {
        ...sF.d.store,
        yaw: sF.d.store.yaw + (null !== (cF = KF.c[FF].previewYaw) && void 0 !== cF ? cF : 0)
      }
    }

    function uF(FF, cF) {
      FF instanceof Promise ? FF.then(cF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : cF(FF)
    }
    class iF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var cF;
        this.view = FF, null === (cF = this.opened) || void 0 === cF || cF.show(FF)
      }
      resize(FF, cF) {
        var IF;
        this.size = {
          width: FF,
          height: cF
        }, null === (IF = this.opened) || void 0 === IF || IF.resize(FF, cF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class bF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, cF;
        return null !== (FF = null === (cF = this.opened) || void 0 === cF ? void 0 : cF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, cF) {
        var IF;
        null === (IF = this.opened) || void 0 === IF || IF.setCosmetic(FF, cF)
      }
      setNametag(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setNametag(FF)
      }
      playEmote(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.playEmote(FF)
      }
      setOrbit(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var cF;
        await this.ready, await (null === (cF = this.opened) || void 0 === cF ? void 0 : cF.untilDrawn(FF))
      }
      resize() {
        for (var FF, cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        this.size = IF, null === (FF = this.opened) || void 0 === FF || FF.resize(...IF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const oF = new class {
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
        return new iF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new iF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new iF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, cF) {
        return new bF(this.current().openCharacter(FF, cF))
      }
    }
  },
  36535: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF.e,
      f: () => KF.g,
      i: () => KF.j
    });
    var KF = IF(36538);
    class sF {
      constructor(FF) {
        this.load = FF, this.loaded = null, this.loading = null
      }
      run(FF) {
        return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
          throw this.loading = null, FF
        })), this.loading.then(FF))
      }
    }
    class AF {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(340), IF.e(287), IF.e(303), IF.e(318), IF.e(321), IF.e(99), IF.e(280), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(98), IF.e(186)]).then((() => IF(44450))))), this.characterScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(340), IF.e(176), IF.e(287), IF.e(303), IF.e(318), IF.e(321), IF.e(99), IF.e(242), IF.e(280), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(269), IF.e(98), IF.e(304), IF.e(184)]).then((() => IF(44559)))))
      }
      openMob(FF) {
        return this.mobScene.run((cF => cF.openMobPreview(FF)))
      }
      openPet(FF) {
        return this.mobScene.run((cF => cF.openPetPreview(FF)))
      }
      openMobLineup(FF) {
        return this.mobScene.run((cF => cF.openMobLineupPreview(FF)))
      }
      openCharacter(FF, cF) {
        return this.characterScene.run((IF => IF.openCharacterPreview(FF, cF)))
      }
    }
    KF.j.setDefaultHost((() => new AF))
  },
  38800: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => AF
    });
    const KF = 4e5,
      sF = 2;

    function AF(FF, cF, IF) {
      let [AF, uF] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [FF, cF], iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KF, bF = Math.min(Number.isFinite(IF) && IF > 0 ? IF : 1, sF);
      const oF = Math.max(0, AF, FF) * Math.max(0, uF, cF) * bF * bF;
      return oF > iF && (bF *= Math.sqrt(iF / oF)), [Math.max(1, Math.floor(Math.max(0, FF) * bF)), Math.max(1, Math.floor(Math.max(0, cF) * bF))]
    }
  },
  38795: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => BF,
      f: () => rF,
      j: () => QF,
      n: () => GF,
      r: () => JF,
      v: () => YF,
      y: () => zF,
      z: () => kF
    });
    const KF = 30,
      sF = 4;
    let AF = 0,
      uF = !1,
      iF = !1,
      bF = Number.NEGATIVE_INFINITY,
      oF = [];

    function rF() {
      0 === AF && (uF = !1, iF = !1), AF++;
      let FF = !1;
      return () => {
        FF || (FF = !0, AF--)
      }
    }

    function GF(FF) {
      FF && (iF = !0)
    }

    function kF() {
      return iF
    }

    function QF(FF) {
      uF = FF
    }

    function YF() {
      return AF > 0
    }

    function zF(FF) {
      return !(AF > 0 && (uF || FF - bF < 1e3 / KF - sF)) && (bF = FF, !0)
    }

    function BF(FF) {
      return oF.push(FF), () => {
        oF = oF.filter((cF => cF !== FF))
      }
    }

    function JF() {
      if (0 === oF.length) return;
      const FF = oF;
      oF = [];
      for (const IF of FF) try {
        IF()
      } catch (cF) {
        console.warn("[bloxd-previews] an after-draw callback threw", cF)
      }
    }
  },
  39163: (FF, cF, IF) => {
    function KF(FF) {
      return "fetch" === FF || "timeout" === FF || "integrity" === FF ? "download" : "browser"
    }
    IF.d(cF, {
      e: () => sF,
      f: () => bF,
      j: () => rF,
      k: () => iF,
      l: () => uF,
      o: () => oF,
      p: () => KF,
      q: () => AF
    });
    const sF = "https://discord.gg/playbloxd";

    function AF(FF, cF) {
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
        help: `wasmUnsupported:${FF}Help${cF?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: cF ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: cF ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === FF ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function uF(FF, cF) {
      return {
        ...AF(FF, cF),
        help: cF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
      }
    }

    function iF(FF) {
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

    function bF(FF, cF) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: cF ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: FF.code
        },
        discordLink: cF,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function oF() {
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

    function rF(FF, cF, IF) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: IF ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: FF.reason
        },
        discordLink: null === FF.name,
        confirm: cF ? "general:reconnect" : FF.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38945: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    const KF = {
      wait: function(FF) {
        return new Promise((cF => {
          setTimeout(cF, FF)
        }))
      },
      stallMs: 2e4
    };
    class sF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF;
        this.url = FF, this.options = cF, this.timing = IF, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = FF
      }
      ready() {
        if (null === this.fetched) {
          const FF = new AbortController;
          this.fetchAbort = FF, this.fetched = this.fetchWithRetries(FF.signal).then((cF => (this.fetchAbort === FF && (this.fetchAbort = null), cF)))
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
        for (let cF = 0;; cF++) {
          const IF = new URL(this.url);
          if (cF > 0 && IF.searchParams.set("cache-bust", `${Date.now()}-${cF}`), await this.fetchWhole(IF, FF)) return this.scriptUrl = IF, !0;
          if (cF >= 3 || FF.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** cF), FF.aborted) return !1
        }
      }
      async fetchWhole(FF, cF) {
        const IF = new AbortController;
        let KF;
        const sF = () => {
            clearTimeout(KF), KF = setTimeout((() => {
              IF.abort()
            }), this.timing.stallMs)
          },
          AF = () => {
            IF.abort()
          };
        cF.addEventListener("abort", AF, {
          once: !0
        }), sF();
        try {
          var uF;
          const cF = await fetch(FF, {
            signal: IF.signal
          });
          if (!cF.ok) return !1;
          const KF = null === (uF = cF.body) || void 0 === uF ? void 0 : uF.getReader();
          if (!KF) return !1;
          for (;;) {
            const {
              done: FF
            } = await KF.read();
            if (FF) return !0;
            sF()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(KF), cF.removeEventListener("abort", AF)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);