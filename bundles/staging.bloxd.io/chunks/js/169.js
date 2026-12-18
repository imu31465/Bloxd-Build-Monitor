export const id = 169;
export const ids = [169, 278];
export const modules = {
  42018: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue,
      d: () => je
    });
    Ne(38858);
    var Me = Ne(64),
      qe = Ne(1966),
      ye = Ne(2640),
      Ye = Ne(2705),
      te = Ne(23),
      le = Ne(4262),
      se = Ne(42023),
      Qe = Ne(42028),
      xe = Ne(38843),
      Re = Ne(38853),
      Le = Ne(38871),
      me = Ne(38867);
    var he = Ne(1411);
    const ue = (0, Me.memo)((function() {
      var ee;
      const {
        isTouchScreen: Pe,
        clientEscMenuOptions: Ne,
        scriptedCameraFacing: ye,
        crosshairShownOverride: ue,
        crosshairGameView: Xe
      } = (0, te.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), de = (0, le.j)("gunshotOrigin"), Ve = (0, Me.useRef)(null), Fe = (0, Me.useRef)(!1), [Se, Ze] = (0, Me.useState)(He);
      (0, qe.i)("cameraZoomSet", Ze), (0, Me.useEffect)((() => {
        Ze(He())
      }), []);
      const Ke = (0, Ye.m)("heldItemAim"),
        ze = (0, Le.l)(),
        We = (0, le.j)("_spectatorHud"),
        De = null !== (ee = null === We || void 0 === We ? void 0 : We.watchingId) && void 0 !== ee ? ee : null,
        Je = !0 === (null === We || void 0 === We ? void 0 : We.close),
        ve = null === We || void 0 === We ? void 0 : We.viewedCrosshair,
        pe = null === We || void 0 === We ? void 0 : We.holdsGun,
        Ae = (0, Me.useMemo)((() => function(ee, Pe) {
          if (null === ee || void 0 === ee || null === ee.watchingId || !ee.close) return null;
          const Ne = void 0 === ee.viewedCrosshair ? null : (0, me.e)(ee.viewedCrosshair);
          return {
            settings: null !== Ne && void 0 !== Ne ? Ne : Pe,
            gun: !0 === ee.holdsGun
          }
        }({
          watchingId: De,
          close: Je,
          viewedCrosshair: ve,
          holdsGun: pe
        }, ze)), [De, Je, ve, pe, ze]),
        ne = null === Ae ? Ke.gun : Ae.gun,
        Ue = null === Ae ? ze : Ae.settings,
        we = (0, Me.useRef)(Ue);
      we.current = Ue;
      const Ee = (0, Me.useRef)(!0);
      Ee.current = null === Ae;
      const [Te, oe] = (0, Me.useState)(!1);
      (0, Me.useEffect)((() => (0, Qe.e)("crosshairAccuracy", je)), []), (0, qe.i)("mouseState", (ee => {
        var Pe;
        let {
          isDown: Ne
        } = ee;
        const Me = Ne && Ee.current;
        Fe.current = Me, null === (Pe = Ve.current) || void 0 === Pe || Pe.call(Ve, Me), "shapes" === we.current.style && oe(Me)
      }));
      const ge = (0, xe.g)(Pe, Ne.touchActionButtons),
        Ge = (0, se.e)(Xe, ue);
      if (null !== Ae) {
        if (!1 === Ge) return null
      } else {
        if (!(null !== Ge && void 0 !== Ge ? Ge : (0, se.j)(Ke, Se > 1, ge, de))) return null;
        if ("movement" === ye || "cursor" === ye) return null
      }
      return (0, he.jsxs)(he.Fragment, {
        children: [ne && (0, he.jsx)(ke, {
          custom: Ue.forGuns && "shapes" === Ue.style ? Ue : null,
          touch: Pe,
          watched: null !== Ae
        }), !ne && (0, he.jsx)(Re.c, {
          settings: Ue,
          touch: Pe,
          pressRef: Ve,
          pressed: "shapes" === Ue.style ? Te : Fe.current
        })]
      })
    }));

    function He() {
      return ye.gameBridge.lookup("cameraZoom", null)
    }
    const Xe = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      de = {
        current: null
      },
      Ve = {
        current: null
      };
    let Fe = 0,
      Se = 0,
      Ze = !1;

    function je(ee) {
      Se = ee, Xe[0].current || de.current || Ve.current ? We(Ke()) : Fe = ee
    }

    function Ke() {
      return Ze ? 0 : Se
    }

    function ze(ee) {
      return ((0, se.h)(ee) - (0, se.h)(0)) * window.innerHeight / 100
    }

    function We(ee) {
      var Pe;
      if (null === (Pe = Ve.current) || void 0 === Pe || Pe.call(Ve, ze(ee)), Xe[0].current) {
        const Pe = `${(0,se.h)(ee)}vh`;
        Xe[0].current.style.transform = `translateX(calc(0px - ${Pe}))`, Xe[1].current.style.transform = `translateX(calc(0px + ${Pe}))`, Xe[2].current.style.transform = `translateY(calc(0px - ${Pe}))`, Xe[3].current.style.transform = `translateY(calc(0px + ${Pe}))`
      }
      de.current && (de.current.style.filter = `blur(${Math.round(ee/10)}px)`)
    }

    function ke(ee) {
      let {
        custom: Pe,
        touch: Ne,
        watched: ye
      } = ee;
      const Ye = (0, qe.k)("aimingOverlay", "none"),
        te = "1.2vh",
        le = "0.3vh";
      (0, Me.useEffect)((() => {
        Fe && !Ze && We(Fe)
      }), []);
      const se = (0, Me.useRef)(null !== Pe),
        Qe = (0, Me.useRef)(!1);
      return (0, Me.useLayoutEffect)((() => {
        var ee;
        (Ze = ye, Pe) ? null === (ee = Ve.current) || void 0 === ee || ee.call(Ve, ze(Ke())): (se.current || ye || Qe.current) && We(Ke());
        se.current = null !== Pe, Qe.current = ye
      }), [Pe, ye]), (0, Me.useLayoutEffect)((() => () => {
        Ze = !1
      }), []), (0, he.jsxs)(he.Fragment, {
        children: ["sniper" === Ye && (0, he.jsxs)("div", {
          ref: de,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, he.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, he.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, he.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, he.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, he.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Ye ? 0 : 1
          },
          children: [Pe && (0, he.jsx)(Re.c, {
            settings: Pe,
            touch: Ne,
            spreadRef: Ve
          }), !Pe && (0, he.jsxs)(he.Fragment, {
            children: [(0, he.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: te,
                height: le,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Xe[0]
            }), (0, he.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: te,
                height: le,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Xe[1]
            }), (0, he.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: le,
                height: te,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Xe[2]
            }), (0, he.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: le,
                height: te,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Xe[3]
            })]
          })]
        })]
      })
    }
  },
  42023: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne, Me) {
      return !(Ne && !ee.aimable) && (!Pe || ee.gun && "head" !== Me)
    }

    function qe(ee) {
      return Math.max(.1 * ee, 1)
    }

    function ye(ee, Pe) {
      return !ee && Pe
    }
    Ne.d(Pe, {
      e: () => ye,
      h: () => qe,
      j: () => Me
    })
  },
  42028: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => Ye
    });
    let Me = null;
    const qe = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      ye = {
        crosshairAccuracy: ee => {
          const Pe = qe.crosshairAccuracy.at(-1);
          Pe ? Pe.hook(ee) : Me = ee
        },
        turnDamageIndicators: ee => {
          var Pe;
          null === (Pe = qe.turnDamageIndicators.at(-1)) || void 0 === Pe || Pe.hook(ee)
        },
        turnSoundCues: ee => {
          var Pe;
          null === (Pe = qe.turnSoundCues.at(-1)) || void 0 === Pe || Pe.hook(ee)
        }
      };

    function Ye(ee, Pe) {
      const Ne = {
          hook: Pe
        },
        Ye = qe[ee];
      if (Ye.push(Ne), "crosshairAccuracy" === ee && null !== Me) {
        const ee = Me;
        Me = null, ye.crosshairAccuracy(ee)
      }
      return () => {
        const ee = Ye.indexOf(Ne); - 1 !== ee && Ye.splice(ee, 1)
      }
    }

    function te() {
      return ye
    }
  },
  12838: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Pe * ee.length))]
    }

    function qe(ee) {
      return ee.toFixed(1)
    }
    Ne.d(Pe, {
      d: () => qe,
      h: () => Me
    })
  },
  38488: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(3377);

    function qe(ee) {
      return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
    }
  },
  38478: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      soundManager: () => ke,
      soundVolumes: () => Ke
    });
    var Me = Ne(13351),
      qe = Ne(923),
      ye = Ne(7918),
      Ye = Ne(13347),
      te = Ne(38486),
      le = Ne(38541),
      se = Ne(38488),
      Qe = Ne(468),
      xe = Ne.n(Qe),
      Re = Ne(3377),
      Le = Ne(38536),
      me = Ne(29),
      he = Ne(23),
      ue = Ne(38493),
      He = Ne(38495),
      Xe = Ne(38500),
      de = Ne(38505),
      Ve = Ne(38507),
      Fe = Ne(38517),
      Se = Ne(38526),
      Ze = Ne(38529);
    const je = new Set(["note"]),
      Ke = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ze = {
      stop: () => ze,
      fade: () => ze,
      rate: () => ze,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ze,
      setPannerAttr: () => ze,
      setPosition: () => ze,
      setMuffle: () => ze
    };
    class We {
      constructor(ee, Pe) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new le.g, this._volumeMultiplier.setMultiplierType("globalVolume", Pe), this._howl = (0, te.countDecodesAs)(new ye.Howl({
          src: [...(0, Me.q)(ee).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pe = this._howl.play(Ye.d);
        ee && this._howl.loop(!0, Pe);
        let Ne = 1;
        (0, Ye.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pe);
        const Me = {
          stop: () => {
            var ee;
            return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Pe), Me
          },
          fade: (ee, Ne, qe) => {
            var ye;
            return null === (ye = this.liveHowl()) || void 0 === ye || ye.fade(ee, Ne, qe, Pe), Me
          },
          rate: ee => {
            var Ne;
            return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.rate(ee, Pe), Me
          },
          stopsAtOnce: () => this._howl.playing(Pe) && !this._howl._playLock,
          isAlive: () => {
            const ee = this._howl._soundById(Pe);
            return !this._loadFailed && !!ee && !ee._ended
          },
          getDurationMs: () => this._howl._soundById(Pe) ? 1e3 * this._howl.duration(Pe) / this._howl.rate(Pe) : 0,
          getVolume: () => Ne * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Ne,
          setRelativeVolume: ee => {
            if (ee > 1) throw new Error("Volume should be <= 1");
            Ne = he.d.get("soundOnFromAd") ? ee : 0;
            const qe = this.liveHowl();
            return qe && (0, Ye.f)(qe, Math.min(1, Ne * this._volumeMultiplier.getTotalMultipliedVal()), Pe), Me
          },
          setPannerAttr: ee => {
            let {
              coneInnerAngle: Ne,
              coneOuterAngle: qe = 360,
              coneOuterGain: ye,
              distanceModel: Ye,
              maxDistance: te,
              panningModel: le,
              refDistance: se,
              rolloffFactor: Qe
            } = ee;
            return this._setPannerAttr({
              id: Pe,
              coneInnerAngle: Ne,
              coneOuterAngle: qe,
              coneOuterGain: ye,
              distanceModel: Ye,
              maxDistance: te,
              panningModel: le,
              refDistance: se,
              rolloffFactor: Qe
            }), Me
          },
          setPosition: ee => {
            var Ne;
            return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.pos(ee[2], ee[1], ee[0], Pe), Me
          },
          setMuffle: ee => {
            const Ne = this.liveHowl();
            return Ne && (0, Ze.c)(Ne, Pe, ee), Me
          }
        };
        return Me
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ye.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ee) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
      }
      _setPannerAttr(ee) {
        let {
          id: Pe,
          coneInnerAngle: Ne = 360,
          coneOuterAngle: Me = 360,
          coneOuterGain: qe = 0,
          distanceModel: ye = "inverse",
          maxDistance: Ye = 1e3,
          panningModel: te = "HRTF",
          refDistance: le = Le.f,
          rolloffFactor: se = 1
        } = ee;
        const Qe = this.liveHowl();
        if (null === Qe) return;
        Qe.pannerAttr({
          coneOuterAngle: Me
        }, Pe);
        const xe = {
          coneInnerAngle: Ne,
          coneOuterAngle: Me,
          coneOuterGain: qe,
          distanceModel: ye,
          maxDistance: Ye,
          panningModel: te,
          refDistance: le,
          rolloffFactor: se
        };
        Qe.pannerAttr(xe, Pe)
      }
    }
    const ke = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ue.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, me.l.subscribe("appManagerUpdated|soundVolume", (ee => {
          const Pe = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Ne of Pe) Ne.setGlobalVolume(ee)
        }))
      }
      play(ee, Pe) {
        var Ne;
        let ye, Ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ne = (0, Re.g)()) || void 0 === Ne ? void 0 : Ne.Ip,
          te = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Le.d,
          le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Le.f,
          Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var me;
        (0, Re.g)() ? ye = !!Array.isArray(Ye) || (0, se.d)(Ye) !== (null === (me = (0, Re.g)()) || void 0 === me ? void 0 : me.Ip): ye = !1;
        const he = (0, Me.i)(ee),
          He = this.loadSound(ye ? this.spatialSounds : this.stereoSounds, ee);
        if (!ye) {
          const ee = He.play(Qe);
          return ee.setRelativeVolume(Pe), ee
        }
        const Xe = (0, Re.g)(),
          de = Array.isArray(Ye) ? Ye : Xe.pW.oV(Ye),
          Ve = Xe.pW.oV(Xe.Ip);
        if (!de || xe().sqrDist(de, Ve) > te * te) return ze;
        let Fe;
        if (!Qe) {
          if (!this.spatialVoices.admit({
              group: je.has(he) ? null : (0, ue.j)(ee),
              loudness: (0, ue.h)(Pe, xe().sl(de, Ve), le),
              startMs: performance.now(),
              getDurationMs: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.getDurationMs()) && void 0 !== ee ? ee : 0
              },
              isAlive: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.isAlive()) && void 0 !== ee && ee
              },
              canStop: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.stopsAtOnce()) && void 0 !== ee && ee
              },
              stop: () => {
                var ee;
                null === (ee = Fe) || void 0 === ee || ee.stop()
              }
            })) return ze
        }
        return Fe = He.play(Qe), Fe.setRelativeVolume(Pe), Fe.setPannerAttr({
          refDistance: le
        }), Fe.setPosition([de[0], de[1] + qe.d.jL * qe.d.playerEyeToHeightRatio, de[2]]), !Qe && (0, Se.f)() && (0, Se.e)(he, ee, de[0] - Ve[0], de[2] - Ve[2]), Fe
      }
      preload(ee) {
        const Pe = (0, Me.k)(ee) ? [ee] : (0, Me.s)(ee);
        if (0 === Pe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
        for (const Ne of Pe) this.loadSound(this.stereoSounds, Ne)
      }
      preloadAtIdle(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de.f;
        const Ne = ee.filter((ee => !this.idlePreloads.has(ee)));
        for (const qe of Ne) this.idlePreloads.add(qe);
        const Me = this.idlePreloadGeneration;
        (0, Xe.b)(Ne, {
          ...Pe,
          fN: () => Me !== this.idlePreloadGeneration,
          fetchFile: ee => {
            this.idlePreloads.delete(ee);
            try {
              return this.preload(ee), Promise.resolve()
            } catch (Pe) {
              return Promise.reject(Pe)
            }
          }
        })
      }
      loadSound(ee, Pe) {
        const Ne = ee[Pe];
        if (Ne) return Ne;
        const qe = this.makeSound(ee, Pe);
        for (const Ye of null !== (ye = (0, Me.n)(Pe)) && void 0 !== ye ? ye : []) {
          var ye;
          ee[Ye] || this.makeSound(ee, Ye)
        }
        return qe
      }
      makeSound(ee, Pe) {
        (0, Ve.b)(Pe);
        const Ne = new We(Pe, he.d.get("soundVolume"));
        return ee[Pe] = Ne, Ne
      }
      freeSoundsAfterGame() {
        (0, Fe.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ee of [this.stereoSounds, this.spatialSounds])
          for (const [Pe, Ne] of Object.entries(ee)) !He.b.has((0, Me.i)(Pe)) && Ne.loaded() && (Ne.unloadOnceIdle(), delete ee[Pe])
      }
    }
  },
  42137: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      var Ne, Me, qe, ye, Ye, te, le, se;
      return ee.name === Pe.name && ((null === (Ne = ee.attributes) || void 0 === Ne || null === (Me = Ne.customAttributes) || void 0 === Me ? void 0 : Me.stackKey) === (null === (qe = Pe.attributes) || void 0 === qe || null === (ye = qe.customAttributes) || void 0 === ye ? void 0 : ye.stackKey) && (!0 !== (null === (Ye = ee.attributes) || void 0 === Ye || null === (te = Ye.customAttributes) || void 0 === te ? void 0 : te.unstackable) && !0 !== (null === (le = Pe.attributes) || void 0 === le || null === (se = le.customAttributes) || void 0 === se ? void 0 : se.unstackable)))
    }
    Ne.d(Pe, {
      c: () => Me
    })
  },
  42311: (ee, Pe, Ne) => {
    function Me(ee) {
      return ee.includes("Leaf Bed")
    }

    function qe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Me(ee)
    }

    function ye(ee) {
      return ee.includes(" Strongbed")
    }

    function Ye(ee) {
      return Me(ee) || qe(ee) || ye(ee)
    }
    Ne.d(Pe, {
      c: () => Ye,
      f: () => Me,
      g: () => ye,
      h: () => qe
    })
  },
  42305: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(42311),
      qe = Ne(9736);
    let ye = null;

    function Ye() {
      if (null !== ye) return ye;
      const ee = [],
        Pe = [],
        Ne = [],
        Ye = [];
      for (const ye of Object.keys(qe.j))(0, Me.f)(ye) ? ee.push(ye) : (0, Me.h)(ye) && Pe.push(ye), (0, Me.g)(ye) && Ne.push(ye), (ye.includes(" Bed Head") || ye.includes(" Strongbed Head")) && Ye.push(ye);
      return ye = {
        leafBeds: ee,
        woolBeds: Pe,
        strongBeds: Ne,
        beds: [...ee, ...Pe, ...Ne],
        bedHeads: Ye
      }, ye
    }
    const te = {
      get leafBeds() {
        return Ye().leafBeds
      },
      get woolBeds() {
        return Ye().woolBeds
      },
      get strongBeds() {
        return Ye().strongBeds
      },
      get beds() {
        return Ye().beds
      },
      get bedHeads() {
        return Ye().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9560: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      e: () => qe,
      f: () => le,
      i: () => ye,
      j: () => se,
      n: () => Me,
      p: () => te
    });
    let Me = function(ee) {
        return ee[ee.DEFAULT = 0] = "DEFAULT", ee[ee.BOAT = 1] = "BOAT", ee[ee.GLIDER = 2] = "GLIDER", ee[ee.BALLOON = 3] = "BALLOON", ee[ee.SLEEPING = 4] = "SLEEPING", ee[ee.RIDING_MOB = 5] = "RIDING_MOB", ee[ee.CAR = 6] = "CAR", ee[ee.HOVERCRAFT = 7] = "HOVERCRAFT", ee
      }({}),
      qe = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.OBSIDIAN = 1] = "OBSIDIAN", ee[ee.SPEED = 2] = "SPEED", ee
      }({}),
      ye = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.IRON = 1] = "IRON", ee[ee.GOLD = 2] = "GOLD", ee[ee.DIAMOND = 3] = "DIAMOND", ee
      }({}),
      Ye = function(ee) {
        return ee[ee.YELLOW = 0] = "YELLOW", ee[ee.WHITE = 1] = "WHITE", ee[ee.RED = 2] = "RED", ee[ee.PURPLE = 3] = "PURPLE", ee[ee.PINK = 4] = "PINK", ee[ee.ORANGE = 5] = "ORANGE", ee[ee.MAGENTA = 6] = "MAGENTA", ee[ee.LIME = 7] = "LIME", ee[ee.LIGHT_GRAY = 8] = "LIGHT_GRAY", ee[ee.LIGHT_BLUE = 9] = "LIGHT_BLUE", ee[ee.GREEN = 10] = "GREEN", ee[ee.GRAY = 11] = "GRAY", ee[ee.CYAN = 12] = "CYAN", ee[ee.BROWN = 13] = "BROWN", ee[ee.BLUE = 14] = "BLUE", ee[ee.BLACK = 15] = "BLACK", ee
      }({}),
      te = function(ee) {
        return ee[ee.ROTATION_1 = 0] = "ROTATION_1", ee[ee.ROTATION_2 = 1] = "ROTATION_2", ee[ee.ROTATION_3 = 2] = "ROTATION_3", ee[ee.ROTATION_4 = 3] = "ROTATION_4", ee
      }({}),
      le = function(ee) {
        return ee[ee.KART = 0] = "KART", ee[ee.OFF_ROADER = 1] = "OFF_ROADER", ee[ee.CAR = 2] = "CAR", ee[ee.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ee[ee.ARMORED_CAR = 4] = "ARMORED_CAR", ee[ee.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ee[ee.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ee[ee.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ee
      }({});
    Me.DEFAULT, Me.BOAT, qe.SPEED, Me.GLIDER, ye.DIAMOND, Me.BALLOON, Ye.BLACK, Me.SLEEPING, te.ROTATION_4, Me.RIDING_MOB, Me.CAR, le.MOONSTONE_MINING_DRILL, Me.HOVERCRAFT;
    let se = function(ee) {
      return ee[ee.NORMAL = 0] = "NORMAL", ee[ee.GLIDING = 1] = "GLIDING", ee[ee.FLOATING = 2] = "FLOATING", ee
    }({})
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);