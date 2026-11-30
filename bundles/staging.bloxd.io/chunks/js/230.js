export const id = 230;
export const ids = [230, 254];
export const modules = {
  38033: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      capturePreviewPicture: () => VC,
      holdPreviewsLow: () => AC.e,
      openLiveFigure: () => OC,
      pageRenderBackend: () => MC.E,
      rasterNametag: () => fC
    });
    var oC = lC(1370),
      aC = lC(3766),
      PC = lC(35897),
      AC = lC(38036),
      KC = lC(38044),
      LC = lC(35877),
      vC = lC(38047),
      bC = lC(38131),
      cC = lC(4980);
    var hC = lC(4996);
    var kC = lC(4985);
    const QC = new(lC(38175).e)(new URL(lC.p + lC.u(40), lC.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var rC = lC(1907),
      yC = lC(125);
    const iC = 3e4,
      XC = 1e4;
    let RC = null,
      EC = !1,
      xC = 0;
    const nC = new Map;

    function wC() {
      return !EC && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, yC.isWebKit)()
    }

    function uC(CC) {
      var DC;
      EC || console.warn(`[loading-character] pictures are taken on the page, as their worker ${CC}`), EC = !0, null === (DC = RC) || void 0 === DC || DC.then((CC => {
        CC.terminate()
      }), (() => {})), RC = null;
      for (const lC of nC.values()) lC("failed");
      nC.clear()
    }

    function jC() {
      return RC ??= (async () => {
        const CC = await async function() {
          return await QC.ready(), QC.start()
        }(), DC = new Promise(((DC, lC) => {
          CC.onmessage = lC => {
            var oC;
            let {
              data: aC
            } = lC;
            "started" !== aC.type ? "failed" !== aC.type ? (null === (oC = nC.get(aC.id)) || void 0 === oC || oC(aC.url), nC.delete(aC.id)) : uC(`failed a picture (${aC.message})`) : DC(CC)
          }, CC.onerror = CC => {
            CC.preventDefault();
            const DC = CC.message || "its script did not load or run";
            uC(`stopped (${DC})`), lC(new Error(DC))
          }
        }));
        return (0, rC.j)(DC, iC, `did not start in ${iC/1e3} s`).catch((DC => {
          throw CC.terminate(), DC
        }))
      })(), RC
    }
    const SC = 480,
      BC = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function sC(CC, DC) {
      try {
        performance.measure(CC, {
          start: DC,
          end: performance.now()
        })
      } catch {}
    }

    function ZC(CC) {
      const DC = Math.min(CC.width, Math.round(CC.height * cC.g));
      return {
        canvas: CC,
        x: Math.round((CC.width - DC) / 2),
        width: DC
      }
    }

    function UC(CC, DC, lC, oC) {
      return new Promise((aC => {
        let PC = !1;
        const KC = oC => {
          (0, AC.c)((() => {
            if (!DC() || !CC.isConnected) return void aC();
            const AC = ZC(CC),
              LC = TC(AC);
            if (null === LC) return void aC();
            const vC = lC.wanted(LC.height);
            if ("take" !== vC) return "pb" === vC && lC.pb(), void aC();
            const bC = (0, kC.v)(),
              cC = () => {
                oC > 1 && DC() ? KC(oC - 1) : aC()
              },
              hC = CC => {
                const DC = performance.now();
                lC.taken(CC, LC.height, bC), sC(BC.keep, DC)
              },
              QC = performance.now(),
              iC = !PC && lC.offThread() && wC() ? function(CC, DC) {
                const {
                  canvas: lC,
                  x: oC,
                  width: aC
                } = CC;
                try {
                  if ((0, yC.isBlink)()) {
                    const CC = {
                      resizeWidth: DC.width,
                      resizeHeight: DC.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(lC, oC, 0, aC, lC.height, CC).then((CC => ({
                      bitmap: CC,
                      crop: {
                        x: 0,
                        width: CC.width
                      }
                    })))
                  }
                  return createImageBitmap(lC).then((CC => ({
                    bitmap: CC,
                    crop: {
                      x: oC,
                      width: aC
                    }
                  })))
                } catch {
                  return null
                }
              }(AC, LC) : null;
            if (null === iC) {
              const CC = dC(AC);
              return sC(BC.page, QC), null === CC ? void cC() : (hC(CC), void aC())
            }
            sC(BC.snapshot, QC);
            (async () => {
              let CC;
              try {
                CC = await iC
              } catch {
                return PC = !0, void cC()
              }
              const DC = await async function(CC, DC, lC, oC) {
                let aC = null;
                if (!EC) try {
                  aC = await jC()
                } catch (vC) {
                  uC(`did not start (${String(vC)})`)
                }
                if (null === aC || EC) return CC.close(), "failed";
                const PC = ++xC,
                  AC = new Promise((CC => {
                    nC.set(PC, CC)
                  })),
                  KC = {
                    type: "picture",
                    id: PC,
                    bitmap: CC,
                    crop: DC,
                    width: lC,
                    height: oC
                  };
                try {
                  aC.postMessage(KC, [CC])
                } catch (vC) {
                  return nC.delete(PC), CC.close(), uC(`refused a picture (${String(vC)})`), "failed"
                }
                const LC = `did not answer in ${XC/1e3} s`;
                return (0, rC.j)(AC, XC, LC).catch((() => (uC(LC), "failed")))
              }(CC.bitmap, CC.crop, LC.width, LC.height).catch((() => "failed"));
              sC(BC.worker, QC), null !== DC && "failed" !== DC ? (hC(DC), aC()) : cC()
            })()
          }))
        };
        KC(oC)
      }))
    }

    function TC(CC) {
      let {
        canvas: DC,
        width: lC
      } = CC;
      if (0 === lC || 0 === DC.height) return null;
      const oC = Math.min(1, SC / DC.height);
      return {
        width: Math.max(1, Math.round(lC * oC)),
        height: Math.max(1, Math.round(DC.height * oC))
      }
    }

    function dC(CC) {
      const DC = TC(CC);
      if (null === DC) return null;
      const {
        canvas: lC,
        x: oC,
        width: aC
      } = CC, PC = document.createElement("canvas");
      PC.width = DC.width, PC.height = DC.height;
      const AC = PC.getContext("2d", {
        willReadFrequently: !0
      });
      return AC ? (AC.drawImage(lC, oC, 0, aC, lC.height, 0, 0, PC.width, PC.height), function(CC) {
        for (let DC = 3; DC < CC.length; DC += 4)
          if (0 !== CC[DC]) return !0;
        return !1
      }(AC.getImageData(0, 0, PC.width, PC.height).data) ? PC.toDataURL("image/webp", .85) : null) : null
    }
    var MC = lC(38179);
    const IC = 16,
      eC = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: AC.w
      },
      qC = 30,
      tC = 1e4,
      FC = KC.e * cC.g / cC.d,
      JC = 40;

    function OC(CC, DC, lC, vC) {
      let bC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const cC = PC.i.openCharacter(CC, "player");
      let kC = !1,
        QC = !1,
        rC = null;
      const yC = {
        alpha: PC.e.player.yaw,
        beta: PC.e.player.pitch
      };
      let iC = yC,
        XC = null;
      const RC = () => {
          var CC;
          null === (CC = XC) || void 0 === CC || CC(), XC = null
        },
        EC = (CC, DC) => {
          iC = (0, LC.j)(iC, CC, DC), cC.setOrbit({
            yaw: iC.alpha,
            pitch: iC.beta
          })
        };
      let xC = null,
        nC = null;
      const wC = (CC, DC) => {
          (0, hC.l)((() => kC ? {
            dx: 0,
            dy: 0
          } : CC()), ((CC, DC) => {
            kC || EC(CC, DC)
          }), AC.c, (() => {
            kC || DC()
          }))
        },
        uC = async () => {
          const CC = cC.dev.canvas(),
            DC = await (oC = () => CC.isConnected && function(CC) {
              const DC = WC(ZC(CC), IC);
              return null !== DC && mC(DC.pixels)
            }(CC), aC = AC.c, PC = () => !kC && cC.isReady(), KC = eC, new Promise((CC => {
              let DC = Number.NEGATIVE_INFINITY;
              const lC = () => {
                aC((() => {
                  try {
                    if (!PC()) return void CC(!1);
                    if (KC.skip()) return void CC(!0);
                    const aC = KC.now();
                    if (aC - DC >= KC.minGapMs && (DC = aC, oC())) return void CC(!0);
                    lC()
                  } catch (aC) {
                    console.warn("[loading-character] couldn't read a figure's frame", aC), CC(!1)
                  }
                }))
              };
              lC()
            })));
          var oC, aC, PC, KC;
          return !DC || kC || QC || (QC = !0, wC(bC, (() => {
            QC && lC(!0)
          }))), DC
        };
      return cC.ready.then((() => {
        if (kC) return !1;
        for (const AC of oC.v) {
          var CC;
          cC.setCosmetic(AC, null !== (CC = DC.cosmetics[AC]) && void 0 !== CC ? CC : (0, aC.e)(AC))
        }
        const lC = Promise.all(oC.v.map((CC => cC.untilDrawn(CC)))).then((() => !0)),
          PC = new Promise((CC => {
            setTimeout((() => {
              (0, AC.c)((() => {
                CC(!1)
              }))
            }), tC)
          }));
        return Promise.race([lC, PC])
      })).then((async CC => {
        if (!kC && cC.isReady() && await uC() && CC) return UC(cC.dev.canvas(), (() => !kC && cC.isReady()), vC, qC)
      })).catch((CC => {
        console.warn("[loading-character] a figure couldn't draw", CC)
      })), {
        resize: (CC, DC) => {
          const oC = (0, KC.i)(CC, DC, window.devicePixelRatio, void 0, FC),
            aC = null !== rC && (rC[0] !== oC[0] || rC[1] !== oC[1]);
          rC = oC, cC.resize(CC, DC, FC), aC && QC && (QC = !1, lC(!1), uC())
        },
        turn: (CC, DC) => {
          RC(), !kC && cC.isReady() && EC(CC, DC)
        },
        settle: CC => {
          if (RC(), kC || !cC.isReady()) return;
          const DC = iC,
            lC = {
              alpha: (0, hC.i)(iC.alpha, yC.alpha),
              beta: yC.beta
            },
            oC = performance.now();
          let aC = 0;
          const PC = () => {
            const AC = (performance.now() - oC) / CC;
            iC = (0, hC.k)(DC, lC, AC), cC.setOrbit({
              yaw: iC.alpha,
              pitch: iC.beta
            }), aC = AC < 1 ? requestAnimationFrame(PC) : 0
          };
          aC = requestAnimationFrame(PC), XC = () => {
            cancelAnimationFrame(aC)
          }
        },
        stopSettle: RC,
        showTurned: wC,
        readHitMask: () => {
          var CC;
          null === (CC = nC) || void 0 === CC || CC();
          const DC = CC => {
            nC = (0, AC.c)((() => {
              nC = null;
              const lC = cC.dev.canvas(),
                oC = !kC && cC.isReady() && lC.isConnected ? function(CC) {
                  const DC = WC({
                    canvas: CC,
                    x: 0,
                    width: CC.width
                  }, JC);
                  if (null === DC || !mC(DC.pixels)) return null;
                  const lC = new Uint8Array(DC.cols * DC.rows);
                  for (let oC = 0; oC < lC.length; oC++) lC[oC] = 0 !== DC.pixels[4 * oC + 3] ? 1 : 0;
                  return {
                    cols: DC.cols,
                    rows: DC.rows,
                    drawn: lC
                  }
                }(lC) : null;
              null !== oC ? xC = oC : CC > 1 && !kC && DC(CC - 1)
            }))
          };
          DC(qC)
        },
        hitMask: () => xC,
        close: () => {
          var CC;
          kC = !0, RC(), null === (CC = nC) || void 0 === CC || CC(), cC.close()
        }
      }
    }

    function VC(CC, DC) {
      return new Promise((lC => {
        const oC = aC => {
          (0, AC.c)((() => {
            if (!DC()) return void lC(null);
            const PC = CC.isConnected ? dC(ZC(CC)) : null;
            null !== PC || aC <= 1 || !CC.isConnected ? lC(PC) : oC(aC - 1)
          }))
        };
        oC(qC)
      }))
    }
    let HC = null;

    function WC(CC, DC) {
      let {
        canvas: lC,
        x: oC,
        width: aC
      } = CC;
      if (0 === aC || 0 === lC.height) return null;
      if (HC ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === HC) return null;
      const PC = HC.canvas;
      PC.height = Math.min(lC.height, DC), PC.width = Math.max(1, Math.round(aC * PC.height / lC.height));
      const AC = HC;
      return AC.imageSmoothingQuality = "high", AC.drawImage(lC, oC, 0, aC, lC.height, 0, 0, PC.width, PC.height), {
        cols: PC.width,
        rows: PC.height,
        pixels: AC.getImageData(0, 0, PC.width, PC.height).data
      }
    }

    function mC(CC) {
      for (let DC = 3; DC < CC.length; DC += 4)
        if (0 !== CC[DC]) return !0;
      return !1
    }
    async function fC(CC) {
      var DC;
      await bC.k.load();
      const lC = {
          name: CC.name,
          info: null,
          colour: null !== (DC = CC.nameColour) && void 0 !== DC ? DC : "default",
          ranks: CC.ranks,
          effects: [],
          health: null,
          rL: null,
          hideNameSeed: null,
          player: !CC.isYou && void 0 === CC.relation
        },
        oC = document.createElement("canvas");
      oC.getContext("2d", {
        willReadFrequently: !0
      });
      const [aC, PC] = (0, vC.i)((0, vC.k)(vC.e.Nametag, lC), oC, !0);
      return 0 === aC || 0 === PC ? null : {
        src: oC.toDataURL("image/png"),
        width: aC,
        height: PC
      }
    }
  },
  35903: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => aC,
      h: () => cC
    });
    var oC = lC(1811);

    function aC(CC) {
      var DC;
      return {
        ...KC.store,
        yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
      }
    }
    const PC = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AC = {
        ...PC,
        radius: 33,
        target: [0, 3.9, 0]
      },
      KC = {
        player: PC,
        store: AC,
        showcase: {
          ...AC,
          target: [0, 1.9, 0]
        }
      };

    function LC(CC, DC) {
      CC instanceof Promise ? CC.then(DC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : DC(CC)
    }
    class vC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var DC;
        this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
      }
      resize(CC, DC) {
        var lC;
        this.size = {
          width: CC,
          height: DC
        }, null === (lC = this.opened) || void 0 === lC || lC.resize(CC, DC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class bC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, DC;
        return null !== (CC = null === (DC = this.opened) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, DC) {
        var lC;
        null === (lC = this.opened) || void 0 === lC || lC.setCosmetic(CC, DC)
      }
      setNametag(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setNametag(CC)
      }
      playEmote(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.playEmote(CC)
      }
      setOrbit(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      async untilDrawn(CC) {
        var DC;
        await this.ready, await (null === (DC = this.opened) || void 0 === DC ? void 0 : DC.untilDrawn(CC))
      }
      resize() {
        for (var CC, DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        this.size = lC, null === (CC = this.opened) || void 0 === CC || CC.resize(...lC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const cC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(CC) {
        return new vC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new vC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new vC(this.current().openMobLineup(CC))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(CC, DC) {
        return new bC(this.current().openCharacter(CC, DC))
      }
    }
  },
  35897: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC.c,
      g: () => oC.d,
      i: () => oC.h
    });
    var oC = lC(35903);
    class aC {
      constructor(CC) {
        this.load = CC, this.loaded = null, this.loading = null
      }
      run(CC) {
        return null !== this.loaded ? CC(this.loaded) : (this.loading ??= this.load().then((CC => (this.loaded = CC, CC)), (CC => {
          throw this.loading = null, CC
        })), this.loading.then(CC))
      }
    }
    class PC {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(268), lC.e(285), lC.e(299), lC.e(302), lC.e(92), lC.e(261), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(91), lC.e(181)]).then((() => lC(43420))))), this.characterScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(173), lC.e(268), lC.e(285), lC.e(299), lC.e(302), lC.e(92), lC.e(227), lC.e(261), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(91), lC.e(286), lC.e(180)]).then((() => lC(43520)))))
      }
      openMob(CC) {
        return this.mobScene.run((DC => DC.openMobPreview(CC)))
      }
      openPet(CC) {
        return this.mobScene.run((DC => DC.openPetPreview(CC)))
      }
      openMobLineup(CC) {
        return this.mobScene.run((DC => DC.openMobLineupPreview(CC)))
      }
      openCharacter(CC, DC) {
        return this.characterScene.run((lC => lC.openCharacterPreview(CC, DC)))
      }
    }
    oC.h.setDefaultHost((() => new PC))
  },
  38044: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      i: () => PC
    });
    const oC = 4e5,
      aC = 2;

    function PC(CC, DC, lC) {
      let [PC, AC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, DC], KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC, LC = Math.min(Number.isFinite(lC) && lC > 0 ? lC : 1, aC);
      const vC = Math.max(0, PC, CC) * Math.max(0, AC, DC) * LC * LC;
      return vC > KC && (LC *= Math.sqrt(KC / vC)), [Math.max(1, Math.floor(Math.max(0, CC) * LC)), Math.max(1, Math.floor(Math.max(0, DC) * LC))]
    }
  },
  35877: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      f: () => cC,
      j: () => bC
    });
    const oC = .01,
      aC = .08,
      PC = .01,
      AC = 5,
      KC = 100,
      LC = 40,
      vC = 800;

    function bC(CC, DC, lC) {
      return {
        ...CC,
        alpha: CC.alpha - DC * oC,
        beta: Math.min(Math.PI - PC, Math.max(PC, CC.beta - lC * oC))
      }
    }

    function cC(CC) {
      const {
        canvas: DC
      } = CC;
      let lC = null;
      const oC = CC => {
          var oC;
          lC = {
            pointer: CC.pointerId,
            x: CC.clientX,
            y: CC.clientY
          }, null === (oC = DC.setPointerCapture) || void 0 === oC || oC.call(DC, CC.pointerId)
        },
        PC = DC => {
          var oC;
          const aC = CC.orbit;
          if ((null === (oC = lC) || void 0 === oC ? void 0 : oC.pointer) !== DC.pointerId || null === aC) return;
          const PC = DC.clientX - lC.x,
            AC = DC.clientY - lC.y;
          lC = {
            ...lC,
            x: DC.clientX,
            y: DC.clientY
          }, CC.setOrbit({
            ...bC(aC, PC, AC),
            radius: aC.radius
          })
        },
        cC = CC => {
          var DC;
          (null === (DC = lC) || void 0 === DC ? void 0 : DC.pointer) === CC.pointerId && (lC = null)
        },
        hC = DC => {
          const lC = CC.orbit;
          if (null === lC) return;
          DC.preventDefault();
          const oC = DC.deltaY * (DC.deltaMode === WheelEvent.DOM_DELTA_LINE ? LC : DC.deltaMode === WheelEvent.DOM_DELTA_PAGE ? vC : 1),
            PC = Math.min(KC, Math.max(AC, lC.radius + oC * aC));
          CC.setOrbit({
            ...lC,
            radius: PC
          })
        };
      return DC.style.touchAction = "none", DC.addEventListener("pointerdown", oC), DC.addEventListener("pointermove", PC), DC.addEventListener("pointerup", cC), DC.addEventListener("pointercancel", cC), DC.addEventListener("wheel", hC, {
        passive: !1
      }), () => {
        DC.removeEventListener("pointerdown", oC), DC.removeEventListener("pointermove", PC), DC.removeEventListener("pointerup", cC), DC.removeEventListener("pointercancel", cC), DC.removeEventListener("wheel", hC)
      }
    }
  },
  38036: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => yC,
      e: () => bC,
      h: () => kC,
      l: () => cC,
      m: () => iC,
      q: () => QC,
      s: () => rC,
      w: () => hC
    });
    const oC = 30,
      aC = 4;
    let PC = 0,
      AC = !1,
      KC = !1,
      LC = Number.NEGATIVE_INFINITY,
      vC = [];

    function bC() {
      0 === PC && (AC = !1, KC = !1), PC++;
      let CC = !1;
      return () => {
        CC || (CC = !0, PC--)
      }
    }

    function cC(CC) {
      CC && (KC = !0)
    }

    function hC() {
      return KC
    }

    function kC(CC) {
      AC = CC
    }

    function QC() {
      return PC > 0
    }

    function rC(CC) {
      return !(PC > 0 && (AC || CC - LC < 1e3 / oC - aC)) && (LC = CC, !0)
    }

    function yC(CC) {
      return vC.push(CC), () => {
        vC = vC.filter((DC => DC !== CC))
      }
    }

    function iC() {
      if (0 === vC.length) return;
      const CC = vC;
      vC = [];
      for (const lC of CC) try {
        lC()
      } catch (DC) {
        console.warn("[bloxd-previews] an after-draw callback threw", DC)
      }
    }
  },
  38369: (CC, DC, lC) => {
    function oC(CC) {
      return "fetch" === CC || "timeout" === CC || "integrity" === CC ? "download" : "browser"
    }
    lC.d(DC, {
      b: () => aC,
      d: () => LC,
      e: () => bC,
      f: () => KC,
      j: () => AC,
      l: () => vC,
      o: () => oC,
      r: () => PC
    });
    const aC = "https://discord.gg/playbloxd";

    function PC(CC, DC) {
      return "download" === CC ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === CC || "noContext" === CC || "graphicsLost" === CC ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${CC}Title`,
        help: `wasmUnsupported:${CC}Help${DC?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: DC ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: DC ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === CC ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function AC(CC, DC) {
      return {
        ...PC(CC, DC),
        help: DC ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${CC}StillHelp`
      }
    }

    function KC(CC) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${CC}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function LC(CC, DC) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: DC ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: CC.code
        },
        discordLink: DC,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function vC() {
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

    function bC(CC, DC, lC) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: lC ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: CC.reason
        },
        discordLink: null === CC.name,
        confirm: DC ? "general:reconnect" : CC.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38175: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC
    });
    const oC = {
      wait: function(CC) {
        return new Promise((DC => {
          setTimeout(DC, CC)
        }))
      },
      stallMs: 2e4
    };
    class aC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oC;
        this.url = CC, this.options = DC, this.timing = lC, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = CC
      }
      ready() {
        if (null === this.fetched) {
          const CC = new AbortController;
          this.fetchAbort = CC, this.fetched = this.fetchWithRetries(CC.signal).then((DC => (this.fetchAbort === CC && (this.fetchAbort = null), DC)))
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
      async fetchWithRetries(CC) {
        for (let DC = 0;; DC++) {
          const lC = new URL(this.url);
          if (DC > 0 && lC.searchParams.set("cache-bust", `${Date.now()}-${DC}`), await this.fetchWhole(lC, CC)) return this.scriptUrl = lC, !0;
          if (DC >= 3 || CC.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** DC), CC.aborted) return !1
        }
      }
      async fetchWhole(CC, DC) {
        const lC = new AbortController;
        let oC;
        const aC = () => {
            clearTimeout(oC), oC = setTimeout((() => {
              lC.abort()
            }), this.timing.stallMs)
          },
          PC = () => {
            lC.abort()
          };
        DC.addEventListener("abort", PC, {
          once: !0
        }), aC();
        try {
          var AC;
          const DC = await fetch(CC, {
            signal: lC.signal
          });
          if (!DC.ok) return !1;
          const oC = null === (AC = DC.body) || void 0 === AC ? void 0 : AC.getReader();
          if (!oC) return !1;
          for (;;) {
            const {
              done: CC
            } = await oC.read();
            if (CC) return !0;
            aC()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(oC), DC.removeEventListener("abort", PC)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);