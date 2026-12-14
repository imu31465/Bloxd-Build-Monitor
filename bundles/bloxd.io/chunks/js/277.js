export const id = 277;
export const ids = [277];
export const modules = {
  54748: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      CharacterPreview: () => KY
    });
    var lY = bY(64),
      HY = bY(5439),
      vY = bY(769),
      qY = bY(4447),
      BY = bY(38525),
      VY = bY(38514),
      yY = bY(5386),
      pY = bY(4630),
      ZY = bY(1644),
      fY = bY(1418);

    function CY(YY, QY, bY) {
      let {
        framing: lY,
        owner: HY
      } = bY;
      try {
        (0, ZY.logClientErrorFromEveryPage)(QY, {
          site: "characterPreview",
          step: YY,
          framing: lY,
          owner: HY,
          client: VY.f.client()
        })
      } catch (vY) {
        console.warn("Failed to log the character preview's failure", vY)
      }
    }
    let oY = null;
    const FY = [],
      xY = .6 * Math.PI,
      KY = (0, lY.memo)((0, lY.forwardRef)((function(YY, QY) {
        let {
          onReady: bY,
          onDrawn: ZY,
          onSetupFailed: KY,
          owner: eY = "other",
          framing: DY = "player",
          forcedCosmetics: GY,
          BB: AY,
          emotePlaySeq: LY,
          turntableFromYaw: mY = null,
          nametag: PY,
          zoom: rY,
          still: jY = !1
        } = YY;
        const cY = (0, lY.useRef)(null),
          {
            width: hY,
            height: wY
          } = (0, HY.b)(cY),
          dY = (0, lY.useRef)({
            width: hY,
            height: wY
          });
        dY.current = {
          width: hY,
          height: wY
        };
        const gY = (0, lY.useRef)(null),
          zY = (0, lY.useRef)({}),
          iY = (0, lY.useRef)({}),
          [uY, OY] = (0, lY.useState)(!1),
          WY = (0, lY.useRef)(bY);
        WY.current = bY;
        const tY = (0, lY.useRef)(ZY);
        tY.current = ZY;
        const EY = (0, lY.useRef)(KY);
        EY.current = KY;
        const UY = (0, lY.useRef)(null),
          NY = (0, lY.useRef)(!1),
          IY = (0, lY.useRef)(PY);
        IY.current = PY;
        const sY = (0, lY.useRef)(rY);
        sY.current = rY;
        const nY = (0, lY.useRef)(rY),
          MY = (0, lY.useRef)(0),
          aY = (0, lY.useRef)(!1),
          XY = (0, lY.useRef)({
            framing: DY,
            owner: eY
          }),
          TY = (0, lY.useCallback)((() => {
            const YY = gY.current;
            if (!YY || !tY.current || NY.current || !aY.current) return;
            const QY = {};
            UY.current = QY, queueMicrotask((() => {
              if (UY.current !== QY) return;
              const bY = Promise.all(vY.q.map((QY => YY.untilDrawn(QY)))).then((() => !0), (QY => (console.error("Failed to draw the character preview", QY), gY.current === YY && YY.isReady() && CY("draw", QY, XY.current), !1))),
                lY = new Promise((YY => {
                  setTimeout((() => {
                    YY(!1)
                  }), 1e4)
                }));
              Promise.race([bY, lY]).then((bY => {
                const lY = tY.current;
                gY.current === YY && UY.current === QY && !NY.current && lY && (NY.current = !0, lY(bY))
              }))
            }))
          }), []);
        return (0, lY.useImperativeHandle)(QY, (() => {
          const YY = (YY, QY) => {
            var bY;
            (zY.current[YY] = QY, null !== GY && void 0 !== GY && GY[YY]) || (null === (bY = gY.current) || void 0 === bY || bY.setCosmetic(YY, QY), TY())
          };
          return {
            updateCosmetic: YY,
            setAllCosmetics(QY) {
              for (const lY of vY.q) {
                var bY;
                YY(lY, null !== (bY = QY[lY]) && void 0 !== bY ? bY : (0, qY.e)(lY))
              }
            },
            isReady() {
              var YY, QY;
              return null !== (YY = null === (QY = gY.current) || void 0 === QY ? void 0 : QY.isReady()) && void 0 !== YY && YY
            },
            resetCamera() {
              var YY;
              null === (YY = gY.current) || void 0 === YY || YY.resetCamera()
            },
            setOrbit(YY) {
              var QY;
              null === (QY = gY.current) || void 0 === QY || QY.setOrbit(YY)
            },
            turnCamera(YY) {
              var QY;
              const bY = BY.b[DY];
              null === (QY = gY.current) || void 0 === QY || QY.setOrbit({
                ...bY,
                yaw: bY.yaw + YY
              })
            },
            async ensureReadyForCapture(YY) {
              var QY;
              await (null === (QY = gY.current) || void 0 === QY ? void 0 : QY.untilDrawn(YY))
            },
            getDevTools() {
              var YY;
              return null !== (YY = gY.current) && void 0 !== YY && YY.isReady() ? gY.current.dev : null
            },
            hideNametag() {
              var YY;
              return MY.current++, null === (YY = gY.current) || void 0 === YY || YY.setNametag(null), () => {
                var YY, QY;
                (MY.current--, 0 === MY.current) && (null === (YY = gY.current) || void 0 === YY || YY.setNametag(null !== (QY = IY.current) && void 0 !== QY ? QY : null))
              }
            }
          }
        }), [GY, DY, TY]), (0, lY.useEffect)((() => {
          const YY = yY.d.register(eY);
          let QY = !0;
          const bY = YY => {
            const bY = gY.current,
              lY = VY.f.openCharacter(cY.current, DY);
            if (gY.current = lY, oY = lY, bY) {
              bY.close();
              const {
                width: YY,
                height: QY
              } = dY.current;
              YY > 0 && QY > 0 && lY.resize(YY, QY)
            }
            iY.current = {}, OY(!1), lY.ready.then((() => {
              if (QY && gY.current === lY)
                if (OY(!0), nY.current = sY.current, YY && lY.resetCamera(), void 0 !== sY.current && lY.setZoom(sY.current), YY)
                  for (const YY of vY.q) {
                    var bY;
                    lY.setCosmetic(YY, null !== (bY = zY.current[YY]) && void 0 !== bY ? bY : (0, qY.e)(YY))
                  } else WY.current()
            })).catch((YY => {
              var bY;
              (console.error("Failed to set up the character preview", YY), QY && gY.current === lY) && (CY("setup", YY, XY.current), null === (bY = EY.current) || void 0 === bY || bY.call(EY))
            }))
          };
          bY(!1);
          const lY = {
            reopen: () => {
              bY(!0)
            }
          };
          return FY.push(lY), () => {
            QY = !1, YY();
            const bY = gY.current;
            oY === bY && (bY.resetCamera(), oY = null), bY.close(), gY.current = null;
            const HY = FY.indexOf(lY);
            if (FY.splice(HY, 1), HY === FY.length && HY > 0) {
              const YY = FY[HY - 1];
              queueMicrotask((() => {
                FY.at(-1) === YY && null === oY && VY.f.sharesCharacter() && YY.reopen()
              }))
            }
          }
        }), []), (0, lY.useEffect)((() => {
          gY.current.setStill(jY)
        }), [jY]), (0, lY.useEffect)((() => {
          hY <= 0 || wY <= 0 || gY.current.resize(hY, wY)
        }), [hY, wY]), (0, lY.useEffect)((() => {
          const YY = VY.f.sharesCharacter() && oY !== gY.current;
          if (!uY || nY.current === rY || YY) return;
          nY.current = rY;
          const QY = gY.current;
          void 0 === rY ? (QY.resetCamera(), QY.setOrbit(BY.b[DY])) : QY.setZoom(rY)
        }), [rY, uY, DY]), (0, lY.useEffect)((() => {
          if (!uY) return;
          const YY = iY.current;
          for (const QY of vY.q) {
            const bY = null === GY || void 0 === GY ? void 0 : GY[QY],
              lY = YY[QY];
            bY && bY !== lY ? gY.current.setCosmetic(QY, bY) : !bY && lY && zY.current[QY] && gY.current.setCosmetic(QY, zY.current[QY])
          }
          iY.current = {
            ...GY
          }, aY.current = !0, TY()
        }), [GY, uY, TY]), (0, lY.useEffect)((() => {
          uY && gY.current.playEmote(null !== AY && void 0 !== AY ? AY : null)
        }), [AY, LY, uY]), (0, lY.useEffect)((() => {
          uY && 0 === MY.current && gY.current.setNametag(null !== PY && void 0 !== PY ? PY : null)
        }), [PY, uY]), (0, lY.useEffect)((() => {
          if (!uY || null === mY) return;
          const YY = gY.current,
            {
              pitch: QY,
              radius: bY
            } = BY.b[DY];
          if ((0, pY.e)()) return YY.setOrbit({
            yaw: mY + xY,
            pitch: QY,
            radius: bY
          }), () => {
            oY === YY && YY.resetCamera()
          };
          const lY = performance.now();
          let HY = 0;
          const vY = qY => {
            gY.current === YY && (YY.setOrbit({
              yaw: mY + (qY - lY) / 6e3 * 2 * Math.PI,
              pitch: QY,
              radius: bY
            }), HY = requestAnimationFrame(vY))
          };
          return HY = requestAnimationFrame(vY), () => {
            cancelAnimationFrame(HY), oY === YY && YY.resetCamera()
          }
        }), [uY, mY]), (0, fY.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: cY
        })
      })))
  },
  38525: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    const lY = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      HY = {
        ...lY,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vY = {
        player: lY,
        store: HY,
        showcase: {
          ...HY,
          target: [0, 1.9, 0]
        }
      }
  },
  38520: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => yY
    });
    var lY = bY(2004),
      HY = bY(38525);

    function vY(YY) {
      var QY;
      return {
        ...HY.b.store,
        yaw: HY.b.store.yaw + (null !== (QY = lY.e[YY].previewYaw) && void 0 !== QY ? QY : 0)
      }
    }

    function qY(YY, QY) {
      YY instanceof Promise ? YY.then(QY).catch((YY => {
        console.error("Couldn't open the preview", YY)
      })) : QY(YY)
    }
    class BY {
      constructor(YY) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, qY(YY, (YY => {
          this.closed ? YY.close() : (this.opened = YY, null !== this.size && YY.resize(this.size.width, this.size.height), null !== this.view && YY.show(this.view))
        }))
      }
      show(YY) {
        var QY;
        this.view = YY, null === (QY = this.opened) || void 0 === QY || QY.show(YY)
      }
      resize(YY, QY) {
        var bY;
        this.size = {
          width: YY,
          height: QY
        }, null === (bY = this.opened) || void 0 === bY || bY.resize(YY, QY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    class VY {
      constructor(YY) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(YY).then((YY => YY.ready)), qY(YY, (YY => {
          if (this.closed) YY.close();
          else {
            this.opened = YY, null !== this.size && YY.resize(...this.size);
            for (const [QY, bY] of this.cosmetics) YY.setCosmetic(QY, bY);
            null !== this.armour && YY.setArmour(this.armour), this.still && YY.setStill(!0), this.parked && YY.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var YY, QY;
        return null !== (YY = null === (QY = this.opened) || void 0 === QY ? void 0 : QY.isReady()) && void 0 !== YY && YY
      }
      setCosmetic(YY, QY) {
        var bY;
        this.cosmetics.set(YY, QY), null === (bY = this.opened) || void 0 === bY || bY.setCosmetic(YY, QY)
      }
      setNametag(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setNametag(YY)
      }
      playEmote(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.playEmote(YY)
      }
      setArmour(YY) {
        var QY;
        this.armour = YY, null === (QY = this.opened) || void 0 === QY || QY.setArmour(YY)
      }
      setParked(YY) {
        var QY;
        this.parked = YY, null === (QY = this.opened) || void 0 === QY || QY.setParked(YY)
      }
      setStill(YY) {
        var QY;
        this.still = YY, null === (QY = this.opened) || void 0 === QY || QY.setStill(YY)
      }
      setOrbit(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setOrbit(YY)
      }
      resetCamera() {
        var YY;
        null === (YY = this.opened) || void 0 === YY || YY.resetCamera()
      }
      setZoom(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setZoom(YY)
      }
      async untilDrawn(YY) {
        var QY;
        await this.ready, await (null === (QY = this.opened) || void 0 === QY ? void 0 : QY.untilDrawn(YY))
      }
      resize() {
        for (var YY, QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        this.size = bY, null === (YY = this.opened) || void 0 === YY || YY.resize(...bY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    const yY = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(YY) {
        this.host = YY
      }
      setDefaultHost(YY) {
        this.makeDefault = YY
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(YY) {
        return new BY(this.current().openMob(YY))
      }
      openPet(YY) {
        return new BY(this.current().openPet(YY))
      }
      openMobLineup(YY) {
        return new BY(this.current().openMobLineup(YY))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(YY, QY) {
        return new VY(this.current().openCharacter(YY, QY))
      }
    }
  },
  38514: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY.b,
      d: () => qY,
      f: () => lY.f
    });
    var lY = bY(38520);
    class HY {
      constructor(YY) {
        this.load = YY, this.loaded = null, this.loading = null
      }
      run(YY) {
        return null !== this.loaded ? YY(this.loaded) : (this.loading ??= this.load().then((YY => (this.loaded = YY, YY)), (YY => {
          throw this.loading = null, YY
        })), this.loading.then(YY))
      }
    }
    class vY {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new HY((() => Promise.all([bY.e(132), bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(344), bY.e(320), bY.e(319), bY.e(104), bY.e(241), bY.e(130), bY.e(308), bY.e(247), bY.e(155), bY.e(208), bY.e(103), bY.e(343), bY.e(121), bY.e(298)]).then((() => bY(43803))))), this.characterScene = new HY((() => Promise.all([bY.e(132), bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(199), bY.e(344), bY.e(320), bY.e(319), bY.e(104), bY.e(241), bY.e(273), bY.e(130), bY.e(308), bY.e(125), bY.e(247), bY.e(155), bY.e(208), bY.e(103), bY.e(343), bY.e(121), bY.e(206)]).then((() => bY(44786)))))
      }
      openMob(YY) {
        return this.mobScene.run((QY => QY.openMobPreview(YY)))
      }
      openPet(YY) {
        return this.mobScene.run((QY => QY.openPetPreview(YY)))
      }
      openMobLineup(YY) {
        return this.mobScene.run((QY => QY.openMobLineupPreview(YY)))
      }
      openCharacter(YY, QY) {
        return this.characterScene.run((bY => bY.openCharacterPreview(YY, QY)))
      }
    }

    function qY(YY) {
      return lY.f.openMobLineup(YY)
    }
    lY.f.setDefaultHost((() => new vY))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);