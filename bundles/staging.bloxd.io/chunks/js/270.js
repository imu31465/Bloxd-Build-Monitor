export const id = 270;
export const ids = [269, 270];
export const modules = {
  55012: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      CharacterPreview: () => Se
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(5714),
      te = Ne(792),
      le = Ne(4578),
      se = Ne(4885),
      Qe = Ne(38992),
      xe = Ne(5673),
      Re = Ne(4803),
      Le = Ne(1670),
      me = Ne(4883),
      he = Ne(4887),
      ue = Ne(38380),
      He = Ne(1411);

    function Xe(ee, Pe, Ne, Me) {
      let {
        framing: qe,
        owner: ye
      } = Ne;
      try {
        (0, Le.logClientErrorFromEveryPage)(Pe, {
          site: "characterPreview",
          step: ee,
          framing: qe,
          owner: ye,
          client: Qe.f.client(),
          ...null === Me || void 0 === Me ? void 0 : Me()
        })
      } catch (Ye) {
        console.warn("Failed to log the character preview's failure", Ye)
      }
    }
    const de = new Set;
    let Ve = null;
    const Fe = [],
      Se = (0, ye.memo)((0, ye.forwardRef)((function(ee, Pe) {
        let {
          onReady: Ne,
          onDrawn: Me,
          onLateDrawn: Le,
          onSetupFailed: Se,
          owner: Ze = "other",
          framing: je = "player",
          forcedCosmetics: Ke,
          zx: ze,
          emotePlaySeq: We,
          turntableFromYaw: ke = null,
          nametag: De,
          loadingCover: Je = !0,
          loadingOutfit: ve,
          zoom: pe,
          still: Ae = !1,
          AN: ne = !1
        } = ee;
        const Ue = (0, ye.useRef)(null),
          {
            width: we,
            height: Ee
          } = (0, Ye.b)(Ue),
          Te = (0, ye.useRef)({
            width: we,
            height: Ee
          });
        Te.current = {
          width: we,
          height: Ee
        };
        const oe = (0, ye.useRef)(null),
          ge = (0, ye.useRef)({}),
          Ge = (0, ye.useRef)({}),
          [re, Be] = (0, ye.useState)(0),
          Ce = (0, ye.useRef)(0),
          fe = re > 0,
          Ie = (0, ye.useRef)(Ne);
        Ie.current = Ne;
        const ie = (0, ye.useRef)(Me);
        ie.current = Me;
        const Oe = (0, ye.useRef)(Le);
        Oe.current = Le;
        const ce = (0, ye.useRef)(Se);
        ce.current = Se;
        const ae = (0, ye.useRef)(null),
          be = (0, ye.useRef)(!1),
          eP = (0, ye.useRef)(De);
        eP.current = De;
        const PP = (0, ye.useRef)(pe);
        PP.current = pe;
        const NP = (0, ye.useRef)(pe),
          MP = (0, ye.useRef)(0),
          qP = (0, ye.useRef)(!1),
          [yP, YP] = (0, ye.useState)(!0),
          tP = (0, ye.useRef)(!0),
          lP = (0, ye.useCallback)((ee => {
            tP.current = ee, YP(ee)
          }), []),
          sP = Je && yP,
          [QP, xP] = (0, ye.useState)(sP),
          [RP, LP] = (0, ye.useState)(!1);
        QP !== sP && (xP(sP), LP(!sP && Je));
        const mP = (0, ye.useCallback)((() => {
            LP(!1)
          }), []),
          [hP, uP] = (0, ye.useState)(),
          HP = Object.keys(ge.current).length > 0 ? ge.current : null !== ve && void 0 !== ve ? ve : {},
          XP = null !== hP && void 0 !== hP ? hP : (0, he.q)(HP, Ke),
          [dP] = (0, ye.useState)((() => (0, me.f)(Qe.f))),
          VP = (0, ye.useRef)({
            framing: je,
            owner: Ze
          }),
          FP = (0, ye.useCallback)((() => {
            const ee = oe.current,
              Pe = Boolean(ie.current) && !be.current,
              Ne = tP.current;
            if (!ee || !Pe && !Ne || !qP.current) return;
            const Me = {};
            ae.current = Me, queueMicrotask((() => {
              if (ae.current !== Me) return;
              Ne && oe.current === ee && uP((0, he.q)(ge.current, Ge.current));
              const qe = Promise.all(te.p.map((Pe => ee.untilDrawn(Pe)))).then((() => {
                  var Pe;
                  return !(null !== (Pe = ee.cantDraw) && void 0 !== Pe && Pe.call(ee))
                }), (Pe => (console.error("Failed to draw the character preview", Pe), oe.current === ee && ae.current === Me && ee.isReady() && Xe("draw", Pe, VP.current), !1))),
                ye = new Promise((ee => {
                  setTimeout((() => {
                    ee("capped")
                  }), 1e4)
                }));
              Promise.race([qe, ye]).then((ye => {
                if (oe.current !== ee || ae.current !== Me) return;
                Ne && tP.current && lP(!1);
                const Ye = ie.current;
                Pe && !be.current && Ye && (be.current = !0, "capped" === ye ? function(ee, Pe, Ne, Me, qe) {
                  de.has(Ne.owner) || (de.add(Ne.owner), Xe("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Ne, (() => {
                    var Pe;
                    return {
                      ...null === (Pe = ee.drawWaitState) || void 0 === Pe ? void 0 : Pe.call(ee),
                      ...(0, ue.deviceLogFields)()
                    }
                  }))), Me(!1), Pe.then((ee => {
                    ee && qe()
                  }))
                }(ee, qe, VP.current, Ye, (() => {
                  var Pe;
                  oe.current === ee && ae.current === Me && ee.isReady() && (null === (Pe = Oe.current) || void 0 === Pe || Pe.call(Oe))
                })) : Ye(ye))
              }))
            }))
          }), [lP]);
        return (0, ye.useImperativeHandle)(Pe, (() => {
          const ee = (ee, Pe) => {
            var Ne;
            (ge.current[ee] = Pe, null !== Ke && void 0 !== Ke && Ke[ee]) || (null === (Ne = oe.current) || void 0 === Ne || Ne.setCosmetic(ee, Pe), FP())
          };
          return {
            updateCosmetic: ee,
            setAllCosmetics(Pe) {
              for (const Me of te.p) {
                var Ne;
                ee(Me, null !== (Ne = Pe[Me]) && void 0 !== Ne ? Ne : (0, le.b)(Me))
              }
            },
            isReady() {
              var ee, Pe;
              return null !== (ee = null === (Pe = oe.current) || void 0 === Pe ? void 0 : Pe.isReady()) && void 0 !== ee && ee
            },
            resetCamera() {
              var ee;
              null === (ee = oe.current) || void 0 === ee || ee.resetCamera()
            },
            setOrbit(ee) {
              var Pe;
              null === (Pe = oe.current) || void 0 === Pe || Pe.setOrbit(ee)
            },
            turnCamera(ee) {
              var Pe;
              const Ne = se.d[je];
              null === (Pe = oe.current) || void 0 === Pe || Pe.setOrbit({
                ...Ne,
                yaw: Ne.yaw + ee
              })
            },
            async ensureReadyForCapture(ee) {
              var Pe;
              await (null === (Pe = oe.current) || void 0 === Pe ? void 0 : Pe.untilDrawn(ee))
            },
            getDevTools() {
              var ee;
              return null !== (ee = oe.current) && void 0 !== ee && ee.isReady() ? oe.current.dev : null
            },
            hideNametag() {
              var ee;
              return MP.current++, null === (ee = oe.current) || void 0 === ee || ee.setNametag(null), () => {
                var ee, Pe;
                (MP.current--, 0 === MP.current) && (null === (ee = oe.current) || void 0 === ee || ee.setNametag(null !== (Pe = eP.current) && void 0 !== Pe ? Pe : null))
              }
            }
          }
        }), [Ke, je, FP]), (0, ye.useEffect)((() => {
          const ee = xe.c.register(Ze);
          let Pe = !0;
          const Ne = ee => {
            const Ne = oe.current,
              Me = Qe.f.openCharacter(Ue.current, je);
            if (oe.current = Me, Ve = Me, Ne) {
              Ne.close();
              const {
                width: ee,
                height: Pe
              } = Te.current;
              ee > 0 && Pe > 0 && Me.resize(ee, Pe)
            }
            Ge.current = {}, Be(0), ee && lP(!0), Me.ready.then((() => {
              if (Pe && oe.current === Me)
                if (Ce.current++, Be(Ce.current), NP.current = PP.current, ee && Me.resetCamera(), void 0 !== PP.current && Me.setZoom(PP.current), ee)
                  for (const ee of te.p) {
                    var Ne;
                    Me.setCosmetic(ee, null !== (Ne = ge.current[ee]) && void 0 !== Ne ? Ne : (0, le.b)(ee))
                  } else Ie.current()
            })).catch((ee => {
              var Ne;
              (console.error("Failed to set up the character preview", ee), Pe && oe.current === Me) && (lP(!1), Xe("setup", ee, VP.current), null === (Ne = ce.current) || void 0 === Ne || Ne.call(ce))
            }))
          };
          Ne(!1);
          const Me = {
            reopen: () => {
              Ne(!0)
            }
          };
          return Fe.push(Me), () => {
            Pe = !1, ee();
            const Ne = oe.current;
            Ve === Ne && (Ne.resetCamera(), Ve = null), Ne.close(), oe.current = null;
            const qe = Fe.indexOf(Me);
            if (Fe.splice(qe, 1), qe === Fe.length && qe > 0) {
              const ee = Fe[qe - 1];
              queueMicrotask((() => {
                Fe.at(-1) === ee && null === Ve && Qe.f.sharesCharacter() && ee.reopen()
              }))
            }
          }
        }), []), (0, ye.useEffect)((() => {
          oe.current.setStill(Ae)
        }), [Ae]), (0, ye.useEffect)((() => {
          we <= 0 || Ee <= 0 || oe.current.resize(we, Ee)
        }), [we, Ee]), (0, ye.useEffect)((() => {
          const ee = Qe.f.sharesCharacter() && Ve !== oe.current;
          if (!fe || NP.current === pe || ee) return;
          NP.current = pe;
          const Pe = oe.current;
          void 0 === pe ? (Pe.resetCamera(), Pe.setOrbit(se.d[je])) : Pe.setZoom(pe)
        }), [pe, fe, je]), (0, ye.useEffect)((() => {
          if (0 === re) return;
          const ee = Ge.current;
          for (const Pe of te.p) {
            const Ne = null === Ke || void 0 === Ke ? void 0 : Ke[Pe],
              Me = ee[Pe];
            Ne && Ne !== Me ? oe.current.setCosmetic(Pe, Ne) : !Ne && Me && ge.current[Pe] && oe.current.setCosmetic(Pe, ge.current[Pe])
          }
          Ge.current = {
            ...Ke
          }, qP.current = !0, FP()
        }), [Ke, re, FP]), (0, ye.useEffect)((() => {
          fe && oe.current.playEmote(null !== ze && void 0 !== ze ? ze : null)
        }), [ze, We, fe]), (0, ye.useEffect)((() => {
          fe && oe.current.showScene(ne)
        }), [ne, fe]), (0, ye.useEffect)((() => {
          fe && 0 === MP.current && oe.current.setNametag(null !== De && void 0 !== De ? De : null)
        }), [De, fe]), (0, ye.useEffect)((() => {
          if (!RP) return;
          const ee = window.setTimeout(mP, 500);
          return () => {
            window.clearTimeout(ee)
          }
        }), [RP, mP]), (0, ye.useEffect)((() => {
          if (!fe || null === ke || sP) return;
          const ee = oe.current,
            {
              pitch: Pe,
              radius: Ne
            } = se.d[je];
          if (ee.setOrbit({
              yaw: (0, he.p)(ke),
              pitch: Pe,
              radius: Ne
            }), (0, Re.b)()) return () => {
            Ve === ee && ee.resetCamera()
          };
          const Me = performance.now();
          let qe = 0;
          const ye = Ye => {
            oe.current === ee && (ee.setOrbit({
              yaw: ke + (Ye - Me) / 6e3 * 2 * Math.PI,
              pitch: Pe,
              radius: Ne
            }), qe = requestAnimationFrame(ye))
          };
          return qe = requestAnimationFrame(ye), () => {
            cancelAnimationFrame(qe), Ve === ee && ee.resetCamera()
          }
        }), [fe, ke, sP]), (0, He.jsx)("div", {
          className: qe()("CharCustomisationPreview", {
            CharCustomisationPreviewLoading: sP,
            CharCustomisationPreviewJsCanvas: dP
          }),
          ref: Ue,
          children: (sP || RP) && (0, He.jsx)(me.c, {
            framing: je,
            turntableFromYaw: ke,
            zoom: pe,
            outfit: XP,
            leaving: !sP,
            onGone: mP
          })
        })
      })))
  },
  38380: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      deviceLogFields: () => Ye
    });
    var Me = Ne(3149),
      qe = Ne(961);

    function ye(ee) {
      return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? String(ee) : "unknown"
    }

    function Ye() {
      var ee;
      return {
        gpu: null !== (ee = (0, qe.A)()) && void 0 !== ee ? ee : "unknown",
        deviceMemory: ye((0, Me.u)()),
        cores: ye(navigator.hardwareConcurrency)
      }
    }
  },
  39e3: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => Qe
    });
    var Me = Ne(2080),
      qe = Ne(4885),
      ye = Ne(4900);

    function Ye(ee) {
      var Pe;
      return {
        ...qe.d.store,
        yaw: qe.d.store.yaw + (null !== (Pe = Me.e[ee].previewYaw) && void 0 !== Pe ? Pe : 0)
      }
    }

    function te(ee, Pe) {
      ee instanceof Promise ? ee.then(Pe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Pe(ee)
    }
    class le {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, te(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Pe;
        this.view = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.show(ee)
      }
      resize(ee, Pe) {
        var Ne;
        this.size = {
          width: ee,
          height: Pe
        }, null === (Ne = this.opened) || void 0 === Ne || Ne.resize(ee, Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class se {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), te(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Pe, Ne] of this.cosmetics) ee.setCosmetic(Pe, Ne);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.sceneShown && ee.showScene(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Pe) {
        var Ne;
        this.cosmetics.set(ee, Pe), null === (Ne = this.opened) || void 0 === Ne || Ne.setCosmetic(ee, Pe)
      }
      setNametag(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setNametag(ee)
      }
      playEmote(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.playEmote(ee)
      }
      setArmour(ee) {
        var Pe;
        this.armour = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setArmour(ee)
      }
      showScene(ee) {
        var Pe;
        this.sceneShown = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.showScene(ee)
      }
      setParked(ee) {
        var Pe;
        this.parked = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setParked(ee)
      }
      setStill(ee) {
        var Pe;
        this.still = ee, null === (Pe = this.opened) || void 0 === Pe || Pe.setStill(ee)
      }
      setOrbit(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      setZoom(ee) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setZoom(ee)
      }
      async untilDrawn(ee) {
        var Pe;
        await this.ready, await (null === (Pe = this.opened) || void 0 === Pe ? void 0 : Pe.untilDrawn(ee))
      }
      drawWaitState() {
        var ee, Pe, Ne;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ee = null === (Pe = (Ne = this.opened).drawWaitState) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : {}
      }
      cantDraw() {
        var ee, Pe, Ne;
        return null !== (ee = null === (Pe = this.opened) || void 0 === Pe || null === (Ne = Pe.cantDraw) || void 0 === Ne ? void 0 : Ne.call(Pe)) && void 0 !== ee && ee
      }
      resize() {
        for (var ee, Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        this.size = Ne, null === (ee = this.opened) || void 0 === ee || ee.resize(...Ne)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Qe = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new le(this.current().openMob(ee))
      }
      openPet(ee) {
        return new le(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new le(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Pe) {
        return new se(this.current().openCharacter(ee, Pe))
      }
    };
    (0, ye.f)((() => Qe.client()))
  },
  38992: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me.d,
      e: () => Ye,
      f: () => Me.f
    });
    var Me = Ne(39e3);
    class qe {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class ye {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(178), Ne.e(169), Ne.e(365), Ne.e(363), Ne.e(109), Ne.e(364), Ne.e(127), Ne.e(177)]).then((() => Ne(44603))))), this.characterScene = new qe((() => Promise.all([Ne.e(104), Ne.e(139), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(219), Ne.e(366), Ne.e(341), Ne.e(340), Ne.e(110), Ne.e(260), Ne.e(296), Ne.e(137), Ne.e(227), Ne.e(328), Ne.e(132), Ne.e(178), Ne.e(169), Ne.e(365), Ne.e(363), Ne.e(109), Ne.e(364), Ne.e(127), Ne.e(226)]).then((() => Ne(45513)))))
      }
      openMob(ee) {
        return this.mobScene.run((Pe => Pe.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Pe => Pe.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Pe => Pe.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Pe) {
        return this.characterScene.run((Ne => Ne.openCharacterPreview(ee, Pe)))
      }
    }

    function Ye(ee) {
      return Me.f.openMobLineup(ee)
    }
    Me.f.setDefaultHost((() => new ye))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);