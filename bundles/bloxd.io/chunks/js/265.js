export const id = 265;
export const ids = [264, 265];
export const modules = {
  55388: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      CharacterPreview: () => qD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(5516),
      dD = FD(757),
      uD = FD(4429),
      pD = FD(4706),
      zD = FD(38865),
      jD = FD(5465),
      tD = FD(4575),
      eD = FD(1585),
      yD = FD(4701),
      hD = FD(4708),
      rD = FD(38014),
      GD = FD(1349);

    function BD(DD, JD, FD, kD) {
      let {
        framing: sD,
        owner: UD
      } = FD;
      try {
        (0, eD.logClientErrorFromEveryPage)(JD, {
          site: "characterPreview",
          step: DD,
          framing: sD,
          owner: UD,
          client: zD.j.client(),
          ...null === kD || void 0 === kD ? void 0 : kD()
        })
      } catch (xD) {
        console.warn("Failed to log the character preview's failure", xD)
      }
    }
    const LD = new Set;
    let SD = null;
    const fD = [];

    function nD(DD, JD) {
      const FD = {
        ...DD
      };
      for (const kD of dD.s) FD[kD] = (null === JD || void 0 === JD ? void 0 : JD[kD]) || FD[kD];
      return FD
    }
    const qD = (0, UD.memo)((0, UD.forwardRef)((function(DD, JD) {
      let {
        onReady: FD,
        onDrawn: kD,
        onLateDrawn: eD,
        onSetupFailed: qD,
        owner: ID = "other",
        framing: cD = "player",
        forcedCosmetics: CD,
        Qp: ZD,
        emotePlaySeq: VD,
        turntableFromYaw: bD = null,
        nametag: TD,
        loadingCover: iD = !0,
        zoom: mD,
        still: KD = !1
      } = DD;
      const ED = (0, UD.useRef)(null),
        {
          width: YD,
          height: MD
        } = (0, xD.e)(ED),
        ND = (0, UD.useRef)({
          width: YD,
          height: MD
        });
      ND.current = {
        width: YD,
        height: MD
      };
      const aD = (0, UD.useRef)(null),
        RD = (0, UD.useRef)({}),
        HD = (0, UD.useRef)({}),
        [oD, gD] = (0, UD.useState)(0),
        vD = (0, UD.useRef)(0),
        PD = oD > 0,
        lD = (0, UD.useRef)(FD);
      lD.current = FD;
      const OD = (0, UD.useRef)(kD);
      OD.current = kD;
      const QD = (0, UD.useRef)(eD);
      QD.current = eD;
      const XD = (0, UD.useRef)(qD);
      XD.current = qD;
      const wD = (0, UD.useRef)(null),
        WD = (0, UD.useRef)(!1),
        AD = (0, UD.useRef)(TD);
      AD.current = TD;
      const DJ = (0, UD.useRef)(mD);
      DJ.current = mD;
      const JJ = (0, UD.useRef)(mD),
        FJ = (0, UD.useRef)(0),
        kJ = (0, UD.useRef)(!1),
        [sJ, UJ] = (0, UD.useState)(!0),
        xJ = (0, UD.useRef)(!0),
        dJ = (0, UD.useCallback)((DD => {
          xJ.current = DD, UJ(DD)
        }), []),
        uJ = iD && sJ,
        [pJ, zJ] = (0, UD.useState)(uJ),
        [jJ, tJ] = (0, UD.useState)(!1);
      pJ !== uJ && (zJ(uJ), tJ(!uJ && iD));
      const eJ = (0, UD.useCallback)((() => {
          tJ(!1)
        }), []),
        [yJ, hJ] = (0, UD.useState)(),
        rJ = null !== yJ && void 0 !== yJ ? yJ : nD(RD.current, CD),
        [GJ] = (0, UD.useState)((() => "js" === zD.j.client())),
        BJ = (0, UD.useRef)({
          framing: cD,
          owner: ID
        }),
        LJ = (0, UD.useCallback)((() => {
          const DD = aD.current,
            JD = Boolean(OD.current) && !WD.current,
            FD = xJ.current;
          if (!DD || !JD && !FD || !kJ.current) return;
          const kD = {};
          wD.current = kD, queueMicrotask((() => {
            if (wD.current !== kD) return;
            FD && aD.current === DD && hJ(nD(RD.current, HD.current));
            const sD = Promise.all(dD.s.map((JD => DD.untilDrawn(JD)))).then((() => {
                var JD;
                return !(null !== (JD = DD.cantDraw) && void 0 !== JD && JD.call(DD))
              }), (JD => (console.error("Failed to draw the character preview", JD), aD.current === DD && wD.current === kD && DD.isReady() && BD("draw", JD, BJ.current), !1))),
              UD = new Promise((DD => {
                setTimeout((() => {
                  DD("capped")
                }), 1e4)
              }));
            Promise.race([sD, UD]).then((UD => {
              if (aD.current !== DD || wD.current !== kD) return;
              FD && xJ.current && dJ(!1);
              const xD = OD.current;
              JD && !WD.current && xD && (WD.current = !0, "capped" === UD ? function(DD, JD, FD, kD, sD) {
                LD.has(FD.owner) || (LD.add(FD.owner), BD("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), FD, (() => {
                  var JD;
                  return {
                    ...null === (JD = DD.drawWaitState) || void 0 === JD ? void 0 : JD.call(DD),
                    ...(0, rD.deviceLogFields)()
                  }
                }))), kD(!1), JD.then((DD => {
                  DD && sD()
                }))
              }(DD, sD, BJ.current, xD, (() => {
                var JD;
                aD.current === DD && wD.current === kD && DD.isReady() && (null === (JD = QD.current) || void 0 === JD || JD.call(QD))
              })) : xD(UD))
            }))
          }))
        }), [dJ]);
      return (0, UD.useImperativeHandle)(JD, (() => {
        const DD = (DD, JD) => {
          var FD;
          (RD.current[DD] = JD, null !== CD && void 0 !== CD && CD[DD]) || (null === (FD = aD.current) || void 0 === FD || FD.setCosmetic(DD, JD), LJ())
        };
        return {
          updateCosmetic: DD,
          setAllCosmetics(JD) {
            for (const kD of dD.s) {
              var FD;
              DD(kD, null !== (FD = JD[kD]) && void 0 !== FD ? FD : (0, uD.b)(kD))
            }
          },
          isReady() {
            var DD, JD;
            return null !== (DD = null === (JD = aD.current) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
          },
          resetCamera() {
            var DD;
            null === (DD = aD.current) || void 0 === DD || DD.resetCamera()
          },
          setOrbit(DD) {
            var JD;
            null === (JD = aD.current) || void 0 === JD || JD.setOrbit(DD)
          },
          turnCamera(DD) {
            var JD;
            const FD = pD.c[cD];
            null === (JD = aD.current) || void 0 === JD || JD.setOrbit({
              ...FD,
              yaw: FD.yaw + DD
            })
          },
          async ensureReadyForCapture(DD) {
            var JD;
            await (null === (JD = aD.current) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
          },
          getDevTools() {
            var DD;
            return null !== (DD = aD.current) && void 0 !== DD && DD.isReady() ? aD.current.dev : null
          },
          hideNametag() {
            var DD;
            return FJ.current++, null === (DD = aD.current) || void 0 === DD || DD.setNametag(null), () => {
              var DD, JD;
              (FJ.current--, 0 === FJ.current) && (null === (DD = aD.current) || void 0 === DD || DD.setNametag(null !== (JD = AD.current) && void 0 !== JD ? JD : null))
            }
          }
        }
      }), [CD, cD, LJ]), (0, UD.useEffect)((() => {
        const DD = jD.c.register(ID);
        let JD = !0;
        const FD = DD => {
          const FD = aD.current,
            kD = zD.j.openCharacter(ED.current, cD);
          if (aD.current = kD, SD = kD, FD) {
            FD.close();
            const {
              width: DD,
              height: JD
            } = ND.current;
            DD > 0 && JD > 0 && kD.resize(DD, JD)
          }
          HD.current = {}, gD(0), DD && dJ(!0), kD.ready.then((() => {
            if (JD && aD.current === kD)
              if (vD.current++, gD(vD.current), JJ.current = DJ.current, DD && kD.resetCamera(), void 0 !== DJ.current && kD.setZoom(DJ.current), DD)
                for (const DD of dD.s) {
                  var FD;
                  kD.setCosmetic(DD, null !== (FD = RD.current[DD]) && void 0 !== FD ? FD : (0, uD.b)(DD))
                } else lD.current()
          })).catch((DD => {
            var FD;
            (console.error("Failed to set up the character preview", DD), JD && aD.current === kD) && (dJ(!1), BD("setup", DD, BJ.current), null === (FD = XD.current) || void 0 === FD || FD.call(XD))
          }))
        };
        FD(!1);
        const kD = {
          reopen: () => {
            FD(!0)
          }
        };
        return fD.push(kD), () => {
          JD = !1, DD();
          const FD = aD.current;
          SD === FD && (FD.resetCamera(), SD = null), FD.close(), aD.current = null;
          const sD = fD.indexOf(kD);
          if (fD.splice(sD, 1), sD === fD.length && sD > 0) {
            const DD = fD[sD - 1];
            queueMicrotask((() => {
              fD.at(-1) === DD && null === SD && zD.j.sharesCharacter() && DD.reopen()
            }))
          }
        }
      }), []), (0, UD.useEffect)((() => {
        aD.current.setStill(KD)
      }), [KD]), (0, UD.useEffect)((() => {
        YD <= 0 || MD <= 0 || aD.current.resize(YD, MD)
      }), [YD, MD]), (0, UD.useEffect)((() => {
        const DD = zD.j.sharesCharacter() && SD !== aD.current;
        if (!PD || JJ.current === mD || DD) return;
        JJ.current = mD;
        const JD = aD.current;
        void 0 === mD ? (JD.resetCamera(), JD.setOrbit(pD.c[cD])) : JD.setZoom(mD)
      }), [mD, PD, cD]), (0, UD.useEffect)((() => {
        if (0 === oD) return;
        const DD = HD.current;
        for (const JD of dD.s) {
          const FD = null === CD || void 0 === CD ? void 0 : CD[JD],
            kD = DD[JD];
          FD && FD !== kD ? aD.current.setCosmetic(JD, FD) : !FD && kD && RD.current[JD] && aD.current.setCosmetic(JD, RD.current[JD])
        }
        HD.current = {
          ...CD
        }, kJ.current = !0, LJ()
      }), [CD, oD, LJ]), (0, UD.useEffect)((() => {
        PD && aD.current.playEmote(null !== ZD && void 0 !== ZD ? ZD : null)
      }), [ZD, VD, PD]), (0, UD.useEffect)((() => {
        PD && 0 === FJ.current && aD.current.setNametag(null !== TD && void 0 !== TD ? TD : null)
      }), [TD, PD]), (0, UD.useEffect)((() => {
        if (!jJ) return;
        const DD = window.setTimeout(eJ, 500);
        return () => {
          window.clearTimeout(DD)
        }
      }), [jJ, eJ]), (0, UD.useEffect)((() => {
        if (!PD || null === bD || uJ) return;
        const DD = aD.current,
          {
            pitch: JD,
            radius: FD
          } = pD.c[cD];
        if (DD.setOrbit({
            yaw: (0, hD.o)(bD),
            pitch: JD,
            radius: FD
          }), (0, tD.b)()) return () => {
          SD === DD && DD.resetCamera()
        };
        const kD = performance.now();
        let sD = 0;
        const UD = xD => {
          aD.current === DD && (DD.setOrbit({
            yaw: bD + (xD - kD) / 6e3 * 2 * Math.PI,
            pitch: JD,
            radius: FD
          }), sD = requestAnimationFrame(UD))
        };
        return sD = requestAnimationFrame(UD), () => {
          cancelAnimationFrame(sD), SD === DD && DD.resetCamera()
        }
      }), [PD, bD, uJ]), (0, GD.jsx)("div", {
        className: sD()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: uJ,
          CharCustomisationPreviewJsCanvas: GJ
        }),
        ref: ED,
        children: (uJ || jJ) && (0, GD.jsx)(yD.g, {
          framing: cD,
          turntableFromYaw: bD,
          outfit: rJ,
          leaving: !uJ,
          onGone: eJ
        })
      })
    })))
  },
  38014: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      deviceLogFields: () => xD
    });
    var kD = FD(3132),
      sD = FD(905);

    function UD(DD) {
      return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
    }

    function xD() {
      var DD;
      return {
        gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
        deviceMemory: UD((0, kD.w)()),
        cores: UD(navigator.hardwareConcurrency)
      }
    }
  },
  38869: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      i: () => pD
    });
    var kD = FD(1984),
      sD = FD(4706);

    function UD(DD) {
      var JD;
      return {
        ...sD.c.store,
        yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
      }
    }

    function xD(DD, JD) {
      DD instanceof Promise ? DD.then(JD).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : JD(DD)
    }
    class dD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var JD;
        this.view = DD, null === (JD = this.opened) || void 0 === JD || JD.show(DD)
      }
      resize(DD, JD) {
        var FD;
        this.size = {
          width: DD,
          height: JD
        }, null === (FD = this.opened) || void 0 === FD || FD.resize(DD, JD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class uD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), xD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [JD, FD] of this.cosmetics) DD.setCosmetic(JD, FD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, JD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, JD) {
        var FD;
        this.cosmetics.set(DD, JD), null === (FD = this.opened) || void 0 === FD || FD.setCosmetic(DD, JD)
      }
      setNametag(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setNametag(DD)
      }
      playEmote(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.playEmote(DD)
      }
      setArmour(DD) {
        var JD;
        this.armour = DD, null === (JD = this.opened) || void 0 === JD || JD.setArmour(DD)
      }
      setParked(DD) {
        var JD;
        this.parked = DD, null === (JD = this.opened) || void 0 === JD || JD.setParked(DD)
      }
      setStill(DD) {
        var JD;
        this.still = DD, null === (JD = this.opened) || void 0 === JD || JD.setStill(DD)
      }
      setOrbit(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setZoom(DD)
      }
      async untilDrawn(DD) {
        var JD;
        await this.ready, await (null === (JD = this.opened) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
      }
      drawWaitState() {
        var DD, JD, FD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (JD = (FD = this.opened).drawWaitState) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, JD, FD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD || null === (FD = JD.cantDraw) || void 0 === FD ? void 0 : FD.call(JD)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const pD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(DD) {
        return new dD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new dD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new dD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(DD, JD) {
        return new uD(this.current().openCharacter(DD, JD))
      }
    }
  },
  38865: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD.e,
      g: () => xD,
      j: () => kD.i
    });
    var kD = FD(38869);
    class sD {
      constructor(DD) {
        this.load = DD, this.loaded = null, this.loading = null
      }
      run(DD) {
        return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
          throw this.loading = null, DD
        })), this.loading.then(DD))
      }
    }
    class UD {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(358), FD.e(214), FD.e(106), FD.e(357), FD.e(124), FD.e(311)]).then((() => FD(44802))))), this.characterScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(206), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(319), FD.e(127), FD.e(257), FD.e(164), FD.e(358), FD.e(214), FD.e(106), FD.e(357), FD.e(124), FD.e(213)]).then((() => FD(45759)))))
      }
      openMob(DD) {
        return this.mobScene.run((JD => JD.openMobPreview(DD)))
      }
      openPet(DD) {
        return this.mobScene.run((JD => JD.openPetPreview(DD)))
      }
      openMobLineup(DD) {
        return this.mobScene.run((JD => JD.openMobLineupPreview(DD)))
      }
      openCharacter(DD, JD) {
        return this.characterScene.run((FD => FD.openCharacterPreview(DD, JD)))
      }
    }

    function xD(DD) {
      return kD.i.openMobLineup(DD)
    }
    kD.i.setDefaultHost((() => new UD))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);