export const id = 34;
export const ids = [34, 70];
export const modules = {
  66949: (DD, JD, FD) => {
    var kD = {
      "./combat_1.png": 66952,
      "./dungeon_crumbling_crypt.png": 66957,
      "./dungeon_frozen_hollow.png": 66960,
      "./dungeon_wildwood_grove.png": 66967,
      "./dungeons.png": 66969,
      "./farming_1.png": 66975,
      "./fishing_1.png": 66983,
      "./hub.png": 66989,
      "./island.png": 66998,
      "./mining_1.png": 67001,
      "./mining_1_bridge.png": 67006,
      "./mining_1_gallery.png": 67010,
      "./mining_1_hollow.png": 67012,
      "./mining_1_village.png": 67015
    };

    function sD(DD) {
      var JD = UD(DD);
      return FD(JD)
    }

    function UD(DD) {
      if (!FD.o(kD, DD)) {
        var JD = new Error("Cannot find module '" + DD + "'");
        throw JD.code = "MODULE_NOT_FOUND", JD
      }
      return kD[DD]
    }
    sD.keys = function() {
      return Object.keys(kD)
    }, sD.resolve = UD, DD.exports = sD, sD.id = 66949
  },
  42121: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD,
      c: () => BD,
      g: () => eD,
      k: () => SD,
      o: () => tD,
      r: () => LD,
      s: () => GD
    });
    var kD = FD(38704),
      sD = FD(4181),
      UD = FD(4184),
      xD = FD(11924),
      dD = FD(1855),
      uD = FD(41707),
      pD = FD(66),
      zD = FD(84),
      jD = FD(1349);

    function tD() {
      var DD;
      return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
        children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function eD(DD) {
      var JD;
      let {
        show: FD
      } = DD;
      (0, dD.i)(sD.e, (0, sD.y)());
      const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
      return (0, pD.useEffect)((() => {
        var DD;
        FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
      }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
        showing: FD,
        globallyUniqueKey: "clientGameMenu",
        children: null === uD || void 0 === uD ? void 0 : uD.content
      })
    }
    const yD = new Map;

    function hD(DD) {
      let JD = yD.get(DD);
      return JD || (JD = new uD.c, yD.set(DD, JD)), JD
    }

    function rD(DD) {
      let {
        placement: JD = "bottom"
      } = DD;
      const FD = (0, pD.useRef)(null);
      return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
        ref: FD,
        id: `clientGameHud-${JD}`,
        style: {
          display: "contents"
        }
      })
    }

    function GD(DD) {
      return (0, uD.e)(hD(DD))
    }

    function BD(DD) {
      let {
        children: JD,
        placement: FD = "bottom"
      } = DD;
      const kD = GD(FD);
      return kD ? (0, zD.createPortal)(JD, kD) : null
    }
    const LD = new uD.c;

    function SD() {
      const DD = (0, uD.e)(LD);
      return (0, jD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, jD.jsx)(rD, {
          placement: "topCentre"
        })
      })
    }
  },
  7589: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => rD,
      f: () => GD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(1447),
      dD = FD(7598),
      uD = FD(2677),
      pD = FD(4150),
      zD = FD(7600),
      jD = FD(1349);
    const tD = new WeakMap;
    let eD = 0;

    function yD(DD) {
      let JD = tD.get(DD);
      return void 0 === JD && (JD = eD++, tD.set(DD, JD)), JD
    }

    function hD(DD) {
      let {
        piece: JD
      } = DD;
      return "space" === JD.kind ? (0, jD.jsx)(jD.Fragment, {
        children: JD.text
      }) : (0, jD.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${JD.delayMs}ms`
        },
        children: (0, jD.jsx)(dD.e, {
          text: "icon" === JD.kind ? `[[${JD.icon}]]` : JD.text
        })
      })
    }

    function rD(DD) {
      let {
        display: JD
      } = DD;
      const {
        selectedLanguage: FD
      } = (0, xD.I)(), kD = (0, UD.useMemo)((() => (0, zD.d)((0, zD.g)(JD).plan.pieces)), [JD, FD.code]);
      return (0, jD.jsxs)("div", {
        className: sD()("Dialogue", {
          DialogueAnimateIn: !1 !== JD.animateIn
        }),
        children: [JD.speakerName && (0, jD.jsx)(uD.d, {
          text: JD.speakerName,
          className: "DialogueSpeaker"
        }), (0, jD.jsx)("p", {
          className: "DialogueLine",
          children: kD.map(((DD, JD) => 1 === DD.length && "space" === DD[0].kind ? DD[0].text : (0, jD.jsx)("span", {
            className: "DialogueGlue",
            children: DD.map(((DD, JD) => (0, jD.jsx)(hD, {
              piece: DD
            }, JD)))
          }, JD)))
        })]
      })
    }
    const GD = (0, UD.memo)((function() {
      const DD = (0, pD.n)("dialogue");
      return (0, jD.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: DD && (0, jD.jsx)(rD, {
          display: DD
        }, yD(DD))
      })
    }))
  },
  7598: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD
    });
    var kD = FD(66),
      sD = FD(414),
      UD = FD(2822),
      xD = FD(1349);

    function dD(DD) {
      let {
        text: JD
      } = DD;
      const FD = [];
      let dD = "";
      return (0, sD.oc)(JD).forEach(((DD, JD) => {
        if ("string" === typeof DD || !(0, UD.f)(DD.icon)) return void(dD += "string" === typeof DD ? DD : DD.icon);
        const sD = Math.max(0, dD.trimEnd().search(/\S{1,12}$/));
        FD.push((0, xD.jsxs)(kD.Fragment, {
          children: [dD.slice(0, sD), (0, xD.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [dD.slice(sD), (0, xD.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": DD.icon,
              children: (0, xD.jsx)(UD.c, {
                itemName: DD.icon,
                amount: 0
              })
            })]
          })]
        }, JD)), dD = ""
      })), FD.push(dD), (0, xD.jsx)(xD.Fragment, {
        children: FD
      })
    }
  },
  38704: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(6745),
      sD = FD(6733);

    function UD(DD) {
      let {
        children: JD,
        showing: FD,
        globallyUniqueKey: UD,
        alwaysMountChildren: xD = !1,
        doGameplayStartStopOnShow: dD = !0,
        keepsMovement: uD = !1
      } = DD;
      return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
    }
  },
  11924: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    let kD = null;
    const sD = function(DD) {
        const JD = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kD = JD, () => {
          kD === JD && (kD = null)
        }
      },
      UD = () => {
        var DD;
        return null !== (DD = kD) && void 0 !== DD && DD.canCycle() ? kD.cycle : null
      }
  },
  41780: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD
    });
    const kD = new WeakMap;

    function sD(DD, JD) {
      return kD.set(DD, JD), DD
    }

    function UD(DD) {
      var JD;
      return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
    }
  },
  66636: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    class kD {
      constructor(DD, JD, FD) {
        this.zj = DD, this.beforeOpen = JD, this.afterClose = FD, this.open = !1, this.ue = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.ue && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(DD) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(DD)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.ue = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.ue || (this.snapshot = this.buildSnapshot(), this.zj(this.snapshot))
      }
    }
  },
  66303: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      SkyblockEntityFacing: () => dD,
      needsSkyblockEntityFacing: () => xD
    });
    var kD = FD(719),
      sD = FD(3853),
      UD = FD(55330);

    function xD(DD, JD) {
      if (DD.metaInfo === kD.b || "Iron Guardian" === DD.type || "Gold Guardian" === DD.type) return !0;
      if ("Pig" === DD.type) return "sitting" === DD.pose;
      if ("Person" !== DD.meshKind || void 0 === DD.meshOpts) return !1;
      let FD = null === JD || void 0 === JD ? void 0 : JD.get(DD.meshOpts);
      if (void 0 === FD) {
        var UD, xD;
        const kD = (0, sD.g)(DD);
        FD = !1, "pig_napoleon" === (null === kD || void 0 === kD || null === (UD = kD.opts.textures) || void 0 === UD ? void 0 : UD.head) ? FD = !0 : "npc_pig_head" === (null === kD || void 0 === kD || null === (xD = kD.opts.textures) || void 0 === xD ? void 0 : xD.head) && (FD = "sitting" === kD.opts.pose || "sitting"), JD && (JD.size >= 256 && JD.clear(), JD.set(DD.meshOpts, FD))
      }
      return "sitting" === FD ? "sitting" === DD.pose : FD
    }(0, UD.e)("skyblock", ((DD, JD) => {
      JD.setFacingTolerance(xD(DD) ? 0 : null)
    }));
    class dD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = DD, this.alsoVisit = JD, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = DD => {
          var JD;
          const FD = this.api.getEntityInfo(DD);
          FD && (xD(FD, this.meshFacingCache) && (this.api.setFacingTolerance(DD, 0), this.nextFacing.add(DD)), null === (JD = this.alsoVisit) || void 0 === JD || JD.call(this, DD, FD))
        }
      }
      Yj() {
        const {
          api: DD
        } = this, JD = this.nextFacing;
        DD.forEachEntity(this.visit);
        for (const FD of this.facing) JD.has(FD) || DD.setFacingTolerance(FD, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = JD
      }
      dispose() {
        for (const DD of this.facing) this.api.setFacingTolerance(DD, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66947: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => Nd
    });
    var kD = FD(46533);
    const sD = "island";
    var UD = FD(66930);

    function xD(DD, JD, FD) {
      const kD = "local" === JD,
        xD = DD.background,
        uD = JD => xD ? (0, UD.e)(JD[0] - DD.mapOrigin[0], JD[2] - DD.mapOrigin[2], xD.bounds) : [50, 50],
        pD = (DD.insideDungeon ? [] : DD.landmarks).map((DD => {
          var JD, kD;
          return {
            id: DD.id,
            name: FD(DD.visited && DD.nameKey ? null !== (JD = DD.mapLabelKey) && void 0 !== JD ? JD : DD.nameKey : "skyblockGame:mapUnknown"),
            icon: DD.visited && null !== (kD = DD.icon) && void 0 !== kD ? kD : "unknown",
            visited: DD.visited,
            current: !1,
            position: uD(DD.position),
            travelKind: "landmark",
            travelId: DD.id
          }
        })),
        zD = DD.zones.map((JD => {
          var kD;
          return {
            id: JD.id,
            name: FD(JD.visited && JD.nameKey ? JD.nameKey : "skyblockGame:mapUnknown"),
            icon: JD.visited && null !== (kD = JD.icon) && void 0 !== kD ? kD : "unknown",
            visited: JD.visited,
            current: JD.id === DD.zoneId,
            position: JD.position,
            thumbnail: JD.visited ? JD.id : void 0,
            travelKind: "zone",
            travelId: JD.id
          }
        })),
        jD = DD.insideDungeon || !xD ? [] : DD.portals.map((DD => {
          var JD;
          return {
            id: DD.id,
            name: FD(null !== (JD = DD.nameKey) && void 0 !== JD ? JD : "skyblockGame:mapUnknown"),
            icon: DD.visited ? "dungeons" === DD.destination ? "portal_orange" : "portal" : "unknown",
            visited: DD.visited,
            current: !1,
            position: uD(DD.position),
            colour: DD.colour,
            travelKind: "zone",
            travelId: DD.destination
          }
        })),
        tD = kD ? pD : zD,
        eD = tD.filter((DD => DD.visited)).length,
        yD = xD ? (xD.bounds.mapMaxX - xD.bounds.mapMinX) / (xD.bounds.mapMaxZ - xD.bounds.mapMinZ) : 2,
        hD = xD ? JSON.stringify([xD.bounds, DD.mapOrigin]) : "";
      return {
        local: kD,
        points: tD,
        portals: kD ? jD : [],
        progress: tD.length ? FD("skyblockGame:mapDiscovered", {
          current: String(eD),
          total: String(tD.length)
        }) : null,
        percent: tD.length ? 100 * eD / tD.length : 0,
        canTravel: [...tD, ...kD ? jD : []].some((DD => DD.visited && !DD.current)),
        noLandmarks: kD && !DD.insideDungeon && 0 === pD.length,
        background: xD ? {
          imageKey: xD.imageKey,
          fallbackImageKey: DD.zoneId,
          geometryKey: hD,
          label: FD(xD.labelKey),
          colour: xD.backgroundColour,
          ratio: yD
        } : null,
        connections: dD(DD.zones),
        minimap: xD ? {
          imageKey: xD.imageKey,
          fallbackImageKey: DD.zoneId,
          geometryKey: hD,
          label: FD(xD.labelKey),
          colour: xD.backgroundColour,
          caption: FD(DD.zoneId === sD ? "skyblockGame:zoneIsland" : xD.labelKey),
          width: (xD.bounds.mapMaxX - xD.bounds.mapMinX) / xD.minimapSpan * 100 + "%",
          height: (xD.bounds.mapMaxZ - xD.bounds.mapMinZ) / xD.minimapSpan * 100 + "%",
          markers: [...pD, ...jD]
        } : null
      }
    }

    function dD(DD) {
      const JD = new Set;
      return DD.flatMap((FD => FD.connections.flatMap((kD => {
        const sD = DD.find((DD => DD.id === kD)),
          UD = [FD.id, kD].sort().join("|");
        return !sD || JD.has(UD) ? [] : (JD.add(UD), [{
          id: `${FD.id}-${kD}`,
          start: FD.position,
          end: sD.position,
          explored: FD.visited && sD.visited
        }])
      }))))
    }
    var uD = FD(66636);
    class pD extends uD.b {}
    const zD = "skyblockMapView";
    class jD extends pD {
      constructor(DD, JD, FD) {
        let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(DD, sD, UD), this.requestTravel = JD, this.translate = FD, this.now = xD, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = DD => {
          this.tab = DD, this.feedbackKey = "", this.emit()
        }, this.travel = (DD, JD) => {
          if (!this.map || this.pending || this.ue) return;
          const FD = ("zone" === DD ? this.map.zones : this.map.landmarks).find((DD => DD.id === JD));
          if (FD) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in FD && !FD.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (FD.visited)
              if ("zone" === DD && JD === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const FD = ++this.nextRequestId;
                this.pending = {
                  requestId: FD,
                  expiresAt: this.now() + kD.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: DD,
                  mapTravelTargetId: JD,
                  mapTravelRequestId: FD
                })
              }
            else this.feedbackKey = "skyblockGame:mapVisitFirst";
            this.emit()
          }
        }
      }
      getEntities() {
        return this.entities
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      mj(DD) {
        var JD;
        if (!this.ue)
          if ("entities" !== DD.kind)
            if ("open" !== DD.kind) {
              var FD, kD;
              if ("snapshot" === DD.kind)(null === (FD = DD.snapshot) || void 0 === FD ? void 0 : FD.zoneId) !== (null === (kD = this.map) || void 0 === kD ? void 0 : kD.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = DD.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === DD.kind) {
                var sD;
                DD.requestId === (null === (sD = this.pending) || void 0 === sD ? void 0 : sD.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (DD.requestId === (null === (JD = this.pending) || void 0 === JD ? void 0 : JD.requestId)) {
                var UD;
                this.pending = null, this.feedbackKey = null !== (UD = DD.errorKey) && void 0 !== UD ? UD : "", null === DD.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = DD.entities
      }
      Yj() {
        this.pending && this.now() >= this.pending.expiresAt && (this.pending = null, this.feedbackKey = "skyblockGame:mapTravelTimeout", this.emit())
      }
      dispose() {
        this.map = null, this.pending = null, super.dispose()
      }
      isEnabled() {
        return null !== this.map
      }
      buildSnapshot() {
        return {
          presentation: this.map ? xD(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var tD = FD(424);
    const eD = 67.5 * Math.PI / 180;

    function yD(DD, JD) {
      const FD = Math.abs(DD);
      if (FD > eD || JD.trackHalfWidth <= 0) return null;
      const kD = JD.trackHalfWidth,
        sD = JD.screenHalfWidth / (JD.tanHalfFovX * Math.max(.5, Math.cos(JD.pitch))),
        UD = Math.min(Math.atan(.6 * kD / sD), .75 * eD),
        xD = sD * Math.tan(UD);
      let dD;
      if (FD <= UD) dD = sD * Math.tan(FD);
      else {
        const DD = eD - UD,
          JD = Math.max(0, sD * DD / (Math.cos(UD) ** 2 * (kD - xD)) - 1),
          uD = (FD - UD) / DD;
        dD = xD + (kD - xD) * (1 + JD) * uD / (1 + JD * uD)
      }
      return 50 + Math.sign(DD) * dD * 50 / kD
    }
    class hD {
      constructor(DD, JD) {
        this.map = DD, this.visited = JD, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = JD ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const DD = this.map.getSnapshot().map;
        return !DD || DD.insideDungeon ? [] : DD.landmarks.filter((DD => DD.visited === this.visited)).map((DD => {
          var JD, FD;
          return {
            id: `landmark:${DD.id}`,
            position: DD.position,
            icon: null !== (JD = DD.icon) && void 0 !== JD ? JD : "unknown",
            nameKey: null !== (FD = DD.nameKey) && void 0 !== FD ? FD : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class rD {
      constructor(DD, JD, FD, kD) {
        this.map = DD, this.kind = JD, this.position = FD, this.alive = kD, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = JD, this.range = "enemy" === JD ? 48 : 64, this.limit = 12
      }
      PB(DD) {
        if ("enemy" !== this.kind || this.alive(DD.bJ)) return this.position(DD.bJ)
      }
      getPoints() {
        const DD = [];
        for (const kD of this.map.getEntities()) {
          if (kD.kind !== this.kind || "enemy" === this.kind && !this.alive(kD.compassEntityId)) continue;
          const sD = this.position(kD.compassEntityId);
          var JD, FD;
          if (sD) DD.push({
            id: `${this.kind}:${kD.compassEntityId}`,
            bJ: kD.compassEntityId,
            kind: this.kind,
            icon: null !== (JD = kD.icon) && void 0 !== JD ? JD : kD.npcSkin ? `npc_${kD.npcSkin}` : this.kind,
            displayName: kD.displayName,
            position: sD,
            nameKey: null !== (FD = kD.nameKey) && void 0 !== FD ? FD : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return DD
      }
    }
    class GD {
      constructor(DD) {
        this.map = DD, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const DD = this.map.getSnapshot().map;
        return !DD || DD.insideDungeon ? [] : DD.portals.map((DD => {
          var JD;
          return {
            id: "portal:" + DD.id,
            kind: "portal",
            position: DD.position,
            nameKey: null !== (JD = DD.nameKey) && void 0 !== JD ? JD : "skyblockGame:compassUnvisitedZone",
            icon: DD.visited ? "dungeons" === DD.destination ? "portal_orange" : "portal" : "unknown",
            colour: DD.colour
          }
        }))
      }
    }
    class BD {
      constructor(DD) {
        this.target = DD, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const DD = this.target();
        return DD ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: DD.position,
          nameKey: DD.nameKey
        }] : []
      }
    }

    function LD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.position;
      const sD = kD[0] - JD[0],
        UD = kD[2] - JD[2];
      return {
        ...DD,
        position: kD,
        offset: tD.d.computeShortestRotation(FD, (0, tD.Lb)([sD, 0, UD])),
        distance: Math.hypot(sD, kD[1] - JD[1], UD)
      }
    }
    let SD;

    function fD(DD, JD) {
      var FD;
      return (null === (FD = SD) || void 0 === FD ? void 0 : FD.locale) !== JD && (SD = {
        locale: JD,
        near: new Intl.NumberFormat(JD, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(JD, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (DD < 10 ? SD.near : SD.far).format(DD)
    }
    class nD {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(DD) {
        return this.providers.set(DD.id, DD), this.refreshAt = 0, () => {
          this.providers.get(DD.id) === DD && (this.providers.delete(DD.id), this.refreshAt = 0)
        }
      }
      frame(DD, JD, FD) {
        if (FD >= this.refreshAt) {
          this.refreshAt = FD + 200, this.candidates = [];
          for (const JD of this.providers.values()) {
            if (!JD.enabled) continue;
            const FD = JD.getPoints().map((JD => {
              const FD = JD.position;
              return {
                point: JD,
                distance: Math.hypot(FD[0] - DD[0], FD[1] - DD[1], FD[2] - DD[2])
              }
            })).filter((DD => DD.distance <= JD.range)).sort(((DD, JD) => DD.distance - JD.distance)).slice(0, JD.limit);
            for (const {
                point: DD
              }
              of FD) this.candidates.push({
              provider: JD,
              point: DD
            })
          }
        }
        const kD = [];
        for (const {
            point: sD,
            provider: UD
          }
          of this.candidates) {
          if (!UD.enabled) continue;
          const FD = UD.PB ? UD.PB(sD) : sD.position;
          if (FD) {
            const UD = LD(sD, DD, JD, FD);
            Math.abs(UD.offset) <= eD && kD.push(UD)
          }
        }
        return kD
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var qD = FD(4184),
      ID = FD(66);
    const cD = [{
        dailyRewardCoins: 1e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 3e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 4e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 5500,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 7e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 9e3,
        dailyRewardItems: [{
          dailyRewardItemName: "Gold Bar",
          dailyRewardItemAmount: 2
        }]
      }, {
        dailyRewardCoins: 25e3,
        dailyRewardItems: [{
          dailyRewardItemName: "Gold Bar",
          dailyRewardItemAmount: 3
        }, {
          dailyRewardItemName: "Diamond",
          dailyRewardItemAmount: 1
        }]
      }],
      CD = cD.length;

    function ZD(DD) {
      return DD >= CD ? 1 : DD + 1
    }
    const VD = "skyblockQuests",
      bD = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      TD = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function iD(DD) {
      let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const FD = Math.max(0, Math.floor(DD)),
        kD = Math.floor(FD % 1e3 / 100),
        sD = Math.floor(FD / 1e3),
        UD = sD % 60,
        xD = Math.floor(sD / 60),
        dD = xD % 60,
        uD = Math.floor(xD / 60),
        pD = DD => DD < 10 ? `0${DD}` : String(DD),
        zD = JD ? `.${kD}` : "";
      return uD > 0 ? `${uD}:${pD(dD)}:${pD(UD)}${zD}` : `${dD}:${pD(UD)}${zD}`
    }
    const mD = "skyblockDevQuests",
      KD = "none",
      ED = {
        hub: {
          farming_1: {
            min: [4, 16, 90],
            max: [4, 18, 91],
            unlockedBlock: "Yellow Portal"
          },
          mining_1: {
            min: [95, 16, 2],
            max: [97, 18, 2],
            unlockedBlock: "Cyan Portal"
          },
          combat_1: {
            min: [207, 36, 49],
            max: [208, 38, 49],
            unlockedBlock: "Red Portal"
          },
          fishing_1: {
            min: [6, 20, 149],
            max: [6, 22, 150],
            unlockedBlock: "Blue Portal"
          }
        },
        combat_1: {
          tower_roof: {
            min: [202, 69, 151],
            max: [203, 71, 151],
            unlockedBlock: "Red Portal",
            lockedBlock: "Grey Portal"
          },
          tower_exit: {
            min: [202, 80, 133],
            max: [203, 82, 133],
            unlockedBlock: "Red Portal",
            lockedBlock: "Grey Portal"
          }
        }
      },
      YD = "Compressed Messy Stone",
      MD = {
        "Grass Block": "Useless Soil",
        "Pine Grass Block": "Useless Soil",
        "Jungle Grass Block": "Useless Soil",
        "Dry Grass Block": "Useless Soil",
        "Overgrown Grass Block": "Useless Soil",
        "Overgrown Pine Grass Block": "Useless Soil",
        "Overgrown Jungle Grass Block": "Useless Soil",
        "Overgrown Dry Grass Block": "Useless Soil",
        Dirt: "Messy Dirt",
        Sand: "Sandstone",
        Gravel: "Smooth Andesite"
      },
      ND = ["Stone", "Diorite", "Andesite", "Granite"],
      aD = new Set(ND),
      RD = (Object.keys(MD), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const HD = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function oD(DD, JD) {
      const FD = Math.floor(5 * DD / (2 * JD + 1));
      return Math.min(4, Math.max(0, FD))
    }
    var gD = FD(757);
    var vD = FD(12654);
    var PD = FD(66281),
      lD = FD(4181),
      OD = FD(22),
      QD = FD(12164);
    const XD = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      wD = 1e3;

    function WD(DD) {
      return Math.max(0, DD)
    }

    function AD(DD) {
      return 1 + .01 * WD(DD)
    }

    function DJ(DD) {
      return 1 + .005 * WD(DD)
    }

    function JJ(DD) {
      return 1 + .005 * WD(DD)
    }

    function FJ(DD) {
      return .01 * WD(DD)
    }

    function kJ(DD) {
      return 150 / (150 + WD(DD))
    }

    function sJ(DD) {
      return 1 + .002 * WD(DD)
    }

    function UJ(DD) {
      return Math.round(10 * DD) / 10
    }

    function xJ(DD, JD) {
      switch (DD) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: UJ(100 * (DJ(JD) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: UJ(100 * (AD(JD) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: UJ(100 * (JJ(JD) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: UJ(100 * FJ(JD))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: UJ(100 * (1 - kJ(JD)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: UJ(100 * (sJ(JD) - 1))
          }
      }
    }

    function dJ(DD) {
      return "farming" === DD ? 200 : 100
    }

    function uJ(DD, JD) {
      if (!Number.isSafeInteger(DD) || DD < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const FD = dJ(JD),
        kD = DD => function(DD, JD) {
          return dJ(DD) * JD * (JD + 1) / 2
        }(JD, DD);
      let sD = Math.min(wD, Math.floor((Math.sqrt(8 * DD / FD + 1) - 1) / 2));
      return sD < wD && kD(sD + 1) <= DD ? sD++ : kD(sD) > DD && sD--, {
        totalXp: DD,
        level: sD,
        xpIntoLevel: DD - kD(sD),
        xpForNextLevel: sD === wD ? null : FD * (sD + 1)
      }
    }
    const pJ = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function zJ(DD) {
      return pJ.has(DD)
    }
    const jJ = new Set(tD.zb);

    function tJ(DD) {
      return jJ.has(DD)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const eJ = {
        "Maple Log": 10,
        "Pine Log": 10,
        "Plum Log": 10,
        "Cedar Log": 10,
        "Aspen Log": 10,
        "Jungle Log": 10,
        "Palm Log": 10,
        "Pear Log": 10,
        "Cherry Log": 10,
        "Spectral Log": 10,
        "Mango Log": 10
      },
      yJ = {
        Stone: 2,
        Diorite: 18,
        Granite: 18,
        Andesite: 18,
        "Coal Ore": 10,
        "Iron Ore": 15,
        "Gold Ore": 20,
        "Diamond Ore": 30,
        "Moonstone Ore": 40,
        "Block of Coal": 15,
        "Block of Gold": 30
      },
      hJ = {
        ...yJ,
        ...Object.fromEntries(Object.entries(RD).map((DD => {
          let [JD, FD] = DD;
          return [JD, 9 * yJ[FD]]
        })))
      },
      rJ = {
        Watermelon: 10,
        Melon: 10,
        "Wheat|FreshlyGrown": 10,
        "Rice|FreshlyGrown": 10,
        "Corn Plant|FreshlyGrown": 10,
        "Chili Pepper Plant|FreshlyGrown": 10,
        "Chili Pepper Plant|Lava|FreshlyGrown": 10,
        "Tomato Plant|FreshlyGrown": 10,
        "Tomato Plant|Top|FreshlyGrown": 10,
        "Carrot Plant|FreshlyGrown": 10,
        "Potato Plant|FreshlyGrown": 10,
        "Sugar Cane Plant|FreshlyGrown": 10,
        "Sugar Cane Plant|Top|FreshlyGrown": 10,
        "Coffee Plant|FreshlyGrown": 10,
        "Lettuce Plant|FreshlyGrown": 10,
        "Cauliflower Plant|FreshlyGrown": 10,
        "Parsnip Plant|FreshlyGrown": 10,
        "Red Cabbage Plant|FreshlyGrown": 10,
        "Beetroot Plant|FreshlyGrown": 10
      },
      GJ = {
        Wheatfish: 25,
        Darter: 25,
        "Sunset Minnow": 25,
        "Root Flounder": 25,
        "Greenfin Loach": 25,
        "Red Strongfish": 30,
        "Green Strongfish": 30,
        "Boomerang Fish": 30,
        Seahorse: 30,
        "Spined Stickleback": 30,
        "Moon Strongfish": 40,
        "Boulder Bass": 40,
        "Grass Snapper": 40,
        "Crystalized Wheatfish": 55,
        "Moonstone Pupfish": 55,
        "Reedglass Minnow": 35,
        "Mangrove Herring": 35,
        "Mudline Perch": 35,
        "Coastal Mullet": 35,
        "Reef Sardine": 35,
        "Root Perch": 40,
        "Aether Minnow": 40,
        "Driftwood Catfish": 45,
        "Tri-Pointed Needlefish": 70,
        "Threadfin Bream": 40,
        "Mudbelly Tilapia": 40,
        "Rotslab Eel": 40,
        "Polarflash Electron": 45,
        Hatchetfish: 45,
        "Mireback Carp": 50,
        "Blackwater Bream": 50,
        "Stone Grouper": 55,
        "Shadeback Ray": 60,
        "Glacial Silverfish": 60,
        "Moonlit Boomerang Fish": 90,
        "Murkborne Ray": 90,
        "Bamboo Catfish": 50,
        "Mossback Arapaima": 60,
        "Murk Stingray": 65,
        "Channel Sawfish": 70,
        "Boned Sturgeon": 75,
        Oarfish: 90,
        Snakehead: 160,
        "Eldertide Leviathan": 250,
        Pithead: 50,
        "Electric Eel": 60,
        "Shadow Darter": 60,
        "Abyss Carp": 65,
        "Nomai Moray": 75,
        "Silver Dragonfish": 80,
        "Giant Moray": 100,
        Coelacanth: 250,
        "Frost Herring": 60,
        "Permafrost Halibut": 70,
        "Glacial Lanternfish": 80,
        "Frozen Grenadier": 85,
        "Blackfin Icefish": 100,
        Moonfish: 120,
        "Alpha Moon Strongfish": 140,
        "Deepwater Lanternfish": 300,
        "Pearlescent Moonfish": 300,
        "Game Dev Fish": 50
      };
    const BJ = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      LJ = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function SJ(DD) {
      return `rgb(${LJ[DD].join(", ")})`
    }

    function fJ(DD, JD, FD) {
      if (!FD) return DD(JD);
      const kD = {};
      for (const [sD, UD] of Object.entries(FD)) kD[sD] = "string" === typeof UD ? UD : DD(UD.translationKey);
      return DD(JD, kD)
    }
    class nJ {
      constructor(DD, JD) {
        this.now = DD, this.getJournal = JD, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(DD) {
        const JD = qJ(DD);
        if (JD) this.pending.push(DD);
        else {
          const JD = this.pending.findIndex(qJ);
          this.pending.splice(-1 === JD ? this.pending.length : JD, 0, DD)
        }
        return (null === this.current || null !== this.followUp && !JD) && (this.advance(), !0)
      }
      setHeld(DD) {
        return this.held = DD, !DD && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Yj() {
        const DD = this.getJournal(),
          JD = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === JD ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === JD || void 0 === JD ? void 0 : JD.kind) && DD && DD.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === JD || void 0 === JD ? void 0 : JD.kind)) {
          const DD = this.findFollowUp(this.current);
          if ("step" !== (null === DD || void 0 === DD ? void 0 : DD.kind) || DD.questId !== JD.questId || DD.step.id !== JD.step.id) return this.showFollowUp(DD, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(DD, JD, FD) {
        var kD, sD, UD, xD;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, DD, FD);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, DD);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, DD, JD);
        const {
          questCompletionKind: dD,
          questCompletionNameKey: uD
        } = this.current, pD = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, zD = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, jD = "step" === (null === (kD = this.followUp) || void 0 === kD ? void 0 : kD.kind) ? this.followUp : null, tD = "explore" === (null === (sD = this.followUp) || void 0 === sD ? void 0 : sD.kind);
        let eD;
        return eD = tD ? DD("skyblockGame:questExploreTitle") : null !== jD ? "quest" === dD ? DD("skyblockGame:questNextQuestTitle", {
          quest: DD(jD.questNameKey)
        }) : DD("skyblockGame:questNextStepTitle") : DD("started" === dD ? "skyblockGame:questStartedTitle" : "quest" === dD ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? dD : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: eD,
          name: tD ? JD("skyblockGame:questExploreName") : null !== jD ? fJ(JD, jD.step.nameKey, jD.step.nameParams) : fJ(JD, uD, pD),
          description: tD ? JD("skyblockGame:questExploreDescription") : null === jD ? null : fJ(JD, jD.step.descriptionKey, jD.step.descriptionParams),
          reward: null === this.followUp && zD > 0 ? JD("skyblockGame:questCoinRewardSuffix", {
            amount: zD.toLocaleString(FD)
          }) : null,
          iconItem: null !== (UD = null === jD || void 0 === jD ? void 0 : jD.step.questIconItem) && void 0 !== UD ? UD : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== jD && (null === (xD = this.getJournal()) || void 0 === xD ? void 0 : xD.trackedQuestId) === jD.questId ? jD.step.nameKey : null
        }
      }
      getSkillLevelView(DD, JD, FD) {
        let {
          skill: kD,
          beforeLevel: sD,
          level: UD
        } = DD;
        const xD = xJ(kD, sD),
          dD = xJ(kD, UD);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: JD(`skyblockGame:${kD}`),
          name: JD("skyblockGame:skillLevelUp", {
            to: UD.toLocaleString(FD)
          }),
          description: xD.percent === dD.percent ? null : JD(`${dD.translationKey}Change`, {
            before: xD.percent.toLocaleString(FD),
            after: dD.percent.toLocaleString(FD)
          }),
          reward: null,
          iconItem: BJ[kD],
          accent: SJ(kD),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(DD, JD) {
        let {
          landmarkNameKey: FD
        } = DD;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: JD("skyblockGame:landmarkDiscovered"),
          name: JD(FD),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(DD, JD, FD) {
        let {
          titleKey: kD,
          textKey: sD,
          params: UD = {},
          nameKeys: xD = {},
          iconItem: dD = null
        } = DD;
        const uD = {
          ...UD
        };
        for (const [pD, zD] of Object.entries(xD)) uD[pD] = JD(zD);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: JD(kD),
          name: FD(sD, uD),
          description: null,
          reward: null,
          iconItem: dD,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var DD;
        if (null !== this.followUp) return 5600;
        switch (null === (DD = this.current) || void 0 === DD ? void 0 : DD.questCompletionKind) {
          case "quest":
            return 4800;
          case "started":
            return 4e3;
          case "skillLevel":
            return 3e3;
          case "landmark":
            return 3500;
          case "npcNote":
            return 8e3;
          default:
            return 2400
        }
      }
      showFollowUp(DD, JD) {
        null === DD || this.held ? this.advance() : (this.followUp = DD, this.token++, this.shownAt = this.now(), this.expiresAt = null !== JD && void 0 !== JD ? JD : this.shownAt + this.durationMs())
      }
      findFollowUp(DD) {
        var JD;
        const FD = this.getJournal();
        if (!FD || this.hasPendingQuestPopup() || qJ(DD)) return null;
        const kD = "started" === DD.questCompletionKind ? FD.active.some((JD => JD.id === DD.questCompletionQuestId)) : "quest" === DD.questCompletionKind ? FD.completed.some((JD => JD.id === DD.questCompletionQuestId)) : [...FD.active, ...FD.completed].some((JD => JD.id === DD.questCompletionQuestId && JD.subquests.some((JD => JD.id === DD.questCompletionStepId && "completed" === JD.status))));
        if (!kD) return null;
        if ("quest" === DD.questCompletionKind && 0 === FD.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const sD = FD.active.find((DD => DD.id === FD.trackedQuestId)),
          UD = null !== (JD = null === sD || void 0 === sD ? void 0 : sD.subquests.find((DD => "ready" === DD.status))) && void 0 !== JD ? JD : null === sD || void 0 === sD ? void 0 : sD.subquests.find((DD => "active" === DD.status));
        return UD ? {
          kind: "step",
          questId: sD.id,
          questNameKey: sD.nameKey,
          step: UD
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((DD => !qJ(DD)))
      }
      advance() {
        var DD;
        this.current = this.held ? null : null !== (DD = this.pending.shift()) && void 0 !== DD ? DD : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function qJ(DD) {
      return IJ(DD.questCompletionKind)
    }

    function IJ(DD) {
      return "skillLevel" === DD || "landmark" === DD || "npcNote" === DD
    }
    var cJ = FD(66683),
      CJ = FD(66749),
      ZJ = FD(66451),
      VJ = FD(3873);
    const bJ = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function TJ(DD) {
      const JD = new VJ.g(DD);
      return {
        radius: 45,
        squareness: 3,
        wobbles: bJ.map((DD => {
          let {
            lobes: FD,
            amount: kD
          } = DD;
          return {
            lobes: FD[Math.floor(JD.next() * FD.length)],
            amount: kD[0] + JD.next() * (kD[1] - kD[0]),
            phase: 2 * JD.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function iJ(DD) {
      let {
        radius: JD,
        squareness: FD,
        wobbles: kD,
        samples: sD
      } = DD;
      const UD = [];
      for (let xD = 0; xD < sD; xD++) {
        const DD = 2 * Math.PI * xD / sD,
          dD = Math.cos(DD),
          uD = Math.sin(DD),
          pD = JD * (Math.abs(dD) ** FD + Math.abs(uD) ** FD) ** (-1 / FD) * kD.reduce(((JD, FD) => {
            let {
              lobes: kD,
              amount: sD,
              phase: UD
            } = FD;
            return JD + sD * Math.sin(kD * DD + UD)
          }), 1);
        UD.push(`${(50+pD*dD).toFixed(2)} ${(50+pD*uD).toFixed(2)}`)
      }
      return `M${UD.join("L")}Z`
    }
    var mJ = FD(4575);
    const KJ = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class EJ {
      constructor() {
        this.compassSpacing = 1, this.compassSize = {
          trackHalfWidth: 0,
          screenHalfWidth: 0
        }, this.compass = null, this.terrain = null, this.searchAreaPath = {
          seed: "",
          d: ""
        }, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markerIcon = null, this.waypointMarkerSize = {
          width: 0,
          height: 0
        }, this.waypointInset = {
          x: 8,
          top: 8,
          bottom: 8
        }, this.viewport = {
          width: 0,
          height: 0
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.ue = !1, this.mountCompass = DD => {
          var JD;
          if (null === (JD = this.stopLayout) || void 0 === JD || JD.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !DD || this.ue) return;
          const FD = DD.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: DD,
            track: FD,
            label: DD.querySelector(".SkyblockCompassLabel")
          }, FD.replaceChildren();
          for (let sD = 0; sD < 4; sD++) {
            const DD = document.createElement("span");
            DD.className = "SkyblockCompassCardinal", FD.appendChild(DD), this.cardinals.push(DD)
          }
          const kD = (0, ZJ.e)(KJ, [DD], this.layout);
          this.stopLayout = () => {
            kD(), FD.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = DD => {
          this.terrain = this.ue ? null : DD, this.render(this.frame)
        }, this.mountMinimapSearchArea = DD => {
          this.mountSearchArea("minimap", DD)
        }, this.mountMapSearchArea = DD => {
          this.mountSearchArea("map", DD)
        }, this.mountPlayer = DD => {
          this.player = this.ue ? null : DD, this.render(this.frame)
        }, this.mountWaypoint = DD => {
          var JD, FD;
          if (null === (JD = this.stopWaypoint) || void 0 === JD || JD.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !DD || this.ue) return;
          const kD = DD.querySelector(".SkyblockQuestWaypointMarker");
          kD.replaceChildren((0, CJ.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: DD,
            marker: kD,
            clip: DD.querySelector(".SkyblockQuestWaypointTextClip"),
            text: DD.querySelector(".SkyblockQuestWaypointText"),
            label: DD.querySelector(".SkyblockQuestWaypointLabel"),
            distance: DD.querySelector(".SkyblockQuestWaypointDistance"),
            hint: DD.querySelector(".SkyblockQuestWaypointHint")
          };
          const sD = () => {
              this.waypointMarkerSize = {
                width: kD.offsetWidth,
                height: kD.offsetHeight
              }, this.waypointInset = {
                x: kD.offsetWidth / 2 + 8,
                top: kD.offsetHeight + 8,
                bottom: 8
              }
            },
            UD = new ResizeObserver((() => {
              sD(), this.render(this.frame)
            }));
          UD.observe(kD, {
            box: "border-box"
          });
          const xD = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", xD), null === (FD = window.visualViewport) || void 0 === FD || FD.addEventListener("resize", xD), this.stopWaypoint = () => {
            var DD;
            UD.disconnect(), window.removeEventListener("resize", xD), null === (DD = window.visualViewport) || void 0 === DD || DD.removeEventListener("resize", xD)
          }, xD(), sD(), this.render(this.frame)
        }, this.mountWaypointOrigin = DD => {
          var JD;
          if (null === (JD = this.stopWaypointOrigin) || void 0 === JD || JD.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = DD && !this.ue ? Number(DD.dataset.notificationToken) : null, DD && !this.ue && !(0, mJ.b)()) {
            const JD = {
              nameKey: DD.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = JD;
            const FD = () => {
                const FD = DD.getBoundingClientRect();
                JD.x = (FD.left + FD.width / 2) / window.innerWidth * 100, JD.y = (FD.top + FD.height / 2) / window.innerHeight * 100
              },
              kD = new ResizeObserver(FD);
            kD.observe(DD.parentElement), kD.observe(DD), window.addEventListener("resize", FD), this.stopWaypointOrigin = () => {
              kD.disconnect(), window.removeEventListener("resize", FD)
            }, FD()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const DD = this.compass.root,
            JD = getComputedStyle(DD),
            FD = getComputedStyle(document.documentElement),
            kD = parseFloat(FD.fontSize),
            sD = parseFloat(JD.getPropertyValue("--compass-icon-size")) * kD,
            UD = "1" === JD.getPropertyValue("--compass-fit-top").trim(),
            xD = UD ? 1 : 8,
            dD = Array.from(document.querySelectorAll(KJ), (DD => {
              var JD;
              return (null !== (JD = DD.querySelector(".MiddleTextTop")) && void 0 !== JD ? JD : DD).getBoundingClientRect()
            })).filter((DD => DD.width > 0 && DD.height > 0));
          let uD = (parseFloat(FD.getPropertyValue("--notchTop")) || 0) + xD,
            pD = "";
          if (UD) {
            const JD = window.innerWidth / 2,
              FD = DD.getBoundingClientRect().height,
              UD = [uD, ...dD.map((DD => Math.max(uD, DD.bottom + xD)))].sort(((DD, JD) => DD - JD));
            for (const DD of UD) {
              let UD = JD - 8;
              for (const kD of dD) kD.bottom + xD <= DD || kD.top >= DD + FD + xD || (UD = Math.min(UD, kD.right <= JD ? JD - kD.right - 8 : kD.left - JD - 8));
              const zD = 2 * UD - sD;
              if (zD >= 16 * kD) {
                pD = `${zD}px`, uD = DD;
                break
              }
            }
          }
          DD.style.maxWidth !== pD && (DD.style.maxWidth = pD);
          const zD = DD.getBoundingClientRect(),
            jD = this.compassSize.trackHalfWidth;
          if (zD.width > 0) {
            const DD = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: DD.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * sD / DD.width
          }
          if (!pD)
            for (const tD of dD) tD.right > zD.left - 8 && tD.left < zD.right + 8 && (uD = Math.max(uD, tD.bottom + xD));
          DD.style.top = `${uD}px`, this.compassSize.trackHalfWidth !== jD && this.render(this.frame)
        }
      }
      mountSearchArea(DD, JD) {
        this.searchAreas[DD] = this.ue ? null : JD, this.render(this.frame)
      }
      render(DD) {
        if (this.ue) return;
        if (this.frame = DD, this.compass && (YJ(this.compass.root, !DD), DD)) {
          const JD = this.compassSize.trackHalfWidth / 50;
          DD.compass.cardinals.forEach(((DD, FD) => {
            const kD = this.cardinals[FD];
            kD.textContent !== DD.name && (kD.textContent = DD.name), YJ(kD, DD.hidden), kD.style.translate = DD.left * JD + "px"
          }));
          const FD = new Set;
          DD.compass.markers.forEach(((kD, sD) => {
            var UD;
            FD.add(kD.id);
            let xD = this.markers.get(kD.id);
            xD || (xD = document.createElement("span"), xD.className = "SkyblockCompassMarker", this.markers.set(kD.id, xD), this.compass.track.appendChild(xD)), xD.dataset.icon !== kD.icon && (xD.dataset.icon = kD.icon, xD.replaceChildren((0, CJ.b)(kD.icon))), xD.style.color = null !== (UD = kD.colour) && void 0 !== UD ? UD : "", xD.style.translate = kD.left * JD + "px", xD.style.zIndex = String(DD.compass.markers.length - sD), xD.title !== kD.name && (xD.title = kD.name)
          }));
          for (const [DD, kD] of this.markers) FD.has(DD) || (kD.remove(), this.markers.delete(DD));
          this.compass.label.textContent !== DD.compass.label && (this.compass.label.textContent = DD.compass.label)
        }
        this.terrain && (YJ(this.terrain, !(null !== DD && void 0 !== DD && DD.minimap)), null !== DD && void 0 !== DD && DD.minimap && (this.terrain.style.transform = DD.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", DD.minimap.iconRotation)));
        const JD = null === DD || void 0 === DD ? void 0 : DD.searchArea;
        for (const FD of [this.searchAreas.minimap, this.searchAreas.map])
          if (FD && (YJ(FD, !JD), JD)) {
            if (this.searchAreaPath.seed !== JD.shapeSeed && (this.searchAreaPath = {
                seed: JD.shapeSeed,
                d: iJ(TJ(JD.shapeSeed))
              }), FD.dataset.shapeSeed !== JD.shapeSeed) {
              FD.dataset.shapeSeed = JD.shapeSeed;
              for (const DD of FD.querySelectorAll("path")) DD.setAttribute("d", this.searchAreaPath.d)
            }
            FD.style.left = `${JD.left}%`, FD.style.top = `${JD.top}%`, FD.style.width = `${JD.width}%`, FD.style.height = `${JD.height}%`
          } if (this.player && (YJ(this.player, !(null !== DD && void 0 !== DD && DD.player) || DD.player.hidden), null !== DD && void 0 !== DD && DD.player && (this.player.style.left = `${DD.player.left}%`, this.player.style.top = `${DD.player.top}%`, this.player.style.setProperty("--map-player-rotation", DD.player.rotation))), this.waypoint) {
          const {
            root: JD,
            marker: FD,
            clip: kD,
            text: sD,
            label: UD,
            distance: xD,
            hint: dD
          } = this.waypoint, uD = !(null !== DD && void 0 !== DD && DD.waypoint) || null !== DD.waypoint.popupToken && DD.waypoint.popupToken !== this.waypointOriginToken;
          YJ(JD, uD);
          let pD = 1;
          const zD = this.waypointLaunch;
          if (!uD && zD && DD.waypoint.nameKey === zD.nameKey) {
            const DD = performance.now();
            zD.startedAt ??= DD, pD = Math.min(1, Math.max(0, (DD - zD.startedAt - 450) / 1e3)), FD.style.opacity = String(Math.min(1, (DD - zD.startedAt) / 150)), 1 === pD && (this.waypointLaunch = null)
          } else FD.style.opacity = "", zD && null !== zD.startedAt && (this.waypointLaunch = null);
          if (JD.classList.toggle("Launching", pD < 1), null !== DD && void 0 !== DD && DD.waypoint) {
            const JD = this.waypointInset,
              uD = "quest_talk" === DD.waypoint.markerIcon ? function(DD, JD, FD) {
                if (!DD.text || null === DD.blockHeight || 0 === DD.nearness) return DD;
                const kD = DD.blockHeight / 100 * FD.height,
                  sD = -DD.nearness * (MJ * kD + JD.width / 2),
                  UD = DD.nearness * (NJ * kD + JD.height / 2);
                return {
                  ...DD,
                  text: {
                    x: DD.text.x + sD / FD.width * 100,
                    y: DD.text.y + UD / FD.height * 100
                  }
                }
              }(DD.waypoint, this.waypointMarkerSize, this.viewport) : DD.waypoint,
              jD = (0, cJ.e)(uD, JD, this.viewport),
              tD = pD * pD * (3 - 2 * pD),
              eD = pD < 1 ? zD.x + (jD.x - zD.x) * tD : jD.x,
              yD = pD < 1 ? zD.y + (jD.y - zD.y) * tD : jD.y;
            FD.style.translate = `${eD}vw ${yD}vh`, kD.style.clipPath = `inset(${JD.top}px ${JD.x}px ${JD.bottom}px)`, YJ(sD, pD < 1 || !DD.waypoint.text), sD.style.opacity = String(1 - DD.waypoint.nearness), DD.waypoint.text && (sD.style.translate = `${DD.waypoint.text.x}vw ${DD.waypoint.text.y}vh`), UD.textContent !== DD.waypoint.name && (UD.textContent = DD.waypoint.name), this.markerIcon !== DD.waypoint.markerIcon && (this.markerIcon = DD.waypoint.markerIcon, FD.replaceChildren((0, CJ.b)(this.markerIcon))), xD.textContent !== DD.waypoint.distance && (xD.textContent = DD.waypoint.distance), YJ(dD, null === DD.waypoint.hint), null !== DD.waypoint.hint && dD.textContent !== DD.waypoint.hint && (dD.textContent = DD.waypoint.hint)
          }
        }
      }
      dispose() {
        var DD, JD;
        this.mountWaypointOrigin(null), this.render(null), null === (DD = this.stopLayout) || void 0 === DD || DD.call(this), this.stopLayout = null, null === (JD = this.stopWaypoint) || void 0 === JD || JD.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.ue = !0
      }
    }

    function YJ(DD, JD) {
      DD.hidden !== JD && (DD.hidden = JD)
    }
    const MJ = .55,
      NJ = .6;
    var aJ = FD(66923);
    const RJ = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class HJ {
      constructor(DD, JD, FD, kD) {
        this.map = DD, this.quests = JD, this.compass = FD, this.display = new EJ, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.ue = !1, this.snapshot = null, this.texts = new Map, this.translate = kD
      }
      setTranslator(DD, JD) {
        this.translate = DD, this.locale = JD, this.metresFormat = new Intl.NumberFormat(JD), this.texts.clear()
      }
      translateCached(DD, JD) {
        const FD = void 0 === JD ? DD : `${DD} ${JD}`;
        let kD = this.texts.get(FD);
        return void 0 === kD && (this.texts.size >= 500 && this.texts.clear(), kD = this.translate(DD, void 0 === JD ? void 0 : {
          distance: JD
        }), this.texts.set(FD, kD)), kD
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(DD, JD, FD) {
        if (this.ue) return;
        if (!DD) return this.snapshot = null, void this.display.render(null);
        const kD = this.map.getSnapshot().map,
          sD = FD.cameraHeading,
          xD = {
            ...this.display.compassSize,
            tanHalfFovX: FD.tanHalfFovX,
            pitch: FD.cameraPitch
          },
          dD = [];
        if (kD)
          for (const UD of this.compass.frame(DD, sD, JD)) {
            const DD = yD(UD.offset, xD);
            null !== DD && dD.push({
              ...UD,
              left: DD
            })
          }
        const uD = function(DD, JD) {
            const FD = [],
              kD = DD => "quest" === DD.kind ? DD.distance - 1 : DD.distance,
              sD = [...DD].sort(((DD, JD) => kD(DD) - kD(JD) || DD.id.localeCompare(JD.id)));
            for (const UD of sD) {
              let DD = !1;
              if ("quest" !== UD.kind)
                for (const kD of FD)
                  if (Math.abs(kD.left - UD.left) < JD) {
                    DD = !0;
                    break
                  } DD || FD.push(UD)
            }
            return FD
          }(dD, this.display.compassSpacing),
          pD = function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              FD = null;
            for (const kD of DD) Math.abs(kD.offset) <= JD && (!FD || kD.distance < FD.distance || kD.distance === FD.distance && Math.abs(kD.offset) < Math.abs(FD.offset)) && (FD = kD);
            return FD
          }(uD),
          zD = DD => {
            var JD;
            return null !== (JD = DD.displayName) && void 0 !== JD ? JD : this.translateCached(DD.nameKey)
          },
          jD = {
            compass: {
              markers: uD.map((DD => ({
                id: DD.id,
                icon: DD.icon,
                colour: DD.colour,
                name: zD(DD),
                left: DD.left
              }))),
              cardinals: aJ.b.map((DD => {
                let {
                  name: JD,
                  bearing: FD
                } = DD;
                const kD = yD(tD.d.computeShortestRotation(sD, FD), xD);
                return {
                  name: JD,
                  left: null !== kD && void 0 !== kD ? kD : 0,
                  hidden: null === kD
                }
              })),
              label: pD ? `${zD(pD)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",fD(pD.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== kD && void 0 !== kD && kD.background) {
          const JD = DD[0] - kD.mapOrigin[0],
            FD = DD[2] - kD.mapOrigin[2],
            {
              rotation: xD,
              transform: dD
            } = (0, UD.g)(JD, FD, sD, kD.background.bounds);
          jD.minimap = {
            transform: dD,
            iconRotation: -xD + "rad"
          };
          const [uD, pD] = (0, UD.e)(JD, FD, kD.background.bounds);
          jD.player = {
            left: uD,
            top: pD,
            hidden: uD < 0 || pD < 0 || uD > 100 || pD > 100,
            rotation: -xD + "rad"
          }
        }
        const {
          waypoint: eD
        } = this.quests.getSnapshot();
        if ("search" === (null === eD || void 0 === eD ? void 0 : eD.questMarkerIcon) && null !== kD && void 0 !== kD && kD.background) {
          const {
            bounds: DD
          } = kD.background, [JD, FD] = (0, UD.e)(eD.position[0] - kD.mapOrigin[0], eD.position[2] - kD.mapOrigin[2], DD);
          jD.searchArea = {
            left: JD,
            top: FD,
            width: 6400 / (DD.mapMaxX - DD.mapMinX),
            height: 6400 / (DD.mapMaxZ - DD.mapMinZ),
            shapeSeed: eD.nameKey
          }
        }
        const hD = this.quests.getNotificationSnapshot(),
          rD = "completion" === (null === hD || void 0 === hD ? void 0 : hD.phase) && !IJ(hD.kind);
        if (eD && !rD) {
          const JD = Math.hypot(...eD.position.map(((JD, FD) => JD - DD[FD]))),
            kD = Math.round(JD),
            sD = "talk" === eD.questMarkerIcon ? Math.min(1, Math.max(0, (10 - JD) / 5)) : 0,
            UD = FD.projectWorldPosToViewport(eD.position),
            xD = UD && FD.projectWorldPosToViewport([eD.position[0], eD.position[1] - 1, eD.position[2]]);
          jD.waypoint = {
            ...FD.projectWorldPosToScreenPos(eD.position),
            text: UD,
            nearness: sD * sD * (3 - 2 * sD),
            blockHeight: UD && xD ? xD.y - UD.y : null,
            name: this.translateCached(eD.nameKey),
            nameKey: eD.nameKey,
            markerIcon: eD.questMarkerIcon ? RJ[eD.questMarkerIcon] : "quest",
            popupToken: (null === hD || void 0 === hD ? void 0 : hD.waypointNameKey) === eD.nameKey ? hD.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(kD)),
            hint: "search" === eD.questMarkerIcon && Math.hypot(eD.position[0] - DD[0], eD.position[2] - DD[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = jD, this.display.render(jD)
      }
      dispose() {
        this.ue = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const oJ = "skyblockSkillsView";
    class gJ extends pD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          FD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD => DD,
          kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          sD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD => DD;
        super(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = JD, this.translate = FD, this.locale = kD, this.itemName = sD, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = DD => {
          this.selected = DD, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(DD, JD, FD) {
        this.translate = DD, JD !== this.locale && (this.numberFormat = new Intl.NumberFormat(JD)), this.locale = JD, this.itemName = FD, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(DD) {
        let JD = this.skillText.get(DD);
        return JD || (JD = {
          label: this.translate(`skyblockGame:${DD}`),
          description: this.translate(`skyblockGame:${DD}Description`)
        }, this.skillText.set(DD, JD)), JD
      }
      sources(DD) {
        if ("mining" === DD || "fishing" === DD) return this.buildSources(DD);
        let JD = this.sourceText.get(DD);
        return JD || (JD = this.buildSources(DD), this.sourceText.set(DD, JD)), JD
      }
      buildSources(DD) {
        const JD = this.translate;
        return "exploration" === DD ? [JD("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), JD("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === DD ? [JD("skyblockGame:logSource", {
          xp: this.number(eJ["Maple Log"])
        })] : "combat" === DD ? [JD("skyblockGame:creatureKillSource"), JD("skyblockGame:noEnvironmentalXp")] : "farming" === DD ? [JD("skyblockGame:cropSource", {
          xp: this.number(rJ["Wheat|FreshlyGrown"])
        }), JD("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), JD("skyblockGame:noYoungCropXp")] : Object.entries("mining" === DD ? hJ : GJ).map((DD => {
          let [FD, kD] = DD;
          return JD("skyblockGame:itemXpSource", {
            item: this.itemName(FD),
            xp: this.number(kD)
          })
        }))
      }
      number(DD) {
        return this.numberFormat.format(DD)
      }
      benefit(DD, JD) {
        const FD = xJ(DD, JD);
        return this.translate(FD.translationKey, {
          bonus: this.number(FD.percent)
        })
      }
      mj(DD) {
        if (!this.ue) {
          if ("snapshot" === DD.kind) this.progress = DD.progress, this.pending.clear(), this.recent = null;
          else if ("award" === DD.kind && this.progress) {
            const {
              award: JD
            } = DD;
            this.progress = {
              ...this.progress,
              [JD.skill]: JD.after
            };
            for (const [DD, kD] of this.pending) kD.skill === JD.skill && this.pending.delete(DD);
            const FD = JD.after.level > JD.before.level;
            this.recordGain(JD.skill, JD.amount, FD ? ++this.nextLevelUpToken : null), FD && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: JD.skill,
              beforeLevel: JD.before.level,
              level: JD.after.level
            })
          } else {
            if ("rejectBlock" === DD.kind) return void this.rejectBlock(DD.position);
            if ("open" === DD.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(DD, JD, FD) {
        if (!this.progress || this.ue || FD) return;
        const kD = function(DD, JD) {
          const FD = DD.split("|")[0];
          return "Air" === JD || JD === `Barkless ${DD}` ? Object.hasOwn(eJ, FD) ? {
            skill: "foraging",
            amount: eJ[FD]
          } : "Air" !== JD ? null : Object.hasOwn(hJ, DD) ? {
            skill: "mining",
            amount: hJ[DD]
          } : zJ(DD) ? {
            skill: "farming",
            amount: 10
          } : tJ(DD) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(rJ, DD) ? {
            skill: "farming",
            amount: rJ[DD]
          } : Object.hasOwn(MD, DD) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(JD, "Air");
        if (!kD) return;
        const sD = DD.join(",");
        if (this.pending.has(sD)) return;
        const UD = this.predictedProgress(kD.skill).totalXp + kD.amount;
        Number.isSafeInteger(UD) && (this.pending.set(sD, {
          ...kD,
          expires: this.now() + 2e3
        }), this.recordGain(kD.skill, 0), this.emit())
      }
      rejectBlock(DD) {
        this.pending.delete(DD.join(",")) && this.emit()
      }
      Yj() {
        if (this.ue) return;
        let DD = !1;
        for (const [JD, FD] of this.pending) FD.expires <= this.now() && (this.pending.delete(JD), DD = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, DD = !0), DD && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(DD, JD) {
        var FD, kD;
        let sD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const UD = (null === (FD = this.recent) || void 0 === FD ? void 0 : FD.skill) === DD && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          xD = (null === (kD = this.recent) || void 0 === kD ? void 0 : kD.skill) === DD && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: DD,
          confirmed: UD + JD,
          expires: this.now() + 3e3,
          levelUpToken: null !== sD && void 0 !== sD ? sD : xD
        }
      }
      pendingXp(DD) {
        let JD = 0;
        for (const FD of this.pending.values()) FD.skill === DD && (JD += FD.amount);
        return JD
      }
      predictedProgress(DD) {
        const JD = this.progress[DD],
          FD = this.pendingXp(DD);
        return FD ? uJ(JD.totalXp + FD, DD) : JD
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var DD, JD, FD;
        const kD = this.progress ? XD.map((DD => {
            const JD = this.predictedProgress(DD);
            return {
              ...this.text(DD),
              icon: BJ[DD],
              benefit: this.benefit(DD, JD.level),
              sources: this.sources(DD),
              id: DD,
              selected: DD === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(JD.level)
              }),
              xp: null === JD.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(JD.xpIntoLevel),
                target: this.number(JD.xpForNextLevel)
              }),
              percent: null === JD.xpForNextLevel ? 100 : Math.min(100, JD.xpIntoLevel / JD.xpForNextLevel * 100)
            }
          })) : [],
          sD = kD.find((DD => {
            var JD;
            return DD.id === (null === (JD = this.recent) || void 0 === JD ? void 0 : JD.skill)
          })),
          UD = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: kD,
          detail: null !== (DD = kD.find((DD => DD.selected))) && void 0 !== DD ? DD : null,
          overallLevel: this.progress ? XD.reduce(((DD, JD) => DD + this.predictedProgress(JD).level), 0) : null,
          hud: sD && UD > 0 ? {
            skill: sD,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(UD)
            }),
            levelUpToken: null !== (JD = null === (FD = this.recent) || void 0 === FD ? void 0 : FD.levelUpToken) && void 0 !== JD ? JD : null,
            colour: SJ(sD.id)
          } : null
        }
      }
    }
    const vJ = Math.max(1600, 600, 950) + 400,
      PJ = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      lJ = "skyblockQuestsView",
      OJ = "skyblockQuestNotificationView";
    class QJ extends pD {
      constructor(DD, JD, FD) {
        let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          dD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(DD, sD, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = JD, this.translate = FD, this.now = UD, this.locale = xD, this.publishNotification = dD, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
          enabled: !1,
          open: !1,
          active: [],
          completed: [],
          completedExpanded: !1,
          detail: null,
          tracked: null,
          trackedStepPulse: 0,
          waypoint: null,
          compassTarget: null
        }, this.getNotificationSnapshot = () => this.notificationSnapshot, this.showTracked = () => {
          var DD, JD;
          this.selected = null !== (DD = null === (JD = this.authoritative) || void 0 === JD ? void 0 : JD.trackedQuestId) && void 0 !== DD ? DD : null, this.show()
        }, this.select = DD => {
          this.selected = DD, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const DD = this.snapshot.detail;
          !this.ue && null !== DD && void 0 !== DD && DD.canTrack && (this.trackReplyDeadline = this.now() + kD.d, this.requestTracking(DD.id), this.emit())
        }, this.viewDialogue = () => {
          const DD = this.snapshot.detail;
          var JD;
          DD && (null === (JD = this.onViewDialogue) || void 0 === JD || JD.call(this, DD.id))
        }, this.notifications = new nJ(UD, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var DD, JD;
        return null !== (DD = null === (JD = this.authoritative) || void 0 === JD ? void 0 : JD.trackedQuestId) && void 0 !== DD ? DD : null
      }
      notify(DD) {
        !this.ue && this.notifications.enqueue(DD) && this.emitNotification()
      }
      setNotificationsHeld(DD) {
        (this.notifications.setHeld(DD) || DD) && this.emitNotification()
      }
      Yj() {
        var DD, JD;
        if (this.ue) return;
        this.notifications.Yj() && this.emitNotification();
        let FD = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, FD = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, FD = !0);
        const kD = XJ(this.authoritative);
        null !== kD && void 0 !== kD && null !== (DD = kD.questClock) && void 0 !== DD && DD.running && this.clockText(kD) !== (null === (JD = this.snapshot.tracked) || void 0 === JD ? void 0 : JD.clock) && (FD = !0), FD && this.emit()
      }
      setTranslator(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = DD, this.locale = JD, this.emitNotification(), this.emit()
      }
      mj(DD) {
        if (!this.ue)
          if ("completion" === DD.kind) this.notify(DD.questCompletion);
          else if ("landmark" === DD.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: DD.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === DD.kind) {
          var JD, FD, kD;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: DD.npcNoteTitleKey,
            textKey: DD.npcNoteTextKey,
            params: null !== (JD = DD.npcNoteParams) && void 0 !== JD ? JD : {},
            nameKeys: null !== (FD = DD.npcNoteNameKeys) && void 0 !== FD ? FD : {},
            iconItem: null !== (kD = DD.npcNoteIconItem) && void 0 !== kD ? kD : null
          })
        } else if ("open" === DD.kind) this.show();
        else if ("guidance" === DD.kind) this.waypoint = DD.waypoint, this.compassTarget = DD.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === DD.kind) {
          this.authoritative = DD.snapshot, this.notifications.Yj() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const JD = this.trackedStepPulse;
          this.updateTrackedStepPulse(DD.snapshot), this.emit(), this.trackedStepPulse > JD && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.ue || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var DD;
        return null !== (DD = this.translateWithIcons) && void 0 !== DD ? DD : this.translate
      }
      clockText(DD) {
        const JD = DD.questClock;
        if (!JD) return null;
        const FD = JD.elapsedMs + (JD.running ? this.now() - this.receivedAt : 0);
        return void 0 === JD.countdownFromMs ? iD(FD, !1) : iD(1e3 * Math.ceil(Math.max(0, JD.countdownFromMs - FD) / 1e3), !1)
      }
      updateTrackedStepPulse(DD) {
        var JD, FD, kD;
        const sD = XJ(DD);
        if (!sD) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const UD = DD => sD.subquests.filter((JD => DD(JD.status))).map((DD => DD.id)),
          xD = UD((DD => "completed" === DD || "skipped" === DD)),
          dD = UD((DD => "locked" !== DD)),
          uD = (null === (JD = this.trackedSteps) || void 0 === JD ? void 0 : JD.questId) === sD.id && sD.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (uD) {
          const DD = xD.filter((DD => !uD.finished.has(DD))),
            JD = UD((DD => "active" === DD || "ready" === DD)).filter((DD => !uD.unlocked.has(DD)));
          DD.length > 0 && this.trackedStepPulse++, (DD.length > 0 || JD.length > 0) && (this.trackedChange = {
            finished: new Set(DD),
            unlocked: new Set(JD),
            expiresAt: this.now() + vJ
          })
        } else {
          var pD;
          this.trackedStepPulse = (null === (pD = this.trackedSteps) || void 0 === pD ? void 0 : pD.questId) === sD.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: sD.id,
          progress: sD.progress,
          finished: new Set([...null !== (FD = null === uD || void 0 === uD ? void 0 : uD.finished) && void 0 !== FD ? FD : [], ...xD]),
          unlocked: new Set([...null !== (kD = null === uD || void 0 === uD ? void 0 : uD.unlocked) && void 0 !== kD ? kD : [], ...dD])
        }
      }
      entry(DD, JD) {
        var FD, kD;
        const sD = DD.id === (null === (FD = this.authoritative) || void 0 === FD ? void 0 : FD.trackedQuestId),
          UD = null !== this.trackReplyDeadline,
          xD = this.questTextTranslator(),
          dD = DD.subquests.map((JD => {
            var FD, kD, UD, dD, uD, pD;
            const zD = null !== (FD = JD.handInNpcName) && void 0 !== FD ? FD : DD.giverName,
              jD = this.translate("skyblockGame:progress", {
                current: JD.progress.toLocaleString(this.locale),
                target: JD.target.toLocaleString(this.locale)
              }),
              tD = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: zD ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [JD.status],
              eD = "active" === JD.status || "ready" === JD.status;
            return {
              id: JD.id,
              name: fJ(xD, JD.nameKey, JD.nameParams),
              description: fJ(xD, JD.descriptionKey, JD.descriptionParams),
              progress: jD,
              status: JD.status,
              statusLabel: tD ? this.translate(tD, {
                npc: zD
              }) : jD,
              iconItem: eD && null !== (kD = JD.questIconItem) && void 0 !== kD ? kD : null,
              barPercent: "active" === JD.status && JD.showsProgressBar ? Math.min(100, 100 * JD.progress / JD.target) : null,
              justFinished: sD && null !== (UD = null === (dD = this.trackedChange) || void 0 === dD ? void 0 : dD.finished.has(JD.id)) && void 0 !== UD && UD,
              justUnlocked: sD && null !== (uD = null === (pD = this.trackedChange) || void 0 === pD ? void 0 : pD.unlocked.has(JD.id)) && void 0 !== uD && uD
            }
          }));
        return {
          id: DD.id,
          name: fJ(xD, DD.nameKey, DD.nameParams),
          description: fJ(xD, DD.descriptionKey, DD.descriptionParams),
          progress: JD ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: DD.progress.toLocaleString(this.locale),
            target: DD.target.toLocaleString(this.locale)
          }),
          completed: JD,
          tracked: sD,
          selected: DD.id === this.selected,
          canTrack: !JD && !sD && !UD,
          trackLabel: this.translate(sD ? "skyblockGame:trackingQuest" : UD ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== DD.id,
          subquests: dD,
          focusStep: null !== (kD = dD.find((DD => null !== DD.barPercent))) && void 0 !== kD ? kD : null,
          clock: this.clockText(DD)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var DD, JD, FD, kD, sD, UD, xD, dD, uD, pD;
        const zD = [...null !== (DD = null === (JD = this.authoritative) || void 0 === JD ? void 0 : JD.active) && void 0 !== DD ? DD : [], ...null !== (FD = null === (kD = this.authoritative) || void 0 === kD ? void 0 : kD.completed) && void 0 !== FD ? FD : []];
        var jD, tD, eD, yD;
        zD.some((DD => DD.id === this.selected)) || (this.selected = null !== (jD = null !== (tD = null === (eD = this.authoritative) || void 0 === eD ? void 0 : eD.trackedQuestId) && void 0 !== tD ? tD : null === (yD = zD[0]) || void 0 === yD ? void 0 : yD.id) && void 0 !== jD ? jD : null);
        const hD = null !== (sD = null === (UD = this.authoritative) || void 0 === UD ? void 0 : UD.active.map((DD => this.entry(DD, !1)))) && void 0 !== sD ? sD : [];
        hD.sort(((DD, JD) => Number(JD.tracked) - Number(DD.tracked)));
        const rD = null !== (xD = null === (dD = this.authoritative) || void 0 === dD ? void 0 : dD.completed.map((DD => this.entry(DD, !0)))) && void 0 !== xD ? xD : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: hD,
          completed: rD,
          completedExpanded: this.completedExpanded,
          detail: null !== (uD = [...hD, ...rD].find((DD => DD.selected))) && void 0 !== uD ? uD : null,
          tracked: null !== (pD = hD.find((DD => DD.tracked))) && void 0 !== pD ? pD : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function XJ(DD) {
      var JD;
      return null !== (JD = null === DD || void 0 === DD ? void 0 : DD.active.find((JD => JD.id === DD.trackedQuestId))) && void 0 !== JD ? JD : null
    }
    const wJ = "skyblockDungeonsView";
    class WJ extends pD {
      constructor(DD, JD) {
        let FD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = JD, this.locale = FD, this.requestEnter = kD, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = DD => {
          this.selected = DD, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const DD = this.pickerEntry(),
            JD = null === DD || void 0 === DD ? void 0 : DD.difficulties[this.pageIndex];
          void 0 !== JD && null !== JD.unlockedBoss && (this.close(), this.requestEnter(DD.id, JD.difficulty))
        }
      }
      setTranslator(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = DD, this.locale = JD, this.emit()
      }
      mj(DD) {
        var JD, FD;
        if (!this.ue) return "open" === DD.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== DD.kind ? "snapshot" === DD.kind && (this.authoritative = DD.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (JD = null === (FD = this.pickerEntry()) || void 0 === FD ? void 0 : FD.difficulties.length) && void 0 !== JD ? JD : 1) - 1)), null === DD.snapshot && this.open ? this.close() : this.emit()) : this.choose(DD.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(DD) {
        var JD;
        const FD = null === (JD = this.authoritative) || void 0 === JD ? void 0 : JD.dungeons.find((JD => JD.id === DD));
        void 0 !== FD ? this.open && this.pickerDungeonId === DD || (this.pickerDungeonId = DD, this.pageIndex = Math.max(0, FD.difficulties.findLastIndex((DD => null !== DD.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${DD}`)
      }
      turnTo(DD) {
        var JD, FD;
        const kD = null !== (JD = null === (FD = this.pickerEntry()) || void 0 === FD ? void 0 : FD.difficulties.length) && void 0 !== JD ? JD : 0;
        DD < 0 || DD >= kD || DD === this.pageIndex || (this.pageIndex = DD, this.emit())
      }
      pickerEntry() {
        var DD, JD;
        return null !== (DD = null === (JD = this.authoritative) || void 0 === JD ? void 0 : JD.dungeons.find((DD => DD.id === this.pickerDungeonId))) && void 0 !== DD ? DD : null
      }
      difficulty(DD) {
        const JD = DD.completions > 0,
          FD = null === DD.bestMs ? null : iD(DD.bestMs);
        return {
          difficulty: DD.difficulty,
          label: this.translate(bD[DD.difficulty]),
          colour: TD[DD.difficulty],
          beaten: JD,
          bestTime: FD,
          completions: DD.completions,
          summary: JD ? [null === FD ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: FD
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: DD.completions.toLocaleString(this.locale)
          })].filter((DD => null !== DD)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(DD) {
        const JD = DD.difficulties.map((DD => this.difficulty(DD))),
          FD = JD.filter((DD => DD.beaten)).length;
        return {
          id: DD.id,
          name: this.translate(DD.nameKey),
          selected: DD.id === this.selected,
          beatenSummary: `${FD} / ${JD.length}`,
          difficulties: JD
        }
      }
      picker() {
        const DD = this.pickerEntry();
        if (null === DD || 0 === DD.difficulties.length) return null;
        const JD = DD.difficulties.map(((JD, FD) => {
          var kD, sD, UD, xD;
          const dD = JD.unlockedBoss,
            uD = null === dD ? this.lockedHint(DD, FD) : null;
          return {
            ...this.difficulty(JD),
            unlocked: null !== dD,
            bossName: null === dD ? null : this.translate(dD.bossNameKey),
            bossMobType: null !== (kD = null === dD || void 0 === dD ? void 0 : dD.bossMobType) && void 0 !== kD ? kD : null,
            bossMobVariation: null !== (sD = null === dD || void 0 === dD ? void 0 : dD.bossMobVariation) && void 0 !== sD ? sD : null,
            lockedHint: null !== (UD = null === uD || void 0 === uD ? void 0 : uD.text) && void 0 !== UD ? UD : null,
            lockedHintHighlight: null !== (xD = null === uD || void 0 === uD ? void 0 : uD.highlight) && void 0 !== xD ? xD : null,
            current: FD === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(DD.nameKey),
          pages: JD,
          page: JD[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < JD.length - 1
        }
      }
      lockedHint(DD, JD) {
        var FD, kD, sD;
        if (0 === JD && "number" === typeof DD.combatLevelLock) {
          const JD = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: DD.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: JD,
            colour: SJ("combat"),
            icon: BJ.combat
          })
        }
        const UD = null !== (FD = null === (kD = this.authoritative) || void 0 === kD ? void 0 : kD.dungeons) && void 0 !== FD ? FD : [],
          xD = JD > 0 ? DD : null !== (sD = UD[UD.indexOf(DD) - 1]) && void 0 !== sD ? sD : null,
          dD = JD > 0 ? DD.difficulties[JD - 1] : null === xD || void 0 === xD ? void 0 : xD.difficulties[0];
        if (null === xD || void 0 === dD) return null;
        const uD = this.translate(xD.nameKey);
        if (null === dD.unlockedBoss) return xD === DD ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, dD.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: uD
        }, dD.difficulty);
        const pD = this.translate(dD.unlockedBoss.bossNameKey);
        return xD === DD ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: pD
        }, dD.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: pD,
            dungeon: uD
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(DD, JD, FD) {
        return this.hintHighlighting(DD, JD, "difficulty", {
          name: this.translate(bD[FD]),
          colour: TD[FD],
          icon: null
        })
      }
      hintHighlighting(DD, JD, FD, kD) {
        let {
          name: sD,
          colour: UD,
          icon: xD
        } = kD;
        const dD = this.translate(DD, {
          ...JD,
          [FD]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(DD, {
            ...JD,
            [FD]: sD
          }),
          highlight: 2 === dD.length ? {
            before: dD[0],
            name: sD,
            after: dD[1],
            colour: UD,
            icon: xD
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var DD, JD, FD;
        const kD = null !== (DD = null === (JD = this.authoritative) || void 0 === JD ? void 0 : JD.dungeons) && void 0 !== DD ? DD : [];
        var sD, UD;
        kD.some((DD => DD.id === this.selected)) || (this.selected = null !== (sD = null === (UD = kD[0]) || void 0 === UD ? void 0 : UD.id) && void 0 !== sD ? sD : null);
        const xD = kD.map((DD => this.entry(DD)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: xD,
          detail: null !== (FD = xD.find((DD => DD.selected))) && void 0 !== FD ? FD : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const AJ = ["mining", "farming", "foraging", "fishing", "combat"],
      DF = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      JF = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function FF() {
      for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
      return JD.map(((DD, JD) => ({
        amount: DD,
        coins: DF[JD],
        xp: JF[JD]
      })))
    }
    const kF = FF(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      sF = FF(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      UF = FF(50, 100, 250, 500, 1e3, 2500, 5e3),
      xF = FF(25, 50, 100, 250, 500, 1e3),
      dF = FF(10, 25, 50, 100, 250, 500, 1e3),
      uF = FF(1, 5, 10, 25, 50);

    function pF(DD, JD) {
      return {
        id: DD,
        category: "fishing",
        item: JD,
        drops: [JD],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dF
      }
    }
    const zF = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: sF
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: UF
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: UF
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: xF
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: xF
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: sF
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: kF
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: kF
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: kF
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: UF
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: sF
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: sF
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: sF
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: UF
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: UF
      }, pF("wheatfish", "Wheatfish"), pF("darter", "Darter"), pF("sunset_minnow", "Sunset Minnow"), pF("root_flounder", "Root Flounder"), pF("greenfin_loach", "Greenfin Loach"), pF("red_strongfish", "Red Strongfish"), pF("green_strongfish", "Green Strongfish"), pF("boomerang_fish", "Boomerang Fish"), pF("seahorse", "Seahorse"), pF("spined_stickleback", "Spined Stickleback"), pF("moon_strongfish", "Moon Strongfish"), pF("boulder_bass", "Boulder Bass"), pF("grass_snapper", "Grass Snapper"), pF("crystal_wheatfish", "Crystalized Wheatfish", uF), pF("moonstone_pupfish", "Moonstone Pupfish", uF), pF("reedglass_minnow", "Reedglass Minnow"), pF("mangrove_herring", "Mangrove Herring"), pF("mudline_perch", "Mudline Perch"), pF("coastal_mullet", "Coastal Mullet"), pF("reef_sardine", "Reef Sardine"), pF("root_perch", "Root Perch"), pF("driftwood_catfish", "Driftwood Catfish"), pF("aether_minnow", "Aether Minnow"), pF("needlefish", "Tri-Pointed Needlefish"), pF("threadfin_bream", "Threadfin Bream"), pF("mudbelly_tilapia", "Mudbelly Tilapia"), pF("rotslab_eel", "Rotslab Eel"), pF("polarflash_electron", "Polarflash Electron"), pF("mireback_carp", "Mireback Carp"), pF("blackwater_bream", "Blackwater Bream"), pF("stone_grouper", "Stone Grouper"), pF("shadeback_ray", "Shadeback Ray"), pF("glacial_silverfish", "Glacial Silverfish"), pF("hatchetfish", "Hatchetfish"), pF("moonlit_boomerang", "Moonlit Boomerang Fish"), pF("murkborne_ray", "Murkborne Ray"), pF("bamboo_catfish", "Bamboo Catfish"), pF("mossback_arapaima", "Mossback Arapaima"), pF("murk_stingray", "Murk Stingray"), pF("channel_sawfish", "Channel Sawfish"), pF("boned_sturgeon", "Boned Sturgeon"), pF("oarfish", "Oarfish"), pF("snakehead", "Snakehead", uF), pF("eldertide_leviathan", "Eldertide Leviathan", uF), pF("pithead", "Pithead"), pF("electric_eel", "Electric Eel"), pF("shadow_darter", "Shadow Darter"), pF("abyss_carp", "Abyss Carp"), pF("nomai_moray", "Nomai Moray"), pF("silver_dragonfish", "Silver Dragonfish"), pF("giant_moray", "Giant Moray"), pF("coelacanth", "Coelacanth", uF), pF("frost_herring", "Frost Herring"), pF("permafrost_halibut", "Permafrost Halibut"), pF("glacial_lanternfish", "Glacial Lanternfish"), pF("frozen_grenadier", "Frozen Grenadier"), pF("blackfin_icefish", "Blackfin Icefish"), pF("moonfish", "Moonfish"), pF("alpha_strongfish", "Alpha Moon Strongfish"), pF("deep_lanternfish", "Deepwater Lanternfish", uF), pF("pearlescent_moonfish", "Pearlescent Moonfish", uF), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: sF
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: xF
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: xF
      }],
      jF = (new Map(zF.map((DD => [DD.id, DD]))), new Map),
      tF = new Map;
    for (const Rd of zF) {
      for (const [DD, JD] of Object.entries(null !== (eF = Rd.blocks) && void 0 !== eF ? eF : {})) {
        var eF;
        jF.set(DD, {
          collection: Rd,
          amount: JD
        })
      }
      for (const DD of null !== (yF = Rd.drops) && void 0 !== yF ? yF : []) {
        var yF;
        tF.set(DD, Rd)
      }
    }

    function hF(DD, JD) {
      let FD = 0;
      for (; FD < DD.tiers.length && JD >= DD.tiers[FD].amount;) FD++;
      return FD
    }
    const rF = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function GF(DD) {
      return rF[DD - 1]
    }
    const BF = "skyblockCollectionsView";
    class LF extends pD {
      constructor(DD, JD) {
        let FD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD => DD;
        super(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = JD, this.locale = FD, this.itemName = kD, this.counts = null, this.category = "mining", this.selected = zF[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = DD => {
          this.category = DD, this.selected = this.inCategory(DD)[0].id, this.emit()
        }, this.select = DD => {
          this.selected = DD, this.emit()
        }
      }
      setTranslator(DD, JD, FD) {
        this.translate = DD, this.locale = JD, this.itemName = FD, this.emit()
      }
      mj(DD) {
        if (!this.ue)
          if ("collOpen" !== DD.kind) {
            (DD.collFull || null === this.counts) && (this.counts = new Map);
            for (const [JD, FD] of DD.collCounts) this.counts.set(JD, FD);
            this.emit()
          } else this.show()
      }
      dispose() {
        this.counts = null, super.dispose()
      }
      isEnabled() {
        return null !== this.counts
      }
      buildSnapshot() {
        var DD;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const JD = this.inCategory(this.category).map((DD => this.collectionView(DD))),
          FD = zF.reduce(((DD, JD) => DD + this.tierOf(JD)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: AJ.map((DD => this.categoryView(DD))),
          collections: JD,
          detail: null !== (DD = JD.find((DD => DD.selected))) && void 0 !== DD ? DD : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(FD)
          })
        }
      }
      categoryView(DD) {
        const JD = this.inCategory(DD),
          FD = JD.reduce(((DD, JD) => DD + this.tierOf(JD)), 0),
          kD = JD.reduce(((DD, JD) => DD + JD.tiers.length), 0);
        return {
          id: DD,
          label: this.translate(`skyblockGame:${DD}`),
          icon: BJ[DD],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(FD),
            target: this.number(kD)
          }),
          selected: DD === this.category
        }
      }
      collectionView(DD) {
        var JD, FD;
        const kD = null !== (JD = this.counts.get(DD.id)) && void 0 !== JD ? JD : 0,
          sD = hF(DD, kD),
          UD = null !== (FD = DD.tiers[sD]) && void 0 !== FD ? FD : null,
          xD = 0 === sD ? 0 : DD.tiers[sD - 1].amount;
        return {
          id: DD.id,
          name: this.itemName(DD.item),
          icon: DD.item,
          selected: DD.id === this.selected,
          locked: 0 === kD,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(kD)
          }),
          tier: 0 === sD ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(sD),
          percent: null === UD ? 100 : Math.min(100, (kD - xD) / (UD.amount - xD) * 100),
          progress: null === UD ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(kD),
            target: this.number(UD.amount)
          }),
          nextReward: null === UD ? null : this.reward(DD, UD.coins, UD.xp)
        }
      }
      reward(DD, JD, FD) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(JD),
          xp: this.number(FD),
          skill: this.translate(`skyblockGame:${DD.category}`)
        })
      }
      tierLabel(DD) {
        return this.translate("skyblockGame:collectionTier", {
          tier: GF(DD)
        })
      }
      tierOf(DD) {
        var JD;
        return hF(DD, null !== (JD = this.counts.get(DD.id)) && void 0 !== JD ? JD : 0)
      }
      inCategory(DD) {
        return zF.filter((JD => JD.category === DD))
      }
      number(DD) {
        return DD.toLocaleString(this.locale)
      }
    }
    const SF = "skyblockPortalTransitView",
      fF = "skyblockPortalArrival";
    class nF {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.zj = DD, this.storage = JD, this.now = FD, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      mj(DD) {
        const JD = {
          zoneNameKey: DD.transitZoneNameKey,
          variation: DD.transitZoneVariation,
          colour: DD.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(fF, JD), this.show("departure", JD.zoneNameKey, JD.colour, DD.transitDurationMs, DD.transitDurationMs + 1500, (() => {
          this.storage.removeItem(fF)
        }))
      }
      resumeArrival(DD) {
        const JD = this.storage.getItem(fF);
        this.storage.removeItem(fF), null === JD || JD.variation !== DD || this.now() - JD.departedAt > 3e4 || this.show("arrival", JD.zoneNameKey, JD.colour, 3200, 2e4)
      }
      finishArrival(DD) {
        var JD;
        "arrival" === (null === (JD = this.view) || void 0 === JD ? void 0 : JD.phase) && this.view.token === DD && (this.clearTimer(), this.view = null, this.zj(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(DD, JD, FD, kD, sD, UD) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: DD,
          zoneNameKey: JD,
          colour: FD,
          durationMs: kD
        }, this.zj(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.zj(null), null === UD || void 0 === UD || UD()
        }), sD)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const qF = "skyblockDailyRewardView",
      IF = "skyblockDailyRewardCoin";
    class cF {
      constructor(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          xD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          dD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          uD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.zj = DD, this.isBusy = JD, this.holdQuestPopups = FD, this.onHeldCoinsChanged = kD, this.onCoinLanded = sD, this.onStarted = UD, this.onFinished = xD, this.onItemLanded = dD, this.now = uD, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var DD, JD;
        return null !== (DD = null === (JD = this.playing) || void 0 === JD ? void 0 : JD.view) && void 0 !== DD ? DD : null
      }
      getHeldCoins() {
        var DD, JD;
        let FD = 0;
        for (const kD of this.held) FD += kD.coins;
        return FD - (null !== (DD = null === (JD = this.playing) || void 0 === JD ? void 0 : JD.released) && void 0 !== DD ? DD : 0)
      }
      mj(DD) {
        "dailyRewardClaimed" !== DD.kind ? (this.queue.push(DD), this.Yj()) : this.held.push({
          coins: DD.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Yj() {
        const DD = this.now();
        if (null === this.playing) return this.releaseUnshown(DD), void this.startNext(DD);
        const JD = this.playing,
          FD = DD - JD.startedAt,
          kD = JD.view.flyingCoins,
          sD = function(DD, JD) {
            let FD = 0;
            for (; FD < JD && ZF(FD, JD) <= DD;) FD++;
            return FD
          }(FD, kD);
        if (sD !== JD.landed) {
          for (let DD = sD - JD.landed > 2 ? sD - 1 : JD.landed; DD < sD; DD++) this.onCoinLanded(DD, kD);
          JD.landed = sD, JD.released = Math.round(JD.view.coins * sD / kD), this.onHeldCoinsChanged()
        }
        for (; JD.itemsLanded < JD.view.items.length && 2e3 + 160 * JD.itemsLanded + 630 <= FD;) this.onItemLanded(JD.itemsLanded), JD.itemsLanded++;
        FD >= JD.view.durationMs && (this.finish(), this.startNext(DD))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.zj(null)
      }
      startNext(DD) {
        if (0 === this.queue.length || this.isBusy()) return;
        const JD = this.queue.shift();
        this.token++;
        const FD = {
          token: this.token,
          day: JD.dailyRewardDay,
          coins: JD.dailyRewardCoins,
          items: JD.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: JD.dailyRewardDay === CD ? 24 : 14
        };
        this.playing = {
          view: FD,
          startedAt: DD,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.zj(FD), this.onStarted(FD)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.zj(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(DD) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const JD = this.held.length;
        this.held = this.held.filter((JD => DD - JD.receivedAt < 6e4)), this.held.length !== JD && this.onHeldCoinsChanged()
      }
    }

    function CF(DD, JD) {
      return 450 + 715 * DD / (JD - 1)
    }

    function ZF(DD, JD) {
      return CF(DD, JD) + 650
    }
    const VF = "skyblockMailboxView";
    class bF {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.zj = DD, this.isBusy = JD, this.onStarted = FD, this.now = kD, this.waiting = [], this.playing = null, this.token = 0, this.itemName = DD => DD
      }
      getSnapshot() {
        var DD, JD;
        return null !== (DD = null === (JD = this.playing) || void 0 === JD ? void 0 : JD.view) && void 0 !== DD ? DD : null
      }
      setItemName(DD) {
        this.itemName = DD
      }
      mj(DD) {
        this.waiting.push(...DD.mailLetters), this.Yj()
      }
      Yj() {
        const DD = this.now();
        null !== this.playing && DD - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.zj(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(DD)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.zj(null)
      }
      start(DD) {
        const JD = this.waiting.slice(0, 3);
        this.token++;
        const FD = {
          token: this.token,
          letters: JD.map((DD => this.toView(DD))),
          more: this.waiting.length - JD.length,
          durationMs: 4500 + 700 * JD.length
        };
        this.waiting = [], this.playing = {
          view: FD,
          startedAt: DD
        }, this.zj(FD), this.onStarted(FD)
      }
      toView(DD) {
        return {
          coins: DD.mailCoins,
          items: DD.mailItems.map((DD => {
            var JD;
            return {
              itemName: DD.mailItemName,
              amount: DD.mailItemAmount,
              label: null !== (JD = DD.mailItemLabel) && void 0 !== JD ? JD : this.itemName(DD.mailItemName)
            }
          })),
          reasonKey: DD.mailReasonKey,
          reasonParams: DD.mailReasonParams
        }
      }
    }
    const TF = "skyblockQuestGraphView",
      iF = "skyblockDevQuestJump";

    function mF(DD) {
      if (0 === DD.length) return "";
      const JD = [`M ${DD[0].x} ${DD[0].y}`];
      for (let kD = 1; kD < DD.length - 1; kD++) {
        const FD = DD[kD + 1];
        JD.push(`Q ${DD[kD].x} ${DD[kD].y} ${(DD[kD].x+FD.x)/2} ${(DD[kD].y+FD.y)/2}`)
      }
      const FD = DD[DD.length - 1];
      return JD.push(`L ${FD.x} ${FD.y}`), JD.join(" ")
    }

    function KF(DD, JD) {
      return DD < JD ? `${DD}|${JD}` : `${JD}|${DD}`
    }
    class EF extends pD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          xD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          dD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(DD, FD, kD), this.translate = JD, this.requestJump = sD, this.requestArrive = UD, this.storage = xD, this.now = dD, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = DD => {
          DD !== this.hoveredId && (this.hoveredId = DD, this.emit())
        }, this.jump = DD => {
          this.close(), this.requestJump(DD)
        }
      }
      mj(DD) {
        if (!this.ue)
          if ("graph" !== DD.kind) {
            if ("jumping" === DD.kind) {
              const JD = {
                questId: DD.graphQuestId,
                variation: DD.graphVariation,
                completes: DD.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(iF, JD)
            }
          } else {
            const JD = ++this.graphCount;
            FD.e(161).then((() => FD(9203))).then((FD => {
              let {
                default: kD
              } = FD;
              this.ue || JD !== this.graphCount || (this.layout = function(DD, JD, FD) {
                var kD, sD;
                const UD = new DD.graphlib.Graph;
                UD.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), UD.setDefaultEdgeLabel((() => ({})));
                const xD = new Set;
                for (const zD of JD) xD.add(zD.graphQuestId), UD.setNode(zD.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const dD = FD.filter((DD => xD.has(DD.graphFromId) && xD.has(DD.graphToId) && DD.graphFromId !== DD.graphToId)),
                  uD = new Map;
                for (const zD of [...dD].sort(((DD, JD) => Number("awaits" === DD.graphEdgeKind) - Number("awaits" === JD.graphEdgeKind)))) {
                  const DD = KF(zD.graphFromId, zD.graphToId);
                  uD.has(DD) || (uD.set(DD, zD), UD.setEdge(zD.graphFromId, zD.graphToId))
                }
                DD.layout(UD);
                const pD = UD.graph();
                return {
                  width: Math.ceil(null !== (kD = pD.width) && void 0 !== kD ? kD : 0),
                  height: Math.ceil(null !== (sD = pD.height) && void 0 !== sD ? sD : 0),
                  nodes: JD.map((DD => {
                    var JD, FD;
                    const kD = UD.node(DD.graphQuestId);
                    return {
                      node: DD,
                      left: (null !== (JD = kD.x) && void 0 !== JD ? JD : 0) - 95,
                      top: (null !== (FD = kD.y) && void 0 !== FD ? FD : 0) - 26
                    }
                  })),
                  edges: dD.map((DD => {
                    var JD;
                    const FD = uD.get(KF(DD.graphFromId, DD.graphToId)),
                      kD = null !== (JD = UD.edge(FD.graphFromId, FD.graphToId).points) && void 0 !== JD ? JD : [];
                    return {
                      edge: DD,
                      key: `${DD.graphFromId}|${DD.graphToId}|${DD.graphEdgeKind}`,
                      path: mF(FD.graphFromId === DD.graphFromId ? kD : [...kD].reverse())
                    }
                  })),
                  plans: new Map(JD.map((DD => [DD.graphQuestId, new Set([DD.graphQuestId, ...DD.graphPlanIds])])))
                }
              }(kD, DD.graphNodes, DD.graphEdges), this.show())
            })).catch((DD => {
              console.error("The quest graph could not be laid out", DD)
            }))
          }
      }
      resumeJump(DD) {
        const JD = this.storage.getItem(iF);
        this.storage.removeItem(iF), null === JD || JD.variation !== DD || this.now() - JD.departedAt > 6e4 || this.requestArrive(JD.questId, JD.completes)
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      dispose() {
        this.layout = null, this.hoveredId = null, super.dispose()
      }
      onClosed() {
        this.hoveredId = null
      }
      isEnabled() {
        return null !== this.layout
      }
      getPlan() {
        var DD, JD;
        return null !== (DD = null === this.hoveredId || null === (JD = this.layout) || void 0 === JD ? void 0 : JD.plans.get(this.hoveredId)) && void 0 !== DD ? DD : new Set
      }
      buildSnapshot() {
        const DD = this.layout;
        if (null === DD) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const JD = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: DD.width,
          height: DD.height,
          nodes: DD.nodes.map((DD => {
            let {
              node: FD,
              left: kD,
              top: sD
            } = DD;
            return {
              id: FD.graphQuestId,
              name: this.translate(FD.graphNameKey),
              detail: null === FD.graphGiverName ? FD.graphZoneId : `${FD.graphGiverName} \xb7 ${FD.graphZoneId}`,
              state: FD.graphState,
              left: kD,
              top: sD,
              inPlan: JD.has(FD.graphQuestId),
              hovered: FD.graphQuestId === this.hoveredId
            }
          })),
          edges: DD.edges.map((DD => {
            let {
              edge: FD,
              key: kD,
              path: sD
            } = DD;
            return {
              key: kD,
              kind: FD.graphEdgeKind,
              path: sD,
              inPlan: JD.has(FD.graphFromId) && JD.has(FD.graphToId)
            }
          })),
          planning: JD.size > 0
        }
      }
    }
    var YF = FD(42762);
    const MF = 250,
      NF = 2150,
      aF = -2.8,
      RF = 2.2,
      HF = -27,
      oF = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      gF = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      vF = Math.round(50 + 1e3 * (gF.delay + gF.period / 2)),
      PF = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      lF = Array.from({
        length: 26
      }, ((DD, JD) => {
        const FD = 2.39996 * JD,
          kD = .5 + .618034 * JD % 1 * .23,
          sD = JD % 3 !== 2;
        return {
          rune: sD ? PF[7 * JD % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(FD)*kD).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(FD)*kD).toFixed(3)})`,
            "--spin": 40 * (JD % 5 - 2) + "deg",
            "--size": (sD ? 1 + JD % 4 * .2 : .3 + JD % 2 * .15) + "rem",
            "--duration": `${(1.8+7*JD%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*JD%3).toFixed(2)}s`
          }
        }
      }));

    function OF(DD, JD) {
      return Array.from({
        length: 30 + 3 * DD + (JD ? 10 : 0)
      }, ((DD, JD) => {
        const FD = JD < 4,
          kD = FD ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          sD = FD ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          UD = FD ? 2.2 : .6 + Math.random(),
          xD = FD ? .3 : Math.random() < .5 ? .16 : .24,
          dD = FD ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": kD,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${sD.toFixed(2)}rem`,
          "--length": `${UD.toFixed(2)}rem`,
          "--width": `${xD}rem`,
          "--duration": `${Math.round(dD)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function QF(DD) {
      let {
        zeta: JD,
        period: FD
      } = DD;
      const kD = 2 * Math.PI / FD;
      return {
        w: kD,
        decay: JD * kD / Math.sqrt(1 - JD * JD)
      }
    }
    let XF = !1;

    function wF() {
      if (XF) return;
      XF = !0;
      const DD = document.createElement("style");
      DD.textContent = function() {
        const DD = QF(oF),
          JD = QF(gF),
          FD = JD => Math.exp(-DD.decay * JD) * Math.sin(DD.w * JD),
          kD = FD(Math.atan(DD.w / DD.decay) / DD.w),
          sD = .25,
          UD = 2.15,
          xD = Math.round(215),
          dD = [];
        for (let uD = 0; uD <= xD; uD++) {
          const DD = uD / xD * UD;
          let pD = Math.sin(Math.min(DD, sD) / sD * Math.PI / 2) ** 2,
            zD = 0,
            jD = 1,
            tD = 1 - .2 * pD,
            eD = 1;
          if (DD >= sD) {
            const xD = DD - sD,
              dD = Math.max(0, xD - .05);
            pD = Math.exp(-dD / .05), zD = FD(dD + oF.lead * (1 - Math.exp(-dD / oF.rush))) / kD;
            const uD = dD - gF.delay,
              yD = uD <= 0 ? 0 : 1 - Math.exp(-JD.decay * uD) * (Math.cos(JD.w * uD) + JD.decay / JD.w * Math.sin(JD.w * uD)),
              hD = Math.max(0, (DD - 1.77) / (UD - 1.77));
            jD = (1 + (gF.to - 1) * yD) * (1 + .08 * hD), tD = 1.1 + 1.5 * Math.exp(-xD / .07) + .3 * Math.exp(-(((1e3 * xD - vF) / 100) ** 2)) + .8 * hD, eD = 1 - hD ** 1.5
          }
          const yD = .15 * pD + aF * zD,
            hD = -.1 * pD + RF * zD,
            rD = 3 * pD + HF * zD;
          dD.push(`${(uD/xD*100).toFixed(3)}% { opacity: ${eD.toFixed(3)}; transform: translate(${yD.toFixed(3)}rem, ${hD.toFixed(3)}rem) rotate(${rD.toFixed(2)}deg) scale(${jD.toFixed(3)}); filter: brightness(${tD.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${dD.join(" ")} }`
      }(), document.head.append(DD)
    }
    const WF = "skyblockForgeView",
      AF = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Dk extends pD {
      constructor(DD, JD, FD, sD, UD) {
        super(DD, FD, sD), this.translate = JD, this.requestForge = UD, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (DD, JD) => {
          var FD, kD;
          null !== this.forging || (null !== (FD = this.owned[(0, YF.u)(JD, DD)]) && void 0 !== FD ? FD : 0) <= 0 || (this.selected[DD] = this.selected[DD] === JD ? null : JD, this.status = null, null === (kD = this.onPartSelected) || void 0 === kD || kD.call(this), this.emit())
        }, this.forge = DD => {
          var JD, FD;
          const sD = this.selectedParts();
          if (null === sD || this.awaitingReply || null !== this.forging || !this.open) return;
          const UD = (0, YF.q)(sD);
          if (null === UD || UD.coalCost > this.coal) return;
          const xD = this.preview(UD),
            dD = null !== (JD = null === (FD = this.onForgeStarted) || void 0 === FD ? void 0 : FD.call(this, xD.tier, xD.named, DD)) && void 0 !== JD ? JD : () => {};
          if (this.dropArrival(), DD) {
            const DD = {
              id: ++this.forgeId,
              preview: xD,
              timers: [],
              stopSounds: dD,
              landed: !1,
              reply: null
            };
            DD.timers.push(setTimeout((() => {
              DD.landed = !0, null !== DD.reply && (this.apply(DD.reply), DD.reply = null, this.emit())
            }), MF), setTimeout((() => {
              this.finishForge(DD)
            }), NF)), this.forging = DD
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kD.d), this.emit(), this.requestForge(sD)
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        var JD;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === DD.forgeMessageKind) return this.dropForge(), this.apply(DD), this.status = null, this.show(), void(null === (JD = this.onOpened) || void 0 === JD || JD.call(this));
        const FD = this.forging;
        if (null !== FD && null !== DD.forgeRefusalKey) this.dropForge();
        else if (null !== FD && !FD.landed) return void(FD.reply = DD);
        this.apply(DD), this.emit()
      }
      apply(DD) {
        if (this.owned = DD.forgeOwnedParts, this.coal = DD.forgeCoalOwned, this.keepSelectionOwned("open" === DD.forgeMessageKind), null !== DD.forgeForgedSwordId) {
          var JD;
          const FD = (0, YF.q)(DD.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (JD = null === FD || void 0 === FD ? void 0 : FD.displayName) && void 0 !== JD ? JD : ""
            }
          }
        } else null !== DD.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: DD.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(DD) {
        var JD;
        this.forging = null;
        const FD = this.selectedParts(),
          kD = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: DD.id,
          sameSword: null !== FD && (null === (JD = (0, YF.q)(FD)) || void 0 === JD ? void 0 : JD.displayName) === DD.preview.name,
          timer: kD
        }, this.emit()
      }
      dropForge() {
        const DD = this.forging;
        if (null !== DD) {
          this.forging = null;
          for (const JD of DD.timers) clearTimeout(JD);
          DD.stopSounds(), null !== DD.reply && this.apply(DD.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var DD, JD, FD;
        const kD = this.selectedParts(),
          sD = null === kD ? null : (0, YF.q)(kD),
          UD = null !== (DD = null === (JD = this.forging) || void 0 === JD ? void 0 : JD.preview) && void 0 !== DD ? DD : null === sD ? null : this.preview(sD);
        return {
          enabled: this.received,
          open: this.open,
          slots: YF.n.map((DD => ({
            kind: DD,
            label: this.translate(AF[DD]),
            parts: this.partsFor(DD)
          }))),
          coalOwned: this.coal,
          preview: UD,
          unformedSword: YF.j[null !== (FD = this.selected.Blade) && void 0 !== FD ? FD : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((DD => DD > 0)),
          canForge: null !== UD && !UD.coalShort && !this.awaitingReply && null === this.forging,
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          forging: null === this.forging ? null : {
            id: this.forging.id,
            preview: this.forging.preview
          },
          arriving: null === this.arriving ? null : {
            id: this.arriving.id,
            sameSword: this.arriving.sameSword
          }
        }
      }
      preview(DD) {
        return {
          name: DD.displayName,
          lore: DD.lore,
          baseSword: DD.baseSword,
          enchantmentTier: DD.enchantmentTier,
          tier: Number(DD.enchantmentTier.slice(-1)),
          named: DD.named,
          stats: this.stats(DD),
          effects: DD.effects,
          coalCost: DD.coalCost,
          coalShort: null === this.forging && DD.coalCost > this.coal
        }
      }
      partsFor(DD) {
        const JD = [];
        for (const kD of YF.h) {
          var FD;
          const sD = (0, YF.u)(kD, DD),
            UD = null !== (FD = this.owned[sD]) && void 0 !== FD ? FD : 0;
          UD > 0 && JD.push({
            material: kD,
            itemName: sD,
            owned: UD,
            selected: this.selected[DD] === kD,
            placeholder: !1
          })
        }
        if (0 === JD.length) {
          const FD = YF.h[0];
          JD.push({
            material: FD,
            itemName: (0, YF.u)(FD, DD),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return JD
      }
      stats(DD) {
        const JD = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${DD.powerMultiplier.toFixed(2)}`,
          better: DD.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${DD.damageMultiplier.toFixed(2)}`,
          better: DD.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/DD.cooldownMultiplier).toFixed(2)}`,
          better: DD.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${DD.knockbackMultiplier.toFixed(2)}`,
          better: DD.knockbackMultiplier > 1
        }];
        return DD.reachBonus > 0 && JD.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${DD.reachBonus.toFixed(1)}`,
          better: !0
        }), DD.damageReduction > 0 && JD.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*DD.damageReduction)}%`,
          better: !0
        }), JD
      }
      selectedParts() {
        const {
          Blade: DD,
          Guard: JD,
          Handle: FD
        } = this.selected;
        return null === DD || null === JD || null === FD ? null : {
          blade: DD,
          guard: JD,
          handle: FD
        }
      }
      keepSelectionOwned(DD) {
        for (const FD of YF.n) {
          var JD;
          const kD = this.selected[FD];
          if (null !== kD && (null !== (JD = this.owned[(0, YF.u)(kD, FD)]) && void 0 !== JD ? JD : 0) > 0) continue;
          if (!DD) {
            this.selected[FD] = null;
            continue
          }
          const sD = [...YF.h].reverse().find((DD => {
            var JD;
            return (null !== (JD = this.owned[(0, YF.u)(DD, FD)]) && void 0 !== JD ? JD : 0) > 0
          }));
          this.selected[FD] = null !== sD && void 0 !== sD ? sD : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Jk = "skyblockSmugglerView",
      Fk = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class kk extends pD {
      constructor(DD, JD, FD, sD, UD) {
        super(DD, FD, sD), this.translate = JD, this.requestBuy = UD, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = DD => DD, this.onBought = null, this.buy = DD => {
          const JD = this.deals[DD];
          void 0 !== JD && !this.awaitingReply && this.open && !this.soldOut.has(DD) && this.canAfford(JD) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kD.d), this.emit(), this.requestBuy(this.day, DD))
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        if (this.received = !0, this.day = DD.smugglerDay, this.deals = DD.smugglerDeals, this.rivets = DD.smugglerRivetsOwned, this.crests = DD.smugglerCrestsOwned, this.soldOut = new Set(DD.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + DD.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === DD.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = DD.smugglerBoughtSlot, null !== DD.smugglerBoughtSlot) {
          var JD, FD;
          const kD = this.deals[DD.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === kD ? "" : this.dealName(kD),
              amount: String(null !== (JD = null === kD || void 0 === kD ? void 0 : kD.smugglerDealAmount) && void 0 !== JD ? JD : 0)
            }
          }, this.boughtCount++, null === (FD = this.onBought) || void 0 === FD || FD.call(this)
        } else null !== DD.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: DD.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(DD, JD, FD) {
        this.translate = DD, void 0 !== FD && (this.itemName = FD), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(DD) {
        if (null !== DD.smugglerDealUniqueName) return DD.smugglerDealUniqueName;
        const JD = Fk[DD.smugglerDealItem];
        return void 0 === JD ? this.itemName(DD.smugglerDealItem) : this.translate(JD)
      }
      canAfford(DD) {
        return DD.smugglerDealRivets <= this.rivets && DD.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((DD, JD) => ({
            slot: JD,
            itemName: DD.smugglerDealItem,
            displayName: this.dealName(DD),
            enchantmentTier: DD.smugglerDealEnchantmentTier,
            amount: DD.smugglerDealAmount,
            rivets: DD.smugglerDealRivets,
            crests: DD.smugglerDealCrests,
            soldOut: this.soldOut.has(JD),
            justBought: this.boughtSlot === JD
          }))),
          rivetsOwned: this.rivets,
          crestsOwned: this.crests,
          rotatesAtMs: this.rotatesAtMs,
          pending: this.awaitingReply,
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          boughtCount: this.boughtCount
        }
      }
      dispose() {
        this.received = !1, this.clearReplyTimeout(), super.dispose()
      }
    }
    const sk = "skyblockPassageView",
      Uk = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function xk(DD, JD) {
      return DD(Uk[JD])
    }

    function dk(DD, JD, FD, kD) {
      const sD = Math.ceil((FD - kD) / 864e5),
        UD = xk(DD, JD);
      return sD > 1 ? DD("skyblockGame:passageNextDays", {
        phase: UD,
        days: String(sD)
      }) : DD("skyblockGame:passageNextSoon", {
        phase: UD
      })
    }
    class uk extends pD {
      constructor(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(DD, FD, kD), this.translate = JD, this.now = sD, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = DD => DD, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        this.message = DD, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(DD, JD, FD) {
        this.translate = DD, void 0 !== FD && (this.itemName = FD), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(DD) {
        return {
          itemName: DD.passageFish,
          displayName: this.itemName(DD.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(DD.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const DD = this.message;
        return null === DD ? {
          enabled: !1,
          open: !1,
          phase: "new",
          phaseName: "",
          visitors: [],
          resting: null,
          nextPhase: "waxing",
          next: ""
        } : {
          enabled: !0,
          open: this.open,
          phase: DD.passagePhase,
          phaseName: xk(this.translate, DD.passagePhase),
          visitors: DD.passageVisitors.map((DD => this.describe(DD))),
          resting: this.describe(DD.passageResting),
          nextPhase: DD.passageNextPhase,
          next: dk(this.translate, DD.passageNextPhase, DD.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const pk = "skyblockKeepersChairView";
    class zk extends pD {
      constructor(DD, JD, FD, sD, UD) {
        let xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(DD, FD, sD), this.translate = JD, this.requestAim = UD, this.now = xD, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = DD => DD, this.aim = DD => {
          !this.awaitingReply && this.open && this.atChair && DD !== this.favoured && (null === DD || this.islands.some((JD => JD.keepersChairIslandId === DD && JD.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kD.d), this.emit(), this.requestAim(DD))
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        var JD, FD;
        this.received = !0;
        const kD = this.favoured,
          sD = this.atChair;
        var UD;
        return this.islands = DD.keepersChairIslands, this.favoured = DD.keepersChairFavoured, this.passage = null !== (JD = DD.keepersChairPassage) && void 0 !== JD ? JD : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (FD = DD.keepersChairAtChair) || void 0 === FD || FD, "place" === DD.keepersChairMessageKind ? (!sD && this.atChair && "refused" === (null === (UD = this.status) || void 0 === UD ? void 0 : UD.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === DD.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== DD.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: DD.keepersChairRefusalKey,
          island: null
        } : this.favoured !== kD && (this.status = null === this.favoured ? {
          tone: "aimed",
          key: "skyblockGame:keepersChairRestedStatus",
          island: null
        } : {
          tone: "aimed",
          key: "skyblockGame:keepersChairAimedStatus",
          island: this.favoured
        }, this.aimedCount++), this.emit()) : this.emit()))
      }
      isAtChair() {
        return this.atChair
      }
      receivePassage(DD) {
        this.received && (this.passage = DD, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(DD, JD, FD) {
        this.translate = DD, void 0 !== FD && (this.itemName = FD), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.aimedCount = 0
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      islandName(DD) {
        const JD = this.islands.find((JD => JD.keepersChairIslandId === DD));
        return void 0 === JD ? DD : this.translate(JD.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const DD = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          JD = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((DD => {
            const JD = DD.keepersChairFeaturedFish;
            return {
              id: DD.keepersChairIslandId,
              name: this.translate(DD.keepersChairIslandNameKey),
              relit: DD.keepersChairIslandRelit,
              featuredFish: null === JD ? null : {
                itemName: JD,
                displayName: this.itemName(JD)
              },
              favoured: DD.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === DD ? null : {
            tone: DD.tone,
            text: this.translate(DD.key, null === DD.island ? void 0 : {
              island: this.islandName(DD.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === JD ? null : {
            phase: JD.keepersChairPassagePhase,
            phaseName: xk(this.translate, JD.keepersChairPassagePhase),
            nextPhase: JD.keepersChairPassageNextPhase,
            next: dk(this.translate, JD.keepersChairPassageNextPhase, JD.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const jk = "skyblockReachLogView",
      tk = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      ek = "Caught Fish",
      yk = [1, 2, 4];

    function hk(DD, JD) {
      return DD.map((DD => ({
        ...DD,
        reachLogPageFish: DD.reachLogPageFish.map((DD => ({
          ...DD,
          reachLogFishFresh: JD(DD)
        })))
      })))
    }
    class rk extends pD {
      constructor(DD, JD, FD, sD, UD) {
        super(DD, FD, sD), this.translate = JD, this.requestOpen = UD, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = DD => DD, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kD.d), this.emit(), this.requestOpen()))
        }, this.selectPage = DD => {
          this.pages.some((JD => JD.reachLogIslandId === DD)) && (this.selected = DD, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        if (this.received = !0, "status" === DD.reachLogMessageKind) return !0 === DD.reachLogNews && this.markNews(), this.serverFresh = DD.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const JD = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== DD.reachLogMessageKind)
          if (this.pageViews = null, this.pages = hk(DD.reachLogPages, (DD => DD.reachLogFishFresh || this.heldFresh.has(DD.reachLogFishItem))), this.letGoShown = DD.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, JD) this.showPages();
          else {
            for (const DD of this.pages)
              for (const JD of DD.reachLogPageFish) JD.reachLogFishFresh && this.heldFresh.add(JD.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(DD, JD, FD) {
        this.translate = DD, this.pageViews = null, void 0 !== FD && (this.itemName = FD), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = hk(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var DD, JD, FD, kD;
        const sD = this.pages.find((DD => DD.reachLogPageFish.some((DD => DD.reachLogFishFresh))));
        if (void 0 !== sD) return sD.reachLogIslandId;
        if (null !== this.selected && this.pages.some((DD => DD.reachLogIslandId === this.selected))) return this.selected;
        return null !== (DD = null !== (JD = null === (FD = this.pages.filter((DD => DD.reachLogIslandAwake)).at(-1)) || void 0 === FD ? void 0 : FD.reachLogIslandId) && void 0 !== JD ? JD : null === (kD = this.pages[0]) || void 0 === kD ? void 0 : kD.reachLogIslandId) && void 0 !== DD ? DD : null
      }
      markNews() {
        this.newsToken++, this.news = !0, this.clearNewsTimeout(), this.newsTimeout = setTimeout((() => {
          this.newsTimeout = null, this.news = !1, this.emit()
        }), 1200)
      }
      clearNewsTimeout() {
        null !== this.newsTimeout && (clearTimeout(this.newsTimeout), this.newsTimeout = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          pending: this.awaitingReply,
          freshCount: this.serverFresh + this.heldFresh.size,
          news: this.news,
          newsToken: this.newsToken,
          selected: this.selected,
          letGoShown: this.letGoShown,
          pages: this.pageViews ??= this.buildPages()
        }
      }
      buildPages() {
        return this.pages.map((DD => {
          var JD;
          return {
            id: DD.reachLogIslandId,
            name: this.translate(DD.reachLogIslandNameKey),
            awake: DD.reachLogIslandAwake,
            gold: DD.reachLogPageGold,
            caught: DD.reachLogPageFish.filter((DD => DD.reachLogFishCaught && !DD.reachLogFishVisitor)).length,
            total: DD.reachLogPageFish.filter((DD => !DD.reachLogFishVisitor)).length,
            fish: DD.reachLogPageFish.map((DD => {
              const JD = DD.reachLogFishBestKg;
              return {
                itemName: DD.reachLogFishItem,
                name: DD.reachLogFishCaught ? this.itemName(DD.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: DD.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / DD.reachLogFishChance))
                }),
                best: DD.reachLogFishCaught ? null === JD ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: JD.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: DD.reachLogFishMarks,
                ribbons: yk.map((JD => 0 !== (DD.reachLogFishRibbons & JD))),
                glimmer: 0 !== (8 & DD.reachLogFishRibbons),
                halo: 0 !== (32 & DD.reachLogFishRibbons),
                fresh: DD.reachLogFishFresh,
                visitor: DD.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (JD = DD.reachLogPageReturner) && void 0 !== JD ? JD : null)
          }
        }))
      }
      buildReturner(DD) {
        return null === DD ? null : {
          itemName: DD.reachLogReturnerFishItem,
          line: this.translate(DD.reachLogReturnerLineKey, {
            name: this.translate(DD.reachLogReturnerNameKey),
            trinket: this.translate(DD.reachLogReturnerTrinketKey)
          }),
          back: DD.reachLogReturnerBack
        }
      }
      receivePassagePhase(DD) {
        null !== this.passagePhase && this.passagePhase !== DD && (this.pagesCurrent = !1), this.passagePhase = DD
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Gk = "skyblockLampLightView";
    class Bk {
      constructor(DD, JD, FD) {
        this.zj = DD, this.translate = JD, this.requestCommand = FD, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.ue = !1, this.getSnapshot = () => this.snapshot, this.setRelease = DD => {
          DD ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = DD => {
          this.send("buy", DD)
        }, this.socket = DD => {
          this.send("socket", null !== DD && void 0 !== DD ? DD : KD)
        }, this.wearTint = DD => {
          this.send("tint", null !== DD && void 0 !== DD ? DD : KD)
        }, this.setSituation = DD => {
          this.situation = DD, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        if (this.message = DD, null !== DD.lampLightShop && (this.shop = DD.lampLightShop), "open" === DD.lampLightKind && (this.refusalKey = null), "reply" === DD.lampLightKind) {
          var JD, FD;
          const UD = DD.lampLightReplyTag,
            xD = null !== UD && UD === (null === (JD = this.pendingOff) || void 0 === JD ? void 0 : JD.tag);
          var kD, sD;
          if (xD ? this.settleOff() : null !== UD && UD === (null === (FD = this.pending) || void 0 === FD ? void 0 : FD.tag) && this.settleReply(), this.refusalKey = DD.lampLightRefusalKey, null !== DD.lampLightBought && !xD) this.sparkle = {
            id: DD.lampLightBought,
            count: (null !== (kD = null === (sD = this.sparkle) || void 0 === sD ? void 0 : sD.count) && void 0 !== kD ? kD : 0) + 1
          }
        }
        DD.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === DD.lampLightKind && (this.lastGained = DD.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(DD) {
        DD !== this.atChair && (this.atChair = DD, DD && (this.refusalKey = null), this.emit())
      }
      setTranslator(DD, JD) {
        this.translate = DD, this.locale = null !== JD && void 0 !== JD ? JD : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.ue = !0
      }
      send(DD, JD) {
        var FD;
        null === this.pending && "ready" === (null === (FD = this.message) || void 0 === FD ? void 0 : FD.lampLightStatus) && this.atChair && (this.pending = this.request(DD, JD, (() => {
          this.pending = null
        })), this.emit())
      }
      request(DD, JD, FD) {
        const sD = ++this.lastTag,
          UD = setTimeout((() => {
            FD(), this.emit()
          }), kD.d);
        return this.requestCommand({
          lampLightVerb: DD,
          lampLightChoice: JD,
          lampLightCommandTag: sD
        }), {
          tag: sD,
          timeout: UD
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.ue || (this.snapshot = this.buildSnapshot(), this.zj(this.snapshot))
      }
      formatLight(DD) {
        return Math.floor(DD).toLocaleString(this.locale)
      }
      formatPercent(DD) {
        const JD = 100 * DD;
        return JD >= 10 ? Math.round(JD).toLocaleString(this.locale) : JD.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(DD, JD) {
        if ("bite" === DD) return this.translate("skyblockGame:lampLightBite", {
          seconds: (JD.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === DD) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(JD.lampLightRareChance)
        });
        if ("notice" === DD) return null === JD.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(JD.lampLightNoticeChance)
        });
        const FD = "meter" === DD ? JD.lampLightMeterCatches : JD.lampLightBloomCatches;
        return null === FD ? null : this.translate("meter" === DD ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(FD))
        })
      }
      oddsLines(DD, JD) {
        const FD = (DD, JD) => {
            var FD;
            return null !== (FD = {
              bite: JD.lampLightBiteMs,
              rare: JD.lampLightRareChance,
              meter: JD.lampLightMeterCatches,
              bloom: JD.lampLightBloomCatches,
              notice: JD.lampLightNoticeChance
            } [DD]) && void 0 !== FD ? FD : 0
          },
          kD = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          sD = [];
        for (const UD of ["bite", "rare", "meter", "bloom", "notice"]) {
          const xD = this.formatOdds(UD, DD),
            dD = this.formatOdds(UD, JD);
          if (null === xD || null === dD || "bite" !== UD && "rare" !== UD && xD === dD) continue;
          const uD = FD(UD, JD) - FD(UD, DD),
            pD = kD[UD] ? uD < 0 : uD > 0;
          sD.push({
            label: UD,
            before: xD,
            after: dD,
            tone: xD === dD ? "same" : pD ? "better" : "worse"
          })
        }
        return sD
      }
      charmView(DD, JD, FD) {
        const kD = DD.lampLightCharmId.charAt(0).toUpperCase() + DD.lampLightCharmId.slice(1),
          sD = "bloom" === this.situation;
        return {
          id: DD.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${kD}`),
          effect: this.translate(`skyblockGame:lampLightCharm${kD}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(DD.lampLightCharmCost)
          }),
          owned: DD.lampLightCharmOwned,
          affordable: FD >= DD.lampLightCharmCost,
          socketed: JD.lampLightSocketed === DD.lampLightCharmId,
          lines: this.oddsLines(sD ? JD.lampLightBareBloom : JD.lampLightBareOpen, sD ? DD.lampLightCharmBloom : DD.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var DD, JD, FD, kD;
        const sD = this.message,
          UD = "ready" === (null === sD || void 0 === sD ? void 0 : sD.lampLightStatus) ? this.shop : null,
          xD = null !== (DD = null === sD || void 0 === sD ? void 0 : sD.lampLightBalance) && void 0 !== DD ? DD : 0,
          dD = this.atChair,
          uD = "loading" === (null === sD || void 0 === sD ? void 0 : sD.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === sD || void 0 === sD ? void 0 : sD.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          pD = "ready" !== (null === sD || void 0 === sD ? void 0 : sD.lampLightStatus) || dD ? null !== (JD = this.refusalKey) && void 0 !== JD ? JD : uD : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== sD && "locked" !== sD.lampLightStatus,
          status: null !== (FD = null === sD || void 0 === sD ? void 0 : sD.lampLightStatus) && void 0 !== FD ? FD : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(xD)
          }),
          releasing: null !== (kD = null === sD || void 0 === sD ? void 0 : sD.lampLightReleasing) && void 0 !== kD && kD,
          gained: null === sD || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === sD || void 0 === sD ? void 0 : sD.lampLightStatus) && dD && null === this.pending,
          situation: this.situation,
          shop: null === UD ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: UD.lampLightOddsRod,
              island: this.translate(UD.lampLightIslandNameKey)
            }),
            heldRod: null !== UD.lampLightHeldRod,
            charms: UD.lampLightCharms.map((DD => this.charmView(DD, UD, xD))),
            tints: UD.lampLightTints.map((DD => {
              const JD = DD.lampLightTintId,
                [FD, kD, sD] = DD.lampLightTintColour;
              return {
                id: JD,
                name: this.translate(`skyblockGame:lampLightTint${JD.charAt(0).toUpperCase()}${JD.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(DD.lampLightTintCost)
                }),
                owned: DD.lampLightTintOwned,
                affordable: xD >= DD.lampLightTintCost,
                wearing: UD.lampLightTint === JD,
                colour: `rgb(${FD}, ${kD}, ${sD})`
              }
            })),
            wearingIslandColours: null === UD.lampLightTint
          },
          notice: null === pD ? null : this.translate(pD),
          sparkle: this.sparkle
        }
      }
    }
    const Lk = "skyblockMagmawardView";
    class Sk {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.zj = DD, this.now = JD, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = HD.map((() => 0)), this.wornAt = HD.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      mj(DD) {
        var JD, FD;
        const kD = HD.map(((JD, FD) => !0 === DD.magmawardPiecesWorn[FD]));
        if (!kD.includes(!0)) return this.snapshot = null, void this.zj(null);
        const sD = this.now(),
          UD = this.snapshot;
        null === UD && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const xD = DD.magmawardFuelCarried,
          dD = !kD.includes(!1);
        let uD = null !== (JD = null === UD || void 0 === UD ? void 0 : UD.pulse) && void 0 !== JD ? JD : null,
          pD = null !== (FD = null === UD || void 0 === UD ? void 0 : UD.flare) && void 0 !== FD ? FD : null;
        DD.magmawardFuelBurned ? (uD = "burn", pD = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = sD, this.flareAt = sD) : null !== UD && xD > UD.fuel && (uD = "gain", this.pulseToken++, this.pulseAt = sD), dD && null !== UD && !UD.fullSet && (pD = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = sD, this.setLitAt = sD);
        const zD = HD.map(((DD, JD) => (kD[JD] && null !== UD && !UD.pieces[JD].worn && (this.wornTokens[JD]++, this.wornAt[JD] = sD), {
          itemName: DD,
          worn: kD[JD],
          wornToken: this.wornTokens[JD],
          justWorn: kD[JD] && this.isPlaying(this.wornAt[JD], sD)
        })));
        this.snapshot = {
          pieces: zD,
          wornCount: kD.filter(Boolean).length,
          fullSet: dD,
          fuel: xD,
          fuelState: xD <= 0 ? "empty" : xD <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, sD) ? uD : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, sD) ? pD : null,
          flareToken: this.flareToken,
          setLit: dD && this.isPlaying(this.setLitAt, sD),
          setLitToken: this.setLitToken
        }, this.zj(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.zj(null)
      }
      isPlaying(DD, JD) {
        return JD - DD < 1200
      }
    }
    const fk = "skyblockGlowtideView";
    class nk {
      constructor(DD) {
        this.zj = DD, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = DD => {
          this.arrow = DD, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      mj(DD) {
        this.bloom = DD.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.zj(null))
      }
      afterRender(DD, JD) {
        const FD = this.bloom;
        if (null === FD || null === DD) return;
        const kD = FD.glowtideBloomX - DD[0],
          sD = FD.glowtideBloomZ - DD[2],
          UD = Math.hypot(kD, sD),
          xD = this.snapshot,
          dD = null !== xD && void 0 !== xD && xD.inRange ? 1 : 0,
          uD = UD <= 12.5 + dD && DD[1] - FD.glowtideBloomY <= 10 + dD;
        !uD || null !== xD && void 0 !== xD && xD.inRange || this.inRangeToken++;
        const pD = {
          colour: FD.glowtideBloomColour,
          inRange: uD,
          distance: Math.round(UD),
          inRangeToken: this.inRangeToken
        };
        (null === xD || pD.colour !== xD.colour || pD.inRange !== xD.inRange || !uD && pD.distance !== xD.distance) && (this.snapshot = pD, this.zj(pD));
        const zD = tD.d.computeShortestRotation(JD, (0, tD.Lb)([kD, 0, sD]));
        null === this.arrow || Math.abs(zD - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${zD}rad)`, this.arrowTurn = zD)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.zj(null)
      }
    }
    const qk = "skyblockGlowMeterView";
    class Ik {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.zj = DD, this.now = JD, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      mj(DD) {
        const JD = this.now(),
          {
            glowMeterFill: FD,
            glowMeterCapacity: kD
          } = DD,
          sD = FD >= kD,
          UD = this.snapshot;
        null !== UD && (sD && !UD.full && (this.fullToken++, this.fullAt = JD), UD.full && !sD ? (this.burstToken++, this.burstAt = JD) : FD > UD.fill && (this.gainToken++, this.gainAt = JD)), this.snapshot = {
          fill: FD,
          capacity: kD,
          ratio: Math.min(1, Math.max(0, FD / kD)),
          full: sD,
          rares: DD.glowMeterRares,
          ready: sD && this.isPlaying(this.fullAt, JD),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, JD),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, JD),
          gainToken: this.gainToken
        }, this.zj(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.zj(null)
      }
      isPlaying(DD, JD) {
        return JD - DD < 2e3
      }
    }
    const ck = "skyblockHushWaitView";
    class Ck {
      constructor(DD) {
        this.zj = DD, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      mj(DD) {
        let {
          hushWaitMs: JD,
          hushWaitTotalMs: FD,
          hushWaitLines: kD
        } = DD;
        if (this.clearTimers(), this.token++, 0 === kD.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (JD <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: kD[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const sD = Math.max(null !== FD && void 0 !== FD ? FD : JD, JD),
          UD = sD - JD,
          xD = DD => sD * DD / kD.length,
          dD = DD => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: sD,
              elapsedMs: UD,
              line: kD[DD],
              lineIndex: DD
            })
          };
        let uD = 0;
        for (; uD + 1 < kD.length && xD(uD + 1) <= UD;) uD++;
        dD(uD);
        for (let pD = uD + 1; pD < kD.length; pD++) this.later(xD(pD) - UD, (() => {
          dD(pD)
        }));
        this.later(JD, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(DD) {
        this.snapshot = DD, this.zj(DD)
      }
      later(DD, JD) {
        this.timers.push(setTimeout(JD, DD))
      }
      clearTimers() {
        for (const DD of this.timers) clearTimeout(DD);
        this.timers = []
      }
    }
    const Zk = "skyblockTideChartsView",
      Vk = 36e5,
      bk = 864e5;

    function Tk(DD, JD, FD) {
      const [kD, sD, UD, xD] = DD.tideChartArea, dD = Math.floor(JD), uD = Math.floor(FD);
      return dD >= kD && dD <= UD && uD >= sD && uD <= xD
    }

    function ik(DD, JD, FD) {
      const [kD, sD, UD, xD] = DD.tideChartWater;
      return function(DD, JD, FD, kD, sD, UD) {
        const xD = 4 - oD(Math.floor(sD) - (DD - FD), FD);
        return 5 * oD(Math.floor(UD) - (JD - kD), kD) + xD
      }(kD, sD, UD, xD, JD, FD)
    }

    function mk(DD, JD, FD) {
      const kD = DD.tideCharts;
      for (let sD = 0; sD < kD.length; sD++)
        if (Tk(kD[sD], JD, FD)) return kD[sD];
      return null
    }

    function Kk(DD, JD, FD) {
      const kD = Math.max(0, JD - FD);
      return kD > bk ? DD("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(kD / bk))
      }) : kD > Vk ? DD("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(kD / Vk))
      }) : DD("skyblockGame:tideChartsTurnSoon")
    }
    class Ek extends pD {
      constructor(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(DD, FD, kD), this.translate = JD, this.now = sD, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.pe = DD => {
          this.picked = DD, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        const JD = this.message;
        if (null !== JD)
          for (const kD of DD.tideCharts) {
            var FD;
            const DD = JD.tideCharts.find((DD => DD.tideChartIsland === kD.tideChartIsland)),
              sD = kD.tideChartLit & ~(null !== (FD = null === DD || void 0 === DD ? void 0 : DD.tideChartLit) && void 0 !== FD ? FD : 0);
            void 0 !== DD && 0 !== sD && (this.pulse = {
              island: kD.tideChartIsland,
              cells: sD,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = DD, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(DD, JD) {
        var FD;
        const kD = null === this.message || Number.isNaN(DD) ? null : mk(this.message, DD, JD),
          sD = null !== (FD = null === kD || void 0 === kD ? void 0 : kD.tideChartIsland) && void 0 !== FD ? FD : null,
          UD = null === kD ? -1 : function(DD, JD, FD) {
            const [kD, sD, UD, xD] = DD.tideChartWater;
            return function(DD, JD, FD, kD, sD, UD, xD) {
              return ((sD - DD) / (FD + xD)) ** 2 + ((UD - JD) / (kD + xD)) ** 2 <= 1
            }(kD, sD, UD, xD, JD, FD, 2) ? ik(DD, JD, FD) : -1
          }(kD, DD, JD);
        return (sD !== this.hereIsland || UD !== this.hereCell) && (this.hereIsland = sD, this.hereCell = UD, null !== sD && (this.lastIsland = sD), !0)
      }
      afterRender(DD) {
        if (null === this.message) return;
        this.lastX = null === DD ? Number.NaN : DD[0], this.lastZ = null === DD ? Number.NaN : DD[2];
        const JD = this.locate(this.lastX, this.lastZ),
          FD = this.expirePulses();
        (JD || FD || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const DD = this.now();
        return !(!this.open || DD - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = DD, Kk(this.translate, this.message.tideChartTurnsInMs, DD - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(DD, JD) {
        const FD = null === this.message ? null : mk(this.message, DD, JD);
        if (null === FD) return;
        const kD = ik(FD, DD, JD);
        0 === (FD.tideChartPreBlank & 1 << kD) && (this.cast = {
          island: FD.tideChartIsland,
          cell: kD,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const DD = this.now();
        let JD = !1;
        return 0 !== this.pulse.cells && DD - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, JD = !0), null !== this.cast && DD - this.cast.atMs >= 1500 && (this.cast = null, JD = !0), JD
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(DD, JD) {
        var FD;
        return null !== (FD = DD.tideCharts.find((DD => DD.tideChartIsland === JD))) && void 0 !== FD ? FD : null
      }
      describe(DD) {
        var JD, FD, kD;
        const sD = DD.tideChartIsland,
          UD = [];
        for (let eD = 0; eD < 25; eD++) {
          const JD = 1 << eD;
          0 !== (DD.tideChartLit & JD) ? UD.push("lit") : 0 !== (DD.tideChartClear & JD) ? UD.push("clear") : 0 !== (DD.tideChartPreBlank & JD) ? UD.push("shore") : UD.push("water")
        }
        const xD = function(DD) {
            let JD = 0;
            for (let FD = DD >>> 0; 0 !== FD; FD &= FD - 1) JD++;
            return JD
          }(DD.tideChartLit),
          dD = DD.tideChartInkCount,
          uD = this.translate(DD.tideChartIslandNameKey),
          pD = this.translate("skyblockGame:tideChartsLit", {
            lit: String(xD),
            ink: String(dD)
          }),
          zD = null === DD.tideChartPictureNameKey ? null : this.translate(DD.tideChartPictureNameKey),
          jD = this.hereIsland === sD && -1 !== this.hereCell ? this.hereCell : null,
          tD = [`${uD}: ${pD}.`];
        if (null !== zD && tD.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: zD
          })), null !== jD) {
          const DD = Math.floor(jD / 5) + 1,
            JD = jD % 5 + 1;
          tD.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(DD),
            column: String(JD)
          }))
        }
        return {
          island: sD,
          islandName: uD,
          cells: UD,
          hereCell: jD,
          lit: xD,
          ink: dD,
          litText: pD,
          pictureName: zD,
          gridLabel: tD.join(" "),
          pulseCells: this.pulse.island === sD ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (JD = this.cast) || void 0 === JD ? void 0 : JD.island) === sD ? this.cast.cell : null,
          castToken: null !== (FD = null === (kD = this.cast) || void 0 === kD ? void 0 : kD.token) && void 0 !== FD ? FD : 0
        }
      }
      buildSnapshot() {
        var DD, JD, FD;
        const kD = this.message;
        if (null === kD || 0 === kD.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const sD = this.findChart(kD, this.hereIsland),
          UD = null !== (DD = null !== (JD = null !== (FD = this.findChart(kD, this.open ? this.picked : null)) && void 0 !== FD ? FD : sD) && void 0 !== JD ? JD : this.findChart(kD, this.lastIsland)) && void 0 !== DD ? DD : kD.tideCharts[0],
          xD = null === sD ? null : this.describe(sD);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: xD,
          card: UD === sD ? xD : this.describe(UD),
          turnsText: Kk(this.translate, kD.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(kD.tideChartBookCount)
          }),
          tabs: kD.tideCharts.map((DD => ({
            island: DD.tideChartIsland,
            name: this.translate(DD.tideChartIslandNameKey),
            selected: DD.tideChartIsland === UD.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Yk = "skyblockRegularsView",
      Mk = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Nk = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function ak(DD, JD) {
      return "given" === DD ? JD.given : "owed" === DD ? JD.owed : JD.goal
    }
    class Rk extends pD {
      constructor(DD, JD, FD, kD) {
        super(DD, FD, kD), this.translate = JD, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = DD => DD, this.openIsland = DD => {
          this.selected = DD, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = DD => {
          this.selected = DD, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        this.message = DD, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const DD = this.openedFromReachLog;
        return this.openedFromReachLog = !1, DD
      }
      setTranslator(DD, JD, FD) {
        this.translate = DD, void 0 !== FD && (this.itemName = FD), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(DD, JD, FD) {
        return {
          text: this.translate(ak(DD, JD), FD),
          given: "given" === DD
        }
      }
      describeRegular(DD, JD) {
        const FD = this.translate,
          kD = null !== DD.regularKg,
          sD = DD.regularMeetings,
          UD = kD ? 0 === sD ? FD("skyblockGame:regularsNotMet") : 1 === sD ? FD("skyblockGame:regularsMeetingsOne") : FD("skyblockGame:regularsMeetings", {
            count: sD
          }) : "";
        return {
          id: DD.regularId,
          name: FD(DD.regularNameKey),
          line: FD(DD.regularLineKey),
          itemName: DD.regularFishItem,
          fishName: this.itemName(DD.regularFishItem),
          tagged: kD,
          size: null === DD.regularKg ? FD("skyblockGame:regularsNotTagged") : FD("skyblockGame:regularsSize", {
            kg: DD.regularKg.toFixed(1)
          }),
          meetings: UD,
          chance: FD("skyblockGame:regularsChance", {
            count: DD.regularOneInCasts
          }),
          resting: DD.regularRestingToday,
          gifts: [{
            text: FD("skyblockGame:regularsGiftFlare"),
            given: sD >= 3
          }, this.describeGift(DD.regularTintGift, Mk, {
            tint: FD(DD.regularTintNameKey)
          })],
          history: [...DD.regularHistory].reverse().map((DD => {
            const kD = DD.regularMeetingKg.toFixed(1),
              sD = JD - DD.regularMeetingDay;
            return sD <= 0 ? FD("skyblockGame:regularsToday", {
              kg: kD
            }) : FD("skyblockGame:regularsDaysAgo", {
              days: sD,
              kg: kD
            })
          }))
        }
      }
      describeIsland(DD, JD) {
        return {
          id: DD.regularsIslandId,
          name: this.translate(DD.regularsIslandNameKey),
          charm: this.describeGift(DD.regularsCharmGift, Nk, {
            charm: this.translate(DD.regularsCharmNameKey)
          }),
          regulars: DD.regularsList.map((DD => this.describeRegular(DD, JD)))
        }
      }
      buildSnapshot() {
        var DD, JD, FD, kD;
        const sD = this.message;
        if (null === sD) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const UD = sD.regularsIslands.map((DD => this.describeIsland(DD, sD.regularsToday))),
          xD = null !== (DD = null !== (JD = null === (FD = UD.find((DD => DD.id === this.selected))) || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : null === (kD = UD[0]) || void 0 === kD ? void 0 : kD.id) && void 0 !== DD ? DD : "";
        return {
          enabled: !0,
          open: this.open,
          selected: xD,
          islands: UD
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Hk = "skyblockHiddenWatersView";
    class gk {
      constructor(DD) {
        this.zj = DD, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      mj(DD) {
        this.snapshot = function(DD) {
          const [JD, FD] = DD.hiddenWatersMapSize, kD = (DD, kD) => ({
            left: 1 - DD / JD,
            top: kD / FD
          }), sD = new Map;
          for (const [xD, dD] of DD.hiddenWatersGlimpses) {
            var UD;
            const DD = null !== (UD = sD.get(xD)) && void 0 !== UD ? UD : [];
            DD.push(dD), sD.set(xD, DD)
          }
          return {
            found: DD.hiddenWatersFound,
            total: DD.hiddenWatersTotal,
            aspect: FD / JD,
            pins: DD.hiddenWatersPins.map((DD => {
              let [JD, FD] = DD;
              return kD(JD, FD)
            })),
            islands: DD.hiddenWatersIslands.map((DD => {
              let [sD, UD, xD, dD] = DD;
              const {
                left: uD,
                top: pD
              } = kD(xD + 1, UD);
              return {
                left: uD,
                top: pD,
                width: (xD + 1 - sD) / JD,
                height: (dD + 1 - UD) / FD
              }
            })),
            glimpses: sD
          }
        }(DD), this.zj(this.snapshot)
      }
    }
    const vk = "skyblockDialogueView";
    class Pk extends pD {
      constructor(DD, JD, FD, kD, sD) {
        super(DD, FD, kD), this.translate = JD, this.requestDialogue = sD, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = DD => {
          this.selection = {
            kind: "quest",
            questId: DD
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = DD => {
          this.selection = {
            kind: "character",
            npcId: DD
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      mj(DD) {
        this.received = !0, this.scripts = DD.questDialogueScripts, this.speakers = new Map(DD.questDialogueSpeakers.map((DD => [DD.dialogueSpeakerId, DD]))), this.emit()
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var DD;
        const JD = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...JD,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const FD = this.selection;
        if ("quest" === FD.kind) {
          const DD = this.scripts.find((DD => DD.dialogueQuestId === FD.questId));
          return {
            ...JD,
            characters: [],
            questFocus: FD.questId,
            conversations: DD ? [this.conversation(DD)] : []
          }
        }
        const kD = [];
        for (let UD = this.scripts.length - 1; UD >= 0; UD--) {
          const DD = this.scripts[UD].dialogueLines;
          for (let JD = DD.length - 1; JD >= 0; JD--) kD.includes(DD[JD].dialogueSpeakerId) || kD.push(DD[JD].dialogueSpeakerId)
        }
        const sD = null !== FD.npcId && kD.includes(FD.npcId) ? FD.npcId : null !== (DD = kD[0]) && void 0 !== DD ? DD : null;
        return {
          ...JD,
          characters: kD.map((DD => {
            var JD, FD;
            return {
              id: DD,
              styling: null !== (JD = null === (FD = this.speakers.get(DD)) || void 0 === FD ? void 0 : FD.dialogueSpeakerStyling) && void 0 !== JD ? JD : DD,
              selected: DD === sD
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((DD => DD.dialogueLines.some((DD => DD.dialogueSpeakerId === sD)))).map((DD => this.conversation(DD))).reverse()
        }
      }
      conversation(DD) {
        let JD = null;
        return {
          questId: DD.dialogueQuestId,
          questName: this.translate(DD.dialogueQuestNameKey),
          completed: DD.dialogueQuestCompleted,
          lines: DD.dialogueLines.map(((DD, FD) => {
            var kD;
            const sD = DD.dialogueSpeakerId === JD || null === (kD = this.speakers.get(DD.dialogueSpeakerId)) || void 0 === kD ? void 0 : kD.dialogueSpeakerStyling;
            return JD = DD.dialogueSpeakerId, {
              key: FD,
              display: {
                line: {
                  translationKey: DD.dialogueLineKey,
                  params: this.params(DD.dialogueLineParams)
                },
                speakerName: sD,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(DD) {
        if (void 0 !== DD) return Object.fromEntries(Object.entries(DD).map((DD => {
          let [JD, FD] = DD;
          return [JD, "string" === typeof FD ? FD : this.translate(FD.translationKey)]
        })))
      }
    }
    var lk = FD(702),
      Ok = FD(1517),
      Qk = FD(105);
    const Xk = "skyblockAutographsView";

    function wk(DD) {
      const JD = lk.j[DD];
      return {
        label: JD.chatTag.map((DD => DD.str)).join(""),
        icon: JD.icon,
        colour: JD.mainRGB
      }
    }
    class Wk extends pD {
      constructor(DD) {
        let JD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = JD, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      mj(DD) {
        this.signatures = DD.autographSignatures, DD.autographOpen ? this.show() : this.emit()
      }
      setTranslator(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = JD, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var DD;
        const JD = null !== (DD = this.signatures) && void 0 !== DD ? DD : [],
          FD = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          kD = [...JD].sort(((DD, JD) => Number(null !== JD.autographRank) - Number(null !== DD.autographRank) || JD.autographSignedAtMs - DD.autographSignedAtMs)).map((DD => ({
            key: `${DD.autographSignedAtMs}|${DD.autographSignerName}`,
            name: (0, Ok.d)(DD.autographSignerName, !Qk.featureFlags.canSeeRealPlayerNames),
            rank: null === DD.autographRank ? null : wk(DD.autographRank),
            signedOn: FD.format(DD.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: kD,
          total: kD.length,
          rankTotal: kD.filter((DD => null !== DD.rank)).length
        }
      }
    }
    const Ak = "skyblockHudView",
      Ds = () => {},
      Fs = {
        getItem: () => null,
        setItem: Ds,
        removeItem: Ds
      };
    class ks {
      constructor(DD) {
        let {
          translate: JD,
          translateWithIcons: FD,
          setMenuOpen: kD = Ds,
          dismissMenu: sD = () => {
            kD(!1)
          },
          publishSkills: UD = Ds,
          publishQuests: xD = Ds,
          publishQuestNotification: dD = Ds,
          publishDungeons: uD = Ds,
          publishCollections: pD = Ds,
          publishMap: zD = Ds,
          publishHud: tD = Ds,
          publishPortalTransit: eD = Ds,
          publishDailyReward: yD = Ds,
          publishMailbox: hD = Ds,
          publishQuestGraph: rD = Ds,
          publishForge: GD = Ds,
          publishSmuggler: BD = Ds,
          publishKeepersChair: LD = Ds,
          publishReachLog: SD = Ds,
          publishLampLight: fD = Ds,
          publishMagmaward: qD = Ds,
          publishGlowtide: ID = Ds,
          publishGlowMeter: cD = Ds,
          publishHushWait: CD = Ds,
          publishPassage: ZD = Ds,
          publishTideCharts: VD = Ds,
          publishRegulars: bD = Ds,
          publishHiddenWaters: TD = Ds,
          publishDialogue: iD = Ds,
          publishAutographs: mD = Ds,
          isLoadingScreenUp: KD = () => !1,
          onDailyRewardCoinLanded: ED = Ds,
          onDailyRewardStarted: YD = Ds,
          onDailyRewardFinished: MD = Ds,
          onDailyRewardItemLanded: ND = Ds,
          onMailboxStarted: aD = Ds,
          journeyStorage: RD = Fs,
          requestTracking: HD = Ds,
          requestTravel: oD = Ds,
          requestDungeonEnter: gD = Ds,
          requestQuestJump: vD = Ds,
          requestQuestArrive: PD = Ds,
          requestForge: lD = Ds,
          requestSmuggle: OD = Ds,
          requestKeepersChairAim: QD = Ds,
          requestReachLogOpen: XD = Ds,
          requestLampLight: wD = Ds,
          requestDialogue: WD = Ds
        } = DD;
        this.navigation = void 0, this.map = void 0, this.compass = new nD, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = DD => DD, this.close = () => {
          for (const DD of this.panels) DD.close()
        }, this.setMenuOpen = kD, this.publishHud = tD, this.portalTransit = new nF(eD, RD), this.magmaward = new Sk(qD), this.glowtide = new nk(ID), this.glowMeter = new Ik(cD), this.hushWait = new Ck(CD), this.dailyReward = new cF(yD, (() => KD() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (DD => {
          this.quests.setNotificationsHeld(DD)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), ED, YD, MD, ND);
        const AD = DD => {
          this.panels.some((DD => DD.isOpen())) || (DD ? sD() : this.setMenuOpen(!1))
        };
        this.skills = new gJ(UD, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), JD, void 0, void 0, AD), this.quests = new QJ(xD, HD, JD, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, AD, dD), this.dungeons = new WJ(uD, JD, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, AD, gD), this.collections = new LF(pD, JD, (() => {
          this.beforePanelOpen(this.collections)
        }), AD), this.map = new jD(zD, oD, JD, (() => {
          this.beforePanelOpen(this.map)
        }), AD), this.questGraph = new EF(rD, JD, (() => {
          this.beforePanelOpen(this.questGraph)
        }), AD, vD, PD, RD), this.forge = new Dk(GD, JD, (() => {
          this.beforePanelOpen(this.forge)
        }), AD, lD), this.smuggler = new kk(BD, JD, (() => {
          this.beforePanelOpen(this.smuggler)
        }), AD, OD), this.lampLight = new Bk(fD, JD, wD), this.keepersChair = new zk(LD, JD, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (DD => {
          this.lampLight.onChairClosed(), AD(DD)
        }), QD), this.reachLog = new rk(SD, JD, (() => {
          this.beforePanelOpen(this.reachLog)
        }), AD, XD), this.passage = new uk(ZD, JD, (() => {
          this.beforePanelOpen(this.passage)
        }), AD), this.tideCharts = new Ek(VD, JD, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), AD), this.regulars = new Rk(bD, JD, (() => {
          this.beforePanelOpen(this.regulars)
        }), (DD => {
          this.regulars.takeReturnToReachLog() && !DD && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), AD(DD)
        })), this.hiddenWaters = new gk(TD), this.dialogue = new Pk(iD, JD, (() => {
          this.beforePanelOpen(this.dialogue)
        }), AD, WD), this.autographs = new Wk(mD, (() => {
          this.beforePanelOpen(this.autographs)
        }), AD), this.mailbox = new bF(hD, (() => KD() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), aD), this.quests.translateWithIcons = null !== FD && void 0 !== FD ? FD : null, this.skills.onLevelUp = DD => {
          this.quests.notify(DD)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new HJ(this.map, this.quests, this.compass, JD)
      }
      getHudSnapshot() {
        const DD = this.hudSnapshot,
          JD = this.dailyReward.getHeldCoins();
        return null === DD || JD <= 0 || !("hudPurseCoins" in DD) ? DD : {
          ...DD,
          hudPurseCoins: Math.max(0, DD.hudPurseCoins - JD)
        }
      }
      receiveHud(DD) {
        this.hudSnapshot = DD, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(DD) {
        this.setMenuOpen(!0);
        const JD = DD === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = DD;
        for (const FD of this.panels) FD === DD || JD && FD === this.reachLog || FD.close();
        this.openingPanel = null
      }
      setTranslator(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JD => this.resolveItemName(JD, DD);
        this.quests.translateWithIcons = null !== FD && void 0 !== FD ? FD : null, this.navigation.setTranslator(DD, JD), this.lampLight.setTranslator(DD, JD), this.mailbox.setItemName(kD);
        for (const sD of this.panels) sD.setTranslator(DD, JD, kD)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const DD of this.panels) DD.dispose()
      }
    }
    var ss = FD(1319),
      Us = FD.n(ss),
      xs = FD(18),
      ds = FD(42121),
      us = FD(6152),
      ps = FD(2822),
      zs = FD(2677),
      ts = FD(38785),
      es = FD(1447),
      ys = FD(1855),
      hs = FD(1349);

    function rs(DD) {
      let {
        controller: JD,
        minimap: FD,
        children: kD
      } = DD;
      const sD = (0, ys.i)(Ak, JD.getHudSnapshot()),
        [UD, xD] = (0, ID.useState)(JD.skills.getSnapshot().overallLevel);
      (0, ys.f)(oJ, (DD => {
        xD(DD.overallLevel)
      }));
      const dD = (0, ID.useRef)(null);
      (0, ys.f)(IF, (DD => {
        ! function(DD, JD) {
          if (null === DD || "function" !== typeof DD.animate) return;
          const FD = JD ? 1.35 : 1.15;
          DD.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${FD})`
          }, {
            transform: "scale(1)"
          }], {
            duration: JD ? 320 : 160,
            easing: "ease-out"
          }), DD.classList.toggle("Receiving", !JD), JD && (DD.classList.remove("Shine"), DD.offsetWidth, DD.classList.add("Shine"))
        }(dD.current, DD)
      }));
      const {
        t: uD
      } = (0, es.I)(), {
        isTouchScreen: pD
      } = (0, xs.p)(["isTouchScreen"]), [zD, jD] = (0, ID.useState)(null);
      return (0, us.r)(zD, ".SkyblockRightHud"), null !== sD || FD ? (0, hs.jsx)(ds.c, {
        placement: "topRight",
        children: (0, hs.jsxs)("div", {
          className: Us()("SkyblockRightHud", {
            TouchScreen: pD
          }),
          children: [FD, null !== sD && (0, hs.jsxs)("div", {
            ref: jD,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in sD ? (0, hs.jsx)("div", {
              className: "SkyblockHudHelp",
              children: sD.hudHelpText
            }) : (0, hs.jsxs)(hs.Fragment, {
              children: [(0, hs.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, hs.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, hs.jsx)("strong", {
                    style: {
                      color: tD.F.cyanUiText
                    },
                    children: uD(sD.hudZoneNameKey)
                  }), null !== UD && (0, hs.jsx)("span", {
                    style: {
                      color: tD.F.goldUiText
                    },
                    children: uD("skyblockGame:level", {
                      level: (0, ts.f)(UD)
                    })
                  })]
                }), (0, hs.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: dD,
                  children: [(0, hs.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, hs.jsx)(ps.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, ts.f)(sD.hudPurseCoins)]
                })]
              }), sD.hudClockText.length > 0 && (0, hs.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, hs.jsx)(zs.d, {
                  text: sD.hudClockText
                })
              })]
            }), kD, "hudZoneNameKey" in sD && (0, hs.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Gs = FD(66740);

    function Bs(DD) {
      let {
        controller: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)();
      return (0, hs.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: JD.display.mountPlayer,
        title: FD("skyblockGame:mapYouAreHere"),
        children: (0, hs.jsx)(Gs.b, {
          icon: "player"
        })
      })
    }
    const Ls = FD(66949),
      Ss = Object.fromEntries(Ls.keys().map((DD => [DD.replace(/^\.\/(.*)\.png$/, "$1"), Ls(DD)])));

    function fs(DD, JD) {
      var FD;
      return null !== (FD = Ss[DD]) && void 0 !== FD ? FD : Ss[JD]
    }

    function ns(DD) {
      let {
        imageKey: JD,
        fallbackImageKey: FD,
        geometryKey: kD,
        alt: sD,
        className: UD
      } = DD;
      const [xD, dD] = (0, ID.useState)((() => function(DD, JD) {
        return [{
          id: 0,
          imageKey: DD,
          geometryKey: JD,
          phase: "shown"
        }]
      }(JD, kD))), uD = function(DD, JD, FD) {
        const kD = DD[DD.length - 1];
        if (kD.imageKey === JD && kD.geometryKey === FD) return DD;
        const sD = {
          id: kD.id + 1,
          imageKey: JD,
          geometryKey: FD,
          phase: "entering"
        };
        return kD.geometryKey === FD ? [{
          ...kD,
          phase: "leaving"
        }, sD] : [sD]
      }(xD, JD, kD);
      return uD !== xD && dD(uD), (0, hs.jsx)(hs.Fragment, {
        children: uD.map((DD => (0, hs.jsx)("img", {
          className: Us()("SkyblockMapTerrainImage", UD, {
            Entering: "entering" === DD.phase,
            Leaving: "leaving" === DD.phase
          }),
          src: fs(DD.imageKey, FD),
          alt: "leaving" === DD.phase ? "" : sD,
          onAnimationEnd: () => {
            dD((JD => function(DD, JD) {
              return DD.flatMap((DD => DD.id !== JD ? [DD] : "leaving" === DD.phase ? [] : [{
                ...DD,
                phase: "shown"
              }]))
            }(JD, DD.id)))
          }
        }, DD.id)))
      })
    }
    var qs = FD(6738),
      Is = FD(1862);

    function cs(DD) {
      if ("Tab" !== DD.key) return;
      const JD = Array.from(DD.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        FD = JD.indexOf(document.activeElement);
      var kD;
      if (DD.shiftKey && FD <= 0) DD.preventDefault(), null === (kD = JD.at(-1)) || void 0 === kD || kD.focus();
      else if (!DD.shiftKey && (-1 === FD || FD === JD.length - 1)) {
        var sD;
        DD.preventDefault(), null === (sD = JD[0]) || void 0 === sD || sD.focus()
      }
    }

    function Cs() {
      const DD = (0, ID.useRef)(null);
      return (0, ID.useCallback)((JD => {
        var FD;
        JD ? (DD.current = document.activeElement, JD.focus()) : null === (FD = DD.current) || void 0 === FD || FD.focus()
      }), [])
    }

    function Zs(DD) {
      let {
        percent: JD,
        label: FD,
        levelUpToken: kD,
        colour: sD
      } = DD;
      return (0, hs.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": FD,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": JD,
        "aria-valuetext": FD,
        children: [(0, hs.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${JD/100})`
          }
        }), null !== kD && void 0 !== kD && (0, hs.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": sD
          }
        }, kD)]
      })
    }

    function Vs(DD) {
      let {
        mount: JD
      } = DD;
      return (0, hs.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: JD,
        hidden: !0,
        children: (0, hs.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, hs.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, hs.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function bs(DD, JD, FD, kD) {
      (0, ID.useLayoutEffect)((() => {
        const sD = DD.current;
        if (!FD || null === JD || void 0 === JD || !JD.local || !sD) return;
        const UD = Array.from(sD.querySelectorAll(".SkyblockMapNode")),
          xD = [...JD.points, ...JD.portals],
          dD = () => {
            const DD = sD.clientWidth,
              FD = sD.clientHeight,
              dD = UD.map(((sD, UD) => {
                const dD = xD[UD];
                return {
                  id: dD.id,
                  portal: UD >= JD.points.length,
                  x: dD.position[0] * DD / 100,
                  y: dD.position[1] * FD / 100,
                  width: sD.offsetWidth / kD,
                  height: sD.offsetHeight / kD
                }
              })),
              uD = new Map(xD.map(((DD, JD) => [DD.id, UD[JD]])));
            for (const JD of function(DD, JD, FD) {
                const kD = [],
                  sD = [...DD].sort(((DD, JD) => Number(JD.portal) - Number(DD.portal) || DD.id.localeCompare(JD.id)));
                for (const UD of sD) {
                  const DD = DD => Math.max(UD.width / 2, Math.min(JD - UD.width / 2, DD)),
                    sD = DD => Math.max(UD.height / 2, Math.min(FD - UD.height / 2, DD)),
                    xD = [DD(UD.x)],
                    dD = [sD(UD.y)];
                  for (const JD of kD) xD.push(DD(JD.x - (JD.width + UD.width) / 2 - 4), DD(JD.x + (JD.width + UD.width) / 2 + 4)), dD.push(sD(JD.y - (JD.height + UD.height) / 2 - 4), sD(JD.y + (JD.height + UD.height) / 2 + 4));
                  let uD = {
                      ...UD,
                      x: xD[0],
                      y: dD[0]
                    },
                    pD = 1 / 0,
                    zD = 1 / 0;
                  for (const JD of new Set(xD))
                    for (const DD of new Set(dD)) {
                      let FD = 0;
                      for (const xD of kD) FD += Math.max(0, (UD.width + xD.width) / 2 + 4 - Math.abs(JD - xD.x)) * Math.max(0, (UD.height + xD.height) / 2 + 4 - Math.abs(DD - xD.y));
                      const sD = (JD - UD.x) ** 2 + (DD - UD.y) ** 2;
                      (FD < pD || FD === pD && sD < zD) && (uD = {
                        ...UD,
                        x: JD,
                        y: DD
                      }, pD = FD, zD = sD)
                    }
                  kD.push(uD)
                }
                return kD
              }(dD, DD, FD)) {
              const DD = uD.get(JD.id);
              DD.style.left = `${JD.x}px`, DD.style.top = `${JD.y}px`
            }
          };
        dD();
        const uD = new ResizeObserver(dD);
        uD.observe(sD);
        for (const DD of UD) uD.observe(DD);
        return () => {
          uD.disconnect()
        }
      }), [DD, JD, FD, kD])
    }
    var Ts = FD(66723),
      is = FD(66711);

    function ms(DD) {
      var JD, FD, kD, sD;
      let {
        controller: UD,
        navigation: xD
      } = DD;
      const dD = (0, ys.i)(zD, UD.getSnapshot()),
        {
          t: uD
        } = (0, es.I)(),
        pD = Cs(),
        jD = dD.presentation,
        tD = (0, ID.useRef)(null),
        eD = (0, ID.useRef)(null),
        yD = Boolean(dD.open && (null === jD || void 0 === jD ? void 0 : jD.local) && jD.background),
        hD = (0, Ts.e)(tD, yD, `${dD.open}|${dD.tab}|${null===jD||void 0===jD||null===(JD=jD.background)||void 0===JD?void 0:JD.geometryKey}`, null !== (FD = null === jD || void 0 === jD || null === (kD = jD.background) || void 0 === kD ? void 0 : kD.ratio) && void 0 !== FD ? FD : 2);
      if (bs(eD, jD, dD.open, hD.view.zoom), !jD || !dD.open) return null;
      const rD = jD.local ? jD.background : null,
        GD = {
          "--map-ratio": String(null !== (sD = null === rD || void 0 === rD ? void 0 : rD.ratio) && void 0 !== sD ? sD : 2),
          backgroundColor: null === rD || void 0 === rD ? void 0 : rD.colour
        },
        BD = {
          "--map-zoom": String(hD.view.zoom),
          transform: `translate(${100*hD.view.x}%, ${100*hD.view.y}%) scale(${hD.view.zoom})`
        };
      return (0, hs.jsx)(qs.d, {
        show: dD.open,
        close: UD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: pD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, hs.jsx)("h2", {
                id: "skyblockMapTitle",
                children: uD("skyblockGame:map")
              }), jD.minimap && (0, hs.jsx)("p", {
                children: jD.minimap.caption
              })]
            }), (0, hs.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((DD => (0, hs.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": DD === dD.tab ? "true" : void 0,
                className: Us()({
                  Selected: DD === dD.tab
                }),
                "aria-pressed": DD === dD.tab,
                onClick: () => {
                  UD.selectTab(DD)
                },
                children: uD("local" === DD ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, DD)))
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              onClick: UD.dismiss
            })]
          }), (0, hs.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, hs.jsxs)("div", {
              ref: tD,
              className: Us()("SkyblockMapCanvas", {
                Local: jD.local,
                Overview: !jD.local,
                Zoomed: hD.view.zoom > 1
              }),
              style: GD,
              children: [(0, hs.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: yD ? BD : void 0,
                children: (0, hs.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: eD,
                  children: [rD && (0, hs.jsx)(ns, {
                    className: "SkyblockMapTerrain",
                    imageKey: rD.imageKey,
                    fallbackImageKey: rD.fallbackImageKey,
                    geometryKey: rD.geometryKey,
                    alt: rD.label
                  }), jD.local && (0, hs.jsx)(Vs, {
                    mount: xD.display.mountMapSearchArea
                  }), !jD.local && (0, hs.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: jD.connections.map((DD => (0, hs.jsx)("line", {
                      className: Us()({
                        Explored: DD.explored
                      }),
                      x1: DD.start[0],
                      y1: DD.start[1],
                      x2: DD.end[0],
                      y2: DD.end[1]
                    }, DD.id)))
                  }), jD.points.map((DD => {
                    const JD = !jD.local && DD.thumbnail ? Ss[DD.thumbnail] : void 0;
                    return (0, hs.jsxs)("div", {
                      className: Us()("SkyblockMapNode", {
                        Current: DD.current
                      }),
                      style: {
                        left: `${DD.position[0]}%`,
                        top: `${DD.position[1]}%`
                      },
                      children: [(0, hs.jsxs)(Is.h, {
                        className: Us()("SkyblockMapPin", {
                          Unknown: !DD.visited,
                          Current: DD.current
                        }),
                        disabled: dD.pending,
                        onClick: () => {
                          UD.travel(DD.travelKind, DD.travelId)
                        },
                        children: [JD && (0, hs.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: JD,
                          alt: ""
                        }), !JD && (0, hs.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, hs.jsx)(Gs.b, {
                            icon: DD.icon
                          })
                        }), (0, hs.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: DD.name
                        })]
                      }), DD.current && (0, hs.jsx)("span", {
                        className: Us()("SkyblockMapHereBadge", {
                          Above: DD.position[1] > 50
                        }),
                        children: uD("skyblockGame:mapYouAreHere")
                      })]
                    }, DD.id)
                  })), jD.portals.map((DD => (0, hs.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${DD.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${DD.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, hs.jsxs)(Is.h, {
                      className: "SkyblockMapPin",
                      disabled: dD.pending,
                      onClick: () => {
                        UD.travel(DD.travelKind, DD.travelId)
                      },
                      children: [(0, hs.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: DD.colour
                        },
                        "aria-hidden": "true",
                        children: (0, hs.jsx)(Gs.b, {
                          icon: DD.icon
                        })
                      }), (0, hs.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: DD.name
                      })]
                    })
                  }, DD.id))), jD.local && (0, hs.jsx)(Bs, {
                    controller: xD
                  })]
                })
              }), yD && (0, hs.jsx)(is.d, {
                zoom: hD,
                zoomInLabel: uD("skyblockGame:mapZoomIn"),
                zoomOutLabel: uD("skyblockGame:mapZoomOut")
              }), (0, hs.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: dD.feedback
              })]
            })
          }), (0, hs.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [jD.progress && (0, hs.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, hs.jsx)("span", {
                children: jD.progress
              }), (0, hs.jsx)(Zs, {
                percent: jD.percent,
                label: jD.progress
              })]
            }), jD.noLandmarks && (0, hs.jsx)("span", {
              children: uD("skyblockGame:mapNoLandmarks")
            }), jD.canTravel && (0, hs.jsx)("span", {
              className: "SkyblockMapHint",
              children: uD("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Ks(DD) {
      let {
        view: JD,
        controller: FD,
        navigation: kD
      } = DD;
      const {
        t: sD
      } = (0, es.I)(), {
        isTouchScreen: UD
      } = (0, xs.p)(["isTouchScreen"]);
      return (0, hs.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": sD("skyblockGame:mapLocal"),
        children: [UD && (0, hs.jsx)(Is.h, {
          className: "SkyblockMinimapOpen",
          onClick: FD.showLocal,
          children: sD("skyblockGame:map")
        }), (0, hs.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: JD.colour
          },
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: kD.display.mountTerrain,
            style: {
              width: JD.width,
              height: JD.height
            },
            children: [(0, hs.jsx)(ns, {
              imageKey: JD.imageKey,
              fallbackImageKey: JD.fallbackImageKey,
              geometryKey: JD.geometryKey,
              alt: JD.label
            }), (0, hs.jsx)(Vs, {
              mount: kD.display.mountMinimapSearchArea
            }), JD.markers.map((DD => (0, hs.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${DD.position[0]}%`,
                top: `${DD.position[1]}%`,
                color: DD.colour
              },
              title: DD.name,
              children: (0, hs.jsx)(Gs.b, {
                icon: DD.icon
              })
            }, DD.id)))]
          }), (0, hs.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: sD("skyblockGame:mapYouAreHere"),
            children: (0, hs.jsx)(Gs.b, {
              icon: "player"
            })
          })]
        }), (0, hs.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: JD.caption
        })]
      })
    }

    function Es(DD) {
      let {
        controller: JD
      } = DD;
      return (0, hs.jsxs)("div", {
        className: "SkyblockCompass",
        ref: JD.display.mountCompass,
        children: [(0, hs.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, hs.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, hs.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Ys(DD) {
      let {
        controller: JD,
        surface: FD
      } = DD;
      const {
        t: kD
      } = (0, es.I)(), sD = (0, ys.i)(oJ, JD.getSnapshot()), UD = Cs();
      return sD.enabled ? (0, hs.jsxs)(hs.Fragment, {
        children: ["hud" === FD && (0, hs.jsx)(ds.c, {
          placement: "statBars",
          children: sD.hud && (0, hs.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": sD.hud.colour
            },
            children: [(0, hs.jsx)(Zs, {
              percent: sD.hud.skill.percent,
              label: sD.hud.skill.xp,
              levelUpToken: sD.hud.levelUpToken,
              colour: sD.hud.colour
            }), (0, hs.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, hs.jsxs)("span", {
                children: [sD.hud.skill.label, " \xb7 ", sD.hud.skill.level]
              }), (0, hs.jsx)("span", {
                children: sD.hud.gain
              })]
            })]
          })
        }), "hud" === FD && (0, hs.jsx)(ds.c, {
          children: sD.hud && (0, hs.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, hs.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, hs.jsx)("strong", {
                children: sD.hud.skill.label
              }), (0, hs.jsx)("span", {
                children: sD.hud.gain
              })]
            }), (0, hs.jsx)(Zs, {
              percent: sD.hud.skill.percent,
              label: sD.hud.skill.xp,
              levelUpToken: sD.hud.levelUpToken,
              colour: sD.hud.colour
            }), (0, hs.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, hs.jsx)("span", {
                children: sD.hud.skill.level
              }), (0, hs.jsx)("span", {
                children: sD.hud.skill.xp
              })]
            })]
          })
        }), "menu" === FD && (0, hs.jsx)(qs.d, {
          show: sD.open,
          close: JD.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, hs.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: UD,
            onKeyDown: cs,
            children: [(0, hs.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, hs.jsxs)("div", {
                children: [(0, hs.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: kD("skyblockGame:skills")
                }), (0, hs.jsx)("p", {
                  children: kD("skyblockGame:skillsIntro")
                })]
              }), (0, hs.jsx)(Is.m, {
                padIgnore: !0,
                onClick: JD.dismiss
              })]
            }), (0, hs.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, hs.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: sD.skills.map((DD => (0, hs.jsxs)(Is.h, {
                  className: Us()("SkyblockSkillCard", {
                    Selected: DD.selected
                  }),
                  ariaPressed: DD.selected,
                  onClick: () => {
                    JD.select(DD.id)
                  },
                  children: [(0, hs.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, hs.jsx)(ps.c, {
                      itemName: DD.icon,
                      amount: 0
                    })
                  }), (0, hs.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, hs.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, hs.jsx)("strong", {
                        children: DD.label
                      }), (0, hs.jsx)("span", {
                        children: DD.level
                      })]
                    }), (0, hs.jsx)(Zs, {
                      percent: DD.percent,
                      label: `${DD.label}: ${DD.xp}`
                    }), (0, hs.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: DD.xp
                    })]
                  })]
                }, DD.id)))
              }), sD.detail && (0, hs.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, hs.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, hs.jsx)(ps.c, {
                    itemName: sD.detail.icon,
                    amount: 0
                  })
                }), (0, hs.jsx)("h3", {
                  children: sD.detail.label
                }), (0, hs.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: sD.detail.level
                }), (0, hs.jsx)("p", {
                  children: sD.detail.description
                }), (0, hs.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, hs.jsx)("strong", {
                    children: kD("skyblockGame:currentBenefit")
                  }), (0, hs.jsx)("span", {
                    children: sD.detail.benefit
                  })]
                }), (0, hs.jsx)(Zs, {
                  percent: sD.detail.percent,
                  label: sD.detail.xp
                }), (0, hs.jsx)("p", {
                  children: sD.detail.xp
                }), (0, hs.jsx)("h4", {
                  children: kD("skyblockGame:earnXp")
                }), (0, hs.jsx)("ul", {
                  children: sD.detail.sources.map((DD => (0, hs.jsx)("li", {
                    children: DD
                  }, DD)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ms = FD(1761),
      Ns = FD(7598),
      as = FD(414);

    function Rs(DD) {
      let {
        item: JD
      } = DD;
      return (0, hs.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, hs.jsx)(ps.c, {
          itemName: JD,
          amount: 0
        })
      })
    }

    function Hs(DD) {
      let {
        name: JD,
        percent: FD,
        progress: kD
      } = DD;
      return (0, hs.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, hs.jsx)(Zs, {
          percent: FD,
          label: `${(0,as.rb)(JD)}: ${kD}`
        }), (0, hs.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: kD
        })]
      })
    }

    function os(DD) {
      let {
        subquests: JD,
        showDescriptions: FD = !1
      } = DD;
      return (0, hs.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: JD.map((DD => {
          const JD = FD && "completed" === DD.status,
            kD = (0, hs.jsxs)("li", {
              className: Us()("SkyblockQuestStep", DD.status, {
                JustFinished: DD.justFinished,
                JustUnlocked: DD.justUnlocked
              }),
              tabIndex: JD ? 0 : void 0,
              children: [null !== DD.iconItem && (0, hs.jsx)(Rs, {
                item: DD.iconItem
              }), null === DD.iconItem && (0, hs.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === DD.status ? "\u2713" : "skipped" === DD.status ? "\u2212" : "\u25cb"
              }), (0, hs.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, hs.jsx)("strong", {
                  children: (0, hs.jsx)(Ns.e, {
                    text: DD.name
                  })
                }), FD && !JD && (0, hs.jsx)("span", {
                  children: (0, hs.jsx)(Ns.e, {
                    text: DD.description
                  })
                }), null !== DD.barPercent && (0, hs.jsx)(Hs, {
                  name: DD.name,
                  percent: DD.barPercent,
                  progress: DD.progress
                }), null === DD.barPercent && !JD && (0, hs.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: DD.statusLabel
                })]
              })]
            }, DD.id);
          return JD ? (0, hs.jsx)(Ms.f, {
            delayShow: 200,
            tooltipInner: (0, hs.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, hs.jsx)("span", {
                children: (0, hs.jsx)(Ns.e, {
                  text: DD.description
                })
              }), (0, hs.jsx)("strong", {
                children: DD.statusLabel
              })]
            }),
            children: kD
          }, DD.id) : kD
        }))
      })
    }

    function gs(DD) {
      let {
        quest: JD,
        select: FD
      } = DD;
      const {
        t: kD
      } = (0, es.I)(), sD = JD.focusStep;
      return (0, hs.jsxs)(Is.h, {
        className: Us()("SkyblockQuestCard", {
          Selected: JD.selected,
          Tracked: JD.tracked
        }),
        onClick: () => {
          FD(JD.id)
        },
        children: [(0, hs.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, hs.jsx)("strong", {
            children: (0, hs.jsx)(Ns.e, {
              text: JD.name
            })
          }), JD.tracked && (0, hs.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: kD("skyblockGame:currentQuest")
          })]
        }), sD && (0, hs.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== sD.iconItem && (0, hs.jsx)(Rs, {
            item: sD.iconItem
          }), (0, hs.jsx)(Hs, {
            name: sD.name,
            percent: sD.barPercent,
            progress: sD.progress
          })]
        }), (0, hs.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: JD.progress
        })]
      })
    }

    function vs(DD) {
      let {
        controller: JD,
        surface: FD
      } = DD;
      const kD = (0, ys.i)(lJ, JD.getSnapshot()),
        {
          t: sD
        } = (0, es.I)(),
        UD = Cs();
      return kD.enabled ? (0, hs.jsxs)(hs.Fragment, {
        children: ["hud" === FD && (0, hs.jsx)(hs.Fragment, {
          children: kD.tracked && (0, hs.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: PJ,
            children: (0, hs.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [kD.trackedStepPulse > 0 && (0, hs.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, kD.trackedStepPulse), (0, hs.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: sD("skyblockGame:currentQuest")
              }), (0, hs.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, hs.jsx)("strong", {
                  children: (0, hs.jsx)(Ns.e, {
                    text: kD.tracked.name
                  })
                }), null !== kD.tracked.clock && (0, hs.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: kD.tracked.clock
                })]
              }), (0, hs.jsx)(os, {
                subquests: kD.tracked.subquests
              })]
            })
          })
        }), "menu" === FD && (0, hs.jsx)(qs.d, {
          show: kD.open,
          close: JD.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, hs.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: UD,
            onKeyDown: cs,
            children: [(0, hs.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, hs.jsx)("div", {
                children: (0, hs.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: sD("skyblockGame:quests")
                })
              }), (0, hs.jsx)(Is.m, {
                padIgnore: !0,
                onClick: JD.dismiss
              })]
            }), (0, hs.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, hs.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, hs.jsx)("h3", {
                  children: sD("skyblockGame:current")
                }), 0 === kD.active.length && (0, hs.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sD("skyblockGame:noActiveQuests")
                }), kD.active.map((DD => (0, hs.jsx)(gs, {
                  quest: DD,
                  select: JD.select
                }, DD.id))), (0, hs.jsx)("h3", {
                  children: (0, hs.jsxs)("button", {
                    type: "button",
                    className: Us()("SkyblockQuestSectionToggle", {
                      Expanded: kD.completedExpanded
                    }),
                    "aria-expanded": kD.completedExpanded,
                    onClick: JD.toggleCompleted,
                    children: [(0, hs.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), sD("skyblockGame:completed"), (0, hs.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: kD.completed.length
                    })]
                  })
                }), kD.completedExpanded && 0 === kD.completed.length && (0, hs.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sD("skyblockGame:noCompletedQuests")
                }), kD.completedExpanded && kD.completed.map((DD => (0, hs.jsx)(gs, {
                  quest: DD,
                  select: JD.select
                }, DD.id)))]
              }), kD.detail && (0, hs.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [kD.detail.completed && (0, hs.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: sD("skyblockGame:completedQuest")
                }), (0, hs.jsx)("h3", {
                  children: (0, hs.jsx)(Ns.e, {
                    text: kD.detail.name
                  })
                }), (0, hs.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, hs.jsx)(Ns.e, {
                    text: kD.detail.description
                  })
                }), (0, hs.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [kD.detail.progress, null !== kD.detail.clock && (0, hs.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: kD.detail.clock
                  })]
                }), (0, hs.jsx)(os, {
                  subquests: kD.detail.subquests,
                  showDescriptions: !0
                }), kD.detail.tracked && (0, hs.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: kD.detail.trackLabel
                }), !kD.detail.completed && !kD.detail.tracked && (0, hs.jsx)(Is.q, {
                  onClick: JD.trackSelected,
                  disabled: !kD.detail.canTrack,
                  children: kD.detail.trackLabel
                }), kD.detail.canViewDialogue && (0, hs.jsx)(Is.h, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: JD.viewDialogue,
                  children: sD("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ps = FD(1788),
      ls = FD(4693);

    function Os(DD, JD, FD, kD, sD) {
      const UD = DD => "linear" === sD ? DD : {
          oJ: sD,
          point: DD
        },
        xD = {};
      for (const [dD, uD] of kD)
        for (const [JD, FD] of Object.entries(DD(dD, uD, UD))) xD[JD] ??= {
          timeline: []
        }, xD[JD].timeline.push(FD);
      return {
        MJ: JD,
        loop: FD,
        aJ: xD
      }
    }
    const Qs = .547,
      Xs = .022,
      ws = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      Ws = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function As(DD, JD, FD) {
      const {
        drop: kD = 0,
        shift: sD = 0,
        torso: UD = 0,
        nod: xD = 0,
        tilt: dD = 0,
        legs: uD = [0, 0],
        arms: pD = 0,
        spread: zD = 0
      } = JD, jD = Qs * Math.cos(UD) - Xs * Math.sin(UD), tD = Qs * Math.sin(UD) + Xs * Math.cos(UD), eD = FD([0, -kD, sD]);
      return {
        LowerBody: {
          timeFraction: DD,
          position: eD,
          rotation: FD([0, 0, 0])
        },
        UpperBody: {
          timeFraction: DD,
          position: eD,
          rotation: FD([UD, 0, dD])
        },
        HeadMesh: {
          timeFraction: DD,
          position: FD([0, jD - Qs - kD, tD - Xs + sD]),
          rotation: FD([UD + xD, 0, dD])
        },
        LegLeftMesh: {
          timeFraction: DD,
          rotation: FD([uD[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: DD,
          rotation: FD([uD[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: DD,
          rotation: FD([pD, 0, zD])
        },
        ArmRightMesh: {
          timeFraction: DD,
          rotation: FD([pD, 0, -zD])
        }
      }
    }

    function DU(DD, JD, FD) {
      return Os(As, DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function JU(DD) {
      return "number" === typeof DD ? [DD, DD] : DD
    }

    function FU(DD, JD, FD) {
      const {
        rise: kD = 0,
        shift: sD = 0,
        torso: UD = 0,
        twist: xD = 0,
        tilt: dD = 0,
        nod: uD = 0,
        cock: pD = 0,
        arms: zD = 0,
        spread: jD = 0
      } = JD, [tD, eD] = JU(zD), [yD, hD] = JU(jD);
      return {
        TorsoNode: {
          timeFraction: DD,
          position: FD([0, kD, sD]),
          rotation: FD([UD, xD, dD])
        },
        HeadMesh: {
          timeFraction: DD,
          rotation: FD([uD, 0, pD])
        },
        ArmLeftMesh: {
          timeFraction: DD,
          rotation: FD([tD, 0, yD])
        },
        ArmRightMesh: {
          timeFraction: DD,
          rotation: FD([eD, 0, -hD])
        }
      }
    }
    const kU = [1.0625, -1, 0];

    function sU(DD) {
      return "number" === typeof DD ? [DD, DD] : DD
    }

    function UU(DD, JD, FD) {
      const {
        drop: kD = 0,
        shift: sD = 0,
        torso: UD = 0,
        tilt: xD = 0,
        nod: dD = 0,
        cock: uD = 0,
        legs: pD = [0, 0],
        arms: zD = 0,
        spread: jD = 0
      } = JD, [tD, eD] = sU(zD), [yD, hD] = sU(jD), rD = -UD, GD = -xD, [BD, LD, SD] = function(DD, JD) {
        const [FD, kD, sD] = [-kU[0], kU[1], -kU[2]], UD = FD * Math.cos(JD) - kD * Math.sin(JD), xD = FD * Math.sin(JD) + kD * Math.cos(JD);
        return [UD - FD, -(xD * Math.cos(DD) - sD * Math.sin(DD) - kD), xD * Math.sin(DD) + sD * Math.cos(DD) - sD]
      }(rD, GD), fD = FD([0, -kD, sD]);
      return {
        TorsoNode: {
          timeFraction: DD,
          position: FD([BD, LD - kD, SD + sD]),
          rotation: FD([rD, 0, GD])
        },
        HeadMesh: {
          timeFraction: DD,
          rotation: FD([-dD, 0, -uD])
        },
        ArmLeftMesh: {
          timeFraction: DD,
          rotation: FD([-tD, 0, -yD])
        },
        ArmRightMesh: {
          timeFraction: DD,
          rotation: FD([-eD, 0, hD])
        },
        LegLeftMesh: {
          timeFraction: DD,
          position: fD,
          rotation: FD([-pD[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: DD,
          position: fD,
          rotation: FD([-pD[1], 0, 0])
        }
      }
    }
    var xU = FD(41788),
      dU = FD(45655),
      uU = FD(41780);

    function pU(DD, JD, FD) {
      var kD, sD;
      const UD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return DD + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - DD) * FD
        },
        [xD, dD] = null !== (kD = DD.legs) && void 0 !== kD ? kD : [0, 0],
        [uD, pD] = null !== (sD = JD.legs) && void 0 !== sD ? sD : [0, 0];
      return {
        drop: UD(DD.drop, JD.drop),
        shift: UD(DD.shift, JD.shift),
        torso: UD(DD.torso, JD.torso),
        nod: UD(DD.nod, JD.nod),
        tilt: UD(DD.tilt, JD.tilt),
        legs: [UD(xD, uD), UD(dD, pD)],
        arms: UD(DD.arms, JD.arms),
        spread: UD(DD.spread, JD.spread)
      }
    }
    const zU = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      jU = DU(4400, !0, [
        [0, zU],
        [.16, {
          ...zU,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, zU],
        [.44, {
          ...zU,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, pU(zU, ws, .7)],
        [.66, pU(zU, ws, .78)],
        [.74, pU(zU, Ws, .65)],
        [.86, {
          ...zU,
          drop: .14
        }],
        [1, zU]
      ], "catmull-rom-spline"),
      tU = {
        ...zU,
        drop: .14,
        torso: .3,
        spread: .4
      },
      eU = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      yU = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      hU = {
        caveGolem: jU,
        magmaGolem: DU(3600, !0, [
          [0, tU],
          [.12, {
            ...tU,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...tU,
            tilt: -.08
          }],
          [.4, {
            ...tU,
            tilt: .06,
            drop: .11
          }],
          [.52, pU(tU, ws, .9)],
          [.62, pU(tU, Ws, .8)],
          [.7, pU(tU, Ws, .45)],
          [.78, pU(tU, Ws, .85)],
          [.9, {
            ...tU,
            drop: .17
          }],
          [1, tU]
        ], "catmull-rom-spline"),
        frostWraith: function(DD, JD, FD) {
          return Os(FU, DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, eU],
          [.14, {
            ...eU,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...eU,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...eU,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...eU,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...eU,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...eU,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...eU,
            rise: .16,
            tilt: -.04
          }],
          [1, eU]
        ], "catmull-rom-spline"),
        tikiTerror: function(DD, JD, FD) {
          return Os(UU, DD, JD, FD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, yU],
          [.16, {
            ...yU,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, yU],
          [.44, {
            ...yU,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.56, {
            drop: -.03,
            torso: -.28,
            nod: -.48,
            legs: [-.12, .12],
            arms: -1.45,
            spread: 1.1
          }],
          [.64, {
            drop: -.03,
            torso: -.32,
            tilt: .05,
            nod: -.52,
            legs: [-.12, .12],
            arms: -1.5,
            spread: 1.2
          }],
          [.72, {
            drop: -.03,
            torso: -.28,
            tilt: -.05,
            nod: -.48,
            legs: [-.12, .12],
            arms: -1.45,
            spread: 1.1
          }],
          [.86, {
            ...yU,
            drop: .1
          }],
          [1, yU]
        ], "catmull-rom-spline")
      },
      rU = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      GU = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      BU = Object.fromEntries(Object.entries(hU).map((DD => {
        let [JD, FD] = DD;
        return [JD, (0, uU.c)((0, xU.h)(FD), JD)]
      })));

    function LU(DD) {
      const JD = function(DD) {
        var JD;
        const FD = (0, dU.b)(DD).poseRig;
        return null !== (JD = GU[DD]) && void 0 !== JD ? JD : void 0 === FD ? null : rU[FD]
      }(DD);
      return null === JD ? null : BU[JD]
    }

    function SU(DD) {
      return {
        "--difficulty-colour": DD
      }
    }
    const fU = (0, ID.lazy)((() => (0, ls.b)(FD.e(291).then((() => FD(68876))), (DD => DD.MobPreview))));

    function nU(DD) {
      var JD, FD, kD;
      let {
        picker: sD,
        controller: UD
      } = DD;
      const {
        t: xD
      } = (0, es.I)(), dD = Cs(), {
        page: uD
      } = sD;
      return (0, hs.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: dD,
        onKeyDown: DD => {
          "ArrowLeft" === DD.key ? (DD.preventDefault(), DD.stopPropagation(), UD.previous()) : "ArrowRight" === DD.key ? (DD.preventDefault(), DD.stopPropagation(), UD.next()) : cs(DD)
        },
        style: SU(uD.colour),
        children: [(0, hs.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, hs.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: sD.dungeonName
          }), (0, hs.jsx)(Is.m, {
            padIgnore: !0,
            onClick: UD.dismiss
          })]
        }), (0, hs.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, hs.jsx)(Is.h, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !sD.canPrevious,
              onClick: UD.previous,
              children: (0, hs.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, hs.jsx)(Ps.e, {
                  name: "angle-up"
                })
              })
            }), (0, hs.jsxs)("div", {
              className: Us()("SkyblockBossPickerBoss", {
                Locked: !uD.unlocked
              }),
              children: [null !== uD.bossMobType && (0, hs.jsx)(ID.Suspense, {
                fallback: (0, hs.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, hs.jsx)(fU, {
                  className: "SkyblockBossPickerModel",
                  mobType: uD.bossMobType,
                  variation: uD.bossMobVariation,
                  animation: null !== (JD = LU(uD.bossMobType)) && void 0 !== JD ? JD : void 0
                })
              }), null === uD.bossMobType && (0, hs.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, hs.jsx)(Is.h, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !sD.canNext,
              onClick: UD.next,
              children: (0, hs.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, hs.jsx)(Ps.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, hs.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [uD.beaten && (0, hs.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), uD.label]
            }), (0, hs.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (FD = uD.bossName) && void 0 !== FD ? FD : "???"
            }), (0, hs.jsxs)("span", {
              className: Us()("SkyblockBossPickerRecord", {
                Locked: null !== uD.lockedHint
              }),
              children: [null !== uD.lockedHintHighlight && (0, hs.jsxs)(hs.Fragment, {
                children: [uD.lockedHintHighlight.before, (0, hs.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: SU(uD.lockedHintHighlight.colour),
                  children: [null !== uD.lockedHintHighlight.icon && (0, hs.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, hs.jsx)(ps.c, {
                      itemName: uD.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), uD.lockedHintHighlight.name]
                }), uD.lockedHintHighlight.after]
              }), null === uD.lockedHintHighlight && (null !== (kD = uD.lockedHint) && void 0 !== kD ? kD : uD.summary)]
            })]
          }), (0, hs.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: sD.pages.map((DD => (0, hs.jsx)("span", {
              className: Us()("SkyblockBossPickerDot", {
                Current: DD.current,
                Locked: !DD.unlocked
              }),
              style: SU(DD.colour)
            }, DD.difficulty)))
          }), (0, hs.jsx)(Is.v, {
            className: "SkyblockBossPickerFight",
            disabled: !uD.unlocked,
            onClick: UD.enter,
            children: xD("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function qU(DD) {
      let {
        dungeon: JD,
        select: FD
      } = DD;
      return (0, hs.jsxs)(Is.h, {
        className: Us()("SkyblockDungeonCard", {
          Selected: JD.selected
        }),
        onClick: () => {
          FD(JD.id)
        },
        children: [(0, hs.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, hs.jsx)("strong", {
            children: JD.name
          }), (0, hs.jsx)("span", {
            children: JD.beatenSummary
          })]
        }), (0, hs.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: JD.difficulties.map((DD => (0, hs.jsxs)("span", {
            className: Us()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: DD.beaten
            }),
            style: SU(DD.colour),
            title: DD.summary,
            children: [DD.beaten && (0, hs.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), DD.label]
          }, DD.difficulty)))
        })]
      })
    }

    function IU(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(wJ, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)(),
        sD = Cs();
      return FD.enabled ? (0, hs.jsxs)(qs.d, {
        show: FD.open,
        close: JD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [FD.picker && (0, hs.jsx)(nU, {
          picker: FD.picker,
          controller: JD
        }), !FD.picker && (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: kD("skyblockGame:dungeons")
              }), (0, hs.jsx)("p", {
                children: kD("skyblockGame:dungeonsIntro")
              })]
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              onClick: JD.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockDungeonList",
              children: FD.dungeons.map((DD => (0, hs.jsx)(qU, {
                dungeon: DD,
                select: JD.select
              }, DD.id)))
            }), FD.detail && (0, hs.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, hs.jsx)("h3", {
                children: FD.detail.name
              }), (0, hs.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: FD.detail.difficulties.map((DD => (0, hs.jsxs)("li", {
                  className: Us()("SkyblockDungeonRecord", {
                    Beaten: DD.beaten
                  }),
                  children: [(0, hs.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: SU(DD.colour),
                    children: [DD.beaten && (0, hs.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), DD.label]
                  }), (0, hs.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: DD.summary
                  })]
                }, DD.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function cU(DD) {
      let {
        collection: JD,
        select: FD
      } = DD;
      return (0, hs.jsxs)(Is.h, {
        className: Us()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: JD.selected,
          Locked: JD.locked
        }),
        ariaPressed: JD.selected,
        onClick: () => {
          FD(JD.id)
        },
        children: [(0, hs.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, hs.jsx)(ps.c, {
            itemName: JD.icon,
            amount: 0
          })
        }), (0, hs.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, hs.jsx)("strong", {
              children: JD.name
            }), (0, hs.jsx)("span", {
              children: JD.tier
            })]
          }), (0, hs.jsx)(Zs, {
            percent: JD.percent,
            label: `${JD.name}: ${JD.progress}`
          }), (0, hs.jsx)("span", {
            className: "SkyblockSkillXp",
            children: JD.progress
          })]
        })]
      })
    }

    function CU(DD) {
      let {
        collection: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)();
      return (0, hs.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, hs.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, hs.jsx)(ps.c, {
            itemName: JD.icon,
            amount: 0
          })
        }), (0, hs.jsx)("h3", {
          children: JD.name
        }), (0, hs.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: JD.tier
        }), (0, hs.jsx)("p", {
          children: JD.locked ? FD("skyblockGame:collectionLocked") : JD.count
        }), null !== JD.nextReward && (0, hs.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, hs.jsx)("strong", {
            children: FD("skyblockGame:collectionNextReward")
          }), (0, hs.jsx)("span", {
            children: JD.nextReward
          })]
        }), (0, hs.jsx)(Zs, {
          percent: JD.percent,
          label: JD.progress
        }), (0, hs.jsx)("p", {
          children: JD.progress
        })]
      })
    }

    function ZU(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(BF, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)(),
        sD = Cs();
      return FD.enabled ? (0, hs.jsx)(qs.d, {
        show: FD.open,
        close: JD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: kD("skyblockGame:collections")
              }), (0, hs.jsxs)("p", {
                children: [kD("skyblockGame:collectionsIntro"), " ", FD.tiersUnlocked]
              })]
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              onClick: JD.dismiss
            })]
          }), (0, hs.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: FD.categories.map((DD => (0, hs.jsxs)(Is.h, {
              className: Us()("SkyblockCollectionCategory", {
                Selected: DD.selected
              }),
              ariaPressed: DD.selected,
              padTabSelected: DD.selected,
              onClick: () => {
                JD.selectCategory(DD.id)
              },
              children: [(0, hs.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, hs.jsx)(ps.c, {
                  itemName: DD.icon,
                  amount: 0
                })
              }), (0, hs.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, hs.jsx)("strong", {
                  children: DD.label
                }), (0, hs.jsx)("span", {
                  children: DD.tiers
                })]
              })]
            }, DD.id)))
          }), (0, hs.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: FD.collections.map((DD => (0, hs.jsx)(cU, {
                collection: DD,
                select: JD.select
              }, DD.id)))
            }), FD.detail && (0, hs.jsx)(CU, {
              collection: FD.detail
            })]
          })]
        })
      }) : null
    }
    const VU = ["completed", "active", "available", "locked"],
      bU = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function TU(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(TF, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)(),
        sD = Cs();
      return FD.enabled ? (0, hs.jsx)(qs.d, {
        show: FD.open,
        close: JD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: kD("skyblockDevQuests:title")
              }), (0, hs.jsx)("p", {
                children: kD("skyblockDevQuests:intro")
              })]
            }), (0, hs.jsx)(Is.m, {
              onClick: JD.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [VU.map((DD => (0, hs.jsx)("span", {
              className: Us()("SkyblockQuestGraphLegendState", DD),
              children: kD(`skyblockDevQuests:state_${DD}`)
            }, DD))), bU.map((DD => (0, hs.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, hs.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, hs.jsx)("line", {
                  className: Us()("SkyblockQuestGraphEdge", DD),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), kD(`skyblockDevQuests:edge_${DD}`)]
            }, DD)))]
          }), (0, hs.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, hs.jsxs)("div", {
              className: Us()("SkyblockQuestGraphCanvas", {
                Planning: FD.planning
              }),
              style: {
                width: FD.width,
                height: FD.height
              },
              children: [(0, hs.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: FD.width,
                height: FD.height,
                "aria-hidden": "true",
                children: [(0, hs.jsx)("defs", {
                  children: (0, hs.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, hs.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), FD.edges.map((DD => (0, hs.jsx)("path", {
                  className: Us()("SkyblockQuestGraphEdge", DD.kind, {
                    InPlan: DD.inPlan
                  }),
                  d: DD.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, DD.key)))]
              }), FD.nodes.map((DD => (0, hs.jsxs)("button", {
                type: "button",
                className: Us()("SkyblockQuestGraphNode", DD.state, {
                  InPlan: DD.inPlan,
                  Hovered: DD.hovered
                }),
                style: {
                  left: DD.left,
                  top: DD.top,
                  width: 190,
                  height: 52
                },
                title: DD.id,
                onMouseEnter: () => {
                  JD.hover(DD.id)
                },
                onMouseLeave: () => {
                  JD.hover(null)
                },
                onFocus: () => {
                  JD.hover(DD.id)
                },
                onBlur: () => {
                  JD.hover(null)
                },
                onClick: () => {
                  JD.jump(DD.id)
                },
                children: [(0, hs.jsx)("strong", {
                  children: DD.name
                }), (0, hs.jsx)("span", {
                  children: DD.detail
                })]
              }, DD.id)))]
            })
          })]
        })
      }) : null
    }
    const iU = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      mU = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${vF}ms`,
        "--forge-duration": "2150ms"
      },
      KU = Array.from({
        length: 18
      }, ((DD, JD) => ({
        "--ember-left": `${(4+92*(.618034*JD%1)).toFixed(1)}%`,
        "--ember-size": 3 + JD % 3 * 2 + "px",
        "--ember-drift": 14 * (JD % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*JD%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*JD%8).toFixed(2)}s`
      })));

    function EU(DD) {
      if (DD.style.removeProperty("--part-size"), null === DD.parentElement || "wrap" === getComputedStyle(DD.parentElement).flexWrap) return;
      const JD = [...DD.children],
        FD = getComputedStyle(DD),
        kD = parseFloat(FD.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        sD = (DD.clientHeight - parseFloat(FD.rowGap) * (JD.length - 1)) / JD.length,
        UD = JD.map((DD => {
          const JD = getComputedStyle(DD),
            FD = DD.querySelector("h3"),
            UD = DD.querySelector(".SkyblockForgeParts");
          if (null === FD || null === UD) return kD;
          const xD = sD - parseFloat(JD.paddingTop) - parseFloat(JD.paddingBottom) - FD.offsetHeight - parseFloat(getComputedStyle(FD).marginBottom),
            dD = parseFloat(getComputedStyle(UD).columnGap),
            uD = UD.children.length;
          let pD = 0;
          for (let kD = 1; kD <= uD; kD++) {
            const DD = Math.ceil(uD / kD);
            pD = Math.max(pD, Math.min((UD.clientWidth - dD * (kD - 1)) / kD, (xD - dD * (DD - 1)) / DD))
          }
          return pD
        }));
      DD.style.setProperty("--part-size", `${Math.floor(Math.max(kD,Math.min(...UD)))}px`)
    }

    function YU(DD) {
      var JD, FD, kD, sD, UD;
      let {
        controller: xD
      } = DD;
      const dD = (0, ys.i)(WF, xD.getSnapshot()),
        {
          t: uD
        } = (0, es.I)(),
        pD = Cs(),
        zD = function() {
          const DD = (0, ID.useRef)(null),
            JD = (0, ID.useRef)(null);
          return (0, ID.useLayoutEffect)((() => {
            null !== DD.current && EU(DD.current)
          })), (0, ID.useCallback)((FD => {
            var kD;
            null === (kD = JD.current) || void 0 === kD || kD.disconnect(), JD.current = null, DD.current = FD, null !== FD && (JD.current = new ResizeObserver((() => {
              EU(FD)
            })), JD.current.observe(FD))
          }), [])
        }(),
        jD = function(DD) {
          const JD = (0, ID.useRef)(null);
          return (0, ID.useLayoutEffect)((() => {
            const DD = JD.current;
            if (null !== DD) {
              DD.style.removeProperty("font-size");
              for (let JD = 1.7; JD > 1.1 && DD.scrollWidth > DD.clientWidth; JD -= .1) DD.style.fontSize = JD - .1 + "rem"
            }
          }), [DD]), (0, ID.useCallback)((DD => {
            JD.current = DD
          }), [])
        }(null === (JD = dD.preview) || void 0 === JD ? void 0 : JD.name),
        eD = (0, ID.useRef)(null),
        yD = (0, ID.useRef)({}),
        hD = dD.forging,
        rD = null !== (FD = null === hD || void 0 === hD ? void 0 : hD.preview.tier) && void 0 !== FD ? FD : 0,
        GD = null !== (kD = null === hD || void 0 === hD ? void 0 : hD.preview.named) && void 0 !== kD && kD,
        BD = (0, ID.useMemo)((() => {
          return null === hD ? null : {
            flames: (DD = rD, JD = GD, Array.from({
              length: 26 + 6 * DD + (JD ? 20 : 0)
            }, ((DD, JD) => {
              const FD = JD < 6,
                kD = Math.random() * Math.PI * 2,
                sD = FD ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                UD = Math.cos(kD) * sD,
                xD = Math.sin(kD) * sD - 2 - 3 * Math.random(),
                dD = Math.random(),
                [uD, pD, zD] = FD ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : dD < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : dD < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [dD < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": uD,
                "--x0": `${(.15*UD).toFixed(2)}rem`,
                "--y0": `${(.15*xD).toFixed(2)}rem`,
                "--x": `${UD.toFixed(2)}rem`,
                "--y": `${xD.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${pD.toFixed(2)}rem`,
                "--duration": `${Math.round(zD)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: OF(rD, GD)
          };
          var DD, JD
        }), [null === hD || void 0 === hD ? void 0 : hD.id]);
      if (!dD.enabled) return null;
      const LD = dD.preview,
        SD = dD.arriving,
        fD = null !== SD && !SD.sameSword,
        nD = null !== LD && (0, hs.jsx)(ps.c, {
          itemName: LD.baseSword,
          amount: 0,
          enchantmentTier: LD.enchantmentTier
        });
      return (0, hs.jsx)(qs.d, {
        show: dD.open,
        close: xD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: pD,
          onKeyDown: cs,
          children: [(0, hs.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: KU.map(((DD, JD) => (0, hs.jsx)("span", {
              style: DD
            }, JD)))
          }), (0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: uD("skyblockGame:forgeTitle")
              }), (0, hs.jsx)("p", {
                children: uD("skyblockGame:forgeIntro")
              })]
            }), (0, hs.jsx)(Is.m, {
              onClick: xD.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, hs.jsx)("div", {
              ref: zD,
              className: Us()("SkyblockForgeSlots", {
                Locked: null !== hD
              }),
              children: dD.slots.map((DD => (0, hs.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, hs.jsx)("h3", {
                  children: DD.label
                }), (0, hs.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: DD.parts.map((JD => (0, hs.jsx)("button", {
                    type: "button",
                    className: Us()("SkyblockForgePart", {
                      Selected: JD.selected,
                      Missing: JD.placeholder
                    }),
                    disabled: JD.placeholder,
                    title: JD.placeholder ? uD("skyblockGame:forgePickParts") : JD.itemName,
                    "aria-pressed": JD.selected,
                    onClick: () => {
                      xD.select(DD.kind, JD.material)
                    },
                    children: (0, hs.jsx)(ps.c, {
                      itemName: JD.itemName,
                      amount: JD.owned
                    })
                  }, JD.material)))
                })]
              }, DD.kind)))
            }), (0, hs.jsxs)("div", {
              className: Us()("SkyblockForgeAnvil", {
                Named: null === LD || void 0 === LD ? void 0 : LD.named
              }),
              style: {
                "--tier": null === LD ? "transparent" : tD.xb[LD.enchantmentTier]
              },
              children: [(0, hs.jsxs)("div", {
                className: Us()("SkyblockForgeAltar", {
                  Forging: null !== hD
                }),
                style: null === hD ? void 0 : mU,
                children: [(0, hs.jsxs)("div", {
                  className: Us()("SkyblockForgeMount", {
                    Arrive: null !== SD
                  }),
                  children: [null === LD && (0, hs.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, hs.jsx)(ps.c, {
                      itemName: dD.unformedSword,
                      amount: 0
                    })
                  }), null !== LD && (0, hs.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== LD && null === hD && (0, hs.jsx)("div", {
                    ref: eD,
                    className: "SkyblockForgeFloat",
                    children: (0, hs.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: nD
                    })
                  }), null !== LD && (0, hs.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: lF.map(((DD, JD) => (0, hs.jsx)("span", {
                      className: Us()({
                        Rune: "" !== DD.rune
                      }),
                      style: DD.style,
                      children: DD.rune
                    }, JD)))
                  }), null !== hD && null !== BD && (0, hs.jsxs)(hs.Fragment, {
                    children: [(0, hs.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: BD.flames.map(((DD, JD) => (0, hs.jsx)("span", {
                        style: DD
                      }, JD)))
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: yD.current,
                      children: (0, hs.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: nD
                      })
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (rD >= 4 || GD) && (0, hs.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: BD.sparks.map(((DD, JD) => (0, hs.jsx)("span", {
                        style: DD
                      }, JD)))
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, hs.jsx)("p", {
                  className: Us()("SkyblockForgeStatus", null === (sD = dD.status) || void 0 === sD ? void 0 : sD.tone),
                  children: null === (UD = dD.status) || void 0 === UD ? void 0 : UD.text
                })]
              }), null === LD && (0, hs.jsx)("p", {
                className: Us()("SkyblockForgeName Waiting", {
                  ArriveText: fD
                }),
                children: uD(dD.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== LD && (0, hs.jsx)("h3", {
                ref: jD,
                className: Us()("SkyblockForgeName", {
                  ArriveText: fD
                }),
                title: LD.name,
                children: LD.name
              }), (null === LD || void 0 === LD ? void 0 : LD.named) && (0, hs.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: uD("skyblockGame:forgeSecret")
              }), (0, hs.jsxs)(Is.v, {
                className: "SkyblockForgeButton",
                disabled: !dD.canForge,
                title: null === LD ? void 0 : uD("skyblockGame:forgeCoalOwned", {
                  owned: String(dD.coalOwned)
                }),
                onClick: () => {
                  yD.current = function(DD) {
                    const JD = null === DD ? "none" : getComputedStyle(DD).transform,
                      FD = new DOMMatrixReadOnly("none" === JD ? void 0 : JD);
                    return {
                      "--settle-y": `${FD.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(FD.b,FD.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(eD.current), wF(), xD.forge(!(0, mJ.b)())
                },
                children: [uD("skyblockGame:forgeButton"), null !== LD && (0, hs.jsxs)("span", {
                  className: Us()("SkyblockForgeCost", {
                    Short: LD.coalShort
                  }),
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, hs.jsx)(ps.c, {
                      itemName: YF.d,
                      amount: 0
                    })
                  }), LD.coalCost]
                })]
              })]
            }), (0, hs.jsxs)("div", {
              className: Us()("SkyblockForgeDetails", {
                Named: null === LD || void 0 === LD ? void 0 : LD.named
              }),
              children: [(0, hs.jsx)("p", {
                className: Us()("SkyblockForgeLore", {
                  ArriveText: fD
                }),
                title: null === LD || void 0 === LD ? void 0 : LD.lore,
                children: null === LD || void 0 === LD ? void 0 : LD.lore
              }), (0, hs.jsxs)("dl", {
                className: Us()("SkyblockForgeStats", {
                  ArriveText: fD
                }),
                children: [null === LD && iU.map((DD => (0, hs.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, hs.jsx)("dt", {
                    children: uD(DD)
                  }), (0, hs.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, DD))), null === LD || void 0 === LD ? void 0 : LD.stats.map((DD => (0, hs.jsxs)("div", {
                  className: Us()("SkyblockForgeStat", {
                    Better: DD.better
                  }),
                  children: [(0, hs.jsx)("dt", {
                    children: DD.label
                  }), (0, hs.jsx)("dd", {
                    children: DD.value
                  })]
                }, DD.label)))]
              }), (0, hs.jsx)("ul", {
                className: Us()("SkyblockForgeEffects", {
                  ArriveText: fD
                }),
                children: null === LD || void 0 === LD ? void 0 : LD.effects.map((DD => (0, hs.jsx)("li", {
                  children: DD
                }, DD)))
              })]
            })]
          })]
        })
      })
    }
    var MU = FD(66781);

    function NU(DD) {
      let {
        itemName: JD,
        amount: FD,
        owned: kD
      } = DD;
      return (0, hs.jsxs)("span", {
        className: Us()("SmugglerPackPrice", {
          Short: FD > kD
        }),
        children: [(0, hs.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, hs.jsx)(ps.c, {
            itemName: JD,
            amount: 0
          })
        }), (0, hs.jsx)("span", {
          children: (0, ts.f)(FD)
        })]
      })
    }

    function aU(DD, JD) {
      return JD.justBought ? DD.justBought : JD.soldOut ? DD.soldOut : DD.buy
    }

    function RU(DD) {
      let {
        keys: JD,
        deal: FD,
        pending: kD,
        boughtCount: sD,
        onBuy: UD
      } = DD;
      const {
        t: xD
      } = (0, es.I)(), dD = function(DD) {
        return DD.prices.every((DD => {
          let {
            amount: JD,
            owned: FD
          } = DD;
          return JD <= FD
        }))
      }(FD);
      return (0, hs.jsxs)("div", {
        className: Us()("SmugglerPackPocket", {
          Bought: FD.justBought,
          Unaffordable: !dD,
          SoldOut: FD.soldOut && !FD.justBought
        }),
        children: [(0, hs.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, hs.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, hs.jsx)(ps.c, {
            itemName: FD.itemName,
            amount: 0,
            enchantmentTier: FD.enchantmentTier
          }), FD.amount > 1 && (0, hs.jsx)("span", {
            className: "SmugglerPackAmount",
            children: xD(JD.amount, {
              amount: FD.amount
            })
          })]
        }), (0, hs.jsx)("h3", {
          children: FD.displayName
        }), (0, hs.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, hs.jsx)("div", {
            className: "SmugglerPackPrices",
            children: FD.prices.map((DD => (0, hs.jsx)(NU, {
              ...DD
            }, DD.itemName)))
          }), (0, hs.jsx)(Is.h, {
            className: "SmugglerPackBuy",
            disabled: FD.soldOut || !dD || kD,
            onClick: () => {
              UD(FD.slot)
            },
            children: xD(aU(JD, FD))
          })]
        })]
      }, FD.justBought ? sD : 0)
    }

    function HU(DD) {
      let {
        keys: JD,
        open: FD,
        onDismiss: kD,
        wallet: sD,
        deals: UD,
        rotatesAtMs: xD,
        status: dD,
        pending: uD,
        boughtCount: pD,
        onBuy: zD,
        panelRef: jD,
        onKeyDown: tD
      } = DD;
      const {
        t: eD
      } = (0, es.I)(), yD = (0, MU.c)(JD, xD, FD);
      return (0, hs.jsx)(qs.d, {
        show: FD,
        close: kD,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: jD,
          onKeyDown: tD,
          children: [(0, hs.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, hs.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, hs.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "smugglerPackTitle",
                children: eD(JD.title)
              }), (0, hs.jsx)("p", {
                children: eD(JD.intro)
              })]
            }), (0, hs.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, hs.jsx)("div", {
                className: "SmugglerPackWallet",
                children: sD.map((DD => {
                  let {
                    itemName: JD,
                    amount: FD
                  } = DD;
                  return (0, hs.jsx)(NU, {
                    itemName: JD,
                    amount: FD,
                    owned: FD
                  }, JD)
                }))
              }), (0, hs.jsx)(Is.m, {
                onClick: kD
              })]
            })]
          }), (0, hs.jsx)("div", {
            className: "SmugglerPackPockets",
            children: UD.map((DD => (0, hs.jsx)(RU, {
              keys: JD,
              deal: DD,
              pending: uD,
              boughtCount: pD,
              onBuy: zD
            }, DD.slot)))
          }), (0, hs.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, hs.jsx)("span", {
              className: "SmugglerPackRotates",
              children: yD
            }), null !== dD && (0, hs.jsx)("span", {
              className: Us()("SmugglerPackStatus", dD.tone),
              children: dD.text
            })]
          })]
        })
      })
    }
    const oU = "Doom Rivet",
      gU = "Doom Crest",
      vU = {
        title: "skyblockGame:smugglerTitle",
        intro: "skyblockGame:smugglerIntro",
        buy: "skyblockGame:smugglerBuy",
        justBought: "skyblockGame:smugglerJustBought",
        soldOut: "skyblockGame:smugglerSoldOut",
        amount: "skyblockGame:smugglerAmount",
        rotatesSoon: "skyblockGame:smugglerRotatesSoon",
        rotatesMinutes: "skyblockGame:smugglerRotatesMinutes",
        rotatesHours: "skyblockGame:smugglerRotatesHours"
      };

    function PU(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(Jk, JD.getSnapshot()),
        kD = Cs();
      return FD.enabled ? (0, hs.jsx)(HU, {
        keys: vU,
        open: FD.open,
        onDismiss: JD.dismiss,
        wallet: [{
          itemName: oU,
          amount: FD.rivetsOwned
        }, {
          itemName: gU,
          amount: FD.crestsOwned
        }],
        deals: FD.deals.map((DD => ({
          ...DD,
          prices: [{
            itemName: oU,
            amount: DD.rivets,
            owned: FD.rivetsOwned
          }, {
            itemName: gU,
            amount: DD.crests,
            owned: FD.crestsOwned
          }].filter((DD => {
            let {
              amount: JD
            } = DD;
            return JD > 0
          }))
        }))),
        rotatesAtMs: FD.rotatesAtMs,
        status: FD.status,
        pending: FD.pending,
        boughtCount: FD.boughtCount,
        onBuy: JD.buy,
        panelRef: kD,
        onKeyDown: cs
      }) : null
    }

    function lU(DD) {
      let {
        phase: JD,
        className: FD
      } = DD;
      return (0, hs.jsx)("span", {
        className: Us()("SkyblockMoon", `Moon-${JD}`, FD),
        "aria-hidden": "true"
      })
    }

    function OU(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(sk, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)();
      return FD.enabled ? (0, hs.jsx)(ds.c, {
        placement: "statBars",
        children: (0, hs.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Us()("SkyblockPassageChip", FD.open && "Open"),
          "aria-label": kD("skyblockGame:passageChipLabel", {
            phase: FD.phaseName
          }),
          title: kD("skyblockGame:passageChipLabel", {
            phase: FD.phaseName
          }),
          onMouseDown: DD => {
            DD.preventDefault()
          },
          onClick: JD.toggle,
          children: (0, hs.jsx)(lU, {
            phase: FD.phase
          }, FD.phase)
        })
      }) : null
    }

    function QU(DD) {
      let {
        fish: JD
      } = DD;
      return (0, hs.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, hs.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, hs.jsx)(ps.c, {
            itemName: JD.itemName,
            amount: 0
          })
        }), (0, hs.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: JD.displayName
          }), (0, hs.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: JD.where
          })]
        })]
      })
    }

    function XU(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(sk, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)(),
        sD = Cs();
      return FD.enabled ? (0, hs.jsx)(qs.d, {
        show: FD.open,
        close: JD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, hs.jsx)(lU, {
              phase: FD.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: kD("skyblockGame:passageTitle")
              }), (0, hs.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: FD.phaseName
              })]
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              onClick: JD.dismiss
            })]
          }), (0, hs.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: kD("skyblockGame:passageIntro")
          }), (0, hs.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, hs.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, hs.jsx)("h3", {
                children: kD("skyblockGame:passageVisiting")
              }), (0, hs.jsx)("ul", {
                className: "SkyblockPassageList",
                children: FD.visitors.map((DD => (0, hs.jsx)(QU, {
                  fish: DD
                }, DD.itemName)))
              })]
            }), (0, hs.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== FD.resting && (0, hs.jsxs)(hs.Fragment, {
                children: [(0, hs.jsx)("h3", {
                  children: kD("skyblockGame:passageResting")
                }), (0, hs.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, hs.jsx)(QU, {
                    fish: FD.resting
                  })
                })]
              }), (0, hs.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, hs.jsx)(lU, {
                  phase: FD.nextPhase
                }), (0, hs.jsx)("span", {
                  children: FD.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function wU() {
      return (0, hs.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((DD => (0, hs.jsx)("i", {
          style: {
            "--sparkle-index": DD
          }
        }, DD)))
      })
    }

    function WU(DD) {
      var JD;
      let {
        charm: FD,
        view: kD,
        controller: sD
      } = DD;
      const {
        t: UD
      } = (0, es.I)(), xD = kD.shop, dD = (null === (JD = kD.sparkle) || void 0 === JD ? void 0 : JD.id) === FD.id;
      return (0, hs.jsxs)("li", {
        className: Us()("SkyblockLampLightCharm", FD.owned && "Owned", FD.socketed && "Socketed"),
        children: [dD && (0, hs.jsx)(wU, {}, kD.sparkle.count), (0, hs.jsx)("h4", {
          children: FD.name
        }), (0, hs.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: FD.effect
        }), (0, hs.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: FD.lines.map((DD => (0, hs.jsxs)("li", {
            className: Us()("SkyblockLampLightOddsLine", "better" === DD.tone ? "Better" : "worse" === DD.tone ? "Worse" : "Same"),
            children: [(0, hs.jsx)("span", {
              className: "Before",
              children: DD.before
            }), (0, hs.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, hs.jsx)("span", {
              className: "After",
              children: DD.after
            })]
          }, DD.label)))
        }), (0, hs.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: FD.owned ? FD.socketed ? (0, hs.jsxs)(hs.Fragment, {
            children: [(0, hs.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: UD("skyblockGame:lampLightSocketed")
            }), (0, hs.jsx)(Is.X, {
              disabled: !kD.canCommand,
              ariaLabel: UD("skyblockGame:lampLightRemoveLabel", {
                charm: FD.name
              }),
              onClick: () => {
                sD.socket(null)
              },
              children: UD("skyblockGame:lampLightRemove")
            })]
          }) : (0, hs.jsx)(Is.h, {
            disabled: !kD.canCommand || !xD.heldRod,
            ariaLabel: UD("skyblockGame:lampLightSocketLabel", {
              charm: FD.name
            }),
            onClick: () => {
              sD.socket(FD.id)
            },
            children: UD("skyblockGame:lampLightSocket")
          }) : (0, hs.jsx)(Is.h, {
            disabled: !kD.canCommand || !FD.affordable,
            ariaLabel: UD("skyblockGame:lampLightBuyLabel", {
              item: FD.name,
              cost: FD.cost
            }),
            onClick: () => {
              sD.buy(FD.id)
            },
            children: FD.cost
          })
        })]
      })
    }

    function AU(DD) {
      var JD;
      let {
        tint: FD,
        view: kD,
        controller: sD
      } = DD;
      const {
        t: UD
      } = (0, es.I)();
      return (0, hs.jsxs)("li", {
        className: Us()("SkyblockLampLightTint", FD.wearing && "Wearing"),
        style: {
          "--tint-colour": FD.colour
        },
        children: [(null === (JD = kD.sparkle) || void 0 === JD ? void 0 : JD.id) === FD.id && (0, hs.jsx)(wU, {}, kD.sparkle.count), (0, hs.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, hs.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: FD.name
        }), FD.wearing ? (0, hs.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: UD("skyblockGame:lampLightWearing")
        }) : (0, hs.jsx)(Is.h, {
          disabled: !kD.canCommand || !FD.owned && !FD.affordable,
          ariaLabel: FD.owned ? UD("skyblockGame:lampLightWearLabel", {
            tint: FD.name
          }) : UD("skyblockGame:lampLightBuyLabel", {
            item: FD.name,
            cost: FD.cost
          }),
          onClick: () => {
            FD.owned ? sD.wearTint(FD.id) : sD.buy(FD.id)
          },
          children: FD.owned ? UD("skyblockGame:lampLightWear") : FD.cost
        })]
      })
    }

    function Dx(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(Gk, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)(),
        sD = FD.shop;
      return (0, hs.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, hs.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: FD.balance
          }), (0, hs.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": FD.releasing,
            className: Us()("SkyblockLampLightSwitch", FD.releasing && "On"),
            disabled: FD.releasing ? "ready" !== FD.status : !FD.canCommand,
            onClick: () => {
              JD.setRelease(!FD.releasing)
            },
            children: [(0, hs.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, hs.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), kD("skyblockGame:lampLightRelease")]
          }), (0, hs.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: kD("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== FD.notice && (0, hs.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: FD.notice
        }), null !== sD && (0, hs.jsxs)(hs.Fragment, {
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, hs.jsx)("h3", {
              children: kD("skyblockGame:lampLightCharms")
            }), (0, hs.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: sD.oddsFor
            }), (0, hs.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((DD => (0, hs.jsx)("button", {
                type: "button",
                "aria-pressed": FD.situation === DD,
                className: Us()("SkyblockLampLightSituation", FD.situation === DD && "Selected"),
                onClick: () => {
                  JD.setSituation(DD)
                },
                children: kD("open" === DD ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, DD)))
            })]
          }), !sD.heldRod && (0, hs.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: kD("skyblockGame:lampLightHoldRod")
          }), (0, hs.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: sD.charms.map((DD => (0, hs.jsx)(WU, {
              charm: DD,
              view: FD,
              controller: JD
            }, DD.id)))
          }), (0, hs.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, hs.jsx)("h3", {
              children: kD("skyblockGame:lampLightTints")
            })
          }), (0, hs.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, hs.jsxs)("li", {
              className: Us()("SkyblockLampLightTint", "Islands", sD.wearingIslandColours && "Wearing"),
              children: [(0, hs.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, hs.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: kD("skyblockGame:lampLightIslandColours")
              }), sD.wearingIslandColours ? (0, hs.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: kD("skyblockGame:lampLightWearing")
              }) : (0, hs.jsx)(Is.h, {
                disabled: !FD.canCommand,
                ariaLabel: kD("skyblockGame:lampLightWearLabel", {
                  tint: kD("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  JD.wearTint(null)
                },
                children: kD("skyblockGame:lampLightWear")
              })]
            }), sD.tints.map((DD => (0, hs.jsx)(AU, {
              tint: DD,
              view: FD,
              controller: JD
            }, DD.id)))]
          })]
        })]
      })
    }

    function Jx(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(Gk, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)();
      return FD.releasing ? (0, hs.jsx)(ds.c, {
        children: (0, hs.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            JD.setRelease(!1)
          },
          children: [(0, hs.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, hs.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [kD("skyblockGame:lampLightReleasing"), " \xb7 ", FD.balance]
          }), (0, hs.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: kD("skyblockGame:lampLightKeepCatches")
          }), null !== FD.gained && (0, hs.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: FD.gained.text
          }, FD.gained.count)]
        })
      }) : null
    }

    function Fx(DD) {
      let {
        island: JD,
        view: FD,
        aim: kD
      } = DD;
      const {
        t: sD
      } = (0, es.I)(), UD = JD.featuredFish;
      return (0, hs.jsxs)("li", {
        className: Us()("SkyblockKeepersChairIsland", `Island-${JD.id}`, JD.favoured && "Aimed", !JD.relit && "Dark"),
        children: [(0, hs.jsx)("h3", {
          children: JD.name
        }), JD.relit && null !== UD ? (0, hs.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: sD("skyblockGame:keepersChairTideNotice")
          }), (0, hs.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, hs.jsx)(ps.c, {
              itemName: UD.itemName,
              amount: 0
            })
          }), (0, hs.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: UD.displayName
          })]
        }) : (0, hs.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, hs.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: sD("skyblockGame:keepersChairDark")
          })
        }), JD.relit && (JD.favoured ? (0, hs.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: sD("skyblockGame:keepersChairAimed")
        }) : (0, hs.jsx)(Is.h, {
          className: "SkyblockKeepersChairAim",
          disabled: !FD.canAim,
          ariaLabel: sD("skyblockGame:keepersChairAimLabel", {
            island: JD.name
          }),
          onClick: () => {
            kD(JD.id)
          },
          children: sD("skyblockGame:keepersChairAim")
        }))]
      }, JD.favoured ? FD.aimedCount : 0)
    }

    function kx(DD) {
      let {
        controller: JD,
        lampLight: FD
      } = DD;
      const kD = (0, ys.i)(pk, JD.getSnapshot()),
        sD = (0, ys.i)(Gk, FD.getSnapshot()),
        [UD, xD] = (0, ID.useState)("lamp"),
        {
          t: dD
        } = (0, es.I)(),
        uD = Cs();
      if (!kD.enabled) return null;
      const pD = "light" === UD && sD.enabled;
      return (0, hs.jsx)(qs.d, {
        show: kD.open,
        close: JD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: Us()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", pD && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: uD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: dD("skyblockGame:keepersChairTitle")
              }), (0, hs.jsx)("p", {
                children: dD(pD ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              ariaLabel: dD("skyblockGame:keepersChairClose"),
              onClick: JD.dismiss
            })]
          }), sD.enabled && (0, hs.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((DD => (0, hs.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === DD === pD,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === DD === pD ? "true" : void 0,
              className: Us()("SkyblockKeepersChairTab", "light" === DD === pD && "Selected"),
              onClick: () => {
                xD(DD)
              },
              children: [dD("lamp" === DD ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === DD && (0, hs.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: sD.balance
              })]
            }, DD)))
          }), pD ? (0, hs.jsx)(Dx, {
            controller: FD
          }) : (0, hs.jsx)(sx, {
            view: kD,
            controller: JD
          })]
        })
      })
    }

    function sx(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, es.I)();
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: JD.islands.map((DD => (0, hs.jsx)(Fx, {
            island: DD,
            view: JD,
            aim: FD.aim
          }, DD.id)))
        }), null !== JD.almanac && (0, hs.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: kD("skyblockGame:passageTitle")
          }), (0, hs.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, hs.jsx)(lU, {
              phase: JD.almanac.phase
            }), JD.almanac.phaseName]
          }), (0, hs.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, hs.jsx)(lU, {
              phase: JD.almanac.nextPhase
            }), JD.almanac.next]
          })]
        }), (0, hs.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: kD("skyblockGame:keepersChairFavour")
          }), JD.aimed && (0, hs.jsx)(Is.X, {
            className: "SkyblockKeepersChairRest",
            disabled: !JD.canAim,
            onClick: () => {
              FD.aim(null)
            },
            children: kD("skyblockGame:keepersChairRest")
          })]
        }), null !== JD.status && (0, hs.jsx)("p", {
          className: Us()("SkyblockKeepersChairStatus", "refused" === JD.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: JD.status.text
        })]
      })
    }

    function Ux(DD) {
      let {
        controller: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)(), kD = (0, ys.i)(jk, JD.getSnapshot());
      if (!kD.enabled) return null;
      const sD = kD.freshCount > 0 ? FD("skyblockGame:reachLogOpenNews", {
        count: kD.freshCount
      }) : FD("skyblockGame:reachLogOpen");
      return (0, hs.jsx)(ds.c, {
        placement: "statBars",
        children: (0, hs.jsxs)("button", {
          type: "button",
          className: Us()("SkyblockReachLogButton", kD.freshCount > 0 && "HasNews", kD.pending && "Pending"),
          "aria-label": sD,
          title: sD,
          onClick: JD.ask,
          children: [kD.news && (0, hs.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${kD.newsToken}`), (0, hs.jsx)("span", {
            className: Us()("SkyblockReachLogIcon", kD.news && "Jump"),
            "aria-hidden": "true",
            children: (0, hs.jsx)(ps.c, {
              itemName: ek,
              amount: 0
            })
          }, `icon:${kD.newsToken}`), kD.freshCount > 0 && (0, hs.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: kD.freshCount
          })]
        })
      })
    }

    function xx(DD) {
      let {
        gift: JD
      } = DD;
      return (0, hs.jsx)("li", {
        className: Us()("SkyblockRegularsGift", JD.given && "Given"),
        children: JD.text
      })
    }

    function dx(DD) {
      let {
        regular: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)();
      return (0, hs.jsxs)("li", {
        className: Us()("SkyblockRegularsCard", JD.tagged ? "Tagged" : "Untagged", JD.resting && "Resting"),
        children: [(0, hs.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: JD.fishName,
            children: (0, hs.jsx)(ps.c, {
              itemName: JD.itemName,
              amount: 0
            })
          }), (0, hs.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, hs.jsx)("h3", {
              children: JD.name
            }), (0, hs.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: JD.fishName
            })]
          })]
        }), (0, hs.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: JD.line
        }), (0, hs.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: JD.size
          }), JD.tagged && (0, hs.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: JD.resting ? FD("skyblockGame:regularsResting") : JD.meetings
          })]
        }), (0, hs.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: JD.chance
        }), (0, hs.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: JD.gifts.map((DD => (0, hs.jsx)(xx, {
            gift: DD
          }, DD.text)))
        }), JD.history.length > 0 && (0, hs.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: JD.history.map(((DD, JD) => (0, hs.jsx)("li", {
            children: DD
          }, JD)))
        })]
      })
    }

    function ux(DD) {
      let {
        controller: JD,
        island: FD
      } = DD;
      const {
        t: kD
      } = (0, es.I)(), sD = (0, ys.i)(Yk, JD.getSnapshot()), UD = sD.islands.find((DD => DD.id === FD));
      if (!sD.enabled || void 0 === UD) return null;
      const xD = kD("skyblockGame:regularsOpen");
      return (0, hs.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": xD,
        title: xD,
        onClick: () => {
          JD.openIsland(FD)
        },
        children: [(0, hs.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: kD("skyblockGame:regularsTitle")
        }), UD.regulars.map((DD => (0, hs.jsx)("span", {
          className: Us()("SkyblockRegularsStripIcon", DD.tagged && "Tagged"),
          title: DD.name,
          children: (0, hs.jsx)(ps.c, {
            itemName: DD.itemName,
            amount: 0
          })
        }, DD.id)))]
      })
    }

    function px(DD) {
      var JD;
      let {
        controller: FD
      } = DD;
      const kD = (0, ys.i)(Yk, FD.getSnapshot()),
        {
          t: sD
        } = (0, es.I)(),
        UD = Cs();
      if (!kD.enabled) return null;
      const xD = null !== (JD = kD.islands.find((DD => DD.id === kD.selected))) && void 0 !== JD ? JD : null;
      return (0, hs.jsx)(qs.d, {
        show: kD.open,
        close: FD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: UD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: sD("skyblockGame:regularsTitle")
              }), (0, hs.jsx)("p", {
                children: sD("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              onClick: FD.dismiss
            })]
          }), (0, hs.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: kD.islands.map((DD => {
              const JD = DD.id === kD.selected;
              return (0, hs.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": JD,
                "data-pad-tab": !0,
                "data-pad-selected": JD ? "true" : void 0,
                className: Us()("SkyblockReachLogTab", `Island-${DD.id}`, JD && "Selected", DD.charm.given && "GoldPage"),
                onClick: () => {
                  FD.selectIsland(DD.id)
                },
                children: (0, hs.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: DD.name
                })
              }, DD.id)
            }))
          }), (0, hs.jsxs)("div", {
            className: Us()("SkyblockRegularsPage", null !== xD && `Island-${xD.id}`),
            role: "tabpanel",
            children: [(0, hs.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: sD("skyblockGame:regularsHow")
            }), null !== xD && (0, hs.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: xD.regulars.map((DD => (0, hs.jsx)(dx, {
                regular: DD
              }, DD.id)))
            })]
          }), null !== xD && (0, hs.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, hs.jsx)("span", {
              className: Us()("SkyblockRegularsCharm", xD.charm.given && "Given"),
              children: xD.charm.text
            })
          })]
        })
      })
    }
    const zx = [{
        "--left": "12%",
        "--tilt": "14deg",
        "--duration": "11s",
        "--delay": "-3s"
      }, {
        "--left": "62%",
        "--tilt": "-10deg",
        "--duration": "14s",
        "--delay": "-9s"
      }],
      jx = Array.from({
        length: 6
      }, ((DD, JD) => ({
        "--x": `${(88*(.618034*JD%1)).toFixed(1)}%`,
        "--y": `${(10+37*JD%70).toFixed(1)}%`,
        "--size": 7 + JD % 3 * 3 + "rem",
        "--drift-x": 3 * (JD % 3 - 1) + "rem",
        "--drift-y": 2 * (JD % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + JD % 4 * 3 + "s",
        "--delay": 2.5 * -JD + "s"
      }))),
      tx = Array.from({
        length: 14
      }, ((DD, JD) => ({
        "--left": `${(3+94*((.618034*JD+.3)%1)).toFixed(1)}%`,
        "--size": 4 + JD % 4 * 2 + "px",
        "--sway": JD % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*JD%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*JD%12).toFixed(2)}s`
      }))),
      ex = (0, ID.memo)((function(DD) {
        let {
          island: JD
        } = DD;
        return (0, hs.jsxs)("div", {
          className: Us()("SkyblockReachLogDepths", null !== JD && `Island-${JD}`),
          "aria-hidden": "true",
          children: [zx.map(((DD, JD) => (0, hs.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: DD
          }, `shaft${JD}`))), jx.map(((DD, JD) => (0, hs.jsx)("span", {
            className: Us()("SkyblockReachLogMote", JD % 2 === 1 && "Violet"),
            style: DD
          }, `mote${JD}`))), tx.map(((DD, JD) => (0, hs.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: DD
          }, `bubble${JD}`)))]
        })
      })),
      yx = 100;

    function hx(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)();
      if (null === JD || 0 === JD.total) return null;
      const kD = yx * JD.aspect,
        sD = FD("skyblockGame:hiddenWatersCount", {
          found: JD.found,
          total: JD.total
        });
      return (0, hs.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${FD("skyblockGame:hiddenWatersTitle")}: ${sD}`,
        children: [(0, hs.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${kD}`,
          "aria-hidden": "true",
          children: [JD.islands.map(((DD, JD) => (0, hs.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (DD.left + DD.width / 2) * yx,
            cy: (DD.top + DD.height / 2) * kD,
            rx: DD.width / 2 * yx,
            ry: DD.height / 2 * kD
          }, JD))), JD.pins.map(((DD, JD) => (0, hs.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: DD.left * yx,
            cy: DD.top * kD,
            r: 13
          }, JD)))]
        }), (0, hs.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: FD("skyblockGame:hiddenWatersTitle")
          }), (0, hs.jsx)("span", {
            className: JD.found === JD.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: sD
          })]
        })]
      })
    }

    function rx(DD) {
      let {
        view: JD,
        island: FD
      } = DD;
      const {
        t: kD
      } = (0, es.I)(), sD = null === JD || void 0 === JD ? void 0 : JD.glimpses.get(FD);
      return void 0 === sD || 0 === sD.length ? null : (0, hs.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, hs.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: kD("skyblockGame:hiddenWatersGlimpsed")
        }), (0, hs.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: sD.map((DD => (0, hs.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, hs.jsx)(ps.c, {
              itemName: DD,
              amount: 0
            })
          }, DD)))
        })]
      })
    }
    const Gx = ["Bronze", "Silver", "Gold"],
      Bx = [{
        className: "Bloom",
        titleKey: "skyblockGame:reachLogRibbonBloomTitle",
        legendKey: "skyblockGame:reachLogLegendBloom"
      }, {
        className: "Chart",
        titleKey: "skyblockGame:reachLogRibbonChartTitle",
        legendKey: "skyblockGame:reachLogLegendChart"
      }, {
        className: "LetGo",
        titleKey: "skyblockGame:reachLogRibbonLetGoTitle",
        legendKey: "skyblockGame:reachLogLegendLetGo"
      }],
      Lx = Bx.slice(0, 2);

    function Sx(DD) {
      return DD ? Bx : Lx
    }

    function fx(DD) {
      let {
        fish: JD,
        letGoShown: FD
      } = DD;
      const {
        t: kD
      } = (0, es.I)();
      return (0, hs.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Gx.map(((DD, FD) => {
          const sD = FD < JD.marks;
          return (0, hs.jsx)("span", {
            className: Us()("SkyblockReachLogPip", DD, sD && "Earned", sD && JD.fresh && FD === JD.marks - 1 && "Newest"),
            title: kD(tk[FD])
          }, DD)
        })), (0, hs.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Sx(FD).map(((DD, FD) => (0, hs.jsx)("span", {
          className: Us()("SkyblockReachLogRibbon", DD.className, !0 === JD.ribbons[FD] && "Earned"),
          title: kD(DD.titleKey)
        }, DD.className)))]
      })
    }

    function nx(DD) {
      let {
        letGoShown: JD,
        haloShown: FD
      } = DD;
      const {
        t: kD
      } = (0, es.I)();
      return (0, hs.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, hs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kD("skyblockGame:reachLogMarks"),
          children: [(0, hs.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), kD("skyblockGame:reachLogLegendMarks")]
        }), Sx(JD).map((DD => (0, hs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kD(DD.titleKey),
          children: [(0, hs.jsx)("span", {
            className: Us()("SkyblockReachLogRibbon", DD.className, "Earned")
          }), kD(DD.legendKey)]
        }, DD.className))), (0, hs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kD("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, hs.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), kD("skyblockGame:reachLogLegendGlimmer")]
        }), FD && (0, hs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kD("skyblockGame:reachLogHaloTitle"),
          children: [(0, hs.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), kD("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function qx(DD) {
      let {
        returner: JD
      } = DD;
      return (0, hs.jsxs)("div", {
        className: Us()("SkyblockReachLogReturner", JD.back && "Back"),
        children: [(0, hs.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, hs.jsx)(ps.c, {
            itemName: JD.itemName,
            amount: 0
          })
        }), (0, hs.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: JD.line
        })]
      })
    }

    function Ix(DD) {
      let {
        fish: JD,
        letGoShown: FD
      } = DD;
      const {
        t: kD
      } = (0, es.I)();
      return (0, hs.jsxs)("li", {
        className: Us()("SkyblockReachLogCard", JD.caught ? "Caught" : "Unknown", JD.marks >= 3 && "GoldCard", JD.fresh && "Fresh", JD.visitor && "Visitor"),
        children: [JD.visitor && (0, hs.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: kD("skyblockGame:reachLogVisitor")
        }), JD.fresh && Array.from({
          length: 4
        }, ((DD, JD) => (0, hs.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, JD))), (0, hs.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [JD.halo && (0, hs.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: kD("skyblockGame:reachLogHaloTitle")
          }), (0, hs.jsx)(ps.c, {
            itemName: JD.itemName,
            amount: 0
          }), JD.glimmer && (0, hs.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: kD("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, hs.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: JD.name
        }), (0, hs.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: JD.chance
        }), (0, hs.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: JD.best
        }), (0, hs.jsx)(fx, {
          fish: JD,
          letGoShown: FD
        })]
      })
    }

    function cx(DD) {
      let {
        page: JD,
        letGoShown: FD,
        hiddenWaters: kD
      } = DD;
      const {
        t: sD
      } = (0, es.I)();
      return JD.awake ? (0, hs.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: JD.fish.map((DD => (0, hs.jsx)(Ix, {
          fish: DD,
          letGoShown: FD
        }, DD.itemName)))
      }) : (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: sD("skyblockGame:reachLogAsleep")
        }), (0, hs.jsx)(rx, {
          view: kD,
          island: JD.id
        })]
      })
    }

    function Cx(DD) {
      var JD, FD;
      let {
        controller: kD,
        regulars: sD,
        hiddenWaters: UD
      } = DD;
      const xD = (0, ys.i)(jk, kD.getSnapshot()),
        dD = function(DD) {
          return (0, ys.i)(Hk, DD.getSnapshot())
        }(UD),
        uD = (0, ys.i)(Yk, sD.getSnapshot()),
        {
          t: pD
        } = (0, es.I)(),
        zD = Cs();
      if (!xD.enabled) return null;
      const jD = null !== (JD = xD.pages.find((DD => DD.id === xD.selected))) && void 0 !== JD ? JD : null;
      return (0, hs.jsx)(qs.d, {
        show: xD.open,
        close: kD.dismiss,
        togglePointerLock: !1,
        className: Us()("SkyblockSkillsOverlay", uD.open && "SkyblockReachLogUnderLedger"),
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: zD,
          onKeyDown: cs,
          children: [(0, hs.jsx)(ex, {
            island: null !== (FD = null === jD || void 0 === jD ? void 0 : jD.id) && void 0 !== FD ? FD : null
          }), (0, hs.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: pD("skyblockGame:reachLogTitle")
              }), (0, hs.jsx)("p", {
                children: pD("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, hs.jsx)(hx, {
              view: dD
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              onClick: kD.dismiss
            })]
          }), (0, hs.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: xD.pages.map((DD => {
              const JD = DD.id === xD.selected,
                FD = DD.fish.some((DD => DD.fresh));
              return (0, hs.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": JD,
                "data-pad-tab": !0,
                "data-pad-selected": JD ? "true" : void 0,
                className: Us()("SkyblockReachLogTab", `Island-${DD.id}`, JD && "Selected", !DD.awake && "Asleep", DD.gold && "GoldPage", FD && "HasNews"),
                onClick: () => {
                  kD.selectPage(DD.id)
                },
                children: [(0, hs.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: DD.name
                }), DD.awake && (0, hs.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: pD("skyblockGame:reachLogCaughtCount", {
                    caught: DD.caught,
                    total: DD.total
                  })
                })]
              }, DD.id)
            }))
          }), (0, hs.jsxs)("div", {
            className: Us()("SkyblockReachLogPage", null !== jD && `Island-${jD.id}`),
            role: "tabpanel",
            children: [null !== jD && (0, hs.jsx)(cx, {
              page: jD,
              letGoShown: xD.letGoShown,
              hiddenWaters: dD
            }), !0 === (null === jD || void 0 === jD ? void 0 : jD.awake) && null !== jD.returner && (0, hs.jsx)(qx, {
              returner: jD.returner
            }), !0 === (null === jD || void 0 === jD ? void 0 : jD.awake) && (0, hs.jsx)(ux, {
              controller: sD,
              island: jD.id
            })]
          }), (0, hs.jsx)("footer", {
            className: Us()("SkyblockReachLogFooter", null !== jD && `Island-${jD.id}`, !0 === (null === jD || void 0 === jD ? void 0 : jD.gold) && "GoldPage"),
            children: !0 === (null === jD || void 0 === jD ? void 0 : jD.gold) ? (0, hs.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: pD("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, hs.jsxs)(hs.Fragment, {
              children: [(0, hs.jsx)(nx, {
                letGoShown: xD.letGoShown,
                haloShown: !0 === (null === jD || void 0 === jD ? void 0 : jD.fish.some((DD => DD.halo)))
              }), (0, hs.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: pD("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Zx = FD(7589);

    function Vx(DD) {
      let {
        conversation: JD,
        completedLabel: FD
      } = DD;
      return (0, hs.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, hs.jsxs)("header", {
          children: [(0, hs.jsx)("h3", {
            children: JD.questName
          }), JD.completed && (0, hs.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: FD
          })]
        }), JD.lines.map((DD => (0, hs.jsx)(Zx.c, {
          display: DD.display
        }, DD.key)))]
      })
    }

    function bx(DD) {
      let {
        controller: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)(), kD = (0, ys.i)(vk, JD.getSnapshot()), sD = Cs();
      if (!kD.enabled) return null;
      const UD = !kD.loading && 0 === kD.conversations.length;
      return (0, hs.jsx)(qs.d, {
        show: kD.open,
        close: JD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: FD("skyblockDialogue:title")
              }), (0, hs.jsx)("p", {
                children: FD("skyblockDialogue:intro")
              })]
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              onClick: JD.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: Us()("SkyblockDialogueBody", {
              SingleColumn: null !== kD.questFocus || 0 === kD.characters.length
            }),
            children: [null === kD.questFocus && kD.characters.length > 0 && (0, hs.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: kD.characters.map((DD => (0, hs.jsx)(Is.h, {
                className: Us()("SkyblockDialogueCharacter", {
                  Selected: DD.selected
                }),
                onClick: () => {
                  JD.selectCharacter(DD.id)
                },
                children: (0, hs.jsx)(zs.d, {
                  text: DD.styling
                })
              }, DD.id)))
            }), (0, hs.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== kD.questFocus && (0, hs.jsx)(Is.h, {
                className: "SkyblockDialogueBack",
                onClick: JD.showCharacters,
                children: FD("skyblockDialogue:allCharacters")
              }), kD.loading && (0, hs.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: FD("skyblockDialogue:loading")
              }), UD && (0, hs.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: FD(null === kD.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), kD.conversations.map((DD => (0, hs.jsx)(Vx, {
                conversation: DD,
                completedLabel: kD.completedLabel
              }, DD.questId)))]
            })]
          })]
        })
      })
    }

    function Tx(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(Xk, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)(),
        sD = Cs();
      return FD.enabled ? (0, hs.jsx)(qs.d, {
        show: FD.open,
        close: JD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: kD("skyblockGame:autographBook")
              }), (0, hs.jsx)("p", {
                children: kD("skyblockGame:autographBookIntro")
              })]
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              onClick: JD.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, hs.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, hs.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, hs.jsx)("strong", {
                  children: FD.total
                }), (0, hs.jsx)("span", {
                  children: kD("skyblockGame:autographTotal")
                })]
              }), (0, hs.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, hs.jsx)("strong", {
                  children: FD.rankTotal
                }), (0, hs.jsx)("span", {
                  children: kD("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === FD.entries.length ? (0, hs.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: kD("skyblockGame:autographBookEmpty")
            }) : (0, hs.jsx)("ul", {
              className: "SkyblockAutographList",
              children: FD.entries.map((DD => (0, hs.jsxs)("li", {
                className: Us()("SkyblockAutograph", {
                  Ranked: null !== DD.rank
                }),
                style: null === DD.rank ? void 0 : {
                  color: DD.rank.colour
                },
                children: [null !== DD.rank && (0, hs.jsx)(Ps.e, {
                  className: "SkyblockAutographRankIcon",
                  name: DD.rank.icon,
                  kit: (0, Ps.f)(DD.rank.icon)
                }), (0, hs.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: DD.name
                  }), (0, hs.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== DD.rank && (0, hs.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: DD.rank.label
                    }), (0, hs.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: DD.signedOn
                    })]
                  })]
                })]
              }, DD.key)))
            })]
          })]
        })
      }) : null
    }
    const ix = (0, ID.memo)((function(DD) {
        let {
          controller: JD
        } = DD;
        return (0, hs.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: JD.display.mountWaypoint,
          children: [(0, hs.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, hs.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, hs.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, hs.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, hs.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, hs.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      mx = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Kx(DD) {
      return "next" === DD.phase ? "\u2192" : mx[DD.kind]
    }
    const Ex = (0, ID.memo)((function(DD) {
      let {
        controller: JD,
        display: FD
      } = DD;
      const kD = (0, ys.i)(OJ, JD.getNotificationSnapshot()),
        [sD, UD] = (0, ID.useState)(!1);
      return (0, ys.f)("qteStateUpdated", (DD => {
        UD(DD.isActive)
      })), (0, hs.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (sD ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [kD && (0, hs.jsxs)("div", {
          className: `SkyblockQuestNotification ${kD.kind} ${kD.phase}`,
          style: {
            "--quest-notification-duration": `${kD.durationMs}ms`,
            ...kD.accent && {
              "--quest-notification-accent": kD.accent
            }
          },
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (kD.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Kx(kD)
            }), kD.iconItem && (0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, hs.jsx)(ps.c, {
                itemName: kD.iconItem,
                amount: 0
              })
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: kD.title
            }), (0, hs.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, hs.jsx)(Ns.e, {
                text: kD.name
              })
            }), kD.description && (0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, hs.jsx)(Ns.e, {
                text: kD.description
              })
            }), kD.reward && (0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, hs.jsx)(Ns.e, {
                text: kD.reward
              })
            })]
          })]
        }, kD.token), (null === kD || void 0 === kD ? void 0 : kD.waypointNameKey) && (0, hs.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": kD.waypointNameKey,
          "data-notification-token": kD.token,
          ref: FD.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${kD.token}`)]
      })
    }));

    function Yx(DD) {
      const JD = parseInt(DD.replace("#", ""), 16);
      return `${JD>>16&255}, ${JD>>8&255}, ${255&JD}`
    }
    const Mx = (0, ID.memo)((function(DD) {
      let {
        controller: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)(), kD = (0, ys.i)(SF, JD.getSnapshot());
      if (!kD) return null;
      const sD = "arrival" === kD.phase;
      return (0, hs.jsxs)("div", {
        className: Us()("SkyblockPortalTransit", {
          Departure: !sD,
          Arrival: sD
        }),
        style: {
          "--portal-rgb": Yx(kD.colour),
          "--portal-duration": `${kD.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, hs.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, hs.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            JD.finishArrival(kD.token)
          }
        }), (0, hs.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, hs.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !sD && (0, hs.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: FD("skyblockGame:portalTransitHeading")
          }), (0, hs.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: FD(kD.zoneNameKey)
          })]
        })]
      }, kD.token)
    }));

    function Nx() {
      const DD = document.querySelector(".SkyblockHudCoins"),
        JD = null === DD || void 0 === DD ? void 0 : DD.getBoundingClientRect();
      return JD && JD.width > 0 ? {
        x: JD.left + Math.min(JD.width, 24) / 2,
        y: JD.top + JD.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function ax(DD) {
      return {
        x: DD.left + DD.width / 2,
        y: DD.top + DD.height / 2
      }
    }

    function Rx() {
      var DD;
      const JD = null === (DD = document.querySelector(".HotBar")) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
      return JD && JD.width > 0 ? ax(JD) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Hx(DD) {
      let {
        items: JD,
        origins: FD,
        target: kD
      } = DD;
      return (0, hs.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: JD.map(((DD, JD) => {
          const sD = FD[JD];
          return (0, hs.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${sD.x}px`,
              top: `${sD.y}px`,
              "--item-dx": kD.x - sD.x + "px",
              "--item-dy": kD.y - sD.y + "px",
              "--item-delay": 2e3 + 160 * JD + "ms",
              "--item-flight": "700ms"
            },
            children: (0, hs.jsx)(ps.c, {
              itemName: DD.dailyRewardItemName,
              amount: 0
            })
          }, DD.dailyRewardItemName)
        }))
      })
    }

    function ox(DD, JD) {
      const FD = -Math.PI / 2 + 1.25 * (DD / (JD - 1) * 2 - 1),
        kD = 70 + DD % 3 * 22;
      return {
        x: Math.cos(FD) * kD,
        y: Math.sin(FD) * kD * .7
      }
    }

    function gx(DD) {
      let {
        origin: JD,
        target: FD,
        count: kD
      } = DD;
      const sD = [];
      for (let UD = 0; UD < kD; UD++) {
        const DD = ox(UD, kD);
        sD.push((0, hs.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${JD.x}px`,
            top: `${JD.y}px`,
            "--coin-bx": `${DD.x}px`,
            "--coin-by": `${DD.y}px`,
            "--coin-dx": FD.x - JD.x + "px",
            "--coin-dy": FD.y - JD.y + "px",
            "--coin-delay": `${CF(UD,kD)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, hs.jsx)(ps.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, UD))
      }
      return (0, hs.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: sD
      })
    }

    function vx(DD) {
      let {
        day: JD
      } = DD;
      const FD = cD[JD - 1];
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, hs.jsx)(ps.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, ts.f)(FD.dailyRewardCoins)]
        }), FD.dailyRewardItems.map((DD => (0, hs.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, hs.jsx)(ps.c, {
            itemName: DD.dailyRewardItemName,
            amount: 0
          }), "\xd7", DD.dailyRewardItemAmount]
        }, DD.dailyRewardItemName)))]
      })
    }

    function Px(DD) {
      let {
        day: JD
      } = DD;
      const FD = ZD(JD);
      return (0, hs.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: cD.map(((DD, kD) => {
          const sD = kD + 1;
          return (0, hs.jsxs)("li", {
            className: Us()("SkyblockDailyRewardTile", {
              Claimed: sD < JD && sD !== FD,
              Today: sD === JD,
              Tomorrow: sD === FD,
              Jackpot: sD === CD
            }),
            children: [(0, hs.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: sD
            }), (0, hs.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, hs.jsx)(ps.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, ts.f)(DD.dailyRewardCoins)]
            }), DD.dailyRewardItems.map((DD => (0, hs.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, hs.jsx)(ps.c, {
                itemName: DD.dailyRewardItemName,
                amount: 0
              }), "\xd7", DD.dailyRewardItemAmount]
            }, DD.dailyRewardItemName)))]
          }, sD)
        }))
      })
    }

    function lx(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)(), kD = (0, ID.useRef)(null), sD = (0, ID.useRef)(null), [UD, xD] = (0, ID.useState)(null);
      (0, ID.useLayoutEffect)((() => {
        var DD;
        const JD = null === (DD = kD.current) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
        if (JD) {
          var FD, UD;
          const DD = Array.from(null !== (FD = null === (UD = sD.current) || void 0 === UD ? void 0 : UD.children) && void 0 !== FD ? FD : [], (DD => ax(DD.getBoundingClientRect())));
          xD({
            origin: ax(JD),
            target: Nx(),
            itemOrigins: DD,
            itemTarget: Rx()
          })
        }
      }), []);
      const dD = ZD(JD.day),
        uD = function(DD, JD) {
          const [FD, kD] = (0, ID.useState)((() => (0, mJ.b)() ? DD : 0));
          return (0, ID.useEffect)((() => {
            if ((0, mJ.b)()) return;
            const FD = performance.now();
            let sD = 0;
            const UD = xD => {
              const dD = Math.min(Math.max((xD - FD) / JD, 0), 1);
              kD(Math.round(DD * (1 - (1 - dD) ** 3))), dD < 1 && (sD = requestAnimationFrame(UD))
            };
            return sD = requestAnimationFrame(UD), () => {
              cancelAnimationFrame(sD)
            }
          }), [DD, JD]), FD
        }(JD.coins, 450);
      return (0, hs.jsxs)("div", {
        className: Us()("SkyblockDailyReward", {
          Jackpot: JD.day === CD
        }),
        style: {
          "--daily-duration": `${JD.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, hs.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, hs.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, hs.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: FD("skyblockGame:dailyRewardTitle")
            }), (0, hs.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: FD("skyblockGame:dailyRewardDay", {
                day: String(JD.day)
              })
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: kD,
            children: [(0, hs.jsx)(ps.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, hs.jsxs)("span", {
              children: ["+", (0, ts.f)(uD)]
            })]
          }), JD.items.length > 0 && (0, hs.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: sD,
            children: JD.items.map((DD => (0, hs.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, hs.jsx)(ps.c, {
                itemName: DD.dailyRewardItemName,
                amount: 0
              }), "\xd7", DD.dailyRewardItemAmount]
            }, DD.dailyRewardItemName)))
          }), (0, hs.jsx)(Px, {
            day: JD.day
          }), (0, hs.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [FD("skyblockGame:dailyRewardComeBack"), (0, hs.jsx)(vx, {
              day: dD
            })]
          })]
        }), null !== UD && (0, hs.jsx)(gx, {
          origin: UD.origin,
          target: UD.target,
          count: JD.flyingCoins
        }), null !== UD && UD.itemOrigins.length === JD.items.length && (0, hs.jsx)(Hx, {
          items: JD.items,
          origins: UD.itemOrigins,
          target: UD.itemTarget
        })]
      })
    }
    const Ox = (0, ID.memo)((function(DD) {
        let {
          controller: JD
        } = DD;
        const FD = (0, ys.i)(qF, JD.getSnapshot());
        return FD ? (0, hs.jsx)(lx, {
          view: FD
        }, FD.token) : null
      })),
      Qx = "Gold Coin";

    function Xx(DD) {
      return 650 + 220 * DD
    }

    function wx(DD) {
      return {
        "--letter-delay": `${Xx(DD)}ms`,
        "--letter-land": `${Xx(DD)+300}ms`
      }
    }

    function Wx(DD) {
      let {
        letterCount: JD
      } = DD;
      return (0, hs.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, hs.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, hs.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, hs.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: JD
        }, ((DD, JD) => (0, hs.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: wx(JD),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, JD)))]
      })
    }

    function Ax(DD) {
      var JD, FD, kD;
      let {
        letter: sD,
        index: UD
      } = DD;
      const {
        t: xD
      } = (0, es.I)(), dD = null !== (JD = null === (FD = sD.items[0]) || void 0 === FD ? void 0 : FD.itemName) && void 0 !== JD ? JD : Qx;
      return (0, hs.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: wx(UD),
        children: [(0, hs.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, hs.jsx)(ps.c, {
            itemName: dD,
            amount: 0
          })
        }), (0, hs.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: xD(sD.reasonKey, null !== (kD = sD.reasonParams) && void 0 !== kD ? kD : void 0)
        }), (0, hs.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [sD.coins > 0 && (0, hs.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, hs.jsx)(ps.c, {
              itemName: Qx,
              amount: 0
            }), "+", (0, ts.f)(sD.coins)]
          }), sD.items.map(((DD, JD) => (0, hs.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, hs.jsx)(ps.c, {
              itemName: DD.itemName,
              amount: 0
            }), DD.label, " \xd7", DD.amount]
          }, JD)))]
        })]
      })
    }

    function Dd(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)();
      return (0, hs.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${JD.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Xx(JD.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, hs.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, hs.jsx)(Wx, {
              letterCount: JD.letters.length
            }), (0, hs.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: FD("skyblockGame:mailboxTitle")
            })]
          }), (0, hs.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: JD.letters.map(((DD, JD) => (0, hs.jsx)(Ax, {
              letter: DD,
              index: JD
            }, JD)))
          }), JD.more > 0 && (0, hs.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: FD("skyblockGame:mailboxMore", {
              count: String(JD.more)
            })
          })]
        })
      })
    }
    const Jd = (0, ID.memo)((function(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(VF, JD.getSnapshot());
      return FD ? (0, hs.jsx)(Dd, {
        view: FD
      }, FD.token) : null
    }));

    function Fd(DD) {
      let {
        controller: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)(), kD = (0, ys.i)(Lk, JD.getSnapshot());
      if (null === kD) return null;
      const sD = kD.fullSet ? "empty" === kD.fuelState ? {
        text: FD("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: FD("skyblockGame:magmawardHudFullSet", {
          worn: String(kD.wornCount)
        }),
        tone: "partial"
      };
      return (0, hs.jsx)(ds.c, {
        placement: "statBars",
        children: (0, hs.jsxs)("div", {
          className: Us()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${kD.fuelState}`, {
            "SkyblockMagmawardHud-partial": !kD.fullSet,
            "SkyblockMagmawardHud-armed": kD.fullSet && "empty" !== kD.fuelState
          }),
          children: [null !== kD.flare && (0, hs.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${kD.flare}`
          }, `flare:${kD.flareToken}`), (0, hs.jsx)("div", {
            className: Us()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: kD.setLit
            }),
            children: kD.pieces.map(((DD, JD) => (0, hs.jsx)("div", {
              className: Us()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: DD.worn,
                SkyblockMagmawardPieceJustWorn: DD.justWorn
              }),
              children: (0, hs.jsx)(ps.c, {
                itemName: DD.itemName,
                amount: 0
              })
            }, `${JD}:${DD.wornToken}`)))
          }, `pieces:${kD.setLitToken}`), (0, hs.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, hs.jsxs)("div", {
              className: Us()("SkyblockMagmawardFuelCounter", kD.pulse && `SkyblockMagmawardFuelCounter-${kD.pulse}`),
              children: [(0, hs.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, hs.jsx)(ps.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, hs.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: kD.fuel
              })]
            }, `counter:${kD.pulseToken}`), "burn" === kD.pulse && (0, hs.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${kD.pulseToken}`)]
          }), sD && (0, hs.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${sD.tone} SmallTextBold`,
            children: sD.text
          })]
        })
      })
    }

    function kd(DD) {
      let {
        controller: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, es.I)(), sD = (0, ys.i)(fk, JD.getSnapshot());
      return null === sD ? null : (0, hs.jsx)(ds.c, {
        placement: "statBars",
        children: (0, hs.jsxs)("div", {
          className: Us()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: sD.inRange
          }),
          style: {
            "--glowtide-colour": sD.colour
          },
          "aria-label": FD("skyblockGame:glowtideChipLabel"),
          children: [(0, hs.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), sD.inRange ? (0, hs.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: FD("skyblockGame:glowtideChipInRange")
          }, `call:${sD.inRangeToken}`) : (0, hs.jsxs)(hs.Fragment, {
            children: [(0, hs.jsx)("div", {
              ref: JD.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, hs.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: FD("skyblockGame:waypointDistance", {
                distance: fD(sD.distance, kD.code)
              })
            })]
          })]
        })
      })
    }

    function sd(DD) {
      let {
        controller: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)(), kD = (0, ys.i)(qk, JD.getSnapshot());
      return null === kD ? null : (0, hs.jsx)(ds.c, {
        placement: "statBars",
        children: (0, hs.jsxs)("div", {
          className: Us()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: kD.full
          }),
          "aria-label": FD("skyblockGame:glowMeterLabel", {
            fill: String(kD.fill),
            capacity: String(kD.capacity)
          }),
          children: [kD.burst && (0, hs.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${kD.burstToken}`), (0, hs.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${kD.ratio})`
              }
            }), kD.gained && (0, hs.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${kD.gainToken}`), kD.full && Array.from({
              length: 5
            }, ((DD, JD) => (0, hs.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, JD)))]
          }), kD.full && kD.rares.map((DD => (0, hs.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, hs.jsx)(ps.c, {
              itemName: DD,
              amount: 0
            })
          }, DD))), kD.ready && (0, hs.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, hs.jsx)("span", {
              children: FD("skyblockGame:glowMeterReady")
            })
          }, `ready:${kD.fullToken}`)]
        })
      })
    }

    function Ud(DD) {
      let {
        controller: JD
      } = DD;
      const {
        t: FD
      } = (0, es.I)(), kD = (0, ys.i)(ck, JD.getSnapshot());
      if (null === kD) return null;
      const sD = "waiting" === kD.phase,
        UD = {
          animationDuration: `${kD.waitMs}ms`,
          animationDelay: -kD.elapsedMs + "ms"
        },
        xD = sD ? void 0 : {
          animationDuration: `${kD.waitMs}ms`
        };
      return (0, hs.jsxs)("div", {
        className: sD ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [sD && (0, hs.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((DD, JD) => (0, hs.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, JD))), (0, hs.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: UD
          }), (0, hs.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, hs.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, hs.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: UD
            })]
          }), (0, hs.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, hs.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: xD,
          children: FD(kD.line)
        }, kD.lineIndex)]
      }, kD.token)
    }

    function xd(DD) {
      let {
        chart: JD,
        showHere: FD,
        className: kD
      } = DD;
      return (0, hs.jsx)("div", {
        className: Us()("SkyblockTideChartGrid", kD, null !== JD.pictureName && "Complete"),
        "aria-hidden": "true",
        children: JD.cells.map(((DD, kD) => {
          const sD = 0 !== (JD.pulseCells & 1 << kD),
            UD = JD.castCell === kD;
          return (0, hs.jsx)("span", {
            className: Us()("SkyblockTideChartCell", `Cell-${DD}`, sD && "Pulse", UD && "Cast", FD && JD.hereCell === kD && "Here")
          }, `${kD}:${sD?`p${JD.pulseToken}`:""}:${UD?`c${JD.castToken}`:""}`)
        }))
      })
    }

    function dd(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(Zk, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)(),
        sD = FD.chip;
      if (!FD.enabled || null === sD) return null;
      const UD = kD("skyblockGame:tideChartsChipLabel", {
        island: sD.islandName,
        lit: String(sD.lit),
        ink: String(sD.ink)
      });
      return (0, hs.jsx)(ds.c, {
        placement: "statBars",
        children: (0, hs.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Us()("SkyblockTideChartsChip", FD.open && "Open", null !== sD.pictureName && "Complete"),
          "aria-label": UD,
          title: UD,
          onMouseDown: DD => {
            DD.preventDefault()
          },
          onClick: JD.toggle,
          children: [(0, hs.jsx)(xd, {
            chart: sD,
            showHere: !1,
            className: "Mini"
          }), (0, hs.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [sD.lit, "/", sD.ink]
          })]
        })
      })
    }

    function ud(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, ys.i)(Zk, JD.getSnapshot()),
        {
          t: kD
        } = (0, es.I)(),
        sD = Cs(),
        UD = FD.card;
      return FD.enabled && null !== UD ? (0, hs.jsx)(qs.d, {
        show: FD.open,
        close: JD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: cs,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: kD("skyblockGame:tideChartsTitle")
              }), (0, hs.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: kD("skyblockGame:tideChartsIntro")
              })]
            }), (0, hs.jsx)(Is.m, {
              padIgnore: !0,
              ariaLabel: kD("skyblockGame:tideChartsClose"),
              onClick: JD.dismiss
            })]
          }), FD.tabs.length > 1 && (0, hs.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": kD("skyblockGame:tideChartsIslands"),
            children: FD.tabs.map((DD => (0, hs.jsx)("button", {
              type: "button",
              className: Us()("SkyblockTideChartsTab", DD.selected && "Selected"),
              "aria-pressed": DD.selected,
              onClick: () => {
                JD.pe(DD.island)
              },
              children: DD.name
            }, DD.island)))
          }), (0, hs.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": UD.gridLabel,
              children: (0, hs.jsx)(xd, {
                chart: UD,
                showHere: !0,
                className: "Large"
              })
            }), (0, hs.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, hs.jsx)("h3", {
                children: UD.islandName
              }), (0, hs.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: UD.litText
              }), null === UD.pictureName ? (0, hs.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: kD("skyblockGame:tideChartsPictureHidden")
              }) : (0, hs.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: kD("skyblockGame:tideChartsPictureRevealed", {
                  picture: UD.pictureName
                })
              }, UD.pictureName), (0, hs.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, hs.jsxs)("li", {
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), kD("skyblockGame:tideChartsLegendLit")]
                }), (0, hs.jsxs)("li", {
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), kD("skyblockGame:tideChartsLegendClear")]
                }), null !== UD.hereCell && (0, hs.jsxs)("li", {
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), kD("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, hs.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, hs.jsx)("span", {
                  children: FD.turnsText
                }), (0, hs.jsx)("span", {
                  children: FD.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var pd = FD(1324);

    function zd(DD) {
      var JD;
      let {
        controller: FD
      } = DD;
      const {
        selectedLanguage: kD
      } = (0, es.I)(), sD = kD.code;
      (0, ID.useEffect)((() => {
        FD.setTranslator(((DD, JD) => (0, es.B)(sD, DD, JD)), sD, ((DD, JD) => (0, es.x)(sD, DD, JD)))
      }), [FD, sD]);
      const UD = (0, ys.i)(zD, FD.map.getSnapshot()),
        xD = null !== (0, pd.q)();
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)(Ex, {
          controller: FD.quests,
          display: FD.navigation.display
        }), UD.enabled && !xD && (0, hs.jsx)(Es, {
          controller: FD.navigation
        }), (0, hs.jsx)(rs, {
          controller: FD,
          minimap: UD.enabled && (null === (JD = UD.presentation) || void 0 === JD ? void 0 : JD.minimap) && (0, hs.jsx)(Ks, {
            view: UD.presentation.minimap,
            navigation: FD.navigation,
            controller: FD.map
          }),
          children: (0, hs.jsx)(vs, {
            controller: FD.quests,
            surface: "hud"
          })
        }), (0, hs.jsx)(ix, {
          controller: FD.navigation
        }), (0, hs.jsx)(Mx, {
          controller: FD.portalTransit
        }), (0, hs.jsx)(Ox, {
          controller: FD.dailyReward
        }), (0, hs.jsx)(Jd, {
          controller: FD.mailbox
        }), (0, hs.jsx)(Fd, {
          controller: FD.magmaward
        }), (0, hs.jsx)(kd, {
          controller: FD.glowtide
        }), (0, hs.jsx)(OU, {
          controller: FD.passage
        }), (0, hs.jsx)(dd, {
          controller: FD.tideCharts
        }), (0, hs.jsx)(sd, {
          controller: FD.glowMeter
        }), (0, hs.jsx)(Ux, {
          controller: FD.reachLog
        }), (0, hs.jsx)(Ud, {
          controller: FD.hushWait
        }), (0, hs.jsx)(Jx, {
          controller: FD.lampLight
        }), (0, hs.jsx)(Ys, {
          controller: FD.skills,
          surface: "hud"
        })]
      })
    }

    function jd(DD) {
      let {
        controller: JD
      } = DD;
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)(ms, {
          controller: JD.map,
          navigation: JD.navigation
        }), (0, hs.jsx)(Ys, {
          controller: JD.skills,
          surface: "menu"
        }), (0, hs.jsx)(vs, {
          controller: JD.quests,
          surface: "menu"
        }), (0, hs.jsx)(IU, {
          controller: JD.dungeons
        }), (0, hs.jsx)(ZU, {
          controller: JD.collections
        }), (0, hs.jsx)(TU, {
          controller: JD.questGraph
        }), (0, hs.jsx)(YU, {
          controller: JD.forge
        }), (0, hs.jsx)(PU, {
          controller: JD.smuggler
        }), (0, hs.jsx)(kx, {
          controller: JD.keepersChair,
          lampLight: JD.lampLight
        }), (0, hs.jsx)(Cx, {
          controller: JD.reachLog,
          regulars: JD.regulars,
          hiddenWaters: JD.hiddenWaters
        }), (0, hs.jsx)(px, {
          controller: JD.regulars
        }), (0, hs.jsx)(XU, {
          controller: JD.passage
        }), (0, hs.jsx)(ud, {
          controller: JD.tideCharts
        }), (0, hs.jsx)(bx, {
          controller: JD.dialogue
        }), (0, hs.jsx)(Tx, {
          controller: JD.autographs
        })]
      })
    }
    var td = FD(12619);
    const ed = MF + vF;

    function yd(DD, JD) {
      const FD = [{
        sound: "rpgKnifeSlice1",
        beat: MF,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: MF,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: MF,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: MF,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: MF,
        lead: 60,
        volume: .6,
        rate: 1
      }, {
        sound: "zapAccent1",
        beat: 360,
        lead: 60,
        volume: .3,
        rate: 1.3
      }, {
        sound: "firecracker",
        pe: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: ed + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        pe: !0,
        beat: ed + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: ed + 60,
        lead: 180,
        volume: .5 + .06 * DD,
        rate: .82 + .07 * DD
      }];
      return DD >= 4 && FD.push({
        sound: "exp_levelup",
        beat: ed + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), JD && FD.push({
        sound: "trumpetFlare",
        beat: ed + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), FD.push({
        sound: "harp_pling",
        beat: NF,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), FD
    }
    class hd {
      constructor(DD) {
        this.deps = DD, this.pending = new Map, this.localHook = null
      }
      hookWaiting(DD, JD) {
        this.pending.delete(DD);
        const FD = this.deps.now();
        if (null === JD) {
          var kD;
          if ((null === (kD = this.localHook) || void 0 === kD ? void 0 : kD.hookId) === DD) {
            const DD = FD >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(DD)
          }
          return
        }
        const sD = FD + JD;
        this.settle(DD, sD) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(DD, {
          untilMs: FD + 1e3,
          biteAtMs: sD
        }))
      }
      getLocalHook() {
        var DD, JD;
        return null !== (DD = null === (JD = this.localHook) || void 0 === JD ? void 0 : JD.hookId) && void 0 !== DD ? DD : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const DD = this.deps.now();
        for (const [JD, {
            untilMs: FD,
            biteAtMs: kD
          }] of this.pending)(this.settle(JD, kD) || DD > FD) && this.pending.delete(JD)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(DD, JD) {
        const FD = this.deps.getLineOwner(DD);
        if (null === FD) return !1;
        if (!this.deps.isLocalPlayer(FD)) return !0;
        if (this.localHook = {
            hookId: DD,
            biteAtMs: JD
          }, !this.deps.isHushWaiting()) {
          const [JD, FD] = this.deps.getHookPosition(DD);
          this.deps.onCastLanded(JD, FD)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var rd = FD(3853);
    const Gd = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Bd = {
        1: {
          count: 24,
          rise: 2.5,
          colour: [79, 237, 237]
        },
        2: {
          count: 40,
          rise: 3.5,
          colour: [245, 209, 66]
        },
        3: {
          count: 64,
          rise: 5,
          colour: [206, 145, 206]
        }
      };
    class Ld {
      constructor(DD) {
        this.deps = DD, this.tell = null
      }
      receiveTell(DD) {
        let {
          biteTellTier: JD
        } = DD;
        this.tell = {
          tier: JD,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(DD) {
        const JD = this.tell;
        if (this.tell = null, !DD) return;
        const FD = null !== JD && this.deps.now() - JD.atMs <= 3e3 ? JD.tier : 0;
        this.deps.vibrate(Gd[FD])
      }
      burstAtHook() {
        const DD = this.tell,
          JD = this.deps.getLocalHookPosition();
        null === DD || DD.burst || null === JD || (DD.burst = !0, this.deps.playParticles(function(DD, JD) {
          let [FD, kD, sD] = JD;
          const {
            count: UD,
            rise: xD,
            colour: dD
          } = Bd[DD], [uD, pD, zD] = dD;
          return {
            texture: "glint",
            pos1: [FD - .3, kD, sD - .3],
            pos2: [FD + .3, kD + .2, sD + .3],
            dir1: [-.6, xD, -.6],
            dir2: [.6, 1.4 * xD, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: UD,
            gravity: [0, -4, 0],
            velocityGradients: [{
              timeFraction: 0,
              factor: 1,
              factor2: 1
            }, {
              timeFraction: 1,
              factor: .2,
              factor2: .2
            }],
            colorGradients: [{
              timeFraction: 0,
              minColor: [uD, pD, zD, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [uD, pD, zD, 0],
              maxColor: [uD, pD, zD, 0]
            }],
            blendMode: rd.e.Add,
            hideDist: 48
          }
        }(DD.tier, JD)))
      }
    }
    var Sd = FD(1495),
      fd = FD(2719),
      nd = FD(27),
      qd = FD(66699),
      Id = FD(870);
    const cd = Id.g.ke * Id.g.playerEyeToHeightRatio;
    class Cd {
      constructor(DD) {
        this.host = DD, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      mj(DD) {
        this.lava = DD, this.nextUpdateAt = 0
      }
      Yj() {
        var DD;
        const JD = this.host.now();
        if (JD < this.nextUpdateAt) return;
        this.nextUpdateAt = JD + 250;
        const FD = this.host.playerPosition(),
          kD = FD && this.findNearest([FD[0], FD[1] + cd, FD[2]]);
        if (!kD || kD.distance >= 40) return void this.stop();
        const sD = .5 * Math.min(1, (40 - kD.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(sD) : this.loop = this.host.play("lavaFlow", sD, kD.position, 40 + cd, 9, !0), null === (DD = this.loop) || void 0 === DD || DD.setPosition(kD.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var DD;
        null === (DD = this.loop) || void 0 === DD || DD.stop(), this.loop = null
      }
      findNearest(DD) {
        let JD = -1,
          FD = 1 / 0;
        for (let kD = 0; kD < this.lava.length; kD += 3) {
          const sD = this.lava[kD] - DD[0],
            UD = this.lava[kD + 1] - DD[1],
            xD = this.lava[kD + 2] - DD[2],
            dD = sD * sD + UD * UD + xD * xD;
          dD < FD && (FD = dD, JD = kD)
        }
        return JD < 0 ? null : {
          position: [this.lava[JD], this.lava[JD + 1], this.lava[JD + 2]],
          distance: Math.sqrt(FD)
        }
      }
    }
    var Zd = FD(2817),
      Vd = FD(66303);
    const bd = {
      "Grey Portal": "Gray"
    };
    for (const Rd of tD.Vc) bd[`${Rd} Portal`] = Rd;
    const Td = Object.keys(bd),
      md = Object.fromEntries(Td.map((DD => [DD, (0, tD.Q)(tD.F[`${(0,tD.Qd)(bd[DD])}Team`])])));
    Object.fromEntries(Td.map((DD => [DD, tD.F[`${(0,tD.Qd)(bd[DD])}UiText`]])));
    class Kd {
      constructor(DD, JD) {
        this.presentation = DD, this.portal = JD, this.unlocked = void 0
      }
      mj(DD) {
        const JD = !1 === this.unlocked && DD;
        this.unlocked = DD, this.Yj();
        const {
          min: FD,
          max: kD,
          unlockedBlock: sD
        } = this.portal;
        if (JD && this.presentation.hasChunk(...FD)) {
          const [DD, JD, UD] = md[sD];
          this.presentation.playParticles({
            pos1: [...FD],
            pos2: kD.map((DD => DD + 1)),
            dir1: [-1, 0, -1],
            dir2: [1, 1, 1],
            texture: "glint",
            minLifeTime: .4,
            maxLifeTime: 1.2,
            minEmitPower: .5,
            maxEmitPower: 1.5,
            minSize: .12,
            maxSize: .25,
            manualEmitCount: 80,
            hideDist: 64,
            gravity: [0, .5, 0],
            colorGradients: [{
              timeFraction: 0,
              minColor: [DD, JD, UD, 1],
              maxColor: [Math.min(255, DD + 55), Math.min(255, JD + 55), Math.min(255, UD + 90), 1]
            }],
            velocityGradients: [{
              timeFraction: 0,
              factor: 1,
              factor2: 1
            }],
            blendMode: 1
          })
        }
      }
      Yj() {
        var DD;
        const JD = this.unlocked ? this.portal.unlockedBlock : null !== (DD = this.portal.lockedBlock) && void 0 !== DD ? DD : "Light Gray Portal",
          {
            min: FD,
            max: kD
          } = this.portal;
        for (let sD = FD[0]; sD <= kD[0]; sD++)
          for (let DD = FD[1]; DD <= kD[1]; DD++)
            for (let UD = FD[2]; UD <= kD[2]; UD++) this.presentation.hasChunk(sD, DD, UD) && this.presentation.QG(sD, DD, UD) !== JD && this.presentation.jt(sD, DD, UD, JD)
      }
    }
    var Ed = FD(1334),
      Yd = FD(66764);
    FD(66754);
    const Md = {
        farming_1: {
          raises: DD => "NPC" === DD.type && "chef" === DD.variation,
          rise: .4
        },
        fishing_1: {
          raises: DD => "Draugr Warper" === DD.type,
          rise: .4
        }
      },
      Nd = (DD, JD, FD, kD) => {
        let {
          localPlayerId: UD
        } = kD;
        const xD = new ks({
          translate: (DD, JD) => (0, es.B)(Sd.g.get().getCurrentLanguageCode(), DD, JD),
          translateWithIcons: (DD, JD) => (0, es.x)(Sd.g.get().getCurrentLanguageCode(), DD, JD),
          setMenuOpen: DD => {
            DD ? (0, lD.B)() : (0, lD.k)()
          },
          dismissMenu: lD.m,
          publishSkills: DD => {
            OD.h.zj(oJ, DD, !0)
          },
          publishQuests: DD => {
            OD.h.zj(lJ, DD, !0)
          },
          publishQuestNotification: DD => {
            OD.h.zj(OJ, DD, !0)
          },
          publishDungeons: DD => {
            OD.h.zj(wJ, DD, !0)
          },
          publishCollections: DD => {
            OD.h.zj(BF, DD, !0)
          },
          publishMap: DD => {
            OD.h.zj(zD, DD, !0)
          },
          publishHud: DD => {
            OD.h.zj(Ak, DD, !0)
          },
          publishPortalTransit: DD => {
            OD.h.zj(SF, DD, !0)
          },
          isLoadingScreenUp: () => xs.e.get("loadingOverlayVisible"),
          publishDailyReward: DD => {
            OD.h.zj(qF, DD, !0)
          },
          publishMailbox: DD => {
            OD.h.zj(VF, DD, !0)
          },
          publishQuestGraph: DD => {
            OD.h.zj(TF, DD, !0)
          },
          publishForge: DD => {
            OD.h.zj(WF, DD, !0)
          },
          publishSmuggler: DD => {
            OD.h.zj(Jk, DD, !0)
          },
          publishKeepersChair: DD => {
            OD.h.zj(pk, DD, !0)
          },
          publishReachLog: DD => {
            OD.h.zj(jk, DD, !0)
          },
          publishLampLight: DD => {
            OD.h.zj(Gk, DD, !0)
          },
          publishMagmaward: DD => {
            OD.h.zj(Lk, DD, !0)
          },
          publishGlowtide: DD => {
            OD.h.zj(fk, DD, !0)
          },
          publishGlowMeter: DD => {
            OD.h.zj(qk, DD, !0)
          },
          publishHushWait: DD => {
            OD.h.zj(ck, DD, !0)
          },
          publishPassage: DD => {
            OD.h.zj(sk, DD, !0)
          },
          publishTideCharts: DD => {
            OD.h.zj(Zk, DD, !0)
          },
          publishRegulars: DD => {
            OD.h.zj(Yk, DD, !0)
          },
          publishHiddenWaters: DD => {
            OD.h.zj(Hk, DD, !0)
          },
          publishDialogue: DD => {
            OD.h.zj(vk, DD, !0)
          },
          publishAutographs: DD => {
            OD.h.zj(Xk, DD, !0)
          },
          onDailyRewardStarted: DD => {
            TD.playSound(UD, DD.day === CD ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (DD, JD) => {
            TD.playSound(UD, "exp_collect", .35, 1 + .6 * DD / (JD - 1)), OD.h.zj(IF, DD === JD - 1)
          },
          onDailyRewardItemLanded: DD => {
            TD.playSound(UD, "pickUp", .6, 1 + .15 * DD)
          },
          onMailboxStarted: () => {
            TD.playSound(UD, "rpgMetalClick", .6, 1), TD.playSound(UD, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            TD.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: nd.l,
          requestTracking: DD => {
            TD.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: DD
            })
          },
          requestDungeonEnter: (DD, JD) => {
            TD.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: DD,
              dungeonEnterDifficulty: JD
            })
          },
          requestQuestJump: DD => {
            TD.sendMessageToServer(mD, {
              devQuestsAction: "jump",
              devQuestsQuestId: DD
            })
          },
          requestQuestArrive: (DD, JD) => {
            TD.sendMessageToServer(mD, {
              devQuestsAction: "arrive",
              devQuestsQuestId: DD,
              devQuestsCompletes: JD
            })
          },
          requestForge: DD => {
            let {
              blade: JD,
              guard: FD,
              handle: kD
            } = DD;
            TD.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: JD,
              forgeGuard: FD,
              forgeHandle: kD
            })
          },
          requestDialogue: () => {
            TD.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (DD, JD) => {
            TD.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: DD,
              smugglerSlot: JD
            })
          },
          requestKeepersChairAim: DD => {
            TD.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: DD
            })
          },
          requestReachLogOpen: () => {
            TD.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: DD => {
            TD.sendMessageToServer("skyblockLampLightCommand", DD)
          },
          requestTravel: DD => {
            TD.sendMessageToServer("skyblockMapTravel", DD)
          }
        });
        let dD, uD, pD, jD, eD, yD, LD, SD, fD, nD, cD, ZD, bD, TD, iD = null;
        const KD = Md[null !== FD && void 0 !== FD ? FD : ""],
          ND = (DD, JD) => {
            null !== KD && void 0 !== KD && KD.raises(JD) && TD.setNametagOffset(DD, KD.rise)
          },
          HD = new Ld({
            getLocalHookPosition: () => {
              const DD = oD.getLocalHook();
              return null !== DD && TD.checkValid(DD) ? TD.PB(DD) : null
            },
            playParticles: DD => {
              TD.playParticleEffect(DD)
            },
            vibrate: DD => {
              QD.f.play("fishBite", DD)
            },
            now: () => performance.now()
          }),
          oD = new hd({
            getLineOwner: DD => TD.checkValid(DD) ? TD.getLineOwner(DD) : null,
            isLocalPlayer: DD => TD.isLocalPlayer(DD),
            getHookPosition: DD => {
              const [JD, , FD] = TD.PB(DD);
              return [JD, FD]
            },
            isHushWaiting: () => {
              var DD;
              return "waiting" === (null === (DD = xD.hushWait.getSnapshot()) || void 0 === DD ? void 0 : DD.phase)
            },
            onCastLanded: (DD, JD) => {
              xD.tideCharts.castLanded(DD, JD)
            },
            onLocalHookSettled: () => {
              HD.onLocalHookSettled()
            },
            onLocalWaitEnded: DD => {
              HD.onLocalWaitEnded(DD)
            },
            now: () => performance.now()
          }),
          XD = new Cd({
            now: () => performance.now(),
            playerPosition: () => TD.checkValid(UD) ? TD.PB(UD) : null,
            play: (DD, JD, FD, kD, sD, xD) => TD.playSound(UD, DD, JD, 1, {
              ss: FD,
              maxHearDist: kD,
              refDistance: sD
            }, xD)
          }),
          wD = new Map;
        let WD;
        return {
          plugins: {
            lavaParticles: (0, PD.e)(UD, (() => !XD.listsLava))
          },
          onCreate: DD => {
            TD = DD, iD = new Vd.SkyblockEntityFacing(DD, KD ? ND : null), xD.portalTransit.resumeArrival(null !== FD && void 0 !== FD ? FD : null), (null !== FD && void 0 !== FD ? FD : sD) === sD && (WD = OD.h.subscribe("appManagerUpdated|menuStack", (DD => {
              const JD = (0, Ed.E)(DD);
              "inventory" === (null === JD || void 0 === JD ? void 0 : JD.menu) && "Workbench" === JD.opt && "cross_to_hub" === xD.quests.getTrackedQuestId() && TD.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [kD, sD] of Object.entries(null !== (JD = ED[null !== FD && void 0 !== FD ? FD : ""]) && void 0 !== JD ? JD : {})) {
              var JD;
              wD.set(kD, new Kd({
                hasChunk: (JD, FD, kD) => DD.isBlockInLoadedChunk(JD, FD, kD),
                QG: (JD, FD, kD) => DD.blockIdToBlockName(DD.getBlockId(JD, FD, kD)),
                jt: (JD, FD, kD, sD) => {
                  DD.jt(JD, FD, kD, sD)
                },
                playParticles: JD => {
                  DD.playParticleEffect(JD)
                }
              }, sD))
            }
            bD = (0, Zd.i)((DD => (0, CJ.c)(DD) ? (0, CJ.b)(DD) : null)), xD.resolveItemName = (JD, FD) => {
              const kD = DD.getItemStat(UD, JD, "displayName");
              return kD && "object" === typeof kD && "translationKey" in kD ? FD(kD.translationKey, (0, es.u)(kD.params, fd.b.shown)) : "string" === typeof kD ? FD(kD) : JD
            }, xD.quests.notifications.onShown = DD => {
              "quest" === DD ? TD.playSound(UD, "magicAccent1", 1, 1) : "skillLevel" === DD ? TD.playSound(UD, "magicAccent1", 1, .6) : "landmark" === DD ? TD.playSound(UD, "trumpetFlare", 1, .6) : "npcNote" === DD ? TD.playSound(UD, "magicAccent2", .8, 1.1) : "started" === DD ? TD.playSound(UD, (0, td.i)("bigDrumSwish"), 1, 1) : TD.playSound(UD, (0, td.i)("rpgHandleSmallLeather"), 1, 1)
            }, xD.forge.onPartSelected = () => {
              TD.playSound(UD, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, xD.forge.onOpened = () => {
              ! function(DD) {
                DD.preloadSounds(yd(4, !0).map((DD => DD.sound)))
              }(DD)
            }, xD.forge.onForgeStarted = (JD, FD, kD) => function(DD, JD, FD, kD, sD) {
              const UD = [],
                xD = [],
                dD = FD => {
                  const kD = DD.playSound(JD, FD.pe ? (0, td.i)(FD.sound) : FD.sound, FD.volume, FD.rate);
                  kD && (xD.push(kD), void 0 !== FD.cutAfter && UD.push(setTimeout((() => {
                    kD.fade(kD.getVolume(), 0, 300)
                  }), FD.cutAfter)))
                };
              for (const uD of yd(FD, kD)) sD ? UD.push(setTimeout((() => {
                dD(uD)
              }), Math.max(0, uD.beat - uD.lead / uD.rate))) : uD.beat !== MF && "magicAccent2" !== uD.sound && "trumpetFlare" !== uD.sound || dD(uD);
              return () => {
                for (const DD of UD) clearTimeout(DD);
                for (const DD of xD) DD.fade(DD.getVolume(), 0, 120)
              }
            }(DD, UD, JD, FD, kD), xD.smuggler.onBought = () => {
              (0, qd.d)(TD, UD)
            }, xD.compass.register(new hD(xD.map, !0)), xD.compass.register(new hD(xD.map, !1)), xD.compass.register(new GD(xD.map)), xD.compass.register(new BD((() => xD.quests.getSnapshot().compassTarget)));
            for (const FD of ["enemy", "npc"]) xD.compass.register(new rD(xD.map, FD, (JD => DD.checkValid(JD) ? DD.PB(JD) : void 0), (JD => DD.isAlive(JD))))
          },
          onAfterRender: (DD, JD) => {
            const FD = TD.checkValid(UD) ? TD.PB(UD) : null;
            xD.navigation.afterRender(FD, performance.now(), JD), xD.glowtide.afterRender(FD, JD.cameraHeading), xD.tideCharts.afterRender(FD), oD.afterRender()
          },
          onClose: () => {
            var DD, JD, FD, kD, sD, UD, zD, tD, yD, hD, rD, GD, BD, qD, ID;
            WD && OD.h.unsubscribe(WD), null === (DD = bD) || void 0 === DD || DD(), XD.dispose(), null === (JD = iD) || void 0 === JD || JD.dispose(), oD.dispose(), xD.dispose(), null === (FD = dD) || void 0 === FD || FD(), null === (kD = uD) || void 0 === kD || kD(), null === (sD = pD) || void 0 === sD || sD(), null === (UD = jD) || void 0 === UD || UD(), null === (zD = eD) || void 0 === zD || zD(), null === (tD = LD) || void 0 === tD || tD(), null === (yD = undefined) || void 0 === yD || yD(), null === (hD = SD) || void 0 === hD || hD(), null === (rD = fD) || void 0 === rD || rD(), null === (GD = nD) || void 0 === GD || GD(), null === (BD = cD) || void 0 === BD || BD(), null === (qD = undefined) || void 0 === qD || qD(), null === (ID = ZD) || void 0 === ID || ID()
          },
          onPlayerChangeBlock: (DD, JD, kD, sD, dD, uD) => {
            if (DD === UD && "Air" === uD) {
              const DD = TD.getClientOption(UD, "creative");
              xD.skills.predictBlock([JD, kD, sD], dD, DD);
              const uD = function(DD, JD) {
                  if ("hub" === JD || "farming_1" === JD || "mining_1" === JD) return !aD.has(DD) || "hub" !== JD && "mining_1" !== JD ? Object.hasOwn(MD, DD) ? MD[DD] : void 0 : YD
                }(dD, FD),
                pD = ("hub" === FD || "mining_1" === FD) && (tD.md.some((DD => DD === dD)) || Object.hasOwn(RD, dD) || "mining_1" === FD && "Block of Coal" === dD);
              DD || void 0 === uD && !pD || TD.jt(JD, kD, sD, null !== uD && void 0 !== uD ? uD : YD)
            }
          },
          onPlayerAttackEntity: (DD, JD) => {
            if (DD !== UD || "Player" !== TD.getEntityType(JD)) return;
            const [FD, kD, sD] = TD.PB(JD);
            TD.burstParticlePreset("critical", [FD, kD + 1, sD], 10)
          },
          onChangeBlockFail: DD => {
            for (const {
                DD: JD
              }
              of DD) xD.skills.rejectBlock(JD)
          },
          onReceivedMessageFromServer: (DD, JD) => {
            if ("skyblockGatedPortal" === DD) {
              var FD;
              const [DD, kD] = JD;
              return void(null === (FD = wD.get(DD)) || void 0 === FD || FD.mj(kD))
            }
            if ("skyblockDailyReward" === DD) return void xD.dailyReward.mj(JD);
            if ("skyblockMailbox" === DD) return void xD.mailbox.mj(JD);
            if ("skyblockPortalTransit" === DD) return void xD.portalTransit.mj(JD);
            if ("skyblockLava" === DD) return void XD.mj(JD);
            if ("skyblockForge" === DD) return void xD.forge.mj(JD);
            if ("skyblockMagmaward" === DD) return void xD.magmaward.mj(JD);
            if ("skyblockGlowtide" === DD) return void xD.glowtide.mj(JD);
            if ("skyblockGlowMeter" === DD) return void xD.glowMeter.mj(JD);
            if ("skyblockHushWait" === DD) return void xD.hushWait.mj(JD);
            if ("skyblockPassage" === DD) {
              const DD = JD;
              return xD.passage.mj(DD), xD.reachLog.receivePassagePhase(DD.passagePhase), nD ??= (0, qD.v)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: xD.passage.show
              }), void xD.keepersChair.receivePassage({
                keepersChairPassagePhase: DD.passagePhase,
                keepersChairPassageNextPhase: DD.passageNextPhase,
                keepersChairPassageTurnsInMs: DD.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === DD) {
              const DD = JD;
              return xD.tideCharts.mj(DD), void(DD.tideCharts.length > 0 && (cD ??= (0, qD.v)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: xD.tideCharts.show
              })))
            }
            if (DD === gD.y) {
              var kD;
              const {
                hookId: DD,
                waiting: FD
              } = JD;
              return void oD.hookWaiting(DD, null !== (kD = null === FD || void 0 === FD ? void 0 : FD.remainingMs) && void 0 !== kD ? kD : null)
            }
            if ("skyblockBiteTell" === DD) return void HD.receiveTell(JD);
            if ("skyblockSmuggler" === DD) return void xD.smuggler.mj(JD);
            if ("skyblockKeepersChair" === DD) return xD.keepersChair.mj(JD), void xD.lampLight.setAtChair(xD.keepersChair.isAtChair());
            if ("skyblockLampLight" === DD) {
              const DD = JD;
              var sD;
              if (xD.lampLight.mj(DD), DD.lampLightReleasing) fD ??= (0, qD.v)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  xD.lampLight.setRelease(!1)
                }
              });
              else null === (sD = fD) || void 0 === sD || sD(), fD = void 0;
              return
            }
            if ("skyblockRegulars" === DD) return void xD.regulars.mj(JD);
            if ("skyblockHiddenWaters" === DD) return void xD.hiddenWaters.mj(JD);
            if ("skyblockReachLog" === DD) return xD.reachLog.mj(JD), void(SD ??= (0, qD.v)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: ek
              },
              onClick: xD.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === DD) {
              for (const [DD, FD, kD, sD] of JD) TD.jt(DD, FD, kD, sD);
              return
            }
            if ("skyblockHud" === DD) xD.receiveHud(JD);
            else if ("skyblockMap" === DD) xD.map.mj(JD);
            else if (DD === vD.g) xD.skills.mj(JD);
            else if (DD === VD && "dialogue" === JD.kind) xD.dialogue.mj(JD);
            else if (DD === VD) xD.quests.mj(JD);
            else if ("skyblockDungeons" === DD) xD.dungeons.mj(JD);
            else if ("sbCollections" === DD) xD.collections.mj(JD);
            else if ("skyblockQuestGraph" === DD) xD.questGraph.mj(JD);
            else {
              if ("skyblockAutographs" !== DD) return;
              xD.autographs.mj(JD)
            }
            if (!uD && xD.map.getSnapshot().enabled) {
              const DD = (0, qD.v)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: xD.map.show
                }),
                JD = (0, lD.H)(xD.map.show);
              uD = () => {
                DD(), JD()
              }
            }!pD && xD.skills.getSnapshot().enabled && (pD = (0, qD.v)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: xD.skills.show
            })), !LD && xD.collections.getSnapshot().enabled && (LD = (0, qD.v)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: xD.collections.show
            })), !jD && xD.quests.getSnapshot().enabled && (jD = (0, qD.v)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: xD.quests.show
            })), !ZD && xD.autographs.getSnapshot().enabled && (ZD = (0, qD.v)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: xD.autographs.show
            }));
            const UD = xD.dungeons.getSnapshot().enabled;
            var zD;
            (pD || jD || UD) && yD !== UD && (yD = UD, null === (zD = eD) || void 0 === zD || zD(), eD = (0, qD.v)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Yd
              },
              disabled: !UD,
              panel: !0,
              onClick: xD.dungeons.show
            }));
            dD || (dD = (0, lD.M)((0, ID.createElement)(zd, {
              controller: xD
            }), {
              content: (0, ID.createElement)(jd, {
                controller: xD
              }),
              onClose: xD.close
            }))
          },
          Yj: () => {
            var DD;
            for (const JD of wD.values()) JD.Yj();
            XD.Yj(), null === (DD = iD) || void 0 === DD || DD.Yj(), xD.skills.Yj(), xD.quests.Yj(), xD.dailyReward.Yj(), xD.mailbox.Yj(), xD.map.Yj()
          }
        }
      }
  },
  66923: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      d: () => sD
    });
    var kD = FD(424);
    const sD = (0, kD.Lb)([0, 0, -1]),
      UD = [{
        name: "S",
        bearing: (0, kD.Lb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, kD.Lb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sD
      }, {
        name: "W",
        bearing: (0, kD.Lb)([1, 0, 0])
      }]
  },
  66451: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      const kD = new Set,
        sD = new ResizeObserver(FD),
        UD = () => {
          const JD = new Set(document.querySelectorAll(DD));
          let UD = !1;
          for (const DD of kD) JD.has(DD) || (sD.unobserve(DD), kD.delete(DD), UD = !0);
          for (const DD of JD) kD.has(DD) || (sD.observe(DD), xD.observe(DD, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), kD.add(DD));
          UD && FD()
        },
        xD = new MutationObserver((JD => {
          JD.some((DD => "attributes" === DD.type)) && FD(), JD.some((JD => function(DD, JD, FD) {
            if ("childList" !== DD.type) return !1;
            for (const kD of DD.addedNodes)
              if (kD instanceof Element && (kD.matches(JD) || kD.querySelector(JD))) return !0;
            for (const kD of DD.removedNodes)
              if (kD instanceof Element)
                for (const DD of FD)
                  if (kD.contains(DD)) return !0;
            return !1
          }(JD, DD, kD))) && UD()
        }));
      xD.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const dD of JD) sD.observe(dD);
      return window.addEventListener("resize", FD), UD(), FD(), () => {
        sD.disconnect(), xD.disconnect(), window.removeEventListener("resize", FD)
      }
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  66930: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      g: () => UD
    });
    var kD = FD(66923);

    function sD(DD, JD, FD) {
      return [100 * (FD.mapMaxX - DD) / (FD.mapMaxX - FD.mapMinX), 100 * (JD - FD.mapMinZ) / (FD.mapMaxZ - FD.mapMinZ)]
    }

    function UD(DD, JD, FD, UD) {
      const [xD, dD] = sD(DD, JD, UD), uD = kD.d - FD;
      return {
        rotation: uD,
        transform: `rotate(${uD}rad) translate(-${xD}%, -${dD}%)`
      }
    }
  },
  12164: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => uD
    });
    var kD = FD(18),
      sD = FD(1725),
      UD = FD(105);
    const xD = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function dD() {
      return (0, UD.isMobile)() && "function" === typeof navigator.vibrate
    }
    const uD = new class {
      constructor(DD) {
        this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(DD, JD) {
        var FD;
        if (!this.deps.enabled()) return;
        const kD = xD[DD],
          sD = null !== JD && void 0 !== JD ? JD : kD.pattern;
        if (null === sD) return void console.warn("No vibration pattern for", DD);
        const UD = this.deps.now();
        UD - this.lastAnyAt < 40 && kD.priority < this.playingPriority || UD - (null !== (FD = this.lastAt.get(DD)) && void 0 !== FD ? FD : -1 / 0) < kD.minGapMs || UD < this.playingUntil && kD.priority < this.playingPriority || (this.lastAt.set(DD, UD), this.lastAnyAt = UD, this.playingUntil = UD + sD.reduce(((DD, JD) => DD + JD), 0), this.playingPriority = kD.priority, this.deps.vibrate(sD))
      }
    }({
      vibrate: DD => {
        navigator.vibrate([...DD])
      },
      now: () => performance.now(),
      enabled: () => dD() && kD.e.get("isTouchScreen") && kD.e.get("clientEscMenuOptions").vibration && !(0, sD.h)()
    })
  },
  41707: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      e: () => UD
    });
    var kD = FD(66);
    class sD {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(DD) {
        if (DD !== this.value) {
          this.value = DD;
          for (const DD of this.listeners) DD()
        }
      }
      claim(DD) {
        return this.set(DD), () => {
          this.value === DD && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function UD(DD) {
      const [JD, FD] = (0, kD.useState)((() => DD.get()));
      return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
        FD(DD.get())
      })))), [DD]), JD
    }
  },
  45655: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => yD
    });
    var kD = FD(870),
      sD = FD(45419);
    const UD = 1.2,
      xD = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        Op: .5,
        KkD: !1
      },
      dD = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        Op: .5,
        KkD: !1
      },
      uD = {
        physicsBodyDimensions: {
          width: kD.g.Fe,
          height: kD.g.ke
        },
        hitBoxDimensions: {
          width: kD.g.Fe + .4,
          height: kD.g.ke + .6
        },
        eyeHeight: kD.g.ke * kD.g.playerEyeToHeightRatio,
        rideHeight: kD.g.ke - .3,
        Op: .5,
        KkD: !1
      },
      pD = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        Op: .5,
        KkD: !1
      },
      zD = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        Op: .5,
        KkD: !1
      },
      jD = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        Op: .5,
        KkD: !1
      },
      tD = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        Op: .5,
        KkD: !1
      },
      eD = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: kD.g.Fe,
            height: kD.g.ke
          },
          hitBoxDimensions: {
            width: kD.g.Fe + .4,
            height: kD.g.ke + .6
          },
          eyeHeight: kD.g.ke * kD.g.playerEyeToHeightRatio,
          rideHeight: kD.g.ke - .1,
          Op: sD.d.Op,
          KkD: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          Op: .5,
          KkD: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          Op: .5,
          KkD: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          Op: .5,
          KkD: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          Op: .5,
          KkD: !1
        },
        Camel: {
          modelScale: UD,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          Op: .5,
          KkD: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          Op: .5,
          KkD: !1
        },
        "Cave Golem": xD,
        "Draugr Zombie": {
          ...uD,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": uD,
        "Frost Golem": xD,
        "Frost Zombie": {
          ...uD,
          defaultPose: "zombie"
        },
        "Frost Skeleton": uD,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: kD.g.Fe,
            height: kD.g.ke
          },
          hitBoxDimensions: {
            width: kD.g.Fe + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Op: .5,
          KkD: !1
        },
        Wolf: pD,
        Bear: zD,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          Op: .5,
          KkD: !1
        },
        Stag: jD,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          Op: .5,
          KkD: !1
        },
        Gorilla: tD,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          Op: .5,
          KkD: !1
        },
        "Draugr Huntress": uD,
        "Magma Golem": xD,
        "Spirit Golem": xD,
        "Spirit Wolf": pD,
        "Spirit Bear": zD,
        "Spirit Stag": jD,
        "Spirit Gorilla": tD,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          Op: .5,
          KkD: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          Op: .5,
          KkD: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          Op: .5,
          KkD: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: kD.g.Fe,
            height: kD.g.ke
          },
          hitBoxDimensions: {
            width: kD.g.Fe + .4,
            height: kD.g.ke + .6
          },
          eyeHeight: kD.g.ke * kD.g.playerEyeToHeightRatio,
          rideHeight: kD.g.ke - .1,
          Op: .5,
          KkD: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          Op: .5,
          KkD: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: kD.g.Fe,
            height: kD.g.ke
          },
          hitBoxDimensions: {
            width: kD.g.Fe + .4,
            height: kD.g.ke + .6
          },
          eyeHeight: kD.g.ke * kD.g.playerEyeToHeightRatio,
          rideHeight: kD.g.ke - .1,
          Op: .5,
          KkD: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          Op: .5,
          KkD: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          Op: .5,
          KkD: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          Op: .5,
          KkD: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          Op: .5,
          KkD: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          Op: .5,
          KkD: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          Op: .5,
          KkD: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          Op: .5,
          KkD: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          Op: .5,
          KkD: !1
        },
        Zombie: {
          ...uD,
          defaultPose: "zombie"
        },
        Skeleton: uD,
        Mummy: {
          ...uD,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          Op: .5,
          KkD: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          Op: .5,
          KkD: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          Op: .5,
          KkD: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          Op: .5,
          KkD: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          Op: .5,
          KkD: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          Op: .5,
          KkD: !1
        },
        "Iron Guardian": dD,
        "Gold Guardian": dD,
        "Diamond Guardian": dD,
        "Moonstone Guardian": dD,
        "Iron Goofy Golem": dD,
        "Gold Goofy Golem": dD,
        "Diamond Goofy Golem": dD,
        "Moonstone Goofy Golem": dD,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          Op: .5,
          KkD: !1
        }
      };

    function yD(DD) {
      return eD[DD]
    }
  },
  42765: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  12654: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      g: () => kD
    });
    const kD = "skyblockSkills",
      sD = "skills_test_gym"
  },
  66952: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66957: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66960: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66967: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66969: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66975: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66983: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66989: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66998: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  67001: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  67006: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  67010: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  67012: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  67015: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);