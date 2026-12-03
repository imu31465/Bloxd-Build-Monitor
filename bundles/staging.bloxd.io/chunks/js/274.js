export const id = 274;
export const ids = [66, 274];
export const modules = {
  41923: (UU, uU, FU) => {
    var tU = {
      "./combat_1.png": 41926,
      "./dungeon_crumbling_crypt.png": 41933,
      "./dungeon_frozen_hollow.png": 41937,
      "./dungeon_wildwood_grove.png": 41939,
      "./dungeons.png": 41945,
      "./farming_1.png": 41952,
      "./fishing_1.png": 41955,
      "./hub.png": 41959,
      "./island.png": 41964,
      "./mining_1.png": 41968,
      "./mining_1_bridge.png": 41971,
      "./mining_1_gallery.png": 41976,
      "./mining_1_hollow.png": 41984,
      "./mining_1_village.png": 41993
    };

    function aU(UU) {
      var uU = gU(UU);
      return FU(uU)
    }

    function gU(UU) {
      if (!FU.o(tU, UU)) {
        var uU = new Error("Cannot find module '" + UU + "'");
        throw uU.code = "MODULE_NOT_FOUND", uU
      }
      return tU[UU]
    }
    aU.keys = function() {
      return Object.keys(tU)
    }, aU.resolve = gU, UU.exports = aU, aU.id = 41923
  },
  42011: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      f: () => gU
    });
    const tU = new WeakMap;

    function aU(UU, uU) {
      return tU.set(UU, uU), UU
    }

    function gU(UU) {
      var uU;
      return null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : null
    }
  },
  41883: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      constructor(UU, uU, FU) {
        this.ao = UU, this.beforeOpen = uU, this.afterClose = FU, this.open = !1, this.Rx = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Rx && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.Rx = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Rx || (this.snapshot = this.buildSnapshot(), this.ao(this.snapshot))
      }
    }
  },
  42019: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      SkyblockEntityFacing: () => nU,
      needsSkyblockEntityFacing: () => pU
    });
    var tU = FU(717),
      aU = FU(3436),
      gU = FU(42027);

    function pU(UU, uU) {
      if (UU.metaInfo === tU.d || "Iron Guardian" === UU.type || "Gold Guardian" === UU.type) return !0;
      if ("Pig" === UU.type) return "sitting" === UU.pose;
      if ("Person" !== UU.meshKind || void 0 === UU.meshOpts) return !1;
      let FU = null === uU || void 0 === uU ? void 0 : uU.get(UU.meshOpts);
      if (void 0 === FU) {
        var gU, pU;
        const tU = (0, aU.j)(UU);
        FU = !1, "pig_napoleon" === (null === tU || void 0 === tU || null === (gU = tU.opts.textures) || void 0 === gU ? void 0 : gU.head) ? FU = !0 : "npc_pig_head" === (null === tU || void 0 === tU || null === (pU = tU.opts.textures) || void 0 === pU ? void 0 : pU.head) && (FU = "sitting" === tU.opts.pose || "sitting"), uU && (uU.size >= 256 && uU.clear(), uU.set(UU.meshOpts, FU))
      }
      return "sitting" === FU ? "sitting" === UU.pose : FU
    }(0, gU.e)("skyblock", ((UU, uU) => {
      uU.setFacingTolerance(pU(UU) ? 0 : null)
    }));
    class nU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = UU, this.alsoVisit = uU, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = UU => {
          var uU;
          const FU = this.api.getEntityInfo(UU);
          FU && (pU(FU, this.meshFacingCache) && (this.api.setFacingTolerance(UU, 0), this.nextFacing.add(UU)), null === (uU = this.alsoVisit) || void 0 === uU || uU.call(this, UU, FU))
        }
      }
      Bo() {
        const {
          api: UU
        } = this, uU = this.nextFacing;
        UU.forEachEntity(this.visit);
        for (const FU of this.facing) uU.has(FU) || UU.setFacingTolerance(FU, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = uU
      }
      dispose() {
        for (const UU of this.facing) this.api.setFacingTolerance(UU, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41864: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => Qn
    });
    var tU = FU(41801);
    const aU = "island";
    var gU = FU(41868);

    function pU(UU, uU, FU) {
      const tU = "local" === uU,
        pU = UU.background,
        NU = uU => pU ? (0, gU.d)(uU[0] - UU.mapOrigin[0], uU[2] - UU.mapOrigin[2], pU.bounds) : [50, 50],
        dU = (UU.insideDungeon ? [] : UU.landmarks).map((UU => {
          var uU, tU;
          return {
            id: UU.id,
            name: FU(UU.visited && UU.nameKey ? null !== (uU = UU.mapLabelKey) && void 0 !== uU ? uU : UU.nameKey : "skyblockGame:mapUnknown"),
            icon: UU.visited && null !== (tU = UU.icon) && void 0 !== tU ? tU : "unknown",
            visited: UU.visited,
            current: !1,
            position: NU(UU.position),
            travelKind: "landmark",
            travelId: UU.id
          }
        })),
        AU = UU.zones.map((uU => {
          var tU;
          return {
            id: uU.id,
            name: FU(uU.visited && uU.nameKey ? uU.nameKey : "skyblockGame:mapUnknown"),
            icon: uU.visited && null !== (tU = uU.icon) && void 0 !== tU ? tU : "unknown",
            visited: uU.visited,
            current: uU.id === UU.zoneId,
            position: uU.position,
            thumbnail: uU.visited ? uU.id : void 0,
            travelKind: "zone",
            travelId: uU.id
          }
        })),
        oU = UU.insideDungeon || !pU ? [] : UU.portals.map((UU => {
          var uU;
          return {
            id: UU.id,
            name: FU(null !== (uU = UU.nameKey) && void 0 !== uU ? uU : "skyblockGame:mapUnknown"),
            icon: UU.visited ? "dungeons" === UU.destination ? "portal_orange" : "portal" : "unknown",
            visited: UU.visited,
            current: !1,
            position: NU(UU.position),
            colour: UU.colour,
            travelKind: "zone",
            travelId: UU.destination
          }
        })),
        WU = tU ? dU : AU,
        KU = WU.filter((UU => UU.visited)).length,
        xU = pU ? (pU.bounds.mapMaxX - pU.bounds.mapMinX) / (pU.bounds.mapMaxZ - pU.bounds.mapMinZ) : 2,
        LU = pU ? JSON.stringify([pU.bounds, UU.mapOrigin]) : "";
      return {
        local: tU,
        points: WU,
        portals: tU ? oU : [],
        progress: WU.length ? FU("skyblockGame:mapDiscovered", {
          current: String(KU),
          total: String(WU.length)
        }) : null,
        percent: WU.length ? 100 * KU / WU.length : 0,
        canTravel: [...WU, ...tU ? oU : []].some((UU => UU.visited && !UU.current)),
        noLandmarks: tU && !UU.insideDungeon && 0 === dU.length,
        background: pU ? {
          imageKey: pU.imageKey,
          fallbackImageKey: UU.zoneId,
          geometryKey: LU,
          label: FU(pU.labelKey),
          colour: pU.backgroundColour,
          ratio: xU
        } : null,
        connections: nU(UU.zones),
        minimap: pU ? {
          imageKey: pU.imageKey,
          fallbackImageKey: UU.zoneId,
          geometryKey: LU,
          label: FU(pU.labelKey),
          colour: pU.backgroundColour,
          caption: FU(UU.zoneId === aU ? "skyblockGame:zoneIsland" : pU.labelKey),
          width: (pU.bounds.mapMaxX - pU.bounds.mapMinX) / pU.minimapSpan * 100 + "%",
          height: (pU.bounds.mapMaxZ - pU.bounds.mapMinZ) / pU.minimapSpan * 100 + "%",
          markers: [...dU, ...oU]
        } : null
      }
    }

    function nU(UU) {
      const uU = new Set;
      return UU.flatMap((FU => FU.connections.flatMap((tU => {
        const aU = UU.find((UU => UU.id === tU)),
          gU = [FU.id, tU].sort().join("|");
        return !aU || uU.has(gU) ? [] : (uU.add(gU), [{
          id: `${FU.id}-${tU}`,
          start: FU.position,
          end: aU.position,
          explored: FU.visited && aU.visited
        }])
      }))))
    }
    var NU = FU(41883);
    class dU extends NU.c {}
    const AU = "skyblockMapView";
    class oU extends dU {
      constructor(UU, uU, FU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(UU, aU, gU), this.requestTravel = uU, this.translate = FU, this.now = pU, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (UU, uU) => {
          if (!this.map || this.pending || this.Rx) return;
          const FU = ("zone" === UU ? this.map.zones : this.map.landmarks).find((UU => UU.id === uU));
          if (FU) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in FU && !FU.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (FU.visited)
              if ("zone" === UU && uU === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const FU = ++this.nextRequestId;
                this.pending = {
                  requestId: FU,
                  expiresAt: this.now() + tU.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: UU,
                  mapTravelTargetId: uU,
                  mapTravelRequestId: FU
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
      ro(UU) {
        var uU;
        if (!this.Rx)
          if ("entities" !== UU.kind)
            if ("open" !== UU.kind) {
              var FU, tU;
              if ("snapshot" === UU.kind)(null === (FU = UU.snapshot) || void 0 === FU ? void 0 : FU.zoneId) !== (null === (tU = this.map) || void 0 === tU ? void 0 : tU.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = UU.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === UU.kind) {
                var aU;
                UU.requestId === (null === (aU = this.pending) || void 0 === aU ? void 0 : aU.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (UU.requestId === (null === (uU = this.pending) || void 0 === uU ? void 0 : uU.requestId)) {
                var gU;
                this.pending = null, this.feedbackKey = null !== (gU = UU.errorKey) && void 0 !== gU ? gU : "", null === UU.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = UU.entities
      }
      Bo() {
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
          presentation: this.map ? pU(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var WU = FU(384);
    const KU = 67.5 * Math.PI / 180;

    function xU(UU, uU) {
      const FU = Math.abs(UU);
      if (FU > KU || uU.trackHalfWidth <= 0) return null;
      const tU = uU.trackHalfWidth,
        aU = uU.screenHalfWidth / (uU.tanHalfFovX * Math.max(.5, Math.cos(uU.pitch))),
        gU = Math.min(Math.atan(.6 * tU / aU), .75 * KU),
        pU = aU * Math.tan(gU);
      let nU;
      if (FU <= gU) nU = aU * Math.tan(FU);
      else {
        const UU = KU - gU,
          uU = Math.max(0, aU * UU / (Math.cos(gU) ** 2 * (tU - pU)) - 1),
          NU = (FU - gU) / UU;
        nU = pU + (tU - pU) * (1 + uU) * NU / (1 + uU * NU)
      }
      return 50 + Math.sign(UU) * nU * 50 / tU
    }
    class LU {
      constructor(UU, uU) {
        this.map = UU, this.visited = uU, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = uU ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const UU = this.map.getSnapshot().map;
        return !UU || UU.insideDungeon ? [] : UU.landmarks.filter((UU => UU.visited === this.visited)).map((UU => {
          var uU, FU;
          return {
            id: `landmark:${UU.id}`,
            position: UU.position,
            icon: null !== (uU = UU.icon) && void 0 !== uU ? uU : "unknown",
            nameKey: null !== (FU = UU.nameKey) && void 0 !== FU ? FU : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class eU {
      constructor(UU, uU, FU, tU) {
        this.map = UU, this.kind = uU, this.position = FU, this.alive = tU, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = uU, this.range = "enemy" === uU ? 48 : 64, this.limit = 12
      }
      mC(UU) {
        if ("enemy" !== this.kind || this.alive(UU.yU)) return this.position(UU.yU)
      }
      getPoints() {
        const UU = [];
        for (const tU of this.map.getEntities()) {
          if (tU.kind !== this.kind || "enemy" === this.kind && !this.alive(tU.compassEntityId)) continue;
          const aU = this.position(tU.compassEntityId);
          var uU, FU;
          if (aU) UU.push({
            id: `${this.kind}:${tU.compassEntityId}`,
            yU: tU.compassEntityId,
            kind: this.kind,
            icon: null !== (uU = tU.icon) && void 0 !== uU ? uU : tU.npcSkin ? `npc_${tU.npcSkin}` : this.kind,
            displayName: tU.displayName,
            position: aU,
            nameKey: null !== (FU = tU.nameKey) && void 0 !== FU ? FU : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return UU
      }
    }
    class bU {
      constructor(UU) {
        this.map = UU, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const UU = this.map.getSnapshot().map;
        return !UU || UU.insideDungeon ? [] : UU.portals.map((UU => {
          var uU;
          return {
            id: "portal:" + UU.id,
            kind: "portal",
            position: UU.position,
            nameKey: null !== (uU = UU.nameKey) && void 0 !== uU ? uU : "skyblockGame:compassUnvisitedZone",
            icon: UU.visited ? "dungeons" === UU.destination ? "portal_orange" : "portal" : "unknown",
            colour: UU.colour
          }
        }))
      }
    }
    class qU {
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

    function CU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.position;
      const aU = tU[0] - uU[0],
        gU = tU[2] - uU[2];
      return {
        ...UU,
        position: tU,
        offset: WU.c.computeShortestRotation(FU, (0, WU.Fb)([aU, 0, gU])),
        distance: Math.hypot(aU, tU[1] - uU[1], gU)
      }
    }
    let vU;

    function iU(UU, uU) {
      var FU;
      return (null === (FU = vU) || void 0 === FU ? void 0 : FU.locale) !== uU && (vU = {
        locale: uU,
        near: new Intl.NumberFormat(uU, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(uU, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (UU < 10 ? vU.near : vU.far).format(UU)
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
      frame(UU, uU, FU) {
        if (FU >= this.refreshAt) {
          this.refreshAt = FU + 200, this.candidates = [];
          for (const uU of this.providers.values()) {
            if (!uU.enabled) continue;
            const FU = uU.getPoints().map((uU => {
              const FU = uU.position;
              return {
                point: uU,
                distance: Math.hypot(FU[0] - UU[0], FU[1] - UU[1], FU[2] - UU[2])
              }
            })).filter((UU => UU.distance <= uU.range)).sort(((UU, uU) => UU.distance - uU.distance)).slice(0, uU.limit);
            for (const {
                point: UU
              }
              of FU) this.candidates.push({
              provider: uU,
              point: UU
            })
          }
        }
        const tU = [];
        for (const {
            point: aU,
            provider: gU
          }
          of this.candidates) {
          if (!gU.enabled) continue;
          const FU = gU.mC ? gU.mC(aU) : aU.position;
          if (FU) {
            const gU = CU(aU, UU, uU, FU);
            Math.abs(gU.offset) <= KU && tU.push(gU)
          }
        }
        return tU
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var GU = FU(3925),
      PU = FU(55);
    const hU = [{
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
      EU = hU.length;

    function yU(UU) {
      return UU >= EU ? 1 : UU + 1
    }
    const cU = "skyblockQuests",
      zU = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      JU = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function SU(UU) {
      let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const FU = Math.max(0, Math.floor(UU)),
        tU = Math.floor(FU % 1e3 / 100),
        aU = Math.floor(FU / 1e3),
        gU = aU % 60,
        pU = Math.floor(aU / 60),
        nU = pU % 60,
        NU = Math.floor(pU / 60),
        dU = UU => UU < 10 ? `0${UU}` : String(UU),
        AU = uU ? `.${tU}` : "";
      return NU > 0 ? `${NU}:${dU(nU)}:${dU(gU)}${AU}` : `${nU}:${dU(gU)}${AU}`
    }
    const ZU = "skyblockDevQuests",
      jU = "none",
      QU = {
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
      rU = "Compressed Messy Stone",
      IU = {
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
      kU = ["Stone", "Diorite", "Andesite", "Granite"],
      BU = new Set(kU),
      MU = (Object.keys(IU), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const XU = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function RU(UU, uU) {
      const FU = Math.floor(5 * UU / (2 * uU + 1));
      return Math.min(4, Math.max(0, FU))
    }
    var fU = FU(1487);
    var lU = FU(39495);
    var OU = FU(3919),
      TU = FU(25),
      HU = FU(10877);
    const mU = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      wU = 1e3;

    function YU(UU) {
      return Math.max(0, UU)
    }

    function VU(UU) {
      return 1 + .01 * YU(UU)
    }

    function DU(UU) {
      return 1 + .005 * YU(UU)
    }

    function Uu(UU) {
      return 1 + .005 * YU(UU)
    }

    function uu(UU) {
      return .01 * YU(UU)
    }

    function Fu(UU) {
      return 150 / (150 + YU(UU))
    }

    function tu(UU) {
      return 1 + .002 * YU(UU)
    }

    function au(UU) {
      return Math.round(10 * UU) / 10
    }

    function gu(UU, uU) {
      switch (UU) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: au(100 * (DU(uU) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: au(100 * (VU(uU) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: au(100 * (Uu(uU) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: au(100 * uu(uU))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: au(100 * (1 - Fu(uU)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: au(100 * (tu(uU) - 1))
          }
      }
    }

    function pu(UU) {
      return "farming" === UU ? 200 : 100
    }

    function nu(UU, uU) {
      if (!Number.isSafeInteger(UU) || UU < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const FU = pu(uU),
        tU = UU => function(UU, uU) {
          return pu(UU) * uU * (uU + 1) / 2
        }(uU, UU);
      let aU = Math.min(wU, Math.floor((Math.sqrt(8 * UU / FU + 1) - 1) / 2));
      return aU < wU && tU(aU + 1) <= UU ? aU++ : tU(aU) > UU && aU--, {
        totalXp: UU,
        level: aU,
        xpIntoLevel: UU - tU(aU),
        xpForNextLevel: aU === wU ? null : FU * (aU + 1)
      }
    }
    const Nu = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function du(UU) {
      return Nu.has(UU)
    }
    const Au = new Set(WU.qb);

    function ou(UU) {
      return Au.has(UU)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Wu = {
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
      Ku = {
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
      xu = {
        ...Ku,
        ...Object.fromEntries(Object.entries(MU).map((UU => {
          let [uU, FU] = UU;
          return [uU, 9 * Ku[FU]]
        })))
      },
      Lu = {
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
      eu = {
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
    const bu = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      qu = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Cu(UU) {
      return `rgb(${qu[UU].join(", ")})`
    }

    function vu(UU, uU, FU) {
      if (!FU) return UU(uU);
      const tU = {};
      for (const [aU, gU] of Object.entries(FU)) tU[aU] = "string" === typeof gU ? gU : UU(gU.translationKey);
      return UU(uU, tU)
    }
    class iu {
      constructor(UU, uU) {
        this.now = UU, this.getJournal = uU, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.ld = !1, this.onShown = () => {}
      }
      enqueue(UU) {
        const uU = su(UU);
        if (uU) this.pending.push(UU);
        else {
          const uU = this.pending.findIndex(su);
          this.pending.splice(-1 === uU ? this.pending.length : uU, 0, UU)
        }
        return (null === this.current || null !== this.followUp && !uU) && (this.advance(), !0)
      }
      setHeld(UU) {
        return this.ld = UU, !UU && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Bo() {
        const UU = this.getJournal(),
          uU = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === uU ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === uU || void 0 === uU ? void 0 : uU.kind) && UU && UU.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === uU || void 0 === uU ? void 0 : uU.kind)) {
          const UU = this.findFollowUp(this.current);
          if ("step" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || UU.questId !== uU.questId || UU.step.id !== uU.step.id) return this.showFollowUp(UU, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(UU, uU, FU) {
        var tU, aU, gU, pU;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, UU, FU);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, UU);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, UU, uU);
        const {
          questCompletionKind: nU,
          questCompletionNameKey: NU
        } = this.current, dU = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, AU = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, oU = "step" === (null === (tU = this.followUp) || void 0 === tU ? void 0 : tU.kind) ? this.followUp : null, WU = "explore" === (null === (aU = this.followUp) || void 0 === aU ? void 0 : aU.kind);
        let KU;
        return KU = WU ? UU("skyblockGame:questExploreTitle") : null !== oU ? "quest" === nU ? UU("skyblockGame:questNextQuestTitle", {
          quest: UU(oU.questNameKey)
        }) : UU("skyblockGame:questNextStepTitle") : UU("started" === nU ? "skyblockGame:questStartedTitle" : "quest" === nU ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? nU : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: KU,
          name: WU ? uU("skyblockGame:questExploreName") : null !== oU ? vu(uU, oU.step.nameKey, oU.step.nameParams) : vu(uU, NU, dU),
          description: WU ? uU("skyblockGame:questExploreDescription") : null === oU ? null : vu(uU, oU.step.descriptionKey, oU.step.descriptionParams),
          reward: null === this.followUp && AU > 0 ? uU("skyblockGame:questCoinRewardSuffix", {
            amount: AU.toLocaleString(FU)
          }) : null,
          iconItem: null !== (gU = null === oU || void 0 === oU ? void 0 : oU.step.questIconItem) && void 0 !== gU ? gU : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== oU && (null === (pU = this.getJournal()) || void 0 === pU ? void 0 : pU.trackedQuestId) === oU.questId ? oU.step.nameKey : null
        }
      }
      getSkillLevelView(UU, uU, FU) {
        let {
          skill: tU,
          beforeLevel: aU,
          level: gU
        } = UU;
        const pU = gu(tU, aU),
          nU = gu(tU, gU);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: uU(`skyblockGame:${tU}`),
          name: uU("skyblockGame:skillLevelUp", {
            to: gU.toLocaleString(FU)
          }),
          description: pU.percent === nU.percent ? null : uU(`${nU.translationKey}Change`, {
            before: pU.percent.toLocaleString(FU),
            after: nU.percent.toLocaleString(FU)
          }),
          reward: null,
          iconItem: bu[tU],
          accent: Cu(tU),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(UU, uU) {
        let {
          landmarkNameKey: FU
        } = UU;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: uU("skyblockGame:landmarkDiscovered"),
          name: uU(FU),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(UU, uU, FU) {
        let {
          titleKey: tU,
          textKey: aU,
          params: gU = {},
          nameKeys: pU = {},
          iconItem: nU = null
        } = UU;
        const NU = {
          ...gU
        };
        for (const [dU, AU] of Object.entries(pU)) NU[dU] = uU(AU);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: uU(tU),
          name: FU(aU, NU),
          description: null,
          reward: null,
          iconItem: nU,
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
      showFollowUp(UU, uU) {
        null === UU || this.ld ? this.advance() : (this.followUp = UU, this.token++, this.shownAt = this.now(), this.expiresAt = null !== uU && void 0 !== uU ? uU : this.shownAt + this.durationMs())
      }
      findFollowUp(UU) {
        var uU;
        const FU = this.getJournal();
        if (!FU || this.hasPendingQuestPopup() || su(UU)) return null;
        const tU = "started" === UU.questCompletionKind ? FU.active.some((uU => uU.id === UU.questCompletionQuestId)) : "quest" === UU.questCompletionKind ? FU.completed.some((uU => uU.id === UU.questCompletionQuestId)) : [...FU.active, ...FU.completed].some((uU => uU.id === UU.questCompletionQuestId && uU.subquests.some((uU => uU.id === UU.questCompletionStepId && "completed" === uU.status))));
        if (!tU) return null;
        if ("quest" === UU.questCompletionKind && 0 === FU.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const aU = FU.active.find((UU => UU.id === FU.trackedQuestId)),
          gU = null !== (uU = null === aU || void 0 === aU ? void 0 : aU.subquests.find((UU => "ready" === UU.status))) && void 0 !== uU ? uU : null === aU || void 0 === aU ? void 0 : aU.subquests.find((UU => "active" === UU.status));
        return gU ? {
          kind: "step",
          questId: aU.id,
          questNameKey: aU.nameKey,
          step: gU
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((UU => !su(UU)))
      }
      advance() {
        var UU;
        this.current = this.ld ? null : null !== (UU = this.pending.shift()) && void 0 !== UU ? UU : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function su(UU) {
      return Gu(UU.questCompletionKind)
    }

    function Gu(UU) {
      return "skillLevel" === UU || "landmark" === UU || "npcNote" === UU
    }
    var Pu = FU(41887),
      hu = FU(41893),
      Eu = FU(41854),
      yu = FU(3443);
    const cu = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function zu(UU) {
      const uU = new yu.l(UU);
      return {
        radius: 45,
        squareness: 3,
        wobbles: cu.map((UU => {
          let {
            lobes: FU,
            amount: tU
          } = UU;
          return {
            lobes: FU[Math.floor(uU.next() * FU.length)],
            amount: tU[0] + uU.next() * (tU[1] - tU[0]),
            phase: 2 * uU.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Ju(UU) {
      let {
        radius: uU,
        squareness: FU,
        wobbles: tU,
        samples: aU
      } = UU;
      const gU = [];
      for (let pU = 0; pU < aU; pU++) {
        const UU = 2 * Math.PI * pU / aU,
          nU = Math.cos(UU),
          NU = Math.sin(UU),
          dU = uU * (Math.abs(nU) ** FU + Math.abs(NU) ** FU) ** (-1 / FU) * tU.reduce(((uU, FU) => {
            let {
              lobes: tU,
              amount: aU,
              phase: gU
            } = FU;
            return uU + aU * Math.sin(tU * UU + gU)
          }), 1);
        gU.push(`${(50+dU*nU).toFixed(2)} ${(50+dU*NU).toFixed(2)}`)
      }
      return `M${gU.join("L")}Z`
    }
    var Su = FU(5079);
    const Zu = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class ju {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Rx = !1, this.mountCompass = UU => {
          var uU;
          if (null === (uU = this.stopLayout) || void 0 === uU || uU.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !UU || this.Rx) return;
          const FU = UU.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: UU,
            track: FU,
            label: UU.querySelector(".SkyblockCompassLabel")
          }, FU.replaceChildren();
          for (let aU = 0; aU < 4; aU++) {
            const UU = document.createElement("span");
            UU.className = "SkyblockCompassCardinal", FU.appendChild(UU), this.cardinals.push(UU)
          }
          const tU = (0, Eu.e)(Zu, [UU], this.layout);
          this.stopLayout = () => {
            tU(), FU.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = UU => {
          this.terrain = this.Rx ? null : UU, this.render(this.frame)
        }, this.mountMinimapSearchArea = UU => {
          this.mountSearchArea("minimap", UU)
        }, this.mountMapSearchArea = UU => {
          this.mountSearchArea("map", UU)
        }, this.mountPlayer = UU => {
          this.player = this.Rx ? null : UU, this.render(this.frame)
        }, this.mountWaypoint = UU => {
          var uU, FU;
          if (null === (uU = this.stopWaypoint) || void 0 === uU || uU.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !UU || this.Rx) return;
          const tU = UU.querySelector(".SkyblockQuestWaypointMarker");
          tU.replaceChildren((0, hu.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: UU,
            marker: tU,
            clip: UU.querySelector(".SkyblockQuestWaypointTextClip"),
            text: UU.querySelector(".SkyblockQuestWaypointText"),
            label: UU.querySelector(".SkyblockQuestWaypointLabel"),
            distance: UU.querySelector(".SkyblockQuestWaypointDistance"),
            hint: UU.querySelector(".SkyblockQuestWaypointHint")
          };
          const aU = () => {
              this.waypointMarkerSize = {
                width: tU.offsetWidth,
                height: tU.offsetHeight
              }, this.waypointInset = {
                x: tU.offsetWidth / 2 + 8,
                top: tU.offsetHeight + 8,
                bottom: 8
              }
            },
            gU = new ResizeObserver((() => {
              aU(), this.render(this.frame)
            }));
          gU.observe(tU, {
            box: "border-box"
          });
          const pU = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", pU), null === (FU = window.visualViewport) || void 0 === FU || FU.addEventListener("resize", pU), this.stopWaypoint = () => {
            var UU;
            gU.disconnect(), window.removeEventListener("resize", pU), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", pU)
          }, pU(), aU(), this.render(this.frame)
        }, this.mountWaypointOrigin = UU => {
          var uU;
          if (null === (uU = this.stopWaypointOrigin) || void 0 === uU || uU.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = UU && !this.Rx ? Number(UU.dataset.notificationToken) : null, UU && !this.Rx && !(0, Su.e)()) {
            const uU = {
              nameKey: UU.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = uU;
            const FU = () => {
                const FU = UU.getBoundingClientRect();
                uU.x = (FU.left + FU.width / 2) / window.innerWidth * 100, uU.y = (FU.top + FU.height / 2) / window.innerHeight * 100
              },
              tU = new ResizeObserver(FU);
            tU.observe(UU.parentElement), tU.observe(UU), window.addEventListener("resize", FU), this.stopWaypointOrigin = () => {
              tU.disconnect(), window.removeEventListener("resize", FU)
            }, FU()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const UU = this.compass.root,
            uU = getComputedStyle(UU),
            FU = getComputedStyle(document.documentElement),
            tU = parseFloat(FU.fontSize),
            aU = parseFloat(uU.getPropertyValue("--compass-icon-size")) * tU,
            gU = "1" === uU.getPropertyValue("--compass-fit-top").trim(),
            pU = gU ? 1 : 8,
            nU = Array.from(document.querySelectorAll(Zu), (UU => {
              var uU;
              return (null !== (uU = UU.querySelector(".MiddleTextTop")) && void 0 !== uU ? uU : UU).getBoundingClientRect()
            })).filter((UU => UU.width > 0 && UU.height > 0));
          let NU = (parseFloat(FU.getPropertyValue("--notchTop")) || 0) + pU,
            dU = "";
          if (gU) {
            const uU = window.innerWidth / 2,
              FU = UU.getBoundingClientRect().height,
              gU = [NU, ...nU.map((UU => Math.max(NU, UU.bottom + pU)))].sort(((UU, uU) => UU - uU));
            for (const UU of gU) {
              let gU = uU - 8;
              for (const tU of nU) tU.bottom + pU <= UU || tU.top >= UU + FU + pU || (gU = Math.min(gU, tU.right <= uU ? uU - tU.right - 8 : tU.left - uU - 8));
              const AU = 2 * gU - aU;
              if (AU >= 16 * tU) {
                dU = `${AU}px`, NU = UU;
                break
              }
            }
          }
          UU.style.maxWidth !== dU && (UU.style.maxWidth = dU);
          const AU = UU.getBoundingClientRect(),
            oU = this.compassSize.trackHalfWidth;
          if (AU.width > 0) {
            const UU = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: UU.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * aU / UU.width
          }
          if (!dU)
            for (const WU of nU) WU.right > AU.left - 8 && WU.left < AU.right + 8 && (NU = Math.max(NU, WU.bottom + pU));
          UU.style.top = `${NU}px`, this.compassSize.trackHalfWidth !== oU && this.render(this.frame)
        }
      }
      mountSearchArea(UU, uU) {
        this.searchAreas[UU] = this.Rx ? null : uU, this.render(this.frame)
      }
      render(UU) {
        if (this.Rx) return;
        if (this.frame = UU, this.compass && (Qu(this.compass.root, !UU), UU)) {
          const uU = this.compassSize.trackHalfWidth / 50;
          UU.compass.cardinals.forEach(((UU, FU) => {
            const tU = this.cardinals[FU];
            tU.textContent !== UU.name && (tU.textContent = UU.name), Qu(tU, UU.hidden), tU.style.translate = UU.left * uU + "px"
          }));
          const FU = new Set;
          UU.compass.markers.forEach(((tU, aU) => {
            var gU;
            FU.add(tU.id);
            let pU = this.markers.get(tU.id);
            pU || (pU = document.createElement("span"), pU.className = "SkyblockCompassMarker", this.markers.set(tU.id, pU), this.compass.track.appendChild(pU)), pU.dataset.icon !== tU.icon && (pU.dataset.icon = tU.icon, pU.replaceChildren((0, hu.d)(tU.icon))), pU.style.color = null !== (gU = tU.colour) && void 0 !== gU ? gU : "", pU.style.translate = tU.left * uU + "px", pU.style.zIndex = String(UU.compass.markers.length - aU), pU.title !== tU.name && (pU.title = tU.name)
          }));
          for (const [UU, tU] of this.markers) FU.has(UU) || (tU.remove(), this.markers.delete(UU));
          this.compass.label.textContent !== UU.compass.label && (this.compass.label.textContent = UU.compass.label)
        }
        this.terrain && (Qu(this.terrain, !(null !== UU && void 0 !== UU && UU.minimap)), null !== UU && void 0 !== UU && UU.minimap && (this.terrain.style.transform = UU.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", UU.minimap.iconRotation)));
        const uU = null === UU || void 0 === UU ? void 0 : UU.searchArea;
        for (const FU of [this.searchAreas.minimap, this.searchAreas.map])
          if (FU && (Qu(FU, !uU), uU)) {
            if (this.searchAreaPath.seed !== uU.shapeSeed && (this.searchAreaPath = {
                seed: uU.shapeSeed,
                d: Ju(zu(uU.shapeSeed))
              }), FU.dataset.shapeSeed !== uU.shapeSeed) {
              FU.dataset.shapeSeed = uU.shapeSeed;
              for (const UU of FU.querySelectorAll("path")) UU.setAttribute("d", this.searchAreaPath.d)
            }
            FU.style.left = `${uU.left}%`, FU.style.top = `${uU.top}%`, FU.style.width = `${uU.width}%`, FU.style.height = `${uU.height}%`
          } if (this.player && (Qu(this.player, !(null !== UU && void 0 !== UU && UU.player) || UU.player.hidden), null !== UU && void 0 !== UU && UU.player && (this.player.style.left = `${UU.player.left}%`, this.player.style.top = `${UU.player.top}%`, this.player.style.setProperty("--map-player-rotation", UU.player.rotation))), this.waypoint) {
          const {
            root: uU,
            marker: FU,
            clip: tU,
            text: aU,
            label: gU,
            distance: pU,
            hint: nU
          } = this.waypoint, NU = !(null !== UU && void 0 !== UU && UU.waypoint) || null !== UU.waypoint.popupToken && UU.waypoint.popupToken !== this.waypointOriginToken;
          Qu(uU, NU);
          let dU = 1;
          const AU = this.waypointLaunch;
          if (!NU && AU && UU.waypoint.nameKey === AU.nameKey) {
            const UU = performance.now();
            AU.startedAt ??= UU, dU = Math.min(1, Math.max(0, (UU - AU.startedAt - 450) / 1e3)), FU.style.opacity = String(Math.min(1, (UU - AU.startedAt) / 150)), 1 === dU && (this.waypointLaunch = null)
          } else FU.style.opacity = "", AU && null !== AU.startedAt && (this.waypointLaunch = null);
          if (uU.classList.toggle("Launching", dU < 1), null !== UU && void 0 !== UU && UU.waypoint) {
            const uU = this.waypointInset,
              NU = "quest_talk" === UU.waypoint.markerIcon ? function(UU, uU, FU) {
                if (!UU.text || null === UU.blockHeight || 0 === UU.nearness) return UU;
                const tU = UU.blockHeight / 100 * FU.height,
                  aU = -UU.nearness * (ru * tU + uU.width / 2),
                  gU = UU.nearness * (Iu * tU + uU.height / 2);
                return {
                  ...UU,
                  text: {
                    x: UU.text.x + aU / FU.width * 100,
                    y: UU.text.y + gU / FU.height * 100
                  }
                }
              }(UU.waypoint, this.waypointMarkerSize, this.viewport) : UU.waypoint,
              oU = (0, Pu.e)(NU, uU, this.viewport),
              WU = dU * dU * (3 - 2 * dU),
              KU = dU < 1 ? AU.x + (oU.x - AU.x) * WU : oU.x,
              xU = dU < 1 ? AU.y + (oU.y - AU.y) * WU : oU.y;
            FU.style.translate = `${KU}vw ${xU}vh`, tU.style.clipPath = `inset(${uU.top}px ${uU.x}px ${uU.bottom}px)`, Qu(aU, dU < 1 || !UU.waypoint.text), aU.style.opacity = String(1 - UU.waypoint.nearness), UU.waypoint.text && (aU.style.translate = `${UU.waypoint.text.x}vw ${UU.waypoint.text.y}vh`), gU.textContent !== UU.waypoint.name && (gU.textContent = UU.waypoint.name), this.markerIcon !== UU.waypoint.markerIcon && (this.markerIcon = UU.waypoint.markerIcon, FU.replaceChildren((0, hu.d)(this.markerIcon))), pU.textContent !== UU.waypoint.distance && (pU.textContent = UU.waypoint.distance), Qu(nU, null === UU.waypoint.hint), null !== UU.waypoint.hint && nU.textContent !== UU.waypoint.hint && (nU.textContent = UU.waypoint.hint)
          }
        }
      }
      dispose() {
        var UU, uU;
        this.mountWaypointOrigin(null), this.render(null), null === (UU = this.stopLayout) || void 0 === UU || UU.call(this), this.stopLayout = null, null === (uU = this.stopWaypoint) || void 0 === uU || uU.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Rx = !0
      }
    }

    function Qu(UU, uU) {
      UU.hidden !== uU && (UU.hidden = uU)
    }
    const ru = .55,
      Iu = .6;
    var ku = FU(41877);
    const Bu = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Mu {
      constructor(UU, uU, FU, tU) {
        this.map = UU, this.quests = uU, this.compass = FU, this.display = new ju, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Rx = !1, this.snapshot = null, this.texts = new Map, this.translate = tU
      }
      setTranslator(UU, uU) {
        this.translate = UU, this.locale = uU, this.metresFormat = new Intl.NumberFormat(uU), this.texts.clear()
      }
      translateCached(UU, uU) {
        const FU = void 0 === uU ? UU : `${UU} ${uU}`;
        let tU = this.texts.get(FU);
        return void 0 === tU && (this.texts.size >= 500 && this.texts.clear(), tU = this.translate(UU, void 0 === uU ? void 0 : {
          distance: uU
        }), this.texts.set(FU, tU)), tU
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(UU, uU, FU) {
        if (this.Rx) return;
        if (!UU) return this.snapshot = null, void this.display.render(null);
        const tU = this.map.getSnapshot().map,
          aU = FU.cameraHeading,
          pU = {
            ...this.display.compassSize,
            tanHalfFovX: FU.tanHalfFovX,
            pitch: FU.cameraPitch
          },
          nU = [];
        if (tU)
          for (const gU of this.compass.frame(UU, aU, uU)) {
            const UU = xU(gU.offset, pU);
            null !== UU && nU.push({
              ...gU,
              left: UU
            })
          }
        const NU = function(UU, uU) {
            const FU = [],
              tU = UU => "quest" === UU.kind ? UU.distance - 1 : UU.distance,
              aU = [...UU].sort(((UU, uU) => tU(UU) - tU(uU) || UU.id.localeCompare(uU.id)));
            for (const gU of aU) {
              let UU = !1;
              if ("quest" !== gU.kind)
                for (const tU of FU)
                  if (Math.abs(tU.left - gU.left) < uU) {
                    UU = !0;
                    break
                  } UU || FU.push(gU)
            }
            return FU
          }(nU, this.display.compassSpacing),
          dU = function(UU) {
            let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              FU = null;
            for (const tU of UU) Math.abs(tU.offset) <= uU && (!FU || tU.distance < FU.distance || tU.distance === FU.distance && Math.abs(tU.offset) < Math.abs(FU.offset)) && (FU = tU);
            return FU
          }(NU),
          AU = UU => {
            var uU;
            return null !== (uU = UU.displayName) && void 0 !== uU ? uU : this.translateCached(UU.nameKey)
          },
          oU = {
            compass: {
              markers: NU.map((UU => ({
                id: UU.id,
                icon: UU.icon,
                colour: UU.colour,
                name: AU(UU),
                left: UU.left
              }))),
              cardinals: ku.b.map((UU => {
                let {
                  name: uU,
                  bearing: FU
                } = UU;
                const tU = xU(WU.c.computeShortestRotation(aU, FU), pU);
                return {
                  name: uU,
                  left: null !== tU && void 0 !== tU ? tU : 0,
                  hidden: null === tU
                }
              })),
              label: dU ? `${AU(dU)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",iU(dU.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== tU && void 0 !== tU && tU.background) {
          const uU = UU[0] - tU.mapOrigin[0],
            FU = UU[2] - tU.mapOrigin[2],
            {
              rotation: pU,
              transform: nU
            } = (0, gU.f)(uU, FU, aU, tU.background.bounds);
          oU.minimap = {
            transform: nU,
            iconRotation: -pU + "rad"
          };
          const [NU, dU] = (0, gU.d)(uU, FU, tU.background.bounds);
          oU.player = {
            left: NU,
            top: dU,
            hidden: NU < 0 || dU < 0 || NU > 100 || dU > 100,
            rotation: -pU + "rad"
          }
        }
        const {
          waypoint: KU
        } = this.quests.getSnapshot();
        if ("search" === (null === KU || void 0 === KU ? void 0 : KU.questMarkerIcon) && null !== tU && void 0 !== tU && tU.background) {
          const {
            bounds: UU
          } = tU.background, [uU, FU] = (0, gU.d)(KU.position[0] - tU.mapOrigin[0], KU.position[2] - tU.mapOrigin[2], UU);
          oU.searchArea = {
            left: uU,
            top: FU,
            width: 6400 / (UU.mapMaxX - UU.mapMinX),
            height: 6400 / (UU.mapMaxZ - UU.mapMinZ),
            shapeSeed: KU.nameKey
          }
        }
        const LU = this.quests.getNotificationSnapshot(),
          eU = "completion" === (null === LU || void 0 === LU ? void 0 : LU.phase) && !Gu(LU.kind);
        if (KU && !eU) {
          const uU = Math.hypot(...KU.position.map(((uU, FU) => uU - UU[FU]))),
            tU = Math.round(uU),
            aU = "talk" === KU.questMarkerIcon ? Math.min(1, Math.max(0, (10 - uU) / 5)) : 0,
            gU = FU.projectWorldPosToViewport(KU.position),
            pU = gU && FU.projectWorldPosToViewport([KU.position[0], KU.position[1] - 1, KU.position[2]]);
          oU.waypoint = {
            ...FU.projectWorldPosToScreenPos(KU.position),
            text: gU,
            nearness: aU * aU * (3 - 2 * aU),
            blockHeight: gU && pU ? pU.y - gU.y : null,
            name: this.translateCached(KU.nameKey),
            nameKey: KU.nameKey,
            markerIcon: KU.questMarkerIcon ? Bu[KU.questMarkerIcon] : "quest",
            popupToken: (null === LU || void 0 === LU ? void 0 : LU.waypointNameKey) === KU.nameKey ? LU.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(tU)),
            hint: "search" === KU.questMarkerIcon && Math.hypot(KU.position[0] - UU[0], KU.position[2] - UU[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = oU, this.display.render(oU)
      }
      dispose() {
        this.Rx = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Xu = "skyblockSkillsView";
    class Ru extends dU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU,
          tU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          aU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => UU;
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = uU, this.translate = FU, this.locale = tU, this.itemName = aU, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(UU, uU, FU) {
        this.translate = UU, uU !== this.locale && (this.numberFormat = new Intl.NumberFormat(uU)), this.locale = uU, this.itemName = FU, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(UU) {
        let uU = this.skillText.get(UU);
        return uU || (uU = {
          label: this.translate(`skyblockGame:${UU}`),
          description: this.translate(`skyblockGame:${UU}Description`)
        }, this.skillText.set(UU, uU)), uU
      }
      sources(UU) {
        if ("mining" === UU || "fishing" === UU) return this.buildSources(UU);
        let uU = this.sourceText.get(UU);
        return uU || (uU = this.buildSources(UU), this.sourceText.set(UU, uU)), uU
      }
      buildSources(UU) {
        const uU = this.translate;
        return "exploration" === UU ? [uU("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), uU("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === UU ? [uU("skyblockGame:logSource", {
          xp: this.number(Wu["Maple Log"])
        })] : "combat" === UU ? [uU("skyblockGame:creatureKillSource"), uU("skyblockGame:noEnvironmentalXp")] : "farming" === UU ? [uU("skyblockGame:cropSource", {
          xp: this.number(Lu["Wheat|FreshlyGrown"])
        }), uU("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), uU("skyblockGame:noYoungCropXp")] : Object.entries("mining" === UU ? xu : eu).map((UU => {
          let [FU, tU] = UU;
          return uU("skyblockGame:itemXpSource", {
            item: this.itemName(FU),
            xp: this.number(tU)
          })
        }))
      }
      number(UU) {
        return this.numberFormat.format(UU)
      }
      benefit(UU, uU) {
        const FU = gu(UU, uU);
        return this.translate(FU.translationKey, {
          bonus: this.number(FU.percent)
        })
      }
      ro(UU) {
        if (!this.Rx) {
          if ("snapshot" === UU.kind) this.progress = UU.progress, this.pending.clear(), this.recent = null;
          else if ("award" === UU.kind && this.progress) {
            const {
              award: uU
            } = UU;
            this.progress = {
              ...this.progress,
              [uU.skill]: uU.after
            };
            for (const [UU, tU] of this.pending) tU.skill === uU.skill && this.pending.delete(UU);
            const FU = uU.after.level > uU.before.level;
            this.recordGain(uU.skill, uU.amount, FU ? ++this.nextLevelUpToken : null), FU && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: uU.skill,
              beforeLevel: uU.before.level,
              level: uU.after.level
            })
          } else {
            if ("rejectBlock" === UU.kind) return void this.rejectBlock(UU.position);
            if ("open" === UU.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(UU, uU, FU) {
        if (!this.progress || this.Rx || FU) return;
        const tU = function(UU, uU) {
          const FU = UU.split("|")[0];
          return "Air" === uU || uU === `Barkless ${UU}` ? Object.hasOwn(Wu, FU) ? {
            skill: "foraging",
            amount: Wu[FU]
          } : "Air" !== uU ? null : Object.hasOwn(xu, UU) ? {
            skill: "mining",
            amount: xu[UU]
          } : du(UU) ? {
            skill: "farming",
            amount: 10
          } : ou(UU) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Lu, UU) ? {
            skill: "farming",
            amount: Lu[UU]
          } : Object.hasOwn(IU, UU) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(uU, "Air");
        if (!tU) return;
        const aU = UU.join(",");
        if (this.pending.has(aU)) return;
        const gU = this.predictedProgress(tU.skill).totalXp + tU.amount;
        Number.isSafeInteger(gU) && (this.pending.set(aU, {
          ...tU,
          expires: this.now() + 2e3
        }), this.recordGain(tU.skill, 0), this.emit())
      }
      rejectBlock(UU) {
        this.pending.delete(UU.join(",")) && this.emit()
      }
      Bo() {
        if (this.Rx) return;
        let UU = !1;
        for (const [uU, FU] of this.pending) FU.expires <= this.now() && (this.pending.delete(uU), UU = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, UU = !0), UU && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(UU, uU) {
        var FU, tU;
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const gU = (null === (FU = this.recent) || void 0 === FU ? void 0 : FU.skill) === UU && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          pU = (null === (tU = this.recent) || void 0 === tU ? void 0 : tU.skill) === UU && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: UU,
          confirmed: gU + uU,
          expires: this.now() + 3e3,
          levelUpToken: null !== aU && void 0 !== aU ? aU : pU
        }
      }
      pendingXp(UU) {
        let uU = 0;
        for (const FU of this.pending.values()) FU.skill === UU && (uU += FU.amount);
        return uU
      }
      predictedProgress(UU) {
        const uU = this.progress[UU],
          FU = this.pendingXp(UU);
        return FU ? nu(uU.totalXp + FU, UU) : uU
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var UU, uU, FU;
        const tU = this.progress ? mU.map((UU => {
            const uU = this.predictedProgress(UU);
            return {
              ...this.text(UU),
              icon: bu[UU],
              benefit: this.benefit(UU, uU.level),
              sources: this.sources(UU),
              id: UU,
              selected: UU === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(uU.level)
              }),
              xp: null === uU.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(uU.xpIntoLevel),
                target: this.number(uU.xpForNextLevel)
              }),
              percent: null === uU.xpForNextLevel ? 100 : Math.min(100, uU.xpIntoLevel / uU.xpForNextLevel * 100)
            }
          })) : [],
          aU = tU.find((UU => {
            var uU;
            return UU.id === (null === (uU = this.recent) || void 0 === uU ? void 0 : uU.skill)
          })),
          gU = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: tU,
          detail: null !== (UU = tU.find((UU => UU.selected))) && void 0 !== UU ? UU : null,
          overallLevel: this.progress ? mU.reduce(((UU, uU) => UU + this.predictedProgress(uU).level), 0) : null,
          hud: aU && gU > 0 ? {
            skill: aU,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(gU)
            }),
            levelUpToken: null !== (uU = null === (FU = this.recent) || void 0 === FU ? void 0 : FU.levelUpToken) && void 0 !== uU ? uU : null,
            colour: Cu(aU.id)
          } : null
        }
      }
    }
    const fu = Math.max(1600, 600, 950) + 400,
      lu = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Ou = "skyblockQuestsView",
      Tu = "skyblockQuestNotificationView";
    class Hu extends dU {
      constructor(UU, uU, FU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(UU, aU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = uU, this.translate = FU, this.now = gU, this.locale = pU, this.publishNotification = nU, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var UU, uU;
          this.selected = null !== (UU = null === (uU = this.authoritative) || void 0 === uU ? void 0 : uU.trackedQuestId) && void 0 !== UU ? UU : null, this.show()
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const UU = this.snapshot.detail;
          !this.Rx && null !== UU && void 0 !== UU && UU.canTrack && (this.trackReplyDeadline = this.now() + tU.d, this.requestTracking(UU.id), this.emit())
        }, this.viewDialogue = () => {
          const UU = this.snapshot.detail;
          var uU;
          UU && (null === (uU = this.onViewDialogue) || void 0 === uU || uU.call(this, UU.id))
        }, this.notifications = new iu(gU, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var UU, uU;
        return null !== (UU = null === (uU = this.authoritative) || void 0 === uU ? void 0 : uU.trackedQuestId) && void 0 !== UU ? UU : null
      }
      notify(UU) {
        !this.Rx && this.notifications.enqueue(UU) && this.emitNotification()
      }
      setNotificationsHeld(UU) {
        (this.notifications.setHeld(UU) || UU) && this.emitNotification()
      }
      Bo() {
        var UU, uU;
        if (this.Rx) return;
        this.notifications.Bo() && this.emitNotification();
        let FU = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, FU = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, FU = !0);
        const tU = mu(this.authoritative);
        null !== tU && void 0 !== tU && null !== (UU = tU.questClock) && void 0 !== UU && UU.running && this.clockText(tU) !== (null === (uU = this.snapshot.tracked) || void 0 === uU ? void 0 : uU.clock) && (FU = !0), FU && this.emit()
      }
      setTranslator(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = UU, this.locale = uU, this.emitNotification(), this.emit()
      }
      ro(UU) {
        if (!this.Rx)
          if ("completion" === UU.kind) this.notify(UU.questCompletion);
          else if ("landmark" === UU.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: UU.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === UU.kind) {
          var uU, FU, tU;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: UU.npcNoteTitleKey,
            textKey: UU.npcNoteTextKey,
            params: null !== (uU = UU.npcNoteParams) && void 0 !== uU ? uU : {},
            nameKeys: null !== (FU = UU.npcNoteNameKeys) && void 0 !== FU ? FU : {},
            iconItem: null !== (tU = UU.npcNoteIconItem) && void 0 !== tU ? tU : null
          })
        } else if ("open" === UU.kind) this.show();
        else if ("guidance" === UU.kind) this.waypoint = UU.waypoint, this.compassTarget = UU.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === UU.kind) {
          this.authoritative = UU.snapshot, this.notifications.Bo() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const uU = this.trackedStepPulse;
          this.updateTrackedStepPulse(UU.snapshot), this.emit(), this.trackedStepPulse > uU && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Rx || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var UU;
        return null !== (UU = this.translateWithIcons) && void 0 !== UU ? UU : this.translate
      }
      clockText(UU) {
        const uU = UU.questClock;
        if (!uU) return null;
        const FU = uU.elapsedMs + (uU.running ? this.now() - this.receivedAt : 0);
        return void 0 === uU.countdownFromMs ? SU(FU, !1) : SU(1e3 * Math.ceil(Math.max(0, uU.countdownFromMs - FU) / 1e3), !1)
      }
      updateTrackedStepPulse(UU) {
        var uU, FU, tU;
        const aU = mu(UU);
        if (!aU) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const gU = UU => aU.subquests.filter((uU => UU(uU.status))).map((UU => UU.id)),
          pU = gU((UU => "completed" === UU || "skipped" === UU)),
          nU = gU((UU => "locked" !== UU)),
          NU = (null === (uU = this.trackedSteps) || void 0 === uU ? void 0 : uU.questId) === aU.id && aU.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (NU) {
          const UU = pU.filter((UU => !NU.finished.has(UU))),
            uU = gU((UU => "active" === UU || "ready" === UU)).filter((UU => !NU.unlocked.has(UU)));
          UU.length > 0 && this.trackedStepPulse++, (UU.length > 0 || uU.length > 0) && (this.trackedChange = {
            finished: new Set(UU),
            unlocked: new Set(uU),
            expiresAt: this.now() + fu
          })
        } else {
          var dU;
          this.trackedStepPulse = (null === (dU = this.trackedSteps) || void 0 === dU ? void 0 : dU.questId) === aU.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: aU.id,
          progress: aU.progress,
          finished: new Set([...null !== (FU = null === NU || void 0 === NU ? void 0 : NU.finished) && void 0 !== FU ? FU : [], ...pU]),
          unlocked: new Set([...null !== (tU = null === NU || void 0 === NU ? void 0 : NU.unlocked) && void 0 !== tU ? tU : [], ...nU])
        }
      }
      entry(UU, uU) {
        var FU, tU;
        const aU = UU.id === (null === (FU = this.authoritative) || void 0 === FU ? void 0 : FU.trackedQuestId),
          gU = null !== this.trackReplyDeadline,
          pU = this.questTextTranslator(),
          nU = UU.subquests.map((uU => {
            var FU, tU, gU, nU, NU, dU;
            const AU = null !== (FU = uU.handInNpcName) && void 0 !== FU ? FU : UU.giverName,
              oU = this.translate("skyblockGame:progress", {
                current: uU.progress.toLocaleString(this.locale),
                target: uU.target.toLocaleString(this.locale)
              }),
              WU = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: AU ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [uU.status],
              KU = "active" === uU.status || "ready" === uU.status;
            return {
              id: uU.id,
              name: vu(pU, uU.nameKey, uU.nameParams),
              description: vu(pU, uU.descriptionKey, uU.descriptionParams),
              progress: oU,
              status: uU.status,
              statusLabel: WU ? this.translate(WU, {
                npc: AU
              }) : oU,
              iconItem: KU && null !== (tU = uU.questIconItem) && void 0 !== tU ? tU : null,
              barPercent: "active" === uU.status && uU.showsProgressBar ? Math.min(100, 100 * uU.progress / uU.target) : null,
              justFinished: aU && null !== (gU = null === (nU = this.trackedChange) || void 0 === nU ? void 0 : nU.finished.has(uU.id)) && void 0 !== gU && gU,
              justUnlocked: aU && null !== (NU = null === (dU = this.trackedChange) || void 0 === dU ? void 0 : dU.unlocked.has(uU.id)) && void 0 !== NU && NU
            }
          }));
        return {
          id: UU.id,
          name: vu(pU, UU.nameKey, UU.nameParams),
          description: vu(pU, UU.descriptionKey, UU.descriptionParams),
          progress: uU ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: UU.progress.toLocaleString(this.locale),
            target: UU.target.toLocaleString(this.locale)
          }),
          completed: uU,
          tracked: aU,
          selected: UU.id === this.selected,
          canTrack: !uU && !aU && !gU,
          trackLabel: this.translate(aU ? "skyblockGame:trackingQuest" : gU ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== UU.id,
          subquests: nU,
          focusStep: null !== (tU = nU.find((UU => null !== UU.barPercent))) && void 0 !== tU ? tU : null,
          clock: this.clockText(UU)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU;
        const AU = [...null !== (UU = null === (uU = this.authoritative) || void 0 === uU ? void 0 : uU.active) && void 0 !== UU ? UU : [], ...null !== (FU = null === (tU = this.authoritative) || void 0 === tU ? void 0 : tU.completed) && void 0 !== FU ? FU : []];
        var oU, WU, KU, xU;
        AU.some((UU => UU.id === this.selected)) || (this.selected = null !== (oU = null !== (WU = null === (KU = this.authoritative) || void 0 === KU ? void 0 : KU.trackedQuestId) && void 0 !== WU ? WU : null === (xU = AU[0]) || void 0 === xU ? void 0 : xU.id) && void 0 !== oU ? oU : null);
        const LU = null !== (aU = null === (gU = this.authoritative) || void 0 === gU ? void 0 : gU.active.map((UU => this.entry(UU, !1)))) && void 0 !== aU ? aU : [];
        LU.sort(((UU, uU) => Number(uU.tracked) - Number(UU.tracked)));
        const eU = null !== (pU = null === (nU = this.authoritative) || void 0 === nU ? void 0 : nU.completed.map((UU => this.entry(UU, !0)))) && void 0 !== pU ? pU : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: LU,
          completed: eU,
          completedExpanded: this.completedExpanded,
          detail: null !== (NU = [...LU, ...eU].find((UU => UU.selected))) && void 0 !== NU ? NU : null,
          tracked: null !== (dU = LU.find((UU => UU.tracked))) && void 0 !== dU ? dU : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function mu(UU) {
      var uU;
      return null !== (uU = null === UU || void 0 === UU ? void 0 : UU.active.find((uU => uU.id === UU.trackedQuestId))) && void 0 !== uU ? uU : null
    }
    const wu = "skyblockDungeonsView";
    class Yu extends dU {
      constructor(UU, uU) {
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          tU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = uU, this.locale = FU, this.requestEnter = tU, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            uU = null === UU || void 0 === UU ? void 0 : UU.difficulties[this.pageIndex];
          void 0 !== uU && null !== uU.unlockedBoss && (this.close(), this.requestEnter(UU.id, uU.difficulty))
        }
      }
      setTranslator(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = UU, this.locale = uU, this.emit()
      }
      ro(UU) {
        var uU, FU;
        if (!this.Rx) return "open" === UU.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== UU.kind ? "snapshot" === UU.kind && (this.authoritative = UU.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (uU = null === (FU = this.pickerEntry()) || void 0 === FU ? void 0 : FU.difficulties.length) && void 0 !== uU ? uU : 1) - 1)), null === UU.snapshot && this.open ? this.close() : this.emit()) : this.choose(UU.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(UU) {
        var uU;
        const FU = null === (uU = this.authoritative) || void 0 === uU ? void 0 : uU.dungeons.find((uU => uU.id === UU));
        void 0 !== FU ? this.open && this.pickerDungeonId === UU || (this.pickerDungeonId = UU, this.pageIndex = Math.max(0, FU.difficulties.findLastIndex((UU => null !== UU.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${UU}`)
      }
      turnTo(UU) {
        var uU, FU;
        const tU = null !== (uU = null === (FU = this.pickerEntry()) || void 0 === FU ? void 0 : FU.difficulties.length) && void 0 !== uU ? uU : 0;
        UU < 0 || UU >= tU || UU === this.pageIndex || (this.pageIndex = UU, this.emit())
      }
      pickerEntry() {
        var UU, uU;
        return null !== (UU = null === (uU = this.authoritative) || void 0 === uU ? void 0 : uU.dungeons.find((UU => UU.id === this.pickerDungeonId))) && void 0 !== UU ? UU : null
      }
      difficulty(UU) {
        const uU = UU.completions > 0,
          FU = null === UU.bestMs ? null : SU(UU.bestMs);
        return {
          difficulty: UU.difficulty,
          label: this.translate(zU[UU.difficulty]),
          colour: JU[UU.difficulty],
          beaten: uU,
          bestTime: FU,
          completions: UU.completions,
          summary: uU ? [null === FU ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: FU
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: UU.completions.toLocaleString(this.locale)
          })].filter((UU => null !== UU)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(UU) {
        const uU = UU.difficulties.map((UU => this.difficulty(UU))),
          FU = uU.filter((UU => UU.beaten)).length;
        return {
          id: UU.id,
          name: this.translate(UU.nameKey),
          selected: UU.id === this.selected,
          beatenSummary: `${FU} / ${uU.length}`,
          difficulties: uU
        }
      }
      picker() {
        const UU = this.pickerEntry();
        if (null === UU || 0 === UU.difficulties.length) return null;
        const uU = UU.difficulties.map(((uU, FU) => {
          var tU, aU, gU, pU;
          const nU = uU.unlockedBoss,
            NU = null === nU ? this.lockedHint(UU, FU) : null;
          return {
            ...this.difficulty(uU),
            unlocked: null !== nU,
            bossName: null === nU ? null : this.translate(nU.bossNameKey),
            bossMobType: null !== (tU = null === nU || void 0 === nU ? void 0 : nU.bossMobType) && void 0 !== tU ? tU : null,
            bossMobVariation: null !== (aU = null === nU || void 0 === nU ? void 0 : nU.bossMobVariation) && void 0 !== aU ? aU : null,
            lockedHint: null !== (gU = null === NU || void 0 === NU ? void 0 : NU.text) && void 0 !== gU ? gU : null,
            lockedHintHighlight: null !== (pU = null === NU || void 0 === NU ? void 0 : NU.highlight) && void 0 !== pU ? pU : null,
            current: FU === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(UU.nameKey),
          pages: uU,
          page: uU[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < uU.length - 1
        }
      }
      lockedHint(UU, uU) {
        var FU, tU, aU;
        if (0 === uU && "number" === typeof UU.combatLevelLock) {
          const uU = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: UU.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: uU,
            colour: Cu("combat"),
            icon: bu.combat
          })
        }
        const gU = null !== (FU = null === (tU = this.authoritative) || void 0 === tU ? void 0 : tU.dungeons) && void 0 !== FU ? FU : [],
          pU = uU > 0 ? UU : null !== (aU = gU[gU.indexOf(UU) - 1]) && void 0 !== aU ? aU : null,
          nU = uU > 0 ? UU.difficulties[uU - 1] : null === pU || void 0 === pU ? void 0 : pU.difficulties[0];
        if (null === pU || void 0 === nU) return null;
        const NU = this.translate(pU.nameKey);
        if (null === nU.unlockedBoss) return pU === UU ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, nU.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: NU
        }, nU.difficulty);
        const dU = this.translate(nU.unlockedBoss.bossNameKey);
        return pU === UU ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: dU
        }, nU.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: dU,
            dungeon: NU
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(UU, uU, FU) {
        return this.hintHighlighting(UU, uU, "difficulty", {
          name: this.translate(zU[FU]),
          colour: JU[FU],
          icon: null
        })
      }
      hintHighlighting(UU, uU, FU, tU) {
        let {
          name: aU,
          colour: gU,
          icon: pU
        } = tU;
        const nU = this.translate(UU, {
          ...uU,
          [FU]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(UU, {
            ...uU,
            [FU]: aU
          }),
          highlight: 2 === nU.length ? {
            before: nU[0],
            name: aU,
            after: nU[1],
            colour: gU,
            icon: pU
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var UU, uU, FU;
        const tU = null !== (UU = null === (uU = this.authoritative) || void 0 === uU ? void 0 : uU.dungeons) && void 0 !== UU ? UU : [];
        var aU, gU;
        tU.some((UU => UU.id === this.selected)) || (this.selected = null !== (aU = null === (gU = tU[0]) || void 0 === gU ? void 0 : gU.id) && void 0 !== aU ? aU : null);
        const pU = tU.map((UU => this.entry(UU)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: pU,
          detail: null !== (FU = pU.find((UU => UU.selected))) && void 0 !== FU ? FU : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const Vu = ["mining", "farming", "foraging", "fishing", "combat"],
      Du = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      UF = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function uF() {
      for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
      return uU.map(((UU, uU) => ({
        amount: UU,
        coins: Du[uU],
        xp: UF[uU]
      })))
    }
    const FF = uF(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      tF = uF(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      aF = uF(50, 100, 250, 500, 1e3, 2500, 5e3),
      gF = uF(25, 50, 100, 250, 500, 1e3),
      pF = uF(10, 25, 50, 100, 250, 500, 1e3),
      nF = uF(1, 5, 10, 25, 50);

    function NF(UU, uU) {
      return {
        id: UU,
        category: "fishing",
        item: uU,
        drops: [uU],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pF
      }
    }
    const dF = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: tF
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: aF
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: aF
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: gF
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: gF
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: tF
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: FF
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: FF
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: FF
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: aF
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: tF
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: tF
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: tF
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: aF
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: aF
      }, NF("wheatfish", "Wheatfish"), NF("darter", "Darter"), NF("sunset_minnow", "Sunset Minnow"), NF("root_flounder", "Root Flounder"), NF("greenfin_loach", "Greenfin Loach"), NF("red_strongfish", "Red Strongfish"), NF("green_strongfish", "Green Strongfish"), NF("boomerang_fish", "Boomerang Fish"), NF("seahorse", "Seahorse"), NF("spined_stickleback", "Spined Stickleback"), NF("moon_strongfish", "Moon Strongfish"), NF("boulder_bass", "Boulder Bass"), NF("grass_snapper", "Grass Snapper"), NF("crystal_wheatfish", "Crystalized Wheatfish", nF), NF("moonstone_pupfish", "Moonstone Pupfish", nF), NF("reedglass_minnow", "Reedglass Minnow"), NF("mangrove_herring", "Mangrove Herring"), NF("mudline_perch", "Mudline Perch"), NF("coastal_mullet", "Coastal Mullet"), NF("reef_sardine", "Reef Sardine"), NF("root_perch", "Root Perch"), NF("driftwood_catfish", "Driftwood Catfish"), NF("aether_minnow", "Aether Minnow"), NF("needlefish", "Tri-Pointed Needlefish"), NF("threadfin_bream", "Threadfin Bream"), NF("mudbelly_tilapia", "Mudbelly Tilapia"), NF("rotslab_eel", "Rotslab Eel"), NF("polarflash_electron", "Polarflash Electron"), NF("mireback_carp", "Mireback Carp"), NF("blackwater_bream", "Blackwater Bream"), NF("stone_grouper", "Stone Grouper"), NF("shadeback_ray", "Shadeback Ray"), NF("glacial_silverfish", "Glacial Silverfish"), NF("hatchetfish", "Hatchetfish"), NF("moonlit_boomerang", "Moonlit Boomerang Fish"), NF("murkborne_ray", "Murkborne Ray"), NF("bamboo_catfish", "Bamboo Catfish"), NF("mossback_arapaima", "Mossback Arapaima"), NF("murk_stingray", "Murk Stingray"), NF("channel_sawfish", "Channel Sawfish"), NF("boned_sturgeon", "Boned Sturgeon"), NF("oarfish", "Oarfish"), NF("snakehead", "Snakehead", nF), NF("eldertide_leviathan", "Eldertide Leviathan", nF), NF("pithead", "Pithead"), NF("electric_eel", "Electric Eel"), NF("shadow_darter", "Shadow Darter"), NF("abyss_carp", "Abyss Carp"), NF("nomai_moray", "Nomai Moray"), NF("silver_dragonfish", "Silver Dragonfish"), NF("giant_moray", "Giant Moray"), NF("coelacanth", "Coelacanth", nF), NF("frost_herring", "Frost Herring"), NF("permafrost_halibut", "Permafrost Halibut"), NF("glacial_lanternfish", "Glacial Lanternfish"), NF("frozen_grenadier", "Frozen Grenadier"), NF("blackfin_icefish", "Blackfin Icefish"), NF("moonfish", "Moonfish"), NF("alpha_strongfish", "Alpha Moon Strongfish"), NF("deep_lanternfish", "Deepwater Lanternfish", nF), NF("pearlescent_moonfish", "Pearlescent Moonfish", nF), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: tF
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: gF
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: gF
      }],
      AF = (new Map(dF.map((UU => [UU.id, UU]))), new Map),
      oF = new Map;
    for (const rn of dF) {
      for (const [UU, uU] of Object.entries(null !== (WF = rn.blocks) && void 0 !== WF ? WF : {})) {
        var WF;
        AF.set(UU, {
          collection: rn,
          amount: uU
        })
      }
      for (const UU of null !== (KF = rn.drops) && void 0 !== KF ? KF : []) {
        var KF;
        oF.set(UU, rn)
      }
    }

    function xF(UU, uU) {
      let FU = 0;
      for (; FU < UU.tiers.length && uU >= UU.tiers[FU].amount;) FU++;
      return FU
    }
    const LF = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function eF(UU) {
      return LF[UU - 1]
    }
    const bF = "skyblockCollectionsView";
    class qF extends dU {
      constructor(UU, uU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          tU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => UU;
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = uU, this.locale = FU, this.itemName = tU, this.counts = null, this.category = "mining", this.selected = dF[0].id, this.snapshot = {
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
      setTranslator(UU, uU, FU) {
        this.translate = UU, this.locale = uU, this.itemName = FU, this.emit()
      }
      ro(UU) {
        if (!this.Rx)
          if ("collOpen" !== UU.kind) {
            (UU.collFull || null === this.counts) && (this.counts = new Map);
            for (const [uU, FU] of UU.collCounts) this.counts.set(uU, FU);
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
        const uU = this.inCategory(this.category).map((UU => this.collectionView(UU))),
          FU = dF.reduce(((UU, uU) => UU + this.tierOf(uU)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: Vu.map((UU => this.categoryView(UU))),
          collections: uU,
          detail: null !== (UU = uU.find((UU => UU.selected))) && void 0 !== UU ? UU : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(FU)
          })
        }
      }
      categoryView(UU) {
        const uU = this.inCategory(UU),
          FU = uU.reduce(((UU, uU) => UU + this.tierOf(uU)), 0),
          tU = uU.reduce(((UU, uU) => UU + uU.tiers.length), 0);
        return {
          id: UU,
          label: this.translate(`skyblockGame:${UU}`),
          icon: bu[UU],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(FU),
            target: this.number(tU)
          }),
          selected: UU === this.category
        }
      }
      collectionView(UU) {
        var uU, FU;
        const tU = null !== (uU = this.counts.get(UU.id)) && void 0 !== uU ? uU : 0,
          aU = xF(UU, tU),
          gU = null !== (FU = UU.tiers[aU]) && void 0 !== FU ? FU : null,
          pU = 0 === aU ? 0 : UU.tiers[aU - 1].amount;
        return {
          id: UU.id,
          name: this.itemName(UU.item),
          icon: UU.item,
          selected: UU.id === this.selected,
          locked: 0 === tU,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(tU)
          }),
          tier: 0 === aU ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(aU),
          percent: null === gU ? 100 : Math.min(100, (tU - pU) / (gU.amount - pU) * 100),
          progress: null === gU ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(tU),
            target: this.number(gU.amount)
          }),
          nextReward: null === gU ? null : this.reward(UU, gU.coins, gU.xp)
        }
      }
      reward(UU, uU, FU) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(uU),
          xp: this.number(FU),
          skill: this.translate(`skyblockGame:${UU.category}`)
        })
      }
      tierLabel(UU) {
        return this.translate("skyblockGame:collectionTier", {
          tier: eF(UU)
        })
      }
      tierOf(UU) {
        var uU;
        return xF(UU, null !== (uU = this.counts.get(UU.id)) && void 0 !== uU ? uU : 0)
      }
      inCategory(UU) {
        return dF.filter((uU => uU.category === UU))
      }
      number(UU) {
        return UU.toLocaleString(this.locale)
      }
    }
    const CF = "skyblockPortalTransitView",
      vF = "skyblockPortalArrival";
    class iF {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.ao = UU, this.storage = uU, this.now = FU, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      ro(UU) {
        const uU = {
          zoneNameKey: UU.transitZoneNameKey,
          variation: UU.transitZoneVariation,
          colour: UU.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(vF, uU), this.show("departure", uU.zoneNameKey, uU.colour, UU.transitDurationMs, UU.transitDurationMs + 1500, (() => {
          this.storage.removeItem(vF)
        }))
      }
      resumeArrival(UU) {
        const uU = this.storage.getItem(vF);
        this.storage.removeItem(vF), null === uU || uU.variation !== UU || this.now() - uU.departedAt > 3e4 || this.show("arrival", uU.zoneNameKey, uU.colour, 3200, 2e4)
      }
      finishArrival(UU) {
        var uU;
        "arrival" === (null === (uU = this.view) || void 0 === uU ? void 0 : uU.phase) && this.view.token === UU && (this.clearTimer(), this.view = null, this.ao(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(UU, uU, FU, tU, aU, gU) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: UU,
          zoneNameKey: uU,
          colour: FU,
          durationMs: tU
        }, this.ao(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.ao(null), null === gU || void 0 === gU || gU()
        }), aU)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const sF = "skyblockDailyRewardView",
      GF = "skyblockDailyRewardCoin";
    class PF {
      constructor(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          NU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.ao = UU, this.isBusy = uU, this.holdQuestPopups = FU, this.onHeldCoinsChanged = tU, this.onCoinLanded = aU, this.onStarted = gU, this.onFinished = pU, this.onItemLanded = nU, this.now = NU, this.ld = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var UU, uU;
        return null !== (UU = null === (uU = this.playing) || void 0 === uU ? void 0 : uU.view) && void 0 !== UU ? UU : null
      }
      getHeldCoins() {
        var UU, uU;
        let FU = 0;
        for (const tU of this.ld) FU += tU.coins;
        return FU - (null !== (UU = null === (uU = this.playing) || void 0 === uU ? void 0 : uU.released) && void 0 !== UU ? UU : 0)
      }
      ro(UU) {
        "dailyRewardClaimed" !== UU.kind ? (this.queue.push(UU), this.Bo()) : this.ld.push({
          coins: UU.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Bo() {
        const UU = this.now();
        if (null === this.playing) return this.releaseUnshown(UU), void this.startNext(UU);
        const uU = this.playing,
          FU = UU - uU.startedAt,
          tU = uU.view.flyingCoins,
          aU = function(UU, uU) {
            let FU = 0;
            for (; FU < uU && EF(FU, uU) <= UU;) FU++;
            return FU
          }(FU, tU);
        if (aU !== uU.landed) {
          for (let UU = aU - uU.landed > 2 ? aU - 1 : uU.landed; UU < aU; UU++) this.onCoinLanded(UU, tU);
          uU.landed = aU, uU.released = Math.round(uU.view.coins * aU / tU), this.onHeldCoinsChanged()
        }
        for (; uU.itemsLanded < uU.view.items.length && 2e3 + 160 * uU.itemsLanded + 630 <= FU;) this.onItemLanded(uU.itemsLanded), uU.itemsLanded++;
        FU >= uU.view.durationMs && (this.finish(), this.startNext(UU))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.ld = [], this.ao(null)
      }
      startNext(UU) {
        if (0 === this.queue.length || this.isBusy()) return;
        const uU = this.queue.shift();
        this.token++;
        const FU = {
          token: this.token,
          day: uU.dailyRewardDay,
          coins: uU.dailyRewardCoins,
          items: uU.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: uU.dailyRewardDay === EU ? 24 : 14
        };
        this.playing = {
          view: FU,
          startedAt: UU,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.ao(FU), this.onStarted(FU)
      }
      finish() {
        this.ld.shift(), this.playing = null, this.holdQuestPopups(!1), this.ao(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(UU) {
        if (this.queue.length > 0 || 0 === this.ld.length) return;
        const uU = this.ld.length;
        this.ld = this.ld.filter((uU => UU - uU.receivedAt < 6e4)), this.ld.length !== uU && this.onHeldCoinsChanged()
      }
    }

    function hF(UU, uU) {
      return 450 + 715 * UU / (uU - 1)
    }

    function EF(UU, uU) {
      return hF(UU, uU) + 650
    }
    const yF = "skyblockMailboxView";
    class cF {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.ao = UU, this.isBusy = uU, this.onStarted = FU, this.now = tU, this.waiting = [], this.playing = null, this.token = 0, this.itemName = UU => UU
      }
      getSnapshot() {
        var UU, uU;
        return null !== (UU = null === (uU = this.playing) || void 0 === uU ? void 0 : uU.view) && void 0 !== UU ? UU : null
      }
      setItemName(UU) {
        this.itemName = UU
      }
      ro(UU) {
        this.waiting.push(...UU.mailLetters), this.Bo()
      }
      Bo() {
        const UU = this.now();
        null !== this.playing && UU - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.ao(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(UU)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.ao(null)
      }
      start(UU) {
        const uU = this.waiting.slice(0, 3);
        this.token++;
        const FU = {
          token: this.token,
          letters: uU.map((UU => this.toView(UU))),
          more: this.waiting.length - uU.length,
          durationMs: 4500 + 700 * uU.length
        };
        this.waiting = [], this.playing = {
          view: FU,
          startedAt: UU
        }, this.ao(FU), this.onStarted(FU)
      }
      toView(UU) {
        return {
          coins: UU.mailCoins,
          items: UU.mailItems.map((UU => {
            var uU;
            return {
              itemName: UU.mailItemName,
              amount: UU.mailItemAmount,
              label: null !== (uU = UU.mailItemLabel) && void 0 !== uU ? uU : this.itemName(UU.mailItemName)
            }
          })),
          reasonKey: UU.mailReasonKey,
          reasonParams: UU.mailReasonParams
        }
      }
    }
    const zF = "skyblockQuestGraphView",
      JF = "skyblockDevQuestJump";

    function SF(UU) {
      if (0 === UU.length) return "";
      const uU = [`M ${UU[0].x} ${UU[0].y}`];
      for (let tU = 1; tU < UU.length - 1; tU++) {
        const FU = UU[tU + 1];
        uU.push(`Q ${UU[tU].x} ${UU[tU].y} ${(UU[tU].x+FU.x)/2} ${(UU[tU].y+FU.y)/2}`)
      }
      const FU = UU[UU.length - 1];
      return uU.push(`L ${FU.x} ${FU.y}`), uU.join(" ")
    }

    function ZF(UU, uU) {
      return UU < uU ? `${UU}|${uU}` : `${uU}|${UU}`
    }
    class jF extends dU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(UU, FU, tU), this.translate = uU, this.requestJump = aU, this.requestArrive = gU, this.storage = pU, this.now = nU, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      ro(UU) {
        if (!this.Rx)
          if ("graph" !== UU.kind) {
            if ("jumping" === UU.kind) {
              const uU = {
                questId: UU.graphQuestId,
                variation: UU.graphVariation,
                completes: UU.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(JF, uU)
            }
          } else {
            const uU = ++this.graphCount;
            FU.e(139).then((() => FU(8111))).then((FU => {
              let {
                default: tU
              } = FU;
              this.Rx || uU !== this.graphCount || (this.layout = function(UU, uU, FU) {
                var tU, aU;
                const gU = new UU.graphlib.Graph;
                gU.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), gU.setDefaultEdgeLabel((() => ({})));
                const pU = new Set;
                for (const AU of uU) pU.add(AU.graphQuestId), gU.setNode(AU.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const nU = FU.filter((UU => pU.has(UU.graphFromId) && pU.has(UU.graphToId) && UU.graphFromId !== UU.graphToId)),
                  NU = new Map;
                for (const AU of [...nU].sort(((UU, uU) => Number("awaits" === UU.graphEdgeKind) - Number("awaits" === uU.graphEdgeKind)))) {
                  const UU = ZF(AU.graphFromId, AU.graphToId);
                  NU.has(UU) || (NU.set(UU, AU), gU.setEdge(AU.graphFromId, AU.graphToId))
                }
                UU.layout(gU);
                const dU = gU.graph();
                return {
                  width: Math.ceil(null !== (tU = dU.width) && void 0 !== tU ? tU : 0),
                  height: Math.ceil(null !== (aU = dU.height) && void 0 !== aU ? aU : 0),
                  nodes: uU.map((UU => {
                    var uU, FU;
                    const tU = gU.node(UU.graphQuestId);
                    return {
                      node: UU,
                      left: (null !== (uU = tU.x) && void 0 !== uU ? uU : 0) - 95,
                      top: (null !== (FU = tU.y) && void 0 !== FU ? FU : 0) - 26
                    }
                  })),
                  edges: nU.map((UU => {
                    var uU;
                    const FU = NU.get(ZF(UU.graphFromId, UU.graphToId)),
                      tU = null !== (uU = gU.edge(FU.graphFromId, FU.graphToId).points) && void 0 !== uU ? uU : [];
                    return {
                      edge: UU,
                      key: `${UU.graphFromId}|${UU.graphToId}|${UU.graphEdgeKind}`,
                      path: SF(FU.graphFromId === UU.graphFromId ? tU : [...tU].reverse())
                    }
                  })),
                  plans: new Map(uU.map((UU => [UU.graphQuestId, new Set([UU.graphQuestId, ...UU.graphPlanIds])])))
                }
              }(tU, UU.graphNodes, UU.graphEdges), this.show())
            })).catch((UU => {
              console.error("The quest graph could not be laid out", UU)
            }))
          }
      }
      resumeJump(UU) {
        const uU = this.storage.getItem(JF);
        this.storage.removeItem(JF), null === uU || uU.variation !== UU || this.now() - uU.departedAt > 6e4 || this.requestArrive(uU.questId, uU.completes)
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
        var UU, uU;
        return null !== (UU = null === this.hoveredId || null === (uU = this.layout) || void 0 === uU ? void 0 : uU.plans.get(this.hoveredId)) && void 0 !== UU ? UU : new Set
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
        const uU = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: UU.width,
          height: UU.height,
          nodes: UU.nodes.map((UU => {
            let {
              node: FU,
              left: tU,
              top: aU
            } = UU;
            return {
              id: FU.graphQuestId,
              name: this.translate(FU.graphNameKey),
              detail: null === FU.graphGiverName ? FU.graphZoneId : `${FU.graphGiverName} \xb7 ${FU.graphZoneId}`,
              state: FU.graphState,
              left: tU,
              top: aU,
              inPlan: uU.has(FU.graphQuestId),
              hovered: FU.graphQuestId === this.hoveredId
            }
          })),
          edges: UU.edges.map((UU => {
            let {
              edge: FU,
              key: tU,
              path: aU
            } = UU;
            return {
              key: tU,
              kind: FU.graphEdgeKind,
              path: aU,
              inPlan: uU.has(FU.graphFromId) && uU.has(FU.graphToId)
            }
          })),
          planning: uU.size > 0
        }
      }
    }
    var QF = FU(40354);
    const rF = 250,
      IF = 2150,
      kF = -2.8,
      BF = 2.2,
      MF = -27,
      XF = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      RF = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      fF = Math.round(50 + 1e3 * (RF.delay + RF.period / 2)),
      lF = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      OF = Array.from({
        length: 26
      }, ((UU, uU) => {
        const FU = 2.39996 * uU,
          tU = .5 + .618034 * uU % 1 * .23,
          aU = uU % 3 !== 2;
        return {
          rune: aU ? lF[7 * uU % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(FU)*tU).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(FU)*tU).toFixed(3)})`,
            "--spin": 40 * (uU % 5 - 2) + "deg",
            "--size": (aU ? 1 + uU % 4 * .2 : .3 + uU % 2 * .15) + "rem",
            "--duration": `${(1.8+7*uU%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*uU%3).toFixed(2)}s`
          }
        }
      }));

    function TF(UU, uU) {
      return Array.from({
        length: 30 + 3 * UU + (uU ? 10 : 0)
      }, ((UU, uU) => {
        const FU = uU < 4,
          tU = FU ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          aU = FU ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          gU = FU ? 2.2 : .6 + Math.random(),
          pU = FU ? .3 : Math.random() < .5 ? .16 : .24,
          nU = FU ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": tU,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${aU.toFixed(2)}rem`,
          "--length": `${gU.toFixed(2)}rem`,
          "--width": `${pU}rem`,
          "--duration": `${Math.round(nU)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function HF(UU) {
      let {
        zeta: uU,
        period: FU
      } = UU;
      const tU = 2 * Math.PI / FU;
      return {
        w: tU,
        decay: uU * tU / Math.sqrt(1 - uU * uU)
      }
    }
    let mF = !1;

    function wF() {
      if (mF) return;
      mF = !0;
      const UU = document.createElement("style");
      UU.textContent = function() {
        const UU = HF(XF),
          uU = HF(RF),
          FU = uU => Math.exp(-UU.decay * uU) * Math.sin(UU.w * uU),
          tU = FU(Math.atan(UU.w / UU.decay) / UU.w),
          aU = .25,
          gU = 2.15,
          pU = Math.round(215),
          nU = [];
        for (let NU = 0; NU <= pU; NU++) {
          const UU = NU / pU * gU;
          let dU = Math.sin(Math.min(UU, aU) / aU * Math.PI / 2) ** 2,
            AU = 0,
            oU = 1,
            WU = 1 - .2 * dU,
            KU = 1;
          if (UU >= aU) {
            const pU = UU - aU,
              nU = Math.max(0, pU - .05);
            dU = Math.exp(-nU / .05), AU = FU(nU + XF.lead * (1 - Math.exp(-nU / XF.rush))) / tU;
            const NU = nU - RF.delay,
              xU = NU <= 0 ? 0 : 1 - Math.exp(-uU.decay * NU) * (Math.cos(uU.w * NU) + uU.decay / uU.w * Math.sin(uU.w * NU)),
              LU = Math.max(0, (UU - 1.77) / (gU - 1.77));
            oU = (1 + (RF.to - 1) * xU) * (1 + .08 * LU), WU = 1.1 + 1.5 * Math.exp(-pU / .07) + .3 * Math.exp(-(((1e3 * pU - fF) / 100) ** 2)) + .8 * LU, KU = 1 - LU ** 1.5
          }
          const xU = .15 * dU + kF * AU,
            LU = -.1 * dU + BF * AU,
            eU = 3 * dU + MF * AU;
          nU.push(`${(NU/pU*100).toFixed(3)}% { opacity: ${KU.toFixed(3)}; transform: translate(${xU.toFixed(3)}rem, ${LU.toFixed(3)}rem) rotate(${eU.toFixed(2)}deg) scale(${oU.toFixed(3)}); filter: brightness(${WU.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${nU.join(" ")} }`
      }(), document.head.append(UU)
    }
    const YF = "skyblockForgeView",
      VF = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class DF extends dU {
      constructor(UU, uU, FU, aU, gU) {
        super(UU, FU, aU), this.translate = uU, this.requestForge = gU, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (UU, uU) => {
          var FU, tU;
          null !== this.forging || (null !== (FU = this.owned[(0, QF.t)(uU, UU)]) && void 0 !== FU ? FU : 0) <= 0 || (this.selected[UU] = this.selected[UU] === uU ? null : uU, this.status = null, null === (tU = this.onPartSelected) || void 0 === tU || tU.call(this), this.emit())
        }, this.forge = UU => {
          var uU, FU;
          const aU = this.selectedParts();
          if (null === aU || this.awaitingReply || null !== this.forging || !this.open) return;
          const gU = (0, QF.r)(aU);
          if (null === gU || gU.coalCost > this.coal) return;
          const pU = this.preview(gU),
            nU = null !== (uU = null === (FU = this.onForgeStarted) || void 0 === FU ? void 0 : FU.call(this, pU.tier, pU.named, UU)) && void 0 !== uU ? uU : () => {};
          if (this.dropArrival(), UU) {
            const UU = {
              id: ++this.forgeId,
              preview: pU,
              timers: [],
              stopSounds: nU,
              landed: !1,
              reply: null
            };
            UU.timers.push(setTimeout((() => {
              UU.landed = !0, null !== UU.reply && (this.apply(UU.reply), UU.reply = null, this.emit())
            }), rF), setTimeout((() => {
              this.finishForge(UU)
            }), IF)), this.forging = UU
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tU.d), this.emit(), this.requestForge(aU)
        }, this.snapshot = this.buildSnapshot()
      }
      ro(UU) {
        var uU;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.forgeMessageKind) return this.dropForge(), this.apply(UU), this.status = null, this.show(), void(null === (uU = this.onOpened) || void 0 === uU || uU.call(this));
        const FU = this.forging;
        if (null !== FU && null !== UU.forgeRefusalKey) this.dropForge();
        else if (null !== FU && !FU.landed) return void(FU.reply = UU);
        this.apply(UU), this.emit()
      }
      apply(UU) {
        if (this.owned = UU.forgeOwnedParts, this.coal = UU.forgeCoalOwned, this.keepSelectionOwned("open" === UU.forgeMessageKind), null !== UU.forgeForgedSwordId) {
          var uU;
          const FU = (0, QF.r)(UU.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (uU = null === FU || void 0 === FU ? void 0 : FU.displayName) && void 0 !== uU ? uU : ""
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
        var uU;
        this.forging = null;
        const FU = this.selectedParts(),
          tU = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: UU.id,
          sameSword: null !== FU && (null === (uU = (0, QF.r)(FU)) || void 0 === uU ? void 0 : uU.displayName) === UU.preview.name,
          timer: tU
        }, this.emit()
      }
      dropForge() {
        const UU = this.forging;
        if (null !== UU) {
          this.forging = null;
          for (const uU of UU.timers) clearTimeout(uU);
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
        var UU, uU, FU;
        const tU = this.selectedParts(),
          aU = null === tU ? null : (0, QF.r)(tU),
          gU = null !== (UU = null === (uU = this.forging) || void 0 === uU ? void 0 : uU.preview) && void 0 !== UU ? UU : null === aU ? null : this.preview(aU);
        return {
          enabled: this.received,
          open: this.open,
          slots: QF.q.map((UU => ({
            kind: UU,
            label: this.translate(VF[UU]),
            parts: this.partsFor(UU)
          }))),
          coalOwned: this.coal,
          preview: gU,
          unformedSword: QF.m[null !== (FU = this.selected.Blade) && void 0 !== FU ? FU : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((UU => UU > 0)),
          canForge: null !== gU && !gU.coalShort && !this.awaitingReply && null === this.forging,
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
        const uU = [];
        for (const tU of QF.i) {
          var FU;
          const aU = (0, QF.t)(tU, UU),
            gU = null !== (FU = this.owned[aU]) && void 0 !== FU ? FU : 0;
          gU > 0 && uU.push({
            material: tU,
            itemName: aU,
            owned: gU,
            selected: this.selected[UU] === tU,
            placeholder: !1
          })
        }
        if (0 === uU.length) {
          const FU = QF.i[0];
          uU.push({
            material: FU,
            itemName: (0, QF.t)(FU, UU),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return uU
      }
      stats(UU) {
        const uU = [{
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
        return UU.reachBonus > 0 && uU.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${UU.reachBonus.toFixed(1)}`,
          better: !0
        }), UU.damageReduction > 0 && uU.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*UU.damageReduction)}%`,
          better: !0
        }), uU
      }
      selectedParts() {
        const {
          Blade: UU,
          Guard: uU,
          Handle: FU
        } = this.selected;
        return null === UU || null === uU || null === FU ? null : {
          blade: UU,
          guard: uU,
          handle: FU
        }
      }
      keepSelectionOwned(UU) {
        for (const FU of QF.q) {
          var uU;
          const tU = this.selected[FU];
          if (null !== tU && (null !== (uU = this.owned[(0, QF.t)(tU, FU)]) && void 0 !== uU ? uU : 0) > 0) continue;
          if (!UU) {
            this.selected[FU] = null;
            continue
          }
          const aU = [...QF.i].reverse().find((UU => {
            var uU;
            return (null !== (uU = this.owned[(0, QF.t)(UU, FU)]) && void 0 !== uU ? uU : 0) > 0
          }));
          this.selected[FU] = null !== aU && void 0 !== aU ? aU : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Ut = "skyblockSmugglerView",
      ut = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Ft extends dU {
      constructor(UU, uU, FU, aU, gU) {
        super(UU, FU, aU), this.translate = uU, this.requestBuy = gU, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = UU => UU, this.onBought = null, this.buy = UU => {
          const uU = this.deals[UU];
          void 0 !== uU && !this.awaitingReply && this.open && !this.soldOut.has(UU) && this.canAfford(uU) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tU.d), this.emit(), this.requestBuy(this.day, UU))
        }, this.snapshot = this.buildSnapshot()
      }
      ro(UU) {
        if (this.received = !0, this.day = UU.smugglerDay, this.deals = UU.smugglerDeals, this.rivets = UU.smugglerRivetsOwned, this.crests = UU.smugglerCrestsOwned, this.soldOut = new Set(UU.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + UU.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = UU.smugglerBoughtSlot, null !== UU.smugglerBoughtSlot) {
          var uU, FU;
          const tU = this.deals[UU.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === tU ? "" : this.dealName(tU),
              amount: String(null !== (uU = null === tU || void 0 === tU ? void 0 : tU.smugglerDealAmount) && void 0 !== uU ? uU : 0)
            }
          }, this.boughtCount++, null === (FU = this.onBought) || void 0 === FU || FU.call(this)
        } else null !== UU.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: UU.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(UU, uU, FU) {
        this.translate = UU, void 0 !== FU && (this.itemName = FU), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(UU) {
        if (null !== UU.smugglerDealUniqueName) return UU.smugglerDealUniqueName;
        const uU = ut[UU.smugglerDealItem];
        return void 0 === uU ? this.itemName(UU.smugglerDealItem) : this.translate(uU)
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
          deals: this.deals.map(((UU, uU) => ({
            slot: uU,
            itemName: UU.smugglerDealItem,
            displayName: this.dealName(UU),
            enchantmentTier: UU.smugglerDealEnchantmentTier,
            amount: UU.smugglerDealAmount,
            rivets: UU.smugglerDealRivets,
            crests: UU.smugglerDealCrests,
            soldOut: this.soldOut.has(uU),
            justBought: this.boughtSlot === uU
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
    const tt = "skyblockPassageView",
      gt = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function pt(UU, uU) {
      return UU(gt[uU])
    }

    function nt(UU, uU, FU, tU) {
      const aU = Math.ceil((FU - tU) / 864e5),
        gU = pt(UU, uU);
      return aU > 1 ? UU("skyblockGame:passageNextDays", {
        phase: gU,
        days: String(aU)
      }) : UU("skyblockGame:passageNextSoon", {
        phase: gU
      })
    }
    class Nt extends dU {
      constructor(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(UU, FU, tU), this.translate = uU, this.now = aU, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = UU => UU, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      ro(UU) {
        this.message = UU, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(UU, uU, FU) {
        this.translate = UU, void 0 !== FU && (this.itemName = FU), this.emit()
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
          phaseName: pt(this.translate, UU.passagePhase),
          visitors: UU.passageVisitors.map((UU => this.describe(UU))),
          resting: this.describe(UU.passageResting),
          nextPhase: UU.passageNextPhase,
          next: nt(this.translate, UU.passageNextPhase, UU.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const dt = "skyblockKeepersChairView";
    class At extends dU {
      constructor(UU, uU, FU, aU, gU) {
        let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(UU, FU, aU), this.translate = uU, this.requestAim = gU, this.now = pU, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = UU => UU, this.aim = UU => {
          !this.awaitingReply && this.open && this.atChair && UU !== this.favoured && (null === UU || this.islands.some((uU => uU.keepersChairIslandId === UU && uU.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tU.d), this.emit(), this.requestAim(UU))
        }, this.snapshot = this.buildSnapshot()
      }
      ro(UU) {
        var uU, FU;
        this.received = !0;
        const tU = this.favoured,
          aU = this.atChair;
        var gU;
        return this.islands = UU.keepersChairIslands, this.favoured = UU.keepersChairFavoured, this.passage = null !== (uU = UU.keepersChairPassage) && void 0 !== uU ? uU : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (FU = UU.keepersChairAtChair) || void 0 === FU || FU, "place" === UU.keepersChairMessageKind ? (!aU && this.atChair && "refused" === (null === (gU = this.status) || void 0 === gU ? void 0 : gU.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== UU.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: UU.keepersChairRefusalKey,
          island: null
        } : this.favoured !== tU && (this.status = null === this.favoured ? {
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
      setTranslator(UU, uU, FU) {
        this.translate = UU, void 0 !== FU && (this.itemName = FU), this.emit()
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
        const uU = this.islands.find((uU => uU.keepersChairIslandId === UU));
        return void 0 === uU ? UU : this.translate(uU.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const UU = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          uU = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((UU => {
            const uU = UU.keepersChairFeaturedFish;
            return {
              id: UU.keepersChairIslandId,
              name: this.translate(UU.keepersChairIslandNameKey),
              relit: UU.keepersChairIslandRelit,
              featuredFish: null === uU ? null : {
                itemName: uU,
                displayName: this.itemName(uU)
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
          almanac: null === uU ? null : {
            phase: uU.keepersChairPassagePhase,
            phaseName: pt(this.translate, uU.keepersChairPassagePhase),
            nextPhase: uU.keepersChairPassageNextPhase,
            next: nt(this.translate, uU.keepersChairPassageNextPhase, uU.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const ot = "skyblockReachLogView",
      Wt = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Kt = "Caught Fish",
      xt = [1, 2, 4];

    function Lt(UU, uU) {
      return UU.map((UU => ({
        ...UU,
        reachLogPageFish: UU.reachLogPageFish.map((UU => ({
          ...UU,
          reachLogFishFresh: uU(UU)
        })))
      })))
    }
    class et extends dU {
      constructor(UU, uU, FU, aU, gU) {
        super(UU, FU, aU), this.translate = uU, this.requestOpen = gU, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = UU => UU, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tU.d), this.emit(), this.requestOpen()))
        }, this.selectPage = UU => {
          this.pages.some((uU => uU.reachLogIslandId === UU)) && (this.selected = UU, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      ro(UU) {
        if (this.received = !0, "status" === UU.reachLogMessageKind) return !0 === UU.reachLogNews && this.markNews(), this.serverFresh = UU.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const uU = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== UU.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Lt(UU.reachLogPages, (UU => UU.reachLogFishFresh || this.heldFresh.has(UU.reachLogFishItem))), this.letGoShown = UU.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, uU) this.showPages();
          else {
            for (const UU of this.pages)
              for (const uU of UU.reachLogPageFish) uU.reachLogFishFresh && this.heldFresh.add(uU.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(UU, uU, FU) {
        this.translate = UU, this.pageViews = null, void 0 !== FU && (this.itemName = FU), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Lt(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var UU, uU, FU, tU;
        const aU = this.pages.find((UU => UU.reachLogPageFish.some((UU => UU.reachLogFishFresh))));
        if (void 0 !== aU) return aU.reachLogIslandId;
        if (null !== this.selected && this.pages.some((UU => UU.reachLogIslandId === this.selected))) return this.selected;
        return null !== (UU = null !== (uU = null === (FU = this.pages.filter((UU => UU.reachLogIslandAwake)).at(-1)) || void 0 === FU ? void 0 : FU.reachLogIslandId) && void 0 !== uU ? uU : null === (tU = this.pages[0]) || void 0 === tU ? void 0 : tU.reachLogIslandId) && void 0 !== UU ? UU : null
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
          var uU;
          return {
            id: UU.reachLogIslandId,
            name: this.translate(UU.reachLogIslandNameKey),
            awake: UU.reachLogIslandAwake,
            gold: UU.reachLogPageGold,
            caught: UU.reachLogPageFish.filter((UU => UU.reachLogFishCaught && !UU.reachLogFishVisitor)).length,
            total: UU.reachLogPageFish.filter((UU => !UU.reachLogFishVisitor)).length,
            fish: UU.reachLogPageFish.map((UU => {
              const uU = UU.reachLogFishBestKg;
              return {
                itemName: UU.reachLogFishItem,
                name: UU.reachLogFishCaught ? this.itemName(UU.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: UU.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / UU.reachLogFishChance))
                }),
                best: UU.reachLogFishCaught ? null === uU ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: uU.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: UU.reachLogFishMarks,
                ribbons: xt.map((uU => 0 !== (UU.reachLogFishRibbons & uU))),
                glimmer: 0 !== (8 & UU.reachLogFishRibbons),
                halo: 0 !== (32 & UU.reachLogFishRibbons),
                fresh: UU.reachLogFishFresh,
                visitor: UU.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (uU = UU.reachLogPageReturner) && void 0 !== uU ? uU : null)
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
    const bt = "skyblockLampLightView";
    class qt {
      constructor(UU, uU, FU) {
        this.ao = UU, this.translate = uU, this.requestCommand = FU, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Rx = !1, this.getSnapshot = () => this.snapshot, this.setRelease = UU => {
          UU ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = UU => {
          this.send("buy", UU)
        }, this.socket = UU => {
          this.send("socket", null !== UU && void 0 !== UU ? UU : jU)
        }, this.wearTint = UU => {
          this.send("tint", null !== UU && void 0 !== UU ? UU : jU)
        }, this.setSituation = UU => {
          this.situation = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ro(UU) {
        if (this.message = UU, null !== UU.lampLightShop && (this.shop = UU.lampLightShop), "open" === UU.lampLightKind && (this.refusalKey = null), "reply" === UU.lampLightKind) {
          var uU, FU;
          const gU = UU.lampLightReplyTag,
            pU = null !== gU && gU === (null === (uU = this.pendingOff) || void 0 === uU ? void 0 : uU.tag);
          var tU, aU;
          if (pU ? this.settleOff() : null !== gU && gU === (null === (FU = this.pending) || void 0 === FU ? void 0 : FU.tag) && this.settleReply(), this.refusalKey = UU.lampLightRefusalKey, null !== UU.lampLightBought && !pU) this.sparkle = {
            id: UU.lampLightBought,
            count: (null !== (tU = null === (aU = this.sparkle) || void 0 === aU ? void 0 : aU.count) && void 0 !== tU ? tU : 0) + 1
          }
        }
        UU.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === UU.lampLightKind && (this.lastGained = UU.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(UU) {
        UU !== this.atChair && (this.atChair = UU, UU && (this.refusalKey = null), this.emit())
      }
      setTranslator(UU, uU) {
        this.translate = UU, this.locale = null !== uU && void 0 !== uU ? uU : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Rx = !0
      }
      send(UU, uU) {
        var FU;
        null === this.pending && "ready" === (null === (FU = this.message) || void 0 === FU ? void 0 : FU.lampLightStatus) && this.atChair && (this.pending = this.request(UU, uU, (() => {
          this.pending = null
        })), this.emit())
      }
      request(UU, uU, FU) {
        const aU = ++this.lastTag,
          gU = setTimeout((() => {
            FU(), this.emit()
          }), tU.d);
        return this.requestCommand({
          lampLightVerb: UU,
          lampLightChoice: uU,
          lampLightCommandTag: aU
        }), {
          tag: aU,
          timeout: gU
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Rx || (this.snapshot = this.buildSnapshot(), this.ao(this.snapshot))
      }
      formatLight(UU) {
        return Math.floor(UU).toLocaleString(this.locale)
      }
      formatPercent(UU) {
        const uU = 100 * UU;
        return uU >= 10 ? Math.round(uU).toLocaleString(this.locale) : uU.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(UU, uU) {
        if ("bite" === UU) return this.translate("skyblockGame:lampLightBite", {
          seconds: (uU.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === UU) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(uU.lampLightRareChance)
        });
        if ("notice" === UU) return null === uU.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(uU.lampLightNoticeChance)
        });
        const FU = "meter" === UU ? uU.lampLightMeterCatches : uU.lampLightBloomCatches;
        return null === FU ? null : this.translate("meter" === UU ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(FU))
        })
      }
      oddsLines(UU, uU) {
        const FU = (UU, uU) => {
            var FU;
            return null !== (FU = {
              bite: uU.lampLightBiteMs,
              rare: uU.lampLightRareChance,
              meter: uU.lampLightMeterCatches,
              bloom: uU.lampLightBloomCatches,
              notice: uU.lampLightNoticeChance
            } [UU]) && void 0 !== FU ? FU : 0
          },
          tU = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          aU = [];
        for (const gU of ["bite", "rare", "meter", "bloom", "notice"]) {
          const pU = this.formatOdds(gU, UU),
            nU = this.formatOdds(gU, uU);
          if (null === pU || null === nU || "bite" !== gU && "rare" !== gU && pU === nU) continue;
          const NU = FU(gU, uU) - FU(gU, UU),
            dU = tU[gU] ? NU < 0 : NU > 0;
          aU.push({
            label: gU,
            before: pU,
            after: nU,
            tone: pU === nU ? "same" : dU ? "better" : "worse"
          })
        }
        return aU
      }
      charmView(UU, uU, FU) {
        const tU = UU.lampLightCharmId.charAt(0).toUpperCase() + UU.lampLightCharmId.slice(1),
          aU = "bloom" === this.situation;
        return {
          id: UU.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${tU}`),
          effect: this.translate(`skyblockGame:lampLightCharm${tU}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(UU.lampLightCharmCost)
          }),
          owned: UU.lampLightCharmOwned,
          affordable: FU >= UU.lampLightCharmCost,
          socketed: uU.lampLightSocketed === UU.lampLightCharmId,
          lines: this.oddsLines(aU ? uU.lampLightBareBloom : uU.lampLightBareOpen, aU ? UU.lampLightCharmBloom : UU.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var UU, uU, FU, tU;
        const aU = this.message,
          gU = "ready" === (null === aU || void 0 === aU ? void 0 : aU.lampLightStatus) ? this.shop : null,
          pU = null !== (UU = null === aU || void 0 === aU ? void 0 : aU.lampLightBalance) && void 0 !== UU ? UU : 0,
          nU = this.atChair,
          NU = "loading" === (null === aU || void 0 === aU ? void 0 : aU.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === aU || void 0 === aU ? void 0 : aU.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          dU = "ready" !== (null === aU || void 0 === aU ? void 0 : aU.lampLightStatus) || nU ? null !== (uU = this.refusalKey) && void 0 !== uU ? uU : NU : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== aU && "locked" !== aU.lampLightStatus,
          status: null !== (FU = null === aU || void 0 === aU ? void 0 : aU.lampLightStatus) && void 0 !== FU ? FU : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(pU)
          }),
          releasing: null !== (tU = null === aU || void 0 === aU ? void 0 : aU.lampLightReleasing) && void 0 !== tU && tU,
          gained: null === aU || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === aU || void 0 === aU ? void 0 : aU.lampLightStatus) && nU && null === this.pending,
          situation: this.situation,
          shop: null === gU ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: gU.lampLightOddsRod,
              island: this.translate(gU.lampLightIslandNameKey)
            }),
            heldRod: null !== gU.lampLightHeldRod,
            charms: gU.lampLightCharms.map((UU => this.charmView(UU, gU, pU))),
            tints: gU.lampLightTints.map((UU => {
              const uU = UU.lampLightTintId,
                [FU, tU, aU] = UU.lampLightTintColour;
              return {
                id: uU,
                name: this.translate(`skyblockGame:lampLightTint${uU.charAt(0).toUpperCase()}${uU.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(UU.lampLightTintCost)
                }),
                owned: UU.lampLightTintOwned,
                affordable: pU >= UU.lampLightTintCost,
                wearing: gU.lampLightTint === uU,
                colour: `rgb(${FU}, ${tU}, ${aU})`
              }
            })),
            wearingIslandColours: null === gU.lampLightTint
          },
          notice: null === dU ? null : this.translate(dU),
          sparkle: this.sparkle
        }
      }
    }
    const Ct = "skyblockMagmawardView";
    class vt {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ao = UU, this.now = uU, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = XU.map((() => 0)), this.wornAt = XU.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      ro(UU) {
        var uU, FU;
        const tU = XU.map(((uU, FU) => !0 === UU.magmawardPiecesWorn[FU]));
        if (!tU.includes(!0)) return this.snapshot = null, void this.ao(null);
        const aU = this.now(),
          gU = this.snapshot;
        null === gU && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const pU = UU.magmawardFuelCarried,
          nU = !tU.includes(!1);
        let NU = null !== (uU = null === gU || void 0 === gU ? void 0 : gU.pulse) && void 0 !== uU ? uU : null,
          dU = null !== (FU = null === gU || void 0 === gU ? void 0 : gU.flare) && void 0 !== FU ? FU : null;
        UU.magmawardFuelBurned ? (NU = "burn", dU = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = aU, this.flareAt = aU) : null !== gU && pU > gU.fuel && (NU = "gain", this.pulseToken++, this.pulseAt = aU), nU && null !== gU && !gU.fullSet && (dU = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = aU, this.setLitAt = aU);
        const AU = XU.map(((UU, uU) => (tU[uU] && null !== gU && !gU.pieces[uU].worn && (this.wornTokens[uU]++, this.wornAt[uU] = aU), {
          itemName: UU,
          worn: tU[uU],
          wornToken: this.wornTokens[uU],
          justWorn: tU[uU] && this.isPlaying(this.wornAt[uU], aU)
        })));
        this.snapshot = {
          pieces: AU,
          wornCount: tU.filter(Boolean).length,
          fullSet: nU,
          fuel: pU,
          fuelState: pU <= 0 ? "empty" : pU <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, aU) ? NU : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, aU) ? dU : null,
          flareToken: this.flareToken,
          setLit: nU && this.isPlaying(this.setLitAt, aU),
          setLitToken: this.setLitToken
        }, this.ao(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ao(null)
      }
      isPlaying(UU, uU) {
        return uU - UU < 1200
      }
    }
    const it = "skyblockGlowtideView";
    class st {
      constructor(UU) {
        this.ao = UU, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = UU => {
          this.arrow = UU, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      ro(UU) {
        this.bloom = UU.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.ao(null))
      }
      afterRender(UU, uU) {
        const FU = this.bloom;
        if (null === FU || null === UU) return;
        const tU = FU.glowtideBloomX - UU[0],
          aU = FU.glowtideBloomZ - UU[2],
          gU = Math.hypot(tU, aU),
          pU = this.snapshot,
          nU = null !== pU && void 0 !== pU && pU.inRange ? 1 : 0,
          NU = gU <= 12.5 + nU && UU[1] - FU.glowtideBloomY <= 10 + nU;
        !NU || null !== pU && void 0 !== pU && pU.inRange || this.inRangeToken++;
        const dU = {
          colour: FU.glowtideBloomColour,
          inRange: NU,
          distance: Math.round(gU),
          inRangeToken: this.inRangeToken
        };
        (null === pU || dU.colour !== pU.colour || dU.inRange !== pU.inRange || !NU && dU.distance !== pU.distance) && (this.snapshot = dU, this.ao(dU));
        const AU = WU.c.computeShortestRotation(uU, (0, WU.Fb)([tU, 0, aU]));
        null === this.arrow || Math.abs(AU - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${AU}rad)`, this.arrowTurn = AU)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.ao(null)
      }
    }
    const Gt = "skyblockGlowMeterView";
    class Pt {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ao = UU, this.now = uU, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      ro(UU) {
        const uU = this.now(),
          {
            glowMeterFill: FU,
            glowMeterCapacity: tU
          } = UU,
          aU = FU >= tU,
          gU = this.snapshot;
        null !== gU && (aU && !gU.full && (this.fullToken++, this.fullAt = uU), gU.full && !aU ? (this.burstToken++, this.burstAt = uU) : FU > gU.fill && (this.gainToken++, this.gainAt = uU)), this.snapshot = {
          fill: FU,
          capacity: tU,
          ratio: Math.min(1, Math.max(0, FU / tU)),
          full: aU,
          rares: UU.glowMeterRares,
          ready: aU && this.isPlaying(this.fullAt, uU),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, uU),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, uU),
          gainToken: this.gainToken
        }, this.ao(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ao(null)
      }
      isPlaying(UU, uU) {
        return uU - UU < 2e3
      }
    }
    const ht = "skyblockHushWaitView";
    class Et {
      constructor(UU) {
        this.ao = UU, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      ro(UU) {
        let {
          hushWaitMs: uU,
          hushWaitTotalMs: FU,
          hushWaitLines: tU
        } = UU;
        if (this.clearTimers(), this.token++, 0 === tU.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (uU <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: tU[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const aU = Math.max(null !== FU && void 0 !== FU ? FU : uU, uU),
          gU = aU - uU,
          pU = UU => aU * UU / tU.length,
          nU = UU => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: aU,
              elapsedMs: gU,
              line: tU[UU],
              lineIndex: UU
            })
          };
        let NU = 0;
        for (; NU + 1 < tU.length && pU(NU + 1) <= gU;) NU++;
        nU(NU);
        for (let dU = NU + 1; dU < tU.length; dU++) this.later(pU(dU) - gU, (() => {
          nU(dU)
        }));
        this.later(uU, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(UU) {
        this.snapshot = UU, this.ao(UU)
      }
      later(UU, uU) {
        this.timers.push(setTimeout(uU, UU))
      }
      clearTimers() {
        for (const UU of this.timers) clearTimeout(UU);
        this.timers = []
      }
    }
    const yt = "skyblockTideChartsView",
      ct = 36e5,
      zt = 864e5;

    function Jt(UU, uU, FU) {
      const [tU, aU, gU, pU] = UU.tideChartArea, nU = Math.floor(uU), NU = Math.floor(FU);
      return nU >= tU && nU <= gU && NU >= aU && NU <= pU
    }

    function St(UU, uU, FU) {
      const [tU, aU, gU, pU] = UU.tideChartWater;
      return function(UU, uU, FU, tU, aU, gU) {
        const pU = 4 - RU(Math.floor(aU) - (UU - FU), FU);
        return 5 * RU(Math.floor(gU) - (uU - tU), tU) + pU
      }(tU, aU, gU, pU, uU, FU)
    }

    function Zt(UU, uU, FU) {
      const tU = UU.tideCharts;
      for (let aU = 0; aU < tU.length; aU++)
        if (Jt(tU[aU], uU, FU)) return tU[aU];
      return null
    }

    function jt(UU, uU, FU) {
      const tU = Math.max(0, uU - FU);
      return tU > zt ? UU("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(tU / zt))
      }) : tU > ct ? UU("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(tU / ct))
      }) : UU("skyblockGame:tideChartsTurnSoon")
    }
    class Qt extends dU {
      constructor(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(UU, FU, tU), this.translate = uU, this.now = aU, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.hK = UU => {
          this.picked = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ro(UU) {
        const uU = this.message;
        if (null !== uU)
          for (const tU of UU.tideCharts) {
            var FU;
            const UU = uU.tideCharts.find((UU => UU.tideChartIsland === tU.tideChartIsland)),
              aU = tU.tideChartLit & ~(null !== (FU = null === UU || void 0 === UU ? void 0 : UU.tideChartLit) && void 0 !== FU ? FU : 0);
            void 0 !== UU && 0 !== aU && (this.pulse = {
              island: tU.tideChartIsland,
              cells: aU,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = UU, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(UU, uU) {
        var FU;
        const tU = null === this.message || Number.isNaN(UU) ? null : Zt(this.message, UU, uU),
          aU = null !== (FU = null === tU || void 0 === tU ? void 0 : tU.tideChartIsland) && void 0 !== FU ? FU : null,
          gU = null === tU ? -1 : function(UU, uU, FU) {
            const [tU, aU, gU, pU] = UU.tideChartWater;
            return function(UU, uU, FU, tU, aU, gU, pU) {
              return ((aU - UU) / (FU + pU)) ** 2 + ((gU - uU) / (tU + pU)) ** 2 <= 1
            }(tU, aU, gU, pU, uU, FU, 2) ? St(UU, uU, FU) : -1
          }(tU, UU, uU);
        return (aU !== this.hereIsland || gU !== this.hereCell) && (this.hereIsland = aU, this.hereCell = gU, null !== aU && (this.lastIsland = aU), !0)
      }
      afterRender(UU) {
        if (null === this.message) return;
        this.lastX = null === UU ? Number.NaN : UU[0], this.lastZ = null === UU ? Number.NaN : UU[2];
        const uU = this.locate(this.lastX, this.lastZ),
          FU = this.expirePulses();
        (uU || FU || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const UU = this.now();
        return !(!this.open || UU - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = UU, jt(this.translate, this.message.tideChartTurnsInMs, UU - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(UU, uU) {
        const FU = null === this.message ? null : Zt(this.message, UU, uU);
        if (null === FU) return;
        const tU = St(FU, UU, uU);
        0 === (FU.tideChartPreBlank & 1 << tU) && (this.cast = {
          island: FU.tideChartIsland,
          cell: tU,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const UU = this.now();
        let uU = !1;
        return 0 !== this.pulse.cells && UU - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, uU = !0), null !== this.cast && UU - this.cast.atMs >= 1500 && (this.cast = null, uU = !0), uU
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
      findChart(UU, uU) {
        var FU;
        return null !== (FU = UU.tideCharts.find((UU => UU.tideChartIsland === uU))) && void 0 !== FU ? FU : null
      }
      describe(UU) {
        var uU, FU, tU;
        const aU = UU.tideChartIsland,
          gU = [];
        for (let KU = 0; KU < 25; KU++) {
          const uU = 1 << KU;
          0 !== (UU.tideChartLit & uU) ? gU.push("lit") : 0 !== (UU.tideChartClear & uU) ? gU.push("clear") : 0 !== (UU.tideChartPreBlank & uU) ? gU.push("shore") : gU.push("water")
        }
        const pU = function(UU) {
            let uU = 0;
            for (let FU = UU >>> 0; 0 !== FU; FU &= FU - 1) uU++;
            return uU
          }(UU.tideChartLit),
          nU = UU.tideChartInkCount,
          NU = this.translate(UU.tideChartIslandNameKey),
          dU = this.translate("skyblockGame:tideChartsLit", {
            lit: String(pU),
            ink: String(nU)
          }),
          AU = null === UU.tideChartPictureNameKey ? null : this.translate(UU.tideChartPictureNameKey),
          oU = this.hereIsland === aU && -1 !== this.hereCell ? this.hereCell : null,
          WU = [`${NU}: ${dU}.`];
        if (null !== AU && WU.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: AU
          })), null !== oU) {
          const UU = Math.floor(oU / 5) + 1,
            uU = oU % 5 + 1;
          WU.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(UU),
            column: String(uU)
          }))
        }
        return {
          island: aU,
          islandName: NU,
          cells: gU,
          hereCell: oU,
          lit: pU,
          ink: nU,
          litText: dU,
          pictureName: AU,
          gridLabel: WU.join(" "),
          pulseCells: this.pulse.island === aU ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (uU = this.cast) || void 0 === uU ? void 0 : uU.island) === aU ? this.cast.cell : null,
          castToken: null !== (FU = null === (tU = this.cast) || void 0 === tU ? void 0 : tU.token) && void 0 !== FU ? FU : 0
        }
      }
      buildSnapshot() {
        var UU, uU, FU;
        const tU = this.message;
        if (null === tU || 0 === tU.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const aU = this.findChart(tU, this.hereIsland),
          gU = null !== (UU = null !== (uU = null !== (FU = this.findChart(tU, this.open ? this.picked : null)) && void 0 !== FU ? FU : aU) && void 0 !== uU ? uU : this.findChart(tU, this.lastIsland)) && void 0 !== UU ? UU : tU.tideCharts[0],
          pU = null === aU ? null : this.describe(aU);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: pU,
          card: gU === aU ? pU : this.describe(gU),
          turnsText: jt(this.translate, tU.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(tU.tideChartBookCount)
          }),
          tabs: tU.tideCharts.map((UU => ({
            island: UU.tideChartIsland,
            name: this.translate(UU.tideChartIslandNameKey),
            selected: UU.tideChartIsland === gU.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const rt = "skyblockRegularsView",
      It = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      kt = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Bt(UU, uU) {
      return "given" === UU ? uU.given : "owed" === UU ? uU.owed : uU.goal
    }
    class Mt extends dU {
      constructor(UU, uU, FU, tU) {
        super(UU, FU, tU), this.translate = uU, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = UU => UU, this.openIsland = UU => {
          this.selected = UU, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = UU => {
          this.selected = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ro(UU) {
        this.message = UU, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const UU = this.openedFromReachLog;
        return this.openedFromReachLog = !1, UU
      }
      setTranslator(UU, uU, FU) {
        this.translate = UU, void 0 !== FU && (this.itemName = FU), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(UU, uU, FU) {
        return {
          text: this.translate(Bt(UU, uU), FU),
          given: "given" === UU
        }
      }
      describeRegular(UU, uU) {
        const FU = this.translate,
          tU = null !== UU.regularKg,
          aU = UU.regularMeetings,
          gU = tU ? 0 === aU ? FU("skyblockGame:regularsNotMet") : 1 === aU ? FU("skyblockGame:regularsMeetingsOne") : FU("skyblockGame:regularsMeetings", {
            count: aU
          }) : "";
        return {
          id: UU.regularId,
          name: FU(UU.regularNameKey),
          line: FU(UU.regularLineKey),
          itemName: UU.regularFishItem,
          fishName: this.itemName(UU.regularFishItem),
          tagged: tU,
          size: null === UU.regularKg ? FU("skyblockGame:regularsNotTagged") : FU("skyblockGame:regularsSize", {
            kg: UU.regularKg.toFixed(1)
          }),
          meetings: gU,
          chance: FU("skyblockGame:regularsChance", {
            count: UU.regularOneInCasts
          }),
          resting: UU.regularRestingToday,
          gifts: [{
            text: FU("skyblockGame:regularsGiftFlare"),
            given: aU >= 3
          }, this.describeGift(UU.regularTintGift, It, {
            tint: FU(UU.regularTintNameKey)
          })],
          history: [...UU.regularHistory].reverse().map((UU => {
            const tU = UU.regularMeetingKg.toFixed(1),
              aU = uU - UU.regularMeetingDay;
            return aU <= 0 ? FU("skyblockGame:regularsToday", {
              kg: tU
            }) : FU("skyblockGame:regularsDaysAgo", {
              days: aU,
              kg: tU
            })
          }))
        }
      }
      describeIsland(UU, uU) {
        return {
          id: UU.regularsIslandId,
          name: this.translate(UU.regularsIslandNameKey),
          charm: this.describeGift(UU.regularsCharmGift, kt, {
            charm: this.translate(UU.regularsCharmNameKey)
          }),
          regulars: UU.regularsList.map((UU => this.describeRegular(UU, uU)))
        }
      }
      buildSnapshot() {
        var UU, uU, FU, tU;
        const aU = this.message;
        if (null === aU) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const gU = aU.regularsIslands.map((UU => this.describeIsland(UU, aU.regularsToday))),
          pU = null !== (UU = null !== (uU = null === (FU = gU.find((UU => UU.id === this.selected))) || void 0 === FU ? void 0 : FU.id) && void 0 !== uU ? uU : null === (tU = gU[0]) || void 0 === tU ? void 0 : tU.id) && void 0 !== UU ? UU : "";
        return {
          enabled: !0,
          open: this.open,
          selected: pU,
          islands: gU
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Xt = "skyblockHiddenWatersView";
    class Rt {
      constructor(UU) {
        this.ao = UU, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      ro(UU) {
        this.snapshot = function(UU) {
          const [uU, FU] = UU.hiddenWatersMapSize, tU = (UU, tU) => ({
            left: 1 - UU / uU,
            top: tU / FU
          }), aU = new Map;
          for (const [pU, nU] of UU.hiddenWatersGlimpses) {
            var gU;
            const UU = null !== (gU = aU.get(pU)) && void 0 !== gU ? gU : [];
            UU.push(nU), aU.set(pU, UU)
          }
          return {
            found: UU.hiddenWatersFound,
            total: UU.hiddenWatersTotal,
            aspect: FU / uU,
            pins: UU.hiddenWatersPins.map((UU => {
              let [uU, FU] = UU;
              return tU(uU, FU)
            })),
            islands: UU.hiddenWatersIslands.map((UU => {
              let [aU, gU, pU, nU] = UU;
              const {
                left: NU,
                top: dU
              } = tU(pU + 1, gU);
              return {
                left: NU,
                top: dU,
                width: (pU + 1 - aU) / uU,
                height: (nU + 1 - gU) / FU
              }
            })),
            glimpses: aU
          }
        }(UU), this.ao(this.snapshot)
      }
    }
    const ft = "skyblockDialogueView";
    class lt extends dU {
      constructor(UU, uU, FU, tU, aU) {
        super(UU, FU, tU), this.translate = uU, this.requestDialogue = aU, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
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
      ro(UU) {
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
        const uU = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...uU,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const FU = this.selection;
        if ("quest" === FU.kind) {
          const UU = this.scripts.find((UU => UU.dialogueQuestId === FU.questId));
          return {
            ...uU,
            characters: [],
            questFocus: FU.questId,
            conversations: UU ? [this.conversation(UU)] : []
          }
        }
        const tU = [];
        for (let gU = this.scripts.length - 1; gU >= 0; gU--) {
          const UU = this.scripts[gU].dialogueLines;
          for (let uU = UU.length - 1; uU >= 0; uU--) tU.includes(UU[uU].dialogueSpeakerId) || tU.push(UU[uU].dialogueSpeakerId)
        }
        const aU = null !== FU.npcId && tU.includes(FU.npcId) ? FU.npcId : null !== (UU = tU[0]) && void 0 !== UU ? UU : null;
        return {
          ...uU,
          characters: tU.map((UU => {
            var uU, FU;
            return {
              id: UU,
              styling: null !== (uU = null === (FU = this.speakers.get(UU)) || void 0 === FU ? void 0 : FU.dialogueSpeakerStyling) && void 0 !== uU ? uU : UU,
              selected: UU === aU
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((UU => UU.dialogueLines.some((UU => UU.dialogueSpeakerId === aU)))).map((UU => this.conversation(UU))).reverse()
        }
      }
      conversation(UU) {
        let uU = null;
        return {
          questId: UU.dialogueQuestId,
          questName: this.translate(UU.dialogueQuestNameKey),
          completed: UU.dialogueQuestCompleted,
          lines: UU.dialogueLines.map(((UU, FU) => {
            var tU;
            const aU = UU.dialogueSpeakerId === uU || null === (tU = this.speakers.get(UU.dialogueSpeakerId)) || void 0 === tU ? void 0 : tU.dialogueSpeakerStyling;
            return uU = UU.dialogueSpeakerId, {
              key: FU,
              display: {
                line: {
                  translationKey: UU.dialogueLineKey,
                  params: this.params(UU.dialogueLineParams)
                },
                speakerName: aU,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(UU) {
        if (void 0 !== UU) return Object.fromEntries(Object.entries(UU).map((UU => {
          let [uU, FU] = UU;
          return [uU, "string" === typeof FU ? FU : this.translate(FU.translationKey)]
        })))
      }
    }
    var Ot = FU(703),
      Tt = FU(1518),
      Ht = FU(101);
    const mt = "skyblockAutographsView";

    function wt(UU) {
      const uU = Ot.k[UU];
      return {
        label: uU.chatTag.map((UU => UU.str)).join(""),
        icon: uU.icon,
        colour: uU.mainRGB
      }
    }
    class Yt extends dU {
      constructor(UU) {
        let uU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = uU, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      ro(UU) {
        this.signatures = UU.autographSignatures, UU.autographOpen ? this.show() : this.emit()
      }
      setTranslator(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = uU, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var UU;
        const uU = null !== (UU = this.signatures) && void 0 !== UU ? UU : [],
          FU = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          tU = [...uU].sort(((UU, uU) => Number(null !== uU.autographRank) - Number(null !== UU.autographRank) || uU.autographSignedAtMs - UU.autographSignedAtMs)).map((UU => ({
            key: `${UU.autographSignedAtMs}|${UU.autographSignerName}`,
            name: (0, Tt.b)(UU.autographSignerName, !Ht.featureFlags.canSeeRealPlayerNames),
            rank: null === UU.autographRank ? null : wt(UU.autographRank),
            signedOn: FU.format(UU.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: tU,
          total: tU.length,
          rankTotal: tU.filter((UU => null !== UU.rank)).length
        }
      }
    }
    const Vt = "skyblockHudView",
      Dt = () => {},
      Ua = {
        getItem: () => null,
        setItem: Dt,
        removeItem: Dt
      };
    class ua {
      constructor(UU) {
        let {
          translate: uU,
          translateWithIcons: FU,
          setMenuOpen: tU = Dt,
          dismissMenu: aU = () => {
            tU(!1)
          },
          publishSkills: gU = Dt,
          publishQuests: pU = Dt,
          publishQuestNotification: nU = Dt,
          publishDungeons: NU = Dt,
          publishCollections: dU = Dt,
          publishMap: AU = Dt,
          publishHud: WU = Dt,
          publishPortalTransit: KU = Dt,
          publishDailyReward: xU = Dt,
          publishMailbox: LU = Dt,
          publishQuestGraph: eU = Dt,
          publishForge: bU = Dt,
          publishSmuggler: qU = Dt,
          publishKeepersChair: CU = Dt,
          publishReachLog: vU = Dt,
          publishLampLight: iU = Dt,
          publishMagmaward: GU = Dt,
          publishGlowtide: PU = Dt,
          publishGlowMeter: hU = Dt,
          publishHushWait: EU = Dt,
          publishPassage: yU = Dt,
          publishTideCharts: cU = Dt,
          publishRegulars: zU = Dt,
          publishHiddenWaters: JU = Dt,
          publishDialogue: SU = Dt,
          publishAutographs: ZU = Dt,
          isLoadingScreenUp: jU = () => !1,
          onDailyRewardCoinLanded: QU = Dt,
          onDailyRewardStarted: rU = Dt,
          onDailyRewardFinished: IU = Dt,
          onDailyRewardItemLanded: kU = Dt,
          onMailboxStarted: BU = Dt,
          journeyStorage: MU = Ua,
          requestTracking: XU = Dt,
          requestTravel: RU = Dt,
          requestDungeonEnter: fU = Dt,
          requestQuestJump: lU = Dt,
          requestQuestArrive: OU = Dt,
          requestForge: TU = Dt,
          requestSmuggle: HU = Dt,
          requestKeepersChairAim: mU = Dt,
          requestReachLogOpen: wU = Dt,
          requestLampLight: YU = Dt,
          requestDialogue: VU = Dt
        } = UU;
        this.navigation = void 0, this.map = void 0, this.compass = new sU, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = UU => UU, this.close = () => {
          for (const UU of this.panels) UU.close()
        }, this.setMenuOpen = tU, this.publishHud = WU, this.portalTransit = new iF(KU, MU), this.magmaward = new vt(GU), this.glowtide = new st(PU), this.glowMeter = new Pt(hU), this.hushWait = new Et(EU), this.dailyReward = new PF(xU, (() => jU() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (UU => {
          this.quests.setNotificationsHeld(UU)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), QU, rU, IU, kU);
        const DU = UU => {
          this.panels.some((UU => UU.isOpen())) || (UU ? aU() : this.setMenuOpen(!1))
        };
        this.skills = new Ru(gU, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), uU, void 0, void 0, DU), this.quests = new Hu(pU, XU, uU, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, DU, nU), this.dungeons = new Yu(NU, uU, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, DU, fU), this.collections = new qF(dU, uU, (() => {
          this.beforePanelOpen(this.collections)
        }), DU), this.map = new oU(AU, RU, uU, (() => {
          this.beforePanelOpen(this.map)
        }), DU), this.questGraph = new jF(eU, uU, (() => {
          this.beforePanelOpen(this.questGraph)
        }), DU, lU, OU, MU), this.forge = new DF(bU, uU, (() => {
          this.beforePanelOpen(this.forge)
        }), DU, TU), this.smuggler = new Ft(qU, uU, (() => {
          this.beforePanelOpen(this.smuggler)
        }), DU, HU), this.lampLight = new qt(iU, uU, YU), this.keepersChair = new At(CU, uU, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (UU => {
          this.lampLight.onChairClosed(), DU(UU)
        }), mU), this.reachLog = new et(vU, uU, (() => {
          this.beforePanelOpen(this.reachLog)
        }), DU, wU), this.passage = new Nt(yU, uU, (() => {
          this.beforePanelOpen(this.passage)
        }), DU), this.tideCharts = new Qt(cU, uU, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), DU), this.regulars = new Mt(zU, uU, (() => {
          this.beforePanelOpen(this.regulars)
        }), (UU => {
          this.regulars.takeReturnToReachLog() && !UU && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), DU(UU)
        })), this.hiddenWaters = new Rt(JU), this.dialogue = new lt(SU, uU, (() => {
          this.beforePanelOpen(this.dialogue)
        }), DU, VU), this.autographs = new Yt(ZU, (() => {
          this.beforePanelOpen(this.autographs)
        }), DU), this.mailbox = new cF(LU, (() => jU() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), BU), this.quests.translateWithIcons = null !== FU && void 0 !== FU ? FU : null, this.skills.onLevelUp = UU => {
          this.quests.notify(UU)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Mu(this.map, this.quests, this.compass, uU)
      }
      getHudSnapshot() {
        const UU = this.hudSnapshot,
          uU = this.dailyReward.getHeldCoins();
        return null === UU || uU <= 0 || !("hudPurseCoins" in UU) ? UU : {
          ...UU,
          hudPurseCoins: Math.max(0, UU.hudPurseCoins - uU)
        }
      }
      receiveHud(UU) {
        this.hudSnapshot = UU, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(UU) {
        this.setMenuOpen(!0);
        const uU = UU === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = UU;
        for (const FU of this.panels) FU === UU || uU && FU === this.reachLog || FU.close();
        this.openingPanel = null
      }
      setTranslator(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uU => this.resolveItemName(uU, UU);
        this.quests.translateWithIcons = null !== FU && void 0 !== FU ? FU : null, this.navigation.setTranslator(UU, uU), this.lampLight.setTranslator(UU, uU), this.mailbox.setItemName(tU);
        for (const aU of this.panels) aU.setTranslator(UU, uU, tU)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const UU of this.panels) UU.dispose()
      }
    }
    var Fa = FU(1331),
      ta = FU.n(Fa),
      aa = FU(22),
      ga = FU(39947),
      pa = FU(5406),
      na = FU(2539),
      Na = FU(2363),
      da = FU(36794),
      Aa = FU(1424),
      oa = FU(1789),
      Wa = FU(1548);

    function Ka(UU) {
      let {
        controller: uU,
        minimap: FU,
        children: tU
      } = UU;
      const aU = (0, oa.h)(Vt, uU.getHudSnapshot()),
        [gU, pU] = (0, PU.useState)(uU.skills.getSnapshot().overallLevel);
      (0, oa.d)(Xu, (UU => {
        pU(UU.overallLevel)
      }));
      const nU = (0, PU.useRef)(null);
      (0, oa.d)(GF, (UU => {
        ! function(UU, uU) {
          if (null === UU || "function" !== typeof UU.animate) return;
          const FU = uU ? 1.35 : 1.15;
          UU.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${FU})`
          }, {
            transform: "scale(1)"
          }], {
            duration: uU ? 320 : 160,
            easing: "ease-out"
          }), UU.classList.toggle("Receiving", !uU), uU && (UU.classList.remove("Shine"), UU.offsetWidth, UU.classList.add("Shine"))
        }(nU.current, UU)
      }));
      const {
        t: NU
      } = (0, Aa.C)(), {
        isTouchScreen: dU
      } = (0, aa.m)(["isTouchScreen"]), [AU, oU] = (0, PU.useState)(null);
      return (0, pa.k)(AU, ".SkyblockRightHud"), null !== aU || FU ? (0, Wa.jsx)(ga.g, {
        placement: "topRight",
        children: (0, Wa.jsxs)("div", {
          className: ta()("SkyblockRightHud", {
            TouchScreen: dU
          }),
          children: [FU, null !== aU && (0, Wa.jsxs)("div", {
            ref: oU,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in aU ? (0, Wa.jsx)("div", {
              className: "SkyblockHudHelp",
              children: aU.hudHelpText
            }) : (0, Wa.jsxs)(Wa.Fragment, {
              children: [(0, Wa.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Wa.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Wa.jsx)("strong", {
                    style: {
                      color: WU.I.cyanUiText
                    },
                    children: NU(aU.hudZoneNameKey)
                  }), null !== gU && (0, Wa.jsx)("span", {
                    style: {
                      color: WU.I.goldUiText
                    },
                    children: NU("skyblockGame:level", {
                      level: (0, da.g)(gU)
                    })
                  })]
                }), (0, Wa.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: nU,
                  children: [(0, Wa.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Wa.jsx)(na.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, da.g)(aU.hudPurseCoins)]
                })]
              }), aU.hudClockText.length > 0 && (0, Wa.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Wa.jsx)(Na.c, {
                  text: aU.hudClockText
                })
              })]
            }), tU, "hudZoneNameKey" in aU && (0, Wa.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var xa = FU(41917);

    function La(UU) {
      let {
        controller: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)();
      return (0, Wa.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: uU.display.mountPlayer,
        title: FU("skyblockGame:mapYouAreHere"),
        children: (0, Wa.jsx)(xa.b, {
          icon: "player"
        })
      })
    }
    const ea = FU(41923),
      ba = Object.fromEntries(ea.keys().map((UU => [UU.replace(/^\.\/(.*)\.png$/, "$1"), ea(UU)])));

    function qa(UU, uU) {
      var FU;
      return null !== (FU = ba[UU]) && void 0 !== FU ? FU : ba[uU]
    }

    function Ca(UU) {
      let {
        imageKey: uU,
        fallbackImageKey: FU,
        geometryKey: tU,
        alt: aU,
        className: gU
      } = UU;
      const [pU, nU] = (0, PU.useState)((() => function(UU, uU) {
        return [{
          id: 0,
          imageKey: UU,
          geometryKey: uU,
          phase: "shown"
        }]
      }(uU, tU))), NU = function(UU, uU, FU) {
        const tU = UU[UU.length - 1];
        if (tU.imageKey === uU && tU.geometryKey === FU) return UU;
        const aU = {
          id: tU.id + 1,
          imageKey: uU,
          geometryKey: FU,
          phase: "entering"
        };
        return tU.geometryKey === FU ? [{
          ...tU,
          phase: "leaving"
        }, aU] : [aU]
      }(pU, uU, tU);
      return NU !== pU && nU(NU), (0, Wa.jsx)(Wa.Fragment, {
        children: NU.map((UU => (0, Wa.jsx)("img", {
          className: ta()("SkyblockMapTerrainImage", gU, {
            Entering: "entering" === UU.phase,
            Leaving: "leaving" === UU.phase
          }),
          src: qa(UU.imageKey, FU),
          alt: "leaving" === UU.phase ? "" : aU,
          onAnimationEnd: () => {
            nU((uU => function(UU, uU) {
              return UU.flatMap((UU => UU.id !== uU ? [UU] : "leaving" === UU.phase ? [] : [{
                ...UU,
                phase: "shown"
              }]))
            }(uU, UU.id)))
          }
        }, UU.id)))
      })
    }
    var va = FU(6043),
      ia = FU(1796);

    function sa(UU) {
      if ("Tab" !== UU.key) return;
      const uU = Array.from(UU.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        FU = uU.indexOf(document.activeElement);
      var tU;
      if (UU.shiftKey && FU <= 0) UU.preventDefault(), null === (tU = uU.at(-1)) || void 0 === tU || tU.focus();
      else if (!UU.shiftKey && (-1 === FU || FU === uU.length - 1)) {
        var aU;
        UU.preventDefault(), null === (aU = uU[0]) || void 0 === aU || aU.focus()
      }
    }

    function Ga() {
      const UU = (0, PU.useRef)(null);
      return (0, PU.useCallback)((uU => {
        var FU;
        uU ? (UU.current = document.activeElement, uU.focus()) : null === (FU = UU.current) || void 0 === FU || FU.focus()
      }), [])
    }

    function Pa(UU) {
      let {
        percent: uU,
        label: FU,
        levelUpToken: tU,
        colour: aU
      } = UU;
      return (0, Wa.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": FU,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": uU,
        "aria-valuetext": FU,
        children: [(0, Wa.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${uU/100})`
          }
        }), null !== tU && void 0 !== tU && (0, Wa.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": aU
          }
        }, tU)]
      })
    }

    function ha(UU) {
      let {
        mount: uU
      } = UU;
      return (0, Wa.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: uU,
        hidden: !0,
        children: (0, Wa.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Wa.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Wa.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Ea(UU, uU, FU, tU) {
      (0, PU.useLayoutEffect)((() => {
        const aU = UU.current;
        if (!FU || null === uU || void 0 === uU || !uU.local || !aU) return;
        const gU = Array.from(aU.querySelectorAll(".SkyblockMapNode")),
          pU = [...uU.points, ...uU.portals],
          nU = () => {
            const UU = aU.clientWidth,
              FU = aU.clientHeight,
              nU = gU.map(((aU, gU) => {
                const nU = pU[gU];
                return {
                  id: nU.id,
                  portal: gU >= uU.points.length,
                  x: nU.position[0] * UU / 100,
                  y: nU.position[1] * FU / 100,
                  width: aU.offsetWidth / tU,
                  height: aU.offsetHeight / tU
                }
              })),
              NU = new Map(pU.map(((UU, uU) => [UU.id, gU[uU]])));
            for (const uU of function(UU, uU, FU) {
                const tU = [],
                  aU = [...UU].sort(((UU, uU) => Number(uU.portal) - Number(UU.portal) || UU.id.localeCompare(uU.id)));
                for (const gU of aU) {
                  const UU = UU => Math.max(gU.width / 2, Math.min(uU - gU.width / 2, UU)),
                    aU = UU => Math.max(gU.height / 2, Math.min(FU - gU.height / 2, UU)),
                    pU = [UU(gU.x)],
                    nU = [aU(gU.y)];
                  for (const uU of tU) pU.push(UU(uU.x - (uU.width + gU.width) / 2 - 4), UU(uU.x + (uU.width + gU.width) / 2 + 4)), nU.push(aU(uU.y - (uU.height + gU.height) / 2 - 4), aU(uU.y + (uU.height + gU.height) / 2 + 4));
                  let NU = {
                      ...gU,
                      x: pU[0],
                      y: nU[0]
                    },
                    dU = 1 / 0,
                    AU = 1 / 0;
                  for (const uU of new Set(pU))
                    for (const UU of new Set(nU)) {
                      let FU = 0;
                      for (const pU of tU) FU += Math.max(0, (gU.width + pU.width) / 2 + 4 - Math.abs(uU - pU.x)) * Math.max(0, (gU.height + pU.height) / 2 + 4 - Math.abs(UU - pU.y));
                      const aU = (uU - gU.x) ** 2 + (UU - gU.y) ** 2;
                      (FU < dU || FU === dU && aU < AU) && (NU = {
                        ...gU,
                        x: uU,
                        y: UU
                      }, dU = FU, AU = aU)
                    }
                  tU.push(NU)
                }
                return tU
              }(nU, UU, FU)) {
              const UU = NU.get(uU.id);
              UU.style.left = `${uU.x}px`, UU.style.top = `${uU.y}px`
            }
          };
        nU();
        const NU = new ResizeObserver(nU);
        NU.observe(aU);
        for (const UU of gU) NU.observe(UU);
        return () => {
          NU.disconnect()
        }
      }), [UU, uU, FU, tU])
    }
    var ya = FU(42002),
      ca = FU(42007);

    function za(UU) {
      var uU, FU, tU, aU;
      let {
        controller: gU,
        navigation: pU
      } = UU;
      const nU = (0, oa.h)(AU, gU.getSnapshot()),
        {
          t: NU
        } = (0, Aa.C)(),
        dU = Ga(),
        oU = nU.presentation,
        WU = (0, PU.useRef)(null),
        KU = (0, PU.useRef)(null),
        xU = Boolean(nU.open && (null === oU || void 0 === oU ? void 0 : oU.local) && oU.background),
        LU = (0, ya.d)(WU, xU, `${nU.open}|${nU.tab}|${null===oU||void 0===oU||null===(uU=oU.background)||void 0===uU?void 0:uU.geometryKey}`, null !== (FU = null === oU || void 0 === oU || null === (tU = oU.background) || void 0 === tU ? void 0 : tU.ratio) && void 0 !== FU ? FU : 2);
      if (Ea(KU, oU, nU.open, LU.view.zoom), !oU || !nU.open) return null;
      const eU = oU.local ? oU.background : null,
        bU = {
          "--map-ratio": String(null !== (aU = null === eU || void 0 === eU ? void 0 : eU.ratio) && void 0 !== aU ? aU : 2),
          backgroundColor: null === eU || void 0 === eU ? void 0 : eU.colour
        },
        qU = {
          "--map-zoom": String(LU.view.zoom),
          transform: `translate(${100*LU.view.x}%, ${100*LU.view.y}%) scale(${LU.view.zoom})`
        };
      return (0, Wa.jsx)(va.c, {
        show: nU.open,
        close: gU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: dU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Wa.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockMapTitle",
                children: NU("skyblockGame:map")
              }), oU.minimap && (0, Wa.jsx)("p", {
                children: oU.minimap.caption
              })]
            }), (0, Wa.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((UU => (0, Wa.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": UU === nU.tab ? "true" : void 0,
                className: ta()({
                  Selected: UU === nU.tab
                }),
                "aria-pressed": UU === nU.tab,
                onClick: () => {
                  gU.selectTab(UU)
                },
                children: NU("local" === UU ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, UU)))
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              onClick: gU.dismiss
            })]
          }), (0, Wa.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, Wa.jsxs)("div", {
              ref: WU,
              className: ta()("SkyblockMapCanvas", {
                Local: oU.local,
                Overview: !oU.local,
                Zoomed: LU.view.zoom > 1
              }),
              style: bU,
              children: [(0, Wa.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: xU ? qU : void 0,
                children: (0, Wa.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: KU,
                  children: [eU && (0, Wa.jsx)(Ca, {
                    className: "SkyblockMapTerrain",
                    imageKey: eU.imageKey,
                    fallbackImageKey: eU.fallbackImageKey,
                    geometryKey: eU.geometryKey,
                    alt: eU.label
                  }), oU.local && (0, Wa.jsx)(ha, {
                    mount: pU.display.mountMapSearchArea
                  }), !oU.local && (0, Wa.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: oU.connections.map((UU => (0, Wa.jsx)("line", {
                      className: ta()({
                        Explored: UU.explored
                      }),
                      x1: UU.start[0],
                      y1: UU.start[1],
                      x2: UU.end[0],
                      y2: UU.end[1]
                    }, UU.id)))
                  }), oU.points.map((UU => {
                    const uU = !oU.local && UU.thumbnail ? ba[UU.thumbnail] : void 0;
                    return (0, Wa.jsxs)("div", {
                      className: ta()("SkyblockMapNode", {
                        Current: UU.current
                      }),
                      style: {
                        left: `${UU.position[0]}%`,
                        top: `${UU.position[1]}%`
                      },
                      children: [(0, Wa.jsxs)(ia.f, {
                        className: ta()("SkyblockMapPin", {
                          Unknown: !UU.visited,
                          Current: UU.current
                        }),
                        disabled: nU.pending,
                        onClick: () => {
                          gU.travel(UU.travelKind, UU.travelId)
                        },
                        children: [uU && (0, Wa.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: uU,
                          alt: ""
                        }), !uU && (0, Wa.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Wa.jsx)(xa.b, {
                            icon: UU.icon
                          })
                        }), (0, Wa.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: UU.name
                        })]
                      }), UU.current && (0, Wa.jsx)("span", {
                        className: ta()("SkyblockMapHereBadge", {
                          Above: UU.position[1] > 50
                        }),
                        children: NU("skyblockGame:mapYouAreHere")
                      })]
                    }, UU.id)
                  })), oU.portals.map((UU => (0, Wa.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${UU.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${UU.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Wa.jsxs)(ia.f, {
                      className: "SkyblockMapPin",
                      disabled: nU.pending,
                      onClick: () => {
                        gU.travel(UU.travelKind, UU.travelId)
                      },
                      children: [(0, Wa.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: UU.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Wa.jsx)(xa.b, {
                          icon: UU.icon
                        })
                      }), (0, Wa.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: UU.name
                      })]
                    })
                  }, UU.id))), oU.local && (0, Wa.jsx)(La, {
                    controller: pU
                  })]
                })
              }), xU && (0, Wa.jsx)(ca.b, {
                zoom: LU,
                zoomInLabel: NU("skyblockGame:mapZoomIn"),
                zoomOutLabel: NU("skyblockGame:mapZoomOut")
              }), (0, Wa.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: nU.feedback
              })]
            })
          }), (0, Wa.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [oU.progress && (0, Wa.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Wa.jsx)("span", {
                children: oU.progress
              }), (0, Wa.jsx)(Pa, {
                percent: oU.percent,
                label: oU.progress
              })]
            }), oU.noLandmarks && (0, Wa.jsx)("span", {
              children: NU("skyblockGame:mapNoLandmarks")
            }), oU.canTravel && (0, Wa.jsx)("span", {
              className: "SkyblockMapHint",
              children: NU("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Ja(UU) {
      let {
        view: uU,
        controller: FU,
        navigation: tU
      } = UU;
      const {
        t: aU
      } = (0, Aa.C)(), {
        isTouchScreen: gU
      } = (0, aa.m)(["isTouchScreen"]);
      return (0, Wa.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": aU("skyblockGame:mapLocal"),
        children: [gU && (0, Wa.jsx)(ia.f, {
          className: "SkyblockMinimapOpen",
          onClick: FU.showLocal,
          children: aU("skyblockGame:map")
        }), (0, Wa.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: uU.colour
          },
          children: [(0, Wa.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: tU.display.mountTerrain,
            style: {
              width: uU.width,
              height: uU.height
            },
            children: [(0, Wa.jsx)(Ca, {
              imageKey: uU.imageKey,
              fallbackImageKey: uU.fallbackImageKey,
              geometryKey: uU.geometryKey,
              alt: uU.label
            }), (0, Wa.jsx)(ha, {
              mount: tU.display.mountMinimapSearchArea
            }), uU.markers.map((UU => (0, Wa.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${UU.position[0]}%`,
                top: `${UU.position[1]}%`,
                color: UU.colour
              },
              title: UU.name,
              children: (0, Wa.jsx)(xa.b, {
                icon: UU.icon
              })
            }, UU.id)))]
          }), (0, Wa.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: aU("skyblockGame:mapYouAreHere"),
            children: (0, Wa.jsx)(xa.b, {
              icon: "player"
            })
          })]
        }), (0, Wa.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: uU.caption
        })]
      })
    }

    function Sa(UU) {
      let {
        controller: uU
      } = UU;
      return (0, Wa.jsxs)("div", {
        className: "SkyblockCompass",
        ref: uU.display.mountCompass,
        children: [(0, Wa.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Wa.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Wa.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Za(UU) {
      let {
        controller: uU,
        surface: FU
      } = UU;
      const {
        t: tU
      } = (0, Aa.C)(), aU = (0, oa.h)(Xu, uU.getSnapshot()), gU = Ga();
      return aU.enabled ? (0, Wa.jsxs)(Wa.Fragment, {
        children: ["hud" === FU && (0, Wa.jsx)(ga.g, {
          placement: "statBars",
          children: aU.hud && (0, Wa.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": aU.hud.colour
            },
            children: [(0, Wa.jsx)(Pa, {
              percent: aU.hud.skill.percent,
              label: aU.hud.skill.xp,
              levelUpToken: aU.hud.levelUpToken,
              colour: aU.hud.colour
            }), (0, Wa.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Wa.jsxs)("span", {
                children: [aU.hud.skill.label, " \xb7 ", aU.hud.skill.level]
              }), (0, Wa.jsx)("span", {
                children: aU.hud.gain
              })]
            })]
          })
        }), "hud" === FU && (0, Wa.jsx)(ga.g, {
          children: aU.hud && (0, Wa.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Wa.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Wa.jsx)("strong", {
                children: aU.hud.skill.label
              }), (0, Wa.jsx)("span", {
                children: aU.hud.gain
              })]
            }), (0, Wa.jsx)(Pa, {
              percent: aU.hud.skill.percent,
              label: aU.hud.skill.xp,
              levelUpToken: aU.hud.levelUpToken,
              colour: aU.hud.colour
            }), (0, Wa.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Wa.jsx)("span", {
                children: aU.hud.skill.level
              }), (0, Wa.jsx)("span", {
                children: aU.hud.skill.xp
              })]
            })]
          })
        }), "menu" === FU && (0, Wa.jsx)(va.c, {
          show: aU.open,
          close: uU.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Wa.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: gU,
            onKeyDown: sa,
            children: [(0, Wa.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Wa.jsxs)("div", {
                children: [(0, Wa.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: tU("skyblockGame:skills")
                }), (0, Wa.jsx)("p", {
                  children: tU("skyblockGame:skillsIntro")
                })]
              }), (0, Wa.jsx)(ia.n, {
                padIgnore: !0,
                onClick: uU.dismiss
              })]
            }), (0, Wa.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Wa.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: aU.skills.map((UU => (0, Wa.jsxs)(ia.f, {
                  className: ta()("SkyblockSkillCard", {
                    Selected: UU.selected
                  }),
                  ariaPressed: UU.selected,
                  onClick: () => {
                    uU.select(UU.id)
                  },
                  children: [(0, Wa.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Wa.jsx)(na.e, {
                      itemName: UU.icon,
                      amount: 0
                    })
                  }), (0, Wa.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Wa.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Wa.jsx)("strong", {
                        children: UU.label
                      }), (0, Wa.jsx)("span", {
                        children: UU.level
                      })]
                    }), (0, Wa.jsx)(Pa, {
                      percent: UU.percent,
                      label: `${UU.label}: ${UU.xp}`
                    }), (0, Wa.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: UU.xp
                    })]
                  })]
                }, UU.id)))
              }), aU.detail && (0, Wa.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Wa.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Wa.jsx)(na.e, {
                    itemName: aU.detail.icon,
                    amount: 0
                  })
                }), (0, Wa.jsx)("h3", {
                  children: aU.detail.label
                }), (0, Wa.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: aU.detail.level
                }), (0, Wa.jsx)("p", {
                  children: aU.detail.description
                }), (0, Wa.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Wa.jsx)("strong", {
                    children: tU("skyblockGame:currentBenefit")
                  }), (0, Wa.jsx)("span", {
                    children: aU.detail.benefit
                  })]
                }), (0, Wa.jsx)(Pa, {
                  percent: aU.detail.percent,
                  label: aU.detail.xp
                }), (0, Wa.jsx)("p", {
                  children: aU.detail.xp
                }), (0, Wa.jsx)("h4", {
                  children: tU("skyblockGame:earnXp")
                }), (0, Wa.jsx)("ul", {
                  children: aU.detail.sources.map((UU => (0, Wa.jsx)("li", {
                    children: UU
                  }, UU)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var ja = FU(1679),
      Qa = FU(6471),
      ra = FU(371);

    function Ia(UU) {
      let {
        item: uU
      } = UU;
      return (0, Wa.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Wa.jsx)(na.e, {
          itemName: uU,
          amount: 0
        })
      })
    }

    function ka(UU) {
      let {
        name: uU,
        percent: FU,
        progress: tU
      } = UU;
      return (0, Wa.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Wa.jsx)(Pa, {
          percent: FU,
          label: `${(0,ra.Eb)(uU)}: ${tU}`
        }), (0, Wa.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: tU
        })]
      })
    }

    function Ba(UU) {
      let {
        subquests: uU,
        showDescriptions: FU = !1
      } = UU;
      return (0, Wa.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: uU.map((UU => {
          const uU = FU && "completed" === UU.status,
            tU = (0, Wa.jsxs)("li", {
              className: ta()("SkyblockQuestStep", UU.status, {
                JustFinished: UU.justFinished,
                JustUnlocked: UU.justUnlocked
              }),
              tabIndex: uU ? 0 : void 0,
              children: [null !== UU.iconItem && (0, Wa.jsx)(Ia, {
                item: UU.iconItem
              }), null === UU.iconItem && (0, Wa.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === UU.status ? "\u2713" : "skipped" === UU.status ? "\u2212" : "\u25cb"
              }), (0, Wa.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Wa.jsx)("strong", {
                  children: (0, Wa.jsx)(Qa.e, {
                    text: UU.name
                  })
                }), FU && !uU && (0, Wa.jsx)("span", {
                  children: (0, Wa.jsx)(Qa.e, {
                    text: UU.description
                  })
                }), null !== UU.barPercent && (0, Wa.jsx)(ka, {
                  name: UU.name,
                  percent: UU.barPercent,
                  progress: UU.progress
                }), null === UU.barPercent && !uU && (0, Wa.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: UU.statusLabel
                })]
              })]
            }, UU.id);
          return uU ? (0, Wa.jsx)(ja.e, {
            delayShow: 200,
            tooltipInner: (0, Wa.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Wa.jsx)("span", {
                children: (0, Wa.jsx)(Qa.e, {
                  text: UU.description
                })
              }), (0, Wa.jsx)("strong", {
                children: UU.statusLabel
              })]
            }),
            children: tU
          }, UU.id) : tU
        }))
      })
    }

    function Ma(UU) {
      let {
        quest: uU,
        select: FU
      } = UU;
      const {
        t: tU
      } = (0, Aa.C)(), aU = uU.focusStep;
      return (0, Wa.jsxs)(ia.f, {
        className: ta()("SkyblockQuestCard", {
          Selected: uU.selected,
          Tracked: uU.tracked
        }),
        onClick: () => {
          FU(uU.id)
        },
        children: [(0, Wa.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Wa.jsx)("strong", {
            children: (0, Wa.jsx)(Qa.e, {
              text: uU.name
            })
          }), uU.tracked && (0, Wa.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: tU("skyblockGame:currentQuest")
          })]
        }), aU && (0, Wa.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== aU.iconItem && (0, Wa.jsx)(Ia, {
            item: aU.iconItem
          }), (0, Wa.jsx)(ka, {
            name: aU.name,
            percent: aU.barPercent,
            progress: aU.progress
          })]
        }), (0, Wa.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: uU.progress
        })]
      })
    }

    function Xa(UU) {
      let {
        controller: uU,
        surface: FU
      } = UU;
      const tU = (0, oa.h)(Ou, uU.getSnapshot()),
        {
          t: aU
        } = (0, Aa.C)(),
        gU = Ga();
      return tU.enabled ? (0, Wa.jsxs)(Wa.Fragment, {
        children: ["hud" === FU && (0, Wa.jsx)(Wa.Fragment, {
          children: tU.tracked && (0, Wa.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: lu,
            children: (0, Wa.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [tU.trackedStepPulse > 0 && (0, Wa.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, tU.trackedStepPulse), (0, Wa.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: aU("skyblockGame:currentQuest")
              }), (0, Wa.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Wa.jsx)("strong", {
                  children: (0, Wa.jsx)(Qa.e, {
                    text: tU.tracked.name
                  })
                }), null !== tU.tracked.clock && (0, Wa.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: tU.tracked.clock
                })]
              }), (0, Wa.jsx)(Ba, {
                subquests: tU.tracked.subquests
              })]
            })
          })
        }), "menu" === FU && (0, Wa.jsx)(va.c, {
          show: tU.open,
          close: uU.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Wa.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: gU,
            onKeyDown: sa,
            children: [(0, Wa.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Wa.jsx)("div", {
                children: (0, Wa.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: aU("skyblockGame:quests")
                })
              }), (0, Wa.jsx)(ia.n, {
                padIgnore: !0,
                onClick: uU.dismiss
              })]
            }), (0, Wa.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Wa.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Wa.jsx)("h3", {
                  children: aU("skyblockGame:current")
                }), 0 === tU.active.length && (0, Wa.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: aU("skyblockGame:noActiveQuests")
                }), tU.active.map((UU => (0, Wa.jsx)(Ma, {
                  quest: UU,
                  select: uU.select
                }, UU.id))), (0, Wa.jsx)("h3", {
                  children: (0, Wa.jsxs)("button", {
                    type: "button",
                    className: ta()("SkyblockQuestSectionToggle", {
                      Expanded: tU.completedExpanded
                    }),
                    "aria-expanded": tU.completedExpanded,
                    onClick: uU.toggleCompleted,
                    children: [(0, Wa.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), aU("skyblockGame:completed"), (0, Wa.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: tU.completed.length
                    })]
                  })
                }), tU.completedExpanded && 0 === tU.completed.length && (0, Wa.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: aU("skyblockGame:noCompletedQuests")
                }), tU.completedExpanded && tU.completed.map((UU => (0, Wa.jsx)(Ma, {
                  quest: UU,
                  select: uU.select
                }, UU.id)))]
              }), tU.detail && (0, Wa.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [tU.detail.completed && (0, Wa.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: aU("skyblockGame:completedQuest")
                }), (0, Wa.jsx)("h3", {
                  children: (0, Wa.jsx)(Qa.e, {
                    text: tU.detail.name
                  })
                }), (0, Wa.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Wa.jsx)(Qa.e, {
                    text: tU.detail.description
                  })
                }), (0, Wa.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [tU.detail.progress, null !== tU.detail.clock && (0, Wa.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: tU.detail.clock
                  })]
                }), (0, Wa.jsx)(Ba, {
                  subquests: tU.detail.subquests,
                  showDescriptions: !0
                }), tU.detail.tracked && (0, Wa.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: tU.detail.trackLabel
                }), !tU.detail.completed && !tU.detail.tracked && (0, Wa.jsx)(ia.r, {
                  onClick: uU.trackSelected,
                  disabled: !tU.detail.canTrack,
                  children: tU.detail.trackLabel
                }), tU.detail.canViewDialogue && (0, Wa.jsx)(ia.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: uU.viewDialogue,
                  children: aU("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ra = FU(1712),
      fa = FU(4228);

    function la(UU, uU, FU, tU, aU) {
      const gU = UU => "linear" === aU ? UU : {
          MU: aU,
          point: UU
        },
        pU = {};
      for (const [nU, NU] of tU)
        for (const [uU, FU] of Object.entries(UU(nU, NU, gU))) pU[uU] ??= {
          timeline: []
        }, pU[uU].timeline.push(FU);
      return {
        QU: uU,
        loop: FU,
        IU: pU
      }
    }
    const Oa = .547,
      Ta = .022,
      Ha = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ma = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function wa(UU, uU, FU) {
      const {
        drop: tU = 0,
        shift: aU = 0,
        torso: gU = 0,
        nod: pU = 0,
        tilt: nU = 0,
        legs: NU = [0, 0],
        arms: dU = 0,
        spread: AU = 0
      } = uU, oU = Oa * Math.cos(gU) - Ta * Math.sin(gU), WU = Oa * Math.sin(gU) + Ta * Math.cos(gU), KU = FU([0, -tU, aU]);
      return {
        LowerBody: {
          timeFraction: UU,
          position: KU,
          rotation: FU([0, 0, 0])
        },
        UpperBody: {
          timeFraction: UU,
          position: KU,
          rotation: FU([gU, 0, nU])
        },
        HeadMesh: {
          timeFraction: UU,
          position: FU([0, oU - Oa - tU, WU - Ta + aU]),
          rotation: FU([gU + pU, 0, nU])
        },
        LegLeftMesh: {
          timeFraction: UU,
          rotation: FU([NU[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: UU,
          rotation: FU([NU[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: FU([dU, 0, AU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: FU([dU, 0, -AU])
        }
      }
    }

    function Ya(UU, uU, FU) {
      return la(wa, UU, uU, FU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Va(UU) {
      return "number" === typeof UU ? [UU, UU] : UU
    }

    function Da(UU, uU, FU) {
      const {
        rise: tU = 0,
        shift: aU = 0,
        torso: gU = 0,
        twist: pU = 0,
        tilt: nU = 0,
        nod: NU = 0,
        cock: dU = 0,
        arms: AU = 0,
        spread: oU = 0
      } = uU, [WU, KU] = Va(AU), [xU, LU] = Va(oU);
      return {
        TorsoNode: {
          timeFraction: UU,
          position: FU([0, tU, aU]),
          rotation: FU([gU, pU, nU])
        },
        HeadMesh: {
          timeFraction: UU,
          rotation: FU([NU, 0, dU])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: FU([WU, 0, xU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: FU([KU, 0, -LU])
        }
      }
    }
    const Ug = [1.0625, -1, 0];

    function ug(UU) {
      return "number" === typeof UU ? [UU, UU] : UU
    }

    function Fg(UU, uU, FU) {
      const {
        drop: tU = 0,
        shift: aU = 0,
        torso: gU = 0,
        tilt: pU = 0,
        nod: nU = 0,
        cock: NU = 0,
        legs: dU = [0, 0],
        arms: AU = 0,
        spread: oU = 0
      } = uU, [WU, KU] = ug(AU), [xU, LU] = ug(oU), eU = -gU, bU = -pU, [qU, CU, vU] = function(UU, uU) {
        const [FU, tU, aU] = [-Ug[0], Ug[1], -Ug[2]], gU = FU * Math.cos(uU) - tU * Math.sin(uU), pU = FU * Math.sin(uU) + tU * Math.cos(uU);
        return [gU - FU, -(pU * Math.cos(UU) - aU * Math.sin(UU) - tU), pU * Math.sin(UU) + aU * Math.cos(UU) - aU]
      }(eU, bU), iU = FU([0, -tU, aU]);
      return {
        TorsoNode: {
          timeFraction: UU,
          position: FU([qU, CU - tU, vU + aU]),
          rotation: FU([eU, 0, bU])
        },
        HeadMesh: {
          timeFraction: UU,
          rotation: FU([-nU, 0, -NU])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: FU([-WU, 0, -xU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: FU([-KU, 0, LU])
        },
        LegLeftMesh: {
          timeFraction: UU,
          position: iU,
          rotation: FU([-dU[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: UU,
          position: iU,
          rotation: FU([-dU[1], 0, 0])
        }
      }
    }
    var tg = FU(40463),
      ag = FU(41784),
      gg = FU(42011);

    function pg(UU, uU, FU) {
      var tU, aU;
      const gU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return UU + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - UU) * FU
        },
        [pU, nU] = null !== (tU = UU.legs) && void 0 !== tU ? tU : [0, 0],
        [NU, dU] = null !== (aU = uU.legs) && void 0 !== aU ? aU : [0, 0];
      return {
        drop: gU(UU.drop, uU.drop),
        shift: gU(UU.shift, uU.shift),
        torso: gU(UU.torso, uU.torso),
        nod: gU(UU.nod, uU.nod),
        tilt: gU(UU.tilt, uU.tilt),
        legs: [gU(pU, NU), gU(nU, dU)],
        arms: gU(UU.arms, uU.arms),
        spread: gU(UU.spread, uU.spread)
      }
    }
    const ng = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Ng = Ya(4400, !0, [
        [0, ng],
        [.16, {
          ...ng,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, ng],
        [.44, {
          ...ng,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, pg(ng, Ha, .7)],
        [.66, pg(ng, Ha, .78)],
        [.74, pg(ng, ma, .65)],
        [.86, {
          ...ng,
          drop: .14
        }],
        [1, ng]
      ], "catmull-rom-spline"),
      dg = {
        ...ng,
        drop: .14,
        torso: .3,
        spread: .4
      },
      Ag = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      og = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Wg = {
        caveGolem: Ng,
        magmaGolem: Ya(3600, !0, [
          [0, dg],
          [.12, {
            ...dg,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...dg,
            tilt: -.08
          }],
          [.4, {
            ...dg,
            tilt: .06,
            drop: .11
          }],
          [.52, pg(dg, Ha, .9)],
          [.62, pg(dg, ma, .8)],
          [.7, pg(dg, ma, .45)],
          [.78, pg(dg, ma, .85)],
          [.9, {
            ...dg,
            drop: .17
          }],
          [1, dg]
        ], "catmull-rom-spline"),
        frostWraith: function(UU, uU, FU) {
          return la(Da, UU, uU, FU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, Ag],
          [.14, {
            ...Ag,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...Ag,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...Ag,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...Ag,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...Ag,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...Ag,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...Ag,
            rise: .16,
            tilt: -.04
          }],
          [1, Ag]
        ], "catmull-rom-spline"),
        tikiTerror: function(UU, uU, FU) {
          return la(Fg, UU, uU, FU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, og],
          [.16, {
            ...og,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, og],
          [.44, {
            ...og,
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
            ...og,
            drop: .1
          }],
          [1, og]
        ], "catmull-rom-spline")
      },
      Kg = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      xg = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Lg = Object.fromEntries(Object.entries(Wg).map((UU => {
        let [uU, FU] = UU;
        return [uU, (0, gg.c)((0, tg.g)(FU), uU)]
      })));

    function eg(UU) {
      const uU = function(UU) {
        var uU;
        const FU = (0, ag.d)(UU).poseRig;
        return null !== (uU = xg[UU]) && void 0 !== uU ? uU : void 0 === FU ? null : Kg[FU]
      }(UU);
      return null === uU ? null : Lg[uU]
    }

    function bg(UU) {
      return {
        "--difficulty-colour": UU
      }
    }
    const qg = (0, PU.lazy)((() => (0, fa.b)(FU.e(248).then((() => FU(56629))), (UU => UU.MobPreview))));

    function Cg(UU) {
      var uU, FU, tU;
      let {
        picker: aU,
        controller: gU
      } = UU;
      const {
        t: pU
      } = (0, Aa.C)(), nU = Ga(), {
        page: NU
      } = aU;
      return (0, Wa.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: nU,
        onKeyDown: UU => {
          "ArrowLeft" === UU.key ? (UU.preventDefault(), UU.stopPropagation(), gU.previous()) : "ArrowRight" === UU.key ? (UU.preventDefault(), UU.stopPropagation(), gU.next()) : sa(UU)
        },
        style: bg(NU.colour),
        children: [(0, Wa.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Wa.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: aU.dungeonName
          }), (0, Wa.jsx)(ia.n, {
            padIgnore: !0,
            onClick: gU.dismiss
          })]
        }), (0, Wa.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Wa.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Wa.jsx)(ia.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !aU.canPrevious,
              onClick: gU.previous,
              children: (0, Wa.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Wa.jsx)(Ra.c, {
                  name: "angle-up"
                })
              })
            }), (0, Wa.jsxs)("div", {
              className: ta()("SkyblockBossPickerBoss", {
                Locked: !NU.unlocked
              }),
              children: [null !== NU.bossMobType && (0, Wa.jsx)(PU.Suspense, {
                fallback: (0, Wa.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Wa.jsx)(qg, {
                  className: "SkyblockBossPickerModel",
                  mobType: NU.bossMobType,
                  variation: NU.bossMobVariation,
                  animation: null !== (uU = eg(NU.bossMobType)) && void 0 !== uU ? uU : void 0
                })
              }), null === NU.bossMobType && (0, Wa.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Wa.jsx)(ia.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !aU.canNext,
              onClick: gU.next,
              children: (0, Wa.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Wa.jsx)(Ra.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Wa.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [NU.beaten && (0, Wa.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), NU.label]
            }), (0, Wa.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (FU = NU.bossName) && void 0 !== FU ? FU : "???"
            }), (0, Wa.jsxs)("span", {
              className: ta()("SkyblockBossPickerRecord", {
                Locked: null !== NU.lockedHint
              }),
              children: [null !== NU.lockedHintHighlight && (0, Wa.jsxs)(Wa.Fragment, {
                children: [NU.lockedHintHighlight.before, (0, Wa.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: bg(NU.lockedHintHighlight.colour),
                  children: [null !== NU.lockedHintHighlight.icon && (0, Wa.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Wa.jsx)(na.e, {
                      itemName: NU.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), NU.lockedHintHighlight.name]
                }), NU.lockedHintHighlight.after]
              }), null === NU.lockedHintHighlight && (null !== (tU = NU.lockedHint) && void 0 !== tU ? tU : NU.summary)]
            })]
          }), (0, Wa.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: aU.pages.map((UU => (0, Wa.jsx)("span", {
              className: ta()("SkyblockBossPickerDot", {
                Current: UU.current,
                Locked: !UU.unlocked
              }),
              style: bg(UU.colour)
            }, UU.difficulty)))
          }), (0, Wa.jsx)(ia.w, {
            className: "SkyblockBossPickerFight",
            disabled: !NU.unlocked,
            onClick: gU.enter,
            children: pU("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function vg(UU) {
      let {
        dungeon: uU,
        select: FU
      } = UU;
      return (0, Wa.jsxs)(ia.f, {
        className: ta()("SkyblockDungeonCard", {
          Selected: uU.selected
        }),
        onClick: () => {
          FU(uU.id)
        },
        children: [(0, Wa.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Wa.jsx)("strong", {
            children: uU.name
          }), (0, Wa.jsx)("span", {
            children: uU.beatenSummary
          })]
        }), (0, Wa.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: uU.difficulties.map((UU => (0, Wa.jsxs)("span", {
            className: ta()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: UU.beaten
            }),
            style: bg(UU.colour),
            title: UU.summary,
            children: [UU.beaten && (0, Wa.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), UU.label]
          }, UU.difficulty)))
        })]
      })
    }

    function ig(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(wu, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)(),
        aU = Ga();
      return FU.enabled ? (0, Wa.jsxs)(va.c, {
        show: FU.open,
        close: uU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [FU.picker && (0, Wa.jsx)(Cg, {
          picker: FU.picker,
          controller: uU
        }), !FU.picker && (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: aU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: tU("skyblockGame:dungeons")
              }), (0, Wa.jsx)("p", {
                children: tU("skyblockGame:dungeonsIntro")
              })]
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              onClick: uU.dismiss
            })]
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Wa.jsx)("div", {
              className: "SkyblockDungeonList",
              children: FU.dungeons.map((UU => (0, Wa.jsx)(vg, {
                dungeon: UU,
                select: uU.select
              }, UU.id)))
            }), FU.detail && (0, Wa.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Wa.jsx)("h3", {
                children: FU.detail.name
              }), (0, Wa.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: FU.detail.difficulties.map((UU => (0, Wa.jsxs)("li", {
                  className: ta()("SkyblockDungeonRecord", {
                    Beaten: UU.beaten
                  }),
                  children: [(0, Wa.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: bg(UU.colour),
                    children: [UU.beaten && (0, Wa.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), UU.label]
                  }), (0, Wa.jsx)("span", {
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

    function sg(UU) {
      let {
        collection: uU,
        select: FU
      } = UU;
      return (0, Wa.jsxs)(ia.f, {
        className: ta()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: uU.selected,
          Locked: uU.locked
        }),
        ariaPressed: uU.selected,
        onClick: () => {
          FU(uU.id)
        },
        children: [(0, Wa.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Wa.jsx)(na.e, {
            itemName: uU.icon,
            amount: 0
          })
        }), (0, Wa.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Wa.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Wa.jsx)("strong", {
              children: uU.name
            }), (0, Wa.jsx)("span", {
              children: uU.tier
            })]
          }), (0, Wa.jsx)(Pa, {
            percent: uU.percent,
            label: `${uU.name}: ${uU.progress}`
          }), (0, Wa.jsx)("span", {
            className: "SkyblockSkillXp",
            children: uU.progress
          })]
        })]
      })
    }

    function Gg(UU) {
      let {
        collection: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)();
      return (0, Wa.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Wa.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Wa.jsx)(na.e, {
            itemName: uU.icon,
            amount: 0
          })
        }), (0, Wa.jsx)("h3", {
          children: uU.name
        }), (0, Wa.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: uU.tier
        }), (0, Wa.jsx)("p", {
          children: uU.locked ? FU("skyblockGame:collectionLocked") : uU.count
        }), null !== uU.nextReward && (0, Wa.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Wa.jsx)("strong", {
            children: FU("skyblockGame:collectionNextReward")
          }), (0, Wa.jsx)("span", {
            children: uU.nextReward
          })]
        }), (0, Wa.jsx)(Pa, {
          percent: uU.percent,
          label: uU.progress
        }), (0, Wa.jsx)("p", {
          children: uU.progress
        })]
      })
    }

    function Pg(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(bF, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)(),
        aU = Ga();
      return FU.enabled ? (0, Wa.jsx)(va.c, {
        show: FU.open,
        close: uU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: aU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: tU("skyblockGame:collections")
              }), (0, Wa.jsxs)("p", {
                children: [tU("skyblockGame:collectionsIntro"), " ", FU.tiersUnlocked]
              })]
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              onClick: uU.dismiss
            })]
          }), (0, Wa.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: FU.categories.map((UU => (0, Wa.jsxs)(ia.f, {
              className: ta()("SkyblockCollectionCategory", {
                Selected: UU.selected
              }),
              ariaPressed: UU.selected,
              padTabSelected: UU.selected,
              onClick: () => {
                uU.selectCategory(UU.id)
              },
              children: [(0, Wa.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Wa.jsx)(na.e, {
                  itemName: UU.icon,
                  amount: 0
                })
              }), (0, Wa.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Wa.jsx)("strong", {
                  children: UU.label
                }), (0, Wa.jsx)("span", {
                  children: UU.tiers
                })]
              })]
            }, UU.id)))
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, Wa.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: FU.collections.map((UU => (0, Wa.jsx)(sg, {
                collection: UU,
                select: uU.select
              }, UU.id)))
            }), FU.detail && (0, Wa.jsx)(Gg, {
              collection: FU.detail
            })]
          })]
        })
      }) : null
    }
    const hg = ["completed", "active", "available", "locked"],
      Eg = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function yg(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(zF, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)(),
        aU = Ga();
      return FU.enabled ? (0, Wa.jsx)(va.c, {
        show: FU.open,
        close: uU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: aU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: tU("skyblockDevQuests:title")
              }), (0, Wa.jsx)("p", {
                children: tU("skyblockDevQuests:intro")
              })]
            }), (0, Wa.jsx)(ia.n, {
              onClick: uU.dismiss
            })]
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [hg.map((UU => (0, Wa.jsx)("span", {
              className: ta()("SkyblockQuestGraphLegendState", UU),
              children: tU(`skyblockDevQuests:state_${UU}`)
            }, UU))), Eg.map((UU => (0, Wa.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Wa.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Wa.jsx)("line", {
                  className: ta()("SkyblockQuestGraphEdge", UU),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), tU(`skyblockDevQuests:edge_${UU}`)]
            }, UU)))]
          }), (0, Wa.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Wa.jsxs)("div", {
              className: ta()("SkyblockQuestGraphCanvas", {
                Planning: FU.planning
              }),
              style: {
                width: FU.width,
                height: FU.height
              },
              children: [(0, Wa.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: FU.width,
                height: FU.height,
                "aria-hidden": "true",
                children: [(0, Wa.jsx)("defs", {
                  children: (0, Wa.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Wa.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), FU.edges.map((UU => (0, Wa.jsx)("path", {
                  className: ta()("SkyblockQuestGraphEdge", UU.kind, {
                    InPlan: UU.inPlan
                  }),
                  d: UU.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, UU.key)))]
              }), FU.nodes.map((UU => (0, Wa.jsxs)("button", {
                type: "button",
                className: ta()("SkyblockQuestGraphNode", UU.state, {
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
                  uU.hover(UU.id)
                },
                onMouseLeave: () => {
                  uU.hover(null)
                },
                onFocus: () => {
                  uU.hover(UU.id)
                },
                onBlur: () => {
                  uU.hover(null)
                },
                onClick: () => {
                  uU.jump(UU.id)
                },
                children: [(0, Wa.jsx)("strong", {
                  children: UU.name
                }), (0, Wa.jsx)("span", {
                  children: UU.detail
                })]
              }, UU.id)))]
            })
          })]
        })
      }) : null
    }
    const cg = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      zg = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${fF}ms`,
        "--forge-duration": "2150ms"
      },
      Jg = Array.from({
        length: 18
      }, ((UU, uU) => ({
        "--ember-left": `${(4+92*(.618034*uU%1)).toFixed(1)}%`,
        "--ember-size": 3 + uU % 3 * 2 + "px",
        "--ember-drift": 14 * (uU % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*uU%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*uU%8).toFixed(2)}s`
      })));

    function Sg(UU) {
      if (UU.style.removeProperty("--part-size"), null === UU.parentElement || "wrap" === getComputedStyle(UU.parentElement).flexWrap) return;
      const uU = [...UU.children],
        FU = getComputedStyle(UU),
        tU = parseFloat(FU.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        aU = (UU.clientHeight - parseFloat(FU.rowGap) * (uU.length - 1)) / uU.length,
        gU = uU.map((UU => {
          const uU = getComputedStyle(UU),
            FU = UU.querySelector("h3"),
            gU = UU.querySelector(".SkyblockForgeParts");
          if (null === FU || null === gU) return tU;
          const pU = aU - parseFloat(uU.paddingTop) - parseFloat(uU.paddingBottom) - FU.offsetHeight - parseFloat(getComputedStyle(FU).marginBottom),
            nU = parseFloat(getComputedStyle(gU).columnGap),
            NU = gU.children.length;
          let dU = 0;
          for (let tU = 1; tU <= NU; tU++) {
            const UU = Math.ceil(NU / tU);
            dU = Math.max(dU, Math.min((gU.clientWidth - nU * (tU - 1)) / tU, (pU - nU * (UU - 1)) / UU))
          }
          return dU
        }));
      UU.style.setProperty("--part-size", `${Math.floor(Math.max(tU,Math.min(...gU)))}px`)
    }

    function Zg(UU) {
      var uU, FU, tU, aU, gU;
      let {
        controller: pU
      } = UU;
      const nU = (0, oa.h)(YF, pU.getSnapshot()),
        {
          t: NU
        } = (0, Aa.C)(),
        dU = Ga(),
        AU = function() {
          const UU = (0, PU.useRef)(null),
            uU = (0, PU.useRef)(null);
          return (0, PU.useLayoutEffect)((() => {
            null !== UU.current && Sg(UU.current)
          })), (0, PU.useCallback)((FU => {
            var tU;
            null === (tU = uU.current) || void 0 === tU || tU.disconnect(), uU.current = null, UU.current = FU, null !== FU && (uU.current = new ResizeObserver((() => {
              Sg(FU)
            })), uU.current.observe(FU))
          }), [])
        }(),
        oU = function(UU) {
          const uU = (0, PU.useRef)(null);
          return (0, PU.useLayoutEffect)((() => {
            const UU = uU.current;
            if (null !== UU) {
              UU.style.removeProperty("font-size");
              for (let uU = 1.7; uU > 1.1 && UU.scrollWidth > UU.clientWidth; uU -= .1) UU.style.fontSize = uU - .1 + "rem"
            }
          }), [UU]), (0, PU.useCallback)((UU => {
            uU.current = UU
          }), [])
        }(null === (uU = nU.preview) || void 0 === uU ? void 0 : uU.name),
        KU = (0, PU.useRef)(null),
        xU = (0, PU.useRef)({}),
        LU = nU.forging,
        eU = null !== (FU = null === LU || void 0 === LU ? void 0 : LU.preview.tier) && void 0 !== FU ? FU : 0,
        bU = null !== (tU = null === LU || void 0 === LU ? void 0 : LU.preview.named) && void 0 !== tU && tU,
        qU = (0, PU.useMemo)((() => {
          return null === LU ? null : {
            flames: (UU = eU, uU = bU, Array.from({
              length: 26 + 6 * UU + (uU ? 20 : 0)
            }, ((UU, uU) => {
              const FU = uU < 6,
                tU = Math.random() * Math.PI * 2,
                aU = FU ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                gU = Math.cos(tU) * aU,
                pU = Math.sin(tU) * aU - 2 - 3 * Math.random(),
                nU = Math.random(),
                [NU, dU, AU] = FU ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : nU < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : nU < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [nU < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": NU,
                "--x0": `${(.15*gU).toFixed(2)}rem`,
                "--y0": `${(.15*pU).toFixed(2)}rem`,
                "--x": `${gU.toFixed(2)}rem`,
                "--y": `${pU.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${dU.toFixed(2)}rem`,
                "--duration": `${Math.round(AU)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: TF(eU, bU)
          };
          var UU, uU
        }), [null === LU || void 0 === LU ? void 0 : LU.id]);
      if (!nU.enabled) return null;
      const CU = nU.preview,
        vU = nU.arriving,
        iU = null !== vU && !vU.sameSword,
        sU = null !== CU && (0, Wa.jsx)(na.e, {
          itemName: CU.baseSword,
          amount: 0,
          enchantmentTier: CU.enchantmentTier
        });
      return (0, Wa.jsx)(va.c, {
        show: nU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: dU,
          onKeyDown: sa,
          children: [(0, Wa.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Jg.map(((UU, uU) => (0, Wa.jsx)("span", {
              style: UU
            }, uU)))
          }), (0, Wa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: NU("skyblockGame:forgeTitle")
              }), (0, Wa.jsx)("p", {
                children: NU("skyblockGame:forgeIntro")
              })]
            }), (0, Wa.jsx)(ia.n, {
              onClick: pU.dismiss
            })]
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Wa.jsx)("div", {
              ref: AU,
              className: ta()("SkyblockForgeSlots", {
                Locked: null !== LU
              }),
              children: nU.slots.map((UU => (0, Wa.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Wa.jsx)("h3", {
                  children: UU.label
                }), (0, Wa.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: UU.parts.map((uU => (0, Wa.jsx)("button", {
                    type: "button",
                    className: ta()("SkyblockForgePart", {
                      Selected: uU.selected,
                      Missing: uU.placeholder
                    }),
                    disabled: uU.placeholder,
                    title: uU.placeholder ? NU("skyblockGame:forgePickParts") : uU.itemName,
                    "aria-pressed": uU.selected,
                    onClick: () => {
                      pU.select(UU.kind, uU.material)
                    },
                    children: (0, Wa.jsx)(na.e, {
                      itemName: uU.itemName,
                      amount: uU.owned
                    })
                  }, uU.material)))
                })]
              }, UU.kind)))
            }), (0, Wa.jsxs)("div", {
              className: ta()("SkyblockForgeAnvil", {
                Named: null === CU || void 0 === CU ? void 0 : CU.named
              }),
              style: {
                "--tier": null === CU ? "transparent" : WU.nb[CU.enchantmentTier]
              },
              children: [(0, Wa.jsxs)("div", {
                className: ta()("SkyblockForgeAltar", {
                  Forging: null !== LU
                }),
                style: null === LU ? void 0 : zg,
                children: [(0, Wa.jsxs)("div", {
                  className: ta()("SkyblockForgeMount", {
                    Arrive: null !== vU
                  }),
                  children: [null === CU && (0, Wa.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Wa.jsx)(na.e, {
                      itemName: nU.unformedSword,
                      amount: 0
                    })
                  }), null !== CU && (0, Wa.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== CU && null === LU && (0, Wa.jsx)("div", {
                    ref: KU,
                    className: "SkyblockForgeFloat",
                    children: (0, Wa.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: sU
                    })
                  }), null !== CU && (0, Wa.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: OF.map(((UU, uU) => (0, Wa.jsx)("span", {
                      className: ta()({
                        Rune: "" !== UU.rune
                      }),
                      style: UU.style,
                      children: UU.rune
                    }, uU)))
                  }), null !== LU && null !== qU && (0, Wa.jsxs)(Wa.Fragment, {
                    children: [(0, Wa.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Wa.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: qU.flames.map(((UU, uU) => (0, Wa.jsx)("span", {
                        style: UU
                      }, uU)))
                    }), (0, Wa.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: xU.current,
                      children: (0, Wa.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: sU
                      })
                    }), (0, Wa.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Wa.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (eU >= 4 || bU) && (0, Wa.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Wa.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: qU.sparks.map(((UU, uU) => (0, Wa.jsx)("span", {
                        style: UU
                      }, uU)))
                    }), (0, Wa.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Wa.jsx)("p", {
                  className: ta()("SkyblockForgeStatus", null === (aU = nU.status) || void 0 === aU ? void 0 : aU.tone),
                  children: null === (gU = nU.status) || void 0 === gU ? void 0 : gU.text
                })]
              }), null === CU && (0, Wa.jsx)("p", {
                className: ta()("SkyblockForgeName Waiting", {
                  ArriveText: iU
                }),
                children: NU(nU.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== CU && (0, Wa.jsx)("h3", {
                ref: oU,
                className: ta()("SkyblockForgeName", {
                  ArriveText: iU
                }),
                title: CU.name,
                children: CU.name
              }), (null === CU || void 0 === CU ? void 0 : CU.named) && (0, Wa.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: NU("skyblockGame:forgeSecret")
              }), (0, Wa.jsxs)(ia.w, {
                className: "SkyblockForgeButton",
                disabled: !nU.canForge,
                title: null === CU ? void 0 : NU("skyblockGame:forgeCoalOwned", {
                  owned: String(nU.coalOwned)
                }),
                onClick: () => {
                  xU.current = function(UU) {
                    const uU = null === UU ? "none" : getComputedStyle(UU).transform,
                      FU = new DOMMatrixReadOnly("none" === uU ? void 0 : uU);
                    return {
                      "--settle-y": `${FU.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(FU.b,FU.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(KU.current), wF(), pU.forge(!(0, Su.e)())
                },
                children: [NU("skyblockGame:forgeButton"), null !== CU && (0, Wa.jsxs)("span", {
                  className: ta()("SkyblockForgeCost", {
                    Short: CU.coalShort
                  }),
                  children: [(0, Wa.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Wa.jsx)(na.e, {
                      itemName: QF.e,
                      amount: 0
                    })
                  }), CU.coalCost]
                })]
              })]
            }), (0, Wa.jsxs)("div", {
              className: ta()("SkyblockForgeDetails", {
                Named: null === CU || void 0 === CU ? void 0 : CU.named
              }),
              children: [(0, Wa.jsx)("p", {
                className: ta()("SkyblockForgeLore", {
                  ArriveText: iU
                }),
                title: null === CU || void 0 === CU ? void 0 : CU.lore,
                children: null === CU || void 0 === CU ? void 0 : CU.lore
              }), (0, Wa.jsxs)("dl", {
                className: ta()("SkyblockForgeStats", {
                  ArriveText: iU
                }),
                children: [null === CU && cg.map((UU => (0, Wa.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Wa.jsx)("dt", {
                    children: NU(UU)
                  }), (0, Wa.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, UU))), null === CU || void 0 === CU ? void 0 : CU.stats.map((UU => (0, Wa.jsxs)("div", {
                  className: ta()("SkyblockForgeStat", {
                    Better: UU.better
                  }),
                  children: [(0, Wa.jsx)("dt", {
                    children: UU.label
                  }), (0, Wa.jsx)("dd", {
                    children: UU.value
                  })]
                }, UU.label)))]
              }), (0, Wa.jsx)("ul", {
                className: ta()("SkyblockForgeEffects", {
                  ArriveText: iU
                }),
                children: null === CU || void 0 === CU ? void 0 : CU.effects.map((UU => (0, Wa.jsx)("li", {
                  children: UU
                }, UU)))
              })]
            })]
          })]
        })
      })
    }
    var jg = FU(42013);

    function Qg(UU) {
      let {
        itemName: uU,
        amount: FU,
        owned: tU
      } = UU;
      return (0, Wa.jsxs)("span", {
        className: ta()("SmugglerPackPrice", {
          Short: FU > tU
        }),
        children: [(0, Wa.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Wa.jsx)(na.e, {
            itemName: uU,
            amount: 0
          })
        }), (0, Wa.jsx)("span", {
          children: (0, da.g)(FU)
        })]
      })
    }

    function rg(UU, uU) {
      return uU.justBought ? UU.justBought : uU.soldOut ? UU.soldOut : UU.buy
    }

    function Ig(UU) {
      let {
        keys: uU,
        deal: FU,
        pending: tU,
        boughtCount: aU,
        onBuy: gU
      } = UU;
      const {
        t: pU
      } = (0, Aa.C)(), nU = function(UU) {
        return UU.prices.every((UU => {
          let {
            amount: uU,
            owned: FU
          } = UU;
          return uU <= FU
        }))
      }(FU);
      return (0, Wa.jsxs)("div", {
        className: ta()("SmugglerPackPocket", {
          Bought: FU.justBought,
          Unaffordable: !nU,
          SoldOut: FU.soldOut && !FU.justBought
        }),
        children: [(0, Wa.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Wa.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Wa.jsx)(na.e, {
            itemName: FU.itemName,
            amount: 0,
            enchantmentTier: FU.enchantmentTier
          }), FU.amount > 1 && (0, Wa.jsx)("span", {
            className: "SmugglerPackAmount",
            children: pU(uU.amount, {
              amount: FU.amount
            })
          })]
        }), (0, Wa.jsx)("h3", {
          children: FU.displayName
        }), (0, Wa.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Wa.jsx)("div", {
            className: "SmugglerPackPrices",
            children: FU.prices.map((UU => (0, Wa.jsx)(Qg, {
              ...UU
            }, UU.itemName)))
          }), (0, Wa.jsx)(ia.f, {
            className: "SmugglerPackBuy",
            disabled: FU.soldOut || !nU || tU,
            onClick: () => {
              gU(FU.slot)
            },
            children: pU(rg(uU, FU))
          })]
        })]
      }, FU.justBought ? aU : 0)
    }

    function kg(UU) {
      let {
        keys: uU,
        open: FU,
        onDismiss: tU,
        wallet: aU,
        deals: gU,
        rotatesAtMs: pU,
        status: nU,
        pending: NU,
        boughtCount: dU,
        onBuy: AU,
        panelRef: oU,
        onKeyDown: WU
      } = UU;
      const {
        t: KU
      } = (0, Aa.C)(), xU = (0, jg.c)(uU, pU, FU);
      return (0, Wa.jsx)(va.c, {
        show: FU,
        close: tU,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: oU,
          onKeyDown: WU,
          children: [(0, Wa.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Wa.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Wa.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "smugglerPackTitle",
                children: KU(uU.title)
              }), (0, Wa.jsx)("p", {
                children: KU(uU.intro)
              })]
            }), (0, Wa.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Wa.jsx)("div", {
                className: "SmugglerPackWallet",
                children: aU.map((UU => {
                  let {
                    itemName: uU,
                    amount: FU
                  } = UU;
                  return (0, Wa.jsx)(Qg, {
                    itemName: uU,
                    amount: FU,
                    owned: FU
                  }, uU)
                }))
              }), (0, Wa.jsx)(ia.n, {
                onClick: tU
              })]
            })]
          }), (0, Wa.jsx)("div", {
            className: "SmugglerPackPockets",
            children: gU.map((UU => (0, Wa.jsx)(Ig, {
              keys: uU,
              deal: UU,
              pending: NU,
              boughtCount: dU,
              onBuy: AU
            }, UU.slot)))
          }), (0, Wa.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Wa.jsx)("span", {
              className: "SmugglerPackRotates",
              children: xU
            }), null !== nU && (0, Wa.jsx)("span", {
              className: ta()("SmugglerPackStatus", nU.tone),
              children: nU.text
            })]
          })]
        })
      })
    }
    const Bg = "Doom Rivet",
      Mg = "Doom Crest",
      Xg = {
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

    function Rg(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(Ut, uU.getSnapshot()),
        tU = Ga();
      return FU.enabled ? (0, Wa.jsx)(kg, {
        keys: Xg,
        open: FU.open,
        onDismiss: uU.dismiss,
        wallet: [{
          itemName: Bg,
          amount: FU.rivetsOwned
        }, {
          itemName: Mg,
          amount: FU.crestsOwned
        }],
        deals: FU.deals.map((UU => ({
          ...UU,
          prices: [{
            itemName: Bg,
            amount: UU.rivets,
            owned: FU.rivetsOwned
          }, {
            itemName: Mg,
            amount: UU.crests,
            owned: FU.crestsOwned
          }].filter((UU => {
            let {
              amount: uU
            } = UU;
            return uU > 0
          }))
        }))),
        rotatesAtMs: FU.rotatesAtMs,
        status: FU.status,
        pending: FU.pending,
        boughtCount: FU.boughtCount,
        onBuy: uU.buy,
        panelRef: tU,
        onKeyDown: sa
      }) : null
    }

    function fg(UU) {
      let {
        phase: uU,
        className: FU
      } = UU;
      return (0, Wa.jsx)("span", {
        className: ta()("SkyblockMoon", `Moon-${uU}`, FU),
        "aria-hidden": "true"
      })
    }

    function lg(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(tt, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)();
      return FU.enabled ? (0, Wa.jsx)(ga.g, {
        placement: "statBars",
        children: (0, Wa.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: ta()("SkyblockPassageChip", FU.open && "Open"),
          "aria-label": tU("skyblockGame:passageChipLabel", {
            phase: FU.phaseName
          }),
          title: tU("skyblockGame:passageChipLabel", {
            phase: FU.phaseName
          }),
          onMouseDown: UU => {
            UU.preventDefault()
          },
          onClick: uU.toggle,
          children: (0, Wa.jsx)(fg, {
            phase: FU.phase
          }, FU.phase)
        })
      }) : null
    }

    function Og(UU) {
      let {
        fish: uU
      } = UU;
      return (0, Wa.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Wa.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Wa.jsx)(na.e, {
            itemName: uU.itemName,
            amount: 0
          })
        }), (0, Wa.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: uU.displayName
          }), (0, Wa.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: uU.where
          })]
        })]
      })
    }

    function Tg(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(tt, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)(),
        aU = Ga();
      return FU.enabled ? (0, Wa.jsx)(va.c, {
        show: FU.open,
        close: uU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: aU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Wa.jsx)(fg, {
              phase: FU.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: tU("skyblockGame:passageTitle")
              }), (0, Wa.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: FU.phaseName
              })]
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              onClick: uU.dismiss
            })]
          }), (0, Wa.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: tU("skyblockGame:passageIntro")
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Wa.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Wa.jsx)("h3", {
                children: tU("skyblockGame:passageVisiting")
              }), (0, Wa.jsx)("ul", {
                className: "SkyblockPassageList",
                children: FU.visitors.map((UU => (0, Wa.jsx)(Og, {
                  fish: UU
                }, UU.itemName)))
              })]
            }), (0, Wa.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== FU.resting && (0, Wa.jsxs)(Wa.Fragment, {
                children: [(0, Wa.jsx)("h3", {
                  children: tU("skyblockGame:passageResting")
                }), (0, Wa.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Wa.jsx)(Og, {
                    fish: FU.resting
                  })
                })]
              }), (0, Wa.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Wa.jsx)(fg, {
                  phase: FU.nextPhase
                }), (0, Wa.jsx)("span", {
                  children: FU.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Hg() {
      return (0, Wa.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((UU => (0, Wa.jsx)("i", {
          style: {
            "--sparkle-index": UU
          }
        }, UU)))
      })
    }

    function mg(UU) {
      var uU;
      let {
        charm: FU,
        view: tU,
        controller: aU
      } = UU;
      const {
        t: gU
      } = (0, Aa.C)(), pU = tU.shop, nU = (null === (uU = tU.sparkle) || void 0 === uU ? void 0 : uU.id) === FU.id;
      return (0, Wa.jsxs)("li", {
        className: ta()("SkyblockLampLightCharm", FU.owned && "Owned", FU.socketed && "Socketed"),
        children: [nU && (0, Wa.jsx)(Hg, {}, tU.sparkle.count), (0, Wa.jsx)("h4", {
          children: FU.name
        }), (0, Wa.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: FU.effect
        }), (0, Wa.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: FU.lines.map((UU => (0, Wa.jsxs)("li", {
            className: ta()("SkyblockLampLightOddsLine", "better" === UU.tone ? "Better" : "worse" === UU.tone ? "Worse" : "Same"),
            children: [(0, Wa.jsx)("span", {
              className: "Before",
              children: UU.before
            }), (0, Wa.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Wa.jsx)("span", {
              className: "After",
              children: UU.after
            })]
          }, UU.label)))
        }), (0, Wa.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: FU.owned ? FU.socketed ? (0, Wa.jsxs)(Wa.Fragment, {
            children: [(0, Wa.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: gU("skyblockGame:lampLightSocketed")
            }), (0, Wa.jsx)(ia.bb, {
              disabled: !tU.canCommand,
              ariaLabel: gU("skyblockGame:lampLightRemoveLabel", {
                charm: FU.name
              }),
              onClick: () => {
                aU.socket(null)
              },
              children: gU("skyblockGame:lampLightRemove")
            })]
          }) : (0, Wa.jsx)(ia.f, {
            disabled: !tU.canCommand || !pU.heldRod,
            ariaLabel: gU("skyblockGame:lampLightSocketLabel", {
              charm: FU.name
            }),
            onClick: () => {
              aU.socket(FU.id)
            },
            children: gU("skyblockGame:lampLightSocket")
          }) : (0, Wa.jsx)(ia.f, {
            disabled: !tU.canCommand || !FU.affordable,
            ariaLabel: gU("skyblockGame:lampLightBuyLabel", {
              item: FU.name,
              cost: FU.cost
            }),
            onClick: () => {
              aU.buy(FU.id)
            },
            children: FU.cost
          })
        })]
      })
    }

    function wg(UU) {
      var uU;
      let {
        tint: FU,
        view: tU,
        controller: aU
      } = UU;
      const {
        t: gU
      } = (0, Aa.C)();
      return (0, Wa.jsxs)("li", {
        className: ta()("SkyblockLampLightTint", FU.wearing && "Wearing"),
        style: {
          "--tint-colour": FU.colour
        },
        children: [(null === (uU = tU.sparkle) || void 0 === uU ? void 0 : uU.id) === FU.id && (0, Wa.jsx)(Hg, {}, tU.sparkle.count), (0, Wa.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Wa.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: FU.name
        }), FU.wearing ? (0, Wa.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: gU("skyblockGame:lampLightWearing")
        }) : (0, Wa.jsx)(ia.f, {
          disabled: !tU.canCommand || !FU.owned && !FU.affordable,
          ariaLabel: FU.owned ? gU("skyblockGame:lampLightWearLabel", {
            tint: FU.name
          }) : gU("skyblockGame:lampLightBuyLabel", {
            item: FU.name,
            cost: FU.cost
          }),
          onClick: () => {
            FU.owned ? aU.wearTint(FU.id) : aU.buy(FU.id)
          },
          children: FU.owned ? gU("skyblockGame:lampLightWear") : FU.cost
        })]
      })
    }

    function Yg(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(bt, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)(),
        aU = FU.shop;
      return (0, Wa.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Wa.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: FU.balance
          }), (0, Wa.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": FU.releasing,
            className: ta()("SkyblockLampLightSwitch", FU.releasing && "On"),
            disabled: FU.releasing ? "ready" !== FU.status : !FU.canCommand,
            onClick: () => {
              uU.setRelease(!FU.releasing)
            },
            children: [(0, Wa.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Wa.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), tU("skyblockGame:lampLightRelease")]
          }), (0, Wa.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: tU("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== FU.notice && (0, Wa.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: FU.notice
        }), null !== aU && (0, Wa.jsxs)(Wa.Fragment, {
          children: [(0, Wa.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Wa.jsx)("h3", {
              children: tU("skyblockGame:lampLightCharms")
            }), (0, Wa.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: aU.oddsFor
            }), (0, Wa.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((UU => (0, Wa.jsx)("button", {
                type: "button",
                "aria-pressed": FU.situation === UU,
                className: ta()("SkyblockLampLightSituation", FU.situation === UU && "Selected"),
                onClick: () => {
                  uU.setSituation(UU)
                },
                children: tU("open" === UU ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, UU)))
            })]
          }), !aU.heldRod && (0, Wa.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: tU("skyblockGame:lampLightHoldRod")
          }), (0, Wa.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: aU.charms.map((UU => (0, Wa.jsx)(mg, {
              charm: UU,
              view: FU,
              controller: uU
            }, UU.id)))
          }), (0, Wa.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Wa.jsx)("h3", {
              children: tU("skyblockGame:lampLightTints")
            })
          }), (0, Wa.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Wa.jsxs)("li", {
              className: ta()("SkyblockLampLightTint", "Islands", aU.wearingIslandColours && "Wearing"),
              children: [(0, Wa.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Wa.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: tU("skyblockGame:lampLightIslandColours")
              }), aU.wearingIslandColours ? (0, Wa.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: tU("skyblockGame:lampLightWearing")
              }) : (0, Wa.jsx)(ia.f, {
                disabled: !FU.canCommand,
                ariaLabel: tU("skyblockGame:lampLightWearLabel", {
                  tint: tU("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  uU.wearTint(null)
                },
                children: tU("skyblockGame:lampLightWear")
              })]
            }), aU.tints.map((UU => (0, Wa.jsx)(wg, {
              tint: UU,
              view: FU,
              controller: uU
            }, UU.id)))]
          })]
        })]
      })
    }

    function Vg(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(bt, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)();
      return FU.releasing ? (0, Wa.jsx)(ga.g, {
        children: (0, Wa.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            uU.setRelease(!1)
          },
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Wa.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [tU("skyblockGame:lampLightReleasing"), " \xb7 ", FU.balance]
          }), (0, Wa.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: tU("skyblockGame:lampLightKeepCatches")
          }), null !== FU.gained && (0, Wa.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: FU.gained.text
          }, FU.gained.count)]
        })
      }) : null
    }

    function Dg(UU) {
      let {
        island: uU,
        view: FU,
        aim: tU
      } = UU;
      const {
        t: aU
      } = (0, Aa.C)(), gU = uU.featuredFish;
      return (0, Wa.jsxs)("li", {
        className: ta()("SkyblockKeepersChairIsland", `Island-${uU.id}`, uU.favoured && "Aimed", !uU.relit && "Dark"),
        children: [(0, Wa.jsx)("h3", {
          children: uU.name
        }), uU.relit && null !== gU ? (0, Wa.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: aU("skyblockGame:keepersChairTideNotice")
          }), (0, Wa.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Wa.jsx)(na.e, {
              itemName: gU.itemName,
              amount: 0
            })
          }), (0, Wa.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: gU.displayName
          })]
        }) : (0, Wa.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Wa.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: aU("skyblockGame:keepersChairDark")
          })
        }), uU.relit && (uU.favoured ? (0, Wa.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: aU("skyblockGame:keepersChairAimed")
        }) : (0, Wa.jsx)(ia.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !FU.canAim,
          ariaLabel: aU("skyblockGame:keepersChairAimLabel", {
            island: uU.name
          }),
          onClick: () => {
            tU(uU.id)
          },
          children: aU("skyblockGame:keepersChairAim")
        }))]
      }, uU.favoured ? FU.aimedCount : 0)
    }

    function Up(UU) {
      let {
        controller: uU,
        lampLight: FU
      } = UU;
      const tU = (0, oa.h)(dt, uU.getSnapshot()),
        aU = (0, oa.h)(bt, FU.getSnapshot()),
        [gU, pU] = (0, PU.useState)("lamp"),
        {
          t: nU
        } = (0, Aa.C)(),
        NU = Ga();
      if (!tU.enabled) return null;
      const dU = "light" === gU && aU.enabled;
      return (0, Wa.jsx)(va.c, {
        show: tU.open,
        close: uU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: ta()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", dU && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: NU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: nU("skyblockGame:keepersChairTitle")
              }), (0, Wa.jsx)("p", {
                children: nU(dU ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              ariaLabel: nU("skyblockGame:keepersChairClose"),
              onClick: uU.dismiss
            })]
          }), aU.enabled && (0, Wa.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((UU => (0, Wa.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === UU === dU,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === UU === dU ? "true" : void 0,
              className: ta()("SkyblockKeepersChairTab", "light" === UU === dU && "Selected"),
              onClick: () => {
                pU(UU)
              },
              children: [nU("lamp" === UU ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === UU && (0, Wa.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: aU.balance
              })]
            }, UU)))
          }), dU ? (0, Wa.jsx)(Yg, {
            controller: FU
          }) : (0, Wa.jsx)(Fp, {
            view: tU,
            controller: uU
          })]
        })
      })
    }

    function Fp(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, Aa.C)();
      return (0, Wa.jsxs)(Wa.Fragment, {
        children: [(0, Wa.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: uU.islands.map((UU => (0, Wa.jsx)(Dg, {
            island: UU,
            view: uU,
            aim: FU.aim
          }, UU.id)))
        }), null !== uU.almanac && (0, Wa.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: tU("skyblockGame:passageTitle")
          }), (0, Wa.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Wa.jsx)(fg, {
              phase: uU.almanac.phase
            }), uU.almanac.phaseName]
          }), (0, Wa.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Wa.jsx)(fg, {
              phase: uU.almanac.nextPhase
            }), uU.almanac.next]
          })]
        }), (0, Wa.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: tU("skyblockGame:keepersChairFavour")
          }), uU.aimed && (0, Wa.jsx)(ia.bb, {
            className: "SkyblockKeepersChairRest",
            disabled: !uU.canAim,
            onClick: () => {
              FU.aim(null)
            },
            children: tU("skyblockGame:keepersChairRest")
          })]
        }), null !== uU.status && (0, Wa.jsx)("p", {
          className: ta()("SkyblockKeepersChairStatus", "refused" === uU.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: uU.status.text
        })]
      })
    }

    function tp(UU) {
      let {
        controller: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)(), tU = (0, oa.h)(ot, uU.getSnapshot());
      if (!tU.enabled) return null;
      const aU = tU.freshCount > 0 ? FU("skyblockGame:reachLogOpenNews", {
        count: tU.freshCount
      }) : FU("skyblockGame:reachLogOpen");
      return (0, Wa.jsx)(ga.g, {
        placement: "statBars",
        children: (0, Wa.jsxs)("button", {
          type: "button",
          className: ta()("SkyblockReachLogButton", tU.freshCount > 0 && "HasNews", tU.pending && "Pending"),
          "aria-label": aU,
          title: aU,
          onClick: uU.ask,
          children: [tU.news && (0, Wa.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${tU.newsToken}`), (0, Wa.jsx)("span", {
            className: ta()("SkyblockReachLogIcon", tU.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Wa.jsx)(na.e, {
              itemName: Kt,
              amount: 0
            })
          }, `icon:${tU.newsToken}`), tU.freshCount > 0 && (0, Wa.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: tU.freshCount
          })]
        })
      })
    }

    function ap(UU) {
      let {
        gift: uU
      } = UU;
      return (0, Wa.jsx)("li", {
        className: ta()("SkyblockRegularsGift", uU.given && "Given"),
        children: uU.text
      })
    }

    function gp(UU) {
      let {
        regular: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)();
      return (0, Wa.jsxs)("li", {
        className: ta()("SkyblockRegularsCard", uU.tagged ? "Tagged" : "Untagged", uU.resting && "Resting"),
        children: [(0, Wa.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: uU.fishName,
            children: (0, Wa.jsx)(na.e, {
              itemName: uU.itemName,
              amount: 0
            })
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Wa.jsx)("h3", {
              children: uU.name
            }), (0, Wa.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: uU.fishName
            })]
          })]
        }), (0, Wa.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: uU.line
        }), (0, Wa.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: uU.size
          }), uU.tagged && (0, Wa.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: uU.resting ? FU("skyblockGame:regularsResting") : uU.meetings
          })]
        }), (0, Wa.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: uU.chance
        }), (0, Wa.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: uU.gifts.map((UU => (0, Wa.jsx)(ap, {
            gift: UU
          }, UU.text)))
        }), uU.history.length > 0 && (0, Wa.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: uU.history.map(((UU, uU) => (0, Wa.jsx)("li", {
            children: UU
          }, uU)))
        })]
      })
    }

    function pp(UU) {
      let {
        controller: uU,
        island: FU
      } = UU;
      const {
        t: tU
      } = (0, Aa.C)(), aU = (0, oa.h)(rt, uU.getSnapshot()), gU = aU.islands.find((UU => UU.id === FU));
      if (!aU.enabled || void 0 === gU) return null;
      const pU = tU("skyblockGame:regularsOpen");
      return (0, Wa.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": pU,
        title: pU,
        onClick: () => {
          uU.openIsland(FU)
        },
        children: [(0, Wa.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: tU("skyblockGame:regularsTitle")
        }), gU.regulars.map((UU => (0, Wa.jsx)("span", {
          className: ta()("SkyblockRegularsStripIcon", UU.tagged && "Tagged"),
          title: UU.name,
          children: (0, Wa.jsx)(na.e, {
            itemName: UU.itemName,
            amount: 0
          })
        }, UU.id)))]
      })
    }

    function np(UU) {
      var uU;
      let {
        controller: FU
      } = UU;
      const tU = (0, oa.h)(rt, FU.getSnapshot()),
        {
          t: aU
        } = (0, Aa.C)(),
        gU = Ga();
      if (!tU.enabled) return null;
      const pU = null !== (uU = tU.islands.find((UU => UU.id === tU.selected))) && void 0 !== uU ? uU : null;
      return (0, Wa.jsx)(va.c, {
        show: tU.open,
        close: FU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: gU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: aU("skyblockGame:regularsTitle")
              }), (0, Wa.jsx)("p", {
                children: aU("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              onClick: FU.dismiss
            })]
          }), (0, Wa.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: tU.islands.map((UU => {
              const uU = UU.id === tU.selected;
              return (0, Wa.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": uU,
                "data-pad-tab": !0,
                "data-pad-selected": uU ? "true" : void 0,
                className: ta()("SkyblockReachLogTab", `Island-${UU.id}`, uU && "Selected", UU.charm.given && "GoldPage"),
                onClick: () => {
                  FU.selectIsland(UU.id)
                },
                children: (0, Wa.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: UU.name
                })
              }, UU.id)
            }))
          }), (0, Wa.jsxs)("div", {
            className: ta()("SkyblockRegularsPage", null !== pU && `Island-${pU.id}`),
            role: "tabpanel",
            children: [(0, Wa.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: aU("skyblockGame:regularsHow")
            }), null !== pU && (0, Wa.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: pU.regulars.map((UU => (0, Wa.jsx)(gp, {
                regular: UU
              }, UU.id)))
            })]
          }), null !== pU && (0, Wa.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Wa.jsx)("span", {
              className: ta()("SkyblockRegularsCharm", pU.charm.given && "Given"),
              children: pU.charm.text
            })
          })]
        })
      })
    }
    const Np = [{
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
      dp = Array.from({
        length: 6
      }, ((UU, uU) => ({
        "--x": `${(88*(.618034*uU%1)).toFixed(1)}%`,
        "--y": `${(10+37*uU%70).toFixed(1)}%`,
        "--size": 7 + uU % 3 * 3 + "rem",
        "--drift-x": 3 * (uU % 3 - 1) + "rem",
        "--drift-y": 2 * (uU % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + uU % 4 * 3 + "s",
        "--delay": 2.5 * -uU + "s"
      }))),
      Ap = Array.from({
        length: 14
      }, ((UU, uU) => ({
        "--left": `${(3+94*((.618034*uU+.3)%1)).toFixed(1)}%`,
        "--size": 4 + uU % 4 * 2 + "px",
        "--sway": uU % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*uU%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*uU%12).toFixed(2)}s`
      }))),
      op = (0, PU.memo)((function(UU) {
        let {
          island: uU
        } = UU;
        return (0, Wa.jsxs)("div", {
          className: ta()("SkyblockReachLogDepths", null !== uU && `Island-${uU}`),
          "aria-hidden": "true",
          children: [Np.map(((UU, uU) => (0, Wa.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: UU
          }, `shaft${uU}`))), dp.map(((UU, uU) => (0, Wa.jsx)("span", {
            className: ta()("SkyblockReachLogMote", uU % 2 === 1 && "Violet"),
            style: UU
          }, `mote${uU}`))), Ap.map(((UU, uU) => (0, Wa.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: UU
          }, `bubble${uU}`)))]
        })
      })),
      Wp = 100;

    function Kp(UU) {
      let {
        view: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)();
      if (null === uU || 0 === uU.total) return null;
      const tU = Wp * uU.aspect,
        aU = FU("skyblockGame:hiddenWatersCount", {
          found: uU.found,
          total: uU.total
        });
      return (0, Wa.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${FU("skyblockGame:hiddenWatersTitle")}: ${aU}`,
        children: [(0, Wa.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${tU}`,
          "aria-hidden": "true",
          children: [uU.islands.map(((UU, uU) => (0, Wa.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (UU.left + UU.width / 2) * Wp,
            cy: (UU.top + UU.height / 2) * tU,
            rx: UU.width / 2 * Wp,
            ry: UU.height / 2 * tU
          }, uU))), uU.pins.map(((UU, uU) => (0, Wa.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: UU.left * Wp,
            cy: UU.top * tU,
            r: 13
          }, uU)))]
        }), (0, Wa.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: FU("skyblockGame:hiddenWatersTitle")
          }), (0, Wa.jsx)("span", {
            className: uU.found === uU.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: aU
          })]
        })]
      })
    }

    function xp(UU) {
      let {
        view: uU,
        island: FU
      } = UU;
      const {
        t: tU
      } = (0, Aa.C)(), aU = null === uU || void 0 === uU ? void 0 : uU.glimpses.get(FU);
      return void 0 === aU || 0 === aU.length ? null : (0, Wa.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Wa.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: tU("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Wa.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: aU.map((UU => (0, Wa.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Wa.jsx)(na.e, {
              itemName: UU,
              amount: 0
            })
          }, UU)))
        })]
      })
    }
    const Lp = ["Bronze", "Silver", "Gold"],
      ep = [{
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
      bp = ep.slice(0, 2);

    function qp(UU) {
      return UU ? ep : bp
    }

    function Cp(UU) {
      let {
        fish: uU,
        letGoShown: FU
      } = UU;
      const {
        t: tU
      } = (0, Aa.C)();
      return (0, Wa.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Lp.map(((UU, FU) => {
          const aU = FU < uU.marks;
          return (0, Wa.jsx)("span", {
            className: ta()("SkyblockReachLogPip", UU, aU && "Earned", aU && uU.fresh && FU === uU.marks - 1 && "Newest"),
            title: tU(Wt[FU])
          }, UU)
        })), (0, Wa.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), qp(FU).map(((UU, FU) => (0, Wa.jsx)("span", {
          className: ta()("SkyblockReachLogRibbon", UU.className, !0 === uU.ribbons[FU] && "Earned"),
          title: tU(UU.titleKey)
        }, UU.className)))]
      })
    }

    function vp(UU) {
      let {
        letGoShown: uU,
        haloShown: FU
      } = UU;
      const {
        t: tU
      } = (0, Aa.C)();
      return (0, Wa.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Wa.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tU("skyblockGame:reachLogMarks"),
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), tU("skyblockGame:reachLogLegendMarks")]
        }), qp(uU).map((UU => (0, Wa.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tU(UU.titleKey),
          children: [(0, Wa.jsx)("span", {
            className: ta()("SkyblockReachLogRibbon", UU.className, "Earned")
          }), tU(UU.legendKey)]
        }, UU.className))), (0, Wa.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tU("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), tU("skyblockGame:reachLogLegendGlimmer")]
        }), FU && (0, Wa.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tU("skyblockGame:reachLogHaloTitle"),
          children: [(0, Wa.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), tU("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function ip(UU) {
      let {
        returner: uU
      } = UU;
      return (0, Wa.jsxs)("div", {
        className: ta()("SkyblockReachLogReturner", uU.back && "Back"),
        children: [(0, Wa.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Wa.jsx)(na.e, {
            itemName: uU.itemName,
            amount: 0
          })
        }), (0, Wa.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: uU.line
        })]
      })
    }

    function sp(UU) {
      let {
        fish: uU,
        letGoShown: FU
      } = UU;
      const {
        t: tU
      } = (0, Aa.C)();
      return (0, Wa.jsxs)("li", {
        className: ta()("SkyblockReachLogCard", uU.caught ? "Caught" : "Unknown", uU.marks >= 3 && "GoldCard", uU.fresh && "Fresh", uU.visitor && "Visitor"),
        children: [uU.visitor && (0, Wa.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: tU("skyblockGame:reachLogVisitor")
        }), uU.fresh && Array.from({
          length: 4
        }, ((UU, uU) => (0, Wa.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, uU))), (0, Wa.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [uU.halo && (0, Wa.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: tU("skyblockGame:reachLogHaloTitle")
          }), (0, Wa.jsx)(na.e, {
            itemName: uU.itemName,
            amount: 0
          }), uU.glimmer && (0, Wa.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: tU("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Wa.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: uU.name
        }), (0, Wa.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: uU.chance
        }), (0, Wa.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: uU.best
        }), (0, Wa.jsx)(Cp, {
          fish: uU,
          letGoShown: FU
        })]
      })
    }

    function Gp(UU) {
      let {
        page: uU,
        letGoShown: FU,
        hiddenWaters: tU
      } = UU;
      const {
        t: aU
      } = (0, Aa.C)();
      return uU.awake ? (0, Wa.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: uU.fish.map((UU => (0, Wa.jsx)(sp, {
          fish: UU,
          letGoShown: FU
        }, UU.itemName)))
      }) : (0, Wa.jsxs)(Wa.Fragment, {
        children: [(0, Wa.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: aU("skyblockGame:reachLogAsleep")
        }), (0, Wa.jsx)(xp, {
          view: tU,
          island: uU.id
        })]
      })
    }

    function Pp(UU) {
      var uU, FU;
      let {
        controller: tU,
        regulars: aU,
        hiddenWaters: gU
      } = UU;
      const pU = (0, oa.h)(ot, tU.getSnapshot()),
        nU = function(UU) {
          return (0, oa.h)(Xt, UU.getSnapshot())
        }(gU),
        NU = (0, oa.h)(rt, aU.getSnapshot()),
        {
          t: dU
        } = (0, Aa.C)(),
        AU = Ga();
      if (!pU.enabled) return null;
      const oU = null !== (uU = pU.pages.find((UU => UU.id === pU.selected))) && void 0 !== uU ? uU : null;
      return (0, Wa.jsx)(va.c, {
        show: pU.open,
        close: tU.dismiss,
        togglePointerLock: !1,
        className: ta()("SkyblockSkillsOverlay", NU.open && "SkyblockReachLogUnderLedger"),
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: AU,
          onKeyDown: sa,
          children: [(0, Wa.jsx)(op, {
            island: null !== (FU = null === oU || void 0 === oU ? void 0 : oU.id) && void 0 !== FU ? FU : null
          }), (0, Wa.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: dU("skyblockGame:reachLogTitle")
              }), (0, Wa.jsx)("p", {
                children: dU("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Wa.jsx)(Kp, {
              view: nU
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              onClick: tU.dismiss
            })]
          }), (0, Wa.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: pU.pages.map((UU => {
              const uU = UU.id === pU.selected,
                FU = UU.fish.some((UU => UU.fresh));
              return (0, Wa.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": uU,
                "data-pad-tab": !0,
                "data-pad-selected": uU ? "true" : void 0,
                className: ta()("SkyblockReachLogTab", `Island-${UU.id}`, uU && "Selected", !UU.awake && "Asleep", UU.gold && "GoldPage", FU && "HasNews"),
                onClick: () => {
                  tU.selectPage(UU.id)
                },
                children: [(0, Wa.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: UU.name
                }), UU.awake && (0, Wa.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: dU("skyblockGame:reachLogCaughtCount", {
                    caught: UU.caught,
                    total: UU.total
                  })
                })]
              }, UU.id)
            }))
          }), (0, Wa.jsxs)("div", {
            className: ta()("SkyblockReachLogPage", null !== oU && `Island-${oU.id}`),
            role: "tabpanel",
            children: [null !== oU && (0, Wa.jsx)(Gp, {
              page: oU,
              letGoShown: pU.letGoShown,
              hiddenWaters: nU
            }), !0 === (null === oU || void 0 === oU ? void 0 : oU.awake) && null !== oU.returner && (0, Wa.jsx)(ip, {
              returner: oU.returner
            }), !0 === (null === oU || void 0 === oU ? void 0 : oU.awake) && (0, Wa.jsx)(pp, {
              controller: aU,
              island: oU.id
            })]
          }), (0, Wa.jsx)("footer", {
            className: ta()("SkyblockReachLogFooter", null !== oU && `Island-${oU.id}`, !0 === (null === oU || void 0 === oU ? void 0 : oU.gold) && "GoldPage"),
            children: !0 === (null === oU || void 0 === oU ? void 0 : oU.gold) ? (0, Wa.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: dU("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Wa.jsxs)(Wa.Fragment, {
              children: [(0, Wa.jsx)(vp, {
                letGoShown: pU.letGoShown,
                haloShown: !0 === (null === oU || void 0 === oU ? void 0 : oU.fish.some((UU => UU.halo)))
              }), (0, Wa.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: dU("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var hp = FU(6468);

    function Ep(UU) {
      let {
        conversation: uU,
        completedLabel: FU
      } = UU;
      return (0, Wa.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Wa.jsxs)("header", {
          children: [(0, Wa.jsx)("h3", {
            children: uU.questName
          }), uU.completed && (0, Wa.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: FU
          })]
        }), uU.lines.map((UU => (0, Wa.jsx)(hp.c, {
          display: UU.display
        }, UU.key)))]
      })
    }

    function yp(UU) {
      let {
        controller: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)(), tU = (0, oa.h)(ft, uU.getSnapshot()), aU = Ga();
      if (!tU.enabled) return null;
      const gU = !tU.loading && 0 === tU.conversations.length;
      return (0, Wa.jsx)(va.c, {
        show: tU.open,
        close: uU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: aU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: FU("skyblockDialogue:title")
              }), (0, Wa.jsx)("p", {
                children: FU("skyblockDialogue:intro")
              })]
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              onClick: uU.dismiss
            })]
          }), (0, Wa.jsxs)("div", {
            className: ta()("SkyblockDialogueBody", {
              SingleColumn: null !== tU.questFocus || 0 === tU.characters.length
            }),
            children: [null === tU.questFocus && tU.characters.length > 0 && (0, Wa.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: tU.characters.map((UU => (0, Wa.jsx)(ia.f, {
                className: ta()("SkyblockDialogueCharacter", {
                  Selected: UU.selected
                }),
                onClick: () => {
                  uU.selectCharacter(UU.id)
                },
                children: (0, Wa.jsx)(Na.c, {
                  text: UU.styling
                })
              }, UU.id)))
            }), (0, Wa.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== tU.questFocus && (0, Wa.jsx)(ia.f, {
                className: "SkyblockDialogueBack",
                onClick: uU.showCharacters,
                children: FU("skyblockDialogue:allCharacters")
              }), tU.loading && (0, Wa.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: FU("skyblockDialogue:loading")
              }), gU && (0, Wa.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: FU(null === tU.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), tU.conversations.map((UU => (0, Wa.jsx)(Ep, {
                conversation: UU,
                completedLabel: tU.completedLabel
              }, UU.questId)))]
            })]
          })]
        })
      })
    }

    function cp(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(mt, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)(),
        aU = Ga();
      return FU.enabled ? (0, Wa.jsx)(va.c, {
        show: FU.open,
        close: uU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: aU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: tU("skyblockGame:autographBook")
              }), (0, Wa.jsx)("p", {
                children: tU("skyblockGame:autographBookIntro")
              })]
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              onClick: uU.dismiss
            })]
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Wa.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Wa.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Wa.jsx)("strong", {
                  children: FU.total
                }), (0, Wa.jsx)("span", {
                  children: tU("skyblockGame:autographTotal")
                })]
              }), (0, Wa.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Wa.jsx)("strong", {
                  children: FU.rankTotal
                }), (0, Wa.jsx)("span", {
                  children: tU("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === FU.entries.length ? (0, Wa.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: tU("skyblockGame:autographBookEmpty")
            }) : (0, Wa.jsx)("ul", {
              className: "SkyblockAutographList",
              children: FU.entries.map((UU => (0, Wa.jsxs)("li", {
                className: ta()("SkyblockAutograph", {
                  Ranked: null !== UU.rank
                }),
                style: null === UU.rank ? void 0 : {
                  color: UU.rank.colour
                },
                children: [null !== UU.rank && (0, Wa.jsx)(Ra.c, {
                  className: "SkyblockAutographRankIcon",
                  name: UU.rank.icon,
                  kit: (0, Ra.g)(UU.rank.icon)
                }), (0, Wa.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Wa.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: UU.name
                  }), (0, Wa.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== UU.rank && (0, Wa.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: UU.rank.label
                    }), (0, Wa.jsx)("span", {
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
    const zp = (0, PU.memo)((function(UU) {
        let {
          controller: uU
        } = UU;
        return (0, Wa.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: uU.display.mountWaypoint,
          children: [(0, Wa.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Wa.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Wa.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Wa.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Wa.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Wa.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Jp = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Sp(UU) {
      return "next" === UU.phase ? "\u2192" : Jp[UU.kind]
    }
    const Zp = (0, PU.memo)((function(UU) {
      let {
        controller: uU,
        display: FU
      } = UU;
      const tU = (0, oa.h)(Tu, uU.getNotificationSnapshot()),
        [aU, gU] = (0, PU.useState)(!1);
      return (0, oa.d)("qteStateUpdated", (UU => {
        gU(UU.isActive)
      })), (0, Wa.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (aU ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [tU && (0, Wa.jsxs)("div", {
          className: `SkyblockQuestNotification ${tU.kind} ${tU.phase}`,
          style: {
            "--quest-notification-duration": `${tU.durationMs}ms`,
            ...tU.accent && {
              "--quest-notification-accent": tU.accent
            }
          },
          children: [(0, Wa.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (tU.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Wa.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Sp(tU)
            }), tU.iconItem && (0, Wa.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Wa.jsx)(na.e, {
                itemName: tU.iconItem,
                amount: 0
              })
            })]
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Wa.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: tU.title
            }), (0, Wa.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Wa.jsx)(Qa.e, {
                text: tU.name
              })
            }), tU.description && (0, Wa.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Wa.jsx)(Qa.e, {
                text: tU.description
              })
            }), tU.reward && (0, Wa.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Wa.jsx)(Qa.e, {
                text: tU.reward
              })
            })]
          })]
        }, tU.token), (null === tU || void 0 === tU ? void 0 : tU.waypointNameKey) && (0, Wa.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": tU.waypointNameKey,
          "data-notification-token": tU.token,
          ref: FU.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${tU.token}`)]
      })
    }));

    function jp(UU) {
      const uU = parseInt(UU.replace("#", ""), 16);
      return `${uU>>16&255}, ${uU>>8&255}, ${255&uU}`
    }
    const Qp = (0, PU.memo)((function(UU) {
      let {
        controller: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)(), tU = (0, oa.h)(CF, uU.getSnapshot());
      if (!tU) return null;
      const aU = "arrival" === tU.phase;
      return (0, Wa.jsxs)("div", {
        className: ta()("SkyblockPortalTransit", {
          Departure: !aU,
          Arrival: aU
        }),
        style: {
          "--portal-rgb": jp(tU.colour),
          "--portal-duration": `${tU.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Wa.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Wa.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            uU.finishArrival(tU.token)
          }
        }), (0, Wa.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Wa.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !aU && (0, Wa.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: FU("skyblockGame:portalTransitHeading")
          }), (0, Wa.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: FU(tU.zoneNameKey)
          })]
        })]
      }, tU.token)
    }));

    function rp() {
      const UU = document.querySelector(".SkyblockHudCoins"),
        uU = null === UU || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return uU && uU.width > 0 ? {
        x: uU.left + Math.min(uU.width, 24) / 2,
        y: uU.top + uU.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Ip(UU) {
      return {
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2
      }
    }

    function kp() {
      var UU;
      const uU = null === (UU = document.querySelector(".HotBar")) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return uU && uU.width > 0 ? Ip(uU) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Bp(UU) {
      let {
        items: uU,
        origins: FU,
        target: tU
      } = UU;
      return (0, Wa.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: uU.map(((UU, uU) => {
          const aU = FU[uU];
          return (0, Wa.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${aU.x}px`,
              top: `${aU.y}px`,
              "--item-dx": tU.x - aU.x + "px",
              "--item-dy": tU.y - aU.y + "px",
              "--item-delay": 2e3 + 160 * uU + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Wa.jsx)(na.e, {
              itemName: UU.dailyRewardItemName,
              amount: 0
            })
          }, UU.dailyRewardItemName)
        }))
      })
    }

    function Mp(UU, uU) {
      const FU = -Math.PI / 2 + 1.25 * (UU / (uU - 1) * 2 - 1),
        tU = 70 + UU % 3 * 22;
      return {
        x: Math.cos(FU) * tU,
        y: Math.sin(FU) * tU * .7
      }
    }

    function Xp(UU) {
      let {
        origin: uU,
        target: FU,
        count: tU
      } = UU;
      const aU = [];
      for (let gU = 0; gU < tU; gU++) {
        const UU = Mp(gU, tU);
        aU.push((0, Wa.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${uU.x}px`,
            top: `${uU.y}px`,
            "--coin-bx": `${UU.x}px`,
            "--coin-by": `${UU.y}px`,
            "--coin-dx": FU.x - uU.x + "px",
            "--coin-dy": FU.y - uU.y + "px",
            "--coin-delay": `${hF(gU,tU)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Wa.jsx)(na.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, gU))
      }
      return (0, Wa.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: aU
      })
    }

    function Rp(UU) {
      let {
        day: uU
      } = UU;
      const FU = hU[uU - 1];
      return (0, Wa.jsxs)(Wa.Fragment, {
        children: [(0, Wa.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Wa.jsx)(na.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, da.g)(FU.dailyRewardCoins)]
        }), FU.dailyRewardItems.map((UU => (0, Wa.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Wa.jsx)(na.e, {
            itemName: UU.dailyRewardItemName,
            amount: 0
          }), "\xd7", UU.dailyRewardItemAmount]
        }, UU.dailyRewardItemName)))]
      })
    }

    function fp(UU) {
      let {
        day: uU
      } = UU;
      const FU = yU(uU);
      return (0, Wa.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: hU.map(((UU, tU) => {
          const aU = tU + 1;
          return (0, Wa.jsxs)("li", {
            className: ta()("SkyblockDailyRewardTile", {
              Claimed: aU < uU && aU !== FU,
              Today: aU === uU,
              Tomorrow: aU === FU,
              Jackpot: aU === EU
            }),
            children: [(0, Wa.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: aU
            }), (0, Wa.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Wa.jsx)(na.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, da.g)(UU.dailyRewardCoins)]
            }), UU.dailyRewardItems.map((UU => (0, Wa.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Wa.jsx)(na.e, {
                itemName: UU.dailyRewardItemName,
                amount: 0
              }), "\xd7", UU.dailyRewardItemAmount]
            }, UU.dailyRewardItemName)))]
          }, aU)
        }))
      })
    }

    function lp(UU) {
      let {
        view: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)(), tU = (0, PU.useRef)(null), aU = (0, PU.useRef)(null), [gU, pU] = (0, PU.useState)(null);
      (0, PU.useLayoutEffect)((() => {
        var UU;
        const uU = null === (UU = tU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        if (uU) {
          var FU, gU;
          const UU = Array.from(null !== (FU = null === (gU = aU.current) || void 0 === gU ? void 0 : gU.children) && void 0 !== FU ? FU : [], (UU => Ip(UU.getBoundingClientRect())));
          pU({
            origin: Ip(uU),
            target: rp(),
            itemOrigins: UU,
            itemTarget: kp()
          })
        }
      }), []);
      const nU = yU(uU.day),
        NU = function(UU, uU) {
          const [FU, tU] = (0, PU.useState)((() => (0, Su.e)() ? UU : 0));
          return (0, PU.useEffect)((() => {
            if ((0, Su.e)()) return;
            const FU = performance.now();
            let aU = 0;
            const gU = pU => {
              const nU = Math.min(Math.max((pU - FU) / uU, 0), 1);
              tU(Math.round(UU * (1 - (1 - nU) ** 3))), nU < 1 && (aU = requestAnimationFrame(gU))
            };
            return aU = requestAnimationFrame(gU), () => {
              cancelAnimationFrame(aU)
            }
          }), [UU, uU]), FU
        }(uU.coins, 450);
      return (0, Wa.jsxs)("div", {
        className: ta()("SkyblockDailyReward", {
          Jackpot: uU.day === EU
        }),
        style: {
          "--daily-duration": `${uU.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Wa.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Wa.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Wa.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Wa.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: FU("skyblockGame:dailyRewardTitle")
            }), (0, Wa.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: FU("skyblockGame:dailyRewardDay", {
                day: String(uU.day)
              })
            })]
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: tU,
            children: [(0, Wa.jsx)(na.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Wa.jsxs)("span", {
              children: ["+", (0, da.g)(NU)]
            })]
          }), uU.items.length > 0 && (0, Wa.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: aU,
            children: uU.items.map((UU => (0, Wa.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Wa.jsx)(na.e, {
                itemName: UU.dailyRewardItemName,
                amount: 0
              }), "\xd7", UU.dailyRewardItemAmount]
            }, UU.dailyRewardItemName)))
          }), (0, Wa.jsx)(fp, {
            day: uU.day
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [FU("skyblockGame:dailyRewardComeBack"), (0, Wa.jsx)(Rp, {
              day: nU
            })]
          })]
        }), null !== gU && (0, Wa.jsx)(Xp, {
          origin: gU.origin,
          target: gU.target,
          count: uU.flyingCoins
        }), null !== gU && gU.itemOrigins.length === uU.items.length && (0, Wa.jsx)(Bp, {
          items: uU.items,
          origins: gU.itemOrigins,
          target: gU.itemTarget
        })]
      })
    }
    const Op = (0, PU.memo)((function(UU) {
        let {
          controller: uU
        } = UU;
        const FU = (0, oa.h)(sF, uU.getSnapshot());
        return FU ? (0, Wa.jsx)(lp, {
          view: FU
        }, FU.token) : null
      })),
      Tp = "Gold Coin";

    function Hp(UU) {
      return 650 + 220 * UU
    }

    function mp(UU) {
      return {
        "--letter-delay": `${Hp(UU)}ms`,
        "--letter-land": `${Hp(UU)+300}ms`
      }
    }

    function wp(UU) {
      let {
        letterCount: uU
      } = UU;
      return (0, Wa.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Wa.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Wa.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Wa.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: uU
        }, ((UU, uU) => (0, Wa.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: mp(uU),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, uU)))]
      })
    }

    function Yp(UU) {
      var uU, FU, tU;
      let {
        letter: aU,
        index: gU
      } = UU;
      const {
        t: pU
      } = (0, Aa.C)(), nU = null !== (uU = null === (FU = aU.items[0]) || void 0 === FU ? void 0 : FU.itemName) && void 0 !== uU ? uU : Tp;
      return (0, Wa.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: mp(gU),
        children: [(0, Wa.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Wa.jsx)(na.e, {
            itemName: nU,
            amount: 0
          })
        }), (0, Wa.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: pU(aU.reasonKey, null !== (tU = aU.reasonParams) && void 0 !== tU ? tU : void 0)
        }), (0, Wa.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [aU.coins > 0 && (0, Wa.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Wa.jsx)(na.e, {
              itemName: Tp,
              amount: 0
            }), "+", (0, da.g)(aU.coins)]
          }), aU.items.map(((UU, uU) => (0, Wa.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Wa.jsx)(na.e, {
              itemName: UU.itemName,
              amount: 0
            }), UU.label, " \xd7", UU.amount]
          }, uU)))]
        })]
      })
    }

    function Vp(UU) {
      let {
        view: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)();
      return (0, Wa.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${uU.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Hp(uU.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Wa.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Wa.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Wa.jsx)(wp, {
              letterCount: uU.letters.length
            }), (0, Wa.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: FU("skyblockGame:mailboxTitle")
            })]
          }), (0, Wa.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: uU.letters.map(((UU, uU) => (0, Wa.jsx)(Yp, {
              letter: UU,
              index: uU
            }, uU)))
          }), uU.more > 0 && (0, Wa.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: FU("skyblockGame:mailboxMore", {
              count: String(uU.more)
            })
          })]
        })
      })
    }
    const Dp = (0, PU.memo)((function(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(yF, uU.getSnapshot());
      return FU ? (0, Wa.jsx)(Vp, {
        view: FU
      }, FU.token) : null
    }));

    function Un(UU) {
      let {
        controller: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)(), tU = (0, oa.h)(Ct, uU.getSnapshot());
      if (null === tU) return null;
      const aU = tU.fullSet ? "empty" === tU.fuelState ? {
        text: FU("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: FU("skyblockGame:magmawardHudFullSet", {
          worn: String(tU.wornCount)
        }),
        tone: "partial"
      };
      return (0, Wa.jsx)(ga.g, {
        placement: "statBars",
        children: (0, Wa.jsxs)("div", {
          className: ta()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${tU.fuelState}`, {
            "SkyblockMagmawardHud-partial": !tU.fullSet,
            "SkyblockMagmawardHud-armed": tU.fullSet && "empty" !== tU.fuelState
          }),
          children: [null !== tU.flare && (0, Wa.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${tU.flare}`
          }, `flare:${tU.flareToken}`), (0, Wa.jsx)("div", {
            className: ta()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: tU.setLit
            }),
            children: tU.pieces.map(((UU, uU) => (0, Wa.jsx)("div", {
              className: ta()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: UU.worn,
                SkyblockMagmawardPieceJustWorn: UU.justWorn
              }),
              children: (0, Wa.jsx)(na.e, {
                itemName: UU.itemName,
                amount: 0
              })
            }, `${uU}:${UU.wornToken}`)))
          }, `pieces:${tU.setLitToken}`), (0, Wa.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Wa.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Wa.jsxs)("div", {
              className: ta()("SkyblockMagmawardFuelCounter", tU.pulse && `SkyblockMagmawardFuelCounter-${tU.pulse}`),
              children: [(0, Wa.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Wa.jsx)(na.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Wa.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: tU.fuel
              })]
            }, `counter:${tU.pulseToken}`), "burn" === tU.pulse && (0, Wa.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${tU.pulseToken}`)]
          }), aU && (0, Wa.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${aU.tone} SmallTextBold`,
            children: aU.text
          })]
        })
      })
    }

    function un(UU) {
      let {
        controller: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, Aa.C)(), aU = (0, oa.h)(it, uU.getSnapshot());
      return null === aU ? null : (0, Wa.jsx)(ga.g, {
        placement: "statBars",
        children: (0, Wa.jsxs)("div", {
          className: ta()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: aU.inRange
          }),
          style: {
            "--glowtide-colour": aU.colour
          },
          "aria-label": FU("skyblockGame:glowtideChipLabel"),
          children: [(0, Wa.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), aU.inRange ? (0, Wa.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: FU("skyblockGame:glowtideChipInRange")
          }, `call:${aU.inRangeToken}`) : (0, Wa.jsxs)(Wa.Fragment, {
            children: [(0, Wa.jsx)("div", {
              ref: uU.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Wa.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: FU("skyblockGame:waypointDistance", {
                distance: iU(aU.distance, tU.code)
              })
            })]
          })]
        })
      })
    }

    function Fn(UU) {
      let {
        controller: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)(), tU = (0, oa.h)(Gt, uU.getSnapshot());
      return null === tU ? null : (0, Wa.jsx)(ga.g, {
        placement: "statBars",
        children: (0, Wa.jsxs)("div", {
          className: ta()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: tU.full
          }),
          "aria-label": FU("skyblockGame:glowMeterLabel", {
            fill: String(tU.fill),
            capacity: String(tU.capacity)
          }),
          children: [tU.burst && (0, Wa.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${tU.burstToken}`), (0, Wa.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Wa.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${tU.ratio})`
              }
            }), tU.gained && (0, Wa.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${tU.gainToken}`), tU.full && Array.from({
              length: 5
            }, ((UU, uU) => (0, Wa.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, uU)))]
          }), tU.full && tU.rares.map((UU => (0, Wa.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Wa.jsx)(na.e, {
              itemName: UU,
              amount: 0
            })
          }, UU))), tU.ready && (0, Wa.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Wa.jsx)("span", {
              children: FU("skyblockGame:glowMeterReady")
            })
          }, `ready:${tU.fullToken}`)]
        })
      })
    }

    function tn(UU) {
      let {
        controller: uU
      } = UU;
      const {
        t: FU
      } = (0, Aa.C)(), tU = (0, oa.h)(ht, uU.getSnapshot());
      if (null === tU) return null;
      const aU = "waiting" === tU.phase,
        gU = {
          animationDuration: `${tU.waitMs}ms`,
          animationDelay: -tU.elapsedMs + "ms"
        },
        pU = aU ? void 0 : {
          animationDuration: `${tU.waitMs}ms`
        };
      return (0, Wa.jsxs)("div", {
        className: aU ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [aU && (0, Wa.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((UU, uU) => (0, Wa.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, uU))), (0, Wa.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: gU
          }), (0, Wa.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Wa.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Wa.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: gU
            })]
          }), (0, Wa.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Wa.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: pU,
          children: FU(tU.line)
        }, tU.lineIndex)]
      }, tU.token)
    }

    function an(UU) {
      let {
        chart: uU,
        showHere: FU,
        className: tU
      } = UU;
      return (0, Wa.jsx)("div", {
        className: ta()("SkyblockTideChartGrid", tU, null !== uU.pictureName && "Complete"),
        "aria-hidden": "true",
        children: uU.cells.map(((UU, tU) => {
          const aU = 0 !== (uU.pulseCells & 1 << tU),
            gU = uU.castCell === tU;
          return (0, Wa.jsx)("span", {
            className: ta()("SkyblockTideChartCell", `Cell-${UU}`, aU && "Pulse", gU && "Cast", FU && uU.hereCell === tU && "Here")
          }, `${tU}:${aU?`p${uU.pulseToken}`:""}:${gU?`c${uU.castToken}`:""}`)
        }))
      })
    }

    function gn(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(yt, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)(),
        aU = FU.chip;
      if (!FU.enabled || null === aU) return null;
      const gU = tU("skyblockGame:tideChartsChipLabel", {
        island: aU.islandName,
        lit: String(aU.lit),
        ink: String(aU.ink)
      });
      return (0, Wa.jsx)(ga.g, {
        placement: "statBars",
        children: (0, Wa.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: ta()("SkyblockTideChartsChip", FU.open && "Open", null !== aU.pictureName && "Complete"),
          "aria-label": gU,
          title: gU,
          onMouseDown: UU => {
            UU.preventDefault()
          },
          onClick: uU.toggle,
          children: [(0, Wa.jsx)(an, {
            chart: aU,
            showHere: !1,
            className: "Mini"
          }), (0, Wa.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [aU.lit, "/", aU.ink]
          })]
        })
      })
    }

    function pn(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, oa.h)(yt, uU.getSnapshot()),
        {
          t: tU
        } = (0, Aa.C)(),
        aU = Ga(),
        gU = FU.card;
      return FU.enabled && null !== gU ? (0, Wa.jsx)(va.c, {
        show: FU.open,
        close: uU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Wa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: aU,
          onKeyDown: sa,
          children: [(0, Wa.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Wa.jsxs)("div", {
              children: [(0, Wa.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: tU("skyblockGame:tideChartsTitle")
              }), (0, Wa.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: tU("skyblockGame:tideChartsIntro")
              })]
            }), (0, Wa.jsx)(ia.n, {
              padIgnore: !0,
              ariaLabel: tU("skyblockGame:tideChartsClose"),
              onClick: uU.dismiss
            })]
          }), FU.tabs.length > 1 && (0, Wa.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": tU("skyblockGame:tideChartsIslands"),
            children: FU.tabs.map((UU => (0, Wa.jsx)("button", {
              type: "button",
              className: ta()("SkyblockTideChartsTab", UU.selected && "Selected"),
              "aria-pressed": UU.selected,
              onClick: () => {
                uU.hK(UU.island)
              },
              children: UU.name
            }, UU.island)))
          }), (0, Wa.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Wa.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": gU.gridLabel,
              children: (0, Wa.jsx)(an, {
                chart: gU,
                showHere: !0,
                className: "Large"
              })
            }), (0, Wa.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Wa.jsx)("h3", {
                children: gU.islandName
              }), (0, Wa.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: gU.litText
              }), null === gU.pictureName ? (0, Wa.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: tU("skyblockGame:tideChartsPictureHidden")
              }) : (0, Wa.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: tU("skyblockGame:tideChartsPictureRevealed", {
                  picture: gU.pictureName
                })
              }, gU.pictureName), (0, Wa.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Wa.jsxs)("li", {
                  children: [(0, Wa.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), tU("skyblockGame:tideChartsLegendLit")]
                }), (0, Wa.jsxs)("li", {
                  children: [(0, Wa.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), tU("skyblockGame:tideChartsLegendClear")]
                }), null !== gU.hereCell && (0, Wa.jsxs)("li", {
                  children: [(0, Wa.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), tU("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Wa.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Wa.jsx)("span", {
                  children: FU.turnsText
                }), (0, Wa.jsx)("span", {
                  children: FU.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function nn(UU) {
      var uU;
      let {
        controller: FU
      } = UU;
      const {
        selectedLanguage: tU
      } = (0, Aa.C)(), aU = tU.code;
      (0, PU.useEffect)((() => {
        FU.setTranslator(((UU, uU) => (0, Aa.x)(aU, UU, uU)), aU, ((UU, uU) => (0, Aa.t)(aU, UU, uU)))
      }), [FU, aU]);
      const gU = (0, oa.h)(AU, FU.map.getSnapshot()),
        {
          openInGameMenuName: pU
        } = (0, aa.m)(["openInGameMenuName"]);
      return (0, Wa.jsxs)(Wa.Fragment, {
        children: [(0, Wa.jsx)(Zp, {
          controller: FU.quests,
          display: FU.navigation.display
        }), gU.enabled && !pU && (0, Wa.jsx)(Sa, {
          controller: FU.navigation
        }), (0, Wa.jsx)(Ka, {
          controller: FU,
          minimap: gU.enabled && (null === (uU = gU.presentation) || void 0 === uU ? void 0 : uU.minimap) && (0, Wa.jsx)(Ja, {
            view: gU.presentation.minimap,
            navigation: FU.navigation,
            controller: FU.map
          }),
          children: (0, Wa.jsx)(Xa, {
            controller: FU.quests,
            surface: "hud"
          })
        }), (0, Wa.jsx)(zp, {
          controller: FU.navigation
        }), (0, Wa.jsx)(Qp, {
          controller: FU.portalTransit
        }), (0, Wa.jsx)(Op, {
          controller: FU.dailyReward
        }), (0, Wa.jsx)(Dp, {
          controller: FU.mailbox
        }), (0, Wa.jsx)(Un, {
          controller: FU.magmaward
        }), (0, Wa.jsx)(un, {
          controller: FU.glowtide
        }), (0, Wa.jsx)(lg, {
          controller: FU.passage
        }), (0, Wa.jsx)(gn, {
          controller: FU.tideCharts
        }), (0, Wa.jsx)(Fn, {
          controller: FU.glowMeter
        }), (0, Wa.jsx)(tp, {
          controller: FU.reachLog
        }), (0, Wa.jsx)(tn, {
          controller: FU.hushWait
        }), (0, Wa.jsx)(Vg, {
          controller: FU.lampLight
        }), (0, Wa.jsx)(Za, {
          controller: FU.skills,
          surface: "hud"
        })]
      })
    }

    function Nn(UU) {
      let {
        controller: uU
      } = UU;
      return (0, Wa.jsxs)(Wa.Fragment, {
        children: [(0, Wa.jsx)(za, {
          controller: uU.map,
          navigation: uU.navigation
        }), (0, Wa.jsx)(Za, {
          controller: uU.skills,
          surface: "menu"
        }), (0, Wa.jsx)(Xa, {
          controller: uU.quests,
          surface: "menu"
        }), (0, Wa.jsx)(ig, {
          controller: uU.dungeons
        }), (0, Wa.jsx)(Pg, {
          controller: uU.collections
        }), (0, Wa.jsx)(yg, {
          controller: uU.questGraph
        }), (0, Wa.jsx)(Zg, {
          controller: uU.forge
        }), (0, Wa.jsx)(Rg, {
          controller: uU.smuggler
        }), (0, Wa.jsx)(Up, {
          controller: uU.keepersChair,
          lampLight: uU.lampLight
        }), (0, Wa.jsx)(Pp, {
          controller: uU.reachLog,
          regulars: uU.regulars,
          hiddenWaters: uU.hiddenWaters
        }), (0, Wa.jsx)(np, {
          controller: uU.regulars
        }), (0, Wa.jsx)(Tg, {
          controller: uU.passage
        }), (0, Wa.jsx)(pn, {
          controller: uU.tideCharts
        }), (0, Wa.jsx)(yp, {
          controller: uU.dialogue
        }), (0, Wa.jsx)(cp, {
          controller: uU.autographs
        })]
      })
    }
    var dn = FU(39651);
    const An = rF + fF;

    function Wn(UU, uU) {
      const FU = [{
        sound: "rpgKnifeSlice1",
        beat: rF,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: rF,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: rF,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: rF,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: rF,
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
        hK: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: An + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        hK: !0,
        beat: An + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: An + 60,
        lead: 180,
        volume: .5 + .06 * UU,
        rate: .82 + .07 * UU
      }];
      return UU >= 4 && FU.push({
        sound: "exp_levelup",
        beat: An + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), uU && FU.push({
        sound: "trumpetFlare",
        beat: An + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), FU.push({
        sound: "harp_pling",
        beat: IF,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), FU
    }
    class Kn {
      constructor(UU) {
        this.deps = UU, this.pending = new Map, this.localHook = null
      }
      hookWaiting(UU, uU) {
        this.pending.delete(UU);
        const FU = this.deps.now();
        if (null === uU) {
          var tU;
          if ((null === (tU = this.localHook) || void 0 === tU ? void 0 : tU.hookId) === UU) {
            const UU = FU >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(UU)
          }
          return
        }
        const aU = FU + uU;
        this.settle(UU, aU) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(UU, {
          untilMs: FU + 1e3,
          biteAtMs: aU
        }))
      }
      getLocalHook() {
        var UU, uU;
        return null !== (UU = null === (uU = this.localHook) || void 0 === uU ? void 0 : uU.hookId) && void 0 !== UU ? UU : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const UU = this.deps.now();
        for (const [uU, {
            untilMs: FU,
            biteAtMs: tU
          }] of this.pending)(this.settle(uU, tU) || UU > FU) && this.pending.delete(uU)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(UU, uU) {
        const FU = this.deps.getLineOwner(UU);
        if (null === FU) return !1;
        if (!this.deps.isLocalPlayer(FU)) return !0;
        if (this.localHook = {
            hookId: UU,
            biteAtMs: uU
          }, !this.deps.isHushWaiting()) {
          const [uU, FU] = this.deps.getHookPosition(UU);
          this.deps.onCastLanded(uU, FU)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var xn = FU(3436);
    const Ln = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      en = {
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
    class bn {
      constructor(UU) {
        this.deps = UU, this.tell = null
      }
      receiveTell(UU) {
        let {
          biteTellTier: uU
        } = UU;
        this.tell = {
          tier: uU,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(UU) {
        const uU = this.tell;
        if (this.tell = null, !UU) return;
        const FU = null !== uU && this.deps.now() - uU.atMs <= 3e3 ? uU.tier : 0;
        this.deps.vibrate(Ln[FU])
      }
      burstAtHook() {
        const UU = this.tell,
          uU = this.deps.getLocalHookPosition();
        null === UU || UU.burst || null === uU || (UU.burst = !0, this.deps.playParticles(function(UU, uU) {
          let [FU, tU, aU] = uU;
          const {
            count: gU,
            rise: pU,
            colour: nU
          } = en[UU], [NU, dU, AU] = nU;
          return {
            texture: "glint",
            pos1: [FU - .3, tU, aU - .3],
            pos2: [FU + .3, tU + .2, aU + .3],
            dir1: [-.6, pU, -.6],
            dir2: [.6, 1.4 * pU, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: gU,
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
              minColor: [NU, dU, AU, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [NU, dU, AU, 0],
              maxColor: [NU, dU, AU, 0]
            }],
            blendMode: xn.g.Add,
            hideDist: 48
          }
        }(UU.tier, uU)))
      }
    }
    var qn = FU(1498),
      Cn = FU(2406),
      vn = FU(34),
      sn = FU(42016),
      Gn = FU(221);
    const Pn = Gn.e.Eb * Gn.e.playerEyeToHeightRatio;
    class hn {
      constructor(UU) {
        this.host = UU, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      ro(UU) {
        this.lava = UU, this.nextUpdateAt = 0
      }
      Bo() {
        var UU;
        const uU = this.host.now();
        if (uU < this.nextUpdateAt) return;
        this.nextUpdateAt = uU + 250;
        const FU = this.host.playerPosition(),
          tU = FU && this.findNearest([FU[0], FU[1] + Pn, FU[2]]);
        if (!tU || tU.distance >= 40) return void this.stop();
        const aU = .5 * Math.min(1, (40 - tU.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(aU) : this.loop = this.host.play("lavaFlow", aU, tU.position, 40 + Pn, 9, !0), null === (UU = this.loop) || void 0 === UU || UU.setPosition(tU.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var UU;
        null === (UU = this.loop) || void 0 === UU || UU.stop(), this.loop = null
      }
      findNearest(UU) {
        let uU = -1,
          FU = 1 / 0;
        for (let tU = 0; tU < this.lava.length; tU += 3) {
          const aU = this.lava[tU] - UU[0],
            gU = this.lava[tU + 1] - UU[1],
            pU = this.lava[tU + 2] - UU[2],
            nU = aU * aU + gU * gU + pU * pU;
          nU < FU && (FU = nU, uU = tU)
        }
        return uU < 0 ? null : {
          position: [this.lava[uU], this.lava[uU + 1], this.lava[uU + 2]],
          distance: Math.sqrt(FU)
        }
      }
    }
    var En = FU(2537),
      yn = FU(42019);
    const cn = {
      "Grey Portal": "Gray"
    };
    for (const rn of WU.Rc) cn[`${rn} Portal`] = rn;
    const zn = Object.keys(cn),
      Jn = Object.fromEntries(zn.map((UU => [UU, (0, WU.T)(WU.I[`${(0,WU.Ee)(cn[UU])}Team`])])));
    Object.fromEntries(zn.map((UU => [UU, WU.I[`${(0,WU.Ee)(cn[UU])}UiText`]])));
    class Sn {
      constructor(UU, uU) {
        this.presentation = UU, this.portal = uU, this.unlocked = void 0
      }
      ro(UU) {
        const uU = !1 === this.unlocked && UU;
        this.unlocked = UU, this.Bo();
        const {
          min: FU,
          max: tU,
          unlockedBlock: aU
        } = this.portal;
        if (uU && this.presentation.hasChunk(...FU)) {
          const [UU, uU, gU] = Jn[aU];
          this.presentation.playParticles({
            pos1: [...FU],
            pos2: tU.map((UU => UU + 1)),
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
              minColor: [UU, uU, gU, 1],
              maxColor: [Math.min(255, UU + 55), Math.min(255, uU + 55), Math.min(255, gU + 90), 1]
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
      Bo() {
        var UU;
        const uU = this.unlocked ? this.portal.unlockedBlock : null !== (UU = this.portal.lockedBlock) && void 0 !== UU ? UU : "Light Gray Portal",
          {
            min: FU,
            max: tU
          } = this.portal;
        for (let aU = FU[0]; aU <= tU[0]; aU++)
          for (let UU = FU[1]; UU <= tU[1]; UU++)
            for (let gU = FU[2]; gU <= tU[2]; gU++) this.presentation.hasChunk(aU, UU, gU) && this.presentation.ZC(aU, UU, gU) !== uU && this.presentation.gb(aU, UU, gU, uU)
      }
    }
    var Zn = FU(41915);
    FU(41898);
    const jn = {
        farming_1: {
          raises: UU => "NPC" === UU.type && "chef" === UU.variation,
          rise: .4
        },
        fishing_1: {
          raises: UU => "Draugr Warper" === UU.type,
          rise: .4
        }
      },
      Qn = (UU, uU, FU, tU) => {
        let {
          localPlayerId: gU
        } = tU;
        const pU = new ua({
          translate: (UU, uU) => (0, Aa.x)(qn.h.get().getCurrentLanguageCode(), UU, uU),
          translateWithIcons: (UU, uU) => (0, Aa.t)(qn.h.get().getCurrentLanguageCode(), UU, uU),
          setMenuOpen: UU => {
            UU ? (0, OU.E)() : (0, OU.l)()
          },
          dismissMenu: OU.o,
          publishSkills: UU => {
            TU.h.ao(Xu, UU, !0)
          },
          publishQuests: UU => {
            TU.h.ao(Ou, UU, !0)
          },
          publishQuestNotification: UU => {
            TU.h.ao(Tu, UU, !0)
          },
          publishDungeons: UU => {
            TU.h.ao(wu, UU, !0)
          },
          publishCollections: UU => {
            TU.h.ao(bF, UU, !0)
          },
          publishMap: UU => {
            TU.h.ao(AU, UU, !0)
          },
          publishHud: UU => {
            TU.h.ao(Vt, UU, !0)
          },
          publishPortalTransit: UU => {
            TU.h.ao(CF, UU, !0)
          },
          isLoadingScreenUp: () => aa.d.get("loadingOverlayVisible"),
          publishDailyReward: UU => {
            TU.h.ao(sF, UU, !0)
          },
          publishMailbox: UU => {
            TU.h.ao(yF, UU, !0)
          },
          publishQuestGraph: UU => {
            TU.h.ao(zF, UU, !0)
          },
          publishForge: UU => {
            TU.h.ao(YF, UU, !0)
          },
          publishSmuggler: UU => {
            TU.h.ao(Ut, UU, !0)
          },
          publishKeepersChair: UU => {
            TU.h.ao(dt, UU, !0)
          },
          publishReachLog: UU => {
            TU.h.ao(ot, UU, !0)
          },
          publishLampLight: UU => {
            TU.h.ao(bt, UU, !0)
          },
          publishMagmaward: UU => {
            TU.h.ao(Ct, UU, !0)
          },
          publishGlowtide: UU => {
            TU.h.ao(it, UU, !0)
          },
          publishGlowMeter: UU => {
            TU.h.ao(Gt, UU, !0)
          },
          publishHushWait: UU => {
            TU.h.ao(ht, UU, !0)
          },
          publishPassage: UU => {
            TU.h.ao(tt, UU, !0)
          },
          publishTideCharts: UU => {
            TU.h.ao(yt, UU, !0)
          },
          publishRegulars: UU => {
            TU.h.ao(rt, UU, !0)
          },
          publishHiddenWaters: UU => {
            TU.h.ao(Xt, UU, !0)
          },
          publishDialogue: UU => {
            TU.h.ao(ft, UU, !0)
          },
          publishAutographs: UU => {
            TU.h.ao(mt, UU, !0)
          },
          onDailyRewardStarted: UU => {
            JU.playSound(gU, UU.day === EU ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (UU, uU) => {
            JU.playSound(gU, "exp_collect", .35, 1 + .6 * UU / (uU - 1)), TU.h.ao(GF, UU === uU - 1)
          },
          onDailyRewardItemLanded: UU => {
            JU.playSound(gU, "pickUp", .6, 1 + .15 * UU)
          },
          onMailboxStarted: () => {
            JU.playSound(gU, "rpgMetalClick", .6, 1), JU.playSound(gU, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            JU.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: vn.i,
          requestTracking: UU => {
            JU.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: UU
            })
          },
          requestDungeonEnter: (UU, uU) => {
            JU.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: UU,
              dungeonEnterDifficulty: uU
            })
          },
          requestQuestJump: UU => {
            JU.sendMessageToServer(ZU, {
              devQuestsAction: "jump",
              devQuestsQuestId: UU
            })
          },
          requestQuestArrive: (UU, uU) => {
            JU.sendMessageToServer(ZU, {
              devQuestsAction: "arrive",
              devQuestsQuestId: UU,
              devQuestsCompletes: uU
            })
          },
          requestForge: UU => {
            let {
              blade: uU,
              guard: FU,
              handle: tU
            } = UU;
            JU.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: uU,
              forgeGuard: FU,
              forgeHandle: tU
            })
          },
          requestDialogue: () => {
            JU.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (UU, uU) => {
            JU.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: UU,
              smugglerSlot: uU
            })
          },
          requestKeepersChairAim: UU => {
            JU.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: UU
            })
          },
          requestReachLogOpen: () => {
            JU.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: UU => {
            JU.sendMessageToServer("skyblockLampLightCommand", UU)
          },
          requestTravel: UU => {
            JU.sendMessageToServer("skyblockMapTravel", UU)
          }
        });
        let nU, NU, dU, oU, KU, xU, CU, vU, iU, sU, hU, yU, zU, JU, SU = null;
        const jU = jn[null !== FU && void 0 !== FU ? FU : ""],
          kU = (UU, uU) => {
            null !== jU && void 0 !== jU && jU.raises(uU) && JU.setNametagOffset(UU, jU.rise)
          },
          XU = new bn({
            getLocalHookPosition: () => {
              const UU = RU.getLocalHook();
              return null !== UU && JU.checkValid(UU) ? JU.mC(UU) : null
            },
            playParticles: UU => {
              JU.playParticleEffect(UU)
            },
            vibrate: UU => {
              HU.g.play("fishBite", UU)
            },
            now: () => performance.now()
          }),
          RU = new Kn({
            getLineOwner: UU => JU.checkValid(UU) ? JU.getLineOwner(UU) : null,
            isLocalPlayer: UU => JU.isLocalPlayer(UU),
            getHookPosition: UU => {
              const [uU, , FU] = JU.mC(UU);
              return [uU, FU]
            },
            isHushWaiting: () => {
              var UU;
              return "waiting" === (null === (UU = pU.hushWait.getSnapshot()) || void 0 === UU ? void 0 : UU.phase)
            },
            onCastLanded: (UU, uU) => {
              pU.tideCharts.castLanded(UU, uU)
            },
            onLocalHookSettled: () => {
              XU.onLocalHookSettled()
            },
            onLocalWaitEnded: UU => {
              XU.onLocalWaitEnded(UU)
            },
            now: () => performance.now()
          }),
          mU = new hn({
            now: () => performance.now(),
            playerPosition: () => JU.checkValid(gU) ? JU.mC(gU) : null,
            play: (UU, uU, FU, tU, aU, pU) => JU.playSound(gU, UU, uU, 1, {
              lg: FU,
              maxHearDist: tU,
              refDistance: aU
            }, pU)
          }),
          wU = new Map;
        let YU;
        return {
          onCreate: UU => {
            JU = UU, SU = new yn.SkyblockEntityFacing(UU, jU ? kU : null), pU.portalTransit.resumeArrival(null !== FU && void 0 !== FU ? FU : null), (null !== FU && void 0 !== FU ? FU : aU) === aU && (YU = TU.h.subscribe("toggleMenu", (UU => {
              "inventory|Workbench" === UU && "cross_to_hub" === pU.quests.getTrackedQuestId() && JU.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [tU, aU] of Object.entries(null !== (uU = QU[null !== FU && void 0 !== FU ? FU : ""]) && void 0 !== uU ? uU : {})) {
              var uU;
              wU.set(tU, new Sn({
                hasChunk: (uU, FU, tU) => UU.isBlockInLoadedChunk(uU, FU, tU),
                ZC: (uU, FU, tU) => UU.blockIdToBlockName(UU.getBlockId(uU, FU, tU)),
                gb: (uU, FU, tU, aU) => {
                  UU.gb(uU, FU, tU, aU)
                },
                playParticles: uU => {
                  UU.playParticleEffect(uU)
                }
              }, aU))
            }
            zU = (0, En.d)((UU => (0, hu.h)(UU) ? (0, hu.d)(UU) : null)), pU.resolveItemName = (uU, FU) => {
              const tU = UU.getItemStat(gU, uU, "displayName");
              return tU && "object" === typeof tU && "translationKey" in tU ? FU(tU.translationKey, (0, Aa.r)(tU.params, Cn.b.shown)) : "string" === typeof tU ? FU(tU) : uU
            }, pU.quests.notifications.onShown = UU => {
              "quest" === UU ? JU.playSound(gU, "magicAccent1", 1, 1) : "skillLevel" === UU ? JU.playSound(gU, "magicAccent1", 1, .6) : "landmark" === UU ? JU.playSound(gU, "trumpetFlare", 1, .6) : "npcNote" === UU ? JU.playSound(gU, "magicAccent2", .8, 1.1) : "started" === UU ? JU.playSound(gU, (0, dn.f)("bigDrumSwish"), 1, 1) : JU.playSound(gU, (0, dn.f)("rpgHandleSmallLeather"), 1, 1)
            }, pU.forge.onPartSelected = () => {
              JU.playSound(gU, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, pU.forge.onOpened = () => {
              ! function(UU) {
                UU.preloadSounds(Wn(4, !0).map((UU => UU.sound)))
              }(UU)
            }, pU.forge.onForgeStarted = (uU, FU, tU) => function(UU, uU, FU, tU, aU) {
              const gU = [],
                pU = [],
                nU = FU => {
                  const tU = UU.playSound(uU, FU.hK ? (0, dn.f)(FU.sound) : FU.sound, FU.volume, FU.rate);
                  tU && (pU.push(tU), void 0 !== FU.cutAfter && gU.push(setTimeout((() => {
                    tU.fade(tU.getVolume(), 0, 300)
                  }), FU.cutAfter)))
                };
              for (const NU of Wn(FU, tU)) aU ? gU.push(setTimeout((() => {
                nU(NU)
              }), Math.max(0, NU.beat - NU.lead / NU.rate))) : NU.beat !== rF && "magicAccent2" !== NU.sound && "trumpetFlare" !== NU.sound || nU(NU);
              return () => {
                for (const UU of gU) clearTimeout(UU);
                for (const UU of pU) UU.fade(UU.getVolume(), 0, 120)
              }
            }(UU, gU, uU, FU, tU), pU.smuggler.onBought = () => {
              (0, sn.e)(JU, gU)
            }, pU.compass.register(new LU(pU.map, !0)), pU.compass.register(new LU(pU.map, !1)), pU.compass.register(new bU(pU.map)), pU.compass.register(new qU((() => pU.quests.getSnapshot().compassTarget)));
            for (const FU of ["enemy", "npc"]) pU.compass.register(new eU(pU.map, FU, (uU => UU.checkValid(uU) ? UU.mC(uU) : void 0), (uU => UU.isAlive(uU))))
          },
          onAfterRender: (UU, uU) => {
            const FU = JU.checkValid(gU) ? JU.mC(gU) : null;
            pU.navigation.afterRender(FU, performance.now(), uU), pU.glowtide.afterRender(FU, uU.cameraHeading), pU.tideCharts.afterRender(FU), RU.afterRender()
          },
          onClose: () => {
            var UU, uU, FU, tU, aU, gU, AU, WU, xU, LU, eU, bU, qU, GU, PU;
            YU && TU.h.unsubscribe(YU), null === (UU = zU) || void 0 === UU || UU(), mU.dispose(), null === (uU = SU) || void 0 === uU || uU.dispose(), RU.dispose(), pU.dispose(), null === (FU = nU) || void 0 === FU || FU(), null === (tU = NU) || void 0 === tU || tU(), null === (aU = dU) || void 0 === aU || aU(), null === (gU = oU) || void 0 === gU || gU(), null === (AU = KU) || void 0 === AU || AU(), null === (WU = CU) || void 0 === WU || WU(), null === (xU = undefined) || void 0 === xU || xU(), null === (LU = vU) || void 0 === LU || LU(), null === (eU = iU) || void 0 === eU || eU(), null === (bU = sU) || void 0 === bU || bU(), null === (qU = hU) || void 0 === qU || qU(), null === (GU = undefined) || void 0 === GU || GU(), null === (PU = yU) || void 0 === PU || PU()
          },
          onPlayerChangeBlock: (UU, uU, tU, aU, nU, NU) => {
            if (UU === gU && "Air" === NU) {
              const UU = JU.getClientOption(gU, "creative");
              pU.skills.predictBlock([uU, tU, aU], nU, UU);
              const NU = function(UU, uU) {
                  if ("hub" === uU || "farming_1" === uU || "mining_1" === uU) return !BU.has(UU) || "hub" !== uU && "mining_1" !== uU ? Object.hasOwn(IU, UU) ? IU[UU] : void 0 : rU
                }(nU, FU),
                dU = ("hub" === FU || "mining_1" === FU) && (WU.xd.some((UU => UU === nU)) || Object.hasOwn(MU, nU) || "mining_1" === FU && "Block of Coal" === nU);
              UU || void 0 === NU && !dU || JU.gb(uU, tU, aU, null !== NU && void 0 !== NU ? NU : rU)
            }
          },
          onPlayerAttackEntity: (UU, uU) => {
            if (UU !== gU || "Player" !== JU.getEntityType(uU)) return;
            const [FU, tU, aU] = JU.mC(uU);
            JU.burstParticlePreset("critical", [FU, tU + 1, aU], 10)
          },
          onChangeBlockFail: UU => {
            for (const {
                nt: uU
              }
              of UU) pU.skills.rejectBlock(uU)
          },
          onReceivedMessageFromServer: (UU, uU) => {
            if ("skyblockGatedPortal" === UU) {
              var FU;
              const [UU, tU] = uU;
              return void(null === (FU = wU.get(UU)) || void 0 === FU || FU.ro(tU))
            }
            if ("skyblockDailyReward" === UU) return void pU.dailyReward.ro(uU);
            if ("skyblockMailbox" === UU) return void pU.mailbox.ro(uU);
            if ("skyblockPortalTransit" === UU) return void pU.portalTransit.ro(uU);
            if ("skyblockLava" === UU) return void mU.ro(uU);
            if ("skyblockForge" === UU) return void pU.forge.ro(uU);
            if ("skyblockMagmaward" === UU) return void pU.magmaward.ro(uU);
            if ("skyblockGlowtide" === UU) return void pU.glowtide.ro(uU);
            if ("skyblockGlowMeter" === UU) return void pU.glowMeter.ro(uU);
            if ("skyblockHushWait" === UU) return void pU.hushWait.ro(uU);
            if ("skyblockPassage" === UU) {
              const UU = uU;
              return pU.passage.ro(UU), pU.reachLog.receivePassagePhase(UU.passagePhase), sU ??= (0, GU.q)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: pU.passage.show
              }), void pU.keepersChair.receivePassage({
                keepersChairPassagePhase: UU.passagePhase,
                keepersChairPassageNextPhase: UU.passageNextPhase,
                keepersChairPassageTurnsInMs: UU.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === UU) {
              const UU = uU;
              return pU.tideCharts.ro(UU), void(UU.tideCharts.length > 0 && (hU ??= (0, GU.q)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: pU.tideCharts.show
              })))
            }
            if (UU === fU.v) {
              var tU;
              const {
                hookId: UU,
                waiting: FU
              } = uU;
              return void RU.hookWaiting(UU, null !== (tU = null === FU || void 0 === FU ? void 0 : FU.remainingMs) && void 0 !== tU ? tU : null)
            }
            if ("skyblockBiteTell" === UU) return void XU.receiveTell(uU);
            if ("skyblockSmuggler" === UU) return void pU.smuggler.ro(uU);
            if ("skyblockKeepersChair" === UU) return pU.keepersChair.ro(uU), void pU.lampLight.setAtChair(pU.keepersChair.isAtChair());
            if ("skyblockLampLight" === UU) {
              const UU = uU;
              var aU;
              if (pU.lampLight.ro(UU), UU.lampLightReleasing) iU ??= (0, GU.q)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  pU.lampLight.setRelease(!1)
                }
              });
              else null === (aU = iU) || void 0 === aU || aU(), iU = void 0;
              return
            }
            if ("skyblockRegulars" === UU) return void pU.regulars.ro(uU);
            if ("skyblockHiddenWaters" === UU) return void pU.hiddenWaters.ro(uU);
            if ("skyblockReachLog" === UU) return pU.reachLog.ro(uU), void(vU ??= (0, GU.q)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Kt
              },
              onClick: pU.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === UU) {
              for (const [UU, FU, tU, aU] of uU) JU.gb(UU, FU, tU, aU);
              return
            }
            if ("skyblockHud" === UU) pU.receiveHud(uU);
            else if ("skyblockMap" === UU) pU.map.ro(uU);
            else if (UU === lU.e) pU.skills.ro(uU);
            else if (UU === cU && "dialogue" === uU.kind) pU.dialogue.ro(uU);
            else if (UU === cU) pU.quests.ro(uU);
            else if ("skyblockDungeons" === UU) pU.dungeons.ro(uU);
            else if ("sbCollections" === UU) pU.collections.ro(uU);
            else if ("skyblockQuestGraph" === UU) pU.questGraph.ro(uU);
            else {
              if ("skyblockAutographs" !== UU) return;
              pU.autographs.ro(uU)
            }
            if (!NU && pU.map.getSnapshot().enabled) {
              const UU = (0, GU.q)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: pU.map.show
                }),
                uU = (0, OU.J)(pU.map.show);
              NU = () => {
                UU(), uU()
              }
            }!dU && pU.skills.getSnapshot().enabled && (dU = (0, GU.q)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: pU.skills.show
            })), !CU && pU.collections.getSnapshot().enabled && (CU = (0, GU.q)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: pU.collections.show
            })), !oU && pU.quests.getSnapshot().enabled && (oU = (0, GU.q)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: pU.quests.show
            })), !yU && pU.autographs.getSnapshot().enabled && (yU = (0, GU.q)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: pU.autographs.show
            }));
            const gU = pU.dungeons.getSnapshot().enabled;
            var AU;
            (dU || oU || gU) && xU !== gU && (xU = gU, null === (AU = KU) || void 0 === AU || AU(), KU = (0, GU.q)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Zn
              },
              disabled: !gU,
              panel: !0,
              onClick: pU.dungeons.show
            }));
            nU || (nU = (0, OU.O)((0, PU.createElement)(nn, {
              controller: pU
            }), {
              content: (0, PU.createElement)(Nn, {
                controller: pU
              }),
              onClose: pU.close
            }))
          },
          Bo: () => {
            var UU;
            for (const uU of wU.values()) uU.Bo();
            mU.Bo(), null === (UU = SU) || void 0 === UU || UU.Bo(), pU.skills.Bo(), pU.quests.Bo(), pU.dailyReward.Bo(), pU.mailbox.Bo(), pU.map.Bo()
          }
        }
      }
  },
  41877: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      e: () => aU
    });
    var tU = FU(384);
    const aU = (0, tU.Fb)([0, 0, -1]),
      gU = [{
        name: "S",
        bearing: (0, tU.Fb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, tU.Fb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: aU
      }, {
        name: "W",
        bearing: (0, tU.Fb)([1, 0, 0])
      }]
  },
  41868: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      f: () => gU
    });
    var tU = FU(41877);

    function aU(UU, uU, FU) {
      return [100 * (FU.mapMaxX - UU) / (FU.mapMaxX - FU.mapMinX), 100 * (uU - FU.mapMinZ) / (FU.mapMaxZ - FU.mapMinZ)]
    }

    function gU(UU, uU, FU, gU) {
      const [pU, nU] = aU(UU, uU, gU), NU = tU.e - FU;
      return {
        rotation: NU,
        transform: `rotate(${NU}rad) translate(-${pU}%, -${nU}%)`
      }
    }
  },
  39495: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      e: () => tU
    });
    const tU = "skyblockSkills",
      aU = "skills_test_gym"
  },
  41926: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41933: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41937: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41939: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41945: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41952: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41955: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41959: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41964: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41968: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41971: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41976: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41984: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41993: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);