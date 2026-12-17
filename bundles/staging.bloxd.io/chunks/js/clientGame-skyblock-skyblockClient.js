export const id = 34;
export const ids = [34, 72];
export const modules = {
  67090: (OO, DO, MO) => {
    var TO = {
      "./combat_1.png": 67096,
      "./dungeon_crumbling_crypt.png": 67103,
      "./dungeon_frozen_hollow.png": 67111,
      "./dungeon_wildwood_grove.png": 67120,
      "./dungeons.png": 67125,
      "./farming_1.png": 67132,
      "./fishing_1.png": 67137,
      "./hub.png": 67142,
      "./island.png": 67144,
      "./mining_1.png": 67148,
      "./mining_1_bridge.png": 67157,
      "./mining_1_gallery.png": 67159,
      "./mining_1_hollow.png": 67161,
      "./mining_1_village.png": 67165
    };

    function SO(OO) {
      var DO = HO(OO);
      return MO(DO)
    }

    function HO(OO) {
      if (!MO.o(TO, OO)) {
        var DO = new Error("Cannot find module '" + OO + "'");
        throw DO.code = "MODULE_NOT_FOUND", DO
      }
      return TO[OO]
    }
    SO.keys = function() {
      return Object.keys(TO)
    }, SO.resolve = HO, OO.exports = SO, SO.id = 67090
  },
  7774: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO,
      g: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(1489),
      uO = MO(7778),
      kO = MO(2558),
      aO = MO(4238),
      QO = MO(7782),
      LO = MO(1386);
    const gO = new WeakMap;
    let zO = 0;

    function EO(OO) {
      let DO = gO.get(OO);
      return void 0 === DO && (DO = zO++, gO.set(OO, DO)), DO
    }

    function PO(OO) {
      let {
        piece: DO
      } = OO;
      return "space" === DO.kind ? (0, LO.jsx)(LO.Fragment, {
        children: DO.text
      }) : (0, LO.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${DO.delayMs}ms`
        },
        children: (0, LO.jsx)(uO.e, {
          text: "icon" === DO.kind ? `[[${DO.icon}]]` : DO.text
        })
      })
    }

    function xO(OO) {
      let {
        display: DO
      } = OO;
      const {
        selectedLanguage: MO
      } = (0, IO.E)(), TO = (0, HO.useMemo)((() => (0, QO.b)((0, QO.f)(DO).plan.pieces)), [DO, MO.code]);
      return (0, LO.jsxs)("div", {
        className: SO()("Dialogue", {
          DialogueAnimateIn: !1 !== DO.animateIn
        }),
        children: [DO.speakerName && (0, LO.jsx)(kO.d, {
          text: DO.speakerName,
          className: "DialogueSpeaker"
        }), (0, LO.jsx)("p", {
          className: "DialogueLine",
          children: TO.map(((OO, DO) => 1 === OO.length && "space" === OO[0].kind ? OO[0].text : (0, LO.jsx)("span", {
            className: "DialogueGlue",
            children: OO.map(((OO, DO) => (0, LO.jsx)(PO, {
              piece: OO
            }, DO)))
          }, DO)))
        })]
      })
    }
    const XO = (0, HO.memo)((function() {
      const OO = (0, aO.i)("dialogue");
      return (0, LO.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: OO && (0, LO.jsx)(xO, {
          display: OO
        }, EO(OO))
      })
    }))
  },
  7778: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(63),
      SO = MO(383),
      HO = MO(2743),
      IO = MO(1386);

    function uO(OO) {
      let {
        text: DO
      } = OO;
      const MO = [];
      let uO = "";
      return (0, SO.zc)(DO).forEach(((OO, DO) => {
        if ("string" === typeof OO || !(0, HO.i)(OO.icon)) return void(uO += "string" === typeof OO ? OO : OO.icon);
        const SO = Math.max(0, uO.trimEnd().search(/\S{1,12}$/));
        MO.push((0, IO.jsxs)(TO.Fragment, {
          children: [uO.slice(0, SO), (0, IO.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [uO.slice(SO), (0, IO.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": OO.icon,
              children: (0, IO.jsx)(HO.e, {
                itemName: OO.icon,
                amount: 0
              })
            })]
          })]
        }, DO)), uO = ""
      })), MO.push(uO), (0, IO.jsx)(IO.Fragment, {
        children: MO
      })
    }
  },
  41749: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      e: () => HO
    });
    const TO = new WeakMap;

    function SO(OO, DO) {
      return TO.set(OO, DO), OO
    }

    function HO(OO) {
      var DO;
      return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
    }
  },
  66796: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    class TO {
      constructor(OO, DO, MO) {
        this.kL = OO, this.beforeOpen = DO, this.afterClose = MO, this.open = !1, this.Vg = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Vg && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(OO) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(OO)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Vg = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Vg || (this.snapshot = this.buildSnapshot(), this.kL(this.snapshot))
      }
    }
  },
  66467: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      SkyblockEntityFacing: () => uO,
      needsSkyblockEntityFacing: () => IO
    });
    var TO = MO(672),
      SO = MO(3911),
      HO = MO(55414);

    function IO(OO, DO) {
      if (OO.metaInfo === TO.b || "Iron Guardian" === OO.type || "Gold Guardian" === OO.type) return !0;
      if ("Pig" === OO.type) return "sitting" === OO.pose;
      if ("Person" !== OO.meshKind || void 0 === OO.meshOpts) return !1;
      let MO = null === DO || void 0 === DO ? void 0 : DO.get(OO.meshOpts);
      if (void 0 === MO) {
        var HO, IO;
        const TO = (0, SO.j)(OO);
        MO = !1, "pig_napoleon" === (null === TO || void 0 === TO || null === (HO = TO.opts.textures) || void 0 === HO ? void 0 : HO.head) ? MO = !0 : "npc_pig_head" === (null === TO || void 0 === TO || null === (IO = TO.opts.textures) || void 0 === IO ? void 0 : IO.head) && (MO = "sitting" === TO.opts.pose || "sitting"), DO && (DO.size >= 256 && DO.clear(), DO.set(OO.meshOpts, MO))
      }
      return "sitting" === MO ? "sitting" === OO.pose : MO
    }(0, HO.e)("skyblock", ((OO, DO) => {
      DO.setFacingTolerance(IO(OO) ? 0 : null)
    }));
    class uO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = OO, this.alsoVisit = DO, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = OO => {
          var DO;
          const MO = this.api.getEntityInfo(OO);
          MO && (IO(MO, this.meshFacingCache) && (this.api.setFacingTolerance(OO, 0), this.nextFacing.add(OO)), null === (DO = this.alsoVisit) || void 0 === DO || DO.call(this, OO, MO))
        }
      }
      fL() {
        const {
          api: OO
        } = this, DO = this.nextFacing;
        OO.forEachEntity(this.visit);
        for (const MO of this.facing) DO.has(MO) || OO.setFacingTolerance(MO, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = DO
      }
      dispose() {
        for (const OO of this.facing) this.api.setFacingTolerance(OO, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  67083: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => fu
    });
    var TO = MO(46444);
    const SO = "island";
    var HO = MO(67066);

    function IO(OO, DO, MO) {
      const TO = "local" === DO,
        IO = OO.background,
        kO = DO => IO ? (0, HO.d)(DO[0] - OO.mapOrigin[0], DO[2] - OO.mapOrigin[2], IO.bounds) : [50, 50],
        aO = (OO.insideDungeon ? [] : OO.landmarks).map((OO => {
          var DO, TO;
          return {
            id: OO.id,
            name: MO(OO.visited && OO.nameKey ? null !== (DO = OO.mapLabelKey) && void 0 !== DO ? DO : OO.nameKey : "skyblockGame:mapUnknown"),
            icon: OO.visited && null !== (TO = OO.icon) && void 0 !== TO ? TO : "unknown",
            visited: OO.visited,
            current: !1,
            position: kO(OO.position),
            travelKind: "landmark",
            travelId: OO.id
          }
        })),
        QO = OO.zones.map((DO => {
          var TO;
          return {
            id: DO.id,
            name: MO(DO.visited && DO.nameKey ? DO.nameKey : "skyblockGame:mapUnknown"),
            icon: DO.visited && null !== (TO = DO.icon) && void 0 !== TO ? TO : "unknown",
            visited: DO.visited,
            current: DO.id === OO.zoneId,
            position: DO.position,
            thumbnail: DO.visited ? DO.id : void 0,
            travelKind: "zone",
            travelId: DO.id
          }
        })),
        LO = OO.insideDungeon || !IO ? [] : OO.portals.map((OO => {
          var DO;
          return {
            id: OO.id,
            name: MO(null !== (DO = OO.nameKey) && void 0 !== DO ? DO : "skyblockGame:mapUnknown"),
            icon: OO.visited ? "dungeons" === OO.destination ? "portal_orange" : "portal" : "unknown",
            visited: OO.visited,
            current: !1,
            position: kO(OO.position),
            colour: OO.colour,
            travelKind: "zone",
            travelId: OO.destination
          }
        })),
        gO = TO ? aO : QO,
        zO = gO.filter((OO => OO.visited)).length,
        EO = IO ? (IO.bounds.mapMaxX - IO.bounds.mapMinX) / (IO.bounds.mapMaxZ - IO.bounds.mapMinZ) : 2,
        PO = IO ? JSON.stringify([IO.bounds, OO.mapOrigin]) : "";
      return {
        local: TO,
        points: gO,
        portals: TO ? LO : [],
        progress: gO.length ? MO("skyblockGame:mapDiscovered", {
          current: String(zO),
          total: String(gO.length)
        }) : null,
        percent: gO.length ? 100 * zO / gO.length : 0,
        canTravel: [...gO, ...TO ? LO : []].some((OO => OO.visited && !OO.current)),
        noLandmarks: TO && !OO.insideDungeon && 0 === aO.length,
        background: IO ? {
          imageKey: IO.imageKey,
          fallbackImageKey: OO.zoneId,
          geometryKey: PO,
          label: MO(IO.labelKey),
          colour: IO.backgroundColour,
          ratio: EO
        } : null,
        connections: uO(OO.zones),
        minimap: IO ? {
          imageKey: IO.imageKey,
          fallbackImageKey: OO.zoneId,
          geometryKey: PO,
          label: MO(IO.labelKey),
          colour: IO.backgroundColour,
          caption: MO(OO.zoneId === SO ? "skyblockGame:zoneIsland" : IO.labelKey),
          width: (IO.bounds.mapMaxX - IO.bounds.mapMinX) / IO.minimapSpan * 100 + "%",
          height: (IO.bounds.mapMaxZ - IO.bounds.mapMinZ) / IO.minimapSpan * 100 + "%",
          markers: [...aO, ...LO]
        } : null
      }
    }

    function uO(OO) {
      const DO = new Set;
      return OO.flatMap((MO => MO.connections.flatMap((TO => {
        const SO = OO.find((OO => OO.id === TO)),
          HO = [MO.id, TO].sort().join("|");
        return !SO || DO.has(HO) ? [] : (DO.add(HO), [{
          id: `${MO.id}-${TO}`,
          start: MO.position,
          end: SO.position,
          explored: MO.visited && SO.visited
        }])
      }))))
    }
    var kO = MO(66796);
    class aO extends kO.e {}
    const QO = "skyblockMapView";
    class LO extends aO {
      constructor(OO, DO, MO) {
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          IO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(OO, SO, HO), this.requestTravel = DO, this.translate = MO, this.now = IO, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = OO => {
          this.tab = OO, this.feedbackKey = "", this.emit()
        }, this.travel = (OO, DO) => {
          if (!this.map || this.pending || this.Vg) return;
          const MO = ("zone" === OO ? this.map.zones : this.map.landmarks).find((OO => OO.id === DO));
          if (MO) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in MO && !MO.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (MO.visited)
              if ("zone" === OO && DO === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const MO = ++this.nextRequestId;
                this.pending = {
                  requestId: MO,
                  expiresAt: this.now() + TO.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: OO,
                  mapTravelTargetId: DO,
                  mapTravelRequestId: MO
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
      setTranslator(OO) {
        this.translate = OO, this.emit()
      }
      iL(OO) {
        var DO;
        if (!this.Vg)
          if ("entities" !== OO.kind)
            if ("open" !== OO.kind) {
              var MO, TO;
              if ("snapshot" === OO.kind)(null === (MO = OO.snapshot) || void 0 === MO ? void 0 : MO.zoneId) !== (null === (TO = this.map) || void 0 === TO ? void 0 : TO.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = OO.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === OO.kind) {
                var SO;
                OO.requestId === (null === (SO = this.pending) || void 0 === SO ? void 0 : SO.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (OO.requestId === (null === (DO = this.pending) || void 0 === DO ? void 0 : DO.requestId)) {
                var HO;
                this.pending = null, this.feedbackKey = null !== (HO = OO.errorKey) && void 0 !== HO ? HO : "", null === OO.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = OO.entities
      }
      fL() {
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
          presentation: this.map ? IO(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var gO = MO(390);
    const zO = 67.5 * Math.PI / 180;

    function EO(OO, DO) {
      const MO = Math.abs(OO);
      if (MO > zO || DO.trackHalfWidth <= 0) return null;
      const TO = DO.trackHalfWidth,
        SO = DO.screenHalfWidth / (DO.tanHalfFovX * Math.max(.5, Math.cos(DO.pitch))),
        HO = Math.min(Math.atan(.6 * TO / SO), .75 * zO),
        IO = SO * Math.tan(HO);
      let uO;
      if (MO <= HO) uO = SO * Math.tan(MO);
      else {
        const OO = zO - HO,
          DO = Math.max(0, SO * OO / (Math.cos(HO) ** 2 * (TO - IO)) - 1),
          kO = (MO - HO) / OO;
        uO = IO + (TO - IO) * (1 + DO) * kO / (1 + DO * kO)
      }
      return 50 + Math.sign(OO) * uO * 50 / TO
    }
    class PO {
      constructor(OO, DO) {
        this.map = OO, this.visited = DO, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = DO ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const OO = this.map.getSnapshot().map;
        return !OO || OO.insideDungeon ? [] : OO.landmarks.filter((OO => OO.visited === this.visited)).map((OO => {
          var DO, MO;
          return {
            id: `landmark:${OO.id}`,
            position: OO.position,
            icon: null !== (DO = OO.icon) && void 0 !== DO ? DO : "unknown",
            nameKey: null !== (MO = OO.nameKey) && void 0 !== MO ? MO : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class xO {
      constructor(OO, DO, MO, TO) {
        this.map = OO, this.kind = DO, this.position = MO, this.alive = TO, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = DO, this.range = "enemy" === DO ? 48 : 64, this.limit = 12
      }
      gC(OO) {
        if ("enemy" !== this.kind || this.alive(OO.OT)) return this.position(OO.OT)
      }
      getPoints() {
        const OO = [];
        for (const TO of this.map.getEntities()) {
          if (TO.kind !== this.kind || "enemy" === this.kind && !this.alive(TO.compassEntityId)) continue;
          const SO = this.position(TO.compassEntityId);
          var DO, MO;
          if (SO) OO.push({
            id: `${this.kind}:${TO.compassEntityId}`,
            OT: TO.compassEntityId,
            kind: this.kind,
            icon: null !== (DO = TO.icon) && void 0 !== DO ? DO : TO.npcSkin ? `npc_${TO.npcSkin}` : this.kind,
            displayName: TO.displayName,
            position: SO,
            nameKey: null !== (MO = TO.nameKey) && void 0 !== MO ? MO : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return OO
      }
    }
    class XO {
      constructor(OO) {
        this.map = OO, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const OO = this.map.getSnapshot().map;
        return !OO || OO.insideDungeon ? [] : OO.portals.map((OO => {
          var DO;
          return {
            id: "portal:" + OO.id,
            kind: "portal",
            position: OO.position,
            nameKey: null !== (DO = OO.nameKey) && void 0 !== DO ? DO : "skyblockGame:compassUnvisitedZone",
            icon: OO.visited ? "dungeons" === OO.destination ? "portal_orange" : "portal" : "unknown",
            colour: OO.colour
          }
        }))
      }
    }
    class pO {
      constructor(OO) {
        this.target = OO, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const OO = this.target();
        return OO ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: OO.position,
          nameKey: OO.nameKey
        }] : []
      }
    }

    function wO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO.position;
      const SO = TO[0] - DO[0],
        HO = TO[2] - DO[2];
      return {
        ...OO,
        position: TO,
        offset: gO.e.computeShortestRotation(MO, (0, gO.Jb)([SO, 0, HO])),
        distance: Math.hypot(SO, TO[1] - DO[1], HO)
      }
    }
    let CO;

    function ZO(OO, DO) {
      var MO;
      return (null === (MO = CO) || void 0 === MO ? void 0 : MO.locale) !== DO && (CO = {
        locale: DO,
        near: new Intl.NumberFormat(DO, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(DO, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (OO < 10 ? CO.near : CO.far).format(OO)
    }
    class KO {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(OO) {
        return this.providers.set(OO.id, OO), this.refreshAt = 0, () => {
          this.providers.get(OO.id) === OO && (this.providers.delete(OO.id), this.refreshAt = 0)
        }
      }
      frame(OO, DO, MO) {
        if (MO >= this.refreshAt) {
          this.refreshAt = MO + 200, this.candidates = [];
          for (const DO of this.providers.values()) {
            if (!DO.enabled) continue;
            const MO = DO.getPoints().map((DO => {
              const MO = DO.position;
              return {
                point: DO,
                distance: Math.hypot(MO[0] - OO[0], MO[1] - OO[1], MO[2] - OO[2])
              }
            })).filter((OO => OO.distance <= DO.range)).sort(((OO, DO) => OO.distance - DO.distance)).slice(0, DO.limit);
            for (const {
                point: OO
              }
              of MO) this.candidates.push({
              provider: DO,
              point: OO
            })
          }
        }
        const TO = [];
        for (const {
            point: SO,
            provider: HO
          }
          of this.candidates) {
          if (!HO.enabled) continue;
          const MO = HO.gC ? HO.gC(SO) : SO.position;
          if (MO) {
            const HO = wO(SO, OO, DO, MO);
            Math.abs(HO.offset) <= zO && TO.push(HO)
          }
        }
        return TO
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var UO = MO(4269),
      sO = MO(63);
    const AO = [{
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
      RO = AO.length;

    function jO(OO) {
      return OO >= RO ? 1 : OO + 1
    }
    const eO = "skyblockQuests",
      yO = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      iO = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function YO(OO) {
      let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const MO = Math.max(0, Math.floor(OO)),
        TO = Math.floor(MO % 1e3 / 100),
        SO = Math.floor(MO / 1e3),
        HO = SO % 60,
        IO = Math.floor(SO / 60),
        uO = IO % 60,
        kO = Math.floor(IO / 60),
        aO = OO => OO < 10 ? `0${OO}` : String(OO),
        QO = DO ? `.${TO}` : "";
      return kO > 0 ? `${kO}:${aO(uO)}:${aO(HO)}${QO}` : `${uO}:${aO(HO)}${QO}`
    }
    const WO = "skyblockDevQuests",
      fO = "none",
      NO = {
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
      lO = "Compressed Messy Stone",
      dO = {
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
      qO = ["Stone", "Diorite", "Andesite", "Granite"],
      hO = new Set(qO),
      rO = (Object.keys(dO), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const cO = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function JO(OO, DO) {
      const MO = Math.floor(5 * OO / (2 * DO + 1));
      return Math.min(4, Math.max(0, MO))
    }
    var BO = MO(706);
    var mO = MO(13104);
    var FO = MO(66437),
      tO = MO(4260),
      oO = MO(18),
      vO = MO(12777);
    const VO = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      bO = 1e3;

    function GO(OO) {
      return Math.max(0, OO)
    }

    function nO(OO) {
      return 1 + .01 * GO(OO)
    }

    function OD(OO) {
      return 1 + .005 * GO(OO)
    }

    function DD(OO) {
      return 1 + .005 * GO(OO)
    }

    function MD(OO) {
      return .01 * GO(OO)
    }

    function TD(OO) {
      return 150 / (150 + GO(OO))
    }

    function SD(OO) {
      return 1 + .002 * GO(OO)
    }

    function HD(OO) {
      return Math.round(10 * OO) / 10
    }

    function ID(OO, DO) {
      switch (OO) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: HD(100 * (OD(DO) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: HD(100 * (nO(DO) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: HD(100 * (DD(DO) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: HD(100 * MD(DO))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: HD(100 * (1 - TD(DO)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: HD(100 * (SD(DO) - 1))
          }
      }
    }

    function uD(OO) {
      return "farming" === OO ? 200 : 100
    }

    function kD(OO, DO) {
      if (!Number.isSafeInteger(OO) || OO < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const MO = uD(DO),
        TO = OO => function(OO, DO) {
          return uD(OO) * DO * (DO + 1) / 2
        }(DO, OO);
      let SO = Math.min(bO, Math.floor((Math.sqrt(8 * OO / MO + 1) - 1) / 2));
      return SO < bO && TO(SO + 1) <= OO ? SO++ : TO(SO) > OO && SO--, {
        totalXp: OO,
        level: SO,
        xpIntoLevel: OO - TO(SO),
        xpForNextLevel: SO === bO ? null : MO * (SO + 1)
      }
    }
    const aD = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function QD(OO) {
      return aD.has(OO)
    }
    const LD = new Set(gO.xb);

    function gD(OO) {
      return LD.has(OO)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const zD = {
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
      ED = {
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
      PD = {
        ...ED,
        ...Object.fromEntries(Object.entries(rO).map((OO => {
          let [DO, MO] = OO;
          return [DO, 9 * ED[MO]]
        })))
      },
      xD = {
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
      XD = {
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
    const pD = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      wD = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function CD(OO) {
      return `rgb(${wD[OO].join(", ")})`
    }

    function ZD(OO, DO, MO) {
      if (!MO) return OO(DO);
      const TO = {};
      for (const [SO, HO] of Object.entries(MO)) TO[SO] = "string" === typeof HO ? HO : OO(HO.translationKey);
      return OO(DO, TO)
    }
    class KD {
      constructor(OO, DO) {
        this.now = OO, this.getJournal = DO, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(OO) {
        const DO = UD(OO);
        if (DO) this.pending.push(OO);
        else {
          const DO = this.pending.findIndex(UD);
          this.pending.splice(-1 === DO ? this.pending.length : DO, 0, OO)
        }
        return (null === this.current || null !== this.followUp && !DO) && (this.advance(), !0)
      }
      setHeld(OO) {
        return this.held = OO, !OO && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      fL() {
        const OO = this.getJournal(),
          DO = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === DO ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === DO || void 0 === DO ? void 0 : DO.kind) && OO && OO.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === DO || void 0 === DO ? void 0 : DO.kind)) {
          const OO = this.findFollowUp(this.current);
          if ("step" !== (null === OO || void 0 === OO ? void 0 : OO.kind) || OO.questId !== DO.questId || OO.step.id !== DO.step.id) return this.showFollowUp(OO, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(OO, DO, MO) {
        var TO, SO, HO, IO;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, OO, MO);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, OO);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, OO, DO);
        const {
          questCompletionKind: uO,
          questCompletionNameKey: kO
        } = this.current, aO = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, QO = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, LO = "step" === (null === (TO = this.followUp) || void 0 === TO ? void 0 : TO.kind) ? this.followUp : null, gO = "explore" === (null === (SO = this.followUp) || void 0 === SO ? void 0 : SO.kind);
        let zO;
        return zO = gO ? OO("skyblockGame:questExploreTitle") : null !== LO ? "quest" === uO ? OO("skyblockGame:questNextQuestTitle", {
          quest: OO(LO.questNameKey)
        }) : OO("skyblockGame:questNextStepTitle") : OO("started" === uO ? "skyblockGame:questStartedTitle" : "quest" === uO ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? uO : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: zO,
          name: gO ? DO("skyblockGame:questExploreName") : null !== LO ? ZD(DO, LO.step.nameKey, LO.step.nameParams) : ZD(DO, kO, aO),
          description: gO ? DO("skyblockGame:questExploreDescription") : null === LO ? null : ZD(DO, LO.step.descriptionKey, LO.step.descriptionParams),
          reward: null === this.followUp && QO > 0 ? DO("skyblockGame:questCoinRewardSuffix", {
            amount: QO.toLocaleString(MO)
          }) : null,
          iconItem: null !== (HO = null === LO || void 0 === LO ? void 0 : LO.step.questIconItem) && void 0 !== HO ? HO : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== LO && (null === (IO = this.getJournal()) || void 0 === IO ? void 0 : IO.trackedQuestId) === LO.questId ? LO.step.nameKey : null
        }
      }
      getSkillLevelView(OO, DO, MO) {
        let {
          skill: TO,
          beforeLevel: SO,
          level: HO
        } = OO;
        const IO = ID(TO, SO),
          uO = ID(TO, HO);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: DO(`skyblockGame:${TO}`),
          name: DO("skyblockGame:skillLevelUp", {
            to: HO.toLocaleString(MO)
          }),
          description: IO.percent === uO.percent ? null : DO(`${uO.translationKey}Change`, {
            before: IO.percent.toLocaleString(MO),
            after: uO.percent.toLocaleString(MO)
          }),
          reward: null,
          iconItem: pD[TO],
          accent: CD(TO),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(OO, DO) {
        let {
          landmarkNameKey: MO
        } = OO;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: DO("skyblockGame:landmarkDiscovered"),
          name: DO(MO),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(OO, DO, MO) {
        let {
          titleKey: TO,
          textKey: SO,
          params: HO = {},
          nameKeys: IO = {},
          iconItem: uO = null
        } = OO;
        const kO = {
          ...HO
        };
        for (const [aO, QO] of Object.entries(IO)) kO[aO] = DO(QO);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: DO(TO),
          name: MO(SO, kO),
          description: null,
          reward: null,
          iconItem: uO,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var OO;
        if (null !== this.followUp) return 5600;
        switch (null === (OO = this.current) || void 0 === OO ? void 0 : OO.questCompletionKind) {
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
      showFollowUp(OO, DO) {
        null === OO || this.held ? this.advance() : (this.followUp = OO, this.token++, this.shownAt = this.now(), this.expiresAt = null !== DO && void 0 !== DO ? DO : this.shownAt + this.durationMs())
      }
      findFollowUp(OO) {
        var DO;
        const MO = this.getJournal();
        if (!MO || this.hasPendingQuestPopup() || UD(OO)) return null;
        const TO = "started" === OO.questCompletionKind ? MO.active.some((DO => DO.id === OO.questCompletionQuestId)) : "quest" === OO.questCompletionKind ? MO.completed.some((DO => DO.id === OO.questCompletionQuestId)) : [...MO.active, ...MO.completed].some((DO => DO.id === OO.questCompletionQuestId && DO.subquests.some((DO => DO.id === OO.questCompletionStepId && "completed" === DO.status))));
        if (!TO) return null;
        if ("quest" === OO.questCompletionKind && 0 === MO.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const SO = MO.active.find((OO => OO.id === MO.trackedQuestId)),
          HO = null !== (DO = null === SO || void 0 === SO ? void 0 : SO.subquests.find((OO => "ready" === OO.status))) && void 0 !== DO ? DO : null === SO || void 0 === SO ? void 0 : SO.subquests.find((OO => "active" === OO.status));
        return HO ? {
          kind: "step",
          questId: SO.id,
          questNameKey: SO.nameKey,
          step: HO
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((OO => !UD(OO)))
      }
      advance() {
        var OO;
        this.current = this.held ? null : null !== (OO = this.pending.shift()) && void 0 !== OO ? OO : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function UD(OO) {
      return sD(OO.questCompletionKind)
    }

    function sD(OO) {
      return "skillLevel" === OO || "landmark" === OO || "npcNote" === OO
    }
    var AD = MO(66825),
      RD = MO(66883),
      jD = MO(66627),
      eD = MO(3925);
    const yD = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function iD(OO) {
      const DO = new eD.i(OO);
      return {
        radius: 45,
        squareness: 3,
        wobbles: yD.map((OO => {
          let {
            lobes: MO,
            amount: TO
          } = OO;
          return {
            lobes: MO[Math.floor(DO.next() * MO.length)],
            amount: TO[0] + DO.next() * (TO[1] - TO[0]),
            phase: 2 * DO.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function YD(OO) {
      let {
        radius: DO,
        squareness: MO,
        wobbles: TO,
        samples: SO
      } = OO;
      const HO = [];
      for (let IO = 0; IO < SO; IO++) {
        const OO = 2 * Math.PI * IO / SO,
          uO = Math.cos(OO),
          kO = Math.sin(OO),
          aO = DO * (Math.abs(uO) ** MO + Math.abs(kO) ** MO) ** (-1 / MO) * TO.reduce(((DO, MO) => {
            let {
              lobes: TO,
              amount: SO,
              phase: HO
            } = MO;
            return DO + SO * Math.sin(TO * OO + HO)
          }), 1);
        HO.push(`${(50+aO*uO).toFixed(2)} ${(50+aO*kO).toFixed(2)}`)
      }
      return `M${HO.join("L")}Z`
    }
    var WD = MO(4733);
    const fD = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class ND {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Vg = !1, this.mountCompass = OO => {
          var DO;
          if (null === (DO = this.stopLayout) || void 0 === DO || DO.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !OO || this.Vg) return;
          const MO = OO.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: OO,
            track: MO,
            label: OO.querySelector(".SkyblockCompassLabel")
          }, MO.replaceChildren();
          for (let SO = 0; SO < 4; SO++) {
            const OO = document.createElement("span");
            OO.className = "SkyblockCompassCardinal", MO.appendChild(OO), this.cardinals.push(OO)
          }
          const TO = (0, jD.d)(fD, [OO], this.layout);
          this.stopLayout = () => {
            TO(), MO.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = OO => {
          this.terrain = this.Vg ? null : OO, this.render(this.frame)
        }, this.mountMinimapSearchArea = OO => {
          this.mountSearchArea("minimap", OO)
        }, this.mountMapSearchArea = OO => {
          this.mountSearchArea("map", OO)
        }, this.mountPlayer = OO => {
          this.player = this.Vg ? null : OO, this.render(this.frame)
        }, this.mountWaypoint = OO => {
          var DO, MO;
          if (null === (DO = this.stopWaypoint) || void 0 === DO || DO.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !OO || this.Vg) return;
          const TO = OO.querySelector(".SkyblockQuestWaypointMarker");
          TO.replaceChildren((0, RD.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: OO,
            marker: TO,
            clip: OO.querySelector(".SkyblockQuestWaypointTextClip"),
            text: OO.querySelector(".SkyblockQuestWaypointText"),
            label: OO.querySelector(".SkyblockQuestWaypointLabel"),
            distance: OO.querySelector(".SkyblockQuestWaypointDistance"),
            hint: OO.querySelector(".SkyblockQuestWaypointHint")
          };
          const SO = () => {
              this.waypointMarkerSize = {
                width: TO.offsetWidth,
                height: TO.offsetHeight
              }, this.waypointInset = {
                x: TO.offsetWidth / 2 + 8,
                top: TO.offsetHeight + 8,
                bottom: 8
              }
            },
            HO = new ResizeObserver((() => {
              SO(), this.render(this.frame)
            }));
          HO.observe(TO, {
            box: "border-box"
          });
          const IO = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", IO), null === (MO = window.visualViewport) || void 0 === MO || MO.addEventListener("resize", IO), this.stopWaypoint = () => {
            var OO;
            HO.disconnect(), window.removeEventListener("resize", IO), null === (OO = window.visualViewport) || void 0 === OO || OO.removeEventListener("resize", IO)
          }, IO(), SO(), this.render(this.frame)
        }, this.mountWaypointOrigin = OO => {
          var DO;
          if (null === (DO = this.stopWaypointOrigin) || void 0 === DO || DO.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = OO && !this.Vg ? Number(OO.dataset.notificationToken) : null, OO && !this.Vg && !(0, WD.c)()) {
            const DO = {
              nameKey: OO.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = DO;
            const MO = () => {
                const MO = OO.getBoundingClientRect();
                DO.x = (MO.left + MO.width / 2) / window.innerWidth * 100, DO.y = (MO.top + MO.height / 2) / window.innerHeight * 100
              },
              TO = new ResizeObserver(MO);
            TO.observe(OO.parentElement), TO.observe(OO), window.addEventListener("resize", MO), this.stopWaypointOrigin = () => {
              TO.disconnect(), window.removeEventListener("resize", MO)
            }, MO()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const OO = this.compass.root,
            DO = getComputedStyle(OO),
            MO = getComputedStyle(document.documentElement),
            TO = parseFloat(MO.fontSize),
            SO = parseFloat(DO.getPropertyValue("--compass-icon-size")) * TO,
            HO = "1" === DO.getPropertyValue("--compass-fit-top").trim(),
            IO = HO ? 1 : 8,
            uO = Array.from(document.querySelectorAll(fD), (OO => {
              var DO;
              return (null !== (DO = OO.querySelector(".MiddleTextTop")) && void 0 !== DO ? DO : OO).getBoundingClientRect()
            })).filter((OO => OO.width > 0 && OO.height > 0));
          let kO = (parseFloat(MO.getPropertyValue("--notchTop")) || 0) + IO,
            aO = "";
          if (HO) {
            const DO = window.innerWidth / 2,
              MO = OO.getBoundingClientRect().height,
              HO = [kO, ...uO.map((OO => Math.max(kO, OO.bottom + IO)))].sort(((OO, DO) => OO - DO));
            for (const OO of HO) {
              let HO = DO - 8;
              for (const TO of uO) TO.bottom + IO <= OO || TO.top >= OO + MO + IO || (HO = Math.min(HO, TO.right <= DO ? DO - TO.right - 8 : TO.left - DO - 8));
              const QO = 2 * HO - SO;
              if (QO >= 16 * TO) {
                aO = `${QO}px`, kO = OO;
                break
              }
            }
          }
          OO.style.maxWidth !== aO && (OO.style.maxWidth = aO);
          const QO = OO.getBoundingClientRect(),
            LO = this.compassSize.trackHalfWidth;
          if (QO.width > 0) {
            const OO = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: OO.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * SO / OO.width
          }
          if (!aO)
            for (const gO of uO) gO.right > QO.left - 8 && gO.left < QO.right + 8 && (kO = Math.max(kO, gO.bottom + IO));
          OO.style.top = `${kO}px`, this.compassSize.trackHalfWidth !== LO && this.render(this.frame)
        }
      }
      mountSearchArea(OO, DO) {
        this.searchAreas[OO] = this.Vg ? null : DO, this.render(this.frame)
      }
      render(OO) {
        if (this.Vg) return;
        if (this.frame = OO, this.compass && (lD(this.compass.root, !OO), OO)) {
          const DO = this.compassSize.trackHalfWidth / 50;
          OO.compass.cardinals.forEach(((OO, MO) => {
            const TO = this.cardinals[MO];
            TO.textContent !== OO.name && (TO.textContent = OO.name), lD(TO, OO.hidden), TO.style.translate = OO.left * DO + "px"
          }));
          const MO = new Set;
          OO.compass.markers.forEach(((TO, SO) => {
            var HO;
            MO.add(TO.id);
            let IO = this.markers.get(TO.id);
            IO || (IO = document.createElement("span"), IO.className = "SkyblockCompassMarker", this.markers.set(TO.id, IO), this.compass.track.appendChild(IO)), IO.dataset.icon !== TO.icon && (IO.dataset.icon = TO.icon, IO.replaceChildren((0, RD.b)(TO.icon))), IO.style.color = null !== (HO = TO.colour) && void 0 !== HO ? HO : "", IO.style.translate = TO.left * DO + "px", IO.style.zIndex = String(OO.compass.markers.length - SO), IO.title !== TO.name && (IO.title = TO.name)
          }));
          for (const [OO, TO] of this.markers) MO.has(OO) || (TO.remove(), this.markers.delete(OO));
          this.compass.label.textContent !== OO.compass.label && (this.compass.label.textContent = OO.compass.label)
        }
        this.terrain && (lD(this.terrain, !(null !== OO && void 0 !== OO && OO.minimap)), null !== OO && void 0 !== OO && OO.minimap && (this.terrain.style.transform = OO.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", OO.minimap.iconRotation)));
        const DO = null === OO || void 0 === OO ? void 0 : OO.searchArea;
        for (const MO of [this.searchAreas.minimap, this.searchAreas.map])
          if (MO && (lD(MO, !DO), DO)) {
            if (this.searchAreaPath.seed !== DO.shapeSeed && (this.searchAreaPath = {
                seed: DO.shapeSeed,
                d: YD(iD(DO.shapeSeed))
              }), MO.dataset.shapeSeed !== DO.shapeSeed) {
              MO.dataset.shapeSeed = DO.shapeSeed;
              for (const OO of MO.querySelectorAll("path")) OO.setAttribute("d", this.searchAreaPath.d)
            }
            MO.style.left = `${DO.left}%`, MO.style.top = `${DO.top}%`, MO.style.width = `${DO.width}%`, MO.style.height = `${DO.height}%`
          } if (this.player && (lD(this.player, !(null !== OO && void 0 !== OO && OO.player) || OO.player.hidden), null !== OO && void 0 !== OO && OO.player && (this.player.style.left = `${OO.player.left}%`, this.player.style.top = `${OO.player.top}%`, this.player.style.setProperty("--map-player-rotation", OO.player.rotation))), this.waypoint) {
          const {
            root: DO,
            marker: MO,
            clip: TO,
            text: SO,
            label: HO,
            distance: IO,
            hint: uO
          } = this.waypoint, kO = !(null !== OO && void 0 !== OO && OO.waypoint) || null !== OO.waypoint.popupToken && OO.waypoint.popupToken !== this.waypointOriginToken;
          lD(DO, kO);
          let aO = 1;
          const QO = this.waypointLaunch;
          if (!kO && QO && OO.waypoint.nameKey === QO.nameKey) {
            const OO = performance.now();
            QO.startedAt ??= OO, aO = Math.min(1, Math.max(0, (OO - QO.startedAt - 450) / 1e3)), MO.style.opacity = String(Math.min(1, (OO - QO.startedAt) / 150)), 1 === aO && (this.waypointLaunch = null)
          } else MO.style.opacity = "", QO && null !== QO.startedAt && (this.waypointLaunch = null);
          if (DO.classList.toggle("Launching", aO < 1), null !== OO && void 0 !== OO && OO.waypoint) {
            const DO = this.waypointInset,
              kO = "quest_talk" === OO.waypoint.markerIcon ? function(OO, DO, MO) {
                if (!OO.text || null === OO.blockHeight || 0 === OO.nearness) return OO;
                const TO = OO.blockHeight / 100 * MO.height,
                  SO = -OO.nearness * (dD * TO + DO.width / 2),
                  HO = OO.nearness * (qD * TO + DO.height / 2);
                return {
                  ...OO,
                  text: {
                    x: OO.text.x + SO / MO.width * 100,
                    y: OO.text.y + HO / MO.height * 100
                  }
                }
              }(OO.waypoint, this.waypointMarkerSize, this.viewport) : OO.waypoint,
              LO = (0, AD.b)(kO, DO, this.viewport),
              gO = aO * aO * (3 - 2 * aO),
              zO = aO < 1 ? QO.x + (LO.x - QO.x) * gO : LO.x,
              EO = aO < 1 ? QO.y + (LO.y - QO.y) * gO : LO.y;
            MO.style.translate = `${zO}vw ${EO}vh`, TO.style.clipPath = `inset(${DO.top}px ${DO.x}px ${DO.bottom}px)`, lD(SO, aO < 1 || !OO.waypoint.text), SO.style.opacity = String(1 - OO.waypoint.nearness), OO.waypoint.text && (SO.style.translate = `${OO.waypoint.text.x}vw ${OO.waypoint.text.y}vh`), HO.textContent !== OO.waypoint.name && (HO.textContent = OO.waypoint.name), this.markerIcon !== OO.waypoint.markerIcon && (this.markerIcon = OO.waypoint.markerIcon, MO.replaceChildren((0, RD.b)(this.markerIcon))), IO.textContent !== OO.waypoint.distance && (IO.textContent = OO.waypoint.distance), lD(uO, null === OO.waypoint.hint), null !== OO.waypoint.hint && uO.textContent !== OO.waypoint.hint && (uO.textContent = OO.waypoint.hint)
          }
        }
      }
      dispose() {
        var OO, DO;
        this.mountWaypointOrigin(null), this.render(null), null === (OO = this.stopLayout) || void 0 === OO || OO.call(this), this.stopLayout = null, null === (DO = this.stopWaypoint) || void 0 === DO || DO.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Vg = !0
      }
    }

    function lD(OO, DO) {
      OO.hidden !== DO && (OO.hidden = DO)
    }
    const dD = .55,
      qD = .6;
    var hD = MO(67061);
    const rD = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class cD {
      constructor(OO, DO, MO, TO) {
        this.map = OO, this.quests = DO, this.compass = MO, this.display = new ND, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Vg = !1, this.snapshot = null, this.texts = new Map, this.translate = TO
      }
      setTranslator(OO, DO) {
        this.translate = OO, this.locale = DO, this.metresFormat = new Intl.NumberFormat(DO), this.texts.clear()
      }
      translateCached(OO, DO) {
        const MO = void 0 === DO ? OO : `${OO} ${DO}`;
        let TO = this.texts.get(MO);
        return void 0 === TO && (this.texts.size >= 500 && this.texts.clear(), TO = this.translate(OO, void 0 === DO ? void 0 : {
          distance: DO
        }), this.texts.set(MO, TO)), TO
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(OO, DO, MO) {
        if (this.Vg) return;
        if (!OO) return this.snapshot = null, void this.display.render(null);
        const TO = this.map.getSnapshot().map,
          SO = MO.cameraHeading,
          IO = {
            ...this.display.compassSize,
            tanHalfFovX: MO.tanHalfFovX,
            pitch: MO.cameraPitch
          },
          uO = [];
        if (TO)
          for (const HO of this.compass.frame(OO, SO, DO)) {
            const OO = EO(HO.offset, IO);
            null !== OO && uO.push({
              ...HO,
              left: OO
            })
          }
        const kO = function(OO, DO) {
            const MO = [],
              TO = OO => "quest" === OO.kind ? OO.distance - 1 : OO.distance,
              SO = [...OO].sort(((OO, DO) => TO(OO) - TO(DO) || OO.id.localeCompare(DO.id)));
            for (const HO of SO) {
              let OO = !1;
              if ("quest" !== HO.kind)
                for (const TO of MO)
                  if (Math.abs(TO.left - HO.left) < DO) {
                    OO = !0;
                    break
                  } OO || MO.push(HO)
            }
            return MO
          }(uO, this.display.compassSpacing),
          aO = function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              MO = null;
            for (const TO of OO) Math.abs(TO.offset) <= DO && (!MO || TO.distance < MO.distance || TO.distance === MO.distance && Math.abs(TO.offset) < Math.abs(MO.offset)) && (MO = TO);
            return MO
          }(kO),
          QO = OO => {
            var DO;
            return null !== (DO = OO.displayName) && void 0 !== DO ? DO : this.translateCached(OO.nameKey)
          },
          LO = {
            compass: {
              markers: kO.map((OO => ({
                id: OO.id,
                icon: OO.icon,
                colour: OO.colour,
                name: QO(OO),
                left: OO.left
              }))),
              cardinals: hD.b.map((OO => {
                let {
                  name: DO,
                  bearing: MO
                } = OO;
                const TO = EO(gO.e.computeShortestRotation(SO, MO), IO);
                return {
                  name: DO,
                  left: null !== TO && void 0 !== TO ? TO : 0,
                  hidden: null === TO
                }
              })),
              label: aO ? `${QO(aO)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",ZO(aO.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== TO && void 0 !== TO && TO.background) {
          const DO = OO[0] - TO.mapOrigin[0],
            MO = OO[2] - TO.mapOrigin[2],
            {
              rotation: IO,
              transform: uO
            } = (0, HO.e)(DO, MO, SO, TO.background.bounds);
          LO.minimap = {
            transform: uO,
            iconRotation: -IO + "rad"
          };
          const [kO, aO] = (0, HO.d)(DO, MO, TO.background.bounds);
          LO.player = {
            left: kO,
            top: aO,
            hidden: kO < 0 || aO < 0 || kO > 100 || aO > 100,
            rotation: -IO + "rad"
          }
        }
        const {
          waypoint: zO
        } = this.quests.getSnapshot();
        if ("search" === (null === zO || void 0 === zO ? void 0 : zO.questMarkerIcon) && null !== TO && void 0 !== TO && TO.background) {
          const {
            bounds: OO
          } = TO.background, [DO, MO] = (0, HO.d)(zO.position[0] - TO.mapOrigin[0], zO.position[2] - TO.mapOrigin[2], OO);
          LO.searchArea = {
            left: DO,
            top: MO,
            width: 6400 / (OO.mapMaxX - OO.mapMinX),
            height: 6400 / (OO.mapMaxZ - OO.mapMinZ),
            shapeSeed: zO.nameKey
          }
        }
        const PO = this.quests.getNotificationSnapshot(),
          xO = "completion" === (null === PO || void 0 === PO ? void 0 : PO.phase) && !sD(PO.kind);
        if (zO && !xO) {
          const DO = Math.hypot(...zO.position.map(((DO, MO) => DO - OO[MO]))),
            TO = Math.round(DO),
            SO = "talk" === zO.questMarkerIcon ? Math.min(1, Math.max(0, (10 - DO) / 5)) : 0,
            HO = MO.projectWorldPosToViewport(zO.position),
            IO = HO && MO.projectWorldPosToViewport([zO.position[0], zO.position[1] - 1, zO.position[2]]);
          LO.waypoint = {
            ...MO.projectWorldPosToScreenPos(zO.position),
            text: HO,
            nearness: SO * SO * (3 - 2 * SO),
            blockHeight: HO && IO ? IO.y - HO.y : null,
            name: this.translateCached(zO.nameKey),
            nameKey: zO.nameKey,
            markerIcon: zO.questMarkerIcon ? rD[zO.questMarkerIcon] : "quest",
            popupToken: (null === PO || void 0 === PO ? void 0 : PO.waypointNameKey) === zO.nameKey ? PO.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(TO)),
            hint: "search" === zO.questMarkerIcon && Math.hypot(zO.position[0] - OO[0], zO.position[2] - OO[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = LO, this.display.render(LO)
      }
      dispose() {
        this.Vg = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const JD = "skyblockSkillsView";
    class BD extends aO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          MO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO => OO,
          TO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          SO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO => OO;
        super(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = DO, this.translate = MO, this.locale = TO, this.itemName = SO, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = OO => {
          this.selected = OO, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(OO, DO, MO) {
        this.translate = OO, DO !== this.locale && (this.numberFormat = new Intl.NumberFormat(DO)), this.locale = DO, this.itemName = MO, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(OO) {
        let DO = this.skillText.get(OO);
        return DO || (DO = {
          label: this.translate(`skyblockGame:${OO}`),
          description: this.translate(`skyblockGame:${OO}Description`)
        }, this.skillText.set(OO, DO)), DO
      }
      sources(OO) {
        if ("mining" === OO || "fishing" === OO) return this.buildSources(OO);
        let DO = this.sourceText.get(OO);
        return DO || (DO = this.buildSources(OO), this.sourceText.set(OO, DO)), DO
      }
      buildSources(OO) {
        const DO = this.translate;
        return "exploration" === OO ? [DO("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), DO("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === OO ? [DO("skyblockGame:logSource", {
          xp: this.number(zD["Maple Log"])
        })] : "combat" === OO ? [DO("skyblockGame:creatureKillSource"), DO("skyblockGame:noEnvironmentalXp")] : "farming" === OO ? [DO("skyblockGame:cropSource", {
          xp: this.number(xD["Wheat|FreshlyGrown"])
        }), DO("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), DO("skyblockGame:noYoungCropXp")] : Object.entries("mining" === OO ? PD : XD).map((OO => {
          let [MO, TO] = OO;
          return DO("skyblockGame:itemXpSource", {
            item: this.itemName(MO),
            xp: this.number(TO)
          })
        }))
      }
      number(OO) {
        return this.numberFormat.format(OO)
      }
      benefit(OO, DO) {
        const MO = ID(OO, DO);
        return this.translate(MO.translationKey, {
          bonus: this.number(MO.percent)
        })
      }
      iL(OO) {
        if (!this.Vg) {
          if ("snapshot" === OO.kind) this.progress = OO.progress, this.pending.clear(), this.recent = null;
          else if ("award" === OO.kind && this.progress) {
            const {
              award: DO
            } = OO;
            this.progress = {
              ...this.progress,
              [DO.skill]: DO.after
            };
            for (const [OO, TO] of this.pending) TO.skill === DO.skill && this.pending.delete(OO);
            const MO = DO.after.level > DO.before.level;
            this.recordGain(DO.skill, DO.amount, MO ? ++this.nextLevelUpToken : null), MO && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: DO.skill,
              beforeLevel: DO.before.level,
              level: DO.after.level
            })
          } else {
            if ("rejectBlock" === OO.kind) return void this.rejectBlock(OO.position);
            if ("open" === OO.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(OO, DO, MO) {
        if (!this.progress || this.Vg || MO) return;
        const TO = function(OO, DO) {
          const MO = OO.split("|")[0];
          return "Air" === DO || DO === `Barkless ${OO}` ? Object.hasOwn(zD, MO) ? {
            skill: "foraging",
            amount: zD[MO]
          } : "Air" !== DO ? null : Object.hasOwn(PD, OO) ? {
            skill: "mining",
            amount: PD[OO]
          } : QD(OO) ? {
            skill: "farming",
            amount: 10
          } : gD(OO) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(xD, OO) ? {
            skill: "farming",
            amount: xD[OO]
          } : Object.hasOwn(dO, OO) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(DO, "Air");
        if (!TO) return;
        const SO = OO.join(",");
        if (this.pending.has(SO)) return;
        const HO = this.predictedProgress(TO.skill).totalXp + TO.amount;
        Number.isSafeInteger(HO) && (this.pending.set(SO, {
          ...TO,
          expires: this.now() + 2e3
        }), this.recordGain(TO.skill, 0), this.emit())
      }
      rejectBlock(OO) {
        this.pending.delete(OO.join(",")) && this.emit()
      }
      fL() {
        if (this.Vg) return;
        let OO = !1;
        for (const [DO, MO] of this.pending) MO.expires <= this.now() && (this.pending.delete(DO), OO = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, OO = !0), OO && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(OO, DO) {
        var MO, TO;
        let SO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const HO = (null === (MO = this.recent) || void 0 === MO ? void 0 : MO.skill) === OO && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          IO = (null === (TO = this.recent) || void 0 === TO ? void 0 : TO.skill) === OO && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: OO,
          confirmed: HO + DO,
          expires: this.now() + 3e3,
          levelUpToken: null !== SO && void 0 !== SO ? SO : IO
        }
      }
      pendingXp(OO) {
        let DO = 0;
        for (const MO of this.pending.values()) MO.skill === OO && (DO += MO.amount);
        return DO
      }
      predictedProgress(OO) {
        const DO = this.progress[OO],
          MO = this.pendingXp(OO);
        return MO ? kD(DO.totalXp + MO, OO) : DO
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var OO, DO, MO;
        const TO = this.progress ? VO.map((OO => {
            const DO = this.predictedProgress(OO);
            return {
              ...this.text(OO),
              icon: pD[OO],
              benefit: this.benefit(OO, DO.level),
              sources: this.sources(OO),
              id: OO,
              selected: OO === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(DO.level)
              }),
              xp: null === DO.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(DO.xpIntoLevel),
                target: this.number(DO.xpForNextLevel)
              }),
              percent: null === DO.xpForNextLevel ? 100 : Math.min(100, DO.xpIntoLevel / DO.xpForNextLevel * 100)
            }
          })) : [],
          SO = TO.find((OO => {
            var DO;
            return OO.id === (null === (DO = this.recent) || void 0 === DO ? void 0 : DO.skill)
          })),
          HO = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: TO,
          detail: null !== (OO = TO.find((OO => OO.selected))) && void 0 !== OO ? OO : null,
          overallLevel: this.progress ? VO.reduce(((OO, DO) => OO + this.predictedProgress(DO).level), 0) : null,
          hud: SO && HO > 0 ? {
            skill: SO,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(HO)
            }),
            levelUpToken: null !== (DO = null === (MO = this.recent) || void 0 === MO ? void 0 : MO.levelUpToken) && void 0 !== DO ? DO : null,
            colour: CD(SO.id)
          } : null
        }
      }
    }
    const mD = Math.max(1600, 600, 950) + 400,
      FD = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      tD = "skyblockQuestsView",
      oD = "skyblockQuestNotificationView";
    class vD extends aO {
      constructor(OO, DO, MO) {
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          IO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(OO, SO, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = DO, this.translate = MO, this.now = HO, this.locale = IO, this.publishNotification = uO, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var OO, DO;
          this.selected = null !== (OO = null === (DO = this.authoritative) || void 0 === DO ? void 0 : DO.trackedQuestId) && void 0 !== OO ? OO : null, this.show()
        }, this.select = OO => {
          this.selected = OO, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const OO = this.snapshot.detail;
          !this.Vg && null !== OO && void 0 !== OO && OO.canTrack && (this.trackReplyDeadline = this.now() + TO.d, this.requestTracking(OO.id), this.emit())
        }, this.viewDialogue = () => {
          const OO = this.snapshot.detail;
          var DO;
          OO && (null === (DO = this.onViewDialogue) || void 0 === DO || DO.call(this, OO.id))
        }, this.notifications = new KD(HO, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var OO, DO;
        return null !== (OO = null === (DO = this.authoritative) || void 0 === DO ? void 0 : DO.trackedQuestId) && void 0 !== OO ? OO : null
      }
      notify(OO) {
        !this.Vg && this.notifications.enqueue(OO) && this.emitNotification()
      }
      setNotificationsHeld(OO) {
        (this.notifications.setHeld(OO) || OO) && this.emitNotification()
      }
      fL() {
        var OO, DO;
        if (this.Vg) return;
        this.notifications.fL() && this.emitNotification();
        let MO = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, MO = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, MO = !0);
        const TO = VD(this.authoritative);
        null !== TO && void 0 !== TO && null !== (OO = TO.questClock) && void 0 !== OO && OO.running && this.clockText(TO) !== (null === (DO = this.snapshot.tracked) || void 0 === DO ? void 0 : DO.clock) && (MO = !0), MO && this.emit()
      }
      setTranslator(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = OO, this.locale = DO, this.emitNotification(), this.emit()
      }
      iL(OO) {
        if (!this.Vg)
          if ("completion" === OO.kind) this.notify(OO.questCompletion);
          else if ("landmark" === OO.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: OO.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === OO.kind) {
          var DO, MO, TO;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: OO.npcNoteTitleKey,
            textKey: OO.npcNoteTextKey,
            params: null !== (DO = OO.npcNoteParams) && void 0 !== DO ? DO : {},
            nameKeys: null !== (MO = OO.npcNoteNameKeys) && void 0 !== MO ? MO : {},
            iconItem: null !== (TO = OO.npcNoteIconItem) && void 0 !== TO ? TO : null
          })
        } else if ("open" === OO.kind) this.show();
        else if ("guidance" === OO.kind) this.waypoint = OO.waypoint, this.compassTarget = OO.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === OO.kind) {
          this.authoritative = OO.snapshot, this.notifications.fL() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const DO = this.trackedStepPulse;
          this.updateTrackedStepPulse(OO.snapshot), this.emit(), this.trackedStepPulse > DO && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Vg || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var OO;
        return null !== (OO = this.translateWithIcons) && void 0 !== OO ? OO : this.translate
      }
      clockText(OO) {
        const DO = OO.questClock;
        if (!DO) return null;
        const MO = DO.elapsedMs + (DO.running ? this.now() - this.receivedAt : 0);
        return void 0 === DO.countdownFromMs ? YO(MO, !1) : YO(1e3 * Math.ceil(Math.max(0, DO.countdownFromMs - MO) / 1e3), !1)
      }
      updateTrackedStepPulse(OO) {
        var DO, MO, TO;
        const SO = VD(OO);
        if (!SO) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const HO = OO => SO.subquests.filter((DO => OO(DO.status))).map((OO => OO.id)),
          IO = HO((OO => "completed" === OO || "skipped" === OO)),
          uO = HO((OO => "locked" !== OO)),
          kO = (null === (DO = this.trackedSteps) || void 0 === DO ? void 0 : DO.questId) === SO.id && SO.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (kO) {
          const OO = IO.filter((OO => !kO.finished.has(OO))),
            DO = HO((OO => "active" === OO || "ready" === OO)).filter((OO => !kO.unlocked.has(OO)));
          OO.length > 0 && this.trackedStepPulse++, (OO.length > 0 || DO.length > 0) && (this.trackedChange = {
            finished: new Set(OO),
            unlocked: new Set(DO),
            expiresAt: this.now() + mD
          })
        } else {
          var aO;
          this.trackedStepPulse = (null === (aO = this.trackedSteps) || void 0 === aO ? void 0 : aO.questId) === SO.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: SO.id,
          progress: SO.progress,
          finished: new Set([...null !== (MO = null === kO || void 0 === kO ? void 0 : kO.finished) && void 0 !== MO ? MO : [], ...IO]),
          unlocked: new Set([...null !== (TO = null === kO || void 0 === kO ? void 0 : kO.unlocked) && void 0 !== TO ? TO : [], ...uO])
        }
      }
      entry(OO, DO) {
        var MO, TO;
        const SO = OO.id === (null === (MO = this.authoritative) || void 0 === MO ? void 0 : MO.trackedQuestId),
          HO = null !== this.trackReplyDeadline,
          IO = this.questTextTranslator(),
          uO = OO.subquests.map((DO => {
            var MO, TO, HO, uO, kO, aO;
            const QO = null !== (MO = DO.handInNpcName) && void 0 !== MO ? MO : OO.giverName,
              LO = this.translate("skyblockGame:progress", {
                current: DO.progress.toLocaleString(this.locale),
                target: DO.target.toLocaleString(this.locale)
              }),
              gO = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: QO ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [DO.status],
              zO = "active" === DO.status || "ready" === DO.status;
            return {
              id: DO.id,
              name: ZD(IO, DO.nameKey, DO.nameParams),
              description: ZD(IO, DO.descriptionKey, DO.descriptionParams),
              progress: LO,
              status: DO.status,
              statusLabel: gO ? this.translate(gO, {
                npc: QO
              }) : LO,
              iconItem: zO && null !== (TO = DO.questIconItem) && void 0 !== TO ? TO : null,
              barPercent: "active" === DO.status && DO.showsProgressBar ? Math.min(100, 100 * DO.progress / DO.target) : null,
              justFinished: SO && null !== (HO = null === (uO = this.trackedChange) || void 0 === uO ? void 0 : uO.finished.has(DO.id)) && void 0 !== HO && HO,
              justUnlocked: SO && null !== (kO = null === (aO = this.trackedChange) || void 0 === aO ? void 0 : aO.unlocked.has(DO.id)) && void 0 !== kO && kO
            }
          }));
        return {
          id: OO.id,
          name: ZD(IO, OO.nameKey, OO.nameParams),
          description: ZD(IO, OO.descriptionKey, OO.descriptionParams),
          progress: DO ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: OO.progress.toLocaleString(this.locale),
            target: OO.target.toLocaleString(this.locale)
          }),
          completed: DO,
          tracked: SO,
          selected: OO.id === this.selected,
          canTrack: !DO && !SO && !HO,
          trackLabel: this.translate(SO ? "skyblockGame:trackingQuest" : HO ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== OO.id,
          subquests: uO,
          focusStep: null !== (TO = uO.find((OO => null !== OO.barPercent))) && void 0 !== TO ? TO : null,
          clock: this.clockText(OO)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var OO, DO, MO, TO, SO, HO, IO, uO, kO, aO;
        const QO = [...null !== (OO = null === (DO = this.authoritative) || void 0 === DO ? void 0 : DO.active) && void 0 !== OO ? OO : [], ...null !== (MO = null === (TO = this.authoritative) || void 0 === TO ? void 0 : TO.completed) && void 0 !== MO ? MO : []];
        var LO, gO, zO, EO;
        QO.some((OO => OO.id === this.selected)) || (this.selected = null !== (LO = null !== (gO = null === (zO = this.authoritative) || void 0 === zO ? void 0 : zO.trackedQuestId) && void 0 !== gO ? gO : null === (EO = QO[0]) || void 0 === EO ? void 0 : EO.id) && void 0 !== LO ? LO : null);
        const PO = null !== (SO = null === (HO = this.authoritative) || void 0 === HO ? void 0 : HO.active.map((OO => this.entry(OO, !1)))) && void 0 !== SO ? SO : [];
        PO.sort(((OO, DO) => Number(DO.tracked) - Number(OO.tracked)));
        const xO = null !== (IO = null === (uO = this.authoritative) || void 0 === uO ? void 0 : uO.completed.map((OO => this.entry(OO, !0)))) && void 0 !== IO ? IO : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: PO,
          completed: xO,
          completedExpanded: this.completedExpanded,
          detail: null !== (kO = [...PO, ...xO].find((OO => OO.selected))) && void 0 !== kO ? kO : null,
          tracked: null !== (aO = PO.find((OO => OO.tracked))) && void 0 !== aO ? aO : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function VD(OO) {
      var DO;
      return null !== (DO = null === OO || void 0 === OO ? void 0 : OO.active.find((DO => DO.id === OO.trackedQuestId))) && void 0 !== DO ? DO : null
    }
    const bD = "skyblockDungeonsView";
    class GD extends aO {
      constructor(OO, DO) {
        let MO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          TO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = DO, this.locale = MO, this.requestEnter = TO, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = OO => {
          this.selected = OO, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const OO = this.pickerEntry(),
            DO = null === OO || void 0 === OO ? void 0 : OO.difficulties[this.pageIndex];
          void 0 !== DO && null !== DO.unlockedBoss && (this.close(), this.requestEnter(OO.id, DO.difficulty))
        }
      }
      setTranslator(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = OO, this.locale = DO, this.emit()
      }
      iL(OO) {
        var DO, MO;
        if (!this.Vg) return "open" === OO.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== OO.kind ? "snapshot" === OO.kind && (this.authoritative = OO.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (DO = null === (MO = this.pickerEntry()) || void 0 === MO ? void 0 : MO.difficulties.length) && void 0 !== DO ? DO : 1) - 1)), null === OO.snapshot && this.open ? this.close() : this.emit()) : this.choose(OO.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(OO) {
        var DO;
        const MO = null === (DO = this.authoritative) || void 0 === DO ? void 0 : DO.dungeons.find((DO => DO.id === OO));
        void 0 !== MO ? this.open && this.pickerDungeonId === OO || (this.pickerDungeonId = OO, this.pageIndex = Math.max(0, MO.difficulties.findLastIndex((OO => null !== OO.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${OO}`)
      }
      turnTo(OO) {
        var DO, MO;
        const TO = null !== (DO = null === (MO = this.pickerEntry()) || void 0 === MO ? void 0 : MO.difficulties.length) && void 0 !== DO ? DO : 0;
        OO < 0 || OO >= TO || OO === this.pageIndex || (this.pageIndex = OO, this.emit())
      }
      pickerEntry() {
        var OO, DO;
        return null !== (OO = null === (DO = this.authoritative) || void 0 === DO ? void 0 : DO.dungeons.find((OO => OO.id === this.pickerDungeonId))) && void 0 !== OO ? OO : null
      }
      difficulty(OO) {
        const DO = OO.completions > 0,
          MO = null === OO.bestMs ? null : YO(OO.bestMs);
        return {
          difficulty: OO.difficulty,
          label: this.translate(yO[OO.difficulty]),
          colour: iO[OO.difficulty],
          beaten: DO,
          bestTime: MO,
          completions: OO.completions,
          summary: DO ? [null === MO ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: MO
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: OO.completions.toLocaleString(this.locale)
          })].filter((OO => null !== OO)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(OO) {
        const DO = OO.difficulties.map((OO => this.difficulty(OO))),
          MO = DO.filter((OO => OO.beaten)).length;
        return {
          id: OO.id,
          name: this.translate(OO.nameKey),
          selected: OO.id === this.selected,
          beatenSummary: `${MO} / ${DO.length}`,
          difficulties: DO
        }
      }
      picker() {
        const OO = this.pickerEntry();
        if (null === OO || 0 === OO.difficulties.length) return null;
        const DO = OO.difficulties.map(((DO, MO) => {
          var TO, SO, HO, IO;
          const uO = DO.unlockedBoss,
            kO = null === uO ? this.lockedHint(OO, MO) : null;
          return {
            ...this.difficulty(DO),
            unlocked: null !== uO,
            bossName: null === uO ? null : this.translate(uO.bossNameKey),
            bossMobType: null !== (TO = null === uO || void 0 === uO ? void 0 : uO.bossMobType) && void 0 !== TO ? TO : null,
            bossMobVariation: null !== (SO = null === uO || void 0 === uO ? void 0 : uO.bossMobVariation) && void 0 !== SO ? SO : null,
            lockedHint: null !== (HO = null === kO || void 0 === kO ? void 0 : kO.text) && void 0 !== HO ? HO : null,
            lockedHintHighlight: null !== (IO = null === kO || void 0 === kO ? void 0 : kO.highlight) && void 0 !== IO ? IO : null,
            current: MO === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(OO.nameKey),
          pages: DO,
          page: DO[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < DO.length - 1
        }
      }
      lockedHint(OO, DO) {
        var MO, TO, SO;
        if (0 === DO && "number" === typeof OO.combatLevelLock) {
          const DO = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: OO.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: DO,
            colour: CD("combat"),
            icon: pD.combat
          })
        }
        const HO = null !== (MO = null === (TO = this.authoritative) || void 0 === TO ? void 0 : TO.dungeons) && void 0 !== MO ? MO : [],
          IO = DO > 0 ? OO : null !== (SO = HO[HO.indexOf(OO) - 1]) && void 0 !== SO ? SO : null,
          uO = DO > 0 ? OO.difficulties[DO - 1] : null === IO || void 0 === IO ? void 0 : IO.difficulties[0];
        if (null === IO || void 0 === uO) return null;
        const kO = this.translate(IO.nameKey);
        if (null === uO.unlockedBoss) return IO === OO ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, uO.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: kO
        }, uO.difficulty);
        const aO = this.translate(uO.unlockedBoss.bossNameKey);
        return IO === OO ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: aO
        }, uO.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: aO,
            dungeon: kO
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(OO, DO, MO) {
        return this.hintHighlighting(OO, DO, "difficulty", {
          name: this.translate(yO[MO]),
          colour: iO[MO],
          icon: null
        })
      }
      hintHighlighting(OO, DO, MO, TO) {
        let {
          name: SO,
          colour: HO,
          icon: IO
        } = TO;
        const uO = this.translate(OO, {
          ...DO,
          [MO]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(OO, {
            ...DO,
            [MO]: SO
          }),
          highlight: 2 === uO.length ? {
            before: uO[0],
            name: SO,
            after: uO[1],
            colour: HO,
            icon: IO
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var OO, DO, MO;
        const TO = null !== (OO = null === (DO = this.authoritative) || void 0 === DO ? void 0 : DO.dungeons) && void 0 !== OO ? OO : [];
        var SO, HO;
        TO.some((OO => OO.id === this.selected)) || (this.selected = null !== (SO = null === (HO = TO[0]) || void 0 === HO ? void 0 : HO.id) && void 0 !== SO ? SO : null);
        const IO = TO.map((OO => this.entry(OO)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: IO,
          detail: null !== (MO = IO.find((OO => OO.selected))) && void 0 !== MO ? MO : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const nD = ["mining", "farming", "foraging", "fishing", "combat"],
      OM = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      DM = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function MM() {
      for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
      return DO.map(((OO, DO) => ({
        amount: OO,
        coins: OM[DO],
        xp: DM[DO]
      })))
    }
    const TM = MM(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      SM = MM(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      HM = MM(50, 100, 250, 500, 1e3, 2500, 5e3),
      IM = MM(25, 50, 100, 250, 500, 1e3),
      uM = MM(10, 25, 50, 100, 250, 500, 1e3),
      kM = MM(1, 5, 10, 25, 50);

    function aM(OO, DO) {
      return {
        id: OO,
        category: "fishing",
        item: DO,
        drops: [DO],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uM
      }
    }
    const QM = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: SM
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: HM
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: HM
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: IM
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: IM
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: SM
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: TM
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: TM
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: TM
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: HM
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: SM
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: SM
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: SM
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: HM
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: HM
      }, aM("wheatfish", "Wheatfish"), aM("darter", "Darter"), aM("sunset_minnow", "Sunset Minnow"), aM("root_flounder", "Root Flounder"), aM("greenfin_loach", "Greenfin Loach"), aM("red_strongfish", "Red Strongfish"), aM("green_strongfish", "Green Strongfish"), aM("boomerang_fish", "Boomerang Fish"), aM("seahorse", "Seahorse"), aM("spined_stickleback", "Spined Stickleback"), aM("moon_strongfish", "Moon Strongfish"), aM("boulder_bass", "Boulder Bass"), aM("grass_snapper", "Grass Snapper"), aM("crystal_wheatfish", "Crystalized Wheatfish", kM), aM("moonstone_pupfish", "Moonstone Pupfish", kM), aM("reedglass_minnow", "Reedglass Minnow"), aM("mangrove_herring", "Mangrove Herring"), aM("mudline_perch", "Mudline Perch"), aM("coastal_mullet", "Coastal Mullet"), aM("reef_sardine", "Reef Sardine"), aM("root_perch", "Root Perch"), aM("driftwood_catfish", "Driftwood Catfish"), aM("aether_minnow", "Aether Minnow"), aM("needlefish", "Tri-Pointed Needlefish"), aM("threadfin_bream", "Threadfin Bream"), aM("mudbelly_tilapia", "Mudbelly Tilapia"), aM("rotslab_eel", "Rotslab Eel"), aM("polarflash_electron", "Polarflash Electron"), aM("mireback_carp", "Mireback Carp"), aM("blackwater_bream", "Blackwater Bream"), aM("stone_grouper", "Stone Grouper"), aM("shadeback_ray", "Shadeback Ray"), aM("glacial_silverfish", "Glacial Silverfish"), aM("hatchetfish", "Hatchetfish"), aM("moonlit_boomerang", "Moonlit Boomerang Fish"), aM("murkborne_ray", "Murkborne Ray"), aM("bamboo_catfish", "Bamboo Catfish"), aM("mossback_arapaima", "Mossback Arapaima"), aM("murk_stingray", "Murk Stingray"), aM("channel_sawfish", "Channel Sawfish"), aM("boned_sturgeon", "Boned Sturgeon"), aM("oarfish", "Oarfish"), aM("snakehead", "Snakehead", kM), aM("eldertide_leviathan", "Eldertide Leviathan", kM), aM("pithead", "Pithead"), aM("electric_eel", "Electric Eel"), aM("shadow_darter", "Shadow Darter"), aM("abyss_carp", "Abyss Carp"), aM("nomai_moray", "Nomai Moray"), aM("silver_dragonfish", "Silver Dragonfish"), aM("giant_moray", "Giant Moray"), aM("coelacanth", "Coelacanth", kM), aM("frost_herring", "Frost Herring"), aM("permafrost_halibut", "Permafrost Halibut"), aM("glacial_lanternfish", "Glacial Lanternfish"), aM("frozen_grenadier", "Frozen Grenadier"), aM("blackfin_icefish", "Blackfin Icefish"), aM("moonfish", "Moonfish"), aM("alpha_strongfish", "Alpha Moon Strongfish"), aM("deep_lanternfish", "Deepwater Lanternfish", kM), aM("pearlescent_moonfish", "Pearlescent Moonfish", kM), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: SM
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: IM
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: IM
      }],
      LM = (new Map(QM.map((OO => [OO.id, OO]))), new Map),
      gM = new Map;
    for (const Nu of QM) {
      for (const [OO, DO] of Object.entries(null !== (zM = Nu.blocks) && void 0 !== zM ? zM : {})) {
        var zM;
        LM.set(OO, {
          collection: Nu,
          amount: DO
        })
      }
      for (const OO of null !== (EM = Nu.drops) && void 0 !== EM ? EM : []) {
        var EM;
        gM.set(OO, Nu)
      }
    }

    function PM(OO, DO) {
      let MO = 0;
      for (; MO < OO.tiers.length && DO >= OO.tiers[MO].amount;) MO++;
      return MO
    }
    const xM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function XM(OO) {
      return xM[OO - 1]
    }
    const pM = "skyblockCollectionsView";
    class wM extends aO {
      constructor(OO, DO) {
        let MO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          TO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO => OO;
        super(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = DO, this.locale = MO, this.itemName = TO, this.counts = null, this.category = "mining", this.selected = QM[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = OO => {
          this.category = OO, this.selected = this.inCategory(OO)[0].id, this.emit()
        }, this.select = OO => {
          this.selected = OO, this.emit()
        }
      }
      setTranslator(OO, DO, MO) {
        this.translate = OO, this.locale = DO, this.itemName = MO, this.emit()
      }
      iL(OO) {
        if (!this.Vg)
          if ("collOpen" !== OO.kind) {
            (OO.collFull || null === this.counts) && (this.counts = new Map);
            for (const [DO, MO] of OO.collCounts) this.counts.set(DO, MO);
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
        var OO;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const DO = this.inCategory(this.category).map((OO => this.collectionView(OO))),
          MO = QM.reduce(((OO, DO) => OO + this.tierOf(DO)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: nD.map((OO => this.categoryView(OO))),
          collections: DO,
          detail: null !== (OO = DO.find((OO => OO.selected))) && void 0 !== OO ? OO : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(MO)
          })
        }
      }
      categoryView(OO) {
        const DO = this.inCategory(OO),
          MO = DO.reduce(((OO, DO) => OO + this.tierOf(DO)), 0),
          TO = DO.reduce(((OO, DO) => OO + DO.tiers.length), 0);
        return {
          id: OO,
          label: this.translate(`skyblockGame:${OO}`),
          icon: pD[OO],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(MO),
            target: this.number(TO)
          }),
          selected: OO === this.category
        }
      }
      collectionView(OO) {
        var DO, MO;
        const TO = null !== (DO = this.counts.get(OO.id)) && void 0 !== DO ? DO : 0,
          SO = PM(OO, TO),
          HO = null !== (MO = OO.tiers[SO]) && void 0 !== MO ? MO : null,
          IO = 0 === SO ? 0 : OO.tiers[SO - 1].amount;
        return {
          id: OO.id,
          name: this.itemName(OO.item),
          icon: OO.item,
          selected: OO.id === this.selected,
          locked: 0 === TO,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(TO)
          }),
          tier: 0 === SO ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(SO),
          percent: null === HO ? 100 : Math.min(100, (TO - IO) / (HO.amount - IO) * 100),
          progress: null === HO ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(TO),
            target: this.number(HO.amount)
          }),
          nextReward: null === HO ? null : this.reward(OO, HO.coins, HO.xp)
        }
      }
      reward(OO, DO, MO) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(DO),
          xp: this.number(MO),
          skill: this.translate(`skyblockGame:${OO.category}`)
        })
      }
      tierLabel(OO) {
        return this.translate("skyblockGame:collectionTier", {
          tier: XM(OO)
        })
      }
      tierOf(OO) {
        var DO;
        return PM(OO, null !== (DO = this.counts.get(OO.id)) && void 0 !== DO ? DO : 0)
      }
      inCategory(OO) {
        return QM.filter((DO => DO.category === OO))
      }
      number(OO) {
        return OO.toLocaleString(this.locale)
      }
    }
    const CM = "skyblockPortalTransitView",
      ZM = "skyblockPortalArrival";
    class KM {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.kL = OO, this.storage = DO, this.now = MO, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      iL(OO) {
        const DO = {
          zoneNameKey: OO.transitZoneNameKey,
          variation: OO.transitZoneVariation,
          colour: OO.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(ZM, DO), this.show("departure", DO.zoneNameKey, DO.colour, OO.transitDurationMs, OO.transitDurationMs + 1500, (() => {
          this.storage.removeItem(ZM)
        }))
      }
      resumeArrival(OO) {
        const DO = this.storage.getItem(ZM);
        this.storage.removeItem(ZM), null === DO || DO.variation !== OO || this.now() - DO.departedAt > 3e4 || this.show("arrival", DO.zoneNameKey, DO.colour, 3200, 2e4)
      }
      finishArrival(OO) {
        var DO;
        "arrival" === (null === (DO = this.view) || void 0 === DO ? void 0 : DO.phase) && this.view.token === OO && (this.clearTimer(), this.view = null, this.kL(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(OO, DO, MO, TO, SO, HO) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: OO,
          zoneNameKey: DO,
          colour: MO,
          durationMs: TO
        }, this.kL(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.kL(null), null === HO || void 0 === HO || HO()
        }), SO)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const UM = "skyblockDailyRewardView",
      sM = "skyblockDailyRewardCoin";
    class AM {
      constructor(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          IO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          kO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.kL = OO, this.isBusy = DO, this.holdQuestPopups = MO, this.onHeldCoinsChanged = TO, this.onCoinLanded = SO, this.onStarted = HO, this.onFinished = IO, this.onItemLanded = uO, this.now = kO, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var OO, DO;
        return null !== (OO = null === (DO = this.playing) || void 0 === DO ? void 0 : DO.view) && void 0 !== OO ? OO : null
      }
      getHeldCoins() {
        var OO, DO;
        let MO = 0;
        for (const TO of this.held) MO += TO.coins;
        return MO - (null !== (OO = null === (DO = this.playing) || void 0 === DO ? void 0 : DO.released) && void 0 !== OO ? OO : 0)
      }
      iL(OO) {
        "dailyRewardClaimed" !== OO.kind ? (this.queue.push(OO), this.fL()) : this.held.push({
          coins: OO.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      fL() {
        const OO = this.now();
        if (null === this.playing) return this.releaseUnshown(OO), void this.startNext(OO);
        const DO = this.playing,
          MO = OO - DO.startedAt,
          TO = DO.view.flyingCoins,
          SO = function(OO, DO) {
            let MO = 0;
            for (; MO < DO && jM(MO, DO) <= OO;) MO++;
            return MO
          }(MO, TO);
        if (SO !== DO.landed) {
          for (let OO = SO - DO.landed > 2 ? SO - 1 : DO.landed; OO < SO; OO++) this.onCoinLanded(OO, TO);
          DO.landed = SO, DO.released = Math.round(DO.view.coins * SO / TO), this.onHeldCoinsChanged()
        }
        for (; DO.itemsLanded < DO.view.items.length && 2e3 + 160 * DO.itemsLanded + 630 <= MO;) this.onItemLanded(DO.itemsLanded), DO.itemsLanded++;
        MO >= DO.view.durationMs && (this.finish(), this.startNext(OO))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.kL(null)
      }
      startNext(OO) {
        if (0 === this.queue.length || this.isBusy()) return;
        const DO = this.queue.shift();
        this.token++;
        const MO = {
          token: this.token,
          day: DO.dailyRewardDay,
          coins: DO.dailyRewardCoins,
          items: DO.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: DO.dailyRewardDay === RO ? 24 : 14
        };
        this.playing = {
          view: MO,
          startedAt: OO,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.kL(MO), this.onStarted(MO)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.kL(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(OO) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const DO = this.held.length;
        this.held = this.held.filter((DO => OO - DO.receivedAt < 6e4)), this.held.length !== DO && this.onHeldCoinsChanged()
      }
    }

    function RM(OO, DO) {
      return 450 + 715 * OO / (DO - 1)
    }

    function jM(OO, DO) {
      return RM(OO, DO) + 650
    }
    const eM = "skyblockMailboxView";
    class yM {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.kL = OO, this.isBusy = DO, this.onStarted = MO, this.now = TO, this.waiting = [], this.playing = null, this.token = 0, this.itemName = OO => OO
      }
      getSnapshot() {
        var OO, DO;
        return null !== (OO = null === (DO = this.playing) || void 0 === DO ? void 0 : DO.view) && void 0 !== OO ? OO : null
      }
      setItemName(OO) {
        this.itemName = OO
      }
      iL(OO) {
        this.waiting.push(...OO.mailLetters), this.fL()
      }
      fL() {
        const OO = this.now();
        null !== this.playing && OO - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.kL(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(OO)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.kL(null)
      }
      start(OO) {
        const DO = this.waiting.slice(0, 3);
        this.token++;
        const MO = {
          token: this.token,
          letters: DO.map((OO => this.toView(OO))),
          more: this.waiting.length - DO.length,
          durationMs: 4500 + 700 * DO.length
        };
        this.waiting = [], this.playing = {
          view: MO,
          startedAt: OO
        }, this.kL(MO), this.onStarted(MO)
      }
      toView(OO) {
        return {
          coins: OO.mailCoins,
          items: OO.mailItems.map((OO => {
            var DO;
            return {
              itemName: OO.mailItemName,
              amount: OO.mailItemAmount,
              label: null !== (DO = OO.mailItemLabel) && void 0 !== DO ? DO : this.itemName(OO.mailItemName)
            }
          })),
          reasonKey: OO.mailReasonKey,
          reasonParams: OO.mailReasonParams
        }
      }
    }
    const iM = "skyblockQuestGraphView",
      YM = "skyblockDevQuestJump";

    function WM(OO) {
      if (0 === OO.length) return "";
      const DO = [`M ${OO[0].x} ${OO[0].y}`];
      for (let TO = 1; TO < OO.length - 1; TO++) {
        const MO = OO[TO + 1];
        DO.push(`Q ${OO[TO].x} ${OO[TO].y} ${(OO[TO].x+MO.x)/2} ${(OO[TO].y+MO.y)/2}`)
      }
      const MO = OO[OO.length - 1];
      return DO.push(`L ${MO.x} ${MO.y}`), DO.join(" ")
    }

    function fM(OO, DO) {
      return OO < DO ? `${OO}|${DO}` : `${DO}|${OO}`
    }
    class NM extends aO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          IO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(OO, MO, TO), this.translate = DO, this.requestJump = SO, this.requestArrive = HO, this.storage = IO, this.now = uO, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = OO => {
          OO !== this.hoveredId && (this.hoveredId = OO, this.emit())
        }, this.jump = OO => {
          this.close(), this.requestJump(OO)
        }
      }
      iL(OO) {
        if (!this.Vg)
          if ("graph" !== OO.kind) {
            if ("jumping" === OO.kind) {
              const DO = {
                questId: OO.graphQuestId,
                variation: OO.graphVariation,
                completes: OO.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(YM, DO)
            }
          } else {
            const DO = ++this.graphCount;
            MO.e(166).then((() => MO(9403))).then((MO => {
              let {
                default: TO
              } = MO;
              this.Vg || DO !== this.graphCount || (this.layout = function(OO, DO, MO) {
                var TO, SO;
                const HO = new OO.graphlib.Graph;
                HO.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), HO.setDefaultEdgeLabel((() => ({})));
                const IO = new Set;
                for (const QO of DO) IO.add(QO.graphQuestId), HO.setNode(QO.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const uO = MO.filter((OO => IO.has(OO.graphFromId) && IO.has(OO.graphToId) && OO.graphFromId !== OO.graphToId)),
                  kO = new Map;
                for (const QO of [...uO].sort(((OO, DO) => Number("awaits" === OO.graphEdgeKind) - Number("awaits" === DO.graphEdgeKind)))) {
                  const OO = fM(QO.graphFromId, QO.graphToId);
                  kO.has(OO) || (kO.set(OO, QO), HO.setEdge(QO.graphFromId, QO.graphToId))
                }
                OO.layout(HO);
                const aO = HO.graph();
                return {
                  width: Math.ceil(null !== (TO = aO.width) && void 0 !== TO ? TO : 0),
                  height: Math.ceil(null !== (SO = aO.height) && void 0 !== SO ? SO : 0),
                  nodes: DO.map((OO => {
                    var DO, MO;
                    const TO = HO.node(OO.graphQuestId);
                    return {
                      node: OO,
                      left: (null !== (DO = TO.x) && void 0 !== DO ? DO : 0) - 95,
                      top: (null !== (MO = TO.y) && void 0 !== MO ? MO : 0) - 26
                    }
                  })),
                  edges: uO.map((OO => {
                    var DO;
                    const MO = kO.get(fM(OO.graphFromId, OO.graphToId)),
                      TO = null !== (DO = HO.edge(MO.graphFromId, MO.graphToId).points) && void 0 !== DO ? DO : [];
                    return {
                      edge: OO,
                      key: `${OO.graphFromId}|${OO.graphToId}|${OO.graphEdgeKind}`,
                      path: WM(MO.graphFromId === OO.graphFromId ? TO : [...TO].reverse())
                    }
                  })),
                  plans: new Map(DO.map((OO => [OO.graphQuestId, new Set([OO.graphQuestId, ...OO.graphPlanIds])])))
                }
              }(TO, OO.graphNodes, OO.graphEdges), this.show())
            })).catch((OO => {
              console.error("The quest graph could not be laid out", OO)
            }))
          }
      }
      resumeJump(OO) {
        const DO = this.storage.getItem(YM);
        this.storage.removeItem(YM), null === DO || DO.variation !== OO || this.now() - DO.departedAt > 6e4 || this.requestArrive(DO.questId, DO.completes)
      }
      setTranslator(OO) {
        this.translate = OO, this.emit()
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
        var OO, DO;
        return null !== (OO = null === this.hoveredId || null === (DO = this.layout) || void 0 === DO ? void 0 : DO.plans.get(this.hoveredId)) && void 0 !== OO ? OO : new Set
      }
      buildSnapshot() {
        const OO = this.layout;
        if (null === OO) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const DO = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: OO.width,
          height: OO.height,
          nodes: OO.nodes.map((OO => {
            let {
              node: MO,
              left: TO,
              top: SO
            } = OO;
            return {
              id: MO.graphQuestId,
              name: this.translate(MO.graphNameKey),
              detail: null === MO.graphGiverName ? MO.graphZoneId : `${MO.graphGiverName} \xb7 ${MO.graphZoneId}`,
              state: MO.graphState,
              left: TO,
              top: SO,
              inPlan: DO.has(MO.graphQuestId),
              hovered: MO.graphQuestId === this.hoveredId
            }
          })),
          edges: OO.edges.map((OO => {
            let {
              edge: MO,
              key: TO,
              path: SO
            } = OO;
            return {
              key: TO,
              kind: MO.graphEdgeKind,
              path: SO,
              inPlan: DO.has(MO.graphFromId) && DO.has(MO.graphToId)
            }
          })),
          planning: DO.size > 0
        }
      }
    }
    var lM = MO(9755);
    const dM = 250,
      qM = 2150,
      hM = -2.8,
      rM = 2.2,
      cM = -27,
      JM = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      BM = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      mM = Math.round(50 + 1e3 * (BM.delay + BM.period / 2)),
      FM = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      tM = Array.from({
        length: 26
      }, ((OO, DO) => {
        const MO = 2.39996 * DO,
          TO = .5 + .618034 * DO % 1 * .23,
          SO = DO % 3 !== 2;
        return {
          rune: SO ? FM[7 * DO % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(MO)*TO).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(MO)*TO).toFixed(3)})`,
            "--spin": 40 * (DO % 5 - 2) + "deg",
            "--size": (SO ? 1 + DO % 4 * .2 : .3 + DO % 2 * .15) + "rem",
            "--duration": `${(1.8+7*DO%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*DO%3).toFixed(2)}s`
          }
        }
      }));

    function oM(OO, DO) {
      return Array.from({
        length: 30 + 3 * OO + (DO ? 10 : 0)
      }, ((OO, DO) => {
        const MO = DO < 4,
          TO = MO ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          SO = MO ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          HO = MO ? 2.2 : .6 + Math.random(),
          IO = MO ? .3 : Math.random() < .5 ? .16 : .24,
          uO = MO ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": TO,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${SO.toFixed(2)}rem`,
          "--length": `${HO.toFixed(2)}rem`,
          "--width": `${IO}rem`,
          "--duration": `${Math.round(uO)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function vM(OO) {
      let {
        zeta: DO,
        period: MO
      } = OO;
      const TO = 2 * Math.PI / MO;
      return {
        w: TO,
        decay: DO * TO / Math.sqrt(1 - DO * DO)
      }
    }
    let VM = !1;

    function bM() {
      if (VM) return;
      VM = !0;
      const OO = document.createElement("style");
      OO.textContent = function() {
        const OO = vM(JM),
          DO = vM(BM),
          MO = DO => Math.exp(-OO.decay * DO) * Math.sin(OO.w * DO),
          TO = MO(Math.atan(OO.w / OO.decay) / OO.w),
          SO = .25,
          HO = 2.15,
          IO = Math.round(215),
          uO = [];
        for (let kO = 0; kO <= IO; kO++) {
          const OO = kO / IO * HO;
          let aO = Math.sin(Math.min(OO, SO) / SO * Math.PI / 2) ** 2,
            QO = 0,
            LO = 1,
            gO = 1 - .2 * aO,
            zO = 1;
          if (OO >= SO) {
            const IO = OO - SO,
              uO = Math.max(0, IO - .05);
            aO = Math.exp(-uO / .05), QO = MO(uO + JM.lead * (1 - Math.exp(-uO / JM.rush))) / TO;
            const kO = uO - BM.delay,
              EO = kO <= 0 ? 0 : 1 - Math.exp(-DO.decay * kO) * (Math.cos(DO.w * kO) + DO.decay / DO.w * Math.sin(DO.w * kO)),
              PO = Math.max(0, (OO - 1.77) / (HO - 1.77));
            LO = (1 + (BM.to - 1) * EO) * (1 + .08 * PO), gO = 1.1 + 1.5 * Math.exp(-IO / .07) + .3 * Math.exp(-(((1e3 * IO - mM) / 100) ** 2)) + .8 * PO, zO = 1 - PO ** 1.5
          }
          const EO = .15 * aO + hM * QO,
            PO = -.1 * aO + rM * QO,
            xO = 3 * aO + cM * QO;
          uO.push(`${(kO/IO*100).toFixed(3)}% { opacity: ${zO.toFixed(3)}; transform: translate(${EO.toFixed(3)}rem, ${PO.toFixed(3)}rem) rotate(${xO.toFixed(2)}deg) scale(${LO.toFixed(3)}); filter: brightness(${gO.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${uO.join(" ")} }`
      }(), document.head.append(OO)
    }
    const GM = "skyblockForgeView",
      nM = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class OT extends aO {
      constructor(OO, DO, MO, SO, HO) {
        super(OO, MO, SO), this.translate = DO, this.requestForge = HO, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (OO, DO) => {
          var MO, TO;
          null !== this.forging || (null !== (MO = this.owned[(0, lM.u)(DO, OO)]) && void 0 !== MO ? MO : 0) <= 0 || (this.selected[OO] = this.selected[OO] === DO ? null : DO, this.status = null, null === (TO = this.onPartSelected) || void 0 === TO || TO.call(this), this.emit())
        }, this.forge = OO => {
          var DO, MO;
          const SO = this.selectedParts();
          if (null === SO || this.awaitingReply || null !== this.forging || !this.open) return;
          const HO = (0, lM.r)(SO);
          if (null === HO || HO.coalCost > this.coal) return;
          const IO = this.preview(HO),
            uO = null !== (DO = null === (MO = this.onForgeStarted) || void 0 === MO ? void 0 : MO.call(this, IO.tier, IO.named, OO)) && void 0 !== DO ? DO : () => {};
          if (this.dropArrival(), OO) {
            const OO = {
              id: ++this.forgeId,
              preview: IO,
              timers: [],
              stopSounds: uO,
              landed: !1,
              reply: null
            };
            OO.timers.push(setTimeout((() => {
              OO.landed = !0, null !== OO.reply && (this.apply(OO.reply), OO.reply = null, this.emit())
            }), dM), setTimeout((() => {
              this.finishForge(OO)
            }), qM)), this.forging = OO
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), TO.d), this.emit(), this.requestForge(SO)
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        var DO;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === OO.forgeMessageKind) return this.dropForge(), this.apply(OO), this.status = null, this.show(), void(null === (DO = this.onOpened) || void 0 === DO || DO.call(this));
        const MO = this.forging;
        if (null !== MO && null !== OO.forgeRefusalKey) this.dropForge();
        else if (null !== MO && !MO.landed) return void(MO.reply = OO);
        this.apply(OO), this.emit()
      }
      apply(OO) {
        if (this.owned = OO.forgeOwnedParts, this.coal = OO.forgeCoalOwned, this.keepSelectionOwned("open" === OO.forgeMessageKind), null !== OO.forgeForgedSwordId) {
          var DO;
          const MO = (0, lM.r)(OO.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (DO = null === MO || void 0 === MO ? void 0 : MO.displayName) && void 0 !== DO ? DO : ""
            }
          }
        } else null !== OO.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: OO.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(OO) {
        this.translate = OO, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(OO) {
        var DO;
        this.forging = null;
        const MO = this.selectedParts(),
          TO = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: OO.id,
          sameSword: null !== MO && (null === (DO = (0, lM.r)(MO)) || void 0 === DO ? void 0 : DO.displayName) === OO.preview.name,
          timer: TO
        }, this.emit()
      }
      dropForge() {
        const OO = this.forging;
        if (null !== OO) {
          this.forging = null;
          for (const DO of OO.timers) clearTimeout(DO);
          OO.stopSounds(), null !== OO.reply && this.apply(OO.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var OO, DO, MO;
        const TO = this.selectedParts(),
          SO = null === TO ? null : (0, lM.r)(TO),
          HO = null !== (OO = null === (DO = this.forging) || void 0 === DO ? void 0 : DO.preview) && void 0 !== OO ? OO : null === SO ? null : this.preview(SO);
        return {
          enabled: this.received,
          open: this.open,
          slots: lM.n.map((OO => ({
            kind: OO,
            label: this.translate(nM[OO]),
            parts: this.partsFor(OO)
          }))),
          coalOwned: this.coal,
          preview: HO,
          unformedSword: lM.m[null !== (MO = this.selected.Blade) && void 0 !== MO ? MO : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((OO => OO > 0)),
          canForge: null !== HO && !HO.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(OO) {
        return {
          name: OO.displayName,
          lore: OO.lore,
          baseSword: OO.baseSword,
          enchantmentTier: OO.enchantmentTier,
          tier: Number(OO.enchantmentTier.slice(-1)),
          named: OO.named,
          stats: this.stats(OO),
          effects: OO.effects,
          coalCost: OO.coalCost,
          coalShort: null === this.forging && OO.coalCost > this.coal
        }
      }
      partsFor(OO) {
        const DO = [];
        for (const TO of lM.i) {
          var MO;
          const SO = (0, lM.u)(TO, OO),
            HO = null !== (MO = this.owned[SO]) && void 0 !== MO ? MO : 0;
          HO > 0 && DO.push({
            material: TO,
            itemName: SO,
            owned: HO,
            selected: this.selected[OO] === TO,
            placeholder: !1
          })
        }
        if (0 === DO.length) {
          const MO = lM.i[0];
          DO.push({
            material: MO,
            itemName: (0, lM.u)(MO, OO),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return DO
      }
      stats(OO) {
        const DO = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${OO.powerMultiplier.toFixed(2)}`,
          better: OO.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${OO.damageMultiplier.toFixed(2)}`,
          better: OO.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/OO.cooldownMultiplier).toFixed(2)}`,
          better: OO.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${OO.knockbackMultiplier.toFixed(2)}`,
          better: OO.knockbackMultiplier > 1
        }];
        return OO.reachBonus > 0 && DO.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${OO.reachBonus.toFixed(1)}`,
          better: !0
        }), OO.damageReduction > 0 && DO.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*OO.damageReduction)}%`,
          better: !0
        }), DO
      }
      selectedParts() {
        const {
          Blade: OO,
          Guard: DO,
          Handle: MO
        } = this.selected;
        return null === OO || null === DO || null === MO ? null : {
          blade: OO,
          guard: DO,
          handle: MO
        }
      }
      keepSelectionOwned(OO) {
        for (const MO of lM.n) {
          var DO;
          const TO = this.selected[MO];
          if (null !== TO && (null !== (DO = this.owned[(0, lM.u)(TO, MO)]) && void 0 !== DO ? DO : 0) > 0) continue;
          if (!OO) {
            this.selected[MO] = null;
            continue
          }
          const SO = [...lM.i].reverse().find((OO => {
            var DO;
            return (null !== (DO = this.owned[(0, lM.u)(OO, MO)]) && void 0 !== DO ? DO : 0) > 0
          }));
          this.selected[MO] = null !== SO && void 0 !== SO ? SO : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const DT = "skyblockSmugglerView",
      MT = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class TT extends aO {
      constructor(OO, DO, MO, SO, HO) {
        super(OO, MO, SO), this.translate = DO, this.requestBuy = HO, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = OO => OO, this.onBought = null, this.buy = OO => {
          const DO = this.deals[OO];
          void 0 !== DO && !this.awaitingReply && this.open && !this.soldOut.has(OO) && this.canAfford(DO) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), TO.d), this.emit(), this.requestBuy(this.day, OO))
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        if (this.received = !0, this.day = OO.smugglerDay, this.deals = OO.smugglerDeals, this.rivets = OO.smugglerRivetsOwned, this.crests = OO.smugglerCrestsOwned, this.soldOut = new Set(OO.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + OO.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === OO.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = OO.smugglerBoughtSlot, null !== OO.smugglerBoughtSlot) {
          var DO, MO;
          const TO = this.deals[OO.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === TO ? "" : this.dealName(TO),
              amount: String(null !== (DO = null === TO || void 0 === TO ? void 0 : TO.smugglerDealAmount) && void 0 !== DO ? DO : 0)
            }
          }, this.boughtCount++, null === (MO = this.onBought) || void 0 === MO || MO.call(this)
        } else null !== OO.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: OO.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(OO, DO, MO) {
        this.translate = OO, void 0 !== MO && (this.itemName = MO), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(OO) {
        if (null !== OO.smugglerDealUniqueName) return OO.smugglerDealUniqueName;
        const DO = MT[OO.smugglerDealItem];
        return void 0 === DO ? this.itemName(OO.smugglerDealItem) : this.translate(DO)
      }
      canAfford(OO) {
        return OO.smugglerDealRivets <= this.rivets && OO.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((OO, DO) => ({
            slot: DO,
            itemName: OO.smugglerDealItem,
            displayName: this.dealName(OO),
            enchantmentTier: OO.smugglerDealEnchantmentTier,
            amount: OO.smugglerDealAmount,
            rivets: OO.smugglerDealRivets,
            crests: OO.smugglerDealCrests,
            soldOut: this.soldOut.has(DO),
            justBought: this.boughtSlot === DO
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
    const ST = "skyblockPassageView",
      HT = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function IT(OO, DO) {
      return OO(HT[DO])
    }

    function uT(OO, DO, MO, TO) {
      const SO = Math.ceil((MO - TO) / 864e5),
        HO = IT(OO, DO);
      return SO > 1 ? OO("skyblockGame:passageNextDays", {
        phase: HO,
        days: String(SO)
      }) : OO("skyblockGame:passageNextSoon", {
        phase: HO
      })
    }
    class kT extends aO {
      constructor(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(OO, MO, TO), this.translate = DO, this.now = SO, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = OO => OO, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        this.message = OO, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(OO, DO, MO) {
        this.translate = OO, void 0 !== MO && (this.itemName = MO), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(OO) {
        return {
          itemName: OO.passageFish,
          displayName: this.itemName(OO.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(OO.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const OO = this.message;
        return null === OO ? {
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
          phase: OO.passagePhase,
          phaseName: IT(this.translate, OO.passagePhase),
          visitors: OO.passageVisitors.map((OO => this.describe(OO))),
          resting: this.describe(OO.passageResting),
          nextPhase: OO.passageNextPhase,
          next: uT(this.translate, OO.passageNextPhase, OO.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const aT = "skyblockKeepersChairView";
    class QT extends aO {
      constructor(OO, DO, MO, SO, HO) {
        let IO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(OO, MO, SO), this.translate = DO, this.requestAim = HO, this.now = IO, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = OO => OO, this.aim = OO => {
          !this.awaitingReply && this.open && this.atChair && OO !== this.favoured && (null === OO || this.islands.some((DO => DO.keepersChairIslandId === OO && DO.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), TO.d), this.emit(), this.requestAim(OO))
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        var DO, MO;
        this.received = !0;
        const TO = this.favoured,
          SO = this.atChair;
        var HO;
        return this.islands = OO.keepersChairIslands, this.favoured = OO.keepersChairFavoured, this.passage = null !== (DO = OO.keepersChairPassage) && void 0 !== DO ? DO : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (MO = OO.keepersChairAtChair) || void 0 === MO || MO, "place" === OO.keepersChairMessageKind ? (!SO && this.atChair && "refused" === (null === (HO = this.status) || void 0 === HO ? void 0 : HO.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === OO.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== OO.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: OO.keepersChairRefusalKey,
          island: null
        } : this.favoured !== TO && (this.status = null === this.favoured ? {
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
      receivePassage(OO) {
        this.received && (this.passage = OO, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(OO, DO, MO) {
        this.translate = OO, void 0 !== MO && (this.itemName = MO), this.emit()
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
      islandName(OO) {
        const DO = this.islands.find((DO => DO.keepersChairIslandId === OO));
        return void 0 === DO ? OO : this.translate(DO.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const OO = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          DO = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((OO => {
            const DO = OO.keepersChairFeaturedFish;
            return {
              id: OO.keepersChairIslandId,
              name: this.translate(OO.keepersChairIslandNameKey),
              relit: OO.keepersChairIslandRelit,
              featuredFish: null === DO ? null : {
                itemName: DO,
                displayName: this.itemName(DO)
              },
              favoured: OO.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === OO ? null : {
            tone: OO.tone,
            text: this.translate(OO.key, null === OO.island ? void 0 : {
              island: this.islandName(OO.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === DO ? null : {
            phase: DO.keepersChairPassagePhase,
            phaseName: IT(this.translate, DO.keepersChairPassagePhase),
            nextPhase: DO.keepersChairPassageNextPhase,
            next: uT(this.translate, DO.keepersChairPassageNextPhase, DO.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const LT = "skyblockReachLogView",
      gT = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      zT = "Caught Fish",
      ET = [1, 2, 4];

    function PT(OO, DO) {
      return OO.map((OO => ({
        ...OO,
        reachLogPageFish: OO.reachLogPageFish.map((OO => ({
          ...OO,
          reachLogFishFresh: DO(OO)
        })))
      })))
    }
    class xT extends aO {
      constructor(OO, DO, MO, SO, HO) {
        super(OO, MO, SO), this.translate = DO, this.requestOpen = HO, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = OO => OO, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), TO.d), this.emit(), this.requestOpen()))
        }, this.selectPage = OO => {
          this.pages.some((DO => DO.reachLogIslandId === OO)) && (this.selected = OO, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        if (this.received = !0, "status" === OO.reachLogMessageKind) return !0 === OO.reachLogNews && this.markNews(), this.serverFresh = OO.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const DO = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== OO.reachLogMessageKind)
          if (this.pageViews = null, this.pages = PT(OO.reachLogPages, (OO => OO.reachLogFishFresh || this.heldFresh.has(OO.reachLogFishItem))), this.letGoShown = OO.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, DO) this.showPages();
          else {
            for (const OO of this.pages)
              for (const DO of OO.reachLogPageFish) DO.reachLogFishFresh && this.heldFresh.add(DO.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(OO, DO, MO) {
        this.translate = OO, this.pageViews = null, void 0 !== MO && (this.itemName = MO), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = PT(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var OO, DO, MO, TO;
        const SO = this.pages.find((OO => OO.reachLogPageFish.some((OO => OO.reachLogFishFresh))));
        if (void 0 !== SO) return SO.reachLogIslandId;
        if (null !== this.selected && this.pages.some((OO => OO.reachLogIslandId === this.selected))) return this.selected;
        return null !== (OO = null !== (DO = null === (MO = this.pages.filter((OO => OO.reachLogIslandAwake)).at(-1)) || void 0 === MO ? void 0 : MO.reachLogIslandId) && void 0 !== DO ? DO : null === (TO = this.pages[0]) || void 0 === TO ? void 0 : TO.reachLogIslandId) && void 0 !== OO ? OO : null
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
        return this.pages.map((OO => {
          var DO;
          return {
            id: OO.reachLogIslandId,
            name: this.translate(OO.reachLogIslandNameKey),
            awake: OO.reachLogIslandAwake,
            gold: OO.reachLogPageGold,
            caught: OO.reachLogPageFish.filter((OO => OO.reachLogFishCaught && !OO.reachLogFishVisitor)).length,
            total: OO.reachLogPageFish.filter((OO => !OO.reachLogFishVisitor)).length,
            fish: OO.reachLogPageFish.map((OO => {
              const DO = OO.reachLogFishBestKg;
              return {
                itemName: OO.reachLogFishItem,
                name: OO.reachLogFishCaught ? this.itemName(OO.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: OO.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / OO.reachLogFishChance))
                }),
                best: OO.reachLogFishCaught ? null === DO ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: DO.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: OO.reachLogFishMarks,
                ribbons: ET.map((DO => 0 !== (OO.reachLogFishRibbons & DO))),
                glimmer: 0 !== (8 & OO.reachLogFishRibbons),
                halo: 0 !== (32 & OO.reachLogFishRibbons),
                fresh: OO.reachLogFishFresh,
                visitor: OO.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (DO = OO.reachLogPageReturner) && void 0 !== DO ? DO : null)
          }
        }))
      }
      buildReturner(OO) {
        return null === OO ? null : {
          itemName: OO.reachLogReturnerFishItem,
          line: this.translate(OO.reachLogReturnerLineKey, {
            name: this.translate(OO.reachLogReturnerNameKey),
            trinket: this.translate(OO.reachLogReturnerTrinketKey)
          }),
          back: OO.reachLogReturnerBack
        }
      }
      receivePassagePhase(OO) {
        null !== this.passagePhase && this.passagePhase !== OO && (this.pagesCurrent = !1), this.passagePhase = OO
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const XT = "skyblockLampLightView";
    class pT {
      constructor(OO, DO, MO) {
        this.kL = OO, this.translate = DO, this.requestCommand = MO, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Vg = !1, this.getSnapshot = () => this.snapshot, this.setRelease = OO => {
          OO ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = OO => {
          this.send("buy", OO)
        }, this.socket = OO => {
          this.send("socket", null !== OO && void 0 !== OO ? OO : fO)
        }, this.wearTint = OO => {
          this.send("tint", null !== OO && void 0 !== OO ? OO : fO)
        }, this.setSituation = OO => {
          this.situation = OO, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        if (this.message = OO, null !== OO.lampLightShop && (this.shop = OO.lampLightShop), "open" === OO.lampLightKind && (this.refusalKey = null), "reply" === OO.lampLightKind) {
          var DO, MO;
          const HO = OO.lampLightReplyTag,
            IO = null !== HO && HO === (null === (DO = this.pendingOff) || void 0 === DO ? void 0 : DO.tag);
          var TO, SO;
          if (IO ? this.settleOff() : null !== HO && HO === (null === (MO = this.pending) || void 0 === MO ? void 0 : MO.tag) && this.settleReply(), this.refusalKey = OO.lampLightRefusalKey, null !== OO.lampLightBought && !IO) this.sparkle = {
            id: OO.lampLightBought,
            count: (null !== (TO = null === (SO = this.sparkle) || void 0 === SO ? void 0 : SO.count) && void 0 !== TO ? TO : 0) + 1
          }
        }
        OO.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === OO.lampLightKind && (this.lastGained = OO.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(OO) {
        OO !== this.atChair && (this.atChair = OO, OO && (this.refusalKey = null), this.emit())
      }
      setTranslator(OO, DO) {
        this.translate = OO, this.locale = null !== DO && void 0 !== DO ? DO : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Vg = !0
      }
      send(OO, DO) {
        var MO;
        null === this.pending && "ready" === (null === (MO = this.message) || void 0 === MO ? void 0 : MO.lampLightStatus) && this.atChair && (this.pending = this.request(OO, DO, (() => {
          this.pending = null
        })), this.emit())
      }
      request(OO, DO, MO) {
        const SO = ++this.lastTag,
          HO = setTimeout((() => {
            MO(), this.emit()
          }), TO.d);
        return this.requestCommand({
          lampLightVerb: OO,
          lampLightChoice: DO,
          lampLightCommandTag: SO
        }), {
          tag: SO,
          timeout: HO
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Vg || (this.snapshot = this.buildSnapshot(), this.kL(this.snapshot))
      }
      formatLight(OO) {
        return Math.floor(OO).toLocaleString(this.locale)
      }
      formatPercent(OO) {
        const DO = 100 * OO;
        return DO >= 10 ? Math.round(DO).toLocaleString(this.locale) : DO.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(OO, DO) {
        if ("bite" === OO) return this.translate("skyblockGame:lampLightBite", {
          seconds: (DO.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === OO) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(DO.lampLightRareChance)
        });
        if ("notice" === OO) return null === DO.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(DO.lampLightNoticeChance)
        });
        const MO = "meter" === OO ? DO.lampLightMeterCatches : DO.lampLightBloomCatches;
        return null === MO ? null : this.translate("meter" === OO ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(MO))
        })
      }
      oddsLines(OO, DO) {
        const MO = (OO, DO) => {
            var MO;
            return null !== (MO = {
              bite: DO.lampLightBiteMs,
              rare: DO.lampLightRareChance,
              meter: DO.lampLightMeterCatches,
              bloom: DO.lampLightBloomCatches,
              notice: DO.lampLightNoticeChance
            } [OO]) && void 0 !== MO ? MO : 0
          },
          TO = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          SO = [];
        for (const HO of ["bite", "rare", "meter", "bloom", "notice"]) {
          const IO = this.formatOdds(HO, OO),
            uO = this.formatOdds(HO, DO);
          if (null === IO || null === uO || "bite" !== HO && "rare" !== HO && IO === uO) continue;
          const kO = MO(HO, DO) - MO(HO, OO),
            aO = TO[HO] ? kO < 0 : kO > 0;
          SO.push({
            label: HO,
            before: IO,
            after: uO,
            tone: IO === uO ? "same" : aO ? "better" : "worse"
          })
        }
        return SO
      }
      charmView(OO, DO, MO) {
        const TO = OO.lampLightCharmId.charAt(0).toUpperCase() + OO.lampLightCharmId.slice(1),
          SO = "bloom" === this.situation;
        return {
          id: OO.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${TO}`),
          effect: this.translate(`skyblockGame:lampLightCharm${TO}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(OO.lampLightCharmCost)
          }),
          owned: OO.lampLightCharmOwned,
          affordable: MO >= OO.lampLightCharmCost,
          socketed: DO.lampLightSocketed === OO.lampLightCharmId,
          lines: this.oddsLines(SO ? DO.lampLightBareBloom : DO.lampLightBareOpen, SO ? OO.lampLightCharmBloom : OO.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var OO, DO, MO, TO;
        const SO = this.message,
          HO = "ready" === (null === SO || void 0 === SO ? void 0 : SO.lampLightStatus) ? this.shop : null,
          IO = null !== (OO = null === SO || void 0 === SO ? void 0 : SO.lampLightBalance) && void 0 !== OO ? OO : 0,
          uO = this.atChair,
          kO = "loading" === (null === SO || void 0 === SO ? void 0 : SO.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === SO || void 0 === SO ? void 0 : SO.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          aO = "ready" !== (null === SO || void 0 === SO ? void 0 : SO.lampLightStatus) || uO ? null !== (DO = this.refusalKey) && void 0 !== DO ? DO : kO : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== SO && "locked" !== SO.lampLightStatus,
          status: null !== (MO = null === SO || void 0 === SO ? void 0 : SO.lampLightStatus) && void 0 !== MO ? MO : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(IO)
          }),
          releasing: null !== (TO = null === SO || void 0 === SO ? void 0 : SO.lampLightReleasing) && void 0 !== TO && TO,
          gained: null === SO || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === SO || void 0 === SO ? void 0 : SO.lampLightStatus) && uO && null === this.pending,
          situation: this.situation,
          shop: null === HO ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: HO.lampLightOddsRod,
              island: this.translate(HO.lampLightIslandNameKey)
            }),
            heldRod: null !== HO.lampLightHeldRod,
            charms: HO.lampLightCharms.map((OO => this.charmView(OO, HO, IO))),
            tints: HO.lampLightTints.map((OO => {
              const DO = OO.lampLightTintId,
                [MO, TO, SO] = OO.lampLightTintColour;
              return {
                id: DO,
                name: this.translate(`skyblockGame:lampLightTint${DO.charAt(0).toUpperCase()}${DO.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(OO.lampLightTintCost)
                }),
                owned: OO.lampLightTintOwned,
                affordable: IO >= OO.lampLightTintCost,
                wearing: HO.lampLightTint === DO,
                colour: `rgb(${MO}, ${TO}, ${SO})`
              }
            })),
            wearingIslandColours: null === HO.lampLightTint
          },
          notice: null === aO ? null : this.translate(aO),
          sparkle: this.sparkle
        }
      }
    }
    const wT = "skyblockMagmawardView";
    class CT {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.kL = OO, this.now = DO, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = cO.map((() => 0)), this.wornAt = cO.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      iL(OO) {
        var DO, MO;
        const TO = cO.map(((DO, MO) => !0 === OO.magmawardPiecesWorn[MO]));
        if (!TO.includes(!0)) return this.snapshot = null, void this.kL(null);
        const SO = this.now(),
          HO = this.snapshot;
        null === HO && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const IO = OO.magmawardFuelCarried,
          uO = !TO.includes(!1);
        let kO = null !== (DO = null === HO || void 0 === HO ? void 0 : HO.pulse) && void 0 !== DO ? DO : null,
          aO = null !== (MO = null === HO || void 0 === HO ? void 0 : HO.flare) && void 0 !== MO ? MO : null;
        OO.magmawardFuelBurned ? (kO = "burn", aO = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = SO, this.flareAt = SO) : null !== HO && IO > HO.fuel && (kO = "gain", this.pulseToken++, this.pulseAt = SO), uO && null !== HO && !HO.fullSet && (aO = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = SO, this.setLitAt = SO);
        const QO = cO.map(((OO, DO) => (TO[DO] && null !== HO && !HO.pieces[DO].worn && (this.wornTokens[DO]++, this.wornAt[DO] = SO), {
          itemName: OO,
          worn: TO[DO],
          wornToken: this.wornTokens[DO],
          justWorn: TO[DO] && this.isPlaying(this.wornAt[DO], SO)
        })));
        this.snapshot = {
          pieces: QO,
          wornCount: TO.filter(Boolean).length,
          fullSet: uO,
          fuel: IO,
          fuelState: IO <= 0 ? "empty" : IO <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, SO) ? kO : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, SO) ? aO : null,
          flareToken: this.flareToken,
          setLit: uO && this.isPlaying(this.setLitAt, SO),
          setLitToken: this.setLitToken
        }, this.kL(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.kL(null)
      }
      isPlaying(OO, DO) {
        return DO - OO < 1200
      }
    }
    const ZT = "skyblockGlowtideView";
    class KT {
      constructor(OO) {
        this.kL = OO, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = OO => {
          this.arrow = OO, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      iL(OO) {
        this.bloom = OO.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.kL(null))
      }
      afterRender(OO, DO) {
        const MO = this.bloom;
        if (null === MO || null === OO) return;
        const TO = MO.glowtideBloomX - OO[0],
          SO = MO.glowtideBloomZ - OO[2],
          HO = Math.hypot(TO, SO),
          IO = this.snapshot,
          uO = null !== IO && void 0 !== IO && IO.inRange ? 1 : 0,
          kO = HO <= 12.5 + uO && OO[1] - MO.glowtideBloomY <= 10 + uO;
        !kO || null !== IO && void 0 !== IO && IO.inRange || this.inRangeToken++;
        const aO = {
          colour: MO.glowtideBloomColour,
          inRange: kO,
          distance: Math.round(HO),
          inRangeToken: this.inRangeToken
        };
        (null === IO || aO.colour !== IO.colour || aO.inRange !== IO.inRange || !kO && aO.distance !== IO.distance) && (this.snapshot = aO, this.kL(aO));
        const QO = gO.e.computeShortestRotation(DO, (0, gO.Jb)([TO, 0, SO]));
        null === this.arrow || Math.abs(QO - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${QO}rad)`, this.arrowTurn = QO)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.kL(null)
      }
    }
    const UT = "skyblockGlowMeterView";
    class sT {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.kL = OO, this.now = DO, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      iL(OO) {
        const DO = this.now(),
          {
            glowMeterFill: MO,
            glowMeterCapacity: TO
          } = OO,
          SO = MO >= TO,
          HO = this.snapshot;
        null !== HO && (SO && !HO.full && (this.fullToken++, this.fullAt = DO), HO.full && !SO ? (this.burstToken++, this.burstAt = DO) : MO > HO.fill && (this.gainToken++, this.gainAt = DO)), this.snapshot = {
          fill: MO,
          capacity: TO,
          ratio: Math.min(1, Math.max(0, MO / TO)),
          full: SO,
          rares: OO.glowMeterRares,
          ready: SO && this.isPlaying(this.fullAt, DO),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, DO),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, DO),
          gainToken: this.gainToken
        }, this.kL(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.kL(null)
      }
      isPlaying(OO, DO) {
        return DO - OO < 2e3
      }
    }
    const AT = "skyblockHushWaitView";
    class RT {
      constructor(OO) {
        this.kL = OO, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      iL(OO) {
        let {
          hushWaitMs: DO,
          hushWaitTotalMs: MO,
          hushWaitLines: TO
        } = OO;
        if (this.clearTimers(), this.token++, 0 === TO.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (DO <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: TO[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const SO = Math.max(null !== MO && void 0 !== MO ? MO : DO, DO),
          HO = SO - DO,
          IO = OO => SO * OO / TO.length,
          uO = OO => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: SO,
              elapsedMs: HO,
              line: TO[OO],
              lineIndex: OO
            })
          };
        let kO = 0;
        for (; kO + 1 < TO.length && IO(kO + 1) <= HO;) kO++;
        uO(kO);
        for (let aO = kO + 1; aO < TO.length; aO++) this.later(IO(aO) - HO, (() => {
          uO(aO)
        }));
        this.later(DO, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(OO) {
        this.snapshot = OO, this.kL(OO)
      }
      later(OO, DO) {
        this.timers.push(setTimeout(DO, OO))
      }
      clearTimers() {
        for (const OO of this.timers) clearTimeout(OO);
        this.timers = []
      }
    }
    const jT = "skyblockTideChartsView",
      eT = 36e5,
      yT = 864e5;

    function iT(OO, DO, MO) {
      const [TO, SO, HO, IO] = OO.tideChartArea, uO = Math.floor(DO), kO = Math.floor(MO);
      return uO >= TO && uO <= HO && kO >= SO && kO <= IO
    }

    function YT(OO, DO, MO) {
      const [TO, SO, HO, IO] = OO.tideChartWater;
      return function(OO, DO, MO, TO, SO, HO) {
        const IO = 4 - JO(Math.floor(SO) - (OO - MO), MO);
        return 5 * JO(Math.floor(HO) - (DO - TO), TO) + IO
      }(TO, SO, HO, IO, DO, MO)
    }

    function WT(OO, DO, MO) {
      const TO = OO.tideCharts;
      for (let SO = 0; SO < TO.length; SO++)
        if (iT(TO[SO], DO, MO)) return TO[SO];
      return null
    }

    function fT(OO, DO, MO) {
      const TO = Math.max(0, DO - MO);
      return TO > yT ? OO("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(TO / yT))
      }) : TO > eT ? OO("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(TO / eT))
      }) : OO("skyblockGame:tideChartsTurnSoon")
    }
    class NT extends aO {
      constructor(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(OO, MO, TO), this.translate = DO, this.now = SO, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.bg = OO => {
          this.picked = OO, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        const DO = this.message;
        if (null !== DO)
          for (const TO of OO.tideCharts) {
            var MO;
            const OO = DO.tideCharts.find((OO => OO.tideChartIsland === TO.tideChartIsland)),
              SO = TO.tideChartLit & ~(null !== (MO = null === OO || void 0 === OO ? void 0 : OO.tideChartLit) && void 0 !== MO ? MO : 0);
            void 0 !== OO && 0 !== SO && (this.pulse = {
              island: TO.tideChartIsland,
              cells: SO,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = OO, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(OO, DO) {
        var MO;
        const TO = null === this.message || Number.isNaN(OO) ? null : WT(this.message, OO, DO),
          SO = null !== (MO = null === TO || void 0 === TO ? void 0 : TO.tideChartIsland) && void 0 !== MO ? MO : null,
          HO = null === TO ? -1 : function(OO, DO, MO) {
            const [TO, SO, HO, IO] = OO.tideChartWater;
            return function(OO, DO, MO, TO, SO, HO, IO) {
              return ((SO - OO) / (MO + IO)) ** 2 + ((HO - DO) / (TO + IO)) ** 2 <= 1
            }(TO, SO, HO, IO, DO, MO, 2) ? YT(OO, DO, MO) : -1
          }(TO, OO, DO);
        return (SO !== this.hereIsland || HO !== this.hereCell) && (this.hereIsland = SO, this.hereCell = HO, null !== SO && (this.lastIsland = SO), !0)
      }
      afterRender(OO) {
        if (null === this.message) return;
        this.lastX = null === OO ? Number.NaN : OO[0], this.lastZ = null === OO ? Number.NaN : OO[2];
        const DO = this.locate(this.lastX, this.lastZ),
          MO = this.expirePulses();
        (DO || MO || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const OO = this.now();
        return !(!this.open || OO - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = OO, fT(this.translate, this.message.tideChartTurnsInMs, OO - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(OO, DO) {
        const MO = null === this.message ? null : WT(this.message, OO, DO);
        if (null === MO) return;
        const TO = YT(MO, OO, DO);
        0 === (MO.tideChartPreBlank & 1 << TO) && (this.cast = {
          island: MO.tideChartIsland,
          cell: TO,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const OO = this.now();
        let DO = !1;
        return 0 !== this.pulse.cells && OO - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, DO = !0), null !== this.cast && OO - this.cast.atMs >= 1500 && (this.cast = null, DO = !0), DO
      }
      setTranslator(OO) {
        this.translate = OO, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(OO, DO) {
        var MO;
        return null !== (MO = OO.tideCharts.find((OO => OO.tideChartIsland === DO))) && void 0 !== MO ? MO : null
      }
      describe(OO) {
        var DO, MO, TO;
        const SO = OO.tideChartIsland,
          HO = [];
        for (let zO = 0; zO < 25; zO++) {
          const DO = 1 << zO;
          0 !== (OO.tideChartLit & DO) ? HO.push("lit") : 0 !== (OO.tideChartClear & DO) ? HO.push("clear") : 0 !== (OO.tideChartPreBlank & DO) ? HO.push("shore") : HO.push("water")
        }
        const IO = function(OO) {
            let DO = 0;
            for (let MO = OO >>> 0; 0 !== MO; MO &= MO - 1) DO++;
            return DO
          }(OO.tideChartLit),
          uO = OO.tideChartInkCount,
          kO = this.translate(OO.tideChartIslandNameKey),
          aO = this.translate("skyblockGame:tideChartsLit", {
            lit: String(IO),
            ink: String(uO)
          }),
          QO = null === OO.tideChartPictureNameKey ? null : this.translate(OO.tideChartPictureNameKey),
          LO = this.hereIsland === SO && -1 !== this.hereCell ? this.hereCell : null,
          gO = [`${kO}: ${aO}.`];
        if (null !== QO && gO.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: QO
          })), null !== LO) {
          const OO = Math.floor(LO / 5) + 1,
            DO = LO % 5 + 1;
          gO.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(OO),
            column: String(DO)
          }))
        }
        return {
          island: SO,
          islandName: kO,
          cells: HO,
          hereCell: LO,
          lit: IO,
          ink: uO,
          litText: aO,
          pictureName: QO,
          gridLabel: gO.join(" "),
          pulseCells: this.pulse.island === SO ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (DO = this.cast) || void 0 === DO ? void 0 : DO.island) === SO ? this.cast.cell : null,
          castToken: null !== (MO = null === (TO = this.cast) || void 0 === TO ? void 0 : TO.token) && void 0 !== MO ? MO : 0
        }
      }
      buildSnapshot() {
        var OO, DO, MO;
        const TO = this.message;
        if (null === TO || 0 === TO.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const SO = this.findChart(TO, this.hereIsland),
          HO = null !== (OO = null !== (DO = null !== (MO = this.findChart(TO, this.open ? this.picked : null)) && void 0 !== MO ? MO : SO) && void 0 !== DO ? DO : this.findChart(TO, this.lastIsland)) && void 0 !== OO ? OO : TO.tideCharts[0],
          IO = null === SO ? null : this.describe(SO);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: IO,
          card: HO === SO ? IO : this.describe(HO),
          turnsText: fT(this.translate, TO.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(TO.tideChartBookCount)
          }),
          tabs: TO.tideCharts.map((OO => ({
            island: OO.tideChartIsland,
            name: this.translate(OO.tideChartIslandNameKey),
            selected: OO.tideChartIsland === HO.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const lT = "skyblockRegularsView",
      dT = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      qT = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function hT(OO, DO) {
      return "given" === OO ? DO.given : "owed" === OO ? DO.owed : DO.goal
    }
    class rT extends aO {
      constructor(OO, DO, MO, TO) {
        super(OO, MO, TO), this.translate = DO, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = OO => OO, this.openIsland = OO => {
          this.selected = OO, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = OO => {
          this.selected = OO, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        this.message = OO, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const OO = this.openedFromReachLog;
        return this.openedFromReachLog = !1, OO
      }
      setTranslator(OO, DO, MO) {
        this.translate = OO, void 0 !== MO && (this.itemName = MO), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(OO, DO, MO) {
        return {
          text: this.translate(hT(OO, DO), MO),
          given: "given" === OO
        }
      }
      describeRegular(OO, DO) {
        const MO = this.translate,
          TO = null !== OO.regularKg,
          SO = OO.regularMeetings,
          HO = TO ? 0 === SO ? MO("skyblockGame:regularsNotMet") : 1 === SO ? MO("skyblockGame:regularsMeetingsOne") : MO("skyblockGame:regularsMeetings", {
            count: SO
          }) : "";
        return {
          id: OO.regularId,
          name: MO(OO.regularNameKey),
          line: MO(OO.regularLineKey),
          itemName: OO.regularFishItem,
          fishName: this.itemName(OO.regularFishItem),
          tagged: TO,
          size: null === OO.regularKg ? MO("skyblockGame:regularsNotTagged") : MO("skyblockGame:regularsSize", {
            kg: OO.regularKg.toFixed(1)
          }),
          meetings: HO,
          chance: MO("skyblockGame:regularsChance", {
            count: OO.regularOneInCasts
          }),
          resting: OO.regularRestingToday,
          gifts: [{
            text: MO("skyblockGame:regularsGiftFlare"),
            given: SO >= 3
          }, this.describeGift(OO.regularTintGift, dT, {
            tint: MO(OO.regularTintNameKey)
          })],
          history: [...OO.regularHistory].reverse().map((OO => {
            const TO = OO.regularMeetingKg.toFixed(1),
              SO = DO - OO.regularMeetingDay;
            return SO <= 0 ? MO("skyblockGame:regularsToday", {
              kg: TO
            }) : MO("skyblockGame:regularsDaysAgo", {
              days: SO,
              kg: TO
            })
          }))
        }
      }
      describeIsland(OO, DO) {
        return {
          id: OO.regularsIslandId,
          name: this.translate(OO.regularsIslandNameKey),
          charm: this.describeGift(OO.regularsCharmGift, qT, {
            charm: this.translate(OO.regularsCharmNameKey)
          }),
          regulars: OO.regularsList.map((OO => this.describeRegular(OO, DO)))
        }
      }
      buildSnapshot() {
        var OO, DO, MO, TO;
        const SO = this.message;
        if (null === SO) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const HO = SO.regularsIslands.map((OO => this.describeIsland(OO, SO.regularsToday))),
          IO = null !== (OO = null !== (DO = null === (MO = HO.find((OO => OO.id === this.selected))) || void 0 === MO ? void 0 : MO.id) && void 0 !== DO ? DO : null === (TO = HO[0]) || void 0 === TO ? void 0 : TO.id) && void 0 !== OO ? OO : "";
        return {
          enabled: !0,
          open: this.open,
          selected: IO,
          islands: HO
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const cT = "skyblockHiddenWatersView";
    class JT {
      constructor(OO) {
        this.kL = OO, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      iL(OO) {
        this.snapshot = function(OO) {
          const [DO, MO] = OO.hiddenWatersMapSize, TO = (OO, TO) => ({
            left: 1 - OO / DO,
            top: TO / MO
          }), SO = new Map;
          for (const [IO, uO] of OO.hiddenWatersGlimpses) {
            var HO;
            const OO = null !== (HO = SO.get(IO)) && void 0 !== HO ? HO : [];
            OO.push(uO), SO.set(IO, OO)
          }
          return {
            found: OO.hiddenWatersFound,
            total: OO.hiddenWatersTotal,
            aspect: MO / DO,
            pins: OO.hiddenWatersPins.map((OO => {
              let [DO, MO] = OO;
              return TO(DO, MO)
            })),
            islands: OO.hiddenWatersIslands.map((OO => {
              let [SO, HO, IO, uO] = OO;
              const {
                left: kO,
                top: aO
              } = TO(IO + 1, HO);
              return {
                left: kO,
                top: aO,
                width: (IO + 1 - SO) / DO,
                height: (uO + 1 - HO) / MO
              }
            })),
            glimpses: SO
          }
        }(OO), this.kL(this.snapshot)
      }
    }
    const BT = "skyblockDialogueView";
    class mT extends aO {
      constructor(OO, DO, MO, TO, SO) {
        super(OO, MO, TO), this.translate = DO, this.requestDialogue = SO, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = OO => {
          this.selection = {
            kind: "quest",
            questId: OO
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = OO => {
          this.selection = {
            kind: "character",
            npcId: OO
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      iL(OO) {
        this.received = !0, this.scripts = OO.questDialogueScripts, this.speakers = new Map(OO.questDialogueSpeakers.map((OO => [OO.dialogueSpeakerId, OO]))), this.emit()
      }
      setTranslator(OO) {
        this.translate = OO, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var OO;
        const DO = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...DO,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const MO = this.selection;
        if ("quest" === MO.kind) {
          const OO = this.scripts.find((OO => OO.dialogueQuestId === MO.questId));
          return {
            ...DO,
            characters: [],
            questFocus: MO.questId,
            conversations: OO ? [this.conversation(OO)] : []
          }
        }
        const TO = [];
        for (let HO = this.scripts.length - 1; HO >= 0; HO--) {
          const OO = this.scripts[HO].dialogueLines;
          for (let DO = OO.length - 1; DO >= 0; DO--) TO.includes(OO[DO].dialogueSpeakerId) || TO.push(OO[DO].dialogueSpeakerId)
        }
        const SO = null !== MO.npcId && TO.includes(MO.npcId) ? MO.npcId : null !== (OO = TO[0]) && void 0 !== OO ? OO : null;
        return {
          ...DO,
          characters: TO.map((OO => {
            var DO, MO;
            return {
              id: OO,
              styling: null !== (DO = null === (MO = this.speakers.get(OO)) || void 0 === MO ? void 0 : MO.dialogueSpeakerStyling) && void 0 !== DO ? DO : OO,
              selected: OO === SO
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((OO => OO.dialogueLines.some((OO => OO.dialogueSpeakerId === SO)))).map((OO => this.conversation(OO))).reverse()
        }
      }
      conversation(OO) {
        let DO = null;
        return {
          questId: OO.dialogueQuestId,
          questName: this.translate(OO.dialogueQuestNameKey),
          completed: OO.dialogueQuestCompleted,
          lines: OO.dialogueLines.map(((OO, MO) => {
            var TO;
            const SO = OO.dialogueSpeakerId === DO || null === (TO = this.speakers.get(OO.dialogueSpeakerId)) || void 0 === TO ? void 0 : TO.dialogueSpeakerStyling;
            return DO = OO.dialogueSpeakerId, {
              key: MO,
              display: {
                line: {
                  translationKey: OO.dialogueLineKey,
                  params: this.params(OO.dialogueLineParams)
                },
                speakerName: SO,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(OO) {
        if (void 0 !== OO) return Object.fromEntries(Object.entries(OO).map((OO => {
          let [DO, MO] = OO;
          return [DO, "string" === typeof MO ? MO : this.translate(MO.translationKey)]
        })))
      }
    }
    var FT = MO(654),
      tT = MO(1552),
      oT = MO(96);
    const vT = "skyblockAutographsView";

    function VT(OO) {
      const DO = FT.n[OO];
      return {
        label: DO.chatTag.map((OO => OO.str)).join(""),
        icon: DO.icon,
        colour: DO.mainRGB
      }
    }
    class bT extends aO {
      constructor(OO) {
        let DO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = DO, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      iL(OO) {
        this.signatures = OO.autographSignatures, OO.autographOpen ? this.show() : this.emit()
      }
      setTranslator(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = DO, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var OO;
        const DO = null !== (OO = this.signatures) && void 0 !== OO ? OO : [],
          MO = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          TO = [...DO].sort(((OO, DO) => Number(null !== DO.autographRank) - Number(null !== OO.autographRank) || DO.autographSignedAtMs - OO.autographSignedAtMs)).map((OO => ({
            key: `${OO.autographSignedAtMs}|${OO.autographSignerName}`,
            name: (0, tT.c)(OO.autographSignerName, !oT.featureFlags.canSeeRealPlayerNames),
            rank: null === OO.autographRank ? null : VT(OO.autographRank),
            signedOn: MO.format(OO.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: TO,
          total: TO.length,
          rankTotal: TO.filter((OO => null !== OO.rank)).length
        }
      }
    }
    const GT = "skyblockHudView",
      nT = () => {},
      OS = {
        getItem: () => null,
        setItem: nT,
        removeItem: nT
      };
    class DS {
      constructor(OO) {
        let {
          translate: DO,
          translateWithIcons: MO,
          setMenuOpen: TO = nT,
          dismissMenu: SO = () => {
            TO(!1)
          },
          publishSkills: HO = nT,
          publishQuests: IO = nT,
          publishQuestNotification: uO = nT,
          publishDungeons: kO = nT,
          publishCollections: aO = nT,
          publishMap: QO = nT,
          publishHud: gO = nT,
          publishPortalTransit: zO = nT,
          publishDailyReward: EO = nT,
          publishMailbox: PO = nT,
          publishQuestGraph: xO = nT,
          publishForge: XO = nT,
          publishSmuggler: pO = nT,
          publishKeepersChair: wO = nT,
          publishReachLog: CO = nT,
          publishLampLight: ZO = nT,
          publishMagmaward: UO = nT,
          publishGlowtide: sO = nT,
          publishGlowMeter: AO = nT,
          publishHushWait: RO = nT,
          publishPassage: jO = nT,
          publishTideCharts: eO = nT,
          publishRegulars: yO = nT,
          publishHiddenWaters: iO = nT,
          publishDialogue: YO = nT,
          publishAutographs: WO = nT,
          isLoadingScreenUp: fO = () => !1,
          onDailyRewardCoinLanded: NO = nT,
          onDailyRewardStarted: lO = nT,
          onDailyRewardFinished: dO = nT,
          onDailyRewardItemLanded: qO = nT,
          onMailboxStarted: hO = nT,
          journeyStorage: rO = OS,
          requestTracking: cO = nT,
          requestTravel: JO = nT,
          requestDungeonEnter: BO = nT,
          requestQuestJump: mO = nT,
          requestQuestArrive: FO = nT,
          requestForge: tO = nT,
          requestSmuggle: oO = nT,
          requestKeepersChairAim: vO = nT,
          requestReachLogOpen: VO = nT,
          requestLampLight: bO = nT,
          requestDialogue: GO = nT
        } = OO;
        this.navigation = void 0, this.map = void 0, this.compass = new KO, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = OO => OO, this.close = () => {
          for (const OO of this.panels) OO.close()
        }, this.setMenuOpen = TO, this.publishHud = gO, this.portalTransit = new KM(zO, rO), this.magmaward = new CT(UO), this.glowtide = new KT(sO), this.glowMeter = new sT(AO), this.hushWait = new RT(RO), this.dailyReward = new AM(EO, (() => fO() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (OO => {
          this.quests.setNotificationsHeld(OO)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), NO, lO, dO, qO);
        const nO = OO => {
          this.panels.some((OO => OO.isOpen())) || (OO ? SO() : this.setMenuOpen(!1))
        };
        this.skills = new BD(HO, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), DO, void 0, void 0, nO), this.quests = new vD(IO, cO, DO, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, nO, uO), this.dungeons = new GD(kO, DO, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, nO, BO), this.collections = new wM(aO, DO, (() => {
          this.beforePanelOpen(this.collections)
        }), nO), this.map = new LO(QO, JO, DO, (() => {
          this.beforePanelOpen(this.map)
        }), nO), this.questGraph = new NM(xO, DO, (() => {
          this.beforePanelOpen(this.questGraph)
        }), nO, mO, FO, rO), this.forge = new OT(XO, DO, (() => {
          this.beforePanelOpen(this.forge)
        }), nO, tO), this.smuggler = new TT(pO, DO, (() => {
          this.beforePanelOpen(this.smuggler)
        }), nO, oO), this.lampLight = new pT(ZO, DO, bO), this.keepersChair = new QT(wO, DO, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (OO => {
          this.lampLight.onChairClosed(), nO(OO)
        }), vO), this.reachLog = new xT(CO, DO, (() => {
          this.beforePanelOpen(this.reachLog)
        }), nO, VO), this.passage = new kT(jO, DO, (() => {
          this.beforePanelOpen(this.passage)
        }), nO), this.tideCharts = new NT(eO, DO, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), nO), this.regulars = new rT(yO, DO, (() => {
          this.beforePanelOpen(this.regulars)
        }), (OO => {
          this.regulars.takeReturnToReachLog() && !OO && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), nO(OO)
        })), this.hiddenWaters = new JT(iO), this.dialogue = new mT(YO, DO, (() => {
          this.beforePanelOpen(this.dialogue)
        }), nO, GO), this.autographs = new bT(WO, (() => {
          this.beforePanelOpen(this.autographs)
        }), nO), this.mailbox = new yM(PO, (() => fO() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), hO), this.quests.translateWithIcons = null !== MO && void 0 !== MO ? MO : null, this.skills.onLevelUp = OO => {
          this.quests.notify(OO)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new cD(this.map, this.quests, this.compass, DO)
      }
      getHudSnapshot() {
        const OO = this.hudSnapshot,
          DO = this.dailyReward.getHeldCoins();
        return null === OO || DO <= 0 || !("hudPurseCoins" in OO) ? OO : {
          ...OO,
          hudPurseCoins: Math.max(0, OO.hudPurseCoins - DO)
        }
      }
      receiveHud(OO) {
        this.hudSnapshot = OO, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(OO) {
        this.setMenuOpen(!0);
        const DO = OO === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = OO;
        for (const MO of this.panels) MO === OO || DO && MO === this.reachLog || MO.close();
        this.openingPanel = null
      }
      setTranslator(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DO => this.resolveItemName(DO, OO);
        this.quests.translateWithIcons = null !== MO && void 0 !== MO ? MO : null, this.navigation.setTranslator(OO, DO), this.lampLight.setTranslator(OO, DO), this.mailbox.setItemName(TO);
        for (const SO of this.panels) SO.setTranslator(OO, DO, TO)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const OO of this.panels) OO.dispose()
      }
    }
    var MS = MO(1348),
      TS = MO.n(MS),
      SS = MO(13),
      HS = MO(42057),
      IS = MO(6329),
      uS = MO(2743),
      kS = MO(2558),
      aS = MO(39017),
      QS = MO(1489),
      LS = MO(1926),
      gS = MO(1386);

    function zS(OO) {
      let {
        controller: DO,
        minimap: MO,
        children: TO
      } = OO;
      const SO = (0, LS.g)(GT, DO.getHudSnapshot()),
        [HO, IO] = (0, sO.useState)(DO.skills.getSnapshot().overallLevel);
      (0, LS.f)(JD, (OO => {
        IO(OO.overallLevel)
      }));
      const uO = (0, sO.useRef)(null);
      (0, LS.f)(sM, (OO => {
        ! function(OO, DO) {
          if (null === OO || "function" !== typeof OO.animate) return;
          const MO = DO ? 1.35 : 1.15;
          OO.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${MO})`
          }, {
            transform: "scale(1)"
          }], {
            duration: DO ? 320 : 160,
            easing: "ease-out"
          }), OO.classList.toggle("Receiving", !DO), DO && (OO.classList.remove("Shine"), OO.offsetWidth, OO.classList.add("Shine"))
        }(uO.current, OO)
      }));
      const {
        t: kO
      } = (0, QS.E)(), {
        isTouchScreen: aO
      } = (0, SS.n)(["isTouchScreen"]), [QO, LO] = (0, sO.useState)(null);
      return (0, IS.r)(QO, ".SkyblockRightHud"), null !== SO || MO ? (0, gS.jsx)(HS.h, {
        placement: "topRight",
        children: (0, gS.jsxs)("div", {
          className: TS()("SkyblockRightHud", {
            TouchScreen: aO
          }),
          children: [MO, null !== SO && (0, gS.jsxs)("div", {
            ref: LO,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in SO ? (0, gS.jsx)("div", {
              className: "SkyblockHudHelp",
              children: SO.hudHelpText
            }) : (0, gS.jsxs)(gS.Fragment, {
              children: [(0, gS.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, gS.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, gS.jsx)("strong", {
                    style: {
                      color: gO.H.cyanUiText
                    },
                    children: kO(SO.hudZoneNameKey)
                  }), null !== HO && (0, gS.jsx)("span", {
                    style: {
                      color: gO.H.goldUiText
                    },
                    children: kO("skyblockGame:level", {
                      level: (0, aS.f)(HO)
                    })
                  })]
                }), (0, gS.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: uO,
                  children: [(0, gS.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, gS.jsx)(uS.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, aS.f)(SO.hudPurseCoins)]
                })]
              }), SO.hudClockText.length > 0 && (0, gS.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, gS.jsx)(kS.d, {
                  text: SO.hudClockText
                })
              })]
            }), TO, "hudZoneNameKey" in SO && (0, gS.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var ES = MO(66878);

    function PS(OO) {
      let {
        controller: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)();
      return (0, gS.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: DO.display.mountPlayer,
        title: MO("skyblockGame:mapYouAreHere"),
        children: (0, gS.jsx)(ES.d, {
          icon: "player"
        })
      })
    }
    const xS = MO(67090),
      XS = Object.fromEntries(xS.keys().map((OO => [OO.replace(/^\.\/(.*)\.png$/, "$1"), xS(OO)])));

    function pS(OO, DO) {
      var MO;
      return null !== (MO = XS[OO]) && void 0 !== MO ? MO : XS[DO]
    }

    function wS(OO) {
      let {
        imageKey: DO,
        fallbackImageKey: MO,
        geometryKey: TO,
        alt: SO,
        className: HO
      } = OO;
      const [IO, uO] = (0, sO.useState)((() => function(OO, DO) {
        return [{
          id: 0,
          imageKey: OO,
          geometryKey: DO,
          phase: "shown"
        }]
      }(DO, TO))), kO = function(OO, DO, MO) {
        const TO = OO[OO.length - 1];
        if (TO.imageKey === DO && TO.geometryKey === MO) return OO;
        const SO = {
          id: TO.id + 1,
          imageKey: DO,
          geometryKey: MO,
          phase: "entering"
        };
        return TO.geometryKey === MO ? [{
          ...TO,
          phase: "leaving"
        }, SO] : [SO]
      }(IO, DO, TO);
      return kO !== IO && uO(kO), (0, gS.jsx)(gS.Fragment, {
        children: kO.map((OO => (0, gS.jsx)("img", {
          className: TS()("SkyblockMapTerrainImage", HO, {
            Entering: "entering" === OO.phase,
            Leaving: "leaving" === OO.phase
          }),
          src: pS(OO.imageKey, MO),
          alt: "leaving" === OO.phase ? "" : SO,
          onAnimationEnd: () => {
            uO((DO => function(OO, DO) {
              return OO.flatMap((OO => OO.id !== DO ? [OO] : "leaving" === OO.phase ? [] : [{
                ...OO,
                phase: "shown"
              }]))
            }(DO, OO.id)))
          }
        }, OO.id)))
      })
    }
    var CS = MO(6974),
      ZS = MO(1940);

    function KS(OO) {
      if ("Tab" !== OO.key) return;
      const DO = Array.from(OO.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        MO = DO.indexOf(document.activeElement);
      var TO;
      if (OO.shiftKey && MO <= 0) OO.preventDefault(), null === (TO = DO.at(-1)) || void 0 === TO || TO.focus();
      else if (!OO.shiftKey && (-1 === MO || MO === DO.length - 1)) {
        var SO;
        OO.preventDefault(), null === (SO = DO[0]) || void 0 === SO || SO.focus()
      }
    }

    function US() {
      const OO = (0, sO.useRef)(null);
      return (0, sO.useCallback)((DO => {
        var MO;
        DO ? (OO.current = document.activeElement, DO.focus()) : null === (MO = OO.current) || void 0 === MO || MO.focus()
      }), [])
    }

    function sS(OO) {
      let {
        percent: DO,
        label: MO,
        levelUpToken: TO,
        colour: SO
      } = OO;
      return (0, gS.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": MO,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": DO,
        "aria-valuetext": MO,
        children: [(0, gS.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${DO/100})`
          }
        }), null !== TO && void 0 !== TO && (0, gS.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": SO
          }
        }, TO)]
      })
    }

    function AS(OO) {
      let {
        mount: DO
      } = OO;
      return (0, gS.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: DO,
        hidden: !0,
        children: (0, gS.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, gS.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, gS.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function RS(OO, DO, MO, TO) {
      (0, sO.useLayoutEffect)((() => {
        const SO = OO.current;
        if (!MO || null === DO || void 0 === DO || !DO.local || !SO) return;
        const HO = Array.from(SO.querySelectorAll(".SkyblockMapNode")),
          IO = [...DO.points, ...DO.portals],
          uO = () => {
            const OO = SO.clientWidth,
              MO = SO.clientHeight,
              uO = HO.map(((SO, HO) => {
                const uO = IO[HO];
                return {
                  id: uO.id,
                  portal: HO >= DO.points.length,
                  x: uO.position[0] * OO / 100,
                  y: uO.position[1] * MO / 100,
                  width: SO.offsetWidth / TO,
                  height: SO.offsetHeight / TO
                }
              })),
              kO = new Map(IO.map(((OO, DO) => [OO.id, HO[DO]])));
            for (const DO of function(OO, DO, MO) {
                const TO = [],
                  SO = [...OO].sort(((OO, DO) => Number(DO.portal) - Number(OO.portal) || OO.id.localeCompare(DO.id)));
                for (const HO of SO) {
                  const OO = OO => Math.max(HO.width / 2, Math.min(DO - HO.width / 2, OO)),
                    SO = OO => Math.max(HO.height / 2, Math.min(MO - HO.height / 2, OO)),
                    IO = [OO(HO.x)],
                    uO = [SO(HO.y)];
                  for (const DO of TO) IO.push(OO(DO.x - (DO.width + HO.width) / 2 - 4), OO(DO.x + (DO.width + HO.width) / 2 + 4)), uO.push(SO(DO.y - (DO.height + HO.height) / 2 - 4), SO(DO.y + (DO.height + HO.height) / 2 + 4));
                  let kO = {
                      ...HO,
                      x: IO[0],
                      y: uO[0]
                    },
                    aO = 1 / 0,
                    QO = 1 / 0;
                  for (const DO of new Set(IO))
                    for (const OO of new Set(uO)) {
                      let MO = 0;
                      for (const IO of TO) MO += Math.max(0, (HO.width + IO.width) / 2 + 4 - Math.abs(DO - IO.x)) * Math.max(0, (HO.height + IO.height) / 2 + 4 - Math.abs(OO - IO.y));
                      const SO = (DO - HO.x) ** 2 + (OO - HO.y) ** 2;
                      (MO < aO || MO === aO && SO < QO) && (kO = {
                        ...HO,
                        x: DO,
                        y: OO
                      }, aO = MO, QO = SO)
                    }
                  TO.push(kO)
                }
                return TO
              }(uO, OO, MO)) {
              const OO = kO.get(DO.id);
              OO.style.left = `${DO.x}px`, OO.style.top = `${DO.y}px`
            }
          };
        uO();
        const kO = new ResizeObserver(uO);
        kO.observe(SO);
        for (const OO of HO) kO.observe(OO);
        return () => {
          kO.disconnect()
        }
      }), [OO, DO, MO, TO])
    }
    var jS = MO(66865),
      eS = MO(66852);

    function yS(OO) {
      var DO, MO, TO, SO;
      let {
        controller: HO,
        navigation: IO
      } = OO;
      const uO = (0, LS.g)(QO, HO.getSnapshot()),
        {
          t: kO
        } = (0, QS.E)(),
        aO = US(),
        LO = uO.presentation,
        gO = (0, sO.useRef)(null),
        zO = (0, sO.useRef)(null),
        EO = Boolean(uO.open && (null === LO || void 0 === LO ? void 0 : LO.local) && LO.background),
        PO = (0, jS.b)(gO, EO, `${uO.open}|${uO.tab}|${null===LO||void 0===LO||null===(DO=LO.background)||void 0===DO?void 0:DO.geometryKey}`, null !== (MO = null === LO || void 0 === LO || null === (TO = LO.background) || void 0 === TO ? void 0 : TO.ratio) && void 0 !== MO ? MO : 2);
      if (RS(zO, LO, uO.open, PO.view.zoom), !LO || !uO.open) return null;
      const xO = LO.local ? LO.background : null,
        XO = {
          "--map-ratio": String(null !== (SO = null === xO || void 0 === xO ? void 0 : xO.ratio) && void 0 !== SO ? SO : 2),
          backgroundColor: null === xO || void 0 === xO ? void 0 : xO.colour
        },
        pO = {
          "--map-zoom": String(PO.view.zoom),
          transform: `translate(${100*PO.view.x}%, ${100*PO.view.y}%) scale(${PO.view.zoom})`
        };
      return (0, gS.jsx)(CS.b, {
        show: uO.open,
        close: HO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: aO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, gS.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, gS.jsx)("h2", {
                id: "skyblockMapTitle",
                children: kO("skyblockGame:map")
              }), LO.minimap && (0, gS.jsx)("p", {
                children: LO.minimap.caption
              })]
            }), (0, gS.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((OO => (0, gS.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": OO === uO.tab ? "true" : void 0,
                className: TS()({
                  Selected: OO === uO.tab
                }),
                "aria-pressed": OO === uO.tab,
                onClick: () => {
                  HO.selectTab(OO)
                },
                children: kO("local" === OO ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, OO)))
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              onClick: HO.dismiss
            })]
          }), (0, gS.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, gS.jsxs)("div", {
              ref: gO,
              className: TS()("SkyblockMapCanvas", {
                Local: LO.local,
                Overview: !LO.local,
                Zoomed: PO.view.zoom > 1
              }),
              style: XO,
              children: [(0, gS.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: EO ? pO : void 0,
                children: (0, gS.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: zO,
                  children: [xO && (0, gS.jsx)(wS, {
                    className: "SkyblockMapTerrain",
                    imageKey: xO.imageKey,
                    fallbackImageKey: xO.fallbackImageKey,
                    geometryKey: xO.geometryKey,
                    alt: xO.label
                  }), LO.local && (0, gS.jsx)(AS, {
                    mount: IO.display.mountMapSearchArea
                  }), !LO.local && (0, gS.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: LO.connections.map((OO => (0, gS.jsx)("line", {
                      className: TS()({
                        Explored: OO.explored
                      }),
                      x1: OO.start[0],
                      y1: OO.start[1],
                      x2: OO.end[0],
                      y2: OO.end[1]
                    }, OO.id)))
                  }), LO.points.map((OO => {
                    const DO = !LO.local && OO.thumbnail ? XS[OO.thumbnail] : void 0;
                    return (0, gS.jsxs)("div", {
                      className: TS()("SkyblockMapNode", {
                        Current: OO.current
                      }),
                      style: {
                        left: `${OO.position[0]}%`,
                        top: `${OO.position[1]}%`
                      },
                      children: [(0, gS.jsxs)(ZS.f, {
                        className: TS()("SkyblockMapPin", {
                          Unknown: !OO.visited,
                          Current: OO.current
                        }),
                        disabled: uO.pending,
                        onClick: () => {
                          HO.travel(OO.travelKind, OO.travelId)
                        },
                        children: [DO && (0, gS.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: DO,
                          alt: ""
                        }), !DO && (0, gS.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, gS.jsx)(ES.d, {
                            icon: OO.icon
                          })
                        }), (0, gS.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: OO.name
                        })]
                      }), OO.current && (0, gS.jsx)("span", {
                        className: TS()("SkyblockMapHereBadge", {
                          Above: OO.position[1] > 50
                        }),
                        children: kO("skyblockGame:mapYouAreHere")
                      })]
                    }, OO.id)
                  })), LO.portals.map((OO => (0, gS.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${OO.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${OO.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, gS.jsxs)(ZS.f, {
                      className: "SkyblockMapPin",
                      disabled: uO.pending,
                      onClick: () => {
                        HO.travel(OO.travelKind, OO.travelId)
                      },
                      children: [(0, gS.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: OO.colour
                        },
                        "aria-hidden": "true",
                        children: (0, gS.jsx)(ES.d, {
                          icon: OO.icon
                        })
                      }), (0, gS.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: OO.name
                      })]
                    })
                  }, OO.id))), LO.local && (0, gS.jsx)(PS, {
                    controller: IO
                  })]
                })
              }), EO && (0, gS.jsx)(eS.b, {
                zoom: PO,
                zoomInLabel: kO("skyblockGame:mapZoomIn"),
                zoomOutLabel: kO("skyblockGame:mapZoomOut")
              }), (0, gS.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: uO.feedback
              })]
            })
          }), (0, gS.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [LO.progress && (0, gS.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, gS.jsx)("span", {
                children: LO.progress
              }), (0, gS.jsx)(sS, {
                percent: LO.percent,
                label: LO.progress
              })]
            }), LO.noLandmarks && (0, gS.jsx)("span", {
              children: kO("skyblockGame:mapNoLandmarks")
            }), LO.canTravel && (0, gS.jsx)("span", {
              className: "SkyblockMapHint",
              children: kO("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function iS(OO) {
      let {
        view: DO,
        controller: MO,
        navigation: TO
      } = OO;
      const {
        t: SO
      } = (0, QS.E)(), {
        isTouchScreen: HO
      } = (0, SS.n)(["isTouchScreen"]);
      return (0, gS.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": SO("skyblockGame:mapLocal"),
        children: [HO && (0, gS.jsx)(ZS.f, {
          className: "SkyblockMinimapOpen",
          onClick: MO.showLocal,
          children: SO("skyblockGame:map")
        }), (0, gS.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: DO.colour
          },
          children: [(0, gS.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: TO.display.mountTerrain,
            style: {
              width: DO.width,
              height: DO.height
            },
            children: [(0, gS.jsx)(wS, {
              imageKey: DO.imageKey,
              fallbackImageKey: DO.fallbackImageKey,
              geometryKey: DO.geometryKey,
              alt: DO.label
            }), (0, gS.jsx)(AS, {
              mount: TO.display.mountMinimapSearchArea
            }), DO.markers.map((OO => (0, gS.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${OO.position[0]}%`,
                top: `${OO.position[1]}%`,
                color: OO.colour
              },
              title: OO.name,
              children: (0, gS.jsx)(ES.d, {
                icon: OO.icon
              })
            }, OO.id)))]
          }), (0, gS.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: SO("skyblockGame:mapYouAreHere"),
            children: (0, gS.jsx)(ES.d, {
              icon: "player"
            })
          })]
        }), (0, gS.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: DO.caption
        })]
      })
    }

    function YS(OO) {
      let {
        controller: DO
      } = OO;
      return (0, gS.jsxs)("div", {
        className: "SkyblockCompass",
        ref: DO.display.mountCompass,
        children: [(0, gS.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, gS.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, gS.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function WS(OO) {
      let {
        controller: DO,
        surface: MO
      } = OO;
      const {
        t: TO
      } = (0, QS.E)(), SO = (0, LS.g)(JD, DO.getSnapshot()), HO = US();
      return SO.enabled ? (0, gS.jsxs)(gS.Fragment, {
        children: ["hud" === MO && (0, gS.jsx)(HS.h, {
          placement: "statBars",
          children: SO.hud && (0, gS.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": SO.hud.colour
            },
            children: [(0, gS.jsx)(sS, {
              percent: SO.hud.skill.percent,
              label: SO.hud.skill.xp,
              levelUpToken: SO.hud.levelUpToken,
              colour: SO.hud.colour
            }), (0, gS.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, gS.jsxs)("span", {
                children: [SO.hud.skill.label, " \xb7 ", SO.hud.skill.level]
              }), (0, gS.jsx)("span", {
                children: SO.hud.gain
              })]
            })]
          })
        }), "hud" === MO && (0, gS.jsx)(HS.h, {
          children: SO.hud && (0, gS.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, gS.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, gS.jsx)("strong", {
                children: SO.hud.skill.label
              }), (0, gS.jsx)("span", {
                children: SO.hud.gain
              })]
            }), (0, gS.jsx)(sS, {
              percent: SO.hud.skill.percent,
              label: SO.hud.skill.xp,
              levelUpToken: SO.hud.levelUpToken,
              colour: SO.hud.colour
            }), (0, gS.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, gS.jsx)("span", {
                children: SO.hud.skill.level
              }), (0, gS.jsx)("span", {
                children: SO.hud.skill.xp
              })]
            })]
          })
        }), "menu" === MO && (0, gS.jsx)(CS.b, {
          show: SO.open,
          close: DO.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, gS.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: HO,
            onKeyDown: KS,
            children: [(0, gS.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, gS.jsxs)("div", {
                children: [(0, gS.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: TO("skyblockGame:skills")
                }), (0, gS.jsx)("p", {
                  children: TO("skyblockGame:skillsIntro")
                })]
              }), (0, gS.jsx)(ZS.k, {
                padIgnore: !0,
                onClick: DO.dismiss
              })]
            }), (0, gS.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, gS.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: SO.skills.map((OO => (0, gS.jsxs)(ZS.f, {
                  className: TS()("SkyblockSkillCard", {
                    Selected: OO.selected
                  }),
                  ariaPressed: OO.selected,
                  onClick: () => {
                    DO.select(OO.id)
                  },
                  children: [(0, gS.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, gS.jsx)(uS.e, {
                      itemName: OO.icon,
                      amount: 0
                    })
                  }), (0, gS.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, gS.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, gS.jsx)("strong", {
                        children: OO.label
                      }), (0, gS.jsx)("span", {
                        children: OO.level
                      })]
                    }), (0, gS.jsx)(sS, {
                      percent: OO.percent,
                      label: `${OO.label}: ${OO.xp}`
                    }), (0, gS.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: OO.xp
                    })]
                  })]
                }, OO.id)))
              }), SO.detail && (0, gS.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, gS.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, gS.jsx)(uS.e, {
                    itemName: SO.detail.icon,
                    amount: 0
                  })
                }), (0, gS.jsx)("h3", {
                  children: SO.detail.label
                }), (0, gS.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: SO.detail.level
                }), (0, gS.jsx)("p", {
                  children: SO.detail.description
                }), (0, gS.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, gS.jsx)("strong", {
                    children: TO("skyblockGame:currentBenefit")
                  }), (0, gS.jsx)("span", {
                    children: SO.detail.benefit
                  })]
                }), (0, gS.jsx)(sS, {
                  percent: SO.detail.percent,
                  label: SO.detail.xp
                }), (0, gS.jsx)("p", {
                  children: SO.detail.xp
                }), (0, gS.jsx)("h4", {
                  children: TO("skyblockGame:earnXp")
                }), (0, gS.jsx)("ul", {
                  children: SO.detail.sources.map((OO => (0, gS.jsx)("li", {
                    children: OO
                  }, OO)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var fS = MO(1812),
      NS = MO(7778),
      lS = MO(383);

    function dS(OO) {
      let {
        item: DO
      } = OO;
      return (0, gS.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, gS.jsx)(uS.e, {
          itemName: DO,
          amount: 0
        })
      })
    }

    function qS(OO) {
      let {
        name: DO,
        percent: MO,
        progress: TO
      } = OO;
      return (0, gS.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, gS.jsx)(sS, {
          percent: MO,
          label: `${(0,lS.Mb)(DO)}: ${TO}`
        }), (0, gS.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: TO
        })]
      })
    }

    function hS(OO) {
      let {
        subquests: DO,
        showDescriptions: MO = !1
      } = OO;
      return (0, gS.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: DO.map((OO => {
          const DO = MO && "completed" === OO.status,
            TO = (0, gS.jsxs)("li", {
              className: TS()("SkyblockQuestStep", OO.status, {
                JustFinished: OO.justFinished,
                JustUnlocked: OO.justUnlocked
              }),
              tabIndex: DO ? 0 : void 0,
              children: [null !== OO.iconItem && (0, gS.jsx)(dS, {
                item: OO.iconItem
              }), null === OO.iconItem && (0, gS.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === OO.status ? "\u2713" : "skipped" === OO.status ? "\u2212" : "\u25cb"
              }), (0, gS.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, gS.jsx)("strong", {
                  children: (0, gS.jsx)(NS.e, {
                    text: OO.name
                  })
                }), MO && !DO && (0, gS.jsx)("span", {
                  children: (0, gS.jsx)(NS.e, {
                    text: OO.description
                  })
                }), null !== OO.barPercent && (0, gS.jsx)(qS, {
                  name: OO.name,
                  percent: OO.barPercent,
                  progress: OO.progress
                }), null === OO.barPercent && !DO && (0, gS.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: OO.statusLabel
                })]
              })]
            }, OO.id);
          return DO ? (0, gS.jsx)(fS.d, {
            delayShow: 200,
            tooltipInner: (0, gS.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, gS.jsx)("span", {
                children: (0, gS.jsx)(NS.e, {
                  text: OO.description
                })
              }), (0, gS.jsx)("strong", {
                children: OO.statusLabel
              })]
            }),
            children: TO
          }, OO.id) : TO
        }))
      })
    }

    function rS(OO) {
      let {
        quest: DO,
        select: MO
      } = OO;
      const {
        t: TO
      } = (0, QS.E)(), SO = DO.focusStep;
      return (0, gS.jsxs)(ZS.f, {
        className: TS()("SkyblockQuestCard", {
          Selected: DO.selected,
          Tracked: DO.tracked
        }),
        onClick: () => {
          MO(DO.id)
        },
        children: [(0, gS.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, gS.jsx)("strong", {
            children: (0, gS.jsx)(NS.e, {
              text: DO.name
            })
          }), DO.tracked && (0, gS.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: TO("skyblockGame:currentQuest")
          })]
        }), SO && (0, gS.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== SO.iconItem && (0, gS.jsx)(dS, {
            item: SO.iconItem
          }), (0, gS.jsx)(qS, {
            name: SO.name,
            percent: SO.barPercent,
            progress: SO.progress
          })]
        }), (0, gS.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: DO.progress
        })]
      })
    }

    function cS(OO) {
      let {
        controller: DO,
        surface: MO
      } = OO;
      const TO = (0, LS.g)(tD, DO.getSnapshot()),
        {
          t: SO
        } = (0, QS.E)(),
        HO = US();
      return TO.enabled ? (0, gS.jsxs)(gS.Fragment, {
        children: ["hud" === MO && (0, gS.jsx)(gS.Fragment, {
          children: TO.tracked && (0, gS.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: FD,
            children: (0, gS.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [TO.trackedStepPulse > 0 && (0, gS.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, TO.trackedStepPulse), (0, gS.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: SO("skyblockGame:currentQuest")
              }), (0, gS.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, gS.jsx)("strong", {
                  children: (0, gS.jsx)(NS.e, {
                    text: TO.tracked.name
                  })
                }), null !== TO.tracked.clock && (0, gS.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: TO.tracked.clock
                })]
              }), (0, gS.jsx)(hS, {
                subquests: TO.tracked.subquests
              })]
            })
          })
        }), "menu" === MO && (0, gS.jsx)(CS.b, {
          show: TO.open,
          close: DO.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, gS.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: HO,
            onKeyDown: KS,
            children: [(0, gS.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, gS.jsx)("div", {
                children: (0, gS.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: SO("skyblockGame:quests")
                })
              }), (0, gS.jsx)(ZS.k, {
                padIgnore: !0,
                onClick: DO.dismiss
              })]
            }), (0, gS.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, gS.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, gS.jsx)("h3", {
                  children: SO("skyblockGame:current")
                }), 0 === TO.active.length && (0, gS.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: SO("skyblockGame:noActiveQuests")
                }), TO.active.map((OO => (0, gS.jsx)(rS, {
                  quest: OO,
                  select: DO.select
                }, OO.id))), (0, gS.jsx)("h3", {
                  children: (0, gS.jsxs)("button", {
                    type: "button",
                    className: TS()("SkyblockQuestSectionToggle", {
                      Expanded: TO.completedExpanded
                    }),
                    "aria-expanded": TO.completedExpanded,
                    onClick: DO.toggleCompleted,
                    children: [(0, gS.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), SO("skyblockGame:completed"), (0, gS.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: TO.completed.length
                    })]
                  })
                }), TO.completedExpanded && 0 === TO.completed.length && (0, gS.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: SO("skyblockGame:noCompletedQuests")
                }), TO.completedExpanded && TO.completed.map((OO => (0, gS.jsx)(rS, {
                  quest: OO,
                  select: DO.select
                }, OO.id)))]
              }), TO.detail && (0, gS.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [TO.detail.completed && (0, gS.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: SO("skyblockGame:completedQuest")
                }), (0, gS.jsx)("h3", {
                  children: (0, gS.jsx)(NS.e, {
                    text: TO.detail.name
                  })
                }), (0, gS.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, gS.jsx)(NS.e, {
                    text: TO.detail.description
                  })
                }), (0, gS.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [TO.detail.progress, null !== TO.detail.clock && (0, gS.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: TO.detail.clock
                  })]
                }), (0, gS.jsx)(hS, {
                  subquests: TO.detail.subquests,
                  showDescriptions: !0
                }), TO.detail.tracked && (0, gS.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: TO.detail.trackLabel
                }), !TO.detail.completed && !TO.detail.tracked && (0, gS.jsx)(ZS.m, {
                  onClick: DO.trackSelected,
                  disabled: !TO.detail.canTrack,
                  children: TO.detail.trackLabel
                }), TO.detail.canViewDialogue && (0, gS.jsx)(ZS.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: DO.viewDialogue,
                  children: SO("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var JS = MO(1844),
      BS = MO(4832);

    function mS(OO, DO, MO, TO, SO) {
      const HO = OO => "linear" === SO ? OO : {
          zT: SO,
          point: OO
        },
        IO = {};
      for (const [uO, kO] of TO)
        for (const [DO, MO] of Object.entries(OO(uO, kO, HO))) IO[DO] ??= {
          timeline: []
        }, IO[DO].timeline.push(MO);
      return {
        uT: DO,
        loop: MO,
        aT: IO
      }
    }
    const FS = .547,
      tS = .022,
      oS = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      vS = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function VS(OO, DO, MO) {
      const {
        drop: TO = 0,
        shift: SO = 0,
        torso: HO = 0,
        nod: IO = 0,
        tilt: uO = 0,
        legs: kO = [0, 0],
        arms: aO = 0,
        spread: QO = 0
      } = DO, LO = FS * Math.cos(HO) - tS * Math.sin(HO), gO = FS * Math.sin(HO) + tS * Math.cos(HO), zO = MO([0, -TO, SO]);
      return {
        LowerBody: {
          timeFraction: OO,
          position: zO,
          rotation: MO([0, 0, 0])
        },
        UpperBody: {
          timeFraction: OO,
          position: zO,
          rotation: MO([HO, 0, uO])
        },
        HeadMesh: {
          timeFraction: OO,
          position: MO([0, LO - FS - TO, gO - tS + SO]),
          rotation: MO([HO + IO, 0, uO])
        },
        LegLeftMesh: {
          timeFraction: OO,
          rotation: MO([kO[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: OO,
          rotation: MO([kO[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: OO,
          rotation: MO([aO, 0, QO])
        },
        ArmRightMesh: {
          timeFraction: OO,
          rotation: MO([aO, 0, -QO])
        }
      }
    }

    function bS(OO, DO, MO) {
      return mS(VS, OO, DO, MO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function GS(OO) {
      return "number" === typeof OO ? [OO, OO] : OO
    }

    function nS(OO, DO, MO) {
      const {
        rise: TO = 0,
        shift: SO = 0,
        torso: HO = 0,
        twist: IO = 0,
        tilt: uO = 0,
        nod: kO = 0,
        cock: aO = 0,
        arms: QO = 0,
        spread: LO = 0
      } = DO, [gO, zO] = GS(QO), [EO, PO] = GS(LO);
      return {
        TorsoNode: {
          timeFraction: OO,
          position: MO([0, TO, SO]),
          rotation: MO([HO, IO, uO])
        },
        HeadMesh: {
          timeFraction: OO,
          rotation: MO([kO, 0, aO])
        },
        ArmLeftMesh: {
          timeFraction: OO,
          rotation: MO([gO, 0, EO])
        },
        ArmRightMesh: {
          timeFraction: OO,
          rotation: MO([zO, 0, -PO])
        }
      }
    }
    const OH = [1.0625, -1, 0];

    function DH(OO) {
      return "number" === typeof OO ? [OO, OO] : OO
    }

    function MH(OO, DO, MO) {
      const {
        drop: TO = 0,
        shift: SO = 0,
        torso: HO = 0,
        tilt: IO = 0,
        nod: uO = 0,
        cock: kO = 0,
        legs: aO = [0, 0],
        arms: QO = 0,
        spread: LO = 0
      } = DO, [gO, zO] = DH(QO), [EO, PO] = DH(LO), xO = -HO, XO = -IO, [pO, wO, CO] = function(OO, DO) {
        const [MO, TO, SO] = [-OH[0], OH[1], -OH[2]], HO = MO * Math.cos(DO) - TO * Math.sin(DO), IO = MO * Math.sin(DO) + TO * Math.cos(DO);
        return [HO - MO, -(IO * Math.cos(OO) - SO * Math.sin(OO) - TO), IO * Math.sin(OO) + SO * Math.cos(OO) - SO]
      }(xO, XO), ZO = MO([0, -TO, SO]);
      return {
        TorsoNode: {
          timeFraction: OO,
          position: MO([pO, wO - TO, CO + SO]),
          rotation: MO([xO, 0, XO])
        },
        HeadMesh: {
          timeFraction: OO,
          rotation: MO([-uO, 0, -kO])
        },
        ArmLeftMesh: {
          timeFraction: OO,
          rotation: MO([-gO, 0, -EO])
        },
        ArmRightMesh: {
          timeFraction: OO,
          rotation: MO([-zO, 0, PO])
        },
        LegLeftMesh: {
          timeFraction: OO,
          position: ZO,
          rotation: MO([-aO[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: OO,
          position: ZO,
          rotation: MO([-aO[1], 0, 0])
        }
      }
    }
    var TH = MO(41754),
      SH = MO(45634),
      HH = MO(41749);

    function IH(OO, DO, MO) {
      var TO, SO;
      const HO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return OO + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - OO) * MO
        },
        [IO, uO] = null !== (TO = OO.legs) && void 0 !== TO ? TO : [0, 0],
        [kO, aO] = null !== (SO = DO.legs) && void 0 !== SO ? SO : [0, 0];
      return {
        drop: HO(OO.drop, DO.drop),
        shift: HO(OO.shift, DO.shift),
        torso: HO(OO.torso, DO.torso),
        nod: HO(OO.nod, DO.nod),
        tilt: HO(OO.tilt, DO.tilt),
        legs: [HO(IO, kO), HO(uO, aO)],
        arms: HO(OO.arms, DO.arms),
        spread: HO(OO.spread, DO.spread)
      }
    }
    const uH = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      kH = bS(4400, !0, [
        [0, uH],
        [.16, {
          ...uH,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, uH],
        [.44, {
          ...uH,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, IH(uH, oS, .7)],
        [.66, IH(uH, oS, .78)],
        [.74, IH(uH, vS, .65)],
        [.86, {
          ...uH,
          drop: .14
        }],
        [1, uH]
      ], "catmull-rom-spline"),
      aH = {
        ...uH,
        drop: .14,
        torso: .3,
        spread: .4
      },
      QH = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      LH = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      gH = {
        caveGolem: kH,
        magmaGolem: bS(3600, !0, [
          [0, aH],
          [.12, {
            ...aH,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...aH,
            tilt: -.08
          }],
          [.4, {
            ...aH,
            tilt: .06,
            drop: .11
          }],
          [.52, IH(aH, oS, .9)],
          [.62, IH(aH, vS, .8)],
          [.7, IH(aH, vS, .45)],
          [.78, IH(aH, vS, .85)],
          [.9, {
            ...aH,
            drop: .17
          }],
          [1, aH]
        ], "catmull-rom-spline"),
        frostWraith: function(OO, DO, MO) {
          return mS(nS, OO, DO, MO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, QH],
          [.14, {
            ...QH,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...QH,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...QH,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...QH,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...QH,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...QH,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...QH,
            rise: .16,
            tilt: -.04
          }],
          [1, QH]
        ], "catmull-rom-spline"),
        tikiTerror: function(OO, DO, MO) {
          return mS(MH, OO, DO, MO, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, LH],
          [.16, {
            ...LH,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, LH],
          [.44, {
            ...LH,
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
            ...LH,
            drop: .1
          }],
          [1, LH]
        ], "catmull-rom-spline")
      },
      zH = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      EH = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      PH = Object.fromEntries(Object.entries(gH).map((OO => {
        let [DO, MO] = OO;
        return [DO, (0, HH.b)((0, TH.g)(MO), DO)]
      })));

    function xH(OO) {
      const DO = function(OO) {
        var DO;
        const MO = (0, SH.e)(OO).poseRig;
        return null !== (DO = EH[OO]) && void 0 !== DO ? DO : void 0 === MO ? null : zH[MO]
      }(OO);
      return null === DO ? null : PH[DO]
    }

    function XH(OO) {
      return {
        "--difficulty-colour": OO
      }
    }
    const pH = (0, sO.lazy)((() => (0, BS.e)(MO.e(300).then((() => MO(68969))), (OO => OO.MobPreview))));

    function wH(OO) {
      var DO, MO, TO;
      let {
        picker: SO,
        controller: HO
      } = OO;
      const {
        t: IO
      } = (0, QS.E)(), uO = US(), {
        page: kO
      } = SO;
      return (0, gS.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: uO,
        onKeyDown: OO => {
          "ArrowLeft" === OO.key ? (OO.preventDefault(), OO.stopPropagation(), HO.previous()) : "ArrowRight" === OO.key ? (OO.preventDefault(), OO.stopPropagation(), HO.next()) : KS(OO)
        },
        style: XH(kO.colour),
        children: [(0, gS.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, gS.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: SO.dungeonName
          }), (0, gS.jsx)(ZS.k, {
            padIgnore: !0,
            onClick: HO.dismiss
          })]
        }), (0, gS.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, gS.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, gS.jsx)(ZS.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !SO.canPrevious,
              onClick: HO.previous,
              children: (0, gS.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, gS.jsx)(JS.b, {
                  name: "angle-up"
                })
              })
            }), (0, gS.jsxs)("div", {
              className: TS()("SkyblockBossPickerBoss", {
                Locked: !kO.unlocked
              }),
              children: [null !== kO.bossMobType && (0, gS.jsx)(sO.Suspense, {
                fallback: (0, gS.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, gS.jsx)(pH, {
                  className: "SkyblockBossPickerModel",
                  mobType: kO.bossMobType,
                  variation: kO.bossMobVariation,
                  animation: null !== (DO = xH(kO.bossMobType)) && void 0 !== DO ? DO : void 0
                })
              }), null === kO.bossMobType && (0, gS.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, gS.jsx)(ZS.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !SO.canNext,
              onClick: HO.next,
              children: (0, gS.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, gS.jsx)(JS.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, gS.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, gS.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [kO.beaten && (0, gS.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), kO.label]
            }), (0, gS.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (MO = kO.bossName) && void 0 !== MO ? MO : "???"
            }), (0, gS.jsxs)("span", {
              className: TS()("SkyblockBossPickerRecord", {
                Locked: null !== kO.lockedHint
              }),
              children: [null !== kO.lockedHintHighlight && (0, gS.jsxs)(gS.Fragment, {
                children: [kO.lockedHintHighlight.before, (0, gS.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: XH(kO.lockedHintHighlight.colour),
                  children: [null !== kO.lockedHintHighlight.icon && (0, gS.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, gS.jsx)(uS.e, {
                      itemName: kO.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), kO.lockedHintHighlight.name]
                }), kO.lockedHintHighlight.after]
              }), null === kO.lockedHintHighlight && (null !== (TO = kO.lockedHint) && void 0 !== TO ? TO : kO.summary)]
            })]
          }), (0, gS.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: SO.pages.map((OO => (0, gS.jsx)("span", {
              className: TS()("SkyblockBossPickerDot", {
                Current: OO.current,
                Locked: !OO.unlocked
              }),
              style: XH(OO.colour)
            }, OO.difficulty)))
          }), (0, gS.jsx)(ZS.r, {
            className: "SkyblockBossPickerFight",
            disabled: !kO.unlocked,
            onClick: HO.enter,
            children: IO("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function CH(OO) {
      let {
        dungeon: DO,
        select: MO
      } = OO;
      return (0, gS.jsxs)(ZS.f, {
        className: TS()("SkyblockDungeonCard", {
          Selected: DO.selected
        }),
        onClick: () => {
          MO(DO.id)
        },
        children: [(0, gS.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, gS.jsx)("strong", {
            children: DO.name
          }), (0, gS.jsx)("span", {
            children: DO.beatenSummary
          })]
        }), (0, gS.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: DO.difficulties.map((OO => (0, gS.jsxs)("span", {
            className: TS()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: OO.beaten
            }),
            style: XH(OO.colour),
            title: OO.summary,
            children: [OO.beaten && (0, gS.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), OO.label]
          }, OO.difficulty)))
        })]
      })
    }

    function ZH(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(bD, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)(),
        SO = US();
      return MO.enabled ? (0, gS.jsxs)(CS.b, {
        show: MO.open,
        close: DO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [MO.picker && (0, gS.jsx)(wH, {
          picker: MO.picker,
          controller: DO
        }), !MO.picker && (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: SO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: TO("skyblockGame:dungeons")
              }), (0, gS.jsx)("p", {
                children: TO("skyblockGame:dungeonsIntro")
              })]
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              onClick: DO.dismiss
            })]
          }), (0, gS.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, gS.jsx)("div", {
              className: "SkyblockDungeonList",
              children: MO.dungeons.map((OO => (0, gS.jsx)(CH, {
                dungeon: OO,
                select: DO.select
              }, OO.id)))
            }), MO.detail && (0, gS.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, gS.jsx)("h3", {
                children: MO.detail.name
              }), (0, gS.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: MO.detail.difficulties.map((OO => (0, gS.jsxs)("li", {
                  className: TS()("SkyblockDungeonRecord", {
                    Beaten: OO.beaten
                  }),
                  children: [(0, gS.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: XH(OO.colour),
                    children: [OO.beaten && (0, gS.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), OO.label]
                  }), (0, gS.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: OO.summary
                  })]
                }, OO.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function KH(OO) {
      let {
        collection: DO,
        select: MO
      } = OO;
      return (0, gS.jsxs)(ZS.f, {
        className: TS()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: DO.selected,
          Locked: DO.locked
        }),
        ariaPressed: DO.selected,
        onClick: () => {
          MO(DO.id)
        },
        children: [(0, gS.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, gS.jsx)(uS.e, {
            itemName: DO.icon,
            amount: 0
          })
        }), (0, gS.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, gS.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, gS.jsx)("strong", {
              children: DO.name
            }), (0, gS.jsx)("span", {
              children: DO.tier
            })]
          }), (0, gS.jsx)(sS, {
            percent: DO.percent,
            label: `${DO.name}: ${DO.progress}`
          }), (0, gS.jsx)("span", {
            className: "SkyblockSkillXp",
            children: DO.progress
          })]
        })]
      })
    }

    function UH(OO) {
      let {
        collection: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)();
      return (0, gS.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, gS.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, gS.jsx)(uS.e, {
            itemName: DO.icon,
            amount: 0
          })
        }), (0, gS.jsx)("h3", {
          children: DO.name
        }), (0, gS.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: DO.tier
        }), (0, gS.jsx)("p", {
          children: DO.locked ? MO("skyblockGame:collectionLocked") : DO.count
        }), null !== DO.nextReward && (0, gS.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, gS.jsx)("strong", {
            children: MO("skyblockGame:collectionNextReward")
          }), (0, gS.jsx)("span", {
            children: DO.nextReward
          })]
        }), (0, gS.jsx)(sS, {
          percent: DO.percent,
          label: DO.progress
        }), (0, gS.jsx)("p", {
          children: DO.progress
        })]
      })
    }

    function sH(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(pM, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)(),
        SO = US();
      return MO.enabled ? (0, gS.jsx)(CS.b, {
        show: MO.open,
        close: DO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: SO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: TO("skyblockGame:collections")
              }), (0, gS.jsxs)("p", {
                children: [TO("skyblockGame:collectionsIntro"), " ", MO.tiersUnlocked]
              })]
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              onClick: DO.dismiss
            })]
          }), (0, gS.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: MO.categories.map((OO => (0, gS.jsxs)(ZS.f, {
              className: TS()("SkyblockCollectionCategory", {
                Selected: OO.selected
              }),
              ariaPressed: OO.selected,
              padTabSelected: OO.selected,
              onClick: () => {
                DO.selectCategory(OO.id)
              },
              children: [(0, gS.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, gS.jsx)(uS.e, {
                  itemName: OO.icon,
                  amount: 0
                })
              }), (0, gS.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, gS.jsx)("strong", {
                  children: OO.label
                }), (0, gS.jsx)("span", {
                  children: OO.tiers
                })]
              })]
            }, OO.id)))
          }), (0, gS.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, gS.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: MO.collections.map((OO => (0, gS.jsx)(KH, {
                collection: OO,
                select: DO.select
              }, OO.id)))
            }), MO.detail && (0, gS.jsx)(UH, {
              collection: MO.detail
            })]
          })]
        })
      }) : null
    }
    const AH = ["completed", "active", "available", "locked"],
      RH = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function jH(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(iM, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)(),
        SO = US();
      return MO.enabled ? (0, gS.jsx)(CS.b, {
        show: MO.open,
        close: DO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: SO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: TO("skyblockDevQuests:title")
              }), (0, gS.jsx)("p", {
                children: TO("skyblockDevQuests:intro")
              })]
            }), (0, gS.jsx)(ZS.k, {
              onClick: DO.dismiss
            })]
          }), (0, gS.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [AH.map((OO => (0, gS.jsx)("span", {
              className: TS()("SkyblockQuestGraphLegendState", OO),
              children: TO(`skyblockDevQuests:state_${OO}`)
            }, OO))), RH.map((OO => (0, gS.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, gS.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, gS.jsx)("line", {
                  className: TS()("SkyblockQuestGraphEdge", OO),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), TO(`skyblockDevQuests:edge_${OO}`)]
            }, OO)))]
          }), (0, gS.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, gS.jsxs)("div", {
              className: TS()("SkyblockQuestGraphCanvas", {
                Planning: MO.planning
              }),
              style: {
                width: MO.width,
                height: MO.height
              },
              children: [(0, gS.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: MO.width,
                height: MO.height,
                "aria-hidden": "true",
                children: [(0, gS.jsx)("defs", {
                  children: (0, gS.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, gS.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), MO.edges.map((OO => (0, gS.jsx)("path", {
                  className: TS()("SkyblockQuestGraphEdge", OO.kind, {
                    InPlan: OO.inPlan
                  }),
                  d: OO.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, OO.key)))]
              }), MO.nodes.map((OO => (0, gS.jsxs)("button", {
                type: "button",
                className: TS()("SkyblockQuestGraphNode", OO.state, {
                  InPlan: OO.inPlan,
                  Hovered: OO.hovered
                }),
                style: {
                  left: OO.left,
                  top: OO.top,
                  width: 190,
                  height: 52
                },
                title: OO.id,
                onMouseEnter: () => {
                  DO.hover(OO.id)
                },
                onMouseLeave: () => {
                  DO.hover(null)
                },
                onFocus: () => {
                  DO.hover(OO.id)
                },
                onBlur: () => {
                  DO.hover(null)
                },
                onClick: () => {
                  DO.jump(OO.id)
                },
                children: [(0, gS.jsx)("strong", {
                  children: OO.name
                }), (0, gS.jsx)("span", {
                  children: OO.detail
                })]
              }, OO.id)))]
            })
          })]
        })
      }) : null
    }
    const eH = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      yH = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${mM}ms`,
        "--forge-duration": "2150ms"
      },
      iH = Array.from({
        length: 18
      }, ((OO, DO) => ({
        "--ember-left": `${(4+92*(.618034*DO%1)).toFixed(1)}%`,
        "--ember-size": 3 + DO % 3 * 2 + "px",
        "--ember-drift": 14 * (DO % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*DO%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*DO%8).toFixed(2)}s`
      })));

    function YH(OO) {
      if (OO.style.removeProperty("--part-size"), null === OO.parentElement || "wrap" === getComputedStyle(OO.parentElement).flexWrap) return;
      const DO = [...OO.children],
        MO = getComputedStyle(OO),
        TO = parseFloat(MO.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        SO = (OO.clientHeight - parseFloat(MO.rowGap) * (DO.length - 1)) / DO.length,
        HO = DO.map((OO => {
          const DO = getComputedStyle(OO),
            MO = OO.querySelector("h3"),
            HO = OO.querySelector(".SkyblockForgeParts");
          if (null === MO || null === HO) return TO;
          const IO = SO - parseFloat(DO.paddingTop) - parseFloat(DO.paddingBottom) - MO.offsetHeight - parseFloat(getComputedStyle(MO).marginBottom),
            uO = parseFloat(getComputedStyle(HO).columnGap),
            kO = HO.children.length;
          let aO = 0;
          for (let TO = 1; TO <= kO; TO++) {
            const OO = Math.ceil(kO / TO);
            aO = Math.max(aO, Math.min((HO.clientWidth - uO * (TO - 1)) / TO, (IO - uO * (OO - 1)) / OO))
          }
          return aO
        }));
      OO.style.setProperty("--part-size", `${Math.floor(Math.max(TO,Math.min(...HO)))}px`)
    }

    function WH(OO) {
      var DO, MO, TO, SO, HO;
      let {
        controller: IO
      } = OO;
      const uO = (0, LS.g)(GM, IO.getSnapshot()),
        {
          t: kO
        } = (0, QS.E)(),
        aO = US(),
        QO = function() {
          const OO = (0, sO.useRef)(null),
            DO = (0, sO.useRef)(null);
          return (0, sO.useLayoutEffect)((() => {
            null !== OO.current && YH(OO.current)
          })), (0, sO.useCallback)((MO => {
            var TO;
            null === (TO = DO.current) || void 0 === TO || TO.disconnect(), DO.current = null, OO.current = MO, null !== MO && (DO.current = new ResizeObserver((() => {
              YH(MO)
            })), DO.current.observe(MO))
          }), [])
        }(),
        LO = function(OO) {
          const DO = (0, sO.useRef)(null);
          return (0, sO.useLayoutEffect)((() => {
            const OO = DO.current;
            if (null !== OO) {
              OO.style.removeProperty("font-size");
              for (let DO = 1.7; DO > 1.1 && OO.scrollWidth > OO.clientWidth; DO -= .1) OO.style.fontSize = DO - .1 + "rem"
            }
          }), [OO]), (0, sO.useCallback)((OO => {
            DO.current = OO
          }), [])
        }(null === (DO = uO.preview) || void 0 === DO ? void 0 : DO.name),
        zO = (0, sO.useRef)(null),
        EO = (0, sO.useRef)({}),
        PO = uO.forging,
        xO = null !== (MO = null === PO || void 0 === PO ? void 0 : PO.preview.tier) && void 0 !== MO ? MO : 0,
        XO = null !== (TO = null === PO || void 0 === PO ? void 0 : PO.preview.named) && void 0 !== TO && TO,
        pO = (0, sO.useMemo)((() => {
          return null === PO ? null : {
            flames: (OO = xO, DO = XO, Array.from({
              length: 26 + 6 * OO + (DO ? 20 : 0)
            }, ((OO, DO) => {
              const MO = DO < 6,
                TO = Math.random() * Math.PI * 2,
                SO = MO ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                HO = Math.cos(TO) * SO,
                IO = Math.sin(TO) * SO - 2 - 3 * Math.random(),
                uO = Math.random(),
                [kO, aO, QO] = MO ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : uO < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : uO < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [uO < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": kO,
                "--x0": `${(.15*HO).toFixed(2)}rem`,
                "--y0": `${(.15*IO).toFixed(2)}rem`,
                "--x": `${HO.toFixed(2)}rem`,
                "--y": `${IO.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${aO.toFixed(2)}rem`,
                "--duration": `${Math.round(QO)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: oM(xO, XO)
          };
          var OO, DO
        }), [null === PO || void 0 === PO ? void 0 : PO.id]);
      if (!uO.enabled) return null;
      const wO = uO.preview,
        CO = uO.arriving,
        ZO = null !== CO && !CO.sameSword,
        KO = null !== wO && (0, gS.jsx)(uS.e, {
          itemName: wO.baseSword,
          amount: 0,
          enchantmentTier: wO.enchantmentTier
        });
      return (0, gS.jsx)(CS.b, {
        show: uO.open,
        close: IO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: aO,
          onKeyDown: KS,
          children: [(0, gS.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: iH.map(((OO, DO) => (0, gS.jsx)("span", {
              style: OO
            }, DO)))
          }), (0, gS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: kO("skyblockGame:forgeTitle")
              }), (0, gS.jsx)("p", {
                children: kO("skyblockGame:forgeIntro")
              })]
            }), (0, gS.jsx)(ZS.k, {
              onClick: IO.dismiss
            })]
          }), (0, gS.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, gS.jsx)("div", {
              ref: QO,
              className: TS()("SkyblockForgeSlots", {
                Locked: null !== PO
              }),
              children: uO.slots.map((OO => (0, gS.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, gS.jsx)("h3", {
                  children: OO.label
                }), (0, gS.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: OO.parts.map((DO => (0, gS.jsx)("button", {
                    type: "button",
                    className: TS()("SkyblockForgePart", {
                      Selected: DO.selected,
                      Missing: DO.placeholder
                    }),
                    disabled: DO.placeholder,
                    title: DO.placeholder ? kO("skyblockGame:forgePickParts") : DO.itemName,
                    "aria-pressed": DO.selected,
                    onClick: () => {
                      IO.select(OO.kind, DO.material)
                    },
                    children: (0, gS.jsx)(uS.e, {
                      itemName: DO.itemName,
                      amount: DO.owned
                    })
                  }, DO.material)))
                })]
              }, OO.kind)))
            }), (0, gS.jsxs)("div", {
              className: TS()("SkyblockForgeAnvil", {
                Named: null === wO || void 0 === wO ? void 0 : wO.named
              }),
              style: {
                "--tier": null === wO ? "transparent" : gO.sb[wO.enchantmentTier]
              },
              children: [(0, gS.jsxs)("div", {
                className: TS()("SkyblockForgeAltar", {
                  Forging: null !== PO
                }),
                style: null === PO ? void 0 : yH,
                children: [(0, gS.jsxs)("div", {
                  className: TS()("SkyblockForgeMount", {
                    Arrive: null !== CO
                  }),
                  children: [null === wO && (0, gS.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, gS.jsx)(uS.e, {
                      itemName: uO.unformedSword,
                      amount: 0
                    })
                  }), null !== wO && (0, gS.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== wO && null === PO && (0, gS.jsx)("div", {
                    ref: zO,
                    className: "SkyblockForgeFloat",
                    children: (0, gS.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: KO
                    })
                  }), null !== wO && (0, gS.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: tM.map(((OO, DO) => (0, gS.jsx)("span", {
                      className: TS()({
                        Rune: "" !== OO.rune
                      }),
                      style: OO.style,
                      children: OO.rune
                    }, DO)))
                  }), null !== PO && null !== pO && (0, gS.jsxs)(gS.Fragment, {
                    children: [(0, gS.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, gS.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: pO.flames.map(((OO, DO) => (0, gS.jsx)("span", {
                        style: OO
                      }, DO)))
                    }), (0, gS.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: EO.current,
                      children: (0, gS.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: KO
                      })
                    }), (0, gS.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, gS.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (xO >= 4 || XO) && (0, gS.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, gS.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: pO.sparks.map(((OO, DO) => (0, gS.jsx)("span", {
                        style: OO
                      }, DO)))
                    }), (0, gS.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, gS.jsx)("p", {
                  className: TS()("SkyblockForgeStatus", null === (SO = uO.status) || void 0 === SO ? void 0 : SO.tone),
                  children: null === (HO = uO.status) || void 0 === HO ? void 0 : HO.text
                })]
              }), null === wO && (0, gS.jsx)("p", {
                className: TS()("SkyblockForgeName Waiting", {
                  ArriveText: ZO
                }),
                children: kO(uO.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== wO && (0, gS.jsx)("h3", {
                ref: LO,
                className: TS()("SkyblockForgeName", {
                  ArriveText: ZO
                }),
                title: wO.name,
                children: wO.name
              }), (null === wO || void 0 === wO ? void 0 : wO.named) && (0, gS.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: kO("skyblockGame:forgeSecret")
              }), (0, gS.jsxs)(ZS.r, {
                className: "SkyblockForgeButton",
                disabled: !uO.canForge,
                title: null === wO ? void 0 : kO("skyblockGame:forgeCoalOwned", {
                  owned: String(uO.coalOwned)
                }),
                onClick: () => {
                  EO.current = function(OO) {
                    const DO = null === OO ? "none" : getComputedStyle(OO).transform,
                      MO = new DOMMatrixReadOnly("none" === DO ? void 0 : DO);
                    return {
                      "--settle-y": `${MO.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(MO.b,MO.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(zO.current), bM(), IO.forge(!(0, WD.c)())
                },
                children: [kO("skyblockGame:forgeButton"), null !== wO && (0, gS.jsxs)("span", {
                  className: TS()("SkyblockForgeCost", {
                    Short: wO.coalShort
                  }),
                  children: [(0, gS.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, gS.jsx)(uS.e, {
                      itemName: lM.e,
                      amount: 0
                    })
                  }), wO.coalCost]
                })]
              })]
            }), (0, gS.jsxs)("div", {
              className: TS()("SkyblockForgeDetails", {
                Named: null === wO || void 0 === wO ? void 0 : wO.named
              }),
              children: [(0, gS.jsx)("p", {
                className: TS()("SkyblockForgeLore", {
                  ArriveText: ZO
                }),
                title: null === wO || void 0 === wO ? void 0 : wO.lore,
                children: null === wO || void 0 === wO ? void 0 : wO.lore
              }), (0, gS.jsxs)("dl", {
                className: TS()("SkyblockForgeStats", {
                  ArriveText: ZO
                }),
                children: [null === wO && eH.map((OO => (0, gS.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, gS.jsx)("dt", {
                    children: kO(OO)
                  }), (0, gS.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, OO))), null === wO || void 0 === wO ? void 0 : wO.stats.map((OO => (0, gS.jsxs)("div", {
                  className: TS()("SkyblockForgeStat", {
                    Better: OO.better
                  }),
                  children: [(0, gS.jsx)("dt", {
                    children: OO.label
                  }), (0, gS.jsx)("dd", {
                    children: OO.value
                  })]
                }, OO.label)))]
              }), (0, gS.jsx)("ul", {
                className: TS()("SkyblockForgeEffects", {
                  ArriveText: ZO
                }),
                children: null === wO || void 0 === wO ? void 0 : wO.effects.map((OO => (0, gS.jsx)("li", {
                  children: OO
                }, OO)))
              })]
            })]
          })]
        })
      })
    }
    var fH = MO(66923);

    function NH(OO) {
      let {
        itemName: DO,
        amount: MO,
        owned: TO
      } = OO;
      return (0, gS.jsxs)("span", {
        className: TS()("SmugglerPackPrice", {
          Short: MO > TO
        }),
        children: [(0, gS.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, gS.jsx)(uS.e, {
            itemName: DO,
            amount: 0
          })
        }), (0, gS.jsx)("span", {
          children: (0, aS.f)(MO)
        })]
      })
    }

    function lH(OO, DO) {
      return DO.justBought ? OO.justBought : DO.soldOut ? OO.soldOut : OO.buy
    }

    function dH(OO) {
      let {
        keys: DO,
        deal: MO,
        pending: TO,
        boughtCount: SO,
        onBuy: HO
      } = OO;
      const {
        t: IO
      } = (0, QS.E)(), uO = function(OO) {
        return OO.prices.every((OO => {
          let {
            amount: DO,
            owned: MO
          } = OO;
          return DO <= MO
        }))
      }(MO);
      return (0, gS.jsxs)("div", {
        className: TS()("SmugglerPackPocket", {
          Bought: MO.justBought,
          Unaffordable: !uO,
          SoldOut: MO.soldOut && !MO.justBought
        }),
        children: [(0, gS.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, gS.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, gS.jsx)(uS.e, {
            itemName: MO.itemName,
            amount: 0,
            enchantmentTier: MO.enchantmentTier
          }), MO.amount > 1 && (0, gS.jsx)("span", {
            className: "SmugglerPackAmount",
            children: IO(DO.amount, {
              amount: MO.amount
            })
          })]
        }), (0, gS.jsx)("h3", {
          children: MO.displayName
        }), (0, gS.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, gS.jsx)("div", {
            className: "SmugglerPackPrices",
            children: MO.prices.map((OO => (0, gS.jsx)(NH, {
              ...OO
            }, OO.itemName)))
          }), (0, gS.jsx)(ZS.f, {
            className: "SmugglerPackBuy",
            disabled: MO.soldOut || !uO || TO,
            onClick: () => {
              HO(MO.slot)
            },
            children: IO(lH(DO, MO))
          })]
        })]
      }, MO.justBought ? SO : 0)
    }

    function qH(OO) {
      let {
        keys: DO,
        open: MO,
        onDismiss: TO,
        wallet: SO,
        deals: HO,
        rotatesAtMs: IO,
        status: uO,
        pending: kO,
        boughtCount: aO,
        onBuy: QO,
        panelRef: LO,
        onKeyDown: gO
      } = OO;
      const {
        t: zO
      } = (0, QS.E)(), EO = (0, fH.e)(DO, IO, MO);
      return (0, gS.jsx)(CS.b, {
        show: MO,
        close: TO,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: LO,
          onKeyDown: gO,
          children: [(0, gS.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, gS.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, gS.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "smugglerPackTitle",
                children: zO(DO.title)
              }), (0, gS.jsx)("p", {
                children: zO(DO.intro)
              })]
            }), (0, gS.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, gS.jsx)("div", {
                className: "SmugglerPackWallet",
                children: SO.map((OO => {
                  let {
                    itemName: DO,
                    amount: MO
                  } = OO;
                  return (0, gS.jsx)(NH, {
                    itemName: DO,
                    amount: MO,
                    owned: MO
                  }, DO)
                }))
              }), (0, gS.jsx)(ZS.k, {
                onClick: TO
              })]
            })]
          }), (0, gS.jsx)("div", {
            className: "SmugglerPackPockets",
            children: HO.map((OO => (0, gS.jsx)(dH, {
              keys: DO,
              deal: OO,
              pending: kO,
              boughtCount: aO,
              onBuy: QO
            }, OO.slot)))
          }), (0, gS.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, gS.jsx)("span", {
              className: "SmugglerPackRotates",
              children: EO
            }), null !== uO && (0, gS.jsx)("span", {
              className: TS()("SmugglerPackStatus", uO.tone),
              children: uO.text
            })]
          })]
        })
      })
    }
    const hH = "Doom Rivet",
      rH = "Doom Crest",
      cH = {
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

    function JH(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(DT, DO.getSnapshot()),
        TO = US();
      return MO.enabled ? (0, gS.jsx)(qH, {
        keys: cH,
        open: MO.open,
        onDismiss: DO.dismiss,
        wallet: [{
          itemName: hH,
          amount: MO.rivetsOwned
        }, {
          itemName: rH,
          amount: MO.crestsOwned
        }],
        deals: MO.deals.map((OO => ({
          ...OO,
          prices: [{
            itemName: hH,
            amount: OO.rivets,
            owned: MO.rivetsOwned
          }, {
            itemName: rH,
            amount: OO.crests,
            owned: MO.crestsOwned
          }].filter((OO => {
            let {
              amount: DO
            } = OO;
            return DO > 0
          }))
        }))),
        rotatesAtMs: MO.rotatesAtMs,
        status: MO.status,
        pending: MO.pending,
        boughtCount: MO.boughtCount,
        onBuy: DO.buy,
        panelRef: TO,
        onKeyDown: KS
      }) : null
    }

    function BH(OO) {
      let {
        phase: DO,
        className: MO
      } = OO;
      return (0, gS.jsx)("span", {
        className: TS()("SkyblockMoon", `Moon-${DO}`, MO),
        "aria-hidden": "true"
      })
    }

    function mH(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(ST, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)();
      return MO.enabled ? (0, gS.jsx)(HS.h, {
        placement: "statBars",
        children: (0, gS.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: TS()("SkyblockPassageChip", MO.open && "Open"),
          "aria-label": TO("skyblockGame:passageChipLabel", {
            phase: MO.phaseName
          }),
          title: TO("skyblockGame:passageChipLabel", {
            phase: MO.phaseName
          }),
          onMouseDown: OO => {
            OO.preventDefault()
          },
          onClick: DO.toggle,
          children: (0, gS.jsx)(BH, {
            phase: MO.phase
          }, MO.phase)
        })
      }) : null
    }

    function FH(OO) {
      let {
        fish: DO
      } = OO;
      return (0, gS.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, gS.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, gS.jsx)(uS.e, {
            itemName: DO.itemName,
            amount: 0
          })
        }), (0, gS.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, gS.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: DO.displayName
          }), (0, gS.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: DO.where
          })]
        })]
      })
    }

    function tH(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(ST, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)(),
        SO = US();
      return MO.enabled ? (0, gS.jsx)(CS.b, {
        show: MO.open,
        close: DO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: SO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, gS.jsx)(BH, {
              phase: MO.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: TO("skyblockGame:passageTitle")
              }), (0, gS.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: MO.phaseName
              })]
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              onClick: DO.dismiss
            })]
          }), (0, gS.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: TO("skyblockGame:passageIntro")
          }), (0, gS.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, gS.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, gS.jsx)("h3", {
                children: TO("skyblockGame:passageVisiting")
              }), (0, gS.jsx)("ul", {
                className: "SkyblockPassageList",
                children: MO.visitors.map((OO => (0, gS.jsx)(FH, {
                  fish: OO
                }, OO.itemName)))
              })]
            }), (0, gS.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== MO.resting && (0, gS.jsxs)(gS.Fragment, {
                children: [(0, gS.jsx)("h3", {
                  children: TO("skyblockGame:passageResting")
                }), (0, gS.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, gS.jsx)(FH, {
                    fish: MO.resting
                  })
                })]
              }), (0, gS.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, gS.jsx)(BH, {
                  phase: MO.nextPhase
                }), (0, gS.jsx)("span", {
                  children: MO.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function oH() {
      return (0, gS.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((OO => (0, gS.jsx)("i", {
          style: {
            "--sparkle-index": OO
          }
        }, OO)))
      })
    }

    function vH(OO) {
      var DO;
      let {
        charm: MO,
        view: TO,
        controller: SO
      } = OO;
      const {
        t: HO
      } = (0, QS.E)(), IO = TO.shop, uO = (null === (DO = TO.sparkle) || void 0 === DO ? void 0 : DO.id) === MO.id;
      return (0, gS.jsxs)("li", {
        className: TS()("SkyblockLampLightCharm", MO.owned && "Owned", MO.socketed && "Socketed"),
        children: [uO && (0, gS.jsx)(oH, {}, TO.sparkle.count), (0, gS.jsx)("h4", {
          children: MO.name
        }), (0, gS.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: MO.effect
        }), (0, gS.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: MO.lines.map((OO => (0, gS.jsxs)("li", {
            className: TS()("SkyblockLampLightOddsLine", "better" === OO.tone ? "Better" : "worse" === OO.tone ? "Worse" : "Same"),
            children: [(0, gS.jsx)("span", {
              className: "Before",
              children: OO.before
            }), (0, gS.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, gS.jsx)("span", {
              className: "After",
              children: OO.after
            })]
          }, OO.label)))
        }), (0, gS.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: MO.owned ? MO.socketed ? (0, gS.jsxs)(gS.Fragment, {
            children: [(0, gS.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: HO("skyblockGame:lampLightSocketed")
            }), (0, gS.jsx)(ZS.X, {
              disabled: !TO.canCommand,
              ariaLabel: HO("skyblockGame:lampLightRemoveLabel", {
                charm: MO.name
              }),
              onClick: () => {
                SO.socket(null)
              },
              children: HO("skyblockGame:lampLightRemove")
            })]
          }) : (0, gS.jsx)(ZS.f, {
            disabled: !TO.canCommand || !IO.heldRod,
            ariaLabel: HO("skyblockGame:lampLightSocketLabel", {
              charm: MO.name
            }),
            onClick: () => {
              SO.socket(MO.id)
            },
            children: HO("skyblockGame:lampLightSocket")
          }) : (0, gS.jsx)(ZS.f, {
            disabled: !TO.canCommand || !MO.affordable,
            ariaLabel: HO("skyblockGame:lampLightBuyLabel", {
              item: MO.name,
              cost: MO.cost
            }),
            onClick: () => {
              SO.buy(MO.id)
            },
            children: MO.cost
          })
        })]
      })
    }

    function VH(OO) {
      var DO;
      let {
        tint: MO,
        view: TO,
        controller: SO
      } = OO;
      const {
        t: HO
      } = (0, QS.E)();
      return (0, gS.jsxs)("li", {
        className: TS()("SkyblockLampLightTint", MO.wearing && "Wearing"),
        style: {
          "--tint-colour": MO.colour
        },
        children: [(null === (DO = TO.sparkle) || void 0 === DO ? void 0 : DO.id) === MO.id && (0, gS.jsx)(oH, {}, TO.sparkle.count), (0, gS.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, gS.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: MO.name
        }), MO.wearing ? (0, gS.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: HO("skyblockGame:lampLightWearing")
        }) : (0, gS.jsx)(ZS.f, {
          disabled: !TO.canCommand || !MO.owned && !MO.affordable,
          ariaLabel: MO.owned ? HO("skyblockGame:lampLightWearLabel", {
            tint: MO.name
          }) : HO("skyblockGame:lampLightBuyLabel", {
            item: MO.name,
            cost: MO.cost
          }),
          onClick: () => {
            MO.owned ? SO.wearTint(MO.id) : SO.buy(MO.id)
          },
          children: MO.owned ? HO("skyblockGame:lampLightWear") : MO.cost
        })]
      })
    }

    function bH(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(XT, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)(),
        SO = MO.shop;
      return (0, gS.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, gS.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, gS.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: MO.balance
          }), (0, gS.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": MO.releasing,
            className: TS()("SkyblockLampLightSwitch", MO.releasing && "On"),
            disabled: MO.releasing ? "ready" !== MO.status : !MO.canCommand,
            onClick: () => {
              DO.setRelease(!MO.releasing)
            },
            children: [(0, gS.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, gS.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), TO("skyblockGame:lampLightRelease")]
          }), (0, gS.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: TO("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== MO.notice && (0, gS.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: MO.notice
        }), null !== SO && (0, gS.jsxs)(gS.Fragment, {
          children: [(0, gS.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, gS.jsx)("h3", {
              children: TO("skyblockGame:lampLightCharms")
            }), (0, gS.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: SO.oddsFor
            }), (0, gS.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((OO => (0, gS.jsx)("button", {
                type: "button",
                "aria-pressed": MO.situation === OO,
                className: TS()("SkyblockLampLightSituation", MO.situation === OO && "Selected"),
                onClick: () => {
                  DO.setSituation(OO)
                },
                children: TO("open" === OO ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, OO)))
            })]
          }), !SO.heldRod && (0, gS.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: TO("skyblockGame:lampLightHoldRod")
          }), (0, gS.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: SO.charms.map((OO => (0, gS.jsx)(vH, {
              charm: OO,
              view: MO,
              controller: DO
            }, OO.id)))
          }), (0, gS.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, gS.jsx)("h3", {
              children: TO("skyblockGame:lampLightTints")
            })
          }), (0, gS.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, gS.jsxs)("li", {
              className: TS()("SkyblockLampLightTint", "Islands", SO.wearingIslandColours && "Wearing"),
              children: [(0, gS.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, gS.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: TO("skyblockGame:lampLightIslandColours")
              }), SO.wearingIslandColours ? (0, gS.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: TO("skyblockGame:lampLightWearing")
              }) : (0, gS.jsx)(ZS.f, {
                disabled: !MO.canCommand,
                ariaLabel: TO("skyblockGame:lampLightWearLabel", {
                  tint: TO("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  DO.wearTint(null)
                },
                children: TO("skyblockGame:lampLightWear")
              })]
            }), SO.tints.map((OO => (0, gS.jsx)(VH, {
              tint: OO,
              view: MO,
              controller: DO
            }, OO.id)))]
          })]
        })]
      })
    }

    function GH(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(XT, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)();
      return MO.releasing ? (0, gS.jsx)(HS.h, {
        children: (0, gS.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            DO.setRelease(!1)
          },
          children: [(0, gS.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, gS.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [TO("skyblockGame:lampLightReleasing"), " \xb7 ", MO.balance]
          }), (0, gS.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: TO("skyblockGame:lampLightKeepCatches")
          }), null !== MO.gained && (0, gS.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: MO.gained.text
          }, MO.gained.count)]
        })
      }) : null
    }

    function nH(OO) {
      let {
        island: DO,
        view: MO,
        aim: TO
      } = OO;
      const {
        t: SO
      } = (0, QS.E)(), HO = DO.featuredFish;
      return (0, gS.jsxs)("li", {
        className: TS()("SkyblockKeepersChairIsland", `Island-${DO.id}`, DO.favoured && "Aimed", !DO.relit && "Dark"),
        children: [(0, gS.jsx)("h3", {
          children: DO.name
        }), DO.relit && null !== HO ? (0, gS.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, gS.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: SO("skyblockGame:keepersChairTideNotice")
          }), (0, gS.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, gS.jsx)(uS.e, {
              itemName: HO.itemName,
              amount: 0
            })
          }), (0, gS.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: HO.displayName
          })]
        }) : (0, gS.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, gS.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: SO("skyblockGame:keepersChairDark")
          })
        }), DO.relit && (DO.favoured ? (0, gS.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: SO("skyblockGame:keepersChairAimed")
        }) : (0, gS.jsx)(ZS.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !MO.canAim,
          ariaLabel: SO("skyblockGame:keepersChairAimLabel", {
            island: DO.name
          }),
          onClick: () => {
            TO(DO.id)
          },
          children: SO("skyblockGame:keepersChairAim")
        }))]
      }, DO.favoured ? MO.aimedCount : 0)
    }

    function OI(OO) {
      let {
        controller: DO,
        lampLight: MO
      } = OO;
      const TO = (0, LS.g)(aT, DO.getSnapshot()),
        SO = (0, LS.g)(XT, MO.getSnapshot()),
        [HO, IO] = (0, sO.useState)("lamp"),
        {
          t: uO
        } = (0, QS.E)(),
        kO = US();
      if (!TO.enabled) return null;
      const aO = "light" === HO && SO.enabled;
      return (0, gS.jsx)(CS.b, {
        show: TO.open,
        close: DO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: TS()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", aO && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: kO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: uO("skyblockGame:keepersChairTitle")
              }), (0, gS.jsx)("p", {
                children: uO(aO ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              ariaLabel: uO("skyblockGame:keepersChairClose"),
              onClick: DO.dismiss
            })]
          }), SO.enabled && (0, gS.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((OO => (0, gS.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === OO === aO,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === OO === aO ? "true" : void 0,
              className: TS()("SkyblockKeepersChairTab", "light" === OO === aO && "Selected"),
              onClick: () => {
                IO(OO)
              },
              children: [uO("lamp" === OO ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === OO && (0, gS.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: SO.balance
              })]
            }, OO)))
          }), (0, gS.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: aO ? (0, gS.jsx)(bH, {
              controller: MO
            }) : (0, gS.jsx)(DI, {
              view: TO,
              controller: DO
            })
          })]
        })
      })
    }

    function DI(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, QS.E)();
      return (0, gS.jsxs)(gS.Fragment, {
        children: [(0, gS.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: DO.islands.map((OO => (0, gS.jsx)(nH, {
            island: OO,
            view: DO,
            aim: MO.aim
          }, OO.id)))
        }), null !== DO.almanac && (0, gS.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, gS.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: TO("skyblockGame:passageTitle")
          }), (0, gS.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, gS.jsx)(BH, {
              phase: DO.almanac.phase
            }), DO.almanac.phaseName]
          }), (0, gS.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, gS.jsx)(BH, {
              phase: DO.almanac.nextPhase
            }), DO.almanac.next]
          })]
        }), (0, gS.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, gS.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: TO("skyblockGame:keepersChairFavour")
          }), DO.aimed && (0, gS.jsx)(ZS.X, {
            className: "SkyblockKeepersChairRest",
            disabled: !DO.canAim,
            onClick: () => {
              MO.aim(null)
            },
            children: TO("skyblockGame:keepersChairRest")
          })]
        }), null !== DO.status && (0, gS.jsx)("p", {
          className: TS()("SkyblockKeepersChairStatus", "refused" === DO.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: DO.status.text
        })]
      })
    }

    function MI(OO) {
      let {
        controller: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)(), TO = (0, LS.g)(LT, DO.getSnapshot());
      if (!TO.enabled) return null;
      const SO = TO.freshCount > 0 ? MO("skyblockGame:reachLogOpenNews", {
        count: TO.freshCount
      }) : MO("skyblockGame:reachLogOpen");
      return (0, gS.jsx)(HS.h, {
        placement: "statBars",
        children: (0, gS.jsxs)("button", {
          type: "button",
          className: TS()("SkyblockReachLogButton", TO.freshCount > 0 && "HasNews", TO.pending && "Pending"),
          "aria-label": SO,
          title: SO,
          onClick: DO.ask,
          children: [TO.news && (0, gS.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${TO.newsToken}`), (0, gS.jsx)("span", {
            className: TS()("SkyblockReachLogIcon", TO.news && "Jump"),
            "aria-hidden": "true",
            children: (0, gS.jsx)(uS.e, {
              itemName: zT,
              amount: 0
            })
          }, `icon:${TO.newsToken}`), TO.freshCount > 0 && (0, gS.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: TO.freshCount
          })]
        })
      })
    }

    function TI(OO) {
      let {
        gift: DO
      } = OO;
      return (0, gS.jsx)("li", {
        className: TS()("SkyblockRegularsGift", DO.given && "Given"),
        children: DO.text
      })
    }

    function SI(OO) {
      let {
        regular: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)();
      return (0, gS.jsxs)("li", {
        className: TS()("SkyblockRegularsCard", DO.tagged ? "Tagged" : "Untagged", DO.resting && "Resting"),
        children: [(0, gS.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, gS.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: DO.fishName,
            children: (0, gS.jsx)(uS.e, {
              itemName: DO.itemName,
              amount: 0
            })
          }), (0, gS.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, gS.jsx)("h3", {
              children: DO.name
            }), (0, gS.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: DO.fishName
            })]
          })]
        }), (0, gS.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: DO.line
        }), (0, gS.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, gS.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: DO.size
          }), DO.tagged && (0, gS.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: DO.resting ? MO("skyblockGame:regularsResting") : DO.meetings
          })]
        }), (0, gS.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: DO.chance
        }), (0, gS.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: DO.gifts.map((OO => (0, gS.jsx)(TI, {
            gift: OO
          }, OO.text)))
        }), DO.history.length > 0 && (0, gS.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: DO.history.map(((OO, DO) => (0, gS.jsx)("li", {
            children: OO
          }, DO)))
        })]
      })
    }

    function HI(OO) {
      let {
        controller: DO,
        island: MO
      } = OO;
      const {
        t: TO
      } = (0, QS.E)(), SO = (0, LS.g)(lT, DO.getSnapshot()), HO = SO.islands.find((OO => OO.id === MO));
      if (!SO.enabled || void 0 === HO) return null;
      const IO = TO("skyblockGame:regularsOpen");
      return (0, gS.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": IO,
        title: IO,
        onClick: () => {
          DO.openIsland(MO)
        },
        children: [(0, gS.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: TO("skyblockGame:regularsTitle")
        }), HO.regulars.map((OO => (0, gS.jsx)("span", {
          className: TS()("SkyblockRegularsStripIcon", OO.tagged && "Tagged"),
          title: OO.name,
          children: (0, gS.jsx)(uS.e, {
            itemName: OO.itemName,
            amount: 0
          })
        }, OO.id)))]
      })
    }

    function II(OO) {
      var DO;
      let {
        controller: MO
      } = OO;
      const TO = (0, LS.g)(lT, MO.getSnapshot()),
        {
          t: SO
        } = (0, QS.E)(),
        HO = US();
      if (!TO.enabled) return null;
      const IO = null !== (DO = TO.islands.find((OO => OO.id === TO.selected))) && void 0 !== DO ? DO : null;
      return (0, gS.jsx)(CS.b, {
        show: TO.open,
        close: MO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: HO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: SO("skyblockGame:regularsTitle")
              }), (0, gS.jsx)("p", {
                children: SO("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              onClick: MO.dismiss
            })]
          }), (0, gS.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: TO.islands.map((OO => {
              const DO = OO.id === TO.selected;
              return (0, gS.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": DO,
                "data-pad-tab": !0,
                "data-pad-selected": DO ? "true" : void 0,
                className: TS()("SkyblockReachLogTab", `Island-${OO.id}`, DO && "Selected", OO.charm.given && "GoldPage"),
                onClick: () => {
                  MO.selectIsland(OO.id)
                },
                children: (0, gS.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: OO.name
                })
              }, OO.id)
            }))
          }), (0, gS.jsxs)("div", {
            className: TS()("SkyblockRegularsPage", null !== IO && `Island-${IO.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, gS.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: SO("skyblockGame:regularsHow")
            }), null !== IO && (0, gS.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: IO.regulars.map((OO => (0, gS.jsx)(SI, {
                regular: OO
              }, OO.id)))
            })]
          }), null !== IO && (0, gS.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, gS.jsx)("span", {
              className: TS()("SkyblockRegularsCharm", IO.charm.given && "Given"),
              children: IO.charm.text
            })
          })]
        })
      })
    }
    const uI = [{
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
      kI = Array.from({
        length: 6
      }, ((OO, DO) => ({
        "--x": `${(88*(.618034*DO%1)).toFixed(1)}%`,
        "--y": `${(10+37*DO%70).toFixed(1)}%`,
        "--size": 7 + DO % 3 * 3 + "rem",
        "--drift-x": 3 * (DO % 3 - 1) + "rem",
        "--drift-y": 2 * (DO % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + DO % 4 * 3 + "s",
        "--delay": 2.5 * -DO + "s"
      }))),
      aI = Array.from({
        length: 14
      }, ((OO, DO) => ({
        "--left": `${(3+94*((.618034*DO+.3)%1)).toFixed(1)}%`,
        "--size": 4 + DO % 4 * 2 + "px",
        "--sway": DO % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*DO%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*DO%12).toFixed(2)}s`
      }))),
      QI = (0, sO.memo)((function(OO) {
        let {
          island: DO
        } = OO;
        return (0, gS.jsxs)("div", {
          className: TS()("SkyblockReachLogDepths", null !== DO && `Island-${DO}`),
          "aria-hidden": "true",
          children: [uI.map(((OO, DO) => (0, gS.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: OO
          }, `shaft${DO}`))), kI.map(((OO, DO) => (0, gS.jsx)("span", {
            className: TS()("SkyblockReachLogMote", DO % 2 === 1 && "Violet"),
            style: OO
          }, `mote${DO}`))), aI.map(((OO, DO) => (0, gS.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: OO
          }, `bubble${DO}`)))]
        })
      })),
      LI = 100;

    function gI(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)();
      if (null === DO || 0 === DO.total) return null;
      const TO = LI * DO.aspect,
        SO = MO("skyblockGame:hiddenWatersCount", {
          found: DO.found,
          total: DO.total
        });
      return (0, gS.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${MO("skyblockGame:hiddenWatersTitle")}: ${SO}`,
        children: [(0, gS.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${TO}`,
          "aria-hidden": "true",
          children: [DO.islands.map(((OO, DO) => (0, gS.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (OO.left + OO.width / 2) * LI,
            cy: (OO.top + OO.height / 2) * TO,
            rx: OO.width / 2 * LI,
            ry: OO.height / 2 * TO
          }, DO))), DO.pins.map(((OO, DO) => (0, gS.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: OO.left * LI,
            cy: OO.top * TO,
            r: 13
          }, DO)))]
        }), (0, gS.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, gS.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: MO("skyblockGame:hiddenWatersTitle")
          }), (0, gS.jsx)("span", {
            className: DO.found === DO.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: SO
          })]
        })]
      })
    }

    function zI(OO) {
      let {
        view: DO,
        island: MO
      } = OO;
      const {
        t: TO
      } = (0, QS.E)(), SO = null === DO || void 0 === DO ? void 0 : DO.glimpses.get(MO);
      return void 0 === SO || 0 === SO.length ? null : (0, gS.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, gS.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: TO("skyblockGame:hiddenWatersGlimpsed")
        }), (0, gS.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: SO.map((OO => (0, gS.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, gS.jsx)(uS.e, {
              itemName: OO,
              amount: 0
            })
          }, OO)))
        })]
      })
    }
    const EI = ["Bronze", "Silver", "Gold"],
      PI = [{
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
      xI = PI.slice(0, 2);

    function XI(OO) {
      return OO ? PI : xI
    }

    function pI(OO) {
      let {
        fish: DO,
        letGoShown: MO
      } = OO;
      const {
        t: TO
      } = (0, QS.E)();
      return (0, gS.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [EI.map(((OO, MO) => {
          const SO = MO < DO.marks;
          return (0, gS.jsx)("span", {
            className: TS()("SkyblockReachLogPip", OO, SO && "Earned", SO && DO.fresh && MO === DO.marks - 1 && "Newest"),
            title: TO(gT[MO])
          }, OO)
        })), (0, gS.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), XI(MO).map(((OO, MO) => (0, gS.jsx)("span", {
          className: TS()("SkyblockReachLogRibbon", OO.className, !0 === DO.ribbons[MO] && "Earned"),
          title: TO(OO.titleKey)
        }, OO.className)))]
      })
    }

    function wI(OO) {
      let {
        letGoShown: DO,
        haloShown: MO
      } = OO;
      const {
        t: TO
      } = (0, QS.E)();
      return (0, gS.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, gS.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: TO("skyblockGame:reachLogMarks"),
          children: [(0, gS.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), TO("skyblockGame:reachLogLegendMarks")]
        }), XI(DO).map((OO => (0, gS.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: TO(OO.titleKey),
          children: [(0, gS.jsx)("span", {
            className: TS()("SkyblockReachLogRibbon", OO.className, "Earned")
          }), TO(OO.legendKey)]
        }, OO.className))), (0, gS.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: TO("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, gS.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), TO("skyblockGame:reachLogLegendGlimmer")]
        }), MO && (0, gS.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: TO("skyblockGame:reachLogHaloTitle"),
          children: [(0, gS.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), TO("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function CI(OO) {
      let {
        returner: DO
      } = OO;
      return (0, gS.jsxs)("div", {
        className: TS()("SkyblockReachLogReturner", DO.back && "Back"),
        children: [(0, gS.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, gS.jsx)(uS.e, {
            itemName: DO.itemName,
            amount: 0
          })
        }), (0, gS.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: DO.line
        })]
      })
    }

    function ZI(OO) {
      let {
        fish: DO,
        letGoShown: MO
      } = OO;
      const {
        t: TO
      } = (0, QS.E)();
      return (0, gS.jsxs)("li", {
        className: TS()("SkyblockReachLogCard", DO.caught ? "Caught" : "Unknown", DO.marks >= 3 && "GoldCard", DO.fresh && "Fresh", DO.visitor && "Visitor"),
        children: [DO.visitor && (0, gS.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: TO("skyblockGame:reachLogVisitor")
        }), DO.fresh && Array.from({
          length: 4
        }, ((OO, DO) => (0, gS.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, DO))), (0, gS.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [DO.halo && (0, gS.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: TO("skyblockGame:reachLogHaloTitle")
          }), (0, gS.jsx)(uS.e, {
            itemName: DO.itemName,
            amount: 0
          }), DO.glimmer && (0, gS.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: TO("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, gS.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: DO.name
        }), (0, gS.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: DO.chance
        }), (0, gS.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: DO.best
        }), (0, gS.jsx)(pI, {
          fish: DO,
          letGoShown: MO
        })]
      })
    }

    function KI(OO) {
      let {
        page: DO,
        letGoShown: MO,
        hiddenWaters: TO
      } = OO;
      const {
        t: SO
      } = (0, QS.E)();
      return DO.awake ? (0, gS.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: DO.fish.map((OO => (0, gS.jsx)(ZI, {
          fish: OO,
          letGoShown: MO
        }, OO.itemName)))
      }) : (0, gS.jsxs)(gS.Fragment, {
        children: [(0, gS.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: SO("skyblockGame:reachLogAsleep")
        }), (0, gS.jsx)(zI, {
          view: TO,
          island: DO.id
        })]
      })
    }

    function UI(OO) {
      var DO, MO;
      let {
        controller: TO,
        regulars: SO,
        hiddenWaters: HO
      } = OO;
      const IO = (0, LS.g)(LT, TO.getSnapshot()),
        uO = function(OO) {
          return (0, LS.g)(cT, OO.getSnapshot())
        }(HO),
        kO = (0, LS.g)(lT, SO.getSnapshot()),
        {
          t: aO
        } = (0, QS.E)(),
        QO = US();
      if (!IO.enabled) return null;
      const LO = null !== (DO = IO.pages.find((OO => OO.id === IO.selected))) && void 0 !== DO ? DO : null;
      return (0, gS.jsx)(CS.b, {
        show: IO.open,
        close: TO.dismiss,
        togglePointerLock: !1,
        className: TS()("SkyblockSkillsOverlay", kO.open && "SkyblockReachLogUnderLedger"),
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: QO,
          onKeyDown: KS,
          children: [(0, gS.jsx)(QI, {
            island: null !== (MO = null === LO || void 0 === LO ? void 0 : LO.id) && void 0 !== MO ? MO : null
          }), (0, gS.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: aO("skyblockGame:reachLogTitle")
              }), (0, gS.jsx)("p", {
                children: aO("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, gS.jsx)(gI, {
              view: uO
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              onClick: TO.dismiss
            })]
          }), (0, gS.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: IO.pages.map((OO => {
              const DO = OO.id === IO.selected,
                MO = OO.fish.some((OO => OO.fresh));
              return (0, gS.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": DO,
                "data-pad-tab": !0,
                "data-pad-selected": DO ? "true" : void 0,
                className: TS()("SkyblockReachLogTab", `Island-${OO.id}`, DO && "Selected", !OO.awake && "Asleep", OO.gold && "GoldPage", MO && "HasNews"),
                onClick: () => {
                  TO.selectPage(OO.id)
                },
                children: [(0, gS.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: OO.name
                }), OO.awake && (0, gS.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: aO("skyblockGame:reachLogCaughtCount", {
                    caught: OO.caught,
                    total: OO.total
                  })
                })]
              }, OO.id)
            }))
          }), (0, gS.jsxs)("div", {
            className: TS()("SkyblockReachLogPage", null !== LO && `Island-${LO.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== LO && (0, gS.jsx)(KI, {
              page: LO,
              letGoShown: IO.letGoShown,
              hiddenWaters: uO
            }), !0 === (null === LO || void 0 === LO ? void 0 : LO.awake) && null !== LO.returner && (0, gS.jsx)(CI, {
              returner: LO.returner
            }), !0 === (null === LO || void 0 === LO ? void 0 : LO.awake) && (0, gS.jsx)(HI, {
              controller: SO,
              island: LO.id
            })]
          }), (0, gS.jsx)("footer", {
            className: TS()("SkyblockReachLogFooter", null !== LO && `Island-${LO.id}`, !0 === (null === LO || void 0 === LO ? void 0 : LO.gold) && "GoldPage"),
            children: !0 === (null === LO || void 0 === LO ? void 0 : LO.gold) ? (0, gS.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: aO("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, gS.jsxs)(gS.Fragment, {
              children: [(0, gS.jsx)(wI, {
                letGoShown: IO.letGoShown,
                haloShown: !0 === (null === LO || void 0 === LO ? void 0 : LO.fish.some((OO => OO.halo)))
              }), (0, gS.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: aO("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var sI = MO(7774);

    function AI(OO) {
      let {
        conversation: DO,
        completedLabel: MO
      } = OO;
      return (0, gS.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, gS.jsxs)("header", {
          children: [(0, gS.jsx)("h3", {
            children: DO.questName
          }), DO.completed && (0, gS.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: MO
          })]
        }), DO.lines.map((OO => (0, gS.jsx)(sI.e, {
          display: OO.display
        }, OO.key)))]
      })
    }

    function RI(OO) {
      let {
        controller: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)(), TO = (0, LS.g)(BT, DO.getSnapshot()), SO = US();
      if (!TO.enabled) return null;
      const HO = !TO.loading && 0 === TO.conversations.length;
      return (0, gS.jsx)(CS.b, {
        show: TO.open,
        close: DO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: SO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: MO("skyblockDialogue:title")
              }), (0, gS.jsx)("p", {
                children: MO("skyblockDialogue:intro")
              })]
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              onClick: DO.dismiss
            })]
          }), (0, gS.jsxs)("div", {
            className: TS()("SkyblockDialogueBody", {
              SingleColumn: null !== TO.questFocus || 0 === TO.characters.length
            }),
            children: [null === TO.questFocus && TO.characters.length > 0 && (0, gS.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: TO.characters.map((OO => (0, gS.jsx)(ZS.f, {
                className: TS()("SkyblockDialogueCharacter", {
                  Selected: OO.selected
                }),
                onClick: () => {
                  DO.selectCharacter(OO.id)
                },
                children: (0, gS.jsx)(kS.d, {
                  text: OO.styling
                })
              }, OO.id)))
            }), (0, gS.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== TO.questFocus && (0, gS.jsx)(ZS.f, {
                className: "SkyblockDialogueBack",
                onClick: DO.showCharacters,
                children: MO("skyblockDialogue:allCharacters")
              }), TO.loading && (0, gS.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: MO("skyblockDialogue:loading")
              }), HO && (0, gS.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: MO(null === TO.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), TO.conversations.map((OO => (0, gS.jsx)(AI, {
                conversation: OO,
                completedLabel: TO.completedLabel
              }, OO.questId)))]
            })]
          })]
        })
      })
    }

    function jI(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(vT, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)(),
        SO = US();
      return MO.enabled ? (0, gS.jsx)(CS.b, {
        show: MO.open,
        close: DO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: SO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: TO("skyblockGame:autographBook")
              }), (0, gS.jsx)("p", {
                children: TO("skyblockGame:autographBookIntro")
              })]
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              onClick: DO.dismiss
            })]
          }), (0, gS.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, gS.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, gS.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, gS.jsx)("strong", {
                  children: MO.total
                }), (0, gS.jsx)("span", {
                  children: TO("skyblockGame:autographTotal")
                })]
              }), (0, gS.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, gS.jsx)("strong", {
                  children: MO.rankTotal
                }), (0, gS.jsx)("span", {
                  children: TO("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === MO.entries.length ? (0, gS.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: TO("skyblockGame:autographBookEmpty")
            }) : (0, gS.jsx)("ul", {
              className: "SkyblockAutographList",
              children: MO.entries.map((OO => (0, gS.jsxs)("li", {
                className: TS()("SkyblockAutograph", {
                  Ranked: null !== OO.rank
                }),
                style: null === OO.rank ? void 0 : {
                  color: OO.rank.colour
                },
                children: [null !== OO.rank && (0, gS.jsx)(JS.b, {
                  className: "SkyblockAutographRankIcon",
                  name: OO.rank.icon,
                  kit: (0, JS.e)(OO.rank.icon)
                }), (0, gS.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, gS.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: OO.name
                  }), (0, gS.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== OO.rank && (0, gS.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: OO.rank.label
                    }), (0, gS.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: OO.signedOn
                    })]
                  })]
                })]
              }, OO.key)))
            })]
          })]
        })
      }) : null
    }
    const eI = (0, sO.memo)((function(OO) {
        let {
          controller: DO
        } = OO;
        return (0, gS.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: DO.display.mountWaypoint,
          children: [(0, gS.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, gS.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, gS.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, gS.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, gS.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, gS.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      yI = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function iI(OO) {
      return "next" === OO.phase ? "\u2192" : yI[OO.kind]
    }
    const YI = (0, sO.memo)((function(OO) {
      let {
        controller: DO,
        display: MO
      } = OO;
      const TO = (0, LS.g)(oD, DO.getNotificationSnapshot()),
        [SO, HO] = (0, sO.useState)(!1);
      return (0, LS.f)("qteStateUpdated", (OO => {
        HO(OO.isActive)
      })), (0, gS.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (SO ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [TO && (0, gS.jsxs)("div", {
          className: `SkyblockQuestNotification ${TO.kind} ${TO.phase}`,
          style: {
            "--quest-notification-duration": `${TO.durationMs}ms`,
            ...TO.accent && {
              "--quest-notification-accent": TO.accent
            }
          },
          children: [(0, gS.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (TO.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, gS.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: iI(TO)
            }), TO.iconItem && (0, gS.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, gS.jsx)(uS.e, {
                itemName: TO.iconItem,
                amount: 0
              })
            })]
          }), (0, gS.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, gS.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: TO.title
            }), (0, gS.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, gS.jsx)(NS.e, {
                text: TO.name
              })
            }), TO.description && (0, gS.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, gS.jsx)(NS.e, {
                text: TO.description
              })
            }), TO.reward && (0, gS.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, gS.jsx)(NS.e, {
                text: TO.reward
              })
            })]
          })]
        }, TO.token), (null === TO || void 0 === TO ? void 0 : TO.waypointNameKey) && (0, gS.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": TO.waypointNameKey,
          "data-notification-token": TO.token,
          ref: MO.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${TO.token}`)]
      })
    }));

    function WI(OO) {
      const DO = parseInt(OO.replace("#", ""), 16);
      return `${DO>>16&255}, ${DO>>8&255}, ${255&DO}`
    }
    const fI = (0, sO.memo)((function(OO) {
      let {
        controller: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)(), TO = (0, LS.g)(CM, DO.getSnapshot());
      if (!TO) return null;
      const SO = "arrival" === TO.phase;
      return (0, gS.jsxs)("div", {
        className: TS()("SkyblockPortalTransit", {
          Departure: !SO,
          Arrival: SO
        }),
        style: {
          "--portal-rgb": WI(TO.colour),
          "--portal-duration": `${TO.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, gS.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, gS.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            DO.finishArrival(TO.token)
          }
        }), (0, gS.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, gS.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !SO && (0, gS.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: MO("skyblockGame:portalTransitHeading")
          }), (0, gS.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: MO(TO.zoneNameKey)
          })]
        })]
      }, TO.token)
    }));

    function NI() {
      const OO = document.querySelector(".SkyblockHudCoins"),
        DO = null === OO || void 0 === OO ? void 0 : OO.getBoundingClientRect();
      return DO && DO.width > 0 ? {
        x: DO.left + Math.min(DO.width, 24) / 2,
        y: DO.top + DO.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function lI(OO) {
      return {
        x: OO.left + OO.width / 2,
        y: OO.top + OO.height / 2
      }
    }

    function dI() {
      var OO;
      const DO = null === (OO = document.querySelector(".HotBar")) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
      return DO && DO.width > 0 ? lI(DO) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function qI(OO) {
      let {
        items: DO,
        origins: MO,
        target: TO
      } = OO;
      return (0, gS.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: DO.map(((OO, DO) => {
          const SO = MO[DO];
          return (0, gS.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${SO.x}px`,
              top: `${SO.y}px`,
              "--item-dx": TO.x - SO.x + "px",
              "--item-dy": TO.y - SO.y + "px",
              "--item-delay": 2e3 + 160 * DO + "ms",
              "--item-flight": "700ms"
            },
            children: (0, gS.jsx)(uS.e, {
              itemName: OO.dailyRewardItemName,
              amount: 0
            })
          }, OO.dailyRewardItemName)
        }))
      })
    }

    function hI(OO, DO) {
      const MO = -Math.PI / 2 + 1.25 * (OO / (DO - 1) * 2 - 1),
        TO = 70 + OO % 3 * 22;
      return {
        x: Math.cos(MO) * TO,
        y: Math.sin(MO) * TO * .7
      }
    }

    function rI(OO) {
      let {
        origin: DO,
        target: MO,
        count: TO
      } = OO;
      const SO = [];
      for (let HO = 0; HO < TO; HO++) {
        const OO = hI(HO, TO);
        SO.push((0, gS.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${DO.x}px`,
            top: `${DO.y}px`,
            "--coin-bx": `${OO.x}px`,
            "--coin-by": `${OO.y}px`,
            "--coin-dx": MO.x - DO.x + "px",
            "--coin-dy": MO.y - DO.y + "px",
            "--coin-delay": `${RM(HO,TO)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, gS.jsx)(uS.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, HO))
      }
      return (0, gS.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: SO
      })
    }

    function cI(OO) {
      let {
        day: DO
      } = OO;
      const MO = AO[DO - 1];
      return (0, gS.jsxs)(gS.Fragment, {
        children: [(0, gS.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, gS.jsx)(uS.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, aS.f)(MO.dailyRewardCoins)]
        }), MO.dailyRewardItems.map((OO => (0, gS.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, gS.jsx)(uS.e, {
            itemName: OO.dailyRewardItemName,
            amount: 0
          }), "\xd7", OO.dailyRewardItemAmount]
        }, OO.dailyRewardItemName)))]
      })
    }

    function JI(OO) {
      let {
        day: DO
      } = OO;
      const MO = jO(DO);
      return (0, gS.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: AO.map(((OO, TO) => {
          const SO = TO + 1;
          return (0, gS.jsxs)("li", {
            className: TS()("SkyblockDailyRewardTile", {
              Claimed: SO < DO && SO !== MO,
              Today: SO === DO,
              Tomorrow: SO === MO,
              Jackpot: SO === RO
            }),
            children: [(0, gS.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: SO
            }), (0, gS.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, gS.jsx)(uS.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, aS.f)(OO.dailyRewardCoins)]
            }), OO.dailyRewardItems.map((OO => (0, gS.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, gS.jsx)(uS.e, {
                itemName: OO.dailyRewardItemName,
                amount: 0
              }), "\xd7", OO.dailyRewardItemAmount]
            }, OO.dailyRewardItemName)))]
          }, SO)
        }))
      })
    }

    function BI(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)(), TO = (0, sO.useRef)(null), SO = (0, sO.useRef)(null), [HO, IO] = (0, sO.useState)(null);
      (0, sO.useLayoutEffect)((() => {
        var OO;
        const DO = null === (OO = TO.current) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
        if (DO) {
          var MO, HO;
          const OO = Array.from(null !== (MO = null === (HO = SO.current) || void 0 === HO ? void 0 : HO.children) && void 0 !== MO ? MO : [], (OO => lI(OO.getBoundingClientRect())));
          IO({
            origin: lI(DO),
            target: NI(),
            itemOrigins: OO,
            itemTarget: dI()
          })
        }
      }), []);
      const uO = jO(DO.day),
        kO = function(OO, DO) {
          const [MO, TO] = (0, sO.useState)((() => (0, WD.c)() ? OO : 0));
          return (0, sO.useEffect)((() => {
            if ((0, WD.c)()) return;
            const MO = performance.now();
            let SO = 0;
            const HO = IO => {
              const uO = Math.min(Math.max((IO - MO) / DO, 0), 1);
              TO(Math.round(OO * (1 - (1 - uO) ** 3))), uO < 1 && (SO = requestAnimationFrame(HO))
            };
            return SO = requestAnimationFrame(HO), () => {
              cancelAnimationFrame(SO)
            }
          }), [OO, DO]), MO
        }(DO.coins, 450);
      return (0, gS.jsxs)("div", {
        className: TS()("SkyblockDailyReward", {
          Jackpot: DO.day === RO
        }),
        style: {
          "--daily-duration": `${DO.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, gS.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, gS.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, gS.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, gS.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: MO("skyblockGame:dailyRewardTitle")
            }), (0, gS.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: MO("skyblockGame:dailyRewardDay", {
                day: String(DO.day)
              })
            })]
          }), (0, gS.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: TO,
            children: [(0, gS.jsx)(uS.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, gS.jsxs)("span", {
              children: ["+", (0, aS.f)(kO)]
            })]
          }), DO.items.length > 0 && (0, gS.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: SO,
            children: DO.items.map((OO => (0, gS.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, gS.jsx)(uS.e, {
                itemName: OO.dailyRewardItemName,
                amount: 0
              }), "\xd7", OO.dailyRewardItemAmount]
            }, OO.dailyRewardItemName)))
          }), (0, gS.jsx)(JI, {
            day: DO.day
          }), (0, gS.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [MO("skyblockGame:dailyRewardComeBack"), (0, gS.jsx)(cI, {
              day: uO
            })]
          })]
        }), null !== HO && (0, gS.jsx)(rI, {
          origin: HO.origin,
          target: HO.target,
          count: DO.flyingCoins
        }), null !== HO && HO.itemOrigins.length === DO.items.length && (0, gS.jsx)(qI, {
          items: DO.items,
          origins: HO.itemOrigins,
          target: HO.itemTarget
        })]
      })
    }
    const mI = (0, sO.memo)((function(OO) {
        let {
          controller: DO
        } = OO;
        const MO = (0, LS.g)(UM, DO.getSnapshot());
        return MO ? (0, gS.jsx)(BI, {
          view: MO
        }, MO.token) : null
      })),
      FI = "Gold Coin";

    function tI(OO) {
      return 650 + 220 * OO
    }

    function oI(OO) {
      return {
        "--letter-delay": `${tI(OO)}ms`,
        "--letter-land": `${tI(OO)+300}ms`
      }
    }

    function vI(OO) {
      let {
        letterCount: DO
      } = OO;
      return (0, gS.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, gS.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, gS.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, gS.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: DO
        }, ((OO, DO) => (0, gS.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: oI(DO),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, DO)))]
      })
    }

    function VI(OO) {
      var DO, MO, TO;
      let {
        letter: SO,
        index: HO
      } = OO;
      const {
        t: IO
      } = (0, QS.E)(), uO = null !== (DO = null === (MO = SO.items[0]) || void 0 === MO ? void 0 : MO.itemName) && void 0 !== DO ? DO : FI;
      return (0, gS.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: oI(HO),
        children: [(0, gS.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, gS.jsx)(uS.e, {
            itemName: uO,
            amount: 0
          })
        }), (0, gS.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: IO(SO.reasonKey, null !== (TO = SO.reasonParams) && void 0 !== TO ? TO : void 0)
        }), (0, gS.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [SO.coins > 0 && (0, gS.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, gS.jsx)(uS.e, {
              itemName: FI,
              amount: 0
            }), "+", (0, aS.f)(SO.coins)]
          }), SO.items.map(((OO, DO) => (0, gS.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, gS.jsx)(uS.e, {
              itemName: OO.itemName,
              amount: 0
            }), OO.label, " \xd7", OO.amount]
          }, DO)))]
        })]
      })
    }

    function bI(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)();
      return (0, gS.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${DO.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${tI(DO.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, gS.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, gS.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, gS.jsx)(vI, {
              letterCount: DO.letters.length
            }), (0, gS.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: MO("skyblockGame:mailboxTitle")
            })]
          }), (0, gS.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: DO.letters.map(((OO, DO) => (0, gS.jsx)(VI, {
              letter: OO,
              index: DO
            }, DO)))
          }), DO.more > 0 && (0, gS.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: MO("skyblockGame:mailboxMore", {
              count: String(DO.more)
            })
          })]
        })
      })
    }
    const GI = (0, sO.memo)((function(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(eM, DO.getSnapshot());
      return MO ? (0, gS.jsx)(bI, {
        view: MO
      }, MO.token) : null
    }));

    function nI(OO) {
      let {
        controller: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)(), TO = (0, LS.g)(wT, DO.getSnapshot());
      if (null === TO) return null;
      const SO = TO.fullSet ? "empty" === TO.fuelState ? {
        text: MO("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: MO("skyblockGame:magmawardHudFullSet", {
          worn: String(TO.wornCount)
        }),
        tone: "partial"
      };
      return (0, gS.jsx)(HS.h, {
        placement: "statBars",
        children: (0, gS.jsxs)("div", {
          className: TS()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${TO.fuelState}`, {
            "SkyblockMagmawardHud-partial": !TO.fullSet,
            "SkyblockMagmawardHud-armed": TO.fullSet && "empty" !== TO.fuelState
          }),
          children: [null !== TO.flare && (0, gS.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${TO.flare}`
          }, `flare:${TO.flareToken}`), (0, gS.jsx)("div", {
            className: TS()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: TO.setLit
            }),
            children: TO.pieces.map(((OO, DO) => (0, gS.jsx)("div", {
              className: TS()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: OO.worn,
                SkyblockMagmawardPieceJustWorn: OO.justWorn
              }),
              children: (0, gS.jsx)(uS.e, {
                itemName: OO.itemName,
                amount: 0
              })
            }, `${DO}:${OO.wornToken}`)))
          }, `pieces:${TO.setLitToken}`), (0, gS.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, gS.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, gS.jsxs)("div", {
              className: TS()("SkyblockMagmawardFuelCounter", TO.pulse && `SkyblockMagmawardFuelCounter-${TO.pulse}`),
              children: [(0, gS.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, gS.jsx)(uS.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, gS.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: TO.fuel
              })]
            }, `counter:${TO.pulseToken}`), "burn" === TO.pulse && (0, gS.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${TO.pulseToken}`)]
          }), SO && (0, gS.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${SO.tone} SmallTextBold`,
            children: SO.text
          })]
        })
      })
    }

    function Ou(OO) {
      let {
        controller: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, QS.E)(), SO = (0, LS.g)(ZT, DO.getSnapshot());
      return null === SO ? null : (0, gS.jsx)(HS.h, {
        placement: "statBars",
        children: (0, gS.jsxs)("div", {
          className: TS()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: SO.inRange
          }),
          style: {
            "--glowtide-colour": SO.colour
          },
          "aria-label": MO("skyblockGame:glowtideChipLabel"),
          children: [(0, gS.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), SO.inRange ? (0, gS.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: MO("skyblockGame:glowtideChipInRange")
          }, `call:${SO.inRangeToken}`) : (0, gS.jsxs)(gS.Fragment, {
            children: [(0, gS.jsx)("div", {
              ref: DO.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, gS.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: MO("skyblockGame:waypointDistance", {
                distance: ZO(SO.distance, TO.code)
              })
            })]
          })]
        })
      })
    }

    function Du(OO) {
      let {
        controller: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)(), TO = (0, LS.g)(UT, DO.getSnapshot());
      return null === TO ? null : (0, gS.jsx)(HS.h, {
        placement: "statBars",
        children: (0, gS.jsxs)("div", {
          className: TS()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: TO.full
          }),
          "aria-label": MO("skyblockGame:glowMeterLabel", {
            fill: String(TO.fill),
            capacity: String(TO.capacity)
          }),
          children: [TO.burst && (0, gS.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${TO.burstToken}`), (0, gS.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, gS.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${TO.ratio})`
              }
            }), TO.gained && (0, gS.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${TO.gainToken}`), TO.full && Array.from({
              length: 5
            }, ((OO, DO) => (0, gS.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, DO)))]
          }), TO.full && TO.rares.map((OO => (0, gS.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, gS.jsx)(uS.e, {
              itemName: OO,
              amount: 0
            })
          }, OO))), TO.ready && (0, gS.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, gS.jsx)("span", {
              children: MO("skyblockGame:glowMeterReady")
            })
          }, `ready:${TO.fullToken}`)]
        })
      })
    }

    function Mu(OO) {
      let {
        controller: DO
      } = OO;
      const {
        t: MO
      } = (0, QS.E)(), TO = (0, LS.g)(AT, DO.getSnapshot());
      if (null === TO) return null;
      const SO = "waiting" === TO.phase,
        HO = {
          animationDuration: `${TO.waitMs}ms`,
          animationDelay: -TO.elapsedMs + "ms"
        },
        IO = SO ? void 0 : {
          animationDuration: `${TO.waitMs}ms`
        };
      return (0, gS.jsxs)("div", {
        className: SO ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [SO && (0, gS.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((OO, DO) => (0, gS.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, DO))), (0, gS.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: HO
          }), (0, gS.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, gS.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, gS.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: HO
            })]
          }), (0, gS.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, gS.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: IO,
          children: MO(TO.line)
        }, TO.lineIndex)]
      }, TO.token)
    }

    function Tu(OO) {
      let {
        chart: DO,
        showHere: MO,
        className: TO
      } = OO;
      return (0, gS.jsx)("div", {
        className: TS()("SkyblockTideChartGrid", TO, null !== DO.pictureName && "Complete"),
        "aria-hidden": "true",
        children: DO.cells.map(((OO, TO) => {
          const SO = 0 !== (DO.pulseCells & 1 << TO),
            HO = DO.castCell === TO;
          return (0, gS.jsx)("span", {
            className: TS()("SkyblockTideChartCell", `Cell-${OO}`, SO && "Pulse", HO && "Cast", MO && DO.hereCell === TO && "Here")
          }, `${TO}:${SO?`p${DO.pulseToken}`:""}:${HO?`c${DO.castToken}`:""}`)
        }))
      })
    }

    function Su(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(jT, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)(),
        SO = MO.chip;
      if (!MO.enabled || null === SO) return null;
      const HO = TO("skyblockGame:tideChartsChipLabel", {
        island: SO.islandName,
        lit: String(SO.lit),
        ink: String(SO.ink)
      });
      return (0, gS.jsx)(HS.h, {
        placement: "statBars",
        children: (0, gS.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: TS()("SkyblockTideChartsChip", MO.open && "Open", null !== SO.pictureName && "Complete"),
          "aria-label": HO,
          title: HO,
          onMouseDown: OO => {
            OO.preventDefault()
          },
          onClick: DO.toggle,
          children: [(0, gS.jsx)(Tu, {
            chart: SO,
            showHere: !1,
            className: "Mini"
          }), (0, gS.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [SO.lit, "/", SO.ink]
          })]
        })
      })
    }

    function Hu(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, LS.g)(jT, DO.getSnapshot()),
        {
          t: TO
        } = (0, QS.E)(),
        SO = US(),
        HO = MO.card;
      return MO.enabled && null !== HO ? (0, gS.jsx)(CS.b, {
        show: MO.open,
        close: DO.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, gS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: SO,
          onKeyDown: KS,
          children: [(0, gS.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, gS.jsxs)("div", {
              children: [(0, gS.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: TO("skyblockGame:tideChartsTitle")
              }), (0, gS.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: TO("skyblockGame:tideChartsIntro")
              })]
            }), (0, gS.jsx)(ZS.k, {
              padIgnore: !0,
              ariaLabel: TO("skyblockGame:tideChartsClose"),
              onClick: DO.dismiss
            })]
          }), MO.tabs.length > 1 && (0, gS.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": TO("skyblockGame:tideChartsIslands"),
            children: MO.tabs.map((OO => (0, gS.jsx)("button", {
              type: "button",
              className: TS()("SkyblockTideChartsTab", OO.selected && "Selected"),
              "aria-pressed": OO.selected,
              onClick: () => {
                DO.bg(OO.island)
              },
              children: OO.name
            }, OO.island)))
          }), (0, gS.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, gS.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": HO.gridLabel,
              children: (0, gS.jsx)(Tu, {
                chart: HO,
                showHere: !0,
                className: "Large"
              })
            }), (0, gS.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, gS.jsx)("h3", {
                children: HO.islandName
              }), (0, gS.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: HO.litText
              }), null === HO.pictureName ? (0, gS.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: TO("skyblockGame:tideChartsPictureHidden")
              }) : (0, gS.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: TO("skyblockGame:tideChartsPictureRevealed", {
                  picture: HO.pictureName
                })
              }, HO.pictureName), (0, gS.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, gS.jsxs)("li", {
                  children: [(0, gS.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), TO("skyblockGame:tideChartsLegendLit")]
                }), (0, gS.jsxs)("li", {
                  children: [(0, gS.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), TO("skyblockGame:tideChartsLegendClear")]
                }), null !== HO.hereCell && (0, gS.jsxs)("li", {
                  children: [(0, gS.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), TO("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, gS.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, gS.jsx)("span", {
                  children: MO.turnsText
                }), (0, gS.jsx)("span", {
                  children: MO.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var Iu = MO(1357);

    function uu(OO) {
      var DO;
      let {
        controller: MO
      } = OO;
      const {
        selectedLanguage: TO
      } = (0, QS.E)(), SO = TO.code;
      (0, sO.useEffect)((() => {
        MO.setTranslator(((OO, DO) => (0, QS.z)(SO, OO, DO)), SO, ((OO, DO) => (0, QS.s)(SO, OO, DO)))
      }), [MO, SO]);
      const HO = (0, LS.g)(QO, MO.map.getSnapshot()),
        IO = null !== (0, Iu.u)();
      return (0, gS.jsxs)(gS.Fragment, {
        children: [(0, gS.jsx)(YI, {
          controller: MO.quests,
          display: MO.navigation.display
        }), HO.enabled && !IO && (0, gS.jsx)(YS, {
          controller: MO.navigation
        }), (0, gS.jsx)(zS, {
          controller: MO,
          minimap: HO.enabled && (null === (DO = HO.presentation) || void 0 === DO ? void 0 : DO.minimap) && (0, gS.jsx)(iS, {
            view: HO.presentation.minimap,
            navigation: MO.navigation,
            controller: MO.map
          }),
          children: (0, gS.jsx)(cS, {
            controller: MO.quests,
            surface: "hud"
          })
        }), (0, gS.jsx)(eI, {
          controller: MO.navigation
        }), (0, gS.jsx)(fI, {
          controller: MO.portalTransit
        }), (0, gS.jsx)(mI, {
          controller: MO.dailyReward
        }), (0, gS.jsx)(GI, {
          controller: MO.mailbox
        }), (0, gS.jsx)(nI, {
          controller: MO.magmaward
        }), (0, gS.jsx)(Ou, {
          controller: MO.glowtide
        }), (0, gS.jsx)(mH, {
          controller: MO.passage
        }), (0, gS.jsx)(Su, {
          controller: MO.tideCharts
        }), (0, gS.jsx)(Du, {
          controller: MO.glowMeter
        }), (0, gS.jsx)(MI, {
          controller: MO.reachLog
        }), (0, gS.jsx)(Mu, {
          controller: MO.hushWait
        }), (0, gS.jsx)(GH, {
          controller: MO.lampLight
        }), (0, gS.jsx)(WS, {
          controller: MO.skills,
          surface: "hud"
        })]
      })
    }

    function ku(OO) {
      let {
        controller: DO
      } = OO;
      return (0, gS.jsxs)(gS.Fragment, {
        children: [(0, gS.jsx)(yS, {
          controller: DO.map,
          navigation: DO.navigation
        }), (0, gS.jsx)(WS, {
          controller: DO.skills,
          surface: "menu"
        }), (0, gS.jsx)(cS, {
          controller: DO.quests,
          surface: "menu"
        }), (0, gS.jsx)(ZH, {
          controller: DO.dungeons
        }), (0, gS.jsx)(sH, {
          controller: DO.collections
        }), (0, gS.jsx)(jH, {
          controller: DO.questGraph
        }), (0, gS.jsx)(WH, {
          controller: DO.forge
        }), (0, gS.jsx)(JH, {
          controller: DO.smuggler
        }), (0, gS.jsx)(OI, {
          controller: DO.keepersChair,
          lampLight: DO.lampLight
        }), (0, gS.jsx)(UI, {
          controller: DO.reachLog,
          regulars: DO.regulars,
          hiddenWaters: DO.hiddenWaters
        }), (0, gS.jsx)(II, {
          controller: DO.regulars
        }), (0, gS.jsx)(tH, {
          controller: DO.passage
        }), (0, gS.jsx)(Hu, {
          controller: DO.tideCharts
        }), (0, gS.jsx)(RI, {
          controller: DO.dialogue
        }), (0, gS.jsx)(jI, {
          controller: DO.autographs
        })]
      })
    }
    var au = MO(13260);
    const Qu = dM + mM;

    function Lu(OO, DO) {
      const MO = [{
        sound: "rpgKnifeSlice1",
        beat: dM,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: dM,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: dM,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: dM,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: dM,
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
        bg: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Qu + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        bg: !0,
        beat: Qu + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Qu + 60,
        lead: 180,
        volume: .5 + .06 * OO,
        rate: .82 + .07 * OO
      }];
      return OO >= 4 && MO.push({
        sound: "exp_levelup",
        beat: Qu + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), DO && MO.push({
        sound: "trumpetFlare",
        beat: Qu + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), MO.push({
        sound: "harp_pling",
        beat: qM,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), MO
    }
    class gu {
      constructor(OO) {
        this.deps = OO, this.pending = new Map, this.localHook = null
      }
      hookWaiting(OO, DO) {
        this.pending.delete(OO);
        const MO = this.deps.now();
        if (null === DO) {
          var TO;
          if ((null === (TO = this.localHook) || void 0 === TO ? void 0 : TO.hookId) === OO) {
            const OO = MO >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(OO)
          }
          return
        }
        const SO = MO + DO;
        this.settle(OO, SO) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(OO, {
          untilMs: MO + 1e3,
          biteAtMs: SO
        }))
      }
      getLocalHook() {
        var OO, DO;
        return null !== (OO = null === (DO = this.localHook) || void 0 === DO ? void 0 : DO.hookId) && void 0 !== OO ? OO : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const OO = this.deps.now();
        for (const [DO, {
            untilMs: MO,
            biteAtMs: TO
          }] of this.pending)(this.settle(DO, TO) || OO > MO) && this.pending.delete(DO)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(OO, DO) {
        const MO = this.deps.getLineOwner(OO);
        if (null === MO) return !1;
        if (!this.deps.isLocalPlayer(MO)) return !0;
        if (this.localHook = {
            hookId: OO,
            biteAtMs: DO
          }, !this.deps.isHushWaiting()) {
          const [DO, MO] = this.deps.getHookPosition(OO);
          this.deps.onCastLanded(DO, MO)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var zu = MO(3911);
    const Eu = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Pu = {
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
    class xu {
      constructor(OO) {
        this.deps = OO, this.tell = null
      }
      receiveTell(OO) {
        let {
          biteTellTier: DO
        } = OO;
        this.tell = {
          tier: DO,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(OO) {
        const DO = this.tell;
        if (this.tell = null, !OO) return;
        const MO = null !== DO && this.deps.now() - DO.atMs <= 3e3 ? DO.tier : 0;
        this.deps.vibrate(Eu[MO])
      }
      burstAtHook() {
        const OO = this.tell,
          DO = this.deps.getLocalHookPosition();
        null === OO || OO.burst || null === DO || (OO.burst = !0, this.deps.playParticles(function(OO, DO) {
          let [MO, TO, SO] = DO;
          const {
            count: HO,
            rise: IO,
            colour: uO
          } = Pu[OO], [kO, aO, QO] = uO;
          return {
            texture: "glint",
            pos1: [MO - .3, TO, SO - .3],
            pos2: [MO + .3, TO + .2, SO + .3],
            dir1: [-.6, IO, -.6],
            dir2: [.6, 1.4 * IO, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: HO,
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
              minColor: [kO, aO, QO, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [kO, aO, QO, 0],
              maxColor: [kO, aO, QO, 0]
            }],
            blendMode: zu.h.Add,
            hideDist: 48
          }
        }(OO.tier, DO)))
      }
    }
    var Xu = MO(1540),
      pu = MO(2605),
      wu = MO(27),
      Cu = MO(66838),
      Zu = MO(861);
    const Ku = Zu.g.mg * Zu.g.playerEyeToHeightRatio;
    class Uu {
      constructor(OO) {
        this.host = OO, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      iL(OO) {
        this.lava = OO, this.nextUpdateAt = 0
      }
      fL() {
        var OO;
        const DO = this.host.now();
        if (DO < this.nextUpdateAt) return;
        this.nextUpdateAt = DO + 250;
        const MO = this.host.playerPosition(),
          TO = MO && this.findNearest([MO[0], MO[1] + Ku, MO[2]]);
        if (!TO || TO.distance >= 40) return void this.stop();
        const SO = .5 * Math.min(1, (40 - TO.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(SO) : this.loop = this.host.play("lavaFlow", SO, TO.position, 40 + Ku, 9, !0), null === (OO = this.loop) || void 0 === OO || OO.setPosition(TO.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var OO;
        null === (OO = this.loop) || void 0 === OO || OO.stop(), this.loop = null
      }
      findNearest(OO) {
        let DO = -1,
          MO = 1 / 0;
        for (let TO = 0; TO < this.lava.length; TO += 3) {
          const SO = this.lava[TO] - OO[0],
            HO = this.lava[TO + 1] - OO[1],
            IO = this.lava[TO + 2] - OO[2],
            uO = SO * SO + HO * HO + IO * IO;
          uO < MO && (MO = uO, DO = TO)
        }
        return DO < 0 ? null : {
          position: [this.lava[DO], this.lava[DO + 1], this.lava[DO + 2]],
          distance: Math.sqrt(MO)
        }
      }
    }
    var su = MO(2738),
      Au = MO(66467);
    const Ru = {
      "Grey Portal": "Gray"
    };
    for (const Nu of gO.Tc) Ru[`${Nu} Portal`] = Nu;
    const ju = Object.keys(Ru),
      eu = Object.fromEntries(ju.map((OO => [OO, (0, gO.X)(gO.H[`${(0,gO.Qd)(Ru[OO])}Team`])])));
    Object.fromEntries(ju.map((OO => [OO, gO.H[`${(0,gO.Qd)(Ru[OO])}UiText`]])));
    class yu {
      constructor(OO, DO) {
        this.presentation = OO, this.portal = DO, this.unlocked = void 0
      }
      iL(OO) {
        const DO = !1 === this.unlocked && OO;
        this.unlocked = OO, this.fL();
        const {
          min: MO,
          max: TO,
          unlockedBlock: SO
        } = this.portal;
        if (DO && this.presentation.hasChunk(...MO)) {
          const [OO, DO, HO] = eu[SO];
          this.presentation.playParticles({
            pos1: [...MO],
            pos2: TO.map((OO => OO + 1)),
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
              minColor: [OO, DO, HO, 1],
              maxColor: [Math.min(255, OO + 55), Math.min(255, DO + 55), Math.min(255, HO + 90), 1]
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
      fL() {
        var OO;
        const DO = this.unlocked ? this.portal.unlockedBlock : null !== (OO = this.portal.lockedBlock) && void 0 !== OO ? OO : "Light Gray Portal",
          {
            min: MO,
            max: TO
          } = this.portal;
        for (let SO = MO[0]; SO <= TO[0]; SO++)
          for (let OO = MO[1]; OO <= TO[1]; OO++)
            for (let HO = MO[2]; HO <= TO[2]; HO++) this.presentation.hasChunk(SO, OO, HO) && this.presentation.Xp(SO, OO, HO) !== DO && this.presentation.Tg(SO, OO, HO, DO)
      }
    }
    var iu = MO(1372),
      Yu = MO(66906);
    MO(66892);
    const Wu = {
        farming_1: {
          raises: OO => "NPC" === OO.type && "chef" === OO.variation,
          rise: .4
        },
        fishing_1: {
          raises: OO => "Draugr Warper" === OO.type,
          rise: .4
        }
      },
      fu = (OO, DO, MO, TO) => {
        let {
          localPlayerId: HO
        } = TO;
        const IO = new DS({
          translate: (OO, DO) => (0, QS.z)(Xu.d.get().getCurrentLanguageCode(), OO, DO),
          translateWithIcons: (OO, DO) => (0, QS.s)(Xu.d.get().getCurrentLanguageCode(), OO, DO),
          setMenuOpen: OO => {
            OO ? (0, tO.D)() : (0, tO.l)()
          },
          dismissMenu: tO.o,
          publishSkills: OO => {
            oO.k.kL(JD, OO, !0)
          },
          publishQuests: OO => {
            oO.k.kL(tD, OO, !0)
          },
          publishQuestNotification: OO => {
            oO.k.kL(oD, OO, !0)
          },
          publishDungeons: OO => {
            oO.k.kL(bD, OO, !0)
          },
          publishCollections: OO => {
            oO.k.kL(pM, OO, !0)
          },
          publishMap: OO => {
            oO.k.kL(QO, OO, !0)
          },
          publishHud: OO => {
            oO.k.kL(GT, OO, !0)
          },
          publishPortalTransit: OO => {
            oO.k.kL(CM, OO, !0)
          },
          isLoadingScreenUp: () => SS.e.get("loadingOverlayVisible"),
          publishDailyReward: OO => {
            oO.k.kL(UM, OO, !0)
          },
          publishMailbox: OO => {
            oO.k.kL(eM, OO, !0)
          },
          publishQuestGraph: OO => {
            oO.k.kL(iM, OO, !0)
          },
          publishForge: OO => {
            oO.k.kL(GM, OO, !0)
          },
          publishSmuggler: OO => {
            oO.k.kL(DT, OO, !0)
          },
          publishKeepersChair: OO => {
            oO.k.kL(aT, OO, !0)
          },
          publishReachLog: OO => {
            oO.k.kL(LT, OO, !0)
          },
          publishLampLight: OO => {
            oO.k.kL(XT, OO, !0)
          },
          publishMagmaward: OO => {
            oO.k.kL(wT, OO, !0)
          },
          publishGlowtide: OO => {
            oO.k.kL(ZT, OO, !0)
          },
          publishGlowMeter: OO => {
            oO.k.kL(UT, OO, !0)
          },
          publishHushWait: OO => {
            oO.k.kL(AT, OO, !0)
          },
          publishPassage: OO => {
            oO.k.kL(ST, OO, !0)
          },
          publishTideCharts: OO => {
            oO.k.kL(jT, OO, !0)
          },
          publishRegulars: OO => {
            oO.k.kL(lT, OO, !0)
          },
          publishHiddenWaters: OO => {
            oO.k.kL(cT, OO, !0)
          },
          publishDialogue: OO => {
            oO.k.kL(BT, OO, !0)
          },
          publishAutographs: OO => {
            oO.k.kL(vT, OO, !0)
          },
          onDailyRewardStarted: OO => {
            iO.playSound(HO, OO.day === RO ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (OO, DO) => {
            iO.playSound(HO, "exp_collect", .35, 1 + .6 * OO / (DO - 1)), oO.k.kL(sM, OO === DO - 1)
          },
          onDailyRewardItemLanded: OO => {
            iO.playSound(HO, "pickUp", .6, 1 + .15 * OO)
          },
          onMailboxStarted: () => {
            iO.playSound(HO, "rpgMetalClick", .6, 1), iO.playSound(HO, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            iO.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: wu.i,
          requestTracking: OO => {
            iO.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: OO
            })
          },
          requestDungeonEnter: (OO, DO) => {
            iO.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: OO,
              dungeonEnterDifficulty: DO
            })
          },
          requestQuestJump: OO => {
            iO.sendMessageToServer(WO, {
              devQuestsAction: "jump",
              devQuestsQuestId: OO
            })
          },
          requestQuestArrive: (OO, DO) => {
            iO.sendMessageToServer(WO, {
              devQuestsAction: "arrive",
              devQuestsQuestId: OO,
              devQuestsCompletes: DO
            })
          },
          requestForge: OO => {
            let {
              blade: DO,
              guard: MO,
              handle: TO
            } = OO;
            iO.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: DO,
              forgeGuard: MO,
              forgeHandle: TO
            })
          },
          requestDialogue: () => {
            iO.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (OO, DO) => {
            iO.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: OO,
              smugglerSlot: DO
            })
          },
          requestKeepersChairAim: OO => {
            iO.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: OO
            })
          },
          requestReachLogOpen: () => {
            iO.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: OO => {
            iO.sendMessageToServer("skyblockLampLightCommand", OO)
          },
          requestTravel: OO => {
            iO.sendMessageToServer("skyblockMapTravel", OO)
          }
        });
        let uO, kO, aO, LO, zO, EO, wO, CO, ZO, KO, AO, jO, yO, iO, YO = null;
        const fO = Wu[null !== MO && void 0 !== MO ? MO : ""],
          qO = (OO, DO) => {
            null !== fO && void 0 !== fO && fO.raises(DO) && iO.setNametagOffset(OO, fO.rise)
          },
          cO = new xu({
            getLocalHookPosition: () => {
              const OO = JO.getLocalHook();
              return null !== OO && iO.checkValid(OO) ? iO.gC(OO) : null
            },
            playParticles: OO => {
              iO.playParticleEffect(OO)
            },
            vibrate: OO => {
              vO.f.play("fishBite", OO)
            },
            now: () => performance.now()
          }),
          JO = new gu({
            getLineOwner: OO => iO.checkValid(OO) ? iO.getLineOwner(OO) : null,
            isLocalPlayer: OO => iO.isLocalPlayer(OO),
            getHookPosition: OO => {
              const [DO, , MO] = iO.gC(OO);
              return [DO, MO]
            },
            isHushWaiting: () => {
              var OO;
              return "waiting" === (null === (OO = IO.hushWait.getSnapshot()) || void 0 === OO ? void 0 : OO.phase)
            },
            onCastLanded: (OO, DO) => {
              IO.tideCharts.castLanded(OO, DO)
            },
            onLocalHookSettled: () => {
              cO.onLocalHookSettled()
            },
            onLocalWaitEnded: OO => {
              cO.onLocalWaitEnded(OO)
            },
            now: () => performance.now()
          }),
          VO = new Uu({
            now: () => performance.now(),
            playerPosition: () => iO.checkValid(HO) ? iO.gC(HO) : null,
            play: (OO, DO, MO, TO, SO, IO) => iO.playSound(HO, OO, DO, 1, {
              mD: MO,
              maxHearDist: TO,
              refDistance: SO
            }, IO)
          }),
          bO = new Map;
        let GO;
        return {
          plugins: {
            lavaParticles: (0, FO.d)(HO, (() => !VO.listsLava))
          },
          onCreate: OO => {
            iO = OO, YO = new Au.SkyblockEntityFacing(OO, fO ? qO : null), IO.portalTransit.resumeArrival(null !== MO && void 0 !== MO ? MO : null), (null !== MO && void 0 !== MO ? MO : SO) === SO && (GO = oO.k.subscribe("appManagerUpdated|menuStack", (OO => {
              const DO = (0, iu.y)(OO);
              "inventory" === (null === DO || void 0 === DO ? void 0 : DO.menu) && "Workbench" === DO.opt && "cross_to_hub" === IO.quests.getTrackedQuestId() && iO.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [TO, SO] of Object.entries(null !== (DO = NO[null !== MO && void 0 !== MO ? MO : ""]) && void 0 !== DO ? DO : {})) {
              var DO;
              bO.set(TO, new yu({
                hasChunk: (DO, MO, TO) => OO.isBlockInLoadedChunk(DO, MO, TO),
                Xp: (DO, MO, TO) => OO.blockIdToBlockName(OO.getBlockId(DO, MO, TO)),
                Tg: (DO, MO, TO, SO) => {
                  OO.Tg(DO, MO, TO, SO)
                },
                playParticles: DO => {
                  OO.playParticleEffect(DO)
                }
              }, SO))
            }
            yO = (0, su.e)((OO => (0, RD.d)(OO) ? (0, RD.b)(OO) : null)), IO.resolveItemName = (DO, MO) => {
              const TO = OO.getItemStat(HO, DO, "displayName");
              return TO && "object" === typeof TO && "translationKey" in TO ? MO(TO.translationKey, (0, QS.r)(TO.params, pu.d.shown)) : "string" === typeof TO ? MO(TO) : DO
            }, IO.quests.notifications.onShown = OO => {
              "quest" === OO ? iO.playSound(HO, "magicAccent1", 1, 1) : "skillLevel" === OO ? iO.playSound(HO, "magicAccent1", 1, .6) : "landmark" === OO ? iO.playSound(HO, "trumpetFlare", 1, .6) : "npcNote" === OO ? iO.playSound(HO, "magicAccent2", .8, 1.1) : "started" === OO ? iO.playSound(HO, (0, au.i)("bigDrumSwish"), 1, 1) : iO.playSound(HO, (0, au.i)("rpgHandleSmallLeather"), 1, 1)
            }, IO.forge.onPartSelected = () => {
              iO.playSound(HO, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, IO.forge.onOpened = () => {
              ! function(OO) {
                OO.preloadSounds(Lu(4, !0).map((OO => OO.sound)))
              }(OO)
            }, IO.forge.onForgeStarted = (DO, MO, TO) => function(OO, DO, MO, TO, SO) {
              const HO = [],
                IO = [],
                uO = MO => {
                  const TO = OO.playSound(DO, MO.bg ? (0, au.i)(MO.sound) : MO.sound, MO.volume, MO.rate);
                  TO && (IO.push(TO), void 0 !== MO.cutAfter && HO.push(setTimeout((() => {
                    TO.fade(TO.getVolume(), 0, 300)
                  }), MO.cutAfter)))
                };
              for (const kO of Lu(MO, TO)) SO ? HO.push(setTimeout((() => {
                uO(kO)
              }), Math.max(0, kO.beat - kO.lead / kO.rate))) : kO.beat !== dM && "magicAccent2" !== kO.sound && "trumpetFlare" !== kO.sound || uO(kO);
              return () => {
                for (const OO of HO) clearTimeout(OO);
                for (const OO of IO) OO.fade(OO.getVolume(), 0, 120)
              }
            }(OO, HO, DO, MO, TO), IO.smuggler.onBought = () => {
              (0, Cu.e)(iO, HO)
            }, IO.compass.register(new PO(IO.map, !0)), IO.compass.register(new PO(IO.map, !1)), IO.compass.register(new XO(IO.map)), IO.compass.register(new pO((() => IO.quests.getSnapshot().compassTarget)));
            for (const MO of ["enemy", "npc"]) IO.compass.register(new xO(IO.map, MO, (DO => OO.checkValid(DO) ? OO.gC(DO) : void 0), (DO => OO.isAlive(DO))))
          },
          onAfterRender: (OO, DO) => {
            const MO = iO.checkValid(HO) ? iO.gC(HO) : null;
            IO.navigation.afterRender(MO, performance.now(), DO), IO.glowtide.afterRender(MO, DO.cameraHeading), IO.tideCharts.afterRender(MO), JO.afterRender()
          },
          onClose: () => {
            var OO, DO, MO, TO, SO, HO, QO, gO, EO, PO, xO, XO, pO, UO, sO;
            GO && oO.k.unsubscribe(GO), null === (OO = yO) || void 0 === OO || OO(), VO.dispose(), null === (DO = YO) || void 0 === DO || DO.dispose(), JO.dispose(), IO.dispose(), null === (MO = uO) || void 0 === MO || MO(), null === (TO = kO) || void 0 === TO || TO(), null === (SO = aO) || void 0 === SO || SO(), null === (HO = LO) || void 0 === HO || HO(), null === (QO = zO) || void 0 === QO || QO(), null === (gO = wO) || void 0 === gO || gO(), null === (EO = undefined) || void 0 === EO || EO(), null === (PO = CO) || void 0 === PO || PO(), null === (xO = ZO) || void 0 === xO || xO(), null === (XO = KO) || void 0 === XO || XO(), null === (pO = AO) || void 0 === pO || pO(), null === (UO = undefined) || void 0 === UO || UO(), null === (sO = jO) || void 0 === sO || sO()
          },
          onPlayerChangeBlock: (OO, DO, TO, SO, uO, kO) => {
            if (OO === HO && "Air" === kO) {
              const OO = iO.getClientOption(HO, "creative");
              IO.skills.predictBlock([DO, TO, SO], uO, OO);
              const kO = function(OO, DO) {
                  if ("hub" === DO || "farming_1" === DO || "mining_1" === DO) return !hO.has(OO) || "hub" !== DO && "mining_1" !== DO ? Object.hasOwn(dO, OO) ? dO[OO] : void 0 : lO
                }(uO, MO),
                aO = ("hub" === MO || "mining_1" === MO) && (gO.hd.some((OO => OO === uO)) || Object.hasOwn(rO, uO) || "mining_1" === MO && "Block of Coal" === uO);
              OO || void 0 === kO && !aO || iO.Tg(DO, TO, SO, null !== kO && void 0 !== kO ? kO : lO)
            }
          },
          onPlayerAttackEntity: (OO, DO) => {
            if (OO !== HO || "Player" !== iO.getEntityType(DO)) return;
            const [MO, TO, SO] = iO.gC(DO);
            iO.burstParticlePreset("critical", [MO, TO + 1, SO], 10)
          },
          onChangeBlockFail: OO => {
            for (const {
                sO: DO
              }
              of OO) IO.skills.rejectBlock(DO)
          },
          onReceivedMessageFromServer: (OO, DO) => {
            if ("skyblockGatedPortal" === OO) {
              var MO;
              const [OO, TO] = DO;
              return void(null === (MO = bO.get(OO)) || void 0 === MO || MO.iL(TO))
            }
            if ("skyblockDailyReward" === OO) return void IO.dailyReward.iL(DO);
            if ("skyblockMailbox" === OO) return void IO.mailbox.iL(DO);
            if ("skyblockPortalTransit" === OO) return void IO.portalTransit.iL(DO);
            if ("skyblockLava" === OO) return void VO.iL(DO);
            if ("skyblockForge" === OO) return void IO.forge.iL(DO);
            if ("skyblockMagmaward" === OO) return void IO.magmaward.iL(DO);
            if ("skyblockGlowtide" === OO) return void IO.glowtide.iL(DO);
            if ("skyblockGlowMeter" === OO) return void IO.glowMeter.iL(DO);
            if ("skyblockHushWait" === OO) return void IO.hushWait.iL(DO);
            if ("skyblockPassage" === OO) {
              const OO = DO;
              return IO.passage.iL(OO), IO.reachLog.receivePassagePhase(OO.passagePhase), KO ??= (0, UO.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: IO.passage.show
              }), void IO.keepersChair.receivePassage({
                keepersChairPassagePhase: OO.passagePhase,
                keepersChairPassageNextPhase: OO.passageNextPhase,
                keepersChairPassageTurnsInMs: OO.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === OO) {
              const OO = DO;
              return IO.tideCharts.iL(OO), void(OO.tideCharts.length > 0 && (AO ??= (0, UO.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: IO.tideCharts.show
              })))
            }
            if (OO === BO.z) {
              var TO;
              const {
                hookId: OO,
                waiting: MO
              } = DO;
              return void JO.hookWaiting(OO, null !== (TO = null === MO || void 0 === MO ? void 0 : MO.remainingMs) && void 0 !== TO ? TO : null)
            }
            if ("skyblockBiteTell" === OO) return void cO.receiveTell(DO);
            if ("skyblockSmuggler" === OO) return void IO.smuggler.iL(DO);
            if ("skyblockKeepersChair" === OO) return IO.keepersChair.iL(DO), void IO.lampLight.setAtChair(IO.keepersChair.isAtChair());
            if ("skyblockLampLight" === OO) {
              const OO = DO;
              var SO;
              if (IO.lampLight.iL(OO), OO.lampLightReleasing) ZO ??= (0, UO.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  IO.lampLight.setRelease(!1)
                }
              });
              else null === (SO = ZO) || void 0 === SO || SO(), ZO = void 0;
              return
            }
            if ("skyblockRegulars" === OO) return void IO.regulars.iL(DO);
            if ("skyblockHiddenWaters" === OO) return void IO.hiddenWaters.iL(DO);
            if ("skyblockReachLog" === OO) return IO.reachLog.iL(DO), void(CO ??= (0, UO.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: zT
              },
              onClick: IO.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === OO) {
              for (const [OO, MO, TO, SO] of DO) iO.Tg(OO, MO, TO, SO);
              return
            }
            if ("skyblockHud" === OO) IO.receiveHud(DO);
            else if ("skyblockMap" === OO) IO.map.iL(DO);
            else if (OO === mO.f) IO.skills.iL(DO);
            else if (OO === eO && "dialogue" === DO.kind) IO.dialogue.iL(DO);
            else if (OO === eO) IO.quests.iL(DO);
            else if ("skyblockDungeons" === OO) IO.dungeons.iL(DO);
            else if ("sbCollections" === OO) IO.collections.iL(DO);
            else if ("skyblockQuestGraph" === OO) IO.questGraph.iL(DO);
            else {
              if ("skyblockAutographs" !== OO) return;
              IO.autographs.iL(DO)
            }
            if (!kO && IO.map.getSnapshot().enabled) {
              const OO = (0, UO.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: IO.map.show
                }),
                DO = (0, tO.K)(IO.map.show);
              kO = () => {
                OO(), DO()
              }
            }!aO && IO.skills.getSnapshot().enabled && (aO = (0, UO.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: IO.skills.show
            })), !wO && IO.collections.getSnapshot().enabled && (wO = (0, UO.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: IO.collections.show
            })), !LO && IO.quests.getSnapshot().enabled && (LO = (0, UO.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: IO.quests.show
            })), !jO && IO.autographs.getSnapshot().enabled && (jO = (0, UO.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: IO.autographs.show
            }));
            const HO = IO.dungeons.getSnapshot().enabled;
            var QO;
            (aO || LO || HO) && EO !== HO && (EO = HO, null === (QO = zO) || void 0 === QO || QO(), zO = (0, UO.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Yu
              },
              disabled: !HO,
              panel: !0,
              onClick: IO.dungeons.show
            }));
            uO || (uO = (0, tO.P)((0, sO.createElement)(uu, {
              controller: IO
            }), {
              content: (0, sO.createElement)(ku, {
                controller: IO
              }),
              onClose: IO.close
            }))
          },
          fL: () => {
            var OO;
            for (const DO of bO.values()) DO.fL();
            VO.fL(), null === (OO = YO) || void 0 === OO || OO.fL(), IO.skills.fL(), IO.quests.fL(), IO.dailyReward.fL(), IO.mailbox.fL(), IO.map.fL()
          }
        }
      }
  },
  67061: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      c: () => SO
    });
    var TO = MO(390);
    const SO = (0, TO.Jb)([0, 0, -1]),
      HO = [{
        name: "S",
        bearing: (0, TO.Jb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, TO.Jb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: SO
      }, {
        name: "W",
        bearing: (0, TO.Jb)([1, 0, 0])
      }]
  },
  66627: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      const TO = new Set,
        SO = new ResizeObserver(MO),
        HO = () => {
          const DO = new Set(document.querySelectorAll(OO));
          let HO = !1;
          for (const OO of TO) DO.has(OO) || (SO.unobserve(OO), TO.delete(OO), HO = !0);
          for (const OO of DO) TO.has(OO) || (SO.observe(OO), IO.observe(OO, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), TO.add(OO));
          HO && MO()
        },
        IO = new MutationObserver((DO => {
          DO.some((OO => "attributes" === OO.type)) && MO(), DO.some((DO => function(OO, DO, MO) {
            if ("childList" !== OO.type) return !1;
            for (const TO of OO.addedNodes)
              if (TO instanceof Element && (TO.matches(DO) || TO.querySelector(DO))) return !0;
            for (const TO of OO.removedNodes)
              if (TO instanceof Element)
                for (const OO of MO)
                  if (TO.contains(OO)) return !0;
            return !1
          }(DO, OO, TO))) && HO()
        }));
      IO.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const uO of DO) SO.observe(uO);
      return window.addEventListener("resize", MO), HO(), MO(), () => {
        SO.disconnect(), IO.disconnect(), window.removeEventListener("resize", MO)
      }
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  67066: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      e: () => HO
    });
    var TO = MO(67061);

    function SO(OO, DO, MO) {
      return [100 * (MO.mapMaxX - OO) / (MO.mapMaxX - MO.mapMinX), 100 * (DO - MO.mapMinZ) / (MO.mapMaxZ - MO.mapMinZ)]
    }

    function HO(OO, DO, MO, HO) {
      const [IO, uO] = SO(OO, DO, HO), kO = TO.c - MO;
      return {
        rotation: kO,
        transform: `rotate(${kO}rad) translate(-${IO}%, -${uO}%)`
      }
    }
  },
  12777: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => kO
    });
    var TO = MO(13),
      SO = MO(1779),
      HO = MO(96);
    const IO = {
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

    function uO() {
      return (0, HO.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kO = new class {
      constructor(OO) {
        this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(OO, DO) {
        var MO;
        if (!this.deps.enabled()) return;
        const TO = IO[OO],
          SO = null !== DO && void 0 !== DO ? DO : TO.pattern;
        if (null === SO) return void console.warn("No vibration pattern for", OO);
        const HO = this.deps.now();
        HO - this.lastAnyAt < 40 && TO.priority < this.playingPriority || HO - (null !== (MO = this.lastAt.get(OO)) && void 0 !== MO ? MO : -1 / 0) < TO.minGapMs || HO < this.playingUntil && TO.priority < this.playingPriority || (this.lastAt.set(OO, HO), this.lastAnyAt = HO, this.playingUntil = HO + SO.reduce(((OO, DO) => OO + DO), 0), this.playingPriority = TO.priority, this.deps.vibrate(SO))
      }
    }({
      vibrate: OO => {
        navigator.vibrate([...OO])
      },
      now: () => performance.now(),
      enabled: () => uO() && TO.e.get("isTouchScreen") && TO.e.get("clientEscMenuOptions").vibration && !(0, SO.c)()
    })
  },
  45634: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => EO
    });
    var TO = MO(861),
      SO = MO(45425);
    const HO = 1.2,
      IO = {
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
        IQ: .5,
        RTO: !1
      },
      uO = {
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
        IQ: .5,
        RTO: !1
      },
      kO = {
        physicsBodyDimensions: {
          width: TO.g.Bg,
          height: TO.g.mg
        },
        hitBoxDimensions: {
          width: TO.g.Bg + .4,
          height: TO.g.mg + .6
        },
        eyeHeight: TO.g.mg * TO.g.playerEyeToHeightRatio,
        rideHeight: TO.g.mg - .3,
        IQ: .5,
        RTO: !1
      },
      aO = {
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
        IQ: .5,
        RTO: !1
      },
      QO = {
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
        IQ: .5,
        RTO: !1
      },
      LO = {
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
        IQ: .5,
        RTO: !1
      },
      gO = {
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
        IQ: .5,
        RTO: !1
      },
      zO = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: TO.g.Bg,
            height: TO.g.mg
          },
          hitBoxDimensions: {
            width: TO.g.Bg + .4,
            height: TO.g.mg + .6
          },
          eyeHeight: TO.g.mg * TO.g.playerEyeToHeightRatio,
          rideHeight: TO.g.mg - .1,
          IQ: SO.d.IQ,
          RTO: !0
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        Camel: {
          modelScale: HO,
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        "Cave Golem": IO,
        "Draugr Zombie": {
          ...kO,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": kO,
        "Frost Golem": IO,
        "Frost Zombie": {
          ...kO,
          defaultPose: "zombie"
        },
        "Frost Skeleton": kO,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: TO.g.Bg,
            height: TO.g.mg
          },
          hitBoxDimensions: {
            width: TO.g.Bg + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          IQ: .5,
          RTO: !1
        },
        Wolf: aO,
        Bear: QO,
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
          IQ: .5,
          RTO: !1
        },
        Stag: LO,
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
          IQ: .5,
          RTO: !1
        },
        Gorilla: gO,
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
          IQ: .5,
          RTO: !1
        },
        "Draugr Huntress": kO,
        "Magma Golem": IO,
        "Spirit Golem": IO,
        "Spirit Wolf": aO,
        "Spirit Bear": QO,
        "Spirit Stag": LO,
        "Spirit Gorilla": gO,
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: TO.g.Bg,
            height: TO.g.mg
          },
          hitBoxDimensions: {
            width: TO.g.Bg + .4,
            height: TO.g.mg + .6
          },
          eyeHeight: TO.g.mg * TO.g.playerEyeToHeightRatio,
          rideHeight: TO.g.mg - .1,
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: TO.g.Bg,
            height: TO.g.mg
          },
          hitBoxDimensions: {
            width: TO.g.Bg + .4,
            height: TO.g.mg + .6
          },
          eyeHeight: TO.g.mg * TO.g.playerEyeToHeightRatio,
          rideHeight: TO.g.mg - .1,
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        Zombie: {
          ...kO,
          defaultPose: "zombie"
        },
        Skeleton: kO,
        Mummy: {
          ...kO,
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        "Iron Guardian": uO,
        "Gold Guardian": uO,
        "Diamond Guardian": uO,
        "Moonstone Guardian": uO,
        "Iron Goofy Golem": uO,
        "Gold Goofy Golem": uO,
        "Diamond Goofy Golem": uO,
        "Moonstone Goofy Golem": uO,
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
          IQ: .5,
          RTO: !1
        }
      };

    function EO(OO) {
      return zO[OO]
    }
  },
  9758: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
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
  13104: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      f: () => TO
    });
    const TO = "skyblockSkills",
      SO = "skills_test_gym"
  },
  67096: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  67103: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  67111: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  67120: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  67125: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  67132: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  67137: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  67142: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  67144: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  67148: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  67157: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  67159: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  67161: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  67165: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);