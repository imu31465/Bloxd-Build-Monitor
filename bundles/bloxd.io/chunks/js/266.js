export const id = 266;
export const ids = [265, 266];
export const modules = {
  55341: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      CharacterPreview: () => Aw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(5645),
      pw = Uw(824),
      ow = Uw(4619),
      Lw = Uw(4905),
      Kw = Uw(38831),
      tw = Uw(5600),
      ew = Uw(4822),
      Qw = Uw(1647),
      hw = Uw(4898),
      Ew = Uw(4912),
      Zw = Uw(37991),
      gw = Uw(1428);

    function Ww(ww, Pw, Uw, Fw) {
      let {
        framing: Dw,
        owner: uw
      } = Uw;
      try {
        (0, Qw.logClientErrorFromEveryPage)(Pw, {
          site: "characterPreview",
          step: ww,
          framing: Dw,
          owner: uw,
          client: Kw.e.client(),
          ...null === Fw || void 0 === Fw ? void 0 : Fw()
        })
      } catch (jw) {
        console.warn("Failed to log the character preview's failure", jw)
      }
    }
    const nw = new Set;
    let sw = null;
    const aw = [],
      Aw = (0, uw.memo)((0, uw.forwardRef)((function(ww, Pw) {
        let {
          onReady: Uw,
          onDrawn: Fw,
          onLateDrawn: Qw,
          onSetupFailed: Aw,
          owner: lw = "other",
          framing: dw = "player",
          forcedCosmetics: Hw,
          Sp: qw,
          emotePlaySeq: Mw,
          turntableFromYaw: mw = null,
          nametag: fw,
          loadingCover: Bw = !0,
          loadingOutfit: zw,
          zoom: Yw,
          still: Sw = !1
        } = ww;
        const iw = (0, uw.useRef)(null),
          {
            width: kw,
            height: xw
          } = (0, jw.b)(iw),
          Gw = (0, uw.useRef)({
            width: kw,
            height: xw
          });
        Gw.current = {
          width: kw,
          height: xw
        };
        const vw = (0, uw.useRef)(null),
          Cw = (0, uw.useRef)({}),
          yw = (0, uw.useRef)({}),
          [Rw, Ow] = (0, uw.useState)(0),
          Tw = (0, uw.useRef)(0),
          Jw = Rw > 0,
          Vw = (0, uw.useRef)(Uw);
        Vw.current = Uw;
        const rw = (0, uw.useRef)(Fw);
        rw.current = Fw;
        const Iw = (0, uw.useRef)(Qw);
        Iw.current = Qw;
        const Xw = (0, uw.useRef)(Aw);
        Xw.current = Aw;
        const Nw = (0, uw.useRef)(null),
          bw = (0, uw.useRef)(!1),
          wP = (0, uw.useRef)(fw);
        wP.current = fw;
        const PP = (0, uw.useRef)(Yw);
        PP.current = Yw;
        const UP = (0, uw.useRef)(Yw),
          FP = (0, uw.useRef)(0),
          DP = (0, uw.useRef)(!1),
          [uP, jP] = (0, uw.useState)(!0),
          pP = (0, uw.useRef)(!0),
          oP = (0, uw.useCallback)((ww => {
            pP.current = ww, jP(ww)
          }), []),
          LP = Bw && uP,
          [KP, tP] = (0, uw.useState)(LP),
          [eP, QP] = (0, uw.useState)(!1);
        KP !== LP && (tP(LP), QP(!LP && Bw));
        const hP = (0, uw.useCallback)((() => {
            QP(!1)
          }), []),
          [EP, ZP] = (0, uw.useState)(),
          gP = Object.keys(Cw.current).length > 0 ? Cw.current : null !== zw && void 0 !== zw ? zw : {},
          WP = null !== EP && void 0 !== EP ? EP : (0, Ew.o)(gP, Hw),
          [nP] = (0, uw.useState)((() => (0, hw.h)(Kw.e))),
          sP = (0, uw.useRef)({
            framing: dw,
            owner: lw
          }),
          aP = (0, uw.useCallback)((() => {
            const ww = vw.current,
              Pw = Boolean(rw.current) && !bw.current,
              Uw = pP.current;
            if (!ww || !Pw && !Uw || !DP.current) return;
            const Fw = {};
            Nw.current = Fw, queueMicrotask((() => {
              if (Nw.current !== Fw) return;
              Uw && vw.current === ww && ZP((0, Ew.o)(Cw.current, yw.current));
              const Dw = Promise.all(pw.o.map((Pw => ww.untilDrawn(Pw)))).then((() => {
                  var Pw;
                  return !(null !== (Pw = ww.cantDraw) && void 0 !== Pw && Pw.call(ww))
                }), (Pw => (console.error("Failed to draw the character preview", Pw), vw.current === ww && Nw.current === Fw && ww.isReady() && Ww("draw", Pw, sP.current), !1))),
                uw = new Promise((ww => {
                  setTimeout((() => {
                    ww("capped")
                  }), 1e4)
                }));
              Promise.race([Dw, uw]).then((uw => {
                if (vw.current !== ww || Nw.current !== Fw) return;
                Uw && pP.current && oP(!1);
                const jw = rw.current;
                Pw && !bw.current && jw && (bw.current = !0, "capped" === uw ? function(ww, Pw, Uw, Fw, Dw) {
                  nw.has(Uw.owner) || (nw.add(Uw.owner), Ww("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Uw, (() => {
                    var Pw;
                    return {
                      ...null === (Pw = ww.drawWaitState) || void 0 === Pw ? void 0 : Pw.call(ww),
                      ...(0, Zw.deviceLogFields)()
                    }
                  }))), Fw(!1), Pw.then((ww => {
                    ww && Dw()
                  }))
                }(ww, Dw, sP.current, jw, (() => {
                  var Pw;
                  vw.current === ww && Nw.current === Fw && ww.isReady() && (null === (Pw = Iw.current) || void 0 === Pw || Pw.call(Iw))
                })) : jw(uw))
              }))
            }))
          }), [oP]);
        return (0, uw.useImperativeHandle)(Pw, (() => {
          const ww = (ww, Pw) => {
            var Uw;
            (Cw.current[ww] = Pw, null !== Hw && void 0 !== Hw && Hw[ww]) || (null === (Uw = vw.current) || void 0 === Uw || Uw.setCosmetic(ww, Pw), aP())
          };
          return {
            updateCosmetic: ww,
            setAllCosmetics(Pw) {
              for (const Fw of pw.o) {
                var Uw;
                ww(Fw, null !== (Uw = Pw[Fw]) && void 0 !== Uw ? Uw : (0, ow.e)(Fw))
              }
            },
            isReady() {
              var ww, Pw;
              return null !== (ww = null === (Pw = vw.current) || void 0 === Pw ? void 0 : Pw.isReady()) && void 0 !== ww && ww
            },
            resetCamera() {
              var ww;
              null === (ww = vw.current) || void 0 === ww || ww.resetCamera()
            },
            setOrbit(ww) {
              var Pw;
              null === (Pw = vw.current) || void 0 === Pw || Pw.setOrbit(ww)
            },
            turnCamera(ww) {
              var Pw;
              const Uw = Lw.c[dw];
              null === (Pw = vw.current) || void 0 === Pw || Pw.setOrbit({
                ...Uw,
                yaw: Uw.yaw + ww
              })
            },
            async ensureReadyForCapture(ww) {
              var Pw;
              await (null === (Pw = vw.current) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
            },
            getDevTools() {
              var ww;
              return null !== (ww = vw.current) && void 0 !== ww && ww.isReady() ? vw.current.dev : null
            },
            hideNametag() {
              var ww;
              return FP.current++, null === (ww = vw.current) || void 0 === ww || ww.setNametag(null), () => {
                var ww, Pw;
                (FP.current--, 0 === FP.current) && (null === (ww = vw.current) || void 0 === ww || ww.setNametag(null !== (Pw = wP.current) && void 0 !== Pw ? Pw : null))
              }
            }
          }
        }), [Hw, dw, aP]), (0, uw.useEffect)((() => {
          const ww = tw.b.register(lw);
          let Pw = !0;
          const Uw = ww => {
            const Uw = vw.current,
              Fw = Kw.e.openCharacter(iw.current, dw);
            if (vw.current = Fw, sw = Fw, Uw) {
              Uw.close();
              const {
                width: ww,
                height: Pw
              } = Gw.current;
              ww > 0 && Pw > 0 && Fw.resize(ww, Pw)
            }
            yw.current = {}, Ow(0), ww && oP(!0), Fw.ready.then((() => {
              if (Pw && vw.current === Fw)
                if (Tw.current++, Ow(Tw.current), UP.current = PP.current, ww && Fw.resetCamera(), void 0 !== PP.current && Fw.setZoom(PP.current), ww)
                  for (const ww of pw.o) {
                    var Uw;
                    Fw.setCosmetic(ww, null !== (Uw = Cw.current[ww]) && void 0 !== Uw ? Uw : (0, ow.e)(ww))
                  } else Vw.current()
            })).catch((ww => {
              var Uw;
              (console.error("Failed to set up the character preview", ww), Pw && vw.current === Fw) && (oP(!1), Ww("setup", ww, sP.current), null === (Uw = Xw.current) || void 0 === Uw || Uw.call(Xw))
            }))
          };
          Uw(!1);
          const Fw = {
            reopen: () => {
              Uw(!0)
            }
          };
          return aw.push(Fw), () => {
            Pw = !1, ww();
            const Uw = vw.current;
            sw === Uw && (Uw.resetCamera(), sw = null), Uw.close(), vw.current = null;
            const Dw = aw.indexOf(Fw);
            if (aw.splice(Dw, 1), Dw === aw.length && Dw > 0) {
              const ww = aw[Dw - 1];
              queueMicrotask((() => {
                aw.at(-1) === ww && null === sw && Kw.e.sharesCharacter() && ww.reopen()
              }))
            }
          }
        }), []), (0, uw.useEffect)((() => {
          vw.current.setStill(Sw)
        }), [Sw]), (0, uw.useEffect)((() => {
          kw <= 0 || xw <= 0 || vw.current.resize(kw, xw)
        }), [kw, xw]), (0, uw.useEffect)((() => {
          const ww = Kw.e.sharesCharacter() && sw !== vw.current;
          if (!Jw || UP.current === Yw || ww) return;
          UP.current = Yw;
          const Pw = vw.current;
          void 0 === Yw ? (Pw.resetCamera(), Pw.setOrbit(Lw.c[dw])) : Pw.setZoom(Yw)
        }), [Yw, Jw, dw]), (0, uw.useEffect)((() => {
          if (0 === Rw) return;
          const ww = yw.current;
          for (const Pw of pw.o) {
            const Uw = null === Hw || void 0 === Hw ? void 0 : Hw[Pw],
              Fw = ww[Pw];
            Uw && Uw !== Fw ? vw.current.setCosmetic(Pw, Uw) : !Uw && Fw && Cw.current[Pw] && vw.current.setCosmetic(Pw, Cw.current[Pw])
          }
          yw.current = {
            ...Hw
          }, DP.current = !0, aP()
        }), [Hw, Rw, aP]), (0, uw.useEffect)((() => {
          Jw && vw.current.playEmote(null !== qw && void 0 !== qw ? qw : null)
        }), [qw, Mw, Jw]), (0, uw.useEffect)((() => {
          Jw && 0 === FP.current && vw.current.setNametag(null !== fw && void 0 !== fw ? fw : null)
        }), [fw, Jw]), (0, uw.useEffect)((() => {
          if (!eP) return;
          const ww = window.setTimeout(hP, 500);
          return () => {
            window.clearTimeout(ww)
          }
        }), [eP, hP]), (0, uw.useEffect)((() => {
          if (!Jw || null === mw || LP) return;
          const ww = vw.current,
            {
              pitch: Pw,
              radius: Uw
            } = Lw.c[dw];
          if (ww.setOrbit({
              yaw: (0, Ew.l)(mw),
              pitch: Pw,
              radius: Uw
            }), (0, ew.d)()) return () => {
            sw === ww && ww.resetCamera()
          };
          const Fw = performance.now();
          let Dw = 0;
          const uw = jw => {
            vw.current === ww && (ww.setOrbit({
              yaw: mw + (jw - Fw) / 6e3 * 2 * Math.PI,
              pitch: Pw,
              radius: Uw
            }), Dw = requestAnimationFrame(uw))
          };
          return Dw = requestAnimationFrame(uw), () => {
            cancelAnimationFrame(Dw), sw === ww && ww.resetCamera()
          }
        }), [Jw, mw, LP]), (0, gw.jsx)("div", {
          className: Dw()("CharCustomisationPreview", {
            CharCustomisationPreviewLoading: LP,
            CharCustomisationPreviewJsCanvas: nP
          }),
          ref: iw,
          children: (LP || eP) && (0, gw.jsx)(hw.g, {
            framing: dw,
            turntableFromYaw: mw,
            zoom: Yw,
            outfit: WP,
            leaving: !LP,
            onGone: hP
          })
        })
      })))
  },
  37991: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      deviceLogFields: () => jw
    });
    var Fw = Uw(3135),
      Dw = Uw(997);

    function uw(ww) {
      return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? String(ww) : "unknown"
    }

    function jw() {
      var ww;
      return {
        gpu: null !== (ww = (0, Dw.v)()) && void 0 !== ww ? ww : "unknown",
        deviceMemory: uw((0, Fw.o)()),
        cores: uw(navigator.hardwareConcurrency)
      }
    }
  },
  38838: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => Kw
    });
    var Fw = Uw(2069),
      Dw = Uw(4905),
      uw = Uw(4920);

    function jw(ww) {
      var Pw;
      return {
        ...Dw.c.store,
        yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
      }
    }

    function pw(ww, Pw) {
      ww instanceof Promise ? ww.then(Pw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : Pw(ww)
    }
    class ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var Pw;
        this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
      }
      resize(ww, Pw) {
        var Uw;
        this.size = {
          width: ww,
          height: Pw
        }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Lw {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, Pw) {
        var Uw;
        this.cosmetics.set(ww, Pw), null === (Uw = this.opened) || void 0 === Uw || Uw.setCosmetic(ww, Pw)
      }
      setNametag(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setNametag(ww)
      }
      playEmote(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.playEmote(ww)
      }
      setArmour(ww) {
        var Pw;
        this.armour = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setArmour(ww)
      }
      setParked(ww) {
        var Pw;
        this.parked = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setParked(ww)
      }
      setStill(ww) {
        var Pw;
        this.still = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setStill(ww)
      }
      setOrbit(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var Pw;
        await this.ready, await (null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
      }
      drawWaitState() {
        var ww, Pw, Uw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (Pw = (Uw = this.opened).drawWaitState) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, Pw, Uw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw || null === (Uw = Pw.cantDraw) || void 0 === Uw ? void 0 : Uw.call(Pw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        this.size = Uw, null === (ww = this.opened) || void 0 === ww || ww.resize(...Uw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Kw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ww) {
        return new ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ww, Pw) {
        return new Lw(this.current().openCharacter(ww, Pw))
      }
    };
    (0, uw.e)((() => Kw.client()))
  },
  38831: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw.e,
      d: () => jw,
      e: () => Fw.f
    });
    var Fw = Uw(38838);
    class Dw {
      constructor(ww) {
        this.load = ww, this.loaded = null, this.loading = null
      }
      run(ww) {
        return null !== this.loaded ? ww(this.loaded) : (this.loading ??= this.load().then((ww => (this.loaded = ww, ww)), (ww => {
          throw this.loading = null, ww
        })), this.loading.then(ww))
      }
    }
    class uw {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(364), Uw.e(220), Uw.e(109), Uw.e(363), Uw.e(127), Uw.e(317)]).then((() => Uw(44683))))), this.characterScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(211), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(292), Uw.e(135), Uw.e(325), Uw.e(130), Uw.e(259), Uw.e(167), Uw.e(364), Uw.e(220), Uw.e(109), Uw.e(363), Uw.e(127), Uw.e(219)]).then((() => Uw(45661)))))
      }
      openMob(ww) {
        return this.mobScene.run((Pw => Pw.openMobPreview(ww)))
      }
      openPet(ww) {
        return this.mobScene.run((Pw => Pw.openPetPreview(ww)))
      }
      openMobLineup(ww) {
        return this.mobScene.run((Pw => Pw.openMobLineupPreview(ww)))
      }
      openCharacter(ww, Pw) {
        return this.characterScene.run((Uw => Uw.openCharacterPreview(ww, Pw)))
      }
    }

    function jw(ww) {
      return Fw.f.openMobLineup(ww)
    }
    Fw.f.setDefaultHost((() => new uw))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);