export const id = 274;
export const ids = [66, 274];
export const modules = {
  41775: (II, RI, sI) => {
    var WI = {
      "./combat_1.png": 41782,
      "./dungeon_crumbling_crypt.png": 41786,
      "./dungeon_frozen_hollow.png": 41788,
      "./dungeon_wildwood_grove.png": 41797,
      "./dungeons.png": 41805,
      "./farming_1.png": 41808,
      "./fishing_1.png": 41810,
      "./hub.png": 41818,
      "./island.png": 41820,
      "./mining_1.png": 41825,
      "./mining_1_bridge.png": 41832,
      "./mining_1_gallery.png": 41838,
      "./mining_1_hollow.png": 41847,
      "./mining_1_village.png": 41855
    };

    function QI(II) {
      var RI = TI(II);
      return sI(RI)
    }

    function TI(II) {
      if (!sI.o(WI, II)) {
        var RI = new Error("Cannot find module '" + II + "'");
        throw RI.code = "MODULE_NOT_FOUND", RI
      }
      return WI[II]
    }
    QI.keys = function() {
      return Object.keys(WI)
    }, QI.resolve = TI, II.exports = QI, QI.id = 41775
  },
  41869: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      f: () => TI
    });
    const WI = new WeakMap;

    function QI(II, RI) {
      return WI.set(II, RI), II
    }

    function TI(II) {
      var RI;
      return null !== (RI = WI.get(II)) && void 0 !== RI ? RI : null
    }
  },
  41740: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor(II, RI, sI) {
        this.QA = II, this.beforeOpen = RI, this.afterClose = sI, this.open = !1, this.pJ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.pJ && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(II) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(II)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.pJ = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.pJ || (this.snapshot = this.buildSnapshot(), this.QA(this.snapshot))
      }
    }
  },
  41882: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      SkyblockEntityFacing: () => gI,
      needsSkyblockEntityFacing: () => eI
    });
    var WI = sI(735),
      QI = sI(3432),
      TI = sI(41887);

    function eI(II, RI) {
      if (II.metaInfo === WI.d || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
      if ("Pig" === II.type) return "sitting" === II.pose;
      if ("Person" !== II.meshKind || void 0 === II.meshOpts) return !1;
      let sI = null === RI || void 0 === RI ? void 0 : RI.get(II.meshOpts);
      if (void 0 === sI) {
        var TI, eI;
        const WI = (0, QI.j)(II);
        sI = !1, "pig_napoleon" === (null === WI || void 0 === WI || null === (TI = WI.opts.textures) || void 0 === TI ? void 0 : TI.head) ? sI = !0 : "npc_pig_head" === (null === WI || void 0 === WI || null === (eI = WI.opts.textures) || void 0 === eI ? void 0 : eI.head) && (sI = "sitting" === WI.opts.pose || "sitting"), RI && (RI.size >= 256 && RI.clear(), RI.set(II.meshOpts, sI))
      }
      return "sitting" === sI ? "sitting" === II.pose : sI
    }(0, TI.g)("skyblock", ((II, RI) => {
      RI.setFacingTolerance(eI(II) ? 0 : null)
    }));
    class gI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = II, this.alsoVisit = RI, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = II => {
          var RI;
          const sI = this.api.getEntityInfo(II);
          sI && (eI(sI, this.meshFacingCache) && (this.api.setFacingTolerance(II, 0), this.nextFacing.add(II)), null === (RI = this.alsoVisit) || void 0 === RI || RI.call(this, II, sI))
        }
      }
      nA() {
        const {
          api: II
        } = this, RI = this.nextFacing;
        II.forEachEntity(this.visit);
        for (const sI of this.facing) RI.has(sI) || II.setFacingTolerance(sI, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = RI
      }
      dispose() {
        for (const II of this.facing) this.api.setFacingTolerance(II, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41720: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => Lg
    });
    var WI = sI(41668);
    const QI = "island";
    var TI = sI(41725);

    function eI(II, RI, sI) {
      const WI = "local" === RI,
        eI = II.background,
        MI = RI => eI ? (0, TI.c)(RI[0] - II.mapOrigin[0], RI[2] - II.mapOrigin[2], eI.bounds) : [50, 50],
        OI = (II.insideDungeon ? [] : II.landmarks).map((II => {
          var RI, WI;
          return {
            id: II.id,
            name: sI(II.visited && II.nameKey ? null !== (RI = II.mapLabelKey) && void 0 !== RI ? RI : II.nameKey : "skyblockGame:mapUnknown"),
            icon: II.visited && null !== (WI = II.icon) && void 0 !== WI ? WI : "unknown",
            visited: II.visited,
            current: !1,
            position: MI(II.position),
            travelKind: "landmark",
            travelId: II.id
          }
        })),
        lI = II.zones.map((RI => {
          var WI;
          return {
            id: RI.id,
            name: sI(RI.visited && RI.nameKey ? RI.nameKey : "skyblockGame:mapUnknown"),
            icon: RI.visited && null !== (WI = RI.icon) && void 0 !== WI ? WI : "unknown",
            visited: RI.visited,
            current: RI.id === II.zoneId,
            position: RI.position,
            thumbnail: RI.visited ? RI.id : void 0,
            travelKind: "zone",
            travelId: RI.id
          }
        })),
        AI = II.insideDungeon || !eI ? [] : II.portals.map((II => {
          var RI;
          return {
            id: II.id,
            name: sI(null !== (RI = II.nameKey) && void 0 !== RI ? RI : "skyblockGame:mapUnknown"),
            icon: II.visited ? "dungeons" === II.destination ? "portal_orange" : "portal" : "unknown",
            visited: II.visited,
            current: !1,
            position: MI(II.position),
            colour: II.colour,
            travelKind: "zone",
            travelId: II.destination
          }
        })),
        cI = WI ? OI : lI,
        zI = cI.filter((II => II.visited)).length,
        JI = eI ? (eI.bounds.mapMaxX - eI.bounds.mapMinX) / (eI.bounds.mapMaxZ - eI.bounds.mapMinZ) : 2,
        qI = eI ? JSON.stringify([eI.bounds, II.mapOrigin]) : "";
      return {
        local: WI,
        points: cI,
        portals: WI ? AI : [],
        progress: cI.length ? sI("skyblockGame:mapDiscovered", {
          current: String(zI),
          total: String(cI.length)
        }) : null,
        percent: cI.length ? 100 * zI / cI.length : 0,
        canTravel: [...cI, ...WI ? AI : []].some((II => II.visited && !II.current)),
        noLandmarks: WI && !II.insideDungeon && 0 === OI.length,
        background: eI ? {
          imageKey: eI.imageKey,
          fallbackImageKey: II.zoneId,
          geometryKey: qI,
          label: sI(eI.labelKey),
          colour: eI.backgroundColour,
          ratio: JI
        } : null,
        connections: gI(II.zones),
        minimap: eI ? {
          imageKey: eI.imageKey,
          fallbackImageKey: II.zoneId,
          geometryKey: qI,
          label: sI(eI.labelKey),
          colour: eI.backgroundColour,
          caption: sI(II.zoneId === QI ? "skyblockGame:zoneIsland" : eI.labelKey),
          width: (eI.bounds.mapMaxX - eI.bounds.mapMinX) / eI.minimapSpan * 100 + "%",
          height: (eI.bounds.mapMaxZ - eI.bounds.mapMinZ) / eI.minimapSpan * 100 + "%",
          markers: [...OI, ...AI]
        } : null
      }
    }

    function gI(II) {
      const RI = new Set;
      return II.flatMap((sI => sI.connections.flatMap((WI => {
        const QI = II.find((II => II.id === WI)),
          TI = [sI.id, WI].sort().join("|");
        return !QI || RI.has(TI) ? [] : (RI.add(TI), [{
          id: `${sI.id}-${WI}`,
          start: sI.position,
          end: QI.position,
          explored: sI.visited && QI.visited
        }])
      }))))
    }
    var MI = sI(41740);
    class OI extends MI.b {}
    const lI = "skyblockMapView";
    class AI extends OI {
      constructor(II, RI, sI) {
        let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(II, QI, TI), this.requestTravel = RI, this.translate = sI, this.now = eI, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = II => {
          this.tab = II, this.feedbackKey = "", this.emit()
        }, this.travel = (II, RI) => {
          if (!this.map || this.pending || this.pJ) return;
          const sI = ("zone" === II ? this.map.zones : this.map.landmarks).find((II => II.id === RI));
          if (sI) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in sI && !sI.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (sI.visited)
              if ("zone" === II && RI === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const sI = ++this.nextRequestId;
                this.pending = {
                  requestId: sI,
                  expiresAt: this.now() + WI.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: II,
                  mapTravelTargetId: RI,
                  mapTravelRequestId: sI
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
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      rA(II) {
        var RI;
        if (!this.pJ)
          if ("entities" !== II.kind)
            if ("open" !== II.kind) {
              var sI, WI;
              if ("snapshot" === II.kind)(null === (sI = II.snapshot) || void 0 === sI ? void 0 : sI.zoneId) !== (null === (WI = this.map) || void 0 === WI ? void 0 : WI.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = II.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === II.kind) {
                var QI;
                II.requestId === (null === (QI = this.pending) || void 0 === QI ? void 0 : QI.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (II.requestId === (null === (RI = this.pending) || void 0 === RI ? void 0 : RI.requestId)) {
                var TI;
                this.pending = null, this.feedbackKey = null !== (TI = II.errorKey) && void 0 !== TI ? TI : "", null === II.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = II.entities
      }
      nA() {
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
          presentation: this.map ? eI(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var cI = sI(421);
    const zI = 67.5 * Math.PI / 180;

    function JI(II, RI) {
      const sI = Math.abs(II);
      if (sI > zI || RI.trackHalfWidth <= 0) return null;
      const WI = RI.trackHalfWidth,
        QI = RI.screenHalfWidth / (RI.tanHalfFovX * Math.max(.5, Math.cos(RI.pitch))),
        TI = Math.min(Math.atan(.6 * WI / QI), .75 * zI),
        eI = QI * Math.tan(TI);
      let gI;
      if (sI <= TI) gI = QI * Math.tan(sI);
      else {
        const II = zI - TI,
          RI = Math.max(0, QI * II / (Math.cos(TI) ** 2 * (WI - eI)) - 1),
          MI = (sI - TI) / II;
        gI = eI + (WI - eI) * (1 + RI) * MI / (1 + RI * MI)
      }
      return 50 + Math.sign(II) * gI * 50 / WI
    }
    class qI {
      constructor(II, RI) {
        this.map = II, this.visited = RI, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = RI ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const II = this.map.getSnapshot().map;
        return !II || II.insideDungeon ? [] : II.landmarks.filter((II => II.visited === this.visited)).map((II => {
          var RI, sI;
          return {
            id: `landmark:${II.id}`,
            position: II.position,
            icon: null !== (RI = II.icon) && void 0 !== RI ? RI : "unknown",
            nameKey: null !== (sI = II.nameKey) && void 0 !== sI ? sI : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class XI {
      constructor(II, RI, sI, WI) {
        this.map = II, this.kind = RI, this.position = sI, this.alive = WI, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = RI, this.range = "enemy" === RI ? 48 : 64, this.limit = 12
      }
      Fk(II) {
        if ("enemy" !== this.kind || this.alive(II.rI)) return this.position(II.rI)
      }
      getPoints() {
        const II = [];
        for (const WI of this.map.getEntities()) {
          if (WI.kind !== this.kind || "enemy" === this.kind && !this.alive(WI.compassEntityId)) continue;
          const QI = this.position(WI.compassEntityId);
          var RI, sI;
          if (QI) II.push({
            id: `${this.kind}:${WI.compassEntityId}`,
            rI: WI.compassEntityId,
            kind: this.kind,
            icon: null !== (RI = WI.icon) && void 0 !== RI ? RI : WI.npcSkin ? `npc_${WI.npcSkin}` : this.kind,
            displayName: WI.displayName,
            position: QI,
            nameKey: null !== (sI = WI.nameKey) && void 0 !== sI ? sI : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return II
      }
    }
    class wI {
      constructor(II) {
        this.map = II, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const II = this.map.getSnapshot().map;
        return !II || II.insideDungeon ? [] : II.portals.map((II => {
          var RI;
          return {
            id: "portal:" + II.id,
            kind: "portal",
            position: II.position,
            nameKey: null !== (RI = II.nameKey) && void 0 !== RI ? RI : "skyblockGame:compassUnvisitedZone",
            icon: II.visited ? "dungeons" === II.destination ? "portal_orange" : "portal" : "unknown",
            colour: II.colour
          }
        }))
      }
    }
    class EI {
      constructor(II) {
        this.target = II, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const II = this.target();
        return II ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: II.position,
          nameKey: II.nameKey
        }] : []
      }
    }

    function kI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.position;
      const QI = WI[0] - RI[0],
        TI = WI[2] - RI[2];
      return {
        ...II,
        position: WI,
        offset: cI.b.computeShortestRotation(sI, (0, cI.Sb)([QI, 0, TI])),
        distance: Math.hypot(QI, WI[1] - RI[1], TI)
      }
    }
    let bI;

    function xI(II, RI) {
      var sI;
      return (null === (sI = bI) || void 0 === sI ? void 0 : sI.locale) !== RI && (bI = {
        locale: RI,
        near: new Intl.NumberFormat(RI, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(RI, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (II < 10 ? bI.near : bI.far).format(II)
    }
    class SI {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(II) {
        return this.providers.set(II.id, II), this.refreshAt = 0, () => {
          this.providers.get(II.id) === II && (this.providers.delete(II.id), this.refreshAt = 0)
        }
      }
      frame(II, RI, sI) {
        if (sI >= this.refreshAt) {
          this.refreshAt = sI + 200, this.candidates = [];
          for (const RI of this.providers.values()) {
            if (!RI.enabled) continue;
            const sI = RI.getPoints().map((RI => {
              const sI = RI.position;
              return {
                point: RI,
                distance: Math.hypot(sI[0] - II[0], sI[1] - II[1], sI[2] - II[2])
              }
            })).filter((II => II.distance <= RI.range)).sort(((II, RI) => II.distance - RI.distance)).slice(0, RI.limit);
            for (const {
                point: II
              }
              of sI) this.candidates.push({
              provider: RI,
              point: II
            })
          }
        }
        const WI = [];
        for (const {
            point: QI,
            provider: TI
          }
          of this.candidates) {
          if (!TI.enabled) continue;
          const sI = TI.Fk ? TI.Fk(QI) : QI.position;
          if (sI) {
            const TI = kI(QI, II, RI, sI);
            Math.abs(TI.offset) <= zI && WI.push(TI)
          }
        }
        return WI
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var HI = sI(3880),
      pI = sI(73);
    const vI = [{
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
      KI = vI.length;

    function rI(II) {
      return II >= KI ? 1 : II + 1
    }
    const dI = "skyblockQuests",
      jI = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      nI = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function ZI(II) {
      let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const sI = Math.max(0, Math.floor(II)),
        WI = Math.floor(sI % 1e3 / 100),
        QI = Math.floor(sI / 1e3),
        TI = QI % 60,
        eI = Math.floor(QI / 60),
        gI = eI % 60,
        MI = Math.floor(eI / 60),
        OI = II => II < 10 ? `0${II}` : String(II),
        lI = RI ? `.${WI}` : "";
      return MI > 0 ? `${MI}:${OI(gI)}:${OI(TI)}${lI}` : `${gI}:${OI(TI)}${lI}`
    }
    const LI = "skyblockDevQuests",
      CI = "none",
      FI = {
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
      iI = "Compressed Messy Stone",
      mI = {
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
      VI = ["Stone", "Diorite", "Andesite", "Granite"],
      DI = new Set(VI),
      BI = (Object.keys(mI), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const tI = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function fI(II, RI) {
      const sI = Math.floor(5 * II / (2 * RI + 1));
      return Math.min(4, Math.max(0, sI))
    }
    var YI = sI(1511);
    var UI = sI(39339);
    var GI = sI(3878),
      uI = sI(35),
      NI = sI(10886);
    const aI = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      oI = 1e3;

    function PI(II) {
      return Math.max(0, II)
    }

    function yI(II) {
      return 1 + .01 * PI(II)
    }

    function hI(II) {
      return 1 + .005 * PI(II)
    }

    function IR(II) {
      return 1 + .005 * PI(II)
    }

    function RR(II) {
      return .01 * PI(II)
    }

    function sR(II) {
      return 150 / (150 + PI(II))
    }

    function WR(II) {
      return 1 + .002 * PI(II)
    }

    function QR(II) {
      return Math.round(10 * II) / 10
    }

    function TR(II, RI) {
      switch (II) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: QR(100 * (hI(RI) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: QR(100 * (yI(RI) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: QR(100 * (IR(RI) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: QR(100 * RR(RI))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: QR(100 * (1 - sR(RI)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: QR(100 * (WR(RI) - 1))
          }
      }
    }

    function eR(II) {
      return "farming" === II ? 200 : 100
    }

    function gR(II, RI) {
      if (!Number.isSafeInteger(II) || II < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const sI = eR(RI),
        WI = II => function(II, RI) {
          return eR(II) * RI * (RI + 1) / 2
        }(RI, II);
      let QI = Math.min(oI, Math.floor((Math.sqrt(8 * II / sI + 1) - 1) / 2));
      return QI < oI && WI(QI + 1) <= II ? QI++ : WI(QI) > II && QI--, {
        totalXp: II,
        level: QI,
        xpIntoLevel: II - WI(QI),
        xpForNextLevel: QI === oI ? null : sI * (QI + 1)
      }
    }
    const MR = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function OR(II) {
      return MR.has(II)
    }
    const lR = new Set(cI.Db);

    function AR(II) {
      return lR.has(II)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const cR = {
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
      zR = {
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
      JR = {
        ...zR,
        ...Object.fromEntries(Object.entries(BI).map((II => {
          let [RI, sI] = II;
          return [RI, 9 * zR[sI]]
        })))
      },
      qR = {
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
      XR = {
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
    const wR = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      ER = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function kR(II) {
      return `rgb(${ER[II].join(", ")})`
    }

    function bR(II, RI, sI) {
      if (!sI) return II(RI);
      const WI = {};
      for (const [QI, TI] of Object.entries(sI)) WI[QI] = "string" === typeof TI ? TI : II(TI.translationKey);
      return II(RI, WI)
    }
    class xR {
      constructor(II, RI) {
        this.now = II, this.getJournal = RI, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.GO = !1, this.onShown = () => {}
      }
      enqueue(II) {
        const RI = SR(II);
        if (RI) this.pending.push(II);
        else {
          const RI = this.pending.findIndex(SR);
          this.pending.splice(-1 === RI ? this.pending.length : RI, 0, II)
        }
        return (null === this.current || null !== this.followUp && !RI) && (this.advance(), !0)
      }
      setHeld(II) {
        return this.GO = II, !II && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      nA() {
        const II = this.getJournal(),
          RI = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === RI ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === RI || void 0 === RI ? void 0 : RI.kind) && II && II.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === RI || void 0 === RI ? void 0 : RI.kind)) {
          const II = this.findFollowUp(this.current);
          if ("step" !== (null === II || void 0 === II ? void 0 : II.kind) || II.questId !== RI.questId || II.step.id !== RI.step.id) return this.showFollowUp(II, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(II, RI, sI) {
        var WI, QI, TI, eI;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, II, sI);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, II);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, II, RI);
        const {
          questCompletionKind: gI,
          questCompletionNameKey: MI
        } = this.current, OI = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, lI = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, AI = "step" === (null === (WI = this.followUp) || void 0 === WI ? void 0 : WI.kind) ? this.followUp : null, cI = "explore" === (null === (QI = this.followUp) || void 0 === QI ? void 0 : QI.kind);
        let zI;
        return zI = cI ? II("skyblockGame:questExploreTitle") : null !== AI ? "quest" === gI ? II("skyblockGame:questNextQuestTitle", {
          quest: II(AI.questNameKey)
        }) : II("skyblockGame:questNextStepTitle") : II("started" === gI ? "skyblockGame:questStartedTitle" : "quest" === gI ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? gI : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: zI,
          name: cI ? RI("skyblockGame:questExploreName") : null !== AI ? bR(RI, AI.step.nameKey, AI.step.nameParams) : bR(RI, MI, OI),
          description: cI ? RI("skyblockGame:questExploreDescription") : null === AI ? null : bR(RI, AI.step.descriptionKey, AI.step.descriptionParams),
          reward: null === this.followUp && lI > 0 ? RI("skyblockGame:questCoinRewardSuffix", {
            amount: lI.toLocaleString(sI)
          }) : null,
          iconItem: null !== (TI = null === AI || void 0 === AI ? void 0 : AI.step.questIconItem) && void 0 !== TI ? TI : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== AI && (null === (eI = this.getJournal()) || void 0 === eI ? void 0 : eI.trackedQuestId) === AI.questId ? AI.step.nameKey : null
        }
      }
      getSkillLevelView(II, RI, sI) {
        let {
          skill: WI,
          beforeLevel: QI,
          level: TI
        } = II;
        const eI = TR(WI, QI),
          gI = TR(WI, TI);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: RI(`skyblockGame:${WI}`),
          name: RI("skyblockGame:skillLevelUp", {
            to: TI.toLocaleString(sI)
          }),
          description: eI.percent === gI.percent ? null : RI(`${gI.translationKey}Change`, {
            before: eI.percent.toLocaleString(sI),
            after: gI.percent.toLocaleString(sI)
          }),
          reward: null,
          iconItem: wR[WI],
          accent: kR(WI),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(II, RI) {
        let {
          landmarkNameKey: sI
        } = II;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: RI("skyblockGame:landmarkDiscovered"),
          name: RI(sI),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(II, RI, sI) {
        let {
          titleKey: WI,
          textKey: QI,
          params: TI = {},
          nameKeys: eI = {},
          iconItem: gI = null
        } = II;
        const MI = {
          ...TI
        };
        for (const [OI, lI] of Object.entries(eI)) MI[OI] = RI(lI);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: RI(WI),
          name: sI(QI, MI),
          description: null,
          reward: null,
          iconItem: gI,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var II;
        if (null !== this.followUp) return 5600;
        switch (null === (II = this.current) || void 0 === II ? void 0 : II.questCompletionKind) {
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
      showFollowUp(II, RI) {
        null === II || this.GO ? this.advance() : (this.followUp = II, this.token++, this.shownAt = this.now(), this.expiresAt = null !== RI && void 0 !== RI ? RI : this.shownAt + this.durationMs())
      }
      findFollowUp(II) {
        var RI;
        const sI = this.getJournal();
        if (!sI || this.hasPendingQuestPopup() || SR(II)) return null;
        const WI = "started" === II.questCompletionKind ? sI.active.some((RI => RI.id === II.questCompletionQuestId)) : "quest" === II.questCompletionKind ? sI.completed.some((RI => RI.id === II.questCompletionQuestId)) : [...sI.active, ...sI.completed].some((RI => RI.id === II.questCompletionQuestId && RI.subquests.some((RI => RI.id === II.questCompletionStepId && "completed" === RI.status))));
        if (!WI) return null;
        if ("quest" === II.questCompletionKind && 0 === sI.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const QI = sI.active.find((II => II.id === sI.trackedQuestId)),
          TI = null !== (RI = null === QI || void 0 === QI ? void 0 : QI.subquests.find((II => "ready" === II.status))) && void 0 !== RI ? RI : null === QI || void 0 === QI ? void 0 : QI.subquests.find((II => "active" === II.status));
        return TI ? {
          kind: "step",
          questId: QI.id,
          questNameKey: QI.nameKey,
          step: TI
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((II => !SR(II)))
      }
      advance() {
        var II;
        this.current = this.GO ? null : null !== (II = this.pending.shift()) && void 0 !== II ? II : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function SR(II) {
      return HR(II.questCompletionKind)
    }

    function HR(II) {
      return "skillLevel" === II || "landmark" === II || "npcNote" === II
    }
    var pR = sI(41742),
      vR = sI(41749),
      KR = sI(41712),
      rR = sI(3450);
    const dR = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function jR(II) {
      const RI = new rR.h(II);
      return {
        radius: 45,
        squareness: 3,
        wobbles: dR.map((II => {
          let {
            lobes: sI,
            amount: WI
          } = II;
          return {
            lobes: sI[Math.floor(RI.next() * sI.length)],
            amount: WI[0] + RI.next() * (WI[1] - WI[0]),
            phase: 2 * RI.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function nR(II) {
      let {
        radius: RI,
        squareness: sI,
        wobbles: WI,
        samples: QI
      } = II;
      const TI = [];
      for (let eI = 0; eI < QI; eI++) {
        const II = 2 * Math.PI * eI / QI,
          gI = Math.cos(II),
          MI = Math.sin(II),
          OI = RI * (Math.abs(gI) ** sI + Math.abs(MI) ** sI) ** (-1 / sI) * WI.reduce(((RI, sI) => {
            let {
              lobes: WI,
              amount: QI,
              phase: TI
            } = sI;
            return RI + QI * Math.sin(WI * II + TI)
          }), 1);
        TI.push(`${(50+OI*gI).toFixed(2)} ${(50+OI*MI).toFixed(2)}`)
      }
      return `M${TI.join("L")}Z`
    }
    var ZR = sI(5038);
    const LR = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class CR {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.pJ = !1, this.mountCompass = II => {
          var RI;
          if (null === (RI = this.stopLayout) || void 0 === RI || RI.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !II || this.pJ) return;
          const sI = II.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: II,
            track: sI,
            label: II.querySelector(".SkyblockCompassLabel")
          }, sI.replaceChildren();
          for (let QI = 0; QI < 4; QI++) {
            const II = document.createElement("span");
            II.className = "SkyblockCompassCardinal", sI.appendChild(II), this.cardinals.push(II)
          }
          const WI = (0, KR.d)(LR, [II], this.layout);
          this.stopLayout = () => {
            WI(), sI.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = II => {
          this.terrain = this.pJ ? null : II, this.render(this.frame)
        }, this.mountMinimapSearchArea = II => {
          this.mountSearchArea("minimap", II)
        }, this.mountMapSearchArea = II => {
          this.mountSearchArea("map", II)
        }, this.mountPlayer = II => {
          this.player = this.pJ ? null : II, this.render(this.frame)
        }, this.mountWaypoint = II => {
          var RI, sI;
          if (null === (RI = this.stopWaypoint) || void 0 === RI || RI.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !II || this.pJ) return;
          const WI = II.querySelector(".SkyblockQuestWaypointMarker");
          WI.replaceChildren((0, vR.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: II,
            marker: WI,
            clip: II.querySelector(".SkyblockQuestWaypointTextClip"),
            text: II.querySelector(".SkyblockQuestWaypointText"),
            label: II.querySelector(".SkyblockQuestWaypointLabel"),
            distance: II.querySelector(".SkyblockQuestWaypointDistance"),
            hint: II.querySelector(".SkyblockQuestWaypointHint")
          };
          const QI = () => {
              this.waypointMarkerSize = {
                width: WI.offsetWidth,
                height: WI.offsetHeight
              }, this.waypointInset = {
                x: WI.offsetWidth / 2 + 8,
                top: WI.offsetHeight + 8,
                bottom: 8
              }
            },
            TI = new ResizeObserver((() => {
              QI(), this.render(this.frame)
            }));
          TI.observe(WI, {
            box: "border-box"
          });
          const eI = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", eI), null === (sI = window.visualViewport) || void 0 === sI || sI.addEventListener("resize", eI), this.stopWaypoint = () => {
            var II;
            TI.disconnect(), window.removeEventListener("resize", eI), null === (II = window.visualViewport) || void 0 === II || II.removeEventListener("resize", eI)
          }, eI(), QI(), this.render(this.frame)
        }, this.mountWaypointOrigin = II => {
          var RI;
          if (null === (RI = this.stopWaypointOrigin) || void 0 === RI || RI.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = II && !this.pJ ? Number(II.dataset.notificationToken) : null, II && !this.pJ && !(0, ZR.e)()) {
            const RI = {
              nameKey: II.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = RI;
            const sI = () => {
                const sI = II.getBoundingClientRect();
                RI.x = (sI.left + sI.width / 2) / window.innerWidth * 100, RI.y = (sI.top + sI.height / 2) / window.innerHeight * 100
              },
              WI = new ResizeObserver(sI);
            WI.observe(II.parentElement), WI.observe(II), window.addEventListener("resize", sI), this.stopWaypointOrigin = () => {
              WI.disconnect(), window.removeEventListener("resize", sI)
            }, sI()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const II = this.compass.root,
            RI = getComputedStyle(II),
            sI = getComputedStyle(document.documentElement),
            WI = parseFloat(sI.fontSize),
            QI = parseFloat(RI.getPropertyValue("--compass-icon-size")) * WI,
            TI = "1" === RI.getPropertyValue("--compass-fit-top").trim(),
            eI = TI ? 1 : 8,
            gI = Array.from(document.querySelectorAll(LR), (II => {
              var RI;
              return (null !== (RI = II.querySelector(".MiddleTextTop")) && void 0 !== RI ? RI : II).getBoundingClientRect()
            })).filter((II => II.width > 0 && II.height > 0));
          let MI = (parseFloat(sI.getPropertyValue("--notchTop")) || 0) + eI,
            OI = "";
          if (TI) {
            const RI = window.innerWidth / 2,
              sI = II.getBoundingClientRect().height,
              TI = [MI, ...gI.map((II => Math.max(MI, II.bottom + eI)))].sort(((II, RI) => II - RI));
            for (const II of TI) {
              let TI = RI - 8;
              for (const WI of gI) WI.bottom + eI <= II || WI.top >= II + sI + eI || (TI = Math.min(TI, WI.right <= RI ? RI - WI.right - 8 : WI.left - RI - 8));
              const lI = 2 * TI - QI;
              if (lI >= 16 * WI) {
                OI = `${lI}px`, MI = II;
                break
              }
            }
          }
          II.style.maxWidth !== OI && (II.style.maxWidth = OI);
          const lI = II.getBoundingClientRect(),
            AI = this.compassSize.trackHalfWidth;
          if (lI.width > 0) {
            const II = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: II.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * QI / II.width
          }
          if (!OI)
            for (const cI of gI) cI.right > lI.left - 8 && cI.left < lI.right + 8 && (MI = Math.max(MI, cI.bottom + eI));
          II.style.top = `${MI}px`, this.compassSize.trackHalfWidth !== AI && this.render(this.frame)
        }
      }
      mountSearchArea(II, RI) {
        this.searchAreas[II] = this.pJ ? null : RI, this.render(this.frame)
      }
      render(II) {
        if (this.pJ) return;
        if (this.frame = II, this.compass && (FR(this.compass.root, !II), II)) {
          const RI = this.compassSize.trackHalfWidth / 50;
          II.compass.cardinals.forEach(((II, sI) => {
            const WI = this.cardinals[sI];
            WI.textContent !== II.name && (WI.textContent = II.name), FR(WI, II.hidden), WI.style.translate = II.left * RI + "px"
          }));
          const sI = new Set;
          II.compass.markers.forEach(((WI, QI) => {
            var TI;
            sI.add(WI.id);
            let eI = this.markers.get(WI.id);
            eI || (eI = document.createElement("span"), eI.className = "SkyblockCompassMarker", this.markers.set(WI.id, eI), this.compass.track.appendChild(eI)), eI.dataset.icon !== WI.icon && (eI.dataset.icon = WI.icon, eI.replaceChildren((0, vR.e)(WI.icon))), eI.style.color = null !== (TI = WI.colour) && void 0 !== TI ? TI : "", eI.style.translate = WI.left * RI + "px", eI.style.zIndex = String(II.compass.markers.length - QI), eI.title !== WI.name && (eI.title = WI.name)
          }));
          for (const [II, WI] of this.markers) sI.has(II) || (WI.remove(), this.markers.delete(II));
          this.compass.label.textContent !== II.compass.label && (this.compass.label.textContent = II.compass.label)
        }
        this.terrain && (FR(this.terrain, !(null !== II && void 0 !== II && II.minimap)), null !== II && void 0 !== II && II.minimap && (this.terrain.style.transform = II.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", II.minimap.iconRotation)));
        const RI = null === II || void 0 === II ? void 0 : II.searchArea;
        for (const sI of [this.searchAreas.minimap, this.searchAreas.map])
          if (sI && (FR(sI, !RI), RI)) {
            if (this.searchAreaPath.seed !== RI.shapeSeed && (this.searchAreaPath = {
                seed: RI.shapeSeed,
                d: nR(jR(RI.shapeSeed))
              }), sI.dataset.shapeSeed !== RI.shapeSeed) {
              sI.dataset.shapeSeed = RI.shapeSeed;
              for (const II of sI.querySelectorAll("path")) II.setAttribute("d", this.searchAreaPath.d)
            }
            sI.style.left = `${RI.left}%`, sI.style.top = `${RI.top}%`, sI.style.width = `${RI.width}%`, sI.style.height = `${RI.height}%`
          } if (this.player && (FR(this.player, !(null !== II && void 0 !== II && II.player) || II.player.hidden), null !== II && void 0 !== II && II.player && (this.player.style.left = `${II.player.left}%`, this.player.style.top = `${II.player.top}%`, this.player.style.setProperty("--map-player-rotation", II.player.rotation))), this.waypoint) {
          const {
            root: RI,
            marker: sI,
            clip: WI,
            text: QI,
            label: TI,
            distance: eI,
            hint: gI
          } = this.waypoint, MI = !(null !== II && void 0 !== II && II.waypoint) || null !== II.waypoint.popupToken && II.waypoint.popupToken !== this.waypointOriginToken;
          FR(RI, MI);
          let OI = 1;
          const lI = this.waypointLaunch;
          if (!MI && lI && II.waypoint.nameKey === lI.nameKey) {
            const II = performance.now();
            lI.startedAt ??= II, OI = Math.min(1, Math.max(0, (II - lI.startedAt - 450) / 1e3)), sI.style.opacity = String(Math.min(1, (II - lI.startedAt) / 150)), 1 === OI && (this.waypointLaunch = null)
          } else sI.style.opacity = "", lI && null !== lI.startedAt && (this.waypointLaunch = null);
          if (RI.classList.toggle("Launching", OI < 1), null !== II && void 0 !== II && II.waypoint) {
            const RI = this.waypointInset,
              MI = "quest_talk" === II.waypoint.markerIcon ? function(II, RI, sI) {
                if (!II.text || null === II.blockHeight || 0 === II.nearness) return II;
                const WI = II.blockHeight / 100 * sI.height,
                  QI = -II.nearness * (iR * WI + RI.width / 2),
                  TI = II.nearness * (mR * WI + RI.height / 2);
                return {
                  ...II,
                  text: {
                    x: II.text.x + QI / sI.width * 100,
                    y: II.text.y + TI / sI.height * 100
                  }
                }
              }(II.waypoint, this.waypointMarkerSize, this.viewport) : II.waypoint,
              AI = (0, pR.c)(MI, RI, this.viewport),
              cI = OI * OI * (3 - 2 * OI),
              zI = OI < 1 ? lI.x + (AI.x - lI.x) * cI : AI.x,
              JI = OI < 1 ? lI.y + (AI.y - lI.y) * cI : AI.y;
            sI.style.translate = `${zI}vw ${JI}vh`, WI.style.clipPath = `inset(${RI.top}px ${RI.x}px ${RI.bottom}px)`, FR(QI, OI < 1 || !II.waypoint.text), QI.style.opacity = String(1 - II.waypoint.nearness), II.waypoint.text && (QI.style.translate = `${II.waypoint.text.x}vw ${II.waypoint.text.y}vh`), TI.textContent !== II.waypoint.name && (TI.textContent = II.waypoint.name), this.markerIcon !== II.waypoint.markerIcon && (this.markerIcon = II.waypoint.markerIcon, sI.replaceChildren((0, vR.e)(this.markerIcon))), eI.textContent !== II.waypoint.distance && (eI.textContent = II.waypoint.distance), FR(gI, null === II.waypoint.hint), null !== II.waypoint.hint && gI.textContent !== II.waypoint.hint && (gI.textContent = II.waypoint.hint)
          }
        }
      }
      dispose() {
        var II, RI;
        this.mountWaypointOrigin(null), this.render(null), null === (II = this.stopLayout) || void 0 === II || II.call(this), this.stopLayout = null, null === (RI = this.stopWaypoint) || void 0 === RI || RI.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.pJ = !0
      }
    }

    function FR(II, RI) {
      II.hidden !== RI && (II.hidden = RI)
    }
    const iR = .55,
      mR = .6;
    var VR = sI(41733);
    const DR = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class BR {
      constructor(II, RI, sI, WI) {
        this.map = II, this.quests = RI, this.compass = sI, this.display = new CR, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.pJ = !1, this.snapshot = null, this.texts = new Map, this.translate = WI
      }
      setTranslator(II, RI) {
        this.translate = II, this.locale = RI, this.metresFormat = new Intl.NumberFormat(RI), this.texts.clear()
      }
      translateCached(II, RI) {
        const sI = void 0 === RI ? II : `${II} ${RI}`;
        let WI = this.texts.get(sI);
        return void 0 === WI && (this.texts.size >= 500 && this.texts.clear(), WI = this.translate(II, void 0 === RI ? void 0 : {
          distance: RI
        }), this.texts.set(sI, WI)), WI
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(II, RI, sI) {
        if (this.pJ) return;
        if (!II) return this.snapshot = null, void this.display.render(null);
        const WI = this.map.getSnapshot().map,
          QI = sI.cameraHeading,
          eI = {
            ...this.display.compassSize,
            tanHalfFovX: sI.tanHalfFovX,
            pitch: sI.cameraPitch
          },
          gI = [];
        if (WI)
          for (const TI of this.compass.frame(II, QI, RI)) {
            const II = JI(TI.offset, eI);
            null !== II && gI.push({
              ...TI,
              left: II
            })
          }
        const MI = function(II, RI) {
            const sI = [],
              WI = II => "quest" === II.kind ? II.distance - 1 : II.distance,
              QI = [...II].sort(((II, RI) => WI(II) - WI(RI) || II.id.localeCompare(RI.id)));
            for (const TI of QI) {
              let II = !1;
              if ("quest" !== TI.kind)
                for (const WI of sI)
                  if (Math.abs(WI.left - TI.left) < RI) {
                    II = !0;
                    break
                  } II || sI.push(TI)
            }
            return sI
          }(gI, this.display.compassSpacing),
          OI = function(II) {
            let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              sI = null;
            for (const WI of II) Math.abs(WI.offset) <= RI && (!sI || WI.distance < sI.distance || WI.distance === sI.distance && Math.abs(WI.offset) < Math.abs(sI.offset)) && (sI = WI);
            return sI
          }(MI),
          lI = II => {
            var RI;
            return null !== (RI = II.displayName) && void 0 !== RI ? RI : this.translateCached(II.nameKey)
          },
          AI = {
            compass: {
              markers: MI.map((II => ({
                id: II.id,
                icon: II.icon,
                colour: II.colour,
                name: lI(II),
                left: II.left
              }))),
              cardinals: VR.c.map((II => {
                let {
                  name: RI,
                  bearing: sI
                } = II;
                const WI = JI(cI.b.computeShortestRotation(QI, sI), eI);
                return {
                  name: RI,
                  left: null !== WI && void 0 !== WI ? WI : 0,
                  hidden: null === WI
                }
              })),
              label: OI ? `${lI(OI)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",xI(OI.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== WI && void 0 !== WI && WI.background) {
          const RI = II[0] - WI.mapOrigin[0],
            sI = II[2] - WI.mapOrigin[2],
            {
              rotation: eI,
              transform: gI
            } = (0, TI.d)(RI, sI, QI, WI.background.bounds);
          AI.minimap = {
            transform: gI,
            iconRotation: -eI + "rad"
          };
          const [MI, OI] = (0, TI.c)(RI, sI, WI.background.bounds);
          AI.player = {
            left: MI,
            top: OI,
            hidden: MI < 0 || OI < 0 || MI > 100 || OI > 100,
            rotation: -eI + "rad"
          }
        }
        const {
          waypoint: zI
        } = this.quests.getSnapshot();
        if ("search" === (null === zI || void 0 === zI ? void 0 : zI.questMarkerIcon) && null !== WI && void 0 !== WI && WI.background) {
          const {
            bounds: II
          } = WI.background, [RI, sI] = (0, TI.c)(zI.position[0] - WI.mapOrigin[0], zI.position[2] - WI.mapOrigin[2], II);
          AI.searchArea = {
            left: RI,
            top: sI,
            width: 6400 / (II.mapMaxX - II.mapMinX),
            height: 6400 / (II.mapMaxZ - II.mapMinZ),
            shapeSeed: zI.nameKey
          }
        }
        const qI = this.quests.getNotificationSnapshot(),
          XI = "completion" === (null === qI || void 0 === qI ? void 0 : qI.phase) && !HR(qI.kind);
        if (zI && !XI) {
          const RI = Math.hypot(...zI.position.map(((RI, sI) => RI - II[sI]))),
            WI = Math.round(RI),
            QI = "talk" === zI.questMarkerIcon ? Math.min(1, Math.max(0, (10 - RI) / 5)) : 0,
            TI = sI.projectWorldPosToViewport(zI.position),
            eI = TI && sI.projectWorldPosToViewport([zI.position[0], zI.position[1] - 1, zI.position[2]]);
          AI.waypoint = {
            ...sI.projectWorldPosToScreenPos(zI.position),
            text: TI,
            nearness: QI * QI * (3 - 2 * QI),
            blockHeight: TI && eI ? eI.y - TI.y : null,
            name: this.translateCached(zI.nameKey),
            nameKey: zI.nameKey,
            markerIcon: zI.questMarkerIcon ? DR[zI.questMarkerIcon] : "quest",
            popupToken: (null === qI || void 0 === qI ? void 0 : qI.waypointNameKey) === zI.nameKey ? qI.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(WI)),
            hint: "search" === zI.questMarkerIcon && Math.hypot(zI.position[0] - II[0], zI.position[2] - II[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = AI, this.display.render(AI)
      }
      dispose() {
        this.pJ = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const tR = "skyblockSkillsView";
    class fR extends OI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          sI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II => II,
          WI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          QI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => II;
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = RI, this.translate = sI, this.locale = WI, this.itemName = QI, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(II, RI, sI) {
        this.translate = II, RI !== this.locale && (this.numberFormat = new Intl.NumberFormat(RI)), this.locale = RI, this.itemName = sI, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(II) {
        let RI = this.skillText.get(II);
        return RI || (RI = {
          label: this.translate(`skyblockGame:${II}`),
          description: this.translate(`skyblockGame:${II}Description`)
        }, this.skillText.set(II, RI)), RI
      }
      sources(II) {
        if ("mining" === II || "fishing" === II) return this.buildSources(II);
        let RI = this.sourceText.get(II);
        return RI || (RI = this.buildSources(II), this.sourceText.set(II, RI)), RI
      }
      buildSources(II) {
        const RI = this.translate;
        return "exploration" === II ? [RI("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), RI("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === II ? [RI("skyblockGame:logSource", {
          xp: this.number(cR["Maple Log"])
        })] : "combat" === II ? [RI("skyblockGame:creatureKillSource"), RI("skyblockGame:noEnvironmentalXp")] : "farming" === II ? [RI("skyblockGame:cropSource", {
          xp: this.number(qR["Wheat|FreshlyGrown"])
        }), RI("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), RI("skyblockGame:noYoungCropXp")] : Object.entries("mining" === II ? JR : XR).map((II => {
          let [sI, WI] = II;
          return RI("skyblockGame:itemXpSource", {
            item: this.itemName(sI),
            xp: this.number(WI)
          })
        }))
      }
      number(II) {
        return this.numberFormat.format(II)
      }
      benefit(II, RI) {
        const sI = TR(II, RI);
        return this.translate(sI.translationKey, {
          bonus: this.number(sI.percent)
        })
      }
      rA(II) {
        if (!this.pJ) {
          if ("snapshot" === II.kind) this.progress = II.progress, this.pending.clear(), this.recent = null;
          else if ("award" === II.kind && this.progress) {
            const {
              award: RI
            } = II;
            this.progress = {
              ...this.progress,
              [RI.skill]: RI.after
            };
            for (const [II, WI] of this.pending) WI.skill === RI.skill && this.pending.delete(II);
            const sI = RI.after.level > RI.before.level;
            this.recordGain(RI.skill, RI.amount, sI ? ++this.nextLevelUpToken : null), sI && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: RI.skill,
              beforeLevel: RI.before.level,
              level: RI.after.level
            })
          } else {
            if ("rejectBlock" === II.kind) return void this.rejectBlock(II.position);
            if ("open" === II.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(II, RI, sI) {
        if (!this.progress || this.pJ || sI) return;
        const WI = function(II, RI) {
          const sI = II.split("|")[0];
          return "Air" === RI || RI === `Barkless ${II}` ? Object.hasOwn(cR, sI) ? {
            skill: "foraging",
            amount: cR[sI]
          } : "Air" !== RI ? null : Object.hasOwn(JR, II) ? {
            skill: "mining",
            amount: JR[II]
          } : OR(II) ? {
            skill: "farming",
            amount: 10
          } : AR(II) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(qR, II) ? {
            skill: "farming",
            amount: qR[II]
          } : Object.hasOwn(mI, II) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(RI, "Air");
        if (!WI) return;
        const QI = II.join(",");
        if (this.pending.has(QI)) return;
        const TI = this.predictedProgress(WI.skill).totalXp + WI.amount;
        Number.isSafeInteger(TI) && (this.pending.set(QI, {
          ...WI,
          expires: this.now() + 2e3
        }), this.recordGain(WI.skill, 0), this.emit())
      }
      rejectBlock(II) {
        this.pending.delete(II.join(",")) && this.emit()
      }
      nA() {
        if (this.pJ) return;
        let II = !1;
        for (const [RI, sI] of this.pending) sI.expires <= this.now() && (this.pending.delete(RI), II = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, II = !0), II && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(II, RI) {
        var sI, WI;
        let QI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const TI = (null === (sI = this.recent) || void 0 === sI ? void 0 : sI.skill) === II && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          eI = (null === (WI = this.recent) || void 0 === WI ? void 0 : WI.skill) === II && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: II,
          confirmed: TI + RI,
          expires: this.now() + 3e3,
          levelUpToken: null !== QI && void 0 !== QI ? QI : eI
        }
      }
      pendingXp(II) {
        let RI = 0;
        for (const sI of this.pending.values()) sI.skill === II && (RI += sI.amount);
        return RI
      }
      predictedProgress(II) {
        const RI = this.progress[II],
          sI = this.pendingXp(II);
        return sI ? gR(RI.totalXp + sI, II) : RI
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var II, RI, sI;
        const WI = this.progress ? aI.map((II => {
            const RI = this.predictedProgress(II);
            return {
              ...this.text(II),
              icon: wR[II],
              benefit: this.benefit(II, RI.level),
              sources: this.sources(II),
              id: II,
              selected: II === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(RI.level)
              }),
              xp: null === RI.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(RI.xpIntoLevel),
                target: this.number(RI.xpForNextLevel)
              }),
              percent: null === RI.xpForNextLevel ? 100 : Math.min(100, RI.xpIntoLevel / RI.xpForNextLevel * 100)
            }
          })) : [],
          QI = WI.find((II => {
            var RI;
            return II.id === (null === (RI = this.recent) || void 0 === RI ? void 0 : RI.skill)
          })),
          TI = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: WI,
          detail: null !== (II = WI.find((II => II.selected))) && void 0 !== II ? II : null,
          overallLevel: this.progress ? aI.reduce(((II, RI) => II + this.predictedProgress(RI).level), 0) : null,
          hud: QI && TI > 0 ? {
            skill: QI,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(TI)
            }),
            levelUpToken: null !== (RI = null === (sI = this.recent) || void 0 === sI ? void 0 : sI.levelUpToken) && void 0 !== RI ? RI : null,
            colour: kR(QI.id)
          } : null
        }
      }
    }
    const YR = Math.max(1600, 600, 950) + 400,
      UR = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      GR = "skyblockQuestsView",
      uR = "skyblockQuestNotificationView";
    class NR extends OI {
      constructor(II, RI, sI) {
        let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(II, QI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = RI, this.translate = sI, this.now = TI, this.locale = eI, this.publishNotification = gI, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var II, RI;
          this.selected = null !== (II = null === (RI = this.authoritative) || void 0 === RI ? void 0 : RI.trackedQuestId) && void 0 !== II ? II : null, this.show()
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const II = this.snapshot.detail;
          !this.pJ && null !== II && void 0 !== II && II.canTrack && (this.trackReplyDeadline = this.now() + WI.b, this.requestTracking(II.id), this.emit())
        }, this.viewDialogue = () => {
          const II = this.snapshot.detail;
          var RI;
          II && (null === (RI = this.onViewDialogue) || void 0 === RI || RI.call(this, II.id))
        }, this.notifications = new xR(TI, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var II, RI;
        return null !== (II = null === (RI = this.authoritative) || void 0 === RI ? void 0 : RI.trackedQuestId) && void 0 !== II ? II : null
      }
      notify(II) {
        !this.pJ && this.notifications.enqueue(II) && this.emitNotification()
      }
      setNotificationsHeld(II) {
        (this.notifications.setHeld(II) || II) && this.emitNotification()
      }
      nA() {
        var II, RI;
        if (this.pJ) return;
        this.notifications.nA() && this.emitNotification();
        let sI = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, sI = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, sI = !0);
        const WI = aR(this.authoritative);
        null !== WI && void 0 !== WI && null !== (II = WI.questClock) && void 0 !== II && II.running && this.clockText(WI) !== (null === (RI = this.snapshot.tracked) || void 0 === RI ? void 0 : RI.clock) && (sI = !0), sI && this.emit()
      }
      setTranslator(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = II, this.locale = RI, this.emitNotification(), this.emit()
      }
      rA(II) {
        if (!this.pJ)
          if ("completion" === II.kind) this.notify(II.questCompletion);
          else if ("landmark" === II.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: II.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === II.kind) {
          var RI, sI, WI;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: II.npcNoteTitleKey,
            textKey: II.npcNoteTextKey,
            params: null !== (RI = II.npcNoteParams) && void 0 !== RI ? RI : {},
            nameKeys: null !== (sI = II.npcNoteNameKeys) && void 0 !== sI ? sI : {},
            iconItem: null !== (WI = II.npcNoteIconItem) && void 0 !== WI ? WI : null
          })
        } else if ("open" === II.kind) this.show();
        else if ("guidance" === II.kind) this.waypoint = II.waypoint, this.compassTarget = II.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === II.kind) {
          this.authoritative = II.snapshot, this.notifications.nA() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const RI = this.trackedStepPulse;
          this.updateTrackedStepPulse(II.snapshot), this.emit(), this.trackedStepPulse > RI && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.pJ || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var II;
        return null !== (II = this.translateWithIcons) && void 0 !== II ? II : this.translate
      }
      clockText(II) {
        const RI = II.questClock;
        if (!RI) return null;
        const sI = RI.elapsedMs + (RI.running ? this.now() - this.receivedAt : 0);
        return void 0 === RI.countdownFromMs ? ZI(sI, !1) : ZI(1e3 * Math.ceil(Math.max(0, RI.countdownFromMs - sI) / 1e3), !1)
      }
      updateTrackedStepPulse(II) {
        var RI, sI, WI;
        const QI = aR(II);
        if (!QI) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const TI = II => QI.subquests.filter((RI => II(RI.status))).map((II => II.id)),
          eI = TI((II => "completed" === II || "skipped" === II)),
          gI = TI((II => "locked" !== II)),
          MI = (null === (RI = this.trackedSteps) || void 0 === RI ? void 0 : RI.questId) === QI.id && QI.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (MI) {
          const II = eI.filter((II => !MI.finished.has(II))),
            RI = TI((II => "active" === II || "ready" === II)).filter((II => !MI.unlocked.has(II)));
          II.length > 0 && this.trackedStepPulse++, (II.length > 0 || RI.length > 0) && (this.trackedChange = {
            finished: new Set(II),
            unlocked: new Set(RI),
            expiresAt: this.now() + YR
          })
        } else {
          var OI;
          this.trackedStepPulse = (null === (OI = this.trackedSteps) || void 0 === OI ? void 0 : OI.questId) === QI.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: QI.id,
          progress: QI.progress,
          finished: new Set([...null !== (sI = null === MI || void 0 === MI ? void 0 : MI.finished) && void 0 !== sI ? sI : [], ...eI]),
          unlocked: new Set([...null !== (WI = null === MI || void 0 === MI ? void 0 : MI.unlocked) && void 0 !== WI ? WI : [], ...gI])
        }
      }
      entry(II, RI) {
        var sI, WI;
        const QI = II.id === (null === (sI = this.authoritative) || void 0 === sI ? void 0 : sI.trackedQuestId),
          TI = null !== this.trackReplyDeadline,
          eI = this.questTextTranslator(),
          gI = II.subquests.map((RI => {
            var sI, WI, TI, gI, MI, OI;
            const lI = null !== (sI = RI.handInNpcName) && void 0 !== sI ? sI : II.giverName,
              AI = this.translate("skyblockGame:progress", {
                current: RI.progress.toLocaleString(this.locale),
                target: RI.target.toLocaleString(this.locale)
              }),
              cI = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: lI ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [RI.status],
              zI = "active" === RI.status || "ready" === RI.status;
            return {
              id: RI.id,
              name: bR(eI, RI.nameKey, RI.nameParams),
              description: bR(eI, RI.descriptionKey, RI.descriptionParams),
              progress: AI,
              status: RI.status,
              statusLabel: cI ? this.translate(cI, {
                npc: lI
              }) : AI,
              iconItem: zI && null !== (WI = RI.questIconItem) && void 0 !== WI ? WI : null,
              barPercent: "active" === RI.status && RI.showsProgressBar ? Math.min(100, 100 * RI.progress / RI.target) : null,
              justFinished: QI && null !== (TI = null === (gI = this.trackedChange) || void 0 === gI ? void 0 : gI.finished.has(RI.id)) && void 0 !== TI && TI,
              justUnlocked: QI && null !== (MI = null === (OI = this.trackedChange) || void 0 === OI ? void 0 : OI.unlocked.has(RI.id)) && void 0 !== MI && MI
            }
          }));
        return {
          id: II.id,
          name: bR(eI, II.nameKey, II.nameParams),
          description: bR(eI, II.descriptionKey, II.descriptionParams),
          progress: RI ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: II.progress.toLocaleString(this.locale),
            target: II.target.toLocaleString(this.locale)
          }),
          completed: RI,
          tracked: QI,
          selected: II.id === this.selected,
          canTrack: !RI && !QI && !TI,
          trackLabel: this.translate(QI ? "skyblockGame:trackingQuest" : TI ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== II.id,
          subquests: gI,
          focusStep: null !== (WI = gI.find((II => null !== II.barPercent))) && void 0 !== WI ? WI : null,
          clock: this.clockText(II)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var II, RI, sI, WI, QI, TI, eI, gI, MI, OI;
        const lI = [...null !== (II = null === (RI = this.authoritative) || void 0 === RI ? void 0 : RI.active) && void 0 !== II ? II : [], ...null !== (sI = null === (WI = this.authoritative) || void 0 === WI ? void 0 : WI.completed) && void 0 !== sI ? sI : []];
        var AI, cI, zI, JI;
        lI.some((II => II.id === this.selected)) || (this.selected = null !== (AI = null !== (cI = null === (zI = this.authoritative) || void 0 === zI ? void 0 : zI.trackedQuestId) && void 0 !== cI ? cI : null === (JI = lI[0]) || void 0 === JI ? void 0 : JI.id) && void 0 !== AI ? AI : null);
        const qI = null !== (QI = null === (TI = this.authoritative) || void 0 === TI ? void 0 : TI.active.map((II => this.entry(II, !1)))) && void 0 !== QI ? QI : [];
        qI.sort(((II, RI) => Number(RI.tracked) - Number(II.tracked)));
        const XI = null !== (eI = null === (gI = this.authoritative) || void 0 === gI ? void 0 : gI.completed.map((II => this.entry(II, !0)))) && void 0 !== eI ? eI : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: qI,
          completed: XI,
          completedExpanded: this.completedExpanded,
          detail: null !== (MI = [...qI, ...XI].find((II => II.selected))) && void 0 !== MI ? MI : null,
          tracked: null !== (OI = qI.find((II => II.tracked))) && void 0 !== OI ? OI : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function aR(II) {
      var RI;
      return null !== (RI = null === II || void 0 === II ? void 0 : II.active.find((RI => RI.id === II.trackedQuestId))) && void 0 !== RI ? RI : null
    }
    const oR = "skyblockDungeonsView";
    class PR extends OI {
      constructor(II, RI) {
        let sI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          WI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = RI, this.locale = sI, this.requestEnter = WI, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = II => {
          this.selected = II, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const II = this.pickerEntry(),
            RI = null === II || void 0 === II ? void 0 : II.difficulties[this.pageIndex];
          void 0 !== RI && null !== RI.unlockedBoss && (this.close(), this.requestEnter(II.id, RI.difficulty))
        }
      }
      setTranslator(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = II, this.locale = RI, this.emit()
      }
      rA(II) {
        var RI, sI;
        if (!this.pJ) return "open" === II.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== II.kind ? "snapshot" === II.kind && (this.authoritative = II.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (RI = null === (sI = this.pickerEntry()) || void 0 === sI ? void 0 : sI.difficulties.length) && void 0 !== RI ? RI : 1) - 1)), null === II.snapshot && this.open ? this.close() : this.emit()) : this.choose(II.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(II) {
        var RI;
        const sI = null === (RI = this.authoritative) || void 0 === RI ? void 0 : RI.dungeons.find((RI => RI.id === II));
        void 0 !== sI ? this.open && this.pickerDungeonId === II || (this.pickerDungeonId = II, this.pageIndex = Math.max(0, sI.difficulties.findLastIndex((II => null !== II.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${II}`)
      }
      turnTo(II) {
        var RI, sI;
        const WI = null !== (RI = null === (sI = this.pickerEntry()) || void 0 === sI ? void 0 : sI.difficulties.length) && void 0 !== RI ? RI : 0;
        II < 0 || II >= WI || II === this.pageIndex || (this.pageIndex = II, this.emit())
      }
      pickerEntry() {
        var II, RI;
        return null !== (II = null === (RI = this.authoritative) || void 0 === RI ? void 0 : RI.dungeons.find((II => II.id === this.pickerDungeonId))) && void 0 !== II ? II : null
      }
      difficulty(II) {
        const RI = II.completions > 0,
          sI = null === II.bestMs ? null : ZI(II.bestMs);
        return {
          difficulty: II.difficulty,
          label: this.translate(jI[II.difficulty]),
          colour: nI[II.difficulty],
          beaten: RI,
          bestTime: sI,
          completions: II.completions,
          summary: RI ? [null === sI ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: sI
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: II.completions.toLocaleString(this.locale)
          })].filter((II => null !== II)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(II) {
        const RI = II.difficulties.map((II => this.difficulty(II))),
          sI = RI.filter((II => II.beaten)).length;
        return {
          id: II.id,
          name: this.translate(II.nameKey),
          selected: II.id === this.selected,
          beatenSummary: `${sI} / ${RI.length}`,
          difficulties: RI
        }
      }
      picker() {
        const II = this.pickerEntry();
        if (null === II || 0 === II.difficulties.length) return null;
        const RI = II.difficulties.map(((RI, sI) => {
          var WI, QI, TI, eI;
          const gI = RI.unlockedBoss,
            MI = null === gI ? this.lockedHint(II, sI) : null;
          return {
            ...this.difficulty(RI),
            unlocked: null !== gI,
            bossName: null === gI ? null : this.translate(gI.bossNameKey),
            bossMobType: null !== (WI = null === gI || void 0 === gI ? void 0 : gI.bossMobType) && void 0 !== WI ? WI : null,
            bossMobVariation: null !== (QI = null === gI || void 0 === gI ? void 0 : gI.bossMobVariation) && void 0 !== QI ? QI : null,
            lockedHint: null !== (TI = null === MI || void 0 === MI ? void 0 : MI.text) && void 0 !== TI ? TI : null,
            lockedHintHighlight: null !== (eI = null === MI || void 0 === MI ? void 0 : MI.highlight) && void 0 !== eI ? eI : null,
            current: sI === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(II.nameKey),
          pages: RI,
          page: RI[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < RI.length - 1
        }
      }
      lockedHint(II, RI) {
        var sI, WI, QI;
        if (0 === RI && "number" === typeof II.combatLevelLock) {
          const RI = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: II.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: RI,
            colour: kR("combat"),
            icon: wR.combat
          })
        }
        const TI = null !== (sI = null === (WI = this.authoritative) || void 0 === WI ? void 0 : WI.dungeons) && void 0 !== sI ? sI : [],
          eI = RI > 0 ? II : null !== (QI = TI[TI.indexOf(II) - 1]) && void 0 !== QI ? QI : null,
          gI = RI > 0 ? II.difficulties[RI - 1] : null === eI || void 0 === eI ? void 0 : eI.difficulties[0];
        if (null === eI || void 0 === gI) return null;
        const MI = this.translate(eI.nameKey);
        if (null === gI.unlockedBoss) return eI === II ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, gI.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: MI
        }, gI.difficulty);
        const OI = this.translate(gI.unlockedBoss.bossNameKey);
        return eI === II ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: OI
        }, gI.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: OI,
            dungeon: MI
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(II, RI, sI) {
        return this.hintHighlighting(II, RI, "difficulty", {
          name: this.translate(jI[sI]),
          colour: nI[sI],
          icon: null
        })
      }
      hintHighlighting(II, RI, sI, WI) {
        let {
          name: QI,
          colour: TI,
          icon: eI
        } = WI;
        const gI = this.translate(II, {
          ...RI,
          [sI]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(II, {
            ...RI,
            [sI]: QI
          }),
          highlight: 2 === gI.length ? {
            before: gI[0],
            name: QI,
            after: gI[1],
            colour: TI,
            icon: eI
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var II, RI, sI;
        const WI = null !== (II = null === (RI = this.authoritative) || void 0 === RI ? void 0 : RI.dungeons) && void 0 !== II ? II : [];
        var QI, TI;
        WI.some((II => II.id === this.selected)) || (this.selected = null !== (QI = null === (TI = WI[0]) || void 0 === TI ? void 0 : TI.id) && void 0 !== QI ? QI : null);
        const eI = WI.map((II => this.entry(II)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: eI,
          detail: null !== (sI = eI.find((II => II.selected))) && void 0 !== sI ? sI : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const yR = ["mining", "farming", "foraging", "fishing", "combat"],
      hR = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Is = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Rs() {
      for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
      return RI.map(((II, RI) => ({
        amount: II,
        coins: hR[RI],
        xp: Is[RI]
      })))
    }
    const ss = Rs(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Ws = Rs(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Qs = Rs(50, 100, 250, 500, 1e3, 2500, 5e3),
      Ts = Rs(25, 50, 100, 250, 500, 1e3),
      es = Rs(10, 25, 50, 100, 250, 500, 1e3),
      gs = Rs(1, 5, 10, 25, 50);

    function Ms(II, RI) {
      return {
        id: II,
        category: "fishing",
        item: RI,
        drops: [RI],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : es
      }
    }
    const Os = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Ws
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Qs
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Qs
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Ts
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Ts
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Ws
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: ss
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: ss
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: ss
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Qs
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Ws
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Ws
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Ws
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Qs
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Qs
      }, Ms("wheatfish", "Wheatfish"), Ms("darter", "Darter"), Ms("sunset_minnow", "Sunset Minnow"), Ms("root_flounder", "Root Flounder"), Ms("greenfin_loach", "Greenfin Loach"), Ms("red_strongfish", "Red Strongfish"), Ms("green_strongfish", "Green Strongfish"), Ms("boomerang_fish", "Boomerang Fish"), Ms("seahorse", "Seahorse"), Ms("spined_stickleback", "Spined Stickleback"), Ms("moon_strongfish", "Moon Strongfish"), Ms("boulder_bass", "Boulder Bass"), Ms("grass_snapper", "Grass Snapper"), Ms("crystal_wheatfish", "Crystalized Wheatfish", gs), Ms("moonstone_pupfish", "Moonstone Pupfish", gs), Ms("reedglass_minnow", "Reedglass Minnow"), Ms("mangrove_herring", "Mangrove Herring"), Ms("mudline_perch", "Mudline Perch"), Ms("coastal_mullet", "Coastal Mullet"), Ms("reef_sardine", "Reef Sardine"), Ms("root_perch", "Root Perch"), Ms("driftwood_catfish", "Driftwood Catfish"), Ms("aether_minnow", "Aether Minnow"), Ms("needlefish", "Tri-Pointed Needlefish"), Ms("threadfin_bream", "Threadfin Bream"), Ms("mudbelly_tilapia", "Mudbelly Tilapia"), Ms("rotslab_eel", "Rotslab Eel"), Ms("polarflash_electron", "Polarflash Electron"), Ms("mireback_carp", "Mireback Carp"), Ms("blackwater_bream", "Blackwater Bream"), Ms("stone_grouper", "Stone Grouper"), Ms("shadeback_ray", "Shadeback Ray"), Ms("glacial_silverfish", "Glacial Silverfish"), Ms("hatchetfish", "Hatchetfish"), Ms("moonlit_boomerang", "Moonlit Boomerang Fish"), Ms("murkborne_ray", "Murkborne Ray"), Ms("bamboo_catfish", "Bamboo Catfish"), Ms("mossback_arapaima", "Mossback Arapaima"), Ms("murk_stingray", "Murk Stingray"), Ms("channel_sawfish", "Channel Sawfish"), Ms("boned_sturgeon", "Boned Sturgeon"), Ms("oarfish", "Oarfish"), Ms("snakehead", "Snakehead", gs), Ms("eldertide_leviathan", "Eldertide Leviathan", gs), Ms("pithead", "Pithead"), Ms("electric_eel", "Electric Eel"), Ms("shadow_darter", "Shadow Darter"), Ms("abyss_carp", "Abyss Carp"), Ms("nomai_moray", "Nomai Moray"), Ms("silver_dragonfish", "Silver Dragonfish"), Ms("giant_moray", "Giant Moray"), Ms("coelacanth", "Coelacanth", gs), Ms("frost_herring", "Frost Herring"), Ms("permafrost_halibut", "Permafrost Halibut"), Ms("glacial_lanternfish", "Glacial Lanternfish"), Ms("frozen_grenadier", "Frozen Grenadier"), Ms("blackfin_icefish", "Blackfin Icefish"), Ms("moonfish", "Moonfish"), Ms("alpha_strongfish", "Alpha Moon Strongfish"), Ms("deep_lanternfish", "Deepwater Lanternfish", gs), Ms("pearlescent_moonfish", "Pearlescent Moonfish", gs), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Ws
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Ts
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Ts
      }],
      ls = (new Map(Os.map((II => [II.id, II]))), new Map),
      As = new Map;
    for (const Cg of Os) {
      for (const [II, RI] of Object.entries(null !== (cs = Cg.blocks) && void 0 !== cs ? cs : {})) {
        var cs;
        ls.set(II, {
          collection: Cg,
          amount: RI
        })
      }
      for (const II of null !== (zs = Cg.drops) && void 0 !== zs ? zs : []) {
        var zs;
        As.set(II, Cg)
      }
    }

    function qs(II, RI) {
      let sI = 0;
      for (; sI < II.tiers.length && RI >= II.tiers[sI].amount;) sI++;
      return sI
    }
    const Xs = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function ws(II) {
      return Xs[II - 1]
    }
    const Es = "skyblockCollectionsView";
    class ks extends OI {
      constructor(II, RI) {
        let sI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          WI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II => II;
        super(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = RI, this.locale = sI, this.itemName = WI, this.counts = null, this.category = "mining", this.selected = Os[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = II => {
          this.category = II, this.selected = this.inCategory(II)[0].id, this.emit()
        }, this.select = II => {
          this.selected = II, this.emit()
        }
      }
      setTranslator(II, RI, sI) {
        this.translate = II, this.locale = RI, this.itemName = sI, this.emit()
      }
      rA(II) {
        if (!this.pJ)
          if ("collOpen" !== II.kind) {
            (II.collFull || null === this.counts) && (this.counts = new Map);
            for (const [RI, sI] of II.collCounts) this.counts.set(RI, sI);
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
        var II;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const RI = this.inCategory(this.category).map((II => this.collectionView(II))),
          sI = Os.reduce(((II, RI) => II + this.tierOf(RI)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: yR.map((II => this.categoryView(II))),
          collections: RI,
          detail: null !== (II = RI.find((II => II.selected))) && void 0 !== II ? II : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(sI)
          })
        }
      }
      categoryView(II) {
        const RI = this.inCategory(II),
          sI = RI.reduce(((II, RI) => II + this.tierOf(RI)), 0),
          WI = RI.reduce(((II, RI) => II + RI.tiers.length), 0);
        return {
          id: II,
          label: this.translate(`skyblockGame:${II}`),
          icon: wR[II],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(sI),
            target: this.number(WI)
          }),
          selected: II === this.category
        }
      }
      collectionView(II) {
        var RI, sI;
        const WI = null !== (RI = this.counts.get(II.id)) && void 0 !== RI ? RI : 0,
          QI = qs(II, WI),
          TI = null !== (sI = II.tiers[QI]) && void 0 !== sI ? sI : null,
          eI = 0 === QI ? 0 : II.tiers[QI - 1].amount;
        return {
          id: II.id,
          name: this.itemName(II.item),
          icon: II.item,
          selected: II.id === this.selected,
          locked: 0 === WI,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(WI)
          }),
          tier: 0 === QI ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(QI),
          percent: null === TI ? 100 : Math.min(100, (WI - eI) / (TI.amount - eI) * 100),
          progress: null === TI ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(WI),
            target: this.number(TI.amount)
          }),
          nextReward: null === TI ? null : this.reward(II, TI.coins, TI.xp)
        }
      }
      reward(II, RI, sI) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(RI),
          xp: this.number(sI),
          skill: this.translate(`skyblockGame:${II.category}`)
        })
      }
      tierLabel(II) {
        return this.translate("skyblockGame:collectionTier", {
          tier: ws(II)
        })
      }
      tierOf(II) {
        var RI;
        return qs(II, null !== (RI = this.counts.get(II.id)) && void 0 !== RI ? RI : 0)
      }
      inCategory(II) {
        return Os.filter((RI => RI.category === II))
      }
      number(II) {
        return II.toLocaleString(this.locale)
      }
    }
    const bs = "skyblockPortalTransitView",
      xs = "skyblockPortalArrival";
    class Ss {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.QA = II, this.storage = RI, this.now = sI, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      rA(II) {
        const RI = {
          zoneNameKey: II.transitZoneNameKey,
          variation: II.transitZoneVariation,
          colour: II.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(xs, RI), this.show("departure", RI.zoneNameKey, RI.colour, II.transitDurationMs, II.transitDurationMs + 1500, (() => {
          this.storage.removeItem(xs)
        }))
      }
      resumeArrival(II) {
        const RI = this.storage.getItem(xs);
        this.storage.removeItem(xs), null === RI || RI.variation !== II || this.now() - RI.departedAt > 3e4 || this.show("arrival", RI.zoneNameKey, RI.colour, 3200, 2e4)
      }
      finishArrival(II) {
        var RI;
        "arrival" === (null === (RI = this.view) || void 0 === RI ? void 0 : RI.phase) && this.view.token === II && (this.clearTimer(), this.view = null, this.QA(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(II, RI, sI, WI, QI, TI) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: II,
          zoneNameKey: RI,
          colour: sI,
          durationMs: WI
        }, this.QA(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.QA(null), null === TI || void 0 === TI || TI()
        }), QI)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Hs = "skyblockDailyRewardView",
      ps = "skyblockDailyRewardCoin";
    class vs {
      constructor(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.QA = II, this.isBusy = RI, this.holdQuestPopups = sI, this.onHeldCoinsChanged = WI, this.onCoinLanded = QI, this.onStarted = TI, this.onFinished = eI, this.onItemLanded = gI, this.now = MI, this.GO = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var II, RI;
        return null !== (II = null === (RI = this.playing) || void 0 === RI ? void 0 : RI.view) && void 0 !== II ? II : null
      }
      getHeldCoins() {
        var II, RI;
        let sI = 0;
        for (const WI of this.GO) sI += WI.coins;
        return sI - (null !== (II = null === (RI = this.playing) || void 0 === RI ? void 0 : RI.released) && void 0 !== II ? II : 0)
      }
      rA(II) {
        "dailyRewardClaimed" !== II.kind ? (this.queue.push(II), this.nA()) : this.GO.push({
          coins: II.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      nA() {
        const II = this.now();
        if (null === this.playing) return this.releaseUnshown(II), void this.startNext(II);
        const RI = this.playing,
          sI = II - RI.startedAt,
          WI = RI.view.flyingCoins,
          QI = function(II, RI) {
            let sI = 0;
            for (; sI < RI && rs(sI, RI) <= II;) sI++;
            return sI
          }(sI, WI);
        if (QI !== RI.landed) {
          for (let II = QI - RI.landed > 2 ? QI - 1 : RI.landed; II < QI; II++) this.onCoinLanded(II, WI);
          RI.landed = QI, RI.released = Math.round(RI.view.coins * QI / WI), this.onHeldCoinsChanged()
        }
        for (; RI.itemsLanded < RI.view.items.length && 2e3 + 160 * RI.itemsLanded + 630 <= sI;) this.onItemLanded(RI.itemsLanded), RI.itemsLanded++;
        sI >= RI.view.durationMs && (this.finish(), this.startNext(II))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.GO = [], this.QA(null)
      }
      startNext(II) {
        if (0 === this.queue.length || this.isBusy()) return;
        const RI = this.queue.shift();
        this.token++;
        const sI = {
          token: this.token,
          day: RI.dailyRewardDay,
          coins: RI.dailyRewardCoins,
          items: RI.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: RI.dailyRewardDay === KI ? 24 : 14
        };
        this.playing = {
          view: sI,
          startedAt: II,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.QA(sI), this.onStarted(sI)
      }
      finish() {
        this.GO.shift(), this.playing = null, this.holdQuestPopups(!1), this.QA(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(II) {
        if (this.queue.length > 0 || 0 === this.GO.length) return;
        const RI = this.GO.length;
        this.GO = this.GO.filter((RI => II - RI.receivedAt < 6e4)), this.GO.length !== RI && this.onHeldCoinsChanged()
      }
    }

    function Ks(II, RI) {
      return 450 + 715 * II / (RI - 1)
    }

    function rs(II, RI) {
      return Ks(II, RI) + 650
    }
    const ds = "skyblockMailboxView";
    class ns {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.QA = II, this.isBusy = RI, this.onStarted = sI, this.now = WI, this.waiting = [], this.playing = null, this.token = 0, this.itemName = II => II
      }
      getSnapshot() {
        var II, RI;
        return null !== (II = null === (RI = this.playing) || void 0 === RI ? void 0 : RI.view) && void 0 !== II ? II : null
      }
      setItemName(II) {
        this.itemName = II
      }
      rA(II) {
        this.waiting.push(...II.mailLetters), this.nA()
      }
      nA() {
        const II = this.now();
        null !== this.playing && II - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.QA(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(II)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.QA(null)
      }
      start(II) {
        const RI = this.waiting.slice(0, 3);
        this.token++;
        const sI = {
          token: this.token,
          letters: RI.map((II => this.toView(II))),
          more: this.waiting.length - RI.length,
          durationMs: 4500 + 700 * RI.length
        };
        this.waiting = [], this.playing = {
          view: sI,
          startedAt: II
        }, this.QA(sI), this.onStarted(sI)
      }
      toView(II) {
        return {
          coins: II.mailCoins,
          items: II.mailItems.map((II => {
            var RI;
            return {
              itemName: II.mailItemName,
              amount: II.mailItemAmount,
              label: null !== (RI = II.mailItemLabel) && void 0 !== RI ? RI : this.itemName(II.mailItemName)
            }
          })),
          reasonKey: II.mailReasonKey,
          reasonParams: II.mailReasonParams
        }
      }
    }
    const Zs = "skyblockQuestGraphView",
      Ls = "skyblockDevQuestJump";

    function Cs(II) {
      if (0 === II.length) return "";
      const RI = [`M ${II[0].x} ${II[0].y}`];
      for (let WI = 1; WI < II.length - 1; WI++) {
        const sI = II[WI + 1];
        RI.push(`Q ${II[WI].x} ${II[WI].y} ${(II[WI].x+sI.x)/2} ${(II[WI].y+sI.y)/2}`)
      }
      const sI = II[II.length - 1];
      return RI.push(`L ${sI.x} ${sI.y}`), RI.join(" ")
    }

    function Fs(II, RI) {
      return II < RI ? `${II}|${RI}` : `${RI}|${II}`
    }
    class is extends OI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(II, sI, WI), this.translate = RI, this.requestJump = QI, this.requestArrive = TI, this.storage = eI, this.now = gI, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = II => {
          II !== this.hoveredId && (this.hoveredId = II, this.emit())
        }, this.jump = II => {
          this.close(), this.requestJump(II)
        }
      }
      rA(II) {
        if (!this.pJ)
          if ("graph" !== II.kind) {
            if ("jumping" === II.kind) {
              const RI = {
                questId: II.graphQuestId,
                variation: II.graphVariation,
                completes: II.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Ls, RI)
            }
          } else {
            const RI = ++this.graphCount;
            sI.e(139).then((() => sI(8167))).then((sI => {
              let {
                default: WI
              } = sI;
              this.pJ || RI !== this.graphCount || (this.layout = function(II, RI, sI) {
                var WI, QI;
                const TI = new II.graphlib.Graph;
                TI.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), TI.setDefaultEdgeLabel((() => ({})));
                const eI = new Set;
                for (const lI of RI) eI.add(lI.graphQuestId), TI.setNode(lI.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const gI = sI.filter((II => eI.has(II.graphFromId) && eI.has(II.graphToId) && II.graphFromId !== II.graphToId)),
                  MI = new Map;
                for (const lI of [...gI].sort(((II, RI) => Number("awaits" === II.graphEdgeKind) - Number("awaits" === RI.graphEdgeKind)))) {
                  const II = Fs(lI.graphFromId, lI.graphToId);
                  MI.has(II) || (MI.set(II, lI), TI.setEdge(lI.graphFromId, lI.graphToId))
                }
                II.layout(TI);
                const OI = TI.graph();
                return {
                  width: Math.ceil(null !== (WI = OI.width) && void 0 !== WI ? WI : 0),
                  height: Math.ceil(null !== (QI = OI.height) && void 0 !== QI ? QI : 0),
                  nodes: RI.map((II => {
                    var RI, sI;
                    const WI = TI.node(II.graphQuestId);
                    return {
                      node: II,
                      left: (null !== (RI = WI.x) && void 0 !== RI ? RI : 0) - 95,
                      top: (null !== (sI = WI.y) && void 0 !== sI ? sI : 0) - 26
                    }
                  })),
                  edges: gI.map((II => {
                    var RI;
                    const sI = MI.get(Fs(II.graphFromId, II.graphToId)),
                      WI = null !== (RI = TI.edge(sI.graphFromId, sI.graphToId).points) && void 0 !== RI ? RI : [];
                    return {
                      edge: II,
                      key: `${II.graphFromId}|${II.graphToId}|${II.graphEdgeKind}`,
                      path: Cs(sI.graphFromId === II.graphFromId ? WI : [...WI].reverse())
                    }
                  })),
                  plans: new Map(RI.map((II => [II.graphQuestId, new Set([II.graphQuestId, ...II.graphPlanIds])])))
                }
              }(WI, II.graphNodes, II.graphEdges), this.show())
            })).catch((II => {
              console.error("The quest graph could not be laid out", II)
            }))
          }
      }
      resumeJump(II) {
        const RI = this.storage.getItem(Ls);
        this.storage.removeItem(Ls), null === RI || RI.variation !== II || this.now() - RI.departedAt > 6e4 || this.requestArrive(RI.questId, RI.completes)
      }
      setTranslator(II) {
        this.translate = II, this.emit()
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
        var II, RI;
        return null !== (II = null === this.hoveredId || null === (RI = this.layout) || void 0 === RI ? void 0 : RI.plans.get(this.hoveredId)) && void 0 !== II ? II : new Set
      }
      buildSnapshot() {
        const II = this.layout;
        if (null === II) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const RI = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: II.width,
          height: II.height,
          nodes: II.nodes.map((II => {
            let {
              node: sI,
              left: WI,
              top: QI
            } = II;
            return {
              id: sI.graphQuestId,
              name: this.translate(sI.graphNameKey),
              detail: null === sI.graphGiverName ? sI.graphZoneId : `${sI.graphGiverName} \xb7 ${sI.graphZoneId}`,
              state: sI.graphState,
              left: WI,
              top: QI,
              inPlan: RI.has(sI.graphQuestId),
              hovered: sI.graphQuestId === this.hoveredId
            }
          })),
          edges: II.edges.map((II => {
            let {
              edge: sI,
              key: WI,
              path: QI
            } = II;
            return {
              key: WI,
              kind: sI.graphEdgeKind,
              path: QI,
              inPlan: RI.has(sI.graphFromId) && RI.has(sI.graphToId)
            }
          })),
          planning: RI.size > 0
        }
      }
    }
    var ms = sI(40204);
    const Vs = 250,
      Ds = 2150,
      Bs = -2.8,
      ts = 2.2,
      fs = -27,
      Ys = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Us = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Gs = Math.round(50 + 1e3 * (Us.delay + Us.period / 2)),
      us = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Ns = Array.from({
        length: 26
      }, ((II, RI) => {
        const sI = 2.39996 * RI,
          WI = .5 + .618034 * RI % 1 * .23,
          QI = RI % 3 !== 2;
        return {
          rune: QI ? us[7 * RI % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(sI)*WI).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(sI)*WI).toFixed(3)})`,
            "--spin": 40 * (RI % 5 - 2) + "deg",
            "--size": (QI ? 1 + RI % 4 * .2 : .3 + RI % 2 * .15) + "rem",
            "--duration": `${(1.8+7*RI%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*RI%3).toFixed(2)}s`
          }
        }
      }));

    function as(II, RI) {
      return Array.from({
        length: 30 + 3 * II + (RI ? 10 : 0)
      }, ((II, RI) => {
        const sI = RI < 4,
          WI = sI ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          QI = sI ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          TI = sI ? 2.2 : .6 + Math.random(),
          eI = sI ? .3 : Math.random() < .5 ? .16 : .24,
          gI = sI ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": WI,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${QI.toFixed(2)}rem`,
          "--length": `${TI.toFixed(2)}rem`,
          "--width": `${eI}rem`,
          "--duration": `${Math.round(gI)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function os(II) {
      let {
        zeta: RI,
        period: sI
      } = II;
      const WI = 2 * Math.PI / sI;
      return {
        w: WI,
        decay: RI * WI / Math.sqrt(1 - RI * RI)
      }
    }
    let Ps = !1;

    function ys() {
      if (Ps) return;
      Ps = !0;
      const II = document.createElement("style");
      II.textContent = function() {
        const II = os(Ys),
          RI = os(Us),
          sI = RI => Math.exp(-II.decay * RI) * Math.sin(II.w * RI),
          WI = sI(Math.atan(II.w / II.decay) / II.w),
          QI = .25,
          TI = 2.15,
          eI = Math.round(215),
          gI = [];
        for (let MI = 0; MI <= eI; MI++) {
          const II = MI / eI * TI;
          let OI = Math.sin(Math.min(II, QI) / QI * Math.PI / 2) ** 2,
            lI = 0,
            AI = 1,
            cI = 1 - .2 * OI,
            zI = 1;
          if (II >= QI) {
            const eI = II - QI,
              gI = Math.max(0, eI - .05);
            OI = Math.exp(-gI / .05), lI = sI(gI + Ys.lead * (1 - Math.exp(-gI / Ys.rush))) / WI;
            const MI = gI - Us.delay,
              JI = MI <= 0 ? 0 : 1 - Math.exp(-RI.decay * MI) * (Math.cos(RI.w * MI) + RI.decay / RI.w * Math.sin(RI.w * MI)),
              qI = Math.max(0, (II - 1.77) / (TI - 1.77));
            AI = (1 + (Us.to - 1) * JI) * (1 + .08 * qI), cI = 1.1 + 1.5 * Math.exp(-eI / .07) + .3 * Math.exp(-(((1e3 * eI - Gs) / 100) ** 2)) + .8 * qI, zI = 1 - qI ** 1.5
          }
          const JI = .15 * OI + Bs * lI,
            qI = -.1 * OI + ts * lI,
            XI = 3 * OI + fs * lI;
          gI.push(`${(MI/eI*100).toFixed(3)}% { opacity: ${zI.toFixed(3)}; transform: translate(${JI.toFixed(3)}rem, ${qI.toFixed(3)}rem) rotate(${XI.toFixed(2)}deg) scale(${AI.toFixed(3)}); filter: brightness(${cI.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${gI.join(" ")} }`
      }(), document.head.append(II)
    }
    const hs = "skyblockForgeView",
      IW = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class RW extends OI {
      constructor(II, RI, sI, QI, TI) {
        super(II, sI, QI), this.translate = RI, this.requestForge = TI, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (II, RI) => {
          var sI, WI;
          null !== this.forging || (null !== (sI = this.owned[(0, ms.q)(RI, II)]) && void 0 !== sI ? sI : 0) <= 0 || (this.selected[II] = this.selected[II] === RI ? null : RI, this.status = null, null === (WI = this.onPartSelected) || void 0 === WI || WI.call(this), this.emit())
        }, this.forge = II => {
          var RI, sI;
          const QI = this.selectedParts();
          if (null === QI || this.awaitingReply || null !== this.forging || !this.open) return;
          const TI = (0, ms.m)(QI);
          if (null === TI || TI.coalCost > this.coal) return;
          const eI = this.preview(TI),
            gI = null !== (RI = null === (sI = this.onForgeStarted) || void 0 === sI ? void 0 : sI.call(this, eI.tier, eI.named, II)) && void 0 !== RI ? RI : () => {};
          if (this.dropArrival(), II) {
            const II = {
              id: ++this.forgeId,
              preview: eI,
              timers: [],
              stopSounds: gI,
              landed: !1,
              reply: null
            };
            II.timers.push(setTimeout((() => {
              II.landed = !0, null !== II.reply && (this.apply(II.reply), II.reply = null, this.emit())
            }), Vs), setTimeout((() => {
              this.finishForge(II)
            }), Ds)), this.forging = II
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), WI.b), this.emit(), this.requestForge(QI)
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        var RI;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.forgeMessageKind) return this.dropForge(), this.apply(II), this.status = null, this.show(), void(null === (RI = this.onOpened) || void 0 === RI || RI.call(this));
        const sI = this.forging;
        if (null !== sI && null !== II.forgeRefusalKey) this.dropForge();
        else if (null !== sI && !sI.landed) return void(sI.reply = II);
        this.apply(II), this.emit()
      }
      apply(II) {
        if (this.owned = II.forgeOwnedParts, this.coal = II.forgeCoalOwned, this.keepSelectionOwned("open" === II.forgeMessageKind), null !== II.forgeForgedSwordId) {
          var RI;
          const sI = (0, ms.m)(II.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (RI = null === sI || void 0 === sI ? void 0 : sI.displayName) && void 0 !== RI ? RI : ""
            }
          }
        } else null !== II.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: II.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(II) {
        var RI;
        this.forging = null;
        const sI = this.selectedParts(),
          WI = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: II.id,
          sameSword: null !== sI && (null === (RI = (0, ms.m)(sI)) || void 0 === RI ? void 0 : RI.displayName) === II.preview.name,
          timer: WI
        }, this.emit()
      }
      dropForge() {
        const II = this.forging;
        if (null !== II) {
          this.forging = null;
          for (const RI of II.timers) clearTimeout(RI);
          II.stopSounds(), null !== II.reply && this.apply(II.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var II, RI, sI;
        const WI = this.selectedParts(),
          QI = null === WI ? null : (0, ms.m)(WI),
          TI = null !== (II = null === (RI = this.forging) || void 0 === RI ? void 0 : RI.preview) && void 0 !== II ? II : null === QI ? null : this.preview(QI);
        return {
          enabled: this.received,
          open: this.open,
          slots: ms.l.map((II => ({
            kind: II,
            label: this.translate(IW[II]),
            parts: this.partsFor(II)
          }))),
          coalOwned: this.coal,
          preview: TI,
          unformedSword: ms.i[null !== (sI = this.selected.Blade) && void 0 !== sI ? sI : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((II => II > 0)),
          canForge: null !== TI && !TI.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(II) {
        return {
          name: II.displayName,
          lore: II.lore,
          baseSword: II.baseSword,
          enchantmentTier: II.enchantmentTier,
          tier: Number(II.enchantmentTier.slice(-1)),
          named: II.named,
          stats: this.stats(II),
          effects: II.effects,
          coalCost: II.coalCost,
          coalShort: null === this.forging && II.coalCost > this.coal
        }
      }
      partsFor(II) {
        const RI = [];
        for (const WI of ms.e) {
          var sI;
          const QI = (0, ms.q)(WI, II),
            TI = null !== (sI = this.owned[QI]) && void 0 !== sI ? sI : 0;
          TI > 0 && RI.push({
            material: WI,
            itemName: QI,
            owned: TI,
            selected: this.selected[II] === WI,
            placeholder: !1
          })
        }
        if (0 === RI.length) {
          const sI = ms.e[0];
          RI.push({
            material: sI,
            itemName: (0, ms.q)(sI, II),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return RI
      }
      stats(II) {
        const RI = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${II.powerMultiplier.toFixed(2)}`,
          better: II.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${II.damageMultiplier.toFixed(2)}`,
          better: II.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/II.cooldownMultiplier).toFixed(2)}`,
          better: II.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${II.knockbackMultiplier.toFixed(2)}`,
          better: II.knockbackMultiplier > 1
        }];
        return II.reachBonus > 0 && RI.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${II.reachBonus.toFixed(1)}`,
          better: !0
        }), II.damageReduction > 0 && RI.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*II.damageReduction)}%`,
          better: !0
        }), RI
      }
      selectedParts() {
        const {
          Blade: II,
          Guard: RI,
          Handle: sI
        } = this.selected;
        return null === II || null === RI || null === sI ? null : {
          blade: II,
          guard: RI,
          handle: sI
        }
      }
      keepSelectionOwned(II) {
        for (const sI of ms.l) {
          var RI;
          const WI = this.selected[sI];
          if (null !== WI && (null !== (RI = this.owned[(0, ms.q)(WI, sI)]) && void 0 !== RI ? RI : 0) > 0) continue;
          if (!II) {
            this.selected[sI] = null;
            continue
          }
          const QI = [...ms.e].reverse().find((II => {
            var RI;
            return (null !== (RI = this.owned[(0, ms.q)(II, sI)]) && void 0 !== RI ? RI : 0) > 0
          }));
          this.selected[sI] = null !== QI && void 0 !== QI ? QI : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const sW = "skyblockSmugglerView",
      WW = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class QW extends OI {
      constructor(II, RI, sI, QI, TI) {
        super(II, sI, QI), this.translate = RI, this.requestBuy = TI, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = II => II, this.onBought = null, this.buy = II => {
          const RI = this.deals[II];
          void 0 !== RI && !this.awaitingReply && this.open && !this.soldOut.has(II) && this.canAfford(RI) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), WI.b), this.emit(), this.requestBuy(this.day, II))
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        if (this.received = !0, this.day = II.smugglerDay, this.deals = II.smugglerDeals, this.rivets = II.smugglerRivetsOwned, this.crests = II.smugglerCrestsOwned, this.soldOut = new Set(II.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + II.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = II.smugglerBoughtSlot, null !== II.smugglerBoughtSlot) {
          var RI, sI;
          const WI = this.deals[II.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === WI ? "" : this.dealName(WI),
              amount: String(null !== (RI = null === WI || void 0 === WI ? void 0 : WI.smugglerDealAmount) && void 0 !== RI ? RI : 0)
            }
          }, this.boughtCount++, null === (sI = this.onBought) || void 0 === sI || sI.call(this)
        } else null !== II.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: II.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(II, RI, sI) {
        this.translate = II, void 0 !== sI && (this.itemName = sI), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(II) {
        if (null !== II.smugglerDealUniqueName) return II.smugglerDealUniqueName;
        const RI = WW[II.smugglerDealItem];
        return void 0 === RI ? this.itemName(II.smugglerDealItem) : this.translate(RI)
      }
      canAfford(II) {
        return II.smugglerDealRivets <= this.rivets && II.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((II, RI) => ({
            slot: RI,
            itemName: II.smugglerDealItem,
            displayName: this.dealName(II),
            enchantmentTier: II.smugglerDealEnchantmentTier,
            amount: II.smugglerDealAmount,
            rivets: II.smugglerDealRivets,
            crests: II.smugglerDealCrests,
            soldOut: this.soldOut.has(RI),
            justBought: this.boughtSlot === RI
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
    const TW = "skyblockPassageView",
      eW = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function gW(II, RI) {
      return II(eW[RI])
    }

    function MW(II, RI, sI, WI) {
      const QI = Math.ceil((sI - WI) / 864e5),
        TI = gW(II, RI);
      return QI > 1 ? II("skyblockGame:passageNextDays", {
        phase: TI,
        days: String(QI)
      }) : II("skyblockGame:passageNextSoon", {
        phase: TI
      })
    }
    class OW extends OI {
      constructor(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(II, sI, WI), this.translate = RI, this.now = QI, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = II => II, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        this.message = II, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(II, RI, sI) {
        this.translate = II, void 0 !== sI && (this.itemName = sI), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(II) {
        return {
          itemName: II.passageFish,
          displayName: this.itemName(II.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(II.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const II = this.message;
        return null === II ? {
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
          phase: II.passagePhase,
          phaseName: gW(this.translate, II.passagePhase),
          visitors: II.passageVisitors.map((II => this.describe(II))),
          resting: this.describe(II.passageResting),
          nextPhase: II.passageNextPhase,
          next: MW(this.translate, II.passageNextPhase, II.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const lW = "skyblockKeepersChairView";
    class AW extends OI {
      constructor(II, RI, sI, QI, TI) {
        let eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(II, sI, QI), this.translate = RI, this.requestAim = TI, this.now = eI, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = II => II, this.aim = II => {
          !this.awaitingReply && this.open && this.atChair && II !== this.favoured && (null === II || this.islands.some((RI => RI.keepersChairIslandId === II && RI.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), WI.b), this.emit(), this.requestAim(II))
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        var RI, sI;
        this.received = !0;
        const WI = this.favoured,
          QI = this.atChair;
        var TI;
        return this.islands = II.keepersChairIslands, this.favoured = II.keepersChairFavoured, this.passage = null !== (RI = II.keepersChairPassage) && void 0 !== RI ? RI : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (sI = II.keepersChairAtChair) || void 0 === sI || sI, "place" === II.keepersChairMessageKind ? (!QI && this.atChair && "refused" === (null === (TI = this.status) || void 0 === TI ? void 0 : TI.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === II.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== II.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: II.keepersChairRefusalKey,
          island: null
        } : this.favoured !== WI && (this.status = null === this.favoured ? {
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
      receivePassage(II) {
        this.received && (this.passage = II, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(II, RI, sI) {
        this.translate = II, void 0 !== sI && (this.itemName = sI), this.emit()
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
      islandName(II) {
        const RI = this.islands.find((RI => RI.keepersChairIslandId === II));
        return void 0 === RI ? II : this.translate(RI.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const II = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          RI = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((II => {
            const RI = II.keepersChairFeaturedFish;
            return {
              id: II.keepersChairIslandId,
              name: this.translate(II.keepersChairIslandNameKey),
              relit: II.keepersChairIslandRelit,
              featuredFish: null === RI ? null : {
                itemName: RI,
                displayName: this.itemName(RI)
              },
              favoured: II.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === II ? null : {
            tone: II.tone,
            text: this.translate(II.key, null === II.island ? void 0 : {
              island: this.islandName(II.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === RI ? null : {
            phase: RI.keepersChairPassagePhase,
            phaseName: gW(this.translate, RI.keepersChairPassagePhase),
            nextPhase: RI.keepersChairPassageNextPhase,
            next: MW(this.translate, RI.keepersChairPassageNextPhase, RI.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const cW = "skyblockReachLogView",
      zW = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      JW = "Caught Fish",
      qW = [1, 2, 4];

    function XW(II, RI) {
      return II.map((II => ({
        ...II,
        reachLogPageFish: II.reachLogPageFish.map((II => ({
          ...II,
          reachLogFishFresh: RI(II)
        })))
      })))
    }
    class wW extends OI {
      constructor(II, RI, sI, QI, TI) {
        super(II, sI, QI), this.translate = RI, this.requestOpen = TI, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = II => II, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), WI.b), this.emit(), this.requestOpen()))
        }, this.selectPage = II => {
          this.pages.some((RI => RI.reachLogIslandId === II)) && (this.selected = II, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        if (this.received = !0, "status" === II.reachLogMessageKind) return !0 === II.reachLogNews && this.markNews(), this.serverFresh = II.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const RI = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== II.reachLogMessageKind)
          if (this.pageViews = null, this.pages = XW(II.reachLogPages, (II => II.reachLogFishFresh || this.heldFresh.has(II.reachLogFishItem))), this.letGoShown = II.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, RI) this.showPages();
          else {
            for (const II of this.pages)
              for (const RI of II.reachLogPageFish) RI.reachLogFishFresh && this.heldFresh.add(RI.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(II, RI, sI) {
        this.translate = II, this.pageViews = null, void 0 !== sI && (this.itemName = sI), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = XW(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var II, RI, sI, WI;
        const QI = this.pages.find((II => II.reachLogPageFish.some((II => II.reachLogFishFresh))));
        if (void 0 !== QI) return QI.reachLogIslandId;
        if (null !== this.selected && this.pages.some((II => II.reachLogIslandId === this.selected))) return this.selected;
        return null !== (II = null !== (RI = null === (sI = this.pages.filter((II => II.reachLogIslandAwake)).at(-1)) || void 0 === sI ? void 0 : sI.reachLogIslandId) && void 0 !== RI ? RI : null === (WI = this.pages[0]) || void 0 === WI ? void 0 : WI.reachLogIslandId) && void 0 !== II ? II : null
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
        return this.pages.map((II => {
          var RI;
          return {
            id: II.reachLogIslandId,
            name: this.translate(II.reachLogIslandNameKey),
            awake: II.reachLogIslandAwake,
            gold: II.reachLogPageGold,
            caught: II.reachLogPageFish.filter((II => II.reachLogFishCaught && !II.reachLogFishVisitor)).length,
            total: II.reachLogPageFish.filter((II => !II.reachLogFishVisitor)).length,
            fish: II.reachLogPageFish.map((II => {
              const RI = II.reachLogFishBestKg;
              return {
                itemName: II.reachLogFishItem,
                name: II.reachLogFishCaught ? this.itemName(II.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: II.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / II.reachLogFishChance))
                }),
                best: II.reachLogFishCaught ? null === RI ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: RI.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: II.reachLogFishMarks,
                ribbons: qW.map((RI => 0 !== (II.reachLogFishRibbons & RI))),
                glimmer: 0 !== (8 & II.reachLogFishRibbons),
                halo: 0 !== (32 & II.reachLogFishRibbons),
                fresh: II.reachLogFishFresh,
                visitor: II.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (RI = II.reachLogPageReturner) && void 0 !== RI ? RI : null)
          }
        }))
      }
      buildReturner(II) {
        return null === II ? null : {
          itemName: II.reachLogReturnerFishItem,
          line: this.translate(II.reachLogReturnerLineKey, {
            name: this.translate(II.reachLogReturnerNameKey),
            trinket: this.translate(II.reachLogReturnerTrinketKey)
          }),
          back: II.reachLogReturnerBack
        }
      }
      receivePassagePhase(II) {
        null !== this.passagePhase && this.passagePhase !== II && (this.pagesCurrent = !1), this.passagePhase = II
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const EW = "skyblockLampLightView";
    class kW {
      constructor(II, RI, sI) {
        this.QA = II, this.translate = RI, this.requestCommand = sI, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.pJ = !1, this.getSnapshot = () => this.snapshot, this.setRelease = II => {
          II ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = II => {
          this.send("buy", II)
        }, this.socket = II => {
          this.send("socket", null !== II && void 0 !== II ? II : CI)
        }, this.wearTint = II => {
          this.send("tint", null !== II && void 0 !== II ? II : CI)
        }, this.setSituation = II => {
          this.situation = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        if (this.message = II, null !== II.lampLightShop && (this.shop = II.lampLightShop), "open" === II.lampLightKind && (this.refusalKey = null), "reply" === II.lampLightKind) {
          var RI, sI;
          const TI = II.lampLightReplyTag,
            eI = null !== TI && TI === (null === (RI = this.pendingOff) || void 0 === RI ? void 0 : RI.tag);
          var WI, QI;
          if (eI ? this.settleOff() : null !== TI && TI === (null === (sI = this.pending) || void 0 === sI ? void 0 : sI.tag) && this.settleReply(), this.refusalKey = II.lampLightRefusalKey, null !== II.lampLightBought && !eI) this.sparkle = {
            id: II.lampLightBought,
            count: (null !== (WI = null === (QI = this.sparkle) || void 0 === QI ? void 0 : QI.count) && void 0 !== WI ? WI : 0) + 1
          }
        }
        II.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === II.lampLightKind && (this.lastGained = II.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(II) {
        II !== this.atChair && (this.atChair = II, II && (this.refusalKey = null), this.emit())
      }
      setTranslator(II, RI) {
        this.translate = II, this.locale = null !== RI && void 0 !== RI ? RI : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.pJ = !0
      }
      send(II, RI) {
        var sI;
        null === this.pending && "ready" === (null === (sI = this.message) || void 0 === sI ? void 0 : sI.lampLightStatus) && this.atChair && (this.pending = this.request(II, RI, (() => {
          this.pending = null
        })), this.emit())
      }
      request(II, RI, sI) {
        const QI = ++this.lastTag,
          TI = setTimeout((() => {
            sI(), this.emit()
          }), WI.b);
        return this.requestCommand({
          lampLightVerb: II,
          lampLightChoice: RI,
          lampLightCommandTag: QI
        }), {
          tag: QI,
          timeout: TI
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.pJ || (this.snapshot = this.buildSnapshot(), this.QA(this.snapshot))
      }
      formatLight(II) {
        return Math.floor(II).toLocaleString(this.locale)
      }
      formatPercent(II) {
        const RI = 100 * II;
        return RI >= 10 ? Math.round(RI).toLocaleString(this.locale) : RI.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(II, RI) {
        if ("bite" === II) return this.translate("skyblockGame:lampLightBite", {
          seconds: (RI.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === II) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(RI.lampLightRareChance)
        });
        if ("notice" === II) return null === RI.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(RI.lampLightNoticeChance)
        });
        const sI = "meter" === II ? RI.lampLightMeterCatches : RI.lampLightBloomCatches;
        return null === sI ? null : this.translate("meter" === II ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(sI))
        })
      }
      oddsLines(II, RI) {
        const sI = (II, RI) => {
            var sI;
            return null !== (sI = {
              bite: RI.lampLightBiteMs,
              rare: RI.lampLightRareChance,
              meter: RI.lampLightMeterCatches,
              bloom: RI.lampLightBloomCatches,
              notice: RI.lampLightNoticeChance
            } [II]) && void 0 !== sI ? sI : 0
          },
          WI = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          QI = [];
        for (const TI of ["bite", "rare", "meter", "bloom", "notice"]) {
          const eI = this.formatOdds(TI, II),
            gI = this.formatOdds(TI, RI);
          if (null === eI || null === gI || "bite" !== TI && "rare" !== TI && eI === gI) continue;
          const MI = sI(TI, RI) - sI(TI, II),
            OI = WI[TI] ? MI < 0 : MI > 0;
          QI.push({
            label: TI,
            before: eI,
            after: gI,
            tone: eI === gI ? "same" : OI ? "better" : "worse"
          })
        }
        return QI
      }
      charmView(II, RI, sI) {
        const WI = II.lampLightCharmId.charAt(0).toUpperCase() + II.lampLightCharmId.slice(1),
          QI = "bloom" === this.situation;
        return {
          id: II.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${WI}`),
          effect: this.translate(`skyblockGame:lampLightCharm${WI}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(II.lampLightCharmCost)
          }),
          owned: II.lampLightCharmOwned,
          affordable: sI >= II.lampLightCharmCost,
          socketed: RI.lampLightSocketed === II.lampLightCharmId,
          lines: this.oddsLines(QI ? RI.lampLightBareBloom : RI.lampLightBareOpen, QI ? II.lampLightCharmBloom : II.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var II, RI, sI, WI;
        const QI = this.message,
          TI = "ready" === (null === QI || void 0 === QI ? void 0 : QI.lampLightStatus) ? this.shop : null,
          eI = null !== (II = null === QI || void 0 === QI ? void 0 : QI.lampLightBalance) && void 0 !== II ? II : 0,
          gI = this.atChair,
          MI = "loading" === (null === QI || void 0 === QI ? void 0 : QI.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === QI || void 0 === QI ? void 0 : QI.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          OI = "ready" !== (null === QI || void 0 === QI ? void 0 : QI.lampLightStatus) || gI ? null !== (RI = this.refusalKey) && void 0 !== RI ? RI : MI : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== QI && "locked" !== QI.lampLightStatus,
          status: null !== (sI = null === QI || void 0 === QI ? void 0 : QI.lampLightStatus) && void 0 !== sI ? sI : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(eI)
          }),
          releasing: null !== (WI = null === QI || void 0 === QI ? void 0 : QI.lampLightReleasing) && void 0 !== WI && WI,
          gained: null === QI || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === QI || void 0 === QI ? void 0 : QI.lampLightStatus) && gI && null === this.pending,
          situation: this.situation,
          shop: null === TI ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: TI.lampLightOddsRod,
              island: this.translate(TI.lampLightIslandNameKey)
            }),
            heldRod: null !== TI.lampLightHeldRod,
            charms: TI.lampLightCharms.map((II => this.charmView(II, TI, eI))),
            tints: TI.lampLightTints.map((II => {
              const RI = II.lampLightTintId,
                [sI, WI, QI] = II.lampLightTintColour;
              return {
                id: RI,
                name: this.translate(`skyblockGame:lampLightTint${RI.charAt(0).toUpperCase()}${RI.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(II.lampLightTintCost)
                }),
                owned: II.lampLightTintOwned,
                affordable: eI >= II.lampLightTintCost,
                wearing: TI.lampLightTint === RI,
                colour: `rgb(${sI}, ${WI}, ${QI})`
              }
            })),
            wearingIslandColours: null === TI.lampLightTint
          },
          notice: null === OI ? null : this.translate(OI),
          sparkle: this.sparkle
        }
      }
    }
    const bW = "skyblockMagmawardView";
    class xW {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.QA = II, this.now = RI, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = tI.map((() => 0)), this.wornAt = tI.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      rA(II) {
        var RI, sI;
        const WI = tI.map(((RI, sI) => !0 === II.magmawardPiecesWorn[sI]));
        if (!WI.includes(!0)) return this.snapshot = null, void this.QA(null);
        const QI = this.now(),
          TI = this.snapshot;
        null === TI && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const eI = II.magmawardFuelCarried,
          gI = !WI.includes(!1);
        let MI = null !== (RI = null === TI || void 0 === TI ? void 0 : TI.pulse) && void 0 !== RI ? RI : null,
          OI = null !== (sI = null === TI || void 0 === TI ? void 0 : TI.flare) && void 0 !== sI ? sI : null;
        II.magmawardFuelBurned ? (MI = "burn", OI = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = QI, this.flareAt = QI) : null !== TI && eI > TI.fuel && (MI = "gain", this.pulseToken++, this.pulseAt = QI), gI && null !== TI && !TI.fullSet && (OI = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = QI, this.setLitAt = QI);
        const lI = tI.map(((II, RI) => (WI[RI] && null !== TI && !TI.pieces[RI].worn && (this.wornTokens[RI]++, this.wornAt[RI] = QI), {
          itemName: II,
          worn: WI[RI],
          wornToken: this.wornTokens[RI],
          justWorn: WI[RI] && this.isPlaying(this.wornAt[RI], QI)
        })));
        this.snapshot = {
          pieces: lI,
          wornCount: WI.filter(Boolean).length,
          fullSet: gI,
          fuel: eI,
          fuelState: eI <= 0 ? "empty" : eI <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, QI) ? MI : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, QI) ? OI : null,
          flareToken: this.flareToken,
          setLit: gI && this.isPlaying(this.setLitAt, QI),
          setLitToken: this.setLitToken
        }, this.QA(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.QA(null)
      }
      isPlaying(II, RI) {
        return RI - II < 1200
      }
    }
    const SW = "skyblockGlowtideView";
    class HW {
      constructor(II) {
        this.QA = II, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = II => {
          this.arrow = II, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      rA(II) {
        this.bloom = II.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.QA(null))
      }
      afterRender(II, RI) {
        const sI = this.bloom;
        if (null === sI || null === II) return;
        const WI = sI.glowtideBloomX - II[0],
          QI = sI.glowtideBloomZ - II[2],
          TI = Math.hypot(WI, QI),
          eI = this.snapshot,
          gI = null !== eI && void 0 !== eI && eI.inRange ? 1 : 0,
          MI = TI <= 12.5 + gI && II[1] - sI.glowtideBloomY <= 10 + gI;
        !MI || null !== eI && void 0 !== eI && eI.inRange || this.inRangeToken++;
        const OI = {
          colour: sI.glowtideBloomColour,
          inRange: MI,
          distance: Math.round(TI),
          inRangeToken: this.inRangeToken
        };
        (null === eI || OI.colour !== eI.colour || OI.inRange !== eI.inRange || !MI && OI.distance !== eI.distance) && (this.snapshot = OI, this.QA(OI));
        const lI = cI.b.computeShortestRotation(RI, (0, cI.Sb)([WI, 0, QI]));
        null === this.arrow || Math.abs(lI - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${lI}rad)`, this.arrowTurn = lI)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.QA(null)
      }
    }
    const pW = "skyblockGlowMeterView";
    class vW {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.QA = II, this.now = RI, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      rA(II) {
        const RI = this.now(),
          {
            glowMeterFill: sI,
            glowMeterCapacity: WI
          } = II,
          QI = sI >= WI,
          TI = this.snapshot;
        null !== TI && (QI && !TI.full && (this.fullToken++, this.fullAt = RI), TI.full && !QI ? (this.burstToken++, this.burstAt = RI) : sI > TI.fill && (this.gainToken++, this.gainAt = RI)), this.snapshot = {
          fill: sI,
          capacity: WI,
          ratio: Math.min(1, Math.max(0, sI / WI)),
          full: QI,
          rares: II.glowMeterRares,
          ready: QI && this.isPlaying(this.fullAt, RI),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, RI),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, RI),
          gainToken: this.gainToken
        }, this.QA(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.QA(null)
      }
      isPlaying(II, RI) {
        return RI - II < 2e3
      }
    }
    const KW = "skyblockHushWaitView";
    class rW {
      constructor(II) {
        this.QA = II, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      rA(II) {
        let {
          hushWaitMs: RI,
          hushWaitTotalMs: sI,
          hushWaitLines: WI
        } = II;
        if (this.clearTimers(), this.token++, 0 === WI.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (RI <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: WI[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const QI = Math.max(null !== sI && void 0 !== sI ? sI : RI, RI),
          TI = QI - RI,
          eI = II => QI * II / WI.length,
          gI = II => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: QI,
              elapsedMs: TI,
              line: WI[II],
              lineIndex: II
            })
          };
        let MI = 0;
        for (; MI + 1 < WI.length && eI(MI + 1) <= TI;) MI++;
        gI(MI);
        for (let OI = MI + 1; OI < WI.length; OI++) this.later(eI(OI) - TI, (() => {
          gI(OI)
        }));
        this.later(RI, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(II) {
        this.snapshot = II, this.QA(II)
      }
      later(II, RI) {
        this.timers.push(setTimeout(RI, II))
      }
      clearTimers() {
        for (const II of this.timers) clearTimeout(II);
        this.timers = []
      }
    }
    const dW = "skyblockTideChartsView",
      jW = 36e5,
      nW = 864e5;

    function ZW(II, RI, sI) {
      const [WI, QI, TI, eI] = II.tideChartArea, gI = Math.floor(RI), MI = Math.floor(sI);
      return gI >= WI && gI <= TI && MI >= QI && MI <= eI
    }

    function LW(II, RI, sI) {
      const [WI, QI, TI, eI] = II.tideChartWater;
      return function(II, RI, sI, WI, QI, TI) {
        const eI = 4 - fI(Math.floor(QI) - (II - sI), sI);
        return 5 * fI(Math.floor(TI) - (RI - WI), WI) + eI
      }(WI, QI, TI, eI, RI, sI)
    }

    function CW(II, RI, sI) {
      const WI = II.tideCharts;
      for (let QI = 0; QI < WI.length; QI++)
        if (ZW(WI[QI], RI, sI)) return WI[QI];
      return null
    }

    function FW(II, RI, sI) {
      const WI = Math.max(0, RI - sI);
      return WI > nW ? II("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(WI / nW))
      }) : WI > jW ? II("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(WI / jW))
      }) : II("skyblockGame:tideChartsTurnSoon")
    }
    class iW extends OI {
      constructor(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(II, sI, WI), this.translate = RI, this.now = QI, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.qz = II => {
          this.picked = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        const RI = this.message;
        if (null !== RI)
          for (const WI of II.tideCharts) {
            var sI;
            const II = RI.tideCharts.find((II => II.tideChartIsland === WI.tideChartIsland)),
              QI = WI.tideChartLit & ~(null !== (sI = null === II || void 0 === II ? void 0 : II.tideChartLit) && void 0 !== sI ? sI : 0);
            void 0 !== II && 0 !== QI && (this.pulse = {
              island: WI.tideChartIsland,
              cells: QI,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = II, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(II, RI) {
        var sI;
        const WI = null === this.message || Number.isNaN(II) ? null : CW(this.message, II, RI),
          QI = null !== (sI = null === WI || void 0 === WI ? void 0 : WI.tideChartIsland) && void 0 !== sI ? sI : null,
          TI = null === WI ? -1 : function(II, RI, sI) {
            const [WI, QI, TI, eI] = II.tideChartWater;
            return function(II, RI, sI, WI, QI, TI, eI) {
              return ((QI - II) / (sI + eI)) ** 2 + ((TI - RI) / (WI + eI)) ** 2 <= 1
            }(WI, QI, TI, eI, RI, sI, 2) ? LW(II, RI, sI) : -1
          }(WI, II, RI);
        return (QI !== this.hereIsland || TI !== this.hereCell) && (this.hereIsland = QI, this.hereCell = TI, null !== QI && (this.lastIsland = QI), !0)
      }
      afterRender(II) {
        if (null === this.message) return;
        this.lastX = null === II ? Number.NaN : II[0], this.lastZ = null === II ? Number.NaN : II[2];
        const RI = this.locate(this.lastX, this.lastZ),
          sI = this.expirePulses();
        (RI || sI || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const II = this.now();
        return !(!this.open || II - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = II, FW(this.translate, this.message.tideChartTurnsInMs, II - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(II, RI) {
        const sI = null === this.message ? null : CW(this.message, II, RI);
        if (null === sI) return;
        const WI = LW(sI, II, RI);
        0 === (sI.tideChartPreBlank & 1 << WI) && (this.cast = {
          island: sI.tideChartIsland,
          cell: WI,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const II = this.now();
        let RI = !1;
        return 0 !== this.pulse.cells && II - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, RI = !0), null !== this.cast && II - this.cast.atMs >= 1500 && (this.cast = null, RI = !0), RI
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(II, RI) {
        var sI;
        return null !== (sI = II.tideCharts.find((II => II.tideChartIsland === RI))) && void 0 !== sI ? sI : null
      }
      describe(II) {
        var RI, sI, WI;
        const QI = II.tideChartIsland,
          TI = [];
        for (let zI = 0; zI < 25; zI++) {
          const RI = 1 << zI;
          0 !== (II.tideChartLit & RI) ? TI.push("lit") : 0 !== (II.tideChartClear & RI) ? TI.push("clear") : 0 !== (II.tideChartPreBlank & RI) ? TI.push("shore") : TI.push("water")
        }
        const eI = function(II) {
            let RI = 0;
            for (let sI = II >>> 0; 0 !== sI; sI &= sI - 1) RI++;
            return RI
          }(II.tideChartLit),
          gI = II.tideChartInkCount,
          MI = this.translate(II.tideChartIslandNameKey),
          OI = this.translate("skyblockGame:tideChartsLit", {
            lit: String(eI),
            ink: String(gI)
          }),
          lI = null === II.tideChartPictureNameKey ? null : this.translate(II.tideChartPictureNameKey),
          AI = this.hereIsland === QI && -1 !== this.hereCell ? this.hereCell : null,
          cI = [`${MI}: ${OI}.`];
        if (null !== lI && cI.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: lI
          })), null !== AI) {
          const II = Math.floor(AI / 5) + 1,
            RI = AI % 5 + 1;
          cI.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(II),
            column: String(RI)
          }))
        }
        return {
          island: QI,
          islandName: MI,
          cells: TI,
          hereCell: AI,
          lit: eI,
          ink: gI,
          litText: OI,
          pictureName: lI,
          gridLabel: cI.join(" "),
          pulseCells: this.pulse.island === QI ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (RI = this.cast) || void 0 === RI ? void 0 : RI.island) === QI ? this.cast.cell : null,
          castToken: null !== (sI = null === (WI = this.cast) || void 0 === WI ? void 0 : WI.token) && void 0 !== sI ? sI : 0
        }
      }
      buildSnapshot() {
        var II, RI, sI;
        const WI = this.message;
        if (null === WI || 0 === WI.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const QI = this.findChart(WI, this.hereIsland),
          TI = null !== (II = null !== (RI = null !== (sI = this.findChart(WI, this.open ? this.picked : null)) && void 0 !== sI ? sI : QI) && void 0 !== RI ? RI : this.findChart(WI, this.lastIsland)) && void 0 !== II ? II : WI.tideCharts[0],
          eI = null === QI ? null : this.describe(QI);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: eI,
          card: TI === QI ? eI : this.describe(TI),
          turnsText: FW(this.translate, WI.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(WI.tideChartBookCount)
          }),
          tabs: WI.tideCharts.map((II => ({
            island: II.tideChartIsland,
            name: this.translate(II.tideChartIslandNameKey),
            selected: II.tideChartIsland === TI.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const mW = "skyblockRegularsView",
      VW = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      DW = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function BW(II, RI) {
      return "given" === II ? RI.given : "owed" === II ? RI.owed : RI.goal
    }
    class tW extends OI {
      constructor(II, RI, sI, WI) {
        super(II, sI, WI), this.translate = RI, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = II => II, this.openIsland = II => {
          this.selected = II, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = II => {
          this.selected = II, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        this.message = II, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const II = this.openedFromReachLog;
        return this.openedFromReachLog = !1, II
      }
      setTranslator(II, RI, sI) {
        this.translate = II, void 0 !== sI && (this.itemName = sI), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(II, RI, sI) {
        return {
          text: this.translate(BW(II, RI), sI),
          given: "given" === II
        }
      }
      describeRegular(II, RI) {
        const sI = this.translate,
          WI = null !== II.regularKg,
          QI = II.regularMeetings,
          TI = WI ? 0 === QI ? sI("skyblockGame:regularsNotMet") : 1 === QI ? sI("skyblockGame:regularsMeetingsOne") : sI("skyblockGame:regularsMeetings", {
            count: QI
          }) : "";
        return {
          id: II.regularId,
          name: sI(II.regularNameKey),
          line: sI(II.regularLineKey),
          itemName: II.regularFishItem,
          fishName: this.itemName(II.regularFishItem),
          tagged: WI,
          size: null === II.regularKg ? sI("skyblockGame:regularsNotTagged") : sI("skyblockGame:regularsSize", {
            kg: II.regularKg.toFixed(1)
          }),
          meetings: TI,
          chance: sI("skyblockGame:regularsChance", {
            count: II.regularOneInCasts
          }),
          resting: II.regularRestingToday,
          gifts: [{
            text: sI("skyblockGame:regularsGiftFlare"),
            given: QI >= 3
          }, this.describeGift(II.regularTintGift, VW, {
            tint: sI(II.regularTintNameKey)
          })],
          history: [...II.regularHistory].reverse().map((II => {
            const WI = II.regularMeetingKg.toFixed(1),
              QI = RI - II.regularMeetingDay;
            return QI <= 0 ? sI("skyblockGame:regularsToday", {
              kg: WI
            }) : sI("skyblockGame:regularsDaysAgo", {
              days: QI,
              kg: WI
            })
          }))
        }
      }
      describeIsland(II, RI) {
        return {
          id: II.regularsIslandId,
          name: this.translate(II.regularsIslandNameKey),
          charm: this.describeGift(II.regularsCharmGift, DW, {
            charm: this.translate(II.regularsCharmNameKey)
          }),
          regulars: II.regularsList.map((II => this.describeRegular(II, RI)))
        }
      }
      buildSnapshot() {
        var II, RI, sI, WI;
        const QI = this.message;
        if (null === QI) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const TI = QI.regularsIslands.map((II => this.describeIsland(II, QI.regularsToday))),
          eI = null !== (II = null !== (RI = null === (sI = TI.find((II => II.id === this.selected))) || void 0 === sI ? void 0 : sI.id) && void 0 !== RI ? RI : null === (WI = TI[0]) || void 0 === WI ? void 0 : WI.id) && void 0 !== II ? II : "";
        return {
          enabled: !0,
          open: this.open,
          selected: eI,
          islands: TI
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const fW = "skyblockHiddenWatersView";
    class YW {
      constructor(II) {
        this.QA = II, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      rA(II) {
        this.snapshot = function(II) {
          const [RI, sI] = II.hiddenWatersMapSize, WI = (II, WI) => ({
            left: 1 - II / RI,
            top: WI / sI
          }), QI = new Map;
          for (const [eI, gI] of II.hiddenWatersGlimpses) {
            var TI;
            const II = null !== (TI = QI.get(eI)) && void 0 !== TI ? TI : [];
            II.push(gI), QI.set(eI, II)
          }
          return {
            found: II.hiddenWatersFound,
            total: II.hiddenWatersTotal,
            aspect: sI / RI,
            pins: II.hiddenWatersPins.map((II => {
              let [RI, sI] = II;
              return WI(RI, sI)
            })),
            islands: II.hiddenWatersIslands.map((II => {
              let [QI, TI, eI, gI] = II;
              const {
                left: MI,
                top: OI
              } = WI(eI + 1, TI);
              return {
                left: MI,
                top: OI,
                width: (eI + 1 - QI) / RI,
                height: (gI + 1 - TI) / sI
              }
            })),
            glimpses: QI
          }
        }(II), this.QA(this.snapshot)
      }
    }
    const UW = "skyblockDialogueView";
    class GW extends OI {
      constructor(II, RI, sI, WI, QI) {
        super(II, sI, WI), this.translate = RI, this.requestDialogue = QI, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = II => {
          this.selection = {
            kind: "quest",
            questId: II
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = II => {
          this.selection = {
            kind: "character",
            npcId: II
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      rA(II) {
        this.received = !0, this.scripts = II.questDialogueScripts, this.speakers = new Map(II.questDialogueSpeakers.map((II => [II.dialogueSpeakerId, II]))), this.emit()
      }
      setTranslator(II) {
        this.translate = II, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var II;
        const RI = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...RI,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const sI = this.selection;
        if ("quest" === sI.kind) {
          const II = this.scripts.find((II => II.dialogueQuestId === sI.questId));
          return {
            ...RI,
            characters: [],
            questFocus: sI.questId,
            conversations: II ? [this.conversation(II)] : []
          }
        }
        const WI = [];
        for (let TI = this.scripts.length - 1; TI >= 0; TI--) {
          const II = this.scripts[TI].dialogueLines;
          for (let RI = II.length - 1; RI >= 0; RI--) WI.includes(II[RI].dialogueSpeakerId) || WI.push(II[RI].dialogueSpeakerId)
        }
        const QI = null !== sI.npcId && WI.includes(sI.npcId) ? sI.npcId : null !== (II = WI[0]) && void 0 !== II ? II : null;
        return {
          ...RI,
          characters: WI.map((II => {
            var RI, sI;
            return {
              id: II,
              styling: null !== (RI = null === (sI = this.speakers.get(II)) || void 0 === sI ? void 0 : sI.dialogueSpeakerStyling) && void 0 !== RI ? RI : II,
              selected: II === QI
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((II => II.dialogueLines.some((II => II.dialogueSpeakerId === QI)))).map((II => this.conversation(II))).reverse()
        }
      }
      conversation(II) {
        let RI = null;
        return {
          questId: II.dialogueQuestId,
          questName: this.translate(II.dialogueQuestNameKey),
          completed: II.dialogueQuestCompleted,
          lines: II.dialogueLines.map(((II, sI) => {
            var WI;
            const QI = II.dialogueSpeakerId === RI || null === (WI = this.speakers.get(II.dialogueSpeakerId)) || void 0 === WI ? void 0 : WI.dialogueSpeakerStyling;
            return RI = II.dialogueSpeakerId, {
              key: sI,
              display: {
                line: {
                  translationKey: II.dialogueLineKey,
                  params: this.params(II.dialogueLineParams)
                },
                speakerName: QI,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(II) {
        if (void 0 !== II) return Object.fromEntries(Object.entries(II).map((II => {
          let [RI, sI] = II;
          return [RI, "string" === typeof sI ? sI : this.translate(sI.translationKey)]
        })))
      }
    }
    var uW = sI(724),
      NW = sI(1541),
      aW = sI(117);
    const oW = "skyblockAutographsView";

    function PW(II) {
      const RI = uW.h[II];
      return {
        label: RI.chatTag.map((II => II.str)).join(""),
        icon: RI.icon,
        colour: RI.mainRGB
      }
    }
    class yW extends OI {
      constructor(II) {
        let RI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = RI, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      rA(II) {
        this.signatures = II.autographSignatures, II.autographOpen ? this.show() : this.emit()
      }
      setTranslator(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = RI, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var II;
        const RI = null !== (II = this.signatures) && void 0 !== II ? II : [],
          sI = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          WI = [...RI].sort(((II, RI) => Number(null !== RI.autographRank) - Number(null !== II.autographRank) || RI.autographSignedAtMs - II.autographSignedAtMs)).map((II => ({
            key: `${II.autographSignedAtMs}|${II.autographSignerName}`,
            name: (0, NW.b)(II.autographSignerName, !aW.featureFlags.canSeeRealPlayerNames),
            rank: null === II.autographRank ? null : PW(II.autographRank),
            signedOn: sI.format(II.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: WI,
          total: WI.length,
          rankTotal: WI.filter((II => null !== II.rank)).length
        }
      }
    }
    const hW = "skyblockHudView",
      IQ = () => {},
      RQ = {
        getItem: () => null,
        setItem: IQ,
        removeItem: IQ
      };
    class sQ {
      constructor(II) {
        let {
          translate: RI,
          translateWithIcons: sI,
          setMenuOpen: WI = IQ,
          dismissMenu: QI = () => {
            WI(!1)
          },
          publishSkills: TI = IQ,
          publishQuests: eI = IQ,
          publishQuestNotification: gI = IQ,
          publishDungeons: MI = IQ,
          publishCollections: OI = IQ,
          publishMap: lI = IQ,
          publishHud: cI = IQ,
          publishPortalTransit: zI = IQ,
          publishDailyReward: JI = IQ,
          publishMailbox: qI = IQ,
          publishQuestGraph: XI = IQ,
          publishForge: wI = IQ,
          publishSmuggler: EI = IQ,
          publishKeepersChair: kI = IQ,
          publishReachLog: bI = IQ,
          publishLampLight: xI = IQ,
          publishMagmaward: HI = IQ,
          publishGlowtide: pI = IQ,
          publishGlowMeter: vI = IQ,
          publishHushWait: KI = IQ,
          publishPassage: rI = IQ,
          publishTideCharts: dI = IQ,
          publishRegulars: jI = IQ,
          publishHiddenWaters: nI = IQ,
          publishDialogue: ZI = IQ,
          publishAutographs: LI = IQ,
          isLoadingScreenUp: CI = () => !1,
          onDailyRewardCoinLanded: FI = IQ,
          onDailyRewardStarted: iI = IQ,
          onDailyRewardFinished: mI = IQ,
          onDailyRewardItemLanded: VI = IQ,
          onMailboxStarted: DI = IQ,
          journeyStorage: BI = RQ,
          requestTracking: tI = IQ,
          requestTravel: fI = IQ,
          requestDungeonEnter: YI = IQ,
          requestQuestJump: UI = IQ,
          requestQuestArrive: GI = IQ,
          requestForge: uI = IQ,
          requestSmuggle: NI = IQ,
          requestKeepersChairAim: aI = IQ,
          requestReachLogOpen: oI = IQ,
          requestLampLight: PI = IQ,
          requestDialogue: yI = IQ
        } = II;
        this.navigation = void 0, this.map = void 0, this.compass = new SI, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = II => II, this.close = () => {
          for (const II of this.panels) II.close()
        }, this.setMenuOpen = WI, this.publishHud = cI, this.portalTransit = new Ss(zI, BI), this.magmaward = new xW(HI), this.glowtide = new HW(pI), this.glowMeter = new vW(vI), this.hushWait = new rW(KI), this.dailyReward = new vs(JI, (() => CI() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (II => {
          this.quests.setNotificationsHeld(II)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), FI, iI, mI, VI);
        const hI = II => {
          this.panels.some((II => II.isOpen())) || (II ? QI() : this.setMenuOpen(!1))
        };
        this.skills = new fR(TI, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), RI, void 0, void 0, hI), this.quests = new NR(eI, tI, RI, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, hI, gI), this.dungeons = new PR(MI, RI, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, hI, YI), this.collections = new ks(OI, RI, (() => {
          this.beforePanelOpen(this.collections)
        }), hI), this.map = new AI(lI, fI, RI, (() => {
          this.beforePanelOpen(this.map)
        }), hI), this.questGraph = new is(XI, RI, (() => {
          this.beforePanelOpen(this.questGraph)
        }), hI, UI, GI, BI), this.forge = new RW(wI, RI, (() => {
          this.beforePanelOpen(this.forge)
        }), hI, uI), this.smuggler = new QW(EI, RI, (() => {
          this.beforePanelOpen(this.smuggler)
        }), hI, NI), this.lampLight = new kW(xI, RI, PI), this.keepersChair = new AW(kI, RI, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (II => {
          this.lampLight.onChairClosed(), hI(II)
        }), aI), this.reachLog = new wW(bI, RI, (() => {
          this.beforePanelOpen(this.reachLog)
        }), hI, oI), this.passage = new OW(rI, RI, (() => {
          this.beforePanelOpen(this.passage)
        }), hI), this.tideCharts = new iW(dI, RI, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), hI), this.regulars = new tW(jI, RI, (() => {
          this.beforePanelOpen(this.regulars)
        }), (II => {
          this.regulars.takeReturnToReachLog() && !II && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), hI(II)
        })), this.hiddenWaters = new YW(nI), this.dialogue = new GW(ZI, RI, (() => {
          this.beforePanelOpen(this.dialogue)
        }), hI, yI), this.autographs = new yW(LI, (() => {
          this.beforePanelOpen(this.autographs)
        }), hI), this.mailbox = new ns(qI, (() => CI() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), DI), this.quests.translateWithIcons = null !== sI && void 0 !== sI ? sI : null, this.skills.onLevelUp = II => {
          this.quests.notify(II)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new BR(this.map, this.quests, this.compass, RI)
      }
      getHudSnapshot() {
        const II = this.hudSnapshot,
          RI = this.dailyReward.getHeldCoins();
        return null === II || RI <= 0 || !("hudPurseCoins" in II) ? II : {
          ...II,
          hudPurseCoins: Math.max(0, II.hudPurseCoins - RI)
        }
      }
      receiveHud(II) {
        this.hudSnapshot = II, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(II) {
        this.setMenuOpen(!0);
        const RI = II === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = II;
        for (const sI of this.panels) sI === II || RI && sI === this.reachLog || sI.close();
        this.openingPanel = null
      }
      setTranslator(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RI => this.resolveItemName(RI, II);
        this.quests.translateWithIcons = null !== sI && void 0 !== sI ? sI : null, this.navigation.setTranslator(II, RI), this.lampLight.setTranslator(II, RI), this.mailbox.setItemName(WI);
        for (const QI of this.panels) QI.setTranslator(II, RI, WI)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const II of this.panels) II.dispose()
      }
    }
    var WQ = sI(1368),
      QQ = sI.n(WQ),
      TQ = sI(30),
      eQ = sI(39761),
      gQ = sI(5343),
      MQ = sI(2579),
      OQ = sI(2405),
      lQ = sI(36657),
      AQ = sI(1468),
      cQ = sI(1825),
      zQ = sI(1575);

    function JQ(II) {
      let {
        controller: RI,
        minimap: sI,
        children: WI
      } = II;
      const QI = (0, cQ.i)(hW, RI.getHudSnapshot()),
        [TI, eI] = (0, pI.useState)(RI.skills.getSnapshot().overallLevel);
      (0, cQ.g)(tR, (II => {
        eI(II.overallLevel)
      }));
      const gI = (0, pI.useRef)(null);
      (0, cQ.g)(ps, (II => {
        ! function(II, RI) {
          if (null === II || "function" !== typeof II.animate) return;
          const sI = RI ? 1.35 : 1.15;
          II.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${sI})`
          }, {
            transform: "scale(1)"
          }], {
            duration: RI ? 320 : 160,
            easing: "ease-out"
          }), II.classList.toggle("Receiving", !RI), RI && (II.classList.remove("Shine"), II.offsetWidth, II.classList.add("Shine"))
        }(gI.current, II)
      }));
      const {
        t: MI
      } = (0, AQ.H)(), {
        isTouchScreen: OI
      } = (0, TQ.n)(["isTouchScreen"]), [lI, AI] = (0, pI.useState)(null);
      return (0, gQ.h)(lI, ".SkyblockRightHud"), null !== QI || sI ? (0, zQ.jsx)(eQ.d, {
        placement: "topRight",
        children: (0, zQ.jsxs)("div", {
          className: QQ()("SkyblockRightHud", {
            TouchScreen: OI
          }),
          children: [sI, null !== QI && (0, zQ.jsxs)("div", {
            ref: AI,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in QI ? (0, zQ.jsx)("div", {
              className: "SkyblockHudHelp",
              children: QI.hudHelpText
            }) : (0, zQ.jsxs)(zQ.Fragment, {
              children: [(0, zQ.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, zQ.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, zQ.jsx)("strong", {
                    style: {
                      color: cI.L.cyanUiText
                    },
                    children: MI(QI.hudZoneNameKey)
                  }), null !== TI && (0, zQ.jsx)("span", {
                    style: {
                      color: cI.L.goldUiText
                    },
                    children: MI("skyblockGame:level", {
                      level: (0, lQ.d)(TI)
                    })
                  })]
                }), (0, zQ.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: gI,
                  children: [(0, zQ.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, zQ.jsx)(MQ.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, lQ.d)(QI.hudPurseCoins)]
                })]
              }), QI.hudClockText.length > 0 && (0, zQ.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, zQ.jsx)(OQ.c, {
                  text: QI.hudClockText
                })
              })]
            }), WI, "hudZoneNameKey" in QI && (0, zQ.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var qQ = sI(41773);

    function XQ(II) {
      let {
        controller: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)();
      return (0, zQ.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: RI.display.mountPlayer,
        title: sI("skyblockGame:mapYouAreHere"),
        children: (0, zQ.jsx)(qQ.d, {
          icon: "player"
        })
      })
    }
    const wQ = sI(41775),
      EQ = Object.fromEntries(wQ.keys().map((II => [II.replace(/^\.\/(.*)\.png$/, "$1"), wQ(II)])));

    function kQ(II, RI) {
      var sI;
      return null !== (sI = EQ[II]) && void 0 !== sI ? sI : EQ[RI]
    }

    function bQ(II) {
      let {
        imageKey: RI,
        fallbackImageKey: sI,
        geometryKey: WI,
        alt: QI,
        className: TI
      } = II;
      const [eI, gI] = (0, pI.useState)((() => function(II, RI) {
        return [{
          id: 0,
          imageKey: II,
          geometryKey: RI,
          phase: "shown"
        }]
      }(RI, WI))), MI = function(II, RI, sI) {
        const WI = II[II.length - 1];
        if (WI.imageKey === RI && WI.geometryKey === sI) return II;
        const QI = {
          id: WI.id + 1,
          imageKey: RI,
          geometryKey: sI,
          phase: "entering"
        };
        return WI.geometryKey === sI ? [{
          ...WI,
          phase: "leaving"
        }, QI] : [QI]
      }(eI, RI, WI);
      return MI !== eI && gI(MI), (0, zQ.jsx)(zQ.Fragment, {
        children: MI.map((II => (0, zQ.jsx)("img", {
          className: QQ()("SkyblockMapTerrainImage", TI, {
            Entering: "entering" === II.phase,
            Leaving: "leaving" === II.phase
          }),
          src: kQ(II.imageKey, sI),
          alt: "leaving" === II.phase ? "" : QI,
          onAnimationEnd: () => {
            gI((RI => function(II, RI) {
              return II.flatMap((II => II.id !== RI ? [II] : "leaving" === II.phase ? [] : [{
                ...II,
                phase: "shown"
              }]))
            }(RI, II.id)))
          }
        }, II.id)))
      })
    }
    var xQ = sI(6030),
      SQ = sI(1829);

    function HQ(II) {
      if ("Tab" !== II.key) return;
      const RI = Array.from(II.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        sI = RI.indexOf(document.activeElement);
      var WI;
      if (II.shiftKey && sI <= 0) II.preventDefault(), null === (WI = RI.at(-1)) || void 0 === WI || WI.focus();
      else if (!II.shiftKey && (-1 === sI || sI === RI.length - 1)) {
        var QI;
        II.preventDefault(), null === (QI = RI[0]) || void 0 === QI || QI.focus()
      }
    }

    function pQ() {
      const II = (0, pI.useRef)(null);
      return (0, pI.useCallback)((RI => {
        var sI;
        RI ? (II.current = document.activeElement, RI.focus()) : null === (sI = II.current) || void 0 === sI || sI.focus()
      }), [])
    }

    function vQ(II) {
      let {
        percent: RI,
        label: sI,
        levelUpToken: WI,
        colour: QI
      } = II;
      return (0, zQ.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": sI,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": RI,
        "aria-valuetext": sI,
        children: [(0, zQ.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${RI/100})`
          }
        }), null !== WI && void 0 !== WI && (0, zQ.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": QI
          }
        }, WI)]
      })
    }

    function KQ(II) {
      let {
        mount: RI
      } = II;
      return (0, zQ.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: RI,
        hidden: !0,
        children: (0, zQ.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, zQ.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, zQ.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function rQ(II, RI, sI, WI) {
      (0, pI.useLayoutEffect)((() => {
        const QI = II.current;
        if (!sI || null === RI || void 0 === RI || !RI.local || !QI) return;
        const TI = Array.from(QI.querySelectorAll(".SkyblockMapNode")),
          eI = [...RI.points, ...RI.portals],
          gI = () => {
            const II = QI.clientWidth,
              sI = QI.clientHeight,
              gI = TI.map(((QI, TI) => {
                const gI = eI[TI];
                return {
                  id: gI.id,
                  portal: TI >= RI.points.length,
                  x: gI.position[0] * II / 100,
                  y: gI.position[1] * sI / 100,
                  width: QI.offsetWidth / WI,
                  height: QI.offsetHeight / WI
                }
              })),
              MI = new Map(eI.map(((II, RI) => [II.id, TI[RI]])));
            for (const RI of function(II, RI, sI) {
                const WI = [],
                  QI = [...II].sort(((II, RI) => Number(RI.portal) - Number(II.portal) || II.id.localeCompare(RI.id)));
                for (const TI of QI) {
                  const II = II => Math.max(TI.width / 2, Math.min(RI - TI.width / 2, II)),
                    QI = II => Math.max(TI.height / 2, Math.min(sI - TI.height / 2, II)),
                    eI = [II(TI.x)],
                    gI = [QI(TI.y)];
                  for (const RI of WI) eI.push(II(RI.x - (RI.width + TI.width) / 2 - 4), II(RI.x + (RI.width + TI.width) / 2 + 4)), gI.push(QI(RI.y - (RI.height + TI.height) / 2 - 4), QI(RI.y + (RI.height + TI.height) / 2 + 4));
                  let MI = {
                      ...TI,
                      x: eI[0],
                      y: gI[0]
                    },
                    OI = 1 / 0,
                    lI = 1 / 0;
                  for (const RI of new Set(eI))
                    for (const II of new Set(gI)) {
                      let sI = 0;
                      for (const eI of WI) sI += Math.max(0, (TI.width + eI.width) / 2 + 4 - Math.abs(RI - eI.x)) * Math.max(0, (TI.height + eI.height) / 2 + 4 - Math.abs(II - eI.y));
                      const QI = (RI - TI.x) ** 2 + (II - TI.y) ** 2;
                      (sI < OI || sI === OI && QI < lI) && (MI = {
                        ...TI,
                        x: RI,
                        y: II
                      }, OI = sI, lI = QI)
                    }
                  WI.push(MI)
                }
                return WI
              }(gI, II, sI)) {
              const II = MI.get(RI.id);
              II.style.left = `${RI.x}px`, II.style.top = `${RI.y}px`
            }
          };
        gI();
        const MI = new ResizeObserver(gI);
        MI.observe(QI);
        for (const II of TI) MI.observe(II);
        return () => {
          MI.disconnect()
        }
      }), [II, RI, sI, WI])
    }
    var dQ = sI(41860),
      jQ = sI(41867);

    function nQ(II) {
      var RI, sI, WI, QI;
      let {
        controller: TI,
        navigation: eI
      } = II;
      const gI = (0, cQ.i)(lI, TI.getSnapshot()),
        {
          t: MI
        } = (0, AQ.H)(),
        OI = pQ(),
        AI = gI.presentation,
        cI = (0, pI.useRef)(null),
        zI = (0, pI.useRef)(null),
        JI = Boolean(gI.open && (null === AI || void 0 === AI ? void 0 : AI.local) && AI.background),
        qI = (0, dQ.b)(cI, JI, `${gI.open}|${gI.tab}|${null===AI||void 0===AI||null===(RI=AI.background)||void 0===RI?void 0:RI.geometryKey}`, null !== (sI = null === AI || void 0 === AI || null === (WI = AI.background) || void 0 === WI ? void 0 : WI.ratio) && void 0 !== sI ? sI : 2);
      if (rQ(zI, AI, gI.open, qI.view.zoom), !AI || !gI.open) return null;
      const XI = AI.local ? AI.background : null,
        wI = {
          "--map-ratio": String(null !== (QI = null === XI || void 0 === XI ? void 0 : XI.ratio) && void 0 !== QI ? QI : 2),
          backgroundColor: null === XI || void 0 === XI ? void 0 : XI.colour
        },
        EI = {
          "--map-zoom": String(qI.view.zoom),
          transform: `translate(${100*qI.view.x}%, ${100*qI.view.y}%) scale(${qI.view.zoom})`
        };
      return (0, zQ.jsx)(xQ.c, {
        show: gI.open,
        close: TI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: OI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, zQ.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockMapTitle",
                children: MI("skyblockGame:map")
              }), AI.minimap && (0, zQ.jsx)("p", {
                children: AI.minimap.caption
              })]
            }), (0, zQ.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((II => (0, zQ.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": II === gI.tab ? "true" : void 0,
                className: QQ()({
                  Selected: II === gI.tab
                }),
                "aria-pressed": II === gI.tab,
                onClick: () => {
                  TI.selectTab(II)
                },
                children: MI("local" === II ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, II)))
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              onClick: TI.dismiss
            })]
          }), (0, zQ.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, zQ.jsxs)("div", {
              ref: cI,
              className: QQ()("SkyblockMapCanvas", {
                Local: AI.local,
                Overview: !AI.local,
                Zoomed: qI.view.zoom > 1
              }),
              style: wI,
              children: [(0, zQ.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: JI ? EI : void 0,
                children: (0, zQ.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: zI,
                  children: [XI && (0, zQ.jsx)(bQ, {
                    className: "SkyblockMapTerrain",
                    imageKey: XI.imageKey,
                    fallbackImageKey: XI.fallbackImageKey,
                    geometryKey: XI.geometryKey,
                    alt: XI.label
                  }), AI.local && (0, zQ.jsx)(KQ, {
                    mount: eI.display.mountMapSearchArea
                  }), !AI.local && (0, zQ.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: AI.connections.map((II => (0, zQ.jsx)("line", {
                      className: QQ()({
                        Explored: II.explored
                      }),
                      x1: II.start[0],
                      y1: II.start[1],
                      x2: II.end[0],
                      y2: II.end[1]
                    }, II.id)))
                  }), AI.points.map((II => {
                    const RI = !AI.local && II.thumbnail ? EQ[II.thumbnail] : void 0;
                    return (0, zQ.jsxs)("div", {
                      className: QQ()("SkyblockMapNode", {
                        Current: II.current
                      }),
                      style: {
                        left: `${II.position[0]}%`,
                        top: `${II.position[1]}%`
                      },
                      children: [(0, zQ.jsxs)(SQ.g, {
                        className: QQ()("SkyblockMapPin", {
                          Unknown: !II.visited,
                          Current: II.current
                        }),
                        disabled: gI.pending,
                        onClick: () => {
                          TI.travel(II.travelKind, II.travelId)
                        },
                        children: [RI && (0, zQ.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: RI,
                          alt: ""
                        }), !RI && (0, zQ.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, zQ.jsx)(qQ.d, {
                            icon: II.icon
                          })
                        }), (0, zQ.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: II.name
                        })]
                      }), II.current && (0, zQ.jsx)("span", {
                        className: QQ()("SkyblockMapHereBadge", {
                          Above: II.position[1] > 50
                        }),
                        children: MI("skyblockGame:mapYouAreHere")
                      })]
                    }, II.id)
                  })), AI.portals.map((II => (0, zQ.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${II.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${II.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, zQ.jsxs)(SQ.g, {
                      className: "SkyblockMapPin",
                      disabled: gI.pending,
                      onClick: () => {
                        TI.travel(II.travelKind, II.travelId)
                      },
                      children: [(0, zQ.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: II.colour
                        },
                        "aria-hidden": "true",
                        children: (0, zQ.jsx)(qQ.d, {
                          icon: II.icon
                        })
                      }), (0, zQ.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: II.name
                      })]
                    })
                  }, II.id))), AI.local && (0, zQ.jsx)(XQ, {
                    controller: eI
                  })]
                })
              }), JI && (0, zQ.jsx)(jQ.b, {
                zoom: qI,
                zoomInLabel: MI("skyblockGame:mapZoomIn"),
                zoomOutLabel: MI("skyblockGame:mapZoomOut")
              }), (0, zQ.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: gI.feedback
              })]
            })
          }), (0, zQ.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [AI.progress && (0, zQ.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, zQ.jsx)("span", {
                children: AI.progress
              }), (0, zQ.jsx)(vQ, {
                percent: AI.percent,
                label: AI.progress
              })]
            }), AI.noLandmarks && (0, zQ.jsx)("span", {
              children: MI("skyblockGame:mapNoLandmarks")
            }), AI.canTravel && (0, zQ.jsx)("span", {
              className: "SkyblockMapHint",
              children: MI("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function ZQ(II) {
      let {
        view: RI,
        controller: sI,
        navigation: WI
      } = II;
      const {
        t: QI
      } = (0, AQ.H)(), {
        isTouchScreen: TI
      } = (0, TQ.n)(["isTouchScreen"]);
      return (0, zQ.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": QI("skyblockGame:mapLocal"),
        children: [TI && (0, zQ.jsx)(SQ.g, {
          className: "SkyblockMinimapOpen",
          onClick: sI.showLocal,
          children: QI("skyblockGame:map")
        }), (0, zQ.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: RI.colour
          },
          children: [(0, zQ.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: WI.display.mountTerrain,
            style: {
              width: RI.width,
              height: RI.height
            },
            children: [(0, zQ.jsx)(bQ, {
              imageKey: RI.imageKey,
              fallbackImageKey: RI.fallbackImageKey,
              geometryKey: RI.geometryKey,
              alt: RI.label
            }), (0, zQ.jsx)(KQ, {
              mount: WI.display.mountMinimapSearchArea
            }), RI.markers.map((II => (0, zQ.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${II.position[0]}%`,
                top: `${II.position[1]}%`,
                color: II.colour
              },
              title: II.name,
              children: (0, zQ.jsx)(qQ.d, {
                icon: II.icon
              })
            }, II.id)))]
          }), (0, zQ.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: QI("skyblockGame:mapYouAreHere"),
            children: (0, zQ.jsx)(qQ.d, {
              icon: "player"
            })
          })]
        }), (0, zQ.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: RI.caption
        })]
      })
    }

    function LQ(II) {
      let {
        controller: RI
      } = II;
      return (0, zQ.jsxs)("div", {
        className: "SkyblockCompass",
        ref: RI.display.mountCompass,
        children: [(0, zQ.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, zQ.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, zQ.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function CQ(II) {
      let {
        controller: RI,
        surface: sI
      } = II;
      const {
        t: WI
      } = (0, AQ.H)(), QI = (0, cQ.i)(tR, RI.getSnapshot()), TI = pQ();
      return QI.enabled ? (0, zQ.jsxs)(zQ.Fragment, {
        children: ["hud" === sI && (0, zQ.jsx)(eQ.d, {
          placement: "statBars",
          children: QI.hud && (0, zQ.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": QI.hud.colour
            },
            children: [(0, zQ.jsx)(vQ, {
              percent: QI.hud.skill.percent,
              label: QI.hud.skill.xp,
              levelUpToken: QI.hud.levelUpToken,
              colour: QI.hud.colour
            }), (0, zQ.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, zQ.jsxs)("span", {
                children: [QI.hud.skill.label, " \xb7 ", QI.hud.skill.level]
              }), (0, zQ.jsx)("span", {
                children: QI.hud.gain
              })]
            })]
          })
        }), "hud" === sI && (0, zQ.jsx)(eQ.d, {
          children: QI.hud && (0, zQ.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, zQ.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, zQ.jsx)("strong", {
                children: QI.hud.skill.label
              }), (0, zQ.jsx)("span", {
                children: QI.hud.gain
              })]
            }), (0, zQ.jsx)(vQ, {
              percent: QI.hud.skill.percent,
              label: QI.hud.skill.xp,
              levelUpToken: QI.hud.levelUpToken,
              colour: QI.hud.colour
            }), (0, zQ.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, zQ.jsx)("span", {
                children: QI.hud.skill.level
              }), (0, zQ.jsx)("span", {
                children: QI.hud.skill.xp
              })]
            })]
          })
        }), "menu" === sI && (0, zQ.jsx)(xQ.c, {
          show: QI.open,
          close: RI.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, zQ.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: TI,
            onKeyDown: HQ,
            children: [(0, zQ.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, zQ.jsxs)("div", {
                children: [(0, zQ.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: WI("skyblockGame:skills")
                }), (0, zQ.jsx)("p", {
                  children: WI("skyblockGame:skillsIntro")
                })]
              }), (0, zQ.jsx)(SQ.o, {
                padIgnore: !0,
                onClick: RI.dismiss
              })]
            }), (0, zQ.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, zQ.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: QI.skills.map((II => (0, zQ.jsxs)(SQ.g, {
                  className: QQ()("SkyblockSkillCard", {
                    Selected: II.selected
                  }),
                  ariaPressed: II.selected,
                  onClick: () => {
                    RI.select(II.id)
                  },
                  children: [(0, zQ.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, zQ.jsx)(MQ.d, {
                      itemName: II.icon,
                      amount: 0
                    })
                  }), (0, zQ.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, zQ.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, zQ.jsx)("strong", {
                        children: II.label
                      }), (0, zQ.jsx)("span", {
                        children: II.level
                      })]
                    }), (0, zQ.jsx)(vQ, {
                      percent: II.percent,
                      label: `${II.label}: ${II.xp}`
                    }), (0, zQ.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: II.xp
                    })]
                  })]
                }, II.id)))
              }), QI.detail && (0, zQ.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, zQ.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, zQ.jsx)(MQ.d, {
                    itemName: QI.detail.icon,
                    amount: 0
                  })
                }), (0, zQ.jsx)("h3", {
                  children: QI.detail.label
                }), (0, zQ.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: QI.detail.level
                }), (0, zQ.jsx)("p", {
                  children: QI.detail.description
                }), (0, zQ.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, zQ.jsx)("strong", {
                    children: WI("skyblockGame:currentBenefit")
                  }), (0, zQ.jsx)("span", {
                    children: QI.detail.benefit
                  })]
                }), (0, zQ.jsx)(vQ, {
                  percent: QI.detail.percent,
                  label: QI.detail.xp
                }), (0, zQ.jsx)("p", {
                  children: QI.detail.xp
                }), (0, zQ.jsx)("h4", {
                  children: WI("skyblockGame:earnXp")
                }), (0, zQ.jsx)("ul", {
                  children: QI.detail.sources.map((II => (0, zQ.jsx)("li", {
                    children: II
                  }, II)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var FQ = sI(1714),
      iQ = sI(6491),
      mQ = sI(406);

    function VQ(II) {
      let {
        item: RI
      } = II;
      return (0, zQ.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, zQ.jsx)(MQ.d, {
          itemName: RI,
          amount: 0
        })
      })
    }

    function DQ(II) {
      let {
        name: RI,
        percent: sI,
        progress: WI
      } = II;
      return (0, zQ.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, zQ.jsx)(vQ, {
          percent: sI,
          label: `${(0,mQ.Ib)(RI)}: ${WI}`
        }), (0, zQ.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: WI
        })]
      })
    }

    function BQ(II) {
      let {
        subquests: RI,
        showDescriptions: sI = !1
      } = II;
      return (0, zQ.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: RI.map((II => {
          const RI = sI && "completed" === II.status,
            WI = (0, zQ.jsxs)("li", {
              className: QQ()("SkyblockQuestStep", II.status, {
                JustFinished: II.justFinished,
                JustUnlocked: II.justUnlocked
              }),
              tabIndex: RI ? 0 : void 0,
              children: [null !== II.iconItem && (0, zQ.jsx)(VQ, {
                item: II.iconItem
              }), null === II.iconItem && (0, zQ.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === II.status ? "\u2713" : "skipped" === II.status ? "\u2212" : "\u25cb"
              }), (0, zQ.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, zQ.jsx)("strong", {
                  children: (0, zQ.jsx)(iQ.e, {
                    text: II.name
                  })
                }), sI && !RI && (0, zQ.jsx)("span", {
                  children: (0, zQ.jsx)(iQ.e, {
                    text: II.description
                  })
                }), null !== II.barPercent && (0, zQ.jsx)(DQ, {
                  name: II.name,
                  percent: II.barPercent,
                  progress: II.progress
                }), null === II.barPercent && !RI && (0, zQ.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: II.statusLabel
                })]
              })]
            }, II.id);
          return RI ? (0, zQ.jsx)(FQ.g, {
            delayShow: 200,
            tooltipInner: (0, zQ.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, zQ.jsx)("span", {
                children: (0, zQ.jsx)(iQ.e, {
                  text: II.description
                })
              }), (0, zQ.jsx)("strong", {
                children: II.statusLabel
              })]
            }),
            children: WI
          }, II.id) : WI
        }))
      })
    }

    function tQ(II) {
      let {
        quest: RI,
        select: sI
      } = II;
      const {
        t: WI
      } = (0, AQ.H)(), QI = RI.focusStep;
      return (0, zQ.jsxs)(SQ.g, {
        className: QQ()("SkyblockQuestCard", {
          Selected: RI.selected,
          Tracked: RI.tracked
        }),
        onClick: () => {
          sI(RI.id)
        },
        children: [(0, zQ.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, zQ.jsx)("strong", {
            children: (0, zQ.jsx)(iQ.e, {
              text: RI.name
            })
          }), RI.tracked && (0, zQ.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: WI("skyblockGame:currentQuest")
          })]
        }), QI && (0, zQ.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== QI.iconItem && (0, zQ.jsx)(VQ, {
            item: QI.iconItem
          }), (0, zQ.jsx)(DQ, {
            name: QI.name,
            percent: QI.barPercent,
            progress: QI.progress
          })]
        }), (0, zQ.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: RI.progress
        })]
      })
    }

    function fQ(II) {
      let {
        controller: RI,
        surface: sI
      } = II;
      const WI = (0, cQ.i)(GR, RI.getSnapshot()),
        {
          t: QI
        } = (0, AQ.H)(),
        TI = pQ();
      return WI.enabled ? (0, zQ.jsxs)(zQ.Fragment, {
        children: ["hud" === sI && (0, zQ.jsx)(zQ.Fragment, {
          children: WI.tracked && (0, zQ.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: UR,
            children: (0, zQ.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [WI.trackedStepPulse > 0 && (0, zQ.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, WI.trackedStepPulse), (0, zQ.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: QI("skyblockGame:currentQuest")
              }), (0, zQ.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, zQ.jsx)("strong", {
                  children: (0, zQ.jsx)(iQ.e, {
                    text: WI.tracked.name
                  })
                }), null !== WI.tracked.clock && (0, zQ.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: WI.tracked.clock
                })]
              }), (0, zQ.jsx)(BQ, {
                subquests: WI.tracked.subquests
              })]
            })
          })
        }), "menu" === sI && (0, zQ.jsx)(xQ.c, {
          show: WI.open,
          close: RI.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, zQ.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: TI,
            onKeyDown: HQ,
            children: [(0, zQ.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, zQ.jsx)("div", {
                children: (0, zQ.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: QI("skyblockGame:quests")
                })
              }), (0, zQ.jsx)(SQ.o, {
                padIgnore: !0,
                onClick: RI.dismiss
              })]
            }), (0, zQ.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, zQ.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, zQ.jsx)("h3", {
                  children: QI("skyblockGame:current")
                }), 0 === WI.active.length && (0, zQ.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: QI("skyblockGame:noActiveQuests")
                }), WI.active.map((II => (0, zQ.jsx)(tQ, {
                  quest: II,
                  select: RI.select
                }, II.id))), (0, zQ.jsx)("h3", {
                  children: (0, zQ.jsxs)("button", {
                    type: "button",
                    className: QQ()("SkyblockQuestSectionToggle", {
                      Expanded: WI.completedExpanded
                    }),
                    "aria-expanded": WI.completedExpanded,
                    onClick: RI.toggleCompleted,
                    children: [(0, zQ.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), QI("skyblockGame:completed"), (0, zQ.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: WI.completed.length
                    })]
                  })
                }), WI.completedExpanded && 0 === WI.completed.length && (0, zQ.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: QI("skyblockGame:noCompletedQuests")
                }), WI.completedExpanded && WI.completed.map((II => (0, zQ.jsx)(tQ, {
                  quest: II,
                  select: RI.select
                }, II.id)))]
              }), WI.detail && (0, zQ.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [WI.detail.completed && (0, zQ.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: QI("skyblockGame:completedQuest")
                }), (0, zQ.jsx)("h3", {
                  children: (0, zQ.jsx)(iQ.e, {
                    text: WI.detail.name
                  })
                }), (0, zQ.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, zQ.jsx)(iQ.e, {
                    text: WI.detail.description
                  })
                }), (0, zQ.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [WI.detail.progress, null !== WI.detail.clock && (0, zQ.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: WI.detail.clock
                  })]
                }), (0, zQ.jsx)(BQ, {
                  subquests: WI.detail.subquests,
                  showDescriptions: !0
                }), WI.detail.tracked && (0, zQ.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: WI.detail.trackLabel
                }), !WI.detail.completed && !WI.detail.tracked && (0, zQ.jsx)(SQ.s, {
                  onClick: RI.trackSelected,
                  disabled: !WI.detail.canTrack,
                  children: WI.detail.trackLabel
                }), WI.detail.canViewDialogue && (0, zQ.jsx)(SQ.g, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: RI.viewDialogue,
                  children: QI("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var YQ = sI(1747),
      UQ = sI(4190);

    function GQ(II, RI, sI, WI, QI) {
      const TI = II => "linear" === QI ? II : {
          BI: QI,
          point: II
        },
        eI = {};
      for (const [gI, MI] of WI)
        for (const [RI, sI] of Object.entries(II(gI, MI, TI))) eI[RI] ??= {
          timeline: []
        }, eI[RI].timeline.push(sI);
      return {
        FI: RI,
        loop: sI,
        mI: eI
      }
    }
    const uQ = .547,
      NQ = .022,
      aQ = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      oQ = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function PQ(II, RI, sI) {
      const {
        drop: WI = 0,
        shift: QI = 0,
        torso: TI = 0,
        nod: eI = 0,
        tilt: gI = 0,
        legs: MI = [0, 0],
        arms: OI = 0,
        spread: lI = 0
      } = RI, AI = uQ * Math.cos(TI) - NQ * Math.sin(TI), cI = uQ * Math.sin(TI) + NQ * Math.cos(TI), zI = sI([0, -WI, QI]);
      return {
        LowerBody: {
          timeFraction: II,
          position: zI,
          rotation: sI([0, 0, 0])
        },
        UpperBody: {
          timeFraction: II,
          position: zI,
          rotation: sI([TI, 0, gI])
        },
        HeadMesh: {
          timeFraction: II,
          position: sI([0, AI - uQ - WI, cI - NQ + QI]),
          rotation: sI([TI + eI, 0, gI])
        },
        LegLeftMesh: {
          timeFraction: II,
          rotation: sI([MI[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: II,
          rotation: sI([MI[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: sI([OI, 0, lI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: sI([OI, 0, -lI])
        }
      }
    }

    function yQ(II, RI, sI) {
      return GQ(PQ, II, RI, sI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function hQ(II) {
      return "number" === typeof II ? [II, II] : II
    }

    function IT(II, RI, sI) {
      const {
        rise: WI = 0,
        shift: QI = 0,
        torso: TI = 0,
        twist: eI = 0,
        tilt: gI = 0,
        nod: MI = 0,
        cock: OI = 0,
        arms: lI = 0,
        spread: AI = 0
      } = RI, [cI, zI] = hQ(lI), [JI, qI] = hQ(AI);
      return {
        TorsoNode: {
          timeFraction: II,
          position: sI([0, WI, QI]),
          rotation: sI([TI, eI, gI])
        },
        HeadMesh: {
          timeFraction: II,
          rotation: sI([MI, 0, OI])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: sI([cI, 0, JI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: sI([zI, 0, -qI])
        }
      }
    }
    const RT = [1.0625, -1, 0];

    function sT(II) {
      return "number" === typeof II ? [II, II] : II
    }

    function WT(II, RI, sI) {
      const {
        drop: WI = 0,
        shift: QI = 0,
        torso: TI = 0,
        tilt: eI = 0,
        nod: gI = 0,
        cock: MI = 0,
        legs: OI = [0, 0],
        arms: lI = 0,
        spread: AI = 0
      } = RI, [cI, zI] = sT(lI), [JI, qI] = sT(AI), XI = -TI, wI = -eI, [EI, kI, bI] = function(II, RI) {
        const [sI, WI, QI] = [-RT[0], RT[1], -RT[2]], TI = sI * Math.cos(RI) - WI * Math.sin(RI), eI = sI * Math.sin(RI) + WI * Math.cos(RI);
        return [TI - sI, -(eI * Math.cos(II) - QI * Math.sin(II) - WI), eI * Math.sin(II) + QI * Math.cos(II) - QI]
      }(XI, wI), xI = sI([0, -WI, QI]);
      return {
        TorsoNode: {
          timeFraction: II,
          position: sI([EI, kI - WI, bI + QI]),
          rotation: sI([XI, 0, wI])
        },
        HeadMesh: {
          timeFraction: II,
          rotation: sI([-gI, 0, -MI])
        },
        ArmLeftMesh: {
          timeFraction: II,
          rotation: sI([-cI, 0, -JI])
        },
        ArmRightMesh: {
          timeFraction: II,
          rotation: sI([-zI, 0, qI])
        },
        LegLeftMesh: {
          timeFraction: II,
          position: xI,
          rotation: sI([-OI[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: II,
          position: xI,
          rotation: sI([-OI[1], 0, 0])
        }
      }
    }
    var QT = sI(40299),
      TT = sI(41656),
      eT = sI(41869);

    function gT(II, RI, sI) {
      var WI, QI;
      const TI = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return II + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - II) * sI
        },
        [eI, gI] = null !== (WI = II.legs) && void 0 !== WI ? WI : [0, 0],
        [MI, OI] = null !== (QI = RI.legs) && void 0 !== QI ? QI : [0, 0];
      return {
        drop: TI(II.drop, RI.drop),
        shift: TI(II.shift, RI.shift),
        torso: TI(II.torso, RI.torso),
        nod: TI(II.nod, RI.nod),
        tilt: TI(II.tilt, RI.tilt),
        legs: [TI(eI, MI), TI(gI, OI)],
        arms: TI(II.arms, RI.arms),
        spread: TI(II.spread, RI.spread)
      }
    }
    const MT = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      OT = yQ(4400, !0, [
        [0, MT],
        [.16, {
          ...MT,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, MT],
        [.44, {
          ...MT,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, gT(MT, aQ, .7)],
        [.66, gT(MT, aQ, .78)],
        [.74, gT(MT, oQ, .65)],
        [.86, {
          ...MT,
          drop: .14
        }],
        [1, MT]
      ], "catmull-rom-spline"),
      lT = {
        ...MT,
        drop: .14,
        torso: .3,
        spread: .4
      },
      AT = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      cT = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      zT = {
        caveGolem: OT,
        magmaGolem: yQ(3600, !0, [
          [0, lT],
          [.12, {
            ...lT,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...lT,
            tilt: -.08
          }],
          [.4, {
            ...lT,
            tilt: .06,
            drop: .11
          }],
          [.52, gT(lT, aQ, .9)],
          [.62, gT(lT, oQ, .8)],
          [.7, gT(lT, oQ, .45)],
          [.78, gT(lT, oQ, .85)],
          [.9, {
            ...lT,
            drop: .17
          }],
          [1, lT]
        ], "catmull-rom-spline"),
        frostWraith: function(II, RI, sI) {
          return GQ(IT, II, RI, sI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, AT],
          [.14, {
            ...AT,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...AT,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...AT,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...AT,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...AT,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...AT,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...AT,
            rise: .16,
            tilt: -.04
          }],
          [1, AT]
        ], "catmull-rom-spline"),
        tikiTerror: function(II, RI, sI) {
          return GQ(WT, II, RI, sI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, cT],
          [.16, {
            ...cT,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, cT],
          [.44, {
            ...cT,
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
            ...cT,
            drop: .1
          }],
          [1, cT]
        ], "catmull-rom-spline")
      },
      JT = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      qT = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      XT = Object.fromEntries(Object.entries(zT).map((II => {
        let [RI, sI] = II;
        return [RI, (0, eT.c)((0, QT.d)(sI), RI)]
      })));

    function wT(II) {
      const RI = function(II) {
        var RI;
        const sI = (0, TT.c)(II).poseRig;
        return null !== (RI = qT[II]) && void 0 !== RI ? RI : void 0 === sI ? null : JT[sI]
      }(II);
      return null === RI ? null : XT[RI]
    }

    function ET(II) {
      return {
        "--difficulty-colour": II
      }
    }
    const kT = (0, pI.lazy)((() => (0, UQ.d)(sI.e(248).then((() => sI(56435))), (II => II.MobPreview))));

    function bT(II) {
      var RI, sI, WI;
      let {
        picker: QI,
        controller: TI
      } = II;
      const {
        t: eI
      } = (0, AQ.H)(), gI = pQ(), {
        page: MI
      } = QI;
      return (0, zQ.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: gI,
        onKeyDown: II => {
          "ArrowLeft" === II.key ? (II.preventDefault(), II.stopPropagation(), TI.previous()) : "ArrowRight" === II.key ? (II.preventDefault(), II.stopPropagation(), TI.next()) : HQ(II)
        },
        style: ET(MI.colour),
        children: [(0, zQ.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, zQ.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: QI.dungeonName
          }), (0, zQ.jsx)(SQ.o, {
            padIgnore: !0,
            onClick: TI.dismiss
          })]
        }), (0, zQ.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, zQ.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, zQ.jsx)(SQ.g, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !QI.canPrevious,
              onClick: TI.previous,
              children: (0, zQ.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, zQ.jsx)(YQ.b, {
                  name: "angle-up"
                })
              })
            }), (0, zQ.jsxs)("div", {
              className: QQ()("SkyblockBossPickerBoss", {
                Locked: !MI.unlocked
              }),
              children: [null !== MI.bossMobType && (0, zQ.jsx)(pI.Suspense, {
                fallback: (0, zQ.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, zQ.jsx)(kT, {
                  className: "SkyblockBossPickerModel",
                  mobType: MI.bossMobType,
                  variation: MI.bossMobVariation,
                  animation: null !== (RI = wT(MI.bossMobType)) && void 0 !== RI ? RI : void 0
                })
              }), null === MI.bossMobType && (0, zQ.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, zQ.jsx)(SQ.g, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !QI.canNext,
              onClick: TI.next,
              children: (0, zQ.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, zQ.jsx)(YQ.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, zQ.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [MI.beaten && (0, zQ.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), MI.label]
            }), (0, zQ.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (sI = MI.bossName) && void 0 !== sI ? sI : "???"
            }), (0, zQ.jsxs)("span", {
              className: QQ()("SkyblockBossPickerRecord", {
                Locked: null !== MI.lockedHint
              }),
              children: [null !== MI.lockedHintHighlight && (0, zQ.jsxs)(zQ.Fragment, {
                children: [MI.lockedHintHighlight.before, (0, zQ.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: ET(MI.lockedHintHighlight.colour),
                  children: [null !== MI.lockedHintHighlight.icon && (0, zQ.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, zQ.jsx)(MQ.d, {
                      itemName: MI.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), MI.lockedHintHighlight.name]
                }), MI.lockedHintHighlight.after]
              }), null === MI.lockedHintHighlight && (null !== (WI = MI.lockedHint) && void 0 !== WI ? WI : MI.summary)]
            })]
          }), (0, zQ.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: QI.pages.map((II => (0, zQ.jsx)("span", {
              className: QQ()("SkyblockBossPickerDot", {
                Current: II.current,
                Locked: !II.unlocked
              }),
              style: ET(II.colour)
            }, II.difficulty)))
          }), (0, zQ.jsx)(SQ.w, {
            className: "SkyblockBossPickerFight",
            disabled: !MI.unlocked,
            onClick: TI.enter,
            children: eI("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function xT(II) {
      let {
        dungeon: RI,
        select: sI
      } = II;
      return (0, zQ.jsxs)(SQ.g, {
        className: QQ()("SkyblockDungeonCard", {
          Selected: RI.selected
        }),
        onClick: () => {
          sI(RI.id)
        },
        children: [(0, zQ.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, zQ.jsx)("strong", {
            children: RI.name
          }), (0, zQ.jsx)("span", {
            children: RI.beatenSummary
          })]
        }), (0, zQ.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: RI.difficulties.map((II => (0, zQ.jsxs)("span", {
            className: QQ()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: II.beaten
            }),
            style: ET(II.colour),
            title: II.summary,
            children: [II.beaten && (0, zQ.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), II.label]
          }, II.difficulty)))
        })]
      })
    }

    function ST(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(oR, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)(),
        QI = pQ();
      return sI.enabled ? (0, zQ.jsxs)(xQ.c, {
        show: sI.open,
        close: RI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [sI.picker && (0, zQ.jsx)(bT, {
          picker: sI.picker,
          controller: RI
        }), !sI.picker && (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: QI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: WI("skyblockGame:dungeons")
              }), (0, zQ.jsx)("p", {
                children: WI("skyblockGame:dungeonsIntro")
              })]
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              onClick: RI.dismiss
            })]
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, zQ.jsx)("div", {
              className: "SkyblockDungeonList",
              children: sI.dungeons.map((II => (0, zQ.jsx)(xT, {
                dungeon: II,
                select: RI.select
              }, II.id)))
            }), sI.detail && (0, zQ.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, zQ.jsx)("h3", {
                children: sI.detail.name
              }), (0, zQ.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: sI.detail.difficulties.map((II => (0, zQ.jsxs)("li", {
                  className: QQ()("SkyblockDungeonRecord", {
                    Beaten: II.beaten
                  }),
                  children: [(0, zQ.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: ET(II.colour),
                    children: [II.beaten && (0, zQ.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), II.label]
                  }), (0, zQ.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: II.summary
                  })]
                }, II.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function HT(II) {
      let {
        collection: RI,
        select: sI
      } = II;
      return (0, zQ.jsxs)(SQ.g, {
        className: QQ()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: RI.selected,
          Locked: RI.locked
        }),
        ariaPressed: RI.selected,
        onClick: () => {
          sI(RI.id)
        },
        children: [(0, zQ.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, zQ.jsx)(MQ.d, {
            itemName: RI.icon,
            amount: 0
          })
        }), (0, zQ.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, zQ.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, zQ.jsx)("strong", {
              children: RI.name
            }), (0, zQ.jsx)("span", {
              children: RI.tier
            })]
          }), (0, zQ.jsx)(vQ, {
            percent: RI.percent,
            label: `${RI.name}: ${RI.progress}`
          }), (0, zQ.jsx)("span", {
            className: "SkyblockSkillXp",
            children: RI.progress
          })]
        })]
      })
    }

    function pT(II) {
      let {
        collection: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)();
      return (0, zQ.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, zQ.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, zQ.jsx)(MQ.d, {
            itemName: RI.icon,
            amount: 0
          })
        }), (0, zQ.jsx)("h3", {
          children: RI.name
        }), (0, zQ.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: RI.tier
        }), (0, zQ.jsx)("p", {
          children: RI.locked ? sI("skyblockGame:collectionLocked") : RI.count
        }), null !== RI.nextReward && (0, zQ.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, zQ.jsx)("strong", {
            children: sI("skyblockGame:collectionNextReward")
          }), (0, zQ.jsx)("span", {
            children: RI.nextReward
          })]
        }), (0, zQ.jsx)(vQ, {
          percent: RI.percent,
          label: RI.progress
        }), (0, zQ.jsx)("p", {
          children: RI.progress
        })]
      })
    }

    function vT(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(Es, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)(),
        QI = pQ();
      return sI.enabled ? (0, zQ.jsx)(xQ.c, {
        show: sI.open,
        close: RI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: QI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: WI("skyblockGame:collections")
              }), (0, zQ.jsxs)("p", {
                children: [WI("skyblockGame:collectionsIntro"), " ", sI.tiersUnlocked]
              })]
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              onClick: RI.dismiss
            })]
          }), (0, zQ.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: sI.categories.map((II => (0, zQ.jsxs)(SQ.g, {
              className: QQ()("SkyblockCollectionCategory", {
                Selected: II.selected
              }),
              ariaPressed: II.selected,
              padTabSelected: II.selected,
              onClick: () => {
                RI.selectCategory(II.id)
              },
              children: [(0, zQ.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, zQ.jsx)(MQ.d, {
                  itemName: II.icon,
                  amount: 0
                })
              }), (0, zQ.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, zQ.jsx)("strong", {
                  children: II.label
                }), (0, zQ.jsx)("span", {
                  children: II.tiers
                })]
              })]
            }, II.id)))
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, zQ.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: sI.collections.map((II => (0, zQ.jsx)(HT, {
                collection: II,
                select: RI.select
              }, II.id)))
            }), sI.detail && (0, zQ.jsx)(pT, {
              collection: sI.detail
            })]
          })]
        })
      }) : null
    }
    const KT = ["completed", "active", "available", "locked"],
      rT = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function dT(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(Zs, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)(),
        QI = pQ();
      return sI.enabled ? (0, zQ.jsx)(xQ.c, {
        show: sI.open,
        close: RI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: QI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: WI("skyblockDevQuests:title")
              }), (0, zQ.jsx)("p", {
                children: WI("skyblockDevQuests:intro")
              })]
            }), (0, zQ.jsx)(SQ.o, {
              onClick: RI.dismiss
            })]
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [KT.map((II => (0, zQ.jsx)("span", {
              className: QQ()("SkyblockQuestGraphLegendState", II),
              children: WI(`skyblockDevQuests:state_${II}`)
            }, II))), rT.map((II => (0, zQ.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, zQ.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, zQ.jsx)("line", {
                  className: QQ()("SkyblockQuestGraphEdge", II),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), WI(`skyblockDevQuests:edge_${II}`)]
            }, II)))]
          }), (0, zQ.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, zQ.jsxs)("div", {
              className: QQ()("SkyblockQuestGraphCanvas", {
                Planning: sI.planning
              }),
              style: {
                width: sI.width,
                height: sI.height
              },
              children: [(0, zQ.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: sI.width,
                height: sI.height,
                "aria-hidden": "true",
                children: [(0, zQ.jsx)("defs", {
                  children: (0, zQ.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, zQ.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), sI.edges.map((II => (0, zQ.jsx)("path", {
                  className: QQ()("SkyblockQuestGraphEdge", II.kind, {
                    InPlan: II.inPlan
                  }),
                  d: II.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, II.key)))]
              }), sI.nodes.map((II => (0, zQ.jsxs)("button", {
                type: "button",
                className: QQ()("SkyblockQuestGraphNode", II.state, {
                  InPlan: II.inPlan,
                  Hovered: II.hovered
                }),
                style: {
                  left: II.left,
                  top: II.top,
                  width: 190,
                  height: 52
                },
                title: II.id,
                onMouseEnter: () => {
                  RI.hover(II.id)
                },
                onMouseLeave: () => {
                  RI.hover(null)
                },
                onFocus: () => {
                  RI.hover(II.id)
                },
                onBlur: () => {
                  RI.hover(null)
                },
                onClick: () => {
                  RI.jump(II.id)
                },
                children: [(0, zQ.jsx)("strong", {
                  children: II.name
                }), (0, zQ.jsx)("span", {
                  children: II.detail
                })]
              }, II.id)))]
            })
          })]
        })
      }) : null
    }
    const jT = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      nT = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Gs}ms`,
        "--forge-duration": "2150ms"
      },
      ZT = Array.from({
        length: 18
      }, ((II, RI) => ({
        "--ember-left": `${(4+92*(.618034*RI%1)).toFixed(1)}%`,
        "--ember-size": 3 + RI % 3 * 2 + "px",
        "--ember-drift": 14 * (RI % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*RI%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*RI%8).toFixed(2)}s`
      })));

    function LT(II) {
      if (II.style.removeProperty("--part-size"), null === II.parentElement || "wrap" === getComputedStyle(II.parentElement).flexWrap) return;
      const RI = [...II.children],
        sI = getComputedStyle(II),
        WI = parseFloat(sI.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        QI = (II.clientHeight - parseFloat(sI.rowGap) * (RI.length - 1)) / RI.length,
        TI = RI.map((II => {
          const RI = getComputedStyle(II),
            sI = II.querySelector("h3"),
            TI = II.querySelector(".SkyblockForgeParts");
          if (null === sI || null === TI) return WI;
          const eI = QI - parseFloat(RI.paddingTop) - parseFloat(RI.paddingBottom) - sI.offsetHeight - parseFloat(getComputedStyle(sI).marginBottom),
            gI = parseFloat(getComputedStyle(TI).columnGap),
            MI = TI.children.length;
          let OI = 0;
          for (let WI = 1; WI <= MI; WI++) {
            const II = Math.ceil(MI / WI);
            OI = Math.max(OI, Math.min((TI.clientWidth - gI * (WI - 1)) / WI, (eI - gI * (II - 1)) / II))
          }
          return OI
        }));
      II.style.setProperty("--part-size", `${Math.floor(Math.max(WI,Math.min(...TI)))}px`)
    }

    function CT(II) {
      var RI, sI, WI, QI, TI;
      let {
        controller: eI
      } = II;
      const gI = (0, cQ.i)(hs, eI.getSnapshot()),
        {
          t: MI
        } = (0, AQ.H)(),
        OI = pQ(),
        lI = function() {
          const II = (0, pI.useRef)(null),
            RI = (0, pI.useRef)(null);
          return (0, pI.useLayoutEffect)((() => {
            null !== II.current && LT(II.current)
          })), (0, pI.useCallback)((sI => {
            var WI;
            null === (WI = RI.current) || void 0 === WI || WI.disconnect(), RI.current = null, II.current = sI, null !== sI && (RI.current = new ResizeObserver((() => {
              LT(sI)
            })), RI.current.observe(sI))
          }), [])
        }(),
        AI = function(II) {
          const RI = (0, pI.useRef)(null);
          return (0, pI.useLayoutEffect)((() => {
            const II = RI.current;
            if (null !== II) {
              II.style.removeProperty("font-size");
              for (let RI = 1.7; RI > 1.1 && II.scrollWidth > II.clientWidth; RI -= .1) II.style.fontSize = RI - .1 + "rem"
            }
          }), [II]), (0, pI.useCallback)((II => {
            RI.current = II
          }), [])
        }(null === (RI = gI.preview) || void 0 === RI ? void 0 : RI.name),
        zI = (0, pI.useRef)(null),
        JI = (0, pI.useRef)({}),
        qI = gI.forging,
        XI = null !== (sI = null === qI || void 0 === qI ? void 0 : qI.preview.tier) && void 0 !== sI ? sI : 0,
        wI = null !== (WI = null === qI || void 0 === qI ? void 0 : qI.preview.named) && void 0 !== WI && WI,
        EI = (0, pI.useMemo)((() => {
          return null === qI ? null : {
            flames: (II = XI, RI = wI, Array.from({
              length: 26 + 6 * II + (RI ? 20 : 0)
            }, ((II, RI) => {
              const sI = RI < 6,
                WI = Math.random() * Math.PI * 2,
                QI = sI ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                TI = Math.cos(WI) * QI,
                eI = Math.sin(WI) * QI - 2 - 3 * Math.random(),
                gI = Math.random(),
                [MI, OI, lI] = sI ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : gI < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : gI < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [gI < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": MI,
                "--x0": `${(.15*TI).toFixed(2)}rem`,
                "--y0": `${(.15*eI).toFixed(2)}rem`,
                "--x": `${TI.toFixed(2)}rem`,
                "--y": `${eI.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${OI.toFixed(2)}rem`,
                "--duration": `${Math.round(lI)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: as(XI, wI)
          };
          var II, RI
        }), [null === qI || void 0 === qI ? void 0 : qI.id]);
      if (!gI.enabled) return null;
      const kI = gI.preview,
        bI = gI.arriving,
        xI = null !== bI && !bI.sameSword,
        SI = null !== kI && (0, zQ.jsx)(MQ.d, {
          itemName: kI.baseSword,
          amount: 0,
          enchantmentTier: kI.enchantmentTier
        });
      return (0, zQ.jsx)(xQ.c, {
        show: gI.open,
        close: eI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: OI,
          onKeyDown: HQ,
          children: [(0, zQ.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: ZT.map(((II, RI) => (0, zQ.jsx)("span", {
              style: II
            }, RI)))
          }), (0, zQ.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: MI("skyblockGame:forgeTitle")
              }), (0, zQ.jsx)("p", {
                children: MI("skyblockGame:forgeIntro")
              })]
            }), (0, zQ.jsx)(SQ.o, {
              onClick: eI.dismiss
            })]
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, zQ.jsx)("div", {
              ref: lI,
              className: QQ()("SkyblockForgeSlots", {
                Locked: null !== qI
              }),
              children: gI.slots.map((II => (0, zQ.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, zQ.jsx)("h3", {
                  children: II.label
                }), (0, zQ.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: II.parts.map((RI => (0, zQ.jsx)("button", {
                    type: "button",
                    className: QQ()("SkyblockForgePart", {
                      Selected: RI.selected,
                      Missing: RI.placeholder
                    }),
                    disabled: RI.placeholder,
                    title: RI.placeholder ? MI("skyblockGame:forgePickParts") : RI.itemName,
                    "aria-pressed": RI.selected,
                    onClick: () => {
                      eI.select(II.kind, RI.material)
                    },
                    children: (0, zQ.jsx)(MQ.d, {
                      itemName: RI.itemName,
                      amount: RI.owned
                    })
                  }, RI.material)))
                })]
              }, II.kind)))
            }), (0, zQ.jsxs)("div", {
              className: QQ()("SkyblockForgeAnvil", {
                Named: null === kI || void 0 === kI ? void 0 : kI.named
              }),
              style: {
                "--tier": null === kI ? "transparent" : cI.yb[kI.enchantmentTier]
              },
              children: [(0, zQ.jsxs)("div", {
                className: QQ()("SkyblockForgeAltar", {
                  Forging: null !== qI
                }),
                style: null === qI ? void 0 : nT,
                children: [(0, zQ.jsxs)("div", {
                  className: QQ()("SkyblockForgeMount", {
                    Arrive: null !== bI
                  }),
                  children: [null === kI && (0, zQ.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, zQ.jsx)(MQ.d, {
                      itemName: gI.unformedSword,
                      amount: 0
                    })
                  }), null !== kI && (0, zQ.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== kI && null === qI && (0, zQ.jsx)("div", {
                    ref: zI,
                    className: "SkyblockForgeFloat",
                    children: (0, zQ.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: SI
                    })
                  }), null !== kI && (0, zQ.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Ns.map(((II, RI) => (0, zQ.jsx)("span", {
                      className: QQ()({
                        Rune: "" !== II.rune
                      }),
                      style: II.style,
                      children: II.rune
                    }, RI)))
                  }), null !== qI && null !== EI && (0, zQ.jsxs)(zQ.Fragment, {
                    children: [(0, zQ.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, zQ.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: EI.flames.map(((II, RI) => (0, zQ.jsx)("span", {
                        style: II
                      }, RI)))
                    }), (0, zQ.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: JI.current,
                      children: (0, zQ.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: SI
                      })
                    }), (0, zQ.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, zQ.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (XI >= 4 || wI) && (0, zQ.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, zQ.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: EI.sparks.map(((II, RI) => (0, zQ.jsx)("span", {
                        style: II
                      }, RI)))
                    }), (0, zQ.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, zQ.jsx)("p", {
                  className: QQ()("SkyblockForgeStatus", null === (QI = gI.status) || void 0 === QI ? void 0 : QI.tone),
                  children: null === (TI = gI.status) || void 0 === TI ? void 0 : TI.text
                })]
              }), null === kI && (0, zQ.jsx)("p", {
                className: QQ()("SkyblockForgeName Waiting", {
                  ArriveText: xI
                }),
                children: MI(gI.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== kI && (0, zQ.jsx)("h3", {
                ref: AI,
                className: QQ()("SkyblockForgeName", {
                  ArriveText: xI
                }),
                title: kI.name,
                children: kI.name
              }), (null === kI || void 0 === kI ? void 0 : kI.named) && (0, zQ.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: MI("skyblockGame:forgeSecret")
              }), (0, zQ.jsxs)(SQ.w, {
                className: "SkyblockForgeButton",
                disabled: !gI.canForge,
                title: null === kI ? void 0 : MI("skyblockGame:forgeCoalOwned", {
                  owned: String(gI.coalOwned)
                }),
                onClick: () => {
                  JI.current = function(II) {
                    const RI = null === II ? "none" : getComputedStyle(II).transform,
                      sI = new DOMMatrixReadOnly("none" === RI ? void 0 : RI);
                    return {
                      "--settle-y": `${sI.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(sI.b,sI.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(zI.current), ys(), eI.forge(!(0, ZR.e)())
                },
                children: [MI("skyblockGame:forgeButton"), null !== kI && (0, zQ.jsxs)("span", {
                  className: QQ()("SkyblockForgeCost", {
                    Short: kI.coalShort
                  }),
                  children: [(0, zQ.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, zQ.jsx)(MQ.d, {
                      itemName: ms.b,
                      amount: 0
                    })
                  }), kI.coalCost]
                })]
              })]
            }), (0, zQ.jsxs)("div", {
              className: QQ()("SkyblockForgeDetails", {
                Named: null === kI || void 0 === kI ? void 0 : kI.named
              }),
              children: [(0, zQ.jsx)("p", {
                className: QQ()("SkyblockForgeLore", {
                  ArriveText: xI
                }),
                title: null === kI || void 0 === kI ? void 0 : kI.lore,
                children: null === kI || void 0 === kI ? void 0 : kI.lore
              }), (0, zQ.jsxs)("dl", {
                className: QQ()("SkyblockForgeStats", {
                  ArriveText: xI
                }),
                children: [null === kI && jT.map((II => (0, zQ.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, zQ.jsx)("dt", {
                    children: MI(II)
                  }), (0, zQ.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, II))), null === kI || void 0 === kI ? void 0 : kI.stats.map((II => (0, zQ.jsxs)("div", {
                  className: QQ()("SkyblockForgeStat", {
                    Better: II.better
                  }),
                  children: [(0, zQ.jsx)("dt", {
                    children: II.label
                  }), (0, zQ.jsx)("dd", {
                    children: II.value
                  })]
                }, II.label)))]
              }), (0, zQ.jsx)("ul", {
                className: QQ()("SkyblockForgeEffects", {
                  ArriveText: xI
                }),
                children: null === kI || void 0 === kI ? void 0 : kI.effects.map((II => (0, zQ.jsx)("li", {
                  children: II
                }, II)))
              })]
            })]
          })]
        })
      })
    }
    var FT = sI(41874);

    function iT(II) {
      let {
        itemName: RI,
        amount: sI,
        owned: WI
      } = II;
      return (0, zQ.jsxs)("span", {
        className: QQ()("SmugglerPackPrice", {
          Short: sI > WI
        }),
        children: [(0, zQ.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, zQ.jsx)(MQ.d, {
            itemName: RI,
            amount: 0
          })
        }), (0, zQ.jsx)("span", {
          children: (0, lQ.d)(sI)
        })]
      })
    }

    function mT(II, RI) {
      return RI.justBought ? II.justBought : RI.soldOut ? II.soldOut : II.buy
    }

    function VT(II) {
      let {
        keys: RI,
        deal: sI,
        pending: WI,
        boughtCount: QI,
        onBuy: TI
      } = II;
      const {
        t: eI
      } = (0, AQ.H)(), gI = function(II) {
        return II.prices.every((II => {
          let {
            amount: RI,
            owned: sI
          } = II;
          return RI <= sI
        }))
      }(sI);
      return (0, zQ.jsxs)("div", {
        className: QQ()("SmugglerPackPocket", {
          Bought: sI.justBought,
          Unaffordable: !gI,
          SoldOut: sI.soldOut && !sI.justBought
        }),
        children: [(0, zQ.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, zQ.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, zQ.jsx)(MQ.d, {
            itemName: sI.itemName,
            amount: 0,
            enchantmentTier: sI.enchantmentTier
          }), sI.amount > 1 && (0, zQ.jsx)("span", {
            className: "SmugglerPackAmount",
            children: eI(RI.amount, {
              amount: sI.amount
            })
          })]
        }), (0, zQ.jsx)("h3", {
          children: sI.displayName
        }), (0, zQ.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, zQ.jsx)("div", {
            className: "SmugglerPackPrices",
            children: sI.prices.map((II => (0, zQ.jsx)(iT, {
              ...II
            }, II.itemName)))
          }), (0, zQ.jsx)(SQ.g, {
            className: "SmugglerPackBuy",
            disabled: sI.soldOut || !gI || WI,
            onClick: () => {
              TI(sI.slot)
            },
            children: eI(mT(RI, sI))
          })]
        })]
      }, sI.justBought ? QI : 0)
    }

    function DT(II) {
      let {
        keys: RI,
        open: sI,
        onDismiss: WI,
        wallet: QI,
        deals: TI,
        rotatesAtMs: eI,
        status: gI,
        pending: MI,
        boughtCount: OI,
        onBuy: lI,
        panelRef: AI,
        onKeyDown: cI
      } = II;
      const {
        t: zI
      } = (0, AQ.H)(), JI = (0, FT.b)(RI, eI, sI);
      return (0, zQ.jsx)(xQ.c, {
        show: sI,
        close: WI,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: AI,
          onKeyDown: cI,
          children: [(0, zQ.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, zQ.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, zQ.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "smugglerPackTitle",
                children: zI(RI.title)
              }), (0, zQ.jsx)("p", {
                children: zI(RI.intro)
              })]
            }), (0, zQ.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, zQ.jsx)("div", {
                className: "SmugglerPackWallet",
                children: QI.map((II => {
                  let {
                    itemName: RI,
                    amount: sI
                  } = II;
                  return (0, zQ.jsx)(iT, {
                    itemName: RI,
                    amount: sI,
                    owned: sI
                  }, RI)
                }))
              }), (0, zQ.jsx)(SQ.o, {
                onClick: WI
              })]
            })]
          }), (0, zQ.jsx)("div", {
            className: "SmugglerPackPockets",
            children: TI.map((II => (0, zQ.jsx)(VT, {
              keys: RI,
              deal: II,
              pending: MI,
              boughtCount: OI,
              onBuy: lI
            }, II.slot)))
          }), (0, zQ.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, zQ.jsx)("span", {
              className: "SmugglerPackRotates",
              children: JI
            }), null !== gI && (0, zQ.jsx)("span", {
              className: QQ()("SmugglerPackStatus", gI.tone),
              children: gI.text
            })]
          })]
        })
      })
    }
    const BT = "Doom Rivet",
      tT = "Doom Crest",
      fT = {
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

    function YT(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(sW, RI.getSnapshot()),
        WI = pQ();
      return sI.enabled ? (0, zQ.jsx)(DT, {
        keys: fT,
        open: sI.open,
        onDismiss: RI.dismiss,
        wallet: [{
          itemName: BT,
          amount: sI.rivetsOwned
        }, {
          itemName: tT,
          amount: sI.crestsOwned
        }],
        deals: sI.deals.map((II => ({
          ...II,
          prices: [{
            itemName: BT,
            amount: II.rivets,
            owned: sI.rivetsOwned
          }, {
            itemName: tT,
            amount: II.crests,
            owned: sI.crestsOwned
          }].filter((II => {
            let {
              amount: RI
            } = II;
            return RI > 0
          }))
        }))),
        rotatesAtMs: sI.rotatesAtMs,
        status: sI.status,
        pending: sI.pending,
        boughtCount: sI.boughtCount,
        onBuy: RI.buy,
        panelRef: WI,
        onKeyDown: HQ
      }) : null
    }

    function UT(II) {
      let {
        phase: RI,
        className: sI
      } = II;
      return (0, zQ.jsx)("span", {
        className: QQ()("SkyblockMoon", `Moon-${RI}`, sI),
        "aria-hidden": "true"
      })
    }

    function GT(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(TW, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)();
      return sI.enabled ? (0, zQ.jsx)(eQ.d, {
        placement: "statBars",
        children: (0, zQ.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: QQ()("SkyblockPassageChip", sI.open && "Open"),
          "aria-label": WI("skyblockGame:passageChipLabel", {
            phase: sI.phaseName
          }),
          title: WI("skyblockGame:passageChipLabel", {
            phase: sI.phaseName
          }),
          onMouseDown: II => {
            II.preventDefault()
          },
          onClick: RI.toggle,
          children: (0, zQ.jsx)(UT, {
            phase: sI.phase
          }, sI.phase)
        })
      }) : null
    }

    function uT(II) {
      let {
        fish: RI
      } = II;
      return (0, zQ.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, zQ.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, zQ.jsx)(MQ.d, {
            itemName: RI.itemName,
            amount: 0
          })
        }), (0, zQ.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: RI.displayName
          }), (0, zQ.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: RI.where
          })]
        })]
      })
    }

    function NT(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(TW, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)(),
        QI = pQ();
      return sI.enabled ? (0, zQ.jsx)(xQ.c, {
        show: sI.open,
        close: RI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: QI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, zQ.jsx)(UT, {
              phase: sI.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: WI("skyblockGame:passageTitle")
              }), (0, zQ.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: sI.phaseName
              })]
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              onClick: RI.dismiss
            })]
          }), (0, zQ.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: WI("skyblockGame:passageIntro")
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, zQ.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, zQ.jsx)("h3", {
                children: WI("skyblockGame:passageVisiting")
              }), (0, zQ.jsx)("ul", {
                className: "SkyblockPassageList",
                children: sI.visitors.map((II => (0, zQ.jsx)(uT, {
                  fish: II
                }, II.itemName)))
              })]
            }), (0, zQ.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== sI.resting && (0, zQ.jsxs)(zQ.Fragment, {
                children: [(0, zQ.jsx)("h3", {
                  children: WI("skyblockGame:passageResting")
                }), (0, zQ.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, zQ.jsx)(uT, {
                    fish: sI.resting
                  })
                })]
              }), (0, zQ.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, zQ.jsx)(UT, {
                  phase: sI.nextPhase
                }), (0, zQ.jsx)("span", {
                  children: sI.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function aT() {
      return (0, zQ.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((II => (0, zQ.jsx)("i", {
          style: {
            "--sparkle-index": II
          }
        }, II)))
      })
    }

    function oT(II) {
      var RI;
      let {
        charm: sI,
        view: WI,
        controller: QI
      } = II;
      const {
        t: TI
      } = (0, AQ.H)(), eI = WI.shop, gI = (null === (RI = WI.sparkle) || void 0 === RI ? void 0 : RI.id) === sI.id;
      return (0, zQ.jsxs)("li", {
        className: QQ()("SkyblockLampLightCharm", sI.owned && "Owned", sI.socketed && "Socketed"),
        children: [gI && (0, zQ.jsx)(aT, {}, WI.sparkle.count), (0, zQ.jsx)("h4", {
          children: sI.name
        }), (0, zQ.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: sI.effect
        }), (0, zQ.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: sI.lines.map((II => (0, zQ.jsxs)("li", {
            className: QQ()("SkyblockLampLightOddsLine", "better" === II.tone ? "Better" : "worse" === II.tone ? "Worse" : "Same"),
            children: [(0, zQ.jsx)("span", {
              className: "Before",
              children: II.before
            }), (0, zQ.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, zQ.jsx)("span", {
              className: "After",
              children: II.after
            })]
          }, II.label)))
        }), (0, zQ.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: sI.owned ? sI.socketed ? (0, zQ.jsxs)(zQ.Fragment, {
            children: [(0, zQ.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: TI("skyblockGame:lampLightSocketed")
            }), (0, zQ.jsx)(SQ.V, {
              disabled: !WI.canCommand,
              ariaLabel: TI("skyblockGame:lampLightRemoveLabel", {
                charm: sI.name
              }),
              onClick: () => {
                QI.socket(null)
              },
              children: TI("skyblockGame:lampLightRemove")
            })]
          }) : (0, zQ.jsx)(SQ.g, {
            disabled: !WI.canCommand || !eI.heldRod,
            ariaLabel: TI("skyblockGame:lampLightSocketLabel", {
              charm: sI.name
            }),
            onClick: () => {
              QI.socket(sI.id)
            },
            children: TI("skyblockGame:lampLightSocket")
          }) : (0, zQ.jsx)(SQ.g, {
            disabled: !WI.canCommand || !sI.affordable,
            ariaLabel: TI("skyblockGame:lampLightBuyLabel", {
              item: sI.name,
              cost: sI.cost
            }),
            onClick: () => {
              QI.buy(sI.id)
            },
            children: sI.cost
          })
        })]
      })
    }

    function PT(II) {
      var RI;
      let {
        tint: sI,
        view: WI,
        controller: QI
      } = II;
      const {
        t: TI
      } = (0, AQ.H)();
      return (0, zQ.jsxs)("li", {
        className: QQ()("SkyblockLampLightTint", sI.wearing && "Wearing"),
        style: {
          "--tint-colour": sI.colour
        },
        children: [(null === (RI = WI.sparkle) || void 0 === RI ? void 0 : RI.id) === sI.id && (0, zQ.jsx)(aT, {}, WI.sparkle.count), (0, zQ.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, zQ.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: sI.name
        }), sI.wearing ? (0, zQ.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: TI("skyblockGame:lampLightWearing")
        }) : (0, zQ.jsx)(SQ.g, {
          disabled: !WI.canCommand || !sI.owned && !sI.affordable,
          ariaLabel: sI.owned ? TI("skyblockGame:lampLightWearLabel", {
            tint: sI.name
          }) : TI("skyblockGame:lampLightBuyLabel", {
            item: sI.name,
            cost: sI.cost
          }),
          onClick: () => {
            sI.owned ? QI.wearTint(sI.id) : QI.buy(sI.id)
          },
          children: sI.owned ? TI("skyblockGame:lampLightWear") : sI.cost
        })]
      })
    }

    function yT(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(EW, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)(),
        QI = sI.shop;
      return (0, zQ.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, zQ.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: sI.balance
          }), (0, zQ.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": sI.releasing,
            className: QQ()("SkyblockLampLightSwitch", sI.releasing && "On"),
            disabled: sI.releasing ? "ready" !== sI.status : !sI.canCommand,
            onClick: () => {
              RI.setRelease(!sI.releasing)
            },
            children: [(0, zQ.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, zQ.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), WI("skyblockGame:lampLightRelease")]
          }), (0, zQ.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: WI("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== sI.notice && (0, zQ.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: sI.notice
        }), null !== QI && (0, zQ.jsxs)(zQ.Fragment, {
          children: [(0, zQ.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, zQ.jsx)("h3", {
              children: WI("skyblockGame:lampLightCharms")
            }), (0, zQ.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: QI.oddsFor
            }), (0, zQ.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((II => (0, zQ.jsx)("button", {
                type: "button",
                "aria-pressed": sI.situation === II,
                className: QQ()("SkyblockLampLightSituation", sI.situation === II && "Selected"),
                onClick: () => {
                  RI.setSituation(II)
                },
                children: WI("open" === II ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, II)))
            })]
          }), !QI.heldRod && (0, zQ.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: WI("skyblockGame:lampLightHoldRod")
          }), (0, zQ.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: QI.charms.map((II => (0, zQ.jsx)(oT, {
              charm: II,
              view: sI,
              controller: RI
            }, II.id)))
          }), (0, zQ.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, zQ.jsx)("h3", {
              children: WI("skyblockGame:lampLightTints")
            })
          }), (0, zQ.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, zQ.jsxs)("li", {
              className: QQ()("SkyblockLampLightTint", "Islands", QI.wearingIslandColours && "Wearing"),
              children: [(0, zQ.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, zQ.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: WI("skyblockGame:lampLightIslandColours")
              }), QI.wearingIslandColours ? (0, zQ.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: WI("skyblockGame:lampLightWearing")
              }) : (0, zQ.jsx)(SQ.g, {
                disabled: !sI.canCommand,
                ariaLabel: WI("skyblockGame:lampLightWearLabel", {
                  tint: WI("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  RI.wearTint(null)
                },
                children: WI("skyblockGame:lampLightWear")
              })]
            }), QI.tints.map((II => (0, zQ.jsx)(PT, {
              tint: II,
              view: sI,
              controller: RI
            }, II.id)))]
          })]
        })]
      })
    }

    function hT(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(EW, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)();
      return sI.releasing ? (0, zQ.jsx)(eQ.d, {
        children: (0, zQ.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            RI.setRelease(!1)
          },
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, zQ.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [WI("skyblockGame:lampLightReleasing"), " \xb7 ", sI.balance]
          }), (0, zQ.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: WI("skyblockGame:lampLightKeepCatches")
          }), null !== sI.gained && (0, zQ.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: sI.gained.text
          }, sI.gained.count)]
        })
      }) : null
    }

    function Ie(II) {
      let {
        island: RI,
        view: sI,
        aim: WI
      } = II;
      const {
        t: QI
      } = (0, AQ.H)(), TI = RI.featuredFish;
      return (0, zQ.jsxs)("li", {
        className: QQ()("SkyblockKeepersChairIsland", `Island-${RI.id}`, RI.favoured && "Aimed", !RI.relit && "Dark"),
        children: [(0, zQ.jsx)("h3", {
          children: RI.name
        }), RI.relit && null !== TI ? (0, zQ.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: QI("skyblockGame:keepersChairTideNotice")
          }), (0, zQ.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, zQ.jsx)(MQ.d, {
              itemName: TI.itemName,
              amount: 0
            })
          }), (0, zQ.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: TI.displayName
          })]
        }) : (0, zQ.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, zQ.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: QI("skyblockGame:keepersChairDark")
          })
        }), RI.relit && (RI.favoured ? (0, zQ.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: QI("skyblockGame:keepersChairAimed")
        }) : (0, zQ.jsx)(SQ.g, {
          className: "SkyblockKeepersChairAim",
          disabled: !sI.canAim,
          ariaLabel: QI("skyblockGame:keepersChairAimLabel", {
            island: RI.name
          }),
          onClick: () => {
            WI(RI.id)
          },
          children: QI("skyblockGame:keepersChairAim")
        }))]
      }, RI.favoured ? sI.aimedCount : 0)
    }

    function Re(II) {
      let {
        controller: RI,
        lampLight: sI
      } = II;
      const WI = (0, cQ.i)(lW, RI.getSnapshot()),
        QI = (0, cQ.i)(EW, sI.getSnapshot()),
        [TI, eI] = (0, pI.useState)("lamp"),
        {
          t: gI
        } = (0, AQ.H)(),
        MI = pQ();
      if (!WI.enabled) return null;
      const OI = "light" === TI && QI.enabled;
      return (0, zQ.jsx)(xQ.c, {
        show: WI.open,
        close: RI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: QQ()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", OI && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: MI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: gI("skyblockGame:keepersChairTitle")
              }), (0, zQ.jsx)("p", {
                children: gI(OI ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              ariaLabel: gI("skyblockGame:keepersChairClose"),
              onClick: RI.dismiss
            })]
          }), QI.enabled && (0, zQ.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((II => (0, zQ.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === II === OI,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === II === OI ? "true" : void 0,
              className: QQ()("SkyblockKeepersChairTab", "light" === II === OI && "Selected"),
              onClick: () => {
                eI(II)
              },
              children: [gI("lamp" === II ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === II && (0, zQ.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: QI.balance
              })]
            }, II)))
          }), OI ? (0, zQ.jsx)(yT, {
            controller: sI
          }) : (0, zQ.jsx)(se, {
            view: WI,
            controller: RI
          })]
        })
      })
    }

    function se(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, AQ.H)();
      return (0, zQ.jsxs)(zQ.Fragment, {
        children: [(0, zQ.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: RI.islands.map((II => (0, zQ.jsx)(Ie, {
            island: II,
            view: RI,
            aim: sI.aim
          }, II.id)))
        }), null !== RI.almanac && (0, zQ.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: WI("skyblockGame:passageTitle")
          }), (0, zQ.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, zQ.jsx)(UT, {
              phase: RI.almanac.phase
            }), RI.almanac.phaseName]
          }), (0, zQ.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, zQ.jsx)(UT, {
              phase: RI.almanac.nextPhase
            }), RI.almanac.next]
          })]
        }), (0, zQ.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: WI("skyblockGame:keepersChairFavour")
          }), RI.aimed && (0, zQ.jsx)(SQ.V, {
            className: "SkyblockKeepersChairRest",
            disabled: !RI.canAim,
            onClick: () => {
              sI.aim(null)
            },
            children: WI("skyblockGame:keepersChairRest")
          })]
        }), null !== RI.status && (0, zQ.jsx)("p", {
          className: QQ()("SkyblockKeepersChairStatus", "refused" === RI.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: RI.status.text
        })]
      })
    }

    function We(II) {
      let {
        controller: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)(), WI = (0, cQ.i)(cW, RI.getSnapshot());
      if (!WI.enabled) return null;
      const QI = WI.freshCount > 0 ? sI("skyblockGame:reachLogOpenNews", {
        count: WI.freshCount
      }) : sI("skyblockGame:reachLogOpen");
      return (0, zQ.jsx)(eQ.d, {
        placement: "statBars",
        children: (0, zQ.jsxs)("button", {
          type: "button",
          className: QQ()("SkyblockReachLogButton", WI.freshCount > 0 && "HasNews", WI.pending && "Pending"),
          "aria-label": QI,
          title: QI,
          onClick: RI.ask,
          children: [WI.news && (0, zQ.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${WI.newsToken}`), (0, zQ.jsx)("span", {
            className: QQ()("SkyblockReachLogIcon", WI.news && "Jump"),
            "aria-hidden": "true",
            children: (0, zQ.jsx)(MQ.d, {
              itemName: JW,
              amount: 0
            })
          }, `icon:${WI.newsToken}`), WI.freshCount > 0 && (0, zQ.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: WI.freshCount
          })]
        })
      })
    }

    function Qe(II) {
      let {
        gift: RI
      } = II;
      return (0, zQ.jsx)("li", {
        className: QQ()("SkyblockRegularsGift", RI.given && "Given"),
        children: RI.text
      })
    }

    function Te(II) {
      let {
        regular: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)();
      return (0, zQ.jsxs)("li", {
        className: QQ()("SkyblockRegularsCard", RI.tagged ? "Tagged" : "Untagged", RI.resting && "Resting"),
        children: [(0, zQ.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: RI.fishName,
            children: (0, zQ.jsx)(MQ.d, {
              itemName: RI.itemName,
              amount: 0
            })
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, zQ.jsx)("h3", {
              children: RI.name
            }), (0, zQ.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: RI.fishName
            })]
          })]
        }), (0, zQ.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: RI.line
        }), (0, zQ.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: RI.size
          }), RI.tagged && (0, zQ.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: RI.resting ? sI("skyblockGame:regularsResting") : RI.meetings
          })]
        }), (0, zQ.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: RI.chance
        }), (0, zQ.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: RI.gifts.map((II => (0, zQ.jsx)(Qe, {
            gift: II
          }, II.text)))
        }), RI.history.length > 0 && (0, zQ.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: RI.history.map(((II, RI) => (0, zQ.jsx)("li", {
            children: II
          }, RI)))
        })]
      })
    }

    function ee(II) {
      let {
        controller: RI,
        island: sI
      } = II;
      const {
        t: WI
      } = (0, AQ.H)(), QI = (0, cQ.i)(mW, RI.getSnapshot()), TI = QI.islands.find((II => II.id === sI));
      if (!QI.enabled || void 0 === TI) return null;
      const eI = WI("skyblockGame:regularsOpen");
      return (0, zQ.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": eI,
        title: eI,
        onClick: () => {
          RI.openIsland(sI)
        },
        children: [(0, zQ.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: WI("skyblockGame:regularsTitle")
        }), TI.regulars.map((II => (0, zQ.jsx)("span", {
          className: QQ()("SkyblockRegularsStripIcon", II.tagged && "Tagged"),
          title: II.name,
          children: (0, zQ.jsx)(MQ.d, {
            itemName: II.itemName,
            amount: 0
          })
        }, II.id)))]
      })
    }

    function ge(II) {
      var RI;
      let {
        controller: sI
      } = II;
      const WI = (0, cQ.i)(mW, sI.getSnapshot()),
        {
          t: QI
        } = (0, AQ.H)(),
        TI = pQ();
      if (!WI.enabled) return null;
      const eI = null !== (RI = WI.islands.find((II => II.id === WI.selected))) && void 0 !== RI ? RI : null;
      return (0, zQ.jsx)(xQ.c, {
        show: WI.open,
        close: sI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: TI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: QI("skyblockGame:regularsTitle")
              }), (0, zQ.jsx)("p", {
                children: QI("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              onClick: sI.dismiss
            })]
          }), (0, zQ.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: WI.islands.map((II => {
              const RI = II.id === WI.selected;
              return (0, zQ.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": RI,
                "data-pad-tab": !0,
                "data-pad-selected": RI ? "true" : void 0,
                className: QQ()("SkyblockReachLogTab", `Island-${II.id}`, RI && "Selected", II.charm.given && "GoldPage"),
                onClick: () => {
                  sI.selectIsland(II.id)
                },
                children: (0, zQ.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: II.name
                })
              }, II.id)
            }))
          }), (0, zQ.jsxs)("div", {
            className: QQ()("SkyblockRegularsPage", null !== eI && `Island-${eI.id}`),
            role: "tabpanel",
            children: [(0, zQ.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: QI("skyblockGame:regularsHow")
            }), null !== eI && (0, zQ.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: eI.regulars.map((II => (0, zQ.jsx)(Te, {
                regular: II
              }, II.id)))
            })]
          }), null !== eI && (0, zQ.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, zQ.jsx)("span", {
              className: QQ()("SkyblockRegularsCharm", eI.charm.given && "Given"),
              children: eI.charm.text
            })
          })]
        })
      })
    }
    const Me = [{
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
      Oe = Array.from({
        length: 6
      }, ((II, RI) => ({
        "--x": `${(88*(.618034*RI%1)).toFixed(1)}%`,
        "--y": `${(10+37*RI%70).toFixed(1)}%`,
        "--size": 7 + RI % 3 * 3 + "rem",
        "--drift-x": 3 * (RI % 3 - 1) + "rem",
        "--drift-y": 2 * (RI % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + RI % 4 * 3 + "s",
        "--delay": 2.5 * -RI + "s"
      }))),
      le = Array.from({
        length: 14
      }, ((II, RI) => ({
        "--left": `${(3+94*((.618034*RI+.3)%1)).toFixed(1)}%`,
        "--size": 4 + RI % 4 * 2 + "px",
        "--sway": RI % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*RI%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*RI%12).toFixed(2)}s`
      }))),
      Ae = (0, pI.memo)((function(II) {
        let {
          island: RI
        } = II;
        return (0, zQ.jsxs)("div", {
          className: QQ()("SkyblockReachLogDepths", null !== RI && `Island-${RI}`),
          "aria-hidden": "true",
          children: [Me.map(((II, RI) => (0, zQ.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: II
          }, `shaft${RI}`))), Oe.map(((II, RI) => (0, zQ.jsx)("span", {
            className: QQ()("SkyblockReachLogMote", RI % 2 === 1 && "Violet"),
            style: II
          }, `mote${RI}`))), le.map(((II, RI) => (0, zQ.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: II
          }, `bubble${RI}`)))]
        })
      })),
      ce = 100;

    function ze(II) {
      let {
        view: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)();
      if (null === RI || 0 === RI.total) return null;
      const WI = ce * RI.aspect,
        QI = sI("skyblockGame:hiddenWatersCount", {
          found: RI.found,
          total: RI.total
        });
      return (0, zQ.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${sI("skyblockGame:hiddenWatersTitle")}: ${QI}`,
        children: [(0, zQ.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${WI}`,
          "aria-hidden": "true",
          children: [RI.islands.map(((II, RI) => (0, zQ.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (II.left + II.width / 2) * ce,
            cy: (II.top + II.height / 2) * WI,
            rx: II.width / 2 * ce,
            ry: II.height / 2 * WI
          }, RI))), RI.pins.map(((II, RI) => (0, zQ.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: II.left * ce,
            cy: II.top * WI,
            r: 13
          }, RI)))]
        }), (0, zQ.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: sI("skyblockGame:hiddenWatersTitle")
          }), (0, zQ.jsx)("span", {
            className: RI.found === RI.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: QI
          })]
        })]
      })
    }

    function Je(II) {
      let {
        view: RI,
        island: sI
      } = II;
      const {
        t: WI
      } = (0, AQ.H)(), QI = null === RI || void 0 === RI ? void 0 : RI.glimpses.get(sI);
      return void 0 === QI || 0 === QI.length ? null : (0, zQ.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, zQ.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: WI("skyblockGame:hiddenWatersGlimpsed")
        }), (0, zQ.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: QI.map((II => (0, zQ.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, zQ.jsx)(MQ.d, {
              itemName: II,
              amount: 0
            })
          }, II)))
        })]
      })
    }
    const qe = ["Bronze", "Silver", "Gold"],
      Xe = [{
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
      we = Xe.slice(0, 2);

    function Ee(II) {
      return II ? Xe : we
    }

    function ke(II) {
      let {
        fish: RI,
        letGoShown: sI
      } = II;
      const {
        t: WI
      } = (0, AQ.H)();
      return (0, zQ.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [qe.map(((II, sI) => {
          const QI = sI < RI.marks;
          return (0, zQ.jsx)("span", {
            className: QQ()("SkyblockReachLogPip", II, QI && "Earned", QI && RI.fresh && sI === RI.marks - 1 && "Newest"),
            title: WI(zW[sI])
          }, II)
        })), (0, zQ.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Ee(sI).map(((II, sI) => (0, zQ.jsx)("span", {
          className: QQ()("SkyblockReachLogRibbon", II.className, !0 === RI.ribbons[sI] && "Earned"),
          title: WI(II.titleKey)
        }, II.className)))]
      })
    }

    function be(II) {
      let {
        letGoShown: RI,
        haloShown: sI
      } = II;
      const {
        t: WI
      } = (0, AQ.H)();
      return (0, zQ.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, zQ.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: WI("skyblockGame:reachLogMarks"),
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), WI("skyblockGame:reachLogLegendMarks")]
        }), Ee(RI).map((II => (0, zQ.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: WI(II.titleKey),
          children: [(0, zQ.jsx)("span", {
            className: QQ()("SkyblockReachLogRibbon", II.className, "Earned")
          }), WI(II.legendKey)]
        }, II.className))), (0, zQ.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: WI("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), WI("skyblockGame:reachLogLegendGlimmer")]
        }), sI && (0, zQ.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: WI("skyblockGame:reachLogHaloTitle"),
          children: [(0, zQ.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), WI("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function xe(II) {
      let {
        returner: RI
      } = II;
      return (0, zQ.jsxs)("div", {
        className: QQ()("SkyblockReachLogReturner", RI.back && "Back"),
        children: [(0, zQ.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, zQ.jsx)(MQ.d, {
            itemName: RI.itemName,
            amount: 0
          })
        }), (0, zQ.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: RI.line
        })]
      })
    }

    function Se(II) {
      let {
        fish: RI,
        letGoShown: sI
      } = II;
      const {
        t: WI
      } = (0, AQ.H)();
      return (0, zQ.jsxs)("li", {
        className: QQ()("SkyblockReachLogCard", RI.caught ? "Caught" : "Unknown", RI.marks >= 3 && "GoldCard", RI.fresh && "Fresh", RI.visitor && "Visitor"),
        children: [RI.visitor && (0, zQ.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: WI("skyblockGame:reachLogVisitor")
        }), RI.fresh && Array.from({
          length: 4
        }, ((II, RI) => (0, zQ.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, RI))), (0, zQ.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [RI.halo && (0, zQ.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: WI("skyblockGame:reachLogHaloTitle")
          }), (0, zQ.jsx)(MQ.d, {
            itemName: RI.itemName,
            amount: 0
          }), RI.glimmer && (0, zQ.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: WI("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, zQ.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: RI.name
        }), (0, zQ.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: RI.chance
        }), (0, zQ.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: RI.best
        }), (0, zQ.jsx)(ke, {
          fish: RI,
          letGoShown: sI
        })]
      })
    }

    function He(II) {
      let {
        page: RI,
        letGoShown: sI,
        hiddenWaters: WI
      } = II;
      const {
        t: QI
      } = (0, AQ.H)();
      return RI.awake ? (0, zQ.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: RI.fish.map((II => (0, zQ.jsx)(Se, {
          fish: II,
          letGoShown: sI
        }, II.itemName)))
      }) : (0, zQ.jsxs)(zQ.Fragment, {
        children: [(0, zQ.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: QI("skyblockGame:reachLogAsleep")
        }), (0, zQ.jsx)(Je, {
          view: WI,
          island: RI.id
        })]
      })
    }

    function pe(II) {
      var RI, sI;
      let {
        controller: WI,
        regulars: QI,
        hiddenWaters: TI
      } = II;
      const eI = (0, cQ.i)(cW, WI.getSnapshot()),
        gI = function(II) {
          return (0, cQ.i)(fW, II.getSnapshot())
        }(TI),
        MI = (0, cQ.i)(mW, QI.getSnapshot()),
        {
          t: OI
        } = (0, AQ.H)(),
        lI = pQ();
      if (!eI.enabled) return null;
      const AI = null !== (RI = eI.pages.find((II => II.id === eI.selected))) && void 0 !== RI ? RI : null;
      return (0, zQ.jsx)(xQ.c, {
        show: eI.open,
        close: WI.dismiss,
        togglePointerLock: !1,
        className: QQ()("SkyblockSkillsOverlay", MI.open && "SkyblockReachLogUnderLedger"),
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: lI,
          onKeyDown: HQ,
          children: [(0, zQ.jsx)(Ae, {
            island: null !== (sI = null === AI || void 0 === AI ? void 0 : AI.id) && void 0 !== sI ? sI : null
          }), (0, zQ.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: OI("skyblockGame:reachLogTitle")
              }), (0, zQ.jsx)("p", {
                children: OI("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, zQ.jsx)(ze, {
              view: gI
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              onClick: WI.dismiss
            })]
          }), (0, zQ.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: eI.pages.map((II => {
              const RI = II.id === eI.selected,
                sI = II.fish.some((II => II.fresh));
              return (0, zQ.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": RI,
                "data-pad-tab": !0,
                "data-pad-selected": RI ? "true" : void 0,
                className: QQ()("SkyblockReachLogTab", `Island-${II.id}`, RI && "Selected", !II.awake && "Asleep", II.gold && "GoldPage", sI && "HasNews"),
                onClick: () => {
                  WI.selectPage(II.id)
                },
                children: [(0, zQ.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: II.name
                }), II.awake && (0, zQ.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: OI("skyblockGame:reachLogCaughtCount", {
                    caught: II.caught,
                    total: II.total
                  })
                })]
              }, II.id)
            }))
          }), (0, zQ.jsxs)("div", {
            className: QQ()("SkyblockReachLogPage", null !== AI && `Island-${AI.id}`),
            role: "tabpanel",
            children: [null !== AI && (0, zQ.jsx)(He, {
              page: AI,
              letGoShown: eI.letGoShown,
              hiddenWaters: gI
            }), !0 === (null === AI || void 0 === AI ? void 0 : AI.awake) && null !== AI.returner && (0, zQ.jsx)(xe, {
              returner: AI.returner
            }), !0 === (null === AI || void 0 === AI ? void 0 : AI.awake) && (0, zQ.jsx)(ee, {
              controller: QI,
              island: AI.id
            })]
          }), (0, zQ.jsx)("footer", {
            className: QQ()("SkyblockReachLogFooter", null !== AI && `Island-${AI.id}`, !0 === (null === AI || void 0 === AI ? void 0 : AI.gold) && "GoldPage"),
            children: !0 === (null === AI || void 0 === AI ? void 0 : AI.gold) ? (0, zQ.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: OI("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, zQ.jsxs)(zQ.Fragment, {
              children: [(0, zQ.jsx)(be, {
                letGoShown: eI.letGoShown,
                haloShown: !0 === (null === AI || void 0 === AI ? void 0 : AI.fish.some((II => II.halo)))
              }), (0, zQ.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: OI("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var ve = sI(6482);

    function Ke(II) {
      let {
        conversation: RI,
        completedLabel: sI
      } = II;
      return (0, zQ.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, zQ.jsxs)("header", {
          children: [(0, zQ.jsx)("h3", {
            children: RI.questName
          }), RI.completed && (0, zQ.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: sI
          })]
        }), RI.lines.map((II => (0, zQ.jsx)(ve.e, {
          display: II.display
        }, II.key)))]
      })
    }

    function re(II) {
      let {
        controller: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)(), WI = (0, cQ.i)(UW, RI.getSnapshot()), QI = pQ();
      if (!WI.enabled) return null;
      const TI = !WI.loading && 0 === WI.conversations.length;
      return (0, zQ.jsx)(xQ.c, {
        show: WI.open,
        close: RI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: QI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: sI("skyblockDialogue:title")
              }), (0, zQ.jsx)("p", {
                children: sI("skyblockDialogue:intro")
              })]
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              onClick: RI.dismiss
            })]
          }), (0, zQ.jsxs)("div", {
            className: QQ()("SkyblockDialogueBody", {
              SingleColumn: null !== WI.questFocus || 0 === WI.characters.length
            }),
            children: [null === WI.questFocus && WI.characters.length > 0 && (0, zQ.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: WI.characters.map((II => (0, zQ.jsx)(SQ.g, {
                className: QQ()("SkyblockDialogueCharacter", {
                  Selected: II.selected
                }),
                onClick: () => {
                  RI.selectCharacter(II.id)
                },
                children: (0, zQ.jsx)(OQ.c, {
                  text: II.styling
                })
              }, II.id)))
            }), (0, zQ.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== WI.questFocus && (0, zQ.jsx)(SQ.g, {
                className: "SkyblockDialogueBack",
                onClick: RI.showCharacters,
                children: sI("skyblockDialogue:allCharacters")
              }), WI.loading && (0, zQ.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: sI("skyblockDialogue:loading")
              }), TI && (0, zQ.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: sI(null === WI.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), WI.conversations.map((II => (0, zQ.jsx)(Ke, {
                conversation: II,
                completedLabel: WI.completedLabel
              }, II.questId)))]
            })]
          })]
        })
      })
    }

    function de(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(oW, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)(),
        QI = pQ();
      return sI.enabled ? (0, zQ.jsx)(xQ.c, {
        show: sI.open,
        close: RI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: QI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: WI("skyblockGame:autographBook")
              }), (0, zQ.jsx)("p", {
                children: WI("skyblockGame:autographBookIntro")
              })]
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              onClick: RI.dismiss
            })]
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, zQ.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, zQ.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, zQ.jsx)("strong", {
                  children: sI.total
                }), (0, zQ.jsx)("span", {
                  children: WI("skyblockGame:autographTotal")
                })]
              }), (0, zQ.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, zQ.jsx)("strong", {
                  children: sI.rankTotal
                }), (0, zQ.jsx)("span", {
                  children: WI("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === sI.entries.length ? (0, zQ.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: WI("skyblockGame:autographBookEmpty")
            }) : (0, zQ.jsx)("ul", {
              className: "SkyblockAutographList",
              children: sI.entries.map((II => (0, zQ.jsxs)("li", {
                className: QQ()("SkyblockAutograph", {
                  Ranked: null !== II.rank
                }),
                style: null === II.rank ? void 0 : {
                  color: II.rank.colour
                },
                children: [null !== II.rank && (0, zQ.jsx)(YQ.b, {
                  className: "SkyblockAutographRankIcon",
                  name: II.rank.icon,
                  kit: (0, YQ.d)(II.rank.icon)
                }), (0, zQ.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, zQ.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: II.name
                  }), (0, zQ.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== II.rank && (0, zQ.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: II.rank.label
                    }), (0, zQ.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: II.signedOn
                    })]
                  })]
                })]
              }, II.key)))
            })]
          })]
        })
      }) : null
    }
    const je = (0, pI.memo)((function(II) {
        let {
          controller: RI
        } = II;
        return (0, zQ.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: RI.display.mountWaypoint,
          children: [(0, zQ.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, zQ.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, zQ.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, zQ.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, zQ.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, zQ.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      ne = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Ze(II) {
      return "next" === II.phase ? "\u2192" : ne[II.kind]
    }
    const Le = (0, pI.memo)((function(II) {
      let {
        controller: RI,
        display: sI
      } = II;
      const WI = (0, cQ.i)(uR, RI.getNotificationSnapshot()),
        [QI, TI] = (0, pI.useState)(!1);
      return (0, cQ.g)("qteStateUpdated", (II => {
        TI(II.isActive)
      })), (0, zQ.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (QI ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [WI && (0, zQ.jsxs)("div", {
          className: `SkyblockQuestNotification ${WI.kind} ${WI.phase}`,
          style: {
            "--quest-notification-duration": `${WI.durationMs}ms`,
            ...WI.accent && {
              "--quest-notification-accent": WI.accent
            }
          },
          children: [(0, zQ.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (WI.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, zQ.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Ze(WI)
            }), WI.iconItem && (0, zQ.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, zQ.jsx)(MQ.d, {
                itemName: WI.iconItem,
                amount: 0
              })
            })]
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, zQ.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: WI.title
            }), (0, zQ.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, zQ.jsx)(iQ.e, {
                text: WI.name
              })
            }), WI.description && (0, zQ.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, zQ.jsx)(iQ.e, {
                text: WI.description
              })
            }), WI.reward && (0, zQ.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, zQ.jsx)(iQ.e, {
                text: WI.reward
              })
            })]
          })]
        }, WI.token), (null === WI || void 0 === WI ? void 0 : WI.waypointNameKey) && (0, zQ.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": WI.waypointNameKey,
          "data-notification-token": WI.token,
          ref: sI.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${WI.token}`)]
      })
    }));

    function Ce(II) {
      const RI = parseInt(II.replace("#", ""), 16);
      return `${RI>>16&255}, ${RI>>8&255}, ${255&RI}`
    }
    const Fe = (0, pI.memo)((function(II) {
      let {
        controller: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)(), WI = (0, cQ.i)(bs, RI.getSnapshot());
      if (!WI) return null;
      const QI = "arrival" === WI.phase;
      return (0, zQ.jsxs)("div", {
        className: QQ()("SkyblockPortalTransit", {
          Departure: !QI,
          Arrival: QI
        }),
        style: {
          "--portal-rgb": Ce(WI.colour),
          "--portal-duration": `${WI.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, zQ.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, zQ.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            RI.finishArrival(WI.token)
          }
        }), (0, zQ.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, zQ.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !QI && (0, zQ.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: sI("skyblockGame:portalTransitHeading")
          }), (0, zQ.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: sI(WI.zoneNameKey)
          })]
        })]
      }, WI.token)
    }));

    function ie() {
      const II = document.querySelector(".SkyblockHudCoins"),
        RI = null === II || void 0 === II ? void 0 : II.getBoundingClientRect();
      return RI && RI.width > 0 ? {
        x: RI.left + Math.min(RI.width, 24) / 2,
        y: RI.top + RI.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function me(II) {
      return {
        x: II.left + II.width / 2,
        y: II.top + II.height / 2
      }
    }

    function Ve() {
      var II;
      const RI = null === (II = document.querySelector(".HotBar")) || void 0 === II ? void 0 : II.getBoundingClientRect();
      return RI && RI.width > 0 ? me(RI) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function De(II) {
      let {
        items: RI,
        origins: sI,
        target: WI
      } = II;
      return (0, zQ.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: RI.map(((II, RI) => {
          const QI = sI[RI];
          return (0, zQ.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${QI.x}px`,
              top: `${QI.y}px`,
              "--item-dx": WI.x - QI.x + "px",
              "--item-dy": WI.y - QI.y + "px",
              "--item-delay": 2e3 + 160 * RI + "ms",
              "--item-flight": "700ms"
            },
            children: (0, zQ.jsx)(MQ.d, {
              itemName: II.dailyRewardItemName,
              amount: 0
            })
          }, II.dailyRewardItemName)
        }))
      })
    }

    function Be(II, RI) {
      const sI = -Math.PI / 2 + 1.25 * (II / (RI - 1) * 2 - 1),
        WI = 70 + II % 3 * 22;
      return {
        x: Math.cos(sI) * WI,
        y: Math.sin(sI) * WI * .7
      }
    }

    function te(II) {
      let {
        origin: RI,
        target: sI,
        count: WI
      } = II;
      const QI = [];
      for (let TI = 0; TI < WI; TI++) {
        const II = Be(TI, WI);
        QI.push((0, zQ.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${RI.x}px`,
            top: `${RI.y}px`,
            "--coin-bx": `${II.x}px`,
            "--coin-by": `${II.y}px`,
            "--coin-dx": sI.x - RI.x + "px",
            "--coin-dy": sI.y - RI.y + "px",
            "--coin-delay": `${Ks(TI,WI)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, zQ.jsx)(MQ.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, TI))
      }
      return (0, zQ.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: QI
      })
    }

    function fe(II) {
      let {
        day: RI
      } = II;
      const sI = vI[RI - 1];
      return (0, zQ.jsxs)(zQ.Fragment, {
        children: [(0, zQ.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, zQ.jsx)(MQ.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, lQ.d)(sI.dailyRewardCoins)]
        }), sI.dailyRewardItems.map((II => (0, zQ.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, zQ.jsx)(MQ.d, {
            itemName: II.dailyRewardItemName,
            amount: 0
          }), "\xd7", II.dailyRewardItemAmount]
        }, II.dailyRewardItemName)))]
      })
    }

    function Ye(II) {
      let {
        day: RI
      } = II;
      const sI = rI(RI);
      return (0, zQ.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: vI.map(((II, WI) => {
          const QI = WI + 1;
          return (0, zQ.jsxs)("li", {
            className: QQ()("SkyblockDailyRewardTile", {
              Claimed: QI < RI && QI !== sI,
              Today: QI === RI,
              Tomorrow: QI === sI,
              Jackpot: QI === KI
            }),
            children: [(0, zQ.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: QI
            }), (0, zQ.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, zQ.jsx)(MQ.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, lQ.d)(II.dailyRewardCoins)]
            }), II.dailyRewardItems.map((II => (0, zQ.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, zQ.jsx)(MQ.d, {
                itemName: II.dailyRewardItemName,
                amount: 0
              }), "\xd7", II.dailyRewardItemAmount]
            }, II.dailyRewardItemName)))]
          }, QI)
        }))
      })
    }

    function Ue(II) {
      let {
        view: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)(), WI = (0, pI.useRef)(null), QI = (0, pI.useRef)(null), [TI, eI] = (0, pI.useState)(null);
      (0, pI.useLayoutEffect)((() => {
        var II;
        const RI = null === (II = WI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
        if (RI) {
          var sI, TI;
          const II = Array.from(null !== (sI = null === (TI = QI.current) || void 0 === TI ? void 0 : TI.children) && void 0 !== sI ? sI : [], (II => me(II.getBoundingClientRect())));
          eI({
            origin: me(RI),
            target: ie(),
            itemOrigins: II,
            itemTarget: Ve()
          })
        }
      }), []);
      const gI = rI(RI.day),
        MI = function(II, RI) {
          const [sI, WI] = (0, pI.useState)((() => (0, ZR.e)() ? II : 0));
          return (0, pI.useEffect)((() => {
            if ((0, ZR.e)()) return;
            const sI = performance.now();
            let QI = 0;
            const TI = eI => {
              const gI = Math.min(Math.max((eI - sI) / RI, 0), 1);
              WI(Math.round(II * (1 - (1 - gI) ** 3))), gI < 1 && (QI = requestAnimationFrame(TI))
            };
            return QI = requestAnimationFrame(TI), () => {
              cancelAnimationFrame(QI)
            }
          }), [II, RI]), sI
        }(RI.coins, 450);
      return (0, zQ.jsxs)("div", {
        className: QQ()("SkyblockDailyReward", {
          Jackpot: RI.day === KI
        }),
        style: {
          "--daily-duration": `${RI.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, zQ.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, zQ.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, zQ.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, zQ.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: sI("skyblockGame:dailyRewardTitle")
            }), (0, zQ.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: sI("skyblockGame:dailyRewardDay", {
                day: String(RI.day)
              })
            })]
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: WI,
            children: [(0, zQ.jsx)(MQ.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, zQ.jsxs)("span", {
              children: ["+", (0, lQ.d)(MI)]
            })]
          }), RI.items.length > 0 && (0, zQ.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: QI,
            children: RI.items.map((II => (0, zQ.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, zQ.jsx)(MQ.d, {
                itemName: II.dailyRewardItemName,
                amount: 0
              }), "\xd7", II.dailyRewardItemAmount]
            }, II.dailyRewardItemName)))
          }), (0, zQ.jsx)(Ye, {
            day: RI.day
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [sI("skyblockGame:dailyRewardComeBack"), (0, zQ.jsx)(fe, {
              day: gI
            })]
          })]
        }), null !== TI && (0, zQ.jsx)(te, {
          origin: TI.origin,
          target: TI.target,
          count: RI.flyingCoins
        }), null !== TI && TI.itemOrigins.length === RI.items.length && (0, zQ.jsx)(De, {
          items: RI.items,
          origins: TI.itemOrigins,
          target: TI.itemTarget
        })]
      })
    }
    const Ge = (0, pI.memo)((function(II) {
        let {
          controller: RI
        } = II;
        const sI = (0, cQ.i)(Hs, RI.getSnapshot());
        return sI ? (0, zQ.jsx)(Ue, {
          view: sI
        }, sI.token) : null
      })),
      ue = "Gold Coin";

    function Ne(II) {
      return 650 + 220 * II
    }

    function ae(II) {
      return {
        "--letter-delay": `${Ne(II)}ms`,
        "--letter-land": `${Ne(II)+300}ms`
      }
    }

    function oe(II) {
      let {
        letterCount: RI
      } = II;
      return (0, zQ.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, zQ.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, zQ.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, zQ.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: RI
        }, ((II, RI) => (0, zQ.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: ae(RI),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, RI)))]
      })
    }

    function Pe(II) {
      var RI, sI, WI;
      let {
        letter: QI,
        index: TI
      } = II;
      const {
        t: eI
      } = (0, AQ.H)(), gI = null !== (RI = null === (sI = QI.items[0]) || void 0 === sI ? void 0 : sI.itemName) && void 0 !== RI ? RI : ue;
      return (0, zQ.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: ae(TI),
        children: [(0, zQ.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, zQ.jsx)(MQ.d, {
            itemName: gI,
            amount: 0
          })
        }), (0, zQ.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: eI(QI.reasonKey, null !== (WI = QI.reasonParams) && void 0 !== WI ? WI : void 0)
        }), (0, zQ.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [QI.coins > 0 && (0, zQ.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, zQ.jsx)(MQ.d, {
              itemName: ue,
              amount: 0
            }), "+", (0, lQ.d)(QI.coins)]
          }), QI.items.map(((II, RI) => (0, zQ.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, zQ.jsx)(MQ.d, {
              itemName: II.itemName,
              amount: 0
            }), II.label, " \xd7", II.amount]
          }, RI)))]
        })]
      })
    }

    function ye(II) {
      let {
        view: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)();
      return (0, zQ.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${RI.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Ne(RI.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, zQ.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, zQ.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, zQ.jsx)(oe, {
              letterCount: RI.letters.length
            }), (0, zQ.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: sI("skyblockGame:mailboxTitle")
            })]
          }), (0, zQ.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: RI.letters.map(((II, RI) => (0, zQ.jsx)(Pe, {
              letter: II,
              index: RI
            }, RI)))
          }), RI.more > 0 && (0, zQ.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: sI("skyblockGame:mailboxMore", {
              count: String(RI.more)
            })
          })]
        })
      })
    }
    const he = (0, pI.memo)((function(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(ds, RI.getSnapshot());
      return sI ? (0, zQ.jsx)(ye, {
        view: sI
      }, sI.token) : null
    }));

    function Ig(II) {
      let {
        controller: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)(), WI = (0, cQ.i)(bW, RI.getSnapshot());
      if (null === WI) return null;
      const QI = WI.fullSet ? "empty" === WI.fuelState ? {
        text: sI("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: sI("skyblockGame:magmawardHudFullSet", {
          worn: String(WI.wornCount)
        }),
        tone: "partial"
      };
      return (0, zQ.jsx)(eQ.d, {
        placement: "statBars",
        children: (0, zQ.jsxs)("div", {
          className: QQ()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${WI.fuelState}`, {
            "SkyblockMagmawardHud-partial": !WI.fullSet,
            "SkyblockMagmawardHud-armed": WI.fullSet && "empty" !== WI.fuelState
          }),
          children: [null !== WI.flare && (0, zQ.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${WI.flare}`
          }, `flare:${WI.flareToken}`), (0, zQ.jsx)("div", {
            className: QQ()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: WI.setLit
            }),
            children: WI.pieces.map(((II, RI) => (0, zQ.jsx)("div", {
              className: QQ()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: II.worn,
                SkyblockMagmawardPieceJustWorn: II.justWorn
              }),
              children: (0, zQ.jsx)(MQ.d, {
                itemName: II.itemName,
                amount: 0
              })
            }, `${RI}:${II.wornToken}`)))
          }, `pieces:${WI.setLitToken}`), (0, zQ.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, zQ.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, zQ.jsxs)("div", {
              className: QQ()("SkyblockMagmawardFuelCounter", WI.pulse && `SkyblockMagmawardFuelCounter-${WI.pulse}`),
              children: [(0, zQ.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, zQ.jsx)(MQ.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, zQ.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: WI.fuel
              })]
            }, `counter:${WI.pulseToken}`), "burn" === WI.pulse && (0, zQ.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${WI.pulseToken}`)]
          }), QI && (0, zQ.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${QI.tone} SmallTextBold`,
            children: QI.text
          })]
        })
      })
    }

    function Rg(II) {
      let {
        controller: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, AQ.H)(), QI = (0, cQ.i)(SW, RI.getSnapshot());
      return null === QI ? null : (0, zQ.jsx)(eQ.d, {
        placement: "statBars",
        children: (0, zQ.jsxs)("div", {
          className: QQ()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: QI.inRange
          }),
          style: {
            "--glowtide-colour": QI.colour
          },
          "aria-label": sI("skyblockGame:glowtideChipLabel"),
          children: [(0, zQ.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), QI.inRange ? (0, zQ.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: sI("skyblockGame:glowtideChipInRange")
          }, `call:${QI.inRangeToken}`) : (0, zQ.jsxs)(zQ.Fragment, {
            children: [(0, zQ.jsx)("div", {
              ref: RI.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, zQ.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: sI("skyblockGame:waypointDistance", {
                distance: xI(QI.distance, WI.code)
              })
            })]
          })]
        })
      })
    }

    function sg(II) {
      let {
        controller: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)(), WI = (0, cQ.i)(pW, RI.getSnapshot());
      return null === WI ? null : (0, zQ.jsx)(eQ.d, {
        placement: "statBars",
        children: (0, zQ.jsxs)("div", {
          className: QQ()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: WI.full
          }),
          "aria-label": sI("skyblockGame:glowMeterLabel", {
            fill: String(WI.fill),
            capacity: String(WI.capacity)
          }),
          children: [WI.burst && (0, zQ.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${WI.burstToken}`), (0, zQ.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, zQ.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${WI.ratio})`
              }
            }), WI.gained && (0, zQ.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${WI.gainToken}`), WI.full && Array.from({
              length: 5
            }, ((II, RI) => (0, zQ.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, RI)))]
          }), WI.full && WI.rares.map((II => (0, zQ.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, zQ.jsx)(MQ.d, {
              itemName: II,
              amount: 0
            })
          }, II))), WI.ready && (0, zQ.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, zQ.jsx)("span", {
              children: sI("skyblockGame:glowMeterReady")
            })
          }, `ready:${WI.fullToken}`)]
        })
      })
    }

    function Wg(II) {
      let {
        controller: RI
      } = II;
      const {
        t: sI
      } = (0, AQ.H)(), WI = (0, cQ.i)(KW, RI.getSnapshot());
      if (null === WI) return null;
      const QI = "waiting" === WI.phase,
        TI = {
          animationDuration: `${WI.waitMs}ms`,
          animationDelay: -WI.elapsedMs + "ms"
        },
        eI = QI ? void 0 : {
          animationDuration: `${WI.waitMs}ms`
        };
      return (0, zQ.jsxs)("div", {
        className: QI ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [QI && (0, zQ.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((II, RI) => (0, zQ.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, RI))), (0, zQ.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: TI
          }), (0, zQ.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, zQ.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, zQ.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: TI
            })]
          }), (0, zQ.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, zQ.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: eI,
          children: sI(WI.line)
        }, WI.lineIndex)]
      }, WI.token)
    }

    function Qg(II) {
      let {
        chart: RI,
        showHere: sI,
        className: WI
      } = II;
      return (0, zQ.jsx)("div", {
        className: QQ()("SkyblockTideChartGrid", WI, null !== RI.pictureName && "Complete"),
        "aria-hidden": "true",
        children: RI.cells.map(((II, WI) => {
          const QI = 0 !== (RI.pulseCells & 1 << WI),
            TI = RI.castCell === WI;
          return (0, zQ.jsx)("span", {
            className: QQ()("SkyblockTideChartCell", `Cell-${II}`, QI && "Pulse", TI && "Cast", sI && RI.hereCell === WI && "Here")
          }, `${WI}:${QI?`p${RI.pulseToken}`:""}:${TI?`c${RI.castToken}`:""}`)
        }))
      })
    }

    function Tg(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(dW, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)(),
        QI = sI.chip;
      if (!sI.enabled || null === QI) return null;
      const TI = WI("skyblockGame:tideChartsChipLabel", {
        island: QI.islandName,
        lit: String(QI.lit),
        ink: String(QI.ink)
      });
      return (0, zQ.jsx)(eQ.d, {
        placement: "statBars",
        children: (0, zQ.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: QQ()("SkyblockTideChartsChip", sI.open && "Open", null !== QI.pictureName && "Complete"),
          "aria-label": TI,
          title: TI,
          onMouseDown: II => {
            II.preventDefault()
          },
          onClick: RI.toggle,
          children: [(0, zQ.jsx)(Qg, {
            chart: QI,
            showHere: !1,
            className: "Mini"
          }), (0, zQ.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [QI.lit, "/", QI.ink]
          })]
        })
      })
    }

    function eg(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, cQ.i)(dW, RI.getSnapshot()),
        {
          t: WI
        } = (0, AQ.H)(),
        QI = pQ(),
        TI = sI.card;
      return sI.enabled && null !== TI ? (0, zQ.jsx)(xQ.c, {
        show: sI.open,
        close: RI.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, zQ.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: QI,
          onKeyDown: HQ,
          children: [(0, zQ.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, zQ.jsxs)("div", {
              children: [(0, zQ.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: WI("skyblockGame:tideChartsTitle")
              }), (0, zQ.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: WI("skyblockGame:tideChartsIntro")
              })]
            }), (0, zQ.jsx)(SQ.o, {
              padIgnore: !0,
              ariaLabel: WI("skyblockGame:tideChartsClose"),
              onClick: RI.dismiss
            })]
          }), sI.tabs.length > 1 && (0, zQ.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": WI("skyblockGame:tideChartsIslands"),
            children: sI.tabs.map((II => (0, zQ.jsx)("button", {
              type: "button",
              className: QQ()("SkyblockTideChartsTab", II.selected && "Selected"),
              "aria-pressed": II.selected,
              onClick: () => {
                RI.qz(II.island)
              },
              children: II.name
            }, II.island)))
          }), (0, zQ.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, zQ.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": TI.gridLabel,
              children: (0, zQ.jsx)(Qg, {
                chart: TI,
                showHere: !0,
                className: "Large"
              })
            }), (0, zQ.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, zQ.jsx)("h3", {
                children: TI.islandName
              }), (0, zQ.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: TI.litText
              }), null === TI.pictureName ? (0, zQ.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: WI("skyblockGame:tideChartsPictureHidden")
              }) : (0, zQ.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: WI("skyblockGame:tideChartsPictureRevealed", {
                  picture: TI.pictureName
                })
              }, TI.pictureName), (0, zQ.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, zQ.jsxs)("li", {
                  children: [(0, zQ.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), WI("skyblockGame:tideChartsLegendLit")]
                }), (0, zQ.jsxs)("li", {
                  children: [(0, zQ.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), WI("skyblockGame:tideChartsLegendClear")]
                }), null !== TI.hereCell && (0, zQ.jsxs)("li", {
                  children: [(0, zQ.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), WI("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, zQ.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, zQ.jsx)("span", {
                  children: sI.turnsText
                }), (0, zQ.jsx)("span", {
                  children: sI.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function gg(II) {
      var RI;
      let {
        controller: sI
      } = II;
      const {
        selectedLanguage: WI
      } = (0, AQ.H)(), QI = WI.code;
      (0, pI.useEffect)((() => {
        sI.setTranslator(((II, RI) => (0, AQ.B)(QI, II, RI)), QI, ((II, RI) => (0, AQ.v)(QI, II, RI)))
      }), [sI, QI]);
      const TI = (0, cQ.i)(lI, sI.map.getSnapshot()),
        {
          openInGameMenuName: eI
        } = (0, TQ.n)(["openInGameMenuName"]);
      return (0, zQ.jsxs)(zQ.Fragment, {
        children: [(0, zQ.jsx)(Le, {
          controller: sI.quests,
          display: sI.navigation.display
        }), TI.enabled && !eI && (0, zQ.jsx)(LQ, {
          controller: sI.navigation
        }), (0, zQ.jsx)(JQ, {
          controller: sI,
          minimap: TI.enabled && (null === (RI = TI.presentation) || void 0 === RI ? void 0 : RI.minimap) && (0, zQ.jsx)(ZQ, {
            view: TI.presentation.minimap,
            navigation: sI.navigation,
            controller: sI.map
          }),
          children: (0, zQ.jsx)(fQ, {
            controller: sI.quests,
            surface: "hud"
          })
        }), (0, zQ.jsx)(je, {
          controller: sI.navigation
        }), (0, zQ.jsx)(Fe, {
          controller: sI.portalTransit
        }), (0, zQ.jsx)(Ge, {
          controller: sI.dailyReward
        }), (0, zQ.jsx)(he, {
          controller: sI.mailbox
        }), (0, zQ.jsx)(Ig, {
          controller: sI.magmaward
        }), (0, zQ.jsx)(Rg, {
          controller: sI.glowtide
        }), (0, zQ.jsx)(GT, {
          controller: sI.passage
        }), (0, zQ.jsx)(Tg, {
          controller: sI.tideCharts
        }), (0, zQ.jsx)(sg, {
          controller: sI.glowMeter
        }), (0, zQ.jsx)(We, {
          controller: sI.reachLog
        }), (0, zQ.jsx)(Wg, {
          controller: sI.hushWait
        }), (0, zQ.jsx)(hT, {
          controller: sI.lampLight
        }), (0, zQ.jsx)(CQ, {
          controller: sI.skills,
          surface: "hud"
        })]
      })
    }

    function Mg(II) {
      let {
        controller: RI
      } = II;
      return (0, zQ.jsxs)(zQ.Fragment, {
        children: [(0, zQ.jsx)(nQ, {
          controller: RI.map,
          navigation: RI.navigation
        }), (0, zQ.jsx)(CQ, {
          controller: RI.skills,
          surface: "menu"
        }), (0, zQ.jsx)(fQ, {
          controller: RI.quests,
          surface: "menu"
        }), (0, zQ.jsx)(ST, {
          controller: RI.dungeons
        }), (0, zQ.jsx)(vT, {
          controller: RI.collections
        }), (0, zQ.jsx)(dT, {
          controller: RI.questGraph
        }), (0, zQ.jsx)(CT, {
          controller: RI.forge
        }), (0, zQ.jsx)(YT, {
          controller: RI.smuggler
        }), (0, zQ.jsx)(Re, {
          controller: RI.keepersChair,
          lampLight: RI.lampLight
        }), (0, zQ.jsx)(pe, {
          controller: RI.reachLog,
          regulars: RI.regulars,
          hiddenWaters: RI.hiddenWaters
        }), (0, zQ.jsx)(ge, {
          controller: RI.regulars
        }), (0, zQ.jsx)(NT, {
          controller: RI.passage
        }), (0, zQ.jsx)(eg, {
          controller: RI.tideCharts
        }), (0, zQ.jsx)(re, {
          controller: RI.dialogue
        }), (0, zQ.jsx)(de, {
          controller: RI.autographs
        })]
      })
    }
    var Og = sI(39444);
    const lg = Vs + Gs;

    function Ag(II, RI) {
      const sI = [{
        sound: "rpgKnifeSlice1",
        beat: Vs,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Vs,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Vs,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Vs,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Vs,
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
        qz: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: lg + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        qz: !0,
        beat: lg + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: lg + 60,
        lead: 180,
        volume: .5 + .06 * II,
        rate: .82 + .07 * II
      }];
      return II >= 4 && sI.push({
        sound: "exp_levelup",
        beat: lg + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), RI && sI.push({
        sound: "trumpetFlare",
        beat: lg + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), sI.push({
        sound: "harp_pling",
        beat: Ds,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), sI
    }
    class cg {
      constructor(II) {
        this.deps = II, this.pending = new Map, this.localHook = null
      }
      hookWaiting(II, RI) {
        this.pending.delete(II);
        const sI = this.deps.now();
        if (null === RI) {
          var WI;
          if ((null === (WI = this.localHook) || void 0 === WI ? void 0 : WI.hookId) === II) {
            const II = sI >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(II)
          }
          return
        }
        const QI = sI + RI;
        this.settle(II, QI) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(II, {
          untilMs: sI + 1e3,
          biteAtMs: QI
        }))
      }
      getLocalHook() {
        var II, RI;
        return null !== (II = null === (RI = this.localHook) || void 0 === RI ? void 0 : RI.hookId) && void 0 !== II ? II : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const II = this.deps.now();
        for (const [RI, {
            untilMs: sI,
            biteAtMs: WI
          }] of this.pending)(this.settle(RI, WI) || II > sI) && this.pending.delete(RI)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(II, RI) {
        const sI = this.deps.getLineOwner(II);
        if (null === sI) return !1;
        if (!this.deps.isLocalPlayer(sI)) return !0;
        if (this.localHook = {
            hookId: II,
            biteAtMs: RI
          }, !this.deps.isHushWaiting()) {
          const [RI, sI] = this.deps.getHookPosition(II);
          this.deps.onCastLanded(RI, sI)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var zg = sI(3432);
    const Jg = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      qg = {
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
    class Xg {
      constructor(II) {
        this.deps = II, this.tell = null
      }
      receiveTell(II) {
        let {
          biteTellTier: RI
        } = II;
        this.tell = {
          tier: RI,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(II) {
        const RI = this.tell;
        if (this.tell = null, !II) return;
        const sI = null !== RI && this.deps.now() - RI.atMs <= 3e3 ? RI.tier : 0;
        this.deps.vibrate(Jg[sI])
      }
      burstAtHook() {
        const II = this.tell,
          RI = this.deps.getLocalHookPosition();
        null === II || II.burst || null === RI || (II.burst = !0, this.deps.playParticles(function(II, RI) {
          let [sI, WI, QI] = RI;
          const {
            count: TI,
            rise: eI,
            colour: gI
          } = qg[II], [MI, OI, lI] = gI;
          return {
            texture: "glint",
            pos1: [sI - .3, WI, QI - .3],
            pos2: [sI + .3, WI + .2, QI + .3],
            dir1: [-.6, eI, -.6],
            dir2: [.6, 1.4 * eI, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: TI,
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
              minColor: [MI, OI, lI, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [MI, OI, lI, 0],
              maxColor: [MI, OI, lI, 0]
            }],
            blendMode: zg.i.Add,
            hideDist: 48
          }
        }(II.tier, RI)))
      }
    }
    var wg = sI(1525),
      Eg = sI(2456),
      kg = sI(43),
      bg = sI(41876),
      xg = sI(237);
    const Sg = xg.i.gw * xg.i.playerEyeToHeightRatio;
    class Hg {
      constructor(II) {
        this.host = II, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      rA(II) {
        this.lava = II, this.nextUpdateAt = 0
      }
      nA() {
        var II;
        const RI = this.host.now();
        if (RI < this.nextUpdateAt) return;
        this.nextUpdateAt = RI + 250;
        const sI = this.host.playerPosition(),
          WI = sI && this.findNearest([sI[0], sI[1] + Sg, sI[2]]);
        if (!WI || WI.distance >= 40) return void this.stop();
        const QI = .5 * Math.min(1, (40 - WI.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(QI) : this.loop = this.host.play("lavaFlow", QI, WI.position, 40 + Sg, 9, !0), null === (II = this.loop) || void 0 === II || II.setPosition(WI.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var II;
        null === (II = this.loop) || void 0 === II || II.stop(), this.loop = null
      }
      findNearest(II) {
        let RI = -1,
          sI = 1 / 0;
        for (let WI = 0; WI < this.lava.length; WI += 3) {
          const QI = this.lava[WI] - II[0],
            TI = this.lava[WI + 1] - II[1],
            eI = this.lava[WI + 2] - II[2],
            gI = QI * QI + TI * TI + eI * eI;
          gI < sI && (sI = gI, RI = WI)
        }
        return RI < 0 ? null : {
          position: [this.lava[RI], this.lava[RI + 1], this.lava[RI + 2]],
          distance: Math.sqrt(sI)
        }
      }
    }
    var pg = sI(2571),
      vg = sI(41882);
    const Kg = {
      "Grey Portal": "Gray"
    };
    for (const Cg of cI.fd) Kg[`${Cg} Portal`] = Cg;
    const rg = Object.keys(Kg),
      dg = Object.fromEntries(rg.map((II => [II, (0, cI.ab)(cI.L[`${(0,cI.Pe)(Kg[II])}Team`])])));
    Object.fromEntries(rg.map((II => [II, cI.L[`${(0,cI.Pe)(Kg[II])}UiText`]])));
    class jg {
      constructor(II, RI) {
        this.presentation = II, this.portal = RI, this.unlocked = void 0
      }
      rA(II) {
        const RI = !1 === this.unlocked && II;
        this.unlocked = II, this.nA();
        const {
          min: sI,
          max: WI,
          unlockedBlock: QI
        } = this.portal;
        if (RI && this.presentation.hasChunk(...sI)) {
          const [II, RI, TI] = dg[QI];
          this.presentation.playParticles({
            pos1: [...sI],
            pos2: WI.map((II => II + 1)),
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
              minColor: [II, RI, TI, 1],
              maxColor: [Math.min(255, II + 55), Math.min(255, RI + 55), Math.min(255, TI + 90), 1]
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
      nA() {
        var II;
        const RI = this.unlocked ? this.portal.unlockedBlock : null !== (II = this.portal.lockedBlock) && void 0 !== II ? II : "Light Gray Portal",
          {
            min: sI,
            max: WI
          } = this.portal;
        for (let QI = sI[0]; QI <= WI[0]; QI++)
          for (let II = sI[1]; II <= WI[1]; II++)
            for (let TI = sI[2]; TI <= WI[2]; TI++) this.presentation.hasChunk(QI, II, TI) && this.presentation.Wk(QI, II, TI) !== RI && this.presentation.BX(QI, II, TI, RI)
      }
    }
    var ng = sI(41766);
    sI(41753);
    const Zg = {
        farming_1: {
          raises: II => "NPC" === II.type && "chef" === II.variation,
          rise: .4
        },
        fishing_1: {
          raises: II => "Draugr Warper" === II.type,
          rise: .4
        }
      },
      Lg = (II, RI, sI, WI) => {
        let {
          localPlayerId: TI
        } = WI;
        const eI = new sQ({
          translate: (II, RI) => (0, AQ.B)(wg.e.get().getCurrentLanguageCode(), II, RI),
          translateWithIcons: (II, RI) => (0, AQ.v)(wg.e.get().getCurrentLanguageCode(), II, RI),
          setMenuOpen: II => {
            II ? (0, GI.B)() : (0, GI.n)()
          },
          dismissMenu: GI.p,
          publishSkills: II => {
            uI.m.QA(tR, II, !0)
          },
          publishQuests: II => {
            uI.m.QA(GR, II, !0)
          },
          publishQuestNotification: II => {
            uI.m.QA(uR, II, !0)
          },
          publishDungeons: II => {
            uI.m.QA(oR, II, !0)
          },
          publishCollections: II => {
            uI.m.QA(Es, II, !0)
          },
          publishMap: II => {
            uI.m.QA(lI, II, !0)
          },
          publishHud: II => {
            uI.m.QA(hW, II, !0)
          },
          publishPortalTransit: II => {
            uI.m.QA(bs, II, !0)
          },
          isLoadingScreenUp: () => TQ.b.get("loadingOverlayVisible"),
          publishDailyReward: II => {
            uI.m.QA(Hs, II, !0)
          },
          publishMailbox: II => {
            uI.m.QA(ds, II, !0)
          },
          publishQuestGraph: II => {
            uI.m.QA(Zs, II, !0)
          },
          publishForge: II => {
            uI.m.QA(hs, II, !0)
          },
          publishSmuggler: II => {
            uI.m.QA(sW, II, !0)
          },
          publishKeepersChair: II => {
            uI.m.QA(lW, II, !0)
          },
          publishReachLog: II => {
            uI.m.QA(cW, II, !0)
          },
          publishLampLight: II => {
            uI.m.QA(EW, II, !0)
          },
          publishMagmaward: II => {
            uI.m.QA(bW, II, !0)
          },
          publishGlowtide: II => {
            uI.m.QA(SW, II, !0)
          },
          publishGlowMeter: II => {
            uI.m.QA(pW, II, !0)
          },
          publishHushWait: II => {
            uI.m.QA(KW, II, !0)
          },
          publishPassage: II => {
            uI.m.QA(TW, II, !0)
          },
          publishTideCharts: II => {
            uI.m.QA(dW, II, !0)
          },
          publishRegulars: II => {
            uI.m.QA(mW, II, !0)
          },
          publishHiddenWaters: II => {
            uI.m.QA(fW, II, !0)
          },
          publishDialogue: II => {
            uI.m.QA(UW, II, !0)
          },
          publishAutographs: II => {
            uI.m.QA(oW, II, !0)
          },
          onDailyRewardStarted: II => {
            nI.playSound(TI, II.day === KI ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (II, RI) => {
            nI.playSound(TI, "exp_collect", .35, 1 + .6 * II / (RI - 1)), uI.m.QA(ps, II === RI - 1)
          },
          onDailyRewardItemLanded: II => {
            nI.playSound(TI, "pickUp", .6, 1 + .15 * II)
          },
          onMailboxStarted: () => {
            nI.playSound(TI, "rpgMetalClick", .6, 1), nI.playSound(TI, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            nI.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: kg.n,
          requestTracking: II => {
            nI.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: II
            })
          },
          requestDungeonEnter: (II, RI) => {
            nI.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: II,
              dungeonEnterDifficulty: RI
            })
          },
          requestQuestJump: II => {
            nI.sendMessageToServer(LI, {
              devQuestsAction: "jump",
              devQuestsQuestId: II
            })
          },
          requestQuestArrive: (II, RI) => {
            nI.sendMessageToServer(LI, {
              devQuestsAction: "arrive",
              devQuestsQuestId: II,
              devQuestsCompletes: RI
            })
          },
          requestForge: II => {
            let {
              blade: RI,
              guard: sI,
              handle: WI
            } = II;
            nI.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: RI,
              forgeGuard: sI,
              forgeHandle: WI
            })
          },
          requestDialogue: () => {
            nI.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (II, RI) => {
            nI.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: II,
              smugglerSlot: RI
            })
          },
          requestKeepersChairAim: II => {
            nI.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: II
            })
          },
          requestReachLogOpen: () => {
            nI.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: II => {
            nI.sendMessageToServer("skyblockLampLightCommand", II)
          },
          requestTravel: II => {
            nI.sendMessageToServer("skyblockMapTravel", II)
          }
        });
        let gI, MI, OI, AI, zI, JI, kI, bI, xI, SI, vI, rI, jI, nI, ZI = null;
        const CI = Zg[null !== sI && void 0 !== sI ? sI : ""],
          VI = (II, RI) => {
            null !== CI && void 0 !== CI && CI.raises(RI) && nI.setNametagOffset(II, CI.rise)
          },
          tI = new Xg({
            getLocalHookPosition: () => {
              const II = fI.getLocalHook();
              return null !== II && nI.checkValid(II) ? nI.Fk(II) : null
            },
            playParticles: II => {
              nI.playParticleEffect(II)
            },
            vibrate: II => {
              NI.d.play("fishBite", II)
            },
            now: () => performance.now()
          }),
          fI = new cg({
            getLineOwner: II => nI.checkValid(II) ? nI.getLineOwner(II) : null,
            isLocalPlayer: II => nI.isLocalPlayer(II),
            getHookPosition: II => {
              const [RI, , sI] = nI.Fk(II);
              return [RI, sI]
            },
            isHushWaiting: () => {
              var II;
              return "waiting" === (null === (II = eI.hushWait.getSnapshot()) || void 0 === II ? void 0 : II.phase)
            },
            onCastLanded: (II, RI) => {
              eI.tideCharts.castLanded(II, RI)
            },
            onLocalHookSettled: () => {
              tI.onLocalHookSettled()
            },
            onLocalWaitEnded: II => {
              tI.onLocalWaitEnded(II)
            },
            now: () => performance.now()
          }),
          aI = new Hg({
            now: () => performance.now(),
            playerPosition: () => nI.checkValid(TI) ? nI.Fk(TI) : null,
            play: (II, RI, sI, WI, QI, eI) => nI.playSound(TI, II, RI, 1, {
              Ie: sI,
              maxHearDist: WI,
              refDistance: QI
            }, eI)
          }),
          oI = new Map;
        let PI;
        return {
          onCreate: II => {
            nI = II, ZI = new vg.SkyblockEntityFacing(II, CI ? VI : null), eI.portalTransit.resumeArrival(null !== sI && void 0 !== sI ? sI : null), (null !== sI && void 0 !== sI ? sI : QI) === QI && (PI = uI.m.subscribe("toggleMenu", (II => {
              "inventory|Workbench" === II && "cross_to_hub" === eI.quests.getTrackedQuestId() && nI.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [WI, QI] of Object.entries(null !== (RI = FI[null !== sI && void 0 !== sI ? sI : ""]) && void 0 !== RI ? RI : {})) {
              var RI;
              oI.set(WI, new jg({
                hasChunk: (RI, sI, WI) => II.isBlockInLoadedChunk(RI, sI, WI),
                Wk: (RI, sI, WI) => II.blockIdToBlockName(II.getBlockId(RI, sI, WI)),
                BX: (RI, sI, WI, QI) => {
                  II.BX(RI, sI, WI, QI)
                },
                playParticles: RI => {
                  II.playParticleEffect(RI)
                }
              }, QI))
            }
            jI = (0, pg.h)((II => (0, vR.i)(II) ? (0, vR.e)(II) : null)), eI.resolveItemName = (RI, sI) => {
              const WI = II.getItemStat(TI, RI, "displayName");
              return WI && "object" === typeof WI && "translationKey" in WI ? sI(WI.translationKey, (0, AQ.t)(WI.params, Eg.e.shown)) : "string" === typeof WI ? sI(WI) : RI
            }, eI.quests.notifications.onShown = II => {
              "quest" === II ? nI.playSound(TI, "magicAccent1", 1, 1) : "skillLevel" === II ? nI.playSound(TI, "magicAccent1", 1, .6) : "landmark" === II ? nI.playSound(TI, "trumpetFlare", 1, .6) : "npcNote" === II ? nI.playSound(TI, "magicAccent2", .8, 1.1) : "started" === II ? nI.playSound(TI, (0, Og.i)("bigDrumSwish"), 1, 1) : nI.playSound(TI, (0, Og.i)("rpgHandleSmallLeather"), 1, 1)
            }, eI.forge.onPartSelected = () => {
              nI.playSound(TI, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, eI.forge.onOpened = () => {
              ! function(II) {
                II.preloadSounds(Ag(4, !0).map((II => II.sound)))
              }(II)
            }, eI.forge.onForgeStarted = (RI, sI, WI) => function(II, RI, sI, WI, QI) {
              const TI = [],
                eI = [],
                gI = sI => {
                  const WI = II.playSound(RI, sI.qz ? (0, Og.i)(sI.sound) : sI.sound, sI.volume, sI.rate);
                  WI && (eI.push(WI), void 0 !== sI.cutAfter && TI.push(setTimeout((() => {
                    WI.fade(WI.getVolume(), 0, 300)
                  }), sI.cutAfter)))
                };
              for (const MI of Ag(sI, WI)) QI ? TI.push(setTimeout((() => {
                gI(MI)
              }), Math.max(0, MI.beat - MI.lead / MI.rate))) : MI.beat !== Vs && "magicAccent2" !== MI.sound && "trumpetFlare" !== MI.sound || gI(MI);
              return () => {
                for (const II of TI) clearTimeout(II);
                for (const II of eI) II.fade(II.getVolume(), 0, 120)
              }
            }(II, TI, RI, sI, WI), eI.smuggler.onBought = () => {
              (0, bg.b)(nI, TI)
            }, eI.compass.register(new qI(eI.map, !0)), eI.compass.register(new qI(eI.map, !1)), eI.compass.register(new wI(eI.map)), eI.compass.register(new EI((() => eI.quests.getSnapshot().compassTarget)));
            for (const sI of ["enemy", "npc"]) eI.compass.register(new XI(eI.map, sI, (RI => II.checkValid(RI) ? II.Fk(RI) : void 0), (RI => II.isAlive(RI))))
          },
          onAfterRender: (II, RI) => {
            const sI = nI.checkValid(TI) ? nI.Fk(TI) : null;
            eI.navigation.afterRender(sI, performance.now(), RI), eI.glowtide.afterRender(sI, RI.cameraHeading), eI.tideCharts.afterRender(sI), fI.afterRender()
          },
          onClose: () => {
            var II, RI, sI, WI, QI, TI, lI, cI, JI, qI, XI, wI, EI, HI, pI;
            PI && uI.m.unsubscribe(PI), null === (II = jI) || void 0 === II || II(), aI.dispose(), null === (RI = ZI) || void 0 === RI || RI.dispose(), fI.dispose(), eI.dispose(), null === (sI = gI) || void 0 === sI || sI(), null === (WI = MI) || void 0 === WI || WI(), null === (QI = OI) || void 0 === QI || QI(), null === (TI = AI) || void 0 === TI || TI(), null === (lI = zI) || void 0 === lI || lI(), null === (cI = kI) || void 0 === cI || cI(), null === (JI = undefined) || void 0 === JI || JI(), null === (qI = bI) || void 0 === qI || qI(), null === (XI = xI) || void 0 === XI || XI(), null === (wI = SI) || void 0 === wI || wI(), null === (EI = vI) || void 0 === EI || EI(), null === (HI = undefined) || void 0 === HI || HI(), null === (pI = rI) || void 0 === pI || pI()
          },
          onPlayerChangeBlock: (II, RI, WI, QI, gI, MI) => {
            if (II === TI && "Air" === MI) {
              const II = nI.getClientOption(TI, "creative");
              eI.skills.predictBlock([RI, WI, QI], gI, II);
              const MI = function(II, RI) {
                  if ("hub" === RI || "farming_1" === RI || "mining_1" === RI) return !DI.has(II) || "hub" !== RI && "mining_1" !== RI ? Object.hasOwn(mI, II) ? mI[II] : void 0 : iI
                }(gI, sI),
                OI = ("hub" === sI || "mining_1" === sI) && (cI.Rd.some((II => II === gI)) || Object.hasOwn(BI, gI) || "mining_1" === sI && "Block of Coal" === gI);
              II || void 0 === MI && !OI || nI.BX(RI, WI, QI, null !== MI && void 0 !== MI ? MI : iI)
            }
          },
          onPlayerAttackEntity: (II, RI) => {
            if (II !== TI || "Player" !== nI.getEntityType(RI)) return;
            const [sI, WI, QI] = nI.Fk(RI);
            nI.burstParticlePreset("critical", [sI, WI + 1, QI], 10)
          },
          onChangeBlockFail: II => {
            for (const {
                wW: RI
              }
              of II) eI.skills.rejectBlock(RI)
          },
          onReceivedMessageFromServer: (II, RI) => {
            if ("skyblockGatedPortal" === II) {
              var sI;
              const [II, WI] = RI;
              return void(null === (sI = oI.get(II)) || void 0 === sI || sI.rA(WI))
            }
            if ("skyblockDailyReward" === II) return void eI.dailyReward.rA(RI);
            if ("skyblockMailbox" === II) return void eI.mailbox.rA(RI);
            if ("skyblockPortalTransit" === II) return void eI.portalTransit.rA(RI);
            if ("skyblockLava" === II) return void aI.rA(RI);
            if ("skyblockForge" === II) return void eI.forge.rA(RI);
            if ("skyblockMagmaward" === II) return void eI.magmaward.rA(RI);
            if ("skyblockGlowtide" === II) return void eI.glowtide.rA(RI);
            if ("skyblockGlowMeter" === II) return void eI.glowMeter.rA(RI);
            if ("skyblockHushWait" === II) return void eI.hushWait.rA(RI);
            if ("skyblockPassage" === II) {
              const II = RI;
              return eI.passage.rA(II), eI.reachLog.receivePassagePhase(II.passagePhase), SI ??= (0, HI.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: eI.passage.show
              }), void eI.keepersChair.receivePassage({
                keepersChairPassagePhase: II.passagePhase,
                keepersChairPassageNextPhase: II.passageNextPhase,
                keepersChairPassageTurnsInMs: II.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === II) {
              const II = RI;
              return eI.tideCharts.rA(II), void(II.tideCharts.length > 0 && (vI ??= (0, HI.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: eI.tideCharts.show
              })))
            }
            if (II === YI.u) {
              var WI;
              const {
                hookId: II,
                waiting: sI
              } = RI;
              return void fI.hookWaiting(II, null !== (WI = null === sI || void 0 === sI ? void 0 : sI.remainingMs) && void 0 !== WI ? WI : null)
            }
            if ("skyblockBiteTell" === II) return void tI.receiveTell(RI);
            if ("skyblockSmuggler" === II) return void eI.smuggler.rA(RI);
            if ("skyblockKeepersChair" === II) return eI.keepersChair.rA(RI), void eI.lampLight.setAtChair(eI.keepersChair.isAtChair());
            if ("skyblockLampLight" === II) {
              const II = RI;
              var QI;
              if (eI.lampLight.rA(II), II.lampLightReleasing) xI ??= (0, HI.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  eI.lampLight.setRelease(!1)
                }
              });
              else null === (QI = xI) || void 0 === QI || QI(), xI = void 0;
              return
            }
            if ("skyblockRegulars" === II) return void eI.regulars.rA(RI);
            if ("skyblockHiddenWaters" === II) return void eI.hiddenWaters.rA(RI);
            if ("skyblockReachLog" === II) return eI.reachLog.rA(RI), void(bI ??= (0, HI.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: JW
              },
              onClick: eI.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === II) {
              for (const [II, sI, WI, QI] of RI) nI.BX(II, sI, WI, QI);
              return
            }
            if ("skyblockHud" === II) eI.receiveHud(RI);
            else if ("skyblockMap" === II) eI.map.rA(RI);
            else if (II === UI.c) eI.skills.rA(RI);
            else if (II === dI && "dialogue" === RI.kind) eI.dialogue.rA(RI);
            else if (II === dI) eI.quests.rA(RI);
            else if ("skyblockDungeons" === II) eI.dungeons.rA(RI);
            else if ("sbCollections" === II) eI.collections.rA(RI);
            else if ("skyblockQuestGraph" === II) eI.questGraph.rA(RI);
            else {
              if ("skyblockAutographs" !== II) return;
              eI.autographs.rA(RI)
            }
            if (!MI && eI.map.getSnapshot().enabled) {
              const II = (0, HI.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: eI.map.show
                }),
                RI = (0, GI.J)(eI.map.show);
              MI = () => {
                II(), RI()
              }
            }!OI && eI.skills.getSnapshot().enabled && (OI = (0, HI.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: eI.skills.show
            })), !kI && eI.collections.getSnapshot().enabled && (kI = (0, HI.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: eI.collections.show
            })), !AI && eI.quests.getSnapshot().enabled && (AI = (0, HI.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: eI.quests.show
            })), !rI && eI.autographs.getSnapshot().enabled && (rI = (0, HI.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: eI.autographs.show
            }));
            const TI = eI.dungeons.getSnapshot().enabled;
            var lI;
            (OI || AI || TI) && JI !== TI && (JI = TI, null === (lI = zI) || void 0 === lI || lI(), zI = (0, HI.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: ng
              },
              disabled: !TI,
              panel: !0,
              onClick: eI.dungeons.show
            }));
            gI || (gI = (0, GI.N)((0, pI.createElement)(gg, {
              controller: eI
            }), {
              content: (0, pI.createElement)(Mg, {
                controller: eI
              }),
              onClose: eI.close
            }))
          },
          nA: () => {
            var II;
            for (const RI of oI.values()) RI.nA();
            aI.nA(), null === (II = ZI) || void 0 === II || II.nA(), eI.skills.nA(), eI.quests.nA(), eI.dailyReward.nA(), eI.mailbox.nA(), eI.map.nA()
          }
        }
      }
  },
  41733: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      f: () => QI
    });
    var WI = sI(421);
    const QI = (0, WI.Sb)([0, 0, -1]),
      TI = [{
        name: "S",
        bearing: (0, WI.Sb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, WI.Sb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: QI
      }, {
        name: "W",
        bearing: (0, WI.Sb)([1, 0, 0])
      }]
  },
  41725: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      d: () => TI
    });
    var WI = sI(41733);

    function QI(II, RI, sI) {
      return [100 * (sI.mapMaxX - II) / (sI.mapMaxX - sI.mapMinX), 100 * (RI - sI.mapMinZ) / (sI.mapMaxZ - sI.mapMinZ)]
    }

    function TI(II, RI, sI, TI) {
      const [eI, gI] = QI(II, RI, TI), MI = WI.f - sI;
      return {
        rotation: MI,
        transform: `rotate(${MI}rad) translate(-${eI}%, -${gI}%)`
      }
    }
  },
  39339: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => WI
    });
    const WI = "skyblockSkills",
      QI = "skills_test_gym"
  },
  41782: (II, RI, sI) => {
    II.exports = sI.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41786: (II, RI, sI) => {
    II.exports = sI.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41788: (II, RI, sI) => {
    II.exports = sI.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41797: (II, RI, sI) => {
    II.exports = sI.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41805: (II, RI, sI) => {
    II.exports = sI.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41808: (II, RI, sI) => {
    II.exports = sI.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41810: (II, RI, sI) => {
    II.exports = sI.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41818: (II, RI, sI) => {
    II.exports = sI.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41820: (II, RI, sI) => {
    II.exports = sI.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41825: (II, RI, sI) => {
    II.exports = sI.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41832: (II, RI, sI) => {
    II.exports = sI.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41838: (II, RI, sI) => {
    II.exports = sI.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41847: (II, RI, sI) => {
    II.exports = sI.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41855: (II, RI, sI) => {
    II.exports = sI.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);