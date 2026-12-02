export const id = 273;
export const ids = [64, 273];
export const modules = {
  41525: (UU, oU, yU) => {
    var qU = {
      "./combat_1.png": 41532,
      "./dungeon_crumbling_crypt.png": 41538,
      "./dungeon_frozen_hollow.png": 41544,
      "./dungeon_wildwood_grove.png": 41553,
      "./dungeons.png": 41560,
      "./farming_1.png": 41569,
      "./fishing_1.png": 41575,
      "./hub.png": 41582,
      "./island.png": 41591,
      "./mining_1.png": 41594,
      "./mining_1_bridge.png": 41598,
      "./mining_1_gallery.png": 41607,
      "./mining_1_hollow.png": 41613,
      "./mining_1_village.png": 41616
    };

    function RU(UU) {
      var oU = DU(UU);
      return yU(oU)
    }

    function DU(UU) {
      if (!yU.o(qU, UU)) {
        var oU = new Error("Cannot find module '" + UU + "'");
        throw oU.code = "MODULE_NOT_FOUND", oU
      }
      return qU[UU]
    }
    RU.keys = function() {
      return Object.keys(qU)
    }, RU.resolve = DU, UU.exports = RU, RU.id = 41525
  },
  41635: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => RU,
      h: () => DU
    });
    const qU = new WeakMap;

    function RU(UU, oU) {
      return qU.set(UU, oU), UU
    }

    function DU(UU) {
      var oU;
      return null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : null
    }
  },
  41478: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => qU
    });
    class qU {
      constructor(UU, oU, yU) {
        this.MT = UU, this.beforeOpen = oU, this.afterClose = yU, this.open = !1, this.Np = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Np && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(UU) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(UU)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Np = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Np || (this.snapshot = this.buildSnapshot(), this.MT(this.snapshot))
      }
    }
  },
  41654: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      SkyblockEntityFacing: () => kU,
      needsSkyblockEntityFacing: () => VU
    });
    var qU = yU(730),
      RU = yU(3363),
      DU = yU(41656);

    function VU(UU, oU) {
      if (UU.metaInfo === qU.c || "Iron Guardian" === UU.type || "Gold Guardian" === UU.type) return !0;
      if ("Pig" === UU.type) return "sitting" === UU.pose;
      if ("Person" !== UU.meshKind || void 0 === UU.meshOpts) return !1;
      let yU = null === oU || void 0 === oU ? void 0 : oU.get(UU.meshOpts);
      if (void 0 === yU) {
        var DU, VU;
        const qU = (0, RU.j)(UU);
        yU = !1, "pig_napoleon" === (null === qU || void 0 === qU || null === (DU = qU.opts.textures) || void 0 === DU ? void 0 : DU.head) ? yU = !0 : "npc_pig_head" === (null === qU || void 0 === qU || null === (VU = qU.opts.textures) || void 0 === VU ? void 0 : VU.head) && (yU = "sitting" === qU.opts.pose || "sitting"), oU && (oU.size >= 256 && oU.clear(), oU.set(UU.meshOpts, yU))
      }
      return "sitting" === yU ? "sitting" === UU.pose : yU
    }(0, DU.f)("skyblock", ((UU, oU) => {
      oU.setFacingTolerance(VU(UU) ? 0 : null)
    }));
    class kU {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = UU, this.alsoVisit = oU, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = UU => {
          var oU;
          const yU = this.api.getEntityInfo(UU);
          yU && (VU(yU, this.meshFacingCache) && (this.api.setFacingTolerance(UU, 0), this.nextFacing.add(UU)), null === (oU = this.alsoVisit) || void 0 === oU || oU.call(this, UU, yU))
        }
      }
      NT() {
        const {
          api: UU
        } = this, oU = this.nextFacing;
        UU.forEachEntity(this.visit);
        for (const yU of this.facing) oU.has(yU) || UU.setFacingTolerance(yU, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = oU
      }
      dispose() {
        for (const UU of this.facing) this.api.setFacingTolerance(UU, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41459: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => xk
    });
    var qU = yU(41408);
    const RU = "island";
    var DU = yU(41463);

    function VU(UU, oU, yU) {
      const qU = "local" === oU,
        VU = UU.background,
        MU = oU => VU ? (0, DU.e)(oU[0] - UU.mapOrigin[0], oU[2] - UU.mapOrigin[2], VU.bounds) : [50, 50],
        ZU = (UU.insideDungeon ? [] : UU.landmarks).map((UU => {
          var oU, qU;
          return {
            id: UU.id,
            name: yU(UU.visited && UU.nameKey ? null !== (oU = UU.mapLabelKey) && void 0 !== oU ? oU : UU.nameKey : "skyblockGame:mapUnknown"),
            icon: UU.visited && null !== (qU = UU.icon) && void 0 !== qU ? qU : "unknown",
            visited: UU.visited,
            current: !1,
            position: MU(UU.position),
            travelKind: "landmark",
            travelId: UU.id
          }
        })),
        nU = UU.zones.map((oU => {
          var qU;
          return {
            id: oU.id,
            name: yU(oU.visited && oU.nameKey ? oU.nameKey : "skyblockGame:mapUnknown"),
            icon: oU.visited && null !== (qU = oU.icon) && void 0 !== qU ? qU : "unknown",
            visited: oU.visited,
            current: oU.id === UU.zoneId,
            position: oU.position,
            thumbnail: oU.visited ? oU.id : void 0,
            travelKind: "zone",
            travelId: oU.id
          }
        })),
        TU = UU.insideDungeon || !VU ? [] : UU.portals.map((UU => {
          var oU;
          return {
            id: UU.id,
            name: yU(null !== (oU = UU.nameKey) && void 0 !== oU ? oU : "skyblockGame:mapUnknown"),
            icon: UU.visited ? "dungeons" === UU.destination ? "portal_orange" : "portal" : "unknown",
            visited: UU.visited,
            current: !1,
            position: MU(UU.position),
            colour: UU.colour,
            travelKind: "zone",
            travelId: UU.destination
          }
        })),
        hU = qU ? ZU : nU,
        PU = hU.filter((UU => UU.visited)).length,
        pU = VU ? (VU.bounds.mapMaxX - VU.bounds.mapMinX) / (VU.bounds.mapMaxZ - VU.bounds.mapMinZ) : 2,
        mU = VU ? JSON.stringify([VU.bounds, UU.mapOrigin]) : "";
      return {
        local: qU,
        points: hU,
        portals: qU ? TU : [],
        progress: hU.length ? yU("skyblockGame:mapDiscovered", {
          current: String(PU),
          total: String(hU.length)
        }) : null,
        percent: hU.length ? 100 * PU / hU.length : 0,
        canTravel: [...hU, ...qU ? TU : []].some((UU => UU.visited && !UU.current)),
        noLandmarks: qU && !UU.insideDungeon && 0 === ZU.length,
        background: VU ? {
          imageKey: VU.imageKey,
          fallbackImageKey: UU.zoneId,
          geometryKey: mU,
          label: yU(VU.labelKey),
          colour: VU.backgroundColour,
          ratio: pU
        } : null,
        connections: kU(UU.zones),
        minimap: VU ? {
          imageKey: VU.imageKey,
          fallbackImageKey: UU.zoneId,
          geometryKey: mU,
          label: yU(VU.labelKey),
          colour: VU.backgroundColour,
          caption: yU(UU.zoneId === RU ? "skyblockGame:zoneIsland" : VU.labelKey),
          width: (VU.bounds.mapMaxX - VU.bounds.mapMinX) / VU.minimapSpan * 100 + "%",
          height: (VU.bounds.mapMaxZ - VU.bounds.mapMinZ) / VU.minimapSpan * 100 + "%",
          markers: [...ZU, ...TU]
        } : null
      }
    }

    function kU(UU) {
      const oU = new Set;
      return UU.flatMap((yU => yU.connections.flatMap((qU => {
        const RU = UU.find((UU => UU.id === qU)),
          DU = [yU.id, qU].sort().join("|");
        return !RU || oU.has(DU) ? [] : (oU.add(DU), [{
          id: `${yU.id}-${qU}`,
          start: yU.position,
          end: RU.position,
          explored: yU.visited && RU.visited
        }])
      }))))
    }
    var MU = yU(41478);
    class ZU extends MU.d {}
    const nU = "skyblockMapView";
    class TU extends ZU {
      constructor(UU, oU, yU) {
        let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(UU, RU, DU), this.requestTravel = oU, this.translate = yU, this.now = VU, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = UU => {
          this.tab = UU, this.feedbackKey = "", this.emit()
        }, this.travel = (UU, oU) => {
          if (!this.map || this.pending || this.Np) return;
          const yU = ("zone" === UU ? this.map.zones : this.map.landmarks).find((UU => UU.id === oU));
          if (yU) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in yU && !yU.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (yU.visited)
              if ("zone" === UU && oU === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const yU = ++this.nextRequestId;
                this.pending = {
                  requestId: yU,
                  expiresAt: this.now() + qU.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: UU,
                  mapTravelTargetId: oU,
                  mapTravelRequestId: yU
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
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      HT(UU) {
        var oU;
        if (!this.Np)
          if ("entities" !== UU.kind)
            if ("open" !== UU.kind) {
              var yU, qU;
              if ("snapshot" === UU.kind)(null === (yU = UU.snapshot) || void 0 === yU ? void 0 : yU.zoneId) !== (null === (qU = this.map) || void 0 === qU ? void 0 : qU.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = UU.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === UU.kind) {
                var RU;
                UU.requestId === (null === (RU = this.pending) || void 0 === RU ? void 0 : RU.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (UU.requestId === (null === (oU = this.pending) || void 0 === oU ? void 0 : oU.requestId)) {
                var DU;
                this.pending = null, this.feedbackKey = null !== (DU = UU.errorKey) && void 0 !== DU ? DU : "", null === UU.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = UU.entities
      }
      NT() {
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
          presentation: this.map ? VU(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var hU = yU(411);
    const PU = 67.5 * Math.PI / 180;

    function pU(UU, oU) {
      const yU = Math.abs(UU);
      if (yU > PU || oU.trackHalfWidth <= 0) return null;
      const qU = oU.trackHalfWidth,
        RU = oU.screenHalfWidth / (oU.tanHalfFovX * Math.max(.5, Math.cos(oU.pitch))),
        DU = Math.min(Math.atan(.6 * qU / RU), .75 * PU),
        VU = RU * Math.tan(DU);
      let kU;
      if (yU <= DU) kU = RU * Math.tan(yU);
      else {
        const UU = PU - DU,
          oU = Math.max(0, RU * UU / (Math.cos(DU) ** 2 * (qU - VU)) - 1),
          MU = (yU - DU) / UU;
        kU = VU + (qU - VU) * (1 + oU) * MU / (1 + oU * MU)
      }
      return 50 + Math.sign(UU) * kU * 50 / qU
    }
    class mU {
      constructor(UU, oU) {
        this.map = UU, this.visited = oU, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = oU ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const UU = this.map.getSnapshot().map;
        return !UU || UU.insideDungeon ? [] : UU.landmarks.filter((UU => UU.visited === this.visited)).map((UU => {
          var oU, yU;
          return {
            id: `landmark:${UU.id}`,
            position: UU.position,
            icon: null !== (oU = UU.icon) && void 0 !== oU ? oU : "unknown",
            nameKey: null !== (yU = UU.nameKey) && void 0 !== yU ? yU : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class CU {
      constructor(UU, oU, yU, qU) {
        this.map = UU, this.kind = oU, this.position = yU, this.alive = qU, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = oU, this.range = "enemy" === oU ? 48 : 64, this.limit = 12
      }
      SF(UU) {
        if ("enemy" !== this.kind || this.alive(UU.dU)) return this.position(UU.dU)
      }
      getPoints() {
        const UU = [];
        for (const qU of this.map.getEntities()) {
          if (qU.kind !== this.kind || "enemy" === this.kind && !this.alive(qU.compassEntityId)) continue;
          const RU = this.position(qU.compassEntityId);
          var oU, yU;
          if (RU) UU.push({
            id: `${this.kind}:${qU.compassEntityId}`,
            dU: qU.compassEntityId,
            kind: this.kind,
            icon: null !== (oU = qU.icon) && void 0 !== oU ? oU : qU.npcSkin ? `npc_${qU.npcSkin}` : this.kind,
            displayName: qU.displayName,
            position: RU,
            nameKey: null !== (yU = qU.nameKey) && void 0 !== yU ? yU : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return UU
      }
    }
    class wU {
      constructor(UU) {
        this.map = UU, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const UU = this.map.getSnapshot().map;
        return !UU || UU.insideDungeon ? [] : UU.portals.map((UU => {
          var oU;
          return {
            id: "portal:" + UU.id,
            kind: "portal",
            position: UU.position,
            nameKey: null !== (oU = UU.nameKey) && void 0 !== oU ? oU : "skyblockGame:compassUnvisitedZone",
            icon: UU.visited ? "dungeons" === UU.destination ? "portal_orange" : "portal" : "unknown",
            colour: UU.colour
          }
        }))
      }
    }
    class KU {
      constructor(UU) {
        this.target = UU, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const UU = this.target();
        return UU ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: UU.position,
          nameKey: UU.nameKey
        }] : []
      }
    }

    function FU(UU, oU, yU) {
      let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.position;
      const RU = qU[0] - oU[0],
        DU = qU[2] - oU[2];
      return {
        ...UU,
        position: qU,
        offset: hU.d.computeShortestRotation(yU, (0, hU._b)([RU, 0, DU])),
        distance: Math.hypot(RU, qU[1] - oU[1], DU)
      }
    }
    let eU;

    function lU(UU, oU) {
      var yU;
      return (null === (yU = eU) || void 0 === yU ? void 0 : yU.locale) !== oU && (eU = {
        locale: oU,
        near: new Intl.NumberFormat(oU, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(oU, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (UU < 10 ? eU.near : eU.far).format(UU)
    }
    class sU {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(UU) {
        return this.providers.set(UU.id, UU), this.refreshAt = 0, () => {
          this.providers.get(UU.id) === UU && (this.providers.delete(UU.id), this.refreshAt = 0)
        }
      }
      frame(UU, oU, yU) {
        if (yU >= this.refreshAt) {
          this.refreshAt = yU + 200, this.candidates = [];
          for (const oU of this.providers.values()) {
            if (!oU.enabled) continue;
            const yU = oU.getPoints().map((oU => {
              const yU = oU.position;
              return {
                point: oU,
                distance: Math.hypot(yU[0] - UU[0], yU[1] - UU[1], yU[2] - UU[2])
              }
            })).filter((UU => UU.distance <= oU.range)).sort(((UU, oU) => UU.distance - oU.distance)).slice(0, oU.limit);
            for (const {
                point: UU
              }
              of yU) this.candidates.push({
              provider: oU,
              point: UU
            })
          }
        }
        const qU = [];
        for (const {
            point: RU,
            provider: DU
          }
          of this.candidates) {
          if (!DU.enabled) continue;
          const yU = DU.SF ? DU.SF(RU) : RU.position;
          if (yU) {
            const DU = FU(RU, UU, oU, yU);
            Math.abs(DU.offset) <= PU && qU.push(DU)
          }
        }
        return qU
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var rU = yU(3799),
      aU = yU(68);
    const OU = [{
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
      JU = OU.length;

    function GU(UU) {
      return UU >= JU ? 1 : UU + 1
    }
    const YU = "skyblockQuests",
      QU = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      AU = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function HU(UU) {
      let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const yU = Math.max(0, Math.floor(UU)),
        qU = Math.floor(yU % 1e3 / 100),
        RU = Math.floor(yU / 1e3),
        DU = RU % 60,
        VU = Math.floor(RU / 60),
        kU = VU % 60,
        MU = Math.floor(VU / 60),
        ZU = UU => UU < 10 ? `0${UU}` : String(UU),
        nU = oU ? `.${qU}` : "";
      return MU > 0 ? `${MU}:${ZU(kU)}:${ZU(DU)}${nU}` : `${kU}:${ZU(DU)}${nU}`
    }
    const bU = "skyblockDevQuests",
      xU = "none",
      NU = {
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
      zU = "Compressed Messy Stone",
      vU = {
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
      tU = ["Stone", "Diorite", "Andesite", "Granite"],
      gU = new Set(tU),
      LU = (Object.keys(vU), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const IU = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function BU(UU, oU) {
      const yU = Math.floor(5 * UU / (2 * oU + 1));
      return Math.min(4, Math.max(0, yU))
    }
    var jU = yU(1493);
    var SU = yU(39076);
    var dU = yU(3796),
      uU = yU(28),
      XU = yU(10639);
    const EU = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      WU = 1e3;

    function cU(UU) {
      return Math.max(0, UU)
    }

    function iU(UU) {
      return 1 + .01 * cU(UU)
    }

    function fU(UU) {
      return 1 + .005 * cU(UU)
    }

    function Uo(UU) {
      return 1 + .005 * cU(UU)
    }

    function oo(UU) {
      return .01 * cU(UU)
    }

    function yo(UU) {
      return 150 / (150 + cU(UU))
    }

    function qo(UU) {
      return 1 + .002 * cU(UU)
    }

    function Ro(UU) {
      return Math.round(10 * UU) / 10
    }

    function Do(UU, oU) {
      switch (UU) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Ro(100 * (fU(oU) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Ro(100 * (iU(oU) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Ro(100 * (Uo(oU) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Ro(100 * oo(oU))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Ro(100 * (1 - yo(oU)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Ro(100 * (qo(oU) - 1))
          }
      }
    }

    function Vo(UU) {
      return "farming" === UU ? 200 : 100
    }

    function ko(UU, oU) {
      if (!Number.isSafeInteger(UU) || UU < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const yU = Vo(oU),
        qU = UU => function(UU, oU) {
          return Vo(UU) * oU * (oU + 1) / 2
        }(oU, UU);
      let RU = Math.min(WU, Math.floor((Math.sqrt(8 * UU / yU + 1) - 1) / 2));
      return RU < WU && qU(RU + 1) <= UU ? RU++ : qU(RU) > UU && RU--, {
        totalXp: UU,
        level: RU,
        xpIntoLevel: UU - qU(RU),
        xpForNextLevel: RU === WU ? null : yU * (RU + 1)
      }
    }
    const Mo = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Zo(UU) {
      return Mo.has(UU)
    }
    const no = new Set(hU.Lb);

    function To(UU) {
      return no.has(UU)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const ho = {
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
      Po = {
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
      po = {
        ...Po,
        ...Object.fromEntries(Object.entries(LU).map((UU => {
          let [oU, yU] = UU;
          return [oU, 9 * Po[yU]]
        })))
      },
      mo = {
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
      Co = {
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
    const wo = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Ko = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Fo(UU) {
      return `rgb(${Ko[UU].join(", ")})`
    }

    function eo(UU, oU, yU) {
      if (!yU) return UU(oU);
      const qU = {};
      for (const [RU, DU] of Object.entries(yU)) qU[RU] = "string" === typeof DU ? DU : UU(DU.translationKey);
      return UU(oU, qU)
    }
    class so {
      constructor(UU, oU) {
        this.now = UU, this.getJournal = oU, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.AZ = !1, this.onShown = () => {}
      }
      enqueue(UU) {
        const oU = ro(UU);
        if (oU) this.pending.push(UU);
        else {
          const oU = this.pending.findIndex(ro);
          this.pending.splice(-1 === oU ? this.pending.length : oU, 0, UU)
        }
        return (null === this.current || null !== this.followUp && !oU) && (this.advance(), !0)
      }
      setHeld(UU) {
        return this.AZ = UU, !UU && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      NT() {
        const UU = this.getJournal(),
          oU = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === oU ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === oU || void 0 === oU ? void 0 : oU.kind) && UU && UU.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === oU || void 0 === oU ? void 0 : oU.kind)) {
          const UU = this.findFollowUp(this.current);
          if ("step" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || UU.questId !== oU.questId || UU.step.id !== oU.step.id) return this.showFollowUp(UU, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(UU, oU, yU) {
        var qU, RU, DU, VU;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, UU, yU);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, UU);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, UU, oU);
        const {
          questCompletionKind: kU,
          questCompletionNameKey: MU
        } = this.current, ZU = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, nU = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, TU = "step" === (null === (qU = this.followUp) || void 0 === qU ? void 0 : qU.kind) ? this.followUp : null, hU = "explore" === (null === (RU = this.followUp) || void 0 === RU ? void 0 : RU.kind);
        let PU;
        return PU = hU ? UU("skyblockGame:questExploreTitle") : null !== TU ? "quest" === kU ? UU("skyblockGame:questNextQuestTitle", {
          quest: UU(TU.questNameKey)
        }) : UU("skyblockGame:questNextStepTitle") : UU("started" === kU ? "skyblockGame:questStartedTitle" : "quest" === kU ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? kU : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: PU,
          name: hU ? oU("skyblockGame:questExploreName") : null !== TU ? eo(oU, TU.step.nameKey, TU.step.nameParams) : eo(oU, MU, ZU),
          description: hU ? oU("skyblockGame:questExploreDescription") : null === TU ? null : eo(oU, TU.step.descriptionKey, TU.step.descriptionParams),
          reward: null === this.followUp && nU > 0 ? oU("skyblockGame:questCoinRewardSuffix", {
            amount: nU.toLocaleString(yU)
          }) : null,
          iconItem: null !== (DU = null === TU || void 0 === TU ? void 0 : TU.step.questIconItem) && void 0 !== DU ? DU : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== TU && (null === (VU = this.getJournal()) || void 0 === VU ? void 0 : VU.trackedQuestId) === TU.questId ? TU.step.nameKey : null
        }
      }
      getSkillLevelView(UU, oU, yU) {
        let {
          skill: qU,
          beforeLevel: RU,
          level: DU
        } = UU;
        const VU = Do(qU, RU),
          kU = Do(qU, DU);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: oU(`skyblockGame:${qU}`),
          name: oU("skyblockGame:skillLevelUp", {
            to: DU.toLocaleString(yU)
          }),
          description: VU.percent === kU.percent ? null : oU(`${kU.translationKey}Change`, {
            before: VU.percent.toLocaleString(yU),
            after: kU.percent.toLocaleString(yU)
          }),
          reward: null,
          iconItem: wo[qU],
          accent: Fo(qU),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(UU, oU) {
        let {
          landmarkNameKey: yU
        } = UU;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: oU("skyblockGame:landmarkDiscovered"),
          name: oU(yU),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(UU, oU, yU) {
        let {
          titleKey: qU,
          textKey: RU,
          params: DU = {},
          nameKeys: VU = {},
          iconItem: kU = null
        } = UU;
        const MU = {
          ...DU
        };
        for (const [ZU, nU] of Object.entries(VU)) MU[ZU] = oU(nU);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: oU(qU),
          name: yU(RU, MU),
          description: null,
          reward: null,
          iconItem: kU,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var UU;
        if (null !== this.followUp) return 5600;
        switch (null === (UU = this.current) || void 0 === UU ? void 0 : UU.questCompletionKind) {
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
      showFollowUp(UU, oU) {
        null === UU || this.AZ ? this.advance() : (this.followUp = UU, this.token++, this.shownAt = this.now(), this.expiresAt = null !== oU && void 0 !== oU ? oU : this.shownAt + this.durationMs())
      }
      findFollowUp(UU) {
        var oU;
        const yU = this.getJournal();
        if (!yU || this.hasPendingQuestPopup() || ro(UU)) return null;
        const qU = "started" === UU.questCompletionKind ? yU.active.some((oU => oU.id === UU.questCompletionQuestId)) : "quest" === UU.questCompletionKind ? yU.completed.some((oU => oU.id === UU.questCompletionQuestId)) : [...yU.active, ...yU.completed].some((oU => oU.id === UU.questCompletionQuestId && oU.subquests.some((oU => oU.id === UU.questCompletionStepId && "completed" === oU.status))));
        if (!qU) return null;
        if ("quest" === UU.questCompletionKind && 0 === yU.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const RU = yU.active.find((UU => UU.id === yU.trackedQuestId)),
          DU = null !== (oU = null === RU || void 0 === RU ? void 0 : RU.subquests.find((UU => "ready" === UU.status))) && void 0 !== oU ? oU : null === RU || void 0 === RU ? void 0 : RU.subquests.find((UU => "active" === UU.status));
        return DU ? {
          kind: "step",
          questId: RU.id,
          questNameKey: RU.nameKey,
          step: DU
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((UU => !ro(UU)))
      }
      advance() {
        var UU;
        this.current = this.AZ ? null : null !== (UU = this.pending.shift()) && void 0 !== UU ? UU : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function ro(UU) {
      return ao(UU.questCompletionKind)
    }

    function ao(UU) {
      return "skillLevel" === UU || "landmark" === UU || "npcNote" === UU
    }
    var Oo = yU(41480),
      Jo = yU(41483),
      Go = yU(41445),
      Yo = yU(3374);
    const Qo = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Ao(UU) {
      const oU = new Yo.k(UU);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Qo.map((UU => {
          let {
            lobes: yU,
            amount: qU
          } = UU;
          return {
            lobes: yU[Math.floor(oU.next() * yU.length)],
            amount: qU[0] + oU.next() * (qU[1] - qU[0]),
            phase: 2 * oU.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Ho(UU) {
      let {
        radius: oU,
        squareness: yU,
        wobbles: qU,
        samples: RU
      } = UU;
      const DU = [];
      for (let VU = 0; VU < RU; VU++) {
        const UU = 2 * Math.PI * VU / RU,
          kU = Math.cos(UU),
          MU = Math.sin(UU),
          ZU = oU * (Math.abs(kU) ** yU + Math.abs(MU) ** yU) ** (-1 / yU) * qU.reduce(((oU, yU) => {
            let {
              lobes: qU,
              amount: RU,
              phase: DU
            } = yU;
            return oU + RU * Math.sin(qU * UU + DU)
          }), 1);
        DU.push(`${(50+ZU*kU).toFixed(2)} ${(50+ZU*MU).toFixed(2)}`)
      }
      return `M${DU.join("L")}Z`
    }
    var bo = yU(4935);
    const xo = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class No {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Np = !1, this.mountCompass = UU => {
          var oU;
          if (null === (oU = this.stopLayout) || void 0 === oU || oU.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !UU || this.Np) return;
          const yU = UU.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: UU,
            track: yU,
            label: UU.querySelector(".SkyblockCompassLabel")
          }, yU.replaceChildren();
          for (let RU = 0; RU < 4; RU++) {
            const UU = document.createElement("span");
            UU.className = "SkyblockCompassCardinal", yU.appendChild(UU), this.cardinals.push(UU)
          }
          const qU = (0, Go.b)(xo, [UU], this.layout);
          this.stopLayout = () => {
            qU(), yU.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = UU => {
          this.terrain = this.Np ? null : UU, this.render(this.frame)
        }, this.mountMinimapSearchArea = UU => {
          this.mountSearchArea("minimap", UU)
        }, this.mountMapSearchArea = UU => {
          this.mountSearchArea("map", UU)
        }, this.mountPlayer = UU => {
          this.player = this.Np ? null : UU, this.render(this.frame)
        }, this.mountWaypoint = UU => {
          var oU, yU;
          if (null === (oU = this.stopWaypoint) || void 0 === oU || oU.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !UU || this.Np) return;
          const qU = UU.querySelector(".SkyblockQuestWaypointMarker");
          qU.replaceChildren((0, Jo.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: UU,
            marker: qU,
            clip: UU.querySelector(".SkyblockQuestWaypointTextClip"),
            text: UU.querySelector(".SkyblockQuestWaypointText"),
            label: UU.querySelector(".SkyblockQuestWaypointLabel"),
            distance: UU.querySelector(".SkyblockQuestWaypointDistance"),
            hint: UU.querySelector(".SkyblockQuestWaypointHint")
          };
          const RU = () => {
              this.waypointMarkerSize = {
                width: qU.offsetWidth,
                height: qU.offsetHeight
              }, this.waypointInset = {
                x: qU.offsetWidth / 2 + 8,
                top: qU.offsetHeight + 8,
                bottom: 8
              }
            },
            DU = new ResizeObserver((() => {
              RU(), this.render(this.frame)
            }));
          DU.observe(qU, {
            box: "border-box"
          });
          const VU = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", VU), null === (yU = window.visualViewport) || void 0 === yU || yU.addEventListener("resize", VU), this.stopWaypoint = () => {
            var UU;
            DU.disconnect(), window.removeEventListener("resize", VU), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", VU)
          }, VU(), RU(), this.render(this.frame)
        }, this.mountWaypointOrigin = UU => {
          var oU;
          if (null === (oU = this.stopWaypointOrigin) || void 0 === oU || oU.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = UU && !this.Np ? Number(UU.dataset.notificationToken) : null, UU && !this.Np && !(0, bo.d)()) {
            const oU = {
              nameKey: UU.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = oU;
            const yU = () => {
                const yU = UU.getBoundingClientRect();
                oU.x = (yU.left + yU.width / 2) / window.innerWidth * 100, oU.y = (yU.top + yU.height / 2) / window.innerHeight * 100
              },
              qU = new ResizeObserver(yU);
            qU.observe(UU.parentElement), qU.observe(UU), window.addEventListener("resize", yU), this.stopWaypointOrigin = () => {
              qU.disconnect(), window.removeEventListener("resize", yU)
            }, yU()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const UU = this.compass.root,
            oU = getComputedStyle(UU),
            yU = getComputedStyle(document.documentElement),
            qU = parseFloat(yU.fontSize),
            RU = parseFloat(oU.getPropertyValue("--compass-icon-size")) * qU,
            DU = "1" === oU.getPropertyValue("--compass-fit-top").trim(),
            VU = DU ? 1 : 8,
            kU = Array.from(document.querySelectorAll(xo), (UU => {
              var oU;
              return (null !== (oU = UU.querySelector(".MiddleTextTop")) && void 0 !== oU ? oU : UU).getBoundingClientRect()
            })).filter((UU => UU.width > 0 && UU.height > 0));
          let MU = (parseFloat(yU.getPropertyValue("--notchTop")) || 0) + VU,
            ZU = "";
          if (DU) {
            const oU = window.innerWidth / 2,
              yU = UU.getBoundingClientRect().height,
              DU = [MU, ...kU.map((UU => Math.max(MU, UU.bottom + VU)))].sort(((UU, oU) => UU - oU));
            for (const UU of DU) {
              let DU = oU - 8;
              for (const qU of kU) qU.bottom + VU <= UU || qU.top >= UU + yU + VU || (DU = Math.min(DU, qU.right <= oU ? oU - qU.right - 8 : qU.left - oU - 8));
              const nU = 2 * DU - RU;
              if (nU >= 16 * qU) {
                ZU = `${nU}px`, MU = UU;
                break
              }
            }
          }
          UU.style.maxWidth !== ZU && (UU.style.maxWidth = ZU);
          const nU = UU.getBoundingClientRect(),
            TU = this.compassSize.trackHalfWidth;
          if (nU.width > 0) {
            const UU = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: UU.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * RU / UU.width
          }
          if (!ZU)
            for (const hU of kU) hU.right > nU.left - 8 && hU.left < nU.right + 8 && (MU = Math.max(MU, hU.bottom + VU));
          UU.style.top = `${MU}px`, this.compassSize.trackHalfWidth !== TU && this.render(this.frame)
        }
      }
      mountSearchArea(UU, oU) {
        this.searchAreas[UU] = this.Np ? null : oU, this.render(this.frame)
      }
      render(UU) {
        if (this.Np) return;
        if (this.frame = UU, this.compass && (zo(this.compass.root, !UU), UU)) {
          const oU = this.compassSize.trackHalfWidth / 50;
          UU.compass.cardinals.forEach(((UU, yU) => {
            const qU = this.cardinals[yU];
            qU.textContent !== UU.name && (qU.textContent = UU.name), zo(qU, UU.hidden), qU.style.translate = UU.left * oU + "px"
          }));
          const yU = new Set;
          UU.compass.markers.forEach(((qU, RU) => {
            var DU;
            yU.add(qU.id);
            let VU = this.markers.get(qU.id);
            VU || (VU = document.createElement("span"), VU.className = "SkyblockCompassMarker", this.markers.set(qU.id, VU), this.compass.track.appendChild(VU)), VU.dataset.icon !== qU.icon && (VU.dataset.icon = qU.icon, VU.replaceChildren((0, Jo.e)(qU.icon))), VU.style.color = null !== (DU = qU.colour) && void 0 !== DU ? DU : "", VU.style.translate = qU.left * oU + "px", VU.style.zIndex = String(UU.compass.markers.length - RU), VU.title !== qU.name && (VU.title = qU.name)
          }));
          for (const [UU, qU] of this.markers) yU.has(UU) || (qU.remove(), this.markers.delete(UU));
          this.compass.label.textContent !== UU.compass.label && (this.compass.label.textContent = UU.compass.label)
        }
        this.terrain && (zo(this.terrain, !(null !== UU && void 0 !== UU && UU.minimap)), null !== UU && void 0 !== UU && UU.minimap && (this.terrain.style.transform = UU.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", UU.minimap.iconRotation)));
        const oU = null === UU || void 0 === UU ? void 0 : UU.searchArea;
        for (const yU of [this.searchAreas.minimap, this.searchAreas.map])
          if (yU && (zo(yU, !oU), oU)) {
            if (this.searchAreaPath.seed !== oU.shapeSeed && (this.searchAreaPath = {
                seed: oU.shapeSeed,
                d: Ho(Ao(oU.shapeSeed))
              }), yU.dataset.shapeSeed !== oU.shapeSeed) {
              yU.dataset.shapeSeed = oU.shapeSeed;
              for (const UU of yU.querySelectorAll("path")) UU.setAttribute("d", this.searchAreaPath.d)
            }
            yU.style.left = `${oU.left}%`, yU.style.top = `${oU.top}%`, yU.style.width = `${oU.width}%`, yU.style.height = `${oU.height}%`
          } if (this.player && (zo(this.player, !(null !== UU && void 0 !== UU && UU.player) || UU.player.hidden), null !== UU && void 0 !== UU && UU.player && (this.player.style.left = `${UU.player.left}%`, this.player.style.top = `${UU.player.top}%`, this.player.style.setProperty("--map-player-rotation", UU.player.rotation))), this.waypoint) {
          const {
            root: oU,
            marker: yU,
            clip: qU,
            text: RU,
            label: DU,
            distance: VU,
            hint: kU
          } = this.waypoint, MU = !(null !== UU && void 0 !== UU && UU.waypoint) || null !== UU.waypoint.popupToken && UU.waypoint.popupToken !== this.waypointOriginToken;
          zo(oU, MU);
          let ZU = 1;
          const nU = this.waypointLaunch;
          if (!MU && nU && UU.waypoint.nameKey === nU.nameKey) {
            const UU = performance.now();
            nU.startedAt ??= UU, ZU = Math.min(1, Math.max(0, (UU - nU.startedAt - 450) / 1e3)), yU.style.opacity = String(Math.min(1, (UU - nU.startedAt) / 150)), 1 === ZU && (this.waypointLaunch = null)
          } else yU.style.opacity = "", nU && null !== nU.startedAt && (this.waypointLaunch = null);
          if (oU.classList.toggle("Launching", ZU < 1), null !== UU && void 0 !== UU && UU.waypoint) {
            const oU = this.waypointInset,
              MU = "quest_talk" === UU.waypoint.markerIcon ? function(UU, oU, yU) {
                if (!UU.text || null === UU.blockHeight || 0 === UU.nearness) return UU;
                const qU = UU.blockHeight / 100 * yU.height,
                  RU = -UU.nearness * (vo * qU + oU.width / 2),
                  DU = UU.nearness * (to * qU + oU.height / 2);
                return {
                  ...UU,
                  text: {
                    x: UU.text.x + RU / yU.width * 100,
                    y: UU.text.y + DU / yU.height * 100
                  }
                }
              }(UU.waypoint, this.waypointMarkerSize, this.viewport) : UU.waypoint,
              TU = (0, Oo.e)(MU, oU, this.viewport),
              hU = ZU * ZU * (3 - 2 * ZU),
              PU = ZU < 1 ? nU.x + (TU.x - nU.x) * hU : TU.x,
              pU = ZU < 1 ? nU.y + (TU.y - nU.y) * hU : TU.y;
            yU.style.translate = `${PU}vw ${pU}vh`, qU.style.clipPath = `inset(${oU.top}px ${oU.x}px ${oU.bottom}px)`, zo(RU, ZU < 1 || !UU.waypoint.text), RU.style.opacity = String(1 - UU.waypoint.nearness), UU.waypoint.text && (RU.style.translate = `${UU.waypoint.text.x}vw ${UU.waypoint.text.y}vh`), DU.textContent !== UU.waypoint.name && (DU.textContent = UU.waypoint.name), this.markerIcon !== UU.waypoint.markerIcon && (this.markerIcon = UU.waypoint.markerIcon, yU.replaceChildren((0, Jo.e)(this.markerIcon))), VU.textContent !== UU.waypoint.distance && (VU.textContent = UU.waypoint.distance), zo(kU, null === UU.waypoint.hint), null !== UU.waypoint.hint && kU.textContent !== UU.waypoint.hint && (kU.textContent = UU.waypoint.hint)
          }
        }
      }
      dispose() {
        var UU, oU;
        this.mountWaypointOrigin(null), this.render(null), null === (UU = this.stopLayout) || void 0 === UU || UU.call(this), this.stopLayout = null, null === (oU = this.stopWaypoint) || void 0 === oU || oU.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Np = !0
      }
    }

    function zo(UU, oU) {
      UU.hidden !== oU && (UU.hidden = oU)
    }
    const vo = .55,
      to = .6;
    var go = yU(41471);
    const Lo = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Io {
      constructor(UU, oU, yU, qU) {
        this.map = UU, this.quests = oU, this.compass = yU, this.display = new No, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Np = !1, this.snapshot = null, this.texts = new Map, this.translate = qU
      }
      setTranslator(UU, oU) {
        this.translate = UU, this.locale = oU, this.metresFormat = new Intl.NumberFormat(oU), this.texts.clear()
      }
      translateCached(UU, oU) {
        const yU = void 0 === oU ? UU : `${UU} ${oU}`;
        let qU = this.texts.get(yU);
        return void 0 === qU && (this.texts.size >= 500 && this.texts.clear(), qU = this.translate(UU, void 0 === oU ? void 0 : {
          distance: oU
        }), this.texts.set(yU, qU)), qU
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(UU, oU, yU) {
        if (this.Np) return;
        if (!UU) return this.snapshot = null, void this.display.render(null);
        const qU = this.map.getSnapshot().map,
          RU = yU.cameraHeading,
          VU = {
            ...this.display.compassSize,
            tanHalfFovX: yU.tanHalfFovX,
            pitch: yU.cameraPitch
          },
          kU = [];
        if (qU)
          for (const DU of this.compass.frame(UU, RU, oU)) {
            const UU = pU(DU.offset, VU);
            null !== UU && kU.push({
              ...DU,
              left: UU
            })
          }
        const MU = function(UU, oU) {
            const yU = [],
              qU = UU => "quest" === UU.kind ? UU.distance - 1 : UU.distance,
              RU = [...UU].sort(((UU, oU) => qU(UU) - qU(oU) || UU.id.localeCompare(oU.id)));
            for (const DU of RU) {
              let UU = !1;
              if ("quest" !== DU.kind)
                for (const qU of yU)
                  if (Math.abs(qU.left - DU.left) < oU) {
                    UU = !0;
                    break
                  } UU || yU.push(DU)
            }
            return yU
          }(kU, this.display.compassSpacing),
          ZU = function(UU) {
            let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              yU = null;
            for (const qU of UU) Math.abs(qU.offset) <= oU && (!yU || qU.distance < yU.distance || qU.distance === yU.distance && Math.abs(qU.offset) < Math.abs(yU.offset)) && (yU = qU);
            return yU
          }(MU),
          nU = UU => {
            var oU;
            return null !== (oU = UU.displayName) && void 0 !== oU ? oU : this.translateCached(UU.nameKey)
          },
          TU = {
            compass: {
              markers: MU.map((UU => ({
                id: UU.id,
                icon: UU.icon,
                colour: UU.colour,
                name: nU(UU),
                left: UU.left
              }))),
              cardinals: go.b.map((UU => {
                let {
                  name: oU,
                  bearing: yU
                } = UU;
                const qU = pU(hU.d.computeShortestRotation(RU, yU), VU);
                return {
                  name: oU,
                  left: null !== qU && void 0 !== qU ? qU : 0,
                  hidden: null === qU
                }
              })),
              label: ZU ? `${nU(ZU)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",lU(ZU.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== qU && void 0 !== qU && qU.background) {
          const oU = UU[0] - qU.mapOrigin[0],
            yU = UU[2] - qU.mapOrigin[2],
            {
              rotation: VU,
              transform: kU
            } = (0, DU.i)(oU, yU, RU, qU.background.bounds);
          TU.minimap = {
            transform: kU,
            iconRotation: -VU + "rad"
          };
          const [MU, ZU] = (0, DU.e)(oU, yU, qU.background.bounds);
          TU.player = {
            left: MU,
            top: ZU,
            hidden: MU < 0 || ZU < 0 || MU > 100 || ZU > 100,
            rotation: -VU + "rad"
          }
        }
        const {
          waypoint: PU
        } = this.quests.getSnapshot();
        if ("search" === (null === PU || void 0 === PU ? void 0 : PU.questMarkerIcon) && null !== qU && void 0 !== qU && qU.background) {
          const {
            bounds: UU
          } = qU.background, [oU, yU] = (0, DU.e)(PU.position[0] - qU.mapOrigin[0], PU.position[2] - qU.mapOrigin[2], UU);
          TU.searchArea = {
            left: oU,
            top: yU,
            width: 6400 / (UU.mapMaxX - UU.mapMinX),
            height: 6400 / (UU.mapMaxZ - UU.mapMinZ),
            shapeSeed: PU.nameKey
          }
        }
        const mU = this.quests.getNotificationSnapshot(),
          CU = "completion" === (null === mU || void 0 === mU ? void 0 : mU.phase) && !ao(mU.kind);
        if (PU && !CU) {
          const oU = Math.hypot(...PU.position.map(((oU, yU) => oU - UU[yU]))),
            qU = Math.round(oU),
            RU = "talk" === PU.questMarkerIcon ? Math.min(1, Math.max(0, (10 - oU) / 5)) : 0,
            DU = yU.projectWorldPosToViewport(PU.position),
            VU = DU && yU.projectWorldPosToViewport([PU.position[0], PU.position[1] - 1, PU.position[2]]);
          TU.waypoint = {
            ...yU.projectWorldPosToScreenPos(PU.position),
            text: DU,
            nearness: RU * RU * (3 - 2 * RU),
            blockHeight: DU && VU ? VU.y - DU.y : null,
            name: this.translateCached(PU.nameKey),
            nameKey: PU.nameKey,
            markerIcon: PU.questMarkerIcon ? Lo[PU.questMarkerIcon] : "quest",
            popupToken: (null === mU || void 0 === mU ? void 0 : mU.waypointNameKey) === PU.nameKey ? mU.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(qU)),
            hint: "search" === PU.questMarkerIcon && Math.hypot(PU.position[0] - UU[0], PU.position[2] - UU[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = TU, this.display.render(TU)
      }
      dispose() {
        this.Np = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Bo = "skyblockSkillsView";
    class jo extends ZU {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          yU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU,
          qU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          RU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => UU;
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = oU, this.translate = yU, this.locale = qU, this.itemName = RU, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(UU, oU, yU) {
        this.translate = UU, oU !== this.locale && (this.numberFormat = new Intl.NumberFormat(oU)), this.locale = oU, this.itemName = yU, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(UU) {
        let oU = this.skillText.get(UU);
        return oU || (oU = {
          label: this.translate(`skyblockGame:${UU}`),
          description: this.translate(`skyblockGame:${UU}Description`)
        }, this.skillText.set(UU, oU)), oU
      }
      sources(UU) {
        if ("mining" === UU || "fishing" === UU) return this.buildSources(UU);
        let oU = this.sourceText.get(UU);
        return oU || (oU = this.buildSources(UU), this.sourceText.set(UU, oU)), oU
      }
      buildSources(UU) {
        const oU = this.translate;
        return "exploration" === UU ? [oU("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), oU("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === UU ? [oU("skyblockGame:logSource", {
          xp: this.number(ho["Maple Log"])
        })] : "combat" === UU ? [oU("skyblockGame:creatureKillSource"), oU("skyblockGame:noEnvironmentalXp")] : "farming" === UU ? [oU("skyblockGame:cropSource", {
          xp: this.number(mo["Wheat|FreshlyGrown"])
        }), oU("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), oU("skyblockGame:noYoungCropXp")] : Object.entries("mining" === UU ? po : Co).map((UU => {
          let [yU, qU] = UU;
          return oU("skyblockGame:itemXpSource", {
            item: this.itemName(yU),
            xp: this.number(qU)
          })
        }))
      }
      number(UU) {
        return this.numberFormat.format(UU)
      }
      benefit(UU, oU) {
        const yU = Do(UU, oU);
        return this.translate(yU.translationKey, {
          bonus: this.number(yU.percent)
        })
      }
      HT(UU) {
        if (!this.Np) {
          if ("snapshot" === UU.kind) this.progress = UU.progress, this.pending.clear(), this.recent = null;
          else if ("award" === UU.kind && this.progress) {
            const {
              award: oU
            } = UU;
            this.progress = {
              ...this.progress,
              [oU.skill]: oU.after
            };
            for (const [UU, qU] of this.pending) qU.skill === oU.skill && this.pending.delete(UU);
            const yU = oU.after.level > oU.before.level;
            this.recordGain(oU.skill, oU.amount, yU ? ++this.nextLevelUpToken : null), yU && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: oU.skill,
              beforeLevel: oU.before.level,
              level: oU.after.level
            })
          } else {
            if ("rejectBlock" === UU.kind) return void this.rejectBlock(UU.position);
            if ("open" === UU.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(UU, oU, yU) {
        if (!this.progress || this.Np || yU) return;
        const qU = function(UU, oU) {
          const yU = UU.split("|")[0];
          return "Air" === oU || oU === `Barkless ${UU}` ? Object.hasOwn(ho, yU) ? {
            skill: "foraging",
            amount: ho[yU]
          } : "Air" !== oU ? null : Object.hasOwn(po, UU) ? {
            skill: "mining",
            amount: po[UU]
          } : Zo(UU) ? {
            skill: "farming",
            amount: 10
          } : To(UU) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(mo, UU) ? {
            skill: "farming",
            amount: mo[UU]
          } : Object.hasOwn(vU, UU) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(oU, "Air");
        if (!qU) return;
        const RU = UU.join(",");
        if (this.pending.has(RU)) return;
        const DU = this.predictedProgress(qU.skill).totalXp + qU.amount;
        Number.isSafeInteger(DU) && (this.pending.set(RU, {
          ...qU,
          expires: this.now() + 2e3
        }), this.recordGain(qU.skill, 0), this.emit())
      }
      rejectBlock(UU) {
        this.pending.delete(UU.join(",")) && this.emit()
      }
      NT() {
        if (this.Np) return;
        let UU = !1;
        for (const [oU, yU] of this.pending) yU.expires <= this.now() && (this.pending.delete(oU), UU = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, UU = !0), UU && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(UU, oU) {
        var yU, qU;
        let RU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const DU = (null === (yU = this.recent) || void 0 === yU ? void 0 : yU.skill) === UU && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          VU = (null === (qU = this.recent) || void 0 === qU ? void 0 : qU.skill) === UU && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: UU,
          confirmed: DU + oU,
          expires: this.now() + 3e3,
          levelUpToken: null !== RU && void 0 !== RU ? RU : VU
        }
      }
      pendingXp(UU) {
        let oU = 0;
        for (const yU of this.pending.values()) yU.skill === UU && (oU += yU.amount);
        return oU
      }
      predictedProgress(UU) {
        const oU = this.progress[UU],
          yU = this.pendingXp(UU);
        return yU ? ko(oU.totalXp + yU, UU) : oU
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var UU, oU, yU;
        const qU = this.progress ? EU.map((UU => {
            const oU = this.predictedProgress(UU);
            return {
              ...this.text(UU),
              icon: wo[UU],
              benefit: this.benefit(UU, oU.level),
              sources: this.sources(UU),
              id: UU,
              selected: UU === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(oU.level)
              }),
              xp: null === oU.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(oU.xpIntoLevel),
                target: this.number(oU.xpForNextLevel)
              }),
              percent: null === oU.xpForNextLevel ? 100 : Math.min(100, oU.xpIntoLevel / oU.xpForNextLevel * 100)
            }
          })) : [],
          RU = qU.find((UU => {
            var oU;
            return UU.id === (null === (oU = this.recent) || void 0 === oU ? void 0 : oU.skill)
          })),
          DU = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: qU,
          detail: null !== (UU = qU.find((UU => UU.selected))) && void 0 !== UU ? UU : null,
          overallLevel: this.progress ? EU.reduce(((UU, oU) => UU + this.predictedProgress(oU).level), 0) : null,
          hud: RU && DU > 0 ? {
            skill: RU,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(DU)
            }),
            levelUpToken: null !== (oU = null === (yU = this.recent) || void 0 === yU ? void 0 : yU.levelUpToken) && void 0 !== oU ? oU : null,
            colour: Fo(RU.id)
          } : null
        }
      }
    }
    const So = Math.max(1600, 600, 950) + 400,
      uo = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Xo = "skyblockQuestsView",
      Eo = "skyblockQuestNotificationView";
    class Wo extends ZU {
      constructor(UU, oU, yU) {
        let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          kU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(UU, RU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = oU, this.translate = yU, this.now = DU, this.locale = VU, this.publishNotification = kU, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var UU, oU;
          this.selected = null !== (UU = null === (oU = this.authoritative) || void 0 === oU ? void 0 : oU.trackedQuestId) && void 0 !== UU ? UU : null, this.show()
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const UU = this.snapshot.detail;
          !this.Np && null !== UU && void 0 !== UU && UU.canTrack && (this.trackReplyDeadline = this.now() + qU.b, this.requestTracking(UU.id), this.emit())
        }, this.viewDialogue = () => {
          const UU = this.snapshot.detail;
          var oU;
          UU && (null === (oU = this.onViewDialogue) || void 0 === oU || oU.call(this, UU.id))
        }, this.notifications = new so(DU, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var UU, oU;
        return null !== (UU = null === (oU = this.authoritative) || void 0 === oU ? void 0 : oU.trackedQuestId) && void 0 !== UU ? UU : null
      }
      notify(UU) {
        !this.Np && this.notifications.enqueue(UU) && this.emitNotification()
      }
      setNotificationsHeld(UU) {
        (this.notifications.setHeld(UU) || UU) && this.emitNotification()
      }
      NT() {
        var UU, oU;
        if (this.Np) return;
        this.notifications.NT() && this.emitNotification();
        let yU = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, yU = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, yU = !0);
        const qU = co(this.authoritative);
        null !== qU && void 0 !== qU && null !== (UU = qU.questClock) && void 0 !== UU && UU.running && this.clockText(qU) !== (null === (oU = this.snapshot.tracked) || void 0 === oU ? void 0 : oU.clock) && (yU = !0), yU && this.emit()
      }
      setTranslator(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = UU, this.locale = oU, this.emitNotification(), this.emit()
      }
      HT(UU) {
        if (!this.Np)
          if ("completion" === UU.kind) this.notify(UU.questCompletion);
          else if ("landmark" === UU.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: UU.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === UU.kind) {
          var oU, yU, qU;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: UU.npcNoteTitleKey,
            textKey: UU.npcNoteTextKey,
            params: null !== (oU = UU.npcNoteParams) && void 0 !== oU ? oU : {},
            nameKeys: null !== (yU = UU.npcNoteNameKeys) && void 0 !== yU ? yU : {},
            iconItem: null !== (qU = UU.npcNoteIconItem) && void 0 !== qU ? qU : null
          })
        } else if ("open" === UU.kind) this.show();
        else if ("guidance" === UU.kind) this.waypoint = UU.waypoint, this.compassTarget = UU.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === UU.kind) {
          this.authoritative = UU.snapshot, this.notifications.NT() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const oU = this.trackedStepPulse;
          this.updateTrackedStepPulse(UU.snapshot), this.emit(), this.trackedStepPulse > oU && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Np || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var UU;
        return null !== (UU = this.translateWithIcons) && void 0 !== UU ? UU : this.translate
      }
      clockText(UU) {
        const oU = UU.questClock;
        if (!oU) return null;
        const yU = oU.elapsedMs + (oU.running ? this.now() - this.receivedAt : 0);
        return void 0 === oU.countdownFromMs ? HU(yU, !1) : HU(1e3 * Math.ceil(Math.max(0, oU.countdownFromMs - yU) / 1e3), !1)
      }
      updateTrackedStepPulse(UU) {
        var oU, yU, qU;
        const RU = co(UU);
        if (!RU) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const DU = UU => RU.subquests.filter((oU => UU(oU.status))).map((UU => UU.id)),
          VU = DU((UU => "completed" === UU || "skipped" === UU)),
          kU = DU((UU => "locked" !== UU)),
          MU = (null === (oU = this.trackedSteps) || void 0 === oU ? void 0 : oU.questId) === RU.id && RU.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (MU) {
          const UU = VU.filter((UU => !MU.finished.has(UU))),
            oU = DU((UU => "active" === UU || "ready" === UU)).filter((UU => !MU.unlocked.has(UU)));
          UU.length > 0 && this.trackedStepPulse++, (UU.length > 0 || oU.length > 0) && (this.trackedChange = {
            finished: new Set(UU),
            unlocked: new Set(oU),
            expiresAt: this.now() + So
          })
        } else {
          var ZU;
          this.trackedStepPulse = (null === (ZU = this.trackedSteps) || void 0 === ZU ? void 0 : ZU.questId) === RU.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: RU.id,
          progress: RU.progress,
          finished: new Set([...null !== (yU = null === MU || void 0 === MU ? void 0 : MU.finished) && void 0 !== yU ? yU : [], ...VU]),
          unlocked: new Set([...null !== (qU = null === MU || void 0 === MU ? void 0 : MU.unlocked) && void 0 !== qU ? qU : [], ...kU])
        }
      }
      entry(UU, oU) {
        var yU, qU;
        const RU = UU.id === (null === (yU = this.authoritative) || void 0 === yU ? void 0 : yU.trackedQuestId),
          DU = null !== this.trackReplyDeadline,
          VU = this.questTextTranslator(),
          kU = UU.subquests.map((oU => {
            var yU, qU, DU, kU, MU, ZU;
            const nU = null !== (yU = oU.handInNpcName) && void 0 !== yU ? yU : UU.giverName,
              TU = this.translate("skyblockGame:progress", {
                current: oU.progress.toLocaleString(this.locale),
                target: oU.target.toLocaleString(this.locale)
              }),
              hU = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: nU ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [oU.status],
              PU = "active" === oU.status || "ready" === oU.status;
            return {
              id: oU.id,
              name: eo(VU, oU.nameKey, oU.nameParams),
              description: eo(VU, oU.descriptionKey, oU.descriptionParams),
              progress: TU,
              status: oU.status,
              statusLabel: hU ? this.translate(hU, {
                npc: nU
              }) : TU,
              iconItem: PU && null !== (qU = oU.questIconItem) && void 0 !== qU ? qU : null,
              barPercent: "active" === oU.status && oU.showsProgressBar ? Math.min(100, 100 * oU.progress / oU.target) : null,
              justFinished: RU && null !== (DU = null === (kU = this.trackedChange) || void 0 === kU ? void 0 : kU.finished.has(oU.id)) && void 0 !== DU && DU,
              justUnlocked: RU && null !== (MU = null === (ZU = this.trackedChange) || void 0 === ZU ? void 0 : ZU.unlocked.has(oU.id)) && void 0 !== MU && MU
            }
          }));
        return {
          id: UU.id,
          name: eo(VU, UU.nameKey, UU.nameParams),
          description: eo(VU, UU.descriptionKey, UU.descriptionParams),
          progress: oU ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: UU.progress.toLocaleString(this.locale),
            target: UU.target.toLocaleString(this.locale)
          }),
          completed: oU,
          tracked: RU,
          selected: UU.id === this.selected,
          canTrack: !oU && !RU && !DU,
          trackLabel: this.translate(RU ? "skyblockGame:trackingQuest" : DU ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== UU.id,
          subquests: kU,
          focusStep: null !== (qU = kU.find((UU => null !== UU.barPercent))) && void 0 !== qU ? qU : null,
          clock: this.clockText(UU)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU;
        const nU = [...null !== (UU = null === (oU = this.authoritative) || void 0 === oU ? void 0 : oU.active) && void 0 !== UU ? UU : [], ...null !== (yU = null === (qU = this.authoritative) || void 0 === qU ? void 0 : qU.completed) && void 0 !== yU ? yU : []];
        var TU, hU, PU, pU;
        nU.some((UU => UU.id === this.selected)) || (this.selected = null !== (TU = null !== (hU = null === (PU = this.authoritative) || void 0 === PU ? void 0 : PU.trackedQuestId) && void 0 !== hU ? hU : null === (pU = nU[0]) || void 0 === pU ? void 0 : pU.id) && void 0 !== TU ? TU : null);
        const mU = null !== (RU = null === (DU = this.authoritative) || void 0 === DU ? void 0 : DU.active.map((UU => this.entry(UU, !1)))) && void 0 !== RU ? RU : [];
        mU.sort(((UU, oU) => Number(oU.tracked) - Number(UU.tracked)));
        const CU = null !== (VU = null === (kU = this.authoritative) || void 0 === kU ? void 0 : kU.completed.map((UU => this.entry(UU, !0)))) && void 0 !== VU ? VU : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: mU,
          completed: CU,
          completedExpanded: this.completedExpanded,
          detail: null !== (MU = [...mU, ...CU].find((UU => UU.selected))) && void 0 !== MU ? MU : null,
          tracked: null !== (ZU = mU.find((UU => UU.tracked))) && void 0 !== ZU ? ZU : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function co(UU) {
      var oU;
      return null !== (oU = null === UU || void 0 === UU ? void 0 : UU.active.find((oU => oU.id === UU.trackedQuestId))) && void 0 !== oU ? oU : null
    }
    const io = "skyblockDungeonsView";
    class fo extends ZU {
      constructor(UU, oU) {
        let yU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          qU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = oU, this.locale = yU, this.requestEnter = qU, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const UU = this.pickerEntry(),
            oU = null === UU || void 0 === UU ? void 0 : UU.difficulties[this.pageIndex];
          void 0 !== oU && null !== oU.unlockedBoss && (this.close(), this.requestEnter(UU.id, oU.difficulty))
        }
      }
      setTranslator(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = UU, this.locale = oU, this.emit()
      }
      HT(UU) {
        var oU, yU;
        if (!this.Np) return "open" === UU.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== UU.kind ? "snapshot" === UU.kind && (this.authoritative = UU.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (oU = null === (yU = this.pickerEntry()) || void 0 === yU ? void 0 : yU.difficulties.length) && void 0 !== oU ? oU : 1) - 1)), null === UU.snapshot && this.open ? this.close() : this.emit()) : this.choose(UU.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(UU) {
        var oU;
        const yU = null === (oU = this.authoritative) || void 0 === oU ? void 0 : oU.dungeons.find((oU => oU.id === UU));
        void 0 !== yU ? this.open && this.pickerDungeonId === UU || (this.pickerDungeonId = UU, this.pageIndex = Math.max(0, yU.difficulties.findLastIndex((UU => null !== UU.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${UU}`)
      }
      turnTo(UU) {
        var oU, yU;
        const qU = null !== (oU = null === (yU = this.pickerEntry()) || void 0 === yU ? void 0 : yU.difficulties.length) && void 0 !== oU ? oU : 0;
        UU < 0 || UU >= qU || UU === this.pageIndex || (this.pageIndex = UU, this.emit())
      }
      pickerEntry() {
        var UU, oU;
        return null !== (UU = null === (oU = this.authoritative) || void 0 === oU ? void 0 : oU.dungeons.find((UU => UU.id === this.pickerDungeonId))) && void 0 !== UU ? UU : null
      }
      difficulty(UU) {
        const oU = UU.completions > 0,
          yU = null === UU.bestMs ? null : HU(UU.bestMs);
        return {
          difficulty: UU.difficulty,
          label: this.translate(QU[UU.difficulty]),
          colour: AU[UU.difficulty],
          beaten: oU,
          bestTime: yU,
          completions: UU.completions,
          summary: oU ? [null === yU ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: yU
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: UU.completions.toLocaleString(this.locale)
          })].filter((UU => null !== UU)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(UU) {
        const oU = UU.difficulties.map((UU => this.difficulty(UU))),
          yU = oU.filter((UU => UU.beaten)).length;
        return {
          id: UU.id,
          name: this.translate(UU.nameKey),
          selected: UU.id === this.selected,
          beatenSummary: `${yU} / ${oU.length}`,
          difficulties: oU
        }
      }
      picker() {
        const UU = this.pickerEntry();
        if (null === UU || 0 === UU.difficulties.length) return null;
        const oU = UU.difficulties.map(((oU, yU) => {
          var qU, RU, DU, VU;
          const kU = oU.unlockedBoss,
            MU = null === kU ? this.lockedHint(UU, yU) : null;
          return {
            ...this.difficulty(oU),
            unlocked: null !== kU,
            bossName: null === kU ? null : this.translate(kU.bossNameKey),
            bossMobType: null !== (qU = null === kU || void 0 === kU ? void 0 : kU.bossMobType) && void 0 !== qU ? qU : null,
            bossMobVariation: null !== (RU = null === kU || void 0 === kU ? void 0 : kU.bossMobVariation) && void 0 !== RU ? RU : null,
            lockedHint: null !== (DU = null === MU || void 0 === MU ? void 0 : MU.text) && void 0 !== DU ? DU : null,
            lockedHintHighlight: null !== (VU = null === MU || void 0 === MU ? void 0 : MU.highlight) && void 0 !== VU ? VU : null,
            current: yU === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(UU.nameKey),
          pages: oU,
          page: oU[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < oU.length - 1
        }
      }
      lockedHint(UU, oU) {
        var yU, qU, RU;
        if (0 === oU && "number" === typeof UU.combatLevelLock) {
          const oU = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: UU.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: oU,
            colour: Fo("combat"),
            icon: wo.combat
          })
        }
        const DU = null !== (yU = null === (qU = this.authoritative) || void 0 === qU ? void 0 : qU.dungeons) && void 0 !== yU ? yU : [],
          VU = oU > 0 ? UU : null !== (RU = DU[DU.indexOf(UU) - 1]) && void 0 !== RU ? RU : null,
          kU = oU > 0 ? UU.difficulties[oU - 1] : null === VU || void 0 === VU ? void 0 : VU.difficulties[0];
        if (null === VU || void 0 === kU) return null;
        const MU = this.translate(VU.nameKey);
        if (null === kU.unlockedBoss) return VU === UU ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, kU.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: MU
        }, kU.difficulty);
        const ZU = this.translate(kU.unlockedBoss.bossNameKey);
        return VU === UU ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: ZU
        }, kU.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: ZU,
            dungeon: MU
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(UU, oU, yU) {
        return this.hintHighlighting(UU, oU, "difficulty", {
          name: this.translate(QU[yU]),
          colour: AU[yU],
          icon: null
        })
      }
      hintHighlighting(UU, oU, yU, qU) {
        let {
          name: RU,
          colour: DU,
          icon: VU
        } = qU;
        const kU = this.translate(UU, {
          ...oU,
          [yU]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(UU, {
            ...oU,
            [yU]: RU
          }),
          highlight: 2 === kU.length ? {
            before: kU[0],
            name: RU,
            after: kU[1],
            colour: DU,
            icon: VU
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var UU, oU, yU;
        const qU = null !== (UU = null === (oU = this.authoritative) || void 0 === oU ? void 0 : oU.dungeons) && void 0 !== UU ? UU : [];
        var RU, DU;
        qU.some((UU => UU.id === this.selected)) || (this.selected = null !== (RU = null === (DU = qU[0]) || void 0 === DU ? void 0 : DU.id) && void 0 !== RU ? RU : null);
        const VU = qU.map((UU => this.entry(UU)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: VU,
          detail: null !== (yU = VU.find((UU => UU.selected))) && void 0 !== yU ? yU : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const Uy = ["mining", "farming", "foraging", "fishing", "combat"],
      oy = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      yy = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function qy() {
      for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
      return oU.map(((UU, oU) => ({
        amount: UU,
        coins: oy[oU],
        xp: yy[oU]
      })))
    }
    const Ry = qy(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Dy = qy(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Vy = qy(50, 100, 250, 500, 1e3, 2500, 5e3),
      ky = qy(25, 50, 100, 250, 500, 1e3),
      My = qy(10, 25, 50, 100, 250, 500, 1e3),
      Zy = qy(1, 5, 10, 25, 50);

    function ny(UU, oU) {
      return {
        id: UU,
        category: "fishing",
        item: oU,
        drops: [oU],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : My
      }
    }
    const Ty = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Dy
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Vy
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Vy
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: ky
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: ky
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Dy
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Ry
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Ry
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Ry
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Vy
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Dy
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Dy
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Dy
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Vy
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Vy
      }, ny("wheatfish", "Wheatfish"), ny("darter", "Darter"), ny("sunset_minnow", "Sunset Minnow"), ny("root_flounder", "Root Flounder"), ny("greenfin_loach", "Greenfin Loach"), ny("red_strongfish", "Red Strongfish"), ny("green_strongfish", "Green Strongfish"), ny("boomerang_fish", "Boomerang Fish"), ny("seahorse", "Seahorse"), ny("spined_stickleback", "Spined Stickleback"), ny("moon_strongfish", "Moon Strongfish"), ny("boulder_bass", "Boulder Bass"), ny("grass_snapper", "Grass Snapper"), ny("crystal_wheatfish", "Crystalized Wheatfish", Zy), ny("moonstone_pupfish", "Moonstone Pupfish", Zy), ny("reedglass_minnow", "Reedglass Minnow"), ny("mangrove_herring", "Mangrove Herring"), ny("mudline_perch", "Mudline Perch"), ny("coastal_mullet", "Coastal Mullet"), ny("reef_sardine", "Reef Sardine"), ny("root_perch", "Root Perch"), ny("driftwood_catfish", "Driftwood Catfish"), ny("aether_minnow", "Aether Minnow"), ny("needlefish", "Tri-Pointed Needlefish"), ny("threadfin_bream", "Threadfin Bream"), ny("mudbelly_tilapia", "Mudbelly Tilapia"), ny("rotslab_eel", "Rotslab Eel"), ny("polarflash_electron", "Polarflash Electron"), ny("mireback_carp", "Mireback Carp"), ny("blackwater_bream", "Blackwater Bream"), ny("stone_grouper", "Stone Grouper"), ny("shadeback_ray", "Shadeback Ray"), ny("glacial_silverfish", "Glacial Silverfish"), ny("hatchetfish", "Hatchetfish"), ny("moonlit_boomerang", "Moonlit Boomerang Fish"), ny("murkborne_ray", "Murkborne Ray"), ny("bamboo_catfish", "Bamboo Catfish"), ny("mossback_arapaima", "Mossback Arapaima"), ny("murk_stingray", "Murk Stingray"), ny("channel_sawfish", "Channel Sawfish"), ny("boned_sturgeon", "Boned Sturgeon"), ny("oarfish", "Oarfish"), ny("snakehead", "Snakehead", Zy), ny("eldertide_leviathan", "Eldertide Leviathan", Zy), ny("pithead", "Pithead"), ny("electric_eel", "Electric Eel"), ny("shadow_darter", "Shadow Darter"), ny("abyss_carp", "Abyss Carp"), ny("nomai_moray", "Nomai Moray"), ny("silver_dragonfish", "Silver Dragonfish"), ny("giant_moray", "Giant Moray"), ny("coelacanth", "Coelacanth", Zy), ny("frost_herring", "Frost Herring"), ny("permafrost_halibut", "Permafrost Halibut"), ny("glacial_lanternfish", "Glacial Lanternfish"), ny("frozen_grenadier", "Frozen Grenadier"), ny("blackfin_icefish", "Blackfin Icefish"), ny("moonfish", "Moonfish"), ny("alpha_strongfish", "Alpha Moon Strongfish"), ny("deep_lanternfish", "Deepwater Lanternfish", Zy), ny("pearlescent_moonfish", "Pearlescent Moonfish", Zy), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Dy
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: ky
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: ky
      }],
      hy = (new Map(Ty.map((UU => [UU.id, UU]))), new Map),
      Py = new Map;
    for (const Nk of Ty) {
      for (const [UU, oU] of Object.entries(null !== (py = Nk.blocks) && void 0 !== py ? py : {})) {
        var py;
        hy.set(UU, {
          collection: Nk,
          amount: oU
        })
      }
      for (const UU of null !== (my = Nk.drops) && void 0 !== my ? my : []) {
        var my;
        Py.set(UU, Nk)
      }
    }

    function Cy(UU, oU) {
      let yU = 0;
      for (; yU < UU.tiers.length && oU >= UU.tiers[yU].amount;) yU++;
      return yU
    }
    const wy = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Ky(UU) {
      return wy[UU - 1]
    }
    const Fy = "skyblockCollectionsView";
    class ey extends ZU {
      constructor(UU, oU) {
        let yU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          qU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => UU;
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = oU, this.locale = yU, this.itemName = qU, this.counts = null, this.category = "mining", this.selected = Ty[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = UU => {
          this.category = UU, this.selected = this.inCategory(UU)[0].id, this.emit()
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }
      }
      setTranslator(UU, oU, yU) {
        this.translate = UU, this.locale = oU, this.itemName = yU, this.emit()
      }
      HT(UU) {
        if (!this.Np)
          if ("collOpen" !== UU.kind) {
            (UU.collFull || null === this.counts) && (this.counts = new Map);
            for (const [oU, yU] of UU.collCounts) this.counts.set(oU, yU);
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
        var UU;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const oU = this.inCategory(this.category).map((UU => this.collectionView(UU))),
          yU = Ty.reduce(((UU, oU) => UU + this.tierOf(oU)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: Uy.map((UU => this.categoryView(UU))),
          collections: oU,
          detail: null !== (UU = oU.find((UU => UU.selected))) && void 0 !== UU ? UU : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(yU)
          })
        }
      }
      categoryView(UU) {
        const oU = this.inCategory(UU),
          yU = oU.reduce(((UU, oU) => UU + this.tierOf(oU)), 0),
          qU = oU.reduce(((UU, oU) => UU + oU.tiers.length), 0);
        return {
          id: UU,
          label: this.translate(`skyblockGame:${UU}`),
          icon: wo[UU],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(yU),
            target: this.number(qU)
          }),
          selected: UU === this.category
        }
      }
      collectionView(UU) {
        var oU, yU;
        const qU = null !== (oU = this.counts.get(UU.id)) && void 0 !== oU ? oU : 0,
          RU = Cy(UU, qU),
          DU = null !== (yU = UU.tiers[RU]) && void 0 !== yU ? yU : null,
          VU = 0 === RU ? 0 : UU.tiers[RU - 1].amount;
        return {
          id: UU.id,
          name: this.itemName(UU.item),
          icon: UU.item,
          selected: UU.id === this.selected,
          locked: 0 === qU,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(qU)
          }),
          tier: 0 === RU ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(RU),
          percent: null === DU ? 100 : Math.min(100, (qU - VU) / (DU.amount - VU) * 100),
          progress: null === DU ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(qU),
            target: this.number(DU.amount)
          }),
          nextReward: null === DU ? null : this.reward(UU, DU.coins, DU.xp)
        }
      }
      reward(UU, oU, yU) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(oU),
          xp: this.number(yU),
          skill: this.translate(`skyblockGame:${UU.category}`)
        })
      }
      tierLabel(UU) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Ky(UU)
        })
      }
      tierOf(UU) {
        var oU;
        return Cy(UU, null !== (oU = this.counts.get(UU.id)) && void 0 !== oU ? oU : 0)
      }
      inCategory(UU) {
        return Ty.filter((oU => oU.category === UU))
      }
      number(UU) {
        return UU.toLocaleString(this.locale)
      }
    }
    const ly = "skyblockPortalTransitView",
      sy = "skyblockPortalArrival";
    class ry {
      constructor(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.MT = UU, this.storage = oU, this.now = yU, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      HT(UU) {
        const oU = {
          zoneNameKey: UU.transitZoneNameKey,
          variation: UU.transitZoneVariation,
          colour: UU.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(sy, oU), this.show("departure", oU.zoneNameKey, oU.colour, UU.transitDurationMs, UU.transitDurationMs + 1500, (() => {
          this.storage.removeItem(sy)
        }))
      }
      resumeArrival(UU) {
        const oU = this.storage.getItem(sy);
        this.storage.removeItem(sy), null === oU || oU.variation !== UU || this.now() - oU.departedAt > 3e4 || this.show("arrival", oU.zoneNameKey, oU.colour, 3200, 2e4)
      }
      finishArrival(UU) {
        var oU;
        "arrival" === (null === (oU = this.view) || void 0 === oU ? void 0 : oU.phase) && this.view.token === UU && (this.clearTimer(), this.view = null, this.MT(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(UU, oU, yU, qU, RU, DU) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: UU,
          zoneNameKey: oU,
          colour: yU,
          durationMs: qU
        }, this.MT(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.MT(null), null === DU || void 0 === DU || DU()
        }), RU)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const ay = "skyblockDailyRewardView",
      Oy = "skyblockDailyRewardCoin";
    class Jy {
      constructor(UU, oU, yU, qU) {
        let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          kU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          MU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.MT = UU, this.isBusy = oU, this.holdQuestPopups = yU, this.onHeldCoinsChanged = qU, this.onCoinLanded = RU, this.onStarted = DU, this.onFinished = VU, this.onItemLanded = kU, this.now = MU, this.AZ = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var UU, oU;
        return null !== (UU = null === (oU = this.playing) || void 0 === oU ? void 0 : oU.view) && void 0 !== UU ? UU : null
      }
      getHeldCoins() {
        var UU, oU;
        let yU = 0;
        for (const qU of this.AZ) yU += qU.coins;
        return yU - (null !== (UU = null === (oU = this.playing) || void 0 === oU ? void 0 : oU.released) && void 0 !== UU ? UU : 0)
      }
      HT(UU) {
        "dailyRewardClaimed" !== UU.kind ? (this.queue.push(UU), this.NT()) : this.AZ.push({
          coins: UU.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      NT() {
        const UU = this.now();
        if (null === this.playing) return this.releaseUnshown(UU), void this.startNext(UU);
        const oU = this.playing,
          yU = UU - oU.startedAt,
          qU = oU.view.flyingCoins,
          RU = function(UU, oU) {
            let yU = 0;
            for (; yU < oU && Yy(yU, oU) <= UU;) yU++;
            return yU
          }(yU, qU);
        if (RU !== oU.landed) {
          for (let UU = RU - oU.landed > 2 ? RU - 1 : oU.landed; UU < RU; UU++) this.onCoinLanded(UU, qU);
          oU.landed = RU, oU.released = Math.round(oU.view.coins * RU / qU), this.onHeldCoinsChanged()
        }
        for (; oU.itemsLanded < oU.view.items.length && 2e3 + 160 * oU.itemsLanded + 630 <= yU;) this.onItemLanded(oU.itemsLanded), oU.itemsLanded++;
        yU >= oU.view.durationMs && (this.finish(), this.startNext(UU))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.AZ = [], this.MT(null)
      }
      startNext(UU) {
        if (0 === this.queue.length || this.isBusy()) return;
        const oU = this.queue.shift();
        this.token++;
        const yU = {
          token: this.token,
          day: oU.dailyRewardDay,
          coins: oU.dailyRewardCoins,
          items: oU.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: oU.dailyRewardDay === JU ? 24 : 14
        };
        this.playing = {
          view: yU,
          startedAt: UU,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.MT(yU), this.onStarted(yU)
      }
      finish() {
        this.AZ.shift(), this.playing = null, this.holdQuestPopups(!1), this.MT(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(UU) {
        if (this.queue.length > 0 || 0 === this.AZ.length) return;
        const oU = this.AZ.length;
        this.AZ = this.AZ.filter((oU => UU - oU.receivedAt < 6e4)), this.AZ.length !== oU && this.onHeldCoinsChanged()
      }
    }

    function Gy(UU, oU) {
      return 450 + 715 * UU / (oU - 1)
    }

    function Yy(UU, oU) {
      return Gy(UU, oU) + 650
    }
    const Qy = "skyblockMailboxView";
    class Ay {
      constructor(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.MT = UU, this.isBusy = oU, this.onStarted = yU, this.now = qU, this.waiting = [], this.playing = null, this.token = 0, this.itemName = UU => UU
      }
      getSnapshot() {
        var UU, oU;
        return null !== (UU = null === (oU = this.playing) || void 0 === oU ? void 0 : oU.view) && void 0 !== UU ? UU : null
      }
      setItemName(UU) {
        this.itemName = UU
      }
      HT(UU) {
        this.waiting.push(...UU.mailLetters), this.NT()
      }
      NT() {
        const UU = this.now();
        null !== this.playing && UU - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.MT(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(UU)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.MT(null)
      }
      start(UU) {
        const oU = this.waiting.slice(0, 3);
        this.token++;
        const yU = {
          token: this.token,
          letters: oU.map((UU => this.toView(UU))),
          more: this.waiting.length - oU.length,
          durationMs: 4500 + 700 * oU.length
        };
        this.waiting = [], this.playing = {
          view: yU,
          startedAt: UU
        }, this.MT(yU), this.onStarted(yU)
      }
      toView(UU) {
        return {
          coins: UU.mailCoins,
          items: UU.mailItems.map((UU => {
            var oU;
            return {
              itemName: UU.mailItemName,
              amount: UU.mailItemAmount,
              label: null !== (oU = UU.mailItemLabel) && void 0 !== oU ? oU : this.itemName(UU.mailItemName)
            }
          })),
          reasonKey: UU.mailReasonKey,
          reasonParams: UU.mailReasonParams
        }
      }
    }
    const Hy = "skyblockQuestGraphView",
      by = "skyblockDevQuestJump";

    function xy(UU) {
      if (0 === UU.length) return "";
      const oU = [`M ${UU[0].x} ${UU[0].y}`];
      for (let qU = 1; qU < UU.length - 1; qU++) {
        const yU = UU[qU + 1];
        oU.push(`Q ${UU[qU].x} ${UU[qU].y} ${(UU[qU].x+yU.x)/2} ${(UU[qU].y+yU.y)/2}`)
      }
      const yU = UU[UU.length - 1];
      return oU.push(`L ${yU.x} ${yU.y}`), oU.join(" ")
    }

    function Ny(UU, oU) {
      return UU < oU ? `${UU}|${oU}` : `${oU}|${UU}`
    }
    class zy extends ZU {
      constructor(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          VU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          kU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(UU, yU, qU), this.translate = oU, this.requestJump = RU, this.requestArrive = DU, this.storage = VU, this.now = kU, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = UU => {
          UU !== this.hoveredId && (this.hoveredId = UU, this.emit())
        }, this.jump = UU => {
          this.close(), this.requestJump(UU)
        }
      }
      HT(UU) {
        if (!this.Np)
          if ("graph" !== UU.kind) {
            if ("jumping" === UU.kind) {
              const oU = {
                questId: UU.graphQuestId,
                variation: UU.graphVariation,
                completes: UU.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(by, oU)
            }
          } else {
            const oU = ++this.graphCount;
            yU.e(137).then((() => yU(7908))).then((yU => {
              let {
                default: qU
              } = yU;
              this.Np || oU !== this.graphCount || (this.layout = function(UU, oU, yU) {
                var qU, RU;
                const DU = new UU.graphlib.Graph;
                DU.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), DU.setDefaultEdgeLabel((() => ({})));
                const VU = new Set;
                for (const nU of oU) VU.add(nU.graphQuestId), DU.setNode(nU.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const kU = yU.filter((UU => VU.has(UU.graphFromId) && VU.has(UU.graphToId) && UU.graphFromId !== UU.graphToId)),
                  MU = new Map;
                for (const nU of [...kU].sort(((UU, oU) => Number("awaits" === UU.graphEdgeKind) - Number("awaits" === oU.graphEdgeKind)))) {
                  const UU = Ny(nU.graphFromId, nU.graphToId);
                  MU.has(UU) || (MU.set(UU, nU), DU.setEdge(nU.graphFromId, nU.graphToId))
                }
                UU.layout(DU);
                const ZU = DU.graph();
                return {
                  width: Math.ceil(null !== (qU = ZU.width) && void 0 !== qU ? qU : 0),
                  height: Math.ceil(null !== (RU = ZU.height) && void 0 !== RU ? RU : 0),
                  nodes: oU.map((UU => {
                    var oU, yU;
                    const qU = DU.node(UU.graphQuestId);
                    return {
                      node: UU,
                      left: (null !== (oU = qU.x) && void 0 !== oU ? oU : 0) - 95,
                      top: (null !== (yU = qU.y) && void 0 !== yU ? yU : 0) - 26
                    }
                  })),
                  edges: kU.map((UU => {
                    var oU;
                    const yU = MU.get(Ny(UU.graphFromId, UU.graphToId)),
                      qU = null !== (oU = DU.edge(yU.graphFromId, yU.graphToId).points) && void 0 !== oU ? oU : [];
                    return {
                      edge: UU,
                      key: `${UU.graphFromId}|${UU.graphToId}|${UU.graphEdgeKind}`,
                      path: xy(yU.graphFromId === UU.graphFromId ? qU : [...qU].reverse())
                    }
                  })),
                  plans: new Map(oU.map((UU => [UU.graphQuestId, new Set([UU.graphQuestId, ...UU.graphPlanIds])])))
                }
              }(qU, UU.graphNodes, UU.graphEdges), this.show())
            })).catch((UU => {
              console.error("The quest graph could not be laid out", UU)
            }))
          }
      }
      resumeJump(UU) {
        const oU = this.storage.getItem(by);
        this.storage.removeItem(by), null === oU || oU.variation !== UU || this.now() - oU.departedAt > 6e4 || this.requestArrive(oU.questId, oU.completes)
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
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
        var UU, oU;
        return null !== (UU = null === this.hoveredId || null === (oU = this.layout) || void 0 === oU ? void 0 : oU.plans.get(this.hoveredId)) && void 0 !== UU ? UU : new Set
      }
      buildSnapshot() {
        const UU = this.layout;
        if (null === UU) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const oU = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: UU.width,
          height: UU.height,
          nodes: UU.nodes.map((UU => {
            let {
              node: yU,
              left: qU,
              top: RU
            } = UU;
            return {
              id: yU.graphQuestId,
              name: this.translate(yU.graphNameKey),
              detail: null === yU.graphGiverName ? yU.graphZoneId : `${yU.graphGiverName} \xb7 ${yU.graphZoneId}`,
              state: yU.graphState,
              left: qU,
              top: RU,
              inPlan: oU.has(yU.graphQuestId),
              hovered: yU.graphQuestId === this.hoveredId
            }
          })),
          edges: UU.edges.map((UU => {
            let {
              edge: yU,
              key: qU,
              path: RU
            } = UU;
            return {
              key: qU,
              kind: yU.graphEdgeKind,
              path: RU,
              inPlan: oU.has(yU.graphFromId) && oU.has(yU.graphToId)
            }
          })),
          planning: oU.size > 0
        }
      }
    }
    var vy = yU(39929);
    const ty = 250,
      gy = 2150,
      Ly = -2.8,
      Iy = 2.2,
      By = -27,
      jy = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Sy = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      dy = Math.round(50 + 1e3 * (Sy.delay + Sy.period / 2)),
      uy = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Xy = Array.from({
        length: 26
      }, ((UU, oU) => {
        const yU = 2.39996 * oU,
          qU = .5 + .618034 * oU % 1 * .23,
          RU = oU % 3 !== 2;
        return {
          rune: RU ? uy[7 * oU % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(yU)*qU).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(yU)*qU).toFixed(3)})`,
            "--spin": 40 * (oU % 5 - 2) + "deg",
            "--size": (RU ? 1 + oU % 4 * .2 : .3 + oU % 2 * .15) + "rem",
            "--duration": `${(1.8+7*oU%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*oU%3).toFixed(2)}s`
          }
        }
      }));

    function Ey(UU, oU) {
      return Array.from({
        length: 30 + 3 * UU + (oU ? 10 : 0)
      }, ((UU, oU) => {
        const yU = oU < 4,
          qU = yU ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          RU = yU ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          DU = yU ? 2.2 : .6 + Math.random(),
          VU = yU ? .3 : Math.random() < .5 ? .16 : .24,
          kU = yU ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": qU,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${RU.toFixed(2)}rem`,
          "--length": `${DU.toFixed(2)}rem`,
          "--width": `${VU}rem`,
          "--duration": `${Math.round(kU)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Wy(UU) {
      let {
        zeta: oU,
        period: yU
      } = UU;
      const qU = 2 * Math.PI / yU;
      return {
        w: qU,
        decay: oU * qU / Math.sqrt(1 - oU * oU)
      }
    }
    let cy = !1;

    function iy() {
      if (cy) return;
      cy = !0;
      const UU = document.createElement("style");
      UU.textContent = function() {
        const UU = Wy(jy),
          oU = Wy(Sy),
          yU = oU => Math.exp(-UU.decay * oU) * Math.sin(UU.w * oU),
          qU = yU(Math.atan(UU.w / UU.decay) / UU.w),
          RU = .25,
          DU = 2.15,
          VU = Math.round(215),
          kU = [];
        for (let MU = 0; MU <= VU; MU++) {
          const UU = MU / VU * DU;
          let ZU = Math.sin(Math.min(UU, RU) / RU * Math.PI / 2) ** 2,
            nU = 0,
            TU = 1,
            hU = 1 - .2 * ZU,
            PU = 1;
          if (UU >= RU) {
            const VU = UU - RU,
              kU = Math.max(0, VU - .05);
            ZU = Math.exp(-kU / .05), nU = yU(kU + jy.lead * (1 - Math.exp(-kU / jy.rush))) / qU;
            const MU = kU - Sy.delay,
              pU = MU <= 0 ? 0 : 1 - Math.exp(-oU.decay * MU) * (Math.cos(oU.w * MU) + oU.decay / oU.w * Math.sin(oU.w * MU)),
              mU = Math.max(0, (UU - 1.77) / (DU - 1.77));
            TU = (1 + (Sy.to - 1) * pU) * (1 + .08 * mU), hU = 1.1 + 1.5 * Math.exp(-VU / .07) + .3 * Math.exp(-(((1e3 * VU - dy) / 100) ** 2)) + .8 * mU, PU = 1 - mU ** 1.5
          }
          const pU = .15 * ZU + Ly * nU,
            mU = -.1 * ZU + Iy * nU,
            CU = 3 * ZU + By * nU;
          kU.push(`${(MU/VU*100).toFixed(3)}% { opacity: ${PU.toFixed(3)}; transform: translate(${pU.toFixed(3)}rem, ${mU.toFixed(3)}rem) rotate(${CU.toFixed(2)}deg) scale(${TU.toFixed(3)}); filter: brightness(${hU.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${kU.join(" ")} }`
      }(), document.head.append(UU)
    }
    const fy = "skyblockForgeView",
      Uq = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class oq extends ZU {
      constructor(UU, oU, yU, RU, DU) {
        super(UU, yU, RU), this.translate = oU, this.requestForge = DU, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (UU, oU) => {
          var yU, qU;
          null !== this.forging || (null !== (yU = this.owned[(0, vy.o)(oU, UU)]) && void 0 !== yU ? yU : 0) <= 0 || (this.selected[UU] = this.selected[UU] === oU ? null : oU, this.status = null, null === (qU = this.onPartSelected) || void 0 === qU || qU.call(this), this.emit())
        }, this.forge = UU => {
          var oU, yU;
          const RU = this.selectedParts();
          if (null === RU || this.awaitingReply || null !== this.forging || !this.open) return;
          const DU = (0, vy.k)(RU);
          if (null === DU || DU.coalCost > this.coal) return;
          const VU = this.preview(DU),
            kU = null !== (oU = null === (yU = this.onForgeStarted) || void 0 === yU ? void 0 : yU.call(this, VU.tier, VU.named, UU)) && void 0 !== oU ? oU : () => {};
          if (this.dropArrival(), UU) {
            const UU = {
              id: ++this.forgeId,
              preview: VU,
              timers: [],
              stopSounds: kU,
              landed: !1,
              reply: null
            };
            UU.timers.push(setTimeout((() => {
              UU.landed = !0, null !== UU.reply && (this.apply(UU.reply), UU.reply = null, this.emit())
            }), ty), setTimeout((() => {
              this.finishForge(UU)
            }), gy)), this.forging = UU
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), qU.b), this.emit(), this.requestForge(RU)
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        var oU;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.forgeMessageKind) return this.dropForge(), this.apply(UU), this.status = null, this.show(), void(null === (oU = this.onOpened) || void 0 === oU || oU.call(this));
        const yU = this.forging;
        if (null !== yU && null !== UU.forgeRefusalKey) this.dropForge();
        else if (null !== yU && !yU.landed) return void(yU.reply = UU);
        this.apply(UU), this.emit()
      }
      apply(UU) {
        if (this.owned = UU.forgeOwnedParts, this.coal = UU.forgeCoalOwned, this.keepSelectionOwned("open" === UU.forgeMessageKind), null !== UU.forgeForgedSwordId) {
          var oU;
          const yU = (0, vy.k)(UU.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (oU = null === yU || void 0 === yU ? void 0 : yU.displayName) && void 0 !== oU ? oU : ""
            }
          }
        } else null !== UU.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: UU.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(UU) {
        var oU;
        this.forging = null;
        const yU = this.selectedParts(),
          qU = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: UU.id,
          sameSword: null !== yU && (null === (oU = (0, vy.k)(yU)) || void 0 === oU ? void 0 : oU.displayName) === UU.preview.name,
          timer: qU
        }, this.emit()
      }
      dropForge() {
        const UU = this.forging;
        if (null !== UU) {
          this.forging = null;
          for (const oU of UU.timers) clearTimeout(oU);
          UU.stopSounds(), null !== UU.reply && this.apply(UU.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var UU, oU, yU;
        const qU = this.selectedParts(),
          RU = null === qU ? null : (0, vy.k)(qU),
          DU = null !== (UU = null === (oU = this.forging) || void 0 === oU ? void 0 : oU.preview) && void 0 !== UU ? UU : null === RU ? null : this.preview(RU);
        return {
          enabled: this.received,
          open: this.open,
          slots: vy.j.map((UU => ({
            kind: UU,
            label: this.translate(Uq[UU]),
            parts: this.partsFor(UU)
          }))),
          coalOwned: this.coal,
          preview: DU,
          unformedSword: vy.g[null !== (yU = this.selected.Blade) && void 0 !== yU ? yU : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((UU => UU > 0)),
          canForge: null !== DU && !DU.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(UU) {
        return {
          name: UU.displayName,
          lore: UU.lore,
          baseSword: UU.baseSword,
          enchantmentTier: UU.enchantmentTier,
          tier: Number(UU.enchantmentTier.slice(-1)),
          named: UU.named,
          stats: this.stats(UU),
          effects: UU.effects,
          coalCost: UU.coalCost,
          coalShort: null === this.forging && UU.coalCost > this.coal
        }
      }
      partsFor(UU) {
        const oU = [];
        for (const qU of vy.f) {
          var yU;
          const RU = (0, vy.o)(qU, UU),
            DU = null !== (yU = this.owned[RU]) && void 0 !== yU ? yU : 0;
          DU > 0 && oU.push({
            material: qU,
            itemName: RU,
            owned: DU,
            selected: this.selected[UU] === qU,
            placeholder: !1
          })
        }
        if (0 === oU.length) {
          const yU = vy.f[0];
          oU.push({
            material: yU,
            itemName: (0, vy.o)(yU, UU),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return oU
      }
      stats(UU) {
        const oU = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${UU.powerMultiplier.toFixed(2)}`,
          better: UU.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${UU.damageMultiplier.toFixed(2)}`,
          better: UU.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/UU.cooldownMultiplier).toFixed(2)}`,
          better: UU.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${UU.knockbackMultiplier.toFixed(2)}`,
          better: UU.knockbackMultiplier > 1
        }];
        return UU.reachBonus > 0 && oU.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${UU.reachBonus.toFixed(1)}`,
          better: !0
        }), UU.damageReduction > 0 && oU.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*UU.damageReduction)}%`,
          better: !0
        }), oU
      }
      selectedParts() {
        const {
          Blade: UU,
          Guard: oU,
          Handle: yU
        } = this.selected;
        return null === UU || null === oU || null === yU ? null : {
          blade: UU,
          guard: oU,
          handle: yU
        }
      }
      keepSelectionOwned(UU) {
        for (const yU of vy.j) {
          var oU;
          const qU = this.selected[yU];
          if (null !== qU && (null !== (oU = this.owned[(0, vy.o)(qU, yU)]) && void 0 !== oU ? oU : 0) > 0) continue;
          if (!UU) {
            this.selected[yU] = null;
            continue
          }
          const RU = [...vy.f].reverse().find((UU => {
            var oU;
            return (null !== (oU = this.owned[(0, vy.o)(UU, yU)]) && void 0 !== oU ? oU : 0) > 0
          }));
          this.selected[yU] = null !== RU && void 0 !== RU ? RU : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const yq = "skyblockSmugglerView",
      qq = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Rq extends ZU {
      constructor(UU, oU, yU, RU, DU) {
        super(UU, yU, RU), this.translate = oU, this.requestBuy = DU, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = UU => UU, this.onBought = null, this.buy = UU => {
          const oU = this.deals[UU];
          void 0 !== oU && !this.awaitingReply && this.open && !this.soldOut.has(UU) && this.canAfford(oU) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), qU.b), this.emit(), this.requestBuy(this.day, UU))
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        if (this.received = !0, this.day = UU.smugglerDay, this.deals = UU.smugglerDeals, this.rivets = UU.smugglerRivetsOwned, this.crests = UU.smugglerCrestsOwned, this.soldOut = new Set(UU.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + UU.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = UU.smugglerBoughtSlot, null !== UU.smugglerBoughtSlot) {
          var oU, yU;
          const qU = this.deals[UU.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === qU ? "" : this.dealName(qU),
              amount: String(null !== (oU = null === qU || void 0 === qU ? void 0 : qU.smugglerDealAmount) && void 0 !== oU ? oU : 0)
            }
          }, this.boughtCount++, null === (yU = this.onBought) || void 0 === yU || yU.call(this)
        } else null !== UU.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: UU.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(UU, oU, yU) {
        this.translate = UU, void 0 !== yU && (this.itemName = yU), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(UU) {
        if (null !== UU.smugglerDealUniqueName) return UU.smugglerDealUniqueName;
        const oU = qq[UU.smugglerDealItem];
        return void 0 === oU ? this.itemName(UU.smugglerDealItem) : this.translate(oU)
      }
      canAfford(UU) {
        return UU.smugglerDealRivets <= this.rivets && UU.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((UU, oU) => ({
            slot: oU,
            itemName: UU.smugglerDealItem,
            displayName: this.dealName(UU),
            enchantmentTier: UU.smugglerDealEnchantmentTier,
            amount: UU.smugglerDealAmount,
            rivets: UU.smugglerDealRivets,
            crests: UU.smugglerDealCrests,
            soldOut: this.soldOut.has(oU),
            justBought: this.boughtSlot === oU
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
    const Dq = "skyblockPassageView",
      Vq = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function kq(UU, oU) {
      return UU(Vq[oU])
    }

    function Mq(UU, oU, yU, qU) {
      const RU = Math.ceil((yU - qU) / 864e5),
        DU = kq(UU, oU);
      return RU > 1 ? UU("skyblockGame:passageNextDays", {
        phase: DU,
        days: String(RU)
      }) : UU("skyblockGame:passageNextSoon", {
        phase: DU
      })
    }
    class Zq extends ZU {
      constructor(UU, oU, yU, qU) {
        let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(UU, yU, qU), this.translate = oU, this.now = RU, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = UU => UU, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        this.message = UU, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(UU, oU, yU) {
        this.translate = UU, void 0 !== yU && (this.itemName = yU), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(UU) {
        return {
          itemName: UU.passageFish,
          displayName: this.itemName(UU.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(UU.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const UU = this.message;
        return null === UU ? {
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
          phase: UU.passagePhase,
          phaseName: kq(this.translate, UU.passagePhase),
          visitors: UU.passageVisitors.map((UU => this.describe(UU))),
          resting: this.describe(UU.passageResting),
          nextPhase: UU.passageNextPhase,
          next: Mq(this.translate, UU.passageNextPhase, UU.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const nq = "skyblockKeepersChairView";
    class Tq extends ZU {
      constructor(UU, oU, yU, RU, DU) {
        let VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(UU, yU, RU), this.translate = oU, this.requestAim = DU, this.now = VU, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = UU => UU, this.aim = UU => {
          !this.awaitingReply && this.open && this.atChair && UU !== this.favoured && (null === UU || this.islands.some((oU => oU.keepersChairIslandId === UU && oU.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), qU.b), this.emit(), this.requestAim(UU))
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        var oU, yU;
        this.received = !0;
        const qU = this.favoured,
          RU = this.atChair;
        var DU;
        return this.islands = UU.keepersChairIslands, this.favoured = UU.keepersChairFavoured, this.passage = null !== (oU = UU.keepersChairPassage) && void 0 !== oU ? oU : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (yU = UU.keepersChairAtChair) || void 0 === yU || yU, "place" === UU.keepersChairMessageKind ? (!RU && this.atChair && "refused" === (null === (DU = this.status) || void 0 === DU ? void 0 : DU.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== UU.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: UU.keepersChairRefusalKey,
          island: null
        } : this.favoured !== qU && (this.status = null === this.favoured ? {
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
      receivePassage(UU) {
        this.received && (this.passage = UU, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(UU, oU, yU) {
        this.translate = UU, void 0 !== yU && (this.itemName = yU), this.emit()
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
      islandName(UU) {
        const oU = this.islands.find((oU => oU.keepersChairIslandId === UU));
        return void 0 === oU ? UU : this.translate(oU.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const UU = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          oU = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((UU => {
            const oU = UU.keepersChairFeaturedFish;
            return {
              id: UU.keepersChairIslandId,
              name: this.translate(UU.keepersChairIslandNameKey),
              relit: UU.keepersChairIslandRelit,
              featuredFish: null === oU ? null : {
                itemName: oU,
                displayName: this.itemName(oU)
              },
              favoured: UU.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === UU ? null : {
            tone: UU.tone,
            text: this.translate(UU.key, null === UU.island ? void 0 : {
              island: this.islandName(UU.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === oU ? null : {
            phase: oU.keepersChairPassagePhase,
            phaseName: kq(this.translate, oU.keepersChairPassagePhase),
            nextPhase: oU.keepersChairPassageNextPhase,
            next: Mq(this.translate, oU.keepersChairPassageNextPhase, oU.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const hq = "skyblockReachLogView",
      Pq = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      pq = "Caught Fish",
      mq = [1, 2, 4];

    function Cq(UU, oU) {
      return UU.map((UU => ({
        ...UU,
        reachLogPageFish: UU.reachLogPageFish.map((UU => ({
          ...UU,
          reachLogFishFresh: oU(UU)
        })))
      })))
    }
    class wq extends ZU {
      constructor(UU, oU, yU, RU, DU) {
        super(UU, yU, RU), this.translate = oU, this.requestOpen = DU, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = UU => UU, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), qU.b), this.emit(), this.requestOpen()))
        }, this.selectPage = UU => {
          this.pages.some((oU => oU.reachLogIslandId === UU)) && (this.selected = UU, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        if (this.received = !0, "status" === UU.reachLogMessageKind) return !0 === UU.reachLogNews && this.markNews(), this.serverFresh = UU.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const oU = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== UU.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Cq(UU.reachLogPages, (UU => UU.reachLogFishFresh || this.heldFresh.has(UU.reachLogFishItem))), this.letGoShown = UU.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, oU) this.showPages();
          else {
            for (const UU of this.pages)
              for (const oU of UU.reachLogPageFish) oU.reachLogFishFresh && this.heldFresh.add(oU.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(UU, oU, yU) {
        this.translate = UU, this.pageViews = null, void 0 !== yU && (this.itemName = yU), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Cq(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var UU, oU, yU, qU;
        const RU = this.pages.find((UU => UU.reachLogPageFish.some((UU => UU.reachLogFishFresh))));
        if (void 0 !== RU) return RU.reachLogIslandId;
        if (null !== this.selected && this.pages.some((UU => UU.reachLogIslandId === this.selected))) return this.selected;
        return null !== (UU = null !== (oU = null === (yU = this.pages.filter((UU => UU.reachLogIslandAwake)).at(-1)) || void 0 === yU ? void 0 : yU.reachLogIslandId) && void 0 !== oU ? oU : null === (qU = this.pages[0]) || void 0 === qU ? void 0 : qU.reachLogIslandId) && void 0 !== UU ? UU : null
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
        return this.pages.map((UU => {
          var oU;
          return {
            id: UU.reachLogIslandId,
            name: this.translate(UU.reachLogIslandNameKey),
            awake: UU.reachLogIslandAwake,
            gold: UU.reachLogPageGold,
            caught: UU.reachLogPageFish.filter((UU => UU.reachLogFishCaught && !UU.reachLogFishVisitor)).length,
            total: UU.reachLogPageFish.filter((UU => !UU.reachLogFishVisitor)).length,
            fish: UU.reachLogPageFish.map((UU => {
              const oU = UU.reachLogFishBestKg;
              return {
                itemName: UU.reachLogFishItem,
                name: UU.reachLogFishCaught ? this.itemName(UU.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: UU.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / UU.reachLogFishChance))
                }),
                best: UU.reachLogFishCaught ? null === oU ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: oU.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: UU.reachLogFishMarks,
                ribbons: mq.map((oU => 0 !== (UU.reachLogFishRibbons & oU))),
                glimmer: 0 !== (8 & UU.reachLogFishRibbons),
                halo: 0 !== (32 & UU.reachLogFishRibbons),
                fresh: UU.reachLogFishFresh,
                visitor: UU.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (oU = UU.reachLogPageReturner) && void 0 !== oU ? oU : null)
          }
        }))
      }
      buildReturner(UU) {
        return null === UU ? null : {
          itemName: UU.reachLogReturnerFishItem,
          line: this.translate(UU.reachLogReturnerLineKey, {
            name: this.translate(UU.reachLogReturnerNameKey),
            trinket: this.translate(UU.reachLogReturnerTrinketKey)
          }),
          back: UU.reachLogReturnerBack
        }
      }
      receivePassagePhase(UU) {
        null !== this.passagePhase && this.passagePhase !== UU && (this.pagesCurrent = !1), this.passagePhase = UU
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Kq = "skyblockLampLightView";
    class Fq {
      constructor(UU, oU, yU) {
        this.MT = UU, this.translate = oU, this.requestCommand = yU, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Np = !1, this.getSnapshot = () => this.snapshot, this.setRelease = UU => {
          UU ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = UU => {
          this.send("buy", UU)
        }, this.socket = UU => {
          this.send("socket", null !== UU && void 0 !== UU ? UU : xU)
        }, this.wearTint = UU => {
          this.send("tint", null !== UU && void 0 !== UU ? UU : xU)
        }, this.setSituation = UU => {
          this.situation = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        if (this.message = UU, null !== UU.lampLightShop && (this.shop = UU.lampLightShop), "open" === UU.lampLightKind && (this.refusalKey = null), "reply" === UU.lampLightKind) {
          var oU, yU;
          const DU = UU.lampLightReplyTag,
            VU = null !== DU && DU === (null === (oU = this.pendingOff) || void 0 === oU ? void 0 : oU.tag);
          var qU, RU;
          if (VU ? this.settleOff() : null !== DU && DU === (null === (yU = this.pending) || void 0 === yU ? void 0 : yU.tag) && this.settleReply(), this.refusalKey = UU.lampLightRefusalKey, null !== UU.lampLightBought && !VU) this.sparkle = {
            id: UU.lampLightBought,
            count: (null !== (qU = null === (RU = this.sparkle) || void 0 === RU ? void 0 : RU.count) && void 0 !== qU ? qU : 0) + 1
          }
        }
        UU.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === UU.lampLightKind && (this.lastGained = UU.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(UU) {
        UU !== this.atChair && (this.atChair = UU, UU && (this.refusalKey = null), this.emit())
      }
      setTranslator(UU, oU) {
        this.translate = UU, this.locale = null !== oU && void 0 !== oU ? oU : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Np = !0
      }
      send(UU, oU) {
        var yU;
        null === this.pending && "ready" === (null === (yU = this.message) || void 0 === yU ? void 0 : yU.lampLightStatus) && this.atChair && (this.pending = this.request(UU, oU, (() => {
          this.pending = null
        })), this.emit())
      }
      request(UU, oU, yU) {
        const RU = ++this.lastTag,
          DU = setTimeout((() => {
            yU(), this.emit()
          }), qU.b);
        return this.requestCommand({
          lampLightVerb: UU,
          lampLightChoice: oU,
          lampLightCommandTag: RU
        }), {
          tag: RU,
          timeout: DU
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Np || (this.snapshot = this.buildSnapshot(), this.MT(this.snapshot))
      }
      formatLight(UU) {
        return Math.floor(UU).toLocaleString(this.locale)
      }
      formatPercent(UU) {
        const oU = 100 * UU;
        return oU >= 10 ? Math.round(oU).toLocaleString(this.locale) : oU.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(UU, oU) {
        if ("bite" === UU) return this.translate("skyblockGame:lampLightBite", {
          seconds: (oU.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === UU) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(oU.lampLightRareChance)
        });
        if ("notice" === UU) return null === oU.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(oU.lampLightNoticeChance)
        });
        const yU = "meter" === UU ? oU.lampLightMeterCatches : oU.lampLightBloomCatches;
        return null === yU ? null : this.translate("meter" === UU ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(yU))
        })
      }
      oddsLines(UU, oU) {
        const yU = (UU, oU) => {
            var yU;
            return null !== (yU = {
              bite: oU.lampLightBiteMs,
              rare: oU.lampLightRareChance,
              meter: oU.lampLightMeterCatches,
              bloom: oU.lampLightBloomCatches,
              notice: oU.lampLightNoticeChance
            } [UU]) && void 0 !== yU ? yU : 0
          },
          qU = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          RU = [];
        for (const DU of ["bite", "rare", "meter", "bloom", "notice"]) {
          const VU = this.formatOdds(DU, UU),
            kU = this.formatOdds(DU, oU);
          if (null === VU || null === kU || "bite" !== DU && "rare" !== DU && VU === kU) continue;
          const MU = yU(DU, oU) - yU(DU, UU),
            ZU = qU[DU] ? MU < 0 : MU > 0;
          RU.push({
            label: DU,
            before: VU,
            after: kU,
            tone: VU === kU ? "same" : ZU ? "better" : "worse"
          })
        }
        return RU
      }
      charmView(UU, oU, yU) {
        const qU = UU.lampLightCharmId.charAt(0).toUpperCase() + UU.lampLightCharmId.slice(1),
          RU = "bloom" === this.situation;
        return {
          id: UU.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${qU}`),
          effect: this.translate(`skyblockGame:lampLightCharm${qU}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(UU.lampLightCharmCost)
          }),
          owned: UU.lampLightCharmOwned,
          affordable: yU >= UU.lampLightCharmCost,
          socketed: oU.lampLightSocketed === UU.lampLightCharmId,
          lines: this.oddsLines(RU ? oU.lampLightBareBloom : oU.lampLightBareOpen, RU ? UU.lampLightCharmBloom : UU.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var UU, oU, yU, qU;
        const RU = this.message,
          DU = "ready" === (null === RU || void 0 === RU ? void 0 : RU.lampLightStatus) ? this.shop : null,
          VU = null !== (UU = null === RU || void 0 === RU ? void 0 : RU.lampLightBalance) && void 0 !== UU ? UU : 0,
          kU = this.atChair,
          MU = "loading" === (null === RU || void 0 === RU ? void 0 : RU.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === RU || void 0 === RU ? void 0 : RU.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          ZU = "ready" !== (null === RU || void 0 === RU ? void 0 : RU.lampLightStatus) || kU ? null !== (oU = this.refusalKey) && void 0 !== oU ? oU : MU : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== RU && "locked" !== RU.lampLightStatus,
          status: null !== (yU = null === RU || void 0 === RU ? void 0 : RU.lampLightStatus) && void 0 !== yU ? yU : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(VU)
          }),
          releasing: null !== (qU = null === RU || void 0 === RU ? void 0 : RU.lampLightReleasing) && void 0 !== qU && qU,
          gained: null === RU || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === RU || void 0 === RU ? void 0 : RU.lampLightStatus) && kU && null === this.pending,
          situation: this.situation,
          shop: null === DU ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: DU.lampLightOddsRod,
              island: this.translate(DU.lampLightIslandNameKey)
            }),
            heldRod: null !== DU.lampLightHeldRod,
            charms: DU.lampLightCharms.map((UU => this.charmView(UU, DU, VU))),
            tints: DU.lampLightTints.map((UU => {
              const oU = UU.lampLightTintId,
                [yU, qU, RU] = UU.lampLightTintColour;
              return {
                id: oU,
                name: this.translate(`skyblockGame:lampLightTint${oU.charAt(0).toUpperCase()}${oU.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(UU.lampLightTintCost)
                }),
                owned: UU.lampLightTintOwned,
                affordable: VU >= UU.lampLightTintCost,
                wearing: DU.lampLightTint === oU,
                colour: `rgb(${yU}, ${qU}, ${RU})`
              }
            })),
            wearingIslandColours: null === DU.lampLightTint
          },
          notice: null === ZU ? null : this.translate(ZU),
          sparkle: this.sparkle
        }
      }
    }
    const eq = "skyblockMagmawardView";
    class lq {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.MT = UU, this.now = oU, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = IU.map((() => 0)), this.wornAt = IU.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      HT(UU) {
        var oU, yU;
        const qU = IU.map(((oU, yU) => !0 === UU.magmawardPiecesWorn[yU]));
        if (!qU.includes(!0)) return this.snapshot = null, void this.MT(null);
        const RU = this.now(),
          DU = this.snapshot;
        null === DU && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const VU = UU.magmawardFuelCarried,
          kU = !qU.includes(!1);
        let MU = null !== (oU = null === DU || void 0 === DU ? void 0 : DU.pulse) && void 0 !== oU ? oU : null,
          ZU = null !== (yU = null === DU || void 0 === DU ? void 0 : DU.flare) && void 0 !== yU ? yU : null;
        UU.magmawardFuelBurned ? (MU = "burn", ZU = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = RU, this.flareAt = RU) : null !== DU && VU > DU.fuel && (MU = "gain", this.pulseToken++, this.pulseAt = RU), kU && null !== DU && !DU.fullSet && (ZU = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = RU, this.setLitAt = RU);
        const nU = IU.map(((UU, oU) => (qU[oU] && null !== DU && !DU.pieces[oU].worn && (this.wornTokens[oU]++, this.wornAt[oU] = RU), {
          itemName: UU,
          worn: qU[oU],
          wornToken: this.wornTokens[oU],
          justWorn: qU[oU] && this.isPlaying(this.wornAt[oU], RU)
        })));
        this.snapshot = {
          pieces: nU,
          wornCount: qU.filter(Boolean).length,
          fullSet: kU,
          fuel: VU,
          fuelState: VU <= 0 ? "empty" : VU <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, RU) ? MU : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, RU) ? ZU : null,
          flareToken: this.flareToken,
          setLit: kU && this.isPlaying(this.setLitAt, RU),
          setLitToken: this.setLitToken
        }, this.MT(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.MT(null)
      }
      isPlaying(UU, oU) {
        return oU - UU < 1200
      }
    }
    const sq = "skyblockGlowtideView";
    class rq {
      constructor(UU) {
        this.MT = UU, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = UU => {
          this.arrow = UU, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      HT(UU) {
        this.bloom = UU.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.MT(null))
      }
      afterRender(UU, oU) {
        const yU = this.bloom;
        if (null === yU || null === UU) return;
        const qU = yU.glowtideBloomX - UU[0],
          RU = yU.glowtideBloomZ - UU[2],
          DU = Math.hypot(qU, RU),
          VU = this.snapshot,
          kU = null !== VU && void 0 !== VU && VU.inRange ? 1 : 0,
          MU = DU <= 12.5 + kU && UU[1] - yU.glowtideBloomY <= 10 + kU;
        !MU || null !== VU && void 0 !== VU && VU.inRange || this.inRangeToken++;
        const ZU = {
          colour: yU.glowtideBloomColour,
          inRange: MU,
          distance: Math.round(DU),
          inRangeToken: this.inRangeToken
        };
        (null === VU || ZU.colour !== VU.colour || ZU.inRange !== VU.inRange || !MU && ZU.distance !== VU.distance) && (this.snapshot = ZU, this.MT(ZU));
        const nU = hU.d.computeShortestRotation(oU, (0, hU._b)([qU, 0, RU]));
        null === this.arrow || Math.abs(nU - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${nU}rad)`, this.arrowTurn = nU)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.MT(null)
      }
    }
    const aq = "skyblockGlowMeterView";
    class Oq {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.MT = UU, this.now = oU, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      HT(UU) {
        const oU = this.now(),
          {
            glowMeterFill: yU,
            glowMeterCapacity: qU
          } = UU,
          RU = yU >= qU,
          DU = this.snapshot;
        null !== DU && (RU && !DU.full && (this.fullToken++, this.fullAt = oU), DU.full && !RU ? (this.burstToken++, this.burstAt = oU) : yU > DU.fill && (this.gainToken++, this.gainAt = oU)), this.snapshot = {
          fill: yU,
          capacity: qU,
          ratio: Math.min(1, Math.max(0, yU / qU)),
          full: RU,
          rares: UU.glowMeterRares,
          ready: RU && this.isPlaying(this.fullAt, oU),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, oU),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, oU),
          gainToken: this.gainToken
        }, this.MT(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.MT(null)
      }
      isPlaying(UU, oU) {
        return oU - UU < 2e3
      }
    }
    const Jq = "skyblockHushWaitView";
    class Gq {
      constructor(UU) {
        this.MT = UU, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      HT(UU) {
        let {
          hushWaitMs: oU,
          hushWaitTotalMs: yU,
          hushWaitLines: qU
        } = UU;
        if (this.clearTimers(), this.token++, 0 === qU.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (oU <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: qU[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const RU = Math.max(null !== yU && void 0 !== yU ? yU : oU, oU),
          DU = RU - oU,
          VU = UU => RU * UU / qU.length,
          kU = UU => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: RU,
              elapsedMs: DU,
              line: qU[UU],
              lineIndex: UU
            })
          };
        let MU = 0;
        for (; MU + 1 < qU.length && VU(MU + 1) <= DU;) MU++;
        kU(MU);
        for (let ZU = MU + 1; ZU < qU.length; ZU++) this.later(VU(ZU) - DU, (() => {
          kU(ZU)
        }));
        this.later(oU, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(UU) {
        this.snapshot = UU, this.MT(UU)
      }
      later(UU, oU) {
        this.timers.push(setTimeout(oU, UU))
      }
      clearTimers() {
        for (const UU of this.timers) clearTimeout(UU);
        this.timers = []
      }
    }
    const Yq = "skyblockTideChartsView",
      Qq = 36e5,
      Aq = 864e5;

    function Hq(UU, oU, yU) {
      const [qU, RU, DU, VU] = UU.tideChartArea, kU = Math.floor(oU), MU = Math.floor(yU);
      return kU >= qU && kU <= DU && MU >= RU && MU <= VU
    }

    function bq(UU, oU, yU) {
      const [qU, RU, DU, VU] = UU.tideChartWater;
      return function(UU, oU, yU, qU, RU, DU) {
        const VU = 4 - BU(Math.floor(RU) - (UU - yU), yU);
        return 5 * BU(Math.floor(DU) - (oU - qU), qU) + VU
      }(qU, RU, DU, VU, oU, yU)
    }

    function xq(UU, oU, yU) {
      const qU = UU.tideCharts;
      for (let RU = 0; RU < qU.length; RU++)
        if (Hq(qU[RU], oU, yU)) return qU[RU];
      return null
    }

    function Nq(UU, oU, yU) {
      const qU = Math.max(0, oU - yU);
      return qU > Aq ? UU("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(qU / Aq))
      }) : qU > Qq ? UU("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(qU / Qq))
      }) : UU("skyblockGame:tideChartsTurnSoon")
    }
    class zq extends ZU {
      constructor(UU, oU, yU, qU) {
        let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(UU, yU, qU), this.translate = oU, this.now = RU, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.OP = UU => {
          this.picked = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        const oU = this.message;
        if (null !== oU)
          for (const qU of UU.tideCharts) {
            var yU;
            const UU = oU.tideCharts.find((UU => UU.tideChartIsland === qU.tideChartIsland)),
              RU = qU.tideChartLit & ~(null !== (yU = null === UU || void 0 === UU ? void 0 : UU.tideChartLit) && void 0 !== yU ? yU : 0);
            void 0 !== UU && 0 !== RU && (this.pulse = {
              island: qU.tideChartIsland,
              cells: RU,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = UU, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(UU, oU) {
        var yU;
        const qU = null === this.message || Number.isNaN(UU) ? null : xq(this.message, UU, oU),
          RU = null !== (yU = null === qU || void 0 === qU ? void 0 : qU.tideChartIsland) && void 0 !== yU ? yU : null,
          DU = null === qU ? -1 : function(UU, oU, yU) {
            const [qU, RU, DU, VU] = UU.tideChartWater;
            return function(UU, oU, yU, qU, RU, DU, VU) {
              return ((RU - UU) / (yU + VU)) ** 2 + ((DU - oU) / (qU + VU)) ** 2 <= 1
            }(qU, RU, DU, VU, oU, yU, 2) ? bq(UU, oU, yU) : -1
          }(qU, UU, oU);
        return (RU !== this.hereIsland || DU !== this.hereCell) && (this.hereIsland = RU, this.hereCell = DU, null !== RU && (this.lastIsland = RU), !0)
      }
      afterRender(UU) {
        if (null === this.message) return;
        this.lastX = null === UU ? Number.NaN : UU[0], this.lastZ = null === UU ? Number.NaN : UU[2];
        const oU = this.locate(this.lastX, this.lastZ),
          yU = this.expirePulses();
        (oU || yU || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const UU = this.now();
        return !(!this.open || UU - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = UU, Nq(this.translate, this.message.tideChartTurnsInMs, UU - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(UU, oU) {
        const yU = null === this.message ? null : xq(this.message, UU, oU);
        if (null === yU) return;
        const qU = bq(yU, UU, oU);
        0 === (yU.tideChartPreBlank & 1 << qU) && (this.cast = {
          island: yU.tideChartIsland,
          cell: qU,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const UU = this.now();
        let oU = !1;
        return 0 !== this.pulse.cells && UU - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, oU = !0), null !== this.cast && UU - this.cast.atMs >= 1500 && (this.cast = null, oU = !0), oU
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(UU, oU) {
        var yU;
        return null !== (yU = UU.tideCharts.find((UU => UU.tideChartIsland === oU))) && void 0 !== yU ? yU : null
      }
      describe(UU) {
        var oU, yU, qU;
        const RU = UU.tideChartIsland,
          DU = [];
        for (let PU = 0; PU < 25; PU++) {
          const oU = 1 << PU;
          0 !== (UU.tideChartLit & oU) ? DU.push("lit") : 0 !== (UU.tideChartClear & oU) ? DU.push("clear") : 0 !== (UU.tideChartPreBlank & oU) ? DU.push("shore") : DU.push("water")
        }
        const VU = function(UU) {
            let oU = 0;
            for (let yU = UU >>> 0; 0 !== yU; yU &= yU - 1) oU++;
            return oU
          }(UU.tideChartLit),
          kU = UU.tideChartInkCount,
          MU = this.translate(UU.tideChartIslandNameKey),
          ZU = this.translate("skyblockGame:tideChartsLit", {
            lit: String(VU),
            ink: String(kU)
          }),
          nU = null === UU.tideChartPictureNameKey ? null : this.translate(UU.tideChartPictureNameKey),
          TU = this.hereIsland === RU && -1 !== this.hereCell ? this.hereCell : null,
          hU = [`${MU}: ${ZU}.`];
        if (null !== nU && hU.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: nU
          })), null !== TU) {
          const UU = Math.floor(TU / 5) + 1,
            oU = TU % 5 + 1;
          hU.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(UU),
            column: String(oU)
          }))
        }
        return {
          island: RU,
          islandName: MU,
          cells: DU,
          hereCell: TU,
          lit: VU,
          ink: kU,
          litText: ZU,
          pictureName: nU,
          gridLabel: hU.join(" "),
          pulseCells: this.pulse.island === RU ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (oU = this.cast) || void 0 === oU ? void 0 : oU.island) === RU ? this.cast.cell : null,
          castToken: null !== (yU = null === (qU = this.cast) || void 0 === qU ? void 0 : qU.token) && void 0 !== yU ? yU : 0
        }
      }
      buildSnapshot() {
        var UU, oU, yU;
        const qU = this.message;
        if (null === qU || 0 === qU.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const RU = this.findChart(qU, this.hereIsland),
          DU = null !== (UU = null !== (oU = null !== (yU = this.findChart(qU, this.open ? this.picked : null)) && void 0 !== yU ? yU : RU) && void 0 !== oU ? oU : this.findChart(qU, this.lastIsland)) && void 0 !== UU ? UU : qU.tideCharts[0],
          VU = null === RU ? null : this.describe(RU);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: VU,
          card: DU === RU ? VU : this.describe(DU),
          turnsText: Nq(this.translate, qU.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(qU.tideChartBookCount)
          }),
          tabs: qU.tideCharts.map((UU => ({
            island: UU.tideChartIsland,
            name: this.translate(UU.tideChartIslandNameKey),
            selected: UU.tideChartIsland === DU.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const vq = "skyblockRegularsView",
      tq = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      gq = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Lq(UU, oU) {
      return "given" === UU ? oU.given : "owed" === UU ? oU.owed : oU.goal
    }
    class Iq extends ZU {
      constructor(UU, oU, yU, qU) {
        super(UU, yU, qU), this.translate = oU, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = UU => UU, this.openIsland = UU => {
          this.selected = UU, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = UU => {
          this.selected = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        this.message = UU, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const UU = this.openedFromReachLog;
        return this.openedFromReachLog = !1, UU
      }
      setTranslator(UU, oU, yU) {
        this.translate = UU, void 0 !== yU && (this.itemName = yU), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(UU, oU, yU) {
        return {
          text: this.translate(Lq(UU, oU), yU),
          given: "given" === UU
        }
      }
      describeRegular(UU, oU) {
        const yU = this.translate,
          qU = null !== UU.regularKg,
          RU = UU.regularMeetings,
          DU = qU ? 0 === RU ? yU("skyblockGame:regularsNotMet") : 1 === RU ? yU("skyblockGame:regularsMeetingsOne") : yU("skyblockGame:regularsMeetings", {
            count: RU
          }) : "";
        return {
          id: UU.regularId,
          name: yU(UU.regularNameKey),
          line: yU(UU.regularLineKey),
          itemName: UU.regularFishItem,
          fishName: this.itemName(UU.regularFishItem),
          tagged: qU,
          size: null === UU.regularKg ? yU("skyblockGame:regularsNotTagged") : yU("skyblockGame:regularsSize", {
            kg: UU.regularKg.toFixed(1)
          }),
          meetings: DU,
          chance: yU("skyblockGame:regularsChance", {
            count: UU.regularOneInCasts
          }),
          resting: UU.regularRestingToday,
          gifts: [{
            text: yU("skyblockGame:regularsGiftFlare"),
            given: RU >= 3
          }, this.describeGift(UU.regularTintGift, tq, {
            tint: yU(UU.regularTintNameKey)
          })],
          history: [...UU.regularHistory].reverse().map((UU => {
            const qU = UU.regularMeetingKg.toFixed(1),
              RU = oU - UU.regularMeetingDay;
            return RU <= 0 ? yU("skyblockGame:regularsToday", {
              kg: qU
            }) : yU("skyblockGame:regularsDaysAgo", {
              days: RU,
              kg: qU
            })
          }))
        }
      }
      describeIsland(UU, oU) {
        return {
          id: UU.regularsIslandId,
          name: this.translate(UU.regularsIslandNameKey),
          charm: this.describeGift(UU.regularsCharmGift, gq, {
            charm: this.translate(UU.regularsCharmNameKey)
          }),
          regulars: UU.regularsList.map((UU => this.describeRegular(UU, oU)))
        }
      }
      buildSnapshot() {
        var UU, oU, yU, qU;
        const RU = this.message;
        if (null === RU) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const DU = RU.regularsIslands.map((UU => this.describeIsland(UU, RU.regularsToday))),
          VU = null !== (UU = null !== (oU = null === (yU = DU.find((UU => UU.id === this.selected))) || void 0 === yU ? void 0 : yU.id) && void 0 !== oU ? oU : null === (qU = DU[0]) || void 0 === qU ? void 0 : qU.id) && void 0 !== UU ? UU : "";
        return {
          enabled: !0,
          open: this.open,
          selected: VU,
          islands: DU
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Bq = "skyblockHiddenWatersView";
    class jq {
      constructor(UU) {
        this.MT = UU, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      HT(UU) {
        this.snapshot = function(UU) {
          const [oU, yU] = UU.hiddenWatersMapSize, qU = (UU, qU) => ({
            left: 1 - UU / oU,
            top: qU / yU
          }), RU = new Map;
          for (const [VU, kU] of UU.hiddenWatersGlimpses) {
            var DU;
            const UU = null !== (DU = RU.get(VU)) && void 0 !== DU ? DU : [];
            UU.push(kU), RU.set(VU, UU)
          }
          return {
            found: UU.hiddenWatersFound,
            total: UU.hiddenWatersTotal,
            aspect: yU / oU,
            pins: UU.hiddenWatersPins.map((UU => {
              let [oU, yU] = UU;
              return qU(oU, yU)
            })),
            islands: UU.hiddenWatersIslands.map((UU => {
              let [RU, DU, VU, kU] = UU;
              const {
                left: MU,
                top: ZU
              } = qU(VU + 1, DU);
              return {
                left: MU,
                top: ZU,
                width: (VU + 1 - RU) / oU,
                height: (kU + 1 - DU) / yU
              }
            })),
            glimpses: RU
          }
        }(UU), this.MT(this.snapshot)
      }
    }
    const Sq = "skyblockDialogueView";
    class dq extends ZU {
      constructor(UU, oU, yU, qU, RU) {
        super(UU, yU, qU), this.translate = oU, this.requestDialogue = RU, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = UU => {
          this.selection = {
            kind: "quest",
            questId: UU
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = UU => {
          this.selection = {
            kind: "character",
            npcId: UU
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      HT(UU) {
        this.received = !0, this.scripts = UU.questDialogueScripts, this.speakers = new Map(UU.questDialogueSpeakers.map((UU => [UU.dialogueSpeakerId, UU]))), this.emit()
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var UU;
        const oU = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...oU,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const yU = this.selection;
        if ("quest" === yU.kind) {
          const UU = this.scripts.find((UU => UU.dialogueQuestId === yU.questId));
          return {
            ...oU,
            characters: [],
            questFocus: yU.questId,
            conversations: UU ? [this.conversation(UU)] : []
          }
        }
        const qU = [];
        for (let DU = this.scripts.length - 1; DU >= 0; DU--) {
          const UU = this.scripts[DU].dialogueLines;
          for (let oU = UU.length - 1; oU >= 0; oU--) qU.includes(UU[oU].dialogueSpeakerId) || qU.push(UU[oU].dialogueSpeakerId)
        }
        const RU = null !== yU.npcId && qU.includes(yU.npcId) ? yU.npcId : null !== (UU = qU[0]) && void 0 !== UU ? UU : null;
        return {
          ...oU,
          characters: qU.map((UU => {
            var oU, yU;
            return {
              id: UU,
              styling: null !== (oU = null === (yU = this.speakers.get(UU)) || void 0 === yU ? void 0 : yU.dialogueSpeakerStyling) && void 0 !== oU ? oU : UU,
              selected: UU === RU
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((UU => UU.dialogueLines.some((UU => UU.dialogueSpeakerId === RU)))).map((UU => this.conversation(UU))).reverse()
        }
      }
      conversation(UU) {
        let oU = null;
        return {
          questId: UU.dialogueQuestId,
          questName: this.translate(UU.dialogueQuestNameKey),
          completed: UU.dialogueQuestCompleted,
          lines: UU.dialogueLines.map(((UU, yU) => {
            var qU;
            const RU = UU.dialogueSpeakerId === oU || null === (qU = this.speakers.get(UU.dialogueSpeakerId)) || void 0 === qU ? void 0 : qU.dialogueSpeakerStyling;
            return oU = UU.dialogueSpeakerId, {
              key: yU,
              display: {
                line: {
                  translationKey: UU.dialogueLineKey,
                  params: this.params(UU.dialogueLineParams)
                },
                speakerName: RU,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(UU) {
        if (void 0 !== UU) return Object.fromEntries(Object.entries(UU).map((UU => {
          let [oU, yU] = UU;
          return [oU, "string" === typeof yU ? yU : this.translate(yU.translationKey)]
        })))
      }
    }
    var uq = yU(718),
      Xq = yU(1521),
      Eq = yU(99);
    const Wq = "skyblockAutographsView";

    function cq(UU) {
      const oU = uq.f[UU];
      return {
        label: oU.chatTag.map((UU => UU.str)).join(""),
        icon: oU.icon,
        colour: oU.mainRGB
      }
    }
    class iq extends ZU {
      constructor(UU) {
        let oU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = oU, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      HT(UU) {
        this.signatures = UU.autographSignatures, UU.autographOpen ? this.show() : this.emit()
      }
      setTranslator(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = oU, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var UU;
        const oU = null !== (UU = this.signatures) && void 0 !== UU ? UU : [],
          yU = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          qU = [...oU].sort(((UU, oU) => Number(null !== oU.autographRank) - Number(null !== UU.autographRank) || oU.autographSignedAtMs - UU.autographSignedAtMs)).map((UU => ({
            key: `${UU.autographSignedAtMs}|${UU.autographSignerName}`,
            name: (0, Xq.e)(UU.autographSignerName, !Eq.featureFlags.canSeeRealPlayerNames),
            rank: null === UU.autographRank ? null : cq(UU.autographRank),
            signedOn: yU.format(UU.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: qU,
          total: qU.length,
          rankTotal: qU.filter((UU => null !== UU.rank)).length
        }
      }
    }
    const fq = "skyblockHudView",
      UR = () => {},
      oR = {
        getItem: () => null,
        setItem: UR,
        removeItem: UR
      };
    class yR {
      constructor(UU) {
        let {
          translate: oU,
          translateWithIcons: yU,
          setMenuOpen: qU = UR,
          dismissMenu: RU = () => {
            qU(!1)
          },
          publishSkills: DU = UR,
          publishQuests: VU = UR,
          publishQuestNotification: kU = UR,
          publishDungeons: MU = UR,
          publishCollections: ZU = UR,
          publishMap: nU = UR,
          publishHud: hU = UR,
          publishPortalTransit: PU = UR,
          publishDailyReward: pU = UR,
          publishMailbox: mU = UR,
          publishQuestGraph: CU = UR,
          publishForge: wU = UR,
          publishSmuggler: KU = UR,
          publishKeepersChair: FU = UR,
          publishReachLog: eU = UR,
          publishLampLight: lU = UR,
          publishMagmaward: rU = UR,
          publishGlowtide: aU = UR,
          publishGlowMeter: OU = UR,
          publishHushWait: JU = UR,
          publishPassage: GU = UR,
          publishTideCharts: YU = UR,
          publishRegulars: QU = UR,
          publishHiddenWaters: AU = UR,
          publishDialogue: HU = UR,
          publishAutographs: bU = UR,
          isLoadingScreenUp: xU = () => !1,
          onDailyRewardCoinLanded: NU = UR,
          onDailyRewardStarted: zU = UR,
          onDailyRewardFinished: vU = UR,
          onDailyRewardItemLanded: tU = UR,
          onMailboxStarted: gU = UR,
          journeyStorage: LU = oR,
          requestTracking: IU = UR,
          requestTravel: BU = UR,
          requestDungeonEnter: jU = UR,
          requestQuestJump: SU = UR,
          requestQuestArrive: dU = UR,
          requestForge: uU = UR,
          requestSmuggle: XU = UR,
          requestKeepersChairAim: EU = UR,
          requestReachLogOpen: WU = UR,
          requestLampLight: cU = UR,
          requestDialogue: iU = UR
        } = UU;
        this.navigation = void 0, this.map = void 0, this.compass = new sU, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = UU => UU, this.close = () => {
          for (const UU of this.panels) UU.close()
        }, this.setMenuOpen = qU, this.publishHud = hU, this.portalTransit = new ry(PU, LU), this.magmaward = new lq(rU), this.glowtide = new rq(aU), this.glowMeter = new Oq(OU), this.hushWait = new Gq(JU), this.dailyReward = new Jy(pU, (() => xU() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (UU => {
          this.quests.setNotificationsHeld(UU)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), NU, zU, vU, tU);
        const fU = UU => {
          this.panels.some((UU => UU.isOpen())) || (UU ? RU() : this.setMenuOpen(!1))
        };
        this.skills = new jo(DU, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), oU, void 0, void 0, fU), this.quests = new Wo(VU, IU, oU, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, fU, kU), this.dungeons = new fo(MU, oU, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, fU, jU), this.collections = new ey(ZU, oU, (() => {
          this.beforePanelOpen(this.collections)
        }), fU), this.map = new TU(nU, BU, oU, (() => {
          this.beforePanelOpen(this.map)
        }), fU), this.questGraph = new zy(CU, oU, (() => {
          this.beforePanelOpen(this.questGraph)
        }), fU, SU, dU, LU), this.forge = new oq(wU, oU, (() => {
          this.beforePanelOpen(this.forge)
        }), fU, uU), this.smuggler = new Rq(KU, oU, (() => {
          this.beforePanelOpen(this.smuggler)
        }), fU, XU), this.lampLight = new Fq(lU, oU, cU), this.keepersChair = new Tq(FU, oU, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (UU => {
          this.lampLight.onChairClosed(), fU(UU)
        }), EU), this.reachLog = new wq(eU, oU, (() => {
          this.beforePanelOpen(this.reachLog)
        }), fU, WU), this.passage = new Zq(GU, oU, (() => {
          this.beforePanelOpen(this.passage)
        }), fU), this.tideCharts = new zq(YU, oU, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), fU), this.regulars = new Iq(QU, oU, (() => {
          this.beforePanelOpen(this.regulars)
        }), (UU => {
          this.regulars.takeReturnToReachLog() && !UU && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), fU(UU)
        })), this.hiddenWaters = new jq(AU), this.dialogue = new dq(HU, oU, (() => {
          this.beforePanelOpen(this.dialogue)
        }), fU, iU), this.autographs = new iq(bU, (() => {
          this.beforePanelOpen(this.autographs)
        }), fU), this.mailbox = new Ay(mU, (() => xU() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), gU), this.quests.translateWithIcons = null !== yU && void 0 !== yU ? yU : null, this.skills.onLevelUp = UU => {
          this.quests.notify(UU)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Io(this.map, this.quests, this.compass, oU)
      }
      getHudSnapshot() {
        const UU = this.hudSnapshot,
          oU = this.dailyReward.getHeldCoins();
        return null === UU || oU <= 0 || !("hudPurseCoins" in UU) ? UU : {
          ...UU,
          hudPurseCoins: Math.max(0, UU.hudPurseCoins - oU)
        }
      }
      receiveHud(UU) {
        this.hudSnapshot = UU, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(UU) {
        this.setMenuOpen(!0);
        const oU = UU === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = UU;
        for (const yU of this.panels) yU === UU || oU && yU === this.reachLog || yU.close();
        this.openingPanel = null
      }
      setTranslator(UU, oU, yU) {
        let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oU => this.resolveItemName(oU, UU);
        this.quests.translateWithIcons = null !== yU && void 0 !== yU ? yU : null, this.navigation.setTranslator(UU, oU), this.lampLight.setTranslator(UU, oU), this.mailbox.setItemName(qU);
        for (const RU of this.panels) RU.setTranslator(UU, oU, qU)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const UU of this.panels) UU.dispose()
      }
    }
    var qR = yU(1350),
      RR = yU.n(qR),
      DR = yU(21),
      VR = yU(39550),
      kR = yU(5261),
      MR = yU(2325),
      ZR = yU(2306),
      nR = yU(36495),
      TR = yU(1440),
      hR = yU(1793),
      PR = yU(1548);

    function pR(UU) {
      let {
        controller: oU,
        minimap: yU,
        children: qU
      } = UU;
      const RU = (0, hR.l)(fq, oU.getHudSnapshot()),
        [DU, VU] = (0, aU.useState)(oU.skills.getSnapshot().overallLevel);
      (0, hR.i)(Bo, (UU => {
        VU(UU.overallLevel)
      }));
      const kU = (0, aU.useRef)(null);
      (0, hR.i)(Oy, (UU => {
        ! function(UU, oU) {
          if (null === UU || "function" !== typeof UU.animate) return;
          const yU = oU ? 1.35 : 1.15;
          UU.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${yU})`
          }, {
            transform: "scale(1)"
          }], {
            duration: oU ? 320 : 160,
            easing: "ease-out"
          }), UU.classList.toggle("Receiving", !oU), oU && (UU.classList.remove("Shine"), UU.offsetWidth, UU.classList.add("Shine"))
        }(kU.current, UU)
      }));
      const {
        t: MU
      } = (0, TR.J)(), {
        isTouchScreen: ZU
      } = (0, DR.q)(["isTouchScreen"]), [nU, TU] = (0, aU.useState)(null);
      return (0, kR.m)(nU, ".SkyblockRightHud"), null !== RU || yU ? (0, PR.jsx)(VR.d, {
        placement: "topRight",
        children: (0, PR.jsxs)("div", {
          className: RR()("SkyblockRightHud", {
            TouchScreen: ZU
          }),
          children: [yU, null !== RU && (0, PR.jsxs)("div", {
            ref: TU,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in RU ? (0, PR.jsx)("div", {
              className: "SkyblockHudHelp",
              children: RU.hudHelpText
            }) : (0, PR.jsxs)(PR.Fragment, {
              children: [(0, PR.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, PR.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, PR.jsx)("strong", {
                    style: {
                      color: hU.O.cyanUiText
                    },
                    children: MU(RU.hudZoneNameKey)
                  }), null !== DU && (0, PR.jsx)("span", {
                    style: {
                      color: hU.O.goldUiText
                    },
                    children: MU("skyblockGame:level", {
                      level: (0, nR.g)(DU)
                    })
                  })]
                }), (0, PR.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: kU,
                  children: [(0, PR.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, PR.jsx)(MR.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, nR.g)(RU.hudPurseCoins)]
                })]
              }), RU.hudClockText.length > 0 && (0, PR.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, PR.jsx)(ZR.c, {
                  text: RU.hudClockText
                })
              })]
            }), qU, "hudZoneNameKey" in RU && (0, PR.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var mR = yU(41517);

    function CR(UU) {
      let {
        controller: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)();
      return (0, PR.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: oU.display.mountPlayer,
        title: yU("skyblockGame:mapYouAreHere"),
        children: (0, PR.jsx)(mR.d, {
          icon: "player"
        })
      })
    }
    const wR = yU(41525),
      KR = Object.fromEntries(wR.keys().map((UU => [UU.replace(/^\.\/(.*)\.png$/, "$1"), wR(UU)])));

    function FR(UU, oU) {
      var yU;
      return null !== (yU = KR[UU]) && void 0 !== yU ? yU : KR[oU]
    }

    function eR(UU) {
      let {
        imageKey: oU,
        fallbackImageKey: yU,
        geometryKey: qU,
        alt: RU,
        className: DU
      } = UU;
      const [VU, kU] = (0, aU.useState)((() => function(UU, oU) {
        return [{
          id: 0,
          imageKey: UU,
          geometryKey: oU,
          phase: "shown"
        }]
      }(oU, qU))), MU = function(UU, oU, yU) {
        const qU = UU[UU.length - 1];
        if (qU.imageKey === oU && qU.geometryKey === yU) return UU;
        const RU = {
          id: qU.id + 1,
          imageKey: oU,
          geometryKey: yU,
          phase: "entering"
        };
        return qU.geometryKey === yU ? [{
          ...qU,
          phase: "leaving"
        }, RU] : [RU]
      }(VU, oU, qU);
      return MU !== VU && kU(MU), (0, PR.jsx)(PR.Fragment, {
        children: MU.map((UU => (0, PR.jsx)("img", {
          className: RR()("SkyblockMapTerrainImage", DU, {
            Entering: "entering" === UU.phase,
            Leaving: "leaving" === UU.phase
          }),
          src: FR(UU.imageKey, yU),
          alt: "leaving" === UU.phase ? "" : RU,
          onAnimationEnd: () => {
            kU((oU => function(UU, oU) {
              return UU.flatMap((UU => UU.id !== oU ? [UU] : "leaving" === UU.phase ? [] : [{
                ...UU,
                phase: "shown"
              }]))
            }(oU, UU.id)))
          }
        }, UU.id)))
      })
    }
    var lR = yU(5897),
      sR = yU(1799);

    function rR(UU) {
      if ("Tab" !== UU.key) return;
      const oU = Array.from(UU.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        yU = oU.indexOf(document.activeElement);
      var qU;
      if (UU.shiftKey && yU <= 0) UU.preventDefault(), null === (qU = oU.at(-1)) || void 0 === qU || qU.focus();
      else if (!UU.shiftKey && (-1 === yU || yU === oU.length - 1)) {
        var RU;
        UU.preventDefault(), null === (RU = oU[0]) || void 0 === RU || RU.focus()
      }
    }

    function aR() {
      const UU = (0, aU.useRef)(null);
      return (0, aU.useCallback)((oU => {
        var yU;
        oU ? (UU.current = document.activeElement, oU.focus()) : null === (yU = UU.current) || void 0 === yU || yU.focus()
      }), [])
    }

    function OR(UU) {
      let {
        percent: oU,
        label: yU,
        levelUpToken: qU,
        colour: RU
      } = UU;
      return (0, PR.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": yU,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": oU,
        "aria-valuetext": yU,
        children: [(0, PR.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${oU/100})`
          }
        }), null !== qU && void 0 !== qU && (0, PR.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": RU
          }
        }, qU)]
      })
    }

    function JR(UU) {
      let {
        mount: oU
      } = UU;
      return (0, PR.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: oU,
        hidden: !0,
        children: (0, PR.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, PR.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, PR.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function GR(UU, oU, yU, qU) {
      (0, aU.useLayoutEffect)((() => {
        const RU = UU.current;
        if (!yU || null === oU || void 0 === oU || !oU.local || !RU) return;
        const DU = Array.from(RU.querySelectorAll(".SkyblockMapNode")),
          VU = [...oU.points, ...oU.portals],
          kU = () => {
            const UU = RU.clientWidth,
              yU = RU.clientHeight,
              kU = DU.map(((RU, DU) => {
                const kU = VU[DU];
                return {
                  id: kU.id,
                  portal: DU >= oU.points.length,
                  x: kU.position[0] * UU / 100,
                  y: kU.position[1] * yU / 100,
                  width: RU.offsetWidth / qU,
                  height: RU.offsetHeight / qU
                }
              })),
              MU = new Map(VU.map(((UU, oU) => [UU.id, DU[oU]])));
            for (const oU of function(UU, oU, yU) {
                const qU = [],
                  RU = [...UU].sort(((UU, oU) => Number(oU.portal) - Number(UU.portal) || UU.id.localeCompare(oU.id)));
                for (const DU of RU) {
                  const UU = UU => Math.max(DU.width / 2, Math.min(oU - DU.width / 2, UU)),
                    RU = UU => Math.max(DU.height / 2, Math.min(yU - DU.height / 2, UU)),
                    VU = [UU(DU.x)],
                    kU = [RU(DU.y)];
                  for (const oU of qU) VU.push(UU(oU.x - (oU.width + DU.width) / 2 - 4), UU(oU.x + (oU.width + DU.width) / 2 + 4)), kU.push(RU(oU.y - (oU.height + DU.height) / 2 - 4), RU(oU.y + (oU.height + DU.height) / 2 + 4));
                  let MU = {
                      ...DU,
                      x: VU[0],
                      y: kU[0]
                    },
                    ZU = 1 / 0,
                    nU = 1 / 0;
                  for (const oU of new Set(VU))
                    for (const UU of new Set(kU)) {
                      let yU = 0;
                      for (const VU of qU) yU += Math.max(0, (DU.width + VU.width) / 2 + 4 - Math.abs(oU - VU.x)) * Math.max(0, (DU.height + VU.height) / 2 + 4 - Math.abs(UU - VU.y));
                      const RU = (oU - DU.x) ** 2 + (UU - DU.y) ** 2;
                      (yU < ZU || yU === ZU && RU < nU) && (MU = {
                        ...DU,
                        x: oU,
                        y: UU
                      }, ZU = yU, nU = RU)
                    }
                  qU.push(MU)
                }
                return qU
              }(kU, UU, yU)) {
              const UU = MU.get(oU.id);
              UU.style.left = `${oU.x}px`, UU.style.top = `${oU.y}px`
            }
          };
        kU();
        const MU = new ResizeObserver(kU);
        MU.observe(RU);
        for (const UU of DU) MU.observe(UU);
        return () => {
          MU.disconnect()
        }
      }), [UU, oU, yU, qU])
    }
    var YR = yU(41620),
      QR = yU(41629);

    function AR(UU) {
      var oU, yU, qU, RU;
      let {
        controller: DU,
        navigation: VU
      } = UU;
      const kU = (0, hR.l)(nU, DU.getSnapshot()),
        {
          t: MU
        } = (0, TR.J)(),
        ZU = aR(),
        TU = kU.presentation,
        hU = (0, aU.useRef)(null),
        PU = (0, aU.useRef)(null),
        pU = Boolean(kU.open && (null === TU || void 0 === TU ? void 0 : TU.local) && TU.background),
        mU = (0, YR.b)(hU, pU, `${kU.open}|${kU.tab}|${null===TU||void 0===TU||null===(oU=TU.background)||void 0===oU?void 0:oU.geometryKey}`, null !== (yU = null === TU || void 0 === TU || null === (qU = TU.background) || void 0 === qU ? void 0 : qU.ratio) && void 0 !== yU ? yU : 2);
      if (GR(PU, TU, kU.open, mU.view.zoom), !TU || !kU.open) return null;
      const CU = TU.local ? TU.background : null,
        wU = {
          "--map-ratio": String(null !== (RU = null === CU || void 0 === CU ? void 0 : CU.ratio) && void 0 !== RU ? RU : 2),
          backgroundColor: null === CU || void 0 === CU ? void 0 : CU.colour
        },
        KU = {
          "--map-zoom": String(mU.view.zoom),
          transform: `translate(${100*mU.view.x}%, ${100*mU.view.y}%) scale(${mU.view.zoom})`
        };
      return (0, PR.jsx)(lR.e, {
        show: kU.open,
        close: DU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: ZU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, PR.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, PR.jsx)("h2", {
                id: "skyblockMapTitle",
                children: MU("skyblockGame:map")
              }), TU.minimap && (0, PR.jsx)("p", {
                children: TU.minimap.caption
              })]
            }), (0, PR.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((UU => (0, PR.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": UU === kU.tab ? "true" : void 0,
                className: RR()({
                  Selected: UU === kU.tab
                }),
                "aria-pressed": UU === kU.tab,
                onClick: () => {
                  DU.selectTab(UU)
                },
                children: MU("local" === UU ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, UU)))
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              onClick: DU.dismiss
            })]
          }), (0, PR.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, PR.jsxs)("div", {
              ref: hU,
              className: RR()("SkyblockMapCanvas", {
                Local: TU.local,
                Overview: !TU.local,
                Zoomed: mU.view.zoom > 1
              }),
              style: wU,
              children: [(0, PR.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: pU ? KU : void 0,
                children: (0, PR.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: PU,
                  children: [CU && (0, PR.jsx)(eR, {
                    className: "SkyblockMapTerrain",
                    imageKey: CU.imageKey,
                    fallbackImageKey: CU.fallbackImageKey,
                    geometryKey: CU.geometryKey,
                    alt: CU.label
                  }), TU.local && (0, PR.jsx)(JR, {
                    mount: VU.display.mountMapSearchArea
                  }), !TU.local && (0, PR.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: TU.connections.map((UU => (0, PR.jsx)("line", {
                      className: RR()({
                        Explored: UU.explored
                      }),
                      x1: UU.start[0],
                      y1: UU.start[1],
                      x2: UU.end[0],
                      y2: UU.end[1]
                    }, UU.id)))
                  }), TU.points.map((UU => {
                    const oU = !TU.local && UU.thumbnail ? KR[UU.thumbnail] : void 0;
                    return (0, PR.jsxs)("div", {
                      className: RR()("SkyblockMapNode", {
                        Current: UU.current
                      }),
                      style: {
                        left: `${UU.position[0]}%`,
                        top: `${UU.position[1]}%`
                      },
                      children: [(0, PR.jsxs)(sR.e, {
                        className: RR()("SkyblockMapPin", {
                          Unknown: !UU.visited,
                          Current: UU.current
                        }),
                        disabled: kU.pending,
                        onClick: () => {
                          DU.travel(UU.travelKind, UU.travelId)
                        },
                        children: [oU && (0, PR.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: oU,
                          alt: ""
                        }), !oU && (0, PR.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, PR.jsx)(mR.d, {
                            icon: UU.icon
                          })
                        }), (0, PR.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: UU.name
                        })]
                      }), UU.current && (0, PR.jsx)("span", {
                        className: RR()("SkyblockMapHereBadge", {
                          Above: UU.position[1] > 50
                        }),
                        children: MU("skyblockGame:mapYouAreHere")
                      })]
                    }, UU.id)
                  })), TU.portals.map((UU => (0, PR.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${UU.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${UU.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, PR.jsxs)(sR.e, {
                      className: "SkyblockMapPin",
                      disabled: kU.pending,
                      onClick: () => {
                        DU.travel(UU.travelKind, UU.travelId)
                      },
                      children: [(0, PR.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: UU.colour
                        },
                        "aria-hidden": "true",
                        children: (0, PR.jsx)(mR.d, {
                          icon: UU.icon
                        })
                      }), (0, PR.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: UU.name
                      })]
                    })
                  }, UU.id))), TU.local && (0, PR.jsx)(CR, {
                    controller: VU
                  })]
                })
              }), pU && (0, PR.jsx)(QR.e, {
                zoom: mU,
                zoomInLabel: MU("skyblockGame:mapZoomIn"),
                zoomOutLabel: MU("skyblockGame:mapZoomOut")
              }), (0, PR.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: kU.feedback
              })]
            })
          }), (0, PR.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [TU.progress && (0, PR.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, PR.jsx)("span", {
                children: TU.progress
              }), (0, PR.jsx)(OR, {
                percent: TU.percent,
                label: TU.progress
              })]
            }), TU.noLandmarks && (0, PR.jsx)("span", {
              children: MU("skyblockGame:mapNoLandmarks")
            }), TU.canTravel && (0, PR.jsx)("span", {
              className: "SkyblockMapHint",
              children: MU("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function HR(UU) {
      let {
        view: oU,
        controller: yU,
        navigation: qU
      } = UU;
      const {
        t: RU
      } = (0, TR.J)(), {
        isTouchScreen: DU
      } = (0, DR.q)(["isTouchScreen"]);
      return (0, PR.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": RU("skyblockGame:mapLocal"),
        children: [DU && (0, PR.jsx)(sR.e, {
          className: "SkyblockMinimapOpen",
          onClick: yU.showLocal,
          children: RU("skyblockGame:map")
        }), (0, PR.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: oU.colour
          },
          children: [(0, PR.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: qU.display.mountTerrain,
            style: {
              width: oU.width,
              height: oU.height
            },
            children: [(0, PR.jsx)(eR, {
              imageKey: oU.imageKey,
              fallbackImageKey: oU.fallbackImageKey,
              geometryKey: oU.geometryKey,
              alt: oU.label
            }), (0, PR.jsx)(JR, {
              mount: qU.display.mountMinimapSearchArea
            }), oU.markers.map((UU => (0, PR.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${UU.position[0]}%`,
                top: `${UU.position[1]}%`,
                color: UU.colour
              },
              title: UU.name,
              children: (0, PR.jsx)(mR.d, {
                icon: UU.icon
              })
            }, UU.id)))]
          }), (0, PR.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: RU("skyblockGame:mapYouAreHere"),
            children: (0, PR.jsx)(mR.d, {
              icon: "player"
            })
          })]
        }), (0, PR.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: oU.caption
        })]
      })
    }

    function bR(UU) {
      let {
        controller: oU
      } = UU;
      return (0, PR.jsxs)("div", {
        className: "SkyblockCompass",
        ref: oU.display.mountCompass,
        children: [(0, PR.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, PR.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, PR.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function xR(UU) {
      let {
        controller: oU,
        surface: yU
      } = UU;
      const {
        t: qU
      } = (0, TR.J)(), RU = (0, hR.l)(Bo, oU.getSnapshot()), DU = aR();
      return RU.enabled ? (0, PR.jsxs)(PR.Fragment, {
        children: ["hud" === yU && (0, PR.jsx)(VR.d, {
          placement: "statBars",
          children: RU.hud && (0, PR.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": RU.hud.colour
            },
            children: [(0, PR.jsx)(OR, {
              percent: RU.hud.skill.percent,
              label: RU.hud.skill.xp,
              levelUpToken: RU.hud.levelUpToken,
              colour: RU.hud.colour
            }), (0, PR.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, PR.jsxs)("span", {
                children: [RU.hud.skill.label, " \xb7 ", RU.hud.skill.level]
              }), (0, PR.jsx)("span", {
                children: RU.hud.gain
              })]
            })]
          })
        }), "hud" === yU && (0, PR.jsx)(VR.d, {
          children: RU.hud && (0, PR.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, PR.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, PR.jsx)("strong", {
                children: RU.hud.skill.label
              }), (0, PR.jsx)("span", {
                children: RU.hud.gain
              })]
            }), (0, PR.jsx)(OR, {
              percent: RU.hud.skill.percent,
              label: RU.hud.skill.xp,
              levelUpToken: RU.hud.levelUpToken,
              colour: RU.hud.colour
            }), (0, PR.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, PR.jsx)("span", {
                children: RU.hud.skill.level
              }), (0, PR.jsx)("span", {
                children: RU.hud.skill.xp
              })]
            })]
          })
        }), "menu" === yU && (0, PR.jsx)(lR.e, {
          show: RU.open,
          close: oU.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, PR.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: DU,
            onKeyDown: rR,
            children: [(0, PR.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, PR.jsxs)("div", {
                children: [(0, PR.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: qU("skyblockGame:skills")
                }), (0, PR.jsx)("p", {
                  children: qU("skyblockGame:skillsIntro")
                })]
              }), (0, PR.jsx)(sR.i, {
                padIgnore: !0,
                onClick: oU.dismiss
              })]
            }), (0, PR.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, PR.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: RU.skills.map((UU => (0, PR.jsxs)(sR.e, {
                  className: RR()("SkyblockSkillCard", {
                    Selected: UU.selected
                  }),
                  ariaPressed: UU.selected,
                  onClick: () => {
                    oU.select(UU.id)
                  },
                  children: [(0, PR.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, PR.jsx)(MR.d, {
                      itemName: UU.icon,
                      amount: 0
                    })
                  }), (0, PR.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, PR.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, PR.jsx)("strong", {
                        children: UU.label
                      }), (0, PR.jsx)("span", {
                        children: UU.level
                      })]
                    }), (0, PR.jsx)(OR, {
                      percent: UU.percent,
                      label: `${UU.label}: ${UU.xp}`
                    }), (0, PR.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: UU.xp
                    })]
                  })]
                }, UU.id)))
              }), RU.detail && (0, PR.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, PR.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, PR.jsx)(MR.d, {
                    itemName: RU.detail.icon,
                    amount: 0
                  })
                }), (0, PR.jsx)("h3", {
                  children: RU.detail.label
                }), (0, PR.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: RU.detail.level
                }), (0, PR.jsx)("p", {
                  children: RU.detail.description
                }), (0, PR.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, PR.jsx)("strong", {
                    children: qU("skyblockGame:currentBenefit")
                  }), (0, PR.jsx)("span", {
                    children: RU.detail.benefit
                  })]
                }), (0, PR.jsx)(OR, {
                  percent: RU.detail.percent,
                  label: RU.detail.xp
                }), (0, PR.jsx)("p", {
                  children: RU.detail.xp
                }), (0, PR.jsx)("h4", {
                  children: qU("skyblockGame:earnXp")
                }), (0, PR.jsx)("ul", {
                  children: RU.detail.sources.map((UU => (0, PR.jsx)("li", {
                    children: UU
                  }, UU)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var NR = yU(1695),
      zR = yU(6335),
      vR = yU(390);

    function tR(UU) {
      let {
        item: oU
      } = UU;
      return (0, PR.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, PR.jsx)(MR.d, {
          itemName: oU,
          amount: 0
        })
      })
    }

    function gR(UU) {
      let {
        name: oU,
        percent: yU,
        progress: qU
      } = UU;
      return (0, PR.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, PR.jsx)(OR, {
          percent: yU,
          label: `${(0,vR.zb)(oU)}: ${qU}`
        }), (0, PR.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: qU
        })]
      })
    }

    function LR(UU) {
      let {
        subquests: oU,
        showDescriptions: yU = !1
      } = UU;
      return (0, PR.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: oU.map((UU => {
          const oU = yU && "completed" === UU.status,
            qU = (0, PR.jsxs)("li", {
              className: RR()("SkyblockQuestStep", UU.status, {
                JustFinished: UU.justFinished,
                JustUnlocked: UU.justUnlocked
              }),
              tabIndex: oU ? 0 : void 0,
              children: [null !== UU.iconItem && (0, PR.jsx)(tR, {
                item: UU.iconItem
              }), null === UU.iconItem && (0, PR.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === UU.status ? "\u2713" : "skipped" === UU.status ? "\u2212" : "\u25cb"
              }), (0, PR.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, PR.jsx)("strong", {
                  children: (0, PR.jsx)(zR.b, {
                    text: UU.name
                  })
                }), yU && !oU && (0, PR.jsx)("span", {
                  children: (0, PR.jsx)(zR.b, {
                    text: UU.description
                  })
                }), null !== UU.barPercent && (0, PR.jsx)(gR, {
                  name: UU.name,
                  percent: UU.barPercent,
                  progress: UU.progress
                }), null === UU.barPercent && !oU && (0, PR.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: UU.statusLabel
                })]
              })]
            }, UU.id);
          return oU ? (0, PR.jsx)(NR.h, {
            delayShow: 200,
            tooltipInner: (0, PR.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, PR.jsx)("span", {
                children: (0, PR.jsx)(zR.b, {
                  text: UU.description
                })
              }), (0, PR.jsx)("strong", {
                children: UU.statusLabel
              })]
            }),
            children: qU
          }, UU.id) : qU
        }))
      })
    }

    function IR(UU) {
      let {
        quest: oU,
        select: yU
      } = UU;
      const {
        t: qU
      } = (0, TR.J)(), RU = oU.focusStep;
      return (0, PR.jsxs)(sR.e, {
        className: RR()("SkyblockQuestCard", {
          Selected: oU.selected,
          Tracked: oU.tracked
        }),
        onClick: () => {
          yU(oU.id)
        },
        children: [(0, PR.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, PR.jsx)("strong", {
            children: (0, PR.jsx)(zR.b, {
              text: oU.name
            })
          }), oU.tracked && (0, PR.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: qU("skyblockGame:currentQuest")
          })]
        }), RU && (0, PR.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== RU.iconItem && (0, PR.jsx)(tR, {
            item: RU.iconItem
          }), (0, PR.jsx)(gR, {
            name: RU.name,
            percent: RU.barPercent,
            progress: RU.progress
          })]
        }), (0, PR.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: oU.progress
        })]
      })
    }

    function BR(UU) {
      let {
        controller: oU,
        surface: yU
      } = UU;
      const qU = (0, hR.l)(Xo, oU.getSnapshot()),
        {
          t: RU
        } = (0, TR.J)(),
        DU = aR();
      return qU.enabled ? (0, PR.jsxs)(PR.Fragment, {
        children: ["hud" === yU && (0, PR.jsx)(PR.Fragment, {
          children: qU.tracked && (0, PR.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: uo,
            children: (0, PR.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [qU.trackedStepPulse > 0 && (0, PR.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, qU.trackedStepPulse), (0, PR.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: RU("skyblockGame:currentQuest")
              }), (0, PR.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, PR.jsx)("strong", {
                  children: (0, PR.jsx)(zR.b, {
                    text: qU.tracked.name
                  })
                }), null !== qU.tracked.clock && (0, PR.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: qU.tracked.clock
                })]
              }), (0, PR.jsx)(LR, {
                subquests: qU.tracked.subquests
              })]
            })
          })
        }), "menu" === yU && (0, PR.jsx)(lR.e, {
          show: qU.open,
          close: oU.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, PR.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: DU,
            onKeyDown: rR,
            children: [(0, PR.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, PR.jsx)("div", {
                children: (0, PR.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: RU("skyblockGame:quests")
                })
              }), (0, PR.jsx)(sR.i, {
                padIgnore: !0,
                onClick: oU.dismiss
              })]
            }), (0, PR.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, PR.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, PR.jsx)("h3", {
                  children: RU("skyblockGame:current")
                }), 0 === qU.active.length && (0, PR.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: RU("skyblockGame:noActiveQuests")
                }), qU.active.map((UU => (0, PR.jsx)(IR, {
                  quest: UU,
                  select: oU.select
                }, UU.id))), (0, PR.jsx)("h3", {
                  children: (0, PR.jsxs)("button", {
                    type: "button",
                    className: RR()("SkyblockQuestSectionToggle", {
                      Expanded: qU.completedExpanded
                    }),
                    "aria-expanded": qU.completedExpanded,
                    onClick: oU.toggleCompleted,
                    children: [(0, PR.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), RU("skyblockGame:completed"), (0, PR.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: qU.completed.length
                    })]
                  })
                }), qU.completedExpanded && 0 === qU.completed.length && (0, PR.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: RU("skyblockGame:noCompletedQuests")
                }), qU.completedExpanded && qU.completed.map((UU => (0, PR.jsx)(IR, {
                  quest: UU,
                  select: oU.select
                }, UU.id)))]
              }), qU.detail && (0, PR.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [qU.detail.completed && (0, PR.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: RU("skyblockGame:completedQuest")
                }), (0, PR.jsx)("h3", {
                  children: (0, PR.jsx)(zR.b, {
                    text: qU.detail.name
                  })
                }), (0, PR.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, PR.jsx)(zR.b, {
                    text: qU.detail.description
                  })
                }), (0, PR.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [qU.detail.progress, null !== qU.detail.clock && (0, PR.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: qU.detail.clock
                  })]
                }), (0, PR.jsx)(LR, {
                  subquests: qU.detail.subquests,
                  showDescriptions: !0
                }), qU.detail.tracked && (0, PR.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: qU.detail.trackLabel
                }), !qU.detail.completed && !qU.detail.tracked && (0, PR.jsx)(sR.l, {
                  onClick: oU.trackSelected,
                  disabled: !qU.detail.canTrack,
                  children: qU.detail.trackLabel
                }), qU.detail.canViewDialogue && (0, PR.jsx)(sR.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: oU.viewDialogue,
                  children: RU("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var jR = yU(1721),
      SR = yU(4118);

    function dR(UU, oU, yU, qU, RU) {
      const DU = UU => "linear" === RU ? UU : {
          Ro: RU,
          point: UU
        },
        VU = {};
      for (const [kU, MU] of qU)
        for (const [oU, yU] of Object.entries(UU(kU, MU, DU))) VU[oU] ??= {
          timeline: []
        }, VU[oU].timeline.push(yU);
      return {
        fU: oU,
        loop: yU,
        oo: VU
      }
    }
    const uR = .547,
      XR = .022,
      ER = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      WR = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function cR(UU, oU, yU) {
      const {
        drop: qU = 0,
        shift: RU = 0,
        torso: DU = 0,
        nod: VU = 0,
        tilt: kU = 0,
        legs: MU = [0, 0],
        arms: ZU = 0,
        spread: nU = 0
      } = oU, TU = uR * Math.cos(DU) - XR * Math.sin(DU), hU = uR * Math.sin(DU) + XR * Math.cos(DU), PU = yU([0, -qU, RU]);
      return {
        LowerBody: {
          timeFraction: UU,
          position: PU,
          rotation: yU([0, 0, 0])
        },
        UpperBody: {
          timeFraction: UU,
          position: PU,
          rotation: yU([DU, 0, kU])
        },
        HeadMesh: {
          timeFraction: UU,
          position: yU([0, TU - uR - qU, hU - XR + RU]),
          rotation: yU([DU + VU, 0, kU])
        },
        LegLeftMesh: {
          timeFraction: UU,
          rotation: yU([MU[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: UU,
          rotation: yU([MU[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: yU([ZU, 0, nU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: yU([ZU, 0, -nU])
        }
      }
    }

    function iR(UU, oU, yU) {
      return dR(cR, UU, oU, yU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function fR(UU) {
      return "number" === typeof UU ? [UU, UU] : UU
    }

    function UD(UU, oU, yU) {
      const {
        rise: qU = 0,
        shift: RU = 0,
        torso: DU = 0,
        twist: VU = 0,
        tilt: kU = 0,
        nod: MU = 0,
        cock: ZU = 0,
        arms: nU = 0,
        spread: TU = 0
      } = oU, [hU, PU] = fR(nU), [pU, mU] = fR(TU);
      return {
        TorsoNode: {
          timeFraction: UU,
          position: yU([0, qU, RU]),
          rotation: yU([DU, VU, kU])
        },
        HeadMesh: {
          timeFraction: UU,
          rotation: yU([MU, 0, ZU])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: yU([hU, 0, pU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: yU([PU, 0, -mU])
        }
      }
    }
    const oD = [1.0625, -1, 0];

    function yD(UU) {
      return "number" === typeof UU ? [UU, UU] : UU
    }

    function qD(UU, oU, yU) {
      const {
        drop: qU = 0,
        shift: RU = 0,
        torso: DU = 0,
        tilt: VU = 0,
        nod: kU = 0,
        cock: MU = 0,
        legs: ZU = [0, 0],
        arms: nU = 0,
        spread: TU = 0
      } = oU, [hU, PU] = yD(nU), [pU, mU] = yD(TU), CU = -DU, wU = -VU, [KU, FU, eU] = function(UU, oU) {
        const [yU, qU, RU] = [-oD[0], oD[1], -oD[2]], DU = yU * Math.cos(oU) - qU * Math.sin(oU), VU = yU * Math.sin(oU) + qU * Math.cos(oU);
        return [DU - yU, -(VU * Math.cos(UU) - RU * Math.sin(UU) - qU), VU * Math.sin(UU) + RU * Math.cos(UU) - RU]
      }(CU, wU), lU = yU([0, -qU, RU]);
      return {
        TorsoNode: {
          timeFraction: UU,
          position: yU([KU, FU - qU, eU + RU]),
          rotation: yU([CU, 0, wU])
        },
        HeadMesh: {
          timeFraction: UU,
          rotation: yU([-kU, 0, -MU])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: yU([-hU, 0, -pU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: yU([-PU, 0, mU])
        },
        LegLeftMesh: {
          timeFraction: UU,
          position: lU,
          rotation: yU([-ZU[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: UU,
          position: lU,
          rotation: yU([-ZU[1], 0, 0])
        }
      }
    }
    var RD = yU(40044),
      DD = yU(41396),
      VD = yU(41635);

    function kD(UU, oU, yU) {
      var qU, RU;
      const DU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return UU + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - UU) * yU
        },
        [VU, kU] = null !== (qU = UU.legs) && void 0 !== qU ? qU : [0, 0],
        [MU, ZU] = null !== (RU = oU.legs) && void 0 !== RU ? RU : [0, 0];
      return {
        drop: DU(UU.drop, oU.drop),
        shift: DU(UU.shift, oU.shift),
        torso: DU(UU.torso, oU.torso),
        nod: DU(UU.nod, oU.nod),
        tilt: DU(UU.tilt, oU.tilt),
        legs: [DU(VU, MU), DU(kU, ZU)],
        arms: DU(UU.arms, oU.arms),
        spread: DU(UU.spread, oU.spread)
      }
    }
    const MD = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      ZD = iR(4400, !0, [
        [0, MD],
        [.16, {
          ...MD,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, MD],
        [.44, {
          ...MD,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, kD(MD, ER, .7)],
        [.66, kD(MD, ER, .78)],
        [.74, kD(MD, WR, .65)],
        [.86, {
          ...MD,
          drop: .14
        }],
        [1, MD]
      ], "catmull-rom-spline"),
      nD = {
        ...MD,
        drop: .14,
        torso: .3,
        spread: .4
      },
      TD = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      hD = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      PD = {
        caveGolem: ZD,
        magmaGolem: iR(3600, !0, [
          [0, nD],
          [.12, {
            ...nD,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...nD,
            tilt: -.08
          }],
          [.4, {
            ...nD,
            tilt: .06,
            drop: .11
          }],
          [.52, kD(nD, ER, .9)],
          [.62, kD(nD, WR, .8)],
          [.7, kD(nD, WR, .45)],
          [.78, kD(nD, WR, .85)],
          [.9, {
            ...nD,
            drop: .17
          }],
          [1, nD]
        ], "catmull-rom-spline"),
        frostWraith: function(UU, oU, yU) {
          return dR(UD, UU, oU, yU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, TD],
          [.14, {
            ...TD,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...TD,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...TD,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...TD,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...TD,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...TD,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...TD,
            rise: .16,
            tilt: -.04
          }],
          [1, TD]
        ], "catmull-rom-spline"),
        tikiTerror: function(UU, oU, yU) {
          return dR(qD, UU, oU, yU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, hD],
          [.16, {
            ...hD,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, hD],
          [.44, {
            ...hD,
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
            ...hD,
            drop: .1
          }],
          [1, hD]
        ], "catmull-rom-spline")
      },
      pD = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      mD = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      CD = Object.fromEntries(Object.entries(PD).map((UU => {
        let [oU, yU] = UU;
        return [oU, (0, VD.d)((0, RD.h)(yU), oU)]
      })));

    function wD(UU) {
      const oU = function(UU) {
        var oU;
        const yU = (0, DD.c)(UU).poseRig;
        return null !== (oU = mD[UU]) && void 0 !== oU ? oU : void 0 === yU ? null : pD[yU]
      }(UU);
      return null === oU ? null : CD[oU]
    }

    function KD(UU) {
      return {
        "--difficulty-colour": UU
      }
    }
    const FD = (0, aU.lazy)((() => (0, SR.b)(yU.e(245).then((() => yU(55979))), (UU => UU.MobPreview))));

    function eD(UU) {
      var oU, yU, qU;
      let {
        picker: RU,
        controller: DU
      } = UU;
      const {
        t: VU
      } = (0, TR.J)(), kU = aR(), {
        page: MU
      } = RU;
      return (0, PR.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: kU,
        onKeyDown: UU => {
          "ArrowLeft" === UU.key ? (UU.preventDefault(), UU.stopPropagation(), DU.previous()) : "ArrowRight" === UU.key ? (UU.preventDefault(), UU.stopPropagation(), DU.next()) : rR(UU)
        },
        style: KD(MU.colour),
        children: [(0, PR.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, PR.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: RU.dungeonName
          }), (0, PR.jsx)(sR.i, {
            padIgnore: !0,
            onClick: DU.dismiss
          })]
        }), (0, PR.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, PR.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, PR.jsx)(sR.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !RU.canPrevious,
              onClick: DU.previous,
              children: (0, PR.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, PR.jsx)(jR.c, {
                  name: "angle-up"
                })
              })
            }), (0, PR.jsxs)("div", {
              className: RR()("SkyblockBossPickerBoss", {
                Locked: !MU.unlocked
              }),
              children: [null !== MU.bossMobType && (0, PR.jsx)(aU.Suspense, {
                fallback: (0, PR.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, PR.jsx)(FD, {
                  className: "SkyblockBossPickerModel",
                  mobType: MU.bossMobType,
                  variation: MU.bossMobVariation,
                  animation: null !== (oU = wD(MU.bossMobType)) && void 0 !== oU ? oU : void 0
                })
              }), null === MU.bossMobType && (0, PR.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, PR.jsx)(sR.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !RU.canNext,
              onClick: DU.next,
              children: (0, PR.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, PR.jsx)(jR.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, PR.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, PR.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [MU.beaten && (0, PR.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), MU.label]
            }), (0, PR.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (yU = MU.bossName) && void 0 !== yU ? yU : "???"
            }), (0, PR.jsxs)("span", {
              className: RR()("SkyblockBossPickerRecord", {
                Locked: null !== MU.lockedHint
              }),
              children: [null !== MU.lockedHintHighlight && (0, PR.jsxs)(PR.Fragment, {
                children: [MU.lockedHintHighlight.before, (0, PR.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: KD(MU.lockedHintHighlight.colour),
                  children: [null !== MU.lockedHintHighlight.icon && (0, PR.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, PR.jsx)(MR.d, {
                      itemName: MU.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), MU.lockedHintHighlight.name]
                }), MU.lockedHintHighlight.after]
              }), null === MU.lockedHintHighlight && (null !== (qU = MU.lockedHint) && void 0 !== qU ? qU : MU.summary)]
            })]
          }), (0, PR.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: RU.pages.map((UU => (0, PR.jsx)("span", {
              className: RR()("SkyblockBossPickerDot", {
                Current: UU.current,
                Locked: !UU.unlocked
              }),
              style: KD(UU.colour)
            }, UU.difficulty)))
          }), (0, PR.jsx)(sR.q, {
            className: "SkyblockBossPickerFight",
            disabled: !MU.unlocked,
            onClick: DU.enter,
            children: VU("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function lD(UU) {
      let {
        dungeon: oU,
        select: yU
      } = UU;
      return (0, PR.jsxs)(sR.e, {
        className: RR()("SkyblockDungeonCard", {
          Selected: oU.selected
        }),
        onClick: () => {
          yU(oU.id)
        },
        children: [(0, PR.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, PR.jsx)("strong", {
            children: oU.name
          }), (0, PR.jsx)("span", {
            children: oU.beatenSummary
          })]
        }), (0, PR.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: oU.difficulties.map((UU => (0, PR.jsxs)("span", {
            className: RR()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: UU.beaten
            }),
            style: KD(UU.colour),
            title: UU.summary,
            children: [UU.beaten && (0, PR.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), UU.label]
          }, UU.difficulty)))
        })]
      })
    }

    function sD(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(io, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)(),
        RU = aR();
      return yU.enabled ? (0, PR.jsxs)(lR.e, {
        show: yU.open,
        close: oU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [yU.picker && (0, PR.jsx)(eD, {
          picker: yU.picker,
          controller: oU
        }), !yU.picker && (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: RU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: qU("skyblockGame:dungeons")
              }), (0, PR.jsx)("p", {
                children: qU("skyblockGame:dungeonsIntro")
              })]
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              onClick: oU.dismiss
            })]
          }), (0, PR.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, PR.jsx)("div", {
              className: "SkyblockDungeonList",
              children: yU.dungeons.map((UU => (0, PR.jsx)(lD, {
                dungeon: UU,
                select: oU.select
              }, UU.id)))
            }), yU.detail && (0, PR.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, PR.jsx)("h3", {
                children: yU.detail.name
              }), (0, PR.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: yU.detail.difficulties.map((UU => (0, PR.jsxs)("li", {
                  className: RR()("SkyblockDungeonRecord", {
                    Beaten: UU.beaten
                  }),
                  children: [(0, PR.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: KD(UU.colour),
                    children: [UU.beaten && (0, PR.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), UU.label]
                  }), (0, PR.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: UU.summary
                  })]
                }, UU.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function rD(UU) {
      let {
        collection: oU,
        select: yU
      } = UU;
      return (0, PR.jsxs)(sR.e, {
        className: RR()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: oU.selected,
          Locked: oU.locked
        }),
        ariaPressed: oU.selected,
        onClick: () => {
          yU(oU.id)
        },
        children: [(0, PR.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, PR.jsx)(MR.d, {
            itemName: oU.icon,
            amount: 0
          })
        }), (0, PR.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, PR.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, PR.jsx)("strong", {
              children: oU.name
            }), (0, PR.jsx)("span", {
              children: oU.tier
            })]
          }), (0, PR.jsx)(OR, {
            percent: oU.percent,
            label: `${oU.name}: ${oU.progress}`
          }), (0, PR.jsx)("span", {
            className: "SkyblockSkillXp",
            children: oU.progress
          })]
        })]
      })
    }

    function aD(UU) {
      let {
        collection: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)();
      return (0, PR.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, PR.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, PR.jsx)(MR.d, {
            itemName: oU.icon,
            amount: 0
          })
        }), (0, PR.jsx)("h3", {
          children: oU.name
        }), (0, PR.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: oU.tier
        }), (0, PR.jsx)("p", {
          children: oU.locked ? yU("skyblockGame:collectionLocked") : oU.count
        }), null !== oU.nextReward && (0, PR.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, PR.jsx)("strong", {
            children: yU("skyblockGame:collectionNextReward")
          }), (0, PR.jsx)("span", {
            children: oU.nextReward
          })]
        }), (0, PR.jsx)(OR, {
          percent: oU.percent,
          label: oU.progress
        }), (0, PR.jsx)("p", {
          children: oU.progress
        })]
      })
    }

    function OD(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Fy, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)(),
        RU = aR();
      return yU.enabled ? (0, PR.jsx)(lR.e, {
        show: yU.open,
        close: oU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: RU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: qU("skyblockGame:collections")
              }), (0, PR.jsxs)("p", {
                children: [qU("skyblockGame:collectionsIntro"), " ", yU.tiersUnlocked]
              })]
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              onClick: oU.dismiss
            })]
          }), (0, PR.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: yU.categories.map((UU => (0, PR.jsxs)(sR.e, {
              className: RR()("SkyblockCollectionCategory", {
                Selected: UU.selected
              }),
              ariaPressed: UU.selected,
              padTabSelected: UU.selected,
              onClick: () => {
                oU.selectCategory(UU.id)
              },
              children: [(0, PR.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, PR.jsx)(MR.d, {
                  itemName: UU.icon,
                  amount: 0
                })
              }), (0, PR.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, PR.jsx)("strong", {
                  children: UU.label
                }), (0, PR.jsx)("span", {
                  children: UU.tiers
                })]
              })]
            }, UU.id)))
          }), (0, PR.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, PR.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: yU.collections.map((UU => (0, PR.jsx)(rD, {
                collection: UU,
                select: oU.select
              }, UU.id)))
            }), yU.detail && (0, PR.jsx)(aD, {
              collection: yU.detail
            })]
          })]
        })
      }) : null
    }
    const JD = ["completed", "active", "available", "locked"],
      GD = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function YD(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Hy, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)(),
        RU = aR();
      return yU.enabled ? (0, PR.jsx)(lR.e, {
        show: yU.open,
        close: oU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: RU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: qU("skyblockDevQuests:title")
              }), (0, PR.jsx)("p", {
                children: qU("skyblockDevQuests:intro")
              })]
            }), (0, PR.jsx)(sR.i, {
              onClick: oU.dismiss
            })]
          }), (0, PR.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [JD.map((UU => (0, PR.jsx)("span", {
              className: RR()("SkyblockQuestGraphLegendState", UU),
              children: qU(`skyblockDevQuests:state_${UU}`)
            }, UU))), GD.map((UU => (0, PR.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, PR.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, PR.jsx)("line", {
                  className: RR()("SkyblockQuestGraphEdge", UU),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), qU(`skyblockDevQuests:edge_${UU}`)]
            }, UU)))]
          }), (0, PR.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, PR.jsxs)("div", {
              className: RR()("SkyblockQuestGraphCanvas", {
                Planning: yU.planning
              }),
              style: {
                width: yU.width,
                height: yU.height
              },
              children: [(0, PR.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: yU.width,
                height: yU.height,
                "aria-hidden": "true",
                children: [(0, PR.jsx)("defs", {
                  children: (0, PR.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, PR.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), yU.edges.map((UU => (0, PR.jsx)("path", {
                  className: RR()("SkyblockQuestGraphEdge", UU.kind, {
                    InPlan: UU.inPlan
                  }),
                  d: UU.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, UU.key)))]
              }), yU.nodes.map((UU => (0, PR.jsxs)("button", {
                type: "button",
                className: RR()("SkyblockQuestGraphNode", UU.state, {
                  InPlan: UU.inPlan,
                  Hovered: UU.hovered
                }),
                style: {
                  left: UU.left,
                  top: UU.top,
                  width: 190,
                  height: 52
                },
                title: UU.id,
                onMouseEnter: () => {
                  oU.hover(UU.id)
                },
                onMouseLeave: () => {
                  oU.hover(null)
                },
                onFocus: () => {
                  oU.hover(UU.id)
                },
                onBlur: () => {
                  oU.hover(null)
                },
                onClick: () => {
                  oU.jump(UU.id)
                },
                children: [(0, PR.jsx)("strong", {
                  children: UU.name
                }), (0, PR.jsx)("span", {
                  children: UU.detail
                })]
              }, UU.id)))]
            })
          })]
        })
      }) : null
    }
    const QD = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      AD = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${dy}ms`,
        "--forge-duration": "2150ms"
      },
      HD = Array.from({
        length: 18
      }, ((UU, oU) => ({
        "--ember-left": `${(4+92*(.618034*oU%1)).toFixed(1)}%`,
        "--ember-size": 3 + oU % 3 * 2 + "px",
        "--ember-drift": 14 * (oU % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*oU%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*oU%8).toFixed(2)}s`
      })));

    function bD(UU) {
      if (UU.style.removeProperty("--part-size"), null === UU.parentElement || "wrap" === getComputedStyle(UU.parentElement).flexWrap) return;
      const oU = [...UU.children],
        yU = getComputedStyle(UU),
        qU = parseFloat(yU.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        RU = (UU.clientHeight - parseFloat(yU.rowGap) * (oU.length - 1)) / oU.length,
        DU = oU.map((UU => {
          const oU = getComputedStyle(UU),
            yU = UU.querySelector("h3"),
            DU = UU.querySelector(".SkyblockForgeParts");
          if (null === yU || null === DU) return qU;
          const VU = RU - parseFloat(oU.paddingTop) - parseFloat(oU.paddingBottom) - yU.offsetHeight - parseFloat(getComputedStyle(yU).marginBottom),
            kU = parseFloat(getComputedStyle(DU).columnGap),
            MU = DU.children.length;
          let ZU = 0;
          for (let qU = 1; qU <= MU; qU++) {
            const UU = Math.ceil(MU / qU);
            ZU = Math.max(ZU, Math.min((DU.clientWidth - kU * (qU - 1)) / qU, (VU - kU * (UU - 1)) / UU))
          }
          return ZU
        }));
      UU.style.setProperty("--part-size", `${Math.floor(Math.max(qU,Math.min(...DU)))}px`)
    }

    function xD(UU) {
      var oU, yU, qU, RU, DU;
      let {
        controller: VU
      } = UU;
      const kU = (0, hR.l)(fy, VU.getSnapshot()),
        {
          t: MU
        } = (0, TR.J)(),
        ZU = aR(),
        nU = function() {
          const UU = (0, aU.useRef)(null),
            oU = (0, aU.useRef)(null);
          return (0, aU.useLayoutEffect)((() => {
            null !== UU.current && bD(UU.current)
          })), (0, aU.useCallback)((yU => {
            var qU;
            null === (qU = oU.current) || void 0 === qU || qU.disconnect(), oU.current = null, UU.current = yU, null !== yU && (oU.current = new ResizeObserver((() => {
              bD(yU)
            })), oU.current.observe(yU))
          }), [])
        }(),
        TU = function(UU) {
          const oU = (0, aU.useRef)(null);
          return (0, aU.useLayoutEffect)((() => {
            const UU = oU.current;
            if (null !== UU) {
              UU.style.removeProperty("font-size");
              for (let oU = 1.7; oU > 1.1 && UU.scrollWidth > UU.clientWidth; oU -= .1) UU.style.fontSize = oU - .1 + "rem"
            }
          }), [UU]), (0, aU.useCallback)((UU => {
            oU.current = UU
          }), [])
        }(null === (oU = kU.preview) || void 0 === oU ? void 0 : oU.name),
        PU = (0, aU.useRef)(null),
        pU = (0, aU.useRef)({}),
        mU = kU.forging,
        CU = null !== (yU = null === mU || void 0 === mU ? void 0 : mU.preview.tier) && void 0 !== yU ? yU : 0,
        wU = null !== (qU = null === mU || void 0 === mU ? void 0 : mU.preview.named) && void 0 !== qU && qU,
        KU = (0, aU.useMemo)((() => {
          return null === mU ? null : {
            flames: (UU = CU, oU = wU, Array.from({
              length: 26 + 6 * UU + (oU ? 20 : 0)
            }, ((UU, oU) => {
              const yU = oU < 6,
                qU = Math.random() * Math.PI * 2,
                RU = yU ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                DU = Math.cos(qU) * RU,
                VU = Math.sin(qU) * RU - 2 - 3 * Math.random(),
                kU = Math.random(),
                [MU, ZU, nU] = yU ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : kU < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : kU < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [kU < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": MU,
                "--x0": `${(.15*DU).toFixed(2)}rem`,
                "--y0": `${(.15*VU).toFixed(2)}rem`,
                "--x": `${DU.toFixed(2)}rem`,
                "--y": `${VU.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${ZU.toFixed(2)}rem`,
                "--duration": `${Math.round(nU)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: Ey(CU, wU)
          };
          var UU, oU
        }), [null === mU || void 0 === mU ? void 0 : mU.id]);
      if (!kU.enabled) return null;
      const FU = kU.preview,
        eU = kU.arriving,
        lU = null !== eU && !eU.sameSword,
        sU = null !== FU && (0, PR.jsx)(MR.d, {
          itemName: FU.baseSword,
          amount: 0,
          enchantmentTier: FU.enchantmentTier
        });
      return (0, PR.jsx)(lR.e, {
        show: kU.open,
        close: VU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: ZU,
          onKeyDown: rR,
          children: [(0, PR.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: HD.map(((UU, oU) => (0, PR.jsx)("span", {
              style: UU
            }, oU)))
          }), (0, PR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: MU("skyblockGame:forgeTitle")
              }), (0, PR.jsx)("p", {
                children: MU("skyblockGame:forgeIntro")
              })]
            }), (0, PR.jsx)(sR.i, {
              onClick: VU.dismiss
            })]
          }), (0, PR.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, PR.jsx)("div", {
              ref: nU,
              className: RR()("SkyblockForgeSlots", {
                Locked: null !== mU
              }),
              children: kU.slots.map((UU => (0, PR.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, PR.jsx)("h3", {
                  children: UU.label
                }), (0, PR.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: UU.parts.map((oU => (0, PR.jsx)("button", {
                    type: "button",
                    className: RR()("SkyblockForgePart", {
                      Selected: oU.selected,
                      Missing: oU.placeholder
                    }),
                    disabled: oU.placeholder,
                    title: oU.placeholder ? MU("skyblockGame:forgePickParts") : oU.itemName,
                    "aria-pressed": oU.selected,
                    onClick: () => {
                      VU.select(UU.kind, oU.material)
                    },
                    children: (0, PR.jsx)(MR.d, {
                      itemName: oU.itemName,
                      amount: oU.owned
                    })
                  }, oU.material)))
                })]
              }, UU.kind)))
            }), (0, PR.jsxs)("div", {
              className: RR()("SkyblockForgeAnvil", {
                Named: null === FU || void 0 === FU ? void 0 : FU.named
              }),
              style: {
                "--tier": null === FU ? "transparent" : hU.Gb[FU.enchantmentTier]
              },
              children: [(0, PR.jsxs)("div", {
                className: RR()("SkyblockForgeAltar", {
                  Forging: null !== mU
                }),
                style: null === mU ? void 0 : AD,
                children: [(0, PR.jsxs)("div", {
                  className: RR()("SkyblockForgeMount", {
                    Arrive: null !== eU
                  }),
                  children: [null === FU && (0, PR.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, PR.jsx)(MR.d, {
                      itemName: kU.unformedSword,
                      amount: 0
                    })
                  }), null !== FU && (0, PR.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== FU && null === mU && (0, PR.jsx)("div", {
                    ref: PU,
                    className: "SkyblockForgeFloat",
                    children: (0, PR.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: sU
                    })
                  }), null !== FU && (0, PR.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Xy.map(((UU, oU) => (0, PR.jsx)("span", {
                      className: RR()({
                        Rune: "" !== UU.rune
                      }),
                      style: UU.style,
                      children: UU.rune
                    }, oU)))
                  }), null !== mU && null !== KU && (0, PR.jsxs)(PR.Fragment, {
                    children: [(0, PR.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, PR.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: KU.flames.map(((UU, oU) => (0, PR.jsx)("span", {
                        style: UU
                      }, oU)))
                    }), (0, PR.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: pU.current,
                      children: (0, PR.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: sU
                      })
                    }), (0, PR.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, PR.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (CU >= 4 || wU) && (0, PR.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, PR.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: KU.sparks.map(((UU, oU) => (0, PR.jsx)("span", {
                        style: UU
                      }, oU)))
                    }), (0, PR.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, PR.jsx)("p", {
                  className: RR()("SkyblockForgeStatus", null === (RU = kU.status) || void 0 === RU ? void 0 : RU.tone),
                  children: null === (DU = kU.status) || void 0 === DU ? void 0 : DU.text
                })]
              }), null === FU && (0, PR.jsx)("p", {
                className: RR()("SkyblockForgeName Waiting", {
                  ArriveText: lU
                }),
                children: MU(kU.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== FU && (0, PR.jsx)("h3", {
                ref: TU,
                className: RR()("SkyblockForgeName", {
                  ArriveText: lU
                }),
                title: FU.name,
                children: FU.name
              }), (null === FU || void 0 === FU ? void 0 : FU.named) && (0, PR.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: MU("skyblockGame:forgeSecret")
              }), (0, PR.jsxs)(sR.q, {
                className: "SkyblockForgeButton",
                disabled: !kU.canForge,
                title: null === FU ? void 0 : MU("skyblockGame:forgeCoalOwned", {
                  owned: String(kU.coalOwned)
                }),
                onClick: () => {
                  pU.current = function(UU) {
                    const oU = null === UU ? "none" : getComputedStyle(UU).transform,
                      yU = new DOMMatrixReadOnly("none" === oU ? void 0 : oU);
                    return {
                      "--settle-y": `${yU.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(yU.b,yU.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(PU.current), iy(), VU.forge(!(0, bo.d)())
                },
                children: [MU("skyblockGame:forgeButton"), null !== FU && (0, PR.jsxs)("span", {
                  className: RR()("SkyblockForgeCost", {
                    Short: FU.coalShort
                  }),
                  children: [(0, PR.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, PR.jsx)(MR.d, {
                      itemName: vy.e,
                      amount: 0
                    })
                  }), FU.coalCost]
                })]
              })]
            }), (0, PR.jsxs)("div", {
              className: RR()("SkyblockForgeDetails", {
                Named: null === FU || void 0 === FU ? void 0 : FU.named
              }),
              children: [(0, PR.jsx)("p", {
                className: RR()("SkyblockForgeLore", {
                  ArriveText: lU
                }),
                title: null === FU || void 0 === FU ? void 0 : FU.lore,
                children: null === FU || void 0 === FU ? void 0 : FU.lore
              }), (0, PR.jsxs)("dl", {
                className: RR()("SkyblockForgeStats", {
                  ArriveText: lU
                }),
                children: [null === FU && QD.map((UU => (0, PR.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, PR.jsx)("dt", {
                    children: MU(UU)
                  }), (0, PR.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, UU))), null === FU || void 0 === FU ? void 0 : FU.stats.map((UU => (0, PR.jsxs)("div", {
                  className: RR()("SkyblockForgeStat", {
                    Better: UU.better
                  }),
                  children: [(0, PR.jsx)("dt", {
                    children: UU.label
                  }), (0, PR.jsx)("dd", {
                    children: UU.value
                  })]
                }, UU.label)))]
              }), (0, PR.jsx)("ul", {
                className: RR()("SkyblockForgeEffects", {
                  ArriveText: lU
                }),
                children: null === FU || void 0 === FU ? void 0 : FU.effects.map((UU => (0, PR.jsx)("li", {
                  children: UU
                }, UU)))
              })]
            })]
          })]
        })
      })
    }
    var ND = yU(41641);

    function zD(UU) {
      let {
        itemName: oU,
        amount: yU,
        owned: qU
      } = UU;
      return (0, PR.jsxs)("span", {
        className: RR()("SmugglerPackPrice", {
          Short: yU > qU
        }),
        children: [(0, PR.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, PR.jsx)(MR.d, {
            itemName: oU,
            amount: 0
          })
        }), (0, PR.jsx)("span", {
          children: (0, nR.g)(yU)
        })]
      })
    }

    function vD(UU, oU) {
      return oU.justBought ? UU.justBought : oU.soldOut ? UU.soldOut : UU.buy
    }

    function tD(UU) {
      let {
        keys: oU,
        deal: yU,
        pending: qU,
        boughtCount: RU,
        onBuy: DU
      } = UU;
      const {
        t: VU
      } = (0, TR.J)(), kU = function(UU) {
        return UU.prices.every((UU => {
          let {
            amount: oU,
            owned: yU
          } = UU;
          return oU <= yU
        }))
      }(yU);
      return (0, PR.jsxs)("div", {
        className: RR()("SmugglerPackPocket", {
          Bought: yU.justBought,
          Unaffordable: !kU,
          SoldOut: yU.soldOut && !yU.justBought
        }),
        children: [(0, PR.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, PR.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, PR.jsx)(MR.d, {
            itemName: yU.itemName,
            amount: 0,
            enchantmentTier: yU.enchantmentTier
          }), yU.amount > 1 && (0, PR.jsx)("span", {
            className: "SmugglerPackAmount",
            children: VU(oU.amount, {
              amount: yU.amount
            })
          })]
        }), (0, PR.jsx)("h3", {
          children: yU.displayName
        }), (0, PR.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, PR.jsx)("div", {
            className: "SmugglerPackPrices",
            children: yU.prices.map((UU => (0, PR.jsx)(zD, {
              ...UU
            }, UU.itemName)))
          }), (0, PR.jsx)(sR.e, {
            className: "SmugglerPackBuy",
            disabled: yU.soldOut || !kU || qU,
            onClick: () => {
              DU(yU.slot)
            },
            children: VU(vD(oU, yU))
          })]
        })]
      }, yU.justBought ? RU : 0)
    }

    function gD(UU) {
      let {
        keys: oU,
        open: yU,
        onDismiss: qU,
        wallet: RU,
        deals: DU,
        rotatesAtMs: VU,
        status: kU,
        pending: MU,
        boughtCount: ZU,
        onBuy: nU,
        panelRef: TU,
        onKeyDown: hU
      } = UU;
      const {
        t: PU
      } = (0, TR.J)(), pU = (0, ND.c)(oU, VU, yU);
      return (0, PR.jsx)(lR.e, {
        show: yU,
        close: qU,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: TU,
          onKeyDown: hU,
          children: [(0, PR.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, PR.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, PR.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "smugglerPackTitle",
                children: PU(oU.title)
              }), (0, PR.jsx)("p", {
                children: PU(oU.intro)
              })]
            }), (0, PR.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, PR.jsx)("div", {
                className: "SmugglerPackWallet",
                children: RU.map((UU => {
                  let {
                    itemName: oU,
                    amount: yU
                  } = UU;
                  return (0, PR.jsx)(zD, {
                    itemName: oU,
                    amount: yU,
                    owned: yU
                  }, oU)
                }))
              }), (0, PR.jsx)(sR.i, {
                onClick: qU
              })]
            })]
          }), (0, PR.jsx)("div", {
            className: "SmugglerPackPockets",
            children: DU.map((UU => (0, PR.jsx)(tD, {
              keys: oU,
              deal: UU,
              pending: MU,
              boughtCount: ZU,
              onBuy: nU
            }, UU.slot)))
          }), (0, PR.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, PR.jsx)("span", {
              className: "SmugglerPackRotates",
              children: pU
            }), null !== kU && (0, PR.jsx)("span", {
              className: RR()("SmugglerPackStatus", kU.tone),
              children: kU.text
            })]
          })]
        })
      })
    }
    const LD = "Doom Rivet",
      ID = "Doom Crest",
      BD = {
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

    function jD(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(yq, oU.getSnapshot()),
        qU = aR();
      return yU.enabled ? (0, PR.jsx)(gD, {
        keys: BD,
        open: yU.open,
        onDismiss: oU.dismiss,
        wallet: [{
          itemName: LD,
          amount: yU.rivetsOwned
        }, {
          itemName: ID,
          amount: yU.crestsOwned
        }],
        deals: yU.deals.map((UU => ({
          ...UU,
          prices: [{
            itemName: LD,
            amount: UU.rivets,
            owned: yU.rivetsOwned
          }, {
            itemName: ID,
            amount: UU.crests,
            owned: yU.crestsOwned
          }].filter((UU => {
            let {
              amount: oU
            } = UU;
            return oU > 0
          }))
        }))),
        rotatesAtMs: yU.rotatesAtMs,
        status: yU.status,
        pending: yU.pending,
        boughtCount: yU.boughtCount,
        onBuy: oU.buy,
        panelRef: qU,
        onKeyDown: rR
      }) : null
    }

    function SD(UU) {
      let {
        phase: oU,
        className: yU
      } = UU;
      return (0, PR.jsx)("span", {
        className: RR()("SkyblockMoon", `Moon-${oU}`, yU),
        "aria-hidden": "true"
      })
    }

    function dD(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Dq, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)();
      return yU.enabled ? (0, PR.jsx)(VR.d, {
        placement: "statBars",
        children: (0, PR.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: RR()("SkyblockPassageChip", yU.open && "Open"),
          "aria-label": qU("skyblockGame:passageChipLabel", {
            phase: yU.phaseName
          }),
          title: qU("skyblockGame:passageChipLabel", {
            phase: yU.phaseName
          }),
          onMouseDown: UU => {
            UU.preventDefault()
          },
          onClick: oU.toggle,
          children: (0, PR.jsx)(SD, {
            phase: yU.phase
          }, yU.phase)
        })
      }) : null
    }

    function uD(UU) {
      let {
        fish: oU
      } = UU;
      return (0, PR.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, PR.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, PR.jsx)(MR.d, {
            itemName: oU.itemName,
            amount: 0
          })
        }), (0, PR.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, PR.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: oU.displayName
          }), (0, PR.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: oU.where
          })]
        })]
      })
    }

    function XD(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Dq, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)(),
        RU = aR();
      return yU.enabled ? (0, PR.jsx)(lR.e, {
        show: yU.open,
        close: oU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: RU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, PR.jsx)(SD, {
              phase: yU.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: qU("skyblockGame:passageTitle")
              }), (0, PR.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: yU.phaseName
              })]
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              onClick: oU.dismiss
            })]
          }), (0, PR.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: qU("skyblockGame:passageIntro")
          }), (0, PR.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, PR.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, PR.jsx)("h3", {
                children: qU("skyblockGame:passageVisiting")
              }), (0, PR.jsx)("ul", {
                className: "SkyblockPassageList",
                children: yU.visitors.map((UU => (0, PR.jsx)(uD, {
                  fish: UU
                }, UU.itemName)))
              })]
            }), (0, PR.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== yU.resting && (0, PR.jsxs)(PR.Fragment, {
                children: [(0, PR.jsx)("h3", {
                  children: qU("skyblockGame:passageResting")
                }), (0, PR.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, PR.jsx)(uD, {
                    fish: yU.resting
                  })
                })]
              }), (0, PR.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, PR.jsx)(SD, {
                  phase: yU.nextPhase
                }), (0, PR.jsx)("span", {
                  children: yU.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function ED() {
      return (0, PR.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((UU => (0, PR.jsx)("i", {
          style: {
            "--sparkle-index": UU
          }
        }, UU)))
      })
    }

    function WD(UU) {
      var oU;
      let {
        charm: yU,
        view: qU,
        controller: RU
      } = UU;
      const {
        t: DU
      } = (0, TR.J)(), VU = qU.shop, kU = (null === (oU = qU.sparkle) || void 0 === oU ? void 0 : oU.id) === yU.id;
      return (0, PR.jsxs)("li", {
        className: RR()("SkyblockLampLightCharm", yU.owned && "Owned", yU.socketed && "Socketed"),
        children: [kU && (0, PR.jsx)(ED, {}, qU.sparkle.count), (0, PR.jsx)("h4", {
          children: yU.name
        }), (0, PR.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: yU.effect
        }), (0, PR.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: yU.lines.map((UU => (0, PR.jsxs)("li", {
            className: RR()("SkyblockLampLightOddsLine", "better" === UU.tone ? "Better" : "worse" === UU.tone ? "Worse" : "Same"),
            children: [(0, PR.jsx)("span", {
              className: "Before",
              children: UU.before
            }), (0, PR.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, PR.jsx)("span", {
              className: "After",
              children: UU.after
            })]
          }, UU.label)))
        }), (0, PR.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: yU.owned ? yU.socketed ? (0, PR.jsxs)(PR.Fragment, {
            children: [(0, PR.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: DU("skyblockGame:lampLightSocketed")
            }), (0, PR.jsx)(sR.S, {
              disabled: !qU.canCommand,
              ariaLabel: DU("skyblockGame:lampLightRemoveLabel", {
                charm: yU.name
              }),
              onClick: () => {
                RU.socket(null)
              },
              children: DU("skyblockGame:lampLightRemove")
            })]
          }) : (0, PR.jsx)(sR.e, {
            disabled: !qU.canCommand || !VU.heldRod,
            ariaLabel: DU("skyblockGame:lampLightSocketLabel", {
              charm: yU.name
            }),
            onClick: () => {
              RU.socket(yU.id)
            },
            children: DU("skyblockGame:lampLightSocket")
          }) : (0, PR.jsx)(sR.e, {
            disabled: !qU.canCommand || !yU.affordable,
            ariaLabel: DU("skyblockGame:lampLightBuyLabel", {
              item: yU.name,
              cost: yU.cost
            }),
            onClick: () => {
              RU.buy(yU.id)
            },
            children: yU.cost
          })
        })]
      })
    }

    function cD(UU) {
      var oU;
      let {
        tint: yU,
        view: qU,
        controller: RU
      } = UU;
      const {
        t: DU
      } = (0, TR.J)();
      return (0, PR.jsxs)("li", {
        className: RR()("SkyblockLampLightTint", yU.wearing && "Wearing"),
        style: {
          "--tint-colour": yU.colour
        },
        children: [(null === (oU = qU.sparkle) || void 0 === oU ? void 0 : oU.id) === yU.id && (0, PR.jsx)(ED, {}, qU.sparkle.count), (0, PR.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, PR.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: yU.name
        }), yU.wearing ? (0, PR.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: DU("skyblockGame:lampLightWearing")
        }) : (0, PR.jsx)(sR.e, {
          disabled: !qU.canCommand || !yU.owned && !yU.affordable,
          ariaLabel: yU.owned ? DU("skyblockGame:lampLightWearLabel", {
            tint: yU.name
          }) : DU("skyblockGame:lampLightBuyLabel", {
            item: yU.name,
            cost: yU.cost
          }),
          onClick: () => {
            yU.owned ? RU.wearTint(yU.id) : RU.buy(yU.id)
          },
          children: yU.owned ? DU("skyblockGame:lampLightWear") : yU.cost
        })]
      })
    }

    function iD(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Kq, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)(),
        RU = yU.shop;
      return (0, PR.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, PR.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, PR.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: yU.balance
          }), (0, PR.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": yU.releasing,
            className: RR()("SkyblockLampLightSwitch", yU.releasing && "On"),
            disabled: yU.releasing ? "ready" !== yU.status : !yU.canCommand,
            onClick: () => {
              oU.setRelease(!yU.releasing)
            },
            children: [(0, PR.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, PR.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), qU("skyblockGame:lampLightRelease")]
          }), (0, PR.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: qU("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== yU.notice && (0, PR.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: yU.notice
        }), null !== RU && (0, PR.jsxs)(PR.Fragment, {
          children: [(0, PR.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, PR.jsx)("h3", {
              children: qU("skyblockGame:lampLightCharms")
            }), (0, PR.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: RU.oddsFor
            }), (0, PR.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((UU => (0, PR.jsx)("button", {
                type: "button",
                "aria-pressed": yU.situation === UU,
                className: RR()("SkyblockLampLightSituation", yU.situation === UU && "Selected"),
                onClick: () => {
                  oU.setSituation(UU)
                },
                children: qU("open" === UU ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, UU)))
            })]
          }), !RU.heldRod && (0, PR.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: qU("skyblockGame:lampLightHoldRod")
          }), (0, PR.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: RU.charms.map((UU => (0, PR.jsx)(WD, {
              charm: UU,
              view: yU,
              controller: oU
            }, UU.id)))
          }), (0, PR.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, PR.jsx)("h3", {
              children: qU("skyblockGame:lampLightTints")
            })
          }), (0, PR.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, PR.jsxs)("li", {
              className: RR()("SkyblockLampLightTint", "Islands", RU.wearingIslandColours && "Wearing"),
              children: [(0, PR.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, PR.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: qU("skyblockGame:lampLightIslandColours")
              }), RU.wearingIslandColours ? (0, PR.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: qU("skyblockGame:lampLightWearing")
              }) : (0, PR.jsx)(sR.e, {
                disabled: !yU.canCommand,
                ariaLabel: qU("skyblockGame:lampLightWearLabel", {
                  tint: qU("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  oU.wearTint(null)
                },
                children: qU("skyblockGame:lampLightWear")
              })]
            }), RU.tints.map((UU => (0, PR.jsx)(cD, {
              tint: UU,
              view: yU,
              controller: oU
            }, UU.id)))]
          })]
        })]
      })
    }

    function fD(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Kq, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)();
      return yU.releasing ? (0, PR.jsx)(VR.d, {
        children: (0, PR.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            oU.setRelease(!1)
          },
          children: [(0, PR.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, PR.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [qU("skyblockGame:lampLightReleasing"), " \xb7 ", yU.balance]
          }), (0, PR.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: qU("skyblockGame:lampLightKeepCatches")
          }), null !== yU.gained && (0, PR.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: yU.gained.text
          }, yU.gained.count)]
        })
      }) : null
    }

    function UV(UU) {
      let {
        island: oU,
        view: yU,
        aim: qU
      } = UU;
      const {
        t: RU
      } = (0, TR.J)(), DU = oU.featuredFish;
      return (0, PR.jsxs)("li", {
        className: RR()("SkyblockKeepersChairIsland", `Island-${oU.id}`, oU.favoured && "Aimed", !oU.relit && "Dark"),
        children: [(0, PR.jsx)("h3", {
          children: oU.name
        }), oU.relit && null !== DU ? (0, PR.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, PR.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: RU("skyblockGame:keepersChairTideNotice")
          }), (0, PR.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, PR.jsx)(MR.d, {
              itemName: DU.itemName,
              amount: 0
            })
          }), (0, PR.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: DU.displayName
          })]
        }) : (0, PR.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, PR.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: RU("skyblockGame:keepersChairDark")
          })
        }), oU.relit && (oU.favoured ? (0, PR.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: RU("skyblockGame:keepersChairAimed")
        }) : (0, PR.jsx)(sR.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !yU.canAim,
          ariaLabel: RU("skyblockGame:keepersChairAimLabel", {
            island: oU.name
          }),
          onClick: () => {
            qU(oU.id)
          },
          children: RU("skyblockGame:keepersChairAim")
        }))]
      }, oU.favoured ? yU.aimedCount : 0)
    }

    function oV(UU) {
      let {
        controller: oU,
        lampLight: yU
      } = UU;
      const qU = (0, hR.l)(nq, oU.getSnapshot()),
        RU = (0, hR.l)(Kq, yU.getSnapshot()),
        [DU, VU] = (0, aU.useState)("lamp"),
        {
          t: kU
        } = (0, TR.J)(),
        MU = aR();
      if (!qU.enabled) return null;
      const ZU = "light" === DU && RU.enabled;
      return (0, PR.jsx)(lR.e, {
        show: qU.open,
        close: oU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: RR()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", ZU && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: MU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: kU("skyblockGame:keepersChairTitle")
              }), (0, PR.jsx)("p", {
                children: kU(ZU ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              ariaLabel: kU("skyblockGame:keepersChairClose"),
              onClick: oU.dismiss
            })]
          }), RU.enabled && (0, PR.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((UU => (0, PR.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === UU === ZU,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === UU === ZU ? "true" : void 0,
              className: RR()("SkyblockKeepersChairTab", "light" === UU === ZU && "Selected"),
              onClick: () => {
                VU(UU)
              },
              children: [kU("lamp" === UU ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === UU && (0, PR.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: RU.balance
              })]
            }, UU)))
          }), ZU ? (0, PR.jsx)(iD, {
            controller: yU
          }) : (0, PR.jsx)(yV, {
            view: qU,
            controller: oU
          })]
        })
      })
    }

    function yV(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, TR.J)();
      return (0, PR.jsxs)(PR.Fragment, {
        children: [(0, PR.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: oU.islands.map((UU => (0, PR.jsx)(UV, {
            island: UU,
            view: oU,
            aim: yU.aim
          }, UU.id)))
        }), null !== oU.almanac && (0, PR.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, PR.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: qU("skyblockGame:passageTitle")
          }), (0, PR.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, PR.jsx)(SD, {
              phase: oU.almanac.phase
            }), oU.almanac.phaseName]
          }), (0, PR.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, PR.jsx)(SD, {
              phase: oU.almanac.nextPhase
            }), oU.almanac.next]
          })]
        }), (0, PR.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, PR.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: qU("skyblockGame:keepersChairFavour")
          }), oU.aimed && (0, PR.jsx)(sR.S, {
            className: "SkyblockKeepersChairRest",
            disabled: !oU.canAim,
            onClick: () => {
              yU.aim(null)
            },
            children: qU("skyblockGame:keepersChairRest")
          })]
        }), null !== oU.status && (0, PR.jsx)("p", {
          className: RR()("SkyblockKeepersChairStatus", "refused" === oU.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: oU.status.text
        })]
      })
    }

    function qV(UU) {
      let {
        controller: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)(), qU = (0, hR.l)(hq, oU.getSnapshot());
      if (!qU.enabled) return null;
      const RU = qU.freshCount > 0 ? yU("skyblockGame:reachLogOpenNews", {
        count: qU.freshCount
      }) : yU("skyblockGame:reachLogOpen");
      return (0, PR.jsx)(VR.d, {
        placement: "statBars",
        children: (0, PR.jsxs)("button", {
          type: "button",
          className: RR()("SkyblockReachLogButton", qU.freshCount > 0 && "HasNews", qU.pending && "Pending"),
          "aria-label": RU,
          title: RU,
          onClick: oU.ask,
          children: [qU.news && (0, PR.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${qU.newsToken}`), (0, PR.jsx)("span", {
            className: RR()("SkyblockReachLogIcon", qU.news && "Jump"),
            "aria-hidden": "true",
            children: (0, PR.jsx)(MR.d, {
              itemName: pq,
              amount: 0
            })
          }, `icon:${qU.newsToken}`), qU.freshCount > 0 && (0, PR.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: qU.freshCount
          })]
        })
      })
    }

    function RV(UU) {
      let {
        gift: oU
      } = UU;
      return (0, PR.jsx)("li", {
        className: RR()("SkyblockRegularsGift", oU.given && "Given"),
        children: oU.text
      })
    }

    function DV(UU) {
      let {
        regular: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)();
      return (0, PR.jsxs)("li", {
        className: RR()("SkyblockRegularsCard", oU.tagged ? "Tagged" : "Untagged", oU.resting && "Resting"),
        children: [(0, PR.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, PR.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: oU.fishName,
            children: (0, PR.jsx)(MR.d, {
              itemName: oU.itemName,
              amount: 0
            })
          }), (0, PR.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, PR.jsx)("h3", {
              children: oU.name
            }), (0, PR.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: oU.fishName
            })]
          })]
        }), (0, PR.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: oU.line
        }), (0, PR.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, PR.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: oU.size
          }), oU.tagged && (0, PR.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: oU.resting ? yU("skyblockGame:regularsResting") : oU.meetings
          })]
        }), (0, PR.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: oU.chance
        }), (0, PR.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: oU.gifts.map((UU => (0, PR.jsx)(RV, {
            gift: UU
          }, UU.text)))
        }), oU.history.length > 0 && (0, PR.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: oU.history.map(((UU, oU) => (0, PR.jsx)("li", {
            children: UU
          }, oU)))
        })]
      })
    }

    function VV(UU) {
      let {
        controller: oU,
        island: yU
      } = UU;
      const {
        t: qU
      } = (0, TR.J)(), RU = (0, hR.l)(vq, oU.getSnapshot()), DU = RU.islands.find((UU => UU.id === yU));
      if (!RU.enabled || void 0 === DU) return null;
      const VU = qU("skyblockGame:regularsOpen");
      return (0, PR.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": VU,
        title: VU,
        onClick: () => {
          oU.openIsland(yU)
        },
        children: [(0, PR.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: qU("skyblockGame:regularsTitle")
        }), DU.regulars.map((UU => (0, PR.jsx)("span", {
          className: RR()("SkyblockRegularsStripIcon", UU.tagged && "Tagged"),
          title: UU.name,
          children: (0, PR.jsx)(MR.d, {
            itemName: UU.itemName,
            amount: 0
          })
        }, UU.id)))]
      })
    }

    function kV(UU) {
      var oU;
      let {
        controller: yU
      } = UU;
      const qU = (0, hR.l)(vq, yU.getSnapshot()),
        {
          t: RU
        } = (0, TR.J)(),
        DU = aR();
      if (!qU.enabled) return null;
      const VU = null !== (oU = qU.islands.find((UU => UU.id === qU.selected))) && void 0 !== oU ? oU : null;
      return (0, PR.jsx)(lR.e, {
        show: qU.open,
        close: yU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: DU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: RU("skyblockGame:regularsTitle")
              }), (0, PR.jsx)("p", {
                children: RU("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              onClick: yU.dismiss
            })]
          }), (0, PR.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: qU.islands.map((UU => {
              const oU = UU.id === qU.selected;
              return (0, PR.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": oU,
                "data-pad-tab": !0,
                "data-pad-selected": oU ? "true" : void 0,
                className: RR()("SkyblockReachLogTab", `Island-${UU.id}`, oU && "Selected", UU.charm.given && "GoldPage"),
                onClick: () => {
                  yU.selectIsland(UU.id)
                },
                children: (0, PR.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: UU.name
                })
              }, UU.id)
            }))
          }), (0, PR.jsxs)("div", {
            className: RR()("SkyblockRegularsPage", null !== VU && `Island-${VU.id}`),
            role: "tabpanel",
            children: [(0, PR.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: RU("skyblockGame:regularsHow")
            }), null !== VU && (0, PR.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: VU.regulars.map((UU => (0, PR.jsx)(DV, {
                regular: UU
              }, UU.id)))
            })]
          }), null !== VU && (0, PR.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, PR.jsx)("span", {
              className: RR()("SkyblockRegularsCharm", VU.charm.given && "Given"),
              children: VU.charm.text
            })
          })]
        })
      })
    }
    const MV = [{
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
      ZV = Array.from({
        length: 6
      }, ((UU, oU) => ({
        "--x": `${(88*(.618034*oU%1)).toFixed(1)}%`,
        "--y": `${(10+37*oU%70).toFixed(1)}%`,
        "--size": 7 + oU % 3 * 3 + "rem",
        "--drift-x": 3 * (oU % 3 - 1) + "rem",
        "--drift-y": 2 * (oU % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + oU % 4 * 3 + "s",
        "--delay": 2.5 * -oU + "s"
      }))),
      nV = Array.from({
        length: 14
      }, ((UU, oU) => ({
        "--left": `${(3+94*((.618034*oU+.3)%1)).toFixed(1)}%`,
        "--size": 4 + oU % 4 * 2 + "px",
        "--sway": oU % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*oU%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*oU%12).toFixed(2)}s`
      }))),
      TV = (0, aU.memo)((function(UU) {
        let {
          island: oU
        } = UU;
        return (0, PR.jsxs)("div", {
          className: RR()("SkyblockReachLogDepths", null !== oU && `Island-${oU}`),
          "aria-hidden": "true",
          children: [MV.map(((UU, oU) => (0, PR.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: UU
          }, `shaft${oU}`))), ZV.map(((UU, oU) => (0, PR.jsx)("span", {
            className: RR()("SkyblockReachLogMote", oU % 2 === 1 && "Violet"),
            style: UU
          }, `mote${oU}`))), nV.map(((UU, oU) => (0, PR.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: UU
          }, `bubble${oU}`)))]
        })
      })),
      hV = 100;

    function PV(UU) {
      let {
        view: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)();
      if (null === oU || 0 === oU.total) return null;
      const qU = hV * oU.aspect,
        RU = yU("skyblockGame:hiddenWatersCount", {
          found: oU.found,
          total: oU.total
        });
      return (0, PR.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${yU("skyblockGame:hiddenWatersTitle")}: ${RU}`,
        children: [(0, PR.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${qU}`,
          "aria-hidden": "true",
          children: [oU.islands.map(((UU, oU) => (0, PR.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (UU.left + UU.width / 2) * hV,
            cy: (UU.top + UU.height / 2) * qU,
            rx: UU.width / 2 * hV,
            ry: UU.height / 2 * qU
          }, oU))), oU.pins.map(((UU, oU) => (0, PR.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: UU.left * hV,
            cy: UU.top * qU,
            r: 13
          }, oU)))]
        }), (0, PR.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, PR.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: yU("skyblockGame:hiddenWatersTitle")
          }), (0, PR.jsx)("span", {
            className: oU.found === oU.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: RU
          })]
        })]
      })
    }

    function pV(UU) {
      let {
        view: oU,
        island: yU
      } = UU;
      const {
        t: qU
      } = (0, TR.J)(), RU = null === oU || void 0 === oU ? void 0 : oU.glimpses.get(yU);
      return void 0 === RU || 0 === RU.length ? null : (0, PR.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, PR.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: qU("skyblockGame:hiddenWatersGlimpsed")
        }), (0, PR.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: RU.map((UU => (0, PR.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, PR.jsx)(MR.d, {
              itemName: UU,
              amount: 0
            })
          }, UU)))
        })]
      })
    }
    const mV = ["Bronze", "Silver", "Gold"],
      CV = [{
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
      wV = CV.slice(0, 2);

    function KV(UU) {
      return UU ? CV : wV
    }

    function FV(UU) {
      let {
        fish: oU,
        letGoShown: yU
      } = UU;
      const {
        t: qU
      } = (0, TR.J)();
      return (0, PR.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [mV.map(((UU, yU) => {
          const RU = yU < oU.marks;
          return (0, PR.jsx)("span", {
            className: RR()("SkyblockReachLogPip", UU, RU && "Earned", RU && oU.fresh && yU === oU.marks - 1 && "Newest"),
            title: qU(Pq[yU])
          }, UU)
        })), (0, PR.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), KV(yU).map(((UU, yU) => (0, PR.jsx)("span", {
          className: RR()("SkyblockReachLogRibbon", UU.className, !0 === oU.ribbons[yU] && "Earned"),
          title: qU(UU.titleKey)
        }, UU.className)))]
      })
    }

    function eV(UU) {
      let {
        letGoShown: oU,
        haloShown: yU
      } = UU;
      const {
        t: qU
      } = (0, TR.J)();
      return (0, PR.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, PR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: qU("skyblockGame:reachLogMarks"),
          children: [(0, PR.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), qU("skyblockGame:reachLogLegendMarks")]
        }), KV(oU).map((UU => (0, PR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: qU(UU.titleKey),
          children: [(0, PR.jsx)("span", {
            className: RR()("SkyblockReachLogRibbon", UU.className, "Earned")
          }), qU(UU.legendKey)]
        }, UU.className))), (0, PR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: qU("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, PR.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), qU("skyblockGame:reachLogLegendGlimmer")]
        }), yU && (0, PR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: qU("skyblockGame:reachLogHaloTitle"),
          children: [(0, PR.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), qU("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function lV(UU) {
      let {
        returner: oU
      } = UU;
      return (0, PR.jsxs)("div", {
        className: RR()("SkyblockReachLogReturner", oU.back && "Back"),
        children: [(0, PR.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, PR.jsx)(MR.d, {
            itemName: oU.itemName,
            amount: 0
          })
        }), (0, PR.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: oU.line
        })]
      })
    }

    function sV(UU) {
      let {
        fish: oU,
        letGoShown: yU
      } = UU;
      const {
        t: qU
      } = (0, TR.J)();
      return (0, PR.jsxs)("li", {
        className: RR()("SkyblockReachLogCard", oU.caught ? "Caught" : "Unknown", oU.marks >= 3 && "GoldCard", oU.fresh && "Fresh", oU.visitor && "Visitor"),
        children: [oU.visitor && (0, PR.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: qU("skyblockGame:reachLogVisitor")
        }), oU.fresh && Array.from({
          length: 4
        }, ((UU, oU) => (0, PR.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, oU))), (0, PR.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [oU.halo && (0, PR.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: qU("skyblockGame:reachLogHaloTitle")
          }), (0, PR.jsx)(MR.d, {
            itemName: oU.itemName,
            amount: 0
          }), oU.glimmer && (0, PR.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: qU("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, PR.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: oU.name
        }), (0, PR.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: oU.chance
        }), (0, PR.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: oU.best
        }), (0, PR.jsx)(FV, {
          fish: oU,
          letGoShown: yU
        })]
      })
    }

    function rV(UU) {
      let {
        page: oU,
        letGoShown: yU,
        hiddenWaters: qU
      } = UU;
      const {
        t: RU
      } = (0, TR.J)();
      return oU.awake ? (0, PR.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: oU.fish.map((UU => (0, PR.jsx)(sV, {
          fish: UU,
          letGoShown: yU
        }, UU.itemName)))
      }) : (0, PR.jsxs)(PR.Fragment, {
        children: [(0, PR.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: RU("skyblockGame:reachLogAsleep")
        }), (0, PR.jsx)(pV, {
          view: qU,
          island: oU.id
        })]
      })
    }

    function aV(UU) {
      var oU, yU;
      let {
        controller: qU,
        regulars: RU,
        hiddenWaters: DU
      } = UU;
      const VU = (0, hR.l)(hq, qU.getSnapshot()),
        kU = function(UU) {
          return (0, hR.l)(Bq, UU.getSnapshot())
        }(DU),
        MU = (0, hR.l)(vq, RU.getSnapshot()),
        {
          t: ZU
        } = (0, TR.J)(),
        nU = aR();
      if (!VU.enabled) return null;
      const TU = null !== (oU = VU.pages.find((UU => UU.id === VU.selected))) && void 0 !== oU ? oU : null;
      return (0, PR.jsx)(lR.e, {
        show: VU.open,
        close: qU.dismiss,
        togglePointerLock: !1,
        className: RR()("SkyblockSkillsOverlay", MU.open && "SkyblockReachLogUnderLedger"),
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: nU,
          onKeyDown: rR,
          children: [(0, PR.jsx)(TV, {
            island: null !== (yU = null === TU || void 0 === TU ? void 0 : TU.id) && void 0 !== yU ? yU : null
          }), (0, PR.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: ZU("skyblockGame:reachLogTitle")
              }), (0, PR.jsx)("p", {
                children: ZU("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, PR.jsx)(PV, {
              view: kU
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              onClick: qU.dismiss
            })]
          }), (0, PR.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: VU.pages.map((UU => {
              const oU = UU.id === VU.selected,
                yU = UU.fish.some((UU => UU.fresh));
              return (0, PR.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": oU,
                "data-pad-tab": !0,
                "data-pad-selected": oU ? "true" : void 0,
                className: RR()("SkyblockReachLogTab", `Island-${UU.id}`, oU && "Selected", !UU.awake && "Asleep", UU.gold && "GoldPage", yU && "HasNews"),
                onClick: () => {
                  qU.selectPage(UU.id)
                },
                children: [(0, PR.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: UU.name
                }), UU.awake && (0, PR.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: ZU("skyblockGame:reachLogCaughtCount", {
                    caught: UU.caught,
                    total: UU.total
                  })
                })]
              }, UU.id)
            }))
          }), (0, PR.jsxs)("div", {
            className: RR()("SkyblockReachLogPage", null !== TU && `Island-${TU.id}`),
            role: "tabpanel",
            children: [null !== TU && (0, PR.jsx)(rV, {
              page: TU,
              letGoShown: VU.letGoShown,
              hiddenWaters: kU
            }), !0 === (null === TU || void 0 === TU ? void 0 : TU.awake) && null !== TU.returner && (0, PR.jsx)(lV, {
              returner: TU.returner
            }), !0 === (null === TU || void 0 === TU ? void 0 : TU.awake) && (0, PR.jsx)(VV, {
              controller: RU,
              island: TU.id
            })]
          }), (0, PR.jsx)("footer", {
            className: RR()("SkyblockReachLogFooter", null !== TU && `Island-${TU.id}`, !0 === (null === TU || void 0 === TU ? void 0 : TU.gold) && "GoldPage"),
            children: !0 === (null === TU || void 0 === TU ? void 0 : TU.gold) ? (0, PR.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: ZU("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, PR.jsxs)(PR.Fragment, {
              children: [(0, PR.jsx)(eV, {
                letGoShown: VU.letGoShown,
                haloShown: !0 === (null === TU || void 0 === TU ? void 0 : TU.fish.some((UU => UU.halo)))
              }), (0, PR.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: ZU("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var OV = yU(6332);

    function JV(UU) {
      let {
        conversation: oU,
        completedLabel: yU
      } = UU;
      return (0, PR.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, PR.jsxs)("header", {
          children: [(0, PR.jsx)("h3", {
            children: oU.questName
          }), oU.completed && (0, PR.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: yU
          })]
        }), oU.lines.map((UU => (0, PR.jsx)(OV.d, {
          display: UU.display
        }, UU.key)))]
      })
    }

    function GV(UU) {
      let {
        controller: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)(), qU = (0, hR.l)(Sq, oU.getSnapshot()), RU = aR();
      if (!qU.enabled) return null;
      const DU = !qU.loading && 0 === qU.conversations.length;
      return (0, PR.jsx)(lR.e, {
        show: qU.open,
        close: oU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: RU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: yU("skyblockDialogue:title")
              }), (0, PR.jsx)("p", {
                children: yU("skyblockDialogue:intro")
              })]
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              onClick: oU.dismiss
            })]
          }), (0, PR.jsxs)("div", {
            className: RR()("SkyblockDialogueBody", {
              SingleColumn: null !== qU.questFocus || 0 === qU.characters.length
            }),
            children: [null === qU.questFocus && qU.characters.length > 0 && (0, PR.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: qU.characters.map((UU => (0, PR.jsx)(sR.e, {
                className: RR()("SkyblockDialogueCharacter", {
                  Selected: UU.selected
                }),
                onClick: () => {
                  oU.selectCharacter(UU.id)
                },
                children: (0, PR.jsx)(ZR.c, {
                  text: UU.styling
                })
              }, UU.id)))
            }), (0, PR.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== qU.questFocus && (0, PR.jsx)(sR.e, {
                className: "SkyblockDialogueBack",
                onClick: oU.showCharacters,
                children: yU("skyblockDialogue:allCharacters")
              }), qU.loading && (0, PR.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: yU("skyblockDialogue:loading")
              }), DU && (0, PR.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: yU(null === qU.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), qU.conversations.map((UU => (0, PR.jsx)(JV, {
                conversation: UU,
                completedLabel: qU.completedLabel
              }, UU.questId)))]
            })]
          })]
        })
      })
    }

    function YV(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Wq, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)(),
        RU = aR();
      return yU.enabled ? (0, PR.jsx)(lR.e, {
        show: yU.open,
        close: oU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: RU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: qU("skyblockGame:autographBook")
              }), (0, PR.jsx)("p", {
                children: qU("skyblockGame:autographBookIntro")
              })]
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              onClick: oU.dismiss
            })]
          }), (0, PR.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, PR.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, PR.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, PR.jsx)("strong", {
                  children: yU.total
                }), (0, PR.jsx)("span", {
                  children: qU("skyblockGame:autographTotal")
                })]
              }), (0, PR.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, PR.jsx)("strong", {
                  children: yU.rankTotal
                }), (0, PR.jsx)("span", {
                  children: qU("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === yU.entries.length ? (0, PR.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: qU("skyblockGame:autographBookEmpty")
            }) : (0, PR.jsx)("ul", {
              className: "SkyblockAutographList",
              children: yU.entries.map((UU => (0, PR.jsxs)("li", {
                className: RR()("SkyblockAutograph", {
                  Ranked: null !== UU.rank
                }),
                style: null === UU.rank ? void 0 : {
                  color: UU.rank.colour
                },
                children: [null !== UU.rank && (0, PR.jsx)(jR.c, {
                  className: "SkyblockAutographRankIcon",
                  name: UU.rank.icon,
                  kit: (0, jR.f)(UU.rank.icon)
                }), (0, PR.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, PR.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: UU.name
                  }), (0, PR.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== UU.rank && (0, PR.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: UU.rank.label
                    }), (0, PR.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: UU.signedOn
                    })]
                  })]
                })]
              }, UU.key)))
            })]
          })]
        })
      }) : null
    }
    const QV = (0, aU.memo)((function(UU) {
        let {
          controller: oU
        } = UU;
        return (0, PR.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: oU.display.mountWaypoint,
          children: [(0, PR.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, PR.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, PR.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, PR.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, PR.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, PR.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      AV = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function HV(UU) {
      return "next" === UU.phase ? "\u2192" : AV[UU.kind]
    }
    const bV = (0, aU.memo)((function(UU) {
      let {
        controller: oU,
        display: yU
      } = UU;
      const qU = (0, hR.l)(Eo, oU.getNotificationSnapshot()),
        [RU, DU] = (0, aU.useState)(!1);
      return (0, hR.i)("qteStateUpdated", (UU => {
        DU(UU.isActive)
      })), (0, PR.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (RU ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [qU && (0, PR.jsxs)("div", {
          className: `SkyblockQuestNotification ${qU.kind} ${qU.phase}`,
          style: {
            "--quest-notification-duration": `${qU.durationMs}ms`,
            ...qU.accent && {
              "--quest-notification-accent": qU.accent
            }
          },
          children: [(0, PR.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (qU.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, PR.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: HV(qU)
            }), qU.iconItem && (0, PR.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, PR.jsx)(MR.d, {
                itemName: qU.iconItem,
                amount: 0
              })
            })]
          }), (0, PR.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, PR.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: qU.title
            }), (0, PR.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, PR.jsx)(zR.b, {
                text: qU.name
              })
            }), qU.description && (0, PR.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, PR.jsx)(zR.b, {
                text: qU.description
              })
            }), qU.reward && (0, PR.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, PR.jsx)(zR.b, {
                text: qU.reward
              })
            })]
          })]
        }, qU.token), (null === qU || void 0 === qU ? void 0 : qU.waypointNameKey) && (0, PR.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": qU.waypointNameKey,
          "data-notification-token": qU.token,
          ref: yU.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${qU.token}`)]
      })
    }));

    function xV(UU) {
      const oU = parseInt(UU.replace("#", ""), 16);
      return `${oU>>16&255}, ${oU>>8&255}, ${255&oU}`
    }
    const NV = (0, aU.memo)((function(UU) {
      let {
        controller: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)(), qU = (0, hR.l)(ly, oU.getSnapshot());
      if (!qU) return null;
      const RU = "arrival" === qU.phase;
      return (0, PR.jsxs)("div", {
        className: RR()("SkyblockPortalTransit", {
          Departure: !RU,
          Arrival: RU
        }),
        style: {
          "--portal-rgb": xV(qU.colour),
          "--portal-duration": `${qU.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, PR.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, PR.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            oU.finishArrival(qU.token)
          }
        }), (0, PR.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, PR.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !RU && (0, PR.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: yU("skyblockGame:portalTransitHeading")
          }), (0, PR.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: yU(qU.zoneNameKey)
          })]
        })]
      }, qU.token)
    }));

    function zV() {
      const UU = document.querySelector(".SkyblockHudCoins"),
        oU = null === UU || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return oU && oU.width > 0 ? {
        x: oU.left + Math.min(oU.width, 24) / 2,
        y: oU.top + oU.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function vV(UU) {
      return {
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2
      }
    }

    function tV() {
      var UU;
      const oU = null === (UU = document.querySelector(".HotBar")) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return oU && oU.width > 0 ? vV(oU) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function gV(UU) {
      let {
        items: oU,
        origins: yU,
        target: qU
      } = UU;
      return (0, PR.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: oU.map(((UU, oU) => {
          const RU = yU[oU];
          return (0, PR.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${RU.x}px`,
              top: `${RU.y}px`,
              "--item-dx": qU.x - RU.x + "px",
              "--item-dy": qU.y - RU.y + "px",
              "--item-delay": 2e3 + 160 * oU + "ms",
              "--item-flight": "700ms"
            },
            children: (0, PR.jsx)(MR.d, {
              itemName: UU.dailyRewardItemName,
              amount: 0
            })
          }, UU.dailyRewardItemName)
        }))
      })
    }

    function LV(UU, oU) {
      const yU = -Math.PI / 2 + 1.25 * (UU / (oU - 1) * 2 - 1),
        qU = 70 + UU % 3 * 22;
      return {
        x: Math.cos(yU) * qU,
        y: Math.sin(yU) * qU * .7
      }
    }

    function IV(UU) {
      let {
        origin: oU,
        target: yU,
        count: qU
      } = UU;
      const RU = [];
      for (let DU = 0; DU < qU; DU++) {
        const UU = LV(DU, qU);
        RU.push((0, PR.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${oU.x}px`,
            top: `${oU.y}px`,
            "--coin-bx": `${UU.x}px`,
            "--coin-by": `${UU.y}px`,
            "--coin-dx": yU.x - oU.x + "px",
            "--coin-dy": yU.y - oU.y + "px",
            "--coin-delay": `${Gy(DU,qU)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, PR.jsx)(MR.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, DU))
      }
      return (0, PR.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: RU
      })
    }

    function BV(UU) {
      let {
        day: oU
      } = UU;
      const yU = OU[oU - 1];
      return (0, PR.jsxs)(PR.Fragment, {
        children: [(0, PR.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, PR.jsx)(MR.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, nR.g)(yU.dailyRewardCoins)]
        }), yU.dailyRewardItems.map((UU => (0, PR.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, PR.jsx)(MR.d, {
            itemName: UU.dailyRewardItemName,
            amount: 0
          }), "\xd7", UU.dailyRewardItemAmount]
        }, UU.dailyRewardItemName)))]
      })
    }

    function jV(UU) {
      let {
        day: oU
      } = UU;
      const yU = GU(oU);
      return (0, PR.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: OU.map(((UU, qU) => {
          const RU = qU + 1;
          return (0, PR.jsxs)("li", {
            className: RR()("SkyblockDailyRewardTile", {
              Claimed: RU < oU && RU !== yU,
              Today: RU === oU,
              Tomorrow: RU === yU,
              Jackpot: RU === JU
            }),
            children: [(0, PR.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: RU
            }), (0, PR.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, PR.jsx)(MR.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, nR.g)(UU.dailyRewardCoins)]
            }), UU.dailyRewardItems.map((UU => (0, PR.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, PR.jsx)(MR.d, {
                itemName: UU.dailyRewardItemName,
                amount: 0
              }), "\xd7", UU.dailyRewardItemAmount]
            }, UU.dailyRewardItemName)))]
          }, RU)
        }))
      })
    }

    function SV(UU) {
      let {
        view: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)(), qU = (0, aU.useRef)(null), RU = (0, aU.useRef)(null), [DU, VU] = (0, aU.useState)(null);
      (0, aU.useLayoutEffect)((() => {
        var UU;
        const oU = null === (UU = qU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        if (oU) {
          var yU, DU;
          const UU = Array.from(null !== (yU = null === (DU = RU.current) || void 0 === DU ? void 0 : DU.children) && void 0 !== yU ? yU : [], (UU => vV(UU.getBoundingClientRect())));
          VU({
            origin: vV(oU),
            target: zV(),
            itemOrigins: UU,
            itemTarget: tV()
          })
        }
      }), []);
      const kU = GU(oU.day),
        MU = function(UU, oU) {
          const [yU, qU] = (0, aU.useState)((() => (0, bo.d)() ? UU : 0));
          return (0, aU.useEffect)((() => {
            if ((0, bo.d)()) return;
            const yU = performance.now();
            let RU = 0;
            const DU = VU => {
              const kU = Math.min(Math.max((VU - yU) / oU, 0), 1);
              qU(Math.round(UU * (1 - (1 - kU) ** 3))), kU < 1 && (RU = requestAnimationFrame(DU))
            };
            return RU = requestAnimationFrame(DU), () => {
              cancelAnimationFrame(RU)
            }
          }), [UU, oU]), yU
        }(oU.coins, 450);
      return (0, PR.jsxs)("div", {
        className: RR()("SkyblockDailyReward", {
          Jackpot: oU.day === JU
        }),
        style: {
          "--daily-duration": `${oU.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, PR.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, PR.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, PR.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, PR.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: yU("skyblockGame:dailyRewardTitle")
            }), (0, PR.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: yU("skyblockGame:dailyRewardDay", {
                day: String(oU.day)
              })
            })]
          }), (0, PR.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: qU,
            children: [(0, PR.jsx)(MR.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, PR.jsxs)("span", {
              children: ["+", (0, nR.g)(MU)]
            })]
          }), oU.items.length > 0 && (0, PR.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: RU,
            children: oU.items.map((UU => (0, PR.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, PR.jsx)(MR.d, {
                itemName: UU.dailyRewardItemName,
                amount: 0
              }), "\xd7", UU.dailyRewardItemAmount]
            }, UU.dailyRewardItemName)))
          }), (0, PR.jsx)(jV, {
            day: oU.day
          }), (0, PR.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [yU("skyblockGame:dailyRewardComeBack"), (0, PR.jsx)(BV, {
              day: kU
            })]
          })]
        }), null !== DU && (0, PR.jsx)(IV, {
          origin: DU.origin,
          target: DU.target,
          count: oU.flyingCoins
        }), null !== DU && DU.itemOrigins.length === oU.items.length && (0, PR.jsx)(gV, {
          items: oU.items,
          origins: DU.itemOrigins,
          target: DU.itemTarget
        })]
      })
    }
    const dV = (0, aU.memo)((function(UU) {
        let {
          controller: oU
        } = UU;
        const yU = (0, hR.l)(ay, oU.getSnapshot());
        return yU ? (0, PR.jsx)(SV, {
          view: yU
        }, yU.token) : null
      })),
      uV = "Gold Coin";

    function XV(UU) {
      return 650 + 220 * UU
    }

    function EV(UU) {
      return {
        "--letter-delay": `${XV(UU)}ms`,
        "--letter-land": `${XV(UU)+300}ms`
      }
    }

    function WV(UU) {
      let {
        letterCount: oU
      } = UU;
      return (0, PR.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, PR.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, PR.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, PR.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: oU
        }, ((UU, oU) => (0, PR.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: EV(oU),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, oU)))]
      })
    }

    function cV(UU) {
      var oU, yU, qU;
      let {
        letter: RU,
        index: DU
      } = UU;
      const {
        t: VU
      } = (0, TR.J)(), kU = null !== (oU = null === (yU = RU.items[0]) || void 0 === yU ? void 0 : yU.itemName) && void 0 !== oU ? oU : uV;
      return (0, PR.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: EV(DU),
        children: [(0, PR.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, PR.jsx)(MR.d, {
            itemName: kU,
            amount: 0
          })
        }), (0, PR.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: VU(RU.reasonKey, null !== (qU = RU.reasonParams) && void 0 !== qU ? qU : void 0)
        }), (0, PR.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [RU.coins > 0 && (0, PR.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, PR.jsx)(MR.d, {
              itemName: uV,
              amount: 0
            }), "+", (0, nR.g)(RU.coins)]
          }), RU.items.map(((UU, oU) => (0, PR.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, PR.jsx)(MR.d, {
              itemName: UU.itemName,
              amount: 0
            }), UU.label, " \xd7", UU.amount]
          }, oU)))]
        })]
      })
    }

    function iV(UU) {
      let {
        view: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)();
      return (0, PR.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${oU.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${XV(oU.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, PR.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, PR.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, PR.jsx)(WV, {
              letterCount: oU.letters.length
            }), (0, PR.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: yU("skyblockGame:mailboxTitle")
            })]
          }), (0, PR.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: oU.letters.map(((UU, oU) => (0, PR.jsx)(cV, {
              letter: UU,
              index: oU
            }, oU)))
          }), oU.more > 0 && (0, PR.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: yU("skyblockGame:mailboxMore", {
              count: String(oU.more)
            })
          })]
        })
      })
    }
    const fV = (0, aU.memo)((function(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Qy, oU.getSnapshot());
      return yU ? (0, PR.jsx)(iV, {
        view: yU
      }, yU.token) : null
    }));

    function Uk(UU) {
      let {
        controller: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)(), qU = (0, hR.l)(eq, oU.getSnapshot());
      if (null === qU) return null;
      const RU = qU.fullSet ? "empty" === qU.fuelState ? {
        text: yU("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: yU("skyblockGame:magmawardHudFullSet", {
          worn: String(qU.wornCount)
        }),
        tone: "partial"
      };
      return (0, PR.jsx)(VR.d, {
        placement: "statBars",
        children: (0, PR.jsxs)("div", {
          className: RR()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${qU.fuelState}`, {
            "SkyblockMagmawardHud-partial": !qU.fullSet,
            "SkyblockMagmawardHud-armed": qU.fullSet && "empty" !== qU.fuelState
          }),
          children: [null !== qU.flare && (0, PR.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${qU.flare}`
          }, `flare:${qU.flareToken}`), (0, PR.jsx)("div", {
            className: RR()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: qU.setLit
            }),
            children: qU.pieces.map(((UU, oU) => (0, PR.jsx)("div", {
              className: RR()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: UU.worn,
                SkyblockMagmawardPieceJustWorn: UU.justWorn
              }),
              children: (0, PR.jsx)(MR.d, {
                itemName: UU.itemName,
                amount: 0
              })
            }, `${oU}:${UU.wornToken}`)))
          }, `pieces:${qU.setLitToken}`), (0, PR.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, PR.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, PR.jsxs)("div", {
              className: RR()("SkyblockMagmawardFuelCounter", qU.pulse && `SkyblockMagmawardFuelCounter-${qU.pulse}`),
              children: [(0, PR.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, PR.jsx)(MR.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, PR.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: qU.fuel
              })]
            }, `counter:${qU.pulseToken}`), "burn" === qU.pulse && (0, PR.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${qU.pulseToken}`)]
          }), RU && (0, PR.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${RU.tone} SmallTextBold`,
            children: RU.text
          })]
        })
      })
    }

    function yk(UU) {
      let {
        controller: oU
      } = UU;
      const {
        t: yU,
        selectedLanguage: qU
      } = (0, TR.J)(), RU = (0, hR.l)(sq, oU.getSnapshot());
      return null === RU ? null : (0, PR.jsx)(VR.d, {
        placement: "statBars",
        children: (0, PR.jsxs)("div", {
          className: RR()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: RU.inRange
          }),
          style: {
            "--glowtide-colour": RU.colour
          },
          "aria-label": yU("skyblockGame:glowtideChipLabel"),
          children: [(0, PR.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), RU.inRange ? (0, PR.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: yU("skyblockGame:glowtideChipInRange")
          }, `call:${RU.inRangeToken}`) : (0, PR.jsxs)(PR.Fragment, {
            children: [(0, PR.jsx)("div", {
              ref: oU.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, PR.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: yU("skyblockGame:waypointDistance", {
                distance: lU(RU.distance, qU.code)
              })
            })]
          })]
        })
      })
    }

    function qk(UU) {
      let {
        controller: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)(), qU = (0, hR.l)(aq, oU.getSnapshot());
      return null === qU ? null : (0, PR.jsx)(VR.d, {
        placement: "statBars",
        children: (0, PR.jsxs)("div", {
          className: RR()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: qU.full
          }),
          "aria-label": yU("skyblockGame:glowMeterLabel", {
            fill: String(qU.fill),
            capacity: String(qU.capacity)
          }),
          children: [qU.burst && (0, PR.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${qU.burstToken}`), (0, PR.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, PR.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${qU.ratio})`
              }
            }), qU.gained && (0, PR.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${qU.gainToken}`), qU.full && Array.from({
              length: 5
            }, ((UU, oU) => (0, PR.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, oU)))]
          }), qU.full && qU.rares.map((UU => (0, PR.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, PR.jsx)(MR.d, {
              itemName: UU,
              amount: 0
            })
          }, UU))), qU.ready && (0, PR.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, PR.jsx)("span", {
              children: yU("skyblockGame:glowMeterReady")
            })
          }, `ready:${qU.fullToken}`)]
        })
      })
    }

    function Rk(UU) {
      let {
        controller: oU
      } = UU;
      const {
        t: yU
      } = (0, TR.J)(), qU = (0, hR.l)(Jq, oU.getSnapshot());
      if (null === qU) return null;
      const RU = "waiting" === qU.phase,
        DU = {
          animationDuration: `${qU.waitMs}ms`,
          animationDelay: -qU.elapsedMs + "ms"
        },
        VU = RU ? void 0 : {
          animationDuration: `${qU.waitMs}ms`
        };
      return (0, PR.jsxs)("div", {
        className: RU ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [RU && (0, PR.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((UU, oU) => (0, PR.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, oU))), (0, PR.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: DU
          }), (0, PR.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, PR.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, PR.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: DU
            })]
          }), (0, PR.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, PR.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: VU,
          children: yU(qU.line)
        }, qU.lineIndex)]
      }, qU.token)
    }

    function Dk(UU) {
      let {
        chart: oU,
        showHere: yU,
        className: qU
      } = UU;
      return (0, PR.jsx)("div", {
        className: RR()("SkyblockTideChartGrid", qU, null !== oU.pictureName && "Complete"),
        "aria-hidden": "true",
        children: oU.cells.map(((UU, qU) => {
          const RU = 0 !== (oU.pulseCells & 1 << qU),
            DU = oU.castCell === qU;
          return (0, PR.jsx)("span", {
            className: RR()("SkyblockTideChartCell", `Cell-${UU}`, RU && "Pulse", DU && "Cast", yU && oU.hereCell === qU && "Here")
          }, `${qU}:${RU?`p${oU.pulseToken}`:""}:${DU?`c${oU.castToken}`:""}`)
        }))
      })
    }

    function Vk(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Yq, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)(),
        RU = yU.chip;
      if (!yU.enabled || null === RU) return null;
      const DU = qU("skyblockGame:tideChartsChipLabel", {
        island: RU.islandName,
        lit: String(RU.lit),
        ink: String(RU.ink)
      });
      return (0, PR.jsx)(VR.d, {
        placement: "statBars",
        children: (0, PR.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: RR()("SkyblockTideChartsChip", yU.open && "Open", null !== RU.pictureName && "Complete"),
          "aria-label": DU,
          title: DU,
          onMouseDown: UU => {
            UU.preventDefault()
          },
          onClick: oU.toggle,
          children: [(0, PR.jsx)(Dk, {
            chart: RU,
            showHere: !1,
            className: "Mini"
          }), (0, PR.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [RU.lit, "/", RU.ink]
          })]
        })
      })
    }

    function kk(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, hR.l)(Yq, oU.getSnapshot()),
        {
          t: qU
        } = (0, TR.J)(),
        RU = aR(),
        DU = yU.card;
      return yU.enabled && null !== DU ? (0, PR.jsx)(lR.e, {
        show: yU.open,
        close: oU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, PR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: RU,
          onKeyDown: rR,
          children: [(0, PR.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, PR.jsxs)("div", {
              children: [(0, PR.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: qU("skyblockGame:tideChartsTitle")
              }), (0, PR.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: qU("skyblockGame:tideChartsIntro")
              })]
            }), (0, PR.jsx)(sR.i, {
              padIgnore: !0,
              ariaLabel: qU("skyblockGame:tideChartsClose"),
              onClick: oU.dismiss
            })]
          }), yU.tabs.length > 1 && (0, PR.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": qU("skyblockGame:tideChartsIslands"),
            children: yU.tabs.map((UU => (0, PR.jsx)("button", {
              type: "button",
              className: RR()("SkyblockTideChartsTab", UU.selected && "Selected"),
              "aria-pressed": UU.selected,
              onClick: () => {
                oU.OP(UU.island)
              },
              children: UU.name
            }, UU.island)))
          }), (0, PR.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, PR.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": DU.gridLabel,
              children: (0, PR.jsx)(Dk, {
                chart: DU,
                showHere: !0,
                className: "Large"
              })
            }), (0, PR.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, PR.jsx)("h3", {
                children: DU.islandName
              }), (0, PR.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: DU.litText
              }), null === DU.pictureName ? (0, PR.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: qU("skyblockGame:tideChartsPictureHidden")
              }) : (0, PR.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: qU("skyblockGame:tideChartsPictureRevealed", {
                  picture: DU.pictureName
                })
              }, DU.pictureName), (0, PR.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, PR.jsxs)("li", {
                  children: [(0, PR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), qU("skyblockGame:tideChartsLegendLit")]
                }), (0, PR.jsxs)("li", {
                  children: [(0, PR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), qU("skyblockGame:tideChartsLegendClear")]
                }), null !== DU.hereCell && (0, PR.jsxs)("li", {
                  children: [(0, PR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), qU("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, PR.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, PR.jsx)("span", {
                  children: yU.turnsText
                }), (0, PR.jsx)("span", {
                  children: yU.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Mk(UU) {
      var oU;
      let {
        controller: yU
      } = UU;
      const {
        selectedLanguage: qU
      } = (0, TR.J)(), RU = qU.code;
      (0, aU.useEffect)((() => {
        yU.setTranslator(((UU, oU) => (0, TR.B)(RU, UU, oU)), RU, ((UU, oU) => (0, TR.u)(RU, UU, oU)))
      }), [yU, RU]);
      const DU = (0, hR.l)(nU, yU.map.getSnapshot()),
        {
          openInGameMenuName: VU
        } = (0, DR.q)(["openInGameMenuName"]);
      return (0, PR.jsxs)(PR.Fragment, {
        children: [(0, PR.jsx)(bV, {
          controller: yU.quests,
          display: yU.navigation.display
        }), DU.enabled && !VU && (0, PR.jsx)(bR, {
          controller: yU.navigation
        }), (0, PR.jsx)(pR, {
          controller: yU,
          minimap: DU.enabled && (null === (oU = DU.presentation) || void 0 === oU ? void 0 : oU.minimap) && (0, PR.jsx)(HR, {
            view: DU.presentation.minimap,
            navigation: yU.navigation,
            controller: yU.map
          }),
          children: (0, PR.jsx)(BR, {
            controller: yU.quests,
            surface: "hud"
          })
        }), (0, PR.jsx)(QV, {
          controller: yU.navigation
        }), (0, PR.jsx)(NV, {
          controller: yU.portalTransit
        }), (0, PR.jsx)(dV, {
          controller: yU.dailyReward
        }), (0, PR.jsx)(fV, {
          controller: yU.mailbox
        }), (0, PR.jsx)(Uk, {
          controller: yU.magmaward
        }), (0, PR.jsx)(yk, {
          controller: yU.glowtide
        }), (0, PR.jsx)(dD, {
          controller: yU.passage
        }), (0, PR.jsx)(Vk, {
          controller: yU.tideCharts
        }), (0, PR.jsx)(qk, {
          controller: yU.glowMeter
        }), (0, PR.jsx)(qV, {
          controller: yU.reachLog
        }), (0, PR.jsx)(Rk, {
          controller: yU.hushWait
        }), (0, PR.jsx)(fD, {
          controller: yU.lampLight
        }), (0, PR.jsx)(xR, {
          controller: yU.skills,
          surface: "hud"
        })]
      })
    }

    function Zk(UU) {
      let {
        controller: oU
      } = UU;
      return (0, PR.jsxs)(PR.Fragment, {
        children: [(0, PR.jsx)(AR, {
          controller: oU.map,
          navigation: oU.navigation
        }), (0, PR.jsx)(xR, {
          controller: oU.skills,
          surface: "menu"
        }), (0, PR.jsx)(BR, {
          controller: oU.quests,
          surface: "menu"
        }), (0, PR.jsx)(sD, {
          controller: oU.dungeons
        }), (0, PR.jsx)(OD, {
          controller: oU.collections
        }), (0, PR.jsx)(YD, {
          controller: oU.questGraph
        }), (0, PR.jsx)(xD, {
          controller: oU.forge
        }), (0, PR.jsx)(jD, {
          controller: oU.smuggler
        }), (0, PR.jsx)(oV, {
          controller: oU.keepersChair,
          lampLight: oU.lampLight
        }), (0, PR.jsx)(aV, {
          controller: oU.reachLog,
          regulars: oU.regulars,
          hiddenWaters: oU.hiddenWaters
        }), (0, PR.jsx)(kV, {
          controller: oU.regulars
        }), (0, PR.jsx)(XD, {
          controller: oU.passage
        }), (0, PR.jsx)(kk, {
          controller: oU.tideCharts
        }), (0, PR.jsx)(GV, {
          controller: oU.dialogue
        }), (0, PR.jsx)(YV, {
          controller: oU.autographs
        })]
      })
    }
    var nk = yU(39243);
    const Tk = ty + dy;

    function hk(UU, oU) {
      const yU = [{
        sound: "rpgKnifeSlice1",
        beat: ty,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: ty,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: ty,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: ty,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: ty,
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
        OP: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Tk + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        OP: !0,
        beat: Tk + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Tk + 60,
        lead: 180,
        volume: .5 + .06 * UU,
        rate: .82 + .07 * UU
      }];
      return UU >= 4 && yU.push({
        sound: "exp_levelup",
        beat: Tk + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), oU && yU.push({
        sound: "trumpetFlare",
        beat: Tk + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), yU.push({
        sound: "harp_pling",
        beat: gy,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), yU
    }
    class Pk {
      constructor(UU) {
        this.deps = UU, this.pending = new Map, this.localHook = null
      }
      hookWaiting(UU, oU) {
        this.pending.delete(UU);
        const yU = this.deps.now();
        if (null === oU) {
          var qU;
          if ((null === (qU = this.localHook) || void 0 === qU ? void 0 : qU.hookId) === UU) {
            const UU = yU >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(UU)
          }
          return
        }
        const RU = yU + oU;
        this.settle(UU, RU) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(UU, {
          untilMs: yU + 1e3,
          biteAtMs: RU
        }))
      }
      getLocalHook() {
        var UU, oU;
        return null !== (UU = null === (oU = this.localHook) || void 0 === oU ? void 0 : oU.hookId) && void 0 !== UU ? UU : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const UU = this.deps.now();
        for (const [oU, {
            untilMs: yU,
            biteAtMs: qU
          }] of this.pending)(this.settle(oU, qU) || UU > yU) && this.pending.delete(oU)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(UU, oU) {
        const yU = this.deps.getLineOwner(UU);
        if (null === yU) return !1;
        if (!this.deps.isLocalPlayer(yU)) return !0;
        if (this.localHook = {
            hookId: UU,
            biteAtMs: oU
          }, !this.deps.isHushWaiting()) {
          const [oU, yU] = this.deps.getHookPosition(UU);
          this.deps.onCastLanded(oU, yU)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var pk = yU(3363);
    const mk = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Ck = {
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
    class wk {
      constructor(UU) {
        this.deps = UU, this.tell = null
      }
      receiveTell(UU) {
        let {
          biteTellTier: oU
        } = UU;
        this.tell = {
          tier: oU,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(UU) {
        const oU = this.tell;
        if (this.tell = null, !UU) return;
        const yU = null !== oU && this.deps.now() - oU.atMs <= 3e3 ? oU.tier : 0;
        this.deps.vibrate(mk[yU])
      }
      burstAtHook() {
        const UU = this.tell,
          oU = this.deps.getLocalHookPosition();
        null === UU || UU.burst || null === oU || (UU.burst = !0, this.deps.playParticles(function(UU, oU) {
          let [yU, qU, RU] = oU;
          const {
            count: DU,
            rise: VU,
            colour: kU
          } = Ck[UU], [MU, ZU, nU] = kU;
          return {
            texture: "glint",
            pos1: [yU - .3, qU, RU - .3],
            pos2: [yU + .3, qU + .2, RU + .3],
            dir1: [-.6, VU, -.6],
            dir2: [.6, 1.4 * VU, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: DU,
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
              minColor: [MU, ZU, nU, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [MU, ZU, nU, 0],
              maxColor: [MU, ZU, nU, 0]
            }],
            blendMode: pk.f.Add,
            hideDist: 48
          }
        }(UU.tier, oU)))
      }
    }
    var Kk = yU(1510),
      Fk = yU(2343),
      ek = yU(38),
      lk = yU(41648),
      sk = yU(224);
    const rk = sk.f.lw * sk.f.playerEyeToHeightRatio;
    class ak {
      constructor(UU) {
        this.host = UU, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      HT(UU) {
        this.lava = UU, this.nextUpdateAt = 0
      }
      NT() {
        var UU;
        const oU = this.host.now();
        if (oU < this.nextUpdateAt) return;
        this.nextUpdateAt = oU + 250;
        const yU = this.host.playerPosition(),
          qU = yU && this.findNearest([yU[0], yU[1] + rk, yU[2]]);
        if (!qU || qU.distance >= 40) return void this.stop();
        const RU = .5 * Math.min(1, (40 - qU.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(RU) : this.loop = this.host.play("lavaFlow", RU, qU.position, 40 + rk, 9, !0), null === (UU = this.loop) || void 0 === UU || UU.setPosition(qU.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var UU;
        null === (UU = this.loop) || void 0 === UU || UU.stop(), this.loop = null
      }
      findNearest(UU) {
        let oU = -1,
          yU = 1 / 0;
        for (let qU = 0; qU < this.lava.length; qU += 3) {
          const RU = this.lava[qU] - UU[0],
            DU = this.lava[qU + 1] - UU[1],
            VU = this.lava[qU + 2] - UU[2],
            kU = RU * RU + DU * DU + VU * VU;
          kU < yU && (yU = kU, oU = qU)
        }
        return oU < 0 ? null : {
          position: [this.lava[oU], this.lava[oU + 1], this.lava[oU + 2]],
          distance: Math.sqrt(yU)
        }
      }
    }
    var Ok = yU(2318),
      Jk = yU(41654);
    const Gk = {
      "Grey Portal": "Gray"
    };
    for (const Nk of hU.qd) Gk[`${Nk} Portal`] = Nk;
    const Yk = Object.keys(Gk),
      Qk = Object.fromEntries(Yk.map((UU => [UU, (0, hU.gb)(hU.O[`${(0,hU.Pe)(Gk[UU])}Team`])])));
    Object.fromEntries(Yk.map((UU => [UU, hU.O[`${(0,hU.Pe)(Gk[UU])}UiText`]])));
    class Ak {
      constructor(UU, oU) {
        this.presentation = UU, this.portal = oU, this.unlocked = void 0
      }
      HT(UU) {
        const oU = !1 === this.unlocked && UU;
        this.unlocked = UU, this.NT();
        const {
          min: yU,
          max: qU,
          unlockedBlock: RU
        } = this.portal;
        if (oU && this.presentation.hasChunk(...yU)) {
          const [UU, oU, DU] = Qk[RU];
          this.presentation.playParticles({
            pos1: [...yU],
            pos2: qU.map((UU => UU + 1)),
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
              minColor: [UU, oU, DU, 1],
              maxColor: [Math.min(255, UU + 55), Math.min(255, oU + 55), Math.min(255, DU + 90), 1]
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
      NT() {
        var UU;
        const oU = this.unlocked ? this.portal.unlockedBlock : null !== (UU = this.portal.lockedBlock) && void 0 !== UU ? UU : "Light Gray Portal",
          {
            min: yU,
            max: qU
          } = this.portal;
        for (let RU = yU[0]; RU <= qU[0]; RU++)
          for (let UU = yU[1]; UU <= qU[1]; UU++)
            for (let DU = yU[2]; DU <= qU[2]; DU++) this.presentation.hasChunk(RU, UU, DU) && this.presentation.JF(RU, UU, DU) !== oU && this.presentation.ow(RU, UU, DU, oU)
      }
    }
    var Hk = yU(41511);
    yU(41491);
    const bk = {
        farming_1: {
          raises: UU => "NPC" === UU.type && "chef" === UU.variation,
          rise: .4
        },
        fishing_1: {
          raises: UU => "Draugr Warper" === UU.type,
          rise: .4
        }
      },
      xk = (UU, oU, yU, qU) => {
        let {
          localPlayerId: DU
        } = qU;
        const VU = new yR({
          translate: (UU, oU) => (0, TR.B)(Kk.e.get().getCurrentLanguageCode(), UU, oU),
          translateWithIcons: (UU, oU) => (0, TR.u)(Kk.e.get().getCurrentLanguageCode(), UU, oU),
          setMenuOpen: UU => {
            UU ? (0, dU.E)() : (0, dU.n)()
          },
          dismissMenu: dU.r,
          publishSkills: UU => {
            uU.m.MT(Bo, UU, !0)
          },
          publishQuests: UU => {
            uU.m.MT(Xo, UU, !0)
          },
          publishQuestNotification: UU => {
            uU.m.MT(Eo, UU, !0)
          },
          publishDungeons: UU => {
            uU.m.MT(io, UU, !0)
          },
          publishCollections: UU => {
            uU.m.MT(Fy, UU, !0)
          },
          publishMap: UU => {
            uU.m.MT(nU, UU, !0)
          },
          publishHud: UU => {
            uU.m.MT(fq, UU, !0)
          },
          publishPortalTransit: UU => {
            uU.m.MT(ly, UU, !0)
          },
          isLoadingScreenUp: () => DR.e.get("loadingOverlayVisible"),
          publishDailyReward: UU => {
            uU.m.MT(ay, UU, !0)
          },
          publishMailbox: UU => {
            uU.m.MT(Qy, UU, !0)
          },
          publishQuestGraph: UU => {
            uU.m.MT(Hy, UU, !0)
          },
          publishForge: UU => {
            uU.m.MT(fy, UU, !0)
          },
          publishSmuggler: UU => {
            uU.m.MT(yq, UU, !0)
          },
          publishKeepersChair: UU => {
            uU.m.MT(nq, UU, !0)
          },
          publishReachLog: UU => {
            uU.m.MT(hq, UU, !0)
          },
          publishLampLight: UU => {
            uU.m.MT(Kq, UU, !0)
          },
          publishMagmaward: UU => {
            uU.m.MT(eq, UU, !0)
          },
          publishGlowtide: UU => {
            uU.m.MT(sq, UU, !0)
          },
          publishGlowMeter: UU => {
            uU.m.MT(aq, UU, !0)
          },
          publishHushWait: UU => {
            uU.m.MT(Jq, UU, !0)
          },
          publishPassage: UU => {
            uU.m.MT(Dq, UU, !0)
          },
          publishTideCharts: UU => {
            uU.m.MT(Yq, UU, !0)
          },
          publishRegulars: UU => {
            uU.m.MT(vq, UU, !0)
          },
          publishHiddenWaters: UU => {
            uU.m.MT(Bq, UU, !0)
          },
          publishDialogue: UU => {
            uU.m.MT(Sq, UU, !0)
          },
          publishAutographs: UU => {
            uU.m.MT(Wq, UU, !0)
          },
          onDailyRewardStarted: UU => {
            AU.playSound(DU, UU.day === JU ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (UU, oU) => {
            AU.playSound(DU, "exp_collect", .35, 1 + .6 * UU / (oU - 1)), uU.m.MT(Oy, UU === oU - 1)
          },
          onDailyRewardItemLanded: UU => {
            AU.playSound(DU, "pickUp", .6, 1 + .15 * UU)
          },
          onMailboxStarted: () => {
            AU.playSound(DU, "rpgMetalClick", .6, 1), AU.playSound(DU, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            AU.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: ek.n,
          requestTracking: UU => {
            AU.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: UU
            })
          },
          requestDungeonEnter: (UU, oU) => {
            AU.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: UU,
              dungeonEnterDifficulty: oU
            })
          },
          requestQuestJump: UU => {
            AU.sendMessageToServer(bU, {
              devQuestsAction: "jump",
              devQuestsQuestId: UU
            })
          },
          requestQuestArrive: (UU, oU) => {
            AU.sendMessageToServer(bU, {
              devQuestsAction: "arrive",
              devQuestsQuestId: UU,
              devQuestsCompletes: oU
            })
          },
          requestForge: UU => {
            let {
              blade: oU,
              guard: yU,
              handle: qU
            } = UU;
            AU.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: oU,
              forgeGuard: yU,
              forgeHandle: qU
            })
          },
          requestDialogue: () => {
            AU.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (UU, oU) => {
            AU.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: UU,
              smugglerSlot: oU
            })
          },
          requestKeepersChairAim: UU => {
            AU.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: UU
            })
          },
          requestReachLogOpen: () => {
            AU.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: UU => {
            AU.sendMessageToServer("skyblockLampLightCommand", UU)
          },
          requestTravel: UU => {
            AU.sendMessageToServer("skyblockMapTravel", UU)
          }
        });
        let kU, MU, ZU, TU, PU, pU, FU, eU, lU, sU, OU, GU, QU, AU, HU = null;
        const xU = bk[null !== yU && void 0 !== yU ? yU : ""],
          tU = (UU, oU) => {
            null !== xU && void 0 !== xU && xU.raises(oU) && AU.setNametagOffset(UU, xU.rise)
          },
          IU = new wk({
            getLocalHookPosition: () => {
              const UU = BU.getLocalHook();
              return null !== UU && AU.checkValid(UU) ? AU.SF(UU) : null
            },
            playParticles: UU => {
              AU.playParticleEffect(UU)
            },
            vibrate: UU => {
              XU.c.play("fishBite", UU)
            },
            now: () => performance.now()
          }),
          BU = new Pk({
            getLineOwner: UU => AU.checkValid(UU) ? AU.getLineOwner(UU) : null,
            isLocalPlayer: UU => AU.isLocalPlayer(UU),
            getHookPosition: UU => {
              const [oU, , yU] = AU.SF(UU);
              return [oU, yU]
            },
            isHushWaiting: () => {
              var UU;
              return "waiting" === (null === (UU = VU.hushWait.getSnapshot()) || void 0 === UU ? void 0 : UU.phase)
            },
            onCastLanded: (UU, oU) => {
              VU.tideCharts.castLanded(UU, oU)
            },
            onLocalHookSettled: () => {
              IU.onLocalHookSettled()
            },
            onLocalWaitEnded: UU => {
              IU.onLocalWaitEnded(UU)
            },
            now: () => performance.now()
          }),
          EU = new ak({
            now: () => performance.now(),
            playerPosition: () => AU.checkValid(DU) ? AU.SF(DU) : null,
            play: (UU, oU, yU, qU, RU, VU) => AU.playSound(DU, UU, oU, 1, {
              PU: yU,
              maxHearDist: qU,
              refDistance: RU
            }, VU)
          }),
          WU = new Map;
        let cU;
        return {
          onCreate: UU => {
            AU = UU, HU = new Jk.SkyblockEntityFacing(UU, xU ? tU : null), VU.portalTransit.resumeArrival(null !== yU && void 0 !== yU ? yU : null), (null !== yU && void 0 !== yU ? yU : RU) === RU && (cU = uU.m.subscribe("toggleMenu", (UU => {
              "inventory|Workbench" === UU && "cross_to_hub" === VU.quests.getTrackedQuestId() && AU.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [qU, RU] of Object.entries(null !== (oU = NU[null !== yU && void 0 !== yU ? yU : ""]) && void 0 !== oU ? oU : {})) {
              var oU;
              WU.set(qU, new Ak({
                hasChunk: (oU, yU, qU) => UU.isBlockInLoadedChunk(oU, yU, qU),
                JF: (oU, yU, qU) => UU.blockIdToBlockName(UU.getBlockId(oU, yU, qU)),
                ow: (oU, yU, qU, RU) => {
                  UU.ow(oU, yU, qU, RU)
                },
                playParticles: oU => {
                  UU.playParticleEffect(oU)
                }
              }, RU))
            }
            QU = (0, Ok.f)((UU => (0, Jo.g)(UU) ? (0, Jo.e)(UU) : null)), VU.resolveItemName = (oU, yU) => {
              const qU = UU.getItemStat(DU, oU, "displayName");
              return qU && "object" === typeof qU && "translationKey" in qU ? yU(qU.translationKey, (0, TR.q)(qU.params, Fk.c.shown)) : "string" === typeof qU ? yU(qU) : oU
            }, VU.quests.notifications.onShown = UU => {
              "quest" === UU ? AU.playSound(DU, "magicAccent1", 1, 1) : "skillLevel" === UU ? AU.playSound(DU, "magicAccent1", 1, .6) : "landmark" === UU ? AU.playSound(DU, "trumpetFlare", 1, .6) : "npcNote" === UU ? AU.playSound(DU, "magicAccent2", .8, 1.1) : "started" === UU ? AU.playSound(DU, (0, nk.e)("bigDrumSwish"), 1, 1) : AU.playSound(DU, (0, nk.e)("rpgHandleSmallLeather"), 1, 1)
            }, VU.forge.onPartSelected = () => {
              AU.playSound(DU, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, VU.forge.onOpened = () => {
              ! function(UU) {
                UU.preloadSounds(hk(4, !0).map((UU => UU.sound)))
              }(UU)
            }, VU.forge.onForgeStarted = (oU, yU, qU) => function(UU, oU, yU, qU, RU) {
              const DU = [],
                VU = [],
                kU = yU => {
                  const qU = UU.playSound(oU, yU.OP ? (0, nk.e)(yU.sound) : yU.sound, yU.volume, yU.rate);
                  qU && (VU.push(qU), void 0 !== yU.cutAfter && DU.push(setTimeout((() => {
                    qU.fade(qU.getVolume(), 0, 300)
                  }), yU.cutAfter)))
                };
              for (const MU of hk(yU, qU)) RU ? DU.push(setTimeout((() => {
                kU(MU)
              }), Math.max(0, MU.beat - MU.lead / MU.rate))) : MU.beat !== ty && "magicAccent2" !== MU.sound && "trumpetFlare" !== MU.sound || kU(MU);
              return () => {
                for (const UU of DU) clearTimeout(UU);
                for (const UU of VU) UU.fade(UU.getVolume(), 0, 120)
              }
            }(UU, DU, oU, yU, qU), VU.smuggler.onBought = () => {
              (0, lk.e)(AU, DU)
            }, VU.compass.register(new mU(VU.map, !0)), VU.compass.register(new mU(VU.map, !1)), VU.compass.register(new wU(VU.map)), VU.compass.register(new KU((() => VU.quests.getSnapshot().compassTarget)));
            for (const yU of ["enemy", "npc"]) VU.compass.register(new CU(VU.map, yU, (oU => UU.checkValid(oU) ? UU.SF(oU) : void 0), (oU => UU.isAlive(oU))))
          },
          onAfterRender: (UU, oU) => {
            const yU = AU.checkValid(DU) ? AU.SF(DU) : null;
            VU.navigation.afterRender(yU, performance.now(), oU), VU.glowtide.afterRender(yU, oU.cameraHeading), VU.tideCharts.afterRender(yU), BU.afterRender()
          },
          onClose: () => {
            var UU, oU, yU, qU, RU, DU, nU, hU, pU, mU, CU, wU, KU, rU, aU;
            cU && uU.m.unsubscribe(cU), null === (UU = QU) || void 0 === UU || UU(), EU.dispose(), null === (oU = HU) || void 0 === oU || oU.dispose(), BU.dispose(), VU.dispose(), null === (yU = kU) || void 0 === yU || yU(), null === (qU = MU) || void 0 === qU || qU(), null === (RU = ZU) || void 0 === RU || RU(), null === (DU = TU) || void 0 === DU || DU(), null === (nU = PU) || void 0 === nU || nU(), null === (hU = FU) || void 0 === hU || hU(), null === (pU = undefined) || void 0 === pU || pU(), null === (mU = eU) || void 0 === mU || mU(), null === (CU = lU) || void 0 === CU || CU(), null === (wU = sU) || void 0 === wU || wU(), null === (KU = OU) || void 0 === KU || KU(), null === (rU = undefined) || void 0 === rU || rU(), null === (aU = GU) || void 0 === aU || aU()
          },
          onPlayerChangeBlock: (UU, oU, qU, RU, kU, MU) => {
            if (UU === DU && "Air" === MU) {
              const UU = AU.getClientOption(DU, "creative");
              VU.skills.predictBlock([oU, qU, RU], kU, UU);
              const MU = function(UU, oU) {
                  if ("hub" === oU || "farming_1" === oU || "mining_1" === oU) return !gU.has(UU) || "hub" !== oU && "mining_1" !== oU ? Object.hasOwn(vU, UU) ? vU[UU] : void 0 : zU
                }(kU, yU),
                ZU = ("hub" === yU || "mining_1" === yU) && (hU.Sd.some((UU => UU === kU)) || Object.hasOwn(LU, kU) || "mining_1" === yU && "Block of Coal" === kU);
              UU || void 0 === MU && !ZU || AU.ow(oU, qU, RU, null !== MU && void 0 !== MU ? MU : zU)
            }
          },
          onPlayerAttackEntity: (UU, oU) => {
            if (UU !== DU || "Player" !== AU.getEntityType(oU)) return;
            const [yU, qU, RU] = AU.SF(oU);
            AU.burstParticlePreset("critical", [yU, qU + 1, RU], 10)
          },
          onChangeBlockFail: UU => {
            for (const {
                xD: oU
              }
              of UU) VU.skills.rejectBlock(oU)
          },
          onReceivedMessageFromServer: (UU, oU) => {
            if ("skyblockGatedPortal" === UU) {
              var yU;
              const [UU, qU] = oU;
              return void(null === (yU = WU.get(UU)) || void 0 === yU || yU.HT(qU))
            }
            if ("skyblockDailyReward" === UU) return void VU.dailyReward.HT(oU);
            if ("skyblockMailbox" === UU) return void VU.mailbox.HT(oU);
            if ("skyblockPortalTransit" === UU) return void VU.portalTransit.HT(oU);
            if ("skyblockLava" === UU) return void EU.HT(oU);
            if ("skyblockForge" === UU) return void VU.forge.HT(oU);
            if ("skyblockMagmaward" === UU) return void VU.magmaward.HT(oU);
            if ("skyblockGlowtide" === UU) return void VU.glowtide.HT(oU);
            if ("skyblockGlowMeter" === UU) return void VU.glowMeter.HT(oU);
            if ("skyblockHushWait" === UU) return void VU.hushWait.HT(oU);
            if ("skyblockPassage" === UU) {
              const UU = oU;
              return VU.passage.HT(UU), VU.reachLog.receivePassagePhase(UU.passagePhase), sU ??= (0, rU.y)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: VU.passage.show
              }), void VU.keepersChair.receivePassage({
                keepersChairPassagePhase: UU.passagePhase,
                keepersChairPassageNextPhase: UU.passageNextPhase,
                keepersChairPassageTurnsInMs: UU.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === UU) {
              const UU = oU;
              return VU.tideCharts.HT(UU), void(UU.tideCharts.length > 0 && (OU ??= (0, rU.y)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: VU.tideCharts.show
              })))
            }
            if (UU === jU.z) {
              var qU;
              const {
                hookId: UU,
                waiting: yU
              } = oU;
              return void BU.hookWaiting(UU, null !== (qU = null === yU || void 0 === yU ? void 0 : yU.remainingMs) && void 0 !== qU ? qU : null)
            }
            if ("skyblockBiteTell" === UU) return void IU.receiveTell(oU);
            if ("skyblockSmuggler" === UU) return void VU.smuggler.HT(oU);
            if ("skyblockKeepersChair" === UU) return VU.keepersChair.HT(oU), void VU.lampLight.setAtChair(VU.keepersChair.isAtChair());
            if ("skyblockLampLight" === UU) {
              const UU = oU;
              var RU;
              if (VU.lampLight.HT(UU), UU.lampLightReleasing) lU ??= (0, rU.y)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  VU.lampLight.setRelease(!1)
                }
              });
              else null === (RU = lU) || void 0 === RU || RU(), lU = void 0;
              return
            }
            if ("skyblockRegulars" === UU) return void VU.regulars.HT(oU);
            if ("skyblockHiddenWaters" === UU) return void VU.hiddenWaters.HT(oU);
            if ("skyblockReachLog" === UU) return VU.reachLog.HT(oU), void(eU ??= (0, rU.y)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: pq
              },
              onClick: VU.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === UU) {
              for (const [UU, yU, qU, RU] of oU) AU.ow(UU, yU, qU, RU);
              return
            }
            if ("skyblockHud" === UU) VU.receiveHud(oU);
            else if ("skyblockMap" === UU) VU.map.HT(oU);
            else if (UU === SU.f) VU.skills.HT(oU);
            else if (UU === YU && "dialogue" === oU.kind) VU.dialogue.HT(oU);
            else if (UU === YU) VU.quests.HT(oU);
            else if ("skyblockDungeons" === UU) VU.dungeons.HT(oU);
            else if ("sbCollections" === UU) VU.collections.HT(oU);
            else if ("skyblockQuestGraph" === UU) VU.questGraph.HT(oU);
            else {
              if ("skyblockAutographs" !== UU) return;
              VU.autographs.HT(oU)
            }
            if (!MU && VU.map.getSnapshot().enabled) {
              const UU = (0, rU.y)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: VU.map.show
                }),
                oU = (0, dU.N)(VU.map.show);
              MU = () => {
                UU(), oU()
              }
            }!ZU && VU.skills.getSnapshot().enabled && (ZU = (0, rU.y)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: VU.skills.show
            })), !FU && VU.collections.getSnapshot().enabled && (FU = (0, rU.y)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: VU.collections.show
            })), !TU && VU.quests.getSnapshot().enabled && (TU = (0, rU.y)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: VU.quests.show
            })), !GU && VU.autographs.getSnapshot().enabled && (GU = (0, rU.y)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: VU.autographs.show
            }));
            const DU = VU.dungeons.getSnapshot().enabled;
            var nU;
            (ZU || TU || DU) && pU !== DU && (pU = DU, null === (nU = PU) || void 0 === nU || nU(), PU = (0, rU.y)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Hk
              },
              disabled: !DU,
              panel: !0,
              onClick: VU.dungeons.show
            }));
            kU || (kU = (0, dU.T)((0, aU.createElement)(Mk, {
              controller: VU
            }), {
              content: (0, aU.createElement)(Zk, {
                controller: VU
              }),
              onClose: VU.close
            }))
          },
          NT: () => {
            var UU;
            for (const oU of WU.values()) oU.NT();
            EU.NT(), null === (UU = HU) || void 0 === UU || UU.NT(), VU.skills.NT(), VU.quests.NT(), VU.dailyReward.NT(), VU.mailbox.NT(), VU.map.NT()
          }
        }
      }
  },
  41471: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU,
      f: () => RU
    });
    var qU = yU(411);
    const RU = (0, qU._b)([0, 0, -1]),
      DU = [{
        name: "S",
        bearing: (0, qU._b)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, qU._b)([-1, 0, 0])
      }, {
        name: "N",
        bearing: RU
      }, {
        name: "W",
        bearing: (0, qU._b)([1, 0, 0])
      }]
  },
  41463: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => RU,
      i: () => DU
    });
    var qU = yU(41471);

    function RU(UU, oU, yU) {
      return [100 * (yU.mapMaxX - UU) / (yU.mapMaxX - yU.mapMinX), 100 * (oU - yU.mapMinZ) / (yU.mapMaxZ - yU.mapMinZ)]
    }

    function DU(UU, oU, yU, DU) {
      const [VU, kU] = RU(UU, oU, DU), MU = qU.f - yU;
      return {
        rotation: MU,
        transform: `rotate(${MU}rad) translate(-${VU}%, -${kU}%)`
      }
    }
  },
  39076: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => RU,
      f: () => qU
    });
    const qU = "skyblockSkills",
      RU = "skills_test_gym"
  },
  41532: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41538: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41544: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41553: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41560: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41569: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41575: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41582: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41591: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41594: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41598: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41607: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41613: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41616: (UU, oU, yU) => {
    UU.exports = yU.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);